/* =========================================================
   Pale Mist · 站内文档弹窗（隐私政策 / 用户协议 / 免责声明 /
   Cookie 政策 / 网站地图）
   - 全部在本页弹窗内展示，不跳转、不开新页面
   - 支持 URL hash：#privacy / #terms / #disclaimer / #cookies / #sitemap
   - Esc 关闭、点遮罩关闭、焦点回收
   ========================================================= */
(function () {
  'use strict';

  var UPDATED = '2026 年 11 月 16 日';
  var CONTACT_QQ = '1060858099';
  var CONTACT_GROUP = '<a href="https://qm.qq.com/q/8yJpo8ibrW" target="_blank" rel="noopener">𝓜𝓮𝓪𝓬𝓪𝓻𝓪𝓠𝓲𝓷𝓰 官方 QQ 群</a>';

  /* ---------------- 文档内容 ---------------- */
  var DOCS = {

    privacy: {
      kicker: 'PALE MIST · 隐私政策',
      title: '隐私政策',
      body: [
        ['h3', '我们如何看待你的数据'],
        ['p', 'Pale Mist（下称「我们」）是一支做安卓小工具的小队。我们把隐私看作默认设置：能不收集就不收集，能本地处理就本地处理，能少存就少存。这份政策说明我们在你访问本站、使用我们的 App、联系我们时，究竟会接触哪些信息，以及你拥有哪些权利。'],

        ['h3', '一、我们收集哪些信息'],
        ['table', [
          ['场景', '信息类型', '是否必填', '用途'],
          ['浏览本站', '匿名访问日志：IP 摘要、浏览器与设备类型、访问页面、时间、来源', '自动产生', '安全防护、故障排查、统计访问量'],
          ['使用 Cookie', '偏好设置（深色模式、动效开关）、会话标识', '可在浏览器关闭', '记住你的偏好，保证页面正常工作'],
          ['联系表单', '你自愿填写的称呼、联系方式（QQ / 邮箱 / 微信）、需求描述', '自愿填写', '回复你的咨询与合作请求'],
          ['加入 QQ 群', '跳转至腾讯 QQ 群页面', '自愿', '进群交流；该过程中的数据处理适用腾讯的隐私政策'],
          ['使用 App', '仅在设备本地产生的数据（如有）', '不离开设备', '实现功能，不上传服务器']
        ]],
        ['p', '我们<strong>不会</strong>主动收集：身份证号、银行卡号、精确地理位置、通讯录、短信内容、通话记录、麦克风或摄像头内容。'],

        ['h3', '二、我们如何使用的信息'],
        ['list', [
          '回复并处理你通过联系表单或 QQ 群提交的咨询、合作与入队请求；',
          '保障网站与 App 的正常运行、修复缺陷、抵御攻击与滥用；',
          '统计整体访问趋势（仅使用汇总数据，不用于个体画像）；',
          '履行法律法规要求的义务。'
        ]],
        ['p', '我们<strong>不会</strong>将你的信息出售、出租，也不会用于自动化决策或定向广告投放。'],

        ['h3', '三、Cookie 与本地存储'],
        ['p', '本站使用少量 Cookie 与浏览器本地存储（localStorage），仅用于：记住深色模式与动效偏好、记录 Cookie 同意状态、维持必要的安全会话。我们不使用跨站追踪 Cookie。你可以在浏览器设置中随时清除，清除后仅会丢失偏好设置，不影响正常浏览。详见 <a href="#cookies" data-doc="cookies">Cookie 政策</a>。'],

        ['h3', '四、第三方服务'],
        ['p', '为提供字体、统计与外链跳转，本站可能接入以下第三方。它们各自独立处理数据，适用各自的隐私政策：'],
        ['list', [
          '<strong>Google Fonts</strong>：加载网页字体，可能记录请求 IP；',
          '<strong>Google Analytics（如启用）</strong>：匿名访问统计，已开启 IP 匿名化；',
          '<strong>GitHub Pages / Netlify</strong>：站点托管与 CDN，记录基础访问日志；',
          '<strong>腾讯 QQ</strong>：点击「加入我们」或扫码进群时，将跳转至腾讯服务。'
        ]],

        ['h3', '五、信息共享与转让'],
        ['p', '除以下情形外，我们不向任何第三方提供你的个人信息：'],
        ['list', [
          '已获得你的明确同意；',
          '依法律法规、司法或行政机关的强制性要求；',
          '为保护本站、用户或公众的人身财产安全所必需；',
          '因合并、收购导致主体变更时，我们会要求承继方继续受本政策约束。'
        ]],

        ['h3', '六、存储与安全'],
        ['list', [
          '本站通过 HTTPS 全程加密传输；',
          '联系表单内容仅限小队成员因处理请求访问，处理完毕后按需删除；',
          '访问日志默认保留不超过 90 天，随后自动清理或匿名化；',
          '如发生数据安全事件，我们会在 72 小时内评估并通知受影响用户。'
        ]],

        ['h3', '七、你的权利'],
        ['p', '在适用法律允许的范围内，你可以随时要求：'],
        ['list', [
          '<strong>查阅</strong>我们持有的与你相关的信息；',
          '<strong>更正</strong>不准确的信息；',
          '<strong>删除</strong>已提供的信息（「被遗忘权」）；',
          '<strong>撤回同意</strong>，并拒绝非必要 Cookie；',
          '<strong>获取副本</strong>，以通用格式导出你的数据。'
        ]],
        ['p', '行使以上权利，请通过 QQ 群 ' + CONTACT_QQ + ' 联系我们，我们会在 15 个工作日内答复。'],

        ['h3', '八、未成年人保护'],
        ['p', '本站面向一般公众。若你是未满 14 周岁的未成年人，请在监护人陪同下阅读本政策并征得其同意后再使用本站或提交任何信息。若我们发现误收集了未成年人信息，将尽快删除。'],

        ['h3', '九、政策更新'],
        ['p', '当业务或法律环境变化时，我们可能更新本政策。重大变更将在本页显著位置提示，并更新页面顶部的日期。继续使用本站即视为接受更新后的政策。'],

        ['h3', '十、联系我们'],
        ['p', '对本政策有任何疑问、异议或投诉，欢迎加入 ' + CONTACT_GROUP + '（群号 ' + CONTACT_QQ + '）与我们沟通。']
      ]
    },

    terms: {
      kicker: 'PALE MIST · 用户协议',
      title: '用户协议',
      body: [
        ['p', '欢迎使用 Pale Mist（下称「本站」）。访问本站或使用本站提供的任何内容与服务，即表示你已阅读并同意本协议。若不同意，请停止使用。'],
        ['h3', '一、服务内容'],
        ['p', '本站用于展示团队作品、介绍能力与成员、提供联系与加入渠道。本站保留随时调整、暂停或终止部分功能的权利。'],
        ['h3', '二、使用规则'],
        ['list', [
          '你应遵守中华人民共和国法律法规，不得利用本站从事任何违法活动；',
          '不得对本站实施爬虫轰炸、漏洞扫描、拒绝服务攻击等干扰行为；',
          '不得未经授权复制、篡改、二次分发本站的源代码与原创作品；',
          '不得冒用他人身份或伪造内容与我们联系。'
        ]],
        ['h3', '三、知识产权'],
        ['p', '本站的页面设计、代码、文字、插画、音乐及其他原创内容，著作权归 Pale Mist 及相应创作者所有。未经书面许可，不得用于商业用途。由第三方工具生成的素材，其权利归属依相应平台条款。'],
        ['h3', '四、免责'],
        ['p', '本站内容以「现状」提供。我们会尽力保证准确与可用，但不对因网络中断、第三方服务故障或不可抗力造成的中断与损失承担责任。详见 <a href="#disclaimer" data-doc="disclaimer">免责声明</a>。'],
        ['h3', '五、协议变更'],
        ['p', '我们可能适时修订本协议，修订后在站内公布即生效。'],
        ['h3', '六、联系方式'],
        ['p', '相关事宜请通过 ' + CONTACT_GROUP + '（群号 ' + CONTACT_QQ + '）联系。']
      ]
    },

    disclaimer: {
      kicker: 'PALE MIST · 免责声明',
      title: '免责声明',
      body: [
        ['h3', '一、内容性质'],
        ['p', '本站所展示的项目数据、能力成熟度、作品数量等均为团队自评与展示用途，不构成对产品质量、性能或商业效果的承诺或保证。'],
        ['h3', '二、AI 生成内容'],
        ['p', '本站部分作品由 AI 辅助生成。AI 工具只作为辅助手段，最终输出经过人工筛选与精修。我们不保证 AI 生成内容在每个细节上完全准确，浏览者应自行判断。'],
        ['h3', '三、外部链接'],
        ['p', '本站包含指向第三方网站（如 GitHub、QQ 群、社交平台）的链接。这些网站的内容与隐私实践由各自运营者负责，我们不对其内容承担责任。'],
        ['h3', '四、下载与安装'],
        ['p', '若你下载并安装本站提供的 App，请仅从官方发布渠道获取。因使用第三方修改版或非官方版本产生的损失，本站不承担责任。'],
        ['h3', '五、责任限制'],
        ['p', '在法律允许的最大范围内，本站不对因使用或无法使用本站服务而产生的间接、附带或惩罚性损失承担责任。'],
        ['h3', '六、联系'],
        ['p', '如对本站内容有异议，请联系 ' + CONTACT_GROUP + '（群号 ' + CONTACT_QQ + '），我们会及时核实处理。']
      ]
    },

    cookies: {
      kicker: 'PALE MIST · COOKIE 政策',
      title: 'Cookie 政策',
      body: [
        ['p', 'Cookie 是网站存放在你浏览器中的小型文本文件。本政策说明本站使用哪些 Cookie、为什么使用，以及如何管理它们。'],
        ['h3', '一、我们使用的 Cookie'],
        ['table', [
          ['名称', '类型', '作用', '有效期'],
          ['pm-theme', '必要 / 偏好', '记住深色或浅色模式', '1 年'],
          ['pm-motion', '必要 / 偏好', '记住动效开关', '1 年'],
          ['pm-cookie-consent', '必要', '记录你对 Cookie 提示的选择', '6 个月'],
          ['_ga / _gid', '统计（如启用）', '匿名访问统计，IP 已匿名化', '2 年 / 24 小时']
        ]],
        ['h3', '二、类型说明'],
        ['list', [
          '<strong>必要 Cookie</strong>：保证页面正常显示与偏好记忆，禁用会影响体验；',
          '<strong>统计分析 Cookie</strong>：帮助我们了解哪些内容更受欢迎，仅使用汇总数据；',
          '<strong>营销 Cookie</strong>：本站<strong>不使用</strong>广告或跨站追踪 Cookie。'
        ]],
        ['h3', '三、如何管理'],
        ['p', '你可以在浏览器设置中查看、删除或阻止 Cookie；也可以在下方一键操作本站的偏好记录：'],
        ['actions', 'cookies'],
        ['p', '注意：清除必要 Cookie 后，深色模式与动效等偏好会恢复默认。'],
        ['h3', '四、第三方 Cookie'],
        ['p', '当页面加载 Google Fonts 或点击跳转至 QQ 时，相关第三方可能写入其 Cookie，适用其自身政策，本站无法控制。']
      ]
    },

    sitemap: {
      kicker: 'PALE MIST · 网站地图',
      title: '网站地图',
      body: [
        ['h3', '主要内容'],
        ['links', [
          ['#hero', '首屏'], ['#about', '关于我们'], ['#caps', '核心能力'],
          ['#crew', '核心成员'], ['#works', '作品光谱'], ['#pipeline', '生产管线'],
          ['#idea', '我们的理念'], ['#branches', '两条支线'], ['#finale', '同频 · 加入']
        ]],
        ['h3', '支线页面'],
        ['links', [
          ['works.html', '作品档案库'], ['services.html', '网页定制 · 服务与报价'], ['index.html', '返回主页']
        ]],
        ['h3', '法律与信息'],
        ['links', [
          ['#privacy', '隐私政策', 'privacy'], ['#terms', '用户协议', 'terms'],
          ['#disclaimer', '免责声明', 'disclaimer'], ['#cookies', 'Cookie 政策', 'cookies']
        ]],
        ['h3', '作品分类'],
        ['p', 'APP 开发 · AI 应用 · AI 绘画 · AI 视频 · AI 音乐，可在 <a href="#works">作品光谱</a> 中按色段筛选。'],
        ['h3', '对外渠道'],
        ['list', [
          '<a href="https://qm.qq.com/q/8yJpo8ibrW" target="_blank" rel="noopener">QQ 群（𝓜𝓮𝓪𝓬𝓪𝓻𝓪𝓠𝓲𝓷𝓰）</a> — 群号 ' + CONTACT_QQ,
          '<a href="https://github.com/palemist" target="_blank" rel="noopener">GitHub</a>',
          '<a href="https://twitter.com/palemist" target="_blank" rel="noopener">Twitter / X</a>'
        ]]
      ]
    }
  };

  /* ---------------- 渲染工具 ---------------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function renderBlock(b) {
    var type = b[0];
    var data = b[1];
    switch (type) {
      case 'h3': return el('h3', 'doc-h3', data);
      case 'p': return el('p', 'doc-p', data);
      case 'list': {
        var ul = el('ul', 'doc-ul');
        data.forEach(function (t) { ul.appendChild(el('li', null, t)); });
        return ul;
      }
      case 'table': {
        var wrap = el('div', 'doc-tablewrap');
        var tb = el('table', 'doc-table');
        data.forEach(function (row, i) {
          var tr = el('tr');
          row.forEach(function (cell) {
            tr.appendChild(el(i === 0 ? 'th' : 'td', null, cell));
          });
          tb.appendChild(tr);
        });
        wrap.appendChild(tb);
        return wrap;
      }
      case 'links': {
        var grid = el('div', 'doc-links');
        data.forEach(function (it) {
          var a = el('a', 'doc-chip', it[1]);
          a.href = it[0];
          if (it[2]) a.setAttribute('data-doc', it[2]);
          grid.appendChild(a);
        });
        return grid;
      }
      case 'actions': {
        var box = el('div', 'doc-actions');
        var ok = el('button', 'btn btn-primary', '接受全部 Cookie');
        var no = el('button', 'btn btn-ghost', '仅保留必要 Cookie');
        ok.type = no.type = 'button';
        ok.addEventListener('click', function () { setConsent('all'); ok.parentNode.querySelector('.doc-note').textContent = '已记录：接受全部 Cookie'; });
        no.addEventListener('click', function () { setConsent('necessary'); ok.parentNode.querySelector('.doc-note').textContent = '已记录：仅必要 Cookie'; });
        box.appendChild(ok); box.appendChild(no);
        var note = el('p', 'doc-note', '当前选择：' + (getConsentLabel()));
        box.appendChild(note);
        return box;
      }
      default: return null;
    }
  }

  function getConsentLabel() {
    try {
      var v = localStorage.getItem('pm-cookie-consent');
      return v === 'all' ? '接受全部' : v === 'necessary' ? '仅必要' : '尚未选择';
    } catch (e) { return '尚未选择'; }
  }
  function setConsent(v) {
    try { localStorage.setItem('pm-cookie-consent', v); } catch (e) {}
  }

  /* ---------------- 弹窗控制 ---------------- */
  var modal, bodyEl, titleEl, kickerEl, updatedEl, lastFocus;

  function openDoc(key, pushHash) {
    var doc = DOCS[key] || DOCS.privacy;
    if (!modal) return;

    titleEl.textContent = doc.title;
    kickerEl.textContent = doc.kicker;
    updatedEl.textContent = window.PMI18N
      ? PMI18N.pick('最后更新 · ' + UPDATED, 'Last updated · 2026-11-16')
      : '最后更新 · ' + UPDATED;
    bodyEl.innerHTML = '';

    doc.body.forEach(function (b) {
      var node = renderBlock(b);
      if (node) bodyEl.appendChild(node);
    });

    /* 标题 / kicker 走词表换英文（正文条款保持中文原文） */
    if (window.PMI18N) PMI18N.apply(modal);

    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.classList.add('doc-locked');
    bodyEl.scrollTop = 0;

    // 标签页高亮同步
    var tabs = document.querySelectorAll('#docTabs button');
    Array.prototype.forEach.call(tabs, function (t) {
      t.classList.toggle('is-active', t.getAttribute('data-doc') === key);
    });

    // 焦点管理
    if (!modal.classList.contains('is-focused')) {
      lastFocus = document.activeElement;
      modal.classList.add('is-focused');
    }
    var closeBtn = modal.querySelector('.doc-close');
    setTimeout(function () { if (closeBtn) closeBtn.focus({ preventScroll: true }); }, 60);

    if (pushHash) {
      try { history.replaceState(null, '', '#' + key); } catch (e) {}
    }
  }

  function closeDoc() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open', 'is-focused');
    document.body.classList.remove('doc-locked');
    setTimeout(function () { modal.hidden = true; }, 220);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ---------------- 绑定 ---------------- */
  function bind() {
    modal = document.getElementById('docModal');
    bodyEl = document.getElementById('docBody');
    titleEl = document.getElementById('docTitle');
    kickerEl = document.getElementById('docKicker');
    updatedEl = document.getElementById('docUpdated');
    if (!modal) return;

    // 所有 data-doc 元素（含弹窗内跳转）
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-doc]');
      if (trigger) {
        e.preventDefault();
        var k = trigger.getAttribute('data-doc');
        if (k && DOCS[k]) { openDoc(k, true); return; }
      }
      if (e.target.closest('[data-doc-close]')) closeDoc();
    });

    // 直达链接
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) closeDoc();
    });

    // URL hash 打开
    var h = (location.hash || '').replace('#', '');
    if (h && DOCS[h]) openDoc(h, false);

    // 底部浮动提示条（首次访问）
    showConsentBar();
  }

  /* ---------------- Cookie 提示条 ---------------- */
  function showConsentBar() {
    var seen = null;
    try { seen = localStorage.getItem('pm-cookie-consent'); } catch (e) {}
    if (seen) return;

    var I = window.PMI18N;
    var P = function (zh, en) { return I ? I.pick(zh, en) : zh; };
    var bar = el('div', 'consent-bar');
    bar.innerHTML =
      '<p>' + P('本站使用少量 Cookie 记录偏好的主题与动效，不使用广告追踪。详情见', 'This site uses a small cookie to remember your theme and motion settings — no ad tracking. See the') +
      ' <a href="#cookies" data-doc="cookies">' + P('Cookie 政策', 'Cookie Policy') + '</a>' + P('。', '.') + '</p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="btn btn-ghost" data-c="necessary">' + P('仅必要', 'Essential only') + '</button>' +
      '<button type="button" class="btn btn-primary" data-c="all">' + P('接受全部', 'Accept all') + '</button>' +
      '</div>';
    document.body.appendChild(bar);
    requestAnimationFrame(function () { bar.classList.add('is-on'); });

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]');
      if (!b) return;
      setConsent(b.getAttribute('data-c'));
      bar.classList.remove('is-on');
      setTimeout(function () { bar.remove(); }, 400);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
