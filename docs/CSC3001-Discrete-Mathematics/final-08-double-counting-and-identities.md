---
title: 08 双计数与组合恒等式（Double Counting and Combinatorial Identities）
---

# 08 双计数与组合恒等式

> **真题分布**：2022F Q3(16 分，p02–p03)、2022Sum Q4(16 分，p03–p04)、2021F Q4(18 分，p03–p04)、2021F Q2(a)(8 分，p02)、2024F Q6(16 分，p04–p05) —— 共 5 题 74 分
> **考频**：★★★★★（7 套 Final 中 4 套考、共 5 题 74 分；2023F、2023S、2025F 未考，2024F 还把它排在最后一题）

> **一句话**：卷面上要么给两个组合式要求证明相等，要么给一类对象（函数、子集）要求数清个数；前者固定动作是“同一批对象数两遍”，后者固定动作是“对定义域每个点独立选，再把选择数乘起来”。

## 这个课题在考什么

双计数（double counting）本身不是新的计数工具，它只做一件事：把同一个有限集用两种方式各数一遍，两遍数的是同一批对象，结果必然相等，于是得到一条恒等式。Final 把这一章放在计数板块的开头，考的不是套公式，而是能不能把一个组合式翻译成一个具体的选人、选串、选子集的动作。

卷面有五种面目，见下表。08.1 与 08.2 是纯恒等式，答案只有三五行英文；08.4 是同一个手法的 8 分版，只要求指出两边各数什么；08.3 换成“函数计数”，要逐点算可选值；08.5 是生成函数加单位根滤波，全卷唯一带复数的一题。五种面目的共同点：结论都是一行等式，过程必须说清“数的是什么对象”。

分值从 8 分到 18 分，跨度大但套路不变。8 分的 08.4 只要写清两边的计数过程；18 分的 08.3 要把“每个点独立选择”拆成三小问，逐级加约束；16 分的 08.5 属课堂拓展，官方解法只用等比数列求和与 $x^p-1$ 的因式分解，不涉及复分析。

答题时必须让阅卷人看到两个动作：一是指出两边数的是**同一批对象**，二是说明每种对象在两边**各被数一次**。只丢一个正确等式而没有任何文字说明，证明题按 0 分处理；两句写清、等式写对，就是满分，不需要额外计算。这一章因此是“写得少但必须写得准”的典型。

它在知识体系里的位置：第 02 章《集合、幂集与容斥》给“子集 = 每个元素取或不取”的语言，第 04 章《数学归纳法》给 08.2 第三条路线与 08.5 指数运算的骨架，第 07 章《模算术与欧拉定理》给“$\bmod p$ 分类”。往后，第 09 章《星星棒、满射与鸽巢》题型 09.2 的满射计数与 08.3 的无约束函数计数只差一层容斥；第 10 章《牌型计数与对称性》题型 10.1 的容斥与 08.5 的滤波都是“把不想要的项消掉”。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Show that $\sum_{k=0}^{n}\binom{r}{k}\binom{s}{n-k}=\binom{r+s}{n}$ | 立一个“$r$ 个教师 + $s$ 个学生”的场景，按教师人数分类 | 16 |
| Prove $1\binom{n}{1}+2\binom{n}{2}+\cdots+n\binom{n}{n}=n2^{n-1}$ | 数 $n$ 位二进制串里 1 的总个数，或对 $(1+x)^n$ 求导 | 16 |
| Show that $\binom{n}{k}\binom{k}{m}=\binom{n}{m}\binom{n-m}{k-m}$ | 先选委员会再选小组 / 先选小组再补人 | 8 |
| How many functions $f:\{0,1\}^n\to\{0,1\}^n$ satisfy … | 逐点独立选择，按不动点与回文把定义域分类 | 18 |
| Find, in closed form, the number of subsets whose sum is a multiple of $p$ | 生成函数取系数，再用单位根滤波只留下 $p\mid m$ 的项 | 16 |

**与其它章节的接口**：第 02 章题型 02.1 的“子集 ↔ 取/不取”是 08.2、08.5 的共同底座；第 04 章的归纳骨架支撑 08.2 的路线 C 与 08.5 中 $2^{n/p}$ 的指数运算；第 07 章题型 07.1 的同余语言支撑 08.5 的“$m\equiv0\pmod p$”分类。第 09 章题型 09.2 的满射计数在 08.3 的基础上加容斥，第 10 章题型 10.1 的牌型容斥与 08.5 同属“消项”思想。本章不依赖任何后续章节。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 双计数（double counting） | 同一个有限集 $S$ 用两种方式数，得 $|S|=N_1=N_2$ | 一切恒等式证明的骨架 |
| 2 | 二项式系数（binomial coefficient） | $\binom{n}{k}=\dfrac{n!}{k!\,(n-k)!}$，约定 $k>n$ 或 $k<0$ 时为 $0$ | 题干先给定义，答题直接引用 |
| 3 | 组合意义（combinatorial interpretation） | $\binom{n}{k}$ = 从 $n$ 个对象里选 $k$ 个的方案数 | 把符号翻译成一个动作 |
| 4 | 乘法原理（multiplication principle） | 各步独立，总数为各步选择数之积 | 函数计数、逐位选择 |
| 5 | 加法原理（addition principle） | 互斥情形，总数为各类之和 | 按 $k$ 分类后求和 |
| 6 | 位串模型（bit string model） | 子集 $T\subseteq\{1,\dots,n\}$ 对应指示向量 $(x_1,\dots,x_n)\in\{0,1\}^n$ | 08.2 数 1、08.3 数函数 |
| 7 | 函数总数 | $|B^A|=|B|^{|A|}$；特别地 $|\{0,1\}^n|=2^n$ | 08.3 的底与指数都从这里来 |
| 8 | 帕斯卡恒等式（Pascal's identity） | $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$ | 08.2 路线 C 的归纳步 |
| 9 | 二项式定理（binomial theorem） | $(1+x)^n=\sum_{k=0}^{n}\binom{n}{k}x^k$ | 08.2 求导路线的起点 |
| 10 | 求导法（differentiation） | 恒等式两边对 $x$ 求导后再代 $x=1$ | 08.2 的第二条官方路线 |
| 11 | 回文（palindrome） | $x=x^{rev}$，由前 $n/2$ 位（$n$ 偶）完全决定 | 08.3(b) 的 $2^{n/2}$ |
| 12 | 单位根（root of unity） | $\omega=e^{2\pi i/p}$，满足 $\omega^p=1$ 且 $\omega\ne1$ | 08.5 的滤波因子 |
| 13 | 单位根滤波（roots-of-unity filter） | $\dfrac{1}{p}\sum_{j=0}^{p-1}\omega^{jk}=1$（$p\mid k$）或 $0$（否则） | 08.5(c) 只留下 $p\mid m$ 的项 |
| 14 | 生成函数（generating function） | $f(x)=\prod_{i=1}^{n}(1+x^i)=\sum_{m}c_mx^m$ | 08.5(a) 的系数含义 |
| 15 | 双射（bijection） | 两个方向都唯一的一一对应；存在双射则两集合大小相同 | 08.1、08.4 的两种数法靠它对齐 |
| 16 | 组合数的对称性 | $\binom{n}{k}=\binom{n}{n-k}$ | 把 $\binom{s}{n-k}$ 读成“从 $s$ 人里留下 $s-n+k$ 人” |

最容易混的是四件事。

第一件：双计数与“两种不同对象”。两边必须数**同一个**集合；若左边数的是“委员会加小组”，右边数的是“小组加补的人”，那其实是同一个集合的两种描述，靠一一对应连起来，不是两个不同的集合碰巧同大小。写答案时点明这个对应，比写“因此相等”稳。

第二件：$\binom{n}{k}\binom{k}{m}$ 的次序。组合数从大到小相乘，第二个因子只能从前一个因子选中的人里挑。反过来写 $\binom{n}{m}\binom{k}{m}$ 会把两个不相交的群体当成交集，数值与含义都不对。

第三件：函数计数的底与指数。底是“每个点有几个可选值”，指数是“定义域有几个点”，两者都等于 $2^n$ 只是巧合；08.3(c) 里底变成 $2^n-1$ 与 $2^n-2$，指数变成 $2^{n/2}$ 与 $2^n-2^{n/2}$，一旦把两者对调就全错。

第四件：滤波的 $1/p$ 与 $p-1$。和式 $\sum_{j=0}^{p-1}$ 共 $p$ 项，其中 $j=0$ 一项给出 $2^n$，其余 $p-1$ 项每项给出 $2^{n/p}$，最后整体除以 $p$。漏掉 $1/p$ 或把 $p-1$ 写成 $p$，是两个最常见的错。

> **本章口诀**：同一批对象数两遍，两边相等就是恒等式；指数是定义域大小，底是每点的选择数。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. **认对象**：题干数的是“选人”“选子集”还是“选函数”；对象定了，两边的计数动作才定得下来。
2. **分两边**：一边是封闭式（$\binom{r+s}{n}$、$n2^{n-1}$、$2^{n/2}$），一边是和式或乘积；先认出哪边是“整体数”，哪边是“分类数”。
3. **翻译符号**：把每个 $\binom{a}{b}$ 读成“从 $a$ 个里挑 $b$ 个”，把每个指数读成“多少个独立的点”。
4. **查不重不漏**：分类标准必须唯一（按教师人数、按 1 的个数、按是否回文），每一类互斥且合起来是全部。
5. **写等式**：两边数同一批对象，故相等；这一句必须显式写出。
6. **算闭式**：若题目要一个数（如 08.3(c)、08.5(c)），把乘积或和式化成最简形式，再代一组小数值校验。
7. **回读**：取 $n=2$ 或 $n=p$ 手算一遍，答案必须与公式一致；边界 $k=0$、$k=n$ 单独看一眼。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| Show that $\sum_k\binom{r}{k}\binom{s}{n-k}=\binom{r+s}{n}$ | 08.1 | 按“教师占几个名额”分类，两边数同一族小组 | 题型 08.1 |
| Prove $1\binom{n}{1}+\cdots+n\binom{n}{n}=n2^{n-1}$ | 08.2 | 数位串里 1 的总个数，或对 $(1+x)^n$ 求导 | 题型 08.2 |
| Show that $\binom{n}{k}\binom{k}{m}=\binom{n}{m}\binom{n-m}{k-m}$ | 08.4 | 先大后小 / 先小后补，两种顺序数同一批配对 | 题型 08.4 |
| How many functions $f:\{0,1\}^n\to\{0,1\}^n$ … | 08.3 | 逐点算可选值，再乘起来；回文点只禁一个值 | 题型 08.3 |
| Find the number of subsets whose sum is a multiple of $p$ | 08.5 | 生成函数取系数，单位根滤波留下 $p\mid m$ | 题型 08.5 |
| How many strings satisfy $x^{rev}=x$ | 08.3 | 前 $n/2$ 位自由，其余被镜像决定 | 题型 08.3 |

**动笔前先答三问**（三问有一问答不上来，这道题的证明就不成立）：

| 问题 | 答不上来的后果 | 怎么答 |
|---|---|---|
| 两边数的是同一批对象吗？ | 退化成“两个数碰巧相等”，不是证明 | 给这批对象起名：小组、配对、位串、子集 |
| 分类标准唯一吗？ | 同一对象被数两次或整类漏掉 | 分类依据必须是对象自带的量：教师人数、1 的个数、是否回文 |
| 每种对象恰被数一次吗？ | 等式差一个常数因子，数值校验通不过 | 任取一个对象，指出它在两边各出现几次 |

---

## 题型 08.1 Vandermonde 恒等式的双计数证明

### 识别特征

- 题干出现 “Show that $\sum\cdots=\binom{r+s}{n}$”：左边是和式，右边是单个组合数，中间没有等号以外的修饰。
- 场景词是 committee / subcommittee / teachers and students，两个群体的规模记作 $r$ 与 $s$。
- 题干先给二项式系数的分段定义（含“$b>a$ 时为 $0$”的约定），这是提示“按 $k$ 分类，越界项自然消失”。
- 16 分，通常单独成题，官方答案只有三五句英文，不需要复杂计算。

### 原题

> **来源**：2022F Q3（16 分）· PDF p02

> 3. (16 points) Recall that the binomial coefficient for nonnegative integers $a,b$ is
> $$\binom{a}{b}=\begin{cases}a!/(b!\,(a-b)!) & \text{if } 0\le b\le a,\\ 0 & \text{otherwise}.\end{cases}$$
> Let $r,s,n$ be nonnegative integers such that $n\le r+s$. Show that
> $$\sum_{k=0}^{n}\binom{r}{k}\binom{s}{n-k}=\binom{r+s}{n}.$$

### 官方答案

> **Solution:** We prove the claim by double counting. Suppose a committee is formed by $r$ teachers and $s$ students. The number of ways to form a subcommittee of $n$ members is $\binom{r+s}{n}$. At the same time, this number can also be counted by summing over the number of ways to form a subcommittee of $k$ teachers and $n-k$ students for all $k=0,1,\ldots,n$, i.e,
> $$\sum_{k=0}^{n}\binom{r}{k}\binom{s}{n-k}.$$

> **补全**：官方停在和式，没有写出它与 $\binom{r+s}{n}$ 相等，也没有说明每个小组只被数一次。补两句：(i) 一个 $n$ 人小组里教师人数 $k$ 唯一，故按 $k$ 分类互斥且穷尽；(ii) 固定 $k$ 时先选教师 $\binom{r}{k}$、再选学生 $\binom{s}{n-k}$，乘法原理给出该类的小组数。两句合起来才闭合证明。

### 解题步骤

1. **立场景**：把 $r+s$ 个人分成 $r$ 个教师与 $s$ 个学生，两组身份不重叠。
2. **整体数（右边）**：从 $r+s$ 人里选 $n$ 人组成小组，方案数 $\binom{r+s}{n}$。这一步不区分身份，是“一次选完”。
3. **分类数（左边）**：按“小组里有几个教师”分类，记教师人数为 $k$，则 $k$ 取 $0,1,\dots,n$。
4. **算每一类**：教师从 $r$ 人里选 $k$ 个，学生从 $s$ 人里选 $n-k$ 个，乘法原理得 $\binom{r}{k}\binom{s}{n-k}$。
5. **求和**：各类互斥（$k$ 由小组唯一确定），加法原理得 $\sum_{k=0}^{n}\binom{r}{k}\binom{s}{n-k}$。
6. **对齐**：两种数法数的是同一族小组，故两边相等。
7. **补边界**：$k>r$ 或 $n-k>s$ 时按题干约定该项为 $0$，所以和式写到 $n$ 与只写到 $\min(r,n)$ 等价，不影响结论。

**手算一遍 $r=3,s=4,n=5$**（7 人里选 5 人，共 21 种）：

| $k$（教师人数） | $\binom{3}{k}$ | $\binom{4}{5-k}$ | 该类小组数 |
|---|---|---|---|
| 0 | 1 | $\binom{4}{5}=0$ | 0 |
| 1 | 3 | $\binom{4}{4}=1$ | 3 |
| 2 | 3 | $\binom{4}{3}=4$ | 12 |
| 3 | 1 | $\binom{4}{2}=6$ | 6 |
| 合计 | | | 21 |

$\binom{7}{5}=21$，两边对上。$k=0$ 那一行的 $\binom{4}{5}$ 按题干约定为 $0$，这正是“分类写到 $n$ 也不会多算”的原因。

**考场答案骨架（五行英文，可直接照抄）**：

1. Count the $n$-member subcommittees of a group of $r$ teachers and $s$ students.
2. On one hand, choosing any $n$ of the $r+s$ people gives $\binom{r+s}{n}$.
3. On the other hand, classify by the number $k$ of teachers: the class $k$ has $\binom{r}{k}\binom{s}{n-k}$ members.
4. Every subcommittee has a unique $k$, so the classes are disjoint and exhaustive.
5. Hence both sides count the same set, and the identity follows.

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| Suppose a committee is formed by $r$ teachers and $s$ students | 双计数必须先立一个具体场景，符号才有指称 | 直接比较系数（展开 $(1+x)^{r+s}=(1+x)^r(1+x)^s$）也对，但要先有二项式定理，且不展示“在数什么” |
| $\binom{r+s}{n}$ | 从 $r+s$ 人里选 $n$ 人，身份不参与 | 这是“整体”一侧，必须是单一组合数；写成乘积就无法闭合 |
| sum over $k=0,1,\ldots,n$ | 分类标准是“小组中教师人数”，唯一且穷尽 | 按学生人数分类得同一个和式，只是 $k$ 换成 $n-k$，不简化 |
| $\binom{r}{k}\binom{s}{n-k}$ | 乘法原理：先选教师再选学生，两个下标之和为 $n$ | 写成 $\binom{r}{k}\binom{s}{k}$ 会把两类人数强行相等，只在 $n=2k$ 时偶然对 |
| “for all $k=0,1,\ldots,n$” | 分类必须覆盖全部可能，包括零项 | 只写到 $\min(r,n)$ 数值不变，但论证“穷尽”要多说一句 |
| 无结论句 | 官方默认读者能补 | 考场必须写 “Thus both sides count the same set of subcommittees, hence they are equal” |

> **验证**：`_final_work/verify/ch08-vandermonde.py` 对 $0\le r,s\le 8$、$0\le n\le r+s$ 的 729 组 $(r,s,n)$ 用 `math.comb` 复算（$k>r$ 项按 $0$ 处理），并在 $r=3,s=4,n=5$ 上穷举全部 21 个 5 人小组、按教师人数分类得 $\{6,12,3\}$，与 $\binom{3}{k}\binom{4}{5-k}$ 逐项相同。输出 `[ok] 2022F Q3: sum_k C(r,k)C(s,n-k)=C(r+s,n) 在 0<=r,s<=8 的 729 组 (r,s,n) 上成立` 与 `[ok] 2022F Q3: r=3,s=4,n=5 穷举 21 个小组，按教师人数分类得 {3: 6, 2: 12, 1: 3}，与 C(3,k)C(4,5-k) 逐项相同`。

### 易错点

1. **两个下标都写 $k$**。$\binom{s}{n-k}$ 才是学生数；写成 $\binom{s}{k}$ 只在 $n=2k$ 时碰巧相等，其余全错。防法：写完检查两个下标的和是否等于 $n$。
2. **分类标准不唯一导致重复计数**。例如既按教师人数又按“是否含某个人”分类，同一小组会被数两次。防法：分类标准只能有一个，且每个对象在某一类里恰好出现一次。
3. **忘记上界**。$k$ 最大到 $\min(r,n)$，超过 $r$ 的项为 $0$。官方写到 $n$ 是靠题干的约定收口，答题时补一句“越界项为 $0$”更稳。
4. **只写两边各数什么，不写“同一批对象”**。“LHS 数的是…，RHS 数的是…，所以相等”中间缺了“两者数的是同一个集合”这一环，逻辑上不成立。
5. **硬展开阶乘**。把 $\binom{r}{k}\binom{s}{n-k}$ 写成 $\frac{r!s!}{k!(r-k)!(n-k)!(s-n+k)!}$ 再求和，几乎不可能化简；双计数的意义就是绕开代数。

### 变体

- **两边相等的情形**：取 $r=s=n$，得 $\sum_{k=0}^{n}\binom{n}{k}^2=\binom{2n}{n}$，这是 08.1 最常被单独考的推论。
- **三个群体**：$\sum_{a+b+c=n}\binom{p}{a}\binom{q}{b}\binom{t}{c}=\binom{p+q+t}{n}$，按“第一组占几个名额”分类两次即可。
- **曲棍球棒（hockey stick）**：$\sum_{i=k}^{n}\binom{i}{k}=\binom{n+1}{k+1}$，按“子集的最大元素”分类，属同一手法换分类标准。
- **换成“至少”**：$\sum_{k=0}^{n}\binom{r}{k}\binom{s}{n-k}$ 中只取 $k\ge1$ 的部分等于 $\binom{r+s}{n}-\binom{s}{n}$，可用补集解释。
- 2021F Q2(a) 是同一手法的“两级选择”版（先选委员会再选小组），见题型 08.4；其 (b) 的 gcd 应用归第 06 章题型 06.3。

---

## 题型 08.2 和式 $\sum k\binom{n}{k}$ 的三条证法

### 识别特征

- 题干把和式逐项写出：$1\binom{n}{1}+2\binom{n}{2}+\cdots+n\binom{n}{n}$，系数 $1,2,\dots,n$ 与下标同步递增。
- 右边是 $n2^{n-1}$：没有组合数，只有一个 $n$ 乘一个 2 的幂。
- 16 分，题干只写 “Prove the identity”，不限定方法，给多条路线留了空间。
- 关键词 “binary strings of length $n$”“number of ones”，是官方首选路线的提示。

### 原题

> **来源**：2022Sum Q4（16 分）· PDF p03

> 4. (16 points) Let $n$ be a positive integer. Prove the identity
> $$1\cdot\binom{n}{1}+2\cdot\binom{n}{2}+3\cdot\binom{n}{3}+\cdots+n\cdot\binom{n}{n}=n\cdot2^{n-1}.$$

### 官方答案

> **Solution:** Consider all binary strings of length $n$. Let us count the number of ones in them in two different ways. On the one hand, each of $n$ bits is equal to 1 exactly for $2^{n-1}$ strings, hence number of ones is $n2^{n-1}$. On the other hand, there are $\binom{n}{k}$ strings with exactly $k$ ones, hence the number of ones is given by
> $$1\cdot\binom{n}{1}+2\cdot\binom{n}{2}+3\cdot\binom{n}{3}+\cdots+n\cdot\binom{n}{n}.$$
>
> **Alternative solution:** By the binomial expansion
> $$\sum_{k=0}^{n}\binom{n}{k}x^k=(1+x)^n.$$
> Hence taking derivative gives
> $$\sum_{k=0}^{n}\binom{n}{k}kx^{k-1}=n(1+x)^{n-1}.$$
> Plugging $x=1$ gives
> $$\sum_{k=0}^{n}\binom{n}{k}k=n2^{n-1}.$$

> **补全**：两条路线都默认 $k=0$ 项为 $0$（因为 $0\cdot\binom{n}{0}=0$），所以和式可以从 $k=1$ 写起；官方没有点明。另外，求导路线最后一步 “Plugging $x=1$” 印在下一页（p04）卷首，属于分页排版，不是缺步。

### 解题步骤

**路线 A：数位串里的 1（官方首选）**

1. 取全集 $S=\{0,1\}^n$，$|S|=2^n$。
2. 设 $N$ 为 $S$ 中全部串的 1 的总个数，准备用两种方式算 $N$。
3. 按位算：固定第 $i$ 位，其余 $n-1$ 位自由，故第 $i$ 位为 1 的串有 $2^{n-1}$ 个；$n$ 位合计 $n2^{n-1}$。
4. 按串算：恰有 $k$ 个 1 的串有 $\binom{n}{k}$ 个，每个贡献 $k$ 个 1，合计 $\sum_{k=0}^{n}k\binom{n}{k}$。
5. 两种算法数同一个 $N$，故 $\sum_{k=0}^{n}k\binom{n}{k}=n2^{n-1}$。

**路线 B：对二项式定理求导（官方备选）**

1. 写 $(1+x)^n=\sum_{k=0}^{n}\binom{n}{k}x^k$，这是关于 $x$ 的多项式恒等式。
2. 两边对 $x$ 求导：$n(1+x)^{n-1}=\sum_{k=0}^{n}k\binom{n}{k}x^{k-1}$。
3. 代 $x=1$：左边 $n2^{n-1}$，右边 $\sum_{k}k\binom{n}{k}$；$k=0$ 项为 $0$，故与题干的和式相同。
4. 说明这是恒等式在一点取值，两边都是有限和，无收敛问题。

**路线 C：帕斯卡恒等式归纳（补的一种，适合“只能用归纳”的场合）**

1. 记 $S_n=\sum_{k=0}^{n}k\binom{n}{k}$。基础 $n=1$：$S_1=1\cdot\binom{1}{1}=1=1\cdot2^0$。
2. 归纳假设 $S_n=n2^{n-1}$，要证 $S_{n+1}=(n+1)2^{n}$。
3. 用 $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$ 把 $S_{n+1}$ 拆成两块。
4. 第一块：$\sum_{k}k\binom{n}{k-1}$，令 $j=k-1$，得 $\sum_{j}(j+1)\binom{n}{j}=S_n+2^n$。
5. 第二块：$\sum_{k}k\binom{n}{k}=S_n$。
6. 合计 $S_{n+1}=2S_n+2^n=2n2^{n-1}+2^n=n2^n+2^n=(n+1)2^n$，归纳完成。

三条路线任选其一即可；路线 A 最短，路线 B 最快，路线 C 在“必须用归纳”的变体里才用。

**三条路线对比**：

| 路线 | 用时 | 适用场合 | 主要风险 |
|---|---|---|---|
| A 数位串的 1 | 3 分钟 | 题干出现 binary strings / number of ones | 忘了“每位的 1 占一半”，写成 $2^n$ |
| B 求导 | 2 分钟 | 题干出现 binomial expansion，或允许微积分 | 幂次 $x^{k-1}$ 写错，代值前没写全 |
| C 帕斯卡归纳 | 6 分钟 | 题干强制 “by induction” | 拆项丢 $2^n$，得 $n2^n$ 而不是 $(n+1)2^n$ |

**三项数值自检**（考场上一分钟能算完，专门用来抓 $2^n$ 与 $2^{n-1}$ 写反的错误）：

| $n$ | 左边逐项 | 左边 | 右边 $n2^{n-1}$ |
|---|---|---|---|
| 2 | $1\cdot2+2\cdot1$ | 4 | 4 |
| 3 | $1\cdot3+2\cdot3+3\cdot1$ | 12 | 12 |
| 4 | $1\cdot4+2\cdot6+3\cdot4+4\cdot1$ | 32 | 32 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “Consider all binary strings of length $n$” | 双计数要先选一个可数两遍的集合 | 直接对 $(1+x)^n$ 求导更快，但考场上若没想到就用数 1 |
| “each of $n$ bits is equal to 1 exactly for $2^{n-1}$ strings” | 固定一位，其余自由，乘法原理 | 按串数也可，但那样就绕回和式，失去第二种数法 |
| “there are $\binom{n}{k}$ strings with exactly $k$ ones” | 从 $n$ 位里选 $k$ 位放 1 | 这是把“串”按 1 的个数分类，分类标准唯一 |
| 和式从 $k=0$ 写起 | $k=0$ 项为 $0$，加不加不影响 | 从 $k=1$ 写起与题干一致，但求和上限仍写 $n$ |
| 求导路线 $kx^{k-1}$ | 幂法则，$x^k$ 求导得 $kx^{k-1}$ | 不能用积分，积分会引入 $1/(k+1)$ 的新系数 |
| 代 $x=1$ 而非 $x=0$ | $x=1$ 时 $x^{k-1}=1$，系数原样保留 | 代 $x=0$ 只剩 $k=1$ 项，得不到和式 |

> **验证**：`_final_work/verify/ch08-ones.py` 对 $n=1..40$ 用 `math.comb` 复算恒等式；$n\le12$ 时穷举全部 $2^n$ 个位串，核对 1 的总个数为 $n2^{n-1}$、恰 $k$ 个 1 的串数为 $\binom{n}{k}$；并逐项验证路线 C 的递推 $S_{n+1}=2S_n+2^n$。输出 `[ok] 2022Sum Q4: sum_(k=1..n) k*C(n,k)=n*2^(n-1) 对 n=1..40 全部成立`、`[ok] 2022Sum Q4: n<=12 穷举位串，1 的总个数 = n*2^(n-1)，且恰 k 个 1 的串数为 C(n,k)`、`[ok] 2022Sum Q4: S(n+1)=2*S(n)+2^n 给出 S(n+1)=(n+1)2^n，归纳步成立`。

### 易错点

1. **指数写成 $2^n$**。每位为 1 的串数是一半，即 $2^{n-1}$，不是 $2^n$。防法：$n=1$ 时只有串 “1”，$1=1\cdot2^0$，立刻能验。
2. **求导后忘记 $x^{k-1}$ 的幂次**，直接写成 $\sum k\binom{n}{k}x^k$。防法：写完整再代 $x=1$，$1^{k-1}=1$ 不改变系数。
3. **把 $k=0$ 项算进答案**。$0\cdot\binom{n}{0}=0$，加不加都对，但若写成 $\sum_{k=1}^{n}$ 就要保证上限仍是 $n$。
4. **路线 C 里丢掉 $+1$**。$\sum_k k\binom{n}{k-1}=\sum_j(j+1)\binom{n}{j}$ 拆成 $S_n+2^n$ 两块，漏掉 $2^n$ 就得 $n2^n$ 而不是 $(n+1)2^n$。
5. **用“每个串平均有 $n/2$ 个 1”当证明**。平均值是结论的推论，用它反推 $n2^{n-1}$ 是循环论证。

### 变体

- **平方和**：$\sum_{k}k^2\binom{n}{k}=n(n+1)2^{n-2}$。求导两次，或数“有序的 1 对”。
- **带权求和**：$\sum_{k}k\binom{n}{k}x^{k-1}=n(1+x)^{n-1}$，代 $x=-1$ 得 $\sum_k k\binom{n}{k}(-1)^{k-1}=0$（$n\ge2$）。
- **互补和**：由 $k$ 与 $n-k$ 对称，$\sum_k(n-k)\binom{n}{k}=n2^{n-1}$，与本题相加得 $n\sum_k\binom{n}{k}=n2^n$。
- **概率解释**：抛 $n$ 枚公平硬币，正面数的期望是 $n/2$；按“恰 $k$ 个正面”分类得 $\sum_k k\binom{n}{k}/2^n=n/2$，两边乘 $2^n$ 即本题。
- **换成组合数下标**：$\sum_{k=1}^{n}k\binom{n}{k}=\sum_{k=1}^{n}n\binom{n-1}{k-1}=n2^{n-1}$，用 $k\binom{n}{k}=n\binom{n-1}{k-1}$ 一步到位，是第四条路线。

---

## 题型 08.3 $\{0,1\}^n$ 上带约束的函数计数

### 识别特征

- 题干给 $f:\{0,1\}^n\to\{0,1\}^n$，问 “How many functions … are there that satisfy …”。
- 约束是逐点的：$f(x)\ne x$（无不动点）、$f(x)\ne x^{rev}$（避开反转串），没有“不同 $x$ 映到不同值”这类整体约束。
- 18 分三小问，按 (a) 无约束 → (b) 回文串数 → (c) 两条约束叠加，逐级加码。
- 题干写明 $n$ 是正偶数，因为 (b)(c) 的答案里有 $n/2$。

### 原题

> **来源**：2021F Q4（18 分）· PDF p03

> 4. (18 points) Let $n$ be a positive even integer.
>
> (a) (6 points) How many functions $f:\{0,1\}^n\to\{0,1\}^n$ are there that satisfy $f(x)\ne x$ for all $x\in\{0,1\}^n$? Justify your answer.
>
> (b) (6 points) Given a bit string $x\in\{0,1\}^n$, let $x^{rev}$ denote the string in $\{0,1\}^n$ obtained from $x$ by reversing the ordering of the bits of $x$. (e.g., the first bit of $x$ becomes the last bit of $x^{rev}$, etc.) How many strings $x\in\{0,1\}^n$ satisfy $x^{rev}=x$? Justify your answer.
>
> (c) (6 points) How many functions $f:\{0,1\}^n\to\{0,1\}^n$ are there that satisfy $f(x)\ne x$ and $f(x)\ne x^{rev}$ for all $x\in\{0,1\}^n$? Justify your answer.

### 官方答案

> **Solution:**
>
> **Part (a)** $(2^n-1)^{(2^n)}$. There are $2^n$ elements in the domain $\{0,1\}^n$ of $f$ and each of these elements can be mapped to any element in the codomain $\{0,1\}^n$ except for itself. Therefore, there are $2^n-1$ choices for each of the $2^n$ elements in the domain.
>
> **Part (b)** $2^{n/2}$. Since the first half of $x^{rev}$ determines the entire string, to construct a string $x\in\{0,1\}^n$ such that $x=x^{rev}$, one only needs to specify the first $n/2$ bits of the string $x$. There are 2 choices (either 0 or 1) for each of these $n/2$ bits, resulting in $2^{n/2}$ strings in total.
>
> **Part (c)** $(2^n-1)^{(2^{n/2})}(2^n-2)^{(2^n-2^{n/2})}$. There are $2^{n/2}$ choices of $x\in\{0,1\}^n$ such that $x=x^{rev}$. For each of these choices, it can be mapped to $2^n-1$ elements in the codomain $\{0,1\}^n$ except itself. There are $2^n-2^{n/2}$ choices of $x\in\{0,1\}^n$ such that $x\ne x^{rev}$. For each of these choices, it can be mapped to $2^n-2$ elements in the codomain except itself and its reverse. In total, there are $(2^n-1)^{2^{n/2}}(2^n-2)^{2^n-2^{n/2}}$ choices for $f$ such that $f(x)\ne x$ and $f(x)\ne x^{rev}$.

> **补全**：官方 (b) 的理由写作 “the first half of $x^{rev}$ determines the entire string”，本意是“$x=x^{rev}$ 时后 $n/2$ 位由前 $n/2$ 位镜像决定”，结论 $2^{n/2}$ 正确；答题时直接写 “$x$ is determined by its first $n/2$ bits” 更清楚。(c) 的两个因子次序也要对上：指数 $2^{n/2}$ 配底 $2^n-1$，指数 $2^n-2^{n/2}$ 配底 $2^n-2$。

### 解题步骤

总框架：函数计数 = 对定义域**每个点**单独数可选值，再用乘法原理相乘。本题定义域 $\{0,1\}^n$ 有 $2^n$ 个点，值域同样有 $2^n$ 个点。

**(a) 无不动点**

1. 定义域点数 $2^n$，每个点 $x$ 的禁令只有一条：$f(x)\ne x$。
2. 每个 $x$ 有 $2^n-1$ 个可选值。
3. 各点选择互不影响，相乘得 $(2^n-1)^{2^n}$。

**(b) 回文串**

1. 条件 $x=x^{rev}$ 把第 $i$ 位与第 $n+1-i$ 位绑成一对。
2. $n$ 为偶数时有 $n/2$ 对，每对两位相同，只需定前 $n/2$ 位。
3. 前 $n/2$ 位各有 2 种取法，共 $2^{n/2}$。

**(c) 两条禁令**

1. 关键观察：禁令的个数取决于 $x$ 是否回文。$x=x^{rev}$ 时两个禁令指向同一个值，实际只禁 1 个；$x\ne x^{rev}$ 时禁 2 个不同的值。
2. 回文点有 $2^{n/2}$ 个（(b) 的结论），每点可选 $2^n-1$ 个值，贡献 $(2^n-1)^{2^{n/2}}$。
3. 非回文点有 $2^n-2^{n/2}$ 个，每点可选 $2^n-2$ 个值，贡献 $(2^n-2)^{2^n-2^{n/2}}$。
4. 两类点互不重叠且合起来是全部定义域，逐点独立，相乘得 $(2^n-1)^{2^{n/2}}(2^n-2)^{2^n-2^{n/2}}$。
5. 校验 $n=2$：回文点 2 个（$00,11$），非回文点 2 个（$01,10$），$(4-1)^2(4-2)^2=9\cdot4=36$。

**底与指数各管什么**（把 (c) 拆开看，它其实只是把 (b) 的数放进了指数）：

- 底 $2^n-1$：值域有 $2^n$ 个点，禁掉 1 个（$f(x)\ne x$ 且 $x$ 回文时）。
- 底 $2^n-2$：值域禁掉 2 个互不相同的点（$x$ 与 $x^{rev}$，两者不同时）。
- 指数 $2^{n/2}$：定义域里**回文**的点数，来自 (b)。
- 指数 $2^n-2^{n/2}$：定义域里**非回文**的点数，$2^n$ 减 (b)。

底由值域决定，指数由定义域决定，两者互不影响——这就是 (c) 只需 (a) 与 (b) 两句就能写出来的原因。

**三个 $n$ 的数值**（$n$ 只能是正偶数，最小的三个是 2、4、6）：

| $n$ | $2^n$ | $2^{n/2}$ | (a) | (b) | (c) |
|---|---|---|---|---|---|
| 2 | 4 | 2 | $3^4=81$ | 2 | $3^2\cdot2^2=36$ |
| 4 | 16 | 4 | $15^{16}$ | 4 | $15^4\cdot14^{12}$ |
| 6 | 64 | 8 | $63^{64}$ | 8 | $63^8\cdot62^{56}$ |

$n=2$ 时 (a) 与 (c) 的值可以绕过公式、直接穷举全部 $256=4^4$ 个函数点数，脚本给出 $81$ 与 $36$，与公式一致。这一步专门用来排一个常见错：把 (c) 的两个指数都写成 $2^n$，会得到 $3^4\cdot2^4=1296$，比函数总数 $256$ 还多，一眼就知道算错了。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $(2^n-1)^{(2^n)}$ | 底 = 每点可选值，指数 = 定义域点数 | 写成 $(2^n-1)^{n}$ 是把定义域当成 $n$ 个点，错在指数 |
| “each of these elements can be mapped to any element … except for itself” | 函数无其他约束，逐点独立 | 若题目要求单射或满射，就要换成排列/容斥，见第 09 章题型 09.2 |
| $2^{n/2}$ | 回文串由前 $n/2$ 位决定，其余位镜像 | 写成 $2^n/2$ 是把“一半的位自由”误当成“一半的串” |
| “$2^{n/2}$ choices of $x$ such that $x=x^{rev}$” | 回文点的个数就是 (b) 的答案 | 这里必须引用 (b)，不能重新数一遍 |
| $(2^n-1)$ 配 $2^{n/2}$ | 回文点上 $x$ 与 $x^{rev}$ 是同一个值，只禁 1 个 | 若两点都禁 2 个，得到 $(2^n-2)^{2^n}=16$（$n=2$），比真实值 36 还小，错因就是把回文点的禁令数错了 |
| $(2^n-2)$ 配 $2^n-2^{n/2}$ | 非回文点上 $x\ne x^{rev}$，禁 2 个不同值 | 若只禁 1 个，会把 $f(x)=x^{rev}$ 的非法函数算进去 |

> **验证**：`_final_work/verify/ch08-functions.py` 在 $n=2$ 时穷举全部 $4^4=256$ 个函数，数出无不动点者 81 个、满足两条禁令者 36 个，分别等于 $(2^2-1)^{2^2}$ 与 $(2^2-1)^{2}(2^2-2)^{2}$；$n=2,4,6,8$ 时穷举回文串数得 $2,4,8,16=2^{n/2}$，并用“逐点可选值相乘”独立复算 (c) 的公式；$n=4$ 时公式展开为 $15^4\cdot14^{12}=2870129313999360000$。输出 `[ok] 2021F Q4(a): n=2 穷举 256 个函数，无不动点者 81 个 = (2^2-1)^(2^2)`、`[ok] 2021F Q4(c): n=2 穷举 256 个函数，36 个满足两条禁令 = 3^2 * 2^2`、`[ok] 2021F Q4(c): n=4 时公式取值 2870129313999360000 = 15^4 * 14^12`。

### 易错点

1. **指数写成 $n$ 或 $2n$**。定义域有 $2^n$ 个点，指数就是 $2^n$；$n=2$ 时 $3^2=9$ 与 $3^4=81$ 差一个量级，代小值即可发现。
2. **(c) 里对回文点也禁 2 个值**。回文点上 $x=x^{rev}$，两个禁令合并成一个，写成 $2^n-2$ 会少算。
3. **把回文点数当成 $2^{n/2-1}$**。首位没有特殊限制，$00\cdots0$ 也是回文；$n=2$ 时有 $00,11$ 两个，对应 $2^1=2$。
4. **认为 (c) 的答案等于 (a) 的答案**。两条禁令更严，答案必然更小；$n=2$ 时 36 与 81 明显不同，可作自检。
5. **把因子顺序配错**。写成 $(2^n-1)^{2^n-2^{n/2}}(2^n-2)^{2^{n/2}}$ 数值完全不同；记法是“禁 1 个的点少（$2^{n/2}$ 个），禁 2 个的点多（$2^n-2^{n/2}$ 个）”。
6. **擅自加单射条件**。题干只说 $f(x)\ne x$，不要求不同 $x$ 映到不同值；加了这个条件就变成另一个题。

### 变体

- **满射计数**：把 “任意函数” 换成 “onto functions”，要用容斥 $\sum_{j}(-1)^j\binom{m}{j}(m-j)^n$，见第 09 章题型 09.2。
- **单射计数**：$f:\{0,1\}^n\to\{0,1\}^n$ 的单射就是双射，共 $(2^n)!$ 个；若再加 $f(x)\ne x$ 就是错排（derangement），递推 $D_m=(m-1)(D_{m-1}+D_{m-2})$。
- **避开一个固定串**：$f(x)\ne x$ 且 $f(x)\ne \mathbf{0}$（全零串），每点禁 2 个（$x=\mathbf{0}$ 时禁 1 个），答案 $(2^n-2)^{2^n-1}(2^n-1)$，与 (c) 同一分类手法。
- **奇数长度**：$n$ 为奇数时回文串数是 $2^{(n+1)/2}$（中间位单独自由），(c) 的公式相应改为 $(2^n-1)^{2^{(n+1)/2}}(2^n-2)^{2^n-2^{(n+1)/2}}$。
- **$x^{rev}$ 换成循环移位**：约束变成 $f(x)\ne \sigma(x)$，$\sigma$ 无不动点时每点都禁 2 个，答案一律 $(2^n-2)^{2^n}$。

---

## 题型 08.4 委员会两级选择的双计数

### 识别特征

- 题干给三个参数 $m\le k<n$，结论是两个“组合数乘组合数”相等，两边都没有和式。
- 场景词 committee / subcommittee：“先选 $k$ 人，再从这 $k$ 人里选 $m$ 人”。
- 8 分，通常是一道 16 分题的前半；后半用本问推 $\gcd>1$，归第 06 章。
- 下标结构是“$n$ 选 $k$、$k$ 选 $m$”对“$n$ 选 $m$、$n-m$ 选 $k-m$”，一眼可辨。

### 原题

> **来源**：2021F Q2(a)（8 分）· PDF p02

> 2. (16 points) Let $m\le k<n$ be positive integers.
>
> (a) (8 points) Show that
> $$\binom{n}{k}\binom{k}{m}=\binom{n}{m}\binom{n-m}{k-m}.$$
>
> (b) (8 points) Show that
> $$\gcd\left(\binom{n}{m},\binom{n}{k}\right)>1.$$

*（(b) 见第 06 章《整除、gcd 与素数》题型 06.3；本题只解 (a)。）*

### 官方答案

> **Solution:**
>
> **Part (a)** The LHS gives the number of ways to choose a committee of $k$ members and select a subcommittee of size $m$ from the committee members.
>
> The RHS gives the number of ways to choose the subcommittee first, then fill out the committee with $k-m$ other members for a total of $k$ members on the committee.
>
> Thus, LHS and RHS are counting the same number.

### 解题步骤

1. **立场景**：从 $n$ 个人里组一个 $k$ 人委员会，委员会内再设一个 $m$ 人小组。
2. **数配对**：一个“配对”是 $(K,M)$，其中 $M\subseteq K\subseteq[n]$，$|K|=k$，$|M|=m$。目标是数配对数。
3. **先大后小（LHS）**：先选 $K$，有 $\binom{n}{k}$ 种；再从 $K$ 里选 $M$，有 $\binom{k}{m}$ 种；乘法原理得 $\binom{n}{k}\binom{k}{m}$。
4. **先小后补（RHS）**：先选 $M$，有 $\binom{n}{m}$ 种；再从剩下的 $n-m$ 人里选 $k-m$ 人补进委员会，有 $\binom{n-m}{k-m}$ 种；得 $\binom{n}{m}\binom{n-m}{k-m}$。
5. **建双射**：两边的对象其实是同一批配对 $(K,M)$，只是生成顺序不同。把配对改写成 $(M,E)$，其中 $E=K\setminus M$，则 $|E|=k-m$ 且 $E\cap M=\varnothing$，于是 $(K,M)\leftrightarrow(M,E)$ 两个方向都唯一，RHS 的 $\binom{n}{m}\binom{n-m}{k-m}$ 正是数 $(M,E)$。
6. **结论**：两边数的是同一个配对集合，故相等。
7. **校验**：$n=6,k=4,m=2$，LHS $\binom{6}{4}\binom{4}{2}=15\cdot6=90$，RHS $\binom{6}{2}\binom{4}{2}=15\cdot6=90$。

**(n,k,m) 的小例表**：

| $n$ | $k$ | $m$ | LHS $\binom{n}{k}\binom{k}{m}$ | RHS $\binom{n}{m}\binom{n-m}{k-m}$ |
|---|---|---|---|---|
| 6 | 4 | 2 | $15\cdot6=90$ | $15\cdot6=90$ |
| 7 | 5 | 3 | $21\cdot10=210$ | $35\cdot6=210$ |
| 8 | 3 | 1 | $56\cdot3=168$ | $8\cdot21=168$ |

第一行两侧数值完全相同（因为 $\binom{6}{4}=\binom{6}{2}$），看不出对错；校验要挑两侧不相等的行，比如第二行的 $210=210$、第三行的 $168=168$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “choose a committee of $k$ members and select a subcommittee of size $m$” | 双计数的对象是“委员会 + 小组”这一对 | 直接展开阶乘也能证，但两边共有 $k!$、$m!$ 等因子，约分易错 |
| $\binom{n}{k}\binom{k}{m}$ | 先大后小，第二个因子从第一个因子的结果里挑 | 写成 $\binom{n}{k}\binom{n}{m}$ 会把小组选到委员会外面去 |
| $\binom{n}{m}\binom{n-m}{k-m}$ | 先小后补，补的人数必须是 $k-m$ | 写成 $\binom{n-m}{k}$ 会把小组的人重复算进委员会 |
| “fill out the committee with $k-m$ other members” | 小组已占 $m$ 个名额，委员会还差 $k-m$ 个 | 这个 $k-m$ 是本题唯一需要想的数，写错就全错 |
| “counting the same number” | 两边是同一配对集合的两种数法 | 只说明“两边都等于某个数”不算证明，必须落到同一集合 |

> **验证**：`_final_work/verify/ch08-committee.py` 对 $1\le m\le k<n\le12$ 的 286 组参数用 `math.comb` 复算；在 $n=6,k=4,m=2$ 上穷举全部 $(K,M)$ 配对得 90 个，与“先选小组再补人”的 90 个逐一对应；并验证变体 $\sum_m\binom{n}{m}\binom{m}{k}=\binom{n}{k}2^{n-k}$ 与三级选择恒等式。输出 `[ok] 2021F Q2(a): C(n,k)C(k,m)=C(n,m)C(n-m,k-m) 在 1<=m<=k<n<=12 的 286 组上成立`、`[ok] 2021F Q2(a): n=6,k=4,m=2 穷举 (K,M) 配对 90 个，先选小组再补人同为 90 个`。

### 易错点

1. **RHS 第二因子写成 $\binom{n-m}{k}$**。补的人是 $k-m$ 个，不是 $k$ 个；这是本题第一失分点。
2. **先选小组后补人时把小组算进“剩下的人”**。剩下的是 $n-m$ 人，不是 $n$ 人；写成 $\binom{n}{k-m}$ 会重复计数。
3. **把两个组合数的次序记反**。LHS 是“大数在外”，RHS 是“小数在外”；记法是“先定的那个群体写在最外层”。
4. **只说“两种方法都数委员会”**，不说小组。少了 $M$ 这一层，两边都退化成 $\binom{n}{k}$，等式不成立。
5. **忽略 $m\le k$ 的前提**。$m>k$ 时 $\binom{k}{m}=0$，等式两边都为 0，属平凡情形，题干已排除。

### 变体

- **三级选择**：$\binom{n}{k}\binom{k}{m}\binom{m}{j}=\binom{n}{j}\binom{n-j}{m-j}\binom{n-m}{k-m}$，按“先定最内层”重排三次。
- **对 $m$ 求和**：$\sum_{m=k}^{n}\binom{n}{m}\binom{m}{k}=\binom{n}{k}2^{n-k}$，把 $\binom{n}{m}\binom{m}{k}$ 换成 $\binom{n}{k}\binom{n-k}{m-k}$ 后对 $m$ 求和。
- **gcd 应用**：由 (a) 得 $\binom{k}{m}\cdot\binom{n}{k}=\binom{n}{m}\binom{n-m}{k-m}$，若 $\gcd\left(\binom{n}{m},\binom{n}{k}\right)=1$，则 $\binom{n}{m}\mid\binom{k}{m}$；但 $m<k<n$ 时 $0<\binom{k}{m}<\binom{n}{m}$，整除不可能，故 $\gcd>1$。这正是官方 (b) 的证法，其结尾印在 p03 页首：“$\binom{n}{m}>\binom{k}{m}$, resulting in a contradiction”；详见第 06 章题型 06.3。
- **对称形式**：$\binom{n}{k}\binom{n-k}{m}=\binom{n}{m}\binom{n-m}{k}$，与本题等价，只是把“小组”换成“补集”。
- **多项式系数版**：$\binom{n}{k}\binom{k}{m}=\frac{n!}{m!\,(k-m)!\,(n-k)!}$，右边三个阶乘对应三个互不相交的块，这是第 09 章“分组”计数的原型。

---

## 题型 08.5 单位根滤波与模 $p$ 子集和计数

### 识别特征

- 题干给 $f(x)=(1+x)(1+x^2)\cdots(1+x^n)$，系数记作 $c_0,\dots,c_{n(n+1)/2}$，指数上限是三角数。
- 出现 $p\ge3$ 素数、$n\ge p$ 且 $p\mid n$、$x\in\mathbb{C}$、$x^p=1$——复数与模 $p$ 同时出现，全卷只此一处。
- 三小问按“系数含义（8 分）→ 单位根存在性（4 分）→ 闭式（4 分）”递进，最后一问只要一个分数。
- 属课堂拓展（生成函数），但官方解法只用等比数列求和与 $x^p-1$ 的因式分解。

### 原题

> **来源**：2024F Q6（16 分）· PDF p04

> 6. (16 points) Let $p\ge3$ be prime and $n\ge p$ be a multiple of $p$. Let $f(x)=(1+x)(1+x^2)\cdots(1+x^n)$, $x\in\mathbb{C}$, be a polynomial function defined on the complex domain. Denote the coefficients of the polynomial $f(x)$ as $c_0,\dots,c_{n(n+1)/2}$, namely,
> $$f(x)=c_0+c_1x+c_2x^2+\cdots+c_{n(n+1)/2}x^{n(n+1)/2}.$$
>
> (a) (8 points) Let $0\le m\le n(n+1)/2$ be an integer. Show that there are exactly $c_m$ many subsets of $\{1,2,\dots,n\}$ such that the sum of the elements of the subset is $m$.
>
> (b) (4 points) Let $0\le m\le n(n+1)/2$ be an integer. Show that there exist $p$ distinct nonzero numbers $x_1,\dots,x_p\in\mathbb{C}$, such that $x_p=1$, and if and only if $m$ is not a multiple of $p$, the sum $c_mx_1^m+c_mx_2^m+\cdots+c_mx_p^m=0$.
>
> (c) (4 points) Find, in closed form, the number of subsets of $\{1,2,\dots,n\}$, the sum of whose elements is a multiple of $p$.

### 官方答案

> **Solution:**
>
> (a) By expanding the definition of $f(x)$ we obtain $2^n$ terms, which forms a one-to-one correspondence with all $2^n$ subsets of $\{1,2,\dots,n\}$, where the inclusion of $k$ corresponds to selecting $x^k$ in the term $1+x^k$, and the exclusion of $k$ corresponds to the selection of 1 in the term $1+x^k$, $1\le k\le n$. Each subset that sums up to $m$ contributes 1 to the coefficient $c_m$, which means $c_m$ is the number of such subsets.
>
> (b) It suffices to have $x_k=e^{2k\pi i/p}$, $1\le k\le p$, where $i$ is the imaginary unit.
>
> (c) Let $h=n(n+1)/(2p)$. With the values $x_1,\dots,x_p$ in the previous part, we have
> $$f(x_1)+\cdots+f(x_p)=c_0(x_1^0+\cdots+x_p^0)+c_p(x_1^p+\cdots+x_p^p)+\cdots+c_{hp}(x_1^{hp}+\cdots+x_p^{hp})=p(c_0+c_p+\cdots+c_{hp}).$$
> Then
> $$c_0+c_p+\cdots+c_{hp}=\frac{1}{p}(f(x_1)+\cdots+f(x_p))=\frac{1}{p}2^n+\frac{1}{p}(f(x_1)+\cdots+f(x_{p-1})).$$
> Because $(k\cdot1,\dots,k\cdot p)$ is a permutation of $(1,\dots,p)$ modulo $p$,
> $$f(x_1)+\cdots+f(x_{p-1})=(p-1)f(x_1)=(p-1)(1+x_1)\cdots(1+x_1^n)=(p-1)((1+x_1)\cdots(1+x_1^p))^{n/p}=(p-1)((1+x_1)\cdots(1+x_p))^{n/p}.$$
> By $x^p-1=(x-x_1)\cdots(x-x_p)$, $\forall x\in\mathbb{C}$, we have $(1+x_1)\cdots(1+x_p)=2$. Subsequently, the number of such subsets, which is $c_0+c_p+\cdots+c_{hp}$, is $\frac{1}{p}2^n+\frac{p-1}{p}2^{n/p}$.
>
> **Remark:** This is an example of applying generating functions (though not the ordinary generating function) to solve number theory tasks. It leverages a fact that by letting $x_k=e^{2k\pi i/p}$, the group $\{x_1,\dots,x_p\}$ in the complex domain is isomorphic to the cyclic group $\mathbb{Z}_p$.

> **补全**：(b) 官方只给 “It suffices to have $x_k=e^{2k\pi i/p}$”，没有验证和式何时为零。补出：$\sum_{k=1}^{p}x_k^m=\sum_{j=0}^{p-1}\omega^{jm}$，$p\mid m$ 时每项为 1，和为 $p$；$p\nmid m$ 时 $\omega^m\ne1$，等比求和得 $\frac{1-\omega^{mp}}{1-\omega^m}=0$。又因 $c_m\ge1$（子集和取遍 $[0,n(n+1)/2]$ 的每个整数），故 $c_m\sum_kx_k^m=0$ 当且仅当 $p\nmid m$。(c) 中 “$(k\cdot1,\dots,k\cdot p)$ is a permutation” 一句还要补上“且 $n$ 是 $p$ 的倍数，故每个剩余类出现 $n/p$ 次”，否则指数 $n/p$ 来路不明。

> **勘误**：(b) 的题面英文本身别扭——“such that $x_p=1$, and if and only if $m$ is not a multiple of $p$, the sum … $=0$”，页面图与 PDF 文本一致，不是抽取错误；正确读法是“取 $\{1,\dots,p\}$ 的 $p$ 个 $p$ 次单位根，使 $\sum_{k=1}^{p}c_mx_k^m=0$ 当且仅当 $p\nmid m$”。另，(c) 的收尾行在 PDF 文本层被压平成 “p2n + p−1p 2n/p”，页面图（p05）实为 $\frac{1}{p}2^n+\frac{p-1}{p}2^{n/p}$，两者等价，照页面图抄即可。

### 解题步骤

1. **读生成函数**：$f(x)=\prod_{i=1}^{n}(1+x^i)$，展开时每个因子二选一（取 $1$ 或取 $x^i$），共 $2^n$ 项，与子集一一对应；$x^k$ 对应“$k$ 在子集里”。
2. **定系数含义**：合并同类项后，$c_m$ 就是和为 $m$ 的子集个数，这是 (a) 的全部内容。
3. **写出目标**：所求为 $N=c_0+c_p+c_{2p}+\cdots+c_{hp}$，其中 $h=n(n+1)/(2p)$ 是最高次除以 $p$ 的商（$n$ 是 $p$ 的倍数，故 $h$ 为整数）。
4. **立滤波引理**：对 $\omega=e^{2\pi i/p}$，$\frac{1}{p}\sum_{j=0}^{p-1}\omega^{jk}$ 在 $p\mid k$ 时为 $1$，否则为 $0$。理由：$p\mid k$ 时每项都是 1；否则 $\omega^k\ne1$，等比求和 $\frac{1-\omega^{kp}}{1-\omega^k}=0$。
5. **套到 $c_m$ 上**：$N=\sum_{m=0}^{hp}c_m\cdot\frac{1}{p}\sum_{j=0}^{p-1}\omega^{jm}=\frac{1}{p}\sum_{j=0}^{p-1}\sum_{m}c_m\omega^{jm}=\frac{1}{p}\sum_{j=0}^{p-1}f(\omega^j)$。
6. **算 $j=0$**：$f(1)=\prod_{i=1}^{n}(1+1)=2^n$。
7. **算 $j\ne0$**：$f(\omega^j)=\prod_{i=1}^{n}(1+\omega^{ji})$。因 $\gcd(j,p)=1$，映射 $i\mapsto ji\pmod p$ 是 $\mathbb{Z}_p$ 上的排列；又 $n$ 是 $p$ 的倍数，每个剩余类恰出现 $n/p$ 次，故 $f(\omega^j)=\left[\prod_{r=0}^{p-1}(1+\omega^r)\right]^{n/p}$。
8. **算括号**：由 $x^p-1=\prod_{r=0}^{p-1}(x-\omega^r)$ 代 $x=-1$，得 $(-1)^p-1=\prod_{r}(-1-\omega^r)=(-1)^p\prod_r(1+\omega^r)$。$p$ 为奇素数，$(-1)^p=-1$，故 $-2=-\prod_r(1+\omega^r)$，即 $\prod_r(1+\omega^r)=2$。
9. **合并**：$j=0$ 一项 $2^n$，$j=1,\dots,p-1$ 共 $p-1$ 项每项 $2^{n/p}$，故 $N=\frac{1}{p}\left(2^n+(p-1)2^{n/p}\right)$。
10. **校验**：$p=n=3$ 时 $N=(8+2\cdot2)/3=4$；手数 $\{1,2,3\}$ 中和为 3 的倍数的子集：$\varnothing,\{3\},\{1,2\},\{1,2,3\}$，正好 4 个。

**两个因子与指数分别从哪来**（这是 (c) 唯一需要理解而不是背的地方）：

- $2^n$ 来自 $j=0$：$f(1)=\prod_{i=1}^{n}(1+1)=2^n$，等于把所有子集不分类地数了一遍。
- $2^{n/p}$ 来自每个非零 $j$：$f(\omega^j)$ 是 $n$ 个因子 $(1+\omega^{ji})$ 的积，$i$ 跑遍 $1..n$ 时 $ji \bmod p$ 把每个剩余类各取 $n/p$ 次，于是积等于 $\left[\prod_{r=0}^{p-1}(1+\omega^r)\right]^{n/p}$；括号里那一轮 $p$ 个因子由 $x^p-1$ 的因式分解在 $x=-1$ 处定为 2，所以剩 $2^{n/p}$。指数 $n/p$ 是“轮数”，不是 $n$。
- $p-1$ 是 $j$ 的个数：$j=1,\dots,p-1$ 每个贡献同样一项。
- 除以 $p$ 是滤波的平均，$p$ 个 $j$ 里只有一个留下。

三个数拼起来就是 $\frac{2^n+(p-1)2^{n/p}}{p}$。

**数值表**：

| $p$ | $n$ | $2^n$ | $2^{n/p}$ | $\frac{2^n+(p-1)2^{n/p}}{p}$ | 穷举 |
|---|---|---|---|---|---|
| 3 | 3 | 8 | 2 | 4 | 4 |
| 3 | 6 | 64 | 4 | 24 | 24 |
| 5 | 5 | 32 | 2 | 8 | 8 |
| 5 | 10 | 1024 | 4 | 208 | 208 |
| 7 | 7 | 128 | 2 | 20 | 20 |

这张表顺便校准直觉：$n$ 大时密度趋于 $1/p$，$(p,n)=(5,10)$ 给出 $208/1024\approx0.203$，已经贴近 $1/5$；而 $n=p$ 时密度是 $(2^p+2p-2)/(p2^p)$，明显偏高。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “$2^n$ terms … one-to-one correspondence with all $2^n$ subsets” | 每个因子是一个开关，$n$ 个开关给出 $2^n$ 种组合 | 用二项式定理硬展开 $\prod(1+x^i)$ 得不到简洁系数，生成函数才是正路 |
| $c_m$ = 和为 $m$ 的子集数 | 合并同类项时，每个贡献 $x^m$ 的项恰对应一个和为 $m$ 的子集 | 这里不需要“不同子集是否同和”的信息，重复的项会自动累加 |
| $h=n(n+1)/(2p)$ | 最高次是 $\sum_{i=1}^{n}i=n(n+1)/2$，只有 $p$ 的倍数次才进和式 | 写成 $n(n+1)/2$ 就把余数不为 0 的系数也加进来，结果变成 $2^n$（全部子集），不再是一类 |
| $\frac{1}{p}\sum_j\omega^{jm}$ | 滤波引理：只有 $p\mid m$ 的项留下，且留下时值为 1 | 不用滤波就得逐个算 $c_m$，计算量是 $O(n^2)$ 且没有闭式 |
| $f(\omega^j)=\left[\prod_r(1+\omega^r)\right]^{n/p}$ | $n$ 是 $p$ 的倍数，每个剩余类出现 $n/p$ 次 | 若 $n$ 不是 $p$ 的倍数，各 $j$ 的乘积不同，就没有统一闭式 |
| $\prod_r(1+\omega^r)=2$ | 在 $x^p-1=\prod(x-\omega^r)$ 中代 $x=-1$ | 直接算 $p$ 个复数乘积也能得 2，但要用 $\omega$ 的对称性，不如因式分解快 |
| $\frac{1}{p}2^n+\frac{p-1}{p}2^{n/p}$ | 通分即 $\frac{2^n+(p-1)2^{n/p}}{p}$，两种写法等价 | 官方写成分式和，PDF 文本抽取会把分数线压平，读页面图为准 |

> **验证**：`_final_work/verify/ch08-roots.py` 用 `cmath` 取 $\omega=e^{2\pi i/p}$，对 $p=3,5,7$ 验证滤波引理 $\sum_j\omega^{jk}\in\{p,0\}$ 与 $\prod_r(1+\omega^r)=2$；对 $(p,n)=(3,3),(3,6),(5,5),(5,10),(7,7)$ 直接算 $\frac{1}{p}\sum_j\prod_i(1+\omega^{ji})$，与闭式 $\frac{2^n+(p-1)2^{n/p}}{p}$ 及穷举子集的结果三方一致；$n\le8$ 时逐项核对 $\prod(1+x^i)$ 的系数等于子集和分布。输出 `[ok] 2024F Q6(c): p=3, n=3 滤波值 4.000000 = 闭式 4 = 穷举 4`、`[ok] 2024F Q6(c): p=5, n=10 滤波值 208.000000 = 闭式 208 = 穷举 208`、`[ok] 2024F Q6(c): n=p=3 得 (8+4)/3 = 4`。

### 易错点

1. **漏掉 $1/p$**。滤波是“平均”，$\sum_j\omega^{jm}$ 在 $p\mid m$ 时等于 $p$ 而不是 1，必须除以 $p$ 才是指示函数。
2. **把 $j\ne0$ 的项当成 0**。为零的是 $\sum_k\omega^{jk}$（对 $k$ 求和），不是 $\prod_i(1+\omega^{ji})$（对 $i$ 求积）；两者一字之差，结论相反。
3. **指数写成 $n$ 而不是 $n/p$**。每个剩余类出现 $n/p$ 次，不是 $n$ 次；$n=p$ 时两者相同，容易蒙对，换成 $n=2p$ 立刻暴露。
4. **代 $x=-1$ 时符号弄反**。$p$ 为奇素数，$(-1)^p=-1$，于是 $(-1)^p-1=-2$，两边同除 $(-1)^p$ 得乘积为 2；若把 $p$ 当偶数会得 0。
5. **$j$ 的个数写成 $p$**。$j=0$ 已单独算过，剩下 $p-1$ 项；写成 $p$ 项会多算一个 $2^{n/p}$。
6. **$h$ 漏除 $p$**。$h=n(n+1)/(2p)$ 是“最高次里有多少个 $p$ 的倍数”，写成 $n(n+1)/2$ 会把所有系数都算进去。

### 变体

- **落在指定剩余类**：求和 $\equiv a\pmod p$ 的子集数为 $N_a=\frac{1}{p}\sum_{j=0}^{p-1}\omega^{-ja}f(\omega^{j})$。$a\equiv0$ 时即本题的 $\frac{2^n+(p-1)2^{n/p}}{p}$；$a\not\equiv0$ 时 $\sum_{j=1}^{p-1}\omega^{-ja}=-1$，得 $\frac{2^n-2^{n/p}}{p}$。$p=n=3$ 时两式分别给 4 与 2，$4+2+2=8$ 正好是全部子集数。
- **换成模 $p$ 的 $r$ 次幂**：数 $\sum_{i\in T}i^r\equiv0\pmod p$ 的子集，把 $f$ 换成 $\prod_i(1+x^{i^r})$，滤波那一步照旧；但 $\prod_r(1+\omega^r)=2$ 不再成立，因为 $\{i^r\bmod p\}$ 不是均匀的（$r=0$ 时全落在 1，$r=2$ 时只有二次剩余），闭式要按重数写。
- **$p=2$ 的退化**：$p=2$ 时 $x^2-1$ 在 $x=-1$ 处给出 $0=\prod_r(-1-\omega^r)$，即 $\prod_r(1+\omega^r)=0$，闭式只剩 $\frac{2^n}{2}=2^{n-1}$——“和为偶的子集恰有一半”，与“奇偶各半”的直觉一致；题干限定 $p\ge3$ 正是为了避开这个退化。
- **当成傅里叶反演看**：记 $N_a$ 为和 $\equiv a\pmod p$ 的子集数，$(N_0,\dots,N_{p-1})$ 就是系数序列按模 $p$ 折叠后的分布，而 $f(\omega^j)$ 是它的第 $j$ 个离散傅里叶系数；单位根滤波 $\frac{1}{p}\sum_j$ 正是 $\mathbb{Z}_p$ 上的反演公式。这一句解释了 (c) 里“除以 $p$ 再求和”的来路，也说明为什么结果里会出现 $2^n$ 与 $2^{n/p}$ 两种尺度。
- 08.5(a) 与第 02 章题型 02.1 的幂集计数同源：都是“每个元素取或不取”，只是这里给每个元素配了权重 $x^i$。

