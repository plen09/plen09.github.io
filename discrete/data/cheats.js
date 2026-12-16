/* ==========================================================================
   data/cheats.js — 离散数学与结构 · 终极速查手册（公式 · 反例 · 证明骨架 · 路线）
   ========================================================================== */
window.MASTER_CHEATS = [
  {
    id: "mc-final-formulas",
    category: "公式总表",
    title: "期末核心公式全集（Ch10–Ch17：概率 · 信息论 · 集中界 · DFT · 编码 · 马尔可夫链 · 图 · 概率方法）",
    desc: "考前最后 15 分钟必过一遍的核心公式与常数，建议开启「背诵遮罩」自检",
    html: String.raw`<div class="formula-grid">
<div class="f-box">
  <h4>Ch10–11 · 概率与信息论基础</h4>
  <ul>
    <li>PGF：$\mathbb{E}[X]=G'(1)$，$\Var(X)=G''(1)+G'(1)-(G'(1))^2$，$G_{X+Y}=G_X G_Y$</li>
    <li>泊松拆分：$X\mid(X+Y=n)\sim \Bin(n,\frac{\lambda_1}{\lambda_1+\lambda_2})$</li>
    <li>硬币图案：$\mathbb{E}[T_{HHH}]=14,\ \mathbb{E}[T_{HTH}]=10,\ \mathbb{E}[T_{HHT}]=8$</li>
    <li>互信息：$I(X;Y)=H(X)-H(X|Y)=D(P_{XY}\|P_X P_Y)\ge 0$</li>
    <li>DPI：$D(P_X\|Q_X)\ge D(P_Y\|Q_Y)$；$X\to Y\to Z \implies I(X;Y)\ge I(X;Z)$</li>
    <li>Pinsker：$\Delta_{\mathrm{TV}}(P,Q)\le \sqrt{\frac{1}{2}D_{\mathrm{nat}}(P\|Q)}$</li>
    <li>Shearer：$2H(X,Y,Z)\le H(X,Y)+H(X,Z)+H(Y,Z) \implies n^2\le n_1 n_2 n_3$</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch12 · 集中不等式与 Sanov</h4>
  <ul>
    <li>Markov（$X\ge 0$）：$\Pr[X\ge a]\le \mathbb{E}[X]/a$</li>
    <li>Chebyshev：$\Pr[|X-\mu|\ge a]\le \Var(X)/a^2$</li>
    <li>Chernoff（i.i.d. / $[0,1]$ 独立 / 无放回）：$\Pr[\bar{X}_n\ge q]\le e^{-n d(q\|p)}$</li>
    <li>Hoeffding：$d(q\|p)\ge 2(q-p)^2 \implies \Pr[\bar{X}_n-p\ge \varepsilon]\le e^{-2n\varepsilon^2}$</li>
    <li>Stirling：$n!\sim\sqrt{2\pi n}(n/e)^n$；$\binom{n}{kn}\asymp 2^{n h_2(k)}$</li>
    <li>型方法：$|\mathcal{P}_n|\le (n+1)^T$；$P^n(\mathcal{T}(Q))\le e^{-n D(Q\|P)}$</li>
    <li>Sanov：$P^n(Q_{X^n}\in E)\le (n+1)^T e^{-n\inf_{Q\in E}D(Q\|P)}$</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch13 · 离散傅里叶变换（布尔函数）</h4>
  <ul>
    <li>展开：$f(x)=\sum_a \widehat{f}(a)\chi_a(x)$，$\widehat{f}(a)=\mathbb{E}_x[f(x)\chi_a(x)]$</li>
    <li>Parseval & 方差：$\mathbb{E}[f^2]=\sum_a \widehat{f}(a)^2$，$\Var(f)=\sum_{a\neq 0}\widehat{f}(a)^2$</li>
    <li>影响力（$\{\pm 1\}$ 值域）：$\Inf_i=\sum_{S\ni i}\widehat{f}(S)^2$，$I(f)=\sum |S|\widehat{f}(S)^2\ge \Var(f)$</li>
    <li>影响力（$\{0,1\}$ 值域）：$\Inf_i=4\sum_{a_i=1}\widehat{f}(a)^2$</li>
    <li>噪音算子：$\widehat{T_\rho f}(a)=\rho^{|a|}\widehat{f}(a)$（$\rho=1-2\varepsilon$）</li>
    <li>单调最大 $I(f)$：$\mathrm{MAJ}_n\ (\Theta(\sqrt{n}))$；平衡最小 $\max\Inf_i$：$\mathrm{Tribes}\ (\Theta(\frac{\log n}{n}))$</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch14 · 压缩、信道编码与假设检验</h4>
  <ul>
    <li>四种熵：$H_\infty \le H_2 \le H \le H_0 = \log_2|\supp|$</li>
    <li>Kraft–McMillan：前缀/唯一可译码 $\iff \sum 2^{-\ell_i}\le 1$；$H\le \mathbb{E}[L_{\mathrm{Huf}}] < H+1$</li>
    <li>Slepian–Wolf：$\lambda_1>H(X|Y),\ \lambda_2>H(Y|X),\ \lambda_1+\lambda_2>H(X,Y)$</li>
    <li>信道容量：$C_{\mathrm{BEC}}=1-p$，$C_{\mathrm{BSC}}=1-h_2(p)$，$C=\max_{P_X}\min_{Q_Y}D(W\|Q_Y|P_X)$</li>
    <li>纠错码：纠 $\lfloor(d-1)/2\rfloor$ 错 / $d-1$ 擦除；Singleton $d\le \ell-n+1$（RS 码取等）</li>
    <li>假设检验错误指数边界：$(D(P_\lambda\|P),\ D(P_\lambda\|Q))$，$P_\lambda\propto P^{1-\lambda}Q^\lambda$</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch15 · 马尔可夫链与混合时间</h4>
  <ul>
    <li>平稳分布：$\pi P = \pi$，$\pi(x) = 1/\mathbb{E}_x[T_x^+]$；无向图游走 $\pi(v)=\deg(v)/(2|E|)$</li>
    <li>细致平衡：$\pi(x)P(x,y)=\pi(y)P(y,x)$（可逆 $\implies$ 平稳）</li>
    <li>Metropolis–Hastings：$\alpha(x,y)=\min(1, \frac{\pi(y)Q(y,x)}{\pi(x)Q(x,y)})$</li>
    <li>耦合界：$\Delta_{\mathrm{TV}}(\mu,\nu)\le \Pr[X\neq Y]$；$t_{\mathrm{mix}}(2\varepsilon\varepsilon')\le t_{\mathrm{mix}}(\varepsilon)+t_{\mathrm{mix}}(\varepsilon')$</li>
    <li>常返性：$\mathbb{Z}$ 偏置返回率 $2\min(p,1-p)$；$\mathbb{Z}^d$ 对称游走 $d\le 2$ 常返，$d\ge 3$ 非常返</li>
    <li>混合时间：超立方体 $O(n\log n)$；$n$-环 $\Theta(n^2)$；$C>5\Delta$ 染色 $O(n\log n)$</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch16–17 · 图论谱性质与概率方法</h4>
  <ul>
    <li>平面图：$V-E+F=2$；简单平面 $E\le 3V-6$；无三角形平面 $E\le 2V-4$；必有 $\deg\le 5$</li>
    <li>拉普拉斯 $L=D-A$：$x^T L x=\sum_{(u,v)\in E}(x_u-x_v)^2$；$\dim\ker L = \#\text{连通块}$</li>
    <li>$d$-正则图：$\mu_1=d$，连通 $\iff \mu_2<d$，二分 $\iff \mu_n=-d$</li>
    <li>一阶矩：$R(k,k)>2^{k/2}$；无和子集 $>n/3$；EKR $\le \binom{n-1}{k-1}$</li>
    <li>二阶矩：$\Pr[X=0]\le \frac{\Var(X)}{(\mathbb{E}X)^2}$；$G(n,p)$ 含 $K_k$ 阈值 $n^{-2/(k-1)}$</li>
  </ul>
</div>
</div>`
  },
  {
    id: "mc-midterm-formulas",
    category: "公式总表",
    title: "期中基础公式全集（Ch01–Ch09：集合 · 逻辑 · 数论 · 群环域 · 组合与 Pólya）",
    desc: "整合 4 页期中速查表精华，方便随时回查代数与组合基础",
    html: String.raw`<div class="formula-grid">
<div class="f-box">
  <h4>Ch01–04 · 集合、逻辑与 ZFC</h4>
  <ul>
    <li>$(Z^Y)^X \sim Z^{X\times Y}$；$\mathbb{N}\sim\mathbb{Q}$；$\mathbb{R}\sim 2^{\mathbb{N}}\sim\mathbb{R}^{\mathbb{N}}$</li>
    <li>$\forall I$ 需 $x\notin\mathrm{FV}(\Gamma)$；$\forall E$ 需无变量捕获；$\exists x\forall y P \Rightarrow \forall y\exists x P$</li>
    <li>Kripke 强迫：$w\Vdash A\to B \iff \forall v\ge w\,(v\Vdash A \Rightarrow v\Vdash B)$</li>
    <li>Gödel 三前提：一致 + 有效可公理化 + 含足够算术 $\implies$ 不完全</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch05–06 · 数论、群与 Sylow</h4>
  <ul>
    <li>$\gcd(a^m-1,a^n-1)=a^{\gcd(m,n)}-1$；$\sum_{d\mid n}\varphi(d)=n$</li>
    <li>二次互反：$(\frac{p}{q})(\frac{q}{p})=(-1)^{\frac{p-1}{2}\frac{q-1}{2}}$，$(\frac{-1}{p})=(-1)^{\frac{p-1}{2}}$，$(\frac{2}{p})=(-1)^{\frac{p^2-1}{8}}$</li>
    <li>轨道–稳定子 $|Gx|=[G:G_x]$；类方程 $|G|=|Z(G)|+\sum[G:C_G(x)]$</li>
    <li>Sylow：$n_p \mid m$ 且 $n_p\equiv 1\pmod p$；$n_p=1 \iff P\trianglelefteq G$</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch07–08 · 环与有限域</h4>
  <ul>
    <li>域 $\subsetneq$ ED $\subsetneq$ PID $\subsetneq$ UFD $\subsetneq$ 整环</li>
    <li>$R/P$ 整环 $\iff P$ 素理想；$R/M$ 域 $\iff M$ 极大理想</li>
    <li>扩张塔式 $[K:F]=[K:E][E:F]$；$F(\alpha)\cong F[x]/(m_\alpha)$</li>
    <li>有限域 $|\mathbb{F}_q|=p^n$；$\mathbb{F}_{p^a}\subseteq\mathbb{F}_{p^b}\iff a\mid b$；$N_q(n)=\frac{1}{n}\sum_{d\mid n}\mu(d)q^{n/d}$</li>
  </ul>
</div>
<div class="f-box">
  <h4>Ch09 · 组合、生成函数与 Pólya</h4>
  <ul>
    <li>Catalan：$C_n=\frac{1}{n+1}\binom{2n}{n}$；错排 $D_n = n!\sum_{j=0}^n (-1)^j/j!$</li>
    <li>$(1-x)^{-r} \leftrightarrow \binom{n+r-1}{r-1}$；EGF 指数公式：部件 $B \implies$ 集合 $e^B$</li>
    <li>Burnside：$|\Omega/G|=\frac{1}{|G|}\sum_g|\Fix(g)|$；轮换指数 $Z_G=\frac{1}{|G|}\sum_g \prod z_i^{a_i(g)}$</li>
    <li>立方体 6 面旋转：$Z=\frac{1}{24}(z_1^6+6z_1^2 z_4+3z_1^2 z_2^2+8z_3^2+6z_2^3)$</li>
  </ul>
</div>
</div>`
  },
  {
    id: "mc-counterexamples",
    category: "必背反例库",
    title: "全课程 25 大必背反例库（一击秒杀判断题）",
    desc: "每遇到“是否一定成立？”的命题，先拿这张表里的最小反例照一遍！",
    html: String.raw`<div class="table-wrap"><table>
<thead><tr><th>常见错误说法</th><th>最小反例 / 证伪核心</th></tr></thead>
<tbody>
<tr><td>像保持交：$f(A\cap B)=f(A)\cap f(B)$</td><td>常值映射 $f(1)=f(2)=0$（需单射）</td></tr>
<tr><td>全序且每元有直接后继 $\Rightarrow$ 良序</td><td>$(\mathbb{Z}, \le)$ 无最小元</td></tr>
<tr><td>命题逻辑每个公式可证或可证否</td><td>单个原子字母 $p$（两方向都不可证）</td></tr>
<tr><td>无 RAA 能证 Peirce 律 / 逆否逆向</td><td>两世界 Kripke：$w_0 < w_1,\ V(w_0)=\emptyset,\ V(w_1)=\{p\}$</td></tr>
<tr><td>$\forall y\exists x P(x,y) \Rightarrow \exists x\forall y P(x,y)$</td><td>两元论域 $\{0,1\}$，$P$ 取等号 $=$</td></tr>
<tr><td>模 $m$ 上 $d$ 次多项式至多 $d$ 个根</td><td>$x^2 \equiv 1 \pmod 8$ 有 4 个根 $1,3,5,7$</td></tr>
<tr><td>Lagrange 逆命题：$d \mid |G| \Rightarrow$ 有 $d$ 阶子群</td><td>$A_4$（12 阶）无 6 阶子群</td></tr>
<tr><td>无限群的自单/自满同态必是自同构</td><td>$\mathbb{Z}$ 倍增 $n\mapsto 2n$；$\bigoplus \mathbb{Z}_2$ 左移</td></tr>
<tr><td>直积的子群必为子群的直积</td><td>$\mathbb{Z}_2 \times \mathbb{Z}_2$ 的对角子群 $\{(0,0),(1,1)\}$</td></tr>
<tr><td>同轮换型在子群中也一定共轭</td><td>$A_4$ 中 $(123)$ 与 $(132)$ 不共轭</td></tr>
<tr><td>无非平凡双边理想的环必为域</td><td>$M_2(F)$ 是非交换单环（有零因子）</td></tr>
<tr><td>$\mathbb{Z}[x]$ 是 PID / PID 中所有素理想都极大</td><td>$\mathbb{Z}[x]$ 中 $(2,x)$ 非主理想；$\mathbb{Z}$ 中 $(0)$ 素非极大</td></tr>
<tr><td>整环中不可约元必是素元</td><td>$\mathbb{Z}[\sqrt{-5}]$ 中 $2$ 不可约但非素元</td></tr>
<tr><td>$\mathbb{F}_{p^r} = \mathbb{Z}_{p^r}$ 或 $\mathbb{F}_4 \subseteq \mathbb{F}_8$</td><td>$\mathbb{Z}_{p^r}$ 有零因子；$2 \nmid 3$ 故 $\mathbb{F}_4 \not\subseteq \mathbb{F}_8$</td></tr>
<tr><td>对称染色计数直接除以群阶 $|G|$</td><td>2 色 4 珠手链：$16/8=2$，实际 Burnside $= 6$</td></tr>
<tr><td>长 3 硬币图案首次出现期望都一样</td><td>$\mathbb{E}[T_{HHT}]=8,\ \mathbb{E}[T_{HTH}]=10,\ \mathbb{E}[T_{HHH}]=14$</td></tr>
<tr><td>任意单点条件熵 $H(X\mid Y=y) \le H(X)$</td><td>仅对 $Y$ 取平均成立，小概率分支可爆增</td></tr>
<tr><td>KL 散度是对称度量距离</td><td>$D((1,0)\|(1/2,1/2))=1 \neq +\infty = D((1/2,1/2)\|(1,0))$</td></tr>
<tr><td>Markov 不等式对所有随机变量成立</td><td>必须非负 $X\ge 0$；取 $\pm 10$ 等概率均值为 0 即反例</td></tr>
<tr><td>唯一可译码可比最优前缀码更短</td><td>McMillan 定理证其仍服从 Kraft 不等式，不可超越 Huffman</td></tr>
<tr><td>平衡布尔函数可做到 $\max_i \Inf_i = O(1/n)$</td><td>KKL 定理证必有 $\Omega(\frac{\log n}{n})$（Tribes 已最优）</td></tr>
<tr><td>不可约有限链必收敛 $\mu P^t \to \pi$</td><td>2-状态翻转链（周期 $T=2$）永远振荡不收敛</td></tr>
<tr><td>平稳分布一定满足细致平衡</td><td>3-环单向游走 $0\to 1\to 2\to 0$ 不可逆</td></tr>
<tr><td>高维随机游走和平面一样常返</td><td>$\mathbb{Z}^3$ 对称游走 $\sum t^{-3/2} < \infty$，非常返</td></tr>
<tr><td>高围长（无短圈）图色数一定很小</td><td>Erdős Alteration 证任意 $(g,k)$ 存在围长 $>g$ 且色数 $>k$ 的图</td></tr>
</tbody></table></div>`
  },
  {
    id: "mc-proof-skeletons",
    category: "核心证明骨架",
    title: "期末 + 期中 16 大闭卷高频证明一句话骨架",
    desc: "先记住每条证明的“第一刀怎么切”，考场就能顺畅展开全部细节",
    html: String.raw`<div class="table-wrap"><table>
<thead><tr><th>核心定理 / 作业题</th><th>一句话“第一刀”证明骨架</th></tr></thead>
<tbody>
<tr><td><strong>散度 DPI（HW08 Q6）</strong></td><td>对 $D(P_{XY}\|Q_{XY})$ 分别按 $X$（条件散度为 0）和按 $Y$（条件散度 $\ge 0$）两次用链式法则。</td></tr>
<tr><td><strong>Pinsker 不等式（HW08 Q7）</strong></td><td>用最优事件指示映射 $\mathbf{1}_A$ 套 DPI 降维到 $\Bern(p),\Bern(q)$，再对二元散度求二阶导 $g''(t)\ge 4\log e$。</td></tr>
<tr><td><strong>Shearer 投影（HW08 Q8）</strong></td><td>在点集 $\Omega$ 上放均匀分布，$2\log n = 2H(X,Y,Z) \le H(X,Y)+H(X,Z)+H(Y,Z) \le \log(n_1n_2n_3)$。</td></tr>
<tr><td><strong>无放回 Chernoff（HW09 Q1）</strong></td><td>指数矩写成初等对称多项式均值 $e_n(w)/\binom{m}{n}$，套 Maclaurin 不等式压到 $(1-p+pe^t)^n$。</td></tr>
<tr><td><strong>Sanov = Chernoff（HW09 Q2）</strong></td><td>造指数倾斜 $Q_t(v_i)\propto p_i e^{tv_i}$，用恒等式 $D(Q\|P)=D(Q\|Q_t)+t\mathbb{E}_Q X-\psi(t)$ 一步同时取等。</td></tr>
<tr><td><strong>给定均值最大熵（HW09 Q3）</strong></td><td>直接猜几何分布 $G$，利用 $\log G(k)$ 关于 $k$ 线性，算 $D(P\|G) = -H(P) + c(\mu) \ge 0$。</td></tr>
<tr><td><strong>线性压缩造 BSC 码（HW10 Q1）</strong></td><td>把线性压缩矩阵 $f$ 当校验矩阵，码字放进 $\ker f$；译码算 $f(Y)=f(Z)$ 解压出噪声 $Z$ 再异或还原。</td></tr>
<tr><td><strong>Neyman–Pearson（HW10 Q3）</strong></td><td>构造同 $\varepsilon_{\mathrm{FP}}$ 的阈值检验 $a_{\tau,\theta}$，逐点 $(a_{\tau,\theta}(x)-a(x))(Q(x)-e^\tau P(x)) \ge 0$ 求和即得！</td></tr>
<tr><td><strong>Cesàro 收敛（HW11 Q1）</strong></td><td>由紧性取子列极限 $\nu$，伸缩和 $A_n P - A_n = (\mu P^{n+1}-\mu P)/n \to 0 \implies \nu P = \nu \implies \nu = \pi$。</td></tr>
<tr><td><strong>图染色 $C>5\Delta$ 混合（HW11 Q6）</strong></td><td>平凡耦合记异色点数 $D_t$，好颜色 $\ge C-2\Delta$、坏对 $\le 2\Delta D_t \implies \mathbb{E}[D_{t+1}]\le (1-\frac{C-4\Delta}{nC})D_t$。</td></tr>
<tr><td><strong>单调最大总影响（HW12 Q1）</strong></td><td>单调边差值求和重组为 $I(f) = \frac{1}{2^{n-1}}\sum_x (2|x|-n)f(x)$，逐点最大化即 $\mathrm{MAJ}_n$！</td></tr>
<tr><td><strong>Weil 界连环二次剩余（HW12 Q3）</strong></td><td>写指示函数 $\prod \frac{1+s_i(\frac{x+i}{p})}{2}$ 展开为 $2^n$ 项，主项 $p/2^n$，余项用积性+Weil 界压成 $n\sqrt{p}$。</td></tr>
<tr><td><strong>PA 非标准模型（25期中 Q13）</strong></td><td>反证法假设推 $\bot$，形式证明有限仅用有限条 $c_i\neq c_j$，在 $\mathbb{N}$ 上可满足，违背可靠性！</td></tr>
<tr><td><strong>整环有限单位子群循环（HW06 Q1）</strong></td><td>嵌入分式域 $\mathrm{Frac}(R)$，域上 $x^d-1$ 至多 $d$ 根 $\implies d$ 阶元数 $\le \varphi(d)$，配合 $\sum_{d\mid n}\varphi(d)=n$ 处处取等。</td></tr>
<tr><td><strong>环 CRT（HW05 Q2）</strong></td><td>展开 $1 = i + j$，令 $r = aj + bi$ 立刻证满射；$x \in I\cap J \implies x = xi + xj \in IJ$ 证交等于积。</td></tr>
<tr><td><strong>高围长高色数图（Ch17）</strong></td><td>在 $G(n, n^{\theta-1})$（$\theta < 1/g$）中短圈数 $X = o(n)$ 且 $\alpha(G) < \frac{3}{p}\ln n$，每短圈删 1 点得 $\chi \to \infty$！</td></tr>
</tbody></table></div>`
  },
  {
    id: "mc-notations",
    category: "易混避坑",
    title: "易混记号与课程校勘避坑清单",
    desc: "整理自期中讲义校勘表与 HW08–12 记号说明，考场绝不因记号失分",
    html: String.raw`<ul>
  <li><strong>对数底数 $\log_2$ vs $\ln$</strong>：熵 $H$、互信息 $I$、信道容量 $C$、码率通常用 <strong>$\log_2$（bit）</strong>；Chernoff/Sanov 的 $d(q\|p)$、指数矩和假设检验错误指数用 <strong>$\ln$（nat）</strong>。Pinsker 不等式写作 $\Delta(P,Q) \le \sqrt{\frac{1}{2} D_{\mathrm{nat}}(P\|Q)} = \sqrt{\frac{1}{2\log_2 e} D_2(P\|Q)}$！</li>
  <li><strong>布尔 DFT 两套值域 $\{0,1\}$ vs $\{\pm 1\}$</strong>：当 $f$ 取值 $\{0,1\}$ 时，$\Inf_i(f) = 4\sum_{a_i=1}\widehat{f}(a)^2$（有系数 4！）；取值 $\{\pm 1\}$ 时无系数 4，即 $\Inf_i(f) = \sum_{S\ni i}\widehat{f}(S)^2$。</li>
  <li><strong>马尔可夫核书写方向</strong>：注意作业中 $P(y|x)$ 或 $P(x,y)$ 表示从 $x$ 转移到 $y$ 的概率；行向量分布 $\mu$ 右乘矩阵 $\mu P^t$，每一<strong>行</strong>之和为 1。</li>
  <li><strong>群论与代数记号</strong>：$D_n$ 阶为 <strong>$2n$</strong>；置换复合从右向左；$\mathbb{F}_{p^n} \neq \mathbb{Z}_{p^n}$；轮换总数是 $\sum_i a_i$（不是 $\sum_i i a_i$）。</li>
  <li><strong>逻辑符号</strong>：$\vdash$ 语法可证，$\models$ 经典语义蕴涵，$\Vdash$ Kripke 强迫；Soundness = 可靠性，Consistency = 一致性，Completeness = 完备性。</li>
</ul>`
  },
  {
    id: "mc-roadmap",
    category: "冲刺路线",
    title: "新手期末七天高效复习路线图",
    desc: "兼顾零基础理解和考前高分冲刺，每天聚焦 1–2 个高收益主题",
    html: String.raw`<div class="table-wrap"><table>
<thead><tr><th>天数</th><th>主攻模块</th><th>必做行动清单</th></tr></thead>
<tbody>
<tr><td><strong>Day 1</strong></td><td>Ch10 概率 + Ch11 信息论基础</td><td>通读直觉卡片 → 玩「实验室 ① 熵与 KL」→ 遮住答案重推 HW08 Q1, Q3(14/8/10), Q6(DPI), Q7(Pinsker), Q8(Shearer)</td></tr>
<tr><td><strong>Day 2</strong></td><td>Ch12 集中不等式与 Sanov</td><td>玩「实验室 ② 集中界对比」→ 默写型方法 4 条引理 → 独立推导 HW09 Q1(3 推广) & Q2(指数倾斜)</td></tr>
<tr><td><strong>Day 3</strong></td><td>Ch14 信源压缩与信道编码</td><td>熟记四种熵、Kraft/Huffman、Slepian–Wolf、BEC/BSC/RS 码 → 攻克 HW09 Q3–5 & HW10 Q1–2</td></tr>
<tr><td><strong>Day 4</strong></td><td>Ch14 假设检验 + Ch15 马尔可夫链</td><td>吃透 HW10 Q3(Neyman–Pearson & 倾斜错误指数) → 玩「实验室 ④ 马尔可夫链」→ 刷 HW11 Q1–4</td></tr>
<tr><td><strong>Day 5</strong></td><td>Ch15 混合时间耦合 + Ch13 布尔 DFT</td><td>精读 HW11 Q5–6(次可乘 + 图染色耦合) → 玩「实验室 ③ 布尔 DFT」→ 吃透 HW12 Q1–4(尤其 Q2 变换与 Q4 $T_\rho$)</td></tr>
<tr><td><strong>Day 6</strong></td><td>Ch16 图论谱性质 + Ch17 概率方法</td><td>记住平面图两界、拉普拉斯二次型、Erdős Alteration 与二阶矩阈值；补扫 Ch01–09 期中易忘点</td></tr>
<tr><td><strong>Day 7</strong></td><td>全站排雷 + 模拟抽测</td><td>开启「背诵遮罩」过完终极速查表 → 刷清 48 道概念辨析错题本 → 用右上角「随机抽题」连续自测 15 题！</td></tr>
</tbody></table></div>`
  }
];
