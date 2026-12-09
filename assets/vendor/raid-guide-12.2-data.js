// PTR mechanics from Exwind; arena artwork and scale from RaidPlan.io.
window.RAID_GUIDE_12_2 = {
  "version": "12.2",
  "build": "71330",
  "raids": [{"key": "worldcore", "nameZh": "世界之核"}, {"key": "gearhold", "nameZh": "齿轮堡"}],
  "journalBuildUrl": "https://wago.tools/db2/JournalEncounterSection?build=12.2.0.71330",
  "dungeonPatch": {
    "sourceUrl": "https://exwind.net/zhCN/post/patch/253/",
    "dungeons": [
      {
        "name": "斯雷加坚守之地",
        "journalUrl": "https://exwind.net/zhCN/journal/3062/",
        "changes": [
          [
            "深痕工头",
            "碎地滚袭影响范围从 4 码扩大到 6 码。先分配两名工头的压血和收尾。苏尔克先死，劈崖者会持续炸队。劈崖者先死，苏尔克会引发地震并抛石，躲开落点。"
          ],
          [
            "莫诺克",
            "共振回响改为火焰伤害。强化钟乳石每 5.2 秒给首领一层护盾，护盾持续时间改为永久，尽早处理给盾的钟乳石。"
          ],
          [
            "斯滕瓦格",
            "穿刺每跳伤害翻倍，持续时间由 5 秒延长到 8 秒。治疗提前照顾被钉墙的人。"
          ]
        ]
      },
      {
        "name": "巨石之核",
        "journalUrl": "https://exwind.net/zhCN/journal/725/",
        "changes": [
          [
            "限时",
            "基础限时从 30 分钟延长到 33 分钟。"
          ],
          [
            "克伯鲁斯",
            "岩石冲击、扫尾伤害各降约 17%，震地的客户端伤害数值降约 22%。"
          ],
          [
            "岩皮",
            "水晶爆裂最多点 2 人，原为 3 人。"
          ],
          [
            "欧泽鲁克",
            "源质重拳每次普攻叠加的物理增伤从 100% 改为 60%。仍按五刀循环叫坦克减伤。"
          ]
        ]
      },
      {
        "name": "迈萨拉洞窟",
        "journalUrl": "https://exwind.net/zhCN/journal/2874/",
        "changes": [
          [
            "姆罗金和内克拉克斯",
            "腐肉飞扑从 4.5 秒读条延长到 6 秒，留足时间把冲锋引到被冻结的玩家。弹幕射击移除了私人光环标记。"
          ],
          [
            "幽影缚影者",
            "缩小的伤害降低 25%。被缩小的人仍然要让开正常体型的队友。"
          ]
        ]
      },
      {
        "name": "钢铁码头",
        "journalUrl": "https://exwind.net/zhCN/journal/1195/",
        "changes": [
          [
            "限时",
            "基础限时从 30 分钟延长到 32 分钟。"
          ],
          [
            "恐轨押运员",
            "血红之球的护盾由施法者最大生命值的 15% 降到 7%。先打盾再接打断。"
          ],
          [
            "奥舍尔",
            "饥饿的狼每次近战回复从 5% 降到 2%，伤害仍会叠高。"
          ],
          [
            "小怪",
            "凶蛮战斗大师的剑刃风暴伤害提高 25%，野蛮挥砍降低 20%。爆破技师的投掷炸弹持续 6 秒，原为 10 秒。"
          ]
        ]
      }
    ]
  },
  "bosses": [
    {
      "key": "azhemoth",
      "nameZh": "艾泽巨兽",
      "phases": [
        {"label": "P1", "title": "晶体突袭", "trigger": "开场", "goal": "尖刺往边上放，水晶投石和召回都要看路径。裂地践踏给治疗留技能。", "spellIDs": [1308551, 1310958, 1308615]},
        {"label": "P2", "title": "天际辉光", "trigger": "首领升空", "goal": "两只不羁的艾泽里特拉开至少 40 码，压到接近同血，碎壳后收裂片。", "spellIDs": [1309281, 1309209, 1311557]}
      ],
      "mechanics": [
        {"title": "水晶投石与回收", "spellIDs": [1308551, 1310225, 1308609, 1310229, 1308615, 1328247], "summary": "开怪前标出水晶落点方向，投石和召回时都给路径让开。", "priority": "high", "important": true, "leaderDetails": ["水晶撞墙会按距离造成团伤，两块撞在一起也会炸团。"], "mythicNotes": ["碰撞会涉及爆裂晶簇，提前给爆炸排打断，晶簇分裂后补上打断。"], "wipePoints": ["回收水晶经过近战时仍然会击退。"]},
        {"title": "破裂尖刺与裂地践踏", "spellIDs": [1310958, 1310265, 1310268], "summary": "尖刺点名离开大团，同一侧靠边放，给水晶回收和全团转场留路。", "priority": "high", "important": true, "leaderDetails": ["践踏当下有团伤，后面还有持续伤害，治疗分开交技能。"], "wipePoints": ["尖刺落在集合位，或把下一轮转场的路堵死。"]},
        {"title": "升空后把两只艾泽里特拉开", "spellIDs": [1309281, 1309209, 1329348, 1311557, 1315453], "summary": "双坦各带一只，互相拉开至少 40 码。外壳形成后等首领落地，提前让开落点。", "priority": "high", "important": true, "leaderDetails": ["带壳时先停手换目标。落地后再打裂片，治疗盯好吸收碎片的玩家。"], "heroicNotes": ["一只到 1% 后会增强另一只，两边一起降血。"], "wipePoints": ["两只拉在一起会互相强化并减伤。"]}
      ],
      "summary": "先排水晶去向，给近战留水晶回收的走位。升空后两边各打一只艾泽里特，等落地碎壳再收裂片。",
      "order": 1,
      "nameEn": "Azhemoth",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3540/",
      "image": "assets/raids/worldcore/azhemoth/ort-v106.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/azhemoth/ort-v106.jpg", "yards": 106}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1308551, "nameZh": "水晶投石", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308551", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1310225, "nameZh": "水晶撞击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310225", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308609, "nameZh": "水晶震颤", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308609", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1310229, "nameZh": "水晶碰撞", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310229", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1328249, "nameZh": "碎裂护盾", "wowheadUrl": "https://www.wowhead.com/cn/spell=1328249", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1328247, "nameZh": "爆炸", "wowheadUrl": "https://www.wowhead.com/cn/spell=1328247", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1310958, "nameZh": "破裂尖刺", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310958", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1310268, "nameZh": "碎裂大地", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310268", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1310265, "nameZh": "裂地践踏", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310265", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308615, "nameZh": "水晶反弹", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308615", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1313406, "nameZh": "碎骨重击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1313406", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Bonecrumble Slam"},
        {"spellID": 1309281, "nameZh": "晶化外壳", "wowheadUrl": "https://www.wowhead.com/cn/spell=1309281", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1309209, "nameZh": "共鸣羁绊", "wowheadUrl": "https://www.wowhead.com/cn/spell=1309209", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1309212, "nameZh": "增幅共鸣", "wowheadUrl": "https://www.wowhead.com/cn/spell=1309212", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329348, "nameZh": "无缚回响", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329348", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315882, "nameZh": "脉动核心", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315882", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1309207, "nameZh": "光辉冲击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1309207", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1313460, "nameZh": "锁定", "wowheadUrl": "https://www.wowhead.com/cn/spell=1313460", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1327918, "nameZh": "锯齿重拳", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327918", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1327518, "nameZh": "光辉洪流", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327518", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1311557, "nameZh": "落地法术", "wowheadUrl": "https://www.wowhead.com/cn/spell=1311557", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315453, "nameZh": "艾泽里特区域封锁法术", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315453", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1311489, "nameZh": "空中护盾", "wowheadUrl": "https://www.wowhead.com/cn/spell=1311489", "categories": ["journalOnly"], "reviewStatus": "draft"}
      ],
    },
    {
      "key": "kethrezar",
      "nameZh": "凯瑟雷扎尔，湮灭之握",
      "phases": [
        {"label": "P1", "title": "湮灭之握", "trigger": "开场", "goal": "按分组进深渊领域拿虚空淬炼，满能量前核对全团覆盖。", "spellIDs": [1306631, 1310859, 1310880]},
        {"label": "P2", "title": "湮灭终局", "trigger": "首领进入第二阶段", "goal": "坦克安排深渊突袭接拳，其余玩家给喷发和幻影射线留路。", "spellIDs": [1309589, 1315707, 1308484]}
      ],
      "mechanics": [
        {"title": "深渊领域分组", "spellIDs": [1306631, 1310859, 1306935, 1307546], "summary": "领域初击由当轮小组和坦克分摊，进过领域的人记住自己的虚空淬炼。", "priority": "high", "important": true, "leaderDetails": ["内场每次冲撞都安排人进中心，其他人躲开路线。淬炼还在的人别接下一次领域初击。"], "mythicNotes": ["每次冲撞后，另一侧还会补一拳。"], "alerts": ["坦克预警"], "wipePoints": ["中心空接会导致内场群伤和昏迷。"]},
        {"title": "幻影之怒与幻影射线", "spellIDs": [1310880, 1308191, 1308484, 1305273], "summary": "满能量前核对淬炼，幻影射线点名人有条件就把线拉过其他幻影。", "priority": "high", "important": true, "leaderDetails": ["其余人移出射线，别为躲线穿过场地边界。"], "mythicNotes": ["P2 也有幻影，另外留意四处移动的吞噬之怖。"], "alerts": ["治疗预警"], "wipePoints": ["没拿到淬炼会吃长时间持续伤害和击退。"]},
        {"title": "P2 深渊突袭", "spellIDs": [1309589, 1315707, 1309615], "summary": "看挥拳侧，坦克确认中心有人接。其余人离开该侧连续爆发的路径。", "priority": "high", "important": true, "leaderDetails": ["接拳后看湮灭终末的易伤，下一次由有余量的人接。"], "alerts": ["坦克预警"], "wipePoints": ["两坦同时离开中心会触发无羁之怒。"]}
      ],
      "summary": "先分配深渊领域的人员和内场撞击，再讲满能量时的幻影走线。P2 盯住首领挥拳的一侧，坦克接中心，其他人躲沿边喷发。",
      "order": 2,
      "nameEn": "Keth'rezar, Oblivion's Grasp",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3541/",
      "image": "assets/raids/worldcore/kethrezar/ort-arena-v147.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/kethrezar/ort-arena-v147.jpg", "yards": 147},
        {"label": "反向俯视图", "path": "assets/raids/worldcore/kethrezar/ort-flipped-v147.jpg", "yards": 147},
        {"label": "侧视图", "path": "assets/raids/worldcore/kethrezar/ort-side-v163.jpg", "yards": 163}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1317945, "nameZh": "湮灭之握", "wowheadUrl": "https://www.wowhead.com/cn/spell=1317945", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1304906, "nameZh": "虚空束缚", "wowheadUrl": "https://www.wowhead.com/cn/spell=1304906", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1305273, "nameZh": "扭曲疯狂", "wowheadUrl": "https://www.wowhead.com/cn/spell=1305273", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1305304, "nameZh": "吞噬恐魔", "wowheadUrl": "https://www.wowhead.com/cn/spell=1305304", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1306631, "nameZh": "深渊领域", "wowheadUrl": "https://www.wowhead.com/cn/spell=1306631", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1306935, "nameZh": "深渊冲撞", "wowheadUrl": "https://www.wowhead.com/cn/spell=1306935", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1307546, "nameZh": "失控怒火", "wowheadUrl": "https://www.wowhead.com/cn/spell=1307546", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1310859, "nameZh": "虚空淬炼", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310859", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1310880, "nameZh": "幻影之怒", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310880", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308191, "nameZh": "幻影回响", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308191", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308484, "nameZh": "幻影湮灭", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308484", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1309589, "nameZh": "深渊突袭", "wowheadUrl": "https://www.wowhead.com/cn/spell=1309589", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315707, "nameZh": "湮灭终末", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315707", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1309615, "nameZh": "无羁之怒", "wowheadUrl": "https://www.wowhead.com/cn/spell=1309615", "categories": ["journalOnly"], "reviewStatus": "draft"}
      ],
    },
    {
      "key": "eccutus",
      "nameZh": "熔炉守望者埃库图斯",
      "phases": [
        {"label": "常规", "title": "摆矩阵、拆矩阵", "trigger": "矩阵与武器相继出现", "goal": "先清接下来会影响站位或被力场覆盖的矩阵，别把多人驱散和点名全放在同一处。", "spellIDs": [1323408, 1334330, 1321081]},
        {"label": "锻造", "title": "熔炉充能", "trigger": "首领回熔炉", "goal": "提前分配光束拦截，剩余人打首领，出来继续清矩阵。", "spellIDs": [1321646, 1323851]}
      ],
      "mechanics": [
        {"title": "用武器拆泰坦矩阵", "spellIDs": [1323408, 1334330, 1321081, 1325999, 1319247, 1334301], "summary": "利刃点名把路线对准要清的矩阵，驱散前先确认诱饵位置。圣光箭点名把弹射路线错开队友。", "priority": "high", "important": true, "leaderDetails": ["坦克正面也能拆矩阵，用之前先报，团不要站正面。", "场上的矩阵越多，首领减伤越高。优先拆卡住走位的矩阵，再交本体爆发。"], "mythicNotes": ["此前手册列出矩阵拆除后的星辰弹片和矩阵重组。71330 的矩阵条目换成了矩阵护甲，弹片保留为待团测复核的记录。"], "alerts": ["坦克预警", "控制/打断预警"], "wipePoints": ["过早驱散或点名站错，武器会打进团里，矩阵还留着。"]},
        {"title": "清场力场", "spellIDs": [1319070, 1319071, 1330931, 1319227], "summary": "清场前优先拆力场范围里的矩阵，剩余冲击叫治疗技能。", "priority": "high", "important": true, "leaderDetails": ["还要穿力场的人先拉开，别一起撞。", "封锁力场会扫过房间，踩中会受到持续伤害并减速。过场前先看走位线。", "史诗穿越清场力场时要与队友拉开 8 码，避免连带伤害。"], "alerts": ["治疗预警"], "wipePoints": ["多个矩阵一起爆，会叠长时间团伤。"]},
        {"title": "熔炉拦光束", "spellIDs": [1321646, 1323851], "summary": "分人把通往熔炉的能量线接住，分批换人。", "priority": "high", "important": true, "leaderDetails": ["光束到熔炉会让首领更快锻出下一把武器。拦线会叠持续伤害，分批换人，其他人打本体。"], "alerts": ["伤害输出预警"]}
      ],
      "summary": "每轮先看泰坦矩阵在哪里，再用点名、武器或坦克锥形清场。首领进熔炉时，再分人拦截能量光束和打本体。",
      "order": 3,
      "nameEn": "Forgewatcher Eccutus",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3542/",
      "image": "assets/raids/worldcore/eccutus/ort-v126.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/eccutus/ort-v126.jpg", "yards": 126}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1323408, "nameZh": "泰坦矩阵", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323408", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Titanic Matrices"},
        {"spellID": 1330931, "nameZh": "星辰弹片", "wowheadUrl": "https://www.wowhead.com/cn/spell=1330931", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1334330, "nameZh": "利刃锁定", "wowheadUrl": "https://www.wowhead.com/cn/spell=1334330", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Alignment Blade"},
        {"spellID": 1321081, "nameZh": "圣光箭", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321081", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Constellating Arrow"},
        {"spellID": 1325999, "nameZh": "北极星法杖", "wowheadUrl": "https://www.wowhead.com/cn/spell=1325999", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321646, "nameZh": "锻造指令", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321646", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Protocol: Forge Order"},
        {"spellID": 1323851, "nameZh": "能量光束", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323851", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Energy Beam"},
        {"spellID": 1319070, "nameZh": "清场力场", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319070", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Lens Flare"},
        {"spellID": 1319071, "nameZh": "矩阵引爆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319071", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Matrix Detonation"},
        {"spellID": 1319247, "nameZh": "秩序武器", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319247", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318610, "nameZh": "秩序武器", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318610", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1331633, "nameZh": "全息冲击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1331633", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1334301, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334301", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "矩阵护甲", "nameEn": "Matrix Armor"},
        {"spellID": 1334303, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334303", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "矩阵护甲", "nameEn": "Matrix Armor"},
        {"spellID": 1319227, "wowheadUrl": "https://www.wowhead.com/cn/spell=1319227", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "封锁力场", "nameEn": "Containment Field"}
      ],
      "patchNote": "泰坦矩阵会给首领叠减伤。新手册列出封锁力场，熔炉光束会加快下一把武器的锻造。",
    },
    {
      "key": "vixilath",
      "nameZh": "维希拉斯",
      "phases": [
        {"label": "常规", "title": "留好弹药路线", "trigger": "开场", "goal": "把暗影阵形留在搬运路线外，转火和打断飞翼恐兽。", "spellIDs": [1307630, 1307583, 1312261]},
        {"label": "火炮", "title": "开炮、封排气口", "trigger": "火炮满能量", "goal": "领指定弹药交到火炮，留人应对欧米伽光束和弹药组被点。", "spellIDs": [1308560, 1308828, 1308392]}
      ],
      "mechanics": [
        {"title": "弹药搬运与火炮", "spellIDs": [1308560, 1308828, 1308577, 1308611, 1308621, 1308563, 1308923, 1312103], "summary": "炮膛开了再领弹，搬运走干净路线。巨型炮弹的易伤留爆发，破界炮弹负责击退和处理暗影阵形。", "priority": "high", "important": true, "leaderDetails": ["安排一队处理搬运路上的小怪。排气口打开会持续掉血，装好该轮弹药后尽快关闭。"], "heroicNotes": ["泰坦抗性会限制再次操作，人员按轮次排；护盾也会保护范围内的其他生物。"], "alerts": ["伤害输出预警"], "wipePoints": ["弹药碰到暗影阵形或吃到小怪指定技能，会提前炸团。"]},
        {"title": "宇宙碰撞与欧米伽光束", "spellIDs": [1308158, 1308363, 1308392], "summary": "宇宙碰撞点名去预定位置，其余人进 10 码分摊。欧米伽光束时全团躲开正面，治疗覆盖期间的持续团伤。", "priority": "high", "important": true, "leaderDetails": ["分摊点避开下一轮领弹和装弹的路线。"], "heroicNotes": ["碰撞会留扩散毒瘴，分摊人数影响它的最大范围。"], "alerts": ["治疗预警"], "wipePoints": ["光束打正面和团伤同时发生，别留在原地硬吃。"]},
        {"title": "小怪打断和史诗外壳", "spellIDs": [1312261, 1312407, 1312506, 1327373, 1327370], "summary": "飞翼恐兽排打断；领弹的人跟小怪错开。", "priority": "high", "important": true, "leaderDetails": ["运输组被盯时先保弹，清出安全路线再继续走。"], "heroicNotes": ["小怪的黑暗之力和狂乱冲锋会引爆弹药。"], "mythicNotes": ["神谕者现身时有减伤外壳，等减伤解除再投入输出。手册列出的撤退线为 75%。"], "alerts": ["控制/打断预警"]}
      ],
      "summary": "谁领弹、谁装弹、谁帮搬运组清路，开怪前就分好。宇宙碰撞去标点分摊，别让弹药在走位线上被提前炸掉。",
      "order": 4,
      "nameEn": "Vixilath",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3543/",
      "image": "assets/raids/worldcore/vixilath/ort-v142.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/vixilath/ort-v142.jpg", "yards": 142}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1308392, "nameZh": "欧米伽光束", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308392", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308158, "nameZh": "宇宙碰撞", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308158", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308363, "nameZh": "宇宙毒瘴", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308363", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1312103, "nameZh": "动荡引爆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1312103", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1307616, "nameZh": "虚空爆发", "wowheadUrl": "https://www.wowhead.com/cn/spell=1307616", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1307630, "nameZh": "虚空爆发", "wowheadUrl": "https://www.wowhead.com/cn/spell=1307630", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1307583, "nameZh": "幽影之柱", "wowheadUrl": "https://www.wowhead.com/cn/spell=1307583", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1327510, "nameZh": "战栗震颤", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327510", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1307463, "nameZh": "虚爪猛击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1307463", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308560, "nameZh": "火炮就绪！", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308560", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308577, "nameZh": "巨型泰坦炮弹", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308577", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308611, "nameZh": "护盾弹药筒", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308611", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308621, "nameZh": "破界炮弹", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308621", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1310059, "nameZh": "动荡能量", "wowheadUrl": "https://www.wowhead.com/cn/spell=1310059", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308923, "nameZh": "泰坦抗性", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308923", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308563, "nameZh": "热量排出", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308563", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1308828, "nameZh": "请求弹药", "wowheadUrl": "https://www.wowhead.com/cn/spell=1308828", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1327373, "nameZh": "虚空壳壁", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327373", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1327370, "nameZh": "宇宙丝线", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327370", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1327501, "nameZh": "命运低语", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327501", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1312261, "nameZh": "虚空喷吐", "wowheadUrl": "https://www.wowhead.com/cn/spell=1312261", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1312407, "nameZh": "黑暗之力", "wowheadUrl": "https://www.wowhead.com/cn/spell=1312407", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326911, "nameZh": "影爪", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326911", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1312506, "nameZh": "狂乱冲锋", "wowheadUrl": "https://www.wowhead.com/cn/spell=1312506", "categories": ["journalOnly"], "reviewStatus": "draft"}
      ],
    },
    {
      "key": "oracle",
      "nameZh": "神谕者",
      "phases": [
        {"label": "P1", "title": "裂隙之境", "trigger": "开场", "goal": "外场及时压裂隙，打断吞噬灵魂；坦克把黑暗释能带出人群。", "spellIDs": [1318075, 1317648, 1322173]},
        {"label": "视界", "title": "图拉扬与阿拉托尔", "trigger": "进入未来视界", "goal": "图拉扬拉开回血锤，阿拉托尔优先处理孤独具现，留输出压满能量前的时间。", "spellIDs": [1317592, 1322765, 1321085]},
        {"label": "P2", "title": "荒芜袭来", "trigger": "首领进入第二阶段", "goal": "继续管裂隙与幻影，躲荒芜光束，进心智碎裂分摊后尽快离开迷雾。", "spellIDs": [1319578, 1319370, 1319410]}
      ],
      "mechanics": [
        {"title": "裂隙、幻影与影魔", "spellIDs": [1318075, 1318111, 1317648, 1318040, 1326654, 1333951], "summary": "排人站裂隙把它压小。吞噬幻影分好打断，影魔点名跑开，同时给它的路径让开裂隙。", "priority": "high", "important": true, "leaderDetails": ["多只幻影同一时间解除引导会一起爆，治疗提前看打断节奏。"], "heroicNotes": ["幻影爆裂会叠加，治疗技能尽量错开覆盖。"], "mythicNotes": ["选好影魔风筝路线。影魔碰到裂隙后可以远距离吞噬。"], "alerts": ["控制/打断预警"], "wipePoints": ["漏压裂隙养出黑洞，或让影魔经过裂隙。"]},
        {"title": "暗影点名与移除击退", "spellIDs": [1335113, 1335124], "summary": "暗影点名会持续掉血并减速。移除会在目标周围造成暗影伤害和击退，先离开人群再处理。", "priority": "high", "important": true, "alerts": ["治疗预警"]},
        {"title": "两种未来视界", "spellIDs": [1319530, 1317550, 1317592, 1320608, 1321085, 1322765, 1334198, 1335084], "summary": "图拉扬面朝外，战斗法师排打断。阿拉托尔视界优先挡住孤独具现，别让它撞进首领。", "priority": "high", "important": true, "leaderDetails": ["两场都看幻象能量，接近满能量时收尾优先。", "阿拉托尔视界躲好愤怒之剑的波浪，连续吃波会叠持续伤害。"], "heroicNotes": ["图拉扬的圣光之锤放远，坦克带敌人离开回血区。"], "mythicNotes": ["安排踩怨恨之火的人，火熄前注意个人易伤，别全留到最后。"], "alerts": ["伤害输出预警", "控制/打断预警"], "wipePoints": ["放任孤独具现到达阿拉托尔，会造成群伤和长时间昏迷。"]},
        {"title": "荒芜光束和全团分摊", "spellIDs": [1319578, 1319370, 1319387, 1319410], "summary": "提前标集合点。心智碎裂点名带过去，全团进分摊，结算就从迷雾里出来。", "priority": "high", "important": true, "leaderDetails": ["标点避开下次光束正面，坦克留人在近战范围。"], "alerts": ["治疗预警"], "wipePoints": ["漏接心智碎裂分摊的人会被迷惑，分完还站在迷雾里的人会被沉默。"]}
      ],
      "summary": "外场排裂隙轮换和幻影打断，两次未来视界都要赶在幻象满能量前处理掉。回到外场后，所有人知道心智碎裂在哪集合。",
      "order": 5,
      "nameEn": "The Oracle",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3544/",
      "image": "assets/raids/worldcore/oracle/ort-v84.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/oracle/ort-v84.jpg", "yards": 84}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1318075, "nameZh": "裂隙撕裂", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318075", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318111, "nameZh": "黑洞", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318111", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1317648, "nameZh": "吞噬灵魂", "wowheadUrl": "https://www.wowhead.com/cn/spell=1317648", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318040, "nameZh": "幻影爆裂", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318040", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326654, "nameZh": "锁定", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326654", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326666, "nameZh": "吞噬", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326666", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1333951, "nameZh": "裂隙充能", "wowheadUrl": "https://www.wowhead.com/cn/spell=1333951", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1316609, "nameZh": "宇宙碎片", "wowheadUrl": "https://www.wowhead.com/cn/spell=1316609", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318264, "nameZh": "命运低语", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318264", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322173, "nameZh": "黑暗释能", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322173", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322183, "nameZh": "黑暗残余", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322183", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322333, "nameZh": "灾厄预兆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322333", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1330744, "nameZh": "歼灭冲击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1330744", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322753, "nameZh": "集结圣光", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322753", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319530, "nameZh": "热忱打击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319530", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319534, "nameZh": "赎罪回响", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319534", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319533, "nameZh": "圣光之痕", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319533", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1317592, "nameZh": "圣光之锤", "wowheadUrl": "https://www.wowhead.com/cn/spell=1317592", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322765, "nameZh": "未来具现", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322765", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1317550, "nameZh": "盲目之光", "wowheadUrl": "https://www.wowhead.com/cn/spell=1317550", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1317555, "nameZh": "炽热跃击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1317555", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1332539, "nameZh": "光之力弹幕", "wowheadUrl": "https://www.wowhead.com/cn/spell=1332539", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1322725, "nameZh": "狂热打击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322725", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1321215, "nameZh": "忘却之盾", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321215", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1320608, "nameZh": "愤怒之剑", "wowheadUrl": "https://www.wowhead.com/cn/spell=1320608", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1334198, "nameZh": "怨恨之火", "wowheadUrl": "https://www.wowhead.com/cn/spell=1334198", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1334231, "nameZh": "失控怨恨", "wowheadUrl": "https://www.wowhead.com/cn/spell=1334231", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1321085, "nameZh": "失败法术", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321085", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321080, "nameZh": "无眠之心", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321080", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1319578, "nameZh": "荒芜光束", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319578", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319370, "nameZh": "心智碎裂攻势", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319370", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319387, "nameZh": "心智碎裂", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319387", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319410, "nameZh": "虚空迷雾", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319410", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1335113, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335113", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Umbral Collapse"},
        {"spellID": 1335124, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335124", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Umbral Expulsion"},
        {"spellID": 1335084, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335084", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Commander's Might"}
      ],
      "patchNote": "补入暗影减速和移除击退。心智碎裂漏接后的控制现在写为迷惑，阿拉托尔的波浪还会留下可叠加的持续伤害。",
    },
    {
      "key": "gemellus",
      "nameZh": "至尊吉美尔鲁斯",
      "phases": [
        {"label": "增殖", "title": "按标记组成星座", "trigger": "增殖开始", "goal": "按团长指定的大组与落单站位，结算前站定。", "spellIDs": [1318509, 1327136, 1327119]},
        {"label": "拆盾", "title": "处理子嗣", "trigger": "众志之盾生效", "goal": "停打本体，转火子嗣。拆盾后把爆发交在易伤窗口。", "spellIDs": [1319548, 1319409, 1319414]}
      ],
      "mechanics": [
        {"title": "增殖与组星", "spellIDs": [1318509, 1315695, 1315697, 1315698, 1327136, 1327119, 1327159], "summary": "开场先定大组集合点和独立小点，增殖读条时听指挥站成指定星形。", "priority": "high", "important": true, "leaderDetails": ["团长报这轮星座类型，击碎后按该轮强化准备后续技能。"], "heroicNotes": ["微粒点名要成小星，恒星点名要成大星；寂静湮没打断后分裂，打断分配可随分裂补位。"], "mythicNotes": ["熵点名不得组成任何星形，和要成星的组分开。"], "alerts": ["控制/打断预警"], "wipePoints": ["临结算还换组，点名站在错误的星形里。"]},
        {"title": "子嗣盾与三个强化", "spellIDs": [1319548, 1319409, 1319414, 1319416, 1322960, 1325963], "summary": "盾出来先杀子嗣。碎裂后的本体易伤留爆发，治疗准备接增强的炽白星尘。", "priority": "high", "important": true, "leaderDetails": ["一分为二后留意多次传送；群星有首对应更强的引力脉冲；宇宙入侵者对应带治疗吸收的驱散。"], "alerts": ["治疗预警"], "wipePoints": ["一直打本体护盾，拖掉可用输出窗口。"]},
        {"title": "传送留地板、坦克接击飞", "spellIDs": [1318359, 1318429, 1318160, 1315895, 1315808], "summary": "被传送点名给长期地板留位置。引力脉冲前看背后，别被推回地板。", "priority": "high", "important": true, "leaderDetails": ["坦克准备星河轰击的击飞路线，按易伤交接。驱散前看当前星座强化。"], "alerts": ["坦克预警"]}
      ],
      "summary": "开怪前先讲清大星、小星和散开三种站位。出子嗣先转火拆盾，击碎什么星座，后面就按对应强化处理。",
      "order": 6,
      "nameEn": "Gemellus Prime",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3545/",
      "image": "assets/raids/worldcore/gemellus/ort-v84.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/gemellus/ort-v84.jpg", "yards": 84}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1318509, "nameZh": "增殖", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318509", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315695, "nameZh": "星座：一分为二", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315695", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319409, "nameZh": "碎裂：一分为二", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319409", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315697, "nameZh": "星座：群星有首", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315697", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319414, "nameZh": "碎裂：虫群领袖", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319414", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315698, "nameZh": "星座：宇宙入侵者", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315698", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319416, "nameZh": "碎裂：宇宙入侵者", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319416", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322960, "nameZh": "毁灭", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322960", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319548, "nameZh": "众志之盾", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319548", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318359, "nameZh": "寰宇裂伤", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318359", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318429, "nameZh": "零度空间", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318429", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318160, "nameZh": "引力脉冲", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318160", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319554, "nameZh": "星界燃烬", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319554", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319555, "nameZh": "心灵灼烧", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319555", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1327159, "nameZh": "饥渴：熵", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327159", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1325658, "nameZh": "寂静湮没", "wowheadUrl": "https://www.wowhead.com/cn/spell=1325658", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1327136, "nameZh": "饥渴：微粒", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327136", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1327119, "nameZh": "饥渴：恒星", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327119", "categories": ["journalOnly"], "reviewStatus": "draft", "tags": ["史诗"]},
        {"spellID": 1315895, "nameZh": "星界燃烬", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315895", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315869, "nameZh": "心灵灼烧", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315869", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315808, "nameZh": "星河轰击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315808", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1325963, "nameZh": "炽白星尘", "wowheadUrl": "https://www.wowhead.com/cn/spell=1325963", "categories": ["journalOnly"], "reviewStatus": "draft"}
      ],
    },
    {
      "key": "archaedas",
      "nameZh": "阿扎达斯的回响",
      "phases": [
        {"label": "P1", "title": "泰坦的意志", "trigger": "开场", "goal": "分开禁闭圈，解连线后安排人进黑暗之蚀。守卫的共鸣要控在两端之间。", "spellIDs": [1321568, 1319895, 1319665]},
        {"label": "转场", "title": "熔毁", "trigger": "回响沉寂", "goal": "击杀腐化管理者，依次把组件送回主机。最后一件交完前站好击退位置。", "spellIDs": [1326117, 1324619, 1321042]},
        {"label": "P2", "title": "全蚀", "trigger": "回响重组", "goal": "按组接腐化之块，分开晦暗宇宙点名，看清暗影星座连线。", "spellIDs": [1318047, 1323561, 1330971]}
      ],
      "mechanics": [
        {"title": "禁闭连线和守卫共鸣", "spellIDs": [1321568, 1319895, 1326106, 1321071, 1319665, 1323334, 1334568, 1335031], "summary": "连线的人先走开，让线不再交叉，拿到未授权访问再进蚀区。守卫从首领护甲范围拉走，进出蚀区控共鸣。", "priority": "high", "important": true, "leaderDetails": ["坦克提前报共鸣，蚀外涨、蚀内跌。抑制装置进蚀区后可以按正常小怪打断处理。"], "heroicNotes": ["守卫血量到线会开一次中和护盾，优先打破。少来回跨蚀区边缘，避免连续虚空痉挛。"], "wipePoints": ["守卫涨满会永久增伤，归零会爆团。"]},
        {"title": "普攻叠伤与熔铸之击", "spellIDs": [1331618, 1317329, 1329815, 1335375, 1335384], "summary": "首领每次普攻会叠伤害，换目标清层。双坦报层数和熔铸之击易伤，别让两种压力叠在同一人身上。", "priority": "high", "important": true, "mythicNotes": ["熔铸之击会把泰坦能量打进蚀区。安排人接落点，无人命中会炸全团，落点结算后还会反弹出腐化能量。"], "alerts": ["坦克预警"]},
        {"title": "熔毁转场搬组件", "spellIDs": [1329135, 1326117, 1324619, 1325471, 1321042], "summary": "先收正在引导转储的管理者，指定人捡组件交到主机。", "priority": "high", "important": true, "leaderDetails": ["交最后一批前报团伤和击退，其他人离开闪电落点。"], "alerts": ["伤害输出预警", "治疗预警"], "wipePoints": ["组件掉地上没人拿，熔毁继续造成团伤。"]},
        {"title": "蚀光裁决、腐化之块与星座", "spellIDs": [1318047, 1323491, 1323561, 1323705, 1330345, 1330971, 1333721], "summary": "换坦后清点分组接块；尽量在治疗吸收清掉后再接下一轮。", "priority": "high", "important": true, "leaderDetails": ["晦暗宇宙点名分开放星，地上的连线绕过。"], "heroicNotes": ["新增指令：根除，躲连续弧形闪电。"], "alerts": ["坦克预警", "治疗预警"], "wipePoints": ["有腐蚀术还连续接块，伤害会明显抬高。"]}
      ],
      "summary": "P1 交叉连线先解，世界之核守卫踩蚀控共鸣。转阶段打管理者、搬部件。P2 腐化之块分批接，别让治疗吸收和落地团伤叠在一起。",
      "order": 7,
      "nameEn": "Echo of Archaedas",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3546/",
      "image": "assets/raids/worldcore/archaedas/ort-arena-v125.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/archaedas/ort-arena-v125.jpg", "yards": 125},
        {"label": "侧厅", "path": "assets/raids/worldcore/archaedas/ort-full-v102.jpg", "yards": 102},
        {"label": "侧厅中央", "path": "assets/raids/worldcore/archaedas/ort-center-v43.jpg", "yards": 43}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1317303, "nameZh": "黑暗之蚀", "wowheadUrl": "https://www.wowhead.com/cn/spell=1317303", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321568, "nameZh": "全面禁闭", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321568", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319895, "nameZh": "封锁网络", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319895", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326106, "nameZh": "未授权访问", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326106", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1333946, "nameZh": "净化协议", "wowheadUrl": "https://www.wowhead.com/cn/spell=1333946", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321060, "nameZh": "部署构造体", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321060", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321071, "nameZh": "投射镀甲", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321071", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319665, "nameZh": "泰坦共鸣", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319665", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323334, "nameZh": "腐蚀过载", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323334", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1331541, "nameZh": "回荡猛击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1331541", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1334568, "nameZh": "中和护盾", "wowheadUrl": "https://www.wowhead.com/cn/spell=1334568", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1334571, "nameZh": "中和", "wowheadUrl": "https://www.wowhead.com/cn/spell=1334571", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326841, "nameZh": "禁锢", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326841", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326870, "nameZh": "防御矩阵", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326870", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326892, "nameZh": "灭绝光线", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326892", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319739, "nameZh": "泰坦弹幕", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319739", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1317329, "nameZh": "熔铸之击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1317329", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329402, "nameZh": "复制回路", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329402", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329815, "nameZh": "破碎意志", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329815", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322317, "nameZh": "指令：旋风", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322317", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318179, "nameZh": "指令：壁垒", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318179", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1327328, "nameZh": "虚空痉挛", "wowheadUrl": "https://www.wowhead.com/cn/spell=1327328", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1325973, "nameZh": "世界之魂的共鸣", "wowheadUrl": "https://www.wowhead.com/cn/spell=1325973", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329135, "nameZh": "恶意上传", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329135", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326117, "nameZh": "转储", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326117", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1324619, "nameZh": "主机组件", "wowheadUrl": "https://www.wowhead.com/cn/spell=1324619", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1325471, "nameZh": "失控熔毁", "wowheadUrl": "https://www.wowhead.com/cn/spell=1325471", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321042, "nameZh": "核心放电", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321042", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1325258, "nameZh": "黑暗闪电", "wowheadUrl": "https://www.wowhead.com/cn/spell=1325258", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1326588, "nameZh": "世界之魂的低语", "wowheadUrl": "https://www.wowhead.com/cn/spell=1326588", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1324139, "nameZh": "全蚀", "wowheadUrl": "https://www.wowhead.com/cn/spell=1324139", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1318047, "nameZh": "蚀光裁决", "wowheadUrl": "https://www.wowhead.com/cn/spell=1318047", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323491, "nameZh": "虚无断裂", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323491", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323561, "nameZh": "腐化之块", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323561", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323705, "nameZh": "腐蚀术", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323705", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1330345, "nameZh": "晦暗宇宙", "wowheadUrl": "https://www.wowhead.com/cn/spell=1330345", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1330971, "nameZh": "暗影星座", "wowheadUrl": "https://www.wowhead.com/cn/spell=1330971", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1333721, "nameZh": "指令：根除", "wowheadUrl": "https://www.wowhead.com/cn/spell=1333721", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1335031, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335031", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Power Failure"},
        {"spellID": 1331618, "wowheadUrl": "https://www.wowhead.com/cn/spell=1331618", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Stellar Might"},
        {"spellID": 1335375, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335375", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Hardened Mote"},
        {"spellID": 1335384, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335384", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Eclipsed Mote"}
      ],
      "patchNote": "新增普攻叠伤的换坦信号，守卫的中和护盾改成单次血量触发。史诗熔铸之击还会往黑暗之蚀里投放需要接住的能量。",
    },
    {
      "key": "xalatath",
      "nameZh": "萨拉塔斯",
      "phases": [
        {"label": "P1", "title": "先驱", "trigger": "开场", "goal": "纷争低语分组站，满能量前给心灵折磨留处理时间。", "spellIDs": [1315504, 1315496, 1315516]},
        {"label": "P2", "title": "坠入黑暗", "trigger": "地平线之门打开", "goal": "进门后按追忆切换处理。安苏雷克躲导能器喷射，加里维克斯接弹药筒，萨哈达尔消誓言，迪门修斯进重力井，奥蕾莉亚错开断线，鲁拉按顺序碰符文。", "spellIDs": [1315583, 1322683, 1315586]},
        {"label": "转场", "title": "暮光的复仇", "trigger": "阿拉托尔束缚萨拉塔斯", "goal": "暮光处决落锤前集中爆发，治疗处理挣脱束缚。", "spellIDs": [1315618, 1315619]},
        {"label": "P3", "title": "蚀变女皇", "trigger": "萨拉塔斯扬升", "goal": "满能量进光之新月，出屏障后安排解救和碎片拦截。", "spellIDs": [1315643, 1315646, 1315632]}
      ],
      "mechanics": [
        {"title": "纷争、午夜之眼与心灵折磨", "spellIDs": [1315504, 1321811, 1315496, 1315502, 1332589, 1321384, 1315507, 1321531, 1335325, 1335326, 1335355], "summary": "不同纷争组拉开，午夜之眼看是飞弹、落地还是直线生物。满能量看个人梦魇，结束前完成处理。", "priority": "high", "important": true, "leaderDetails": ["午夜之眼落地前确认分摊和粉碎易伤。虚假承诺要看自己面前的投影，诱捕命中会减速。梦魇里看到 Mind Rend 先让开。"], "alerts": ["治疗预警"], "wipePoints": ["不同立场碰到一起，或在饱受磨难到期前没脱离。"]},
        {"title": "梦魇里的护盾、陨石和治疗吸收", "spellIDs": [1335366, 1335363, 1335365, 1335362], "summary": "进梦魇先看当前出现哪种效果。护盾优先打破，陨石落点安排接人，治疗抬掉吸收。客户端列出了这组技能，分组和难度变化等实战核对。", "priority": "high", "important": true, "wipePoints": ["剩余护盾会在到期时转成暗影伤害。陨石无人承接会触发额外伤害。"]},
        {"title": "安苏雷克女王的回忆", "spellIDs": [1334424, 1334430, 1334460, 1315594, 1334476], "summary": "深渊倾注点名离团放虚空导能器，留一条躲喷射和网刃的路。暴食之丝拉人时，提前看通道位置，别被拖进吞噬范围。", "priority": "high", "important": true, "leaderDetails": ["碰导能器会在两处之间传送。史诗条目还列出了深渊回响。"]},
        {"title": "加里维克斯的回忆", "spellIDs": [1334583, 1334590, 1334591, 1334613, 1334633, 1334639, 1334640], "summary": "裂破弹药筒按正面分摊易伤轮换。治疗尽快打穿机械工程师的弹药筒吸收。", "priority": "high", "important": true, "leaderDetails": ["英雄及史诗的弹药筒爆破会按剩余吸收量炸全团。超大捆劣性炸药之后，还要让开场上没炸完的延期轰翻天。"]},
        {"title": "节点之王萨哈达尔的回忆", "spellIDs": [1315600, 1315598, 1323293, 1323290, 1323119, 1323304, 1323305], "summary": "敕令出誓言，征服分摊消誓言。每轮报谁还留有誓言，唤动誓言前消完。", "priority": "high", "important": true, "leaderDetails": ["主宰看正面，虚空之翼的处斩和围攻提前让线。唤动时还有誓言会被心控。"]},
        {"title": "迪门修斯的回忆", "spellIDs": [1334712, 1334719, 1315602, 1334706, 1334679], "summary": "熄灭众星之后场上会有重力井。吞噬读条时进井，结算前留在井里，平时别碰虚空领主本体。", "priority": "high", "important": true, "leaderDetails": ["井外的人会被吸入本体触发湮灭。坦克贴近接虚空领主之拳，其他人给坦克留空间。"]},
        {"title": "奥蕾莉亚的回忆", "spellIDs": [1315604, 1315605], "summary": "终末守护的点名会持续压低受到的治疗。离吞噬之箭 30 码断线后触发重力坍缩，断线的人被击飞，其余人吃暗影团伤。", "priority": "high", "important": true, "leaderDetails": ["按顺序分批断线，治疗给团伤留覆盖。追忆版法术已在客户端表里找到，实际点名人数、间隔和难度分布待团测。"]},
        {"title": "鲁拉的回忆", "spellIDs": [1334534, 1334520, 1334530, 1334531, 1323411, 1334515, 1333316, 1315607], "summary": "死亡安魂曲按音符顺序让点名玩家碰符文。躲开黑暗星座的落点和连线，圣光虹吸裂口要在到期前填满。", "priority": "high", "important": true, "leaderDetails": ["这组符文机制对应鲁拉 P3 的玩家碰撞版。碰错会触发不谐，裂口未处理会引发星辰内爆。"]},
        {"title": "地平线之门与暮光处决", "spellIDs": [1315583, 1322683, 1315586, 1315618, 1315619], "summary": "门开后确认目标，黑暗追忆关联时尽量把伤害集中到有利于团队的位置。", "priority": "high", "important": true, "leaderDetails": ["进入暮光复仇后，把输出排进落锤前的窗口。治疗覆盖时空膨胀和萨拉塔斯挣脱时的团伤。"], "alerts": ["伤害输出预警"], "wipePoints": ["爆发开早或落锤后才补，吃不到暮光处决的伤害结算。"]},
        {"title": "吞噬世界之魂、无限之口与星河斗篷", "spellIDs": [1315643, 1315646, 1315648, 1315632, 1328956, 1315629, 1329974], "summary": "吞噬前进光之新月，拿到解救后标人开路。无限之口时离开事件视界，安排人拦碎片。", "priority": "high", "important": true, "leaderDetails": ["同类星体找对应玩家消掉，别靠近黑洞边缘做碰撞。"], "heroicNotes": ["遗忘之日和遗忘之星分开配对，日星互撞会触发聚变新星。"], "alerts": ["治疗预警"], "wipePoints": ["进屏障晚了、跨入黑洞视界，或给黑洞留下太多碎片。"]},
        {"title": "坦克安排", "spellIDs": [1315514, 1319847, 1315638, 1323912, 1315639], "summary": "P1 减伤覆盖饥饿啃袭，黑暗帝国之刃后安排交接和破治疗吸收。", "priority": "high", "important": true, "leaderDetails": ["P3 天穹陨落把目标带远，其余人离冲击点，下一次看坦克易伤换人。"], "alerts": ["坦克预警"]}
      ],
      "summary": "尾王按 PTR 手册先讲分组、转场和终局优先级。进地平线之门后再看回忆如何落位，终局先活过吞噬，再用解救开路。",
      "phaseNote": "尾王未列入本轮公开团测。精灵游侠回忆的手册子项尚待更新，奥蕾莉亚断线机制参考 71330 客户端法术表。",
      "order": 8,
      "nameEn": "Xal'atath",
      "raidKey": "worldcore",
      "raidNameZh": "世界之核",
      "journalUrl": "https://exwind.net/zhCN/journal/3051/3547/",
      "image": "assets/raids/worldcore/xalatath/ort-full-v190.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/worldcore/xalatath/ort-full-v190.jpg", "yards": 190},
        {"label": "反向俯视图", "path": "assets/raids/worldcore/xalatath/ort-flipped-v190.jpg", "yards": 190},
        {"label": "平台", "path": "assets/raids/worldcore/xalatath/ort-platform-v131.jpg", "yards": 131},
        {"label": "日蚀场地", "path": "assets/raids/worldcore/xalatath/ort-fullvoid-v242.jpg", "yards": 242},
        {"label": "日蚀平台", "path": "assets/raids/worldcore/xalatath/ort-void-v130.jpg", "yards": 130}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1315504, "nameZh": "纷争低语", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315504", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321811, "nameZh": "背叛", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321811", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315496, "nameZh": "心灵折磨", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315496", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315502, "nameZh": "饱受磨难", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315502", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322306, "nameZh": "梦魇", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322306", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315516, "nameZh": "午夜之眼", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315516", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1332490, "nameZh": "弹幕射击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1332490", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1332589, "nameZh": "坠落", "wowheadUrl": "https://www.wowhead.com/cn/spell=1332589", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1332588, "nameZh": "粉碎", "wowheadUrl": "https://www.wowhead.com/cn/spell=1332588", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321384, "nameZh": "蜂拥", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321384", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1333768, "nameZh": "伤痕", "wowheadUrl": "https://www.wowhead.com/cn/spell=1333768", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315507, "nameZh": "虚假承诺", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315507", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1321531, "nameZh": "诱捕", "wowheadUrl": "https://www.wowhead.com/cn/spell=1321531", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315514, "nameZh": "黑暗帝国之刃", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315514", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319847, "nameZh": "饥饿啃袭", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319847", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315524, "nameZh": "至高", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315524", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315588, "nameZh": "与世界之魂合一", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315588", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315583, "nameZh": "地平线之门", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315583", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322683, "nameZh": "集体回忆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322683", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319686, "nameZh": "被操纵者的回忆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319686", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1322680, "nameZh": "被操纵者的回忆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1322680", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319688, "nameZh": "被征服者的回忆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319688", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319689, "nameZh": "被吞噬者的回忆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319689", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1319690, "nameZh": "被腐化者的回忆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319690", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315604, "nameEn": "Aspect of the End", "wowheadUrl": "https://www.wowhead.com/ptr-2/spell=1315604", "categories": ["spellData"], "reviewStatus": "draft", "legacySpell": {"bossName": "宇宙之冕奥蕾莉亚", "spellID": 1239080, "nameZh": "终末守护"}},
        {"spellID": 1315605, "nameEn": "Gravity Collapse", "wowheadUrl": "https://www.wowhead.com/ptr-2/spell=1315605", "categories": ["spellData"], "reviewStatus": "draft", "legacySpell": {"bossName": "宇宙之冕奥蕾莉亚", "spellID": 1239089, "nameZh": "重力坍缩"}},
        {"spellID": 1319691, "nameZh": "沦为兵器者的回忆", "wowheadUrl": "https://www.wowhead.com/cn/spell=1319691", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315570, "nameZh": "黑暗永恒", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315570", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315586, "nameZh": "时空膨胀", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315586", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315619, "nameZh": "萨拉塔斯挣脱", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315619", "categories": ["journalOnly"], "reviewStatus": "draft", "nameEn": "Twilight Execution"},
        {"spellID": 1329253, "nameZh": "萨拉塔斯释放", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329253", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315618, "nameZh": "暮光处决", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315618", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315612, "nameZh": "虚空增效", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315612", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315615, "nameZh": "圣光强化", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315615", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315626, "nameZh": "扬升", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315626", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315643, "nameZh": "吞噬世界之魂", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315643", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315644, "nameZh": "午夜之蚀", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315644", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315645, "nameZh": "日蚀进军", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315645", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315646, "nameZh": "光之新月", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315646", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315647, "nameZh": "振奋", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315647", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315648, "nameZh": "解救", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315648", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329981, "nameZh": "世界之魂之力", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329981", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315632, "nameZh": "无限之口", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315632", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1328956, "nameZh": "无限碎片", "wowheadUrl": "https://www.wowhead.com/cn/spell=1328956", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315637, "nameZh": "碎裂宇宙", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315637", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315628, "nameZh": "星河斗篷", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315628", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329974, "nameZh": "遗忘之日", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329974", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329962, "nameZh": "聚变新星", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329962", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1329976, "nameZh": "超级新星", "wowheadUrl": "https://www.wowhead.com/cn/spell=1329976", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315629, "nameZh": "遗忘之星", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315629", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1320523, "nameZh": "超级新星", "wowheadUrl": "https://www.wowhead.com/cn/spell=1320523", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315638, "nameZh": "天穹陨落", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315638", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323912, "nameZh": "天穹重击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323912", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315639, "nameZh": "末日决战", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315639", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1315642, "nameZh": "艾泽拉斯之泣", "wowheadUrl": "https://www.wowhead.com/cn/spell=1315642", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1335355, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335355", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Mind Rend"},
        {"spellID": 1335366, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335366", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Sinister Form"},
        {"spellID": 1335363, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335363", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Sinister Mask"},
        {"spellID": 1335365, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335365", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Sinister Hand"},
        {"spellID": 1335362, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335362", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Sinister Cloak"},
        {"spellID": 1335325, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335325", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Two-Faced"},
        {"spellID": 1335326, "wowheadUrl": "https://www.wowhead.com/cn/spell=1335326", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Paltering"},
        {"spellID": 1334424, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334424", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Abyssal Infusion", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 443888, "nameZh": "深渊倾注"}},
        {"spellID": 1334430, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334430", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Abyssal Conduit", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 443915, "nameZh": "虚空导能器"}},
        {"spellID": 1334465, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334465", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Abyssal Reverberation", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 455387, "nameZh": "深渊回响"}},
        {"spellID": 1334460, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334460", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Conduit Ejections", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 444507, "nameZh": "导能器喷射"}},
        {"spellID": 1315594, "wowheadUrl": "https://www.wowhead.com/cn/spell=1315594", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Frothing Gluttony", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 445422, "nameZh": "吐沫的饕餮者"}},
        {"spellID": 1334477, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334477", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Consume", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 461408, "nameZh": "吞噬"}},
        {"spellID": 1334476, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334476", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Glutton Threads", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 445623, "nameZh": "暴食之丝"}},
        {"spellID": 1315596, "wowheadUrl": "https://www.wowhead.com/cn/spell=1315596", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Web Blades", "legacySpell": {"bossName": "安苏雷克女王", "spellID": 439299, "nameZh": "网刃"}},
        {"spellID": 1334583, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334583", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Scatterblast Canisters", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 466340, "nameZh": "裂破弹药筒"}},
        {"spellID": 1334590, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334590", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "机械工程师的弹药筒", "nameEn": "Mechengineer's Canisters", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 1220761, "nameZh": "机械工程师的弹药筒"}},
        {"spellID": 1334591, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334591", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "弹药筒爆破", "nameEn": "Canister Detonation", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 474447, "nameZh": "弹药筒爆破"}},
        {"spellID": 1334613, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334613", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Big Bad Buncha Bombs", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 465952, "nameZh": "超大捆劣性炸药"}},
        {"spellID": 1334623, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334623", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "爆破燃烧", "nameEn": "Blast Burns", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 466154, "nameZh": "爆破燃烧"}},
        {"spellID": 1334633, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334633", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Bad Belated Boom", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 466153, "nameZh": "延期轰翻天"}},
        {"spellID": 1334639, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334639", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Sapper's Satchel", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 466158, "nameZh": "工兵的背包"}},
        {"spellID": 1334640, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334640", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Suppression", "legacySpell": {"bossName": "铬武大王加里维克斯", "spellID": 467182, "nameZh": "压制"}},
        {"spellID": 1315600, "wowheadUrl": "https://www.wowhead.com/cn/spell=1315600", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Decree: Oath-Bound", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224731, "nameZh": "敕令：誓言约束"}},
        {"spellID": 1323285, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323285", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "破誓者", "nameEn": "Oath-Breaker", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224764, "nameZh": "破誓者"}},
        {"spellID": 1323293, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323293", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "唤动誓言", "nameEn": "Invoke the Oath", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224906, "nameZh": "唤动誓言"}},
        {"spellID": 1323290, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323290", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "侍王之奴", "nameEn": "King's Thrall", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224767, "nameZh": "侍王之奴"}},
        {"spellID": 1323302, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323302", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "镇压统治", "nameEn": "Subjugation Rule", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224776, "nameZh": "镇压统治"}},
        {"spellID": 1315598, "wowheadUrl": "https://www.wowhead.com/cn/spell=1315598", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Conquer", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224787, "nameZh": "征服"}},
        {"spellID": 1323119, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323119", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "主宰", "nameEn": "Vanquish", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224812, "nameZh": "主宰"}},
        {"spellID": 1323304, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323304", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "指令：处斩", "nameEn": "Command: Behead", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1224827, "nameZh": "处斩"}},
        {"spellID": 1323305, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323305", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "指令：围攻", "nameEn": "Command: Besiege", "legacySpell": {"bossName": "节点之王萨哈达尔", "spellID": 1227330, "nameZh": "围攻"}},
        {"spellID": 1334706, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334706", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "湮灭", "nameEn": "Oblivion", "legacySpell": {"bossName": "迪门修斯", "spellID": 1229327, "nameZh": "湮灭"}},
        {"spellID": 1334712, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334712", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Extinguish the Stars", "legacySpell": {"bossName": "迪门修斯", "spellID": 1231716, "nameZh": "熄灭众星"}},
        {"spellID": 1334719, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334719", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Gravity Well", "legacySpell": {"bossName": "迪门修斯", "spellID": 1232394, "nameZh": "重力井"}},
        {"spellID": 1315602, "wowheadUrl": "https://www.wowhead.com/cn/spell=1315602", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Devour", "legacySpell": {"bossName": "迪门修斯", "spellID": 1233539, "nameZh": "吞噬"}},
        {"spellID": 1334679, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334679", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Fists of the Voidlord", "legacySpell": {"bossName": "迪门修斯", "spellID": 1227665, "nameZh": "虚空领主之拳"}},
        {"spellID": 1315607, "wowheadUrl": "https://www.wowhead.com/cn/spell=1315607", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "The Dark Archangel", "legacySpell": {"bossName": "鲁拉", "spellID": 1250898, "nameZh": "黑暗天使长"}},
        {"spellID": 1323411, "wowheadUrl": "https://www.wowhead.com/cn/spell=1323411", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "黑暗星座", "nameEn": "Dark Constellation", "legacySpell": {"bossName": "鲁拉", "spellID": 1266388, "nameZh": "黑暗星座"}},
        {"spellID": 1334534, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334534", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "死亡安魂曲", "nameEn": "Death's Requiem", "legacySpell": {"bossName": "鲁拉", "spellID": 1273158, "nameZh": "死亡安魂曲"}},
        {"spellID": 1334520, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334520", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Dark Rune", "legacySpell": {"bossName": "鲁拉", "spellID": 1249609, "nameZh": "黑暗符文"}},
        {"spellID": 1334530, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334530", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "共振", "nameEn": "Resonance", "legacySpell": {"bossName": "鲁拉", "spellID": 1249582, "nameZh": "共振"}},
        {"spellID": 1334531, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334531", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameZh": "不谐", "nameEn": "Dissonance", "legacySpell": {"bossName": "鲁拉", "spellID": 1249584, "nameZh": "不谐"}},
        {"spellID": 1334515, "wowheadUrl": "https://www.wowhead.com/cn/spell=1334515", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Light Siphon", "legacySpell": {"bossName": "鲁拉", "spellID": 1266897, "nameZh": "圣光虹吸"}},
        {"spellID": 1333316, "wowheadUrl": "https://www.wowhead.com/cn/spell=1333316", "categories": ["journalOnly"], "reviewStatus": "draft", "introducedBuild": "71330", "nameEn": "Stellar Implosion", "legacySpell": {"bossName": "鲁拉", "spellID": 1266898, "nameZh": "星辰内爆"}}
      ],
      "patchNote": "黑暗追忆的技能已对照旧首领手册。技能明细会标出沿用的旧译，并同时保留当前技能 ID 和旧版法术链接。",
    },
    {
      "key": "noctinaxx",
      "nameZh": "诺克提纳克斯",
      "phases": [
        {"label": "循环", "title": "落晶、打脆、转火", "trigger": "崩落后出现艾泽里特水晶", "goal": "躲开落点，由坦克引音波、点名组引俯冲，让输出收掉脆弱水晶。", "spellIDs": [1294387, 1323462, 1297079]},
        {"label": "结算", "title": "共鸣尖啸与回响", "trigger": "首领蓄力", "goal": "尖啸前清水晶；回响突袭要看出去和收回两次，保持分散。", "spellIDs": [1294383, 1302850]}
      ],
      "mechanics": [
        {"title": "用音波和俯冲开水晶", "spellIDs": [1294387, 1323462, 1297079, 1294390, 1323836], "summary": "坦克用音波冲击对准水晶，团员离开直线。俯冲点名把分摊带到要开的水晶边。", "priority": "high", "important": true, "leaderDetails": ["俯冲要超过 5 人参与才能按手册触发脆弱。水晶脆弱就转火，击破后利用艾泽里特涌动。"], "alerts": ["坦克预警", "伤害输出预警"], "wipePoints": ["俯冲人数不足或音波没穿过水晶，会漏掉水晶。"]},
        {"title": "尖啸和两段回响", "spellIDs": [1294383, 1294385, 1302850, 1323566], "summary": "尖啸前报场上还剩几块水晶。治疗给尖啸预留技能，回响走位保持间距。", "priority": "high", "important": true, "leaderDetails": ["回响先从首领出去再收回来，两段都要看。"], "mythicNotes": ["尖啸震碎仍活着的水晶会施加 10 层艾泽里特碎片。"], "alerts": ["治疗预警"], "wipePoints": ["躲过第一道回响后马上集合，会把收回来的爆炸传给旁边的人。"]}
      ],
      "summary": "用音波和俯冲把水晶打成脆弱，再转火水晶拿增伤。共鸣尖啸前清掉还活着的水晶，别把问题留给治疗。",
      "order": 1,
      "nameEn": "Noctinaxx",
      "raidKey": "gearhold",
      "raidNameZh": "齿轮堡",
      "journalUrl": "https://exwind.net/zhCN/journal/3086/3549/",
      "image": "assets/raids/gearhold/noctinaxx/ort-v125.jpg",
      "maps": [
        {"label": "首领场地", "path": "assets/raids/gearhold/noctinaxx/ort-v125.jpg", "yards": 125}
      ],
      "reviewStatus": "draft",
      "timelines": {},
      "spells": [
        {"spellID": 1298667, "nameZh": "艾泽里特共鸣", "wowheadUrl": "https://www.wowhead.com/cn/spell=1298667", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1294387, "nameZh": "崩落", "wowheadUrl": "https://www.wowhead.com/cn/spell=1294387", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1294390, "nameZh": "脆弱", "wowheadUrl": "https://www.wowhead.com/cn/spell=1294390", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323836, "nameZh": "艾泽里特涌动", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323836", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1294383, "nameZh": "共鸣尖啸", "wowheadUrl": "https://www.wowhead.com/cn/spell=1294383", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1294385, "nameZh": "艾泽里特碎片", "wowheadUrl": "https://www.wowhead.com/cn/spell=1294385", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1297079, "nameZh": "俯冲轰炸", "wowheadUrl": "https://www.wowhead.com/cn/spell=1297079", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1302850, "nameZh": "回响突袭", "wowheadUrl": "https://www.wowhead.com/cn/spell=1302850", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323462, "nameZh": "音波冲击", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323462", "categories": ["journalOnly"], "reviewStatus": "draft"},
        {"spellID": 1323566, "nameZh": "坠落碎片", "wowheadUrl": "https://www.wowhead.com/cn/spell=1323566", "categories": ["journalOnly"], "reviewStatus": "draft"}
      ],
    },
  ]
};
