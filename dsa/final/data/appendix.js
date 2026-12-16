window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: "appendix",
  num: "A",
  title: "冲刺附录",
  subtitle: "作业索引 · 46 题训练清单 · 七天路线 · 考场策略",
  intro: "这一章不引入新知识，只把“接下来怎么练、怎么考”整理成可直接执行的材料：hw8–hw12 的题目索引与关键答案、46 道专题训练题（24 道必刷）、七天复习路线、C++14 考场快速 I/O 与防溢出模板，以及机考的时间分配和失分点清单。建议先做一次限时模拟，再按错题回到对应章节。",
  links: [
    { label: "练习题单 PDF", href: "assets/reference/DSA_exam_practice_list.pdf" },
    { label: "真题讲义（完整代码）", href: "assets/reference/DSA_previous_exam_solutions.md" },
    { label: "hw8 排序", href: "assets/hw/hw8.md" },
    { label: "hw9 外排序", href: "assets/hw/hw9.md" },
    { label: "hw10 检索", href: "assets/hw/hw10.md" },
    { label: "hw11 索引", href: "assets/hw/hw11.md" },
    { label: "hw12 高级结构", href: "assets/hw/hw12.md" }
  ],
  knowledge: [
    {
      id: "kA-01",
      title: "hw8–hw12 作业索引与关键答案速核",
      tags: ["作业", "hw8", "hw9", "hw10", "hw11", "hw12"],
      body: `<p><strong>hw8 内排序</strong>：快排 Lomuto 分割（轴值 40 共 7 次交换、最终下标 6；中间轴值 9 是最坏分割）、MSD/LSD 基数分桶、Shell 增量 5,2,1、稳定性反例、比较下界 <code>n=5 → 7</code> 次、子集和 <code>O(n2^n)</code> 与归并 <code>O(2^n)</code>、建堆 <code>O(n)</code>。</p>
<p><strong>hw9 外排序</strong>：M=5 置换选择得到 <code>R1: 5,8,11,13,14,18,23,29</code>、<code>R2: 7,10,16,17,19,24</code>、<code>R3: 9</code>；<code>n=2026, M=8</code> 时最多 <code>⌈2026/8⌉=254</code> 个顺串；败者树 <code>L=[6,2,4,8,1,3,5,7]</code>，依次输出 4、7、9；三路哈夫曼 WPL 267、I/O 534，比二路 600 少 66；缓冲区限制 <code>k≤B−1</code>、文件限制 <code>k≤F−1</code>。</p>
<p><strong>hw10 检索</strong>：判定树根 40，查 75 比较 3 次，查 50 失败比较 4 次；<code>ASL<sub>成功</sub>=37/12</code>、<code>ASL<sub>失败</sub>=49/13</code>；散列 <code>1234 mod 97=70</code>、平方取中 22、折叠 46；链地址成功 <code>16/7</code>、线性探测成功 <code>25/7</code>、失败 <code>39/11</code>；双散列终表 <code>0:22, 1:67, 4:33, 5:44, 6:55, 9:89, 10:78</code>，<code>ASL=2</code>；25 条记录顺序 13 次、二分 <code>99/25</code>、分块 <code>6 / 5.6 / 5.2</code>；<code>α=7/11</code> 时理论值 <code>29/22</code>、<code>15/8</code>、<code>137/32</code>。</p>
<p><strong>hw11 索引</strong>：主文件 62500 块；稠密 5883 块 / 稀疏 368 块（每块 170 项）；一级稀疏二分最坏 10 次访外，两级常驻 1 块最多管 462400 条，需三级索引（访外 3 次）；倒排 $A\\cap B=\\{8,19,31\\}$（9 次比较），$A\\cap B\\cap C=\\{8,31\\}$；4 阶 B 树插 60 增高至 3 层共 7 次访外（2 读 5 写），删 <code>35,25,60,40</code> 后根为 <code>[15,45]</code>；B+ 树最大阶 $m=171, L=170$（只能 3 层，无缓存读 4 页，范围 1000 条约 8–9 索引页） vs B 树 $m=128$（3 或 4 层）。</p>
<p><strong>hw12 高级结构</strong>：字母 Trie 共 10 结点（总字符 19）；Patricia 树 5 内部结点（查 43 落 41 须完整比对）；AVL 插 <code>40,20,10,25,30,22,50,60</code> 触发 LL/LR/RL/RR 四次旋转，终根 <code>25(+1)</code>，删 10、22 后左旋根得 <code>40</code>；$N(1..7)=1,2,4,7,12,20,33$（20 结点高 5–6）；1..7 升序插 AVL 做 4 次单旋得 $\\text{ASL}=17/7$ vs BST 4；伸展树链 7..1 找 1 高 5 vs 连续单旋高 7；<code>Find(10)/Find(40)</code> 树高 $4\\to 5\\to 4$；线段树/BIT <code>RangeSum(1,6)=18</code>，<code>Add(2,5)</code> 后为 <code>23</code>。</p>`,
      tip: "作业答案在对应 hw 文件里可展开查看；先遮住答案自己算一遍，再对照“交换次数/比较次数/ASL”这些容易差 1 的数字。"
    },
    {
      id: "kA-02",
      title: "46 题专题训练清单怎么用",
      tags: ["题单", "训练", "必刷"],
      body: `<p>题单覆盖第 2–10 章，共 46 题，其中带 ★ 的 <strong>24 道必刷</strong>：01、04、07、08、10、11、12、15、16、17、19、21、22、25、27、28、29、30、31、32、37、39、40、45。</p>
<ul>
<li><strong>按章补弱</strong>：哪一章知识点不熟，就先把该章的题做完，再回到本章知识点；</li>
<li><strong>限时独立完成</strong>：每题先给自己 20–40 分钟，卡住只看“训练目标”，不看题解；</li>
<li><strong>必刷优先</strong>：时间不够时，24 道必刷题覆盖了链表、栈、KMP、树、并查集、最短路、MST、排序、堆、二分；</li>
<li><strong>真题重合题</strong>：附录 A 的 11 道公开题与往年真题高度重合，适合闭卷重做（不计入陌生题训练）。</li>
</ul>
<p>外排序只有第 41 题（多路归并），不直接考磁盘 I/O；P5410 数据很大，Python 可先用小规模验证 Z 函数模板。</p>`,
      tip: "不要按题号从头刷到尾。先做“必刷 + 自己最弱的两章”，最后用第 6 天的五题模拟卷检验。"
    },
    {
      id: "kA-03",
      title: "七天复习路线",
      tags: ["计划", "七天", "模拟"],
      body: `<table>
<thead><tr><th>时间</th><th>任务</th></tr></thead>
<tbody>
<tr><td>第 1 天</td><td>01、04、15、16、21、22（基础数据结构与树）</td></tr>
<tr><td>第 2 天</td><td>07、08、10、11、12（字符串：KMP、border、Z）</td></tr>
<tr><td>第 3 天</td><td>17、19、37、39、40、45（堆、排序、计数与检索）</td></tr>
<tr><td>第 4 天</td><td>25、27、28、29（基本图算法）</td></tr>
<tr><td>第 5 天</td><td>30、31、32（图论综合：Kruskal 计数、0-1 BFS、带权并查集）</td></tr>
<tr><td>第 6 天</td><td>陌生题模拟卷（120 分钟）：42、09、23、34、38</td></tr>
<tr><td>第 7 天</td><td>闭卷重做错题、复习课件理论、回顾往年 Tough 题</td></tr>
</tbody></table>
<p>第 6 天按 <strong>120 分钟</strong>、顺序 42 → 09 → 23 → 34 → 38 进行，不查看算法标签或题解；做完记录错误原因（题意、模型、实现、边界）。</p>`,
      tip: "每天结束前用 10 分钟写“今天错在哪一类”：不会建模、公式记错、还是代码边界。第二天的第一件事就是重做这类错题。"
    },
    {
      id: "kA-04",
      title: "C++14 考场快速 I/O、防溢出与 STL 模板",
      tags: ["C++14", "I/O", "long long", "STL", "模板"],
      body: `<p><strong>标准考场框架（严格 C++14）</strong>：</p>
<pre class="code-block" data-lang="cpp"><code class="language-cpp">#include &lt;bits/stdc++.h&gt;   // 若评测机不支持，按需引入 iostream/vector/algorithm/queue 等
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // 用 '\\n' 代替 endl；禁用混用 scanf/printf 与 cin/cout
    return 0;
}</code></pre>
<p><strong>C++14 必查坑点</strong>：</p>
<ul>
<li><strong>64 位整数溢出</strong>：涉及 $n^2$ 对数（逆序对、连通点对、最小完全图 31811）或累加权值（哈夫曼 31807 可达 $10^{17}$）时，务必使用 <code>long long</code>，乘法写 <code>1LL * a * b</code>；</li>
<li><strong>不要用 C++17 语法</strong>：考场常锁 <code>-std=c++14</code>，禁止写 <code>auto [u, v] = ...</code>，请用 <code>pair::first/second</code> 或自定义 <code>struct</code>；</li>
<li><strong>防递归爆栈</strong>：树高可达 $5\\times 10^4$（05414、31812、树上求和）时，改用显式 <code>vector</code> 栈或 BFS 序；</li>
<li><strong>STL 性能</strong>：<code>unordered_map</code> / <code>unordered_set</code> 预先 <code>reserve(n * 2)</code> 避免频繁 rehash；等值保序排序用 <code>stable_sort</code>；小根堆写 <code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code>；</li>
<li><strong>多组数据清空</strong>：优先在循环内定义局部 <code>vector</code>，或在全局数组使用前严格 <code>assign</code> / <code>fill</code>，防止上一组残留污染。</li>
</ul>`,
      tip: "开 <code>ios::sync_with_stdio(false); cin.tie(nullptr);</code> 后，切记不要再混用 <code>scanf/printf</code>；需要格式化小数（如 03702 保留两位）时可直接用 <code>printf</code> 或 <code>fixed &lt;&lt; setprecision(2)</code>。"
    },
    {
      id: "kA-05",
      title: "机考时间分配与做题顺序",
      tags: ["考场", "策略", "时间"],
      body: `<ol>
<li><strong>前 3 分钟</strong>：通读全部题面，标记“送分 / 有思路 / 难题”，并记下每题的数据范围与时限；</li>
<li><strong>先拿稳分</strong>：先做 1–2 道 Easy/Medium（栈模拟、哈希、排序），建立节奏；</li>
<li><strong>再攻主战场</strong>：Medium 题按“模型是否显然”排序，优先做能立刻写出框架的；</li>
<li><strong>难题留到最后</strong>：Tough 题先写暴力/部分分，再考虑优化；</li>
<li><strong>最后 10 分钟</strong>：检查输入格式、边界（空树、n=1、重边、越界）、输出空格与换行。</li>
</ol>
<p>时间参考：Easy 10–15 分钟，Medium 25–35 分钟，Tough 40–50 分钟。若一道题 15 分钟还没有明确模型，先跳过。</p>`,
      tip: "不要在一道题上反复调试超过 20 分钟；先换题，最后带着新鲜思路回来，往往更快。"
    },
    {
      id: "kA-06",
      title: "常见失分点自查",
      tags: ["易错", "自查", "边界"],
      body: `<ul>
<li><strong>题意</strong>：多组数据是否读到终止符？输出是“词典顺序”还是“字典序”？是否要求输出方案而不只是数值？</li>
<li><strong>边界</strong>：<code>n=1</code>、空树 <code>()</code>、空串、重边、自环、越界下标、全 0 的 <code>P</code>；</li>
<li><strong>差 1</strong>：交换次数、比较次数、ASL 的分母（成功 <code>n</code>、失败 <code>n+1</code>）、归并趟数 <code>⌈log<sub>k</sub>m⌉</code>；</li>
<li><strong>稳定性</strong>：Shell、选择、堆、快排不稳定；插入、冒泡、归并、基数稳定；</li>
<li><strong>模型</strong>：Dijkstra 不能负权；BFS 只适合无权/等权；Floyd 不能有负权回路；MST 只对连通无向图；</li>
<li><strong>实现</strong>：递归深度、Python 内存、C++ 溢出、多组数据忘记清空全局数组。</li>
</ul>`,
      tip: "交卷前用 60 秒逐题扫一遍这 6 类问题，通常能捡回 1–2 个测试点。"
    },
    {
      id: "kA-07",
      title: "易混概念对照",
      tags: ["对比", "概念", "速记"],
      body: `<table>
<thead><tr><th>容易混</th><th>关键区别</th></tr></thead>
<tbody>
<tr><td>B 树 vs B+ 树</td><td>B 树每个结点都存记录；B+ 树内部结点只存索引，记录全在叶子，叶子用链表相连，适合范围查询。</td></tr>
<tr><td>Dijkstra vs Prim</td><td>Dijkstra 的 <code>dist</code> 是“源点到该点”；Prim 的 <code>key</code> 是“该点到已选树集合”。</td></tr>
<tr><td>Floyd vs Dijkstra</td><td>Floyd 多源、<code>O(n³)</code>、可负权（无负环）；Dijkstra 单源、非负权。</td></tr>
<tr><td>MST 唯一 vs 权值唯一</td><td>MST 形态可能不唯一，但最小总权值唯一。</td></tr>
<tr><td>ASL 成功 vs 失败</td><td>成功除以记录数 <code>n</code>；失败除以空指针/间隙数 <code>n+1</code>（视判定树定义）。</td></tr>
<tr><td>归并趟数 vs 归并路数</td><td>路数 <code>k</code> 是每次合并几个顺串；趟数 <code>s=⌈log<sub>k</sub>m⌉</code>。</td></tr>
<tr><td>装填因子 α</td><td><code>α=n/m</code>，影响冲突概率；链地址法可以 <code>α&gt;1</code>，开放定址法必须 <code>α&lt;1</code>。</td></tr>
</tbody></table>`,
      tip: "对比题先写“定义/维护的量”，再写“适用条件”，最后写复杂度；三句话就能拿满分。"
    }
  ],
  questions: [
    {
      id: "qA-01",
      title: "比较排序下界为什么是 Ω(n log n)",
      source: "综合自测 · 排序",
      kind: "概念自测",
      star: 2,
      statement: `<p>用判定树证明：任何基于比较的排序，最坏情况至少需要 <code>Ω(n log n)</code> 次比较；并计算 <code>n=5</code> 时的下界。</p>`,
      answer: `<p><code>n</code> 个元素共有 <code>n!</code> 种排列，判定树至少有 <code>n!</code> 个叶子；高度为 <code>h</code> 的二叉树最多 <code>2<sup>h</sup></code> 个叶子，所以</p>
<p class="formula">2<sup>h</sup> ≥ n! ⇒ h ≥ ⌈log₂(n!)⌉ = Ω(n log n)</p>
<p><code>n=5</code>：<code>5!=120</code>，<code>2<sup>6</sup>=64 &lt; 120 ≤ 128=2<sup>7</sup></code>，故至少 7 次比较。</p>`,
      note: "该下界只适用于“基于比较”的排序；基数排序、桶排序不受此限制。"
    },
    {
      id: "qA-02",
      title: "MST 唯一的充要条件",
      source: "综合自测 · 图",
      kind: "概念自测",
      star: 2,
      statement: `<p>给一棵树 <code>T</code>，要补成完全图且使 <code>T</code> 是唯一 MST。每条非树边的权值应满足什么条件？为什么？</p>`,
      answer: `<p>每条非树边 <code>(x,y)</code> 的权值必须<strong>严格大于</strong>树上 <code>x</code> 到 <code>y</code> 路径上的最大边权。</p>
<ul>
<li>若小于路径最大边，用它替换那条最大边会得到更小的生成树，<code>T</code> 不是 MST；</li>
<li>若等于路径最大边，替换后得到另一棵权值相同的 MST，<code>T</code> 不唯一；</li>
<li>严格大于时，任何替换都会增大总权，<code>T</code> 唯一。</li>
</ul>
<p>因此 31811 中非树边统一取“路径最大边 + 1”。</p>`,
      note: "这也是 31811 的解题依据；按 Kruskal 合并时块间路径最大值恰好是当前边权 d。"
    },
    {
      id: "qA-03",
      title: "B 树与 B+ 树的区别",
      source: "综合自测 · 索引",
      kind: "概念自测",
      star: 2,
      statement: `<p>从“记录存放位置、查找路径、范围查询、磁盘 I/O”四个方面比较 B 树与 B+ 树。</p>`,
      answer: `<ul>
<li><strong>记录位置</strong>：B 树每个结点都存记录；B+ 树内部结点只存索引，所有记录在叶子。</li>
<li><strong>查找路径</strong>：B 树查到即可提前结束；B+ 树必须走到叶子，路径长度稳定。</li>
<li><strong>范围查询</strong>：B+ 树叶子有链表，找到起点后可顺序扫描；B 树需要中序遍历，跨结点跳转多。</li>
<li><strong>磁盘 I/O</strong>：B+ 树内部结点能容纳更多索引项，树更矮；且查询路径固定，更适合磁盘。</li>
</ul>`,
      note: "数据库索引多用 B+ 树，核心原因是“矮 + 叶子链表”。"
    },
    {
      id: "qA-04",
      title: "红黑树的高度与黑高",
      source: "综合自测 · 高级结构",
      kind: "概念自测",
      star: 3,
      statement: `<p>红黑树有 <code>n</code> 个内部结点，证明其高度 <code>h ≤ 2 log₂(n+1)</code>，并说明“黑高”在插入/删除中的作用。</p>`,
      answer: `<p>把红结点“并到”黑色父结点后，得到一棵 2-3-4 树，每个黑结点对应 1 个或 2–3 个关键字。设黑高为 <code>bh</code>，则</p>
<p class="formula">n ≥ 2<sup>bh</sup> − 1 ⇒ bh ≤ log₂(n+1)</p>
<p>红结点不能相邻，所以根到叶的路径上红结点数不超过黑结点数，<code>h ≤ 2bh ≤ 2log₂(n+1)</code>。</p>
<p>插入时用“双红”修正（叔红则变色上推，叔黑则旋转）；删除时用“双黑”修正（兄弟红/黑、侄子红/黑分情况旋转或变色），本质都是保持每条路径黑结点数相等。</p>`,
      note: "红黑树不比 AVL 更平衡，但插入/删除的旋转次数更少，适合频繁更新的场景。"
    },
    {
      id: "qA-05",
      title: "装填因子与冲突处理",
      source: "综合自测 · 检索",
      kind: "概念自测",
      star: 2,
      statement: `<p>散列表长 <code>m</code>、记录数 <code>n</code>，装填因子 <code>α=n/m</code>。说明 α 对开放定址法与链地址法的影响，以及为什么删除开放定址法中的元素不能直接置空。</p>`,
      answer: `<ul>
<li>开放定址法必须 <code>α&lt;1</code>；α 越大，探测序列越长，成功/失败查找的期望长度都上升。</li>
<li>链地址法可以 <code>α&gt;1</code>，平均链长为 α；查找期望 <code>O(1+α)</code>。</li>
<li>开放定址法删除时若直接置空，会截断后续关键字的探测链，导致本来存在的元素查不到；应使用<strong>墓碑</strong>（deleted 标记），查找时跳过、插入时可复用。</li>
</ul>
<p>线性探测易产生“堆积”，二次探测/双散列可缓解，但双散列的步长必须与表长互质才能遍历全表。</p>`,
      note: "ASL 的理论公式都假设散列均匀；具体表可能因分布不均明显偏离理论值（hw10 的 <code>α=7/11</code> 例子）。"
    },
    {
      id: "qA-06",
      title: "快排的最坏与平均",
      source: "综合自测 · 排序",
      kind: "概念自测",
      star: 2,
      statement: `<p>快速排序在什么情况下退化为 <code>O(n²)</code>？如何避免？Lomuto 分割与 Hoare 分割有什么区别？</p>`,
      answer: `<p>当每次选中的轴值都是当前区间的最大或最小元素时，分割后一侧为空，递归深度 <code>n</code>，总比较次数 <code>O(n²)</code>（如已排序且取首元素为轴）。</p>
<ul>
<li>避免：随机选轴、三数取中、小区间改用插入排序、三路划分处理大量重复；</li>
<li>Lomuto：以末尾为轴，维护“小于轴”的边界 <code>i</code>，交换次数较多但代码简单；</li>
<li>Hoare：双指针从两端向中间扫，交换逆序对，划分更均衡、交换次数通常更少，但边界容易写错。</li>
</ul>
<p>平均时间 <code>O(n log n)</code>，空间 <code>O(log n)</code>（递归栈），不稳定。</p>`,
      note: "hw8 的 Lomuto 例子：轴值 40 共 7 次交换，最终下标 6；轴值取最小元素 9 时是最坏分割。"
    },
    {
      id: "qA-07",
      title: "外排序的归并趟数与 k 的限制",
      source: "综合自测 · 外排序",
      kind: "概念自测",
      star: 2,
      statement: `<p><code>m</code> 个初始顺串做 <code>k</code> 路归并，需要几趟？<code>k</code> 受什么限制？为什么败者树能减少比较次数？</p>`,
      answer: `<p>归并趟数</p>
<p class="formula">s = ⌈log<sub>k</sub> m⌉</p>
<p><code>k</code> 受内存缓冲区数量与同时打开文件数限制：若共有 <code>B</code> 个缓冲区，需 1 个输出缓冲区，则 <code>k≤B−1</code>；若最多同时打开 <code>F</code> 个文件，则 <code>k≤F−1</code>。</p>
<p>逐路扫描选最小值每次要 <code>k−1</code> 次比较；败者树只需 <code>⌈log₂k⌉</code> 次，且保留其余顺串的比较结果。因此增大 <code>k</code> 减少趟数，同时内部比较量仍为 <code>O(n log m)</code>。</p>`,
      note: "k 路哈夫曼用于让 I/O 最少：权值为顺串长度，合并代价为读写记录数；k 叉时需补 0 权虚拟叶使 <code>(m−1) mod (k−1)=0</code>。"
    },
    {
      id: "qA-08",
      title: "Dijkstra 为什么不能处理负权边",
      source: "综合自测 · 图",
      kind: "概念自测",
      star: 2,
      statement: `<p>举例说明 Dijkstra 在负权边上的错误，并说明为什么 0-1 BFS 只适用于边权为 0/1 的图。</p>`,
      answer: `<p>Dijkstra 一旦把某顶点加入“已确定”集合，就认为它的距离不会再变小。若之后出现一条负权边，可能产生更短路径，已确定的距离被推翻。</p>
<p>例：<code>s→a</code> 权 2，<code>s→b</code> 权 5，<code>b→a</code> 权 −4。Dijkstra 先确定 <code>a=2</code>，但实际 <code>s→b→a=1</code>。</p>
<p>0-1 BFS 用双端队列维护“距离最多相差 1”的分层：0 边插队首、1 边插队尾，保证出队时距离非降。边权出现 2 或更大时，同一层内不再成立，需要 Dijkstra。</p>`,
      note: "负权单源最短路可用 Bellman-Ford/SPFA；多源负权（无负环）可用 Floyd。"
    },
    {
      id: "qA-09",
      title: "稳定排序清单与反例",
      source: "综合自测 · 排序",
      kind: "概念自测",
      star: 1,
      statement: `<p>列出稳定的排序算法与不稳定的排序算法，并各给出一个简短反例。</p>`,
      answer: `<p><strong>稳定</strong>：直接插入、冒泡、归并（相等时先取左边）、基数排序（分桶按原顺序收集）。</p>
<p><strong>不稳定</strong>：Shell、直接选择、堆排序、快速排序。</p>
<ul>
<li>选择排序反例：<code>[2a, 2b, 1]</code>，第一轮把 1 与 2a 交换，得到 <code>[1, 2b, 2a]</code>，2a/2b 次序颠倒；</li>
<li>堆排序反例：<code>[2a, 2b, 1]</code> 建大根堆后交换堆顶与末尾，最终 <code>[1, 2b, 2a]</code>；</li>
<li>Shell 反例：<code>[2a, 3, 1, 2b]</code>，增量 2 后已变成 <code>[1, 2b, 2a, 3]</code>；</li>
<li>快排反例：轴值交换会把相等元素跨区间移动。</li>
</ul>`,
      note: "“稳定”只对关键字相同的记录有意义；判断时看算法是否会发生长距离交换。"
    },
    {
      id: "qA-10",
      title: "哈希表查找与排序查找的选择",
      source: "综合自测 · 检索",
      kind: "概念自测",
      star: 2,
      statement: `<p>要在 <code>n</code> 个整数中判断是否存在两数之和为 <code>K</code>。给出“排序 + 双指针/二分”和“哈希”两种做法，比较时间、空间与适用场景。</p>`,
      answer: `<ul>
<li><strong>排序 + 双指针</strong>：排序 <code>O(n log n)</code>，双指针 <code>O(n)</code>，总 <code>O(n log n)</code>，空间 <code>O(1)</code>（原地排序）或 <code>O(n)</code>（不破坏原数组）。适合不允许额外空间、或需要输出所有不重复对。</li>
<li><strong>排序 + 二分</strong>：对每个 <code>x</code> 二分查找 <code>K−x</code>，<code>O(n log n)</code>；常数比双指针大。</li>
<li><strong>哈希</strong>：边扫边查 <code>K−x</code> 是否出现过，期望 <code>O(n)</code>，空间 <code>O(n)</code>。适合只判存在、数据范围大且内存充足。</li>
</ul>
<p>若要求下标且数组有序，双指针更直接；若要求“原顺序下的两个下标”，哈希可以边扫边记录首次位置。</p>`,
      note: "选择本质是“用空间换时间”：哈希最快但费内存；排序会破坏原顺序。"
    }
  ],
  cheats: [
    {
      title: "46 题训练清单（★ 为必刷）",
      html: `<table>
<thead><tr><th>#</th><th>题目</th><th>难度</th><th>训练目标</th></tr></thead>
<tbody>
<tr><td>01 ★</td><td>ABC344E Insert or Erase</td><td>M</td><td>链表插入删除</td></tr>
<tr><td>02</td><td>ABC237D LR insertion</td><td>M</td><td>链表、双端队列</td></tr>
<tr><td>03</td><td>P1449 后缀表达式</td><td>E</td><td>表达式求值</td></tr>
<tr><td>04 ★</td><td>ABC240D Strange Balls</td><td>M</td><td>栈、批量处理</td></tr>
<tr><td>05</td><td>ABC247D Cylinder</td><td>M</td><td>队列、批量处理</td></tr>
<tr><td>06</td><td>ABC283D Scope</td><td>M</td><td>栈与集合</td></tr>
<tr><td>07 ★</td><td>P3375 KMP 模板</td><td>M</td><td>KMP、前缀函数</td></tr>
<tr><td>08 ★</td><td>P4391 无线传输</td><td>M</td><td>最小周期</td></tr>
<tr><td>09</td><td>ABC324C Error Correction</td><td>M</td><td>单字符编辑</td></tr>
<tr><td>10 ★</td><td>CF126B Password</td><td>M</td><td>border 综合应用</td></tr>
<tr><td>11 ★</td><td>CF432D Prefixes and Suffixes</td><td>T</td><td>border 与出现次数</td></tr>
<tr><td>12 ★</td><td>CF1705C Mark and His Unfinished Essay</td><td>M</td><td>虚拟字符串、下标映射</td></tr>
<tr><td>13</td><td>P4824 Censoring S</td><td>T</td><td>KMP + 栈</td></tr>
<tr><td>14</td><td>P5410 扩展 KMP / Z 函数</td><td>T</td><td>Z 函数；大数据建议 C++</td></tr>
<tr><td>15 ★</td><td>P5018 对称二叉树</td><td>M</td><td>子树大小、递归判断</td></tr>
<tr><td>16 ★</td><td>ABC255F Pre-order and In-order</td><td>T</td><td>二叉树重建及合法性</td></tr>
<tr><td>17 ★</td><td>P1090 合并果子</td><td>M</td><td>哈夫曼树、小根堆</td></tr>
<tr><td>18</td><td>ABC252F Bread</td><td>M</td><td>哈夫曼树变式</td></tr>
<tr><td>19 ★</td><td>ABC323D Merge Slimes</td><td>M</td><td>同权值成组处理</td></tr>
<tr><td>20</td><td>ABC213D Takahashi Tour</td><td>M</td><td>DFS 遍历</td></tr>
<tr><td>21 ★</td><td>CF1676G White-Black Balanced Subtrees</td><td>M</td><td>自底向上统计子树信息</td></tr>
<tr><td>22 ★</td><td>ABC138D Ki</td><td>M</td><td>自顶向下传递信息</td></tr>
<tr><td>23</td><td>ABC333D Erase Leaves</td><td>M</td><td>子树大小、删除叶子</td></tr>
<tr><td>24</td><td>P3367 并查集</td><td>E</td><td>路径压缩、集合合并</td></tr>
<tr><td>25 ★</td><td>P3366 最小生成树</td><td>M</td><td>Kruskal、Prim</td></tr>
<tr><td>26</td><td>P4779 单源最短路径</td><td>M</td><td>堆优化 Dijkstra</td></tr>
<tr><td>27 ★</td><td>CF20C Dijkstra?</td><td>M</td><td>最短路、路径还原</td></tr>
<tr><td>28 ★</td><td>ABC208D Shortest Path Queries 2</td><td>M</td><td>Floyd</td></tr>
<tr><td>29 ★</td><td>ABC120D Decayed Bridges</td><td>M</td><td>逆向并查集、连通点对</td></tr>
<tr><td>30 ★</td><td>ABC214D Sum of Maximum Weights</td><td>T</td><td>Kruskal 与连通块大小</td></tr>
<tr><td>31 ★</td><td>ABC176D Wizard in Maze</td><td>T</td><td>0-1 BFS</td></tr>
<tr><td>32 ★</td><td>ABC328F Good Set Query</td><td>T</td><td>带权并查集</td></tr>
<tr><td>33</td><td>P1462 通往奥格瑞玛的道路</td><td>T</td><td>二分答案、最短路</td></tr>
<tr><td>34</td><td>ABC235E MST + 1</td><td>T</td><td>离线排序、MST</td></tr>
<tr><td>35</td><td>CF1857G Counting Graphs</td><td>T</td><td>唯一 MST、并查集计数</td></tr>
<tr><td>36</td><td>P1177 排序</td><td>E</td><td>手写快排、归并、堆排序</td></tr>
<tr><td>37 ★</td><td>CF1538C Number of Pairs</td><td>M</td><td>排序与双指针、二分</td></tr>
<tr><td>38</td><td>ABC190F Shift and Inversions</td><td>T</td><td>逆序对、增量维护</td></tr>
<tr><td>39 ★</td><td>ABC231F Jealous Two</td><td>T</td><td>二维偏序、树状数组</td></tr>
<tr><td>40 ★</td><td>ABC127F Absolute Minima</td><td>T</td><td>对顶堆、距离和</td></tr>
<tr><td>41</td><td>P1631 序列合并</td><td>M</td><td>多路归并、小根堆</td></tr>
<tr><td>42</td><td>ABC155C Poll</td><td>E</td><td>哈希、频率统计</td></tr>
<tr><td>43</td><td>ABC231C Counting 2</td><td>E</td><td>二分边界</td></tr>
<tr><td>44</td><td>P1102 A-B 数对</td><td>M</td><td>哈希、排序、二分</td></tr>
<tr><td>45 ★</td><td>ABC205D Kth Excluded</td><td>M</td><td>二分、下标转换</td></tr>
<tr><td>46</td><td>P5076 普通二叉树（简化版）</td><td>M</td><td>排名、前驱、后继、插入</td></tr>
</tbody></table>
<p><strong>真题重合题（附录 A）</strong>：CF1324D ↔ 31202；P1168 ↔ 21509；P1030 ↔ 05414；P1908 ↔ 05472；P4387 ↔ 05444；CF1324B ↔ 31809；CF612C ↔ 括号替换；CF1242B ↔ 27351；P2024 ↔ 01182；P1948 ↔ 21515；CF76A ↔ 魔塔。</p>`
    },
    {
      title: "七天路线与模拟卷",
      html: `<table>
<thead><tr><th>天</th><th>题号</th><th>主题</th></tr></thead>
<tbody>
<tr><td>1</td><td>01、04、15、16、21、22</td><td>基础数据结构与树</td></tr>
<tr><td>2</td><td>07、08、10、11、12</td><td>字符串</td></tr>
<tr><td>3</td><td>17、19、37、39、40、45</td><td>堆、排序、计数与检索</td></tr>
<tr><td>4</td><td>25、27、28、29</td><td>基本图算法</td></tr>
<tr><td>5</td><td>30、31、32</td><td>图论综合</td></tr>
<tr><td>6</td><td>42、09、23、34、38（120 分钟）</td><td>陌生题模拟卷</td></tr>
<tr><td>7</td><td>错题重做 + 课件理论</td><td>查漏补缺</td></tr>
</tbody></table>
<p>模拟卷顺序：<strong>42 → 09 → 23 → 34 → 38</strong>；不查看标签或题解，做完记录错误原因。</p>`
    },
    {
      title: "全课程公式与结论速查",
      html: `<ul>
<li><strong>排序下界</strong>：<code>h ≥ ⌈log₂(n!)⌉ = Ω(n log n)</code>；<code>n=5 → 7</code>。</li>
<li><strong>快排</strong>：平均 <code>O(n log n)</code>，最坏 <code>O(n²)</code>，空间 <code>O(log n)</code>，不稳定。</li>
<li><strong>归并</strong>：<code>O(n log n)</code>，空间 <code>O(n)</code>，稳定。</li>
<li><strong>堆排序</strong>：建堆 <code>O(n)</code>，排序 <code>O(n log n)</code>，空间 <code>O(1)</code>，不稳定。</li>
<li><strong>基数</strong>：<code>Θ(d(n+r))</code>，稳定；LSD 从低位到高位，MSD 从高位递归。</li>
<li><strong>外排序</strong>：归并趟数 <code>⌈log<sub>k</sub>m⌉</code>；置换选择平均顺串长度 <code>2M</code>，最少 1、最多 <code>⌈n/M⌉</code>；<code>k≤B−1</code>、<code>k≤F−1</code>。</li>
<li><strong>败者树</strong>：<code>2n−1</code> 个结点，<code>B[0]</code> 存冠军，更新 <code>⌈log₂k⌉</code> 次比较。</li>
<li><strong>二分检索</strong>：判定树高度 <code>⌈log₂(n+1)⌉</code>；成功 ASL 分母 <code>n</code>，失败分母 <code>n+1</code>。</li>
<li><strong>分块检索</strong>：块长 <code>√n</code> 时 ASL 约 <code>√n+1</code>。</li>
<li><strong>散列</strong>：<code>α=n/m</code>；链地址成功 <code>1+α/2</code>、失败 <code>α</code>（近似）；线性探测成功约 <code>(1+1/(1−α))/2</code>、失败约 <code>(1+1/(1−α)²)/2</code>。</li>
<li><strong>B 树</strong>：<code>m</code> 阶，非根结点关键字数 <code>⌈m/2⌉−1 … m−1</code>；高度 <code>h ≤ 1+log<sub>⌈m/2⌉</sub>((N+1)/2)</code>。</li>
<li><strong>红黑树</strong>：<code>h ≤ 2log₂(n+1)</code>；插入看叔叔，删除看兄弟与侄子。</li>
<li><strong>图</strong>：Dijkstra <code>O((n+e)log n)</code>（堆）；Floyd <code>O(n³)</code>；Prim <code>O(n²)</code>；Kruskal <code>O(e log e)</code>。</li>
</ul>`
    }
  ]
});
