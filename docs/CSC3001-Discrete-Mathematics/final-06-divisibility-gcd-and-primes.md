---
title: 06 整除、gcd 与素数（Divisibility, GCD and Primes）
---

# 06 整除、gcd 与素数

> **真题分布**：2021F Q1(16 分，p2)、2021F Q2(b)(8 分，p2–p3)、2023S Q4(16 分，p2–p3) —— 共 3 题 40 分
> **考频**：★★★☆☆（7 套 Final 中 2 套出现，共 3 题 40 分；2021F 连出 Q1 与 Q2(b)，2023S 出 Q4。它是第 07 章模算术的入口，Fermat 小定理与乘法阶在后面反复出现）

> **一句话**：卷面只给三种面孔——给 $x^k-1$ 数 $p$ 的倍数、把 $1,\dots,2n$ 分成 $n$ 个盒子做鸽巢、把二项式系数写成乘积后反证 $\gcd>1$。

## 这个课题在考什么

06 在 7 套 Final 里出现 3 题（分布在 2 套），共 40 分，三题都嵌在 16 分的两问结构里（06.3 只取 2021F Q2 的 (b)）。题号落在 Q1、Q2、Q4，属于卷面前半段；难度低于图论与匹配，但每一步都要能回溯到定义，靠语感写不动。

卷面形式只有三类。第一类是**倍数计数**：给一个没有小因子的 $x$、一个素数 $p$，问 $\{x-1,\dots,x^n-1\}$ 里有多少个 $p$ 的倍数，或者证明至少有 $\lfloor n/p\rfloor$ 个。第二类是**鸽巢**：从 $\{1,\dots,2n\}$ 任取 $n+1$ 个，证明必有一对互素，或者必有一个整除另一个。第三类是**组合数的 gcd**：证明 $\gcd(\binom{n}{m},\binom{n}{k})>1$。

这三类题的共同底层是“整除”这一种关系。倍数计数把它翻译成同余 $x^k\equiv1\pmod p$；鸽巢把它翻译成“盒子里的两个数满足某种整除关系”；组合数题把它翻译成“约分后谁整除谁”。06.1(a) 要求算出具体个数，其余各问只要求证明存在性或下界，并不要求把公共因子或倍数逐个列出。

分值与位置：06.1 是 16 分（8+8），06.2 是 16 分（8+8），06.3 是 8 分（寄在 2021F Q2 的 (b)）。06.1(b) 是 (a) 的一般化，可用 (a) 的具体计算校验；06.2(b) 与 (a) 共用“$n$ 个盒子”的思想但盒子不同；06.3(b) 直接用 (a) 的恒等式。06.3 丢前一问几乎写不下去，06.1 的 (a) 可给 (b) 提供具体校验，06.2 两问各自独立。

从阅卷角度看，这三题只查三件事：有没有把题设翻译成可运算的条件、有没有用对定理的前提、结论有没有落回题干。证明题的过程分按“链”给，链断一处，后面的结论即使对也拿不到全分；计算题的过程分按“对象”给，只写数字不写是哪几个数，通常扣一半。

| 常见失分 | 具体表现 | 防法 |
|---|---|---|
| 定理前提没验 | 用 Fermat 前不证 $\gcd(x,p)=1$ | 写定理前先写前提，哪怕只有一句 |
| 盒子数错 | 06.2(b) 把 $n$ 个奇数部分当成 $2n$ 个 | 先列盒子再数，不凭印象 |
| 只证一半 | 06.3 反设后不用 $\gcd=1$ | 在用到互素的那一步旁边标“反设” |
| 结论没落地 | 算出 $2$ 或写出矛盾就停 | 最后一句复述题干的目标 |

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| How many numbers in $\{x-1,\dots,x^n-1\}$ are multiples of $p$? | 逐项算余数，找周期 | 8 |
| Show at least $\lfloor n/p\rfloor$ are multiples of $p$ | Fermat 小定理造出 $\lfloor n/(p-1)\rfloor$ 个倍数，再与 $\lfloor n/p\rfloor$ 比较 | 8 |
| $n+1$ numbers from $\{1,\dots,2n\}$: two are coprime | 分成 $n$ 个相邻对，鸽巢 | 8 |
| Same setting: one divides another | 按奇数部分 $2^t(2j+1)$ 分成 $n$ 个盒子 | 8 |
| Show $\gcd(\binom{n}{m},\binom{n}{k})>1$ | 反证 + 双计数恒等式 + 欧几里得引理 + 单调性 | 8 |

**与其它章节的接口**：06.1 的 Fermat 小定理是第 07 章《模算术与欧拉定理》的起点，那里把指数 $p-1$ 换成 $\varphi(N)$；06.2 的鸽巢一般形式（盒子更多、结论更绕）见第 09 章《星星棒、满射与鸽巢》；06.3 的 (a) 是第 08 章《双计数与组合恒等式》题型 08.4 的原题，本章只引用结论。

复习顺序建议先 06.1 再 06.3，最后 06.2。06.1 练“同余 + 取整”，06.3 练“反证 + 整除链”，两者都是纯代数；06.2 的鸽巢要自己造盒子，最吃经验，放在有前两题的手感之后再看。若只剩一天，优先背 06.1(b) 的五句话与 06.3 的反证链，06.2 记住“相邻对”和“奇数部分”两个盒子即可。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 整除（divisibility） | $a\mid b$ 表示存在整数 $k$ 使 $b=ak$；$a\mid0$ 对一切 $a\ne0$ 成立 | 把“是倍数”改写成等式，便于代入 |
| 2 | 带余除法（division algorithm） | $a=bq+r$，$0\le r<b$，$q=\lfloor a/b\rfloor$ | 取余数、判定余数为 $0$ |
| 3 | 最大公因数（gcd） | $\gcd(a,b)$ 是同时整除 $a,b$ 的最大正整数；$\gcd(a,b)=\gcd(b,a\bmod b)$ | 欧几里得算法；$\gcd(k,k+1)=1$ |
| 4 | 互素（coprime） | $\gcd(a,b)=1$；等价于存在整数 $u,v$ 使 $ua+vb=1$ | 题干 “gcd … is 1” 的翻译 |
| 5 | 素数（prime） | $p>1$，正因子只有 $1,p$；合数必有素因子 $\le\sqrt n$ | 反证时取最小素因子 |
| 6 | 唯一分解（unique factorization） | $n=\prod p_i^{e_i}$；特别地 $n=2^t q$，$q$ 为奇数，$t\ge0$ | 06.2(b) 的“奇数部分” |
| 7 | 同余（congruence） | $a\equiv b\pmod p$ 当且仅当 $p\mid(a-b)$ | Fermat 小定理的语言 |
| 8 | Fermat 小定理 | $p$ 素，$p\nmid a$ ⇒ $a^{p-1}\equiv1\pmod p$ | 06.1(b) 的引擎 |
| 9 | 乘法阶（multiplicative order） | $\operatorname{ord}_p(a)$ 是最小的 $d>0$ 使 $a^d\equiv1\pmod p$；$d\mid p-1$ | 把“至少”升级为精确计数 $\lfloor n/d\rfloor$ |
| 10 | $p$-adic 赋值 | $v_p(N)$ 是 $p$ 在 $N$ 中的指数；$v_p(ab)=v_p(a)+v_p(b)$ | 判断两个数是否有公共素因子 |
| 11 | 勒让德公式（Legendre） | $v_p(n!)=\sum_{i\ge1}\lfloor n/p^i\rfloor$ | 算 $v_p(\binom{n}{k})$ |
| 12 | Kummer 定理 | $v_p(\binom{n}{k})$ 等于在 $p$ 进制下做 $k+(n-k)$ 的进位次数 | 复核公共素因子，见 06.3 变体 |
| 13 | 组合数 | $\binom{n}{k}=\frac{n!}{k!(n-k)!}$；$1\le m\le k<n$ ⇒ $\binom{k}{m}<\binom{n}{m}$ | 06.3 反证的最后一步 |
| 14 | 鸽巢原理（pigeonhole） | $N$ 个物体放进 $M<N$ 个盒子，必有一盒至少 $2$ 个 | 06.2 两问共用 |
| 15 | 欧几里得引理（Euclid's lemma） | 若 $\gcd(a,b)=1$ 且 $a\mid bc$，则 $a\mid c$ | 06.3 从 $\binom{n}{m}\mid\binom{n}{k}\binom{k}{m}$ 脱去 $\binom{n}{k}$ |

最容易混的是五件事。

第一件：**下界不是精确值**。Fermat 只保证 $x^{p-1},x^{2(p-1)},\dots$ 这些位置是倍数，共 $\lfloor n/(p-1)\rfloor$ 个；若 $x$ 模 $p$ 的阶更小，实际倍数更多。例：$x=7,p=3$ 时 $7\equiv1\pmod3$，阶为 $1$，$k=1,2,3,4$ 全是倍数，精确值是 $4$，而官方下界 $\lfloor4/2\rfloor=2$ 仍只是下界。

第二件：**鸽巢的盒子必须覆盖全部对象且两两不交**。06.2(a) 的盒子是相邻对 $(1,2),(3,4),\dots$，06.2(b) 的盒子是“奇数部分相同”的等价类。两套盒子不能混用：相邻对里两个数互素，但不保证整除；奇数部分相同的两个数保证整除，但不保证互素。

第三件：**$\gcd>1$ 不需要找出公共素因子**。06.3 的官方路线是反证：假设 $\gcd=1$，由恒等式推出 $\binom{n}{m}\mid\binom{k}{m}$，再用 $\binom{k}{m}<\binom{n}{m}$ 矛盾。整条链没有算任何一个具体的素数。

第四件：**$p$-adic 是复核工具，不是 06.3 的官方路线**。$v_p$ 与 Kummer 定理能把“哪个素数同时整除两个组合数”算清楚，适合检查具体例子；但一般证明用反证更短。考试时若题目只要求 $>1$，不要展开 $p$-adic 计算。

第五件：**欧几里得引理的方向**。它的形式是“互素 + 整除乘积 ⇒ 整除因子”，前提是 $\gcd(a,b)=1$；若 $a,b$ 不互素，只能得到 $a/\gcd(a,b)\mid c$。06.3 的反设正好提供这个前提，所以那一步不能省，也不能把“互素”换成“都是素数”。

记号约定：$\lfloor x\rfloor$ 是向下取整，$\operatorname{ord}_p(a)$ 是乘法阶，$v_p(N)$ 是 $p$-adic 赋值；三者都只取非负整数，比较时直接用整数不等式，不写小数。

> **本章口诀**：幂减一想周期，$\{1,\dots,2n\}$ 取 $n+1$ 想分盒，组合数 gcd 想约分反证。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. **圈范围**：把 $n,x,p$、$1\le m\le k<n$、$n+1$ 个、$\{1,\dots,2n\}$ 这些量词圈出来，确认哪些是变量、哪些是固定常数。
2. **翻译关键词**：“no divisor $\le n$ except 1”译成“与每个 $\le n$ 的素数互素”；“arbitrarily selected”译成“对任意子集”；“$\gcd>1$”译成“不是互素”。
3. **选引擎**：出现 $x^k-1$ 与素数 $p$ 选 Fermat；出现“$n+1$ 个对象、$n$ 个类别”选鸽巢；出现组合数与整除选双计数恒等式。
4. **造对象**：Fermat 题造出指数 $p-1,2(p-1),\dots$；鸽巢题造出 $n$ 个盒子；组合数题把恒等式除成整除式。
5. **写链**：每一步只做一件事——同余、整除、计数、不等式；链上的每个箭头都要有依据（Fermat、鸽巢、欧几里得引理、单调性）。
6. **查边界**：$n<p$ 时 $\lfloor n/p\rfloor=0$；$x=1$ 时集合塌缩；$m=k$ 时 $\binom{k}{m}=1$；$k=n-1$ 时单调性仍严格。
7. **收结论**：用一句话把“存在”“至少”“大于 $1$”落回题干，不把中间式当结论。

每一步的产出如下，写草稿时按这张表检查，缺哪一格就补哪一步。

| 步骤 | 手上要有的东西 | 写不出时回看 |
|---|---|---|
| 圈范围 | 变量、范围、量词 | 题干第一句 |
| 翻译 | 一句“等价于……” | 必备知识 1–8 |
| 选引擎 | 定理名 + 前提 | 通式第 3 步 |
| 造对象 | 指数、盒子、整除式 | 题型识别特征 |
| 写链 | 每步一个依据 | 答案复盘 |
| 查边界 | 退化情形清单 | 易错点 |
| 收结论 | 一句英文结论 | 题干 |

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| How many numbers in $\{x-1,\dots,x^n-1\}$ are multiples of $p$? | 06.1 | 逐项算 $x^k\bmod p$，找周期 | 题型 06.1 |
| Show that at least $\lfloor n/p\rfloor$ … are multiples of $p$ | 06.1 | Fermat 给 $p-1$ 周期，数 $\lfloor n/(p-1)\rfloor$ 个位置 | 题型 06.1 |
| $n+1$ numbers from $\{1,\dots,2n\}$: two are coprime | 06.2 | 相邻对分 $n$ 盒，鸽巢 | 题型 06.2 |
| Same setting: one is divisible by the other | 06.2 | 奇数部分分 $n$ 盒，鸽巢 | 题型 06.2 |
| Show $\gcd(\binom{n}{m},\binom{n}{k})>1$ | 06.3 | 反设 $\gcd=1$，用 (a) 推 $\binom{n}{m}\mid\binom{k}{m}$，与单调性矛盾 | 题型 06.3 |
| Show $\binom{n}{k}\binom{k}{m}=\binom{n}{m}\binom{n-m}{k-m}$ | 第 08 章 08.4 | 双计数：先选委员会再选小组 | 见第 08 章 |

三题共用一张考前检查表，进考场前默一遍：

| 检查项 | 06.1 | 06.2 | 06.3 |
|---|---|---|---|
| 前提 | $n\ge p$ 时 $\gcd(x,p)=1$ | 盒子两两不交且覆盖 | 反设 $\gcd=1$ |
| 造的对象 | 指数 $k(p-1)$ | 相邻对 / 奇数部分 | 恒等式除以 $\binom{n}{m}$ |
| 关键引理 | Fermat 小定理 | 鸽巢原理 | 欧几里得引理 |
| 边界 | $n<p$，$x=1$ | $n=1$，紧性例子 | $m=k$，$k=n$ |
| 收尾句 | 至少 $\lfloor n/p\rfloor$ 个 | 存在一对 | $\gcd>1$ |

---

## 题型 06.1 Fermat 小定理的倍数计数

### 识别特征

- 题干出现 “$x$ has no positive divisors smaller than or equal to $n$ except the divisor 1”。
- 集合是 $\{x-1,x^2-1,\dots,x^n-1\}$，问其中有多少个是素数 $p$ 的倍数。
- 第一问给具体 $n,x,p$（2021F 是 $n=4,x=5,p=3$），第二问对一般 $n,p$ 证下界。
- 分值 16，两问各 8；第一问是第二问的特例，先算后证。
- 变量可能换成 $a$ 或 $b$，集合可能写成 $\{a^1-1,\dots,a^n-1\}$，结构不变。
- 题干若补一句 “$x>1$”，第二问的计数按 $n$ 个互异项理解；2021F 原题没有这句，见本节末尾的说明。

### 原题

> **来源**：2021F Q1（16 分）· PDF p2

> 1. (16 points) Let $n$ and $x$ be positive integers such that $x$ has no positive divisors smaller than or equal to $n$ except the divisor 1. Let $p$ be a prime number.
>
> (a) (8 points) If $n=4$, $x=5$, $p=3$, how many numbers in $\{x-1,x^2-1,\dots,x^n-1\}$ are multiples of $p$?
>
> (b) (8 points) Show that at least $\lfloor n/p\rfloor$ numbers in $\{x-1,x^2-1,\dots,x^n-1\}$ are multiples of $p$.
>
> ($\lfloor z\rfloor$ is the largest integer that is no larger than $z$, for $z\in\mathbb{R}$.)

### 官方答案

> **Solution:**
>
> **Part (a)** There are 2 numbers (24 and 624) in $\{4,24,124,624\}$ that are multiples of 3.
>
> **Part (b)** If $n<p$ there is nothing to prove. Otherwise $p$ and $x$ are coprime. It follows that $x^{k(p-1)}\equiv1\pmod p$ by Fermat's little theorem. This implies that there are at least $\lfloor n/(p-1)\rfloor$ numbers in $\{x-1,x^2-1,\dots,x^n-1\}$ that are multiples of $p$. Note that $n/(p-1)\ge n/p$, and thus the conclusion follows.

> **补全**：官方写得极简，以下补出被跳过的四步（不改变结论）。
>
> 1. 进入 “Otherwise” 分支后 $n\ge p$，所以 $p\le n$。若 $p\mid x$，则 $p$ 是 $x$ 的一个不超过 $n$、且不等于 $1$ 的正因子，违反题设；故 $\gcd(x,p)=1$，Fermat 小定理可用。
> 2. Fermat 给 $x^{p-1}\equiv1\pmod p$；两边取 $k$ 次幂得 $x^{k(p-1)}\equiv1\pmod p$，即 $p\mid x^{k(p-1)}-1$。
> 3. 取 $k=1,2,\dots,\lfloor n/(p-1)\rfloor$。此时指数 $k(p-1)\le n$ 且为正，所以 $x^{k(p-1)}-1$ 是集合中的一项；不同的 $k$ 给出不同的指数，$x\ge2$ 时这些项互异，故至少有 $\lfloor n/(p-1)\rfloor$ 个倍数。
> 4. 因为 $p-1<p$，所以 $n/(p-1)>n/p$；取整函数单调不减，故 $\lfloor n/(p-1)\rfloor\ge\lfloor n/p\rfloor$。官方实际上证了更强的下界。

> **说明**：题面没有排除 $x=1$。$x=1$ 时 $n$ 个表达式全为 $0$，若把花括号当集合去重，只剩一个元素，$\lfloor n/p\rfloor$ 可能大于 $1$（如 $n=4,p=2$）。官方解法默认 $x\ge2$，此时 $x^k-1$ 严格递增、$n$ 项互异；若按序列（$n$ 项，允许重复）计数，$x=1$ 也满足下界，两种读法在 $x\ge2$ 时一致。严谨的题面应补 $x>1$。

### 解题步骤

**第 (a) 问：先算后数**

1. 把 $n=4$ 代入，列出四项：$5^1-1=4$，$5^2-1=24$，$5^3-1=124$，$5^4-1=624$。
2. 逐项除以 $3$：$4\equiv1$，$24\equiv0$，$124\equiv1$，$624\equiv0$。
3. 数余数为 $0$ 的项，得 $2$，并写出是哪两个数（$24$ 与 $624$）。只写 $2$ 不写对象，过程分可能被扣。

把四项列成表，余数一栏是给阅卷看的“过程”：

| $k$ | $x^k$ | $x^k-1$ | mod $3$ |
|---|---|---|---|
| 1 | 5 | 4 | 1 |
| 2 | 25 | 24 | 0 |
| 3 | 125 | 124 | 1 |
| 4 | 625 | 624 | 0 |

**第 (b) 问：造周期**

4. 先处理 $n<p$：此时 $\lfloor n/p\rfloor=0$，结论自动成立，一句话带过。
5. 以下设 $n\ge p$。证明 $\gcd(x,p)=1$：若 $p\mid x$，则 $p\le n$ 是 $x$ 的非平凡小因子，与题设矛盾。
6. 用 Fermat 小定理得 $x^{p-1}\equiv1\pmod p$，于是所有指数为 $p-1$ 的倍数的项都是 $p$ 的倍数。
7. 数这些指数：$p-1,2(p-1),\dots,\lfloor n/(p-1)\rfloor(p-1)$，共 $\lfloor n/(p-1)\rfloor$ 个，且都不超过 $n$。
8. 比较 $\lfloor n/(p-1)\rfloor$ 与 $\lfloor n/p\rfloor$：前者不小于后者，结论成立。

**精确计数（可选，用来检查）**

9. 在 $n\ge p$（故 $p\nmid x$）时，设 $d=\operatorname{ord}_p(x)$，则 $p\mid x^k-1$ 当且仅当 $d\mid k$，故按指数位置计数的精确个数是 $\lfloor n/d\rfloor$（$x=1$ 时集合去重，不适用此式）。$d\mid p-1$，所以 $\lfloor n/d\rfloor\ge\lfloor n/(p-1)\rfloor\ge\lfloor n/p\rfloor$，三层下界一次看清。

为什么官方要证更强的 $\lfloor n/(p-1)\rfloor$：题目只要 $\lfloor n/p\rfloor$，但证明过程中 Fermat 天然给出 $p-1$ 这一周期，顺手写出更强结论不增加成本；同时它在 $x\ge2$ 时把 $p=2$ 的边界也包住了（此时 $p-1=1$，下界是 $n$，恰好精确）。答题时写到哪一层都可以，只要最后一步显式落到 $\lfloor n/p\rfloor$。

三种边界一次列清：

| 情形 | 下界 $\lfloor n/p\rfloor$ | 处理 |
|---|---|---|
| $n<p$ | $0$ | 直接成立，不进入 Fermat |
| $n\ge p$ | $\ge1$ | 证 $\gcd(x,p)=1$，取 $k(p-1)$ |
| $x=1$ | 可能 $>1$ | 集合塌缩为 $\{0\}$，按指数位置计重数或补 $x>1$ |

**考场写法（英文，按句照抄）**

- “For part (a), the four numbers are $4,24,124,624$; among them $24$ and $624$ are divisible by $3$, so the answer is $2$.”
- “If $n<p$, then $\lfloor n/p\rfloor=0$ and there is nothing to prove.”
- “Assume $n\ge p$. If $p\mid x$, then $p\le n$ is a non-trivial divisor of $x$, contradiction; hence $\gcd(x,p)=1$.”
- “By Fermat's little theorem, $x^{p-1}\equiv1\pmod p$, so $p\mid x^{k(p-1)}-1$ for every $k\ge1$.”
- “Taking $k=1,\dots,\lfloor n/(p-1)\rfloor$ gives at least $\lfloor n/(p-1)\rfloor\ge\lfloor n/p\rfloor$ multiples.”

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “There are 2 numbers (24 and 624)” | $5^k\bmod3$ 按 $2,1,2,1$ 循环，$k$ 偶时为 $1$ | 四项可以直接算，不必套 Fermat |
| “If $n<p$ there is nothing to prove” | $\lfloor n/p\rfloor=0$，下界是 $0$ | 不分这一支，$p>n$ 时可能 $p\mid x$，Fermat 的前提不成立 |
| “$p$ and $x$ are coprime” | $p\le n$ 且 $x$ 没有 $\le n$ 的非平凡因子 | 这是 Fermat 的前提，缺一句证明就断链 |
| “$x^{k(p-1)}\equiv1\pmod p$” | Fermat 加同余的幂运算 | 只用 $x^{p-1}$ 一项通常凑不够 $\lfloor n/p\rfloor$ 个 |
| “at least $\lfloor n/(p-1)\rfloor$” | 指数 $p-1,2(p-1),\dots$ 都在 $1..n$ 内 | 官方证的是更强命题，不是笔误 |
| “$n/(p-1)\ge n/p$” | $p-1<p$，分母更小 | 不能用 $\lfloor n/(p-1)\rfloor=\lfloor n/p\rfloor$，两者可能差很多 |
| “thus the conclusion follows” | 取整单调 | 结论必须显式写回 $\lfloor n/p\rfloor$ |

> **验证**：`_final_work/verify/ch06-numbertheory.py` 穷举 $n\le10$、$2\le x\le80$、$p\le13$ 共 1704 组，全部满足“倍数个数 $\ge\lfloor n/p\rfloor$”；又对 $n\ge p$ 的 557 组验证官方更强的 $\lfloor n/(p-1)\rfloor$；并验证精确公式 $\lfloor n/\operatorname{ord}_p(x)\rfloor$（$x=5,p=3$ 得 $2$，$x=7,p=3$ 得 $4$）。输出 `[ok] 2021F Q1(a): n=4, x=5, p=3 -> 2 multiples [24, 624]`、`[ok] 2021F Q1(b): 1704 cases ... satisfy count >= floor(n/p)`。

### 易错点

1. **把 $5^3-1$ 算成 $125$**。$5^3=125$，减 $1$ 得 $124$；$5^4-1=624$。四个数写错一个，(a) 的计数就错。
2. **漏掉 $n<p$ 的分支**。此时 $\lfloor n/p\rfloor=0$，不需要造倍数；硬套 Fermat 会漏掉 $p\mid x$ 的可能（$p>n$ 时题设不禁止），定理前提不成立。
3. **只写 $x^{p-1}-1$ 一个倍数**。题目要 $\lfloor n/p\rfloor$ 个，$\lfloor n/p\rfloor$ 可能大于 $1$；必须取 $k=1,\dots,\lfloor n/(p-1)\rfloor$。
4. **把指数写成 $p$ 而不是 $p-1$**。Fermat 给的是 $a^{p-1}\equiv1$；写成 $a^p\equiv a$ 也能推，但多一步且容易把 $p\mid a$ 的情形混进来。
5. **把 $\lfloor n/(p-1)\rfloor$ 与 $\lfloor n/p\rfloor$ 的大小写反**。因为 $p-1<p$，分母小的更大，故前者不小于后者；方向写反，结论就反了。
6. **认为“$x^k-1$ 对所有 $k$ 都是 $p$ 的倍数”**。只有 $\operatorname{ord}_p(x)\mid k$ 时成立；$x=5,p=3$ 的阶是 $2$，奇数 $k$ 不行。
7. **忽略 $x=1$ 的退化**。$x=1$ 时所有项都是 $0$，集合去重后只剩一个元素；按集合基数读，下界可能不成立。考试按官方口径（$x\ge2$；或按项计数）写，遇到 $x=1$ 单独说明。
8. **用 $x^p\equiv x$ 代替 $x^{p-1}\equiv1$ 后忘记排除 $p\mid x$**。前者对一切整数成立，但只给出 $p\mid x(x^{p-1}-1)$；目标是 $p\mid x^{p-1}-1$，必须补 $p\nmid x$，否则消不掉因子 $x$。

### 变体

- **$p=2$**：$n\ge2$ 且 $x\ge2$ 时 $x$ 必为奇数，所有 $x^k-1$ 都是偶数，精确值是 $n$；官方更强的下界 $\lfloor n/(p-1)\rfloor=n$ 取到等号，但题目要的 $\lfloor n/2\rfloor$ 仍只是弱下界。在本题范围内，只有 $p=2$ 能让更强下界对一切 $x\ge2$ 都精确（$x=1$ 的退化另见上文说明）。
- **$x\equiv1\pmod p$（$x\ge2$）**：阶为 $1$，$n$ 项全是倍数，精确值 $n$。例 $x=7,p=3,n=4$，官方更强的下界 $\lfloor n/(p-1)\rfloor=2$，实际是 $4$；题目要的 $\lfloor n/p\rfloor=1$ 更弱。
- **求精确个数**：题干若问 “how many” 而不是 “at least”，在 $x\ge2$ 时用 $\lfloor n/\operatorname{ord}_p(x)\rfloor$。先算 $x\bmod p$，再找最小的 $d\mid p-1$ 使 $x^d\equiv1$。
- **把素数换成合数 $m$**：Fermat 不成立，改用 Euler 定理 $x^{\varphi(m)}\equiv1$（需 $\gcd(x,m)=1$），见第 07 章《模算术与欧拉定理》。
- **把 $x^k-1$ 换成 $x^k+1$**：$x^k\equiv-1$ 的解由阶的奇偶性决定；若阶 $d$ 为偶数，$k\equiv d/2\pmod d$ 时成立，计数变成 $\lfloor (n-d/2)/d\rfloor+1$。这是同一条周期思路的变形。
- **2022F Q6** 考的是 Euler 定理与 $\varphi$，属第 07 章；本题的 Fermat 是它的特例（$N$ 为素数），两题放在一起复习能看清“指数从 $p-1$ 换成 $\varphi(N)$”的推广。

---

## 题型 06.2 鸽巢：互素与整除

### 识别特征

- 题干出现 “$n+1$ distinct numbers are arbitrarily selected from the set $\{1,2,\dots,2n\}$”。
- 两个结论并列：必有一对互素；必有一个整除另一个。各 8 分。
- “arbitrarily” 意味着要对**任意** $n+1$ 元子集证明，举一个例子不算。
- 关键词 “greatest common divisor … is 1”“one is divisible by the other”。
- 两问的盒子数都是 $n$，物体数都是 $n+1$；盒子不同，不能一套盒子证两问。
- 可能把 $2n$ 改成 $2n-1$ 或 $3n$，先数清楚盒子数再套。

以 $n=4$ 为例，两套盒子分别是：

| 问 | 盒子 | 盒子数 | 鸽巢给出的结论 |
|---|---|---|---|
| (a) | $\{1,2\},\{3,4\},\{5,6\},\{7,8\}$ | 4 | 某一对相邻数同时被选 |
| (b) | 奇数部分为 $1,3,5,7$ 的四类 | 4 | 某两个数的奇数部分相同 |

两套盒子都覆盖 $\{1,\dots,8\}$ 且两两不交，但分法完全不同：(a) 的盒子里两数互素，(b) 的盒子里两数成倍数。考试时先看结论要“互素”还是“整除”，再选盒子。

### 原题

> **来源**：2023S Q4（16 分）· PDF p2–p3

> 4. (16 points) Let $n\in\mathbb{Z}^+$. $n+1$ distinct numbers are arbitrarily selected from the set $\{1,2,\dots,2n\}$.
>
> (a) (8 points) Prove that there are two selected numbers such that the greatest common divisor between them is 1.
>
> (b) (8 points) Prove that there are two selected numbers such that one is divisible by the other.

### 官方答案

> **Solution:**
>
> **Part (a)** Consider $n$ pairs $(1,2),(3,4),(5,6),\dots,(2n-1,2n)$. Since we selected $n+1$ numbers, at least one pair is selected fully. But $\gcd(k,k+1)=1$
>
> **Part (b)** Any number between $1$ and $2n$ has the form $(2k+1)2^m$, where $k=0,\dots,n-1$. Hence at least for two selected numbers the value of $k$ will be equal. It means some selected numbers are of the form $(2k+1)2^{m_1}$ and $(2k+1)2^{m_2}$, which are divisible one by another.

> **补全**：官方两问都写得极简，以下补出被跳过的中间步骤（不改变结论）。
>
> **Part (a)**
>
> 1. $n$ 个相邻对 $(1,2),(3,4),\dots,(2n-1,2n)$ 两两不交，并集正好是 $\{1,\dots,2n\}$，所以它们是 $n$ 个盒子。
> 2. 把 $n+1$ 个被选数按所属的盒子归类。物体比盒子多 $1$，由鸽巢原理，必有某个盒子装了至少 $2$ 个数。
> 3. 这个盒子是一对相邻数 $(k,k+1)$。设 $d>0$ 同时整除 $k$ 与 $k+1$，则 $d\mid(k+1)-k=1$，故 $d=1$，即 $\gcd(k,k+1)=1$。
>
> **Part (b)**
>
> 1. 每个 $m\in\{1,\dots,2n\}$ 都可以唯一写成 $m=2^t q$，其中 $q$ 为奇数、$t\ge0$：不断除以 $2$ 直到商为奇数即可。
> 2. 奇数部分 $q$ 满足 $1\le q\le m\le2n$，所以 $q\in\{1,3,5,\dots,2n-1\}$。这些数正好是 $2k+1$，$k=0,1,\dots,n-1$，共 $n$ 个。
> 3. 把 $n+1$ 个被选数按奇数部分归类，得到 $n$ 个盒子。鸽巢原理给出两个被选数 $a,b$ 有相同的奇数部分 $q=2k+1$。
> 4. 设 $a=2^{t_1}q$，$b=2^{t_2}q$。两数不同，故 $t_1\ne t_2$；不妨 $t_1<t_2$，则 $b/a=2^{t_2-t_1}$ 是正整数，即 $a\mid b$。

两问的盒子数都由值域决定，与“选了多少个”无关：值域 $\{1,\dots,2n\}$ 恰好能切成 $n$ 个相邻对，也恰好有 $n$ 个奇数部分。物体数固定为 $n+1$，所以两问都能用“$n+1$ 进 $n$ 盒”这一句话收尾；换值域时先数盒子，再套鸽巢。

### 解题步骤

**第 (a) 问：相邻对**

1. 在草稿上写出去重后的 $n$ 个盒子：$(1,2),(3,4),\dots,(2n-1,2n)$。
2. 说明盒子数：每个数 $1..2n$ 恰好属于一个盒子，共 $n$ 个盒子。
3. 说明物体数：选了 $n+1$ 个互不相同的数，即 $n+1$ 个物体。
4. 套鸽巢：$n+1>n$，必有盒子含两个数。
5. 写互素：这两个数是 $k,k+1$，任一公因子整除 $1$，故 $\gcd=1$。

**第 (b) 问：奇数部分**

6. 对每个被选数做“去二”分解 $m=2^t q$（$q$ 奇），把 $q$ 叫奇数部分。
7. 数奇数部分的可能值：$1,3,\dots,2n-1$，共 $n$ 个，作为 $n$ 个盒子。
8. 套鸽巢：$n+1$ 个数落入 $n$ 个盒子，必有两个数 $a,b$ 的奇数部分相同。
9. 比较指数：$a=2^{t_1}q$，$b=2^{t_2}q$，$a\ne b$ 故 $t_1\ne t_2$；指数小的整除指数大的。
10. 写出整除式：若 $t_1<t_2$，$b=2^{t_2-t_1}a$，故 $a\mid b$。

**考场写法（英文，按句照抄）**

- “Partition $\{1,\dots,2n\}$ into the $n$ pairs $(1,2),(3,4),\dots,(2n-1,2n)$.”
- “Since $n+1$ numbers are chosen from $n$ pairs, some pair is chosen completely.”
- “That pair is $(k,k+1)$, and any common divisor of $k$ and $k+1$ divides $1$; hence $\gcd(k,k+1)=1$.”
- “Write every chosen number as $2^t(2k+1)$ with $k\in\{0,\dots,n-1\}$.”
- “There are only $n$ possible odd parts, so two chosen numbers share one; the one with the smaller exponent divides the other.”

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “Consider $n$ pairs …” | 把 $1..2n$ 划分成 $n$ 个两元盒 | 盒子必须覆盖且不交，相邻对正好满足 |
| “at least one pair is selected fully” | 鸽巢：$n+1$ 个物体、$n$ 个盒子 | 不是“大概率”，是必然；不能只举一个子集 |
| “$\gcd(k,k+1)=1$” | 公因子整除两数之差 $1$ | 这句话要补证明，不能只写结论 |
| “form $(2k+1)2^m$” | 提出全部因子 $2$，奇数部分唯一 | 不用试除，也不用分解质因数 |
| “$k=0,\dots,n-1$” | 奇数部分 $1,3,\dots,2n-1$ 共 $n$ 个 | 盒子数算成 $n+1$ 或 $2n$ 都会套错鸽巢 |
| “value of $k$ will be equal” | 鸽巢：$n+1$ 个数、$n$ 个奇数部分 | 相同的是奇数部分，不是数值 |
| “divisible one by another” | 同奇数部分的两个数只差 $2$ 的幂 | 必须用“两数不同 ⇒ 指数不同”，否则可能相等 |

> **验证**：`_final_work/verify/ch06-numbertheory.py` 对 $n=1,\dots,6$ 穷举 $\{1,\dots,2n\}$ 的全部 $n+1$ 元子集，共 1078 个，逐一检查“存在互素对”与“存在整除对”，全部成立；并验证紧性：$n$ 个偶数没有互素对，$\{n+1,\dots,2n\}$ 没有整除对。输出 `[ok] 2023S Q4: both conclusions hold for all 1078 subsets (n=1..6; counts [1, 4, 15, 56, 210, 792])`、`[ok] 2023S Q4 tightness: n evens avoid a coprime pair; {n+1,...,2n} avoids a divisibility pair`。

### 易错点

1. **只验证一个子集**。题干是 “arbitrarily selected”，要对所有 $\binom{2n}{n+1}$ 个子集成立；举例只算必要性检查，不算证明。
2. **盒子不覆盖**。有人把盒子取成 $(1,2),(2,3),\dots$，这些盒子相交，鸽巢不适用；必须用不交的相邻对 $(1,2),(3,4),\dots$。
3. **$\gcd(k,k+1)=1$ 不证**。一句话“公因子整除 $1$”就能补上；省略会被判跳步。
4. **第 (b) 问忘记指数可以为 $0$**。奇数部分可以等于原数（$t=0$），也可以很小；$t$ 是非负整数（上限由 $2n$ 决定），不是正整数。
5. **盒子数算错**。奇数部分有 $n$ 个（$1$ 到 $2n-1$ 的奇数），不是 $n+1$ 个；写成 $n+1$ 就无法得出“必有两个相同”。
6. **相同奇数部分推出相等**。两个数可能一个是另一个的 $2$ 倍；必须用“被选数互不相同”排除 $t_1=t_2$。
7. **把“一个整除另一个”证成“gcd $>1$”**。前者要求倍数关系，后者只要求公共因子；第 (b) 问的结论更强。
8. **漏掉 “distinct”**。若允许重复选数，取 $n+1$ 个 $2$，没有任何一对互素，(a) 直接假；证明里“$n+1$ 个物体”之所以成立，正是因为互不相同。

### 变体

- **紧性**：$n$ 个偶数 $\{2,4,\dots,2n\}$ 两两 gcd 至少 $2$，没有互素对，说明 (a) 的 $n+1$ 不能降到 $n$；$\{n+1,\dots,2n\}$ 中任两数 $a<b$ 满足 $1<b/a<2$，没有整除对，说明 (b) 也紧。
- **改成 $\{1,\dots,2n-1\}$ 取 $n+1$ 个**：结论仍成立，但 (a) 要处理落单的 $2n-1$。把它单独放一个盒子、其余分成 $n-1$ 个相邻对：若 $2n-1$ 被选中，其余 $n$ 个数进 $n-1$ 对，必有一对整对；若没被选中，$n+1$ 个数进 $n-1$ 对，更有一对整对。(b) 的奇数部分仍是 $1,3,\dots,2n-1$ 共 $n$ 个，原证明照抄。
- **求和盒子**：从 $\{1,\dots,2n\}$ 取 $n+1$ 个（$n\ge2$），按奇偶分 $2$ 个盒子，必有两个同奇偶，其和为偶数。但“和为偶数”推不出互素或整除，这是“盒子能套、结论却不是题目要的”的例子；盒子必须对准结论。
- **第 09 章**的鸽巢题（2022Sum Q6、2025F Q3）把盒子藏得更深，先构造辅助对象（如 2022Sum Q6 的 0z/1z 子串、2025F Q3 的铺砖位置）再套；本题是鸽巢的入门模板，两题对照看“盒子怎么选”。
- **2023S Q4 的 $n=1$ 边界**：$\{1,2\}$ 取 $2$ 个，既互素又整除，两个结论同时成立；写证明时鸽巢仍然有效（$2$ 个物体、$1$ 个盒子）。

---

## 题型 06.3 二项式系数的 gcd

> 本题只考 2021F Q2 的 (b)（8 分）；(a) 的双计数恒等式与证明归第 08 章 题型 08.4，本章直接引用其结论，不再展开。

### 识别特征

- 题干出现 “Let $m\le k<n$ be positive integers”，要证 $\gcd(\binom{n}{m},\binom{n}{k})>1$。
- 没有具体数字，全是字母；结论是“大于 $1$”，不是“等于几”。
- 通常前一问是双计数恒等式，后一问才是 gcd；前一问是后一问的关键工具。
- 分值 8，属于 2021F Q2 的 (b)；同一题的 (a) 是 8 分的双计数。
- 关键词 “gcd”“$>1$”“binomial coefficients”；也可能写成 $\gcd\left(\binom{n}{m},\binom{n}{k}\right)\ne1$。

### 原题

> **来源**：2021F Q2(b)（8 分）· PDF p2–p3

> 2. (16 points) Let $m\le k<n$ be positive integers.
>
> (b) (8 points) Show that
>
> $$\gcd\left(\binom{n}{m},\binom{n}{k}\right)>1.$$

### 官方答案

> **Solution:**
>
> **Part (b)** We prove the claim by contradiction. Suppose that $\gcd(\binom{n}{m},\binom{n}{k})=1$. By (a), $\frac{\binom{n}{k}\binom{k}{m}}{\binom{n}{m}}=\binom{n-m}{k-m}$. As $\gcd(\binom{n}{m},\binom{n}{k})=1$ and $\binom{n-m}{k-m}$ is an integer, $\binom{k}{m}$ must be a multiple of $\binom{n}{m}$. However, $\binom{n}{m}>\binom{k}{m}$, resulting in a contradiction. Thus, $\gcd(\binom{n}{m},\binom{n}{k})>1$.

> **补全**：官方跳过了“为什么 $\binom{n}{m}$ 整除 $\binom{k}{m}$”与“为什么 $\binom{k}{m}<\binom{n}{m}$”，以下补全（不改变结论）。
>
> 1. 由 (a) 的恒等式 $\binom{n}{k}\binom{k}{m}=\binom{n}{m}\binom{n-m}{k-m}$，两边除以正整数 $\binom{n}{m}$，得 $\frac{\binom{n}{k}\binom{k}{m}}{\binom{n}{m}}=\binom{n-m}{k-m}$。右边是整数，故 $\binom{n}{m}\mid\binom{n}{k}\binom{k}{m}$。
> 2. 反设 $\gcd(\binom{n}{m},\binom{n}{k})=1$。由欧几里得引理：若 $\gcd(a,b)=1$ 且 $a\mid bc$，则 $a\mid c$。取 $a=\binom{n}{m}$，$b=\binom{n}{k}$，$c=\binom{k}{m}$，得 $\binom{n}{m}\mid\binom{k}{m}$。
> 3. 证明严格单调：$1\le m\le k<n$，对 $i=0,1,\dots,m-1$ 有 $0<k-i<n-i$，逐项相乘得 $k(k-1)\cdots(k-m+1)<n(n-1)\cdots(n-m+1)$；两边除以 $m!$，得 $\binom{k}{m}<\binom{n}{m}$。
> 4. $\binom{n}{m}\mid\binom{k}{m}$ 且两者都是正整数，故 $\binom{k}{m}\ge\binom{n}{m}$，与第 3 步严格小于矛盾。
> 5. 因此反设不成立，$\gcd\ne1$；gcd 是正整数，故 $\gcd\ge2$，即 $\gcd>1$。

> **核对**：页面图 p2–p3 的官方 Part (b) 通篇为反证 + (a) + 整除单调性，没有出现 $p$-adic 赋值或勒让德公式；$p$-adic 只作为复核工具放在“变体”，不是本题的官方路线。

### 解题步骤

1. **抄恒等式**：把 (a) 的 $\binom{n}{k}\binom{k}{m}=\binom{n}{m}\binom{n-m}{k-m}$ 原样写出，标号 $(*)$。
2. **反设**：写 “Suppose for contradiction that $\gcd(\binom{n}{m},\binom{n}{k})=1$.”
3. **除出整除式**：$(*)$ 两边除以 $\binom{n}{m}$，得 $\binom{n}{m}\mid\binom{n}{k}\binom{k}{m}$；右边 $\binom{n-m}{k-m}$ 是整数，说明除法结果落在整数里。
4. **脱去 $\binom{n}{k}$**：引用欧几里得引理，由 $\gcd=1$ 得 $\binom{n}{m}\mid\binom{k}{m}$。这一步是反设唯一的用武之地，不能省。
5. **比大小**：由 $k<n$ 得 $\binom{k}{m}<\binom{n}{m}$；若 $m=k$，左边是 $1$，右边至少 $n$，更直接。
6. **矛盾**：正整数 $\binom{k}{m}$ 是 $\binom{n}{m}$ 的倍数，至少等于 $\binom{n}{m}$，与严格小于矛盾。
7. **收尾**：反设不成立，$\gcd>1$。结论只要求“大于 $1$”，不需要写出公共素因子。

用 $n=12,m=5,k=6$ 把每一步落成数字：

| 量 | 数值 | 说明 |
|---|---|---|
| $\binom{12}{5}$ | $792=2^3\cdot3^2\cdot11$ | 被除的对象 |
| $\binom{12}{6}$ | $924=2^2\cdot3\cdot7\cdot11$ | 与前者互素是反设 |
| $\binom{6}{5}$ | $6$ | 待脱去的因子 |
| $\binom{7}{1}$ | $7$ | 恒等式右边的商 |
| $\gcd(792,924)$ | $132=2^2\cdot3\cdot11$ | 实际公共因子，确实 $>1$ |

验证恒等式：$924\cdot6/792=5544/792=7$。反设“$792$ 与 $924$ 互素”会迫使 $792\mid6$，但 $792>6$，矛盾。

**把证明压缩成一条链**

```
反设 gcd = 1
  → (a) 的恒等式除以 C(n,m)
  → C(n,m) | C(n,k)·C(k,m)
  → 欧几里得引理脱去 C(n,k)
  → C(n,m) | C(k,m)
  → 但 0 < C(k,m) < C(n,m)
  → 矛盾
  → gcd > 1
```

这条链只有一处用到反设，就是“脱去 $\binom{n}{k}$”；其余步骤都是恒等式与单调性。考试时先写链，再逐行展开，就不会漏掉欧几里得引理。

**考场写法（英文，按句照抄）**

- “Suppose for contradiction that $\gcd(\binom{n}{m},\binom{n}{k})=1$.”
- “By part (a), $\binom{n}{k}\binom{k}{m}/\binom{n}{m}=\binom{n-m}{k-m}$, which is an integer.”
- “Since the two binomial coefficients are coprime, Euclid's lemma gives $\binom{n}{m}\mid\binom{k}{m}$.”
- “But $k<n$ implies $\binom{k}{m}<\binom{n}{m}$, while a positive multiple of $\binom{n}{m}$ is at least $\binom{n}{m}$; contradiction.”

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “We prove the claim by contradiction” | 结论是“不等于 $1$”，反设“等于 $1$”最省事 | 直接找公共素因子要先猜是哪个素数，难度更高 |
| “Suppose that $\gcd(\cdots)=1$” | gcd 为正整数，否定 $>1$ 就是 $=1$ | 不能反设“$=0$”，gcd 不会为 $0$ |
| “By (a), fraction $=\binom{n-m}{k-m}$” | 恒等式两边除以 $\binom{n}{m}$ | 不除到底，看不出谁整除谁 |
| “$\binom{k}{m}$ must be a multiple” | 欧几里得引理，$\gcd=1$ 是前提 | 没有 $\gcd=1$，只能得 $\binom{n}{m}\mid\binom{n}{k}\binom{k}{m}$，脱不掉 $\binom{n}{k}$ |
| “However, $\binom{n}{m}>\binom{k}{m}$” | $k<n$ 时组合数对 $n$ 严格递增 | 不能用“$\le$”，否则矛盾不成立 |
| “resulting in a contradiction” | 正倍数不小于原数 | 需说明 $\binom{k}{m}>0$，否则“倍数”可为零 |
| “Thus, $\gcd>1$” | gcd 为正整数，排除 $1$ 后至少 $2$ | 结论要写回原式，不能停在“反设不成立” |

> **验证**：`_final_work/verify/ch06-numbertheory.py` 对 $n\le15$、$1\le m\le k<n$ 的全部 560 组三元组计算 $\gcd(\binom{n}{m},\binom{n}{k})$，最小值为 $2$（在 $n=2,m=k=1$），全部 $>1$；同时验证 (a) 的恒等式对 $n\le12$ 的 454 组成立。输出 `[ok] 2021F Q2(b): gcd>1 for all 560 triples n<=15, 1<=m<=k<n; min gcd=2 at (2, 1, 1)`。

### 易错点

1. **反设后不用 $\gcd=1$**。整篇证明只有欧几里得引理这一步用到它；不写这一步，等于没证。
2. **直接写 $\binom{n}{m}\mid\binom{k}{m}$**。由 $\binom{n}{m}\mid\binom{n}{k}\binom{k}{m}$ 不能直接约去 $\binom{n}{k}$，必须先有互素。
3. **忘记 $\binom{n-m}{k-m}$ 是整数**。它是组合数，当然整数；写出来是为了说明除法的结果是整数，从而得到整除关系。
4. **单调性方向写反**。$k<n$ 故 $\binom{k}{m}<\binom{n}{m}$；写成 $>$ 就没有矛盾。
5. **把 $m\le k<n$ 用成 $m<k\le n$**。边界 $m=k$ 时证明中的 $\binom{k}{m}=1$，结论仍真；$k=n$ 时 $\binom{n}{k}=1$，$\gcd=1$，所以 $k<n$ 不能放宽。
6. **认为公共素因子一定是 $2$**。$\gcd$ 可能是奇数，如 $n=6,m=2,k=3$ 得 $\gcd(15,20)=5$；不要只检查奇偶。
7. **把 (a) 的下标抄错**。右边是 $\binom{n-m}{k-m}$，不是 $\binom{n-k}{m-k}$；下标越界会让整式无意义。
8. **只写“$\binom{n}{m}$ 不整除 $\binom{k}{m}$”**。不整除本身不是矛盾，必须配合“若 $\gcd=1$ 则必须整除”。
9. **把欧几里得引理与“互素可约”混为一谈**。引理是“$a\mid bc$ 且 $\gcd(a,b)=1$ 推出 $a\mid c$”；没有互素这个前提，只能约去 $a$ 与 $b$ 的公因子，不能整块脱去 $b$。

### 变体

- **具体数字**：$n=12,m=5,k=6$，$\binom{12}{5}=792$，$\binom{12}{6}=924$，$\gcd=132=2^2\cdot3\cdot11$。三个公共素因子都可以用 $p$-adic 复核：$v_2(792)=3$、$v_2(924)=2$；$v_3(792)=2$、$v_3(924)=1$；$v_{11}(792)=v_{11}(924)=1$。
- **$p$-adic / Kummer 视角**：$v_p(\binom{n}{k})$ 等于 $p$ 进制下 $k+(n-k)$ 的进位次数。要找公共素因子，就找两个加法都有进位的 $p$。上例 $p=11$ 时 $5_{11}+7_{11}=11_{11}$ 与 $6_{11}+6_{11}=11_{11}$ 都有进位，故 $11$ 同时整除两个组合数。

把 $n=12$ 的两个加法逐素数拆开：

| $p$ | $5+7$（$p$ 进制） | 进位 | $6+6$（$p$ 进制） | 进位 | 公共？ |
|---|---|---|---|---|---|
| $2$ | $101_2+111_2=1100_2$ | 有 | $110_2+110_2=1100_2$ | 有 | 是 |
| $3$ | $12_3+21_3=110_3$ | 有 | $20_3+20_3=110_3$ | 有 | 是 |
| $7$ | $5_7+10_7=15_7$ | 无 | $6_7+6_7=15_7$ | 有 | 否 |
| $11$ | $5_{11}+7_{11}=11_{11}$ | 有 | $6_{11}+6_{11}=11_{11}$ | 有 | 是 |

只有“两边都进位”的素数才是公共因子：$2,3,11$ 三行都进位，对应 $\gcd=132$；$p=7$ 只在 $924$ 一侧进位，所以 $7\nmid792$。这张表是复核答案的利器，但不是官方证明路线——考试仍以反证为主。

- **边界 $m=k$**：证明中的 $\binom{k}{m}=1$，题设 $m\le k<n$ 允许 $m=k$；此时第二个组合数 $\binom{n}{k}=\binom{n}{m}$，故 $\gcd(\binom{n}{m},\binom{n}{k})=\binom{n}{m}>1$，结论仍真。注意不要把 $\binom{n}{k}$ 当成 $1$。
- **边界 $k=n$**：$\binom{n}{n}=1$，$\gcd=1$，所以 $k<n$ 是必需的；把 $<$ 改成 $\le$，命题就假。
- **$m=0$**：$\binom{n}{0}=1$，$\gcd=1$，所以 $m$ 必须是正整数；题设的 “positive integers” 不能丢。
- **不同上标的版本**：$\gcd(\binom{n}{m},\binom{n+1}{k})$ 没有本题的恒等式可用，结论不再由本题证明保证，需要另行判断；本题的证明强依赖“同一个 $n$”。
- **与第 08 章的分工**：本题 (a) 的双计数证明、Vandermonde 恒等式、$\sum k\binom{n}{k}$ 都在第 08 章；06.3 只把 (a) 当黑箱，复习时先看 08.4 再回来看这一步“除以 $\binom{n}{m}$”。
