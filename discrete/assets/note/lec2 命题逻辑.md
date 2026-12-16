# 命题逻辑

【定义 1】(Alphabet)

- 谓词：$P,Q,P_1,P_2,P_3,\cdots$；
- 连接词：$\to,\lor,\land,\leftrightarrow,\lnot,\bot$；
- 辅助词：$(,)$。

定义全体字符串集合为 $\Sigma^*$，合法句子构成的集合 PROP 包括以下几类命题：

1. 任意原子命题：$P_i,\bot$；
2. PROP 对二元连接运算封闭；
3. PROP 对否定封闭。

其中 $\bot$ 表示 “恒假”。PROP 具有最小性，即，它是满足这些规则的**最小集合**。

可用结构归纳法证明某些公式的性质。

【例 1】(Valuation)

定义赋值 Valuation $v : \mathrm{PROP} \to \{0,1\}$。

- $v(\bot) = 0$，
- $v(\neg \varphi) = 1 - v(\varphi)$，
- $v(\varphi \land \psi) = \min\{v(\varphi), v(\psi)\}$，
- $v(\varphi \lor \psi) = \max\{v(\varphi), v(\psi)\}$，
- $v(\varphi \to \psi) = 1 - v(\varphi) \cdot (1 - v(\psi))$。

$\varphi$ 在 $v$ 下的赋值可记作 $\llbracket \varphi \rrbracket_v$。

【定义 2】(Tautology) $\varphi$ 是恒真式，记作 $\vDash \varphi$，当且仅当 $\llbracket \varphi \rrbracket_v=1,\forall v$。

## 自然演绎法

### 基本思想

自然演绎的目标是研究：

$$ \Gamma \vdash \varphi $$

其中：

- $\Gamma$：当前可以使用的前提集合
- $\varphi$：希望证明的结论
- $\vdash$：表示“可以从前提形式地证明出”

例如：$P,Q \vdash P\land Q$ 表示从前提 $P,Q$ 可以证明 $P\land Q$。

注意区分：

- $P\to Q$：一个命题，表示“如果 $P$，那么 $Q$”
- $P\vdash Q$：一个推导关系，表示“从 $P$ 可以证明 $Q$”

自然演绎中经常需要暂时作出一个假设。

记作：

1. $\vert\ P$ Assumption
2. $\vert\ \vdots$
3. $\vert\ Q$

表示在暂时假设 $P$ 的情况下推出了 $Q$。

这个临时假设之后可以通过某些规则被解除。例如 $\to I$：

1. $\vert\ P$ Assumption
2. $\vert\ \vdots$
3. $\vert\ Q$
4. $P\to Q$ $\quad\to I\ 1\text{-}3$

第 4 行以后，假设 $P$ 已经被解除。

---

### 引入与消去律

【合取 $\land$ 的引入与消去】

$$
\frac{P\qquad Q}{P\land Q}\land I
$$

$$
\frac{P\land Q}{P}\land E_1
$$

$$
\frac{P\land Q}{Q}\land E_2
$$

【析取 $\lor$ 的引入与消去】

$$
\frac{P}{P\lor Q}\lor I_1
$$

$$
\frac{Q}{P\lor Q}\lor I_2
$$

$$
\frac{
P\lor Q
\qquad
[P]\vdots R
\qquad
[Q]\vdots R
}{
R
}\lor E
$$

【蕴含 $\to$ 的引入与消去】

$$
\frac{
[P]
\vdots
Q
}{
P\to Q
}\to I
$$

$$
\frac{P\to Q\qquad P}{Q}\to E
$$

【否定 $\neg$ 的引入和消去】


$$
\frac{
[P]
\vdots
\bot
}{
\neg P
}\neg I
$$

$$
\frac{P\qquad\neg P}{\bot}\neg E
$$

【矛盾 $\bot$ 的消去】

从矛盾可以推出任意公式：

$$
\frac{\bot}{P}\bot E
$$

【RAA】

$$
\frac{
[\neg P]
\vdots
\bot
}{
P
}RAA
$$

注：$\vDash$ 为**语义蕴涵**，对于公式集合 $\Gamma$ 与公式 $\varphi$，

- 称 $v\vDash\varphi$，若赋值 $v$ 让 $\varphi$ 取真值；
- 称 $v\vDash\Gamma$，若赋值 $v$ 让 $\Gamma$ 中的所有公式全部取真值；
- 称 $\Gamma\vDash\varphi$，若 $\forall v\ (v\vDash\Gamma\Rightarrow v\vDash\varphi)$。

我们希望有

- 一致性：若 $\Gamma\vdash\varphi$，则 $\Gamma\vDash\varphi$；
- 完备性：若 $\Gamma\vDash\varphi$，则 $\Gamma\vdash\varphi$。

注：**语义蕴涵**可以理解为，在使 $\Gamma$ 成立的任意世界下，$\varphi$ 都成立这一事实；而**语法推导**的含义是，从 $\Gamma$ 出发可以推导出 $\varphi$ 成立。

【例 2】证明：$\vDash\varphi$ 可推出 $\vdash\varphi$。

为了证明之，我们先考虑下面的定义与引理。

### 一致

【定义 3】(Consistent)

- 称 $\Gamma$ 不一致，若 $\Gamma\vdash\bot$；
- 称 $\Gamma$ 一致，若 $\Gamma\not\vdash\bot$；
- 称 $\Gamma$ 极大一致，若：
  - $\Gamma$ 一致；
  - 任意 $\Gamma'\supset\Gamma$ 均不一致。

注：对任意一致的 $\Gamma$，都存在极大一致的 $\Gamma'\supseteq\Gamma$；且若 $\Gamma'\vdash\varphi$，都有 $\varphi\in\Gamma'$。

“$\Gamma$ 一致” 与下述命题等价：

1. 对于任意 $\varphi$，$\Gamma\not\vdash\varphi$ 或 $\Gamma\not\vdash\lnot\varphi$ 成立；
2. 存在赋值 $v$ 使得 $v\vDash\Gamma$。

【例 3】证明：若 $\Gamma$ 一致，则存在赋值 $v$ 使得 $v\vDash\Gamma$。

令 $\Gamma'\supseteq\Gamma$ 极大一致。定义赋值如下：

$$
\llbracket p_i\rrbracket_v=
\begin{cases}
1,&p_i\in\Gamma'\\
0,&\lnot p_i\in\Gamma'
\end{cases}
$$

我们先证明 $\llbracket \psi\rrbracket_v=1\Leftrightarrow \psi\in\Gamma'$ 对任意公式 $\psi$ 都成立。下面归纳之：

对于原子命题 $p_i$，显然 $\llbracket p_i\rrbracket_v\Leftrightarrow p_i\in\Gamma'$。

接下来，对于 $\psi=\varphi_1\to\varphi_2$ 形式的公式。

假如 $\psi\in\Gamma'$，那么不可能同时有 $\varphi_1\in\Gamma',\lnot\varphi_2\in\Gamma'$，若不然，由 $\varphi_1,\varphi_1\to\varphi_2$ 可推出 $\varphi_2$，与 $\lnot\varphi_2$ 产生矛盾。

因此必然是 $\varphi_1\not\in\Gamma'$ 或 $\varphi_2\in\Gamma'$，由归纳假设 $\llbracket \varphi_1\rrbracket_v=0$ 或 $\llbracket \varphi_2\rrbracket_v=1$。

因此 $\llbracket \varphi_1\to\varphi_2\rrbracket_v=1$。反方向同理。

由此我们完成了 Truth Lemma 的证明。

因为 $\Gamma\subseteq\Gamma'$，所以对于任意 $\psi\in\Gamma$，有 $\llbracket \psi\rrbracket_v=1$。证毕。

下面回到【例 2】的证明，考虑其逆否命题，即 $\Gamma\not\vdash\varphi\Rightarrow\Gamma\not\vDash\varphi$。

首先必然有 $\Gamma\cup\{\lnot\varphi\}$ 一致，若不然，由 $\Gamma,\lnot\varphi\vdash\bot$ 与 RAA 可推得 $\Gamma\vdash\varphi$，矛盾！

由【例 3】，存在赋值 $v$ 使得 $v\vDash\Gamma\cup\{\lnot\varphi\}$，进一步 $v\vDash\Gamma$。而 $v\not\vDash\varphi$，因此 $\Gamma\not\vDash\varphi$。

证毕！