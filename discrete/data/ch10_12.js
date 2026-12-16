/* ==========================================================================
   data/ch10_12.js — Ch10 概率基础 · Ch11 信息论基础 · Ch12 集中不等式与 Sanov
   期末核心第一模块（完整覆盖 HW08 Q1–Q8, HW09 Q1–Q2 及第 12 章详细讲义）
   ========================================================================== */
window.CONTENT = window.CONTENT || [];

window.CONTENT.push(
  {
    id: "ch10",
    num: "10",
    group: "final",
    hwTag: "HW08 Q1–Q3",
    title: "离散概率基础与概率生成函数",
    subtitle: "条件概率与 Bayes · 期望线性性与方差 · PGF · 常见分布 · 首步分析",
    intro: String.raw`本章是后半学期所有主题（信息论、集中不等式、马尔可夫链、概率方法）的共同语言。重点掌握：期望的线性性（无需独立！）、概率生成函数（PGF）算和与矩、常见分布的记忆与可加性，以及用状态机首步分析求“首次命中期望时间”。`,
    guide: {
      why: String.raw`把“随机事件”用分布、期望、方差和生成函数定量刻画，就能回答“平均要等多久？”“两个独立随机量相加服从什么分布？”等核心问题。`,
      links: String.raw`PGF 是第 9 章 OGF 的概率化身；首步分析法将在第 15 章马尔可夫链中升级为调和函数与命中时间；五大常见分布贯穿 Ch11–Ch17 全部内容。`,
      order: String.raw`先熟记五大常见分布的 PMF/期望/方差/PGF → 掌握“无需独立的期望线性性”与指示变量拆分法 → 精做 HW08 Q1–Q3（尤其是 Q3 抛硬币图案状态机）。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=84" },
      { label: "HW08 原题", href: "assets/hw/HW08/HW08.pdf" },
      { label: "HW08 逐题详解", href: "assets/hw/HW08/HW08_full_solutions.pdf" }
    ],
    knowledge: [
      {
        id: "k10-01",
        title: "期望线性性、方差、指示变量与尾求和公式",
        tags: ["期望线性性", "方差", "指示变量", "尾求和"],
        body: String.raw`<ul>
  <li><strong>期望线性性（最强工具）</strong>：对<strong>任意</strong>随机变量 $X_1, \dots, X_n$（<strong>完全不需要独立！</strong>）及常数 $a_i$，
  $$\mathbb{E}\left[\sum_{i=1}^n a_i X_i\right] = \sum_{i=1}^n a_i \mathbb{E}[X_i].$$</li>
  <li><strong>指示变量法</strong>：若 $A$ 为事件，令 $\mathbf{1}_A \in \{0,1\}$，则 $\mathbb{E}[\mathbf{1}_A] = \Pr[A]$。计数型随机变量拆成 $\sum \mathbf{1}_{A_i}$ 往往瞬间算出期望。</li>
  <li><strong>非负整数尾求和公式</strong>：若 $X$ 取值于 $\mathbb{N}$，则
  $$\mathbb{E}[X] = \sum_{k=1}^{\infty} \Pr[X \ge k].$$</li>
  <li><strong>方差与协方差</strong>：$\Var(X) = \mathbb{E}[(X - \mathbb{E}X)^2] = \mathbb{E}[X^2] - (\mathbb{E}X)^2$；对一般和有
  $$\Var\left(\sum_{i=1}^n X_i\right) = \sum_{i=1}^n \Var(X_i) + 2 \sum_{i < j} \Cov(X_i, X_j).$$
  只有当 $X_i$ <strong>两两不相关（特别地，两两独立）</strong>时，方差才直接可加！</li>
</ul>
<div class="intuition">为什么“期望总是可加，方差却要看独立性”？因为期望只关心一阶平均（线性算子），而方差要展开平方 $(\sum X_i)^2$，必然产生交叉项 $X_i X_j$，这正是协方差的来源。</div>`,
        tip: String.raw`记住区分：$\mathbb{E}[XY] = \mathbb{E}[X]\mathbb{E}[Y]$ 只需不相关（如独立），但 $\mathbb{E}[X+Y]=\mathbb{E}[X]+\mathbb{E}[Y]$ <strong>永远成立</strong>；条件期望满足全期望公式 $\mathbb{E}[X] = \mathbb{E}[\mathbb{E}[X \mid Y]]$。`
      },
      {
        id: "k10-02",
        title: "概率生成函数（PGF）及其三大魔法",
        tags: ["PGF", "生成函数", "独立求和"],
        body: String.raw`<p>对取值于 $\mathbb{N}$ 的离散随机变量 $X$，定义其<strong>概率生成函数（PGF）</strong>为</p>
$$G_X(s) = \mathbb{E}[s^X] = \sum_{k=0}^{\infty} \Pr[X=k]\,s^k \qquad (|s| \le 1).$$
<ul>
  <li><strong>魔法 1（归一化与矩）</strong>：$G_X(1) = 1$；<strong>$\mathbb{E}[X] = G_X'(1)$</strong>；二阶阶乘矩 $\mathbb{E}[X(X-1)] = G_X''(1)$，故
  $$\Var(X) = G_X''(1) + G_X'(1) - (G_X'(1))^2.$$</li>
  <li><strong>魔法 2（独立和变乘积）</strong>：若 $X, Y$ 相互独立，则
  $$G_{X+Y}(s) = \mathbb{E}[s^{X+Y}] = \mathbb{E}[s^X]\mathbb{E}[s^Y] = G_X(s) G_Y(s).$$</li>
  <li><strong>魔法 3（分布唯一性）</strong>：PGF 的幂级数系数就是分布本身，因此 $G_X(s) = G_Y(s) \implies X, Y$ 同分布！例如独立泊松求和：$G_{X+Y}(s) = e^{\lambda_1(s-1)} e^{\lambda_2(s-1)} = e^{(\lambda_1+\lambda_2)(s-1)}$，一行秒证 $X+Y \sim \Poisson(\lambda_1+\lambda_2)$！</li>
</ul>`,
        tip: String.raw`同理，矩生成函数（MGF）$M_X(t) = \mathbb{E}[e^{tX}] = G_X(e^t)$ 会在 Ch12 推导 Chernoff 不等式时大显身手！`
      },
      {
        id: "k10-03",
        title: "五大常见离散分布全景速查",
        tags: ["Bernoulli", "Binomial", "Geometric", "Poisson"],
        body: String.raw`<div class="table-wrap"><table><thead><tr><th>分布</th><th>概率质量 $\Pr[X=k]$</th><th>期望 $\mathbb{E}[X]$</th><th>方差 $\Var(X)$</th><th>PGF $G_X(s)$</th></tr></thead><tbody>
<tr><td>$\Bern(p)$</td><td>$p^k(1-p)^{1-k}\ (k\in\{0,1\})$</td><td>$p$</td><td>$p(1-p)$</td><td>$1-p+ps$</td></tr>
<tr><td>$\Bin(n,p)$</td><td>$\binom{n}{k}p^k(1-p)^{n-k}$</td><td>$np$</td><td>$np(1-p)$</td><td>$(1-p+ps)^n$</td></tr>
<tr><td>$\Geom(p)$（从 1 起）</td><td>$(1-p)^{k-1}p\ (k \ge 1)$</td><td>$1/p$</td><td>$(1-p)/p^2$</td><td>$\frac{ps}{1-(1-p)s}$</td></tr>
<tr><td>$\Poisson(\lambda)$</td><td>$e^{-\lambda}\frac{\lambda^k}{k!}\ (k \ge 0)$</td><td>$\lambda$</td><td>$\lambda$</td><td>$e^{\lambda(s-1)}$</td></tr>
<tr><td>均匀 $\Unif(\{1,\dots,n\})$</td><td>$1/n$</td><td>$(n+1)/2$</td><td>$(n^2-1)/12$</td><td>$\frac{s(1-s^n)}{n(1-s)}$</td></tr>
</tbody></table></div>
<div class="intuition"><strong>Poisson 分布从哪来？</strong>它是“稀有事件大量独立试验”的极限：当 $n \to \infty, p \to 0$ 且 $np \to \lambda$ 时，$\Bin(n,p) \to \Poisson(\lambda)$！几何分布则满足独特的<strong>无记忆性</strong>：$\Pr[X > m+n \mid X > m] = \Pr[X > n]$。</div>`,
        tip: String.raw`几何分布有两种常见约定（$k \ge 1$ 计总次数 vs $k \ge 0$ 计失败次数），做题时务必先看清取值域是 $\mathbb{N}=\{0,1,\dots\}$ 还是 $\mathbb{Z}_{>0}=\{1,2,\dots\}$（详见 HW09 Q3 最大熵题）！`
      }
    ],
    questions: [
      {
        id: "q10-01",
        title: "泊松分布的可加性与条件二项分布",
        kind: "作业",
        source: "HW08 Q1",
        star: true,
        tags: ["Poisson", "二项分布", "条件分布"],
        statement: String.raw`设独立随机变量 $X \sim \Poisson(\lambda_1)$，$Y \sim \Poisson(\lambda_2)$，令 $Z = X + Y$。<br>(1) 证明 $Z \sim \Poisson(\lambda_1 + \lambda_2)$。<br>(2) 对任意 $n, k \in \mathbb{N}$，求条件分布 $\Pr[X = k \mid Z = n]$。`,
        idea: String.raw`(1) 用全概率公式卷积并用二项式定理收拢（或直接乘 PGF）；(2) 直接写 Bayes 定义 $\Pr[X=k, Y=n-k]/\Pr[Z=n]$，指数项 $e^{-(\lambda_1+\lambda_2)}$ 完美约掉，自然化出二项分布！`,
        answer: String.raw`<p><strong>(1) 证明可加性</strong>：对任意 $n \in \mathbb{N}$，由独立性与全概率公式：
$$\Pr[Z=n] = \sum_{k=0}^n \Pr[X=k]\Pr[Y=n-k] = \sum_{k=0}^n e^{-\lambda_1}\frac{\lambda_1^k}{k!} e^{-\lambda_2}\frac{\lambda_2^{n-k}}{(n-k)!} = \frac{e^{-(\lambda_1+\lambda_2)}}{n!} \sum_{k=0}^n \binom{n}{k}\lambda_1^k \lambda_2^{n-k} = e^{-(\lambda_1+\lambda_2)} \frac{(\lambda_1+\lambda_2)^n}{n!}.$$
故 $Z \sim \Poisson(\lambda_1+\lambda_2)$。</p>
<p><strong>(2) 条件分布</strong>：当 $\lambda_1+\lambda_2 > 0$ 且 $0 \le k \le n$ 时，
$$\Pr[X=k \mid Z=n] = \frac{\Pr[X=k]\Pr[Y=n-k]}{\Pr[Z=n]} = \frac{e^{-(\lambda_1+\lambda_2)} \frac{\lambda_1^k \lambda_2^{n-k}}{k!(n-k)!}}{e^{-(\lambda_1+\lambda_2)} \frac{(\lambda_1+\lambda_2)^n}{n!}} = \binom{n}{k}\left(\frac{\lambda_1}{\lambda_1+\lambda_2}\right)^k \left(\frac{\lambda_2}{\lambda_1+\lambda_2}\right)^{n-k}.$$
当 $k > n$ 时概率为 $0$。即 $X \mid (Z=n) \sim \Bin\left(n, \frac{\lambda_1}{\lambda_1+\lambda_2}\right)$！$\blacksquare$</p>`,
        note: String.raw`几何/物理直觉：两束独立的泊松到达流（速率 $\lambda_1, \lambda_2$）合并后是速率 $\lambda_1+\lambda_2$ 的泊松流；若已知总共到达了 $n$ 个事件，每个事件独立地以概率 $\frac{\lambda_1}{\lambda_1+\lambda_2}$ 来自第一束流！`
      },
      {
        id: "q10-02",
        title: "利用容斥原理与积分技巧求相关事件并集概率",
        kind: "作业",
        source: "HW08 Q2",
        tags: ["容斥原理", "积分求和"],
        statement: String.raw`事件 $E_1, \dots, E_{2024}$ 满足对任意非空子集 $S \subseteq [2024]$，均有 $\Pr[\bigcap_{i\in S} E_i] = \frac{1}{|S|+1}$。计算 $\Pr[\bigcup_{i=1}^{2024} E_i]$。`,
        idea: String.raw`套容斥得到交替二项和 $\sum_{k=1}^m (-1)^{k+1}\binom{m}{k}\frac{1}{k+1}$。遇到分母 $k+1$ 立刻想到“$\frac{1}{k+1} = \int_0^1 t^k dt$”（或直接凑 $\binom{m+1}{k+1}$）！`,
        answer: String.raw`<p>记 $m = 2024$。由容斥原理：
$$\Pr\left[\bigcup_{i=1}^m E_i\right] = \sum_{k=1}^m (-1)^{k+1} \binom{m}{k} \frac{1}{k+1}.$$
<strong>方法一（积分法）</strong>：利用 $\frac{1}{k+1} = \int_0^1 t^k\,dt$，交换有限求和与积分：
$$\int_0^1 \sum_{k=1}^m (-1)^{k+1}\binom{m}{k} t^k\,dt = \int_0^1 \left(1 - (1-t)^m\right) dt = \left[t + \frac{(1-t)^{m+1}}{m+1}\right]_0^1 = 1 - \frac{1}{m+1} = \frac{m}{m+1}.$$
<strong>方法二（组合恒等式）</strong>：$\frac{1}{k+1}\binom{m}{k} = \frac{1}{m+1}\binom{m+1}{k+1}$，代入即得 $\frac{1}{m+1}\left(1 - (1-1)^{m+1}\right) = \frac{m}{m+1}$？注意补齐 $k=0$ 项：$1 - \frac{1}{m+1}\sum_{j=0}^{m+1}(-1)^j\binom{m+1}{j}$——更直接写为 $\frac{1}{m+1}\sum_{j=1}^{m+1}(-1)^{j}\binom{m+1}{j}\cdot(-1) = \frac{m}{m+1}$！代入 $m=2024$ 得 $\frac{2024}{2025}$。$\blacksquare$</p>`,
        note: String.raw`概率模型直觉：从 $[0,1]$ 均匀取数 $U_0, U_1, \dots, U_m$，令 $E_i = \{U_i > U_0\}$，则 $\Pr[\bigcap_{i\in S} E_i] = \frac{1}{|S|+1}$（$U_0$ 是 $|S|+1$ 个数里最小的），并集概率就是“$U_0$ 不是全部 $m+1$ 个数里最大的”，显然等于 $\frac{m}{m+1}$！`
      },
      {
        id: "q10-03",
        title: "连续抛均匀硬币首次出现 HHH / HHT / HTH 的期望次数",
        kind: "作业",
        source: "HW08 Q3",
        star: true,
        tags: ["首步分析", "期望", "状态机", "高频经典"],
        statement: String.raw`独立反复投掷均匀硬币，求首次出现连续图案 $HHH$、$HHT$、$HTH$ 的期望投掷次数 $\mathbb{E}[T_{HHH}]$、$\mathbb{E}[T_{HHT}]$、$\mathbb{E}[T_{HTH}]$。`,
        idea: String.raw`用 KMP 前缀自动机的思想！定义状态为“当前已匹配目标的最长前缀长度”（长度 $0, 1, 2$），对每个状态列出“走一步后的期望方程组”（首步分析），解 3 元一次方程即可！`,
        answer: String.raw`<p>设 $e_0, e_1, e_2$ 分别为当前匹配长度 $0, 1, 2$ 时，距离首次命中所需的期望剩余步数（$e_3 = 0$）。</p>
<ul>
  <li><strong>① 目标 $HHH$</strong>（状态 $\emptyset, H, HH$）：任何时候掷出 $T$ 都必须清零回状态 0！
  $$e_0 = 1 + \frac{1}{2}e_1 + \frac{1}{2}e_0,\quad e_1 = 1 + \frac{1}{2}e_2 + \frac{1}{2}e_0,\quad e_2 = 1 + \frac{1}{2}\cdot 0 + \frac{1}{2}e_0.$$
  解得 $e_0 - e_1 = 2 \Rightarrow e_1 = e_0 - 2$；$e_2 = 1 + \frac{1}{2}e_0$；代入第二式得 $e_0 = 14$（$(e_0,e_1,e_2) = (14,12,8)$）。</li>
  <li><strong>② 目标 $HHT$</strong>（状态 $\emptyset, H, HH$）：<strong>关键差异</strong>在于已出现 $HH$ 后若再掷出 $H$，末尾仍是 $HH$（留在状态 2！）；掷出 $T$ 直接命中！
  $$b_0 = 1 + \frac{1}{2}b_1 + \frac{1}{2}b_0,\quad b_1 = 1 + \frac{1}{2}b_2 + \frac{1}{2}b_0,\quad b_2 = 1 + \frac{1}{2}b_2 + \frac{1}{2}\cdot 0.$$
  第三式直接解出 $b_2 = 2$，回代得 $b_1 = 6, b_0 = 8$！</li>
  <li><strong>③ 目标 $HTH$</strong>（状态 $\emptyset, H, HT$）：在状态 $H$ 掷出 $H$ 仍留在 $H$；在 $HT$ 掷出 $T$ 清零回 $\emptyset$，掷出 $H$ 命中！
  $$c_0 = 1 + \frac{1}{2}c_1 + \frac{1}{2}c_0,\quad c_1 = 1 + \frac{1}{2}c_1 + \frac{1}{2}c_2,\quad c_2 = 1 + \frac{1}{2}\cdot 0 + \frac{1}{2}c_0.$$
  解得 $(c_0, c_1, c_2) = (10, 8, 6)$。</li>
</ul>
<p><strong>最终结论</strong>：$\mathbb{E}[T_{HHH}] = 14,\ \mathbb{E}[T_{HHT}] = 8,\ \mathbb{E}[T_{HTH}] = 10$！$\blacksquare$</p>`,
        note: String.raw`<strong>超神速验算口诀（Conway 鞅公式）</strong>：对长度为 $L$ 的均匀硬币图案 $w$，$\mathbb{E}[T_w] = \sum_{k \in \text{Borders}(w)} 2^k$！<br>• $HHH$ 自身后缀=前缀长度有 $3,2,1 \implies 2^3+2^2+2^1 = 14$！<br>• $HHT$ 只有长度 $3 \implies 2^3 = 8$！<br>• $HTH$ 有长度 $3,1 \implies 2^3+2^1 = 10$！（考场可秒验答案，过程仍写方程组最稳妥！）`
      }
    ],
    cheats: [
      {
        title: "第 10 章 概率计算速查",
        html: String.raw`<ul>
  <li>独立泊松：$X\sim\Poisson(\lambda_1), Y\sim\Poisson(\lambda_2) \implies X+Y\sim\Poisson(\lambda_1+\lambda_2)$，$X\mid(X+Y=n) \sim \Bin(n, \frac{\lambda_1}{\lambda_1+\lambda_2})$。</li>
  <li>PGF 求矩：$\mathbb{E}[X]=G'(1)$，$\Var(X)=G''(1)+G'(1)-(G'(1))^2$；独立和 $G_{X+Y}=G_X G_Y$。</li>
  <li>硬币图案期望：$E[T_{HHH}]=14, E[T_{HTH}]=10, E[T_{HHT}]=8$（重叠 border 越多，失败惩罚越重，期望越大）。</li>
</ul>`
      }
    ]
  },

  {
    id: "ch11",
    num: "11",
    group: "final",
    hwTag: "HW08 Q4–Q8",
    title: "信息论基础：熵、互信息与 KL 散度",
    subtitle: "Shannon 熵 · 联合/条件熵链式法则 · 互信息 · KL 散度 · DPI · Pinsker · Shearer",
    intro: String.raw`信息论用对数把“不确定性”“相关性”和“两个分布的差异”变成严格可计算的数量。本章建立全部基础恒等式与不等式：熵的凹性、链式法则、Gibbs 非负性、数据处理不等式（DPI）、Pinsker 不等式以及 Shearer 投影不等式。`,
    guide: {
      why: String.raw`如何定量回答“一个随机变量包含多少比特信息？”“知道 $Y$ 后能减少对 $X$ 多少不确定性？”“分布 $P$ 和 $Q$ 离得有多远？”熵、互信息和 KL 散度就是信息科学的三把尺子。`,
      links: String.raw`KL 散度 $D(P\|Q)$ 直接决定 Ch12 的 Chernoff/Sanov 指数率与 Ch14 的假设检验边界；熵 $H(X)$ 与互信息 $I(X;Y)$ 分别决定 Ch14 信源压缩与信道传输的终极物理极限！`,
      order: String.raw`先在「互动实验室 ① 熵与 KL」里亲手试几个分布 → 画熟两变量熵的 Venn 图 → 吃透 HW08 Q4–Q8 这五道承上启下的核心证明题！`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=90" },
      { label: "Ch14–15 详编讲义", href: "assets/reference/discrete_ch14_15.pdf" },
      { label: "HW08 原题", href: "assets/hw/HW08/HW08.pdf" },
      { label: "HW08 逐题详解", href: "assets/hw/HW08/HW08_full_solutions.pdf" }
    ],
    knowledge: [
      {
        id: "k11-01",
        title: "Shannon 熵、联合熵、条件熵与链式法则",
        tags: ["熵", "条件熵", "链式法则", "凹函数"],
        body: String.raw`<p>约定 $0 \log 0 := 0$（信息论一般用 $\log_2$，单位 bit）。对离散随机变量 $X \sim P$，定义<strong>自信息</strong> $-\log_2 P(x)$ 及 <strong>Shannon 熵</strong>：</p>
$$H(X) = -\sum_{x} P(x) \log_2 P(x) = \mathbb{E}\left[\log_2 \frac{1}{P(X)}\right].$$
<ul>
  <li><strong>基本界</strong>：$0 \le H(X) \le \log_2 |\mathcal{X}|$；左边取等 $\iff X$ 确定性；右边取等 $\iff X$ 均匀分布。</li>
  <li><strong>凹性（HW08 Q4）</strong>：$H[\lambda P + (1-\lambda)Q] \ge \lambda H[P] + (1-\lambda) H[Q]$（混合两个分布只会增加不确定性！）。</li>
  <li><strong>联合熵与条件熵</strong>：$H(X,Y) = -\sum_{x,y} P(x,y)\log P(x,y)$；$H(Y \mid X) = \sum_x P(x) H(Y \mid X=x) = -\sum_{x,y} P(x,y)\log P(y \mid x)$。</li>
  <li><strong>链式法则（Chain Rule）</strong>：
  $$H(X_1, X_2, \dots, X_n) = \sum_{i=1}^n H(X_i \mid X_1, \dots, X_{i-1}).$$</li>
  <li><strong>条件不增熵（Conditioning reduces entropy）</strong>：$H(X \mid Y) \le H(X)$，取等 $\iff X \perp Y$。推论次可加性：$H(X,Y) \le H(X)+H(Y)$。</li>
</ul>`,
        tip: String.raw`<strong>直觉避坑</strong>：虽然平均条件熵 $H(X \mid Y) \le H(X)$ 恒成立，但对某一个<strong>具体</strong>取值 $y$，单点条件熵 $H(X \mid Y=y)$ <strong>完全可能大于 $H(X)$</strong>！例如 $P(Y=0)=0.99$ 时 $X$ 确定，但 $P(Y=1)=0.01$ 时 $X$ 均匀分布！`
      },
      {
        id: "k11-02",
        title: "互信息 $I(X;Y)$ 与 KL 散度 $D(P \\| Q)$",
        tags: ["互信息", "KL散度", "Gibbs不等式", "链式法则"],
        body: String.raw`<p><strong>KL 散度（相对熵）</strong>衡量用错误模型 $Q$ 替代真实分布 $P$ 的额外编码代价：</p>
$$D(P \| Q) = \sum_{x} P(x) \log \frac{P(x)}{Q(x)}.$$
<ul>
  <li><strong>Gibbs 不等式（非负性）</strong>：$D(P \| Q) \ge 0$，且取等 $\iff P = Q$。（证明：用 $\ln u \le u - 1$ 或 Jensen 不等式对 $-\log$ 凸性一步即得！）</li>
  <li><strong>注意非对称性</strong>：一般 $D(P \| Q) \neq D(Q \| P)$，且不满足三角不等式，故不是严格意义上的度量距离。若存在 $x$ 使 $P(x) > 0$ 而 $Q(x) = 0$，则 $D(P\|Q) = +\infty$。</li>
  <li><strong>互信息（对称、非负）</strong>：
  $$I(X; Y) = H(X) - H(X \mid Y) = H(Y) - H(Y \mid X) = H(X) + H(Y) - H(X, Y) = D(P_{XY} \| P_X P_Y) \ge 0.$$
  取等 $I(X;Y) = 0 \iff X, Y$ 相互独立！</li>
  <li><strong>条件散度与散度链式法则</strong>：定义 $D(P_{Y|X} \| Q_{Y|X} \mid P_X) = \sum_x P_X(x) D(P_{Y|X=x} \| Q_{Y|X=x})$，则
  $$D(P_{XY} \| Q_{XY}) = D(P_X \| Q_X) + D(P_{Y|X} \| Q_{Y|X} \mid P_X).$$</li>
</ul>`,
        tip: String.raw`<strong>对数底数警报！</strong>信息论中 $H$ 和 $I$ 通常以 $2$ 为底（bit），而 Ch12 Chernoff/Sanov 中的 $d(q\|p)$ 和 $D(Q\|P)$ 常用自然对数 $\ln$（nat）！换底关系：$D_2(P\|Q) = (\log_2 e)\, D_{\mathrm{nat}}(P\|Q)$。这就是 HW08 Q7 Pinsker 不等式里出现 $\log e$ 的原因！`
      },
      {
        id: "k11-03",
        title: "数据处理不等式（DPI）与 Pinsker 不等式",
        tags: ["DPI", "Pinsker", "总变差距离", "高频必背"],
        body: String.raw`<ul>
  <li><strong>散度 DPI（HW08 Q6）</strong>：设同一随机核（信道）$W(y|x)$ 将 $P_X, Q_X$ 分别映为边缘分布 $P_Y, Q_Y$，则
  $$D(P_X \| Q_X) \ge D(P_Y \| Q_Y).$$
  直觉：对数据做任何后处理（加噪、丢弃信息、压缩）都只会让两个分布变得<strong>更难区分</strong>，不可能凭空增加可区分度！</li>
  <li><strong>互信息 DPI</strong>：若 $X \to Y \to Z$ 构成马尔可夫链（即 $P_{XYZ} = P_X P_{Y|X} P_{Z|Y}$，条件于 $Y$ 时 $X, Z$ 独立），则
  $$I(X; Y) \ge I(X; Z), \qquad I(Y; Z) \ge I(X; Z).$$</li>
  <li><strong>Pinsker 不等式（HW08 Q7）</strong>：连接总变差距离 $\Delta(P,Q) = \frac{1}{2}\sum_x |P(x)-Q(x)| = \max_E (P(E)-Q(E))$ 与 KL 散度：
  $$\Delta(P, Q) \le \sqrt{\frac{1}{2} D_{\mathrm{nat}}(P \| Q)} = \sqrt{\frac{1}{2 \log_2 e}\, D_2(P \| Q)}.$$</li>
</ul>`,
        tip: String.raw`Pinsker 不等式把抽象的 KL 散度转化为直观的概率差 $\Delta(P,Q)$：只要证明 $D(P_n \| Q) \to 0$，就自动得到分布按总变差距离收敛 $\Delta(P_n, Q) \to 0$！`
      }
    ],
    questions: [
      {
        id: "q11-01",
        title: "证明散度的 Data-Processing 不等式并推出互信息 DPI",
        kind: "作业",
        source: "HW08 Q5 & Q6",
        star: true,
        tags: ["DPI", "KL散度", "链式法则"],
        statement: String.raw`设共同随机核为 $W(y|x) = P_{Y|X}(y|x)$，$P_{XY} = P_X W$，$Q_{XY} = Q_X W$，边缘分布为 $P_Y, Q_Y$。<br>(1) 证明 $D(P_X \| Q_X) \ge D(P_Y \| Q_Y)$。<br>(2) 由此推出：若 $X \to Y \to Z$ 构成马尔可夫链，则 $I(X;Y) \ge I(X;Z)$。`,
        idea: String.raw`一招“对联合分布 $D(P_{XY}\|Q_{XY})$ 分别按 $X$ 和按 $Y$ 两次用散度链式法则”直接秒杀！`,
        answer: String.raw`<p><strong>(1) 散度 DPI</strong>：若 $D(P_X\|Q_X) = +\infty$ 则显然。否则对 $D(P_{XY} \| Q_{XY})$ 从两个方向展开链式法则：</p>
<ul>
  <li>先按 $X$ 展开：因为 $P_{Y|X} = Q_{Y|X} = W$，条件散度 $D(W \| W \mid P_X) = 0$，故
  $$D(P_{XY} \| Q_{XY}) = D(P_X \| Q_X) + D(W \| W \mid P_X) = D(P_X \| Q_X).$$</li>
  <li>再按 $Y$ 展开：由条件散度非负性（Gibbs 不等式），
  $$D(P_{XY} \| Q_{XY}) = D(P_Y \| Q_Y) + D(P_{X|Y} \| Q_{X|Y} \mid P_Y) \ge D(P_Y \| Q_Y).$$</li>
</ul>
<p>合并两式即得 $D(P_X \| Q_X) \ge D(P_Y \| Q_Y)$。</p>
<p><strong>(2) 推互信息 DPI</strong>：已知 $I(X;Y) = D(P_{XY} \| P_X P_Y)$（HW08 Q5 直接展开对数即可）。定义核 $K((x', z) \mid (x, y)) = \mathbf{1}_{x'=x} P_{Z|Y}(z \mid y)$。因 $X \to Y \to Z$ 是马尔可夫链，该核把 $P_{XY}$ 精确映为 $P_{XZ}$，把 $P_X P_Y$ 精确映为 $P_X P_Z$！套用 (1) 立得：
$$I(X;Y) = D(P_{XY} \| P_X P_Y) \ge D(P_{XZ} \| P_X P_Z) = I(X;Z). \quad \blacksquare$$
</p>`,
        note: String.raw`两方向链式法则对比是信息论最优雅的技巧，考场 5 行即可写完满分证明！`
      },
      {
        id: "q11-02",
        title: "由 DPI 证明 Pinsker 不等式",
        kind: "作业",
        source: "HW08 Q7",
        star: true,
        tags: ["Pinsker", "DPI", "泰勒展开"],
        statement: String.raw`利用散度的 data-processing 不等式，证明 $\Delta(P, Q) \le \sqrt{\frac{1}{2\log e}\,D(P \| Q)}$（其中 $\log$ 与 $D$ 采用相同底数）。`,
        idea: String.raw`用最能区分 $P, Q$ 的事件 $A = \{x : P(x) \ge Q(x)\}$ 做确定性指示映射 $x \mapsto \mathbf{1}_A(x) \in \{0,1\}$！DPI 瞬间把任意空间降维成两个 Bernoulli 分布 $\Bern(p)$ 和 $\Bern(q)$，再对二元散度求二阶导即可！`,
        answer: String.raw`<p><strong>第一步（DPI 降维到二元分布）</strong>：取最优区分事件 $A = \{x : P(x) \ge Q(x)\}$，令 $p = P(A), q = Q(A)$，则 $p - q = \Delta(P,Q) \ge 0$。考虑确定性映射 $f(x) = \mathbf{1}_A(x)$，它把 $P, Q$ 分别映为 $\Bern(p), \Bern(q)$。由散度 DPI：
$$D(P \| Q) \ge D(\Bern(p) \| \Bern(q)) = p \log\frac{p}{q} + (1-p)\log\frac{1-p}{1-q}.$$
</p>
<p><strong>第二步（二阶导数强凸下界）</strong>：固定 $q \in (0,1)$，令 $g(t) = t\log\frac{t}{q} + (1-t)\log\frac{1-t}{1-q}$。直接求导：
$$g(q) = 0,\quad g'(t) = \log\frac{t}{q} - \log\frac{1-t}{1-q} \implies g'(q) = 0,\quad g''(t) = \frac{\log e}{t(1-t)} \ge 4 \log e,$$
这里用到了均值不等式 $t(1-t) \le \frac{1}{4}$。由二阶 Taylor 展开，对一切 $p \in [0,1]$：
$$g(p) = g(q) + g'(q)(p-q) + \frac{1}{2}g''(\xi)(p-q)^2 \ge 2\log e\,(p-q)^2 = 2\log e\,\Delta(P,Q)^2.$$
开方整理即得 $\Delta(P,Q) \le \sqrt{\frac{1}{2\log e} D(P \| Q)}$（自然对数时 $\ln e = 1$，常数恰为 $\frac{1}{2}$）。$\blacksquare$</p>`,
        note: String.raw`记忆小技巧：以自然对数 $\ln$ 计，Pinsker 就是极其清爽的 $D_{\mathrm{nat}}(P\|Q) \ge 2\Delta(P,Q)^2$（从而 $d(q\|p) \ge 2(q-p)^2$，这顺手把 Ch12 的 Hoeffding 界也推出来了！）。`
      },
      {
        id: "q11-03",
        title: "三变量熵不等式与 Shearer 空间投影定理",
        kind: "作业",
        source: "HW08 Q8",
        star: true,
        tags: ["Shearer引理", "次模性", "组合几何"],
        statement: String.raw`(1) 证明对任意联合分布 $(X,Y,Z)$，$2H(X,Y,Z) \le H(X,Y) + H(X,Z) + H(Y,Z)$。<br>(2) 据此证明 Shearer 引理：$\mathbb{R}^3$ 中 $n$ 个点构成的集合 $\Omega$ 向三个坐标平面投影分别有 $n_1, n_2, n_3$ 个像，则 $n^2 \le n_1 n_2 n_3$，并求取等充要条件。`,
        idea: String.raw`“用信息熵证组合计数不等式”的教科书范例！只需在有限点集 $\Omega$ 上放一个<strong>均匀分布</strong>，则 $H(X,Y,Z) = \log n$，而每个二维投影的熵 $\le \log n_i$！`,
        answer: String.raw`<p><strong>(1) 三变量熵不等式</strong>：用链式法则配凑差值：
$$H(X,Y) + H(X,Z) + H(Y,Z) - 2H(X,Y,Z)$$
把 $2H(X,Y,Z)$ 写成 $[H(X,Y)+H(Z|X,Y)] + [H(X)+H(Y|X)+H(Z|X,Y)]$？更直接利用 $H(X,Y,Z) = H(X,Y)+H(Z|X,Y)$ 与 $H(X,Z)=H(X)+H(Z|X)$、$H(Y,Z)=H(Y)+H(Z|Y)$：
$$H(X,Y)+H(X,Z)+H(Y,Z)-2H(X,Y,Z) = I(X;Y) + I(X;Z\mid Y) + I(Y;Z\mid X) \ge 0.$$
（或者直接由 $H(X,Y,Z) = H(X)+H(Y|X)+H(Z|X,Y)$：两次加起来，把 $H(Y|X) \le H(Y)$ 和 $H(Z|X,Y) \le H(Z|X), H(Z|Y)$ 放缩即可瞬间得出：$2H(X,Y,Z) \le [H(X)+H(Y|X)] + [H(X)+H(Z|X)] + [H(Y)+H(Z|Y)] - H(X)$？最简洁的 2 行链式法则是：
$H(X,Y) = H(X)+H(Y|X)$，$H(X,Z) = H(X)+H(Z|X) \ge H(X)+H(Z|X,Y)$，$H(Y,Z) = H(Y)+H(Z|Y) \ge H(Y|X)+H(Z|X,Y)$，三式相加右边恰好等于 $2H(X)+2H(Y|X)+2H(Z|X,Y) = 2H(X,Y,Z)$！）</p>
<p><strong>(2) 推 Shearer 投影不等式</strong>：令 $(X,Y,Z) \sim \Unif(\Omega)$，则 $H(X,Y,Z) = \log n$，且 $H(X,Y) \le \log n_1,\ H(X,Z) \le \log n_2,\ H(Y,Z) \le \log n_3$。代入 (1) 得 $2\log n \le \log(n_1 n_2 n_3) \implies n^2 \le n_1 n_2 n_3$。</p>
<p><strong>(3) 取等条件</strong>：当且仅当 $\Omega = A \times B \times C$（三个有限集的笛卡尔积）。因为取等要求 $I(X;Y) = I(X;Z|Y) = I(Y;Z|X) = 0 \implies X,Y,Z$ 相互独立，均匀分布支撑集恰为边缘支撑集的笛卡尔积！$\blacksquare$</p>`,
        note: String.raw`一般 Shearer 引理：若坐标集族 $\mathcal{F}$ 覆盖每个下标 $[d]$ 至少 $k$ 次，则 $k H(X_1,\dots,X_d) \le \sum_{S\in\mathcal{F}} H(X_S)$。`
      }
    ],
    cheats: [
      {
        title: "第 11 章 信息论核心恒等式与不等式",
        html: String.raw`<ul>
  <li>链式法则：$H(X,Y)=H(X)+H(Y|X)$；$I(X;Y,Z)=I(X;Y)+I(X;Z|Y)$；$D(P_{XY}\|Q_{XY})=D(P_X\|Q_X)+D(P_{Y|X}\|Q_{Y|X}|P_X)$。</li>
  <li>Gibbs：$D(P\|Q)\ge 0$；互信息：$I(X;Y)=D(P_{XY}\|P_X P_Y)\ge 0$。</li>
  <li>DPI：$D(P_X\|Q_X)\ge D(P_Y\|Q_Y)$；马尔可夫链 $X\to Y\to Z \implies I(X;Y)\ge I(X;Z)$。</li>
  <li>Pinsker：$\Delta(P,Q) \le \sqrt{\frac{1}{2} D_{\mathrm{nat}}(P\|Q)}$；三变量：$2H(X,Y,Z)\le H(X,Y)+H(X,Z)+H(Y,Z)$。</li>
</ul>`
      }
    ]
  },

  {
    id: "ch12",
    num: "12",
    group: "final",
    hwTag: "HW09 Q1–Q2",
    title: "集中不等式、Chernoff 与 Sanov 定理",
    subtitle: "Markov · Chebyshev · Chernoff 指数矩 · Hoeffding · Stirling · 型方法与 Sanov",
    intro: String.raw`大数定律告诉我们独立样本均值 $\bar{X}_n$ 会收敛到期望 $\mu$，而集中不等式定量回答“偏离 $\mu$ 超过 $\varepsilon$ 的概率有多小”。本章沿着从粗到精的阶梯：Markov（$O(1)$）$\to$ Chebyshev（$O(1/n)$）$\to$ Chernoff/Hoeffding（$e^{-\Omega(n)}$）$\to$ Sanov 型方法（给出精确 KL 指数率 $e^{-n D(Q^*\|P)}$）。`,
    guide: {
      why: String.raw`在算法分析、压缩编码和假设检验中，我们需要确保“坏事件概率随 $n$ 指数级归零”，光靠 Chebyshev 的 $1/n$ 远远不够，必须借助指数矩（Chernoff）和型计数（Sanov）。`,
      links: String.raw`Chernoff 与 Sanov 的指数率正好是 Ch11 的 KL 散度 $D(Q\|P)$！它们也是 Ch14 典型集压缩、Slepian-Wolf 编码、假设检验错误指数与 Ch17 概率方法的引擎。`,
      order: String.raw`先打开「互动实验室 ② 集中不等式对比」看一眼 5 条曲线的差距 → 掌握 $e^{tX}$ + Markov + 求导优化 3 步套路 → 理解“型（Type）”计数引理与 Sanov 证明 → 精做 HW09 Q1–Q2。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=94" },
      { label: "第12章完整证明笔记", href: "assets/reference/chapter12_detailed_notes.pdf" },
      { label: "HW09 原题", href: "assets/hw/HW09/HW09.pdf" },
      { label: "HW09 参考解答", href: "assets/hw/HW09/HW09_solutions.pdf" }
    ],
    knowledge: [
      {
        id: "k12-01",
        title: "Markov 与 Chebyshev 不等式：只用一阶、二阶矩",
        tags: ["Markov", "Chebyshev", "尾界"],
        body: String.raw`<ul>
  <li><strong>Markov 不等式</strong>：对任意<strong>非负</strong>随机变量 $X \ge 0$ 与 $a > 0$，
  $$\Pr[X \ge a] \le \frac{\mathbb{E}[X]}{a}.$$
  （证明 1 行：$a \mathbf{1}_{X \ge a} \le X$ 两边取期望！）</li>
  <li><strong>Chebyshev 不等式</strong>：对任意随机变量 $X$ 与 $a > 0$，将 Markov 应用于非负变量 $(X-\mathbb{E}X)^2$：
  $$\Pr[|X - \mathbb{E}X| \ge a] \le \frac{\Var(X)}{a^2}.$$</li>
</ul>
<div class="example-box">设 $X_1,\dots,X_n \overset{\text{i.i.d.}}{\sim} \Bern(p)$，$\bar{X} = \frac{1}{n}\sum X_i$，$q > p$：
<br>• Markov 给出 $\Pr[\bar{X} \ge q] \le p/q$（甚至不随 $n$ 减小！）；
<br>• Chebyshev 给出 $\Pr[\bar{X} \ge q] \le \frac{p(1-p)}{n(q-p)^2} = O(1/n)$（仅多项式衰减，不够紧！）。</div>`,
        tip: String.raw`Markov 必须要求 $X \ge 0$！如果 $X$ 可取负值，直接套 Markov 是错的；但对任意 $X$，$e^{tX} > 0$ 永远非负，这正是 Chernoff 方法的入口！`
      },
      {
        id: "k12-02",
        title: "Chernoff 不等式（KL 形式与 Hoeffding 推论）",
        tags: ["Chernoff", "Hoeffding", "指数矩", "高频必背"],
        body: String.raw`<p><strong>核心套路（Cramér–Chernoff 方法）</strong>：对任意 $t > 0$，事件 $\bar{X}_n \ge q \iff e^{t \sum X_i} \ge e^{tqn}$。对非负变量 $e^{t\sum X_i}$ 用 Markov，再利用独立性把乘积的期望拆成期望的乘积，最后对 $t > 0$ 求最小值：</p>
$$\Pr\left[\frac{1}{n}\sum_{i=1}^n X_i \ge q\right] \le \inf_{t > 0} \left(\frac{\mathbb{E}[e^{tX_1}]}{e^{tq}}\right)^n.$$
<p><strong>Bernoulli 精确 KL 形式</strong>：对 $X_i \overset{\text{i.i.d.}}{\sim} \Bern(p)$，令 $0 \le p \le q \le 1$，代入 $\mathbb{E}[e^{tX_1}] = 1-p+pe^t$，求导得最优参数 $t^* = \ln\frac{q(1-p)}{p(1-q)} > 0$，代回神奇地化为二元 KL 散度：</p>
$$\Pr\left[\frac{1}{n}\sum_{i=1}^n X_i \ge q\right] \le \exp(-n \cdot d(q \| p)), \qquad d(q \| p) = q \ln\frac{q}{p} + (1-q)\ln\frac{1-q}{1-p}.$$
<p>对称地，对下尾 $0 \le q \le p \le 1$，取 $t < 0$ 同样得 $\Pr[\bar{X}_n \le q] \le e^{-n d(q\|p)}$。</p>
<p><strong>Hoeffding 简化界</strong>：结合 Ch11 Pinsker 不等式 $d(q\|p) \ge 2(q-p)^2$，立刻得到无需算对数的二次指数界：
$$\Pr[\bar{X}_n \ge p + \varepsilon] \le e^{-2n\varepsilon^2}, \qquad \Pr[|\bar{X}_n - p| \ge \varepsilon] \le 2e^{-2n\varepsilon^2}.$$
更一般地，对独立有界变量 $X_i \in [a_i, b_i]$，$\Pr[\sum(X_i - \mathbb{E}X_i) \ge t] \le \exp\left(-\frac{2t^2}{\sum (b_i-a_i)^2}\right)$。</p>`,
        tip: String.raw`<strong>三大推广（HW09 Q1）</strong>：上述 $e^{-n d(q\|p)}$ 不仅对 i.i.d. $\Bern(p)$ 成立，对<strong>① 独立的任意 $[0,1]$ 变量（只要均值 $=p$）</strong>以及<strong>② 无放回抽样（超几何分布，即使各次抽样不独立！）</strong>全部原封不动成立！`
      },
      {
        id: "k12-03",
        title: "Stirling 公式、型方法（Method of Types）与 Sanov 定理",
        tags: ["Stirling", "型方法", "Sanov定理", "大偏差"],
        body: String.raw`<p><strong>Stirling 公式</strong>：$n! \sim \sqrt{2\pi n}\left(\frac{n}{e}\right)^n$（更精确的 Robbins 双边界：$\sqrt{2\pi n}(n/e)^n e^{\frac{1}{12n+1}} < n! < \sqrt{2\pi n}(n/e)^n e^{\frac{1}{12n}}$）。重要推论：二项式系数满足
$$\frac{1}{n+1} 2^{n h_2(k/n)} \le \binom{n}{k} \le 2^{n h_2(k/n)}.$$
</p>
<p><strong>型方法（Method of Types）四大黄金引理</strong>（有限字母表 $\mathcal{X}$，大小 $|\mathcal{X}| = T$，样本 $x^n \in \mathcal{X}^n$ 的经验分布记为型 $Q_{x^n}$，同型集合记为型类 $\mathcal{T}(Q)$）：</p>
<ol>
  <li><strong>型的总数只是多项式级！</strong>：$|\mathcal{P}_n(\mathcal{X})| = \binom{n+T-1}{T-1} \le (n+1)^T$（与指数级 $T^n$ 相比微不足道！）。</li>
  <li><strong>单序列概率只依赖它的型</strong>：若 $x^n \in \mathcal{T}(Q)$，则
  $$P^n(x^n) = \exp\bigl(-n(H_{\mathrm{nat}}(Q) + D_{\mathrm{nat}}(Q \| P))\bigr) = 2^{-n(H_2(Q) + D_2(Q \| P))}.$$</li>
  <li><strong>型类大小由熵决定</strong>：$(n+1)^{-T} e^{n H(Q)} \le |\mathcal{T}(Q)| \le e^{n H(Q)}$。</li>
  <li><strong>整个型类的概率由 KL 散度决定</strong>：把 ② 与 ③ 相乘，$e^{nH(Q)}$ 完美消掉！
  $$(n+1)^{-T} e^{-n D(Q \| P)} \le P^n(\mathcal{T}(Q)) \le e^{-n D(Q \| P)}.$$</li>
</ol>
<p><strong>Sanov 定理（Sanov Bound）</strong>：对任意分布集合 $E \subseteq \mathcal{P}(\mathcal{X})$，
$$P^n\bigl(\{x^n : Q_{x^n} \in E\}\bigr) = \sum_{Q \in E \cap \mathcal{P}_n} P^n(\mathcal{T}(Q)) \le (n+1)^T \exp\Bigl(-n \inf_{Q \in E} D(Q \| P)\Bigr).$$
</p>
<div class="intuition"><strong>Sanov 的绝妙哲学（最大熵 / 最小 KL 原则）</strong>：如果一个罕见事件 $E$ 居然发生了，它几乎必然是以“离真实分布 $P$ 的 KL 散度最小”的那个最省力分布 $Q^* = \arg\min_{Q \in E} D(Q\|P)$ 的方式发生的！</div>`,
        tip: String.raw`记忆型方法四步链条只需 10 秒：① 型的个数 $\le (n+1)^T$；② 单串概率 $= e^{-n(H(Q)+D(Q\|P))}$；③ 型类大小 $\approx e^{nH(Q)}$；④ 相乘得型类概率 $\approx e^{-n D(Q\|P)}$，再对所有落在 $E$ 中的型求和乘上 $(n+1)^T$ 即得 Sanov！`
      }
    ],
    questions: [
      {
        id: "q12-01",
        title: "Chernoff 界的三大推广：Bernoulli、$[0,1]$ 独立变量与无放回抽样",
        kind: "作业",
        source: "HW09 Q1",
        star: true,
        tags: ["Chernoff", "凸性", "Maclaurin不等式", "无放回抽样"],
        statement: String.raw`证明当 $0 \le p \le q \le 1$ 时，$\Pr\left[\frac{1}{n}\sum_{i=1}^n X_i \ge q\right] \le e^{-n d(q\|p)}$ 对以下三种情形均成立：<br>(1) $X_i \overset{\text{i.i.d.}}{\sim} \Bern(p)$；<br>(2) $X_i \sim P_i$ 相互独立，$X_i \in [0,1]$ 且 $\mathbb{E}[X_i] = p$；<br>(3) $m$ 个球中 $pm$ 个白球，无放回抽 $n$ 个球，$X_i \in \{0,1\}$ 表示第 $i$ 次是否白球。`,
        idea: String.raw`(1) 对 $\phi(t) = tq - \ln(1-p+pe^t)$ 求导得 $t^*$；(2) 用 $x \mapsto e^{tx}$ 的凸性把 $[0,1]$ 夹在两端点 $0, 1$ 的连线下方；(3) 无放回抽样的指数矩恰好是初等对称多项式均值 $e_n(w)/\binom{m}{n}$，套 Maclaurin 不等式立刻压成 $(1-p+pe^t)^n$！`,
        answer: String.raw`<p><strong>(1) Bernoulli 优化</strong>：$\Pr[\bar{X}_n \ge q] \le \exp(-n\phi(t))$，其中 $\phi(t) = tq - \ln(1-p+pe^t)$。求导 $\phi'(t) = q - \frac{pe^t}{1-p+pe^t} = 0$，解得 $e^{t^*} = \frac{q(1-p)}{p(1-q)}$ 且 $1-p+pe^{t^*} = \frac{1-p}{1-q}$，代回即得 $\phi(t^*) = q\ln\frac{q}{p} + (1-q)\ln\frac{1-q}{1-p} = d(q\|p)$。</p>
<p><strong>(2) $[0,1]$ 独立变量</strong>：对任意 $t > 0$，函数 $x \mapsto e^{tx}$ 凸，故对 $x \in [0,1]$ 有 $e^{tx} = e^{t((1-x)\cdot 0 + x\cdot 1)} \le (1-x)e^0 + x e^t = 1 - x + x e^t$。两边取期望得 $\mathbb{E}[e^{tX_i}] \le 1 - p + pe^t$！由独立性 $\mathbb{E}[e^{t\sum X_i}] \le (1-p+pe^t)^n$，后续同 (1)。</p>
<p><strong>(3) 无放回抽样（超几何）</strong>：记 $m$ 个球的颜色为 $a_1,\dots,a_m \in \{0,1\}$（平均值为 $p$），令 $w_j = e^{t a_j} > 0$。因所有 $n$ 元下标子集等概率，
$$\mathbb{E}[e^{t\sum_{i=1}^n X_i}] = \frac{1}{\binom{m}{n}} \sum_{1 \le j_1 < \dots < j_n \le m} w_{j_1}\cdots w_{j_n} = \frac{e_n(w_1,\dots,w_m)}{\binom{m}{n}}.$$
由 <strong>Maclaurin 不等式</strong>（或“把任意两数替换为均值不减 $e_n$”的调整法）：
$$\frac{e_n(w_1,\dots,w_m)}{\binom{m}{n}} \le \left(\frac{w_1+\cdots+w_m}{m}\right)^n = (1 - p + pe^t)^n.$$
因此指数矩甚至<strong>不超过</strong>有放回抽样！套用 Markov 与 (1) 的最优 $t^*$ 即得相同上界 $e^{-n d(q\|p)}$。$\blacksquare$</p>`,
        note: String.raw`直觉记忆：无放回抽样之间是“负相关”的（抽走一个白球会降低剩下白球的比例），因此比独立有放回抽样<strong>更集中</strong>！`
      },
      {
        id: "q12-02",
        title: "一般有限分布下，Chernoff 与 Sanov 的指数率是否完全相同？",
        kind: "作业",
        source: "HW09 Q2",
        star: true,
        tags: ["Sanov", "Chernoff", "指数倾斜", "凸对偶"],
        statement: String.raw`设有限支撑分布 $P$ 取值于 $\{v_1,\dots,v_T\} \subset \mathbb{R}$，均值 $\bar{v}$，取 $b \in (\bar{v}, \max_i v_i)$。比较 Sanov 上界 $(n+1)^T e^{-n D(Q^*\|P)}$（其中 $Q^* = \arg\min_{\mathbb{E}_Q[X] \ge b} D(Q\|P)$）与 Chernoff 上界 $\min_{t>0} (\mathbb{E}_P[e^{tX}] / e^{tb})^n$。是否存在 $P, b$ 使 Chernoff 弱于 Sanov？`,
        idea: String.raw`答案是<strong>不存在</strong>！本质是凸对偶（Legendre 变换）：通过构造指数倾斜分布 $Q_t(v_i) = \frac{p_i e^{t v_i}}{M(t)}$，把 $D(Q\|P)$ 恒等改写为 $D(Q\|Q_t) + t\mathbb{E}_Q[X] - \ln M(t)$，一箭双雕同时证明两边的最值严格相等！`,
        answer: String.raw`<p><strong>结论：不存在！两种上界的指数率严格相等，且 Chernoff 上界没有多项式因子 $(n+1)^T$，数值上甚至更紧。</strong></p>
<p><strong>证明（指数倾斜恒等式，无需繁琐求偏导）</strong>：记 $M(t) = \sum_{i=1}^T p_i e^{t v_i}$，$\psi(t) = \ln M(t)$。对任意 $t \in \mathbb{R}$ 定义<strong>指数倾斜分布（exponential tilting）</strong>：
$$Q_t(v_i) = \frac{p_i e^{t v_i}}{M(t)}.$$
直接求导得 $\psi'(t) = \mathbb{E}_{Q_t}[X]$，$\psi''(t) = \Var_{Q_t}(X) > 0$（$\psi'$ 严格递增）。因 $\psi'(0) = \bar{v} < b < \max_i v_i = \lim_{t\to+\infty}\psi'(t)$，存在唯一 $t^* > 0$ 使 $\mathbb{E}_{Q_{t^*}}[X] = \psi'(t^*) = b$。</p>
<p>现在对<strong>任意</strong>分布 $Q$ 和任意 $t > 0$，展开 KL 散度得到黄金恒等式：
$$D(Q \| P) = \sum_i Q(v_i) \ln\frac{Q(v_i)}{p_i} = \sum_i Q(v_i) \ln\frac{Q(v_i)}{Q_t(v_i)} + \sum_i Q(v_i)(t v_i - \psi(t)) = D(Q \| Q_t) + t\mathbb{E}_Q[X] - \psi(t).$$
只要 $\mathbb{E}_Q[X] \ge b$ 且 $t > 0$，由 $D(Q\|Q_t) \ge 0$ 立得 $D(Q\|P) \ge tb - \psi(t)$；而取 $t = t^*$ 且 $Q = Q_{t^*}$ 时，$D(Q_{t^*}\|Q_{t^*}) = 0$ 且 $\mathbb{E}_{Q_{t^*}}[X] = b$，不等式<strong>精确取等</strong>！于是：
$$\min_{Q:\, \mathbb{E}_Q[X] \ge b} D(Q \| P) = D(Q_{t^*} \| P) = t^* b - \psi(t^*) = \sup_{t > 0}\bigl(tb - \ln \mathbb{E}_P[e^{tX}]\bigr). \quad \blacksquare$$
</p>`,
        note: String.raw`<strong>极重要衔接</strong>：HW10 Q3(3) 假设检验错误指数中的倾斜分布 $P_\lambda \propto P^{1-\lambda} Q^\lambda$，用的正是本题一模一样的指数倾斜技巧！`
      }
    ],
    cheats: [
      {
        title: "第 12 章 集中不等式阶梯总表",
        html: String.raw`<div class="table-wrap"><table><thead><tr><th>不等式</th><th>适用条件</th><th>尾界公式</th><th>衰减速度</th></tr></thead><tbody>
<tr><td><strong>Markov</strong></td><td>$X \ge 0$</td><td>$\Pr[X \ge a] \le \mathbb{E}[X]/a$</td><td>$O(1)$</td></tr>
<tr><td><strong>Chebyshev</strong></td><td>方差有限</td><td>$\Pr[|X-\mu|\ge a] \le \Var(X)/a^2$</td><td>$O(1/n)$</td></tr>
<tr><td><strong>Hoeffding</strong></td><td>独立 $X_i \in [0,1]$</td><td>$\Pr[\bar{X}_n - p \ge \varepsilon] \le e^{-2n\varepsilon^2}$</td><td>指数</td></tr>
<tr><td><strong>Chernoff-KL</strong></td><td>$[0,1]$ 独立或无放回</td><td>$\Pr[\bar{X}_n \ge q] \le e^{-n d(q\|p)}$</td><td>最优指数</td></tr>
<tr><td><strong>Sanov</strong></td><td>有限字母表 i.i.d.</td><td>$P^n(Q_{X^n}\in E) \le (n+1)^T e^{-n\inf_{Q\in E}D(Q\|P)}$</td><td>精确大偏差</td></tr>
</tbody></table></div>`
      }
    ]
  }
);
