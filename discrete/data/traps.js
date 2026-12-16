/* ==========================================================================
   data/traps.js — 48 道概念辨析判断题（期中 24 + 期末 24）& HW01–12 作业真题矩阵
   ========================================================================== */
window.DM_TRAPS = {
  traps: [
    /* ===================== 期末核心 Ch10–Ch17 (24 题) ===================== */
    {
      id: "t01", group: "final", ch: "Ch10 概率基础", src: "HW08 概念",
      q: String.raw`设随机变量 $X, Y$ 不一定相互独立，则期望线性性 $\mathbb{E}[X+Y] = \mathbb{E}[X] + \mathbb{E}[Y]$ 依然恒成立，且方差可加性 $\Var(X+Y) = \Var(X) + \Var(Y)$ 也恒成立。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>期望线性性永远成立（无需独立），但方差满足 $\Var(X+Y) = \Var(X)+\Var(Y)+2\Cov(X,Y)$，只有当 $X, Y$ 不相关（如独立）时才可加！反例：取 $Y = X$（非常数），则 $\Var(2X) = 4\Var(X) \neq 2\Var(X)$。`
    },
    {
      id: "t02", group: "final", ch: "Ch10 概率基础", src: "HW08 Q1",
      q: String.raw`若独立的 $X \sim \Poisson(\lambda_1)$，$Y \sim \Poisson(\lambda_2)$，则在已知 $X + Y = n$ 的条件下，$X$ 的条件分布为二项分布 $\Bin\left(n, \frac{\lambda_1}{\lambda_1+\lambda_2}\right)$。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>由 HW08 Q1，$X+Y \sim \Poisson(\lambda_1+\lambda_2)$，直接用 Bayes 公式计算 $\Pr[X=k, Y=n-k]/\Pr[X+Y=n]$ 恰好得到 $\binom{n}{k}\left(\frac{\lambda_1}{\lambda_1+\lambda_2}\right)^k\left(\frac{\lambda_2}{\lambda_1+\lambda_2}\right)^{n-k}$。`
    },
    {
      id: "t03", group: "final", ch: "Ch10 概率基础", src: "HW08 Q3",
      q: String.raw`反复投掷一枚均匀硬币，因为 $HHH$ 和 $HHT$ 长度同为 3 且每次出现的概率都是 $1/8$，所以首次出现 $HHH$ 与首次出现 $HHT$ 的期望投掷次数相等，均为 8 次。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>经典直觉陷阱！$\mathbb{E}[T_{HHT}] = 8$，但 $\mathbb{E}[T_{HHH}] = 14$（$\mathbb{E}[T_{HTH}] = 10$）！原因是 $HHH$ 一旦失败必须退回空状态，而 $HHT$ 在已有 $HH$ 后再掷出 $H$ 仍停留在 $HH$ 状态，容错率高得多。`
    },
    {
      id: "t04", group: "final", ch: "Ch11 信息论基础", src: "核心概念",
      q: String.raw`因为“条件减少不确定性”$H(X \mid Y) \le H(X)$ 恒成立，所以对 $Y$ 的每一个具体取值 $y$，单点条件熵 $H(X \mid Y=y)$ 也一定不超过 $H(X)$。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>$H(X \mid Y) = \sum_y P(y) H(X \mid Y=y)$ 只是<strong>加权平均</strong>不超过 $H(X)$。某个小概率取值 $y$ 完全可能让 $X$ 从近乎确定变成均匀分布，使 $H(X \mid Y=y) > H(X)$！`
    },
    {
      id: "t05", group: "final", ch: "Ch11 信息论基础", src: "HW08 Q4–5",
      q: String.raw`Shannon 熵 $H(P)$ 是分布 $P$ 的凹函数；互信息 $I(X;Y)$ 恒非负且满足 $I(X;Y) = D(P_{XY} \| P_X P_Y)$，取等号当且仅当 $X$ 与 $Y$ 相互独立。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>混合两个分布只会增加不确定性（凹性）；由 Gibbs 不等式，$D(P_{XY}\|P_X P_Y) \ge 0$，取等 $\iff P_{XY} = P_X P_Y \iff X \perp Y$。`
    },
    {
      id: "t06", group: "final", ch: "Ch11 信息论基础", src: "核心辨析",
      q: String.raw`KL 散度 $D(P \| Q)$ 满足非负性、对称性（$D(P\|Q)=D(Q\|P)$）和三角不等式，因此是概率分布空间上的严格度量距离。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>KL 散度只满足非负性（Gibbs 不等式），既<strong>不对称</strong>（例如 $P=(1,0), Q=(1/2,1/2)$ 时 $D(P\|Q)=1$ 而 $D(Q\|P)=+\infty$），也<strong>不满足三角不等式</strong>！总变差距离 $\Delta_{\mathrm{TV}}(P,Q)$ 才是真正的度量。`
    },
    {
      id: "t07", group: "final", ch: "Ch11 信息论基础", src: "HW08 Q6–7",
      q: String.raw`若随机变量满足马尔可夫链 $X \to Y \to Z$，则必有 $I(X;Y) \ge I(X;Z)$；而且对任意分布 $P, Q$，总变差距离受 KL 散度控制：$\Delta(P, Q) \le \sqrt{\frac{1}{2} D_{\mathrm{nat}}(P \| Q)}$。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>前者是互信息的数据处理不等式（DPI），后者是 Pinsker 不等式（以自然对数 $\ln$ 计，常数恰为 $1/2$；以 $\log_2$ 计，常数为 $\frac{1}{2\log_2 e}$）。`
    },
    {
      id: "t08", group: "final", ch: "Ch11 信息论基础", src: "HW08 Q8",
      q: String.raw`对 $\mathbb{R}^3$ 中任意 $n$ 个点构成的集合 $\Omega$，若其向三个坐标平面的投影大小分别为 $n_1, n_2, n_3$，则 $n^2 \le n_1 n_2 n_3$，且等号成立当且仅当 $\Omega = A \times B \times C$ 是三个有限集的笛卡尔积。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>这正是 HW08 Q8 的 Shearer 引理：在 $\Omega$ 上放均匀分布，用 $2H(X,Y,Z) \le H(X,Y)+H(X,Z)+H(Y,Z)$ 立得，取等要求三个坐标相互独立，即 $\Omega = A\times B\times C$。`
    },
    {
      id: "t09", group: "final", ch: "Ch12 集中不等式", src: "核心前提",
      q: String.raw`对任意随机变量 $X$ 和常数 $a > 0$，Markov 不等式 $\Pr[X \ge a] \le \frac{\mathbb{E}[X]}{a}$ 恒成立。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>漏掉了最关键前提：<strong>$X$ 必须非负（$X \ge 0$）</strong>！若 $X$ 以 $1/2$ 取 $+10$、以 $1/2$ 取 $-10$，则 $\mathbb{E}[X]=0$，但 $\Pr[X \ge 1] = 1/2 > 0/1$！`
    },
    {
      id: "t10", group: "final", ch: "Ch12 集中不等式", src: "HW09 Q1(3)",
      q: String.raw`从含 $pm$ 个白球的 $m$ 个球中<strong>无放回</strong>抽取 $n$ 个球，由于各次抽样结果 $X_1, \dots, X_n$ 不相互独立，因此 Bernoulli 的 Chernoff 上尾界 $\Pr[\bar{X}_n \ge q] \le e^{-n d(q\|p)}$ 不再适用。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>HW09 Q1(3) 用 Maclaurin 不等式证明了无放回抽样的指数矩 $\mathbb{E}[e^{t\sum X_i}] \le (1-p+pe^t)^n$，因此 Chernoff 界 $e^{-n d(q\|p)}$ <strong>依然完全成立</strong>（无放回抽样呈负相关，比独立抽样更集中）！`
    },
    {
      id: "t11", group: "final", ch: "Ch12 集中不等式", src: "HW09 Q2",
      q: String.raw`对任意有限实支撑分布 $P$ 和 $b \in (\mathbb{E}_P[X], \max \supp(P))$，Sanov 定理给出的指数衰减率 $\min_{\mathbb{E}_Q[X] \ge b} D(Q \| P)$ 与最优 Chernoff 界的指数衰减率 $\sup_{t>0}(tb - \ln \mathbb{E}_P[e^{tX}])$ 总是严格相等。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>HW09 Q2 通过构造指数倾斜分布 $Q_{t^*}$ 证明二者精确相等；而且 Chernoff 上界不带 Sanov 的多项式前置因子 $(n+1)^T$，数值上甚至不弱于 Sanov 上界。`
    },
    {
      id: "t12", group: "final", ch: "Ch13 离散傅里叶变换", src: "HW12 Q2",
      q: String.raw`对布尔函数 $f: \{0,1\}^n \to \mathbb{R}$ 与傅里叶展开 $f(x) = \sum_a \widehat{f}(a)\chi_a(x)$，有 $\mathbb{E}[f] = \widehat{f}(0)$，$\mathbb{E}[f^2] = \sum_a \widehat{f}(a)^2$，且 $\Var(f) = \sum_{a \neq 0} \widehat{f}(a)^2$。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>零频系数是期望，Parseval 恒等式给二阶矩，两者相减恰好去掉 $a=0$ 项即得方差。`
    },
    {
      id: "t13", group: "final", ch: "Ch13 离散傅里叶变换", src: "HW12 Q1 & Q4",
      q: String.raw`噪音算子 $T_\rho\ (\rho \in (0,1))$ 作用在布尔函数 $f$ 上时，会使高频傅里叶系数按 $\widehat{T_\rho f}(a) = \rho^{|a|}\widehat{f}(a)$ 指数衰减；所有单调布尔函数中，总影响力最大的是多数函数 $\mathrm{MAJ}_n$。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>高阶系数（$|a|$ 大）对翻转最敏感，经 $T_\rho$ 后被乘上 $\rho^{|a|}$ 迅速压扁；HW12 Q1(1) 严格证明了单调函数中 $\mathrm{MAJ}_n$ 总影响力最大，达到 $\Theta(\sqrt{n})$。`
    },
    {
      id: "t14", group: "final", ch: "Ch13 离散傅里叶变换", src: "HW12 Q1(2)",
      q: String.raw`存在一族平衡布尔函数 $f_n: \{0,1\}^n \to \{0,1\}$（$\Pr[f_n=1]=1/2$），使得所有坐标的影响力同时满足 $\max_{1\le i \le n} \Inf_i(f_n) = O(1/n)$。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>著名的 <strong>KKL 定理</strong>证明了对任何平衡布尔函数，必有 $\max_i \Inf_i(f) = \Omega\left(\frac{\log n}{n}\right)$（不可能做到 $O(1/n)$）！Tribes 函数达到 $\Theta\left(\frac{\log n}{n}\right)$ 已是渐近最优。`
    },
    {
      id: "t15", group: "final", ch: "Ch14 编码与假设检验", src: "Ch14.1",
      q: String.raw`存在某个非前缀码的“唯一可译码”，其平均码长可以严格小于同分布最优 Huffman 前缀码的平均码长。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>McMillan 定理证明：<strong>任何唯一可译码</strong>的码长都必须满足 Kraft 不等式 $\sum 2^{-\ell_i} \le 1$；而只要满足 Kraft 不等式就必存在同码长的前缀码！因此唯一可译码绝不能超越最优前缀码（Huffman 码）。`
    },
    {
      id: "t16", group: "final", ch: "Ch14 编码与假设检验", src: "Ch14.1",
      q: String.raw`对任意有限离散分布 $P$，四种常见熵总满足不等式链 $H_\infty(P) \le H_2(P) \le H(P) \le H_0(P)$。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>由 $\max_x P(x) \ge \sum P(x)^2$ 及 $-\log$ 的凸性（Jensen 不等式）立得，全等当且仅当 $P$ 在其支撑集上为均匀分布。`
    },
    {
      id: "t17", group: "final", ch: "Ch14 编码与假设检验", src: "HW10 Q1",
      q: String.raw`将 $\Bern(p)^n$ 的压缩映射限制为 $\mathbb{F}_2$ 上的线性映射 $f(x) = Hx$ 会严格损失最优渐近压缩率，使其大于 $h_2(p)$。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>HW10 Q1(2) 证明随机线性压缩器 $f(x) = Hx$ 依然能以指数小错误率达到相同的香农极限 $\alpha^* = h_2(p)$；并由此通过核空间 $\ker f$ 直接构造出达到容量 $1 - h_2(p)$ 的 BSC($p$) 信道码！`
    },
    {
      id: "t18", group: "final", ch: "Ch14 编码与假设检验", src: "Ch14.2",
      q: String.raw`最小汉明距离为 $d$ 的纠错码，在对抗最坏情况翻转错误时至多能唯一纠正 $\lfloor (d-1)/2 \rfloor$ 个错误；而在只发生擦除（已知错误位置）时至多能恢复 $d - 1$ 个擦除。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>翻转错误需保证以各码字为中心半径 $t$ 的汉明球互不相交（$2t < d \iff t \le \lfloor (d-1)/2 \rfloor$）；擦除时只要剩余位上任意两码字仍不同即可唯一恢复（允许最多 $d-1$ 个擦除）。`
    },
    {
      id: "t19", group: "final", ch: "Ch14 编码与假设检验", src: "HW10 Q3",
      q: String.raw`在 Neyman–Pearson 假设检验中，要对给定的假阳性上限最小化假阴性，只需考虑基于对数似然比 $L(x) = \ln\frac{Q(x)}{P(x)}$ 的阈值检验（边界处允许随机化）。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>这正是 HW10 Q3(1)–(2) 的 Neyman–Pearson 引理核心结论。`
    },
    {
      id: "t20", group: "final", ch: "Ch15 马尔可夫链", src: "Ch15.1",
      q: String.raw`若有限状态马尔可夫链不可约，且存在唯一的平稳分布 $\pi$，则对任意初始分布 $\mu$，必有极限 $\lim_{t \to \infty} \mu P^t = \pi$。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>漏掉了<strong>无周期（Aperiodic）</strong>条件！反例：2 状态翻转链 $P = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}$（周期 $T=2$），不可约且唯一平稳分布为 $(1/2, 1/2)$，但从 $(1,0)$ 出发在 $(1,0)$ 和 $(0,1)$ 间永远振荡不收敛！只有 Cesàro 平均 $\frac{1}{n}\sum_{j=1}^n \mu P^j$ 才一定收敛到 $\pi$（HW11 Q1）。`
    },
    {
      id: "t21", group: "final", ch: "Ch15 马尔可夫链", src: "Ch15.2",
      q: String.raw`若分布 $\pi$ 满足细致平衡条件 $\pi(x)P(x,y) = \pi(y)P(y,x)$，则 $\pi$ 必是平稳分布；反之，有限不可约链的平稳分布 $\pi$ 也一定满足细致平衡条件。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>前半句对，后半句错！反例：3-环上的单向顺时针游走 $0\to 1\to 2\to 0$，均匀分布 $\pi=(1/3,1/3,1/3)$ 是唯一平稳分布，但 $\pi(0)P(0,1)=1/3 \neq 0 = \pi(1)P(1,0)$，不满足细致平衡（不可逆）。`
    },
    {
      id: "t22", group: "final", ch: "Ch15 马尔可夫链", src: "HW11 Q4",
      q: String.raw`在整数格 $\mathbb{Z}^d$ 上的对称简单随机游走，当 $d = 1, 2$ 时返回原点的概率等于 $1$（常返），而当 $d \ge 3$ 时返回原点的概率严格小于 $1$（非常返）。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>Pólya 常返性定理（HW11 Q4）：返回概率 $= 1 \iff \sum_{t\ge 1} P^t(0,0) = \sum \Theta(t^{-d/2}) = \infty \iff d \le 2$。`
    },
    {
      id: "t23", group: "final", ch: "Ch16 图论与谱性质", src: "Ch16.7–8",
      q: String.raw`对无向图 $G$ 的拉普拉斯矩阵 $L = D - A$，特征值 $0$ 的重数等于 $G$ 的连通分量数；而对连通 $d$-正则图的邻接矩阵 $A$，$-d$ 是其特征值当且仅当 $G$ 是二分图。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>前者来自 $x^T L x = \sum_{(u,v)\in E}(x_u-x_v)^2$；后者对应二分图两部取 $\pm 1$ 构成的交替特征向量。`
    },
    {
      id: "t24", group: "final", ch: "Ch17 概率方法", src: "Ch17.5 & 17.8",
      q: String.raw`对于任意给定的大整数 $g$ 和 $k$，不存在围长（最短圈长）大于 $g$ 且色数大于 $k$ 的简单图，因为局部像树一样的图色数一定很小。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>Erdős 1959 年用 Alteration（删点修改法）证明了：对<strong>任意</strong> $g, k \ge 3$，都存在同时满足围长 $> g$ 且色数 $> k$ 的图！色数是全局性质，与局部无短圈（无三角形）没有必然联系。`
    },

    /* ===================== 期中基础 Ch01–Ch09 (24 题) ===================== */
    {
      id: "t25", group: "midterm", ch: "Ch01 集合与基数", src: "23期中 Q1",
      q: String.raw`对任意映射 $\varphi: X \to Y$ 和任意子集 $A, B \subseteq X$，均有 $\varphi(A \cap B) = \varphi(A) \cap \varphi(B)$。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>一般只有 $\varphi(A\cap B) \subseteq \varphi(A)\cap\varphi(B)$。反例：常值映射 $\varphi(1)=\varphi(2)=0$，取 $A=\{1\}, B=\{2\}$。仅当 $\varphi$ 为单射时恒取等号。`
    },
    {
      id: "t26", group: "midterm", ch: "Ch01 集合与基数", src: "24期中 Q1",
      q: String.raw`在 ZFC 集合论下，对任意集合 $A, B$，若 $|2^A| > |2^B|$，则必有 $|A| > |B|$。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>取逆否命题：在 ZFC 中基数可比，若 $|A| \le |B|$（存在单射 $A \hookrightarrow B$），自然诱导出幂集单射 $2^A \hookrightarrow 2^B$，故 $|2^A| \le |2^B|$！注意反方向 $|A| < |B| \implies |2^A| < |2^B|$ 才不必然成立。`
    },
    {
      id: "t27", group: "midterm", ch: "Ch01 集合与基数", src: "24期中 Q2",
      q: String.raw`集合 $S$ 上定义了全序关系 $\le$，若对每个 $x \in S$ 都存在直接后继 $s_x$（$x < s_x$ 且两者间无其他元素），则 $\le$ 必是 $S$ 上的良序关系。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>反例：$(\mathbb{Z}, \le)$ 每个元素都有直接后继 $x+1$，但 $\mathbb{Z}$ 没有最小元，不是良序！`
    },
    {
      id: "t28", group: "midterm", ch: "Ch02 命题逻辑", src: "25期中 Q1",
      q: String.raw`在经典命题逻辑中，对任意命题公式 $\varphi$，$\vdash \varphi$ 和 $\vdash \neg\varphi$ 有且只有一个成立。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>取单个原子命题 $\varphi = p$，既不可证 $p$，也不可证 $\neg p$（它们都不是重言式）！`
    },
    {
      id: "t29", group: "midterm", ch: "Ch02 命题逻辑", src: "25期中 Q2 / HW01",
      q: String.raw`在去掉 RAA 规则的直觉主义自然演绎系统中，可以推导出 Peirce 律 $((p \to q) \to p) \to p$。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>可用两世界 Kripke 模型 $w_0 < w_1,\ V(w_0)=\emptyset,\ V(w_1)=\{p\},\ q$ 永假直接证伪（HW01 Q5）。Peirce 律在直觉主义中与 RAA 等价。`
    },
    {
      id: "t30", group: "midterm", ch: "Ch02 命题逻辑", src: "HW01 Q2",
      q: String.raw`在命题自然演绎中，推导逆否式 $(p \to q) \to (\neg q \to \neg p)$ 不需要使用 RAA 规则，但推导其逆向 $(\neg q \to \neg p) \to (p \to q)$ 需要使用 RAA。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>证 $\neg p = p \to \bot$ 只需假设 $p$ 推 $\bot$ 再用 $\to I$；而从 $\neg\neg q$ 脱掉双否得到 $q$ 必须依赖 RAA！`
    },
    {
      id: "t31", group: "midterm", ch: "Ch03 一阶逻辑", src: "HW02 Q1",
      q: String.raw`在一阶逻辑中，公式 $\forall y\exists x\,P(x,y) \to \exists x\forall y\,P(x,y)$ 是逻辑有效的。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>方向反了！反例：取两元论域 $\{0,1\}$ 与 $P(x,y)$ 为等号 $x=y$，前件真（每人都有等于自己的人）而后件假（无人等于所有人）。只有 $\exists x\forall y\,P \to \forall y\exists x\,P$ 有效！`
    },
    {
      id: "t32", group: "midterm", ch: "Ch04 ZFC与不完备性", src: "25期中 Q3",
      q: String.raw`令 $S_0 = \emptyset,\ S_{i+1} = 2^{S_i}$，则在 ZFC 中 $\bigcup_{i \in \omega} S_i$ 是一个合法的集合。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>由幂集公理、无穷公理（$\omega$）、<strong>替代公理模式</strong>收集 $\{S_i : i\in\omega\}$，再用并集公理即得！`
    },
    {
      id: "t33", group: "midterm", ch: "Ch04 ZFC与不完备性", src: "25期中 Q12",
      q: String.raw`在 ZFC 中，若 $\in$ 关系构成集合 $S$ 上的严格全序（$x < y \iff x \in y$），则它自动构成 $S$ 上的良序。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>对任意非空子集 $T \subseteq S$，正则公理给出 $m \in T$ 使 $m \cap T = \emptyset$，再结合全序可比性知 $m$ 必是 $T$ 的最小元！`
    },
    {
      id: "t34", group: "midterm", ch: "Ch04 ZFC与不完备性", src: "HW02 Q5",
      q: String.raw`如果把所有在标准自然数模型 $\mathbb{N}$ 上为真的算术句子全体 $\mathrm{Th}(\mathbb{N})$ 作为公理系统，它既一致又完全，因此推翻了 Gödel 第一不完备定理。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>Gödel 定理要求公理系统是<strong>有效可公理化（可算法递归枚举）</strong>的，而 $\mathrm{Th}(\mathbb{N})$ 不可递归枚举，不满足前提，毫不矛盾！`
    },
    {
      id: "t35", group: "midterm", ch: "Ch05 初等数论", src: "25期中 Q4 & 概念",
      q: String.raw`在模 $m$ 算术中，任意 $d$ 次多项式同余方程 $f(x) \equiv 0 \pmod m$（首项系数不被 $m$ 整除）至多有 $d$ 个模 $m$ 不同的解。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>只有当 $m$ 是<strong>素数</strong>（$\mathbb{Z}_m$ 是域）时才成立！反例：模合数 $m=8$ 时，二次方程 $x^2 - 1 \equiv 0 \pmod 8$ 有 $1, 3, 5, 7$ 共 <strong>4 个解</strong>！`
    },
    {
      id: "t36", group: "midterm", ch: "Ch06 群与群作用", src: "25期中 Q5 & 反例库",
      q: String.raw`设有限群 $G$ 的阶为 $n$，若正整数 $d \mid n$，则 $G$ 必存在一个阶为 $d$ 的子群。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>Lagrange 定理的逆命题一般不成立！经典反例：12 阶交错群 $A_4$ <strong>没有 6 阶子群</strong>！（但对有限<strong>循环群</strong>甚至任意有限阿贝尔群，逆命题成立；对素数幂 $p^a \mid |G|$ 由 Sylow 第一定理也成立。）`
    },
    {
      id: "t37", group: "midterm", ch: "Ch06 群与群作用", src: "25期中 Q7",
      q: String.raw`有限阶循环群的任意子群一定是循环群，且直积 $\mathbb{Z}_m \times \mathbb{Z}_n$ 是循环群当且仅当 $\gcd(m, n) = 1$。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>循环群的子群和商群皆循环；$\mathbb{Z}_m \times \mathbb{Z}_n$ 中元素最大阶为 $\lcm(m,n)$，等于 $mn \iff \gcd(m,n)=1$。`
    },
    {
      id: "t38", group: "midterm", ch: "Ch06 群与群作用", src: "HW04 Q1",
      q: String.raw`对任意群 $G$，若 $\phi: G \to G$ 是群单同态（或满同态），则 $\phi$ 必是 $G$ 的自同构。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>仅对<strong>有限群</strong>成立！对无限群：$\phi: \mathbb{Z} \to \mathbb{Z},\ n \mapsto 2n$ 是单同态但不满；无限直和 $\bigoplus_{i\ge 1} \mathbb{Z}_2$ 的左移映射是满同态但不单！`
    },
    {
      id: "t39", group: "midterm", ch: "Ch06 群与群作用", src: "反例库",
      q: String.raw`直积 $G \times H$ 的任意子群一定形如 $G_1 \times H_1$（其中 $G_1 \le G, H_1 \le H$）。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>反例：$\mathbb{Z}_2 \times \mathbb{Z}_2$ 的对角子群 $\{(0,0), (1,1)\}$ 不能写成 $G_1 \times H_1$！`
    },
    {
      id: "t40", group: "midterm", ch: "Ch06 群与群作用", src: "反例库",
      q: String.raw`在交错群 $A_4$ 中，任意两个 3-轮换（如 $(123)$ 和 $(132)$）都是共轭的。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>同轮换型必共轭只对<strong>整个对称群 $S_n$</strong> 成立！在 $A_4$ 中，$(123)$ 的中心化子仅有 $\langle(123)\rangle$（阶 3），故其共轭类大小为 $12/3 = 4$，8 个 3-轮换分裂成两个大小为 4 的共轭类（$12 = 1+3+4+4$）！`
    },
    {
      id: "t41", group: "midterm", ch: "Ch07 环与理想", src: "25期中 Q6",
      q: String.raw`整系数多项式环 $\mathbb{Z}[x]$ 是唯一分解整环（UFD），也是主理想整环（PID）。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>$\mathbb{Z}[x]$ 是 UFD，但<strong>不是 PID</strong>！经典反例：理想 $(2, x)$ 不能由单个多项式生成。`
    },
    {
      id: "t42", group: "midterm", ch: "Ch07 环与理想", src: "HW05 Q1 & 反例库",
      q: String.raw`若含幺环 $R$（$1 \neq 0$）没有非平凡双边理想，则 $R$ 一定是域。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>漏了<strong>交换性</strong>！对域 $F$ 与 $n \ge 2$，矩阵环 $M_n(F)$ 是无非平凡双边理想的<strong>单环</strong>（HW05 Q1），但它既非交换又有零因子，不是域！`
    },
    {
      id: "t43", group: "midterm", ch: "Ch07 环与理想", src: "反例库",
      q: String.raw`在主理想整环（PID）中，每一个素理想都是极大理想。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>漏掉了<strong>“非零”</strong>二字！在 PID $\mathbb{Z}$ 中，零理想 $(0)$ 是素理想（$\mathbb{Z}/(0) \cong \mathbb{Z}$ 是整环），但它不是极大理想！正确表述：“PID 中每个<strong>非零</strong>素理想都是极大理想”。`
    },
    {
      id: "t44", group: "midterm", ch: "Ch07 环与理想", src: "反例库",
      q: String.raw`在任意整环中，不可约元一定就是素元。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>方向反了！整环中“素元 $\implies$ 不可约元”恒成立，但反之只在 UFD 中成立！反例：$\mathbb{Z}[\sqrt{-5}]$ 中 $2$ 不可约（范数方程 $a^2+5b^2=2$ 无解），但 $2 \mid (1+\sqrt{-5})(1-\sqrt{-5})=6$ 却不整除任一因子，不是素元！`
    },
    {
      id: "t45", group: "midterm", ch: "Ch08 域扩张与有限域", src: "期中校勘",
      q: String.raw`当 $r > 1$ 时，素数幂阶有限域 $\mathbb{F}_{p^r}$ 与整数模剩余类环 $\mathbb{Z}_{p^r}$ 同构。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>高频大坑！$r > 1$ 时 $\mathbb{Z}_{p^r}$ 有零因子（$p \cdot p^{r-1} \equiv 0$）根本不是域；而 $\mathbb{F}_{p^r}$ 特征为 $p$，是 $\mathbb{F}_p[x]/(f)$（$f$ 为 $r$ 次不可约多项式）。`
    },
    {
      id: "t46", group: "midterm", ch: "Ch08 域扩张与有限域", src: "期中校勘",
      q: String.raw`任意整环 $R$ 的单位群 $R^\times$ 的任意有限子群一定是循环群。`,
      ans: true,
      exp: String.raw`<strong>正确！</strong>HW06 Q1 / 25 期中 Q14 原题：把 $R$ 嵌入分式域 $\mathrm{Frac}(R)$，利用域上 $x^d - 1$ 至多 $d$ 个根与 $\sum_{d\mid n}\varphi(d)=n$ 即可证明！`
    },
    {
      id: "t47", group: "midterm", ch: "Ch08 域扩张与有限域", src: "期中校勘",
      q: String.raw`有限域 $\mathbb{F}_4$ 是有限域 $\mathbb{F}_8$ 的子域，因为 $4 \mid 8$。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>看的是<strong>指数整除</strong>而非阶整除！$\mathbb{F}_{p^a} \subseteq \mathbb{F}_{p^b} \iff a \mid b$。因为 $2 \nmid 3$，所以 $\mathbb{F}_{2^2}$ 不是 $\mathbb{F}_{2^3}$ 的子域（按维数塔式公式 $[\mathbb{F}_8:\mathbb{F}_2]=3$ 不能被 $2$ 整除）！`
    },
    {
      id: "t48", group: "midterm", ch: "Ch09 组合计数与Polya", src: "反例库",
      q: String.raw`给正 $n$ 边形顶点用 $c$ 种颜色染色，允许旋转和翻转（$D_n$ 群，阶 $2n$），则本质不同的染色总数可以直接用总染色数 $c^n$ 除以群阶 $2n$ 得到。`,
      ans: false,
      exp: String.raw`<strong>错误！</strong>只有当群作用完全自由（无非平凡不动点）时才可直接除以 $|G|$；染色中存在全同色等大量不动点！反例：$n=4, c=2$ 时 $2^4/8 = 2$，而 Burnside 正确答案为 $6$！`
    }
  ],

  /* ===================== HW01–HW12 & 期中卷 索引矩阵 ===================== */
  hwGroups: [
    {
      title: "HW08 · 概率与散度", group: "final",
      topic: "泊松可加性 · 容斥积分 · 硬币图案期望 · 熵凹性 · DPI · Pinsker · Shearer",
      pdf: "assets/hw/HW08/HW08.pdf", solPdf: "assets/hw/HW08/HW08_full_solutions.pdf",
      items: [
        { code: "Q1", label: "泊松分布可加性与条件二项分布", qid: "q10-01" },
        { code: "Q2", label: "容斥与积分求相关事件并集概率 (2024/2025)", qid: "q10-02" },
        { code: "Q3", label: "首次出现 HHH / HHT / HTH 期望 (14, 8, 10)", qid: "q10-03" },
        { code: "Q5–6", label: "互信息=KL散度 & 散度/互信息 DPI 证明", qid: "q11-01" },
        { code: "Q7", label: "由 DPI 推导 Pinsker 不等式", qid: "q11-02" },
        { code: "Q8", label: "三变量熵不等式与 Shearer 投影定理", qid: "q11-03" }
      ]
    },
    {
      title: "HW09 · 集中不等式与压缩", group: "final",
      topic: "Chernoff 三大推广 · Sanov=Chernoff 指数 · 几何最大熵 · Slepian-Wolf · 信道容量",
      pdf: "assets/hw/HW09/HW09.pdf", solPdf: "assets/hw/HW09/HW09_solutions.pdf",
      items: [
        { code: "Q1", label: "Chernoff 界：Bernoulli / [0,1]独立 / 无放回抽样", qid: "q12-01" },
        { code: "Q2", label: "一般分布 Sanov 与 Chernoff 指数率等价性", qid: "q12-02" },
        { code: "Q3", label: "给定均值自然数最大熵（几何分布）", qid: "q14-01" },
        { code: "Q4–5", label: "Slepian–Wolf 速率域 & Z信道容量与极小极大", qid: "k14-02" }
      ]
    },
    {
      title: "HW10 · 假设检验与信道编码", group: "final",
      topic: "线性压缩构造 BSC 信道码 · 随机 vs GV 纠错码 · Neyman–Pearson & 错误指数",
      pdf: "assets/hw/HW10/HW10.pdf", solPdf: "assets/hw/HW10/HW10_solution.pdf",
      items: [
        { code: "Q1", label: "线性源压缩器构造容量最优 BSC(p) 信道码", qid: "q14-02" },
        { code: "Q2", label: "[ℓ,n,d]₂ 纠错码：随机选码(2n) vs 贪心 GV(n)", qid: "q14-03" },
        { code: "Q3", label: "似然比充分性 · Neyman–Pearson · 错误指数边界", qid: "q14-04" }
      ]
    },
    {
      title: "HW11 · 马尔可夫链", group: "final",
      topic: "Cesàro 收敛 · 周期与单位根特征值 · Z/Zᵈ 常返性 · 混合时间次可乘 · 图染色耦合",
      pdf: "assets/hw/HW11/HW11.pdf",
      items: [
        { code: "Q1–2", label: "Cesàro 平均收敛 & 特征值 1 唯一与周期 T 次根", qid: "q15-01" },
        { code: "Q3–4", label: "ℤ 偏置游走返回概率 & ℤᵈ Pólya 常返性定理", qid: "q15-02" },
        { code: "Q5–6", label: "混合时间次可乘性 & 图 C>5Δ 染色 Glauber 混合", qid: "q15-03" }
      ]
    },
    {
      title: "HW12 · 离散傅里叶变换", group: "final",
      topic: "单调最大影响 MAJ / 平衡 Tribes · 6大 DFT 恒等式 · Weil 界二次剩余 · 噪音算子 T_ρ",
      pdf: "assets/hw/HW12/HW12.pdf",
      items: [
        { code: "Q1", label: "单调最大总影响 MAJₙ & 平衡最小最大影响 Tribes", qid: "q13-02" },
        { code: "Q2", label: "布尔 DFT 六大变换恒等式与方差公式", qid: "q13-01" },
        { code: "Q3", label: "Weil 界证明连续 Legendre 符号覆盖任意比特串", qid: "q13-04" },
        { code: "Q4", label: "噪音算子 T_ρ 作用在 {0,1}ⁿ 与 {±1}ⁿ 傅里叶系数", qid: "q13-03" }
      ]
    },
    {
      title: "HW01 · 朴素集合论与命题逻辑", group: "midterm",
      topic: "Peirce 律自然演绎 · RAA 等价模式 · System K · Kripke 反模型 · 良序比较",
      pdf: "assets/hw/HW01/HW01.pdf",
      items: [
        { code: "Q1–2", label: "Peirce 律自然演绎 & 双否消去与 Peirce 等价", qid: "q2-01" },
        { code: "Q3", label: "System K 证明逆否式 (p→q)→(¬q→¬p)", qid: "q2-02" },
        { code: "Q5", label: "两世界 Kripke 反模型证直觉主义不完备", qid: "k2-03" },
        { code: "Q6", label: "任意两良序集合的势必可比（初段序同构）", qid: "q1-01" }
      ]
    },
    {
      title: "HW02 · 一阶逻辑与 ZFC", group: "midterm",
      topic: "量词交换推导 · PA 加法归纳 · 函数 ZFC 编码 · 正则公理 · Gödel 不完备性",
      pdf: "assets/hw/HW02/HW02.pdf",
      items: [
        { code: "Q1", label: "∃x∀yP → ∀y∃xP 自然演绎与逆向二元反例", qid: "q3-01" },
        { code: "Q4", label: "正则公理排除 2-环与无穷属于下降链", qid: "k4-02" },
        { code: "Q5", label: "Lindenbaum 补全 ZFC 为何不违背 Gödel 定理", qid: "q4-01" }
      ]
    },
    {
      title: "HW03 · 初等数论与群基础", group: "midterm",
      topic: "指数型 gcd · 有理逼近 μ(x)=1 · 自逆群交换 · 有限阿贝尔群乘积/Wilson · 换位子群",
      pdf: "assets/hw/HW03/HW03.pdf", solPdf: "assets/hw/HW03/hw03-lw.pdf",
      items: [
        { code: "Q1", label: "gcd(2ᵐ−1, 2ⁿ−1) = 2^{gcd(m,n)} − 1", qid: "q5-01" },
        { code: "Q4", label: "有限阿贝尔群元素乘积与 Wilson 定理", qid: "q6-01" },
        { code: "Q5", label: "换位子群 G' 正规性与 S₄ 可解链", qid: "k6-02" }
      ]
    },
    {
      title: "HW04 · 群同态、类方程与 Sylow", group: "midterm",
      topic: "无限群反例 · Inn⊴Aut · 安全素数 Z_{n²}ˣ · 正方体≅S₄ · 互素唯一正规 · pq 阶群",
      pdf: "assets/hw/HW04/HW04.pdf", solPdf: "assets/hw/HW04/HW04_solutions.pdf",
      items: [
        { code: "Q3", label: "安全素数乘积单位群同构 Z_{n²}ˣ ≅ Z_nˣ × Z_n", qid: "q6-02" },
        { code: "Q4", label: "正方体旋转群 ≅ S₄ 与类方程几何解释", qid: "q6-03" },
        { code: "Q6", label: "Sylow 分类 pq 阶非循环半直积群", qid: "k6-04" }
      ]
    },
    {
      title: "HW05 · 环、理想与链条件", group: "midterm",
      topic: "矩阵环单环与理想分类 M_n(I) · 环版本 CRT · ACC/DCC 与 DCC 整环必域",
      pdf: "assets/hw/HW05/HW05.pdf",
      items: [
        { code: "Q1", label: "M_n(F) 是单环 & M_n(R) 理想必为 M_n(I)", qid: "q7-01" },
        { code: "Q2–3", label: "环版本 CRT & DCC 整环必为域", qid: "q7-02" }
      ]
    },
    {
      title: "HW06 · 域、计数、容斥与 MDS", group: "midterm",
      topic: "整环有限单位子群循环 · 布尔多项式次数 · 生成函数 · 囚犯长轮换 · 子集反演与 MDS",
      pdf: "assets/hw/HW06/HW06.pdf",
      items: [
        { code: "Q1", label: "整环有限乘法子群必循环（嵌入分式域）", qid: "k8-02" },
        { code: "Q4", label: "长轮换计数 n!/k 与 100 囚犯最优策略", qid: "q9-01" },
        { code: "Q5–6", label: "子集格 Möbius 反演与 MDS 矩阵全非零解", qid: "q9-02" }
      ]
    },
    {
      title: "25期中真题 · 综合精选", group: "midterm",
      topic: "10道判断/填空 + PA 结合律 · 正则良序 · 紧致性非标准模型 · pq阶群 · 121元域同构",
      pdf: "assets/EX/25midterm.pdf", solPdf: "assets/EX/25midterm-sol.pdf",
      items: [
        { code: "Q10", label: "𝔽₂[x] 中 10 次首一不可约多项式计数 (=99)", qid: "k8-03" },
        { code: "Q13", label: "PA 不可数非标准模型的一致性严格论证", qid: "q3-02" },
        { code: "Q16", label: "构造 𝔽₁₁[x]/(x²+1) ≅ 𝔽₁₁[y]/(y²+2y+2) 显式同构", qid: "q8-01" }
      ]
    }
  ]
};
