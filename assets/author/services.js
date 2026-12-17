/* =========================================================
   Pale Mist · services.html 专用脚本
   只做四件事：滚动进度与章节读数 / 导航收紧 / 出场淡入 / 抽屉与 FX 开关
   原则：滚动一律 passive 监听 + rAF 节流，不留常驻 rAF；
        动效偏好与 index.html、main.js 共用 localStorage 键 'pm-motion'
        与 <html data-motion="on|off">，关掉动效时全部退回静态。
   ========================================================= */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motion = !reduce;
  try {
    var saved = localStorage.getItem('pm-motion');
    if (saved === 'off') motion = false;
    if (saved === 'on') motion = true;
  } catch (e) {}

  var A = window.PMAnim || null;
  if (A && A.state) A.state.motion = motion;

  /* ---------------- FX 开关 ---------------- */
  var btn = $('#motionBtn');
  var hudFx = $('#hudFx');

  function paintFx() {
    root.setAttribute('data-motion', motion ? 'on' : 'off');
    if (btn) {
      btn.textContent = motion ? 'FX' : 'OFF';
      btn.setAttribute('aria-pressed', String(!motion));
    }
    if (hudFx) hudFx.textContent = motion ? 'ON' : 'OFF';
    if (A && A.state) A.state.motion = motion;
  }

  if (btn) {
    btn.addEventListener('click', function () {
      motion = !motion;
      try { localStorage.setItem('pm-motion', motion ? 'on' : 'off'); } catch (e) {}
      paintFx();
      if (motion) observeReveal(); else revealAll();
      window.dispatchEvent(new CustomEvent('pm:motionchange', { detail: motion }));
      update();
    });
  }
  paintFx();

  /* ---------------- 出场淡入 ---------------- */
  var io = null;
  function revealAll() {
    $$('.reveal').forEach(function (el) {
      el.classList.add('in');
      if (el.classList.contains('cap') || el.classList.contains('flow')) el.classList.add('is-in');
    });
  }
  function observeReveal() {
    var els = $$('.reveal').filter(function (el) { return !el.classList.contains('in'); });
    if (!els.length) return;
    if (!motion || !('IntersectionObserver' in window)) { revealAll(); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add('in');
          if (en.target.classList.contains('cap') || en.target.classList.contains('flow')) {
            en.target.classList.add('is-in');
          }
          io.unobserve(en.target);
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    }
    els.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
      io.observe(el);
    });
  }

  /* ---------------- 滚动：进度轨 / 顶部条 / HUD / 导航收紧 / 流程充能 ---------------- */
  var nav = $('#nav');
  var railTrack = $('#railTrack');
  var railTop = $('#railTopFill');
  var railChapter = $('#railChapter');
  var hud = $('#hud');
  var hudPct = $('#hudPct');
  var hudCh = $('#hudCh');
  var flow = $('#flow');
  var flowSteps = $$('.flow-step', flow || doc);
  var sections = $$('#desk, #scope, #pricing, #process, #stack, #deliverables, #faq, #notice, #start');
  // railTop 的填充宽度取父级（.rail-top）上的 --p
  var railTopHost = railTop ? railTop.parentNode : null;
  var lastCh = -1;
  var ticking = false;

  function clamp01(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }

  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var y = window.scrollY;
    var max = Math.max(1, root.scrollHeight - vh);
    var p = clamp01(y / max);
    var ps = p.toFixed(4);

    if (railTrack) railTrack.style.setProperty('--p', ps);
    if (railTopHost) railTopHost.style.setProperty('--p', ps);
    if (nav) nav.style.setProperty('--np', ps);
    if (hudPct) hudPct.textContent = String(Math.round(p * 100)).padStart(2, '0') + '%';
    if (hud) hud.classList.toggle('is-quiet', p > .985);
    if (nav) nav.classList.toggle('is-stuck', y > 12);

    // 六步流程：随滚动通电
    if (flow) {
      var fr = flow.getBoundingClientRect();
      var fp = clamp01((vh * 0.82 - fr.top) / Math.max(1, fr.height * 0.8));
      flow.style.setProperty('--p', fp.toFixed(4));
      for (var i = 0; i < flowSteps.length; i++) {
        flowSteps[i].classList.toggle('is-live', motion ? fp >= (i + 0.35) / flowSteps.length : true);
      }
    }

    // 当前章节
    if (sections.length) {
      var idx = 0;
      for (var s = 0; s < sections.length; s++) {
        if (sections[s].getBoundingClientRect().top <= vh * 0.42) idx = s;
      }
      if (idx !== lastCh) {
        lastCh = idx;
        var num = String(idx + 1).padStart(2, '0');
        if (railChapter) railChapter.textContent = num + ' / ' + String(sections.length).padStart(2, '0');
        if (hudCh) hudCh.textContent = num;
      }
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ---------------- 移动端抽屉 ---------------- */
  var drawer = $('#drawer');
  var menuBtn = $('#menuBtn');
  if (drawer && menuBtn) {
    function open() {
      drawer.classList.add('is-on');
      drawer.setAttribute('aria-hidden', 'false');
      menuBtn.setAttribute('aria-expanded', 'true');
      doc.body.style.overflow = 'hidden';
    }
    function close() {
      drawer.classList.remove('is-on');
      drawer.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      doc.body.style.overflow = '';
    }
    menuBtn.addEventListener('click', open);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-drawer-close]') || e.target.closest('.drawer-links a')) close();
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------------- 页脚年份（切语言时整段会被重写，所以每次都重新取节点） ---------------- */
  function paintYear() {
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
  }
  paintYear();

  /* ---------------- 标题解码（复用动效库，内部为 setTimeout 有限时长） ----------------
     库会把第一次拿到的文本锁进闭包，所以：
     · 首次放到 DOMContentLoaded —— 那时 i18n.js 已把页面切成当前语言；
     · 切语言后文本变了就换新节点重建，避免解码把中文写回来。 */
  function initScramble() {
    if (!A || !A.Scramble) return;
    $$('.sec-idx').forEach(function (el) {
      if (el.querySelector('br')) return;
      var held = el.getAttribute('data-text');
      if (held !== null) {
        if (held === el.textContent) return;
        var fresh = el.cloneNode(true);
        fresh.removeAttribute('data-text');
        el.parentNode.replaceChild(fresh, el);
        el = fresh;
      }
      A.Scramble(el, { speed: 26 });
    });
  }

  function boot() {
    initScramble();
    paintYear();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* ---------------- 语言切换：重画本页动态内容 ---------------- */
  window.addEventListener('pm:langchange', function () {
    if (window.PMI18N) PMI18N.apply();
    initScramble();
    paintYear();
    update();
  });

  observeReveal();
  update();
})();
