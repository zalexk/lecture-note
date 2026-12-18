---
title: 07 堆与堆排序（Heap and Heapsort）
---

# 07 堆与堆排序

> **真题分布**：23JA 1(9)（3 分，p3–4）、22SP 5(1)(2)（5+5 分，p2）、A 6(1)(2)（10+10 分，p6；解答 p37–38）— 共 3 题 5 小问 33 分
> **考频**：★★★☆☆（11 套卷只出了 3 套；但 A 6 一次占 20 分，是全卷唯一一道 20 分的画图操作题）

> **一句话**：卷面上只有三副面孔——选择题问「建堆最快多快」，画图题让你把数组画成完全二叉树逐个下沉，最后把堆顶一个个换到末尾；三问共用同一棵数组树。

## 这个课题在考什么

堆在 CSC3100 的卷面上不是「一种树」，而是「一个数组 + 两条下标公式」。题目从不问堆的定义，只给你一个乱序数组，让你按层画出一棵完全二叉树，再从最后一个非叶结点开始，把每个结点往下沉。A 6 与 22SP 5 是同一道题的两个版本，输入只差一个元素。

判分点只有三处：起点是不是 $\lfloor n/2\rfloor-1$；每次下沉有没有一路走到底；第二问有没有从第一问的最终数组接着做。三处都中，20 分是白送；错一处，后面整段数组全错，因为堆排序的每一轮都依赖上一轮的数组。

选择题只考一个结论：自底向上建堆是 $\Theta(n)$。这个结论的证明比结论本身重要——它解释了为什么「看起来像 $n$ 次 $O(\log n)$」的东西其实是线性的。卷面 3 分，但同一套卷的 20 分大题要靠它收尾。

这个课题在知识体系里是「数组」与「树」的接缝：往前用第 02 章的下标换算，往后接第 05 章的 $O(n\log n)$ 比较排序与第 09 章的 BST 对照。它也是唯一能在卷面上同时考「画图 + 复杂度 + 原地性」的题材，所以出题人愿意给它 20 分。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| 选择题 `best time complexity of building a heap` | 从四个界里挑出 $\Theta(n)$，并知道 $O(n\log n)$ 是「逐个插入」的界 | 3 |
| `Draw a sequence of figures to show how a max-heap is built on A` | 从 $\lfloor n/2\rfloor-1$ 起对每个非叶结点 sift-down，每一步同时给树和数组 | 5–10 |
| `each figure shows an updated max-heap after deleting a key` | 堆顶与当前末尾交换、堆大小减一、根下沉，画 $n-1$ 轮 | 5–10 |
| 两问合成一道大题（A 6） | 第二问必须从第一问的最终数组出发，中间结果要接得上 | 20 |
| 优先队列 / Top-k / 堆与 BST 的选择题或设计题 | 说清「偏序」、三种实现的复杂度、$O(k)$ 空间 | 3–8（本课 11 套未直接考，见 07.6） |

**与其它章节的接口**：下标换算是[第 02 章](final-02-arrays-and-memory-layout.md)的直接应用；完全二叉树的形态与高度来自[第 08 章](final-08-tree-and-binary-tree.md)；堆排序要和[第 05 章](final-05-comparison-sorting.md)的快排、归并放在一起比「最坏界 / 原地 / 稳定」；「堆为什么不能替代 BST」见[第 09 章](final-09-binary-search-tree.md)；Prim 与 Dijkstra 的优先队列见[第 13 章](final-13-minimum-spanning-tree.md)、[第 14 章](final-14-shortest-paths.md)。

**口径说明**：题库清单章表里的 `F1(9)?` 经核对是「两个双链表合并成循环表」，属第 03 章，不是堆题；本章真题只有上面 3 题 33 分。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 完全二叉树（complete binary tree） | 除最后一层外每层都满，最后一层从左往右连续填 | 判断「这个数组能不能画成一棵没有空洞的树」 |
| 2 | 0-based 下标 | 左孩子 $2i+1$，右孩子 $2i+2$，父 $\lfloor(i-1)/2\rfloor$ | 画树时给每个结点标下标，写数组时反推 |
| 3 | 最后一个非叶结点 | $\lfloor n/2\rfloor-1$ | 建堆起点；$n=6$ 与 $n=7$ 都是 2 |
| 4 | 叶结点数 | $\lceil n/2\rceil$ | 快速圈出不用 sift 的结点；$n=7$ 时下标 3–6 |
| 5 | 最大堆（max-heap） | 对每个 $i\gt 0$：$A[\lfloor(i-1)/2\rfloor]\ge A[i]$ | 建堆的目标；判断某数组是不是堆 |
| 6 | 最小堆（min-heap） | 对每个 $i\gt 0$：$A[\lfloor(i-1)/2\rfloor]\le A[i]$ | Top-k、Dijkstra、优先队列 |
| 7 | 堆高 | $\lfloor\log_2 n\rfloor$（层数减一） | 单次 sift 的代价 $O(\log n)$ 的来源 |
| 8 | 自底向上建堆 | $i$ 从 $\lfloor n/2\rfloor-1$ 到 0，逐个 sift-down | 画图题第一问；总代价 $\Theta(n)$ |
| 9 | 插入 | 放到 $A[n]$，$n++$，再 sift-up | 优先队列 insert；$O(\log n)$ |
| 10 | 删除最大值 | $A[0]\leftrightarrow A[n-1]$，$n--$，再 sift-down(0) | HeapSort 的每一轮；$O(\log n)$ |
| 11 | 堆排序（HeapSort） | 建堆 + $n-1$ 次删除最大值 | A 6、22SP 5；$O(n\log n)$、原地、不稳定 |
| 12 | 优先队列（priority queue） | insert / extract-min / peek | 应用题；三种实现的复杂度见 07.6 |

**第一件容易混的事：三个复杂度不是一回事。** 自底向上建堆是 $\Theta(n)$（07.1）；从空堆开始逐个 insert 建堆是 $O(n\log n)$；在已有堆上做一次 HeapSort 是 $O(n\log n)$。卷面问 `building a heap` 时答第一个，问 `HeapSort` 时答第三个。三者的差别不在结论，在「读了多少个结点、每个结点走多深」。

**第二件：升序排序用最大堆。** 每一轮把堆顶（当前最大）换到活动区的最后一个位置，活动区缩小一格，于是数组从右往左依次填入最大值。若用最小堆，填到末尾的是最小值，读出来是降序。题目写 `ascending` 就用最大堆，写 `descending` 就用最小堆。

**第三件：堆是偏序，BST 是全序。** 堆只保证「父 $\ge$ 子」，兄弟之间、左右子树之间没有任何大小约束，所以堆里找任意元素要 $O(n)$，中序遍历也不有序；BST 保证「左 $\lt$ 根 $\lt$ 右」，中序即升序，查找 $O(h)$。两者都能 $O(\log n)$ 插入，但能回答的问题不同（07.6 有对照表）。

**第四件：0-based 还是 1-based。** 本课卷面、CLRS 的数组实现与本章代码统一用 0-based：左 $2i+1$、右 $2i+2$、父 $\lfloor(i-1)/2\rfloor$、最后一个非叶 $\lfloor n/2\rfloor-1$。如果你背的是 1-based 的 $2i\ /\ 2i+1\ /\ \lfloor i/2\rfloor$，下笔前先整体减 1，否则整题下标错位。

> **本章口诀**：自底向上建堆 $\Theta(n)$，取顶换尾沉到底；升序用大顶，Top-k 用小顶；堆只保父子，不保兄弟。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 写 $n$，标 0-based 下标 $0\ldots n-1$，按层画初始完全二叉树（最后一层的结点从左往右填）。
2. 算起点 $i=\lfloor n/2\rfloor-1$，从右往左、从下往上对每个非叶结点 sift-down：只和「较大的孩子」比，孩子更大才换；换完到新位置继续，直到比两个孩子都大或到底。
3. 每做一次交换，同时更新树和数组，并在树旁标出交换的两个下标；不要只写最终数组。
4. 建堆结束另起一行写 `The resulting max-heap is [...]`。
5. 排序：$\operatorname{swap}(A[0],A[n-1])$、$n--$、`sift-down(0)`，重复 $n-1$ 轮；尾部从右往左逐渐变成升序。
6. 收尾写 `Answer. [...]` 与复杂度：建堆 $\Theta(n)$，排序 $O(n\log n)$，空间 $O(1)$，不稳定。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| `best time complexity of building a heap` | 07.1 | 自底向上 $\Theta(n)$，不是 $n\log n$ | §07.1 |
| `Draw ... how a max-heap is built on A` | 07.2 | 从 $\lfloor n/2\rfloor-1$ 起逐个 sift-down | §07.2 |
| `each figure shows an updated max-heap after deleting a key` | 07.3 | 换尾、减一、根下沉 | §07.3 |
| `illustrate max-heap construction ... Starting from that max-heap` | 07.4 | 两问连写，第二问接第一问的数组 | §07.4 |
| `insert key x` / `delete the maximum` | 07.5 | 末尾上浮 / 根下沉 | §07.5 |
| `priority queue` / `Top-k` / `which structure` | 07.6 | 堆只保证父子偏序 | §07.6 |

## 题型 07.1 建堆的复杂度：为什么是 $\Theta(n)$

### 识别特征

- 题干出现 `best time complexity of building a heap`、`in order of`、`create a heap using the elements`。
- 选项是 $O(n)$、$O(n\log n)$、$O(n^2)$、$O(n^2\log n)$ 这类界，没有具体数组，也不要求画图。
- 也可能是证明题：`show that building a heap takes linear time`。

### 原题

> **来源**：23JA 1(9)（3 分）· PDF p3–4

```text
9) An array consists of n elements. We want to create a heap using the elements. The best
time complexity of building a heap will be in order of
A. O(n*n*logn)
B. O(n*logn)
C. O(n*n)
D. O(n)
```

原卷选项 D 印在下一页页首，与 A–C 分开；抄题时按 A/B/C/D 顺序写全即可。

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer: D. $O(n)$.** A bottom-up build calls sift-down once on every internal node, from the last internal node up to the root. A node of height $h$ moves down at most $h$ levels, and there are at most $n/2^{h+1}$ nodes of height $h$, so the total work is $\sum(h/2^{h+1})\cdot n=O(n)$, not $O(n\log n)$.

### 解题步骤

1. 先判断题目问的是哪一种「建堆」：`build a heap from an array` 是自底向上，`insert the elements one by one` 才是逐个插入。前者 $\Theta(n)$，后者 $O(n\log n)$。本题是前者。
2. 写起点：最后一个非叶结点下标 $i=\lfloor n/2\rfloor-1$，从它开始向下标 0 依次 sift-down。叶结点没有孩子，sift-down 一定不动，所以只处理约 $n/2$ 个结点。
3. 按高度记账，不要按结点记账。高度 $h$ 的结点最多 $\lceil n/2^{h+1}\rceil$ 个；它最多往下走 $h$ 层，每层一次比较加一次交换。
4. 列一张按高度求和的表（下表以 $n$ 为底，忽略取整），把每层代价相加。
5. 用几何级数收口：$\sum_{h\ge 0} h/2^h=2$，所以总代价不超过 $2n$，即 $O(n)$。
6. 补下界：每个元素至少要读一次，$\Omega(n)$，故紧界是 $\Theta(n)$。选择题选 D 即可，证明题要把 $\Theta$ 写出来。

| 高度 $h$ | 结点数上界 | 每个结点最多下沉 | 该层总代价 |
|---|---|---|---|
| $0$（叶） | $n/2$ | $0$ | $0$ |
| $1$ | $n/4$ | $1$ | $n/4$ |
| $2$ | $n/8$ | $2$ | $2n/8=n/4$ |
| $3$ | $n/16$ | $3$ | $3n/16$ |
| $4$ | $n/32$ | $4$ | $4n/32=n/8$ |
| … | … | … | … |
| 合计 | $n$ | — | $\le 2n$ |

表读法：越靠近底部的结点越多，但它们能沉的层数越少；两项相乘后每层都小于 $n/4$，总和被一个常数压住。这正是「按结点算 $n\log n$、按高度算 $n$」的分水岭。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| D. $O(n)$ | 自底向上建堆的紧界是 $\Theta(n)$：结点越多、能沉的层数越少 | 不用 $O(n\log n)$：那是 $n$ 次 insert 的界，比真实代价松 |
| start at $\lfloor n/2\rfloor-1$ | 叶结点没有孩子，sift-down 一定不动，只需处理约 $n/2$ 个内部结点 | 从 $n-1$ 开始会去访问不存在的孩子；从 0 开始则要空跑一半 |
| $\sum h\cdot n/2^{h+1}$ | 按高度记账：高度 $h$ 的结点最多 $n/2^{h+1}$ 个，每个最多沉 $h$ 层 | 不能按「每个结点 $O(\log n)$」乘：那把所有叶也算成 $\log n$，得到错误的 $n\log n$ |
| $\Theta(n)$ 而不是只有 $O(n)$ | 每个元素至少被读一次，$\Omega(n)$ 显然成立 | 只写 $O(n)$ 选择题不扣分，但证明题会被扣掉下界那一半 |

> **验证**：纯求和题，按 CLRS §6.3 的按高度记账逐项相加（$\sum h/2^{h+1}=1$），并用 `_final_work/verify/ch05-07.py` 在两个样例上数出的实际交换次数作侧证：$n=6$ 时 3 次，$n=7$ 时 4 次，都远小于 $n\log n$。

### 易错点

1. 把 build-heap 当成「$n$ 次 insert」→ 选 B（$O(n\log n)$）。防法：题目说 `using the elements` 且没提 `insert one by one`，就按自底向上；只有明确「逐个插入」才答 $n\log n$。
2. 求和时把叶结点也按 $\log n$ 计 → 得到 $n\log n$。防法：叶 $h=0$，代价 0，求和从 $h=1$ 起；先写「叶不计」再动笔。
3. 结点数写成 $n/2^h$ → 求和发散、越算越大。防法：高度 $h$ 的结点数分母指数是 $h+1$，记住「高度从 0 起、分母多一次方」。
4. 只答 $O(n)$ 不答下界 → 证明题丢一半分。防法：最后补一句 Every element must be read at least once, so the bound is tight: $\Theta(n)$.
5. 把堆排序的 $O(n\log n)$ 当成建堆的复杂度 → 两个阶段混了。防法：建堆只做 sift-down，不取堆顶；取堆顶是第二阶段。

### 变体

- 问 `worst-case` → 仍是 $\Theta(n)$。建堆的总工作量与输入排列无关，最坏也在 $2n$ 量级。
- 问 `using repeated insertion` → $O(n\log n)$：$n$ 次 insert，每次 $O(\log n)$。
- 问 `build a min-heap` → 同一套记账，结论不变，只是每次和较小的孩子换。
- 给 $n=1000$ 问「至多多少次交换」→ $\le n=1000$（用 $2n$ 估也可以，但 $n$ 更紧）。
- 问 why not $O(\log n)$ → 至少要读 $n$ 个元素，任何建堆都 $\Omega(n)$。

## 题型 07.2 自底向上建最大堆（22SP 5(1)）

### 识别特征

- 题干是 `Draw a sequence of figures to show how a max-heap is built on A`，给一个长度 6–10 的乱序数组。
- 要求 `sequence of figures`，即每一步一张树图；只写最终数组最多拿一半分。
- 常与 07.3 连出：第一问建堆，第二问在这个堆上做排序。

### 原题

> **来源**：22SP 5(1)（5 分）· PDF p2

```text
5. [10 marks] Given an array of keys A=[4, 8, 6, 9, 11, 1,  12], use HeapSort to sort it:
(1) [5 marks] Draw a sequence of figures to show how a max-heap is built on A.
```

（第 (2) 问归 07.3，题干相同。）

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer.** With zero-based indexing and $n=7$, the last internal node is $\lfloor 7/2\rfloor-1=2$. Sift down indices 2, 1, 0 in that order:

- $i=2$: $6\leftrightarrow 12$ → `[4, 8, 12, 9, 11, 1, 6]`
- $i=1$: $8\leftrightarrow 11$ → `[4, 11, 12, 9, 8, 1, 6]`
- $i=0$: $4\leftrightarrow 12$, then $4\leftrightarrow 6$ → `[12, 11, 6, 9, 8, 1, 4]`

The resulting max-heap is `[12, 11, 6, 9, 8, 1, 4]`.

### 解题步骤

1. 写 $n=7$，标下标 0–6，按层画初始完全二叉树：4 是根，8、6 是第二层，9、11、1、12 是第三层，最后一个结点 12 是 6 的右孩子。

```text
                 4(0)
              /        \
          8(1)          6(2)
         /    \        /    \
      9(3)  11(4)   1(5)   12(6)
```

2. 算起点 $i=\lfloor n/2\rfloor-1=2$，从结点 6 开始。它的孩子是 1 和 12，较大的是 12，且 $12\gt 6$，交换下标 2 与 6：

```text
                 4(0)
              /        \
          8(1)         12(2)   ← 6 与 12 交换
         /    \        /    \
      9(3)  11(4)   1(5)   6(6)
```

3. $i=1$：结点 8 的孩子是 9 和 11，较大的是 11，且 $11\gt 8$，交换下标 1 与 4：

```text
                 4(0)
              /        \
         11(1)         12(2)   ← 8 与 11 交换
         /    \        /    \
      9(3)   8(4)   1(5)   6(6)
```

4. $i=0$：结点 4 的孩子是 11 和 12，较大的是 12，交换下标 0 与 2；4 落到下标 2 后还有孩子 1 和 6，6 更大，再交换下标 2 与 6。这两跳必须都写，少写第二跳就不是堆：

```text
                 12(0)
              /        \
         11(1)          4(2)   ← 4 与 12 交换
         /    \        /    \
      9(3)   8(4)   1(5)   6(6)
```

```text
                 12(0)
              /        \
         11(1)          6(2)   ← 4 与 6 交换（第二跳）
         /    \        /    \
      9(3)   8(4)   1(5)   4(6)
```

5. 收尾：`The resulting max-heap is [12, 11, 6, 9, 8, 1, 4].` 检查每个父结点都不小于两个孩子，六个父子对分别是 (12,11)、(12,6)、(11,9)、(11,8)、(6,1)、(6,4)，全部成立。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $i=2$ 起手 | 最后一个非叶结点是 $\lfloor n/2\rfloor-1$；下标 3–6 是叶，sift 一定不动 | 从 $n-1$ 起手会做四次空操作，还容易访问越界孩子 |
| $6\leftrightarrow 12$ | 只和较大的孩子换；$12\gt 6\gt 1$，换 12 一步到位 | 和较小的 1 换会得到 $[4,8,1,\ldots]$，12 仍埋在下面，根仍小于孙子 |
| $4\leftrightarrow 12$ 后再 $4\leftrightarrow 6$ | sift-down 要沿一条路径走到底，不是换一次就停 | 只换一次得 $[12,11,4,9,8,1,6]$，$4\lt 6$，不满足堆序 |
| 结果写 `[12, 11, 6, 9, 8, 1, 4]` | 建堆只保证父子偏序，兄弟 11 与 6、9 与 8 无需有序 | 不要试图把数组排成整体降序，那是排序不是建堆 |

> **验证**：`_final_work/verify/ch05-07.py` 用同一段 sift-down 模拟，逐步输出 `[4,8,6,9,11,1,12]` → `[4,8,12,…]` → `[4,11,12,…]` → `[12,11,6,9,8,1,4]`，与上表逐行一致；最终数组再逐对检查父子关系，全部满足 $A[\mathrm{parent}]\ge A[i]$。

### 易错点

1. 用 1-based 公式却按 0-based 数组写 → 左孩子算成 $2i$，根的孩子被算成 0 和 1。防法：先在草稿角上写死 $\mathrm{left}=2i+1,\ \mathrm{right}=2i+2,\ \mathrm{parent}=(i-1)/2$，全题只用这一套。
2. 起点写成 $n/2$ → $n=7$ 得 3，从叶结点 9 开始，漏掉 $i=2$ 的 6。防法：写 $\lfloor n/2\rfloor-1$，并用「下标 3–6 是叶」自检。
3. 只换一层就停 → 根 4 与 12 换完后直接收笔，忘了 4 还要和 6 换。防法：每次交换后在草稿上把「当前结点」划掉移到新下标，继续比。
4. 交换后忘了更新当前下标 → 仍拿旧下标 0 去比孩子，重复交换或死循环。防法：写 $i=\mathrm{big}$ 这一行，或在树上用箭头标出下沉路径。
5. 把最小堆的规则套上来（与较小的孩子换）→ 得到 `[1,8,4,…]`，根是最小值，与题目 `max-heap` 相反。防法：先圈出题干的 `max` 再动笔。

### 变体

- 换 $n=6$ 的 `[4, 6, 5, 9, 3, 5]` → 起点 $\lfloor 6/2\rfloor-1=2$，最后一个结点是 5(5)，只能当左孩子（见 07.4）。
- 改问最小堆 → 同一数组的结果是 `[1, 8, 4, 9, 11, 6, 12]`：$i=2$ 时 6 与 1 换，$i=1$ 时 8 已比 9、11 小、不动，$i=0$ 时 4 与 1 换后 4 比 6、12 都小、停。
- 数组长度是 2 的幂 → 树是满的，最后一层没有空缺，画图最省事；长度不是 2 的幂时注意最后一个结点可能是左孩子也可能是右孩子。
- 要求「只写数组不画树」→ 就把上面四个方框里的数组行抄下来，仍是满分步骤。
- 要求「用 1-based 下标」→ 所有下标加 1，公式换成 $2i\ /\ 2i+1\ /\ \lfloor i/2\rfloor$，数组值顺序不变。

## 题型 07.3 从最大堆做升序 HeapSort（22SP 5(2)）

### 识别特征

- 题干出现 `sorted ascendingly by HeapSort`、`after deleting a key`、`each figure shows an updated max-heap`。
- 起点是「已经建好的堆」或上一问的最终数组；不要求你重新建堆。
- 要 $n-1$ 张图，每张图 = 去掉一个结点后的堆 + 右边已经排好的尾部。

### 原题

> **来源**：22SP 5(2)（5 分）· PDF p2

```text
5. [10 marks] Given an array of keys A=[4, 8, 6, 9, 11, 1,  12], use HeapSort to sort it:
(2) [5 marks] Draw a sequence of figures to show how the elements are sorted ascendingly
by HeapSort, such that each figure shows an updated max-heap after deleting a key.
```

（第 (1) 问见 07.2，建堆结果是 `[12, 11, 6, 9, 8, 1, 4]`。）

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer.** Start from the max-heap `[12, 11, 6, 9, 8, 1, 4]`. In each round, swap $A[0]$ with the last active element, decrease the active size by one, and sift the new root down. After $n-1=6$ rounds the array is `[1, 4, 6, 8, 9, 11, 12]`, sorted ascending in place.

### 解题步骤

1. 抄下 07.2 的堆 `[12, 11, 6, 9, 8, 1, 4]`，令活动大小 $n=7$。画图时把 $A[0..n-1]$ 画成树，$A[n..6]$ 写在右边当「已排好」，两者用竖线隔开。
2. 第 1 轮画全：交换堆顶 12 与末尾 4（下标 $0\leftrightarrow 6$），活动大小减到 6；新根 4 与较大的孩子 11 换（$0\leftrightarrow 1$），再与 9 换（$1\leftrightarrow 3$），停在叶。此时活动堆是 `[11, 9, 6, 4, 8, 1]`，尾部是 `[12]`。

```text
                 11(0)
              /        \
          9(1)          6(2)
         /    \        /
      4(3)   8(4)   1(5)

活动堆 A[0..5] = [11, 9, 6, 4, 8, 1]        已排好 A[6] = [12]
```

3. 第 2 轮起照做：交换堆顶与当前末尾（下标 0 与 $n-1$）、$n--$、对新根 sift-down。每轮只在下标 $\lt n$ 的范围内找孩子，已排好的尾部不参与。
4. 六轮的完整账如下，考试时把「活动堆」这一列每行画成一棵树即可；表格里的下沉路径就是画图时箭头要走的路线。

| 轮 | 堆顶 $\leftrightarrow$ 末尾 | 根的下沉路径 | 活动堆（数组） | 已排好（尾部） |
|---|---|---|---|---|
| 1 | $12\leftrightarrow 4$（$0\leftrightarrow 6$） | $4\to 11\to 9$：$0\leftrightarrow 1$，$1\leftrightarrow 3$ | `[11, 9, 6, 4, 8, 1]` | `[12]` |
| 2 | $11\leftrightarrow 1$（$0\leftrightarrow 5$） | $1\to 9\to 8$：$0\leftrightarrow 1$，$1\leftrightarrow 4$ | `[9, 8, 6, 4, 1]` | `[11, 12]` |
| 3 | $9\leftrightarrow 1$（$0\leftrightarrow 4$） | $1\to 8\to 4$：$0\leftrightarrow 1$，$1\leftrightarrow 3$ | `[8, 4, 6, 1]` | `[9, 11, 12]` |
| 4 | $8\leftrightarrow 1$（$0\leftrightarrow 3$） | $1\to 6$：$0\leftrightarrow 2$ | `[6, 4, 1]` | `[8, 9, 11, 12]` |
| 5 | $6\leftrightarrow 1$（$0\leftrightarrow 2$） | $1\to 4$：$0\leftrightarrow 1$ | `[4, 1]` | `[6, 8, 9, 11, 12]` |
| 6 | $4\leftrightarrow 1$（$0\leftrightarrow 1$） | $n=1$，不下沉 | `[1]` | `[4, 6, 8, 9, 11, 12]` |

5. 第 6 轮结束时活动堆只剩一个元素，它自然在 $A[0]$；整个数组就是 `[1, 4, 6, 8, 9, 11, 12]`。
6. 写复杂度：建堆 $\Theta(n)$，$n-1$ 次删除每次 $O(\log n)$，总计 $O(n\log n)$；交换在原地完成，额外空间 $O(1)$（迭代版）；相等键的相对次序会被打乱，所以不稳定（反例见 07.6）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 第 1 轮把 12 放到 $A[6]$ | 升序要求最大值在末尾，而堆顶恰好是最大值 | 不能把 12 放 $A[0]$ 留着，那是降序的写法 |
| 每轮都要 sift-down | 末尾元素被提到根后一般小于孩子，不沉下去就不是堆 | 不能只交换不恢复，下一轮取出的就不是最大值 |
| 每轮 $n--$ | 已排好的尾部不能再参与比较，否则最大值会被换回堆里 | 不能一直用 7 当堆大小，否则第 2 轮会把 12 又换到根 |
| 中间堆写成 `[11,9,6,4,8,1]` | 相等孩子任选一个都合法；本题没有相等兄弟，结果唯一 | 不要因为「9 比 6 大却不在同一棵子树」而怀疑，堆只要求父子有序 |

> **验证**：`_final_work/verify/ch05-07.py` 从 `[12,11,6,9,8,1,4]` 开始，逐轮交换、减一、下沉，输出活动堆 `[11,9,6,4,8,1]` → `[9,8,6,4,1]` → `[8,4,6,1]` → `[6,4,1]` → `[4,1]` → `[1]`，与上表六行完全一致，最终数组 `[1,4,6,8,9,11,12]`。

### 易错点

1. 交换后忘记 $n--$ → 下一轮把刚放好的 12 又换回根，数组永远排不好。防法：把「活动大小」写在数组上方，每轮划掉一格。
2. sift-down 时用 `a.length` 当边界 → 越界或把已排好的尾部搅进堆。防法：函数签名写 `siftDown(a, i, n)`，循环条件一律用 $n$。
3. 画图时把已排好的尾部也画进树 → 图上结点数不减少，老师按「这不是更新后的堆」扣分。防法：树只画活动堆，尾部另起一列写数字。
4. 结果写成降序 → 升序堆排序的尾部是从右往左填最大值，读数组是从左往右，别把「先出来的 12」写在最前面。
5. 说空间是 $O(n)$ → 原地交换只用了几个下标变量；只有递归版 sift 才因调用栈是 $O(\log n)$。防法：写 iterative, in place, $O(1)$ auxiliary。

### 变体

- 要求降序 → 建最小堆，每轮把最小值换到末尾，最后得到从大到小。
- 只要求写数组 → 上表第 4 列就是全部答案，不用画树。
- 只要求前 $k$ 个最大 → 做 $k$ 轮就停，代价 $O(n+k\log n)$；$k$ 远小于 $n$ 时比全排序快。
- 给的是最小堆 → 同样的「换尾、减一、下沉」，结果降序。
- 要求「每一轮后写出堆中元素个数」→ 依次是 6、5、4、3、2、1，与 $n-1$ 轮对应。

## 题型 07.4 20 分连考：建堆 + 堆排序一次写全（A 6）

### 识别特征

- 一道题两问、各 10 分：第一问 `illustrate max-heap construction`，第二问 `Starting from that max-heap, illustrate ascending HeapSort`。
- 关键词 `Starting from that max-heap`——第二问必须用第一问的最终数组，不能自己另建一个堆。
- 全卷唯一一道 20 分的画图操作题，步骤分远多于结果分；只写最终数组通常不超过一半分。

### 原题

> **来源**：A 6(1)(2)（10+10 分）· PDF p6；官方解答 p37–38

```text
Question 6
[20 marks]
(1) [10] Given A = [4, 6, 5, 9, 3, 5], illustrate max-heap construction with a sequence of tree diagrams.
(2) [10] Starting from that max-heap, illustrate ascending HeapSort with a sequence of tree diagrams.
```

### 官方答案

> 官方解答照录（结论与关键推导），完整树图见原卷 p37–38。

**Answer (1).** Bottom-up max-heap construction. Use zero-based indexing. Start at the last internal node, index $\lfloor 6/2\rfloor-1=2$, and sift down toward index 0. A heap may contain equal values. The resulting max-heap is `[9, 6, 5, 4, 3, 5]`. Bottom-up construction takes $\Theta(n)$ time.

**Answer (2).** Exchange the root with the last active heap element, shorten the active heap, and sift down. The official intermediate states are:

- Active heap `[6, 5, 5, 4, 3]`, sorted suffix `[9]`
- Active heap `[5, 4, 5, 3]`, sorted suffix `[6, 9]`
- Active heap `[5, 4, 3]`, sorted suffix `[5, 6, 9]`
- Active heap `[4, 3]`, sorted suffix `[5, 5, 6, 9]`
- Active heap `[3]`, sorted suffix `[4, 5, 5, 6, 9]`

`Answer. [3, 4, 5, 5, 6, 9].` Each extraction costs $O(\log n)$, so HeapSort takes $O(n\log n)$ time and $O(1)$ auxiliary space when implemented iteratively in place. With equal children, either tied maximum may be chosen; intermediate valid heaps can differ.

### 解题步骤

**第一问：建堆（10 分）**

1. 写 $n=6$，标下标 0–5，按层画初始树。注意最后一个结点 5 在下标 5，是结点 5(2) 的**左**孩子，不是右孩子。

```text
                 4(0)
              /        \
           6(1)          5(2)
          /    \        /
       9(3)   3(4)   5(5)
```

2. $i=\lfloor 6/2\rfloor-1=2$：结点 5 与孩子 5 相等，最大堆允许相等，不交换。这一步要写出来并注明「already valid」，否则会丢步骤分。

```text
i = 2:  A = [4, 6, 5, 9, 3, 5]        （5 ≥ 5，不动）
                 4(0)
              /        \
           6(1)          5(2)
          /    \        /
       9(3)   3(4)   5(5)
```

3. $i=1$：结点 6 的孩子是 9 和 3，9 更大，交换下标 1 与 3。

```text
i = 1:  A = [4, 9, 5, 6, 3, 5]        （6 与 9 交换）
                 4(0)
              /        \
           9(1)          5(2)
          /    \        /
       6(3)   3(4)   5(5)
```

4. $i=0$：结点 4 的孩子是 9 和 5，9 更大，交换下标 0 与 1；4 落到下标 1 后孩子是 6 和 3，6 更大，再交换下标 1 与 3。

```text
i = 0:  A = [9, 4, 5, 6, 3, 5]        （4 与 9 交换）
                 9(0)
              /        \
           4(1)          5(2)
          /    \        /
       6(3)   3(4)   5(5)
```

```text
        A = [9, 6, 5, 4, 3, 5]        （4 与 6 交换，第二跳）
                 9(0)
              /        \
           6(1)          5(2)
          /    \        /
       4(3)   3(4)   5(5)
```

5. 收尾：The resulting max-heap is `[9, 6, 5, 4, 3, 5]`. Bottom-up construction takes $\Theta(n)$ time. 两个 5 分别在下标 2 和 5，不是父子关系，重复键合法。

**第二问：堆排序（10 分）**

6. 从 `[9, 6, 5, 4, 3, 5]` 出发，$n=6$。每轮三件事：交换 $A[0]$ 与 $A[n-1]$、$n--$、对新根 sift-down。第 1 轮画全：

```text
交换 9 与 5（0↔5）→ [5, 6, 5, 4, 3 | 9]，新根 5 与 6 换（0↔1）

                 6(0)
              /        \
           5(1)          5(2)
          /    \
       4(3)   3(4)

活动堆 [6, 5, 5, 4, 3]              已排好 [9]
```

7. 余下四轮照上表推进，每轮在图上把「活动堆」少画一个结点，右边多写一个已排好的数。相等孩子任选一个都合法；官方第 2 轮选了左孩子 5，所以得到 `[5, 4, 5, 3]`。
8. 最后一轮 $n=1$，活动堆只剩 `[3]`，数组为 `[3, 4, 5, 5, 6, 9]`。写 `Answer. [3, 4, 5, 5, 6, 9].` 与复杂度。

| 轮 | 堆顶 $\leftrightarrow$ 末尾 | 根的下沉路径 | 活动堆 | 已排好（尾部） |
|---|---|---|---|---|
| 1 | $9\leftrightarrow 5$（$0\leftrightarrow 5$） | $5\to 6$：$0\leftrightarrow 1$ | `[6, 5, 5, 4, 3]` | `[9]` |
| 2 | $6\leftrightarrow 3$（$0\leftrightarrow 4$） | $3\to 5\to 4$：$0\leftrightarrow 1$，$1\leftrightarrow 3$ | `[5, 4, 5, 3]` | `[6, 9]` |
| 3 | $5\leftrightarrow 3$（$0\leftrightarrow 3$） | $3\to 5$：$0\leftrightarrow 2$ | `[5, 4, 3]` | `[5, 6, 9]` |
| 4 | $5\leftrightarrow 3$（$0\leftrightarrow 2$） | $3\to 4$：$0\leftrightarrow 1$ | `[4, 3]` | `[5, 5, 6, 9]` |
| 5 | $4\leftrightarrow 3$（$0\leftrightarrow 1$） | $n=1$，不下沉 | `[3]` | `[4, 5, 5, 6, 9]` |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `[9, 6, 5, 4, 3, 5]` 里有两个 5 | 堆允许重复键，只要求父 $\ge$ 子；下标 2 的 5 与下标 5 的 5 是祖孙关系，不是父子 | 不要因为重复就以为建错、把其中一个改掉 |
| `sift-down(1)` 交换 6 与 9 后停在下标 3 | 9 换上来后，原 6 落到下标 3，没有孩子，sift 结束 | 若继续「下沉」会访问下标 7、8，越界 |
| 第 2 轮活动堆 `[5, 4, 5, 3]` | 两个 5 相等，官方选左孩子；选右孩子得 `[5, 5, 3, 4]`，同样合法 | 中间堆不唯一，但最终升序唯一，不要因为和别人不一样就改答案 |
| $O(1)$ auxiliary space | 原地交换，只用常数个下标变量 | 不要写 $O(n)$，那是归并排序的辅助数组 |
| 第二问从 `[9, 6, 5, 4, 3, 5]` 开始 | `Starting from that max-heap` 把两问绑在一起 | 不能重新建一个堆，否则第二问的每一轮都对不上第一问 |

> **验证**：`_final_work/verify/ch05-07.py` 对 A 6 的输入跑出建堆 3 次交换（$i=2$ 零次、$i=1$ 一次、$i=0$ 两次），排序 5 轮的活动堆 `[6,5,5,4,3]` → `[5,4,5,3]` → `[5,4,3]` → `[4,3]` → `[3]`，与官方解答 p37–38 逐行一致，最终 `[3,4,5,5,6,9]`。

### 易错点

1. 用 1-based 起点 $n/2=3$ → 从下标 3 的 9 开始，漏掉 $i=2$ 的结点 5；虽然本题 $i=2$ 不需要交换，但步骤分没了。防法：起点只在草稿上算一次 $\lfloor 6/2\rfloor-1=2$，全题照抄。
2. sift-down(0) 只换一次 → 停在 `[9, 4, 5, 6, 3, 5]`，$4\lt 6$，不是堆。防法：换完把当前下标改成被换下去的位置，继续比，直到没有孩子比它大。
3. 排序阶段忘记缩小活动堆 → 把已排好的 9 又拿来当孩子比较，第二轮就把 9 换回根。防法：每轮在数组上方写当前 n，并用竖线把尾部隔开。
4. 尾部顺序写反 → 第一个被取出的是最大值 9，应放在最右端；从右往左读才是升序。防法：把「已排好」写在数组右侧，不要写在左侧。
5. 画树时把下标 5 的结点画成 5(2) 的右孩子 → $n=6$ 时最后一个结点是左孩子，画错会让整棵树的形状不对。防法：先数「最后一层有几个结点」，6 个结点时最后一层有 3 个，分别是下标 3、4、5。

### 变体

- 要求降序 → 建最小堆，每轮把最小值换到末尾；步骤完全对称，只是每次和「较小的孩子」换。
- 只要求写数组序列 → 用上面两张表的「活动堆」列，第二问再加「已排好」列。
- 加问「两个阶段各多少时间」→ 建堆 $\Theta(n)$，排序 $O(n\log n)$，总 $O(n\log n)$；不要写 $\theta(n\log n)$ 的建堆。
- 加问「是否稳定」→ 否，反例见 07.6 的 `[2a, 2b, 1]`。
- 换成 7 个元素 → 起点仍是 2，但最后一层有 4 个结点，画树时多一个右孩子（22SP 5 就是这种）。

## 题型 07.5 堆的插入与删除最大值（扩展）

### 识别特征

- 题干出现 `insert key x`、`delete the maximum`、`show the array after each operation`、`sift-up`。
- 给的是一个已经合法的堆，只问一次或两次操作后的数组，不要求整棵树的每一轮。
- 本章真题没有单独考插入，但 22SP 5(2) 的 `deleting a key` 就是 deleteMax，动作与本节完全一样。

### 原题

> **来源**：扩展题型（无真题）；题干按 22SP 5(2) 的 deleteMax 定义与 CLRS §6.5 自拟，用于覆盖考纲中的插入 / 删除操作。

```text
Given the max-heap A = [12, 11, 6, 9, 8, 1, 4] with zero-based indexing.
(a) [5] Insert key 10. Show the array after the insertion and after every swap of the sift-up.
(b) [5] Starting from the heap in (a), delete the maximum twice. Show the array after each deletion.
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer (a).** Append 10 at index 7: `[12, 11, 6, 9, 8, 1, 4, 10]`. Its parent is index 3 with value 9; since $10\gt 9$, swap: `[12, 11, 6, 10, 8, 1, 4, 9]`. Its new parent is index 1 with value 11; since $10\lt 11$, stop. Final: `[12, 11, 6, 10, 8, 1, 4, 9]`.

**Answer (b).** First deletion: `[11, 10, 6, 9, 8, 1, 4]` (12 removed). Second deletion: `[10, 9, 6, 4, 8, 1]` (11 removed).

### 解题步骤

1. 插入：先把新键放到数组末尾 $A[n]$，$n++$。画树时它是最后一个叶子的下一个位置，仍满足完全二叉树。
2. sift-up：只和**直系父** $A[\lfloor(i-1)/2\rfloor]$ 比；比父大就交换，$i$ 改成父的下标，继续；比父小或到根就停。不要和兄弟或孩子比。
3. 删除最大值：记下 $A[0]$；把末尾元素 $A[n-1]$ 提到根；$n--$；对根 sift-down。原地版把被删的最大值留在刚空出的 $A[n]$，尾部自然形成升序。
4. 每做一次交换写一行数组；题目说 `after every swap` 就一次不漏，没说就写到「稳定为止」。
5. 复杂度：插入与删除都只走一条从根到叶（或叶到根）的路径，长度是堆高 $\lfloor\log_2 n\rfloor$，所以都是 $O(\log n)$；取堆顶 `peek` 是 $O(1)$。

| 操作 | 数组 | 说明 |
|---|---|---|
| 初始 | `[12, 11, 6, 9, 8, 1, 4]` | 合法最大堆 |
| insert 10（放末尾） | `[12, 11, 6, 9, 8, 1, 4, 10]` | 新结点在下标 7，父是下标 3 |
| sift-up 第一次交换 | `[12, 11, 6, 10, 8, 1, 4, 9]` | $10\gt 9$，交换 $7\leftrightarrow 3$ |
| sift-up 停止 | `[12, 11, 6, 10, 8, 1, 4, 9]` | $10\lt 11$，停 |
| deleteMax 第一次 | `[11, 10, 6, 9, 8, 1, 4 \| 12]` | 末尾 4 提到根，下沉 $0\to 1\to 3$ |
| deleteMax 第二次 | `[10, 9, 6, 4, 8, 1 \| 11, 12]` | 末尾 1 提到根，下沉 $0\to 1\to 3$ |

背这段就够（下标全部 0-based，边界用当前堆大小 $n$）：

```java
void siftDown(int[] a, int i, int n) {          // n = 当前堆大小
    while (true) {
        int l = 2 * i + 1, r = 2 * i + 2, big = i;
        if (l < n && a[l] > a[big]) big = l;
        if (r < n && a[r] > a[big]) big = r;
        if (big == i) return;                   // 已比两个孩子都大
        int t = a[i]; a[i] = a[big]; a[big] = t;
        i = big;                                // 跟着元素往下走
    }
}

void siftUp(int[] a, int i) {                    // 新元素在下标 i
    while (i > 0 && a[i] > a[(i - 1) / 2]) {
        int p = (i - 1) / 2;
        int t = a[i]; a[i] = a[p]; a[p] = t;
        i = p;
    }
}
```

6. deleteMax 的两次下沉细节：第一次根变成 4，与 11 换（$0\leftrightarrow 1$），再与 10 换（$1\leftrightarrow 3$），停在下标 3；第二次根变成 1，与 10 换（$0\leftrightarrow 1$），再与 9 换（$1\leftrightarrow 3$），停在下标 3。两次都正好走满树高。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 插入只换一次就停 | 10 的父是 9，换；新父是 11，$10\lt 11$，停 | sift-up 只沿祖先链走，不能和兄弟或孩子比，否则会破坏别的分支 |
| 删除后 `[11, 10, 6, 9, 8, 1, 4]` | 末尾 4 补到根，再与较大的孩子 11、10 依次交换 | 不能直接把根删掉留空洞，完全二叉树不允许中间缺结点 |
| 第二次删除的活动大小是 6 | 尾部 12 已排好，不参与下沉 | 边界是当前 $n$，不是 `a.length`，否则 12 会被换回堆 |
| 插入 / 删除都 $O(\log n)$ | 只走一条根—叶路径，长度 $\lfloor\log_2 n\rfloor$ | 不是 $O(1)$：可能要换到根；也不是 $O(n)$：不走整棵树 |

> **验证**：自拟题，按 CLRS §6.5 的 MAX-HEAP-INSERT 与 HEAP-EXTRACT-MAX 逐行对照，数组状态手算两遍；插入 1 次交换、两次删除各 2 次交换，均不超过堆高 3，可用 `_final_work/verify/ch05-07.py` 里的同一个 `siftDown` 规则复核。

### 易错点

1. 插入后拿新键和根比 → 应和直系父比。防法：先算 $p=(i-1)/2$，只跟 $A[p]$ 比。
2. 删除后把末尾元素直接丢掉 → 数组少一个元素，堆也不再是完全二叉树。防法：先把末尾提到根，再 $n--$，最后才把被删元素写到 $A[n]$。
3. sift-down 用 `a.length` 当边界 → 已删除的 12 又被当成孩子换回来。防法：函数第三参数写 $n$，所有 $l\lt n$、$r\lt n$。
4. 父下标算成 $i/2$（1-based 习惯）→ 0-based 下应为 $(i-1)/2$；例如 $i=4$ 的父是 1，套 $i/2$ 会算成 2；$i=6$ 的父是 2，套 $i/2$ 会算成 3。防法：写死 $(i - 1) / 2$ 并用 $2p+1\le i\le 2p+2$ 自检。
5. 删除最大值后忘记「谁被删了」→ 题目问 `delete the maximum twice`，要写出第一次删的是 12、第二次是 11。防法：每次在草稿角上记 $\mathrm{removed}=12$。

### 变体

- 插入到最小堆 → 父更大才换，其余相同。
- `decrease-key` / `increase-key`（Dijkstra 用）→ 改完值后，变大就 sift-up，变小就 sift-down。
- 给 1-based 数组 → 先整体减 1 再套公式；或者直接用 $2i\ /\ 2i+1\ /\ \lfloor i/2\rfloor$，两套不要混。
- 删除任意元素 → 先 $O(n)$ 找到下标，再把它换到末尾（或根）按删除处理，总 $O(n)$。
- 问「用逐个插入建堆的复杂度」→ $n$ 次 insert，每次 $O(\log n)$，共 $O(n\log n)$，与 07.1 的自底向上 $\Theta(n)$ 对照记。

## 题型 07.6 优先队列、Top-k 与堆 vs BST（扩展）

### 识别特征

- 题干出现 `priority queue`、`top-k`、`k largest`、`compare with BST`、`stable`。
- 一般不给数组、不要求画树，只要求「选结构 + 说复杂度 + 给理由」，是本章唯一偏设计而非手算的题型。
- 本章真题未直接考，但 23JA 1(9)、A 6 的复杂度问法都以「堆为什么快」为背景，答这类题正好把前面几节串起来。

### 原题

> **来源**：扩展题型（无真题）；按 CLRS §6.5 优先队列、§6.4 HeapSort 性质与常见 Top-k 面试题自拟，用于覆盖考纲中的「优先队列应用 / 堆与 BST 的对比」。

```text
Question [10 marks]
(a) [4] Compare four priority-queue implementations (unsorted array, sorted array, binary heap, balanced BST) on insert, find-max and delete-max.
(b) [4] Given a stream of n numbers and an integer k, design an O(n log k) algorithm that outputs the k largest numbers, and explain why a min-heap of size k is used.
(c) [2] HeapSort is not stable. Give a counterexample with three elements and explain.
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer (a).**

| Implementation | insert | find-max | delete-max |
|---|---|---|---|
| unsorted array | $O(1)$ | $O(n)$ | $O(n)$ |
| sorted array | $O(n)$ | $O(1)$ | $O(1)$ |
| binary heap | $O(\log n)$ | $O(1)$ | $O(\log n)$ |
| balanced BST | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ |

A binary heap is the best general-purpose choice: `find-max` is $O(1)$, and both updates are $O(\log n)$ with an array and no pointers.

**Answer (b).** Maintain a **min**-heap of size $k$. For each incoming $x$: if the heap has fewer than $k$ elements, insert $x$; otherwise, if $x\gt$ heap top, replace the top with $x$ and sift down. Each insertion or replacement costs $O(\log k)$, so the total is $O(n\log k)$ time and $O(k)$ extra space. The min-heap keeps exactly the $k$ largest values seen so far, and its root is the smallest of them; any $x$ not larger than the root cannot belong to the top $k$.

**Answer (c).** Take $A=$ `[2a, 2b, 1]`, where 2a and 2b are equal keys and 2a comes first. It is already a valid max-heap. The first extraction swaps 2a with 1, and sift-down moves 2b to the root: `[2b, 1 | 2a]`. The second extraction gives `[1 | 2b, 2a]`. The final order is `[1, 2b, 2a]`, so the two equal keys are reversed and HeapSort is not stable.

### 解题步骤

1. (a) 先列「操作 $\times$ 实现」表，每个格子只填大 O。判断依据：数组能不能随机访问、最大值在不在端点、插入后要不要保持有序。
2. (a) 用一句话给结论：`A binary heap is the best general-purpose choice`，并给理由——取最大 $O(1)$、更新 $O(\log n)$、数组实现无指针开销。
3. (b) 先说「维护大小为 $k$ 的**最小**堆」，再说三步循环：不满 $k$ 就插；满了且 $x\gt$ 堆顶就替换堆顶再 sift-down；否则丢弃。
4. (b) 算复杂度：每个元素最多一次 $O(\log k)$ 操作，共 $n$ 个，所以 $O(n\log k)$；堆里始终只有 $k$ 个元素，额外空间 $O(k)$。对比「全部排序再取前 $k$」是 $O(n\log n)$，$k\ll n$ 时堆更优。
5. (b) 解释为什么是最小堆而不是最大堆：堆顶要是「当前 k 个最大数里最小的那个」，它才是淘汰门槛；用最大堆会把最大的挡在堆顶，新来的小数无法判断该不该进。
6. (c) 构造三元素反例，逐轮写出数组：`[2a, 2b, 1]` → `[2b, 1 | 2a]` → `[1 | 2b, 2a]`，指出 2a 原本在 2b 前面，排完却在后面。

| 方案 | 时间 | 额外空间 | 适用 |
|---|---|---|---|
| 全部排序后取前 $k$ | $O(n\log n)$ | $O(1)$ 或 $O(n)$ | $n$ 不大、还要整体有序 |
| 大小为 $k$ 的最小堆 | $O(n\log k)$ | $O(k)$ | 流式输入、$k\ll n$ |
| 快速选择 quickselect | 平均 $O(n)$ | $O(1)$ | 数据可全部放入内存、允许最坏 $O(n^2)$ |
| 计数 / 桶（值域小） | $O(n+V)$ | $O(V)$ | 键是有限范围整数 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 二叉堆 `find-max` 是 $O(1)$ | 最大值固定在 $A[0]$，取它不破坏结构 | BST 的 maximum 要一路向右走，$O(\log n)$ |
| Top-k 用**最小**堆 | 堆顶是当前 $k$ 个最大数的最小者，是淘汰门槛 | 用最大堆时堆顶是最大值，新元素永远比它小，没法筛选 |
| 总复杂度 $O(n\log k)$ 不是 $O(n\log n)$ | 堆大小固定为 $k$，每次操作只花 $O(\log k)$ | 全部入堆再取 $k$ 次是 $O(n\log n)$，浪费 |
| `[2a, 2b, 1]` 排成 `[1, 2b, 2a]` | 堆排序靠「根与末尾远距离交换」，相等键的相对次序会被打乱 | 插入排序、归并排序只做相邻或分段合并，能保持稳定 |

> **验证**：自拟题，无官方答案；表内复杂度按 CLRS 第 6 章与第 12 章结论核对，Top-k 与反例手算两遍。反例可写成 5 行脚本用本章的 `siftDown` 复核，结果应为 `[1, 2b, 2a]`。

### 易错点

1. Top-k 说成「维护最大堆」→ 堆顶变成最大值，新元素全被挡在外面。防法：记「要留最大的 k 个，就用最小堆当门槛」。
2. 复杂度写成 $O(n\log n)$ → 没利用「堆大小固定为 $k$」。防法：把每次操作的代价写成 $\log$（堆大小），堆大小是 $k$ 不是 $n$。
3. 有序数组的 delete-max 写成 $O(n)$ → 若最大值放在数组末尾，删除是 $O(1)$；但插入仍 $O(n)$，因为要挪位置。防法：先约定最大值放哪一端，再判断。
4. 说「堆排序稳定，因为相等元素不交换」→ 错，sift-down 会把远处的相等键跨过彼此。防法：背三元素反例，考场直接写。
5. 把「堆是完全二叉树」当成「堆是 BST」→ 堆只保证父子有序，左右子树之间没有大小关系。防法：找任意值在堆里只能 $O(n)$ 扫，BST 才 $O(\log n)$。

### 变体

- 求第 $k$ 大（只要一个数）→ 维护大小为 $k$ 的最小堆，最后返回堆顶，$O(n\log k)$ / $O(k)$。
- 求中位数（数据流）→ 一个大顶堆存较小一半、一个小顶堆存较大一半，保持两堆大小差 $\le 1$，每次 $O(\log n)$。
- 合并 $k$ 个有序链表 → 大小为 $k$ 的最小堆存各链表当前头，每次取最小再补一个，$O(N\log k)$。
- 问「为什么 Dijkstra 用堆而不用 BST」→ 只需取最小与 decrease-key，堆常数更小、数组实现更省空间。
- 问「堆能不能替代 BST」→ 不能：堆不支持查找任意值、前驱后继、范围查询与有序遍历。
