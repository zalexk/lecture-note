---
title: 02 数组与内存布局（Arrays and Memory Layout）
---

# 02 数组与内存布局

> **真题分布**：B1(1)（3 分，p11）、B1(2)（3 分，p11）、B1(3)（3 分，p11）、B1(4)（3 分，p11）、B2(a)（5 分，p12）、B2(e)（5 分，p12）、B3（5 分，p13）、B4（5 分，p13）、B7（5 分，p14）、C1(1)（2 分，p16）、C2(a)（5 分，p17）、C4（5 分，p18）、C6（10 分，p18）、D3(2)（5 分，p21）、F1(6)（2 分，p26）、F2Q1(a)（5 分，p28）、G1(1)（3 分，p30）、G2(3)（6 分，p31）、G5（15 分，p32）— 共 19 题 95 分
> **考频**：★★★★☆（11 套卷里 5 套直接考数组本身，另有 A、H、E 三套在「双栈共享数组」「用数组实现栈」里把数组当存储底座；合计 8 套触及本章）

卷别代号：23JA = 2023 年 1 月期末，22SU = 2022 夏季，22SP = 2022 年 5 月样卷，A–G = 合集卷里的 8 套（B、G 是期中卷）。完整对照见 `00-总纲.md`。

> **一句话**：数组这一章的题只有三副面孔——报地址、数下标、比存储；代码题再叠一层「谁先被覆盖」。

## 这个课题在考什么

卷面上它从来不以「请介绍数组」的形式出现。它披着四种外衣：给 `a[m][n]` 和基址要一个地址；给一段双循环要你算出打印什么；给一个值域要你定数组该开多大；给「数组 vs 链表」要五句话。四种外衣底下是同一件事——**把逻辑下标翻译成线性偏移，再算清搬移的代价**。

选择题只值 2–3 分，但错一道就是白丢；真正拉开差距的是 5 分的地址题和 10–15 分的代码题。地址题的失分点几乎全在「行列谁先走」（写成 $i\cdot m+j$ 而不是 $i\cdot n+j$）；代码题的失分点几乎全在「循环方向」（左移该正着跑，右移该倒着跑）。

为什么值得单独成章：数组是整门课唯一能把「地址算术」摆上卷面的结构。后面的哈希直接寻址表（第 11 章）就是「拿值当下标」的推广；排序里的原地划分（第 05 章）就是本章读写双指针的复用；共享数组双栈（第 04 章）考的是同一块连续内存怎么切。这一章没打通，后面几章都会含糊。

分值分布很稳：概念与地址 2–3 分一道，简答 5–6 分一道，代码与估算 10–15 分一道。B、C、G 三套卷把它们集中放在第 1、2 题，属于「开局送分、送不好就崩心态」的位置。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| "What is the address of a[i][j]?" | 写出 $\mathrm{BA}+(i\cdot n+j)\cdot b$，并能在列主序、三维下改顺序 | 2–3 |
| "What does the following code print?"（双循环互换 A[i][j]/A[j][i]） | 逐轮跟踪下标对，判断每对是否被换回来 | 5 |
| "use a for-loop to shift data[51]..data[99] down" | 定方向、定边界、数赋值次数 | 5 |
| "best storage for those frequencies" | 由值域定槽数，由值定下标 | 3 |
| "Describe advantages of an array over a linked list" | 五维对比，每维一句且带复杂度 | 5–6 |
| "Estimate the memory, in bytes" | 引用与元素分层，逐层乘宽度求和 | 5 |
| "move all zero values to the end" | 读写双指针，原地且稳定 | 10 |
| "can all queries be answered in total $O(n)$?" | 值域小就开数组，$O(U+n)=O(n)$ | 5–15 |

**与其它章节的接口**：本章的「值当下标」直接长成 [第 11 章 哈希](final-11-hashing.md) 的直接寻址表；数组元素的搬移方向是 [第 04 章 栈与队列](final-04-stack-and-queue.md) 共享数组双栈的前置；原地压缩的读写指针在 [第 05 章 比较排序](final-05-comparison-sorting.md) 的 partition 里再出现一次；所有复杂度记账沿用 [第 01 章 复杂度分析与递归](final-01-complexity-and-recursion.md) 的口径；链表一侧的对照与镜像题见 [第 03 章 链表](final-03-linked-lists.md)。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 行主序（row-major） | 最后一维走得最快：`a[i][j]` 的元素序号是 $i\cdot n+j$ | 报地址题九成是这个 |
| 2 | 列主序（column-major） | 第一维走得最快：序号 $j\cdot m+i$（m 为行数） | 题面写 column-major，或语言是 Fortran/MATLAB |
| 3 | 元素地址 | $\operatorname{addr}(a[i][j])=\mathrm{BA}+(i\cdot n+j)\cdot b$ | 代入数字，别留字母 |
| 4 | 三维行主序 | `C[p][m][n]` 中 `C[i][j][k]` 序号 $(i\cdot m+j)\cdot n+k$ | 换维度的变体题 |
| 5 | 元素个数 | 一维 n 个；二维 $m\cdot n$ 个；$a[0..n-1]$ 是 n 个 | 「array of 50 numbers」这类选项 |
| 6 | 值域（value range） | 取值集合的大小 U，与元素个数 n 是两回事 | 频次数组的长度 $=U$，不是 $n$ |
| 7 | 直接寻址（direct addressing） | 用值本身当下标 `A[v]`，$O(1)$ | 频次、存在性、两数之和 |
| 8 | 原地（in-place） | 只用 $O(1)$ 辅助空间，结果写回原数组 | 10 分代码题的硬指标 |
| 9 | 稳定（stable） | 相等元素的相对次序不变 | "preserving the relative order" |
| 10 | 空间局部性（spatial locality） | 相邻地址落在同一 cache line，命中率高 | 按行走 vs 按列走的比较 |
| 11 | 摊还（amortized） | 动态数组连续 n 次追加总代价 $O(n)$，单次摊还 $O(1)$ | Python list、Java ArrayList 的扩容 |

**行主序还是列主序，只看「谁变得快」。** 行主序里 j 每加 1 地址加 b，i 每加 1 地址加 $n\cdot b$；列主序反过来。记一句「最后一个下标走得最快」，比背两个公式可靠。

**n 与 U 是两件事。** B1(3) 里 500 是读进来的分数个数（$n$），$[0,100]$ 是分数可能的取值（$U=101$），而真正要存的只有 $51..100$ 共 50 个槽。把 500 当槽数、把 100 当槽数，都是没分清这两个量。

**逻辑相邻不等于物理相邻。** 数组两者合一，链表只有逻辑相邻。B2(e) 问的「线性/非线性」讲的是逻辑结构，官方答案专门写了一句 "Physical contiguous allocation is not what makes a structure linear."，就是在堵「链表不连续所以是非线性」这个错。

**$O(1)$ 与 $\Theta(n)$ 的分界在「要不要搬」。** 数组尾部追加是 $O(1)$，头部或中间插入要搬 $\Theta(n)$ 个（G1(1) 答案 C）；链表反过来，定位 $O(n)$，改链 $O(1)$。答题时先把「定位」和「改结构」拆成两步，再分别报复杂度，就不会自相矛盾。

> **本章口诀**：下标先走最后一维、宽度乘在最后；槽数看值域，搬移看方向。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 认维度与顺序：几维、每维多大、row-major 还是 column-major，写出元素序号表达式。
2. 序号乘宽度加基址：$\operatorname{addr}=\mathrm{BA}+($序号$)\cdot b$；若给地址反求下标，先减 BA、除 b，再对每维做整除与取余。
3. 代码题画下标表：逐轮写「读了谁、写了谁、这格之前被谁改过」，重点查「后面会不会覆盖前面还要用的元素」。
4. 用数组当表先问值域：槽数 $=U$，映射 $=v-$下界，再判越界。
5. 比数组与链表固定五维作答：随机访问、存储形态、增删代价、每元素开销、缓存局部性，每维一句带复杂度。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| "What is the address of a[i][j]?" | 02.1 | $\mathrm{BA}+(i\cdot n+j)\cdot b$，最后一个下标走得最快 | §02.1 |
| "column-major" / Fortran / MATLAB | 02.1 变体 | 换成 $(j\cdot m+i)\cdot b$ | §02.1 |
| 双循环里 $A[i][j]$ 与 $A[j][i]$ 互换 | 02.2 | 每一对换两次，等于没换 | §02.2 |
| "shift data[51]..data[99] down one position" | 02.3 | 左移从小到大，右移从大到小 | §02.3 |
| "frequency of each score" / "best storage" | 02.4 | 槽数 $=$ 值域大小，下标 $=$ 值 $-$ 下界 | §02.4 |
| "in total $O(n)$ time?" + 给了值域 | 02.4 | 值域小就开数组，$O(U+n)=O(n)$ | §02.4 |
| "advantages of an array over a linked list" | 02.5 | $O(1)$ 随机访问 + 连续存储 + 无指针开销 | §02.5 |
| "distinguish linear and nonlinear" | 02.6 | 看一对多还是一对一，不看内存连不连续 | §02.6 |
| "Estimate the memory, in bytes" | 02.7 | 引用与元素分开算，再乘宽度 | §02.7 |
| "move all zero values to the end" | 02.8 | 读写双指针，$\mathrm{write}\le\mathrm{read}$ 所以安全 | §02.8 |

## 题型 02.1 行主序地址：把逻辑下标翻译成线性偏移

### 识别特征

- 题干同时给出这四个量：`a[m][n]`、元素宽度 `b bytes`、基址 `BA`、要问的 `a[i][j]`
- 问法是 "What is the address of a[i][j]?"
- 四个选项长得像 $\mathrm{BA}+(in+j)b$、$\mathrm{BA}+(jm+i)b$、$\mathrm{BA}+ijb+mn$、$\mathrm{BA}+mnb+ij$——全是用错的下标组合在凑
- 变体：给地址反求 $(i,j)$；三维数组；把 row-major 换成 column-major

### 原题

> **来源**：B 1(4)（3 分）· PDF p11

A row-major array a[m][n] has element size b bytes and base address BA at a[0][0]. What is the
address of a[i][j]?

A. $\mathrm{BA}+(in+j)b$
B. $\mathrm{BA}+(jm+i)b$
C. $\mathrm{BA}+ijb+mn$
D. $\mathrm{BA}+mnb+ij$

原卷选项 A 里的 `in` 是 $i\cdot n$ 的排版（PDF 抽取时丢了乘号），照录原样，读作「i 乘 n」。

> **同题**：C 1(1)（2 分，p16）——同一道题换了措辞，四个选项逐字相同，答案同为 A。

### 官方答案

**答案：A**. Skip i complete rows of n elements, then j elements, and multiply by b.

$\operatorname{addr}(a[i][j])=\mathrm{BA}+(i\cdot n+j)\cdot b$

### 解题步骤

1. 数一行有几个元素：数组是 `a[m][n]`，一行 n 个。
2. 跳过 i 整行：$i\cdot n$ 个元素。
3. 加上本行前面 j 个：线性序号 $=i\cdot n+j$。
4. 序号乘元素宽度：字节偏移 $=(i\cdot n+j)\cdot b$。
5. 加基址：$\mathrm{BA}+(i\cdot n+j)\cdot b$。**答案 A**。
6. 代数字验算：取 $m=4$、$n=5$、$b=8$、$\mathrm{BA}=1000$，求 $a[2][3]$。
   $1000+(2\times5+3)\times8=1000+13\times8=1000+104=1104$。
   换一条路核对：第 0 行占 1000–1039，第 1 行占 1040–1079，第 2 行从 1080 起，再加 $3\times8=24$，得 1104。两条路一致。
7. 顺手核对末元素：$a[3][4]=1000+(3\times5+4)\times8=1000+19\times8=1152$；整个数组 $4\times5=20$ 个元素占 160 字节，末地址 $=1000+160-8=1152$，对得上。
8. 反求练一遍：给 $\operatorname{addr}=1088$，$(1088-1000)/8=11$，$i=11\operatorname{div}5=2$，$j=11\operatorname{mod}5=1$，即 $a[2][1]$；回代 $1080+1\times8=1088$，对。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $i\cdot n+j$ | 行主序里最后一维 j 走得最快，所以 j 的系数是 1、i 的系数是列数 n | 写成 $j\cdot m+i$ 就是列主序，选项 B 正是这个陷阱 |
| $\times b$ | 线性序号是「第几个元素」，地址必须按字节算 | 漏乘 b 得到的是元素下标，量纲不对 |
| $+\mathrm{BA}$ | $a[0][0]$ 不一定在地址 0 | 不写 BA 等于假设数组从 0 开始，选项 C/D 靠这个凑数 |
| 选项 C $ijb+mn$ | 把两个下标相乘当偏移，再拿元素总数 $mn$ 当字节量 | 二维数组不是按 $i\times j$ 的乘积排列的，$mn$ 是元素总个数 |
| 选项 D $mnb+ij$ | 把整块字节数 $mnb$ 加到基址上 | 整块大小与单个元素的地址无关 |

> **验证**：手算复核，两条独立路径（公式代入 1104；逐行累加 $1080+24=1104$）给出同一数字；末元素 1152 与总长 160 字节互洽。

### 易错点

1. 把 `in` 当成一个变量名，去找「in 是什么」。它是 $i\cdot n$ 的排版残缺；动笔前先在草稿上改写成 $(i\cdot n+j)\cdot b$。
2. 行列维度搞反：`a[m][n]` 里 m 是行数、n 是列数，行主序公式的系数是 **n（列数）**。写成 $(i\cdot m+j)\cdot b$ 是最常见的扣分，且选项 B 就等你这么写。
3. 1-based 数组直接套 0-based 公式：题面若写 $A[1..n]$，要么先把下标减 1，要么把 BA 换成 $A[1][1]$ 的地址。
4. 反求下标时用实数除法：$11/5=2.2$ 取 2 是对的，但余数要算 $11-2\times5=1$，不能拿 0.2 当 j。

### 变体

- **列主序**：$\operatorname{addr}=\mathrm{BA}+(j\cdot m+i)\cdot b$。同数字下 $a[2][3]=1000+(3\times4+2)\times8=1000+112=1112$。判别信号：题面写 column-major，或语言是 Fortran/MATLAB。
- **三维行主序**：`C[p][m][n]` 中 `C[i][j][k]` 序号 $(i\cdot m+j)\cdot n+k$。取 $p=2$、$m=3$、$n=4$，$C[1][2][3]=(3+2)\times4+3=23$，地址 $=1000+23\times4=1092$。
- **给地址问行号**：$\mathrm{off}=(\operatorname{addr}-\mathrm{BA})/b$，$i=\mathrm{off}\operatorname{div}n$，$j=\mathrm{off}\operatorname{mod}n$；三维再从 `off` 里连续除两次。
- **按行访问 vs 按列访问（缓存）**：$1024\times1024$ 的 int 数组，$b=4$，cache line 64 字节 = 16 个 int。按行遍历：每 16 个元素一次 miss，共 $1024\times1024/16=65,536$ 次；按列遍历：步长 4096 字节 = 64 条 cache line，每次访问都是新行，共 $1,048,576$ 次。差 16 倍，问 "which loop is faster" 就答按行，理由是空间局部性。
- **换元素宽度**：`short`(2)、`double`(8) 只改 b，序号表达式一个字不动；这是命题人最省力的改法。

## 题型 02.2 二维数组上的双循环：转置代码到底打印什么

### 识别特征

- 给一段双重循环 `for i = 0 to n-1: for j = 0 to n-1:`，循环体里 `A[i][j]` 与 `A[j][i]` 互相赋值
- 问 "What does the following code print?"
- 中间夹一句 `Temp = A[i][j] + C`、`A[j][i] = Temp - C`，那个常数 C 是烟雾弹
- 数组一定是 $n\times n$ 方阵（否则 `A[j][i]` 没有意义）

### 原题

> **来源**：B 3（5 分）· PDF p13

Let A be an $n\times n$ array of doubles. What does the following code print?

```text
C = 100
for i = 0 to n-1:
    for j = 0 to n-1:
        Temp = A[i][j] + C
        A[i][j] = A[j][i]
        A[j][i] = Temp - C
for i = 0 to n-1:
    for j = 0 to n-1:
        print(A[i][j], " ")
    printNewline()
```

> **同题**：C 4（5 分，p18）——题干、代码、分值完全相同。

### 官方答案

**Answer.** The original matrix, printed row by row.

Each iteration swaps $A[i][j]$ and $A[j][i]$ under exact arithmetic. Every off-diagonal pair is swapped
twice, once at (i, j) and again at (j, i), so it returns to its initial positions. Diagonal entries are
unchanged. Time is $\Theta(n^2)$ and extra space is $O(1)$. With actual IEEE floating-point values, adding and
subtracting 100 can introduce rounding or overflow, so bit-for-bit restoration is not guaranteed. The
intended examination answer uses exact arithmetic.

### 解题步骤

1. 先看清一次迭代干的事：`Temp = A[i][j] + C` 备份当前值，`A[i][j] = A[j][i]` 覆盖，`A[j][i] = Temp - C` 把备份写回。三步合起来就是**交换 $(i,j)$ 与 $(j,i)$ 两格**。
2. 抓住关键：$i\ne j$ 时这一对会被访问两次——$(i,j)$ 一次、$(j,i)$ 一次。第二次把第一次换过去的值原样换回来。
3. 拿 $3\times3$ 走完九轮，A 初始为 $\begin{bmatrix}1&2&3\\4&5&6\\7&8&9\end{bmatrix}$，$C=100$：

| 轮次 $(i,j)$ | Temp | $A[i][j]\gets$ | $A[j][i]\gets$ | 走完这一轮的矩阵 |
|---|---|---|---|---|
| $(0,0)$ | 101 | $A_{00}\gets1$ | $A_{00}\gets1$ | 不变 |
| $(0,1)$ | 102 | $A_{01}\gets4$ | $A_{10}\gets2$ | $\begin{bmatrix}1&4&3\\2&5&6\\7&8&9\end{bmatrix}$ |
| $(0,2)$ | 103 | $A_{02}\gets7$ | $A_{20}\gets3$ | $\begin{bmatrix}1&4&7\\2&5&6\\3&8&9\end{bmatrix}$ |
| $(1,0)$ | 102 | $A_{10}\gets4$ | $A_{01}\gets2$ | $\begin{bmatrix}1&2&7\\4&5&6\\3&8&9\end{bmatrix}$ |
| $(1,1)$ | 105 | $A_{11}\gets5$ | $A_{11}\gets5$ | 不变 |
| $(1,2)$ | 106 | $A_{12}\gets8$ | $A_{21}\gets6$ | $\begin{bmatrix}1&2&7\\4&5&8\\3&6&9\end{bmatrix}$ |
| $(2,0)$ | 103 | $A_{20}\gets7$ | $A_{02}\gets3$ | $\begin{bmatrix}1&2&3\\4&5&8\\7&6&9\end{bmatrix}$ |
| $(2,1)$ | 106 | $A_{21}\gets8$ | $A_{12}\gets6$ | $\begin{bmatrix}1&2&3\\4&5&6\\7&8&9\end{bmatrix}$ |
| $(2,2)$ | 109 | $A_{22}\gets9$ | $A_{22}\gets9$ | 不变 |

4. 九轮结束，矩阵与初始逐元素相同。所以输出就是原矩阵，按行打印（每行元素间一个空格，行末换行）。
5. 收尾补两句采分点：时间 $\Theta(n^2)$（双重循环各 n 次，交换是 $O(1)$），额外空间 $O(1)$（只多一个 `Temp`）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "Every off-diagonal pair is swapped twice" | 循环枚举了全部 $(i,j)$，包括转置位置 $(j,i)$ | 只跟上三角会以为矩阵真被转置了，那是另一个程序 |
| "Diagonal entries are unchanged" | $i=j$ 时赋的是自己，$\mathrm{Temp}-C$ 还原 | 代码没有特判对角，是算术自然成立 |
| "under exact arithmetic" | Temp 存的是 $A[i][j]+C$，减 C 才回到原值 | 浮点下 $+100$ 再 $-100$ 可能丢精度，这句限定是送分的严谨性 |
| "Time is $\Theta(n^2)$" | 两层各 n 次迭代 | 交换是常数操作，不能升到 $O(n^3)$ |
| "extra space is $O(1)$" | 只借了一个 Temp | 另开矩阵做转置是 $O(n^2)$ 空间，与代码不符 |

> **验证**：$3\times3$ 例子逐轮手算九轮，末状态与初状态逐元素相等；另用 $n=2$ 的 $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ 复核，$(0,1)$ 换一次、$(1,0)$ 换回来，结果仍为 $\begin{bmatrix}1&2\\3&4\end{bmatrix}$。

### 易错点

1. 认定「这是转置，输出 $A^{T}$」——只跟踪了 $i\lt j$ 的一半。防法：无论如何要把 $(1,0)$ 这一轮算出来，看到它把上一轮的结果换回去。
2. 以为 Temp 里存的是「原始 $A[i][j]$」。对 $j\lt i$ 的轮次，$A[i][j]$ 已被上一轮改过：$(1,0)$ 轮的 Temp 是 $2+100=102$，不是 $4+100=104$。这个细节写错，过程分照扣。
3. 把 `A[j][i] = Temp - C` 解释成「减 C 得到原始值」就收笔，不解释 Temp 取自「当前值」。结论仍对，但推导链断了。
4. 以为内层从 `j = i` 开始（只做上三角）。题干写的是 `for j = 0 to n-1`，两个方向都走，这是本题成立的前提。
5. 回答说「打印转置后的矩阵，每个元素加了 100」——把 C 当成了数据变换。C 只参与备份与还原，净效果为零。

### 变体

- **内层改成 `for j = i+1 to n-1`**：每对只换一次，输出真的是转置矩阵 $A^{T}$。这是命题人最可能用来翻面的改法。
- **把 C 改成 0**：结论不变（恒等变换仍成立），但官方那句 IEEE 浮点的限定就不需要了；写与不写都不扣分。
- **数组不是方阵（$m\times n$）**：`A[j][i]` 在 $j\ge n$ 时越界，程序无意义——这正是题干强调 $n\times n$ 的原因。
- **把双层循环换成严格下三角 `for j = 0 to i-1`**：每对只碰一次，输出是转置矩阵，且总迭代数降到 $n(n-1)/2$。

## 题型 02.3 数组元素搬移：方向、边界与赋值次数

### 识别特征

- 题干给出两个区间：`shift data[51]..data[99] down one position into data[50]..data[98]`
- 附带一句限制："Leave data[99] unchanged" / "without using another array"
- 或 MCQ 问 "worst-case complexity of inserting an integer at the beginning"
- 判分点永远是三个：循环方向、循环边界、赋值次数

### 原题

> **来源**：B 4（5 分）· PDF p13

Given `int[] data = new int[100]`, use a for-loop to shift data[51]..data[99] down one position
into data[50]..data[98]. Leave data[99] unchanged. Indices range from 0 to 99.

另一套卷的同一考点（选择题）：

> **来源**：G 1(1)（3 分）· PDF p30

What is the worst-case complexity of inserting an integer at the beginning of an array of $n$ integers?

A. $O(1)$
B. $O(\log n)$
C. $O(n)$
D. $O(n^2)$

### 官方答案

B 4：

```text
for i = 50 to 98:
    data[i] = data[i + 1]
```

Traverse from low indices to high indices so no still-needed source element is overwritten. No
assignment targets index 99, so its original value is preserved. There are 49 assignments.

G 1(1)：**答案：C**. All $n$ existing elements may need to shift right by one position, taking $\Theta(n)$.

### 解题步骤

1. 数元素：源区间 $51..99$ 共 $99-51+1=49$ 个，目标区间 $50..98$ 也是 49 个，一一对应。
2. 定方向：目标下标比源小（整体左移），必须**从小到大**跑。理由：`data[i]` 只依赖 `data[i+1]`，先写小的格子，不会破坏还没读到的大的格子。
3. 写循环：`for (int i = 50; i <= 98; i++) data[i] = data[i+1];` 上界 98，因为最后一次要读 `data[99]`。
4. 查边界：$i=98$ 时读 `data[99]`（合法，且是唯一一次读 99）；全程没有语句写 `data[99]`，满足 "Leave data[99] unchanged"。
5. 数赋值：$98-50+1=49$ 次。答题时把 49 这个数写出来，它是采分点。
6. 对照 G 1(1)：头部插入要先把 $n$ 个元素整体右移一格，最好与最坏都是 $\Theta(n)$，选 C；只有尾部追加才是 $O(1)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `for i = 50 to 98` | 循环变量跟着**目标**区间走 | 写成 $51..99$ 会漏掉 `data[50]` 且越界读 `data[100]` |
| "low indices to high indices" | 左移时源在目标右侧，先写左边安全 | 倒着跑：$i=98$ 先写 `data[98]=data[99]`，之后 $i=97$ 读到的是刚写进去的值，整段退化成 data[99] 的复制 |
| "No assignment targets index 99" | 写区间只有 $50..98$ | 顺手补一句 `data[99]=0` 就违反题面限制 |
| "There are 49 assignments" | $98-50+1$ 或 $99-51+1$ | 数成 50（把 $51..99$ 当成 50 个）会丢结论分 |
| G 1(1) 选 C | 头插要搬动全部 n 个元素 | 选 A 是把「改一个格子」当成「插入」 |

> **验证**：令 `data[i] = i`（$i=0..99$）代入循环，跑完 `data[50..98] = 51..99`、`data[99] = 99` 未变；赋值计数 49，与 $99-51+1$ 一致。原 `data[50]=50` 被覆盖，这是题面允许的。

### 易错点

1. 方向反了。记法：**目标区间在源区间左边就正着跑，在右边就倒着跑**——永远先处理不会破坏后续读取的那一端。右移一格若也从小到大跑，`data[51]` 一写就污染了后面要读的源。
2. 边界多写一位：`i <= 99` 会读 `data[100]`，直接 `ArrayIndexOutOfBoundsException`；`i < 98` 则漏掉 `data[98]=data[99]`，最后一个格子没搬。
3. 用 `System.arraycopy(data, 51, data, 50, 49)` 时把长度写成 50：多拷一个，`data[99]` 被改，且源端越界。
4. 把「头插」的复杂度写成 $O(1)$：只有尾部追加、按下标覆盖是 $O(1)$，头插要搬 $n$ 个。
5. 用额外数组倒腾：答案正确但空间 $O(n)$，题目写 "in place" 或 "without using another array" 时不得分。

### 变体

- **右移一格**（`data[50..98]` 搬进 `data[51..99]`）：`for (int i = 99; i >= 51; i--) data[i] = data[i-1];`，同样 49 次赋值。这是最经典的翻面考法。
- **左移 $k$ 格**（元素从 $[50+k..99]$ 搬到 $[50..99-k]$）：`for (i = 50; i <= 99-k; i++) data[i] = data[i+k];`，赋值次数 $100-k-50=50-k$，$k=1$ 时正是 49。
- **删除下标 $p$ 的元素**：把 $p+1..n-1$ 左移一格，共 $n-1-p$ 次赋值，时间 $\Theta(n-p)$，最坏 $\Theta(n)$。
- **头部插入（G 1(1) 的代码版）**：先 `for (i = n-1; i >= 1; i--) data[i] = data[i-1];` 再 `data[0] = x`，$\Theta(n)$；Java 的 `ArrayList.add(0,x)` 就是这一套。
- **问「能不能 $O(1)$」**：静态数组不能；要 $O(1)$ 头插得换链表（第 03 章）或用「头尾双指针」的循环数组（第 04 章）。

## 题型 02.4 频次数组与直接寻址：拿值当下标

### 识别特征

- 值域被明确写出来：$[0,100]$、$[0,1000]$、scores in $[0,100]$
- 问 "What is the best storage for those frequencies?" / "can all their membership questions be answered in total $O(n)$ time?"
- 问 "find two distinct array elements whose sum is $t$"，且 $t$ 与元素都在一个小范围内
- 关键词：frequency、presence、membership、seen、direct-address

### 原题

> **来源**：B 1(3)（3 分）· PDF p11

A program reads 500 integer scores in $[0,100]$ and prints the frequency of each score above 50.
What is the best storage for those frequencies?

A. An array of 50 numbers.
B. An array of 100 numbers.
C. An array of 500 numbers.
D. An array of 550 numbers.

> **来源**：D 3(2)（5 分）· PDF p21（题干前半是同一大题的链表设定，这里只摘必要的一句）

A singly linked list has a sentinel head with no data. Each remaining node p has p.next and integer
p.data in $[0,100]$.

(2) [5] There are $n\gt 1$ nodes. Given $n$ arbitrary integer query values, can all their membership
questions be answered in total $O(n)$ time? Explain.

> **来源**：G 5（15 分）· PDF p32

Given $n$ integers in array $A$ and integer target $t$, all in $[0,1000]$, find two distinct array elements
whose sum is $t$.

(1) [9] Give an algorithm and analyze its worst-case time using Big-O.
(2) [6] Is an $O(n)$ algorithm possible? If yes, give it; otherwise explain why not.

### 官方答案

B 1(3)：**答案：A**. Scores 51 through 100 are 50 possibilities; store score $s$ at index $s-51$. Scores at or
below 50 need not be counted.

D 3(2)：**Yes.** Build a Boolean presence array over the fixed value range, then answer each query with a
bounds check and one lookup.

```text
present[0..100] = all false
p = list.head.next
while p != null:
    present[p.data] = true
    p = p.next
for x in queries:
    if 0 <= x and x <= 100:
        print(present[x])
    else:
        print(false)
```

Preprocessing costs $O(n+101)$ and the $n$ queries cost $O(n)$, so total time is $O(n)$ with $O(101)=O(1)$
extra space. Querying each value by a separate list scan could take $\Theta(n^2)$.

G 5(1)：brute force over all pairs, $\Theta(n^2)$ time and $O(1)$ extra space.

```text
twoSumBrute(A, t):
    n = length(A)
    for i = 0 to n - 2:
        for j = i + 1 to n - 1:
            if A[i] + A[j] == t: return (i, j)
    return "no solution"
```

G 5(2)：**Yes.** Use a direct-address table over the fixed value range.

```text
twoSumLinear(A, t):
    seen[0..1000] = all -1
    for i = 0 to length(A) - 1:
        partner = t - A[i]
        if 0 <= partner and partner <= 1000:
            if seen[partner] != -1:
                return (seen[partner], i)
        seen[A[i]] = i
    return "no solution"
```

Time is $\Theta(n+1001)=O(n)$ for the fixed range, extra space $O(1001)=O(1)$. Unlike a general hash
table, this gives a worst-case linear bound.

### 解题步骤

1. **B 1(3)**：先分清两个量——500 是读进来的分数**个数** $n$，$[0,100]$ 是分数可能的**取值** $U=101$；要存的不是分数而是频次。
2. 再缩一次范围：只统计「above 50」，即 $51..100$，共 $100-51+1=50$ 个槽。
3. 定映射：分数 $s$ 存到下标 $s-51$（$51\to0$，$100\to49$）。选 A。
4. **D 3(2)**：值域固定为 $[0,100]$，开 101 个 boolean，槽数 $=U$；扫一遍链表打标记 $O(n)$，$n$ 个查询每个先判 $0\le x\le100$ 再查表 $O(1)$。
5. 总计 $O(n+101+n)=O(n)$。答「Yes」并写出「预处理 + $O(1)$ 查询」这个结构。
6. **G 5(1)**：双重循环枚举 $i\lt j$，比较 $n(n-1)/2$ 次 → 最坏 $\Theta(n^2)$，额外空间 $O(1)$。
7. **G 5(2)**：`seen[0..1000]` 存「值 → 首次出现的下标」，初值 $-1$。对每个 `A[i]` 先算 $\mathrm{partner}=t-A[i]$，在范围内且 $\mathrm{seen}[\mathrm{partner}]\ne-1$ 就返回 `(seen[partner], i)`，否则把 `seen[A[i]] = i`。
8. 关键顺序：**先查后存**。若先存后查，$t=2v$ 时会返回 $(i,i)$，违反 "two distinct"。1001 个槽 $\times4\,\mathrm{B}=4004\,\mathrm{B}\approx4\,\mathrm{KB}$，是常数空间，故 $\Theta(n+1001)=O(n)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "Scores 51 through 100 are 50 possibilities" | 槽数 $=$ 区间长度 $=$ 上界 $-$ 下界 $+1$ | 50 不是「500 减去什么」，是 $100-51+1$ |
| "store score $s$ at index $s-51$" | 下界不是 0 就必须平移 | 直接用 $s$ 当下标要开到 101，浪费一半且题意只要 50 |
| "bounds check and one lookup" | 查询值可能落在值域外，先判范围再查 | 不判范围会数组越界 |
| "Checking before storing avoids pairing an element with itself" | 先查后存，保证 partner 来自更早的下标 | 先存后查时 $t=2v$ 会返回同一个 $i$ |
| "$\Theta(n+1001)=O(n)$ for the fixed range" | $U$ 是常数，$U+n$ 与 $n$ 同阶 | 若值域随 $n$ 增长，只能写 $O(n+U)$，不能写 $O(n)$ |
| "could take $\Theta(n^2)$"（D 3(2) 的反面） | $n$ 个查询各扫一遍链表 $=n\times n$ | 这正是本题要避免的暴力解 |

> **验证**：B 1(3) 槽数 $100-51+1=50$；G 5 的 seen 大小 $1000-0+1=1001$。取 $A=[2,7,11,15]$、$t=9$：$i=0$ 存 `seen[2]=0`；$i=1$ 时 $\mathrm{partner}=2$、`seen[2]=0`，返回 $(0,1)$，$2+7=9$ 正确；再取 $t=4$（即 $2+2$）验证不会被判成 $(0,0)$。

### 易错点

1. 开 100 个槽存 $[0,100]$ 的频次。$[0,100]$ 是 **101** 个值，差一错误在本章扣分最多。
2. 把 $n$ 和 $U$ 混了：B 1(3) 里 500 是 $n$，50 是「值域的一半」，两者没有任何换算关系。
3. 两数之和先存后查：`seen[A[i]] = i` 写在判断之前，$t=2v$ 时返回 $(i,i)$，直接判错。
4. 不判 partner 范围就查 `seen[partner]`：partner 可能是负数或大于 1000，越界。
5. 值域很大（比如 $10^9$）还硬开数组：内存爆掉。这时只能换哈希（第 11 章），代价是最坏 $O(n^2)$、期望 $O(n)$。
6. 把「$O(U+n)$」直接写成「$O(n)$」而不提 $U$ 是常数：D 3(2) 的官方答案特意写了 "for the fixed range"，这句限定是采分点。

### 变体

- **值域改成 $[1,1000]$**：槽数 1000，映射 $v-1$；也可以开 1001 个槽直接用 $v$，浪费一个。
- **值域含负数 $[-100,100]$**：槽数 201，映射 $v+100$。凡是「有下界」的值域，映射都是「减下界」。
- **问「每个分数出现几次」而不是「是否存在」**：槽里存 int 计数器，把 `= true` 改成 `+= 1`。
- **问「哪个分数出现最多」**：扫描频次数组取 max，$O(U)$；整体仍是 $O(n+U)$。
- **$U=10^6$**：数组 4 MB，$O(n+U)$ 仍可接受，这是「用空间换时间」的甜点区；$U=10^9$ 就必须换哈希。

## 题型 02.5 数组 vs 链表：连续存储换随机访问

### 识别特征

- "Describe advantages of an array over a linked list" / "... of a linked list over an array"
- "Compare linked lists and arrays in memory allocation and random-access efficiency"
- "Which is NOT an advantage of a linked list?" / "Which is an advantage of an array?"
- 分值 2–6 分，纯文字，判分靠「维度齐不齐」

### 原题

> **来源**：F 2Q1(a)（5 分）· PDF p28

(a) Describe advantages of an array over a linked list.

> **来源**：G 2(3)（6 分）· PDF p31

(3) [6] Compare linked lists and arrays in memory allocation and random-access efficiency.

> **来源**：F 1(6)（2 分）· PDF p26

(6) Which is NOT an advantage of a linked list?

A. It uses less memory than an array of the same length and data type.
B. Insertion is usually faster than for an array.
C. Its size can change.
D. It can contain more than one data type.

> **来源**：B 1(2)（3 分）· PDF p11

(2) Which is an advantage of an array?

A. Elements of mixed data types can be stored.
B. Elements are easy to access.
C. The first index starts from 1.
D. Array elements cannot be sorted.

> **镜像题**：B 2(b)（5 分，p12）、C 2(b)（5 分，p17）——问的是链表相对数组的优点，答案就是本节五维逐条取反，完整解答见 [第 03 章 链表](final-03-linked-lists.md)。

### 官方答案

F 2Q1(a)：Arrays give $O(1)$ indexed access, compact contiguous storage with no per-element next pointers,
and good cache locality. Linked lists require traversal to reach an indexed element.

G 2(3)：An ordinary array uses contiguous storage and gives $O(1)$ indexed access. Growing a fixed
allocation typically requires a larger allocation and copying (dynamic arrays hide this through
resizing). Linked-list nodes are allocated separately and may be scattered in memory; they can be
added/removed without moving all elements, but require pointer overhead. Indexed list access requires a
traversal and is $O(n)$ in the worst case. A known-node insertion/deletion can be constant time when the
required predecessor/reference is available.

F 1(6)：**答案：A**. Linked nodes add pointer/allocation overhead, so they generally use more space per stored
element. Option D is language/type-design dependent; linked lists are not inherently heterogeneous.

B 1(2)：**答案：B**. Indexed access takes $O(1)$ time in an array.

### 解题步骤

1. **随机访问**：数组 `A[i]` 一条地址算术 $\mathrm{BA}+i\cdot b$，$O(1)$；链表要顺着 next 走 $i$ 步，$O(n)$。
2. **存储形态**：数组一段连续内存、一次分配；链表结点分散在堆上、逐个 new。
3. **插入/删除**：数组在中间要搬 $\Theta(n)$ 个元素；链表在**已知前驱**时改两个指针 $O(1)$，但定位仍 $O(n)$。
4. **每元素开销**：数组只有数据（int 占 4 B）；链表结点 = 数据 + next（+prev），32 位下 8 B，64 位下 12–16 B（含对齐）。
5. **缓存局部性**：数组一次 cache line 取十几个元素；链表每跳一次基本一次 miss。
6. 五句话写完，每条后面缀一个复杂度或字节数，5–6 分就满了。

| 维度 | 数组 | 链表 | 谁赢 |
|---|---|---|---|
| 随机访问 `a[i]` | $O(1)$ 地址算术 | $O(n)$ 遍历 | 数组 |
| 内存形态 | 连续，一次分配 | 分散，逐结点分配 | 数组（碎片少） |
| 中间插入/删除 | $\Theta(n)$ 搬移 | 已知前驱时 $O(1)$ 改链 | 链表 |
| 每元素开销 | 只有数据（4 B/int） | 数据 + 1~2 个指针（8~16 B） | 数组 |
| 缓存局部性 | 高（相邻元素同一行） | 低（指针跳转） | 数组 |
| 容量 | 固定，扩容要复制 | 天然可增删 | 链表 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "$O(1)$ indexed access" | 地址 $=\mathrm{BA}+i\cdot b$，一次乘法一次加法 | 链表没有「第 $i$ 个」的地址公式，只能走 |
| "compact contiguous storage with no per-element next pointers" | 连续 + 无指针 = 每个元素只花数据本身 | 链表每个结点至少多一个指针，可能还多一次分配 |
| "Growing a fixed allocation requires copying" | Java 数组长度固定，ArrayList 扩容时整段复制 | 链表不需要整段搬家，这是它唯一的结构性优势 |
| F 1(6) 选 A | 题干问「不是优点」，而链表反而更费内存 | 选 D 是把「能存不同对象」当语言无关事实；官方注也说 D 依语言而定 |
| B 1(2) 选 B | 数组的核心卖点就是 $O(1)$ 访问 | A 说「可存混合类型」，Java 的 `int[]` 直接否掉；C 说下标从 1 开始，也错 |

> **验证**：概念题，按定义逐条对照，无需求值。内存数字可手算复核：$n=1000$、int 4 B 时，数组 4000 B；链表（data+next 各 4 B）8000 B，正好 2 倍。

### 易错点

1. 说「数组插入是 $O(1)$」。只有尾部追加是；头部/中间是 $\Theta(n)$（G 1(1) 就考这个）。
2. 说「链表更省内存」。每个结点带指针，通常更费；F 1(6) 的 A 正是拿这句话当「不是优点」。
3. 只答一句「数组快」。5 分题要五个维度各一句，每句带复杂度或字节数。
4. 把「逻辑相邻」与「物理相邻」混为一谈：链表逻辑相邻、物理不相邻，这才是它与数组的真正分野。
5. 忽略限定词：链表「插入 $O(1)$」的前提是**已知前驱位置**，漏掉这个前提会被判不严谨。
6. 把 B 1(2) 的 C 当成对的——「第一个下标从 1 开始」是 Pascal/Fortran 的习惯，Java 是 0。

### 变体

- **反向问（链表的优点）**：逐条取反——不需要连续大块内存、增删不搬移、容量天然增长；代价是 $O(n)$ 访问与指针空间。完整版见第 03 章。
- **问「什么时候该用链表」**：频繁在中间增删、元素个数不可预知、元素很大不宜整体搬移。
- **问「Java 的 ArrayList 为什么 get 是 $O(1)$、add(0,x) 是 $O(n)$」**：底层是数组，get 走地址算术，add(0) 要右移 $n$ 个。
- **问缓存**：给 cache line 64 B、int 4 B，数组顺序访问每 16 个元素一次 miss；链表每个结点一次 miss。同样的 $n$，链表 miss 数是数组的 16 倍。

## 题型 02.6 数据结构分类：线性、非线性与五种基本结构

### 识别特征

- "List five common data structures."（B 2(a)、C 2(a) 共用这一问，答案几乎逐字相同）
- "Distinguish linear and nonlinear data structures."（5 分，定义 + 各一例 + 一句辨析）
- "Which equation best describes the role of data structures in computer science?"（3 分选择题）

### 原题

> **来源**：B 2(a)（5 分）· PDF p12

(a) List five common data structures.

> **来源**：B 2(e)（5 分）· PDF p12

(e) Distinguish linear and nonlinear data structures.

> **同题**：C 2(a)（5 分，p17）——题干逐字相同；官方答案 `Array, linked list, stack, queue, and tree.` 只列五个名词，没有 hash table 那句补充。

> **来源**：B 1(1)（3 分）· PDF p11

Which equation best describes the role of data structures in computer science?

A. $\text{Data Structures}+\text{Algorithms}=\text{Programs}$
B. $\text{Data Structures}+\text{Programs}=\text{Systems}$
C. $\text{Data Structures}+\text{Languages}=\text{Systems}$
D. $\text{Data Structures}+\text{Modules}=\text{Programs}$

### 官方答案

B 2(a)：Array, linked list, stack, queue, and tree. A hash table or graph is another acceptable example.

B 2(e)：A linear structure arranges elements in one sequence: each interior element has one immediate
predecessor and one immediate successor. A nonlinear structure permits branching or general
relationships, as in trees and graphs. Physical contiguous allocation is not what makes a structure
linear.

B 1(1)：**答案：A**. Algorithms operating on data structures form programs.

### 解题步骤

1. **先定轴再举例**：线性看「每个内部元素恰好一个直接前驱、一个直接后继」；非线性看「允许分叉（树）或任意连边（图）」。
2. **点名五个安全答案**：array、linked list、stack、queue、tree。hash table、graph、heap 也可，但别写「数组下标」「整数」这类非结构。
3. **把「物理$\ne$逻辑」说出口**：B 2(e) 官方答案最后一句是全题暗雷。链表物理不连续，但逻辑线性；只说「连续就是线性」的答案会被这句反杀。
4. **三分钟写作模板**：五个名词（1 行）→ 线性定义（1 句）→ 非线性定义（1 句）→ tree / graph 各一例（1 句）→ 物理$\ne$逻辑（1 句）。5 分题刚好五行。
5. **选择题认公式**：$\text{Programs}=\text{Data Structures}+\text{Algorithms}$（Wirth），选 A。B/C 把「程序」换成「系统」，D 把「算法」换成「模块」，都不通。

| 结构 | 线性/非线性 | 每个元素的后继数 | 一句话记忆 |
|---|---|---|---|
| array | 线性 | 1 | 按下标排队，物理也连着 |
| linked list | 线性 | 1 | 逻辑排队，物理散落 |
| stack | 线性（LIFO） | 1 | 只在一端进出 |
| queue | 线性（FIFO） | 1 | 一端进、另一端出 |
| tree | 非线性 | 多个 | 一个父亲多个孩子 |
| graph | 非线性 | 任意多个 | 谁都能连谁 |
| hash table | 官方归「其它可接受」 | 无固定次序 | 用键算地址，不排队 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "Array, linked list, stack, queue, and tree" | 覆盖「线性两种 + 受限线性两种 + 非线性一种」 | 只写前三个会缺非线性代表，5 分只能拿 3 分 |
| "each interior element has one immediate predecessor and one immediate successor" | 线性 = 一条链，端点各缺一个邻居 | 说「内存连续」就错了，链表物理不连续却线性 |
| "permits branching or general relationships" | 非线性 = 分叉或任意连边 | 只举 tree 漏 graph 是常见丢分点 |
| "Physical contiguous allocation is not what makes a structure linear" | 逻辑结构 $\ne$ 存储结构 | 这句预防「不连续所以非线性」的直觉错误 |
| B 1(1) 选 A | 数据结构 + 算法 = 程序（Wirth） | 选 B 等于说「程序 + 数据结构 = 系统」，逻辑倒置 |

> **验证**：概念题，对照定义逐条即可。自检两条：五个名词互不重复语义（stack 与 queue 同属 ADT 但语义不同，算两个）；线性与非线性各至少一个，且非线性必须提到「多个后继」。

### 易错点

1. 「链表物理不连续，所以是非线性」——错。线性讲逻辑相邻。
2. 五个里混进「整数」「指针」「数组下标」——都不是数据结构。
3. 因为栈「只能在一端操作」就把栈归非线性——操作受限不改变元素的线性次序。
4. 把 hash table 硬说成线性。它没有「第 i 个」的概念，官方只把它列为「其它可接受例子」。
5. B 1(1) 选 B：$\text{Data Structures}+\text{Programs}=\text{Systems}$，把「程序」当输入，逻辑不通。

### 变体

- **问「树与图的区别」**：树是无环连通图，$\lvert E\rvert=\lvert V\rvert-1$；图允许环与不连通。这是非线性内部再分层。
- **问「栈和队列属于线性还是非线性」**：线性。操作受限 $\ne$ 物理排布改变。
- **问「举三个非线性结构」**：tree、graph、heap。heap 用数组实现，再次说明「物理连续 $\ne$ 逻辑线性」。
- **问「Java 的 `int[]` 属于哪种」**：线性、随机访问、定长——第 02.1、02.5 两节都用到这个结论。

## 题型 02.7 Java 对象数组的内存估算

### 识别特征

- 题干直接给 "Assume each integer and each pointer occupies 4 bytes. Show your calculation."
- 代码里同时出现**引用数组**（`A[] as`）与**被引用对象里的数组**（`new int[length]`）
- 长度由循环变量决定（`new A(i+1)`），于是元素个数是 $1+2+\cdots+n$
- 分值 5 分，采分点是「总个数 $\times4$」与「指针另算」两个动作

### 原题

> **来源**：B 7（5 分）· PDF p14

Estimate the memory, in bytes, required by this Java program. Assume each integer and each pointer
occupies 4 bytes. Show your calculation.

```java
class A {
    private int[] arr;                       // 每个对象持有一个独立数组
    A(int length) { arr = new int[length]; }
}

public class Main {
    public static void main(String[] args) {
        int n = 100000;
        A[] as = new A[n];                   // 引用数组：n 个指针
        for (int i = 0; i < n; i++)
            as[i] = new A(i + 1);            // 第 i 个对象的数组长度是 i + 1
    }
}
```

### 官方答案

The $n$ objects together allocate $1+2+\cdots+n$ integers, i.e. $n(n+1)/2=100000\times100001/2$
$=5,000,050,000$ integers, using $4\times5,000,050,000=20,000,200,000$ bytes. Pointer storage is $n$ pointers for
`as` plus $n$ internal `arr` pointers, i.e. $8n=800,000$ bytes. Total is about 20,001,000,000 bytes, roughly
20.001 GB (about 18.627 GiB). The dominant term is $\Theta(n^2)$ because the $i$-th object allocates $i+1$ integers.
Object headers, alignment and the $O(1)$ local variables are ignored.

### 解题步骤

1. **先数「元素」而不是「数组」**：$n$ 个 `int[]`，第 $i$ 个长度 $i+1$，所以整数总数是 $\sum(i+1)=1+2+\cdots+n$。
2. **套等差求和**：$n(n+1)/2=100000\times100001/2=5,000,050,000$。这个数是全题的量纲中心。
3. **整数部分**：$4\,\mathrm{B}\times5,000,050,000=20,000,200,000\,\mathrm{B}$。
4. **指针部分**：引用数组 `as` 自己占 $n$ 个指针，每个对象里的 `arr` 字段再占 1 个指针，共 $2n=200,000$ 个指针，$4\,\mathrm{B}\times200,000=800,000\,\mathrm{B}$。
5. **合计**：$20,000,200,000+800,000=20,001,000,000\,\mathrm{B}$。
6. **换单位**：$\div10^9=20.001\,\mathrm{GB}$；$\div2^{30}\approx18.627\,\mathrm{GiB}$（题目若只要 bytes，就写 20,001,000,000 bytes）。
7. **对账**：分段相加 $20,000,200,000+400,000+400,000=20,001,000,000$，与「整数部分 $+8n$」一致。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "$1+2+\cdots+n$ integers" | 长度随下标线性增长，总量是级数而非乘积 | 误以为 $n$ 个数组各长 $n$：会得到 $n^2=10^{10}$，是正确答案的 2 倍 |
| "$n(n+1)/2=5,000,050,000$" | 等差求和公式 | 手加 100000 项不现实，必须用公式 |
| "$4\times5,000,050,000=20,000,200,000$" | 整数个数 $\times4\,\mathrm{B}$ | 忘了乘 4 只得个数，5 分丢一半 |
| "$n$ pointers for as plus $n$ internal arr pointers, $8n$" | 引用数组本身 + 对象字段各一份 | 只算一份少 400,000 B，小但也扣分 |
| "dominant term is $\Theta(n^2)$" | 总量随 $n$ 二次增长 | 说 $O(n)$ 是把「$n$ 个对象」当成「$n$ 个整数」 |
| "Object headers, alignment … are ignored" | 题目只给「int 与指针 4 B」两个假设 | 若硬算对象头 16 B：再加 $n\times16=1,600,000\,\mathrm{B}$ |

> **验证**：两条独立路径互证 —— ① 公式 $n(n+1)/2$ 代入 $n=100000$ 得 5,000,050,000；② 反转相加 $(1+100000)+(2+99999)+\cdots$ 共 50000 对、每对 100001，得 $50000\times100001=5,000,050,000$。再代 $n=1000$ 复核量级：$1000\times1001/2=500,500$ 个整数 $\times4\,\mathrm{B}\approx2.0\,\mathrm{MB}$，与 $\Theta(n^2)$ 的缩放一致（$n$ 缩小 100 倍，空间缩小约 10000 倍）。

### 易错点

1. 把 $n$ 个数组当成各长 $n$：得到 $4n^2$，正好 2 倍。题干写 `new A(i+1)` 就是防这一手。
2. 只算整数字节、漏掉两处指针：`as` 的 $n$ 个槽与每个对象的 `arr` 字段都是指针。
3. 忘记「引用数组 `A[] as` 本身」也是一个长度为 $n$、元素为指针的数组。
4. 单位混乱：$1\,\mathrm{GB}=10^9\,\mathrm{B}\ne1\,\mathrm{GiB}=2^{30}\,\mathrm{B}$。写「20 GB」可以，写「20 GiB」就错。
5. 把复杂度写成 $O(n)$ 或 $O(n\log n)$：总量是 $\sum i$，$\Theta(n^2)$。
6. 画蛇添足地算对象头/对齐：题目只给了两个 4 B 假设，加了反而与标准答案不符（除非题目另给）。

### 变体

- **构造改成 `new int[n]`（每个等长）**：总数 $n^2$，总空间 $(4n^2+8n)\,\mathrm{B}$，主导项变成 $4n^2$——同一代码改一行，答案翻倍。
- **问「把 int 换成 long（8 B）」**：整数部分 $\times2$，即 $40,000,400,000+800,000=40,001,200,000\,\mathrm{B}$；指针宽度不变。
- **问「只算数据、不算指针」**：20,000,200,000 B；题目若明说 "ignore pointer overhead" 就答这个。
- **问「若 $n=10^6$」**：$n(n+1)/2\approx5\times10^{11}$ 个整数 $\times4\,\mathrm{B}\approx2\,\mathrm{TB}$，直接 OOM——这是「算法复杂度要落到内存上」的现成例子。

## 题型 02.8 原地稳定压缩：把 0 移到末尾

### 识别特征

- "move all zero values to the end while preserving the relative order of the nonzero values"
- 样例给出 Before / After 两行，且非零值的顺序前后一致（稳定）
- 要求 Java 或 pseudocode，10 分：代码 6 分、思路与复杂度 4 分
- 关键词：in place、preserving order、move ... to the end

### 原题

> **来源**：C 6（10 分）· PDF p18

Given an array of random integers, move all zero values to the end while preserving the relative order
of the nonzero values. Write Java or pseudocode.

```text
Example
Before: [1, 2, 0, 4, 3, 0, 5, 0]
After:  [1, 2, 4, 3, 5, 0, 0, 0]
```

### 官方答案

Use two indices: `write` marks the position where the next nonzero value belongs. Scan once with
`read`; each nonzero value is copied to `A[write]`, then `write` advances. At the end, fill the tail with
zeros. Nonzero values are written in their original order, so relative order is preserved. Every element
is read once and written at most once, so time is $\Theta(n)$ and extra space is $O(1)$.

```text
pushZero(A):
    write = 0
    for read = 0 to length(A) - 1:
        if A[read] != 0:
            A[write] = A[read]
            write = write + 1
    while write < length(A):
        A[write] = 0
        write = write + 1
```

### 解题步骤

1. **申明两个指针的分工**：`read` 只看不写地扫全程；`write` 指向「下一个非零值该落脚的位置」。不变式：$A[0..\mathrm{write}-1]$ 恒等于「已扫过的所有非零值，且保序」。
2. **为什么不会覆盖未读数据**：写指针只在读指针已经走过的格子里落笔，即写入时总有 $\mathrm{write}\le\mathrm{read}$（写完可能变成 $\mathrm{write}=\mathrm{read}+1$，但下一轮 `read` 也前进到 $\mathrm{read}+1$，写的正是刚读过的那一格）。所以尚未扫描的 $A[\mathrm{read}+1..n-1]$ 永远不会被提前改写。
3. **收尾补零**：循环结束时 `write` 之后的空间全是要挪走的 0，直接填 $n-\mathrm{write}$ 个 0。
4. **拿样例手跑**：$[1,2,0,4,3,0,5,0]$，read 依次经过 1、2、0、4、3、0、5、0，write 从 0 走到 5，数组前五格变成 $[1,2,4,3,5]$，再把下标 $5..7$ 填 0，得 $[1,2,4,3,5,0,0,0]$。
5. **报复杂度**：读 $n$ 次、写 $\le n$ 次 → $\Theta(n)$；只用两个 int → $O(1)$。

| $\mathrm{read}$ | 动作 | $\mathrm{write}$ | 数组前缀 |
|---|---|---|---|
| 0 | $A[0]=1$ | 1 | $[1,\ldots]$ |
| 2 | 0，跳过 | 2 | $[1,2,\ldots]$ |
| 3 | $A[2]=4$ | 3 | $[1,2,4,\ldots]$ |
| 6 | $A[4]=5$ | 5 | $[1,2,4,3,5,\ldots]$ |
| 收尾 | $A[5..7]=0$ | 8 | $[1,2,4,3,5,0,0,0]$ |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "write marks the position where the next nonzero value belongs" | 双指针，一个读一个写，同向而行 | 用交换（swap）把 0 换到后面会打乱非零值的相对次序，不满足稳定 |
| "$A[\mathrm{write}]=A[\mathrm{read}]$" | 只搬非零值，0 不搬 | 每个元素都搬会把 0 也带着走，收尾逻辑变复杂 |
| "$A[0..\mathrm{write}-1]$ preserves original order" | 按 $\mathrm{read}$ 递增顺序写入，天然稳定 | 先数非零个数再倒序回填也不保序 |
| "Every element is read once and written at most once" | 时间 $\Theta(n)$，且常数小 | 用额外数组再拷回：空间 $O(n)$，题目 "in place" 时判错 |
| "while write < length(A): A[write] = 0" | 尾部剩余格数 $=n-$非零个数 | 漏这一步，末尾残留旧值 |

> **验证**：按上表逐轮手跑样例得 $[1,2,4,3,5,0,0,0]$，与题面 After 一致。再取退化输入自测：全零 $[0,0,0]$ → write 始终 0，收尾填三个 0，输出不变；全非零 $[3,1,2]$ → 原样返回（保序已满足，无需移动）。

### 易错点

1. 用「遇 0 就与末尾交换」的经典写法：$[0,1]$ 会变成 $[1,0]$ 看似对，但 $[0,2,0,1]$ 会打乱次序，直接违反 "preserving the relative order"。
2. 两个指针写反：`A[read] = A[write]` 会把已压缩好的前缀覆盖掉。
3. 忘记收尾补零，输出末尾残留原数组的旧元素。
4. 认为 $\mathrm{write}\le\mathrm{read}$ 不成立。全非零时 `write` 会短暂等于 $\mathrm{read}+1$，但那时已写的正是刚读的那格，不会越界；证明时要把这一步说清楚。
5. 用 `ArrayList` 或新建数组：正确但空间 $O(n)$，题目要求 in place 时不得分。
6. 复杂度写 $O(n^2)$：单层循环 + 一次收尾，是 $\Theta(n)$，不是每轮再扫一遍。

### 变体

- **把非零换成「不等于 target」**：判据从 `!= 0` 变成 `!= target`，收尾填 target，其余不变。
- **要求把所有 0 移到开头且保序**：对称做法，先统计非零个数 c，从后往前写；或者先压缩再整体右移。
- **要求去重 + 保序**：把 `write` 与「上一个写入值」比较，重复则跳过——同一套双指针，判据换成 `A[read] != A[write-1]`。
- **允许不稳定（只要求 0 在末尾）**：可以左右双指针交换，写起来更快，但这也正是本题「稳定」二字的陷阱所在。
- **链表版本**（第 03 章）：把值为 0 的结点摘下挂到尾部，$O(n)$ 且不用搬元素——数组与链表的分工又出现一次。
