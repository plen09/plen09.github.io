window.MASTER_CHEATS = [
  {
    id: "mc-sorts",
    category: "核心总表",
    title: "十大内排序算法全维度终极对比矩阵",
    desc: "期末选择题、填空题、简答题最高频考点——稳定性口诀：「快些选堆不稳定」（快速、希尔、选择、堆排序不稳定；其余插、泡、归、基均稳定）",
    html: `<div class="table-wrap"><table class="nowrap-cols">
<thead><tr><th>算法</th><th>类别</th><th>最好</th><th>平均</th><th>最坏</th><th>辅助空间</th><th>稳定性</th><th>核心特征与易错点</th></tr></thead>
<tbody>
<tr><td><strong>直接插入</strong></td><td>插入</td><td>$O(n)$</td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(1)$</td><td><span class="pill-ok">稳定</span></td><td>基本有序极快；条件须写 <code>&gt;</code> 而非 <code>&gt;=</code></td></tr>
<tr><td><strong>折半插入</strong></td><td>插入</td><td>$O(n\\log n)$</td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(1)$</td><td><span class="pill-ok">稳定</span></td><td>仅减少<strong>比较</strong>至 $O(n\\log n)$，<strong>移动仍 $O(n^2)$</strong>；不支持链表</td></tr>
<tr><td><strong>Shell 排序</strong></td><td>插入</td><td>$O(n^{1.3})$</td><td>$O(n^{1.3})$</td><td>$O(n^2)$</td><td>$O(1)$</td><td><span class="pill-no">不稳定</span></td><td>按增量分组插入；最后增量必为 1；依赖增量序列</td></tr>
<tr><td><strong>冒泡排序</strong></td><td>交换</td><td>$O(n)$</td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(1)$</td><td><span class="pill-ok">稳定</span></td><td>须加 <code>swapped</code> 提前退出标志才达最好 $O(n)$</td></tr>
<tr><td><strong>快速排序</strong></td><td>交换</td><td>$O(n\\log n)$</td><td>$O(n\\log n)$</td><td>$O(n^2)$</td><td>$O(\\log n)\\sim O(n)$</td><td><span class="pill-no">不稳定</span></td><td>每趟确定轴值最终位置；有序取首/尾退化 $O(n^2)$；先递短侧栈 $O(\\log n)$</td></tr>
<tr><td><strong>直接选择</strong></td><td>选择</td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(1)$</td><td><span class="pill-no">不稳定</span></td><td>比较次数恒为 $n(n-1)/2$ 与初始序列无关；交换至多 $n-1$ 次</td></tr>
<tr><td><strong>堆排序</strong></td><td>选择</td><td>$O(n\\log n)$</td><td>$O(n\\log n)$</td><td>$O(n\\log n)$</td><td>$O(1)$</td><td><span class="pill-no">不稳定</span></td><td>自底向上建堆 <strong>$O(n)$</strong>；每次取顶 siftDown $O(\\log n)$；适合 Top-K</td></tr>
<tr><td><strong>二路归并</strong></td><td>归并</td><td>$O(n\\log n)$</td><td>$O(n\\log n)$</td><td>$O(n\\log n)$</td><td>$O(n)$</td><td><span class="pill-ok">稳定</span></td><td>合并写 <code>a[i]&lt;=a[j]</code> 保稳定；求逆序对标配；链表可 $O(1)$ 空间</td></tr>
<tr><td><strong>基数排序</strong></td><td>分配</td><td>$O(d(n+r))$</td><td>$O(d(n+r))$</td><td>$O(d(n+r))$</td><td>$O(n+r)$</td><td><span class="pill-ok">稳定</span></td><td>非比较排序，突破 $\\Omega(n\\log n)$ 下界；LSD 从低位到高位不需递归</td></tr>
<tr><td><strong>桶/计数排序</strong></td><td>分配</td><td>$O(n+k)$</td><td>$O(n+k)$</td><td>$O(n+k)$</td><td>$O(n+k)$</td><td><span class="pill-ok">稳定</span></td><td>适用于值域有限 $k$；计数排序倒序回填保证稳定性</td></tr>
</tbody></table></div>`
  },
  {
    id: "mc-trees",
    category: "核心总表",
    title: "十大树形与索引结构全维度对比",
    desc: "覆盖第 5、6、11、12 章所有树结构：查找/更新复杂度、树高界、平衡方式与典型考试场景",
    html: `<div class="table-wrap"><table>
<thead><tr><th>数据结构</th><th>查找</th><th>插入 / 删除</th><th>树高上界</th><th>核心机制与典型用途</th></tr></thead>
<tbody>
<tr><td><strong>普通 BST</strong></td><td>均 $O(\\log n)$ / 坏 $O(n)$</td><td>同查找</td><td>$n$</td><td>中序有序；升序插入退化为斜链</td></tr>
<tr><td><strong>AVL 树</strong></td><td>严 $O(\\log n)$</td><td>严 $O(\\log n)$</td><td>$\\approx 1.44\\log_2 n$</td><td>$|bf|\\le 1$；插入<strong>至多 1 次调整</strong>，删除可能 $O(\\log n)$ 次；最少结点 $N(h)=1+N(h-1)+N(h-2)$</td></tr>
<tr><td><strong>红黑树</strong></td><td>严 $O(\\log n)$</td><td>严 $O(\\log n)$</td><td>$2\\log_2(n+1)+1$</td><td>无红红 + 黑高一致；插入<strong>至多 2 旋</strong>、删除<strong>至多 3 旋</strong>；适合写密集（STL map/set）</td></tr>
<tr><td><strong>伸展树</strong></td><td>均摊 $O(\\log n)$ / 单次 $O(n)$</td><td>均摊 $O(\\log n)$</td><td>$n$</td><td>访问后 zig / zig-zig（先父后子）/ zig-zag 展到根；无平衡因子；支持区间翻转</td></tr>
<tr><td><strong>最佳 BST</strong></td><td>最小加权 ASL</td><td>静态（$O(n^3)$ 建表）</td><td>视概率</td><td>$C(i,j)=W(i,j)+\\min_{i&lt;k\\le j}(C(i,k-1)+C(k,j))$；静态高频词典</td></tr>
<tr><td><strong>$m$ 阶 B 树</strong></td><td>$O(\\log_m n)$ 磁盘 I/O</td><td>$O(\\log_m n)$ I/O</td><td>$1+\\log_{\\lceil m/2\\rceil}\\frac{N+1}{2}$</td><td>非根关键码 $\\lceil m/2\\rceil-1 \\sim m-1$；全结点存数据；分裂上移、下溢借/合并</td></tr>
<tr><td><strong>B+ 树</strong></td><td>$O(\\log_m n)$ 磁盘 I/O</td><td>$O(\\log_m n)$ I/O</td><td>更矮（扇出更大）</td><td>仅叶结点存全部关键码并连双链表；非叶纯导航；数据库索引与范围查询首选</td></tr>
<tr><td><strong>Trie / Patricia</strong></td><td>$O(L)$（与 $n$ 无关）</td><td>$O(L)$</td><td>$L$</td><td>形状与插入顺序无关；Patricia 压缩单枝为 $n-1$ 内结点，到叶须比对完整码</td></tr>
<tr><td><strong>线段树</strong></td><td>区间查询 $O(\\log n)$</td><td>单点/区间 $O(\\log n)$</td><td>$\\lceil\\log_2 n\\rceil+1$</td><td>$4n$ 空间；支持求和、最值、懒标记区间修改</td></tr>
<tr><td><strong>树状数组 (BIT)</strong></td><td>前缀和 $O(\\log n)$</td><td>单点增 $O(\\log n)$</td><td>$\\lfloor\\log_2 n\\rfloor+1$</td><td><code>lowbit(x)=x&amp;-x</code>；改 <code>+lowbit</code>、查 <code>-lowbit</code>；空间 $n+1$、常数极小</td></tr>
</tbody></table></div>`
  },
  {
    id: "mc-formulas",
    category: "公式速记",
    title: "期末笔试必背核心公式全集（第 8–12 章）",
    desc: "所有手算大题与填空题的精确公式与分母避坑指南",
    html: `<div class="formula-grid">
<div class="f-box">
  <h4>第 8 章 · 内排序与下界</h4>
  <ul>
    <li>比较排序最坏比较下界：$\\lceil \\log_2(n!) \\rceil = \\Omega(n\\log n)$（$n=5 \\Rightarrow 7$）</li>
    <li>冒泡/选择最坏比较：$n(n-1)/2$；插入最好：$n-1$</li>
    <li>基数排序：$d$ 位、基数 $r$，时间 $O(d(n+r))$</li>
  </ul>
</div>
<div class="f-box">
  <h4>第 9 章 · 外排序</h4>
  <ul>
    <li>置换选择顺串长：最短 $M$，平均 $2M$，最多 $\\lceil n/M \\rceil$ 段</li>
    <li>$m$ 顺串 $k$ 路归并趟数：$\\lceil \\log_k m \\rceil$；缓冲限制 $k \\le B-1$，文件限制 $k \\le F-1$</li>
    <li>补虚顺串数：$u = (k-1 - (m-1)\\bmod(k-1))\\bmod(k-1)$</li>
    <li>最佳归并树总块 I/O：$2 \\times \\text{WPL}$（读一遍 + 写一遍）</li>
  </ul>
</div>
<div class="f-box">
  <h4>第 10 章 · 检索与散列（$\\alpha = n/M$）</h4>
  <ul>
    <li>顺序：成功 $(n+1)/2$，失败（带哨兵）$n+1$</li>
    <li>二分：成功分母 $n$，失败分母 <strong>$n+1$</strong>；最大比较 $\\lceil\\log_2(n+1)\\rceil$</li>
    <li>分块：$\\text{ASL} \\approx (b+s)/2 + 1$，最优块长 $s \\approx \\sqrt{n}$</li>
    <li>拉链法：成功 $\\approx 1+\\alpha/2$，失败 $\\approx \\alpha$</li>
    <li>线性探测：成功 $\\approx \\frac{1}{2}(1+\\frac{1}{1-\\alpha})$，失败 $\\approx \\frac{1}{2}(1+\\frac{1}{(1-\\alpha)^2})$</li>
    <li>双散列：成功 $\\approx -\\frac{1}{\\alpha}\\ln(1-\\alpha)$，失败 $\\approx \\frac{1}{1-\\alpha}$</li>
  </ul>
</div>
<div class="f-box">
  <h4>第 11–12 章 · B/B+ 树、矩阵与 AVL</h4>
  <ul>
    <li>B 树容量：$N_{\\max}(h)=m^h-1$，$N_{\\min}(h)=2\\lceil m/2\\rceil^{h-1}-1$</li>
    <li>B+ 树容量：$N_{\\max}(h)=m^{h-1}L$，$N_{\\min}(h)=2\\lceil m/2\\rceil^{h-2}\\lceil L/2\\rceil$</li>
    <li>二维行优先：$\\text{base}+(i\\cdot n+j)d$；列优先：$\\text{base}+(j\\cdot m+i)d$</li>
    <li>对称矩阵下三角（0-indexed）：$k = i(i+1)/2 + j\\;(i\\ge j)$，共 $n(n+1)/2$</li>
    <li>三角矩阵：$n(n+1)/2 + 1$；三对角矩阵：$3n-2$</li>
    <li>AVL 最少结点：$N(0)=0, N(1)=1, N(h)=1+N(h-1)+N(h-2)$（$1,2,4,7,12,20,33$）</li>
  </ul>
</div>
</div>`
  },
  {
    id: "mc-templates-str",
    category: "机考代码模板",
    title: "机考黄金代码模板 1：C++14 快速 I/O 与字符串（KMP / Z 函数）",
    desc: "C++14 考场标准模板（g++ -std=c++14 零警告编译验证）",
    html: `<pre class="code-block" data-lang="cpp"><code class="language-cpp">#include &lt;algorithm&gt;
#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;vector&gt;
using namespace std;

// 0. 考场快速 I/O 开头：ios::sync_with_stdio(false); cin.tie(nullptr);

// 1. KMP 前缀函数 nxt[i] = s[0..i] 最长真 border 长度
vector&lt;int&gt; kmp_next(const string&amp; s) {
    int n = (int)s.size();
    vector&lt;int&gt; nxt(n, 0);
    for (int i = 1, k = 0; i &lt; n; ++i) {
        while (k &gt; 0 &amp;&amp; s[i] != s[k]) k = nxt[k - 1];
        if (s[i] == s[k]) ++k;
        nxt[i] = k;
    }
    return nxt;
}
// 最小周期 p = n - nxt[n - 1]; 整除循环判定: nxt[n - 1] &gt; 0 &amp;&amp; n % p == 0

// 2. Z 函数（扩展 KMP）：z[i] = lcp(s, s[i..])
vector&lt;int&gt; z_function(const string&amp; s) {
    int n = (int)s.size();
    vector&lt;int&gt; z(n, 0);
    z[0] = n;
    for (int i = 1, l = 0, r = 0; i &lt; n; ++i) {
        if (i &lt; r) z[i] = min(r - i, z[i - l]);
        while (i + z[i] &lt; n &amp;&amp; s[z[i]] == s[i + z[i]]) ++z[i];
        if (i + z[i] &gt; r) { l = i; r = i + z[i]; }
    }
    return z;
}</code></pre>`
  },
  {
    id: "mc-templates-ds",
    category: "机考代码模板",
    title: "机考黄金代码模板 2：C++14 树状数组 / 对顶堆 / 归并逆序对",
    desc: "高频排序与计数核心结构（覆盖 05472 / 21509 / 31808 / hw12）",
    html: `<pre class="code-block" data-lang="cpp"><code class="language-cpp">#include &lt;functional&gt;
#include &lt;queue&gt;
#include &lt;vector&gt;
using namespace std;

// 1. 树状数组 (Fenwick Tree, 1-indexed)
struct BIT {
    int n;
    vector&lt;long long&gt; t;
    explicit BIT(int n_) : n(n_), t(n_ + 1, 0) {}
    void add(int i, long long delta = 1) {
        for (; i &lt;= n; i += i &amp; -i) t[i] += delta;
    }
    long long query(int i) const {
        long long s = 0;
        for (; i &gt; 0; i -= i &amp; -i) s += t[i];
        return s;
    }
};

// 2. 对顶堆动态维护中位数 (low 大根堆, high 小根堆)
struct DualHeapMedian {
    priority_queue&lt;int&gt; low;
    priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt; high;
    void push(int x) {
        if (low.empty() || x &lt;= low.top()) low.push(x);
        else high.push(x);
        if (low.size() &gt; high.size() + 1) {
            high.push(low.top()); low.pop();
        } else if (high.size() &gt; low.size()) {
            low.push(high.top()); high.pop();
        }
    }
    int median() const { return low.top(); }
};</code></pre>`
  },
  {
    id: "mc-templates-graph",
    category: "机考代码模板",
    title: "机考黄金代码模板 3：C++14 并查集 / 堆优化 Dijkstra / 0-1 BFS",
    desc: "图论 6 大必背模板（严格 C++14 语法，覆盖 30363 / 01182 / 05443 / 21515 / 27351 / 31811）",
    html: `<pre class="code-block" data-lang="cpp"><code class="language-cpp">#include &lt;deque&gt;
#include &lt;functional&gt;
#include &lt;numeric&gt;
#include &lt;queue&gt;
#include &lt;utility&gt;
#include &lt;vector&gt;
using namespace std;

// 1. 并查集（路径压缩 + 按大小合并，增量维护连通点对数）
struct DSU {
    vector&lt;int&gt; fa, sz;
    long long pairs;
    explicit DSU(int n) : fa(n + 1), sz(n + 1, 1), pairs(0) {
        iota(fa.begin(), fa.end(), 0);
    }
    int find(int x) {
        while (fa[x] != x) { fa[x] = fa[fa[x]]; x = fa[x]; }
        return x;
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        pairs += 1LL * sz[a] * sz[b];
        if (sz[a] &lt; sz[b]) swap(a, b);
        fa[b] = a; sz[a] += sz[b];
        return true;
    }
};

// 2. 堆优化 Dijkstra（非负权单源最短路）
vector&lt;long long&gt; dijkstra(int n, const vector&lt;vector&lt;pair&lt;int, int&gt;&gt;&gt;&amp; adj, int s) {
    const long long INF = (1LL &lt;&lt; 60);
    vector&lt;long long&gt; dist(n + 1, INF);
    typedef pair&lt;long long, int&gt; P;
    priority_queue&lt;P, vector&lt;P&gt;, greater&lt;P&gt;&gt; pq;
    dist[s] = 0; pq.push(make_pair(0LL, s));
    while (!pq.empty()) {
        long long d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        if (d &gt; dist[u]) continue;
        for (const pair&lt;int, int&gt;&amp; e : adj[u]) {
            if (d + e.second &lt; dist[e.first]) {
                dist[e.first] = d + e.second;
                pq.push(make_pair(dist[e.first], e.first));
            }
        }
    }
    return dist;
}

// 3. 0-1 BFS（边权仅 0 或 1，O(V + E)）
vector&lt;int&gt; zero_one_bfs(int n, const vector&lt;vector&lt;pair&lt;int, int&gt;&gt;&gt;&amp; adj, int s) {
    const int INF = 1e9;
    vector&lt;int&gt; dist(n + 1, INF);
    deque&lt;int&gt; dq;
    dist[s] = 0; dq.push_back(s);
    while (!dq.empty()) {
        int u = dq.front(); dq.pop_front();
        for (const pair&lt;int, int&gt;&amp; e : adj[u]) {
            if (dist[u] + e.second &lt; dist[e.first]) {
                dist[e.first] = dist[u] + e.second;
                if (e.second == 0) dq.push_front(e.first);
                else               dq.push_back(e.first);
            }
        }
    }
    return dist;
}</code></pre>`
  }
];
