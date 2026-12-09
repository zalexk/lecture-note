---
title: 03 谓词逻辑与序关系（Predicate Logic and Order Relations）
---

# 03 谓词逻辑与序关系

> **真题分布**：2021F Q6(a)(b)(c)(18 分，p5) —— 共 1 题 18 分；(d) 4 分归第 15 章
> **考频**：★★☆☆☆（7 套卷只出了 1 次，且只考“证明三条性质”；但它是第 15 章等势与良序的入口）

> **一句话**：给一个用绝对值写成的二元谓词，证明它自反、反对称、传递，从而是一个偏序。

## 这个课题在考什么

谓词逻辑本身在 Final 里几乎没有单独的大题，真正被考的是“用谓词定义一个关系，再验证这个关系满足偏序的三条公理”。2021F Q6 就是这种形态：谓词 $P(x,y)$ 由“绝对值更小，或绝对值相等且 $x\le y$”定义，三小问分别对应自反性、反对称性、传递性。

这道题的实际要求有三层。第一层是**会代值**：证明 $P(x,x)$ 为真，只需把 $y$ 换成 $x$，按 $\lor$、$\land$ 的真值算一遍。第二层是**会拆双向**：证明“$x=y$ 当且仅当 $P(x,y)\land P(y,x)$”，要分别证充分与必要。第三层是**会分情况**：证明传递性时，要区分“至少一个绝对值严格小”和“两个绝对值都相等”两种情形。

它在知识体系里的位置：第 01 章的命题逻辑提供真值运算，本章把“命题”换成“带变元的谓词”，于是出现 $\forall x$、$\exists x$ 的读法；同时，偏序是第 15 章“良序”“等势”的语言基础——第 15 章要在 $\mathbb{Q}$ 上造一个良序，靠的正是本章的三条性质加一条“每个非空子集有最小元”。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Show that $P(x,x)$ is true | 代值 + 真值运算 | 6 |
| Show that $x=y$ iff $P(x,y)\land P(y,x)$ | 双向证明，两个方向各一段 | 6 |
| Show that $P(x,y)\land P(y,z)$ implies $P(x,z)$ | 分情况，用绝对值的三角不等式方向 | 6 |
| Show that a given relation is a partial order | 三性质逐条验证 | 12–18 |
| Show that a relation is not a partial order | 举一个反例即可 | 6–8 |

**与其它章节的接口**：第 01 章《命题逻辑与真值表》提供 $\lor,\land,\to$ 的真值表；第 15 章《基数与可数性》题型 15.3 把本章的 $P$ 搬到 $\mathbb{Q}$ 上，用双射 $f:\mathbb{Q}\to\mathbb{Z}$ 定义新谓词 $R(x,y)=P(f(x),f(y))$，从而让 $\mathbb{Q}$ 成为良序集。本章只需把“$P$ 在 $\mathbb{Z}$ 上是偏序”证清楚。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 二元关系（binary relation） | $R\subseteq A\times A$；写 $R(x,y)$ 或 $xRy$ | 题干给一个谓词，就是给一个关系 |
| 2 | 自反性（reflexivity） | 对一切 $x\in A$，$R(x,x)$ 为真 | “Show that $P(x,x)$ is true” |
| 3 | 反对称性（antisymmetry） | 若 $R(x,y)$ 且 $R(y,x)$，则 $x=y$ | “$x=y$ iff $R(x,y)\land R(y,x)$”的充分方向 |
| 4 | 传递性（transitivity） | 若 $R(x,y)$ 且 $R(y,z)$，则 $R(x,z)$ | 第三小问 |
| 5 | 偏序（partial order） | 同时满足自反、反对称、传递的关系 | 三小问合起来就是在证“$P$ 是偏序” |
| 6 | 全序（total order） | 偏序且任意两元素可比：$R(x,y)\lor R(y,x)$ | 本题的 $P$ 其实是全序，可用于检验 |
| 7 | 严格序（strict order） | 反自反 + 传递，如 $x<y$ | 与偏序区分：严格序不满足自反 |
| 8 | 良序（well-order） | 全序且每个非空子集有最小元 | 第 15 章题型 15.3 的核心 |
| 9 | 良序原理（well-ordering principle） | $\mathbb{Z}_{\ge0}$ 的每个非空子集有最小元 | 题型 03.2 |
| 10 | 字典序（lexicographic order） | 先比第一关键字，相等再比第二关键字 | 本题的 $P$ 就是“先比绝对值，再比大小”的字典序 |
| 11 | 反例法 | 要证“不是偏序”，只需给一组违反公理的具体元素 | 判断题的唯一解法 |

最容易混的是三处。

第一处：**反对称 ≠ 非对称**。反对称说的是“互相可达则相等”，允许 $R(x,x)$；非对称（asymmetric）说的是“$R(x,y)$ 则非 $R(y,x)$”，连自反都不允许。本题证的是反对称。

第二处：**偏序 ≠ 全序**。偏序允许两个元素互不可比（例如 $(\{1,2\},\subseteq)$ 中的 $\{1\}$ 与 $\{2\}$）；全序要求任意两个都能比。本题的 $P$ 恰好是全序，因为绝对值总能比大小。

第三处：**$\lor$ 是 inclusive or**。$P(x,x)$ 里“$|x|<|x|$”为假，但“$|x|=|x|$ 且 $x\le x$”为真，整个析取为真。不要因为第一项为假就判整个命题为假。

> **本章口诀**：自反代 $x$，反对称拆两边，传递分“严格小”和“全相等”。

## 一条通式与一张归纳表

**通式（验证偏序三性质）**：

1. **抄定义**：把 $R$ 的定义原样写下，后面每步都回到这个定义。
2. **自反**：令 $y=x$，逐项算真值；只要有一项恒真，析取即真。
3. **反对称**：先假设 $R(x,y)\land R(y,x)$，从两个合取项各推一个不等式，夹逼出 $|x|=|y|$，再代回得 $x=y$；反向（$x=y\Rightarrow$ 合取）直接代值。
4. **传递**：假设 $R(x,y)\land R(y,z)$，先得 $|x|\le|y|\le|z|$；分两种情形——若有一步严格，则 $|x|<|z|$；若两步都相等，则 $x\le y\le z$ 且 $|x|=|z|$。
5. **收尾**：写“三性质成立，故 $R$ 是偏序”；若题目还问全序，补一句“任意两元素可比”。
6. **判非偏序**：直接从三性质里挑一条，给具体元素算给它看，不要泛泛说“不满足”。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| Show that $P(x,x)$ is true | 03.1 | 代 $y=x$ 算真值 | 题型 03.1 |
| Show that $x=y$ iff $P(x,y)\land P(y,x)$ | 03.1 | 两个方向各写一段 | 题型 03.1 |
| Show that $P(x,y)\land P(y,z)$ implies $P(x,z)$ | 03.1 | 分“严格小/全相等”两种情形 | 题型 03.1 |
| Is the relation $\preceq$ a partial order? | 03.1 | 三性质逐条查，缺一条给反例 | 题型 03.1 |
| Show that every nonempty subset has a least element | 03.2 | 良序原理 + 最小绝对值 + 打破平局 | 题型 03.2 |

---

## 题型 03.1 证明绝对值谓词是偏序

### 识别特征

- 题干先给一个显式谓词，形如 “let predicate $P(x,y)=(\cdots)\lor(\cdots)$”，再分三小问分别问自反、反对称、传递。
- 三小问各 6 分，句式固定为 “Show that …”，答案各两三行。
- 谓词里同时出现绝对值、相等、大小比较，说明考的是“字典序式”的偏序。

### 原题

> **来源**：2021F Q6(a)(b)(c)（各 6 分，共 18 分）· PDF p5

> 6. (22 points) For $x,y\in\mathbb{Z}$, let predicate $P(x,y)=(|x|<|y|)$ or $(|x|=|y|$ and $x\le y)$.
>
> (a) (6 points) Show that for $x\in\mathbb{Z}$, $P(x,x)$ is true.
>
> (b) (6 points) Show that for $x,y\in\mathbb{Z}$, $x=y$ if and only if $P(x,y)\land P(y,x)$.
>
> (c) (6 points) Show that for $x,y,z\in\mathbb{Z}$, $P(x,y)\land P(y,z)$ implies $P(x,z)$.

### 官方答案

**Part (a)** $P(x,x)=\text{false}\lor(\text{true}\land\text{true})=\text{true}$.

**Part (b)** If $x=y$ then $P(x,y)\land P(y,x)=\text{true}\land\text{true}=\text{true}$. If $P(x,y)\land P(y,x)$ is true, then $|x|\le|y|$ by $P(x,y)$ and $|y|\le|x|$ by $P(y,x)$. Then $|x|=|y|$. With this equality, $P(x,y)$ and $P(y,x)$ indicate $x\le y$ and $y\le x$ respectively. Subsequently, $x=y$. Thus, $x=y$ if and only if $P(x,y)\land P(y,x)$.

**Part (c)** $P(x,y)$ and $P(y,z)$ indicate that $|x|\le|y|$ and $|y|\le|z|$ respectively. If $|x|<|y|$ or $|y|<|z|$ then $|x|<|z|$, which implies $P(x,z)$. If none of $|x|<|y|$ and $|y|<|z|$ hold, then by $P(x,y)\land P(y,z)$ we have $|x|=|y|$ and $x\le y$ and $|y|=|z|$ and $y\le z$, which indicate that $|x|=|z|$ and $x\le z$. $P(x,z)$ follows.

### 解题步骤

**第 (a) 问，三行收工**：

1. 把 $P$ 的定义抄一遍，令第二个变元等于第一个：$P(x,x)=(|x|<|x|)\lor(|x|=|x|\land x\le x)$。
2. 算第一项：$|x|<|x|$ 恒假。
3. 算第二项：$|x|=|x|$ 恒真，$x\le x$ 恒真，合取为真。
4. 算析取：假 $\lor$ 真 $=$ 真。
5. 写结论：“Hence $P(x,x)$ is true for all $x\in\mathbb{Z}$.”

**第 (b) 问，两个方向**：

1. **充分方向（$\Rightarrow$）**：设 $x=y$。把 $x,y$ 同时换成 $x$，由 (a) 得 $P(x,x)$ 为真，故 $P(x,y)$ 与 $P(y,x)$ 都为真，合取为真。
2. **必要方向（$\Leftarrow$）**：设 $P(x,y)\land P(y,x)$ 为真。
3. 从 $P(x,y)$ 为真推出 $|x|\le|y|$：因为若 $|x|<|y|$ 则显然；若 $|x|=|y|$ 则也成立。
4. 从 $P(y,x)$ 为真推出 $|y|\le|x|$。
5. 两边夹逼得 $|x|=|y|$。
6. 在 $|x|=|y|$ 下重读 $P(x,y)$：第一项 $|x|<|y|$ 为假，故必须是第二项为真，即 $x\le y$；同理 $P(y,x)$ 给出 $y\le x$。
7. 由 $x\le y$ 与 $y\le x$ 得 $x=y$。
8. 写结论：“Therefore $x=y$ if and only if $P(x,y)\land P(y,x)$.”

**第 (c) 问，先取不等式，再分情形**：

1. 设 $P(x,y)$ 与 $P(y,z)$ 都真。
2. 各推一个不等式：$|x|\le|y|$，$|y|\le|z|$，于是 $|x|\le|z|$。
3. **情形一**：若 $|x|<|y|$ 或 $|y|<|z|$，则 $|x|<|z|$，于是 $P(x,z)$ 的第一项为真，命题成立。
4. **情形二**：若两个严格不等式都不成立，则 $|x|=|y|$ 且 $|y|=|z|$。
5. 此时 $P(x,y)$ 只能靠第二项成立，给出 $x\le y$；$P(y,z)$ 给出 $y\le z$。
6. 于是 $|x|=|z|$ 且 $x\le z$，$P(x,z)$ 的第二项为真，命题成立。
7. 两种情形覆盖全部可能，写结论：“Hence $P(x,y)\land P(y,z)$ implies $P(x,z)$.”

**第 (d) 问（归第 15 章，此处只点名）**：把 $\mathbb{Z}$ 换成 $\mathbb{Q}$ 后，$P$ 不再良序；需要构造双射 $f:\mathbb{Q}\to\mathbb{Z}$，令 $R(x,y)=P(f(x),f(y))$。证明见第 15 章 题型 15.3。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $P(x,x)=\text{false}\lor(\text{true}\land\text{true})$ | 自反性：把 $y$ 代成 $x$，按真值算 | 不能凭“$|x|<|x|$ 是假”就判 $P$ 假，还有第二项 |
| “If $x=y$ then …” | 充分方向直接代值 | 不需要不等式 |
| “$|x|\le|y|$ by $P(x,y)$” | 从析取为真反推：第一项真或第二项真，两种都给出 $\le$ | 不能只取第一项，否则漏掉相等情形 |
| “Then $|x|=|y|$” | 两边夹逼 | 这是反对称性的标准套路 |
| “With this equality … $x\le y$” | 在 $|x|=|y|$ 下，$P$ 只能由第二项成立 | 若不代回，无法从 $P$ 抽出 $x\le y$ |
| “If $|x|<|y|$ or $|y|<|z|$ then $|x|<|z|$” | 传递性的严格情形 | 不能直接说“绝对值传递”，要写出链条 |
| “If none … hold” | 剩下的唯一情形是两步都取等号 | 分情形必须穷尽，否则证明有洞 |
| “$x\le y$ and $y\le z$ … $x\le z$” | $\le$ 在 $\mathbb{Z}$ 上传递 | 这是最后一步，不能省 |

> **验证**：`_final_work/verify/ch03-order.py` 对 $x,y,z\in[-30,30]$ 穷举，逐条检查自反性、反对称性（$P(x,y)\land P(y,x)\Rightarrow x=y$）、传递性，并额外检查全序性（任意 $x,y$ 至少一个方向成立）。输出 `[ok] 2021F Q6(a)(b)(c): reflexive/antisymmetric/transitive/total on [-30,30]^3`。

### 易错点

1. **把 $P(x,x)$ 的第一项当结论**。看到 $|x|<|x|$ 为假就写“$P$ 为假”，忽略第二项。防法：析取要两项都算完再下结论。
2. **反对称只证一个方向**。“$x=y\Rightarrow P(x,y)\land P(y,x)$”与“$P\land P\Rightarrow x=y$”是两件事；题目写 “if and only if”，两个方向都要写。
3. **从 $P(x,y)$ 直接得 $x\le y$**。只有 $|x|=|y|$ 时才有 $x\le y$；若 $|x|<|y|$，$x$ 可能大于 $y$（例如 $x=3,y=-5$）。防法：先夹逼出 $|x|=|y|$，再代回。
4. **传递性漏掉“两步都相等”的情形**。只写“若 $|x|<|y|$ 或 $|y|<|z|$”就收尾，情形二没处理。防法：分情形时先问“还有没有别的可能”。
5. **把 $\mathbb{Z}$ 上的结论直接搬到 $\mathbb{Q}$**。本章只证 $\mathbb{Z}$；(d) 明确要求 $\mathbb{Q}$，需要双射，不能照抄。
6. **忘记写“故 $P$ 是偏序”**。三小问各自成立后，补一句总结能拿结构分。

### 变体

- **判断整除关系**：$a\preceq b\iff a\mid b$ 在 $\mathbb{Z}^+$ 上是偏序但不是全序（$2\nmid3$ 且 $3\nmid2$）。证三性质；举不可比反例。
- **判断子集关系**：$(\mathcal{P}(S),\subseteq)$ 是偏序，不是全序；反对称性用“互相包含则相等”。
- **字典序**：对字符串先比首字母、再比第二位，证它是全序；与本题“先比绝对值、再比大小”同构。
- **严格序**：$x\prec y\iff|x|<|y|\lor(|x|=|y|\land x<y)$，证反自反与传递；注意它不满足自反，不能叫偏序。
- **非偏序反例**：$x\preceq y\iff x\le y+1$ 在 $\mathbb{Z}$ 上不传递（$0\preceq1$、$1\preceq2$，但 $0\not\preceq2$），一例即可推翻。
- **全序判定**：证明本题的 $P$ 是全序：任给 $x,y$，比较 $|x|,|y|$，相等再比 $x,y$，总有至少一个方向成立。

---

## 题型 03.2 良序原理与最小元

### 识别特征

- 题干出现 “well-ordering principle”“least element”“smallest absolute value” 等词。
- 要求证明“某集合的每个非空子集都有最小元”，或用一个良序集去定义另一个集合上的序。
- 常与双射、等势一起出现（本题的 (d) 后半就是第 15 章的内容）。

### 原题

> **来源**：2021F Q6(d)（4 分）· PDF p5–p6（完整解答见第 15 章 题型 15.3）

> (d) (4 points) Show that there exists a predicate $R(x,y)$ for $x,y\in\mathbb{Q}$ such that the following properties hold simultaneously:
>
> - For $x\in\mathbb{Q}$, $R(x,x)$ is true;
> - For $x,y\in\mathbb{Q}$, $x=y$ if and only if $R(x,y)\land R(y,x)$;
> - For $x,y,z\in\mathbb{Q}$, $R(x,y)\land R(y,z)$ implies $R(x,z)$;
> - For an arbitrary nonempty subset $B\subseteq\mathbb{Q}$ of rational numbers, there exists a unique element $x^*\in B$ such that for every $y\in B$ the predicate $R(x^*,y)$ is true.

### 官方答案

> We first show that for an arbitrary nonempty subset $B\subseteq\mathbb{Z}$ of integers, there exists a unique element $x^*\in B$ such that for every $y\in B$ the predicate $P(x^*,y)$ is true. We choose $x^*$ as an element with the smallest absolute value, whose existence is guaranteed by the well-ordering principle. If there is a tie, it will tie for at most 2 numbers $(x^*,-x^*)$, and we choose the negative one to ensure that $P(x^*,−x^*)$ is true. We verify that $P(x^*,y)$ is true for this $x^*$ and $y\in B$. The uniqueness of $x^*$ is guaranteed by (b).
>
> As all 4 properties hold for $P$ for domain $\mathbb{Z}$, it amounts to showing the existence of a bijection $f:\mathbb{Q}\to\mathbb{Z}$, with which $R(x,y)=P(f(x),f(y))$ will be the desired predicate for $x,y\in\mathbb{Q}$. Such a bijection can be explicitly constructed. Define $f(0)=0$, $f(1)=1$, $f(x)=-f(-x)$ when $x<0$. When $x>0$ and $x\ne1$, we write $x$ uniquely into $p_1^{n_1}\cdots p_k^{n_k}$ for primes $p_1,\dots,p_k$. Then let $f(x)=p_1^{m_1}\cdots p_k^{m_k}$, where $m_i=2n_i$ when $n_i\ge0$ and $m_i=-2n_i-1$ when $n_i<0$. We verify that when $x\ne y$, $f(x)\ne f(y)$ and for every $z\in\mathbb{Z}$ by factorizing $z$ one could obtain $f^{-1}(z)$. Thus, $f$ is a bijection, as desired.

### 解题步骤

**本节只展开“$\mathbb{Z}$ 上每个非空子集有最小元”这一半**，双射构造留给第 15 章。

1. **写出良序原理**：$\mathbb{Z}_{\ge0}$ 的每个非空子集都有最小元。
2. **搬到 $\mathbb{Z}$**：对非空 $B\subseteq\mathbb{Z}$，集合 $\{|y|:y\in B\}\subseteq\mathbb{Z}_{\ge0}$ 非空，故有最小元 $m$。
3. **取候选**：在 $B$ 中取绝对值等于 $m$ 的元素。这样的元素至多两个：$m$ 与 $-m$。
4. **打破平局**：若两个都在 $B$ 中，取负的那个 $x^*=-m$。因为此时 $|x^*|=|-m|=m$ 且 $x^*=-m\le m$，所以 $P(x^*,m)$ 为真。
5. **验证最小性**：任取 $y\in B$。由 $m$ 的最小性，$|x^*|=m\le|y|$。
   - 若 $m<|y|$，则 $P(x^*,y)$ 的第一项为真；
   - 若 $m=|y|$，则 $y=\pm m$，由第 4 步的取法，$x^*$ 是两者中较小的，故 $x^*\le y$，$P(x^*,y)$ 的第二项为真。
6. **验证唯一性**：若 $x_1^*,x_2^*$ 都满足“对一切 $y\in B$ 有 $P(x_i^*,y)$”，则特别地 $P(x_1^*,x_2^*)$ 与 $P(x_2^*,x_1^*)$ 都真，由题型 03.1(b) 得 $x_1^*=x_2^*$。
7. **写结论**：“Thus every nonempty subset of $\mathbb{Z}$ has a least element under $P$.”

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “smallest absolute value” | 先把 $\mathbb{Z}$ 的序化归到 $\mathbb{Z}_{\ge0}$ | 直接用通常的 $\le$ 不行，$B=\{-5,3\}$ 的最小元应是 $-5$，不是 $3$ |
| “guaranteed by the well-ordering principle” | $\mathbb{Z}_{\ge0}$ 的每个非空子集有最小元 | 这是良序原理的唯一用法，不能对 $\mathbb{Z}$ 直接引用 |
| “tie for at most 2 numbers $(x^*,-x^*)$” | 绝对值相等的整数只有互为相反数的两个 | 多于两个平局说明绝对值相同但数不同，不可能 |
| “choose the negative one” | 在 $|x|=|y|$ 时用 $x\le y$ 打破平局 | 若不打破平局，$\{3,-3\}$ 会有两个“最小元” |
| “uniqueness … guaranteed by (b)” | 反对称性直接给出唯一 | 不需要再算一遍 |
| “bijection $f:\mathbb{Q}\to\mathbb{Z}$” | 把 $\mathbb{Z}$ 的良序“搬”到 $\mathbb{Q}$ | 不能在 $\mathbb{Q}$ 上直接找最小绝对值：$\mathbb{Q}$ 在通常序下不良序 |

> **验证**：`_final_work/verify/ch03-order.py` 对 $[-20,20]$ 内所有非空子集（抽样 5000 个）计算 $P$ 下的最小元，检查存在且唯一；并验证 $\mathbb{Q}$ 的通常序不良序（给出 $(0,1)\cap\mathbb{Q}$ 无最小元的论证，代码用有理数枚举演示前 20 个候选仍可更小）。

### 易错点

1. **对 $\mathbb{Z}$ 直接引用良序原理**。良序原理的标准形式只覆盖 $\mathbb{Z}_{\ge0}$；对 $\mathbb{Z}$ 必须先取绝对值，化归到非负整数。
2. **忘记打破平局**。$\{3,-3\}$ 在 $P$ 下有两个候选，不取负的那个就没有唯一最小元。
3. **用通常的 $\le$ 代替 $P$**。$B=\{-5,3\}$ 在通常序下最小元是 $-5$，在 $P$ 下也是 $-5$；但 $B=\{-1,2\}$ 在通常序下是 $-1$，在 $P$ 下是 $-1$；真正暴露差别的是 $B=\{1,-2\}$：$P$ 下最小元是 $1$（$|1|<|-2|$），通常序下是 $-2$。必须按 $P$ 算。
4. **把“最小元存在”与“下确界存在”混淆**。良序要求最小元属于集合本身；$\mathbb{Q}$ 的 $(0,1)$ 有下确界 $0$，但 $0\notin(0,1)$，所以不良序。
5. **唯一性只证一半**。要证“若两个都最小则相等”，用反对称性；不能只说“显然唯一”。

### 变体

- **证明 $\mathbb{Z}$ 在通常序下不良序**：$\mathbb{Z}$ 本身没有最小元；但每个有下界的非空子集有最小元。
- **证明 $\mathbb{Q}$ 在通常序下不良序**：$(0,1)\cap\mathbb{Q}$ 非空但无最小元——任取 $q>0$，$q/2$ 更小且仍在集合内。
- **证明 $\mathbb{R}_{\ge0}$ 在通常序下良序吗**：不；$(0,1)$ 无最小元。这与 $\mathbb{Z}_{\ge0}$ 形成对照。
- **字典序良序**：$\mathbb{Z}_{\ge0}\times\mathbb{Z}_{\ge0}$ 按“先比第一坐标、再比第二坐标”是良序；证明取第一坐标最小的一列，再取第二坐标最小。
- **搬运良序**：若 $f:A\to B$ 是双射且 $B$ 良序，则 $A$ 上由 $a\preceq a'\iff f(a)\le f(a')$ 定义的序也良序；这正是第 15 章题型 15.3 的模板。
- **反例**：$x\preceq y\iff x\le y+1$ 不是偏序（不传递），因此谈不上良序；一例 $0\preceq1,1\preceq2,0\not\preceq2$。
