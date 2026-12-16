/* ==========================================================================
   labs.js — 6 Zero-Dependency Interactive Discrete Mathematics Labs
   1. Propositional Logic Truth Table & Tautology Analyzer
   2. Number Theory, Extended Euclid, CRT & Z_n* Explorer
   3. Information Theory: Entropy, KL/Pinsker & Huffman Tree SVG
   4. Concentration Bounds Visualizer (Markov / Chebyshev / Hoeffding / Chernoff)
   5. Boolean Function DFT (Walsh-Hadamard), Influence & Noise Operator T_rho
   6. Markov Chain Evolution, Detailed Balance & Mixing Time (TV Distance SVG)
   ========================================================================== */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function parseNums(str) {
    return (str || '').split(/[\s,，;；]+/).map(Number).filter(function (x) { return !isNaN(x); });
  }
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = a % b; a = b; b = t; }
    return a;
  }
  function extGcd(a, b) {
    var steps = [];
    var r0 = a, r1 = b, s0 = 1, s1 = 0, t0 = 0, t1 = 1;
    while (r1 !== 0) {
      var q = Math.floor(r0 / r1);
      var r2 = r0 - q * r1, s2 = s0 - q * s1, t2 = t0 - q * t1;
      steps.push({ a: r0, b: r1, q: q, r: r2, s: s2, t: t2 });
      r0 = r1; r1 = r2; s0 = s1; s1 = s2; t0 = t1; t1 = t2;
    }
    return { g: r0, x: s0, y: t0, steps: steps };
  }
  function mod(a, m) { return ((a % m) + m) % m; }
  function powMod(base, exp, m) {
    var r = 1; base = mod(base, m);
    while (exp > 0) {
      if (exp & 1) r = (r * base) % m;
      base = (base * base) % m;
      exp = Math.floor(exp / 2);
    }
    return r;
  }
  function log2(x) { return x > 0 ? Math.log(x) / Math.LN2 : 0; }
  function h2(p) {
    if (p <= 0 || p >= 1) return 0;
    return -p * log2(p) - (1 - p) * log2(1 - p);
  }
  function dKLBinNat(q, p) {
    if (q === 0) return p < 1 ? Math.log(1 / (1 - p)) : Infinity;
    if (q === 1) return p > 0 ? Math.log(1 / p) : Infinity;
    if (p <= 0 || p >= 1) return Infinity;
    return q * Math.log(q / p) + (1 - q) * Math.log((1 - q) / (1 - p));
  }

  /* ========================================================================
     LAB 1: PROPOSITIONAL LOGIC TRUTH TABLE & EQUIVALENCE CHECKER
     ======================================================================== */
  function tokenizeLogic(src) {
    var tokens = [], i = 0;
    while (i < src.length) {
      var c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (src.slice(i, i + 3) === '<->') { tokens.push({ t: 'IFF' }); i += 3; continue; }
      if (src.slice(i, i + 2) === '->') { tokens.push({ t: 'IMP' }); i += 2; continue; }
      if (c === '↔') { tokens.push({ t: 'IFF' }); i++; continue; }
      if (c === '→') { tokens.push({ t: 'IMP' }); i++; continue; }
      if (c === '~' || c === '!' || c === '¬') { tokens.push({ t: 'NOT' }); i++; continue; }
      if (c === '&' || c === '∧' || c === '^') { tokens.push({ t: 'AND' }); i++; continue; }
      if (c === '|' || c === '∨') { tokens.push({ t: 'OR' }); i++; continue; }
      if (c === '(') { tokens.push({ t: 'LP' }); i++; continue; }
      if (c === ')') { tokens.push({ t: 'RP' }); i++; continue; }
      if (c === '0' || c === '⊥') { tokens.push({ t: 'CONST', v: false }); i++; continue; }
      if (c === '1' || c === '⊤') { tokens.push({ t: 'CONST', v: true }); i++; continue; }
      if (/[a-zA-Z]/.test(c)) {
        var j = i + 1;
        while (j < src.length && /[a-zA-Z0-9_]/.test(src[j])) j++;
        var name = src.slice(i, j);
        if (name === 'F' || name === 'false') tokens.push({ t: 'CONST', v: false });
        else if (name === 'T' || name === 'true') tokens.push({ t: 'CONST', v: true });
        else tokens.push({ t: 'VAR', v: name });
        i = j; continue;
      }
      throw new Error('无法识别的字符: "' + c + '"');
    }
    return tokens;
  }

  function parseLogic(src) {
    var toks = tokenizeLogic(src);
    var pos = 0;
    var vars = [];
    function peek() { return toks[pos]; }
    function eat(t) {
      if (!toks[pos] || (t && toks[pos].t !== t)) throw new Error('语法错误，期待 ' + (t || '符号'));
      return toks[pos++];
    }
    function parseIff() {
      var left = parseImp();
      while (peek() && peek().t === 'IFF') { eat('IFF'); left = { op: 'IFF', l: left, r: parseImp() }; }
      return left;
    }
    function parseImp() {
      var left = parseOr();
      if (peek() && peek().t === 'IMP') { eat('IMP'); return { op: 'IMP', l: left, r: parseImp() }; } // right-assoc
      return left;
    }
    function parseOr() {
      var left = parseAnd();
      while (peek() && peek().t === 'OR') { eat('OR'); left = { op: 'OR', l: left, r: parseAnd() }; }
      return left;
    }
    function parseAnd() {
      var left = parseUnary();
      while (peek() && peek().t === 'AND') { eat('AND'); left = { op: 'AND', l: left, r: parseUnary() }; }
      return left;
    }
    function parseUnary() {
      if (peek() && peek().t === 'NOT') { eat('NOT'); return { op: 'NOT', a: parseUnary() }; }
      if (peek() && peek().t === 'LP') {
        eat('LP');
        var inner = parseIff();
        eat('RP');
        return inner;
      }
      if (peek() && peek().t === 'CONST') { return { op: 'CONST', v: eat('CONST').v }; }
      if (peek() && peek().t === 'VAR') {
        var name = eat('VAR').v;
        if (vars.indexOf(name) === -1) vars.push(name);
        return { op: 'VAR', v: name };
      }
      throw new Error('表达式不完整');
    }
    var ast = parseIff();
    if (pos !== toks.length) throw new Error('存在多余符号');
    return { ast: ast, vars: vars };
  }

  function evalAst(node, env) {
    switch (node.op) {
      case 'CONST': return node.v;
      case 'VAR': return !!env[node.v];
      case 'NOT': return !evalAst(node.a, env);
      case 'AND': return evalAst(node.l, env) && evalAst(node.r, env);
      case 'OR': return evalAst(node.l, env) || evalAst(node.r, env);
      case 'IMP': return !evalAst(node.l, env) || evalAst(node.r, env);
      case 'IFF': return evalAst(node.l, env) === evalAst(node.r, env);
    }
    return false;
  }

  function mountLogicLab(el) {
    el.innerHTML =
      '<p class="lab-desc">输入任意命题公式（支持 <code>~</code>/<code>¬</code> 否定、<code>&amp;</code>/<code>∧</code> 合取、<code>|</code>/<code>∨</code> 析取、<code>-&gt;</code> 蕴含、<code>&lt;-&gt;</code> 等价、<code>0</code>/<code>⊥</code> 矛盾），自动生成完整真值表、判定重言式/可满足/矛盾，并给出反例赋值。</p>' +
      '<div class="lab-controls">' +
      '<label style="flex:1;min-width:260px">公式：<input id="lgExpr" type="text" style="width:100%" value="((p -> q) -> p) -> p"></label>' +
      '<button id="lgRun" class="btn btn-primary btn-sm" type="button">生成真值表</button>' +
      '</div>' +
      '<div class="chips" style="margin-bottom:12px">' +
      '<button class="chip" data-lg="((p -> q) -> p) -> p" type="button">HW01 Peirce律 (需RAA)</button>' +
      '<button class="chip" data-lg="(p -> q) -> (~q -> ~p)" type="button">逆否式 (无需RAA)</button>' +
      '<button class="chip" data-lg="(~q -> ~p) -> (p -> q)" type="button">逆否逆向 (需RAA)</button>' +
      '<button class="chip" data-lg="((p -> q) & (p -> ~q)) -> ~p" type="button">HW01 Q4 归谬</button>' +
      '<button class="chip" data-lg="~(p & q) <-> (~p | ~q)" type="button">De Morgan 律</button>' +
      '<button class="chip" data-lg="(p -> q) -> (q -> p)" type="button">反例测试: 逆命题</button>' +
      '</div>' +
      '<div id="lgStats" class="stat-strip" style="margin-bottom:12px"></div>' +
      '<div id="lgStage" class="lab-stage"></div>';

    function run() {
      var expr = el.querySelector('#lgExpr').value.trim();
      var statsEl = el.querySelector('#lgStats');
      var stageEl = el.querySelector('#lgStage');
      try {
        var parsed = parseLogic(expr);
        var vars = parsed.vars;
        if (vars.length > 5) throw new Error('变量数超过 5 个（真值表行数 > 32），请缩减变量。');
        var rows = 1 << vars.length;
        var trueCount = 0, falses = [];
        var table = '<div class="table-wrap"><table><thead><tr>' +
          vars.map(function (v) { return '<th>' + esc(v) + '</th>'; }).join('') +
          '<th>' + esc(expr) + '</th></tr></thead><tbody>';
        for (var mask = 0; mask < rows; mask++) {
          var env = {};
          var cells = '';
          for (var i = 0; i < vars.length; i++) {
            var val = !!(mask & (1 << (vars.length - 1 - i)));
            env[vars[i]] = val;
            cells += '<td>' + (val ? '1 (T)' : '0 (F)') + '</td>';
          }
          var res = evalAst(parsed.ast, env);
          if (res) trueCount++; else falses.push(vars.map(function (v) { return v + '=' + (env[v] ? '1' : '0'); }).join(', '));
          table += '<tr>' + cells + '<td><span class="' + (res ? 'pill-ok' : 'pill-no') + '">' + (res ? 'T (1)' : 'F (0)') + '</span></td></tr>';
        }
        table += '</tbody></table></div>';
        var verdict = trueCount === rows ? '重言式 (⊨ φ)' : (trueCount === 0 ? '永假 / 矛盾' : '可满足但非永真');
        statsEl.innerHTML =
          '<div class="stat-tile"><strong>' + verdict + '</strong><span>语义分类</span></div>' +
          '<div class="stat-tile"><strong>' + vars.length + ' 个变量</strong><span>共 ' + rows + ' 种赋值</span></div>' +
          '<div class="stat-tile"><strong>' + trueCount + ' / ' + rows + '</strong><span>成真赋值占比</span></div>' +
          '<div class="stat-tile"><strong>' + (falses.length ? falses[0] : '无反例') + '</strong><span>首个反例赋值</span></div>';
        stageEl.innerHTML = table;
      } catch (err) {
        statsEl.innerHTML = '';
        stageEl.innerHTML = '<div class="arena-feedback is-wrong">' + esc(err.message) + '</div>';
      }
    }
    el.querySelector('#lgRun').onclick = run;
    el.querySelector('#lgExpr').addEventListener('keydown', function (e) { if (e.key === 'Enter') run(); });
    Array.prototype.forEach.call(el.querySelectorAll('[data-lg]'), function (b) {
      b.onclick = function () { el.querySelector('#lgExpr').value = b.dataset.lg; run(); };
    });
    run();
  }

  /* ========================================================================
     LAB 2: NUMBER THEORY, EXTENDED EUCLID, CRT & Z_n* EXPLORER
     ======================================================================== */
  function isPrime(n) {
    if (n < 2) return false;
    for (var i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  }

  function mountNumberLab(el) {
    el.innerHTML =
      '<p class="lab-desc">一站式检验初等数论计算：左侧运行扩展 Euclid 算法（Bézout 系数与模逆），右侧求解中国剩余定理（CRT）并分析单位群 ℤ<sub>n</sub><sup>×</sup> 的阶与循环性。</p>' +
      '<div class="lab-grid-2">' +
      '<div><h4 style="margin:0 0 8px">① 扩展 Euclid 与 Bézout</h4>' +
      '<div class="lab-controls">' +
      '<label>a=<input id="ntA" type="number" value="99" style="width:78px"></label>' +
      '<label>b=<input id="ntB" type="number" value="78" style="width:78px"></label>' +
      '<button id="ntGcdRun" class="btn btn-primary btn-sm" type="button">计算</button>' +
      '</div><div id="ntGcdOut" class="lab-log" style="max-height:260px"></div></div>' +

      '<div><h4 style="margin:0 0 8px">② 中国剩余定理 (CRT)</h4>' +
      '<div class="lab-controls">' +
      '<label>余数 a<sub>i</sub>:<input id="ntRem" type="text" value="2, 3, 2" style="width:110px"></label>' +
      '<label>模数 m<sub>i</sub>:<input id="ntMod" type="text" value="3, 5, 7" style="width:110px"></label>' +
      '<button id="ntCrtRun" class="btn btn-primary btn-sm" type="button">求解</button>' +
      '</div><div id="ntCrtOut" class="lab-log" style="max-height:260px"></div></div>' +
      '</div>' +

      '<div style="margin-top:16px"><h4 style="margin:0 0 8px">③ 单位群 ℤ<sub>n</sub><sup>×</sup> 结构、元素阶与二次剩余</h4>' +
      '<div class="lab-controls">' +
      '<label>模数 n (2–60):<input id="ntN" type="number" min="2" max="60" value="11" style="width:72px"></label>' +
      '<button id="ntZnRun" class="btn btn-primary btn-sm" type="button">分析 ℤ<sub>n</sub><sup>×</sup></button>' +
      '<button class="btn btn-ghost btn-sm" data-zn="7" type="button">n=7 (素数)</button>' +
      '<button class="btn btn-ghost btn-sm" data-zn="8" type="button">n=8 (非循环 V₄)</button>' +
      '<button class="btn btn-ghost btn-sm" data-zn="11" type="button">n=11 (25期中)</button>' +
      '<button class="btn btn-ghost btn-sm" data-zn="15" type="button">n=15 (合数)</button>' +
      '</div><div id="ntZnOut" class="lab-stage"></div></div>';

    function runGcd() {
      var a = parseInt(el.querySelector('#ntA').value, 10) || 1;
      var b = parseInt(el.querySelector('#ntB').value, 10) || 1;
      var res = extGcd(Math.abs(a), Math.abs(b));
      var invStr = res.g === 1 ? (' · ' + a + '<sup>−1</sup> mod ' + b + ' = <strong>' + mod(res.x, Math.abs(b)) + '</strong>') : '（不互素，无模逆）';
      var html = '<div><strong>gcd(' + a + ', ' + b + ') = ' + res.g + '</strong>' + invStr + '</div>' +
        '<div>Bézout 等式：<strong>' + res.x + ' × ' + Math.abs(a) + ' + (' + res.y + ') × ' + Math.abs(b) + ' = ' + res.g + '</strong></div>' +
        '<hr style="border:0;border-top:1px solid var(--line);margin:8px 0">';
      res.steps.forEach(function (st, i) {
        html += '<div>步骤 ' + (i + 1) + ': ' + st.a + ' = ' + st.q + ' × ' + st.b + ' + ' + st.r + '</div>';
      });
      el.querySelector('#ntGcdOut').innerHTML = html;
    }

    function runCrt() {
      var rs = parseNums(el.querySelector('#ntRem').value);
      var ms = parseNums(el.querySelector('#ntMod').value);
      var out = el.querySelector('#ntCrtOut');
      if (!rs.length || rs.length !== ms.length) {
        out.innerHTML = '<div>余数和模数个数须相同。</div>'; return;
      }
      for (var i = 0; i < ms.length; i++) {
        if (ms[i] < 2) { out.innerHTML = '<div>模数须 ≥ 2。</div>'; return; }
        for (var j = i + 1; j < ms.length; j++) {
          if (gcd(ms[i], ms[j]) !== 1) {
            out.innerHTML = '<div>模数 ' + ms[i] + ' 与 ' + ms[j] + ' 不互素，标准两两互素 CRT 不适用。</div>'; return;
          }
        }
      }
      var M = ms.reduce(function (p, x) { return p * x; }, 1);
      var sum = 0, lines = ['<div>总模数 M = ' + M + '</div>'];
      for (var k = 0; k < ms.length; k++) {
        var Mi = M / ms[k];
        var eg = extGcd(Mi, ms[k]);
        var ui = mod(eg.x, ms[k]);
        sum += rs[k] * ui * Mi;
        lines.push('<div>m<sub>' + (k + 1) + '</sub>=' + ms[k] + ': M<sub>i</sub>=' + Mi + ', u<sub>i</sub>=M<sub>i</sub><sup>−1</sup>≡' + ui + ' → 贡献 ' + rs[k] + '×' + ui + '×' + Mi + '</div>');
      }
      var ans = mod(sum, M);
      lines.unshift('<div><strong>唯一解：x ≡ ' + ans + ' (mod ' + M + ')</strong></div><hr style="border:0;border-top:1px solid var(--line);margin:6px 0">');
      out.innerHTML = lines.join('');
    }

    function runZn() {
      var n = Math.max(2, Math.min(60, parseInt(el.querySelector('#ntN').value, 10) || 11));
      var units = [];
      for (var a = 1; a < n; a++) if (gcd(a, n) === 1) units.push(a);
      var phi = units.length;
      var gens = [], qr = new Set();
      var rows = units.map(function (u) {
        var ord = 1, cur = u % n;
        while (cur !== 1) { cur = (cur * u) % n; ord++; }
        if (ord === phi) gens.push(u);
        qr.add((u * u) % n);
        var inv = mod(extGcd(u, n).x, n);
        var leg = isPrime(n) && n > 2 ? (powMod(u, (n - 1) / 2, n) === 1 ? '+1 (二次剩余)' : '−1 (非剩余)') : '—';
        return '<tr><td><strong>' + u + '</strong></td><td>' + inv + '</td><td>' + ord + (ord === phi ? ' <span class="pill-ok">生成元</span>' : '') + '</td><td>' + leg + '</td></tr>';
      }).join('');
      var html = '<div class="stat-strip" style="margin-bottom:12px">' +
        '<div class="stat-tile"><strong>φ(' + n + ') = ' + phi + '</strong><span>单位群阶 |ℤ<sub>n</sub><sup>×</sup>|</span></div>' +
        '<div class="stat-tile"><strong>' + (gens.length ? '循环群' : '非循环群') + '</strong><span>原根数：' + gens.length + (gens.length ? ' (如 ' + gens[0] + ')' : '') + '</span></div>' +
        '<div class="stat-tile"><strong>' + qr.size + ' 个</strong><span>二次剩余：{' + Array.from(qr).sort(function (a, b) { return a - b; }).join(', ') + '}</span></div>' +
        '</div><div class="table-wrap"><table><thead><tr><th>a ∈ ℤ<sub>' + n + '</sub><sup>×</sup></th><th>逆元 a<sup>−1</sup></th><th>元素阶 ord(a)</th><th>Legendre (a/' + n + ')</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      el.querySelector('#ntZnOut').innerHTML = html;
    }

    el.querySelector('#ntGcdRun').onclick = runGcd;
    el.querySelector('#ntCrtRun').onclick = runCrt;
    el.querySelector('#ntZnRun').onclick = runZn;
    Array.prototype.forEach.call(el.querySelectorAll('[data-zn]'), function (b) {
      b.onclick = function () { el.querySelector('#ntN').value = b.dataset.zn; runZn(); };
    });
    runGcd(); runCrt(); runZn();
  }

  /* ========================================================================
     LAB 3: ENTROPY, KL DIVERGENCE, PINSKER & HUFFMAN CODING LAB
     ======================================================================== */
  function buildHuffman(probs) {
    var nodes = probs.map(function (p, i) { return { id: 'x' + (i + 1), p: p, leaf: true, idx: i }; });
    if (nodes.length === 1) return { root: nodes[0], codes: { 0: '0' } };
    var pq = nodes.slice();
    while (pq.length > 1) {
      pq.sort(function (a, b) { return a.p - b.p; });
      var a = pq.shift(), b = pq.shift();
      pq.push({ id: '', p: a.p + b.p, l: a, r: b });
    }
    var codes = {};
    function dfs(node, prefix) {
      if (node.leaf) { codes[node.idx] = prefix || '0'; return; }
      dfs(node.l, prefix + '0');
      dfs(node.r, prefix + '1');
    }
    dfs(pq[0], '');
    return { root: pq[0], codes: codes };
  }

  function renderHuffmanSvg(root) {
    var leaves = 0;
    function layout(node, depth) {
      if (!node) return;
      node.depth = depth;
      if (node.leaf) { node.x = leaves++; return; }
      layout(node.l, depth + 1);
      layout(node.r, depth + 1);
      node.x = (node.l.x + node.r.x) / 2;
    }
    layout(root, 0);
    var maxD = 0;
    function getD(n) { if (!n) return; if (n.depth > maxD) maxD = n.depth; getD(n.l); getD(n.r); }
    getD(root);
    var W = Math.max(320, leaves * 66 + 40), H = (maxD + 1) * 62 + 30;
    function px(x) { return 36 + x * ((W - 72) / Math.max(1, leaves - 1)); }
    function py(d) { return 28 + d * 58; }
    var edges = '', circles = '';
    function draw(n) {
      if (!n) return;
      var cx = leaves === 1 ? W / 2 : px(n.x), cy = py(n.depth);
      if (n.l) {
        var lx = px(n.l.x), ly = py(n.l.depth);
        edges += '<line x1="' + cx + '" y1="' + cy + '" x2="' + lx + '" y2="' + ly + '" stroke="var(--line-strong)" stroke-width="1.8"/>';
        edges += '<text x="' + ((cx + lx) / 2 - 8) + '" y="' + ((cy + ly) / 2) + '" fill="var(--accent)" font-size="11" font-weight="700">0</text>';
        draw(n.l);
      }
      if (n.r) {
        var rx = px(n.r.x), ry = py(n.r.depth);
        edges += '<line x1="' + cx + '" y1="' + cy + '" x2="' + rx + '" y2="' + ry + '" stroke="var(--line-strong)" stroke-width="1.8"/>';
        edges += '<text x="' + ((cx + rx) / 2 + 5) + '" y="' + ((cy + ry) / 2) + '" fill="var(--emerald)" font-size="11" font-weight="700">1</text>';
        draw(n.r);
      }
      var fill = n.leaf ? 'var(--accent-soft)' : 'var(--surface)';
      var stroke = n.leaf ? 'var(--accent)' : 'var(--line-strong)';
      circles += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (n.leaf ? 18 : 15) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>';
      circles += '<text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">' + (n.leaf ? n.id : n.p.toFixed(2)) + '</text>';
      if (n.leaf) {
        circles += '<text x="' + cx + '" y="' + (cy + 31) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + n.p.toFixed(3) + '</text>';
      }
    }
    draw(root);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:0 auto">' + edges + circles + '</svg>';
  }

  function mountInfoLab(el) {
    el.innerHTML =
      '<p class="lab-desc">输入任意离散分布 P（与可选对照分布 Q，自动归一化），一键计算 Shannon 熵 H(P)、最小熵 H<sub>∞</sub>、二阶 Rényi 熵 H<sub>2</sub>、KL 散度、总变差距离 Δ(P,Q) 并检验 Pinsker 不等式，同时生成最优 Huffman 前缀码树与 Kraft 和检验。</p>' +
      '<div class="lab-controls">' +
      '<label>分布 P:<input id="itP" type="text" value="0.5, 0.25, 0.125, 0.125" style="width:210px"></label>' +
      '<label>对照 Q:<input id="itQ" type="text" value="0.25, 0.25, 0.25, 0.25" style="width:210px"></label>' +
      '<button id="itRun" class="btn btn-primary btn-sm" type="button">计算与建树</button>' +
      '</div>' +
      '<div class="chips" style="margin-bottom:12px">' +
      '<button class="chip" data-ip="0.5, 0.25, 0.125, 0.125" data-iq="0.25, 0.25, 0.25, 0.25" type="button">二进分布 (E[L]=H 紧界)</button>' +
      '<button class="chip" data-ip="0.4, 0.2, 0.2, 0.1, 0.1" data-iq="0.2, 0.2, 0.2, 0.2, 0.2" type="button">5 符号典型 Huffman</button>' +
      '<button class="chip" data-ip="0.8, 0.2" data-iq="0.5, 0.5" type="button">Bern(0.2) vs 均匀</button>' +
      '<button class="chip" data-ip="0.9, 0.05, 0.03, 0.02" data-iq="0.25, 0.25, 0.25, 0.25" type="button">高度偏斜分布</button>' +
      '</div>' +
      '<div id="itStats" class="stat-strip" style="margin-bottom:12px"></div>' +
      '<div class="lab-grid-2"><div id="itTree" class="lab-stage"></div><div id="itTable" class="lab-stage"></div></div>';

    function run() {
      var rawP = parseNums(el.querySelector('#itP').value).filter(function (x) { return x > 0; });
      if (!rawP.length) return;
      var sumP = rawP.reduce(function (a, b) { return a + b; }, 0);
      var P = rawP.map(function (x) { return x / sumP; });

      var rawQ = parseNums(el.querySelector('#itQ').value);
      var Q = null;
      if (rawQ.length === P.length && rawQ.every(function (x) { return x >= 0; })) {
        var sumQ = rawQ.reduce(function (a, b) { return a + b; }, 0);
        if (sumQ > 0) Q = rawQ.map(function (x) { return x / sumQ; });
      }

      var H = 0, sumSq = 0, maxP = 0;
      P.forEach(function (p) { H -= p * log2(p); sumSq += p * p; if (p > maxP) maxP = p; });
      var Hmin = -log2(maxP);
      var H2 = -log2(sumSq);
      var Hmax = log2(P.length);

      var klBits = NaN, tv = NaN, pinskerRHS = NaN;
      if (Q) {
        klBits = 0; tv = 0;
        for (var i = 0; i < P.length; i++) {
          tv += 0.5 * Math.abs(P[i] - Q[i]);
          if (P[i] > 0) klBits += Q[i] > 0 ? P[i] * log2(P[i] / Q[i]) : Infinity;
        }
        pinskerRHS = Math.sqrt(klBits / (2 * Math.LOG2E));
      }

      var huf = buildHuffman(P);
      var avgL = 0, kraft = 0;
      var rows = P.map(function (p, i) {
        var code = huf.codes[i];
        avgL += p * code.length;
        kraft += Math.pow(2, -code.length);
        return '<tr><td><strong>x<sub>' + (i + 1) + '</sub></strong></td><td>' + p.toFixed(4) + '</td><td>' + (-log2(p)).toFixed(3) + '</td><td><code>' + code + '</code></td><td>' + code.length + '</td></tr>';
      }).join('');

      el.querySelector('#itStats').innerHTML =
        '<div class="stat-tile"><strong>' + H.toFixed(4) + ' bit</strong><span>Shannon 熵 H(P)</span></div>' +
        '<div class="stat-tile"><strong>' + avgL.toFixed(4) + ' bit</strong><span>Huffman 均长 E[L] (∈[H, H+1))</span></div>' +
        '<div class="stat-tile"><strong>' + Hmin.toFixed(3) + ' / ' + H2.toFixed(3) + ' / ' + Hmax.toFixed(3) + '</strong><span>H<sub>∞</sub> ≤ H<sub>2</sub> ≤ H ≤ H<sub>0</sub></span></div>' +
        '<div class="stat-tile"><strong>' + (isNaN(klBits) ? '—' : (isFinite(klBits) ? klBits.toFixed(4) + ' bit' : '+∞')) + '</strong><span>D<sub>2</sub>(P∥Q)' + (!isNaN(tv) ? ' · TV=' + tv.toFixed(3) + ' ≤ ' + (isFinite(pinskerRHS) ? pinskerRHS.toFixed(3) : '∞') : '') + '</span></div>';

      el.querySelector('#itTree').innerHTML = '<div style="font-size:12px;color:var(--muted);margin-bottom:6px;text-align:center">最优 Huffman 编码树 (Kraft 和 Σ2<sup>−ℓ</sup> = ' + kraft.toFixed(4) + ')</div>' + renderHuffmanSvg(huf.root);
      el.querySelector('#itTable').innerHTML = '<div class="table-wrap"><table><thead><tr><th>符号</th><th>概率 p</th><th>自信息 −log₂p</th><th>Huffman 码字</th><th>码长 ℓ</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }

    el.querySelector('#itRun').onclick = run;
    Array.prototype.forEach.call(el.querySelectorAll('[data-ip]'), function (b) {
      b.onclick = function () {
        el.querySelector('#itP').value = b.dataset.ip;
        el.querySelector('#itQ').value = b.dataset.iq;
        run();
      };
    });
    run();
  }

  /* ========================================================================
     LAB 4: CONCENTRATION BOUNDS VISUALIZER
     ======================================================================== */
  function exactBinomTail(n, p, q) {
    var kMin = Math.ceil(q * n - 1e-12);
    if (kMin <= 0) return 1;
    if (kMin > n) return 0;
    // Use log-factorial for numerical stability up to n=500
    var logFact = [0];
    for (var i = 1; i <= n; i++) logFact[i] = logFact[i - 1] + Math.log(i);
    var sum = 0;
    for (var k = kMin; k <= n; k++) {
      var lp = logFact[n] - logFact[k] - logFact[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p);
      sum += Math.exp(lp);
    }
    return Math.min(1, sum);
  }

  function mountConcLab(el) {
    el.innerHTML =
      '<p class="lab-desc">对比 n 次独立同分布 Bern(p) 试验的样本均值上尾概率 Pr[X̄ ≥ q]（q &gt; p）：直观感受 Markov (O(1))、Chebyshev (O(1/n)) 与 Hoeffding / Chernoff–Sanov (e<sup>−n·d(q∥p)</sup> 指数衰减) 之间的巨大差距。</p>' +
      '<div class="lab-controls">' +
      '<label>样本量 n:<input id="cbN" type="number" min="10" max="400" value="100" style="width:74px"></label>' +
      '<label>均值 p:<input id="cbP" type="number" step="0.05" min="0.05" max="0.9" value="0.5" style="width:74px"></label>' +
      '<label>阈值 q (&gt;p):<input id="cbQ" type="number" step="0.05" min="0.1" max="0.99" value="0.65" style="width:74px"></label>' +
      '<button id="cbRun" class="btn btn-primary btn-sm" type="button">绘制对比图</button>' +
      '</div>' +
      '<div id="cbStats" class="stat-strip" style="margin-bottom:12px"></div>' +
      '<div id="cbStage" class="lab-stage"></div>';

    function run() {
      var n = Math.max(10, Math.min(400, parseInt(el.querySelector('#cbN').value, 10) || 100));
      var p = Math.max(0.01, Math.min(0.95, parseFloat(el.querySelector('#cbP').value) || 0.5));
      var q = Math.max(p + 0.01, Math.min(0.99, parseFloat(el.querySelector('#cbQ').value) || 0.65));

      var exact = exactBinomTail(n, p, q);
      var markov = Math.min(1, p / q);
      var cheb = Math.min(1, (p * (1 - p)) / (n * (q - p) * (q - p)));
      var hoeff = Math.exp(-2 * n * (q - p) * (q - p));
      var dqp = dKLBinNat(q, p);
      var chernoff = Math.exp(-n * dqp);

      function fmtP(v) { return v < 1e-4 ? v.toExponential(2) : v.toFixed(5); }

      el.querySelector('#cbStats').innerHTML =
        '<div class="stat-tile"><strong>' + fmtP(exact) + '</strong><span>精确二项尾概率</span></div>' +
        '<div class="stat-tile"><strong>' + fmtP(chernoff) + '</strong><span>Chernoff e<sup>−n d(q∥p)</sup> (d=' + dqp.toFixed(4) + ')</span></div>' +
        '<div class="stat-tile"><strong>' + fmtP(hoeff) + '</strong><span>Hoeffding e<sup>−2n(q−p)²</sup></span></div>' +
        '<div class="stat-tile"><strong>' + fmtP(cheb) + '</strong><span>Chebyshev p(1−p)/(nΔ²)</span></div>' +
        '<div class="stat-tile"><strong>' + fmtP(markov) + '</strong><span>Markov p/q (不随 n 降)</span></div>';

      // SVG log10 probability curve from m=10 to n
      var W = 680, H = 260, padL = 56, padR = 24, padT = 22, padB = 34;
      var pts = 24;
      var series = [
        { name: 'Markov', color: '#94a3b8', fn: function (m) { return Math.min(1, p / q); } },
        { name: 'Chebyshev', color: '#f59e0b', fn: function (m) { return Math.min(1, p * (1 - p) / (m * (q - p) * (q - p))); } },
        { name: 'Hoeffding', color: '#8b5cf6', fn: function (m) { return Math.exp(-2 * m * (q - p) * (q - p)); } },
        { name: 'Chernoff-KL', color: '#2563eb', fn: function (m) { return Math.exp(-m * dqp); } },
        { name: 'Exact Tail', color: '#059669', fn: function (m) { return exactBinomTail(m, p, q); } }
      ];
      var minLog = -1;
      var computed = series.map(function (s) {
        var arr = [];
        for (var i = 0; i <= pts; i++) {
          var m = Math.round(10 + (n - 10) * i / pts);
          var val = Math.max(1e-18, s.fn(m));
          var lv = Math.log(val) / Math.LN10;
          if (lv < minLog) minLog = lv;
          arr.push({ m: m, lv: lv });
        }
        return { name: s.name, color: s.color, arr: arr };
      });
      minLog = Math.max(-18, Math.floor(minLog) - 1);

      function sx(m) { return padL + (m - 10) / Math.max(1, n - 10) * (W - padL - padR); }
      function sy(lv) { return padT + (0 - lv) / (0 - minLog) * (H - padT - padB); }

      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:720px;height:auto;display:block;margin:0 auto">';
      // grid
      for (var g = 0; g >= minLog; g -= Math.max(1, Math.ceil(-minLog / 5))) {
        var gy = sy(g);
        svg += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="var(--line)" stroke-dasharray="3,3"/>';
        svg += '<text x="' + (padL - 6) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="10.5" fill="var(--muted)">10^' + g + '</text>';
      }
      svg += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--line-strong)"/>';
      svg += '<text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="var(--muted)">样本量 m（纵轴为 log₁₀ 尾概率）</text>';

      computed.forEach(function (s) {
        var d = s.arr.map(function (pt, idx) {
          return (idx === 0 ? 'M' : 'L') + sx(pt.m).toFixed(1) + ',' + sy(pt.lv).toFixed(1);
        }).join(' ');
        svg += '<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.3"/>';
      });
      svg += '</svg>';
      var legend = '<div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-top:8px;font-size:12px">' +
        series.map(function (s) { return '<span><span style="display:inline-block;width:12px;height:3px;background:' + s.color + ';vertical-align:middle;margin-right:5px"></span>' + s.name + '</span>'; }).join('') +
        '</div>';
      el.querySelector('#cbStage').innerHTML = svg + legend;
    }

    el.querySelector('#cbRun').onclick = run;
    el.querySelector('#cbN').onchange = run;
    el.querySelector('#cbP').onchange = run;
    el.querySelector('#cbQ').onchange = run;
    run();
  }

  /* ========================================================================
     LAB 5: BOOLEAN FUNCTION DFT (WALSH-HADAMARD), INFLUENCE & T_RHO
     ======================================================================== */
  function popcount(x) { var c = 0; while (x) { c += x & 1; x >>= 1; } return c; }

  function mountDftLab(el) {
    var curN = 3;
    var vals = [0, 0, 0, 1, 0, 1, 1, 1]; // Majority-3 on {0,1}^3 -> {0,1}

    el.innerHTML =
      '<p class="lab-desc">交互探索布尔函数 f: {0,1}<sup>n</sup> → {0,1} 的傅里叶展开 f(x) = Σ f̂(a)χ<sub>a</sub>(x)（其中 χ<sub>a</sub>(x)=(−1)<sup>⟨a,x⟩</sup>），实时检验 Parseval 恒等式 Σf̂(a)²=E[f²]、方差 Var[f]=Σ<sub>a≠0</sub>f̂(a)²、坐标影响力 Inf<sub>i</sub>(f) 以及噪音算子 T<sub>ρ</sub>f 的谱衰减 ρ<sup>|a|</sup>f̂(a)。</p>' +
      '<div class="lab-controls">' +
      '<label>预设函数：<select id="dftPreset">' +
      '<option value="maj3">MAJ₃ (3位多数函数, 单调最大总影响)</option>' +
      '<option value="and3">AND₃ (3位与门)</option>' +
      '<option value="or3">OR₃ (3位或门)</option>' +
      '<option value="par3">PARITY₃ (3位奇偶校验, 高频集中)</option>' +
      '<option value="dict3">DICTATOR x₁ (独裁函数)</option>' +
      '<option value="tribes4">TRIBES₂×₂ = (x₁∧x₂)∨(x₃∧x₄) (n=4)</option>' +
      '</select></label>' +
      '<label>噪音相关系数 ρ = <strong id="dftRhoVal">0.60</strong>：<input id="dftRho" type="range" min="0" max="1" step="0.05" value="0.6" style="width:120px"></label>' +
      '</div>' +
      '<div id="dftStats" class="stat-strip" style="margin-bottom:12px"></div>' +
      '<div class="lab-grid-2">' +
      '<div id="dftTruth" class="lab-stage"></div>' +
      '<div id="dftSpec" class="lab-stage"></div>' +
      '</div>';

    function loadPreset(name) {
      if (name === 'tribes4') {
        curN = 4; vals = [];
        for (var m = 0; m < 16; m++) {
          var x1 = (m >> 3) & 1, x2 = (m >> 2) & 1, x3 = (m >> 1) & 1, x4 = m & 1;
          vals.push(((x1 & x2) | (x3 & x4)) ? 1 : 0);
        }
      } else {
        curN = 3; vals = [];
        for (var k = 0; k < 8; k++) {
          var b1 = (k >> 2) & 1, b2 = (k >> 1) & 1, b3 = k & 1;
          if (name === 'maj3') vals.push((b1 + b2 + b3) >= 2 ? 1 : 0);
          else if (name === 'and3') vals.push((b1 & b2 & b3) ? 1 : 0);
          else if (name === 'or3') vals.push((b1 | b2 | b3) ? 1 : 0);
          else if (name === 'par3') vals.push((b1 ^ b2 ^ b3));
          else if (name === 'dict3') vals.push(b1);
        }
      }
      renderAll();
    }

    function renderAll() {
      var N = 1 << curN;
      var rho = parseFloat(el.querySelector('#dftRho').value);
      el.querySelector('#dftRhoVal').textContent = rho.toFixed(2);

      // Compute Fourier coefficients fhat(a) = (1/2^n) sum_x f(x) (-1)^<a,x>
      var fhat = [];
      for (var a = 0; a < N; a++) {
        var s = 0;
        for (var x = 0; x < N; x++) {
          var sign = (popcount(a & x) % 2 === 0) ? 1 : -1;
          s += vals[x] * sign;
        }
        fhat.push(s / N);
      }

      // Parseval, Var, Influences, Noise Stability
      var parseval = 0, ef2 = 0, varF = 0, stab = 0;
      for (var i = 0; i < N; i++) {
        ef2 += vals[i] * vals[i] / N;
        parseval += fhat[i] * fhat[i];
        if (i > 0) varF += fhat[i] * fhat[i];
        stab += Math.pow(rho, popcount(i)) * fhat[i] * fhat[i];
      }

      var infs = [];
      for (var bit = 0; bit < curN; bit++) {
        var mask = 1 << (curN - 1 - bit);
        var diff = 0;
        for (var xx = 0; xx < N; xx++) if (vals[xx] !== vals[xx ^ mask]) diff++;
        infs.push(diff / N);
      }
      var totalInf = infs.reduce(function (a, b) { return a + b; }, 0);

      el.querySelector('#dftStats').innerHTML =
        '<div class="stat-tile"><strong>E[f] = ' + fhat[0].toFixed(3) + '</strong><span>零频系数 f̂(0)</span></div>' +
        '<div class="stat-tile"><strong>Var = ' + varF.toFixed(4) + '</strong><span>Σ<sub>a≠0</sub> f̂(a)² (Parseval=' + parseval.toFixed(3) + ')</span></div>' +
        '<div class="stat-tile"><strong>I(f) = ' + totalInf.toFixed(3) + '</strong><span>总影响力 Σ Inf<sub>i</sub>(f)</span></div>' +
        '<div class="stat-tile"><strong>⟨f,T<sub>ρ</sub>f⟩ = ' + stab.toFixed(4) + '</strong><span>噪音稳定性 Σ ρ<sup>|a|</sup>f̂(a)²</span></div>';

      // Clickable truth table
      var tHtml = '<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">点击真值按钮可自定义修改 f(x)：</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px">';
      for (var u = 0; u < N; u++) {
        var bits = u.toString(2);
        while (bits.length < curN) bits = '0' + bits;
        tHtml += '<button type="button" class="btn btn-sm' + (vals[u] ? ' btn-primary' : ' btn-ghost') + '" data-flip="' + u + '">f(' + bits + ')=' + vals[u] + '</button>';
      }
      tHtml += '</div><div style="margin-top:12px;font-size:12.5px"><strong>各坐标影响力 Inf<sub>i</sub>(f)：</strong>' +
        infs.map(function (v, idx) { return 'Inf<sub>' + (idx + 1) + '</sub>=' + v.toFixed(3); }).join(' · ') + '</div>';
      el.querySelector('#dftTruth').innerHTML = tHtml;

      // Fourier spectrum bars
      var maxAbs = Math.max(0.01, Math.max.apply(null, fhat.map(Math.abs)));
      var sHtml = '<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">傅里叶系数 f̂(a) 与 噪音衰减后 T<sub>ρ</sub>f̂(a) = ρ<sup>|a|</sup>f̂(a)：</div>';
      for (var j = 0; j < N; j++) {
        if (Math.abs(fhat[j]) < 1e-9 && N > 8) continue;
        var aStr = j.toString(2);
        while (aStr.length < curN) aStr = '0' + aStr;
        var pct = Math.abs(fhat[j]) / maxAbs * 100;
        var after = Math.pow(rho, popcount(j)) * fhat[j];
        var col = fhat[j] >= 0 ? 'var(--accent)' : 'var(--rose)';
        sHtml += '<div class="bar-row"><span class="bar-label">a=' + aStr + '</span>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' + pct.toFixed(1) + '%;background:' + col + '"></div></div>' +
          '<span class="bar-val">' + fhat[j].toFixed(3) + ' → ' + after.toFixed(3) + '</span></div>';
      }
      el.querySelector('#dftSpec').innerHTML = sHtml;

      Array.prototype.forEach.call(el.querySelectorAll('[data-flip]'), function (b) {
        b.onclick = function () {
          var idx = Number(b.dataset.flip);
          vals[idx] = 1 - vals[idx];
          renderAll();
        };
      });
    }

    el.querySelector('#dftPreset').onchange = function () { loadPreset(this.value); };
    el.querySelector('#dftRho').oninput = renderAll;
    loadPreset('maj3');
  }

  /* ========================================================================
     LAB 6: MARKOV CHAIN EVOLUTION & MIXING TIME VISUALIZER
     ======================================================================== */
  var MC_PRESETS = {
    lazyC6: {
      name: '6-环 C₆ 上的 Lazy 随机游走（无周期、可逆）',
      labels: ['0', '1', '2', '3', '4', '5'],
      P: [
        [0.5, 0.25, 0, 0, 0, 0.25],
        [0.25, 0.5, 0.25, 0, 0, 0],
        [0, 0.25, 0.5, 0.25, 0, 0],
        [0, 0, 0.25, 0.5, 0.25, 0],
        [0, 0, 0, 0.25, 0.5, 0.25],
        [0.25, 0, 0, 0, 0.25, 0.5]
      ],
      pi: [1/6, 1/6, 1/6, 1/6, 1/6, 1/6],
      mu0: [1, 0, 0, 0, 0, 0]
    },
    periodicC6: {
      name: '6-环 C₆ 简单随机游走（二分图周期 T=2，不收敛！）',
      labels: ['0', '1', '2', '3', '4', '5'],
      P: [
        [0, 0.5, 0, 0, 0, 0.5],
        [0.5, 0, 0.5, 0, 0, 0],
        [0, 0.5, 0, 0.5, 0, 0],
        [0, 0, 0.5, 0, 0.5, 0],
        [0, 0, 0, 0.5, 0, 0.5],
        [0.5, 0, 0, 0, 0.5, 0]
      ],
      pi: [1/6, 1/6, 1/6, 1/6, 1/6, 1/6],
      mu0: [1, 0, 0, 0, 0, 0]
    },
    ehrenfest: {
      name: 'Lazy Ehrenfest 球盒模型 (N=4 球，平稳为 Bin(4, 1/2))',
      labels: ['0球', '1球', '2球', '3球', '4球'],
      P: [
        [0.5, 0.5, 0, 0, 0],
        [0.125, 0.5, 0.375, 0, 0],
        [0, 0.25, 0.5, 0.25, 0],
        [0, 0, 0.375, 0.5, 0.125],
        [0, 0, 0, 0.5, 0.5]
      ],
      pi: [1/16, 4/16, 6/16, 4/16, 1/16],
      mu0: [1, 0, 0, 0, 0]
    },
    birthDeath: {
      name: '生灭链 Birth-Death (向右偏 p=0.6, 向左 q=0.4)',
      labels: ['S0', 'S1', 'S2', 'S3', 'S4'],
      P: [
        [0.4, 0.6, 0, 0, 0],
        [0.4, 0, 0.6, 0, 0],
        [0, 0.4, 0, 0.6, 0],
        [0, 0, 0.4, 0, 0.6],
        [0, 0, 0, 0.4, 0.6]
      ],
      pi: [16/211, 24/211, 36/211, 54/211, 81/211],
      mu0: [1, 0, 0, 0, 0]
    }
  };

  function mulVecMat(v, P) {
    var n = v.length, out = new Array(n).fill(0);
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) out[j] += v[i] * P[i][j];
    return out;
  }
  function tvDist(a, b) {
    var s = 0;
    for (var i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]);
    return 0.5 * s;
  }

  function mountMarkovLab(el) {
    el.innerHTML =
      '<p class="lab-desc">观察初始分布 μ₀ 经 t 步转移后的分布 μ<sub>t</sub> = μ₀P<sup>t</sup> 如何逼近平稳分布 π，检验细致平衡条件 π(x)P(x,y) = π(y)P(y,x)，并用总变差距离 Δ<sub>TV</sub>(μ<sub>t</sub>, π) 曲线对比「有周期不收敛」与「Lazy 修复后指数混合」。</p>' +
      '<div class="lab-controls">' +
      '<label>选择链：<select id="mcSel">' +
      Object.keys(MC_PRESETS).map(function (k) { return '<option value="' + k + '">' + MC_PRESETS[k].name + '</option>'; }).join('') +
      '</select></label>' +
      '<label>步数 t = <strong id="mcTVal">6</strong>：<input id="mcT" type="range" min="0" max="40" value="6" style="width:140px"></label>' +
      '<button id="mcStep" class="btn btn-primary btn-sm" type="button">+1 步</button>' +
      '<button id="mcReset" class="btn btn-ghost btn-sm" type="button">重置 t=0</button>' +
      '</div>' +
      '<div id="mcStats" class="stat-strip" style="margin-bottom:12px"></div>' +
      '<div class="lab-grid-2">' +
      '<div id="mcBars" class="lab-stage"></div>' +
      '<div id="mcCurve" class="lab-stage"></div>' +
      '</div>';

    function run() {
      var chain = MC_PRESETS[el.querySelector('#mcSel').value];
      var t = parseInt(el.querySelector('#mcT').value, 10) || 0;
      el.querySelector('#mcTVal').textContent = t;

      // Check detailed balance
      var maxDBErr = 0;
      var n = chain.pi.length;
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
        var err = Math.abs(chain.pi[i] * chain.P[i][j] - chain.pi[j] * chain.P[j][i]);
        if (err > maxDBErr) maxDBErr = err;
      }

      // Evolve up to max(40, t)
      var hist = [chain.mu0.slice()];
      var tvs = [tvDist(chain.mu0, chain.pi)];
      for (var s = 1; s <= 40; s++) {
        var nxt = mulVecMat(hist[s - 1], chain.P);
        hist.push(nxt);
        tvs.push(tvDist(nxt, chain.pi));
      }
      var cur = hist[t];
      var curTv = tvs[t];
      var tMix = tvs.findIndex(function (d) { return d <= 0.25; });

      el.querySelector('#mcStats').innerHTML =
        '<div class="stat-tile"><strong>Δ<sub>TV</sub>(t=' + t + ') = ' + curTv.toFixed(4) + '</strong><span>当前总变差距离</span></div>' +
        '<div class="stat-tile"><strong>' + (tMix === -1 ? '> 40 (或不收敛)' : 't = ' + tMix) + '</strong><span>从 μ₀ 达 ε=1/4 步数</span></div>' +
        '<div class="stat-tile"><strong>' + (maxDBErr < 1e-6 ? '满足 (可逆链)' : '不满足') + '</strong><span>细致平衡 π(x)P(x,y)=π(y)P(y,x)</span></div>';

      // Distribution bars comparing cur vs pi
      var bHtml = '<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">当前分布 μ<sub>' + t + '</sub>（紫条） vs 平稳分布 π（灰数字）</div>';
      chain.labels.forEach(function (lb, idx) {
        bHtml += '<div class="bar-row"><span class="bar-label">' + lb + '</span>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' + (cur[idx] * 100).toFixed(1) + '%;background:var(--accent)"></div></div>' +
          '<span class="bar-val">' + cur[idx].toFixed(3) + ' <span class="muted">/ ' + chain.pi[idx].toFixed(3) + '</span></span></div>';
      });
      el.querySelector('#mcBars').innerHTML = bHtml;

      // SVG TV curve
      var W = 380, H = 200, pL = 38, pR = 14, pT = 16, pB = 28;
      function sx(k) { return pL + (k / 40) * (W - pL - pR); }
      function sy(v) { return pT + (1 - v) * (H - pT - pB); }
      var path = tvs.map(function (v, k) { return (k === 0 ? 'M' : 'L') + sx(k).toFixed(1) + ',' + sy(v).toFixed(1); }).join(' ');
      var y25 = sy(0.25);
      var svg = '<div style="font-size:12.5px;color:var(--muted);margin-bottom:6px">总变差距离 Δ<sub>TV</sub>(μ₀P<sup>t</sup>, π) 随步数 t 变化（虚线 ε=0.25）</div>' +
        '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto">' +
        '<line x1="' + pL + '" y1="' + y25 + '" x2="' + (W - pR) + '" y2="' + y25 + '" stroke="var(--emerald)" stroke-dasharray="4,3"/>' +
        '<text x="' + (pL - 4) + '" y="' + (y25 + 4) + '" text-anchor="end" font-size="10" fill="var(--emerald)">0.25</text>' +
        '<line x1="' + pL + '" y1="' + sy(0) + '" x2="' + (W - pR) + '" y2="' + sy(0) + '" stroke="var(--line-strong)"/>' +
        '<path d="' + path + '" fill="none" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<circle cx="' + sx(t).toFixed(1) + '" cy="' + sy(curTv).toFixed(1) + '" r="4.5" fill="var(--rose)"/>' +
        '<text x="' + (W / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10.5" fill="var(--muted)">步数 t (0 → 40)</text>' +
        '</svg>';
      el.querySelector('#mcCurve').innerHTML = svg;
    }

    el.querySelector('#mcSel').onchange = run;
    el.querySelector('#mcT').oninput = run;
    el.querySelector('#mcStep').onclick = function () {
      var sl = el.querySelector('#mcT');
      sl.value = Math.min(40, Number(sl.value) + 1);
      run();
    };
    el.querySelector('#mcReset').onclick = function () { el.querySelector('#mcT').value = 0; run(); };
    run();
  }

  /* ========================================================================
     LAB SHELL & TAB ROUTER
     ======================================================================== */
  var LABS = [
    { id: 'info', label: '① 熵、KL 与 Huffman', mount: mountInfoLab },
    { id: 'conc', label: '② 集中不等式对比', mount: mountConcLab },
    { id: 'dft', label: '③ 布尔 DFT 与影响力', mount: mountDftLab },
    { id: 'markov', label: '④ 马尔可夫链混合时间', mount: mountMarkovLab },
    { id: 'logic', label: '⑤ 命题逻辑真值表', mount: mountLogicLab },
    { id: 'number', label: '⑥ 数论、CRT 与 ℤₙˣ', mount: mountNumberLab }
  ];
  var activeLab = 'info';

  function renderLabsView(host) {
    host.innerHTML =
      '<section class="hero-banner">' +
      '<span class="eyebrow">INTERACTIVE DISCRETE MATH LABS · 零依赖离线实验室</span>' +
      '<h1>6 大互动离散数学实验室<small>动手调参数，把抽象定理变直观</small></h1>' +
      '<p class="hero-intro">学离散数学最怕“看符号像天书”。这 6 个交互工具全部纯前端离线运行，让你亲眼看到 Huffman 树如何构造、Chernoff 指数界如何碾压 Chebyshev、布尔函数谱如何被噪音算子衰减、以及周期马尔可夫链为何振荡不收敛。</p>' +
      '</section>' +
      '<div class="lab-tabs">' +
      LABS.map(function (l) {
        return '<button type="button" class="lab-tab' + (activeLab === l.id ? ' is-active' : '') + '" data-lab="' + l.id + '">' + esc(l.label) + '</button>';
      }).join('') +
      '</div>' +
      '<div id="labPanel" class="lab-panel"></div>';

    var panel = host.querySelector('#labPanel');
    var cur = LABS.filter(function (l) { return l.id === activeLab; })[0] || LABS[0];
    cur.mount(panel);

    Array.prototype.forEach.call(host.querySelectorAll('.lab-tab'), function (b) {
      b.onclick = function () {
        activeLab = b.dataset.lab;
        renderLabsView(host);
      };
    });
  }

  window.DM_LABS = { render: renderLabsView };
})();
