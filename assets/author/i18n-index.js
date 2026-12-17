/* =========================================================
   i18n-index.js —— 首页英文词条
   ---------------------------------------------------------
   中文是页面原始内容，这里只提供 en。
   切回「中文」时引擎会用 data-i18n-base 精确还原。
   ========================================================= */
(function (global) {
  'use strict';
  var I = global.PMI18N;
  if (!I) return;

  /* meta / title */
  I.add({
    'meta.desc': { en: 'Pale Mist is a three-person crew building small Android tools — simple, offline-first, ad-free. AI assists, humans write the code.' }
  });

  /* ---------------- 选择器规则（静态文案） ---------------- */
  I.rules({
    'title': { en: 'Pale Mist — Under the Mist, Ideas Grow' },

    /* 导航 */
    '.nav-links a.nav-pill': { en: 'WEB STUDIO' },

    /* HERO */
    '#hero .hero-top .tag-lime': { en: 'ANDROID TOOLS · CHARGING' },
    '.hero-mark': { en: 'Under the mist<br>Ideas grow<br>— EST. 2024' },
    '.hero-lead': {
      en: 'We are three people working in the fog. We build <b>small Android tools</b>: simple, usable offline, never stuffed with ads. ' +
          'AI only assists — we write almost every line of the code ourselves.'
    },
    '#hero .hero-actions a': { en: ['View the works →', 'Join the crew', 'Our idea ↓'] },

    /* 章节大标题：英文为主行，中文保留为副行 */
    '.sec-title': {
      en: [
        'It Starts in the Mist<br><em>雾起于此</em>',
        'Six Charging Lines<br><em>六路充能</em>',
        'Three of a Kind<br><em>三人同行</em>',
        'Work Spectrum<br><em>作品光谱</em>',
        'Five Steps to Power<br><em>五步成电</em>',
        'Two Branch Lines<br><em>两条支线</em>',
        'Same Frequency<br><em>同频的人</em>'
      ]
    },
    '#branches .sec-note': {
      en: 'PAST THE MAIN PAGE, CONTENT SPLITS INTO TWO BRANCHES:<br>ONE SHOWS WHAT WE HAVE BUILT,<br>ONE SAYS WHAT WE CAN BUILD FOR YOU.'
    },

    /* 01 关于 */
    '.about-main .lead': { en: 'A small crew making <em>Android utilities</em> — only simple, useful, unbloated things.' },
    '.about-main .body': {
      en: [
        'From prototype 0 to shipped 1. Slow is fine, as long as we keep moving forward. ' +
        'We do not chase trends — we chase that spark: performance, feel, detail, and everything that works without a network.',
        'Anime-style aesthetics are our base colour — we get cel shading, we get light, we get that one heartbeat of a moment. ' +
        'A single stunning frame is nothing; delivering it reliably in volume is the real skill.'
      ]
    },
    '#about .fact span': { en: ['CREW', 'PRODUCTS', 'SHIPPED', 'MODEL CALLS'] },

    /* 04 作品 */
    '.works-intro': {
      en: 'The work spectrum collects everything we <b>built by hand from 0 to 1</b>: Android apps, AI applications, illustration, short video and music. ' +
          'Every piece starts as a sketch, then goes through prompts, generation and manual retouching until it becomes something you can install, play or ship. ' +
          'Filter by colour band below, and tap any card for its backstory.'
    },
    '#loadMore': { en: 'Load more ↓' },

    /* 斜切过渡 */
    '.swipe-sub': { en: 'From the work spectrum into our production line.' },

    /* 06 理念 */
    '#idea .sec-idx': { en: '06 / IDEA — what we believe' },
    '.manifesto-list li > span': {
      en: [
        'Simple beats fancy — if a module can stay unsplit, it stays unsplit; if one dependency can go, it goes.',
        'Start from <span class="ring">the user experience</span>, never from the tech stack.',
        'AI is a tool, not the author — most of the code is still ours.',
        'Shipping beats talking — <span class="ring ring-2">small steps, fast laps</span>, put up a build people can install.',
        'Fog this thick still cannot stop anyone walking forward. While there is life, there is striving.'
      ]
    },

    /* 07 支线 */
    '.branch-tag': { en: ['ARCHIVE', 'SERVICE DESK'] },
    '.branch-title': { en: ['Every work, item by item', 'We also take commissions'] },
    '.branch-body': {
      en: [
        'Everything built by hand from 0 to 1 lives here: Android apps, AI apps, AI illustration, AI video, AI music and web pages. Filter by colour band; open any entry for background, method, technical notes and result data.',
        'Company sites, product landing pages, personal portfolios, event and fan-support pages, plus redesigns and performance work on existing sites. Design by hand, code by hand — AI speeds us up, it never replaces judgement.'
      ]
    },
    '.branch-list li': {
      en: [
        'Category filter with remembered state',
        'Details in page, no jump away',
        'Capability matrix & production notes',
        'Three tiers with reference pricing',
        'Six-step delivery process & outputs',
        'Stack, performance and a11y targets'
      ]
    },
    '.branch-go': { en: ['Open the archive <i>→</i>', 'Services & pricing <i>→</i>'] },

    /* 08 同频 */
    '.finale-kicker': { en: 'MOTTO' },
    '.finale-motto': { en: 'Life goes on —<br>so does the fight' },
    '.finale-body': {
      en: 'No forms here, no contact details, no data collected at all. ' +
          'Want to talk about a project, a collab or joining the crew? Just say a line in the QQ group — ' +
          'light a lamp in the fog and if we see it, we answer.'
    },
    '#joinBtn': { en: 'Join us →' },
    '#finale .hero-actions a': { en: 'Browse the works again ↓' },
    '.finale-meta': { en: 'QQ GROUP · 1060858099 / note “Pale Mist” when requesting' },
    '.gauge-top .mono-lbl': { en: 'CHARGE / TEAM BATTERY' },
    '.gauge-tip': { en: 'Keep scrolling to charge the team · bottom of page = full cell' },

    /* 页脚 */
    '.footer-col h4': { en: ['SITE', 'BRANCHES', 'LEGAL'] },
    '.footer-col a': {
      en: [
        'About', 'Capabilities', 'Crew', 'Works', 'Pipeline', 'Idea', 'Frequency',
        'Work archive', 'Web studio · pricing', 'All branch lines'
      ]
    },
    '.footer-bottom > span:first-child': {
      en: 'PALE MIST © <span id="year">2026</span> — all rights reserved'
    },

    /* 抽屉 */
    '.drawer-foot': { en: 'Under the mist, ideas grow.' },

    /* 跳转层 */
    '.redirect-content h2': { en: 'Redirecting<br><span>正在跳转</span>' },
    '.redirect-badge': { en: 'SYSTEM · REDIRECT' },

    /* 文档弹窗（正文条款保留中文原文，只换标题 / 标签 / 按钮） */
    '.doc-ok': { en: 'Got it' }
  });

  /* ---------------- 词表（JS 渲染 + 重复短标签） ---------------- */
  I.glossary({
    /* 字幕带 */
    '生命不息，奋斗不止': { en: 'WHILE THERE IS LIFE, THERE IS STRIVING' },

    /* HERO 顶行 */
    '安卓工具 · 充能中': { en: 'ANDROID TOOLS · CHARGING' },

    /* 02 能力 */
    '安卓工具 App': { en: 'Android utilities' },
    '轻量、实用、开箱即用，从原型到签名上架一条龙。': { en: 'Light, practical, ready to open — prototype all the way to a signed store release.' },
    'AI 辅助开发': { en: 'AI-assisted development' },
    'AI 只做辅助：写脚手架、查文档，核心逻辑还是自己写。': { en: 'AI only assists: scaffolding and docs lookups. The core logic is still written by us.' },
    '大模型与提示词': { en: 'LLMs & prompts' },
    '选型、微调、提示词体系，把通用模型调成你的形状。': { en: 'Model selection, fine-tuning and prompt systems — bending a general model into your shape.' },
    '二次元视觉': { en: 'Anime visuals' },
    '角色设定、三视图、赛璐璐上色与光影，一整套语言。': { en: 'Character design, turnarounds, cel shading and lighting — one complete visual language.' },
    '影像与声音': { en: 'Motion & sound' },
    '分镜、运镜、配音与剪辑，把静态资产变成故事。': { en: 'Storyboards, camera moves, voice-over and edit — turning static assets into a story.' },
    '全流程量产': { en: 'Full-line production' },
    '单张惊艳不稀奇，稳定地批量交付才叫能力。': { en: 'One stunning frame is easy; delivering steadily in volume is the skill.' },

    /* 03 成员 */
    '创意与算法': { en: 'Creative & algorithms' },
    '视觉与生成': { en: 'Visuals & generation' },
    '影像与声音': { en: 'Motion & sound' },
    '雾里先点灯的人，负责照亮方向。': { en: 'The one who lights a lamp in the fog sets the direction.' },
    '把不可能拆成二十步，然后一步一步走。': { en: 'Break the impossible into twenty steps, then walk them one by one.' },
    '画面上没有偶然，每一笔都是设计。': { en: 'Nothing on screen is accidental — every stroke is designed.' },
    '好看只是及格线，让人记住才算过。': { en: 'Looking good only passes; being remembered counts.' },
    '光会走，声音会留，故事就活了。': { en: 'Light travels, sound stays behind — and the story comes alive.' },
    '最后一秒还在改，是因为还能更好。': { en: 'Still editing at the last second, because it can always be better.' },

    /* 04 作品标签与卡片 */
    'AI 应用': { en: 'AI APPS' },
    'AI 绘画': { en: 'AI ART' },
    'AI 视频': { en: 'AI VIDEO' },
    'AI 音乐': { en: 'AI MUSIC' },
    '雾灯 · 记账 APP': { en: 'Foglight · expense tracker' },
    '极简记账应用，离线可用，图表用 Canvas 手写，包体压到 8 MB 以内。': { en: 'A minimal expense app that works offline; charts hand-written in Canvas, APK kept under 8 MB.' },
    'PM STUDIO · 创作工具箱': { en: 'PM STUDIO · creator kit' },
    '团队自用的创作工具集：素材库、批量导出、提示词版本管理。': { en: 'Our in-house creator toolkit: asset library, batch export, prompt version control.' },
    '提示词工作台': { en: 'Prompt Workbench' },
    '提示词版本管理 + 批量出图 + 结果打分，团队每天在用。': { en: 'Prompt versioning + batch generation + result scoring — used by the team every day.' },
    '角色卡生成器': { en: 'Character Card Forge' },
    '输入人设，输出三视图 + 表情集 + 立绘，5 分钟一套。': { en: 'Feed it a character brief, get turnarounds + expressions + a standing pose in five minutes.' },
    '雾中少女 · 主视觉': { en: 'Girl in the Mist · key visual' },
    '原创画集主视觉，赛璐璐打底 + 手绘高光，定稿 12 版后收敛。': { en: 'Key visual for an original art book — cel base with hand-painted highlights, settled after 12 revisions.' },
    '霓虹街区 · 概念短片': { en: 'Neon District · concept film' },
    '30 秒概念短片，分镜到成品 6 天，图生视频 + 局部重绘。': { en: 'A 30-second concept film, storyboard to final in six days — image-to-video plus targeted inpainting.' },
    '数字人 · 直播切片': { en: 'Virtual Human · stream clips' },
    '数字人口播 + 实时口型，切片复用了同一套管线。': { en: 'Virtual presenter with real-time lip-sync; the clips reuse the same pipeline.' },
    '电子少女 · 角色 EP': { en: 'Cyber Girl · character EP' },
    '三首原创曲 + 角色声线，人声由模型打底再做人工修音。': { en: 'Three original tracks with a character voice — model base vocals, then tuned by hand.' },

    /* 05 管线 */
    '选题': { en: 'Pick' },
    '找到那个非做不可的点': { en: 'Find the one point worth building' },
    '锁定选题 · 建立需求卡与验收标准': { en: 'Topic locked · requirement card and acceptance criteria set' },
    '提示词设计': { en: 'Prompt design' },
    '把感觉翻译成模型听得懂的语言': { en: 'Translate a feeling into what a model understands' },
    '提示词版本 v1 · 风格与构图约束写入': { en: 'Prompt v1 · style and composition constraints written' },
    '生成': { en: 'Generate' },
    '批量出图，快速试错': { en: 'Batch output, fail fast' },
    '批量生成中 · 单次任务 128 张候选': { en: 'Batch generating · 128 candidates per run' },
    '精修': { en: 'Retouch' },
    '手修细节，补上灵魂': { en: 'Fix details by hand, add the soul' },
    '人工精修 · 局部重绘 + 光影与描边校正': { en: 'Manual retouch · inpainting + light, shadow and line correction' },
    '成品交付': { en: 'Delivery' },
    '打包 · 签名 · 上架': { en: 'Package · sign · publish' },
    '打包签名 · 交付物入库并归档': { en: 'Packaged and signed · deliverables stored and archived' },

    /* 页脚 / 抽屉 / 文档弹窗里的重复短标签 */
    '返回顶部': { en: 'Back to top' },
    '关于': { en: 'About' },
    '能力': { en: 'Capabilities' },
    '成员': { en: 'Crew' },
    '作品': { en: 'Works' },
    '管线': { en: 'Pipeline' },
    '理念': { en: 'Idea' },
    '同频': { en: 'Frequency' },
    '作品档案库': { en: 'Work archive' },
    '网页定制 · 报价': { en: 'Web studio · pricing' },
    '看全部支线': { en: 'All branch lines' },
    '同频 · 加入': { en: 'Frequency · join us' },
    '隐私政策': { en: 'Privacy Policy' },
    '用户协议': { en: 'Terms of Use' },
    '免责声明': { en: 'Disclaimer' },
    'Cookie 政策': { en: 'Cookie Policy' },
    '网站地图': { en: 'Sitemap' },
    'PALE MIST · 隐私政策': { en: 'PALE MIST · PRIVACY' },
    'PALE MIST · 用户协议': { en: 'PALE MIST · TERMS' },
    'PALE MIST · 免责声明': { en: 'PALE MIST · DISCLAIMER' },
    'PALE MIST · COOKIE 政策': { en: 'PALE MIST · COOKIES' },
    'PALE MIST · 网站地图': { en: 'PALE MIST · SITEMAP' },

    /* 跳转层 */
    '正在跳转<br><span>Redirecting</span>': { en: 'Redirecting<br><span>正在跳转</span>' },
    '即将跳转到 QQ 群「MECARA QING」': { en: 'Opening the QQ group “MECARA QING”' },
    '已在新标签页打开 · 若未跳转请允许弹窗，或扫码加群': { en: 'Opened in a new tab · allow pop-ups if nothing happened, or join by QR code' },
    '作品详情即将上线 · 想细聊请加 QQ 群': { en: 'Work details coming soon · join the QQ group to talk it through' },
    '动效已开启': { en: 'Motion effects on' },
    '动效已关闭': { en: 'Motion effects off' }
  }, [
    '.ticker-row span',
    '.hero-top span',
    '.filter-bar .filter',
    '#capList h3', '#capList p',
    '#crew .tag-lime', '.member-tag', '.member-quote', '.member-motto',
    '#worksGrid .work-tag', '#worksGrid .work h3', '#worksGrid .work-desc',
    '#pipeSteps h3', '#pipeSteps p',
    '.drawer-links a', '.footer-col button', '.footer-legal a',
    '#docTabs button', '#docTitle', '#docKicker',
    '.redirect-content h2', '.redirect-tip'
  ]);
})(window);
