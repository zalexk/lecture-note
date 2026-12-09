---
title: 99 常用公式与结论速查（Formula Sheet）
---

# 99 常用公式与结论速查

> **用法**：考前 20 分钟翻一遍；考场上先定位题型（第 1 列），再抄对应公式，最后用「验证」一列的小例回代。所有公式的推导与出处见对应章节。

## 一、逻辑与证明

| 要用的东西 | 公式 / 结论 | 小例 |
|---|---|---|
| 真值表行数 | $n$ 个命题变元共 $2^n$ 行 | 3 个变元 8 行 |
| 异或 | $x\oplus y=1$ 当且仅当 $x\ne y$；$x\oplus x=0$，$x\oplus 1=\lnot x$ | $0\oplus1=1$，$1\oplus1=0$ |
| 德摩根 | $\lnot(p\land q)=\lnot p\lor\lnot q$，$\lnot(p\lor q)=\lnot p\land\lnot q$ | 取反再换连接词 |
| 蕴含 | $p\to q=\lnot p\lor q$；逆否 $p\to q=\lnot q\to\lnot p$ | $p$ 假时蕴含为真 |
| 双条件 | $p\leftrightarrow q=(p\to q)\land(q\to p)$ | 真值相同才为真 |
| 量词否定 | $\lnot\forall x\,P(x)=\exists x\,\lnot P(x)$，$\lnot\exists x\,P(x)=\forall x\,\lnot P(x)$ | 否定要一路推到谓词 |
| 偏序三性质 | 自反、反对称（$a\le b\land b\le a\Rightarrow a=b$）、传递 | 见第 03 章 |
| 全序 | 偏序 + 任意两元可比 | $\le$ 在 $\mathbb{Z}$ 上是全序 |
| 良序 | 每个非空子集有最小元 | $\mathbb{N}$ 良序，$\mathbb{Z}$ 不是 |
| 证明模板 | 直接/反证/逆否/构造/分类/归纳/双计数/鸽巢 | 每题先选模板再动笔 |

## 二、集合与计数

| 要用的东西 | 公式 / 结论 | 小例 |
|---|---|---|
| 幂集 | $\lvert \mathrm{pow}(S)\rvert=2^{\lvert S\rvert}$ | $\lvert S\rvert=3$ 时 8 个 |
| 两集合容斥 | $\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$ | $333+142-47=428$ |
| 三集合容斥 | $\lvert A\cup B\cup C\rvert=\sum\lvert A_i\rvert-\sum\lvert A_i\cap A_j\rvert+\lvert A\cap B\cap C\rvert$ | 见 02.2 |
| 补集 | $\lvert \overline{A}\rvert=\lvert U\rvert-\lvert A\rvert$ | “不含 3”= $9^3-3\cdot9^2+\cdots$ |
| 排列 | $P(n,k)=\dfrac{n!}{(n-k)!}$ | $P(5,2)=20$ |
| 组合 | $\dbinom{n}{k}=\dfrac{n!}{k!(n-k)!}$，$\dbinom{n}{k}=\dbinom{n}{n-k}$ | $\dbinom{5}{2}=10$ |
| 帕斯卡 | $\dbinom{n}{k}=\dbinom{n-1}{k-1}+\dbinom{n-1}{k}$ | 杨辉三角 |
| 二项式 | $(1+x)^n=\sum_{k=0}^{n}\dbinom{n}{k}x^k$ | $x=1$ 得 $2^n$ |
| 星星棒 | $x_1+\cdots+x_r=n$ 的非负解数 $\dbinom{n+r-1}{r-1}$；正解数 $\dbinom{n-1}{r-1}$ | $x+y+z=9$：$\dbinom{11}{2}=55$ |
| 带上界 | 用容斥扣掉 $x_i\ge u_i$ 的解：令 $y_i=x_i-u_i$ | 见 09.1 |
| Vandermonde | $\sum_k\dbinom{r}{k}\dbinom{s}{n-k}=\dbinom{r+s}{n}$ | $\dbinom{3}{1}\dbinom{4}{4}+\cdots$ |
| 队长恒等式 | $\sum_{k=1}^{n}k\dbinom{n}{k}=n2^{n-1}$ | $n=3$：$3+12+12=27$ |
| 平方和恒等式 | $\sum_k k^2\dbinom{n}{k}=n(n+1)2^{n-2}$ | $n=3$：$3+12+9=24$ |
| 满射数 | $\displaystyle\sum_{j=0}^{m}(-1)^j\dbinom{m}{j}(m-j)^n=m!\,S(n,m)$ | $n=3,m=2$：$2^3-2=6$ |
| 第二类 Stirling | $S(n,m)=S(n-1,m-1)+m\,S(n-1,m)$ | $S(4,2)=7$ |
| 单位根滤波 | $\dfrac{1}{p}\sum_{j=0}^{p-1}\omega^{jk}=1$ 若 $p\mid k$，否则 $0$ | $p=3$ 时 $1+\omega+\omega^2=0$ |

## 三、递推与求和

| 要用的东西 | 公式 / 结论 | 小例 |
|---|---|---|
| 特征方程（两根不同） | $a_n=\alpha r_1^n+\beta r_2^n$ | $a_{n}=a_{n-1}+a_{n-2}$ 用黄金比 |
| 特征方程（重根） | $a_n=(\alpha+\beta n)r^n$ | $a_n=2a_{n-1}-a_{n-2}$ |
| Fibonacci | $F_{n}=\dfrac{\varphi^n-\psi^n}{\sqrt5}$，$\varphi=\dfrac{1+\sqrt5}{2}$ | $F_6=8$ |
| 周期递推 | 若 $a_{n+p}=a_n$ 且前 $p$ 项互异，则最小周期为 $p$ | $3a_n\bmod 11$ 周期 5 |
| 取对数化线性 | $a_{n+2}=\sqrt{a_{n+1}a_n}\Rightarrow b_{n+2}=\tfrac12b_{n+1}+\tfrac12b_n$ | $b_n\to\frac23$ |
| 一阶线性 | $a_{n+1}=ra_n+c\Rightarrow a_n=r^n a_0+c\dfrac{r^n-1}{r-1}$ | $r=1$ 时为等差 |
| 求和 $\sum i$ | $\dfrac{n(n+1)}{2}$ | $n=10$：55 |
| 求和 $\sum i^2$ | $\dfrac{n(n+1)(2n+1)}{6}$ | $n=10$：385 |
| 求和 $\sum 2^i$ | $2^{n+1}-1$ | $n=3$：15 |
| 几何级数 | $\sum_{i=0}^{n}r^i=\dfrac{1-r^{n+1}}{1-r}$（$r\ne1$） | $r=2$ 时 $2^{n+1}-1$ |
| 望远镜 | $\sum_{i=1}^{n}\left(\dfrac1i-\dfrac1{i+1}\right)=1-\dfrac1{n+1}$ | 部分分式后求和 |

## 四、整除、gcd 与模算术

| 要用的东西 | 公式 / 结论 | 小例 |
|---|---|---|
| 带余除法 | $a=bq+r$，$0\le r<b$ | $27=2\cdot11+5$ |
| gcd 与 lcm | $\gcd(a,b)\operatorname{lcm}(a,b)=ab$ | $\gcd(12,18)=6$，$\operatorname{lcm}=36$ |
| 欧几里得 | $\gcd(a,b)=\gcd(b,a\bmod b)$ | $\gcd(48,18)=\gcd(18,12)=\cdots=6$ |
| Bézout | $\exists x,y:\ ax+by=\gcd(a,b)$ | 逆元存在性的来源 |
| 费马小定理 | 素数 $p$，$p\nmid a$：$a^{p-1}\equiv1\pmod p$；一般 $a^p\equiv a$ | $2^{10}\equiv1\pmod{11}$ |
| 欧拉定理 | $\gcd(a,N)=1$：$a^{\varphi(N)}\equiv1\pmod N$ | $N=15$，$\varphi=8$ |
| $\varphi$ 公式 | $\varphi(N)=N\prod_{p\mid N}\left(1-\dfrac1p\right)$；$\varphi(pq)=(p-1)(q-1)$ | $\varphi(15)=8$ |
| 中国剩余 | 两两互素 $m_i$：解模 $M=\prod m_i$ 唯一 | 见 07 章 |
| 11 的判定 | $N\equiv\sum_i(-1)^i d_i\pmod{11}$（个位起） | $35937\to11$ |
| 9 与 3 | $N\equiv$ 数字和 $\pmod 9$，同理 $\pmod 3$ | 常用作快速验算 |
| RSA | $n=pq$，$\varphi=(p-1)(q-1)$，$ed\equiv1\pmod\varphi$ | 加密 $m^e$，解密 $c^d$ |

## 五、图论

| 要用的东西 | 公式 / 结论 | 小例 |
|---|---|---|
| 握手引理 | $\sum_{v}\deg(v)=2\lvert E\rvert$，奇度点个数为偶 | $(3,3,2,1)$ 度和 9 不可实现 |
| 简单图边数上界 | $\lvert E\rvert\le\dbinom{n}{2}$ | $n=5$：10 |
| 树 | 连通无环 $\iff$ 唯一路径 $\iff\lvert E\rvert=\lvert V\rvert-1$ | 见 12.2 |
| 森林 | 分量数 $c$：$\lvert E\rvert=\lvert V\rvert-c$ | 见 12.2 变体 |
| 树叶子 | 每棵树至少 2 片叶；叶数 $L\ge\Delta$；$L=2+\sum_{\deg\ge3}(\deg-2)$ | 星 $K_{1,d}$ 取等 |
| 生成树 | 连通图必含生成树；$m\ge n-1$ | 见 11.4 |
| 平面图 Euler | 连通平面图：$n-m+f=2$ | 见 13.1 |
| 平面图边界 | $n\ge3$：$m\le3n-6$；无三角：$m\le2n-4$ | $K_5$：$m=10>9$ |
| 二分图边界 | 平面二分图：$m\le2n-4$ | $K_{3,3}$：$9>8$ |
| 二分图判定 | 二分 $\iff$ 无奇环 | BFS 二染色 |
| 色数 | $\chi(G)\le\Delta+1$；$\chi(G)\le4$（平面图） | $K_n$：$\chi=n$ |
| Mycielski | $\chi(M(G))=\chi(G)+1$ | $C_5\to$ 11 点 4 色 |
| 最大匹配 | 增广路定理：无增广路 $\iff$ 最大 | 见 14.3 |
| Hall | 二部图完美匹配 $\iff$ 任意 $S\subseteq L$ 有 $\lvert N(S)\rvert\ge\lvert S\rvert$ | 见 14.3 |
| Tutte 矩阵 | 二部图完美匹配 $\iff\det M\not\equiv0$；随机赋值 + Schwartz–Zippel | 见 14.5 |
| 稳定匹配 | GS 必终止、输出完美且稳定；男最优女最劣 | 见 14.1 |
| 稳定匹配个数 | 可多解；$n=5$ 时 $\lvert\mathcal{M}\rvert\ne15$ | 见 14.2 |

## 六、基数与可数性

| 要用的东西 | 公式 / 结论 | 小例 |
|---|---|---|
| 可数 | 与 $\mathbb{N}$ 双射；$\mathbb{Z},\mathbb{Q},\mathbb{Q}^2$ 可数 | 见 15.2 |
| 不可数 | $\mathbb{R}$ 不可数（对角线/区间套） | 见 15 章 |
| 等势 | 存在双射即等势；有限集等势 $\iff$ 基数相同 | 见 15.1 |
| Cantor–Bernstein | 单射 $A\to B$ 与 $B\to A$ 各一 $\Rightarrow$ 双射 | 常用省事工具 |
| 有理参数化 | 单位圆上 $k\in\mathbb{Q}$ 给点 $\left(\dfrac{1-k^2}{1+k^2},\dfrac{2k}{1+k^2}\right)\in\mathbb{Q}^2$ | $k=1$ 得 $(0,1)$ |

## 七、七套卷的高频数字

| 数字 | 出处 | 含义 |
|---|---|---|
| $2^{10}=1024$ | 常用 | 位串/子集计数 |
| $3^6=729$ | 02.2 | 不含 3 的三位数 |
| $55$ | 09.1 | $x+y+z=9$ 非负解数 |
| $3744$ | 10.2 | 2023F Q4 好牌数 |
| $1755$ | 10.3 | 2025F Q4 等价类数 |
| $2060$ | 10.1 | 2024F Q4 lucky 手牌数 |
| $60$ | 05.2 | 2022Sum Q2 的 $b_{10}$ |
| $11$ | 11.3 | 4 顶点无标号简单图个数 |
| $4$ | 08.5 | $n=p=3$ 的子集和计数 |
| $6k$ | 13.2 | 2025F Q5 的 $n$ |

## 八、考场八条

1. **先数对象**：有标号还是无标号、可重复还是不可、子集是否含空集。这三问决定公式，不决定算力。
2. **先小后大**：任何闭式先代 $n=1,2,3$；对不上就回查初值与下标。
3. **证明题写模板名**：induction / contradiction / double counting / pigeonhole / bijection，阅卷按模板给过程分。
4. **归纳三件套**：基例、假设（写全“对所有 $j\le k$”）、拆一步。缺假设的归纳是 0 分。
5. **计数题写两遍**：一遍构造（选谁、怎么排），一遍公式（乘还是加）。两遍对不上时，先怀疑“是否重复计数”。
6. **图论先算不变量**：$n,m$、度和、连通分量、是否二分、是否平面。不变量对不上，结论必错。
7. **模运算不写分数**：一律写成 $a\equiv b\pmod m$，除法先确认逆元存在（$\gcd$ 为 1）。
8. **最后 5 分钟**：检查每个答案的量纲/范围（概率 ≤1、组合数 ≤ 总数、叶数 ≤ n），把“显然”改成一句理由。

---

> **配套**：第 00 章有按卷的题目索引；第 01–15 章每个题型末尾都有 `> **验证**` 行，指向可运行的 Python 脚本。
