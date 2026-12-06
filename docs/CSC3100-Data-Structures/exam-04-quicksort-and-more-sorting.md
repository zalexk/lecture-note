---
title: 精 04 快速排序与其他排序（Quicksort & More Sorting）
---

# 快速排序与其他排序（Quicksort & More Sorting Algorithms）

> 基于课件（PDF/PPT）整理，对应 Lecture 11–12。冒泡/选择/插入/归并这些基础排序见本系列基础篇笔记；堆排序（HeapSort）见本系列 exam-09-heap。

::: tip TL;DR
快速排序（quicksort）是实践中最快的比较排序：随机选一个 pivot，用 **partition** 把数组分成「小于 pivot | pivot | 大于 pivot」三段，再对两段递归。partition 的手算过程是本课题最高频考点，必须练到闭眼能画。最坏 $O(n^2)$（每次 pivot 都分到 1 和 n−1），期望 $O(n\log n)$（用指示变量 + 调和级数证明），且 pivot 随机化后最坏情况几乎不可能出现。比较排序有下界 $\Omega(n\log n)$（决策树证明），要突破它只能不比较：ShellSort、CountingSort、BucketSort、RadixSort 各有适用前提。最后一张 10 种排序对比表（稳定性/时间/空间）是填空题常客。
:::

## 1 为什么还需要快速排序

归并排序（merge sort）已经是 $O(n\log n)$ 了，为什么还要 quicksort？因为 merge 要借一个额外数组，来回拷贝数据；quicksort 的 partition 直接在原数组上交换，**不占额外空间**（in-place）。

同样是期望 $O(n\log n)$，quicksort 实践中通常比 merge sort 快 2–3 倍（常数小、缓存友好）。所以它是「已知实践中最快的排序算法」。

## 2 前置：随机化算法（randomized algorithms）

之前学的算法都是**确定性**（deterministic）的：同样输入，每次执行过程完全一样。随机化算法多了一个原语 $\operatorname{random}(x,y)$——从 $[x,y]$ 里均匀随机取一个整数。

> [!NOTE] 为什么谈「期望」
> 随机算法的运行代价是一个**随机变量**（random variable），可能每次都不同，甚至（概率极小地）不停止，所以对它不谈最坏、只谈**期望**（expected）代价 $E[X]$。

一个经典例子 flipCoin：反复掷随机数直到掷出 1。$X=2i$ 的概率是 $1/2^i$，故 $E[X]=2\sum_{i\ge1} i/2^i=4=O(1)$——虽然理论上可能永远不停，期望却是常数。

## 3 快速排序总框架

分治三步：随机选一个元素作 **pivot**（基准），partition 把剩下的元素分成「小于 pivot 的左段」和「大于 pivot 的右段」，然后对左右两段递归，长度为 0 或 1 时直接返回。

```java
// 快速排序骨架（随机化版本）
void quicksort(int[] arr, int left, int right) {
    if (left >= right) return;
    int pivot = RANDOM(left, right);      // 随机选 pivot 下标
    int p = partition(arr, left, right, pivot);
    quicksort(arr, left, p - 1);          // 排左段
    quicksort(arr, p + 1, right);         // 排右段
}
```

partition 只做一件事：给定数组、区间端点和 pivot 下标，把区间整理成三段，并**返回 pivot 的新下标**——这个下标就是左右子问题的分界。

## 4 partition：全书最值得手算的一步

**Lomuto 写法**思路：先把 pivot 换到区间末尾；用一个指针 `nextsmallpos` 记录「下一个放小于 pivot 元素的位置」，`j` 从左到右扫，遇到比 pivot 小的就和 `nextsmallpos` 交换并把后者右移；扫完后把 pivot 换回 `nextsmallpos` 处。

```java
int partition(int[] arr, int left, int right, int pivot) {
    int pivotVal = arr[pivot];
    swap(arr, right, pivot);            // pivot 先搬到末尾
    int nextsmallpos = left;
    for (int j = left; j < right; j++) {
        if (arr[j] < arr[right]) {      // 比 pivot 小
            swap(arr, nextsmallpos, j);
            nextsmallpos++;
        }
    }
    swap(arr, nextsmallpos, right);     // pivot 归位 // [!code highlight]
    return nextsmallpos;                // 返回 pivot 新位置 // [!code highlight]
}
```

```python
def partition(arr, left, right, pivot):
    arr[right], arr[pivot] = arr[pivot], arr[right]
    nextsmallpos = left
    for j in range(left, right):
        if arr[j] < arr[right]:
            arr[nextsmallpos], arr[j] = arr[j], arr[nextsmallpos]
            nextsmallpos += 1
    arr[nextsmallpos], arr[right] = arr[right], arr[nextsmallpos]
    return nextsmallpos
```

走一遍这个经典例子：数组 `4 2 3 6 9 5 7`，随机选中下标 3（值 6）。先把 6 换到末尾得 `4 2 3 7 9 5 6`，然后 j 扫描、小于 6 的依次沉到左边，最后 pivot 归位到下标 4：

![一趟 partition 的四个关键瞬间](img/exam04-fig01-partition-steps.png)

*图 1　Lomuto partition 手算过程（数据取自课件原例）：j 扫描时小于 6 的元素被换到绿色区，最后一步把末尾的 6 换回绿色区右边界，返回 4。中间 j=3、j=4 时 7、9 都不小于 6，数组不变。*

> [!TIP] 手算口诀
> ① pivot 换到末尾；② j 扫全区间，小的进绿区；③ pivot 与绿区右边界交换、返回该下标。考试写答案时把每一步的数组都抄下来，标出 `nextsmallpos` 和 `j` 的位置。

> [!CAUTION] 常见错误
> ① 忘了先把 pivot 换到末尾，扫描时把自己也当成普通元素比较；② 比较条件写成 `<=`——等于 pivot 的元素也会被换进左区，不影响正确性但增加交换次数；③ 归位时交换的下标写成 `right` 而不是 `nextsmallpos`。

## 5 确定性版本：median-of-three + 双指针

随机 pivot 不好实现确定性分析，工程上常用 **median-of-three**（三者取中）：取区间首、中、尾三个元素的中位数作 pivot，排序这三个位置后把 pivot 换到 `right-1` 处，返回它的值。

```java
private static int median3(int[] a, int left, int right) {
    int center = (left + right) / 2;
    if (a[center] < a[left])  swap(a, left, center);
    if (a[right]  < a[left])  swap(a, left, right);
    if (a[right]  < a[center]) swap(a, center, right);
    swap(a, center, right - 1);   // pivot 藏到倒数第二位
    return a[right - 1];
}
```

partition 改用**双指针**：`i` 从左向右找第一个 $\ge$ pivot 的元素，`j` 从右向左找第一个 $\le$ pivot 的元素，相遇前就交换两者；`i`、`j` 交叉后，把藏在 `right-1` 的 pivot 与 `a[i]` 交换归位。

```java
private static void quicksort(int[] a, int left, int right) {
    if (left + CUTOFF > right) {          // 小区间直接插入排序
        insertionSort(a, left, right); return;
    }
    int pivot = median3(a, left, right);
    int i = left + 1, j = right - 2;
    while (true) {
        while (i <= j && a[i] <= pivot) i++;
        while (i <= j && a[j] >  pivot) j--;
        if (i > j) break;                 // i、j 交叉，结束 // [!code highlight]
        swap(a, i, j);
    }
    swap(a, i, right - 1);                // pivot 归位 // [!code highlight]
    quicksort(a, left, i - 1);
    quicksort(a, i + 1, right);
}
```

完整例子：`8 1 4 9 6 3 5 2 7 0`，median-of-three(8, 6, 0) = 6，把 6 藏到倒数第二位得 `0 1 4 9 7 3 5 2 6 8`，之后 i、j 相向移动、两次交换，交叉后归位得 `0 1 4 2 5 3 6 9 7 8`——6 左边全 $\le$ 6，右边全 $\ge$ 6。

> [!TIP] CUTOFF 是加分项
> 区间小于常数阈值（如 10 个元素）时改用 insertion sort，省掉递归开销。手算大题里若题目要求「小区间用插入排序」，别忘了最后这一步。

## 6 复杂度分析

### 6.1 最坏 $O(n^2)$：pivot 总是分出 1 和 n−1

每次 partition 都极度失衡（一边 1 个元素、一边 n−1 个）时，递推式为：

$$T(n) = T(n-1) + T(1) + n,\qquad T(1)=\Theta(1)$$

求和得 $T(n)=\Theta(n^2)$。递归树退化成一条链，每层代价不超过 $n$、共 $n$ 层：

![两种 pivot 命运的递归树](img/exam04-fig02-recursion-trees.png)

*图 2　左：最坏分裂，递归树退化成链，总代价 $\Theta(n^2)$；右：9-to-1 分裂，树高只有 $\log_{10/9}n$ 层，每层代价 $\le n$，仍是 $\Theta(n\log n)$。*

> [!WARNING] 什么时候会踩到最坏？
> **输入已经（几乎）有序**，而 pivot 又固定取首/尾元素时，每次都是 1 和 n−1 分裂。这就是「拿快排排有序数组反而最慢」的经典陷阱。解法：随机选 pivot，或 median-of-three（有序数组取三者中位数正好能平衡）。

### 6.2 好消息：只要不是 1 : n−1，基本就是 $O(n\log n)$

最好情况两边各 $n/2$：$T(n)=2T(n/2)+\Theta(n)=\Theta(n\log n)$。即便每次都是 9:1 分裂，树高也只有 $\log_{10/9}n$，总代价仍是 $\Theta(n\log n)$（见图 2 右）。

### 6.3 平均 $O(n\log n)$：指示变量证明（考点）

设 $e_i$ 是第 $i$ 小的元素。关键观察：$e_i,e_j$（$i<j$）**被比较，当且仅当 $e_i,\dots,e_j$ 中第一个被选为 pivot 的恰是它们俩之一**——若中间某个元素先当 pivot，它俩就被分到两边、再也不会比较。

于是 $\Pr(X_{i,j}=1)=\dfrac{2}{j-i+1}$，由期望的线性性：

$$E[X]=\sum_{1\le i<j\le n}\frac{2}{j-i+1}=2\sum_{x=1}^{n-1}\frac{n-x}{x+1}=2(n+1)\sum_{x=2}^{n}\frac{1}{x}-2(n-1)$$

中间那截是**调和级数**（harmonic series）$\frac12+\frac13+\cdots=O(\log n)$，故 $E[X]=O(n\log n)$：随机化 quicksort 的期望比较次数是 $O(n\log n)$。

## 7 比较排序的下界：$\Omega(n\log n)$

> [!IMPORTANT] 定理
> 任何**基于比较**的排序算法，最坏情况都要 $\Omega(n\log n)$ 次比较。

证明思路（决策树 decision tree）：排序 $n$ 个互异元素的结果有 $n!$ 种可能，决策树的每个叶对应一种结果，所以至少要有 $n!$ 个叶。高度为 $k$ 的二叉树最多 $2^{k-1}$ 个叶，于是 $2^{k-1}\ge n!$，即 $k\ge \log_2(n!)+1$。再用 $\log_2 n!=\sum_{i=1}^{n}\log i\ge \frac{n}{2}\log\frac{n}{2}=\Omega(n\log n)$ 收尾。

想了解更多请看 https://www.hello-algo.com/chapter_sorting/ （「排序算法」章节的对比与小结部分）。

**想突破 $\Omega(n\log n)$？唯一的办法是不比较。** 下面四个算法就是靠「利用键的结构」换来更快的。

## 8 ShellSort（希尔排序）

**解决的问题**：插入排序只会搬邻居，慢就慢在元素每次只能挪一格。ShellSort 让元素先大步跳：用增量序列 $h_t,\dots,h_2,h_1$（$h_1=1$）倒着来，每趟对相距 $h_k$ 的子序列做插入排序。

一个标准例子（增量 1, 3, 5，倒序使用）：13 个数先 5-sort、再 3-sort、最后 1-sort（就是普通插入排序）。每趟之后数组「更接近有序」，最后一趟的搬动就很少。

```java
public static void shellSort(int[] a) {
    for (int gap = a.length / 2; gap > 0; gap /= 2)
        for (int i = gap; i < a.length; i++) {
            int tmp = a[i];
            int j = i;
            for (; j >= gap && tmp < a[j - gap]; j -= gap)
                a[j] = a[j - gap];
            a[j] = tmp;
        }
}
```

- 最坏：某些增量序列下 $\Theta(n^2)$——经典反例：把最大的 $n/2$ 个数放在偶数下标、用 $\{\dots,8,4,2,1\}$ 增量，最后一趟前它们仍钉在偶数位，逆序数 $\Theta(n^2)$。
- 平均复杂度至今是**公开难题**，依赖增量序列的选择（常见教材表格写平均 $O(n^{1.3})$，是经验值）。
- 不稳定，额外空间 $O(1)$。

> [!WARNING] 课件笔误
> 课件对比表把 ShellSort 的最好时间写成 $O(n)$。按上面 `gap /= 2` 的实现，至少要跑 $\log n$ 趟、每趟至少扫一遍数组，最好情形应为 $O(n\log n)$。

## 9 CountingSort（计数排序）

**解决的问题**：如果键只是 $[0, m-1]$ 里的整数，比较都是浪费——直接「按下标入桶」就行，一次比较都不用。

三步：① 开 $m$ 个空桶 $b[0..m-1]$；② 扫一遍输入，$b[s[i]]{+}{+}$；③ 按桶号从小到大、按计数把元素写回数组。

![计数排序的桶示意](img/exam04-fig03-counting-buckets.png)

*图 3　计数排序手算（课件原例，值域 $[0,4]$）：输入 `4 2 1 2 0 3 2 1 4 0 2 3 0` 入桶后按桶号倒出，得 `0 0 0 1 1 2 2 2 2 3 3 4 4`。*

- 时间 $O(n+m)$，空间 $O(m)$；**稳定**（按计数顺序写回时保持原相对次序）。
- 代价由 $m$ 决定：键的范围很大时（比如最小值本身极大、或取值稀疏），$m$ 个桶又费时又费空间。
- 补救一：全体键减去最小值（平移），桶数从 $m$ 降到极差；补救二：见下面的 RadixSort。

## 10 BucketSort（桶排序）

**解决的问题**：键是 $[0,1)$ 里的**实数**，没法开无数个桶。做法：把 $[0,1)$ 均分成 $n$ 个桶，值落在哪段就进哪个桶（$B[\lfloor nA[i]\rfloor]$），每个桶内部再 QuickSort，最后按桶号顺序拼接。

```text
BUCKET-SORT(A, n)
for i = 1 to n:  把 A[i] 插入桶 B[⌊n·A[i]⌋]      # O(n)
for i = 0 to n-1: 用 QuickSort 排 B[i]            # O(n)
按顺序拼接 B[0..n-1] 并返回                        # O(n)
```

期望 $O(n)$：输入假设是**均匀分布**，每个桶期望只有 $O(1)$ 个元素，桶内排序期望 $O(1)$。

> [!CAUTION] 最坏会退化到 $O(n^2)$
> 均匀分布只是假设：如果所有元素挤进同一个桶，就变成对一个长度 $n$ 的数组做 QuickSort，最坏 $O(n^2)$。答题时要写清「期望 $O(n)$、最坏 $O(n^2)$、依赖均匀分布假设」。

## 11 RadixSort（基数排序）

**解决的问题**：CountingSort 怕值域大。RadixSort 的想法是**按位拆开**：对每一位（从最低位 LSD 到最高位 MSD）分别做一次稳定的分桶（每趟只需要 10 个桶，即基 B 的队列），d 位数的键 d 趟搞定。

经典例子 `170, 045, 075, 090, 002, 024, 802, 066`，三趟后有序：

![基数排序三趟分桶](img/exam04-fig04-radix-passes.png)

*图 4　LSD 基数排序（课件原例）：第 1 遍按个位、第 2 遍按十位、第 3 遍按百位分桶，每遍都按桶号从小到大重新串起来。*

```java
// d 位十进制数，每趟用 10 个队列稳定分桶
void radixsort(int A[], int n, int d) {
    for (int i = 0; i < d; i++)
        bucketsort(A, n, i);   // 按第 i 位稳定排序
}
```

> [!IMPORTANT] 正确性靠「稳定」+「从低位开始」
> 归纳证明：做完第 $i$ 遍后，低 $i$ 位已经有序。第 $i+1$ 遍比较第 $i+1$ 位时，若两位不同直接分出大小；若相同，顺序由低 $i$ 位决定——归纳假设保证已排好，但前提是**每一遍都必须稳定排序**。

- 复杂度 $O(k\cdot(M+n))$：每趟初始化 $M$ 个队列 $O(M)$、分配 $O(n)$。当位数 $k$ 是常数、且 $M=O(n)$ 时，总计 $O(n)$——线性时间排序。
- 稳定；额外空间 $O(n)$（队列装元素本体）。
- **不能从最高位（MSD）开始**：高位相同的数，先后次序要由低位决定，而此时低位还没排——除非改写成递归的分桶-逐桶递归版本，课件不涉及。
- 既然 RadixSort 是 $\Theta(n)$，为什么 QuickSort 仍常用？① 常数因子小；② QuickSort 原地排序，RadixSort 要额外内存。

> [!TIP] 实现细节
> 每趟的「桶」用**队列**（先进先出）而不是只存计数——因为必须保留元素本体，且同一桶内要保持上一趟的相对次序。取第 $d$ 位：$\lfloor x/10^d\rfloor \bmod 10$。

## 12 十种排序大对比（高频填空表）

| 排序算法 | 稳定 | 最好 | 平均 | 最坏 | 额外空间 |
| --- | :-: | :-: | :-: | :-: | :-: |
| Bubble sort | ✓ | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| Insertion sort | ✓ | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| Selection sort | ✗ | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| MergeSort | ✓ | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(n)$ |
| HeapSort | ✗ | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(1)$ |
| QuickSort | ✗ | $O(n\log n)$ | $O(n\log n)$ | $O(n^2)$ | $O(1)$ |
| ShellSort | ✗ | $O(n\log n)$ | $O(n^{1.3})$ | $O(n^2)$ | $O(1)$ |
| CountingSort | ✓ | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | $O(k)$ |
| BucketSort | ✓ | $O(n)$ | $O(n+k)$ | $O(n^2)$ | $O(k)$ |
| RadixSort | ✓ | $O(nk)$ | $O(nk)$ | $O(nk)$ | $O(n)$ |

（ShellSort 最好时间一行按第 8 节的更正填写。CountingSort 表中的 $k$ 即值域大小 $m$；BucketSort 最坏对应「全挤进一个桶」；RadixSort 的 $k$ 是位数。）

> [!NOTE] 稳定是什么、为什么重要
> **稳定**（stable）：键相等的元素排完序后保持原来的相对次序。它支撑了多关键字排序——先按次要键排、再按主键**稳定**排，结果等效于按主键、平局按次键。RadixSort 的正确性正是建立在这上面。

## 13 考试雷达

典型题型（按出现频率排）：

- **手算一趟 partition**：给数组 + 指定 pivot（随机化或 median-of-three 版本），写出每步数组和指针位置，最后给出 pivot 归位下标。十次考试出八次的节奏，见第 4、5 节和图 1。
- **最坏情形识别**：「输入有序 + pivot 固定取端点 → $O(n^2)$」，并能写出递推式 $T(n)=T(n-1)+T(1)+n$ 或画出链状递归树。
- **期望分析**：写 $\Pr(X_{i,j}=1)=2/(j-i+1)$ 的理由 + 调和级数收尾；或 flipCoin 型期望计算。
- **决策树下界**：$n!$ 个叶 $\Rightarrow$ 高度 $\ge \log_2(n!)+1 \Rightarrow \Omega(n\log n)$，可能要求简述证明。
- **非比较排序应用题**：给一批整数/小数/多位数，选合适的算法并给出桶划分与每趟结果（计数/桶/基数各一道手算）。
- **对比表填空**：稳定性 × 时间 × 空间，特别注意 QuickSort 不稳定、最坏 $O(n^2)$，以及 Shell/Counting/Bucket/Radix 的适用条件。

常见陷阱：

- RadixSort 从最高位开始（错，要 LSD）；或每遍用了不稳定排序。
- CountingSort 忘了值域假设，对大范围键硬开桶。
- BucketSort 把「最坏 $O(n^2)$」写成 $O(n\log n)$。
- 双指针 partition 里 pivot 相等元素的处理（`<=` 与 `>` 的不对称，见第 5 节代码）。
- 「快排平均 $O(n\log n)$」写成「最坏 $O(n\log n)$」。

和相邻课题的对比：与归并排序同为分治，但 quicksort 的工夫花在**分**（partition）、merge 的工夫花在**合**（merge），详见本系列归并那篇；HeapSort 见 exam-09-heap；基础四种排序的手算见基础篇。

练习 1：对 `5, 7, 4, 1, 0, 2, 9` 用第 5 节的确定性 quicksort 排一趟（median-of-three 取 pivot），写出最终数组与 pivot 位置。

> [!TIP] 参考答案
> 首/中/尾 = 5, 1, 9，median-of-three 得 pivot 5：排好三个锚点得 `1, 7, 4, 5, 0, 2, 9`，把 5 换到 right−1 得 `1, 7, 4, 2, 0, 5, 9`。i 从 1 停在 7（$\ge5$），j 从 4 停在 0（$\le5$），交换得 `1, 0, 4, 2, 7, 5, 9`；继续，i 走到 7（下标 4），j 退到下标 3 后交叉，pivot 归位交换 a[4] 与 a[5]：`1, 0, 4, 2, 5, 7, 9`。pivot 5 在下标 4，左段 `1 0 4 2`、右段 `7 9` 待递归。

练习 2：用 CountingSort 排 `4, 3, 2, 1, 5, 2, 4, 1, 2, 0, 4, 2, 0`（写出桶数组），并回答：若序列中最小值极大，还能直接用吗？

> [!TIP] 参考答案
> 值域 $[0,5]$，计数数组 `b = (2, 2, 4, 1, 3, 1)`（对应 0 到 5），输出 `0 0 1 1 2 2 2 2 3 4 4 4 5`。最小值极大时先判断：平移（全体减去 min）后若极差仍小就能用；极差也大就得换 RadixSort 按位分桶，或直接比较排序。

练习 3：用 BucketSort 排 `0.81, 0.65, 0.91, 0.61, 0.55, 0.71`（6 个桶），写出每个桶的内容与最终输出。

> [!TIP] 参考答案
> 下标 $\lfloor 6x\rfloor$：0.81→4，0.65→3，0.91→5，0.61→3，0.55→3，0.71→4。桶 3 内排序得 0.55, 0.61, 0.65；桶 4 得 0.71, 0.81；桶 5 得 0.91。拼接输出 `0.55 0.61 0.65 0.71 0.81 0.91`。
