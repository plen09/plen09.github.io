window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  "id": "exam",
  "num": "E",
  "group": "practice",
  "title": "历年机考真题",
  "subtitle": "2020–2025 · 28 题全 C++14 标程 · 思路 · 易错点",
  "intro": "完整收录 2020–2025 六次期末机考全部 30 个题位、28 道不同真题，所有参考代码均已升级为经 <code>g++ -std=c++14 -O2 -Wall -Wextra</code> 零警告编译验证的标准 <strong>C++14</strong> 写法。每题附完整思路推导、边界陷阱与复杂度分析，支持按年份试卷模式或考点/难度刷题。",
  "links": [
    {
      "label": "真题讲义（完整 MD）",
      "href": "assets/reference/DSA_previous_exam_solutions.md"
    },
    {
      "label": "2026 练习赛（30 题位）",
      "href": "http://dsa.openjudge.cn/2026practicer/"
    },
    {
      "label": "46 题练习清单 PDF",
      "href": "assets/reference/DSA_exam_practice_list.pdf"
    }
  ],
  "knowledge": [
    {
      "id": "kE-01",
      "title": "字符串：border、周期与 Z 函数",
      "tags": [
        "KMP",
        "border",
        "周期",
        "Z 函数"
      ],
      "body": "<p>长度 <code>n</code> 的串 <code>s</code>，最长真 border（既是前缀又是后缀的最长真子串）为 <code>b = next[n-1]</code>，则最小周期：</p>\n<div class=\"math-block\">$$p = n - b$$</div>\n<ul>\n<li><code>s</code> 能写成 $a^k$ <strong>当且仅当</strong> $p \\mid n$，此时最大 $k = n/p$；</li>\n<li>所有 border 沿 <code>next</code> 链依次得到：$b \\to \\text{next}[b-1] \\to \\dots$，每个 border $b'$ 对应周期 $n-b'$；</li>\n<li>“在两边补字符成 $S^k$”类问题（31810）要枚举<strong>所有</strong>周期，不能只取最小周期：$\\text{cost}(p)=\\max(2p,\\lceil n/p\\rceil p)-n$；</li>\n<li>Z 函数 $z[i]$ 表示 <code>s[i:]</code> 与 <code>s</code> 的最长公共前缀；对 <code>S[i0:]+'#'+S</code> 求 Z，一次得到所有 LCP（1000007）。</li>\n</ul>\n<p>编辑距离为 1 的判定：等长看“恰好一个位置不同”；差 1 看“跳过长串第一个不同字符后是否相等”；差 $\\ge 2$ 直接排除。</p>",
      "tip": "KMP 的 next 同时编码 border 与周期信息。凡是“重复”“循环节”“前后缀相同”，先想 next 链。"
    },
    {
      "id": "kE-02",
      "title": "排序与计数：先变形，再排序",
      "tags": [
        "逆序对",
        "双指针",
        "对顶堆",
        "哈夫曼"
      ],
      "body": "<ul>\n<li><strong>逆序对（05472）</strong>：归并合并时若 <code>right[j] &lt; left[i]</code>，一次贡献 <code>len(left)-i</code>；相等不算逆序，所以 <code>left[i] &lt;= right[j]</code> 时先取左边。</li>\n<li><strong>条件对称变形（31202）</strong>：$a_i+a_j > b_i+b_j \\iff c_i+c_j > 0$（令 $c=a-b$），与下标顺序无关，排序后双指针 $O(n\\log n)$。</li>\n<li><strong>坐标旋转 45°（31808）</strong>：令 $u=x+y, v=x-y$，则 $|\\Delta y| \\le |\\Delta x| \\iff \\Delta u \\cdot \\Delta v \\ge 0$；按 $(u,v)$ 排序后，离散化 + 树状数组数非严格顺序对。</li>\n<li><strong>对顶堆维护动态中位数（21509）</strong>：<code>low</code> 存较小一半（<code>priority_queue&lt;int&gt;</code>），<code>high</code> 存较大一半（<code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code>）；维持 <code>len(low)==len(high)</code> 或 <code>len(low)==len(high)+1</code>，奇数个时中位数为 <code>-low[0]</code>。</li>\n<li><strong>哈夫曼压缩与双队列（31807）</strong>：WPL 等于所有内部结点权值之和。同权值结点压成 <code>(w, cnt)</code> 成批合并；合并出的新权值单调不减，用两个队列代替堆。</li>\n</ul>",
      "tip": "题名常是烟雾弹（“这也是逆序对?”其实与逆序对无关）。先把不等式整理成“只和单变量有关”，再看能不能排序。"
    },
    {
      "id": "kE-03",
      "title": "栈与树：模拟、重建与树上增量",
      "tags": [
        "栈",
        "遍历",
        "子树大小",
        "S-表达式"
      ],
      "body": "<ul>\n<li><strong>出栈序列判定（05444）</strong>：<code>1..n</code> 依次进栈，对每个目标 <code>x</code> 把 $\\le x$ 的未进栈元素压入，栈顶必须是 <code>x</code>；出现范围外的数直接判 NO。</li>\n<li><strong>中序 + 后序 → 前序（05414）</strong>：后序末尾是根，中序定位根后切左右；用字典存中序下标，链状树用<strong>显式栈</strong>避免递归爆栈（先压右子树再压左子树）。</li>\n<li><strong>删叶子使不平衡值最小（31812）</strong>：删除只影响祖先。某侧大小 $s$、另一侧 $o$，该侧减 1 后：$s>o$ 时不平衡值 $-1$，$s\\le o$ 时 $+1$。从根向下累加增量，到叶子取最小。</li>\n<li><strong>S-表达式解析（树上求和）</strong>：<code>()</code> 是空树，<code>(v L R)</code> 是非空树；用“当前路径和 + 祖先值栈”遍历，遇到叶子检查路径和。</li>\n</ul>",
      "tip": "树题先问“递归深度会不会到 n”：链状树（n=5×10⁴）优先用显式栈或 BFS 序，避免递归爆系统栈。"
    },
    {
      "id": "kE-04",
      "title": "图：并查集、最短路与 MST 变体",
      "tags": [
        "并查集",
        "Floyd",
        "MST",
        "补图"
      ],
      "body": "<ul>\n<li><strong>动态连通点对（30363）</strong>：答案 $\\sum \\binom{k}{2}$。合并大小 $s_a, s_b$ 的两块时，新增 $s_a \\cdot s_b$ 对，增量维护。</li>\n<li><strong>带权并查集（01182 食物链）</strong>：<code>d[x]</code> 表示 <code>x</code> 与父结点的类别差（模 3）；合并时令 <code>d[rx] = (d[y] - d[x] + rel) % 3</code>。</li>\n<li><strong>Floyd + 路径还原（05443）</strong>：<code>nxt[i][j]</code> 记录从 <code>i</code> 到 <code>j</code> 的第一步，松弛时更新为 <code>nxt[i][k]</code>。</li>\n<li><strong>补图 BFS（27351 01最小生成树）</strong>：0 边图的连通块数减 1 就是 MST 权值；用“未访问集合”在补图上 BFS，总代价 $O(n+m)$。</li>\n<li><strong>MST 唯一计数（31811 最小完全图）</strong>：每条非树边严格大于树上路径最大边。按 Kruskal 合并 $s_a, s_b$ 时，块间非树边取 $d+1$，贡献 $d + (s_a s_b - 1)(d+1)$。</li>\n<li><strong>二分答案 + 0-1 BFS（21515 电话线路）</strong>：边权 $> x$ 记 1，其余记 0，双端队列求最少 1 边数 $\\le K$。</li>\n</ul>",
      "tip": "图题先数规模：完全图不能显式建边（补图 BFS）；$n\\le 30$ 可直接 Floyd；单源非负权用堆优化 Dijkstra；最多 K 条免费边常是二分 + 0-1 BFS。"
    },
    {
      "id": "kE-05",
      "title": "哈希与去重：unordered_map / unordered_set 与 reserve",
      "tags": [
        "unordered_map",
        "unordered_set",
        "去重",
        "reserve"
      ],
      "body": "<ul><li><strong>词典（02804）</strong>：<code>unordered_map&lt;string, string&gt;</code> 映射外语 → 英文，<code>getline</code> 遇空行切分词典与查询，查不到输出 <code>eh</code>。</li><li><strong>回文子序列（31809）</strong>：存在长度 $\\ge 3$ 的回文子序列 $\\iff$ 存在 $i&lt;j$，$a_i=a_j$ 且 $j-i\\ge 2$。只需用 <code>unordered_map</code> 记录首次出现位置。</li><li><strong>顺序去重（20A 数字去重）</strong>：<code>unordered_set&lt;int&gt; seen</code> 配合 <code>seen.insert(x).second</code> 首次出现立即流式输出，时间 $O(n)$ 且不存冗余输出数组。</li><li><strong>防 Rehash 与防卡哈希</strong>：数据量 $n$ 已知时调用 <code>reserve(n * 2)</code> 避免反复扩容；每组多测记得局部声明或清空。</li></ul>",
      "tip": "C++14 的 <code>unordered_set::insert(x).second</code> 一行完成“判重 + 插入”，极简且不额外占输出数组内存。"
    },
    {
      "id": "kE-06",
      "title": "考场策略：C++14 性能、防溢出与防爆栈清单",
      "tags": [
        "C++14",
        "long long",
        "快读",
        "考场策略"
      ],
      "body": "<ul><li><strong>必加极速 I/O</strong>：<code>ios::sync_with_stdio(false); cin.tie(nullptr);</code>，换行用 <code>'\\n'</code> 而非 <code>endl</code>（避免频繁刷新缓冲）。</li><li><strong>严防 32 位溢出</strong>：31811（最小完全图）、31807（哈夫曼树 I）、31808（逆序/顺序对）、30363（连通点对）、魔塔的答案均超过 $2^{31}-1$，乘法须写 <code>1LL * a * b</code> 并用 <code>long long</code>。</li><li><strong>防递归爆栈</strong>：链状树（05414、31812、树上求和）深度可达 $5\\times 10^4$，统一改用显式 <code>vector</code> 栈或 BFS 序。</li><li><strong>严守 C++14 语法</strong>：机考环境常为 C++14，不要用 C++17 的结构化绑定 <code>auto [a, b]</code>，改用 <code>pair::first/second</code> 或自定义 <code>struct</code>。</li><li><strong>浮点精度</strong>：03702 距离排序比较时用整数平方 <code>dx*dx+dy*dy+dz*dz</code> + <code>stable_sort</code>，仅输出时 <code>sqrt</code>。</li></ul>",
      "tip": "先花 3 分钟通览 5 道题面，按“送分 → 模板 → Tough”顺序写。C++14 配合 O2 下 10^5–10^6 规模轻松跑进 100ms。"
    }
  ],
  "questions": [
    {
      "id": "qE-01",
      "sec": "2.1",
      "title": "02406 字符串乘方",
      "source": "2025 期末 · Medium · 25A",
      "kind": "字符串",
      "diff": "Medium",
      "years": "2025",
      "algo": "KMP 求最小周期",
      "complexity": "$O(n)$",
      "slots": [
        "25A"
      ],
      "star": 2,
      "tags": [
        "字符串",
        "Medium",
        "2025",
        "25A"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：KMP 求最小周期</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 1494ms · 50020kB</span></div><p>多组输入，每行一个串 $s$（$|s|\\le10^6$），求最大的 $n$ 使 $s=a^n$。以单独一行 <code>.</code> 结尾。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/02406/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/02406/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj/02406\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj/02406 ↗</a></p>",
      "answer": "<p><strong>思路</strong>：求 KMP 的 <code>next</code> 数组，最小周期 $p = n - \\textit{next}[n-1]$。若 $p\\mid n$ 答案是 $n/p$，否则只能是 $s^1$，答案 1。</p>\n<p><strong>为什么 $p\\nmid n$ 时答案就是 1？</strong> 若 $s=a^k$（$k\\ge2$），则 $|a|$ 是周期；由周期引理，最小周期 $p$ 整除 $|a|$，从而整除 $n$，矛盾。</p>\n<p><strong>易错点</strong>：</p>\n<ul><li>行末可能有 <code>\\r</code>，要 <code>rstrip(&#x27;\\r&#x27;)</code>；<strong>不能</strong> <code>strip()</code>，因为串由「可打印字符」组成，可能含空格。</li><li>另一种好写的做法：从小到大枚举 $n$ 的因子 $d$，判断 <code>s == s[:d] * (n // d)</code>。字符串比较在 C 层完成，Python 下反而更快。</li></ul>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    while (getline(cin, s)) {\n        if (!s.empty() &amp;&amp; s.back() == &#x27;\\r&#x27;) s.pop_back();\n        if (s == &quot;.&quot;) break;\n        if (s.empty()) continue;\n        int n = (int)s.size();\n        vector&lt;int&gt; nxt(n, 0);\n        for (int i = 1, k = 0; i &lt; n; ++i) {\n            while (k &gt; 0 &amp;&amp; s[i] != s[k]) k = nxt[k - 1];\n            if (s[i] == s[k]) ++k;\n            nxt[i] = k;\n        }\n        int p = n - nxt[n - 1];        // 最小周期\n        cout &lt;&lt; (n % p == 0 ? n / p : 1) &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §2.1 · 实测 1.27s / 3s(总)"
    },
    {
      "id": "qE-02",
      "sec": "2.2",
      "title": "01961 前缀中的周期",
      "source": "2024 期末 · Medium · 24B",
      "kind": "字符串",
      "diff": "Medium",
      "years": "2024",
      "algo": "KMP，对每个前缀求周期",
      "complexity": "$O(n)$",
      "slots": [
        "24B"
      ],
      "star": 2,
      "tags": [
        "字符串",
        "Medium",
        "2024",
        "24B"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：KMP，对每个前缀求周期</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 750ms · 20236kB</span></div><p>对串 $S$ 的每个前缀（长度 $i\\ge2$），若它能写成 $A^K$（$K&gt;1$），输出 $i$ 与最大的 $K$。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/01961/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/01961/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj/01961\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj/01961 ↗</a></p>",
      "answer": "<p><strong>思路</strong>：就是 2.1 对<strong>每个前缀</strong>做一遍。长度为 $L=i+1$ 的前缀，border 是 $k=\\textit{next}[i]$，最小周期 $L-k$；当 $k&gt;0$ 且 $(L-k)\\mid L$ 时输出 $L,\\ L/(L-k)$。</p>\n<p><strong>易错点</strong>：</p>\n<ul><li>$k&gt;0$ 的条件不能漏，否则 $L-k=L$ 也整除 $L$，会输出 $K=1$。</li><li>每组后面要输出一个空行。</li><li>内存只有 64MB：<code>next</code> 用 <code>array(&#x27;i&#x27;)</code> 存，每组算完立即写出，不要把所有输出攒在一起。</li><li>用 <code>bytes</code> 而不是 <code>str</code>：<code>s[i]</code> 取出来是 int，比较更快。</li></ul>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, tc = 0;\n    while (cin &gt;&gt; n &amp;&amp; n != 0) {\n        string s;\n        cin &gt;&gt; s;\n        cout &lt;&lt; &quot;Test case #&quot; &lt;&lt; ++tc &lt;&lt; &#x27;\\n&#x27;;\n        vector&lt;int&gt; nxt(n, 0);\n        for (int i = 1, k = 0; i &lt; n; ++i) {\n            while (k &gt; 0 &amp;&amp; s[i] != s[k]) k = nxt[k - 1];\n            if (s[i] == s[k]) ++k;\n            nxt[i] = k;\n            int L = i + 1;\n            if (k &gt; 0 &amp;&amp; L % (L - k) == 0) {\n                cout &lt;&lt; L &lt;&lt; &#x27; &#x27; &lt;&lt; L / (L - k) &lt;&lt; &#x27;\\n&#x27;;\n            }\n        }\n        cout &lt;&lt; &#x27;\\n&#x27;;                  // 每组数据后输出空行\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §2.2 · 实测 0.24s / 3s(总)"
    },
    {
      "id": "qE-03",
      "sec": "2.3",
      "title": "31810 循环串",
      "source": "2022 期末 · Tough · 22A",
      "kind": "字符串",
      "diff": "Tough",
      "years": "2022",
      "algo": "枚举所有 border → 所有周期",
      "complexity": "$O(n)$",
      "slots": [
        "22A"
      ],
      "star": 3,
      "tags": [
        "字符串",
        "Tough",
        "2022",
        "22A"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：枚举所有 border → 所有周期</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 66ms · 7816kB</span></div><p>在串 $A$（$|A|\\le10^5$）的两边添加字符，使它变成 $S^k$（$k\\ge2$）。求最少添加多少个字符。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31810/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31810/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：设最终串是 $S^k$，$|S|=p$。$A$ 是它的子串，所以 $A$ 必须以 $p$ 为周期（$p\\ge n$ 时平凡成立）。反过来，只要 $A$ 有周期 $p$，就能向两边按周期延拓：最终长度取「$p$ 的倍数、$\\ge n$、$\\ge 2p$」中最小的，即</p>\n<div class=\"math-block\">$$\\textit{cost}(p) = \\max\\left(2p,\\ \\left\\lceil n/p\\right\\rceil p\\right) - n.$$</div>\n<p>$p\\ge n$ 时最优是 $p=n$，代价 $n$（补成 $AA$）。$p&lt;n$ 的周期正好是 $n-b$，$b$ 取遍所有 border，沿 <code>next</code> 链枚举即可。</p>\n<p><strong>注意不是最小周期就最优</strong>：$p\\le n/2$ 时代价 $&lt;p$，$p&gt;n/2$ 时代价是 $2p-n$。两段性质不同，所以要枚举<strong>所有</strong>周期取最小值，链长最多 $O(n)$。</p>\n<p>样例 <code>sycstudiosyc</code>：border 只有 <code>syc</code>（长 3），$p=9$，$\\max(18,18)-12=6$。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin &gt;&gt; s)) return 0;\n    int n = (int)s.size();\n    vector&lt;int&gt; nxt(n, 0);\n    for (int i = 1, k = 0; i &lt; n; ++i) {\n        while (k &gt; 0 &amp;&amp; s[i] != s[k]) k = nxt[k - 1];\n        if (s[i] == s[k]) ++k;\n        nxt[i] = k;\n    }\n    int best = n;                      // 周期 p = n：补成 s + s\n    for (int b = nxt[n - 1]; b &gt; 0; b = nxt[b - 1]) {\n        int p = n - b;\n        int total = max(2 * p, ((n + p - 1) / p) * p);\n        best = min(best, total - n);\n    }\n    cout &lt;&lt; best &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §2.3 · 实测 0.06s / 1s"
    },
    {
      "id": "qE-04",
      "sec": "2.4",
      "title": "1000007 匹配",
      "source": "2024 期末 · Tough · 24E",
      "kind": "字符串",
      "diff": "Tough",
      "years": "2024",
      "algo": "Z 函数求 LCP + 区间夹逼",
      "complexity": "$O(n)$",
      "slots": [
        "24E"
      ],
      "star": 3,
      "tags": [
        "字符串",
        "Tough",
        "2024",
        "24E"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：Z 函数求 LCP + 区间夹逼</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 1512ms · 32496kB</span></div><p>给串 $S$ 和等长 01 串 $P$，构造非空 $T$，使得 $T$ 在 $S$ 中的出现位置<strong>恰好</strong>是 $P$ 中为 1 的位置（$T$ 放不下的位置必须为 0）。无解输出 <code>-1</code>。</p><p class=\"exam-links\"><a href=\"https://jensen.zhengmao.ltd/practice/1000007/\" target=\"_blank\" rel=\"noopener\">https://jensen.zhengmao.ltd/practice/1000007/ ↗</a>（原 2024final/E，OJ 不支持特判，在 jensen 上按唯一输出规则评测）</p>",
      "answer": "<p><strong>输出规则</strong>：$P$ 含 1 时输出<strong>最长</strong>的合法 $T$；$P$ 全 0 时输出 $S$ 后接 <code>a</code>。</p>\n<p><strong>思路</strong>：</p>\n<ol><li>$P$ 全 0：$T=S+\\texttt{a}$ 比 $S$ 长，必然不出现。</li><li>否则设第一个 1 在 $i_0$，那么 $T$ 一定是 $S[i_0:]$ 的某个前缀，只需确定长度 $L$。</li><li>记 $\\textit{lcp}_i$ 为 $S[i:]$ 与 $S[i_0:]$ 的最长公共前缀。「$T$ 在位置 $i$ 出现」$\\iff \\textit{lcp}_i\\ge L$。注意 $T$ 放不下的位置自动有 $\\textit{lcp}_i\\le n-i&lt;L$，不用单独处理。</li><li>所以条件就是</li></ol>\n<div class=\"math-block\">$$\\max_{P_i=0}\\textit{lcp}_i \\;&lt;\\; L \\;\\le\\; \\min_{P_i=1}\\textit{lcp}_i .$$</div>\n<p>取 $L=\\min_{P_i=1}\\textit{lcp}_i$ 即为最长解；若这个区间为空则无解。</p>\n<p>所有 $\\textit{lcp}_i$ 用 <strong>Z 函数</strong>一次求出：对 $S[i_0:] + \\texttt{\\#} + S$ 求 Z 数组，后半段就是 $\\textit{lcp}$。</p>\n<p>样例 1：$S$=<code>baaababaab</code>，1 在位置 3、5。$\\textit{lcp}_3=7$，$\\textit{lcp}_5=3$，min = 3；0 位置的 lcp 最大为 2（位置 8 的 <code>ab</code>）。$2&lt;3$，$T$=<code>aba</code>。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nvector&lt;int&gt; z_function(const string&amp; s) {\n    int n = (int)s.size();\n    vector&lt;int&gt; z(n, 0);\n    z[0] = n;\n    for (int i = 1, l = 0, r = 0; i &lt; n; ++i) {\n        if (i &lt; r) z[i] = min(r - i, z[i - l]);\n        while (i + z[i] &lt; n &amp;&amp; s[z[i]] == s[i + z[i]]) ++z[i];\n        if (i + z[i] &gt; r) { l = i; r = i + z[i]; }\n    }\n    return z;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string S, P;\n    if (!(cin &gt;&gt; S &gt;&gt; P)) return 0;\n    int n = (int)S.size();\n    size_t pos = P.find(&#x27;1&#x27;);\n    if (pos == string::npos) {\n        cout &lt;&lt; S &lt;&lt; &#x27;a&#x27; &lt;&lt; &#x27;\\n&#x27;;      // P 全 0：输出比 S 长的串\n        return 0;\n    }\n    int i0 = (int)pos;\n    string comb = S.substr(i0) + &#x27;#&#x27; + S;\n    vector&lt;int&gt; z = z_function(comb);\n    int off = n - i0 + 1;\n    int lo = 0, hi = n;                // 需满足 max_{P=0} lcp &lt; L &lt;= min_{P=1} lcp\n    for (int i = 0; i &lt; n; ++i) {\n        int v = z[off + i];\n        if (P[i] == &#x27;1&#x27;) hi = min(hi, v);\n        else             lo = max(lo, v);\n    }\n    if (hi &gt; lo) cout &lt;&lt; S.substr(i0, hi) &lt;&lt; &#x27;\\n&#x27;;\n    else         cout &lt;&lt; -1 &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §2.4 · 实测 1.15s / 1s*"
    },
    {
      "id": "qE-05",
      "sec": "2.5",
      "title": "31806 带禁用词的字符串构造",
      "source": "2025 期末 · Medium · 25C",
      "kind": "字符串",
      "diff": "Medium",
      "years": "2025",
      "algo": "分块长度前缀和 + 二分",
      "complexity": "$O((L_A+q)\\log L_A)$",
      "slots": [
        "25C"
      ],
      "star": 2,
      "tags": [
        "字符串",
        "Medium",
        "2025",
        "25C"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：分块长度前缀和 + 二分</span><span class=\"meta-pill\">复杂度：$O((L_A+q)\\log L_A)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 228ms · 24744kB</span></div><p>对 $A$ 的每个字符 $A_i$，按顺序与 $B$ 的每个字符 $B_j$ 组成 $A_iB_j$，不在禁用表里的就接到 $C$ 末尾。$q$ 次询问 $C$ 的第 $t$ 个字符。$|A|,|B|\\le2\\times10^5$，$|C|$ 可达 $8\\times10^{10}$，不能真的构造出来。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31806/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31806/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：</p>\n<ul><li>$C$ 由一个个「二元组」组成，第 $t$ 个字符属于第 $p=\\lfloor t/2\\rfloor$ 个二元组；$t$ 为偶数时答案是二元组的第一个字符 $A_i$，奇数时是 $B_j$。</li><li>固定 $A_i=x$ 时，能接在后面的 $B_j$ 就是「$B$ 删掉所有与 $x$ 构成禁用词的字母」后剩下的串 $F_x$。字母只有 26 个，$F_x$ 至多算 26 次，用 <code>str.translate</code> 一次 $O(|B|)$ 完成。</li><li>$A$ 的第 $i$ 段长度是 $|F_{A_i}|$，做前缀和 <code>pre</code>，二分找出 $p$ 落在哪一段，段内偏移 $r=p-\\textit{pre}[i]$，答案 $F_{A_i}[r]$。</li></ul>\n<p><strong>易错点</strong>：某些段长度为 0。用 <code>bisect_right(pre, p) - 1</code> 找「最后一个起点 $\\le p$ 的段」，会自动跳过空段。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int la, lb, k, q;\n    if (!(cin &gt;&gt; la &gt;&gt; lb &gt;&gt; k &gt;&gt; q)) return 0;\n    string A, B;\n    cin &gt;&gt; A &gt;&gt; B;\n    bool ban[26][26] = {};\n    for (int i = 0; i &lt; k; ++i) {\n        char x, y;\n        cin &gt;&gt; x &gt;&gt; y;\n        ban[x - &#x27;a&#x27;][y - &#x27;a&#x27;] = true;\n    }\n    bool used[26] = {};\n    for (char c : A) used[c - &#x27;a&#x27;] = true;\n    string F[26];\n    for (int c = 0; c &lt; 26; ++c) {\n        if (!used[c]) continue;\n        F[c].reserve(lb);\n        for (char y : B) {\n            if (!ban[c][y - &#x27;a&#x27;]) F[c].push_back(y);\n        }\n    }\n    vector&lt;long long&gt; pre(la);         // pre[i]：A[0..i-1] 贡献的二元组总数\n    long long s = 0;\n    for (int i = 0; i &lt; la; ++i) {\n        pre[i] = s;\n        s += (long long)F[A[i] - &#x27;a&#x27;].size();\n    }\n    while (q--) {\n        long long t;\n        cin &gt;&gt; t;\n        long long p = t &gt;&gt; 1;          // 第 p 个二元组\n        int i = (int)(upper_bound(pre.begin(), pre.end(), p) - pre.begin()) - 1;\n        if ((t &amp; 1LL) == 0) cout &lt;&lt; A[i] &lt;&lt; &#x27;\\n&#x27;;\n        else                cout &lt;&lt; F[A[i] - &#x27;a&#x27;][p - pre[i]] &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §2.5 · 实测 0.18s / 1s"
    },
    {
      "id": "qE-06",
      "sec": "2.6",
      "title": "01035 拼写检查",
      "source": "2021 期末 · Medium · 21B",
      "kind": "字符串",
      "diff": "Medium",
      "years": "2021",
      "algo": "编辑距离为 1 的判定",
      "complexity": "$O(q\\cdot",
      "slots": [
        "21B"
      ],
      "star": 2,
      "tags": [
        "字符串",
        "Medium",
        "2021",
        "21B"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：编辑距离为 1 的判定</span><span class=\"meta-pill\">复杂度：$O(q\\cdot</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 563ms · 5168kB</span></div><p>词典最多 $10^4$ 个词，查询最多 50 个。查询词在词典里就输出 <code>x is correct</code>；否则按<strong>词典顺序</strong>输出所有与它「删一个、改一个、加一个字母」可达的词。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/01035/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/01035/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj/01035\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj/01035 ↗</a></p>",
      "answer": "<p><strong>思路</strong>：查询只有 50 个，直接对每个查询扫一遍词典即可，$50\\times10^4$ 次判断。关键是 <code>similar(a, b)</code> 要写对、写快：</p>\n<ul><li>等长：恰好一个位置不同；</li><li>长度差 1：让 $a$ 是长的那个，找到第一个不同的位置 $i$，判断 <code>a[i+1:] == b[i:]</code>；</li><li>长度差 $\\ge2$：直接排除（先用长度过滤，能省掉大部分调用）。</li></ul>\n<p><strong>易错点</strong>：输出顺序是<strong>词典顺序</strong>，不是字典序；没有相似词时输出 <code>x:</code>，冒号后面没有空格。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;cmath&gt;\n#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;unordered_set&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nbool similar(const string&amp; a, const string&amp; b) {\n    int la = (int)a.size(), lb = (int)b.size();\n    if (la == lb) {\n        int diff = 0;\n        for (int i = 0; i &lt; la; ++i) {\n            if (a[i] != b[i] &amp;&amp; ++diff &gt; 1) return false;\n        }\n        return diff == 1;\n    }\n    if (la &lt; lb) return similar(b, a);\n    if (la - lb != 1) return false;\n    int i = 0;\n    while (i &lt; lb &amp;&amp; a[i] == b[i]) ++i;\n    return a.compare(i + 1, lb - i, b, i, lb - i) == 0;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    vector&lt;string&gt; dic;\n    unordered_set&lt;string&gt; dset;\n    string w;\n    while (cin &gt;&gt; w &amp;&amp; w != &quot;#&quot;) {\n        dic.push_back(w);\n        dset.insert(w);\n    }\n    while (cin &gt;&gt; w &amp;&amp; w != &quot;#&quot;) {\n        if (dset.count(w)) {\n            cout &lt;&lt; w &lt;&lt; &quot; is correct\\n&quot;;\n        } else {\n            cout &lt;&lt; w &lt;&lt; &#x27;:&#x27;;\n            int lw = (int)w.size();\n            for (const string&amp; cand : dic) {\n                if (abs((int)cand.size() - lw) &lt;= 1 &amp;&amp; similar(w, cand)) {\n                    cout &lt;&lt; &#x27; &#x27; &lt;&lt; cand;\n                }\n            }\n            cout &lt;&lt; &#x27;\\n&#x27;;\n        }\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §2.6 · 实测 D"
    },
    {
      "id": "qE-07",
      "sec": "3.1",
      "title": "05472 求逆序对数",
      "source": "2022 期末 · Medium · 22B",
      "kind": "排序与计数",
      "diff": "Medium",
      "years": "2022",
      "algo": "归并排序",
      "complexity": "$O(n\\log n)$",
      "slots": [
        "22B"
      ],
      "star": 2,
      "tags": [
        "排序与计数",
        "Medium",
        "2022",
        "22B"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：归并排序</span><span class=\"meta-pill\">复杂度：$O(n\\log n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 470ms · 14632kB</span></div><p>多组数据，求序列的逆序对数，$N\\le20000$。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/05472/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/05472/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：归并排序。合并时若 <code>right[j] &lt; left[i]</code>，则 <code>left[i:]</code> 都比 <code>right[j]</code> 大，一次贡献 <code>len(left) - i</code> 个逆序对。也可以用离散化 + 树状数组（见 3.3）。</p>\n<p><strong>易错点</strong>：相等元素不算逆序，合并时 <code>left[i] &lt;= right[j]</code> 要先取左边。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nlong long merge_count(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int r) {\n    if (r - l &lt;= 1) return 0;\n    int m = l + (r - l) / 2;\n    long long cnt = merge_count(a, tmp, l, m) + merge_count(a, tmp, m, r);\n    int i = l, j = m, k = l;\n    while (i &lt; m &amp;&amp; j &lt; r) {\n        if (a[i] &lt;= a[j]) {            // 相等先取左半边，不算逆序\n            tmp[k++] = a[i++];\n        } else {\n            tmp[k++] = a[j++];\n            cnt += (m - i);            // a[i..m-1] 均严格大于 a[j]\n        }\n    }\n    while (i &lt; m) tmp[k++] = a[i++];\n    while (j &lt; r) tmp[k++] = a[j++];\n    for (int p = l; p &lt; r; ++p) a[p] = tmp[p];\n    return cnt;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    while (cin &gt;&gt; n &amp;&amp; n != 0) {\n        vector&lt;int&gt; a(n), tmp(n);\n        for (int i = 0; i &lt; n; ++i) cin &gt;&gt; a[i];\n        cout &lt;&lt; merge_count(a, tmp, 0, n) &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §3.1 · 实测 0.08s / 0.5s(总)"
    },
    {
      "id": "qE-08",
      "sec": "3.2",
      "title": "31202 这也是逆序对?",
      "source": "2023/2025 期末 · Medium · 23C / 25D",
      "kind": "排序与计数",
      "diff": "Medium",
      "years": "2023/2025",
      "algo": "变形 $c=a-b$ + 排序双指针",
      "complexity": "$O(n\\log n)$",
      "slots": [
        "23C",
        "25D"
      ],
      "star": 2,
      "tags": [
        "排序与计数",
        "Medium",
        "2023/2025",
        "23C",
        "25D"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：变形 $c=a-b$ + 排序双指针</span><span class=\"meta-pill\">复杂度：$O(n\\log n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 226ms · 34084kB</span></div><p>求满足 $i&lt;j$ 且 $a_i+a_j&gt;b_i+b_j$ 的对数，$n\\le2\\times10^5$。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31202/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31202/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：移项：$a_i+a_j&gt;b_i+b_j \\iff (a_i-b_i)+(a_j-b_j)&gt;0$。令 $c_i=a_i-b_i$，问题变成「有多少对 $c_i+c_j&gt;0$」，条件对 $i,j$ 对称，<strong>与下标顺序无关</strong>，可以排序。</p>\n<p>排序后双指针：若 $c_l+c_r&gt;0$，则 $c_l..c_{r-1}$ 与 $c_r$ 配对都满足，贡献 $r-l$，$r$ 左移；否则 $l$ 右移。也可以对每个 $j$ 二分 $c_i&gt;-c_j$。</p>\n<p><strong>讲解要点</strong>：题名叫「逆序对」，是在诱导学生往归并排序上想。先把式子变形、看出条件对称，这一步是关键。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;long long&gt; a(n), c(n);\n    for (int i = 0; i &lt; n; ++i) cin &gt;&gt; a[i];\n    for (int i = 0; i &lt; n; ++i) {\n        long long b;\n        cin &gt;&gt; b;\n        c[i] = a[i] - b;               // a_i+a_j &gt; b_i+b_j &lt;=&gt; c_i+c_j &gt; 0\n    }\n    sort(c.begin(), c.end());\n    long long ans = 0;\n    int l = 0, r = n - 1;\n    while (l &lt; r) {\n        if (c[l] + c[r] &gt; 0) {\n            ans += (r - l);\n            --r;\n        } else {\n            ++l;\n        }\n    }\n    cout &lt;&lt; ans &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §3.2 · 实测 0.24s / 1s"
    },
    {
      "id": "qE-09",
      "sec": "3.3",
      "title": "31808 宇宙文明冲突计数",
      "source": "2024 期末 · Tough · 24C",
      "kind": "排序与计数",
      "diff": "Tough",
      "years": "2024",
      "algo": "旋转 45° + 树状数组数顺序对",
      "complexity": "$O(n\\log n)$",
      "slots": [
        "24C"
      ],
      "star": 3,
      "tags": [
        "排序与计数",
        "Tough",
        "2024",
        "24C"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：旋转 45° + 树状数组数顺序对</span><span class=\"meta-pill\">复杂度：$O(n\\log n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 1229ms · 82080kB</span></div><p>$n\\le2\\times10^5$ 个点，数「连线斜率绝对值 $\\le1$」的点对，重合点算，竖直线不算。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31808/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31808/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：坐标旋转 45°，令 $u=x+y$，$v=x-y$，则</p>\n<div class=\"math-block\">$$du\\cdot dv=(dx+dy)(dx-dy)=dx^2-dy^2 .$$</div>\n<p>所以 $|dy|\\le|dx| \\iff du\\cdot dv\\ge0$，即两点的 $u$、$v$ <strong>同向变化</strong>（允许相等）。边界情况也自动满足：重合点 $du=dv=0$ 计入；竖直线 $dx=0,dy\\ne0$ 时 $du\\cdot dv=-dy^2&lt;0$，不计入。</p>\n<p>于是按 $(u,v)$ 排序后，答案就是 $v$ 序列中满足 $i&lt;j$ 且 $v_i\\le v_j$ 的对数（非严格顺序对），用离散化 + 树状数组求。$u$ 相同的点按 $v$ 升序排，正好都被计入（$du=0$ 时乘积为 0，本来就合法）。</p>\n<p><strong>性能</strong>：Python 树状数组在 $2\\times10^5$ 时约 1s，接近时限，考场上建议用 C++。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;utility&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;pair&lt;long long, long long&gt;&gt; pts(n);\n    vector&lt;long long&gt; vals(n);\n    for (int i = 0; i &lt; n; ++i) {\n        long long x, y;\n        cin &gt;&gt; x &gt;&gt; y;\n        pts[i] = make_pair(x + y, x - y);   // 旋转 45°: u = x+y, v = x-y\n        vals[i] = x - y;\n    }\n    sort(pts.begin(), pts.end());\n    sort(vals.begin(), vals.end());\n    vals.erase(unique(vals.begin(), vals.end()), vals.end());\n    int m = (int)vals.size();\n    vector&lt;int&gt; bit(m + 1, 0);\n    long long ans = 0;\n    for (int i = 0; i &lt; n; ++i) {\n        int r = (int)(lower_bound(vals.begin(), vals.end(), pts[i].second) - vals.begin()) + 1;\n        for (int j = r; j &gt; 0; j -= j &amp; -j) ans += bit[j];\n        for (int j = r; j &lt;= m; j += j &amp; -j) bit[j] += 1;\n    }\n    cout &lt;&lt; ans &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §3.3 · 实测 1.01s / 1s"
    },
    {
      "id": "qE-10",
      "sec": "3.4",
      "title": "21509 序列的中位数",
      "source": "2020/2024 期末 · Medium · 20C / 24D",
      "kind": "排序与计数",
      "diff": "Medium",
      "years": "2020/2024",
      "algo": "对顶堆",
      "complexity": "$O(n\\log n)$",
      "slots": [
        "20C",
        "24D"
      ],
      "star": 2,
      "tags": [
        "排序与计数",
        "Medium",
        "2020/2024",
        "20C",
        "24D"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：对顶堆</span><span class=\"meta-pill\">复杂度：$O(n\\log n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 163ms · 20644kB</span></div><p>输出前 1、3、5、… 个数的中位数。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/21509/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/21509/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj-dsa/21509\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj-dsa/21509 ↗</a></p>",
      "answer": "<p><strong>思路</strong>：对顶堆。<code>low</code> 是大根堆，存较小的一半；<code>high</code> 是小根堆，存较大的一半。维持 <code>len(low) == len(high)</code> 或 <code>len(high) + 1</code>，奇数个元素时中位数就是 <code>low</code> 的堆顶。Python 的 <code>heapq</code> 只有小根堆，大根堆存负数。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;functional&gt;\n#include &lt;iostream&gt;\n#include &lt;queue&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    priority_queue&lt;int&gt; low;                                 // 较小一半：大根堆\n    priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt; high;     // 较大一半：小根堆\n    for (int i = 0; i &lt; n; ++i) {\n        int x;\n        cin &gt;&gt; x;\n        if (low.empty() || x &lt;= low.top()) low.push(x);\n        else high.push(x);\n        if (low.size() &gt; high.size() + 1) {\n            high.push(low.top()); low.pop();\n        } else if (high.size() &gt; low.size()) {\n            low.push(high.top()); high.pop();\n        }\n        if (i % 2 == 0) cout &lt;&lt; low.top() &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §3.4 · 实测 0.12s / 1s"
    },
    {
      "id": "qE-11",
      "sec": "3.5",
      "title": "31807 哈夫曼树 I",
      "source": "2025 期末 · Tough · 25E",
      "kind": "排序与计数",
      "diff": "Tough",
      "years": "2025",
      "algo": "同权值成组 + 双队列哈夫曼",
      "complexity": "$O(n\\log n + n\\log\\Sigma)$",
      "slots": [
        "25E"
      ],
      "star": 3,
      "tags": [
        "排序与计数",
        "Tough",
        "2025",
        "25E"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：同权值成组 + 双队列哈夫曼</span><span class=\"meta-pill\">复杂度：$O(n\\log n + n\\log\\Sigma)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 3410ms · 79972kB</span></div><p>集合中有 $b_i$ 个 $a_i$（$n,a_i,b_i\\le2\\times10^5$），求哈夫曼树的总权值（即 WPL，等于所有内部结点权值之和）。元素总数可达 $4\\times10^{10}$，不能逐个入堆。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31807/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31807/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：把<strong>同权值的结点压成一组</strong> $(w,c)$，成批合并：</p>\n<ul><li>最小组 $(w,c)$ 有 $c\\ge2$：最小的若干个数都是 $w$，哈夫曼会把它们两两配对。因为 $2w&gt;w$，这 $\\lfloor c/2\\rfloor$ 次合并都发生在用到任何 $2w$ 之前，可以一次做完：产生 $(2w,\\lfloor c/2\\rfloor)$，代价 $\\lfloor c/2\\rfloor\\cdot2w$；若 $c$ 是奇数，剩一个 $w$ 留在原地。</li><li>最小组只剩 1 个：和次小值 $w_2$ 合并一次，产生 $(w+w_2,1)$。</li></ul>\n<p><strong>进一步优化</strong>：哈夫曼每次合并出的新权值<strong>单调不减</strong>，所以新结点放进一个普通队列就天然有序，不需要堆。原始权值排序后放一个队列，新结点放另一个队列，每次比较两个队首。这样把带堆的版本从 4.3s 降到 1.9s（本机）；jensen 实测最长 2.56s，时限 3s，仍然偏紧。</p>\n<p><strong>易错点</strong>：答案可达 $10^{17}$ 量级，C++ 要用 <code>long long</code>。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;deque&gt;\n#include &lt;iostream&gt;\n#include &lt;utility&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;pair&lt;long long, long long&gt;&gt; pairs(n);\n    long long total = 0;\n    for (int i = 0; i &lt; n; ++i) {\n        cin &gt;&gt; pairs[i].first &gt;&gt; pairs[i].second;\n        total += pairs[i].second;\n    }\n    sort(pairs.begin(), pairs.end());\n    deque&lt;pair&lt;long long, long long&gt;&gt; A(pairs.begin(), pairs.end()), B;\n\n    auto pushB = [&amp;](long long w, long long c) {\n        if (!B.empty() &amp;&amp; B.back().first == w) B.back().second += c;\n        else B.push_back(make_pair(w, c));\n    };\n    auto pickFront = [&amp;]() -&gt; deque&lt;pair&lt;long long, long long&gt;&gt;&amp; {\n        if (B.empty() || (!A.empty() &amp;&amp; A.front().first &lt;= B.front().first)) return A;\n        return B;\n    };\n\n    long long ans = 0;                 // 答案可达 10^17，必须用 long long\n    while (total &gt; 1) {\n        deque&lt;pair&lt;long long, long long&gt;&gt;&amp; Q = pickFront();\n        long long w = Q.front().first, c = Q.front().second;\n        if (c &gt;= 2) {\n            long long k = c / 2;\n            ans += k * 2 * w;\n            total -= k;\n            if (c &amp; 1LL) Q.front().second = 1;\n            else         Q.pop_front();\n            pushB(2 * w, k);\n        } else {\n            Q.pop_front();\n            deque&lt;pair&lt;long long, long long&gt;&gt;&amp; Q2 = pickFront();\n            long long w2 = Q2.front().first;\n            if (Q2.front().second == 1) Q2.pop_front();\n            else Q2.front().second -= 1;\n            ans += w + w2;\n            total -= 1;\n            pushB(w + w2, 1);\n        }\n    }\n    cout &lt;&lt; ans &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §3.5 · 实测 2.56s / 3s"
    },
    {
      "id": "qE-12",
      "sec": "3.6",
      "title": "03702 距离排序",
      "source": "2020 期末 · Easy · 20B",
      "kind": "排序与计数",
      "diff": "Easy",
      "years": "2020",
      "algo": "稳定排序",
      "complexity": "$O(n^2\\log n)$",
      "slots": [
        "20B"
      ],
      "star": 1,
      "tags": [
        "排序与计数",
        "Easy",
        "2020",
        "20B"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-easy\">Easy</span><span class=\"meta-pill\">算法：稳定排序</span><span class=\"meta-pill\">复杂度：$O(n^2\\log n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 36ms · 3648kB</span></div><p>三维空间中最多 10 个点，按距离从大到小输出所有点对。距离相同时，按点对在输入中出现的先后输出；每个点对里输入靠前的点写在前面。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/03702/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/03702/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：按 $(i,j)$、$i&lt;j$ 的顺序生成点对，再按距离<strong>稳定</strong>排序。Python 的 <code>sort</code> 本身就是稳定的，相等元素保持原顺序，正好满足题目要求。题面提示里「冒泡满足、快排需要额外处理」说的就是稳定性。</p>\n<p><strong>易错点</strong>：比较时用<strong>平方距离</strong>（整数），不要用开方后的浮点数，否则相等的距离可能因为舍入误差被判成不等。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;cmath&gt;\n#include &lt;cstdio&gt;\n#include &lt;iostream&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nstruct Pt { int x, y, z; };\nstruct PairInfo { long long d2; int i, j; };\n\nint main() {\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;Pt&gt; pts(n);\n    for (int i = 0; i &lt; n; ++i) cin &gt;&gt; pts[i].x &gt;&gt; pts[i].y &gt;&gt; pts[i].z;\n    vector&lt;PairInfo&gt; pairs;\n    for (int i = 0; i &lt; n; ++i) {\n        for (int j = i + 1; j &lt; n; ++j) {\n            long long dx = pts[i].x - pts[j].x;\n            long long dy = pts[i].y - pts[j].y;\n            long long dz = pts[i].z - pts[j].z;\n            pairs.push_back({dx * dx + dy * dy + dz * dz, i, j});\n        }\n    }\n    // 必须使用 stable_sort 保持等距点对的输入顺序；用整数平方比较避免浮点误差\n    stable_sort(pairs.begin(), pairs.end(), [](const PairInfo&amp; a, const PairInfo&amp; b) {\n        return a.d2 &gt; b.d2;\n    });\n    for (const PairInfo&amp; p : pairs) {\n        const Pt&amp; A = pts[p.i];\n        const Pt&amp; B = pts[p.j];\n        printf(&quot;(%d,%d,%d)-(%d,%d,%d)=%.2f\\n&quot;,\n               A.x, A.y, A.z, B.x, B.y, B.z, sqrt((double)p.d2));\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §3.6 · 实测 0.02s / 1s"
    },
    {
      "id": "qE-13",
      "sec": "4.1",
      "title": "05444 堆栈基本操作",
      "source": "2023 期末 · Easy · 23D",
      "kind": "栈与树",
      "diff": "Easy",
      "years": "2023",
      "algo": "栈模拟",
      "complexity": "$O(n)$",
      "slots": [
        "23D"
      ],
      "star": 1,
      "tags": [
        "栈与树",
        "Easy",
        "2023",
        "23D"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-easy\">Easy</span><span class=\"meta-pill\">算法：栈模拟</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 32ms · 3648kB</span></div><p>$1..n$ 依次进栈，判断给定序列能否作为出栈序列，能则输出操作过程。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/05444/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/05444/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：对每个目标 $x$，把 $\\le x$ 的还没进栈的元素都压进去，然后栈顶必须是 $x$，否则输出 <code>NO</code>。</p>\n<p><strong>易错点</strong>：提示说序列里可能有 $1..n$ 以外的数，要直接判 <code>NO</code>；中途失败时<strong>之前记录的操作不能输出</strong>，所以先存起来，最后统一输出。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;int&gt; seq(n);\n    for (int i = 0; i &lt; n; ++i) cin &gt;&gt; seq[i];\n\n    vector&lt;int&gt; st;\n    vector&lt;string&gt; ops;\n    ops.reserve(2 * n);\n    int nxt = 1;\n    bool ok = true;\n    for (int x : seq) {\n        if (x &lt; 1 || x &gt; n) { ok = false; break; }\n        while (nxt &lt;= x) {\n            st.push_back(nxt);\n            ops.push_back(&quot;PUSH &quot; + to_string(nxt));\n            ++nxt;\n        }\n        if (!st.empty() &amp;&amp; st.back() == x) {\n            st.pop_back();\n            ops.push_back(&quot;POP &quot; + to_string(x));\n        } else {\n            ok = false; break;\n        }\n    }\n    if (!ok) {\n        cout &lt;&lt; &quot;NO\\n&quot;;\n    } else {\n        for (const string&amp; op : ops) cout &lt;&lt; op &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §4.1 · 实测 0.02s / 1s"
    },
    {
      "id": "qE-14",
      "sec": "4.2",
      "title": "05414 中根+后根重建二叉树",
      "source": "2024 期末 · Easy · 24A",
      "kind": "栈与树",
      "diff": "Easy",
      "years": "2024",
      "algo": "分治（显式栈）",
      "complexity": "$O(n)$",
      "slots": [
        "24A"
      ],
      "star": 1,
      "tags": [
        "栈与树",
        "Easy",
        "2024",
        "24A"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-easy\">Easy</span><span class=\"meta-pill\">算法：分治（显式栈）</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 37ms · 3812kB</span></div><p><strong>思路</strong>：后序的最后一个是根；在中序里找到根的位置 $m$，左边 $m-i_l$ 个是左子树，据此把后序也切成左、右两段，递归。前序是「根、左、右」，处理到根时直接输出即可，不必真的建树。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/05414/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/05414/ ↗</a></p>",
      "answer": "<p><strong>易错点</strong>：链状树深度可达 $n$，递归会爆栈。代码用显式栈，先压右子树再压左子树，保证左子树先处理。中序位置用字典预存，避免每次 <code>index()</code> 导致 $O(n^2)$。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;sstream&gt;\n#include &lt;string&gt;\n#include &lt;unordered_map&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nstruct Frame { int il, ir, pl, pr; };\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string line1, line2;\n    getline(cin, line1);\n    getline(cin, line2);\n    vector&lt;int&gt; ino, post;\n    {\n        istringstream iss(line1);\n        int x;\n        while (iss &gt;&gt; x) ino.push_back(x);\n    }\n    {\n        istringstream iss(line2);\n        int x;\n        while (iss &gt;&gt; x) post.push_back(x);\n    }\n    int n = (int)ino.size();\n    unordered_map&lt;int, int&gt; pos;\n    pos.reserve(n * 2);\n    for (int i = 0; i &lt; n; ++i) pos[ino[i]] = i;\n\n    vector&lt;int&gt; res;\n    res.reserve(n);\n    vector&lt;Frame&gt; st;                  // 显式栈防链状树爆栈\n    st.push_back({0, n - 1, 0, n - 1});\n    while (!st.empty()) {\n        Frame f = st.back();\n        st.pop_back();\n        if (f.il &gt; f.ir) continue;\n        int root = post[f.pr];\n        res.push_back(root);\n        int m = pos[root];\n        int leftCnt = m - f.il;\n        // 先压右子树、后压左子树，保证左子树先处理\n        st.push_back({m + 1, f.ir, f.pl + leftCnt, f.pr - 1});\n        st.push_back({f.il, m - 1, f.pl, f.pl + leftCnt - 1});\n    }\n    for (int i = 0; i &lt; n; ++i) {\n        if (i) cout &lt;&lt; &#x27; &#x27;;\n        cout &lt;&lt; res[i];\n    }\n    cout &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §4.2 · 实测 0.02s / 0.5s"
    },
    {
      "id": "qE-15",
      "sec": "4.3",
      "title": "31812 平衡二叉树",
      "source": "2022 期末 · Tough · 22E",
      "kind": "栈与树",
      "diff": "Tough",
      "years": "2022",
      "algo": "子树大小 + 根到叶的增量累加",
      "complexity": "$O(n)$",
      "slots": [
        "22E"
      ],
      "star": 3,
      "tags": [
        "栈与树",
        "Tough",
        "2022",
        "22E"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：子树大小 + 根到叶的增量累加</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 133ms · 17692kB</span></div><p>结点的不平衡值 = 左右子树大小之差的绝对值。删除一个叶子，使剩余树的不平衡值之和最小。$n\\le5\\times10^4$。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31812/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31812/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：删叶子 $v$ 只会影响 $v$ 的<strong>祖先</strong>：每个祖先 $u$ 在 $v$ 那一侧的子树大小减 1。设该侧大小为 $s$、另一侧为 $o$：</p>\n<ul><li>$s&gt;o$：$|s-1-o|=|s-o|-1$，不平衡值 <strong>−1</strong>；</li><li>$s\\le o$：$|s-1-o|=|s-o|+1$，不平衡值 <strong>+1</strong>（$s=o$ 时从 0 变成 1）。</li></ul>\n<p>叶子本身的不平衡值是 0，删掉没有影响。所以</p>\n<div class=\"math-block\">$$\\text{答案} = \\text{原总和} + \\min_{\\text{叶子 } v}\\sum_{u\\text{ 是 } v \\text{ 的祖先}}\\delta_u ,$$</div>\n<p>从根往下累加 $\\delta$（类似前缀和），到叶子时取最小值，$O(n)$。</p>\n<p>样例：原总和 6（结点 1、3 各 3），删叶子 5 时三个祖先的增量为 $+1,-1,-1$，答案 $6-1=5$。</p>\n<p><strong>实现</strong>：$n=5\\times10^4$ 的链会让递归爆栈，用 BFS 序：正序传递增量，逆序累加子树大小。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;cstdlib&gt;\n#include &lt;iostream&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;vector&lt;int&gt;&gt; ch(n + 1);\n    for (int i = 0; i &lt; n - 1; ++i) {\n        int u, v;\n        cin &gt;&gt; u &gt;&gt; v;\n        ch[u].push_back(v);\n    }\n    // BFS 序替代递归：逆序算子树大小，正序传增量\n    vector&lt;int&gt; ord;\n    ord.reserve(n);\n    ord.push_back(1);\n    for (int i = 0; i &lt; (int)ord.size(); ++i) {\n        int u = ord[i];\n        for (int v : ch[u]) ord.push_back(v);\n    }\n    vector&lt;int&gt; sz(n + 1, 1);\n    for (int i = n - 1; i &gt;= 0; --i) {\n        int u = ord[i];\n        for (int v : ch[u]) sz[u] += sz[v];\n    }\n    auto side = [&amp;](int u, int k) -&gt; int {\n        return k &lt; (int)ch[u].size() ? sz[ch[u][k]] : 0;\n    };\n    long long total = 0;\n    for (int u = 1; u &lt;= n; ++u) total += abs(side(u, 0) - side(u, 1));\n\n    vector&lt;long long&gt; gain(n + 1, 0);\n    bool hasBest = false;\n    long long best = 0;\n    for (int u : ord) {\n        int L = side(u, 0), R = side(u, 1);\n        for (int k = 0; k &lt; (int)ch[u].size(); ++k) {\n            int v = ch[u][k];\n            int mine = (k == 0 ? L : R), other = (k == 0 ? R : L);\n            gain[v] = gain[u] + (mine &gt; other ? -1 : 1);\n        }\n        if (ch[u].empty()) {\n            if (!hasBest || gain[u] &lt; best) { best = gain[u]; hasBest = true; }\n        }\n    }\n    cout &lt;&lt; total + best &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §4.3 · 实测 0.11s / 1s"
    },
    {
      "id": "qE-16",
      "sec": "4.4",
      "title": "括号替换",
      "source": "2021 期末 · Medium · 21A",
      "kind": "栈与树",
      "diff": "Medium",
      "years": "2021",
      "algo": "栈匹配，种类不同计 1",
      "complexity": "$O(n)$",
      "slots": [
        "21A"
      ],
      "star": 2,
      "tags": [
        "栈与树",
        "Medium",
        "2021",
        "21A"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：栈匹配，种类不同计 1</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 133ms · 6460kB</span></div><p>串中有 <code>&lt;&gt;{}[]()</code> 四种括号，每次操作可以把一个左括号换成另一种左括号，或者把一个右括号换成另一种右括号。问至少换几次才能变成合法括号序列，不可能则输出 <code>Impossible</code>。$|S|\\le10^6$。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31844/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31844/ ↗</a> · 练习赛：<a href=\"http://dsa.openjudge.cn/2026practicer/21A/\" target=\"_blank\" rel=\"noopener\">http://dsa.openjudge.cn/2026practicer/21A/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：替换不改变「左/右」属性，所以能否成功只取决于左右括号的结构是否合法。按普通括号匹配用栈扫一遍：</p>\n<ul><li>遇到右括号时栈空 → <code>Impossible</code>；</li><li>弹出的左括号与当前右括号种类不同 → 换其中一个即可，计数 +1；</li><li>扫完栈不空 → <code>Impossible</code>。</li></ul>\n<p><strong>为什么配对方式唯一</strong>：只看左右属性时，合法序列的匹配关系是唯一确定的（每个右括号匹配最近的未匹配左括号），所以每一对种类不同的括号恰好需要一次替换，答案就是这些对的个数。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nchar matchLeft(char r) {\n    if (r == &#x27;)&#x27;) return &#x27;(&#x27;;\n    if (r == &#x27;]&#x27;) return &#x27;[&#x27;;\n    if (r == &#x27;}&#x27;) return &#x27;{&#x27;;\n    if (r == &#x27;&gt;&#x27;) return &#x27;&lt;&#x27;;\n    return 0;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!(cin &gt;&gt; s)) return 0;\n    vector&lt;char&gt; st;\n    st.reserve(s.size());\n    int cnt = 0;\n    for (char c : s) {\n        char need = matchLeft(c);\n        if (need) {\n            if (st.empty()) { cout &lt;&lt; &quot;Impossible\\n&quot;; return 0; }\n            if (st.back() != need) ++cnt;\n            st.pop_back();\n        } else {\n            st.push_back(c);\n        }\n    }\n    if (!st.empty()) cout &lt;&lt; &quot;Impossible\\n&quot;;\n    else             cout &lt;&lt; cnt &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §4.4 · 实测 0.11s / 1s†"
    },
    {
      "id": "qE-17",
      "sec": "4.5",
      "title": "树上求和",
      "source": "2021 期末 · Medium · 21C",
      "kind": "栈与树",
      "diff": "Medium",
      "years": "2021",
      "algo": "预处理空树 + 分块切词 + 栈",
      "complexity": "$O(n)$",
      "slots": [
        "21C"
      ],
      "star": 2,
      "tags": [
        "栈与树",
        "Medium",
        "2021",
        "21C"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：预处理空树 + 分块切词 + 栈</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 2030ms · 49968kB</span></div><p>多组数据，每组给一个整数 $I$ 和一棵用 LISP S-表达式表示的二叉树（<code>()</code> 是空树，<code>(v L R)</code> 是非空树），问是否存在一条从根到<strong>叶子</strong>的路径，路径和为 $I$。表达式可能跨多行、含多余空格，单棵树最多 $5\\times10^4$ 个结点。时限 1s，内存 <strong>64MB</strong>。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31846/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31846/ ↗</a> · 练习赛：<a href=\"http://dsa.openjudge.cn/2026practicer/21C/\" target=\"_blank\" rel=\"noopener\">http://dsa.openjudge.cn/2026practicer/21C/ ↗</a></p>",
      "answer": "<p><strong>基本思路</strong>：模拟递归下降解析，用栈维护根到当前结点的路径和，遇到叶子时检查路径和是否等于 $I$。算法本身不难，难点是 <strong>Python 在这题的时间、内存都很紧</strong>。</p>\n<p><strong>OpenJudge 提交过程（值得在课上讲）</strong>：</p>\n<div class=\"table-wrap\"><table><thead><tr><th>版本</th><th>做法</th><th>结果</th></tr></thead><tbody><tr><td>1</td><td><code>re.findall</code> 把整份输入切成 token 列表，再用栈解析</td><td><strong>MLE</strong>：token 列表太大</td></tr><tr><td>2</td><td>改成 <code>re.finditer</code> 逐个取 token</td><td><strong>TLE</strong>：每个 token 都要生成 match 对象，太慢</td></tr><tr><td>3</td><td>预处理 + 分块 <code>findall</code> + 精简循环（下面的代码）</td><td><strong>AC</strong>，合计 2030ms / 49968kB</td></tr></tbody></table></div>\n<p>第 3 版的三个关键点：</p>\n<ol><li><strong>预处理只用 C 层单遍操作</strong>：<code>translate</code> 删掉所有空白，再用 <code>replace(b&#x27;()&#x27;, b&#x27; &#x27;)</code> 把空树换成一个空格。这样叶子 <code>(7 () ())</code> 变成 <code>(7  )</code>，<strong>一个 token 就能认出叶子</strong>，循环次数大约减半。空树换成空格而不是删掉，是为了避免 <code>5 () 22 (...</code> 删掉空树后，相邻两组的目标值粘成 <code>522</code>。（不要用 <code>re.sub</code>：它内部会先收集所有片段，实测峰值内存达 227MB。）</li><li><strong>分块 <code>findall</code></strong>：每次只切约 1MB。<code>)</code> 一定是 token 的结尾，在它后面切开不会切断 token。这样切词在 C 层完成、速度快，内存也有上界。</li><li><strong>不判断「一棵树在哪里结束」</strong>：每组开头的目标值是不带括号的裸数字，看到下一个裸数字时，就结算上一组。</li></ol>\n<p>循环里只维护当前路径和 <code>cur</code> 和祖先值栈 <code>st</code>：<code>(v</code> 进入结点（<code>cur += v</code>），<code>)</code> 离开结点（<code>cur -= st.pop()</code>），<code>(v  )</code> 是叶子（检查 <code>cur + v</code>）。</p>\n<p><strong>易错点</strong>：整棵树是空树 <code>()</code> 时答案为 <code>no</code>，即使 $I=0$ 也一样（代码里这一组不会产生任何叶子，<code>found</code> 保持 False）；结点值可能为负，正则里要有 <code>-?</code>。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;cctype&gt;\n#include &lt;iostream&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\n// 读取下一个非空白字符，EOF 返回 -1\nint nextNonSpace() {\n    int c;\n    while ((c = cin.get()) != EOF &amp;&amp; isspace(c)) {}\n    return c;\n}\n\n// 用显式栈迭代解析 S-表达式，O(N) 时间、极低内存且链状树不爆栈\n// 栈元素：{当前结点值, 已解析孩子数 (0/1/2), 非空孩子数}\nstruct NodeState {\n    long long val;\n    int seen;\n    int nonEmpty;\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    long long target;\n    while (cin &gt;&gt; target) {\n        bool found = false;\n        long long curSum = 0;\n        vector&lt;NodeState&gt; st;\n\n        auto readInt = [&amp;](int firstChar) -&gt; long long {\n            long long sign = 1, x = 0;\n            int c = firstChar;\n            if (c == &#x27;-&#x27;) { sign = -1; c = cin.get(); }\n            while (c != EOF &amp;&amp; isdigit(c)) {\n                x = x * 10 + (c - &#x27;0&#x27;);\n                c = cin.get();\n            }\n            if (c != EOF) cin.unget();\n            return sign * x;\n        };\n\n        // 解析根子树（一棵完整的 S-表达式）\n        int c = nextNonSpace();        // 必为 &#x27;(&#x27;\n        if (c != &#x27;(&#x27;) break;\n        int c2 = nextNonSpace();\n        if (c2 == &#x27;)&#x27;) {               // 整棵树为空树 ()：必然 no\n            cout &lt;&lt; &quot;no\\n&quot;;\n            continue;\n        }\n        long long rootVal = readInt(c2);\n        curSum = rootVal;\n        st.push_back({rootVal, 0, 0});\n\n        while (!st.empty()) {\n            if (st.back().seen == 2) {\n                nextNonSpace();        // 消费当前结点的右括号 &#x27;)&#x27;\n                if (st.back().nonEmpty == 0 &amp;&amp; curSum == target) found = true;\n                curSum -= st.back().val;\n                st.pop_back();\n                continue;\n            }\n            nextNonSpace();            // 消费子树的左括号 &#x27;(&#x27;\n            int peek = nextNonSpace();\n            st.back().seen++;\n            if (peek == &#x27;)&#x27;) {\n                // 空子树 ()\n            } else {\n                st.back().nonEmpty++;\n                long long v = readInt(peek);\n                curSum += v;\n                st.push_back({v, 0, 0});\n            }\n        }\n        cout &lt;&lt; (found ? &quot;yes\\n&quot; : &quot;no\\n&quot;);\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §4.5 · 实测 0.69s / 1s† · MLE → TLE → AC，过程见 4.5 节"
    },
    {
      "id": "qE-18",
      "sec": "5.1",
      "title": "30363 动态图连通性",
      "source": "2025 期末 · Medium · 25B",
      "kind": "图",
      "diff": "Medium",
      "years": "2025",
      "algo": "并查集维护 $\\sum\\binom{k}{2}$",
      "complexity": "$O(q\\,\\alpha(n))$",
      "slots": [
        "25B"
      ],
      "star": 2,
      "tags": [
        "图",
        "Medium",
        "2025",
        "25B"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：并查集维护 $\\sum\\binom{k}{2}$</span><span class=\"meta-pill\">复杂度：$O(q\\,\\alpha(n))$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 402ms · 59772kB</span></div><p>不断加边，每次加边后输出连通点对数。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/30363/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/30363/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：答案 $=\\sum_{\\text{连通块}}\\binom{k}{2}$。合并大小为 $s_a$、$s_b$ 的两块时，新增点对正好是 $s_a\\cdot s_b$，增量维护即可。并查集要路径压缩 + 按大小合并；重边和自环（同一块）不改变答案。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;numeric&gt;\n#include &lt;utility&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    if (!(cin &gt;&gt; n &gt;&gt; q)) return 0;\n    vector&lt;int&gt; fa(n + 1), sz(n + 1, 1);\n    iota(fa.begin(), fa.end(), 0);\n\n    auto find = [&amp;](int x) {\n        int r = x;\n        while (fa[r] != r) r = fa[r];\n        while (fa[x] != r) { int nxt = fa[x]; fa[x] = r; x = nxt; }\n        return r;\n    };\n\n    long long ans = 0;\n    while (q--) {\n        int u, v;\n        cin &gt;&gt; u &gt;&gt; v;\n        int a = find(u), b = find(v);\n        if (a != b) {\n            ans += 1LL * sz[a] * sz[b];\n            if (sz[a] &lt; sz[b]) swap(a, b);\n            fa[b] = a;\n            sz[a] += sz[b];\n        }\n        cout &lt;&lt; ans &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.1 · 实测 0.34s / 1s"
    },
    {
      "id": "qE-19",
      "sec": "5.2",
      "title": "05443 兔子与樱花",
      "source": "2023 期末 · Medium · 23A",
      "kind": "图",
      "diff": "Medium",
      "years": "2023",
      "algo": "Floyd + 路径还原",
      "complexity": "$O(P^3)$",
      "slots": [
        "23A"
      ],
      "star": 2,
      "tags": [
        "图",
        "Medium",
        "2023",
        "23A"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：Floyd + 路径还原</span><span class=\"meta-pill\">复杂度：$O(P^3)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 41ms · 6640kB</span></div><p><strong>思路</strong>：$P&lt;30$，直接 Floyd。维护 <code>nxt[i][j]</code>（从 $i$ 到 $j$ 的第一步），松弛时更新为 <code>nxt[i][k]</code>，还原路径时从起点一步步走。输出格式 <code>A-&gt;(d)-&gt;B-&gt;(d)-&gt;C</code>，起点等于终点时只输出地名。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/05443/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/05443/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj-dsa/05443\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj-dsa/05443 ↗</a></p>",
      "answer": "<p><strong>易错点</strong>：可能有重边，读边时取较小值。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;string&gt;\n#include &lt;unordered_map&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int p;\n    if (!(cin &gt;&gt; p)) return 0;\n    vector&lt;string&gt; names(p);\n    unordered_map&lt;string, int&gt; id;\n    for (int i = 0; i &lt; p; ++i) {\n        cin &gt;&gt; names[i];\n        id[names[i]] = i;\n    }\n    const int INF = 1e9;\n    vector&lt;vector&lt;int&gt;&gt; dist(p, vector&lt;int&gt;(p, INF));\n    vector&lt;vector&lt;int&gt;&gt; nxt(p, vector&lt;int&gt;(p, -1));\n    for (int i = 0; i &lt; p; ++i) { dist[i][i] = 0; nxt[i][i] = i; }\n\n    int q;\n    cin &gt;&gt; q;\n    while (q--) {\n        string sa, sb; int w;\n        cin &gt;&gt; sa &gt;&gt; sb &gt;&gt; w;\n        int a = id[sa], b = id[sb];\n        if (w &lt; dist[a][b]) {          // 重边取较短者\n            dist[a][b] = dist[b][a] = w;\n            nxt[a][b] = b; nxt[b][a] = a;\n        }\n    }\n    for (int k = 0; k &lt; p; ++k) {\n        for (int i = 0; i &lt; p; ++i) {\n            if (dist[i][k] == INF) continue;\n            for (int j = 0; j &lt; p; ++j) {\n                if (dist[i][k] + dist[k][j] &lt; dist[i][j]) {\n                    dist[i][j] = dist[i][k] + dist[k][j];\n                    nxt[i][j] = nxt[i][k];\n                }\n            }\n        }\n    }\n    int r;\n    cin &gt;&gt; r;\n    while (r--) {\n        string su, sv;\n        cin &gt;&gt; su &gt;&gt; sv;\n        int u = id[su], v = id[sv];\n        cout &lt;&lt; names[u];\n        while (u != v) {\n            int w = nxt[u][v];\n            cout &lt;&lt; &quot;-&gt;(&quot; &lt;&lt; dist[u][w] &lt;&lt; &quot;)-&gt;&quot; &lt;&lt; names[w];\n            u = w;\n        }\n        cout &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.2 · 实测 0.02s / 1s"
    },
    {
      "id": "qE-20",
      "sec": "5.3",
      "title": "27351 01最小生成树",
      "source": "2023 期末 · Tough · 23E",
      "kind": "图",
      "diff": "Tough",
      "years": "2023",
      "algo": "补图连通块数 − 1",
      "complexity": "$O(n+m)$",
      "slots": [
        "23E"
      ],
      "star": 3,
      "tags": [
        "图",
        "Tough",
        "2023",
        "23E"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：补图连通块数 − 1</span><span class=\"meta-pill\">复杂度：$O(n+m)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 272ms · 81108kB</span></div><p>$n\\le10^5$ 个点的完全图，其中 $m\\le2\\times10^5$ 条边权为 1，其余权为 0，求 MST 权值和。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/27351/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/27351/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj-dsa/27351\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj-dsa/27351 ↗</a></p>",
      "answer": "<p><strong>思路</strong>：按 Kruskal 的思路，先用所有 0 边把图连成若干块，再用 1 边把这些块连起来（完全图一定能连上）。所以答案 $=$「0 边图的连通块数」$-1$。</p>\n<p>0 边图是 1 边图的<strong>补图</strong>，边数是 $O(n^2)$，不能显式建。经典做法是在补图上 BFS，并维护「还没访问的点集」：处理点 $u$ 时，扫一遍未访问集合，不和 $u$ 有 1 边的点都是补图邻居，直接加入队列。每次扫描中，被访问的点只会被处理一次；留下来的点一定和 $u$ 有 1 边，可以算到那条边头上。总复杂度 $O(n+m)$。</p>\n<p><strong>Python 坑（实测）</strong>：如果用 <code>unvisited.discard(v)</code> 逐个删除，大数据跑了 12.9s。原因是 Python 的 <code>set</code> 删除元素后<strong>不会缩小哈希表</strong>，之后每次遍历仍按原表大小扫描。改成每轮重建一个新集合 <code>{v for v in unvisited if v in one[u]}</code> 后降到 0.2s。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;list&gt;\n#include &lt;queue&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    if (!(cin &gt;&gt; n &gt;&gt; m)) return 0;\n    vector&lt;vector&lt;int&gt;&gt; one(n + 1);    // 权为 1 的边\n    for (int i = 0; i &lt; m; ++i) {\n        int a, b;\n        cin &gt;&gt; a &gt;&gt; b;\n        one[a].push_back(b);\n        one[b].push_back(a);\n    }\n    for (int i = 1; i &lt;= n; ++i) sort(one[i].begin(), one[i].end());\n\n    // 用链表维护未访问点集，在补图上 BFS，总复杂度 O((n+m) log n)\n    list&lt;int&gt; unvisited;\n    for (int i = 1; i &lt;= n; ++i) unvisited.push_back(i);\n\n    int comps = 0;\n    queue&lt;int&gt; q;\n    while (!unvisited.empty()) {\n        ++comps;\n        q.push(unvisited.front());\n        unvisited.pop_front();\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            const vector&lt;int&gt;&amp; ou = one[u];\n            for (auto it = unvisited.begin(); it != unvisited.end(); ) {\n                if (!binary_search(ou.begin(), ou.end(), *it)) {\n                    q.push(*it);\n                    it = unvisited.erase(it);\n                } else {\n                    ++it;\n                }\n            }\n        }\n    }\n    cout &lt;&lt; comps - 1 &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.3 · 实测 0.15s / 1s"
    },
    {
      "id": "qE-21",
      "sec": "5.4",
      "title": "31811 最小完全图",
      "source": "2022 期末 · Tough · 22C",
      "kind": "图",
      "diff": "Tough",
      "years": "2022",
      "algo": "Kruskal 过程中计数",
      "complexity": "$O(n\\log n)$",
      "slots": [
        "22C"
      ],
      "star": 3,
      "tags": [
        "图",
        "Tough",
        "2022",
        "22C"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：Kruskal 过程中计数</span><span class=\"meta-pill\">复杂度：$O(n\\log n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 298ms · 41632kB</span></div><p>给一棵带权树 $T$，补全成完全图 $G$（边权为整数），使 $T$ 是 $G$ 的<strong>唯一</strong> MST，并使总边权最小。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31811/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31811/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：MST 唯一的充要条件是：每条非树边 $(x,y)$ 的权值<strong>严格大于</strong>树上 $x$ 到 $y$ 路径的最大边权。所以每条非树边取「路径最大边 + 1」。</p>\n<p>直接对 $O(n^2)$ 个点对求路径最大值太慢。换个角度，<strong>按边权从小到大</strong>模拟 Kruskal 合并：合并大小为 $s_a$、$s_b$ 的两块的那条边权为 $d$，此时两块之间所有点对的路径最大值都恰好是 $d$（更早处理的边都 $\\le d$）。两块之间共 $s_a s_b$ 个点对，其中 1 条是树边本身，其余 $s_as_b-1$ 条非树边各取 $d+1$：</p>\n<div class=\"math-block\">$$\\textit{ans} \\mathrel{+}= d + (s_as_b-1)(d+1).$$</div>\n<p>样例：$1+(1\\cdot1-1)\\cdot2=1$，$1+(2\\cdot1-1)\\cdot2=3$，$2+(3\\cdot1-1)\\cdot3=8$，合计 12。</p>\n<p><strong>易错点</strong>：答案会超过 32 位整数，C++ 用 <code>long long</code>。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;numeric&gt;\n#include &lt;utility&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nstruct Edge { int u, v; long long d; };\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;Edge&gt; edges(n - 1);\n    for (int i = 0; i &lt; n - 1; ++i) {\n        cin &gt;&gt; edges[i].u &gt;&gt; edges[i].v &gt;&gt; edges[i].d;\n    }\n    sort(edges.begin(), edges.end(), [](const Edge&amp; a, const Edge&amp; b) {\n        return a.d &lt; b.d;\n    });\n    vector&lt;int&gt; fa(n + 1), sz(n + 1, 1);\n    iota(fa.begin(), fa.end(), 0);\n    auto find = [&amp;](int x) {\n        while (fa[x] != x) { fa[x] = fa[fa[x]]; x = fa[x]; }\n        return x;\n    };\n\n    long long ans = 0;\n    for (const Edge&amp; e : edges) {\n        int a = find(e.u), b = find(e.v);\n        ans += e.d + (1LL * sz[a] * sz[b] - 1) * (e.d + 1);\n        if (sz[a] &lt; sz[b]) swap(a, b);\n        fa[b] = a;\n        sz[a] += sz[b];\n    }\n    cout &lt;&lt; ans &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.4 · 实测 0.22s / 1s"
    },
    {
      "id": "qE-22",
      "sec": "5.5",
      "title": "05442 兔子与星空",
      "source": "2020 期末 · Medium · 20D",
      "kind": "图",
      "diff": "Medium",
      "years": "2020",
      "algo": "Kruskal",
      "complexity": "$O(E\\log E)$",
      "slots": [
        "20D"
      ],
      "star": 2,
      "tags": [
        "图",
        "Medium",
        "2020",
        "20D"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：Kruskal</span><span class=\"meta-pill\">复杂度：$O(E\\log E)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 38ms · 3668kB</span></div><p><strong>思路</strong>：标准最小生成树，$n\\le26$、边数 $\\le75$，Kruskal 或 Prim 都可以。难点只在读入格式：每行是「字母 $k$ 然后 $k$ 对（字母，权值）」，全部按空白切开后顺序读取即可。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/05442/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/05442/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj-dsa/05442\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj-dsa/05442 ↗</a></p>",
      "answer": "<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;numeric&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nstruct Edge { int w, u, v; };\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin &gt;&gt; n)) return 0;\n    vector&lt;Edge&gt; edges;\n    for (int i = 0; i &lt; n - 1; ++i) {\n        char cu; int k;\n        cin &gt;&gt; cu &gt;&gt; k;\n        int u = cu - &#x27;A&#x27;;\n        while (k--) {\n            char cv; int w;\n            cin &gt;&gt; cv &gt;&gt; w;\n            edges.push_back({w, u, cv - &#x27;A&#x27;});\n        }\n    }\n    sort(edges.begin(), edges.end(), [](const Edge&amp; a, const Edge&amp; b) {\n        return a.w &lt; b.w;\n    });\n    vector&lt;int&gt; fa(n);\n    iota(fa.begin(), fa.end(), 0);\n    auto find = [&amp;](int x) {\n        while (fa[x] != x) { fa[x] = fa[fa[x]]; x = fa[x]; }\n        return x;\n    };\n    int ans = 0;\n    for (const Edge&amp; e : edges) {\n        int a = find(e.u), b = find(e.v);\n        if (a != b) { fa[a] = b; ans += e.w; }\n    }\n    cout &lt;&lt; ans &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.5 · 实测 0.02s / 1s"
    },
    {
      "id": "qE-23",
      "sec": "5.6",
      "title": "21515 电话线路",
      "source": "2020 期末 · Tough · 20E",
      "kind": "图",
      "diff": "Tough",
      "years": "2020",
      "algo": "二分答案 + 0-1 BFS",
      "complexity": "$O((N+P)\\log P)$",
      "slots": [
        "20E"
      ],
      "star": 3,
      "tags": [
        "图",
        "Tough",
        "2020",
        "20E"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：二分答案 + 0-1 BFS</span><span class=\"meta-pill\">复杂度：$O((N+P)\\log P)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 44ms · 4532kB</span></div><p>从 1 到 $N$ 选一条路径，路径上最多 $K$ 条边免费，费用为剩下的边里最贵的那条（没有剩下的边则为 0）。求最小费用，1 与 $N$ 不连通时输出 $-1$。$N\\le1000$，$P\\le2000$。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/21515/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/21515/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj-dsa/21515\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj-dsa/21515 ↗</a></p>",
      "answer": "<p><strong>思路</strong>：<strong>二分答案 + 0-1 BFS</strong>。</p>\n<ul><li>判定「费用 $\\le x$ 能否做到」：路径上所有价格 $&gt;x$ 的边都必须用免费名额。把价格 $&gt;x$ 的边权设为 1、其余设为 0，求 1 到 $N$ 的最短路，看是否 $\\le K$。</li><li>判定结果关于 $x$ 单调：$x$ 越大，需要免费的边越少。</li><li>答案一定是 0 或某条边的价格，所以在这些候选值上二分。边权只有 0/1，最短路用双端队列（0 边插队首，1 边插队尾），单次 $O(N+P)$。</li></ul>\n<p>总复杂度 $O((N+P)\\log P)$。先用最大的候选值判一次：如果这都不行，说明 1 与 $N$ 不连通，输出 $-1$。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;deque&gt;\n#include &lt;iostream&gt;\n#include &lt;utility&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, p, k;\n    if (!(cin &gt;&gt; n &gt;&gt; p &gt;&gt; k)) return 0;\n    vector&lt;vector&lt;pair&lt;int, int&gt;&gt;&gt; adj(n + 1);\n    vector&lt;int&gt; cand;\n    cand.push_back(0);\n    for (int i = 0; i &lt; p; ++i) {\n        int a, b, l;\n        cin &gt;&gt; a &gt;&gt; b &gt;&gt; l;\n        adj[a].push_back(make_pair(b, l));\n        adj[b].push_back(make_pair(a, l));\n        cand.push_back(l);\n    }\n    sort(cand.begin(), cand.end());\n    cand.erase(unique(cand.begin(), cand.end()), cand.end());\n\n    // 0-1 BFS 判定费用上限 x 时所需免费边数是否 &lt;= k\n    auto ok = [&amp;](int x) -&gt; bool {\n        const int INF = n + 1;\n        vector&lt;int&gt; dist(n + 1, INF);\n        deque&lt;int&gt; dq;\n        dist[1] = 0;\n        dq.push_back(1);\n        while (!dq.empty()) {\n            int u = dq.front();\n            dq.pop_front();\n            for (const pair&lt;int, int&gt;&amp; e : adj[u]) {\n                int v = e.first, cost = (e.second &gt; x ? 1 : 0);\n                if (dist[u] + cost &lt; dist[v]) {\n                    dist[v] = dist[u] + cost;\n                    if (cost == 0) dq.push_front(v);\n                    else           dq.push_back(v);\n                }\n            }\n        }\n        return dist[n] &lt;= k;\n    };\n\n    if (!ok(cand.back())) { cout &lt;&lt; -1 &lt;&lt; &#x27;\\n&#x27;; return 0; }\n    int lo = 0, hi = (int)cand.size() - 1;\n    while (lo &lt; hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (ok(cand[mid])) hi = mid;\n        else               lo = mid + 1;\n    }\n    cout &lt;&lt; cand[lo] &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.6 · 实测 0.02s / 1s"
    },
    {
      "id": "qE-24",
      "sec": "5.7",
      "title": "01182 食物链",
      "source": "2021 期末 · Tough · 21D",
      "kind": "图",
      "diff": "Tough",
      "years": "2021",
      "algo": "带权并查集（模 3）",
      "complexity": "$O(K\\,\\alpha(N))$",
      "slots": [
        "21D"
      ],
      "star": 3,
      "tags": [
        "图",
        "Tough",
        "2021",
        "21D"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：带权并查集（模 3）</span><span class=\"meta-pill\">复杂度：$O(K\\,\\alpha(N))$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 202ms · 17780kB</span></div><p><strong>思路</strong>：<strong>带权并查集</strong>。$d[x]$ 记录 $x$ 与父结点的类别差（模 3）：0 表示同类，1 表示 $x$ 吃父结点，2 表示父结点吃 $x$。路径压缩后，$d[x]$ 就是 $x$ 相对根的类别差。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/01182/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/01182/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj-dsa/01182\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj-dsa/01182 ↗</a></p>",
      "answer": "<ul><li>「$X$ 与 $Y$ 同类」要求 $d[X]-d[Y]\\equiv0$；「$X$ 吃 $Y$」要求 $d[X]-d[Y]\\equiv1\\pmod 3$。</li><li>两者已在同一集合：直接检查上面的式子，不满足就是假话。</li><li>不在同一集合：合并 $r_X\\to r_Y$，令 $d[r_X]=d[Y]-d[X]+\\textit{rel}$，使式子成立。</li></ul>\n<p>另一种常见写法是「拆点 / 扩展域」：每个动物开 3 个点（同类、猎物、天敌），用普通并查集维护。课上可以两种都讲。</p>\n<p><strong>易错点</strong>：$X$ 或 $Y$ 大于 $N$、$X$ 吃 $X$，都直接算假话，<strong>不参与合并</strong>；路径压缩时 $d$ 要从靠近根的一端往回累加。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;numeric&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin &gt;&gt; n &gt;&gt; k)) return 0;\n    vector&lt;int&gt; fa(n + 1), d(n + 1, 0); // d[x] = (类别[x] - 类别[fa[x]]) mod 3\n    iota(fa.begin(), fa.end(), 0);\n\n    vector&lt;int&gt; path;\n    auto find = [&amp;](int x) {\n        path.clear();\n        while (fa[x] != x) { path.push_back(x); x = fa[x]; }\n        int root = x;\n        for (int i = (int)path.size() - 1; i &gt;= 0; --i) {\n            int y = path[i];\n            if (fa[y] != root) {\n                d[y] = (d[y] + d[fa[y]]) % 3;\n                fa[y] = root;\n            }\n        }\n        return root;\n    };\n\n    int fake = 0;\n    while (k--) {\n        int t, x, y;\n        cin &gt;&gt; t &gt;&gt; x &gt;&gt; y;\n        if (x &gt; n || y &gt; n || (t == 2 &amp;&amp; x == y)) { ++fake; continue; }\n        int rel = t - 1;               // 同类 0，x 吃 y 为 1\n        int rx = find(x), ry = find(y);\n        if (rx == ry) {\n            if (((d[x] - d[y]) % 3 + 3) % 3 != rel) ++fake;\n        } else {\n            fa[rx] = ry;\n            d[rx] = ((d[y] - d[x] + rel) % 3 + 3) % 3;\n        }\n    }\n    cout &lt;&lt; fake &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.7 · 实测 0.18s / 1s"
    },
    {
      "id": "qE-25",
      "sec": "5.8",
      "title": "魔塔",
      "source": "2021 期末 · Tough · 21E",
      "kind": "图",
      "diff": "Tough",
      "years": "2021",
      "algo": "按 v 枚举 + 动态维护 w 的 MST",
      "complexity": "$O(m\\log m + mn)$",
      "slots": [
        "21E"
      ],
      "star": 3,
      "tags": [
        "图",
        "Tough",
        "2021",
        "21E"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-tough\">Tough</span><span class=\"meta-pill\">算法：按 v 枚举 + 动态维护 w 的 MST</span><span class=\"meta-pill\">复杂度：$O(m\\log m + mn)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 149ms · 22256kB</span></div><p>$n\\le200$ 个点、$m\\le5\\times10^4$ 条边的无向连通图（可能有重边）。每条边有守卫，防御力 $v$、攻击力 $w$；要通过这条边，需要自己的攻击力 $a\\ge v$ 且防御力 $b\\ge w$。每点攻击力花 $A$，每点防御力花 $B$。求走遍所有点的最小花费 $Aa+Bb$。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31847/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31847/ ↗</a> · 练习赛：<a href=\"http://dsa.openjudge.cn/2026practicer/21E/\" target=\"_blank\" rel=\"noopener\">http://dsa.openjudge.cn/2026practicer/21E/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：选定 $(a,b)$ 后，可用的边是 $v\\le a$ 且 $w\\le b$ 的那些，要求它们把图连通。</p>\n<ul><li><strong>枚举 $a$</strong>：把边按 $v$ 排序，依次「解锁」。$a$ 只需取某条边的 $v$。</li><li>对每个前缀，最小的 $b$ 就是这些边关于 $w$ 的<strong>最小瓶颈生成树</strong>的最大边。最小生成树一定是最小瓶颈生成树，所以只要<strong>动态维护关于 $w$ 的最小生成森林</strong>。</li><li>加入新边 $(x,y,w)$：</li><li>$x,y$ 不连通：直接加入；</li><li>已连通：找树上 $x$–$y$ 路径上 $w$ 最大的边，若新边更小就替换它（环性质）。</li><li>树连通后，用 $A\\cdot v+B\\cdot\\max w$ 更新答案。</li></ul>\n<p>每次加边是 $O(n)$，总复杂度 $O(m\\log m+mn)$。</p>\n<p><strong>Python 实现要点（实测）</strong>：</p>\n<ul><li>第一版每次用 BFS 找树上路径，最坏数据（$v$ 递增、$w$ 递减，每条边都触发替换）本机要 2.4s。</li><li>改成「有根树 + 父指针」：两端往上爬求 LCA 得到路径最大边，替换时把被切下的子树<strong>换根</strong>（reroot，反转一段父指针）后挂到另一端。这样降到 0.2s。</li><li>剪枝：树已连通且新边 $w\\ge$ 树上最大 $w$ 时，不可能替换任何边，直接跳过。</li></ul>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;algorithm&gt;\n#include &lt;iostream&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nstruct Edge { int v, w, x, y; };\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    long long A, B;\n    if (!(cin &gt;&gt; n &gt;&gt; m &gt;&gt; A &gt;&gt; B)) return 0;\n    vector&lt;Edge&gt; edges;\n    edges.reserve(m);\n    for (int i = 0; i &lt; m; ++i) {\n        int x, y, v, w;\n        cin &gt;&gt; x &gt;&gt; y &gt;&gt; v &gt;&gt; w;\n        if (x != y) edges.push_back({v, w, x, y});\n    }\n    sort(edges.begin(), edges.end(), [](const Edge&amp; a, const Edge&amp; b) {\n        return a.v &lt; b.v;\n    });\n\n    // 有根树维护关于 w 的动态最小生成森林\n    vector&lt;int&gt; par(n + 1, 0), pw(n + 1, 0), mark(n + 1, 0);\n    int stamp = 0;\n    auto reroot = [&amp;](int u) {\n        int prev = 0, prevw = 0, cur = u;\n        while (cur) {\n            int nxt = par[cur], w0 = pw[cur];\n            par[cur] = prev; pw[cur] = prevw;\n            prev = cur; prevw = w0; cur = nxt;\n        }\n    };\n\n    int treeEdges = 0, curMax = 0;\n    long long best = -1;\n    for (const Edge&amp; e : edges) {\n        if (treeEdges == n - 1 &amp;&amp; e.w &gt;= curMax) continue;\n        ++stamp;\n        for (int u = e.x; u; u = par[u]) mark[u] = stamp;\n        int u = e.y;\n        while (u &amp;&amp; mark[u] != stamp) u = par[u];\n        if (!u) {\n            reroot(e.x);\n            par[e.x] = e.y; pw[e.x] = e.w;\n            ++treeEdges;\n            if (e.w &gt; curMax) curMax = e.w;\n        } else {\n            int lca = u, mw = -1, cut = 0, side = 0;\n            for (u = e.x; u != lca; u = par[u]) {\n                if (pw[u] &gt; mw) { mw = pw[u]; cut = u; side = 0; }\n            }\n            for (u = e.y; u != lca; u = par[u]) {\n                if (pw[u] &gt; mw) { mw = pw[u]; cut = u; side = 1; }\n            }\n            if (e.w &gt;= mw) continue;\n            par[cut] = 0; pw[cut] = 0;\n            if (side == 0) { reroot(e.x); par[e.x] = e.y; pw[e.x] = e.w; }\n            else           { reroot(e.y); par[e.y] = e.x; pw[e.y] = e.w; }\n            curMax = 0;\n            for (int i = 1; i &lt;= n; ++i) if (par[i] &amp;&amp; pw[i] &gt; curMax) curMax = pw[i];\n        }\n        if (treeEdges == n - 1) {\n            long long cost = A * e.v + B * curMax;\n            if (best &lt; 0 || cost &lt; best) best = cost;\n        }\n    }\n    cout &lt;&lt; best &lt;&lt; &#x27;\\n&#x27;;\n    return 0;\n}</code></pre>",
      "note": "讲义 §5.8 · 实测 0.31s / 1s†"
    },
    {
      "id": "qE-26",
      "sec": "6.1",
      "title": "02804 词典",
      "source": "2022 期末 · Easy · 22D",
      "kind": "哈希",
      "diff": "Easy",
      "years": "2022",
      "algo": "dict",
      "complexity": "$O(n)$",
      "slots": [
        "22D"
      ],
      "star": 1,
      "tags": [
        "哈希",
        "Easy",
        "2022",
        "22D"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-easy\">Easy</span><span class=\"meta-pill\">算法：dict</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 167ms · 46680kB</span></div><p><strong>思路</strong>：外语单词 → 英文单词建 <code>dict</code>，查不到输出 <code>eh</code>。唯一要注意的是读入：词典与文档之间隔一个空行，按行读入找空行即可。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/02804/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/02804/ ↗</a> · sol101 参考：<a href=\"https://fuynaloft.github.io/sol101/oj/02804\" target=\"_blank\" rel=\"noopener\">https://fuynaloft.github.io/sol101/oj/02804 ↗</a></p>",
      "answer": "<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;sstream&gt;\n#include &lt;string&gt;\n#include &lt;unordered_map&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    unordered_map&lt;string, string&gt; dict;\n    dict.reserve(1 &lt;&lt; 17);\n    string line;\n    while (getline(cin, line)) {\n        if (!line.empty() &amp;&amp; line.back() == &#x27;\\r&#x27;) line.pop_back();\n        if (line.empty()) break;       // 词典与查询间以空行分隔\n        istringstream iss(line);\n        string en, fo;\n        iss &gt;&gt; en &gt;&gt; fo;\n        dict[fo] = en;\n    }\n    string w;\n    while (cin &gt;&gt; w) {\n        auto it = dict.find(w);\n        cout &lt;&lt; (it != dict.end() ? it-&gt;second : &quot;eh&quot;) &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §6.1 · 实测 0.08s / 3s(总)"
    },
    {
      "id": "qE-27",
      "sec": "6.2",
      "title": "31809 回文子序列",
      "source": "2023 期末 · Medium · 23B",
      "kind": "哈希",
      "diff": "Medium",
      "years": "2023",
      "algo": "记录首次出现位置",
      "complexity": "$O(n)$",
      "slots": [
        "23B"
      ],
      "star": 2,
      "tags": [
        "哈希",
        "Medium",
        "2023",
        "23B"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-medium\">Medium</span><span class=\"meta-pill\">算法：记录首次出现位置</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 161ms · 40164kB</span></div><p>判断序列是否有长度 $\\ge3$ 的回文<strong>子序列</strong>。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31809/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31809/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：长度 $\\ge3$ 的回文子序列存在 $\\iff$ 存在长度恰为 3 的回文子序列 $a_i\\,a_k\\,a_j$ $\\iff$ 存在 $i&lt;j$，$a_i=a_j$ 且 $j-i\\ge2$。必要性：取任一长度 $\\ge3$ 的回文子序列，它的首、尾、中间任一个元素就构成长度 3 的回文。</p>\n<p>所以只需记录每个值<strong>第一次</strong>出现的位置，扫描时看当前位置与它的距离是否 $\\ge2$。</p>\n<p><strong>易错点</strong>：<code>1 1 2</code> 是 NO（两个 1 相邻，中间没有元素）；<code>1 2 2 1</code> 是 YES（<code>1 2 1</code>）。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;unordered_map&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int T;\n    if (!(cin &gt;&gt; T)) return 0;\n    while (T--) {\n        int n;\n        cin &gt;&gt; n;\n        unordered_map&lt;int, int&gt; firstPos;\n        firstPos.reserve(n * 2);\n        bool ok = false;\n        for (int j = 0; j &lt; n; ++j) {\n            int x;\n            cin &gt;&gt; x;\n            auto it = firstPos.find(x);\n            if (it != firstPos.end()) {\n                if (j - it-&gt;second &gt;= 2) ok = true;\n            } else {\n                firstPos[x] = j;\n            }\n        }\n        cout &lt;&lt; (ok ? &quot;YES\\n&quot; : &quot;NO\\n&quot;);\n    }\n    return 0;\n}</code></pre>",
      "note": "讲义 §6.2 · 实测 0.12s / 1s"
    },
    {
      "id": "qE-28",
      "sec": "6.3",
      "title": "数字去重",
      "source": "2020 期末 · Easy · 20A",
      "kind": "哈希",
      "diff": "Easy",
      "years": "2020",
      "algo": "集合去重 + 流式读写",
      "complexity": "$O(n)$",
      "slots": [
        "20A"
      ],
      "star": 1,
      "tags": [
        "哈希",
        "Easy",
        "2020",
        "20A"
      ],
      "statement": "<div class=\"exam-meta-bar\"><span class=\"meta-pill diff-easy\">Easy</span><span class=\"meta-pill\">算法：集合去重 + 流式读写</span><span class=\"meta-pill\">复杂度：$O(n)$</span><span class=\"meta-pill pill-ac\">C++14 标程 · OJ 基准 971ms · 85956kB</span></div><p>多组数据，每组 $n\\le10^6$ 个数，去掉重复的，只保留第一次出现的，按原顺序输出。内存 <strong>128MB</strong>。</p><p class=\"exam-links\"><a href=\"http://cs101.openjudge.cn/practice/31845/\" target=\"_blank\" rel=\"noopener\">http://cs101.openjudge.cn/practice/31845/ ↗</a> · 练习赛：<a href=\"http://dsa.openjudge.cn/2026practicer/20A/\" target=\"_blank\" rel=\"noopener\">http://dsa.openjudge.cn/2026practicer/20A/ ↗</a></p>",
      "answer": "<p><strong>思路</strong>：哈希集合记录见过的数，顺序扫描，没见过的输出。算法是送分的，但 <strong>Python 的内存会卡住</strong>。</p>\n<p><strong>OpenJudge 提交过程</strong>：</p>\n<ul><li>第一版 <code>&#x27; &#x27;.join(dict.fromkeys(data[pos:pos+n]))</code> 写起来最短，但被判 <strong>MLE</strong>。$10^6$ 个互不相同的数时，<code>split()</code> 出的 token 列表、<code>dict</code>、最后 <code>join</code> 时一次性生成的百万个字符串同时存在，实测峰值约 200MB。</li><li>第二版（下面的代码）<strong>AC</strong>，合计 971ms / 85956kB。改动有三处：</li><li><code>re.finditer</code> 逐个取数，不建 token 列表；</li><li>用 <code>int</code> 的集合去重；</li><li>每攒 4096 个结果就写出一次，不在最后一次性 <code>join</code>。</li></ul>\n<p><strong>易错点</strong>：分批写出时，空格要写在<strong>每批前面</strong>（第一批除外）。如果写在每批后面，去重后个数恰好是 4096 的倍数时行末会多一个空格。</p>\n<p>C++ 用 <code>unordered_set</code> + 逐个输出即可，没有这些顾虑。</p>\n<pre class=\"code-block\" data-lang=\"cpp\"><code class=\"language-cpp\">#include &lt;iostream&gt;\n#include &lt;unordered_set&gt;\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int T;\n    if (!(cin &gt;&gt; T)) return 0;\n    while (T--) {\n        int n;\n        cin &gt;&gt; n;\n        unordered_set&lt;int&gt; seen;\n        seen.reserve(min(n, 200000) * 2);\n        bool first = true;\n        for (int i = 0; i &lt; n; ++i) {\n            int x;\n            cin &gt;&gt; x;\n            if (seen.insert(x).second) {   // 首次出现时直接流式输出，极省内存\n                if (!first) cout &lt;&lt; &#x27; &#x27;;\n                cout &lt;&lt; x;\n                first = false;\n            }\n        }\n        cout &lt;&lt; &#x27;\\n&#x27;;\n    }\n    return 0;\n}</code></pre>\n<p>## 附：验证方式</p>\n<div class=\"table-wrap\"><table><thead><tr><th>层次</th><th>内容</th></tr></thead><tbody><tr><td>样例</td><td>28 道题的题面样例全部通过</td></tr><tr><td>对拍</td><td>31202、31806、31807、31808、1000007、27351、31810、31811、31812、31809、05444、05472、21509、02406、21515、括号替换、01035、树上求和、01182、魔塔、数字去重、03702 与暴力解法随机对拍（各 150–300 组）</td></tr><tr><td>jensen 数据</td><td><code>~/git/cs101.openjudge.cn/data/openjudge/tests/</code> 下的数据：24 道题 747 个测试点全部通过</td></tr><tr><td>自造大数据</td><td>数字去重、括号替换、树上求和、魔塔没有现成数据，在 jensen 上用自造最大规模数据（含最坏情况）测时间与内存</td></tr><tr><td>OpenJudge</td><td>练习赛 2026practicer 全部 30 个题位 Python3 提交 AC（见 1.5 节）</td></tr></tbody></table></div>",
      "note": "讲义 §6.3 · 实测 1.00s / 1s† · 第 1 次 MLE，改为流式读写后 AC"
    }
  ],
  "cheats": [
    {
      "title": "2020–2025 历年真题考点速查矩阵",
      "html": "<div class=\"table-wrap\"><table>\n<thead><tr><th>年份</th><th>A / E 题位分布与核心考点</th></tr></thead>\n<tbody>\n<tr><td><strong>2025</strong></td><td>02406 字符串乘方(KMP) · 30363 动态图连通性(并查集) · 31202 这也是逆序对?(双指针) · 31806 禁用词构造(二分) · 31807 哈夫曼树I(双队列)</td></tr>\n<tr><td><strong>2024</strong></td><td>05414 重建二叉树(显式栈) · 01961 前缀周期(KMP) · 21509 中位数(对顶堆) · 31808 宇宙文明冲突(旋转+BIT) · 1000007 匹配(Z函数)</td></tr>\n<tr><td><strong>2023</strong></td><td>05443 兔子与樱花(Floyd) · 31202 这也是逆序对?(双指针) · 05444 堆栈操作(栈) · 27351 01最小生成树(补图BFS) · 31809 回文子序列(哈希)</td></tr>\n<tr><td><strong>2022</strong></td><td>05472 逆序对(归并) · 02804 词典(哈希) · 31810 循环串(border链) · 31811 最小完全图(Kruskal计数) · 31812 平衡二叉树(树上增量)</td></tr>\n<tr><td><strong>2021</strong></td><td>括号替换(栈) · 01035 拼写检查(编辑距离1) · 树上求和(S表达式) · 01182 食物链(带权并查集) · 魔塔(动态MST)</td></tr>\n<tr><td><strong>2020</strong></td><td>数字去重(流式哈希) · 03702 距离排序(稳定排序) · 21509 中位数(对顶堆) · 05442 兔子与星空(Kruskal) · 21515 电话线路(二分+0-1BFS)</td></tr>\n</tbody></table></div>"
    },
    {
      "title": "常见算法模型识别触发词",
      "html": "<ul>\n<li><strong>重复 / 周期 / 前后缀相同</strong> → KMP <code>next</code> 链 / Z 函数</li>\n<li><strong>动态中位数 / 第 k 小</strong> → 对顶堆（大顶堆 + 小顶堆）</li>\n<li><strong>逆序对 / 二维偏序 / 单点加区间和</strong> → 归并排序 / 离散化 + 树状数组</li>\n<li><strong>动态连通 / 敌对关系 / 连通点对数</strong> → 并查集 / 带权并查集</li>\n<li><strong>完全图最小生成树（0/1 边）</strong> → 补图 BFS（维护未访问链表/集合）</li>\n<li><strong>最多 K 条免费边 / 最大值最小化</strong> → 二分答案 + 0-1 BFS / Dijkstra</li>\n<li><strong>链状树 $n=10^5$ 遍历</strong> → 显式栈 / BFS 序（严禁 Python 递归）</li>\n</ul>"
    }
  ]
});
window.EXAM_YEARS = {
  "2020": [
    {
      "slot": "20A",
      "title": "数字去重",
      "sec": "6.3",
      "mem": "85956kB",
      "time": "971ms",
      "qid": "qE-28",
      "diff": "Easy",
      "kind": "哈希",
      "algo": "集合去重 + 流式读写"
    },
    {
      "slot": "20B",
      "title": "03702 距离排序",
      "sec": "3.6",
      "mem": "3648kB",
      "time": "36ms",
      "qid": "qE-12",
      "diff": "Easy",
      "kind": "排序与计数",
      "algo": "稳定排序"
    },
    {
      "slot": "20C",
      "title": "21509 序列的中位数",
      "sec": "3.4",
      "mem": "20644kB",
      "time": "163ms",
      "qid": "qE-10",
      "diff": "Medium",
      "kind": "排序与计数",
      "algo": "对顶堆"
    },
    {
      "slot": "20D",
      "title": "05442 兔子与星空",
      "sec": "5.5",
      "mem": "3668kB",
      "time": "38ms",
      "qid": "qE-22",
      "diff": "Medium",
      "kind": "图",
      "algo": "Kruskal"
    },
    {
      "slot": "20E",
      "title": "21515 电话线路",
      "sec": "5.6",
      "mem": "4532kB",
      "time": "44ms",
      "qid": "qE-23",
      "diff": "Tough",
      "kind": "图",
      "algo": "二分答案 + 0-1 BFS"
    }
  ],
  "2021": [
    {
      "slot": "21A",
      "title": "括号替换",
      "sec": "4.4",
      "mem": "6460kB",
      "time": "133ms",
      "qid": "qE-16",
      "diff": "Medium",
      "kind": "栈与树",
      "algo": "栈匹配，种类不同计 1"
    },
    {
      "slot": "21B",
      "title": "01035 拼写检查",
      "sec": "2.6",
      "mem": "5168kB",
      "time": "563ms",
      "qid": "qE-06",
      "diff": "Medium",
      "kind": "字符串",
      "algo": "编辑距离为 1 的判定"
    },
    {
      "slot": "21C",
      "title": "树上求和",
      "sec": "4.5",
      "mem": "49968kB",
      "time": "2030ms",
      "qid": "qE-17",
      "diff": "Medium",
      "kind": "栈与树",
      "algo": "预处理空树 + 分块切词 + 栈"
    },
    {
      "slot": "21D",
      "title": "01182 食物链",
      "sec": "5.7",
      "mem": "17780kB",
      "time": "202ms",
      "qid": "qE-24",
      "diff": "Tough",
      "kind": "图",
      "algo": "带权并查集（模 3）"
    },
    {
      "slot": "21E",
      "title": "魔塔",
      "sec": "5.8",
      "mem": "22256kB",
      "time": "149ms",
      "qid": "qE-25",
      "diff": "Tough",
      "kind": "图",
      "algo": "按 v 枚举 + 动态维护 w 的 MST"
    }
  ],
  "2022": [
    {
      "slot": "22A",
      "title": "31810 循环串",
      "sec": "2.3",
      "mem": "7816kB",
      "time": "66ms",
      "qid": "qE-03",
      "diff": "Tough",
      "kind": "字符串",
      "algo": "枚举所有 border → 所有周期"
    },
    {
      "slot": "22B",
      "title": "05472 求逆序对数",
      "sec": "3.1",
      "mem": "14632kB",
      "time": "470ms",
      "qid": "qE-07",
      "diff": "Medium",
      "kind": "排序与计数",
      "algo": "归并排序"
    },
    {
      "slot": "22C",
      "title": "31811 最小完全图",
      "sec": "5.4",
      "mem": "41632kB",
      "time": "298ms",
      "qid": "qE-21",
      "diff": "Tough",
      "kind": "图",
      "algo": "Kruskal 过程中计数"
    },
    {
      "slot": "22D",
      "title": "02804 词典",
      "sec": "6.1",
      "mem": "46680kB",
      "time": "167ms",
      "qid": "qE-26",
      "diff": "Easy",
      "kind": "哈希",
      "algo": "dict"
    },
    {
      "slot": "22E",
      "title": "31812 平衡二叉树",
      "sec": "4.3",
      "mem": "17692kB",
      "time": "133ms",
      "qid": "qE-15",
      "diff": "Tough",
      "kind": "栈与树",
      "algo": "子树大小 + 根到叶的增量累加"
    }
  ],
  "2023": [
    {
      "slot": "23A",
      "title": "05443 兔子与樱花",
      "sec": "5.2",
      "mem": "6640kB",
      "time": "41ms",
      "qid": "qE-19",
      "diff": "Medium",
      "kind": "图",
      "algo": "Floyd + 路径还原"
    },
    {
      "slot": "23B",
      "title": "31809 回文子序列",
      "sec": "6.2",
      "mem": "40164kB",
      "time": "161ms",
      "qid": "qE-27",
      "diff": "Medium",
      "kind": "哈希",
      "algo": "记录首次出现位置"
    },
    {
      "slot": "23C",
      "title": "31202 这也是逆序对?",
      "sec": "3.2",
      "mem": "34084kB",
      "time": "226ms",
      "qid": "qE-08",
      "diff": "Medium",
      "kind": "排序与计数",
      "algo": "变形 $c=a-b$ + 排序双指针"
    },
    {
      "slot": "23D",
      "title": "05444 堆栈基本操作",
      "sec": "4.1",
      "mem": "3648kB",
      "time": "32ms",
      "qid": "qE-13",
      "diff": "Easy",
      "kind": "栈与树",
      "algo": "栈模拟"
    },
    {
      "slot": "23E",
      "title": "27351 01最小生成树",
      "sec": "5.3",
      "mem": "81108kB",
      "time": "272ms",
      "qid": "qE-20",
      "diff": "Tough",
      "kind": "图",
      "algo": "补图连通块数 − 1"
    }
  ],
  "2024": [
    {
      "slot": "24A",
      "title": "05414 中根+后根重建二叉树",
      "sec": "4.2",
      "mem": "3812kB",
      "time": "37ms",
      "qid": "qE-14",
      "diff": "Easy",
      "kind": "栈与树",
      "algo": "分治（显式栈）"
    },
    {
      "slot": "24B",
      "title": "01961 前缀中的周期",
      "sec": "2.2",
      "mem": "20236kB",
      "time": "750ms",
      "qid": "qE-02",
      "diff": "Medium",
      "kind": "字符串",
      "algo": "KMP，对每个前缀求周期"
    },
    {
      "slot": "24C",
      "title": "31808 宇宙文明冲突计数",
      "sec": "3.3",
      "mem": "82080kB",
      "time": "1229ms",
      "qid": "qE-09",
      "diff": "Tough",
      "kind": "排序与计数",
      "algo": "旋转 45° + 树状数组数顺序对"
    },
    {
      "slot": "24D",
      "title": "21509 序列的中位数",
      "sec": "3.4",
      "mem": "20052kB",
      "time": "165ms",
      "qid": "qE-10",
      "diff": "Medium",
      "kind": "排序与计数",
      "algo": "对顶堆"
    },
    {
      "slot": "24E",
      "title": "1000007 匹配",
      "sec": "2.4",
      "mem": "32496kB",
      "time": "1512ms",
      "qid": "qE-04",
      "diff": "Tough",
      "kind": "字符串",
      "algo": "Z 函数求 LCP + 区间夹逼"
    }
  ],
  "2025": [
    {
      "slot": "25A",
      "title": "02406 字符串乘方",
      "sec": "2.1",
      "mem": "50020kB",
      "time": "1494ms",
      "qid": "qE-01",
      "diff": "Medium",
      "kind": "字符串",
      "algo": "KMP 求最小周期"
    },
    {
      "slot": "25B",
      "title": "30363 动态图连通性",
      "sec": "5.1",
      "mem": "59772kB",
      "time": "402ms",
      "qid": "qE-18",
      "diff": "Medium",
      "kind": "图",
      "algo": "并查集维护 $\\sum\\binom{k}{2}$"
    },
    {
      "slot": "25C",
      "title": "31806 带禁用词的字符串构造",
      "sec": "2.5",
      "mem": "24744kB",
      "time": "228ms",
      "qid": "qE-05",
      "diff": "Medium",
      "kind": "字符串",
      "algo": "分块长度前缀和 + 二分"
    },
    {
      "slot": "25D",
      "title": "31202 这也是逆序对?",
      "sec": "3.2",
      "mem": "34092kB",
      "time": "224ms",
      "qid": "qE-08",
      "diff": "Medium",
      "kind": "排序与计数",
      "algo": "变形 $c=a-b$ + 排序双指针"
    },
    {
      "slot": "25E",
      "title": "31807 哈夫曼树 I",
      "sec": "3.5",
      "mem": "79972kB",
      "time": "3410ms",
      "qid": "qE-11",
      "diff": "Tough",
      "kind": "排序与计数",
      "algo": "同权值成组 + 双队列哈夫曼"
    }
  ]
};
