/* ==========================================================================
   data/ch05_09.js — Ch05 初等数论 · Ch06 群与群作用 · Ch07 环 · Ch08 域 · Ch09 组合
   ========================================================================== */
window.CONTENT = window.CONTENT || [];

window.CONTENT.push(
  {
    id: "ch5",
    num: "05",
    group: "midterm",
    hwTag: "HW03 Q1–2",
    title: "初等数论",
    subtitle: "gcd 与 Bézout · 同余与 CRT · Euler/Fermat/Wilson · 二次剩余与互反律 · RSA",
    intro: String.raw`初等数论为后面的群、环、域提供最具体的例子（$\mathbb{Z}_n$ 与 $\mathbb{Z}_n^\times$），也在 Ch13（Legendre 符号与 Weil 界）再次回归。核心工具：Euclid/Bézout、CRT、Euler/Wilson 定理与二次互反律。`,
    guide: {
      why: String.raw`整数上的“带余除法”催生了最大公约数、同余类环 $\mathbb{Z}_n$ 和现代密码学（RSA），也是理解抽象代数最直观的脚手架。`,
      links: String.raw`模 $n$ 单位群 $\mathbb{Z}_n^\times$ 是第 6 章群论的核心例子；CRT 将在第 7 章推广为一般交换环的理想版本；Legendre 符号将在 Ch13 HW12 Q3 与 Weil 界结合考查！`,
      order: String.raw`先用「互动实验室 ⑥ 数论/CRT」亲手算几组 gcd、CRT 和 $\mathbb{Z}_n^\times$ → 记牢二次互反律符号 → 掌握指数型 $\gcd(a^m-1,a^n-1)$ 证明。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=27" },
      { label: "HW03 原题", href: "assets/hw/HW03/HW03.pdf" },
      { label: "期中讲义 Ch05", href: "assets/review/chapters/05-number-theory.tex" }
    ],
    knowledge: [
      {
        id: "k5-01",
        title: "整除、Bézout 定理与线性同余方程",
        tags: ["gcd", "Bézout", "同余", "消去律"],
        body: String.raw`<p><strong>Bézout 等式</strong>：对不全为零的整数 $a,b$，存在整数 $u,v$ 使 $ua + vb = \gcd(a,b)$，且 $\gcd(a,b)$ 是集合 $\{xa+yb > 0\}$ 中的最小正整数。</p>
<ul>
  <li><strong>模逆存在性</strong>：$a^{-1} \bmod m$ 存在 $\iff \gcd(a,m) = 1$（由扩展 Euclid 求得）。</li>
  <li><strong>线性同余方程</strong>：$ax \equiv b \pmod m$ 有解 $\iff d = \gcd(a,m) \mid b$；有解时先两边同除 $d$ 解 $a'x \equiv b' \pmod{m/d}$ 得唯一解 $x_0$，在模 $m$ 下共有 $d$ 个解 $x_0 + k(m/d)$。</li>
  <li><strong>同余消去律</strong>：$ca \equiv cb \pmod m \iff a \equiv b \pmod{m/\gcd(c,m)}$。</li>
</ul>`,
        tip: String.raw`模合数存在零因子（如模 6 中 $2 \cdot 3 \equiv 0$），<strong>绝对不能直接消去公因子或说“$d$ 次方程至多 $d$ 个根”</strong>（例如 $x^2 \equiv 1 \pmod 8$ 有 $1,3,5,7$ 共 4 个根！）。`
      },
      {
        id: "k5-02",
        title: "中国剩余定理（CRT）、Euler、Fermat 与 Wilson 定理",
        tags: ["CRT", "Euler定理", "Fermat小定理", "Wilson定理"],
        body: String.raw`<p><strong>CRT</strong>：若 $m_1, \dots, m_k$ 两两互素，$M = \prod m_i$，$M_i = M/m_i$，取 $u_i M_i \equiv 1 \pmod{m_i}$，则同余方程组 $x \equiv a_i \pmod{m_i}$ 在模 $M$ 下有唯一解：
$$x \equiv \sum_{i=1}^k a_i u_i M_i \pmod M, \quad \mathbb{Z}_M \cong \prod_{i=1}^k \mathbb{Z}_{m_i}, \quad \mathbb{Z}_M^\times \cong \prod_{i=1}^k \mathbb{Z}_{m_i}^\times.$$
</p>
<ul>
  <li><strong>Euler 函数</strong>：$\varphi(n) = |\mathbb{Z}_n^\times| = n \prod_{p \mid n}(1 - 1/p)$，且满足必背恒等式 $\sum_{d \mid n} \varphi(d) = n$。</li>
  <li><strong>Euler 定理</strong>：$\gcd(a,n)=1 \implies a^{\varphi(n)} \equiv 1 \pmod n$；特别对素数 $p$ 得 <strong>Fermat 小定理</strong> $a^p \equiv a \pmod p$。</li>
  <li><strong>Wilson 定理</strong>：$p$ 为素数 $\iff (p-1)! \equiv -1 \pmod p$（把非 $\pm 1$ 的元素与其模逆两两配对消为 1）。</li>
</ul>`,
        tip: String.raw`RSA 正确性（$N=pq, ed \equiv 1 \pmod{\varphi(N)}$）：当 $\gcd(m,N)=1$ 用 Euler 定理；当 $p \mid m$ 但 $q \nmid m$ 时不能直接套 Euler，应<strong>分别证模 $p$ 和模 $q$ 均同余于 $m$，再用 CRT 合并</strong>！`
      },
      {
        id: "k5-03",
        title: "二次剩余、Legendre 符号与二次互反律",
        tags: ["二次剩余", "Legendre符号", "二次互反律"],
        body: String.raw`<p>设 $p$ 为奇素数，若 $x^2 \equiv a \pmod p$ 有解（$p \nmid a$），称 $a$ 为模 $p$ 的<strong>二次剩余</strong>。在 $\mathbb{Z}_p^\times$ 中恰好一半是二次剩余，一半是二次非剩余。</p>
<p><strong>Euler 判别法（Legendre 符号）</strong>：
$$\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod p \in \{+1, -1, 0\},$$
它是 $\mathbb{Z}_p^\times \to \{\pm 1\}$ 的完全积性同态：$\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$。</p>
<p><strong>二次互反律（Gauss）及两补充律</strong>（$p \neq q$ 为奇素数）：</p>
$$\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}, \qquad \left(\frac{-1}{p}\right) = (-1)^{\frac{p-1}{2}}, \qquad \left(\frac{2}{p}\right) = (-1)^{\frac{p^2-1}{8}}.$$
<div class="example-box">25 期中 Q16：判断 $x^2+1$ 在 $\mathbb{F}_{11}[x]$ 上是否不可约 $\iff$ 判断 $-1$ 是否为模 11 的二次剩余。因为 $11 \equiv 3 \pmod 4$，$\left(\frac{-1}{11}\right) = (-1)^5 = -1$，无根即不可约！</div>`,
        tip: String.raw`注意互反律左侧是<strong>两个不同符号的乘积</strong> $(p/q)(q/p)$；只有在 $p \equiv q \equiv 3 \pmod 4$ 时二者才变号，只要有一个 $\equiv 1 \pmod 4$ 就直接相等！`
      }
    ],
    questions: [
      {
        id: "q5-01",
        title: "指数型最大公约数：$\\gcd(2^m-1, 2^n-1) = 2^{\\gcd(m,n)}-1$",
        kind: "作业",
        source: "HW03 Q1",
        star: true,
        tags: ["gcd", "Euclid算法", "整除"],
        statement: String.raw`(1) 求 $\gcd(10^6 - 1, 10^{15} - 1)$。<br>(2) 对任意正整数 $m, n \ge 1$，证明 $\gcd(2^m - 1, 2^n - 1) = 2^{\gcd(m,n)} - 1$。`,
        idea: String.raw`把大数 $2^m-1$ 和 $2^n-1$ 的辗转相除直接翻译成指数 $m, n$ 的辗转相除！写 $m = qn + r$，把 $2^{qn+r}-1$ 对 $2^n-1$ 取模。`,
        answer: String.raw`<p><strong>(2) 证明</strong>：不妨设 $m \ge n \ge 1$，做带余除法 $m = qn + r\ (0 \le r < n)$。注意到 $2^n \equiv 1 \pmod{2^n - 1}$，因此
$$2^m - 1 = 2^{qn+r} - 1 = (2^n)^q \cdot 2^r - 1 \equiv 1^q \cdot 2^r - 1 = 2^r - 1 \pmod{2^n - 1}.$$
由 Euclid 性质 $\gcd(A, B) = \gcd(A \bmod B, B)$，立刻得到
$$\gcd(2^m - 1, 2^n - 1) = \gcd(2^r - 1, 2^n - 1).$$
反复沿 $(m, n)$ 的 Euclid 辗转相除推进，直至余数归零，最后一步化为 $\gcd(2^{\gcd(m,n)} - 1, 2^0 - 1) = 2^{\gcd(m,n)} - 1$。$\blacksquare$</p>
<p><strong>(1) 应用</strong>：同理对底数 $10$ 成立，$\gcd(10^6 - 1, 10^{15} - 1) = 10^{\gcd(6,15)} - 1 = 10^3 - 1 = 999$。</p>`,
        note: String.raw`记牢这个通用恒等式：对任意整数 $a \ge 2$，均有 $\gcd(a^m-1, a^n-1) = a^{\gcd(m,n)}-1$。`
      }
    ],
    cheats: [
      {
        title: "第 5 章 初等数论高频工具箱",
        html: String.raw`<ul>
  <li>$\gcd(a^m-1, a^n-1) = a^{\gcd(m,n)}-1$；升幂引理：$x \equiv y \pmod{p^k} \implies x^p \equiv y^p \pmod{p^{k+1}}\ (k \ge 1)$。</li>
  <li>$-1$ 是模 $p$ 二次剩余 $\iff p \equiv 1 \pmod 4$；$2$ 是模 $p$ 二次剩余 $\iff p \equiv \pm 1 \pmod 8$。</li>
  <li>有理逼近（HW03 Q2）：若 $a/b \neq p/q$，则 $|a/b - p/q| = |aq - bp|/(bq) \ge 1/(bq)$，故对有理数 $x$，Liouville 指数 $\mu(x) = 1$。</li>
</ul>`
      }
    ]
  },

  {
    id: "ch6",
    num: "06",
    group: "midterm",
    hwTag: "HW03 Q3–5 · HW04 Q1–6 · 25期中 Q5,7,9,15",
    title: "群、群同态、群作用与 Sylow 定理",
    subtitle: "子群与 Lagrange · 正规子群与商群 · 同构定理 · 轨道稳定子 · 类方程 · Sylow 三定理",
    intro: String.raw`群是描述“对称性”的抽象代数结构。本章包含三大板块：① 基础结构（子群、元素阶、Lagrange、循环群、置换群 $S_n/A_n$、二面体群 $D_n$）；② 商群与同态（四个同构定理、换位子群、有限生成阿贝尔群）；③ 群作用（轨道–稳定子、共轭类与类方程、$p$-群与 Sylow 三定理）。`,
    guide: {
      why: String.raw`把“数的加法/乘法”“正方体旋转”“置换洗牌”抽离出共同骨架——结合律、单位元、逆元——就能用同一套定理同时解决数论、几何对称和组合计数问题。`,
      links: String.raw`轨道–稳定子定理直接导出第 9 章的 Burnside 引理与 Pólya 计数；商群与第一同构定理直接平行推广到第 7 章商环；有限阿贝尔群结构与特征标在 Ch13 有限群 DFT 中再现。`,
      order: String.raw`牢记最小非交换群 $S_3$ 和最大陷阱 $A_4$（无 6 阶子群）→ 熟练“找同态 $\phi$、算 $\ker\phi$、用第一同构定理”→ 掌握轨道–稳定子、类方程与 Sylow 判正规/分类 $pq$ 阶群。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=32" },
      { label: "第6章详编讲义", href: "assets/reference/chapter6_group_detailed_notes.pdf" },
      { label: "HW04 原题", href: "assets/hw/HW04/HW04.pdf" },
      { label: "期中讲义 Ch06–07", href: "assets/review/chapters/06-groups.tex" }
    ],
    knowledge: [
      {
        id: "k6-01",
        title: "子群判别、Lagrange 定理与循环群",
        tags: ["子群", "Lagrange", "循环群", "元素阶"],
        body: String.raw`<ul>
  <li><strong>一步子群判别法</strong>：非空子集 $H \subseteq G$ 是子群 $\iff \forall a,b \in H,\ ab^{-1} \in H$。</li>
  <li><strong>Lagrange 定理</strong>：有限群 $G$ 中，任意子群 $H \le G$ 满足 $|G| = [G:H]|H|$；推论：$\ord(g) \mid |G|$，且素数阶群必为循环群。</li>
  <li><strong>循环群黄金性质</strong>：循环群的子群和商群皆循环；$n$ 阶循环群 $\mathbb{Z}_n$ 对每个因子 $d \mid n$ <strong>恰有唯一一个 $d$ 阶子群</strong>，且恰有 $\varphi(d)$ 个 $d$ 阶元。</li>
  <li><strong>直积与阶</strong>：$\ord((a,b)) = \lcm(\ord a, \ord b)$；$\mathbb{Z}_m \times \mathbb{Z}_n$ 循环 $\iff \gcd(m,n) = 1$。</li>
</ul>
<div class="example-box"><strong>三大经典反例</strong>：① Lagrange 逆命题不成立：$A_4$ 阶 12 但<strong>没有 6 阶子群</strong>；② 最小非交换群是 6 阶的 $S_3 \cong D_3$（1,2,3,4,5 阶群全交换）；③ 无限群的自单同态（$\mathbb{Z} \to \mathbb{Z}, n \mapsto 2n$）与自满同态（$\bigoplus_{i\ge 1}\mathbb{Z}_2$ 左移）<strong>不必是自同构</strong>（HW04 Q1）。</div>`,
        tip: String.raw`记号约定警告：本课程中正 $n$ 边形二面体群 $D_n = \langle r,s \mid r^n=s^2=e, srs=r^{-1} \rangle$ 的<strong>阶为 $2n$</strong>（不是 $n$）。`
      },
      {
        id: "k6-02",
        title: "正规子群、商群与四大同构定理",
        tags: ["正规子群", "商群", "同构定理", "换位子群"],
        body: String.raw`<p>子群 $N \trianglelefteq G$（正规）$\iff \forall g \in G,\ gNg^{-1} = N \iff$ 左右陪集相等 $gN = Ng$。<strong>只有正规子群才能良定义商群乘法 $(gN)(hN) = ghN$</strong>。指数为 2 的子群必正规！</p>
<ul>
  <li><strong>第一同构定理</strong>：同态 $\phi: G \to H$ 必有 $\ker\phi \trianglelefteq G$，且 $G/\ker\phi \cong \im\phi$。</li>
  <li><strong>第二 / 第三 / 第四同构定理</strong>：$H/(H \cap N) \cong HN/N$；$(G/N)/(K/N) \cong G/K$；$G/N$ 的子群与 $G$ 中包含 $N$ 的子群一一对应并保正规性。</li>
  <li><strong>换位子群（HW03 Q5）</strong>：$G' = \langle aba^{-1}b^{-1} : a,b \in G \rangle \trianglelefteq G$，且 $G/N$ 交换 $\iff G' \le N$（$G/G'$ 是最大的交换商群）。可解链例：$S_4 \triangleright A_4 \triangleright V_4 \triangleright \{e\}$。</li>
  <li><strong>有限生成阿贝尔群基本定理</strong>：$G \cong \mathbb{Z}^r \oplus \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k}\ (1 < d_1 \mid \cdots \mid d_k)$，有限时也可唯一分解为素数幂循环群的直积。</li>
</ul>`,
        tip: String.raw`实用引理（HW04 Q5）：若 $N \trianglelefteq G$ 且 $[G:N] = m$，则凡满足 $\gcd(\ord(g), m) = 1$ 的元素 $g$ 必落入 $N$（因为在商群 $G/N$ 中 $\overline{g}$ 的阶同时整除 $\ord(g)$ 和 $m$，故为 1）。由此立得若 $\gcd(|N|, [G:N]) = 1$，则 $N$ 是 $G$ 唯一的 $|N|$ 阶子群！`
      },
      {
        id: "k6-03",
        title: "群作用、轨道–稳定子定理与类方程",
        tags: ["群作用", "轨道稳定子", "类方程", "p-群"],
        body: String.raw`<p>群 $G$ 作用在集合 $X$ 上等价于群同态 $\rho: G \to S_X$；称作用<strong>忠实</strong>当 $\ker\rho = \{e\}$。对 $x \in X$，定义轨道 $Gx = \{gx : g \in G\}$ 与稳定子 $G_x = \{g \in G : gx = x\} \le G$。</p>
<p><strong>轨道–稳定子定理</strong>：映射 $gG_x \mapsto gx$ 是双射，从而
$$|Gx| = [G : G_x] = \frac{|G|}{|G_x|}.$$
</p>
<p><strong>共轭作用与类方程</strong>：令 $G$ 通过 $g \cdot x = gxg^{-1}$ 作用在自身上，轨道为共轭类 $\mathrm{Cl}(x)$，稳定子为中心化子 $C_G(x)$，单点轨道构成中心 $Z(G)$，故得<strong>类方程</strong>：
$$|G| = |Z(G)| + \sum_{\text{非中心类代表 } x} [G : C_G(x)].$$
</p>
<div class="proof-box"><strong>类方程的杀手级推论</strong>：
<br>① <strong>非平凡有限 $p$-群中心非平凡</strong>（$p \mid |Z(G)|$）：每个非中心类大小 $[G:C_G(x)]$ 都是 $p$ 的正幂，模 $p$ 为 0，故 $p \mid |Z(G)|$。
<br>② <strong>$p^2$ 阶群必交换</strong>（仅有 $\mathbb{Z}_{p^2}$ 和 $\mathbb{Z}_p^2$）：若 $G/Z(G)$ 循环则 $G$ 必交换！对 $p^2$ 阶群，$|Z(G)| \in \{p, p^2\}$，无论哪种 $G/Z(G)$ 都是循环群，故 $G$ 交换！</div>`,
        tip: String.raw`置换群 $S_n$ 中两置换共轭 $\iff$ 具有相同轮换型 $1^{a_1}2^{a_2}\cdots$，中心化子大小为 $\prod_i i^{a_i}a_i!$。但注意：在 $A_4$ 中 $(123)$ 和 $(132)$ 同为 3-轮换却<strong>不共轭</strong>（$A_4$ 类方程 $12 = 1 + 3 + 4 + 4$）！`
      },
      {
        id: "k6-04",
        title: "Sylow 三定理与 $pq$ 阶群分类",
        tags: ["Sylow定理", "pq阶群", "半直积", "高频大题"],
        body: String.raw`<p>设有限群 $|G| = p^a m$（$p$ 为素数且 $p \nmid m$），阶为 $p^a$ 的子群称为 <strong>Sylow $p$-子群</strong>，记其个数为 $n_p$：</p>
<ol>
  <li><strong>存在性</strong>：至少存在一个 Sylow $p$-子群（推论 Cauchy 定理：$p \mid |G| \implies$ 存在 $p$ 阶元）。</li>
  <li><strong>共轭性</strong>：任意 $p$-子群包含于某个 Sylow $p$-子群；任意两个 Sylow $p$-子群在 $G$ 中共轭。</li>
  <li><strong>计数约束</strong>：$n_p = [G : N_G(P)] \mid m$ 且 $n_p \equiv 1 \pmod p$。</li>
</ol>
<div class="intuition"><strong>最常用推论</strong>：$n_p = 1 \iff$ 该 Sylow $p$-子群 $P$ 是<strong>正规子群</strong>（因为所有共轭 $gPg^{-1}$ 仍是 Sylow $p$-子群，唯一就必然 $gPg^{-1}=P$）。</div>`,
        tip: String.raw`<strong>小阶群分类秒杀技（$pq$ 阶，$p > q$ 素数）</strong>：由 Sylow III，$n_p \mid q$ 且 $n_p \equiv 1 \pmod p$；因 $p > q$，必有 $n_p = 1$，故 $P \cong \mathbb{Z}_p$ 正规！再看 $n_q \mid p$ 且 $n_q \equiv 1 \pmod q$：若 $q \nmid (p-1)$，则 $n_q = 1$ 进而 $G \cong \mathbb{Z}_p \times \mathbb{Z}_q \cong \mathbb{Z}_{pq}$ 唯一循环；若 $q \mid (p-1)$，恰有一类循环群和唯一一类非交换半直积 $\mathbb{Z}_p \rtimes \mathbb{Z}_q$（HW04 Q6 & 25 期中 Q15）！`
      }
    ],
    questions: [
      {
        id: "q6-01",
        title: "有限阿贝尔群全体元素乘积与 Wilson 定理",
        kind: "作业",
        source: "HW03 Q4",
        star: true,
        tags: ["阿贝尔群", "2阶元", "Wilson定理"],
        statement: String.raw`设 $G$ 是有限阿贝尔群，令 $P = \prod_{g \in G} g$。证明：<br>(1) $P^2 = e$；<br>(2) 若 $G$ 没有 2 阶元或有超过一个 2 阶元，则 $P = e$；<br>(3) 若 $y$ 是 $G$ 唯一的 2 阶元，则 $P = y$；<br>(4) 推导出 Wilson 定理：$(p-1)! \equiv -1 \pmod p$。`,
        idea: String.raw`把满足 $g \neq g^{-1}$ 的元素两两配对相乘变成 $e$！剩下的全在 $T = \{g \in G : g^2 = e\}$ 中——而 $T$ 天然是 $\mathbb{F}_2$ 上的向量空间！`,
        answer: String.raw`<p>因为 $G$ 交换，可将所有满足 $g \neq g^{-1}$ 的元素成对相乘得 $g \cdot g^{-1} = e$，故 $P = \prod_{g \in T} g$，其中 $T = \{g \in G : g^2 = e\}$。</p>
<p>因为 $G$ 交换，$T$ 是子群（$a^2=b^2=e \implies (ab^{-1})^2=e$），且每个非单位元阶为 2，故 $T$ 可视为 $\mathbb{F}_2$ 上的有限维向量空间，设 $\dim_{\mathbb{F}_2} T = r$，则 $|T| = 2^r$。</p>
<ul>
  <li><strong>(1)</strong> $P \in T \implies P^2 = e$。</li>
  <li><strong>(2)</strong> 若无 2 阶元则 $r=0, T=\{e\}, P=e$；若多于一个 2 阶元则 $r \ge 2$，取 $T$ 的一组基 $e_1, \dots, e_r$，在所有 $2^r$ 个线性组合之和中，每个基向量 $e_i$ 恰好出现 $2^{r-1}$（偶数）次，故和为零向量，即 $P = e$。</li>
  <li><strong>(3)</strong> 若恰有一个 2 阶元 $y$，则 $T = \{e, y\}$，故 $P = e \cdot y = y$。</li>
  <li><strong>(4)</strong> 取 $G = \mathbb{Z}_p^\times$。对奇素数 $p$，方程 $x^2 \equiv 1 \pmod p$ 恰有解 $\pm 1$，故 $-1$ 是唯一 2 阶元，得 $(p-1)! \equiv -1 \pmod p$；$p=2$ 时 $1! = 1 \equiv -1 \pmod 2$ 亦成立。$\blacksquare$</li>
</ul>`,
        note: String.raw`注意：$\{g : \ord(g)=2\}$ 不含单位元 $e$，本身不是子群；必须加上 $e$ 写成 $T = \{g : g^2 = e\}$ 才是子群！`
      },
      {
        id: "q6-02",
        title: "安全素数乘积的单位群同构：$\\mathbb{Z}_{n^2}^\\times \\cong \\mathbb{Z}_n^\\times \\times \\mathbb{Z}_n$",
        kind: "作业",
        source: "HW04 Q3",
        star: true,
        tags: ["单位群", "直积", "同构", "Paillier密码"],
        statement: String.raw`设 $p=2p'+1, q=2q'+1$ 为两个安全素数（$p,p',q,q'$ 两两不同且 $>2$），记 $n=pq$。证明 $\mathbb{Z}_{n^2}^\times \cong \mathbb{Z}_n^\times \times \mathbb{Z}_n$。提示：考虑 $\pi(a,t) = a^n (1+n)^t \bmod n^2$。`,
        idea: String.raw`利用自然模约化满同态 $\rho: \mathbb{Z}_{n^2}^\times \twoheadrightarrow \mathbb{Z}_n^\times$，其核正好是 $K = \{1+tn\} \cong \mathbb{Z}_n$；再验证 $\pi_1(a) = a^n \bmod n^2$ 良定义且与 $\rho$ 复合是自同构（用到 $\gcd(n, \varphi(n)) = 1$）！`,
        answer: String.raw`<p><strong>1. 验证良定义与同态</strong>：若 $a' = a + kn$，由二项式展开 $(a+kn)^n \equiv a^n + n \cdot a^{n-1}kn \equiv a^n \pmod{n^2}$，故 $\pi_1([a]_n) = [a^n]_{n^2}$ 良定义；对 $t \in \mathbb{Z}_n$，$(1+n)^t \equiv 1 + tn \pmod{n^2}$ 且 $(1+tn)(1+un) \equiv 1+(t+u)n \pmod{n^2}$，故 $\pi_2(t) = [(1+n)^t]_{n^2}$ 是单同态，像为 $K = \{1+tn \bmod n^2\}$。因群交换，$\pi(a,t) = \pi_1(a)\pi_2(t)$ 是同态。</p>
<p><strong>2. 证单射（进而双射）</strong>：两侧阶相等，均为 $|\mathbb{Z}_{n^2}^\times| = n\varphi(n) = |\mathbb{Z}_n^\times \times \mathbb{Z}_n|$，故只需证 $\ker\pi$ 平凡。设 $a^n (1+tn) \equiv 1 \pmod{n^2}$：
<br>• 先模 $n$ 得 $a^n \equiv 1 \pmod n$。因为 $\varphi(n) = (p-1)(q-1) = 4p'q'$，题设 $p,q \notin \{2,p',q'\}$ 保证 $\gcd(n, \varphi(n)) = 1$！于是存在 $u$ 使 $nu \equiv 1 \pmod{\varphi(n)}$，从而 $a \equiv a^{nu} \equiv (a^n)^u \equiv 1 \pmod n$，即 $[a]_n = [1]_n$。
<br>• 代回模 $n^2$：$a = 1 + kn \implies a^n \equiv 1 \pmod{n^2}$，故 $1 + tn \equiv 1 \pmod{n^2} \implies t \equiv 0 \pmod n$。</p>
<p>因此 $\ker\pi = \{([1]_n, [0]_n)\}$，$\pi$ 为群同构！$\blacksquare$</p>`,
        note: String.raw`这正是同态加密经典方案 Paillier Cryptosystem 的代数核心！千万不要错误地假设 $\mathbb{Z}_n^\times$ 是循环群（合数 $n=pq$ 时它不循环）。`
      },
      {
        id: "q6-03",
        title: "正方体旋转群 $\\cong S_4$ 与类方程几何解释",
        kind: "作业",
        source: "HW04 Q4",
        tags: ["正方体", "S4", "共轭类", "类方程"],
        statement: String.raw`证明正方体的保持定向旋转群 $R \cong S_4$，写出 $S_4$ 的类方程并给出每个共轭类的几何旋转意义。`,
        idea: String.raw`找一个只有 4 个对象的几何集合让 $R$ 忠实作用——<strong>正方体的 4 条体对角线</strong>！`,
        answer: String.raw`<p><strong>同构证明</strong>：正方体有 4 条体对角线，每个旋转诱导出这 4 条体对角线的一个置换，给出群同态 $\Phi: R \to S_4$。由轨道–稳定子定理：固定一个面（有 6 个面）的旋转有 4 个（绕面中心转 $0^\circ,90^\circ,180^\circ,270^\circ$），故 $|R| = 6 \times 4 = 24 = |S_4|$。容易检验绕 $x, y$ 轴顺时针转 $90^\circ$ 对应两个不同的 4-轮换（如 $(1234)$ 和 $(1423)$），二者生成整个 $S_4$（或验证仅恒等旋转固定全部 4 条体对角线，即 $\ker\Phi = \{e\}$），故 $R \cong S_4$。</p>
<p><strong>$S_4$ 类方程：$24 = 1 + 6 + 3 + 8 + 6$</strong>：</p>
<ul>
  <li><strong>$1$ 个（型 $1^4$）</strong>：恒等旋转 $e$。</li>
  <li><strong>$6$ 个（型 $4$，4-轮换）</strong>：绕 3 条对面中心轴旋转 $\pm 90^\circ$。</li>
  <li><strong>$3$ 个（型 $2^2$）</strong>：绕 3 条对面中心轴旋转 $180^\circ$。</li>
  <li><strong>$8$ 个（型 $3\,1$，3-轮换）</strong>：绕 4 条体对角线旋转 $\pm 120^\circ$。</li>
  <li><strong>$6$ 个（型 $2\,1^2$，对换）</strong>：绕 6 条对棱中点轴旋转 $180^\circ$。</li>
</ul>`,
        note: String.raw`这 5 类旋转在 Ch09 立方体面染色的 Pólya 计数中会直接复用，但注意染面时必须按<strong>6 个面</strong>重新算轮换型，而不是 4 条体对角线的轮换型！`
      }
    ],
    cheats: [
      {
        title: "第 6 章 常见群结构与反例速查",
        html: String.raw`<div class="table-wrap"><table><thead><tr><th>群</th><th>阶</th><th>关键性质</th></tr></thead><tbody>
<tr><td>$V_4 \cong \mathbb{Z}_2^2$</td><td>4</td><td>最小非循环群（阿贝尔）</td></tr>
<tr><td>$S_3 \cong D_3$</td><td>6</td><td>最小非交换群；$S_3/A_3 \cong \mathbb{Z}_2$ 循环但 $S_3$ 非循环</td></tr>
<tr><td>$D_4$</td><td>8</td><td>类方程 $8=1+1+2+2+2$，中心 $Z(D_4)=\{e,r^2\}$</td></tr>
<tr><td>$A_4$</td><td>12</td><td>无 6 阶子群（Lagrange 逆反例）；类方程 $12=1+3+4+4$</td></tr>
<tr><td>$S_4$</td><td>24</td><td>立方体旋转群；类方程 $24=1+6+3+8+6$</td></tr>
</tbody></table></div>`
      }
    ]
  },

  {
    id: "ch7",
    num: "07",
    group: "midterm",
    hwTag: "HW05 Q1–3 · 25期中 Q6,Q8",
    title: "环、理想与多项式分解",
    subtitle: "整环与域 · 理想与商环 · 素/极大理想 · 环 CRT · ED/PID/UFD · 链条件",
    intro: String.raw`环在阿贝尔群（加法）基础上加入乘法及分配律。本章核心是把群论中的“正规子群 $\to$ 商群”升级为“理想 $\to$ 商环”，用商环刻画素理想与极大理想，并厘清 域 $\subset$ ED $\subset$ PID $\subset$ UFD $\subset$ 整环 的严格层次。`,
    guide: {
      why: String.raw`为什么在 $\mathbb{Z}$ 和 $F[x]$ 中有唯一因式分解，而在 $\mathbb{Z}[\sqrt{-5}]$ 中 $6 = 2 \cdot 3 = (1+\sqrt{-5})(1-\sqrt{-5})$ 分解不唯一？环论通过理想与 ED/PID/UFD 给出了彻底回答。`,
      links: String.raw`不可约多项式生成极大理想 $\implies F[x]/(f)$ 是域，这是第 8 章构造一切扩域与有限域 $\mathbb{F}_{p^n}$ 的唯一引擎！`,
      order: String.raw`记住“素理想 $\leftrightarrow$ 整环、极大理想 $\leftrightarrow$ 域”→ 背熟 $\mathbb{Z}[x]$（UFD 非 PID）和 $\mathbb{Z}[\sqrt{-5}]$（非 UFD）两个经典反例 → 掌握 HW05 矩阵理想与环 CRT。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=56" },
      { label: "第7章重编教材", href: "assets/reference/Chapter7_Ring_Textbook_CN.pdf" },
      { label: "HW05 原题", href: "assets/hw/HW05/HW05.pdf" },
      { label: "期中讲义 Ch08", href: "assets/review/chapters/08-rings.tex" }
    ],
    knowledge: [
      {
        id: "k7-01",
        title: "理想、商环、素理想与极大理想",
        tags: ["理想", "商环", "素理想", "极大理想"],
        body: String.raw`<p>在交换含幺环 $R$（$1 \neq 0$）中，理想 $I$ 是对环内任意元素乘法吸收的加法子群（$r \in R, a \in I \implies ra \in I$）。商环 $R/I$ 上 $(a+I)(b+I) = ab+I$ 良定义。</p>
<ul>
  <li><strong>素理想 $P \subsetneq R$</strong>：$ab \in P \implies a \in P$ 或 $b \in P$ $\iff$ <strong>$R/P$ 是整环</strong>。</li>
  <li><strong>极大理想 $M \subsetneq R$</strong>：不存在真介于 $M$ 与 $R$ 之间的理想 $\iff$ <strong>$R/M$ 是域</strong>。</li>
  <li><strong>蕴含关系</strong>：极大理想 $\implies$ 素理想（因域必为整环）；反之不一定：在 $\mathbb{Z}$ 中 $(0)$ 是素理想（$\mathbb{Z}/(0) \cong \mathbb{Z}$ 为整环）但<strong>不是极大理想</strong>！在 <strong>PID 中，非零素理想等价于极大理想</strong>。</li>
</ul>`,
        tip: String.raw`<strong>双边理想与单环陷阱</strong>：如果环 $R$ <strong>交换</strong>，则“无非平凡理想 $\iff$ 域”；但若不要求交换，$M_n(F)\ (n \ge 2)$ 是单环（无非平凡双边理想，见 HW05 Q1），却不是域（有零因子且不交换）！`
      },
      {
        id: "k7-02",
        title: "严格包含链：域 ⊂ ED ⊂ PID ⊂ UFD ⊂ 整环",
        tags: ["ED", "PID", "UFD", "反例"],
        body: String.raw`$$\text{域 } F \subsetneq \text{欧几里得整环 (ED)} \subsetneq \text{主理想整环 (PID)} \subsetneq \text{唯一分解整环 (UFD)} \subsetneq \text{整环}.$$
<ul>
  <li><strong>不可约元 vs 素元</strong>：$p$ 不可约指 $p=ab \implies a$ 或 $b$ 可逆；$p$ 是素元指 $p \mid ab \implies p \mid a$ 或 $p \mid b$。整环中<strong>素元必不可约</strong>；在 UFD（含 PID/ED）中二者等价。</li>
  <li><strong>整环 $R$ $\implies R[x]$ 是整环</strong>（25 期中 Q8）：非零多项式乘积首项为两首项之积，无零因子故非零。</li>
  <li><strong>关键区分例子</strong>：
    <ul>
      <li>$\mathbb{Z}, F[x], \mathbb{Z}[i]$ 都是 ED（从而 PID、UFD）。</li>
      <li>$\mathbb{Z}[x]$ 是 <strong>UFD 但不是 PID</strong>（25 期中 Q6）：理想 $(2, x)$ 不是主理想！若 $(2,x)=(f)$，则 $f \mid 2 \implies f = \pm 1$ 或 $\pm 2$；但 $2 \nmid x$，且令 $x=0$ 知 $1 \notin (2,x)$。</li>
      <li>$\mathbb{Z}[\sqrt{-5}]$ 是 <strong>整环但不是 UFD</strong>：$2 \mid (1+\sqrt{-5})(1-\sqrt{-5}) = 6$，用范数 $N(a+b\sqrt{-5})=a^2+5b^2$ 可证 $2$ 不可约，却不整除任一因子，故不是素元！</li>
    </ul>
  </li>
</ul>`,
        tip: String.raw`有限整环必是域！证明只需 2 行：对任意 $a \neq 0$，左乘 $x \mapsto ax$ 因无零因子而是单射；有限集上的自单射必满射，故存在 $b$ 使 $ab = 1$。`
      }
    ],
    questions: [
      {
        id: "q7-01",
        title: "矩阵环理想分类与单环证明：$M_n(R)$ 的理想必为 $M_n(I)$",
        kind: "作业",
        source: "HW05 Q1",
        star: true,
        tags: ["矩阵环", "单环", "双边理想"],
        statement: String.raw`对含幺环 $R$，证明：<br>(1) 若 $F$ 是域，则 $M_n(F)$ 是单环（无非平凡双边理想）。<br>(2) 一般地，$M_n(R)$ 的任何双边理想 $J$ 必形如 $M_n(I)$，其中 $I$ 是 $R$ 的双边理想，且 $M_n(R)/M_n(I) \cong M_n(R/I)$。`,
        idea: String.raw`矩阵环的核心手术刀是<strong>矩阵单位 $E_{ij}$</strong>（仅 $(i,j)$ 位为 1 其余为 0），满足 $E_{ij}E_{k\ell} = \delta_{jk} E_{i\ell}$！左乘 $E_{1i}$ 右乘 $E_{j1}$ 就能把任意矩阵 $A$ 的 $(i,j)$ 元“扣出来”放到 $(1,1)$ 位！`,
        answer: String.raw`<p><strong>(2) 理想分类</strong>：设 $J \trianglelefteq M_n(R)$，定义 $I = \{r \in R : r E_{11} \in J\}$。易验证 $I$ 是 $R$ 的双边理想。</p>
<ul>
  <li><strong>证 $J \subseteq M_n(I)$</strong>：对任意 $A = (a_{ij}) \in J$，对任意 $i, j$ 计算 $E_{1i} A E_{j1} = a_{ij} E_{11} \in J$（因 $J$ 是双边理想），故每个元素 $a_{ij} \in I$，即 $A \in M_n(I)$。</li>
  <li><strong>证 $M_n(I) \subseteq J$</strong>：若 $B = (b_{ij}) \in M_n(I)$，则每个 $b_{ij} E_{11} \in J$，从而 $b_{ij} E_{ij} = E_{i1} (b_{ij} E_{11}) E_{1j} \in J$；对所有 $i,j$ 求和即得 $B = \sum_{i,j} b_{ij} E_{ij} \in J$。</li>
</ul>
<p><strong>(1) 推论</strong>：当 $R = F$ 是域时，$F$ 只有平凡理想 $\{0\}$ 和 $F$，故 $M_n(F)$ 只有 $\{0\}$ 和 $M_n(F)$，是单环。</p>
<p><strong>(3) 商环同构</strong>：逐项约化 $\Phi: M_n(R) \to M_n(R/I),\ (a_{ij}) \mapsto (a_{ij}+I)$ 是满环同态，核恰好是 $M_n(I)$，由第一同构定理得 $M_n(R)/M_n(I) \cong M_n(R/I)$。$\blacksquare$</p>`,
        note: String.raw`关键点：必须使用<strong>双边</strong>理想（左乘 $E_{1i}$ 且右乘 $E_{j1}$），因为矩阵环有很多非平凡的单边（左/右）理想！`
      },
      {
        id: "q7-02",
        title: "环版本 CRT 与链条件（ACC/DCC）",
        kind: "作业",
        source: "HW05 Q2 & Q3",
        star: true,
        tags: ["环CRT", "ACC", "DCC", "整环"],
        statement: String.raw`(1) 证明交换环 $R$ 中若理想 $I, J$ 互素（$I+J=R$），则 $IJ = I \cap J$ 且 $R/(IJ) \cong R/I \times R/J$。<br>(2) 举例说明满足 ACC 不满足 DCC 的整环，并证明满足 DCC 的整环必为域（从而满足 ACC）。`,
        idea: String.raw`CRT 的钥匙就是展开 $1 = i + j\ (i \in I, j \in J)$！DCC 整环变域的钥匙则是对任意 $a \neq 0$ 构造理想下降链 $(a) \supseteq (a^2) \supseteq (a^3) \supseteq \cdots$！`,
        answer: String.raw`<p><strong>(1) 环 CRT</strong>：由 $I+J=R$，存在 $i \in I, j \in J$ 使 $i+j=1$。</p>
<ul>
  <li>显然 $IJ \subseteq I \cap J$；反之若 $x \in I \cap J$，则 $x = x(i+j) = xi + xj \in JI + IJ = IJ$，故 $IJ = I \cap J$。</li>
  <li>定义 $\phi: R \to R/I \times R/J,\ r \mapsto (r+I, r+J)$，核为 $I \cap J = IJ$。对任意目标 $(a+I, b+J)$，取 $r = aj + bi$，则 $r = a(1-i) + bi \equiv a \pmod I$ 且 $r = aj + b(1-j) \equiv b \pmod J$，故 $\phi$ 满射，第一同构定理即得 $R/(IJ) \cong R/I \times R/J$。对多理想归纳只需证 $I+K=J+K=R \implies (I+K)(J+K)=R \implies IJ+K=R$。</li>
</ul>
<p><strong>(2) ACC 与 DCC</strong>：$\mathbb{Z}$ 是 PID（故满足 ACC），但不满足 DCC：$(2) \supsetneq (4) \supsetneq (8) \supsetneq \cdots$ 严格无限下降。</p>
<p>设整环 $R$ 满足 DCC，任取 $a \in R \setminus \{0\}$，考察下降链 $(a) \supseteq (a^2) \supseteq (a^3) \supseteq \cdots$。由 DCC，存在 $n \ge 1$ 使 $(a^n) = (a^{n+1})$，从而 $a^n = b a^{n+1}$ 对某 $b \in R$ 成立，即 $a^n(1 - ba) = 0$。因 $R$ 是整环且 $a^n \neq 0$，必有 $ba = 1$，即 $a$ 可逆！故 $R$ 是域，只有两个理想，自然满足 ACC。$\blacksquare$</p>`,
        note: String.raw`“令 $1 = i + j$ 再凑 $r = aj + bi$”是整数 CRT 在任意交换环中的终极本质。`
      }
    ],
    cheats: [
      {
        title: "第 7 章 环论必背判断矩阵",
        html: String.raw`<div class="table-wrap"><table><thead><tr><th>对象 / 条件</th><th>等价或结论</th></tr></thead><tbody>
<tr><td>$R/P$ 是整环 / $R/M$ 是域</td><td>$P$ 是素理想 / $M$ 是极大理想（均须真理想）</td></tr>
<tr><td>$R$ 有限整环 或 DCC 整环</td><td>必为域</td></tr>
<tr><td>$\mathbb{Z}[x]$</td><td>UFD，<strong>非 PID</strong>（$(2,x)$ 非主理想）</td></tr>
<tr><td>$\mathbb{Z}[\sqrt{-5}]$</td><td>整环，<strong>非 UFD</strong>（$2$ 不可约非素）</td></tr>
<tr><td>群环 $R[\mathbb{N}], R[\mathbb{Z}], R[C_n]$</td><td>分别同构于 $R[x], R[x,x^{-1}], R[x]/(x^n-1)$</td></tr>
</tbody></table></div>`
      }
    ]
  },

  {
    id: "ch8",
    num: "08",
    group: "midterm",
    hwTag: "HW06 Q1–2 · 25期中 Q10,Q14,Q16",
    title: "域扩张与有限域",
    subtitle: "扩张次数与塔式公式 · 极小多项式 · 分裂域与尺规作图 · 有限域存在唯一 · 不可约计数",
    intro: String.raw`域论把多项式求根转化为线性代数（向量空间维数 $[K:F]$）和商环 $F[x]/(f)$。本章两大高潮：有限域 $\mathbb{F}_{p^n}$ 的存在唯一性及乘法群循环性，以及用 Möbius 反演精确统计 $\mathbb{F}_q[x]$ 中的 $n$ 次不可约多项式个数。`,
    guide: {
      why: String.raw`为什么尺规不能三等分 $60^\circ$？为什么只有素数幂阶 $p^n$ 才存在有限域且唯一？为什么 Reed–Solomon 纠错码（Ch14）能在 $\mathbb{F}_q$ 上工作？答案全在本章！`,
      links: String.raw`有限域 $\mathbb{F}_q$ 的乘法群循环性与多项式根数定理（至多 $\deg f$ 个根）直接用于 Ch13 Weil 界与 Ch14 Reed–Solomon 码！`,
      order: String.raw`先掌握 $F(\alpha) \cong F[x]/(m_\alpha)$ 的计算模型 → 背熟有限域 4 大铁律（$\mathbb{F}_{p^n} \neq \mathbb{Z}_{p^n}$！）→ 掌握不可约多项式判别法与 Möbius 计数公式。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=67" },
      { label: "HW06 原题", href: "assets/hw/HW06/HW06.pdf" },
      { label: "25期中解答", href: "assets/EX/25midterm-sol.pdf" },
      { label: "期中讲义 Ch09", href: "assets/review/chapters/09-fields.tex" }
    ],
    knowledge: [
      {
        id: "k8-01",
        title: "域扩张、塔式公式、极小多项式与尺规作图",
        tags: ["域扩张", "塔式公式", "极小多项式", "尺规作图"],
        body: String.raw`<ul>
  <li><strong>扩张次数与塔式公式</strong>：若 $F \subseteq E \subseteq K$ 为域扩张，把 $K$ 视作 $F$-向量空间，则 $[K:F] = \dim_F K$，且
  $$[K:F] = [K:E][E:F].$$</li>
  <li><strong>单代数扩张计算模型</strong>：若 $\alpha$ 在 $F$ 上代数，其极小多项式 $m_\alpha(x) \in F[x]$ 是首一不可约的，且
  $$F(\alpha) = F[\alpha] \cong F[x]/(m_\alpha(x)), \quad [F(\alpha):F] = \deg m_\alpha.$$
  其 $F$-基为 $1, \alpha, \dots, \alpha^{d-1}$，乘法遇到高次幂就用 $m_\alpha(\alpha)=0$ 降次，求逆用扩展 Euclid。</li>
  <li><strong>尺规作图必要条件</strong>：若实数 $\alpha$ 可由尺规从有理数作出，则 $[\mathbb{Q}(\alpha):\mathbb{Q}]$ 必为 $2$ 的幂（落在二次扩张塔中）。由此立得倍立方（$[\mathbb{Q}(\sqrt[3]{2}):\mathbb{Q}]=3$）和三等分 $60^\circ$（$2\cos 20^\circ$ 极小多项式 $x^3-3x-1$ 次数为 3）不可尺规作图。</li>
</ul>`,
        tip: String.raw`严谨表述避坑：不是“不能尺规三等分<strong>任何</strong>角”（$90^\circ$ 就能三等分得 $30^\circ$），而是“不存在适用于所有角的尺规三等分法（例如 $60^\circ$ 不可三等分）”！另外“次数为 2 的幂”只是必要条件而非充分条件。`
      },
      {
        id: "k8-02",
        title: "有限域 $\\mathbb{F}_{p^n}$ 的存在唯一性、子域与乘法群循环",
        tags: ["有限域", "乘法群循环", "Frobenius", "高频大题"],
        body: String.raw`<ul>
  <li><strong>大小与唯一性</strong>：有限域的特征必为素数 $p$，作为 $\mathbb{F}_p$-向量空间大小必为 $q = p^n$。对每个素数幂 $p^n$，存在<strong>同构意义下唯一</strong>的有限域 $\mathbb{F}_{p^n}$，恰为 $x^{p^n} - x$ 在 $\mathbb{F}_p$ 上的分裂域（导数 $-1 \neq 0$ 故无重根，根集对四则运算封闭）。</li>
  <li><strong>子域刻画</strong>：$\mathbb{F}_{p^a} \subseteq \mathbb{F}_{p^b} \iff a \mid b$，且这样的子域唯一（例如 $\mathbb{F}_4 \not\subseteq \mathbb{F}_8$！）。</li>
  <li><strong>Frobenius 自同构</strong>：$x \mapsto x^p$ 是 $\mathbb{F}_{p^n}$ 的自同构，生成 $\mathrm{Gal}(\mathbb{F}_{p^n}/\mathbb{F}_p) \cong \mathbb{Z}_n$。</li>
  <li><strong>整环有限乘法子群必循环（HW06 Q1 / 25 期中 Q14）</strong>：把 $G \le R^\times$ 嵌入分式域 $F = \mathrm{Frac}(R)$。对每个 $d \mid n = |G|$，$G$ 中 $d$ 阶元全是 $x^d - 1 = 0$ 的根；域上 $d$ 次多项式至多 $d$ 个根，若存在 $d$ 阶元 $g$，则 $\langle g \rangle$ 已占满全部 $d$ 个根，故 $G$ 中 $d$ 阶元个数 $\psi(d) \le \varphi(d)$。又 $n = \sum_{d\mid n} \psi(d) \le \sum_{d\mid n} \varphi(d) = n$，故处处取等，特别 $\psi(n) = \varphi(n) \ge 1$，$G$ 循环！</li>
</ul>`,
        tip: String.raw`<strong>切忌混淆</strong>：当 $n \ge 2$ 时，$\mathbb{F}_{p^n} \neq \mathbb{Z}_{p^n}$！$\mathbb{Z}_{p^n}$ 有零因子（$p \cdot p^{n-1} = 0$）甚至不是整环，而 $\mathbb{F}_{p^n}$ 是特征为 $p$ 的域，通常由 $\mathbb{F}_p[x]/(f)$（$f$ 为 $n$ 次不可约多项式）构造！`
      },
      {
        id: "k8-03",
        title: "$\\mathbb{F}_q[x]$ 上不可约多项式的判别与精确计数",
        tags: ["不可约多项式", "Möbius反演", "有限域计数"],
        body: String.raw`<p>核心定理：<strong>$x^{q^n} - x$ 恰好等于 $\mathbb{F}_q[x]$ 中所有次数整除 $n$ 的首一不可约多项式之积（每个恰好出现一次）</strong>！</p>
<p>记 $N_q(d)$ 为 $\mathbb{F}_q[x]$ 中 $d$ 次首一不可约多项式的个数，比较两边次数得 $q^n = \sum_{d \mid n} d N_q(d)$，用 Möbius 反演得：</p>
$$N_q(n) = \frac{1}{n} \sum_{d \mid n} \mu(d)\, q^{n/d}.$$
<div class="example-box"><strong>25 期中 Q10</strong>：求 $\mathbb{F}_2[x]$ 中 10 次首一不可约多项式的个数。
<br>$10$ 的因子为 $1, 2, 5, 10$，$\mu(1)=1, \mu(2)=-1, \mu(5)=-1, \mu(10)=1$，故
$$N_2(10) = \frac{2^{10} - 2^5 - 2^2 + 2^1}{10} = \frac{1024 - 32 - 4 + 2}{10} = \frac{990}{10} = 99.$$</div>
<p><strong>首一 $n$ 次式 $f \in \mathbb{F}_q[x]$ 不可约充要判别法</strong>：① $x^{q^n} \equiv x \pmod f$；且 ② 对每个素因子 $\ell \mid n$，$\gcd(f, x^{q^{n/\ell}} - x) = 1$。</p>`,
        tip: String.raw`2、3 次多项式“无根 $\iff$ 不可约”，但 4 次及以上“无根”<strong>不能</strong>推出不可约（如 $(x^2+1)^2 \in \mathbb{R}[x]$）。`
      }
    ],
    questions: [
      {
        id: "q8-01",
        title: "构造两个 121 元有限域之间的显式同构",
        kind: "期中真题",
        source: "25期中 Q16",
        star: true,
        tags: ["有限域", "域同构", "不可约"],
        statement: String.raw`令 $K_1 = \mathbb{F}_{11}[x]/(x^2+1)$，$K_2 = \mathbb{F}_{11}[y]/(y^2+2y+2)$。<br>(1) 证明 $K_1, K_2$ 均为大小为 121 的域。<br>(2) 在 $ax+b$ 与 $ay+b$ 表示下，给出一个显式域同构 $\phi: K_1 \to K_2$。`,
        idea: String.raw`配方是王道！观察 $y^2 + 2y + 2 = (y+1)^2 + 1$，把 $x$ 映到 $y+1$ 就直接把 $x^2+1$ 映成 $y^2+2y+2$ 了！`,
        answer: String.raw`<p><strong>(1) 证不可约</strong>：二次多项式不可约 $\iff$ 在 $\mathbb{F}_{11}$ 中无根。因 $11 \equiv 3 \pmod 4$，$\left(\frac{-1}{11}\right) = -1$，故 $x^2 + 1 = 0$ 在 $\mathbb{F}_{11}$ 中无解，从而 $x^2+1$ 不可约，$K_1$ 是 $11^2 = 121$ 元域。又 $y^2+2y+2 = (y+1)^2+1$ 同样无根，故 $K_2$ 也是 121 元域。</p>
<p><strong>(2) 显式同构</strong>：定义多项式环同构 $\tilde\phi: \mathbb{F}_{11}[x] \to \mathbb{F}_{11}[y]$ 为 $f(x) \mapsto f(y+1)$。它把理想 $(x^2+1)$ 精确映为 $((y+1)^2+1) = (y^2+2y+2)$，因此诱导域同构 $\phi: K_1 \to K_2$：
$$\phi(ax + b) = a(y+1) + b = ay + (a + b) \pmod{11}.$$
（另一个合法同构是把 $x \mapsto -(y+1)$，即 $ax+b \mapsto -ay + (b-a)$。）$\blacksquare$</p>`,
        note: String.raw`构造 $F[x]/(f) \to F[y]/(g)$ 域同构的通用套路：在目标域中找一个 $f$ 的根 $\beta$，然后把 $x \mapsto \beta$ 线性延拓即可！`
      }
    ],
    cheats: [
      {
        title: "第 8 章 有限域核心数字与公式速查",
        html: String.raw`<ul>
  <li>$N_2(1)=2,\ N_2(2)=1,\ N_2(3)=2,\ N_2(4)=3,\ N_2(5)=6,\ N_2(10)=99$。</li>
  <li>有限域阶必为素数幂 $p^n$；子域 $\mathbb{F}_{p^a} \subseteq \mathbb{F}_{p^b} \iff a \mid b$；乘法群 $\mathbb{F}_q^\times \cong \mathbb{Z}_{q-1}$ 必循环。</li>
  <li>尺规作图三经典不可解：倍立方（$x^3-2$）、三等分 $60^\circ$（$x^3-3x-1$）、化圆为方（$\pi$ 超越）。</li>
</ul>`
      }
    ]
  },

  {
    id: "ch9",
    num: "09",
    group: "midterm",
    hwTag: "HW06 Q3–6",
    title: "组合计数、生成函数与 Pólya 计数",
    subtitle: "Balls & Bins · 容斥与反演 · Catalan · OGF/EGF · Burnside 引理 · Pólya 轮换指数",
    intro: String.raw`组合计数把离散对象的“数目”转化为代数运算：基础的球盒模型、容斥与子集 Möbius 反演、Catalan 反射法、普通/指数生成函数（OGF/EGF），以及用群作用消灭对称重复计数的 Burnside 引理与 Pólya 定理。`,
    guide: {
      why: String.raw`当计数带有“顺序限制、重复限制、或旋转/翻转等价”时，纯乘法原理很容易重算或漏算。生成函数把递推变多项式代数，Burnside/Pólya 把对称等价变群平均。`,
      links: String.raw`Burnside 引理直接来自第 6 章轨道–稳定子定理；生成函数也是第 10 章概率生成函数（PGF）的直接母版；容斥将在 Ch10 HW08 Q2 立刻复用。`,
      order: String.raw`背熟球盒 2×2 表与 Catalan 反射法 → 区分 OGF（无标号/卷积）与 EGF（有标号/集合分拆）→ 严格按六步模板算 Burnside 与 Pólya（切记不要直接除以 $|G|$！）。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=75" },
      { label: "HW06 原题", href: "assets/hw/HW06/HW06.pdf" },
      { label: "期中讲义 Ch10", href: "assets/review/chapters/10-counting.tex" },
      { label: "4页速查第4页", href: "assets/review/cheatsheet/page4.tex" }
    ],
    knowledge: [
      {
        id: "k9-01",
        title: "球盒模型（Balls & Bins）、容斥与 Catalan 数",
        tags: ["球盒模型", "Stirling数", "容斥原理", "Catalan数"],
        body: String.raw`<p><strong>$m$ 球入 $n \ge 1$ 盒（允许空盒 / 不允许空盒）</strong>：</p>
<div class="table-wrap"><table><thead><tr><th>球 \ 盒</th><th>盒有标号（允许空 / 不允许空）</th><th>盒无标号（允许空 / 不允许空）</th></tr></thead><tbody>
<tr><td><strong>球不同</strong></td><td>$n^m$ / $n!\,S(m,n)$</td><td>$\sum_{k=0}^n S(m,k)$ / $S(m,n)$</td></tr>
<tr><td><strong>球相同</strong></td><td>$\binom{m+n-1}{n-1}$ / $\binom{m-1}{n-1}$</td><td>$\sum_{k=0}^n p_k(m)$ / $p_n(m)$</td></tr>
</tbody></table></div>
<ul>
  <li><strong>第二类 Stirling 数</strong>：$S(m,k) = S(m-1,k-1) + k S(m-1,k)$，用容斥得显式公式 $n!S(m,n) = \sum_{j=0}^n (-1)^j \binom{n}{j} (n-j)^m$。</li>
  <li><strong>错排数</strong>：$D_n = n! \sum_{j=0}^n \frac{(-1)^j}{j!} \approx n!/e$。</li>
  <li><strong>Catalan 数</strong>：$C_n = \frac{1}{n+1}\binom{2n}{n}$（$1,1,2,5,14,42,\dots$），递推 $C_{n+1} = \sum_{k=0}^n C_k C_{n-k}$，OGF $C(x) = \frac{1-\sqrt{1-4x}}{2x}$。反射法：总格路 $\binom{2n}{n}$ 减去碰触 $y=x+1$ 后反射到 $(n-1,n+1)$ 的坏格路 $\binom{2n}{n-1}$。</li>
</ul>`,
        tip: String.raw`遇到带下界 $x_i \ge a_i$ 的非负整数解先平移变量 $y_i = x_i - a_i \ge 0$；遇到上界 $x_i \le b_i$ 用容斥原理或有限几何级数生成函数 $(1-x^{b_i+1})/(1-x)$。`
      },
      {
        id: "k9-02",
        title: "普通生成函数（OGF）与指数生成函数（EGF）",
        tags: ["OGF", "EGF", "生成函数"],
        body: String.raw`<ul>
  <li><strong>OGF $A(x) = \sum_{n\ge 0} a_n x^n$</strong>：适合无标号对象与线性递推。乘积 $A(x)B(x)$ 对应卷积 $\sum_{k=0}^n a_k b_{n-k}$；关键公式 $(1-x)^{-r} = \sum_{n\ge 0} \binom{n+r-1}{r-1} x^n$（HW06 Q3 代 $x=1/2$ 立得 $\sum_{k\ge 0}\binom{n+k}{k}2^{-k} = 2^{n+1}$）。</li>
  <li><strong>EGF $\widehat{A}(x) = \sum_{n\ge 0} a_n \frac{x^n}{n!}$</strong>：适合<strong>带标号</strong>对象的拆分与组合！乘积 $\widehat{A}\widehat{B}$ 对应二项卷积 $\sum_k \binom{n}{k} a_k b_{n-k}$。</li>
  <li><strong>指数公式（Exponential Formula）</strong>：若单个非空带标号连通部件的 EGF 为 $B(x)$（$B(0)=0$），则由任意多个无序部件拼成的带标号结构 EGF 为 $e^{B(x)}$！例：集合分拆（Bell 数）$\exp(e^x-1)$；恰 $k$ 块 $(e^x-1)^k/k!$；轮换 $(n-1)! \leftrightarrow -\ln(1-x)$，于是置换 $\exp(-\ln(1-x)) = (1-x)^{-1}$！</li>
</ul>`,
        tip: String.raw`<strong>避坑</strong>：OGF 的乘积 $A(x)B(x)$ 绝不是逐项相乘 $a_n b_n$，而是卷积！保留偶数项用 $\frac{A(x)+A(-x)}{2}$。`
      },
      {
        id: "k9-03",
        title: "Burnside 引理与 Pólya 计数定理",
        tags: ["Burnside", "Polya", "轮换指数", "项链手链"],
        body: String.raw`<p><strong>Burnside 引理</strong>：有限群 $G$ 作用在对象集 $\Omega$ 上，本质不同（轨道）的个数等于所有群元不动点数的平均：</p>
$$|\Omega / G| = \frac{1}{|G|} \sum_{g \in G} |\Fix_\Omega(g)|.$$
<p><strong>Pólya 轮换指数</strong>：设 $G$ 作用在位置集 $X$ 上，群元 $g$ 分解为不交轮换，记长 $i$ 的轮换有 $a_i(g)$ 个（注意总轮换数 $k(g) = \sum_i a_i(g)$，而位置总数 $|X| = \sum_i i a_i(g)$！）。定义轮换指数：
$$Z_G(z_1, \dots, z_m) = \frac{1}{|G|} \sum_{g \in G} \prod_i z_i^{a_i(g)}.$$
</p>
<ul>
  <li><strong>$c$ 色自由染色总数</strong>：代入 $z_i = c$，即 $\frac{1}{|G|} \sum_g c^{k(g)}$。</li>
  <li><strong>指定各颜色个数（带权 Pólya）</strong>：代入 $z_i = u_1^i + u_2^i + \cdots + u_c^i$，提取目标单项式系数！</li>
  <li><strong>递归无序树（带权 Pólya）</strong>：同一长度 $i$ 的轮换里重复的是<strong>同一个对象</strong>，故代入 $A(x^i)$ 而非 $A(x)^i$！如至多 3 个无序子树的根树：$R(x) = 1 + \frac{x}{6}(R(x)^3 + 3R(x)R(x^2) + 2R(x^3))$。</li>
</ul>
<div class="example-box"><strong>三大高频模板</strong>：
<br>• $n$ 珠旋转项链（$C_n$）：$Z_{C_n} = \frac{1}{n} \sum_{d \mid n} \varphi(d) z_d^{n/d}$。
<br>• 正方形 4 顶点手链（$D_4$，阶 8）：$Z_{D_4} = \frac{1}{8}(z_1^4 + 2z_4 + 3z_2^2 + 2z_1^2 z_2)$，2 色共 $(16+4+12+16)/8 = 6$ 种（绝不是 $16/8 = 2$！）。
<br>• 立方体 6 面仅旋转（阶 24）：$Z = \frac{1}{24}(z_1^6 + 6z_1^2 z_4 + 3z_1^2 z_2^2 + 8z_3^2 + 6z_2^3)$，2 色共 10 种。</div>`,
        tip: String.raw`考试检查三步：① 各类变换个数之和必须等于 $|G|$；② 每个单项式 $\sum i a_i = |X|$；③ 最终结果必为正整数！另外若有“相邻异色”等额外限制，不能套无权 $c^{k(g)}$，必须逐个群元手工数合法不动染色数再套 Burnside！`
      }
    ],
    questions: [
      {
        id: "q9-01",
        title: "随机置换的长轮换概率与 100 囚犯问题",
        kind: "作业",
        source: "HW06 Q4",
        star: true,
        tags: ["对称群", "轮换", "囚犯问题"],
        statement: String.raw`(1) 对 $k > n/2$，求 $S_n$ 中包含长度恰为 $k$ 的轮换的置换个数。<br>(2) 对 $\alpha \in (1/2, 1]$，当 $n$ 充分大时，均匀随机置换含长度 $\ge \alpha n$ 的轮换的概率约是多少？据此说明 $n$ 位囚犯最多开 $\alpha n$ 个柜子的最优策略与成功率。`,
        idea: String.raw`因为 $k > n/2$，一个置换里<strong>不可能同时存在两个长度 $> n/2$ 的轮换</strong>！所以不同 $k$ 对应的事件彼此完全互斥，无需容斥直接相加！`,
        answer: String.raw`<p><strong>(1) 精确计数</strong>：先选 $k$ 个元素组成轮换 $\binom{n}{k}$，这 $k$ 个元素排成圆轮换有 $(k-1)!$ 种，剩下 $n-k$ 个元素任意排列有 $(n-k)!$ 种。因 $k > n/2$ 不会重复计数，总数为
$$\binom{n}{k}(k-1)!(n-k)! = \frac{n!}{k}.$$
因此均匀随机置换含长度恰为 $k$ 的轮换的概率恰好是 $1/k$！</p>
<p><strong>(2) 渐近概率与囚犯策略</strong>：因长度 $> n/2$ 的轮换至多出现一个，对 $k = \lceil \alpha n \rceil, \dots, n$ 的事件两两互斥，总概率为
$$\sum_{k=\lceil \alpha n \rceil}^{n} \frac{1}{k} \longrightarrow \int_{\alpha}^{1} \frac{dt}{t} = -\ln \alpha \qquad (1/2 < \alpha \le 1).$$
<strong>囚犯策略</strong>：把柜子标号与柜内名字看作一个均匀随机置换 $\sigma \in S_n$。第 $i$ 位囚犯先开第 $i$ 号柜，看到名字 $j$ 再开第 $j$ 号柜，沿着 $\sigma$ 所在的轮换前进。全员获释 $\iff \sigma$ 的最长轮换长度 $\le \lfloor \alpha n \rfloor$，因此成功率趋近于 $1 + \ln \alpha$（当 $\alpha = 1/2$ 时约 $1 - \ln 2 \approx 30.7\%$，远超独立乱猜的 $2^{-n}$！）。$\blacksquare$</p>`,
        note: String.raw`注意 $\alpha > 1$ 时概率为 0，切勿套公式算出负的 $-\ln\alpha$。`
      },
      {
        id: "q9-02",
        title: "子集格 Möbius 反演与 MDS 矩阵全非零解计数",
        kind: "作业",
        source: "HW06 Q5 & Q6",
        star: true,
        tags: ["Möbius反演", "容斥", "MDS矩阵"],
        statement: String.raw`(1) 设 $\widetilde{f}(S) = \sum_{T \supseteq S} f(T)$，证明 $f(S) = \sum_{T \supseteq S} (-1)^{|T \setminus S|} \widetilde{f}(T)$。<br>(2) 设 $M \in M_n(\mathbb{F}_q)$ 为 MDS 矩阵（方程 $y = Mx$ 的 $2n$ 个变量中任定 $n$ 个都有唯一解）。求全非零解个数 $L$，并证明 $\left|L - \frac{(q-1)^{2n}}{q^n}\right| \le 2^{2n}$。`,
        idea: String.raw`第 (1) 问交换求和次序，内和恰是二项式 $(1-1)^{|U\setminus S|}$；第 (2) 问记“强制坐标集 $S$ 为零（其余任意）”的解数为 $N(S)$，由 MDS 性质立得 $N(S) = q^{\max(n-|S|, 0)}$，再用容斥直接算 $L$ 并与二项式展开比较！`,
        answer: String.raw`<p><strong>(1) 反演证明</strong>：展开右端并交换有限求和次序：
$$\sum_{T \supseteq S} (-1)^{|T \setminus S|} \sum_{U \supseteq T} f(U) = \sum_{U \supseteq S} f(U) \sum_{S \subseteq T \subseteq U} (-1)^{|T \setminus S|} = \sum_{U \supseteq S} f(U) (1-1)^{|U \setminus S|} = f(S).$$
</p>
<p><strong>(2) MDS 全非零解计数</strong>：对任意 $S \subseteq [2n]$，强制 $x_i = 0\ (i \in S)$：若 $|S| \le n$，还可再任选 $n - |S|$ 个坐标自由取值，由 MDS 性质唯一确定整组解，故解数为 $q^{n-|S|}$；若 $|S| \ge n$，至少固定了 $n$ 个坐标为 0，唯一解只能是全零向量，解数为 $1$。综合即 $N(S) = q^{\max(n-|S|, 0)}$。</p>
<p>由容斥原理（即 $S = \emptyset$ 处的子集反演）：
$$L = \sum_{j=0}^{2n} (-1)^j \binom{2n}{j} q^{\max(n-j, 0)}.$$
另一方面，二项式展开给出 $\frac{(q-1)^{2n}}{q^n} = \sum_{j=0}^{2n} (-1)^j \binom{2n}{j} q^{n-j}$。两式相减，前 $j \le n$ 项全部精确抵消！只剩 $j > n$ 项：
$$\left|L - \frac{(q-1)^{2n}}{q^n}\right| = \left|\sum_{j=n+1}^{2n} (-1)^j \binom{2n}{j} (1 - q^{n-j})\right| \le \sum_{j=n+1}^{2n} \binom{2n}{j} \le 2^{2n}. \quad \blacksquare$$
</p>`,
        note: String.raw`区别“指定 $S$ 为零（其余允许为零）”与“恰好 $S$ 为零”：前者用 MDS 性质一眼算出 $q^{\max(n-|S|,0)}$，后者靠反演/容斥得出！`
      }
    ],
    cheats: [
      {
        title: "第 9 章 Pólya 与生成函数速查",
        html: String.raw`<ul>
  <li>六步法：对象/等价 $\to$ 群 $G$ 与 $|G|$ $\to$ 群元分类与个数 $\to$ 位置轮换型 $\to$ 代入 $c$ 或权函数 $\to$ 除以 $|G|$ 并检验整数。</li>
  <li>常用 OGF：$(1-x)^{-1} \leftrightarrow 1$；$(1-x)^{-r} \leftrightarrow \binom{n+r-1}{r-1}$；$x/(1-x-x^2) \leftrightarrow F_n$；$(1-\sqrt{1-4x})/(2x) \leftrightarrow C_n$。</li>
  <li>常用 EGF：$e^x \leftrightarrow 1$；$(1-x)^{-1} \leftrightarrow n!$；$-\ln(1-x) \leftrightarrow (n-1)!$；$\exp(e^x-1) \leftrightarrow B_n$（Bell 数）。</li>
</ul>`
      }
    ]
  }
);
