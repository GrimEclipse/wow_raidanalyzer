# 大秘境抄轴样本

清单位于 `assets/samples/mythic_dungeon_manifest.json`。2026-11-16 从 WCL 正式服 Zone 55、Partition 1 的公开完成日志更新第二赛季八本；第一赛季八本历史样本继续保留。

第二赛季八份可读取日志均为 +24。纳罗拉克的洞穴排行榜已有 +25，但该条目没有可读取的 Report；清单中的 `leaderboardLevel` 保存榜单层数，`keystoneLevel` 始终表示实际样本层数。样本不再限制旧五人阵容，页面展示所选战斗的真实阵容。

这些样本包含实际施法候选，尚未完成关键技能人工筛选，不把全部敌方施法认定为关键机制。数据来源可从每份样本的 `source` 与清单的 Report / Fight 查阅。

更新命令：

```powershell
py -3.9 scripts/refresh_mythic_samples.py
```

需要在服务器配置 WCL 凭据。脚本核验公开状态、完成状态和赛季，导出后完整更新清单。生成的临时日志、数据库、凭据与维护底稿不随代码提交；本目录引用的正式演示样本属于产品资源。
