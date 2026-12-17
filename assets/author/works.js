/* =========================================================
   Pale Mist · 作品档案库（works.html 专用）
   数据与首页 main.js 的 WORKS 同源：编号 / 标题 / 分类 / 简介一致，
   在此之上补充年份、技术要点与完整档案。
   行为：分类筛选（localStorage 记忆）、页内详情面板、滚动进度、
        导航收紧、FX 开关（与首页 pm-motion 同步）、reveal、抽屉。
   原则：passive + rAF 节流，无常驻 rAF，无开机幕布。
   ========================================================= */
(function (global) {
  'use strict';

  var doc = global.document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var reduceMQ = global.matchMedia('(prefers-reduced-motion: reduce)');
  var motion = !reduceMQ.matches;

  var LS_MOTION = 'pm-motion';        // 与首页 main.js 共用同一个键
  var LS_FILTER = 'pm-works-filter';  // 本页筛选记忆

  /* ---------------- 分类（顺序即 chip 顺序） ---------------- */
  var CATS = [
    { key: 'all',   label: 'ALL',     en: 'ALL' },
    { key: 'app',   label: 'APP',     en: 'APP' },
    { key: 'ai',    label: 'AI 应用', en: 'AI Apps' },
    { key: 'draw',  label: 'AI 绘画', en: 'AI Art' },
    { key: 'video', label: 'AI 视频', en: 'AI Video' },
    { key: 'music', label: 'AI 音乐', en: 'AI Music' },
    { key: 'web',   label: '网页',    en: 'Web' }
  ];

  /* ---------------- 档案数据 ----------------
     w1–w8 = 首页 main.js WORKS 的八条（id / cat / tag / title / desc 原样沿用）
     w9–w11 = 网页 / 定制案例补充条目，命名风格与首页一致
     SHIPPED = 9 与首页 readouts「SHIPPED / 成品交付」保持一致
  */
  var WORKS = [
    {
      id: 'w1', no: 'A-001', title: '雾灯 · 记账 APP', cat: 'app', tag: 'APP', year: 2025,
      desc: '极简记账应用，离线可用，图表用 Canvas 手写，包体压到 8 MB 以内。',
      chan: '应用商店', art: 0, t1: '#00D9FF', t2: '#7C5CFF',
      tech: ['Kotlin + Compose', 'Canvas 手写图表', 'APK 8 MB 以内'],
      detail: {
        bg: '自己记账记了三年，试过的应用要么强制登录要么开屏广告，数据想导出来还得充值。想明白一件事：记账工具的第一职责是让人愿意每天打开，于是决定做一个离线也能用的。',
        did: [
          '砍掉云同步与账号体系，只留记账、分类、报表三张页',
          '图表不引第三方库，用 Canvas 直接画折线与环形图',
          '内置 CSV 导入导出，数据随时能带走，不做任何锁'
        ],
        tech: [
          'Kotlin / Jetpack Compose，界面全声明式',
          'Room 本地数据库 + 协程写入，断网照常记',
          'Canvas 自绘图表，配色沿用团队蓝图纸语言',
          'R8 混淆与资源压缩，依赖逐个审后再加'
        ],
        res: ['包体 7.6 MB，控制在 8 MB 红线内', '中端机冷启动实测约 480 ms', '日常记账全流程离线可用'],
        ship: ['签名 APK 与上架用 AAB', '上架材料：截图、简介、隐私说明', '后续版本走同一条分支流程，可持续迭代']
      }
    },
    {
      id: 'w2', no: 'A-002', title: 'PM STUDIO · 创作工具箱', cat: 'app', tag: 'APP', year: 2026,
      desc: '团队自用的创作工具集：素材库、批量导出、提示词版本管理。',
      chan: '内部工具', art: 1, t1: '#FF2E9A', t2: '#7C5CFF',
      tech: ['素材库 + 批量导出', '提示词版本管理', '团队每日在用'],
      detail: {
        bg: '三个人各自攒的脚本越攒越乱：一个在 Windows 上批处理，一个在手机上手动重命名，还有一个全靠记忆。与其互相问「你那张图哪来的」，不如收进一个工具箱。',
        did: [
          '把散落的批处理脚本收进统一入口，一套快捷键',
          '素材入库自动重命名、压缩、写水印与来源标记',
          '提示词按版本存，改动可回滚、可并排对比出图差异'
        ],
        tech: [
          'Android 与桌面端共用同一套存储层',
          '本地 SQLite 做素材索引，检索按标签 + 时间',
          '批处理管线：生成 → 重命名 → 压缩 → 打包',
          '操作日志留痕，谁改的哪一版一眼能查'
        ],
        res: ['一次导出 200 张素材约 40 秒', '提示词历史版本累计 300+', '团队三人每天都在用，没有替代品'],
        ship: ['内部安装包与更新说明', '快捷键与流程手册', '可按模块拆出来单独交付']
      }
    },
    {
      id: 'w3', no: 'A-003', title: '提示词工作台', cat: 'ai', tag: 'AI 应用', year: 2026,
      desc: '提示词版本管理 + 批量出图 + 结果打分，团队每天在用。',
      chan: '内部工具', art: 2, t1: '#00D9FF', t2: '#00A3FF',
      tech: ['提示词版本树', '批量 128 张 / 次', '结果打分回写'],
      detail: {
        bg: '提示词散落在聊天记录里，同一句风格描述被三个人改出五个版本，出图好坏全靠回忆。这个工作台要解决的不是生成，是「可追溯」。',
        did: [
          '提示词拆成「角色 / 风格 / 约束」三段，各自存版本',
          '一次任务批量出 128 张候选，队列里能看进度与失败原因',
          '出图结果打分回写到对应版本，好样本自动进模板库'
        ],
        tech: [
          '模板变量 + 版本树 diff，改动可视化',
          '任务队列与失败重试，断点续跑',
          '评分字段反查有效 token 组合，形成风格清单',
          '接本地模型或云端 API 均可，接口层统一'
        ],
        res: ['单次批量任务 128 张候选', '沉淀有效提示词模板 120 套', '出图返工量下降约一半'],
        ship: ['内网 Web 工具，浏览器直接用', '可导出为独立脚本复用', '与 A-002 工具箱共用一套版本记录']
      }
    },
    {
      id: 'w4', no: 'A-004', title: '角色卡生成器', cat: 'ai', tag: 'AI 应用', year: 2025,
      desc: '输入人设，输出三视图 + 表情集 + 立绘，5 分钟一套。',
      chan: 'Web 与静态托管', art: 0, t1: '#00D9FF', t2: '#FF9AC8',
      tech: ['人设字段结构化', '三视图 + 表情集', '5 分钟一套'],
      detail: {
        bg: '给同人项目做角色立绘，同一个设定要反复出正、侧、背三视图，手调一致性能耗掉半天。既然设定是结构化的，就把结构化这一步交给工具。',
        did: [
          '把「脸型 / 发色 / 服装 / 配饰」拆成可填字段，不留自由发挥的模糊项',
          '一次生成正、侧、背三视图，再加六组表情',
          '输出统一分辨率与图层规范，可直接进下游视频或直播切片'
        ],
        tech: [
          '固定种子 + 角色一致性参考，保证不换脸',
          '分区重绘只改局部，其余像素不动',
          '模板导出 PNG 与分层 PSD',
          '浏览器端表单，不收集任何输入信息'
        ],
        res: ['一套完整角色卡约 5 分钟', '表情集 6–9 张 / 套', '三视图一致性可用率约八成，剩余靠手修'],
        ship: ['Web 页面，打开即用', '角色卡 ZIP 包（三视图 + 表情 + 立绘）', '可作为我们绘图管线的前置环节']
      }
    },
    {
      id: 'w5', no: 'A-005', title: '雾中少女 · 主视觉', cat: 'draw', tag: 'AI 绘画', year: 2025,
      desc: '原创画集主视觉，赛璐璐打底 + 手绘高光，定稿 12 版后收敛。',
      chan: '社交平台', art: 3, t1: '#00E5FF', t2: '#8B5CF6',
      tech: ['赛璐璐打底 + 手绘高光', '定稿 12 版', '印刷级输出'],
      detail: {
        bg: '画集需要一张能定调子的主视觉：雾、少女、光，三件事得同时说清楚，还要能撑住印刷。这类图最怕「好看但没有话」，所以先从叙事开始。',
        did: [
          '从 40 张草图收敛到 12 版定稿，每一版记一句「它不对在哪」',
          '赛璐璐打底保证形准，再手绘高光与雾气层次',
          '统一色温，配齐封面、内页、周边三种裁切'
        ],
        tech: [
          '风格参考锁定 + 局部重绘改构图',
          'Photoshop 精修描边、光影与噪点控制',
          '输出 6000×8000 印刷尺寸，CMYK 预校色',
          '延展尺寸用同一套约束参数，避免二次跑形'
        ],
        res: ['定稿 12 版 / 候选 40+', '主视觉 6000×8000 印刷级', '延展封面、内页、周边共 9 张'],
        ship: ['印刷源文件', '社媒横竖版裁切各一套', '可商用授权与来源说明']
      }
    },
    {
      id: 'w6', no: 'A-006', title: '霓虹街区 · 概念短片', cat: 'video', tag: 'AI 视频', year: 2026,
      desc: '30 秒概念短片，分镜到成品 6 天，图生视频 + 局部重绘。',
      chan: '视频平台', art: 1, t1: '#FF2E9A', t2: '#7C5CFF',
      tech: ['30 秒成片', '分镜到成品 6 天', '图生视频 + 局部重绘'],
      detail: {
        bg: '想把静态的霓虹街区设定跑成会动的东西，顺便验证一件事：没有外部团队，我们自己能不能独立出片。',
        did: [
          '先画 18 格分镜再进视频，节奏在纸上定死',
          '关键帧用图生视频，衔接镜头手动画中间态',
          '声音分三层：环境底噪、霓虹电流、鼓点'
        ],
        tech: [
          '图生视频 + 首尾帧控制，减少随机漂移',
          '局部重绘补穿帮帧，避免整段重跑',
          'DaVinci Resolve 调色与分层混音',
          '竖版 / 横版 / 封面从同一工程导出'
        ],
        res: ['成片 30 秒 / 1080P', '分镜到成品 6 天', '分镜 18 格 / 候选片段 90+'],
        ship: ['MP4 与 ProRes 双格式', '分镜表与工程文件', '可拆竖版、横版、封面三套交付']
      }
    },
    {
      id: 'w7', no: 'A-007', title: '数字人 · 直播切片', cat: 'video', tag: 'AI 视频', year: 2025,
      desc: '数字人口播 + 实时口型，切片复用了同一套管线。',
      chan: '视频平台', art: 2, t1: '#00D9FF', t2: '#FF2E9A',
      tech: ['口型实时对齐', '一套管线复用', '长直播切短'],
      detail: {
        bg: '两小时直播没人看完，但里面至少有十段值得单独发。问题是切片要快、要风格统一，还不能每条都像不同的人。',
        did: [
          '数字人口播 + 实时口型对齐，先把「人」稳住',
          '从长直播按语义切高光段，不靠时长硬切',
          '字幕条、片头、封面全部走同一套模板'
        ],
        tech: [
          'TTS 音色打底，逐句人工修音后再驱动口型',
          '口型驱动与时间轴对齐，误差控制在 2 帧内',
          '批量字幕模板 + 封面自动合成',
          '与 A-006 共用同一条渲染管线'
        ],
        res: ['单条切片产出约 15 分钟', '月产 40+ 条', '口型对齐可用率约九成'],
        ship: ['竖版 9:16 成片', '字幕 SRT 文件', '可交付切片模板与流程文档']
      }
    },
    {
      id: 'w8', no: 'A-008', title: '电子少女 · 角色 EP', cat: 'music', tag: 'AI 音乐', year: 2026,
      desc: '三首原创曲 + 角色声线，人声由模型打底再做人工修音。',
      chan: '音频平台', art: 3, t1: '#FFB0D4', t2: '#E8268C',
      tech: ['三首原创曲', '角色声线', '模型打底 + 人工修音'],
      detail: {
        bg: '画集里的角色应该有自己的声音。做一张三首歌的 EP，既是画集的延伸，也是逼自己把「声音能不能交付」这条路走通。',
        did: [
          '先写角色小传再写词，避免句子谁都能唱',
          '人声用模型打底，逐句人工修音：气口、齿音、尾音',
          '三首歌共用一套音色与混响参数，保证是「同一个人」'
        ],
        tech: [
          '词曲与编曲分工推进，先定情绪曲线再配器',
          '声线模型合成 + 手修，不接受一版到底',
          '分轨混音，母带按平台响度对齐',
          '同一套音色参数可复用给口播配音'
        ],
        res: ['3 首 / 总时长约 7 分 40 秒', '人声修音迭代 14 版', '交付分轨 + 母带'],
        ship: ['320kbps MP3 与 WAV 母带', '分轨工程文件', '封面、歌词与上架信息']
      }
    },
    {
      id: 'w9', no: 'A-009', title: '薄雾官网 · PaleMist.site', cat: 'web', tag: '网页', year: 2026,
      desc: '团队品牌官网：纯静态、零框架，动效全部自研且可一键关闭。',
      chan: 'Web 与静态托管', art: 0, t1: '#B4FF00', t2: '#00D9FF',
      tech: ['纯静态 · 零框架', '自研 PMAnim 动效库', 'FX 一键关闭'],
      detail: {
        bg: '团队需要一个能说清「我们做什么」的地方，顺便把做过的东西归档。买模板最快，但那不是我们想交出去的手艺。',
        did: [
          '蓝图纸网格 + 等宽标签 + 荧光能量块的视觉语言自己定',
          '动效全部走 CSS 变量与 class 开关，一个按钮能全关',
          '无障碍与降级放在最前面：减弱动效、noscript、键盘可达'
        ],
        tech: [
          '原生 HTML / CSS / JS，无框架无外部图片',
          '自研 PMAnim：射线场、逐行擦出、滚动能量轨、字幕带',
          '滚动监听一律 passive + rAF 节流，无常驻循环',
          '内容数据与渲染分离，改文案不动结构'
        ],
        res: ['首屏资源控制在 200 KB 级', '零框架、零图片外链', '动效可一键关闭，支持系统减弱动效'],
        ship: ['静态站点源码', '可部署到任意静态托管', '本档案库页即在此基础上派生的分支页']
      }
    },
    {
      id: 'w10', no: 'A-010', title: '雾集 · 在线画集', cat: 'web', tag: '网页', year: 2025,
      desc: '画集的网页版：按页滚动看图，图片懒加载与低清占位。',
      chan: 'Web 与静态托管', art: 2, t1: '#7C5CFF', t2: '#FF2E9A',
      tech: ['按页滚动看图', '懒加载 + 模糊占位', '横竖屏各自排版'],
      detail: {
        bg: '实体画集印量有限，很多拿不到纸质版的朋友只能看手机。于是做一本在线版，但要保留翻书那种节奏，而不是甩一个九宫格。',
        did: [
          '用按页滚动的浏览方式，一页一个呼吸，不做大图墙',
          '图片懒加载 + 低清模糊占位，弱网也能往下翻',
          '横屏与竖屏分别调字号与留白，不做等比缩放'
        ],
        tech: [
          'IntersectionObserver 控制加载与入场',
          'CSS 渐变占位，避免白屏闪烁',
          '图片按平台自动导出多尺寸',
          '无依赖单页，可直接扔进任意托管'
        ],
        res: ['48 页 / 约 60 张图', '首屏只加载当前页', '移动端不依赖横向滚动'],
        ship: ['静态站源码', '多尺寸图片导出脚本', '可作为定制案例的模板底座']
      }
    },
    {
      id: 'w11', no: 'A-011', title: 'PM 展台 · 定制落地页', cat: 'web', tag: '网页', year: 2026,
      desc: '给客户做的一页式落地页：文案结构先行，不装 CMS。',
      chan: 'Web 与静态托管', art: 1, t1: '#00A3FF', t2: '#B4FF00',
      tech: ['一次需求一页交付', '文案结构先行', '零信息收集'],
      detail: {
        bg: '朋友的产品要上线，只需要一页能把事讲清楚的东西，不需要后台、不需要 CMS，更不需要为此再养一个系统。',
        did: [
          '先把卖点写成三段，再决定版式与图片顺序',
          '所有素材本地化，不依赖第三方 CDN 与统计脚本',
          '只留按钮跳转，页面不放任何输入框收集信息'
        ],
        tech: [
          '单页 HTML + 一份样式表，可离线存档',
          'CSS Grid 双版式，手机 / 桌面各一套断点',
          '动效仅用 keyframes 与 transform',
          '部署脚本一条命令，交付后客户可自行维护'
        ],
        res: ['单页交付 2 天', '资源体积约 90 KB', '手机与桌面双版式，无横向溢出'],
        ship: ['单文件 HTML 或静态目录', '部署说明与截图', '文案改版不动结构，只改数据层']
      }
    }
  ];

  var SHIPPED = 9; // 与首页 .readouts 的 SHIPPED / 成品交付 一致

  /* ---------------- 小工具 ---------------- */
  function store(key, val) {
    try {
      if (val === null) global.localStorage.removeItem(key);
      else global.localStorage.setItem(key, val);
    } catch (e) { /* file:// 或隐私模式下不可用：静默降级 */ }
  }
  function read(key) {
    try { return global.localStorage.getItem(key); } catch (e) { return null; }
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function uniq(arr) {
    var out = [];
    arr.forEach(function (v) { if (out.indexOf(v) < 0) out.push(v); });
    return out;
  }
  /* 双语文案：i18n 缺失时退回中文 */
  function L(zh, en) {
    return global.PMI18N ? global.PMI18N.pick(zh, en) : zh;
  }
  /* 数据里的词（渠道名等）走词典查表，查不到就原样输出 */
  function T(s) {
    return global.PMI18N ? global.PMI18N.g(s) : s;
  }
  function catLabel(key) {
    for (var i = 0; i < CATS.length; i++) {
      if (CATS[i].key === key) return L(CATS[i].label, CATS[i].en);
    }
    return key;
  }

  /* ---------------- 缩略图：纯 CSS 几何（沿用首页 .work-thumb 语言） ---------------- */
  function artHTML(w) {
    return '<span class="aw-art a' + w.art + '" aria-hidden="true" style="--t1:' + w.t1 + ';--t2:' + w.t2 + '">' +
      '<i></i><i></i><i></i></span>';
  }

  function cardHTML(w) {
    return '' +
      '<article class="work aw-work reveal" tabindex="0" role="button" ' +
        'data-id="' + w.id + '" aria-haspopup="dialog" ' +
        'aria-label="' + esc(w.no + ' ' + w.title + '：' + w.desc + L('（查看完整档案）', ' (view full archive)')) + '">' +
        '<div class="work-thumb">' +
          artHTML(w) +
          '<span class="work-tag">' + esc(catLabel(w.cat)) + '</span>' +
          '<span class="aw-no">' + esc(w.no) + '</span>' +
        '</div>' +
        '<div class="work-meta">' +
          '<h3>' + esc(w.title) + '</h3>' +
          '<span>' + w.year + '</span>' +
        '</div>' +
        '<p class="work-desc">' + esc(w.desc) + '</p>' +
        '<ul class="aw-tech">' +
          w.tech.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
        '</ul>' +
      '</article>';
  }

  /* ---------------- 筛选状态 ---------------- */
  var state = { filter: 'all' };

  function validFilter(k) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].key === k) return k;
    return 'all';
  }
  function loadFilter() {
    state.filter = validFilter(read(LS_FILTER) || 'all');
  }

  function listByFilter() {
    return WORKS.filter(function (w) {
      return state.filter === 'all' || w.cat === state.filter;
    });
  }

  function syncChips() {
    $$('.filter').forEach(function (b) {
      var on = b.dataset.filter === state.filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function renderGrid() {
    var host = $('#worksGrid');
    if (!host) return;
    var list = listByFilter();
    host.innerHTML = list.map(cardHTML).join('');

    var st = $('#awStatus');
    if (st) {
      var saved = read(LS_FILTER) ? L('筛选已记住', 'filter remembered') : L('本次选择会被记住', 'this choice will be saved');
      st.textContent = L('显示 ', 'Showing ') + pad2(list.length) + ' / ' + pad2(WORKS.length) +
        L(' 条档案 · 色段 ', ' files · band ') + bandLabel(state.filter) + ' · ' + saved;
    }
    collectReveal(host);
    if (global.PMI18N) global.PMI18N.apply();
  }
  function bandLabel(key) {
    return catLabel(key) || 'ALL';
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------------- 详情面板 ---------------- */
  var dlg = { root: null, body: null, lastFocus: null, index: -1, list: [] };

  function sectionHTML(label, inner) {
    return '<div class="aw-dlg-sec"><p class="aw-dlg-h">' + label + '</p>' + inner + '</div>';
  }
  function bulletsHTML(arr) {
    return '<ul class="aw-dlg-ul">' + arr.map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('') + '</ul>';
  }

  function detailHTML(w) {
    var d = w.detail;
    return '' +
      '<div class="aw-dlg-strip">' +
        '<span class="tag-lime">' + esc(catLabel(w.cat)) + '</span>' +
        '<span class="aw-dlg-chip">YEAR / ' + w.year + '</span>' +
        '<span class="aw-dlg-chip">CHANNEL / ' + esc(T(w.chan)) + '</span>' +
        '<span class="aw-dlg-chip">REF / ' + esc(w.no) + '</span>' +
      '</div>' +
      '<p class="aw-dlg-desc">' + esc(w.desc) + '</p>' +
      sectionHTML(L('BACKGROUND / 背景', 'BACKGROUND'), '<p class="aw-dlg-p">' + esc(d.bg) + '</p>') +
      sectionHTML(L('DONE / 做了什么', 'WHAT WE DID'), bulletsHTML(d.did)) +
      sectionHTML(L('STACK / 用到的技术', 'STACK'), bulletsHTML(d.tech)) +
      sectionHTML(L('RESULT / 结果数据', 'RESULTS'), bulletsHTML(d.res)) +
      sectionHTML(L('DELIVERY / 可交付形态', 'DELIVERY'), bulletsHTML(d.ship)) +
      '<p class="aw-dlg-tip">' + L('想细聊这一条：QQ 群 1060858099，备注档案编号 ' + esc(w.no) + '。',
        'Want the full story? QQ group 1060858099 — mention archive ID ' + esc(w.no) + '.') + '</p>';
  }

  function openDetail(id) {
    if (!dlg.root) return;
    dlg.list = listByFilter();
    var idx = -1;
    dlg.list.forEach(function (w, i) { if (w.id === id) idx = i; });
    if (idx < 0) return;
    dlg.index = idx;
    show(dlg.list[idx]);

    if (!dlg.lastFocus) dlg.lastFocus = doc.activeElement;
    dlg.root.hidden = false;
    // 下一帧再加 is-on，保证过渡能跑起来
    requestAnimationFrame(function () { dlg.root.classList.add('is-on'); });
    doc.body.style.overflow = 'hidden';
    var closeBtn = $('.doc-close', dlg.root);
    if (closeBtn) closeBtn.focus();
  }

  function show(w) {
    $('#awKicker').textContent = 'ARCHIVE · ' + w.no;
    $('#awTitle').textContent = w.title;
    dlg.body.innerHTML = detailHTML(w);
    dlg.body.scrollTop = 0;
    $('#awFoot').textContent = L('档案 ', 'Archive ') + (dlg.index + 1) + ' / ' + dlg.list.length +
      L(' · 色段 ', ' · band ') + bandLabel(w.cat);
    $$('.aw-nav-btn', dlg.root).forEach(function (b) {
      var dir = parseInt(b.dataset.awNav, 10);
      var ok = dlg.index + dir >= 0 && dlg.index + dir < dlg.list.length;
      b.disabled = !ok;
      b.classList.toggle('is-off', !ok);
    });
    // 标题与摘要走词表（详情正文仍为中文原始档案）
    if (global.PMI18N) global.PMI18N.apply(dlg.root);
  }

  function step(dir) {
    var n = dlg.index + dir;
    if (!dlg.list[n]) return;
    dlg.index = n;
    show(dlg.list[n]);
  }

  function closeDetail() {
    if (!dlg.root || dlg.root.hidden) return;
    dlg.root.classList.remove('is-on');
    doc.body.style.overflow = '';
    var done = function () {
      if (dlg.root && !dlg.root.classList.contains('is-on')) dlg.root.hidden = true;
    };
    setTimeout(done, motion ? 320 : 0);
    if (dlg.lastFocus && dlg.lastFocus.focus) dlg.lastFocus.focus();
    dlg.lastFocus = null;
  }

  function initDetail() {
    dlg.root = $('#awModal');
    dlg.body = $('#awBody');
    if (!dlg.root || !dlg.body) return;

    dlg.root.addEventListener('click', function (e) {
      if (e.target.closest('[data-aw-close]')) { closeDetail(); return; }
      var nav = e.target.closest('[data-aw-nav]');
      if (nav) step(parseInt(nav.dataset.awNav, 10));
    });

    doc.addEventListener('keydown', function (e) {
      if (dlg.root.hidden) return;
      if (e.key === 'Escape') { closeDetail(); return; }
      if (e.key === 'ArrowLeft') { step(-1); return; }
      if (e.key === 'ArrowRight') { step(1); }
    });
  }

  /* ---------------- 卡片交互（点击 / 键盘） ---------------- */
  function initCards() {
    var host = $('#worksGrid');
    if (!host) return;
    host.addEventListener('click', function (e) {
      var card = e.target.closest('.work');
      if (card) openDetail(card.dataset.id);
    });
    host.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
      var card = e.target.closest('.work');
      if (!card) return;
      e.preventDefault();
      openDetail(card.dataset.id);
    });
  }

  /* ---------------- 筛选交互 ---------------- */
  function initFilter() {
    $$('.filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.dataset.filter === state.filter) return;
        state.filter = validFilter(btn.dataset.filter);
        store(LS_FILTER, state.filter);
        syncChips();
        renderGrid();
      });
    });
  }

  /* ---------------- 出场动画 ----------------
     不依赖 IntersectionObserver：待点亮的元素存进 pending，
     由滚动/缩放的 rAF 闸门顺带扫一次（进视口才点亮），扫完即清空。
     FX 关闭或系统减弱动效时全部直接点亮。
  */
  var pending = [];

  function collectReveal(root) {
    var els = $$('.reveal', root || doc).filter(function (el) {
      return !el.classList.contains('in') && pending.indexOf(el) < 0;
    });
    if (!els.length) return;
    if (!motion) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    els.forEach(function (el) {
      el.style.transitionDelay = Math.min(pending.length, 6) * 70 + 'ms';
      pending.push(el);
    });
    sweep();
  }

  function sweep() {
    if (!pending.length) return;
    var vh = global.innerHeight || doc.documentElement.clientHeight;
    for (var i = pending.length - 1; i >= 0; i--) {
      var el = pending[i];
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > -40) {
        el.classList.add('in');
        pending.splice(i, 1);
      }
    }
  }

  function revealAll() {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    pending = [];
  }

  /* ---------------- 动效开关（与首页共用 pm-motion） ---------------- */
  var fxBtn = null, hudFx = null;
  function applyMotion(on, persist) {
    motion = on;
    doc.documentElement.setAttribute('data-motion', on ? 'on' : 'off');
    if (fxBtn) {
      fxBtn.textContent = on ? 'FX' : 'OFF';
      fxBtn.setAttribute('aria-pressed', String(!on));
    }
    if (hudFx) hudFx.textContent = on ? 'ON' : 'OFF';
    var A = global.PMAnim;
    if (A && A.state) A.state.motion = on;
    if (persist) store(LS_MOTION, on ? 'on' : 'off');
    if (on) sweep();
    else revealAll();
    global.dispatchEvent(new CustomEvent('pm:motionchange', { detail: on }));
  }

  function initMotionToggle() {
    fxBtn = $('#motionBtn');
    hudFx = $('#hudFx');
    if (!fxBtn) return;
    var saved = read(LS_MOTION);
    applyMotion(saved === 'off' ? false : (saved === 'on' ? true : !reduceMQ.matches), false);

    fxBtn.addEventListener('click', function () {
      applyMotion(!motion, true);
    });
    if (reduceMQ.addEventListener) {
      var onChange = function (e) { applyMotion(!e.matches, false); };
      try { reduceMQ.addEventListener('change', onChange); } catch (err) {}
    }
  }

  /* ---------------- 滚动：进度 / 章节 / 导航收紧 / 返回顶部 ----------------
     一个 passive 监听 + 一个 rAF 闸门，无常驻循环
  */
  function initScrollFX() {
    var nav = $('#nav');
    var railFill = $('#railFill'), railTop = $('#railTopFill'), railCh = $('#railChapter');
    var hud = $('#hud'), hudPct = $('#hudPct'), hudCh = $('#hudCh');
    var backTop = $('#backTop');
    var secs = ['archive', 'stats', 'grid', 'notes', 'matrix', 'cta']
      .map(function (id) { return doc.getElementById(id); })
      .filter(Boolean);

    var ticking = false, lastCh = -1, stuck = false, btOn = false;

    function update() {
      ticking = false;
      if (pending.length) sweep();
      var y = global.scrollY || doc.documentElement.scrollTop || 0;
      var max = doc.documentElement.scrollHeight - global.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      if (railFill && railFill.parentNode) railFill.parentNode.style.setProperty('--p', p.toFixed(4));
      if (railTop && railTop.parentNode) railTop.parentNode.style.setProperty('--p', p.toFixed(4));
      if (nav) nav.style.setProperty('--np', p.toFixed(4));
      if (hudPct) hudPct.textContent = pad2(Math.round(p * 100)) + '%';
      if (hud) hud.classList.toggle('is-quiet', p > .985);

      var on = y > 12;
      if (on !== stuck) { stuck = on; if (nav) nav.classList.toggle('is-stuck', on); }

      var showBt = y > global.innerHeight * 0.9;
      if (showBt !== btOn) { btOn = showBt; if (backTop) backTop.classList.toggle('is-on', showBt); }

      var idx = 0;
      for (var i = 0; i < secs.length; i++) {
        if (secs[i].getBoundingClientRect().top <= global.innerHeight * 0.42) idx = i;
      }
      if (idx !== lastCh) {
        lastCh = idx;
        if (railCh) railCh.textContent = pad2(idx + 1) + ' / ' + pad2(secs.length);
        if (hudCh) hudCh.textContent = pad2(idx + 1);
        if (hud) {
          hud.classList.add('is-blink');
          setTimeout(function () { hud.classList.remove('is-blink'); }, 520);
        }
      }
    }

    global.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    global.addEventListener('resize', function () { requestAnimationFrame(update); }, { passive: true });
    update();

    if (backTop) {
      backTop.addEventListener('click', function () {
        global.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'auto' });
      });
    }
    global.addEventListener('pm:motionchange', update);
  }

  /* ---------------- 移动端抽屉 ---------------- */
  function initDrawer() {
    var drawer = $('#drawer'), btn = $('#menuBtn');
    if (!drawer || !btn) return;

    function open() {
      drawer.classList.add('is-on');
      drawer.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      doc.body.style.overflow = 'hidden';
    }
    function close() {
      drawer.classList.remove('is-on');
      drawer.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      if (!dlg.root || dlg.root.hidden) doc.body.style.overflow = '';
    }
    btn.addEventListener('click', open);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-drawer-close]') || e.target.closest('.drawer-links a')) close();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-on')) close();
    });
  }

  /* ---------------- 统计条与渠道文案（数字来自数据本身） ---------------- */
  function initStats() {
    var bands = uniq(WORKS.map(function (w) { return w.cat; })).length;
    var chans = uniq(WORKS.map(function (w) { return w.chan; }));
    var ch = $('#awChannels');
    if (ch) ch.textContent = chans.length + L(' 个：', ' channels: ') + chans.map(T).join(' / ');

    var vals = [WORKS.length, bands, SHIPPED, chans.length];
    var nums = $$('#awStats [data-count]');
    nums.forEach(function (el, i) {
      if (vals[i] == null) return;
      el.setAttribute('data-count', vals[i]);
      // 无动效库时的兜底文本
      if (!global.PMAnim || !global.PMAnim.CountUp) el.textContent = pad2(vals[i]);
    });
  }

  /* ---------------- 启动 ---------------- */
  function setYear() {
    var y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  function boot() {
    loadFilter();
    initMotionToggle();   // 先定 FX 状态，后面的入场动画才知道要不要跑

    initStats();
    initDetail();
    syncChips();
    renderGrid();
    initFilter();
    initCards();

    initScrollFX();
    initDrawer();
    collectReveal();
    setYear(); // 放在最后：语言规则会重写含 #year 的那行页脚

    var A = global.PMAnim;
    if (A) {
      if (A.Spotlight) A.Spotlight('.work,.aw-stat,.aw-note,.fact');
      if (A.Magnetic) A.Magnetic('.btn');
      $$('[data-count]').forEach(function (el) { if (A.CountUp) A.CountUp(el); });
      $$('.sec-idx').forEach(function (el) { if (A.Scramble) A.Scramble(el, { speed: 26 }); });
      $$('.lr-root').forEach(function (el) { if (A.LineReveal) A.LineReveal(el, { stagger: 120 }); });
    }
  }

  /* ---------------- 语言切换：动态内容跟着重渲染 ---------------- */
  global.addEventListener('pm:langchange', function () {
    initStats();
    renderGrid();                                   // 内部会 PMI18N.apply()
    if (dlg.root && !dlg.root.hidden && dlg.list[dlg.index]) show(dlg.list[dlg.index]);
    if (global.PMI18N) global.PMI18N.apply();
    setYear();
  });

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
