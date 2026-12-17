/* =========================================================
   i18n.js —— 中 / EN 双语切换引擎
   ---------------------------------------------------------
   三种标注方式，任选其一（可混用）：

   A. 选择器规则（不动 HTML，推荐）
      PMI18N.rules({
        '.hero-lead':      { en: 'We are three people…' },
        '.sec-note':       { en: '…' },
        '.hero-actions a': { en: ['View works','Join us','Ideas'] }  // 数组=按顺序分配给命中的多个元素
      });
      字符串里含 HTML 标签（<br> <b> <em> …）时自动按 innerHTML 写入，否则按 textContent。
      只写 en，中文永远是原始内容（切回 zh 精确还原）。

   B. 词表（JS 动态渲染的内容）
      PMI18N.glossary({ '安卓工具 App': { en:'Android Utilities' } }, ['#capList h3','#capList p']);
      PMI18N.g('中文原文')：直接翻译任意字符串（日志行、toast 等）。

   C. 属性标注
      data-i18n="key"（文本） / data-i18n-html="key"（HTML）
      data-i18n-attr="aria-label:key"（属性）
      配 PMI18N.add({ key: { zh:'', en:'' } })

   其它：
   - PMI18N.pick(中文, English)：给 JS 里拼的数据用
   - PMI18N.apply(root)：动态渲染完内容后调用一次
   - 切语言派发 window 事件 pm:langchange（detail.lang）
   - 记忆在 localStorage 键 'pm-lang'，默认 zh
   - <html lang / data-lang> 同步更新，可用来换字体栈
   - 按钮：[data-lang-btn="zh|en"] 自动接管
   缺失的 key / 规则一律保持中文原文，不会清空内容。
   ========================================================= */
(function (global) {
  'use strict';

  var doc = global.document;
  var KEY = 'pm-lang';
  var LANGS = ['zh', 'en'];
  var ATTR = { zh: 'zh-CN', en: 'en' };
  var dict = {};
  var rules = [];
  var gloss = {};
  var glossScopes = [];
  var lang = 'zh';

  try {
    var saved = localStorage.getItem(KEY);
    if (saved && LANGS.indexOf(saved) >= 0) lang = saved;
  } catch (e) {}

  function hasHtml(s) { return /<[a-z/]/i.test(s); }

  function add(map) {
    if (!map) return;
    Object.keys(map).forEach(function (k) { dict[k] = map[k]; });
    if (api.ready) api.apply();
  }

  /* selector -> { en:… } 或 { en:[…] } */
  function rulesAdd(map) {
    if (!map) return;
    Object.keys(map).forEach(function (sel) {
      rules.push({ sel: sel, tr: map[sel] });
    });
    if (api.ready) api.apply();
  }

  /* 词表：中文原文 -> { en:… }，供 JS 动态渲染的内容用 */
  function glossaryAdd(map, scopes) {
    if (map) Object.keys(map).forEach(function (k) { gloss[k] = map[k]; });
    if (scopes) glossScopes = glossScopes.concat(scopes);
    if (api.ready) api.apply();
  }

  function g(str) {
    if (lang === 'zh' || str == null) return str;
    var row = gloss[String(str).trim()];
    if (!row) return str;
    return row[lang] != null && row[lang] !== '' ? row[lang] : str;
  }

  function t(key) {
    var row = dict[key];
    if (!row) return null;
    return row[lang] != null && row[lang] !== '' ? row[lang] : (row.zh != null ? row.zh : null);
  }

  function pick(zh, en) {
    if (lang === 'en') return en != null && en !== '' ? en : zh;
    return zh;
  }

  function base(el, isHtml) {
    if (el.dataset.i18nBase === undefined) {
      el.dataset.i18nBase = isHtml || hasHtml(el.innerHTML) ? el.innerHTML : el.textContent;
    }
    return el.dataset.i18nBase;
  }

  function write(el, val) {
    if (val == null) return;
    if (hasHtml(val)) el.innerHTML = val; else el.textContent = val;
  }

  function syncButtons() {
    Array.prototype.forEach.call(doc.querySelectorAll('[data-lang-btn]'), function (b) {
      var on = b.getAttribute('data-lang-btn') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var cyc = doc.getElementById('langBtn');
    if (cyc) cyc.textContent = lang === 'zh' ? '中' : 'EN';
  }

  function apply(root) {
    var scope = root || doc;

    /* A. 选择器规则 */
    if (lang !== 'zh') {
      rules.forEach(function (r) {
        var nodes;
        try { nodes = scope.querySelectorAll(r.sel); } catch (e) { return; }
        if (!nodes.length) return;
        var v = r.tr[lang];
        if (v == null) return;
        Array.prototype.forEach.call(nodes, function (el, i) {
          var one = Array.isArray(v) ? (v[i] != null ? v[i] : null) : (nodes.length === 1 || i === 0 ? v : null);
          if (one == null) return;
          base(el);
          write(el, one);
        });
      });

      /* B. 词表：命中的叶子元素整段文本精确匹配 */
      glossScopes.forEach(function (sel) {
        var nodes;
        try { nodes = scope.querySelectorAll(sel); } catch (e) { return; }
        Array.prototype.forEach.call(nodes, function (el) {
          if (el.children.length) return;
          var key = (el.textContent || '').trim();
          var row = gloss[key];
          if (!row) return;
          if (el.dataset.i18nGz === undefined) el.dataset.i18nGz = key;
          write(el, row[lang]);
        });
      });
    } else {
      /* 切回中文：还原所有被规则改过的节点 */
      Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-base]'), function (el) {
        write(el, el.dataset.i18nBase);
      });
      Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-gz]'), function (el) {
        write(el, el.dataset.i18nGz);
      });
    }

    /* B. 属性标注 */
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n],[data-i18n-html]'), function (el) {
      var isHtml = el.hasAttribute('data-i18n-html');
      if (el.dataset.i18nBase === undefined) {
        el.dataset.i18nBase = isHtml ? el.innerHTML : el.textContent;
      }
      var key = el.getAttribute(isHtml ? 'data-i18n-html' : 'data-i18n');
      var val = t(key);
      if (val == null) val = el.dataset.i18nBase;
      if (isHtml) el.innerHTML = val; else el.textContent = val;
    });

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-attr]'), function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var bits = pair.split(':');
        if (bits.length < 2) return;
        var v = t(bits[1].trim());
        if (v != null) el.setAttribute(bits[0].trim(), v);
      });
    });

    syncButtons();
  }

  function set(next) {
    if (LANGS.indexOf(next) < 0) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    doc.documentElement.setAttribute('lang', ATTR[lang]);
    doc.documentElement.setAttribute('data-lang', lang);
    apply();
    global.dispatchEvent(new CustomEvent('pm:langchange', { detail: { lang: lang } }));
  }

  function init() {
    doc.documentElement.setAttribute('lang', ATTR[lang]);
    doc.documentElement.setAttribute('data-lang', lang);
    Array.prototype.forEach.call(doc.querySelectorAll('[data-lang-btn]'), function (b) {
      b.addEventListener('click', function () { set(b.getAttribute('data-lang-btn')); });
    });
    var cyc = doc.getElementById('langBtn');
    if (cyc) {
      cyc.addEventListener('click', function () {
        set(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length]);
      });
    }
    api.ready = true;
    apply();
  }

  var api = {
    LANGS: LANGS,
    ready: false,
    add: add,
    rules: rulesAdd,
    glossary: glossaryAdd,
    g: g,
    t: t,
    pick: pick,
    set: set,
    apply: apply,
    init: init,
    get lang() { return lang; }
  };

  global.PMI18N = api;

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
