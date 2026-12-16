/* ==========================================================================
   data/ch15_17.js — Ch15 马尔可夫链与 MCMC · Ch16 图论基础与谱性质 · Ch17 概率方法
   期末核心第三模块（完整覆盖 HW11 Q1–Q6, discrete_ch14_15.tex 及 Ch16–17 总讲义大纲）
   ========================================================================== */
window.CONTENT = window.CONTENT || [];

window.CONTENT.push(
  {
    id: "ch15",
    num: "15",
    group: "final",
    hwTag: "HW11 Q1–Q6",
    title: "马尔可夫链、MCMC 与混合时间",
    subtitle: "不可约与无周期 · 平稳分布与细致平衡 · 随机游走 · Metropolis–Hastings · 耦合与混合时间",
    intro: String.raw`马尔可夫链是“下一步只看现在、不看过去”的随机过程。本章从一步转移矩阵 $P$ 出发，回答三大核心问题：① 长期分布是否收敛到唯一平稳分布 $\pi$？（不可约 + 无周期）；② 如何反向构造链去采样任意复杂目标分布 $\pi$？（MCMC 与细致平衡）；③ 究竟要走多少步才能接近平稳？（混合时间 $t_{\mathrm{mix}}$ 与耦合方法 Coupling）。`,
    guide: {
      why: String.raw`面对 $C^n$ 种图染色或高维物理系统，穷举计算概率分布是不可能的。MCMC 构造一条平稳分布恰好为目标 $\pi$ 的马尔可夫链，只要混合时间够短（多项式步），随机走几步就等效于精确采样！`,
      links: String.raw`总变差距离 $\Delta_{\mathrm{TV}}$ 与 Ch11 Pinsker 直接相连；特征值与谱隙将与 Ch16 图的谱性质无缝对接；超立方体随机游走与 Ch13 噪音算子同源！`,
      order: String.raw`先去「互动实验室 ④ 马尔可夫链」对比 $C_6$ 普通游走（震荡不收敛）和 Lazy 游走（迅速混合）→ 熟记细致平衡与最优耦合引理 → 完整攻克 HW11 Q1–Q6！`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=117" },
      { label: "Ch14–15 详编讲义", href: "assets/reference/discrete_ch14_15.pdf" },
      { label: "HW11 原题", href: "assets/hw/HW11/HW11.pdf" }
    ],
    knowledge: [
      {
        id: "k15-01",
        title: "不可约性、周期性、平稳分布与收敛定理",
        tags: ["平稳分布", "不可约", "无周期", "收敛定理"],
        body: String.raw`<p>在有限状态空间 $\Omega$ 上，转移矩阵（马尔可夫核）$P$ 满足每行非负且和为 $1$（行随机矩阵），分布按行向量右乘演化：$\mu_t = \mu_0 P^t$。</p>
<ul>
  <li><strong>不可约（Irreducible）</strong>：任意两状态 $x, y$ 之间都存在 $t \ge 0$ 使 $P^t(x,y) > 0$（有向转移图强连通）。</li>
  <li><strong>周期（Period）</strong>：$T(x) = \gcd\{t \ge 1 : P^t(x,x) > 0\}$；不可约链所有状态周期相同。若 $T = 1$ 称<strong>无周期（Aperiodic）</strong>。<strong>Lazy 技巧</strong>：令 $P_{\mathrm{lazy}} = \frac{1}{2}(I + P)$，立刻给每个点加上 $\ge 1/2$ 自环，保证无周期且不改变平稳分布 $\pi$！</li>
  <li><strong>平稳分布（Stationary Distribution）</strong>：满足 $\pi P = \pi$ 的概率分布。<strong>有限不可约链必存在唯一平稳分布 $\pi$</strong>，且恰好等于首次返回期望时间的倒数：
  $$\pi(x) = \frac{1}{\mathbb{E}_x[T_x^+]}.$$</li>
  <li><strong>收敛基本定理</strong>：若有限链<strong>不可约且无周期</strong>，则对任意初态 $x$，
  $$\lim_{t \to \infty} P^t(x, \cdot) = \pi \quad \text{（且以指数速度收敛！）}.$$
  如果<strong>有周期 $T > 1$</strong>（如二分图上的随机游走），$P^t$ 本身振荡不收敛，但时间平均（Cesàro 平均）仍收敛到 $\pi$（见 HW11 Q1）！</li>
</ul>`,
        tip: String.raw`<strong>高频例子平稳分布一眼秒算</strong>：<br>• 无向连通图 $G$ 上的简单随机游走：$\pi(v) = \frac{\deg(v)}{2|E|}$（正则图上为均匀分布）；<br>• Ehrenfest 球盒模型（$N$ 球两盒）：$\pi(k) = \binom{N}{k}2^{-N}$；<br>• 生灭链（相邻转移 $p_i, q_{i+1}$）：用细致平衡递推 $\pi(k) = \pi(0)\prod_{j=0}^{k-1} \frac{p_j}{q_{j+1}}$！`
      },
      {
        id: "k15-02",
        title: "细致平衡（可逆性）与 MCMC（Metropolis–Hastings）",
        tags: ["细致平衡", "可逆链", "MCMC", "Metropolis-Hastings"],
        body: String.raw`<p><strong>细致平衡方程（Detailed Balance）</strong>：若分布 $\pi$ 满足对所有 $x, y \in \Omega$，</p>
$$\pi(x) P(x, y) = \pi(y) P(y, x),$$
<p>则称链关于 $\pi$ <strong>可逆（Reversible）</strong>。对 $x$ 求和立得 $\sum_x \pi(x)P(x,y) = \pi(y)\sum_x P(y,x) = \pi(y)$，故<strong>细致平衡是平稳分布的强充分条件</strong>（直观：任意两点间的净概率流为零！）。</p>
<p><strong>Metropolis–Hastings 算法（反向设计 MCMC 采样器）</strong>：已知目标分布 $\pi(x) \propto w(x)$（<strong>甚至不需要知道归一化常数 $Z = \sum w(x)$！</strong>）和任意不可约提议核 $Q(x, y)$：</p>
<ol>
  <li>在当前状态 $x$，按提议核 $Q(x, \cdot)$ 随机抽取候选状态 $y$；</li>
  <li>以<strong>接受概率</strong>
  $$\alpha(x, y) = \min\left(1,\ \frac{\pi(y) Q(y, x)}{\pi(x) Q(x, y)}\right) = \min\left(1,\ \frac{w(y) Q(y, x)}{w(x) Q(x, y)}\right)$$
  跳转到 $y$，否则停留在 $x$！</li>
</ol>
<div class="proof-box"><strong>验证细致平衡仅需 1 行</strong>（对 $x \neq y$）：
$$\pi(x) P(x,y) = \pi(x) Q(x,y) \min\left(1, \frac{\pi(y)Q(y,x)}{\pi(x)Q(x,y)}\right) = \min\bigl(\pi(x)Q(x,y),\ \pi(y)Q(y,x)\bigr),$$
关于 $(x,y)$ 完全对称！故 $\pi$ 必为平稳分布！当 $Q$ 对称时退化为 Metropolis 算法 $\alpha(x,y) = \min(1, w(y)/w(x))$。</div>`,
        tip: String.raw`<strong>避坑</strong>：平稳分布 $\pi P = \pi$ <strong>不一定</strong>满足细致平衡！反例：3-环上的单向顺时针游走（$0\to 1\to 2\to 0$），均匀分布 $\pi=(1/3,1/3,1/3)$ 是平稳分布，但 $\pi(0)P(0,1)=1/3 \neq 0 = \pi(1)P(1,0)$，不可逆！`
      },
      {
        id: "k15-03",
        title: "混合时间 $t_{\\mathrm{mix}}(\\varepsilon)$ 与耦合引理（Coupling Lemma）",
        tags: ["混合时间", "耦合", "Coupling", "总变差距离"],
        body: String.raw`<p>衡量 $t$ 步后与平稳分布的最坏差距：
$$d(t) = \max_{x \in \Omega} \Delta_{\mathrm{TV}}\bigl(P^t(x, \cdot),\ \pi\bigr), \qquad t_{\mathrm{mix}}(\varepsilon) = \min\{t : d(t) \le \varepsilon\}, \qquad t_{\mathrm{mix}} := t_{\mathrm{mix}}(1/4).$$
</p>
<p><strong>耦合（Coupling）</strong>是把两个同核马尔可夫链 $(X_t, Y_t)$ 放到同一个概率空间里联合演化，使它们各自的边缘演化都服从 $P$，且一旦相遇 $X_\tau = Y_\tau$ 之后永远粘在一起（$X_t = Y_t, \forall t \ge \tau$）。</p>
<p><strong>核心工具——耦合不等式（Coupling Lemma）</strong>：对任意分布 $\mu, \nu$ 的任意耦合 $(X, Y)$，都有
$$\Delta_{\mathrm{TV}}(\mu, \nu) \le \Pr[X \neq Y]$$
（而且存在<strong>最优耦合</strong>取到等号！）。将 $Y_0 \sim \pi$（于是永远 $Y_t \sim \pi$），记相遇时间 $\tau_{\mathrm{couple}} = \min\{t : X_t = Y_t\}$，立刻把抽象的总变差距离转化为直观的<strong>相遇概率</strong>：
$$d(t) \le \max_{x, y} \Pr_{x,y}[\tau_{\mathrm{couple}} > t] \le \frac{\max_{x,y} \mathbb{E}[\tau_{\mathrm{couple}}]}{t} \quad \text{（Markov 界！）}.$$
</p>
<div class="example-box"><strong>两大经典混合时间</strong>：<br>• <strong>$n$ 维超立方体 $\{0,1\}^n$ 上的 Lazy 随机游走</strong>：每次随机选一维 $i \in [n]$，把两链的第 $i$ 位同时置为同一个均匀随机比特！一旦全部 $n$ 维都被选过至少一次，两链必完全重合——这恰好是<strong>集卡问题（Coupon Collector）</strong>！故 $t_{\mathrm{mix}} = \Theta(n \log n)$！<br>• <strong>$n$-环 $C_n$ 上的 Lazy 随机游走</strong>：每次掷币决定移动 $X_t$ 还是 $Y_t$（另一条不动），两链距离做 $\mathbb{Z}$ 上无偏游走直到撞到 $0$ 或 $n$，期望相遇时间 $\le n^2/4$，故 $t_{\mathrm{mix}} = \Theta(n^2)$！</div>`,
        tip: String.raw`<strong>为什么规定 $t_{\mathrm{mix}} = t_{\mathrm{mix}}(1/4)$ 就够了？</strong>由 HW11 Q5 的次可乘性 $\bar{d}(s+t) \le \bar{d}(s)\bar{d}(t)$ 和 $d(t) \le \bar{d}(t) \le 2d(t)$，一旦跨过 $1/4$（即 $\bar{d} \le 1/2$），每多走一个 $t_{\mathrm{mix}}(1/4)$ 误差就折半一次：$t_{\mathrm{mix}}(\varepsilon) \le \lceil \log_2(1/\varepsilon) \rceil \cdot t_{\mathrm{mix}}(1/4)$！`
      }
    ],
    questions: [
      {
        id: "q15-01",
        title: "不可约链的 Cesàro 平均收敛 & 特征值与周期性",
        kind: "作业",
        source: "HW11 Q1 & Q2",
        star: true,
        tags: ["Cesaro平均", "特征值", "周期性", "Perron-Frobenius"],
        statement: String.raw`设有限状态空间 $\Omega$ 上不可约马尔可夫核 $P$ 有唯一平稳分布 $\pi$。<br>(1) 证明对任意初始分布 $\mu$，$\lim_{n\to\infty} \frac{1}{n}\sum_{j=1}^n \mu P^j = \pi$。<br>(2) 证明 $P$ 恰有一个（线性无关的）特征值 $1$；若 $P$ 有周期 $T > 1$（状态空间循环划分为 $\Omega_0,\dots,\Omega_{T-1}$），证明 1 的所有 $T$ 次单位根 $e^{2\pi i k/T}$ 都是 $P$ 的特征值。`,
        idea: String.raw`(1) 利用序列有界紧致性取任意收敛子列 $\nu = \lim \mu_{n_k}$，算出 $\nu P - \nu = \lim \frac{1}{n_k}(\mu P^{n_k+1} - \mu P) = 0$，由唯一性 $\nu = \pi$！<br>(2) 对右特征向量 $Pv = v$ 用“最大值原理 + 不可约性”证 $v$ 必为常向量；对周期 $T$，直接构造分段常向量 $v(x) = \omega^{kj}\ (x \in \Omega_j)$，立刻满足 $Pv = \omega^k v$！`,
        answer: String.raw`<p><strong>(1) Cesàro 平均收敛（无须无周期！）</strong>：记 $A_n = \frac{1}{n}\sum_{j=1}^n \mu P^j$，每个 $A_n$ 都是有限维单纯形 $\Delta(\Omega)$（紧集）中的概率分布。任取收敛子列 $A_{n_k} \to \nu \in \Delta(\Omega)$。计算：
$$A_n P - A_n = \frac{1}{n}\left(\sum_{j=2}^{n+1} \mu P^j - \sum_{j=1}^n \mu P^j\right) = \frac{\mu P^{n+1} - \mu P}{n}.$$
因 $\|\mu P^{n+1} - \mu P\|_1 \le 2$，令 $n = n_k \to \infty$ 得 $\nu P - \nu = 0$，即 $\nu P = \nu$！因不可约链的平稳分布唯一，故每个收敛子列的极限都必是 $\pi$，从而整列 $A_n \to \pi$！</p>
<p><strong>(2) 特征值 1 的唯一性与 $T$ 次单位根</strong>：</p>
<ul>
  <li><strong>特征值 1 重数为 1（几何重数）</strong>：设实右特征向量满足 $Pv = v$，取使 $v(x_0)$ 最大的状态 $x_0$。由 $v(x_0) = \sum_y P(x_0, y)v(y)$，所有满足 $P(x_0, y) > 0$ 的邻居必有 $v(y) = v(x_0)$。由不可约性沿有向路径传遍全图，故 $v$ 必为常向量 $c\mathbf{1}$！故特征空间维数为 1。（若进一步证代数重数为 1：若 $(P-I)u = \mathbf{1}$，左乘 $\pi$ 得 $0 = \pi(P-I)u = \pi\mathbf{1} = 1$ 矛盾！）</li>
  <li><strong>周期 $T$ 的特征值</strong>：记 $\omega = e^{2\pi i / T}$。对每个 $k \in \mathbb{Z}_T$，定义向量 $v_k(x) = \omega^{kj}$（当 $x \in \Omega_j$）。对任意 $x \in \Omega_j$，转移只能落入 $\Omega_{j+1 \bmod T}$，于是
  $$(P v_k)(x) = \sum_{y \in \Omega_{j+1}} P(x, y)\,\omega^{k(j+1)} = \omega^{k(j+1)} \cdot 1 = \omega^k \cdot \omega^{kj} = \omega^k v_k(x)!$$
  因 $v_k \neq 0$，所有 $\omega^k = e^{2\pi i k/T}$ 都是 $P$ 的特征值！$\blacksquare$</li>
</ul>`,
        note: String.raw`这就是为什么周期链的 $P^t$ 不会收敛：那些模长等于 $1$ 的复特征值 $e^{2\pi i k/T}$ 的 $t$ 次幂一直在单位圆上打转不会衰减！而 Lazy 化把特征值 $\lambda$ 变成 $\frac{1+\lambda}{2}$，除 $\lambda=1$ 外所有特征值模长严格 $< 1$！`
      },
      {
        id: "q15-02",
        title: "整数 $\\mathbb{Z}$ 与 $\\mathbb{Z}^d$ 上随机游走的常返性（Pólya 定理）",
        kind: "作业",
        source: "HW11 Q3 & Q4",
        star: true,
        tags: ["随机游走", "常返性", "Polya定理", "Stirling"],
        statement: String.raw`(1) $\mathbb{Z}$ 上偏置随机游走 $P(x+1|x)=p, P(x-1|x)=1-p$，求从原点出发后返回原点的概率 $r = \Pr[\exists i > 0, X_i = 0]$。<br>(2) $\mathbb{Z}^d$ 上各维独立随机游走（每维以 $1/3$ 概率变 $-1, 0, +1$），证明 $d=2$ 时返回概率为 $1$（常返），$d \ge 3$ 时返回概率 $< 1$（非常返）。`,
        idea: String.raw`(1) 用首步分析列二次方程解吸收概率 $h(1)$（当 $p \neq 1/2$ 时，偏向一侧会逃到无穷远，返回概率 $= 2\min(p, 1-p) = 1 - |2p-1|$）；<br>(2) 牢记常返性判别铁律：<strong>返回概率 $r = 1 \iff$ 期望返回总次数 $\mathbb{E}[N] = \sum_{t=0}^\infty P^t(0,0) = \infty$</strong>！用局部中心极限定理/Stirling 估计 1 维回到 0 的概率 $q_t = \Theta(t^{-1/2})$，于是 $d$ 维就是 $q_t^d = \Theta(t^{-d/2})$，看级数 $\sum t^{-d/2}$ 敛散性即可！`,
        answer: String.raw`<p><strong>(1) $\mathbb{Z}$ 上偏置游走的返回概率</strong>：设 $h_1 = \Pr_1[\text{命中 } 0]$，$h_{-1} = \Pr_{-1}[\text{命中 } 0]$，则首次返回概率 $r = p h_1 + (1-p) h_{-1}$。对 $k \ge 1$，由空间齐次性 $\Pr_k[\text{命中 } 0] = h_1^k$，首步分析得
$$h_1 = (1-p)\cdot 1 + p h_1^2 \implies (p h_1 - (1-p))(h_1 - 1) = 0.$$
故 $h_1$ 只能是 $1$ 或 $\frac{1-p}{p}$。当 $p \le 1/2$ 时 $\frac{1-p}{p} \ge 1$，必有 $h_1 = 1$（由大数定律向左漂移必回原点）；当 $p > 1/2$ 时向右漂移，最小非负解给 $h_1 = \frac{1-p}{p}$ 而 $h_{-1} = 1$！代入得：
$$r = \begin{cases} 2p, & p \le 1/2 \\ 2(1-p), & p \ge 1/2 \end{cases} = 1 - |2p - 1| = 2\min(p, 1-p).$$
特别地，仅当对称 $p = 1/2$ 时 $r = 1$（常返）！</p>
<p><strong>(2) $\mathbb{Z}^d$ 上的 Pólya 定理</strong>：记总返回次数 $N = \sum_{t=1}^\infty \mathbf{1}_{X_t = 0}$。由强马尔可夫性，若每次返回概率为 $r$，则返回次数服从几何分布，期望 $\mathbb{E}[N] = \frac{r}{1-r}$（当 $r < 1$）或 $+\infty$（当 $r = 1$）。因此：
$$r = 1 \iff \sum_{t=1}^\infty \Pr[X_t = 0] = +\infty.$$
因 $d$ 个维度完全独立，记 1 维游走 $t$ 步回到 $0$ 的概率为 $q_t$，则 $\Pr[X_t = 0] = q_t^d$。对 1 维三元游走（步长 $\in \{-1,0,1\}$ 各 $1/3$）：
$$q_t = \frac{1}{3^t} \sum_{k=0}^{\lfloor t/2 \rfloor} \frac{t!}{k!\,k!\,(t-2k)!} = \Theta\left(\frac{1}{\sqrt{t}}\right)$$
（可用 Stirling 公式对中心项 $k \approx t/3$ 估计，或直接用傅里叶逆变换 $q_t = \frac{1}{2\pi}\int_{-\pi}^{\pi} (\frac{1+2\cos\theta}{3})^t d\theta = \Theta(t^{-1/2})$！）。于是 $\Pr[X_t = 0] = \Theta(t^{-d/2})$：</p>
<ul>
  <li>$d = 2$ 时，$\sum_{t=1}^\infty t^{-1} = +\infty \implies \mathbb{E}[N] = \infty \implies r = 1$（醉汉总能回家！）；</li>
  <li>$d \ge 3$ 时，$\sum_{t=1}^\infty t^{-d/2} < \infty \implies \mathbb{E}[N] < \infty \implies r = \frac{\mathbb{E}[N]}{1+\mathbb{E}[N]} < 1$（醉鸟可能一去不回！）。$\blacksquare$</li>
</ul>`,
        note: String.raw`记忆名言（角谷静夫）：“喝醉的人总能找到回家的路（1D/2D 常返），但喝醉的小鸟可能永远迷失在空中（3D+ 非常返）！”`
      },
      {
        id: "q15-03",
        title: "混合时间次可乘性 & 图 $C$-染色 Glauber 动力学的快速混合",
        kind: "作业",
        source: "HW11 Q5 & Q6",
        star: true,
        tags: ["混合时间", "次可乘性", "图染色", "耦合"],
        statement: String.raw`(1) 证明混合时间满足 $t_{\mathrm{mix}}(2\varepsilon\varepsilon') \le t_{\mathrm{mix}}(\varepsilon) + t_{\mathrm{mix}}(\varepsilon')$。<br>(2) 简单图 $G$ 有 $n$ 个点、最大度 $\Delta$，用 $C > 5\Delta$ 种颜色做 Glauber 动力学随机采样（每步随机选点 $v$ 和颜色 $c$，若 $v$ 邻居不含 $c$ 则改染 $c$）。估算其混合时间上界！`,
        idea: String.raw`(1) 引入两初态最坏距离 $\bar{d}(t) = \max_{x,y}\Delta_{\mathrm{TV}}(P^t(x,\cdot), P^t(y,\cdot))$，记住双夹逼 $d(t) \le \bar{d}(t) \le 2d(t)$ 和次可乘性 $\bar{d}(s+t) \le \bar{d}(s)\bar{d}(t)$！<br>(2) <strong>路径耦合 / 单步耦合（Jerrum 染色耦合）</strong>：设两染色 $X_t, Y_t$ 仅有 $D_t$ 个点颜色不同。每步选同一个点 $v$ 和同一个颜色 $c$（同一耦合）——如果选到不同点且合法，$D_t$ 减 1；只有选到不同点的邻居且颜色恰撞上异色点时，$D_t$ 才可能加 1！只要 $C > 2\Delta$（题设 $C > 5\Delta$ 更松！），单步期望 $\mathbb{E}[D_{t+1} \mid D_t] \le \left(1 - \frac{C - 2\Delta}{nC}\right) D_t$ 指数衰减！`,
        answer: String.raw`<p><strong>(1) 混合时间次可乘性</strong>：定义 $\bar{d}(t) = \max_{x,y \in \Omega} \Delta_{\mathrm{TV}}(P^t(x,\cdot), P^t(y,\cdot))$。
<br>• 由三角不等式 $\bar{d}(t) \le \max_{x,y}[\Delta(P^t(x,\cdot),\pi) + \Delta(P^t(y,\cdot),\pi)] = 2d(t)$；又 $\pi = \pi P^t$ 是各行凸组合，故 $d(t) \le \bar{d}(t)$。
<br>• 证 $\bar{d}(s+t) \le \bar{d}(s)\bar{d}(t)$：固定任意 $x, y$，取 $P^s(x,\cdot)$ 与 $P^s(y,\cdot)$ 的<strong>最优耦合 $(X_s, Y_s)$</strong>，使 $\Pr[X_s \neq Y_s] = \Delta_{\mathrm{TV}}(P^s(x,\cdot), P^s(y,\cdot)) \le \bar{d}(s)$。再条件于 $(X_s, Y_s)$ 走 $t$ 步：若 $X_s = Y_s$ 则后续完全同步（贡献 0）；若 $X_s \neq Y_s$，条件总变差至多 $\bar{d}(t)$！由凸性得
$$\Delta_{\mathrm{TV}}(P^{s+t}(x,\cdot), P^{s+t}(y,\cdot)) \le \Pr[X_s \neq Y_s] \cdot \bar{d}(t) \le \bar{d}(s)\bar{d}(t).$$
<br>现在令 $s = t_{\mathrm{mix}}(\varepsilon), t = t_{\mathrm{mix}}(\varepsilon')$，立即得到（甚至有更紧的 $d(s+t) \le d(s)\bar{d}(t) \le 2\varepsilon\varepsilon'$！具体：把 $P^s(x,\cdot)$ 与 $\pi$ 最优耦合使不相等概率 $\le \varepsilon$，再走 $t$ 步条件距离 $\le \bar{d}(t) \le 2\varepsilon'$）：
$$d(s+t) \le \varepsilon \cdot 2\varepsilon' = 2\varepsilon\varepsilon' \implies t_{\mathrm{mix}}(2\varepsilon\varepsilon') \le t_{\mathrm{mix}}(\varepsilon) + t_{\mathrm{mix}}(\varepsilon')!$$
</p>
<p><strong>(2) 图染色 Glauber 动力学混合时间（$C > 5\Delta$，实际 $C > 2\Delta$ 即成立）</strong>：</p>
<p>用<strong>平凡耦合</strong>（每步对 $X_t, Y_t$ 选同一个随机顶点 $v \in V$ 和同一个随机颜色 $c \in [C]$）。记 $D_t = |\{u \in V : X_t(u) \neq Y_t(u)\}|$ 为当前异色点数，分三种情况看 $D_{t+1} - D_t$：</p>
<ul>
  <li><strong>$D_t$ 减少 1（好事件）</strong>：选中异色点 $v$（概率 $D_t / n$），且选中的颜色 $c$ 不在 $v$ 的所有邻居在 $X_t$ 与 $Y_t$ 中出现的颜色里（至多占掉 $2\Delta$ 种颜色，故至少有 $C - 2\Delta$ 种好颜色！）。于是 $\Pr[D_{t+1} = D_t - 1] \ge \frac{D_t}{n}\cdot\frac{C - 2\Delta}{C}$。（注：若粗放把 $X_t, Y_t$ 邻居分开算也有 $C - 2\Delta$；对 $C > 5\Delta$ 显然 $> 0$！）</li>
  <li><strong>$D_t$ 增加 1（坏事件）</strong>：必须选中某个同色点 $v$，且 $v$ 至少有一个异色邻居 $u$，且颜色 $c$ 恰好等于 $X_t(u)$ 或 $Y_t(u)$（这样才会在一条链被接受、另一条链被拒绝！）。每个异色点 $u$ 至多有 $\Delta$ 个邻居，每条边至多有 $2$ 个坏颜色 $\{X_t(u), Y_t(u)\}$，故坏对 $(v, c)$ 总数至多 $2\Delta D_t$！从而 $\Pr[D_{t+1} = D_t + 1] \le \frac{2\Delta D_t}{nC}$！</li>
</ul>
<p>综上，单步期望变化满足：
$$\mathbb{E}[D_{t+1} \mid D_t] \le D_t - \frac{C - 2\Delta}{nC} D_t + \frac{2\Delta}{nC} D_t = \left(1 - \frac{C - 4\Delta}{nC}\right) D_t.$$
因为 $C > 5\Delta$，衰减系数 $\gamma := \frac{C - 4\Delta}{nC} > \frac{1}{5n} > 0$！递推 $t$ 步（初始 $D_0 \le n$）：
$$d(t) \le \Pr[X_t \neq Y_t] = \Pr[D_t \ge 1] \le \mathbb{E}[D_t] \le n (1 - \gamma)^t \le n e^{-\gamma t}.$$
令 $n e^{-\gamma t} \le \varepsilon$，解得混合时间仅需准线性步数：
$$t_{\mathrm{mix}}(\varepsilon) \le \frac{n C}{C - 4\Delta} \ln\left(\frac{n}{\varepsilon}\right) = O\bigl(n \log(n/\varepsilon)\bigr)! \quad \blacksquare$$
</p>`,
        note: String.raw`这里最绝妙的地方是：不需要任何巧妙的配色重映射（平凡耦合就能直接搞定 $C > 4\Delta$，自然覆盖题设 $C > 5\Delta$！）；若用“路径耦合 + 仅考虑单点差异 $D_0=1$”，因为邻居冲突只有 1 个异色点，好颜色是 $C-\Delta$ 而坏对仅 $2\Delta$，直接改进到 $C > 3\Delta$！`
      }
    ],
    cheats: [
      {
        title: "第 15 章 马尔可夫链核心判别速查",
        html: String.raw`<ul>
  <li>收敛条件：有限 + 不可约 + 无周期 $\implies P^t(x,\cdot) \to \pi$；缺无周期 $\implies$ Cesàro 平均仍收敛到 $\pi$。</li>
  <li>平稳公式：$\pi P = \pi$；$\pi(x) = 1/\mathbb{E}_x[T_x^+]$；细致平衡 $\pi(x)P(x,y) = \pi(y)P(y,x)$ 必平稳。</li>
  <li>耦合界：$\Delta_{\mathrm{TV}}(\mu,\nu) \le \Pr[X \neq Y]$；次可乘性 $t_{\mathrm{mix}}(2\varepsilon\varepsilon') \le t_{\mathrm{mix}}(\varepsilon)+t_{\mathrm{mix}}(\varepsilon')$。</li>
  <li>常返性：$\mathbb{Z}^d$ 简单随机游走，$d=1,2$ 常返（$r=1$），$d \ge 3$ 非常返（$r<1$）。</li>
</ul>`
      }
    ]
  },

  {
    id: "ch16",
    num: "16",
    group: "final",
    hwTag: "总讲义 Ch16",
    title: "图论基础与图的谱性质",
    subtitle: "连通性与树 · 矩阵表示与 DAG 计数 · 二分/Euler/Hamilton · 平面图与 Euler 公式 · 图拉普拉斯谱",
    intro: String.raw`图论把离散对象间的“二元关系”几何化与代数化。本章系统梳理无向/有向图、树与生成树、邻接矩阵路径计数、DAG 计数、平面图 Euler 公式与 5 色定理，并重点引入<strong>谱图论（Spectral Graph Theory）</strong>——用邻接矩阵 $A$ 与拉普拉斯矩阵 $L = D - A$ 的特征值刻画图的连通性、二分性与随机游走混合速度。`,
    guide: {
      why: String.raw`如何只看一个矩阵的特征值，就能判断一张巨型网络连不连通、是不是二分图、有没有瓶颈（割）？这就是谱图论把线性代数与图论结合的威力！`,
      links: String.raw`图的拉普拉斯矩阵特征值 $\lambda_2(L)$（谱隙）直接决定 Ch15 图上随机游走的混合时间；平面图与色数也是 Ch17 概率方法（高围长高色数图）的直接背景！`,
      order: String.raw`先夯实握手定理、树等价刻画与平面图 $E \le 3V-6$ → 掌握 $(A^k)_{uv}$ 路径计数与二分图特征值对称性 → 吃透拉普拉斯二次型 $x^T L x = \sum_{(u,v)\in E}(x_u-x_v)^2$。`
    },
    links: [
      { label: "总讲义 PDF Ch16", href: "assets/pre/lecture_notes.pdf#page=123" }
    ],
    knowledge: [
      {
        id: "k16-01",
        title: "图的基础定理、树、特殊图与 DAG 路径计数",
        tags: ["握手定理", "树", "二分图", "DAG", "邻接矩阵"],
        body: String.raw`<ul>
  <li><strong>握手定理</strong>：$\sum_{v \in V} \deg(v) = 2|E|$，故奇度顶点数必为偶数。</li>
  <li><strong>树的等价刻画（$|V|=n$）</strong>：连通无环 $\iff$ 连通且 $|E|=n-1$ $\iff$ 无环且 $|E|=n-1$ $\iff$ 任意两点间存在唯一简单路径。<strong>Cayley 公式</strong>：$n$ 个带标号顶点的生成树有 $n^{n-2}$ 棵。</li>
  <li><strong>二分图判别</strong>：$G$ 是二分图 $\iff$ $G$ 不含奇圈；<strong>Hall 婚姻定理</strong>：二分图 $(L, R)$ 存在覆盖 $L$ 的匹配 $\iff \forall S \subseteq L,\ |N(S)| \ge |S|$。</li>
  <li><strong>欧拉回路 vs 哈密顿回路</strong>：连通无向图有欧拉回路 $\iff$ 所有顶点度数为偶数（有欧拉路径 $\iff$ 恰 0 或 2 个奇度点）；哈密顿回路判定是 NP-完全的（充分条件如 Dirac 定理：$\delta(G) \ge n/2$）。</li>
  <li><strong>邻接矩阵与 DAG 路径计数</strong>：$(A^k)_{uv}$ 恰好等于从 $u$ 到 $v$ 长为 $k$ 的游走（walk）条数！在有向无环图（DAG）中，$A$ 幂零（可上三角化），总路径矩阵为 $(I - A)^{-1} = \sum_{k=0}^{n-1} A^k$，可按拓扑序线性时间动态规划计数。</li>
</ul>`,
        tip: String.raw`<strong>避坑</strong>：$(A^k)_{uv}$ 数的是<strong>游走（Walk，允许重复点边）</strong>而不是简单路径（Simple Path）！只有在 DAG 中因为无环，游走才自动等于简单路径！`
      },
      {
        id: "k16-02",
        title: "平面图、Euler 公式与库拉托夫斯基刻画",
        tags: ["平面图", "Euler公式", "K5与K33", "五色定理"],
        body: String.raw`<p><strong>Euler 平面图公式</strong>：对任意<strong>连通</strong>平面图（$V$ 点、$E$ 边、$F$ 面，含无穷外面）：</p>
$$V - E + F = 2$$
<p>（一般有 $c$ 个连通分量时为 $V - E + F = 1 + c$）。</p>
<ul>
  <li><strong>边数上界（极其高频！）</strong>：简单平面图（$V \ge 3$）每个面至少由 3 条边围成，由 $3F \le 2E$ 代入 Euler 公式立得：
  $$E \le 3V - 6.$$
  若还<strong>不含三角形</strong>（如二分图），每个面至少 4 条边（$4F \le 2E$），立得：
  $$E \le 2V - 4.$$</li>
  <li><strong>秒杀非平面证明</strong>：$K_5$ 有 $V=5, E=10 > 3\cdot 5 - 6 = 9$，故非平面；$K_{3,3}$ 是无三角形二分图，$V=6, E=9 > 2\cdot 6 - 4 = 8$，故非平面！<strong>Kuratowski 定理</strong>：$G$ 是平面图 $\iff G$ 不含 $K_5$ 或 $K_{3,3}$ 的细分。</li>
  <li><strong>最小度 $\le 5$ 与染色</strong>：由 $\sum \deg(v) = 2E \le 6V - 12 < 6V$，每个简单平面图必有度数 $\le 5$ 的顶点！由此立刻归纳证得 6 色定理，再配合 Kempe 链换色即得 <strong>5 色定理</strong>（4 色定理需计算机辅助）。</li>
</ul>`,
        tip: String.raw`证明 $K_{3,3}$ 非平面时<strong>千万不要套 $E \le 3V-6$</strong>（$9 \le 12$ 推不出矛盾！），必须指出 $K_{3,3}$ 无奇圈/无三角形，套更紧的 <strong>$E \le 2V - 4$</strong>！`
      },
      {
        id: "k16-03",
        title: "图的谱性质：邻接矩阵 $A$ 与拉普拉斯矩阵 $L = D - A$",
        tags: ["谱图论", "拉普拉斯矩阵", "特征值", "Cheeger不等式"],
        body: String.raw`<p>对简单无向图 $G$，邻接矩阵 $A$ 对称，特征值全为实数 $\mu_1 \ge \mu_2 \ge \cdots \ge \mu_n$。定义<strong>拉普拉斯矩阵</strong> $L = D - A$（$D = \mathrm{diag}(\deg v)$），其核心魔力来自它的<strong>二次型</strong>：</p>
$$x^T L x = \sum_{(u,v) \in E} (x_u - x_v)^2 \ge 0.$$
<ul>
  <li><strong>半正定与连通分量数</strong>：$L$ 的特征值满足 $0 = \lambda_1 \le \lambda_2 \le \cdots \le \lambda_n$，且<strong>特征值 $0$ 的重数恰好等于 $G$ 的连通分量个数</strong>！（因为 $x^T L x = 0 \iff$ 每个连通分量上 $x$ 取常数！）</li>
  <li><strong>代数连通度 $\lambda_2(L)$</strong>：图连通 $\iff \lambda_2 > 0$。$\lambda_2$ 越大，图越难被割开（扩张性越好），<strong>Cheeger 不等式</strong>给出图的电导（瓶颈扩张度）$\phi(G)$ 与归一化拉普拉斯第二特征值 $\nu_2$ 的双边联系：$\frac{\nu_2}{2} \le \phi(G) \le \sqrt{2\nu_2}$。</li>
  <li><strong>$d$-正则图邻接谱铁律</strong>：最大特征值 $\mu_1 = d$（对应全 1 向量）；所有 $|\mu_i| \le d$；图连通 $\iff \mu_2 < d$；<strong>连通 $d$-正则图是二分图 $\iff \mu_n = -d$</strong>（更一般地，图是二分图 $\iff$ 邻接谱关于原点完全对称！）；随机游走矩阵 $P = \frac{1}{d}A$ 的混合速度由谱隙 $1 - \max(|\mu_2|,|\mu_n|)/d$ 控制！</li>
  <li><strong>矩阵树定理（Kirchhoff）</strong>：$G$ 的生成树数目等于 $L$ 删去任意一行一列后的余子式 $\det(L_{11}) = \frac{1}{n}\prod_{i=2}^n \lambda_i$！</li>
</ul>`,
        tip: String.raw`背下二次型 $x^T L x = \sum_{(u,v)\in E}(x_u - x_v)^2$ 就等于背下了整个拉普拉斯谱图论的一半：半正定、全 1 向量核、0 重数=连通块数、甚至最小割松弛全从这一行出发！`
      }
    ],
    questions: [
      {
        id: "q16-01",
        title: "用拉普拉斯矩阵证明连通分量数与 $d$-正则二分图的 $-d$ 特征值",
        kind: "经典例题",
        source: "总讲义 Ch16.8",
        star: true,
        tags: ["谱图论", "拉普拉斯", "二分图"],
        statement: String.raw`(1) 证明无向图 $G$ 的拉普拉斯矩阵 $L = D - A$ 的特征值 $0$ 的重数等于 $G$ 的连通分量个数。<br>(2) 证明连通 $d$-正则图 $G$ 是二分图当且仅当 $-d$ 是邻接矩阵 $A$ 的特征值。`,
        idea: String.raw`(1) 直接展开 $x^T L x = \sum_{(u,v)\in E}(x_u - x_v)^2$；(2) 若 $Ax = -dx$，对 $|x_v|$ 取最大值的点用三角不等式，强制每条边两端符号相反！`,
        answer: String.raw`<p><strong>(1) 零空间维数 = 连通分量数</strong>：因为 $L$ 实对称，特征值 $0$ 的代数重数等于几何重数 $\dim\ker L$。$Lx = 0 \implies x^T L x = \sum_{(u,v)\in E}(x_u - x_v)^2 = 0 \implies$ 每条边两端 $x_u = x_v$，即 $x$ 在每个连通分量上为常数！反之，在每个连通分量取常数的指示向量显然满足 $Lx = 0$，且这些指示向量构成 $\ker L$ 的一组基，故 $\dim\ker L = \#\text{连通分量}$。</p>
<p><strong>(2) 二分图 $\iff -d$ 为特征值</strong>：
<br>• ($\Rightarrow$) 若 $G$ 二分为 $(U, W)$，定义 $x_u = +1\ (u\in U),\ x_w = -1\ (w\in W)$。因每个 $u\in U$ 的 $d$ 个邻居全在 $W$，$(Ax)_u = -d = -d x_u$；同理 $(Ax)_w = +d = -d x_w$，故 $Ax = -dx$！
<br>• ($\Leftarrow$) 若 $Ax = -dx$（$x \neq 0$），取使 $|x_{v_0}| = M > 0$ 最大的顶点 $v_0$（不妨 $x_{v_0} = M$）。则
$$d M = |(-dx)_{v_0}| = \left|\sum_{u \sim v_0} x_u\right| \le \sum_{u \sim v_0} |x_u| \le d M.$$
不等式取等迫使 $v_0$ 的所有邻居 $u$ 满足 $x_u = -M$！由连通性沿边递归传播，全图所有顶点按 $x_v = +M$ 与 $x_v = -M$ 划分成两部分且无部内边，故 $G$ 为二分图！$\blacksquare$</p>`,
        note: String.raw`这和 HW11 Q2(2)“周期 $T=2$ 的马尔可夫链必有特征值 $-1$”完全是同一个数学现象！`
      }
    ],
    cheats: [
      {
        title: "第 16 章 图论与谱图论必背公式",
        html: String.raw`<ul>
  <li>平面图：$V-E+F=2$；简单平面 $E \le 3V-6$；无三角形平面 $E \le 2V-4$；必有 $\deg(v)\le 5$。</li>
  <li>拉普拉斯：$L=D-A$，$x^T L x = \sum_{(u,v)\in E}(x_u-x_v)^2 \ge 0$；$\dim\ker L = $ 连通分量数；生成树数 $= \frac{1}{n}\prod_{i=2}^n \lambda_i$。</li>
  <li>$d$-正则图：$\mu_1 = d$，连通 $\iff \mu_2 < d$，二分 $\iff \mu_n = -d$。</li>
</ul>`
      }
    ]
  },

  {
    id: "ch17",
    num: "17",
    group: "final",
    hwTag: "总讲义 Ch17",
    title: "概率方法（Probabilistic Method）",
    subtitle: "一阶矩与 Ramsey 下界 · EKR 轮换法 · Alteration 与高围长高色数图 · 无和子集 · 二阶矩与随机图",
    intro: String.raw`Paul Erdős 开创的“概率方法”是现代组合数学最神奇的武器：想证明一个极其复杂的确定性组合对象<strong>存在</strong>，我们根本不用显式构造它，只需在一个随机空间里证明“随机对象满足性质的概率严格大于 0”（或坏事件期望 $< 1$）！`,
    guide: {
      why: String.raw`至今人类都构造不出达到 $R(k,k) \ge 2^{k/2}$ 的显式 Ramsey 图，也极难手画同时具有超大围长和超大色数的图——但概率方法只需 5 行计算就能严格证明它们必然存在！`,
      links: String.raw`一阶矩依赖 Ch10 期望线性性；二阶矩依赖 Chebyshev 与方差协方差展开；随机图 $G(n,p)$ 则是 Ch16 图论与 Ch12 集中不等式的综合舞台。`,
      order: String.raw`先理解“$\Pr[\text{好}] > 0$ 与 $\mathbb{E}[X] \ge c \implies \exists x, X(x) \ge c$”两大原则 → 记住 4 个代表性经典证明（Ramsey、无和子集、高围长高色数 Alteration、二阶矩阈值）。`
    },
    links: [
      { label: "总讲义 PDF Ch17", href: "assets/pre/lecture_notes.pdf#page=130" }
    ],
    knowledge: [
      {
        id: "k17-01",
        title: "一阶矩方法：Ramsey 下界、无和子集与竞赛图 $S_k$",
        tags: ["概率方法", "Ramsey数", "无和子集", "竞赛图"],
        body: String.raw`<p><strong>两大基本存在原则</strong>：① 若 $\Pr[\text{对象合法}] > 0$，则必存在合法对象；② 对任意随机变量 $X$，必存在样本点使 $X \ge \mathbb{E}[X]$（且存在样本点使 $X \le \mathbb{E}[X]$）。</p>
<ul>
  <li><strong>① Ramsey 数下界（Erdős 1947）</strong>：对 $K_n$ 每条边独立以 $1/2$ 染红或蓝。任取 $k$ 个点，全同色的概率为 $2 \cdot 2^{-\binom{k}{2}}$。若 $\binom{n}{k} 2^{1 - \binom{k}{2}} < 1$，则期望单色 $K_k$ 数 $< 1$，必存在无单色 $K_k$ 的染色！由此立得
  $$R(k, k) > \left\lfloor 2^{k/2} \right\rfloor \qquad (k \ge 3).$$</li>
  <li><strong>② 无和子集（Sum-free subset，Erdős 1965）</strong>：任意 $n$ 个非零整数集合 $A$ 必含一个大小 $> n/3$ 的无和子集 $B$（即不存在 $x,y,z \in B$ 使 $x+y=z$）。
  <div class="proof-box">取大素数 $p = 3m+2 > 2\max|a|$，令区间 $S = \{m+1, m+2, \dots, 2m+1\} \subset \mathbb{Z}_p$（显然 $S$ 在模 $p$ 下无和，且 $|S| = m+1 > \frac{p-1}{3}$！）。均匀随机选 $x \in \mathbb{Z}_p^\times$，定义 $B_x = \{a \in A : xa \bmod p \in S\}$。因每个 $a$ 落入 $S$ 的概率为 $\frac{|S|}{p-1} > \frac{1}{3}$，期望大小 $\mathbb{E}[|B_x|] > n/3$，故必存在 $x$ 使 $|B_x| > n/3$ 且 $B_x$ 无和！</div></li>
  <li><strong>③ 竞赛图性质 $S_k$</strong>：若 $n$ 点竞赛图满足对任意 $k$ 个点都存在一点同时打败它们（性质 $S_k$）。随机定向每条边，坏事件（存在 $k$-集无人全胜之）概率 $\le \binom{n}{k}(1 - 2^{-k})^{n-k}$；只要上式 $< 1$，就必存在具有 $S_k$ 性质的竞赛图！</li>
  <li><strong>④ Erdős–Ko–Rado（Katona 环法）</strong>：$[n]$ 的 $k$-元相交族（$n \ge 2k$）大小 $\le \binom{n-1}{k-1}$。随机选一个圆排列 $\sigma$，一个相交族在该圆排列上最多出现 $k$ 个连续长为 $k$ 的弧段！因此平均大小 $\le k \cdot \frac{\binom{n}{k}}{n} = \binom{n-1}{k-1}$！</li>
</ul>`,
        tip: String.raw`<strong>做概率方法题的黄金三问</strong>：① 选什么随机空间（随机染色？随机乘数 $x \in \mathbb{Z}_p^\times$？随机排列 $\sigma$？）② 选哪个随机变量 $X$ 算期望？③ 期望 $< 1$ 或 $\ge c$ 能否直接给结论？如果坏结构期望太大，立刻切到 <strong>Alteration（删点修改法）</strong>！`
      },
      {
        id: "k17-02",
        title: "Alteration（修改法）：高围长高色数图（Erdős 杰作）",
        tags: ["Alteration", "围长", "色数", "随机图"],
        body: String.raw`<div class="intuition">直觉上人们以为“一个图需要很多种颜色才能染色（高色数 $\chi(G)$），肯定是因为它里面塞满了大团 $K_k$ 或至少有很多三角形！”Erdős 用 <strong>Alteration（先随机生成、再微调删掉坏东西）</strong> 彻底颠覆了这个直觉！</div>
<p><strong>Erdős 定理（1959）</strong>：对任意给定的整数 $g, k \ge 3$，都存在一个图 $G$，其<strong>围长（最短圈长）$> g$</strong>（局部像树一样极其稀疏！）且<strong>色数 $\chi(G) > k$</strong>！</p>
<div class="proof-box"><strong>Alteration 四步证明骨架</strong>：
<ol>
  <li><strong>选边概率</strong>：生成随机图 $G \sim G(n, p)$，取 $p = n^{\theta - 1}$，其中 $0 < \theta < \frac{1}{g}$（让短圈极少，但边又足够多以消灭大独立集！）。</li>
  <li><strong>控制短圈数 $X$（长度 $\le g$ 的圈）</strong>：$\mathbb{E}[X] = \sum_{i=3}^g \frac{(n)_i}{2i} p^i \le \sum_{i=3}^g n^i p^i = O(n^{g\theta}) = o(n)$！由 Markov，大概率有 $X < n/2$（短圈数连顶点数一半都不到！）。</li>
  <li><strong>控制独立数 $\alpha(G)$</strong>：取 $s = \lceil \frac{3}{p}\ln n \rceil$，则 $\Pr[\alpha(G) \ge s] \le \binom{n}{s}(1-p)^{\binom{s}{2}} \le \bigl(n e^{-p(s-1)/2}\bigr)^s \to 0$！故大概率有 $\alpha(G) < s$。</li>
  <li><strong>Alteration（删点破圈！）</strong>：取同时满足 $X < n/2$ 和 $\alpha(G) < s$ 的图 $G$，从每个短圈里删掉 1 个点得到剩余图 $G'$（至少剩 $n' \ge n/2$ 个点！）。$G'$ 已不含任何长度 $\le g$ 的圈（围长 $> g$），且删点不增独立数 $\alpha(G') \le \alpha(G) < s$，故色数：
  $$\chi(G') \ge \frac{|V(G')|}{\alpha(G')} > \frac{n/2}{(3/p)\ln n} = \frac{n^\theta}{6 \ln n} \xrightarrow{n \to \infty} +\infty!$$
  取足够大的 $n$ 即得 $\chi(G') > k$！$\blacksquare$</li>
</ol></div>`,
        tip: String.raw`Alteration 方法的灵魂：<strong>不必苛求随机对象零缺陷！</strong>只要“坏东西的个数远小于总规模”，把每个坏东西各删一个元素即可得到完美对象！`
      },
      {
        id: "k17-03",
        title: "二阶矩方法（Second Moment Method）与随机图阈值",
        tags: ["二阶矩", "Chebyshev", "随机图", "阈值函数"],
        body: String.raw`<p>当你想证一个非负计数变量 $X$ <strong>几乎必然 $> 0$</strong>（即 $\Pr[X=0] \to 0$），只证明 $\mathbb{E}[X] \to \infty$ 是不够的（可能以极小概率取极大值，其余全 0！）。此时对 $X$ 用 Chebyshev 不等式即得<strong>二阶矩方法</strong>：</p>
$$\Pr[X = 0] \le \Pr\bigl[|X - \mathbb{E}X| \ge \mathbb{E}X\bigr] \le \frac{\Var(X)}{(\mathbb{E}X)^2}.$$
<p><strong>因此只要证明 $\Var(X) = o\bigl((\mathbb{E}X)^2\bigr)$，就能得出 $\Pr[X > 0] \to 1$！</strong></p>
<p>对指示变量之和 $X = \sum_{i \in I} X_i$，记 $i \sim j$ 表示 $X_i, X_j$ 相关（有公共边），定义关联和 $\Delta = \sum_{i \sim j} \Pr[X_i = 1 \land X_j = 1]$，则 $\Var(X) \le \mathbb{E}[X] + \Delta$，从而只要同时验证 <strong>① $\mathbb{E}[X] \to \infty$</strong> 和 <strong>② $\Delta = o((\mathbb{E}X)^2)$</strong>，就立得 $\Pr[X > 0] \to 1$！</p>
<div class="example-box"><strong>经典阈值：$G(n,p)$ 中出现三角形 $K_3$ 的阈值函数是 $p^*(n) = 1/n$</strong>！
<br>• 令 $X = \#\text{三角形}$，$\mathbb{E}[X] = \binom{n}{3}p^3 \approx \frac{n^3 p^3}{6}$。
<br>• 若 $p = o(1/n)$，一阶矩 $\Pr[X \ge 1] \le \mathbb{E}[X] \to 0$（几乎必然无三角形）。
<br>• 若 $p = \omega(1/n)$，则 $\mathbb{E}[X] \to \infty$；两个共享一条边的三角形有 4 个点 5 条边，故 $\Delta = O(n^4 p^5)$，检查比值 $\frac{\Delta}{(\mathbb{E}X)^2} = O\left(\frac{n^4 p^5}{n^6 p^6}\right) = O\left(\frac{1}{n^2 p}\right) \to 0$！由二阶矩，$\Pr[X > 0] \to 1$！</div>`,
        tip: String.raw`<strong>一阶矩 vs 二阶矩完美配合</strong>：证“低于阈值几乎不存在”用一阶矩（Markov：$\mathbb{E}[X] \to 0$）；证“高于阈值几乎必然存在”用二阶矩（Chebyshev：$\Var(X) = o((\mathbb{E}X)^2)$）！`
      }
    ],
    questions: [
      {
        id: "q17-01",
        title: "用一阶矩 + 二阶矩确定随机图 $G(n,p)$ 含 $K_4$ 的阈值函数",
        kind: "经典例题",
        source: "总讲义 Ch17.8–17.9",
        star: true,
        tags: ["二阶矩", "随机图", "阈值", "K4"],
        statement: String.raw`在 Erdős–Rényi 随机图 $G(n,p)$ 中，求出现 4-团 $K_4$ 的阈值函数 $p^*(n)$，并分别用一阶矩和二阶矩方法证明。`,
        idea: String.raw`先算期望 $\mathbb{E}[X] = \binom{n}{4} p^6 \asymp n^4 p^6$，令其等于 $\Theta(1)$ 猜出阈值 $p^*(n) = n^{-2/3}$！验证二阶矩时，注意两个不同的 $K_4$ <strong>可以共享 2 个点（1 条边）或 3 个点（3 条边）</strong>，两种重叠都要算并确认都是 $o((\mathbb{E}X)^2)$！`,
        answer: String.raw`<p><strong>阈值函数：$p^*(n) = n^{-2/3}$</strong>。令 $X = \sum_{S \in \binom{[n]}{4}} \mathbf{1}_{S\text{ 构成 }K_4}$，期望 $\mathbb{E}[X] = \binom{n}{4}p^6 = \Theta(n^4 p^6)$。</p>
<ul>
  <li><strong>当 $p = o(n^{-2/3})$（一阶矩）</strong>：$\Pr[X \ge 1] \le \mathbb{E}[X] = \Theta(n^4 p^6) \to 0$，故渐近几乎必然不含 $K_4$。</li>
  <li><strong>当 $p = \omega(n^{-2/3})$（二阶矩）</strong>：此时 $\mathbb{E}[X] = \Theta(n^4 p^6) \to \infty$。考察两个不同的 4-集 $S, T$ 存在公共边（即 $|S \cap T| \in \{2, 3\}$）的贡献 $\Delta = \Delta_2 + \Delta_3$：
    <ul>
      <li>$|S \cap T| = 2$（共 6 个点、11 条边）：$\Delta_2 = O(n^6 p^{11})$，比值 $\frac{\Delta_2}{(\mathbb{E}X)^2} = O\left(\frac{n^6 p^{11}}{n^8 p^{12}}\right) = O\left(\frac{1}{n^2 p}\right) = o(n^{-4/3}) \to 0$。</li>
      <li>$|S \cap T| = 3$（共 5 个点、9 条边）：$\Delta_3 = O(n^5 p^9)$，比值 $\frac{\Delta_3}{(\mathbb{E}X)^2} = O\left(\frac{n^5 p^9}{n^8 p^{12}}\right) = O\left(\frac{1}{n^3 p^3}\right) = o(n^{-1}) \to 0$。</li>
    </ul>
  由 $\Pr[X = 0] \le \frac{\mathbb{E}[X] + \Delta_2 + \Delta_3}{(\mathbb{E}X)^2} \to 0$，故渐近几乎必然含 $K_4$！$\blacksquare$</li>
</ul>`,
        note: String.raw`<strong>一般子图 $H$ 的阈值（平衡子图）</strong>：取决于最大子图密度 $m(H) = \max_{H'\subseteq H} \frac{e(H')}{v(H')}$，阈值恰为 $p^*(n) = n^{-1/m(H)}$！对平衡图（如 $K_k$），$m(K_k) = \frac{k-1}{2}$，故阈值是 $n^{-\frac{2}{k-1}}$！`
      }
    ],
    cheats: [
      {
        title: "第 17 章 概率方法工具箱速查",
        html: String.raw`<ul>
  <li>一阶矩：$\Pr[X \ge 1] \le \mathbb{E}[X]$；存在 $X \ge \mathbb{E}[X]$ 与 $X \le \mathbb{E}[X]$。</li>
  <li>二阶矩：$\Pr[X = 0] \le \frac{\Var(X)}{(\mathbb{E}X)^2} \le \frac{1}{\mathbb{E}X} + \frac{\Delta}{(\mathbb{E}X)^2}$。</li>
  <li>Alteration：先生成随机对象，若坏结构期望 $o(n)$，每坏结构删 1 元素即可全部消除。</li>
  <li>必背结论：$R(k,k) > 2^{k/2}$；无和子集 $> n/3$；任意 $g,k$ 存在围长 $>g$、色数 $>k$ 的图；$G(n,p)$ 含 $K_k$ 阈值 $n^{-2/(k-1)}$。</li>
</ul>`
      }
    ]
  }
);
