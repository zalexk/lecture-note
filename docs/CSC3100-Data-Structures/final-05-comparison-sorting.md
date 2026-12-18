---
title: 05 比较排序（Comparison Sorting）
---

# 05 比较排序

> **真题分布**：23JA 1(2)（3 分，p2）、22SU 1(2)（2 分，p1）、22SU 4（5 分，p3）、H 1(2)(3)(4)（各 2 分，p7）、C 1(2)(4)(5)（各 2 分，p16）、D 1(9)（3 分，p20）、E 1(8)（3 分，p23）、F 1(1)（2 分，p26）、G 1(4)（3 分，p30）—— 共 13 题 33 分
> **考频**：★★★★★（11 套卷里 8 套出现；Q1 一次占 1–3 空，2022 SU 还出过 5 分的归并打印顺序题）

> **一句话**：卷面只问三件事——给你一个具体数组，某算法跑起来比较几次、打印什么顺序、pivot 落在哪；或者反过来，给你一条性质（保证 $n\log n$、最省空间、已排序最快），让你从四五个排序里挑一个。

## 这个课题在考什么

「比较排序」在卷面上从不以「请写出归并排序」的形式出现。11 套卷里它出现 8 次，其中 7 次是 Q1 的 2–3 分单选，只有 2022 SU 第 4 题用 5 分让你跟踪一段带打印语句的归并代码。换句话说，这一章考的是「给你一个具体数组，你能不能把某个算法在它上面的行为数出来」。

正向问法（模拟）：给数组，问一趟划分后的 pivot、问 8 行打印的先后、问比较次数。反向问法（选型）：给一条性质（保证 $n\log n$、最省辅助空间、已排序时最快、最后一趟等价于谁），让你从四五个排序里挑。两种问法共用同一张表——最好 / 平均 / 最坏 / 空间 / 稳定性。

分值低但密度高。H 和 C 两张卷各在 Q1 连出 3 空（6 分），错一空就掉 2 分；22SU 的 5 分题一旦排错一个字母，后面 7 个空会连带全错。这一章的性价比在于：背一张 8 行 6 列的表，能覆盖 13 道题里的 11 道。

为什么考：排序是第一个「同一问题有多种算法、复杂度各不相同」的载体。比较下界 $\Omega(n\log n)$ 是全课程唯一一次证明「不可能更快」；归并的递归树是第 01 章递归式的现成实例；稳定性在后面 Kruskal 按边权排序、以及多关键字排序里会再用到。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Which algorithm guarantees / runs fastest / needs most comparisons | 在复杂度矩阵里定位一格 | 2–3 |
| What are the best-case and worst-case time complexities of X | 背两格，注意选项字母位置 | 2–3 |
| How many comparisons does X make on an already sorted array | 按标准实现数比较次数 | 2 |
| Give the order in which these lines appear（归并打印） | 模拟递归调用顺序 | 5 |
| Which statement is correct（一趟划分后判 pivot） | 用划分不变量逐位验证 | 2 |
| Largest auxiliary space / final pass of ShellSort | 记实现细节 | 2–3 |

**与其它章节的接口**：递归式与 $\Theta$ 的读法见 [第 01 章](final-01-complexity-and-recursion.md)；计数 / 基数 / 桶排序是本章下界的反面（不靠比较，能破 $n\log n$），见 [第 06 章](final-06-linear-time-sorting.md)；堆排序的建堆与取堆顶见 [第 07 章](final-07-heap-and-heapsort.md)；BST 的中序遍历天然有序、tree sort 的最坏退化见 [第 09 章](final-09-binary-search-tree.md)；Kruskal 要先按边权排序，同权边的相对次序由稳定性保证，见 [第 13 章](final-13-minimum-spanning-tree.md)。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 比较排序 comparison sort | 只靠成对比较 $\lt$、$=$、$\gt$ 决定次序，不利用 key 的进制或取值范围 | 判断某算法是否受 $\Omega(n\log n)$ 下界约束 |
| 2 | 决策树 decision tree | 每个内部结点一次比较，每个叶子一个排列；$n$ 个元素有 $n!$ 个叶子 | 证下界：树高 $h\ge \log_2(n!)=\Omega(n\log n)$ |
| 3 | 逆序对 inversion | 满足 $i\lt j$ 且 $a[i]\gt a[j]$ 的下标对 | 插入排序的移动次数、冒泡的交换次数都等于逆序对数 |
| 4 | 稳定性 stable | 相等键在排序后保持原有相对次序 | 多关键字排序、Kruskal 同权边 |
| 5 | 原地 in-place | 额外空间 $O(1)$，不计递归栈与输出 | 区分归并（$\Theta(n)$）与快排（$O(\log n)$ 栈） |
| 6 | 冒泡排序 bubble sort | 每趟相邻比较，把当前最大值送到末尾；带 flag 可提前停 | 问「已排序输入的趟数与交换次数」 |
| 7 | 插入排序 insertion sort | 维护前缀有序，把 $a[j]$ 插到合适位置；最好 $n-1$ 次比较 | 「已排序 / 近乎有序最快」的标准答案 |
| 8 | 选择排序 selection sort | 每趟从未排序区选最小，与区首交换 | 比较次数恒 $n(n-1)/2$，与输入无关 |
| 9 | 归并排序 merge sort | 分半递归，merge 两段有序；$T(n)=2T(n/2)+\Theta(n)$ | 唯一稳定的 $n\log n$；打印顺序题 |
| 10 | 快速排序 quicksort | partition 后 pivot 就位，再递归两段 | 判 pivot、问最好 / 最坏 |
| 11 | Shell 排序 | 按增量 $h$ 做 $h$-排序，逐步缩到 $h=1$ | 最后一趟 $\equiv$ 插入排序 |
| 12 | 堆排序 heapsort | 建最大堆 $O(n)$，反复取堆顶 $O(\log n)$ | 「保证 $n\log n$ 且原地」的唯一选择 |

**比较次数不等于交换次数。** 选择排序是最典型的例子：不管输入什么，比较恒为 $n(n-1)/2$ 次，但交换最多 $n-1$ 次；已排序数组上它一次也不交换，却仍然比较 $n(n-1)/2$ 次。C 1(4) 考的就是这一点，别把「没交换」当成「没比较」。

**最好、最坏、与输入无关是三件事。** 归并的最好 = 最坏 = $\Theta(n\log n)$，因为它总在 mid 处对半分；插入的最好 $\Theta(n)$、最坏 $\Theta(n^2)$；快排最好 $\Theta(n\log n)$、最坏 $\Theta(n^2)$；选择三种情况都是 $\Theta(n^2)$。题干里出现 guarantee、worst-case，就把「平均」那一列遮住。

**空间要把递归栈算进去。** 快排的额外空间不是 $O(1)$，而是 $O(\log n)$（期望递归深度），最坏 $O(n)$；归并的 aux 数组是 $\Theta(n)$；链表归并不需要 aux 数组，只要 $O(\log n)$ 栈。H 1(4) 问「辅助空间最大」，答案落在归并上。

**稳定性看「相等时怎么处理」。** 冒泡只在 $a[j]\gt a[j+1]$ 时交换；插入只在 $a[j-1]\gt \text{key}$ 时后移；归并 merge 时相等取左段——这三条保证了稳定。选择排序把最小值远距离换到前面，快排 partition 也做远距离交换，所以都不稳定；堆排同样不稳定。

> **本章口诀**：要保证选归并，要原地选堆排，已排序选插入，比次数选选择，比空间选归并，Shell 收尾是插入。

## 一条通式与一张归纳表

**通式（做题流程）**：1. 圈限定词——guarantee / worst / average / already sorted / in-place / auxiliary；2. 把数组抄下来标下标，按该算法的**真实实现**跑一遍，边跑边记「比较、交换、打印、区间」；3. 用公式核对总量（$n(n-1)/2$、$n-1$、$n\lceil\log_2 n\rceil$、$n!$）；4. 回选项，注意同一答案在不同卷的字母位置不同。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| guarantee … no worse than $n\log n$ | 05.1 | 只有归并（和堆排）能保证 | §05.1 |
| just finished the first partitioning … which statement is correct | 05.2 | 逐位验证「左全 $\le$ pivot $\le$ 右全」 | §05.2 |
| give the order in which these lines appear | 05.3 | 打印在 merge 之后 → 后序，共 $n-1$ 行 | §05.3 |
| which needs the largest number of comparisons（已排序输入） | 05.4 | 先固定实现，再逐个计数 | §05.4 |
| which runs in $O(N)$ / runs fastest（已排序输入） | 05.5 | 插入排序（带 flag 冒泡并列） | §05.5 |
| how many comparisons … already sorted array | 05.6 | 选择恒 $n(n-1)/2$；插入 $n-1$ | §05.6 |
| best-case and worst-case … QuickSort / MergeSort | 05.7 | 快排 $n\log n$ 与 $n^2$；归并两边都 $n\log n$ | §05.7 |
| largest auxiliary space / final pass of ShellSort | 05.8 | 归并 $\Theta(n)$；$\text{gap}=1$ 就是插入 | §05.8 |

**比较排序速查矩阵（背这一张）**：

| 算法 | 最好 | 平均 | 最坏 | 额外空间 | 稳定 | 原地 | 一句话记忆 |
|---|---|---|---|---|---|---|---|
| 冒泡（无 flag） | $n^2$ | $n^2$ | $n^2$ | $O(1)$ | 是 | 是 | 每趟把最大冒到末尾 |
| 冒泡（带 flag） | $n$ | $n^2$ | $n^2$ | $O(1)$ | 是 | 是 | 已排序一趟就停 |
| 插入 | $n$ | $n^2$ | $n^2$ | $O(1)$ | 是 | 是 | 前缀有序，移动数 = 逆序对 |
| 选择 | $n^2$ | $n^2$ | $n^2$ | $O(1)$ | 否 | 是 | 比较次数与输入无关 |
| 归并（自顶向下） | $n\log n$ | $n\log n$ | $n\log n$ | $\Theta(n)$ | 是 | 否 | 分半 + merge |
| 快排（首 / 尾 pivot） | $n\log n$ | $n\log n$ | $n^2$ | $O(\log n)$ 栈 | 否 | 是 | 划分越偏越慢 |
| 堆排 | $n\log n$ | $n\log n$ | $n\log n$ | $O(1)$ | 否 | 是 | 建堆 $O(n)$，取顶 $O(\log n)$ |
| Shell（$n/2$ 增量） | $n\log n$ | 依赖增量 | $n^2$ | $O(1)$ | 否 | 是 | 最后一趟 $\text{gap}=1$ 即插入 |

矩阵里「最好」一列只有插入排序和带 flag 的冒泡是 $n$，其余比较排序的最好情况都到不了线性。这一格是 H 1(3)、F 1(1) 的全部考点。

## 题型 05.1 谁能在最坏情况下保证 $n\log n$

### 识别特征

- 题干出现 `guarantee`、`no worse than`、`worst-case`、`at most`，问的是**上界保证**，不是平均表现。
- 给的 key 往往带干扰：9 位学号、长字符串、$[0, 100]$ 的整数——目的是引你去想基数 / 计数排序，但选项里没有。
- 选项常把归并、快排、插入、选择混在一起，另加一个 `Either … or …` 与一个 `None of these`。

### 原题

> **来源**：23JA 1(2)（3 分）· PDF p2

2) Suppose we need to sort a list of student records in ascending order, using the student ID number (a 9-digit number) as the key (i.e., sort the records by student ID number). If we need to guarantee that the running time will be no worse than $n\log n$, which sorting methods could we use?

A. mergesort
B. quicksort
C. insertion sort
D. Either mergesort or quicksort
E. None of these sorting algorithms guarantee a worst-case performance of $n\log n$ or better

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**A. mergesort.** Merge sort always splits at the midpoint, so every input yields $\lceil\log_2 n\rceil$ levels of $\Theta(n)$ merging and the worst case is $\Theta(n\log n)$. Quicksort and insertion sort both degrade to $\Theta(n^2)$.

### 解题步骤

1. 圈 `guarantee` 与 `no worse than`，把题干压成一句：找一个最坏 $\le n\log n$ 的排序。
2. 默写四行最坏复杂度：归并 $n\log n$、堆排 $n\log n$、快排 $n^2$、插入 $n^2$、选择 $n^2$。
3. 用 $n=8$ 做一次数量级核对，别只背结论：

| 算法（$n=8$） | 最坏比较次数 | 是否 $\le n\log_2 n=24$ |
|---|---|---|
| 归并 | 17（每层至多 8 次，共 3 层；精确最坏 $8\cdot 3-8+1=17$） | 是 |
| 快排（首元素 pivot，输入升序） | $7+6+5+4+3+2+1+0=28$ | 否 |
| 插入（输入逆序） | 28 | 否 |
| 选择 | 28 | 否 |

4. 排 D：D 说快排也行，但升序输入加首元素 pivot 就是 28 次，反例一个就够。
5. 排 E：归并已经做到，E 不成立。
6. 处理 9 位学号：基数排序 $O(9n)$ 确实是线性，但（a）不在选项里，（b）题目问的是比较排序的最坏界，比较模型下界 $\Omega(n\log n)$ 与 key 的进制无关。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `A. mergesort` | 归并的划分点固定在 mid，递归深度恒为 $\lceil\log_2 n\rceil$，与输入无关 | 快排的划分点由 pivot 决定，遇到极端 pivot 会退化成一条链 |
| $28\gt 24$ | 快排最坏是 $n(n-1)/2$ 次比较，渐进 $n^2$ | 不能拿快排「平均 $n\log n$」当保证 |
| 不选 D | `Either A or B` 要求两者都满足 | 只要一个反例（升序输入）就能否掉 D |
| 9 位学号不影响答案 | 比较模型下界 $\Omega(n\log n)$ 与 key 的进制、范围无关 | 基数排序不是比较排序，且不在选项内 |

> **验证**：按最坏比较次数公式手算 $n=8$：归并 17、快排首枢轴 28、插入逆序 28、选择 28；与选项逐条对照，只有 A 的界不超过 $n\log n$。

### 易错点

1. 把「平均 $n\log n$」当成「保证 $n\log n$」→ 选 D。防：`guarantee` 与 `worst` 同时出现时，快排一律出局。
2. 看到 9 位学号就选基数排序 → 选项里没有；即便有，也要先看清题目问的是不是比较排序。
3. 忘记堆排也能保证 → 本题选项没给，但变体里会加进来，答案是「归并或堆排」。
4. 把插入排序的最好 $O(n)$ 当成「最坏也不差」→ 逆序输入是 $n(n-1)/2$ 次比较加同数量移动。

### 变体

- 加一个 heapsort 选项 → 答案变成「mergesort or heapsort」；区别在归并稳定但 $\Theta(n)$ 空间，堆排原地但不稳定。
- 问「guarantee $n\log n$ AND in-place」→ 只有堆排。
- 问「guarantee $n\log n$ AND stable」→ 只有归并。
- 把 key 换成 $[0, 100]$ 的整数并允许非比较排序 → 计数排序 $O(n+U)$，但这不是 $n\log n$ 的比较下界问题。
- 问「which is NOT guaranteed」→ 快排、插入、选择都可作为答案。

## 题型 05.2 一趟划分后判断谁是 pivot

### 识别特征

- 题干固定句式：`we have just finished the first partitioning`，给一个已经划分完的数组，问哪个元素可能是 pivot。
- 选项一定是「7 或 9」「是 7 不是 9」「是 9 不是 7」「都不是」这四种组合。
- 数组看起来「大致有序」但总有一两个逆序（本题是 1 在 5 后面），专门骗只看相邻元素的人。

### 原题

> **来源**：22SU 1(2)（2 分）· PDF p1

(2) Suppose we are sorting an array of eight integers into ascending order using quicksort, and we have just finished the first partitioning with the current array looking like this:

`2 5 1 7 9 12 11 10`

Which statement is correct?

A. The pivot could be either the 7 or the 9.
B. The pivot could be the 7, but it is not the 9.
C. The pivot is not the 7, but it could be the 9.
D. Neither the 7 nor the 9 is the pivot.

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**A.** After one partition, the pivot sits at its final position: every element to its left is $\le$ the pivot and every element to its right is $\ge$ the pivot. Only index 3 (value 7) and index 4 (value 9) satisfy this, so either could have been the pivot.

### 解题步骤

1. 写下判据（升序）：位置 $i$ 能放 pivot $\Leftrightarrow$ $\max(a[0..i-1])\le a[i]\le\min(a[i+1..n-1])$，空段视为 $-\infty$ / $+\infty$。
2. 抄数组并标下标：

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $a[i]$ | 2 | 5 | 1 | 7 | 9 | 12 | 11 | 10 |

3. 从左往右算前缀 max（不含当前位）：$[-\infty, 2, 5, 5, 7, 9, 12, 12]$。
4. 从右往左算后缀 min（不含当前位）：$[1, 1, 7, 9, 10, 10, 10, +\infty]$。
5. 逐位夹逼，只有两位通过：

| 下标 | 候选 | 左边 | 右边 | 合法？ |
|---|---|---|---|---|
| 0 | 2 | 空 | 5, 1, 7, 9, 12, 11, 10 | 否（右边有 1） |
| 1 | 5 | 2 | 1, 7, 9, 12, 11, 10 | 否（右边有 1） |
| 2 | 1 | 2, 5 | 7, 9, 12, 11, 10 | 否（左边有 2、5） |
| 3 | 7 | 2, 5, 1 | 9, 12, 11, 10 | 是 |
| 4 | 9 | 2, 5, 1, 7 | 12, 11, 10 | 是 |
| 5 | 12 | 2, 5, 1, 7, 9 | 11, 10 | 否（右边有 11、10） |
| 6 | 11 | 2, 5, 1, 7, 9, 12 | 10 | 否（左边有 12） |
| 7 | 10 | 2, 5, 1, 7, 9, 12, 11 | 空 | 否（左边有 12） |

6. 结论：合法集合 $\{7, 9\}$，对应 A。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `either the 7 or the 9` | 划分不变量只有「左 $\le$ pivot $\le$ 右」，不要求 pivot 是中位数 | 快排不保证选中位数，pivot 的秩可以是任意值 |
| 7 合法 | 左边最大 $5\le 7$，右边最小 $9\ge 7$ | 只看相邻元素会漏掉 2、5 这类远距离元素 |
| 9 合法 | 左边最大 $7\le 9$，右边最小 $10\ge 9$ | 同一趟划分允许两个位置都满足不变量 |
| 12 不合法 | 右边 11、10 都小于 12 | 「右边全 $\ge$ pivot」是硬条件，不是「大致有序」 |

> **验证**：用前缀 max 与后缀 min 两行逐位夹逼，8 个下标里只有 3、4 通过；与逐位展开的左右段检查表一致。

### 易错点

1. 只检查「左边都比 pivot 小」→ 12 会被误收（左边 2、5、1、7、9 全小于 12）。防：左右各查一次，右边查 min。
2. 把 $\le$ 写成 $\lt$ → 有重复元素的数组（如 $[3, 3, 3]$）会全判错；划分允许等号在哪一侧取决于实现，判断时用 $\le$ / $\ge$。
3. 认为答案必须是单个值 → 忽略 A 的 `either`；本题正是两个都合法。
4. 用「数组已排序」的直觉去套 → 本题 1 在 5 后面，并不是有序数组。

### 变体

- 改成降序排列 → 判据反转为「左全 $\ge$ pivot $\ge$ 右全」。
- 数组含重复 $[4, 4, 4, 4]$ → 四个位置全合法，答案是「任意一个都行」。
- 问「pivot 可能是哪几个」→ 要给集合而不是单选。
- 给的是「第二次划分后」→ 先确认第一层 pivot，再在子数组里判。
- 要求写出一次完整 Lomuto 划分过程 → 从两端向中间扫，pivot 先换到末尾。

## 题型 05.3 归并排序的递归打印顺序

### 识别特征

- 题干给一段**带 `System.out.print` 的归并代码**，再给 8 行打乱顺序的输出，让你排字母。
- 数组是字母（z、y、x…）而不是数字，故意让你没法用「大小」猜顺序，只能跟调用栈。
- 打印内容一定带 `lo hi` 两个下标——这是唯一的线索：先看区间，再看内容。
- 最后一行的字母已经填好（本题是 E），答案只需要排前 7 个。

### 原题

> **来源**：22SU 4（5 分）· PDF p3

4. (5 points) Consider the following implementation of recursive mergesort:

```java
public class Merge{
    public static void sort(arr[] a, arr[] aux, int lo, int hi){
        if (hi<=lo) return;
        int mid = lo + (hi-lo)/2;
        sort(a, aux, lo, mid);
        sort(a, aux, mid+1, hi);
        merge(a, aux, lo, mid, hi); //merge 2 sorted subarrays into a[lo,...,hi]

        System.out.print(lo + " " + hi + " ");
        for(int i=lo; i<=hi; i++){
            System.out.print(a[i] + " ");
        }
        System.out.println();
    }

    public static void sortArr(arr[] a){
        int N = a.length;
        arr[] aux = new arr[N];
        sortArr(a, aux, 0, N-1);
    }
}
```

Note that the last three lines (Line 9 – 12) of the recursive method have been instrumented to print the values of the indices and the contents of the array. The output produced by these methods when invoked by the following code appears below in scrambled order:

```java
Character[] a = { 'z', 'y', 'x', 'w', 'v', 'u', 't' , 's' , 'r' };
Merge.sort(a);
```

(A) 0 2 x y z
(B) 3 4 v w
(C) 0 4 v w x y z
(D) 5 8 r s t u
(E) 0 8 r s t u v w x y z
(F) 0 1 y z
(G) 7 8 r s
(H) 5 6 t u

Please give the order in which these lines actually appear in the output by giving the corret ordering of letters (A – H) (the last one is filled in for you).
`____ , ____ , ____ , ____ , ____ , ____ , ____ , E`

> **原卷笔误**：`arr[]`、`new arr[N]` 不是合法 Java（应为 `Character[]`、`new Character[N]`），`sortArr(a, aux, 0, N-1)` 应为 `sort(a, aux, 0, N-1)`，`corret` 应为 `correct`。照录原样，不影响读题。

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**F, A, B, C, H, G, D, E.** The print runs after `merge`, so the output is the postorder of the recursion tree: a node prints only after both children have finished, and the whole left subtree prints before the right subtree.

### 解题步骤

1. 读打印位置：`merge` 在第 7 行，`print` 在第 9–12 行，所以**先合并、后打印**，输出顺序 = 递归树的后序。
2. 画调用树。$n=9$，$\text{mid}=\text{lo}+(\text{hi}-\text{lo})/2$，根区间 0..8 的左半是 0..4（5 个元素），右半是 5..8（4 个元素）：

```text
sort(0,8)
├── sort(0,4)
│   ├── sort(0,2)
│   │   ├── sort(0,1)  → merge → 打印 0 1 y z        (F)
│   │   └── sort(2,2)  返回
│   │   merge(0,2)     → 打印 0 2 x y z              (A)
│   └── sort(3,4)
│       ├── sort(3,3), sort(4,4) 返回
│       └── merge(3,4) → 打印 3 4 v w                (B)
│   merge(0,4)         → 打印 0 4 v w x y z          (C)
└── sort(5,8)
    ├── sort(5,6)      → merge → 打印 5 6 t u        (H)
    ├── sort(7,8)      → merge → 打印 7 8 r s        (G)
    └── merge(5,8)     → 打印 5 8 r s t u            (D)
merge(0,8)             → 打印 0 8 r s t u v w x y z  (E)
```

3. 按后序把 8 次 merge 填成表（每次 merge 后数组的 lo..hi 段）：

| 次序 | 调用 | 参与合并的两段 | 合并后 a[lo..hi] | 输出行 | 选项 |
|---|---|---|---|---|---|
| 1 | sort(0,1) | [z] + [y] | y z | 0 1 y z | F |
| 2 | sort(0,2) | [y,z] + [x] | x y z | 0 2 x y z | A |
| 3 | sort(3,4) | [w] + [v] | v w | 3 4 v w | B |
| 4 | sort(0,4) | [x,y,z] + [v,w] | v w x y z | 0 4 v w x y z | C |
| 5 | sort(5,6) | [u] + [t] | t u | 5 6 t u | H |
| 6 | sort(7,8) | [s] + [r] | r s | 7 8 r s | G |
| 7 | sort(5,8) | [t,u] + [r,s] | r s t u | 5 8 r s t u | D |
| 8 | sort(0,8) | [v,w,x,y,z] + [r,s,t,u] | r s t u v w x y z | 0 8 r s t u v w x y z | E |

4. 抄答案：F、A、B、C、H、G、D、E。检查两个数：merge 次数 $=n-1=8$；最后一行一定是根区间 0 8。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| F 在最前 | 递归先压左子树，最左的可打印结点是 sort(0,1) | 不能按「字母在数组里出现的先后」排，z、y 在最左但合并后是 y z |
| A 在 B 前 | 左子树 (0,2) 整个完成，才轮到右子树 (3,4) | 不是按区间长度排序：长度 3 的 A 排在长度 2 的 B 前面 |
| C 在 H 前 | 根结点的左半 (0,4) 全部完成，才进右半 (5,8) | 不是按「层」从上到下打印，后序是先深后广 |
| E 最后 | 根结点的 merge 最后执行，打印排序完成的整个数组 | 排序结果 r s t u v w x y z 只在最后出现一次 |

> **验证**：9 个叶子、8 次 merge，逐次代入 lo、hi 得 8 行，与选项 A–H 一一对应；merge 次数 $=n-1=8$，行数吻合。

### 易错点

1. 把打印当成在 merge 之前 → 会写成前序（先打小区间再打大区间），整题顺序反掉。防：先看第 7 行 merge、再看第 9 行 print。
2. 按排序结果排字母 → r s t u v w x y z 只在 E 出现，其余行都是局部有序。
3. 以为 9 个元素左半是 4 个 → $\text{mid}=0+(8-0)/2=4$，左半 0..4 是 5 个，右半 5..8 是 4 个。这是本题最大的坑，错在这里 A、C 两行都会跑偏。
4. 把 (3,4) 写成 (3,5)，或把 (5,8) 拆成 (5,6)(7,8) 后忘了父层的 (5,8)。
5. 多填一个字母 → E 已印在最后，只需排 7 个。

### 变体

- 打印移到 `sort` 的第一行（merge 之前）→ 变成前序：先打 0 8，再 0 4、0 2、0 1……
- 数组长度改成 8 → 0..7 对半分，左 0..3、右 4..7，输出 7 行，第一个仍是 (0,1)。
- 改成自底向上归并 → 按宽度轮次打印：$\text{width}=1$ 时 (0,1)(2,3)(4,5)(6,7) 四行，$\text{width}=2$ 时 (0,3)(4,7)，$\text{width}=4$ 时 (0,7)，$\text{width}=8$ 时 (0,8)，共 8 次 merge 但顺序与递归版完全不同。
- 打印 `lo mid hi` → 每行多一个中间下标，判断区间切分时更直接。
- 降序 Comparator → merge 取较大者，调用顺序不变，各行内容反转。

## 题型 05.4 已排序输入上「比较次数最多」的是谁

### 识别特征

- 题干给一个**已经升序**的数组，问 `which algorithm needs the largest number of comparisons`。
- 四个选项通常是冒泡、插入、归并、快排——全是「平均不错」的算法，必须按实现数。
- 题干没有说「标准实现」四个字，这是本题最大的争议来源。

### 原题

> **来源**：H 1(2)（2 分）· PDF p7

(2) For the input $[2, 3, 5, 6, 9, 11, 15]$, which algorithm needs the largest number of comparisons?

A. Bubble Sort
B. Insertion Sort
C. Merge Sort
D. Quick Sort

### 官方答案

**D** under a common textbook convention. Choosing the first or last element as the pivot makes QuickSort use $7\cdot 6/2=21$ key comparisons on this sorted input. Insertion sort needs 6; a standard top-down merge sort needs fewer than 21. Early-exit bubble sort also needs only 6. However, unoptimized bubble sort makes 21 comparisons and ties QuickSort; a different QuickSort pivot rule changes the result. Thus the question has no implementation-independent unique answer.

> **说明**：官方解答自己承认本题「没有与实现无关的唯一答案」。按不带 flag 的冒泡数，21 次与首/尾枢轴快排并列，此时 A 也成立；按带 flag 的冒泡数，只有 6 次。官方仍给 D，是把「最多」锚在快排最坏情况这一常见约定上。考场上先看有没有「tie / cannot be determined」选项，没有就选 D。

### 解题步骤

1. 固定输入：$n=7$，$[2, 3, 5, 6, 9, 11, 15]$，已经升序。
2. 冒泡，不带 flag：第 $k$ 趟比较 $n-k$ 次，共 6 趟，$6+5+4+3+2+1=21$ 次，交换 0 次。
3. 冒泡，带 flag：第一趟 6 次比较、0 次交换，flag 为假，直接结束，共 6 次。
4. 插入：第 $j$ 个元素只与左邻比一次，条件 $a[j-1]\gt \text{key}$ 不成立即停，共 $n-1=6$ 次，移动 0 次。
5. 归并，自顶向下，剩余段直接复制不再比较：逐次 merge 记数——

| merge | 两段 | 比较次数 |
|---|---|---|
| merge(0,1) | [2] + [3] | 1 |
| merge(2,3) | [5] + [6] | 1 |
| merge(0,3) | [2,3] + [5,6] | 2 |
| merge(4,5) | [9] + [11] | 1 |
| merge(4,6) | [9,11] + [15] | 2 |
| merge(0,6) | [2,3,5,6] + [9,11,15] | 4 |
| 合计 | | 11 |

6. 快排，取首（或尾）元素为 pivot：第一次划分比较 6 次，之后子数组长 6、5、4、3、2、1，比较 $5+4+3+2+1+0$，合计 $6+5+4+3+2+1+0=21$ 次。
7. 汇总：

| 算法 | 实现假设 | 比较次数 | 算式 |
|---|---|---|---|
| 冒泡 | 无 flag | 21 | $6+5+4+3+2+1$ |
| 冒泡 | 带 flag | 6 | 第一趟 6 次、无交换即停 |
| 插入 | 标准 | 6 | 每个元素 1 次失败比较 |
| 归并 | 自顶向下，剩余段直接复制 | 11 | $1+1+2+1+2+4$ |
| 快排 | 首 / 尾元素为 pivot，两路划分 | 21 | $6+5+4+3+2+1+0$ |

8. 最大值为 21，对应不带 flag 的冒泡与首枢轴快排；官方按快排给 D。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 选 D 而不是 A | 出题人固定「快排取首 / 尾元素为 pivot、冒泡不设 flag」 | 若固定「带 flag 冒泡」，A 只有 6 次，不再是最大 |
| $21=7\cdot 6/2$ | 有序输入上首枢轴每次只切掉一个元素，比较数退化为等差和 | 平衡划分时是 $7+6+4=17$ 次，明显小于 21 |
| 插入只要 6 次 | 每个元素插入时只与左邻比一次就停 | 逆序输入才会到 21 次 |
| 归并 11 次 | merge 只在两段都非空时比较，剩余段直接复制 | 不能拿 $n\log_2 n\approx 19.7$ 估算，那是上界不是本题值 |

> **验证**：四种实现逐个数比较：21 / 6 / 11 / 21；归并的 $1+1+2+1+2+4=11$ 与 merge 树逐层核对，官方 $7\cdot 6/2=21$ 与快排等差和一致。

### 易错点

1. 用 $n\log_2 n\approx 19.7$ 估归并 → 高估成 20，实际 11。防：归并的比较次数要按 merge 树数，不能套渐进式。
2. 把插入排序在有序数组上的比较数写成 21 → 它只比 $n-1=6$ 次。
3. 前后混用冒泡的两种实现：算「最多」时用无 flag（21），算「最快」时用带 flag（6），自相矛盾。
4. 把「比较」和「复制 / 移动」混在一起 → 归并的 11 次只是元素间比较，写回 aux 不计。

### 变体

- 输入换成逆序 $[15, 11, 9, 6, 5, 3, 2]$ → 冒泡 21、插入 21、快排 21、归并 11，三家并列 21。
- 输入换成 $[5, 1, 4, 2, 8]$（$n=5$，4 个逆序对）→ 带 flag 冒泡 3 趟、12 次比较、4 次交换；插入 4 次移动。交换次数 = 逆序对数这条在这里最好讲。
- 把 $n$ 改成 8 → 冒泡 28、快排 28、插入 7、归并 17。
- 问「最少比较次数」→ 插入 / 带 flag 冒泡，$n-1$。
- 问「which needs the fewest swaps」→ 选择排序，$n-1$ 次，与输入无关。

## 题型 05.5 已排序输入上谁跑 $O(N)$

### 识别特征

- 题干给一个**已排序**数组，问 which algorithm runs in $O(N)$ time 或 `runs fastest`。
- 关键词是 `runs in`——问的是**这一次输入上**跑多久，不是 worst case。同一张卷的 (2) 问「比较最多」、(3) 问「$O(N)$ 时间」，是在考你有没有分清「这次输入」和「任何输入」。
- 选项固定四件套：Bubble、Selection、Insertion、Quick。有没有 Bubble 这一项，决定了答案要不要写「A 也算」。

### 原题

> **来源**：H 1(3)（2 分）· PDF p7
> **同题**：与 §05.4 共用同一输入 $[2, 3, 5, 6, 9, 11, 15]$，只换问法。

(3) For the input $[2, 3, 5, 6, 9, 11, 15]$, which algorithm runs in $O(N)$ time? Throughout this paper, N or n denotes the number of input elements.

A. Bubble Sort
B. Selection Sort
C. Insertion Sort
D. Quick Sort

> **来源**：F 1(1)（2 分）· PDF p26

(1) Given $A=[-2, 5, 9, 15, 68, 69]$, which algorithm runs fastest to sort it in ascending order?

A. Quick Sort
B. Merge Sort
C. Selection Sort
D. Insertion Sort

### 官方答案

**H 1(3) → C** under the usual intended convention. Insertion sort scans this already sorted input in $\Theta(N)$ time. Bubble sort with an early-exit flag is also $\Theta(N)$ on this input, so option A is also valid for that optimized variant. Standard selection sort remains quadratic; ordinary first/last-pivot QuickSort is quadratic here.

**F 1(1) → D.** The array is already sorted; standard insertion sort takes $\Theta(n)$ time.

### 解题步骤

1. 把 `runs in` $O(N)$ 翻译成「比较次数 $\le c\cdot n$」。$n=7$，$n$ 的量级是 7，$n^2$ 的量级是 49。
2. 逐个算法在**这个已排序输入**上数比较次数（与 §05.4 同一张表，只是问法变了）：

| 算法 | 在这个输入上的比较次数 | 复杂度 | 是否 $O(N)$ |
|---|---|---|---|
| 插入 | 6（每个元素只与左邻比 1 次） | $\Theta(n)$ | 是 |
| 冒泡（带 flag） | 6（一趟，0 次交换，flag 为假即停） | $\Theta(n)$ | 是 |
| 冒泡（不带 flag） | 21（固定 6 趟） | $\Theta(n^2)$ | 否 |
| 选择 | 21（与输入无关） | $\Theta(n^2)$ | 否 |
| 快排（首元素 pivot） | 21（每次只切掉一个元素） | $\Theta(n^2)$ | 否 |
| 归并 | 11（不在选项内） | $\Theta(n\log n)$ | 否 |

3. 为什么官方落在 C：题干没有写 `early termination` / `with a flag`，标准冒泡是**不带 flag** 的版本，21 次，不属于 $O(N)$。插入排序不需要任何额外假设，无条件 $\Theta(n)$。
4. 第二题 F 1(1) 的输入 $n=6$ 且已升序：插入排序 5 次比较、0 次移动，答案同样是插入排序，与 H 1(3) 是同一个考点换了数组。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `C` | 插入排序在已排序输入上是 $\Theta(n)$，且不依赖任何优化假设 | 冒泡要 $O(n)$ 必须带 flag，题干没给这个前提 |
| 不选 B | 选择排序的比较次数与初始顺序无关，恒 $n(n-1)/2$ | 「最小值已经在开头」只省掉交换，不省比较 |
| 不选 D | 首 / 尾元素作 pivot、输入已升序，每次划分只削掉一个元素 | 快排的 $O(n\log n)$ 是期望，不是这次输入的实测 |
| 官方补充 A 也成立 | 带提前退出的冒泡在一趟内发现无交换就停 | 这是实现变体，不是选项里的标准冒泡 |

> **验证**：按 $n=7$ 手数：插入 6、带 flag 冒泡 6、无 flag 冒泡 21、选择 21、快排 21；把 6 与 $n$ 比、21 与 $n^2$ 比，只有插入在不加任何假设时满足 $O(N)$。F 1(1) 的 $n=6$ 同样得到 5 次比较。

### 易错点

1. 把 (3) 当 (2) 做 → 用最坏情况挑出快排（D），正好反了。防：看清 `runs in` 与 `largest number of`。
2. 认为冒泡一定能 $O(N)$ → 只有带 flag 的版本；无 flag 固定跑满 $n-1$ 趟。
3. 选 Merge Sort，觉得 $n\log n$「也很快」→ $O(N)$ 是线性，$n\log n$ 不在 $O(N)$ 里，渐近上差一个 log。
4. 把 Selection 的「最小值就在开头」理解成「不用比较」→ 找最小值的过程本身就要扫完整个未排序区。

### 变体

- 题干补一句 `with the possibility of early termination` → A 也成立，答案写成「A 或 C」。
- 输入改成近乎有序（如 $[1, 2, 4, 3, 5, 6, 7]$）→ 插入仍有 6 次比较 + 1 次移动，$\Theta(n)$；带 flag 冒泡要 2 趟。
- 输入改成逆序 → 插入退化成 $n(n-1)/2$，带 flag 冒泡也要 $n-1$ 趟，没有一个比较排序是 $O(N)$。
- 问 which runs in $O(N)$ on ANY input → 比较排序里一个都没有；线性只有计数 / 基数这类非比较排序。

## 题型 05.6 已排序数组上「比较几次」

### 识别特征

- 题干固定 `on an already sorted array of size n`，问 `how many comparisons`。
- 选项给的不是数字而是复杂度记号（$O(\log n)$、$O(n)$、$O(n\log n)$、$O(n2)$），所以本质是「把数出来的次数折算成阶」。
- 连续两空、两组选项一模一样——这是 C 卷的排法：同一张选项表配两个算法，必须分别数，不能套上一空的答案。

### 原题

> **来源**：C 1(4)、1(5)（各 2 分）· PDF p16

(4) How many comparisons does selection sort make on an already sorted array of size n?

A. $O(\log n)$
B. $O(n)$
C. $O(n\log n)$
D. $O(n2)$

(5) How many comparisons does insertion sort make on an already sorted array of size n?

A. $O(\log n)$
B. $O(n)$
C. $O(n\log n)$
D. $O(n2)$

### 官方答案

**(4) D.** Standard selection sort performs $n(n-1)/2$ comparisons regardless of initial order.

**(5) B.** Standard insertion sort makes $n-1$ unsuccessful extension comparisons on a sorted array, giving $\Theta(n)$.

### 解题步骤

1. 选择排序：第 $i$ 趟在 $a[i..n-1]$ 里找最小，比较 $n-1-i$ 次；$i$ 从 0 走到 $n-2$。与输入是否已排序**无关**。

| 趟 i | 未排序区长度 | 本趟比较次数 | 累计 |
|---|---|---|---|
| 0 | 7 | 6 | 6 |
| 1 | 6 | 5 | 11 |
| 2 | 5 | 4 | 15 |
| 3 | 4 | 3 | 18 |
| 4 | 3 | 2 | 20 |
| 5 | 2 | 1 | 21 |

合计 $6+5+4+3+2+1=21=n(n-1)/2$，$n=7$ → $\Theta(n^2)$，选 D。

2. 插入排序：第 $j$ 个元素（$j=1\ldots n-1$）与左邻比一次，条件 $a[j-1]\gt \text{key}$ 在已排序数组上第一次就不成立，循环立即结束。

| j | 比较对象 | 比较次数 | 是否移动 |
|---|---|---|---|
| 1 | $a[0]$ 与 $a[1]$ | 1 | 否 |
| 2 | $a[1]$ 与 $a[2]$ | 1 | 否 |
| … | … | 1 | 否 |
| $n-1$ | $a[n-2]$ 与 $a[n-1]$ | 1 | 否 |

合计 $n-1=6$ 次，$\Theta(n)$，选 B。

3. 用一个 $n=7$ 的已排序数组把六种算法摆在一起看阶：

| 算法 | 比较次数（$n=7$ 已排序） | 阶 |
|---|---|---|
| 插入 | 6 | $\Theta(n)$ |
| 冒泡（带 flag） | 6 | $\Theta(n)$ |
| 归并 | 11 | $\Theta(n\log n)$ |
| 冒泡（无 flag） | 21 | $\Theta(n^2)$ |
| 选择 | 21 | $\Theta(n^2)$ |
| 快排（首 pivot） | 21 | $\Theta(n^2)$ |

4. 读选项时注意印刷：原卷把 $O(n^2)$ 印成 $O(n2)$，别找不到 D。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 选 D（选择） | 比较次数只由区间长度决定，与元素值无关 | 已排序只让「交换」变成 0 次（实现里 $\text{min}\ne i$ 才交换），不影响比较 |
| 选 B（插入） | 每趟恰好 1 次失败比较，共 $n-1$ 次 | 不能按「找位置要 $\log n$ 次」估：标准插入是线性后移，不是二分插入 |
| 两空选项相同、答案不同 | 同一张选项表配两个算法，各自数各自的 | 不能因为上一空选了 D 就顺手往下抄 |

> **验证**：按 $n=7$ 逐趟累加：选择 $6+5+4+3+2+1=21$，插入 $6\times 1=6$；把 21 与 $n^2=49$、6 与 $n=7$ 对照，阶分别为 $\Theta(n^2)$ 与 $\Theta(n)$，与官方 D、B 一致。

### 易错点

1. 「已经排好序，选择排序就不用比了」→ 比较次数恒为 $n(n-1)/2$，与输入无关，这是选择排序最常被考的一条。
2. 插入排序数成 n 次 → 第一个元素没有左邻，从 $j=1$ 开始，共 $n-1$ 次。
3. 选 $O(\log n)$，理由「已排序可以二分找位置」→ 那是二分插入排序（binary insertion sort），不是标准实现；而且即便二分，移动次数仍是 $O(n^2)$。
4. 把 $O(n^2)$ 理解成「比较 $n^2$ 次」→ 实际 $n(n-1)/2=21$，只是同阶。

### 变体

- $n$ 改成 6 → 选择 15 次、插入 5 次，选项照样是同一张表。
- 输入改成逆序 → 选择仍是 21；插入变成 $6+5+\cdots+1=21$，答案翻成 D。
- 问 `which makes the fewest comparisons on a sorted array` → 插入（$n-1$），带 flag 冒泡并列。
- 问 `which makes the same number of comparisons on every input` → 选择排序。
- 选项里加入 Merge Sort → 11 次、$\Theta(n\log n)$，正好卡在插入与选择之间，可以用来考「中间那一档」。

## 题型 05.7 最好 / 最坏复杂度怎么填

### 识别特征

- 题干 `What are the best-case and worst-case time complexities of X?`，选项永远是四组「最好 and 最坏」的配对。
- 三个卷面（C、D、E）用同一套选项，但**正确答案的字母位置不同**：C 卷是 C，E 卷和 D 卷是 D。抄答案时必须对着本卷的选项表核位置。
- 归并排序那题可以直接秒：两格相同，四个选项里只有 $O(n\log n)$ and $O(n\log n)$ 符合。

### 原题

> **来源**：C 1(2)（2 分）· PDF p16

(2) What are the best-case and worst-case time complexities of QuickSort?

A. $O(n)$ and $O(n2)$
B. $O(\log n)$ and $O(n2)$
C. $O(n\log n)$ and $O(n2)$
D. $O(n)$ and $O(n\log n)$

> **来源**：E 1(8)（3 分）· PDF p23

(8) What are the best-case and worst-case time complexities of standard QuickSort?

A. $O(n)$ and $O(n\log n)$
B. $O(n)$ and $O(n2)$
C. $O(n\log n)$ and $O(n\log n)$
D. $O(n\log n)$ and $O(n2)$

> **来源**：D 1(9)（3 分）· PDF p20

(9) What are the best-case and worst-case time complexities of standard MergeSort?

A. $O(n)$ and $O(n\log n)$
B. $O(n)$ and $O(n2)$
C. $O(n\log n)$ and $O(n\log n)$
D. $O(n\log n)$ and $O(n2)$

### 官方答案

**C 1(2) → C.** Balanced partitions give $\Theta(n\log n)$; repeated extreme partitions give $\Theta(n2)$ for standard two-way QuickSort.

**E 1(8) → D.** Standard QuickSort takes $\Theta(n\log n)$ in the best case and $\Theta(n2)$ in the worst case.

**D 1(9) → C.** Standard MergeSort performs $\Theta(n)$ work at each of $\Theta(\log n)$ levels in both cases.

### 解题步骤

1. 先问一句：**这个算法的最坏情况由输入决定吗？**
2. 归并：切分点固定在 mid，输入怎么排都分半，递归深度恒为 $\lceil\log_2 n\rceil$，每层 $\Theta(n)$ → 最好 = 最坏 = $\Theta(n\log n)$，扫一眼选项只有 C 的两格相同。
3. 快排：切分点由 pivot 决定。划分均衡 → $\log n$ 层；划分极偏（已排序输入 + 首 / 尾 pivot）→ n 层，$n(n-1)/2$ 次比较 → 最好 $\Theta(n\log n)$、最坏 $\Theta(n^2)$。
4. 用 $n=8$ 把四个格子都数一遍，确认「同阶不同常数」：

| 算法 | 最好的输入 | 最好比较次数 | 最坏的输入 | 最坏比较次数 | 阶 |
|---|---|---|---|---|---|
| 插入 | 已升序 | 7 | 完全逆序 | 28 | $n/n^2$ |
| 选择 | 任何输入 | 28 | 任何输入 | 28 | $n^2/n^2$ |
| 归并 | 已升序（左段整体小于右段） | 12 | 交错最坏（如 $1,3,5,7,2,4,6,8$） | $17=8\cdot 3-8+1$ | $n\log n/n\log n$ |
| 快排 | 每次划分近均衡 | 13 | 已升序 + 首元素 pivot | 28 | $n\log n/n^2$ |

5. 归并的 12 与 17 同阶：常数差一倍多，但 log 的层数一样，所以选项只给一个 $O(n\log n)$。快排的 13 与 28 不同阶：13 落在 $n\log n$，$28=n(n-1)/2$ 落在 $n^2$。
6. 回选项：C 1(2) 的 C 是 $O(n\log n)$ and $O(n2)$；E 1(8) 的同一条内容在 D；D 1(9) 要两格都是 $O(n\log n)$，在 C。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 快排最好 $O(n\log n)$ | 每次划分把数组分成两半，共 $\log n$ 层，每层 $\Theta(n)$ | 「最好 $O(n)$」是把快排和插入排序搞混了 |
| 快排最坏 $O(n2)$ | 极端 pivot 每次只确定一个元素，退化成等差和 | 不能拿平均 $n\log n$ 顶替最坏 |
| 归并两格相同 | 切分点与数据无关，递归树形状固定 | 归并的「最好 12 次」只是常数小，不改变 $\Theta(n\log n)$ |
| 同一考点字母不同 | 每卷选项排列不同 | 背答案字母等于赌排版，要背「哪一对」 |

> **验证**：按定义手算 $n=8$：归并最好 12（4 次 $1+1$、2 次 $2+2$、1 次 $4+4$，比较数 $4+4+4$）、最坏 17；快排最好 13（$7+4+2$）、最坏 28（$7+6+5+4+3+2+1$）；与三份官方解答的 C / D / C 逐一对应。

### 易错点

1. 把归并的最好情况写成 $O(n)$ → 归并永远有 $\log n$ 层，最好也是 $n\log n$；「已排序时线性」是插入排序和带 flag 冒泡的性质。
2. 把快排的「平均 $n\log n$」当成最好情况 → 这里最好确实是 $n\log n$，但要能说出触发它的输入（划分均衡）。
3. 三题答案抄成同一个字母 → C 卷 C、E 卷 D、D 卷 C，必须逐卷看选项表。
4. 看到归并最好 12 次比快排最好 13 次小，就以为归并最好情况更优 → 比较的是常数，渐近阶相同。

### 变体

- 问 `average case` → 快排、归并都是 $\Theta(n\log n)$，只有插入 / 选择 / 冒泡是 $\Theta(n^2)$。
- 把题干的 QuickSort 换成 Bubble Sort（带 flag）→ 最好 $O(n)$、最坏 $O(n^2)$。
- 把题干的 QuickSort 换成 Selection Sort → 最好 = 最坏 = $O(n^2)$，两格相同，和归并题形成对照。
- 问空间复杂度 → 归并 $\Theta(n)$、快排 $O(\log n)$ 栈、选择 $O(1)$，见 §05.8。
- 加 heapsort 选项 → 最好 = 最坏 = $\Theta(n\log n)$，但常数与稳定性都不同于归并。

## 题型 05.8 辅助空间与 Shell 的最后一趟

### 识别特征

- 两道题共用一张「实现细节」表：一道问 `largest auxiliary space requirement`，一道问 `The final pass of ShellSort is functionally equivalent to which algorithm`。
- 前者只考「谁要额外数组」，后者只考「gap 缩到 1 时 h-sort 的定义」——都属于「知道实现就秒答，不知道就只能猜」。
- Shell 那题的选项是一家四口排序（QuickSort / MergeSort / SelectionSort / InsertionSort），四个都不是「Shell」本身，靠排除法不行。

### 原题

> **来源**：H 1(4)（2 分）· PDF p7

(4) Which algorithm typically has the largest auxiliary space requirement for the same input?

A. Selection Sort
B. Insertion Sort
C. Merge Sort
D. Quick Sort

> **来源**：G 1(4)（3 分）· PDF p30

(4) The final pass of ShellSort is functionally equivalent to which algorithm?

A. QuickSort
B. MergeSort
C. SelectionSort
D. InsertionSort

### 官方答案

**H 1(4) → C.** Array-based merge sort normally needs $\Theta(N)$ auxiliary array space. Selection and insertion sort use $O(1)$, and QuickSort normally uses $O(\log N)$ expected recursion space, though its worst-case stack can be linear.

**G 1(4) → D.** The final gap is 1, which is ordinary insertion sort.

### 解题步骤

1. 先列一张「额外空间」账本（不含输入数组本身）：

| 算法 | 额外空间 | 说明 |
|---|---|---|
| 选择 | $O(1)$ | 只有 i、min、j 三个下标 |
| 插入 | $O(1)$ | 只有 key 和 j |
| 冒泡 | $O(1)$ | 只有 flag 和 j |
| 堆排 | $O(1)$ | 原地建堆、原地取顶 |
| 快排 | $O(\log n)$ 期望栈，最坏 $O(n)$ | 递归深度，不是数组 |
| Shell | $O(1)$ | 只有 gap 和 j |
| 归并（数组版） | $\Theta(n)$ | aux 数组与输入等长 |
| 归并（链表版） | $O(\log n)$ | 只要递归栈，不需要 aux |

2. 代入数量级：$n=10^6$ 个 int，归并要再开一块 4 MB 的 aux；快排的栈大约 20 层，每层几个局部变量；其余算法只多几个变量。所以「最大」永远是归并。
3. Shell 排序看定义：$h$-sort 是对每个相隔 $h$ 的子序列做插入排序；当 $h=1$ 时，「相隔 1 的子序列」就是整个数组，即普通插入排序。
4. 用 $n=9$、增量 4, 2, 1 跑一遍 $[9, 8, 7, 6, 5, 4, 3, 2, 1]$，逐趟验证「最后一趟 = 插入」：

| 趟 | gap | 各子序列排序后 | 数组状态 |
|---|---|---|---|
| 0 | — | — | 9 8 7 6 5 4 3 2 1 |
| 1 | 4 | $(9,5,1)\to 1,5,9$；$(8,4)\to 4,8$；$(7,3)\to 3,7$；$(6,2)\to 2,6$ | 1 4 3 2 5 8 7 6 9 |
| 2 | 2 | $(1,3,5,7,9)$ 已序；$(4,2,8,6)\to 2,4,6,8$ | 1 2 3 4 5 6 7 8 9 |
| 3 | 1 | 整数组做插入排序，0 次移动、8 次比较即停 | 1 2 3 4 5 6 7 8 9 |

5. 最后一趟：$\text{gap}=1$，比较 $n-1=8$ 次，正因为前两趟已经把逆序对大幅消掉，插入排序只剩线性扫一遍——这正是 Shell 快的来源，但**结构上它就是插入排序**。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 归并 $\Theta(n)$ | 两路归并必须有一块与输入等长的缓冲区来交替存放 | 「归并也可以原地做」是进阶结论，标准实现不是 |
| 快排不是最大 | 它只用递归栈，期望 $O(\log n)$ | 最坏 $O(n)$ 栈也仍小于或等于 $\Theta(n)$，且题目问 typical |
| Shell 最后一趟 = 插入 | $h$-sort 在 $h=1$ 时就是相邻元素逐一比较插入 | Shell 不是独立算法，它是一串插入排序的复合 |
| 不选 Selection | 选择排序虽然慢，但一个额外数组都不开 | 「比较次数多」与「空间大」是两件事 |

> **验证**：按定义逐项核：归并 aux 长度 $=n$（4 MB 对 $10^6$ 个 int）；快排栈深 $\approx\log_2 n\approx 20$；Shell 的 gap 序列以 1 结尾，$h=1$ 时子序列步长为 1；$n=9$ 的表逐趟填完，最后一趟只在已排序数组上做 8 次比较。

### 易错点

1. 认为快排原地所以额外空间 $O(1)$ → 递归栈 $O(\log n)$，最坏 $O(n)$。题目问 typical，取 $O(\log n)$。
2. 把「原地」与「稳定」混为一谈 → 归并稳定但不原地，堆排原地但不稳定。
3. Shell 最后一趟选 QuickSort，理由是「Shell 也不稳定，像快排」→ 稳定性不是判据，$\text{gap}=1$ 的定义才是。
4. 认为 Shell 最后一趟「只做 1 次比较」→ 它仍要完整扫一遍 $n-1$ 次比较。
5. 链表归并也答 $\Theta(n)$ → 链表版只要 $O(\log n)$ 递归栈。

### 变体

- 问 `which needs the least auxiliary space` → 选择 / 插入 / 堆排（$O(1)$）并列，注意别选快排。
- 增量换成 Knuth 的 1, 4, 13, 40, … → 最后一趟仍是 1，答案不变。
- 问 Shell 的最坏时间复杂度 → 取决于增量序列，$n/2$、$n/4$ … 这一族是 $\Theta(n^2)$，不是 $n\log n$。
- 问「which sorting algorithm is stable and in-place」→ 冒泡、插入（归并稳定但不原地，堆排原地但不稳定）。
- 问「which is neither stable nor in-place」→ 快排（不稳定，且要栈）。
