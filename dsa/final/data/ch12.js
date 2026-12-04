window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: "ch12",
  num: "12",
  title: "高级数据结构",
  subtitle: "矩阵压缩 · 广义表 · Trie · 最佳 BST · AVL · 伸展树",
  pdf: "assets/slide/第12章高级数据结构.pdf",
  intro: "本章是“数据结构的设计课”：先讲多维数组与特殊矩阵如何压缩存储，再讲广义表与动态存储管理，最后用 Trie、最佳二叉搜索树、AVL 树和伸展树展示“针对不同访问模式改造 BST”的四种思路。期末复习的重点是地址公式、压缩后的下标换算、最佳 BST 的动态规划递推，以及 AVL 四种旋转和伸展树的 zig-zig/zig-zag。",
  links: [
    { label: "ch12 核心笔记", href: "assets/reference/chapter12_advanced_data_structures.pdf" }
  ],
  knowledge: [
    {
      id: "k12-01",
      title: "多维数组的行优先与列优先",
      tags: ["数组", "行优先", "列优先", "地址"],
      body: `<p>内存是一维的，多维数组必须按某种次序“拉直”。</p>
<ul>
<li><strong>行优先</strong>：先排最右下标，从右到左，最后排最左下标；C/Pascal 采用；</li>
<li><strong>列优先</strong>：先排最左下标，从左到右，最后排最右下标；FORTRAN 采用。</li>
</ul>
<p>设各维下界为 0，每个元素占 d 个单元：</p>
<p class="formula">二维 A[m][n]：LOC(a[i][j]) = LOC(a[0][0]) + (i·n + j)·d</p>
<p class="formula">三维 A[m][n][p]：LOC(a[i][j][k]) = LOC(a[0][0][0]) + (i·n·p + j·p + k)·d</p>
<p>列优先把公式中的下标顺序反过来：二维为 <code>(j·m + i)·d</code>。</p>`,
      tip: "行优先的“行”变化最慢、列变化最快，所以乘的是列数 n；列优先乘的是行数 m。手算时先写出前缀乘积，再代入下标。"
    },
    {
      id: "k12-02",
      title: "对称矩阵的压缩存储",
      tags: ["对称矩阵", "压缩", "下标换算"],
      body: `<p>n 阶对称矩阵满足 <code>a[i][j]=a[j][i]</code>，只需存下三角（含对角线），共</p>
<p class="formula">1+2+…+n = n(n+1)/2</p>
<p>个元素。按行优先存下三角，<code>a[i][j]</code>（i≥j）在一维数组中的下标为</p>
<p class="formula">k = i(i+1)/2 + j</p>
<p>若 i&lt;j，则交换 i、j 后套用上式（利用对称性）。</p>
<p>上三角的公式类似：<code>k = j(j+1)/2 + i</code>（i≤j）。</p>`,
      tip: "对称矩阵只存一半，访问时先判断 i、j 的大小，必要时交换。公式中的 <code>i(i+1)/2</code> 是前 i 行（0..i−1）的元素个数。"
    },
    {
      id: "k12-03",
      title: "三角矩阵与对角矩阵",
      tags: ["三角矩阵", "对角矩阵", "压缩"],
      body: `<p><strong>三角矩阵</strong>：上（下）三角之外的元素全为常数 c。压缩时存三角部分 + 一个常数单元，共</p>
<p class="formula">n(n+1)/2 + 1</p>
<p>个单元。下三角的地址公式与对称矩阵相同；上三角用 <code>j(j+1)/2+i</code>。</p>
<p><strong>对角矩阵（带状矩阵）</strong>：只有主对角线及其两侧若干条对角线非零。例如三对角矩阵，每行最多 3 个非零元，可压缩到 <code>3n−2</code> 个单元。地址公式按“每条对角线错位存储”推导。</p>`,
      tip: "三角矩阵比对对称矩阵多一个“常数 c”单元，所以是 n(n+1)/2+1。三对角矩阵的压缩下标常用 <code>2i+j</code>（i−1≤j≤i+1）一类公式，考试会给出具体存储方案。"
    },
    {
      id: "k12-04",
      title: "稀疏矩阵的三元组与十字链表",
      tags: ["稀疏矩阵", "三元组", "十字链表", "CSR"],
      body: `<p><strong>稀疏矩阵</strong>：非零元很少且分布无规律，只存非零元。</p>
<ul>
<li><strong>三元组表</strong>：<code>(行号, 列号, 值)</code>，按行（再按列）排序；还可加“每行第一个非零元的位置”做行索引；</li>
<li><strong>十字链表</strong>：每个非零元一个结点，含行、列、值、同列下一个、同行下一个指针；每行/每列各有一个头结点；适合非零元动态变化；</li>
<li><strong>CSR（压缩稀疏行）</strong>：<code>values[]</code> 存非零值，<code>colIndex[]</code> 存列号，<code>rowPtr[]</code> 存每行起始位置；空间 <code>O(nnz+n+1)</code>；</li>
<li>稀疏矩阵的转置、加法、乘法都要利用“跳过零元”的结构。</li>
</ul>`,
      tip: "三元组表适合静态矩阵，十字链表适合频繁插入删除。CSR 是工程中最常用的稀疏格式，行指针长度为行数+1。"
    },
    {
      id: "k12-05",
      title: "广义表",
      tags: ["广义表", "head", "tail", "递归"],
      body: `<p>广义表是线性表的推广：元素既可以是原子，也可以是子表。记作</p>
<p class="formula">LS = (a₁, a₂, …, aₙ)</p>
<ul>
<li><strong>表头 head</strong>：第一个元素（可能是原子或子表）；</li>
<li><strong>表尾 tail</strong>：除表头外其余元素组成的表（一定是一个广义表）；</li>
<li>长度：最外层元素个数；深度：括号嵌套的最大层数；</li>
<li>空表 <code>()</code> 长度为 0；</li>
<li>存储结构：每个结点有“标志位、值/子表指针、next 指针”，原子结点与表结点用标志区分。</li>
</ul>
<p>例如 <code>LS=(a,(b,c),d)</code>：head= a，tail= <code>((b,c),d)</code>；长度为 3，深度为 2。</p>`,
      tip: "tail 的结果一定带括号（是表），head 可能是原子也可能是子表。求深度时要递归到最内层括号。"
    },
    {
      id: "k12-06",
      title: "动态存储管理：分配与回收",
      tags: ["存储管理", "freelist", "碎片", "合并"],
      body: `<p>把内存看成一组块，空闲块用链表串成<strong>可利用空间表</strong>（freelist）。</p>
<ul>
<li><strong>分配</strong>：从 freelist 中找一块足够大的空闲块，截取所需长度，剩余部分留在表中；</li>
<li><strong>回收</strong>：把释放块插入 freelist，并检查左、右邻块是否空闲，能合并就合并，减少<strong>外部碎片</strong>；</li>
<li><strong>压缩</strong>：把所有占用块移到一端，空闲块合并成一个大块；</li>
<li><strong>无用单元收集（GC）</strong>：标记所有可达结点，回收不可达结点；可解决内存泄漏；</li>
<li>分配策略：首次适配、最佳适配、最差适配。</li>
</ul>`,
      tip: "回收时“先看左邻、再看右邻”是常见实现顺序；合并可以把多个小空闲块拼成大块，避免“总空间够但连续空间不够”。"
    },
    {
      id: "k12-07",
      title: "首次适配、最佳适配、最差适配",
      tags: ["适配", "first fit", "best fit", "worst fit"],
      body: `<ul>
<li><strong>首次适配</strong>：从表头开始找第一块足够大的空闲块。速度快，但低地址部分容易被打散，产生小碎片；</li>
<li><strong>最佳适配</strong>：找能满足请求的<strong>最小</strong>空闲块，剩余碎片最小；但会产生大量难以利用的极小碎片，且查找代价高；</li>
<li><strong>最差适配</strong>：找<strong>最大</strong>的空闲块，剩余部分仍较大、可继续使用；但大块很快被消耗，适合大请求多的场景。</li>
</ul>
<p>三者都受“空闲块如何组织”影响：按地址排序便于合并，按大小排序便于最佳/最差适配。</p>`,
      tip: "最佳适配不等于“最好”：它留下的碎片往往太小，反而降低利用率。首次适配实现最简单、实际常用。"
    },
    {
      id: "k12-08",
      title: "Trie 结构（前缀树）",
      tags: ["Trie", "前缀树", "字符串检索"],
      body: `<p>Trie 按关键码的<strong>字符序列</strong>逐层分解关键码空间，而不是按大小比较。</p>
<ul>
<li>根结点不含字符；除根外每个结点对应一个字符；</li>
<li>从根到某结点的路径拼成该结点对应的字符串；</li>
<li>同一结点的所有子结点字符不同；</li>
<li>查找时间只与关键码长度有关，与结点总数无关，为 <code>O(L)</code>；</li>
<li>26 叉 Trie 适合英文词典；二叉 Trie 用字符的二进制编码，每层取一位；</li>
<li>应用：词频统计、前缀匹配、自动补全、字符串排序。</li>
</ul>
<p>Trie 不是平衡树；字符分布不均时某些子树很深，且 26 个分支指针很占空间。</p>`,
      tip: "Trie 的查找是“沿字符走”，不是“比较大小”；它不要求关键码可比较，只要求可分解为字符序列。空间换时间是它的典型特征。"
    },
    {
      id: "k12-09",
      title: "PATRICIA 与后缀树",
      tags: ["PATRICIA", "压缩Trie", "后缀树"],
      body: `<p><strong>PATRICIA</strong>（Practical Algorithm To Retrieve Information Coded In Alphanumeric）是 Trie 的压缩变体：</p>
<ul>
<li>按关键码的二进制位划分；</li>
<li>把只有一个孩子的结点链<strong>压缩</strong>掉，只保留分支结点和叶子；</li>
<li>每个结点记录“下一次比较第几位”，避免逐位下降；</li>
<li>空间从 <code>O(nL)</code> 降到 <code>O(n)</code>，查找仍是 <code>O(L)</code>。</li>
</ul>
<p><strong>后缀树</strong>：把一个字符串的所有后缀插入 Trie 并压缩，可在 <code>O(m)</code> 内判断模式串是否出现；<strong>后缀数组</strong>是其后缀排序后的起点数组，空间更省。</p>`,
      tip: "PATRICIA 的核心是“路径压缩 + 位索引”，不是简单的二叉 Trie。后缀树/后缀数组常用于字符串匹配、最长重复子串。"
    },
    {
      id: "k12-10",
      title: "最佳二叉搜索树与动态规划",
      tags: ["最佳BST", "动态规划", "ASL"],
      body: `<p>同一组关键码，不同插入次序会得到不同形态的 BST，检索代价也不同。给定每个关键码的检索概率 <code>pᵢ</code> 和每个失败区间的概率 <code>qᵢ</code>，使平均检索长度最小的 BST 称为<strong>最佳 BST</strong>。</p>
<p>定义 <code>C(i,j)</code> 为包含关键码 <code>key[i+1..j]</code> 的最佳子树的代价，<code>W(i,j)</code> 为这些关键码与失败区间的权和：</p>
<p class="formula">W(i,j) = Σ_{x=i+1..j} pₓ + Σ_{x=i..j} qₓ</p>
<p>若以 <code>key[k]</code>（i&lt;k≤j）为根，则</p>
<p class="formula">C(i,j) = W(i,j) + min_{i&lt;k≤j} ( C(i,k−1) + C(k,j) )</p>
<p>边界 <code>C(i,i)=0</code>。按区间长度从小到大计算，最后 <code>C(0,n)</code> 即最小代价；用 <code>R(i,j)</code> 记录最优根。</p>`,
      tip: "W(i,j) 是“把整棵子树下移一层”增加的代价；min 部分选最优根。计算顺序必须是区间长度递增，保证子区间已求出。"
    },
    {
      id: "k12-11",
      title: "AVL 树：平衡因子与四种旋转",
      tags: ["AVL", "平衡因子", "LL", "RR", "LR", "RL"],
      body: `<p>AVL 树要求每个结点左右子树高度差不超过 1。<strong>平衡因子</strong></p>
<p class="formula">bf(x) = 右子树高度 − 左子树高度 ∈ {−1,0,1}</p>
<p>插入后若某祖先 <code>|bf|=2</code>，按失衡形态调整（A 为失衡结点，B 为 A 的孩子，C 为 B 的孩子）：</p>
<ul>
<li><strong>LL</strong>（bf(A)=−2，B 是左孩子，C 在 B 左侧）：以 B 为轴右旋 A；</li>
<li><strong>RR</strong>（bf(A)=+2，B 是右孩子，C 在 B 右侧）：以 B 为轴左旋 A；</li>
<li><strong>LR</strong>（bf(A)=−2，B 是左孩子，C 在 B 右侧）：先以 B 为轴左旋 C，再以 C 为轴右旋 A；</li>
<li><strong>RL</strong>（bf(A)=+2，B 是右孩子，C 在 B 左侧）：先以 B 为轴右旋 C，再以 C 为轴左旋 A。</li>
</ul>
<p>插入最多一次调整（单旋或双旋）即可恢复；删除可能需要沿路径多次调整。</p>`,
      tip: "判断 LL/RR/LR/RL 看“从 A 到新结点走两步”的方向，不看平衡因子正负号本身。旋转后要保持中序序列不变。"
    },
    {
      id: "k12-12",
      title: "AVL 树的删除",
      tags: ["AVL", "删除", "再平衡"],
      body: `<p>先按 BST 删除：若待删结点有两个孩子，与后继（或前驱）交换，转化为删除至多一个孩子的结点。</p>
<p>删除后沿路径向根更新高度/平衡因子：</p>
<ul>
<li>若某结点失衡，按 LL/RR/LR/RL 旋转；</li>
<li>与插入不同，删除后的旋转可能使子树高度降低，导致<strong>更高层</strong>的祖先继续失衡，因此可能要一路向上调整多次；</li>
<li>用 <code>modified</code> 标志控制是否继续回溯：旋转后子树高度未变则可停止。</li>
</ul>
<p>最坏情况下删除需要 <code>O(log n)</code> 次旋转。</p>`,
      tip: "“插入最多一次旋转、删除可能多次”是 AVL 的重要区别。删除时旋转后仍要检查祖先的平衡因子。"
    },
    {
      id: "k12-13",
      title: "伸展树：zig、zig-zig、zig-zag",
      tags: ["伸展树", "splay", "摊还", "自组织"],
      body: `<p>伸展树不追求严格平衡，而是利用“二八规则”：被访问的结点下次很可能再被访问。每次访问（查找/插入/删除）后，把该结点通过一系列旋转<strong>伸展</strong>到根。</p>
<ul>
<li><strong>zig</strong>：x 的父结点是根，单旋一次，x 上升一层；</li>
<li><strong>zig-zig</strong>（一字形）：x、父 y、祖父 z 同向（左-左或右-右），先旋 y、再旋 x；</li>
<li><strong>zig-zag</strong>（之字形）：x、y、z 异向（左-右或右-左），先旋 x、再旋 x（双旋），x 上升两层；</li>
<li>连续执行直到 x 成为根；</li>
<li>单次操作最坏 <code>O(n)</code>，但<strong>摊还</strong>代价为 <code>O(log n)</code>；</li>
<li>适合局部性强的访问序列；实现比 AVL/红黑树简单，不需要维护高度或颜色。</li>
</ul>`,
      tip: "zig-zig 必须“先转父、再转子”，不能像 AVL 双旋那样先转 x；这是伸展树摊还分析成立的关键。zig-zag 才是先转 x。"
    }
  ],
  questions: [
    {
      id: "q12-01",
      title: "二维/三维数组地址计算",
      source: "补充 · 数组存储",
      kind: "补充",
      star: 2,
      statement: `<p>二维数组 <code>A[5][8]</code>，下界从 0 开始，每个元素占 4 字节，<code>LOC(a[0][0])=1000</code>。</p>
<ol>
<li>行优先存储时，<code>a[3][5]</code> 的地址是多少？</li>
<li>列优先存储时，同一元素的地址是多少？</li>
<li>三维数组 <code>B[3][4][5]</code>，行优先，<code>LOC(b[1][2][3])</code> 相对基址偏移多少？</li>
</ol>`,
      answer: `<ol>
<li>行优先：<code>LOC = 1000 + (3×8 + 5)×4 = 1000 + 29×4 = 1116</code>。</li>
<li>列优先：<code>LOC = 1000 + (5×5 + 3)×4 = 1000 + 28×4 = 1112</code>。</li>
<li>三维行优先偏移 <code>(1×4×5 + 2×5 + 3)×4 = (20+10+3)×4 = 132</code> 字节。</li>
</ol>`,
      note: "行优先乘“列数”，列优先乘“行数”；三维行优先的前缀是 <code>i·n·p + j·p + k</code>。先算下标偏移，再乘元素大小。"
    },
    {
      id: "q12-02",
      title: "对称矩阵压缩后的下标",
      source: "补充 · 特殊矩阵",
      kind: "补充",
      star: 3,
      statement: `<p>n=6 的对称矩阵，只存下三角（含对角线），按行优先存入一维数组 <code>S</code>（下标从 0 开始）。</p>
<ol>
<li>S 需要多少个元素？</li>
<li><code>a[4][2]</code> 在 S 中的下标是多少？</li>
<li><code>a[2][4]</code> 呢？</li>
</ol>`,
      answer: `<ol>
<li><code>6×7/2=21</code> 个。</li>
<li><code>k=4×5/2+2=10+2=12</code>。</li>
<li>i=2&lt;j=4，利用对称性 <code>a[2][4]=a[4][2]</code>，下标仍为 12。</li>
</ol>`,
      note: "对称矩阵访问上三角元素时先交换 i、j；三角矩阵则要看常数区，不能直接交换。"
    },
    {
      id: "q12-03",
      title: "稀疏矩阵的三元组与十字链表",
      source: "补充 · 稀疏矩阵",
      kind: "补充",
      star: 2,
      statement: `<p>矩阵</p>
<pre><code>0  0  3  0
0  5  0  0
7  0  0  0
0  0  0  9</code></pre>
<ol>
<li>写出按行优先的三元组表；</li>
<li>说明十字链表相比三元组表的优势；</li>
<li>CSR 的三个数组分别存什么？</li>
</ol>`,
      answer: `<ol>
<li>三元组表：<code>(0,2,3), (1,1,5), (2,0,7), (3,3,9)</code>。</li>
<li>十字链表把每个非零元同时挂在行链和列链上，插入/删除非零元只需修改局部指针，不需要像三元组表那样大量移动元素；适合非零元动态变化的矩阵。</li>
<li><code>values[]</code> 存非零值，<code>colIndex[]</code> 存对应列号，<code>rowPtr[]</code> 存每一行在 values 中的起始下标（长度为行数+1）。</li>
</ol>`,
      note: "三元组表按行优先排序后，行号单调不减；十字链表的行/列头结点数组分别指向该行/列第一个非零元。"
    },
    {
      id: "q12-04",
      title: "广义表的 head、tail、长度与深度",
      source: "补充 · 广义表",
      kind: "补充",
      star: 3,
      statement: `<p>广义表 <code>LS=(a,(b,c,d),(),e)</code>。</p>
<ol>
<li>求长度和深度；</li>
<li>写出 head(LS) 与 tail(LS)；</li>
<li>写出 head(tail(LS)) 与 tail(tail(LS))。</li>
</ol>`,
      answer: `<ol>
<li>最外层有 4 个元素：a、子表 (b,c,d)、空表 ()、e，长度 4；最大嵌套为 2 层（(b,c,d) 内还有原子），深度 2。</li>
<li><code>head(LS)=a</code>；<code>tail(LS)=((b,c,d),(),e)</code>。</li>
<li><code>tail(LS)</code> 的第一个元素是 <code>(b,c,d)</code>，所以 <code>head(tail(LS))=(b,c,d)</code>；<code>tail(tail(LS))=((),e)</code>。</li>
</ol>`,
      note: "tail 的结果一定是一个表，所以外面要再套一层括号；空表 () 的长度为 0，但作为元素时仍占一个位置。"
    },
    {
      id: "q12-05",
      title: "首次/最佳/最差适配的分配结果",
      source: "补充 · 存储管理",
      kind: "补充",
      star: 3,
      statement: `<p>空闲块按地址顺序为 1200、1000、3000，请求序列为 600、500、900、2200。</p>
<ol>
<li>分别写出首次适配、最佳适配、最差适配的分配结果；</li>
<li>哪种策略产生的碎片最小？是否一定最好？</li>
</ol>`,
      answer: `<p><strong>首次适配</strong>：600 从 1200 取，剩 600；500 从第一个 600 取，剩 100；900 从 1000 取，剩 100；2200 从 3000 取，剩 800。</p>
<p><strong>最佳适配</strong>：600 从 1000 取（最接近），剩 400；500 从 1200 取，剩 700；900 从 3000 取，剩 2100；2200 从 2100 不够，需看剩余块，最终可能失败或使用更大的块（按具体链表顺序）。</p>
<p><strong>最差适配</strong>：600 从 3000 取，剩 2400；500 从 2400 取，剩 1900；900 从 1900 取，剩 1000；2200 从 1200 不够、1000 不够，可能失败。</p>
<p>最佳适配留下的单块碎片最小，但会产生大量极小碎片，且查找代价高；因此“碎片最小”不等于“整体最好”。</p>`,
      note: "三种策略的差异来自“选哪一块”：首次选第一块够的，最佳选最接近的，最差选最大的。题目若给出空闲块链表顺序，要严格按顺序模拟。"
    },
    {
      id: "q12-06",
      title: "Trie 与前缀匹配",
      source: "补充 · Trie",
      kind: "补充",
      star: 2,
      statement: `<p>把单词 <code>and, ant, bad, bee</code> 插入 26 叉 Trie。</p>
<ol>
<li>画出 Trie 的结构；</li>
<li>查找 <code>an</code> 和 <code>ant</code> 分别经过哪些结点？</li>
<li>为什么 Trie 的查找时间与结点总数无关？</li>
</ol>`,
      answer: `<ol>
<li>根下有三个分支 a、b；a 下接 n，n 下接 d、t；b 下接 a、e；a 下接 d；e 下接 e。单词结束结点加结束标记。</li>
<li>查找 <code>an</code>：根 → a → n，路径结束但 n 不是单词结束结点，说明 <code>an</code> 不是完整单词（只是前缀）。查找 <code>ant</code>：根 → a → n → t，t 是单词结束结点，成功。</li>
<li>Trie 沿字符逐层下降，比较次数等于单词长度 L，与树中存了多少单词无关；BST 则需要与结点数成对数关系的比较。</li>
</ol>`,
      note: "Trie 中“路径存在”不等于“单词存在”，还要看结点是否有结束标记。这是前缀匹配和完整单词检索的区别。"
    },
    {
      id: "q12-07",
      title: "最佳 BST 的动态规划递推",
      source: "补充 · 最佳 BST",
      kind: "补充",
      star: 4,
      statement: `<p>关键码 <code>B, D, F, H</code>，成功概率 <code>p=(3,5,4,1)</code>（对应 B,D,F,H），失败概率 <code>q=(1,5,4,3,2)</code>（对应 5 个失败区间）。</p>
<ol>
<li>写出 <code>W(i,j)</code> 与 <code>C(i,j)</code> 的递推式；</li>
<li>说明计算顺序；</li>
<li><code>C(0,4)</code> 表示什么？</li>
</ol>`,
      answer: `<ol>
<li><code>W(i,j)=Σ_{x=i+1..j}pₓ+Σ_{x=i..j}qₓ</code>；<code>C(i,j)=W(i,j)+min_{i&lt;k≤j}(C(i,k−1)+C(k,j))</code>，边界 <code>C(i,i)=0</code>。</li>
<li>按区间长度 <code>len=j−i</code> 从 1 到 n 递增计算：先算所有长度 1 的区间，再算长度 2，直到 <code>C(0,n)</code>。计算每个 <code>C(i,j)</code> 时枚举根 k，取代价最小者并记录 <code>R(i,j)=k</code>。</li>
<li>表示包含全部 4 个关键码 B、D、F、H 的最佳 BST 的最小平均检索代价；由 <code>R(0,4)</code> 可递归还原整棵树。</li>
</ol>`,
      note: "W(i,j) 可以先用前缀和 O(1) 求出；枚举根 k 是 O(n)，总时间 O(n³)。若用 Knuth 优化可降到 O(n²)，但课程一般只要求 O(n³) 的区间 DP。"
    },
    {
      id: "q12-08",
      title: "AVL 四种旋转：从插入到调整",
      source: "补充 · AVL",
      kind: "补充",
      star: 4,
      statement: `<p>从空树依次插入 <code>30, 20, 10, 40, 50, 25</code>，构造 AVL 树。</p>
<ol>
<li>指出每次失衡的类型；</li>
<li>写出每次旋转后的树；</li>
<li>说明插入调整为什么最多一次。</li>
</ol>`,
      answer: `<ul>
<li>插入 30、20、10：A=30 失衡，LL 型，右旋 30 → 根 20，左 10、右 30。</li>
<li>插入 40、50：A=30 失衡，RR 型，左旋 30 → 根 20，右子树根 40（左 30、右 50）。</li>
<li>插入 25：落在 20 的右子树、40 的左子树，A=20 失衡，RL 型；先对 40 右旋、再对 20 左旋，25 上升为右子树根。</li>
</ul>
<pre><code>最终：
        20
       /  \\
     10    40
          /  \\
        30   50
        /
       25</code></pre>
<p>插入只增加一条路径的高度；找到离新结点最近的失衡祖先 A 后，一次单旋/双旋就能让该子树高度恢复到插入前，更高层祖先的平衡因子不变，所以最多一次调整。</p>`,
      note: "RL 型是“先右旋孩子、再左旋失衡结点”；最终 25 成为 40 的左孩子、30 的右孩子。画图后要检查中序是否仍为 10,20,25,30,40,50。"
    },
    {
      id: "q12-09",
      title: "伸展树的 zig-zig 与 zig-zag",
      source: "补充 · 伸展树",
      kind: "补充",
      star: 4,
      statement: `<p>说明伸展树把结点 x 旋转到根时，zig、zig-zig、zig-zag 三种情形的区别；为什么 zig-zig 必须先转父结点？</p>`,
      answer: `<ul>
<li><strong>zig</strong>：x 的父结点就是根，单旋一次，x 到根。</li>
<li><strong>zig-zig</strong>：x、父 y、祖父 z 同向（左-左或右-右）。先以 z 为轴旋转 y，再以 y 为轴旋转 x；效果是 x 上升两层。</li>
<li><strong>zig-zag</strong>：x、y、z 异向（左-右或右-左）。先以 y 为轴旋转 x，再以 z 为轴旋转 x；x 上升两层。</li>
</ul>
<p>zig-zig 若像 AVL 双旋那样先转 x，会把“一字形”变成“之字形”，破坏摊还分析中的势能下降，导致单次访问可能退化为 O(n) 且无法保证摊还 O(log n)。先转父、再转子，才能让路径上的深度成对减半，得到摊还界。</p>`,
      note: "记忆：zig-zig“先父后子”，zig-zag“连续转 x 两次”。伸展树的单次最坏是 O(n)，但一串操作摊还 O(log n)。"
    }
  ],
  cheats: [
    {
      title: "数组与矩阵地址公式",
      html: `<ul>
<li>二维行优先：<code>LOC(a[i][j]) = base + (i·n + j)·d</code>。</li>
<li>二维列优先：<code>base + (j·m + i)·d</code>。</li>
<li>三维行优先：<code>base + (i·n·p + j·p + k)·d</code>。</li>
<li>对称矩阵下三角：<code>k = i(i+1)/2 + j</code>（i≥j），上三角交换 i、j。</li>
<li>三角矩阵：<code>n(n+1)/2 + 1</code> 个单元（含常数 c）。</li>
<li>三对角矩阵：<code>3n−2</code> 个非零元。</li>
</ul>`
    },
    {
      title: "Trie / 最佳 BST / AVL / 伸展树",
      html: `<table>
<tr><th>结构</th><th>核心思想</th><th>时间</th><th>特点</th></tr>
<tr><td>Trie</td><td>按字符逐层分解</td><td>O(L)</td><td>前缀匹配；空间大；不平衡</td></tr>
<tr><td>PATRICIA</td><td>压缩单分支 + 位索引</td><td>O(L)</td><td>空间 O(n)</td></tr>
<tr><td>最佳 BST</td><td>区间 DP 选最优根</td><td>O(n³) 构造</td><td>依赖访问概率；静态</td></tr>
<tr><td>AVL</td><td>高度差 ≤1，四种旋转</td><td>O(log n)</td><td>严格平衡；插入≤1 次调整</td></tr>
<tr><td>伸展树</td><td>访问后伸展到根</td><td>摊还 O(log n)</td><td>自组织；单次可 O(n)</td></tr>
</table>`
    },
    {
      title: "AVL 旋转与最佳 BST 递推",
      html: `<ul>
<li><strong>LL</strong>：bf(A)=−2，右旋 A。</li>
<li><strong>RR</strong>：bf(A)=+2，左旋 A。</li>
<li><strong>LR</strong>：先左旋 B，再右旋 A。</li>
<li><strong>RL</strong>：先右旋 B，再左旋 A。</li>
<li><strong>最佳 BST</strong>：<code>C(i,j)=W(i,j)+min_{i&lt;k≤j}(C(i,k−1)+C(k,j))</code>，<code>C(i,i)=0</code>。</li>
<li><strong>W(i,j)</strong>：内部结点概率 + 失败区间概率之和；按区间长度递增计算。</li>
<li><strong>伸展</strong>：zig（单旋）、zig-zig（先父后子）、zig-zag（连续转 x）。</li>
</ul>`
    }
  ]
});
