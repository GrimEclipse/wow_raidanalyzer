"""CPU capacity for the Windows SimulationCraft child."""

from contextlib import contextmanager
import ctypes
from ctypes import wintypes
import os


if os.name == "nt":
    kernel = ctypes.WinDLL("kernel32", use_last_error=True)
    kernel.GetCurrentProcess.restype = wintypes.HANDLE
    kernel.OpenProcess.argtypes = (wintypes.DWORD, wintypes.BOOL, wintypes.DWORD)
    kernel.OpenProcess.restype = wintypes.HANDLE
    kernel.CloseHandle.argtypes = (wintypes.HANDLE,)
    kernel.CloseHandle.restype = wintypes.BOOL
    kernel.GetProcessAffinityMask.argtypes = (wintypes.HANDLE, ctypes.POINTER(ctypes.c_size_t), ctypes.POINTER(ctypes.c_size_t))
    kernel.GetProcessAffinityMask.restype = wintypes.BOOL
    kernel.SetProcessAffinityMask.argtypes = (wintypes.HANDLE, ctypes.c_size_t)
    kernel.SetProcessAffinityMask.restype = wintypes.BOOL


def _mask(handle):
    allowed = ctypes.c_size_t()
    system = ctypes.c_size_t()
    if not kernel.GetProcessAffinityMask(handle, ctypes.byref(allowed), ctypes.byref(system)):
        raise ctypes.WinError(ctypes.get_last_error())
    return allowed.value


def web_threads():
    available = os.cpu_count() or 1
    if os.name == "nt" and 8 <= available <= 64:
        try:
            allowed = _mask(kernel.GetCurrentProcess())
        except OSError:
            return 2
        if bin(allowed).count("1") >= 8:
            return 4
    return min(2, available)


@contextmanager
def process_limit(pid):
    access = 0x0200 | 0x0400  # PROCESS_SET_INFORMATION | PROCESS_QUERY_INFORMATION
    handle = kernel.OpenProcess(access, False, pid)
    if not handle:
        raise ctypes.WinError(ctypes.get_last_error())
    try:
        allowed = _mask(handle)
        if not allowed:
            raise OSError("Cannot determine the SimC CPU affinity")
        highest_cpu = 1 << (allowed.bit_length() - 1)
        remaining = allowed ^ highest_cpu
        limited = highest_cpu | (1 << (remaining.bit_length() - 1) if remaining else 0)
        current = allowed

        def set_limited(busy):
            nonlocal current
            desired = limited if busy else allowed
            if desired != current:
                if not kernel.SetProcessAffinityMask(handle, desired):
                    raise ctypes.WinError(ctypes.get_last_error())
                current = desired

        yield set_limited
    finally:
        kernel.CloseHandle(handle)
