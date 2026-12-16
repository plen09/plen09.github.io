/* ==========================================================================
   app.js — Discrete Mathematics & Structures Review Studio
   Zero-dependency offline SPA + Built-in LaTeX-to-HTML Math Engine
   ========================================================================== */
(function () {
  'use strict';

  var CONTENT = window.CONTENT || [];
  var TRAPS = (window.DM_TRAPS && window.DM_TRAPS.traps) || [];
  var HW_INDEX = (window.DM_TRAPS && window.DM_TRAPS.hwGroups) || [];
  var MASTER_CHEATS = window.MASTER_CHEATS || [];

  var KEYS = {
    master: 'dm-final-mastery-v1',
    theme: 'dm-final-theme-v1',
    density: 'dm-final-density-v1',
    traps: 'dm-final-traps-v1',
    midOpen: 'dm-final-midopen-v1'
  };

  /* ========================================================================
     1. OFFLINE LATEX-TO-HTML MATH ENGINE
     ======================================================================== */

  var SYMBOLS = {
    // Greek lowercase
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ',
    lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', varpi: 'ϖ',
    rho: 'ρ', varrho: 'ϱ', sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ',
    phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
    // Greek uppercase
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π',
    Sigma: 'Σ', Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    // Logic & Proof
    forall: '∀', exists: '∃', nexists: '∄', neg: '¬', lnot: '¬',
    land: '∧', wedge: '∧', lor: '∨', vee: '∨',
    vdash: '⊢', nvdash: '⊬', models: '⊨', nvDash: '⊭', Vdash: '⊩', forces: '⊩',
    bot: '⊥', top: '⊤',
    // Arrows
    to: '→', rightarrow: '→', leftarrow: '←', gets: '←',
    leftrightarrow: '↔', Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    iff: '⇔', implies: '⇒', mapsto: '↦', longmapsto: '↦',
    longrightarrow: '→', longleftrightarrow: '↔', Longrightarrow: '⇒', Longleftrightarrow: '⇔',
    hookrightarrow: '↪', twoheadrightarrow: '↠', uparrow: '↑', downarrow: '↓',
    nearrow: '↗', searrow: '↘', curvearrowright: '↷',
    // Sets & Relations
    in: '∈', notin: '∉', ni: '∋', subseteq: '⊆', supseteq: '⊇',
    subset: '⊂', supset: '⊃', subsetneq: '⊊', supsetneq: '⊋',
    cup: '∪', cap: '∩', bigcup: '⋃', bigcap: '⋂', setminus: '∖',
    emptyset: '∅', varnothing: '∅',
    // Algebra & Comparisons
    equiv: '≡', cong: '≅', simeq: '≃', sim: '∼', approx: '≈', asymp: '≍', propto: '∝',
    le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠',
    ll: '≪', gg: '≫', prec: '≺', preceq: '≼', succ: '≻', succeq: '≽',
    mid: '∣', nmid: '∤', parallel: '∥', perp: '⊥',
    triangleleft: '◁', trianglelefteq: '⊴', unlhd: '⊴', normal: '⊴',
    triangleright: '▷', rtimes: '⋊', ltimes: '⋉',
    times: '×', oplus: '⊕', otimes: '⊗', circ: '∘', cdot: '·', ast: '∗', star: '⋆',
    pm: '±', mp: '∓', div: '÷',
    // Big ops & Dots
    sum: '∑', prod: '∏', int: '∫', bigoplus: '⨁', bigsqcup: '⨆', bigvee: '⋁', bigwedge: '⋀',
    cdots: '⋯', ldots: '…', dots: '…', vdots: '⋮', ddots: '⋱',
    // Delimiters & Misc
    langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉',
    infty: '∞', partial: '∂', nabla: '∇', aleph: 'ℵ', ell: 'ℓ', hbar: 'ℏ',
    degree: '°', prime: '′', backslash: '\\', blacksquare: '∎', qed: '∎',
    quad: '&ensp;', qquad: '&emsp;', ',': '&#8201;', ';': '&#8198;', '!': '', ' ': '&nbsp;',
    '{': '{', '}': '}', '|': '‖', '%': '%', '_': '_', '#': '#', '&': '&amp;'
  };

  var OPERATORS = {
    Pr: 'Pr', Var: 'Var', Cov: 'Cov', gcd: 'gcd', lcm: 'lcm',
    ker: 'ker', im: 'im', ord: 'ord', deg: 'deg', ln: 'ln', log: 'log', exp: 'exp',
    sin: 'sin', cos: 'cos', tan: 'tan', min: 'min', max: 'max', inf: 'inf', sup: 'sup',
    lim: 'lim', limsup: 'lim sup', liminf: 'lim inf', arg: 'arg', argmin: 'arg min', argmax: 'arg max',
    det: 'det', dim: 'dim', rank: 'rank', tr: 'tr', sgn: 'sgn',
    Aut: 'Aut', Inn: 'Inn', Sym: 'Sym', Fix: 'Fix', supp: 'supp', Span: 'span',
    Frac: 'Frac', char: 'char', ch: 'char', mod: 'mod', bmod: 'mod',
    Bern: 'Bern', Bin: 'Bin', Binomial: 'Binomial', Poisson: 'Poisson', Geom: 'Geom',
    Unif: 'Unif', TV: 'TV', KL: 'KL', Inf: 'Inf', Influence: 'Inf', Stab: 'Stab',
    Poly: 'poly', poly: 'poly', wt: 'wt', dist: 'dist', diam: 'diam',
    FV: 'FV', RAA: 'RAA', ID: 'ID', T: 'T'
  };

  var BB_MAP = {
    N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', C: 'ℂ', F: '𝔽', E: '𝔼', P: 'ℙ', H: 'ℍ', '1': '𝟙'
  };

  function readGroup(str, pos) {
    while (pos < str.length && str[pos] === ' ') pos++;
    if (pos >= str.length) return { content: '', next: pos };
    if (str[pos] === '{') {
      var depth = 0, start = pos + 1;
      for (var i = pos; i < str.length; i++) {
        if (str[i] === '\\') { i++; continue; }
        if (str[i] === '{') depth++;
        else if (str[i] === '}') {
          depth--;
          if (depth === 0) return { content: str.slice(start, i), next: i + 1 };
        }
      }
      return { content: str.slice(start), next: str.length };
    }
    if (str[pos] === '\\') {
      var m = str.slice(pos).match(/^\\([a-zA-Z]+|.)/);
      if (m) return { content: m[0], next: pos + m[0].length };
    }
    return { content: str[pos], next: pos + 1 };
  }

  function texToHtml(tex) {
    if (!tex) return '';
    // Handle \begin{cases}...\end{cases} and matrices first
    tex = tex.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, function (_, body) {
      var rows = body.trim().split(/\\\\/).map(function (r) {
        var parts = r.split('&');
        var left = texToHtml(parts[0] || '');
        var right = parts[1] ? texToHtml(parts[1]) : '';
        return '<span>' + left + '</span><span>' + right + '</span>';
      }).join('');
      return '@@RAW_OPEN@@<span class="m-cases"><span class="m-cases-brace">{</span><span class="m-cases-rows" style="grid-template-columns:auto auto">' + rows + '</span></span>@@RAW_CLOSE@@';
    });

    tex = tex.replace(/\\begin\{[pb]matrix\}([\s\S]*?)\\end\{[pb]matrix\}/g, function (_, body) {
      var rows = body.trim().split(/\\\\/).map(function (r) {
        return '<tr>' + r.split('&').map(function (c) { return '<td>' + texToHtml(c.trim()) + '</td>'; }).join('') + '</tr>';
      }).join('');
      return '@@RAW_OPEN@@<span class="m-matrix"><table>' + rows + '</table></span>@@RAW_CLOSE@@';
    });

    var out = '';
    var i = 0;
    while (i < tex.length) {
      if (tex.slice(i, i + 12) === '@@RAW_OPEN@@') {
        var endRaw = tex.indexOf('@@RAW_CLOSE@@', i + 12);
        if (endRaw !== -1) {
          out += tex.slice(i + 12, endRaw);
          i = endRaw + 13;
          continue;
        }
      }

      var ch = tex[i];
      if (ch === '\\') {
        var rest = tex.slice(i + 1);
        var cmdMatch = rest.match(/^([a-zA-Z]+|[^a-zA-Z\s]|\s)/);
        if (!cmdMatch) { i++; continue; }
        var cmd = cmdMatch[1];
        i += 1 + cmd.length;

        if (cmd === 'left' || cmd === 'right' || cmd === 'big' || cmd === 'Big' || cmd === 'bigl' || cmd === 'bigr' || cmd === 'Bigl' || cmd === 'Bigr' || cmd === 'displaystyle' || cmd === 'textstyle') {
          if (tex[i] === '.') i++;
          continue;
        }
        if (cmd === 'not') {
          var nextCmd = tex.slice(i).match(/^\s*\\([a-zA-Z]+)/);
          if (nextCmd) {
            i += nextCmd[0].length;
            var nc = nextCmd[1];
            if (nc === 'equiv') { out += '≢'; continue; }
            if (nc === 'in') { out += '∉'; continue; }
            if (nc === 'models') { out += '⊭'; continue; }
            if (nc === 'vdash') { out += '⊬'; continue; }
            if (nc === 'mid') { out += '∤'; continue; }
            if (nc === 'sim') { out += '≁'; continue; }
            if (nc === 'cong') { out += '≇'; continue; }
            if (nc === 'le' || nc === 'leq') { out += '≰'; continue; }
            if (nc === 'ge' || nc === 'geq') { out += '≱'; continue; }
            if (nc === 'subseteq') { out += '⊈'; continue; }
            out += '¬' + (SYMBOLS[nc] || nc);
            continue;
          }
          if (tex[i] === '=') { i++; out += '≠'; continue; }
          out += '¬';
          continue;
        }
        if (cmd === 'frac' || cmd === 'tfrac' || cmd === 'dfrac') {
          var num = readGroup(tex, i);
          var den = readGroup(tex, num.next);
          i = den.next;
          out += '<span class="m-frac"><span class="m-num">' + texToHtml(num.content) + '</span><span class="m-den">' + texToHtml(den.content) + '</span></span>';
          continue;
        }
        if (cmd === 'binom' || cmd === 'tbinom' || cmd === 'dbinom') {
          var top = readGroup(tex, i);
          var bot = readGroup(tex, top.next);
          i = bot.next;
          out += '<span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-col"><span>' + texToHtml(top.content) + '</span><span>' + texToHtml(bot.content) + '</span></span><span class="m-binom-paren">)</span></span>';
          continue;
        }
        if (cmd === 'sqrt') {
          var rootIdx = '';
          if (tex[i] === '[') {
            var rb = tex.indexOf(']', i);
            if (rb !== -1) { rootIdx = '<sup>' + texToHtml(tex.slice(i + 1, rb)) + '</sup>'; i = rb + 1; }
          }
          var sg = readGroup(tex, i);
          i = sg.next;
          out += '<span class="m-sqrt">' + rootIdx + '√<span class="m-sqrt-body">' + texToHtml(sg.content) + '</span></span>';
          continue;
        }
        if (cmd === 'text' || cmd === 'mathrm' || cmd === 'operatorname' || cmd === 'rm' || cmd === 'mbox') {
          var tg = readGroup(tex, i);
          i = tg.next;
          out += '<span class="m-op">' + escHtml(tg.content) + '</span>';
          continue;
        }
        if (cmd === 'mathbf' || cmd === 'boldsymbol' || cmd === 'bm') {
          var bg = readGroup(tex, i);
          i = bg.next;
          out += '<strong>' + texToHtml(bg.content) + '</strong>';
          continue;
        }
        if (cmd === 'mathbb') {
          var bbg = readGroup(tex, i);
          i = bbg.next;
          var mapped = bbg.content.split('').map(function (c) { return BB_MAP[c] || c; }).join('');
          out += '<span class="m-bb">' + mapped + '</span>';
          continue;
        }
        if (cmd === 'mathcal') {
          var cg = readGroup(tex, i);
          i = cg.next;
          out += '<span class="m-cal">' + escHtml(cg.content) + '</span>';
          continue;
        }
        if (cmd === 'overline' || cmd === 'bar') {
          var og = readGroup(tex, i);
          i = og.next;
          out += '<span class="m-bar">' + texToHtml(og.content) + '</span>';
          continue;
        }
        if (cmd === 'widehat' || cmd === 'hat') {
          var hg = readGroup(tex, i);
          i = hg.next;
          out += '<span class="m-hat">' + texToHtml(hg.content) + '</span>';
          continue;
        }
        if (cmd === 'widetilde' || cmd === 'tilde') {
          var tig = readGroup(tex, i);
          i = tig.next;
          out += '<span class="m-tilde">' + texToHtml(tig.content) + '</span>';
          continue;
        }
        if (cmd === 'pmod') {
          var pg = readGroup(tex, i);
          i = pg.next;
          out += '&nbsp;(mod ' + texToHtml(pg.content) + ')';
          continue;
        }
        if (cmd === 'xrightarrow') {
          var xrg = readGroup(tex, i);
          i = xrg.next;
          out += '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;margin:0 3px"><span style="font-size:.66em">' + texToHtml(xrg.content) + '</span><span>⟶</span></span>';
          continue;
        }
        if (cmd === 'overset' || cmd === 'stackrel') {
          var ov1 = readGroup(tex, i);
          var ov2 = readGroup(tex, ov1.next);
          i = ov2.next;
          out += '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1"><span style="font-size:.65em">' + texToHtml(ov1.content) + '</span><span>' + texToHtml(ov2.content) + '</span></span>';
          continue;
        }
        if (cmd === 'underbrace') {
          var ug = readGroup(tex, i);
          i = ug.next;
          out += texToHtml(ug.content);
          continue;
        }
        if (SYMBOLS.hasOwnProperty(cmd)) {
          out += SYMBOLS[cmd];
          continue;
        }
        if (OPERATORS.hasOwnProperty(cmd)) {
          out += '<span class="m-op">' + OPERATORS[cmd] + '</span>';
          continue;
        }
        // Fallback: render command text cleanly without raw backslash
        out += '<span class="m-op">' + escHtml(cmd) + '</span>';
        continue;
      }

      if (ch === '^' || ch === '_') {
        var g = readGroup(tex, i + 1);
        i = g.next;
        var tag = ch === '^' ? 'sup' : 'sub';
        out += '<' + tag + '>' + texToHtml(g.content) + '</' + tag + '>';
        continue;
      }

      if (ch === '{' || ch === '}') { i++; continue; }
      if (ch === '~') { out += '&nbsp;'; i++; continue; }
      if (ch === '<') { out += '&lt;'; i++; continue; }
      if (ch === '>') { out += '&gt;'; i++; continue; }
      if (ch === '&') {
        if (tex.slice(i, i + 4) === '&lt;') { out += '&lt;'; i += 4; continue; }
        if (tex.slice(i, i + 4) === '&gt;') { out += '&gt;'; i += 4; continue; }
        if (tex.slice(i, i + 5) === '&amp;') { out += '&amp;'; i += 5; continue; }
        out += '&amp;'; i++; continue;
      }
      if (ch === '-') { out += '−'; i++; continue; }

      if (/[a-zA-Z]/.test(ch)) {
        out += '<span class="m-var">' + ch + '</span>';
        i++;
        continue;
      }

      out += ch;
      i++;
    }
    return out;
  }

  function escapeAnglesInTex(expr) {
    return expr.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderMath(html) {
    if (!html || html.indexOf('$') === -1) return html;
    // Protect <pre> and <code> blocks
    var saved = [];
    var masked = html.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, function (m) {
      saved.push(m);
      return '@@CODE_SLOT_' + (saved.length - 1) + '@@';
    });

    // When bundled MathJax 3 is configured, preserve TeX delimiters for MathJax
    // while escaping raw < and > inside math so the HTML parser never eats e.g. $x<y$.
    if (window.MathJax && !window.__MJX_FAILED) {
      masked = masked.replace(/\$\$([\s\S]+?)\$\$/g, function (_, expr) {
        return '$$' + escapeAnglesInTex(expr) + '$$';
      });
      masked = masked.replace(/\$([^$\n]+?)\$/g, function (_, expr) {
        return '$' + escapeAnglesInTex(expr) + '$';
      });
      return masked.replace(/@@CODE_SLOT_(\d+)@@/g, function (_, idx) {
        return saved[Number(idx)];
      });
    }

    // Fallback offline renderer if MathJax is unavailable
    masked = masked.replace(/\$\$([\s\S]+?)\$\$/g, function (_, expr) {
      return '<div class="math-block">' + texToHtml(expr.trim()) + '</div>';
    });

    masked = masked.replace(/\$([^$\n]+?)\$/g, function (_, expr) {
      var rendered = texToHtml(expr.trim());
      var wrapCls = expr.length > 42 ? ' m-wrap' : '';
      return '<span class="math-inline' + wrapCls + '">' + rendered + '</span>';
    });

    return masked.replace(/@@CODE_SLOT_(\d+)@@/g, function (_, idx) {
      return saved[Number(idx)];
    });
  }

  var mjxQueue = Promise.resolve();
  var pendingMjxTargets = [];

  function typesetMath(el) {
    if (!el || !window.MathJax) return;
    if (!window.__MJX_READY || typeof window.MathJax.typesetPromise !== 'function') {
      if (pendingMjxTargets.indexOf(el) === -1) pendingMjxTargets.push(el);
      return;
    }
    mjxQueue = mjxQueue.then(function () {
      if (typeof window.MathJax.typesetClear === 'function') {
        window.MathJax.typesetClear([el]);
      }
      return window.MathJax.typesetPromise([el]);
    }).catch(function () {});
  }

  window.__MJX_ON_READY = function () {
    var list = pendingMjxTargets.slice();
    pendingMjxTargets = [];
    if (!list.length && els && els.viewHost) list.push(els.viewHost);
    list.forEach(typesetMath);
  };
  window.__MJX_ON_FAIL = function () {
    if (typeof render === 'function') render();
  };

  window.DM_MATH = { render: renderMath, texToHtml: texToHtml, typeset: typesetMath };

  /* ========================================================================
     2. STATE, STORAGE & INDEXING
     ======================================================================== */

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var stripEl = document.createElement('div');
  function plain(html) {
    stripEl.innerHTML = html || '';
    return stripEl.textContent || '';
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var mastered = new Set(loadJson(KEYS.master, []));
  var trapRecord = loadJson(KEYS.traps, {}); // { [id]: 'right' | 'wrong' }
  var midtermOpen = loadJson(KEYS.midOpen, true);

  var ALL_ITEMS = [];
  var ITEM_BY_ID = {};
  var CHAPTER_BY_ID = {};
  var CORE_IDS = new Set();

  CONTENT.forEach(function (ch) {
    CHAPTER_BY_ID[ch.id] = ch;
    var isCore = ch.group === 'final';
    (ch.knowledge || []).forEach(function (k) {
      var it = {
        type: 'knowledge', id: k.id, ch: ch, data: k, isCore: isCore,
        hay: (ch.title + ' ' + k.title + ' ' + (k.tags || []).join(' ') + ' ' + plain(k.body) + ' ' + (k.tip || '')).toLowerCase()
      };
      ALL_ITEMS.push(it);
      ITEM_BY_ID[k.id] = it;
      if (isCore) CORE_IDS.add(k.id);
    });
    (ch.questions || []).forEach(function (q) {
      var it = {
        type: 'question', id: q.id, ch: ch, data: q, isCore: isCore,
        hay: (ch.title + ' ' + q.title + ' ' + (q.source || '') + ' ' + (q.kind || '') + ' ' + (q.tags || []).join(' ') + ' ' + plain(q.statement) + ' ' + plain(q.idea || '') + ' ' + plain(q.answer) + ' ' + (q.note || '')).toLowerCase()
      };
      ALL_ITEMS.push(it);
      ITEM_BY_ID[q.id] = it;
      if (isCore) CORE_IDS.add(q.id);
    });
  });

  var state = {
    route: 'dashboard', // dashboard | ch1..ch17 | labs | traps | homework | master-cheats
    tab: 'all',         // all | knowledge | questions | cheats
    kind: 'all',
    unmastered: false,
    expandAll: false,
    q: '',
    cheatCat: '全部',
    hwScope: 'all',     // all | final | midterm
    trapFilter: 'all',  // all | final | midterm | wrong
    trapMode: 'arena',  // arena | list
    trapIdx: 0,
    trapAnswered: null,
    trapStreak: 0
  };

  var els = {
    nav: document.getElementById('chapterNav'),
    viewHost: document.getElementById('viewHost'),
    tocRail: document.getElementById('tocRail'),
    tocList: document.getElementById('tocList'),
    workspace: document.querySelector('.workspace'),
    sidebar: document.getElementById('sidebar'),
    menuBtn: document.getElementById('menuBtn'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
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
    trapText: document.getElementById('trapText'),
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

  /* ========================================================================
     3. THEME, DENSITY, RECALL MODE & TOAST
     ======================================================================== */

  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(KEYS.theme, t); } catch (e) {}
  }
  (function () {
    var saved = null;
    try { saved = localStorage.getItem(KEYS.theme); } catch (e) {}
    if (!saved) saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(saved);
    var d = null;
    try { d = localStorage.getItem(KEYS.density); } catch (e) {}
    if (d) document.documentElement.dataset.density = d;
  })();

  els.themeBtn.addEventListener('click', function () {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  els.densityBtn.addEventListener('click', function () {
    var cur = document.documentElement.dataset.density === 'compact' ? 'normal' : 'compact';
    document.documentElement.dataset.density = cur;
    try { localStorage.setItem(KEYS.density, cur); } catch (e) {}
    showToast(cur === 'compact' ? '已切换紧凑排版' : '已切换舒适排版');
  });

  els.recallBtn.addEventListener('click', function () {
    var on = document.documentElement.classList.toggle('recall-mode');
    els.recallBtn.classList.toggle('is-on', on);
    showToast(on ? '背诵遮罩已开启：悬停或点击模糊处揭示' : '背诵遮罩已关闭');
  });

  document.addEventListener('click', function (e) {
    if (!document.documentElement.classList.contains('recall-mode')) return;
    var el = e.target.closest('.tip, .proof-box, .card-body strong, .math-block, mjx-container[display="true"]');
    if (el) el.classList.toggle('is-revealed');
  });

  var toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 2000);
  }

  /* ========================================================================
     4. SIDEBAR & PROGRESS
     ======================================================================== */

  function chapterStats(ch) {
    var ids = [];
    (ch.knowledge || []).forEach(function (k) { ids.push(k.id); });
    (ch.questions || []).forEach(function (q) { ids.push(q.id); });
    var done = 0;
    ids.forEach(function (id) { if (mastered.has(id)) done++; });
    return { total: ids.length, done: done, pct: ids.length ? Math.round(done / ids.length * 100) : 0 };
  }

  function renderSidebar() {
    var finalChs = CONTENT.filter(function (c) { return c.group === 'final'; });
    var midChs = CONTENT.filter(function (c) { return c.group === 'midterm'; });

    function navBtn(route, num, title, sub, badge, pct) {
      var active = state.route === route && !state.q;
      return '<button type="button" class="nav-item' + (active ? ' is-active' : '') + '" data-route="' + escHtml(route) + '">' +
        '<span class="nav-num">' + escHtml(num) + '</span>' +
        '<span class="nav-label"><strong>' + escHtml(title) + '</strong>' +
        (sub ? '<small>' + escHtml(sub) + '</small>' : '') +
        (pct != null ? '<span class="nav-mini-bar"><span class="nav-mini-fill" style="width:' + pct + '%"></span></span>' : '') +
        '</span>' +
        (badge != null ? '<span class="nav-badge">' + escHtml(badge) + '</span>' : '') +
        '</button>';
    }

    var html = '<div class="nav-group">' +
      '<div class="nav-group-head"><span>工作台</span></div>' +
      navBtn('dashboard', '总', '课程总览', '新手路线 · 进度面板', ALL_ITEMS.length, null) +
      navBtn('labs', '验', '互动实验室', '6 大可视化数学工坊', '6', null) +
      navBtn('traps', '辨', '概念辨析刷题', '期中/期末易错判断题', TRAPS.length, null) +
      navBtn('homework', '题', '作业与真题库', 'HW01–12 & 期中卷', HW_INDEX.length + '套', null) +
      navBtn('master-cheats', '速', '终极速查表', '公式 · 反例 · 证明骨架', MASTER_CHEATS.length, null) +
      '</div>';

    html += '<div class="nav-group">' +
      '<div class="nav-group-head"><span>期末核心 (Ch10–17)</span><span>' + finalChs.length + '章</span></div>' +
      finalChs.map(function (c) {
        var st = chapterStats(c);
        return navBtn(c.id, c.num, c.title, c.subtitle, st.total, st.pct);
      }).join('') + '</div>';

    html += '<div class="nav-group">' +
      '<button type="button" class="nav-group-head" id="toggleMidBtn"><span>期中基础 (Ch01–09)</span><span>' + (midtermOpen ? '收起 ▾' : '展开 ▸') + '</span></button>' +
      (midtermOpen ? midChs.map(function (c) {
        var st = chapterStats(c);
        return navBtn(c.id, c.num, c.title, c.subtitle, st.total, st.pct);
      }).join('') : '') +
      '</div>';

    els.nav.innerHTML = html;
    syncModePills();
  }

  function syncModePills() {
    var activePill = state.route;
    if (CHAPTER_BY_ID[state.route]) activePill = 'ch10';
    Array.prototype.forEach.call(document.querySelectorAll('.mode-pill'), function (p) {
      var isCh = p.dataset.route === 'ch10' && CHAPTER_BY_ID[state.route];
      p.classList.toggle('is-active', !state.q && (p.dataset.route === activePill || isCh));
    });
  }

  function updateProgress() {
    var coreDone = 0, totalDone = 0;
    ALL_ITEMS.forEach(function (it) {
      if (mastered.has(it.id)) {
        totalDone++;
        if (it.isCore) coreDone++;
      }
    });
    var coreTotal = CORE_IDS.size;
    var pct = coreTotal ? Math.round(coreDone / coreTotal * 100) : 0;
    els.corePct.textContent = pct + '%';
    els.coreBar.style.width = pct + '%';
    els.coreText.textContent = coreDone + ' / ' + coreTotal;
    els.totalText.textContent = '全站 ' + totalDone + ' / ' + ALL_ITEMS.length;

    var trapRight = Object.keys(trapRecord).filter(function (k) { return trapRecord[k] === 'right'; }).length;
    els.trapText.textContent = '辨析做对 ' + trapRight + ' / ' + TRAPS.length;
  }

  /* ========================================================================
     5. CARD RENDERERS
     ======================================================================== */

  function masterToggle(id, on) {
    return '<label class="master-toggle" title="标记为已掌握">' +
      '<input type="checkbox" data-master="' + escHtml(id) + '"' + (on ? ' checked' : '') + '>' +
      '<span class="dot"></span><span>' + (on ? '已掌握' : '待掌握') + '</span></label>';
  }

  function renderKnowledgeCard(it) {
    var k = it.data;
    var on = mastered.has(k.id);
    var bodyHtml = renderMath(k.body || '');
    var tipHtml = k.tip ? '<div class="tip">' + renderMath(k.tip) + '</div>' : '';
    var tagsHtml = (k.tags && k.tags.length)
      ? '<div class="tags">' + k.tags.map(function (t) { return '<span class="tag">' + escHtml(t) + '</span>'; }).join('') + '</div>'
      : '';
    return '<article id="card-' + escHtml(k.id) + '" class="card knowledge-card' + (on ? ' is-mastered' : '') + '" data-id="' + escHtml(k.id) + '">' +
      '<div class="card-head"><div class="card-head-main">' +
      '<div class="card-kicker">' +
      '<span class="badge badge-k">知识点</span>' +
      '<span class="card-src">Ch' + escHtml(it.ch.num) + ' · ' + escHtml(it.ch.title) + '</span>' +
      '<span class="card-src">' + escHtml(k.id) + '</span>' +
      '</div>' +
      '<h3>' + renderMath(escHtml(k.title)) + '</h3>' +
      '</div>' + masterToggle(k.id, on) + '</div>' +
      '<div class="card-body">' + bodyHtml + tipHtml + tagsHtml + '</div>' +
      '</article>';
  }

  function renderQuestionCard(it, idx) {
    var q = it.data;
    var on = mastered.has(q.id);
    var kind = q.kind || '例题';
    var badgeCls = kind.indexOf('作业') !== -1 ? 'badge-hw' : (kind.indexOf('真题') !== -1 ? 'badge-exam' : 'badge-q');
    var ideaHtml = q.idea ? '<div class="idea-box"><strong>🧭 切入思路：</strong>' + renderMath(q.idea) + '</div>' : '';
    var noteHtml = q.note ? '<div class="tip">' + renderMath(q.note) + '</div>' : '';
    var tagsHtml = (q.tags && q.tags.length)
      ? '<div class="tags">' + q.tags.map(function (t) { return '<span class="tag">' + escHtml(t) + '</span>'; }).join('') + '</div>'
      : '';
    return '<article id="card-' + escHtml(q.id) + '" class="card q-card' + (on ? ' is-mastered' : '') + '" data-id="' + escHtml(q.id) + '">' +
      '<div class="card-head"><div class="card-head-main">' +
      '<div class="card-kicker">' +
      '<span class="badge ' + badgeCls + '">' + escHtml(kind) + '</span>' +
      (q.source ? '<span class="card-src">' + escHtml(q.source) + '</span>' : '') +
      (q.star ? '<span class="badge badge-star">★ 高频重点</span>' : '') +
      '</div>' +
      '<h3><span class="q-index">Q' + (idx + 1) + '</span>' + renderMath(escHtml(q.title)) + '</h3>' +
      '</div>' + masterToggle(q.id, on) + '</div>' +
      '<div class="card-body">' +
      '<div class="q-statement">' + renderMath(q.statement || '') + '</div>' +
      '<details class="answer"' + (state.expandAll ? ' open' : '') + '>' +
      '<summary>查看规范推导与思路</summary>' +
      '<div class="answer-inner">' + ideaHtml + renderMath(q.answer || '') + noteHtml + '</div>' +
      '</details>' +
      tagsHtml +
      '</div></article>';
  }

  function renderCheatCard(ch, c, idx) {
    return '<article id="cheat-' + idx + '" class="card cheat-card">' +
      '<div class="card-head"><div class="card-head-main">' +
      '<div class="card-kicker"><span class="badge badge-cheat">速查</span>' +
      (ch ? '<span class="card-src">Ch' + escHtml(ch.num) + ' · ' + escHtml(ch.title) + '</span>' : '<span class="card-src">' + escHtml(c.category || '终极速查') + '</span>') +
      '</div>' +
      '<h3>' + renderMath(escHtml(c.title)) + '</h3>' +
      (c.desc ? '<p class="muted" style="margin:4px 0 0;font-size:13px">' + renderMath(escHtml(c.desc)) + '</p>' : '') +
      '</div></div>' +
      '<div class="card-body">' + renderMath(c.html || '') + '</div>' +
      '</article>';
  }

  /* ========================================================================
     6. VIEWS
     ======================================================================== */

  function setToc(items) {
    if (!items || !items.length) {
      els.tocRail.hidden = true;
      els.workspace.classList.add('no-toc');
      return;
    }
    els.tocRail.hidden = false;
    els.workspace.classList.remove('no-toc');
    els.tocList.innerHTML = items.map(function (x) {
      if (x.sep) return '<div class="toc-sep">' + escHtml(x.sep) + '</div>';
      return '<a class="toc-link' + (x.isQ ? ' toc-q' : '') + '" href="#' + escHtml(x.id) + '" data-jump="' + escHtml(x.id) + '">' + escHtml(x.label) + '</a>';
    }).join('');
  }

  function renderDashboard() {
    var finalChs = CONTENT.filter(function (c) { return c.group === 'final'; });
    var midChs = CONTENT.filter(function (c) { return c.group === 'midterm'; });
    var totalK = ALL_ITEMS.filter(function (i) { return i.type === 'knowledge'; }).length;
    var totalQ = ALL_ITEMS.filter(function (i) { return i.type === 'question'; }).length;

    var html = '<section class="hero-banner">' +
      '<span class="eyebrow">PKU · 离散数学与结构 · 离线全能复习站</span>' +
      '<h1>离散数学与结构 · 复习作战室<small>Ch1–17 全纲 · 零依赖离线运行</small></h1>' +
      '<p class="hero-intro">参考《离散数学与结构（图灵班）》总讲义、期中复习讲义与 4 页速查表、HW01–HW12 全部作业与官方解答、23–25 期中真题，以及第 12/13/14/15 章详细自学笔记整理。<strong>专为新手友好设计</strong>：每个抽象概念都配「直觉理解 + 最小算例 + 考场避坑」，每道证明题先讲「切入思路」再写严谨推导。</p>' +
      '<div class="stat-strip">' +
      '<div class="stat-tile"><strong>' + CONTENT.length + ' 章</strong><span>Ch1–9 期中 + Ch10–17 期末</span></div>' +
      '<div class="stat-tile"><strong>' + totalK + '</strong><span>精讲核心知识点</span></div>' +
      '<div class="stat-tile"><strong>' + totalQ + '</strong><span>HW01–12 & 真题详解</span></div>' +
      '<div class="stat-tile"><strong>' + TRAPS.length + '</strong><span>概念辨析判断题</span></div>' +
      '<div class="stat-tile"><strong>6 大</strong><span>互动可视化数学实验室</span></div>' +
      '</div>' +
      '<div class="guide-box">' +
      '<div class="guide-box-title">🧭 新手四步高效复习法（不怕抽象、拒绝死记）</div>' +
      '<div class="guide-grid">' +
      '<div class="guide-step"><strong>① 先看直觉与算例</strong>每章先读「新手导读」与每个概念的 💡直觉/🧪最小算例，弄清“为什么要定义它”。</div>' +
      '<div class="guide-step"><strong>② 动手玩互动实验室</strong>去实验室调参数：看真值表、Huffman 树、Chernoff 指数衰减、布尔 DFT 与 Markov 混合时间。</div>' +
      '<div class="guide-step"><strong>③ 遮罩背诵 + 辨析排雷</strong>打开右上角「背诵遮罩」检验公式与反例，再刷完 48 道概念辨析判断题。</div>' +
      '<div class="guide-step"><strong>④ 按 HW 逐题复现证明</strong>进入「作业与真题库」遮住解答自己写骨架，再对照切入思路与规范步骤勾选已掌握。</div>' +
      '</div></div>' +
      '</section>';

    html += '<div class="quick-actions">' +
      '<button class="action-tile" type="button" data-route="labs"><span class="at-tag">INTERACTIVE LABS</span><strong>🔬 6 大互动数学实验室</strong><p>真值表 · 数论/CRT · 熵与Huffman · 集中界对比 · 布尔DFT · 马尔可夫链混合时间</p></button>' +
      '<button class="action-tile" type="button" data-route="traps"><span class="at-tag">CONCEPT ARENA</span><strong>⚡ 概念辨析刷题竞技场</strong><p>' + TRAPS.length + ' 道期中/期末高频判断题，附最小反例与即时解析，支持仅刷错题</p></button>' +
      '<button class="action-tile" type="button" data-route="homework"><span class="at-tag">HW01–12 & EXAMS</span><strong>📝 作业与期中真题总库</strong><p>按 HW01–HW12 与历年期中卷聚合，先看切入思路再展开完整规范证明</p></button>' +
      '<button class="action-tile" type="button" data-route="master-cheats"><span class="at-tag">CHEAT SHEET</span><strong>📋 终极速查与反例手册</strong><p>全课程核心公式、25 大必背反例、20 条闭卷证明骨架与易混记号避坑</p></button>' +
      '</div>';

    function chTile(c) {
      var st = chapterStats(c);
      var kLen = (c.knowledge || []).length;
      var qLen = (c.questions || []).length;
      return '<button type="button" class="ch-tile' + (c.group === 'midterm' ? ' is-midterm' : '') + '" data-route="' + escHtml(c.id) + '">' +
        '<div class="ch-tile-top"><span class="ch-tile-num">Ch' + escHtml(c.num) + '</span><span class="ch-tile-pct">' + st.pct + '%</span></div>' +
        '<strong>' + escHtml(c.title) + '</strong>' +
        '<small>' + escHtml(c.subtitle || '') + '</small>' +
        '<div class="nav-mini-bar"><div class="nav-mini-fill" style="width:' + st.pct + '%"></div></div>' +
        '<div class="ch-tile-meta">' + kLen + ' 知识点 · ' + qLen + ' 作业/例题 · ' + (c.hwTag || '') + '</div>' +
        '</button>';
    }

    html += '<div class="section-title"><h2>🔥 期末核心篇章（概率 · 信息论 · 集中界 · DFT · 编码 · 马尔可夫链 · 图论 · 概率方法）</h2><span>Ch10–Ch17 · 对应 HW08–HW12</span></div>' +
      '<div class="chapter-grid">' + finalChs.map(chTile).join('') + '</div>';

    html += '<div class="section-title"><h2>🧱 期中基础篇章（集合 · 逻辑 · ZFC · 数论 · 群环域 · 组合计数）</h2><span>Ch01–Ch09 · 对应 HW01–HW06 & 23–25 期中</span></div>' +
      '<div class="chapter-grid">' + midChs.map(chTile).join('') + '</div>';

    els.viewHost.innerHTML = html;
    setToc([]);
  }

  function renderChapter(ch) {
    var kn = ch.knowledge || [];
    var qs = ch.questions || [];
    var chs = ch.cheats || [];

    // Collect available question kinds in this chapter
    var kindCounts = {}, kindOrder = [];
    qs.forEach(function (q) {
      var k = q.kind || '例题';
      if (!kindCounts[k]) { kindCounts[k] = 0; kindOrder.push(k); }
      kindCounts[k]++;
    });

    var linksHtml = (ch.links || []).map(function (l) {
      return '<a href="' + escHtml(l.href) + '" target="_blank" rel="noopener">' + escHtml(l.label) + ' ↗</a>';
    }).join('');

    var guideHtml = ch.guide ? (
      '<div class="guide-box">' +
      '<div class="guide-box-title">🧭 本章新手导读</div>' +
      '<div class="guide-grid">' +
      '<div class="guide-step"><strong>🎯 解决什么问题？</strong>' + renderMath(ch.guide.why || '') + '</div>' +
      '<div class="guide-step"><strong>🔗 知识前置与关联</strong>' + renderMath(ch.guide.links || '') + '</div>' +
      '<div class="guide-step"><strong>🪜 新手学习顺序</strong>' + renderMath(ch.guide.order || '') + '</div>' +
      '</div></div>'
    ) : '';

    var st = chapterStats(ch);
    var headHtml = '<section class="hero-banner">' +
      '<span class="eyebrow">第 ' + escHtml(ch.num) + ' 章 · ' + (ch.group === 'final' ? '期末核心' : '期中基础') + (ch.hwTag ? ' · ' + escHtml(ch.hwTag) : '') + '</span>' +
      '<h1>' + escHtml(ch.title) + '<small>' + escHtml(ch.subtitle || '') + '</small></h1>' +
      '<p class="hero-intro">' + renderMath(ch.intro || '') + '</p>' +
      (linksHtml ? '<div class="head-links">' + linksHtml + '</div>' : '') +
      '<div class="stat-strip">' +
      '<div class="stat-tile"><strong>' + kn.length + '</strong><span>核心知识点</span></div>' +
      '<div class="stat-tile"><strong>' + qs.length + '</strong><span>作业 / 真题 / 例题</span></div>' +
      '<div class="stat-tile"><strong>' + chs.length + '</strong><span>本章速查表</span></div>' +
      '<div class="stat-tile"><strong>' + st.pct + '%</strong><span>已掌握 (' + st.done + '/' + st.total + ')</span></div>' +
      '</div>' + guideHtml + '</section>';

    var toolbarHtml = '<div class="toolbar">' +
      '<div class="view-tabs">' +
      '<button class="tab' + (state.tab === 'all' ? ' is-active' : '') + '" data-tab="all" type="button">全部 (' + (kn.length + qs.length) + ')</button>' +
      '<button class="tab' + (state.tab === 'knowledge' ? ' is-active' : '') + '" data-tab="knowledge" type="button">知识点 (' + kn.length + ')</button>' +
      '<button class="tab' + (state.tab === 'questions' ? ' is-active' : '') + '" data-tab="questions" type="button">作业与例题 (' + qs.length + ')</button>' +
      '<button class="tab' + (state.tab === 'cheats' ? ' is-active' : '') + '" data-tab="cheats" type="button">本章速查 (' + chs.length + ')</button>' +
      '</div>' +
      '<div class="toolbar-right">' +
      (state.tab !== 'cheats' ? '<label class="switch"><input id="unmasteredCb" type="checkbox"' + (state.unmastered ? ' checked' : '') + '> 仅未掌握</label>' : '') +
      ((state.tab === 'all' || state.tab === 'questions') && qs.length ? '<button id="expandAllBtn" class="btn btn-sm btn-ghost" type="button">' + (state.expandAll ? '收起全部解答' : '展开全部解答') + '</button>' : '') +
      '</div></div>';

    var kindHtml = '';
    if ((state.tab === 'all' || state.tab === 'questions') && kindOrder.length > 1) {
      kindHtml = '<div class="chips" style="margin-bottom:12px">' +
        '<button class="chip' + (state.kind === 'all' ? ' is-active' : '') + '" data-kind="all" type="button">全部来源 ' + qs.length + '</button>' +
        kindOrder.map(function (k) {
          return '<button class="chip' + (state.kind === k ? ' is-active' : '') + '" data-kind="' + escHtml(k) + '" type="button">' + escHtml(k) + ' ' + kindCounts[k] + '</button>';
        }).join('') +
        '</div>';
    }

    var bodyHtml = '';
    var tocItems = [];

    if (state.tab === 'cheats') {
      if (chs.length) {
        bodyHtml = '<div class="cards">' + chs.map(function (c, i) {
          tocItems.push({ id: 'cheat-' + i, label: c.title });
          return renderCheatCard(ch, c, i);
        }).join('') + '</div>';
      } else {
        bodyHtml = '<div class="empty">本章速查已收录于顶栏「终极速查」中。</div>';
      }
    } else {
      var cards = [];
      if (state.tab === 'all' || state.tab === 'knowledge') {
        var kFiltered = kn.filter(function (k) { return !state.unmastered || !mastered.has(k.id); });
        if (kFiltered.length) tocItems.push({ sep: '核心知识点' });
        kFiltered.forEach(function (k) {
          tocItems.push({ id: 'card-' + k.id, label: k.title });
          cards.push(renderKnowledgeCard(ITEM_BY_ID[k.id]));
        });
      }
      if (state.tab === 'all' || state.tab === 'questions') {
        var qFiltered = qs.filter(function (q) {
          if (state.kind !== 'all' && (q.kind || '例题') !== state.kind) return false;
          if (state.unmastered && mastered.has(q.id)) return false;
          return true;
        });
        if (qFiltered.length) tocItems.push({ sep: '作业与例题' });
        qFiltered.forEach(function (q, idx) {
          tocItems.push({ id: 'card-' + q.id, label: 'Q' + (idx + 1) + ' ' + q.title, isQ: true });
          cards.push(renderQuestionCard(ITEM_BY_ID[q.id], idx));
        });
      }
      bodyHtml = cards.length ? '<div class="cards">' + cards.join('') + '</div>' : '<div class="empty">当前筛选条件下暂无内容（太棒了，或者试试取消“仅未掌握”）。</div>';
    }

    // Chapter prev / next footer
    var chIdx = CONTENT.indexOf(ch);
    var prevCh = chIdx > 0 ? CONTENT[chIdx - 1] : null;
    var nextCh = chIdx < CONTENT.length - 1 ? CONTENT[chIdx + 1] : null;
    var pagerHtml = '<div style="display:flex;justify-content:space-between;gap:12px;margin-top:24px;flex-wrap:wrap">' +
      (prevCh ? '<button class="btn btn-ghost" type="button" data-route="' + escHtml(prevCh.id) + '">← 上一章：Ch' + escHtml(prevCh.num) + ' ' + escHtml(prevCh.title) + '</button>' : '<span></span>') +
      (nextCh ? '<button class="btn btn-primary" type="button" data-route="' + escHtml(nextCh.id) + '">下一章：Ch' + escHtml(nextCh.num) + ' ' + escHtml(nextCh.title) + ' →</button>' : '<span></span>') +
      '</div>';

    els.viewHost.innerHTML = headHtml + toolbarHtml + kindHtml + bodyHtml + pagerHtml;
    setToc(tocItems);
  }

  function renderLabs() {
    setToc([]);
    if (window.DM_LABS && typeof window.DM_LABS.render === 'function') {
      window.DM_LABS.render(els.viewHost);
    } else {
      els.viewHost.innerHTML = '<div class="empty">互动实验室模块加载失败，请检查 labs.js。</div>';
    }
  }

  function filteredTraps() {
    return TRAPS.filter(function (t) {
      if (state.trapFilter === 'final') return t.group === 'final';
      if (state.trapFilter === 'midterm') return t.group === 'midterm';
      if (state.trapFilter === 'wrong') return trapRecord[t.id] === 'wrong';
      return true;
    });
  }

  function renderTraps() {
    setToc([]);
    var list = filteredTraps();
    var rightCnt = Object.keys(trapRecord).filter(function (k) { return trapRecord[k] === 'right'; }).length;
    var wrongCnt = Object.keys(trapRecord).filter(function (k) { return trapRecord[k] === 'wrong'; }).length;
    var totalAns = rightCnt + wrongCnt;
    var acc = totalAns ? Math.round(rightCnt / totalAns * 100) : 0;

    var headHtml = '<section class="hero-banner">' +
      '<span class="eyebrow">CONCEPT TRAPS ARENA · 判断题与反例排雷</span>' +
      '<h1>概念辨析刷题竞技场<small>' + TRAPS.length + ' 道期中/期末高频易错题</small></h1>' +
      '<p class="hero-intro">离散数学笔试（尤其是期中/期末判断与选择题）最爱考“差一个条件就错”的命题。每道题都配最小反例或严谨依据；答错的会自动归入「仅刷错题」。</p>' +
      '<div class="stat-strip">' +
      '<div class="stat-tile"><strong>' + totalAns + ' / ' + TRAPS.length + '</strong><span>已作答题数</span></div>' +
      '<div class="stat-tile"><strong>' + acc + '%</strong><span>累计正确率</span></div>' +
      '<div class="stat-tile"><strong>' + wrongCnt + '</strong><span>待消灭错题</span></div>' +
      '<div class="stat-tile"><strong>' + state.trapStreak + '</strong><span>当前连对</span></div>' +
      '</div></section>';

    var barHtml = '<div class="toolbar">' +
      '<div class="chips">' +
      '<button class="chip' + (state.trapFilter === 'all' ? ' is-active' : '') + '" data-tf="all" type="button">全部 (' + TRAPS.length + ')</button>' +
      '<button class="chip' + (state.trapFilter === 'final' ? ' is-active' : '') + '" data-tf="final" type="button">期末 Ch10–17 (' + TRAPS.filter(function (t) { return t.group === 'final'; }).length + ')</button>' +
      '<button class="chip' + (state.trapFilter === 'midterm' ? ' is-active' : '') + '" data-tf="midterm" type="button">期中 Ch1–9 (' + TRAPS.filter(function (t) { return t.group === 'midterm'; }).length + ')</button>' +
      '<button class="chip' + (state.trapFilter === 'wrong' ? ' is-active' : '') + '" data-tf="wrong" type="button">仅刷错题 (' + wrongCnt + ')</button>' +
      '</div>' +
      '<div class="toolbar-right">' +
      '<button class="btn btn-sm' + (state.trapMode === 'arena' ? ' btn-primary' : ' btn-ghost') + '" data-tm="arena" type="button">逐题刷题</button>' +
      '<button class="btn btn-sm' + (state.trapMode === 'list' ? ' btn-primary' : ' btn-ghost') + '" data-tm="list" type="button">全表速览</button>' +
      '</div></div>';

    if (!list.length) {
      els.viewHost.innerHTML = headHtml + barHtml + '<div class="empty">当前筛选下没有题目（错题本已清空，干得漂亮！）。</div>';
      return;
    }

    if (state.trapMode === 'list') {
      var listHtml = '<div class="cards">' + list.map(function (t, i) {
        var rec = trapRecord[t.id];
        return '<article class="card">' +
          '<div class="card-kicker"><span class="badge ' + (t.ans ? 'badge-cheat' : 'badge-exam') + '">' + (t.ans ? '✓ 正确' : '✗ 错误') + '</span>' +
          '<span class="card-src">' + escHtml(t.ch) + '</span>' +
          (rec ? '<span class="badge ' + (rec === 'right' ? 'badge-cheat' : 'badge-exam') + '">' + (rec === 'right' ? '曾做对' : '曾做错') + '</span>' : '') +
          '</div>' +
          '<p style="margin:6px 0 8px;font-weight:600">' + (i + 1) + '. ' + renderMath(t.q) + '</p>' +
          '<div class="tip">' + renderMath(t.exp) + '</div>' +
          '</article>';
      }).join('') + '</div>';
      els.viewHost.innerHTML = headHtml + barHtml + listHtml;
      return;
    }

    if (state.trapIdx >= list.length) state.trapIdx = 0;
    var cur = list[state.trapIdx];
    var fbHtml = '';
    if (state.trapAnswered !== null) {
      var isRight = state.trapAnswered === cur.ans;
      fbHtml = '<div class="arena-feedback ' + (isRight ? 'is-right' : 'is-wrong') + '">' +
        '<strong>' + (isRight ? '✅ 回答正确！' : '❌ 踩坑了！') + ' 标准答案：' + (cur.ans ? '正确 (True)' : '错误 (False)') + '</strong>' +
        '<div style="margin-top:6px">' + renderMath(cur.exp) + '</div></div>';
    }

    var arenaHtml = '<div class="arena-shell">' +
      '<div class="arena-stats">' +
      '<span class="badge badge-k">' + escHtml(cur.ch) + '</span>' +
      '<span class="muted">第 <strong>' + (state.trapIdx + 1) + '</strong> / ' + list.length + ' 题</span>' +
      (cur.src ? '<span class="card-src">来源：' + escHtml(cur.src) + '</span>' : '') +
      '</div>' +
      '<div class="arena-q">' + renderMath(cur.q) + '</div>' +
      '<div class="arena-btns">' +
      '<button class="btn btn-emerald" id="btnTrapTrue" type="button">✓ 正确 (True)</button>' +
      '<button class="btn btn-rose" id="btnTrapFalse" type="button">✗ 错误 (False)</button>' +
      '<button class="btn btn-ghost" id="btnTrapPrev" type="button">← 上一题</button>' +
      '<button class="btn btn-primary" id="btnTrapNext" type="button">下一题 →</button>' +
      '<button class="btn btn-ghost" id="btnTrapRand" type="button">🎲 随机一题</button>' +
      '</div>' + fbHtml + '</div>';

    els.viewHost.innerHTML = headHtml + barHtml + arenaHtml;
  }

  function renderHomeworkHub() {
    var groups = HW_INDEX.filter(function (g) {
      if (state.hwScope === 'final') return g.group === 'final';
      if (state.hwScope === 'midterm') return g.group === 'midterm';
      return true;
    });

    var headHtml = '<section class="hero-banner">' +
      '<span class="eyebrow">HOMEWORK & EXAMS HUB · 作业与历年期中真题总库</span>' +
      '<h1>作业与真题导航矩阵<small>HW01–HW12 & 23/24/25 期中卷</small></h1>' +
      '<p class="hero-intro">把全学期 11 次书面作业（HW01–HW06, HW08–HW12）和历年期中考试的核心大题集中索引。点击任意题号直接跳转到对应章节的完整推导卡片，也可直接打开本地 PDF 原卷。</p>' +
      '</section>';

    var barHtml = '<div class="toolbar">' +
      '<div class="chips">' +
      '<button class="chip' + (state.hwScope === 'all' ? ' is-active' : '') + '" data-hws="all" type="button">全部 (' + HW_INDEX.length + '套)</button>' +
      '<button class="chip' + (state.hwScope === 'final' ? ' is-active' : '') + '" data-hws="final" type="button">期末核心 HW08–HW12</button>' +
      '<button class="chip' + (state.hwScope === 'midterm' ? ' is-active' : '') + '" data-hws="midterm" type="button">期中基础 HW01–HW06 & 真题</button>' +
      '</div></div>';

    var gridHtml = '<div class="hw-grid">' + groups.map(function (g) {
      var slots = (g.items || []).map(function (s) {
        var it = ITEM_BY_ID[s.qid];
        var done = it && mastered.has(s.qid);
        return '<button type="button" class="hw-slot" data-jump-card="' + escHtml(s.qid) + '">' +
          '<span class="slot-code">' + escHtml(s.code) + '</span>' +
          '<span>' + renderMath(escHtml(s.label)) + '</span>' +
          (done ? '<span class="slot-done">✓</span>' : '') +
          '</button>';
      }).join('');
      var pdfLink = g.pdf ? '<a href="' + escHtml(g.pdf) + '" target="_blank" rel="noopener" style="font-size:12px">原题 PDF ↗</a>' : '';
      var solLink = g.solPdf ? '<a href="' + escHtml(g.solPdf) + '" target="_blank" rel="noopener" style="font-size:12px;margin-left:8px">解答 PDF ↗</a>' : '';
      return '<div class="hw-card">' +
        '<div class="hw-card-head"><strong>' + escHtml(g.title) + '</strong><span>' + pdfLink + solLink + '</span></div>' +
        '<div class="muted" style="font-size:12px;margin-bottom:4px">' + escHtml(g.topic) + '</div>' +
        slots + '</div>';
    }).join('') + '</div>';

    els.viewHost.innerHTML = headHtml + barHtml + gridHtml;
    setToc([]);
  }

  function renderMasterCheats() {
    var cats = ['全部'];
    MASTER_CHEATS.forEach(function (c) {
      if (c.category && cats.indexOf(c.category) === -1) cats.push(c.category);
    });
    var list = MASTER_CHEATS.filter(function (c) {
      return state.cheatCat === '全部' || c.category === state.cheatCat;
    });

    var headHtml = '<section class="hero-banner">' +
      '<span class="eyebrow">MASTER CHEAT SHEET · 考前终极速查</span>' +
      '<h1>全课程终极速查手册<small>公式总表 · 必背反例 · 证明骨架 · 新手路线</small></h1>' +
      '<p class="hero-intro">浓缩期中 4 页速查表与期末 Ch10–17 全部核心定理、公式、反例与易混记号。支持右上角「背诵遮罩」检验记忆，也支持浏览器直接打印（自动隐藏侧边栏）。</p>' +
      '</section>';

    var barHtml = '<div class="toolbar"><div class="chips">' +
      cats.map(function (cat) {
        return '<button class="chip' + (state.cheatCat === cat ? ' is-active' : '') + '" data-ccat="' + escHtml(cat) + '" type="button">' + escHtml(cat) + '</button>';
      }).join('') +
      '</div><button class="btn btn-sm btn-ghost" type="button" onclick="window.print()">🖨️ 打印速查表</button></div>';

    var toc = list.map(function (c, i) { return { id: 'cheat-' + i, label: c.title }; });
    var cardsHtml = '<div class="cards">' + list.map(function (c, i) { return renderCheatCard(null, c, i); }).join('') + '</div>';
    els.viewHost.innerHTML = headHtml + barHtml + cardsHtml;
    setToc(toc);
  }

  function renderSearchResults() {
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    function matchStr(s) {
      return terms.every(function (t) { return s.indexOf(t) !== -1; });
    }
    var matchedItems = ALL_ITEMS.filter(function (it) { return matchStr(it.hay); });
    var matchedTraps = TRAPS.filter(function (t) { return matchStr((t.ch + ' ' + t.q + ' ' + t.exp).toLowerCase()); });
    var matchedCheats = MASTER_CHEATS.filter(function (c) { return matchStr((c.title + ' ' + (c.desc || '') + ' ' + plain(c.html)).toLowerCase()); });

    var total = matchedItems.length + matchedTraps.length + matchedCheats.length;
    var html = '<div class="result-meta"><span>全站检索 “' + escHtml(state.q) + '” 共找到</span><strong>' + total + '</strong><span>条结果（知识点/题目 ' + matchedItems.length + ' · 辨析题 ' + matchedTraps.length + ' · 速查 ' + matchedCheats.length + '）</span>' +
      '<button class="btn btn-sm btn-ghost" id="clearSearchInline" type="button">返回原页面</button></div>';

    if (!total) {
      html += '<div class="empty">没有找到匹配 “' + escHtml(state.q) + '” 的内容，试试更短的关键词（如 <code>Sylow</code>、<code>Chernoff</code>、<code>Huffman</code>、<code>Parseval</code>、<code>Coupling</code>）。</div>';
    } else {
      html += '<div class="cards">';
      var qIdx = 0;
      matchedItems.slice(0, 40).forEach(function (it) {
        html += it.type === 'knowledge' ? renderKnowledgeCard(it) : renderQuestionCard(it, qIdx++);
      });
      matchedTraps.slice(0, 15).forEach(function (t) {
        html += '<article class="card"><div class="card-kicker"><span class="badge ' + (t.ans ? 'badge-cheat' : 'badge-exam') + '">辨析 · ' + (t.ans ? '正确' : '错误') + '</span><span class="card-src">' + escHtml(t.ch) + '</span></div>' +
          '<p style="margin:6px 0 8px;font-weight:600">' + renderMath(t.q) + '</p><div class="tip">' + renderMath(t.exp) + '</div></article>';
      });
      matchedCheats.slice(0, 10).forEach(function (c, i) {
        html += renderCheatCard(null, c, 's' + i);
      });
      html += '</div>';
    }
    els.viewHost.innerHTML = html;
    setToc([]);
  }

  /* ========================================================================
     7. MASTER RENDER & NAVIGATION
     ======================================================================== */

  function navigate(route, jumpCardId) {
    state.route = route || 'dashboard';
    state.tab = 'all';
    state.kind = 'all';
    state.expandAll = false;
    if (state.q) {
      state.q = '';
      els.search.value = '';
      els.searchClear.hidden = true;
    }
    try { history.replaceState(null, '', '#' + state.route); } catch (e) {}
    closeDrawer();
    render();
    if (jumpCardId) {
      setTimeout(function () {
        var el = document.getElementById('card-' + jumpCardId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          var det = el.querySelector('details.answer');
          if (det) det.open = true;
          el.style.outline = '2px solid var(--accent)';
          setTimeout(function () { el.style.outline = ''; }, 1800);
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function render() {
    renderSidebar();
    updateProgress();
    if (state.q) {
      renderSearchResults();
      typesetMath(els.viewHost);
      return;
    }
    if (state.route === 'dashboard') renderDashboard();
    else if (state.route === 'labs') renderLabs();
    else if (state.route === 'traps') renderTraps();
    else if (state.route === 'homework') renderHomeworkHub();
    else if (state.route === 'master-cheats') renderMasterCheats();
    else if (CHAPTER_BY_ID[state.route]) renderChapter(CHAPTER_BY_ID[state.route]);
    else renderDashboard();

    if (state.route !== 'labs') typesetMath(els.viewHost);
  }

  /* ========================================================================
     8. RANDOM QUIZ MODAL
     ======================================================================== */

  var quizCur = null;
  function openRandomQuiz() {
    var pool = [];
    if (CHAPTER_BY_ID[state.route]) {
      var ch = CHAPTER_BY_ID[state.route];
      (ch.questions || []).forEach(function (q) { pool.push(ITEM_BY_ID[q.id]); });
      if (!pool.length) (ch.knowledge || []).forEach(function (k) { pool.push(ITEM_BY_ID[k.id]); });
    }
    if (!pool.length) pool = ALL_ITEMS.filter(function (i) { return i.type === 'question'; });
    if (!pool.length) pool = ALL_ITEMS;
    if (!pool.length) return;

    var next;
    do {
      next = pool[Math.floor(Math.random() * pool.length)];
    } while (pool.length > 1 && quizCur && next.id === quizCur.id);
    quizCur = next;

    var isQ = next.type === 'question';
    els.quizSource.textContent = 'Ch' + next.ch.num + ' ' + next.ch.title + (isQ && next.data.source ? ' · ' + next.data.source : '');
    els.quizBody.innerHTML = '<h4 style="margin:0 0 10px;font-size:16px">' + renderMath(escHtml(next.data.title)) + '</h4>' +
      '<div class="q-statement">' + renderMath(isQ ? next.data.statement : '请口述/默写本知识点的核心定义、公式与典型例子。') + '</div>' +
      '<div id="quizAnsSlot"></div>';
    els.quizReveal.textContent = '揭示解答';
    els.quizMaster.textContent = mastered.has(next.id) ? '✓ 已掌握' : '标为已掌握';
    if (!els.quizDialog.open) els.quizDialog.showModal();
    typesetMath(els.quizBody);
  }

  els.randomBtn.addEventListener('click', openRandomQuiz);
  els.quizNext.addEventListener('click', openRandomQuiz);
  els.quizClose.addEventListener('click', function () { els.quizDialog.close(); });
  els.quizDialog.addEventListener('click', function (e) { if (e.target === els.quizDialog) els.quizDialog.close(); });

  els.quizReveal.addEventListener('click', function () {
    if (!quizCur) return;
    var slot = document.getElementById('quizAnsSlot');
    if (!slot) return;
    if (slot.dataset.shown === '1') {
      slot.innerHTML = '';
      slot.dataset.shown = '';
      els.quizReveal.textContent = '揭示解答';
      return;
    }
    var isQ = quizCur.type === 'question';
    var content = isQ
      ? ((quizCur.data.idea ? '<div class="idea-box"><strong>🧭 切入思路：</strong>' + renderMath(quizCur.data.idea) + '</div>' : '') +
         renderMath(quizCur.data.answer || '') +
         (quizCur.data.note ? '<div class="tip">' + renderMath(quizCur.data.note) + '</div>' : ''))
      : (renderMath(quizCur.data.body || '') + (quizCur.data.tip ? '<div class="tip">' + renderMath(quizCur.data.tip) + '</div>' : ''));
    slot.innerHTML = '<div class="answer-inner" style="border:1px solid var(--line);border-radius:10px;background:var(--surface-2)">' + content + '</div>';
    slot.dataset.shown = '1';
    els.quizReveal.textContent = '收起解答';
    typesetMath(slot);
  });

  els.quizMaster.addEventListener('click', function () {
    if (!quizCur) return;
    if (mastered.has(quizCur.id)) mastered.delete(quizCur.id);
    else mastered.add(quizCur.id);
    saveJson(KEYS.master, Array.from(mastered));
    els.quizMaster.textContent = mastered.has(quizCur.id) ? '✓ 已掌握' : '标为已掌握';
    updateProgress();
    renderSidebar();
    showToast(mastered.has(quizCur.id) ? '已标为掌握' : '已取消掌握标记');
  });

  /* ========================================================================
     9. GLOBAL EVENT DELEGATION
     ======================================================================== */

  function openDrawer() {
    els.sidebar.classList.add('is-open');
    els.drawerBackdrop.hidden = false;
  }
  function closeDrawer() {
    els.sidebar.classList.remove('is-open');
    els.drawerBackdrop.hidden = true;
  }
  els.menuBtn.addEventListener('click', function () {
    if (els.sidebar.classList.contains('is-open')) closeDrawer(); else openDrawer();
  });
  els.drawerBackdrop.addEventListener('click', closeDrawer);

  document.getElementById('brandHome').addEventListener('click', function (e) {
    e.preventDefault();
    navigate('dashboard');
  });

  document.addEventListener('click', function (e) {
    var routeBtn = e.target.closest('[data-route]');
    if (routeBtn) {
      navigate(routeBtn.dataset.route);
      return;
    }
    if (e.target.closest('#toggleMidBtn')) {
      midtermOpen = !midtermOpen;
      saveJson(KEYS.midOpen, midtermOpen);
      renderSidebar();
      return;
    }
    var jumpCard = e.target.closest('[data-jump-card]');
    if (jumpCard) {
      var qid = jumpCard.dataset.jumpCard;
      var it = ITEM_BY_ID[qid];
      if (it) navigate(it.ch.id, qid);
      return;
    }
    var jumpToc = e.target.closest('[data-jump]');
    if (jumpToc) {
      e.preventDefault();
      var target = document.getElementById(jumpToc.dataset.jump);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.tab;
      state.kind = 'all';
      render();
      return;
    }
    var kindBtn = e.target.closest('[data-kind]');
    if (kindBtn) {
      state.kind = kindBtn.dataset.kind;
      render();
      return;
    }
    if (e.target.closest('#expandAllBtn')) {
      state.expandAll = !state.expandAll;
      Array.prototype.forEach.call(els.viewHost.querySelectorAll('details.answer'), function (d) { d.open = state.expandAll; });
      e.target.closest('#expandAllBtn').textContent = state.expandAll ? '收起全部解答' : '展开全部解答';
      return;
    }
    var ccatBtn = e.target.closest('[data-ccat]');
    if (ccatBtn) {
      state.cheatCat = ccatBtn.dataset.ccat;
      render();
      return;
    }
    var hwsBtn = e.target.closest('[data-hws]');
    if (hwsBtn) {
      state.hwScope = hwsBtn.dataset.hws;
      render();
      return;
    }
    var tfBtn = e.target.closest('[data-tf]');
    if (tfBtn) {
      state.trapFilter = tfBtn.dataset.tf;
      state.trapIdx = 0;
      state.trapAnswered = null;
      render();
      return;
    }
    var tmBtn = e.target.closest('[data-tm]');
    if (tmBtn) {
      state.trapMode = tmBtn.dataset.tm;
      render();
      return;
    }
    if (e.target.closest('#btnTrapTrue') || e.target.closest('#btnTrapFalse')) {
      var list = filteredTraps();
      var cur = list[state.trapIdx];
      if (!cur) return;
      var pick = !!e.target.closest('#btnTrapTrue');
      state.trapAnswered = pick;
      var ok = pick === cur.ans;
      trapRecord[cur.id] = ok ? 'right' : 'wrong';
      state.trapStreak = ok ? state.trapStreak + 1 : 0;
      saveJson(KEYS.traps, trapRecord);
      render();
      return;
    }
    if (e.target.closest('#btnTrapNext')) {
      var listN = filteredTraps();
      state.trapIdx = (state.trapIdx + 1) % Math.max(1, listN.length);
      state.trapAnswered = null;
      render();
      return;
    }
    if (e.target.closest('#btnTrapPrev')) {
      var listP = filteredTraps();
      state.trapIdx = (state.trapIdx - 1 + listP.length) % Math.max(1, listP.length);
      state.trapAnswered = null;
      render();
      return;
    }
    if (e.target.closest('#btnTrapRand')) {
      var listR = filteredTraps();
      state.trapIdx = Math.floor(Math.random() * Math.max(1, listR.length));
      state.trapAnswered = null;
      render();
      return;
    }
    if (e.target.closest('#clearSearchInline')) {
      state.q = '';
      els.search.value = '';
      els.searchClear.hidden = true;
      render();
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'unmasteredCb') {
      state.unmastered = e.target.checked;
      render();
      return;
    }
    var cb = e.target.closest('input[data-master]');
    if (cb) {
      var id = cb.dataset.master;
      if (cb.checked) mastered.add(id); else mastered.delete(id);
      saveJson(KEYS.master, Array.from(mastered));
      var card = cb.closest('.card');
      if (card) {
        card.classList.toggle('is-mastered', cb.checked);
        var txt = card.querySelector('.master-toggle span:last-child');
        if (txt) txt.textContent = cb.checked ? '已掌握' : '待掌握';
      }
      updateProgress();
      renderSidebar();
      if (state.unmastered && cb.checked) render();
    }
  });

  // Search
  var searchTimer = null;
  els.search.addEventListener('input', function () {
    var v = els.search.value;
    els.searchClear.hidden = !v;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.q = v.trim();
      render();
    }, 100);
  });
  els.searchClear.addEventListener('click', function () {
    els.search.value = '';
    els.searchClear.hidden = true;
    state.q = '';
    render();
    els.search.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      els.search.focus();
    } else if (e.key === 'Escape') {
      if (document.activeElement === els.search && els.search.value) {
        els.search.value = '';
        els.searchClear.hidden = true;
        state.q = '';
        render();
      } else {
        closeDrawer();
      }
    } else if (e.key === 'Enter' && els.quizDialog.open && document.activeElement !== els.quizReveal) {
      e.preventDefault();
      openRandomQuiz();
    }
  });

  els.resetBtn.addEventListener('click', function () {
    if (!mastered.size && !Object.keys(trapRecord).length) return;
    if (!window.confirm('确定清除所有“已掌握”和“概念辨析”记录吗？')) return;
    mastered = new Set();
    trapRecord = {};
    saveJson(KEYS.master, []);
    saveJson(KEYS.traps, {});
    render();
    showToast('已重置全部学习进度');
  });

  // Boot from hash
  function parseHash() {
    var h = (location.hash || '').replace('#', '');
    if (!h) return 'dashboard';
    if (h === 'dashboard' || h === 'labs' || h === 'traps' || h === 'homework' || h === 'master-cheats' || CHAPTER_BY_ID[h]) return h;
    return 'dashboard';
  }
  state.route = parseHash();
  window.addEventListener('hashchange', function () {
    var next = parseHash();
    if (next !== state.route) { state.route = next; render(); }
  });

  render();
})();
