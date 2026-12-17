/* =========================================================
   Pale Mist · 动效库
   1) LiquidText   —— 液体光泽大字（首屏）
   2) RayField     —— 射线场（能量流 + 指针视差 + 耀斑）
   3) SwipeFill    —— 滚动驱动的斜切色块扫过
   4) LineReveal   —— 标题逐行擦出
   5) DoodleRing   —— 荧光手绘图腾圈注
   6) Scramble     —— 文字解码
   7) CountUp      —— 数字滚动
   8) CharSplit    —— 座右铭逐字入场
   9) Marquee     —— 字幕带（随滚动速度加速）
   10) ScrollFX    —— 能量轨 / 顶部进度 / HUD 章节
   11) Gauge       —— 滚动充能电量计
   12) PipeRunner  —— 生产管线传送带 + 监听台日志
   13) Parallax / Spotlight / Magnetic / CursorRing / Tilt
   ========================================================= */
(function (global) {
  'use strict';

  var doc = global.document;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var state = { motion: !reduceMQ.matches, scroll: 0, scrollVel: 0, px: 0, py: 0 };

  /* ---------- 统一滚动调度 ----------
     整站只留一个 scroll 监听 + 一个 rAF：
     先把所有几何量一次读完，再统一写样式，避免读写交替造成的强制重排（滚动卡顿的主因）。 */
  var m = { y: 0, max: 1, p: 0, vh: 0, vel: 0, speed: 0, dir: 1 };
  var items = [];
  var rafId = 0, lastY = -1;

  function commit() {
    rafId = 0;
    var vh = global.innerHeight;
    var y = global.scrollY;
    var max = Math.max(1, doc.documentElement.scrollHeight - vh);
    var vel = lastY < 0 ? 0 : y - lastY;
    lastY = y;
    m.vh = vh; m.y = y; m.max = max;
    m.p = Math.min(1, Math.max(0, y / max));
    m.vel = vel;
    if (vel) m.dir = vel > 0 ? 1 : -1;
    m.speed += (Math.min(2600, Math.abs(vel) * 55) - m.speed) * 0.2;
    state.scroll = y; state.scrollVel = vel;

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it.el) { it.rect = null; continue; }
      it.rect = it.el.length
        ? it.el.map(function (n) { return n.getBoundingClientRect(); })
        : it.el.getBoundingClientRect();
    }
    for (var k = 0; k < items.length; k++) items[k].fn(m, items[k].rect);
  }
  function schedule() { if (!rafId) rafId = requestAnimationFrame(commit); }

  /* 订阅滚动：el 可以是元素、元素数组，或 null（只要页面滚动量） */
  function onScroll(el, fn) {
    var it = { el: el || null, fn: fn, rect: null };
    items.push(it);
    schedule();
    return {
      update: schedule,
      off: function () { var i = items.indexOf(it); if (i >= 0) items.splice(i, 1); }
    };
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pointermove', function (e) {
    state.px = e.clientX / global.innerWidth - .5;
    state.py = e.clientY / global.innerHeight - .5;
  }, { passive: true });

  /* =========================================================
     1. LiquidText：液体光泽大字
     - 每个字母独立浮动（上下 + 微弱旋转）
     - 高光沿字形移动，模拟液体反光
     - 边缘有厚描边 + 内高光，呈"果冻"质感
     ========================================================= */
  function LiquidText(root, opts) {
    if (!root) return null;
    opts = opts || {};
    var text = root.getAttribute('data-liquid') || root.textContent.trim();
    root.textContent = '';
    root.classList.add('liquid');

    var letters = [];
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      var span = document.createElement('span');
      span.className = 'liq';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      if (ch === ' ') span.classList.add('liq-space');
      span.style.setProperty('--i', i);
      root.appendChild(span);
      letters.push(span);
    }

    var t0 = performance.now();
    var raf = 0, running = false;
    var ampY = opts.ampY == null ? 5 : opts.ampY;
    var ampR = opts.ampR == null ? 1.6 : opts.ampR;

    function frame(now) {
      if (!running) return;
      var t = (now - t0) / 1000;
      for (var k = 0; k < letters.length; k++) {
        var s = letters[k];
        if (s.classList.contains('liq-space')) continue;
        var ph = k * 0.62;
        var y = Math.sin(t * 1.35 + ph) * ampY;
        var r = Math.cos(t * 1.05 + ph * 1.3) * ampR;
        s.style.transform = 'translateY(' + y.toFixed(2) + 'px) rotate(' + r.toFixed(2) + 'deg)';
      }
      // 高光沿 x 移动：用 CSS 变量驱动
      var hx = (50 + Math.sin(t * 0.55) * 45).toFixed(1) + '%';
      for (var m = 0; m < letters.length; m++) {
        if (!letters[m].classList.contains('liq-space')) letters[m].style.setProperty('--hx', hx);
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running || !state.motion) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function setMotion(on) {
      state.motion = on;
      root.classList.toggle('is-static', !on);
      if (on) start(); else { stop(); letters.forEach(function (s) { s.style.transform = ''; }); }
    }

    if (state.motion) start(); else root.classList.add('is-static');

    // 视口内才跑
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!state.motion) return;
          e.isIntersecting ? start() : stop();
        });
      }, { threshold: 0.05 }).observe(root);
    }

    return { setMotion: setMotion, start: start, stop: stop };
  }

  /* =========================================================
     2. RayField：射线场
     - 整场缓慢旋转（参考稿转动很慢）
     - 每条线长度呼吸、透明度脉动
     - 中心黑洞遮罩
     ========================================================= */
  function RayField(canvas, opts) {
    if (!canvas) return null;
    opts = opts || {};
    var ctx = canvas.getContext('2d', { alpha: true });
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 1, H = 1, CX = 0, CY = 0, R = 1;
    var lines = [];
    var colors = opts.colors || ['#00D9FF', '#22C7FF', '#FF2E9A', '#7C5CFF', '#5B8CFF', '#FFFFFF'];
    var count = opts.count || 190;
    var maxLen = opts.maxLen || 0.55;
    var lineW = opts.lineW || 2.6;
    var alpha = opts.alpha == null ? 0.9 : opts.alpha;
    var spin = opts.spin == null ? 0.045 : opts.spin;   // rad/s
    var hole = opts.hole == null ? 0.10 : opts.hole;     // 黑洞半径比
    var streamN = opts.stream == null ? 22 : opts.stream;  // 沿射线跑的能量颗粒
    var parallax = opts.parallax == null ? 26 : opts.parallax; // 指针视差像素
    var flareOn = opts.flare !== false;
    var t0 = performance.now();
    var raf = 0, running = false, lastT = t0;
    var streams = [], flare = { on: false, a: 0, t: 0, next: 1.6 };
    var bx = 0, by = 0;   // 视差偏移（平滑跟随）

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function build() {
      var rect = canvas.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      CX = W * (opts.cx == null ? 0.5 : opts.cx);
      CY = H * (opts.cy == null ? 0.5 : opts.cy);
      R = Math.sqrt(W * W + H * H) * 0.5;

      var density = Math.min(1.7, Math.max(0.5, (W * H) / 820000));
      var n = Math.round(count * density);
      lines = [];
      for (var i = 0; i < n; i++) {
        lines.push({
          a: rnd(0, Math.PI * 2),
          d: rnd(hole * 1.02, 0.95),
          len: rnd(0.05, maxLen),
          w: rnd(lineW * 0.42, lineW * 1.25),
          c: colors[(Math.random() * colors.length) | 0],
          o: rnd(0.3, 1),
          ph: rnd(0, Math.PI * 2),
          sp: rnd(0.5, 1.5)
        });
      }

      // 能量颗粒：沿某个角度向外/向内飞
      streams = [];
      var sn = Math.round(streamN * density * .6);
      for (var k = 0; k < sn; k++) {
        streams.push({
          a: rnd(0, Math.PI * 2),
          d: rnd(hole, .98),
          v: (Math.random() < .3 ? -1 : 1) * rnd(.06, .26),
          c: Math.random() < .5 ? '#B4FF00' : colors[(Math.random() * colors.length) | 0],
          r: rnd(1.1, 2.6)
        });
      }
    }

    function draw(now) {
      var dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
      var t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);

      // 指针视差：中心缓慢跟随光标
      var tx = state.px * parallax, ty = state.py * parallax;
      bx += (tx - bx) * Math.min(1, dt * 2.4);
      by += (ty - by) * Math.min(1, dt * 2.4);
      var ox = CX + bx, oy = CY + by;

      var rot = t * spin;
      ctx.lineCap = 'round';

      for (var i = 0; i < lines.length; i++) {
        var L = lines[i];
        var pulse = Math.sin(t * L.sp + L.ph);
        var lenK = 0.72 + 0.28 * pulse;
        var r0 = L.d * R;
        var r1 = r0 + L.len * R * lenK;
        var ang = L.a + rot;
        var ca = Math.cos(ang), sa = Math.sin(ang);

        ctx.globalAlpha = L.o * alpha * (0.55 + 0.45 * (pulse * 0.5 + 0.5));
        ctx.strokeStyle = L.c;
        ctx.lineWidth = L.w;

        ctx.beginPath();
        ctx.moveTo(ox + ca * r0, oy + sa * r0);
        ctx.lineTo(ox + ca * r1, oy + sa * r1);
        ctx.stroke();
      }

      // 能量颗粒：亮头 + 拖尾
      for (var s = 0; s < streams.length; s++) {
        var P = streams[s];
        P.d += P.v * dt;
        if (P.d > .99) { P.d = hole; P.a = rnd(0, Math.PI * 2); }
        if (P.d < hole) { P.d = .98; }
        var pa = P.a + rot;
        var pr = P.d * R;
        var px2 = ox + Math.cos(pa) * pr, py2 = oy + Math.sin(pa) * pr;
        var trail = 16 + Math.abs(P.v) * 60;
        var tg = ctx.createLinearGradient(
          px2 - Math.cos(pa) * trail, py2 - Math.sin(pa) * trail, px2, py2);
        tg.addColorStop(0, 'rgba(255,255,255,0)');
        tg.addColorStop(1, P.c);
        ctx.globalAlpha = .9;
        ctx.strokeStyle = tg;
        ctx.lineWidth = P.r;
        ctx.beginPath();
        ctx.moveTo(px2 - Math.cos(pa) * trail, py2 - Math.sin(pa) * trail);
        ctx.lineTo(px2, py2);
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.fillStyle = P.c;
        ctx.beginPath();
        ctx.arc(px2, py2, P.r * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 耀斑：整场某条角度突然高亮扫过
      if (flareOn) {
        flare.t += dt;
        if (!flare.on && flare.t > flare.next) {
          flare.on = true; flare.t = 0; flare.a = rnd(0, Math.PI * 2);
          flare.next = rnd(2.2, 5.4);
        }
        if (flare.on) {
          var life = flare.t / 0.55;
          if (life >= 1) { flare.on = false; }
          else {
            var fa = flare.a + rot;
            var fade = Math.sin(life * Math.PI);
            ctx.globalAlpha = .85 * fade;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 2 + 5 * fade;
            ctx.beginPath();
            ctx.moveTo(ox + Math.cos(fa) * hole * R, oy + Math.sin(fa) * hole * R);
            ctx.lineTo(ox + Math.cos(fa) * R, oy + Math.sin(fa) * R);
            ctx.stroke();
          }
        }
      }

      // 中心黑洞：径向遮罩，让中心看起来空掉
      if (hole > 0) {
        var hr = R * hole;
        var g = ctx.createRadialGradient(ox, oy, 0, ox, oy, hr * 2.1);
        g.addColorStop(0, 'rgba(10,12,18,1)');
        g.addColorStop(0.55, 'rgba(10,12,18,.92)');
        g.addColorStop(1, 'rgba(10,12,18,0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fillRect(ox - hr * 2.2, oy - hr * 2.2, hr * 4.4, hr * 4.4);
      }
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      if (!running) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running) return;
      running = true;
      if (!state.motion) { draw(performance.now()); running = false; return; }
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function redraw() { build(); draw(performance.now()); }

    build();
    start();

    var rt = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { redraw(); }, 150);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!state.motion) return;
          e.isIntersecting ? start() : stop();
        });
      }, { threshold: 0.02 }).observe(canvas);
    }

    return { start: start, stop: stop, redraw: redraw };
  }

  /* =========================================================
     3. SwipeFill：滚动驱动的斜切色块
     元素吸附视口后，随滚动进度从左上斜切覆盖到全屏，
     再随继续滚动退出。用 clip-path polygon 实现。
     ========================================================= */
  function SwipeFill(el, opts) {
    if (!el) return null;
    opts = opts || {};
    var startAt = opts.start == null ? 0.1 : opts.start;
    var endAt = opts.end == null ? 0.85 : opts.end;
    var skew = opts.skew == null ? 26 : opts.skew;  // 斜切角度（%）
    var done = false;

    function apply(mm, rect) {
      if (!rect) rect = el.getBoundingClientRect();
      var vh = mm.vh;

      // 进度基准：元素顶部从「视口底部」走到「视口顶部」这一段。
      // 也就是：当这个块滚到手机最顶面时，进度必须已经到 1（完全铺满）。
      var total = Math.max(1, rect.height + vh);
      var passed = vh - rect.top;
      var p = Math.min(1, Math.max(0, passed / total));
      p = (p - startAt) / (endAt - startAt);
      p = Math.min(1, Math.max(0, p));

      // 一旦铺满就锁定，往下滚不会再收回（避免回头看到半截）
      if (p >= 0.999) done = true;
      if (done) p = 1;
      // 往回滚到块底离开视口以上时才解除锁定
      if (rect.bottom < -20) done = false;

      el.style.setProperty('--p', p.toFixed(4));

      // 斜切推进：右边缘从 -skew% 推到 100%
      // p=0 → 完全收起；p=1 → 完全铺满（连底角也顶到 100%）
      var travel = 100 + skew * 2;
      var top = -skew + p * travel;
      var bot = top - skew;          // 底部落后于顶部，形成斜边
      function cl(v) { return Math.min(100, Math.max(-skew, v)).toFixed(2) + '%'; }
      el.style.clipPath = 'polygon(0 0, ' + cl(top) + ' 0, ' + cl(bot) + ' 100%, 0 100%)';
    }

    var sub = onScroll(el, apply);
    return { update: sub.update };
  }

  /* =========================================================
     4. LineReveal：标题逐行擦出
     用 background-clip 的 mask 从左到右揭示，逐行延迟。
     ========================================================= */
  function LineReveal(root, opts) {
    if (!root) return null;
    opts = opts || {};
    var delay = opts.stagger == null ? 130 : opts.stagger;
    // 把 <span class="ln"> 逐行包裹
    var lines = root.querySelectorAll('.ln');
    if (!lines.length) {
      // 无标记时按 <br> 切分
      var html = root.innerHTML;
      root.innerHTML = html.split(/<br\s*\/?>/i).map(function (s) {
        return '<span class="ln"><span class="ln-i">' + s + '</span></span>';
      }).join('');
      lines = root.querySelectorAll('.ln');
    }
    lines.forEach(function (ln, i) {
      var inner = ln.querySelector('.ln-i') || ln;
      inner.style.transitionDelay = (i * delay) + 'ms';
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        });
      }, { threshold: 0.2 });
      io.observe(root);
    } else {
      root.classList.add('is-revealed');
    }
    return null;
  }

  /* =========================================================
     5. DoodleRing：荧光手绘圈注（SVG path 描边动画，循环）
     ========================================================= */
  function DoodleRing(el, opts) {
    if (!el) return null;
    opts = opts || {};
    var color = opts.color || '#B4FF00';
    var loop = opts.loop !== false;

    // 生成一条略不规则的手绘椭圆
    function handDrawnPath(cx, cy, rx, ry, seed) {
      var pts = [];
      var n = 13;
      for (var i = 0; i <= n; i++) {
        var a = (i / n) * Math.PI * 2 - 0.4;
        var jx = Math.sin(seed + i * 2.3) * rx * 0.045;
        var jy = Math.cos(seed * 1.7 + i * 1.9) * ry * 0.06;
        pts.push([cx + Math.cos(a) * (rx + jx), cy + Math.sin(a) * (ry + jy)]);
      }
      // 平滑曲线
      var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
      for (var k = 1; k < pts.length - 1; k++) {
        var p0 = pts[k], p1 = pts[k + 1];
        var mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
        d += ' Q' + p0[0].toFixed(1) + ',' + p0[1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1);
      }
      d += ' L' + pts[pts.length - 1][0].toFixed(1) + ',' + pts[pts.length - 1][1].toFixed(1);
      return d;
    }

    var svgNS = 'http://www.w3.org/2000/svg';
    var W = 0, H = 0;
    // 先插入一个空 svg 占位，才能量到——用 Range 量 inline 文本尺寸
    function measure() {
      var r = el.getBoundingClientRect();
      W = Math.max(20, r.width);
      H = Math.max(14, r.height);
    }
    measure();
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'doodle-svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');

    var path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', handDrawnPath(W / 2, H / 2, W * 0.5, H * 0.5, 1.3));
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', opts.width || 2.4);
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.appendChild(path);

    var path2 = document.createElementNS(svgNS, 'path');
    path2.setAttribute('d', handDrawnPath(W / 2 + 1.5, H / 2 - 1, W * 0.47, H * 0.47, 3.1));
    path2.setAttribute('fill', 'none');
    path2.setAttribute('stroke', color);
    path2.setAttribute('stroke-width', (opts.width || 2.4) * 0.7);
    path2.setAttribute('stroke-linecap', 'round');
    path2.setAttribute('opacity', '.55');
    svg.appendChild(path2);

    el.insertBefore(svg, el.firstChild);
    // 插入后重新量一次（inline 元素此时尺寸稳定）
    measure();
    var pad = 4;
    svg.setAttribute('viewBox', '0 0 ' + (W + pad * 2) + ' ' + (H + pad * 2));
    path.setAttribute('d', handDrawnPath(W / 2 + pad, H / 2 + pad, W * 0.5, H * 0.5, 1.3));
    path2.setAttribute('d', handDrawnPath(W / 2 + pad + 1.5, H / 2 + pad - 1, W * 0.47, H * 0.47, 3.1));

    // 描边动画
    [path, path2].forEach(function (p) {
      var len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
    });

    function play() {
      [path, path2].forEach(function (p, i) {
        var len = p.getTotalLength();
        p.style.transition = 'none';
        p.style.strokeDashoffset = len;
        void p.getBoundingClientRect();
        p.style.transition = 'stroke-dashoffset 1.1s ' + (i * 0.12) + 's cubic-bezier(.2,.8,.3,1)';
        p.style.strokeDashoffset = 0;
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          if (state.motion) play(); else {
            [path, path2].forEach(function (p) { p.style.strokeDashoffset = 0; });
          }
          if (!loop) io.unobserve(e.target);
        });
      }, { threshold: 0.35 });
      io.observe(el);
    } else {
      [path, path2].forEach(function (p) { p.style.strokeDashoffset = 0; });
    }

    // 循环重绘（参考稿圈注会反复描）
    if (loop && state.motion) {
      setInterval(function () {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) play();
      }, 4200);
    }

    return { play: play };
  }

  /* =========================================================
     7. Scramble：字符解码（乱码 → 目标文本）
     ========================================================= */
  var GLYPHS = '01<>/\\[]{}#*+=—▚▞▓░▒█ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function Scramble(el, opts) {
    if (!el) return null;
    // 含 <br> 的多行文本不拆，否则 textContent 回写会丢掉换行
    if (el.querySelector('br')) return null;
    opts = opts || {};
    var final = el.getAttribute('data-text') || el.textContent;
    el.setAttribute('data-text', final);
    var speed = opts.speed || 26;
    var running = false;

    function play() {
      if (running || !state.motion) return;
      running = true;
      el.classList.add('is-scramble');
      var chars = final.split('');
      var frame = 0;
      var steps = chars.map(function (c, i) { return Math.round(i * 1.6) + 4; });
      (function loop() {
        var out = '';
        var complete = true;
        for (var i = 0; i < chars.length; i++) {
          if (chars[i] === ' ' || chars[i] === '\n') { out += chars[i]; continue; }
          if (frame >= steps[i]) { out += chars[i]; }
          else { out += GLYPHS[(Math.random() * GLYPHS.length) | 0]; complete = false; }
        }
        el.textContent = out;
        frame++;
        if (!complete) setTimeout(loop, speed);
        else { el.textContent = final; el.classList.remove('is-scramble'); running = false; }
      })();
    }

    if ('IntersectionObserver' in global) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          if (state.motion) play(); else el.textContent = final;
          io.unobserve(e.target);
        });
      }, { threshold: .5 });
      io.observe(el);
    } else {
      play();
    }
    return { play: play };
  }

  /* =========================================================
     8. Counter：数字滚动（支持补零 / 紧凑 1.24M）
     ========================================================= */
  function fmt(n, el) {
    var pad = parseInt(el.getAttribute('data-pad') || '0', 10);
    if (el.getAttribute('data-format') === 'compact') {
      if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
      if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
      return String(n);
    }
    var s = String(n);
    while (pad && s.length < pad) s = '0' + s;
    return s;
  }
  function CountUp(el) {
    var to = parseFloat(el.getAttribute('data-count')) || 0;
    var dur = parseInt(el.getAttribute('data-dur') || '1400', 10);
    function run() {
      if (!state.motion) { el.textContent = fmt(to, el); return; }
      var t0 = performance.now();
      (function tick(now) {
        var p = Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(to * e), el);
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }
    if ('IntersectionObserver' in global) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          run(); io.unobserve(e.target);
        });
      }, { threshold: .6 });
      io.observe(el);
    } else run();
  }

  /* =========================================================
     9. CharSplit：按 <br> 分行、按字拆分，逐字入场
     ========================================================= */
  function CharSplit(root) {
    if (!root) return null;
    var nodes = [];
    function walk(node) {
      var out = '';
      Array.prototype.forEach.call(node.childNodes, function (c) {
        if (c.nodeType === 3) {
          c.textContent.split('').forEach(function (ch) {
            if (!ch.trim()) { out += ch; return; }
            nodes.push(ch);
            out += '<span class="ch" style="--i:' + (nodes.length - 1) + '">' + ch + '</span>';
          });
        } else if (c.nodeName === 'BR') {
          out += '<br>';
        } else {
          out += c.outerHTML || c.textContent;
        }
      });
      return out;
    }
    var inner = walk(root);
    // 按 <br> 切成行容器
    root.innerHTML = inner.split(/<br\s*\/?>/i).map(function (s) {
      return '<span class="ln">' + s + '</span>';
    }).join('');

    if ('IntersectionObserver' in global) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          if (!state.motion) {
            $$('.ch', root).forEach(function (c) { c.style.opacity = 1; c.style.transform = 'none'; });
          }
          root.classList.add('is-lit');
          io.unobserve(e.target);
        });
      }, { threshold: .35 });
      io.observe(root);
    } else root.classList.add('is-lit');
    return { root: root };
  }

  /* =========================================================
     10. Marquee：字幕带，滚动越快跑得越猛，方向跟随滚动
     ========================================================= */
  function Marquee(el, opts) {
    opts = opts || {};
    var track = $('.ticker-track', el);
    if (!track) return null;
    var base = opts.speed || 42;            // px/s
    var dir = el.getAttribute('data-dir') === 'rev' ? 1 : -1;
    var x = 0, half = 0, raf = 0, visible = true, last = performance.now();

    function measure() {
      var row = $('.ticker-row', track);
      half = row ? row.getBoundingClientRect().width + parseFloat(getComputedStyle(row).paddingRight || 0) : 0;
    }
    measure();
    global.addEventListener('resize', measure);

    // 关掉 CSS keyframes，改由 rAF 驱动
    track.style.animation = 'none';

    function frame(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (visible && state.motion) {
        var v = base + Math.min(560, Math.abs(state.scrollVel) * 0.85);
        var d = dt * dir * v;
        // 反向滚动时短暂回流
        if (state.scrollVel * dir > 260) d = -d * .4;
        x = (x + d) % (half || 1);
        if (x > 0) x -= half || 1;
        track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      }
      raf = requestAnimationFrame(frame);
    }
    if (state.motion) raf = requestAnimationFrame(frame);

    if ('IntersectionObserver' in global) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { visible = e.isIntersecting; });
      }, { threshold: 0 }).observe(el);
    }
    return {
      stop: function () { if (raf) cancelAnimationFrame(raf); },
      setMotion: function (on) {
        state.motion = on;
        if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
        if (!on && raf) { cancelAnimationFrame(raf); raf = 0; track.style.transform = ''; }
      }
    };
  }

  /* =========================================================
     11. ScrollFX：能量轨 / 顶部进度 / HUD 章节读数
     ========================================================= */
  function ScrollFX(opts) {
    opts = opts || {};
    var railFill = $('#railFill'), railTop = $('#railTopFill'), railCh = $('#railChapter');
    var hud = $('#hud'), hudPct = $('#hudPct'), hudCh = $('#hudCh'), nav = $('#nav');
    var sections = opts.sections || [];
    var last = -1, stuck = null, quiet = null;

    function apply(mm, rects) {
      var pv = mm.p.toFixed(4);
      if (railFill) railFill.parentNode.style.setProperty('--p', pv);
      if (railTop) railTop.parentNode.style.setProperty('--p', pv);
      if (nav) {
        nav.style.setProperty('--np', pv);
        var st = mm.y > 12;
        if (st !== stuck) { stuck = st; nav.classList.toggle('is-stuck', st); }
      }
      if (hudPct) {
        var txt = String(Math.round(mm.p * 100)).padStart(2, '0') + '%';
        if (hudPct.textContent !== txt) hudPct.textContent = txt;
      }
      // 触底时让 HUD 退开，别压住页脚版权行
      if (hud) {
        var q = mm.p > .985;
        if (q !== quiet) { quiet = q; hud.classList.toggle('is-quiet', q); }
      }

      // 当前章节（rects 由调度器统一读好，这里不再碰布局）
      if (!rects || !rects.length) return;
      var idx = 0;
      for (var i = 0; i < rects.length; i++) {
        if (rects[i].top <= mm.vh * .42) idx = i;
      }
      if (idx !== last) {
        last = idx;
        var num = String(idx + 1).padStart(2, '0');
        if (railCh) railCh.textContent = num + ' / ' + String(sections.length).padStart(2, '0');
        if (hudCh) hudCh.textContent = num;
        if (hud) {
          hud.classList.add('is-blink');
          setTimeout(function () { hud.classList.remove('is-blink'); }, 520);
        }
      }
    }

    var sub = onScroll(sections.length ? sections : null, apply);
    return { update: sub.update };
  }

  /* =========================================================
     12. Gauge：电量计（滚动即充能）
     ========================================================= */
  function Gauge(el) {
    if (!el) return null;
    var cellsHost = $('#gaugeCells', el), pct = $('#gaugePct', el), fill = $('#gaugeFill', el);
    var cells = [];
    if (cellsHost) {
      var h = '';
      for (var i = 0; i < 20; i++) h += '<i></i>';
      cellsHost.innerHTML = h;
      cells = $$('#gaugeCells i', el);
    }
    var lastLit = -1;

    function apply(mm) {
      var p = mm.p;
      var lit = Math.round(p * cells.length);
      if (lit === lastLit) return;
      lastLit = lit;
      for (var k = 0; k < cells.length; k++) {
        cells[k].classList.toggle('is-on', k < lit);
        cells[k].classList.toggle('is-top', k === lit - 1);
      }
      if (fill) fill.style.width = (p * 100).toFixed(1) + '%';
      if (pct) pct.textContent = String(Math.round(p * 100)).padStart(2, '0') + '%';
    }

    var sub = onScroll(null, apply);
    return { update: sub.update };
  }

  /* =========================================================
     13. PipeRunner：管线传送带 —— 填充随滚动，站点随能量包亮起
     ========================================================= */
  function PipeRunner(host, opts) {
    opts = opts || {};
    if (!host) return null;
    var fill = $('.pipe-fill', host), steps = $$('.pipe-step', host);
    var logHost = opts.log, stateEl = opts.state;
    var live = -1;

    function apply(mm, r) {
      if (!r) r = host.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (mm.vh * .85 - r.top) / (r.height + mm.vh * .5)));
      if (fill) fill.style.width = (p * 100).toFixed(1) + '%';
    }
    var sub = onScroll(host, apply);

    // 能量包经过站点：定时轮播 + 日志
    var msgs = opts.logs || [];
    function setLive(i) {
      if (i === live) return;
      live = i;
      steps.forEach(function (s, k) {
        s.classList.toggle('is-live', k === i);
        s.classList.toggle('done', k < i);
      });
      if (stateEl && msgs[i]) stateEl.textContent = 'STATION 0' + (i + 1);
      pushLog(i);
    }
    function pushLog(i) {
      if (!logHost || !msgs[i]) return;
      var line = document.createElement('div');
      line.className = 'lnrow';
      var t = new Date();
      var stamp = String(t.getHours()).padStart(2, '0') + ':' +
                  String(t.getMinutes()).padStart(2, '0') + ':' +
                  String(t.getSeconds()).padStart(2, '0');
      line.innerHTML = '<b>' + stamp + '</b> ' + msgs[i];
      line.setAttribute('data-i', i);
      logHost.appendChild(line);
      while (logHost.children.length > 5) logHost.removeChild(logHost.firstChild);
    }

    var timer = 0, vis = false, k = 0;
    function loop() {
      if (!state.motion || !vis) return;
      if (!steps.length) steps = $$('.pipe-step', host);
      setLive(k % steps.length);
      k++;
      timer = setTimeout(loop, 2100);
    }
    if ('IntersectionObserver' in global) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          vis = e.isIntersecting;
          if (vis && !timer && state.motion) loop();
          if (!vis && timer) { clearTimeout(timer); timer = 0; }
        });
      }, { threshold: 0 }).observe(host);
    } else loop();

    return { update: sub.update };
  }

  /* =========================================================
     14. Parallax：滚动视差（只用 transform）
     ========================================================= */
  function Parallax(el, amount) {
    if (!el) return null;
    var base = 0;   // 元素中心在文档坐标里的位置（不含自身位移），只在尺寸变化时量一次
    function measure() {
      var keep = el.style.transform;
      el.style.transform = '';
      var r = el.getBoundingClientRect();
      base = r.top + global.scrollY + r.height / 2;
      el.style.transform = keep;
    }
    function apply(mm) {
      if (!state.motion) { el.style.transform = ''; return; }
      var mid = base - mm.y - mm.vh / 2;
      if (mid > mm.vh * 1.8 || mid < -mm.vh * 1.8) return;
      el.style.transform = 'translate3d(0,' + (mid * amount).toFixed(2) + 'px,0)';
    }
    measure();
    var sub = onScroll(null, apply);
    global.addEventListener('resize', function () { measure(); sub.update(); });
    global.addEventListener('load', function () { measure(); sub.update(); });
    return { update: sub.update, measure: measure };
  }

  /* =========================================================
     15. Spotlight：光标跟随光斑（事件委托，一次监听搞定全部卡片）
     ========================================================= */
  function Spotlight(selector) {
    var sel = selector || '.work,.member,.cap,.fact,.branch';
    global.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest(sel);
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  }

  /* =========================================================
     16. Magnetic + Spark：按钮磁吸与点击火花
     ========================================================= */
  function Magnetic(sel, strength) {
    var max = strength || 7;
    $$(sel).forEach(function (btn) {
      if (btn.dataset.mag) return;
      btn.dataset.mag = '1';
      if (!state.motion) return;
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width * 2 - 1;
        var y = (e.clientY - r.top) / r.height * 2 - 1;
        btn.style.setProperty('--magx', (x * max).toFixed(1) + 'px');
        btn.style.setProperty('--magy', (y * max).toFixed(1) + 'px');
        btn.style.setProperty('--rx', ((x + 1) * 50).toFixed(1) + '%');
        btn.style.setProperty('--ry', ((y + 1) * 50).toFixed(1) + '%');
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.setProperty('--magx', '0px');
        btn.style.setProperty('--magy', '0px');
      });
      btn.addEventListener('click', function () {
        btn.classList.remove('is-spark');
        void btn.offsetWidth;
        btn.classList.add('is-spark');
      });
    });
  }

  /* =========================================================
     17. CursorRing：自定义环形光标（仅精确指针）
     ========================================================= */
  function CursorRing(el) {
    if (!el) return null;
    var fine = global.matchMedia('(hover:hover) and (pointer:fine)').matches;
    if (!fine || !state.motion) return null;
    document.documentElement.setAttribute('data-cursor', 'on');
    var tx = -100, ty = -100, x = -100, y = -100, raf = 0;
    global.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      x += (tx - x) * .22; y += (ty - y) * .22;
      // 位置写进 CSS 变量，缩放交给 .is-hot / .is-hold，避免互相覆盖
      el.style.setProperty('--cx', x.toFixed(1) + 'px');
      el.style.setProperty('--cy', y.toFixed(1) + 'px');
      raf = requestAnimationFrame(loop);
    })();
    global.addEventListener('pointerover', function (e) {
      var hot = e.target.closest && e.target.closest('a,button,.work,.filter,.member,input,textarea');
      el.classList.toggle('is-hot', !!hot);
    });
    global.addEventListener('pointerdown', function () { el.classList.add('is-hold'); });
    global.addEventListener('pointerup', function () { el.classList.remove('is-hold'); });
    return { stop: function () { if (raf) cancelAnimationFrame(raf); } };
  }

  /* =========================================================
     18. Tilt：鼠标/触摸微倾（给卡片）
     ========================================================= */
  function Tilt(el, max) {
    if (!el) return;
    max = max || 6;
    if (!state.motion) return;
    var raf = 0, tx = 0, ty = 0;
    function apply() {
      el.style.transform = 'perspective(900px) rotateX(' + (-ty * max).toFixed(2) + 'deg) rotateY(' + (tx * max).toFixed(2) + 'deg)';
      raf = 0;
    }
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width * 2 - 1;
      ty = (e.clientY - r.top) / r.height * 2 - 1;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    el.addEventListener('pointerleave', function () {
      el.style.transform = '';
    });
  }

  /* ---------------- 导出 ---------------- */
  global.PMAnim = {
    state: state,
    onScroll: onScroll,
    LiquidText: LiquidText,
    RayField: RayField,
    SwipeFill: SwipeFill,
    LineReveal: LineReveal,
    DoodleRing: DoodleRing,
    Scramble: Scramble,
    CountUp: CountUp,
    CharSplit: CharSplit,
    Marquee: Marquee,
    ScrollFX: ScrollFX,
    Gauge: Gauge,
    PipeRunner: PipeRunner,
    Parallax: Parallax,
    Spotlight: Spotlight,
    Magnetic: Magnetic,
    CursorRing: CursorRing,
    Tilt: Tilt
  };
})(window);
