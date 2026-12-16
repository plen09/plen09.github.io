window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: "ch8",
  num: "08",
  title: "内排序",
  subtitle: "插入 · 交换 · 选择 · 归并 · 分配 · 比较下界",
  pdf: "assets/slide/第8章内排序.pdf",
  intro: "内排序假定所有记录都能放进内存。本章的主线是：先按“如何把待排记录放到正确位置”分成插入、交换、选择、归并、分配五类，再比较它们的时间、空间、稳定性与适用场景。期末手算题集中在快排的一趟分割、Shell 每趟结果、MSD/LSD 分桶、堆的调整，以及用判定树证明 Ω(n log n) 下界。",
  links: [
    { label: "hw8 排序作业", href: "assets/hw/hw8.md" },
    { label: "ch08 作业 PDF", href: "assets/hw/ch08_homework.pdf" }
  ],
  knowledge: [
    {
      id: "k8-01",
      title: "排序的基本概念与稳定性",
      tags: ["排序", "稳定性", "内外排序"],
      body: `<p><strong>排序</strong>：把一组记录按某个关键字非降（或非升）排列。若关键字相同，排序后仍保持原来的相对次序，则称该排序算法<strong>稳定</strong>；否则<strong>不稳定</strong>。</p>
<ul>
<li><strong>内排序</strong>：待排记录全部放在内存中，本章讨论的都是内排序；</li>
<li><strong>外排序</strong>：记录太多，排序过程中需要在内、外存之间交换数据（第 9 章）；</li>
<li>稳定性只对“关键字相同”的记录有意义，与算法是否“排得对”无关；</li>
<li>按操作方式可分为：插入排序、交换排序、选择排序、归并排序、分配（基数）排序。</li>
</ul>
<p>评价一个排序算法主要看：时间代价（比较次数、移动次数）、空间代价（是否需要额外数组/栈）、稳定性、对初始序列的敏感程度。</p>`,
      tip: "“稳定”不是“最好”。快排、堆排不稳定但通常更快；归并稳定但需要 O(n) 额外空间。考试常问“哪些稳定”，要能背下来并给出反例。"
    },
    {
      id: "k8-02",
      title: "直接插入排序",
      tags: ["插入排序", "稳定", "O(n²)"],
      body: `<p>把序列看成“已排好的前缀 + 未排的后缀”。每次取后缀第一个元素 <code>x</code>，在有序前缀中从后往前找位置，比 <code>x</code> 大的元素依次后移，最后把 <code>x</code> 放入空位。</p>
<pre><code>for (int i = 1; i &lt; n; i++) {
    int x = a[i], j = i - 1;
    while (j &gt;= 0 &amp;&amp; a[j] &gt; x) { a[j + 1] = a[j]; j--; }
    a[j + 1] = x;
}</code></pre>
<ul>
<li>最好情况（已升序）：比较 <code>n−1</code> 次，移动 0 次，时间 <code>O(n)</code>；</li>
<li>最坏/平均：比较与移动均约 <code>n²/4</code>，时间 <code>O(n²)</code>；</li>
<li>空间 <code>O(1)</code>；<strong>稳定</strong>（只有严格大于才后移，相等元素不会跨越）；</li>
<li>对基本有序的序列非常快，常作为小规模子序列的排序方法（如快排小区间、Shell 最后一趟）。</li>
</ul>`,
      tip: "循环条件写 <code>a[j] &gt; x</code> 而不是 <code>&gt;=</code>，才能保证稳定；写成 <code>&gt;=</code> 会把相等元素换到前面。"
    },
    {
      id: "k8-03",
      title: "折半插入排序",
      tags: ["插入排序", "二分", "稳定"],
      body: `<p>在直接插入排序中，前缀已经有序，可以用二分查找确定插入位置，减少<strong>比较次数</strong>；但元素后移仍然要逐个进行，<strong>移动次数不变</strong>。</p>
<ul>
<li>比较次数从 <code>O(n²)</code> 降到 <code>O(n log n)</code>；</li>
<li>移动次数仍为 <code>O(n²)</code>，总时间仍是 <code>O(n²)</code>；</li>
<li>空间 <code>O(1)</code>，<strong>稳定</strong>；</li>
<li>只适合顺序存储（需要随机访问中间位置），链表上无法二分。</li>
</ul>`,
      tip: "“折半插入把时间复杂度降到 O(n log n)”是错误说法：它只优化比较，不优化移动。"
    },
    {
      id: "k8-04",
      title: "冒泡排序",
      tags: ["冒泡排序", "稳定", "O(n²)"],
      body: `<p>反复扫描序列，比较相邻两个元素，逆序就交换。每一趟把当前未排部分的最大值“冒”到末尾。</p>
<pre><code>for (int i = 0; i &lt; n - 1; i++) {
    bool swapped = false;
    for (int j = 0; j &lt; n - 1 - i; j++)
        if (a[j] &gt; a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }
    if (!swapped) break;          // 已有序，提前结束
}</code></pre>
<ul>
<li>最好（已升序）：1 趟、<code>n−1</code> 次比较，<code>O(n)</code>；</li>
<li>最坏（逆序）：交换 <code>n(n−1)/2</code> 次，<code>O(n²)</code>；</li>
<li>空间 <code>O(1)</code>；<strong>稳定</strong>（相等不交换）；</li>
<li>每趟可以记录最后一次交换的位置，下一趟只扫到该位置，进一步优化。</li>
</ul>`,
      tip: "冒泡的“提前结束”标志不能省，否则最好情况也退化为 O(n²)。稳定性的关键是 <code>a[j] &gt; a[j+1]</code> 才交换。"
    },
    {
      id: "k8-05",
      title: "直接选择排序",
      tags: ["选择排序", "不稳定", "O(n²)"],
      body: `<p>每一趟在未排部分中选出最小元素，与未排部分的第一个元素交换。</p>
<pre><code>for (int i = 0; i &lt; n - 1; i++) {
    int k = i;
    for (int j = i + 1; j &lt; n; j++)
        if (a[j] &lt; a[k]) k = j;
    if (k != i) swap(a[i], a[k]);
}</code></pre>
<ul>
<li>比较次数固定为 <code>n(n−1)/2</code>，与初始序列无关；</li>
<li>交换次数最多 <code>n−1</code> 次，移动量小；</li>
<li>时间 <code>O(n²)</code>，空间 <code>O(1)</code>；</li>
<li><strong>不稳定</strong>：交换可能把相等元素越过。</li>
</ul>
<p>反例：<code>[2a, 2b, 1]</code>，第一趟把 1 与 2a 交换，得到 <code>[1, 2b, 2a]</code>。</p>`,
      tip: "选择排序的比较次数与数据无关，这是它区别于插入/冒泡的地方；也正因为“远距离交换”，它不稳定。"
    },
    {
      id: "k8-06",
      title: "Shell 排序（缩小增量排序）",
      tags: ["Shell", "增量", "不稳定"],
      body: `<p>取一个增量 <code>d</code>，把相隔 <code>d</code> 的记录分成一组，对每组做直接插入排序；然后缩小 <code>d</code>，重复，直到 <code>d=1</code> 做最后一次完整插入排序。</p>
<ul>
<li>常用增量序列：<code>d = n/2, n/4, …, 1</code>；也可用 <code>2^k−1</code>、<code>3x+1</code> 等；</li>
<li>每趟都让序列“更接近有序”，最后一趟 <code>d=1</code> 时移动量已经很小；</li>
<li>时间依赖增量序列，常用结论约 <code>O(n^1.3)</code>，最坏仍可到 <code>O(n²)</code>；</li>
<li>空间 <code>O(1)</code>；<strong>不稳定</strong>：相同元素可能被分到不同组而改变相对次序。</li>
</ul>
<p>反例：<code>[2a, 3, 1, 2b]</code>，<code>d=2</code> 时 <code>2a</code> 与 <code>1</code> 一组、<code>3</code> 与 <code>2b</code> 一组，排序后 <code>2b</code> 会跑到 <code>2a</code> 前面。</p>`,
      tip: "Shell 排序不是“分治”，而是“分组插入”；它利用插入排序对基本有序序列高效的特点。手算题要按增量逐趟写出整个序列。"
    },
    {
      id: "k8-07",
      title: "快速排序：分割与递归",
      tags: ["快速排序", "轴值", "不稳定", "O(n log n)"],
      body: `<p>选一个<strong>轴值</strong>（pivot），通过一趟分割把序列分成“小于等于轴值”和“大于等于轴值”两部分，轴值放到最终位置；再对左右子序列递归。</p>
<p>课堂给出的 Lomuto 式分割（以末尾元素为轴值）：</p>
<pre><code>int partition(int a[], int l, int r) {
    int pivot = a[r], i = l - 1;
    for (int j = l; j &lt; r; j++)
        if (a[j] &lt;= pivot) { i++; swap(a[i], a[j]); }
    swap(a[i + 1], a[r]);
    return i + 1;
}</code></pre>
<ul>
<li>最好/平均时间 <code>O(n log n)</code>；最坏（每次轴值为最小或最大）<code>O(n²)</code>；</li>
<li>空间为递归栈深度：最好/平均 <code>O(log n)</code>，最坏 <code>O(n)</code>；</li>
<li><strong>不稳定</strong>：分割时的远距离交换会改变相等元素的次序；</li>
<li>轴值策略：取首/尾/中间/随机/三数取中；随机化可避免针对性的最坏数据；</li>
<li>小规模子序列可改用插入排序；先递归较短的一侧、较长的一侧尾递归，可把栈深度控制在 <code>O(log n)</code>。</li>
</ul>`,
      tip: "快排的“平均 O(n log n)”建立在轴值大致居中的假设上；已排序序列取首元素为轴值会退化为 O(n²)。手算题要严格按题目给定的交换规则逐步写。"
    },
    {
      id: "k8-08",
      title: "归并排序",
      tags: ["归并排序", "稳定", "O(n) 空间"],
      body: `<p>把序列分成两半，分别递归排序，再把两个有序子序列<strong>归并</strong>成一个有序序列。</p>
<pre><code>while (i &lt;= mid &amp;&amp; j &lt;= r)
    if (a[i] &lt;= a[j]) tmp[k++] = a[i++];   // 相等先取左边 → 稳定
    else               tmp[k++] = a[j++];</code></pre>
<ul>
<li>时间恒为 <code>O(n log n)</code>，与初始序列无关；</li>
<li>空间 <code>O(n)</code>（辅助数组）；递归栈 <code>O(log n)</code>；</li>
<li><strong>稳定</strong>：合并时相等元素优先取左半部分；</li>
<li>适合链表排序（可以做到 O(1) 额外空间）和外部排序（第 9 章的基础）；</li>
<li>缺点是需要额外空间，且小数组上常数比插入/快排大。</li>
</ul>`,
      tip: "归并稳定的条件常被忽略：合并时必须 <code>&lt;=</code> 取左边。写成 <code>&lt;</code> 取右边就会把相等元素的次序颠倒。"
    },
    {
      id: "k8-09",
      title: "堆排序：建堆与筛选",
      tags: ["堆排序", "大根堆", "O(n log n)", "不稳定"],
      body: `<p>利用<strong>大根堆</strong>（每个结点不小于孩子）反复取出堆顶最大值：</p>
<ol>
<li><strong>建堆</strong>：从最后一个非叶结点 <code>n/2−1</code> 开始，依次向前做“向下筛选”（sift-down），时间 <code>O(n)</code>；</li>
<li><strong>排序</strong>：把堆顶与当前末尾交换，堆大小减 1，再对堆顶筛选；重复 <code>n−1</code> 次。</li>
</ol>
<pre><code>void siftDown(int a[], int i, int n) {
    while (true) {
        int l = 2*i + 1, r = l + 1, m = i;
        if (l &lt; n &amp;&amp; a[l] &gt; a[m]) m = l;
        if (r &lt; n &amp;&amp; a[r] &gt; a[m]) m = r;
        if (m == i) break;
        swap(a[i], a[m]); i = m;
    }
}</code></pre>
<ul>
<li>建堆 <code>O(n)</code>，每次筛选 <code>O(log n)</code>，总时间 <code>O(n log n)</code>；</li>
<li>空间 <code>O(1)</code>；<strong>不稳定</strong>；</li>
<li>适合找前 k 大/小（维护大小为 k 的堆），也适合实时取最大值。</li>
</ul>`,
      tip: "建堆是 O(n) 而不是 O(n log n)：越靠近底层的结点越少、下沉距离越短，求和后收敛到 O(n)。堆排序的“交换堆顶与末尾”会破坏稳定性。"
    },
    {
      id: "k8-10",
      title: "桶排序（分配排序）",
      tags: ["桶排序", "分配", "稳定"],
      body: `<p>把关键字范围划分成若干个<strong>桶</strong>，把记录分配到对应桶中；桶内分别排序，再按桶的顺序收集。</p>
<ul>
<li>若关键字为 <code>0..m−1</code> 的整数，直接开 <code>m</code> 个桶，时间 <code>Θ(n+m)</code>；</li>
<li>桶内用插入排序时，若分布均匀，平均 <code>O(n)</code>；分布极不均匀时退化；</li>
<li>空间 <code>O(n+m)</code>；</li>
<li><strong>稳定</strong>：分配时保持原顺序、收集时按桶序，相同关键字不会乱序（前提是桶内排序稳定）。</li>
</ul>
<p>桶排序是“用空间换时间”的典型：它不靠比较关键字大小，而靠关键字的取值范围直接定位。</p>`,
      tip: "桶排序的时间 <code>Θ(n+m)</code> 中的 m 是关键字取值范围；m 远大于 n 时会浪费大量空间，此时应考虑基数排序。"
    },
    {
      id: "k8-11",
      title: "基数排序：MSD 与 LSD",
      tags: ["基数排序", "MSD", "LSD", "稳定"],
      body: `<p>把关键字看成 <code>d</code> 位、每位有 <code>r</code> 种取值，按位分桶：</p>
<ul>
<li><strong>LSD（最低位优先）</strong>：从最低位开始，依次对每一位做稳定分配与收集，做完最高位即整体有序；</li>
<li><strong>MSD（最高位优先）</strong>：先按最高位分桶，再对每个桶递归处理下一位；分桶后各桶独立，实现更复杂；</li>
<li>时间复杂度 <code>Θ(d(n+r))</code>，空间 <code>Θ(n+r)</code>；</li>
<li>必须<strong>稳定</strong>：LSD 依赖低位已排好的顺序在高位相同时保持不变；</li>
<li>适合关键字位数少、取值范围不大的整数或定长字符串。</li>
</ul>`,
      tip: "LSD 每一趟都必须稳定，否则前面几趟的工作会被破坏。MSD 不需要“全局稳定”，但每个桶内部仍要保持原次序。"
    },
    {
      id: "k8-12",
      title: "索引排序",
      tags: ["索引排序", "置换", "原地"],
      body: `<p>不直接移动记录，而是另开一个<strong>索引数组</strong> <code>index[]</code>，按关键字对下标排序；输出时按 <code>index</code> 的顺序访问原数组。</p>
<ul>
<li>适合记录很大、移动代价高的场景；</li>
<li>若要求“原地”重排，可以沿索引数组的置换环逐个调整，每个环只需一个临时变量；</li>
<li>时间仍由排序索引决定，通常 <code>O(n log n)</code>；空间 <code>O(n)</code>（索引数组）。</li>
</ul>
<p>置换环调整：从位置 i 开始，把应该放在 i 的记录换过来，直到回到 i；每个元素只移动一次。</p>`,
      tip: "索引排序本身不改变记录的物理位置；若题目要求“排序后数组本身有序”，还要做置换调整或按索引重写一遍。"
    },
    {
      id: "k8-13",
      title: "比较排序的下界与算法选择",
      tags: ["判定树", "下界", "总结"],
      body: `<p>只通过两两比较确定次序的排序，称为<strong>比较排序</strong>。n 个互异元素有 <code>n!</code> 种排列，判定树至少有 <code>n!</code> 个叶子；高度为 h 的二叉树最多 <code>2^h</code> 个叶子，所以</p>
<p class="formula">$$h \\ge \\lceil \\log_2(n!) \\rceil = \\Omega(n \\log n)$$</p>
<p>因此归并排序、堆排序是渐进最优的比较排序；快排平均最优但最坏会退化。桶排序、基数排序不是比较排序，可以突破这个下界，但要求关键字有特殊结构。</p>
<table>
<tr><th>算法</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th></tr>
<tr><td>直接插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>是</td></tr>
<tr><td>折半插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>是</td></tr>
<tr><td>冒泡</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>是</td></tr>
<tr><td>直接选择</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>否</td></tr>
<tr><td>Shell</td><td>约 O(n^1.3)</td><td>O(n²)</td><td>O(1)</td><td>否</td></tr>
<tr><td>快速</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)~O(n)</td><td>否</td></tr>
<tr><td>归并</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>是</td></tr>
<tr><td>堆</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>否</td></tr>
<tr><td>桶</td><td>Θ(n+m)</td><td>O(n²)</td><td>O(n+m)</td><td>是</td></tr>
<tr><td>基数</td><td>Θ(d(n+r))</td><td>Θ(d(n+r))</td><td>O(n+r)</td><td>是</td></tr>
</table>`,
      tip: "选择题常把“平均最快”“最坏最优”“空间最省”“稳定”混在一起问。先看题目限定的是平均还是最坏，再看是否要求稳定。"
    }
  ],
  questions: [
    {
      id: "q8-01",
      title: "Lomuto 分割：逐次交换与轴值位置",
      source: "hw8 · 第 1.1 题",
      kind: "作业",
      star: 3,
      statement: `<p>序列为 <code>43, 18, 65, 27, 52, 9, 34, 71, 26, 60, 15, 40</code>，以下标 0 开始，以末尾元素 40 为轴值，按“<code>i=−1</code>，遇到不大于轴值的元素就 <code>i++</code> 并交换 <code>a[i]</code> 与 <code>a[j]</code>”的 Lomuto 规则分割。</p>
<ol>
<li>写出每一次实际交换后的序列；</li>
<li>一共交换多少次？轴值最终落在哪个下标？</li>
</ol>`,
      answer: `<p>扫描过程：18、27、9、34、26、15 都不大于 40，依次与当前 <code>i+1</code> 位置交换；最后把轴值 40 与 <code>a[i+1]</code> 交换。</p>
<pre><code>初始： 43, 18, 65, 27, 52,  9, 34, 71, 26, 60, 15, 40
交换 (0,1) ：18, 43, 65, 27, 52,  9, 34, 71, 26, 60, 15, 40
交换 (1,3) ：18, 27, 65, 43, 52,  9, 34, 71, 26, 60, 15, 40
交换 (2,5) ：18, 27,  9, 43, 52, 65, 34, 71, 26, 60, 15, 40
交换 (3,6) ：18, 27,  9, 34, 52, 65, 43, 71, 26, 60, 15, 40
交换 (4,8) ：18, 27,  9, 34, 26, 65, 43, 71, 52, 60, 15, 40
交换 (5,10)：18, 27,  9, 34, 26, 15, 43, 71, 52, 60, 65, 40
交换 (6,11)：18, 27,  9, 34, 26, 15, 40, 71, 52, 60, 65, 43</code></pre>
<p>共 <strong>7</strong> 次交换，轴值 40 最终在下标 <strong>6</strong>（第 7 个位置）。</p>`,
      note: "注意交换 (6,11) 是“轴值与 a[i+1]”的收尾交换，不是扫描中的交换；手算时不要把这次漏掉。"
    },
    {
      id: "q8-02",
      title: "取中间元素为轴值：最坏分割",
      source: "hw8 · 第 1.2 题",
      kind: "作业",
      star: 3,
      statement: `<p>仍用上面的序列，改为取中间下标 <code>⌊(0+11)/2⌋=5</code> 的元素为轴值，先把轴值与末尾元素交换，再用同样的分割规则。</p>
<ol>
<li>写出分割后的序列；</li>
<li>轴值最终位置、左右子序列规模；</li>
<li>说明这次分割是不是最坏情形。</li>
</ol>`,
      answer: `<p>中间元素是 <code>a[5]=9</code>。先与末尾 40 交换：</p>
<pre><code>43, 18, 65, 27, 52, 40, 34, 71, 26, 60, 15, 9</code></pre>
<p>扫描时所有元素都大于 9，<code>i</code> 始终为 −1，最后把 9 与 <code>a[0]</code> 交换：</p>
<pre><code>9, 18, 65, 27, 52, 40, 34, 71, 26, 60, 15, 43</code></pre>
<p>轴值在下标 <strong>0</strong>，左子序列规模 0，右子序列规模 11。轴值恰好是最小元素，递归规模只减少 1，是最坏分割；若每层都如此，总时间为 <code>O(n²)</code>。</p>`,
      note: "“取中间位置”不等于“取到中位数”。本例中间位置的元素恰好最小，所以仍然退化。三数取中、随机化都是为了降低这种概率。"
    },
    {
      id: "q8-03",
      title: "MSD 与 LSD 基数排序手算",
      source: "hw8 · 第 2 题",
      kind: "作业",
      star: 3,
      statement: `<p>记录关键字为 <code>06, 17, 25, 31, 42a, 42b, 58, 65, 71, 80, 93, 13</code>（两位数，42a 与 42b 关键字相同，a 在前）。</p>
<ol>
<li>写出 MSD 第一趟按十位分桶的结果，以及递归处理后的最终次序；</li>
<li>写出 LSD 第一趟按个位分桶、收集后的序列；</li>
<li>写出第二趟按十位分桶、收集后的最终序列；</li>
<li>说明两种方法对稳定性的要求。</li>
</ol>`,
      answer: `<p><strong>1. MSD</strong>：第一趟十位桶为</p>
<pre><code>0: 06
1: 17, 13
2: 25
3: 31
4: 42a, 42b
5: 58
6: 65
7: 71
8: 80
9: 93</code></pre>
<p>对含多个记录的桶按个位递归：十位 1 的桶分成 13、17；十位 4 的桶中 42a、42b 个位相同，保持原序。最终</p>
<pre><code>06, 13, 17, 25, 31, 42a, 42b, 58, 65, 71, 80, 93</code></pre>
<p><strong>2. LSD 第一趟（个位）</strong>：</p>
<pre><code>0: 80
1: 71, 31
2: 42a, 42b
3: 93, 13
5: 25, 65
6: 06
7: 17
8: 58</code></pre>
<p>收集：<code>80, 71, 31, 42a, 42b, 93, 13, 25, 65, 06, 17, 58</code>。</p>
<p><strong>3. 第二趟（十位）</strong>：</p>
<pre><code>0: 06
1: 13, 17
2: 25
3: 31
4: 42a, 42b
5: 58
6: 65
7: 71
8: 80
9: 93</code></pre>
<p>最终 <code>06, 13, 17, 25, 31, 42a, 42b, 58, 65, 71, 80, 93</code>。</p>
<p><strong>4.</strong> LSD 每趟必须稳定，才能让低位已排好的次序在两位相同时保留；MSD 分桶时也要保持桶内原序，才能让 42a 排在 42b 前。</p>`,
      note: "MSD 是“先分大类、再在类内细分”，LSD 是“从低位到高位反复稳定分桶”。手算时先画桶再收集，别直接写最终答案。"
    },
    {
      id: "q8-04",
      title: "Shell 排序三趟过程与稳定性",
      source: "hw8 · 第 3.1 题",
      kind: "作业",
      star: 3,
      statement: `<p>序列 <code>36, 82, 15, 67, 49, 23, 91, 58, 36', 7</code>，增量依次取 5、2、1，每个子序列用直接插入排序。</p>
<ol>
<li>写出每趟结束后的序列；</li>
<li>判断 Shell 排序是否稳定，并用 36 与 36' 说明。</li>
</ol>`,
      answer: `<p><strong>d=5</strong>：五组分别为 (36,23)、(82,91)、(15,58)、(67,36')、(49,7)，组内排序后：</p>
<pre><code>23, 82, 15, 36', 7, 36, 91, 58, 67, 49</code></pre>
<p><strong>d=2</strong>：两组为 (23,15,7,91,67) 与 (82,36',36,58,49)，排序后：</p>
<pre><code>7, 36', 15, 36, 23, 49, 67, 58, 91, 82</code></pre>
<p><strong>d=1</strong>：整体插入排序：</p>
<pre><code>7, 15, 23, 36', 36, 49, 58, 67, 82, 91</code></pre>
<p>原来 36 在 36' 之前，第一趟后 36' 已到 36 前面，最终也没有恢复，因此 Shell 排序<strong>不稳定</strong>。</p>`,
      note: "每趟只对“相隔 d”的元素做插入排序，不是对整个数组排序。写答案时保留 36 与 36' 的标记，才能看出稳定性。"
    },
    {
      id: "q8-05",
      title: "不稳定排序的反例构造",
      source: "hw8 · 第 3.2 题",
      kind: "作业",
      star: 3,
      statement: `<p>设 <code>2a</code> 与 <code>2b</code> 关键字相同，且原来 2a 在 2b 之前。</p>
<ol>
<li>列出稳定的排序算法和不稳定的排序算法；</li>
<li>为直接选择、堆排序、快速排序、Shell 排序各构造一个长度尽量短的反例，说明相等元素次序被改变。</li>
</ol>`,
      answer: `<p><strong>稳定</strong>：直接插入、冒泡、归并、基数（桶）排序。<strong>不稳定</strong>：Shell、直接选择、堆、快速排序。</p>
<ul>
<li><strong>直接选择</strong>：<code>[2a, 2b, 1]</code> → 第一趟 1 与 2a 交换 → <code>[1, 2b, 2a]</code>。</li>
<li><strong>堆排序</strong>：<code>[2a, 2b, 1]</code> 已是大根堆；交换堆顶与末尾得 <code>[1, 2b, 2a]</code>，再调整后仍为 <code>[1, 2b, 2a]</code>。</li>
<li><strong>快速排序</strong>：<code>[2a, 2b, 1]</code>，以末尾 1 为轴值的 Lomuto 分割，第一轮后为 <code>[1, 2b, 2a]</code>。</li>
<li><strong>Shell</strong>：<code>[2a, 3, 1, 2b]</code>，<code>d=2</code> 后为 <code>[1, 2b, 2a, 3]</code>，<code>d=1</code> 不会恢复。</li>
</ul>`,
      note: "长度不超过 3 时，Shell 按 n/2 取增量只有 d=1，等价于插入排序，所以 Shell 的反例至少需要 4 个元素。"
    },
    {
      id: "q8-06",
      title: "比较排序的下界与 n=5",
      source: "hw8 · 第 3.3 题",
      kind: "作业",
      star: 2,
      statement: `<p>用判定树证明：对 n 个互异记录的任何比较排序，最坏情况下至少需要 <code>⌈log₂(n!)⌉</code> 次比较；并计算 n=5 时的下界。</p>`,
      answer: `<p>n 个互异元素共有 <code>n!</code> 种可能的初始排列，排序算法必须能够区分全部 <code>n!</code> 种情况，因此判定树至少有 <code>n!</code> 个叶子。高度为 h 的二叉树最多有 <code>2^h</code> 个叶子，故</p>
<p class="formula">$$2^h \\ge n! \\implies h \\ge \\lceil \\log_2(n!) \\rceil$$</p>
<p>又 <code>log₂(n!) = Θ(n log n)</code>，所以比较排序的最坏时间下界为 <code>Ω(n log n)</code>。</p>
<p>n=5：<code>5! = 120</code>，<code>⌈log₂120⌉ = 7</code>（因为 <code>2^6=64 &lt; 120 ≤ 128=2^7</code>）。教材给出的最多 7 次比较已达到该下界。</p>`,
      note: "判定树的叶子对应“所有可能的输出排列”，不是“所有元素”。下界针对最坏情况；平均情况下界略低，但仍是 Ω(n log n)。"
    },
    {
      id: "q8-07",
      title: "生成全部子集和并排序",
      source: "hw8 · 第 4.1 题",
      kind: "作业",
      star: 2,
      statement: `<p>给定集合 <code>A={3,7,11,14}</code>，生成所有子集的和（不去重）并按非降序输出。</p>
<ol>
<li>写出逐步生成的过程与完整输出；</li>
<li>分析时间、空间复杂度。</li>
</ol>`,
      answer: `<p>从 <code>S=[0]</code> 开始，每加入一个元素 x，把当前 S 的每个元素加上 x 追加到 S：</p>
<pre><code>加入 3 ：0, 3
加入 7 ：0, 3, 7, 10
加入 11：0, 3, 7, 10, 11, 14, 18, 21
加入 14：0, 3, 7, 10, 11, 14, 18, 21,
         14, 17, 21, 24, 25, 28, 32, 35</code></pre>
<p>排序后：</p>
<pre><code>0, 3, 7, 10, 11, 14, 14, 17, 18, 21, 21, 24, 25, 28, 32, 35</code></pre>
<p>共 <code>2^4=16</code> 个，14 和 21 各出现两次，对应不同子集，不能去重。</p>
<p>生成阶段追加 <code>2^n−1</code> 个数，时间 <code>O(2^n)</code>；排序 <code>2^n</code> 个数时间 <code>O(2^n log 2^n)=O(n2^n)</code>；空间 <code>O(2^n)</code>。总时间 <code>O(n2^n)</code>。</p>`,
      note: "每加入一个元素，S 的大小翻倍；循环中要先记录旧长度，只对旧部分加 x，否则会连锁生成错误结果。"
    },
    {
      id: "q8-08",
      title: "保持有序的子集和生成",
      source: "hw8 · 第 4.2 题",
      kind: "作业",
      star: 3,
      statement: `<p>改进上一题：始终让 S 保持有序。每加入 x，生成 <code>T=S+x</code>，再把 S 与 T 归并。证明 T 有序，并分析复杂度。</p>`,
      answer: `<p>若 <code>S</code> 非降，则对任意 <code>s₁ ≤ s₂</code>，都有 <code>s₁+x ≤ s₂+x</code>，所以 <code>T</code> 仍然非降。把两个有序序列 S、T 归并，结果有序，重复元素照常保留。</p>
<pre><code>S = [0]
for x in A:
    T = [s + x for s in S]
    S = merge(S, T)
output(S)</code></pre>
<p>第 i 次加入元素时归并 <code>2^i</code> 个数，总时间</p>
<p class="formula">$$\\sum_{i=1}^{n} O(2^i) = O(2^n)$$</p>
<p>空间 <code>O(2^n)</code>。相比“生成后整体排序”的 <code>O(n2^n)</code>，省去了最后排序。</p>`,
      note: "这个方法本质上利用了“给有序序列整体加同一个数仍有序”的性质；归并时相等元素谁先谁后不影响数值结果。"
    },
    {
      id: "q8-09",
      title: "建堆为什么是 O(n)",
      source: "补充 · 堆排序",
      kind: "补充",
      star: 3,
      statement: `<p>对一个无序数组自底向上建大根堆。</p>
<ol>
<li>为什么从最后一个非叶结点开始？</li>
<li>证明建堆总时间是 O(n)，而不是 O(n log n)。</li>
<li>堆排序中“交换堆顶与末尾”后为什么只需筛选堆顶？</li>
</ol>`,
      answer: `<ol>
<li>叶子没有孩子，天然满足堆性质；最后一个非叶结点下标为 <code>⌊n/2⌋−1</code>，从它开始向前，能保证处理某个结点时它的左右子树已经是堆。</li>
<li>高度为 h 的结点最多有 <code>⌈n/2^(h+1)⌉</code> 个，每个下沉最多 h 层，总代价
<p class="formula">$$\\sum_{h} h \\cdot \\frac{n}{2^{h+1}} = O(n)$$</p>
因为级数 <code>Σ h/2^h</code> 收敛。直观上，绝大多数结点在底层，下沉距离很短。</li>
<li>交换后，除堆顶外，左右子树仍然是堆；只有堆顶可能违反堆性质，因此对它做一次向下筛选即可恢复，代价 <code>O(log n)</code>。</li>
</ol>`,
      note: "“每个结点最多下沉 log n 层”只能得到 O(n log n) 的粗界；要得到 O(n)，必须利用“大多数结点高度很小”的分布。"
    },
    {
      id: "q8-10",
      title: "排序算法选择综合题",
      source: "补充 · 期末选择题",
      kind: "补充",
      star: 2,
      statement: `<p>按下列需求选择最合适的排序算法，并说明理由：</p>
<ol>
<li>记录基本有序，n 很大，要求稳定；</li>
<li>n 很大，内存紧张，只要求平均快；</li>
<li>要求最坏情况下也保证 O(n log n)，且稳定；</li>
<li>关键字是 0–999 的整数，n 很大；</li>
<li>要找出 n 个数中最大的 10 个。</li>
</ol>`,
      answer: `<ol>
<li><strong>直接插入排序</strong>：基本有序时接近 O(n)，稳定、空间 O(1)。</li>
<li><strong>快速排序</strong>（或堆排序）：平均 O(n log n)，快排递归栈 O(log n)，堆排 O(1)；若要求空间绝对 O(1) 选堆排。</li>
<li><strong>归并排序</strong>：最坏 O(n log n) 且稳定，代价是 O(n) 辅助空间。</li>
<li><strong>桶排序</strong>：关键字范围只有 1000，开 1000 个桶，时间 Θ(n+1000)。</li>
<li><strong>大小为 10 的小根堆</strong>：扫描一遍，堆中始终保存当前最大的 10 个，时间 O(n log 10)。</li>
</ol>`,
      note: "选择排序算法没有“万能最优”：先确定约束（稳定性、最坏界、空间、关键字范围），再排除不满足的算法。"
    }
  ],
  cheats: [
    {
      title: "排序算法总表",
      html: `<table>
<tr><th>算法</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th><th>特点</th></tr>
<tr><td>直接插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>是</td><td>基本有序时接近 O(n)</td></tr>
<tr><td>折半插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>是</td><td>只减少比较，不减少移动</td></tr>
<tr><td>冒泡</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>是</td><td>可提前结束</td></tr>
<tr><td>直接选择</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>否</td><td>比较次数固定</td></tr>
<tr><td>Shell</td><td>约 O(n^1.3)</td><td>O(n²)</td><td>O(1)</td><td>否</td><td>依赖增量序列</td></tr>
<tr><td>快速</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)~O(n)</td><td>否</td><td>平均最快，轴值敏感</td></tr>
<tr><td>归并</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>是</td><td>稳定，适合外排/链表</td></tr>
<tr><td>堆</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>否</td><td>建堆 O(n)，适合 top-k</td></tr>
<tr><td>桶</td><td>Θ(n+m)</td><td>O(n²)</td><td>O(n+m)</td><td>是</td><td>关键字范围小</td></tr>
<tr><td>基数</td><td>Θ(d(n+r))</td><td>Θ(d(n+r))</td><td>O(n+r)</td><td>是</td><td>按位稳定分桶</td></tr>
</table>
<p><strong>稳定</strong>：插入、冒泡、归并、桶、基数。<strong>不稳定</strong>：选择、Shell、快排、堆排。</p>`
    },
    {
      title: "手算模板：快排 / Shell / 基数 / 堆",
      html: `<ul>
<li><strong>快排</strong>：写清轴值、<code>i</code> 初值、每次交换的下标对，最后单独写轴值归位；判断最坏看轴值是否为当前最小/最大。</li>
<li><strong>Shell</strong>：按增量分组，组内做插入排序；每趟写完整数组，保留相等元素的标记（如 36、36'）。</li>
<li><strong>LSD 基数</strong>：每一位画 r 个桶，按原顺序放入，再按桶号收集；重复到最高位。</li>
<li><strong>MSD 基数</strong>：先按最高位分桶，再对元素数大于 1 的桶递归下一位。</li>
<li><strong>建堆</strong>：从 <code>n/2−1</code> 开始向前，每个结点与较大的孩子比较、下沉。</li>
<li><strong>堆排序</strong>：交换堆顶与末尾 → 堆大小减 1 → 对新堆顶筛选，重复。</li>
</ul>`
    },
    {
      title: "复杂度与下界速记",
      html: `<ul>
<li>比较排序下界：<code>h ≥ ⌈log₂(n!)⌉ = Ω(n log n)</code>。</li>
<li><code>log₂(n!) ≈ n log₂ n − 1.44n</code>；n=5 时下界为 7 次。</li>
<li>快排最坏 <code>O(n²)</code> 的条件：每次轴值都是当前极值。</li>
<li>归并的空间 <code>O(n)</code> 来自辅助数组；递归栈另算 <code>O(log n)</code>。</li>
<li>堆排序空间 <code>O(1)</code>，但建堆 <code>O(n)</code>、排序 <code>O(n log n)</code>。</li>
<li>桶排序 <code>Θ(n+m)</code>，m 为关键字取值范围；基数排序 <code>Θ(d(n+r))</code>，d 为位数、r 为基数。</li>
</ul>`
    }
  ]
});
