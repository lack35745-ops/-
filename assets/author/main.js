/* =========================================================
   Pale Mist · Blueprint Studio
   射线粒子 / 章节导航 / 作品瀑布流 / 跳转层 / 文档弹窗入口
   ========================================================= */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- 双语（中 / EN）辅助 ---------------- */
  function lang() { return window.PMI18N || null; }
  function g(s) { var i = lang(); return i ? i.g(s) : s; }        // 任意字符串查词表
  function relang() { var i = lang(); if (i) i.apply(); }         // 动态渲染后翻译
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motion = !reduce;

  /* ---------------- 数据 ---------------- */
  var CAPS = [
    { key: 'app',   title: '安卓工具 App',     desc: '轻量、实用、开箱即用，从原型到签名上架一条龙。', pct: 95 },
    { key: 'ai',    title: 'AI 辅助开发',      desc: 'AI 只做辅助：写脚手架、查文档，核心逻辑还是自己写。', pct: 90 },
    { key: 'llm',   title: '大模型与提示词',    desc: '选型、微调、提示词体系，把通用模型调成你的形状。', pct: 88 },
    { key: 'art',   title: '二次元视觉',        desc: '角色设定、三视图、赛璐璐上色与光影，一整套语言。', pct: 92 },
    { key: 'video', title: '影像与声音',        desc: '分镜、运镜、配音与剪辑，把静态资产变成故事。', pct: 82 },
    { key: 'ship',  title: '全流程量产',        desc: '单张惊艳不稀奇，稳定地批量交付才叫能力。', pct: 86 }
  ];

  var MEMBERS = [
    {
      name: 'P.M', initial: 'P', tag: '创意与算法', accent: '#00B8FF',
      quote: '雾里先点灯的人，负责照亮方向。',
      motto: '把不可能拆成二十步，然后一步一步走。'
    },
    {
      name: 'Abl', initial: 'A', tag: '视觉与生成', accent: '#E8268C',
      quote: '画面上没有偶然，每一笔都是设计。',
      motto: '好看只是及格线，让人记住才算过。'
    },
    {
      name: 'Xiaojia', initial: 'X', tag: '影像与声音', accent: '#7C5CFF',
      quote: '光会走，声音会留，故事就活了。',
      motto: '最后一秒还在改，是因为还能更好。'
    }
  ];

  var WORKS = [
    { id: 'w1', title: '雾灯 · 记账 APP', cat: 'app', tag: 'APP', desc: '极简记账应用，离线可用，图表用 Canvas 手写，包体压到 8 MB 以内。', t1: '#00D9FF', t2: '#7C5CFF' },
    { id: 'w2', title: 'PM STUDIO · 创作工具箱', cat: 'app', tag: 'APP', desc: '团队自用的创作工具集：素材库、批量导出、提示词版本管理。', t1: '#FF2E9A', t2: '#7C5CFF' },
    { id: 'w3', title: '提示词工作台', cat: 'ai', tag: 'AI 应用', desc: '提示词版本管理 + 批量出图 + 结果打分，团队每天在用。', t1: '#00D9FF', t2: '#00A3FF' },
    { id: 'w4', title: '角色卡生成器', cat: 'ai', tag: 'AI 应用', desc: '输入人设，输出三视图 + 表情集 + 立绘，5 分钟一套。', t1: '#00D9FF', t2: '#FF9AC8' },
    { id: 'w5', title: '雾中少女 · 主视觉', cat: 'draw', tag: 'AI 绘画', desc: '原创画集主视觉，赛璐璐打底 + 手绘高光，定稿 12 版后收敛。', t1: '#00E5FF', t2: '#8B5CF6' },
    { id: 'w6', title: '霓虹街区 · 概念短片', cat: 'video', tag: 'AI 视频', desc: '30 秒概念短片，分镜到成品 6 天，图生视频 + 局部重绘。', t1: '#FF2E9A', t2: '#7C5CFF' },
    { id: 'w7', title: '数字人 · 直播切片', cat: 'video', tag: 'AI 视频', desc: '数字人口播 + 实时口型，切片复用了同一套管线。', t1: '#00D9FF', t2: '#FF2E9A' },
    { id: 'w8', title: '电子少女 · 角色 EP', cat: 'music', tag: 'AI 音乐', desc: '三首原创曲 + 角色声线，人声由模型打底再做人工修音。', t1: '#FFB0D4', t2: '#E8268C' }
  ];

  /* 生产管线：五个站点，能量包从头走到尾 */
  var PIPELINE = [
    { title: '选题', desc: '找到那个非做不可的点', icon: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v4l3 2',
      log: '锁定选题 · 建立需求卡与验收标准' },
    { title: '提示词设计', desc: '把感觉翻译成模型听得懂的语言', icon: 'M4 7h16M4 12h10M4 17h7M18 14l3 3-3 3',
      log: '提示词版本 v1 · 风格与构图约束写入' },
    { title: '生成', desc: '批量出图，快速试错', icon: 'M12 4v6m0 4v6M4 12h6m4 0h6M7 7l3 3m4 4l3 3m0-10l-3 3m-4 4l-3 3',
      log: '批量生成中 · 单次任务 128 张候选' },
    { title: '精修', desc: '手修细节，补上灵魂', icon: 'M4 20l4-1 9-9-3-3-9 9-1 4zM14 4l6 6',
      log: '人工精修 · 局部重绘 + 光影与描边校正' },
    { title: '成品交付', desc: '打包 · 签名 · 上架', icon: 'M4 8l8-4 8 4-8 4-8-4zM4 8v8l8 4 8-4V8M12 12v8',
      log: '打包签名 · 交付物入库并归档' }
  ];

  /* 管线日志：PipeRunner 持有同一个数组引用，切语言时原地换文案 */
  var PIPE_LOGS = PIPELINE.map(function (p) { return g(p.log); });

  /* ---------------- 作品缩略图：Canvas 抽象图形 ---------------- */
  function paintThumb(canvas, work, idx) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width));
    var h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 底色
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0E1116');
    g.addColorStop(1, '#141A24');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // 网格
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    ctx.lineWidth = 1;
    for (var x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (var y = 0; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    var style = idx % 4;

    if (style === 0) {
      // 大药丸 + 圆（Inspire Mono 感）
      var pillW = w * 0.66, pillH = h * 0.42;
      var px = w * 0.5 - pillW / 2, py = h * 0.5 - pillH / 2;
      ctx.fillStyle = work.t1;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(px, py, pillW, pillH, pillH / 2)
        : ctx.rect(px, py, pillW, pillH);
      ctx.fill();

      ctx.fillStyle = work.t2;
      ctx.beginPath();
      ctx.arc(w * 0.72, h * 0.5, pillH * 0.42, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0E1116';
      ctx.font = '700 ' + Math.round(h * 0.13) + 'px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';
      ctx.fillText('PM', px + pillW * 0.08, h * 0.5);
    } else if (style === 1) {
      // 圆角方块阵列
      var n = 3, gap = w * 0.035;
      var size = Math.min((w - gap * (n + 1)) / n, h * 0.5);
      for (var i = 0; i < n; i++) {
        var sx = gap + i * (size + gap) + (w - (size * n + gap * (n + 1))) / 2;
        var sy = h * 0.5 - size / 2;
        var gg = ctx.createLinearGradient(sx, sy, sx + size, sy + size);
        gg.addColorStop(0, work.t1);
        gg.addColorStop(1, work.t2);
        ctx.fillStyle = gg;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(sx, sy, size, size, size * 0.24) : ctx.rect(sx, sy, size, size);
        ctx.fill();
      }
    } else if (style === 2) {
      // 同心弧 / 波形
      ctx.lineWidth = 2;
      for (var k = 0; k < 9; k++) {
        ctx.strokeStyle = k % 2 ? work.t1 : work.t2;
        ctx.globalAlpha = 0.85 - k * 0.07;
        ctx.beginPath();
        var rr = (w * 0.10) + k * (w * 0.045);
        ctx.arc(w * 0.5, h * 1.15, rr, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      // 斜条纹 + 光斑
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-0.42);
      for (var s = -20; s < 20; s++) {
        ctx.fillStyle = s % 3 === 0 ? work.t2 : work.t1;
        ctx.globalAlpha = 0.10;
        ctx.fillRect(s * 26, -h, 12, h * 2);
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      var rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.42);
      rg.addColorStop(0, work.t2);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    // 四角十字准星
    ctx.strokeStyle = 'rgba(255,255,255,.35)';
    ctx.lineWidth = 1;
    [[0, 0], [w, 0], [0, h], [w, h]].forEach(function (p, i) {
      var dx = i % 2 === 0 ? 1 : -1;
      var dy = i < 2 ? 1 : -1;
      var ox = p[0] + dx * 12, oy = p[1] + dy * 12;
      ctx.beginPath();
      ctx.moveTo(ox - 5, oy); ctx.lineTo(ox + 5, oy);
      ctx.moveTo(ox, oy - 5); ctx.lineTo(ox, oy + 5);
      ctx.stroke();
    });
  }

  /* ---------------- 能力列表 ---------------- */
  function renderCaps() {
    var host = $('#capList');
    if (!host) return;
    host.innerHTML = CAPS.map(function (c, i) {
      return '' +
        '<article class="cap reveal" style="--w:' + c.pct + '%">' +
          '<span class="cap-idx">0' + (i + 1) + '</span>' +
          '<div><h3>' + c.title + '</h3><p>' + c.desc + '</p></div>' +
          '<div class="cap-meter">' +
            '<span class="num">' + c.pct + '%</span>' +
            '<span class="cap-track"><i></i></span>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  /* ---------------- 成员卡片 ---------------- */
  function renderMembers() {
    var host = $('#memberGrid');
    if (!host) return;
    host.innerHTML = MEMBERS.map(function (m, i) {
      return '' +
        '<article class="member reveal" style="--accent:' + m.accent + '">' +
          '<div class="member-head">' +
            '<span class="member-idx">MEMBER / 0' + (i + 1) + '</span>' +
            '<span class="tag-lime">' + m.tag + '</span>' +
          '</div>' +
          '<div class="member-avatar" aria-hidden="true">' + m.initial + '</div>' +
          '<h3>' + m.name + '</h3>' +
          '<p class="member-tag">' + m.tag + '</p>' +
          '<p class="member-quote">' + m.quote + '</p>' +
          '<p class="member-motto">' + m.motto + '</p>' +
        '</article>';
    }).join('');
  }

  /* ---------------- 生产管线 ---------------- */
  function renderPipeline() {
    var host = $('#pipeSteps');
    if (!host) return;
    host.innerHTML = PIPELINE.map(function (p, i) {
      return '' +
        '<div class="pipe-step">' +
          '<span class="node" aria-hidden="true"></span>' +
          '<p class="pipe-idx">STATION 0' + (i + 1) + '</p>' +
          '<h3>' + p.title + '</h3>' +
          '<p>' + p.desc + '</p>' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p.icon + '"/></svg>' +
        '</div>';
    }).join('');
  }

  /* ---------------- 作品列表 ---------------- */
  var worksState = { filter: 'all', shown: 6 };

  function renderWorks() {
    var host = $('#worksGrid');
    if (!host) return;

    var list = WORKS.filter(function (w) {
      return worksState.filter === 'all' || w.cat === worksState.filter;
    });
    var visible = list.slice(0, worksState.shown);

    host.innerHTML = visible.map(function (w, i) {
      return '' +
        '<article class="work reveal" tabindex="0" role="button" aria-label="' + w.title + '：' + w.desc + '">' +
          '<div class="work-thumb">' +
            '<canvas aria-hidden="true"></canvas>' +
            '<span class="work-tag">' + w.tag + '</span>' +
          '</div>' +
          '<div class="work-meta">' +
            '<h3>' + w.title + '</h3>' +
            '<span>' + (2024 + (i % 3)) + '</span>' +
          '</div>' +
          '<p class="work-desc">' + w.desc + '</p>' +
        '</article>';
    }).join('');

    // 画缩略图（等布局稳定）
    requestAnimationFrame(function () {
      $$('.work', host).forEach(function (card, i) {
        var cv = $('canvas', card);
        if (cv) paintThumb(cv, visible[i], i + (worksState.filter === 'all' ? 0 : 2));
      });
    });

    var more = $('#loadMore');
    if (more) more.style.display = worksState.shown >= list.length ? 'none' : '';
    observeReveal(host);
    relang();          // 卡片是动态渲染的，渲染完补一次翻译
  }

  function initWorks() {
    renderWorks();

    $$('.filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('.filter').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        worksState.filter = btn.dataset.filter;
        worksState.shown = 6;
        renderWorks();
      });
    });

    var more = $('#loadMore');
    if (more) {
      more.addEventListener('click', function () {
        worksState.shown += 4;
        renderWorks();
      });
    }

    // 点击作品卡片：轻提示（不弹外链）
    $('#worksGrid').addEventListener('click', function (e) {
      var card = e.target.closest('.work');
      if (!card) return;
      toast('作品详情即将上线 · 想细聊请加 QQ 群');
    });
    $('#worksGrid').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.work');
      if (card) { e.preventDefault(); toast('作品详情即将上线 · 想细聊请加 QQ 群'); }
    });

    window.addEventListener('resize', function () {
      clearTimeout(initWorks._t);
      initWorks._t = setTimeout(function () {
        $$('.work').forEach(function (card, i) {
          var cv = $('canvas', card);
          if (cv) {
            var list = WORKS.filter(function (w) { return worksState.filter === 'all' || w.cat === worksState.filter; });
            var visible = list.slice(0, worksState.shown);
            if (visible[i]) paintThumb(cv, visible[i], i);
          }
        });
      }, 200);
    });
  }

  /* ---------------- 出场动画 ---------------- */
  var io = null;
  function observeReveal(root) {
    var els = $$('.reveal', root || document).filter(function (el) { return !el.classList.contains('in'); });
    if (!els.length) return;

    if (!motion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        var batch = 0;
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          // 同一批进入视口的元素依次出场，比按全局序号延迟跟手得多
          en.target.style.transitionDelay = Math.min(batch, 5) * 60 + 'ms';
          en.target.classList.add('in');
          if (en.target.classList.contains('cap')) en.target.classList.add('is-in');
          batch++;
          io.unobserve(en.target);
        });
      }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    }
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- 提示条 ---------------- */
  var toastTimer = 0;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = g(msg);
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
  }

  /* ---------------- 联系表单与群号复制：已随「充电接口」区块移除 ---------------- */

  /* ---------------- 加入我们：跳转层 ---------------- */
  var JOIN_URL = 'https://qm.qq.com/q/8yJpo8ibrW';
  function initJoin() {
    var btn = $('#joinBtn');
    var overlay = $('#redirectOverlay');
    if (!btn || !overlay) return;

    var rayBg = (window.PMAnim && window.PMAnim.RayField)
      ? window.PMAnim.RayField($('#redirectRays'), { count: 90, maxLen: 0.62, lineW: 2.2, alpha: 0.95, spin: 0.07, hole: 0.16 })
      : null;

    btn.addEventListener('click', function () {
      overlay.classList.add('is-on');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (rayBg) { rayBg.redraw(); rayBg.start(); }

      var bar = overlay.querySelector('.progress-bar');
      if (bar) {
        bar.style.transition = 'none';
        bar.style.width = '0%';
        void bar.offsetWidth;
        bar.style.transition = 'width 2s cubic-bezier(.2,.7,.3,1)';
        bar.style.width = '100%';
      }

      setTimeout(function () {
        window.open(JOIN_URL, '_blank', 'noopener');
        var tip = $('#redirectTip');
        if (tip) tip.textContent = g('已在新标签页打开 · 若未跳转请允许弹窗，或扫码加群');
        overlay.classList.add('is-done');
        setTimeout(close, 1800);
      }, 2000);
    });

    function close() {
      overlay.classList.remove('is-on', 'is-done');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    overlay.addEventListener('click', function (e) {
      if (overlay.classList.contains('is-done')) close();
    });
  }

  /* ---------------- 导航高亮 ---------------- */
  function initNavSpy() {
    var links = $$('.nav-links a[href^="#"]');
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = { sec: sec, link: a, top: 0 };
    });
    var keys = Object.keys(map);
    if (!keys.length) return;

    // 章节在文档里的位置只量一次，字体加载完与缩放时再量，滚动中不再碰布局
    function measure() {
      keys.forEach(function (k) {
        map[k].top = map[k].sec.getBoundingClientRect().top + window.scrollY;
      });
    }
    var current = '';
    function apply(mm) {
      var y = mm.y + mm.vh * 0.32;
      var next = keys[0];
      for (var i = 0; i < keys.length; i++) {
        if (map[keys[i]].top <= y) next = keys[i];
      }
      if (next === current) return;
      current = next;
      keys.forEach(function (k) {
        map[k].link.classList.toggle('is-active', k === current);
      });
    }
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    var A = window.PMAnim || {};
    if (A.onScroll) A.onScroll(null, function (mm) { apply(mm); });
    else { window.addEventListener('scroll', function () { apply({ y: window.scrollY, vh: window.innerHeight }); }, { passive: true }); }
  }

  /* ---------------- 移动端抽屉 ---------------- */
  function initDrawer() {
    var drawer = $('#drawer');
    var btn = $('#menuBtn');
    if (!drawer || !btn) return;

    function open() {
      drawer.classList.add('is-on');
      drawer.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      drawer.classList.remove('is-on');
      drawer.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    btn.addEventListener('click', open);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-drawer-close]') || e.target.closest('.drawer-links a')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  /* ---------------- 返回顶部 ---------------- */
  function initBackTop() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-top';
    btn.setAttribute('aria-label', g('返回顶部'));
    btn.innerHTML = '↑';
    document.body.appendChild(btn);

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'auto' });
    });

    var shown = false;
    var A = window.PMAnim || {};
    function setShown(on) {
      if (on === shown) return;
      shown = on;
      btn.classList.toggle('is-on', on);
    }
    if (A.onScroll) A.onScroll(null, function (mm) { setShown(mm.y > mm.vh * 0.9); });
    else window.addEventListener('scroll', function () {
      setShown(window.scrollY > window.innerHeight * 0.9);
    }, { passive: true });
  }

  /* ---------------- 动效开关 ---------------- */
  function initMotionToggle() {
    var btn = $('#motionBtn');
    if (!btn) return;
    try {
      var saved = localStorage.getItem('pm-motion');
      if (saved === 'off') motion = false;
      if (saved === 'on') motion = true;
    } catch (e) {}
    document.documentElement.setAttribute('data-motion', motion ? 'on' : 'off');
    btn.textContent = motion ? 'FX' : 'OFF';
    btn.setAttribute('aria-pressed', String(!motion));
    // 与动效库共享开关状态，避免「FX 关了射线/字幕还在跑」
    if (window.PMAnim) window.PMAnim.state.motion = motion;
    var hf0 = $('#hudFx');
    if (hf0) hf0.textContent = motion ? 'ON' : 'OFF';

    btn.addEventListener('click', function () {
      motion = !motion;
      document.documentElement.setAttribute('data-motion', motion ? 'on' : 'off');
      btn.textContent = motion ? 'FX' : 'OFF';
      try { localStorage.setItem('pm-motion', motion ? 'on' : 'off'); } catch (e) {}
      if (window.PMAnim) window.PMAnim.state.motion = motion;
      $$('.reveal').forEach(function (el) { if (motion) el.classList.add('in'); });
      window.dispatchEvent(new CustomEvent('pm:motionchange', { detail: motion }));
    });
  }

  /* ---------------- 时钟读数 ---------------- */
  function initClock() {
    var el = $('#clock');
    if (!el) return;
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick() {
      var d = new Date();
      el.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    var y = $('#year');
    if (y) y.textContent = new Date().getFullYear();

    // 先把内容渲染出来，后面的动画模块才能拿到真实节点
    renderCaps();
    renderMembers();
    renderPipeline();
    initWorks();

    initMotionToggle();

    var A = window.PMAnim || {};

    // 首屏不再播开机幕布，直接点亮级联入场（下一帧加类，保证过渡生效）
    function lightHero() {
      document.body.classList.add('boot-lit');
    }
    if (document.readyState === 'complete') requestAnimationFrame(lightHero);
    else window.addEventListener('load', function () { requestAnimationFrame(lightHero); }, { once: true });
    // 保险：即使 load 没触发也要放行
    setTimeout(lightHero, 600);

    // 射线场：首屏 + 理念区（能量颗粒 + 指针视差 + 耀斑）
    var heroRays = A.RayField ? A.RayField($('#rays'), {
      count: 195, maxLen: 0.54, lineW: 2.7, alpha: 0.92, cx: 0.5, cy: 0.22, spin: 0.035, hole: 0,
      stream: 30, parallax: 34
    }) : null;
    var manifestoRays = A.RayField ? A.RayField($('#manifestoRays'), {
      count: 210, maxLen: 0.64, lineW: 2.3, alpha: 0.95, cx: 0.5, cy: 0.44, spin: 0.03, hole: 0.13,
      stream: 26, parallax: 22
    }) : null;

    // 液体大字
    var liquid = A.LiquidText ? A.LiquidText($('.liquid-text'), { ampY: 6, ampR: 1.8 }) : null;

    // 滚动驱动的斜切色块
    if (A.SwipeFill) {
      A.SwipeFill($('#swipe'), { start: .04, end: .62, skew: 26 });
    }

    // 标题逐行擦出
    if (A.LineReveal) {
      $$('.lr-root').forEach(function (el) { A.LineReveal(el, { stagger: 120 }); });
    }

    // 荧光手绘圈注
    if (A.DoodleRing) {
      $$('.ring').forEach(function (el) { A.DoodleRing(el, { color: '#B4FF00', width: 2.6, loop: true }); });
    }

    // 滚动能量轨 + HUD 章节
    var secs = ['hero', 'about', 'caps', 'crew', 'works', 'pipeline', 'idea', 'branches', 'finale']
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    if (A.ScrollFX) A.ScrollFX({ sections: secs });

    // 电量计 + 管线
    if (A.Gauge) A.Gauge($('#gauge'));
    if (A.PipeRunner) {
      A.PipeRunner($('#pipeline'), {
        log: $('#pipeLog'),
        state: $('#pipeState'),
        logs: PIPE_LOGS
      });
    }

    // 字幕带
    var tickers = [];
    if (A.Marquee) {
      $$('[data-ticker]').forEach(function (el) {
        var m = A.Marquee(el, { speed: el.classList.contains('ticker-dark') ? 34 : 46 });
        if (m) tickers.push(m);
      });
    }

    // 视差
    if (A.Parallax) {
      $$('[data-parallax]').forEach(function (el) {
        A.Parallax(el, parseFloat(el.getAttribute('data-parallax')) || 0);
      });
    }

    // 卡片光斑 / 磁吸按钮 / 自定义光标
    if (A.Spotlight) A.Spotlight();
    if (A.Magnetic) A.Magnetic('.btn');
    var cursor = A.CursorRing ? A.CursorRing($('#fxCursor')) : null;

    // 文字解码 + 数字滚动 + 逐字座右铭
    if (A.Scramble) {
      $$('.sec-idx, [data-scramble]').forEach(function (el) { A.Scramble(el, { speed: 26 }); });
    }
    if (A.CountUp) $$('[data-count]').forEach(function (el) { A.CountUp(el); });
    if (A.CharSplit) $$('[data-split]').forEach(function (el) { A.CharSplit(el); });

    window.addEventListener('pm:motionchange', function (e) {
      var on = e.detail;
      if (heroRays) on ? heroRays.start() : heroRays.stop();
      if (manifestoRays) on ? manifestoRays.start() : manifestoRays.stop();
      if (liquid) liquid.setMotion(on);
      if (on && heroRays) heroRays.redraw();
      tickers.forEach(function (t) { t.setMotion(on); });
      if (cursor) { if (!on) cursor.stop(); }
      if (!on) document.documentElement.removeAttribute('data-cursor');
      var hf = $('#hudFx');
      if (hf) hf.textContent = on ? 'ON' : 'OFF';
    });

    observeReveal();
    if (A.Tilt) {
      $$('.member').forEach(function (c) { A.Tilt(c, 5); });
    }
    initJoin();
    initNavSpy();
    initClock();
    initDrawer();
    initBackTop();

    /* ---------------- 语言切换：静态规则 + 动态内容一起换 ---------------- */
    relang();
    window.addEventListener('pm:langchange', function () {
      for (var i = 0; i < PIPELINE.length; i++) PIPE_LOGS[i] = g(PIPELINE[i].log);
      relang();
      // 已有的日志行按索引换语言
      $$('#pipeLog .lnrow').forEach(function (row) {
        var i = +row.getAttribute('data-i');
        var b = row.querySelector('b');
        if (b && PIPE_LOGS[i]) row.innerHTML = '<b>' + b.textContent + '</b> ' + PIPE_LOGS[i];
      });
      var bt = $('.back-top');
      if (bt) bt.setAttribute('aria-label', g('返回顶部'));
      /* 解码动画会把第一次拿到的文本锁在闭包里：文本变了就换一个新节点重建 */
      $$('[data-text]').forEach(function (el) {
        if (el.getAttribute('data-text') === el.textContent) return;
        var fresh = el.cloneNode(true);
        fresh.removeAttribute('data-text');
        el.parentNode.replaceChild(fresh, el);
        if (window.PMAnim && window.PMAnim.Scramble) window.PMAnim.Scramble(fresh, { speed: 26 });
      });
      // 文案长度变了，让跑马灯 / 视差 / 章节位置重新测量
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 40);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
