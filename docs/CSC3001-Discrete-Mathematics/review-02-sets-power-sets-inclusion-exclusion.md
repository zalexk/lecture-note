---
title: 02 集合、幂集与容斥（精华笔记 · Sets, Power Sets and Inclusion–Exclusion）
---

# Ch02 复习笔记 · Sets, Power Sets and Inclusion–Exclusion

> **来源**：LN2.1 *Sets*（32 页，PDF p.3–25 为核心；p.27–31 讲罗素悖论与停机问题，p.32 为小结）· LN11 *Combinatorial Proofs and its Principles*（50 页，容斥在 PDF p.16–33；p.3–14 属第 08 章）· Tut2 *Set Theory & First-Order Logic*（21 页，集合部分 p.3–12）· Tut10 *Principles of Combinatorial Proofs*（22 页，容斥回顾 p.11–13）· [题型大全 02](/CSC3001-Discrete-Mathematics/final-02-sets-power-sets-inclusion-exclusion)（2024F Q1 16 分、2022F Q2 20 分，共 2 题 36 分，考频 ★★★☆☆）。
> **删去**：LN2.1 p.27–31 的罗素悖论、理发师与停机问题长推导（只留 1 条结论）；Tut2 p.13–21 的一阶逻辑（属 Ch03）；与幂集、容斥无关的集合论扩张。**保留**：集合与子集判定、幂集两种列法与 $2^{\lvert S\rvert}$ 证明、集合运算与划分、三类恒等式证法、笛卡尔积、容斥到 n 集合的系数规律、补集计数（含限位解、错排、$\varphi(n)$）。
> `※` = 课件未明说、但由课件内容直接推出的结论。页码均为 PDF 页：`LN2.1 p.3` 指抽取文本的 PAGE 3，`Tut2 p.4`、`Tut10 p.12`、`LN11 p.19` 同理；`题型大全 02.1` 指题型编号。

**一句话主线**：集合先分清元素与子集；子集数靠每个元素“取/不取”得 $2^{\lvert S\rvert}$，并集数靠容斥“先加后减”，遇到“至少一个”先翻补集。

## 0. 目录

| 模块 | 一句话内容 | 对应来源 |
|---|---|---|
| M1　集合、子集与幂集（Sets, Subsets and Power Sets） | 无序互异、$\in$ 与 $\subseteq$、$\mathrm{pow}(S)$ 与 $2^{\lvert S\rvert}$ 的证明 | LN2.1 p.3–6；Tut2 p.3–4 |
| M2　集合运算与划分（Set Operations and Partitions） | 并交差补、索引族、划分、运算的基数 | LN2.1 p.8–13；Tut2 p.5–6 |
| M3　恒等式、Venn 图与三种证法（Set Identities, Venn Diagrams and Proof Methods） | 七组恒等式；Venn 反例、代数化简、双向包含 | LN2.1 p.19–25；Tut2 p.8–11 |
| M4　笛卡尔积与有序对（Cartesian Products and Ordered Pairs） | 有序对、$A\times B$、基数乘积与按定义证明 | LN2.1 p.15–17、24；Tut2 p.7、10 |
| M5　容斥原理：从两集合到 n 集合（Inclusion–Exclusion: Two Sets to n Sets） | 两集合、三集合、n 集合的交替符号与元素计次证明 | LN11 p.16–24；Tut10 p.11 |
| M6　补集计数与容斥应用（Complement Counting and Applications） | 至少一个 ↔ 一个都不；限位解、错排、$\varphi(n)$ | LN11 p.25–33；Tut10 p.12–13 |
| 真题落点 | 2024F Q1 幂集 16 分；2022F Q2 三集合容斥 20 分 | 题型大全 02（02.1–02.2） |

---

## M1　集合、子集与幂集（Sets, Subsets and Power Sets）

### 1.1　集合与成员（Set and Membership）

- **集合（set）** 是无序（unordered）且元素互异（distinct）的对象的汇集，所以 $\{2,3,5,7\}=\{3,5,7,2\}$，而 $\{2,3,5,3,7\}$ 因 $3$ 重复不是集合（LN2.1 p.3；Tut2 p.3）。
- 集合中的对象叫**元素（element）**或**成员（member）**，$x\in A$ 读作“$x$ 属于 $A$”，$x\notin A$ 读作“$x$ 不属于 $A$”（LN2.1 p.6）。
- 元素本身也可以是集合：$\{\,\{a\},a\}$ 是集合（两个元素 $\{a\}$ 与 $a$ 互异），而 $\mathrm{pow}(\{a,b\})=\{\varnothing,\{a\},\{b\},\{a,b\}\}$ 是幂集（LN2.1 p.3）。
- 常用数集：$\mathbb{Z}$ 全体整数、$\mathbb{Z}^+$ 正整数、$\mathbb{Z}^-$ 负整数、$\mathbb{N}$ 非负整数、$\mathbb{R}$ 实数、$\mathbb{Q}$ 有理数、$\mathbb{C}$ 复数（LN2.1 p.4）。
- 元素不便逐一列举时用**集合构造式（set-builder notation）** $\{x\in A\mid P(x)\}$，读作“$A$ 中使性质 $P(x)$ 成立的 $x$ 全体”，如 $S=\{x\in\mathbb{R}\mid -2<x<5\}$（LN2.1 p.5）。
- **基数（cardinality，大小）** $|S|$ 是 $S$ 中元素的个数，如 $A=\{a,b,c,d\}$ 时 $|A|=4$（LN2.1 p.5；Tut2 p.3）。
- 罗素悖论 $W=\{S\mid S\notin S\}$ 使 $W\in W$ 与 $W\notin W$ 都矛盾，说明不能把任意描述都当成集合，停机问题沿用同一自指结构（LN2.1 p.27–31）。

> **Quiz check**：$\{2,3,5,3,7\}$ 为什么不是集合？正确的集合写法是什么？
> 答：因为 $3$ 重复出现，违反元素互异；去掉重复后写成 $\{2,3,5,7\}$（LN2.1 p.3；Tut2 p.3）。

### 1.2　子集、相等与真子集（Subsets, Equality and Proper Subsets）

- **子集（subset）** $A\subseteq B$：对任意 $x$，若 $x\in A$ 则 $x\in B$，即 $A$ 的每个元素都在 $B$ 中（LN2.1 p.6；Tut2 p.4）。
- **集合相等（equality）** $A=B$：当且仅当 $A\subseteq B$ 且 $B\subseteq A$，这是“双向包含”证相等的依据（LN2.1 p.6）。
- **真子集（proper subset）** $A\subset B$：当且仅当 $A\subseteq B$ 且 $A\neq B$，即 $B$ 至少有一个 $A$ 没有的元素（LN2.1 p.6；Tut2 p.4）。
- 元素与子集是两层关系：$3\in\{3,5,7\}$，但 $3$ 不是子集，$\{3\}\subseteq\{3,5,7\}$ 才是（※由 LN2.1 p.4、p.6 的定义对照推出；Tut2 p.3–4）。
- **空集（empty set）** $\varnothing$ 没有元素且 $\varnothing\subseteq A$ 对任意 $A$ 成立，但 $\varnothing\neq\{\varnothing\}$（后者有一个元素 $\varnothing$）（※由子集定义“对任意 $x\in\varnothing$”条件空真推出；Tut2 p.4）。
- 由定义直接得到的等价链：$A\subseteq B\iff A\cap B=A\iff A\cup B=B$（※用 LN2.1 p.8 的并交定义逐元素验证）。

> **Quiz check**：判断 $3\in\{3,5,7\}$、$3\subseteq\{3,5,7\}$、$\{3\}\subseteq\{3,5,7\}$ 的真假。
> 答：真、假（写法不合法，$3$ 是元素）、真；元素与集合之间写 $\in$，集合与集合之间写 $\subseteq$（LN2.1 p.6；Tut2 p.4）。

### 1.3　幂集与基数 $|\mathrm{pow}(S)|=2^{|S|}$（Power Set and Its Cardinality）

- **幂集（power set）** $\mathrm{pow}(S)=\{T\mid T\subseteq S\}$ 是 $S$ 的所有子集构成的集合，如 $\mathrm{pow}(\{a,b\})=\{\varnothing,\{a\},\{b\},\{a,b\}\}$ 有 $4$ 个元素（LN2.1 p.3；Tut2 p.4）。
- Tut2 用 $P(A)$ 记同一对象并给出 $|P(A)|=2^{|A|}$，如 $A=\{x,y\}$ 时 $|P(A)|=2^2=4$；答题沿用题干的 $\mathrm{pow}(S)$ 记号（Tut2 p.4；题型大全 02.1）。
- 枚举 $n=3$ 的幂集时按子集大小分组，$0,1,2,3$ 元子集分别有 $1,3,3,1$ 个，满足 $\binom30+\binom31+\binom32+\binom33=2^3=8$（※由 Tut2 p.4 的 $n=2$ 枚举按大小分类推广；题型大全 02.1）。
- $|\mathrm{pow}(S)|=2^{\lvert S\rvert}$ 的构造证明：设 $S=\{s_1,\dots,s_n\}$，每个 $s_i$ 对子集 $T$ 只有“取”（$s_i\in T$）或“不取”（$s_i\notin T$）两种独立决定（LN2.1 p.3 的 $\mathrm{pow}$ 枚举给出 $n=2$ 情形；Tut2 p.4）。
- 把每个子集写成 $n$ 位 $0/1$ 特征向量，每条串按“1 的位置”唯一确定一个子集，反之亦然，故子集数等于独立二元决策数 $2^n$（※由乘法原理与一一对应推出；题型大全 02.1）。
- 边界：$n=0$ 时 $S=\varnothing$，唯一子集是 $\varnothing$，故 $|\mathrm{pow}(\varnothing)|=2^0=1$，公式仍成立（※由 Tut2 p.4 的 $2^n$ 取 $n=0$ 推出）。
- 高频变体（题型大全 02.1）：至少两个元素的子集有 $2^n-1-n$ 个；含指定元素的有 $2^{n-1}$ 个；含 $a$ 不含 $b$ 的有 $2^{n-2}$ 个；$|\mathrm{pow}(\mathrm{pow}(S))|=2^{2^n}$（题型大全 02.1）。
- 具体枚举（题型大全 02.1）：$\mathrm{pow}(\{3,5,7\})$ 的 $8$ 个元素是 $\varnothing,\{3\},\{5\},\{7\},\{3,5\},\{3,7\},\{5,7\},\{3,5,7\}$，外层必须再套一对花括号（题型大全 02.1）。
- 证明不能只举 $S=\{3,5,7\}$ 的 $8=2^3$ 一个例子，必须设 $|S|=n$，说明每个元素两种选择、共 $2^n$ 种组合（题型大全 02.1）。

> **Quiz check**：$S=\{a,b\}$，求 $\mathrm{pow}(S)$ 与 $|\mathrm{pow}(\mathrm{pow}(S))|$。
> 答：$\mathrm{pow}(S)=\{\varnothing,\{a\},\{b\},\{a,b\}\}$，$|\mathrm{pow}(S)|=2^2=4$，故 $|\mathrm{pow}(\mathrm{pow}(S))|=2^4=16$（Tut2 p.4；题型大全 02.1）。

---

## M2　集合运算与划分（Set Operations and Partitions）

### 2.1　并、交、差、补与不相交（Union, Intersection, Difference, Complement, Disjoint）

- **全集（universal set）** $U$ 是当前讨论限定的背景集合（如 $U=\mathbb{R},\mathbb{Z}$ 或 $U=\{x\in\mathbb{Z}\mid 1\le x\le100\}$），并、交、补都在 $U$ 内取（LN2.1 p.8、p.12）。
- **并集（union）** $A\cup B=\{x\in U\mid x\in A\ \text{or}\ x\in B\}$，`or` 是可兼或：$x$ 属于至少一个集合（LN2.1 p.8；Tut2 p.5）。
- **交集（intersection）** $A\cap B=\{x\in U\mid x\in A\ \text{and}\ x\in B\}$，即同时属于两个集合（LN2.1 p.8；Tut2 p.5）。
- **补集（complement）** $\overline{A}=A^c=\{x\in U\mid x\notin A\}$，即 $U$ 中但不在 $A$ 中的元素；如 $U=\mathbb{Z}$、$A$ 为奇数集时 $A^c$ 为偶数集（LN2.1 p.9；Tut2 p.5）。
- **差集（difference）** $A-B=\{x\in U\mid x\in A\ \text{and}\ x\notin B\}$，即属于 $A$ 但不属于 $B$ 的元素（LN2.1 p.9；Tut2 p.5）。
- **不相交（disjoint）**：$A\cap B=\varnothing$，如整数中的奇数集与偶数集（LN2.1 p.8、p.13）。
- 小例：$A=\{1,3,6,8,10\}$、$B=\{2,4,6,7,10\}$ 时 $A\cap B=\{6,10\}$、$A\cup B=\{1,2,3,4,6,7,8,10\}$、$A-B=\{1,3,8\}$（LN2.1 p.12）。

> **Quiz check**：$A=\{1,3,6,8,10\}$、$B=\{2,4,6,7,10\}$，求 $A\cap B$、$A\cup B$、$A-B$。
> 答：$A\cap B=\{6,10\}$，$A\cup B=\{1,2,3,4,6,7,8,10\}$，$A-B=\{1,3,8\}$（LN2.1 p.12）。

### 2.2　索引族的并与交（Indexed Unions and Intersections）

- 对一列集合 $A_0,A_1,\dots$，**索引族的并** $\bigcup_{i=0}^{n}A_i=\{x\in U\mid x\in A_i\ \text{for at least one}\ i\}$，**索引族的交** $\bigcap_{i=0}^{n}A_i=\{x\in U\mid x\in A_i\ \text{for all}\ i\}$（LN2.1 p.10）。
- 无限并/交把上界换成 $\infty$，区别只在量词：并是“存在某个 $i$”，交是“对所有 $i$”（LN2.1 p.10）。
- 嵌套区间练习：$A_i=(-\frac1i,\frac1i)$，$A_1\supset A_2\supset A_3$，故 $A_1\cup A_2\cup A_3=A_1$、$A_1\cap A_2\cap A_3=A_3$（※由嵌套关系推出；LN2.1 p.11）。
- 无限情形：$\bigcup_{i=1}^{\infty}A_i=A_1=(-1,1)$，$\bigcap_{i=1}^{\infty}A_i=\{0\}$，因为只有 $0$ 落在每个 $(-\frac1i,\frac1i)$ 中（※由 $-\frac1i<0<\frac1i$ 对一切 $i$ 成立推出；LN2.1 p.11）。

> **Quiz check**：$A_i=(-\frac1i,\frac1i)$，求 $\bigcup_{i=1}^{\infty}A_i$ 与 $\bigcap_{i=1}^{\infty}A_i$。
> 答：$\bigcup_{i=1}^{\infty}A_i=(-1,1)$，$\bigcap_{i=1}^{\infty}A_i=\{0\}$；并取最宽、交只剩 $0$（※由嵌套关系推出；LN2.1 p.11）。

### 2.3　划分（Partitions）

- **划分（partition）**：非空集合族 $\{A_1,\dots,A_n\}$ 是 $A$ 的划分，当且仅当 $A=A_1\cup\cdots\cup A_n$ 且 $A_1,\dots,A_n$ 两两不相交（mutually / pairwise disjoint，即 $i\ne j\Rightarrow A_i\cap A_j=\varnothing$）（LN2.1 p.13；Tut2 p.6）。
- 检验划分三件事：每块非空、每两块交为空、并恰好等于 $A$（LN2.1 p.13；Tut2 p.6）。
- 模 3 余数划分：$\mathbb{Z}$ 分成 $A_1=\{x\in\mathbb{Z}\mid x=3k+1\}$、$A_2=\{x\in\mathbb{Z}\mid x=3k+2\}$、$A_3=\{x\in\mathbb{Z}\mid x=3k\}$，三块两两不交且并为 $\mathbb{Z}$（LN2.1 p.13）。
- 有限划分例：$A=\{1,2,3,4,5,6\}$ 由 $\{1,4\},\{2,3,5\},\{6\}$ 划分（Tut2 p.6）。
- 只验一个条件会出错：缺一块会漏元素，有一对相交会把元素数两次，所以“并是 $A$”与“两两不交”必须同时成立（※由 LN2.1 p.13 两个条件各自的作用推出）。

### 2.4　运算的基数与补集计数（Cardinalities and Complement Counting）

- 两集合容斥的先行版：$|A\cup B|=|A|+|B|-|A\cap B|$，因为 $|A|+|B|$ 把交集元素算两次，需减一次（LN2.1 p.8；LN11 p.17）。
- 差集基数：$|A-B|=|A|-|A\cap B|$，从 $A$ 里去掉属于 $B$ 的那部分（LN2.1 p.9）。
- 取补反序：$A\subseteq B\Rightarrow \overline{B}\subseteq\overline{A}$（LN2.1 p.9）。
- 补集计数：有限全集 $U$ 上 $|A^c|=|U|-|A|$，因为 $U=A\cup A^c$ 且 $A\cap A^c=\varnothing$（※由补集定义与 LN2.1 p.19 补律推出）。
- 若 $A\cap B=\varnothing$，则 $|A\cup B|=|A|+|B|$，这就是**加法原理（sum rule）**（LN11 p.16）。

> **Quiz check**：$|A|=10$、$|B|=7$、$|A\cap B|=3$，求 $|A\cup B|$ 与 $|A-B|$。
> 答：$|A\cup B|=10+7-3=14$，$|A-B|=10-3=7$（LN2.1 p.8–9；LN11 p.17）。

---

## M3　恒等式、Venn 图与三种证法（Set Identities, Venn Diagrams and Proof Methods）

### 3.1　七组集合恒等式（Set Identities）

- 设 $A,B,C$ 是全集 $U$ 的任意子集，下列七组恒等式对任意集合成立，可直接引用（LN2.1 p.19；Tut2 p.8）。

| 恒等式 | (a) | (b) |
|---|---|---|
| 交换律 Commutative | $A\cup B=B\cup A$ | $A\cap B=B\cap A$ |
| 结合律 Associative | $(A\cup B)\cup C=A\cup(B\cup C)$ | $(A\cap B)\cap C=A\cap(B\cap C)$ |
| 分配律 Distributive | $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$ | $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ |
| 同一律 Identity | $A\cup\varnothing=A$ | $A\cap U=A$ |
| 补律 Complement | $A\cup A^c=U$ | $A\cap A^c=\varnothing$ |
| 德摩根律 De Morgan | $\overline{A\cup B}=A^c\cap B^c$ | $\overline{A\cap B}=A^c\cup B^c$ |
| 差集律 Difference | $A-B=A\cap B^c$ | — |

- 上表依据 LN2.1 p.19 与 Tut2 p.8，差集律另见 LN2.1 p.9。
- De Morgan 口诀：“取补进括号，$\cup$ 与 $\cap$ 互换，两项各自取补”，Venn 图可直观检查 $\overline{A\cup B}=A^c\cap B^c$（LN2.1 p.19–20）。
- 与命题逻辑对照：$\cup$ 对应 $\lor$、$\cap$ 对应 $\land$、$U$ 对应 $T$、$\varnothing$ 对应 $F$，七组律与 Ch01 的命题等价律同构（※由 LN2.1 p.19 与命题联结词真值表对照推出）。
- 差集律 $A-B=A\cap B^c$ 把减法全部翻译成 $\cap$ 与补，代数证明的第一步常用它消去“$-$”（LN2.1 p.19、p.23；Tut2 p.9）。

> **Quiz check**：$\overline{A\cap B}$ 等于什么？$\overline{A\cup B\cup C}$ 呢？
> 答：$\overline{A\cap B}=A^c\cup B^c$，$\overline{A\cup B\cup C}=A^c\cap B^c\cap C^c$，后者用 De Morgan 律两步（LN2.1 p.19、p.25）。

### 3.2　Venn 图、反例与否证（Venn Diagrams, Counterexamples and Disproof）

- **韦恩图（Venn diagram）** 用矩形表示 $U$、圆表示集合、阴影表示运算结果，可用来猜结论与找反例区域，但不是严格证明（LN2.1 p.20–21；Tut2 p.11）。
- 否证一个“对所有集合成立”的等式只需一个**反例（counterexample）**：让左边与右边的集合不同即可（LN2.1 p.21–22；Tut2 p.11）。
- 教材反例：$(A-B)\cup(B-C)=A-C$ 并不恒成立，取 $A=\{1,2,4,5\}$、$B=\{2,3,5,6\}$、$C=\{4,5,6,7\}$ 时 LHS $=\{1,2,3,4\}$、RHS $=\{1,2\}$（LN2.1 p.21–22）。
- 七区域法：三集合 Venn 图有 $7$ 个非空区域，给每区放一个不同的数，就得到 LHS 与 RHS 的具体集合，逐区对比即可（LN2.1 p.22）。
- 更简反例（Tut2）：$A=\{1\}$、$B=\{2\}$、$C=\{3\}$ 时 LHS $=\{1,2\}$、RHS $=\{1\}$，同样推翻上式（Tut2 p.11）。
- 量词提醒：否定“恒等式”只需一个反例；证明“恒等式”要对任意集合成立，不能只验一个实例或只看一张 Venn 图（※由“对所有集合”的含义与 LN2.1 p.23–24 的证明法推出）。

> **Quiz check**：要 disprove $(A-B)\cup(B-C)=A-C$，最少要给出什么？
> 答：一个具体反例，如 $A=\{1\},B=\{2\},C=\{3\}$，左边 $\{1,2\}$ 而右边 $\{1\}$（Tut2 p.11；LN2.1 p.22）。

### 3.3　代数证明（Algebraic Proof）

- **代数证明（algebraic proof）**：从等式较繁的一边出发，每一步用一条集合恒等式改写并在旁边注明律名，直到化为另一边（LN2.1 p.23；Tut2 p.9）。
- 教材例：$\overline{(A\cup C)\cap(B\cup C)}=(\overline{A}\cup\overline{B})\cap\overline{C}$ 的三步如下（LN2.1 p.23）。

| 步骤 | 式子 | 依据 |
|---|---|---|
| 原式 | $\overline{(A\cup C)\cap(B\cup C)}$ | — |
| ① | $\overline{A\cup C}\cup\overline{B\cup C}$ | De Morgan 律 |
| ② | $(A^c\cap C^c)\cup(B^c\cap C^c)$ | De Morgan 律（两次） |
| ③ | $(A^c\cup B^c)\cap C^c$ | 分配律 |
| 收尾 | $(\overline{A}\cup\overline{B})\cap\overline{C}$ | 记 $A^c=\overline{A}$ |

- 第二个例（Tut2）：$A-(A\cap B)=A\cap(A\cap B)^c=A\cap(A^c\cup B^c)=(A\cap A^c)\cup(A\cap B^c)=\varnothing\cup(A\cap B^c)=A\cap B^c=A-B$，每步依次用差集律、De Morgan、分配律、补律、同一律、差集律（Tut2 p.9）。
- 操作要点：先把所有“$-$”用差集律改写成 $\cap$ 加补，再从外向内用 De Morgan 把补推进括号，最后用分配律收拢公因子（Tut2 p.9；LN2.1 p.23）。
- 写证明时每行只做一个动作并注明依据；省略律名会丢过程分，跳步也会让阅卷人无法核对（※由 LN2.1 p.23 与 Tut2 p.9 的逐行标注格式归纳）。

> **Quiz check**：用代数法证 $A-(A\cap B)=A-B$，第一步与最后一步各用哪条律？
> 答：第一步用差集律写成 $A\cap(A\cap B)^c$，最后一步用差集律把 $A\cap B^c$ 写回 $A-B$（Tut2 p.9；LN2.1 p.19）。

### 3.4　按定义证明：双向包含（Proof by Definition: Mutual Inclusion）

- **按定义证明（proof by definition）**：要证 $X=Y$，先证 $X\subseteq Y$ 再证 $Y\subseteq X$，每一半都任取一个元素按“属于”定义翻译（LN2.1 p.24；Tut2 p.10）。
- 教材例：证 $(A\cap B)\times C=(A\times C)\cap(B\times C)$，前半任取 $(x,y)\in(A\cap B)\times C$，则 $x\in A\cap B$ 且 $y\in C$，故 $x\in A$、$x\in B$、$y\in C$，于是 $(x,y)\in A\times C$ 且 $(x,y)\in B\times C$（LN2.1 p.24；Tut2 p.10）。
- 后半任取 $(x,y)\in(A\times C)\cap(B\times C)$，则 $(x,y)\in A\times C$ 且 $(x,y)\in B\times C$，故 $x\in A$ 且 $x\in B$，即 $x\in A\cap B$，又 $y\in C$，所以 $(x,y)\in(A\cap B)\times C$；两向合起来得证（LN2.1 p.24；Tut2 p.10）。
- 方法选择：只含并、交、补、差的等式优先用恒等式代数化简；含 $\times$、有序对或“所有子集”的命题回到元素定义做双向包含（※由 LN2.1 p.23–24 两例的对象归纳；Tut2 p.9–10）。

> **Quiz check**：按定义证 $X=Y$ 需要证哪两个方向？每一半怎么开头？
> 答：证 $X\subseteq Y$ 与 $Y\subseteq X$；每一半都以“任取 $x\in X$（或 $y\in Y$）”开头，再按属于定义推出它属于另一边（LN2.1 p.24；Tut2 p.10）。

---

## M4　笛卡尔积与有序对（Cartesian Products and Ordered Pairs）

### 4.1　有序对与笛卡尔积（Ordered Pairs and Cartesian Product）

- **有序对（ordered pair）** $(a,b)$ 的次序重要：$(1,2)\neq(2,1)$，而集合 $\{1,2\}=\{2,1\}$（LN2.1 p.15；Tut2 p.7）。
- **笛卡尔积（Cartesian product）** $A\times B=\{(a,b)\mid a\in A,\ b\in B\}$：第一坐标取自 $A$、第二坐标取自 $B$ 的全部有序对（LN2.1 p.15；Tut2 p.7）。
- 例：$A=\{1,2\}$、$B=\{x,y\}$ 时 $A\times B=\{(1,x),(1,y),(2,x),(2,y)\}$，而 $B\times A=\{(x,1),(x,2),(y,1),(y,2)\}$，两者不同（Tut2 p.7）。
- 字符串模型：$A$ 为 26 个字母、$B$ 为 10 个数字时，$A\times A$ 是两字母串，$B\times B$ 是两数字串，$A\times B$ 是先字母后数字的串（LN2.1 p.15）。
- 推广：$A\times B\times C=\{(a,b,c)\mid a\in A,\ b\in B,\ c\in C\}$，如 $\mathbb{R}^3=\mathbb{R}\times\mathbb{R}\times\mathbb{R}$ 是三维实向量空间（LN2.1 p.16）。
- 括号读法：教材 p.24 的等式是 $(A\cap B)\times C=(A\times C)\cap(B\times C)$，对象是“先交再取积”与“两个积的交”，不要误读成 $A\cap(B\times C)$（※由 LN2.1 p.17 练习 4 的写法与 p.24 的证明对象推出）。

> **Quiz check**：$A=\{1,2\}$、$B=\{x,y\}$，写出 $A\times B$ 与 $B\times A$，它们相等吗？
> 答：$A\times B=\{(1,x),(1,y),(2,x),(2,y)\}$，$B\times A=\{(x,1),(x,2),(y,1),(y,2)\}$，不等，因为有序对的坐标次序不同（Tut2 p.7）。

### 4.2　笛卡尔积的基数（Cardinality of a Cartesian Product）

- 基数乘法：$|A|=n$、$|B|=m$ 时 $|A\times B|=nm$，因为第一个坐标 $n$ 种、第二个坐标 $m$ 种（LN2.1 p.16；Tut2 p.7）。
- 一般地 $|A\times B\times C|=nml$，$|A_1\times\cdots\times A_k|=|A_1|\cdots|A_k|$（LN2.1 p.16）。
- Tut2 的 $A=\{1,2\},B=\{x,y\}$ 给出 $|A\times B|=2\cdot2=4$，与列举的四个有序对一致（Tut2 p.7）。
- 应用：$A=\{x,y\}$ 时 $|\mathrm{pow}(A)|=2^2=4$，故 $|\mathrm{pow}(A)\times\mathrm{pow}(A)|=4\cdot4=16$（※由 LN2.1 p.17 练习 5 与 Tut2 p.4 的 $2^n$ 推出）。
- 对比：$|\mathrm{pow}(S)|=2^{|S|}$ 来自“每个元素取/不取”，$|A\times B|=|A||B|$ 来自“两个坐标独立选择”，都是乘法原理但含义不同（※由 LN2.1 p.16 与 Tut2 p.4 对照）。

> **Quiz check**：$|A|=3$、$|B|=4$、$|C|=2$，求 $|A\times B\times C|$ 与 $|\mathrm{pow}(A)\times\mathrm{pow}(B)|$。
> 答：$|A\times B\times C|=3\cdot4\cdot2=24$；$|\mathrm{pow}(A)|=2^3=8$、$|\mathrm{pow}(B)|=2^4=16$，积为 $128$（LN2.1 p.16；Tut2 p.4）。

### 4.3　笛卡尔积与集合运算的分配律（Cartesian Products and Set Operations）

- 分配型等式：$(A\cap B)\times C=(A\times C)\cap(B\times C)$ 对任意集合成立，证明见 3.4；$(A\cup B)\times C=(A\times C)\cup(B\times C)$ 同理成立（第一式 LN2.1 p.24、Tut2 p.10；第二式 ※由同样的按坐标分解论证推出）。
- 证明展开：$(x,y)\in(A\cap B)\times C$ 等价于 $x\in A\cap B$ 且 $y\in C$，再拆成 $x\in A$、$x\in B$、$y\in C$ 三条，才能分别读出 $(x,y)\in A\times C$ 与 $(x,y)\in B\times C$（LN2.1 p.24；Tut2 p.10）。
- 对比 $A\times B$ 与 $B\times A$：除非 $A=B$ 或其中一边为空集，一般不相等，因为有序对第一、二坐标的来源不同（Tut2 p.7；※由 $(a,b)$ 的次序定义推出）。

> **Quiz check**：$(A\cap B)\times C$ 中的元素为什么一定属于 $(A\times C)\cap(B\times C)$？
> 答：它形如 $(x,y)$，其中 $x\in A\cap B$ 即 $x\in A$ 且 $x\in B$，$y\in C$；所以 $(x,y)$ 同时在 $A\times C$ 与 $B\times C$ 中（LN2.1 p.24；Tut2 p.10）。

---

## M5　容斥原理：从两集合到 n 集合（Inclusion–Exclusion: Two Sets to n Sets）

### 5.1　加法原理与两集合容斥（Sum Rule and Two-Set Inclusion–Exclusion）

- **加法原理（sum rule）**：若 $A\cap B=\varnothing$，则 $|A\cup B|=|A|+|B|$，可以按不重不漏的块相加（LN11 p.16）。
- **容斥原理（inclusion–exclusion principle）的两集合形式**：对任意有限集合 $A,B$，$|A\cup B|=|A|+|B|-|A\cap B|$（LN11 p.17；LN2.1 p.8）。
- 为什么减：交集 $A\cap B$ 的元素在 $|A|$ 与 $|B|$ 中各被算一次、共两次，在并集中只应算一次，所以减一个 $|A\cap B|$（LN11 p.17；LN2.1 p.8）。
- 教材例：$1..1000$ 中 3 或 5 的倍数，令 $A$ 为 3 的倍数、$B$ 为 5 的倍数，则 $|A|=\lfloor1000/3\rfloor=333$、$|B|=\lfloor1000/5\rfloor=200$、$|A\cap B|=\lfloor1000/15\rfloor=66$，故 $|A\cup B|=333+200-66=467$（LN11 p.18）。
- 交集是“同时整除”的条件，$A\cap B$ 是 $\mathrm{lcm}(3,5)=15$ 的倍数，不能只加单体而不减交集（LN11 p.18；※由同时整除的翻译推出）。

> **Quiz check**：$1..1000$ 中 3 或 5 的倍数有多少个？哪一项被重复计算了？
> 答：$467$ 个；15 的倍数（$66$ 个）在 $|A|+|B|$ 中被算了两次，所以减去一次（LN11 p.18）。

### 5.2　三集合容斥（Three-Set Inclusion–Exclusion）

- 三集合公式：$|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$（LN11 p.19；Tut10 p.11 在 $n=3$ 时的展开）。
- 口诀：“单体加、两两减、三三加”；三集合共有 $3$ 个单体项、$3$ 个两两交项、$1$ 个三重交项（LN11 p.19、p.23）。
- 加回三重交的计次解释：三重交元素在三个单体和里算 $3$ 次，在三个两两交里被减 $3$ 次，合计 $0$ 次；再加 $|A\cap B\cap C|$ 一次才回到 $1$ 次（※由 LN11 p.24 的元素计次证明取 $k=3$ 推出）。
- 教材例（50 名学生）：$|A|=30$（Java）、$|B|=18$（C++）、$|C|=26$（C#），$|A\cap B|=9$、$|A\cap C|=16$、$|B\cap C|=8$，且 $|A\cup B\cup C|=47$，代入得 $47=30+18+26-9-16-8+|A\cap B\cap C|$，故三种语言都会的有 $6$ 人（LN11 p.20）。
- “How many know all?”就是在已知并集下反求三重交：先数已给的两两交与并集，再整理解出 $|A\cap B\cap C|$（LN11 p.20）。

> **Quiz check**：上例若漏掉 $+|A\cap B\cap C|$，右边会得到多少？正确结果是多少？
> 答：漏加时右边 $=30+18+26-9-16-8=41$，与并集 $47$ 不符；加上三重交后 $41+|A\cap B\cap C|=47$，得 $6$（LN11 p.20）。

### 5.3　四集合与 n 集合的系数规律（Four Sets, n Sets and the Coefficient Pattern）

- 四集合：四个单体之和，减六个两两交，加四个三重交，再减一个四重交，符号按层交替（LN11 p.21）。
- n 集合通式：$\left|\bigcup_{i=1}^{n}A_i\right|=\sum_{i=1}^{n}|A_i|-\sum_{1\le i<j\le n}|A_i\cap A_j|+\sum_{1\le i<j<k\le n}|A_i\cap A_j\cap A_k|-\cdots+(-1)^{n+1}|A_1\cap\cdots\cap A_n|$（LN11 p.23；Tut10 p.11）。
- 系数规律：$k$ 个集合的交前面带符号 $(-1)^{k+1}$，第 $k$ 层有 $\binom nk$ 项，即所有 $\binom nk$ 个 $k$ 元下标组各出现一次（LN11 p.23–24）。
- 代入核对：$k=1,2,3,4$ 时符号依次为 $+,-,+,-$，因为 $(-1)^2,(-1)^3,(-1)^4,(-1)^5$ 交替（※由 $(-1)^{k+1}$ 直接计算；LN11 p.21、p.23）。
- 计次证明：固定元素 $x$，设它恰属于 $k$ 个集合；右边对它的总计次是 $\binom k1-\binom k2+\binom k3-\cdots+(-1)^{k+1}\binom kk$（LN11 p.24）。
- 由二项式定理 $0=(1-1)^k=\sum_{i=0}^{k}(-1)^i\binom ki$ 得 $\sum_{i=1}^{k}(-1)^{i+1}\binom ki=\binom k0=1$，所以每个属于并集的元素（$k\ge1$）恰被计 $1$ 次；$k=0$ 的元素不出现在右边，计 $0$ 次（LN11 p.24；※ $k=0$ 情形按同一计次论证补出）。

> **Quiz check**：n 集合容斥中，三个集合的交项带什么符号、共有几项？为什么？
> 答：带 $+$（$k=3$ 时 $(-1)^{3+1}=+1$），共有 $\binom n3$ 项；三重交元素先被加 3 次、被两两交减 3 次，必须加回一次（LN11 p.23–24）。

---

## M6　补集计数与容斥应用（Complement Counting and Applications）

### 6.1　有限全集上的“至少一个”与“一个都不”（At Least One vs. None）

- 有限全集上的“一个都不”：$|\overline{A_1}\cap\cdots\cap\overline{A_n}|=|U|-|A_1\cup\cdots\cup A_n|$，把补集交给总数减并集（LN11 p.25、p.29；※由 De Morgan 律与 $|X^c|=|U|-|X|$ 推出）。
- “至少一个”$=|U|-|\text{一个都不}|$；正面要分“恰好 1 个、恰好 2 个、……”时，条件一多就优先数补集（※由上式移项；LN11 p.25、p.29）。
- 4 位二进制串例（Tut10）：$A$ 为以 1 开头的串，$|A|=2^3=8$；$B$ 为以 00 结尾的串，$|B|=2^2=4$；$A\cap B$ 形如 $1*00$ 有 $2$ 个，故 $|A\cup B|=8+4-2=10$（Tut10 p.12–13）。
- 用容斥算“至少一个”：先定 $U$ 与 $|U|$，把每个坏条件写成 $A_i$，再用容斥求 $|\bigcup A_i|$ 后取补（LN11 p.25、p.29）。
- 端点先核对：$0$ 与 $1000$ 都不含数字 $3$，所以 $1..1000$ 与 $0..999$ 的“不含 3”个数同为 $9^3=729$，这是 $|C|=1000-729=271$ 的理由（题型大全 02.2；LN11 p.25 的范围先写清）。

> **Quiz check**：4 位二进制串中以 1 开头或以 00 结尾的有多少个？
> 答：$10$ 个；$|A|=8$、$|B|=4$、$|A\cap B|=2$（$1000,1100$），$8+4-2=10$（Tut10 p.12–13）。

### 6.2　限位整数解：“坏条件”容斥模型（Bounded Solutions by Inclusion–Exclusion）

- 模型：求整数解 $a+b+c=11$ 且 $0\le a\le3$、$0\le b\le4$、$0\le c\le6$；令 $U$ 为全部非负整数解，$P_1=\{a\ge4\}$、$P_2=\{b\ge5\}$、$P_3=\{c\ge7\}$，所求为 $|\overline{P_1}\cap\overline{P_2}\cap\overline{P_3}|$（LN11 p.25）。
- 全部非负解：$N=|U|=\binom{11+3-1}{11}=\binom{13}{11}=78$（把 11 个球分到 3 个盒子，隔板 2 个）（LN11 p.26）。
- 单个坏条件：$a\ge4$ 时先给 $a$ 四个，剩 7 个球分三盒，$|P_1|=\binom{7+3-1}{7}=\binom97=36$（LN11 p.27）。
- 其余单体：$|P_2|=\binom{6+3-1}{6}=\binom86=28$，$|P_3|=\binom{4+3-1}{4}=\binom64=15$（LN11 p.28）。
- 两两与三重：$|P_1\cap P_2|=\binom{2+3-1}{2}=\binom42=6$，$|P_1\cap P_3|=\binom{0+3-1}{0}=\binom20=1$，$|P_2\cap P_3|=0$，$|P_1\cap P_2\cap P_3|=0$（LN11 p.28）。
- 套容斥：$|\overline{P_1}\cap\overline{P_2}\cap\overline{P_3}|=78-36-28-15+6+1+0-0=6$（LN11 p.28）。

> **Quiz check**：为什么 $|P_1|=\binom97=36$ 而不是 $78$？$P_1$ 的补集对应哪个上界？
> 答：$P_1$ 是 $a\ge4$，先扣掉 4 后只剩 7 个球分三盒；其补集是 $0\le a\le3$（LN11 p.25–27）。

### 6.3　错排与圣诞礼物（Derangements / Christmas Presents）

- 模型：$n$ 个人各带 1 件礼物，打乱后每人拿 1 件；$U$ 为全部“人—礼物”匹配，$|U|=n!$，事件 $P_i$ 为“第 $i$ 人拿到自己的礼物”（LN11 p.29）。
- 所求概率：$p=|\overline{P_1}\cap\cdots\cap\overline{P_n}|/|U|$，分子 $=n!-|P_1\cup\cdots\cup P_n|$（LN11 p.29–30）。
- 单个与交：$|P_i|=(n-1)!$、$|P_i\cap P_j|=(n-2)!$；一般 $k$ 个人各拿回自己的，余下 $n-k$ 件任意排，$|P_{i_1}\cap\cdots\cap P_{i_k}|=(n-k)!$，这样的 $k$ 元组有 $\binom nk$ 个（LN11 p.30）。
- 容斥结果：$|\overline{P_1}\cap\cdots\cap\overline{P_n}|=n!+\sum_{k=1}^{n}(-1)^k\binom nk(n-k)!=n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}$，故 $p=\sum_{k=0}^{n}\frac{(-1)^k}{k!}$（LN11 p.30–31）。
- 极限：$\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}=e^{-1}=\frac1e\approx0.3679$，即 $n$ 大时没人拿自己礼物的概率约为 $36.79\%$（LN11 p.32）。

> **Quiz check**：$n$ 人拿礼物的例子里，$|P_i|$ 与 $|P_i\cap P_j|$ 各是多少？为什么？
> 答：$|P_i|=(n-1)!$、$|P_i\cap P_j|=(n-2)!$；固定拿回自己礼物的 1 人或 2 人后，其余 $n-1$ 或 $n-2$ 件任意排列（LN11 p.30）。

### 6.4　欧拉 φ 函数与素因子（Euler's Totient Function）

- **欧拉 φ 函数（Euler's totient function）** $\varphi(n)$：$1\le m\le n$ 中与 $n$ 互素的整数个数；设 $n=p_1^{c_1}\cdots p_r^{c_r}$（LN11 p.33）。
- 容斥模型：$U=\{1,\dots,n\}$、$|U|=n$；$P_i$ 为 $1..n$ 中被 $p_i$ 整除的数，则 $\varphi(n)=|\overline{P_1}\cap\cdots\cap\overline{P_r}|=n-|P_1\cup\cdots\cup P_r|$（LN11 p.33）。
- 展开：$|P_i|=n/p_i$，$|P_i\cap P_j|=n/(p_ip_j)$，依次容斥得 $\varphi(n)=n(1-\frac1{p_1})(1-\frac1{p_2})\cdots(1-\frac1{p_r})$（LN11 p.33）。
- 这是“单体 $\to$ 交集 $\to$ 容斥”的另一实例，$\varphi$ 与第 07 章欧拉定理的记号相同；课件以练习形式留推导，题型大全 02 未单列此型（LN11 p.33）。

> **Quiz check**：$n=6=2\cdot3$，用公式求 $\varphi(6)$，并列举互素的数核对。
> 答：$\varphi(6)=6(1-\frac12)(1-\frac13)=6\cdot\frac12\cdot\frac23=2$；$1..6$ 中与 6 互素的是 $1,5$，共 2 个（LN11 p.33）。

---

## 真题落点：题型大全 02

> **考频**：7 套 Final 出了 2 次、共 2 题 36 分，考频 ★★★☆☆；2024F Q1（16 分，p2）考幂集，2022F Q2（20 分，p2）考三集合容斥，集合本身不压轴，但“数子集”与“容斥”是后面计数章的通用动作（题型大全 02）。

| 题型 | 真题 | 分 | 识别特征 | 考场上写什么 |
|---|---|---|---|---|
| 02.1 幂集的枚举与基数 | 2024F Q1 | 16（8+8） | 3 元集；枚举 + 证 $2^{\lvert S\rvert}$ | 按大小列 8 个子集；取/不取证 $2^n$ |
| 02.2 三集合容斥：倍数与数位 | 2022F Q2 | 20 | 1..1000；两并集，含 3 数位 | 单体→交集→容斥：428、513 |

**最短作答模板（02.1 幂集的枚举与基数）**

1. 第 (a) 问先算配额：$|S|=3$，子集总数 $2^3=8$，先写 $\varnothing$，写完逐组划掉。
2. 按 $0,1,2,3$ 元分组：$\varnothing$；$\{3\},\{5\},\{7\}$；$\{3,5\},\{3,7\},\{5,7\}$；$\{3,5,7\}$，每组个数 $1/3/3/1$。
3. 外层套一对花括号，写成 $\mathrm{pow}(\{3,5,7\})=\{\,\{3,5,7\},\{3,5\},\{5,7\},\{3,7\},\{3\},\{5\},\{7\},\varnothing\,\}$，并检查 $1+3+3+1=8$。
4. 第 (b) 问设 $|S|=n$：每个元素在子集中有“取/不取”两种选择，$n$ 个独立二元选择共有 $2^n$ 种。
5. 说明每条 $0/1$ 串与一个子集一一对应，收尾句：`For each element there are 2 choices to include or not include it; hence the total number of subsets is 2^{|S|}, i.e. |pow(S)| = 2^{|S|}.`
6. 补边界：$n=0$ 时 $S=\varnothing$，唯一子集是 $\varnothing$，$2^0=1$ 仍成立（题型大全 02.1；LN2.1 p.3；Tut2 p.4）。

**最短作答模板（02.2 三集合容斥：倍数与数位）**

1. 写出集合翻译：$A=\{3\mid n\}=\{n:3\mid n\}$、$B=\{n:7\mid n\}$、$C=\{n:\text{十进制至少含一个 }3\}$，范围都是 $1\le n\le1000$。
2. 两集合并：$|A|=\lfloor1000/3\rfloor=333$、$|B|=\lfloor1000/7\rfloor=142$、$|A\cap B|=\lfloor1000/21\rfloor=47$，故 $|A\cup B|=333+142-47=428$。
3. 补集算 $|C|$：把 $0..999$ 写成三位串，每位避开 3 有 9 种，$9^3=729$；因 $0$ 与 $1000$ 都不含 3，故 $|C|=1000-729=271$。
4. 令 $A_i$（$i=1,2,3$）为“补足三位后第 $i$ 位是 3 的 3 的倍数”，则 $A\cap C=A_1\cup A_2\cup A_3$。
5. 数三层：$|A_i|=34$、$|A_i\cap A_j|=4$（$i\ne j$）、$|A_1\cap A_2\cap A_3|=1$，三集合容斥得 $|A\cap C|=3\cdot34-3\cdot4+1=91$。
6. 收尾：$|A\cup C|=|A|+|C|-|A\cap C|=333+271-91=513$，自检 $513<604=333+271$ 且 $513>333$（题型大全 02.2）。

| 量 | 固定位 | 剩余位的约束 | 计数 |
|---|---|---|---|
| $\lvert A_i\rvert=34$ | 第 $i$ 位为 3 | 另两位 $x,y$；因 $10\equiv100\equiv1\pmod3$，$n\equiv x+y\pmod3$ | $4\cdot4+3\cdot3+3\cdot3=16+9+9=34$ |
| $\lvert A_i\cap A_j\rvert=4$ | 两位为 3 | 剩一位 $x$；$n\equiv x\pmod3$，故 $x\equiv0\pmod3$ | $x\in\{0,3,6,9\}$，4 个 |
| $\lvert A_1\cap A_2\cap A_3\rvert=1$ | 三位全 3 | 只有 333 | 1 个 |

（上表把官方“each $A_i$ is of size 34”的中间步骤补全：$x$ 的余数分布为 0 类 4 个、1 类 3 个、2 类 3 个，$x+y\equiv0$ 的配对数 $4\cdot4+3\cdot3+3\cdot3=34$；题型大全 02.2 补全）

**官答里最值得抄的一句 / 最该避的坑**

- 02.1(a) 官答直接给 $\mathrm{pow}(\{3,5,7\})$ 的 8 个元素（含 $\varnothing$ 与 $S$）；(b) 官答句：`For each element there are 2 choices to include or not include it when constructing a subset. Because there are |S| elements in S, the total number of choices is 2^{|S|}.`（题型大全 02.1）。
- 02.1(b) 官答末句把 $|\mathrm{pow}(S)|$ 又套了一层 “number of elements of”，属记号叠床（题型大全 02.1 勘误），照本笔记模板收尾即可；$S$ 含 3 个元素时 $8=2^3$ 与 (a) 的 8 个元素相符。
- 02.2 官答骨架：`|A∪B|=|A|+|B|-|A∩B|=⌊1000/3⌋+⌊1000/7⌋-⌊1000/21⌋=428`，`|C|=1000-9^3=271`（先交代 `0 and 1000 do not have digit 3`），`|A∩C|=|A1∪A2∪A3|=3·34-3·4+1=91`，`|A∪C|=333+271-91=513`（题型大全 02.2）。
- 最该避的坑：把 $|C|$ 写成 $3\cdot9^2=243$（只数“恰好一个 3”，漏掉 $33x,3x3,x33$ 与 $333$）；把 $|A\cap C|$ 只写成 $34$（只算一个数位）；三集合容斥漏掉 $+1$ 得 $90$，继而算出 $514$——写完逐项念“加单体、减两两、加三三”（题型大全 02.2 易错点 2–4）。
- 官方以 “Please justify your answer” 要过程分：$428$ 与 $513$ 只是结论分，中间量 $333,142,47,729,34,4,1,91$ 及端点的理由才是得分点（题型大全 02.2）。

---

## 公式卡

| 概念 Concept | 公式 Formula | 什么时候用 When |
|---|---|---|
| 子集 | $A\subseteq B\iff \forall x\,(x\in A\to x\in B)$ | 证包含 / 判等 |
| 集合相等 | $A=B\iff A\subseteq B\land B\subseteq A$ | 双向包含证法 |
| 真子集 | $A\subset B\iff A\subseteq B\land A\neq B$ | 排除 $A=B$ |
| 幂集基数 | $\lvert\mathrm{pow}(S)\rvert=2^{\lvert S\rvert}$ | 数全部子集 |
| 至少两个元素的子集 | $2^n-1-n$ | 排除 $\varnothing$ 与单元集 |
| 固定元素 | 含 $a$：$2^{n-1}$；含 $a$ 不含 $b$：$2^{n-2}$ | 必含 / 必不含 |
| 双重幂集 | $\lvert\mathrm{pow}(\mathrm{pow}(S))\rvert=2^{2^n}$ | 两层幂集 |
| 补集计数 | $\lvert A^c\rvert=\lvert U\rvert-\lvert A\rvert$ | 至少一个 ↔ 一个都不 |
| 差集 | $A-B=A\cap B^c$；$\lvert A-B\rvert=\lvert A\rvert-\lvert A\cap B\rvert$ | 消去减法 / 数差集 |
| 德摩根律 | $\overline{A\cup B}=A^c\cap B^c$；$\overline{A\cap B}=A^c\cup B^c$ | 否定并 / 交 |
| 笛卡尔积 | $\lvert A\times B\rvert=\lvert A\rvert\cdot\lvert B\rvert$ | 有序对计数 |
| 两集合容斥 | $\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$ | 两个重叠集合求并 |
| 三集合容斥 | $\lvert A\cup B\cup C\rvert=\sum\lvert A\rvert-\sum\lvert A\cap B\rvert+\lvert A\cap B\cap C\rvert$ | 三个重叠集合求并 |
| n 集合容斥 | $\lvert\bigcup_{i=1}^{n}A_i\rvert=\sum_{k=1}^{n}(-1)^{k+1}\sum_{\lvert I\rvert=k}\lvert\bigcap_{i\in I}A_i\rvert$ | $n$ 个集合求并 |
| 层数与符号 | 第 $k$ 层 $\binom nk$ 项，符号 $(-1)^{k+1}$ | 检查容斥展开 |
| 计次恒等式 | $\sum_{i=1}^{k}(-1)^{i+1}\binom ki=1$ | 证明元素恰计 1 次 |
| 限位解 | 无界 $\binom{m+n-1}{m}$；上界转坏条件 $P_i$ | 星星棒 + 容斥 |
| 错排概率 | $p_n=\sum_{k=0}^{n}\frac{(-1)^k}{k!}\to\frac1e$ | 没人拿自己礼物 |
| 欧拉 φ | $\varphi(n)=n\prod_{i=1}^{r}(1-\frac1{p_i})$ | 与 $n$ 互素的个数 |

## 答题三步

> ① **认对象、定范围**：分清元素与子集（$x\in A$ 与 $x\subseteq A$），写下全集 $U$ 与端点（$1..1000$、$0..999$、闭或开区间），把文字条件翻成集合或 $0/1$ 决策。 ② **选路线、算单体**：每个元素独立“取/不取”就走 $2^{\lvert S\rvert}$；出现多个条件重叠就走容斥，先算每个单体（倍数用 $\lfloor N/d\rfloor$，数位用 $9^k$ 或 $10^k-9^k$）；出现“至少一个”先看补集是否更小。 ③ **收尾检查**：交集用对模数（$\mathrm{lcm}$ 或固定数位），符号按“单体加、两两减、三重加”，并用 $0\le\text{答案}\le\lvert U\rvert$、答案 $<$ 单体之和、$n=0$ 边界或另一条路径复算。

| 题目问法 | 第一步 | 最后一句 |
|---|---|---|
| Find pow(S) / 数子集 | $n=\lvert S\rvert$，配额 $2^n$，按大小分组 | 列出 $2^n$ 个并套外层花括号；变体写公式 |
| Show that 恒等式 | 判断用代数展开还是双向包含 | 每步注明律名，或 both inclusions hold, so equal |
| Find 并集 / 至少一个 | 定 $U$、单体、交集；补集先数“一个都不” | 套容斥或 $\lvert U\rvert-$补集，写端点交代句 |

## 练习

**练习 1**　设 $S=\{1,2,3,4,5\}$。$S$ 的子集中，含 $1$ 但不含 $2$ 的子集有多少个？
A. $4$　B. $8$　C. $16$　D. $32$

> **答案：B**。先把 $1$ 放进子集、把 $2$ 排除，剩下 $3,4,5$ 三个元素各自自由“取/不取”，共 $2^3=8$ 个（题型大全 02.1 变体；LN2.1 p.3 的幂集定义）。
> **常见错法**：忘了同时固定 $1$ 与 $2$，只写 $2^{5-1}=16$（选 C），或把“含 $1$ 但不含 $2$”做成 $2^{5-2}=8$ 却把可自由选择的元素数成 $2$ 个而选 A；固定两个元素后自由元素只剩 $5-2=3$ 个，选项 D 是全部 $2^5=32$ 个子集。

**练习 2**　设 $S=\{2,3,5\}$，下列写法中正确且符合集合记号规则的是：
A. $3\subseteq S$　B. $\{2\}\in S$　C. $\varnothing\subseteq S$　D. $S\subset S$

> **答案：C**。$\varnothing$ 是集合且没有元素，“对任意 $x\in\varnothing$”条件空真，所以 $\varnothing\subseteq S$，它也是 $\mathrm{pow}(S)$ 的元素（LN2.1 p.3、p.6；Tut2 p.4）。A 把元素 $3$ 当集合；B 把子集 $\{2\}$ 当元素，$S$ 的元素只有 $2,3,5$；D 中 $S\subseteq S$ 为真但 $\subset$ 要求真子集 $S\neq S$，不成立。
> **常见错法**：把 $\in$ 与 $\subseteq$ 混用，认为 $2\in S$ 就写 $2\subseteq S$；元素与集合之间只能写 $\in$，子集关系要写成 $\{2\}\subseteq S$。

**练习 3**　$1$ 到 $60$ 的整数中，能被 $2$ 或 $3$ 或 $5$ 整除的数有多少个？
A. $44$　B. $42$　C. $46$　D. $40$

> **答案：A**。令 $A,B,C$ 分别为 $2,3,5$ 的倍数：$|A|=30$、$|B|=20$、$|C|=12$；$|A\cap B|=10$（6 的倍数）、$|A\cap C|=6$（10 的倍数）、$|B\cap C|=4$（15 的倍数）、$|A\cap B\cap C|=2$（30 的倍数），三集合容斥得 $30+20+12-10-6-4+2=44$（LN11 p.19；Tut10 p.11）。
> **常见错法**：漏掉 $+|A\cap B\cap C|$ 得 $42$（选 B）；把三重交也减掉得 $40$（选 D）；交集模数写成 $2+3$ 或忘记同时条件（例如把 $|A\cap B\cap C|$ 算成 1 而不是 30 的倍数个数 2）得 C；交集一律用 $\mathrm{lcm}$，别把 $2,3,5$ 的乘积关系用错。

**练习 4**　$1$ 到 $500$ 的整数中，十进制表示里至少含一个数字 $3$ 的数有多少个？
A. $153$　B. $176$　C. $243$　D. $324$

> **答案：B**。用补集：把 $0..499$ 写成三位串（前导零补齐），不含 $3$ 时百位只能取 $0,1,2,4$（$4$ 种）、十位与个位各 $9$ 种，共 $4\cdot9^2=324$ 个；$0$ 与 $500$ 都不含 $3$，所以 $1..500$ 中不含 $3$ 的仍是 $324$ 个，至少含一个 $3$ 的有 $500-324=176$ 个（题型大全 02.2 的补集思路；LN11 p.25）。
> **常见错法**：只数“恰好一个 3”得 $153$（选 A），漏掉 $33,133,233,303,\dots$ 等至少两个 $3$ 的 $23$ 个数；套用 $1..1000$ 的 $3\cdot9^2=243$（选 C）或把“不含 3”的 $324$（选 D）当成答案，忘记用总数减补集。

## 六个坑

1. **幂集漏 $\varnothing$ 或 $S$，或把 $\{3\}$ 写成 $3$**：$n=3$ 时少一个就只剩 7 个；枚举时先按 $0,1,2,3$ 元分组，确认 $1+3+3+1=8$，每个元素必须带花括号（题型大全 02.1；LN2.1 p.3）。
2. **$\in$ 与 $\subseteq$ 混用**：$3\in S$ 为真但 $3\subseteq S$ 不合法，$\{3\}\subseteq S$ 才真；看到“元素—集合”写 $\in$，看到“集合—集合”写 $\subseteq$，$\subset$ 还要加 $A\neq B$（LN2.1 p.6；Tut2 p.4）。
3. **把 $2^{\lvert S\rvert}$ 写成 $2\lvert S\rvert$，或只举一个 3 元例子就证一般公式**：$n=3$ 时 $2n=6\neq8$；设 $|S|=n$ 说明每个元素两种独立选择，补 $n=0$ 边界（题型大全 02.1；Tut2 p.4）。
4. **三集合容斥漏项或符号写反**：漏 $+1$ 得 $90$，漏减某个两两交得 $102$ 左右的大数，三集合三项两两交都要减；写完逐项念“单体加、两两减、三三加”（题型大全 02.2；LN11 p.19）。
5. **“至少一个 3”误用正面“恰好一个 3”**：$3\cdot9^2=243$ 漏掉 $33x,3x3,x33,333$ 等含两个或三个 3 的数；看到“至少”先用补集 $1000-9^3=271$，并交代 $0$ 与 $1000$ 都不含 3（题型大全 02.2；M6.1）。
6. **把 Venn 图或一个实例当证明，把反例当不够**：证“恒等式”要双向包含或代数逐行推导并注明律名；证“不恒等”只需一个具体反例，三集合取 $A,B,C$ 里放不同元素即可（LN2.1 p.22–24；Tut2 p.10–11）。

## 术语对照 Glossary

| 中文 | English | 一句话定义 |
|---|---|---|
| 集合 | set | 无序且元素互异的对象汇集 |
| 元素 / 成员 | element / member | 集合中所含的对象，记 $x\in A$ |
| 集合构造式 | set-builder notation | 用 $\{x\in A\mid P(x)\}$ 把满足性质的元素写成集合 |
| 基数 | cardinality | 集合中元素的个数，记作 $\lvert S\rvert$ |
| 子集 | subset | $A$ 的每个元素都在 $B$ 中，记 $A\subseteq B$ |
| 真子集 | proper subset | $A\subseteq B$ 且 $A\neq B$，记 $A\subset B$ |
| 空集 | empty set | 不含任何元素的集合 $\varnothing$，是任意集合的子集 |
| 幂集 | power set | $S$ 的全部子集组成的集合，元素个数 $2^{\lvert S\rvert}$ |
| 全集 | universal set | 当前讨论所限定的背景集合 $U$ |
| 补集 | complement | $U$ 中不属于 $A$ 的元素，记 $A^c$ 或 $\overline{A}$ |
| 交集 | intersection | 同时属于两个集合的元素，记 $A\cap B$ |
| 并集 | union | 至少属于两个集合之一的元素，记 $A\cup B$ |
| 差集 | difference | 属于 $A$ 但不属于 $B$ 的元素，记 $A-B=A\cap B^c$ |
| 不相交 | disjoint | 两集合交集为空，$A\cap B=\varnothing$ |
| 划分 | partition | 把 $A$ 分成若干非空、两两不交、并恰为 $A$ 的块 |
| 有序对 | ordered pair | 次序重要的对象对 $(a,b)$，$(1,2)\neq(2,1)$ |
| 笛卡尔积 | Cartesian product | 所有 $(a,b)$ 的集合，大小 $\lvert A\rvert\cdot\lvert B\rvert$ |
| 韦恩图 | Venn diagram | 用矩形与圆表示集合关系的示意图，用于找反例或检查 |
| 反例 | counterexample | 使待证等式失败的一个具体集合实例，足以否证全称命题 |
| 代数证明 | algebraic proof | 从一边出发逐条引用集合恒等式改写并注明依据 |
| 按定义证明 | proof by definition | 证 $X\subseteq Y$ 与 $Y\subseteq X$，每向任取元素按属于定义翻译 |
| 容斥原理 | inclusion–exclusion principle | 并集计数交替加减各层交集，第 $k$ 层符号 $(-1)^{k+1}$ |
| 补集计数 | complement counting | 用 $\lvert U\rvert-\lvert A\cup\cdots\rvert$ 把“至少一个”化为“一个都不” |
| 欧拉 φ 函数 | Euler's totient function | $1..n$ 中与 $n$ 互素的整数个数，容斥得 $n\prod(1-\frac1{p_i})$ |

## 与其他章的联系

> **本章的地位**：集合是整门课的语法层——Ch03 在它上面加量词，Ch08–10 的计数与 Ch11–14 的图论对象都写成集合，本章的“取/不取”“先加后减”“补集翻转”是后续公式的原型。

- → **Ch03 谓词逻辑与序关系**：$\subseteq$ 的定义“对任意 $x\in A$ 有 $x\in B$”就是 $\forall x\,(x\in A\to x\in B)$，本章按定义证明时的“任取 $x$”在 Ch03 正式写成量词（LN2.1 p.6）。
- → **Ch07 模算术与欧拉定理**：$\varphi(n)$ 的容斥推导（LN11 p.33）直接服务欧拉定理里的模数；$A\cap B$ 对应 $\mathrm{lcm}$ 的翻译也来自 $\gcd$ 与 $\mathrm{lcm}$（LN11 p.18）。
- → **Ch08 双计数与组合恒等式**：$\binom nk$ 是 $n$ 元集的 $k$ 元子集数，分层求和 $\sum_{k=0}^{n}\binom nk=2^n$ 是二项式定理的组合版本，Tut10 p.11 的容斥回顾也在此展开（Tut10 p.11；题型大全 02 的跨章接口）。
- → **Ch09 星星棒、满射与鸽巢**：限位解 $a+b+c=11$ 的星星棒 + 容斥（LN11 p.25–28）是第 09 章整数解计数的直接前身。
- → **Ch10 牌型计数与对称性**：lucky deals 等“至少一个条件成立”的计数用四集合容斥，加减结构与本章 02.2 相同（题型大全 02 的跨章接口；LN11 p.21）。
- → **Ch11–14 图论**：顶点集、边集、度数与着色限制都是集合或子集，否证全称命题靠反例（LN2.1 p.21–22 的思路），证明存在性靠构造（Ch01 的命题逻辑 + 本章的集合语言）。
- **题型大全**：[02 集合幂集与容斥](/CSC3001-Discrete-Mathematics/final-02-sets-power-sets-inclusion-exclusion) 共 2 题 36 分、占 700 分的 5.1%，两题都能套本章模板拿满；它是“两小时能拿稳”的送分章，但其语言在 Ch07–10、Ch15 反复出现，不能因只占 36 分而跳过。
