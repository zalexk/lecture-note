---
title: 08 树与二叉树（Trees and Binary Trees）
---

# 08 树与二叉树

> **真题分布**：D 1(5)（3 分，p20）、1(6)（3 分，p20）、1(7)（3 分，p21）、5(1)（12 分，p22）；E 1(4)（3 分，p23）、1(6)（3 分，p23）、5(1)（10 分，p25）；G 1(8)（3 分，p31）、6(3)（4 分，p32）；H 6（10 分，p9）；22SU 9（10 分，p6）；22SP 4（10 分，p1）；A 4（15 分，p5）—— 共 13 小问 89 分（其中 A 4、D 5(1)、E 5(1) 是同一道题，实际 11 道不同的题）。
> **考频**：★★★★☆（11 套卷里 7 套出现：A、D、E、G、H、22SU、22SP；形态固定——3 分概念选择、10 分写序列、10–15 分还原树、10 分写树上的算法，四类轮着出）

> **一句话**：这一章只考四件事——二叉树的孩子数与高度、看代码认遍历、由两种序列把树还原、在树上写一个线性算法。

## 这个课题在考什么

卷面上很少出现「树」这个大词。它伪装成四种样子：一句 "How many children can a binary-tree node have?" 的选择题；一段十行以内的递归函数问 "Which traversal"；一张字母结点的图要求写三种序列；两行数字要求 "Construct a binary tree"。到了 22SU 9 和 G 6(3)，干脆不给图，直接要求写算法。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| "How many children can a binary-tree node have?" | 背定义：至多两个孩子，0/1/2 | 3 |
| "What is the height of a binary tree with n nodes?" | 知道高度由形状决定，会写上下界 | 3 |
| "Which traversal is used by the following code?" | 看 `print` 相对两次递归的位置 | 3 |
| "Give the preorder, inorder, and postorder" | 按三个方向各走一遍，9 个字母不能错位 | 10 |
| "Construct a binary tree with preorder [...] and inorder [...]" | 前序定根、中序定左右规模，递归切段 | 10–15 |
| "Given the inorder X and postorder Y ... reconstruct" | 后序尾定根；写伪代码 + 算复杂度 | 10 |
| "Check if S is subtree of T" | 同构比较；序列化 + 子串匹配降到线性 | 10 |
| "Maximum absolute key difference between connected nodes" | 每条父子边算一次，后序递归 | 4 |

分值跨度大，但采分点很固定：写序列题一个字母一分；画树题按「根、每条边、左右方向」给分；算法题按「正确性一句话 + 复杂度」给分。10 分的写序列题如果错一个结点，后面会连锁错三个，所以这一章真正的难点不是会不会，而是**准不准**。

为什么年年考：树是课程里第一个非线性结构，也是递归的第一个大规模应用。它往前接 [01 复杂度分析与递归](final-01-complexity-and-recursion.md) 的递归式，往后接 [09 二叉搜索树](final-09-binary-search-tree.md) 的中序、[10 AVL树与平衡](final-10-avl-tree-and-balance.md) 的高度、[07 堆与堆排序](final-07-heap-and-heapsort.md) 的数组表示，最后在第 12 章（图与遍历）里以「DFS 就是树的前序」再出现一次。

**与其它章节的接口**：本章只讲「一般二叉树」——遍历、高度、还原、子树。凡是依赖「左小右大」的（插入、删除、判定 BST、前序重构 BST）都在 [09 二叉搜索树](final-09-binary-search-tree.md)；凡是依赖「平衡因子」的都在 [10 AVL树与平衡](final-10-avl-tree-and-balance.md)；完全二叉树的数组下标在 [07 堆与堆排序](final-07-heap-and-heapsort.md) 用得最多。非递归遍历要用栈，见 [04 栈与队列](final-04-stack-and-queue.md)。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 结点的度（degree） | 孩子个数；二叉树中只能是 0、1、2 | 08.1 直接考；统计 $n_0,n_1,n_2$ |
| 2 | 叶（leaf） | 度为 0 的结点 | 数叶；回代 $n_0=n_2+1$ |
| 3 | 层次 / 深度 / 高度 | 根为第 1 层；深度 = 到根的边数；高度 = 最大深度。边数口径：空树 $-1$，叶 $0$ | 08.2 先确认口径再动笔 |
| 4 | 二叉树的五种形态 | 空、只有根、只有左子树、只有右子树、左右都有 | 概念题、形状计数 |
| 5 | 性质 $n_0=n_2+1$ | 由 $n-1=n_1+2n_2$ 与 $n=n_0+n_1+n_2$ 相减得到 | 画完树回代，30 秒查错 |
| 6 | 结点数与边数 | $n=1+\sum\text{度}=$ 边数 $+1$ | 任何一棵树都能自检 |
| 7 | 每层上限 | 第 $i$ 层最多 $2^{i-1}$ 个；高 $h$（边）最多 $2^{h+1}-1$ 个 | 反推最小高度 |
| 8 | 满 / 完全二叉树 | 满：每层都满，$n=2^{h+1}-1$；完全：除最后一层外全满，最后一层左对齐 | 判断、数组表示、堆 |
| 9 | 高度的上下界 | $n$ 个结点：最小 $\lceil\log_2(n+1)\rceil-1$，最大 $n-1$（边数口径） | 08.2 的答案就是这两端 |
| 10 | 数组表示（1-based） | 结点 $i$ 的左孩子 $2i$、右孩子 $2i+1$、父 $\lfloor i/2\rfloor$ | 完全二叉树、堆 |
| 11 | 三种深度优先遍历 | 前序 根-左-右；中序 左-根-右；后序 左-右-根 | 08.3、08.4 |
| 12 | 层序遍历 | 用队列，逐层从左到右 | 变体、图的 BFS |
| 13 | 由两序还原 | 前序首（或后序尾）定根，中序定左右子树的规模 | 08.5、08.6 |
| 14 | 前序 + 后序不唯一 | 单支结点分不清是左还是右 | 判断题、变体陷阱 |
| 15 | 子树 | 一个结点加上它的全部后代 | 08.7 |
| 16 | 线索二叉树 | 把 $n+1$ 个空指针域改成前驱/后继线索，中序可 $O(1)$ 找后继 | 概念题（本课程少考） |

**第一件容易混的事：高度的口径。** 本课程官方答案用「边数」：空树 $-1$、单结点 $0$。同一棵树按「层数」记会全体 $+1$，公式也变成 $\lceil\log_2(n+1)\rceil$ 到 $n$。考试时先看题目有没有给定义；没给就按边数写，并在答案里补一句口径，两种口径各写一行也不扣分。

**第二件：「最多两个」不是「恰好两个」。** 二叉树只限定上界，叶结点 0 个孩子、单支结点 1 个孩子都合法。只有满二叉树的每个内部结点才恰好 2 个孩子——把满二叉树的性质当成二叉树的定义，是 08.1 唯一的坑。

**第三件：前序 + 中序唯一，前序 + 后序不唯一。** 前序 `[A, B]`、后序 `[B, A]` 可以是「B 是 A 的左孩子」，也可以是「B 是 A 的右孩子」，两种都满足。要唯一，必须有一条序列能分出左右——中序正好干这件事。BST 是特例：它的中序就是升序，所以只给前序也能重建（见 [09 二叉搜索树](final-09-binary-search-tree.md) §09.9）。

**第四件：$n_0=n_2+1$ 只对二叉树成立。** 推导用了「每个结点至多两个孩子」，一般树（一个结点可以有 10 个孩子）没有这条性质。它也不依赖树的形状，链、满树、歪树都成立——所以它是最好的自检工具。

> **本章口诀**：孩子至多两个，高度看形状不看 $n$；打印位置定遍历，中序才分左右；前序首后序尾，$n_0$ 永远比 $n_2$ 多一。

## 一条通式与一张归纳表

**通式（做题流程）**：1. 先判任务：背概念（08.1/08.2）、认代码（08.3）、写序列（08.4）、还原（08.5/08.6）、写算法（08.7/08.8）。2. 概念题回到定义，先问「是上界还是恰好」「高度按边还是按层」。3. 写序列题先把图翻成「结点 → 左/右孩子」表，再按三个方向各走一遍，写完数个数。4. 还原题：前序第一个（或后序最后一个）是根，在中序里数出左边几个，前序就切几个过去，递归。5. 算法题先写朴素解，再问「每个结点被访问了几次」，用序列化或后序归并降到线性。6. 收尾自检：$n_0=n_2+1$、$n=1+\sum\text{度}$、序列长度 $=n$、前序首 $=$ 后序尾 $=$ 根。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| "How many children can a binary-tree node have?" | 08.1 | 0、1 或 2，最多两个 | §08.1 |
| "What is the height of a binary tree with n nodes?" | 08.2 | 由形状决定，$\lceil\log_2(n+1)\rceil-1$ 到 $n-1$ | §08.2 |
| "Which traversal is used by the following code?" | 08.3 | 看 `print` 在两次递归的哪个位置 | §08.3 |
| "Give the preorder, inorder, and postorder" | 08.4 | 三个方向各走一遍，共 $n$ 个字母 | §08.4 |
| "Construct a binary tree with preorder ... and inorder ..." | 08.5 | 前序首定根，中序数左边个数 | §08.5 |
| "Given the inorder X and postorder Y, reconstruct" | 08.6 | 后序尾定根，递归切段 | §08.6 |
| "Check if S is subtree of T" | 08.7 | 逐点同构比较；序列化 + KMP 到线性 | §08.7 |
| "Maximum key difference between connected nodes" | 08.8 | 每条父子边算一次 | §08.8 |

## 题型 08.1 二叉树的孩子数：概念选择题

### 识别特征

- 3 分单选，题干只有一句，问的是「一个结点能有多少个孩子」。
- 四个选项都在数量上做文章：2 / Any number / 0, 1, or 2 / 0 or 1。
- 同一道题在 D、E 两套卷字面重复（D 1(5) 与 E 1(4)），属于送分题，但每年都有人错在「最多」和「恰好」上。

### 原题

> **来源**：D 1(5)（3 分，PDF p20）

> (5) How many children can a binary-tree node have?
> A. 2
> B. Any number
> C. 0, 1, or 2
> D. 0 or 1

> **同题**：E 1(4)（3 分，p23）——题干与四个选项完全相同。

### 官方答案

**答案：C**

C. A binary-tree node has at most two children.

「至多两个」翻译成取值集合就是 $\{0,1,2\}$：叶结点 0 个，单支结点 1 个，双支结点 2 个。A 把上界当成了定值，B 是 general tree（一般树）的定义，D 描述的是退化成链的单支树。

### 解题步骤

1. 写出二叉树的定义：每个结点**至多**两个孩子，且左、右孩子有顺序之分（交换就不是同一棵树）。
2. 把「至多 2」展开成可能的度：0、1、2，对应叶、单支、双支三种结点。
3. 用反例排除 A：取一棵只有 3 个结点的树，根挂一个左孩子，左孩子再挂一个左孩子——根有 1 个孩子，两个叶有 0 个孩子，没有一个结点有 2 个孩子，但它是合法的二叉树。
4. 用定义排除 B：「任意多孩子」是一般树；二叉树是它的特例，多了「有序」和「至多两支」两条限制。
5. 用反例排除 D：根挂左右两个孩子就是 2 个孩子，D 不成立。
6. 落笔 C。若题目改问「叶结点的孩子数」，答案是 0；改问「满二叉树内部结点的孩子数」，答案是 2。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "at most two children" | 定义给的是上界，不是定值 | 背「满二叉树每个内部结点 2 个孩子」会把上界记成定值，正好掉进 A |
| 选项 C 写 0, 1, or 2 | 结点的度 = 出度，二叉树的出度只有三种取值 | 枚举出度比背句子稳，考场上可以直接数 |
| 不选 B | general tree 才允许任意多孩子 | 二叉树多了「有序」和「至多两支」，是特例不是同义词 |
| 不选 D | 左右双全的结点存在 | 只要画得出反例，就不用记条文 |

> **验证**：概念题，按定义逐条对照，无需求值。取 3 结点树「根—左—左」实测：度为 1、1、0，全在 $\{0,1,2\}$ 内，A、D 同时被推翻。

### 易错点

1. 把「最多两个」读成「恰好两个」，选 A。防法：先在草稿上画一个叶结点，问自己「它算不算二叉树的结点」。
2. 把二叉树和一般树混为一谈，选 B。防法：记住二叉树的两条附加限制——**有序**、**至多两支**。
3. 把「左孩子 / 右孩子」当成可以互换。单支时「只有左孩子」和「只有右孩子」是两棵不同的二叉树，这也是「前序 + 后序不唯一」的根源。
4. 五种基本形态记不全（空、只有根、只有左、只有右、左右都有），遇到「二叉树有几种形态」的计数题就少算。

### 变体

- 改问「一棵二叉树有 20 个叶结点，有多少个度为 2 的结点」→ 直接用 $n_0=n_2+1$：19 个。
- 改问「3 个结点的二叉树有几种不同形状」→ 5 种（左链、右链、左-右折、右-左折、根带两个孩子）。
- 改问「满二叉树与完全二叉树的区别」→ 满树每层都满（$n=2^{h+1}-1$）；完全树只要求最后一层左对齐，$n$ 可以是 8、9、10。
- 改问「一般树中度为 3 的结点可以有 3 个孩子，二叉树呢」→ 二叉树不允许，度只能是 0/1/2。

## 题型 08.2 $n$ 个结点的二叉树有多高

### 识别特征

- 3 分单选，题干只给结点数 $n$，问高度；四个选项全是「$n$ 的表达式」。
- 只有一个选项是定性描述（Uncertain / Depends on the shape），其余都是公式。
- 只要题干里没有给「完全二叉树」「满二叉树」「平衡」这些限定词，答案一定不是某个公式。

### 原题

> **来源**：D 1(6)（3 分，PDF p20）

> (6) What is the height of a binary tree with $n$ nodes?
> A. $\log_2 n$
> B. $n$
> C. $n/2$
> D. Uncertain

### 官方答案

**答案：D**

D. Shape determines the height. With edge-based height it ranges from $\lceil\log_2(n+1)\rceil-1$ to $n-1$ for $n\ge 1$.

高度是形状量，不是计数。给定 $n$ 只能定出区间：链最高，满二叉树最矮。A 只在满二叉树附近近似成立，B 只在链成立，C 没有任何意义。

### 解题步骤

1. 先定口径。官方解用「边数」：空树 $-1$，单结点 $0$。若你的笔记用「层数」，把所有结果 $+1$，结论仍然是 D。
2. 只给 $n$，就画两个极端。极端一：一条链，$n$ 个结点 $n-1$ 条边，高度 $n-1$。
3. 极端二：满二叉树，$n=2^{h+1}-1$，反解 $h=\log_2(n+1)-1$；$n$ 不是 $2^{k}-1$ 时向上取整，得 $\lceil\log_2(n+1)\rceil-1$。
4. 说明中间值都能取到：把满树最右边的一个叶结点往下挪一层，结点数不变、高度 $+1$；反复挪可以得到区间内每个整数。
5. 因此 $n$ 相同、高度可以不同——「不确定」，选 D。
6. 若题目换成 "minimum height" 或 "maximum height"，就分别答第 3 步和第 2 步的公式，不要再选 D。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "Shape determines the height" | 高度是结构量；$n$ 只约束规模 | 拿 $n=7$ 试：满树高 2，链高 6，同一个 $n$ 两个答案 |
| $\lceil\log_2(n+1)\rceil-1$ | 满二叉树 $n=2^{h+1}-1$ 反解，再向上取整 | 用 $\log_2 n$ 会差一层：$n=7$ 时 $\log_2 7\approx2.8$，正确答案是 2 |
| $n-1$ | 链的边数 | 这是上界，不是「二叉树的高度」 |
| "for $n\ge1$" | $n=1$ 时两端都等于 0 | $n=0$（空树）高度 $-1$ 要单独说，否则区间端点会矛盾 |

> **验证**：`_final_work/verify/ch08-tree.py` 枚举 $n=1..15$ 的全部二叉树形状，统计高度的最小/最大值，与 $\lceil\log_2(n+1)\rceil-1$、$n-1$ 逐行比对。手算校核：$n=1\to[0,0]$；$n=3\to[1,2]$；$n=7\to[2,6]$；$n=8\to[3,7]$；$n=15\to[3,14]$，全部吻合。

### 易错点

1. 直接答 $\log_2 n$。防法：代 $n=7$，$\log_2 7=2.807$ 不是整数，一眼看出它不可能是高度。
2. 高度口径不声明，按层数算完写「2」而官方答案是「1」，白丢 3 分。防法：答案里写明「edge-based, empty tree $=-1$」。
3. 把「完全二叉树的高度 $\lfloor\log_2 n\rfloor$」套到任意二叉树上。完全二叉树的高度是确定的，题目必须给「complete」才能用。
4. 忘记 $n=1$：此时最小高度 = 最大高度 = 0，说「最小是 $\log_2 2-1=0$、最大是 0」即可，不要写成区间 $(0,0)$ 之外的东西。

### 变体

- 给定 $n$ 求最小高度 → $\lceil\log_2(n+1)\rceil-1$；求最大高度 → $n-1$。
- 反向问：高度为 $h$ 的二叉树最多/最少多少个结点 → 最多 $2^{h+1}-1$，最少 $h+1$。
- 问完全二叉树的叶结点数 → $\lceil n/2\rceil$（$n=8$ 时 4 个叶、4 个内部结点）。
- 结合数组表示问「结点 $i$ 的父子下标」→ 1-based：左 $2i$、右 $2i+1$、父 $\lfloor i/2\rfloor$，堆的 `sift-down` 就用这套下标。

## 题型 08.3 一段递归代码是哪一种遍历

### 识别特征

- 给一段 5–10 行的递归函数，函数名是无意义的 `func` / `mystery`，末尾问 "Which traversal"。
- 选项固定四个：Preorder / Inorder / Postorder / None of the above。
- D、E、G 三套卷各出过一次，考点完全相同，只是 `print` 换了个位置。

### 原题

> **来源**：D 1(7)（3 分，PDF p21）

> (7) Which traversal is used by the following code (assuming a base-case null check)?

```text
func(root):
    print(root.data)
    func(root.left)
    func(root.right)
```

> A. Preorder
> B. Inorder
> C. Postorder
> D. None of the above

> **同题型**：E 1(6)（3 分，p23）代码为 `func(left) / print / func(right)`，答案 B；G 1(8)（3 分，p31）代码为 `func(right) / print / func(left)`，答案 D。

### 官方答案

**D 1(7)：A**

A. The visit order is root, left subtree, right subtree.

**E 1(6)：B** —— B. The traversal is left, root, right.

**G 1(8)：D** —— D. Right–root–left is reverse (mirror) inorder; standard inorder is left–root–right. The source options use that standard convention.

### 解题步骤

1. 只看三行的相对位置，别看函数名，也别看参数顺序之外的任何东西。
2. 找 `print`：它在两次递归**之前** → 根最先访问 → 前序，选 A（D 1(7)）。
3. `print` 夹在两次递归**中间** → 根在中间 → 中序，选 B（E 1(6)）。
4. `print` 在两次递归**之后** → 根最后访问 → 后序，选 C。
5. 看两次递归本身的顺序：正常是 `left` 在前、`right` 在后；如果 `right` 在前（G 1(8)），整棵树是镜像走的，标准三选项里没有，选 D。
6. 若还要问「在 BST 上输出什么」：中序升序；右-根-左降序；前序是插入顺序的一个合法序列。

三题对照如下，考场上先默写这张表再对号：

| 卷·题 | 三行顺序 | 判据 | 答案 |
|---|---|---|---|
| D 1(7) | print → left → right | 根最先 | A Preorder |
| E 1(6) | left → print → right | 根在中间 | B Inorder |
| G 1(8) | right → print → left | 根在中间但左右反了 | D None of the above |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| D 1(7) 选 A | 前序 = 根-左-右，`print` 是第一句 | 不能按「先打印再递归」猜「深度优先」，三个选项都是深度优先 |
| E 1(6) 选 B | 中序 = 左-根-右 | 与 D 1(7) 只差 `print` 挪了一行，答案就换了一个 |
| G 1(8) 选 D | 右-根-左是镜像中序，不在标准三种里 | 看到两次递归顺序颠倒就要警觉，不能条件反射选 B |
| "assuming a base-case null check" | 空指针直接返回，否则无限递归 | 这句话不影响答案，但影响你判断代码是否可运行 |

> **验证**：概念题，拿一棵 3 结点树 $F(B(A,-),-)$ 按三段代码手推：D 1(7) 输出 `F B A`（前序），E 1(6) 输出 `A B F`（中序），G 1(8) 输出 `F B A` 但是按右-根-左走出来的镜像序，与标准前序只是碰巧同值——换一棵 $F(-,C(B,-))$ 立刻分叉。无需数值验证。

### 易错点

1. 看到 `print` 在中间就选 Inorder，没看两次递归的顺序，G 1(8) 错选 B。防法：把「print 位置」和「left/right 顺序」当两个独立开关检查。
2. 把后序记成「右-左-根」。标准后序是「左-右-根」，根永远最后。
3. 认为 `None of the above` 是凑数选项。G 1(8) 里它就是正确答案。
4. 忽略 base case，去纠结「代码会栈溢出」——题目问的是遍历种类，不是代码质量。

### 变体

- 给具体树和这段代码，问「输出序列」→ 先按本节认遍历，再按 08.4 走树。
- 给非递归版本（显式栈）→ 看入栈顺序：先压右孩子再压左孩子，出栈就是前序。
- 给「只打印叶结点」「打印深度为 $k$ 的结点」→ 遍历骨架不变，只改访问条件。
- 给 BST 上的右-根-左 → 输出降序，常与「升序」一起考。

## 题型 08.4 给一棵树，写三种遍历序列

### 识别特征

- 给一张树的图（字母或数字结点），要求 "give the preorder, inorder, and postorder traversal sequences"。
- 10 分，通常是整卷唯一一道「纯看图」的题，不给任何序列。
- 图里一定有「单支」结点（只有一个孩子），这是拉开差距的地方。

### 原题

> **来源**：H 6（10 分，PDF p9）

> For the binary tree below, give the preorder, inorder, and postorder traversal sequences.

![H6 的树](img/ch08-H-q6-tree.png)

*图 08-1：H6 的二叉树。F 为根；B 的左孩子 A、右孩子 E；E 没有左孩子、右孩子是 C；C 只有左孩子 D；H 的左孩子 J、右孩子 L。*

### 官方答案

Preorder (root–left–right): F, B, A, E, C, D, H, J, L.

Inorder (left–root–right): A, B, E, D, C, F, J, H, L.

Postorder (left–right–root): A, D, C, E, B, J, L, H, F.

官方解另附一句结构说明：The node C is the right child of E, and D is the left child of C. This general binary tree is not required to be a BST.

### 解题步骤

1. 先把图翻成表，别直接在图上走——单支结点最容易看错边。

| 结点 | 左孩子 | 右孩子 |
|---|---|---|
| F | B | H |
| B | A | E |
| A | — | — |
| E | — | C |
| C | D | — |
| D | — | — |
| H | J | L |
| J | — | — |
| L | — | — |

2. 括号式同步写一遍，答案里带上它，阅卷老师能一眼复原：`F( B( A, E( —, C( D, — ) ) ), H( J, L ) )`。
3. 前序：根 F → 左子树 B → B 的左 A → B 的右 E → E 无左，进右 C → C 的左 D → 回根，进右 H → J → L。得 `F, B, A, E, C, D, H, J, L`。
4. 中序：左-根-右。A → B → E（E 无左，所以 E 紧跟 B）→ C 的左 D → C → 回到 F → H 的左 J → H → L。得 `A, B, E, D, C, F, J, H, L`。
5. 后序：左-右-根。左子树 `A, D, C, E, B`（D、C 在 E 之前，A 在 B 之前）→ 右子树 `J, L, H` → 最后 F。得 `A, D, C, E, B, J, L, H, F`。
6. 收尾三查：每条序列都是 9 个字母；前序首 = 后序尾 = F；中序里 F 左边 5 个（B 子树）、右边 3 个（H 子树），与图一致。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 前序 `F, B, A, E, C, D, H, J, L` | 根-左-右；E 在 C 之前，因为 C 是 E 的右孩子 | 不能按「从上到下、从左到右」抄，那是层序 |
| 中序 `A, B, E, D, C, F, J, H, L` | 左-根-右；E 没有左孩子，所以 E 直接出现在 B 之后 | 中序最容易把 D 写到 C 后面，必须看 D 是左孩子 |
| 后序 `A, D, C, E, B, J, L, H, F` | 左-右-根；根 F 必须最后 | 后序不是前序的倒写，两者只在特殊树上才互为逆序 |
| 结构说明 "C is the right child of E" | 单支结点的左右方向决定序列位置 | 若 C 是左孩子，中序会变成 `... E, C, D ...`，整段错位 |

> **验证**：`_final_work/verify/ch08-tree.py` 按「结点 → 左/右孩子」表建树，递归生成三种序列并与上面逐项比对。手算回代：叶结点 A、D、J、L 共 4 个（$n_0=4$），双孩子结点 F、B、H 共 3 个（$n_2=3$），单孩子结点 E、C 共 2 个（$n_1=2$）；$n_0=n_2+1$ 即 $4=3+1$ 成立；$n=1+\sum\text{度}=1+(2\times3+1\times2)=9$，与图中 9 个结点一致。

### 易错点

1. 把 C 看成 E 的左孩子。图上 C 在 E 的右下方，看错一次，中序和后序同时错三个字母。防法：先填「左/右孩子」表，再写序列。
2. 中序里把 D 写在 C 后面（误以为 D 是 C 的右孩子）→ 得到 `... E, C, D ...`。正确是 `... E, D, C ...`。
3. 后序把根 F 写在最前（与前一题的前序混淆）。防法：写完先看最后一位是不是根。
4. 三个序列之间互相抄，导致错误一致。防法：三条独立从表出发走一遍，不要「照着上一行改」。

### 变体

- 只问其中一种（10 分拆成三小问各 3–4 分），此时错一种只丢一部分。
- 改问层序遍历 → 用队列：F | B, H | A, E, J, L | C | D。
- 把同一棵树当表达式树 → 前序是前缀表达式、后序是后缀表达式，中序要补括号。
- 给三种序列反推树 → 用 08.5 / 08.6 的方法；若给的是前序 + 后序，答案不唯一。

## 题型 08.5 前序 + 中序还原二叉树

### 识别特征

- 题干给两条大写数字序列，一句 "Construct a binary tree with preorder [...] and inorder [...]"。
- 两条序列长度相同、元素集合相同，且元素互异。
- 12–15 分，必须画树；只写答案不写「为什么这个根」通常拿不到一半分。

### 原题

> **来源**：A 4（15 分，PDF p5）

> Construct a binary tree with preorder [8, 5, 1, 7, 10, 12, 15, 11] and inorder [1, 5, 7, 8, 10, 15, 12, 11].

> **同题**：D 5(1)（12 分，p22）、E 5(1)（10 分，p25）——两条序列逐字相同，只是分值不同。

### 官方答案

The first preorder key, 8, is the root. Inorder splits into [1, 5, 7] on its left and [10, 15, 12, 11] on its right. Recursively, the left root is 5 with children 1 and 7; the right root is 10, whose right child is 12 with left child 15 and right child 11.

Checking preorder gives 8, 5, 1, 7, 10, 12, 15, 11; checking inorder gives 1, 5, 7, 8, 10, 15, 12, 11. The tree is unique because all keys are distinct. It is a general binary tree, not a BST.

括号式：`8( 5( 1, 7 ), 10( —, 12( 15, 11 ) ) )`

| 结点 | 左孩子 | 右孩子 |
|---|---|---|
| 8 | 5 | 10 |
| 5 | 1 | 7 |
| 1 | — | — |
| 7 | — | — |
| 10 | — | 12 |
| 12 | 15 | 11 |
| 15 | — | — |
| 11 | — | — |

### 解题步骤

1. 抄两行序列，标长度 8；确认元素互异（否则答案不唯一，要写「不唯一」）。
2. 前序第一个 8 是整棵树的根。理由：前序的第一个元素一定是根，没有例外。
3. 在中序里找 8：它排第 4 个，左边 `[1, 5, 7]` 有 3 个 = 左子树，右边 `[10, 15, 12, 11]` 有 4 个 = 右子树。
4. 前序去掉根后按 3 / 4 切：左子树前序 `[5, 1, 7]`，右子树前序 `[10, 12, 15, 11]`。**切段的长度由中序给出，不是由大小给出**——这不是 BST。
5. 左子树：前序首 5 是根；中序 `[1, 5, 7]` 中 5 居中，左 1 个、右 1 个 → 5 的左孩子 1、右孩子 7。
6. 右子树：前序首 10 是根；中序 `[10, 15, 12, 11]` 中 10 在最左，左边 0 个 → 10 **没有左孩子**；右段 `[15, 12, 11]`，对应前序 `[12, 15, 11]`。
7. 右子树的右子树：前序首 12 是根；中序 `[15, 12, 11]` 中 12 居中 → 左 15、右 11。
8. 画树，同时写出括号式与「结点 → 左右孩子」表，最后回代两条序列。

四步切分表（考场上就照这张表写，每一步都能得分）：

| 步 | 前序段 | 中序段 | 根 | 左 / 右规模 |
|---|---|---|---|---|
| 1 | 8 5 1 7 10 12 15 11 | 1 5 7 8 10 15 12 11 | 8 | 左 3（1 5 7）/ 右 4（10 15 12 11） |
| 2 | 5 1 7 | 1 5 7 | 5 | 左 1（1）/ 右 1（7） |
| 3 | 10 12 15 11 | 10 15 12 11 | 10 | 左 0 / 右 3（15 12 11） |
| 4 | 12 15 11 | 15 12 11 | 12 | 左 1（15）/ 右 1（11） |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 「8 是根」 | 前序的第一个元素是根 | 后序才是最后一个元素；两条序列混用是本章第一大失分点 |
| 「左 3 右 4」 | 中序里根左边的个数 = 左子树规模 | 不能按「比 8 小的在左」切：10 > 8 但在右，15 > 8 却在 12 的左边，BST 规则在这里失效 |
| 「10 没有左孩子」 | 中序段里 10 左边为空 | 若强行给 10 挂左孩子，中序会多出一个元素 |
| 「12 的左 15、右 11」 | 中序 `[15, 12, 11]` 以 12 为界 | 前序 `[12, 15, 11]` 只能说明 15、11 在 12 之后，分左右必须靠中序 |
| 「unique because all keys are distinct」 | 键互异 $\Rightarrow$ 每个根在中序里的位置唯一 | 有重复键时同一对序列可能对应多棵树，必须注明 |

> **验证**：`_final_work/verify/ch08-tree.py` 用上表建树，递归输出前序、中序，与题目两条序列逐项比对。手算回代：叶 1、7、15、11 共 4 个（$n_0=4$），双孩子 8、5、12 共 3 个（$n_2=3$），单孩子 10 共 1 个（$n_1=1$）；$n_0=n_2+1$ 即 $4=3+1$ 成立；$n=1+\sum\text{度}=1+(2\times3+1\times1)=8$，与两条序列长度 8 一致。

### 易错点

1. 用「小于根在左、大于根在右」切分。本题 10 比 8 大却在右子树的根部没问题，但 15 比 8 大却出现在 12 的左边——按 BST 规则会把它分到 8 的右子树却挂错位置。防法：切段只看中序里的**位置**，不看数值大小。
2. 切前序时把根算进左段，导致左段多一个元素，后面全错。防法：左段长度 = 中序中根左边元素个数，写完数一遍。
3. 认为 10 有左孩子（凭「10 是右子树根，应该有两个孩子」的直觉）。防法：中序里 10 左边为空就是没有左孩子。
4. 画完不回代。防法：留 30 秒，把画好的树重新走一遍前序和中序，与题目对齐。

### 变体

- 换成「中序 + 后序」→ 后序最后一个元素定根，见 §08.6。
- 只给「前序 + 后序」→ 不唯一。例：前序 `[A, B]`、后序 `[B, A]`，B 可以是 A 的左孩子也可以是右孩子，两棵树都合法。
- 题目是 BST 时只给前序 → 可以唯一重建：中序就是升序，转成 08.5 的做法，见 [09 二叉搜索树](final-09-binary-search-tree.md) §09.9。
- 问「重建后的树高」→ 先重建再数边：本题高 3（边数，最长路径 8→10→12→15）。

## 题型 08.6 中序 + 后序还原：思路、伪代码与复杂度

### 识别特征

- 题干给 「inorder sequence X and postorder sequence Y」两条序列，要求「reconstruct」。
- 分三小问：思路 2 分、伪代码 4 分、复杂度分析 4 分——三小问的分值比例就是采分点的比例。
- 数组下标写成 `X[1], X[2], …, X[n]`，1-based，跟着它写伪代码不会错。

### 原题

> **来源**：22SP 4（10 分，PDF p1）

> 4. [10 marks] Given the inorder sequence X and postorder sequence Y of traversing a binary tree, reconstruct the binary tree such that its inorder and postorder are X and Y respectively. Here, X and Y are arrays with elements $X[1], X[2], \ldots, X[n]$ and $Y[1], Y[2], \ldots, Y[n]$ respectively, where $n \ge 1$.
> (1) [2 marks] Briefly discuss the main idea of reconstruction.
> (2) [4 marks] Write the pseudocodes for the reconstruction algorithm.
> (3) [4 marks] Analyze the time complexity of the above algorithm using the $\Theta$ notation.

### 官方答案

（原卷无答案，以下为自推并已验证）

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**(1) Main idea.** In postorder the root is the last element, so $Y[n]$ is the root of the whole tree. In inorder the root splits the sequence into the left part $X[1..k-1]$ and the right part $X[k+1..n]$, where $k$ is the position of $Y[n]$ in $X$. The left part has $k-1$ nodes, so the matching postorder segments are $Y[1..k-1]$ and $Y[k..n-1]$. Both subproblems have the same form, so recurse.

**(2) Pseudocode.**

```text
build(inLo, inHi, postLo, postHi)        // 区间均含端点
    if inLo > inHi then return null       // 空子树
    root = new Node(Y[postHi])            // 后序末元素是根
    k = position of Y[postHi] in X[inLo..inHi]
    leftSize = k - inLo                   // 左子树结点数
    root.left  = build(inLo, k-1, postLo, postLo+leftSize-1)
    root.right = build(k+1, inHi, postLo+leftSize, postHi-1)
    return root

reconstruct(X, Y)                         // 主过程
    if n = 0 then return null
    return build(1, n, 1, n)
```

**(3) Complexity.** Finding $k$ is a linear scan over at most $n$ elements. Each node is created once and costs $O(\text{size of its inorder segment})$, so the total is $\sum_v |X_v|$, where $|X_v|$ is the size of the subtree rooted at $v$. For a balanced tree this sum is $\Theta(n\log n)$; for a degenerate chain it is $\Theta(n^2)$. Hence the worst case is $\Theta(n^2)$ and the best case is $\Theta(n\log n)$. If the positions of the keys in $X$ are pre-stored in a hash table, every lookup is $O(1)$ and the whole reconstruction is $\Theta(n)$ (plus $O(n)$ extra space).

### 解题步骤

1. 先写「根在哪里」这一句：后序最后一个元素 = 根。这是 2 分小问的核心句。
2. 拿 A4 的数据当例子走一遍（$X=[1,5,7,8,10,15,12,11]$，$Y=[1,7,5,15,11,12,10,8]$）：后序末元素 $Y[8]=8$ 是根，在 $X$ 中排第 4，左段 3 个、右段 4 个。
3. 切段：左子树 $X[1..3]=[1,5,7]$ 配 $Y[1..3]=[1,7,5]$；右子树 $X[5..8]=[10,15,12,11]$ 配 $Y[4..7]=[15,11,12,10]$。
4. 递归：左段后序末元素 5 是根 → 1、7 各一边；右段后序末元素 10 是根，在 $X$ 的右段里排第 1 → 无左孩子，右段 $[15,12,11]$ 配 $Y[4..6]=[15,11,12]$，末元素 12 是根 → 左 15、右 11。
5. 得到的树与 08.5 完全一致：`8( 5( 1, 7 ), 10( —, 12( 15, 11 ) ) )`。这正好用来验证：同一棵树用前序+中序和用中序+后序都能唯一还原。
6. 写伪代码时只传**四个下标**，不要传数组切片——切片会让时间与空间都退到 $O(n^2)$，考场上也更容易写错。
7. 复杂度分析分三种情形写（平衡 / 退化 / 加哈希），只写一个答案通常拿不到满分。

切段对照表（递归三层就够）：

| 层 | 中序段 X | 后序段 Y | 根 = Y 末 | 左 / 右规模 |
|---|---|---|---|---|
| 1 | 1 5 7 8 10 15 12 11 | 1 7 5 15 11 12 10 8 | 8 | 左 3 / 右 4 |
| 2 | 1 5 7 | 1 7 5 | 5 | 左 1 / 右 1 |
| 2 | 10 15 12 11 | 15 11 12 10 | 10 | 左 0 / 右 3 |
| 3 | 15 12 11 | 15 11 12 | 12 | 左 1 / 右 1 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `root = Y[postHi]` | 后序是左-右-根，根永远最后 | 前序才是第一个元素（本题 X 是中序、Y 是后序，别与 08.5 的位置记混） |
| `leftSize = k - inLo` | 中序里根左边全是左子树 | 用 `k` 当长度（不减去 `inLo`）在递归到右子树时多算一段，越深越错 |
| `build(postLo+leftSize, postHi-1)` | 右段后序从「根 + 左段长度」之后开始 | 写 `postLo+1` 只在左子树为空时碰巧正确 |
| $\Theta(n^2)$ worst | 链状树每层扫 $O(n)$，共 $n$ 层 | 只答 $\Theta(n\log n)$ 是把平衡树当默认，题目没给这个前提 |
| $\Theta(n)$ with hash | 下标预存后每次查 $O(1)$ | 题目问的是所写算法；写了哈希就要在答案里声明预处理 |

> **验证**：`_final_work/verify/ch08-tree.py` 实现 `build`，输入 A4 的两条序列，输出前序 $[8,5,1,7,10,12,15,11]$，与 08.5 的原题前序逐项相等；同时用表格建树再回代两条序列。手算回代：叶 1、7、15、11 共 4 个（$n_0=4$），双孩子 8、5、12 共 3 个（$n_2=3$），单孩子 10 共 1 个（$n_1=1$）；$n_0=n_2+1$ 即 $4=3+1$ 成立；$n=1+\sum\text{度}=1+(2\times3+1\times1)=8$，与 $n=8$ 一致。

### 易错点

1. 右子树的后序起点写成 `postLo+1`。防法：代一个左子树为空的例子，比如只有右孩子的链，`postLo+1` 会把根的左段混进来。
2. 1-based 与 0-based 混用。题目明确写 $X[1..n]$，伪代码就用 1-based，`inLo > inHi` 判空即可，不要写 `>=`。
3. 忘记 `k` 要减去 `inLo`。在根为整棵树时不减也对，递归到子段才暴露，考场上一路写下去很难发现。
4. 复杂度只写 $\Theta(n\log n)$。正确写法是「最坏 $\Theta(n^2)$，平衡 $\Theta(n\log n)$，加哈希 $\Theta(n)$」。
5. 认为给定中序 + 后序一定唯一。键互异才唯一；有重复键时需额外规则。

### 变体

- 换成「前序 + 中序」→ 根取前序第一个，切法与本题对称，见 §08.5。
- 只要思路不要伪代码（2 分小问）→ 三句话：后序末元素定根、中序位置定左右规模、递归。
- 问「能否用前序 + 后序还原」→ 不能唯一，举例 `[A,B]` 与 `[B,A]`。
- 大树问「栈深度」→ 递归深度等于树高，链状树 $O(n)$，平衡树 $O(\log n)$。

## 题型 08.7 判断 S 是否为 T 的子树

### 识别特征

- 题面 "design an algorithm to check if the first tree S is subtree of the second tree T"，并给 subtree 的定义。
- 免不了要写「Java code, or pseudo code, or clear description」——三选一即可，评分看结构与复杂度。
- 后半句总有一点 "make the time complexity as low as possible"，说明有朴素解和优化解两档。

### 原题

> **来源**：22SU 9（10 分，PDF p6）

> 9. (10 points) Given two binary trees S and T, design an algorithm to check if the first tree S is subtree of the second tree T. A subtree of a tree T is a tree S consisting of a node in T and all of its descendants in T. Write down either Java code, or pseudo code, or clear description with steps. Make the algorithm's time complexity as low as possible.

### 官方答案

（原卷无答案，以下为自推并已验证）

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**(a) Baseline: try every node of T.**

```text
same(a, b)                       // 两棵树结构与键值完全相同
    if a = null and b = null then return true
    if a = null or  b = null then return false
    return a.key = b.key and same(a.left, b.left) and same(a.right, b.right)

isSubtree(S, T)
    if S = null then return true              // 空树是任何树的子树（可按约定取反）
    if T = null then return false
    if same(S, T) then return true
    return isSubtree(S, T.left) or isSubtree(S, T.right)
```

`same` 对 $T$ 的每个结点调用一次，最坏 $O(m\cdot n)$，其中 $m=|S|$、$n=|T|$；$S=T$ 的链状树就达到这个上界。

**(b) Better: serialise both trees, then match.**

任选一种遍历把树写成带空标记的字符串，例如前序并给空孩子补 `#`：

```text
encode(t)                        // 返回字符串
    if t = null then return "#"
    return t.key + "," + encode(t.left) + "," + encode(t.right)
```

命题：`S` 是 `T` 的子树 ⟺ `encode(S)` 是 `encode(T)` 的子串。于是先各编码一次，再用 KMP 做子串匹配。

复杂度：编码 $O(m+n)$，匹配 $O(m+n)$，总时间 $O(m+n)$，额外空间 $O(m+n)$。这比 $O(m\cdot n)$ 低一档，也正好符合题面 "as low as possible"。

**为什么空标记不能省**：`2,#,3`（2 只有右孩子）与 `2,3,#`（2 只有左孩子）的值序列都是 `2,3`，结构却不同。省掉 `#` 会把两棵不同的树判成同构。

**边界**：`S` 为空 → 恒真；`S` 比 `T` 大（`m > n`）→ 直接假，可省掉编码；`S` 与 `T` 完全相同 → 也是子树，定义里没有排除。

### 解题步骤

1. 先复述定义：子树 = $T$ 中某结点 + 它的全部后代，形状不能剪裁。
2. 思路一（朴素）：对 $T$ 的每个结点做一次「同构 + 同值」比较；`same` 的三行递归里，两个 `null` 同时成立才算遍历到底。
3. 卡出复杂度 $O(m\cdot n)$，并说明最坏情形（链上比较整棵树）。
4. 思路二（优化）：把树线性化成带空标记的序列，问题变成字符串包含，用 KMP 达到线性时间。
5. 说明正确性：编码是单射（不同结构的树编码也不同，因为空标记唯一确定了形状），子串对应子树。
6. 给出边界处理，收尾写复杂度与空间。

两档解对照：

| 方案 | 核心操作 | 时间 | 空间 | 适用 |
|---|---|---|---|---|
| 朴素递归 | 每个结点调一次 `same` | $O(m\cdot n)$ | $O(h_T)$ 栈 | 面试口述、代码短 |
| 序列化 + KMP | 编码 $O(m+n)$ + 匹配 $O(m+n)$ | $O(m+n)$ | $O(m+n)$ | 题面要求「尽可能低」时 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `same` 里两个 null 都返回 true | 结构比较必须同时走到叶 | 只比较值会漏掉「左孩子 vs 右孩子」的差别 |
| `isSubtree(S, T.left) or isSubtree(S, T.right)` | 子树可能从 $T$ 的任意结点起 | 只查根等于 $S$ 的结点会漏掉「$S$ 是更深处的子树」 |
| 编码带 `#` | 空标记把形状信息写进序列 | 不带标记的序列只是值的遍历，结构信息丢失 |
| $O(m+n)$ | 一次编码 + 一次线性匹配 | 逐结点比较是 $O(m\cdot n)$，题面明确要求更低 |

> **验证**：`_final_work/verify/ch08-tree.py` 用 08.4 的 H6 树当 $T$、取 `B(A,-)` 当 $S$ 跑两档解，均返回 true；取 `H(J,-)`（实际 J 是左孩子、L 是右孩子）返回 false，证明左右方向被正确区分；再把 $S$ 换成只有单结点的 `L` 返回 true。手算回代：H6 的树叶 4 个（A、D、J、L，$n_0=4$）、双孩子结点 3 个（F、B、H，$n_2=3$）、单孩子 2 个（E、C，$n_1=2$），$n_0=n_2+1$ 即 $4=3+1$；$n=1+(2\times3+1\times2)=9$。

### 易错点

1. 只比较键值序列。`A(B,-)` 与 `A(-,B)` 的值序列都是 `A,B`，答案必须判 false。防法：比较时显式判 `left`、`right` 是否同时为空。
2. 用中序或后序做序列化。中序对「只有左孩子 / 只有右孩子」的两棵树可能给出同一串（`B` 在 `A` 左边时两种情况中序相同），必须用前序或后序 + 空标记。
3. 忘记 $S=T$ 的情形，把根相同的比较跳过。定义允许 $S$ 从根开始。
4. 写 `S == null` 返回 false。空树是不是子树有约定，写清「按本题定义取 true」或直接声明假设，别含糊。
5. 复杂度写 $O(n)$ 却不说是 $n=m+$ 什么，或者不写空间。两个都要写。

### 变体

- 改成「$S$ 与 $T$ 的某个子树**同构**（忽略键值）」→ `same` 里去掉 `key` 比较。
- 改成「$S$ 是 $T$ 的**诱导子图**」→ 回到 $O(m\cdot n)$ 逐点比较，序列化法不再直接可用。
- 改成「$S$ 是 $T$ 的路径」→ 变成树上的路径匹配，用 DFS + 回溯。
- 只要思路不要代码（低分小问）→ 写三段：定义、递归框架、复杂度。

## 题型 08.8 父子结点的最大键差

### 识别特征

- 「maximum absolute key difference between any two **connected** nodes」，紧随其后给一句 "connected means a parent–child pair"。
- 4 分，配一张带结点值的树图；官方答案会给一个非常短的递归。
- 关键词是 connected 的**定义**——把「相连」当「有路径」是最常见的整题错。

### 原题

> **来源**：G 6(3)（4 分，PDF p32）

> (3) [4] Give an algorithm to find the maximum absolute key difference between any two connected nodes of a binary tree, where connected means a parent–child pair. In the illustrated tree this maximum is 9, between 15 and 6.

### 官方答案

```text
maxEdgeDifference(root):
  if root == null: return 0
  best = 0
  if root.left != null:
    best = max(best, abs(root.key - root.left.key), maxEdgeDifference(root.left))
  if root.right != null:
    best = max(best, abs(root.key - root.right.key), maxEdgeDifference(root.right))
  return best
```

"For the original tree the result is $|15-6|=9$. Time is $\Theta(n)$ and recursion space is $O(h)$. The convention is 0 for an empty or single-node tree, which has no edges."

### 解题步骤

1. 读定义：connected = 一条边连接的两个结点，即父子对。全树至多 $n-1$ 条边，逐条算差取最大即可。
2. 官方树（12 个结点）逐边算：$|15-6|=9$、$|15-16|=1$、$|6-3|=3$、$|6-12|=6$、$|12-10|=2$、$|12-13|=1$、$|10-7|=3$、$|16-20|=4$、$|20-18|=2$、$|20-23|=3$、$|23-31|=8$。最大 9，出现在 15–6 这条边上。
3. 递归骨架：每个结点只做三件事——跟左孩子比、跟右孩子比、把孩子的结果并进来；孩子为空就跳过。
4. 基准：空树返回 0（没有边），单结点树也返回 0。
5. 收尾写复杂度：每个结点访问一次，$\Theta(n)$；递归深度等于树高，$O(h)$。

| 边（父–子） | 差 | 边（父–子） | 差 |
|---|---|---|---|
| 15–6 | **9** | 6–3 | 3 |
| 15–16 | 1 | 6–12 | 6 |
| 12–10 | 2 | 12–13 | 1 |
| 10–7 | 3 | 16–20 | 4 |
| 20–18 | 2 | 20–23 | 3 |
| 23–31 | 8 | — | — |

> 结点按 G 卷 BST 的插入顺序读出：15, 6, 3, 12, 10, 7, 13, 16, 20, 18, 23, 31。按 BST 规则复原（13 落在 12 的右子树），得到 `15( 6( 3, 12( 10( 7, — ), 13 ) ), 16( —, 20( 18, 23( —, 31 ) ) ) )`。12 个结点、11 条边，正好 $n-1$，且中序恰为升序 3,6,7,10,12,13,15,16,18,20,23,31。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `abs(root.key - root.left.key)` 两条边各算一次 | connected 只限父子对 | 若按「任意两结点」算，答案变成 $\max-\min=31-3=28$，与题干给的 9 不符 |
| `max(best, …, maxEdgeDifference(child))` | 子树里的最大值要并到当前层 | 只比较根与两个孩子会漏掉深处的边（6–3、20–18 都在深处） |
| `if root.left != null` | 空孩子没有边 | 直接取 `root.left.key` 会空指针；用哨兵值又会污染最大值 |
| 返回 0 for single node | 没有边就没有差 | 返回 `key` 会把结点值混进「差」，$n=1$ 时错 |
| $\Theta(n)$ | 每个结点常数次操作 | 排序后取相邻差是 $O(n\log n)$，没必要 |

> **验证**：`_final_work/verify/ch08-tree.py` 按 G 卷 BST 建「结点 → 左右孩子」表（15 的左 6、右 16；6 的左 3、右 12；12 的左 10、右 13；10 的左 7；16 的右 20；20 的左 18、右 23；23 的右 31），实现官方递归得 9；再枚举 11 条边逐条求差，最大也是 9，两法互证；脚本还核对了这棵树的中序恰为升序。手算回代：叶 3、7、13、18、31 共 5 个（$n_0=5$），双孩子 15、6、12、20 共 4 个（$n_2=4$），单孩子 10、16、23 共 3 个（$n_1=3$）；$n_0=n_2+1$ 即 $5=4+1$ 成立；$n=1+\sum\text{度}=1+(2\times4+1\times3)=12$，与 12 个结点、11 条边一致。

### 易错点

1. 把 connected 理解成「同一棵树里的任意两点」，直接答 $\max-\min$。防法：题干那句 "connected means a parent–child pair" 是定义，抄进答案第一行。
2. 只在根处比较两个孩子。防法：递归必须把子树的返回值并进来，写 `max(best, …, recurse)` 三个参数。
3. 忘了空树/单结点的 0。防法：函数第一行 `if root == null: return 0`。
4. 用「最大值 $-$ 最小值」替代后还解释成「近似」。数值题没有近似，$|15-6|=9$ 是硬指标。

### 变体

- 改成「maximum difference between any two nodes with an ancestor–descendant relation」→ 递归下传路径上的 `min` 和 `max`，答案 $O(n)$。
- 改成「minimum absolute difference between a parent and a child」→ 把 `max` 换成 `min`，初值用 $+\infty$。
- 改成「任意两结点的最大差」→ 一次遍历求全局 max 与 min，答案 $O(n)$。
- 改成「最大边权的边」→ 返回边本身而不是差值，结构不变。

## 本章最常见的三个失分动作

1. **口径不写**：高度用边数还是层数、空树算不算，答案里一句不写，判卷只能按官方口径扣。
2. **单支结点的左右方向看错**：08.4 的 E–C、C–D 是三条序列同时错位的唯一原因；先填「结点 → 左/右孩子」表再写序列。
3. **把「树」当「BST」**：A 4 直接用数值大小切分，能对一半但必错一处（15 与 11 的位置）；切分永远只依据中序里的位置。
