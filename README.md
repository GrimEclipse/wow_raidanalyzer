# Mythic Analyzer

面向 WCL 的团队副本复盘工具。Boss 逻辑、Boss 专用前端和全局产品工具彼此隔离。

## 启动

复制 `.env.example` 为 `.env` 并配置服务器的共享 WCL Client 凭据，然后启动服务。用户可以直接注册普通账号，无需邀请码；在账号页配置自己的公会。命令行分析也使用环境变量中的 WCL 配置。

首次克隆部署时，在项目目录中安装依赖并初始化第一个 admin：

```shell
python -m pip install -r requirements.txt
python -m analyzer_core.bootstrap_admin
```

按终端提示自行设置管理员用户名、密码，并重复输入密码确认。用户名不必叫 `admin`；密码输入不回显，不提供默认密码，也不通过命令行参数传递密码。Windows 使用 Python Launcher 时可运行 `py -3.9 -m analyzer_core.bootstrap_admin`。

该命令只在账号库中不存在任何 admin 时生效，包括已停用的 admin；重复执行不会覆盖账号或重置密码。网页注册始终创建普通账户。默认账号库为本地 `auth/auth.db`；若部署时设置了 `APP_AUTH_DIR` 环境变量，初始化命令与服务进程应使用相同的环境配置。账号数据库不纳入 Git。

初始化完成后启动服务：

```text
start_app.bat
```

或执行 `python server.py --open`，访问 `http://127.0.0.1:8765/`。服务默认监听
`0.0.0.0:8765`，服务器部署可通过 `APP_HOST`、`APP_PORT`（或平台提供的
`PORT`）覆盖监听地址与端口。

稳定入口：

- `/`：公开首页；`/raid-guide`：无需登录的团长手册
- `/account`：当前用户的 WCL 凭据、工会与密码；`/admin/accounts`：仅 admin 的账号管理
- `/report`：按 JSON 中的 Boss 身份选择通用报告或专用报告
- `/online`：通过界面运行 WCL 分析
- `/single-fight`：手动读取已配置工会的 report，按开荒日选择单场 Pull 并复用 Boss 逐场规则；相同 Fight 使用缓存
- `/legacy`：暂停维护的工会运营和单专精战斗复盘；旧入口 `/raid-calendar`、`/loot` 和 `/spec-compare` 继续兼容
- `/cooldowns`：团队技能时间轴查询与 MRT/NSRT 导出
- `/raid-calendar`：管理员专用的开荒出勤、需求权与装备分配日历（旧 `/loot` 地址继续兼容）
- `/audit`：legacy 中的奥蕾莉亚场地快照明细（暂停维护）

账号等级为普通账户、管理员、admin。普通账户可以运行 WCL 分析；管理员还可以访问 legacy 中的工会运营；admin 另可管理账号。在线查询使用服务器共享的 WCL 凭据。

首页提供独立的 **Mythic TOOLS / 大秘境工具** 分区，入口为 `/mythic-dungeon`。可输入 Report 和 Fight 直接分析大秘境，也能查看第一赛季八本历史日志、第二赛季八份正式服样本或导入本地 JSON。已配置副本采用规则表；其余副本暂展示公开完成日志的实际施法候选，仍待筛选 Boss / 小怪关键技能。来源、维护清单与生成方式见 [样本说明](docs/mythic-dungeon-samples.md)。

`/online` 整场分析根据当前 Boss 插件显示逐项配置，选择应用于日志中的全部 Pull；分析项目默认全选，场地推演可单独关闭。高级单场选择也复用相同配置，首页一键分析保持完整分析。关闭项目会跳过对应计算及独占的 WCL 取证，其他已选项目仍保留必要的共享证据，报告明确标记未分析项目。

后续 Boss 与新功能统一使用可拖动时间轴的连续场地推演，并复用网页内录制与视频导出。场面由回放轨迹和机制事件按当前时间重建；不再新增或维护独立技能快照、纯页面式场地流程。12.0 的旧报告页面和 audit 明细已归档到 `legacy/frontend/report/`，仅保留历史 JSON 的兼容查看。后端 Boss 模块保留，便于读取历史身份和复用原有数据契约。

服务器默认允许 4 个任务同时分析，同一账号同时运行 1 个任务；单任务内最多 4 个 Pull 并行，全进程 WCL 请求并发上限为 6。可在环境变量或 `.env` 配置 `WCL_MAX_JOB_THREADS`、`WCL_MAX_USER_JOB_THREADS`、`WCL_MAX_FIGHT_THREADS`、`WCL_MAX_REQUEST_THREADS`，修改后重启 `server.py`。4 不是硬上限，服务器允许时可将 `WCL_MAX_JOB_THREADS` 设为 8、16 或更高；如果旧部署显式设置为 1，需修改该配置才能跨账号并发。排队时状态区域显示运行数/容量、等待数、入队顺序位置及等待原因，并随队列变化更新。详细行为与验证见 [分析配置和任务并发](docs/analysis-options-and-concurrency.md)。

命令行仍可用于开发和自动化：

```powershell
py analyze.py --version 12.0 --raid void_spire --boss crown_of_the_cosmos --report your_report_id
```

生成数据统一写入 `data/`。

首页与在线分析保留 12.1 / 12.2 版本选择；12.2 目前是待接入的空目录，已有 12.1 分析继续可用。

## 目录

- `analyzer_core/`：共享契约、调度、数据路径、单场分析和团队技能
- `boss_plugins/`：后端 Boss 插件
- `frontend/report/`：报告入口、通用报告和 Boss 前端插件
- `frontend/tools/`：团本手册、团队时间轴与在线执行器
- `legacy/`：暂停维护的工会运营和单专精复盘
- `assets/vendor/`：当前页面、回放及视频导出使用的依赖与共用数据；仅供 12.0 页面使用的文件在 `legacy/assets/vendor/`
- `legacy/tools/`：旧奥蕾莉亚快照、取证辅助与 Excel 导出代码及模板；根目录 `tools/` 仅保留本地开发脚本，不发布
- `config/player_abilities.json`：按职业/专精维护的 WCL 已验证爆发、减伤、功能、打断与控制技能公共目录
- `data/raid_calendar.db`：团本日历、出勤和拾取分配的本地持久化数据（不纳入 Git）

新增 Boss 时注册后端插件，并创建
`frontend/report/plugins/<raidKey>/<bossKey>/plugin.js`。只有通用报告无法表达时，才增加该 Boss 的专用 `report.html`。

产品仅由 `server.py` 提供在线服务，不再维护离线宿主或离线打包链路。

首页和登录页的更新公告统一读取 `frontend/content/release-notes.html`。编辑这一份文件即可同步两处展示；`CHANGELOG.md` 作为独立的仓库完整变更记录保留。
