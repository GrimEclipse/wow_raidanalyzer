# 暂停维护的功能

工会运营和单专精战斗复盘暂时归档到此目录。旧链接继续兼容，账号权限与 `data/raid_calendar.db` 的存储位置沿用现有设置。

- `frontend/raid-calendar/`、`raid_calendar_store.py`、`assets/loot/`：工会出勤、日历与装备分配。
- `frontend/spec-comparison/`、`spec_comparison.py`、`spec_plugins/`、`spec_catalog.json`：单专精复盘。

通用专精头像仍在 `assets/specs/`，团队回放也使用这些资源。

12.0 旧页面也已归档到 `frontend/report/`：

- `plugins/void_spire/`：奥蕾莉亚旧报告、audit 场地技能快照及光盲先锋军描述文件。
- `lura.html`：从项目历史恢复的旧鲁拉页面，可导入原始结果 JSON；`/LuraJudgement.html` 兼容此入口。
- `plugins/march_on_queldanas/`：旧鲁拉报告描述文件，兼容 `midnight_falls` 和历史 `lura` 标识。
- `generic.html`：旧版通用纯页面报告。

后续功能统一使用连续场地推演、录制与视频导出，不继续扩展这些技能快照页面。旧 URL 由 `server.py` 映射到归档目录，仍遵循原有登录与数据访问权限。

`assets/vendor/` 保存仅供 12.0 页面使用的 Vue、Excel 导出、能力标记和旧数据钩子。当前回放仍使用的 Tailwind、法术提示、团长手册数据与 Mediabunny 留在项目公共 `assets/vendor/`。

鲁拉页面默认展示 [83zAJ9QtNHWDfqxY / Fight 12](https://www.warcraftlogs.com/reports/83zAJ9QtNHWDfqxY?fight=12)：史诗击杀，约 8:35。报告位于 `assets/reports/lura_83zAJ9QtNHWDfqxY_fight12.json`，仅包含这一场。按原有鲁拉分析规则生成，页面继续支持导入其他历史 JSON。

重新生成此示例：`py -3.9 legacy/build_lura_example.py`，使用服务器已有 WCL 凭据。该文件是明确选定的归档演示资源，普通分析输出与凭据仍不提交。

旧奥蕾莉亚报告和 audit 默认加载 `assets/reports/crown_PAMtmJz8rNywYVQT_fight30.json`：PAMtmJz8rNywYVQT / Fight 30，史诗击杀，约 7:35，包含阶段技能快照。重新生成：`py -3.9 legacy/build_crown_example.py`。

原 `tools/` 中仍被旧流程调用的代码和 Excel 模板已迁至 `tools/`（本目录下），导入名称为 `legacy.tools.*`。旧数据加载器也归档到 `frontend/core/report-data-loader.js`。历史默认文件的兼容路径为 `data/wcl_hardcore_api.json`（本目录下，Git 忽略），不创建不存在的旧文件。
