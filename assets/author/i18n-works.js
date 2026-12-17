/* =========================================================
   i18n-works.js —— 档案库页（works.html）英文规则表
   只写 en；中文是原始内容，切回 zh 由引擎从 data-i18n-base 还原。
   数组 = 按文档顺序分配给命中的多个元素。
   ========================================================= */
(function (global) {
  'use strict';
  if (!global.PMI18N) return;

  global.PMI18N.rules({

    /* ---------- 头部 ---------- */
    'title': { en: 'Works Archive — Pale Mist / FULL SPECTRUM' },

    '#archive .sec-idx': { en: 'ARCHIVE / ALL WORKS' },
    '#archive .sec-title': { en: 'Works Archive<br><em>Full Spectrum</em>' },

    '.aw-lead': {
      en: 'A record of what we <b>built from scratch, 0 to 1</b>: Android apps, AI apps, AI art, AI video, AI music and web. An entry is more than a screenshot — it is a story: why it started, what broke on the way, what we shipped. The list shares one source with the home page spectrum; click any card for its full file.'
    },
    '.aw-hero-meta li:nth-child(2) b': { en: 'Never stop creating' },

    /* ---------- 统计条 ---------- */
    '.aw-stat-lbl': { en: ['TOTAL', 'BANDS', 'SHIPPED', 'REACH'] },
    '.aw-stat > p': {
      en: [
        '8 launch products + 3 web / custom cases',
        'APP · AI apps · art · video · music · web',
        'In sync with the home readouts: 9 shipped'
      ] /* 4th = #awChannels, filled by works.js */
    },
    '.aw-stats-note': {
      en: 'Source: home-page WORKS archive + team delivery records · in sync with index.html READOUTS · entries get appended, never deleted'
    },

    /* ---------- 网格与筛选 ---------- */
    '#grid .sec-title': { en: 'Browse by band<br><em>Pick A Band</em>' },
    '.filter-bar .filter': {
      en: ['ALL', 'APP', 'AI Apps', 'AI Art', 'AI Video', 'AI Music', 'Web']
    },

    /* ---------- 字幕带（装饰性滚动文案） ---------- */
    '.ticker-row span:first-child': { en: ['Never stop creating', 'Never stop creating'] },

    /* ---------- 制作手记 ---------- */
    '#notes .sec-title': { en: 'Field Notes<br><em>How We Work</em>' },
    '#notes .aw-note h3': {
      en: [
        'Treat prompts like code',
        'Human retouch after every batch',
        'Speed and size are design issues',
        'Fallbacks before effects'
      ]
    },
    '#notes .aw-note p:last-of-type': {
      en: [
        'Early on our prompts lived in chat logs: one line — "cel shading + backlight" — drifted into five versions across three people, and nobody could say which image came from which. So we manage prompts like code: split into role / style / constraints, each versioned on its own, results written back to the version. Even a one-word change keeps a diff; good samples sink into a template library, bad ones log the failure reason. With time you see it saves the cost of redrawing a whole afternoon.',
        'Spitting out 128 candidates per task is easy; picking the one you can deliver is not. Our fixed pass: batch generate → pick by hand → inpaint the flaws → Photoshop the linework, light and color temperature. Key visual A-005 converged after 12 locked versions; the EP vocals took 14 passes. One stunning frame proves nothing — keeping frame 1 and frame 128 so close you cannot tell them apart is what makes a shop orderable.',
        'For the ledger app we drew charts by hand in Canvas instead of pulling in a library — a chart lib brings weight, style fights and one more thing that can fail to open. The package stayed under 8 MB; mid-range cold start measured 480 ms. The habit carried into web: this archive uses no external images and no framework — every thumbnail is drawn with CSS gradients and geometry, and the three new files together weigh under 40 KB. Small is not OCD: it is the user\u2019s second of download and whether it still works on a weak signal.',
        'However many effects, we ask first: is the page still fine when it is off? Turn on system reduce-motion and every entrance animation stops here; the FX button in the nav kills all site effects with one tap, saved locally so the next visit looks the same; with JavaScript fully disabled the archive shows a readable notice instead of a blank screen. Cards are keyboard-reachable — Enter or Space opens the detail. Effects are bonus points; usable is the passing grade.'
      ]
    },

    /* ---------- 能力矩阵 ---------- */
    '#matrix .sec-title': { en: 'Capability Matrix<br><em>Six Lines</em>' },
    '.aw-cap': { en: 'Six production lines · tooling and sample output (representative archive IDs in the last column)' },
    '.aw-matrix thead th': { en: ['Ability', 'Tooling & method', 'Typical output', 'Sample archive'] },
    '.aw-line': {
      en: ['Android dev', 'Front-end', 'Motion', 'AI illustration', 'AI video', 'AI audio']
    },
    '.aw-matrix tbody td:nth-child(2)': {
      en: [
        'Kotlin · Jetpack Compose · Room · Coroutines · R8 & resource compression · hand-drawn Canvas charts',
        'Native HTML/CSS/JS · CSS variables & Grid · SVG geometry · Canvas 2D · zero frameworks, zero external links',
        'In-house PMAnim library · IntersectionObserver · passive + rAF throttling · keyframes & transform',
        'ComfyUI workflows · ControlNet shape lock · character-consistency refs · inpainting · Photoshop polish',
        'Image-to-video with first/last-frame control · storyboard first · DaVinci grading · layered mixing · batch subtitle templates',
        'Voice-model synthesis + line-by-line manual tuning · DAW arranging · stem mixing · master loudness matching'
      ]
    },
    '.aw-matrix tbody td:nth-child(3)': {
      en: [
        'Offline-ready ledger app, team creation toolbox, signed AAB and store listing kit',
        'Brand sites, online art books, one-page landers — whole site kept around 200 KB',
        'Ray particle field, line-by-line title wipes, scroll energy rail and battery gauge — all one-click off',
        'Art-book key visual, character turnarounds and expression sets, cover and merch crops',
        '30-second concept films, digital-human talking heads, livestream highlight cuts, vertical shorts',
        'Three-track character EPs, voice-over, deliverable stems and master'
      ]
    },

    /* ---------- 结尾 CTA ---------- */
    '#cta .sec-title': { en: 'Which one do you want to see?<br><em>Talk To Us</em>' },
    '.aw-cta-lead': {
      en: 'Every entry here can be talked through in detail: why we built it, how, and where it could still be better. Orders, collabs, joining the crew — just say a line in the QQ group; for services and quotes, head to the services page.'
    },
    '.hero-actions a': { en: ['See if we take work →', 'Back to home'] },
    '.mono-lbl': { en: 'QQ GROUP / number (plain text, nothing collected)' },
    '.aw-cta-meta': {
      en: 'Note "Pale Mist" when joining · say which archive ID you want<br>Crew: P.M (creative & algorithms) / Abl (visual & generation) / Xiaojia (film & sound)'
    },

    /* ---------- 页脚 ---------- */
    '.footer-col h4': { en: ['SITE', 'LEGAL'] },
    '.footer-col a': {
      en: ['Home', 'Services', 'Works archive', 'About', 'Crew', 'Pipeline', 'Join us',
           'Privacy', 'Terms', 'Disclaimer', 'Cookie policy', 'Sitemap']
    },
    '.footer-bottom > span': {
      en: 'PALE MIST © <span id="year">2026</span> — All rights reserved'
    },
    '.footer-legal a': { en: ['Privacy', 'Terms', 'Disclaimer', 'Cookie policy', 'Sitemap'] },

    /* ---------- 移动端抽屉 ---------- */
    '.drawer-links a': {
      en: ['Works archive', 'Services', 'Home', 'About', 'Crew', 'Pipeline', 'Ideas', 'Sync · Join']
    },
    '.drawer-foot': { en: 'Beneath the mist, ideas grow.' },

    /* ---------- 详情面板静态部分 ---------- */
    '.aw-nav-btn': { en: ['← Prev', 'Next →'] },
    '.aw-ok': { en: 'Close archive' }
  });

  /* ---------- 档案数据词典：中文原文为 key，英文为译文 ----------
     引擎在切到 en 时扫描下列选择器的叶子节点，按 trim 后的文本精确替换；
     切回 zh 时由 data-i18n-gz 还原，所以 works.js 里的中文始终是唯一事实来源。 */
  global.PMI18N.glossary({
    "雾灯 · 记账 APP": { en: "Foglight · expense tracker" },
    "极简记账应用，离线可用，图表用 Canvas 手写，包体压到 8 MB 以内。": { en: "A minimal expense app that works offline. Charts hand-drawn on Canvas, the APK kept under 8 MB." },
    "应用商店": { en: "App store" },
    "Canvas 手写图表": { en: "Hand-drawn Canvas charts" },
    "APK 8 MB 以内": { en: "APK under 8 MB" },
    "自己记账记了三年，试过的应用要么强制登录要么开屏广告，数据想导出来还得充值。想明白一件事：记账工具的第一职责是让人愿意每天打开，于是决定做一个离线也能用的。": { en: "Three years of logging my own spending. Every app I tried either forced a login or ran splash ads, and exporting the data sat behind a top-up. One thing got clear: an expense tool’s first job is making you want to open it every day — so we built one that works with no connection." },
    "砍掉云同步与账号体系，只留记账、分类、报表三张页": { en: "Cut cloud sync and accounts entirely — only three screens left: entry, category, report" },
    "图表不引第三方库，用 Canvas 直接画折线与环形图": { en: "No chart library; line and ring charts drawn straight on Canvas" },
    "内置 CSV 导入导出，数据随时能带走，不做任何锁": { en: "CSV import and export built in — take your data whenever, no lock-in" },
    "Kotlin / Jetpack Compose，界面全声明式": { en: "Kotlin / Jetpack Compose, the whole UI declarative" },
    "Room 本地数据库 + 协程写入，断网照常记": { en: "Room local database with coroutine writes — logging works offline" },
    "Canvas 自绘图表，配色沿用团队蓝图纸语言": { en: "Self-drawn Canvas charts in the team’s blueprint palette" },
    "R8 混淆与资源压缩，依赖逐个审后再加": { en: "R8 obfuscation and resource shrinking; each dependency reviewed before it lands" },
    "包体 7.6 MB，控制在 8 MB 红线内": { en: "7.6 MB build, inside the 8 MB red line" },
    "中端机冷启动实测约 480 ms": { en: "About 480 ms cold start, measured on a mid-range phone" },
    "日常记账全流程离线可用": { en: "The full daily logging flow works offline" },
    "签名 APK 与上架用 AAB": { en: "Signed APK plus AAB for the release" },
    "上架材料：截图、简介、隐私说明": { en: "Listing kit: screenshots, description, privacy note" },
    "后续版本走同一条分支流程，可持续迭代": { en: "Later versions follow the same branch flow, so it stays iterable" },
    "PM STUDIO · 创作工具箱": { en: "PM STUDIO · creator toolkit" },
    "团队自用的创作工具集：素材库、批量导出、提示词版本管理。": { en: "Our in-house creator toolkit: asset library, batch export, prompt version control." },
    "内部工具": { en: "Internal tooling" },
    "素材库 + 批量导出": { en: "Asset library + batch export" },
    "提示词版本管理": { en: "Prompt version control" },
    "团队每日在用": { en: "In daily use by the team" },
    "三个人各自攒的脚本越攒越乱：一个在 Windows 上批处理，一个在手机上手动重命名，还有一个全靠记忆。与其互相问「你那张图哪来的」，不如收进一个工具箱。": { en: "The three of us had three piles of rotting scripts: one batching on Windows, one renaming by hand on a phone, one living entirely in someone’s memory. Instead of asking \"where did that render come from\", we moved it all into one toolbox." },
    "把散落的批处理脚本收进统一入口，一套快捷键": { en: "Scattered batch scripts under one entry point with one set of shortcuts" },
    "素材入库自动重命名、压缩、写水印与来源标记": { en: "Ingest auto-renames, compresses and stamps watermark and source" },
    "提示词按版本存，改动可回滚、可并排对比出图差异": { en: "Prompts stored per version — roll back, or compare renders side by side" },
    "Android 与桌面端共用同一套存储层": { en: "Android and desktop share one storage layer" },
    "本地 SQLite 做素材索引，检索按标签 + 时间": { en: "Local SQLite asset index, searched by tag + time" },
    "批处理管线：生成 → 重命名 → 压缩 → 打包": { en: "Batch pipeline: generate → rename → compress → package" },
    "操作日志留痕，谁改的哪一版一眼能查": { en: "Action log keeps a trail — who changed which version is obvious" },
    "一次导出 200 张素材约 40 秒": { en: "200 assets exported in about 40 seconds" },
    "提示词历史版本累计 300+": { en: "300+ prompt versions stored so far" },
    "团队三人每天都在用，没有替代品": { en: "All three of us use it every day; nothing replaces it" },
    "内部安装包与更新说明": { en: "Internal installer and release notes" },
    "快捷键与流程手册": { en: "Shortcut sheet and process manual" },
    "可按模块拆出来单独交付": { en: "Modules can be split out and delivered on their own" },
    "提示词工作台": { en: "Prompt Workbench" },
    "AI 应用": { en: "AI App" },
    "提示词版本管理 + 批量出图 + 结果打分，团队每天在用。": { en: "Prompt versioning + batch rendering + result scoring — the team uses it daily." },
    "提示词版本树": { en: "Prompt version tree" },
    "批量 128 张 / 次": { en: "128 images per batch" },
    "结果打分回写": { en: "Score write-back" },
    "提示词散落在聊天记录里，同一句风格描述被三个人改出五个版本，出图好坏全靠回忆。这个工作台要解决的不是生成，是「可追溯」。": { en: "Prompts were scattered through chat logs — three people had edited one style sentence into five versions, and whether a render was good lived in memory. What this workbench solves is not generation, it is traceability." },
    "提示词拆成「角色 / 风格 / 约束」三段，各自存版本": { en: "A prompt splits into role / style / constraint, each versioned separately" },
    "一次任务批量出 128 张候选，队列里能看进度与失败原因": { en: "One job queues 128 candidates, with progress and failure reasons visible" },
    "出图结果打分回写到对应版本，好样本自动进模板库": { en: "Render scores write back to the version that made them; good samples enter the template library" },
    "模板变量 + 版本树 diff，改动可视化": { en: "Template variables plus version-tree diff, so edits are visible" },
    "任务队列与失败重试，断点续跑": { en: "Task queue with retries, resumable from the break point" },
    "评分字段反查有效 token 组合，形成风格清单": { en: "Scores query back the token combinations that worked, building a style list" },
    "接本地模型或云端 API 均可，接口层统一": { en: "Local model or cloud API — either fits, the interface layer is one shape" },
    "单次批量任务 128 张候选": { en: "128 candidates per batch job" },
    "沉淀有效提示词模板 120 套": { en: "120 working prompt templates banked" },
    "出图返工量下降约一半": { en: "Render rework cut by roughly half" },
    "内网 Web 工具，浏览器直接用": { en: "Intranet web tool, used straight from a browser" },
    "可导出为独立脚本复用": { en: "Can be exported as standalone scripts" },
    "与 A-002 工具箱共用一套版本记录": { en: "Shares one version history with the A-002 toolkit" },
    "角色卡生成器": { en: "Character Card Forge" },
    "输入人设，输出三视图 + 表情集 + 立绘，5 分钟一套。": { en: "Feed it a character brief, get turnarounds + expression set + standing pose in five minutes." },
    "Web 与静态托管": { en: "Web & static hosting" },
    "人设字段结构化": { en: "Structured character fields" },
    "三视图 + 表情集": { en: "Turnarounds + expression set" },
    "5 分钟一套": { en: "Five minutes a set" },
    "给同人项目做角色立绘，同一个设定要反复出正、侧、背三视图，手调一致性能耗掉半天。既然设定是结构化的，就把结构化这一步交给工具。": { en: "Commission work for a fan project meant drawing the same character front, side and back again and again; keeping them consistent by hand cost half a day. The brief was already structured, so we handed the structuring to a tool." },
    "把「脸型 / 发色 / 服装 / 配饰」拆成可填字段，不留自由发挥的模糊项": { en: "Face, hair, outfit and accessories become fill-in fields — no vague free-text left" },
    "一次生成正、侧、背三视图，再加六组表情": { en: "One run gives front, side and back views plus six expression groups" },
    "输出统一分辨率与图层规范，可直接进下游视频或直播切片": { en: "Fixed resolution and layer spec, ready to drop into video or clip work downstream" },
    "固定种子 + 角色一致性参考，保证不换脸": { en: "Seeded generation plus a character-consistency reference, so the face never swaps" },
    "分区重绘只改局部，其余像素不动": { en: "Regional repaint changes one area and leaves every other pixel alone" },
    "模板导出 PNG 与分层 PSD": { en: "Templates export PNG and layered PSD" },
    "浏览器端表单，不收集任何输入信息": { en: "A browser-side form that stores none of what you type" },
    "一套完整角色卡约 5 分钟": { en: "A complete character card in about five minutes" },
    "表情集 6–9 张 / 套": { en: "6–9 expression sheets per set" },
    "三视图一致性可用率约八成，剩余靠手修": { en: "Turnaround consistency lands around 80% usable; the rest is retouched by hand" },
    "Web 页面，打开即用": { en: "A web page — open it, use it" },
    "角色卡 ZIP 包（三视图 + 表情 + 立绘）": { en: "Character card ZIP (turnarounds + expressions + pose)" },
    "可作为我们绘图管线的前置环节": { en: "Sits in front of our illustration pipeline" },
    "雾中少女 · 主视觉": { en: "Girl in the Mist · key visual" },
    "AI 绘画": { en: "AI Art" },
    "原创画集主视觉，赛璐璐打底 + 手绘高光，定稿 12 版后收敛。": { en: "Key visual for an original art book — cel shading under hand-painted highlights, settled after 12 revisions." },
    "社交平台": { en: "Social platforms" },
    "赛璐璐打底 + 手绘高光": { en: "Cel base + hand-painted highlights" },
    "定稿 12 版": { en: "12 revisions to final" },
    "印刷级输出": { en: "Print-grade output" },
    "画集需要一张能定调子的主视觉：雾、少女、光，三件事得同时说清楚，还要能撑住印刷。这类图最怕「好看但没有话」，所以先从叙事开始。": { en: "An art book needs one image that sets the tone: mist, a girl, light — all three said at once, and strong enough to survive print. These visuals risk looking good and saying nothing, so we started from the story." },
    "从 40 张草图收敛到 12 版定稿，每一版记一句「它不对在哪」": { en: "40 sketches narrowed to 12 finalists, each with one line on what was wrong with it" },
    "赛璐璐打底保证形准，再手绘高光与雾气层次": { en: "Cel base keeps the form accurate; highlights and mist layers are painted by hand" },
    "统一色温，配齐封面、内页、周边三种裁切": { en: "One colour temperature, with cover, inner-page and merchandise cuts all supplied" },
    "风格参考锁定 + 局部重绘改构图": { en: "Locked style reference plus regional repaints to move composition" },
    "Photoshop 精修描边、光影与噪点控制": { en: "Photoshop pass over line weight, light and grain control" },
    "输出 6000×8000 印刷尺寸，CMYK 预校色": { en: "Output at 6000×8000 print size with CMYK soft proofing" },
    "延展尺寸用同一套约束参数，避免二次跑形": { en: "Extensions reuse the same constraint set, so nothing drifts a second time" },
    "定稿 12 版 / 候选 40+": { en: "12 finalists out of 40+ candidates" },
    "主视觉 6000×8000 印刷级": { en: "Key visual at 6000×8000, print grade" },
    "延展封面、内页、周边共 9 张": { en: "9 derivative pieces across cover, inner pages and merchandise" },
    "印刷源文件": { en: "Print-ready source files" },
    "社媒横竖版裁切各一套": { en: "One landscape and one portrait crop set for social" },
    "可商用授权与来源说明": { en: "Commercial licence and provenance notes" },
    "霓虹街区 · 概念短片": { en: "Neon District · concept film" },
    "AI 视频": { en: "AI Video" },
    "30 秒概念短片，分镜到成品 6 天，图生视频 + 局部重绘。": { en: "A 30-second concept film, storyboard to final in six days — image-to-video plus targeted repaints." },
    "视频平台": { en: "Video platforms" },
    "30 秒成片": { en: "30-second cut" },
    "分镜到成品 6 天": { en: "Six days from storyboard to final" },
    "图生视频 + 局部重绘": { en: "Image-to-video + regional repaints" },
    "想把静态的霓虹街区设定跑成会动的东西，顺便验证一件事：没有外部团队，我们自己能不能独立出片。": { en: "We wanted a still neon district to start moving, and to settle one question: with no outside studio, can we ship a film ourselves." },
    "先画 18 格分镜再进视频，节奏在纸上定死": { en: "18 storyboard panels drawn before any video — pacing locked on paper" },
    "关键帧用图生视频，衔接镜头手动画中间态": { en: "Key frames via image-to-video, transitions interpolated by hand" },
    "声音分三层：环境底噪、霓虹电流、鼓点": { en: "Sound in three layers: room tone, neon hum, percussion" },
    "图生视频 + 首尾帧控制，减少随机漂移": { en: "Image-to-video with first/last frame control to reduce random drift" },
    "局部重绘补穿帮帧，避免整段重跑": { en: "Repaint single broken frames instead of re-running the whole shot" },
    "DaVinci Resolve 调色与分层混音": { en: "Grading and stem mixing in DaVinci Resolve" },
    "竖版 / 横版 / 封面从同一工程导出": { en: "Vertical, horizontal and cover exported from one project" },
    "成片 30 秒 / 1080P": { en: "30 seconds at 1080P" },
    "分镜 18 格 / 候选片段 90+": { en: "18 panels / 90+ candidate clips" },
    "MP4 与 ProRes 双格式": { en: "Both MP4 and ProRes" },
    "分镜表与工程文件": { en: "Storyboard sheets and project files" },
    "可拆竖版、横版、封面三套交付": { en: "Splits into vertical, horizontal and cover deliveries" },
    "数字人 · 直播切片": { en: "Virtual Human · stream clips" },
    "数字人口播 + 实时口型，切片复用了同一套管线。": { en: "A virtual presenter with real-time lip-sync; the clips reuse the very same pipeline." },
    "口型实时对齐": { en: "Real-time lip-sync" },
    "一套管线复用": { en: "One pipeline, reused" },
    "长直播切短": { en: "Long streams cut short" },
    "两小时直播没人看完，但里面至少有十段值得单独发。问题是切片要快、要风格统一，还不能每条都像不同的人。": { en: "Nobody watches two hours of live, yet there were at least ten moments worth posting on its own. The problem: cut fast, keep one style, and stop every clip looking like a different person." },
    "数字人口播 + 实时口型对齐，先把「人」稳住": { en: "Virtual presenter with live lip-sync — steady the \"person\" first" },
    "从长直播按语义切高光段，不靠时长硬切": { en: "Highlights split from a long stream by meaning, not by duration" },
    "字幕条、片头、封面全部走同一套模板": { en: "Caption bar, intro and cover all come from one template set" },
    "TTS 音色打底，逐句人工修音后再驱动口型": { en: "TTS base voice, tuned line by line by hand before it drives the mouth" },
    "口型驱动与时间轴对齐，误差控制在 2 帧内": { en: "Lip-sync aligned to the timeline, error kept inside two frames" },
    "批量字幕模板 + 封面自动合成": { en: "Batch caption templates plus automatic cover compositing" },
    "与 A-006 共用同一条渲染管线": { en: "Runs on the same render pipeline as A-006" },
    "单条切片产出约 15 分钟": { en: "About 15 minutes per finished clip" },
    "月产 40+ 条": { en: "40+ clips a month" },
    "口型对齐可用率约九成": { en: "Lip-sync usable around 90% of the time" },
    "竖版 9:16 成片": { en: "9:16 vertical masters" },
    "字幕 SRT 文件": { en: "SRT caption files" },
    "可交付切片模板与流程文档": { en: "Clip templates and process docs included" },
    "电子少女 · 角色 EP": { en: "Cyber Girl · character EP" },
    "AI 音乐": { en: "AI Music" },
    "三首原创曲 + 角色声线，人声由模型打底再做人工修音。": { en: "Three original tracks with a character voice — model base vocals, then tuned by hand." },
    "音频平台": { en: "Audio platforms" },
    "三首原创曲": { en: "Three original tracks" },
    "角色声线": { en: "A character voice" },
    "模型打底 + 人工修音": { en: "Model base + manual tuning" },
    "画集里的角色应该有自己的声音。做一张三首歌的 EP，既是画集的延伸，也是逼自己把「声音能不能交付」这条路走通。": { en: "A character in an art book should have a voice. A three-track EP extends the book, and forces us to prove the audio route is deliverable too." },
    "先写角色小传再写词，避免句子谁都能唱": { en: "Character biography written before the lyrics, so the lines could not be sung by just anyone" },
    "人声用模型打底，逐句人工修音：气口、齿音、尾音": { en: "Vocals laid down by model, then tuned line by line: breath, sibilance, tail" },
    "三首歌共用一套音色与混响参数，保证是「同一个人」": { en: "All three songs share one voice and reverb setup, so it stays the same person" },
    "词曲与编曲分工推进，先定情绪曲线再配器": { en: "Lyrics and arrangement advance separately — emotion curve first, instrumentation after" },
    "声线模型合成 + 手修，不接受一版到底": { en: "Voice model plus hand edits; one pass is never accepted" },
    "分轨混音，母带按平台响度对齐": { en: "Stem mixing, master loudness aligned per platform" },
    "同一套音色参数可复用给口播配音": { en: "The same voice parameters reuse for voice-over work" },
    "3 首 / 总时长约 7 分 40 秒": { en: "3 tracks / about 7 min 40 s total" },
    "人声修音迭代 14 版": { en: "Vocal tuning iterated 14 versions" },
    "交付分轨 + 母带": { en: "Stems and master delivered" },
    "320kbps MP3 与 WAV 母带": { en: "320kbps MP3 plus WAV masters" },
    "分轨工程文件": { en: "Stem session files" },
    "封面、歌词与上架信息": { en: "Cover, lyrics and listing metadata" },
    "薄雾官网 · PaleMist.site": { en: "PaleMist.site — brand site" },
    "网页": { en: "WEB" },
    "团队品牌官网：纯静态、零框架，动效全部自研且可一键关闭。": { en: "Our brand site: pure static, zero frameworks, every effect hand-built and switchable in one click." },
    "纯静态 · 零框架": { en: "Static · zero frameworks" },
    "自研 PMAnim 动效库": { en: "In-house PMAnim library" },
    "FX 一键关闭": { en: "Effects off in one click" },
    "团队需要一个能说清「我们做什么」的地方，顺便把做过的东西归档。买模板最快，但那不是我们想交出去的手艺。": { en: "The team needed one place that says what we do, with an archive of what we have made. A bought template was fastest, but that is not the craft we want to hand over." },
    "蓝图纸网格 + 等宽标签 + 荧光能量块的视觉语言自己定": { en: "Our own visual language: blueprint grid, monospace labels, fluorescent energy blocks" },
    "动效全部走 CSS 变量与 class 开关，一个按钮能全关": { en: "Every effect runs on CSS variables and class toggles — one button kills them all" },
    "无障碍与降级放在最前面：减弱动效、noscript、键盘可达": { en: "Accessibility and fallback come first: reduced motion, noscript, keyboard reach" },
    "原生 HTML / CSS / JS，无框架无外部图片": { en: "Native HTML / CSS / JS — no framework, no external images" },
    "自研 PMAnim：射线场、逐行擦出、滚动能量轨、字幕带": { en: "PMAnim: ray field, line-by-line wipe, scroll energy rail, caption band" },
    "滚动监听一律 passive + rAF 节流，无常驻循环": { en: "Scroll listeners are always passive and rAF-throttled, no idle loops" },
    "内容数据与渲染分离，改文案不动结构": { en: "Content data separated from rendering — copy edits never touch structure" },
    "首屏资源控制在 200 KB 级": { en: "Above-the-fold payload kept in the 200 KB range" },
    "零框架、零图片外链": { en: "Zero frameworks, zero external image links" },
    "动效可一键关闭，支持系统减弱动效": { en: "Effects off in one click, system reduced-motion honoured" },
    "静态站点源码": { en: "Static site source" },
    "可部署到任意静态托管": { en: "Deploys to any static host" },
    "本档案库页即在此基础上派生的分支页": { en: "This archive page is a branch derived from it" },
    "雾集 · 在线画集": { en: "Mist Gallery — online art book" },
    "画集的网页版：按页滚动看图，图片懒加载与低清占位。": { en: "The art book’s web edition: scroll page by page, lazy-loaded images behind low-res placeholders." },
    "按页滚动看图": { en: "Scroll page by page" },
    "懒加载 + 模糊占位": { en: "Lazy loading + blur placeholders" },
    "横竖屏各自排版": { en: "Separate portrait and landscape layouts" },
    "实体画集印量有限，很多拿不到纸质版的朋友只能看手机。于是做一本在线版，但要保留翻书那种节奏，而不是甩一个九宫格。": { en: "The print run was small, so most friends only ever saw it on a phone. We made an online edition, but kept the rhythm of turning pages instead of dumping a photo wall." },
    "用按页滚动的浏览方式，一页一个呼吸，不做大图墙": { en: "Page-by-page browsing — one breath per page, no grid of thumbnails" },
    "图片懒加载 + 低清模糊占位，弱网也能往下翻": { en: "Lazy loading plus low-res blur placeholders so it still scrolls on a weak signal" },
    "横屏与竖屏分别调字号与留白，不做等比缩放": { en: "Type size and whitespace tuned per orientation, never just scaled" },
    "IntersectionObserver 控制加载与入场": { en: "IntersectionObserver drives loading and entrances" },
    "CSS 渐变占位，避免白屏闪烁": { en: "CSS gradient placeholders to avoid white flashes" },
    "图片按平台自动导出多尺寸": { en: "Images auto-exported in per-platform sizes" },
    "无依赖单页，可直接扔进任意托管": { en: "A dependency-free single page you can drop on any host" },
    "48 页 / 约 60 张图": { en: "48 pages / about 60 images" },
    "首屏只加载当前页": { en: "Only the current page loads first" },
    "移动端不依赖横向滚动": { en: "No horizontal scrolling on mobile" },
    "静态站源码": { en: "Static site source" },
    "多尺寸图片导出脚本": { en: "Multi-size image export script" },
    "可作为定制案例的模板底座": { en: "Doubles as the template base for custom briefs" },
    "PM 展台 · 定制落地页": { en: "PM Booth — custom landing page" },
    "给客户做的一页式落地页：文案结构先行，不装 CMS。": { en: "A one-page landing built for a client: copy structure first, no CMS installed." },
    "一次需求一页交付": { en: "One brief, one page" },
    "文案结构先行": { en: "Copy structure first" },
    "零信息收集": { en: "Zero data collection" },
    "朋友的产品要上线，只需要一页能把事讲清楚的东西，不需要后台、不需要 CMS，更不需要为此再养一个系统。": { en: "A friend’s product was launching and needed a single page that explains it — no dashboard, no CMS, and no extra system to keep alive afterwards." },
    "先把卖点写成三段，再决定版式与图片顺序": { en: "Write the pitch in three paragraphs first, then decide layout and image order" },
    "所有素材本地化，不依赖第三方 CDN 与统计脚本": { en: "Every asset local; no third-party CDN, no analytics script" },
    "只留按钮跳转，页面不放任何输入框收集信息": { en: "Buttons only — not one input field on the page" },
    "单页 HTML + 一份样式表，可离线存档": { en: "One HTML file plus one stylesheet, archivable offline" },
    "CSS Grid 双版式，手机 / 桌面各一套断点": { en: "CSS Grid in two layouts, own breakpoints for phone and desktop" },
    "动效仅用 keyframes 与 transform": { en: "Motion uses keyframes and transforms only" },
    "部署脚本一条命令，交付后客户可自行维护": { en: "One command to deploy; the client maintains it after handover" },
    "单页交付 2 天": { en: "Two days to deliver the page" },
    "资源体积约 90 KB": { en: "About 90 KB of assets" },
    "手机与桌面双版式，无横向溢出": { en: "Phone and desktop layouts, no horizontal overflow" },
    "单文件 HTML 或静态目录": { en: "A single HTML file or a static directory" },
    "部署说明与截图": { en: "Deployment notes and screenshots" },
    "文案改版不动结构，只改数据层": { en: "Copy revisions touch the data layer, never the structure" },
    "作品详情": { en: "Archive entry" }
  }, [
    '#worksGrid .work h3', '#worksGrid .work-desc', '#worksGrid .aw-tech li',
    '.aw-dlg-title', '.aw-dlg-desc', '.aw-dlg-p', '.aw-dlg-ul li', '.aw-chip', '.ticker-row span'
  ]);
})(window);
