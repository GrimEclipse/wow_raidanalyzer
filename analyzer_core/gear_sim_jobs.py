"""Queued, low-priority simulation jobs for the existing web server."""

from collections import OrderedDict
from contextlib import ExitStack, contextmanager
from dataclasses import dataclass, field
import logging
from threading import Condition, Event, Thread
import time
import uuid

from .gear_sim import EngineError, SimulationCancelled, run_simulation
from .gear_sim_cpu import process_limit, web_threads


QUEUE_LIMIT = 4
RESULT_LIMIT = 24
RESULT_TTL = 1200
ACTIVE = {"queued", "running"}


class QueueBusy(RuntimeError):
    pass


@dataclass
class Job:
    owner: int
    payload: dict
    engine: object
    prepared: tuple
    threads: int = field(default_factory=web_threads)
    id: str = field(default_factory=lambda: uuid.uuid4().hex)
    submitted: float = field(default_factory=time.monotonic)
    cancelled: Event = field(default_factory=Event)
    status: str = "queued"
    ended: float = 0
    message: str = "等待模拟算力。"
    result: dict = None
    progress: dict = field(default_factory=dict)

    def finish(self, status, message, result=None):
        self.status, self.message, self.result = status, message, result
        self.ended = time.monotonic()
        self.payload = None
        self.prepared = None


class GearSimJobs:
    def __init__(self, boss_waiting):
        self.boss_waiting = boss_waiting
        self.condition = Condition()
        self.jobs = OrderedDict()
        self.worker = None
        self.closed = False
        self.running_bosses = 0
        self.limiter = None

    def boss_started(self):
        with self.condition:
            self.running_bosses += 1
            self._apply_priority()

    def boss_finished(self):
        with self.condition:
            self.running_bosses -= 1
            self._apply_priority()
            self.condition.notify_all()

    def _apply_priority(self):
        if self.limiter:
            job, process, limit = self.limiter
            if job.cancelled.is_set() or process.poll() is not None:
                return
            busy = bool(self.running_bosses)
            try:
                limit(busy)
            except OSError:
                logging.exception("Could not adjust SimC CPU affinity")
                return
            job.message = ("Boss 分析优先，模拟暂用最多 2 个逻辑处理器。" if busy
                           else f"正在运行 SimulationCraft（最多 {job.threads} 线程）。")

    @contextmanager
    def _process_scope(self, job, process):
        with ExitStack() as scope:
            try:
                limit = scope.enter_context(process_limit(process.pid))
            except OSError:
                if process.poll() is None:
                    logging.exception("Could not monitor SimC CPU affinity")
                yield
                return
            with self.condition:
                self.limiter = (job, process, limit)
                self._apply_priority()
            try:
                yield
            finally:
                with self.condition:
                    self.limiter = None

    def _prune(self):
        now = time.monotonic()
        for job_id, job in list(self.jobs.items()):
            if job.ended and now - job.ended >= RESULT_TTL:
                del self.jobs[job_id]
        finished = [job.id for job in self.jobs.values() if job.ended]
        for job_id in finished[:-RESULT_LIMIT]:
            del self.jobs[job_id]

    def _snapshot(self, job):
        result = {"id": job.id, "status": job.status, "message": job.message}
        if job.status == "queued":
            waiting = [queued.id for queued in self.jobs.values() if queued.status == "queued"]
            result["position"] = waiting.index(job.id) + 1
        if job.progress:
            result["progress"] = {**job.progress, "elapsedSeconds": round((job.ended or time.monotonic()) - job.submitted, 1)}
        if job.result is not None:
            result["result"] = job.result
        return result

    def submit(self, job):
        with self.condition:
            self._prune()
            active = [stored for stored in self.jobs.values() if stored.status in ACTIVE]
            if any(stored.owner == job.owner for stored in active):
                raise QueueBusy("当前账号已有模拟任务。")
            if self.closed or sum(stored.status == "queued" for stored in active) >= QUEUE_LIMIT:
                raise QueueBusy("模拟队列已满，请稍后再试。")
            self.jobs[job.id] = job
            if self.worker is None or not self.worker.is_alive():
                self.worker = Thread(target=self._work, name="gear-sim", daemon=True)
                self.worker.start()
            self.condition.notify_all()
            return self._snapshot(job)

    def get(self, job_id, owner, *, cancel=False):
        with self.condition:
            self._prune()
            job = self.jobs.get(job_id)
            if job is None or job.owner != owner:
                return None
            if cancel and job.status in ACTIVE:
                job.cancelled.set()
                if job.status == "queued":
                    job.finish("cancelled", "模拟已取消。")
                else:
                    job.message = "正在取消模拟。"
                self.condition.notify_all()
            return self._snapshot(job)

    def active_for_owner(self, owner):
        with self.condition:
            self._prune()
            for job in self.jobs.values():
                if job.owner == owner and job.status in ACTIVE:
                    return {**self._snapshot(job), "mode": job.payload.get("mode", "quick")}
            return None

    def active_count(self):
        with self.condition:
            self._prune()
            return sum(job.status in ACTIVE for job in self.jobs.values())

    def close(self):
        with self.condition:
            self.closed = True
            for job in self.jobs.values():
                if job.status in ACTIVE:
                    job.cancelled.set()
            self.condition.notify_all()
            worker = self.worker
        if worker is not None:
            worker.join(timeout=5)

    def _work(self):
        while True:
            boss_waiting = self.boss_waiting()
            with self.condition:
                if self.closed:
                    return
                self._prune()
                job = next((entry for entry in self.jobs.values() if entry.status == "queued"), None)
                if job is None:
                    # Submission starts a worker under the same lock.
                    self.worker = None
                    return
                if boss_waiting or self.running_bosses:
                    job.message = "Boss 分析优先，等待算力。"
                    self.condition.wait(timeout=0.5)
                    continue
                job.status, job.message = "running", f"正在运行 SimulationCraft（最多 {job.threads} 线程）。"
                settings = job.prepared[2] if job.prepared else {}
                budget = settings.get("workIterations", settings.get("assignedIterations", 0))
                job.progress = {"stage": "初始化角色", "completed": 0, "total": budget} if budget else {}

            result = None
            def publish(event):
                with self.condition:
                    if budget and not job.cancelled.is_set():
                        completed = max(job.progress.get("completed", 0), event.get("completed", 0))
                        total = min(event.get("total", job.progress["total"]), budget)
                        job.progress.update(event, total=total, completed=min(total, completed))

            try:
                result = run_simulation(job.payload, job.engine, prepared=job.prepared,
                                        threads=job.threads, cancelled=job.cancelled, on_progress=publish,
                                        process_scope=lambda process: self._process_scope(job, process))
                status, message = "complete", "模拟完成。"
            except SimulationCancelled as error:
                status, message = "cancelled", str(error)
            except EngineError as error:
                status, message = "failed", str(error)
            except Exception:
                logging.exception("Gear simulation job failed")
                status, message = "failed", "模拟遇到内部错误。"
            with self.condition:
                if job.cancelled.is_set():
                    job.finish("cancelled", "模拟已取消。")
                else:
                    if status == "complete" and job.progress:
                        job.progress.update(stage="模拟完成", completed=job.progress["total"])
                    job.finish(status, message, result)
                self.condition.notify_all()
