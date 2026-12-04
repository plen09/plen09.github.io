window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: "exam",
  num: "E",
  title: "历年机考真题",
  subtitle: "2020–2025 · 28 题 · 思路 · 复杂度 · 易错点",
  intro: "六年期末机考共 30 个题位、28 道不同的题（31202 与 21509 各考过两次）。这一章按“字符串 → 排序与计数 → 栈与树 → 图 → 哈希”重排，每题给出题意、核心算法、复杂度和最容易丢分的细节。复习时先自己判断“这题该用哪个模型”，再对照思路；动手写时重点关注 Python 的时限与内存，以及 C++ 的 long long。",
  links: [
    { label: "真题讲义（完整代码）", href: "assets/reference/DSA_previous_exam_solutions.md" },
    { label: "2026 练习赛（30 个题位）", href: "http://dsa.openjudge.cn/2026practicer/" },
    { label: "练习题清单 PDF", href: "assets/reference/DSA_exam_practice_list.pdf" }
  ],
  knowledge: [
    {
      id: "kE-01",
      title: "字符串：border、周期与 Z 函数",
      tags: ["KMP", "border", "周期", "Z 函数"],
      body: `<p>长度 <code>n</code> 的串 <code>s</code>，最长真 border（既是前缀又是后缀的最长真子串）为 <code>b = next[n−1]</code>，则最小周期</p>
<p class="formula">p = n − b</p>
<ul>
<li><code>s</code> 能写成 <code>a^k</code> <strong>当且仅当</strong> <code>p | n</code>，此时最大 <code>k = n/p</code>；</li>
<li>所有 border 沿 <code>next</code> 链依次得到：<code>b → next[b−1] → …</code>，每个 border <code>b'</code> 对应周期 <code>n−b'</code>；</li>
<li>“在两边补字符成 <code>S^k</code>”类问题要枚举<strong>所有</strong>周期，不能只取最小周期；</li>
<li>Z 函数 <code>z[i]</code> 表示 <code>s[i:]</code> 与 <code>s</code> 的最长公共前缀；对 <code>S[i0:]+'#'+S</code> 求 Z，就能一次得到所有 <code>lcp</code>。</li>
</ul>
<p>编辑距离为 1 的判定：等长看“恰好一个位置不同”；差 1 看“跳过长串第一个不同字符后是否相等”；差 ≥2 直接排除。</p>`,
      tip: "KMP 的 next 同时编码 border 与周期信息。凡是“重复”“循环节”“前后缀相同”，先想 next 链。"
    },
    {
      id: "kE-02",
      title: "排序与计数：先变形，再排序",
      tags: ["逆序对", "双指针", "对顶堆", "哈夫曼"],
      body: `<ul>
<li><strong>逆序对</strong>：归并合并时若 <code>right[j] &lt; left[i]</code>，一次贡献 <code>len(left)−i</code>；相等不算逆序，所以 <code>left[i] &lt;= right[j]</code> 时先取左边。</li>
<li><strong>条件对称</strong>：<code>a_i+a_j &gt; b_i+b_j ⇔ c_i+c_j &gt; 0</code>（<code>c=a−b</code>），与下标顺序无关，可以排序后双指针。</li>
<li><strong>坐标旋转</strong>：令 <code>u=x+y, v=x−y</code>，则 <code>|dy| ≤ |dx| ⇔ du·dv ≥ 0</code>；按 <code>(u,v)</code> 排序后，问题变成统计非严格顺序对，用离散化 + 树状数组。</li>
<li><strong>对顶堆</strong>：<code>low</code> 存较小一半（大根堆，Python 存负数），<code>high</code> 存较大一半；维持 <code>len(low)==len(high)</code> 或 <code>len(low)==len(high)+1</code>，奇数个时中位数为 <code>−low[0]</code>。</li>
<li><strong>哈夫曼</strong>：WPL 等于所有内部结点权值之和。同权值结点可压成 <code>(w,c)</code> 成批合并；合并出的新权值单调不减，可用两个队列代替堆。</li>
</ul>`,
      tip: "题名常是烟雾弹（“这也是逆序对?”其实与逆序对无关）。先把不等式整理成“只和某个量有关”，再看能不能排序。"
    },
    {
      id: "kE-03",
      title: "栈与树：模拟、重建与树上增量",
      tags: ["栈", "遍历", "子树大小", "S-表达式"],
      body: `<ul>
<li><strong>出栈序列判定</strong>：<code>1..n</code> 依次进栈，对每个目标 <code>x</code> 把 ≤x 的未进栈元素压入，栈顶必须是 <code>x</code>；出现范围外的数直接判 NO。</li>
<li><strong>中序 + 后序 → 前序</strong>：后序末尾是根，中序定位根后切左右；用字典存中序下标，链状树用<strong>显式栈</strong>避免递归爆栈（先压右子树再压左子树）。</li>
<li><strong>删叶子使不平衡值最小</strong>：删除只影响祖先。某侧大小 <code>s</code>、另一侧 <code>o</code>，该侧减 1 后：<code>s&gt;o</code> 时不平衡值 −1，<code>s≤o</code> 时 +1。从根向下累加增量，到叶子取最小。</li>
<li><strong>S-表达式</strong>：<code>()</code> 是空树，<code>(v L R)</code> 是非空树；用“当前路径和 + 祖先值栈”遍历，遇到叶子检查路径和。</li>
</ul>`,
      tip: "树题先问“递归深度会不会到 n”：链状树必须改显式栈或 BFS 序，否则 Python 直接 RecursionError。"
    },
    {
      id: "kE-04",
      title: "图：并查集、最短路与 MST 变体",
      tags: ["并查集", "Floyd", "MST", "补图"],
      body: `<ul>
<li><strong>动态连通点对</strong>：答案 <code>Σ C(k,2)</code>。合并大小 <code>s_a, s_b</code> 的两块时，新增 <code>s_a·s_b</code> 对，增量维护。</li>
<li><strong>带权并查集</strong>：<code>d[x]</code> 表示 <code>x</code> 与父结点的类别差（模 3）；合并时令 <code>d[rx] = d[y] − d[x] + rel</code>。</li>
<li><strong>Floyd + 路径还原</strong>：<code>nxt[i][j]</code> 记录从 <code>i</code> 到 <code>j</code> 的第一步，松弛时更新为 <code>nxt[i][k]</code>。</li>
<li><strong>补图 BFS</strong>：0 边图的连通块数减 1 就是 MST 权值；用“未访问集合”在补图上 BFS，总代价 <code>O(n+m)</code>。</li>
<li><strong>MST 唯一</strong>：每条非树边严格大于树上路径最大边。按 Kruskal 合并 <code>s_a, s_b</code> 时，块间非树边取 <code>d+1</code>，贡献 <code>d+(s_a s_b−1)(d+1)</code>。</li>
<li><strong>二分答案 + 0-1 BFS</strong>：价格 &gt; x 的边记 1，其余记 0，双端队列求最短路。</li>
</ul>`,
      tip: "图题先数规模：完全图不能显式建边（补图 BFS）；只有 30 个点可以 Floyd；单源非负权用 Dijkstra；最多 K 条免费边常是二分 + 0-1 BFS。"
    },
    {
      id: "kE-05",
      title: "哈希与去重：顺序、首次位置与流式 I/O",
      tags: ["dict", "set", "去重", "内存"],
      body: `<ul>
<li><strong>词典</strong>：外语 → 英文建 <code>dict</code>，查不到输出 <code>eh</code>；词典与文档之间隔一个空行。</li>
<li><strong>回文子序列</strong>：存在长度 ≥3 的回文子序列 <code>⇔</code> 存在 <code>i&lt;j</code>，<code>a_i=a_j</code> 且 <code>j−i≥2</code>。只需记录每个值<strong>第一次</strong>出现的位置。</li>
<li><strong>顺序去重</strong>：保留第一次出现的元素。算法是 <code>O(n)</code>，但 <code>n=10^6</code> 时 Python 的内存才是难点。</li>
<li><strong>流式读写</strong>：<code>re.finditer</code> 逐个取数，用 <code>set</code> 去重，每 4096 个结果写出一次；不要 <code>split()</code> 后再 <code>dict.fromkeys</code>。</li>
</ul>`,
      tip: "哈希题先确认“顺序是否重要”：只判存在用 set；要保留首次出现顺序就用 seen + 输出列表。百万级数据优先考虑内存而不是代码短。"
    },
    {
      id: "kE-06",
      title: "考场策略：时限、内存与语言选择",
      tags: ["策略", "Python", "内存", "long long"],
      body: `<ul>
<li><strong>Python 接近时限</strong>：31808（树状数组）、31807（哈夫曼）、1000007（Z 函数）、数字去重、树上求和。考场上优先写 C++，或用讲义里的优化写法。</li>
<li><strong>内存</strong>：01961 限 64MB，<code>next</code> 用 <code>array('i')</code>；树上求和限 64MB，用 <code>translate</code> + 分块 <code>findall</code>，不要 <code>re.sub</code>。</li>
<li><strong>递归</strong>：链状树（05414、31812）深度可达 <code>n</code>，改用显式栈或 BFS 序。</li>
<li><strong>溢出</strong>：31811、31807 答案可达 <code>10^17</code>，C++ 必须 <code>long long</code>。</li>
<li><strong>I/O</strong>：<code>sys.stdin.buffer.read().split()</code> 一次读入；输出先放列表再一次 <code>join</code>。</li>
</ul>`,
      tip: "先花 30 秒看全部题面，按“送分 → 有思路 → 难题”排序。Python 选手遇到 10^5 以上的树状数组/堆，先估算常数再决定是否换 C++。"
    }
  ],
  questions: [
    {
      id: "qE-01",
      title: "02406 字符串乘方",
      source: "2025 期末 · Medium",
      kind: "字符串",
      star: 2,
      statement: `<p>多组输入，每行一个串 <code>s</code>（<code>|s| ≤ 10^6</code>），求最大的 <code>n</code>，使 <code>s = a^n</code>。以单独一行 <code>.</code> 结尾。</p>
<p><a href="http://cs101.openjudge.cn/practice/02406/" target="_blank" rel="noopener">OJ 02406 ↗</a></p>`,
      answer: `<p><strong>核心</strong>：KMP 的 <code>next</code> 数组。最长真 border 为 <code>b = next[n−1]</code>，最小周期 <code>p = n − b</code>。</p>
<ul>
<li><code>p | n</code> → 答案 <code>n/p</code>；否则只能是 <code>s^1</code>，输出 1。</li>
<li>理由：若 <code>s=a^k (k≥2)</code>，则 <code>|a|</code> 是周期；由周期引理，最小周期 <code>p</code> 整除 <code>|a|</code>，从而整除 <code>n</code>。</li>
</ul>
<pre><code>p = n - nxt[-1]
ans = n // p if n % p == 0 else 1</code></pre>
<p><strong>易错</strong>：行末可能有 <code>\\r</code>，用 <code>rstrip('\\r')</code>，<strong>不能</strong> <code>strip()</code>（串可能含空格）。</p>`,
      note: "完整推导与代码见讲义 §2.1。"
    },
    {
      id: "qE-02",
      title: "01961 前缀中的周期",
      source: "2024 期末 · Medium",
      kind: "字符串",
      star: 2,
      statement: `<p>对串 <code>S</code> 的每个前缀（长度 <code>L ≥ 2</code>），若它能写成 <code>A^K (K&gt;1)</code>，输出 <code>L</code> 与最大的 <code>K</code>。多组数据，内存限制 64MB。</p>
<p><a href="http://cs101.openjudge.cn/practice/01961/" target="_blank" rel="noopener">OJ 01961 ↗</a></p>`,
      answer: `<p>对每个前缀做一遍“字符串乘方”：长度为 <code>L=i+1</code> 的前缀，border <code>k=next[i]</code>，最小周期 <code>L−k</code>；当</p>
<p class="formula">k &gt; 0 且 (L−k) | L</p>
<p>时输出 <code>L, L/(L−k)</code>。</p>
<ul>
<li><strong>易错 1</strong>：<code>k&gt;0</code> 不能漏，否则 <code>L−k=L</code> 也整除 <code>L</code>，会输出 <code>K=1</code>。</li>
<li><strong>易错 2</strong>：每组后面输出一个空行。</li>
<li><strong>内存</strong>：<code>next</code> 用 <code>array('i')</code>；每组算完立即写出，不要攒所有输出。</li>
<li>用 <code>bytes</code> 读串，<code>s[i]</code> 得到 int，比较更快。</li>
</ul>`,
      note: "完整代码见讲义 §2.2。"
    },
    {
      id: "qE-03",
      title: "31810 循环串",
      source: "2022 期末 · Tough",
      kind: "字符串",
      star: 3,
      statement: `<p>在串 <code>A</code>（<code>|A| ≤ 10^5</code>）的两边添加字符，使它变成 <code>S^k (k≥2)</code>。求最少添加多少个字符。</p>
<p><a href="http://cs101.openjudge.cn/practice/31810/" target="_blank" rel="noopener">OJ 31810 ↗</a></p>`,
      answer: `<p>设最终串周期为 <code>p</code>。只要 <code>A</code> 有周期 <code>p</code>，就能向两边按周期延拓；最终长度取“<code>p</code> 的倍数、<code>≥n</code>、<code>≥2p</code>”中的最小值，因此</p>
<p class="formula">cost(p) = max(2p, ⌈n/p⌉·p) − n</p>
<ul>
<li><code>p ≥ n</code> 时最优取 <code>p=n</code>，代价 <code>n</code>（补成 <code>AA</code>）；</li>
<li><code>p &lt; n</code> 的周期正好是 <code>n−b</code>，<code>b</code> 取遍所有 border，沿 <code>next</code> 链枚举；</li>
<li><strong>不能只取最小周期</strong>：<code>p≤n/2</code> 与 <code>p&gt;n/2</code> 时代价公式的两段性质不同，必须枚举所有周期取最小。</li>
</ul>
<p>样例 <code>sycstudiosyc</code>：唯一 border 为 <code>syc</code>，<code>p=9</code>，代价 <code>max(18,18)−12=6</code>。</p>`,
      note: "链长最多 O(n)，总复杂度 O(n)。完整代码见讲义 §2.3。"
    },
    {
      id: "qE-04",
      title: "1000007 匹配",
      source: "2024 期末 · Tough",
      kind: "字符串",
      star: 3,
      statement: `<p>给串 <code>S</code> 和等长 01 串 <code>P</code>，构造非空 <code>T</code>，使 <code>T</code> 在 <code>S</code> 中的出现位置恰好是 <code>P</code> 中为 1 的位置（<code>T</code> 放不下的位置必须为 0）。<code>P</code> 含 1 时输出最长的合法 <code>T</code>；<code>P</code> 全 0 时输出 <code>S</code> 后接 <code>a</code>；无解输出 <code>-1</code>。</p>
<p><a href="https://jensen.zhengmao.ltd/practice/1000007/" target="_blank" rel="noopener">jensen 1000007 ↗</a></p>`,
      answer: `<ol>
<li><code>P</code> 全 0：<code>T=S+'a'</code> 比 <code>S</code> 长，必然不出现。</li>
<li>否则设第一个 1 在 <code>i0</code>，<code>T</code> 一定是 <code>S[i0:]</code> 的某个前缀，只需确定长度 <code>L</code>。</li>
<li>记 <code>lcp_i</code> 为 <code>S[i:]</code> 与 <code>S[i0:]</code> 的最长公共前缀。“<code>T</code> 在位置 <code>i</code> 出现” <code>⇔ lcp_i ≥ L</code>。</li>
<li>条件化为
<p class="formula">max<sub>P_i=0</sub> lcp_i &lt; L ≤ min<sub>P_i=1</sub> lcp_i</p>
取 <code>L = min<sub>P_i=1</sub> lcp_i</code> 就是最长解；区间为空则无解。</li>
</ol>
<p>所有 <code>lcp_i</code> 用 Z 函数一次求出：对 <code>S[i0:] + '#' + S</code> 求 Z，后半段即 <code>lcp</code>。复杂度 <code>O(n)</code>。</p>
<p>样例：<code>S=baaababaab</code>，1 在 3、5，<code>min lcp=3</code>，0 位置最大 <code>lcp=2</code>，故 <code>T=aba</code>。</p>`,
      note: "Python 下接近 1s 时限，考场上建议 C++。完整代码见讲义 §2.4。"
    },
    {
      id: "qE-05",
      title: "31806 带禁用词的字符串构造",
      source: "2025 期末 · Medium",
      kind: "字符串",
      star: 2,
      statement: `<p>对 <code>A</code> 的每个字符 <code>A_i</code>，按顺序与 <code>B</code> 的每个字符 <code>B_j</code> 组成 <code>A_iB_j</code>，不在禁用表里的就接到 <code>C</code> 末尾。<code>q</code> 次询问 <code>C</code> 的第 <code>t</code> 个字符。<code>|A|,|B| ≤ 2×10^5</code>，<code>|C|</code> 可达 <code>8×10^10</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/31806/" target="_blank" rel="noopener">OJ 31806 ↗</a></p>`,
      answer: `<ul>
<li><code>C</code> 由二元组组成，第 <code>t</code> 个字符属于第 <code>p=⌊t/2⌋</code> 个二元组；<code>t</code> 偶数答案是 <code>A_i</code>，奇数答案是某个 <code>B_j</code>。</li>
<li>固定 <code>A_i=x</code> 时，可接的 <code>B_j</code> 就是“<code>B</code> 删掉所有与 <code>x</code> 构成禁用词的字母”后的串 <code>F_x</code>。字母只有 26 个，用 <code>str.translate</code> 一次 <code>O(|B|)</code> 构造。</li>
<li><code>A</code> 第 <code>i</code> 段长度为 <code>|F_{A_i}|</code>，做前缀和 <code>pre</code>；<code>bisect_right(pre,p)−1</code> 找到 <code>p</code> 所在段，段内偏移 <code>r=p−pre[i]</code>。</li>
<li>段长可能为 0，<code>bisect_right</code> 会自动跳过空段。</li>
</ul>
<p>复杂度 <code>O((|A|+q) log |A| + |B|·26)</code>。</p>`,
      note: "完整代码见讲义 §2.5。"
    },
    {
      id: "qE-06",
      title: "01035 拼写检查",
      source: "2021 期末 · Medium",
      kind: "字符串",
      star: 2,
      statement: `<p>词典最多 <code>10^4</code> 个词，查询最多 50 个。查询词在词典里输出 <code>x is correct</code>；否则按<strong>词典顺序</strong>输出所有与它“删一个、改一个、加一个字母”可达的词，格式 <code>x: w1 w2 …</code>；没有相似词输出 <code>x:</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/01035/" target="_blank" rel="noopener">OJ 01035 ↗</a></p>`,
      answer: `<p>查询只有 50 个，直接对每个查询扫一遍词典，<code>50×10^4</code> 次判断。</p>
<ul>
<li>等长：恰好一个位置不同；</li>
<li>长度差 1：让 <code>a</code> 是长的那个，找到第一个不同位置 <code>i</code>，判断 <code>a[i+1:] == b[i:]</code>；</li>
<li>长度差 ≥2：直接排除（先用长度过滤，能省掉大部分调用）。</li>
</ul>
<p><strong>易错</strong>：输出是<strong>词典顺序</strong>，不是字典序；冒号后没有空格（相似词前各有一个空格）。</p>`,
      note: "完整代码见讲义 §2.6。"
    },
    {
      id: "qE-07",
      title: "05472 求逆序对数",
      source: "2022 期末 · Medium",
      kind: "排序与计数",
      star: 2,
      statement: `<p>多组数据，求序列的逆序对数，<code>N ≤ 20000</code>。逆序对指 <code>i&lt;j</code> 且 <code>a_i&gt;a_j</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/05472/" target="_blank" rel="noopener">OJ 05472 ↗</a></p>`,
      answer: `<p>归并排序。合并时若 <code>right[j] &lt; left[i]</code>，则 <code>left[i:]</code> 都比 <code>right[j]</code> 大，一次贡献</p>
<p class="formula">len(left) − i</p>
<p>个逆序对。总时间 <code>O(n log n)</code>，空间 <code>O(n)</code>。</p>
<p><strong>易错</strong>：相等元素不算逆序，合并时 <code>left[i] &lt;= right[j]</code> 必须先取左边。也可离散化 + 树状数组。</p>`,
      note: "完整代码见讲义 §3.1。"
    },
    {
      id: "qE-08",
      title: "31202 这也是逆序对?",
      source: "2023 / 2025 期末 · Medium",
      kind: "排序与计数",
      star: 2,
      statement: `<p>求满足 <code>i&lt;j</code> 且 <code>a_i+a_j &gt; b_i+b_j</code> 的对数，<code>n ≤ 2×10^5</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/31202/" target="_blank" rel="noopener">OJ 31202 ↗</a></p>`,
      answer: `<p>移项：</p>
<p class="formula">a_i+a_j &gt; b_i+b_j ⇔ (a_i−b_i)+(a_j−b_j) &gt; 0</p>
<p>令 <code>c_i=a_i−b_i</code>，问题变成“有多少对 <code>c_i+c_j&gt;0</code>”。条件对 <code>i,j</code> 对称，<strong>与下标顺序无关</strong>，可以排序。</p>
<p>排序后双指针：若 <code>c_l+c_r&gt;0</code>，则 <code>c_l..c_{r−1}</code> 与 <code>c_r</code> 配对都满足，贡献 <code>r−l</code>，<code>r</code> 左移；否则 <code>l</code> 右移。复杂度 <code>O(n log n)</code>。</p>
<p><strong>讲解要点</strong>：题名诱导你写归并求逆序对，关键是先变形、看出条件对称。</p>`,
      note: "完整代码见讲义 §3.2。"
    },
    {
      id: "qE-09",
      title: "31808 宇宙文明冲突计数",
      source: "2024 期末 · Tough",
      kind: "排序与计数",
      star: 3,
      statement: `<p><code>n ≤ 2×10^5</code> 个点，数“连线斜率绝对值 ≤1”的点对；重合点算，竖直线不算。</p>
<p><a href="http://cs101.openjudge.cn/practice/31808/" target="_blank" rel="noopener">OJ 31808 ↗</a></p>`,
      answer: `<p>坐标旋转 45°：令 <code>u=x+y, v=x−y</code>，则</p>
<p class="formula">du·dv = (dx+dy)(dx−dy) = dx²−dy²</p>
<p>所以 <code>|dy| ≤ |dx| ⇔ du·dv ≥ 0</code>，即两点的 <code>u、v</code> 同向变化（允许相等）。边界自动正确：重合点 <code>du=dv=0</code> 计入；竖直线 <code>dx=0, dy≠0</code> 时乘积 <code>−dy²&lt;0</code>，不计入。</p>
<p>按 <code>(u,v)</code> 排序后，答案就是 <code>v</code> 序列中满足 <code>i&lt;j</code> 且 <code>v_i ≤ v_j</code> 的对数（非严格顺序对），用离散化 + 树状数组。复杂度 <code>O(n log n)</code>。</p>
<p><strong>性能</strong>：Python 在 <code>2×10^5</code> 时约 1s，接近时限，考场建议 C++。</p>`,
      note: "完整代码见讲义 §3.3。"
    },
    {
      id: "qE-10",
      title: "21509 序列的中位数",
      source: "2020 / 2024 期末 · Medium",
      kind: "排序与计数",
      star: 2,
      statement: `<p>依次读入 <code>n</code> 个数，输出前 1、3、5、… 个数的中位数。</p>
<p><a href="http://cs101.openjudge.cn/practice/21509/" target="_blank" rel="noopener">OJ 21509 ↗</a></p>`,
      answer: `<p>对顶堆。<code>low</code> 是大根堆，存较小的一半；<code>high</code> 是小根堆，存较大的一半。维持</p>
<p class="formula">len(low) == len(high) 或 len(low) == len(high)+1</p>
<p>奇数个元素时中位数就是 <code>low</code> 的堆顶。Python 的 <code>heapq</code> 只有小根堆，<code>low</code> 存负数。</p>
<p>每次插入后调整两边大小，总时间 <code>O(n log n)</code>，空间 <code>O(n)</code>。</p>`,
      note: "完整代码见讲义 §3.4。"
    },
    {
      id: "qE-11",
      title: "31807 哈夫曼树 I",
      source: "2025 期末 · Tough",
      kind: "排序与计数",
      star: 3,
      statement: `<p>集合中有 <code>b_i</code> 个 <code>a_i</code>（<code>n,a_i,b_i ≤ 2×10^5</code>），求哈夫曼树的总权值（WPL）。元素总数可达 <code>4×10^10</code>，不能逐个入堆。</p>
<p><a href="http://cs101.openjudge.cn/practice/31807/" target="_blank" rel="noopener">OJ 31807 ↗</a></p>`,
      answer: `<p>把同权值结点压成一组 <code>(w,c)</code>，成批合并：</p>
<ul>
<li>最小组 <code>c≥2</code>：最小的一批数都是 <code>w</code>，哈夫曼会把它们两两配对。因为 <code>2w&gt;w</code>，这 <code>⌊c/2⌋</code> 次合并都发生在用到任何 <code>2w</code> 之前，可一次做完：产生 <code>(2w,⌊c/2⌋)</code>，代价 <code>⌊c/2⌋·2w</code>；<code>c</code> 为奇数时剩一个 <code>w</code>。</li>
<li>最小组只剩 1 个：与次小值 <code>w2</code> 合并一次，产生 <code>(w+w2,1)</code>。</li>
</ul>
<p>进一步：哈夫曼合并出的新权值<strong>单调不减</strong>，新结点放入普通队列就天然有序。原始权值一个队列、新结点一个队列，每次比较两个队首，不需要堆。</p>
<p><strong>易错</strong>：答案可达 <code>10^17</code>，C++ 用 <code>long long</code>。</p>`,
      note: "Python 实测 2.56s / 3s，偏紧。完整代码见讲义 §3.5。"
    },
    {
      id: "qE-12",
      title: "03702 距离排序",
      source: "2020 期末 · Easy",
      kind: "排序与计数",
      star: 1,
      statement: `<p>三维空间中最多 10 个点，按距离从大到小输出所有点对。距离相同时按点对在输入中出现的先后输出；每个点对里输入靠前的点写在前面，距离保留两位小数。</p>
<p><a href="http://cs101.openjudge.cn/practice/03702/" target="_blank" rel="noopener">OJ 03702 ↗</a></p>`,
      answer: `<p>按 <code>(i,j)</code>、<code>i&lt;j</code> 的顺序生成点对，再按距离<strong>稳定</strong>排序。Python 的 <code>sort</code> 本身稳定，相等元素保持原顺序。</p>
<p><strong>易错</strong>：比较时用<strong>平方距离</strong>（整数），不要用开方后的浮点数，否则相等距离可能因舍入误差被判成不等。</p>
<p>点对数最多 <code>C(10,2)=45</code>，复杂度可视为 <code>O(n² log n)</code>。</p>`,
      note: "完整代码见讲义 §3.6。"
    },
    {
      id: "qE-13",
      title: "05444 堆栈基本操作",
      source: "2023 期末 · Easy",
      kind: "栈与树",
      star: 1,
      statement: `<p><code>1..n</code> 依次进栈，判断给定序列能否作为出栈序列；能则输出 <code>PUSH x</code> / <code>POP x</code> 操作过程，否则输出 <code>NO</code>。序列中可能出现 <code>1..n</code> 以外的数。</p>
<p><a href="http://cs101.openjudge.cn/practice/05444/" target="_blank" rel="noopener">OJ 05444 ↗</a></p>`,
      answer: `<p>对每个目标 <code>x</code>，把 ≤x 的还没进栈的元素都压入，然后栈顶必须是 <code>x</code>，否则失败。</p>
<ul>
<li>出现范围外的数直接判 <code>NO</code>；</li>
<li>中途失败时<strong>之前记录的操作不能输出</strong>，所以先把操作存起来，全部成功后再统一输出。</li>
</ul>
<p>时间 <code>O(n)</code>。</p>`,
      note: "完整代码见讲义 §4.1。"
    },
    {
      id: "qE-14",
      title: "05414 由中根序列和后根序列重建二叉树",
      source: "2024 期末 · Easy",
      kind: "栈与树",
      star: 1,
      statement: `<p>给定二叉树的中序和后序序列，输出前序序列。结点数可达 <code>n</code>，树可能退化成链。</p>
<p><a href="http://cs101.openjudge.cn/practice/05414/" target="_blank" rel="noopener">OJ 05414 ↗</a></p>`,
      answer: `<ul>
<li>后序最后一个是根；在中序里找到根的位置 <code>m</code>，左边 <code>m−i_l</code> 个是左子树，据此把后序也切成左右两段。</li>
<li>前序是“根、左、右”，处理到根时直接输出，不必真的建树。</li>
<li>中序位置用字典预存，避免每次 <code>index()</code> 导致 <code>O(n²)</code>。</li>
<li>链状树深度可达 <code>n</code>，递归会爆栈；用<strong>显式栈</strong>，先压右子树再压左子树，保证左子树先处理。</li>
</ul>
<p>时间 <code>O(n)</code>，空间 <code>O(n)</code>。</p>`,
      note: "完整代码见讲义 §4.2。"
    },
    {
      id: "qE-15",
      title: "31812 平衡二叉树",
      source: "2022 期末 · Tough",
      kind: "栈与树",
      star: 3,
      statement: `<p>结点的不平衡值 = 左右子树大小之差的绝对值。删除一个叶子，使剩余树的不平衡值之和最小。<code>n ≤ 5×10^4</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/31812/" target="_blank" rel="noopener">OJ 31812 ↗</a></p>`,
      answer: `<p>删叶子 <code>v</code> 只影响 <code>v</code> 的<strong>祖先</strong>：每个祖先 <code>u</code> 在 <code>v</code> 那一侧的子树大小减 1。设该侧大小为 <code>s</code>、另一侧为 <code>o</code>：</p>
<ul>
<li><code>s &gt; o</code>：<code>|s−1−o| = |s−o|−1</code>，不平衡值 <strong>−1</strong>；</li>
<li><code>s ≤ o</code>：<code>|s−1−o| = |s−o|+1</code>，不平衡值 <strong>+1</strong>（<code>s=o</code> 时从 0 变 1）。</li>
</ul>
<p>叶子本身不平衡值为 0，删掉无影响。于是</p>
<p class="formula">答案 = 原总和 + min<sub>叶子 v</sub> Σ<sub>u 是 v 的祖先</sub> δ_u</p>
<p>从根向下累加 <code>δ</code>（类似前缀和），到叶子取最小值，<code>O(n)</code>。</p>
<p><strong>实现</strong>：<code>n=5×10^4</code> 的链会让递归爆栈，用 BFS 序：正序传递增量，逆序累加子树大小。</p>`,
      note: "样例：原总和 6，删叶子 5 的增量为 +1,−1,−1，答案 5。完整代码见讲义 §4.3。"
    },
    {
      id: "qE-16",
      title: "括号替换",
      source: "2021 期末 · Medium",
      kind: "栈与树",
      star: 2,
      statement: `<p>串中有 <code>&lt;&gt;{}[]()</code> 四种括号，每次操作可把一个左括号换成另一种左括号，或把一个右括号换成另一种右括号。问最少换几次才能变成合法括号序列，不可能则输出 <code>Impossible</code>。<code>|S| ≤ 10^6</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/31844/" target="_blank" rel="noopener">练习赛 21A ↗</a></p>`,
      answer: `<p>替换不改变“左/右”属性，所以能否成功只取决于左右括号的结构是否合法。按普通括号匹配用栈扫一遍：</p>
<ul>
<li>遇到右括号时栈空 → <code>Impossible</code>；</li>
<li>弹出的左括号与当前右括号种类不同 → 换其中一个即可，计数 +1；</li>
<li>扫完栈不空 → <code>Impossible</code>。</li>
</ul>
<p><strong>为什么答案就是种类不同的配对数</strong>：只看左右属性时，合法序列的匹配关系唯一（每个右括号匹配最近的未匹配左括号），每一对种类不同恰好需要一次替换。</p>
<p>时间 <code>O(n)</code>，空间 <code>O(n)</code>。</p>`,
      note: "完整代码见讲义 §4.4。"
    },
    {
      id: "qE-17",
      title: "树上求和",
      source: "2021 期末 · Medium",
      kind: "栈与树",
      star: 2,
      statement: `<p>多组数据，每组给一个整数 <code>I</code> 和一棵用 LISP S-表达式表示的二叉树（<code>()</code> 是空树，<code>(v L R)</code> 是非空树），问是否存在一条从根到<strong>叶子</strong>的路径，路径和为 <code>I</code>。表达式可能跨多行、含多余空格，单棵树最多 <code>5×10^4</code> 个结点。时限 1s，内存 64MB。</p>
<p><a href="http://cs101.openjudge.cn/practice/31846/" target="_blank" rel="noopener">练习赛 21C ↗</a></p>`,
      answer: `<p>算法：模拟递归下降，用“当前路径和 <code>cur</code> + 祖先值栈 <code>st</code>”遍历；<code>(v</code> 进入结点（<code>cur+=v</code>），<code>)</code> 离开结点（<code>cur−=st.pop()</code>），叶子 <code>(v  )</code> 检查 <code>cur+v</code>。</p>
<p>难点是 Python 的时间与内存：</p>
<ul>
<li>用 <code>translate</code> 删除所有空白，再用 <code>replace(b'()', b' ')</code> 把空树换成一个空格。叶子 <code>(7 () ())</code> 变成 <code>(7  )</code>，一个 token 就能认出叶子；</li>
<li>分块 <code>findall</code>，每次约 1MB；<code>)</code> 一定是 token 结尾，在它后面切不会切断 token；</li>
<li>不要用 <code>re.sub</code>（内部收集所有片段，实测峰值 227MB），也不要 <code>re.finditer</code> 逐 token（太慢）；</li>
<li>每组开头的目标值是不带括号的裸数字，看到下一个裸数字时结算上一组。</li>
</ul>
<p><strong>易错</strong>：整棵树是空树 <code>()</code> 时答案为 <code>no</code>，即使 <code>I=0</code>；结点值可能为负，正则要写 <code>-?</code>。</p>`,
      note: "完整代码与三版提交过程见讲义 §4.5。"
    },
    {
      id: "qE-18",
      title: "30363 动态图连通性",
      source: "2025 期末 · Medium",
      kind: "图",
      star: 2,
      statement: `<p>不断加边，每次加边后输出当前连通点对数（无向图）。</p>
<p><a href="http://cs101.openjudge.cn/practice/30363/" target="_blank" rel="noopener">OJ 30363 ↗</a></p>`,
      answer: `<p>答案 <code>= Σ<sub>连通块</sub> C(k,2)</code>。合并大小为 <code>s_a、s_b</code> 的两块时，新增点对正好是</p>
<p class="formula">s_a · s_b</p>
<p>增量维护即可。并查集要路径压缩 + 按大小合并。重边与自环（同一块）不改变答案。</p>
<p>总复杂度 <code>O(q α(n))</code>。</p>`,
      note: "完整代码见讲义 §5.1。"
    },
    {
      id: "qE-19",
      title: "05443 兔子与樱花",
      source: "2023 期末 · Medium",
      kind: "图",
      star: 2,
      statement: `<p><code>P&lt;30</code> 个地点、若干条双向道路，多次询问两地间的最短路径，并要求输出完整路线，格式如 <code>A-&gt;(d)-&gt;B-&gt;(d)-&gt;C</code>。起点等于终点时只输出地名。</p>
<p><a href="http://cs101.openjudge.cn/practice/05443/" target="_blank" rel="noopener">OJ 05443 ↗</a></p>`,
      answer: `<p><code>P&lt;30</code>，直接 Floyd，同时维护 <code>nxt[i][j]</code>（从 <code>i</code> 到 <code>j</code> 的第一步）：</p>
<pre><code>for k:
  for i:
    for j:
      if dist[i][k] + dist[k][j] &lt; dist[i][j]:
          dist[i][j] = dist[i][k] + dist[k][j]
          nxt[i][j] = nxt[i][k]</code></pre>
<p>还原路径时从起点沿 <code>nxt</code> 一步步走，边权取 <code>dist[u][w]</code>。</p>
<p><strong>易错</strong>：可能有重边，读边时取较小值；复杂度 <code>O(P³)</code>。</p>`,
      note: "完整代码见讲义 §5.2。"
    },
    {
      id: "qE-20",
      title: "27351 01最小生成树",
      source: "2023 期末 · Tough",
      kind: "图",
      star: 3,
      statement: `<p><code>n ≤ 10^5</code> 个点的完全图，其中 <code>m ≤ 2×10^5</code> 条边权为 1，其余边权为 0，求 MST 权值和。</p>
<p><a href="http://cs101.openjudge.cn/practice/27351/" target="_blank" rel="noopener">OJ 27351 ↗</a></p>`,
      answer: `<p>按 Kruskal 的思路：先用所有 0 边把图连成若干块，再用 1 边把这些块连起来（完全图一定能连上）。所以</p>
<p class="formula">答案 = 「0 边图」的连通块数 − 1</p>
<p>0 边图是 1 边图的<strong>补图</strong>，边数 <code>O(n²)</code>，不能显式建。经典做法是在补图上 BFS，维护“还没访问的点集”：处理 <code>u</code> 时，扫一遍未访问集合，不和 <code>u</code> 有 1 边的点都是补图邻居，直接入队。总复杂度 <code>O(n+m)</code>。</p>
<p><strong>Python 坑</strong>：用 <code>unvisited.discard(v)</code> 逐个删除，大数据实测 12.9s（<code>set</code> 删除后不缩容）。改成每轮重建 <code>{v for v in unvisited if v in one[u]}</code> 后降到 0.2s。</p>`,
      note: "完整代码见讲义 §5.3。"
    },
    {
      id: "qE-21",
      title: "31811 最小完全图",
      source: "2022 期末 · Tough",
      kind: "图",
      star: 3,
      statement: `<p>给一棵带权树 <code>T</code>，补全成完全图 <code>G</code>（边权为整数），使 <code>T</code> 是 <code>G</code> 的<strong>唯一</strong> MST，并使总边权最小。</p>
<p><a href="http://cs101.openjudge.cn/practice/31811/" target="_blank" rel="noopener">OJ 31811 ↗</a></p>`,
      answer: `<p>MST 唯一的充要条件：每条非树边 <code>(x,y)</code> 的权值<strong>严格大于</strong>树上 <code>x</code> 到 <code>y</code> 路径的最大边权。所以非树边取「路径最大边 + 1」。</p>
<p>按边权从小到大模拟 Kruskal 合并：合并大小为 <code>s_a、s_b</code> 的两块的那条边权为 <code>d</code>，此时两块之间所有点对的路径最大值都恰好是 <code>d</code>（更早的边都 ≤d）。两块之间共 <code>s_a s_b</code> 个点对，其中 1 条是树边，其余 <code>s_a s_b−1</code> 条非树边各取 <code>d+1</code>：</p>
<p class="formula">ans += d + (s_a s_b − 1)(d + 1)</p>
<p><strong>易错</strong>：答案会超过 32 位，C++ 用 <code>long long</code>。复杂度 <code>O(n log n)</code>。</p>`,
      note: "样例答案 12。完整代码见讲义 §5.4。"
    },
    {
      id: "qE-22",
      title: "05442 兔子与星空",
      source: "2020 期末 · Medium",
      kind: "图",
      star: 2,
      statement: `<p>给出 <code>n ≤ 26</code> 个点、边数 ≤75 的带权无向图，求最小生成树的权值和。输入每行是「字母 <code>k</code>，然后 <code>k</code> 对（字母，权值）」。</p>
<p><a href="http://cs101.openjudge.cn/practice/05442/" target="_blank" rel="noopener">OJ 05442 ↗</a></p>`,
      answer: `<p>标准 MST，Kruskal 或 Prim 均可。难点只在读入：把全部输入按空白切开后顺序读取，每行先读起点字母和 <code>k</code>，再读 <code>k</code> 组「邻点字母 + 权值」。</p>
<p>Kruskal：边按权值排序，并查集判断是否成环，选够 <code>n−1</code> 条边即可。复杂度 <code>O(E log E)</code>。</p>`,
      note: "完整代码见讲义 §5.5。"
    },
    {
      id: "qE-23",
      title: "21515 电话线路",
      source: "2020 期末 · Tough",
      kind: "图",
      star: 3,
      statement: `<p>从 1 到 <code>N</code> 选一条路径，路径上最多 <code>K</code> 条边免费，费用为剩下的边里最贵的那条（没有剩下的边则为 0）。求最小费用，1 与 <code>N</code> 不连通时输出 <code>−1</code>。<code>N ≤ 1000</code>，<code>P ≤ 2000</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/21515/" target="_blank" rel="noopener">OJ 21515 ↗</a></p>`,
      answer: `<p><strong>二分答案 + 0-1 BFS</strong>。</p>
<ul>
<li>判定“费用 ≤ x 能否做到”：路径上所有价格 &gt;x 的边都必须用免费名额。把价格 &gt;x 的边权设为 1、其余设为 0，求 1 到 <code>N</code> 的最短路，看是否 ≤K。</li>
<li>判定关于 <code>x</code> 单调：<code>x</code> 越大，需要免费的边越少。</li>
<li>答案一定是 0 或某条边的价格，在这些候选值上二分。</li>
<li>边权只有 0/1，最短路用双端队列：0 边插队首，1 边插队尾，单次 <code>O(N+P)</code>。</li>
</ul>
<p>总复杂度 <code>O((N+P) log P)</code>。先用最大的候选值判一次：如果都不行，说明不连通，输出 <code>−1</code>。</p>`,
      note: "完整代码见讲义 §5.6。"
    },
    {
      id: "qE-24",
      title: "01182 食物链",
      source: "2021 期末 · Tough",
      kind: "图",
      star: 3,
      statement: `<p><code>N</code> 个动物，<code>K</code> 句话，每句形如“<code>X</code> 与 <code>Y</code> 同类”或“<code>X</code> 吃 <code>Y</code>”。食物链成环（A 吃 B、B 吃 C、C 吃 A）。统计假话数量。</p>
<p><a href="http://cs101.openjudge.cn/practice/01182/" target="_blank" rel="noopener">OJ 01182 ↗</a></p>`,
      answer: `<p><strong>带权并查集</strong>。<code>d[x]</code> 记录 <code>x</code> 与父结点的类别差（模 3）：0 同类，1 表示 <code>x</code> 吃父结点，2 表示父结点吃 <code>x</code>。路径压缩后 <code>d[x]</code> 是相对根的类别差。</p>
<ul>
<li>“同类”要求 <code>d[X]−d[Y] ≡ 0</code>；“X 吃 Y”要求 <code>d[X]−d[Y] ≡ 1 (mod 3)</code>。</li>
<li>已在同一集合：直接检查，不满足就是假话。</li>
<li>不在同一集合：合并 <code>r_X → r_Y</code>，令 <code>d[r_X] = d[Y]−d[X]+rel</code>，使式子成立。</li>
</ul>
<p><strong>易错</strong>：<code>X</code> 或 <code>Y</code> 大于 <code>N</code>、<code>X</code> 吃 <code>X</code>，都直接算假话，<strong>不参与合并</strong>；路径压缩时 <code>d</code> 要从靠近根的一端往回累加。</p>
<p>复杂度 <code>O(K α(N))</code>。也可用“拆点/扩展域”：每个动物开同类、猎物、天敌 3 个点。</p>`,
      note: "完整代码见讲义 §5.7。"
    },
    {
      id: "qE-25",
      title: "魔塔",
      source: "2021 期末 · Tough",
      kind: "图",
      star: 3,
      statement: `<p><code>n ≤ 200</code> 个点、<code>m ≤ 5×10^4</code> 条边的无向连通图（可能有重边）。每条边有守卫，防御力 <code>v</code>、攻击力 <code>w</code>；通过需自己的攻击力 <code>a ≥ v</code> 且防御力 <code>b ≥ w</code>。每点攻击力花 <code>A</code>，每点防御力花 <code>B</code>。求走遍所有点的最小花费 <code>Aa+Bb</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/31847/" target="_blank" rel="noopener">练习赛 21E ↗</a></p>`,
      answer: `<p>选定 <code>(a,b)</code> 后，可用边是 <code>v≤a</code> 且 <code>w≤b</code> 的边，要求它们把图连通。</p>
<ul>
<li><strong>枚举 <code>a</code></strong>：边按 <code>v</code> 排序，依次解锁；<code>a</code> 只需取某条边的 <code>v</code>。</li>
<li>对每个前缀，最小 <code>b</code> 就是这些边关于 <code>w</code> 的<strong>最小瓶颈生成树</strong>的最大边。MST 一定是最小瓶颈生成树，所以只要动态维护关于 <code>w</code> 的最小生成森林。</li>
<li>加入新边 <code>(x,y,w)</code>：不连通就直接加入；已连通就找树上 <code>x–y</code> 路径上 <code>w</code> 最大的边，新边更小则替换（环性质）。</li>
<li>树连通后，用 <code>A·v + B·max w</code> 更新答案。</li>
</ul>
<p>每次加边 <code>O(n)</code>，总复杂度 <code>O(m log m + mn)</code>。</p>
<p><strong>Python 实现</strong>：BFS 找树上路径的最坏数据要 2.4s；改成“有根树 + 父指针”，两端上爬求 LCA，替换时把被切下的子树换根（反转父指针）后挂到另一端，降到 0.2s。剪枝：树已连通且新边 <code>w ≥</code> 树上最大 <code>w</code> 时直接跳过。</p>`,
      note: "完整代码见讲义 §5.8。"
    },
    {
      id: "qE-26",
      title: "02804 词典",
      source: "2022 期末 · Easy",
      kind: "哈希",
      star: 1,
      statement: `<p>先给若干行“英文单词 外语单词”的词典，空行之后给若干行外语单词，输出对应的英文单词；查不到输出 <code>eh</code>。</p>
<p><a href="http://cs101.openjudge.cn/practice/02804/" target="_blank" rel="noopener">OJ 02804 ↗</a></p>`,
      answer: `<p>建 <code>dict</code>：外语 → 英文。按行读入，遇到空行停止词典部分；后面的每行查表，查不到输出 <code>eh</code>。</p>
<p><strong>易错</strong>：词典与文档之间隔一个空行；输入可能有空行/空白，按行处理时用 <code>strip()</code> 判断。</p>
<p>时间 <code>O(n)</code>。</p>`,
      note: "完整代码见讲义 §6.1。"
    },
    {
      id: "qE-27",
      title: "31809 回文子序列",
      source: "2023 期末 · Medium",
      kind: "哈希",
      star: 2,
      statement: `<p>多组数据，判断序列是否存在长度 ≥3 的回文<strong>子序列</strong>。</p>
<p><a href="http://cs101.openjudge.cn/practice/31809/" target="_blank" rel="noopener">OJ 31809 ↗</a></p>`,
      answer: `<p>长度 ≥3 的回文子序列存在 <code>⇔</code> 存在长度恰为 3 的回文子序列 <code>a_i a_k a_j</code> <code>⇔</code> 存在 <code>i&lt;j</code>，<code>a_i=a_j</code> 且 <code>j−i≥2</code>。</p>
<p>必要性：取任一长度 ≥3 的回文子序列，它的首、尾、中间任一元素就构成长度 3 的回文。</p>
<p>所以只需记录每个值<strong>第一次</strong>出现的位置，扫描时看当前位置与它的距离是否 ≥2。</p>
<p><strong>易错</strong>：<code>1 1 2</code> 是 NO（两个 1 相邻，中间没有元素）；<code>1 2 2 1</code> 是 YES（<code>1 2 1</code>）。复杂度 <code>O(n)</code>。</p>`,
      note: "完整代码见讲义 §6.2。"
    },
    {
      id: "qE-28",
      title: "数字去重",
      source: "2020 期末 · Easy",
      kind: "哈希",
      star: 2,
      statement: `<p>多组数据，每组 <code>n ≤ 10^6</code> 个数，去掉重复的，只保留第一次出现的，按原顺序输出。内存限制 <strong>128MB</strong>。</p>
<p><a href="http://cs101.openjudge.cn/practice/31845/" target="_blank" rel="noopener">练习赛 20A ↗</a></p>`,
      answer: `<p>算法是送分的：哈希集合记录见过的数，顺序扫描，没见过的输出。但 <strong>Python 的内存会卡住</strong>。</p>
<ul>
<li><code>' '.join(dict.fromkeys(data[pos:pos+n]))</code> 写法最短，但 <code>10^6</code> 个互不相同的数时被判 <strong>MLE</strong>：token 列表、<code>dict</code>、百万个字符串同时存在，峰值约 200MB。</li>
<li>AC 写法：<code>re.finditer</code> 逐个取数，不建 token 列表；用 <code>int</code> 的 <code>set</code> 去重；每攒 4096 个结果写出一次，不在最后一次性 <code>join</code>。</li>
<li>分批写出时，空格写在<strong>每批前面</strong>（第一批除外）；写在后面会在个数恰为 4096 倍数时行末多空格。</li>
</ul>
<p>C++ 用 <code>unordered_set</code> + 逐个输出即可。</p>`,
      note: "AC 实测 971ms / 85956kB。完整代码见讲义 §6.3。"
    }
  ],
  cheats: [
    {
      title: "28 题算法速查",
      html: `<table>
<thead><tr><th>#</th><th>题目</th><th>年份</th><th>核心算法</th><th>复杂度</th></tr></thead>
<tbody>
<tr><td>1</td><td>02406 字符串乘方</td><td>2025</td><td>KMP 最小周期</td><td>O(n)</td></tr>
<tr><td>2</td><td>01961 前缀中的周期</td><td>2024</td><td>KMP 对每个前缀</td><td>O(n)</td></tr>
<tr><td>3</td><td>31810 循环串</td><td>2022</td><td>枚举所有 border</td><td>O(n)</td></tr>
<tr><td>4</td><td>1000007 匹配</td><td>2024</td><td>Z 函数 + 区间夹逼</td><td>O(n)</td></tr>
<tr><td>5</td><td>31806 禁用词构造</td><td>2025</td><td>前缀和 + 二分</td><td>O((L+q)log L)</td></tr>
<tr><td>6</td><td>01035 拼写检查</td><td>2021</td><td>编辑距离 1 判定</td><td>O(q·|D|·L)</td></tr>
<tr><td>7</td><td>05472 逆序对数</td><td>2022</td><td>归并排序</td><td>O(n log n)</td></tr>
<tr><td>8</td><td>31202 这也是逆序对?</td><td>2023/25</td><td>变形 + 排序双指针</td><td>O(n log n)</td></tr>
<tr><td>9</td><td>31808 宇宙文明冲突</td><td>2024</td><td>旋转 45° + 树状数组</td><td>O(n log n)</td></tr>
<tr><td>10</td><td>21509 序列的中位数</td><td>2020/24</td><td>对顶堆</td><td>O(n log n)</td></tr>
<tr><td>11</td><td>31807 哈夫曼树 I</td><td>2025</td><td>同权值成组 + 双队列</td><td>O(n log n)</td></tr>
<tr><td>12</td><td>03702 距离排序</td><td>2020</td><td>稳定排序</td><td>O(n² log n)</td></tr>
<tr><td>13</td><td>05444 堆栈基本操作</td><td>2023</td><td>栈模拟</td><td>O(n)</td></tr>
<tr><td>14</td><td>05414 中根+后根重建</td><td>2024</td><td>分治 + 显式栈</td><td>O(n)</td></tr>
<tr><td>15</td><td>31812 平衡二叉树</td><td>2022</td><td>子树大小 + 增量前缀</td><td>O(n)</td></tr>
<tr><td>16</td><td>括号替换</td><td>2021</td><td>栈匹配</td><td>O(n)</td></tr>
<tr><td>17</td><td>树上求和</td><td>2021</td><td>分块切词 + 栈</td><td>O(n)</td></tr>
<tr><td>18</td><td>30363 动态图连通性</td><td>2025</td><td>并查集增量</td><td>O(q α(n))</td></tr>
<tr><td>19</td><td>05443 兔子与樱花</td><td>2023</td><td>Floyd + 路径还原</td><td>O(P³)</td></tr>
<tr><td>20</td><td>27351 01最小生成树</td><td>2023</td><td>补图 BFS</td><td>O(n+m)</td></tr>
<tr><td>21</td><td>31811 最小完全图</td><td>2022</td><td>Kruskal 过程计数</td><td>O(n log n)</td></tr>
<tr><td>22</td><td>05442 兔子与星空</td><td>2020</td><td>Kruskal</td><td>O(E log E)</td></tr>
<tr><td>23</td><td>21515 电话线路</td><td>2020</td><td>二分 + 0-1 BFS</td><td>O((N+P)log P)</td></tr>
<tr><td>24</td><td>01182 食物链</td><td>2021</td><td>带权并查集模 3</td><td>O(K α(N))</td></tr>
<tr><td>25</td><td>魔塔</td><td>2021</td><td>枚举 v + 动态 MST</td><td>O(m log m + mn)</td></tr>
<tr><td>26</td><td>02804 词典</td><td>2022</td><td>dict</td><td>O(n)</td></tr>
<tr><td>27</td><td>31809 回文子序列</td><td>2023</td><td>首次出现位置</td><td>O(n)</td></tr>
<tr><td>28</td><td>数字去重</td><td>2020</td><td>集合 + 流式读写</td><td>O(n)</td></tr>
</tbody></table>`
    },
    {
      title: "最容易丢分的 12 个细节",
      html: `<ul>
<li><strong>KMP 周期</strong>：<code>p=n−next[n−1]</code>；<code>p|n</code> 才是乘方，否则答案为 1。</li>
<li><strong>01961</strong>：<code>k&gt;0</code> 不能漏，否则会输出 <code>K=1</code>。</li>
<li><strong>31810</strong>：必须枚举所有 border，不能只取最小周期。</li>
<li><strong>逆序对</strong>：相等不算逆序，合并时先取左边。</li>
<li><strong>31202</strong>：先变形 <code>c=a−b</code>，条件与下标无关。</li>
<li><strong>31808</strong>：重合点算，竖直线不算；旋转后统计非严格顺序对。</li>
<li><strong>对顶堆</strong>：<code>low</code> 存负数，维持 <code>len(low)=len(high)</code> 或 <code>len(high)+1</code>。</li>
<li><strong>哈夫曼</strong>：WPL = 内部结点权值和；同权值成批合并；答案用 64 位。</li>
<li><strong>05414/31812</strong>：链状树不能递归，用显式栈或 BFS 序。</li>
<li><strong>05443</strong>：重边取最小；起点等于终点只输出地名。</li>
<li><strong>01182</strong>：越界与“自己吃自己”直接判假，不合并。</li>
<li><strong>数字去重</strong>：空格写在每批前面；不要一次性 join 百万字符串。</li>
</ul>`
    },
    {
      title: "三个高频模板",
      html: `<p><strong>并查集（路径压缩 + 按大小合并）</strong></p>
<pre><code>def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x</code></pre>
<p><strong>KMP 的 next</strong></p>
<pre><code>nxt = [0] * n
k = 0
for i in range(1, n):
    while k and s[i] != s[k]:
        k = nxt[k - 1]
    if s[i] == s[k]:
        k += 1
    nxt[i] = k</code></pre>
<p><strong>0-1 BFS</strong></p>
<pre><code>dq = deque([s])
while dq:
    u = dq.popleft()
    for v, w in adj[u]:
        if dist[v] &gt; dist[u] + w:
            dist[v] = dist[u] + w
            (dq.append if w else dq.appendleft)(v)</code></pre>`
    }
  ]
});
