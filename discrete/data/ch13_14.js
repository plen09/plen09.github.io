/* ==========================================================================
   data/ch13_14.js — Ch13 离散傅里叶变换与布尔函数分析 · Ch14 信源压缩、信道编码与假设检验
   期末核心第二模块（完整覆盖 HW09 Q3–Q5, HW10 Q1–Q3, HW12 Q1–Q4 及第 13/14 章详细讲义）
   ========================================================================== */
window.CONTENT = window.CONTENT || [];

window.CONTENT.push(
  {
    id: "ch13",
    num: "13",
    group: "final",
    hwTag: "HW12 Q1–Q4",
    title: "离散傅里叶变换与布尔函数分析",
    subtitle: "有限群特征标 · 布尔立方体 DFT · Parseval · 影响力 · 噪音算子 T_ρ · Weil 界",
    intro: String.raw`离散傅里叶变换（DFT）的本质是“换一组正交基来看函数”：把复杂的位置空间运算（卷积、加噪、平移）变成频域里简单的逐点乘法！本章聚焦布尔立方体 $\{0,1\}^n$（或 $\{\pm 1\}^n$）上的 Walsh–Hadamard 傅里叶分析、影响力、噪音算子 $T_\rho$，以及有限域字符和与 Weil 界应用。`,
    guide: {
      why: String.raw`想知道“一个投票规则中每个选民有多大影响力？”“随机翻转一些比特后函数值稳不稳定？”“模素数 $p$ 的连续二次剩余模式是不是全部存在？”换到傅里叶基下，这些难题全变成干净的代数恒等式！`,
      links: String.raw`群特征标与正交性来自 Ch06 阿贝尔群；二次剩余与 Legendre 符号来自 Ch05 初等数论；噪音算子 $T_\rho$ 直接对应 Ch14 的二元对称信道 BSC($\varepsilon$) 与 Ch15 超立方体随机游走！`,
      order: String.raw`先玩「互动实验室 ③ 布尔 DFT 与影响力」直观感受 Parseval 与噪音衰减 → 熟记两套记号（$\{0,1\}^n$ vs $\{\pm 1\}^n$）的转换 → 逐题吃透 HW12 Q1–Q4！`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=99" },
      { label: "DFT 零基础自学讲义", href: "assets/reference/DFT_from_scratch.pdf" },
      { label: "HW12 原题", href: "assets/hw/HW12/HW12.pdf" }
    ],
    knowledge: [
      {
        id: "k13-01",
        title: "有限阿贝尔群与布尔立方体上的 DFT（两套记号与 Parseval）",
        tags: ["DFT", "特征标", "Parseval", "Plancherel"],
        body: String.raw`<div class="intuition"><strong>从两个数开始理解 DFT</strong>：给定函数 $f(0), f(1)$，拆成“平均值”$\hat{f}(0) = \frac{f(0)+f(1)}{2}$ 和“半差值”$\hat{f}(1) = \frac{f(0)-f(1)}{2}$，就能完美还原 $f(x) = \hat{f}(0)\cdot 1 + \hat{f}(1)\cdot (-1)^x$。布尔立方体 $\{0,1\}^n$ 上的 DFT 就是把这招同时做在 $n$ 个坐标上！</div>
<p>在空间 $\mathbb{R}^{\{0,1\}^n}$ 上定义<strong>期望内积</strong> $\langle f, g \rangle = \mathbb{E}_{x \sim \Unif(\{0,1\}^n)}[f(x)g(x)] = \frac{1}{2^n}\sum_{x} f(x)g(x)$。对每个 $a \in \{0,1\}^n$（或等价地 $S \subseteq [n]$），定义<strong>特征标（Character）</strong>：</p>
<ul>
  <li><strong>$\{0,1\}^n$ 记号</strong>：$\chi_a(x) = (-1)^{\langle a, x \rangle} = (-1)^{\sum_{i=1}^n a_i x_i}$；乘法同态 $\chi_a(x \oplus y) = \chi_a(x)\chi_a(y)$。</li>
  <li><strong>$\{\pm 1\}^n$ 记号</strong>（令 $y_i = (-1)^{x_i} \in \{\pm 1\}$）：$\chi_S(y) = y_S = \prod_{i \in S} y_i$（多项式单片！）。</li>
</ul>
<p><strong>正交规范基</strong>：$\langle \chi_a, \chi_b \rangle = \mathbf{1}_{a=b}$（$\chi_a$ 是单位正交基！）。因此任意函数 $f: \{0,1\}^n \to \mathbb{R}$ 唯一展开为：</p>
$$f(x) = \sum_{a \in \{0,1\}^n} \widehat{f}(a)\,\chi_a(x), \qquad \widehat{f}(a) = \langle f, \chi_a \rangle = \mathbb{E}_x\bigl[f(x)\chi_a(x)\bigr].$$
<p><strong>三大基本定理</strong>：</p>
<ul>
  <li><strong>Plancherel 与 Parseval 恒等式</strong>：$\langle f, g \rangle = \sum_a \widehat{f}(a)\widehat{g}(a)$；特别地 $\mathbb{E}[f^2] = \sum_a \widehat{f}(a)^2$。</li>
  <li><strong>均值与方差公式</strong>：$\widehat{f}(0) = \mathbb{E}[f]$，且
  $$\Var(f) = \mathbb{E}[f^2] - (\mathbb{E}[f])^2 = \sum_{a \neq 0} \widehat{f}(a)^2.$$</li>
  <li><strong>卷积定理</strong>：定义 $(f * g)(x) = \mathbb{E}_y[f(y)g(x \oplus y)]$，则 $\widehat{f * g}(a) = \widehat{f}(a)\,\widehat{g}(a)$（时域卷积 $\leftrightarrow$ 频域逐点相乘！）。</li>
</ul>`,
        tip: String.raw`<strong>循环群 $\mathbb{Z}_n$ 上的 DFT</strong>：特征标为 $\chi_k(x) = \omega^{kx}$（$\omega = e^{2\pi i / n}$），$\widehat{f}(k) = \frac{1}{n}\sum_{x=0}^{n-1} f(x)\omega^{-kx}$，$f(x) = \sum_{k=0}^{n-1}\widehat{f}(k)\omega^{kx}$；注意复内积 $\langle f,g\rangle = \mathbb{E}[f\overline{g}]$ 带共轭！`
      },
      {
        id: "k13-02",
        title: "坐标影响力 $\\Inf_i(f)$、总影响力 $I(f)$ 与噪音算子 $T_\\rho$",
        tags: ["影响力", "总影响力", "噪音算子", "单调函数"],
        body: String.raw`<p>对布尔函数 $f: \{0,1\}^n \to \{0,1\}$（或 $\{\pm 1\}$），定义第 $i$ 位的<strong>影响力（Influence）</strong>为翻转第 $i$ 位能改变输出值的概率：</p>
$$\Inf_i(f) = \Pr_{x \sim \{0,1\}^n}\bigl[f(x) \neq f(x \oplus e_i)\bigr], \qquad I(f) = \sum_{i=1}^n \Inf_i(f).$$
<p><strong>傅里叶刻画（极重要！）</strong>：</p>
<ul>
  <li>若 $f: \{\pm 1\}^n \to \{\pm 1\}$：$\Inf_i(f) = \sum_{S \ni i} \widehat{f}(S)^2$，总影响力 $I(f) = \sum_S |S|\,\widehat{f}(S)^2$，立刻得 <strong>Poincaré 不等式</strong>：$I(f) \ge \Var(f) = \sum_{S \neq \emptyset}\widehat{f}(S)^2$（总影响力至少等于方差！）。</li>
  <li>若 $f: \{0,1\}^n \to \{0,1\}$：因为差值 $|f(x)-f(x\oplus e_i)|$ 是 1 而不是 2，系数多一个 4：
  $$\Inf_i(f) = 4 \sum_{a:\, a_i = 1} \widehat{f}(a)^2, \qquad I(f) = 4 \sum_{a} |a|\,\widehat{f}(a)^2 \ge 4 \Var(f).$$</li>
  <li><strong>单调函数的特技</strong>：若 $f$ 单调递增，令 $f$ 映射到 $\{\pm 1\}$ 时 $\Inf_i(f) = \widehat{f}(\{i\})$（仅看 1 阶傅里叶系数！）；映射到 $\{0,1\}$ 时 $\Inf_i(f) = -2\widehat{f}(e_i)$！</li>
</ul>
<p><strong>噪音算子 $T_\rho$（$\rho = 1 - 2\varepsilon \in [-1,1]$）</strong>：对输入每位独立以概率 $\varepsilon$ 翻转（即穿过 $\mathrm{BSC}(\varepsilon)$），令 $(T_\rho f)(x) = \mathbb{E}_{z \sim \Bern(\varepsilon)^n}[f(x \oplus z)]$。它在频域上是对角算子，把高阶（高频）系数指数压扁：</p>
$$\widehat{T_\rho f}(a) = \rho^{|a|}\,\widehat{f}(a) \qquad (|a| = \text{Hamming weight of } a).$$
<div class="intuition">为什么噪音会杀掉高频？以 $n$ 位奇偶校验 $\mathrm{PARITY}_n = \chi_{(1,\dots,1)}$ 为例，只要任意一位翻转输出就反转，高频特征标 $|a|=n$ 极度敏感，经过噪音后振幅衰减为 $\rho^n \to 0$；而常函数 $|a|=0$ 和独裁函数 $|a|=1$ 抗噪能力最强！</div>`,
        tip: String.raw`<strong>两套值域 $\{0,1\}$ vs $\{\pm 1\}$ 换算口诀</strong>：设 $g(x) = (-1)^{f(x)} = 1 - 2f(x)$（或 $2f(x)-1$），所有非零频系数满足 $|\widehat{g}(a)| = 2|\widehat{f}(a)|$，平方差 4 倍！做题前先看清题面值域是 $\{0,1\}$ 还是 $\{\pm 1\}$！`
      }
    ],
    questions: [
      {
        id: "q13-01",
        title: "布尔函数傅里叶系数六大核心变换恒等式",
        kind: "作业",
        source: "HW12 Q2",
        star: true,
        tags: ["DFT变换", "傅里叶系数", "方差", "必考计算"],
        statement: String.raw`对 $f: \{0,1\}^n \to \mathbb{R}$，约定 $\widehat{f}(a) = \mathbb{E}_x[f(x)\chi_a(x)]$。用 $\widehat{f}$ 表示下列六个量：<br>(1) $\widehat{g_s}(a)$，其中 $g_s(x) = f(x \oplus s)$；<br>(2) $\widehat{h_y}(a)$，其中 $h_y(x) = (-1)^{\langle x,y\rangle}f(x)$；<br>(3) $\widehat{f_i}(a)$，其中 $f_i(x) = f(x) - f(x \oplus e_i)$；<br>(4) $\widehat{g_k}(a)$，其中 $g_k(x_1,\dots,x_k) = f(x_1,\dots,x_k, 0,\dots,0)$；<br>(5) $\widehat{g_b}(a)$，其中 $g_b(x_1,\dots,x_k) = \mathbb{E}_{y \in \{0,1\}^{n-k}}[f(x, y)\chi_b(y)]$；<br>(6) $\Var[f(X)]$（$X \sim \Unif(\{0,1\}^n)$）。`,
        idea: String.raw`这 6 问把布尔 DFT 所有的代数操作（平移、调制、离散导数、限制变量、边缘平均、方差）一网打尽！全都可以直接把 $f(x) = \sum_c \widehat{f}(c)\chi_c(x)$ 代入，利用 $\chi_c(x \oplus s) = \chi_c(x)\chi_c(s)$ 和正交性一行得出！`,
        answer: String.raw`<ol>
  <li><strong>平移 $\leftrightarrow$ 乘相位</strong>：令 $u = x \oplus s$，则 $\widehat{g_s}(a) = \mathbb{E}_x[f(x\oplus s)\chi_a(x)] = \mathbb{E}_u[f(u)\chi_a(u\oplus s)] = \chi_a(s)\,\widehat{f}(a)$。</li>
  <li><strong>频移（调制）$\leftrightarrow$ 频域平移</strong>：$\widehat{h_y}(a) = \mathbb{E}_x[\chi_y(x)f(x)\chi_a(x)] = \mathbb{E}_x[f(x)\chi_{a \oplus y}(x)] = \widehat{f}(a \oplus y)$。</li>
  <li><strong>离散偏导 $f_i(x) = f(x) - f(x \oplus e_i)$</strong>：由 (1) 得 $\widehat{f_i}(a) = (1 - \chi_a(e_i))\widehat{f}(a) = (1 - (-1)^{a_i})\widehat{f}(a) = \begin{cases} 2\widehat{f}(a), & a_i = 1 \\ 0, & a_i = 0 \end{cases}$。（由此结合 Parseval 立刻得 $\Inf_i(f) = \mathbb{E}[f_i^2] = 4\sum_{a_i=1}\widehat{f}(a)^2$！）</li>
  <li><strong>固定后 $n-k$ 位为 0（切片）</strong>：代入 $f(x, 0) = \sum_{a \in \{0,1\}^k, b \in \{0,1\}^{n-k}} \widehat{f}(a, b)\chi_a(x)\underbrace{\chi_b(0)}_{=1} = \sum_{a \in \{0,1\}^k} \left(\sum_{b \in \{0,1\}^{n-k}} \widehat{f}(a, b)\right)\chi_a(x)$，比较系数立得
  $$\widehat{g_k}(a) = \sum_{b \in \{0,1\}^{n-k}} \widehat{f}(a, b).$$</li>
  <li><strong>对后 $n-k$ 位做傅里叶投影</strong>：代入 $f(x,y) = \sum_{c, d}\widehat{f}(c,d)\chi_c(x)\chi_d(y)$，对 $y$ 取期望利用正交性 $\mathbb{E}_y[\chi_d(y)\chi_b(y)] = \mathbf{1}_{d=b}$，立刻筛出 $d=b$，故 $g_b(x) = \sum_c \widehat{f}(c,b)\chi_c(x)$，即
  $$\widehat{g_b}(a) = \widehat{f}(a, b).$$</li>
  <li><strong>方差</strong>：$\mathbb{E}[f] = \widehat{f}(0)$，由 Parseval $\mathbb{E}[f^2] = \sum_a \widehat{f}(a)^2$，故
  $$\Var[f(X)] = \sum_{a \neq 0} \widehat{f}(a)^2. \quad \blacksquare$$</li>
</ol>`,
        note: String.raw`这 6 个公式非常美妙，建议和「互动实验室 ③」对照理解：尤其是 (3) 解释了为什么 $\{0,1\}$ 布尔函数的影响力公式里有一个系数 4！`
      },
      {
        id: "q13-02",
        title: "单调布尔函数的最大总影响力 & 平衡函数的极小最大影响力（Tribes）",
        kind: "作业",
        source: "HW12 Q1",
        star: true,
        tags: ["单调函数", "多数函数", "Tribes函数", "KKL定理"],
        statement: String.raw`对 $f: \{0,1\}^n \to \{0,1\}$：<br>(1) 寻找一个单调布尔函数 $f$ 使总影响力 $\sum_{i=1}^n \Inf_i(f)$ 最大，并证明。<br>(2) 寻找一个平衡布尔函数 $f$（$\Pr[f=1]=1/2$），使 $\max_i \Inf_i(f)$ 尽量小（可忽略常数系数）。`,
        idea: String.raw`(1) <strong>多数函数 $\mathrm{MAJ}_n$ 最大！</strong>单调意味着每条边只能从 0 变 1，按 Hamming 重量 $k = |x|$ 写出总影响力的精确求和表达式，发现 $f(x)$ 的系数恰为 $\frac{2k-n}{2^{n-1}}$——只需让所有 $2k > n$ 处取 1、$2k < n$ 处取 0 就逐点达到最大！<br>(2) <strong>Ben-Or & Linial 的 Tribes（部落）函数</strong>：把 $n$ 个变量分成 $m$ 个大小为 $w \approx \log_2 n - \log_2 \ln n$ 的部落，只要有一个部落全为 1 就输出 1！每个人的影响力仅为 $O\left(\frac{\log n}{n}\right)$（这已达到著名的 KKL 定理下界 $\Omega\left(\frac{\log n}{n}\right)$！）。`,
        answer: String.raw`<p><strong>(1) 单调最大总影响力：多数函数 $\mathrm{MAJ}_n$</strong></p>
<p>因为 $f$ 单调，对每个输入 $x$ 和下标 $i$：若 $x_i = 1$ 且 $f(x) \neq f(x \oplus e_i)$，必有 $f(x) = 1, f(x \oplus e_i) = 0$。将每条边 $(x \oplus e_i, x)$（其中 $x_i=1$）上的差值 $f(x) - f(x \oplus e_i) \in \{0,1\}$ 加起来：</p>
$$I(f) = \sum_{i=1}^n \Pr_x[f(x) \neq f(x \oplus e_i)] = \frac{1}{2^{n-1}} \sum_{i=1}^n \sum_{x:\,x_i=1} \bigl(f(x) - f(x \oplus e_i)\bigr).$$
<p>统计每个 $x \in \{0,1\}^n$ 在上式中的总系数：设 $|x| = k$（含 $k$ 个 1 和 $n-k$ 个 0），它在 $k$ 个 $x_i=1$ 的项里带 $+1$，在 $n-k$ 个 $x_j=0$ 的项里带 $-1$，故</p>
$$I(f) = \frac{1}{2^{n-1}} \sum_{x \in \{0,1\}^n} (2|x| - n)\,f(x).$$
<p>因为 $f(x) \in \{0,1\}$，要使上式最大，显然当且仅当对所有 $|x| > n/2$ 取 $f(x)=1$、对所有 $|x| < n/2$ 取 $f(x)=0$（$|x|=n/2$ 时系数为 0，任取且保持单调即可）！这正是<strong>多数函数 $\mathrm{MAJ}_n$</strong>，其最大总影响力为 $\frac{n}{2^{n-1}}\binom{n-1}{\lfloor (n-1)/2 \rfloor} = \Theta(\sqrt{n})$！</p>
<p><strong>(2) 平衡函数的极小最大影响力：$\mathrm{Tribes}_{w,m}$</strong></p>
<p>将 $n$ 个输入划分为 $m$ 个互不相交、大小均为 $w$ 的“部落” $T_1, \dots, T_m$（$mw \le n$），定义 $\mathrm{Tribes}(x) = \bigvee_{j=1}^m \bigwedge_{i \in T_j} x_i$。选 $w \approx \log_2 n - \log_2 \ln n$ 和 $m = \lfloor n/w \rfloor$，使得
$$\Pr[\mathrm{Tribes}(x) = 0] = (1 - 2^{-w})^m \approx \exp(-m 2^{-w}) \approx \frac{1}{2}$$
（可通过微调最后一个部落大小或单调翻点使之严格平衡 $\Pr[f=1]=1/2$）。任取某变量 $i \in T_1$，它能决定输出 $\iff$ 部落 $T_1$ 中其余 $w-1$ 位全为 1，且其余 $m-1$ 个部落都不是全 1，故
$$\Inf_i(f) = 2^{-(w-1)} (1 - 2^{-w})^{m-1} \approx 2 \cdot 2^{-w} \cdot \frac{1}{2} = 2^{-w} \approx \frac{\ln 2}{m} = \Theta\left(\frac{\log n}{n}\right)! \quad \blacksquare$$
</p>`,
        note: String.raw`<strong>KKL 定理（Kahn–Kalai–Linial）</strong>证明了对<strong>任何</strong>平衡布尔函数，必有 $\max_i \Inf_i(f) = \Omega(\frac{\log n}{n})$（不能像人们直觉猜的那样做到 $O(1/n)$！），所以 Tribes 构造在常数意义下已是最优！`
      },
      {
        id: "q13-03",
        title: "噪音算子 $T_\\rho$ 对傅里叶系数的作用（$\\{0,1\\}^n$ 与 $\\{\\pm 1\\}^n$ 两版本）",
        kind: "作业",
        source: "HW12 Q4",
        star: true,
        tags: ["噪音算子", "特征值", "独立期望"],
        statement: String.raw`(1) 对 $f: \{0,1\}^n \to \mathbb{R}$ 与 $\rho = 1 - 2\varepsilon$，定义 $T_\rho f(x) = \mathbb{E}_{z \sim \Bern(\varepsilon)^n}[f(x \oplus z)]$，求 $\widehat{T_\rho f}(a)$。<br>(2) 对 $f: \{\pm 1\}^n \to \mathbb{R}$ 与 $N_\rho(x)$（每位独立以概率 $\rho$ 保持 $x_i$，以 $1-\rho$ 均匀取 $\pm 1$），求 $\widehat{T_\rho f}(S)$。`,
        idea: String.raw`因为 $T_\rho$ 是线性的，只要算它作用在单个基函数 $\chi_a$（或 $x_S$）上的结果即可！坐标相互独立，直接把乘积的期望拆成各位期望的乘积！`,
        answer: String.raw`<p><strong>(1) $\{0,1\}^n$ 版本</strong>：将 $f(x \oplus z) = \sum_a \widehat{f}(a)\chi_a(x \oplus z) = \sum_a \widehat{f}(a)\chi_a(x)\chi_a(z)$ 代入并利用线性性：
$$(T_\rho f)(x) = \sum_{a \in \{0,1\}^n} \widehat{f}(a)\,\chi_a(x)\,\mathbb{E}_{z \sim \Bern(\varepsilon)^n}[\chi_a(z)].$$
因为 $z_1,\dots,z_n$ 相互独立且 $\mathbb{E}[(-1)^{z_i}] = (1-\varepsilon)\cdot 1 + \varepsilon\cdot(-1) = 1 - 2\varepsilon = \rho$，所以
$$\mathbb{E}_z[\chi_a(z)] = \prod_{i:\, a_i=1} \mathbb{E}[(-1)^{z_i}] = \rho^{|a|},$$
其中 $|a| = \sum_{i=1}^n a_i$ 为 $a$ 的汉明重量。比较傅里叶展开系数即得：
$$\widehat{T_\rho f}(a) = \rho^{|a|}\,\widehat{f}(a).$$
</p>
<p><strong>(2) $\{\pm 1\}^n$ 版本</strong>：对每位 $i$，当 $y \sim N_\rho(x)$ 时，$\mathbb{E}[y_i \mid x_i] = \rho \cdot x_i + (1-\rho)\cdot 0 = \rho x_i$。由各坐标独立性：
$$\mathbb{E}_{y \sim N_\rho(x)}[y_S] = \prod_{i \in S} \mathbb{E}[y_i \mid x_i] = \prod_{i \in S} (\rho x_i) = \rho^{|S|} x_S.$$
代入展开 $f(y) = \sum_S \widehat{f}(S) y_S$ 立得：
$$\widehat{T_\rho f}(S) = \rho^{|S|}\,\widehat{f}(S). \quad \blacksquare$$
</p>`,
        note: String.raw`两个模型其实是完全等价的！因为“以 $\rho$ 保持、以 $1-\rho$ 均匀重抽”等效于以概率 $\varepsilon = \frac{1-\rho}{2}$ 翻转该比特（$\rho = 1-2\varepsilon$）！`
      },
      {
        id: "q13-04",
        title: "用 Weil 界证明连续 Legendre 符号可以呈现任意给定比特串",
        kind: "作业",
        source: "HW12 Q3",
        star: true,
        tags: ["Legendre符号", "Weil界", "字符和", "有限域"],
        statement: String.raw`证明存在常数 $C_0, C_1$，使得对任意 $n \in \mathbb{N}$、素数 $p > 2^{C_0 n + C_1}$ 及任意 $(b_1,\dots,b_n) \in \{0,1\}^n$，存在 $x \in \mathbb{Z}_p$ 满足 $\left(\frac{x+i}{p}\right) = (-1)^{b_i}\ (\forall i = 1,\dots,n)$。（可用 Weil 界推论：对 $\mathbb{F}_p[x]$ 上无平方 $d$ 次多项式 $f$，$\left|\sum_{x \in \mathbb{Z}_p} \left(\frac{f(x)}{p}\right)\right| < d\sqrt{p}$。）`,
        idea: String.raw`想统计满足全部 $n$ 个符号条件的 $x$ 的个数 $N$，关键是写出<strong>指示函数</strong>！因为 $\left(\frac{x+i}{p}\right) \in \{\pm 1\}$（排除 $x+i \equiv 0$ 的至多 $n$ 个点），乘积 $\prod_{i=1}^n \frac{1 + (-1)^{b_i}\left(\frac{x+i}{p}\right)}{2}$ 恰好在命中时为 $1$、不命中时为 $0$！把它按二项式展开成 $2^n$ 项，主项是 $p/2^n$，其余 $2^n - 1$ 项全是无平方多项式的字符和，全用 Weil 界压死！`,
        answer: String.raw`<p>记目标符号 $s_i = (-1)^{b_i} \in \{+1,-1\}$，记排除集合 $E = \{-1,-2,\dots,-n\} \bmod p$（大小 $|E| \le n$）。对每个 $x \in \mathbb{Z}_p \setminus E$，考察指示和：</p>
$$I(x) = \prod_{i=1}^n \frac{1 + s_i \left(\frac{x+i}{p}\right)}{2} \in \{0, 1\},$$
<p>当且仅当对所有 $i=1,\dots,n$ 都有 $\left(\frac{x+i}{p}\right) = s_i$ 时 $I(x) = 1$！记合法解数为 $N = \sum_{x \in \mathbb{Z}_p \setminus E} I(x)$。对 $x \in E$，因每个因子在 $\{0, 1/2, 1\}$ 内，故 $0 \le I(x) \le 1$，因此 $N \ge \sum_{x \in \mathbb{Z}_p} I(x) - n$。</p>
<p>现在把 $I(x)$ 按子集 $\Theta \subseteq \{1,\dots,n\}$ 展开，并利用 Legendre 符号的<strong>完全积性</strong>：</p>
$$\sum_{x \in \mathbb{Z}_p} I(x) = \frac{1}{2^n} \sum_{\Theta \subseteq [n]} \left(\prod_{i \in \Theta} s_i\right) \sum_{x \in \mathbb{Z}_p} \left(\frac{\prod_{i \in \Theta} (x+i)}{p}\right).$$
<ul>
  <li><strong>$\Theta = \emptyset$ 主项</strong>：贡献 $\frac{p}{2^n}$。</li>
  <li><strong>$\Theta \neq \emptyset$ 误差项</strong>：当 $p > n$ 时，多项式 $f_\Theta(x) = \prod_{i \in \Theta}(x+i)$ 的根 $-i \bmod p$ 两两互异，因而是<strong>无平方（square-free）</strong>的 $|\Theta|$ 次多项式（$|\Theta| \le n$）。由 Weil 界推论，每一项绝对值不超过 $|\Theta|\sqrt{p} \le n\sqrt{p}$！</li>
</ul>
<p>所有 $2^n - 1$ 个非空子集误差相加，得：
$$N \ge \frac{p}{2^n} - \frac{2^n - 1}{2^n} \cdot n\sqrt{p} - n > \frac{p}{2^n} - n\sqrt{p} - n.$$
只要 $\sqrt{p} > (n+1)2^n$（例如取 $p > 2^{4n + 4}$，即 $C_0 = 4, C_1 = 4$），就有 $\frac{p}{2^n} > n\sqrt{p} + n$，从而 $N > 0$，必存在满足条件的 $x \in \mathbb{Z}_p$！$\blacksquare$</p>`,
        note: String.raw`这正是“傅里叶展开 + 伪随机性”的绝美展示：主项（零频 $\Theta=\emptyset$）给出期望值 $p/2^n$，非零频项由 Weil 界保证几乎相互抵消！`
      }
    ],
    cheats: [
      {
        title: "第 13 章 布尔 DFT 核心公式卡片",
        html: String.raw`<div class="formula-grid">
<div class="f-box"><h4>展开与 Parseval</h4><ul>
  <li>$\chi_a(x)=(-1)^{\langle a,x\rangle}$，$\widehat{f}(a)=\mathbb{E}_x[f(x)\chi_a(x)]$</li>
  <li>Parseval：$\mathbb{E}[f^2]=\sum_a \widehat{f}(a)^2$</li>
  <li>方差：$\Var(f)=\sum_{a\neq 0}\widehat{f}(a)^2$</li>
  <li>卷积：$\widehat{f*g}(a)=\widehat{f}(a)\widehat{g}(a)$</li>
</ul></div>
<div class="f-box"><h4>影响力与噪音算子</h4><ul>
  <li>$\{\pm 1\}$ 值域：$\Inf_i(f)=\sum_{S\ni i}\widehat{f}(S)^2$，$I(f)=\sum |S|\widehat{f}(S)^2 \ge \Var(f)$</li>
  <li>$\{0,1\}$ 值域：$\Inf_i(f)=4\sum_{a_i=1}\widehat{f}(a)^2$</li>
  <li>噪音算子：$\widehat{T_\rho f}(a) = \rho^{|a|}\widehat{f}(a)$（$\rho=1-2\varepsilon$）</li>
  <li>单调最大 $I(f)$：$\mathrm{MAJ}_n\ (\Theta(\sqrt{n}))$；平衡最小 $\max\Inf_i$：$\mathrm{Tribes}\ (\Theta(\frac{\log n}{n}))$</li>
</ul></div>
</div>`
      }
    ]
  },

  {
    id: "ch14",
    num: "14",
    group: "final",
    hwTag: "HW09 Q3–Q5 · HW10 Q1–Q3",
    title: "信源压缩、信道编码与假设检验",
    subtitle: "四种熵 · Kraft/Huffman · 典型集/Slepian–Wolf · BEC/BSC 容量 · 纠错码/RS码 · Neyman–Pearson",
    intro: String.raw`本章是信息论的巅峰应用：前半段讲<strong>信源压缩</strong>（去掉冗余，极限是熵 $H(X)$：Huffman 前缀码、典型集渐近压缩、通用压缩、Slepian–Wolf 分布式压缩）；后半段讲<strong>信道编码与假设检验</strong>（加入结构化冗余抵抗噪声，极限是信道容量 $C = \max I(X;Y)$：BEC/BSC、随机线性码、Gilbert–Varshamov 界、Reed–Solomon 码，以及最优统计检验 Neyman–Pearson 与错误指数权衡）。`,
    guide: {
      why: String.raw`一正一反两个工程奇迹：无损压缩极限为何恰好是 $H(X)$？噪声信道可靠传输的速率极限为何恰好是 $C = \max_{P_X} I(X;Y)$？如何判定样本来自 $P$ 还是 $Q$？`,
      links: String.raw`典型集概率界来自 Ch12 Hoeffding/Sanov；Reed–Solomon 码利用 Ch08 有限域多项式根数定理与 Ch09 HW06 的 MDS 性质；假设检验错误指数直接复用 Ch12 HW09 Q2 的指数倾斜！`,
      order: String.raw`先在「互动实验室 ①」亲手构建 Huffman 树验证 Kraft 和 → 理清“单次无损 vs 块渐近无损”两套压缩模型 → 吃透 HW09 Q3–5 与 HW10 Q1–3（期末重中之重！）。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=103" },
      { label: "Ch14 完整自学讲义", href: "assets/reference/ch14_information_theory_study_notes.pdf" },
      { label: "Ch14–15 详编讲义", href: "assets/reference/discrete_ch14_15.pdf" },
      { label: "HW09 解答", href: "assets/hw/HW09/HW09_solutions.pdf" },
      { label: "HW10 解答", href: "assets/hw/HW10/HW10_solution.pdf" }
    ],
    knowledge: [
      {
        id: "k14-01",
        title: "四种离散熵、Kraft 不等式与 Huffman 最优前缀码",
        tags: ["四种熵", "Kraft不等式", "Huffman编码", "前缀码"],
        body: String.raw`<p><strong>同一分布 $P$ 的四种熵（单调链 $H_\infty \le H_2 \le H \le H_0$）</strong>：</p>
<ul>
  <li><strong>最小熵</strong> $H_\infty(X) = -\log_2 \max_x P(x)$（最难猜中单次结果的下界，密码学提取随机性核心）；</li>
  <li><strong>二阶 Rényi 熵</strong> $H_2(X) = -\log_2 \sum_x P(x)^2$（碰撞概率 $-\log_2 \Pr[X=X']$）；</li>
  <li><strong>Shannon 熵</strong> $H(X) = -\sum_x P(x)\log_2 P(x)$（平均压缩长度极限）；</li>
  <li><strong>最大熵（Hartley 熵）</strong> $H_0(X) = \log_2 |\supp(P)|$（最坏情况固定长度编码所需比特数）。</li>
</ul>
<p><strong>无损变长编码层次</strong>：前缀码（即时码） $\subsetneq$ 唯一可译码 $\subsetneq$ 非奇异码。</p>
<p><strong>Kraft–McMillan 不等式</strong>：存在码长为 $\ell_1,\dots,\ell_m$ 的二元<strong>前缀码</strong>（乃至任意<strong>唯一可译码</strong>）$\iff$
$$\sum_{i=1}^m 2^{-\ell_i} \le 1.$$
</p>
<p><strong>香农单符号压缩界与 Huffman 编码</strong>：对任意唯一可译码，期望码长 $\mathbb{E}[L] \ge H(X)$（证明只需对 $Q(x) = 2^{-\ell(x)}/Z$ 套 Gibbs $D(P\|Q) \ge 0$ + Kraft $Z \le 1$！）。取 $\ell_i = \lceil -\log_2 P(x_i) \rceil$ 得 Shannon–Fano 码满足 $H(X) \le \mathbb{E}[L] < H(X) + 1$。<strong>Huffman 贪心算法</strong>（反复合并概率最小的两个节点）给出期望码长严格最小的二元前缀码，同样满足 $H(X) \le \mathbb{E}[L_{\mathrm{Huf}}] < H(X)+1$；对 $n$ 符号打包做块编码，每符号开销缩至 $H(X) + 1/n \to H(X)$！</p>`,
        tip: String.raw`<strong>高频辨析</strong>：Kraft 不等式对“唯一可译码”也成立（McMillan 定理），意味着非前缀的唯一可译码<strong>无法</strong>比最优前缀码得到更短的平均码长！但注意：仅满足“非奇异（单符号互异）”的码不受 Kraft 限制（如 $\{0, 1, 00\}$ 拼接后会歧义）。`
      },
      {
        id: "k14-02",
        title: "典型集（AEP）渐近压缩、通用压缩与 Slepian–Wolf",
        tags: ["典型集", "AEP", "通用压缩", "Slepian-Wolf"],
        body: String.raw`<p><strong>渐近均分性质（AEP）与典型集</strong>：对 i.i.d. 序列 $X^n \sim P^n$，按大数定律 $-\frac{1}{n}\log_2 P^n(X^n) = \frac{1}{n}\sum_{i=1}^n (-\log_2 P(X_i)) \to H(X)$。定义典型集
$$\mathcal{T}_\varepsilon^{(n)} = \Bigl\{x^n : 2^{-n(H(X)+\varepsilon)} \le P^n(x^n) \le 2^{-n(H(X)-\varepsilon)}\Bigr\}.$$
核心三性质：① $\Pr[X^n \in \mathcal{T}_\varepsilon^{(n)}] \ge 1 - 2^{-\Omega(n)}$；② $|\mathcal{T}_\varepsilon^{(n)}| \le 2^{n(H(X)+\varepsilon)}$；③ 只需对典型集编号，用 $n(H(X)+\varepsilon)$ 比特即可实现错误率指数趋零的<strong>渐近无损压缩</strong>！</p>
<ul>
  <li><strong>通用压缩器（Universal Compressor）</strong>：即使<strong>不知道</strong>源分布 $P$，因为“型”的总数只有多项式个 $(n+1)^{|\mathcal{X}|}$，可以先花 $O(|\mathcal{X}|\log n)$ 比特发送序列的经验型 $Q_{x^n}$，再花 $\lceil \log_2 |\mathcal{T}(Q_{x^n})| \rceil \le n H(Q_{x^n})$ 比特发送它在该型类中的编号！每符号平均码长 $H(Q_{x^n}) + O(\frac{\log n}{n}) \to H(P)$！</li>
  <li><strong>Slepian–Wolf 分布式压缩（HW09 Q4）</strong>：两个独立编码器分别只看到 $X^n$ 和 $Y^n$（彼此不通信！），统一交给联合解码器恢复 $(X^n, Y^n)$。令人震惊的是，只要码率满足
  $$\lambda_1 > H(X \mid Y), \quad \lambda_2 > H(Y \mid X), \quad \lambda_1 + \lambda_2 > H(X, Y),$$
  <strong>总码率只需 $H(X, Y)$，和联合编码完全一样省！</strong>（用随机分箱/随机哈希 + 联合典型集解码证明！）</li>
</ul>`,
        tip: String.raw`通用压缩的核心洞察：用 <strong>2-part code = “描述模型（型）” + “在模型内的索引”</strong>，因为型的数量是多项式级，描述模型的额外开销除以 $n$ 趋近于 $0$！`
      },
      {
        id: "k14-03",
        title: "信道容量、BEC/BSC、线性纠错码与 Reed–Solomon 码",
        tags: ["信道容量", "BEC", "BSC", "纠错码", "Reed-Solomon"],
        body: String.raw`<p><strong>离散无记忆信道 $W = P_{Y|X}$ 的香农容量</strong>：
$$C = \max_{P_X} I(X; Y) = \min_{Q_Y} \max_{P_X} D(P_{Y|X} \| Q_Y \mid P_X).$$
香农信道编码定理：任何速率 $R < C$ 都存在纠错码使错误概率 $2^{-\Omega(n)} \to 0$；任何 $R > C$ 必由 Fano 不等式 + DPI 推出错误率无法趋零！</p>
<div class="table-wrap"><table><thead><tr><th>典型信道</th><th>噪声模型</th><th>最优输入分布</th><th>信道容量 $C$（bit/use）</th></tr></thead><tbody>
<tr><td><strong>二元擦除信道 $\mathrm{BEC}(p)$</strong></td><td>以 $p$ 擦除为 $?$，以 $1-p$ 无损</td><td>均匀 $\Bern(1/2)$</td><td>$C_{\mathrm{BEC}} = 1 - p$</td></tr>
<tr><td><strong>二元对称信道 $\mathrm{BSC}(p)$</strong></td><td>以 $p$ 翻转比特，以 $1-p$ 不变</td><td>均匀 $\Bern(1/2)$</td><td>$C_{\mathrm{BSC}} = 1 - h_2(p)$</td></tr>
<tr><td><strong>Z 信道（HW09 Q5）</strong></td><td>$0\to 0$ 确定，$1\to 0/1$ 各 $1/2$</td><td>$P^*(1) = 2/5$</td><td>$C = \log_2(5/4) \approx 0.3219$</td></tr>
</tbody></table></div>
<p><strong>代数纠错码与距离界（$[\ell, n, d]_q$-码：块长 $\ell$，信息长 $n$，最小汉明距离 $d$）</strong>：</p>
<ul>
  <li><strong>纠错 vs 检错能力</strong>：最小距离 $d$ 能检测至多 $d-1$ 个错误，能<strong>唯一纠正至多 $\lfloor (d-1)/2 \rfloor$ 个错误</strong>（或 $d-1$ 个擦除！）。</li>
  <li><strong>Singleton 上界</strong>：$d \le \ell - n + 1$（达到等号的码叫 <strong>MDS 码</strong>！）。</li>
  <li><strong>Reed–Solomon 码（达到 Singleton 界的 MDS 码！）</strong>：选有限域 $\mathbb{F}_q$（$q \ge \ell$）和 $\ell$ 个互异求值点 $\alpha_1,\dots,\alpha_\ell$。把消息 $(m_0,\dots,m_{n-1}) \in \mathbb{F}_q^n$ 视为次数 $< n$ 的多项式 $f(x) = \sum_{j=0}^{n-1} m_j x^j$，编码为求值向量 $(f(\alpha_1),\dots,f(\alpha_\ell)) \in \mathbb{F}_q^\ell$！因任意两个不同的 $< n$ 次多项式至多在 $n-1$ 个点重合，汉明距离至少为 $\ell - (n-1) = \ell - n + 1$，精确达到 Singleton 上界！</li>
</ul>`,
        tip: String.raw`<strong>随机线性码为何能达到 BEC 容量 $1-p$？</strong>编码为 $E(w) = Gw$（$G \in \mathbb{F}_2^{\ell \times n}$ 随机）。收到未擦除的 $k \approx (1-p)\ell$ 个位置等价于解线性方程组 $G_S w = y_S$；只要 $k > n + \Omega(n)$，随机子矩阵 $G_S$ 满列秩的概率为 $1 - 2^{-\Omega(n)}$，高斯消元即可唯一解出 $w$！`
      }
    ],
    questions: [
      {
        id: "q14-01",
        title: "给定均值 $\\mu$ 时自然数分布的最大熵（几何分布最优）",
        kind: "作业",
        source: "HW09 Q3",
        star: true,
        tags: ["最大熵", "几何分布", "KL非负性"],
        statement: String.raw`设 $L$ 是取值于 $\mathbb{N}$ 且期望 $\mathbb{E}[L] = \mu$ 的随机变量。求 $H(L)$ 的最大可能值，并指出达到最大熵的分布。`,
        idea: String.raw`遇到“给定约束求最大熵”，<strong>直接猜目标分布 $G$（几何分布）然后算 $D(P \| G) \ge 0$</strong>！这是信息论里比拉格朗日乘数更严格、一步出全局唯一极大值的神仙技巧！`,
        answer: String.raw`<p><strong>情形 A：$\mathbb{N} = \{0, 1, 2, \dots\},\ \mu \ge 0$</strong></p>
<p>构造均值为 $\mu$ 的几何分布 $G(k) = \frac{1}{1+\mu}\left(\frac{\mu}{1+\mu}\right)^k\ (k \ge 0)$。对任意均值同为 $\mu$ 的分布 $P$，由 KL 散度非负性：</p>
$$0 \le D_2(P \| G) = -H(P) - \sum_{k=0}^\infty P(k)\log_2 G(k).$$
<p>展开第二项（关键：$\log_2 G(k)$ 是关于 $k$ 的<strong>线性函数</strong>！故只依赖均值 $\sum k P(k) = \mu$！）：
$$-\sum_{k=0}^\infty P(k)\log_2 G(k) = \log_2(1+\mu) + \mu \log_2\frac{1+\mu}{\mu} = (1+\mu)\log_2(1+\mu) - \mu\log_2\mu.$$
因此 $H(P) \le (1+\mu)\log_2(1+\mu) - \mu\log_2\mu$，当且仅当 $P = G$ 时取等！</p>
<p><strong>情形 B：若约定 $\mathbb{N} = \{1, 2, \dots\},\ \mu \ge 1$</strong>：令 $L' = L - 1$，平移不改熵，最大熵分布为 $P(L=k) = \frac{1}{\mu}(1-\frac{1}{\mu})^{k-1}$，最大熵为 $\mu\log_2\mu - (\mu-1)\log_2(\mu-1)$。$\blacksquare$</p>`,
        note: String.raw`考试遇到 $\mathbb{N}$ 是否含 $0$ 歧义时，注明约定即可；用 $D(P\|G) \ge 0$ 证最大熵同样适用于“有限集最大熵=均匀分布”和“固定方差连续最大熵=高斯分布”！`
      },
      {
        id: "q14-02",
        title: "用线性压缩器构造达到容量 $1 - h_2(p)$ 的 BSC($p$) 信道码",
        kind: "作业",
        source: "HW10 Q1",
        star: true,
        tags: ["BSC", "线性压缩", "信道编码", "校验矩阵"],
        statement: String.raw`(1) 对 $\Bern(p)^n\ (p < 1/2)$，最优渐近压缩率 $\alpha^*$ 是多少？限制压缩映射 $f: \mathbb{F}_2^n \to \mathbb{F}_2^m$ 为线性映射时 $\alpha^*$ 变吗？<br>(2) 已知存在高效的线性压缩/解压 $(f, g)$，请据此构造用于 $\mathrm{BSC}(p)$ 的信道编码 $(E, D)$，使错误率 $e^{-\Theta(n)}$ 且码率 $n/\ell$ 任意逼近 $1 - h_2(p)$！`,
        idea: String.raw`<strong>把线性压缩矩阵 $f$ 当成纠错码的校验矩阵 $H$！</strong>只要让所有合法码字落在核空间 $\ker f$（即 $f(E(w)) = 0$），接收字 $Y = E(w) \oplus Z$ 乘上 $f$ 后，消息部分自动消零：$f(Y) = f(E(w)) \oplus f(Z) = f(Z)$！直接拿解压器 $g(f(Y))$ 就能把噪声 $Z$ 完整解压出来，异或回去即得原码字！`,
        answer: String.raw`<p><strong>(1) 压缩极限</strong>：$\alpha^* = h_2(p)$；限制 $f(x) = Hx$ 为 $\mathbb{F}_2$-线性映射时，<strong>$\alpha^*$ 不变，仍为 $h_2(p)$</strong>！证明：取 $m = \lceil (h_2(p)+\varepsilon)n \rceil$ 和随机矩阵 $H \in \mathbb{F}_2^{m \times n}$，对任意两不同典型串 $z \neq z'$，碰撞概率 $\Pr_H[Hz = Hz'] = 2^{-m}$，联合界得期望错误率 $\le \Pr[Z \notin \mathcal{T}_\delta] + |\mathcal{T}_\delta| 2^{-m} \le e^{-c_1 n} + 2^{-\varepsilon n/2}$。</p>
<p><strong>(2) 从线性源压缩构造 BSC 信道码</strong>：任取目标码率 $R < 1 - h_2(p)$，选 $\varepsilon > 0$ 使 $R < 1 - h_2(p) - \varepsilon$。取块长 $\ell$ 上码率为 $m/\ell \approx h_2(p)+\varepsilon$ 的满行秩线性压缩器 $f: \mathbb{F}_2^\ell \to \mathbb{F}_2^m$ 及其解压器 $g$（失败率 $\le e^{-c\ell}$）。</p>
<ul>
  <li>补齐线性映射 $s: \mathbb{F}_2^\ell \to \mathbb{F}_2^{\ell - m}$，使 $T(x) = (f(x), s(x))$ 为可逆线性变换。令消息长 $n = \lfloor R\ell \rfloor \le \ell - m$。</li>
  <li><strong>编码器 $E(w)$</strong>：令 $E(w) = T^{-1}(0^m, (w, 0^{\ell-m-n}))$，从而<strong>必有 $f(E(w)) = 0$</strong> 且 $s(E(w))$ 前 $n$ 位为 $w$！</li>
  <li><strong>译码器 $D(y)$</strong>：收到 $y = E(w) \oplus Z$（其中噪声 $Z \sim \Bern(p)^\ell$），依次算：
  $$u = f(y) = f(E(w)) \oplus f(Z) = f(Z), \qquad \hat{z} = g(u), \qquad \hat{x} = y \oplus \hat{z},$$
  输出 $s(\hat{x})$ 的前 $n$ 位！</li>
</ul>
<p><strong>正确性</strong>：只要 $g(f(Z)) = Z$（与消息 $w$ 无关，发生概率 $\ge 1 - e^{-c\ell}$），就有 $\hat{x} = E(w)$，从而 $D(Y) = w$！因此任意 $R < 1 - h_2(p)$ 均可达到，码率上确界即信道容量 $C_{\mathrm{BSC}} = 1 - h_2(p)$！$\blacksquare$</p>`,
        note: String.raw`这个构造揭示了信息论最深刻的对偶：<strong>线性信源压缩（求伴随式 syndrome）与加性噪声信道纠错本质上是同一枚硬币的两面！</strong>`
      },
      {
        id: "q14-03",
        title: "纠错码存在性：随机选码 vs 贪心 Gilbert–Varshamov 界",
        kind: "作业",
        source: "HW10 Q2",
        tags: ["纠错码", "汉明球", "Gilbert-Varshamov", "随机编码"],
        statement: String.raw`证明存在常数 $\alpha$（如 $\alpha = 5$），当 $\ell > 2d$ 时：<br>(1) 若 $\ell \ge 2n + \alpha d \ln(\ell/d)$，存在 $[\ell, n, d]_2$-纠错码；<br>(2) 若 $\ell \ge n + \alpha d \ln(\ell/d)$，同样存在 $[\ell, n, d]_2$-纠错码。`,
        idea: String.raw`为什么 (1) 系数是 $2n$，而 (2) 降到了 $n$？<br>• (1) 用<strong>随机选码 + 对全部 $\binom{2^n}{2} \approx 2^{2n}$ 对消息做联合界</strong>，所以付出 $2n$！<br>• (2) 用<strong>贪心选码（Gilbert–Varshamov 覆盖论证）</strong>：每次选一个距所有已选码字 $\ge d$ 的点，终止时半径 $d-1$ 的汉明球必覆盖整个 $\{0,1\}^\ell$，直接得 $|C| \ge 2^\ell / V(\ell, d-1)$，只付出 $n$！`,
        answer: String.raw`<p>记半径 $d-1$ 的汉明球体积 $V(\ell, d-1) = \sum_{j=0}^{d-1} \binom{\ell}{j}$。因为 $t = d/\ell < 1/2$，标准熵界给出 $V(\ell, d-1) \le 2^{\ell h_2(d/\ell)}$。利用 $h_2(t) \le t \log_2(e/t)$ 且 $\ln(\ell/d) > \ln 2$，得 $\ell h_2(d/\ell) \le c_0 d \ln(\ell/d)$（其中 $c_0 < 3.53 < 5$），统一取 $\alpha = 5$：</p>
<ul>
  <li><strong>(1) 随机编码</strong>：为每个 $u \in \{0,1\}^n$ 独立均匀选 $E(u) \in \{0,1\}^\ell$。每对不同消息碰撞（距离 $< d$）的概率为 $V(\ell, d-1)/2^\ell$，期望坏对数为
  $$\binom{2^n}{2}\frac{V(\ell,d-1)}{2^\ell} < 2^{2n - 1 - \ell + c_0 d \ln(\ell/d)} < 1.$$
  故存在坏对数为 0 的好码！</li>
  <li><strong>(2) 贪心 Gilbert–Varshamov 构造</strong>：不断往码集 $C$ 中加入距已有码字都 $\ge d$ 的向量直到不能再加。终止时全空间被以 $C$ 为中心、半径 $d-1$ 的汉明球完全覆盖，故
  $$|C|\, V(\ell, d-1) \ge 2^\ell \implies \log_2 |C| \ge \ell - c_0 d \ln(\ell/d) \ge n.$$
  取其中 $2^n$ 个码字即得 $[\ell, n, d]_2$ 码！$\blacksquare$</li>
</ul>`,
        note: String.raw`对比两个界：Gilbert–Varshamov 界告诉我们渐近可达码率 $R \ge 1 - h_2(\delta)$（相对距离 $\delta = d/\ell$），而简单的随机选码联合界只能给到 $R \ge \frac{1}{2}(1 - h_2(\delta))$。`
      },
      {
        id: "q14-04",
        title: "假设检验三部曲：似然比充分性、Neyman–Pearson 引理与错误指数边界",
        kind: "作业",
        source: "HW10 Q3",
        star: true,
        tags: ["假设检验", "Neyman-Pearson", "似然比", "Chernoff-Stein"],
        statement: String.raw`给定有限空间 $\Omega$ 上两分布 $P, Q$，区分器 $D: \Omega \to \{0,1\}$ 的假阳性 $\varepsilon_{\mathrm{FP}} = \Pr_P[D(X)=1]$，假阴性 $\varepsilon_{\mathrm{FN}} = \Pr_Q[D(X)=0]$，似然比 $L(x) = \ln\frac{Q(x)}{P(x)}$。<br>(1) 证明任意区分器都可化为仅依赖 $L(X)$ 的区分器 $D'(L(X))$。<br>(2) 证明最优区分器必为似然比阈值检验 $D_{\tau, \theta}$（Neyman–Pearson 引理）。<br>(3) 对 $n$ 次独立观测区分 $P^n$ 与 $Q^n$，确定 $(\varepsilon_{\mathrm{FP}} \le e^{-n\alpha}, \varepsilon_{\mathrm{FN}} \le e^{-n\beta})$ 的精确可达 $(\alpha, \beta)$ 边界！`,
        idea: String.raw`(1) 把相同似然比 $L(x)=t$ 的点合并，按权重 $(P+Q)$ 取平均接受概率；(2) 利用 $(a_{\tau,\theta}(x) - a(x))(Q(x) - e^\tau P(x)) \ge 0$ 逐点同号一键证明；(3) 定义倾斜分布 $P_\lambda \propto P^{1-\lambda}Q^\lambda$（$\lambda \in (0,1)$），上界用指数 Markov，下界（不可改进性）在 $P_\lambda^n$ 的典型集上同时夹逼 $P^n$ 和 $Q^n$！`,
        answer: String.raw`<p><strong>(1) 充分性</strong>：记 $a(x) = \Pr[D(x)=1]$。对每个取值 $t$，令 $A_t = \{x : L(x) = t\}$，定义 $a'(t) = \frac{\sum_{x\in A_t}(P(x)+Q(x))a(x)}{\sum_{x\in A_t}(P(x)+Q(x))}$。因为在 $A_t$ 上恒有 $Q(x) = e^t P(x)$，比例固定，故对 $P$ 和 $Q$ 分别求和都保持 $\varepsilon_{\mathrm{FP}}$ 与 $\varepsilon_{\mathrm{FN}}$ 严格不变！</p>
<p><strong>(2) Neyman–Pearson 引理</strong>：给定任意区分器 $a(x)$，选阈值 $\tau$ 与随机化概率 $\theta \in [0,1]$ 使阈值检验 $a_{\tau,\theta}$ 满足 $\sum_x P(x)a_{\tau,\theta}(x) = \sum_x P(x)a(x)$。记 $c = e^\tau$，注意到对<strong>每一个 $x$</strong>：
<br>• 若 $Q(x) > cP(x)$（即 $L(x)>\tau$），$a_{\tau,\theta}(x) = 1 \ge a(x)$；
<br>• 若 $Q(x) < cP(x)$（即 $L(x)<\tau$），$a_{\tau,\theta}(x) = 0 \le a(x)$；
<br>故乘积 $(a_{\tau,\theta}(x) - a(x))(Q(x) - cP(x)) \ge 0$ 恒成立！对全空间求和，因为 $\sum P(x)(a_{\tau,\theta}-a)=0$，立得 $\sum Q(x) a_{\tau,\theta}(x) \ge \sum Q(x) a(x)$，即 $\varepsilon_{\mathrm{FN}}(D_{\tau,\theta}) \le \varepsilon_{\mathrm{FN}}(D)$！</p>
<p><strong>(3) $n$ 次观测的精确错误指数边界</strong>：设共同支撑 $S = \supp(P) \cap \supp(Q)$ 非空（同支撑时 $P(S)=Q(S)=1$）。对 $\lambda \in (0,1)$，定义指数倾斜分布 $P_\lambda(x) = \frac{P(x)^{1-\lambda}Q(x)^\lambda}{Z_\lambda}$，令
$$A_\lambda = D_{\mathrm{KL}}(P_\lambda \| P), \qquad B_\lambda = D_{\mathrm{KL}}(P_\lambda \| Q).$$
<strong>结论</strong>：当 $P, Q$ 同支撑时，非平凡可达边界曲线恰为参数曲线
$$(\alpha, \beta) = \bigl(D_{\mathrm{KL}}(P_\lambda \| P),\ D_{\mathrm{KL}}(P_\lambda \| Q)\bigr), \qquad \lambda \in (0, 1)$$
（端点分别为 $(0, D(P\|Q))$ 与 $(D(Q\|P), 0)$，对应 Chernoff–Stein 引理！若支撑不完全相同，还需并上两条无界带 $[0, -\ln P(S)] \times [0,\infty)$ 和 $[0,\infty) \times [0, -\ln Q(S)]$）。
<br>• <em>可达性</em>：取阈值 $t_\lambda = \mathbb{E}_{P_\lambda}[L(X)]$ 和检验 $D_n = \mathbf{1}\{\sum L(X_i) \ge n t_\lambda\}$，用指数 Markov（参数 $\lambda$ 与 $1-\lambda$）直接得 $\varepsilon_{\mathrm{FP}} \le e^{-n A_\lambda}$ 与 $\varepsilon_{\mathrm{FN}} \le e^{-n B_\lambda}$！
<br>• <em>不可改进性</em>：在 $P_\lambda^n$ 下取典型集 $T_{n,\eta}$ 满足 $P_\lambda^n(T_{n,\eta}) \to 1$ 且其上 $P_\lambda^n \le e^{n(A_\lambda+\eta)} P^n$ 及 $P_\lambda^n \le e^{n(B_\lambda+\eta)} Q^n$，于是对任意检验有 $P_\lambda^n(T_{n,\eta}) \le e^{n(A_\lambda+\eta)}\varepsilon_{\mathrm{FP}} + e^{n(B_\lambda+\eta)}\varepsilon_{\mathrm{FN}}$，故不可能同时 $\alpha > A_\lambda$ 且 $\beta > B_\lambda$！$\blacksquare$</p>`,
        note: String.raw`<strong>特例速记（Chernoff 信息）</strong>：当令 $\alpha = \beta$ 时，最优总错误率指数为 $C(P,Q) = -\min_{\lambda \in [0,1]} \ln \sum_x P(x)^{1-\lambda}Q(x)^\lambda = D(P_{\lambda^*}\|P) = D(P_{\lambda^*}\|Q)$！`
      }
    ],
    cheats: [
      {
        title: "第 14 章 编码与假设检验终极公式卡",
        html: String.raw`<ul>
  <li>四种熵：$H_\infty(X) \le H_2(X) \le H(X) \le H_0(X) = \log_2|\supp|$。</li>
  <li>Kraft：前缀码/唯一可译码 $\iff \sum 2^{-\ell_i} \le 1$；Huffman 满足 $H(X) \le \mathbb{E}[L] < H(X)+1$。</li>
  <li>Slepian–Wolf 速率域：$\lambda_1 > H(X|Y),\ \lambda_2 > H(Y|X),\ \lambda_1+\lambda_2 > H(X,Y)$。</li>
  <li>容量：$C_{\mathrm{BEC}} = 1-p$；$C_{\mathrm{BSC}} = 1-h_2(p)$；极小极大 $C = \max_{P_X} I(X;Y) = \min_{Q_Y}\max_{P_X} D(W\|Q_Y|P_X)$。</li>
  <li>纠错码：Singleton 上界 $d \le \ell - n + 1$（Reed–Solomon 取等）；GV 存在界 $R \ge 1 - h_2(d/\ell)$。</li>
  <li>假设检验边界：$(\alpha,\beta) = (D_{\mathrm{KL}}(P_\lambda \| P), D_{\mathrm{KL}}(P_\lambda \| Q))$，$P_\lambda \propto P^{1-\lambda}Q^\lambda$。</li>
</ul>`
      }
    ]
  }
);
