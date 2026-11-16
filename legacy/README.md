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
