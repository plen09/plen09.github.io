/* ==========================================================================
   data/ch01_04.js — Ch01 朴素集合论 · Ch02 命题逻辑 · Ch03 谓词逻辑 · Ch04 ZFC
   ========================================================================== */
window.CONTENT = window.CONTENT || [];

window.CONTENT.push(
  {
    id: "ch1",
    num: "01",
    group: "midterm",
    hwTag: "HW01 Q6 · 期中真题",
    title: "朴素集合论、基数与序关系",
    subtitle: "映射 · 等势 · Cantor 对角线 · Bernstein · 良序与选择公理",
    intro: String.raw`本章从“怎样严谨地比较两个无穷集合的大小”出发，建立单射/满射/双射、Cantor 对角线论证、Schröder–Bernstein 定理以及偏序、全序、良序与选择公理（AC）的等价链。`,
    guide: {
      why: String.raw`有限集靠“数个数”比大小，无穷集必须靠“能否一一配对（双射）”来定义大小，由此引出可数与不可数、良序与选择公理。`,
      links: String.raw`本章为第 4 章 ZFC 公理化提供直观目标；集合幂集与双射构造直接服务于第 9 章组合计数与全课程的映射语言。`,
      order: String.raw`先辨析“像与原像对交并补的保持性”→ 掌握 Cantor 对角线与 Bernstein 分段双射 → 分清偏序/全序/良序（反例 $\mathbb{Z}$）。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=5" },
      { label: "课堂笔记 lec1", href: "assets/note/lec1 朴素集合论.md" },
      { label: "HW01 原题", href: "assets/hw/HW01/HW01.pdf" },
      { label: "期中讲义 Ch01", href: "assets/review/chapters/01-sets.tex" }
    ],
    knowledge: [
      {
        id: "k1-01",
        title: "映射的像与原像：哪些运算被精确保持？",
        tags: ["映射", "像与原像", "单射", "高频判断题"],
        body: String.raw`<p>设 $f: X \to Y$，$A, B \subseteq X$，$C, D \subseteq Y$。<strong>原像 $f^{-1}$ 完美保持全部集合运算</strong>（并、交、补）：</p>
$$f^{-1}(C \cup D) = f^{-1}(C) \cup f^{-1}(D), \quad f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D), \quad f^{-1}(Y \setminus C) = X \setminus f^{-1}(C).$$
<p>但<strong>像 $f$ 只保证保持并集</strong>：$f(A \cup B) = f(A) \cup f(B)$；对交集一般只有单向包含：</p>
$$f(A \cap B) \subseteq f(A) \cap f(B).$$
<div class="example-box">令 $f: \{1,2\} \to \{0\}$ 为常值映射 $f(1)=f(2)=0$，$A=\{1\}, B=\{2\}$。则 $f(A \cap B) = f(\emptyset) = \emptyset$，但 $f(A) \cap f(B) = \{0\}$，严格不等！当且仅当 $f$ 为<strong>单射</strong>时，对任意 $A,B$ 都有 $f(A\cap B)=f(A)\cap f(B)$。</div>`,
        tip: String.raw`23 期中判断第 1 题直接考 $f(A\cap B)=f(A)\cap f(B)$——答案为<strong>否</strong>！记住口诀：“原像全保持，像只保并，交要单射”。`
      },
      {
        id: "k1-02",
        title: "基数比较、Cantor 定理与对角线论证",
        tags: ["基数", "Cantor定理", "对角线", "幂集"],
        body: String.raw`<p>记 $|X| \le |Y|$（或 $X \preceq Y$）表示存在单射 $X \hookrightarrow Y$；$X \sim Y$（等势）表示存在双射 $X \to Y$。幂集 $\mathcal{P}(X)$（常记 $2^X$）与特征函数集 $\{0,1\}^X$ 之间有自然双射 $A \mapsto \chi_A$。</p>
<div class="intuition">为什么 $|2^X|$ 永远严格大于 $|X|$？哪怕 $X$ 是无穷集，任何试图用 $X$ 的元素去“编号”所有子集的列表 $f: X \to 2^X$，都能构造出一个“在每个编号上都唱反调”的子集 $D$，从而漏掉它。</div>
<div class="proof-box"><strong>Cantor 定理（$|X| < |2^X|$）</strong>：单射 $x \mapsto \{x\}$ 给出 $|X| \le |2^X|$。若存在满射 $f: X \twoheadrightarrow 2^X$，令 $D = \{x \in X : x \notin f(x)\} \in 2^X$。因 $f$ 满射，存在 $a \in X$ 使 $f(a) = D$，于是 $a \in D \iff a \notin f(a) = D$，矛盾！函数版本：$g(s) = 1 - f(s)(s)$（注意是对值 $f(s)(s)$ 取反，不是对函数 $f(s)$ 取反）。</div>`,
        tip: String.raw`幂集单调性辨析（24 期中 Q1）：在 ZFC 下 $|2^A| > |2^B| \implies |A| > |B|$ 为<strong>真</strong>（逆否命题：若 $|A| \le |B|$ 则 $|2^A| \le |2^B|$）。但反过来 $|A| < |B|$ 在 ZFC 中<strong>不能</strong>一般推出 $|2^A| < |2^B|$（需要 GCH，仅 CH $= (2^{\aleph_0}=\aleph_1)$ 也不够）。`
      },
      {
        id: "k1-03",
        title: "Schröder–Bernstein 定理与常用等势结论",
        tags: ["Bernstein", "等势", "双射", "连续统"],
        body: String.raw`<p><strong>Schröder–Bernstein 定理</strong>：若存在单射 $f: X \hookrightarrow Y$ 与单射 $g: Y \hookrightarrow X$，则存在双射 $h: X \to Y$（即 $|X| \le |Y| \land |Y| \le |X| \implies |X| = |Y|$）。</p>
<div class="proof-box">令 $A_0 = X \setminus g(Y)$（没有“前驱”的起点），递推 $A_{n+1} = g(f(A_n))$，并令 $A = \bigcup_{n=0}^{\infty} A_n$。定义分段映射：
$$h(x) = \begin{cases} f(x), & x \in A \\ g^{-1}(x), & x \notin A \end{cases}$$
在 $X \setminus A$ 上必有 $x \in g(Y)$，故 $g^{-1}(x)$ 有定义；且 $f(A)$ 与 $g^{-1}(X \setminus A) = Y \setminus f(A)$ 恰好无交覆盖 $Y$，因此 $h$ 是双射！</div>
<p><strong>必背常用等势与指数律</strong>：</p>
<ul>
  <li>Currying 双射：$(Z^Y)^X \sim Z^{X \times Y}$，对应 $F \mapsto ((x,y) \mapsto F(x)(y))$。</li>
  <li>可数无穷：$\mathbb{N} \sim \mathbb{Z} \sim \mathbb{N}^2 \sim \mathbb{Q}$（Cantor 配对或素因数分解 $2^a 3^b$）。</li>
  <li>连续统：$\mathbb{R} \sim 2^{\mathbb{N}} \sim \mathbb{N}^{\mathbb{N}} \sim \mathbb{R}^{\mathbb{N}}$。验证 $\mathbb{R} \sim 2^{\mathbb{N}}$ 用 Bernstein：有理下截集给 $\mathbb{R} \hookrightarrow \mathcal{P}(\mathbb{Q}) \sim 2^{\mathbb{N}}$，三进制展开 $\sum_{n \ge 1} 2a_n 3^{-n}$ 给 $2^{\mathbb{N}} \hookrightarrow \mathbb{R}$（避开 $0.1000\dots = 0.0111\dots$ 的二义性）。</li>
</ul>`,
        tip: String.raw`证明两个复杂集合等势时，硬写显式双射往往非常痛苦；<strong>优先找两个方向的单射，再调用 Schröder–Bernstein</strong>！例如 $\mathbb{R}^{\mathbb{N}} \sim (2^{\mathbb{N}})^{\mathbb{N}} \sim 2^{\mathbb{N} \times \mathbb{N}} \sim 2^{\mathbb{N}} \sim \mathbb{R}$。`
      },
      {
        id: "k1-04",
        title: "偏序、全序、良序与选择公理（AC）",
        tags: ["偏序", "良序", "Zorn引理", "选择公理"],
        body: String.raw`<ul>
  <li><strong>偏序（Poset）</strong>：自反（$x \le x$）、反对称（$x \le y \land y \le x \implies x=y$）、传递。例：$(\mathbb{Z}_{>0}, \mid)$ 是偏序，但 $(\mathbb{Z}, \mid)$ 不是（$2 \mid -2$ 且 $-2 \mid 2$ 但 $2 \neq -2$）。</li>
  <li><strong>全序（线性序）</strong>：偏序 + 任意两元可比（$x \le y \lor y \le x$）。</li>
  <li><strong>良序（Well-order）</strong>：全序 + <strong>每个非空子集都有最小元</strong>（等价于不存在严格无穷下降链）。</li>
</ul>
<div class="example-box">易错反例（24 期中 Q2）：集合 $S$ 上有全序且“每个元素 $x$ 都有直接后继 $s_x$”就能推出良序吗？<strong>不能！</strong>取 $(\mathbb{Z}, \le)$，每个整数都有直接后继 $x+1$，但 $\mathbb{Z}$ 本身没有最小元，不是良序！</div>
<p><strong>在 ZF 下四大等价命题</strong>：选择公理（AC）$\iff$ 良序定理（任意集合可良序化）$\iff$ Zorn 引理（偏序集若每条链有上界则有极大元）$\iff$ 任意两集合基数可比（见 HW01 Q6）。</p>`,
        tip: String.raw`区分偏序里的<strong>极小元</strong>（没有更小元素）与<strong>最小元</strong>（小于等于所有元素）：最小元若存在必唯一且必极小，但极小元可以有多个。`
      }
    ],
    questions: [
      {
        id: "q1-01",
        title: "两个良序集合的势一定可比（比较定理）",
        kind: "作业",
        source: "HW01 Q6",
        star: true,
        tags: ["良序", "序同构", "选择公理"],
        statement: String.raw`设 $(S, \le_S)$ 与 $(T, \le_T)$ 是两个良序集。证明：要么 $|S| \le |T|$，要么 $|T| \le |S|$。提示：对 $s \in S, t \in T$ 考虑初段 $S_s = \{a \in S : a <_S s\}$ 与 $T_t = \{b \in T : b <_T t\}$ 之间的序同构。`,
        idea: String.raw`良序集最强大的工具是“利用最小反例”（反证法找不满足性质的最小元）。把所有满足“初段 $S_s$ 与某个 $T_t$ 序同构”的 $(s, t)$ 收集起来形成一个保序单射 $f$，再看它的定义域和值域是否填满 $S$ 或 $T$。`,
        answer: String.raw`<p><strong>步骤 1（初段序同构的唯一性）</strong>：先证任何良序集不能与自身的真初段序同构。若 $\pi: S \to S_a$ 为序同构且非恒等，则 $B = \{x \in S : \pi(x) \neq x\}$ 非空，取最小元 $x_0$。因 $\pi(x) = x$ 对所有 $x < x_0$ 成立，只能有 $\pi(x_0) > x_0$ 或 $\pi(x_0) < x_0$；但若 $\pi(x_0) < x_0$，则 $\pi(\pi(x_0)) = \pi(x_0)$ 违背单射；若 $\pi(x_0) > x_0$，因 $\pi$ 满射且 $x_0 < \pi(x_0) < a$，存在 $y$ 使 $\pi(y)=x_0 < \pi(x_0)$，故 $y < x_0$，得 $\pi(y)=y=x_0$ 矛盾。同理，两个良序集间若存在序同构则必唯一。</p>
<p><strong>步骤 2（构造极大保序匹配）</strong>：定义关系 $f = \{(s, t) \in S \times T : S_s \cong T_t\}$。由步骤 1，每个 $s$ 至多对应一个 $t$，每个 $t$ 至多对应一个 $s$，故 $f$ 是从 $\mathrm{dom}(f) \subseteq S$ 到 $\mathrm{ran}(f) \subseteq T$ 的双射，且明显保序。</p>
<p><strong>步骤 3（定义域与值域必向下封闭，且至少填满一侧）</strong>：若 $s \in \mathrm{dom}(f)$ 且 $s' < s$，将 $S_s \cong T_t$ 限制到 $S_{s'}$ 即得 $S_{s'} \cong T_{t'}$，故 $\mathrm{dom}(f)$ 是 $S$ 的初段（要么等于 $S$，要么为某 $S_{s^*}$）；同理 $\mathrm{ran}(f)$ 要么等于 $T$，要么为某 $T_{t^*}$。若同时有 $\mathrm{dom}(f) = S_{s^*}$ 且 $\mathrm{ran}(f) = T_{t^*}$，则 $f$ 本身就是 $S_{s^*} \cong T_{t^*}$ 的序同构，推出 $(s^*, t^*) \in f$，与 $s^* \notin S_{s^*}$ 矛盾！</p>
<p>因此必有 $\mathrm{dom}(f) = S$（此时 $f: S \hookrightarrow T$ 给 $|S| \le |T|$）或 $\mathrm{ran}(f) = T$（此时 $f^{-1}: T \hookrightarrow S$ 给 $|T| \le |S|$）。$\blacksquare$</p>`,
        note: String.raw`结合选择公理（良序定理），本题直接说明：在 ZFC 中任意两个集合的基数都可以比较。`
      }
    ],
    cheats: [
      {
        title: "第 1 章 核心等价与反例速查",
        html: String.raw`<div class="table-wrap"><table><thead><tr><th>命题 / 概念</th><th>结论</th><th>最小例子或证明动作</th></tr></thead><tbody>
<tr><td>像保持交 $f(A\cap B)=f(A)\cap f(B)$</td><td><span class="pill-no">一般不成立</span></td><td>常值映射 $f(1)=f(2)=0$；当且仅当单射成立</td></tr>
<tr><td>$|2^X| > |X|$</td><td><span class="pill-ok">恒成立</span></td><td>Cantor 对角线 $D=\{x:x\notin f(x)\}$</td></tr>
<tr><td>$|X|\le |Y| \land |Y|\le |X| \Rightarrow |X|=|Y|$</td><td><span class="pill-ok">成立</span></td><td>Schröder–Bernstein 分段双射</td></tr>
<tr><td>$|2^A| > |2^B| \Rightarrow |A| > |B|$ (ZFC)</td><td><span class="pill-ok">成立</span></td><td>逆否：$|A|\le|B| \Rightarrow |2^A|\le|2^B|$</td></tr>
<tr><td>全序 + 每元有直接后继 $\Rightarrow$ 良序</td><td><span class="pill-no">不成立</span></td><td>$(\mathbb{Z}, \le)$ 无最小元</td></tr>
</tbody></table></div>`
      }
    ]
  },

  {
    id: "ch2",
    num: "02",
    group: "midterm",
    hwTag: "HW01 Q1–5 · 25期中",
    title: "命题逻辑与形式证明",
    subtitle: "自然演绎 ND · RAA · 可靠性与完备性 · Kripke 反模型 · System K",
    intro: String.raw`本章把“推理”本身变成数学研究对象：区分语法可证（$\vdash$）与语义蕴涵（$\models$），掌握自然演绎（ND）、直觉主义逻辑（去掉 RAA）及其 Kripke 语义反模型，以及课程使用的经典序列演算 System K。`,
    guide: {
      why: String.raw`真值表只能检验命题公式“是不是永真”，却无法直接推广到无穷论域的一阶逻辑。我们需要一套纯机械的形式推导规则（$\vdash$），并证明它与真值语义（$\models$）完全吻合。`,
      links: String.raw`本章的“语法 vs 语义”“可靠性/完备性/一致性”框架将原封不动地升级到第 3 章一阶逻辑与第 4 章 Gödel 不完备性。`,
      order: String.raw`先练熟自然演绎 6 条规则与解除假设 → 动手用「互动实验室 ⑤ 真值表」验证公式 → 掌握 Peirce 律证明与两世界 Kripke 反模型 → 熟悉 System K 倒推。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=9" },
      { label: "课堂笔记 lec2", href: "assets/note/lec2 命题逻辑.md" },
      { label: "HW01 原题", href: "assets/hw/HW01/HW01.pdf" },
      { label: "期中讲义 Ch02", href: "assets/review/chapters/02-propositional.tex" }
    ],
    knowledge: [
      {
        id: "k2-01",
        title: "自然演绎（ND）规则与直觉主义 vs 经典逻辑",
        tags: ["自然演绎", "RAA", "直觉主义", "Peirce律"],
        body: String.raw`<p>课程简化版命题语言仅含连接词 $\to, \land$ 与永假常元 $\bot$，约定 $\neg \varphi := (\varphi \to \bot)$。共 6 条核心推导规则：</p>
<ul>
  <li><strong>$\land I$ / $\land E$</strong>：由 $\varphi, \psi$ 推 $\varphi \land \psi$；由 $\varphi \land \psi$ 推 $\varphi$ 或 $\psi$。</li>
  <li><strong>$\to E$（Modus Ponens）</strong>：由 $\varphi$ 与 $\varphi \to \psi$ 推 $\psi$。</li>
  <li><strong>$\to I$（假设引入）</strong>：临时假设 $[\varphi]$，若能推出 $\psi$，则解除假设 $[\varphi]$ 并得出 $\varphi \to \psi$。</li>
  <li><strong>$\bot E$（爆炸原理）</strong>：由 $\bot$ 可推出任意公式 $\psi$（直觉主义也允许！）。</li>
  <li><strong>$\mathrm{RAA}$（归谬法 / 反证法）</strong>：临时假设 $[\neg \varphi]$，若推出 $\bot$，则解除假设并得出 $\varphi$。</li>
</ul>
<div class="intuition"><strong>新手最易混点</strong>：证明“$\neg \varphi$”其实是在证 $\varphi \to \bot$，只需要假设 $[\varphi]$ 推出 $\bot$ 再用 $\to I$，<strong>完全不需要 RAA</strong>！只有当你假设 $[\neg \varphi]$ 推出 $\bot$、想脱掉双重否定得到肯定命题 $\varphi$ 时，才真正用到了 RAA。</div>
<p><strong>去掉 RAA 即得直觉主义命题逻辑（$\vdash_i$）</strong>：在 $\vdash_i$ 中 $\varphi \to \neg\neg\varphi$ 与逆否式 $(p \to q) \to (\neg q \to \neg p)$ 都可证；但排中律 $p \lor \neg p$、双重否定消去 $\neg\neg p \to p$、反向逆否 $(\neg q \to \neg p) \to (p \to q)$ 以及 Peirce 律 $((p \to q) \to p) \to p$ 都<strong>不可证</strong>！</p>`,
        tip: String.raw`记忆等价三角：在直觉主义逻辑中，加入 $\mathrm{RAA}$、加入公理模式 $\neg\neg\varphi \to \varphi$、或加入 Peirce 律模式 $((\varphi \to \psi) \to \varphi) \to \varphi$，三者完全等价（见 HW01 Q2）。`
      },
      {
        id: "k2-02",
        title: "可靠性、完备性、一致性与语义辨析",
        tags: ["可靠性", "完备性", "一致性", "语义"],
        body: String.raw`<ul>
  <li><strong>可靠性（Soundness）</strong>：$\Gamma \vdash \varphi \implies \Gamma \models \varphi$（推出来的绝不会错；通过对推导树结构归纳证明）。</li>
  <li><strong>完备性（Completeness）</strong>：$\Gamma \models \varphi \implies \Gamma \vdash \varphi$（语义上必真的都能推出来；等价于“每个一致集合都有满足它的赋值”）。</li>
  <li><strong>一致性（Consistency）</strong>：$\Gamma \nvdash \bot$（推不出矛盾）。</li>
</ul>
<div class="example-box">25 期中判断 Q1：“对任意命题 $\varphi$，$\vdash \varphi$ 和 $\vdash \neg \varphi$ 有且只有一个成立。”——<strong>错误！</strong>取单个原子命题 $\varphi = p$，既不能无前提推出 $p$（取 $v(p)=0$ 否定），也不能推出 $\neg p$（取 $v(p)=1$ 否定）。“完备性”说的是语义有效必可证，不是说每个句子非真即假！</div>`,
        tip: String.raw`切勿把 Soundness（可靠性）和 Consistency（一致性）混译！可靠性是“推导保真”，一致性是“不推矛盾”。`
      },
      {
        id: "k2-03",
        title: "Kripke 语义与证明直觉主义不可证（反模型构造）",
        tags: ["Kripke", "直觉主义", "反模型", "HW01"],
        body: String.raw`<p>要证明某个经典重言式（如 Peirce 律）在直觉主义中<strong>不可证</strong>（$\nvdash_i \varphi$），只需由直觉主义可靠性（$\vdash_i \varphi \implies \models_i \varphi$）构造一个<strong>Kripke 反模型</strong> $(W, \le, V)$ 使得某世界 $w_0 \not\Vdash \varphi$。</p>
<ul>
  <li>$(W, \le)$ 是偏序世界集；原子赋值满足<strong>单调性（持久化）</strong>：$w \le v \implies V(w) \subseteq V(v)$。</li>
  <li>永假 $w \not\Vdash \bot$；蕴含规则看所有未来世界：
  $$w \Vdash \psi \to \varphi \iff \forall v \ge w,\ (v \Vdash \psi \implies v \Vdash \varphi).$$</li>
  <li>因此 $w \Vdash \neg A \iff \forall v \ge w,\ v \not\Vdash A$（“现在和未来永远不可能证实 $A$”，而不只是“现在还不知道 $A$”）。</li>
</ul>
<div class="example-box"><strong>万能两世界反模型</strong>：取 $W = \{w_0, w_1\}$ 且 $w_0 < w_1$，令 $V(w_0) = \emptyset, V(w_1) = \{p\}$（$q$ 处处为假）。验证 Peirce 律 $((p \to q) \to p) \to p$：
<br>① 在 $w_0$，由于 $w_1 \ge w_0$ 满足 $w_1 \Vdash p$ 但 $w_1 \not\Vdash q$，故 $w_0 \not\Vdash p \to q$；同理 $w_1 \not\Vdash p \to q$。
<br>② 因为 $w_0$ 和 $w_1$ 都不强迫 $p \to q$，所以对所有 $v \ge w_0$，蕴含前件均假，故 $w_0 \Vdash (p \to q) \to p$！
<br>③ 然而 $w_0 \not\Vdash p$，故 $w_0 \not\Vdash ((p \to q) \to p) \to p$！同一个两世界模型也立即反驳 $\neg\neg p \to p$（$w_0 \Vdash \neg\neg p$ 但 $w_0 \not\Vdash p$）。</div>`,
        tip: String.raw`构造 Kripke 反模型时，90% 的本科作业题用<strong>两世界链 $w_0 < w_1$</strong> 就能一击解决！`
      },
      {
        id: "k2-04",
        title: "System K：课程使用的经典序列演算（Sequent Calculus）",
        tags: ["System K", "序列演算", "倒推法"],
        body: String.raw`<p>序列 $\Gamma \Rightarrow \Delta$ 的直觉语义是：“<strong>左边 $\Gamma$ 全为真，则右边 $\Delta$ 至少有一个为真</strong>”（右空等价于 $\bot$）。公理（叶节点）为 $\mathrm{ID}$：只要左右出现相同公式 $A$（$\Gamma, A \Rightarrow A, \Delta$），该分支即闭合。</p>
<p><strong>核心拆解规则（自底向上倒推写证明树）</strong>：</p>
<ul>
  <li>$\neg L$：左边的 $\neg A$ 移到右边变 $A$；$\neg R$：右边的 $\neg A$ 移到左边变 $A$。</li>
  <li>$\to R$：右边的 $A \to B$ 拆成左添 $A$、右留 $B$（单分支）；$\to L$：左边的 $A \to B$ <strong>分裂成两支</strong>：一支右添 $A$，一支左添 $B$。</li>
  <li>$\land L$：左边的 $A \land B$ 拆成左列 $A, B$（单分支）；$\land R$：右边的 $A \land B$ 分裂成两支，分别右留 $A$ 和 $B$。</li>
</ul>`,
        tip: String.raw`倒推策略：<strong>优先拆不分裂的规则</strong>（$\to R, \neg R, \neg L, \land L$），把会分裂成两支的规则（$\to L, \land R$）留到最后，证明树最简洁！`
      }
    ],
    questions: [
      {
        id: "q2-01",
        title: "用自然演绎推出 Peirce 律与双否消去等价性",
        kind: "作业",
        source: "HW01 Q1 & Q2",
        star: true,
        tags: ["自然演绎", "Peirce律", "RAA"],
        statement: String.raw`(1) 使用自然演绎推出 $((p \to q) \to p) \to p$，写明每步规则。<br>(2) 证明去掉 RAA 后，加入公理模式 $\neg\neg\varphi \to \varphi$ 与加入 Peirce 律模式 $((\varphi\to\psi)\to\varphi)\to\varphi$ 互相等价。`,
        idea: String.raw`目标最外层是 $A \to p$，先假设 $[A] := [(p \to q) \to p]$，然后目标是 $p$——显然需要 RAA，再假设 $[\neg p]$。有了 $[\neg p]$，为了凑出 $A$ 的前件 $p \to q$，再临时假设 $[p]$，立刻撞出 $\bot$，用爆炸 $\bot E$ 得到 $q$！`,
        answer: String.raw`<p><strong>(1) Peirce 律的自然演绎步骤</strong>：</p>
<ol>
  <li>假设 $[1]: (p \to q) \to p$。</li>
  <li>为用 RAA 证 $p$，假设 $[2]: \neg p$（即 $p \to \bot$）。</li>
  <li>为证 $p \to q$，临时假设 $[3]: p$。</li>
  <li>由 $[3]\,p$ 与 $[2]\,(p \to \bot)$ 用 $\to E$ 得 $\bot$。</li>
  <li>由 $\bot$ 用 $\bot E$（爆炸）得 $q$。</li>
  <li>解除假设 $[3]$，由 $\to I$ 得 $p \to q$。</li>
  <li>由 $p \to q$ 与 $[1]\,((p \to q) \to p)$ 用 $\to E$ 得 $p$。</li>
  <li>由 $p$ 与 $[2]\,(p \to \bot)$ 用 $\to E$ 得 $\bot$。</li>
  <li>解除假设 $[2]$，由 $\mathrm{RAA}$ 得 $p$。</li>
  <li>解除假设 $[1]$，由 $\to I$ 得 $((p \to q) \to p) \to p$。</li>
</ol>
<p><strong>(2) 公理模式等价</strong>：</p>
<ul>
  <li><strong>$\neg\neg\varphi \to \varphi \implies$ Peirce</strong>：上面第 1–8 步完全没用 RAA，从 $[1]$ 和 $[2]: \neg p$ 推出了 $\bot$，对 $[2]$ 用 $\to I$ 即得 $\neg\neg p$，再与公理 $\neg\neg p \to p$ 用 $\to E$ 得 $p$，最后解除 $[1]$。</li>
  <li><strong>Peirce $\implies \neg\neg\varphi \to \varphi$</strong>：在 Peirce 模式中取 $\psi := \bot$，即得公理 $((\varphi \to \bot) \to \varphi) \to \varphi$（即 $(\neg\varphi \to \varphi) \to \varphi$）。假设 $[1]: \neg\neg\varphi$ 和 $[2]: \neg\varphi$，用 $\to E$ 得 $\bot$，再用 $\bot E$ 得 $\varphi$；解除 $[2]$ 得 $\neg\varphi \to \varphi$，与 Peirce 实例 $\to E$ 得 $\varphi$，最后解除 $[1]$ 得 $\neg\neg\varphi \to \varphi$。$\blacksquare$</li>
</ul>`,
        note: String.raw`HW01 Q2(1) 的对比结论：$(p \to q) \to (\neg q \to \neg p)$ <strong>不需要 RAA</strong>（目标结论是 $\neg p = p \to \bot$，直接假设 $p$ 推 $\bot$ 即可）；反向 $(\neg q \to \neg p) \to (p \to q)$ <strong>需要 RAA</strong>。`
      },
      {
        id: "q2-02",
        title: String.raw`用 System K 证明逆否式 $(p \to q) \to (\neg q \to \neg p)$`,
        kind: "作业",
        source: "HW01 Q3",
        tags: ["System K", "序列演算"],
        statement: String.raw`使用 System K 证明 $\Rightarrow (p \to q) \to (\neg q \to \neg p)$。`,
        idea: String.raw`自底向上一路拆右边的 $\to R$ 和 $\neg R$，把前件搬到左边，最后对左边的 $p \to q$ 用一次 $\to L$ 分裂，两支都直接命中公理 ID！`,
        answer: String.raw`<p>自底向上倒推（写证明时从上往下读）：</p>
<ol>
  <li>目标：$\Rightarrow (p \to q) \to (\neg q \to \neg p)$</li>
  <li>用 $\to R$：$p \to q \Rightarrow \neg q \to \neg p$</li>
  <li>用 $\to R$：$p \to q, \neg q \Rightarrow \neg p$</li>
  <li>用 $\neg R$：$p \to q, \neg q, p \Rightarrow$</li>
  <li>用 $\neg L$：$p \to q, p \Rightarrow q$</li>
  <li>用 $\to L$ 分裂为两支：
    <ul>
      <li>左支：$p \Rightarrow q, p$（左右均含 $p$，由 $\mathrm{ID}$ 闭合！）</li>
      <li>右支：$q, p \Rightarrow q$（左右均含 $q$，由 $\mathrm{ID}$ 闭合！）</li>
    </ul>
  </li>
</ol>`,
        note: String.raw`注意 System K 在课程里是经典命题序列演算，不是模态逻辑公理 K。`
      }
    ],
    cheats: [
      {
        title: "第 2 章 规则与语义对比速查",
        html: String.raw`<div class="table-wrap"><table><thead><tr><th>公式</th><th>经典 $\vdash$</th><th>直觉主义 $\vdash_i$</th><th>原因 / 反例</th></tr></thead><tbody>
<tr><td>$(p\to q)\to(\neg q\to\neg p)$</td><td><span class="pill-ok">可证</span></td><td><span class="pill-ok">可证</span></td><td>目标为 $\neg p=p\to\bot$，只需 $\to I,\to E$</td></tr>
<tr><td>$(\neg q\to\neg p)\to(p\to q)$</td><td><span class="pill-ok">可证</span></td><td><span class="pill-no">不可证</span></td><td>两世界 Kripke：$V(w_0)=\emptyset, V(w_1)=\{q\}, p\equiv\top$</td></tr>
<tr><td>$((p\to q)\to p)\to p$ (Peirce)</td><td><span class="pill-ok">可证</span></td><td><span class="pill-no">不可证</span></td><td>两世界 Kripke：$V(w_0)=\emptyset, V(w_1)=\{p\}, q$ 假</td></tr>
<tr><td>$p \to \neg\neg p$</td><td><span class="pill-ok">可证</span></td><td><span class="pill-ok">可证</span></td><td>假设 $p$ 和 $p\to\bot$ 直接得 $\bot$</td></tr>
<tr><td>$\neg\neg p \to p$</td><td><span class="pill-ok">可证</span></td><td><span class="pill-no">不可证</span></td><td>等价于 RAA</td></tr>
</tbody></table></div>`
      }
    ]
  },

  {
    id: "ch3",
    num: "03",
    group: "midterm",
    hwTag: "HW02 Q1–2 · 25期中 Q11,Q13",
    title: "一阶谓词逻辑、模型与算术",
    subtitle: "自由变元与代换 · 量词规则 · PA 归纳 · Henkin 完备性 · 紧致性",
    intro: String.raw`一阶逻辑引入个体变元、函数符号、谓词符号与量词 $\forall, \exists$。本章重点是：防变量捕获的代换、量词自然演绎限制、Peano 算术（PA）形式归纳、Henkin 完备性证明骨架，以及紧致性定理构造非标准算术模型。`,
    guide: {
      why: String.raw`命题逻辑只能把“每个偶数大于 2 都能写成两素数之和”当成一个不可拆分的字母 $p$；一阶逻辑能深入命题内部，用 $\forall, \exists$ 描述群、环、域与自然数公理。`,
      links: String.raw`PA 算术与紧致性直接通向第 4 章 ZFC 与 Gödel 不完备性；等号规则也是 ZFC 公理书写的基础。`,
      order: String.raw`先分清“项 vs 公式”“自由 vs 约束”→ 记住 $\forall I$ 与 $\forall E$ 的限制条件 → 练会 PA 加法结合律/交换律归纳 → 牢记紧致性构造非标准模型 5 步模板。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=18" },
      { label: "课堂笔记 lec3", href: "assets/note/lec3 谓词逻辑.md" },
      { label: "HW02 原题", href: "assets/hw/HW02/HW02.pdf" },
      { label: "25期中解答", href: "assets/EX/25midterm-sol.pdf" }
    ],
    knowledge: [
      {
        id: "k3-01",
        title: "项、公式、自由变元与防捕获代换",
        tags: ["自由变元", "代换", "变量捕获", "一阶语法"],
        body: String.raw`<ul>
  <li><strong>项（Term）</strong>：由变元、常元经函数符号组合而成，在解释中对应论域里的<strong>对象</strong>（没有真假）。</li>
  <li><strong>公式（Formula）</strong>：由原子谓词（如 $P(t_1, t_2)$ 或 $t_1 = t_2$）经连接词与量词组合而成，有真假。不含自由变元的公式叫<strong>句子（Sentence）</strong>。</li>
  <li><strong>代换 $\varphi[t/x]$</strong>：<strong>只替换 $x$ 的自由出现</strong>！且要求 $t$ 对 $x$ 在 $\varphi$ 中<strong>自由（可自由代入）</strong>，即 $t$ 中的变元不会落入 $\varphi$ 中同名量词的辖域内（防止变量捕获）。</li>
</ul>
<div class="example-box">令 $\varphi(x) := \exists y\,(y \neq x)$（意为“存在不等于 $x$ 的元素”，在 $\ge 2$ 元论域上恒真）。若把 $t = y$ 强行代入得到 $\exists y\,(y \neq y)$，原自由变元 $y$ 被 $\exists y$ 捕获，句意瞬间变成永假！正确做法是先 $\alpha$-换名改为 $\exists z\,(z \neq x)$ 再代入 $y$ 得 $\exists z\,(z \neq y)$。</div>`,
        tip: String.raw`记住量词自然演绎的两个铁律：① $\forall E$：从 $\forall x\,\varphi(x)$ 推 $\varphi[t/x]$，要求 $t$ 对 $x$ 可自由代入；② $\forall I$：从 $\Gamma \vdash \varphi(x)$ 推 $\Gamma \vdash \forall x\,\varphi(x)$，要求 <strong>$x$ 不能在任何尚未解除的假设 $\Gamma$ 中自由出现</strong>！`
      },
      {
        id: "k3-02",
        title: "一阶完备性（Henkin 证明框架）与紧致性定理",
        tags: ["Henkin", "完备性", "紧致性", "非标准模型"],
        body: String.raw`<p><strong>Gödel 一阶完备性定理</strong>：每个一致的一阶句子集 $\Gamma$ 都有模型 $\mathcal{M} \models \Gamma$（等价于 $\Gamma \models \varphi \iff \Gamma \vdash \varphi$）。</p>
<div class="proof-box"><strong>Henkin 证明四步骨架</strong>：
<ol>
  <li><strong>添加 Henkin 见证常元</strong>：对每个形如 $\exists x\,\varphi(x)$ 的句子添新常元 $c_\varphi$ 并加公理 $\exists x\,\varphi(x) \to \varphi(c_\varphi)$（可反复迭代 $\omega$ 层，保持一致性）。</li>
  <li><strong>Lindenbaum 极大一致扩张</strong>：将一致集扩充为极大一致集 $\Gamma^*$（对每个句子 $\sigma$，恰有 $\sigma \in \Gamma^*$ 或 $\neg\sigma \in \Gamma^*$）。</li>
  <li><strong>构造项模型并模等号取商</strong>：取封闭项集按等价关系 $t_1 \sim t_2 \iff (\Gamma^* \vdash t_1 = t_2)$ 取商得到论域 $M$。</li>
  <li><strong>真值引理</strong>：结构归纳证 $\mathcal{M} \models \sigma \iff \sigma \in \Gamma^*$，从而 $\mathcal{M} \models \Gamma$。</li>
</ol></div>
<p><strong>紧致性定理（Compactness）</strong>：一阶理论 $\Gamma$ 有模型 $\iff$ $\Gamma$ 的<strong>每个有限子集</strong>都有模型。（证明：任何形式矛盾推导 $\Gamma \vdash \bot$ 长度有限，只用到有限条前提！）</p>`,
        tip: String.raw`<strong>高频陷阱</strong>：项模型对等号取商后，模型基数只满足 $|\mathcal{M}| \le |L| + \aleph_0$（<strong>至多</strong>语言基数），不一定等于语言基数（例如论域只有 1 个元素的理论）。`
      },
      {
        id: "k3-03",
        title: "PA 算术公理与一阶紧致性的经典应用",
        tags: ["PA", "非标准模型", "形式归纳"],
        body: String.raw`<p>加法段 Peano 公理（不含乘法）包括：$\forall x\,\neg(0 = S(x))$、$\forall xy\,(S(x)=S(y) \to x=y)$、$\forall x\,(x+0=x)$、$\forall xy\,(x+S(y)=S(x+y))$ 以及一阶归纳公理模式：</p>
$$(\varphi(0) \land \forall x\,(\varphi(x) \to \varphi(S(x)))) \to \forall x\,\varphi(x).$$
<div class="intuition">为什么一阶 PA 挡不住“非标准自然数”？因为给 PA 加上无穷多条公理 $\{c \neq 0, c \neq 1, c \neq 2, \dots\}$ 时，其中<strong>任意有限条</strong>只需把 $c$ 解释成一个足够大的普通自然数就能在 $\mathbb{N}$ 里满足！由紧致性，全体必有模型——其中的 $c$ 比所有标准自然数都大。</div>`,
        tip: String.raw`做 PA 形式归纳证明题时，<strong>一定要选对归纳变量</strong>！因为公理 $x + S(y) = S(x+y)$ 是对<strong>第二个加数</strong>递归定义的，所以证结合律 $(x+y)+z = x+(y+z)$ 时对 $z$（或利用已证引理对 $y$）归纳最省步骤。`
      }
    ],
    questions: [
      {
        id: "q3-01",
        title: "量词交换：$\\exists x\\forall y P(x,y) \\to \\forall y\\exists x P(x,y)$ 的推导与逆向反例",
        kind: "作业",
        source: "HW02 Q1",
        star: true,
        tags: ["量词规则", "自然演绎", "反例"],
        statement: String.raw`令 $\varphi := \exists x\forall y\,P(x,y)$，$\psi := \forall y\exists x\,P(x,y)$（$\exists$ 视作 $\neg\forall\neg$ 的缩写）。<br>(1) 用自然演绎推导出 $\vdash \varphi \to \psi$。<br>(2) 给出语义解释说明 $\psi \to \varphi$ 不是有效的。`,
        idea: String.raw`目标结论是 $\forall y\,\neg\forall x\,\neg P(x,y)$。按“由外向内拆结论”套路：设 $[1]: \neg\forall x\,\neg\forall y\,P(x,y)$，设 $[2]: \forall x\,\neg P(x,y)$，目标是推出 $\bot$；只需反过来推出 $\forall x\,\neg\forall y\,P(x,y)$ 去和 $[1]$ 碰撞！`,
        answer: String.raw`<p><strong>(1) 自然演绎证明（严格按 $\exists = \neg\forall\neg$）</strong>：</p>
<ol>
  <li>假设 $[1]: \neg\forall x\,\neg\forall y\,P(x,y)$（即 $\exists x\forall y\,P(x,y)$）。</li>
  <li>为证 $\neg\forall x\,\neg P(x,y)$，假设 $[2]: \forall x\,\neg P(x,y)$。</li>
  <li>由 $[2]$ 用 $\forall E$ 得 $\neg P(x,y)$（即 $P(x,y) \to \bot$）。</li>
  <li>临时假设 $[3]: \forall y\,P(x,y)$，用 $\forall E$ 得 $P(x,y)$。</li>
  <li>由 $P(x,y)$ 与 $\neg P(x,y)$ 用 $\to E$ 得 $\bot$。</li>
  <li>解除 $[3]$，用 $\to I$ 得 $\neg\forall y\,P(x,y)$。</li>
  <li>此时未解除假设仅有 $[1]$（句子）和 $[2]$（自由变元仅为 $y$，不含 $x$！），故可合法用 $\forall I$ 得 $\forall x\,\neg\forall y\,P(x,y)$。</li>
  <li>与 $[1]$ 用 $\to E$ 得 $\bot$。</li>
  <li>解除 $[2]$，用 $\to I$ 得 $\neg\forall x\,\neg P(x,y)$（即 $\exists x\,P(x,y)$）。</li>
  <li>此时仅余假设 $[1]$（无自由变元 $y$），用 $\forall I$ 得 $\forall y\exists x\,P(x,y)$。</li>
  <li>解除 $[1]$，用 $\to I$ 得 $\varphi \to \psi$。（全程无需 RAA！）</li>
</ol>
<p><strong>(2) 逆向反例</strong>：取两元素论域 $D = \{0, 1\}$，解释 $P(x,y)$ 为等号 $x = y$。对任意 $y \in D$，取 $x = y$ 使 $x = y$ 成立，故 $\forall y\exists x\,(x=y)$ 为真；但不存在同一个 $x$ 同时等于 $0$ 和 $1$，故 $\exists x\forall y\,(x=y)$ 为假。</p>`,
        note: String.raw`检查 $\forall I$ 时的自由变元条件是批改给分核心：第 7 步引入 $\forall x$ 时 $x$ 已不在 $[2]$ 中自由出现，第 10 步引入 $\forall y$ 时 $[2]$ 已解除。`
      },
      {
        id: "q3-02",
        title: "PA 不可数非标准模型的一致性论证（紧致性应用）",
        kind: "期中真题",
        source: "25期中 Q13",
        star: true,
        tags: ["PA", "紧致性", "非标准模型", "一致性"],
        statement: String.raw`向 PA 添加不可数个新常元符号 $\{c_i\}_{i \in I}$ 及公理 $\{c_i \neq c_j\}_{i \neq j \in I}$。请严格论证：新理论 $\mathrm{PA} \cup \{c_i \neq c_j\}_{i \neq j \in I}$ 仍然是一致的（前提：标准自然数模型 $\mathbb{N} \models \mathrm{PA}$）。`,
        idea: String.raw`“一致性”的本质是“推不出 $\bot$”。抓住核心事实：<strong>任何形式证明只能包含有限多步</strong>，因此只能用到有限多个 $c_i \neq c_j$！`,
        answer: String.raw`<p><strong>反证法</strong>：假设新理论不一致，即存在形式推导
$$\mathrm{PA} \cup \{c_i \neq c_j : i \neq j \in I\} \vdash \bot.$$
因为每个形式推导都是有限长的序列，推导中实际引用到的新常元下标只构成 $I$ 的一个<strong>有限子集</strong> $I_0 \subseteq I$，于是已有有限子集推矛盾：
$$\mathrm{PA} \cup \{c_i \neq c_j : i \neq j \in I_0\} \vdash \bot.$$
然而，在标准自然数模型 $\mathbb{N}$ 中，因为 $I_0$ 有限（设 $|I_0| = k$），我们可以把 $\{c_i : i \in I_0\}$ 分别解释为互不相同的自然数 $0, 1, \dots, k-1$。在这个扩张解释下，PA 全部公理和所有 $c_i \neq c_j\ (i \neq j \in I_0)$ 都为真！</p>
<p>由一阶逻辑的<strong>可靠性定理</strong>，有模型的理论不可能推出 $\bot$，矛盾！因此新理论是一致的。由完备性定理，它必有一个基数至少为 $|I|$ 的不可数非标准模型。$\blacksquare$</p>`,
        note: String.raw`不要只写一句“由紧致性成立”就交卷——本题考的正是紧致性背后“有限证明仅用有限前提 + 有限子集在 $\mathbb{N}$ 上可满足 + 可靠性”的完整链条！`
      }
    ],
    cheats: [
      {
        title: "第 3 章 PA 形式证明必备等号与量词规则",
        html: String.raw`<ul>
  <li>$\forall I$：$\Gamma \vdash \varphi(x) \implies \Gamma \vdash \forall x\,\varphi(x)$，<strong>限制：$x \notin \mathrm{FV}(\Gamma)$</strong>。</li>
  <li>$\forall E$：$\forall x\,\varphi(x) \implies \varphi[t/x]$，<strong>限制：$t$ 对 $x$ 无捕获</strong>。</li>
  <li>否定推进：$\neg \forall x\,A \equiv \exists x\,\neg A$，$\neg \exists x\,A \equiv \forall x\,\neg A$。</li>
  <li>PA 必背两引理：$\forall x\,(0+x=x)$ 与 $\forall xy\,(S(x)+y=S(x+y))$；由此立推交换律 $x+y=y+x$ 与结合律 $(x+y)+z=x+(y+z)$（见 HW02 Q2 与 25期中 Q11）。</li>
</ul>`
      }
    ]
  },

  {
    id: "ch4",
    num: "04",
    group: "midterm",
    hwTag: "HW02 Q3–5 · 25期中 Q3,Q12",
    title: "ZFC 公理集合论与不完备性",
    subtitle: "ZFC 公理体系 · 集合编码 · 正则公理 · Gödel 不完备定理辨析",
    intro: String.raw`为了消除 Russell 悖论（$\{x : x \notin x\}$），ZFC 取消了无限制概括公理，改为用 9 条公理（含分离与替代两条公理模式）从空集一步步合法构造所有数学对象，并用正则公理排除属于下降链。最后厘清 Gödel 不完备定理的精确假设。`,
    guide: {
      why: String.raw`朴素集合论允许任意性质造集合，结果瞬间触发 Russell 悖论导致逻辑崩塌。ZFC 通过“只许在已有集合里筛选（分离）”和“只许对已有集合做映射（替代）”既保住全部现代数学，又避开悖论。`,
      links: String.raw`正则公理是良序与递归的底层保障；Gödel 不完备性则与第 3 章一阶完备性形成最经典的考试对比题。`,
      order: String.raw`逐条记住每条 ZFC 公理的用途（尤其是分离 vs 替代）→ 掌握正则公理排除下降链的 3 行证明 → 彻底分清“完备性”与“理论完全性”的区别。`
    },
    links: [
      { label: "总讲义 PDF", href: "assets/pre/lecture_notes.pdf#page=24" },
      { label: "ZFC 详细讲义", href: "assets/reference/ZFC_set_theory_lecture_notes.pdf" },
      { label: "HW02 原题", href: "assets/hw/HW02/HW02.pdf" },
      { label: "期中讲义 Ch04", href: "assets/review/chapters/04-zfc.tex" }
    ],
    knowledge: [
      {
        id: "k4-01",
        title: "ZFC 公理全家福与“为什么需要替代公理”",
        tags: ["ZFC", "公理模式", "分离公理", "替代公理"],
        body: String.raw`<div class="table-wrap"><table><thead><tr><th>公理</th><th>一句话作用</th><th>关键注意点</th></tr></thead><tbody>
<tr><td><strong>外延</strong></td><td>同元素即同集合：$\forall z\,(z\in A \leftrightarrow z\in B) \to A=B$</td><td>定义集合相等</td></tr>
<tr><td><strong>空集</strong></td><td>存在不含任何元素的集合 $\emptyset$</td><td>唯一性由外延保证</td></tr>
<tr><td><strong>配对</strong></td><td>对任意 $a,b$，存在 $\{a,b\}$</td><td>用来编码有序对 $(a,b) := \{\{a\},\{a,b\}\}$</td></tr>
<tr><td><strong>并集</strong></td><td>对任意集族 $\mathcal{F}$，存在 $\bigcup \mathcal{F}$</td><td>与配对合用得二元并 $A \cup B$</td></tr>
<tr><td><strong>幂集</strong></td><td>对任意 $A$，存在 $\mathcal{P}(A)$</td><td>用于构造 $A \times B \subseteq \mathcal{P}(\mathcal{P}(A\cup B))$ 与函数空间</td></tr>
<tr><td><strong>无穷</strong></td><td>存在归纳集（含 $\emptyset$ 且对 $x \mapsto x \cup \{x\}$ 封闭）</td><td>由此造出自然数集 $\omega = \mathbb{N}$</td></tr>
<tr><td><strong>分离模式</strong></td><td>给定已有集合 $A$ 与公式 $\varphi$，可造 $\{x \in A : \varphi(x)\}$</td><td><strong>必须是公理模式</strong>（每条公式对应一条）；杜绝 Russell 悖论</td></tr>
<tr><td><strong>替代模式</strong></td><td>若类函数 $F$ 定义在集合 $A$ 上，则像 $\{F(x) : x \in A\}$ 是集合</td><td><strong>必不可少！</strong>25 期中 Q3：$S_0=\emptyset, S_{i+1}=2^{S_i}$，收集 $\{S_i : i \in \omega\}$ 必须用替代公理，再用并集公理得 $\bigcup_i S_i$</td></tr>
<tr><td><strong>正则（基础）</strong></td><td>任何非空集合 $A$ 必有 $\in$-极小元：$a \in A$ 且 $a \cap A = \emptyset$</td><td>排除 $x \in x$、$x \in y \in x$ 及无穷下降链</td></tr>
<tr><td><strong>选择（AC）</strong></td><td>非空集合族存在选择函数</td><td>等价于良序定理与 Zorn 引理</td></tr>
</tbody></table></div>`,
        tip: String.raw`分离和替代都是<strong>公理模式（无限条公理）</strong>，不是单条一阶句子；用集合编码函数关系 $R \subseteq X \times Y$ 时，需先写唯一存在 $\exists! y\,A(y) := \exists y\,(A(y) \land \forall z\,(A(z) \to z=y))$，再写 $\forall x \in X\,\exists! y \in Y\,((x,y) \in R)$（HW02 Q3）。`
      },
      {
        id: "k4-02",
        title: "正则公理的三大经典推论",
        tags: ["正则公理", "下降链", "良序", "HW02"],
        body: String.raw`<p><strong>正则公理（Axiom of Foundation）</strong>：$\forall A\,(A \neq \emptyset \to \exists a \in A\,(a \cap A = \emptyset))$。</p>
<ol>
  <li><strong>无自属与 2-环（HW02 Q4(1)）</strong>：若 $x \in x$，对 $A=\{x\}$ 用正则得 $x \in x \cap A$ 矛盾；若 $x \in y \land y \in x$，对 $A=\{x,y\}$ 用正则，无论选 $x$ 还是 $y$ 与 $A$ 交均非空，矛盾。</li>
  <li><strong>无无穷属于下降链（HW02 Q4(2)）</strong>：若 $x_0 \ni x_1 \ni x_2 \ni \dots$，收集 $A = \{x_i : i \in \omega\}$（需用替代公理！），对任意 $x_k \in A$ 都有 $x_{k+1} \in x_k \cap A \neq \emptyset$，违背正则公理！</li>
  <li><strong>属于全序必为良序（25 期中 Q12）</strong>：若 $\in$ 是集合 $S$ 上的全序（$x < y \iff x \in y$），对任意非空子集 $T \subseteq S$，由正则公理存在 $m \in T$ 使 $m \cap T = \emptyset$，即对任意 $t \in T$ 都有 $t \notin m$（不小于 $m$）；又因 $\in$ 在 $S$ 上全序可比，故对任意 $t \in T \setminus \{m\}$ 必有 $m \in t$（$m < t$），即 $m$ 是 $T$ 的最小元！</li>
</ol>`,
        tip: String.raw`反向推出正则公理（HW02 Q4(3)）：若存在非空 $A$ 使每个 $a \in A$ 都有 $a \cap A \neq \emptyset$，则用<strong>依赖选择公理（AC）</strong>即可递归选出无穷下降链 $x_0 \ni x_1 \ni x_2 \ni \dots$！`
      },
      {
        id: "k4-03",
        title: "Gödel 不完备定理：与一阶完备性为何不矛盾？",
        tags: ["Gödel不完备性", "有效公理化", "HW02"],
        body: String.raw`<p><strong>Gödel–Rosser 第一不完备定理</strong>：任何同时满足三个条件的一阶理论 $T$——<strong>① 一致</strong>、<strong>② 有效可公理化（公理集可由算法递归枚举）</strong>、<strong>③ 包含足够强算术（如 PA 或 ZFC）</strong>——必定<strong>不完全</strong>（存在句子 $\varphi$ 使得 $T \nvdash \varphi$ 且 $T \nvdash \neg\varphi$）。</p>
<div class="intuition">为什么不与“一阶逻辑完备性定理”矛盾？因为名字撞车了！
<ul>
  <li><strong>一阶完备性（逻辑层）</strong>：所有在<strong>全部模型</strong>都真的句子都能证（$\Gamma \models \varphi \implies \Gamma \vdash \varphi$）。</li>
  <li><strong>理论完全性（公理层）</strong>：每个句子要么能证、要么能证伪（$\Gamma \vdash \varphi$ 或 $\Gamma \vdash \neg\varphi$）。</li>
</ul>
比如群论显然不“完全”（无法推出“群交换”也无法推出“群不交换”，因为有的群交换有的不交换），但这毫不影响一阶逻辑本身的完备性！</div>`,
        tip: String.raw`<strong>HW02 Q5 经典解析</strong>：按句子枚举 $\varphi_1, \varphi_2, \dots$，若前一步没决断就把 $\varphi_i$ 加入公理集 $\Gamma$，最终得到一致且完全的扩张 $\mathrm{ZFC}+\Gamma$。这<strong>没有违反</strong> Gödel 不完备定理！因为每一步判断“$\varphi_i \in T_{i-1} \cup F_{i-1}$”是不可判定的，由此构造出来的公理集 $\Gamma$ <strong>不是有效可公理化的（不可递归枚举）</strong>！`
      }
    ],
    questions: [
      {
        id: "q4-01",
        title: "Lindenbaum 补全 ZFC 为何不违反 Gödel 不完备定理？",
        kind: "作业",
        source: "HW02 Q5",
        star: true,
        tags: ["Gödel", "有效公理化", "可判定性"],
        statement: String.raw`将 ZFC 的所有封闭公式列为 $\varphi_1, \varphi_2, \dots$，逐个检查：若 $\varphi_i$ 尚未被 $\mathrm{ZFC} + \Gamma_{i-1}$ 证明或证伪，就令 $\Gamma_i = \Gamma_{i-1} \cup \{\varphi_i\}$。令 $\Gamma = \bigcup_i \Gamma_i$，则 $\mathrm{ZFC} + \Gamma$ 既一致又完全。这是否违反了 Gödel 不完备定理？请解释。`,
        idea: String.raw`先逐一核对 Gödel 第一不完备定理的三大前提：① 一致性；② 足够算术；③ 有效可公理化（公理集可由图灵机/算法判定或枚举）。看看 $\Gamma$ 破坏了哪一条！`,
        answer: String.raw`<p><strong>结论：没有违反 Gödel 不完备定理，原构造本身在集合论语义下也是完全正确的。</strong></p>
<p><strong>核心原因</strong>：Gödel 第一不完备定理的完整前提包含<strong>“理论是有效可公理化的（effectively axiomatizable / 递归可枚举）”</strong>——也就是说，存在一个算法能够判定（或枚举）哪些句子属于公理集。</p>
<p>在上述构造中，$\mathrm{ZFC} + \Gamma$ 确实保持了一致性，也包含算术并且做到了句法完全（对每个句子都决断了真假），但第 $i$ 步需要判定“$\mathrm{ZFC} + \Gamma_{i-1} \nvdash \varphi_i$ 且 $\mathrm{ZFC} + \Gamma_{i-1} \nvdash \neg \varphi_i$”。由一阶逻辑的不可判定性，这是一个<strong>不可计算（非递归可枚举）</strong>的条件！因此最终得到的公理集 $\Gamma$ 不是有效可公理化的，不满足 Gödel 定理的前提，故不构成矛盾。$\blacksquare$</p>`,
        note: String.raw`同理，“所有在标准自然数 $\mathbb{N}$ 中为真的算术句子集合 $\mathrm{Th}(\mathbb{N})$（真算术）”也是一致且完全的，同样因为不可有效公理化而不违反 Gödel 定理。`
      }
    ],
    cheats: [
      {
        title: "第 4 章 ZFC 与不完备性速查",
        html: String.raw`<ul>
  <li>递归造集 $\bigcup_{i\in\omega} S_i$（$S_{i+1}=2^{S_i}$）依赖：空集 + 幂集 + 无穷（$\omega$）+ <strong>替代公理</strong> + 并集。</li>
  <li>有序对 Kuratowski 编码：$(a,b) = \{\{a\},\{a,b\}\}$；函数 $R \subseteq X \times Y$ 满足 $\forall x \in X\,\exists! y \in Y\,((x,y)\in R)$。</li>
  <li>正则公理 $\implies$ 无 $x\in x$、无 $x\in y\in x$、无无穷下降链、$\in$ 全序必良序。</li>
  <li>Gödel 三前提缺一不可：<strong>一致 + 有效可公理化 + 含足够算术</strong> $\implies$ 不完全。</li>
</ul>`
      }
    ]
  }
);
