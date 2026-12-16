# 谓词逻辑

## 一阶逻辑

### Alphabet

相比命题逻辑，一阶逻辑的字母表丰富很多。

| 类型 | 符号 | 作用 |
| :-: | :-: | :-: |
| Variable symbols  | $x,y,z,\ldots$ | 表示变量 |
| Constant symbols  | $c_1,c_2,\ldots$ | 表示固定对象 |
| Function symbols  | $f_1,f_2,\ldots$ | 从对象生成对象 |
| Predicate symbols | $=,P_1,P_2,\ldots$| 表达对象的性质或对象之间的关系 |
| Connectives | $\land,\lor,\to,\neg$ | 逻辑联结词|
| Quantifiers | $\forall,\exists$| 全称量词、存在量词|
| Auxiliary symbols | $(\ )\ ,$ | 括号、逗号等辅助符号 |

### Term

考虑 $\Sigma^*$ 的子集 Term，其规则如下：

- Variable、Constant 均属于 Term；
- 任意 function $f_i^k$，$t_1,\cdots,t_k\in\mathrm{Term}$，有 $f_i^k(t_1,\cdots,t_k)\in\mathrm{Term}$。

### FOR

$\Sigma^*$ 的子集 FOR 的规则如下：

- 任意 predicate $p_i^k$，$t_1,\cdots,t_k\in\mathrm{FOR}$，有 $p_i^k(t_1,\cdots,t_k)\in\mathrm{FOR}$；
- $\bot\in\mathrm{FOR}$；
- 任意 $\varphi,\psi\in\mathrm{FOR}$，$\varphi\,\square\,\psi\in\mathrm{FOR}$，$\lnot\varphi\in\mathrm{FOR}$。

【任意 $\forall$ 的引入和消去】

$$
\frac{\varphi}{\forall x\ \varphi}\forall I
$$

$$
\frac{\forall x\ \varphi}{\varphi[t/x]}\forall E
$$

我们引入三条公理：

1. $\forall x\quad x=x$；
2. $\forall x\quad (x=y)\to(y=x)$；
3. $\forall x\quad (x=y)\land(y=z)\to(x=z)$。

### Structure

【定义 1】(Structure)

给定一阶语言，一个 structure 记作

$$
\mathcal M=
\left\langle
\Omega,
R_1,\cdots,R_m,
f_1,\cdots,f_n,
\{c_i\}
\right\rangle.
$$

其中：

- $\Omega$：一个集合，称为论域；
- 对任意 $k$ 元 function $f_i^k$，在 $\mathcal M$ 中对应一个函数 $f_i^k:\Omega^k\to\Omega$；
- 对任意 $k$ 元 predicate $P_i^k$，在 $\mathcal M$ 中对应一个 $k$ 元关系 $R_i^k\subseteq\Omega^k$；
- 对任意 constant $\bar c_i$，在 $\mathcal M$ 中对应一个元素   $c_i\in\Omega$。

注：语言中的 $f_i^k,P_i^k,\bar c_i$ 本身只是**符号**；structure 的作用是给这些符号指定具体的函数、关系和对象。

例如，对于二元关系，$R_i^2\subseteq\Omega^2$，即 $R_i^2$ 是所有有序对 $(a,b)$ 的一个子集。

### Model 与 Interpretation

给定 structure $\mathcal M$，用 $\llbracket\ \cdot\ \rrbracket_{\mathcal M}$ 表示一个 term 或 formula 在 $\mathcal M$ 中的解释。

对于 term，解释结果是论域中的元素，即 $
\llbracket t\rrbracket_{\mathcal M}\in\Omega$；对于 formula，解释结果是真值，即 $\llbracket\varphi\rrbracket_{\mathcal M}\in\{0,1\}$。

【常元与论域元素】

用 $\bar c_i$ 表示语言中对应于 $c_i$ 的 constant，因此 $\llbracket\bar c_i\rrbracket_{\mathcal M}=c_i$。

类似地，对于任意 $v\in\Omega$，若用 $\bar v$ 表示对应于 $v$ 的名称，则 $\llbracket\bar v\rrbracket_{\mathcal M}=v$。

即，带横线的符号属于语言，而解释以后得到论域中的实际对象。

### Function 的解释

对于 $k$ 元 function $f_i^k$，

$$
\llbracket
f_i^k(t_1,\cdots,t_k)
\rrbracket_{\mathcal M}
=
f_i^k
\left(
\llbracket t_1\rrbracket_{\mathcal M},
\cdots,
\llbracket t_k\rrbracket_{\mathcal M}
\right).
$$

### Predicate 的解释

对于 $k$ 元 predicate $P_i^k$，

$$
\llbracket
P_i^k(t_1,\cdots,t_k)
\rrbracket_{\mathcal M}
=
\begin{cases}
1,
&
\left(
\llbracket t_1\rrbracket_{\mathcal M},
\cdots,
\llbracket t_k\rrbracket_{\mathcal M}
\right)
\in R_i^k,
\\[2mm]
0,
&
\left(
\llbracket t_1\rrbracket_{\mathcal M},
\cdots,
\llbracket t_k\rrbracket_{\mathcal M}
\right)
\notin R_i^k.
\end{cases}
$$

因此 predicate 的真假取决于：对应的对象组是否属于 structure 中指定的关系 $R_i^k$。

### Quantifier 的解释

【任意 $\forall$】

对于 formula $\varphi$，

$$
\llbracket
\forall x\ \varphi
\rrbracket_{\mathcal M}
=
\min_{v\in\Omega}
\llbracket
\varphi[x/\bar v]
\rrbracket_{\mathcal M}.
$$

其中 $\varphi[x/\bar v]$ 表示将 $\varphi$ 中的 $x$ 替换为对应于 $v$ 的名称 $\bar v$。

因此，$\forall x\ \varphi$ 为真，当且仅当论域中的**每一个元素**代入 $x$ 后，$\varphi$ 都为真。

【存在 $\exists$】

存在量词可以由全称量词与否定定义：

$$
\exists x\ \varphi
:=
\neg\forall x\ \neg\varphi.
$$

因此对应地，

$$
\llbracket
\exists x\ \varphi
\rrbracket_{\mathcal M}
=
\max_{v\in\Omega}
\llbracket
\varphi[x/\bar v]
\rrbracket_{\mathcal M}.
$$

### Satisfaction

【定义 2】(Satisfaction)

称 structure $\mathcal M$ 满足 formula $\varphi$，记作 $\mathcal M\vDash\varphi$，当且仅当 $\llbracket\varphi\rrbracket_{\mathcal M}=1$；否则记作 $\mathcal M\not\vDash\varphi$。

若 $\Gamma$ 是一组 formulas，则 $\mathcal M\vDash \Gamma$ 表示对于任意 $\varphi\in T$，都有 $\mathcal M\vDash\varphi$；此时称 $\mathcal M$ 是 $T$ 的一个 model。

### Syntax

【定义 3】

- 闭合（closed）= 没有自由变量，也称为句子。
- 闭项：不含变量的项。

考虑 $\phi:=x=y\land\exists x\ (x\ne y)$，其中 $x$ 被 $\exists x$ 约束，是约束变量；而 $y$ 是自由变量。

因此有：

1. $(\exists y\ \psi)[t/x]=\exists y\ \psi[t/x]$；
2. $(\exists x\ \psi)[t/x]=\exists x\ \psi$。

【例 1】证明：$\lnot\forall x\ \lnot\forall y\ \varphi(x,y)\vdash\forall y\ \lnot\forall x\ \lnot\varphi(x,y)$。

作如下自然演绎：

$$
\begin{array}{lll}
1.&\neg\forall x,\neg\forall y,\varphi(x,y)&\text{前提}\\
2.&\quad \forall x,\neg\varphi(x,a)&\text{假设}\\
3.&\quad\quad b&\text{任意}\\
4.&\quad\quad\quad \forall y,\varphi(b,y)&\text{假设}\\
5.&\quad\quad\quad \varphi(b,a)&4,\ \forall E\\
6.&\quad\quad \neg\varphi(b,a)&2,\ \forall E\\
7.&\quad\quad\quad \bot&5,6\\
8.&\quad\quad \neg\forall y,\varphi(b,y)&4\text{--}7,\ \neg I\\
9.&\quad \forall x,\neg\forall y,\varphi(x,y)&3\text{--}8,\ \forall I\\
10.&\quad \bot&1,9\\
11.&\neg\forall x,\neg\varphi(x,a)&2\text{--}10,\ \neg I\\
12.&\forall y,\neg\forall x,\neg\varphi(x,y)&11,\ \forall I
\end{array}
$$

## Peano

【定义 4】(定理, Theorem)

设 $T$ 为定理集，$\Gamma$ 为公理或前提的集合，则

$$
T:=\{\text{setence }\varphi,\text{ s.t. }\Gamma\vdash\varphi\}.
$$

【命题 1】若 $\Gamma\not\vdash\bot$，则存在 $\mathfrak A$，使得 $\mathfrak A\vDash\Gamma$。

【命题 2】(归纳法)

$$
\varphi(0)\land(\forall x,\varphi(x)\to\varphi(S(x)))\quad\to\quad\forall x,\varphi(x)
$$

【定义 5】(Henkin 定理)

称 $T$ 为 Henkin 定理，当且仅当对于任意语句 $\exists x,\varphi(x)\in T$，存在常量符号 $c$ 使得 $\varphi(c)\in T$。

【定义 6】(保守扩张)

对于任意不含新符号的句子 $\varphi$，与 $T$ 的一个扩张 $T'\supe T$，若 $T'\vdash\varphi\Rightarrow T\vdash\varphi$，则 $T'$ 为 $T$ 的保守扩张。

【定义 7】(Henkin 扩张)

设 $T$ 为语言 $L$ 上的一个理论，扩展得到定义在扩展语言 $L^*$ 上的理论 $T^*$。对于每个公式 $\varphi(x)$，引入一个新的常元符号 $c_\varphi$，并添加公理：

$$
\exists x\ \varphi(x)\to\varphi(c_\varphi)
$$

则称这是对语言 $L$ 的 Henkin 扩张，$c_\varphi$ 称为见证元素。

在此基础上，将 $T'$ 扩张成一个极大一致理论 $T_{\max}\supe T'$，使得

- $T_{\max}\not\vdash\bot$；
- 对任意句子 $\varphi$，$\varphi\in T_{\max}$ 或 $\neg\varphi\in T_{\max}$ 有且仅有一个成立。

在 $T_{\max}$ 下，对闭项有如下定义：

- 定义等价关系：对闭项 $t,s$，定义 $t\sim s\Leftrightarrow (t=s)\in T_{\max}$；
- 模型的论域：模型 $\mathcal M$ 的对象 闭项的等价类 $|\mathcal M|=\{[t]:t\text{ is closed term.}$

构造基数任意大的 Peano 算术模型。

选取一个集合 $S$，并对每个 $s\in S$ 加入不同的常量 $c_s$，再加入公理：

$$
c_s\neq c_{s'}
\quad(s\neq s').
$$

这要求模型中所有 $c_s$ 都代表不同对象，所以模型至少有 $|S|$ 个元素。

任何有限部分只要求有限多个常量彼此不同，而自然数模型是无限的，因此每个有限部分都有模型。由紧致性定理，整个理论也有模型 $\mathcal M$，且 $|\mathcal M|\ge |S|$。

如果选择 $S$ 满足 $|S|>|\mathbb N|$，就能得到一个不可数的 Peano 算术模型。这也说明：一阶 Peano 算术除了标准自然数模型之外，还有许多更大的非标准模型。

【例 2】用自然演绎证明 $\neg\forall x\,\neg\forall y\,\varphi(x,y)
\;\vdash\;
\forall y\,\neg\forall x\,\neg\varphi(x,y)$。

取任意的 $a$，只需证明

$$
\neg\forall x\,\neg\varphi(x,a).
$$

自然演绎如下：

$$
\begin{array}{lll}
1.&\neg\forall x\,\neg\forall y\,\varphi(x,y)&\text{前提}\\[2mm]

2.&\quad \forall x\,\neg\varphi(x,a)&\text{假设}\\
3.&\quad\quad b&\text{任意}\\
4.&\quad\quad\quad \forall y\,\varphi(b,y)&\text{假设}\\
5.&\quad\quad\quad \varphi(b,a)&4,\ \forall E\\
6.&\quad\quad \neg\varphi(b,a)&2,\ \forall E\\
7.&\quad\quad\quad \bot&5,6\\
8.&\quad\quad \neg\forall y\,\varphi(b,y)&4\text{--}7,\ \neg I\\
9.&\quad \forall x\,\neg\forall y\,\varphi(x,y)&3\text{--}8,\ \forall I\\
10.&\quad \bot&1,9\\
11.&\neg\forall x\,\neg\varphi(x,a)&2\text{--}10,\ \neg I\\[2mm]
12.&\forall y\,\neg\forall x\,\neg\varphi(x,y)&11,\ \forall I
\end{array}
$$

## Gödel 不完备性定理

### Syntax 的算术化

Gödel 技术的核心不是某一种具体编码，而是将**有限的语法对象机械地编码为自然数**：

$$
\text{formula / proof}
\longrightarrow
\text{Gödel number}
\longrightarrow
\text{arithmetic}.
$$

记公式 $\varphi$ 的 Gödel 编号为 $\ulcorner\varphi\urcorner$。

具体使用素数、分块等方式并不重要，只需要满足：

- 有限序列可以机械编码、解码；
- “是否为合法 term / formula / proof”等语法性质可以机械检查；
- 对 Gödel 所需的这些机械关系，可以构造算术公式在自然数内部表示它们。

因此，原本只能在元语言中谈论的“公式、证明”等语法对象，可以通过它们的编号转化为算术对象。

### Proof 与 Provability

【定义 8】(Proof predicate)

$$
\operatorname{Prf}_T(p,q)
$$

表示：自然数 $p$ 编码一份合法的 $T$-证明，且证明最后一行的 Gödel 编号为 $q$。

由于“检查一份有限证明是否合法”是机械过程，$\operatorname{Prf}_T$ 可以被算术表示。

【定义 9】(Provability predicate)

$$
\operatorname{Prov}_T(q)
:=
\exists p\ \operatorname{Prf}_T(p,q).
$$

因此

$$
\operatorname{Prov}_T(\ulcorner\varphi\urcorner)
$$

是在算术内部表达“$\varphi$ 在 $T$ 中存在证明”。

必须区分：

| 记号 | 含义 |
| :-: | --- |
| $\ulcorner\varphi\urcorner$ | 公式 $\varphi$ 的 Gödel 编号，是一个自然数 |
| $\operatorname{Prf}_T(p,q)$ | $p$ 编码一份以编号 $q$ 的公式为结论的合法 $T$-证明 |
| $\operatorname{Prov}_T(q)$ | 编号 $q$ 的公式在 $T$ 中可证 |
| $T\vdash\varphi$ | 元语言陈述：实际存在一份 $T$-证明，其结论为 $\varphi$ |
| $\mathbb N\vDash\varphi$ | 语义陈述：$\varphi$ 在标准自然数结构中为真 |

在标准自然数 $\mathbb N$ 中，对于标准的证明谓词有

$$
\mathbb N\vDash
\operatorname{Prov}_T(\ulcorner\varphi\urcorner)
\quad\Longleftrightarrow\quad
T\vdash\varphi.
$$

但不能因此直接把

$$
\operatorname{Prov}_T(\ulcorner\varphi\urcorner)\to\varphi
$$

当作纯语法事实；“真”与“可证”始终属于不同层次。

### Consistency

【定义 10】(形式化的一致性)

选取 $0=1$ 作为矛盾式，定义

$$
\operatorname{Con}(T)
:=
\neg\operatorname{Prov}_T(\ulcorner 0=1\urcorner).
$$

即：不存在一份 $T$-证明以 $0=1$ 为结论。

这里也要区分：

- “$T$ 是一致的”是元语言中的性质；
- $\operatorname{Con}(T)$ 是将这一性质编码后得到的算术句子。

### Diagonal Lemma

设 $\operatorname{Diag}(n)$ 表示：读取编号 $n$ 对应的单自由变量公式，再把 $n$ 自身作为数词代入，并输出所得公式的 Gödel 编号。

【定理 1】(对角引理 / Fixed-point Lemma)

对于足够表达基本算术与编码操作的理论 $T$，任意单自由变量公式 $\theta(x)$，都存在一个句子 $G$，使得 $T\vdash
G\leftrightarrow
\theta(\ulcorner G\urcorner)$。

构造思路为：

$$
\psi(x):=\theta(\operatorname{Diag}(x)),
\qquad
g:=\ulcorner\psi\urcorner,
\qquad
G:=\psi(g).
$$

由于 $\operatorname{Diag}(g)=\ulcorner G\urcorner$，故得到所需的不动点。

### 第一不完备性定理

令 $\theta(x):=
\neg\operatorname{Prov}_T(x)$。

由对角引理得到 Gödel 句 $G$：

$$
T\vdash
G
\leftrightarrow
\neg\operatorname{Prov}_T(\ulcorner G\urcorner).
$$

直观上，$G$ 表达 “$G$ 在 $T$ 中不可证”。

若假设 $T\vdash G$，则存在一份具体的 $T$-证明，因此 $T$ 可以验证

$$
T\vdash
\operatorname{Prov}_T(\ulcorner G\urcorner).
$$

另一方面，由 $G$ 的定义又有

$$
T\vdash
\neg\operatorname{Prov}_T(\ulcorner G\urcorner),
$$

从而与一致性冲突。因此

$$
T\text{ 一致}
\quad\Longrightarrow\quad
T\nvdash G.
$$

对于原始 Gödel 句，要进一步推出 $T\nvdash\neg G$，通常需要比普通一致性更强的条件（如 $\omega$-一致性）。

【定理 2】(Gödel-Rosser 第一不完备性定理)

若 $T$：

- 一致；
- 可有效公理化；
- 足够强，可以表达基本自然数算术；

则存在算术句子 $R$，使得

$$
T\nvdash R
\qquad\text{且}\qquad
T\nvdash\neg R.
$$

因此 $T$ 不完备。

注：“不完备”指存在某个句子 $\varphi$，使得理论既不能证明 $\varphi$，也不能证明 $\neg\varphi$；并不是所有形式理论都不完备。

### True 与 Provable

对于标准 Gödel 句，若 $T$ 一致，则标准自然数中不存在编码了 $G$ 的 $T$-证明，因此

$$
\mathbb N\vDash
\neg\operatorname{Prov}_T(\ulcorner G\urcorner),
$$

从而在标准意义下可得到

$$
\mathbb N\vDash G,
\qquad
T\nvdash G.
$$

这就是 “**真但在 $T$ 中不可证**” 的含义：其中 “真” 是站在系统外对标准模型 $\mathbb N$ 作出的语义判断。

若把所有标准自然数中的真命题组成理论 $\operatorname{Th}(\mathbb N)$，它当然是完备的；但代价是它不能作为一个有效可公理化的理论被算法完整枚举。Gödel 定理限制的是 **一致、足够强、有效可公理化** 同时成立的理论。

### 第二不完备性定理

【定理 3】(Gödel 第二不完备性定理)

若 $T$ 是一致、有效可公理化且足够强的算术理论，并采用标准可证性谓词形式化一致性，则

$$
T\nvdash\operatorname{Con}(T).
$$

即：若 $T$ 确实一致，它不能在自身内部证明自身的标准一致性陈述。

与第一不完备性定理的关系可粗略理解为：在适当的可证性条件下，可在 $T$ 中形式化

$$
T\vdash
\operatorname{Con}(T)\to G.
$$

若再有 $T\vdash\operatorname{Con}(T)$，则由 Modus Ponens 得到 $T\vdash G$，与第一不完备性定理冲突。

注：

- 第二不完备性定理并不表示 “任何理论都不能证明任何一致性”；
- 更强的理论完全可能证明较弱理论的一致性；
- 完整证明需要标准可证性谓词的 Hilbert-Bernays-Löb 可导条件等技术细节。
