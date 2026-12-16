/* ==========================================================================
   labs.js — 6 Interactive Zero-Dependency DSA Visualizers & Exam Dry-Run Labs
   1. AVL Tree Rotation SVG Visualizer (hw12 exact bf = hR - hL)
   2. m-Order B-Tree Split & Delete SVG Visualizer (hw11 exact rules)
   3. Hash Table Probing & Exact Rational ASL Calculator (hw10)
   4. KMP next / Border Chain / Period Analyzer (02406, 01961, 31810)
   5. External Sort: Replacement Selection + k-way Optimal Merge Tree (hw9)
   6. Internal Sort Pass-by-Pass Tracer (Lomuto, Shell, Heap, LSD Radix, Merge)
   ========================================================================== */

(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(n, d) {
    var g = gcd(n, d);
    return (n / g) + '/' + (d / g) + ' (' + (n / d).toFixed(4) + ')';
  }
  function parseNums(str) {
    return (str || '').split(/[\s,，;；]+/).map(Number).filter(function (x) { return !isNaN(x); });
  }

  /* ========================================================================
     LAB 1: AVL TREE VISUALIZER (bf = hR - hL, empty = 0, leaf = 1)
     ======================================================================== */
  function cloneAVL(n) {
    if (!n) return null;
    return { v: n.v, h: n.h, bf: n.bf, hi: n.hi || '', l: cloneAVL(n.l), r: cloneAVL(n.r) };
  }
  function hAVL(n) { return n ? n.h : 0; }
  function updAVL(n) {
    if (!n) return;
    n.h = 1 + Math.max(hAVL(n.l), hAVL(n.r));
    n.bf = hAVL(n.r) - hAVL(n.l);
  }
  function rotR(y) {
    var x = y.l; y.l = x.r; x.r = y;
    updAVL(y); updAVL(x);
    return x;
  }
  function rotL(x) {
    var y = x.r; x.r = y.l; y.l = x;
    updAVL(x); updAVL(y);
    return y;
  }
  function buildAVLTrace(inserts, deletes) {
    var root = null;
    var steps = [];
    function insertRec(node, val, log) {
      if (!node) return { v: val, h: 1, bf: 0, l: null, r: null, hi: 'new' };
      if (val < node.v) node.l = insertRec(node.l, val, log);
      else if (val > node.v) node.r = insertRec(node.r, val, log);
      else return node;
      updAVL(node);
      if (node.bf === -2) {
        if (node.l.bf <= 0) {
          log.push('危急结点 ' + node.v + ' (bf=-2) → LL 型：右旋 ' + node.v);
          node = rotR(node); node.hi = 'rot';
        } else {
          log.push('危急结点 ' + node.v + ' (bf=-2) → LR 型：先左旋 ' + node.l.v + '，再右旋 ' + node.v);
          node.l = rotL(node.l); node = rotR(node); node.hi = 'rot';
        }
      } else if (node.bf === 2) {
        if (node.r.bf >= 0) {
          log.push('危急结点 ' + node.v + ' (bf=+2) → RR 型：左旋 ' + node.v);
          node = rotL(node); node.hi = 'rot';
        } else {
          log.push('危急结点 ' + node.v + ' (bf=+2) → RL 型：先右旋 ' + node.r.v + '，再左旋 ' + node.v);
          node.r = rotR(node.r); node = rotL(node); node.hi = 'rot';
        }
      }
      return node;
    }
    function clearHi(n) { if (!n) return; n.hi = ''; clearHi(n.l); clearHi(n.r); }
    function deleteRec(node, val, log) {
      if (!node) return null;
      if (val < node.v) node.l = deleteRec(node.l, val, log);
      else if (val > node.v) node.r = deleteRec(node.r, val, log);
      else {
        if (!node.l || !node.r) {
          node = node.l || node.r;
        } else {
          var succ = node.r;
          while (succ.l) succ = succ.l;
          log.push('用中序后继 ' + succ.v + ' 顶替 ' + node.v);
          node.v = succ.v;
          node.r = deleteRec(node.r, succ.v, log);
        }
      }
      if (!node) return null;
      updAVL(node);
      if (node.bf === -2) {
        if (node.l.bf <= 0) {
          log.push('删除后危急 ' + node.v + ' (bf=-2) → LL 右旋 ' + node.v);
          node = rotR(node); node.hi = 'rot';
        } else {
          log.push('删除后危急 ' + node.v + ' (bf=-2) → LR 双旋');
          node.l = rotL(node.l); node = rotR(node); node.hi = 'rot';
        }
      } else if (node.bf === 2) {
        if (node.r.bf >= 0) {
          log.push('删除后危急 ' + node.v + ' (bf=+2) → RR 左旋 ' + node.v);
          node = rotL(node); node.hi = 'rot';
        } else {
          log.push('删除后危急 ' + node.v + ' (bf=+2) → RL 双旋');
          node.r = rotR(node.r); node = rotL(node); node.hi = 'rot';
        }
      }
      return node;
    }

    inserts.forEach(function (v) {
      clearHi(root);
      var log = [];
      root = insertRec(root, v, log);
      steps.push({
        op: '插入 ' + v,
        msg: log.length ? log.join('；') : '插入 ' + v + '，全树平衡无需旋转（树高 ' + hAVL(root) + '）',
        tree: cloneAVL(root),
        rotated: log.length > 0
      });
    });
    (deletes || []).forEach(function (v) {
      clearHi(root);
      var log = [];
      root = deleteRec(root, v, log);
      steps.push({
        op: '删除 ' + v,
        msg: log.length ? log.join('；') : '删除 ' + v + '，无需旋转（树高 ' + hAVL(root) + '）',
        tree: cloneAVL(root),
        rotated: log.length > 0
      });
    });
    return steps;
  }

  function renderAVLSVG(root) {
    if (!root) return '<div class="muted" style="padding:36px;text-align:center">空树</div>';
    var pos = [];
    var idx = 0;
    function inorder(n, depth) {
      if (!n) return;
      inorder(n.l, depth + 1);
      n._x = idx++;
      n._y = depth;
      pos.push(n);
      inorder(n.r, depth + 1);
    }
    inorder(root, 0);
    var maxD = pos.reduce(function (m, n) { return Math.max(m, n._y); }, 0);
    var gapX = Math.max(46, Math.min(72, Math.floor(680 / Math.max(pos.length, 1))));
    var w = Math.max(360, pos.length * gapX + 60);
    var h = (maxD + 1) * 74 + 44;
    function cx(n) { return 36 + n._x * gapX; }
    function cy(n) { return 38 + n._y * 72; }

    var edges = '';
    pos.forEach(function (n) {
      if (n.l) edges += '<line x1="' + cx(n) + '" y1="' + cy(n) + '" x2="' + cx(n.l) + '" y2="' + cy(n.l) + '" stroke="var(--line-strong)" stroke-width="2"/>';
      if (n.r) edges += '<line x1="' + cx(n) + '" y1="' + cy(n) + '" x2="' + cx(n.r) + '" y2="' + cy(n.r) + '" stroke="var(--line-strong)" stroke-width="2"/>';
    });
    var nodes = pos.map(function (n) {
      var fill = n.hi === 'rot' ? 'var(--rose-soft)' : (n.hi === 'new' ? 'var(--accent-soft)' : 'var(--surface)');
      var stroke = n.hi === 'rot' ? 'var(--rose)' : (n.hi === 'new' ? 'var(--accent)' : 'var(--ink-2)');
      var bfStr = (n.bf > 0 ? '+' : '') + n.bf;
      return '<g>' +
        '<circle cx="' + cx(n) + '" cy="' + cy(n) + '" r="20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>' +
        '<text x="' + cx(n) + '" y="' + (cy(n) + 5) + '" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)" font-family="var(--mono)">' + n.v + '</text>' +
        '<text x="' + (cx(n) + 23) + '" y="' + (cy(n) - 10) + '" font-size="11" font-weight="700" fill="' + (n.bf === 0 ? 'var(--emerald)' : 'var(--amber)') + '" font-family="var(--mono)">' + bfStr + '</text>' +
        '</g>';
    }).join('');
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" style="display:block;margin:0 auto">' + edges + nodes + '</svg>';
  }

  /* ========================================================================
     LAB 2: m-ORDER B-TREE VISUALIZER (hw11 exact rules: split at floor(m/2))
     ======================================================================== */
  function cloneBT(n) {
    if (!n) return null;
    return { keys: n.keys.slice(), ch: n.ch.map(cloneBT), hi: n.hi || false };
  }
  function buildBTreeTrace(order, inserts, deletes) {
    var m = Math.max(3, Math.min(6, order));
    var minK = Math.ceil(m / 2) - 1;
    var root = { keys: [], ch: [] };
    var steps = [];

    function clearHi(n) { n.hi = false; n.ch.forEach(clearHi); }
    function insertRec(node, k, log) {
      if (!node.ch.length) {
        var i = 0;
        while (i < node.keys.length && node.keys[i] < k) i++;
        if (node.keys[i] === k) return null;
        node.keys.splice(i, 0, k);
        node.hi = true;
      } else {
        var ci = 0;
        while (ci < node.keys.length && k > node.keys[ci]) ci++;
        if (node.keys[ci] === k) return null;
        var split = insertRec(node.ch[ci], k, log);
        if (split) {
          node.keys.splice(ci, 0, split.up);
          node.ch.splice(ci, 1, split.left, split.right);
          node.hi = true;
        }
      }
      if (node.keys.length >= m) {
        // hw11 rule for m=4: promote index 2 (3rd key) -> left 2, right 1; generally Math.floor(m/2)
        var mid = Math.floor(m / 2);
        var up = node.keys[mid];
        var left = { keys: node.keys.slice(0, mid), ch: node.ch.length ? node.ch.slice(0, mid + 1) : [], hi: true };
        var right = { keys: node.keys.slice(mid + 1), ch: node.ch.length ? node.ch.slice(mid + 1) : [], hi: true };
        log.push('上溢 [' + node.keys.join(',') + '] → 上移 ' + up + '，分裂为 [' + left.keys.join(',') + '] 与 [' + right.keys.join(',') + ']');
        return { up: up, left: left, right: right };
      }
      return null;
    }

    function fixUnderflow(parent, idx, log) {
      var child = parent.ch[idx];
      if (child.keys.length >= minK) return;
      var leftSib = idx > 0 ? parent.ch[idx - 1] : null;
      var rightSib = idx + 1 < parent.ch.length ? parent.ch[idx + 1] : null;
      if (leftSib && leftSib.keys.length > minK) {
        var sep = parent.keys[idx - 1];
        var borrowed = leftSib.keys.pop();
        child.keys.unshift(sep);
        parent.keys[idx - 1] = borrowed;
        if (leftSib.ch.length) child.ch.unshift(leftSib.ch.pop());
        child.hi = true;
        log.push('向左兄弟借 ' + borrowed + '（父分界码 ' + sep + ' 下移）');
      } else if (rightSib && rightSib.keys.length > minK) {
        var sepR = parent.keys[idx];
        var borrowedR = rightSib.keys.shift();
        child.keys.push(sepR);
        parent.keys[idx] = borrowedR;
        if (rightSib.ch.length) child.ch.push(rightSib.ch.shift());
        child.hi = true;
        log.push('向右兄弟借 ' + borrowedR + '（父分界码 ' + sepR + ' 下移）');
      } else if (leftSib) {
        var mSep = parent.keys.splice(idx - 1, 1)[0];
        leftSib.keys = leftSib.keys.concat([mSep], child.keys);
        leftSib.ch = leftSib.ch.concat(child.ch);
        parent.ch.splice(idx, 1);
        leftSib.hi = true;
        log.push('与左兄弟及父分界码 ' + mSep + ' 合并为 [' + leftSib.keys.join(',') + ']');
      } else if (rightSib) {
        var mSepR = parent.keys.splice(idx, 1)[0];
        child.keys = child.keys.concat([mSepR], rightSib.keys);
        child.ch = child.ch.concat(rightSib.ch);
        parent.ch.splice(idx + 1, 1);
        child.hi = true;
        log.push('与右兄弟及父分界码 ' + mSepR + ' 合并为 [' + child.keys.join(',') + ']');
      }
    }

    function deleteRec(node, k, log) {
      var idx = 0;
      while (idx < node.keys.length && node.keys[idx] < k) idx++;
      if (idx < node.keys.length && node.keys[idx] === k) {
        if (!node.ch.length) {
          node.keys.splice(idx, 1);
          log.push('叶结点直接删除 ' + k);
        } else {
          var cur = node.ch[idx + 1];
          while (cur.ch.length) cur = cur.ch[0];
          var succ = cur.keys[0];
          log.push('内部关键码 ' + k + ' 与后继 ' + succ + ' 对换');
          node.keys[idx] = succ;
          deleteRec(node.ch[idx + 1], succ, log);
          fixUnderflow(node, idx + 1, log);
        }
      } else if (node.ch.length) {
        deleteRec(node.ch[idx], k, log);
        fixUnderflow(node, idx, log);
      }
    }

    inserts.forEach(function (k) {
      clearHi(root);
      var log = [];
      var sp = insertRec(root, k, log);
      if (sp) {
        root = { keys: [sp.up], ch: [sp.left, sp.right], hi: true };
        log.push('根结点分裂，树高 +1，新根 [' + sp.up + ']');
      }
      steps.push({
        op: '插入 ' + k,
        msg: log.length ? log.join('；') : '插入 ' + k + '，未发生溢出',
        tree: cloneBT(root),
        event: log.length > 0
      });
    });

    (deletes || []).forEach(function (k) {
      clearHi(root);
      var log = [];
      deleteRec(root, k, log);
      if (root.keys.length === 0 && root.ch.length === 1) {
        root = root.ch[0];
        log.push('原根变空，树高 -1');
      }
      steps.push({
        op: '删除 ' + k,
        msg: log.join('；') || '未找到 ' + k,
        tree: cloneBT(root),
        event: true
      });
    });
    return steps;
  }

  function renderBTreeSVG(root) {
    if (!root || !root.keys.length) return '<div class="muted" style="padding:36px;text-align:center">空树</div>';
    var levels = [];
    function measure(n, d) {
      if (!levels[d]) levels[d] = [];
      n._w = Math.max(44, n.keys.length * 30 + 16);
      levels[d].push(n);
      n.ch.forEach(function (c) { measure(c, d + 1); });
    }
    measure(root, 0);
    function calcSubW(n) {
      if (!n.ch.length) { n._sw = n._w + 18; return n._sw; }
      var sum = n.ch.reduce(function (s, c) { return s + calcSubW(c); }, 0);
      n._sw = Math.max(n._w + 18, sum);
      return n._sw;
    }
    var totalW = Math.max(460, calcSubW(root) + 40);
    function layout(n, x0, d) {
      n._cx = x0 + n._sw / 2;
      n._cy = 34 + d * 76;
      var cur = x0 + (n._sw - n.ch.reduce(function (s, c) { return s + c._sw; }, 0)) / 2;
      n.ch.forEach(function (c) { layout(c, cur, d + 1); cur += c._sw; });
    }
    layout(root, 20, 0);
    var totalH = levels.length * 76 + 34;

    var edges = '', nodes = '';
    function draw(n) {
      n.ch.forEach(function (c, i) {
        var sx = n._cx - n._w / 2 + (n._w / Math.max(1, n.ch.length - 1)) * i;
        if (n.ch.length === 1) sx = n._cx;
        edges += '<line x1="' + sx + '" y1="' + (n._cy + 16) + '" x2="' + c._cx + '" y2="' + (c._cy - 16) + '" stroke="var(--line-strong)" stroke-width="1.8"/>';
        draw(c);
      });
      var fill = n.hi ? 'var(--accent-soft)' : 'var(--surface)';
      var stroke = n.hi ? 'var(--accent)' : 'var(--ink-2)';
      nodes += '<g>' +
        '<rect x="' + (n._cx - n._w / 2) + '" y="' + (n._cy - 16) + '" width="' + n._w + '" height="32" rx="7" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
        '<text x="' + n._cx + '" y="' + (n._cy + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" font-family="var(--mono)">' + n.keys.join(' | ') + '</text>' +
        '</g>';
    }
    draw(root);
    return '<svg width="' + totalW + '" height="' + totalH + '" viewBox="0 0 ' + totalW + ' ' + totalH + '" style="display:block;margin:0 auto">' + edges + nodes + '</svg>';
  }

  /* ========================================================================
     LAB 3: HASH TABLE PROBING & EXACT ASL CALCULATOR
     ======================================================================== */
  function runHashSim(method, M, keys, h2Base) {
    M = Math.max(3, Math.min(31, M));
    h2Base = Math.max(2, h2Base || 7);
    var trace = [];
    var succProbes = 0;

    if (method === 'chain') {
      var chains = Array.from({ length: M }, function () { return []; });
      keys.forEach(function (k) {
        var idx = ((k % M) + M) % M;
        chains[idx].push(k);
        var p = chains[idx].length;
        succProbes += p;
        trace.push({ k: k, h0: idx, seq: [idx], pos: idx, probes: p });
      });
      var failProbes = 0;
      for (var i = 0; i < M; i++) failProbes += chains[i].length;
      var alpha = keys.length / M;
      return {
        method: 'chain', M: M, chains: chains, trace: trace, alpha: alpha,
        aslSucc: frac(succProbes, Math.max(1, keys.length)),
        aslFail: frac(failProbes, M) + '（不计空链判断） / ' + frac(failProbes + M, M) + '（计入空指针）',
        theoSucc: (1 + alpha / 2).toFixed(4),
        theoFail: alpha.toFixed(4)
      };
    }

    var slots = Array(M).fill(null);
    var probeMeta = Array(M).fill(0);
    keys.forEach(function (k) {
      var h1 = ((k % M) + M) % M;
      var h2 = h2Base - (((k % h2Base) + h2Base) % h2Base);
      var seq = [], placed = -1;
      for (var step = 0; step < M; step++) {
        var addr;
        if (method === 'linear') addr = (h1 + step) % M;
        else if (method === 'double') addr = (h1 + step * h2) % M;
        else {
          var off = step === 0 ? 0 : (step % 2 === 1 ? Math.pow(Math.ceil(step / 2), 2) : -Math.pow(step / 2, 2));
          addr = ((h1 + off) % M + M) % M;
        }
        seq.push(addr);
        if (slots[addr] === null) {
          slots[addr] = k;
          probeMeta[addr] = step + 1;
          succProbes += step + 1;
          placed = addr;
          break;
        }
      }
      trace.push({ k: k, h0: h1, h2: method === 'double' ? h2 : null, seq: seq, pos: placed, probes: seq.length });
    });

    // Failure ASL for linear probing: exact count from each slot 0..M-1 until hitting empty slot
    var failTotal = 0;
    var failPerSlot = [];
    for (var s = 0; s < M; s++) {
      var cnt = 1;
      if (method === 'linear') {
        while (cnt <= M && slots[(s + cnt - 1) % M] !== null) cnt++;
      } else {
        cnt = slots[s] === null ? 1 : 2;
      }
      failTotal += cnt;
      failPerSlot.push(cnt);
    }
    var a = keys.length / M;
    var theoS = a < 1 ? (method === 'linear' ? 0.5 * (1 + 1 / (1 - a)) : (-Math.log(1 - a) / a)).toFixed(4) : '∞';
    var theoF = a < 1 ? (method === 'linear' ? 0.5 * (1 + 1 / Math.pow(1 - a, 2)) : (1 / (1 - a))).toFixed(4) : '∞';
    return {
      method: method, M: M, slots: slots, probeMeta: probeMeta, trace: trace, alpha: a,
      aslSucc: frac(succProbes, Math.max(1, keys.length)),
      aslFail: method === 'linear' ? frac(failTotal, M) : '（仅线性探测可按各槽起始位置精确枚举）',
      theoSucc: theoS, theoFail: theoF
    };
  }

  /* ========================================================================
     LAB 4: KMP NEXT / BORDER / PERIOD ANALYZER
     ======================================================================== */
  function analyzeKMP(s) {
    var n = s.length;
    var nxt = Array(n).fill(0);
    var k = 0;
    for (var i = 1; i < n; i++) {
      while (k > 0 && s[i] !== s[k]) k = nxt[k - 1];
      if (s[i] === s[k]) k++;
      nxt[i] = k;
    }
    var borders = [];
    var b = n ? nxt[n - 1] : 0;
    while (b > 0) { borders.push(b); b = nxt[b - 1]; }
    var p = n ? n - nxt[n - 1] : 0;
    var power = (n > 0 && n % p === 0) ? n / p : 1;

    // 01961 periodic prefixes
    var periodicPrefixes = [];
    for (var j = 1; j < n; j++) {
      var L = j + 1, kb = nxt[j];
      if (kb > 0 && L % (L - kb) === 0) periodicPrefixes.push({ L: L, K: L / (L - kb), unit: s.slice(0, L - kb) });
    }
    // 31810 min add chars to become S^k (k>=2)
    var candidates = [{ p: n, cost: n }];
    borders.forEach(function (bd) {
      var cp = n - bd;
      var target = Math.max(2 * cp, Math.ceil(n / cp) * cp);
      candidates.push({ p: cp, cost: target - n, target: target });
    });
    candidates.sort(function (a, b) { return a.cost - b.cost; });
    return { s: s, n: n, nxt: nxt, borders: borders, minPeriod: p, power: power, periodicPrefixes: periodicPrefixes, min31810: candidates[0], candidates: candidates };
  }

  /* ========================================================================
     LAB 5: EXTERNAL SORTING — REPLACEMENT SELECTION & k-WAY OPTIMAL MERGE
     ======================================================================== */
  function runReplacementSelection(seq, M) {
    M = Math.max(2, Math.min(12, M));
    var active = seq.slice(0, M);
    var frozen = [];
    var ptr = M;
    var runs = [];
    var curRun = [];
    var rows = [];
    var runIdx = 1;

    while (active.length || frozen.length) {
      if (!active.length) {
        runs.push(curRun);
        curRun = [];
        runIdx++;
        active = frozen.slice();
        frozen = [];
      }
      active.sort(function (a, b) { return a - b; });
      var out = active.shift();
      curRun.push(out);
      var readVal = ptr < seq.length ? seq[ptr++] : null;
      var isFrozen = '—';
      if (readVal !== null) {
        if (readVal >= out) { active.push(readVal); isFrozen = '否'; }
        else { frozen.push(readVal); isFrozen = '是（冻结）'; }
      }
      rows.push({ run: runIdx, out: out, inp: readVal === null ? '—' : readVal, frozen: isFrozen });
    }
    if (curRun.length) runs.push(curRun);
    return { runs: runs, rows: rows };
  }

  function runOptimalMerge(weights, k) {
    k = Math.max(2, Math.min(8, k));
    var m = weights.length;
    var rem = (m - 1) % (k - 1);
    var dummies = rem === 0 ? 0 : (k - 1 - rem);
    var pool = weights.slice();
    for (var i = 0; i < dummies; i++) pool.push(0);
    var steps = [];
    var wpl = 0;
    while (pool.length > 1) {
      pool.sort(function (a, b) { return a - b; });
      var pick = pool.splice(0, Math.min(k, pool.length));
      var sum = pick.reduce(function (a, b) { return a + b; }, 0);
      wpl += sum;
      steps.push({ pick: pick, sum: sum });
      pool.push(sum);
    }
    return { dummies: dummies, steps: steps, wpl: wpl, io: wpl * 2 };
  }

  /* ========================================================================
     LAB 6: INTERNAL SORT PASS-BY-PASS TRACER
     ======================================================================== */
  function runSortTrace(algo, arr) {
    var a = arr.slice();
    var logs = [];
    if (algo === 'lomuto') {
      var n = a.length, pivot = a[n - 1], i = -1, swaps = 0;
      logs.push('初始序列：[' + a.join(', ') + '] ，轴值 pivot = a[' + (n - 1) + '] = ' + pivot);
      for (var j = 0; j < n - 1; j++) {
        if (a[j] <= pivot) {
          i++;
          if (i !== j) {
            var tmp = a[i]; a[i] = a[j]; a[j] = tmp; swaps++;
            logs.push('交换 (' + i + ', ' + j + ')：[' + a.join(', ') + ']');
          } else {
            logs.push('位置 (' + i + ', ' + j + ') 相同无需实际交换（a[' + j + ']=' + a[j] + ' <= ' + pivot + '）');
          }
        }
      }
      var t2 = a[i + 1]; a[i + 1] = a[n - 1]; a[n - 1] = t2; swaps++;
      logs.push('轴值归位交换 (' + (i + 1) + ', ' + (n - 1) + ')：[' + a.join(', ') + ']');
      logs.push('★ 结论：共 ' + swaps + ' 次实际交换，轴值 ' + pivot + ' 最终落于下标 ' + (i + 1));
    } else if (algo === 'shell') {
      var gaps = [5, 2, 1].filter(function (g) { return g < a.length; });
      if (!gaps.length || gaps[gaps.length - 1] !== 1) gaps.push(1);
      logs.push('初始序列：[' + a.join(', ') + '] ，增量序列 d = ' + gaps.join(', '));
      gaps.forEach(function (d) {
        for (var i = d; i < a.length; i++) {
          var x = a[i], j = i - d;
          while (j >= 0 && a[j] > x) { a[j + d] = a[j]; j -= d; }
          a[j + d] = x;
        }
        logs.push('增量 d = ' + d + ' 排序后：[' + a.join(', ') + ']');
      });
    } else if (algo === 'heap') {
      var sz = a.length;
      function sift(idx, len) {
        while (true) {
          var lg = idx, l = 2 * idx + 1, r = 2 * idx + 2;
          if (l < len && a[l] > a[lg]) lg = l;
          if (r < len && a[r] > a[lg]) lg = r;
          if (lg === idx) break;
          var t = a[idx]; a[idx] = a[lg]; a[lg] = t; idx = lg;
        }
      }
      logs.push('初始数组：[' + a.join(', ') + ']');
      for (var k = Math.floor(sz / 2) - 1; k >= 0; k--) sift(k, sz);
      logs.push('O(n) 自底向上建大根堆完成：[' + a.join(', ') + ']');
      for (var end = sz - 1; end > 0; end--) {
        var t = a[0]; a[0] = a[end]; a[end] = t;
        sift(0, end);
        logs.push('取出堆顶 ' + a[end] + ' 放到下标 ' + end + '，重筛后：[' + a.slice(0, end).join(', ') + ' | ' + a.slice(end).join(', ') + ']');
      }
    } else if (algo === 'radix') {
      var nonNeg = a.map(function (x) { return Math.max(0, Math.floor(x)); });
      var mx = Math.max.apply(null, nonNeg.concat([0]));
      var exp = 1, pass = 1;
      logs.push('初始序列：[' + nonNeg.join(', ') + ']');
      while (Math.floor(mx / exp) > 0) {
        var buckets = Array.from({ length: 10 }, function () { return []; });
        nonNeg.forEach(function (v) { buckets[Math.floor(v / exp) % 10].push(v); });
        var bStr = buckets.map(function (b, idx) { return b.length ? idx + ':[' + b.join(',') + ']' : ''; }).filter(Boolean).join('  ');
        nonNeg = [].concat.apply([], buckets);
        logs.push('第 ' + pass + ' 趟（基位 ' + exp + '）分桶 → ' + bStr);
        logs.push('第 ' + pass + ' 趟收集后 → [' + nonNeg.join(', ') + ']');
        exp *= 10; pass++;
      }
    } else if (algo === 'insert') {
      logs.push('初始序列：[' + a.join(', ') + ']');
      for (var ii = 1; ii < a.length; ii++) {
        var key = a[ii], jj = ii - 1;
        while (jj >= 0 && a[jj] > key) { a[jj + 1] = a[jj]; jj--; }
        a[jj + 1] = key;
        logs.push('第 ' + ii + ' 趟插入 ' + key + '：[' + a.slice(0, ii + 1).join(', ') + ' | ' + a.slice(ii + 1).join(', ') + ']');
      }
    }
    return logs;
  }

  /* ========================================================================
     PUBLIC RENDERER FOR LABS PAGE
     ======================================================================== */
  var activeLab = 'avl';
  var avlState = { steps: [], idx: 0 };
  var btState = { steps: [], idx: 0 };

  function renderLabsView(container) {
    var labsMeta = [
      { id: 'avl', label: '1. AVL 旋转模拟器' },
      { id: 'btree', label: '2. B 树分裂/删除' },
      { id: 'hash', label: '3. 散列与 ASL 计算器' },
      { id: 'kmp', label: '4. KMP / Border / 周期' },
      { id: 'extsort', label: '5. 外排序与最佳归并' },
      { id: 'sort', label: '6. 内排序趟次演练' }
    ];

    container.innerHTML =
      '<section class="hero-banner">' +
      '<span class="eyebrow">Interactive Algorithm Studio · 期末手算大题专攻</span>' +
      '<h1>互动算法可视化实验室<small>6 大手算难点 · 实时演练验证</small></h1>' +
      '<p class="hero-intro">专门针对 PKU 数算 A 期末笔试最易画错、算错的 6 类大题设计：输入任意序列或一键载入 <code>hw8–hw12</code> 原题预设，单步观察每次旋转、分裂、探测与归并，彻底消灭手算差 1 与画图失误。</p>' +
      '</section>' +
      '<div class="lab-tabs" id="labTabs">' +
      labsMeta.map(function (m) {
        return '<button type="button" class="lab-tab' + (activeLab === m.id ? ' is-active' : '') + '" data-lab="' + m.id + '">' + esc(m.label) + '</button>';
      }).join('') +
      '</div>' +
      '<div id="labMount" class="lab-panel"></div>';

    container.querySelector('#labTabs').addEventListener('click', function (e) {
      var btn = e.target.closest('.lab-tab');
      if (!btn) return;
      activeLab = btn.dataset.lab;
      Array.prototype.forEach.call(container.querySelectorAll('.lab-tab'), function (b) {
        b.classList.toggle('is-active', b.dataset.lab === activeLab);
      });
      mountLab(container.querySelector('#labMount'));
    });

    mountLab(container.querySelector('#labMount'));
  }

  function mountLab(el) {
    if (activeLab === 'avl') mountAVL(el);
    else if (activeLab === 'btree') mountBTree(el);
    else if (activeLab === 'hash') mountHash(el);
    else if (activeLab === 'kmp') mountKMP(el);
    else if (activeLab === 'extsort') mountExtSort(el);
    else if (activeLab === 'sort') mountSort(el);
  }

  function mountAVL(el) {
    el.innerHTML =
      '<div class="lab-controls">' +
      '<label>插入序列：<input id="avlIns" type="text" style="width:290px" value="40, 20, 10, 25, 30, 22, 50, 60"></label>' +
      '<label>随后删除：<input id="avlDel" type="text" style="width:110px" value="10, 22"></label>' +
      '<button id="avlRun" class="btn btn-primary btn-sm" type="button">生成步骤</button>' +
      '<button class="btn btn-ghost btn-sm" data-preset="40,20,10,25,30,22,50,60|10,22" type="button">hw12 预设</button>' +
      '<button class="btn btn-ghost btn-sm" data-preset="30,20,10,40,50,25|" type="button">RL 双旋预设</button>' +
      '<button class="btn btn-ghost btn-sm" data-preset="1,2,3,4,5,6,7|" type="button">升序 1..7</button>' +
      '</div>' +
      '<div class="lab-step-bar">' +
      '<div><button id="avlPrev" class="btn btn-sm" type="button">← 上一步</button> <button id="avlNext" class="btn btn-primary btn-sm" type="button">下一步 →</button> <button id="avlEnd" class="btn btn-ghost btn-sm" type="button">跳到终态</button></div>' +
      '<div id="avlStatus" class="lab-status"></div>' +
      '</div>' +
      '<div id="avlStage" class="lab-stage"></div>' +
      '<div id="avlLog" class="lab-log"></div>';

    function run() {
      var ins = parseNums(el.querySelector('#avlIns').value);
      var del = parseNums(el.querySelector('#avlDel').value);
      avlState.steps = buildAVLTrace(ins, del);
      avlState.idx = Math.max(0, avlState.steps.length - 1);
      draw();
    }
    function draw() {
      if (!avlState.steps.length) { el.querySelector('#avlStage').innerHTML = '<div class="muted">请输入数字</div>'; return; }
      var st = avlState.steps[avlState.idx];
      el.querySelector('#avlStatus').textContent = '步骤 ' + (avlState.idx + 1) + ' / ' + avlState.steps.length + ' · ' + st.op + ' — ' + st.msg;
      el.querySelector('#avlStage').innerHTML = renderAVLSVG(st.tree);
      el.querySelector('#avlLog').innerHTML = avlState.steps.map(function (s, i) {
        return '<div style="' + (i === avlState.idx ? 'color:var(--accent);font-weight:700' : '') + '">' + (i + 1) + '. [' + esc(s.op) + '] ' + esc(s.msg) + '</div>';
      }).join('');
    }
    el.querySelector('#avlRun').onclick = run;
    el.querySelector('#avlPrev').onclick = function () { if (avlState.idx > 0) { avlState.idx--; draw(); } };
    el.querySelector('#avlNext').onclick = function () { if (avlState.idx < avlState.steps.length - 1) { avlState.idx++; draw(); } };
    el.querySelector('#avlEnd').onclick = function () { avlState.idx = Math.max(0, avlState.steps.length - 1); draw(); };
    Array.prototype.forEach.call(el.querySelectorAll('[data-preset]'), function (b) {
      b.onclick = function () {
        var p = b.dataset.preset.split('|');
        el.querySelector('#avlIns').value = p[0];
        el.querySelector('#avlDel').value = p[1] || '';
        run();
      };
    });
    run();
  }

  function mountBTree(el) {
    el.innerHTML =
      '<div class="lab-controls">' +
      '<label>阶数 m：<select id="btOrder"><option value="3">3 阶</option><option value="4" selected>4 阶 (hw11)</option><option value="5">5 阶</option></select></label>' +
      '<label>插入：<input id="btIns" type="text" style="width:350px" value="25, 10, 40, 5, 15, 30, 50, 20, 35, 45, 55, 60"></label>' +
      '<label>删除：<input id="btDel" type="text" style="width:140px" value="35, 25, 60, 40"></label>' +
      '<button id="btRun" class="btn btn-primary btn-sm" type="button">运行模拟</button>' +
      '</div>' +
      '<div class="lab-step-bar">' +
      '<div><button id="btPrev" class="btn btn-sm" type="button">← 上一步</button> <button id="btNext" class="btn btn-primary btn-sm" type="button">下一步 →</button> <button id="btInsEnd" class="btn btn-ghost btn-sm" type="button">插完终态</button> <button id="btEnd" class="btn btn-ghost btn-sm" type="button">删完终态</button></div>' +
      '<div id="btStatus" class="lab-status"></div>' +
      '</div>' +
      '<div id="btStage" class="lab-stage"></div>' +
      '<div id="btLog" class="lab-log"></div>';

    var insCount = 0;
    function run() {
      var m = Number(el.querySelector('#btOrder').value);
      var ins = parseNums(el.querySelector('#btIns').value);
      var del = parseNums(el.querySelector('#btDel').value);
      insCount = ins.length;
      btState.steps = buildBTreeTrace(m, ins, del);
      btState.idx = Math.max(0, insCount - 1);
      draw();
    }
    function draw() {
      if (!btState.steps.length) return;
      var st = btState.steps[btState.idx];
      el.querySelector('#btStatus').textContent = '步骤 ' + (btState.idx + 1) + ' / ' + btState.steps.length + ' · ' + st.op + ' — ' + st.msg;
      el.querySelector('#btStage').innerHTML = renderBTreeSVG(st.tree);
      el.querySelector('#btLog').innerHTML = btState.steps.map(function (s, i) {
        return '<div style="' + (i === btState.idx ? 'color:var(--accent);font-weight:700' : '') + '">' + (i + 1) + '. [' + esc(s.op) + '] ' + esc(s.msg) + '</div>';
      }).join('');
    }
    el.querySelector('#btRun').onclick = run;
    el.querySelector('#btPrev').onclick = function () { if (btState.idx > 0) { btState.idx--; draw(); } };
    el.querySelector('#btNext').onclick = function () { if (btState.idx < btState.steps.length - 1) { btState.idx++; draw(); } };
    el.querySelector('#btInsEnd').onclick = function () { btState.idx = Math.max(0, Math.min(btState.steps.length - 1, insCount - 1)); draw(); };
    el.querySelector('#btEnd').onclick = function () { btState.idx = Math.max(0, btState.steps.length - 1); draw(); };
    run();
  }

  function mountHash(el) {
    el.innerHTML =
      '<div class="lab-controls">' +
      '<label>方法：<select id="hsMethod"><option value="linear">线性探测 (H+i) mod M</option><option value="double">双散列 H2=7-(k mod 7)</option><option value="quad">二次探测 (±i²)</option><option value="chain">拉链法（开散列）</option></select></label>' +
      '<label>表长 M：<input id="hsM" type="number" min="3" max="31" value="11" style="width:68px"></label>' +
      '<label>关键码：<input id="hsKeys" type="text" style="width:240px" value="22, 33, 44, 55, 67, 78, 89"></label>' +
      '<button id="hsRun" class="btn btn-primary btn-sm" type="button">计算散列表 & ASL</button>' +
      '</div>' +
      '<div id="hsSummary" class="stat-strip" style="margin-bottom:12px"></div>' +
      '<div id="hsStage" class="lab-stage"></div>' +
      '<div id="hsLog" class="lab-log"></div>';

    function run() {
      var method = el.querySelector('#hsMethod').value;
      var M = Number(el.querySelector('#hsM').value) || 11;
      var keys = parseNums(el.querySelector('#hsKeys').value);
      var res = runHashSim(method, M, keys, 7);
      el.querySelector('#hsSummary').innerHTML =
        '<div class="stat-tile"><strong>α = ' + res.alpha.toFixed(3) + '</strong><span>装填因子 (' + keys.length + '/' + res.M + ')</span></div>' +
        '<div class="stat-tile"><strong>' + esc(res.aslSucc) + '</strong><span>实际成功 ASL</span></div>' +
        '<div class="stat-tile"><strong>' + esc(res.theoSucc) + ' / ' + esc(res.theoFail) + '</strong><span>理论成功 / 失败 ASL</span></div>';

      if (res.method === 'chain') {
        el.querySelector('#hsStage').innerHTML = '<div class="hash-grid">' + res.chains.map(function (c, i) {
          return '<div class="hash-slot' + (c.length ? '' : ' is-empty') + '"><div class="hs-idx">槽 ' + i + '</div><div class="hs-val">' + (c.length ? c.join('→') : '∅') + '</div><div class="hs-meta">链长 ' + c.length + '</div></div>';
        }).join('') + '</div><p class="muted" style="margin:10px 0 0;font-size:12.5px">失败 ASL：' + esc(res.aslFail) + '</p>';
      } else {
        el.querySelector('#hsStage').innerHTML = '<div class="hash-grid">' + res.slots.map(function (v, i) {
          return '<div class="hash-slot' + (v === null ? ' is-empty' : '') + '"><div class="hs-idx">地址 ' + i + '</div><div class="hs-val">' + (v === null ? 'EMPTY' : v) + '</div><div class="hs-meta">' + (v === null ? '—' : ('探测 ' + res.probeMeta[i] + ' 次')) + '</div></div>';
        }).join('') + '</div><p class="muted" style="margin:10px 0 0;font-size:12.5px">实际失败 ASL：<strong>' + esc(res.aslFail) + '</strong></p>';
      }
      el.querySelector('#hsLog').innerHTML = res.trace.map(function (t) {
        return '<div>key=' + t.k + ' · H1=' + t.h0 + (t.h2 !== null ? ' · H2=' + t.h2 : '') + ' · 探测路径: [' + t.seq.join(' → ') + '] · 比较 ' + t.probes + ' 次</div>';
      }).join('');
    }
    el.querySelector('#hsRun').onclick = run;
    el.querySelector('#hsMethod').onchange = run;
    run();
  }

  function mountKMP(el) {
    el.innerHTML =
      '<div class="lab-controls">' +
      '<label>输入字符串 s：<input id="kmpStr" type="text" style="width:240px" value="sycstudiosyc"></label>' +
      '<button id="kmpRun" class="btn btn-primary btn-sm" type="button">分析 KMP / 周期</button>' +
      '<button class="btn btn-ghost btn-sm" data-s="ababab" type="button">02406: ababab</button>' +
      '<button class="btn btn-ghost btn-sm" data-s="aabaabaab" type="button">01961: aabaabaab</button>' +
      '<button class="btn btn-ghost btn-sm" data-s="sycstudiosyc" type="button">31810: sycstudiosyc</button>' +
      '<button class="btn btn-ghost btn-sm" data-s="abababa" type="button">Border 链: abababa</button>' +
      '</div>' +
      '<div id="kmpStats" class="stat-strip" style="margin-bottom:12px"></div>' +
      '<div id="kmpStage" class="lab-stage"></div>' +
      '<div id="kmpLog" class="lab-log"></div>';

    function run() {
      var s = el.querySelector('#kmpStr').value;
      if (!s) return;
      var r = analyzeKMP(s);
      el.querySelector('#kmpStats').innerHTML =
        '<div class="stat-tile"><strong>n = ' + r.n + '</strong><span>字符串长度</span></div>' +
        '<div class="stat-tile"><strong>p = ' + r.minPeriod + '</strong><span>最小周期 n - next[n-1]</span></div>' +
        '<div class="stat-tile"><strong>k = ' + r.power + '</strong><span>02406 最大乘方次数</span></div>' +
        '<div class="stat-tile"><strong>+' + r.min31810.cost + ' 字符</strong><span>31810 最少补全 (p=' + r.min31810.p + ')</span></div>';

      var cols = 'grid-template-columns: 76px repeat(' + r.n + ', minmax(34px, 1fr))';
      var html = '<div class="kmp-table" style="' + cols + '">';
      html += '<div class="kmp-cell is-hdr">下标 i</div>' + r.nxt.map(function (_, i) { return '<div class="kmp-cell is-hdr">' + i + '</div>'; }).join('');
      html += '<div class="kmp-cell is-hdr">字符 s[i]</div>' + s.split('').map(function (c) { return '<div class="kmp-cell">' + esc(c) + '</div>'; }).join('');
      html += '<div class="kmp-cell is-hdr">next[i]</div>' + r.nxt.map(function (v, i) { return '<div class="kmp-cell' + (i === r.n - 1 ? ' is-hi' : '') + '">' + v + '</div>'; }).join('');
      html += '</div>';
      el.querySelector('#kmpStage').innerHTML = html;

      el.querySelector('#kmpLog').innerHTML =
        '<div><strong>全部真 Border 链</strong>：' + (r.borders.length ? r.borders.map(function (b) { return b + ' ("' + esc(s.slice(0, b)) + '")'; }).join(' → ') : '无非空真 Border') + '</div>' +
        '<div><strong>01961 周期前缀 (K &gt; 1)</strong>：' + (r.periodicPrefixes.length ? r.periodicPrefixes.map(function (x) { return '前 ' + x.L + ' 位 = ("' + esc(x.unit) + '")^' + x.K; }).join(' · ') : '无') + '</div>' +
        '<div><strong>31810 所有候选周期代价</strong>：' + r.candidates.map(function (c) { return 'p=' + c.p + ' ⇒ 补 ' + c.cost + ' 个'; }).join(' | ') + '</div>';
    }
    el.querySelector('#kmpRun').onclick = run;
    el.querySelector('#kmpStr').oninput = run;
    Array.prototype.forEach.call(el.querySelectorAll('[data-s]'), function (b) {
      b.onclick = function () { el.querySelector('#kmpStr').value = b.dataset.s; run(); };
    });
    run();
  }

  function mountExtSort(el) {
    el.innerHTML =
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:16px">' +
      '<div>' +
      '<h4 style="margin:0 0 8px">① 置换选择（Replacement Selection）</h4>' +
      '<div class="lab-controls">' +
      '<label>M=<input id="rsM" type="number" min="2" max="10" value="5" style="width:58px"></label>' +
      '<label>序列：<input id="rsSeq" type="text" style="width:210px" value="5,8,13,18,23,11,29,7,14,10,16,19,24,17,9"></label>' +
      '<button id="rsRun" class="btn btn-primary btn-sm" type="button">生成顺串</button>' +
      '</div><div id="rsOut" class="lab-log" style="max-height:340px"></div></div>' +
      '<div>' +
      '<h4 style="margin:0 0 8px">② k 叉最佳归并树（WPL & 磁盘块 I/O）</h4>' +
      '<div class="lab-controls">' +
      '<label>路数 k=<input id="omK" type="number" min="2" max="8" value="3" style="width:58px"></label>' +
      '<label>顺串块数：<input id="omW" type="text" style="width:210px" value="12, 18, 7, 25, 9, 31, 14, 22"></label>' +
      '<button id="omRun" class="btn btn-primary btn-sm" type="button">计算 WPL</button>' +
      '</div><div id="omOut" class="lab-log" style="max-height:340px"></div></div>' +
      '</div>';

    function runRS() {
      var res = runReplacementSelection(parseNums(el.querySelector('#rsSeq').value), Number(el.querySelector('#rsM').value));
      var html = res.runs.map(function (r, i) { return '<div><strong>R' + (i + 1) + '</strong> (' + r.length + '条): ' + r.join(', ') + '</div>'; }).join('');
      html += '<hr style="border:0;border-top:1px solid var(--line);margin:8px 0">';
      html += res.rows.map(function (r, i) { return '<div>#' + (i + 1) + ' [R' + r.run + '] 输出 ' + r.out + ' ← 读入 ' + r.inp + ' · 冻结:' + r.frozen + '</div>'; }).join('');
      el.querySelector('#rsOut').innerHTML = html;
    }
    function runOM() {
      var k = Number(el.querySelector('#omK').value) || 3;
      var w = parseNums(el.querySelector('#omW').value);
      var res = runOptimalMerge(w, k);
      var html = '<div><strong>初始顺串数</strong>：' + w.length + ' · <strong>需补虚段 (0)</strong>：' + res.dummies + ' 个</div>' +
        '<div><strong>最小 WPL</strong>：<span style="color:var(--accent);font-weight:800">' + res.wpl + '</span> · <strong>总块 I/O (2×WPL)</strong>：<span style="color:var(--emerald);font-weight:800">' + res.io + '</span></div>' +
        '<hr style="border:0;border-top:1px solid var(--line);margin:8px 0">' +
        res.steps.map(function (s, i) { return '<div>第 ' + (i + 1) + ' 次合并：[' + s.pick.join(' + ') + '] = <strong>' + s.sum + '</strong></div>'; }).join('');
      el.querySelector('#omOut').innerHTML = html;
    }
    el.querySelector('#rsRun').onclick = runRS;
    el.querySelector('#omRun').onclick = runOM;
    runRS(); runOM();
  }

  function mountSort(el) {
    el.innerHTML =
      '<div class="lab-controls">' +
      '<label>算法：<select id="stAlgo"><option value="lomuto">快排 Lomuto 一趟分割 (hw8)</option><option value="shell">Shell 排序 (增量 5,2,1)</option><option value="heap">堆排序 (建堆 + 逐次出顶)</option><option value="radix">LSD 基数排序 (分桶收集)</option><option value="insert">直接插入排序</option></select></label>' +
      '<label>数组：<input id="stArr" type="text" style="width:280px" value="43, 18, 65, 27, 52, 9, 34, 71, 26, 60, 15, 40"></label>' +
      '<button id="stRun" class="btn btn-primary btn-sm" type="button">生成逐趟过程</button>' +
      '</div>' +
      '<div id="stLog" class="lab-log" style="max-height:420px"></div>';

    function run() {
      var algo = el.querySelector('#stAlgo').value;
      var arr = parseNums(el.querySelector('#stArr').value);
      var logs = runSortTrace(algo, arr);
      el.querySelector('#stLog').innerHTML = logs.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('');
    }
    el.querySelector('#stRun').onclick = run;
    el.querySelector('#stAlgo').onchange = run;
    run();
  }

  window.DSA_LABS = { render: renderLabsView };
})();
