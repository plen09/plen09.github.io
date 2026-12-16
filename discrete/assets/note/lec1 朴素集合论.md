# 朴素集合论

## 基本概念

- 若存在从 $S$ 到 $T$ 的单射，则 $S\preceq T$；
- 若存在从 $S$ 到 $T$ 的双射，则 $S\sim T$。

【命题 1】(Schröder–Bernstein Theorem) 已知 $S\preceq T$ 且 $T\preceq S$，证明 $S\sim T$。

【证明】由题，存在单射 $f:S\to T$ 和 $g:T\to S$。

令 $A_0=S\setminus g(T)$，递归定义 $A_{n+1}=g(f(A_n))$，并令
$A=\displaystyle\bigcup_{n=0}^{\infty}A_n$。

定义 $h:S\to T$：
$h(s)=
\begin{cases}
f(s),&s\in A,\\
g^{-1}(s),&s\notin A.
\end{cases}$

若 $s\notin A$，则 $s\notin A_0=S\setminus g(T)$，故 $s\in g(T)$；又因 $g$ 为单射，所以 $g^{-1}(s)$ 唯一存在，故 $h$ 良定。

下面证明 $h$ 为单射。若 $h(s_1)=h(s_2)$，当 $s_1,s_2\in A$ 时，由 $f$ 的单射性得 $s_1=s_2$；当 $s_1,s_2\notin A$ 时，由 $g^{-1}(s_1)=g^{-1}(s_2)$ 得 $s_1=s_2$。若 $s_1\in A,\ s_2\notin A$，则
$f(s_1)=g^{-1}(s_2)$，
故 $s_2=g(f(s_1))$。取 $n$ 使 $s_1\in A_n$，则
$s_2\in g(f(A_n))=A_{n+1}\subseteq A$，
与 $s_2\notin A$ 矛盾。$s_1\notin A,s_2\in A$ 同理。因此 $h$ 为单射。

再证 $h$ 为满射。任取 $t\in T$。若 $g(t)\notin A$，则
$h(g(t))=g^{-1}(g(t))=t$。
若 $g(t)\in A$，因 $g(t)\in g(T)$，故 $g(t)\notin A_0$，于是存在 $n\ge1$ 使 $g(t)\in A_n=g(f(A_{n-1}))$。故存在 $s\in A_{n-1}$ 使
$g(t)=g(f(s))$。
由 $g$ 的单射性得 $t=f(s)$，而 $s\in A$，故 $h(s)=f(s)=t$。因此 $h$ 为满射。

故 $h:S\to T$ 为双射，从而 $|S|=|T|$。

【命题 2】任取集合 $S$，$S\prec 2^S$。

【证明】假设存在 $f:S\to 2^S$ 为双射。

考虑集合 $T=\{x\mid x\notin f(x)\}$，$R=f^{-1}(T)$。

- 若 $R\in f(R)=T$，则 $R\notin f(R)$，矛盾；
- 若 $R\notin f(R)=T$，则 $R\in f(R)$，矛盾！

【命题 3】证明 $2^\mathbb N\sim\mathbb R$。


【定义 1】(Dedekind 有限集) 称一个集合 $S$ 是 Dedekind 有限的，若任意 $T\sub S$，$T\prec S$。