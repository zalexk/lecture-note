---
title: 07 模算术与欧拉定理（精华笔记 · Modular Arithmetic and Euler’s Theorem）
---

# Ch07 复习笔记 · Modular Arithmetic and Euler's Theorem

> **来源**：LN7 模算术与中国剩余定理（67 页，p.1–67）· LN11 组合证明 p.33（$\phi$ 的定义）· Tut6 Modular Arithmetic and Chinese Remainder Theorem（19 页，p.1–19）· [题型大全 07](/CSC3001-Discrete-Mathematics/final-07-modular-arithmetic-and-euler)（2023F Q3 16 分、2022F Q6 20 分，共 2 题 36 分，考频 ★★★☆☆）。
> **删去**：十二小时钟与韩信点兵的故事铺陈（LN7 p.3、47–53 只留同余组与同余式）、十五数码的逐格移动图示（LN7 p.15–28 只留奇偶不变量）、逆元乘法表的逐格圈画（LN7 p.31–32 只留结论）。**保留**：同余定义与运算、模 9/11/7 判定、十五数码奇偶性、逆元与线性同余、费马小定理、威尔逊定理、欧拉 $\phi$ 与欧拉定理、CRT、RSA 幂映射与全部真题模板。
> `※` = 课件未明说、但由课件内容直接推出的结论。页码一律为 PDF 页：`LN7 p.5` 即抽取文本的 PAGE 5，`Tut6 p.3` 同理；`题型大全 07.2` 指题型编号；欧拉 $\phi$、欧拉定理与 RSA 不在 LN7，只在 LN11 p.33 与题型大全 07 出现。

**一句话主线**：同余把差为 $n$ 的倍数当成相等 → 互素才有逆元与消去律 → 欧拉定理数单位集 → CRT 拼合、RSA 求逆指数。

## 0. 目录

| 模块 | 一句话内容 | 对应来源 |
|---|---|---|
| M1　同余与模运算（Congruence and Modular Arithmetic） | 同余类、$a\equiv b\iff n\mid(a-b)$、加减乘与幂保同余、大指数逐步取模 | LN7 p.4–10；Tut6 p.3–4 |
| M2　同余的应用：整除判定与十五数码（Divisibility Tests and the 15-Puzzle） | 模 9 看数字和、模 11 看交错和、模 7 看 $a-2b$；十五数码的奇偶不变量 | LN7 p.12–28；Tut6 p.5–9 |
| M3　逆元、消去律与线性同余（Inverses, Cancellation and Linear Congruences） | 逆元存在 $\iff\gcd(k,n)=1$、逆元唯一、消去律、$ax\equiv b$ 的解数 | LN7 p.30–38、54–58；Tut6 p.10、17 |
| M4　费马小定理与威尔逊定理（Fermat's Little Theorem and Wilson's Theorem） | 用置换证 $k^{p-1}\equiv1$；用逆元配对证 $(p-1)!\equiv-1$ | LN7 p.40–45；Tut6 p.11–15 |
| M5　欧拉函数与欧拉定理（Euler's Totient Function and Euler's Theorem） | $\phi$ 的定义、补集计数与乘性、欧拉定理的置换证明与降指数 | LN11 p.33；题型大全 07.2 |
| M6　中国剩余定理（Chinese Remainder Theorem） | 两式代入/构造、三式与一般公式、不互素时的拆素幂与逐个代入 | LN7 p.59–67；Tut6 p.16–18 |
| M7　RSA 与幂映射双射（RSA and Power-Map Bijections） | $ed\equiv1\pmod{\phi(N)}$ 造出逆映射 $f_d$，有限集上可逆即双射 | 题型大全 07.3 |
| 真题落点 | 07.1–07.3 三道小问的识别、分值、模板与官答金句 | 题型大全 07 |

---

## M1　同余与模运算（Congruence and Modular Arithmetic）

### 1.1　同余类与同余的定义（Congruence Classes and Congruence）

- **同余类（congruence class）**：$[a]_b=\{a+kb\mid k\in\mathbb{Z}\}$，把整数按「落在每个长度为 $b$ 的块的同一位置」分成 $b$ 个两两不交的类，如 $\mathbb{Z}=[0]_3\cup[1]_3\cup[2]_3$（LN7 p.4）。
- **模 $n$ 的同余（congruence modulo $n$）**：$a\equiv b\pmod n\iff n\mid(a-b)\iff\exists r\in\mathbb{Z},\,a=rn+b$，三种写法说的是同一件事（LN7 p.5；Tut6 p.3）。
- 同余是等价关系（自反、对称、传递），不是相等：$12\equiv2\pmod{10}$、$13\equiv-1\pmod7$、$-15\equiv0\pmod5$ 都成立（LN7 p.5）。
- 代表元可换成同类的任意数：$a\bmod n$ 取 $0\le r<n$ 的唯一代表，两数余数相同 $\iff$ 它们同余（※由 $a=qn+r$ 与定义直接推出；LN7 p.5）。
- 同余式两边可以同加、同乘一个整数，但不能随便除，除法要过 3.2 的消去律（LN7 p.36）。

> **Quiz check**：$17\equiv2\pmod5$ 与 $17\equiv-3\pmod5$ 哪个对？
> 答：两个都对；$17-2=15$、$17-(-3)=20$ 都被 $5$ 整除，同余允许任取代表元（LN7 p.5）。

### 1.2　模运算：加、乘、幂（Modular Addition, Multiplication and Powers）

- **加法保同余**：若 $a\equiv c$、$b\equiv d\pmod n$，则 $a+b\equiv c+d\pmod n$；证明写 $a=c+nx$、$b=d+ny$，则 $a+b-c-d=n(x+y)$（LN7 p.6–7；Tut6 p.4）。
- **乘法保同余**：同样条件下 $ab\equiv cd\pmod n$；展开 $ab-cd=n(dx+cy+nxy)$ 即得（LN7 p.8–9；Tut6 p.4）。
- 用法：把大数先换成小余数再算，如 $9876\cdot17642\equiv6\cdot2\equiv2\pmod{10}$、$999\cdot674\equiv5\cdot2\equiv3\pmod7$（LN7 p.8）。
- **幂保同余**：由乘法引理重复 $k$ 次得 $a\equiv b\Rightarrow a^k\equiv b^k\pmod n$（$k\ge1$），这是 $10^k\equiv(-1)^k\pmod{11}$ 与 $k^{p-1}$ 的依据（※由乘法引理归纳；LN7 p.6–9）。
- **线性组合保同余**：$a\equiv c$、$b\equiv d\Rightarrow xa+yb\equiv xc+yd\pmod n$ 对任意整数 $x,y$ 成立（※加法与乘法的重复使用；LN7 p.6–9）。
- 逐步取模的威力：$144^4\bmod713$ 先算 $144^2=20736\equiv59$，再 $59^2=3481\equiv629$，不必展开 $144^4$ 的大数（LN7 p.10）。
- **快速幂（repeated squaring）**：每步只把当前余数平方或乘底数再取模，$O(\log e)$ 次乘法就算出 $a^e\bmod n$（※由 p.10 的逐步取模改写；LN7 p.10）。

> **Quiz check**：$144^4\bmod713$ 的中间量 $144^2\bmod713$ 是多少？
> 答：$59$；$20736=713\times29+59$，于是 $144^4\equiv59^2=3481\equiv629\pmod{713}$（LN7 p.10）。

---

## M2　同余的应用：整除判定与十五数码（Divisibility Tests and the 15-Puzzle）

### 2.1　模 9 与模 3：各位数字和（Divisibility by 9 and 3）

- 因为 $10\equiv1\pmod9$，故 $10^i\equiv1$，十进制数 $n=\sum_{i=0}^{k}d_i10^i\equiv\sum_{i=0}^{k}d_i\pmod9$（LN7 p.13–14）。
- **判定**：$9\mid n\iff9\mid\sum d_i$；同理 $3\mid n\iff3\mid\sum d_i$（LN7 p.13；模 11 的同型证明见 Tut6 p.5–7）。
- 证明模板：写十进制展开 → 逐项用 $10^i\equiv1$ → 合并 → 得 $n\equiv\sum d_i\pmod9$ → 再写「整除 $\iff$ 余 0」的双向（LN7 p.14）。
- 例：$9333234513171$ 的数字和为 $45$，故被 $9$ 整除；$128573649683$ 的数字和为 $62$，不被 $9$ 整除（LN7 p.12–13）。
- 同族提醒：模 $3$ 与模 $9$ 的系数全是 $+1$，因为 $10\equiv1$；不要把这个形状套到模 $11$，那里 $10\equiv-1$ 要正负交替（※由 $10\equiv1\pmod9$ 与 $10\equiv-1\pmod{11}$ 对比；LN7 p.13、Tut6 p.6）。

> **Quiz check**：一个数各位数字和为 $45$，它能被 $3$ 整除吗？能被 $9$ 整除吗？
> 答：都能；$45$ 同时被 $3$ 与 $9$ 整除，且 $10\equiv1$ 对模 $3$、模 $9$ 都成立（LN7 p.13）。

### 2.2　模 11：交错数字和（Divisibility by 11）

- 关键好底：$10\equiv-1\pmod{11}$，两边取 $i$ 次幂得 $10^i\equiv(-1)^i\pmod{11}$，偶次位取 $+$、奇次位取 $-$（Tut6 p.6；LN7 p.5）。
- **交错数字和（alternating digit sum）**：$S=\sum_{i=0}^{k}d_i(-1)^i$（个位 $i=0$），则 $n\equiv S\pmod{11}$，从而 $11\mid n\iff11\mid S$（Tut6 p.7；题型大全 07.1）。
- 双向各写一句：由 $n\equiv S$ 得 $11\mid(n-S)$；若 $11\mid n$ 则 $S=n-(n-S)$ 也被 $11$ 整除；若 $11\mid S$ 则 $n=S+(n-S)$ 也被 $11$ 整除（题型大全 07.1 补全）。
- 例：$35937$ 的 $S=7-3+9-5+3=11$，故 $11\mid35937$；从最高位读得 $3-5+9-3+7=11$，只因位数使 $k=4$ 为偶数才与 $S$ 同号（题型大全 07.1；Tut6 p.7）。
- 起点会差一个符号：从最高位起读出的和等于 $(-1)^kS$（$k$ 为位数减一），$k$ 为奇数时它正好是 $-S$；判整除不看符号、问余数要算准（※由 $(-1)^i$ 的奇偶性直接推出；题型大全 07.1 补全）。
- 例：$491678$ 的奇位和 $9+6+8=23$、偶位和 $4+1+7=12$，差为 $11$，故 $11\mid491678$（Tut6 p.5）。
- 写法：$S$ 不必先化成 $0..10$，$S=11$ 或 $S=-1$ 都直接看它是不是 $11$ 的倍数（※由 $11\mid S$ 的判据；题型大全 07.1）。

> **Quiz check**：$1000$ 能被 $11$ 整除吗？
> 答：不能；$S=0-0+0-1=-1$，$11\nmid-1$，而 $1000=11\times90+10$（※）。

### 2.3　换底：模 7 与模 13（Other Bases: Modulo 7 and 13）

- 模 7 的「去尾」判定：写 $n=10a+b$，则 $n\equiv3a+b\pmod7$；乘 $5$（$15\equiv1\pmod7$）得 $3a+b\equiv a+5b\equiv a-2b\pmod7$，故 $7\mid n\iff7\mid(a-2b)$（Tut6 p.8–9）。
- 为什么乘 $5$ 合法：$\gcd(5,7)=1$，乘可逆的数不改变「是否为 $0$」的判定，这是消去律的逆用（Tut6 p.9）。
- 三位一组：$1001=7\times11\times13$，故 $1000\equiv-1\pmod7$ 且 $\pmod{13}$，从右往左三位一组、组间正负交替即可判 $7$ 与 $13$（※由 $1001$ 的分解；LN7 p.62 的 $105=3\cdot5\cdot7$ 与题型大全 07.1 变体同源）。
- 共同机制：在模 $m$ 下找 $10^t\equiv\pm1$，把长数截成 $t$ 位一块再交替相加；模 11 取 $t=1$、模 7/13 取 $t=3$、模 9 取 $t=1$ 且不交替（※归纳自 LN7 p.13–14 与 Tut6 p.5–9）。
- 一般命题：若 $b\equiv-1\pmod m$，则 $m\mid n\iff m\mid$（$n$ 的 $b$ 进制交错数字和），把 $10$ 换成 $b$ 证明逐字不变（题型大全 07.1 变体）。

> **Quiz check**：$1001$ 能被 $7$ 整除吗？
> 答：能；三位分组 $1-001=0$，且 $1001=7\times11\times13$（※）。

### 2.4　十五数码：模 2 的奇偶不变量（The 15-Puzzle Parity Invariant）

- **状态（state）** $S=((a_1,\ldots,a_{15}),(i,j))$：前 15 个数按行读出，$(i,j)$ 是空格所在的行、列（LN7 p.18–19）。
- **逆序对（disorder pair）**：序列中 $i<j$ 但 $a_i>a_j$ 的一对；**状态的奇偶性（parity）** $=$（逆序对数 $+i$）$\bmod2$，$i$ 是空格行号（LN7 p.19）。
- 水平移动不改变逆序对数，也不改变空格行号 $i$，故奇偶性不变（LN7 p.22）。
- 竖直移动时空格跨过 $a$ 与 $b_1,b_2,b_3$ 共 4 个数：行号 $i$ 改变 $1$，逆序对数按 $a$ 在四数中的名次改变 $3,1,-1,-3$，两者同奇偶地变，故「逆序对数 $+i$」的奇偶性不变（LN7 p.23–25）。
- 结论：初态 $(1,\ldots,15),(4,4)$ 逆序对 $0$ 加行号 $4$ 为偶；只把 $14,15$ 对调的终态有 $1$ 个逆序对，$1+4$ 为奇，故不可达（LN7 p.18、26）。
- 反序终态 $(15,14,\ldots,1)$：逆序对 $14+13+\cdots+1=105$，$105+4=109$ 为奇，同样不可达（LN7 p.27）。
- 反过来，两状态奇偶性相同就能互相到达（LN7 p.28 称 YES，但需更深的数学，证明超出本章范围）。

> **Quiz check**：十五数码水平移动一步，逆序对数与奇偶性如何变？
> 答：逆序对数不变、行号不变，故奇偶性不变；只有竖直移动才同时改行号与逆序对数（LN7 p.22–25）。

---

## M3　逆元、消去律与线性同余（Inverses, Cancellation and Linear Congruences）

### 3.1　逆元：定义、存在与唯一（Multiplicative Inverse: Definition, Existence, Uniqueness）

- **乘法逆元（multiplicative inverse）**：$a'$ 满足 $aa'\equiv1\pmod n$，记作 $a^{-1}$；如 $2\cdot5\equiv1\pmod3$，$5$ 与 $2$ 互为模 $3$ 的逆元（LN7 p.30；Tut6 p.10）。
- **存在条件**：$\gcd(k,n)=1\iff k$ 在模 $n$ 下有逆元（LN7 p.33–34；Tut6 p.10）。
- 必要性：若 $kk'\equiv1\pmod n$ 且 $d=\gcd(k,n)>1$，则 $kk'-1=nt$，左边被 $d$ 整除而右边 $nt$ 被 $d$ 整除、$1$ 不被 $d$ 整除，矛盾；$2y\equiv1\pmod6$ 即 $2y-6x=1$，左偶右奇（LN7 p.33）。
- 充分性：由 Bézout 等式 $sk+tn=1$ 得 $1-sk=tn$，即 $sk\equiv1\pmod n$，取 $k'=s$（LN7 p.34）。
- 求法：对 $(k,n)$ 做扩展欧几里得算法（Ch06 的接口）回代出 $s,t$，$s$ 取模 $n$ 的最小非负剩余即逆元（※由 p.34 证明；LN7 p.34）。
- **唯一性**：若 $kk_1\equiv kk_2\equiv1\pmod n$，则 $k(k_1-k_2)\equiv0$，两边乘 $k_1$ 得 $k_1-k_2\equiv0\pmod n$，故逆元在模 $n$ 下唯一（LN7 p.35）。
- 素数模：$n=p$ 素数时 $1,\ldots,p-1$ 全部与 $p$ 互素，故人人有逆元，模 $p$ 的算术「像实数一样」可除（LN7 p.38）。

> **Quiz check**：$2$ 在模 $6$ 下有逆元吗？模 $7$ 呢？
> 答：模 6 没有，$\gcd(2,6)=2>1$；模 7 有，$\gcd(2,7)=1$，$2\cdot4=8\equiv1$，故 $2^{-1}\equiv4\pmod7$（LN7 p.33–34）。

### 3.2　消去律与 gcd 条件（Cancellation Law）

- 同余的「$=$ 性质」：$a\equiv b\Rightarrow a+c\equiv b+c$ 与 $ac\equiv bc\pmod n$ 对任意 $c$ 成立（LN7 p.36）。
- 但 $ac\equiv bc\pmod n$ 不能约去 $c$：模 $6$ 下 $4\cdot2\equiv1\cdot2$（都 $\equiv2$），而 $4\not\equiv1\pmod6$（LN7 p.36）。
- 反例的机制：$ak\equiv bk\pmod n\iff n\mid(a-b)k$；若 $0<\lvert a-b\rvert<n$，这要求 $n$ 与 $k$ 有公因子，即 $\gcd(n,k)\ge2$（LN7 p.37）。
- **消去律**：若 $ik\equiv jk\pmod n$ 且 $\gcd(k,n)=1$，则 $i\equiv j\pmod n$；证明：两边乘 $k^{-1}$ 约去 $k$（LN7 p.38；Tut6 p.10）。
- 两种等价说法：$k$ 可逆 $\iff\gcd(k,n)=1\iff$ 对任意 $i,j$ 有「$ik\equiv jk\Rightarrow i\equiv j$」；$\gcd(k,n)>1$ 时必能找到反例（※由 p.36–38 的证明与反例合并；LN7 p.36–38）。
- 在欧拉定理里的用法：约去 $\prod b_k$ 前必须先说每个 $b_k$ 与 $N$ 互素、故可逆（题型大全 07.2 补全）。

> **Quiz check**：模 $12$ 下 $3\cdot4\equiv9\cdot4$ 成立吗？能约去 $4$ 得 $3\equiv9\pmod{12}$ 吗？
> 答：$12$ 与 $36$ 都 $\equiv0\pmod{12}$，成立；但不能约去，因 $\gcd(4,12)=4>1$，而 $3\not\equiv9\pmod{12}$（LN7 p.36–37）。

### 3.3　线性同余 $ax\equiv b\pmod n$（Linear Congruences）

- 目标：解 $ax\equiv b\pmod n$；把 $a$ 换成 $a\bmod n$ 可设 $0<a<n$，如 $103x\equiv6\pmod9\iff4x\equiv6\pmod9$（LN7 p.55）。
- **Case 1：$\gcd(a,n)=1$**：$a$ 有逆元 $a'$，两边乘 $a'$ 得唯一解 $x\equiv a'b\pmod n$（LN7 p.55）。
- **Case 2：$c=\gcd(a,n)>1$**：写 $a=a_1c$、$n=n_1c$；若 $c\mid b$（$b=b_1c$），则 $ax\equiv b\pmod n\iff a_1x\equiv b_1\pmod{n_1}$，化回 Case 1（LN7 p.56）。
- 若 $c\nmid b$：$ax=b+nk$ 给出 $b=(a_1x-n_1k)c$ 被 $c$ 整除，矛盾，故无解（LN7 p.57）。
- **总定理**：$ax\equiv b\pmod n$ 有解 $\iff\gcd(a,n)\mid b$；有解时全部解为 $x\equiv y\pmod{n/\gcd(a,n)}$，即模 $n$ 下共有 $\gcd(a,n)$ 个解（LN7 p.58）。
- 缩放等价：$dax\equiv db\pmod{dm}\iff ax\equiv b\pmod m$（$d>0$），这是 Tut6 p.17 把 $2x\equiv6\pmod{14}$ 化成 $x\equiv3\pmod7$ 的依据（Tut6 p.17）。
- 解的个数：有解时模 $n$ 下恰有 $c=\gcd(a,n)$ 个剩余类，它们是 $y+t(n/c)$（$t=0,\ldots,c-1$），模 $n$ 两两不同（※由 p.58；LN7 p.58）。

| 方程 | $c=\gcd(a,n)$ | $c\mid b$？ | 解 |
|---|---|---|---|
| $2x\equiv3\pmod7$ | 1 | 是 | $x\equiv5\pmod7$ |
| $5x\equiv6\pmod9$ | 1 | 是 | $x\equiv3\pmod9$ |
| $4x\equiv-1\pmod5$ | 1 | 是 | $x\equiv1\pmod5$ |
| $4x\equiv2\pmod6$ | 2 | 是 | $x\equiv2\pmod3$，模 6 下 $x=2,5$ |
| $10x\equiv2\pmod7$ | 1 | 是 | $x\equiv3\pmod7$ |
| $3x\equiv1\pmod6$ | 3 | 否 | 无解 |

> **Quiz check**：$6x\equiv9\pmod{15}$ 有解吗？模 15 下有几个解？
> 答：有；$c=\gcd(6,15)=3\mid9$，化为 $2x\equiv3\pmod5$ 得 $x\equiv4\pmod5$，即 $x\equiv4,9,14\pmod{15}$ 共 3 个解（LN7 p.56–58）。

---

## M4　费马小定理与威尔逊定理（Fermat's Little Theorem and Wilson's Theorem）

### 4.1　费马小定理与置换证明（Fermat's Little Theorem）

- **费马小定理（Fermat's little theorem）**：$p$ 为素数且 $\gcd(k,p)=1$（即 $p\nmid k$）时 $k^{p-1}\equiv1\pmod p$（LN7 p.41；Tut6 p.11）。
- 第一步（两两不同）：$ik\equiv jk\pmod p$ 且 $\gcd(k,p)=1$，由消去律得 $i\equiv j\pmod p$；当 $1\le i,j\le p-1$ 时即 $i=j$（LN7 p.40）。
- 第二步（是排列）：$k,2k,\ldots,(p-1)k$ 模 $p$ 得到 $p-1$ 个互异的非零剩余，故恰为 $1,2,\ldots,p-1$ 的一个排列（LN7 p.40）。
- 第三步（两边取积）：$1\cdot2\cdots(p-1)\equiv k^{p-1}\cdot1\cdot2\cdots(p-1)\pmod p$，每个 $1,\ldots,p-1$ 都与 $p$ 互素、可整体约去，得 $k^{p-1}\equiv1\pmod p$（LN7 p.41）。
- 与欧拉定理的关系：$\phi(p)=p-1$，费马小定理就是欧拉定理在模数为素数时的特例，反之一般 $N$ 不能用费马（题型大全 07.2 变体）。
- 等价形式：$p$ 素数时对任意整数 $a$ 有 $a^p\equiv a\pmod p$（$p\mid a$ 时两边都 $\equiv0$，否则两边乘 $a$ 用 $a^{p-1}\equiv1$）（※由 p.41 分情况；LN7 p.41）。
- 例（降指数）：$10^{10^{10}}\bmod7$，因 $10^6\equiv1$，指数 $10^{10}\equiv4\pmod6$，故 $10^{10^{10}}\equiv10^4\equiv4\pmod7$（Tut6 p.12–13）。

> **Quiz check**：求 $2^{100}\bmod7$。
> 答：$2^6\equiv1$（费马，$p=7$），$100=6\cdot16+4$，故 $2^{100}\equiv2^4=16\equiv2\pmod7$（LN7 p.41）。

### 4.2　威尔逊定理（Wilson's Theorem）

- **威尔逊定理（Wilson's theorem）**：对整数 $p\ge2$，$p$ 是素数 $\iff(p-1)!\equiv-1\pmod p$（LN7 p.42；Tut6 p.11）。
- 限制 $p\ge2$ 不能省：$p=1$ 时 $0!=1\equiv-1\pmod1$ 也成立，但 $1$ 不是素数；$p=4$ 时 $3!=6\equiv2\not\equiv-1\pmod4$（※由定义直接检查；LN7 p.42 未写此限制）。
- 「$\Leftarrow$」（非素数则不为 $-1$）：设 $p=qr$，$2\le q,r<p$；若 $q\ne r$，$q,r$ 都出现在 $(p-1)!$ 中，故 $p\mid(p-1)!$；若 $q=r$，$p=q^2>2q$（$p\ge6$）时 $q$ 与 $2q$ 都在 $(p-1)!$ 中，仍有 $p\mid(p-1)!$，即 $(p-1)!\equiv0\not\equiv-1$（LN7 p.42）。
- 小情形 $p=1,2,3,4,5$ 单独验：$(p-1)!=1,1,2,6,24\equiv1,1,2,2,4$ 分别模 $1,2,3,4,5$，只有素数 $2,3,5$ 给出 $-1$（※补足 p.42 的练习；LN7 p.42）。
- 引理：$p$ 素数时 $x^2\equiv1\pmod p\iff x\equiv\pm1\pmod p$；由 $p\mid(x-1)(x+1)$ 与 Euclid 引理得 $p\mid(x-1)$ 或 $p\mid(x+1)$（LN7 p.43）。
- 「$\Rightarrow$」（奇素数配对）：$1$ 与 $p-1$ 单独留下（$p-1\equiv-1$），$2,\ldots,p-2$ 中每个 $k$ 的逆元 $k'\ne k$（引理），两两配成 $(p-3)/2$ 对，每对乘积 $\equiv1$，故 $(p-1)!\equiv1\cdot(-1)\cdot1\cdots1\equiv-1\pmod p$（LN7 p.44–45）。
- $p=2$ 单独验：$1!=1\equiv-1\pmod2$，配对区间 $2..0$ 为空，结论不受影响（※由 p.45 的 odd prime 条件补；LN7 p.45）。
- 例：$10!=1\cdot10\cdot(2\cdot6)(3\cdot4)(5\cdot9)(7\cdot8)\equiv1\cdot(-1)\cdot1^4\equiv-1\pmod{11}$（LN7 p.44）。
- 例（拆分阶乘）：$p=2q+1$ 奇素数时 $(p-1)!=q!\prod_{t=1}^{q}(q+t)\equiv q!\cdot(-1)^q q!=(-1)^q(q!)^2\equiv-1\pmod p$，乘 $(-1)^q$ 得 $(q!)^2+(-1)^q\equiv0\pmod p$（Tut6 p.13–15）。

> **Quiz check**：不用计算器，用威尔逊定理判断 $5$ 与 $6$ 是否为素数。
> 答：$4!=24\equiv-1\pmod5$，故 $5$ 是素数；$5!=120\equiv0\pmod6\not\equiv-1$，故 $6$ 不是（LN7 p.42；Tut6 p.11）。

---

## M5　欧拉函数与欧拉定理（Euler's Totient Function and Euler's Theorem）

### 5.1　欧拉函数 $\phi$ 的定义（Euler's Totient Function）

- **欧拉函数（Euler's totient function）** $\phi(n)$：$1,2,\ldots,n$ 中与 $n$ 互素的整数个数，即 $\lvert\{m:1\le m\le n,\ \gcd(m,n)=1\}\rvert$（LN11 p.33）。
- 考试版定义：对 $N>1$，$\mathbb{Z}_N^*=\{b\in\{1,\ldots,N-1\}\mid\gcd(b,N)=1\}$，$\phi(N)=\lvert\mathbb{Z}_N^*\rvert$；两定义在 $N>1$ 时一致，因为 $N$ 与自身不互素、不会被计入（LN11 p.33；题型大全 07.2）。
- 小值：$\phi(2)=1,\phi(3)=2,\phi(4)=2,\phi(5)=4,\phi(6)=2,\phi(7)=6,\phi(8)=4,\phi(9)=6,\phi(10)=4,\phi(12)=4,\phi(15)=8$（※按定义逐个 gcd 数出；LN11 p.33）。
- 注意 $\phi$ 数的不是「素数个数」：$\phi(15)=8$，而 $1..15$ 中素数只有 $6$ 个；$1$ 与 $N$ 互素，要算一个（※由定义；题型大全 07.2 易错点 7）。
- $\phi(p)=p-1$（$p$ 素数）：$1,\ldots,p-1$ 全与 $p$ 互素（※由定义；LN11 p.33；题型大全 07.2）。

> **Quiz check**：$\phi(15)$ 等于多少？列出 $\mathbb{Z}_{15}^*$。
> 答：$\phi(15)=8$，$\mathbb{Z}_{15}^*=\{1,2,4,7,8,11,13,14\}$，即 $1..14$ 中不被 $3$ 或 $5$ 整除的数（LN11 p.33；题型大全 07.2）。

### 5.2　$\phi$ 的乘法性与计算（Multiplicativity and Computation）

- **补集计数**（$N=pq$，$p\ne q$ 素数）：全集 $U=\{1,\ldots,N-1\}$，不互素的数是 $A_p=\{a:p\mid a\}$ 与 $A_q=\{a:q\mid a\}$ 的并，两部分大小 $q-1$ 与 $p-1$、交集为空，故 $\phi(N)=pq-1-(q-1)-(p-1)=(p-1)(q-1)$（题型大全 07.2(a)）。
- 为什么交集为空：$p\mid a$ 且 $q\mid a$ 且 $p,q$ 互素 $\Rightarrow pq\mid a$，而 $1\le a\le pq-1$ 不可能；若把上端改成 $N$，$N$ 就要加回（题型大全 07.2(a) 补全）。
- 素数幂：$\phi(p^k)=p^k-p^{k-1}$，因 $1..p^k-1$ 中与 $p^k$ 不互素的恰是 $p$ 的倍数 $p,2p,\ldots,(p^{k-1}-1)p$ 共 $p^{k-1}-1$ 个（题型大全 07.2 变体）。
- **积性（multiplicativity）**：$\gcd(m,n)=1\Rightarrow\phi(mn)=\phi(m)\phi(n)$；证明用 CRT：$x\mapsto(x\bmod m,x\bmod n)$ 是 $\mathbb{Z}_{mn}^*$ 到 $\mathbb{Z}_m^*\times\mathbb{Z}_n^*$ 的双射（题型大全 07.2 变体、官方 Remark）。
- 不互素时不成立：$\phi(4)=2\ne\phi(2)\phi(2)=1$，所以写乘性必须把 $\gcd(m,n)=1$ 写在等号左边（题型大全 07.2 易错点 6）。
- **一般公式**：$\phi(N)=N\prod_{p\mid N}\left(1-\frac1p\right)$，乘积只跑不同的素因子，可由容斥（LN11 p.33 的练习）或乘性逐因子相乘得到（LN11 p.33；题型大全 07.2 变体）。
- 例：$N=2022=2\cdot3\cdot337$（$337$ 素数），$\phi(2022)=1\cdot2\cdot336=672$；用公式 $2022\cdot\frac12\cdot\frac23\cdot\frac{336}{337}=672$ 交叉验算（题型大全 07.2 变体）。
- 例：$N=12=2^2\cdot3$，$\phi(12)=12\cdot\frac12\cdot\frac23=4$；$N=1000=2^3\cdot5^3$，$\phi(1000)=1000\cdot\frac12\cdot\frac45=400$（题型大全 07.2 变体）。
- 三条算法对照：逐个 gcd（$O(N\log N)$，只宜验小数）、补集（要知道全部素因子）、乘积公式（需先分解 $N$）（题型大全 07.2 变体）。

> **Quiz check**：不查表算 $\phi(100)$。
> 答：$100=2^2\cdot5^2$，$\phi(100)=100\cdot\frac12\cdot\frac45=40$（题型大全 07.2 变体；※）。

### 5.3　欧拉定理与降指数（Euler's Theorem and Reducing Exponents）

- **欧拉定理（Euler's theorem）**：$N>1$ 且 $\gcd(a,N)=1$ 时 $a^{\phi(N)}\equiv1\pmod N$（题型大全 07.2(b)）。
- 证明第 1 步（封闭）：$ab_i$ 与 $N$ 互素，因为若 $N$ 的素因子 $r\mid ab_i$，由素数性 $r\mid a$ 或 $r\mid b_i$，与 $\gcd(a,N)=\gcd(b_i,N)=1$ 矛盾，故 $ab_i\in\mathbb{Z}_N^*$（题型大全 07.2(b) 补全）。
- 第 2 步（两两不同）：$ab_i\equiv ab_j\pmod N$，由 $\gcd(a,N)=1$ 消去 $a$ 得 $b_i\equiv b_j\pmod N$，而二者都在 $1..N-1$，故 $i=j$（题型大全 07.2(b)）。
- 第 3 步（是排列）：$\phi(N)$ 个互异元素都在大小为 $\phi(N)$ 的 $\mathbb{Z}_N^*$ 里，故 $ab_1,\ldots,ab_{\phi(N)}$ 是 $b_1,\ldots,b_{\phi(N)}$ 的一个排列（题型大全 07.2(b)）。
- 第 4 步（取积再约）：$\prod(ab_i)\equiv\prod b_k$，即 $a^{\phi(N)}\prod b_i\equiv\prod b_k$；每个 $b_k$ 可逆，两边约去 $\prod b_k$ 得 $a^{\phi(N)}\equiv1\pmod N$（题型大全 07.2(b)）。
- 例：$N=15$、$a=2$ 时 $2^8=256\equiv1\pmod{15}$；$a=7$ 时 $7^4=2401\equiv1$，故 $7^8\equiv1\pmod{15}$（题型大全 07.2(b)）。
- 使用前提：必须 $\gcd(a,N)=1$；$N=6,a=2$ 时 $\phi(6)=2$，但 $2^2=4\not\equiv1\pmod6$（题型大全 07.2 易错点 5）。
- **降指数**：$\gcd(a,N)=1$ 时 $a^b\equiv a^{b\bmod\phi(N)}\pmod N$，先写 $b=q\phi(N)+r$ 再用欧拉定理（※由欧拉定理；题型大全 07.2 变体）。
- 例：$3^{2022}$ 的末两位即模 $100$，$\phi(100)=40$，$2022\equiv22\pmod{40}$，$3^{2022}\equiv3^{22}=9\pmod{100}$（因 $3^{20}\equiv1$）（题型大全 07.2 变体）。
- 反例提醒：$a^k\not\equiv1\pmod N$ 不能反推 $\gcd(a,N)>1$，欧拉定理只给充分条件，互素仍要用 gcd 判（题型大全 07.2 变体）。

> **Quiz check**：求 $7^{2024}\bmod100$。
> 答：$\phi(100)=40$，$2024\equiv24\pmod{40}$；$7^4=2401\equiv1\pmod{100}$，故 $7^{2024}\equiv7^{24}=(7^4)^6\equiv1\pmod{100}$（题型大全 07.2 变体；※）。

---

## M6　中国剩余定理（Chinese Remainder Theorem）

### 6.1　两个方程：代入法与直接构造（Two Congruences: Substitution and Direct Construction）

- 标准形：先各自化成 $x\equiv a_i\pmod{n_i}$（用 3.3 的化简），再联立；同模数下余数不同（如 $x\equiv1$ 与 $x\equiv2\pmod3$）直接无解（LN7 p.59）。
- **代入法**（$x\equiv2\pmod3$、$x\equiv4\pmod7$）：写 $x=2+3u=4+7v$，得 $3u\equiv2\pmod7$，乘 $3^{-1}\equiv5$ 得 $u\equiv3\pmod7$，回代 $x=2+3(3+7w)=11+21w$（LN7 p.60）。
- **直接构造**：设 $x=3a+7b$，让第一项在模 7 下负责余数 4、第二项在模 3 下负责余数 2：$3a\equiv4\pmod7\Rightarrow a\equiv6$，$7b\equiv2\pmod3\Rightarrow b\equiv2$，故 $x\equiv3\cdot6+7\cdot2=32\equiv11\pmod{21}$（LN7 p.61）。
- 互素用在哪：$3$ 在模 $7$ 下可逆、$7$ 在模 $3$ 下可逆，两个方程才能各自独立解出 $a,b$；$n_1,n_2$ 不互素时构造项不一定消得掉（LN7 p.60–61；※）。
- 结论：$x\equiv11\pmod{21}$，即 $11,32,53,\ldots$ 与 $11+21w$（$w\in\mathbb{Z}$）（LN7 p.60–61）。

> **Quiz check**：用直接构造解 $x\equiv1\pmod3$、$x\equiv2\pmod5$。
> 答：设 $x=3a+5b$；$3a\equiv2\pmod5\Rightarrow a\equiv4$，$5b\equiv1\pmod3\Rightarrow2b\equiv1\Rightarrow b\equiv2$，故 $x\equiv12+10=22\equiv7\pmod{15}$（LN7 p.61 方法；※）。

### 6.2　三个方程、一般形式与唯一性（Three Congruences, General CRT and Uniqueness）

- 三式例子 $x\equiv2\pmod3$、$x\equiv4\pmod5$、$x\equiv6\pmod7$：设 $x=5\cdot7a+3\cdot7b+3\cdot5c=35a+21b+15c$，每项只在一个模下「存活」（LN7 p.62）。
- 分别解 $35a\equiv2\pmod3\Rightarrow2a\equiv2\Rightarrow a\equiv1$，$21b\equiv4\pmod5\Rightarrow b\equiv4$，$15c\equiv6\pmod7\Rightarrow c\equiv6$，得 $x\equiv35+84+90=209\equiv104\pmod{105}$（LN7 p.62）。
- 韩信点兵：$1000\le x\le1100$ 且 $x\equiv104\pmod{105}$，区间内只有 $1049$，故 $x=1049$（LN7 p.53、62）。
- **中国剩余定理（Chinese Remainder Theorem, CRT）**：$n_1,\ldots,n_k$ 两两互素，则 $x\equiv a_i\pmod{n_i}$（$i=1..k$）在模 $n=n_1\cdots n_k$ 下有唯一解（LN7 p.63；Tut6 p.16）。
- **构造公式**：令 $N_i=n/n_i$，取 $x_i$ 使 $N_ix_i\equiv1\pmod{n_i}$，则 $x\equiv\sum_{i=1}^{k}a_iN_ix_i\pmod n$；模 $n_i$ 时只有第 $i$ 项 $\equiv a_i$，其余项含因子 $n_i$ 故 $\equiv0$（LN7 p.64；Tut6 p.16）。
- **唯一性**：若 $x,y$ 都是解，则每个 $n_i\mid(x-y)$；$n_i$ 两两互素，故乘积 $n\mid(x-y)$（逐次用 Euclid 引理），即 $x\equiv y\pmod n$（LN7 p.65）。
- 教程例（先化简）：$2x\equiv6\pmod{14}$、$3x\equiv9\pmod{15}$、$5x\equiv20\pmod{60}$ 化为 $x\equiv3\pmod7$、$x\equiv3\pmod5$、$x\equiv4\pmod{12}$，模数 $7,5,12$ 两两互素，$n=420$（Tut6 p.17）。
- 教程例（套公式）：$m_1=60,m_2=84,m_3=35$，逆元 $y_1=2,y_2=4,y_3=11$，$x\equiv3\cdot60\cdot2+3\cdot84\cdot4+4\cdot35\cdot11=2908\equiv388\pmod{420}$，故 $x=388+420t$（Tut6 p.18）。

> **Quiz check**：$x\equiv1\pmod2$、$x\equiv2\pmod3$、$x\equiv3\pmod5$ 的最小正解是多少？
> 答：$23$；$23\bmod2=1$、$23\bmod3=2$、$23\bmod5=3$，模 $30$ 下唯一，故最小正解 $23$（LN7 p.63–64；※）。

### 6.3　模数不互素：拆素幂与逐个代入（Non-Coprime Moduli）

- 一般系统 $x\equiv3\pmod{10}$、$x\equiv8\pmod{15}$、$x\equiv5\pmod{84}$：先各自拆成素数幂模，再把同模数的条件合并（LN7 p.66）。
- 拆：$x\equiv3\pmod{10}\Rightarrow x\equiv3\pmod2,x\equiv3\pmod5$；$x\equiv8\pmod{15}\Rightarrow x\equiv2\pmod3,x\equiv3\pmod5$；$x\equiv5\pmod{84}\Rightarrow x\equiv1\pmod4,x\equiv2\pmod3,x\equiv5\pmod7$（LN7 p.66）。
- 合并：$x\equiv3\pmod2$ 与 $x\equiv1\pmod4$ 同留 $x\equiv1\pmod4$；模 $3$ 两条都是 $x\equiv2$；留下 $x\equiv1\pmod4$、$x\equiv2\pmod3$、$x\equiv3\pmod5$、$x\equiv5\pmod7$，模数两两互素（LN7 p.66）。
- 同一素数幂上余数矛盾（如 $x\equiv1\pmod4$ 与 $x\equiv2\pmod4$）则无解；只有能合并成一条时才继续（※由 p.66 的合并过程；LN7 p.66）。
- 结果 $x\equiv173\pmod{420}$，其中 $420=\operatorname{lcm}(10,15,84)=4\cdot3\cdot5\cdot7$，不是三模数之积 $12600$（LN7 p.66）。
- **免分解法**：从最强的一条 $x=5+84u$ 出发，代入 $x\equiv8\pmod{15}$ 得 $5+84u\equiv8\pmod{15}\Rightarrow9u\equiv3\pmod{15}\Rightarrow u\equiv2\pmod5$，故 $x=173+420v$；再代入 $x\equiv3\pmod{10}$ 得 $173+420v\equiv3\pmod{10}$，恒成立（LN7 p.67）。
- 免分解法的优点：不用分解各模数、只解 $k-1$ 个同余方程，也可用来证明 CRT（LN7 p.67）。

> **Quiz check**：$x\equiv2\pmod4$ 与 $x\equiv1\pmod6$ 能同时成立吗？
> 答：不能；拆成 $x\equiv2\pmod4$ 与 $x\equiv1\pmod2,x\equiv1\pmod3$；前者蕴含 $x\equiv0\pmod2$，与 $x\equiv1\pmod2$ 在模 2 上矛盾（LN7 p.66；※）。

---

## M7　RSA 与幂映射双射（RSA and Power-Map Bijections）

### 7.1　幂映射的双射（Bijectivity of the Power Map）

- 题面：$N>1$，$e>0$ 且 $\gcd(e,\phi(N))=1$，$f_e:\mathbb{Z}_N^*\to\mathbb{Z}_N^*$，$f_e(x)=x^e\bmod N$，要证 $f_e$ 是双射（题型大全 07.3；2022F Q6(c)）。
- 思路：改证「可逆」，造出逆映射 $f_d$ 比抽象地证单射、满射省字（题型大全 07.3）。
- 取 $d$：由 $\gcd(e,\phi(N))=1$ 与 Bézout 得 $ed\equiv1\pmod{\phi(N)}$，即 $ed=1+k\phi(N)$；若 $d\le0$ 就加上足够多倍 $\phi(N)$ 使 $d>0$（题型大全 07.3 补全）。
- 定义 $f_d(x)=x^d\bmod N$；先验封闭：$\gcd(x,N)=1\Rightarrow\gcd(x^e,N)=1$（否则 $N$ 的素因子整除 $x$），故 $f_e,f_d$ 都落在 $\mathbb{Z}_N^*$ 内（题型大全 07.3 补全）。
- 复合：$f_d(f_e(x))=(x^e)^d=x^{ed}=x^{1+k\phi(N)}=x\cdot(x^{\phi(N)})^k\equiv x\cdot1^k=x\pmod N$，最后一步用欧拉定理（题型大全 07.3；2022F Q6(c)）。
- 收口：$f_d$ 是 $f_e$ 的逆，故 $f_e$ 可逆；定义域与陪域是同一有限集 $\mathbb{Z}_N^*$，可逆（单射）即双射，也可再算 $f_e\circ f_d=\mathrm{id}$（题型大全 07.3 补全）。
- 例：$N=15,e=7$，$\phi(15)=8$，$7\cdot7=49=6\cdot8+1$ 故 $d=7$；$x\mapsto x^7\bmod15$ 把 $1,2,4,7,8,11,13,14$ 映成 $1,8,4,13,2,11,7,14$，恰是同一集合的排列（题型大全 07.3 变体）。
- 反例：$\gcd(e,\phi(N))>1$ 时不是双射；$N=15$、$e=2,4,6$ 时像集大小分别只有 $2,1,2$（题型大全 07.3 变体）。
- 定义域边界：$N=15,e=3$ 时 $3^3\bmod15=12\notin\mathbb{Z}_{15}^*$，$0\mapsto0$ 也落在陪域外，所以不能把定义域换成 $\{0,\ldots,N-1\}$（题型大全 07.3 变体）。

> **Quiz check**：为什么逆指数 $d$ 要在模 $\phi(N)$ 下求，而不是模 $N$？
> 答：复合时要凑出 $x^{1+k\phi(N)}$ 才能用欧拉定理 $x^{\phi(N)}\equiv1\pmod N$；$ed\equiv1\pmod N$ 给不出这个形式（题型大全 07.3 易错点 2）。

### 7.2　RSA 流程与安全性（RSA and Its Security）

- 密钥生成：选不同素数 $p,q$，$N=pq$，$\phi(N)=(p-1)(q-1)$；取 $e$ 使 $\gcd(e,\phi(N))=1$，再解 $ed\equiv1\pmod{\phi(N)}$ 得私钥 $d$（题型大全 07.3 变体）。
- 加密/解密：明文 $m\in\mathbb{Z}_N^*$，密文 $c\equiv m^e\pmod N$，解密 $c^d\equiv m^{ed}\equiv m\pmod N$（题型大全 07.3）。
- 例：$p=11,q=13\Rightarrow N=143$，$\phi(N)=120$；取 $e=7$，$7d\equiv1\pmod{120}\Rightarrow d=103$；$42^7\equiv81\pmod{143}$，$81^{103}\equiv42\pmod{143}$（题型大全 07.3 变体）。
- 公开/保密：$N,e$ 公开，$d$ 保密；$\phi(N)$ 也要保密，因为知道 $\phi(N)$ 就能求 $d$（题型大全 07.3 变体）。
- 安全性：攻击者若能把 $N$ 分解成 $p\times q$，就能算 $\phi(N)$ 再求 $d$；RSA 的安全性压在大整数分解难上（题型大全 07.3 变体）。
- 反方向：$e$ 与 $\phi(N)$ 不互素时 $e$ 在模 $\phi(N)$ 下不可逆，造不出 $d$，$f_e$ 不是双射（题型大全 07.3 变体）。
- 计数版：$1..\phi(N)$ 中与 $\phi(N)$ 互素的 $e$ 有 $\phi(\phi(N))$ 个；$N=15$ 时 $\phi(8)=4$，符合的 $e\in\{1,3,5,7\}$（题型大全 07.3 变体）。

> **Quiz check**：$N=143,e=7$ 时私钥 $d$ 是多少？
> 答：$d=103$；$\phi(143)=10\cdot12=120$，$7\cdot103=721=6\cdot120+1$，故 $7d\equiv1\pmod{120}$（题型大全 07.3 变体）。

---

## 真题落点：题型大全 07

> **考频**：★★★☆☆——7 套 Final 出了 2 次共 36 分，恰好集中在相邻两年（2023F Q3 16 分、2022F Q6 20 分），2024F 与 2025F 未再出现；但一旦出现就是 16–20 分的大题，2022F 三小问层层相依：$\phi$ 算不出则欧拉定理写不下，欧拉定理不会则 RSA 那 4 分也拿不到（题型大全 07）。

| 题型 | 真题 | 分 | 识别特征 | 考场上写什么 |
|---|---|---|---|---|
| 07.1 用交错数字和判定 11 的倍数 | 2023F Q3 | 16 | “multiple of 11” + 隔位取负求和 | $10\equiv-1\Rightarrow n\equiv S\pmod{11}$，补双向 |
| 07.2 $\phi(pq)$ 与欧拉定理 | 2022F Q6(a)(b) | 8+8 | 先定义 $\mathbb{Z}_N^*,\phi$ 再发问 | 补集计数得 $(p-1)(q-1)$；乘 $a$ 成排列、取积约去 |
| 07.3 RSA 幂映射的双射性 | 2022F Q6(c) | 4 | “$f_e(x)=x^e\bmod N$ is a bijection” | 取 $d\equiv e^{-1}\pmod{\phi(N)}$，证 $f_d$ 是逆 |

**最短作答模板（07.1 模 11 判定）**

1. 设 $n$ 有 $k+1$ 位：$n=d_k10^k+\cdots+d_110+d_0$，$0\le d_i\le9$。
2. 由 $10\equiv-1\pmod{11}$ 得 $10^i\equiv(-1)^i$，逐项代入得 $n\equiv\sum d_i(-1)^i=S\pmod{11}$。
3. 由 $11\mid(n-S)$ 得 $11\mid n\iff11\mid S$（两个方向各一句）；若 $k$ 为奇数，显式写出的和是 $-S$，整除性不变（题型大全 07.1 补全）。

**最短作答模板（07.2(a) 证 $\phi(pq)=(p-1)(q-1)$）**

1. 全集 $U=\{1,\ldots,pq-1\}$，$\lvert U\rvert=pq-1$；补集 $A_p=\{p,2p,\ldots,(q-1)p\}$，$\lvert A_p\rvert=q-1$；$A_q$ 同理 $\lvert A_q\rvert=p-1$。
2. $A_p\cap A_q=\emptyset$：$p\mid a$ 且 $q\mid a$ 且 $p,q$ 互素 $\Rightarrow pq\mid a$，与 $1\le a\le pq-1$ 矛盾。
3. $\phi(pq)=pq-1-(q-1)-(p-1)=(p-1)(q-1)$。

**最短作答模板（07.2(b) 证欧拉定理）**

1. 列表：$\mathbb{Z}_N^*=\{b_1,\ldots,b_{\phi(N)}\}$；证 $ab_i\in\mathbb{Z}_N^*$ 且两两不同（消去律），故 $ab_1,\ldots,ab_{\phi(N)}$ 是排列。
2. 取积：$\prod(ab_i)\equiv\prod b_k$，即 $a^{\phi(N)}\prod b_i\equiv\prod b_k$。
3. 每个 $b_k$ 与 $N$ 互素、可逆，约去得 $a^{\phi(N)}\equiv1\pmod N$。

**最短作答模板（07.3 证 $f_e$ 是双射）**

1. 由 $\gcd(e,\phi(N))=1$ 取 $d>0$ 使 $ed=1+k\phi(N)$，定义 $f_d(x)=x^d\bmod N$。
2. 验封闭；算 $f_d(f_e(x))=x^{1+k\phi(N)}=x(x^{\phi(N)})^k\equiv x\pmod N$（欧拉定理）。
3. 故 $f_e$ 可逆，有限集上可逆即双射（或再算 $f_e\circ f_d=\mathrm{id}$）。

**官答里最值得抄的一句 / 最该避的坑**

- 官答（07.1）把 $n\equiv S$ 直接写成 “if and only if”，考场上要补「$11\mid(n-S)$，两边同减 $n-S$」这一句（题型大全 07.1 补全）。
- 官答（07.2(b)）的 “canceling $b_1,\ldots,b_{\phi(N)}$” 必须点名每个 $b_k$ 与 $N$ 互素、故可逆；漏掉就是逻辑断裂（题型大全 07.2(b) 补全）。
- 官答（07.3）的 $d$ 可能为负，且 “invertible $\Rightarrow$ bijection” 要补「有限集、定义域与陪域同基数」；$d$ 的模数是 $\phi(N)$ 不是 $N$（题型大全 07.3 补全）。

---

## 公式卡

| 概念 Concept | 公式 Formula | 什么时候用 When |
|---|---|---|
| 同余定义 Congruence | $a\equiv b\pmod n\iff n\mid(a-b)\iff a=rn+b$ | 把整除翻成同余 |
| 同余加法 Addition | $a\equiv c,\ b\equiv d\Rightarrow a+b\equiv c+d\pmod n$ | 逐项替换 |
| 同余乘法 Multiplication | $a\equiv c,\ b\equiv d\Rightarrow ab\equiv cd\pmod n$ | 大数化小再乘 |
| 同余幂 Powers | $a\equiv b\Rightarrow a^k\equiv b^k\pmod n$ | $10^k\equiv(-1)^k$、$k^{p-1}$ |
| 模 9 判定 | $n\equiv\sum d_i\pmod9$ | 各位和判 3、9 |
| 模 11 判定 | $n\equiv\sum d_i(-1)^i\pmod{11}$ | 交错和判 11 |
| 模 7 去尾 | $7\mid n\iff7\mid(a-2b)$，$n=10a+b$ | 去尾判 7 |
| 逆元 Inverse | $aa'\equiv1\pmod n\iff\gcd(a,n)=1$ | 求逆、解 $ax\equiv b$ |
| 逆元唯一 Uniqueness | $kk_1\equiv kk_2\equiv1\Rightarrow k_1\equiv k_2\pmod n$ | 逆元记法合法 |
| 消去律 Cancellation | $ik\equiv jk\pmod n,\ \gcd(k,n)=1\Rightarrow i\equiv j\pmod n$ | 约去公因子 |
| 线性同余 Linear congruence | $ax\equiv b\pmod n$ 有解 $\iff\gcd(a,n)\mid b$；解为 $x\equiv y\pmod{n/\gcd(a,n)}$ | 解一个同余方程 |
| 费马小定理 FLT | $p$ 素数，$p\nmid k\Rightarrow k^{p-1}\equiv1\pmod p$ | 模素数降指数 |
| 威尔逊定理 Wilson | $p\ge2$ 素数 $\iff(p-1)!\equiv-1\pmod p$ | 阶乘同余、判素性 |
| 欧拉函数 Totient | $\phi(N)=\lvert\{b:1\le b\le N,\ \gcd(b,N)=1\}\rvert$ | 数单位 |
| 素数幂 Totient prime power | $\phi(p^k)=p^k-p^{k-1}$ | 拆素数幂 |
| 乘性 Multiplicativity | $\gcd(m,n)=1\Rightarrow\phi(mn)=\phi(m)\phi(n)$ | 拆互素因子 |
| 一般公式 Totient formula | $\phi(N)=N\prod_{p\mid N}(1-\frac1p)$ | 手算 $\phi(N)$ |
| 欧拉定理 Euler's theorem | $\gcd(a,N)=1\Rightarrow a^{\phi(N)}\equiv1\pmod N$ | 置换证明、RSA |
| 降指数 Reduce exponent | $a^b\equiv a^{b\bmod\phi(N)}\pmod N$ | 求大指数余数 |
| CRT 构造 Construction | $x\equiv\sum a_iN_ix_i\pmod n$，$N_i=n/n_i$，$N_ix_i\equiv1\pmod{n_i}$ | 两两互素同余组 |
| RSA 密钥 Keys | $N=pq$，$ed\equiv1\pmod{\phi(N)}$ | 公开 $e$、私藏 $d$ |
| RSA 加解密 Encrypt/Decrypt | $c\equiv m^e\pmod N$，$m\equiv c^d\pmod N$ | 幂映射互逆 |

## 答题三步

> ① **翻译**：把「整除/余数/同余组」写成 $\equiv$ 式，判定题先找「好底」（模 11 用 $10\equiv-1$、模 9 用 $10\equiv1$、模 7 用 $10\equiv3$）。
> ② **变形**：能约去先查 $\gcd$；要证欧拉/费马就把单位集乘 $a$ 看成排列、两边取积；要解同余组就先化标准形，互素用 CRT 公式、不互素拆素数幂或逐个代入。
> ③ **收口**：判定题写双向，双射题写逆映射并验复合，计数题核对端点与互素条件；最后代小数字自检（$35937$、$\phi(15)=8$、$N=143$）。

| 题目问法 | 第一步 | 最后一句 |
|---|---|---|
| Show that $11\mid n\iff11\mid S$ | 展开 $n=\sum d_i10^i$，$10^i\equiv(-1)^i$ | $n\equiv S\pmod{11}$，由 $11\mid(n-S)$ 得双向 |
| Show that $\phi(pq)=(p-1)(q-1)$ | 全集 $U=\{1,\ldots,pq-1\}$，数补集 | $A_p\cap A_q=\emptyset$，相减即得 |
| Show that $a^{\phi(N)}\equiv1$ | 列表 $b_1,\ldots,b_{\phi(N)}$，乘 $a$ 得排列 | 取积并约去 $\prod b_k$ |
| Show that $f_e$ is a bijection | 取 $d\equiv e^{-1}\pmod{\phi(N)}$ | $f_d$ 是逆，有限集可逆即双射 |
| 求 $a^b$ 的末两位/余数 | 验 $\gcd(a,N)=1$，算 $\phi(N)$ | $a^b\equiv a^{b\bmod\phi(N)}$，快速幂收尾 |

## 练习

**练习 1**　下列各数中，能被 $11$ 整除的是：
A. $123454$　B. $112233$　C. $246813$　D. $314159$

> **答案：B**。从个位起的交错和：$112233$ 为 $3-3+2-2+1-1=0$，故 $11\mid112233$（$=11\times10203$）；其余三个的 $S$ 分别为 $1,6,-1$，都不是 $11$ 的倍数（题型大全 07.1；Tut6 p.6–7）。
> **常见错法**：把判据记成「奇位和 $+$ 偶位和」即数字和（四数分别为 $19,12,24,23$，全不被 $11$ 整除，选不出答案）；或把「$11\mid S$」误写成「$S=11$」，于是 $S=0$ 的 $112233$ 被漏掉。

**练习 2**　$\phi(2025)$ 等于：
A. $675$　B. $1080$　C. $1350$　D. $1620$

> **答案：B**。$2025=3^4\cdot5^2$，$\phi(2025)=2025\cdot\frac23\cdot\frac45=1080$；也可用 $\phi(3^4)\phi(5^2)=54\cdot20=1080$（题型大全 07.2 变体）。
> **常见错法**：只乘 $\frac23$ 得 $1350$（漏掉素因子 $5$）；只乘 $\frac45$ 得 $1620$；把 $\phi(p^k)$ 写成 $p^k-p$ 之类。

**练习 3**　$3^{2024}$ 的末两位是：
A. $21$　B. $41$　C. $61$　D. $81$

> **答案：D**。末两位即模 $100$；$\phi(100)=40$，$2024=40\cdot50+24$，故 $3^{2024}\equiv3^{24}\pmod{100}$；$3^{20}\equiv1$，$3^{24}\equiv3^4=81$（题型大全 07.2 变体；※）。
> **常见错法**：把指数 $2024$ 直接对 $100$ 取模（得 $3^{24}$ 是巧合，换成 $2023$ 就错）；忘记验 $\gcd(3,100)=1$；把 $3^{20}\equiv1$ 记成 $3^{10}\equiv1$。

**练习 4**　设 $N=15$，$\phi(15)=8$。下列 $e$ 中，使 $f_e(x)=x^e\bmod15$ 为 $\mathbb{Z}_{15}^*$ 上双射的是：
A. $2$　B. $3$　C. $4$　D. $6$

> **答案：B**。双射当且仅当 $\gcd(e,\phi(N))=1$；$\gcd(3,8)=1$，而 $\gcd(2,8)=\gcd(4,8)=\gcd(6,8)>1$（题型大全 07.3）。
> **常见错法**：把条件记成 $\gcd(e,N)=1$（$e=2$ 与 $15$ 互素却不是双射）；把 $e$ 取成 $N$ 的因数就以为不行（$e=3$ 恰是唯一对的）。

## 六个坑

1. **模 11 只证单向或把起点弄反**：官答的 “iff” 要补 $11\mid(n-S)$；从最高位起读时 $k$ 为奇数会多一个负号，判整除不受影响但问余数会错（题型大全 07.1 补全）。
2. **把 $\phi$ 当「素数个数」或漏掉端点**：$\phi(15)=8$ 而非 $6$；$1$ 与 $N$ 互素要算，$N$ 自己不互素不算，补集是 $1..N-1$ 而不是 $1..N$（题型大全 07.2 易错点 7）。
3. **不验 $\gcd(a,N)=1$ 就用欧拉定理**：$N=6,a=2$ 时 $\phi(6)=2$ 而 $2^2=4\not\equiv1\pmod6$；费马小定理同理要 $p\nmid k$（题型大全 07.2 易错点 5）。
4. **把 $\phi$ 的乘性用在非互素上**：$\phi(4)=2\ne\phi(2)\phi(2)=1$；写 $\phi(mn)=\phi(m)\phi(n)$ 前必须写 $\gcd(m,n)=1$（题型大全 07.2 易错点 6）。
5. **欧拉定理的证明跳过「$ab_i\in\mathbb{Z}_N^*$」或约去不写理由**：约去 $\prod b_k$ 要说明每个 $b_k$ 与 $N$ 互素、故可逆，漏掉就是逻辑断裂（题型大全 07.2(b) 补全）。
6. **RSA 里把 $d$ 的模数写成 $N$ 或只写「显然唯一」**：$d$ 由 $ed\equiv1\pmod{\phi(N)}$ 定、可取正，并要验 $f_e,f_d$ 落在 $\mathbb{Z}_N^*$ 且 $f_d\circ f_e=\mathrm{id}$（题型大全 07.3 易错点 2、4）。

## 术语对照 Glossary

| 中文 | English | 一句话定义 |
|---|---|---|
| 同余 | congruence | $a\equiv b\pmod n$ 表示 $n\mid(a-b)$ |
| 同余类 | congruence class | $[a]_b=\{a+kb\mid k\in\mathbb{Z}\}$，模 $b$ 同余的所有整数 |
| 模运算 | modular arithmetic | 只保留余数的加、减、乘、幂运算 |
| 逆元 | multiplicative inverse | 满足 $aa'\equiv1\pmod n$ 的 $a'$，记 $a^{-1}$ |
| 消去律 | cancellation law | $\gcd(k,n)=1$ 时由 $ik\equiv jk\pmod n$ 推出 $i\equiv j\pmod n$ |
| 线性同余 | linear congruence | 形如 $ax\equiv b\pmod n$ 的方程 |
| 同余方程组 | system of congruences | 多个 $x\equiv a_i\pmod{n_i}$ 联立 |
| 中国剩余定理 | Chinese Remainder Theorem (CRT) | 模数两两互素时同余组在模乘积下有唯一解 |
| 费马小定理 | Fermat's little theorem | $p$ 素数且 $p\nmid k$ 时 $k^{p-1}\equiv1\pmod p$ |
| 威尔逊定理 | Wilson's theorem | $p\ge2$ 素数当且仅当 $(p-1)!\equiv-1\pmod p$ |
| 欧拉函数 | Euler's totient function $\phi(n)$ | $1..n$ 中与 $n$ 互素的整数个数 |
| 单位群 | group of units $\mathbb{Z}_N^*$ | $1..N-1$ 中与 $N$ 互素的数，对模 $N$ 乘法封闭 |
| 欧拉定理 | Euler's theorem | $\gcd(a,N)=1$ 时 $a^{\phi(N)}\equiv1\pmod N$ |
| 乘法性 | multiplicativity | $\gcd(m,n)=1$ 时 $\phi(mn)=\phi(m)\phi(n)$ |
| 完全分解 | prime factorization | 把 $N$ 写成素数幂之积，用于算 $\phi(N)$ |
| 幂映射 | power map $f_e$ | $f_e(x)=x^e\bmod N$，把单位映到单位 |
| 双射 | bijection | 单射且满射，等价于有逆映射 |
| RSA | RSA cryptosystem | 用 $N=pq$、$ed\equiv1\pmod{\phi(N)}$ 做加密解密 |
| 逆序对 | disorder pair | 序列中 $i<j$ 而 $a_i>a_j$ 的一对 |
| 不变量 | invariant | 每次合法移动后保持不变的量，如十五数码的奇偶性 |
| 交错数字和 | alternating digit sum | $\sum d_i(-1)^i$，判 $11$ 的倍数的关键量 |
| 完全剩余系 | complete residue system | 模 $n$ 下 $n$ 个两两不同余的整数，如 $0,1,\ldots,n-1$ |

## 与其他章的联系

> **本章的地位**：模算术是 Ch06 的「用」——把整除、gcd、素数装进同余式；向前接 Ch02 的容斥与 Ch04 的不变量，向后供 Ch15 的双射、RSA 与快速幂使用。

- → **Ch02 集合与容斥**：$\phi(pq)$ 的补集计数是容斥的最简情形，$\lvert A_p\cup A_q\rvert=\lvert A_p\rvert+\lvert A_q\rvert-\lvert A_p\cap A_q\rvert$ 且交集为空（题型大全 07.2(a)）；$\phi$ 的一般公式也由容斥得到（LN11 p.33）。
- → **Ch04 数学归纳法与 Ch05 递归**：$a^k\equiv b^k$ 由乘法引理对 $k$ 归纳（LN7 p.6–9）；十五数码的奇偶性是「不变量法」的又一个例子（LN7 p.19–28；Ch04 已讲不变量与半不变量）。
- → **Ch06 整除、gcd 与素数**：本章只把 Bézout 等式 $sk+tn=1$ 与「$p\mid ab\Rightarrow p\mid a$ 或 $p\mid b$」当接口调用（LN7 p.34、43），不重复证明；逆元存在性、消去律、CRT 唯一性都依赖 Ch06。
- → **Ch15 双射与计数**：RSA 的 $f_e$ 可逆即双射，是「有限集上单射、满射、双射等价」的样板（题型大全 07.3）；$\lvert\mathbb{Z}_N^*\rvert=\phi(N)$ 本身是一个计数。
- → **Ch08–10 计数**：欧拉 $\phi$ 的乘积公式与容斥、CRT 的构造计数都会在计数章复用（LN11 p.33；LN7 p.63–64）。
- **题型大全**：[07 模算术与欧拉定理](/CSC3001-Discrete-Mathematics/final-07-modular-arithmetic-and-euler) 共 2 题 36 分（2023F Q3 16 分、2022F Q6 20 分，考频 ★★★☆☆）；题量少但单题分值大，2022F 一题串起 $\phi$、欧拉定理、RSA 三问。
