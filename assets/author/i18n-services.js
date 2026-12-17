/* =========================================================
   i18n-services.js —— services.html 英文词条（中 / EN）
   ---------------------------------------------------------
   只声明 en：中文始终是 HTML 里的原文，切回 zh 由引擎精确还原。
   价格（¥）、数字、URL、技术栈名称一律保持原样。
   多条命中的选择器用数组，按文档顺序逐条分配。
   ========================================================= */
(function () {
  'use strict';

  if (!window.PMI18N) return;

  window.PMI18N.rules({

    /* ---------------- 标签页标题 ---------------- */
    'head > title': {
      en: 'Custom Web Commissions — Pale Mist | WEB COMMISSION'
    },

    /* ---------------- 01 SERVICE DESK ---------------- */
    '.tag-lime': { en: 'Booking now · 2 slots left' },

    '.svc-title': { en: 'Custom Sites<br>Now Booking<br><em>WEB COMMISSION</em>' },

    '.svc-lead': {
      en: [
        'Beyond our own tools, the PM crew also <b>takes custom web work</b>: company sites, landing pages, portfolios, event pages, anime and fan sites, plus redesigns and speed-ups. Three people, one pipeline — we only ever build 2—4 jobs at a time.',
        'AI makes us faster — docs, scaffolding, placeholder copy, batch cropping. But <b>every line that ships is hand-written</b>: no templates, no site builders, no encrypted or obfuscated code. What you get at handover is source you can read, change and maintain yourself.'
      ]
    },

    '.hero-actions a': {
      en: ['Pricing →', 'Scope', 'Works ↓', 'Find us →', 'Works']
    },

    '#deskLog': {
      en: '<b>[ok ]</b> Queue: 2 / 4 desks, 2 booked this month\n' +
          '<b>[ok ]</b> Fastest start: 3 days after the brief locks\n' +
          '<b>[.. ]</b> In build: brand site ×1 (ships 11/24)\n' +
          '<b>[ok ]</b> Rush lane: open, rate +30%\n' +
          '<b>[!! ]</b> Declined: price-only asks, no budget, “show me a draft first”'
    },

    '.svc-facts .fact b': { en: ['2—4', '5 days', '100%', '1 yr'] },
    '.svc-facts .fact span': { en: ['Parallel', 'Fastest', 'Source', 'Revisions'] },

    /* ---------------- 本页目录 ---------------- */
    '.svc-toc a': {
      en: ['02 Scope', '03 Pricing', '04 Process', '05 Stack',
           '06 Deliverables', '07 FAQ', '08 Notice', '09 Start']
    },

    /* ---------------- 能量字幕带 ---------------- */
    '.ticker:not(.ticker-dark) .ticker-row span': {
      en: ['Web commissions', 'WEB COMMISSION', 'HANDWRITTEN CODE', 'NO TEMPLATE',
           'SOURCE INCLUDED', 'LCP ≤ 2.0S', 'AI ASSISTED', 'Live on, build on',
           'Web commissions', 'WEB COMMISSION', 'HANDWRITTEN CODE', 'NO TEMPLATE',
           'SOURCE INCLUDED', 'LCP ≤ 2.0S', 'AI ASSISTED', 'Live on, build on']
    },
    '.ticker-dark .ticker-row span': {
      en: ['The brief', 'Structure', 'Visual', 'Build', 'Testing', 'Launch', 'SIX STATIONS',
           'The brief', 'Structure', 'Visual', 'Build', 'Testing', 'Launch', 'SIX STATIONS']
    },

    /* ---------------- 各节大标题（7 个 .sec-title） ---------------- */
    '.sec-title': {
      en: [
        'Eight Channels<br><em>What We Build</em>',
        'Three Power Tiers<br><em>Three Plans</em>',
        'Six Steps, Live<br><em>Six Stations</em>',
        'Spelled Out<br><em>The Tools</em>',
        'In Your Hands<br><em>What You Get</em>',
        'Clear Answers<br><em>Ask First</em>',
        'Just Speak Up<br><em>Say The Word</em>'
      ]
    },

    /* ---------------- 02 服务范围 ---------------- */
    '.cap h3': {
      en: ['Company website', 'Product landing page', 'Personal portfolio',
           'Event / campaign page', 'Anime & fan sites', 'Redesign & speed-up',
           'Custom motion', 'Deploy & ICP filing']
    },
    '.cap > div:nth-child(2) > p': {
      en: [
        'Home, About, Products, Cases, News, Contact — the information architecture is settled before anything is drawn.',
        'One selling point per screen: a long scroll from “what it is” to “why buy it now”.',
        'A home page of your own for designers, illustrators, photographers and developers, with your work re-ranked.',
        'Launches, contests, recruitment, pop-ups — a one-off page still gets ceremony and closing numbers.',
        'Character pages, birthday fan sites, CP sites, club homepages. We already live in this scene.',
        'Speed up the old site without touching content; when a rebuild is unavoidable, URLs and SEO assets stay.',
        'Scroll storytelling, opening sequences, cursor feedback, decode titles — motion as expression, not decoration.',
        'Done is not shipped: stable access and a server you can switch yourself is where delivery ends.'
      ]
    },
    '.cap > div:nth-child(3) > p': {
      en: [
        'Delivers: multi-page static site + content maintenance guide + structured data — live and ready for business; domain, filing and email DNS sorted together.',
        'Delivers: selling-point blocks + trust proof + conversion hooks + a tracking plan, two A/B hero versions, ready to run ads on day one.',
        'Delivers: your best piece as the mobile hero, cases with project notes and role credit, add or remove works yourself via JSON.',
        'Delivers: countdown + agenda + guests + signup wired as one, set once for every screen, archived into a recap page afterwards.',
        'Delivers: art display + voice preview + timeline + danmaku and easter eggs. We speak cel-shading — no need to explain “art style”.',
        'Delivers: before/after Lighthouse report + 301 map + asset weight list, LCP target ≤ 2.0s, every step reversible.',
        'Delivers: all motion respects <code>prefers-reduced-motion</code> and has a master switch; idle animation is rAF-throttled, no dropped frames on weak phones.',
        'Delivers: DNS + HTTPS + CDN or object storage hosting, a one-page deploy and rollback guide; for mainland filing we list the papers and stay with you.'
      ]
    },
    '.cap-meter .num': {
      en: ['2—4 wks', '5—10 days', '5—8 days', '3—7 days',
           '1—3 wks', '3—10 days', 'Per module', '1—3 days']
    },

    /* ---------------- 03 报价方案 ---------------- */
    '.tier-badge': { en: 'Most chosen' },
    '.tier-name': {
      en: ['Flash Site<em>FLASH</em>', 'Brand Site<em>BRAND</em>', 'Full Custom<em>FLAGSHIP</em>']
    },
    '.tier-tag': {
      en: ['One page · fast · all-in',
           'Multi-page + you keep it updated',
           'Design system + motion + backend']
    },
    '.tier-price b': {
      en: ['¥1,800 — 4,500', '¥6,000 — 15,000', '¥24,000 and up']
    },
    '.tier-price span': {
      en: ['Reference price, moves with the brief',
           'Reference price, moves with the brief',
           'Usually ¥24,000 — 80,000, moves with the brief']
    },
    '.tier-list li': {
      en: [
        '1 long-scroll single page (≤ 8 screens)',
        'Mobile / tablet / desktop, all three fitted',
        'Basic SEO: title, description, Open Graph card',
        'Static hosting (Netlify / Vercel / object storage)',
        '1 whole-site content swap + 2 detail tweak rounds',
        'Free small fixes within 7 days of launch',

        '5—10 pages, with IA and low-fi prototype',
        '2 visual directions to pick, component spec after lock',
        'Data-driven content layer: edit JSON or Markdown yourself',
        'Performance floor: LCP ≤ 2.0s, CLS ≤ 0.05, images compressed + lazy',
        'SEO: sitemap, robots, structured data, 301 map',
        'Motion: entrance, scroll, hover — switch and reduced-motion fallback',
        '30-day warranty + 3 content tweaks after launch',

        'Brand-grade design system: palette, type scale, spacing, icons, components',
        'Custom motion and scroll storytelling, with opening sequence and shot list',
        'Backend / API work: CMS, form services, login state, payment prep',
        'Multi-language and regional builds (hreflang, separate content sets)',
        'Load tests + accessibility audit: device matrix, full keyboard pass',
        'Close collab: weekly sync + live preview site + change impact sheet',
        '4 revision windows in the first year (each ≤ 0.5 dev-day)'
      ]
    },
    '.tier-foot dt': {
      en: ['Time', 'Output', 'Fits', 'Time', 'Output', 'Fits', 'Time', 'Output', 'Fits']
    },
    '.tier-foot dd': {
      en: [
        '5—10 days',
        'Source pack + live URL + deploy guide',
        'Event pages, portfolios, birthday fan sites, single-product explainers',
        '2—4 weeks',
        'Git repo + deploy guide + content guide + performance report',
        'SME websites, studio sites, product sites, club homepages',
        '6—12 weeks',
        'Source + design system docs + API notes + deploy/rollback manual + acceptance report',
        'Rebrands, launch hub sites, product sites built to grow'
      ]
    },
    '.mono-lbl': {
      en: ['Same terms', 'Not included', 'Accessibility / A11Y', 'SEO & sharing / DISCOVER',
           'We decline', 'Key terms', 'Three lines will do']
    },
    '.price-note .plain-list li': {
      en: [
        'All three plans include: <b>hand-written source code</b>, responsive build, performance and SEO floor, deployment, content guide.',
        'Payment: <b>40%</b> deposit starts the work, balance after you accept the preview site, then we go live.',
        'Revisions follow the plan; anything beyond bills at <b>¥400 / hour</b>, always quoted and confirmed first.',
        'Assets (copy, photos, logo, font licences) come from you; if we write or source them, that is priced separately.'
      ]
    },
    '.price-ex': {
      en: [
        'Quotes exclude <b>third-party service fees</b>: domain, server / CDN / object storage plans, commercial font licences, stock imagery, SMS and email sending, SaaS subscriptions, analytics and ad platforms, plus any fee the filing provider charges. For those we only fill in the forms and take no margin — every line sits in the quote.',
        'Also: rush work (timeline cut to under half) adds <b>30%</b>; cross-timezone on-site cover, offline shoots and long-term operation are out of scope.'
      ]
    },

    /* ---------------- 04 交付流程 ---------------- */
    '.flow-step h3': {
      en: ['The brief', 'Structure & prototype', 'Visual direction',
           'Build', 'Joint testing', 'Launch & care']
    },
    '.flow-step > p:not(.flow-out):not(.flow-idx)': {
      en: [
        'We turn “I want a website” into a list you can sign: goals, pages, content sources, musts, non-goals, budget range.',
        'Sitemap + the reading order of every page + low-fi wireframes. Break the structure and no visuals can save it.',
        'Two mockups of the key pages (mobile included) to pick from; then palette, type scale, spacing, components and image language lock.',
        'Semantic HTML + CSS + hand-written JS, pushed to a preview site piece by piece — you can click it open any time.',
        'Real-device pass (iOS / Android / in-app browsers), performance and accessibility audit, forms and APIs wired, issue list fixed line by line.',
        'Switch to the live domain, set HTTPS and cache, hand over accounts and keys, leave docs you can run yourself.'
      ]
    },
    '.flow-out': {
      en: [
        '<b>Output</b>Brief list / quote and timeline sign-off',
        '<b>Output</b>Sitemap / low-fi wireframes / copy slot sheet',
        '<b>Output</b>2 direction mockups / locked visual spec',
        '<b>Output</b>Public preview site / weekly progress notes',
        '<b>Output</b>Performance report / device matrix / fix log',
        '<b>Output</b>Live site / deploy and rollback guide / revision window'
      ]
    },
    '.flow-tip': {
      en: 'Time shares are counted in dev-days; flash sites compress stations 02 and 03. If any step stalls past 3 days, we say where it is stuck and what we need — never a silent delay.'
    },

    /* ---------------- 05 技术栈 ---------------- */
    '.spec-lbl': {
      en: ['Static & hosting<br>STATIC', 'Data & content<br>CONTENT',
           'Motion & interaction<br>MOTION', 'Type & visuals<br>TYPE']
    },
    '.spec-txt': {
      en: [
        'Static by default: semantic HTML + CSS + vanilla JS, no framework, no build step. It runs on any server and can leave our repo whenever you want.',
        'Content split from presentation: anything you can edit never waits on our keyboard. Light means a JSON / Markdown data layer, heavy means a headless CMS.',
        'Motion serves the story, so CSS and IntersectionObserver come first; Canvas 2D only for particles, rays or glow — always rAF-throttled, always switchable.',
        'CJK fonts are subset or left to the system stack — never a multi-megabyte weight shipped whole. For licensed fonts we give buying advice and free alternatives; we do not download pirated files.'
      ]
    },
    '.chips span': {
      en: [
        'HTML5', 'CSS3', 'Vanilla JS', 'Astro', 'Vite', 'Netlify', 'Vercel', 'Cloudflare Pages',
        'Tencent Cloud COS + CDN', 'Aliyun OSS', 'Nginx', 'GitHub Pages',

        'JSON-driven data', 'Markdown + front-matter', 'Headless CMS', 'Supabase', 'LeanCloud',
        'Form services', 'RSS / auto galleries',

        'CSS @keyframes', 'IntersectionObserver', 'Canvas 2D', 'SVG stroke', 'Decode titles',
        'Scroll progress rail', 'Pointer glow', 'prefers-reduced-motion',

        'Google Fonts subset', 'font-display: swap', 'System font stack', 'WebP / AVIF',
        'Inline SVG icons', 'clamp() fluid type'
      ]
    },
    '.sub-h': { en: 'Performance budget' },
    '#stack .readouts li span': {
      en: ['LCP (P75 mobile 4G)', 'CLS', 'INP', 'TTFB',
           'First-load JS (gzip)', 'Total page weight', 'Lighthouse, 4 scores',
           'Render-blocking 3rd parties']
    },
    '.stack-card .plain-list li': {
      en: [
        'Semantic landmarks: header / nav / main / section / footer complete',
        'Everything doable by keyboard; focus ring never hidden or lost on invert',
        'Body contrast ≥ 4.5:1, large text ≥ 3:1 (AA)',
        'Decorative parts always <code>aria-hidden</code>; icon buttons get <code>aria-label</code>',
        'Double fallback: <code>prefers-reduced-motion</code> plus the in-page FX switch',
        'Every image carries an alt written for meaning — no empty alt to fake it',

        'Unique title + description per page, keywords covered naturally',
        'canonical, sitemap.xml, robots.txt generated together',
        'Open Graph cards (image sizes specified, tested on WeChat / X / Weibo)',
        'Structured data: Organization, WebSite, BreadcrumbList, Product',
        'Redesign projects get a 301 map and a 404 page plan',
        'Multi-language builds get hreflang and separate content folders'
      ]
    },

    /* ---------------- 06 交付物清单 ---------------- */
    '.dl-item h3': {
      en: ['Source code', 'Deploy guide', 'Content guide', 'Backup & rollback',
           'Revision window', 'Acceptance & handover', 'Data & reports']
    },
    '.dl-item > p:not(.dl-idx)': {
      en: [
        'The full Git repo (commit history and branches explained) or a complete zip. Code is unencrypted, unobfuscated, backdoor-free; third-party dependencies and their open-source licences on one list. Once the balance clears, source copyright is yours.',
        'A one-page handbook you can follow: which DNS records to add, how to sign the certificate, where static files live, how to run the build (if any), which environment variables exist, how to publish a change. Anyone else could ship your site from this page.',
        'Which fields you may edit, in which file or admin, recommended image sizes and naming rules, whether a republish is needed, and what the three most common mistakes look like. Includes one 30-minute screen-share walkthrough.',
        'A full snapshot on launch day, a version tag before every change after it; any tag can deploy alone. Within 30 days you can roll back to the previous version in one click; after that we still keep the tags and help restore case by case.',
        'Full Custom: <b>4</b> revision windows within 12 months of launch, each under 0.5 dev-day, content swaps and style tweaks only. Brand Site: 30-day warranty + 3 tweaks. Flash Site: small fixes within 7 days. New pages, features or motion count as new work and get their own quote.',
        'An acceptance sheet ticked item by item against the brief; domain, hosting, analytics and CMS credentials handed over face to face, with a “change these passwords right now” list. We never hold accounts and keep no private admin.',
        'Before/after Lighthouse report, real-device compatibility list, accessibility walk notes, 301 map (redesigns), analytics and event tracking setup. We paste the numbers even when they are not flattering.'
      ]
    },

    /* ---------------- 07 常见问题 ---------------- */
    '.qa-q': {
      en: [
        'How long does a site usually take?',
        'Does the quote include design, or code only?',
        'I already have a site — can you just redesign or just speed it up?',
        'Who registers the domain and files the ICP record?',
        'Who owns the source? Must I keep coming back to you for maintenance?',
        'What does maintenance cost after launch?',
        'Can you take a rush job? The event is next Wednesday.',
        'Do you build sites with AI? Is it just generated template work?',
        'How does it start? Anything to prepare first?'
      ]
    },
    '.qa-a p': {
      en: [
        'Flash Site 5—10 days, Brand Site 2—4 weeks, Full Custom 6—12 weeks. That is <b>our own hand-writing time</b>, with no waiting on your assets or feedback — by experience nine of ten delays are “waiting for copy”, “waiting for the logo”, “waiting for a sign-off”. On day one we hand you a reverse calendar: what is needed, on which day, spelled out.',

        'Design is included. All three plans start with visual direction: flash gets 1 direction, brand and full custom get 2 mockups (mobile included), implementation begins after you lock one. If you already have a VI or a designer handoff, we build to it and run one “is this workable on the web” check, which saves the direction budget.',
        'Not included: original illustration, 3D modelling, commercial photography, voice acting. We can find and coordinate those, but they are always flagged as third-party cost.',

        'Yes, and we like these jobs. Step one is a health report: weight breakdown, blocking requests, image formats, accessibility issues, missing SEO items, and “what can be fixed in place versus what must be rebuilt”. Light = performance and structure only (3—10 days); heavy = page-by-page migration that keeps the old URL structure with 301s wired, so indexing does not drop.',

        'The owner is always <b>you</b>: the domain is registered in your name, the filing is submitted under your entity, and you keep the passwords. What we do is write the paper checklist, fill the forms, sit with you through first review and verification, and handle the hosting provider side. We charge nothing for the filing itself; any provider fee is passed at cost.',
        'If you only need a mainland-reachable static site and filing is not ready in time, we give the alternative first (overseas hosting + mainland reachability notes) and tell you the stability risk plainly. We will not push you to gamble.',

        'Once the balance is cleared, source copyright belongs to you; we only show it in our portfolio and on our own site (we ask first — if you say no, it stays out). We use no closed site builder, so there is no “only we can touch this” lock-in. With the handover docs written, your next developer or agency can pick it up directly.',
        'Small fixes inside the agreed window are free. After the window you can keep us on — a yearly maintenance pack or per-incident billing, neither is compulsory.',

        'Three options: <b>on demand</b> (¥400 / hour, one day notice), <b>quarterly pack</b> (¥1,200 / quarter, 4 content updates + dependency and security checks), <b>yearly pack</b> (¥4,800 / year, 12 updates + 2 minor redesigns + priority incident response). A plain static site rarely needs 2 visits a year, so we will not talk you into the annual pack.',

        'Yes, with limits. A flash site can compress to <b>3 days</b> (you supply all content, one direction locked, basic entrance motion only) plus a 30% rush fee. Full Custom does <b>not</b> accept rush — “five days for what takes others two months” usually ends as a mess you cannot edit, and we do not do that.',

        'We use it, only where it saves you money: checking API usage, scaffolding repeated structures, batch-compressing and renaming assets, first-pass copy for reference. The shipped HTML/CSS/JS is typed line by line and self-checked, so you see semantic structure, can change it, and one edit does not break the site. <b>No template sites, no builder exports, no WordPress reskins.</b> At acceptance you may point at any snippet and ask “why this way” — if we cannot answer, delivery counts as failed.',

        'No paperwork needed. Just join QQ group <b>1060858099</b> (note “Pale Mist” when applying) and say three things: who the site is for, how many screens of content, budget range and launch date. Same day we send a rough quote with a timeline; if it works for you, we spend 20 minutes on a call pinning the brief down, then the deposit starts the work. This page has no form and collects nothing.'
      ]
    },

    /* ---------------- 08 合作须知 ---------------- */
    '.manifesto .sec-idx': { en: '08 / NOTICE' },
    '.manifesto-big': { en: 'Some jobs<br>we <span class="grad">decline</span>' },
    '.manifesto-list li': {
      en: [
        '<b>NO 01</b><span>Grey-market work, gambling, stock-tipping funnels, medical or financial over-claiming, and any edge-case site built on “go live first, talk later”.</span>',
        '<b>NO 02</b><span>Copycat brand sites, knock-off shops, projects using someone else’s trademark, character art or voice — including the “it merely looks similar” kind.</span>',
        '<b>NO 03</b><span>Systems that collect other people’s private data, scrape personal information, or build user profiles and contact-graph features without consent.</span>',
        '<b>NO 04</b><span>Political rumours, gore or pornography, hate and personal attacks, and pages that name and shame a specific individual.</span>',
        '<b>NO 05</b><span>Performance bets we cannot honour: “guaranteed first on Baidu”, “guaranteed daily actives”, “guaranteed to pass review”.</span>',
        '<b>NO 06</b><span>Unpaid pitch contests, “make one free version so we can have a look”, and jobs where three quotes get squeezed down to one.</span>',

        '<b>01</b><span>One written brief beats ten “just make it nice”s: work started before the brief locks is not counted as a breach.</span>',
        '<b>02</b><span>Payment: 40% deposit starts the work, balance after the preview site passes acceptance, then live. The live domain does not switch while the balance is open.</span>',
        '<b>03</b><span>When changes exceed the original brief by <span class="ring">20%</span>, we send an impact sheet: extra cost, extra days — you decide whether it happens.</span>',
        '<b>04</b><span>Please batch feedback within <span class="ring ring-2">48 hours</span>. Ten scattered pings cost far more, and take far longer, than one round of ten fixes.</span>',
        '<b>05</b><span>You guarantee the rights to your assets. On an infringement complaint we help take things down and act on evidence, but carry no joint liability.</span>',
        '<b>06</b><span>Fog this thick still cannot stop anyone walking forward. Live on, build on — once we take a job, this is how we work.</span>'
      ]
    },

    /* ---------------- 09 发起委托 ---------------- */
    '.finale-kicker': { en: 'Crew motto' },
    '.finale-motto': { en: 'Live on.<br>Build on.' },
    '.finale-body': {
      en: 'This page asks for no form, no phone number, and collects nothing. To commission a page, just join the QQ group and say it in one line: who it is for, how many screens of content, when you need it, roughly what budget. Rough quote and timeline the same day; if it fits, 20 minutes on a voice call pins the brief down.'
    },
    '.finale-meta': {
      en: 'QQ GROUP · 1060858099 / note “Pale Mist” when joining / @ the three of us in the group'
    },
    '#start .readouts li span': {
      en: ['Crew', 'Short', 'Members', 'Slots left', 'Fastest start', 'Status']
    },
    '#start .readouts .ok': {
      en: 'Taking orders<i class="ok-dot" aria-hidden="true"></i>'
    },
    '.start-card .plain-list li': {
      en: [
        'Who should see this site, and what you want them to do afterwards (contact you, order, sign up, or simply remember you).',
        'How much content: how many pages, how many images, how many cases, and whether copy already exists.',
        'Launch date and budget range — the budget need not be exact; a range is what lets us be straight with you.'
      ]
    },

    /* ---------------- 页脚 ---------------- */
    '.footer-col h4': { en: ['Site', 'Legal'] },
    '.footer-col a': {
      en: ['Home', 'Works', 'Web commissions', 'About', 'Crew', 'Pipeline', 'Join us',
           'Privacy policy', 'Terms of use', 'Disclaimer', 'Cookie policy', 'Sitemap']
    },
    '.footer-legal a': {
      en: ['Privacy policy', 'Terms of use', 'Disclaimer', 'Cookie policy', 'Sitemap']
    },
    '.footer-bottom > span': {
      en: 'PALE MIST © <span id="year">2026</span> — All rights reserved'
    },

    /* ---------------- 移动端抽屉 ---------------- */
    '.drawer-links a': {
      en: ['Service desk', 'Scope', 'Pricing', 'Process', 'Stack', 'Deliverables',
           'FAQ', 'Notice', 'Works', 'Join us', 'Privacy policy']
    },
    '.drawer-foot': { en: 'Under the mist, ideas grow.' }

  });
})();
