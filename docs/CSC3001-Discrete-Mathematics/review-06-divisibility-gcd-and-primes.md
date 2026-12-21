---
title: 06 整除、gcd 与素数（精华笔记 · Divisibility, GCD and Primes）
---

# Ch06 复习笔记 · Divisibility, GCD and Primes

> **来源**：LN6 *Greatest Common Divisors*（43 页，PDF p.1–43）· LN3 *Methods of Proofs*（24 页，p.15–19）· Tut5 *Recursion / Greatest Common Divisors*（26 页，Tut5 p.19–25）· LN7 *Modular Arithmetic, Chinese Remainder Theorem*（67 页，p.30–34、p.40–41 接口）· LN11 *Combinatorial Proofs and its Principles*（50 页，p.33 φ 接口）· [题型大全 06](/CSC3001-Discrete-Mathematics/final-06-divisibility-gcd-and-primes)（2021F Q1、2021F Q2(b)、2023S Q4，共 3 题 40 分，考频 ★★★☆☆）。
> **删去**：Die Hard 电影对白（LN6 p.27–28）与水壶幻灯片的逐帧画面（LN6 p.29–34 只留状态序列）、扩展欧几里得中重复的中间代数（LN6 p.25–26 只留两例）。**保留**：全部定义、Euclid 算法与步数界、Bézout、互素与素数整除、唯一分解、水壶判据与构造、Fermat 计数接口、3 道真题。
> `※` = 课件未明说、但由课件内容直接推出的结论。页码均为 PDF 页：`LN6 p.17` 即抽取文本的 PAGE 17，`Tut5 p.21` 同理；`题型大全 06.2` 指题型编号。

**一句话主线**：整数的语法——商余定理把数切成块，欧几里得把 gcd 化小，Bézout 把 gcd 变成线性组合，唯一分解把整数拆成素数。

## 0. 目录

| 模块 | 一句话内容 | 对应来源 |
|---|---|---|
| M1　整除与带余除法（Divisibility and Quotient–Remainder） | 整除定义与线性组合；商余定理；gcd 的定义与素数情形 | LN6 p.2–5、p.17–19；Tut5 p.19–20 |
| M2　欧几里得算法（The Euclidean Algorithm） | 除法递推、三个算例、正确性与两步减半 | LN6 p.6–16；Tut5 p.20 |
| M3　线性组合、Bézout 与互素（Linear Combinations, Bézout and Coprimality） | gcd = spc、扩展欧几里得、互素引理与互素消去 | LN6 p.17–22、p.25–26；Tut5 p.21–24 |
| M4　素数、唯一分解与素数无穷（Primes, Unique Factorization and Infinitude） | 素数整除乘积、算术基本定理、素数无穷 | LN6 p.22–24；LN3 p.17–19 |
| M5　水壶问题与线性不定方程（Jugs and Linear Diophantine Equations） | Die Hard 不变量、充要条件、构造、$ax+by=c$ | LN6 p.27–43；Tut5 p.21–22 |
| M6　与模运算的接口（Interfaces: Inverses, Fermat Counting and φ） | 逆元存在当且仅当互素；Fermat 数倍数；φ 与 Euler 推广 | LN7 p.30–34、p.40–41；LN11 p.33；题型大全 06.1 |
| 真题落点 | 06.1 Fermat 计数、06.2 鸽巢互素/整除、06.3 二项式系数 gcd | 题型大全 06（06.1–06.3） |
| 公式卡 · 答题三步 · 练习 · 六个坑 · 术语 | 考前速查与自测 | 全章 |

---

## M1　整除与带余除法（Divisibility and Quotient–Remainder）

### 1.1　整除与倍数（Divisibility and Multiples）

- **整除（divisibility）**：对非零整数 $b$，若存在整数 $k$ 使 $a=kb$，就说 $b$ 整除 $a$，记 $b\mid a$，并称 $b$ 是 $a$ 的因子（divisor）、$a$ 是 $b$ 的倍数（multiple）（LN6 p.2）。
- 例：$5\mid10$（$10=5\cdot2$）；$-3\nmid11$ 且 $11\nmid-3$；$30\mid0$（$0=30\cdot0$），任何非零整数都整除 $0$（LN6 p.2）。
- $0$ 不能作除数：$0\mid a$ 只对 $a=0$ 成立且商不唯一，$a/0$ 无定义（※由 $a=0\cdot k$ 与 LN6 p.2 的“非零 $b$”直接推出）。
- **反例意识**：$a\mid bc$ 一般推不出 $a\mid b$ 或 $a\mid c$，如 $6\mid2\cdot3$ 但 $6\nmid2$ 且 $6\nmid3$；要脱去因子必须补互素或素数条件（LN6 p.22；§3.3）。
- **传递性**：若 $a\mid b$ 且 $b\mid c$，则 $a\mid c$（※设 $b=ak$、$c=bl$ 得 $c=a(kl)$；LN6 p.2）。
- **线性组合**：若 $d\mid a$ 且 $d\mid b$，则对任意整数 $s,t$ 有 $d\mid(sa+tb)$（LN6 p.19）。
- 常用特例：$d\mid a$ 且 $d\mid b$ 推出 $d\mid(a+b)$ 与 $d\mid(a-b)$；$a\mid b$ 推出 $a\mid kb$（在 LN6 p.19 的 $s,t$ 中取 $s=k,t=0$）。

> **Quiz check**：$-3$ 整除 $11$ 吗？$30$ 整除 $0$ 吗？
> 答：$-3\nmid11$（$11$ 不是 $-3$ 的整数倍），而 $30\mid0$ 因为 $0=30\cdot0$（LN6 p.2）。

### 1.2　商余定理（The Quotient–Remainder Theorem）

- **商余定理（division theorem）**：对任意整数 $a$ 与正整数 $b$，存在唯一一对整数 $q,r$ 使 $a=qb+r$ 且 $0\le r<b$（LN6 p.4）。
- 商 $q=\lfloor a/b\rfloor$（写作 `a div b`），余数 $r=a\bmod b$；$b=2$ 时 $a=2q$ 或 $a=2q+1$（LN6 p.4）。
- 几何读法：把数轴按长度 $b$ 分块，$q$ 是 $a$ 所在块的编号，$r$ 是块内偏移，$0\le r<b$ 使各块互不重叠（LN6 p.5）。
- 例：$a=17,b=5$ 得 $17=3\cdot5+2$，$q=3,r=2$；$a=-17,b=5$ 时 $q=-4,r=3$，余数仍取 $0\le r<b$（※按 LN6 p.4 的定义；负被除数的唯一合法写法）。
- 用途：奇偶分类（$b=2$）、模 $b$ 的同余类、欧几里得算法的一步（LN6 p.4、p.9）。
- 注意：定理的“唯一”靠 $0\le r<b$；只写 $a=qb+r$ 而不限制 $r$ 的范围，表示不唯一（※LN6 p.4 的 unique）。

> **Quiz check**：$a=-17,b=5$ 时 $q,r$ 各是多少？
> 答：$q=-4,r=3$，因为 $-17=5\cdot(-4)+3$ 且 $0\le3<5$（LN6 p.4）。

### 1.3　公约数与最大公约数（Common Divisors and GCD）

- **公约数（common divisor）**：$d$ 同时整除 $a,b$，即 $d\mid a$ 且 $d\mid b$；**最大公约数（gcd）** $\gcd(a,b)$ 是公约数中最大的正整数（LN6 p.3；Tut5 p.19）。
- 例：$\gcd(8,10)=2$（公约数 $1,2$）；$\gcd(3,11)=1$（唯一正公约数 $1$）；$\gcd(10,30)=10$（LN6 p.3）。
- Tut5 的等价刻画：$\gcd(a,b)$ 是唯一满足“$d\mid a$、$d\mid b$，且每个公因子 $c$ 都满足 $c\mid d$”的非负整数 $d$；约定 $a,b$ 不全为零，$\gcd(a,0)=\lvert a\rvert$（Tut5 p.19）。
- 符号约定：$\gcd(a,b)=\gcd(\lvert a\rvert,\lvert b\rvert)=\gcd(b,a)$，且 $\gcd(a,b)=\gcd(a,b-ka)$ 对任意整数 $k$ 成立（Tut5 p.19）。
- **素数情形**：若 $p$ 是素数且 $p\nmid a$，则 $\gcd(p,a)=1$；因为 $p$ 的正因子只有 $1,p$，而 $p$ 不是 $a$ 的因子（LN6 p.3）。
- 与线性组合的接口：$\gcd(a,b)$ 等于最小正整数线性组合 $\mathrm{spc}(a,b)$，这是 §3.1 的定理（LN6 p.17）。

> **Quiz check**：$\gcd(10,30)$ 等于多少？若 $p=7$ 且 $7\nmid a$，则 $\gcd(p,a)$ 等于多少？
> 答：$10$；$1$（LN6 p.3）。

---

## M2　欧几里得算法（The Euclidean Algorithm）

### 2.1　朴素算法与它的代价（Naive GCD and Its Cost）

- 朴素算法：对 $d=1,2,\dots,b$ 逐个检查 $d\mid a$ 与 $d\mid b$，记下最大的可行者，至多 $b$ 次检查（LN6 p.6）。
- 输入假设 $a\ge b>0$；若 $a=kb$，则 $\gcd(a,b)=b$；若 $a=qb+r$ 且 $r>0$，则 $\gcd(a,b)=\gcd(b,r)$（LN6 p.7–8）。
- 代价问题：$b$ 可以很大，逐个试不可行；欧几里得算法把每次的第二个参数从 $b$ 换成余数 $r<b$（LN6 p.6、p.9）。

> **Quiz check**：朴素算法最坏要检查到哪个数？
> 答：$b$，共约 $b$ 次检查（LN6 p.6）。

### 2.2　欧几里得算法（Euclid's Algorithm）

- **算法**：`gcd(a,b)`：若 $b=0$ 返回 $a$；否则写 $a=qb+r$，返回 `gcd(b,r)`（LN6 p.9）。
- 手工格式：把 $a=bq+r$ 的商与余数并排写成一行，下一行把 $(a,b)$ 换成 $(b,r)$，直到余数为 $0$（LN6 p.10–12）。
- 例 $\gcd(102,70)$：$102=1\cdot70+32$，$70=2\cdot32+6$，$32=5\cdot6+2$，$6=3\cdot2+0$，故 $\gcd=2$（LN6 p.10）。
- 例 $\gcd(252,189)$：$252=1\cdot189+63$，$189=3\cdot63+0$，故 $\gcd=63$（LN6 p.11）。
- 例 $\gcd(662,414)$：$662=414+248$，$414=248+166$，$248=166+82$，$166=2\cdot82+2$，$82=41\cdot2+0$，故 $\gcd=2$（LN6 p.12）。
- 链式写法：$\gcd(102,70)=\gcd(70,32)=\gcd(32,6)=\gcd(6,2)=\gcd(2,0)=2$（LN6 p.10；Tut5 p.20）。

> **Quiz check**：$\gcd(48,18)$ 第一步应换成哪一对？
> 答：$48=18\cdot2+12$，故 $\gcd(48,18)=\gcd(18,12)$（Tut5 p.20）。

### 2.3　正确性：公因子集合不变（Correctness: Same Common Divisors）

- 只需证 $r>0$ 时 $\{a,b\}$ 的公因子集合等于 $\{b,r\}$ 的公因子集合，则两边的最大元相同（LN6 p.13–14）。
- 正向：若 $d\mid b$ 且 $d\mid r$，写 $b=k_1d,r=k_2d$，则 $a=qb+r=(qk_1+k_2)d$，故 $d\mid a$（LN6 p.14）。
- 反向：若 $d\mid a$ 且 $d\mid b$，写 $a=k_3d,b=k_1d$，则 $r=a-qb=(k_3-qk_1)d$，故 $d\mid r$（LN6 p.14）。
- 终止：每次余数 $r<b$，第二个参数严格下降，非负整数列必停于 $r=0$，此时 $\gcd(a,0)=a$（LN6 p.9、p.13）。
- 边界：$r=0$ 时 $a=qb$，公因子集合就是 $b$ 的因子集，最大者为 $b=\gcd(b,0)$（LN6 p.13）。

> **Quiz check**：为什么 $d\mid a$ 且 $d\mid b$ 能推出 $d\mid r$？
> 答：$r=a-qb$，由 $d\mid a,d\mid b$ 及线性组合得 $d\mid r$（LN6 p.14）。

### 2.4　步数界：两步减半（Running Time: Halving Every Two Steps）

- 关键不等式：$a=bq+r$ 且 $r>0$ 时，$a=bq+r\ge b+r>2r$，故 $r<a/2$（LN6 p.16）。
- 再走一步同理得 $r'<b/2$，所以每两步两个参数都至少减半（LN6 p.16）。
- 迭代次数约为 $2\log_2 b$，相对朴素算法的 $b$ 次是指数级加速（LN6 p.16）。
- 减法变体：在 $\gcd(a,b)=\gcd(a,b-ka)$ 中取 $k=1$ 得 $\gcd(a,b)=\gcd(a-b,b)$，即“大减小”；对 $(n,1)$ 要 $n-1$ 次减法才到 $(1,1)$，所以课件改用一次减到 $r<b$ 的除法版（Tut5 p.19；LN6 p.9；※步数对比）。
- “两步减半”不是二进制折半算法：它只是用 $r<a/2$ 把迭代次数压到 $O(\log b)$，考试把 $r<a/2$ 两行写清即可（LN6 p.16）。

> **Quiz check**：为什么 $r<a/2$？
> 答：$a=bq+r\ge b+r>2r$，因为 $b>r>0$（LN6 p.16）。

---

## M3　线性组合、Bézout 与互素（Linear Combinations, Bézout and Coprimality）

### 3.1　线性组合与 gcd = spc（Linear Combinations and spc）

- **整数线性组合（integer linear combination）**：形如 $d=sa+tb$（$s,t\in\mathbb{Z}$）的整数；**spc** $\mathrm{spc}(a,b)$ 是其中最小的正整数（LN6 p.17）。
- **定理**：$\gcd(a,b)=\mathrm{spc}(a,b)$（LN6 p.17）。
- 例：$\gcd(52,44)=4$，且 $4=6\cdot52+(-7)\cdot44$，没有更小的正整数组合（LN6 p.18）。
- 方向一 $\gcd\le\mathrm{spc}$：$d=\gcd(a,b)$ 整除 $a,b$，由 §1.1 得 $d\mid sa+tb=f=\mathrm{spc}(a,b)$，故 $d\le f$（LN6 p.19）。
- 方向二 $\mathrm{spc}\le\gcd$：写 $f=\mathrm{spc}(a,b)=sa+tb$，由商余定理 $a=qf+r$ 且 $0\le r<f$，而 $r=(1-qs)a+qtb$ 仍是线性组合，由 $f$ 的最小性得 $r=0$，故 $f\mid a$；同理 $f\mid b$，于是 $f\le\gcd(a,b)$（LN6 p.20）。
- **Bézout 恒等式**：存在整数 $s,t$ 使 $\gcd(a,b)=sa+tb$，它是“gcd = spc”的重新表述（LN6 p.17、p.25）。
- 推论：每个公因子都整除 $\gcd(a,b)$，所以 gcd 是“最大”且被所有公因子整除的那个（※由 §1.1 与 §3.1；LN6 p.19–20；Tut5 p.19）。

> **Quiz check**：$\gcd(52,44)=4$ 的一组 Bézout 系数是什么？
> 答：$s=6,t=-7$：$6\cdot52+(-7)\cdot44=312-308=4$（LN6 p.18）。

### 3.2　扩展欧几里得算法（The Extended Euclidean Algorithm）

- 做法：先做普通欧几里得算法并记下每行 $a=qb+r$，再从倒数第二行起把余数逐行回代成 $a,b$ 的线性组合（LN6 p.25）。
- 例 $259,70$：$259=3\cdot70+49$，$70=49+21$，$49=2\cdot21+7$，$21=3\cdot7$；回代得 $7=49-2\cdot21=3\cdot259-11\cdot70$（LN6 p.25）。
- 例 $899,493$：$406=a-b$，$87=-a+2b$，$58=5a-9b$，$29=-6a+11b$，且 $58=2\cdot29$，故 $\gcd=29=-6\cdot899+11\cdot493$（LN6 p.26）。
- 系数不必唯一：$259\cdot3+70\cdot(-11)=7$，也可取 $259\cdot(-67)+70\cdot248=7$（※通解 $s=s_0+70t,t=t_0-259t$；LN6 p.25 只给一组）。
- 用途：求模逆元（§6.1）、水壶构造（§5.3）、线性不定方程（§5.4），以及 06.3 的互素消去（§3.3）（LN6 p.25；Tut5 p.21–22）。
- 考场写法：每行只保留“余数 = 上一行余数 − 商 × 前一行余数”，最后写成 $sa+tb$ 并代回验算一遍（※由 LN6 p.25–26 的两例归纳）。

> **Quiz check**：$\gcd(259,70)$ 等于多少？并写成 $259s+70t$。
> 答：$7=3\cdot259-11\cdot70$（LN6 p.25）。

### 3.3　互素与互素消去（Coprimality and Cancellation）

- **互素（coprime）**：$\gcd(a,b)=1$；由 Bézout，等价于存在整数 $s,t$ 使 $sa+tb=1$（LN6 p.17、p.22；Tut5 p.23）。
- **互素乘积引理**：若 $\gcd(a,b)=1$ 且 $\gcd(a,c)=1$，则 $\gcd(a,bc)=1$；证 $(sa+tb)(ua+vc)=1$ 展开得 $(sau+svc+tbu)a+(tv)bc=1$（LN6 p.21）。
- **互素消去**：若 $\gcd(a,b)=1$ 且 $a\mid bc$，则 $a\mid c$；证 $ax+by=1$ 乘 $c$ 得 $acx+bcy=c$，$a\mid acx$ 且 $a\mid bcy$（Tut5 p.23–24；题型大全 06.3）。
- 一般地，$a\mid bc\iff a/\gcd(a,b)\mid c$；若 $a$ 与 $b$ 不互素，$a\mid bc$ 推不出 $a\mid c$，如 $6\mid2\cdot3$ 但 $6\nmid2,6\nmid3$（※两边除以 $\gcd(a,b)$ 即得；题型大全 06.3）。
- **反例**：$\gcd(a,b)=1$ 与 $\gcd(a,c)=1$ 推不出 $\gcd(b,c)=1$，如 $a=5,b=2,c=4$ 时 $\gcd(5,2)=\gcd(5,4)=1$ 但 $\gcd(2,4)=2$（※LN6 p.21 引理的逆命题不成立）。

> **Quiz check**：$\gcd(a,b)=1$ 且 $a\mid bc$，能推出 $a\mid c$ 吗？
> 答：能，这是互素消去（欧几里得引理的一般形式，Tut5 p.23–24）。

### 3.4　互素的三个直接推论（Three Immediate Consequences）

- 相邻整数互素：任何公因子 $d$ 整除 $(k+1)-k=1$，故 $\gcd(k,k+1)=1$（题型大全 06.2；LN6 p.19）。
- 若 $\gcd(a,b)=1$，则 $\gcd(a,bc)=\gcd(a,c)$：正向由互素消去得 $\gcd(a,bc)\mid c$，反向由 $\gcd(a,c)$ 整除 $b,c$ 得它整除 $bc$（Tut5 p.23–24）。
- 若 $\gcd(a,b)=1$ 且 $a\mid bc$，则 $a\mid c$；这是 06.3 中“脱去 $\binom nk$”的那一步（Tut5 p.24；题型大全 06.3）。
- 与素数的接口：$p$ 素数且 $p\nmid a$ 时 $\gcd(p,a)=1$，所以 Fermat 的前提 $p\nmid x$ 就是互素（LN6 p.3；题型大全 06.1）。

> **Quiz check**：$\gcd(k,k+1)$ 为什么等于 $1$？
> 答：公因子 $d$ 整除两数之差 $(k+1)-k=1$，故 $d=1$（题型大全 06.2）。

---

## M4　素数、唯一分解与素数无穷（Primes, Unique Factorization and Infinitude）

### 4.1　素数与合数（Primes and Composites）

- **素数（prime）**：大于 $1$ 且正因子只有 $1$ 与自身的整数；大于 $1$ 而非素数的称为**合数（composite）**（※课件直接使用这一分类，LN3 p.18；LN6 p.3 用 “$p$ is a prime”）。
- 最小的素数是 $2$，$2$ 是唯一的偶素数；$1$ 既不是素数也不是合数（※由定义，LN3 p.18）。
- **素因子存在**：每个整数 $n>1$ 都被某个素数整除；若 $n$ 是素数则取自身，否则 $n=ab$ 且 $a,b<n$，对 $a$ 重复，数越取越小必停于素数（LN3 p.18）。
- 素数 $p$ 与 $a$：若 $p\nmid a$ 则 $\gcd(p,a)=1$；若 $p\mid a$ 则 $\gcd(p,a)=p$（LN6 p.3）。

> **Quiz check**：$1$ 是素数吗？$2$ 呢？
> 答：$1$ 不是；$2$ 是素数，而且是唯一的偶素数（LN3 p.18）。

### 4.2　素数整除乘积（Prime Dividing a Product）

- **欧几里得引理（Euclid's lemma）**：若 $p$ 是素数且 $p\mid ab$，则 $p\mid a$ 或 $p\mid b$（LN6 p.22）。
- 证明：不妨设 $p\nmid a$，由 §1.3 得 $\gcd(p,a)=1$，Bézout 给 $sa+tp=1$；乘 $b$ 得 $(sa)b+(tp)b=b$，由 $p\mid ab$ 与 $p\mid pb$ 得 $p\mid b$（LN6 p.22）。
- **推论**：$p$ 素数且 $p\mid a_1a_2\cdots a_m$，则 $p\mid a_i$ 对某个 $i$；对 $m$ 反复用引理即可（LN6 p.22）。
- 对照：合数没有这个性质，$6\mid2\cdot3$ 但 $6\nmid2$ 且 $6\nmid3$；缺的正是“素”这个条件（※LN6 p.22 引理的必要性）。
- 用法：在唯一分解的证明里，$p_1\mid q_1q_2\cdots q_m$ 直接给出 $p_1=q_i$ 的候选（LN6 p.24）。

> **Quiz check**：$p=5$ 素数，$5\mid ab$ 且 $5\nmid a$，能推出什么？
> 答：$5\mid b$（LN6 p.22）。

### 4.3　算术基本定理（The Fundamental Theorem of Arithmetic）

- **算术基本定理（FTA）**：每个整数 $n>1$ 可唯一写成素数之积 $n=p_0p_1\cdots p_k$，其中 $p_0\le p_1\le\cdots\le p_k$，素数可以重复（LN6 p.23）。
- 例：$61394323221=3\cdot3\cdot3\cdot7\cdot11\cdot11\cdot37\cdot37\cdot37\cdot53$（LN6 p.23）。
- 存在性：对 $n$ 强归纳；$n$ 为素数时停；否则 $n=ab$ 且 $2\le a,b<n$，对 $a,b$ 用归纳假设再合并（LN4.2 p.14–16；LN3 p.18；LN6 p.23）。
- 唯一性：反设存在两种分解的数，由良序原理取最小的 $n=p_1\cdots p_k=q_1\cdots q_m$（LN6 p.24）。
- 最小性说明 $p_i\ne q_j$ 对所有 $i,j$：否则两边约去这个素因子得 $n/p_i<n$ 的另一种分解，违反最小性（LN6 p.24）。
- 但 $p_1\mid n=q_1\cdots q_m$，由 §4.2 推论有 $p_1\mid q_i$ 某个 $i$；$p_1,q_i$ 都是素数，故 $p_1=q_i$，与 $p_i\ne q_j$ 矛盾（LN6 p.24）。
- 接口：由唯一分解可把 $\gcd$ 读成“公共素因子取最小指数”、把 $\operatorname{lcm}$ 读成“取最大指数”，但本章的算法路线不依赖分解（※LN6 p.23；Ch07）。

> **Quiz check**：为什么唯一性证明要先取最小反例？
> 答：最小性给出 $p_i\ne q_j$，才能与 $p_1=q_i$ 矛盾（LN6 p.24）。

### 4.4　素数有无穷多个（Infinitude of the Primes）

- **定理**：素数有无穷多个（LN3 p.17）。
- 反证：设全部素数为 $p_1,\dots,p_k$，构造 $N=p_1p_2\cdots p_k+1$（LN3 p.17、p.19）。
- $N$ 不被任何 $p_i$ 整除：若 $p_i\mid N$ 且 $p_i\mid p_1\cdots p_k$，则 $p_i\mid1$，与 $p_i\ge2$ 矛盾（LN3 p.19）。
- 但 $N>1$ 必有素因子（§4.1），该素因子必在 $p_1,\dots,p_k$ 之中，与上一条矛盾（LN3 p.17–19）。
- 常见误读：$N$ 本身不一定是素数，只需知道它有素因子；如 $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$（※LN3 p.19 只证“不被任何 $p_i$ 整除”）。

> **Quiz check**：$N=p_1\cdots p_k+1$ 一定是素数吗？
> 答：不一定；$30031=59\cdot509$，只需 $N$ 有素因子便导出矛盾（LN3 p.19）。

---

## M5　水壶问题与线性不定方程（Jugs and Linear Diophantine Equations）

### 5.1　Die Hard 的操作序列（Die Hard: The Operation Sequence）

- 问题：$5$ 加仑与 $3$ 加仑两个无刻度水壶，只能装满、倒空、互相倒到一方空或满，要量出 $4$ 加仑（LN6 p.27）。
- 记 $(L,B)$ 为 $3$ 加仑壶与 $5$ 加仑壶的水量，从 $(0,0)$ 出发，每一步是装满一壶、倒空一壶或把一壶倒入另一壶直到源空或目标满（LN6 p.29–34）。
- 操作序列：$(0,0)\to(0,5)\to(3,2)\to(0,2)\to(2,0)\to(2,5)\to(3,4)$，共 $6$ 步（LN6 p.29–34）。
- 关键观察：每次倒水后至少有一壶是空或满的，中间状态由容量与操作唯一决定（※LN6 p.29–34 的序列）。

> **Quiz check**：$(3,2)$ 下一步倒空小壶得到什么？
> 答：$(0,2)$（LN6 p.31）。

### 5.2　不变量：为什么 $3$ 与 $9$ 量不出 $4$（Invariant: Why $3$ and $9$ Cannot Make $4$）

- 换成 $3$ 加仑与 $9$ 加仑壶，问能否量出 $4$ 加仑（LN6 p.35）。
- **不变量（invariant）**：两壶水量始终是 $3$ 的倍数，即 $3\mid L$ 且 $3\mid B$（LN6 p.37）。
- 初态 $3\mid0$；装满 $9$ 或 $3$ 仍是 $3$ 的倍数；倒空得 $0$；互相倒只是加减 $3$ 的倍数，故不变量保持（※由操作定义；LN6 p.37）。
- $4$ 不是 $3$ 的倍数，故不可能有某壶恰 $4$ 加仑（LN6 p.37）。
- 一般化：容量 $a,b$ 时，每壶水量始终是 $a,b$ 的整数线性组合，因而是 $\gcd(a,b)$ 的倍数（LN6 p.39）。
- 证明：初态 $0=a\cdot0+b\cdot0$；装满 $a$ 得 $a$，装满 $b$ 得 $b$；倒空得 $0$；互相倒后一壶变空或变满，另一壶的水量是两壶原水量之和或差，仍为线性组合（※LN6 p.39 的 Claim）。

> **Quiz check**：$3$ 与 $9$ 加仑壶能量出 $6$ 吗？$4$ 呢？
> 答：$6$ 可以（$3$ 的倍数，装满 $9$ 倒入 $3$ 壶即得 $(3,6)$），$4$ 不行（不是 $3$ 的倍数，LN6 p.37、p.40）。

### 5.3　充要条件与构造（The Criterion and the Construction）

- **定理**：容量 $a\le b$ 的两壶，能量出恰 $k$（$k\le b$）加仑，当且仅当 $k$ 是 $\gcd(a,b)$ 的倍数（LN6 p.40）。
- 必要性：每壶水量是 $\gcd(a,b)$ 的倍数（§5.2，LN6 p.39）。
- 充分性：把容量记为 $A\le B$，由 Bézout 写 $k=sA+tB$，总可取 $s>0$（把 $s$ 加上 $B$ 的倍数、$t$ 减去 $A$ 的倍数不改变等式，LN6 p.43；※符号调整）。
- **构造**：重复 $s$ 次“装满 $A$ 壶，全部倒入 $B$ 壶，$B$ 满就倒空”；$B$ 壶被倒空 $\lvert t\rvert$ 次后恰剩 $k$ 加仑（LN6 p.43；p.43 写 “$t$ times”，对 $t<0$ 应读作 $\lvert t\rvert$，※）。
- 例：$21,26$ 量 $3$：$\gcd(21,26)=1$，$5\cdot21-4\cdot26=1$，乘 $3$ 得 $15\cdot21-12\cdot26=3$（LN6 p.41）。
- 验算：重复 $15$ 次共注入 $15\cdot21=315$ 加仑；设 $B$ 壶被倒空 $c$ 次，共倒出 $26c$，剩 $315-26c\in[0,26)$，故 $c=12$，剩 $315-312=3$（LN6 p.42）。
- 为何是 $12$：$315=12\cdot26+3$，商余定理给出唯一的倒空次数（LN6 p.42；§1.2）。

> **Quiz check**：$21$ 与 $26$ 加仑壶量 $3$，要重复几次“装满 $21$ 倒入 $26$”？
> 答：$15$ 次，因为 $3=15\cdot21-12\cdot26$（LN6 p.41）。

### 5.4　线性不定方程与硬币问题（Linear Diophantine Equations and Coin Problems）

- **线性不定方程（linear Diophantine equation）**：$ax+by=c$，求整数解 $x,y$（Tut5 p.21）。
- **判据**：$ax+by=c$ 有整数解，当且仅当 $\gcd(a,b)\mid c$（Tut5 p.21–22）。
- 必要性：任一公因子整除 $ax+by$，特别 $\gcd(a,b)\mid c$（Tut5 p.22）。
- 充分性：写 $c=dt$，由 Bézout 有 $ax_0+by_0=d$，乘 $t$ 得 $a(tx_0)+b(ty_0)=c$（Tut5 p.22）。
- 通解：若 $(x_0,y_0)$ 是一组解、$d=\gcd(a,b)$，则 $x=x_0+\frac{b}{d}k$、$y=y_0-\frac{a}{d}k$（$k\in\mathbb{Z}$）（※Tut5 p.21 的 SPC 与 p.22 的构造）。
- 硬币/邮票问题：面值 $a,b$ 能凑出 $c$，当且仅当 $c=ax+by$ 有非负整数解 $x,y\ge0$；比整数解多一个非负约束，Ch04 的邮票题用强归纳证“足够大都能凑”（LN4.2 p.17–19；Tut4 p.7–8）。
- 水壶是同一方程：量出 $k$ 当且仅当 $k=sA+tB$ 且 $0\le k\le B$，即 $\gcd(A,B)\mid k$（LN6 p.40；§5.3）。

> **Quiz check**：$6x+9y=5$ 有整数解吗？
> 答：没有，$\gcd(6,9)=3$ 不整除 $5$（Tut5 p.22）。

---

## M6　与模运算的接口（Interfaces: Inverses, Fermat Counting and φ）

### 6.1　模逆元存在的充要条件（When Does a Modular Inverse Exist?）

- 定义：$a$ 模 $n$ 的**逆元（multiplicative inverse）**是整数 $a'$ 使 $aa'\equiv1\pmod n$（LN7 p.30）。
- 例：$2\cdot5=10\equiv1\pmod3$，故 $5$ 是 $2$ 模 $3$ 的逆元（LN7 p.30）。
- **定理**：$\gcd(k,n)=1$ 当且仅当 $k$ 在模 $n$ 下有逆元（LN7 p.33–34）。
- 必要性：若 $ky\equiv1\pmod n$，则 $ky-nx=1$；$\gcd(k,n)$ 整除左边，故 $\gcd(k,n)\mid1$，即 $\gcd(k,n)=1$（LN7 p.33 的模 $6$ 例；※一般化）。
- 充分性：由 Bézout 写 $sk+tn=1$，则 $sk\equiv1\pmod n$，$k'=s$ 即逆元（LN7 p.34）。
- 接口：这正是扩展欧几里得（§3.2）的直接应用；$n$ 为素数时每个 $k\not\equiv0$ 都有逆元（LN7 p.34、p.38）。

> **Quiz check**：$2$ 在模 $6$ 下有逆元吗？
> 答：没有；若 $2y\equiv1\pmod6$ 则 $2y-6x=1$，左边为偶、右边为奇，矛盾（LN7 p.33）。

### 6.2　Fermat 小定理与倍数计数（Fermat's Little Theorem and Counting Multiples）

- **Fermat 小定理（Fermat's little theorem）**：$p$ 为素数且 $\gcd(k,p)=1$，则 $k^{p-1}\equiv1\pmod p$（LN7 p.41）。
- 证明思路：$k,2k,\dots,(p-1)k$ 模 $p$ 互不相同，故是 $1,\dots,p-1$ 的一个排列；两边相乘后约去 $(p-1)!$ 得 $k^{p-1}\equiv1$（LN7 p.40–41）。
- 计数用法：若 $\gcd(x,p)=1$，则对每个 $k\ge1$ 有 $x^{k(p-1)}\equiv1\pmod p$，即 $p\mid x^{k(p-1)}-1$（题型大全 06.1）。
- 在 $\{x-1,\dots,x^n-1\}$ 中这些项对应指数 $k(p-1)\le n$，至少 $\lfloor n/(p-1)\rfloor$ 个；又 $p-1<p$ 给出 $\lfloor n/(p-1)\rfloor\ge\lfloor n/p\rfloor$（题型大全 06.1；LN7 p.41）。
- 前提不能丢：$n\ge p$ 时题设“$x$ 没有不超过 $n$ 的非平凡因子”保证 $p\nmid x$；$n<p$ 时 $\lfloor n/p\rfloor=0$ 自动成立（题型大全 06.1）。
- 精确计数（可选）：设 $d=\operatorname{ord}_p(x)$ 为最小正整数使 $x^d\equiv1\pmod p$，则 $p\mid x^k-1$ 当且仅当 $d\mid k$，个数为 $\lfloor n/d\rfloor$（※题型大全 06.1 变体）。

> **Quiz check**：$p=3,x=5,n=4$ 时有多少个 $3$ 的倍数？
> 答：$2$ 个，即 $24$ 与 $624$（题型大全 06.1；LN7 p.41）。

### 6.3　欧拉 φ 与推广（Euler's φ and the Generalization）

- **欧拉 φ 函数（Euler's totient function）**：$\varphi(n)$ 是 $1,2,\dots,n$ 中与 $n$ 互素的整数个数（LN11 p.33；Ch02 6.4）。
- 若 $n=p_1^{a_1}\cdots p_r^{a_r}$，则 $\varphi(n)=n(1-1/p_1)\cdots(1-1/p_r)$，其容斥证明见 Ch02 6.4（LN11 p.33）。
- $n$ 为素数 $p$ 时 $\varphi(p)=p-1$，Fermat 的指数 $p-1$ 正是 $\varphi(p)$（LN11 p.33；LN7 p.41）。
- 推广：若 $\gcd(a,n)=1$，则 $a^{\varphi(n)}\equiv1\pmod n$（Euler 定理），Fermat 是 $n=p$ 的特例，证明与 2022F Q6 归第 07 章（题型大全 06.1 变体）。
- 读题接口：看到 $x^k-1$ 与素数 $p$ 想 Fermat 与阶；看到合数模 $n$ 且 $\gcd(x,n)=1$ 想 $\varphi(n)$（题型大全 06.1）。
- 06.2 的 $\gcd$ 判定、06.3 的互素消去也都在本章工具箱里，只是外壳换成了鸽巢与二项式（题型大全 06.2、06.3）。

> **Quiz check**：$\varphi(5)$ 与 $\varphi(6)$ 各是多少？
> 答：$\varphi(5)=4$；$\varphi(6)=2$，与 $6$ 互素的是 $1,5$（LN11 p.33）。

---

## 真题落点：题型大全 06

> **考频**：★★★☆☆；7 套 Final 中 2 套（2021F、2023S）考本章，共 3 题 40 分：2021F Q1（16）、2021F Q2(b)（8）、2023S Q4（16）；2021F 一套连出两题，2023S 出 Q4；2021F Q1 的 Fermat 小定理是 Ch06→Ch07 的接口，按题型大全归 06.1。

| 题型 | 真题 | 分 | 识别特征 | 考场上写什么 |
|---|---|---|---|---|
| 06.1 Fermat 数倍数 | 2021F Q1 | 16 | $x^k-1$ 中 $p$ 的倍数；先具体后一般 | $n<p$ 平凡；否则 $p\nmid x$，取指数 $k(p-1)$ |
| 06.2 互素对与整除对 | 2023S Q4 | 16 | $\{1,\dots,2n\}$ 取 $n+1$ 个；证 gcd=1 与整除 | 相邻对 $n$ 盒；奇部 $(2k+1)2^m$ 共 $n$ 盒 |
| 06.3 二项式系数 gcd | 2021F Q2(b) | 8 | $m\le k<n$，证 $\gcd(\binom nm,\binom nk)>1$ | 反设 gcd=1；恒等式 + 互素消去 + 严格单调 |

**最短作答模板（06.1）**

1. (a) 先列四项：$5^1-1=4$，$5^2-1=24$，$5^3-1=124$，$5^4-1=624$；逐项模 $3$ 得 $1,0,1,0$，故 $24$ 与 $624$ 是倍数，答案 $2$。
2. (b) 先写 $n<p$：此时 $\lfloor n/p\rfloor=0$，结论平凡。
3. 以下设 $n\ge p$：若 $p\mid x$，则 $p\le n$ 是 $x$ 的不超过 $n$ 的非平凡因子，与题设矛盾，故 $\gcd(x,p)=1$。
4. Fermat：$x^{p-1}\equiv1\pmod p$；两边取 $k$ 次幂，$x^{k(p-1)}-1$ 对 $k=1,\dots,\lfloor n/(p-1)\rfloor$ 都是 $p$ 的倍数。
5. 收口：至少 $\lfloor n/(p-1)\rfloor$ 个，由 $p-1<p$ 得 $\lfloor n/(p-1)\rfloor\ge\lfloor n/p\rfloor$，结论成立。

**最短作答模板（06.2）**

1. (a) 写出 $n$ 个盒子 $(1,2),(3,4),\dots,(2n-1,2n)$，它们两两不交并覆盖 $\{1,\dots,2n\}$。
2. $n+1$ 个数进 $n$ 盒，鸽巢给一盒含两数，即相邻的 $k,k+1$。
3. 任一公因子 $d$ 整除 $(k+1)-k=1$，故 $d=1$，即 $\gcd(k,k+1)=1$。
4. (b) 每个 $m\in\{1,\dots,2n\}$ 写成 $m=2^tq$（$q$ 奇）；奇数部分只能取 $1,3,\dots,2n-1$，共 $n$ 种。
5. $n+1$ 个数进 $n$ 个“奇数部分”盒，得 $a=2^{t_1}q$、$b=2^{t_2}q$；两数不同故 $t_1\ne t_2$，不妨 $t_1<t_2$，则 $b/a=2^{t_2-t_1}$ 为整数，$a\mid b$。

**最短作答模板（06.3）**

1. 抄 (a) 的恒等式：$\binom nk\binom km=\binom nm\binom{n-m}{k-m}$；两边除以 $\binom nm$ 得 $\binom nm\mid\binom nk\binom km$，商是整数 $\binom{n-m}{k-m}$。
2. 反设 $\gcd(\binom nm,\binom nk)=1$。
3. 对 $a=\binom nm$、$b=\binom nk$、$c=\binom km$ 用互素消去（§3.3）：$a\mid c$，即 $\binom nm\mid\binom km$。
4. 严格单调：对 $i=0,\dots,m-1$ 有 $0<k-i<n-i$，故 $\binom km<\binom nm$。
5. 正整数 $\binom km$ 是 $\binom nm$ 的倍数就应 $\ge\binom nm$，矛盾；故 $\gcd>1$。

**官答里最值得抄的一句 / 最该避的坑**

- 06.1：`If n<p there is nothing to prove. Otherwise p and x are coprime.`——先分支、再补互素，才配用 Fermat（题型大全 06.1）。
- 06.1：`at least ⌊n/(p−1)⌋ ... n/(p−1)≥n/p`——官答证的是更强的下界，最后必须显式写回 $\lfloor n/p\rfloor$（题型大全 06.1）。
- 06.2：`Consider n pairs (1,2),(3,4),…,(2n−1,2n)` 与 `(2k+1)2^m, k=0,…,n−1`——两问的盒子数都是 $n$，别数成 $n+1$ 或 $2n$（题型大全 06.2）。
- 06.3：`As gcd=1 and C(n−m,k−m) is an integer, C(k,m) must be a multiple of C(n,m)`——反设唯一的用武之地是这步互素消去（题型大全 06.3）。
- 最该避的坑：06.1 漏 $n<p$ 或漏证 $p\nmid x$；06.2 只说“必有一对”不给盒子；06.3 忘证严格单调 $\binom km<\binom nm$ 或把 $m\le k<n$ 的端点用反（题型大全 06.1–06.3）。

---

## 公式卡

| 概念 Concept | 公式 Formula | 什么时候用 When |
|---|---|---|
| 整除 Divisibility | $b\mid a\iff\exists k\in\mathbb{Z},\ a=kb$（$b\ne0$） | 一切证明的起点；先改写成等式 |
| 传递 Transitivity | $a\mid b\land b\mid c\Rightarrow a\mid c$ | 连锁整除、整除归纳 |
| 线性组合 Linear combination | $d\mid a\land d\mid b\Rightarrow d\mid(sa+tb)$ | 证 gcd 整除一切组合 |
| 商余定理 Quotient–Remainder | $a=qb+r,\ 0\le r<b$；$q=\lfloor a/b\rfloor$，$r=a\bmod b$ | 唯一商余；奇偶分块 |
| 欧几里得递推 Euclid step | $a=qb+r\Rightarrow\gcd(a,b)=\gcd(b,r)$ | 大数化小；算法与正确性 |
| 终止条件 Base | $\gcd(a,0)=a$ | $r=0$ 时收口 |
| 步数界 Running time | 两步内 $a,b$ 减半；约 $2\log_2 b$ 次迭代 | 估算法；对比朴素 $b$ 次 |
| gcd = spc | $\gcd(a,b)=\min\{sa+tb>0:s,t\in\mathbb{Z}\}$ | 线性组合与最大公约数互译 |
| Bézout 恒等式 Bézout identity | $\gcd(a,b)=sa+tb$（$s,t\in\mathbb{Z}$） | 把 gcd 写成显式组合 |
| 扩展欧几里得 Extended Euclid | 回代 $r_i=r_{i-2}-q_ir_{i-1}$ | 求 $s,t$；水壶构造 |
| 互素 Coprime | $\gcd(a,b)=1\iff\exists s,t,\ sa+tb=1$ | 消去因子、逆元 |
| 欧几里得引理 Euclid's lemma | $p$ 素数，$p\mid ab\Rightarrow p\mid a\lor p\mid b$ | 脱去因子；唯一分解 |
| 互素消去 Cancellation | $\gcd(a,b)=1\land a\mid bc\Rightarrow a\mid c$ | 06.3；从乘积中脱去互素因子 |
| 互素乘积 Coprime product | $\gcd(a,b)=\gcd(a,c)=1\Rightarrow\gcd(a,bc)=1$ | 多因子互素；$\gcd(a,bc)=\gcd(a,c)$ |
| 素数整除乘积 Prime & product | $p\mid a_1a_2\cdots a_m\Rightarrow p\mid a_i$ 对某个 $i$ | 唯一分解的唯一性 |
| 算术基本定理 FTA | 每个 $n>1$ 唯一写成 $p_0\le\cdots\le p_k$ 的素数之积 | 分解、约分、gcd 与 lcm |
| 唯一性反证 Uniqueness | 取最小反例 $n=p_1\cdots p_k=q_1\cdots q_m$，得 $p_1=q_i$ | 良序原理 + 素数整除乘积 |
| 素数无穷 Infinitude | 设 $p_1,\dots,p_k$ 为全部素数，取 $N=p_1\cdots p_k+1$ | 反证；$N$ 有素因子 |
| 水壶不变量 Jug invariant | 每壶水量 $\in\{ax+by:x,y\in\mathbb{Z}\}$，故为 $\gcd(a,b)$ 的倍数 | 证“量不出” |
| 水壶判据 Jug criterion | $k\le b$ 能量出 $\iff\gcd(a,b)\mid k$ | 先判可能，再构造 |
| 水壶构造 Jug construction | $k=sA+tB$（$s>0$），重复 $s$ 次“装满 $A$ 倒入 $B$，满则倒空” | 显式操作序列 |
| 线性不定方程 Diophantine | $ax+by=c$ 有整数解 $\iff\gcd(a,b)\mid c$ | 硬币、邮票、水壶同一模型 |
| 模逆元 Modular inverse | $\gcd(k,n)=1\iff\exists k'$ 使 $kk'\equiv1\pmod n$ | 约去同余因子；Ch07 |
| Fermat 小定理 FLT | $p$ 素数，$p\nmid x\Rightarrow x^{p-1}\equiv1\pmod p$ | 06.1 造 $p\mid x^{k(p-1)}-1$ |
| φ 的接口 Totient | $\varphi(n)=\#\{1\le m\le n:\gcd(m,n)=1\}$ | 把 $p-1$ 推广成 $\varphi(N)$（Ch07） |
| 鸽巢整除对 Pigeonhole | $m=(2k+1)2^t$，$n$ 个奇数部分装 $n+1$ 个数 | 06.2(b) |

## 答题三步

> ① **定对象（Name the objects）**：整除题先把结论翻译成等式 $a=kb$ 或商余式 $a=qb+r$；证“存在/构造”题先写清要构造的整数（商、余数、Bézout 系数、$N$、盒子）。
> ② **选工具（Pick the tool）**：出现“最大公约数/线性组合”用 gcd = spc 与 Bézout；出现递推下降用欧几里得；出现“乘积的因子”用素数整除或互素消去；出现“任意取 $n+1$ 个”用鸽巢；出现 $x^k-1$ 与素数用 Fermat。
> ③ **验收口（Close the loop）**：算法题验 $r=0$ 与公因子集合不变；构造题把 $sa+tb$ 代回验算；反证题最后写回“与假设或单调性矛盾”；下界题写清取整方向与端点（$n<p$、$k<n$、$m\le k$）。

| 题目问法 | 第一步 | 最后一句 |
|---|---|---|
| Show that $b\mid a$ | 写 $a=kb$，指明 $k\in\mathbb{Z}$ | 故 $b\mid a$ |
| Compute $\gcd(a,b)$ | 写 $a=qb+r$，链式换成 $(b,r)$ | $r=0$ 时前一余数即答案 |
| Find $s,t$ with $sa+tb=\gcd$ | 欧几里得各行编号，回代 | 验算 $sa+tb=\gcd$ |
| Prove $\gcd(a,b)=1$ | 找 $s,t$ 使 $sa+tb=1$ 或公因子整除 $1$ | 故唯一正公因子为 $1$ |
| $p\mid ab\Rightarrow p\mid a$ or $p\mid b$ | 不妨 $p\nmid a$，Bézout $sa+tp=1$ 乘 $b$ | $p\mid b$ |
| Show there are infinitely many primes | 设 $p_1,\dots,p_k$ 为全部，取 $N=p_1\cdots p_k+1$ | $N$ 的素因子不在表中，矛盾 |
| Can we get $k$ gallons? | 先算 $\gcd(a,b)$ 是否整除 $k$ | 不整除写 impossible；整除写构造 |
| Show at least $\lfloor n/p\rfloor$ multiples | $n<p$ 平凡；否则证 $\gcd(x,p)=1$ | Fermat + 取整单调收口 |
| Show $\gcd(\binom nm,\binom nk)>1$ | 反设 $=1$ 加恒等式 | 互素消去 + 严格单调矛盾 |

## 练习

**练习 1**　用欧几里得算法求 $\gcd(1071,462)$，下列第一步与最终结果都正确的是：
A. $1071=2\cdot462+147$，$\gcd=21$　B. $1071=2\cdot462+147$，$\gcd=147$　C. $1071=1\cdot462+609$，$\gcd=21$　D. $1071=3\cdot462-315$，$\gcd=21$

> **答案：A**。$1071=2\cdot462+147$，$462=3\cdot147+21$，$147=7\cdot21+0$，故 $\gcd=21$（LN6 p.9–12；Tut5 p.20）。
> **常见错法**：算到 $462=3\cdot147+21$ 就停，把 $21$ 当成下一行的除数；或第一步取 $1071=1\cdot462+609$，虽然等式成立但 $609>462$，不满足 $0\le r<b$，不是商余定理的余数。

**练习 2**　已知 $\gcd(259,70)=7$，下列等式成立的是：
A. $7=3\cdot259-11\cdot70$　B. $7=11\cdot259-3\cdot70$　C. $7=4\cdot259-15\cdot70$　D. $7=2\cdot259-7\cdot70$

> **答案：A**。回代：$49=259-3\cdot70$，$21=70-49=-259+4\cdot70$，$7=49-2\cdot21=3\cdot259-11\cdot70$（LN6 p.25；§3.2）。
> **常见错法**：回代时把 $21=70-49$ 写成 $21=49-70$（符号反了），或最后乘错系数；代回原式验算 $3\cdot259-11\cdot70=777-770=7$ 最稳。

**练习 3**　下列哪一组满足 $a\mid bc$，但 $a\nmid b$ 且 $a\nmid c$？
A. $a=6,b=2,c=3$　B. $a=6,b=12,c=5$　C. $a=6,b=5,c=4$　D. $a=4,b=6,c=8$

> **答案：A**。$6\mid2\cdot3=6$，但 $6\nmid2$ 且 $6\nmid3$；这说明缺少“$a$ 与 $b$ 互素”或“$a$ 是素数”的条件时，不能由 $a\mid bc$ 脱去因子 $b$（LN6 p.22；§3.3）。
> **常见错法**：B 中 $6\mid12$ 已经 $a\mid b$；C 中 $6\nmid20$ 连前提都不满足；D 中 $4\mid8$ 已经 $a\mid c$，三项都不是“$a\mid bc$ 但两个都不整除”。

**练习 4**　集合 $\{5^1-1,5^2-1,\dots,5^6-1\}$ 中，$3$ 的倍数的个数是：
A. 2　B. 3　C. 4　D. 6

> **答案：B**。$5\equiv2\pmod3$，故 $5^k\equiv1\pmod3$ 当且仅当 $k$ 为偶数；$k=2,4,6$ 共 $3$ 个（LN7 p.41；题型大全 06.1）。
> **常见错法**：把 $5^3-1$ 算成 $125$，或忘了 $k=6$ 也满足 $k\le6$；用 Fermat 只能保证 $k$ 是 $p-1=2$ 的倍数，不能把全部 $6$ 项都算成倍数。

## 六个坑

1. **把“整除”与“作除数”方向写反**：$b\mid a$ 是“$b$ 整除 $a$”（$a=kb$），不是 $a\div b$ 的商；$0$ 只能作被除数不能作除数（LN6 p.2）。防法：落笔先把 $b\mid a$ 改写成 $a=kb$。
2. **商余定理的余数范围丢了一半**：只写 $a=qb+r$ 不写 $0\le r<b$，唯一性就没了；负被除数如 $-17=5\cdot(-4)+3$ 的 $q$ 是 $-4$ 不是 $-3$（LN6 p.4）。防法：每次算完验 $0\le r<b$。
3. **欧几里得算法停错位置**：余数 $0$ 那一行的除数是答案，不是 $0$；如 $\gcd(102,70)$ 链到 $\gcd(6,2)$ 再 $\gcd(2,0)=2$（LN6 p.10）。防法：写满到最后一行 $r=0$，取它左边的余数。
4. **忘了证“$p\nmid x$”就用 Fermat**：Fermat 要求 $\gcd(x,p)=1$，$p\mid x$ 时 $x^{p-1}\equiv0$ 不成立；$n<p$ 时 $p$ 可以整除 $x$，所以要分 $n<p$ 与 $n\ge p$ 两支（题型大全 06.1；LN7 p.41）。防法：用定理前先写一句互素。
5. **把“线性组合存在”当成“系数唯一或必为正”**：Bézout 系数不唯一，水壶构造要自己调成 $s>0$；$ax+by=c$ 有整数解只要求 $\gcd\mid c$，不要求 $x,y\ge0$（LN6 p.43；Tut5 p.22）。防法：解出后验算，并检查正负号与范围。
6. **水壶只证“量不出”不会构造，或把 $\lvert t\rvert$ 当 $t$**：$21,26$ 量 $3$ 要 $15\cdot21-12\cdot26=3$，倒空 $12$ 次不是 $-12$ 次（LN6 p.41–43）。防法：先判 $\gcd\mid k$，再写 $k=sA+tB$ 且 $s>0$，最后用商余验 $sA=\lvert t\rvert B+k$。

## 术语对照 Glossary

| 中文 | English | 一句话定义 |
|---|---|---|
| 整除 | divisibility | 存在整数 $k$ 使 $a=kb$，记 $b\mid a$（$b\ne0$） |
| 因子 / 倍数 | divisor / multiple | $b$ 是 $a$ 的因子等价于 $a$ 是 $b$ 的倍数，即 $a=kb$ |
| 商余定理 | quotient–remainder theorem (division theorem) | 唯一 $q,r$ 使 $a=qb+r$ 且 $0\le r<b$ |
| 商 / 余数 | quotient / remainder | $q=\lfloor a/b\rfloor$，$r=a\bmod b$ |
| 公约数 | common divisor | 同时整除 $a$ 与 $b$ 的整数 |
| 最大公约数 | greatest common divisor (gcd) | 公约数中最大的正整数，记 $\gcd(a,b)$ |
| 欧几里得算法 | Euclidean algorithm | 反复用 $a=qb+r$ 把 $\gcd(a,b)$ 化为 $\gcd(b,r)$ 的算法 |
| 线性组合 | integer linear combination | 形如 $sa+tb$ 的整数，$s,t\in\mathbb{Z}$ |
| 最小正线性组合 | smallest positive combination (spc) | 最小的大于 $0$ 的 $sa+tb$，等于 $\gcd(a,b)$ |
| Bézout 恒等式 | Bézout's identity | $\gcd(a,b)=sa+tb$ 对某对整数 $s,t$ 成立 |
| 扩展欧几里得算法 | extended Euclidean algorithm | 回代余数把 gcd 写成 $sa+tb$ 的算法 |
| 互素 | coprime / relatively prime | $\gcd(a,b)=1$，等价于 $sa+tb=1$ 有整数解 |
| 欧几里得引理 | Euclid's lemma | 素数 $p\mid ab$ 推出 $p\mid a$ 或 $p\mid b$ |
| 互素消去 | cancellation with coprime factor | $\gcd(a,b)=1$ 且 $a\mid bc$ 推出 $a\mid c$ |
| 素数 | prime | 大于 $1$ 且正因子只有 $1$ 与自身的整数 |
| 算术基本定理 | Fundamental Theorem of Arithmetic | 每个 $n>1$ 唯一写成素数之积（不计次序） |
| 良序原理 | well-ordering principle | 每个非空正整数集有最小元，用于取最小反例 |
| 不变量 | invariant | 每一步操作都保持的性质，用于证明目标不可达 |
| 水壶问题 | water jug problem (Die Hard) | 用容量 $a,b$ 的壶量出 $k$，可行当且仅当 $\gcd(a,b)\mid k$ |
| 线性不定方程 | linear Diophantine equation | 求整数解的 $ax+by=c$，有解当且仅当 $\gcd(a,b)\mid c$ |
| 模逆元 | modular inverse | 使 $aa'\equiv1\pmod n$ 的 $a'$，存在当且仅当 $\gcd(a,n)=1$ |
| Fermat 小定理 | Fermat's little theorem | 素数 $p\nmid k$ 时 $k^{p-1}\equiv1\pmod p$ |
| 欧拉 φ 函数 | Euler's totient function | $\varphi(n)$ 为 $1..n$ 中与 $n$ 互素的整数个数 |
| 素数无穷 | infinitude of primes | 素数有无穷多个，用 $p_1\cdots p_k+1$ 反证 |

## 与其他章的联系

> **本章的地位**：整除是“整数的语法”——商余定理把整数切成块，欧几里得算法把 gcd 化小，Bézout 把 gcd 变成可操作的线性组合，素因子分解把每个整数唯一拆成素数；后面模算术的逆元、Fermat 与 Euler 都从这里出发。

- → **Ch02 集合、容斥与 φ**：$\varphi(n)=n\prod(1-1/p)$ 由容斥推出（Ch02 6.4；LN11 p.33），本章 §6.3 只借它把 Fermat 的指数 $p-1$ 认成 $\varphi(p)$。
- → **Ch03 谓词与证明**：$\sqrt2$ 无理的证明用“$m,n$ 互素”反证（LN3 p.15–16），素数无穷用反证与“每个 $n>1$ 有素因子”（LN3 p.17–19）；本章把这些证明模板用在数论对象上。
- → **Ch04 数学归纳法**：算术基本定理的存在性是强归纳的直接应用（LN4.2 p.14–16），唯一性用良序原理取最小反例（LN6 p.24）；邮票与硬币凑数就是非负线性组合（LN4.2 p.17–19；Tut4 p.7–8）。
- → **Ch05 递归定义与递推**：欧几里得算法是尾递归的教科书例，$T(a,b)=T(b,r)+1$ 的步数分析呼应本章 §2.4 的 $2\log_2 b$（Tut5 p.19–25；LN6 p.16）。
- → **Ch07 模算术与欧拉定理**：模逆元存在当且仅当 $\gcd(k,n)=1$（LN7 p.33–34），Fermat 小定理（LN7 p.41）是 2021F Q1 的引擎；Euler 定理与 2022F Q6 归第 07 章（题型大全 06.1 变体）。
- → **Ch08 组合计数与二项式系数**：2021F Q2(b) 用 08.4 的恒等式 $\binom nk\binom km=\binom nm\binom{n-m}{k-m}$ 加本章互素消去（题型大全 06.3）。
- → **Ch09 鸽巢原理**：2023S Q4 的两个 $n$ 盒构造——相邻对与奇数部分——把整除与互素判定交给鸽巢（题型大全 06.2）。
- **题型大全**：[06 整除、gcd 与素数](/CSC3001-Discrete-Mathematics/final-06-divisibility-gcd-and-primes) 共 3 题 40 分（考频 ★★★☆☆）；2021F Q1 的 Fermat 与 2022F Q6 的 Euler 定理互为特例与推广，复习时把 Ch06 的 Bézout/互素与 Ch07 的同余一起过。
