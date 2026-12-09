---
title: 04 数学归纳法（Mathematical Induction）
---

# 04 数学归纳法

> **真题分布**：2025F Q2(16 分，p02)、2024F Q3(a)(8 分，p02)、2022Sum Q3(16 分，p02–03)、2023S Q5(12 分，p03)、2022F Q4(12 分，p03)、2021F Q5(c)(4 分，p04) —— 共 6 题 68 分；另 2022Sum Q5(16 分，p04) 的主归属是第 12 章题型 12.2，本章 04.4 只借用其归纳骨架，不计入 68 分。
> **考频**：★★★★★（7 套卷有 6 套出归纳题，共 7 道；2023F 未考，其余每套至少一道，是证明题的第一工具）

> **一句话**：卷面从不问“什么是归纳法”，只给一个带 $n$ 的等式、一个递归定义的数组、一堆盘子或一张图，要你把“$k$ 成立 $\Rightarrow$ $k+1$ 成立”这一步真正写出来。

## 这个课题在考什么

命题逻辑之后，证明只剩三条路：直接证明、反证、归纳。Final 不单独考“叙述归纳原理”，而是把归纳藏进一个具体对象，让考生自己找变量。2025F 把它放在第 2 题，16 分，是整卷第一道证明题；2023S、2022F 各 12 分；2021F 只在最后一小问给 4 分。分值跨度大，答题骨架却完全一样。

卷面给出的对象有四类。第一类是自然数上的等式或正性命题，如 $1+3+\cdots+(2n-1)=n^2$、$a_n>0$。第二类是递归定义的组合对象，如 Gray 码数组 $S_n$，要证它覆盖全部位串、相邻只差一位。第三类是递归定义的游戏过程，如四柱 Hanoi 的 $T_n$，要证“存在一种走法不超过 $T_n$ 步”。第四类是图参数，如树的两种定义、多重图的度序列，要对 $|V|$ 或度和归纳。

四类对象的差别只在“拆一步”的动作：等式多一项，串多一位，树少一片叶，图少一条边，盘子分成两批。归纳假设的写法则由“这一步要用到几个前面的情形”决定：只用一个写简单归纳，用到一串写强归纳，用到“所有更小的结构”写结构归纳。

知识体系里的位置：第 03 章的良序原理给强归纳提供合法性；本章负责“证命题对一切 $n$ 成立”；第 05 章接手“把递推解成闭式”。同一个求和恒等式也能用第 08 章的双计数证，两条路线卷面都接受；但题干若写 “Show by induction”，就必须按本章骨架写。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Show that $1+3+\cdots+(2n-1)=n^2$ | 对 $n$ 归纳，把 $n=k+1$ 的和拆成“$n=k$ 的和 + 新项” | 16 |
| Show that $a_n>0$ for a second-order recurrence | 验两个基例，假设覆盖 $k$ 与 $k-1$ | 8 |
| $S_n$ recursively defined; prove it contains all strings | 对 $n$ 归纳，按首位 $0/1$ 分成两块 | 16 |
| 4-pole Hanoi, show at most $T_n$ moves | 强归纳，先移动 $z$ 个盘 | 12 |
| Two definitions of a tree are equivalent | 引入“连通无环”作桥，对 $\lvert V\rvert$ 归纳 | 16 |
| $a_n=\lvert a_{n-1}-a_{n-2}\rvert$ is nonzero | 最小反例 + 下降归纳 | 12 |
| Degree sequence of a loopless multigraph | 对度和归纳，每次削去两个最大度 | 4 |

**与其它章节的接口**：第 03 章《谓词逻辑与序关系》的良序原理是强归纳的底座；第 05 章《递归定义与递推关系》接 04.1 的 $a_n$ 与 04.3 的 $T_n$，求闭式；第 08 章《双计数与组合恒等式》给求和恒等式提供第二条证明路线；第 11 章《图的基本概念与度序列》与第 12 章《树与连通性》使用 04.4、04.6 的“对 $\lvert V\rvert$ / 度和归纳”。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 归纳法三要素 | 基例 $P(n_0)$、归纳假设 $P(k)$、归纳步 $P(k)\Rightarrow P(k+1)$ | 三样缺一，证明不完整 |
| 2 | 简单归纳（simple induction） | 只假设 $P(k)$，证 $P(k+1)$ | 2025F Q2 的和式 |
| 3 | 强归纳（strong induction） | 假设 $P(j)$ 对一切 $n_0\le j\le k$ 成立，证 $P(k+1)$；与简单归纳等价 | 2023S Q5、2024F Q3(a) |
| 4 | 良序原理（well-ordering principle） | 每个非空子集 $S\subseteq\mathbb{N}$ 有最小元；与强归纳等价 | 反证取“最小反例”，2022F Q4 |
| 5 | 结构归纳（structural induction） | 对递归定义的对象按构造规则归纳：基对象成立，每条构造规则保持性质 | 2022Sum Q3 的 $S_n$ |
| 6 | 归纳变量 | 选 $n$、串长、$\lvert V\rvert$ 或度和；必须是每步严格减少的量 | 04.4、04.6 的关键 |
| 7 | 双初值 | 二阶递推 $a_{n+2}=f(a_{n+1},a_n)$ 要验 $n=0,1$ 两个基例 | 2024F Q3(a) |
| 8 | 加强归纳假设 | 原命题 $P(n)$ 不够强时，改证更强的 $P'(n)$，使归纳步走得通，再由 $P'$ 推出 $P$ | 04.6 的“偶数度和 + 最大度不超过其余和” |
| 9 | 下降归纳（descent） | 固定反例 $n$，对 $k=n-1,n-2,\dots$ 往下推，直到与已知事实矛盾 | 2022F Q4 |
| 10 | 握手引理（handshaking lemma） | $\sum_{v\in V}\deg(v)=2\lvert E\rvert$；平均度 $=2\lvert E\rvert/\lvert V\rvert$ | 04.4 用它找叶子 |
| 11 | 三柱 Hanoi | $H_m=2H_{m-1}+1$，$H_1=1$，故 $H_m=2^m-1$ | 04.3 的中段搬运 |
| 12 | Gray 码与 Hamming 距离 | 相邻两个位串恰差一位；$S_n$ 恰有 $2^n$ 个串 | 04.2 的两问 |

最容易混的是四处。

第一处：强归纳与简单归纳的假设范围。2024F Q3(a) 的递推是二阶的，证 $a_{k+1}$ 要用 $a_k$ 与 $a_{k-1}$，所以假设必须写成“对 $0\le i\le k$ 全成立”，只写 $a_k>0$ 推不动。2023S Q5 更直接：$z$ 可以取 $1,\dots,k$ 中任意一个，假设必须覆盖所有 $T_z$。

第二处：结构归纳与“对 $n$ 归纳”的身份。Gray 码虽然由递归规则生成，官方仍对长度 $n$ 归纳，因为 $S_n$ 的“结构”就是串长。真正的结构归纳用于字符串、表达式、树这类有多个构造规则的对象；写 “structural induction” 之前，要能说出归纳的是哪条构造规则。

第三处：下降归纳不是对 $n$ 的强归纳。2022F Q4 固定一个反例 $n$，然后让下标从 $n-1$ 往下走；方向与通常归纳相反。把它写成 “strong induction on $n$” 会被扣表述分，准确写法是 “infinite descent” 或 “backward induction”。

第四处：归纳假设必须“能用”。2021F Q5(c) 把两个最大度各减 1 后，序列不再按升序排列；直接写 “by induction” 是逻辑跳跃，要先按多重集重新排序，再套假设。

> **本章口诀**：基例先验，假设写全；一步不够就上强归纳，假设太弱就加强命题。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. **圈变量**：题干里哪个量在递归？$n$、串长、$\lvert V\rvert$、度和。把它记作 $k$，写清楚取值范围。
2. **写命题**：$P(k)$ 要带范围（$k\ge 1$ 或 $k\ge 0$），把“对所有”写进命题，不要留到结论句。
3. **验基**：一阶递推验 1 个基例，二阶验 2 个；$n=1$ 与 $n=0$ 不能混。
4. **写假设**：简单归纳写 “Assume $P(k)$”；强归纳写 “Assume $P(j)$ for all $j\le k$”；结构归纳写 “Assume every object of size $k$ satisfies …”。
5. **拆一步**：把 $k+1$ 的对象拆成“一个 $k$ 的对象 + 一块”：求和多一项、串多一位、树少一片叶、图少一条边、盘子分两批。
6. **用假设收口**：把拆出来的 $k$ 部分替换成闭式或性质，剩下的是纯代数；代数要写到最后一行。
7. **声明**：写 “By induction, $P(n)$ holds for all $n\ge n_0$.” 证明题不能只停在代数式上。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| Show that $1+3+\cdots+(2n-1)=n^2$ | 04.1 | 对 $n$ 归纳，新项是 $2k+1$ | 题型 04.1 |
| Show that $a_n>0$ for a second-order recurrence | 04.1 | 验两个基例，假设覆盖 $k$ 与 $k-1$ | 题型 04.1 |
| $S_n$ recursively defined; prove it contains all strings | 04.2 | 对 $n$ 归纳，按首位 $0/1$ 分块 | 题型 04.2 |
| Each string differs from its neighbors in at most one bit | 04.2 | 块内继承 + 接缝两处 | 题型 04.2 |
| 4-pole Hanoi, at most $T_n$ moves | 04.3 | 强归纳，先移动 $z$ 个盘 | 题型 04.3 |
| Two definitions of a tree are equivalent | 04.4 | 引入“连通无环”作桥，对 $\lvert V\rvert$ 归纳 | 题型 04.4 |
| $a_n=\lvert a_{n-1}-a_{n-2}\rvert$ is nonzero | 04.5 | 最小反例 + 下降归纳 | 题型 04.5 |
| Degree sequence of a loopless multigraph | 04.6 | 对度和归纳，削两个最大度 | 题型 04.6 |

---

## 题型 04.1 求和恒等式与正性命题的简单归纳

### 识别特征

- 题干出现 “Show that $1+3+\cdots+(2n-1)=n^2$” 或 “Show that $a_n>0$ for every integer $n\ge 0$”。
- 目标是等式或不等式，左边是求和结构或递推定义；$n$ 是唯一的自由变量。
- 16 分或 8 分，通常排在卷首；基例与归纳步各占一半分。

### 原题

> **来源**：2025F Q2（16 分）· PDF p02

> 2. (16 points) Let $n$ be a positive integer. Show that
>
> $$1+3+\cdots+(2n-1)=n^2.$$

> **来源**：2024F Q3(a)（8 分）· PDF p02

（b）（c）见第 05 章《递归定义与递推关系》题型 05.3。

> 3. (24 points) The sequence $\{a_n\}$, $n\ge 0$ satisfies $a_{n+2}=\sqrt{a_{n+1}a_n}$ for all integers $n\ge 0$. Let $a_0,a_1>0$.
>
> (a) (8 points) Show that $a_n>0$ for every integer $n\ge 0$.
>
> (b) (8 points) Let $b_n=\log a_n$ for all integers $n\ge 0$, where $\log$ denotes the logarithm function with base 2. Show that $b_{n+2}=\frac12 b_{n+1}+\frac12 b_n$ for all integers $n\ge 0$.
>
> (c) (8 points) Given $a_0=1$, $a_1=2$, find a closed-form expression of $a_n$, $n\ge 0$.

### 官方答案

2025F Q2：

We use induction. The base case is true as $1=1^2$. Assume the equation for $n=k$. Then for $n=k+1$,

$$\mathrm{LHS}=(1+3+\cdots+2k-1)+2k+1=k^2+2k+1=(k+1)^2=\mathrm{RHS}.$$

By induction the equation holds for all positive integers.

2024F Q3(a)：

(a) We prove this by induction. The base case is $a_0,a_1>0$. Assume that for some $k\in\mathbb{Z}^+$, $k\ge 2$, $a_i>0$ for any $0\le i\le k$, $i\in\mathbb{Z}^*$. Then for $a_{k+1}=\sqrt{a_k a_{k-1}}$, from the induction assumption we know that $a_k,a_{k-1}>0$, which concludes $a_{k+1}>0$. Therefore $a_n>0$ for every $n\in\mathbb{Z}^+$.

### 解题步骤

**A. 求和恒等式（2025F Q2）**

1. **定变量**：命题是 $P(n)$：$1+3+\cdots+(2n-1)=n^2$，$n\ge 1$。
2. **验基**：$n=1$ 时左边 $=1$，右边 $=1^2=1$，成立。
3. **写假设**：Assume $P(k)$，即 $1+3+\cdots+(2k-1)=k^2$。
4. **拆 $k+1$**：$n=k+1$ 时，左边的最后一项是 $2(k+1)-1=2k+1$，故
   $$\mathrm{LHS}=(1+3+\cdots+(2k-1))+(2k+1).$$
5. **代假设**：括号内整段换成 $k^2$，得 $k^2+2k+1$。
6. **配平方**：$k^2+2k+1=(k+1)^2$，正是 $P(k+1)$ 的右边。
7. **收口**：写 “By induction, the equation holds for all positive integers.”

**B. 正性命题（2024F Q3(a)）**

1. **定变量**：$P(n)$：$a_n>0$，$n\ge 0$。这是二阶递推，$a_{n+2}$ 依赖前两项。
2. **验两个基例**：$a_0>0$、$a_1>0$ 是题设；两个都要写，不能只写 $a_0$。
3. **写强假设**：Assume $a_i>0$ for all $0\le i\le k$（$k\ge 1$）。
4. **拆 $k+1$**：由递推式 $a_{k+1}=\sqrt{a_k a_{k-1}}$（把 $n=k-1$ 代入 $a_{n+2}=\sqrt{a_{n+1}a_n}$）。
5. **用假设**：$a_k>0$ 与 $a_{k-1}>0$，乘积为正，开方仍为正，故 $a_{k+1}>0$。
6. **收口**：两个基例加归纳步，覆盖全部 $n\ge 0$。

同一副骨架在两问里的替换点如下。写答卷时先填这张表，再展开代数，能避免把两问的假设写混。

| 环节 | 2025F Q2（等式） | 2024F Q3(a)（正性） |
|---|---|---|
| 基例 | $1=1^2$，一个就够 | $a_0>0$ 且 $a_1>0$，两个 |
| 假设 | 只假设 $P(k)$ | 假设 $P(0),\dots,P(k)$ 一整段 |
| 拆一步 | 和式末尾添 $2k+1$ | 根号内是两个前驱 $a_k,a_{k-1}$ |
| 收口 | 配成 $(k+1)^2$ | 正数之积为正，开方仍正 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| Base case is true as $1=1^2$ | 基例取 $n=1$，与题干 “positive integer” 对齐 | 写 $n=0$ 虽也不错，但题干从 1 开始，多验无益 |
| Assume the equation for $n=k$ | 简单归纳只假设一个 $k$ | 本题归纳步只用 $k^2$，不需要强归纳 |
| $(1+3+\cdots+2k-1)+2k+1$ | 把 $n=k+1$ 的和拆成“$n=k$ 的和 + 新项” | 新项是 $2(k+1)-1=2k+1$，不是 $2k-1$ |
| $=k^2+2k+1$ | 用假设替换整段和，不逐项相加 | 16 分题逐项加会超时，也容易错 |
| $=(k+1)^2=\mathrm{RHS}$ | 配成完全平方，落到 $P(k+1)$ 的右边 | 停在 $k^2+2k+1$ 会被判“未化到目标形式” |
| By induction … all positive integers | 收口句必须显式写 | 只写一串等式，阅卷可判“未完成证明” |
| base case $a_0,a_1>0$ | 二阶递推要两个基例 | 只验 $a_0$，$a_1$ 没有依据 |
| Assume $a_i>0$ for $0\le i\le k$ | 假设覆盖 $a_k$ 与 $a_{k-1}$ 两个前驱 | 只写 $a_k>0$ 推不出 $a_{k+1}>0$ |
| $a_{k+1}=\sqrt{a_k a_{k-1}}$ | 用递推式，不是直接算数值 | 直接算会把 $\sqrt2$ 的近似值带进证明 |

> **验证**：`_final_work/verify/ch04-induction.py` 对 $n=1..1000$ 复算 $\sum_{i=1}^n(2i-1)=n^2$ 与归纳步 $k^2+(2k+1)=(k+1)^2$，并用 60 位 Decimal 对 $(a_0,a_1)=(1,2)$ 与 $(0.3,7.1)$ 迭代 $n=0..500$ 检查 $a_n>0$。输出 `[ok] 2025F Q2: sum(2i-1)=n^2 for n=1..1000; step k^2+(2k+1)=(k+1)^2 for k=1..1000`、`[ok] 2024F Q3(a): ... positive for n=0..500 ... min=1.000000`。

### 易错点

1. **只验基例就写 “by induction”**。基例只证明 $P(1)$，没有归纳步就没有“对所有 $n$”。防法：答题纸先写 “Base” 再写 “Assume” 再写 “Step”，三个词都出现。
2. **新项写错**。$n=k+1$ 时最后一项是 $2(k+1)-1=2k+1$，常被写成 $2k-1$ 或 $2k+3$。防法：把 $n=k+1$ 代入通项，不凭记忆。
3. **二阶递推只验一个基例**。2024F Q3(a) 的递推用到 $a_{k-1}$，$k=1$ 时下标到 $a_0$，所以 $a_0,a_1$ 都必须是基例。防法：看递推式跨几步，就验几个初值。
4. **假设写得太窄**。写成 “Assume $a_k>0$” 后，$a_{k+1}=\sqrt{a_k a_{k-1}}$ 里的 $a_{k-1}$ 无依据。防法：把归纳步要用的每个前驱都写进假设。
5. **把 $a_n>0$ 与 $a_n\ge0$ 混写**。开方后可能为 $0$ 只有当某个 $a_i=0$；题设 $a_0,a_1>0$ 且归纳步保持严格正，结论必须是 $>0$。
6. **用数值验证代替证明**。算出前几项为正不是证明；数值只用于检查代数，不写进答卷。

### 变体

- **平方和**：$\sum_{i=1}^n i^2=\frac{n(n+1)(2n+1)}{6}$。归纳步要加 $(k+1)^2$，通分后化到 $\frac{(k+1)(k+2)(2k+3)}{6}$；比本题多一步代数。
- **立方和**：$\sum_{i=1}^n i^3=\left(\frac{n(n+1)}{2}\right)^2$，即 $1^3+\cdots+n^3=(1+\cdots+n)^2$。基例 $n=1$，归纳步用平方差。
- **不等式**：$2^n>n$ 对 $n\ge1$；$n!>2^n$ 对 $n\ge4$。基例从 $n=4$ 起，归纳步是乘以 $\frac{k+1}{2}>1$。
- **2024F Q3(b)(c)**：取对数把乘积递推变成 $b_{n+2}=\frac12b_{n+1}+\frac12b_n$，再用特征方程求闭式；见第 05 章题型 05.3。本节只负责 (a) 的正性。
- **同一恒等式的另一条路**：$\sum_{k=1}^n k\binom{n}{k}=n2^{n-1}$ 在 2022Sum Q4 用双计数证，属第 08 章题型 08.2；题干没有 “by induction” 时，双计数通常更短。

---

## 题型 04.2 结构归纳与 Gray 码

### 识别特征

- 题干先递归定义一族对象 $S_n$（数组、串集合、树），再问两条性质：覆盖全部、相邻差多少。
- 两问合起来 16 分：(a) 证“一个不漏”，(b) 证“相邻只差一位、首尾也只差一位”。
- 常出现在卷面第 3 题；构造本身给出算法，证明是对构造的归纳。

### 原题

> **来源**：2022Sum Q3（16 分）· PDF p02–03

> 3. (16 points) For a list $A$ denote by $A^{rev}$ the reversed list. We recursively define arrays $S_n$ as follows. Let $S_1=[0,1]$ be an array of binary strings of length 1. Define
>
> $$S_{n+1}=(S_n\text{ with }0\text{ added before each string})\cup(S_n^{rev}\text{ with }1\text{ added before each string}).$$
>
> For example,
>
> $$S_2=[00,01,11,10],\qquad S_3=[000,001,011,010,110,111,101,100].$$
>
> (a) Prove that $S_n$ contains all binary strings of length $n$.
>
> (b) Prove that each string from $S_n$ differs from its neighbors in at most one bit, and that the first and the last string in $S_n$ also differ in exactly one bit.

### 官方答案

Part (a) We use induction. Base: $S_1$ contains all strings of length 1. Step: assume $S_n$ contains all binary strings of length $n$. Then adding 1 before them will give all binary strings of length $n+1$ that start with 1. Adding 0 will give all binary strings of length $n+1$ that start with 0, but their union is all binary strings of length $n+1$.

Part (b) We use induction. Base: the claim is true for $S_1$. Step: assume the claim is true for $S_n$. Then neighbors within $S_n$ with 0 added before each string also differ by at most one bit. Reversing an array doesn't violate the property hence reversing and adding 1 before each string also keeps the property. We are only left to check two cases: that strings on positions $2^n$ and $2^n+1$ differ by exactly one bit and that strings on positions $1$ and $2^{n+1}$ differ by exactly one bit. But we can easily see that string on position 1 is $00\ldots0$, string on position $2^{n+1}$ is $100\ldots0$, string on position $2^n$ is $0100\ldots0$, and string on position $2^n+1$ is $1100\ldots0$. Hence we have proven the step.

> **补全**：官方的端点公式只列了四个串的写法，没有证明。$n=1$ 时 $\text{first}(S_1)=0$、$\text{last}(S_1)=1$；若 $\text{first}(S_n)=0^n$、$\text{last}(S_n)=10^{n-1}$，则 $\text{first}(S_{n+1})=0\,\text{first}(S_n)=0^{n+1}$，$\text{last}(S_{n+1})=1\,\text{last}(S_n^{rev})=1\,\text{first}(S_n)=10^n$。这条端点引理与 (b) 一起归纳，不能当成显然。

### 解题步骤

**先读懂构造**：$S_{n+1}$ 是两块拼接。第一块把 $S_n$ 的每个串前面加 0，顺序不变；第二块把 $S_n$ 的列表倒序，每个串前面加 1。$A^{rev}$ 倒的是列表顺序，不是串内部的位序，这一点看 $S_2=[00,01,11,10]$ 即可确认。

题给的三层构造可以排成一张表，接缝的位置一眼可见：

| $n$ | $S_n$ | 首项 | 末项 | 串数 |
|---|---|---|---|---|
| 1 | $[0,1]$ | $0$ | $1$ | 2 |
| 2 | $[00,01,11,10]$ | $00$ | $10$ | 4 |
| 3 | $[000,001,011,010,110,111,101,100]$ | $000$ | $100$ | 8 |

接缝在第 $2^n$ 与第 $2^n+1$ 项之间：$S_2$ 的 $01$ 与 $11$ 差首位，$S_3$ 的 $010$ 与 $110$ 也差首位。首尾则是 $0^n$ 与 $10^{n-1}$，同样只差首位。两块内部由归纳假设继承，真正要新算的只有这两处。

**(a) 覆盖全部**

1. **基例**：$n=1$，$S_1=[0,1]$ 恰含两个长度为 1 的串。
2. **假设**：$S_n$ 含全部 $2^n$ 个长度为 $n$ 的串。
3. **任取**一个长度为 $n+1$ 的串 $w$，看首位。
   - 若 $w=0u$，则 $u$ 长度为 $n$，由假设 $u\in S_n$，故 $w$ 在第一块。
   - 若 $w=1u$，则 $u\in S_n$；列表 $S_n^{rev}$ 与 $S_n$ 含相同的串，只是顺序相反，故 $u\in S_n^{rev}$，$w$ 在第二块。
4. **收口**：两块合起来含全部 $2^{n+1}$ 个串；又每块各有 $2^n$ 个串，总数为 $2^{n+1}$，所以 $S_{n+1}$ 不重不漏。
5. 由归纳，$S_n$ 对一切 $n\ge1$ 覆盖全部位串。

**(b) 相邻与首尾**

先把两个“端点”算出来。对 $n$ 归纳可同时证明：

$$\text{first}(S_n)=00\ldots0=0^n,\qquad \text{last}(S_n)=10\ldots0=10^{n-1}.$$

基例 $n=1$：first $=0$，last $=1$，成立。归纳步：$\text{first}(S_{n+1})=0\,\text{first}(S_n)=0^{n+1}$；$\text{last}(S_{n+1})=1\,\text{last}(S_n^{rev})=1\,\text{first}(S_n)=10^n$。

1. **基例**：$S_1=[0,1]$，相邻两个串差一位，首尾也差一位。
2. **假设**：$S_n$ 满足 (b) 的两条性质。
3. **块内（第一块）**：相邻项是 $0x$ 与 $0y$，$x,y$ 在 $S_n$ 中相邻，由假设 $x,y$ 至多差一位，故 $0x,0y$ 也至多差一位。
4. **块内（第二块）**：相邻项是 $1x^{rev}$ 与 $1y^{rev}$，其中 $x,y$ 在 $S_n$ 中相邻；倒序不改变“差几位”，仍至多差一位。
5. **接缝**：第一块末项是 $0\,\text{last}(S_n)=010^{n-1}$，第二块首项是 $1\,\text{last}(S_n)=110^{n-1}$，两者只在第一位不同。
6. **首尾**：$0^{n+1}$ 与 $1\,\text{last}(S_n^{rev})=10^n$ 只在第一位不同。
7. **收口**：块内、接缝、首尾三类相邻关系都检查过，故 $S_{n+1}$ 满足 (b)。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| Base: $S_1$ contains all strings of length 1 | 基例是最小的递归对象 | $S_0$ 未定义，不能拿空串当基例 |
| Assume $S_n$ contains all … | 归纳假设是“集合相等”，不是“个数相等” | 只证个数 $2^n$ 不能推出覆盖全部 |
| Adding 1 before them gives all strings that start with 1 | $S_n^{rev}$ 与 $S_n$ 集合相同 | 若误以为 $A^{rev}$ 是逐串反转，这一步会写错 |
| Adding 0 … union is all … | 按首位 $0/1$ 分块，穷尽所有串 | 不按首位分，无法保证“一个不漏” |
| Reversing an array doesn't violate the property | 倒序只改相邻对的顺序，不改“差几位” | 逐串反转会改变 Hamming 距离，不能混 |
| Positions $2^n$ and $2^n+1$ | 接缝处第一块末项与第二块首项 | 这是 (b) 唯一需要新算的地方 |
| Position 1 … position $2^{n+1}$ | 首尾跨两块，用端点公式 | 只证相邻不证首尾，会漏掉题干的第二个断言 |
| $0100\ldots0$ 与 $1100\ldots0$ | $0\,\text{last}(S_n)$ 与 $1\,\text{last}(S_n)$ | 端点公式不先证，这两个串的写法没有依据 |

> **验证**：`_final_work/verify/ch04-induction.py` 生成 $S_n$（$n=1..12$），检查串数 $=2^n$、集合等于全部位串、相邻 Hamming 距离 $=1$、首尾 Hamming 距离 $=1$。输出 `[ok] 2022Sum Q3: S_n (n=1..12) covers all 2^n strings; adjacent + first/last Hamming distance = 1`。

### 易错点

1. **把 $A^{rev}$ 理解成“每个串内部反转”**。题目定义的是列表倒序；若逐串反转，$S_2$ 会变成 $[00,10,11,01]$，与题给例子不符。防法：先用题给 $S_2,S_3$ 核对构造。
2. **只证 (a) 不证 (b) 的接缝**。块内性质由假设继承，接缝是唯一的新情况；漏掉接缝，8 分只剩一半。
3. **忘记首尾那一条**。题干用 “and that” 把首尾单列，属于第二个断言；只证相邻不完整。
4. **用“$S_n$ 有 $2^n$ 个串”代替“覆盖全部”**。个数相同 + 无重复才等价于覆盖；本题两块不相交（首位不同），可以这样收口，但要写出来。
5. **端点公式不证就用**。$0100\ldots0$ 这类写法依赖 $\text{last}(S_n)=10^{n-1}$；不证明就引用，属于跳步。
6. **把“至多一位”写成“恰好一位”**。相邻两个串不同，故实际是恰好一位；但证明内部继承时只知“至多”，结论句再升级，顺序不能反。

### 变体

- **二元反射 Gray 码**：本题的 $S_n$ 就是 $n$ 位 Gray 码序列；$S_n$ 给出超立方体 $Q_n$ 的一条哈密顿路径，首尾也相邻则给出哈密顿回路。
- **三进制 Gray 码**：把“加 0 / 加 1”换成“加 0 / 加 1 / 加 2”，倒序规则要改成“相邻两块差一位”的循环顺序；证明结构相同，接缝处要检查两个边界。
- **只问个数**：How many strings does $S_n$ contain? 答 $2^n$，由每步翻倍即得，不必归纳。
- **递归定义的树**：$T_1$ 是单点，$T_{n+1}$ 由一个根接两棵 $T_n$；证 “$T_n$ 有 $2^n-1$ 个顶点、$2^{n-1}$ 个叶子”，是标准的结构归纳，和第 12 章题型 12.1 的树性质相接。
- **递归定义的表达式**：证 “每个表达式有奇数个符号” 之类，基对象 + 每条构造规则各验一次，是结构归纳的原型。

---

## 题型 04.3 强归纳与四柱 Hanoi

### 识别特征

- 题干给出递推定义的 $T_n=\min\{\cdots\}$，再问 “show that there is a way … with at most $T_n$ moves”。
- 场景是 Hanoi：三根或四根柱子，大盘不能压小盘；问上界，不问精确最小值。
- 12 分，证明里必须出现 “strong induction” 或等价的全覆盖假设。

### 原题

> **来源**：2023S Q5（12 分）· PDF p03

> 5. (12 points) Let $T_1=1$. For $k\in\mathbb{Z}^+$, let $T_{k+1}=\min\{2T_z+2^{k-z+1}-1\mid 1\le z\le k,\ z\in\mathbb{Z}^+\}$. Here $\min$ denotes the minimum element of the set.
>
> Suppose that you are playing the Tower of Hanoi with $n$ disks and 4 poles. Similar to the 3-pole case, in the starting configuration all disks are on pole 1 and the goal is to move all disks to pole 4. At any time a bigger disk cannot be placed on top of a smaller disk. Show that there is a way to achieve the target configuration with at most $T_n$ moves.

### 官方答案

We prove this by strong induction. The base case $n=1$ is immediate. Assume that we can complete $z$ disks in $T_z$ moves for $z\le k$. For $k+1$ disks, we can move $z$ disks to pole 2 using all 4 poles with $T_z$ moves, and then move the rest of the disks to pole 4 using 3 poles with $2^{k-z+1}-1$ moves, and then move the disks on pole 2 to pole 4 using $T_z$ moves. Because we could choose $z$ arbitrarily, we use at most $\min\{2T_z+2^{k-z+1}-1\mid 1\le z\le k,\ z\in\mathbb{Z}^+\}$ moves as we desired.

### 解题步骤

先记一个引理：三柱 Hanoi 搬 $m$ 个盘最少 $H_m=2^m-1$ 步。证明：$H_1=1$，且 $H_m=2H_{m-1}+1$（先把 $m-1$ 个盘移到中转柱，再移最大盘，再把 $m-1$ 个盘移回目标柱），解得 $H_m=2^m-1$。本题的中段搬运直接引用这个结论。

本题只证上界，不需要知道 $T_n$ 的闭式；但把前几项算出来，能看清四根柱比三根柱省在哪里：

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $T_n$（四柱） | 1 | 3 | 5 | 9 | 13 | 17 | 25 | 33 |
| $H_n=2^n-1$（三柱） | 1 | 3 | 7 | 15 | 31 | 63 | 127 | 255 |
| 省下的步数 | 0 | 0 | 2 | 6 | 18 | 46 | 102 | 222 |

$n\le2$ 时四柱没有优势，因为“留一根柱给中段”要求盘数至少能分成两批；从 $n=3$ 起，$T_n$ 明显小于 $H_n$。最优的 $z$ 随 $n$ 变化，没有一眼可见的规律，所以这条递推本身就被当作定义，而不是从闭式推出来的。

1. **定变量**：$P(n)$：$n$ 个盘、4 根柱，存在不超过 $T_n$ 步的走法。
2. **基例**：$n=1$，$T_1=1$，直接移到 pole 4，1 步。
3. **强假设**：Assume $P(z)$ holds for all $1\le z\le k$，即 $z$ 个盘可用 $T_z$ 步完成。
4. **拆 $k+1$**：固定一个 $z\in\{1,\dots,k\}$，分三段。
   - 第一段：把最上面的 $z$ 个盘从 pole 1 移到 pole 2，四根柱都可用，用 $T_z$ 步。
   - 第二段：把剩下的 $k+1-z$ 个盘从 pole 1 移到 pole 4。此时 pole 2 被 $z$ 个小盘占着，大盘不能压上去，只剩 pole 1、3、4 三根柱可用，用 $H_{k+1-z}=2^{k+1-z}-1=2^{k-z+1}-1$ 步。
   - 第三段：把 pole 2 上的 $z$ 个盘移到 pole 4，四根柱都可用，用 $T_z$ 步。
5. **合计**：总步数 $2T_z+2^{k-z+1}-1$。
6. **取 min**：$z$ 可在 $1,\dots,k$ 中任选，故存在一种走法不超过 $\min_z\{2T_z+2^{k-z+1}-1\}=T_{k+1}$。
7. **收口**：由强归纳，$P(n)$ 对一切 $n\ge1$ 成立。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| base case $n=1$ is immediate | $T_1=1$，一个盘一步 | 基例不能取 $n=0$，$T_0$ 未定义 |
| Assume … for $z\le k$ | 强归纳假设覆盖所有更小规模 | 简单归纳只有 $T_k$；第三步要用 $T_z$，$z$ 可能小于 $k$ |
| move $z$ disks to pole 2 | 先把小盘挪到中转柱，给大盘腾出三根柱 | 移到 pole 3 也同样可行，两根中转柱对称；选 pole 2 只是与第三段呼应 |
| rest … using 3 poles | pole 2 被小盘占用，大盘不能压上去，只剩 1、3、4 | 若说“四根柱都可用”，第二步会少算指数 |
| $2^{k-z+1}-1$ | 三柱 Hanoi 搬 $k+1-z$ 个盘，$H_m=2^m-1$ | 指数写成 $2^{k-z}-1$ 会少一倍 |
| move the disks on pole 2 … $T_z$ | 第三段与第一段对称 | 第三段不是 $H_z$，因为四根柱都空着 |
| choose $z$ arbitrarily … at most min | 对每个 $z$ 都有走法，取最短的一条 | 题目只要上界；不必证 $T_n$ 是最少步数 |
| as we desired | 收口到 $T_{k+1}$ 的定义 | 停在 $2T_z+\cdots$ 没有落到 $T_{k+1}$ |

> **验证**：`_final_work/verify/ch04-induction.py` 按递推算得 $T_1,\dots,T_{12}=1,3,5,9,13,17,25,33,41,49,65,81$，并对 $n=1..8$ 用 BFS 穷举四柱 Hanoi 的全部状态，最短步数与 $T_n$ 逐一相等。输出 `[ok] 2023S Q5: T_1..T_12 = [1, 3, 5, 9, 13, 17, 25, 33, 41, 49, 65, 81]; BFS optimal 4-peg Hanoi n=1..8 equals T_n`。

### 易错点

1. **用简单归纳**。只假设 $T_k$ 时，第三步的 $T_z$（$z<k$）没有依据。防法：看到 min 的下标跑遍 $1..k$，直接写强归纳。
2. **指数差一位**。剩下的盘数是 $k+1-z$，三柱步数是 $2^{k+1-z}-1=2^{k-z+1}-1$；写成 $2^{k-z}-1$ 是最常见的失分。
3. **说第二步四根柱都能用**。pole 2 上有 $z$ 个更小的盘，大盘不能压上去，实际只有三根柱。防法：画一条数轴，把被占的柱划掉。
4. **忘记 $z$ 的范围**。定义写 $1\le z\le k$；取 $z=0$ 或 $z=k+1$ 都超出递推式的适用范围。
5. **把“at most”证成“exactly”**。题目只要求上界；若额外断言“最少”，要另证下界，属超纲。
6. **三段顺序写反**。必须先搬小盘、再搬大盘、最后把小盘搬回目标柱；顺序反了大盘会压小盘。

### 变体

- **三柱 Hanoi**：$H_n=2^n-1$，基例 $H_1=1$，归纳步 $H_n=2H_{n-1}+1$。本题的中段就是它。
- **四柱最优性**：本题只证上界，$T_n$ 是“按 Frame–Stewart 走法”的步数。这条递推给出的是否为最少步数，至今只是猜想，没有证明；$n\le8$ 时 BFS 可验这条递推确实取到最优（见验证脚本），但答卷上不能把猜想写成定理。
- **换目标柱**：从 pole 1 到 pole 3 而不是 pole 4，递推不变（对称），答案仍是 $T_n$。
- **限制移动方向**：若规定只能按 $1\to2\to3\to4\to1$ 单向移动，递推变成另一条（"reve's puzzle" 的变体），不能直接套本题。
- **下界题**：若题干问 “show that at least $T_n$ moves are necessary”，要证任意走法都 $\ge T_n$，难度远高于本题；2023S 只考上界。
- **五柱以上（Reve 推广）**：$p$ 根柱的 Frame–Stewart 递推是 $T_p(n)=\min_{1\le k<n}\{2T_p(k)+T_{p-1}(n-k)\}$；本题是 $p=4$、$T_3(m)=2^m-1$ 的特例，强归纳结构不变。

---

## 题型 04.4 树的两个定义等价

### 识别特征

- 题干给同一对象的两种定义，问 "are equivalent"；16 分，证的是双向翻译。
- 一个定义是“唯一路径”，另一个是“连通且 $|V|=|E|+1$”；中间要靠归纳或反证接上。
- 完整正文归第 12 章题型 12.2，本节只借它练“对结构参数强归纳”的骨架。

### 原题

> **来源**：2022Sum Q5（16 分）· PDF p04；完整答案与逐句复盘见第 12 章题型 12.2

> 5. (16 points) Assume that there are at least 2 vertices in a graph in this question. Prove that the following two definitions of a tree are equivalent:
>
> 1. a graph $G=(V,E)$ such that for every two different vertices $u,v\in V$ there is a unique path between $u$ and $v$;
> 2. a connected graph $G=(V,E)$ with $|V|=|E|+1$.

### 官方答案

官方先把两条定义都化到“连通且无环”，再对 $|V|$ 归纳。只摘归纳骨架的两段：

> Let us show by induction on $|V|$ that for connected graphs having no cycles is equivalent to $|V|=|E|+1$.

> Induction step: assume we are given a connected graph with $|V|>1$. If $G$ has no cycles, then we can find a leaf $u$ (go along any path until we get a vertex of degree 1). Since $G\setminus\{u\}$ also has no cycles we can apply induction base to conclude that $|V|-1=(|E|-1)+1$, hence $|V|=|E|+1$.

完整官方原文与逐句复盘见第 12 章题型 12.2。

### 解题步骤

1. **为什么对 $|V|$ 归纳**：要证的两条定义都随顶点数变化，删掉一片叶子后图仍连通、仍无环，规模严格变小；对边数或路径长度都没有这种“删一步还封闭”的性质。
2. **归纳步怎么用 leaf**：沿最长路径走到端点，端点度为 1；删去它，连通性与无环性都保留，归纳假设才能用。删内部顶点会拆断图，不能碰。
3. **哪个不等式是关键**：反向 $|V|=|E|+1\Rightarrow$ 无环时，靠握手引理 $\sum_v\deg(v)=2|E|=2(|V|-1)$ 得平均度 $<2$，再由连通排除度 0，才找到度为 1 的顶点；这一步是整个归纳的支点。
4. **收口**：两个方向都归到“连通无环”，由传递性得两定义等价。

### 答案复盘

- 官方写 $2|E|=2|V|-1$，应为 $2(|V|-1)$：左边是偶数、右边是奇数，且与 $|V|=|E|+1$ 移项不符，属笔误，不影响“存在度为 1 的顶点”的结论。
- 同页 "apply induction base" 应为 "apply the induction hypothesis"，同为笔误。
- 完整复盘（含“唯一路径 $\Leftrightarrow$ 无环”两段与反向归纳）见第 12 章题型 12.2。

> **验证**：`_final_work/verify/ch04-induction.py` 穷举 $n=2..5$ 的全部简单图验证“唯一路径 $\Leftrightarrow$ 连通且 $|E|=|V|-1$”，并对 $n=2..6$ 的 1441 棵标号树检查 $2|E|=2(|V|-1)$、否定 $2|E|=2|V|-1$。输出 `[ok] 2022Sum Q5: all simple graphs n=2..5 satisfy 'unique u-v path <=> connected and |E|=|V|-1'`、`[ok] 2022Sum Q5: 1441 labeled trees with n=2..6 satisfy 2|E|=2(|V|-1); 2|E|=2|V|-1 never holds`。

### 易错点

1. **直接互推两个定义**，不引入“连通无环”作桥，会在“唯一路径如何给出边数”处卡住。
2. **删内部顶点**：连通性被破坏，归纳假设用不上；只能删叶子。
3. **把 $2|E|=2|V|-1$ 抄进答卷**：奇偶立刻矛盾，按 $2(|V|-1)$ 写。
4. **省掉定义 (2) 里的 connected**：三角形加一个孤立点满足 $|V|=|E|+1$ 却有圈。

### 变体

- **第三定义**：$G$ 连通且每条边都是桥；仍用“连通无环”作桥证等价。
- **森林**：$c$ 个连通分量时 $|E|=|V|-c$，对分量数归纳。
- **图论应用与完整证明**：见第 12 章题型 12.2、第 11 章度序列。

---

## 题型 04.5 反证与下降归纳

### 识别特征

- 递推形如 $a_n=\lvert a_{n-1}-a_{n-2}\rvert$，初值含无理数（如 $\sqrt2$），问 “show that $a_n$ is nonzero”。
- 结论是否定式（“不为零”），正面归纳无从下手；标准路线是反证 + 最小反例 + 下降。
- 12 分；证明里同时出现 “contradiction” 与 “strong induction / descent”。

### 原题

> **来源**：2022F Q4（12 分）· PDF p03

> 4. (12 points) Let $a_1=1$, $a_2=\sqrt{2}$, and for $n\ge 3$, $a_n=|a_{n-1}-a_{n-2}|$. Show that for all $n\in\mathbb{Z}^+$, $a_n$ is nonzero.

### 官方答案

We prove the claim by contradiction. Suppose that $a_{n-1}\neq 0$, $a_n=0$ for some $n\ge 3$, then both $\frac{a_{n-1}}{a_{n-1}}$ and $\frac{a_{n-2}}{a_{n-1}}$ are rational. By strong induction over $k=n-1,n-2,\dots$ we have that $\frac{a_k}{a_{n-1}}$ is rational for all $1\le k\le n-1$. This indicates that

$$\sqrt{2}=\frac{a_2}{a_1}=\frac{a_2/a_{n-1}}{a_1/a_{n-1}}$$

is rational. Contradiction.

> **补全**：官方直接假设 $a_{n-1}\ne0$，严格写法是先取使 $a_n=0$ 的最小 $n\ge3$。若 $a_{n-1}=0$，由 $a_n=\lvert a_{n-1}-a_{n-2}\rvert=0$ 得 $a_{n-2}=0$，再往下推得 $a_1=0$，与 $a_1=1$ 矛盾。有了最小性，$a_{n-1}\ne0$ 才有依据。另官方写的 “strong induction over $k=n-1,n-2,\dots$” 实际是固定 $n$ 后的下降归纳，不是对 $n$ 的强归纳；结论不变。

### 解题步骤

1. **反设**：存在 $n\ge3$ 使 $a_n=0$。取使此式成立的最小 $n$。
2. **最小性给出前提**：$a_1,\dots,a_{n-1}$ 全非零，特别 $a_{n-1}\ne0$，可以作分母。
3. **从 $a_n=0$ 提取比值**：$0=a_n=\lvert a_{n-1}-a_{n-2}\rvert$，故 $a_{n-2}=a_{n-1}$（两者都非负），于是 $\frac{a_{n-2}}{a_{n-1}}=1$，而 $\frac{a_{n-1}}{a_{n-1}}=1$。
4. **下降**：对 $k=n-3,n-4,\dots,1$，由 $a_k=\lvert a_{k+1}-a_{k+2}\rvert$ 得
   $$\frac{a_k}{a_{n-1}}=\left\lvert\frac{a_{k+1}}{a_{n-1}}-\frac{a_{k+2}}{a_{n-1}}\right\rvert.$$
   右边是有理数的差与绝对值，仍为有理数。从 $k=n-1,n-2$ 两个初值出发，逐格下降到 $k=1$。
5. **收口到 $\sqrt2$**：
   $$\sqrt2=\frac{a_2}{a_1}=\frac{a_2/a_{n-1}}{a_1/a_{n-1}},$$
   分子分母都是有理数，故 $\sqrt2$ 有理，矛盾。
6. **结论**：不存在这样的 $n$，$a_n$ 对一切 $n\ge1$ 非零。

把前几项写成精确形式 $a_n=p_n+q_n\sqrt2$，可以看出它既不单调、也不收敛：

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $a_n$ | $1$ | $\sqrt2$ | $\sqrt2-1$ | $1$ | $2-\sqrt2$ | $\sqrt2-1$ | $3-2\sqrt2$ | $3\sqrt2-4$ |
| 近似值 | 1.000 | 1.414 | 0.414 | 1.000 | 0.586 | 0.414 | 0.172 | 0.243 |

序列在 $0$ 与 $\sqrt2$ 之间来回，却始终远离 $0$；同相位的局部极小每隔 6 步乘上 $3-2\sqrt2\approx0.172$，振幅按 $(3-2\sqrt2)^{n/6}$ 指数衰减。这也是浮点验零会在 $n=1084$ 失效的原因：80 位有效数字遇到 $a_n<10^{-80}$ 就舍成 $0$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| prove the claim by contradiction | 结论是“没有零”，反面是“存在零” | 正面证“不为零”没有可操作的递推入口 |
| $a_{n-1}\neq0$, $a_n=0$ | 取最小反例才有这个前提 | 不取最小，$a_{n-1}$ 也可能为 0，分母无意义 |
| $\frac{a_{n-1}}{a_{n-1}}$ and $\frac{a_{n-2}}{a_{n-1}}$ rational | 两个初始比值都是 1 | 这是下降归纳的两个起点 |
| strong induction over $k=n-1,n-2,\dots$ | 固定 $n$，下标递减的有限归纳 | 方向与通常归纳相反，写 “on $n$” 不准确 |
| $\frac{a_k}{a_{n-1}}$ rational for all $k$ | 有理数对减法、绝对值封闭 | 每一步只用一次递推，不需要额外的数论引理 |
| $\sqrt2=\frac{a_2}{a_1}=\cdots$ | 把 $a_1,a_2$ 用同一分母表示 | 直接写 $a_2/a_1$ 约不掉 $\sqrt2$ |
| Contradiction | $\sqrt2$ 是无理数 | 这是本题唯一引用的外部事实，要写明 |

> **验证**：`_final_work/verify/ch04-induction.py` 用精确的 $\mathbb{Z}[\sqrt2]$ 表示（整数对 $p+q\sqrt2$）迭代 $n=1..20000$，全部非零；同时展示 80 位 Decimal 浮点会在 $n=1084$ 出现假零，说明数值验零不可靠。输出 `[ok] 2022F Q4: exact p+q*sqrt(2), a_n nonzero for n=1..20000; 80-digit Decimal gives a false zero at n=1084`。

### 易错点

1. **不取最小反例**。直接写 “Suppose $a_n=0$”，无法保证 $a_{n-1}\ne0$；若 $a_{n-1}=0$，比值 $\frac{a_{n-2}}{a_{n-1}}$ 无定义。防法：第一句写 “Take the smallest $n\ge3$ with $a_n=0$”。
2. **把下降写成对 $n$ 的强归纳**。方向相反：这里固定 $n$，让下标从 $n-1$ 降到 1；写 “strong induction on $n$” 会被扣表述分。
3. **忘记 $a_i\ge0$**。由 $\lvert a_{n-1}-a_{n-2}\rvert=0$ 得 $a_{n-2}=a_{n-1}$，依赖绝对值非负；若忘记，会写成 $a_{n-2}=-a_{n-1}$。
4. **漏掉 $\sqrt2$ 无理的声明**。矛盾的最后一步要写 “but $\sqrt2$ is irrational”；只写 “contradiction” 没有落点。
5. **用浮点验零**。$a_n$ 按 $(3-2\sqrt2)^{n/6}$ 几何衰减，80 位浮点在 $n=1084$ 就出现假零；证明题不写数值，检查时也要用精确表示。
6. **试图证 $a_n$ 单调或收敛**。本题不需要；$a_n$ 的比值周期变化，单调性不成立。

### 变体

- **换无理数**：$a_1=1,a_2=\sqrt3$，同样证非零；把 $\sqrt2$ 换成任意无理数即可。
- **有理初值会归零**：$a_1=1,a_2=2$ 时 $a_3=1,a_4=1,a_5=0$；说明“初值比值为无理数”是本质条件。
- **线性递推**：$a_n=a_{n-1}+a_{n-2}$ 的正性用简单归纳；本题的绝对值使递推非线性，才需要反证。
- **连分数**：$a_n/a_{n-1}$ 的周期与 $\sqrt2$ 的连分数 $[1;2,2,\dots]$ 相关；可作拓展阅读，不要求考场写出。
- **2024F Q3(b)(c)**：取对数把乘积递推变成线性递推，属第 05 章题型 05.3；与本题的“非线性 + 反证”是两条不同路线。

---

## 题型 04.6 加强命题与多重图度序列

### 识别特征

- 题干给一串整数 $0\le d_1\le\cdots\le d_n$，问它是否是某个无环多重图的度序列，条件只有两条：度和为偶、最大度不超过其余度之和。
- 小问很短（4 分），但证明要对“度和”归纳，并在每一步维护两条条件不变。
- 前两小问是具体度序列的存在性，归第 11 章；本节的 (c) 是归纳骨架。

### 原题

> **来源**：2021F Q5(c)（4 分）· PDF p04

（a）（b）见第 11 章《图的基本概念与度序列》题型 11.2。

> 5. (16 points) A multigraph is an undirected graph which is allowed to have multiple edges that have the same end vertices.
>
> (a) (6 points) Does there exist a multigraph without loops for the degree sequence $(3,2,1)$? Draw such a graph if it exists. If it does not exist, explain why.
>
> (b) (6 points) Does there exist a multigraph without loops for the degree sequence $(3,3,2,1)$? Draw such a graph if it exists. If it does not exist, explain why.
>
> (c) (4 points) Let $0\le d_1\le d_2\le\cdots\le d_n$ be integers. Show that $(d_n,d_{n-1},\dots,d_1)$ is a degree sequence of a multigraph without loops if $\sum_{i=1}^n d_i\equiv0\pmod2$ and $d_n\le\sum_{i=1}^{n-1}d_i$.

### 官方答案

（a）（b）的答案见第 11 章题型 11.2。以下为 (c)。

Part (c) If $d_n=1$, then there are even number of vertices with degree 1 and a multigraph can be drawn immediately. We thereafter consider the case that $d_n>1$. In this case, $\sum_{i=1}^n d_i$ is at least 4.

We prove the claim by induction on $\sum_{i=1}^n d_i$. The base case that $\sum_{i=1}^n d_i=4$ is immediate. Assuming the induction hypothesis, we distinguish two cases.

If $d_{n-2}<d_n$, then $d_n-1$ is the largest number in $d_1,d_2,\dots,d_{n-2},d_{n-1}-1,d_n-1$. Then,

$$d_1+\cdots+d_{n-2}+(d_{n-1}-1)+(d_n-1)\equiv0\pmod2,$$
$$d_1+\cdots+d_{n-2}+(d_{n-1}-1)\ge d_n-1.$$

If $d_{n-2}=d_n$, then $d_{n-1}=d_n$ and $d_{n-2}$ is the largest number in $d_1,d_2,\dots,d_{n-2},d_{n-1}-1,d_n-1$. Then, as $d_{n-2}=d_n\ge2$,

$$d_1+\cdots+d_{n-3}+d_{n-2}+(d_{n-1}-1)+(d_n-1)\equiv0\pmod2,$$
$$d_1+\cdots+d_{n-3}+(d_{n-1}-1)+(d_n-1)\ge d_{n-2}.$$

Thus, $d_1,\dots,d_{n-2},d_{n-1}-1,d_n-1$ satisfy the assumption of the problem and by induction there exists a multigraph without loops on $n$ vertices realizing the degree sequence. Joining the vertices with degree $d_{n-1}-1$ and $d_n-1$ by a new edge, we obtain a multigraph with degree sequence $(d_n,\dots,d_1)$.

> **补全**：官方默认 $d_n\ge1$，漏了 $d_n=0$ 的平凡情形：此时所有 $d_i=0$，取 $n$ 个孤立点即可。另缩减后的序列 $d_1,\dots,d_{n-2},d_{n-1}-1,d_n-1$ 未必仍按升序排列（例如 $(1,2,2,3)$ 缩减为 $(1,2,1,2)$），套归纳假设前要按多重集重排；重排不改变度和与“最大度不超过其余和”，结论不变。接边时对准原来那两个顶点，不要按排序后的位置找。

### 解题步骤

1. **特判 $d_n=0$**：全为零，$n$ 个孤立点，成立。
2. **特判 $d_n=1$**：所有 $d_i\in\{0,1\}$，度和为偶说明 1 的个数为偶，两两配对连平行边。
3. **进入 $d_n\ge2$**：此时度和至少 4。对 $S=\sum_i d_i$ 归纳，基例 $S=4$。
4. **归纳步**：取最大的两个度 $d_{n-1},d_n$，各减 1，相当于先在两个对应顶点之间放一条边。新序列 $d'=(d_1,\dots,d_{n-2},d_{n-1}-1,d_n-1)$。
5. **验证两条条件**：
   - 偶数和：$S$ 减 2，仍为偶数。
   - 最大度不超过其余和：按 $d_{n-2}$ 与 $d_n$ 是否相等分两种情况，分别验证不等式（见官方答案的两组式子）。
6. **套归纳假设**：$d'$ 的度和为 $S-2<S$，且满足两条条件；按多重集排序后，由归纳假设存在无环多重图 $G'$ 实现 $d'$。
7. **加边回去**：在 $G'$ 中把度为 $d_{n-1}-1$ 与 $d_n-1$ 的两个顶点之间加一条边，两个度各加 1，得到实现原序列的图；加的是两个不同顶点之间的边，不产生环。
8. **收口**：由归纳，所有满足两条条件的序列都可实现。

官方把归纳步拆成两案，两案的差别只在“减 1 之后谁还是最大”：

| 情形 | 判定依据 | 新序列中的最大度 | 偶数性 | 要验的不等式 |
|---|---|---|---|---|
| $d_{n-2}<d_n$ | 最大度与次大度之间有空隙 | $d_n-1$ | 度和减 2，仍偶 | $\sum_{i=1}^{n-2}d_i+(d_{n-1}-1)\ge d_n-1$ |
| $d_{n-2}=d_n$ | 末尾三个度相等，$d_{n-1}=d_n$ | $d_{n-2}$（因 $d_n-1=d_{n-2}-1$） | 度和减 2，仍偶 | $\sum_{i=1}^{n-3}d_i+(d_{n-1}-1)+(d_n-1)\ge d_{n-2}$ |

两案的共同点是：新序列的度和为 $S-2$，最大度不超过其余度之和，于是可以套归纳假设。差别只在最大度的身份，写答卷时要把“谁是最大”明确说出来，否则不等式没有依据。

为什么归纳变量取度和而不是顶点数 $n$：削两个最大度只改变两个数，序列仍有 $n$ 项，$n$ 没有变小；度和每步减 2，是这里唯一严格递降的量。官方把 $d_n=1$ 单独处理，也是因为那时所有度都是 0 或 1，两两配对即可，不需要进入度和归纳。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| If $d_n=1$ … even number of degree 1 | 度和为偶，且每个度只能是 0 或 1 | 两两配对连平行边，不用归纳 |
| induction on $\sum d_i$ | 每加一条边，度和减 2，规模严格变小 | 对 $n$ 归纳要删顶点，剩下的序列不再满足“最大度不超过其余和” |
| $d_n-1$ is the largest … | $d_{n-2}<d_n$ 且整数，故 $d_{n-2}\le d_n-1$ | 若 $d_{n-2}=d_n$，最大度会变成 $d_{n-2}$，要另分一支 |
| parity line | 总和减 2，奇偶不变 | 不验证奇偶，归纳假设用不上 |
| inequality line | 原不等式两边各减 1 | 不减就与 $d'$ 的最大度对不上 |
| If $d_{n-2}=d_n$ … | 三个最大值相等，减完最大是 $d_{n-2}$ | $d_n\ge2$ 保证 $2d_n-2\ge d_n$ |
| by induction … joining | 小图实现 $d'$，加一条边回到原序列 | 加边选原来那两个顶点，不选排序后的位置 |
| $(d_n,\dots,d_1)$ | 降序写法与原升序是同一个多重集 | 度序列与顺序无关，排序只为叙述方便 |

> **验证**：`_final_work/verify/ch04-induction.py` 穷举 $n=3,4$、度和 $\le12$ 的全部多重图度序列，与判据“偶数和 + 最大度不超过其余和”逐一比对，两边集合完全相等；并验证 $(3,2,1)$ 可实现、$(3,3,2,1)$ 因度和 9 为奇数不可实现。输出 `[ok] 2021F Q5(c): n=3,4, degree sum<=12: even sum + d_n<=sum of rest <=> loopless multigraph`、`[ok] 2021F Q5(a)(b): (3,2,1) realizable; (3,3,2,1) impossible (odd degree sum 9)`。

### 易错点

1. **对 $n$ 归纳**。删掉一个顶点后，剩余序列的最大度可能超过其余和，条件不再成立，归纳卡死。防法：看到“度和为偶 + 最大度不超过其余和”，就对度和归纳。
2. **漏掉 $d_n=0$**。官方从 $d_n=1$ 起，$d_n=0$ 要单独一句“全为零，取孤立点”。
3. **缩减后不排序**。$d'$ 可能不再升序，直接套 “$0\le d_1\le\cdots$” 的归纳假设是逻辑跳跃；重排后再用。
4. **以为减两个度会破坏奇偶**。减的是 $1+1=2$，奇偶不变；只有减 1 才会破坏。
5. **把多重图当成简单图**。本题允许平行边，条件才这么宽；若限制简单图，判据是 Erdős–Gallai，复杂得多。
6. **接边接到排序后的“最后两个”**。要接的是原来度为 $d_{n-1},d_n$ 的两个顶点；排序只是为了套定理，顶点身份要另记。
7. **把 (a)(b) 的结论搬来当 (c) 的证明**。$(3,2,1)$ 与 $(3,3,2,1)$ 只是两个例子，不能代替一般证明。

### 变体

- **允许环**：若多重图允许环，条件只剩“度和为偶”；一条环给一个顶点贡献 2 度。
- **简单图**：判据换成 Erdős–Gallai：对每个 $k$，$\sum_{i=1}^k d_i\le k(k-1)+\sum_{i=k+1}^n\min(d_i,k)$，且度和为偶。
- **二分多重图**：两侧度和分别相等即可，判据是两条等式，不是本题的一条不等式。
- **2021F Q5(a)(b)**：具体序列的存在性，属第 11 章题型 11.2；$(3,2,1)$ 用三条边连成路径，$(3,3,2,1)$ 用握手引理否定。
- **算法版本**：本题的归纳是构造性的，按“每次削两个最大度”可以写出 $O(S)$ 的连边算法；S 为度和。
- **简单图的 Havel–Hakimi**：判据改成“最大度 $d$ 的顶点连向次大的 $d$ 个顶点”，每步删的是顶点而不是度数，归纳变量回到 $n$；重边情形把这一步简化成“削两个最大度”。
