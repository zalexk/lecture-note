---
title: 01 复杂度分析与递归（Complexity Analysis and Recursion）
---

# 01 复杂度分析与递归

> **真题分布**：22SP 1(1)（5 分）、22SP 1(2)（5 分）、A 1(1)（10 分）、A 1(2)（10 分）、C 1(8)（2 分）、C 2(e)（5 分）、C 3（5 分）、D 1(1)（3 分）、D 2(1)（6 分）、D 2(2)（6 分）、E 1(1)（3 分）、E 2（10 分）、F 1(7)（2 分）、F 1(8)（2 分）、F 2Q1(c)（5 分）、F 2Q1(d)（5 分）、G 1(3)（3 分）、G 1(5)（3 分）、G 4(1)（4 分）、G 4(2)（6 分）、H 9（10 分）、22SU 10（10 分）—— 共 22 小问 120 分
> **考频**：★★★★★（清单记「11 套卷全部出现」；其中 23JA、B 两套没有独立小题，复杂度只出现在其它大题的分析小问里，本章收录的独立小问来自 9 套）

> **一句话**：这一章只做两件事——把一段式子或代码压成一个阶，把一个递归算法还原成递归式再解掉。

## 这个课题在考什么

卷面上它有两个面孔。第一个是三行以内的判断题：「State and prove whether $n^2/\log n=\Theta(n^2)$.」10 分，答题纸上必须出现 $c$、$n_0$ 和一个明确结论。第二个是十行以内的代码或递归函数，问「多快」或「打印什么」，2–3 分，固定塞在每套卷的第一大题里。

判断题的答案分布很不均匀：A 1(1)、A 1(2)、C 3、F 2Q1(c) 全判 False，D 2(1)、D 2(2)、22SP 1(1)、22SP 1(2) 全判 True。所以不能靠「看着不紧就判 False」蒙——判 False 的题必须能指出商趋于 0 或趋于无穷，判 True 的题必须能写出 $c$ 和 $n_0$。

分值结构：选择题 2–3 分一道，证明题 5–10 分，递归式 10 分，设计题 4–10 分。想拿 A，这一章最多丢 2 分，因为后面每一章的「分析复杂度」小问都从这里长出来。

为什么考：复杂度是唯一能同时出现在 14 个课题里的知识点。排序要写最好/最坏，BST 要写 $O(h)$，哈希要写均摊 $O(1)$，图算法要写 $O(V+E)$。老师用这一章筛的是「会不会用定义说话」，不是「背没背过表」。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| State and prove whether … $=O/\Theta/\Omega(\ldots)$ | 写定义、取比值、给 $c$ 与 $n_0$，或给反例 | 5–10 |
| What is the time complexity of this code? | 数每层迭代次数，相乘，取最高阶 | 2–3 |
| For $f(n)=5n^3+2n^2+10n$, which is true? | 在四个 $O/\Theta/\Omega$ 选项里排除三个 | 2–3 |
| What is printed by fun(3)? | 画调用树，看 print 在递归前还是递归后 | 2 |
| Estimate its time complexity … show your calculation | 写 $T(n)=aT(n/b)+f(n)$，解出来 | 10 |
| Design an algorithm … as low as possible | 先由输出规模定下界，再设计去够这个下界 | 4–10 |

**与其它章节的接口**：本章的定义直接服务 [第 05 章 比较排序](final-05-comparison-sorting.md) 的「快排最坏 $\Theta(n^2)$、归并恒定 $\Theta(n\log n)$」和 [第 06 章 线性时间排序](final-06-linear-time-sorting.md) 的「计数排序不做元素间比较」；[第 07 章 堆与堆排序](final-07-heap-and-heapsort.md) 的「建堆 $O(n)$」要用本章的「每层代价 $\times$ 层数」；[第 09 章 二叉搜索树](final-09-binary-search-tree.md) 的 $O(h)$ 要把 $h$ 换成 $\log n$ 或 $n$；[第 11 章 哈希](final-11-hashing.md) 的均摊 $O(1)$ 要用本章的均摊定义。本章不碰任何具体数据结构的操作细节。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | $O$（Big-O） | $\exists c\gt 0,\ n_0$，$\forall n\ge n_0$：$0\le f(n)\le c\cdot g(n)$ | 判「上界」；证明题的第一句 |
| 2 | $\Omega$（Big-Omega） | $\exists c\gt 0,\ n_0$，$\forall n\ge n_0$：$f(n)\ge c\cdot g(n)$ | 判「下界」；与 $O$ 逐字对偶 |
| 3 | $\Theta$（Big-Theta） | $O$ 与 $\Omega$ 同时成立：$\exists c_1,c_2\gt 0$，$c_1\cdot g\le f\le c_2\cdot g$ | 判「紧界」，必须两边都证 |
| 4 | $o$（small-o） | 对任意 $c\gt 0$ 都存在 $n_0$ 使 $f(n)\lt c\cdot g(n)$；等价于 $f/g\to 0$ | 判 $\Theta$ 失败时的标准说法 |
| 5 | 比值判别 | $f/g\to 0$ 则 $f=o(g)$；$\to\infty$ 则 $g=o(f)$；$\to$ 常数则 $f=\Theta(g)$ | 所有证明题背后真正在算的东西 |
| 6 | 主定理 | $T(n)=aT(n/b)+f(n)$，比较 $f(n)$ 与 $n^{\log_b a}$ | 递归式 10 分题的正路 |
| 7 | 递归树 | 每层代价 $\times$ 层数；叶子数 $a^{\log_b n}=n^{\log_b a}$ | 主定理记不住时的兜底，也给「为什么叶子主导」 |
| 8 | 均摊 | 一串操作的总代价 $\div$ 操作次数 | 动态数组扩容、哈希扩容的 $O(1)$ |

**最容易混的四件事。**

第一，$O$ 不是「等于」。写 $f(n)=O(g(n))$ 只承诺一个上界，$g$ 可以比 $f$ 大很多：$5n^3+2n^2+10n=O(n^4)$ 是真命题。所以选择题里「$O(n^4)$ 不够紧」不是排除理由，只有「$\Theta(n^2)$」「$\Omega(n^4)$」这类方向错误的选项才排除。

第二，「低阶项」和「对数因子」不是一回事。低阶项在加法里，可以被主项吸收：$n^2/2+\log n=\Theta(n^2)$。对数因子在分母里，会把函数整体压小一个 log：$n^2/\log n=o(n^2)$，只有 $O$ 没有 $\Theta$。同一个 log，位置决定结论。

第三，$\log(n^2)$ 与 $(\log n)^2$ 差一个数量级。$\log(n^2)=2\log n=\Theta(\log n)$；$(\log n)^2$ 是 $\log n$ 乘自己。F 1(7) 的三个选项就是拿这两个式子做陷阱。

第四，递归式里「每层 $\Theta(1)$」和「每层 $\Theta(n)$」要分清。归并排序是 $2T(n/2)+\Theta(n)$，多出来的 $\Theta(n)$ 是合并；H 9 的 triplesort 是 $3T(2n/3)+\Theta(1)$，因为传的是引用、不复制子数组。非递归项写错，指数就全错。

> **本章口诀**：先写定义，再取比值；比值跑向 $0$ 或 $\infty$，$\Theta$ 就一律不成立。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 认题：题干要「证明」、要「求值」、还是要「设计」。
2. 证明题：抄定义 → 做商 $f/g$ → 放缩到常数，或指出商无界 → 写出 $c$、$n_0$ 或反例。
3. 代码题：从最内层往外数迭代次数 → 相乘 → 丢常数、留最高阶。
4. 递归题：数调用次数 $a$、规模收缩比 $b$、非递归代价 $f(n)$ → 写 $T(n)$ → 主定理或递归树。
5. 设计题：先由输出规模或信息量写下界，再选二分/递归去够这个下界。
6. 收尾：代 $n=1$、$n=2$ 检查边界；检查有没有把 $O$ 写成 $\Theta$。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| State and prove whether … is correct | 01.2 / 01.3 | 除以候选界，看比值是否有界 | 01.2、01.3 |
| Must $T_1(n)=O(T_2(n))$ hold? | 01.4 | 同界不互推，把 $T_2$ 取小一阶 | 01.4 |
| What is the time complexity of this code? | 01.5 | 每层次数相乘，取最大项 | 01.5 |
| What is printed by fun(3)? | 01.6 | 画调用树，标 print 在递归前/后 | 01.6 |
| Estimate its time complexity … show your calculation | 01.7 | 写 $T(n)=aT(n/b)+f(n)$，比 $n^{\log_b a}$ | 01.7 |
| Print all possible paths … as low as possible | 01.8 | 输出敏感：$\Theta($路径数 $\times$ 路径长$)$ | 01.8 |
| … in $O(\log n)$ time | 01.9 | 每步砍一半，先写不变量 | 01.9 |

## 题型 01.1 写定义与证等价：$\Omega$ 和 $O$ 是同一句话

### 识别特征

- 题干里有 "Give the mathematical definition of Big-O"、"state the definition"、"prove that … implies …"。
- 要求里出现 "there exist constants $c$ and $n_0$"，或者明确写 "using the definition"。
- 只有 5–10 分，答题空间半页；看到 implies 两个字，就知道要把两个定义并排写出来。

### 原题

> **来源**：E 2（10 分）

Prove that $g(n)=\Omega(f(n))$ implies $f(n)=O(g(n))$.

> **同型**：C 2(e)（5 分）Give the mathematical definition of Big-O for an algorithm with time $O(g(n))$.

### 官方答案

E 2：

Assume $f,g$ are eventually nonnegative. From $g(n)=\Omega(f(n))$, there exist $c\gt 0$ and $n_0$ such that $g(n)\ge c\cdot f(n)$ for every $n\ge n_0$. Dividing by $c$ gives

$0\le f(n)\le (1/c)\cdot g(n)$   ($n\ge n_0$).

With $C=1/c\gt 0$, this is precisely the definition of $f(n)=O(g(n))$.

C 2(e)：

For eventually nonnegative $T$ and $g$, $T(n)=O(g(n))$ means that there exist constants $c\gt 0$ and $n_0$ such that $0\le T(n)\le c\cdot g(n)$ for every integer $n\ge n_0$. It is an asymptotic upper bound; it does not assert a matching lower bound.

### 解题步骤

1. 草稿纸分两栏抄定义。$O$：$\exists c\gt 0$、$n_0$，$\forall n\ge n_0$ 有 $0\le f(n)\le c\cdot g(n)$。$\Omega$：$\exists c\gt 0$、$n_0$，$\forall n\ge n_0$ 有 $g(n)\ge c\cdot f(n)$。
2. 把题设 $g(n)=\Omega(f(n))$ 里的常数与阈值起名：叫 $c$ 和 $n_0$，答题第一句就写 "there exist $c\gt 0$ and $n_0$ such that $g(n)\ge c\cdot f(n)$ for all $n\ge n_0$"。
3. 两边同除以 $c$。$c\gt 0$，不等号方向不变，得 $f(n)\le (1/c)\cdot g(n)$。
4. 令 $C=1/c$，补一句 $C\gt 0$（因为 $c\gt 0$）。
5. 逐项点名对照 $O$ 的定义：常数 $C$ 存在、阈值还是同一个 $n_0$、非负性由 "eventually nonnegative" 兜住。结论得证。
6. 如果题目反过来问「$O$ 是否推出 $\Omega$」，在第 5 步后补一句反例：$f(n)=n$、$g(n)=n^2$ 时 $f=O(g)$ 但 $g\ne O(f)$，所以不成立。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| there exist $c\gt 0$ and $n_0$ | $O$ 与 $\Omega$ 的定义都是两个存在量词 | 写「$f$ 长得不比 $g$ 快」不给分，定义题按量词给分 |
| Dividing by $c$ gives … | 不等式两边同除正数，方向不变 | 不能写「显然」，证明题要给出构造动作 |
| With $C=1/c$ | $O$ 的常数就是 $\Omega$ 常数的倒数 | 不必重新找 $n_0$，同一个 $n_0$ 直接复用 |
| eventually nonnegative | 定义里要求 $0\le f(n)$ | 负值函数会让上界失去意义，开头一句免责 |

> **验证**：取 $f(n)=n$、$g(n)=3n$，$\Omega$ 取 $c=3$、$n_0=1$，得 $C=1/3$，检验 $n\le(1/3)(3n)=n$ 成立。再取 $f(n)=n^2$、$g(n)=n^2/4$，$\Omega$ 取 $c=1/4$，得 $C=4$，检验 $n^2\le 4\cdot(n^2/4)=n^2$ 成立。纯定义题，没有可跑的数值脚本。

### 易错点

1. 写成「$f(n)\le c\cdot g(n)$ for all $n$」，漏掉 $n\ge n_0$。有限个反例不影响渐进，定义必须写 eventually。防法：写完定义用笔把 $n\ge n_0$ 圈出来。
2. 把 $c$ 限定成整数或 $c\ge 1$。定义只要求 $c\gt 0$，$c=1/2000$ 完全合法。防法：心里记「$c$ 是任意正常数」。
3. 证 $\Omega\Rightarrow O$ 时又去构造一个新的 $n_0$。同一个 $n_0$ 就够，多写不加分还容易写错。防法：全程只用一个 $n_0$。
4. 忘记非负前提。防法：第一句固定写 "Assume $f$ and $g$ are eventually nonnegative."

### 变体

- 问 $\Theta$ 的定义 → 写 $\exists c_1,c_2\gt 0$ 与 $n_0$，使 $c_1\cdot g(n)\le f(n)\le c_2\cdot g(n)$，并说明「两个方向都要」。
- 问 $o$ 的定义 → 写「对任意 $c\gt 0$ 都存在 $n_0$，使 $f(n)\lt c\cdot g(n)$」，等价说法是 $f/g\to 0$。
- 给具体函数让证 $O$ → 变成 01.2 的做法：做商、放缩、给 $c$。
- 问「$O$ 与 $\Theta$ 的区别」→ 一句话：$O$ 是上界，$\Theta$ 是上界加下界；$f=O(g)$ 不排除 $f$ 比 $g$ 小一个数量级。

> 若该变体出现，思路是：先认它属于 01.1 的哪一半（写定义还是证蕴含），把两个定义并排抄一遍，再决定是「同除一个常数」还是「补一个反例」。

## 题型 01.2 指数项压过多项式：除以候选界看比值

### 识别特征

- 式子里同时出现指数（$2^n$、$3^n$）和多项式（$n$、$n^2$、$n^3$），候选界也是「多项式 $\times$ 指数」。
- 问 "$=O(\ldots)$?"，并且要求 "State and prove"，不是只写 True/False。
- 5–10 分；只要看到两个指数底数不同，就归到本节。

### 原题

> **来源**：A 1(1)（10 分）

State and prove whether each statement is correct:
(1) $n^3 2^n+6n^2 3^n=O(n^2 2^n)$.

> 注：PDF 文本层把上标压平了（原文抽成 `n32n + 6n23n = O(n22n)`），此处按原式还原为上标。

> **同型**：D 2(1)（6 分）$3n^3 2^n+2000n^2 3^n=O(n^3 3^n)$?　F 2Q1(d)（5 分）$f(n)=n^2\log n$ 与 $g(n)=2^n/42+n$ 的 $\Omega$ 关系。

### 官方答案

A 1(1)：**False.**

Dividing by the proposed bound gives

$(n^3 2^n+6n^2 3^n)/(n^2 2^n)=n+6\cdot(3/2)^n\to\infty$.

No fixed constant can upper-bound this ratio for all sufficiently large $n$, so the Big-O claim fails.

D 2(1)：**True.** For $n\ge 1$,

$(3n^3 2^n+2000n^2 3^n)/(n^3 3^n)=3\cdot(2/3)^n+2000/n\le 3+2000=2003$.

Thus $c=2003,\ n_0=1$ satisfy the definition. Tighter constants are unnecessary.

F 2Q1(d)：only $g(n)=\Omega(f(n))$ holds. Exponential growth dominates $n^2\log n$:

$0\le f(n)/g(n)\le 42\cdot n^2\log n/2^n\to 0$.

For $n\ge 2$ and natural logarithms, $\log n\le n$, so it is enough to show $42n^3/2^n\to 0$; the successive-term ratio is $(1+1/n)^3/2\to 1/2$, so the sequence is eventually bounded by a geometric one. Hence eventually $g(n)\ge f(n)$, which is exactly $g=\Omega(f)$. $f=\Omega(g)$ is impossible because the displayed ratio tends to zero.

### 解题步骤

1. 抄下待证式，用笔把候选界 $g(n)$ 圈出来（A 1(1) 圈 $n^2 2^n$，D 2(1) 圈 $n^3 3^n$）。
2. 做商 $f(n)/g(n)$，把公共的 $n$ 的幂和指数因子约掉。A 1(1) 约完是 $n+6(3/2)^n$。
3. 看商里剩下什么。底数大于 1 的指数项系数不为 0，商就 $\to\infty$：A 1(1) 的 $(3/2)^n$ 直接判死。
4. 若指数因子的底数小于 1，商就被压住：D 2(1) 的 $3(2/3)^n\le 3$（$n\ge 1$ 时 $(2/3)^n\le 1$）。
5. 剩下的多项式项也放缩成常数：$2000/n\le 2000$（$n\ge 1$），合并得界 $2003$。
6. 写一句 "Choose $c=2003$ and $n_0=1$"，再抄一遍 $O$ 的定义收尾。
7. 若题面比较两个函数、没有候选界（F 2Q1(d)）：把分母缩小到 $2^n/42$，再做商，用 $\log n\le n$ 把分子降到多项式，最后用「多项式 $\div$ 指数 $\to 0$」收尾。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 除以 $n^2 2^n$ | 判 $O$ 只需看 $f/g$ 是否有界 | 不能只看「最高次项」，两个指数底数不同，谁大由底数决定 |
| $n+6(3/2)^n\to\infty$ | 底数 $3/2\gt 1$ 的指数压过任意多项式 | 不能被 $n^3$ 与 $n^2$ 的「差一阶」带偏，指数项才是主导 |
| $c=2003,\ n_0=1$ | 放缩到常数：$3(2/3)^n\le 3$，$2000/n\le 2000$ | 不必找最优常数，定义只要求「存在」 |
| $42n^3/2^n\to 0$ | 指数增长快于任意多项式 | 不必用洛必达硬算，放缩到 $n^3$ 就够 |

> **验证**：A 1(1) 代 $n=10$：$10+6\times(1.5)^{10}=10+6\times57.67=356$；代 $n=20$：$20+6\times3325=19970$，明显发散。D 2(1) 代 $n=10$：$3\times(0.667)^{10}+200=0.052+200=200.05\le 2003$，代 $n=1$ 得 $3\times0.667+2000=2002\le 2003$。手算比值即可复现，无需求值脚本。

### 易错点

1. 判 A 1(1) 为 True，理由是「$n^3 2^n$ 和 $n^2 2^n$ 只差一个 $n$，常数可以吸收」。错：$n$ 不是常数，$(n^3 2^n)/(n^2 2^n)=n\to\infty$。
2. 判 D 2(1) 为 False，理由是「$O(n^3 3^n)$ 不够紧」。$O$ 只要求上界，不要求紧；不紧不是错。
3. 放缩时写 $3(2/3)^n\le 3$ 却忘了验证 $n=1$ 时成立（$2\le 3$，成立）。防法：把 $n_0$ 代进不等式算一遍。
4. F 2Q1(d) 答 "both"，因为「两个都增长得很快」。渐进比较看的是比值，不是增长速度的绝对值。
5. 把 $2^n/42$ 的分母 $42$ 丢掉，得出 $f/g$ 有正常数界的错误结论。防法：$g$ 取「只留指数项」的下界，分母的 $42$ 会翻到分子上。

### 变体

- 把 $3^n$ 换成 $n!$ → 用斯特林 $n!\approx(n/e)^n$，仍然指数级压过多项式，商 $\to\infty$。
- 把 $n^3$ 换成 $n^{100}$ → 只要指数底数 $\gt 1$，$n^{100}$ 仍被 $2^n$ 压过；结论不变，$n_0$ 变大。
- 把 $O$ 换成 $\Theta$ → 需要两边都证：本题一边是 False，直接答「不成立」并指出只是 $O$。
- 把底数换成 $1.01^n$ 与 $n^{1000}$ → 仍是 $1.01^n$ 赢，但 $n_0$ 要到十万量级，答题时只需说「存在」。

> 若该变体出现，思路是：先把两个函数的商写出来，只保留增长最快的一项，再看它是趋于 0、常数还是无穷——这一步定生死，后面只是补 $c$ 和 $n_0$。

## 题型 01.3 低阶项能吸收，对数因子不能

### 识别特征

- 式子里带 $\log n$，位置在分子、分母、或者是指数上的对数。
- 问 $\Theta$ 的最多，因为 $\Theta$ 要求两边，出题人正好考「只有 $O$ 没有 $\Omega$」。
- 数字很小：系数是 $1/2$、4、5、2000 这种，考的是「常数能不能吸收」，不是算数。

### 原题

> **来源**：A 1(2)（10 分）

State and prove whether each statement is correct:
(2) $n^2/\log n=\Theta(n^2)$.

> **同型**：D 2(2)（6 分）$4n^3+5n^2=\Omega(n^3)$?　22SP 1(1)（5 分）$n^2/2+\log n=O(n^2/2)$　22SP 1(2)（5 分）$\log_2(2^n)=\Theta(n)$

> 注：22SP 的 PDF 文本层把上标抽成乱码（显示为 `𝑛!/# + 𝑙𝑜𝑔𝑛`、`𝑙𝑜𝑔!$(2%)`），此处按题意还原为 $n^2/2+\log n$ 与 $\log_2(2^n)$。

### 官方答案

A 1(2)：**False.** For $n\gt 1$,

$(n^2/\log n)/n^2=1/\log n\to 0$.

Thus $n^2/\log n=o(n^2)$; it is $O(n^2)$ but not $\Omega(n^2)$, hence not $\Theta(n^2)$.

D 2(2)：**True.** For $n\ge 1$, $4n^3+5n^2\ge 4n^3$. Choose $c=4,\ n_0=1$ in the definition of $\Omega$.

22SP 1(1)：**True.** For $n\ge 2$, $\log n\le n^2/2$, so $n^2/2+\log n\le n^2/2+n^2/2=n^2=2\cdot(n^2/2)$. Choose $c=2,\ n_0=2$.

22SP 1(2)：**True.** $\log_2(2^n)=n\cdot\log_2 2=n$ for every $n\ge 1$, so $c_1=c_2=1$ and $n_0=1$ give both bounds.

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。（22SP 两道）

### 解题步骤

1. 先看问的是 $O$、$\Omega$ 还是 $\Theta$。是 $\Theta$ 就提醒自己：要证两条，缺一条就答 False。
2. 做商 $f(n)/g(n)$，分子分母同除最高阶项。A 1(2) 得 $1/\log n$。
3. 判断商的去向。$\to 0$ 说明 $f$ 比 $g$ 小一个量级，只能写 $f=O(g)$，不能写 $\Theta$；$\to\infty$ 说明反过来；$\to$ 常数才写 $\Theta$。
4. 如果商是低阶项之和（D 2(2) 的 $5n^2/4n^3=5/(4n)$），直接放缩：$4n^3+5n^2\ge 4n^3$，取 $c=4$。
5. 如果式子是「主项 + 低阶项」，把低阶项放大到和主项同阶：22SP 1(1) 用 $\log n\le n^2/2$，加出 $n^2$。
6. 如果是指数上的对数，先用恒等式化简：$\log_2(2^n)=n$，再套定义，$c_1=c_2=1$。
7. 每个结论后面补一句 $c$ 与 $n_0$，或者补一句「商趋于 0，故不成立」。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $1/\log n\to 0$ | 商趋于 0 只能推出 $O$，推不出 $\Theta$ | 看到 $\Theta$ 先算商，不要因为「长得像 $n^2$」就判 True |
| $c=4,\ n_0=1$ | 下界只要保留主项，低阶项丢掉 | $\Omega$ 不需要管 $5n^2$，它在 $n\ge 1$ 时只会让左边更大 |
| $c=2,\ n_0=2$ | 低阶项可以被主项吸收 | 不能因为「多了个 $\log n$」就判 False，加法里的 $\log$ 是低阶 |
| $\log_2(2^n)=n$ | 对数恒等式 $\log_b(b^x)=x$ | 不用归纳，也不用估界，化简完就是等号 |

> **验证**：A 1(2) 代 $n=1024$：$n^2/\log_2 n=1048576/10=104857.6$，只有 $n^2$ 的十分之一；代 $n=2^{20}$：比值 $1/20\to 0$。D 2(2) 代 $n=1$：$4+5=9\ge 4\times 1$。22SP 1(1) 代 $n=2$：$2+1=3\le 2\times 2=4$；代 $n=4$：$8+2=10\le 2\times 8=16$。均为手算可复现。

### 易错点

1. 把 $n^2/\log n$ 判成 $\Theta(n^2)$，理由「$\log n$ 是低阶项，可以忽略」。错在 $\log$ 在分母：去掉它函数会变大，所以 $n^2/\log n$ 比 $n^2$ 小，只能 $O$。
2. 把 22SP 1(1) 判成 False，理由「多了一个 $\log n$，不够紧」。$\Theta/O$ 里的低阶项本来就可以吸收，紧不紧不影响命题真假。
3. 22SP 1(2) 把 $\log_2(2^n)$ 当成 $n\cdot\log_2 n$。防法：先写 $\log_b(b^x)=x$，再动笔。
4. 证 $\Theta$ 只证了 $O$ 就收笔。防法：答题纸左边写 $O$、右边写 $\Omega$，两条都打勾再写结论。
5. 常数写反：把 $\Omega$ 的 $c$ 写成「$c\le 1$」。$\Omega$ 要求 $f\ge c\cdot g$，$c$ 是正常数，方向别搞反。

### 变体

- 把 $n^2/\log n$ 换成 $n/\log n$ → 同样只是 $O(n)$，不是 $\Theta(n)$，商是 $1/\log n$。
- 把 $\log n$ 放到分子：$n^2\log n=\Theta(n^2)$? → False，商是 $\log n\to\infty$，它是 $\Omega$ 不是 $O$。
- 把 22SP 1(1) 的 $\log n$ 换成 $\sqrt{n}$ → $\sqrt{n}\le n^2/2$ 仍成立，答案还是 True，只是 $n_0$ 变大。
- 把 $\Theta$ 换成 $o$ → $\log_2(2^n)=n$ 不是 $o(n)$，因为商恒为 $1$，不趋于 $0$。

> 若该变体出现，思路是：先定位 log 在分子还是分母，再决定这个函数比候选界「大一个 log」还是「小一个 log」，最后才动笔写 $c$。

## 题型 01.4 两个函数同界，不能互推

### 识别特征

- 题干是两个函数「共享同一个上界」，然后问能不能互相比较。
- 关键词 "must … hold?"、"can we conclude …?"，答案通常是 No + 反例。
- 5 分，只要一个反例加两句验证，不需要长篇证明。

### 原题

> **来源**：C 3（5 分）

If $T_1(n)=O(f(n))$ and $T_2(n)=O(f(n))$, must $T_1(n)=O(T_2(n))$ hold? Give a proof or counterexample.

> **同型**：F 2Q1(c)（5 分）If $T_1(n)=O(n^2)$ and $T_2(n)=O(n^3)$, can we conclude $T_1(n)=O(T_2(n))$? Prove it or give a counterexample.

### 官方答案

C 3：**No.**

Let $f(n)=n^2$, $T_1(n)=n^2$, and $T_2(n)=n$. Both are $O(n^2)$, but $T_1(n)/T_2(n)=n$ is unbounded. Thus $T_1$ is not $O(T_2)$. Sharing an upper bound does not compare the functions with each other.

F 2Q1(c)：**No.** Choose $T_1(n)=n^2$ and $T_2(n)=n$. The stated upper bounds hold ($T_1=O(n^2)$, $T_2=O(n^3)$), but $T_1(n)/T_2(n)=n\to\infty$, so $T_1(n)\ne O(T_2(n))$.

### 解题步骤

1. 先写结论：No。这类题先表态再构造，不要先写一堆再补结论。
2. 想反例的结构：让 $T_2$ 尽量小，小到 $T_1/T_2$ 发散，但 $T_2$ 仍满足题设的上界。
3. 取 $f(n)=n^2$，$T_1(n)=n^2$，$T_2(n)=n$。
4. 逐条验前提：$T_1=O(n^2)$ 取 $c=1$；$T_2=O(n^2)$ 取 $c=1$、$n_0=1$（$n\le n^2$）；F 2Q1(c) 里 $T_2=O(n^3)$ 更显然。
5. 验结论：$T_1/T_2=n\to\infty$，不存在常数 $c$ 使 $n^2\le c\cdot n$ 对所有 $n\ge n_0$ 成立。
6. 收尾一句：共享上界只说明两者都不超过 $f$，没有说明两者之间的关系。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 取 $T_2(n)=n$ | 反例要让 $T_2$ 尽量小，小到商发散 | 取 $T_2=n^2$ 会让 $T_1=O(T_2)$ 成立，反例当场失效 |
| 逐条验 $T_1=O(n^2)$、$T_2=O(n^2)$ | 反例必须先满足题设前提 | 只验结论不验前提，是这类题最常见的扣分点 |
| $T_1/T_2=n\to\infty$ | $O$ 失败的标准证据是商无界 | 不能只说「$n^2$ 比 $n$ 大」，要写成比值 |
| 最后一句点题 | 上界是「各自」的，不是「相互」的 | 直接说「显然不等」拿不到推理分 |

> **验证**：$n=10$ 时 $T_1/T_2=10$，$n=1000$ 时 $=1000$，商随 $n$ 线性增长，任何常数 $c$ 都会被超过。纯构造题，无需求值脚本。

### 易错点

1. 反例取 $T_1=n^2$、$T_2=n^2$，然后说「相等所以成立」。这验证的是特例，不是普遍结论。
2. F 2Q1(c) 取 $T_1=n^3$。它不满足 $T_1=O(n^2)$ 的前提，反例无效。
3. 只写「No」不写反例。5 分题里结论 1 分、反例 3 分、验证 1 分。
4. 把 $O$ 的不等式方向写反，用 $T_2\le c\cdot T_1$ 去证，越证越乱。防法：每次写 $O$ 都从「小的 $\le$ 常数 $\times$ 大的」开始。

### 变体

- 加条件 $T_2(n)=\Omega(T_1(n))$ → 结论变成成立，因为 $T_1\le c\cdot T_2$ 就是 $O$ 的定义。
- 问「$T_1=O(f)$ 且 $T_2=\Omega(f)$，能否比较」→ 也不能，一个在上一个在下，方向相反。
- 问「$T_1=\Theta(f)$ 且 $T_2=\Theta(f)$，能否推出 $T_1=\Theta(T_2)$」→ 能，两边常数相乘即可。
- 把函数换成具体式子（$n^2$ 与 $n^3$）→ 反例仍是 $T_2$ 取小一阶，只是前提要按题面的界验。

> 若该变体出现，思路是：先看两个前提给的是上界还是下界，只有「一个上界 + 一个下界且方向相对」时才可能推出关系，否则一律构造小一阶的反例。

## 题型 01.5 从代码到阶：循环嵌套与函数定界（选择题）

### 识别特征

- 选择题，题干固定一句 "What is the time complexity of this code?"，下面 4–6 行伪代码。
- 内层循环的增量不是 `++`，而是 `j = j * 2`、`j = floor(j / 2)`、`j = 1 to 1000` 这类。
- 三个 3 分小题连续出现，全是「数循环执行次数」的同一件事，只是增量不同。

### 原题

> **来源**：D 1(1)（3 分）、E 1(1)（3 分）、F 1(7)（2 分）、G 1(3)（3 分）、G 1(5)（3 分）

**D 1(1)** What is the time complexity of this code?

```
for i = 0; i < m; i++:
    for j = 0; j < n; j++:
        A[i][j] = i + j
```
A. $O(m2)$　B. $O(n2)$　C. $O(mn)$　D. $O(m+n)$

**E 1(1)** What is the time complexity of this code?

```
for i = 0; i < m; i++:
    for j = 1; j < n; j = j * 2:
        A[i][j] = i + j
```
A. $O(m2)$　B. $O(m\log n)$　C. $O(mn)$　D. $O(m+n)$

**F 1(7)** What is the time complexity of this code?

```
func(n):
    sum = 0
    for i = 0; i < n; i++:
        for j = n; j > 0; j = floor(j / 2):
            for k = n; k > 0; k = floor(k / 2):
                sum = sum + 1
    return sum
```
A. $O(n3)$　B. $O(n2\log n)$　C. $O(n\log(n2))$　D. $O(n(\log n)2)$

**G 1(3)** What is the complexity of this code?

```
count = 0
for i = 1 to n:
    for j = 1 to 1000:
        count = count + 1
```
A. $O(\log n)$　B. $O(n)$　C. $O(n\log n)$　D. $O(n2)$

**G 1(5)** For $f(n)=5n3+2n2+10n$, which is true?

A. $f(n)=\Theta(n2)$　B. $f(n)=O(n4)$　C. $f(n)=\Omega(n4)$　D. $f(n)=O(n2)$

> 注：PDF 文本层把上标压平成 n2、n3、(log n)2，此处按选项原意保留，不改成上标（原文就是这么印的）。

### 官方答案

| 题 | 答案 | 官方给的一行理由 |
|---|---|---|
| D 1(1) | **C** | The outer loop runs $m$ times, the inner $n$ times; the body executes $mn$ times. |
| E 1(1) | **B** | The outer loop contributes $m$, the inner doubling loop $\lfloor\log_2 n\rfloor+1$. |
| F 1(7) | **D** | $\Theta(n\cdot\log n\cdot\log n)=\Theta(n(\log n)^2)$. |
| G 1(3) | **B** | The loop body runs exactly $1000n$ times, giving $\Theta(n)$. |
| G 1(5) | **B** | The polynomial is $\Theta(n3)$, so $O(n4)$ is a valid upper bound. |

### 解题步骤

1. 找出所有循环，逐个写出各自的迭代次数，别急着相乘。D 1(1) 外层 $m$、内层 $n$。
2. 判断增量的类型：`++` 是线性，`*2` 与 `/2` 是对数，常数上界是常数。G 1(3) 内层是 `1 to 1000`，固定 1000 次。
3. 相乘。D 1(1)：$m\cdot n$；E 1(1)：$m\cdot\lfloor\log_2 n\rfloor$；F 1(7)：$n\cdot\lfloor\log_2 n\rfloor\cdot\lfloor\log_2 n\rfloor$。
4. 把低阶项和常数丢掉。G 1(3)：$1000n\to\Theta(n)$；E 1(1)：$+1$ 丢掉。
5. 选择题里若有多个「有效上界」，选最紧的那个，并确认题干问的是 "is" 还是 "complexity of"。F 1(7) 的 A 也是上界，但 D 才紧。
6. 若是「哪个为真」型（G 1(5)），逐个代入定义验：A 说 $\Theta(n^2)$ 错，因为商是 $5n\to\infty$；C 说 $\Omega(n^4)$ 错，因为 $n^3/n^4=1/n\to 0$；D 说 $O(n^2)$ 错；只剩 B。
7. 用一个小 $n$ 手算一遍做保险。$n=8$ 时 F 1(7) 应跑 $8\times 4\times 4=128$ 次。

### 答案复盘

| 题 | 计数结果 | 化简依据 |
|---|---|---|
| D 1(1) | 外层 $m$ $\times$ 内层 $n=mn$ | 两层独立，直接乘；答案里没有 $m+n$ 那种「加法」选项的余地 |
| E 1(1) | $m\times(\lfloor\log_2 n\rfloor+1)$ | $j$ 从 $1$ 倍增到 $n$，取值 $1,2,4,\ldots,2^{\lfloor\log_2 n\rfloor}$ |
| F 1(7) | $n\times(\log n+1)\times(\log n+1)$ | 两个独立的对数循环，各自约 $\log n$，相乘得 $\log^2 n$ |
| G 1(3) | $n\times 1000=1000n$ | 常数因子一律丢，$1000$ 也是常数 |
| G 1(5) | $f=\Theta(n^3)$ | $n^3$ 主导；只有「比 $n^3$ 松的上界」能成立，即 $O(n^4)$ |

> **验证**：D 1(1) 取 $m=3$、$n=4$，手数 $12$ 次 $=mn$。E 1(1) 取 $m=3$、$n=8$，内层 $j=1,2,4$ 共 $3$ 次，总 $9$ 次，而 $\log_2 8=3$。F 1(7) 取 $n=8$，每个对数循环跑 $j=8,4,2,1$ 共 $4$ 次，$8\times 4\times 4=128$，与 $n(\log_2 n+1)^2=8\times 16=128$ 一致。G 1(3) 取 $n=5$，$5\times 1000=5000$。G 1(5) 取 $n=10$：$5\times 1000+2\times 100+100=5300$，介于 $10^3$ 与 $10^4$ 之间，符合 $\Theta(n^3)$。

### 易错点

1. E 1(1) 选 C（$O(mn)$）。内层是倍增，不是逐个加一，$mn$ 是上界但不是紧界，且题干给的标准答案是紧的那一个。
2. F 1(7) 选 C（$O(n\log(n^2))$）。$n\log(n^2)=2n\log n$，比 $n\log^2 n$ 小一阶，构不成上界。防法：把 $\log(n^2)$ 先化简成 $2\log n$。
3. F 1(7) 选 A（$O(n^3)$）。它是上界且成立，但题目问的是复杂度，标准答案取紧界。防法：选项里有「紧界」的优先。
4. G 1(3) 选 D（$O(n^2)$）。$1000$ 是常数不是 $n$，双层循环不等于 $n^2$。防法：内层上界与 $n$ 无关就按常数算。
5. G 1(5) 选 A。$5n^3$ 主导，$\Theta(n^2)$ 是低估，商 $5n$ 无界。防法：多项式的 $\Theta$ 只看最高次项。

### 变体

- 内层改成 `j = j * 3` → 迭代次数是 $\log_3 n=\log n/\log 3$，仍是 $\Theta(\log n)$，不影响答案。
- 外层也改成倍增（$i$ 从 $1$ 到 $n$，$i$ 乘 $2$）→ 变成 $\Theta(\log^2 n)$，此时选项里的 $n$ 都要换成 $\log n$。
- 内层上界写成 $m$（如 G 1(3) 的 $1000$ 换成 $m$）→ 变成 $\Theta(mn)$，回到 D 1(1) 的形态。
- 问「哪个描述错误」而不是「哪个为真」→ 逐个验，把唯一错误的挑出来，其余三个必须都对。

> 若该变体出现，思路是：先数清每个循环的迭代次数（线性 / 对数 / 常数），再相乘，最后只保留增长最快的一项；选择题里再拿选项逐个比对。

## 题型 01.6 递归函数打印什么：画调用树

### 识别特征

- 题干 "What is printed by fun(3)?"，函数体 4–6 行，只有一个递归调用或两个相同递归调用。
- 选项是数字串，长度 5–7 位，其中必有一个 "Runtime error"。
- 这类题不考渐进，考的是「print 语句在递归调用之前还是之后」。

### 原题

> **来源**：C 1(8)（2 分）、F 1(8)（2 分）

**C 1(8)** What is printed by fun(3)?

```
fun(n):
    if n == 0:
        print("-")
    else:
        print(n)
        fun(n - 1)
        print(n)
```
A. 321-　B. 321-123　C. -123　D. Runtime error

**F 1(8)** What is printed by func(3)?

```
func(n):
    if n > 0:
        func(n - 1)
        print(n)
        func(n - 1)
```
A. 12321　B. 3231323　C. 1213121　D. Runtime error

> 注：原 PDF 文本层把缩进压平了（C 卷的 `if n == 0: print("-")` 被挤成一行），此处按缩进语义还原，语句顺序与原文一致。

### 官方答案

C 1(8)：**B. 321-123.**

Each call prints $n$ on the way down and again on the way up, with fun(0) printing "-" in between: 3, 2, 1, "-", 1, 2, 3.

F 1(8)：**C. 1213121.**

The call is pre-order, in-order, pre-order around the root: $F(n)=F(n-1),n,F(n-1)$, so $F(0)$ is empty, $F(1)=1$, $F(2)=121$, $F(3)=1213121$.

### 解题步骤

1. 找基例。C 的基例是 $n=0$，打印 "-"，然后返回；F 的基例是 $n=0$，什么都不打印（$n\gt 0$ 为假直接返回）。
2. 在函数体上标出 print 的位置：调用前 = 下行段，调用后 = 上行段，两次调用之间 = 中段。
3. C 1(8)：fun(3) 先打印 3 → 调 fun(2) → 先打印 2 → 调 fun(1) → 先打印 1 → 调 fun(0) → 打印 "-" → 返回后打印 1 → 返回后打印 2 → 返回后打印 3。
4. 把第 3 步按调用顺序连成串：3 2 1 - 1 2 3，对应 "321-123"。
5. F 1(8)：先写出递推 $F(n)=F(n-1)+[n]+F(n-1)$，其中 $+$ 表示拼接。
6. 展开：$F(1)=$ "1"，$F(2)=$ "1"+"2"+"1" $=$ "121"，$F(3)=$ "121"+"3"+"121" $=$ "1213121"。
7. 长度校验：$F(n)$ 的长度是 $2^n-1$，$n=3$ 时应为 $7$ 位，选项里只有 C 是 $7$ 位且以 1 开头结尾。

### 答案复盘

| 题 | 打印序列 | 结构解释 |
|---|---|---|
| C 1(8) | 3 2 1 - 1 2 3 | 下行段降序、上行段升序，基例打横杠在中间 |
| C 1(8) 长度 | 7 个字符 | 每个 $n$ 打两次（$2\times 3$），加基例一次 |
| F 1(8) | 1 2 1 3 1 2 1 | 每个 $n$ 正好出现在「左子树的串 $+$ $n$ $+$ 右子树的串」的中间 |
| F 1(8) 长度 | $2^3-1=7$ | 调用总数 $2^{n+1}-1$，打印次数 $2^n-1$ |

> **验证**：C 1(8) 取 $n=1$：fun(1) 打 1、fun(0) 打 "-"、再打 1 → "1-1"，与公式「降序-升序」一致。F 1(8) 取 $n=1$ 得 "1"（$1$ 位 $=2^1-1$），$n=2$ 得 "121"（$3$ 位），$n=3$ 得 $7$ 位，$2^n-1$ 逐个对上。

### 易错点

1. C 1(8) 选 A（321-）。只跟了下行段，忘了递归返回时第二个 print(n) 还会执行。
2. F 1(8) 选 B（3231323）。把根当成最外层先打，实际 print(n) 在两次递归之间，第一位的 1 来自最深处。
3. 忽略基例条件选 D。C 的 fun(0) 会终止（走 if 分支），F 的 func(0) 直接返回，都不会无限递归。
4. 数错长度。$F(3)$ 是 $7$ 位不是 $5$ 位；先算 $2^n-1$ 再排除选项，比逐位比对快。
5. 把两个函数的打印时机记混。防法：在代码上画箭头——print 在调用「上面」就是下行，在「下面」就是上行。

### 变体

- 三个 print 分放在调用前、两次调用之间、调用后 → 分别对应先序、中序、后序的打印序列，长度仍是 $2^n-1$。
- 把参数改成 $n-2$ → 基例要改成 $n\le 0$，序列只保留同奇偶的 $n$。
- 要求返回一个值（如返回打印字符个数）→ 变成 $T(n)=2T(n-1)+1$，解出 $2^n-1$，与 01.7 的展开法同一套路。
- 两个递归调用的参数不同（如 $\operatorname{func}(n-1)$ 与 $\operatorname{func}(n-2)$）→ 长度满足斐波那契型递推，先算长度再对选项。

> 若该变体出现，思路是：先把函数体写成「串拼接」的递推式，代入 $n=1,2,3$ 手算三行，长度和首位就能把选项筛到只剩一个。

## 题型 01.7 给算法求递归式：triplesort

### 识别特征

- 题干给一段完整算法（不是一行递推式），要求 "Estimate its time complexity … and show your calculation"。
- 函数体里有 **三次** 对自身的调用，每次的规模是 $2n/3$ 而不是 $n/2$。
- 附一句 "passed by reference"、"$2n/3$ is rounded up"，这是在提示「传引用不算拷贝」「上取整不影响阶」。

### 原题

> **来源**：H 9（10 分）

The following algorithm sorts an array seq of $n$ numbers. Estimate its time complexity as a function of $n$ and show your calculation. The sequence is passed by reference, and $2n/3$ is rounded up to an integer.

```
triplesort(seq):
    n = length(seq)
    if n <= 1: return
    if n == 2:
        replace seq by [min(seq), max(seq)]
        return
    triplesort(first ceil(2*n/3) positions of seq)
    triplesort(last ceil(2*n/3) positions of seq)
    triplesort(first ceil(2*n/3) positions of seq)
```

### 官方答案

$T(n)=3T(\lceil 2n/3\rceil)+\Theta(1)$, hence

$T(n)=\Theta(n^{\log_{3/2} 3})\approx\Theta(n^{2.7095})$.

This is the leaf level: the recursion tree has $3^k$ nodes of size $(2/3)^k\cdot n$ at depth $k$, the leaves appear at depth $\log_{3/2} n$, and their count $3^{\log_{3/2} n}=n^{\log_{3/2} 3}$ dominates the total cost. Auxiliary space is $\Theta(\log n)$ for the recursion stack; the array itself is passed by reference, so no extra array is allocated.

### 解题步骤

1. 数递归调用的个数。三个 `triplesort(...)`，所以 $a=3$。
2. 定每次的规模。`ceil(2*n/3)`，取整不改变阶，所以 $b=3/2$（即规模乘 $2/3$）。
3. 定每层的非递归工作量。取 length、$n\le 1$ 与 $n=2$ 两个判断、第三次调用前的比较，全是常数：$f(n)=\Theta(1)$。
4. 写出递推式 $T(n)=3T(\lceil 2n/3\rceil)+\Theta(1)$，取整用 $T(n)\le 3T(2n/3+1)+c$ 兜住。
5. 用主定理：$\log a/\log b$ 指数是 $\log_{3/2}3=\ln 3/\ln 1.5=1.0986/0.4055=2.7095$。$f(n)=\Theta(1)=O(n^{2.7095-\varepsilon})$，落在第一种情况，得 $\Theta(n^{2.7095})$。
6. 用递归树核对。第 $k$ 层有 $3^k$ 个节点、每个规模 $(2/3)^k n$；规模降到 $1$ 时 $k=\log_{3/2} n\approx 1.71\cdot\log_2 n$；叶子数 $3^{\log_{3/2} n}=n^{2.7095}$，比每层内部代价大，故总代价由叶子决定。
7. 用代入检验指数：设 $T(n)=n^c$，代入得 $n^c=3(2n/3)^c+c$，两边同除 $n^c$ 得 $1=3(2/3)^c$，即 $(3/2)^c=3$，解出 $c=\log_{3/2}3$。与第 5 步一致。

### 答案复盘

| 答案里的这一项 | 怎么来的 | 为什么不能照搬折半递推 |
|---|---|---|
| $a=3$ | 三次递归调用 | 不是 2，所以不是 $n\log n$ 那一族 |
| $b=3/2$ | 每次处理 $2n/3$ 个元素 | $b$ 小于 2，$a$ 又等于 3，指数会超过 2 |
| 指数 $2.7095$ | $\ln 3/\ln 1.5=1.0986/0.4055$ | 不是 $\log_2 3=1.585$，底是 $3/2$ 不是 2 |
| 叶子数主导 | 叶子 $3^L$、每层内部 $3^k$，几何级数比值 $1/3$ | MergeSort 是每层同代价，这里每层代价差一个常数倍 |
| 空间 $\Theta(\log n)$ | 栈深度 $\log_{3/2} n$ | 传引用，没有 $O(n)$ 的合并数组 |

> **验证**：$n=81$ 时 $\log_{1.5}81=\ln 81/\ln 1.5=4.394/0.4055\approx 10.84$，叶子数 $3^{10.84}\approx 1.5\times 10^5$；而 $81^{2.7095}=e^{2.7095\times 4.394}\approx 1.5\times 10^5$，两路算法一致。再看层间比：每层节点数 $\times 3$、规模 $\times 2/3$，故第 $k$ 层代价 $3^k$，相邻层之比 $3\gt 1$，总和由最后一项决定，与「叶子主导」相符。

### 易错点

1. 写成 $T(n)=3T(n/3)+\Theta(1)\to\Theta(n)$，错在把「$2n/3$ 个元素」当成 $n/3$。防法：把调用里写的 2*n/3 原样搬到递推式。
2. 套主定理时把 $b$ 当成 3，得 $\log_3 3=1$，答 $\Theta(n)$。$b$ 是「规模除以几」，这里除以 $3/2$。
3. 看到三次调用就写 $\Theta(n\log n)$。$n\log n$ 需要 $a=2$、$b=2$ 这一族，$a=3$、$b=3/2$ 时 $a\gt b^{2.7}$，指数超过 2。
4. 答 $\Theta(n^2)$ 或 $\Theta(n^3)$。上界可以这样松着写，但题目问 "as a function of $n$"，标准答案给的是紧界 $n^{2.7095}$。
5. 忘记空间。10 分题里通常有 1–2 分给空间，传引用不等于不需要栈。

### 变体

- 调用次数改成 2，规模仍是 $2n/3$ → $T=2T(2n/3)+\Theta(1)=\Theta(n^{\log_{1.5}2})=\Theta(n^{1.7095})$。
- 非递归部分改成扫描整段 ($\Theta(n)$) → $f(n)=\Theta(n)$ 比 $n^{2.7095}$ 小，主定理仍是第一种情况，答案不变。
- 规模改成 $n/2$ 且调用三次 → $T=3T(n/2)+\Theta(1)=\Theta(n^{\log_2 3})=\Theta(n^{1.585})$。
- 要求「证明该算法确实能排序」→ 这不再是本题，转到排序正确性；本章只答复杂度。

> 若该变体出现，思路是：先写 $a$（调用次数）、$b$（规模缩小倍数）、$f(n)$（每层非递归代价）三个数，再比 $n^{\log_b a}$ 与 $f(n)$ 的阶，最后决定用主定理第几种情况。

## 题型 01.8 递归穷举路径：$m\times n$ 矩阵

### 识别特征

- 题干是「打印所有……」，不是「求个数」「求最长」，输出本身就有指数级规模。
- 有 "with the constraints that from each cell you can either move only to right or down"，方向单一，天然无环。
- 末尾必有一句 "make the algorithm's time complexity as low as possible"，考的是「能不能看出下界就是输出规模」。

### 原题

> **来源**：22SU 10（10 分）

10. Design an algorithm to print all the possible paths from top left to bottom right of a $m\times n$ matrix with the constraints that from each cell you can either move only to right or down. Write down either Java code, or pseudo code, or clear description with steps. Make the algorithm's time complexity as low as possible. Hint: this can be done using recursion.

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

A path visits $m+n-1$ cells: exactly $m-1$ down-moves and $n-1$ right-moves, so the number of paths is

$P=C(m+n-2,m-1)=C(m+n-2,n-1)$.

Recursive enumeration (DFS with a path buffer):

```
printPaths(A, m, n, i, j, path):
    path.append(A[i][j])
    if i == m - 1 and j == n - 1:
        print(path)
    else:
        if i + 1 < m: printPaths(A, m, n, i + 1, j, path)
        if j + 1 < n: printPaths(A, m, n, i, j + 1, path)
    path.pop()

// call: printPaths(A, m, n, 0, 0, empty list)
```

Correctness: every call sits at one cell, and the two recursive branches are exactly the two legal moves, so the buffer at a leaf is a legal path; conversely every legal path is followed by exactly one branch sequence. Appending and popping the current cell keeps the buffer equal to the current prefix.

Complexity: one call is made per path-prefix, i.e. per (cell, prefix) pair, and there are

$\sum_{i=0}^{m-1}\sum_{j=0}^{n-1}C(i+j,i)=C(m+n,m)-1=\Theta(P\cdot(m+n))$

calls when $m,n$ grow together. Printing a path costs $\Theta(m+n)$. Hence

Time $=\Theta((m+n)\cdot P)$, Extra space $=\Theta(m+n)$ for the path buffer and the recursion depth.

This is optimal up to a constant factor: the output alone has $P$ paths of $m+n-1$ values, so every correct algorithm needs $\Omega((m+n)\cdot P)$ time.

### 解题步骤

1. 先数路径条数。从 $(0,0)$ 到 $(m-1,n-1)$ 要走 $(m-1)+(n-1)$ 步，其中选 $m-1$ 步向下，其余向右 → $P=C(m+n-2,m-1)$。
2. 写下递归函数签名：位置 $(i,j)$ $+$ 一条正在构造的路径 path。path 用同一个列表加 append/pop，避免每层复制。
3. 写基例：走到右下角就打印 path。别在越界时才返回，越界靠 `if i+1 < m` 这一层判断提前挡掉。
4. 写两个分支：先下后右（或反之），各自判断边界。
5. 数调用次数。每个「已走过的前缀」对应一次调用，规模是 $C(m+n,m)-1$，比 $P$ 大一个 $(m+n)/m$ 的因子。
6. 算打印代价：一条路径 $m+n-1$ 个数，$P$ 条就是 $P(m+n-1)$。
7. 交代下界：输出本身就有这么多字符，任何算法都躲不掉，所以 $\Theta((m+n)P)$ 已经最优，不必再找更快的方法。

### 答案复盘

| 答案里的这一项 | 依据 | 为什么不能写成别的 |
|---|---|---|
| $P=C(m+n-2,m-1)$ | 在 $m+n-2$ 步中选 $m-1$ 步向下 | 不是 $2^{m+n}$，因为每步不能自由二选一，走到边界只剩一个方向 |
| 调用数 $C(m+n,m)-1$ | 每个前缀一次调用，二项式求和恒等式 | 不等于 $P$，调用树里同一格子会被不同前缀多次访问 |
| $\Theta((m+n)\cdot P)$ | 打印一条路径 $\Theta(m+n)$，共 $P$ 条 | 不能只写 $O(P)$，漏了每条路径的长度因子 |
| 空间 $\Theta(m+n)$ | path 长度 $m+n-1$，栈深 $m+n-1$ | 不需要 $O(mn)$ 的 visited 表，方向单调保证无环 |

> **验证**：$m=n=2$ 时 $P=C(2,1)=2$，两条路径 [A00,A10,A11] 与 [A00,A01,A11]，每条 $3$ 个数，输出 $6$ 个数；调用数 $C(4,2)-1=5$，手数格子 $(0,0)(0,1)(1,0)$ 各 $1$ 次、$(1,1)$ $2$ 次，共 $5$ 次，对上。$m=n=3$ 时 $P=C(4,2)=6$，调用数 $C(6,3)-1=19$，输出 $6\times 5=30$ 个数。

### 易错点

1. 只写「递归走右和下」，不写 path 的回退（pop）。这样打印出来的前缀会串味，属于正确性错误。
2. 每层复制一份 path 传下去。空间从 $\Theta(m+n)$ 变成 $\Theta(P(m+n))$，时间也多一个因子。
3. 把复杂度写成 $O(2^{m+n})$。这是「每步二选一」的松上界，虽然也对，但题目要求尽量低，标准答案给的是 $C(m+n-2,m-1)$ 这一档。
4. 只答时间不答空间。10 分题里空间通常占 1–2 分。
5. 想用 DP 求「所有路径」。DP 只能数个数（$O(mn)$），打印必须逐个输出，输出规模就决定了时间下限。

### 变体

- 加障碍格（某些格子不可走）→ 递归里多一个 `if A[i][j] is blocked: return`，路径数变小，界仍是 $\Theta((m+n)\cdot P')$。
- 允许四个方向移动 → 必须加 visited 标记，空间变 $\Theta(mn)$，且路径可能成环，题意会改成「简单路径」。
- 只求路径条数不求打印 → 变成 $O(mn)$ 的 DP，与本题不是一个题，属于动态规划章。
- 要求按字典序输出 → 固定「先下后右」的递归顺序即可，复杂度不变。

> 若该变体出现，思路是：先问「输出有多大」，输出规模就是时间下界；再确认递归的每个分支都对应一条合法走法，最后把「调用数」和「打印代价」分开算。

## 题型 01.9 把 $O(\log n)$ 当设计约束：二分

### 识别特征

- 题干先定义一个新数组形状（"strictly bitonic … first increases and then decreases"），再要 $O(\log n)$。
- 两小问套着出：先假设「峰已知」问怎么查，再问「峰怎么找」。第二问的答案就是第一问缺的那块。
- 要求 "Give pseudocode"，4 分 + 6 分，分值差说明第二问要写不变量。

### 原题

> **来源**：G 4(1)（4 分）、G 4(2)（6 分）

Question 4 [10 marks]

A strictly bitonic array first increases and then decreases, with one peak; for example $[1,3,8,12,4,2]$ has peak $12$.

(1) [4] If the peak index is known, determine whether arbitrary value $x$ appears in $A$ in $O(\log n)$ time. Give pseudocode.
(2) [6] Find the peak in $O(\log n)$ time. Give pseudocode.

### 官方答案

(1) Search both monotone portions. Let $p$ be the known peak index.

```
searchBitonic(A, p, x):
    n = length(A)
    if n == 0: return false
    return binarySearch(A, 0, p, x, true) or
           binarySearch(A, p + 1, n - 1, x, false)

binarySearch(A, lo, hi, x, ascending):
    while lo <= hi:
        mid = lo + floor((hi - lo) / 2)
        if A[mid] == x: return true
        if (ascending and A[mid] < x) or
           (not ascending and A[mid] > x):
            lo = mid + 1
        else:
            hi = mid - 1
    return false
```

Each search uses the appropriate ordering and halves its interval at each step. Every array position belongs to one searched portion, so no possible occurrence is omitted. At most two searches give $O(\log n)$ time and $O(1)$ auxiliary space.

(2) Compare the middle value with its right neighbor.

```
findPeak(A):
    if length(A) == 0: error "empty array"
    lo = 0
    hi = length(A) - 1
    while lo < hi:
        mid = lo + floor((hi - lo) / 2)
        if A[mid] < A[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo
```

Invariant: the peak lies in $[\mathit{lo},\mathit{hi}]$. A rising pair places the peak strictly right of $\mathit{mid}$; a falling pair places it at $\mathit{mid}$ or to the left. Both updates preserve the peak and halve the interval. When the interval contains one index, that is the peak. Since $\mathit{lo}\lt\mathit{hi}$, $\mathit{mid}+1$ is always valid. Time is $O(\log n)$ and space is $O(1)$. Strict monotonicity on each side is assumed; unrestricted plateaus require additional care.

> **勘误**：这套卷的官方答案里自带一条 Editorial note——所给解答在 $x\ge A[0]$ 时只搜增侧，会漏掉只出现在减侧的值（如 $[1,3,8,12,4,2]$ 里查 $4$ 会失败）；上文的「两段都搜」是修正后的版本。考场上一律两段都搜。

### 解题步骤

1. 先确认形状带来的性质：峰左侧 $A[0..p]$ 严格递增，右侧 $A[p+1..n-1]$ 严格递减，两段各自单调。
2. (1) 把「查 $x$」拆成两次普通二分：左段按升序比较，右段把比较方向反过来。
3. 把方向写成参数 ascending，避免复制两份二分代码：升序时 $A[\mathit{mid}]\lt x$ 往右走，降序时 $A[\mathit{mid}]\gt x$ 往右走。
4. (2) 取 $\mathit{lo}$、$\mathit{hi}$，看 $\mathit{mid}$ 与 $\mathit{mid}+1$ 的大小：$A[\mathit{mid}]\lt A[\mathit{mid}+1]$ 说明还在上坡，峰在右边，$\mathit{lo}=\mathit{mid}+1$；否则峰在 $\mathit{mid}$ 或左边，$\mathit{hi}=\mathit{mid}$。
5. 循环条件是 $\mathit{lo}\lt\mathit{hi}$ 而不是 $\mathit{lo}\le\mathit{hi}$，这样 $\mathit{mid}+1$ 永远合法，结束时 $\mathit{lo}=\mathit{hi}$ 就是峰。
6. 说明不变量与减半：每轮区间长度至少减半，$O(\log n)$ 轮，每轮 $O(1)$，空间 $O(1)$。

### 答案复盘

| 答案里的这一项 | 依据 | 为什么不用别的写法 |
|---|---|---|
| 两段都二分 | 峰把数组切成两条单调链 | 只搜一段会在 $x$ 落在另一段时漏解（官方勘误点名的错法） |
| ascending 参数 | 降序二分的比较符号整体反过来 | 复制两份代码容易只改一处，漏掉 $\mathit{lo}/\mathit{hi}$ 的更新 |
| $A[\mathit{mid}]\lt A[\mathit{mid}+1]\Rightarrow\mathit{lo}=\mathit{mid}+1$ | 上坡说明峰严格在 $\mathit{mid}$ 右侧 | 不能写 $\mathit{lo}=\mathit{mid}$，否则区间可能不缩小、死循环 |
| 否则 $\mathit{hi}=\mathit{mid}$ | 下坡说明峰在 $\mathit{mid}$ 本身或左边 | 不能写 $\mathit{hi}=\mathit{mid}-1$，会把峰本身排除掉 |
| 循环条件 $\mathit{lo}\lt\mathit{hi}$ | 结束时剩一个元素即峰 | $\mathit{lo}\le\mathit{hi}$ 时 $\mathit{mid}+1$ 可能越界 |

> **验证**：$A=[1,3,8,12,4,2]$，$p=3$。(1) 查 $4$：左段 $[0..3]$ 二分 $\mathit{lo}=0,\mathit{hi}=3$ → $\mathit{mid}=1$（$3\lt 4$，$\mathit{lo}=2$）→ $\mathit{mid}=2$（$8\gt 4$，$\mathit{hi}=1$）→ 空，返回 false；右段 $[4..5]$ 降序，$\mathit{mid}=4$ 时 $A[4]=4$ 直接命中 true。查 $5$：右段 $\mathit{mid}=4$（$4\lt 5$，降序往左，$\mathit{hi}=3$）→ 空，false。(2) findPeak：$\mathit{lo}=0,\mathit{hi}=5$ → $\mathit{mid}=2$，$8\lt 12$ 故 $\mathit{lo}=3$ → $\mathit{mid}=4$，$4\lt 2$ 不成立故 $\mathit{hi}=4$ → $\mathit{mid}=3$，$12\lt 4$ 不成立故 $\mathit{hi}=3$ → $\mathit{lo}=\mathit{hi}=3$，返回峰下标 $3$（值 $12$），三轮收敛。

### 易错点

1. 只对递增段做二分。$x$ 只出现在递减段时（如查 $4$）就漏了，这正是官方勘误指出的错法。
2. 降序二分时只把 `A[mid] == x` 保留，比较方向忘了翻。防法：把升序代码写完后逐行问「这一行的不等号要不要反过来」。
3. findPeak 写成 `hi = mid - 1`。峰可能就在 $\mathit{mid}$ 上，减一会把它排除，答案错位。
4. findPeak 写成 `while lo <= hi` 再取 $\mathit{mid}+1$。当 $\mathit{mid}=\mathit{hi}=n-1$ 时越界。
5. 把复杂度写成 $O(\log^2 n)$。两段是相加不是嵌套，$2\log n=O(\log n)$。

### 变体

- 数组允许相等元素（非严格 bitonic）→ `A[mid] < A[mid+1]` 改为 `A[mid] <= A[mid+1]`，取最右峰，需重新论证不变量。
- 先查峰再查 $x$，不给 $p$ → 两步各 $O(\log n)$，总 $O(\log n)$，写法与本题 (1)+(2) 直接拼接。
- 问「$x$ 出现几次」→ 二分只能定位一个，计数要在命中后向两侧线性扩展，最坏退化成 $O(n)$。
- 换成「旋转有序数组找最小值」→ 比较对象从 $\mathit{mid}+1$ 换成 $\mathit{hi}$，属于二分查找的另一个套路。

> 若该变体出现，思路是：先画出数组的单调形状，确定「哪一半一定包含答案」，把这一步写成 if，再用区间减半的循环把它做到 $O(\log n)$。
