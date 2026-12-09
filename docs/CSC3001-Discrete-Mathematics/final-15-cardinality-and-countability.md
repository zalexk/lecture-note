---
title: 15 基数与可数性（Cardinality and Countability）
---

# 15 基数与可数性

> **真题分布**：2023F Q5（12 分，p3–p4）、2022Sum Q7（4 分，p5–p6）、2021F Q6(d)（4 分，p5–p6） —— 共 3 题 20 分
> **考频**：★★★☆☆（7 套卷出了 3 次；三题都是“写一个显式映射，再验三条性质”，不考计算，考的是构造的完整性）

> **一句话**：等势只认双射，可数只认枚举，良序只认搬运——三句话把本章三题各压成一段。

## 这个课题在考什么

基数（cardinality）在 Final 里从不单独考定义，每次都包在一个构造任务里。2023F Q5 要一个 $A\to B$ 的双射；2022Sum Q7 要在 $\mathbb{Q}^2$ 里造一个点集，使每个正有理数恰好出现一次；2021F Q6(d) 要一个 $\mathbb{Q}\to\mathbb{Z}$ 的双射，把 $\mathbb{Z}$ 上的良序搬到 $\mathbb{Q}$。三题的问法互不相干，动作却是同一个：写出显式映射，再验证三条——像落在目标集合里、是单射（injection）、是满射（surjection）。

分值是 $12+4+4=20$（各卷满分 100，单题占 4%–12%），但分值小不等于好拿：这类题没有中间步骤分，映射写对就是满分，写错方向就是零分。2022Sum Q7 只有 4 分，却要写一个归纳加一个避点构造，官方答案占了整整一页；2021F Q6(d) 同样 4 分，官方答案里藏着一个用素因子指数做的双射，不看答案很难临场想出。

三题的知识落点各不相同。15.1 落在等势的定义上：有限集比个数，无限集比双射，同一句话的两种读法共用一个证明。15.2 落在 $\mathbb{Q}$ 的可数性与单位圆的有理参数化上：可数给出枚举，参数化给出无穷多个有理点。15.3 落在良序的搬运上：$\mathbb{Q}$ 在通常序下不是良序，但 $\mathbb{Q}$ 与 $\mathbb{Z}$ 等势，把 $\mathbb{Z}$ 的序沿双射拉回来即可。

最容易失分的地方不是想不到构造，而是构造完不验证。三题的官方答案都把一半篇幅花在验证上：15.1 要说明 $(x+y,y)\in B$，15.2 要说明每个 $d$ 恰有一对，15.3 要说明 $R$ 的四条性质逐条继承。只写“令 $f(x,y)=(x+y,y)$，它是双射”最多拿一半分。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Show that ... the size / the cardinality are the same | 造 $A\to B$ 的双射，验落点、单射、满射 | 12 |
| Show that if $k\in\mathbb{Q}$ then $x_1,y_1\in\mathbb{Q}$ | 联立方程解出坐标，说明对四则运算封闭 | 2 |
| Show that there exists $B\subseteq\mathbb{Q}^2$ ... unique pair at distance $d$ | 可数枚举 + 归纳 + 避点构造 | 2 |
| Show that there exists a predicate $R$ on $\mathbb{Q}$ ... unique least element | 良序搬运：双射 $f:\mathbb{Q}\to\mathbb{Z}$ | 4 |
| Show that $\mathbb{Q}$ is countable / $\mathbb{R}$ is not | 枚举，或对角线论证 | 4–8 |

**与其它章节的接口**：第 02 章《集合幂集与容斥》给有限集的 $|A|$ 与容斥计数；第 03 章《谓词逻辑与序关系》题型 03.1 给偏序三性质、题型 03.2 给良序原理与 $\mathbb{Z}$ 上的唯一最小元，本章 15.3 直接引用后者的结论；第 04 章《数学归纳法》给 15.2(b) 的归纳骨架；第 06 章《整除 gcd 与素数》给唯一分解，15.3 的 $f$ 全靠它。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 等势（equinumerous） | $\lvert A\rvert=\lvert B\rvert$ 当且仅当存在双射 $A\to B$ | 15.1 的结论就是这一句 |
| 2 | 有限集（finite set） | 与 $\{1,2,\dots,n\}$ 等势，$\lvert A\rvert$ 是自然数 | 15.1 前半句的 "size" |
| 3 | 无限集（infinite set） | 不与任何 $\{1,\dots,n\}$ 等势 | 15.1 后半句的 "cardinality" |
| 4 | 基数（cardinality） | 等势类的代表元；$\lvert\mathbb{N}\rvert=\aleph_0$ | 无限情形“一样多”的定义 |
| 5 | 可数（countable） | 有限，或与 $\mathbb{N}$ 等势 | 15.2(b) 写 $\mathbb{Q}=\{d_1,d_2,\dots\}$ |
| 6 | 不可数（uncountable） | $\mathbb{R}$ 不与 $\mathbb{N}$ 等势（对角线论证） | 说明 15.2 的构造不能换成 $\mathbb{R}$ |
| 7 | 双射（bijection） | 单射且满射 | 三题都要验的两条 |
| 8 | 良序（well-order） | 全序（total order），且每个非空子集有最小元 | 15.3 的第四条性质 |
| 9 | 良序原理（well-ordering principle） | $\mathbb{Z}_{\ge0}$ 的每个非空子集有最小元 | 15.3 的 $\mathbb{Z}$ 部分，见题型 03.2 |
| 10 | 序的搬运（transport of order） | $f$ 双射，令 $R(x,y)=P(f(x),f(y))$ | 15.3 的全部内容 |
| 11 | 有理参数化（rational parametrization） | 单位圆上 $(x,y)=\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$，$t\in\mathbb{Q}$ | 15.2(a) 的结论 |
| 12 | 唯一分解（unique factorization） | $x=\prod_i p_i^{n_i}$，$n_i\in\mathbb{Z}\setminus\{0\}$ | 15.3 定义 $f$ 的依据 |

最容易混的是四处。

第一处：**等势不是相等**。$|A|=|B|$ 只说两个集合之间存在双射，不表示 $A=B$。15.1 的 $A$ 与 $B$ 通常不同（$S=\{0,1\}$ 时 $A=\{(0,0),(0,1),(1,0)\}$，$B=\{(0,0),(1,0),(1,1)\}$），但元素个数都是 3。

第二处：**可数不是有限**。可数包括有限与“与 $\mathbb{N}$ 等势”两类，$\mathbb{Q}$、$\mathbb{Z}$、$\mathbb{Q}^2$ 都可数且无限。15.2(b) 的第一步把 $\mathbb{Q}$ 排成一列，正是用可数性，而不是用有限性。

第三处：**全序不是良序**。$\mathbb{Q}$ 在通常的 $\le$ 下是全序，但 $(0,1)\cap\mathbb{Q}$ 没有最小元，所以不良序；15.3 要造的是另一个序 $R$，不是证明通常序良序。

第四处：**双射不是保序双射**。$f:\mathbb{Q}\to\mathbb{Z}$ 只用素因子指数，与大小无关：$1/2<1/3$，但 $f(1/2)=2>f(1/3)=3$。序是被“搬过去”的，不是被“保持”的。

> **本章口诀**：等势造双射，像要落进目标集；可数靠枚举，良序靠搬运。

## 一条通式与一张归纳表

**通式（构造 + 验证，七步）**：

1. **翻译问句**：把 "same size / same cardinality" 翻成“存在双射”，把 "unique least element" 翻成“良序”。
2. **找桥**：$A$ 与 $B$ 差在 $x+y$ 与 $x-y$；$\mathbb{Q}$ 与 $\mathbb{Z}$ 差在一个双射；单位圆与 $\mathbb{Q}^2$ 差在一个参数 $t$。
3. **写映射**：给出显式公式，不用存在性定理敷衍。
4. **验落点**：像必须落在目标集合里，逐条检查目标集合的每个条件。
5. **验单射**：假设两个像相等，解出两个原像相等。
6. **验满射**：给目标元素，造原像，再验原像落在定义域里。
7. **收口**：把结论翻回题目的措辞——有限说 size，无限说 cardinality，良序说 least element。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| Show that when $S$ is finite the size ... and when $S$ is infinite the cardinality ... | 15.1 | 造 $f(x,y)=(x+y,y)$，验落点、单射、满射 | 题型 15.1 |
| Show that if $k\in\mathbb{Q}$ then $x_1,y_1\in\mathbb{Q}$ | 15.2 | 代入消元，韦达取另一根 | 题型 15.2 |
| Show that there exists $B\subseteq\mathbb{Q}^2$ ... unique pair at distance $d$ | 15.2 | 可数枚举 + 归纳 + 圆上避点 | 题型 15.2 |
| Show that there exists a predicate $R$ on $\mathbb{Q}$ ... unique least element | 15.3 | $\mathbb{Z}$ 上良序 + 双射 $f:\mathbb{Q}\to\mathbb{Z}$ 搬运 | 题型 15.3 |
| Show that $\mathbb{Q}$ is countable | 15.3 | 按分子分母的绝对值枚举，去掉重复 | 题型 15.3 |

**通式的走位示例（15.2(b)）**：

1. 翻译：要一个 $B\subseteq\mathbb{Q}^2$，使每个 $d\in\mathbb{Q}^+$ 恰有一对点的距离为 $d$。
2. 找桥：$d$ 有可数多个，可数就能枚举，枚举就能归纳；点要落在圆上，圆上的有理点由 (a) 的参数化提供。
3. 写构造：递归定义 $B_1\subseteq B_2\subseteq\cdots$，每步最多加一点。
4. 验落点：新点在 $C_m$ 上且坐标有理，故在 $\mathbb{Q}^2$ 中。
5. 存在性：每步的禁点只有有限多个，圆上有理点无穷多，故总能取到。
6. 唯一性：三类避点保证不重复——到旧点的距离不等于 $d$、不等于已出现的值、不落在垂直平分线上。
7. 收口：取 $B=\bigcup_m B_m$，每个 $d_k$ 在 $B_k$ 中恰有一对，之后不再变。

七步里第 4、6 步最容易被跳过，而这两步恰好是评分点。

---

## 题型 15.1 等势与显式双射

### 识别特征

- 题干给两个由“坐标与和/差同属 $S$”定义的集合 $A,B$，$S$ 是 $\mathbb{R}$ 的任意子集。
- 两问只差一个词：$S$ 有限问 size，$S$ 无限问 cardinality。
- 12 分，不要求算出 $|A|$ 的具体值，只要求一个双射；$S$ 任意意味着不能靠数元素。
- 官方答案的第一句就是题眼："it amounts to proving that there is a function that is bijective from $A$ to $B$"。

### 原题

> **来源**：2023F Q5（12 分）· PDF p3–p4

> 5. (12 points) Let $S\subseteq\mathbb{R}$ be an arbitrary set of real numbers. Let $A=\{(x,y)\mid x,y,x+y\in S\}$, $B=\{(x,y)\mid x,y,x-y\in S\}$. Show that when $S$ is finite the size of $A$ and $B$ are the same, and when $S$ is infinite the cardinality of $A$ and $B$ are the same.

### 官方答案

> **Solution:** To prove $A$ and $B$ have the same size or same cardinality, it amounts to proving that there is a function that is bijective from $A$ to $B$. Let $f:A\to B$ be $f(x,y)=(x+y,y)$. By the definition, for any $(x,y)\in A$, we have $(x+y,y)\in B$ because $x+y\in S$. If $f(x_1,y_1)=f(x_2,y_2)$, then $x_1+y_1=x_2+y_2$ and $y_1=y_2$, and so on $x_1=x_2$. Therefore $f$ is injective. By the definition, for any $(x,y)\in B$, we have $(x-y,y)\in A$ because $x-y\in S$. Thus $f$ is subjective. Therefore $f$ is bijective and $A$ and $B$ have the same size or same cardinality.

### 解题步骤

**第 1 步：把两句话翻成一句**。有限集的 "same size" 指元素个数相等，无限集的 "same cardinality" 指存在双射。两种情形共用一个证明：造出双射，有限时它推出个数相等，无限时它按定义就是基数相等。

**第 2 步：猜映射**。$B$ 的条件里出现 $x-y$。把 $x+y$ 记成 $u$、把 $y$ 记成 $v$，则 $x=u-v$；于是候选是 $f(x,y)=(x+y,y)$，逆候选是 $g(u,v)=(u-v,v)$。

**第 3 步：验落点**。设 $(x,y)\in A$，即 $x,y,x+y\in S$。则 $f(x,y)=(x+y,y)$ 的两个坐标都在 $S$ 中，且第一坐标减第二坐标 $(x+y)-y=x\in S$，故 $f(x,y)\in B$。

**第 4 步：验单射**。设 $f(x_1,y_1)=f(x_2,y_2)$，比较两个坐标得 $x_1+y_1=x_2+y_2$ 与 $y_1=y_2$；把第二式代入第一式得 $x_1=x_2$。

**第 5 步：验满射**。设 $(u,v)\in B$，即 $u,v,u-v\in S$。取 $(u-v,v)$：两个坐标都在 $S$ 中，且 $(u-v)+v=u\in S$，故 $(u-v,v)\in A$；并且 $f(u-v,v)=(u,v)$。

**第 6 步：收口**。$f$ 单射且满射，故 $A$ 与 $B$ 等势。$S$ 有限时 $|A|=|B|$ 是两个自然数相等；$S$ 无限时 $|A|=|B|$ 按基数相等的定义成立。

**第 7 步：有限情形的第二条路（计数）**。固定 $y\in S$，记 $A_y=\{x\in S:x+y\in S\}$、$B_y=\{x\in S:x-y\in S\}$。平移 $z\mapsto z+y$ 把 $A_y$ 双射到 $B_y$：$z\in S$ 且 $z+y\in S$ 等价于 $w=z+y$ 满足 $w\in S$ 且 $w-y\in S$。故 $|A_y|=|B_y|$，对 $y$ 求和得

$$|A|=\sum_{y\in S}|A_y|=\sum_{y\in S}|B_y|=|B|.$$

这条路线只用加法与平移，适合 $S$ 有限时在卷面上“数一遍”说服自己。

**第 8 步：退化情形**。$S=\varnothing$ 时 $A=B=\varnothing$；$S=\{5\}$ 时 $x+y=10\notin S$、$x-y=0\notin S$，故 $A=B=\varnothing$；$S=\{0\}$ 时 $A=B=\{(0,0)\}$。三种情形都满足结论，说明定理不依赖 $S$ 的大小。

**第 9 步：无限情形的反直觉例子**。取 $S$ 为全体奇数。$S$ 无限，但两个奇数之和为偶数、之差也为偶数，都不在 $S$ 中，故 $A=B=\varnothing$。所以题目的结论只比较 $A$ 与 $B$，不比较 $A$ 与 $S$；$|A|$ 可以远小于 $|S|$。

**第 10 步：答卷骨架**（英文，五句）：

- `It suffices to construct a bijection f: A -> B.`
- `Let f(x,y) = (x+y, y). For (x,y) in A, both coordinates and their difference lie in S, so f(x,y) is in B.`
- `If f(x1,y1) = f(x2,y2), then y1 = y2 and x1+y1 = x2+y2, hence x1 = x2; f is injective.`
- `For (u,v) in B, the pair (u-v, v) lies in A and maps to (u,v); f is surjective.`
- `Hence f is bijective, so A and B have the same size when S is finite and the same cardinality when S is infinite.`

**第 11 步：为什么只有两条坐标**。$A$ 的定义里没有 $x-y$，$B$ 里没有 $x+y$，所以双射必须“补上”对方缺的那个量。$f$ 把 $x+y$ 放在第一坐标，恰好是 $B$ 需要的第三条件；$g$ 把 $u-v$ 放回第一坐标，恰好是 $A$ 需要的第三条件。这类“补上缺失量”的写法是本章所有双射的共同思路，15.2 的参数 $t$ 与 15.3 的素因子指数是同一招的另外两个化身。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "it amounts to proving that there is a function that is bijective from $A$ to $B$" | 等势的定义 | 有限情形可以数，无限情形没有个数可数，只能造双射 |
| "$f(x,y)=(x+y,y)$" | 由 $u=x+y$、$v=y$ 反解出 $x=u-v$ | 取 $f(x,y)=(x-y,y)$ 时像的第三条件是 $x-2y\in S$，未必成立 |
| "we have $(x+y,y)\in B$ because $x+y\in S$" | 验落点要查三条：两坐标与差都在 $S$ | 只查 $x+y\in S$ 会漏掉 $y\in S$ 与 $(x+y)-y=x\in S$ |
| "If $f(x_1,y_1)=f(x_2,y_2)$ ... $x_1=x_2$" | 单射：比较两个坐标 | 两个方程都要写出，缺一个推不出 $x_1=x_2$ |
| "for any $(x,y)\in B$, we have $(x-y,y)\in A$" | 满射：给原像并验它属于 $A$ | 只说逆是 $(u,v)\mapsto(u-v,v)$ 而不验落点会丢分 |
| "Thus $f$ is subjective" | 官方把 surjective 拼错 | 照录原文；答卷写 surjective |
| "Therefore $f$ is bijective" | 单射加满射 | 少一条都不是双射 |

> **勘误**：官方把满射写成 "subjective"（PDF p04 首段第 3 行，接 p03 的解），正确拼写是 surjective。这是拼写错误，不影响结论；原文照录，答题时写 surjective。

> **补全**：官方满射只写 "because $x-y\in S$"，省掉了另外两条：$v=y\in S$ 与 $(u-v)+v=u\in S$。另外，在写 "Therefore $f$ is bijective" 之前应先说明 $f$ 的像确实落在 $B$ 中，否则 $f$ 只是 $S^2\to S^2$ 的映射，谈不上 $A\to B$ 的双射。

> **验证**：`_final_work/verify/ch15-cardinality.py` 枚举 $\{-3,\dots,3\}$ 的全部 128 个子集，逐个子集计算 $A,B$，检查 $|A|=|B|$、$f(A)=B$、$g(f(p))=p$、$f(g(q))=q$，并对 $S=\{0,1\}$、$S=\{0,1,3\}$ 打印具体数值。输出 `[ok] 2023F Q5: all 128 subsets of {-3..3} satisfy |A|=|B|, f(A)=B, g(f(p))=p, f(g(q))=q` 与 `[ok] 2023F Q5: S={0,1,3} -> |A|=5, |B|=5, f(A)=B`。

### 易错点

1. **只证单射或只证满射**。题目要的是双射，两条缺一不可；官方答案里 "Therefore f is injective" 与 "Thus f is subjective" 各占一句，对应两个得分点。
2. **像没有落进 $B$**。写 $f(x,y)=(x+y,y)$ 后必须用 $A$ 的三个条件验出 $(x+y)\in S$、$y\in S$、$(x+y)-y=x\in S$；漏掉任何一条，$f$ 就不是 $A\to B$ 的映射。
3. **把 $f$ 写成 $(x-y,y)$**。此时像的第一坐标是 $x-y$，第三条件变成 $x-2y\in S$，$A$ 的定义给不出这一条，映射直接不成立。
4. **无限情形还想数个数**。无限集没有“个数”，只能写“存在双射”；写“$A$ 与 $B$ 都有无穷多个元素，所以一样大”是错的（可数与不可数都是无穷）。
5. **把 $|A|=|B|$ 读成 $|A|=|S|$**。$A\subseteq S^2$，$|A|$ 可以远小于 $|S|$；$S$ 为奇数时 $|A|=0$，$|S|$ 却是无穷。
6. **忽略退化情形**。$S=\varnothing$ 与 $S=\{5\}$ 都给出 $A=B=\varnothing$，而 $S=\{0\}$ 给出单点集；结论在三种情形下都成立，顺手写一句更稳。
7. **用“$A$ 与 $B$ 都是 $S^2$ 的子集，所以一样大”收尾**。子集不必同大小：$S=\{0,1\}$ 时 $S^2$ 有 4 个元素，$|A|=|B|=3$。
8. **把结论加强成 $|A|=|B|=\aleph_0$**。题目只要求两者相等；$S$ 为全体奇数时 $A=B=\varnothing$，两者相等，基数却是 0。

### 变体

- **换成 $y-x$**：$B'=\{(x,y):x,y,y-x\in S\}$，双射改为 $f(x,y)=(y,x+y)$，逆为 $(u,v)\mapsto(v-u,u)$；验落点时第三条件是 $v-u=x\in S$。
- **换成三元**：$A=\{(x,y,z):x,y,z,x+y+z\in S\}$，$B=\{(x,y,z):x,y,z,x-y-z\in S\}$，双射为 $f(x,y,z)=(x+y+z,y,z)$，逆为 $(u,v,w)\mapsto(u-v-w,v,w)$。
- **换成系数 $c$**：$A$ 用 $x+cy$、$B$ 用 $u-cv$（$c\in\mathbb{Z}$），双射为 $f(x,y)=(x+cy,y)$；$c=1$ 是本题，$c=-1$ 给出 $y-x$ 版本。
- **无限情形的两种极端**：$S=\mathbb{Z}$ 时 $A=B=\mathbb{Z}^2$，$|A|=|B|=\aleph_0$；$S$ 为奇数时 $A=B=\varnothing$。同一个定理覆盖两个极端，说明它只约束 $A$ 与 $B$ 的相对大小。
- **同型练习（缩放）**：取 $c\ne0$ 与 $S'=cS=\{cs:s\in S\}$，则 $A(S')=cA(S)$、$B(S')=cB(S)$（逐个坐标乘 $c$），同一个 $f(x,y)=(x+y,y)$ 满足 $f(cx,cy)=c\,f(x,y)$，故仍是 $A(S')\to B(S')$ 的双射，逆映射 $g(u,v)=(u-v,v)$ 逐字不变。
- **接 15.2**：两题都是“造对象 + 验性质”，15.1 造双射，15.2 造点集；区别是前者验映射，后者验集合的距离分布。

---

## 题型 15.2 $\mathbb{Q}^2$ 的可数与有理距离构造

### 识别特征

- 题干先定义 $\|p\|_2$，再给单位圆与过 $(-1,0)$ 的直线 $y=k(x+1)$。
- (a) 2 分：$k\in\mathbb{Q}$ 推出交点坐标有理；(b) 2 分：造 $B\subseteq\mathbb{Q}^2$，使每个 $d\in\mathbb{Q}^+$ 恰有一对点的距离为 $d$。
- 关键词 "unique unordered pair"：唯一性比存在性难，官方答案一半篇幅在排除重复。
- 4 分两问，属于“小分大题”；(b) 的完整证明需要避点构造，超出常规考试难度，属拓展。

### 原题

> **来源**：2022Sum Q7（4 分）· PDF p5–p6

> 7. (4 points) For $p=(x,y)\in\mathbb{R}^2$, define $\|p\|_2=\sqrt{x^2+y^2}$.
>
> (a) (2 points) On a Cartesian coordinate $p=(x,y)\in\mathbb{R}^2$, a unit circle is represented by $\|p\|_2=1$. From $(-1,0)$ on the circle, draw a line $y=k(x+1)$. This line intersects with the unit circle on $(-1,0)$ and $(x_1,y_1)$. Show that if $k\in\mathbb{Q}$ then $x_1,y_1\in\mathbb{Q}$.
>
> (b) (2 points) Show that there exists a subset $B\subseteq\mathbb{Q}^2$ such that for every $d\in\mathbb{Q}^+$ there exists a unique unordered pair $p_1,p_2\in B$ such that $\|p_1-p_2\|_2=d$.

### 官方答案

> **Part (a)** We plug $y=k(x+1)$ into $x^2+y^2=1$ and obtain $x=\frac{-k^2+1}{k^2+1}$. Then $x_1=\frac{-k^2+1}{k^2+1}\in\mathbb{Q}$. Then $y=k(x+1)\in\mathbb{Q}$.
>
> **Part (b)** As $\mathbb{Q}$ is countable, we write $\mathbb{Q}$ into $\{d_1,d_2,\dots\}$. Let $P(m)$ be the statement that there exists a subset $B_m\subseteq\mathbb{Q}^2$ such that $|B_m|\le m+1$ and for every $d\in\{d_1,d_2,\dots,d_m\}$ there exists a unique unordered pair $p_1,p_2\in B_m$ with $\|p_1-p_2\|_2=d$ and for every $d\in\mathbb{Q}-\{d_1,d_2,\dots,d_m\}$ there is at most one unordered pair $p_1,p_2\in B_m$ with $\|p_1-p_2\|_2=d$. We prove the statement using induction on $m$.
>
> The base case $m=1$ can be proved by letting $B_1=\{(0,0),(0,d_1)\}$.
>
> When $P(m)$ is true, we specify a subset $B_m$ and investigate $d_{m+1}$. $P(m)$ dictates that at most one unordered pair with $\|p_1-p_2\|_2=d_{m+1}$ exists in $B_m$. If there is exactly one unordered pair, then letting $B_{m+1}=B_m$ will prove $P(m+1)$.
>
> Otherwise there is no unordered pair with $\|p_1-p_2\|_2=d_{m+1}$. We pick an arbitrary point $p_m\in B_m$ and draw a circle $C_m$ centered at $p_m$ with radius $d_{m+1}$. From (a) we know that there are infinitely many points $p$ with rational $x$ and $y$ coordinates in the unit circle, and thus infinitely many points $d_{m+1}p+p_m$ with rational $x$ and $y$ coordinates on the circle $C_m$. Meanwhile, as $|B_m|\le m+1$, there are at most $m(m+1)$ distinct $d$ values such that $\|p_1-p_2\|_2$ could attain with $p_1,p_2\in B_m$. As two circles intersect on at most 2 points, there are at most $2m\cdot m(m+1)$ points on $C_m$, adding which to $B_m$ will create some $d$ such that two distinct unordered pairs have the same $\|p_1-p_2\|_2=d$. Therefore the number of points we could add to $B_m$ to create $B_{m+1}$ is infinitely many.
>
> The statement follows.
>
> **Remark.** A real variant of the statement, for $B\subseteq\mathbb{R}^2$ and $d\in\mathbb{R}^+$, can be proved by similar arguments. This is an example of using mathematical induction over reals, known as the *transfinite induction* that we pointed out in the lecture.

### 解题步骤

**第 0 步：把题目读成三件事**

(1) **存在性**：要造出一个具体的 $B$，不能只说“存在”。(2) **唯一性**：每个 $d$ 恰有一对，多出一对就是错的。(3) **无规模限制**：$B$ 可以是无限集，题面没有要求有限。(a) 是引理，为 (b) 提供“圆上有无穷多个有理点”这一条；(b) 才是正题。

**第 (a) 问，四行代数**

1. 把 $y=k(x+1)$ 代入 $x^2+y^2=1$，得 $x^2+k^2(x+1)^2=1$。
2. 整理成二次方程：$(1+k^2)x^2+2k^2x+(k^2-1)=0$。
3. 观察 $x=-1$ 是根（代回得 $(1+k^2)-2k^2+k^2-1=0$）。由韦达，两根之积为 $\frac{k^2-1}{1+k^2}$，故另一根 $x_1=\frac{1-k^2}{1+k^2}$，与官方写法 $x_1=\frac{-k^2+1}{k^2+1}$ 相同。
4. 由 $x_1+1=\frac{2}{1+k^2}$ 得 $y_1=k(x_1+1)=\frac{2k}{1+k^2}$。
5. $k\in\mathbb{Q}$ 且 $1+k^2\ne0$，有理数对四则运算封闭，故 $x_1,y_1\in\mathbb{Q}$。
6. 反向也成立：单位圆上除 $(-1,0)$ 外的有理点 $(x,y)$ 都对应 $k=\frac{y}{x+1}\in\mathbb{Q}$，所以 $k\mapsto(x_1,y_1)$ 是 $\mathbb{Q}$ 到“单位圆上的有理点去掉 $(-1,0)$”的双射。

**第 (b) 问，归纳 + 避点**

1. **枚举**：$\mathbb{Q}$ 可数，把正有理数排成一列 $d_1,d_2,\dots$（枚举法见题型 15.3 的变体）。
2. **写不变量**：$P(m)$ 断言存在 $B_m\subseteq\mathbb{Q}^2$ 满足三条——$|B_m|\le m+1$；每个 $d\in\{d_1,\dots,d_m\}$ 在 $B_m$ 中恰有一对；每个 $d\notin\{d_1,\dots,d_m\}$ 在 $B_m$ 中至多一对。
3. **基例**：$B_1=\{(0,0),(0,d_1)\}$，两点距离 $d_1$，$|B_1|=2\le m+1$ 在 $m=1$ 时取等。
4. **已有就不再添**：若 $B_m$ 中已恰有一对距离 $d_{m+1}$，取 $B_{m+1}=B_m$，三条不变量原样保留。
5. **没有就添一点**：否则取 $p_m\in B_m$，在圆 $C_m=\{p:\|p-p_m\|_2=d_{m+1}\}$ 上找有理点 $p$，要求同时避开三类点——(i) 对每个 $q\in B_m$、$q\ne p_m$，$\|p-q\|_2\ne d_{m+1}$，否则 $d_{m+1}$ 出现两对；(ii) 对每个 $q\in B_m$ 与每个已出现的距离 $e$，$\|p-q\|_2\ne e$，否则 $e$ 出现第二对；(iii) $p$ 不在任何一对 $q_1,q_2\in B_m$ 的垂直平分线上，否则新点到 $q_1,q_2$ 等距，新的距离值出现两对。
6. **为什么找得到**：每个禁条件是一个圆或一条直线与 $C_m$ 求交，至多 2 个点；禁条件只有有限多个（$|B_m|\le m+1$，已出现的距离值至多 $\binom{m+1}{2}$ 个）；而 $C_m$ 上有无穷多个有理点（由 (a) 的参数化乘以 $d_{m+1}$ 再平移 $p_m$ 得到），故存在安全点。
7. **维护规模**：新点只加一个，$|B_{m+1}|\le m+2$，第三条不变量由第 5 步的三类避点保证。
8. **收口**：$B=\bigcup_{m\ge1}B_m$ 是嵌套并（$B_{m+1}\supseteq B_m$）。对每个 $d_k$，它在 $B_k$ 中恰有一对，之后各步按第 5 步 (i)(ii) 不再新增该距离的对，故 $B$ 中恰有一对；$B\subseteq\mathbb{Q}^2$ 由每步的有理点保证。

**第 (b) 问的数值感受**。$d_1=1$ 时 $B_1=\{(0,0),(0,1)\}$。轮到 $d_2=2$：$(0,2)$ 不能用，它与 $(0,1)$ 的距离是 $1$，会让 $d=1$ 出现两对；改取 $(0,-2)$，到 $(0,0)$ 的距离是 $2$、到 $(0,1)$ 的距离是 $3$，两个值都未被占用，可以加入。这一步就是第 5 步三类避点的最小实例。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "plug ... and obtain $x=\frac{-k^2+1}{k^2+1}$" | 二次方程一根为 $-1$，用韦达取另一根 | 用求根公式也可以，但要说明舍去的是 $-1$ |
| "Then $y=k(x+1)\in\mathbb{Q}$" | $y$ 也要验，不能只验 $x$ | 只证一半坐标有理，结论不完整 |
| "As $\mathbb{Q}$ is countable, we write $\mathbb{Q}$ into $\{d_1,d_2,\dots\}$" | 可数就是可枚举 | 不枚举就无法对 $m$ 归纳 |
| "Let $P(m)$ be ... $|B_m|\le m+1$ ..." | 三条不变量：规模、已处理距离恰一对、未处理距离至多一对 | 少了第三条，后面添点会重复 |
| "If there is exactly one unordered pair, then $B_{m+1}=B_m$" | 已有就不再添 | 再添一点就变成两对 |
| "draw a circle $C_m$ centered at $p_m$ with radius $d_{m+1}$" | 新点必须与 $p_m$ 距离 $d_{m+1}$ | 这是保证 $d_{m+1}$ 出现的唯一办法 |
| "infinitely many points ... on the circle $C_m$" | (a) 的参数化乘以 $d_{m+1}$ 再平移，仍在 $\mathbb{Q}^2$ | 只说“圆上有理点很多”不给依据 |
| "at most $2m\cdot m(m+1)$ points on $C_m$" | 圆与圆、圆与直线至多 2 个交点 | 界不必精确，只需有限 |
| "two circles intersect on at most 2 points" | 排除法的几何依据 | 没有这条，避点论证不成立 |
| "The statement follows" | 归纳完成后取并 | 不写并集，$B$ 只存在于每个 $B_m$ 里 |

> **补全**：官方 (b) 只是概要，以下补四件事。(1) **三类禁点**：官方只数了“圆与圆”，漏掉“新点落在某对旧点的垂直平分线上”这一类；不补这一类，两个新距离可能相等，唯一性仍会被破坏。(2) **禁点有限**：已出现的距离值至多 $\binom{m+1}{2}$ 个，每个值配一个旧点给出一个圆，圆与 $C_m$ 至多 2 个交点；垂直平分线同理。(3) **规模维护**：每步只加一点，故 $|B_{m+1}|\le m+2$，不变量第一条不破。(4) **最终取并**：$B_m$ 是嵌套的，$B=\bigcup_m B_m$ 中每个 $d_k$ 恰有一对；官方 "The statement follows" 省掉了这一步。另外官方写的 $2m\cdot m(m+1)$ 是粗界，真正需要的只是“有限个禁点，而圆上有无穷多个有理点”。

> **验证**：`_final_work/verify/ch15-cardinality.py` 对 $k=0,1,2,\frac12,\frac34$ 算出 $(x_1,y_1)=(1,0),(0,1),(-\frac35,\frac45),(\frac35,\frac45),(\frac{7}{25},\frac{24}{25})$，逐个检查 $x_1^2+y_1^2=1$ 与 $y_1=k(x_1+1)$；另取 500 个随机有理 $k$ 检查同一组等式与二次方程。输出 `[ok] 2022Sum Q7(a): k=0,1,2,1/2,3/4 -> (x1,y1)=(1,0), (0,1), (-3/5,4/5), (3/5,4/5), (7/25,24/25), all on x^2+y^2=1 and y=k(x+1)`。(b) 用贪心实现第 5 步的避点，对 $d=1,2,3,\frac12,\frac13,\frac52$ 建出 $|B|=7$ 的集合，检查每个 $d$ 恰一对、21 个点对距离互不相同，输出 `[ok] 2022Sum Q7(b): greedy B for d in ['1', '2', '3', '1/2', '1/3', '5/2']: |B|=7, every d attained exactly once, all 21 pair distances distinct`。

### 易错点

1. **只报一个根**。二次方程有两个根，$x=-1$ 对应起点，所求是另一根；写“解得 $x=\frac{1-k^2}{1+k^2}$”而不说明 $-1$ 的去向，逻辑上有洞。
2. **只验 $x_1$ 不验 $y_1$**。$y_1=k(x_1+1)$ 才是 $y$ 坐标；题目要两个坐标都有理。
3. **把 "unique" 读成 "存在"**。(b) 的难点在唯一：每个 $d$ 只能有一对，必须排除重复。
4. **归纳步只加点不检查**。在 $C_m$ 上随便取一个有理点，很可能与旧点造出第二个距离 $d_{m+1}$，或让某个旧距离出现第二对。
5. **忘记 $|B_m|\le m+1$**。没有这条，禁点个数随 $m$ 失控，避点论证不成立。
6. **用 $\mathbb{R}$ 代替 $\mathbb{Q}$**。官方 Remark 明说实变体需要超限归纳；本题的构造全靠“圆上有无穷多个有理点”，这一点由 15.2 的 (a) 直接给出：$k\mapsto(x_1,y_1)$ 是 $\mathbb{Q}$ 到圆上除 $(-1,0)$ 外全部有理点的双射。换成 $\mathbb{R}$ 是另一套论证。
7. **认为 $B$ 必须有限**。(b) 的 $B$ 是无限可数集，$|B_m|$ 才是有限的。
8. **把 $B_m$ 当成最终的 $B$**。$B_m$ 只覆盖前 $m$ 个 $d$，最终要取嵌套并集；直接写“$B=B_m$”会让后面所有 $d$ 落空。

### 变体

- **半径换成 $r\in\mathbb{Q}$**：圆 $x^2+y^2=r^2$ 的参数化为 $r\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$，$t\in\mathbb{Q}$；证明与本题逐字相同。
- **换成双曲线**：$x^2-y^2=1$ 上有理点的参数化为 $\left(\frac{1+t^2}{1-t^2},\frac{2t}{1-t^2}\right)$，$t\in\mathbb{Q}$，$t\ne\pm1$；同样给出无穷多有理点。
- **勾股数**：把 $t=\frac{m}{n}$ 代入单位圆参数化，通分得 $(n^2-m^2,\,2mn,\,n^2+m^2)$，这是勾股数的标准公式；本题 (a) 就是它的几何版本。
- **把 $\mathbb{Q}^+$ 换成 $[0,1]\cap\mathbb{Q}$**：仍可数，枚举后归纳逐字不变，只是基例的 $d_1$ 落在区间内。
- **把 $\mathbb{Q}^2$ 换成 $\mathbb{Q}^3$**：结论仍真，但“两球交于一个圆”使避点计数变复杂，属于拓展。
- **换成 $\ell_1$ 距离**：取 $\|p\|_1=|x|+|y|$，圆变成菱形，四条边上有无穷多有理点，避点论证逐字不变。
- **接 15.1**：15.1 造双射，15.2 造点集；两题的验收方式都是“逐条对照定义”，不是算出一个数。

---

## 题型 15.3 $\mathbb{Q}$ 上的良序双射

### 识别特征

- 题干给四条性质：自反、反对称、传递、每个非空子集有唯一最小元；前三条是偏序（partial order）公理，第四条是良序。
- 域是 $\mathbb{Q}$ 而不是 $\mathbb{Z}$；同样的四条在 $\mathbb{Z}$ 上由 $P$ 满足，见第 03 章《谓词逻辑与序关系》题型 03.1 与题型 03.2。
- 4 分，官方答案分两段：$\mathbb{Z}$ 上造最小元 + 造 $\mathbb{Q}\to\mathbb{Z}$ 的双射。
- 关键词 "well-ordered"；本题是全卷唯一一处要求“把序搬过去”的题。

### 原题

> **来源**：2021F Q6(d)（4 分）· PDF p5–p6
> (a)(b)(c) 见第 03 章《谓词逻辑与序关系》题型 03.1；(d) 的 $\mathbb{Z}$ 部分已在题型 03.2 展开，本节只写双射与搬运。

> 6. (22 points) For $x,y\in\mathbb{Z}$, let predicate $P(x,y)=(|x|<|y|)$ or $(|x|=|y|$ and $x\le y)$.
>
> (d) (4 points) Show that there exists a predicate $R(x,y)$ for $x,y\in\mathbb{Q}$ such that the following properties hold simultaneously:
>
> - For $x\in\mathbb{Q}$, $R(x,x)$ is true;
> - For $x,y\in\mathbb{Q}$, $x=y$ if and only if $R(x,y)\land R(y,x)$;
> - For $x,y,z\in\mathbb{Q}$, $R(x,y)\land R(y,z)$ implies $R(x,z)$;
> - For an arbitrary nonempty subset $B\subseteq\mathbb{Q}$ of rational numbers, there exists a unique element $x^*\in B$ such that for every $y\in B$ the predicate $R(x^*,y)$ is true.

### 官方答案

> We first show that for an arbitrary nonempty subset $B\subseteq\mathbb{Z}$ of integers, there exists a unique element $x^*\in B$ such that for every $y\in B$ the predicate $P(x^*,y)$ is true. We choose $x^*$ as an element with the smallest absolute value, whose existence is guaranteed by the well-ordering principle. If there is a tie, it will tie for at most 2 numbers $(x^*,-x^*)$, and we choose the negative one to ensure that $P(x^*,-x^*)$ is true. We verify that $P(x^*,y)$ is true for this $x^*$ and $y\in B$. The uniqueness of $x^*$ is guaranteed by (b).
>
> As all 4 properties hold for $P$ for domain $\mathbb{Z}$, it amounts to showing the existence of a bijection $f:\mathbb{Q}\to\mathbb{Z}$, with which $R(x,y)=P(f(x),f(y))$ will be the desired predicate for $x,y\in\mathbb{Q}$. Such a bijection can be explicitly constructed. Define $f(0)=0$, $f(1)=1$, $f(x)=-f(-x)$ when $x<0$. When $x>0$ and $x\ne1$, we write $x$ uniquely into $p_1^{n_1}\cdots p_k^{n_k}$ for primes $p_1,\dots,p_k$. Then let $f(x)=p_1^{m_1}\cdots p_k^{m_k}$, where $m_i=2n_i$ when $n_i\ge0$ and $m_i=-2n_i-1$ when $n_i<0$. We verify that when $x\ne y$, $f(x)\ne f(y)$ and for every $z\in\mathbb{Z}$ by factorizing $z$ one could obtain $f^{-1}(z)$. Thus, $f$ is a bijection, as desired.
>
> **Remark:** The first three properties are known as reflexivity, antisymmetry, and transitivity, which guarantee that $R$ is a partial order. The fourth property shows that there exists a *least* element under this partial order in every subset of $\mathbb{Q}$. As such, it concludes that $\mathbb{Q}$ is well-ordered.

### 解题步骤

**第 0 步：四条性质各管什么**

自反让每个元素与自己可比；反对称让“最小元”唯一；传递让最小元能与集合中的每个元素比较；第四条把“有下界”升级成“有最小元”。前三条单独成立时 $R$ 只是偏序，加上第四条才是良序。反过来，第四条蕴含“任意两个元素可比”——对二元子集 $\{x,y\}$ 用一次即可——所以满足四条的 $R$ 一定是全序。

**第 1 步：拆成两件事**。第一件是 $\mathbb{Z}$ 上的良序：$x^*$ 取绝对值最小者，平局取负，唯一性由反对称性——这一步的完整证明在题型 03.2。第二件是把序搬到 $\mathbb{Q}$：只需一个双射 $f:\mathbb{Q}\to\mathbb{Z}$，令 $R(x,y)=P(f(x),f(y))$。

**第 2 步：搬运引理（一般形式）**。设 $f:A\to B$ 是双射，$P$ 在 $B$ 上满足四条，令 $R(a,a')=P(f(a),f(a'))$。则：

1. **自反**：$R(a,a)=P(f(a),f(a))$ 为真。
2. **反对称**：若 $R(a,a')$ 与 $R(a',a)$ 都真，则 $P(f(a),f(a'))$ 与 $P(f(a'),f(a))$ 都真，由 $P$ 的反对称得 $f(a)=f(a')$，再由 $f$ 单射得 $a=a'$；反向由自反。
3. **传递**：$R(a,a')\land R(a',a'')$ 给出 $P(f(a),f(a'))\land P(f(a'),f(a''))$，由 $P$ 的传递得 $P(f(a),f(a''))$，即 $R(a,a'')$。
4. **最小元**：$B_0\subseteq A$ 非空，则 $f(B_0)\subseteq B$ 非空，取其中 $P$-最小的 $z^*$，令 $a^*=f^{-1}(z^*)$；对任意 $a\in B_0$ 有 $R(a^*,a)=P(z^*,f(a))$ 为真，存在性得证；唯一性由第 2 条。

引理说明：只要造出双射，四条性质不需要重新证，逐条代入即可。

**第 3 步：$f$ 的三段定义**。

- $f(0)=0$，$f(1)=1$；这两个点单独规定，因为 $1$ 的素因子分解是空的。
- $x<0$ 时 $f(x)=-f(-x)$：负数段完全由正数段镜像得到。
- $x>0$ 且 $x\ne1$ 时，把 $x$ 写成 $x=p_1^{n_1}\cdots p_k^{n_k}$，其中 $p_i$ 为不同素数、$n_i\in\mathbb{Z}\setminus\{0\}$（分子给出正指数，分母给出负指数）；令 $m_i=2n_i$（$n_i>0$）、$m_i=-2n_i-1$（$n_i<0$），$f(x)=p_1^{m_1}\cdots p_k^{m_k}$。

**第 4 步：指数映射是双射**。记 $\varphi(n)=2n$（$n>0$）、$\varphi(n)=-2n-1$（$n<0$），则

$$\varphi:\mathbb{Z}\setminus\{0\}\to\mathbb{Z}_{\ge1},\qquad 1\mapsto2,\ 2\mapsto4,\ 3\mapsto6,\quad -1\mapsto1,\ -2\mapsto3,\ -3\mapsto5.$$

正指数映到正偶数，负指数映到正奇数，两边都是双射。于是 $f$ 在正数段把“指数向量”逐分量地双射到“正整数指数向量”，这是 $f$ 为双射的代数根源。

**第 5 步：验单射**。设 $x,y>0$、$x,y\ne1$ 且 $f(x)=f(y)$。由唯一分解，两边素因子集合相同、每个素因子的指数相同，即 $m_i(x)=m_i(y)$。$\varphi$ 是双射，故 $n_i(x)=n_i(y)$ 对每个素数成立，于是 $x=y$。加上 $f(0)=0$、$f(1)=1$ 与负数段的镜像，$f$ 在 $\mathbb{Q}$ 上单射。

**第 6 步：验满射**。任给 $z\in\mathbb{Z}$。$z=0$ 取 $x=0$，$z=1$ 取 $x=1$，$z<0$ 化归到 $-z>0$。设 $z\ge2$，分解 $z=q_1^{a_1}\cdots q_\ell^{a_\ell}$（$a_j\ge1$）。对每个 $a_j$：若 $a_j$ 为偶数，取 $n_j=\frac{a_j}{2}>0$；若 $a_j$ 为奇数，取 $n_j=-\frac{a_j+1}{2}<0$。此时 $\varphi(n_j)=a_j$，令 $x=q_1^{n_1}\cdots q_\ell^{n_\ell}\in\mathbb{Q}$，则 $f(x)=z$。故 $f$ 满射。

**第 7 步：把引理落到 $R$ 上**。取第 3 步的 $f$ 与题型 03.1 的 $P$，令 $R(x,y)=P(f(x),f(y))$。第 2 步的四条逐条成立：自反由 $P$ 自反；反对称由 $P$ 的反对称加 $f$ 单射；传递由 $P$ 传递；最小元由 $f(B)$ 的 $P$-最小元拉回，唯一性由反对称。于是四条性质同时成立，$R$ 是 $\mathbb{Q}$ 上的良序。

**第 8 步：数值感受**。$f$ 的取值如下表，前三行是特殊点，其余按指数规则算。

| $x$ | 素因子分解 | 指数 $n_i$ | 指数 $m_i$ | $f(x)$ |
|---|---|---|---|---|
| $0$ | 无 | 无 | 无 | $0$ |
| $1$ | 无 | 无 | 无 | $1$ |
| $2$ | $2^1$ | $1$ | $2$ | $4$ |
| $1/2$ | $2^{-1}$ | $-1$ | $1$ | $2$ |
| $3$ | $3^1$ | $1$ | $2$ | $9$ |
| $1/3$ | $3^{-1}$ | $-1$ | $1$ | $3$ |
| $6$ | $2\cdot3$ | $1,1$ | $2,2$ | $36$ |
| $1/6$ | $2^{-1}3^{-1}$ | $-1,-1$ | $1,1$ | $6$ |
| $3/2$ | $2^{-1}\cdot3$ | $-1,1$ | $1,2$ | $18$ |
| $2/3$ | $2\cdot3^{-1}$ | $1,-1$ | $2,1$ | $12$ |
| $-2$ | $2^1$ | — | — | $-4$ |

$R$ 不保序：$f(1/3)=3$、$f(1/2)=2$，故 $R(1/2,1/3)$ 为真，集合 $\{1/3,1/2\}$ 的 $R$-最小元是 $1/2$，而它在通常序下的最小元是 $1/3$。这正是“搬过来的序”与“原来的序”的区别。

**第 9 步：答卷骨架**（英文，五句）：

- `Let P be the predicate on Z defined in the question; it is a well-order, as shown above.`
- `Define f: Q -> Z by f(0)=0, f(1)=1, f(x)=-f(-x) for x<0, and for x>0, x != 1, map the exponent n of each prime p in x to 2n if n>0 and to -2n-1 if n<0.`
- `The exponent map is a bijection from Z\{0} to the positive integers, so f is injective by unique factorization and surjective by factorizing any integer.`
- `Set R(x,y) = P(f(x), f(y)). Reflexivity, antisymmetry and transitivity follow from those of P and the injectivity of f.`
- `For nonempty B subset of Q, the set f(B) has a unique P-least element z*, and x* = f^{-1}(z*) is the unique R-least element of B; hence Q is well-ordered by R.`

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "smallest absolute value ... guaranteed by the well-ordering principle" | $\mathbb{Z}$ 的序化归到 $\mathbb{Z}_{\ge0}$，见题型 03.2 | 对 $\mathbb{Z}$ 直接引用良序原理不成立 |
| "If there is a tie ... choose the negative one" | 绝对值相等时至多两个候选，用 $x\le y$ 打破平局 | 不打破平局，$\{3,-3\}$ 有两个最小元 |
| "it amounts to showing the existence of a bijection $f:\mathbb{Q}\to\mathbb{Z}$" | 等势 ⇒ 可以把序沿双射搬运 | 在 $\mathbb{Q}$ 上直接找最小绝对值不存在 |
| "$f(0)=0$, $f(1)=1$" | 两个特殊点单独规定 | $1$ 的分解为空，规则给不出值 |
| "$f(x)=-f(-x)$ when $x<0$" | 负数段镜像正数段 | 不镜像就漏掉全部负有理数 |
| "$x$ uniquely into $p_1^{n_1}\cdots p_k^{n_k}$" | 唯一分解保证 $f$ 良定义 | 分解不唯一，$f$ 就不是函数 |
| "$m_i=2n_i$ when $n_i\ge0$ and $m_i=-2n_i-1$ when $n_i<0$" | 正指数映到正偶数，负指数映到正奇数 | 若统一取 $m_i=n_i$，$f(x)=x$ 不是整数 |
| "when $x\ne y$, $f(x)\ne f(y)$" | 单射：指数逐分量反解 | 只说“分解唯一”不够，要写 $\varphi$ 是双射 |
| "by factorizing $z$ one could obtain $f^{-1}(z)$" | 满射：偶数指数折半，奇数指数取负 | 不写折半规则，满射是空话 |
| "there exists a *least* element ... in every subset" | 第四条性质，官方此处省略 nonempty | 空集没有最小元，严格说法是非空子集 |

两处要留意。第一，$x^*$ 的选取只用到 $\mathbb{Z}$ 上的序，与 $\mathbb{Q}$ 无关；题目把域换成 $\mathbb{Q}$，难的正是“换域”而不是“造序”。第二，官方双射段的顺序是先定义、再单射、再满射，答卷照这个顺序写，三条各占一两行，阅卷时容易对点。

> **补全**：官方对 $f$ 只写 "We verify that ..."，以下补四步。(1) **良定义**：$x=0$ 与 $x=1$ 单独规定，$x>0$ 且 $x\ne1$ 时分解的指数有限且非零，故 $f(x)$ 是有限乘积。(2) **指数映射**：$\varphi(n)=2n$（$n>0$）、$\varphi(n)=-2n-1$（$n<0$）把 $\mathbb{Z}\setminus\{0\}$ 双射到 $\mathbb{Z}_{\ge1}$——正指数给正偶数，负指数给正奇数。(3) **单射**：$f(x)=f(y)$ 时唯一分解给出逐素数指数相等，再由 $\varphi$ 可逆得 $x=y$。(4) **满射**：对 $z\ge2$ 分解 $z=\prod q_j^{a_j}$，$a_j$ 偶取 $n_j=\frac{a_j}{2}$、$a_j$ 奇取 $n_j=-\frac{a_j+1}{2}$，即得原像。官方的 "Thus, $f$ is a bijection" 跳过了这四步。

> **验证**：`_final_work/verify/ch15-cardinality.py` 用 `Fraction` 实现 $f$，在 $|\text{分子}|$、分母 $\le12$ 的 183 个有理数上检查单射（183 个值互不相同），对 $[-600,600]$ 的每个整数用“分解 + 指数折半/取负”造原像并回代，检查 $f(f^{-1}(z))=z$，输出 `[ok] 2021F Q6(d): f injective on all 183 rationals with |numerator|,denominator <= 12` 与 `[ok] 2021F Q6(d): f surjective onto every z in [-600,600] via inverse construction (factorize z)`。表值抽查：$2\mapsto4$、$1/2\mapsto2$、$3/2\mapsto18$、$2/3\mapsto12$。再把 $R(x,y)=P(f(x),f(y))$ 放到 43 个有理点上验自反、反对称、传递，并对 3000 个随机有限子集检查唯一 $R$-最小元，输出 `[ok] 2021F Q6(d): R is reflexive on a 43-point grid of Q` 与 `[ok] 2021F Q6(d): 3000 random finite subsets of Q have a unique R-least element`；顺带打印 $\{1/3,1/2\}$ 的 $R$-最小元是 $1/2$，与通常序相反。

### 易错点

1. **直接在 $\mathbb{Q}$ 上找最小绝对值**。$(0,1)\cap\mathbb{Q}$ 没有最小元，这条路走不通；必须先造双射。
2. **忘记 $x=1$ 与 $x=0$**。$1$ 的分解为空，$0$ 不能分解；两点都要单独规定，否则 $f$ 在 $0,1$ 处没有定义。
3. **指数规则写反**。正指数取 $2n$、负指数取 $-2n-1$，才能让像落在正整数上；写反会让某些 $x$ 的像变成 $0$ 或分数。
4. **只构造双射不验证**。单射要写“逐素数比较指数”，满射要写“偶数折半、奇数取负”；两句都不写，4 分最多拿 1 分。
5. **不验 $R$ 的四条**。说“$R$ 继承 $P$ 的性质”而不逐条落地，等于没证；四条各一两行，照第 2 步的模板抄。
6. **把 $R$ 与通常序混为一谈**。$R(1/2,1/3)$ 为真而通常 $1/3<1/2$；答题时不要用“更小”“更大”描述 $R$，用“$R$-最小元”。
7. **认为等势就自动良序**。等势只保证“可以搬运”，搬运后的四条仍要验；这一步是本题的得分主体。
8. **把“唯一最小元”写成“最小元存在”**。唯一性由反对称性给出，要单独写一句。
9. **忘记“等势”本身要一个显式双射**。只说“两者都可数所以等势”不够，四条性质必须沿一个具体映射搬运，映射不给，证明是空的。

### 变体

- **换成 $\mathbb{Q}^2$**：$\mathbb{Q}^2$ 可数，先用配对函数（pairing function）$\langle p,q\rangle$ 造双射 $\mathbb{Q}^2\to\mathbb{N}$，再与 $\mathbb{Z}$ 复合，四条照搬；这是“可数集的有限乘积仍可数”的标准用法。
- **换成 $\mathbb{Q}\times\mathbb{Z}$ 或有限个 $\mathbb{Q}$ 的笛卡尔积（Cartesian product）**：同上，只需先给出双射，序的搬运逐字不变。
- **把 $\mathbb{Z}$ 换成 $\mathbb{Z}_{\ge0}$**：$\mathbb{Z}_{\ge0}$ 在通常序下已是良序，只需双射 $g:\mathbb{Q}\to\mathbb{Z}_{\ge0}$；由 $f$ 直接拼：$g(0)=0$、$x<0$ 时 $g(x)=-2f(x)$、$x>0$ 时 $g(x)=2f(x)-1$。值域恰好是 $\{0\}\cup$ 正偶数 $\cup$ 正奇数，三块互不相交，四条照搬。
- **不用双射，直接在 $\mathbb{Q}$ 上造序**：需要把 $\mathbb{Q}$ 排成一列再逐对比较，等价于手工实现双射，写起来更长；双射是捷径。
- **弱化第四条**：只要求“每个非空子集有最小元”而不要求唯一，则反对称性可以放松，但题目要的是唯一，不能省。
- **换成 $\mathbb{Q}_{>0}$**：$f$ 限制到正有理数上给出 $\mathbb{Z}_{\ge1}$ 的双射，四条照搬，最小元总落在正数一侧。
- **接 03.2**：$\mathbb{Z}$ 上的 $P$ 已是良序，$\mathbb{Q}$ 上不是；本章补的正是“等势 ⇒ 可搬运”这一步。可数性的枚举写法（$\mathbb{Q}=\{p/q\}$ 按 $|p|+q$ 排序去重）也在这里用到。
