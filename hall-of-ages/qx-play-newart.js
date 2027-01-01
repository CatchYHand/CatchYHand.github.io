// 古典新武将的标记图（GPT 生成，朴素青铜外圈，和神将 / 魔将的标记区分开）
window.QX_NEW_ART = window.QX_NEW_ART || {};
window.QX_NEW_ART.tok = {"resist": "qxi/625b12235b4c3e.webp", "misjudge": "qxi/b9ac52b5f775e3.webp", "longing": "qxi/45d5266a68827d.webp", "switch": "qxi/d90328497682c5.webp"};
// 【扬帆远航】换座位特效：维京长船（船头朝右）与浪花尾迹
window.QX_NEW_ART.vfx = {"ship": "qxi/703da9f88bc11f.webp", "wake": "qxi/f654b7546fa367.webp"};
// 文艺复兴新武将：苏莱曼【明法审令】四花色、维萨里【精密解剖】三选项图标
window.QX_NEW_ART.opt = {"suit_spade": "qxi/bc1510e89a6b1a.webp", "suit_heart": "qxi/9f59880caf05a3.webp", "suit_club": "qxi/6c3cf0bdbd2546.webp", "suit_diamond": "qxi/7553d6742d8b4a.webp", "dissectSha": "qxi/dd13d962a02ea9.webp", "dissectDraw": "qxi/3f802cad9b5271.webp", "dissectHp": "qxi/0f720aed5510b0.webp"};
// 文艺复兴新武将：限定技横幅（古腾堡【活字印刷】、塞万提斯【骑士幻梦】）
window.QX_NEW_ART.splash = {"testament": "qxi/59d6370c7e00ff.webp", "press": "qxi/b6a596ec0843a5.webp", "quixote": "qxi/256acaa68b2154.webp"};
// 革新新武将：艾达【分析引擎】两个选项图标
Object.assign(window.QX_NEW_ART.opt, {"engineUp": "qxi/1d8b258f200609.webp", "engineDown": "qxi/122d623ad20b62.webp"});

window.QX_NEW_ART.grog = {"zh": {"sym": "qxi/42b38d1cf0599f.webp", "arc_top": "qxi/4b7960f1bd8681.webp", "arc_bot": "qxi/242305694ed4f1.webp"}, "en": {"sym": "qxi/dc54853387bc57.webp", "arc_top": "qxi/9454bb6a717306.webp", "arc_bot": "qxi/2e02bd1fe6aaea.webp"}};
window.QX_NEW_ART.small = {"windfall-zh": "qxi/0e6ad97a61d0f2.webp", "windfall-en": "qxi/7cc78b01efdde4.webp"};   // 修过的小卡图（覆盖 qxa/small 里的同名图）

// 大牌面覆盖（qxa/large 不能单独更新）：冬将军描述改为「改为弃置其两张牌」（去掉「依次 / one at a time」）
window.QX_NEW_ART.large = Object.assign(window.QX_NEW_ART.large || {}, {"winter-en": "qxi/561a55683feeef.webp", "winter-zh": "qxi/d147af48d99aaf.webp"});

/* 改过文字的卡牌大图（统一术语：draw 1 / discard 1 card / take 1 card，并与当前效果一致） */
window.QX_NEW_ART.large = Object.assign(window.QX_NEW_ART.large || {}, {"sabotage-en": "qxi/cce8e028a63341.webp", "sabotage-zh": "qxi/d84cd530a52b70.webp", "pilfer-en": "qxi/c2d048bde76243.webp", "pilfer-zh": "qxi/a8caf1cecadcde.webp", "greekfire-en": "qxi/198db77c736f9a.webp", "greekfire-zh": "qxi/94f42854770864.webp", "gemini-en": "qxi/d62a13bfcdd8e4.webp", "gemini-zh": "qxi/3cb50217853416.webp", "trident-en": "qxi/12ca967f896bdf.webp", "trident-zh": "qxi/0f63e0033de9d7.webp"});

/* 【血债血偿】选项图标：弃置军备区 / 受到 1 点伤害 */
window.QX_NEW_ART.opt = Object.assign(window.QX_NEW_ART.opt || {}, {"vengeanceArsenal": "qxi/666ad9be1ed7f3.webp", "vengeanceHit": "qxi/212a62d8cf5715.webp"});

/* 珀耳塞福涅：「榴籽」标记、【冥果之契】两个选项图标 */
window.QX_NEW_ART.opt = Object.assign(window.QX_NEW_ART.opt || {}, {"seedWinter": "qxi/1935fd59094be0.webp", "seedSpring": "qxi/978e59c22f4a2b.webp"});
window.QX_NEW_ART.tok.seed = "qxi/bf6768328a088e.webp";

/* 亚瑟王：两个蓄力技的标记 */
window.QX_NEW_ART.tok.ch_roundtable = "qxi/2eea6aa0781d11.webp";
window.QX_NEW_ART.tok.ch_sovereign = "qxi/b67811e2a1dd69.webp";
window.QX_NEW_ART.fxArthur = {"table":"qxi/13d09f84245476.webp","sword":"qxi/e0fa70d51dfbd8.webp","stone":"qxi/4b4a57dde1b0b4.webp","plb":"qxi/ed5a47e91161ec.webp","plg":"qxi/331ec3c01384e6.webp","pll":"qxi/7296b2246234d7.webp"};
window.QX_NEW_ART.ham = {"sin_set":"qxi/2f960d15b8dc9c.webp","sin_damage":"qxi/2621185aff74e4.webp","sin_loseHp":"qxi/da80a649d919b7.webp","sin_maxHp":"qxi/37bf924bc69db3.webp","sin_discard":"qxi/4b4d1e311b3932.webp","sin_chain":"qxi/77b7c0ac8797b5.webp","sin_flip":"qxi/faec1213c35cd2.webp","sin_loseSkill":"qxi/d06443b361da77.webp","sin_nullify":"qxi/bc1ee6658a03ac.webp","gl_damage":"qxi/78008f5e35d113.webp","gl_loseHp":"qxi/7396cbe6082c65.webp","gl_maxHp":"qxi/4e4f2372ed7461.webp","gl_discard":"qxi/83e2fa9206c27d.webp","gl_chain":"qxi/8622eea8c4bab5.webp","gl_flip":"qxi/b4ceacf9075b47.webp","gl_loseSkill":"qxi/40bc617aeb0c98.webp","gl_nullify":"qxi/2e07691e4428d8.webp","stele":"qxi/5b69ca6aed4612.webp"};
window.QX_NEW_ART=window.QX_NEW_ART||{};window.QX_NEW_ART.dur={por:1,pos:{conquest:[.174,.195,.358],war:[.818,.195,.363],famine:[.144,.521,.38],finality:[.856,.521,.383]},gate:"qxi/1d095a24b7001c.webp",r_conquest:"qxi/c9c5f7fe14cd69.webp",r_conquest2:"qxi/5e07296c3aad41.webp",r_war:"qxi/2bfba60172b99c.webp",r_famine:"qxi/f4847fab3e7c95.webp",r_finality:"qxi/580e80f7bcddcb.webp"};
window.QX_NEW_ART.dur.apoc="qxi/dfcecb40f5560f.webp";window.QX_NEW_ART.dur.apocbg="qxi/719a7b8dfd0397.webp";window.QX_NEW_ART.dur.apocink="qxi/be03f2b4c1c8b1.webp";
window.QX_NEW_ART.dur.tok="qxi/32493a1ff065f2.webp";
window.QX_NEW_ART.dur.pq={conquest_zh:"qxi/e13c8dfe811315.webp",conquest_en:"qxi/b6c91b9446c0f1.webp",war_zh:"qxi/6f0e2656c30db8.webp",war_en:"qxi/41ac34b167ab5f.webp",famine_zh:"qxi/8dce7be2de726e.webp",famine_en:"qxi/d81275b66ed7d8.webp",finality_zh:"qxi/fa672fddf99cab.webp",finality_en:"qxi/96d8cd630805a8.webp"};window.QX_NEW_ART.dur.btn={conquest:"qxi/c1f702405278ec.webp",war:"qxi/996789d29849e5.webp",famine:"qxi/3cf4e3cb0b4aa7.webp",finality:"qxi/947d41f6250bd8.webp"};window.QX_NEW_ART.dur.rite={d:{conquest:"qxi/d900972f525aee.webp",war:"qxi/6cb05f256eb0f1.webp",famine:"qxi/6577404b9a5274.webp",finality:"qxi/403ba04b94c2c3.webp"},m:{conquest:"qxi/a55d6fe57b8bfe.webp",war:"qxi/6ca1d11d075f19.webp",famine:"qxi/ccbd536fdab6f4.webp",finality:"qxi/38538e8d1ec549.webp"},z:{conquest:"qxi/8a0137a4e70db4.webp",war:"qxi/ce45deeff122f4.webp",famine:"qxi/23e93db5351e87.webp",finality:"qxi/67d0b7fb86d77e.webp"},e:{conquest:"qxi/1b36e67354654f.webp",war:"qxi/f8ec5d82cedf19.webp",famine:"qxi/dc684d63d33e0a.webp",finality:"qxi/40929123a8e700.webp"}};
window.QX_NEW_ART.pers={disc:'qxi/8f640a473838eb.webp'};
window.QX_NEW_ART.win={"persephone": {"t": "qxi/c9d05a870ceedb.webp", "b": "qxi/6068bc22bfab1e.webp", "m": "qxi/102a2f74dbbb38.webp", "w": 1400, "h": 933, "ins": [138, 58, 100]}, "arthur": {"t": "qxi/36bef5b8ba5036.webp", "b": "qxi/7800c968a06db5.webp", "m": "qxi/3d7a689a2ed6e3.webp", "w": 1400, "h": 933, "ins": [138, 68, 182]}, "hammurabi": {"t": "qxi/3a2c4da127ce49.webp", "b": "qxi/0853ed9f1bf54c.webp", "m": "qxi/51ac22a5ae9513.webp", "w": 1400, "h": 933, "ins": [150, 74, 140]}, "fiend": {"t": "qxi/61378e2771d10c.webp", "b": "qxi/957e7554a2eb56.webp", "m": "qxi/54fe8445146b25.webp", "w": 1400, "h": 931, "ins": [150, 62, 126]}};
