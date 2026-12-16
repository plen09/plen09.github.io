/* ==========================================================================
   app.js — DSA-A Final Review Studio Core Application
   Zero external dependencies · 100% offline-ready
   ========================================================================== */

(function () {
  'use strict';

  var CONTENT = window.CONTENT || [];
  var SLIDES = window.SLIDES || {};
  var PRACTICE = window.PRACTICE_DATA || { practice46: [], overlap11: [], sprint7: [], traps: [] };
  var MASTER_CHEATS = window.MASTER_CHEATS || [];
  var EXAM_YEARS = window.EXAM_YEARS || {};

  // Order CONTENT: Final Core (ch8..12) first in metadata helpers, keep chapterById fast
  var CORE_IDS = ['ch8', 'ch9', 'ch10', 'ch11', 'ch12'];
  var MIDTERM_IDS = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7'];
  var CH_MAP = {};
  CONTENT.forEach(function (c) {
    if (!c.group) c.group = CORE_IDS.indexOf(c.id) !== -1 ? 'final' : 'practice';
    CH_MAP[c.id] = c;
  });

  var MASTER_KEY = 'dsa-final-mastery-v1';
  var PRAC_KEY = 'dsa-final-prac46-v1';
  var TRAP_KEY = 'dsa-final-traps-v1';
  var THEME_KEY = 'dsa-final-theme-v1';
  var DENSITY_KEY = 'dsa-final-density-v1';

  var els = {
    workspace: document.querySelector('.workspace'),
    sidebar: document.getElementById('sidebar'),
    backdrop: document.getElementById('drawerBackdrop'),
    menuBtn: document.getElementById('menuBtn'),
    nav: document.getElementById('chapterNav'),
    viewHost: document.getElementById('viewHost'),
    tocRail: document.getElementById('tocRail'),
    tocList: document.getElementById('tocList'),
    search: document.getElementById('search'),
    searchClear: document.getElementById('searchClear'),
    recallBtn: document.getElementById('recallBtn'),
    randomBtn: document.getElementById('randomBtn'),
    densityBtn: document.getElementById('densityBtn'),
    themeBtn: document.getElementById('themeBtn'),
    corePct: document.getElementById('corePct'),
    coreBar: document.getElementById('coreBar'),
    coreText: document.getElementById('coreText'),
    totalText: document.getElementById('totalText'),
    pracText: document.getElementById('pracText'),
    resetBtn: document.getElementById('resetBtn'),
    quizDialog: document.getElementById('quizDialog'),
    quizSource: document.getElementById('quizSource'),
    quizBody: document.getElementById('quizBody'),
    quizReveal: document.getElementById('quizReveal'),
    quizMaster: document.getElementById('quizMaster'),
    quizNext: document.getElementById('quizNext'),
    quizClose: document.getElementById('quizClose'),
    toast: document.getElementById('toast')
  };

  /* ---------- Storage Helpers ---------- */
  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var mastered = new Set(loadJSON(MASTER_KEY, []));
  var pracDone = new Set(loadJSON(PRAC_KEY, []));
  var trapRecord = loadJSON(TRAP_KEY, {}); // { id: 'ok' | 'wrong' }

  /* ---------- Utilities ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var _strip = document.createElement('div');
  function plain(html) { _strip.innerHTML = html || ''; return _strip.textContent || ''; }

  var toastTimer = null;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 1900);
  }

  /* ---------- Offline Rich Math Formatter ---------- */
  function convertTex(tex) {
    var s = tex.trim();
    // Fractions \frac{a}{b} (handles simple nested braces up to 2 levels)
    for (var pass = 0; pass < 3; pass++) {
      s = s.replace(/\\frac\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g,
        '<span class="m-frac"><span class="m-num">$1</span><span class="m-den">$2</span></span>');
      s = s.replace(/\\binom\{([^{}]*)\}\{([^{}]*)\}/g, 'C($1, $2)');
    }
    // Text / operator wrappers
    s = s.replace(/\\(?:text|textrm|operatorname|mathrm|mathbf|textit)\{([^{}]*)\}/g, '<span>$1</span>');
    s = s.replace(/\\mathbin\{\\&\}/g, ' &amp; ');
    s = s.replace(/\\mathbin\{([^{}]*)\}/g, ' $1 ');

    // Symbols
    var map = [
      [/\\lceil/g, '⌈'], [/\\rceil/g, '⌉'], [/\\lfloor/g, '⌊'], [/\\rfloor/g, '⌋'],
      [/\\left/g, ''], [/\\right/g, ''], [/\\;/g, ' '], [/\\,/g, ' '], [/\\quad/g, '  '],
      [/\\iff/g, ' ⇔ '], [/\\implies/g, ' ⇒ '], [/\\Rightarrow/g, ' ⇒ '], [/\\to\b/g, ' → '], [/\\rightarrow/g, ' → '],
      [/\\le\b/g, ' ≤ '], [/\\leq\b/g, ' ≤ '], [/\\ge\b/g, ' ≥ '], [/\\geq\b/g, ' ≥ '], [/\\ne\b/g, ' ≠ '], [/\\neq\b/g, ' ≠ '],
      [/\\approx/g, ' ≈ '], [/\\sim\b/g, ' ~ '], [/\\equiv/g, ' ≡ '],
      [/\\times/g, ' × '], [/\\cdot/g, ' · '], [/\\pm/g, ' ± '], [/\\mp/g, ' ∓ '],
      [/\\sum/g, '∑'], [/\\prod/g, '∏'], [/\\infty/g, '∞'], [/\\sqrt\{([^{}]*)\}/g, '√($1)'], [/\\sqrt\b/g, '√'],
      [/\\bmod\b/g, ' mod '], [/\\mid\b/g, ' | '], [/\\nmid\b/g, ' ∤ '],
      [/\\cap\b/g, ' ∩ '], [/\\cup\b/g, ' ∪ '], [/\\in\b/g, ' ∈ '], [/\\notin\b/g, ' ∉ '], [/\\emptyset/g, '∅'],
      [/\\dots|\\ldots|\\cdots/g, '…'],
      [/\\alpha/g, 'α'], [/\\beta/g, 'β'], [/\\gamma/g, 'γ'], [/\\delta/g, 'δ'], [/\\Delta/g, 'Δ'],
      [/\\Sigma/g, 'Σ'], [/\\Omega/g, 'Ω'], [/\\Theta/g, 'Θ'], [/\\lambda/g, 'λ'], [/\\pi/g, 'π'],
      [/\\mathbb\{([A-Z])\}/g, '$1'],
      [/\\log/g, 'log'], [/\\ln/g, 'ln'], [/\\max/g, 'max'], [/\\min/g, 'min'], [/\\gcd/g, 'gcd'],
      [/\\\{/g, '{'], [/\\\}/g, '}']
    ];
    map.forEach(function (pair) { s = s.replace(pair[0], pair[1]); });

    // Superscripts & subscripts
    s = s.replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>');
    s = s.replace(/\^([0-9a-zA-Z'+\-])/g, '<sup>$1</sup>');
    s = s.replace(/_([0-9a-zA-Z])/g, '<sub>$1</sub>');
    return s;
  }

  function renderRichHTML(rawHtml) {
    if (!rawHtml) return '';
    // If MathJax is available (or still loading online), preserve $...$ and $$...$$ for crisp MathJax 3 typesetting!
    // Only apply offline convertTex fallback if MathJax failed to load (truly offline).
    if (!window.__MATHJAX_FAILED) {
      // Polish legacy plain-text .formula blocks that don't have $...$ delimiters
      return rawHtml.replace(/class="formula">([^<$]+)</g, function (_, txt) {
        return 'class="formula">' + convertTex(txt) + '<';
      });
    }
    // Offline fallback: protect <pre> and <code>, then format TeX locally
    var saved = [];
    var protectedHtml = rawHtml.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, function (m) {
      saved.push(m);
      return '\u0000BLK' + (saved.length - 1) + '\u0000';
    });
    protectedHtml = protectedHtml.replace(/\$\$([\s\S]+?)\$\$/g, function (_, tex) {
      return '<span class="math-display">' + convertTex(tex) + '</span>';
    });
    protectedHtml = protectedHtml.replace(/\$([^$\n]+?)\$/g, function (_, tex) {
      return '<span class="math-inline">' + convertTex(tex) + '</span>';
    });
    protectedHtml = protectedHtml.replace(/class="formula">([^<]+)</g, function (_, txt) {
      return 'class="formula">' + convertTex(txt) + '<';
    });
    return protectedHtml.replace(/\u0000BLK(\d+)\u0000/g, function (_, i) { return saved[Number(i)]; });
  }

  var mjxChain = Promise.resolve();
  function typesetMath(targetEl) {
    if (!window.__MATHJAX_READY || !window.MathJax || !window.MathJax.typesetPromise) return;
    var el = targetEl || els.viewHost;
    if (!el) return;
    mjxChain = mjxChain.then(function () {
      try {
        if (window.MathJax.typesetClear) window.MathJax.typesetClear([el]);
        return window.MathJax.typesetPromise([el]);
      } catch (e) {}
    }).catch(function () {});
  }

  window.__ON_MATHJAX_READY = function () {
    typesetMath(els.viewHost);
    if (els.quizDialog && els.quizDialog.open) typesetMath(els.quizBody);
  };
  window.__ON_MATHJAX_FAILED = function () {
    render();
  };
  // Safety timeout: if MathJax hasn't loaded after 6s (e.g. firewalled offline), activate offline math fallback
  setTimeout(function () {
    if (!window.__MATHJAX_READY && !window.__MATHJAX_FAILED) {
      window.__MATHJAX_FAILED = true;
      render();
    }
  }, 6000);

  /* ---------- Single-Pass Syntax Highlighter & Copy Button ---------- */
  function highlightCode(text, lang) {
    var isPy = lang === 'python' || lang === 'py';
    var isCpp = lang === 'cpp' || lang === 'c++' || lang === 'c';
    if (!isPy && !isCpp) return esc(text);

    // Single-pass combined regex so injected <span class="..."> is NEVER re-matched!
    var re = isPy
      ? /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|class|return|if|elif|else|for|while|in|not|and|or|import|from|as|break|continue|pass|True|False|None|try|except|with|yield|lambda|global)\b|\b(\d+(?:\.\d+)?)\b/g
      : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(int|long|void|bool|char|double|float|auto|const|struct|class|return|if|else|for|while|break|continue|true|false|nullptr|new|delete|using|namespace|std|vector|string|pair|deque|queue|list|priority_queue|unordered_map|unordered_set|greater|swap|min|max|sort|stable_sort|explicit|typedef|size_t)\b|\b(\d+(?:\.\d+)?LL?)\b|\b(\d+(?:\.\d+)?)\b/g;

    var last = 0, out = '', m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) out += esc(text.slice(last, m.index));
      if (m[1] !== undefined) out += '<span class="hl-com">' + esc(m[1]) + '</span>';
      else if (m[2] !== undefined) out += '<span class="hl-str">' + esc(m[2]) + '</span>';
      else if (m[3] !== undefined) out += '<span class="hl-kw">' + esc(m[3]) + '</span>';
      else if (m[4] !== undefined || m[5] !== undefined) out += '<span class="hl-num">' + esc(m[4] || m[5]) + '</span>';
      last = m.index + m[0].length;
    }
    if (last < text.length) out += esc(text.slice(last));
    return out;
  }

  function enhanceCodeBlocks(root) {
    Array.prototype.forEach.call(root.querySelectorAll('pre'), function (pre) {
      if (pre.parentElement && pre.parentElement.classList.contains('code-wrap')) return;
      if (pre.closest('.source-page')) return; // keep slide dumps raw
      var codeEl = pre.querySelector('code');
      var rawText = (codeEl ? codeEl.textContent : pre.textContent) || '';
      var lang = pre.dataset.lang || '';
      if (!lang && codeEl) {
        var cm = (codeEl.className || '').match(/language-(\w+)/);
        if (cm) lang = cm[1];
      }
      if (!lang && /^\s*(import |def |from |for |while |int |void )/.test(rawText)) {
        lang = /\bdef |\bimport |range\(/.test(rawText) ? 'python' : 'cpp';
      }
      if (codeEl && (lang === 'python' || lang === 'cpp')) {
        codeEl.innerHTML = highlightCode(rawText, lang);
      }
      var wrap = document.createElement('div');
      wrap.className = 'code-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.textContent = '复制';
      btn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(rawText).then(function () { toast('已复制到剪贴板'); });
        } else {
          var ta = document.createElement('textarea');
          ta.value = rawText; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); toast('已复制到剪贴板'); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
      wrap.appendChild(btn);
    });
  }

  /* ---------- Indexing All Items ---------- */
  var ALL_ITEMS = [];
  var ITEM_BY_ID = {};
  CONTENT.forEach(function (ch) {
    (ch.knowledge || []).forEach(function (k) {
      var it = {
        type: 'knowledge', ch: ch, data: k, id: k.id,
        isCore: ch.group === 'final' || ch.id === 'exam',
        hay: (k.title + ' ' + (k.tags || []).join(' ') + ' ' + plain(k.body) + ' ' + (k.tip || '')).toLowerCase()
      };
      ALL_ITEMS.push(it); ITEM_BY_ID[it.id] = it;
    });
    (ch.questions || []).forEach(function (q) {
      var it = {
        type: 'question', ch: ch, data: q, id: q.id,
        isCore: ch.group === 'final' || ch.id === 'exam',
        hay: (q.title + ' ' + (q.tags || []).join(' ') + ' ' + (q.source || '') + ' ' + plain(q.statement) + ' ' + plain(q.answer) + ' ' + (q.note || '')).toLowerCase()
      };
      ALL_ITEMS.push(it); ITEM_BY_ID[it.id] = it;
    });
  });

  function slideCount(id) { return SLIDES[id] && SLIDES[id].pages ? SLIDES[id].pages.length : 0; }
  function chMasterStats(ch) {
    var total = (ch.knowledge || []).length + (ch.questions || []).length;
    var done = 0;
    (ch.knowledge || []).forEach(function (k) { if (mastered.has(k.id)) done++; });
    (ch.questions || []).forEach(function (q) { if (mastered.has(q.id)) done++; });
    return { done: done, total: total, pct: total ? Math.round(done * 100 / total) : 0 };
  }

  /* ---------- App State ---------- */
  var state = {
    route: 'dashboard', // dashboard | ch1..ch12 | exam | appendix | labs | traps | practice | master-cheats
    chView: 'all',      // all | knowledge | questions | cheats | source
    kind: 'all',
    diff: 'all',
    unmastered: false,
    expandAll: false,
    q: '',
    midtermOpen: false,
    // practice 46 filters
    pracFilter: 'all',  // all | must | todo
    pracDiff: 'all',
    // traps quiz state
    trapMode: 'drill',  // drill | list
    trapFilter: 'all',  // all | wrong
    trapIdx: 0,
    trapAnswered: null, // null | { pick, ok }
    trapStreak: 0,
    // master cheats filter
    mcCat: 'all'
  };

  /* ---------- Theme, Density & Recall Mode ---------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    saveJSON(THEME_KEY, t);
  }
  applyTheme(loadJSON(THEME_KEY, window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  els.themeBtn.addEventListener('click', function () {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  function applyDensity(d) {
    document.documentElement.dataset.density = d;
    saveJSON(DENSITY_KEY, d);
  }
  applyDensity(loadJSON(DENSITY_KEY, 'normal'));
  els.densityBtn.addEventListener('click', function () {
    var next = document.documentElement.dataset.density === 'compact' ? 'normal' : 'compact';
    applyDensity(next);
    toast(next === 'compact' ? '已切换：紧凑高密度视图' : '已切换：舒适阅读视图');
  });

  els.recallBtn.addEventListener('click', function () {
    var on = document.documentElement.classList.toggle('recall-mode');
    els.recallBtn.classList.toggle('is-on', on);
    toast(on ? '背诵遮罩已开启：悬停或点击模糊处揭示' : '已关闭背诵遮罩');
  });
  document.addEventListener('click', function (e) {
    if (!document.documentElement.classList.contains('recall-mode')) return;
    var t = e.target.closest('.tip, .card-body strong, .math-block, .formula');
    if (t) t.classList.toggle('is-revealed');
  });

  /* ---------- Mobile Sidebar Drawer ---------- */
  function closeDrawer() {
    els.sidebar.classList.remove('is-open');
    els.backdrop.hidden = true;
  }
  els.menuBtn.addEventListener('click', function () {
    var open = els.sidebar.classList.toggle('is-open');
    els.backdrop.hidden = !open;
  });
  els.backdrop.addEventListener('click', closeDrawer);

  /* ---------- Sidebar & Progress ---------- */
  function buildSidebar() {
    var html = '';
    // Group 1: Overview & Tools
    html += '<div class="nav-group">' +
      '<div class="nav-group-head">作战导航</div>' +
      navBtn('dashboard', '∑', '期末总览仪表盘', '全纲进度与入口', '') +
      navBtn('labs', '⚙', '互动算法实验室', '6 大手算可视化', '6') +
      navBtn('traps', '⚡', '笔试陷阱刷题', '36 道高频判断', PRACTICE.traps.length) +
      navBtn('master-cheats', '★', '终极速查与模板', '全对比表 + AC 模板', MASTER_CHEATS.length) +
      '</div>';

    // Group 2: Final Core Ch8-12
    html += '<div class="nav-group"><div class="nav-group-head">期末核心 · 第 8–12 章</div>';
    CORE_IDS.forEach(function (id) {
      var ch = CH_MAP[id]; if (!ch) return;
      var st = chMasterStats(ch);
      html += navBtn(ch.id, ch.num, ch.title, ch.subtitle, st.total, st.pct);
    });
    html += '</div>';

    // Group 3: Exam & Practice
    html += '<div class="nav-group"><div class="nav-group-head">机考真题与冲刺</div>';
    if (CH_MAP.exam) {
      var est = chMasterStats(CH_MAP.exam);
      html += navBtn('exam', 'E', '历年机考真题', '2020–2025 · 28 题全 AC', est.total, est.pct);
    }
    html += navBtn('practice', '46', '46 题专题训练单', '24 必刷 + 11 重合 + 7天', pracDone.size + '/46');
    if (CH_MAP.appendix) {
      var ast = chMasterStats(CH_MAP.appendix);
      html += navBtn('appendix', 'A', '冲刺附录与策略', 'hw8–12 核对 · 考场清单', ast.total, ast.pct);
    }
    html += '</div>';

    // Group 4: Midterm Ch1-7 (Collapsible)
    html += '<div class="nav-group">' +
      '<button type="button" class="nav-group-head" id="midtermToggle">期中基础 · 第 1–7 章 <span>' + (state.midtermOpen ? '收起 ▴' : '展开 ▾') + '</span></button>';
    if (state.midtermOpen) {
      MIDTERM_IDS.forEach(function (id) {
        var ch = CH_MAP[id]; if (!ch) return;
        var st = chMasterStats(ch);
        html += navBtn(ch.id, ch.num, ch.title, ch.subtitle, st.total, st.pct);
      });
    }
    html += '</div>';

    els.nav.innerHTML = html;
    syncActiveNav();
  }

  function navBtn(route, num, title, sub, badge, pct) {
    return '<button type="button" class="nav-item" data-route="' + esc(route) + '">' +
      '<span class="nav-num">' + esc(num) + '</span>' +
      '<span class="nav-label"><strong>' + esc(title) + '</strong><small>' + esc(sub) + '</small>' +
      (typeof pct === 'number' ? '<span class="nav-mini-bar"><span class="nav-mini-fill" style="width:' + pct + '%"></span></span>' : '') +
      '</span>' +
      (badge !== '' ? '<span class="nav-badge">' + esc(badge) + '</span>' : '') +
      '</button>';
  }

  function syncActiveNav() {
    Array.prototype.forEach.call(els.nav.querySelectorAll('.nav-item'), function (b) {
      b.classList.toggle('is-active', b.dataset.route === state.route);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.mode-pill'), function (p) {
      var r = p.dataset.route;
      var active = r === state.route || (r === 'ch8' && (CORE_IDS.indexOf(state.route) !== -1 || MIDTERM_IDS.indexOf(state.route) !== -1));
      p.classList.toggle('is-active', active);
    });
  }

  function updateProgress() {
    var coreItems = ALL_ITEMS.filter(function (i) { return i.isCore; });
    var coreDone = coreItems.filter(function (i) { return mastered.has(i.id); }).length;
    var allDone = ALL_ITEMS.filter(function (i) { return mastered.has(i.id); }).length;
    var pct = coreItems.length ? Math.round(coreDone * 100 / coreItems.length) : 0;
    els.corePct.textContent = pct + '%';
    els.coreBar.style.width = pct + '%';
    els.coreText.textContent = coreDone + ' / ' + coreItems.length;
    els.totalText.textContent = '全站 ' + allDone + ' / ' + ALL_ITEMS.length;
    els.pracText.textContent = '46题单 ' + pracDone.size + '/46';
    buildSidebar();
  }

  els.nav.addEventListener('click', function (e) {
    if (e.target.closest('#midtermToggle')) {
      state.midtermOpen = !state.midtermOpen;
      buildSidebar();
      return;
    }
    var btn = e.target.closest('.nav-item[data-route]');
    if (btn) {
      closeDrawer();
      navigate(btn.dataset.route);
    }
  });

  Array.prototype.forEach.call(document.querySelectorAll('.mode-pill'), function (p) {
    p.addEventListener('click', function () { navigate(p.dataset.route); });
  });
  document.getElementById('brandHome').addEventListener('click', function (e) {
    e.preventDefault(); navigate('dashboard');
  });

  els.resetBtn.addEventListener('click', function () {
    if (!confirm('确定要清空所有“已掌握”、46 题清单勾选与笔试刷题记录吗？')) return;
    mastered.clear(); pracDone.clear(); trapRecord = {};
    saveJSON(MASTER_KEY, []); saveJSON(PRAC_KEY, []); saveJSON(TRAP_KEY, {});
    updateProgress();
    render();
    toast('进度已重置');
  });

  /* ---------- Navigation & Routing ---------- */
  function navigate(route, opts) {
    opts = opts || {};
    state.route = route || 'dashboard';
    if (!opts.keepSearch && state.q) {
      state.q = ''; els.search.value = ''; els.searchClear.hidden = true;
    }
    if (MIDTERM_IDS.indexOf(state.route) !== -1) state.midtermOpen = true;
    state.chView = opts.chView || 'all';
    state.kind = 'all';
    state.diff = 'all';
    state.expandAll = false;
    try { history.replaceState(null, '', '#' + state.route); } catch (e) {}
    syncActiveNav();
    render();
    if (opts.scrollTo) {
      setTimeout(function () {
        var target = document.getElementById(opts.scrollTo);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var det = target.querySelector('details.answer');
          if (det) det.open = true;
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ---------- Search ---------- */
  var searchTimer = null;
  els.search.addEventListener('input', function () {
    var v = els.search.value;
    els.searchClear.hidden = !v;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.q = v.trim();
      render();
    }, 120);
  });
  els.searchClear.addEventListener('click', function () {
    els.search.value = ''; els.searchClear.hidden = true; state.q = '';
    render(); els.search.focus();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === '/' || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault(); els.search.focus();
    }
    if (e.key === 'Escape' && document.activeElement === els.search && els.search.value) {
      els.search.value = ''; els.searchClear.hidden = true; state.q = ''; render();
    }
  });

  /* ---------- TOC Helper ---------- */
  function setTOC(items) {
    if (!items || !items.length) {
      els.tocRail.hidden = true;
      els.workspace.classList.add('no-toc');
      return;
    }
    els.tocRail.hidden = false;
    els.workspace.classList.remove('no-toc');
    els.tocList.innerHTML = items.map(function (it) {
      if (it.sep) return '<div class="toc-sep">' + esc(it.sep) + '</div>';
      return '<a class="toc-link' + (it.q ? ' toc-q' : '') + '" href="#' + esc(it.id) + '" data-jump="' + esc(it.id) + '" title="' + esc(it.label) + '">' + esc(it.label) + '</a>';
    }).join('');
  }
  els.tocList.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-jump]');
    if (!a) return;
    e.preventDefault();
    var target = document.getElementById(a.dataset.jump);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ==========================================================================
     MAIN RENDER DISPATCHER
     ========================================================================== */
  function render() {
    if (state.q) {
      setTOC(null);
      renderSearchResults();
      typesetMath(els.viewHost);
      return;
    }
    if (state.route === 'dashboard') { setTOC(null); renderDashboard(); }
    else if (state.route === 'labs') { setTOC(null); window.DSA_LABS.render(els.viewHost); }
    else if (state.route === 'traps') { setTOC(null); renderTrapsArena(); }
    else if (state.route === 'practice') { setTOC(null); renderPractice46(); }
    else if (state.route === 'master-cheats') { renderMasterCheats(); }
    else if (CH_MAP[state.route]) { renderChapter(CH_MAP[state.route]); }
    else { setTOC(null); renderDashboard(); }
    typesetMath(els.viewHost);
  }

  /* ---------- VIEW 1: EXECUTIVE DASHBOARD ---------- */
  function renderDashboard() {
    var totalK = 0, totalQ = 0, totalP = 0;
    CONTENT.forEach(function (c) {
      totalK += (c.knowledge || []).length;
      totalQ += (c.questions || []).length;
      totalP += slideCount(c.id);
    });
    var trapDone = Object.keys(trapRecord).length;
    var trapOk = Object.keys(trapRecord).filter(function (k) { return trapRecord[k] === 'ok'; }).length;

    function tileHtml(id, isMid) {
      var c = CH_MAP[id]; if (!c) return '';
      var st = chMasterStats(c);
      return '<button type="button" class="ch-tile' + (isMid ? ' is-midterm' : '') + '" data-go="' + esc(c.id) + '">' +
        '<div class="ch-tile-top"><span class="ch-tile-num">CH ' + esc(c.num) + '</span><span class="ch-tile-pct">' + st.pct + '%</span></div>' +
        '<strong>' + esc(c.title) + '</strong>' +
        '<small>' + esc(c.subtitle || '') + '</small>' +
        '<div class="ch-tile-meta">' + (c.knowledge || []).length + ' 知识点 · ' + (c.questions || []).length + ' 题 · ' + slideCount(c.id) + ' 页课件</div>' +
        '<div class="nav-mini-bar"><div class="nav-mini-fill" style="width:' + st.pct + '%"></div></div>' +
        '</button>';
    }

    els.viewHost.innerHTML =
      '<section class="hero-banner">' +
      '<span class="eyebrow">PKU · 数据结构与算法 A · 期末复习工作台</span>' +
      '<h1>数据结构与算法 A · 全能作战室<small>Ch1–12 + hw8–hw12 + 28 真题 AC</small></h1>' +
      '<p class="hero-intro">全面整合第 1–12 章课件逐页原文、<code>hw8–hw12</code> 完整推导解答、2020–2025 六年期末机考全部 28 道题的经 <code>g++ -std=c++14</code> 编译验证的 <strong>C++14</strong> 标程、46 道专题题单、36 道笔试真伪陷阱以及 6 大交互式算法手算实验室。支持 MathJax 3 数学公式排版，进度自动保存在本地。</p>' +
      '<div class="stat-strip">' +
      '<div class="stat-tile"><strong>' + totalK + '</strong><span>精炼知识点 (Ch1–12)</span></div>' +
      '<div class="stat-tile"><strong>' + totalQ + '</strong><span>作业与真题精解</span></div>' +
      '<div class="stat-tile"><strong>28 / 30</strong><span>机考真题全 AC 代码</span></div>' +
      '<div class="stat-tile"><strong>' + pracDone.size + ' / 46</strong><span>专题训练题单进度</span></div>' +
      '<div class="stat-tile"><strong>' + trapOk + ' / ' + PRACTICE.traps.length + '</strong><span>笔试陷阱答对</span></div>' +
      '<div class="stat-tile"><strong>' + totalP + '</strong><span>可搜索课件页数</span></div>' +
      '</div>' +
      '</section>' +

      '<div class="quick-actions">' +
      '<button class="action-tile" type="button" data-go="labs"><span class="at-tag">VISUAL LABS · 6 合 1</span><strong>互动算法可视化实验室</strong><p>AVL 四种旋转、4 阶 B 树分裂/删除、散列 ASL、KMP 周期、置换选择 &amp; 最佳归并树、快排/堆排/基数逐趟演练。</p></button>' +
      '<button class="action-tile" type="button" data-go="traps"><span class="at-tag">WRITTEN EXAM · 36 题</span><strong>笔试高频陷阱刷题</strong><p>专治概念混淆与差 1 陷阱：稳定性、建堆 O(n)、败者树与 I/O、墓碑删除、B/B+ 树、红黑树、AVL 删除、Splay 均摊。</p></button>' +
      '<button class="action-tile" type="button" data-go="exam"><span class="at-tag">CODING EXAM · 2020–2025</span><strong>历年机考 28 题全 AC 代码</strong><p>按年份试卷或考点专题刷题，每题附完整思路推导、易错边界、OpenJudge 实测耗时内存与可一键复制的 AC 代码。</p></button>' +
      '<button class="action-tile" type="button" data-go="master-cheats"><span class="at-tag">MASTER CHEAT SHEETS</span><strong>终极速查墙 &amp; 考场模板</strong><p>十大内排序终极矩阵、十大树形结构对比、Ch8–12 全部必背公式，以及 KMP / Z / BIT / 并查集 / Dijkstra 考场模板。</p></button>' +
      '</div>' +

      '<div class="section-title"><h2>期末核心主战场（第 8–12 章）</h2><span>含 hw8–hw12 完整手算解答 · 笔试大题核心</span></div>' +
      '<div class="chapter-grid">' + CORE_IDS.map(function (id) { return tileHtml(id, false); }).join('') + '</div>' +

      '<div class="section-title"><h2>期中基础全覆盖（第 1–7 章）</h2><span>KMP · 栈与表达式 · 二叉树与哈夫曼 · 并查集与图论（机考高频）</span></div>' +
      '<div class="chapter-grid">' + MIDTERM_IDS.map(function (id) { return tileHtml(id, true); }).join('') + '</div>';

    els.viewHost.onclick = function (e) {
      var btn = e.target.closest('[data-go]');
      if (btn) navigate(btn.dataset.go);
    };
  }

  /* ---------- VIEW 2: CHAPTER & EXAM VIEW ---------- */
  function resolveHref(ch, href) {
    if (!href) return '';
    if (ch && ch.group === 'midterm' && href.indexOf('assets/') === 0) return '../midterm/' + href;
    return href;
  }

  function renderChapter(ch) {
    var kn = (ch.knowledge || []).length;
    var qn = (ch.questions || []).length;
    var cn = (ch.cheats || []).length;
    var pn = slideCount(ch.id);

    var linksHtml = '';
    if (ch.pdf) linksHtml += '<a href="' + esc(resolveHref(ch, ch.pdf)) + '" target="_blank" rel="noopener">📄 课件 PDF ↗</a>';
    (ch.links || []).forEach(function (l) {
      linksHtml += '<a href="' + esc(resolveHref(ch, l.href)) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';
    });
    if (ch.id === 'ch8') linksHtml += '<a href="#labs" data-go="labs">⚙ 去内排序实验室 →</a>';
    if (ch.id === 'ch9') linksHtml += '<a href="#labs" data-go="labs">⚙ 去外排序/最佳归并实验室 →</a>';
    if (ch.id === 'ch10') linksHtml += '<a href="#labs" data-go="labs">⚙ 去散列 ASL 计算器 →</a>';
    if (ch.id === 'ch11') linksHtml += '<a href="#labs" data-go="labs">⚙ 去 B 树分裂/删除模拟器 →</a>';
    if (ch.id === 'ch12') linksHtml += '<a href="#labs" data-go="labs">⚙ 去 AVL 旋转模拟器 →</a>';

    // Exam Year Matrix for #exam
    var yearMatrixHtml = '';
    if (ch.id === 'exam' && Object.keys(EXAM_YEARS).length) {
      var years = Object.keys(EXAM_YEARS).sort().reverse();
      yearMatrixHtml = '<div class="section-title"><h2>按年份试卷模式（点击直达题解与 AC 代码）</h2><span>2020–2025 · 6 年 30 题位全 AC</span></div>' +
        '<div class="year-grid">' + years.map(function (yr) {
          var slots = EXAM_YEARS[yr] || [];
          return '<div class="year-card"><div class="year-card-head"><strong>' + yr + ' 期末机考</strong><span class="muted">5 题</span></div>' +
            slots.map(function (s) {
              var dCls = 'diff-' + (s.diff || 'medium').toLowerCase();
              return '<button type="button" class="year-slot" data-jump-q="' + esc(s.qid) + '">' +
                '<span class="slot-code">' + esc(s.slot) + '</span>' +
                '<span class="meta-pill ' + dCls + '" style="padding:0 5px;font-size:10.5px">' + esc((s.diff || 'M')[0]) + '</span>' +
                '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(s.title) + '</span>' +
                '<span class="muted" style="font-size:11px">' + esc(s.time) + '</span>' +
                '</button>';
            }).join('') + '</div>';
        }).join('') + '</div>';
    }

    // Kinds chips
    var kinds = {};
    var kindOrder = [];
    (ch.questions || []).forEach(function (q) {
      var k = q.kind || '题目';
      if (!kinds[k]) { kinds[k] = 0; kindOrder.push(k); }
      kinds[k]++;
    });
    var kindChips = '';
    if (kindOrder.length > 1 && (state.chView === 'all' || state.chView === 'questions')) {
      kindChips = '<div class="chips">' +
        '<button class="chip' + (state.kind === 'all' ? ' is-active' : '') + '" data-kind="all">全部来源</button>' +
        kindOrder.map(function (k) {
          return '<button class="chip' + (state.kind === k ? ' is-active' : '') + '" data-kind="' + esc(k) + '">' + esc(k) + ' ' + kinds[k] + '</button>';
        }).join('') + '</div>';
    }
    var diffChips = '';
    if (ch.id === 'exam' && (state.chView === 'all' || state.chView === 'questions')) {
      diffChips = '<div class="chips">' + ['all', 'Easy', 'Medium', 'Tough'].map(function (d) {
        return '<button class="chip' + (state.diff === d ? ' is-active' : '') + '" data-diff="' + d + '">' + (d === 'all' ? '全部难度' : d) + '</button>';
      }).join('') + '</div>';
    }

    var badgeGrp = ch.group === 'midterm' ? '期中基础篇' : (ch.group === 'final' ? '期末核心篇' : '冲刺实战篇');

    var headerHtml =
      '<section class="hero-banner">' +
      '<span class="eyebrow">' + badgeGrp + ' · 第 ' + esc(ch.num) + ' 章</span>' +
      '<h1>' + esc(ch.title) + '<small>' + esc(ch.subtitle || '') + '</small></h1>' +
      '<p class="hero-intro">' + renderRichHTML(ch.intro || '') + '</p>' +
      (linksHtml ? '<div class="head-links">' + linksHtml + '</div>' : '') +
      '<div class="stat-strip">' +
      '<div class="stat-tile"><strong>' + kn + '</strong><span>知识点</span></div>' +
      '<div class="stat-tile"><strong>' + qn + '</strong><span>作业/真题</span></div>' +
      '<div class="stat-tile"><strong>' + cn + '</strong><span>速查表</span></div>' +
      '<div class="stat-tile"><strong>' + pn + '</strong><span>课件页数</span></div>' +
      '</div></section>' +
      yearMatrixHtml +
      '<div class="toolbar">' +
      '<div class="view-tabs">' +
      tabBtn('all', '全部 (' + (kn + qn) + ')') +
      tabBtn('knowledge', '知识点 (' + kn + ')') +
      tabBtn('questions', '题目 (' + qn + ')') +
      tabBtn('cheats', '速查 (' + cn + ')') +
      (pn ? tabBtn('source', '课件原文 (' + pn + '页)') : '') +
      '</div>' +
      '<div class="toolbar-right">' +
      kindChips + diffChips +
      '<label class="switch"><input id="unmasteredChk" type="checkbox"' + (state.unmastered ? ' checked' : '') + '><span>只看未掌握</span></label>' +
      ((state.chView === 'all' || state.chView === 'questions') && qn ? '<button id="expandAllBtn" class="btn btn-sm btn-ghost" type="button">' + (state.expandAll ? '收起全部解答' : '展开全部解答') + '</button>' : '') +
      '</div></div>';

    var bodyHtml = '';
    var tocItems = [];

    if (state.chView === 'source') {
      var pages = (SLIDES[ch.id] && SLIDES[ch.id].pages) || [];
      bodyHtml = '<div class="cards">' + pages.map(function (p) {
        var txt = (p.text || '').trim();
        return '<article class="source-page" id="slide-p' + p.p + '"><div class="sp-head"><strong>第 ' + p.p + ' 页</strong>' +
          (ch.pdf ? '<a href="' + esc(resolveHref(ch, ch.pdf)) + '#page=' + p.p + '" target="_blank" rel="noopener">打开 PDF P' + p.p + ' ↗</a>' : '') +
          '</div><pre>' + esc(txt || '（本页为图表/图片，请打开 PDF 查看）') + '</pre></article>';
      }).join('') + '</div>';
      setTOC(null);
    } else if (state.chView === 'cheats') {
      bodyHtml = '<div class="cards">' + (ch.cheats || []).map(function (c, i) {
        var cid = 'cheat-' + i;
        tocItems.push({ id: cid, label: c.title });
        return '<article class="card" id="' + cid + '"><div class="card-head"><div><div class="card-kicker"><span class="badge badge-cheat">速查</span></div><h3>' + esc(c.title) + '</h3></div></div>' +
          '<div class="card-body">' + renderRichHTML(c.html) + '</div></article>';
      }).join('') + '</div>';
      setTOC(tocItems);
    } else {
      var cards = [];
      if (state.chView === 'all' || state.chView === 'knowledge') {
        var ks = (ch.knowledge || []).filter(function (k) { return !state.unmastered || !mastered.has(k.id); });
        if (ks.length) tocItems.push({ sep: '知识点 (' + ks.length + ')' });
        ks.forEach(function (k) {
          tocItems.push({ id: 'card-' + k.id, label: k.title });
          cards.push(renderKnowledgeCard(ch, k));
        });
      }
      if (state.chView === 'all' || state.chView === 'questions') {
        var qs = (ch.questions || []).filter(function (q) {
          if (state.unmastered && mastered.has(q.id)) return false;
          if (state.kind !== 'all' && (q.kind || '题目') !== state.kind) return false;
          if (state.diff !== 'all' && q.diff !== state.diff) return false;
          return true;
        });
        if (qs.length) tocItems.push({ sep: '习题与真题 (' + qs.length + ')' });
        qs.forEach(function (q, idx) {
          tocItems.push({ id: 'card-' + q.id, label: 'Q' + (idx + 1) + ' ' + q.title, q: true });
          cards.push(renderQuestionCard(ch, q, idx));
        });
      }
      bodyHtml = cards.length
        ? '<div class="cards">' + cards.join('') + '</div>'
        : '<div class="empty"><strong>当前筛选下没有内容</strong><p class="muted">试试取消“只看未掌握”或切换其他来源筛选。</p></div>';
      setTOC(tocItems);
    }

    els.viewHost.innerHTML = headerHtml + bodyHtml;
    enhanceCodeBlocks(els.viewHost);
    typesetMath(els.viewHost);

    // Events
    els.viewHost.onclick = function (e) {
      var go = e.target.closest('[data-go]');
      if (go) { e.preventDefault(); navigate(go.dataset.go); return; }

      var jumpQ = e.target.closest('[data-jump-q]');
      if (jumpQ) {
        var qid = jumpQ.dataset.jumpQ;
        var el = document.getElementById('card-' + qid);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var d = el.querySelector('details.answer');
          if (d) d.open = true;
        }
        return;
      }

      var tab = e.target.closest('.tab[data-chview]');
      if (tab) { state.chView = tab.dataset.chview; state.kind = 'all'; state.diff = 'all'; renderChapter(ch); return; }

      var kc = e.target.closest('.chip[data-kind]');
      if (kc) { state.kind = kc.dataset.kind; renderChapter(ch); return; }

      var dc = e.target.closest('.chip[data-diff]');
      if (dc) { state.diff = dc.dataset.diff; renderChapter(ch); return; }

      if (e.target.closest('#expandAllBtn')) {
        state.expandAll = !state.expandAll;
        Array.prototype.forEach.call(els.viewHost.querySelectorAll('details.answer'), function (d) { d.open = state.expandAll; });
        e.target.closest('#expandAllBtn').textContent = state.expandAll ? '收起全部解答' : '展开全部解答';
        return;
      }
    };

    els.viewHost.onchange = function (e) {
      if (e.target.id === 'unmasteredChk') {
        state.unmastered = e.target.checked;
        renderChapter(ch);
      } else if (e.target.dataset.master) {
        toggleMaster(e.target.dataset.master, e.target.checked, e.target.closest('.card'));
      }
    };
  }

  function tabBtn(view, label) {
    return '<button type="button" class="tab' + (state.chView === view ? ' is-active' : '') + '" data-chview="' + view + '">' + esc(label) + '</button>';
  }

  function renderKnowledgeCard(ch, k) {
    var on = mastered.has(k.id);
    return '<article class="card' + (on ? ' is-mastered' : '') + '" id="card-' + esc(k.id) + '">' +
      '<div class="card-head"><div>' +
      '<div class="card-kicker"><span class="badge badge-k">知识点</span><span class="card-src">第 ' + esc(ch.num) + ' 章 · ' + esc(k.id) + '</span></div>' +
      '<h3>' + esc(k.title) + '</h3></div>' +
      masterToggle(k.id, on) + '</div>' +
      '<div class="card-body">' + renderRichHTML(k.body || '') +
      (k.tip ? '<div class="tip">' + renderRichHTML(k.tip) + '</div>' : '') +
      ((k.tags && k.tags.length) ? '<div class="tags">' + k.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      '</div></article>';
  }

  function renderQuestionCard(ch, q, idx) {
    var on = mastered.has(q.id);
    return '<article class="card' + (on ? ' is-mastered' : '') + '" id="card-' + esc(q.id) + '">' +
      '<div class="card-head"><div>' +
      '<div class="card-kicker"><span class="badge badge-q">' + esc(q.kind || '题目') + '</span>' +
      (q.source ? '<span class="card-src">' + esc(q.source) + '</span>' : '') +
      (q.star >= 3 ? '<span class="badge badge-star">高频重点</span>' : '') +
      '</div><h3><span class="q-index">Q' + (idx + 1) + '</span>' + esc(q.title) + '</h3></div>' +
      masterToggle(q.id, on) + '</div>' +
      '<div class="card-body">' +
      '<div class="q-statement">' + renderRichHTML(q.statement || '') + '</div>' +
      '<details class="answer"' + (state.expandAll ? ' open' : '') + '><summary>查看完整推导与参考解答</summary>' +
      '<div class="answer-inner">' + renderRichHTML(q.answer || '') +
      (q.note ? '<div class="tip">' + renderRichHTML(q.note) + '</div>' : '') +
      '</div></details>' +
      '</div></article>';
  }

  function masterToggle(id, on) {
    return '<label class="master-toggle" title="标记为已掌握"><input type="checkbox" data-master="' + esc(id) + '"' + (on ? ' checked' : '') + '><span class="dot"></span><span>已掌握</span></label>';
  }

  function toggleMaster(id, checked, cardEl) {
    if (checked) mastered.add(id); else mastered.delete(id);
    saveJSON(MASTER_KEY, Array.from(mastered));
    if (cardEl) cardEl.classList.toggle('is-mastered', checked);
    updateProgress();
  }

  /* ---------- VIEW 3: WRITTEN EXAM TRAPS QUIZ ARENA ---------- */
  function renderTrapsArena() {
    var all = PRACTICE.traps || [];
    var pool = state.trapFilter === 'wrong'
      ? all.filter(function (t) { return trapRecord[t.id] === 'wrong'; })
      : all;
    var okCnt = all.filter(function (t) { return trapRecord[t.id] === 'ok'; }).length;
    var wrongCnt = all.filter(function (t) { return trapRecord[t.id] === 'wrong'; }).length;

    var headHtml =
      '<section class="hero-banner">' +
      '<span class="eyebrow">Written Exam Traps · 概念辨析 &amp; 真伪判断</span>' +
      '<h1>笔试高频陷阱刷题场<small>36 道 PKU 数算 A 经典坑点</small></h1>' +
      '<p class="hero-intro">覆盖排序稳定性与下界、置换选择与败者树、二分/散列 ASL 与墓碑、B/B+ 树与红黑树、AVL 删除回溯、伸展树 zig-zig、Trie/Patricia、线段树/BIT 及图论与字符串必考陷阱。</p>' +
      '<div class="stat-strip">' +
      '<div class="stat-tile"><strong>' + okCnt + ' / ' + all.length + '</strong><span>已答对</span></div>' +
      '<div class="stat-tile"><strong>' + wrongCnt + '</strong><span>待攻克错题</span></div>' +
      '<div class="stat-tile"><strong>' + state.trapStreak + '</strong><span>当前连对</span></div>' +
      '</div></section>' +
      '<div class="toolbar">' +
      '<div class="view-tabs">' +
      '<button type="button" class="tab' + (state.trapMode === 'drill' ? ' is-active' : '') + '" data-tmode="drill">单题快刷模式</button>' +
      '<button type="button" class="tab' + (state.trapMode === 'list' ? ' is-active' : '') + '" data-tmode="list">全部 36 题速览</button>' +
      '</div>' +
      '<div class="toolbar-right">' +
      '<div class="chips">' +
      '<button type="button" class="chip' + (state.trapFilter === 'all' ? ' is-active' : '') + '" data-tfilter="all">全部 ' + all.length + '</button>' +
      '<button type="button" class="chip' + (state.trapFilter === 'wrong' ? ' is-active' : '') + '" data-tfilter="wrong">只看错题 ' + wrongCnt + '</button>' +
      '</div></div></div>';

    var bodyHtml = '';
    if (!pool.length) {
      bodyHtml = '<div class="empty"><strong>太棒了！当前没有未解决的错题</strong><p class="muted">切换回“全部”继续巩固吧。</p></div>';
    } else if (state.trapMode === 'list') {
      bodyHtml = '<div class="cards">' + pool.map(function (t, i) {
        var rec = trapRecord[t.id];
        return '<article class="card' + (rec === 'ok' ? ' is-mastered' : '') + '">' +
          '<div class="card-head"><div><div class="card-kicker">' +
          '<span class="badge badge-k">' + esc(t.ch) + '</span>' +
          '<span class="badge ' + (t.ans ? 'badge-cheat' : 'badge-star') + '">' + (t.ans ? '✓ 正确命题' : '✗ 经典陷阱') + '</span>' +
          (rec === 'wrong' ? '<span class="badge badge-star">曾答错</span>' : '') +
          '</div><h3>#' + (i + 1) + ' ' + renderRichHTML(t.q) + '</h3></div></div>' +
          '<div class="card-body"><div class="tip">' + renderRichHTML(t.exp) + '</div></div></article>';
      }).join('') + '</div>';
    } else {
      if (state.trapIdx >= pool.length) state.trapIdx = 0;
      var cur = pool[state.trapIdx];
      var fb = '';
      if (state.trapAnswered) {
        fb = '<div class="arena-feedback ' + (state.trapAnswered.ok ? 'is-right' : 'is-wrong') + '">' +
          '<strong>' + (state.trapAnswered.ok ? '✓ 回答正确！' : '✗ 踩坑了！') + '</strong> ' + renderRichHTML(cur.exp) + '</div>';
      }
      bodyHtml =
        '<div class="arena-shell">' +
        '<div class="arena-stats"><span class="badge badge-k">' + esc(cur.ch) + '</span><span>第 ' + (state.trapIdx + 1) + ' / ' + pool.length + ' 题</span></div>' +
        '<div class="arena-q">' + renderRichHTML(cur.q) + '</div>' +
        '<div class="arena-btns">' +
        '<button type="button" class="btn btn-emerald" data-pick="true">✓ 正确 (True)</button>' +
        '<button type="button" class="btn btn-primary" style="background:var(--rose);border-color:var(--rose)" data-pick="false">✗ 错误 (False)</button>' +
        '<button type="button" class="btn btn-ghost" id="trapNext">下一题 →</button>' +
        '</div>' + fb + '</div>';
    }

    els.viewHost.innerHTML = headHtml + bodyHtml;
    typesetMath(els.viewHost);
    els.viewHost.onclick = function (e) {
      var tm = e.target.closest('[data-tmode]');
      if (tm) { state.trapMode = tm.dataset.tmode; renderTrapsArena(); return; }
      var tf = e.target.closest('[data-tfilter]');
      if (tf) { state.trapFilter = tf.dataset.tfilter; state.trapIdx = 0; state.trapAnswered = null; renderTrapsArena(); return; }
      var pk = e.target.closest('[data-pick]');
      if (pk && pool.length) {
        var curQ = pool[state.trapIdx];
        var pick = pk.dataset.pick === 'true';
        var ok = pick === curQ.ans;
        state.trapAnswered = { pick: pick, ok: ok };
        state.trapStreak = ok ? state.trapStreak + 1 : 0;
        trapRecord[curQ.id] = ok ? 'ok' : 'wrong';
        saveJSON(TRAP_KEY, trapRecord);
        renderTrapsArena();
        return;
      }
      if (e.target.closest('#trapNext') && pool.length) {
        state.trapIdx = (state.trapIdx + 1) % pool.length;
        state.trapAnswered = null;
        renderTrapsArena();
      }
    };
  }

  /* ---------- VIEW 4: 46 PRACTICE LIST + OVERLAP + 7-DAY SPRINT ---------- */
  function renderPractice46() {
    var list = PRACTICE.practice46 || [];
    var filtered = list.filter(function (p) {
      if (state.pracFilter === 'must' && !p.must) return false;
      if (state.pracFilter === 'todo' && pracDone.has(p.num)) return false;
      if (state.pracDiff !== 'all' && p.diff !== state.pracDiff) return false;
      return true;
    });
    var mustDone = list.filter(function (p) { return p.must && pracDone.has(p.num); }).length;

    els.viewHost.innerHTML =
      '<section class="hero-banner">' +
      '<span class="eyebrow">DSA Exam Practice List · 2020–2025 对应训练</span>' +
      '<h1>46 道专题训练清单 &amp; 7 天冲刺路线<small>含 24 道 ★ 必刷题 + 11 道真题重合题</small></h1>' +
      '<p class="hero-intro">直接解析自 <code>DSA_exam_practice_list.pdf</code>，每题均带可点击的原题链接（AtCoder / Codeforces / 洛谷），勾选进度自动保存至本地。</p>' +
      '<div class="stat-strip">' +
      '<div class="stat-tile"><strong>' + pracDone.size + ' / 46</strong><span>总刷题进度</span></div>' +
      '<div class="stat-tile"><strong>' + mustDone + ' / 24</strong><span>★ 必刷题进度</span></div>' +
      '<div class="stat-tile"><strong>11</strong><span>真题重合闭卷题</span></div>' +
      '</div></section>' +

      '<div class="section-title"><h2>七天冲刺路线</h2><span>第 6 天按 120 分钟闭卷模拟 42 → 09 → 23 → 34 → 38</span></div>' +
      '<div class="chapter-grid" style="margin-bottom:20px">' +
      (PRACTICE.sprint7 || []).map(function (s) {
        return '<div class="ch-tile" style="cursor:default">' +
          '<div class="ch-tile-top"><span class="ch-tile-num">' + esc(s.day) + '</span>' +
          (s.ids.length ? '<span class="muted" style="font-family:var(--mono);font-size:11px">' + s.ids.join(', ') + '</span>' : '') + '</div>' +
          '<strong>' + esc(s.focus) + '</strong><small>' + esc(s.desc) + '</small></div>';
      }).join('') + '</div>' +

      '<div class="toolbar">' +
      '<div class="chips">' +
      '<button type="button" class="chip' + (state.pracFilter === 'all' ? ' is-active' : '') + '" data-pf="all">全部 46 题</button>' +
      '<button type="button" class="chip' + (state.pracFilter === 'must' ? ' is-active' : '') + '" data-pf="must">★ 只看必刷 24 题</button>' +
      '<button type="button" class="chip' + (state.pracFilter === 'todo' ? ' is-active' : '') + '" data-pf="todo">只看未完成</button>' +
      '</div>' +
      '<div class="chips">' + ['all', 'Easy', 'Medium', 'Tough'].map(function (d) {
        return '<button type="button" class="chip' + (state.pracDiff === d ? ' is-active' : '') + '" data-pd="' + d + '">' + (d === 'all' ? '全部难度' : d) + '</button>';
      }).join('') + '</div></div>' +

      '<div class="table-wrap" style="background:var(--surface)"><table><thead><tr>' +
      '<th>完成</th><th>题号</th><th>章节</th><th>题目（点击直达 OJ）</th><th>难度</th><th>训练目标</th>' +
      '</tr></thead><tbody>' +
      filtered.map(function (p) {
        var done = pracDone.has(p.num);
        return '<tr class="prac-row' + (done ? ' is-done' : '') + '">' +
          '<td><input type="checkbox" data-prac="' + esc(p.num) + '"' + (done ? ' checked' : '') + '></td>' +
          '<td style="font-family:var(--mono)">' + esc(p.num) + (p.must ? ' <span class="star-mark" title="必刷">★</span>' : '') + '</td>' +
          '<td class="muted" style="white-space:nowrap">' + esc(p.chapter) + '</td>' +
          '<td>' + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener"><strong>' + esc(p.title) + '</strong> ↗</a>' : esc(p.title)) + '</td>' +
          '<td><span class="meta-pill diff-' + p.diff.toLowerCase() + '">' + esc(p.diff) + '</span></td>' +
          '<td>' + esc(p.goal) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +

      '<div class="section-title"><h2>附录 A：与往年真题高度重合的 11 道公开题</h2><span>适合闭卷重做检验</span></div>' +
      '<div class="table-wrap" style="background:var(--surface)"><table><thead><tr>' +
      '<th>编号</th><th>公开题（点击直达）</th><th>难度</th><th>对应往年期末真题</th>' +
      '</tr></thead><tbody>' +
      (PRACTICE.overlap11 || []).map(function (o) {
        return '<tr><td style="font-family:var(--mono)">' + esc(o.num) + '</td>' +
          '<td><a href="' + esc(o.url) + '" target="_blank" rel="noopener"><strong>' + esc(o.title) + '</strong> ↗</a></td>' +
          '<td><span class="meta-pill diff-' + o.diff.toLowerCase() + '">' + esc(o.diff) + '</span></td>' +
          '<td>' + esc(o.exam_ref) + '</td></tr>';
      }).join('') + '</tbody></table></div>';

    els.viewHost.onclick = function (e) {
      var pf = e.target.closest('[data-pf]');
      if (pf) { state.pracFilter = pf.dataset.pf; renderPractice46(); return; }
      var pd = e.target.closest('[data-pd]');
      if (pd) { state.pracDiff = pd.dataset.pd; renderPractice46(); return; }
    };
    els.viewHost.onchange = function (e) {
      if (e.target.dataset.prac) {
        var num = e.target.dataset.prac;
        if (e.target.checked) pracDone.add(num); else pracDone.delete(num);
        saveJSON(PRAC_KEY, Array.from(pracDone));
        updateProgress();
        renderPractice46();
      }
    };
  }

  /* ---------- VIEW 5: MASTER CHEAT SHEETS ---------- */
  function renderMasterCheats() {
    var cats = ['all', '核心总表', '公式速记', '机考代码模板'];
    var shown = MASTER_CHEATS.filter(function (m) { return state.mcCat === 'all' || m.category === state.mcCat; });
    var toc = shown.map(function (m) { return { id: m.id, label: m.title }; });
    setTOC(toc);

    els.viewHost.innerHTML =
      '<section class="hero-banner">' +
      '<span class="eyebrow">Master Reference Wall · 考前一小时终极速查</span>' +
      '<h1>终极速查墙与黄金代码模板<small>支持浏览器打印为 PDF 速查纸</small></h1>' +
      '<p class="hero-intro">一页浓缩全学期所有排序/树结构横向对比矩阵、第 8–12 章全部手算公式，以及可直接上场默写的 <strong>C++14</strong> 高频算法模板。</p>' +
      '<div class="head-links"><button type="button" class="btn btn-primary btn-sm" id="printCheats">🖨 打印 / 导出 PDF</button></div>' +
      '</section>' +
      '<div class="toolbar"><div class="chips">' +
      cats.map(function (c) {
        return '<button type="button" class="chip' + (state.mcCat === c ? ' is-active' : '') + '" data-mccat="' + esc(c) + '">' + (c === 'all' ? '全部展示' : esc(c)) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="cards">' + shown.map(function (m) {
        return '<article class="card" id="' + esc(m.id) + '">' +
          '<div class="card-head"><div><div class="card-kicker"><span class="badge badge-cheat">' + esc(m.category) + '</span></div>' +
          '<h3>' + esc(m.title) + '</h3>' +
          (m.desc ? '<p class="muted" style="margin:4px 0 0;font-size:13px">' + renderRichHTML(m.desc) + '</p>' : '') +
          '</div></div><div class="card-body">' + renderRichHTML(m.html) + '</div></article>';
      }).join('') + '</div>';

    enhanceCodeBlocks(els.viewHost);
    typesetMath(els.viewHost);
    els.viewHost.onclick = function (e) {
      var c = e.target.closest('[data-mccat]');
      if (c) { state.mcCat = c.dataset.mccat; renderMasterCheats(); return; }
      if (e.target.closest('#printCheats')) window.print();
    };
  }

  /* ---------- VIEW 6: GLOBAL INSTANT SEARCH ---------- */
  function renderSearchResults() {
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    function match(text) {
      var low = (text || '').toLowerCase();
      return terms.every(function (t) { return low.indexOf(t) !== -1; });
    }
    var itemHits = ALL_ITEMS.filter(function (it) { return match(it.hay); });
    var trapHits = (PRACTICE.traps || []).filter(function (t) { return match(t.ch + ' ' + t.q + ' ' + t.exp); });
    var pracHits = (PRACTICE.practice46 || []).filter(function (p) { return match(p.num + ' ' + p.chapter + ' ' + p.title + ' ' + p.goal); });
    var slideHits = [];
    Object.keys(SLIDES).forEach(function (cid) {
      var deck = SLIDES[cid];
      if (!deck || !deck.pages) return;
      deck.pages.forEach(function (p) {
        if (slideHits.length < 24 && p.text && match(p.text)) {
          slideHits.push({ ch: CH_MAP[cid], p: p });
        }
      });
    });

    var total = itemHits.length + trapHits.length + pracHits.length + slideHits.length;
    var html =
      '<div class="result-meta"><span>全站搜索 “' + esc(state.q) + '” 共命中</span><strong>' + total + '</strong><span>条结果（知识点/题解 ' + itemHits.length + ' · 笔试陷阱 ' + trapHits.length + ' · 46题单 ' + pracHits.length + ' · 课件页 ' + slideHits.length + '）</span></div>';

    if (!total) {
      html += '<div class="empty"><strong>没有找到匹配的内容</strong><p class="muted">试试缩短关键词，例如 “AVL”、“败者树”、“KMP”、“双散列”、“树状数组”。</p></div>';
    } else {
      html += '<div class="cards">';
      itemHits.slice(0, 40).forEach(function (it, idx) {
        html += it.type === 'knowledge' ? renderKnowledgeCard(it.ch, it.data) : renderQuestionCard(it.ch, it.data, idx);
      });
      trapHits.slice(0, 12).forEach(function (t) {
        html += '<article class="card"><div class="card-head"><div><div class="card-kicker"><span class="badge badge-star">笔试陷阱</span><span class="card-src">' + esc(t.ch) + '</span></div>' +
          '<h3>' + renderRichHTML(t.q) + '</h3></div></div><div class="card-body"><div class="tip">' + renderRichHTML(t.exp) + '</div></div></article>';
      });
      if (pracHits.length) {
        html += '<article class="card"><div class="card-head"><h3>46 题训练清单命中 (' + pracHits.length + ')</h3></div><div class="card-body"><ul>' +
          pracHits.map(function (p) {
            return '<li><code>' + p.num + '</code> ' + (p.must ? '<span class="star-mark">★</span> ' : '') +
              '<a href="' + esc(p.url) + '" target="_blank" rel="noopener"><strong>' + esc(p.title) + '</strong> ↗</a> — ' + esc(p.goal) + '</li>';
          }).join('') + '</ul></div></article>';
      }
      slideHits.slice(0, 12).forEach(function (sh) {
        var ch = sh.ch || { num: '?', title: '课件', pdf: '' };
        html += '<article class="source-page"><div class="sp-head"><strong>第 ' + esc(ch.num) + ' 章 ' + esc(ch.title) + ' · P' + sh.p.p + '</strong>' +
          (ch.pdf ? '<a href="' + esc(resolveHref(ch, ch.pdf)) + '#page=' + sh.p.p + '" target="_blank" rel="noopener">打开 PDF ↗</a>' : '') +
          '</div><pre>' + esc(sh.p.text.slice(0, 600)) + (sh.p.text.length > 600 ? '\n…' : '') + '</pre></article>';
      });
      html += '</div>';
    }

    els.viewHost.innerHTML = html;
    enhanceCodeBlocks(els.viewHost);
    els.viewHost.onchange = function (e) {
      if (e.target.dataset.master) toggleMaster(e.target.dataset.master, e.target.checked, e.target.closest('.card'));
    };
  }

  /* ---------- Random Quiz Modal ---------- */
  var quizItem = null;
  function pickRandomQuestion() {
    var pool = ALL_ITEMS.filter(function (i) { return i.type === 'question' && i.isCore && !mastered.has(i.id); });
    if (!pool.length) pool = ALL_ITEMS.filter(function (i) { return i.type === 'question'; });
    if (!pool.length) return;
    quizItem = pool[Math.floor(Math.random() * pool.length)];
    var q = quizItem.data;
    els.quizSource.textContent = '第 ' + quizItem.ch.num + ' 章 ' + quizItem.ch.title + ' · ' + q.title;
    els.quizBody.innerHTML =
      '<div class="q-statement">' + renderRichHTML(q.statement || '') + '</div>' +
      '<div id="quizAnsBox" hidden style="margin-top:12px">' +
      '<div class="answer-inner" style="border:1px solid var(--line);border-radius:10px">' +
      renderRichHTML(q.answer || '') +
      (q.note ? '<div class="tip">' + renderRichHTML(q.note) + '</div>' : '') +
      '</div></div>';
    enhanceCodeBlocks(els.quizBody);
    typesetMath(els.quizBody);
    els.quizReveal.hidden = false;
    if (!els.quizDialog.open) els.quizDialog.showModal();
  }
  els.randomBtn.addEventListener('click', pickRandomQuestion);
  els.quizReveal.addEventListener('click', function () {
    var box = document.getElementById('quizAnsBox');
    if (box) box.hidden = false;
    els.quizReveal.hidden = true;
  });
  els.quizMaster.addEventListener('click', function () {
    if (!quizItem) return;
    mastered.add(quizItem.id);
    saveJSON(MASTER_KEY, Array.from(mastered));
    updateProgress();
    toast('已标记掌握：' + quizItem.data.title);
    pickRandomQuestion();
  });
  els.quizNext.addEventListener('click', pickRandomQuestion);
  els.quizClose.addEventListener('click', function () { els.quizDialog.close(); });

  /* ---------- Init ---------- */
  var initHash = (location.hash || '').replace('#', '');
  var validRoutes = ['dashboard', 'labs', 'traps', 'practice', 'master-cheats'].concat(Object.keys(CH_MAP));
  if (initHash && validRoutes.indexOf(initHash) !== -1) {
    state.route = initHash;
    if (MIDTERM_IDS.indexOf(state.route) !== -1) state.midtermOpen = true;
  }
  updateProgress();
  render();
})();
