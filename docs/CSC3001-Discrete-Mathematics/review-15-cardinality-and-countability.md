---
title: 15 基数与可数性（精华笔记 · Cardinality and Countability）
---

# Ch15 复习笔记 · Cardinality

> **来源**：LN13 *Cardinality*（11 页，核心 LN13 p.3–11；无对应 Tutorial，不引教程页码；LN4.2 p.22–23 良序原理、LN12 p.7–9 映射语言仅作先修接口）· [题型大全 15](/CSC3001-Discrete-Mathematics/final-15-cardinality-and-countability)（3 题 20 分）。
> **考频**：★★★☆☆（7 套卷中 3 套考、共 3 题 20 分：2023F Q5 12 分、2022Sum Q7 4 分、2021F Q6(d) 4 分；三题都要求写显式映射并验证，不考计算）。
> **删去**：Cantor 生平与“无限旅馆”故事原文（※ 只用一句比喻）、Russell 悖论的应用（LN13 p.9 只列名）、Cantor 定理之后的基数算术与连续统假设展开（只留一句）、停机问题细节（LN13 p.10 未讲）。**保留**：等势/可数/不可数定义、$\mathbb{Z}\sim\mathbb{Z}^+$、$\mathbb{Q}$ 的对角线枚举与去重、Cantor 实数对角线、区间等势、可数并、Cantor 定理、0-1 串、可计算性接口与三道真题模板。
> **记号**：`$...$` 为公式；`※` = LN13 未明说、由课件或题型大全直接推出（或标准拓展）的结论；页码一律为 PDF 页（`LN13 p.7` = 第 7 页），`题型大全 15.2` 为题型编号；本章无插图，矩阵与双射全部用文字和表格呈现。
**一句话主线**：无限集比大小只认双射：整数、有理数能排成一列故可数，实数对角线总漏一个故不可数，幂集永远更大。

## 0. 目录

| 模块 | 一句话内容 | 对应来源 |
|---|---|---|
| M1 基数与等势 | 等势靠双射；单射/满射/双射对应 $\le$、$\ge$、$=$；可数与不可数的定义与口径 | LN13 p.3–5；题型大全 15 |
| M2 可数：整数与有理数 | 交错法排 $\mathbb{Z}$；对角线枚举 $\mathbb{Z}\times\mathbb{Z}$ 并去重得 $\mathbb{Q}$ | LN13 p.5–7 |
| M3 实数不可数 | Cantor 对角线：规范展开 + 逐位取反造出漏网实数 | LN13 p.8–9 |
| M4 区间等势 | $(0,1)\sim(0,\infty)\sim\mathbb{R}$ 的显式双射与不可数性传递 | ※ 标准拓展 |
| M5 可数并、积与子集 | 可数个可数集之并仍可数，对角线枚举 + 去重 | ※ 标准拓展；题型大全 15.2 |
| M6 Cantor 定理、0-1 串与可计算性 | 幂集总更大；0-1 串不可数；程序可数而函数不可数 | LN13 p.9–10 |
| 真题落点 | 2023F Q5、2022Sum Q7、2021F Q6(d) 的识别→构造→结论→自检 | 题型大全 15 |
| 公式卡 / 答题三步 / 练习 / 六个坑 / 术语表 | 考前速查与自测 | 全章 |

## M1　基数与等势（Cardinality and Equinumerosity）

### 1.1　基数与等势（Cardinality and Equinumerosity）

- **基数（cardinality）** $\lvert A\rvert$ 用来度量集合 $A$ 的元素个数，有限集就是数出来的个数（LN13 p.3）。
- 三个开篇问题：$\lvert\mathbb{Z}^+\rvert=\lvert\mathbb{Z}\rvert$ 吗？$\lvert\mathbb{Z}\rvert=\lvert\mathbb{Q}\rvert$ 吗？$\lvert\mathbb{Z}\rvert=\lvert\mathbb{R}\rvert$ 吗？（LN13 p.3）
- **等势（equinumerous）**：$\lvert A\rvert=\lvert B\rvert$ 当且仅当存在双射 $f:A\to B$，记 $A\sim B$；这是无限集“一样多”的定义（LN13 p.4）。
- **有限集（finite set）**：与 $\{1,\dots,n\}$ 等势的集合，其基数为 $n$；$n=0$ 时就是 $\varnothing$（※ 标准定义；LN13 p.3 给出 $\lvert\{a,b,c\}\rvert=3$、$\lvert\operatorname{pow}(\{1,\dots,n\})\rvert=2^n$ 等有限例子；题型大全 15）。
- **无限集（infinite set）**：不与任何 $\{1,\dots,n\}$ 等势的集合；有限与无限的区别不是“数不完”，而是“没有双射到某段”（题型大全 15；※ 由有限基数定义取否定）。
- 有限集不会与自己的真子集等势，无限集却可以；这正是接下来所有“怪事”的根源（无限集与真子集等势的例子见 LN13 p.5；※ 标准事实）。

### 1.2　单射、满射、双射与基数不等式（Injective, Surjective, Bijective）

| 映射 $f:A\to B$ | 含义 | 推出的基数关系 | 在无限集上的用法 |
|---|---|---|---|
| 单射 injection | 不同输入给不同输出 | $\lvert A\rvert\le\lvert B\rvert$ | 配对不重叠，证“不比……大” |
| 满射 surjection | 每个目标元素都有原像 | $\lvert A\rvert\ge\lvert B\rvert$ | 列表允许重复，证“不比……小” |
| 双射 bijection | 既单射又满射 | $\lvert A\rvert=\lvert B\rvert$ | 等势的唯一硬通货 |

- 以上三条对应 LN13 p.4 的判据，映射语言与 LN12 p.7–9 的注入、满射、双射一致（LN13 p.4；LN12 p.7–9）。
- **Cantor–Schröder–Bernstein（CBS，标准定理，LN13 未证）**：若存在单射 $A\to B$ 与单射 $B\to A$，则存在双射 $A\to B$；LN13 p.4 的备选是分别用 injection $g$ 给 $\le$、用 surjection $h$ 给 $\ge$，考场上优先直接造一个双射（LN13 p.4；※ 考试不要求引用定理名）。
- 本课所有等势结论最终都要落到一个显式双射上，能直接造双射时不要绕道 CBS（LN13 p.5–10）。

### 1.3　可数、不可数与无限集的直觉（Countable, Uncountable, and Infinite Sets）

- **可数（countable）**：按 LN13 的口径，$A$ 与 $\mathbb{Z}^+$ 等势（存在双射 $\mathbb{Z}^+\to A$）时称 $A$ 可数，其基数记 $\aleph_0$（LN13 p.4–5）。
- **不可数（uncountable）**：不与 $\mathbb{Z}^+$ 等势的无限集；LN13 p.8 证明 $\mathbb{R}$ 就是不可数集（LN13 p.4、8）。
- **口径提醒**：有的教材把有限集也算“可数”（“至多可数”），题型大全 15 的“有限或与 $\mathbb{N}$ 等势”取此口径；LN13 p.4 只把与 $\mathbb{Z}^+$ 等势的集叫 countable，本章默认 LN13 口径并在涉及边界时注明（LN13 p.4；题型大全 15）。
- ※ 可数等价于“能排成一列”：$A=\{a_1,a_2,\dots\}$ 且每项恰出现一次，列表就是双射 $n\mapsto a_n$ 的像；允许重复的列表只是满射（LN13 p.4–5）。
- ※ **无限集的真子集可以等势**：$n\mapsto2n$ 是 $\mathbb{Z}^+\to\{2,4,6,\dots\}$ 的双射，所以正偶数与正整数一样多（LN13 p.4–5；※ 标准例）。
- ※ **Hilbert 旅馆（Hilbert's hotel）**：客满的无限旅馆让 $n$ 号房客搬到 $n+1$ 号房，就空出 1 号房；$n\mapsto n+1$ 是 $\mathbb{Z}^+\to\mathbb{Z}^+\setminus\{1\}$ 的双射（※ 经典比喻，LN13 未写）。
- ※ 可数集的无限子集仍可数：按原列表顺序取子集中首次出现的项，就得到无重复的列表（LN13 p.4–5；※）。
- ※ 判断一个集合可数，优先想“能不能按某个规则一项不漏地列出来”；用这个直觉去猜构造，再用公式与三验收口（LN13 p.5、7、10；※）。

> **Quiz check**：真子集一定比原集合元素少吗？为什么“$\mathbb{Z}^+$ 是 $\mathbb{Z}$ 的真子集”不能说明两者基数不同？
> 答：不一定；无限集可以和自己真子集等势，正偶数集与 $\mathbb{Z}^+$ 由 $n\mapsto2n$ 双射，基数都是 $\aleph_0$（LN13 p.4–5；※）。

> **Quiz check**：要证 $\lvert A\rvert\le\lvert B\rvert$、$\lvert A\rvert\ge\lvert B\rvert$、$\lvert A\rvert=\lvert B\rvert$，分别造哪个方向的什么映射？
> 答：分别造单射 $A\to B$、满射 $A\to B$、双射 $A\to B$；LN13 p.4 把三者分别作为基数 $\le$、$\ge$、$=$ 的判据。

## M2　可数：整数与有理数（Countable: Integers and Rationals）

### 2.1　整数与正整数等势（Integers vs Positive Integers）

- 目标：造一个双射 $f:\mathbb{Z}^+\to\mathbb{Z}$，证明 $\lvert\mathbb{Z}\rvert=\lvert\mathbb{Z}^+\rvert=\aleph_0$（LN13 p.5）。
- 排队：$1,2,3,4,5,6,7,8,\dots$ 依次配给 $0,1,-1,2,-2,3,-3,4,\dots$，即先排 0，再一正一负交替（LN13 p.5）。
- 分段公式：$f(n)=n/2$ 若 $n$ 偶，$f(n)=-(n-1)/2$ 若 $n$ 奇（LN13 p.5）。
- 验满射：正方向 $m\ge1$ 由 $n=2m$ 取到，$0$ 由 $n=1$ 取到，负方向 $-m$（$m\ge1$）由 $n=2m+1$ 取到（※ 由公式直接验）。
- 验单射：偶 $n=2m$ 的像集是 $\{1,2,3,\dots\}$，奇 $n=2m-1$ 的像集是 $\{0,-1,-2,\dots\}$，两段各自严格单调且值域不交，故单射（※）。
- 逆映射：$g(k)=2k$（$k>0$），$g(0)=1$，$g(k)=1-2k$（$k<0$）；它把每个整数送回队列位置，可用来一箭双雕验双射（※ 由 p.5 列表反读）。
- 错法：不能按“先列 $0,1,2,3,\dots$ 再列负数”来排队，因为正整数位置会被非负整数用光，负数永远排不到（※ 由 p.5 的交替排法看出）。
- 结论：$\lvert\mathbb{Z}\rvert=\aleph_0$，整数集可数（LN13 p.5）。

### 2.2　有理数可数：整数对的对角线枚举（Rationals: Diagonal Enumeration of Integer Pairs）

- 参数化：每个有理数可写 $r=a/b$（$a,b\in\mathbb{Z}$，$b\ne0$），映射 $(a,b)\mapsto a/b$ 是满射，故整数对“不比有理数少”（LN13 p.6）。
- 策略：先忽略重复，造满射 $\mathbb{Z}^+\to\mathbb{Z}\times\mathbb{Z}\to\mathbb{Q}$；复合满射仍满射，再由 $\mathbb{Z}\subseteq\mathbb{Q}$ 或单射 $n\mapsto n$ 得等势（LN13 p.6–7；※ 复合保满射）。
- 网格：第 $r$ 行第一坐标取 $h(r)$、第 $c$ 列第二坐标取 $h(c)$，其中 $h$ 是 2.1 的排队 $0,1,-1,2,-2,\dots$（LN13 p.7）。
- 零分母格：$c=1$ 时第二坐标 $b=h(1)=0$，格 $(a,0)$ 不映到有理数，直接跳过；$c\ge2$ 时 $h(c)$ 取遍 $\mathbb{Z}\setminus\{0\}$，规格 $(a,b)\mapsto a/b$ 的像覆盖 $\mathbb{Q}$（如 $1/2=(1,2)$），跳格不造成遗漏（※）。
- 逐行失败：先给第一行编号会用光所有正整数，第二行永远轮不到（LN13 p.7）。
- 对角线走法：按 $r+c=s$（$s=2,3,4,\dots$）逐条对角线，每条内部从左下到右上，即 $c$ 递增（LN13 p.7）。
- 格数：第 $s$ 条对角线 $D_s$ 恰有 $s-1$ 个格子，是有限数（LN13 p.7；※ 由 $r+c=s$ 且 $r,c\ge1$ 得）。
- 步号公式：$\Phi(r,c)=\frac{(r+c-2)(r+c-1)}{2}+c$，它把 $\mathbb{Z}^+\times\mathbb{Z}^+$ 双射到 $\mathbb{Z}^+$（※ 由“排在 $D_s$ 前的对角线共 $(s-1)(s-2)/2$ 格”推出）。
- 前 6 步访问的整数对：$(0,0),(1,0),(0,1),(-1,0),(1,1),(0,-1)$，正好是 $D_2,D_3,D_4$ 三条对角线（其中 $(1,0),(-1,0)$ 为零分母格，映到 $\mathbb{Q}$ 时跳过；※ 代入 $h$ 与 $\Phi$ 得）。
- 为什么每对都有限步出现：$(r,c)$ 所在的对角线只有有限格，排在它之前的对角线也只有有限条，每条有限，故到它只有有限步（LN13 p.7）。
- 重复：$a/b$ 不唯一，$(1,2),(2,4),(-1,-2)$ 都映到 $1/2$，所以这只是一个满射而不是双射（LN13 p.6–7；※ 由除法定义）。
- 去重法一（首次出现）：按对角线顺序列出有理数 $r_1,r_2,\dots$，删掉已经出现过的项，留下首次出现的子列就是无重复列表，即双射 $\mathbb{Z}^+\to\mathbb{Q}$（※ 补全，课件只写到满射）。
- 去重法二（规范分数）：只枚举 $b>0$ 且 $\gcd(a,b)=1$ 的整数对，每个有理数恰对应唯一的最简分数（※ 由约分唯一）。
- 三角枚举：固定 $n=\lvert a\rvert+b$（$b\ge1$），第 $n$ 组含 $(0,n)$ 与每对 $(\pm(n-b),b)$（$b=1,\dots,n-1$），共 $2n-1$ 个整数对；取 $b>0$ 且最简后，每个有理数恰在第 $\lvert a\rvert+b$ 组出现一次（※ 与对角线同型，题型大全 15.3 提到按 $\lvert p\rvert+q$ 排序）。
- 结论：$\mathbb{Q}$ 可数，$\lvert\mathbb{Q}\rvert=\aleph_0$（LN13 p.6–7）。

> **Quiz check**：为什么不能逐行枚举整数对？对角线枚举措了什么才让每个格子都在有限步内出现？
> 答：第一行无限长，先排满它第二行永远轮不到；每条对角线只有有限格、之前也只有有限条，所以每格有限步被访问（LN13 p.7）。

> **Quiz check**：$\mathbb{Z}^+\to\mathbb{Q}$ 的满射为什么不是双射？怎样把它修成双射？
> 答：$(1,2),(2,4),(-1,-2)$ 都映到 $1/2$；按对角线顺序只保留每个有理数第一次出现的项，就得到双射（LN13 p.6–7；※）。

## M3　实数不可数：Cantor 对角线（Uncountable Reals: Cantor's Diagonal Argument）

### 3.1　定理与小数展开（Theorem and Decimal Expansions）

- 定理（Cantor）：不存在从 $\mathbb{Z}^+$ 到 $\mathbb{R}$ 的满射，因此 $\mathbb{R}$ 不可数（LN13 p.8）。
- 反证设定：假设有满射 $x:\mathbb{Z}^+\to(0,1)$（或 $\to\mathbb{R}$），把像按 $x_1,x_2,\dots$ 列成表，第 $n$ 行写 $x_n$ 的小数展开（LN13 p.8）。
- 小数展开：$x_n=0.d_{n1}d_{n2}d_{n3}\dots$，每个 $d_{nj}\in\{0,1,\dots,9\}$；整数部分单独处理，证 $(0,1)$ 已足够（LN13 p.8；※）。
- 歧义：$0.24999\dots=0.25000\dots$，同一个实数可以有两种小数展开，直接“某位不同”不能推出“数值不同”（※ 十进制展开的标准事实；LN13 p.8 未写）。
- **规范展开（canonical expansion）**：每个实数统一取“不末尾全为 9”的写法，如 $0.25000\dots$；此时两实数相等当且仅当展开逐位相同（※ 标准补全）。
- 把上标移下标：列表中第 $n$ 个数的第 $n$ 位是 $d_{nn}$，圈出来就是对角线 $d_{11},d_{22},d_{33},\dots$（LN13 p.8）。

### 3.2　对角线构造（Constructing the Diagonal Real）

- **标准规则（避开 9/0）**：令 $e_n=5$（若 $d_{nn}\ne5$），$e_n=6$（若 $d_{nn}=5$），$y=0.e_1e_2e_3\dots$；每个 $e_n\in\{5,6\}$，故 $y$ 的展开天然规范（※ 标准写法；对照 LN13 p.8）。
- **课件示例（圈对角位再改位）**：LN13 p.8 先圈出对角位 $2,1,4,2,1,7$ 写成 $0.214217\dots$，再“change every digit”得 $0.769762\dots$（这 6 位恰好是每位 $+5\bmod 10$）；只要逐位都与 $d_{nn}$ 不同、且按规范展开比较，$y$ 就不在表内（LN13 p.8；※ 末尾全 9 的处理见六个坑 4）。
- **差异（5/6 规则下）**：对每个 $n$，$y$ 的第 $n$ 位 $e_n$ 与 $x_n$ 的第 $n$ 位 $d_{nn}$ 不同；$x_n$ 与 $y$ 都取规范展开，故 $y\ne x_n$（LN13 p.8；※ 规范展开补全）。
- **矛盾**：$y\in(0,1)\subseteq\mathbb{R}$ 却不在满射的像里，与满射矛盾；故这样的列表不存在，$\mathbb{R}$ 不可数（LN13 p.8）。
- **量词**：$y$ 依赖给定的列表，不是预先固定的某个实数；证明的是“每一份列表都漏掉一个数”，而不是“存在一个数与所有列表无关”（※ 由构造依赖列表得）。
- **有限位直觉**：只取前 $N$ 行时，$y$ 只能保证与前 $N$ 行不同；无穷多位才同时躲开所有行（※ 由逐位规则得）。
- 结论：$\lvert\mathbb{Z}^+\rvert\ne\lvert\mathbb{R}\rvert$，可数与不可数是不同大小的无限（LN13 p.8–9）。

> **Quiz check**：新数的第 $n$ 位为什么取 5 或 6，而不直接写 $e_n=9-d_{nn}$？
> 答：$9-d_{nn}$ 可能取 0 或 9，新数的展开可能不是规范展开，逐位不同不能直接推出数值不同；固定 $e_n\in\{5,6\}$ 让新数天然规范，且 $e_n\ne d_{nn}$（LN13 p.8；※）。

> **Quiz check**：Cantor 对角线证明能直接给出一个“不在任何实数列表里”的具体实数吗？
> 答：不能；$y$ 是照着给定列表逐位造的，列表换了 $y$ 也换；定理否定的是满射的存在（LN13 p.8；※）。

## M4　区间等势与指数桥（Equinumerous Intervals and the Exponential Bridge）

### 4.1　从 (0,1) 到 (0,∞) 到 R（From (0,1) to (0,∞) to R）

- 目标：证明 $(0,1)$、$(0,\infty)$、$\mathbb{R}$ 两两等势，把 $\mathbb{R}$ 的不可数性搬到 $(0,1)$；证明全是显式双射（※ 标准拓展，LN13 未展开区间等势）。

| 步骤 | 双射 | 逆 | 验证要点 |
|---|---|---|---|
| $(0,1)\to(0,\infty)$ | $f(x)=\frac{x}{1-x}$ | $f^{-1}(y)=\frac{y}{1+y}$ | $0<x<1$ 时 $x>0$、$1-x>0$；代入互逆 |
| $(0,\infty)\to\mathbb{R}$ | $g(u)=\ln u$ | $g^{-1}(t)=e^t$ | $\ln$ 严格增、值域 $\mathbb{R}$、$\exp$ 为逆 |
| $(0,1)\to\mathbb{R}$ | $h(x)=\ln\frac{x}{1-x}$ | $h^{-1}(t)=\frac{1}{1+e^{-t}}$ | $h=g\circ f$；复合双射仍双射 |

- 线性分式的合法性：$x\in(0,1)$ 时分子分母都正，故 $f(x)>0$；反解 $y(1-x)=x$ 得 $x=\frac{y}{1+y}$，直接验互逆（※）。
- 对数桥：$u\in(0,\infty)$ 时 $\ln u\in\mathbb{R}$ 且严格增，$e^t\in(0,\infty)$ 是它的逆，故 $g$ 是双射（※ 微积分标准事实）。
- 复合：$h(x)=\ln\frac{x}{1-x}$；$h^{-1}(t)=\frac{1}{1+e^{-t}}$，也可由 $\frac{x}{1-x}=e^t$ 解出（※）。
- **纯代数备选**：$h_2(x)=\frac{2x-1}{x(1-x)}$ 也给出 $(0,1)\to\mathbb{R}$ 的双射，导数 $h_2'(x)=\frac{2x^2-2x+1}{x^2(1-x)^2}>0$ 且两端趋于 $\mp\infty$，值域为 $\mathbb{R}$（※ 微积分备选，考场写 $\ln$ 更省事）。
- 一般开区间：$x\mapsto\frac{x-a}{b-a}$ 把 $(a,b)$ 双射到 $(0,1)$，故 $(a,b)\sim\mathbb{R}$ 对所有 $a<b$ 成立（※）。
- 不可数性的传递：若 $A\sim B$，则 $A$ 可数当且仅当 $B$ 可数；故 $(0,1)$、$(0,\infty)$、$\mathbb{R}$ 都不可数（※ 与 $\mathbb{Z}^+$ 的双射复合仍为双射）。
- 用法：要证某集合不可数，可以造一个从 $(0,1)$ 或 $\mathbb{R}$ 到它的单射（或从它到 $(0,1)$ 的满射），也可以直接对它重跑一遍 Cantor 对角线（※）。

> **Quiz check**：给一个 $(0,1)\to\mathbb{R}$ 的双射并说明它为什么是双射。
> 答：$h(x)=\ln\frac{x}{1-x}$ 是 $x\mapsto\frac{x}{1-x}$ 与 $\ln$ 的复合；前者 $(0,1)\to(0,\infty)$、后者 $(0,\infty)\to\mathbb{R}$ 都是双射，逆为 $h^{-1}(t)=\frac{1}{1+e^{-t}}$（※）。

> **Quiz check**：$x\mapsto\frac{x}{1-x}$ 为什么不会在 $(0,1)$ 内碰到分母为零？
> 答：$x\in(0,1)$ 时 $1-x\in(0,1)$，分母恒正；$x\to1^-$ 时才趋于 $0$，此时函数值趋于 $+\infty$（※）。

## M5　可数并、可数积与子集（Countable Unions, Products, and Subsets）

### 5.1　可数个可数集的并（Countable Unions of Countable Sets）

- 定理（※ 标准结论，LN13 未写；题型大全 15.2(b) 默认使用）：若 $A_1,A_2,\dots$ 每个与 $\mathbb{Z}^+$ 等势，则 $\bigcup_{i\ge1}A_i$ 与 $\mathbb{Z}^+$ 等势；证明就是把“数列的数列”再用一次对角线。
- 证明设定：对每个 $i$，把 $A_i$ 排成无穷序列 $a_{i1},a_{i2},\dots$；若 $A_i$ 有限且非空，就循环重复它的元素来填满整行，空集的行删去后重新编号（※）。
- 对角线：把网格 $(i,j)\in\mathbb{Z}^+\times\mathbb{Z}^+$ 按 $i+j$ 递增逐条对角线列出，用配对函数 $P(i,j)=\frac{(i+j-2)(i+j-1)}{2}+j$ 编号，得到 $\mathbb{Z}^+\to\bigcup A_i$ 的满射（※ 同 LN13 p.7 的对角线思想）。
- 为什么是满射：每个 $x\in\bigcup A_i$ 至少属于某个 $A_i$，设 $x=a_{ij}$，则 $x$ 在步号 $P(i,j)$ 被列出（※）。
- 重复：同一元素可以在多个 $A_i$ 或多个 $j$ 出现，如 $1/2\in A_1\cap A_2$（取 $A_i=\{i\cdot2^{-j}:j\ge1\}$）；删去已经出现过的项、只留首次出现，就得到双射 $\mathbb{Z}^+\to\bigcup A_i$（※ 同 2.2 的去重）。
- 可数还是至多可数：按 LN13 p.4 口径，并集有限时只能说“至多可数”；并集无限时把上述满射的像按首次出现去重，得到 $\mathbb{Z}^+\to\bigcup A_i$ 的双射，故并集可数（※；包括 $\bigcup_{n\ge1}\{n\}$ 这种每个 $A_i$ 都有限的并）。
- 有限并：两个可数集之并可将两行按对角线合并，有限个可数集之并反复使用即可（※）。
- 推论：$\mathbb{Z}^+\times\mathbb{Z}^+$ 可数；$\mathbb{Q}\times\mathbb{Q}=\bigcup_{q\in\mathbb{Q}}\{(q,r):r\in\mathbb{Q}\}$ 是可数个可数集的并，故 $\mathbb{Q}^2$ 可数（※）。
- 推论：对每个固定 $k$，$(\mathbb{Z}^+)^k$ 可数；$\mathbb{Z}\times\mathbb{Z}$、$\mathbb{Q}\times\mathbb{Z}$ 也可数（※ 有限积可逐次用可数并/配对）。
- 子集与超集：可数集的无限子集可数；不可数集的超集不可数（※ 由子集取首次出现、及可数性的传递）。
- 典型反例提醒：$\mathbb{R}$ 是不可数个单点集的并，所以“可数并”中的“可数”不能换成“任意多”（※ 对照 LN13 p.8 的不可数性）。

> **Quiz check**：每个 $A_i$ 都有限，$\bigcup_{i\ge1}A_i$ 一定有限吗？
> 答：不一定；$\bigcup_{n\ge1}\{n\}=\mathbb{Z}^+$ 是无限可数集——每条对角线只有有限格，但总共有可数多条对角线（※）。

> **Quiz check**：为什么 $\mathbb{Q}\times\mathbb{Q}$ 可数而 $\mathbb{R}$ 不可数？能用“可数个可数集的并”把 $\mathbb{R}$ 也证成可数吗？
> 答：$\mathbb{Q}^2$ 是可数个可数集 $\{q\}\times\mathbb{Q}$ 的并；若 $\mathbb{R}$ 也能写成可数个可数集的并，由本模块定理它会可数，与 LN13 p.8 矛盾，所以这种拆法不可能存在（※）。

## M6　Cantor 定理、0-1 串与可计算性（Cantor's Theorem, Bit Strings, and Computability）

### 6.1　Cantor 定理：幂集总更大（Cantor's Theorem: Power Sets Are Strictly Larger）

- 定理：对任意集合 $S$，$\lvert S\rvert\ne\lvert\operatorname{pow}(S)\rvert$；又因 $x\mapsto\{x\}$ 是单射给出 $\lvert S\rvert\le\lvert\operatorname{pow}(S)\rvert$，故 $\lvert\operatorname{pow}(S)\rvert>\lvert S\rvert$（LN13 p.9；※ 严格大于由非等势与单射合并）。
- 反证：假设有双射 $f:S\to\operatorname{pow}(S)$，定义对角子集 $T=\{x\in S:x\notin f(x)\}$（LN13 p.9）。
- 归属：$T\subseteq S$，故 $T\in\operatorname{pow}(S)$；由 $f$ 满射，存在 $y\in S$ 使 $T=f(y)$（LN13 p.9）。
- 矛盾两边：若 $y\in T$，由 $T$ 的定义 $y\notin f(y)=T$；若 $y\notin T=f(y)$，由定义又有 $y\in T$；两种情形都矛盾（LN13 p.9）。
- 结论：不存在这样的双射，$\lvert\operatorname{pow}(S)\rvert>\lvert S\rvert$；从 $\aleph_0$ 出发不停取幂集就得到无穷多个不断变大的无限基数（LN13 p.9）。
- 与实数对角线的同型：Cantor 定理里“第 $y$ 位取反”就是 $y\in T\iff y\notin f(y)$，与 p.8 的 $e_n\ne d_{nn}$ 是同一个对角化动作（※ 对照 LN13 p.8–9）。
- 推论：$\operatorname{pow}(\mathbb{Z}^+)$ 不可数，因为若它可数就应与 $\mathbb{Z}^+$ 等势，与 Cantor 定理矛盾（LN13 p.9；※）。

### 6.2　0-1 串与实数（Bit Strings and Reals）

- 定义：$\{0,1\}^\infty$ 是全体无穷 0-1 序列的集合，也可看成函数 $\mathbb{Z}^+\to\{0,1\}$ 的集合（※ 标准记号）。
- 不可数：若 $s_1,s_2,\dots$ 列尽所有 0-1 串，令 $t(n)=1-s_n(n)$；则 $t$ 与 $s_n$ 在第 $n$ 位不同，故 $t$ 不在列表里（※ 与 LN13 p.8–9 同型的对角线）。
- 与实数的桥：直接用二进制有 $0.0111\dots=0.1000\dots$ 的歧义；改用三进制数字 $\{0,2\}$，$0.b_1b_2\dots\mapsto\sum_{n\ge1}b_n3^{-n}$ 是 $\{0,2\}^\infty\to[0,1]$ 的单射（※ 标准嵌入，三进制避开歧义）。
- 三进制像不可数：对 $\{0,2\}^\infty$ 重跑对角线 $t(n)=2-s_n(n)$，知它不可数；上述单射把 $\{0,2\}^\infty$ 双射到其像 $\subseteq[0,1]$，故该像与不可数集等势、不可数，于是 $[0,1]$ 含不可数子集而不可数（※ 由等势传递与“不可数集的超集不可数”）。
- 等势链：$\{0,1\}^\infty\to\{0,2\}^\infty$ 逐位换 $1\mapsto2$；$\{0,1\}^\infty\to[0,1]\to(0,1)$ 先作三进制嵌入再取 $x\mapsto(x+1)/3$；反向 $(0,1)\to\{0,1\}^\infty$ 取规范二进制展开；CBS 得 $\lvert\{0,1\}^\infty\rvert=\lvert(0,1)\rvert=\lvert\mathbb{R}\rvert$；幂集由特征函数对应得 $\lvert\operatorname{pow}(\mathbb{Z}^+)\rvert=\lvert\{0,1\}^\infty\rvert=2^{\aleph_0}$（※ 标准结论；CBS 见 1.2）。
- 对照：有限 0-1 串的集合可数（按长度、同长度按字典序），不要与无穷串混淆（※）。

### 6.3　可计算性接口：程序可数，函数不可数（Computability: Countable Programs, Uncountable Functions）

- 程序可数：给定语言中的每个程序都是有限长字符串，可按长度和字典序枚举，或编码成整数，故全体程序可数（LN13 p.10；※ 编码细节）。
- 函数不可数：全体函数 $f:\mathbb{Z}^+\to\mathbb{Z}^+$ 的集合不可数；若列出 $f_1,f_2,\dots$，令 $g(n)=f_n(n)+1$，则 $g$ 对每个 $n$ 都与 $f_n$ 不同（LN13 p.10；※ 对角线在函数表上重演）。
- 结论：可计算函数至多可数（每段程序至多算一个函数），而函数不可数，所以必有函数不可计算（LN13 p.10）。
- 证明性质：这是存在性（非构造性）论证，只说明“有”，不指出具体哪个函数不可计算（※ 由计数论证得）。
- 后话：想给出具体的不可计算函数通常用停机问题；停机问题及不可判定性 LN13 未展开，只作为后续课程接口（※ 超出 LN13 p.10，不考）。
- 基数链与连续统假设：$\aleph_0=\lvert\mathbb{Z}^+\rvert<\lvert\mathbb{R}\rvert=\lvert\operatorname{pow}(\mathbb{Z}^+)\rvert$；中间是否还有别的基数就是连续统假设（CH），本课不展开，只记“CH 独立于 ZFC”（※ 一句话，LN13 未讲；不考）。
- 易混：可数（基数概念）不等于可计算（算法概念）；p.10 正是用“程序可数、函数不可数”把两个概念连起来（LN13 p.10；※）。

> **Quiz check**：为什么“程序可数、函数不可数”能推出存在不可计算的函数？
> 答：每段程序至多计算一个函数，所以可计算函数至多可数；而 $\mathbb{Z}^+\to\mathbb{Z}^+$ 的函数不可数，故至少有一个函数没有程序能算它（LN13 p.10；※）。

> **Quiz check**：Cantor 定理的对角子集 $T$ 和实数对角线里的新数 $y$ 有什么共同点？
> 答：都在“第 $n$ 个对象的第 $n$ 个位置”上做取反：$y$ 的第 $n$ 位不等于 $x_n$ 的第 $n$ 位，$y\in T$ 当且仅当 $y\notin f(y)$，于是都造出一个漏在列表外的对象（LN13 p.8–9；※）。

## 真题落点：题型大全 15

> **考频**：★★★☆☆（7 套卷中 3 套考、共 3 题 20 分：2023F Q5 12 分、2022Sum Q7 4 分、2021F Q6(d) 4 分）。三题都只考“写一个显式映射，再验三条性质”，不考计算；分值集中在 2023F Q5 的等势双射。

| 题型 | 真题（PDF 页） | 分值 | 识别特征 | 考场上写什么 |
|---|---|---|---|---|
| 15.1 等势与显式双射 | 2023F Q5（p.3–p.4） | 12 | 给任意 $S\subseteq\mathbb{R}$，$A,B$ 由 $x+y$、$x-y$ 的封闭性定义，问 same size / same cardinality | 先猜 $f(x,y)=(x+y,y)$，再验落点、单射、满射 |
| 15.2 $\mathbb{Q}^2$ 可数与有理点避让 | 2022Sum Q7（p.5–p.6） | 4 | 单位圆有理参数化 + $\mathbb{Q}^2$ 中每个 $d$“恰有一对”点 | (a) 韦达求另一交点；(b) 枚举 $\mathbb{Q}^+$ 并归纳每次避开有限个坏点 |
| 15.3 $\mathbb{Q}$ 上的良序 | 2021F Q6(d)（p.5–p.6） | 4 | 给 $\mathbb{Z}$ 上良序 $P$，要求在 $\mathbb{Q}$ 上造满足四条（含唯一最小元）的 $R$ | 造双射 $f:\mathbb{Q}\to\mathbb{Z}$，令 $R(x,y)=P(f(x),f(y))$ 并验四条 |

### 15.1 · 2023F Q5 · 12 分　题型大全 15.1（p.3–p.4）

- **识别**：$S\subseteq\mathbb{R}$ 任意，$A=\{(x,y)\in S^2:x+y\in S\}$，$B=\{(x,y)\in S^2:x-y\in S\}$；问 $A,B$ 有限时是否 same size、无限时是否 same cardinality——就是造双射 $A\to B$。
- **猜映射**：$B$ 的条件是“两坐标与坐标差都在 $S$”，把 $A$ 中的 $x$ 换成 $x+y$、保留 $y$：$f(x,y)=(x+y,y)$，逆候选 $g(u,v)=(u-v,v)$。
- **验落点**：设 $(x,y)\in A$，则 $x,y,x+y\in S$；于是 $u=x+y\in S$、$v=y\in S$、$u-v=x\in S$，故 $f(x,y)\in B$（补全官方略写的 $u,v\in S$）。
- **验单射**：若 $f(x_1,y_1)=f(x_2,y_2)$，则 $x_1+y_1=x_2+y_2$ 且 $y_1=y_2$，相减得 $x_1=x_2$。
- **验满射**：任给 $(u,v)\in B$，有 $u,v,u-v\in S$，取 $(x,y)=(u-v,v)\in A$，则 $f(u-v,v)=(u-v+v,v)=(u,v)$。
- **结论**：$f$ 是双射；$A,B$ 有限时元素个数相同，$A,B$ 无限时 $\lvert A\rvert=\lvert B\rvert$（LN13 p.4）。
- **自检**：公式别写成 $(x-y,y)$（$B$ 的第三条件要 $x-2y\in S$，未必成立）；官方答案的 “subjective” 是 surjective 的笔误，答卷写 surjective；不要额外断言 $\lvert A\rvert=\lvert S\rvert$ 或 $\aleph_0$（$S=\{1,3\}$ 时 $A=B=\varnothing$）。
- **有限情形的另一条路**：按 $y$ 分层，$A_y=\{x:(x,y)\in A\}$ 经平移 $x\mapsto x+y$ 双射到 $B_y=\{z:(z,y)\in B\}$，对 $y\in S$ 求和即得 $\lvert A\rvert=\lvert B\rvert$（※ 由落点与逆直接得；考场一个双射已覆盖两问）。

### 15.2 · 2022Sum Q7 · 4 分　题型大全 15.2（p.5–p.6）

- **识别**：(a) “其他交点仍是有理点”是解析几何 + 有理封闭；(b) 要对每个正有理距离 $d$ 各取恰一对点；可数性用来把 $\mathbb{Q}^+$ 枚举成 $d_1,d_2,\dots$，归纳用来逐个满足且不破坏前面（题型大全 15.2）。
- **(a) 构造**：过 $(-1,0)$、斜率 $k\in\mathbb{Q}$ 的直线 $y=k(x+1)$ 与单位圆 $x^2+y^2=1$ 联立，得 $(1+k^2)x^2+2k^2x+(k^2-1)=0$；一根为 $x=-1$，另一根为 $x_1=\frac{1-k^2}{1+k^2}$，$y_1=k(x_1+1)=\frac{2k}{1+k^2}$。
- **(a) 结论**：$k\in\mathbb{Q}$ 时 $x_1,y_1\in\mathbb{Q}$；反之任一有理点 $P=(x,y)\ne(-1,0)$ 给出斜率 $k=\frac{y}{x+1}\in\mathbb{Q}$，故除 $(-1,0)$ 外的有理点都可这样得到；不同 $k$ 给出过 $(-1,0)$ 的不同直线，其第二交点互不相同，故单位圆上有无穷多个有理点（※ 由公式；$k=0$ 时第二交点为 $(1,0)\ne(-1,0)$）。
- **(b) 枚举**：$\mathbb{Q}$ 可数（LN13 p.6–7），把全体正有理距离 $\mathbb{Q}^+$ 排成 $d_1,d_2,\dots$；不是枚举 $\mathbb{Q}^2$，而是枚举距离后归纳造有限点集 $B_m$，使前 $m$ 个距离各恰有一对点、其他距离至多一对（题型大全 15.2 补全）。
- **基例**：$B_1=\{(0,0),(0,d_1)\}$。
- **归纳目标**：设 $B_m$ 已使 $d_1,\dots,d_m$ 各恰有一对点、其余距离至多一对；要添至多一个有理点 $p$，使 $d_{m+1}$ 恰有一对且不产生任何新的重复距离。
- **已有则不动**：若 $B_m$ 中已有一对点相距 $d_{m+1}$，取 $B_{m+1}=B_m$。
- **否则取圆**：任取 $p_m\in B_m$，圆 $C_m$ 以 $p_m$ 为圆心、$d_{m+1}$ 为半径；由 (a)，$p_m+d_{m+1}\bigl(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\bigr)$（$t\in\mathbb{Q}$）给出 $C_m$ 上无穷多个有理点。
- **三类坏点**：① 到某个 $q\in B_m\setminus\{p_m\}$ 距离为 $d_{m+1}$ 的点；② 到某个 $q\in B_m$ 的距离等于 $B_m$ 中某对旧点距离 $e$ 的点；③ 落在某两个旧点 $q_1\ne q_2\in B_m$ 的垂直平分线上的点（会同时与 $q_1,q_2$ 等距，造出两对同距点）。
- **坏点有限**：每个“到定点距离为定值”是圆、每条“到两点等距”是直线，与 $C_m$ 至多交 2 点；$B_m$ 有限故只有有限条圆/线，坏点总数有限；$C_m$ 有无穷多个有理点，必能取到好点 $p$。
- **归纳收口**：$B_{m+1}=B_m\cup\{p\}$；新点只与 $p_m$ 构成距离 $d_{m+1}$（到其余旧点的距离既不是 $d_{m+1}$ 也不等于任何旧距离），且 $p_m$ 原先没有距离 $d_{m+1}$ 的伙伴，故 $d_{m+1}$ 恰一对；旧距离的对数不变，其他距离至多一对，归纳完成。
- **取并**：$B_m$ 嵌套递增，令 $B=\bigcup_{m\ge1}B_m\subseteq\mathbb{Q}^2$；对任意 $d_k$，它在 $B_k$ 中已恰有一对点，后续归纳不增不减这对，故在 $B$ 中仍恰有一对；每个 $B_m$ 有限（$\lvert B_m\rvert\le m+1$），故 $B$ 可数，且 $B$ 无限（含无穷多对不同距离）。
- **自检**：题目要的是 “exactly one pair”，不是 “at least one”；$B_m$ 只是有限阶段，最终答案必须是 $B=\bigcup B_m$；不能改用实数 $\mathbb{R}$ 取点（官方注明实数版需超限归纳，超出本课；题型大全 15.2）；官方只写“避开有限个坏点”的粗界，三类坏点写全更稳，粗界 $2m\cdot m(m+1)$ 只需用来论证“有限”。

### 15.3 · 2021F Q6(d) · 4 分　题型大全 15.3（p.5–p.6）

- **识别**：$P$ 是 $\mathbb{Z}$ 上良序：$P(x,y)$ 当且仅当 $\lvert x\rvert<\lvert y\rvert$，或 $\lvert x\rvert=\lvert y\rvert$ 且 $x\le y$；要 $R$ 在 $\mathbb{Q}$ 上满足自反、反对称（$R(x,y)\land R(y,x)\iff x=y$）、传递、每个非空子集有唯一 least。通常 $\le$ 在 $\mathbb{Q}$ 上不是良序（$(0,1)\cap\mathbb{Q}$ 无最小），故不能直接用。
- **思路**：良序性可通过双射搬运：造双射 $f:\mathbb{Q}\to\mathbb{Z}$，定义 $R(x,y)\iff P(f(x),f(y))$；①②③由 $f$ 的双射与 $P$ 的同性质继承，④把子集映到 $f(B)$ 用 $P$ 的最小元再拉回。
- **先看 $\mathbb{Z}$ 上 $P$**：$\lvert\cdot\rvert$ 把 $\mathbb{Z}$ 的非空子集变成非负整数的非空子集，由良序原理（WOP）有最小绝对值 $a$；满足 $\lvert x\rvert=a$ 的整数至多两个（$\pm a$，$a=0$ 时只有 0），其中最小者唯一，故 $P$ 是 $\mathbb{Z}$ 上的良序（题型大全 03.2；LN4.2 p.22–23）。
- **关键双射**：$f(0)=0$，$f(1)=1$；$x<0$ 时 $f(x)=-f(-x)$；$x>0,x\ne1$ 时写唯一分解 $x=\prod_i p_i^{n_i}$（$p_i$ 互异素数，$n_i\in\mathbb{Z}\setminus\{0\}$），令 $f(x)=\prod_i p_i^{m_i}$，其中 $m_i=2n_i$（$n_i>0$）、$m_i=-2n_i-1$（$n_i<0$）。
- **指数映射**：$\varphi(n)=2n$（$n>0$）、$\varphi(n)=-2n-1$（$n<0$）是从 $\mathbb{Z}\setminus\{0\}$ 到 $\mathbb{Z}_{\ge1}$ 的双射：正指数对应正偶数，负指数对应正奇数（$n=-1\mapsto1,n=-2\mapsto3,\dots$）。
- **验单射**：$f(x)=f(y)$ 时，若一个为 0 则二者为 0；若为负同取绝对值为正；正数情形由唯一分解对比每个素因子的指数 $m_i$，$\varphi$ 单射给出 $n_i$ 相同，故 $x=y$。
- **验满射**：$z=0$ 由 $x=0$ 取到；$z<0$ 由 $x=-f^{-1}(-z)$ 取到；$z=1$ 由 $x=1$ 取到；$z\ge2$ 写 $z=\prod_j q_j^{a_j}$（$a_j\ge1$），偶数 $a_j$ 取 $n_j=a_j/2>0$、奇数 $a_j$ 取 $n_j=-(a_j+1)/2<0$，令 $x=\prod_j q_j^{n_j}$，则 $f(x)=z$。
- **验四条**：① 自反：$P(f(x),f(x))$ 因 $P$ 自反；② 反对称：$R(x,y)\land R(y,x)\iff P(f(x),f(y))\land P(f(y),f(x))\iff f(x)=f(y)\iff x=y$（$P$ 反对称、$f$ 单射）；③ 传递：$R(x,y)\land R(y,z)\Rightarrow P(f(x),f(y))\land P(f(y),f(z))\Rightarrow P(f(x),f(z))\Rightarrow R(x,z)$；④ 最小元：非空 $B\subseteq\mathbb{Q}$ 的像 $f(B)\subseteq\mathbb{Z}$ 非空，由 $P$ 良序有唯一 $P$-最小元 $z^*$，则 $x^*=f^{-1}(z^*)\in B$，对任意 $b\in B$ 有 $P(z^*,f(b))$ 即 $R(x^*,b)$，且若 $x'$ 也是 $R$-最小元则 $P(f(x'),z^*)$ 结合反对称得 $f(x')=z^*$，故 $x'=x^*$。
- **结论**：$R(x,y)\iff P(f(x),f(y))$ 满足四条，是 $\mathbb{Q}$ 上的良序。
- **与通常序不同**：$f(1/3)=3>2=f(1/2)$，故 $R(1/2,1/3)$ 成立，即在这个良序下 $1/2$ 排在 $1/3$ 前面；题目没有要求保序，实际也不可能保序（$\mathbb{Q}$ 按通常序不是良序）。
- **自检**：$0$ 和 $1$ 没有素因子，必须单独定义；负指数对应正奇数 $2\lvert n\rvert-1$，正指数对应正偶数 $2n$；不要只写公式不验单/满射，也不要把四条性质中的“唯一最小元”漏成“有最小元”；$R$ 不保通常序，别把两者混用（题型大全 15.3 补全）。

## 公式卡

| 概念 | 公式 / 构造 | 什么时候用 |
|---|---|---|
| 等势判据 | $\lvert A\rvert=\lvert B\rvert\iff$ 存在双射 $f:A\to B$（LN13 p.4） | 问 same size / same cardinality |
| 基数不等式 | 单射 $A\to B\Rightarrow\lvert A\rvert\le\lvert B\rvert$；满射 $A\to B\Rightarrow\lvert A\rvert\ge\lvert B\rvert$（LN13 p.4） | 比较大小、组合双射 |
| 可数 | $\lvert A\rvert=\aleph_0\iff\exists$ 双射 $\mathbb{Z}^+\to A$（LN13 p.4） | 证 countable |
| 整数↔正整数 | $f(n)=n/2$（$n$ 偶），$f(n)=-(n-1)/2$（$n$ 奇）（LN13 p.5） | $\mathbb{Z}$ 可数 |
| 整数对的步号 | $\Phi(r,c)=\frac{(r+c-2)(r+c-1)}{2}+c$（※） | 对角线枚举 $\mathbb{Z}^+\times\mathbb{Z}^+$ |
| 有理满射 | $(a,b)\mapsto a/b$（$a,b\in\mathbb{Z},b\ne0$）（LN13 p.6） | $\mathbb{Z}\times\mathbb{Z}\to\mathbb{Q}$ |
| 去重 | 按对角线顺序只保留每个有理数第一次出现的项（※） | 满射→双射 |
| $(0,1)\to(0,\infty)$ | $x\mapsto\frac{x}{1-x}$，逆 $y\mapsto\frac{y}{1+y}$（※） | 区间等势第一步 |
| $(0,1)\to\mathbb{R}$ | $x\mapsto\ln\frac{x}{1-x}$，逆 $t\mapsto\frac{1}{1+e^{-t}}$（※） | 搬不可数性、造双射 |
| 实数对角线 | $e_n=5$（$d_{nn}\ne5$），$e_n=6$（$d_{nn}=5$）；$y=0.e_1e_2\dots$（※ 标准写法，对照 LN13 p.8） | 证 $\mathbb{R}$ 不可数 |
| 课件翻位例 | 圈对角位得 $0.214217\dots$，逐位改成 $0.769762\dots$（这 6 位恰为每位 $+5\bmod 10$）（LN13 p.8） | 认对角线机制 |
| Cantor 定理 | $\lvert S\rvert\ne\lvert\operatorname{pow}(S)\rvert$；$T=\{x\in S:x\notin f(x)\}$（LN13 p.9） | 证幂集更大 |
| 0-1 串对角线 | 列出 $s_1,s_2,\dots$，令 $t(n)=1-s_n(n)$（※） | 证 $\{0,1\}^\infty$ 不可数 |
| 可数并配对 | 第 $i$ 行第 $j$ 个元素编号 $P(i,j)=\frac{(i+j-2)(i+j-1)}{2}+j$（※） | 可数个可数集之并 |
| 15.1 双射 | $f(x,y)=(x+y,y)$，逆 $g(u,v)=(u-v,v)$（题型大全 15.1） | 2023F Q5 |
| 15.2 有理点 | $\bigl(\frac{1-k^2}{1+k^2},\frac{2k}{1+k^2}\bigr)$（题型大全 15.2） | 2022Sum Q7(a) |
| 15.3 指数映射 | $\varphi(n)=2n$（$n>0$），$\varphi(n)=-2n-1$（$n<0$）（题型大全 15.3） | 2021F Q6(d) 造 $\mathbb{Q}\to\mathbb{Z}$ 双射 |

## 答题三步

> ① **认题型**：问 same size / same cardinality 就造双射；问 countable 就排成一列或造双射 $\mathbb{Z}^+\to A$；问 uncountable 就设列表用对角线；问“在 $\mathbb{Q}$ 上造序”就走“双射 $f$ + 搬运 $P$”。
> ② **先写构造**：显式双射先给公式（和差、分式、对数、指数、配对函数），再逐条验落点、单射、满射；对角线先假设列表，再逐位取反，最后指矛盾；归纳构造先写基例与“坏点有限”。
> ③ **收口自检**：结论翻回题目措辞（finite 说 size、infinite 说 cardinality）；查边界 0、1、端点、9/0 展开、重复项、空集；确认“exactly one / unique / every”这些量词都落地。

| 题目问法 | 第一句怎么写 | 最后一句怎么写 |
|---|---|---|
| same size / same cardinality | It suffices to construct a bijection between $A$ and $B$. | Hence $A$ and $B$ have the same cardinality (or size). |
| countable / countably infinite | We list the elements without repetition (or construct a bijection $\mathbb{Z}^+\to A$). | Hence $A$ is countably infinite, $\lvert A\rvert=\aleph_0$. |
| uncountable | Suppose for contradiction that there is a list $x_1,x_2,\dots$ of all elements. | The diagonal object differs from every $x_n$, contradiction; hence uncountable. |
| well-order on $\mathbb{Q}$ | Let $f:\mathbb{Q}\to\mathbb{Z}$ be a bijection and define $R(x,y)\iff P(f(x),f(y))$. | $R$ inherits all four properties; therefore it is a well-order. |

## 练习

**练习 1**（15.1 双射选择）　设 $S\subseteq\mathbb{R}$，$A=\{(x,y)\in S^2:x+y\in S\}$，$B=\{(x,y)\in S^2:x-y\in S\}$。对任意这样的 $S$，下列哪个映射总是双射 $A\to B$？
A. $(x,y)\mapsto(x-y,y)$
B. $(x,y)\mapsto(y,x+y)$
C. $(x,y)\mapsto(x+y,y)$
D. $(x,y)\mapsto(x+y,x-y)$

> **答案：C**。$(x+y,y)$ 把 $A$ 送到 $B$：两坐标 $x+y,y\in S$，且 $(x+y)-y=x\in S$；逆为 $(u,v)\mapsto(u-v,v)$，故单射且满射。A、B、D 都不能保证落在 $B$ 内（例如 $S=\{0,1\}$ 时 A、D 失败，$S=\{1,2,3\}$ 时 B 失败）。
> **常见错法**：选 A，误以为“做差”与 $B$ 的 $x-y$ 条件相配；实际上 $B$ 要的是像的两个坐标之差属于 $S$，$(x-y,y)$ 的差是 $x-2y$，$A$ 不保证。

**练习 2**（Cantor 对角线：为什么要有规范展开）　在 Cantor 对角线证明中，把列表里每个实数都取规范十进制展开 $x_n=0.d_{n1}d_{n2}\dots$，并令 $e_n\in\{5,6\}$ 使 $e_n\ne d_{nn}$，$y=0.e_1e_2\dots$。下列哪一项是“$y\ne x_n$ 对每个 $n$ 成立”的正确理由？
A. 规范展开下两实数相等当且仅当展开逐位相同，故第 $n$ 位不同推出 $y\ne x_n$。
B. 只要第 $n$ 位不同就自动有 $y\ne x_n$，不需要规范展开。
C. $y$ 可能等于某个 $x_n$，因为 $0.999\dots=1.000\dots$。
D. 把 $e_n$ 改取 $9-d_{nn}$ 也能避开全部歧义。

> **答案：A**。规范展开排除 $0.4999\dots=0.5000\dots$ 这类同数异写；$y$ 的每位是 5 或 6，本身也是规范展开，所以对每个 $n$，第 $n$ 位不同就保证 $y\ne x_n$。B 的反例：$0.5000\dots$ 与 $0.4999\dots$ 第一位不同却是同一个数；C、D 都把 $9/0$ 歧义引了回来。
> **常见错法**：只写“逐位不同故不相等”而不提规范展开；或者为了省事直接取 $e_n=9-d_{nn}$，当原数位为 0 或 9 时新数位变成 9 或 0，可能碰上末尾全 9 的另一种写法。

**练习 3**（可数个可数集的并）　对 $i=1,2,\dots$，令 $A_i=\{i\cdot2^{-j}:j\in\mathbb{Z}^+\}$，则 $\bigcup_{i\ge1}A_i$ 的基数是：
A. 有限（等于 1）
B. 可数无限（$\aleph_0$）
C. 不可数（连续统）
D. 不能确定，依赖 $i$ 的取值

> **答案：B**。每个 $A_i$ 可数，可数个可数无限集的并仍可数（本题每个 $A_i$ 都无限）；它包含 $A_1=\{1/2,1/4,1/8,\dots\}$ 的全部项，故无限，于是基数为 $\aleph_0$。把 $(i,j)$ 按 $i+j$ 对角线列出再对重复的 $i\cdot2^{-j}$ 去重，就得到无重复的完整列表。
> **常见错法**：看到“无穷多个无限集”就选 C；可数个可数无限集的并仍可数，$\mathbb{R}$ 不可数是靠不可数个单点集并起来的。

**练习 4**（15.3 的 $f$ 与 $R$）　在 2021F Q6(d) 的构造中，$f:\mathbb{Q}\to\mathbb{Z}$ 定义为 $f(0)=0$，$f(1)=1$，$x<0$ 时 $f(x)=-f(-x)$，$x>0$ 且 $x\ne1$ 时按唯一分解 $x=\prod p_i^{n_i}$ 令 $f(x)=\prod p_i^{m_i}$，其中 $n_i>0$ 时 $m_i=2n_i$，$n_i<0$ 时 $m_i=-2n_i-1$；$R(x,y)\iff P(f(x),f(y))$，$P$ 是 $\mathbb{Z}$ 上的良序。下列哪项正确？
A. $f(2/3)=18$，$f(1/6)=6$
B. $f(2/3)=12$，$f(1/6)=6$，但 $5$ 没有原像，所以 $f$ 不是满射
C. $f(2/3)=12$，且 $R$ 与通常大小同向，所以 $\{1/2,1/3\}$ 的 $R$-最小元是 $1/3$
D. $f(2/3)=12$，$f(1/6)=6$，$f(3/2)=18$，$f(-2)=-4$，且 $\{1/2,1/3\}$ 的 $R$-最小元是 $1/2$

> **答案：D**。$2/3=2^1 3^{-1}$，指数 $1,-1$ 分别映成 $2,1$，故 $f(2/3)=2^2 3^1=12$；$1/6=2^{-1}3^{-1}$ 得 $2^1 3^1=6$；$3/2=2^{-1}3^1$ 得 $2^1 3^2=18$；$f(-2)=-f(2)=-4$。又 $f(1/2)=2$、$f(1/3)=3$，$P(2,3)$ 成立，所以 $R$-最小元是 $1/2$。
> **常见错法**：把正指数的规则 $m=2n$ 与负指数规则 $m=-2n-1$ 弄反（会算错 $2/3$ 中素因子 3 的指数）；看到 $5$ 是奇数就以为没有原像——$5$ 的原像是 $1/5$（负指数 $-1$ 映成奇数 $1$）；误以为 $R$ 保通常序，忘了 $f(1/3)=3>2=f(1/2)$。

## 六个坑

1. **拿“都是无限”或真子集当等势证据**：无限集不能数个数，$\mathbb{Z}^+\subsetneq\mathbb{Z}$ 却等势，$\mathbb{Q}\subsetneq\mathbb{R}$ 却不等势；判等势只认双射，判不可数只认“不存在满射 $\mathbb{Z}^+\to A$”（LN13 p.4、8）。
2. **只写映射不验三件事**：15.1 的 12 分里落点、单射、满射都要写；15.3 的 $f$ 要分别验单射与满射，再逐条验 $R$ 的四条；只写公式不验证是最大失分点（题型大全 15.1、15.3）。
3. **把“可数”的口径和“满射=双射”混掉**：LN13 p.4 的可数只指与 $\mathbb{Z}^+$ 等势，题型大全口径才把有限集额外算入；p.7 的 $\mathbb{Z}^+\to\mathbb{Z}\times\mathbb{Z}\to\mathbb{Q}$ 只是满射，$(1,2)$ 与 $(2,4)$ 都到 $1/2$，不首次出现去重就没有双射（LN13 p.4、6–7）。
4. **对角线不处理 $0.999\dots=1.000\dots$**：要么先固定规范展开并用 $e_n\in\{5,6\}$；课件的例子（$0.214217\dots$ 逐位改成 $0.769762\dots$，这 6 位恰为每位 $+5\bmod 10$）也可用，但新数位可能从某处起全为 $9$，必须先改写成规范展开再比较，考场上直接用 $e_n\in\{5,6\}$ 更稳（LN13 p.8；※）。
5. **15.3 把 $f$ 当成保序映射或漏掉 0、1**：$f(1/3)=3>2=f(1/2)$，$R$ 不保通常大小；$0,1$ 没有正素因子分解，必须单独定义，负数靠 $f(-x)=-f(x)$，否则 $f$ 不是 $\mathbb{Q}\to\mathbb{Z}$ 的全函数（题型大全 15.3）。
6. **15.2(b) 只做 $B_m$ 或忘了“恰好一对”**：$B_m$ 只保证前 $m$ 个距离，最终要取 $B=\bigcup_m B_m$；坏点要排完到旧点距离 $d_{m+1}$、等于旧距离、以及垂直平分线三类；题干用 $\mathbb{Q}^2$ 就不能改用 $\mathbb{R}^2$（题型大全 15.2 补全）。

## 术语对照 Glossary

| 中文 | English | 一句话定义 |
|---|---|---|
| 基数 | cardinality | 度量集合元素个数的数，无限集的基数由等势类决定（LN13 p.3–4） |
| 有限集 | finite set | 与 $\{1,\dots,n\}$ 等势的集合（※ 标准定义；LN13 p.3 的有限基数例子） |
| 无限集 | infinite set | 不与任何 $\{1,\dots,n\}$ 等势的集合 |
| 等势 | equinumerous | 两集合之间存在双射，记 $\lvert A\rvert=\lvert B\rvert$ |
| 单射 | injection | 不同输入给不同输出的映射 |
| 满射 | surjection | 目标集合中每个元素都有原像的映射 |
| 双射 | bijection | 既单射又满射的映射，用来见证等势 |
| 可数 | countable | LN13 口径：与 $\mathbb{Z}^+$ 等势的集合 |
| 不可数 | uncountable | 不与 $\mathbb{Z}^+$ 等势的无限集 |
| 阿列夫零 | aleph-zero | 正整数集的基数 $\aleph_0$，也是 $\mathbb{Z}$、$\mathbb{Q}$ 的基数 |
| 对角线枚举 | diagonal enumeration | 按 $r+c$ 分组逐条访问网格中有限个格子的枚举 |
| 配对函数 | pairing function | 用 $\Phi(r,c)=\frac{(r+c-2)(r+c-1)}{2}+c$ 给整数对编号的双射 |
| 去重 | deduplication | 在满射列表里只保留每个值第一次出现，得到双射 |
| Cantor 对角线论证 | Cantor's diagonal argument | 在列表的对角位取反，造出不在列表中的对象 |
| 规范展开 | canonical decimal expansion | 统一取不末尾全 9 的十进制写法，保证同数同展开 |
| Cantor 定理 | Cantor's theorem | 任意集合 $S$ 与其幂集都有 $\lvert\operatorname{pow}(S)\rvert>\lvert S\rvert$ |
| 幂集 | power set | 由 $S$ 的全部子集组成的集合 $\operatorname{pow}(S)$ |
| 连续统基数 | continuum cardinality | 实数集的基数 $2^{\aleph_0}$ |
| 无穷 0-1 串 | infinite binary sequence | 函数 $\mathbb{Z}^+\to\{0,1\}$，全体构成不可数集 $\{0,1\}^\infty$ |
| 可计算函数 | computable function | 存在某段程序能对每个输入算出其值的函数 |
| 不可计算函数 | non-computable function | 不存在任何程序能计算其值的函数 |
| 良序 | well-order | 每个非空子集都有最小元的关系 |
| 序的搬运 | transport of order | 用双射 $f$ 定义 $R(x,y)\iff P(f(x),f(y))$ 把良序从 $\mathbb{Z}$ 搬到 $\mathbb{Q}$ |
| 有理参数化 | rational parametrization | 用 $k\in\mathbb{Q}$ 给出单位圆除 $(-1,0)$ 外全部有理点的公式 |
| 唯一分解 | unique prime factorization | 正整数写成素数幂乘积且指数唯一，用于定义 $f$ 并验单射 |

## 与其他章的联系

- **← Ch02 集合与幂集**：幂集与基数记号来自集合章，单射/满射/双射的语言来自 LN12《Counting by Mapping》p.7–9 的映射语言（不是 Ch12 的树章）；本章把“配对”从有限计数搬到无限集（LN13 p.3–4；LN12 p.7–9）。
- **↔ Ch08 双计数 / Ch09 鸽巢**：计数章靠“两种方式数同一个量”求值，本章只造双射、不数数；接口是“有限双射直接给出 $\lvert A\rvert=\lvert B\rvert$，无限双射给出等势”，不要用有限计数公式去数无限集（LN12 p.9；※）。
- **↔ Ch04 数学归纳法 / LN4.2 良序原理**：15.2(b) 的 $B_m$ 构造是对 $m$ 归纳，归纳步证“坏点有限、好点存在”；15.3 用 WOP 保证 $\mathbb{Z}$ 上 $P$ 的最小元存在（题型大全 15.2–15.3；LN4.2 p.22–23）。
- **↔ Ch06 唯一分解 / Ch03 谓词与序**：15.3 的 $f$ 用正整数唯一分解定义指数映射，并把 $\mathbb{Z}$ 上的良序 $P$ 搬到 $\mathbb{Q}$；不重复 Ch06 的带余除法与 Ch03 的命题等价演算（题型大全 15.3；题型大全 03.2）。
- **— Ch13 着色与平面图（无关接口）**：四色定理与色数不调用基数；两章唯一共性是“无限与有限要分开处理”，本章不重复图论（※ 对照 LN10）。
- **→ 可计算性后话**：LN13 p.10 只到“程序可数、函数不可数 $\Rightarrow$ 存在不可计算函数”；停机问题、不可判定性与连续统假设独立于 ZFC 都超出课件，只留一句结论，不考（LN13 p.10；※）。

> **本章的地位**：Ch15 把 LN12 p.7–9 的映射语言升级为“无限集比大小”，并用一条对角线贯穿实数不可数、Cantor 定理与不可计算函数；题型大全 15 只有 3 题 20 分，但三题全是显式构造，模板必须能默写（题型大全 15）。

> **文末说明**：页码按 `_notes_work/text/lecture/` 的 PDF 页计（`LN13 p.7` 为 LN13 第 7 页；LN13 共 11 页）；`※` 标出 LN13 未展开、由标准数学或题型大全直接可得的补全，主要是区间等势、可数并、$0.999\dots$ 规范展开、停机问题与 CH。本课题无对应 Tutorial，不引教程页码；LN12 p.7–9 只作映射语言接口，LN4.2 p.22–23 只作良序先修。真题页码/分值按题型大全 15：2023F Q5（12 分，p.3–p.4）、2022Sum Q7（4 分，p.5–p.6）、2021F Q6(d)（4 分，p.5–p.6）；lead 提示里的 2024F Q5、2022F Q5、2023F Q4 不属本章。口径差异：LN13 p.4 只把与 $\mathbb{Z}^+$ 等势的集合叫可数，题型大全把有限集也算“可数”，本章按 LN13 并在 1.3 说明。
