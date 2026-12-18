---
title: 09 二叉搜索树（Binary Search Trees）
---

# 09 二叉搜索树

> **真题分布**：23JA 1(6)（3 分，p3）、3(1)（4 分，p3）、3(2)（1 分，p3）、3(4)（1 分，p3）、3(5)（4 分，p3）、3(6)（6 分，p3）；A 5(1)（5 分，p6）、5(2)（10 分，p6）；D 5(2)（4 分，p22）、6(1)（10 分，p22）、6(2)（5 分，p22）；E 1(5)（3 分，p23）、1(9)（3 分，p24）、5(2)（5 分，p25）、6(1)（15 分，p25）、6(2)（5 分，p25）；F 1(5)（2 分，p26）、2Q1(b)（5 分，p26）、2Q3（15 分，p27）、2Q5(a)（7 分，p28）、2Q5(b)（8 分，p28）；G 1(9)（3 分，p31）、6(1)（8 分，p32）、6(2)（3 分，p32）；H 1(1)（2 分，p7）、7（10 分，p10）；22SU 1(1)（2 分，p1）、1(5)（2 分，p2）、7（10 分，p5）；22SP 7（10 分，p2）—— 共 30 题 171 分。
> **考频**：★★★★★（11 套卷中 9 套出现；从 2 分选择题到 15 分画树题都能出，且每年至少一道画树或删除题）

> **一句话**：BST 在卷面上只有四件事——按插入序列画树、按规则删结点、用中序读出有序序列、回答「什么时候退化成链」。

## 这个课题在考什么

BST 的题面不一定出现「binary search tree」四个字：它可能是一句「insert ... draw the result」，也可能只给一个递归函数问「what does it return」。判断标准只有一个——题目是否依赖「左子树全小、右子树全大」这条有序性。

卷面要求分四层：画（按序列建树、插入、删除）、读（中序、前驱后继、第 $k$ 小）、判（是否 BST、是否同多重集、能否由前序重构）、算（best/worst 复杂度、tree sort 的最坏情况）。

分值从 1 分的「平均建树复杂度」到 15 分的「插入 + 删除画两棵树」都有。画树题给分细：根、每条边、删除后的替代关系都单独算分，所以必须把 L/R 写全，不能只画个大概。

为什么年年考：BST 是「有序 + 递归 + 复杂度」三件事的交点。它往前接树的遍历（第 08 章），往后接 AVL 的旋转（第 10 章）；tree sort 又把第 05 章的比较排序下界串起来。

**卷面形式与分值**：画树 4–15 分，读中序 2–3 分，第 $k$ 小/中位数 5–6 分，复杂度 1–10 分，判定/重构 4–8 分，最小高度 10 分。

**与其它章节的接口**：前置是 [08 树与二叉树](final-08-tree-and-binary-tree.md) 的遍历、高度、递归；[05 比较排序](final-05-comparison-sorting.md) 提供 $\Omega(n\log n)$ 的下界。后续是 [10 AVL树与平衡](final-10-avl-tree-and-balance.md)：23JA 3(3) 的「是否平衡」归第 10 章，本章只讲 BST 本身。tree sort 与 [07 堆与堆排序](final-07-heap-and-heapsort.md) 对照：堆排序最坏 $O(n\log n)$，tree sort 最坏 $O(n^2)$。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | BST 性质 | 对每个结点 $x$：左子树所有键 $<x.key<$ 右子树所有键 | 画树、判定 BST、删除后自检 |
| 2 | 中序 | 左-根-右；BST 的中序是升序 | 2 分选择题直接选升序；第 $k$ 小 |
| 3 | 高度 | 空树 $-1$，叶 $0$；单位是边 | 复杂度先写 $O(h)$，再代极端 |
| 4 | 查找 / 插入 | 从根比较，小于走左，大于走右 | 画插入路径 |
| 5 | 删除 0/1 个孩子 | 叶直接删；一个孩子由孩子顶替 | 画删除题 |
| 6 | 删除 2 个孩子 | 后继 = 右子树最小；前驱 = 左子树最大；复制键后删替代结点 | "all standard results" 写两种 |
| 7 | 建树 | $n$ 次插入；平均 $\Theta(n\log n)$，最坏 $\Theta(n^2)$ | 复杂度题 |
| 8 | tree sort | 建 BST + 中序；最坏 $O(n^2)$ | 23JA 3(4)(5) |
| 9 | 第 $k$ 小 | 中序计数 $O(h+k)$；带子树大小 $O(h)$ | 代码题 |
| 10 | 最小高度 | 中位数递归；$n=2^d-1$ 时高 $d-1$ | 插入顺序题 |
| 11 | 判定 BST | 传上下界 $(low,high)$，不是只看父子 | 代码题 |
| 12 | 前序重构 | 首元素为根，其余按大小分两段 | 简答题 |
| 13 | 前驱 / 后继 | 左子树最大 / 右子树最小；否则最近左转 / 右转祖先 | 22SU 1(5) |

**第一件容易混的事：中序不是前序。** BST 的中序（左-根-右）一定升序；前序是「根-左-右」，后序是「左-右-根」，都不保证有序。看到「sorted sequence」先想到中序。

**第二件：删除两个孩子有两个正确答案。** 后继（右子树最小）和前驱（左子树最大）都合法，替换后树形不同但都满足 BST。题目说 "all standard results" 时必须写两种；只说 "delete" 时写一种并注明另一种也可。

**第三件：平均 $O(\log n)$ 有前提。** 普通 BST 的 $O(\log n)$ 是「随机插入顺序」或「树平衡」下的平均/最好情况；有序输入会退化成链，最坏 $\Theta(n)$。

**第四件：判定 BST 要看祖先传下来的区间。** 只比较每个结点和它的左右孩子不够：左子树里的某个结点可能比根大。正确做法是传 $(low, high)$，向左收紧上界，向右收紧下界。

> **本章口诀**：左小右大中序升，插入顺着比较走；删除两孩找后继，建树最怕有序流。

## 一条通式与一张归纳表

**通式（做题流程）**：1. 先定任务：画树、读序、判性质、算复杂度。2. 画树：第一个键为根；之后每个键从根开始比，小于走左，大于走右，走到空位挂上。3. 删除：0/1 个孩子直接接；2 个孩子选后继（右子树一路向左）或前驱（左子树一路向右），复制键，再删除替代结点。4. 自检：中序必须升序；结点数 $=$ 原数 $\pm$ 操作数；每个结点落在祖先给的区间内。5. 算复杂度：先写 $O(h)$，再代 $h_{\min}=\lceil\log_2(n+1)\rceil-1$ 与 $h_{\max}=n-1$。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| "Insert ... draw the BST" | 09.2 / 09.3 | 逐层比较，挂到空位 | §09.2 |
| "Delete ... two children" | 09.3 | 后继或前驱，两种都写 | §09.3 |
| "Best/worst complexity" | 09.1 / 09.4 | $O(h)$，代链/平衡 | §09.4 |
| "tree sort" | 09.5 | 建树 + 中序；有序输入 $O(n^2)$ | §09.5 |
| "k-th smallest / median" | 09.6 | 中序计数；带 size 走子树 | §09.6 |
| "minimum height insertion order" | 09.7 | 中位数先插 | §09.7 |
| "is BST / same values" | 09.8 | 上下界；中序比较 | §09.8 |
| "reconstruct from preorder" | 09.9 | 根 + 分割 | §09.9 |
| "predecessor / successor" | 09.10 | 左子树最大 / 右子树最小 | §09.10 |

## 题型 09.1 BST 的概念与复杂度选择题

### 识别特征

- 题干只有一两句话，选项是复杂度组合或定义判断。
- 关键词：balanced BST、ordinary BST、best-case / worst-case、which statement is true、when does a BST reach its worst case。
- 分值 2–5，不要求画树；常常是整卷第一道选择题。

### 原题

> **来源**：H 1(1)（2 分 · PDF p7）
> **同题**：22SU 1(1)（2 分，p1）——题干与选项相同，仅排版空格不同。

(1) What is the typical complexity of searching for an element in a balanced BST?
A. $O(1)$
B. $O(\log n)$
C. $O(n)$
D. $O(n\log n)$

> **来源**：E 1(5)（3 分 · p23）
> **同题**：G 1(9)（3 分，p31）——选项措辞从 "and" 换成逗号，答案相同。

(5) What are the best-case and worst-case complexities of inserting a key into an ordinary BST with n nodes?
A. $O(1)$, $O(\log n)$
B. $O(1)$, $O(n)$
C. $O(\log n)$, $O(\log n)$
D. $O(\log n)$, $O(n)$

> **来源**：F 1(5)（2 分 · p26）

(5) Which statement is true?
A. Preorder and postorder always determine a binary tree.
B. A BST cannot be reconstructed from its postorder traversal.
C. BST insertion has worst-case time $O(\log n)$.
D. BST deletion has average-case time $O(\log n)$.

> **来源**：F 2Q1(b)（5 分 · p26）

(b) Explain when a BST reaches its worst case.

### 官方答案

**H 1(1) / 22SU 1(1): B.** A balanced BST has height $\Theta(\log n)$, so a search follows at most a logarithmic-length path.

**E 1(5) / G 1(9): B.** Insertion can stop next to the root in constant time, but a chain can require $n$ steps.

**F 1(5): D.** Under the usual random-BST assumption, one deletion is expected $O(\log n)$. A fails because preorder plus postorder does not determine a general binary tree with a single-child node; B fails because a BST can be reconstructed from its postorder; C fails for an ordinary unbalanced BST.

**F 2Q1(b):** A BST reaches its worst case when the keys arrive in sorted or reverse-sorted order. The tree degenerates into a chain of height $n-1$, and search, insertion, and deletion all become $\Theta(n)$.

### 解题步骤

1. 先圈限定词：balanced / ordinary / average / worst。看到 balanced 直接给 $O(\log n)$；看到 ordinary 必须分 best 与 worst。
2. 复杂度题画两个极端：best 画「新键挂在根的空孩子上」，只比较 1 次；worst 画「每个结点只有一个孩子」的链，比较 $n$ 次。
3. 选择题逐项找反例：A 用「只有一个孩子的结点」说明前序+后序不唯一；B 的反例正是 BST 自己——后序末元素是根，按键值分成左右两段即可重构；C 用有序插入的链；剩下 D。
4. 5 分简答写三句：触发条件（有序/逆序插入）→ 树形（链，高 $n-1$）→ 后果（查找、插入、删除都 $\Theta(n)$）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| balanced BST → $O(\log n)$ | 平衡树高 $\Theta(\log n)$，查找只走一条根到叶的路径 | 不能套普通 BST 的最坏 $O(n)$；题干有 balanced |
| insertion best $O(1)$ | 新键可以直接挂在根的空孩子上 | 不能因为「树有 $n$ 个结点」就写 $O(\log n)$；best 只看这一次操作 |
| insertion worst $O(n)$ | 链高 $n-1$，每次只往一个方向走 | 不能写 $O(\log n)$；普通 BST 没有平衡保证 |

> **验证**：概念题，按教材定义逐条对照，无需求值。

### 易错点

1. 把「balanced BST」当成「BST」→ 普通 BST 查找最坏 $O(n)$；看到 balanced 才写 $O(\log n)$。
2. 把 insertion 的 best 写成 $O(\log n)$ → 空树插入或挂在根旁是 $O(1)$；只有走到深处才是 $O(h)$。
3. 认为 F1(5) 的 B 对 → BST 的后序可以重构：最后一个元素是根，前面的键按大小分成左右两段。

### 变体

- 问 search 的 best/worst → best $O(1)$（根就是目标），worst $O(n)$（链）。
- 问 delete 的 best → 删除根且根至多一个孩子，$O(1)$。
- 问 build 的平均/最坏 → $O(n\log n)$ / $O(n^2)$，见 §09.4。

## 题型 09.2 按插入序列画 BST，读中序

### 识别特征

- 题干给一个数组或一串键，要求 "draw the final BST"、"insert ... in that order"。
- 或者反过来：给插入序列，问 "inorder traversal"；此时往往不用真的画树。
- 也可能问「交换两个键的插入顺序，树是否相同」。

### 原题

> **来源**：23JA 3(1)（4 分 · PDF p3）（原卷无答案，以下为自推并已验证）

1) [4 marks] For a given array $A = [6, 32, 29, 28, 34, 11, 3, 2, 1, 33, 30, 45]$, Please draw the final binary search tree based on the given order of $A$.

> **来源**：23JA 1(6)（3 分 · p3）
> **同题**：E 1(9)（3 分，p24）——插入序列与四个选项完全相同。

6) Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?
A. 7 5 1 0 3 2 4 6 8 9
B. 0 2 4 3 1 6 5 9 8 7
C. 0 1 2 3 4 5 6 7 8 9
D. 9 8 6 4 2 3 0 1 5 7

> **来源**：G 6(2)（3 分 · p32）

(2) [3] Does inserting x then y always give the same updated BST as inserting y then x?

### 官方答案

**23JA 3(1):** With 6 as the root, inserting in the given order gives:

```text
6: L=3, R=32        3: L=2            2: L=1
1: leaf             32: L=29, R=34    29: L=28, R=30
28: L=11            11: leaf          30: leaf
34: L=33, R=45      33: leaf          45: leaf
```
Inorder: `[1, 2, 3, 6, 11, 28, 29, 30, 32, 33, 34, 45]`. The height is 4 (empty tree $-1$, leaf $0$).

**23JA 1(6) / E 1(9): C.** An inorder traversal of a BST visits the keys in ascending order; the inserted keys are exactly $0,1,\dots,9$.

**G 6(2): No.** With 9 as the root: inserting 5 then 7 gives `9: L=5`, `5: R=7`; inserting 7 then 5 gives `9: L=7`, `7: L=5`. The two trees have different shapes.

### 解题步骤

1. 第一个键直接做根。
2. 之后每个键从根开始：比当前结点小走左，大走右；走到空位就挂上，并在边上标 L 或 R。
3. 23JA 3(1) 的 12 步：6 根 → 32 右于 6 → 29 左于 32 → 28 左于 29 → 34 右于 32 → 11 先右于 6，再依次小于 32、29、28，左于 28 → 3 左于 6 → 2 左于 3 → 1 左于 2 → 33 左于 34 → 30 右于 29 → 45 右于 34。
4. 中序自检：左-根-右走一遍，必须是升序；23JA 3(1) 得到 12 个键的升序，说明没有挂错。
5. 选择题先看键集合：23JA 1(6) 插入的正好是 $0..9$ 各一次，BST 的中序必为 `0 1 2 3 4 5 6 7 8 9`，直接选 C，不必画树。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 23JA 3(1) 的根是 6 | 第一个插入的键没有比较对象，只能做根 | 不能先排序取中位数；那是 §09.7 的最小高度题 |
| 29 是 32 的左孩子 | 每个键都从根重新逐层比较 | 不能只看它和前一个键的关系 |
| 11 是 28 的左孩子 | $11<32$、$11<29$、$11<28$，连续三次向左 | 漏比一层就会把 11 挂到 29 或 32 左边 |

> **验证**：`_final_work/verify/ch09-bst.py` 的 `build()` / `dump()` / `inorder()` 复算 23JA 3(1)：中序为上述 12 个键的升序，`height()` 返回 4。

### 易错点

1. 把 11 挂在 29 左边 → 必须继续与 28 比较；11 是 28 的左孩子。
2. 把 30 与 33 的位置画反 → 30 是 29 的右孩子，33 是 34 的左孩子；两者分属不同的子树。
3. G 6(2) 答「一定不同」→ 也有相同的情形：两个键落在根的不同子树时，交换顺序不改变形状。

### 变体

- 给「插入若干键，再删除若干键」的混合序列 → 按时间顺序逐步画，不能把删除提前。
- 问「第几个插入的键成为根」→ 第一个；问「哪个键最深」→ 沿最长比较路径数边。

## 题型 09.3 BST 插入 / 删除画树

### 识别特征

- 题干出现 "Starting from the BST below, first ... then ..." 或 "Delete the root ... Draw all standard results"。
- 分值 5–15，必考画树；给分按根、每条边、替代关系分别算。
- 题面可能只说 delete，但官方答案常给后继/前驱两种；看到 "all standard results" 必须写两种。

### 原题

> **来源**：A 5(1)（5 分 · PDF p6）

(1) [5] Starting from the tree below, first delete key 15, then insert key 14. Draw the tree after each consecutive operation.

![A 5(1) 的起始 BST](img/ch09-A-q5-tree.png)
*图 09-1：A 5(1) 的起始 BST（15 为根）。D 6(1)、E 6(1)、G 6(1) 用同一棵树，只是操作不同；三张裁图与这张逐结点相同，不再重复贴。*

共同起始树（A/D/E/G 四题完全相同）：

```text
15: L=6, R=16       6: L=3, R=12        3: leaf
12: L=10, R=13      10: L=7             7: leaf
13: leaf            16: R=20            20: L=18, R=23
18: leaf            23: leaf
```
中序：`[3, 6, 7, 10, 12, 13, 15, 16, 18, 20, 23]`。

> **来源**：D 6(1)（10 分 · p22）

(1) [10] Starting from the BST below, first insert 14 and then delete 15. Draw the two updated trees.

> **来源**：E 6(1)（15 分 · p25）

(1) [15] Starting from the BST below, first insert 11 and then delete 6. Draw the two updated trees.

> **来源**：G 6(1)（8 分 · p32）

(1) [8] Starting from the BST below, first insert 17 and then delete 20. Draw both updated trees.

> **来源**：F 2Q3（15 分 · p27）

(a) [5] Insert 5, 6, 8, 2, 10, 11, 12, 7, 4, 1 into an initially empty BST in that order. Draw the result.
(b) [10] Delete the root from that tree. Draw all standard results if there is more than one.

### 官方答案

**A 5(1):** Deleting 15 has two valid results.

Successor 16 replaces 15:

```text
16: L=6, R=20       6: L=3, R=12        12: L=10, R=13
10: L=7             20: L=18, R=23      3,7,13,18,23: leaf
```
Insert 14 (path $16\to 6\to 12\to 13$; 14 becomes 13's right child):

```text
16: L=6, R=20       6: L=3, R=12        12: L=10, R=13
13: R=14            10: L=7             20: L=18, R=23
```
Predecessor 13 replaces 15:

```text
13: L=6, R=16       6: L=3, R=12        12: L=10
10: L=7             16: R=20            20: L=18, R=23
```
Insert 14 (path $13\to 16$; 14 becomes 16's left child):

```text
13: L=6, R=16       6: L=3, R=12        12: L=10
10: L=7             16: L=14, R=20      20: L=18, R=23
```
**D 6(1):** After inserting 14:

```text
15: L=6, R=16       6: L=3, R=12        12: L=10, R=13
13: R=14            10: L=7             20: L=18, R=23
```
Delete 15, successor 16 replaces it:

```text
16: L=6, R=20       6: L=3, R=12        12: L=10, R=13
13: R=14            10: L=7             20: L=18, R=23
```
Delete 15, predecessor 14 replaces it:

```text
14: L=6, R=16       6: L=3, R=12        12: L=10, R=13
10: L=7             16: R=20            20: L=18, R=23
```
**E 6(1):** After inserting 11:

```text
15: L=6, R=16       6: L=3, R=12        12: L=10, R=13
10: L=7, R=11       16: R=20            20: L=18, R=23
```
Delete 6, successor 7 replaces it:

```text
15: L=7, R=16       7: L=3, R=12        12: L=10, R=13
10: R=11            16: R=20            20: L=18, R=23
```
Delete 6, predecessor 3 replaces it:

```text
15: L=3, R=16       3: R=12             12: L=10, R=13
10: L=7, R=11       16: R=20            20: L=18, R=23
```
**G 6(1):** After inserting 17:

```text
15: L=6, R=16       6: L=3, R=12        12: L=10, R=13
10: L=7             16: R=20            20: L=18, R=23
18: L=17
```
Delete 20, successor 23 replaces it:

```text
15: L=6, R=16       6: L=3, R=12        12: L=10, R=13
10: L=7             16: R=23            23: L=18
18: L=17
```
Delete 20, predecessor 18 replaces it:

```text
15: L=6, R=16       6: L=3, R=12        12: L=10, R=13
10: L=7             16: R=18            18: L=17, R=23
```
**F 2Q3:** The resulting tree:

```text
5: L=2, R=6         2: L=1, R=4         6: R=8
8: L=7, R=10        10: R=11            11: R=12
1,4,7,12: leaf
```
Delete root 5, successor 6 replaces it:

```text
6: L=2, R=8         2: L=1, R=4         8: L=7, R=10
10: R=11            11: R=12            1,4,7,12: leaf
```
Delete root 5, predecessor 4 replaces it:

```text
4: L=2, R=6         2: L=1              6: R=8
8: L=7, R=10        10: R=11            11: R=12
```

### 解题步骤

1. 先把起始树抄成边表，每个结点一行，标清 L/R；不要只盯着图。
2. 插入：从根写下比较路径，最后一个空位挂上。D 插 14 走 $15\to 6\to 12\to 13$，14 是 13 的右孩子；E 插 11 走 $15\to 6\to 12\to 10$，11 是 10 的右孩子；G 插 17 走 $15\to 16\to 20\to 18$，17 是 18 的左孩子。
3. 删除 0/1 个孩子：让父指针跨过被删结点；叶直接把父指针置空，一个孩子由孩子顶替。
4. 删除 2 个孩子：后继 = 右子树一路向左的终点；把它的键抄到被删结点，再在右子树删它（它没有左孩子）。前驱 = 左子树一路向右的终点；同样抄键再删（它没有右孩子）。
5. 每次删除后中序自检：键少一个、仍升序。两孩子题写「两种都合法」，并分别画出。
6. 对比 A 5(1) 与 D 6(1)：A 先删 15，当时前驱是 13；D 先插 14，前驱变成 14。所以 A 的前驱版根是 13，D 的前驱版根是 14；顺序不能交换。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| A 5(1) 后继 16 | 右子树最小是 16，16 无左孩子，直接顶替 | 不能用 20；20 有左孩子 18，不是最小 |
| D 6(1) 先插 14 后删 15 | 插入改变前驱：14 成了 13 的右孩子，也是 15 的前驱 | 不能照抄 A 5(1) 的 13；操作顺序不同 |
| E 6(1) 删 6 用 7 | 6 的右子树最小是 7；7 有左孩子 3，顶替后 3 变 7 的左孩子 | 不能把 7 的整棵子树丢掉 |
| F 2Q3 删根 5 | 后继 6 / 前驱 4 都合法，两种结果形状不同 | 题目说 all standard results，不能只画一种 |

> **验证**：官方解答 p34–36（A）、p50（D）、p53（E）、p63（G）、p57（F）逐结点对照；另用 Python 按 `insert` / `delete` / `inorder` 复算 16 棵结果树，中序均为升序且恰少一个被删键。

### 易错点

1. 只画一种删除结果 → 两孩子题必须两种；"all standard results" 是明确信号。
2. 后继找成右孩子 → 后继是右子树最左，不是右孩子；E 6(1) 的后继是 7，不是右孩子 12。
3. 先删后插与先插后删混用 → A 5(1) 与 D 6(1) 的最终树不同；顺序改变前驱/后继。
4. 替代结点的孩子丢失 → E 6(1) 用 7 顶替 6 时，7 的左孩子 3 要接上；G 6(1) 用 18 顶替 20 时，17 仍在 18 左边。
5. 把「删 15 再插 14」与「插 14 再删 15」当成同一题 → 这是本章最典型的顺序陷阱。

### 变体

- 删除叶或只有一个孩子的结点 → 直接接，不涉及后继/前驱。
- 删除根 → 后继或前驱成为新根；F 2Q3(b) 就是这种。
- 给插入序列要求最终树 → 先建树，再按上述规则删。

## 题型 09.4 BST 操作的复杂度

### 识别特征

- 题干出现 "best-case and worst-case time complexities"、"time complexity to build a BST"、"on average"。
- 只问复杂度，不要求画树；答案必须同时给「用 $h$ 表示」和「代成 $n$」两层。
- 1 分题通常只填一个空；10 分题要分插入、删除、最好、最坏、平衡五个格子。

### 原题

> **来源**：A 5(2)（10 分 · PDF p6）

(2) [10] Analyze the best-case and worst-case time complexities of BST insertion and deletion.

> **来源**：23JA 3(2)（1 分 · p3）（原卷无答案，以下为自推并已验证）

2) [1 mark] What is the time complexity (on average) to build a binary search tree for an array?

### 官方答案

**A 5(2).** Insertion and deletion both take $O(h)$ time for tree height $h$.

- Best case: $\Theta(1)$. Inserting under the root, or deleting the root when it has at most one child, needs a constant number of comparisons and pointer changes.
- Worst case: $\Theta(n)$ when the tree is a chain. A deepest search, insertion, or deletion walks $n-1$ edges.
- In a balanced tree the worst case is $\Theta(\log n)$, because $h=\Theta(\log n)$.
- A two-child deletion may additionally follow a successor/predecessor path, still within $O(h)$.
- Iterative versions use $O(1)$ auxiliary space; recursive versions use $O(h)$.

**23JA 3(2).** $O(n\log n)$ on average. Building by $n$ successive insertions costs $n$ times the expected $O(\log n)$ search/insert cost of a random BST. The worst case is $O(n^2)$ for sorted input, and building from an already sorted array by median recursion is $\Theta(n)$.

### 解题步骤

1. 先写一句「所有操作都沿一条根到叶的路径走，所以是 $O(h)$」。这是采分点，不能直接跳到最后答案。
2. 插入：从根开始比较，每次下降一层；最好时第一个空位就在根下（1 次比较），最坏时走到链底（$n-1$ 次比较）。
3. 删除：先花 $O(h)$ 找到结点；0/1 个孩子只用改一个指针；2 个孩子再沿右子树向左（或左子树向右）走 $O(h)$，所以仍是 $O(h)$。
4. 代入 $h$：链 $h=n-1$ → $\Theta(n)$；平衡 $h=\lceil\log_2(n+1)\rceil-1$ → $\Theta(\log n)$。
5. 建树：$n$ 次插入，每次平均 $O(\log n)$ → $O(n\log n)$；有序输入每次退化到 $O(n)$ → $O(n^2)$。
6. 空间：迭代 $O(1)$；递归栈 $O(h)$，链上 $O(n)$。

### 答案复盘

| 操作 | 最好 / 平均 | 最坏 | 平衡树 | 理由 |
|---|---|---|---|---|
| search | $\Theta(1)$ | $\Theta(n)$ | $\Theta(\log n)$ | 根即命中 / 链底 / 高对数 |
| insert | $\Theta(1)$ | $\Theta(n)$ | $\Theta(\log n)$ | 根下空位 / 走到链底 |
| delete | $\Theta(1)$ | $\Theta(n)$ | $\Theta(\log n)$ | 根为叶或根只有一个孩子 / 先找再找后继 |
| build $n$ 次插入 | $\Theta(n\log n)$ | $\Theta(n^2)$ | — | 随机顺序 / 有序顺序 |

> **验证**：官方解答 p36–37 原文逐句对照；23JA 3(2) 用「$n$ 次插入 $\times$ 每次 $O(\log n)$」复算，并用链式输入 $1,\dots,n$ 得到 $n(n-1)/2=\Theta(n^2)$。

### 易错点

1. 把插入的最好情况写成 $\Theta(\log n)$ → 插在根下只要 1 次比较，是 $\Theta(1)$。
2. 把「建树平均」写成 $O(n)$ → 是 $n$ 次插入，$O(n\log n)$；$O(n)$ 只有「已排序数组 + 中位数递归」才成立。
3. 只写 $O(h)$ 不代 $h$ → 题目问 $n$，必须给出链 $\Theta(n)$、平衡 $\Theta(\log n)$ 两个端点。
4. 忘记删除还要找后继 → 两孩子删除是「查找 + 后继路径」，仍是 $O(h)$，但不能说成 $O(1)$。

### 变体

- 问 search 的复杂度 → 与 insert 同一张表，最好 $\Theta(1)$、最坏 $\Theta(n)$。
- 问「从有序数组建平衡 BST」→ 排序已给定，$\Theta(n)$；若先排序则 $O(n\log n)$。
- 问「AVL 上这些操作」→ 最坏也保证 $O(\log n)$，见第 10 章。

## 题型 09.5 tree sort 与中序

### 识别特征

- 题干出现 "sort an array by first building a binary search tree"、"tree sort"、"which traversal order"、"degrade to the worst case"。
- 常与「建树复杂度」「中序」连着考：先建 BST，再中序读出，就是 tree sort。
- 问「最坏」时答案不是 $O(n\log n)$，而是 $O(n^2)$；问「什么输入」时答有序/逆序/近似有序。

### 原题

> **来源**：23JA 3(4)(5)（5 分 · p3）（原卷无答案，以下为自推并已验证）

4) [1 mark] One wants to sort an array by first building a binary search tree (a.k.a., tree sort). Which traversal order of a binary tree can give a sorted sequence? preorder, inorder, or postorder?

5) [4 marks] What is the worst time complexity of tree sort? In which scenarios the time complexity of tree sort will degrade to be the worst case? Hint: the final structure of a binary search tree is highly dependent on the order of such an array. When the resulting binary search tree is unbalanced, the operations over the tree might be inefficient.

### 官方答案

（原卷无答案，以下为自推并已验证）

**23JA 3(4).** **Inorder.** A BST satisfies left subtree $<$ root $<$ right subtree at every node; inorder visits left-root-right, so it emits the keys in nondecreasing order. Preorder emits the root before its subtrees, and postorder emits it last; neither is sorted in general.

**23JA 3(5).** Worst case: $O(n^2)$. It happens when the input is already sorted (ascending or descending), or nearly sorted, so each insertion walks down the existing chain. Then the $i$-th insertion costs $i-1$ comparisons and the total is

$$
0+1+\cdots+(n-1)=\frac{n(n-1)}{2}=\Theta(n^2).
$$

With a random insertion order the expected height is $O(\log n)$, so tree sort is $O(n\log n)$ on average. It always uses $\Theta(n)$ extra space for the nodes, plus $O(h)$ stack for the inorder traversal.

### 解题步骤

1. 建树：从空树开始，按输入顺序逐个 `insert`；每个键从根比较，小于走左、大于走右，挂到空位。
2. 中序：递归「左-根-右」，把键依次写入输出数组；输出即升序。
3. 证明中序有序：对高度归纳。左子树所有键小于根，中序先输出左子树（升序），再根，再右子树（升序），拼起来仍升序。
4. 算最坏：输入已升序 $1,2,\dots,n$ 时，第 $i$ 个键要沿链走 $i-1$ 步，总步数 $n(n-1)/2$。
5. 算平均：随机插入顺序的 BST 期望高度 $O(\log n)$，$n$ 次插入 $O(n\log n)$，中序 $O(n)$。
6. 收尾：最坏 $O(n^2)$；退化场景写「已排序、逆序、近似有序」；再补一句「可用 AVL/红黑树把最坏降到 $O(n\log n)$」。

### 答案复盘

| 问题 | 答案 | 为什么 |
|---|---|---|
| 哪种遍历输出有序 | inorder | 左-根-右 与 BST 的大小关系同向 |
| 最坏时间复杂度 | $O(n^2)$ | 链上第 $i$ 次插入 $i-1$ 步，求和 |
| 什么输入退化 | 升序、降序、近似有序 | 每次新键都挂在链的一端 |
| 额外空间 | $\Theta(n)$ 结点 + $O(h)$ 栈 | 不是原地排序 |

> **验证**：用 `insert` 依次插入 $1,2,3,4,5$，比较次数为 $0+1+2+3+4=10=5\cdot4/2$；中序输出 `[1,2,3,4,5]`。脚本 `_final_work/verify/ch09-bst.py` 的 `insert` / `inorder` 可复现。

### 易错点

1. 选 preorder 或 postorder → 只有 inorder 保证升序；preorder 先输出根，postorder 最后输出根，根都不在有序位置。
2. 最坏写成 $O(n\log n)$ → 普通 BST 不保证平衡；有序输入是 $O(n^2)$。
3. 忘记 tree sort 需要额外结点 → 它不是原地排序，空间 $\Theta(n)$。
4. 认为「先排序再建树」也是 tree sort → 那已经把答案排好了，不能算 tree sort 的排序成本。

### 变体

- 问「tree sort 的比较次数」→ 平均 $\Theta(n\log n)$，最坏 $n(n-1)/2$。
- 问「如何保证最坏 $O(n\log n)$」→ 用 AVL/红黑树；随机打乱只能把期望降到 $O(n\log n)$，不是最坏保证。
- 问「tree sort vs heap sort」→ 堆排序最坏 $O(n\log n)$，tree sort 最坏 $O(n^2)$。

## 题型 09.6 第 k 小与中位数

### 识别特征

- 题干出现 "k'th smallest element"、"median value"、"find ... and delete that value"。
- 代码题的函数签名可能不给 $k$（23JA 只给 `find_K_smallest(BSTNode root)`），要把 $k$ 写成参数、类字段或全局变量。
- 中位数题多一步删除；先问「$n$ 是奇数还是偶数」，再问「有没有子树大小字段」。

### 原题

> **来源**：23JA 3(6)（6 分 · p3）（原卷无答案，以下为自推并已验证）

6) [6 marks] Find the k’th smallest element in a binary search tree. Write code or pseudocode.

```text
//Please assume the binary search tree was already built.  
void find_K_smallest(BSTNode root) { 

}
```
> **来源**：22SP 7（10 分 · p2）（原卷无答案，以下为自推并已验证）

7. [10 marks] Given a binary search tree with root node T, find which value is the median value, and delete that value. Assume that for each node p, we can access its left child and right child by p.leftChild and p.rightChild respectively, and access its key value by p.key.

(1) [5 marks] Design an algorithm to solve the above problem and show its main steps.
(2) [5 marks] Use $O$ notation to analyze the time complexity of your algorithm. Your bound should be as tight as possible (as if you are using $\Theta$ notation).

### 官方答案

（原卷无答案，以下为自推并已验证）

**23JA 3(6).** Inorder traversal visits a BST in sorted order, so the $k$-th visited node is the answer. Keep a counter and stop as soon as it reaches $k$.

```text
int count = 0;
BSTNode findKth(BSTNode node, int k) {
    if (node == null) return null;
    BSTNode left = findKth(node.left, k);
    if (left != null) return left;
    count++;
    if (count == k) return node;
    return findKth(node.right, k);
}
```
If the signature must stay `find_K_smallest(BSTNode root)`, store `k` and `count` as fields of the class. Time $O(h+k)$: the traversal visits the first $k$ inorder nodes plus the recursive path; space $O(h)$ for the stack. If every node stores its subtree size, compare $size(left)+1$ with $k$ and descend one side: $O(h)$.

**22SP 7.** Let $n$ be the number of nodes and choose $k=\lfloor (n+1)/2\rfloor$ (the lower median; for even $n$ the upper median is symmetric).

(1) Main steps:
1. Count the nodes (or read a maintained `size` field) to get $n$; set $k=(n+1)/2$.
2. Inorder traversal with a counter; when the counter reaches $k$, remember that node and its key.
3. Delete that node from the BST using the standard deletion: 0/1 child → splice; 2 children → copy the successor’s key and delete the successor.
4. Return the new root (the root may change when the median is the root).

(2) Counting is $O(n)$; the inorder search is $O(n)$; deletion is $O(h)$. Total $O(n)$ time and $O(h)$ stack space. With a `size` field, finding the $k$-th node is $O(h)$ and deletion is $O(h)$, so the total is $O(h)$; for a balanced tree this is $O(\log n)$.

Example: keys $20,10,30,5,15,25,35$, $n=7$, $k=4$. Inorder is $5,10,15,20,25,30,35$, so the median is $20$. Deleting $20$ with successor $25$ gives root $25$, left child $10$ (with $5,15$), right child $30$ (with $35$).

### 解题步骤

1. 先确认下标：题目说 $k$'th smallest 时 $k$ 从 1 开始；中位数先算 $k=\lfloor(n+1)/2\rfloor$。
2. 写中序框架：`inorder(left)` → 处理根 → `inorder(right)`；计数器只在「处理根」时加一。
3. 找到就停：计数器等于 $k$ 时记录结点并立刻返回，不要继续遍历整棵树。
4. 中位数题先数 $n$：一次遍历或读 `size`；不要假设 $n$ 已知。
5. 删除：按 key 从根找；0/1 个孩子直接接；2 个孩子找后继（右子树最左），复制键后删后继。
6. 返回新根：删除根时根会变，函数要返回 `BSTNode`，不能只改局部变量。

### 答案复盘

| 场景 | 时间 | 空间 | 关键动作 |
|---|---|---|---|
| 23JA 无 size | $O(h+k)$ | $O(h)$ | 中序计数到 $k$ |
| 23JA 有 size | $O(h)$ | $O(h)$ | 比较左子树大小决定走哪边 |
| 22SP 无 size | $O(n)$ | $O(h)$ | 先数 $n$，再中序找，再删 |
| 22SP 有 size | $O(h)$ | $O(h)$ | 直接下行找第 $k$ 个，再删 |

> **验证**：对 7 结点树 `20(L=10(L=5,R=15), R=30(L=25,R=35))` 复算：中序 `[5,10,15,20,25,30,35]`，$k=4$ 得 20；删除 20 后前序 `[25,10,5,15,30,35]`，中序仍升序。脚本 `_final_work/verify/ch09-bst.py` 的 `kth` / `delete` 可复现。

### 易错点

1. 计数器加错位置 → 必须在「左子树回来之后、右子树之前」加，才是中序。
2. 找到后继续遍历 → 复杂度从 $O(h+k)$ 变成 $O(n)$；找到就 `return`。
3. 删除根后不更新根 → 根可能被后继/前驱替代，必须返回新根。
4. 无 size 却声称 $O(h)$ → 中序计数最坏要走到第 $k$ 个，是 $O(h+k)$，$k$ 可以到 $n$。
5. 偶数个键不说明中位数约定 → 写「取第 $(n+1)/2$ 小（下中位数）；上中位数对称」。

### 变体

- 求第 $k$ 大 → 中序改成「右-根-左」，或求第 $n-k+1$ 小。
- 求中位数但不删除 → 只做前两步，$O(n)$ 或 $O(h)$。
- 动态中位数 → 用两个堆，见第 07 章；或给 BST 结点加 size。

## 题型 09.7 最小高度建树

### 识别特征

- 题干出现 "insertion order ... minimizes the tree height"、"complete BST with every level full"、"build ... from $n=2^d-1$ keys"。
- 前半问「给一个插入顺序」，后半问「给 pseudocode」；前者考中位数优先，后者考递归取 mid。
- 注意「minimal height」是 $\lfloor\log_2 n\rfloor$ 条边，不是「越矮越好」这种模糊说法。

### 原题

> **来源**：H 7（10 分 · p10）

Starting with an empty ordinary BST, give an insertion order for the keys A, B, C, D, E, F, G that minimizes the tree height. Assume $A\lt B\lt C\lt D\lt E\lt F\lt G$ and no balancing operations.

> **同题**：22SU 7（10 分 · p5），措辞略异："The height of a binary search tree (BST) depends on the order in which the keys are inserted into a tree if no balancing operation is performed. Given an initially empty BST, in what order will you insert the keys A, B, C, D, E, F, G so that the height of the BST is minimal. Note: the keys are in alphabetic order, i.e., $A\lt B\lt C\lt D\lt E\lt F\lt G$."

> **来源**：D 6(2)（5 分 · p22）

(2) [5] Given $n=2d-1$ distinct integer keys, where $d$ is a positive integer, build a complete BST with every level full. Give pseudocode.

*原卷 PDF 的上标丢失，$2d-1$ 应为 $2^d-1$；官方解答也按 $2^d-1$ 推导。*

### 官方答案

**H 7 / 22SU 7.** One valid insertion order is `D, B, F, A, C, E, G`. It produces `D: L=B, R=F; B: L=A, R=C; F: L=E, R=G; A, C, E, G: leaf`. All levels are full, so the height is 2 edges (3 levels), the minimum possible for 7 nodes because a binary tree of edge-height $h$ holds at most $2^{h+1}-1$ nodes. Insert the median first, then recursively insert each subtree’s median before its descendants; other interleavings that keep every parent before its children are also valid.

**D 6(2).** Sort the keys, then recursively choose the middle key as the root.

```text
buildCompleteBST(keys):
    sort(keys); return build(keys, 0, length(keys) - 1)
build(keys, lo, hi):
    if lo > hi: return null
    mid = floor((lo + hi) / 2)
    root = new Node(keys[mid])
    root.left = build(keys, lo, mid - 1); root.right = build(keys, mid + 1, hi)
    return root
```
When $n=2^d-1$, the median leaves exactly $2^{d-1}-1$ keys on each side; recursively each subtree has all levels full. The result is a perfect BST, which satisfies the question’s “complete.” Sorting costs $O(n\log n)$; construction costs $\Theta(n)$ with $O(\log n)$ stack space and $O(n)$ output nodes. For arbitrary $n$, simply choosing the midpoint does not always produce a complete tree; the size restriction is essential.

### 解题步骤

1. 先算下界：7 个结点的最小高度是 $\lfloor\log_2 7\rfloor=2$ 条边；一般 $n$ 是 $\lfloor\log_2 n\rfloor$。
2. 选根：升序键的中位数 D；D 左边 A,B,C，右边 E,F,G，各 3 个。
3. 递归：左半中位数 B，右半中位数 F；再下一层 A、C、E、G。
4. 写插入顺序：目标树的先序（父在子前）即可，如 D,B,F,A,C,E,G；不要写 A,B,C,D,E,F,G。
5. D 6(2)：先 `sort`，再 `build(lo,hi)` 取 $\mathrm{mid}=\lfloor(\mathrm{lo}+\mathrm{hi})/2\rfloor$；递归左右。
6. 验证：中序升序；每个结点的左右子树结点数差不超过 1；$n=2^d-1$ 时所有层满。

### 答案复盘

| 输入 | 最优根 | 高度（边） | 说明 |
|---|---|---|---|
| A,B,C,D,E,F,G | D | 2 | 7 个结点，3 层全满 |
| 1..7 升序插入 | 1 | 6 | 退化成右链，最大高度 |

> **验证**：按 D,B,F,A,C,E,G 逐键 `insert`，得到 `D(L=B(L=A,R=C), R=F(L=E,R=G))`，高度 2；中序 `[A,B,C,D,E,F,G]`。用 `_final_work/verify/ch09-bst.py` 的 `insert` / `height` 可复现。

### 易错点

1. 写升序 A,B,C,D,E,F,G → 右链，高度 6，正好是最大而不是最小。
2. 把「高度」按层数算 → 本章按边：3 层 = 高度 2；答题时写明「2 edges (3 levels)」。
3. 以为插入顺序唯一 → 只要父在子前，很多顺序都得到同一棵最小高度树。
4. D 6(2) 对任意 $n$ 取 mid → 不一定 complete；题目限定 $n=2^d-1$ 才能保证每层满。

### 变体

- $n=15$ → 根 8，高度 3；插入顺序是 8,4,12,2,6,10,14,1,3,5,7,9,11,13,15。
- 给「已排序数组建平衡 BST」→ 与 D 6(2) 同一算法，$\Theta(n)$（不计排序）。
- 给「AVL 插入顺序」→ 任意顺序，AVL 自己旋转，见第 10 章。

## 题型 09.8 判定 BST 与同多重集

### 识别特征

- 题干出现 "determine whether a binary tree is a valid BST"、"same values with the same multiplicities, irrespective of their shapes"。
- 判定题常给一棵「几乎正确」的树，让你指出只比较父子为什么会错。
- 同多重集题不要比较形状，也不要逐个 `search`（$O(n\log n)$ 且重复键会错）；中序序列是唯一标准。

### 原题

> **来源**：E 6(2)（5 分 · p25）

(2) [5] Give pseudocode to determine whether an arbitrary binary tree is a valid BST, and analyze the time complexity.

> **同题**：F 2Q5(a)（7 分 · p28）"Give a function that determines whether a binary tree is a BST." 官方解答与 E 6(2) 相同，只是分值更高。

> **来源**：F 2Q5(b)（8 分 · p28）

(b) [8] Give a function that determines whether two BSTs contain the same values with the same multiplicities, irrespective of their shapes.

### 官方答案

**E 6(2) / F 2Q5(a).**

```text
isBST(root): return valid(root, -infinity, +infinity)

valid(node, low, high):
    if node == null: return true
    if not (low < node.key and node.key < high): return false
    return valid(node.left, low, node.key) and
           valid(node.right, node.key, high)
```
The bounds encode every ancestor restriction. Checking only a node against its immediate children is insufficient: in the tree `10(L=5(R=12), R=15)`, every parent-child pair satisfies the order, but 12 lies in 10’s left subtree and is greater than 10. Each node is visited at most once: $O(n)$ time and $O(h)$ recursion space for height $h$. The empty tree is valid. For duplicates, replace the strict bounds with a consistent duplicate policy; a nondecreasing inorder sequence checks ordering but does not by itself enforce a one-sided duplicate policy.

**F 2Q5(b).** Inorder traversal turns each BST into a sorted sequence, including repeated values. The multisets are equal exactly when those sequences are identical.

```text
sameElements(r1, r2):
    a = inorder(r1); b = inorder(r2)
    if length(a) != length(b): return false
    for i = 0 to length(a) - 1:
        if a[i] != b[i]: return false
    return true
```
Equal values occupy consecutive positions, so comparing every position checks both values and multiplicities. Time is $O(n+m)$ and storage is $O(n+m)$ for input sizes $n,m$. Two lazy inorder iterators can reduce working space to $O(h_1+h_2)$ without storing the arrays. The method assumes the inputs already satisfy their BST duplicate policy.

### 解题步骤

1. 判定 BST：不要写 `node.left.key < node.key < node.right.key`；那只查了父子。
2. 传区间：根的范围是 $(-\infty,+\infty)$；向左走把上界改成当前键，向右走把下界改成当前键。
3. 每个结点检查 `low < key < high`；空结点返回 `true`；任一失败立即返回 `false`。
4. 复杂度：每个结点一次，$O(n)$；递归栈 $O(h)$，链上 $O(n)$。
5. 同多重集：两棵树各做一次中序，得到两个升序数组；先比长度，再逐位比。
6. 重复键：中序相等就说明值和重数都相同；不要用集合（会丢重数）。
7. 空间优化：用两个栈模拟中序迭代器，每次只取下一个键，空间 $O(h_1+h_2)$。

### 答案复盘

| 做法 | 时间 | 空间 | 问题 |
|---|---|---|---|
| 只比较父子 | $O(n)$ | $O(h)$ | 错：祖先约束会漏 |
| 传上下界 | $O(n)$ | $O(h)$ | 正确，推荐 |
| 中序检查升序 | $O(n)$ | $O(h)$ | 对严格 BST 可以；重复键策略要另说 |
| 两树中序数组逐位比 | $O(n+m)$ | $O(n+m)$ | 正确，最简单 |

> **验证**：反例 `10(L=5(R=12), R=15)` 的父子检查全过，但中序是 `[5,12,10,15]`，不是升序，`valid` 在 12 处因 `high=10` 返回 `false`。同多重集例：`2(L=1,R=3)` 与 `3(L=1(R=2))` 中序都是 `[1,2,3]`，判定相同。

### 易错点

1. 只比较父子 → 反例 `10(L=5(R=12), R=15)`；12 比根 10 大却在左子树。
2. 只检查中序非降 → 能查顺序，但不能保证「重复键统一放左/右」；题目有重复键时要说明策略。
3. 用集合判重 → 丢失重数；`[1,2,2]` 与 `[1,1,2]` 会被判成相同。

### 变体

- 求 BST 中第 $k$ 小 → 中序计数，见 09.6。
- 求两 BST 的交集/并集 → 双指针中序归并，$O(n+m)$。

## 题型 09.9 由前序重构 BST

### 识别特征

- 题干出现 "Can a BST be reconstructed from its preorder traversal? Justify"。
- 只给前序、问能否唯一重构；答案对「不同键的 BST」是 Yes，对「一般二叉树」是 No。
- 常与「前序 + 中序重构一般二叉树」对照考，注意 BST 的中序是隐藏条件（升序）。

### 原题

> **来源**：D 5(2)（4 分 · p22）

(2) [4] Can a BST be reconstructed from its preorder traversal? Justify in a few sentences.

> **同题**：E 5(2)（5 分 · p25）"Can a BST be reconstructed from its preorder traversal? Justify." 官方解答与 D 5(2) 相同。

### 官方答案

**Yes, assuming distinct keys.**

In a BST, the inorder sequence is the sorted order of the keys. Sort the preorder keys and reconstruct from preorder plus inorder, which determines a unique tree. This method takes $O(n\log n)$ time.

Alternatively, a stack builds it in $O(n)$ time:

```text
build(pre):
    root = new Node(pre[0]); stack = [root]
    for i = 1 to n-1:
        node = new Node(pre[i]); last = null
        while stack not empty and pre[i] > stack.top.key:
            last = stack.pop()
        if last != null: last.right = node
        else: stack.top.left = node
        stack.push(node)
    return root
```
A specified duplicate-placement policy is needed if duplicate keys are allowed.

Example: preorder `[8, 5, 1, 7, 10, 12, 15, 11]`. Root 8; the left segment is `[5, 1, 7]`, the right segment is `[10, 12, 15, 11]`. Recursing gives:

```text
8: L=5, R=10        5: L=1, R=7         1: leaf
7: leaf             10: R=12            12: L=11, R=15
11: leaf            15: leaf
```
Inorder `[1, 5, 7, 8, 10, 11, 12, 15]` is increasing, confirming the BST.

### 解题步骤

1. 读第一个元素，它就是根。
2. 从第二个元素开始向后扫，直到遇到第一个比根大的键；前半段是左子树的前序，后半段是右子树的前序。
3. 对两段递归执行第 1–2 步；空段返回 `null`。
4. 用上下界检查：左子树的每个键必须小于根，右子树的每个键必须大于根；越界说明输入不是 BST 的前序。
5. 验证：中序必须严格升序，且结点数等于前序长度。
6. 复杂度：每层扫描分段，链上退化为 $O(n^2)$；用递增的 `split` 指针或上下界递归可做到 $O(n)$；排序 + 前序/中序重构是 $O(n\log n)$。

### 答案复盘

| 输入 | 根 | 左段 | 右段 | 结果 |
|---|---|---|---|---|
| `[8,5,1,7,10,12,15,11]` | 8 | `[5,1,7]` | `[10,12,15,11]` | 唯一 BST |
| `[2,1,3]` | 2 | `[1]` | `[3]` | 平衡，唯一 |

> **验证**：按上述分段重建，中序 `[1,5,7,8,10,11,12,15]` 升序；前序再读一遍与原输入相同。脚本 `_final_work/verify/ch09-bst.py` 的 `insert` / `inorder` 可复现。

### 易错点

1. 说「一般二叉树也能由前序唯一重构」→ 错；一般二叉树需要前序 + 中序，或补空指针。
2. 忘记 BST 的中序是升序 → 这是能唯一重构的关键；没有它，前序只是一个根-左-右序列。
3. 分段点找错 → 分段点是「第一个大于根的键」，不是「第一个与根比较后走右的键」；左段所有键都小于根。

### 变体

- 由后序重构 BST → 最后一个元素是根，前面按大小分两段；同样唯一。
- 由层序重构 BST → 第一个是根，后续按大小分；也可做。
- 前序 + 中序重构一般二叉树 → 第 08 章方法，$O(n)$ 哈希或 $O(n^2)$ 扫描。

## 题型 09.10 前驱 / 后继

### 识别特征

- 题干给一个递归 `mystery(x, key, best)`，问它返回 predecessor / floor / ceiling / successor 中的哪一个。
- 关键看 `best` 在哪个分支被更新：向左走时更新 → ceiling；向右走时更新 → predecessor。
- 选择题常把 floor 的定义写错来干扰；先按代码逐例跑，再对选项定义。

### 原题

> **来源**：22SU 1(5)（2 分 · p2）（原卷无答案，以下为自推并已验证）

(5) Consider the following binary search tree method:

```text
public Key func(Key key) {
    Node best = mystery(root, key, null);
    if (best == null) return null;
    return best.key;
}

private Node mystery(Node x, Key key, Node best) {
    if (x == null) return best;
    int cmp = key.compareTo(x.key);
    if (cmp < 0) return mystery(x.left, key, x);
    else if (cmp > 0) return mystery(x.right, key, best);
    else return x;
}
```
where `a.compareTo(b)` returns $-1$ if $a\lt b$, $1$ if $a\gt b$ and $0$ otherwise. What does `func(key)` return. Assume key is a data type value of the specified type and not null.

A. Predecessor: the largest key in the symbol table $\lt$ the search key.
B. Floor: the smallest key in the symbol table $\le$ the search key.
C. Ceiling: the smallest key in the symbol table $\ge$ the search key.
D. Successor: the smallest key in the symbol table $\gt$ the search key.

### 官方答案

（原卷无答案，以下为自推并已验证）

**C. Ceiling: the smallest key in the symbol table $\ge$ the search key.**

The invariant is: `best` is the smallest key seen so far that is $\ge$ the target. When `cmp < 0`, the current node `x` is greater than the target, so it is a new candidate and becomes `best`; when `cmp > 0`, `x` is too small and the search goes right without changing `best`; when `cmp == 0`, `x` is exactly the target and is returned immediately.

Example tree: `20(L=10(L=5,R=15(L=12,R=17)), R=30(L=25,R=35))`.

| key | search path | returns | note |
|---|---|---|---|
| 13 | $20\to 10\to 15\to 12$ | 15 | smallest key $\ge 13$ |
| 6 | $20\to 10\to 5$ | 10 | smallest key $\ge 6$ |
| 12 | $20\to 10\to 15\to 12$ | 12 | exact hit, returns itself |
| 36 | $20\to 30\to 35$ | null | no key $\ge 36$ |

Why not the others: predecessor would return 12 for key 13; successor (strictly greater) would return 15 for key 13 but 15 for key 12 as well, while the code returns 12 on an exact hit, so it is ceiling ($\ge$), not successor ($\gt$).

### 解题步骤

1. 沿树下行，逐结点比较：
   - `key < x.key`：`x` 是候选，令 `best = x`，向左走。
   - `key > x.key`：`x` 太小，不更新 `best`，向右走。
   - `key == x.key`：`x` 就是答案，直接返回。
2. 走到 `null` 时返回 `best`；`best` 仍为 `null` 说明树中所有键都小于 key。
3. 用具体数字跑三例：$13\to 15$、$12\to 12$、$36\to\text{null}$；确认「$\ge$」而不是「$\gt$」。
4. 对照选项：A 是小于、B 的 floor 定义写反、D 是严格大于；只有 C 匹配。

### 答案复盘

| 选项 | 定义 | $\mathrm{key}=13$ 应返回 | 代码实际 | 判定 |
|---|---|---|---|---|
| A predecessor | largest $\lt$ key | 12 | 15 | 错 |
| B floor | largest $\le$ key（标准；题干写成 smallest $\le$，定义本身有误） | 12 | 15 | 错 |
| C ceiling | smallest $\ge$ key | 15 | 15 | 对 |
| D successor | smallest $\gt$ key | 15 | 15（但 $\mathrm{key}=12$ 时返回 12，D 会返回 15） | 错 |

> **验证**：手算上述 4 个 key，返回值与 ceiling 定义一致；`_final_work/verify/ch09-bst.py` 的 `insert` 可重建该树，`inorder` 为 `[5,10,12,15,17,20,25,30,35]`。

### 易错点

1. 看到「向左走」就以为是 predecessor → 向左走时当前结点比 key 大，记录的是 ceiling 候选。
2. 把 ceiling 与 successor 混为一谈 → ceiling 允许等于（$\ge$），successor 严格大于（$\gt$）；命中时返回自身。
3. 把 floor 与 ceiling 混为一谈 → floor 是「小于等于」中最大的，方向相反。

### 变体

- 求 predecessor → `cmp > 0` 时更新 `best`，向右走；命中时也要找左子树最大（严格小于）。
- 求 floor（largest $\le$）→ predecessor 加「命中返回自身」。
- 求 successor 且带 parent 指针 → 命中后右子树最左，否则向上找第一个「从左转上来」的祖先。
- 求 successor（strict $\gt$）→ 命中时去右子树最左，而不是返回自身。
