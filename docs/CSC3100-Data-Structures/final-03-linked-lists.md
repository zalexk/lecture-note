---
title: 03 链表（Linked Lists）
---

# 03 链表

> **真题分布**：23JA 1(1)（3 分，p2）、A 2（15 分，p5）、B 1(5)（3 分，p11）、B 2(b)（5 分，p12）、B 6（10 分，p14）、B 8（10 分，p15）、C 1(10)（2 分，p17）、C 2(b)（5 分，p17）、D 1(2)（3 分，p20）、D 3(1)（10 分，p21）、D 3(2)（5 分，p21）、E 3(1)（10 分，p24）、E 3(2)（3 分，p24）、F 1(9)（2 分，p27）、G 1(2)（3 分，p30）、G 2(1)（10 分，p31）、G 2(2)（4 分，p31）、G 2(3)（6 分，p31）、H 1(5)（2 分，p7）、H 2(4)（2 分，p7）、H 2(5)（2 分，p7）、H 5（15 分，p9）、22SU 1(4)（2 分，p2）、22SU 2(4)（2 分，p2）、22SU 2(5)（2 分，p2）、22SU 6（15 分，p4）、22SP 2（10 分，p1）—— 共 27 小问、22 组、161 分
> **考频**：★★★★★（11 套卷每套都有；2 分选择题到 15 分手写代码，全谱系覆盖）

> **一句话**：链表在卷面上只有三副面孔——一段递归或循环代码问你打印什么、一道 10–15 分的指针操作要你写伪代码、一组「已知 first/last/size，问每个操作多快」的复杂度判断。

## 这个课题在考什么

链表是全书唯一「不搬家、只改指针」的章节。数组题问下标算术，链表题问链接关系：谁指向谁、改哪几条指针、改的顺序能不能换。它从不单独出现，总带着一个具体动作——反转、合并、删除、拼接、判环。

分值呈两极。一极是第 1 题的 2–3 分选择：给一段 8 行递归代码问输出，或问「哪个操作最快」「只有尾指针哪个做不到」。另一极是第 3–6 题的 10–15 分代码：写伪代码加复杂度，采分点是「先存后继再改链」和边界处理。中间还有一类 15 分表格题，给类定义让你填五个操作的 worst-case。

为什么年年考：树的孩子指针、图的邻接表、链式栈的 push/pop，用的都是本章的改链动作。本章没学明白，第 04、08、12 章会连续失分。反过来，本章最讲「痕迹」——画出结点图和指针变化表，就算代码不完整也能拿大半步骤分。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| 给一段递归/循环代码，问 "What does the following function do" 或输出 | 逐层展开调用栈或逐结点走一遍，写出序列 | 2–3 |
| "Reverse / merge / delete / intersect ... Give pseudocode" | 15 行内可运行的指针操作加边界 | 10–15 |
| 给类定义（first/last/N 或只有 tail），问五个操作的 worst-case | 查「有没有那个指针」，逐项给 $O(\cdot)$ 和理由 | $3\times 5$ 或 2 |
| "Which statement is NOT true / NOT an advantage" | 结构性质辨析：双向是否更难实现、链表是否省内存 | 2–3 |
| 给结点链，要求「画改链后的所有连接」 | 逐结点列出 next/prev 各指谁，不能只画一条线 | 10 |

**与其它章节的接口**：本章是第 02 章数组的对照物（见 [02-数组与内存布局](final-02-arrays-and-memory-layout.md)）；哑结点与头插是第 04 章链式栈的实现基础（见 [04-栈与队列](final-04-stack-and-queue.md)）；递归打印顺序与第 01 章的递归展开同源（见 [01-复杂度分析与递归](final-01-complexity-and-recursion.md)）；树的孩子指针就是本章 next 指针的推广（见 [08-树与二叉树](final-08-tree-and-binary-tree.md)）。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 结点（node） | `data` 加 `next`；双向再加 `prev` | 代码题第一步：先写结点类，再写方法 |
| 2 | 哑结点（sentinel / dummy head） | 不存数据的头结点，`head.next` 才是第一个元素 | A 2、D 3、E 3 靠它消掉「删/插第一个结点」的特判 |
| 3 | 头插 / 尾插 | 头插 `new.next = head; head = new`；尾插 `tail.next = new; tail = new` | 建表、反转、约瑟夫环；决定输出正序还是逆序 |
| 4 | 双指针（快慢 / 先后） | 快慢：`slow` 一步、`fast` 两步；先后：两指针差 k 步 | 找中点、倒数第 k、判环（见附录） |
| 5 | 三指针反转 | `prev / curr / nextNode`，每轮先存后继再改链 | 03.2 的全部代码题，少一个指针就断链 |
| 6 | 双向链表 | 每结点 `prev` 与 `next` 互为反指 | 反转要交换两个指针；拼接改四条；删尾 $O(1)$ |
| 7 | 循环链表 | `tail.next = head`，表里没有 null | 终止条件 `curr.next == first`；遍历要防死循环 |
| 8 | 复杂度表 | 已知前驱插入/删除 $O(1)$；按下标访问 $O(n)$ | 03.8 的 15 分表格题，不能背结论，要看指针 |

**头插还是尾插，决定输出顺序。** 头插把新结点放最前，读出来与插入顺序相反；尾插保持顺序。B 8 的 `add` 是尾插，所以环是 1,2,3,2,2,4；若改成头插，`display` 会打出 4,2,2,3,2,1。

**哑结点是删除题的命门。** 没有哑结点，删第一个数据结点要单独改 `head`，代码立刻多一个分支。D 3 的 `p` 从哑结点出发，判断 `p.next.data`；A 2 的游标从 `head.next` 出发，读数据结点。两处方向相反，混用就把哨兵的垃圾值输出。

**单向删除要前驱，双向删除不要。** 单链表删 `p` 必须知道前驱，所以 D 3 的循环看 `p.next`、删完 `p` 不动。双向表有 `prev`，`removeLast()` 才能 $O(1)$（H 5）。这是 03.8 表格题的分水岭。

**循环链表的「尾」有两种定义。** `curr.next == first` 说明 `curr` 是尾结点；`curr == first` 说明绕完一圈回到起点。哪个对取决于判断写在循环体前还是后，C 1(10) 官方两个都认，但首选 D。

> **本章口诀**：先存后继再改链，哑结点抹平头尾；双向一次改四条，循环停在 next。

## 一条通式与一张归纳表

**通式**：

1. 画图：三个框——已知指针、当前结点、待接后缀，标出 `head/tail`。
2. 存后继：改 `curr.next` 之前先 `nextNode = curr.next`（双向还要存 `prev`）。
3. 消边界：头插、删第一个结点，一律先上哑结点或单独记 `head`。
4. 写循环：单链 `curr != null`；循环链 `curr.next != head`；双向注意 `last.prev`。
5. 收尾：更新 `head/tail/size`，原地合并补 `tail.next = null`。
6. 复核：拿 0 个、1 个、2 个结点的表各走一遍，再看头尾各删一次。

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| "What does the following function do" + `func(head.next); print(head.data);` | 03.1 | 打印在递归调用之后 = 逆序 | 03.1 |
| "Reverse ... in place ... return the new head" | 03.2 | prev/curr/next 三指针，返回 prev | 03.2 |
| "merge two sorted linked lists without duplicate values" | 03.3 | 双指针取小，再与 tail 比一次 | 03.3 |
| "identify their common data elements" | 03.4 | 小的前进，相等才输出 | 03.4 |
| "delete every node whose data equals x" | 03.5 | 哑结点当前驱，删后不前进 | 03.5 |
| "doubly linked list ... draw all node connections" | 03.6 | 每结点交换 prev/next，逐条列 | 03.6 |
| "circular linked list ... reached the end" | 03.7 | 尾结点的 next 指回 first | 03.7 |
| "worst-case running time of addFirst/get/set/removeLast/contains" | 03.8 | 看有没有 first/last/prev | 03.8 |
| "advantages of a linked list over an array" | 03.9 | 连续 vs 离散，访问 vs 插入 | 03.9 |

## 题型 03.1 递归函数在单链表上的执行顺序

### 识别特征

- 题干给 5–10 行递归函数，体内只有 `func(head.next)` 和一句打印，问 "What does the following function do" 或 "What is printed"。
- 选项是正序、逆序、隔一个、隔一个逆序四种；判据只有一条：打印在递归调用之前还是之后。
- 23JA 放在第 1 题第 (1) 小问，3 分，整卷第一题。

### 原题

> **来源**：23JA 1(1)（3 分）· PDF p2

What does the following function do for a given Linked List with first node as head?

A. Prints all nodes of linked lists
B. Prints all nodes of linked list in reverse order
C. Prints alternate nodes of Linked List
D. Prints alternate nodes in reverse order

```java
voice func(Node head) {
    if(head == null) {
        return;
    }

    func(head.next);

    System.out.print(head.data);
}
```

![图 03-1](img/ch03-23ja-q1-code.png)

*图 03-1：原卷代码。首行 `voice` 是 `void` 的印刷错误，保留原样；函数只做一件事——先递归到表尾，再打印。*

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**B**. The print sits after the recursive call, so nothing is printed on the way down; the call chain bottoms out at `null` and each frame prints its own node while unwinding, which emits the list from last node to first.

### 解题步骤

1. 画 3 个结点 $1\to 2\to 3\to \text{null}$，标出 `head`。
2. 从 `func(1)` 起逐层展开，每进一层写「调用」，每退一层写「打印」：

| 步 | 调用 / 返回 | 当前 head | 这一层做了什么 | 已输出 |
|---|---|---|---|---|
| 1 | 调用 func(1) | 1 | 不打印，转 func(2) | 空 |
| 2 | 调用 func(2) | 2 | 不打印，转 func(3) | 空 |
| 3 | 调用 func(3) | 3 | 不打印，转 func(null) | 空 |
| 4 | 调用 func(null) | null | 命中 base case，return | 空 |
| 5 | 返回 func(3) | 3 | 执行 print(3) | 3 |
| 6 | 返回 func(2) | 2 | 执行 print(2) | 3 2 |
| 7 | 返回 func(1) | 1 | 执行 print(1) | 3 2 1 |

3. 读表：输出 `3 2 1`，从表尾打到表头，即逆序，选 B。
4. 反检查：把 `print` 挪到 `func(head.next)` 之前，第 1–3 步各打印一次，输出 `1 2 3`。顺序完全由语句位置决定。
5. 复杂度：n 次调用、n 层栈帧，时间 $O(n)$、额外空间 $O(n)$。

> **验证**：按上表逐层展开复核，等价于对 3 结点链表手工执行；本章为指针题，无需求值脚本。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| B（逆序） | 打印在递归调用之后 = 在「归」的阶段执行 | 不能只看 `func(head.next)` 就断定先打印；顺序由语句位置决定 |
| 一路走到 null 才停 | base case 保证递归深度恰为 $n+1$ | 漏写 base case 会栈溢出，那是运行时错误，不是本题问的顺序 |
| 每个结点恰好打印一次 | 每层只有一个 print，且只在回程执行一次 | 不能用循环数打印次数代替：换循环要显式栈 |
| 时间 $O(n)$、栈 $O(n)$ | n 次调用、n 层栈帧 | 不能答 $O(1)$ 空间；递归深度等于表长 |

### 易错点

1. 看到 `func(head.next)` 在前就选 A（正序）——记住「print 在调用后面就是逆序」，用 3 结点表复核。
2. 盯着 `voice` 想纠错，浪费两分钟——原卷印刷错误，按 `void` 读，答题不必提。
3. 以为 `System.out.print` 会换行——输出是一行 `3 2 1`，不是三行。
4. 答「遍历链表」而不答「逆序」——题干问 what does it do，落点必须是打印顺序。

### 变体

- 打印移到递归前：输出 `1 2 3`（正序），同一道题最常改的一行。
- 改成 `sum += head.data` 放在递归后：从表尾往回累加，结果仍是总和，但浮点题里这个顺序决定误差方向。
- 改成 `func(head.next); head.next = prev;`：递归反转链表（见 03.2 变体）。
- 连续调用两次 `func(head.next)`：每结点打印两次，调用次数 $2^n$，考递归树而不是链表。

## 题型 03.2 原地反转单链表

### 识别特征

- 关键词 "reverse ... in place"、"return the new head"、"without creating new nodes"。
- 给 `Node { int data; Node next; }` 与 `L.head`，要求 pseudocode，常配一问复杂度。
- 也有判断题问「链表反转能否 $O(n)$」；采分点在三指针的赋值顺序和返回谁。

### 原题

> **来源**：G 2(1)(2)（14 分）· PDF p31

(1) [10] Reverse a singly linked list L in place and return the new head. Each node has integer data and pointer next; the head is L.head. Give pseudocode.
(2) [4] Analyze its time complexity using Big-O for n nodes.

> **同题**：H 2(4)（2 分，p7）、22SU 2(4)（2 分，p2）——判断题 "One can reverse the order of the elements in a linked list in time $O(n)$."，答案 True。

### 官方答案

(1)

```text
reverseList(L):
    prev = null
    curr = L.head
    while curr != null:
        nextNode = curr.next
        curr.next = prev
        prev = curr
        curr = nextNode
    L.head = prev
    return L.head
```

(2) Each node is processed once, so the time is $\Theta(n)$, hence $O(n)$. Only a constant number of pointers are kept, so the auxiliary space is $O(1)$.

### 解题步骤

1. 画初始图 $1\to 2\to 3\to \text{null}$，标出 `prev = null`、`curr = 1`。
2. 每轮只做四件事，顺序不能换：存后继、改链、`prev = curr`、`curr = nextNode`。
3. 逐个结点填指针变化表：

| 轮 | curr | nextNode（先存） | 改后 curr.next | prev（轮末） | 已反转段 |
|---|---|---|---|---|---|
| 初始 | 1 | — | — | null | 空 |
| 1 | 1 | 2 | null | 1 | 1 |
| 2 | 2 | 3 | 1 | 2 | $2\to 1$ |
| 3 | 3 | null | 2 | 3 | $3\to 2\to 1$ |
| 停 | null | — | — | 3 | $3\to 2\to 1$ |

4. 循环条件 `curr != null`；结束时 `prev` 指向原表尾，就是新表头，赋值回 `L.head` 再返回。
5. 复杂度：n 个结点各进一次循环 → $\Theta(n)$；只有三个变量 → $O(1)$。边界：空表不进入循环返回 null，单结点一轮收尾。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `nextNode = curr.next` 写在最前 | 改 `curr.next` 会丢掉后继，必须先存 | 先改链再找后继，链表断成两截 |
| `curr.next = prev` | 反转就是让当前结点指回前驱 | 写成 `prev.next = curr` 是顺着接，方向没反 |
| `L.head = prev` | 新表头是原表尾 | 不能返回 `curr`：循环结束时它是 null |
| $\Theta(n)$ / $O(1)$ | 每结点一次改链、常数指针 | 不能答 $O(n)$ 空间；那是递归版的代价 |

### 易错点

1. 先 `curr.next = prev` 再存 `nextNode`——后继被覆盖，链断。口诀「存、改、移、移」。
2. 返回 `curr` 而不是 `prev`——循环结束时 `curr == null`，返回空表。
3. 忘了 `L.head = prev`——链反了但表头仍指原第一个结点，打印只剩一个。
4. 用 `while curr.next != null`——最后一个结点没反就退出，表尾断链或成环。

### 变体

- 递归版（考「回程改链」）：

```java
Node reverse(Node head) {
    if (head == null || head.next == null) return head;
    Node newHead = reverse(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
}
```

调用栈：`reverse(1)` → `reverse(2)` → `reverse(3)` 命中 base case 返回 3；回程做 `2.next.next = 2`、`2.next = null`，再做 `1.next.next = 1`、`1.next = null`。时间 $O(n)$，栈 $O(n)$。
- 只反转前 k 个：循环加计数 `i < k`，记住第 $k+1$ 个结点接回表尾。
- 每 k 个一组反转：先写 `reverseK(head, k)` 处理一组，再对剩余部分递归。
- 反转双向链表：每结点交换 `prev` 与 `next`，见 03.6。

## 题型 03.3 合并两个有序链表并去重

### 识别特征

- 关键词 "merge two sorted linked lists ... without duplicate values"，并补一句 "must contain every value appearing in either input"——这句在说取并集，不是交集。
- 给出哑结点 `list1.head`、`list2.head`，数据结点有 `data` 和 `next`，已升序。
- 15 分写伪代码，采分点两个：跳过哑结点、与「上一个输出」比较去重。

### 原题

> **来源**：A 2（15 分）· PDF p5

Develop an algorithm in pseudocode to merge two sorted linked lists into one sorted linked list without duplicate values. The output must contain every value appearing in either input. The sentinel heads are list1.head and list2.head; each data node has integer data and pointer next. Ignore sentinel data. Each input is sorted in ascending order.

### 官方答案

```text
mergeDistinct(list1, list2):
    p = list1.head.next
    q = list2.head.next
    list3 = new list with sentinel head
    tail = list3.head
    while p != null or q != null:
        if q == null or (p != null and p.data <= q.data):
            value = p.data
            p = p.next
        else:
            value = q.data
            q = q.next
        if tail == list3.head or tail.data != value:
            tail.next = new Node(value)
            tail = tail.next
    return list3
```

At each iteration the smaller remaining value is selected, so the output is sorted and contains every input value. Equal values are consecutive and only the first is appended. Each of the $m+n$ input nodes is consumed once: $\Theta(m+n)$ time, $O(1)$ auxiliary working space, $O(k)$ space for $k$ output nodes.

### 解题步骤

1. 两个游标取 `head.next`——跳过哑结点，这是第一个采分点。
2. 主循环用 `or`（不是 and），保证一方耗尽后另一方还能整段搬完。
3. 选值：`q == null`，或（`p != null` 且 `p.data <= q.data`）时取 p，否则取 q；两个 null 判断缺一不可。
4. 去重：只有 `tail` 还是哑结点，或 `tail.data != value` 才新建结点挂到尾部。
5. 用 `[1,3,5,7]` 与 `[2,3,6]` 走一遍：

| 步 | p | q | value | 是否追加 | 输出表 |
|---|---|---|---|---|---|
| 1 | 1 | 2 | 1 | 是（tail 为哑结点） | 1 |
| 2 | 3 | 2 | 2 | 是 | 1, 2 |
| 3 | 3 | 3 | 3 | 是 | 1, 2, 3 |
| 4 | 5 | 3 | 3 | 否（与 tail 相同） | 1, 2, 3 |
| 5 | 5 | 6 | 5 | 是 | 1, 2, 3, 5 |
| 6 | 7 | 6 | 6 | 是 | 1, 2, 3, 5, 6 |
| 7 | 7 | null | 7 | 是 | 1, 2, 3, 5, 6, 7 |
| 8 | null | null | — | 循环结束 | 1, 2, 3, 5, 6, 7 |

第 3、4 步是关键：两个 3 相邻，第二个被 `tail.data != value` 挡掉，说明去重必须与「上一个输出」比。
6. 复杂度：每结点只被取一次 → $\Theta(m+n)$；工作指针只有三个 → $O(1)$；输出 k 个新结点 → $O(k)$。原地复用结点时必须补 `tail.next = null`。

> **验证**：按上表逐行复核，第 4 步的「不追加」是去重是否正确的唯一判别点；无需求值脚本。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `p = list1.head.next` | 哑结点不存数据，第一个数据结点是 head.next | 从 head 起读会把哨兵的垃圾值输出 |
| 循环条件用 `or` | 一方耗尽后，另一方剩余段整体有序，要接上 | 用 `and` 会在第一个表走完时停下，丢掉尾部 |
| 与 `tail.data` 比较 | 合并后的重复值一定相邻 | 不能分别对两个表去重：3 在两表各出现一次，仍是重复 |
| `<=` 而不是 `<` | 相等时先取 p，两个游标各走一步，行为确定 | 用 `<` 也能过，但相等时先走 q，输出顺序依赖实现 |
| 新建结点 | 官方解法不改输入，代价是 $O(k)$ 输出空间 | 原地合并省空间，但会破坏输入表；题目没要求保留不算错 |

### 易错点

1. 从 `list1.head` 开始读——把哑结点的 data 当第一个元素输出，一律 `.next`。
2. 循环写 `p != null and q != null`，之后又忘记接剩余段——丢元素。
3. 去重时比较 `p.data != q.data`——只去跨表重复，去不掉表内重复（如 `[1,1,2]`）。
4. 把「去重」理解成求交集——题目说 "contain every value appearing in either input"，是并集。
5. 复杂度答 $O(k)$ 时间——时间是输入规模 $m+n$，输出 $k\le m+n$。

### 变体

- 不去重：删掉最后那个 if，直接 `tail.next = new Node(value)`。
- 原地合并：`tail.next = p` 或 `q`，游标前移，最后 `tail.next = null`，空间 $O(1)$。
- 三个有序表合并：三个游标取最小，去重逻辑不变，$O(a+b+c)$。
- 求交集：小的那边前进，相等才输出，见 03.4。

## 题型 03.4 两个有序链表的交集

### 识别特征

- 关键词 "identify their common data elements"、"output them in a sorted list3"，两表已升序。
- 10 分代码加 3 分 $\Theta$ 复杂度；是 03.3 的「只留相等」版，但循环条件和移动规则都相反。
- 采分点：小的那边前进；相等时两个都前进；循环用 `and` 而不是 `or`。

### 原题

> **来源**：E 3(1)(2)（13 分）· PDF p24

Given two sorted integer linked lists, list1 and list2, identify their common data elements and output them in a sorted list3.
(1) [10] Give pseudocode.
(2) [3] Analyze the time complexity using $\Theta$ notation for lengths m, n.

### 官方答案

(1)

```text
intersect(list1, list2):
    p = list1.head.next
    q = list2.head.next
    list3 = new list with sentinel head
    tail = list3.head
    while p != null and q != null:
        if p.data < q.data:
            p = p.next
        else if p.data > q.data:
            q = q.next
        else:
            tail.next = new Node(p.data)
            tail = tail.next
            p = p.next
            q = q.next
    return list3
```

(2) Worst-case running time is $\Theta(m+n)$ for nonempty inputs: each pointer advances at most its own length, and inputs can force a linear number of advances. Auxiliary working space is $O(1)$; $O(k)$ nodes are allocated for $k$ results.

### 解题步骤

1. 两个游标从 `head.next` 起，跳过哑结点。
2. 循环条件 `p != null and q != null`——与 03.3 相反：一方空了交集必空，直接停。
3. 三支：`p` 小走 p，`q` 小走 q，相等才输出并把两个都前移。
4. 用 `[1,3,5,7]` 与 `[3,4,5,8]` 走一遍：

| 步 | p | q | 比较 | 动作 | 输出 |
|---|---|---|---|---|---|
| 1 | 1 | 3 | $1\lt 3$ | p 前进 | 空 |
| 2 | 3 | 3 | 相等 | 输出 3，两个都前进 | 3 |
| 3 | 5 | 4 | $5\gt 4$ | q 前进 | 3 |
| 4 | 5 | 5 | 相等 | 输出 5，两个都前进 | 3, 5 |
| 5 | 7 | 8 | $7\lt 8$ | p 前进 | 3, 5 |
| 6 | null | 8 | p 为空 | 停 | 3, 5 |

5. 复杂度：p 最多走 m 步、q 最多走 n 步，每步常数 → $\Theta(m+n)$；只多三个指针 → $O(1)$；输出 k 个结点 $O(k)$。
6. 重复元素：官方算法给多重集交集，值 $v$ 出现 $\min(\text{count1},\text{count2})$ 次；若要集合语义，输出时再与 `tail` 比一次。

> **验证**：按上表逐行复核，第 2、4 步两个游标同时前移是交集正确性的关键。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `p.data < q.data` 时只走 p | 对方只增，小的值不可能再与对方任何剩余值相等 | 两边同时前进会跳过可能相等的元素 |
| 相等时两个都前进 | 一个值只配对一次，多重集按次数配对 | 只走一个会让同一个 p 与多个 q 重复配对 |
| 循环条件用 `and` | 一方耗尽，交集一定为空 | 用 `or` 会继续输出剩余元素，那是并集 |
| $\Theta(m+n)$ | 两个指针各自单调前进，总步数不超过 $m+n$ | 不能答 $\Theta(\min(m,n))$：`[1..m]` 与 `[m..]` 要走满 $m+n$ 步 |

### 易错点

1. 相等时只走 p——下一个 q 若还是同值，会重复输出。
2. 循环条件抄成 `or`——一方空后继续，把并集当交集交上去。
3. 忘记 `.next` 跳过哑结点——垃圾值参与比较，输出多一个莫名的值。
4. 复杂度答 $\Theta(\min(m,n))$——每步只走一个指针，最坏是 $m+n$。

### 变体

- 求并集（去重）：小的取走，相等取一次，见 03.3。
- 求差集 $A-B$：`p < q` 时输出 p 后 p 前进；相等时都前进但不输出；`p > q` 只走 q。
- 求对称差：相等时不输出、都走；不等时把小的输出并前进。
- 无序链表求交集：先排序 $O(m\log m+n\log n)$，或把一个表装进 HashSet，期望 $O(m+n)$。

## 题型 03.5 按值删除结点与值域查询

### 识别特征

- 关键词 "sentinel head"、"delete every node whose data equals x"，给 `p.next` 与 `p.data`。
- 第二问不是链表操作，而是「n 个查询能否总 $O(n)$」——先看值域，值域小就开数组。
- 采分点：p 从哑结点起、删除后不前进、第二问用直接寻址。

### 原题

> **来源**：D 3(1)(2)（15 分）· PDF p21

A singly linked list has a sentinel head with no data. Each remaining node p has p.next and integer p.data in [0, 100].
(1) [10] Given integer x, design pseudocode to delete every node whose data equals x.
(2) [5] There are $n\gt 1$ nodes. Given n arbitrary integer query values, can all their membership questions be answered in total $O(n)$ time? Explain.

### 官方答案

(1)

```text
deleteAll(list, x):
    p = list.head
    // sentinel
    while p.next != null:
        if p.next.data == x:
            p.next = p.next.next
        else:
            p = p.next
```

After a deletion, do not advance p: the new successor may also contain x. Every data node is either removed or passed once. Time is $\Theta(n)$; extra space is $O(1)$. An empty data list and consecutive matches are handled correctly.

(2) Yes. Build a Boolean presence array over the fixed value range, then answer each query with a bounds check and one lookup.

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

Preprocessing costs $O(n+101)$ and the n queries cost $O(n)$, so total time is $O(n)$ with $O(101)=O(1)$ extra space.

### 解题步骤

**(1) 删除**

1. `p` 从哑结点起，不当数据结点用——删除第一个数据结点时也有前驱。
2. 只看 `p.next`：`p` 的角色是「待检查结点的前驱」。命中就 `p.next = p.next.next`，`p` 不动；未命中才 `p = p.next`。
3. 用 $1\to 2\to 3\to 2\to 4$、$x=2$ 走一遍：

| 步 | p（前驱） | p.next | 命中 | 动作 | 表 |
|---|---|---|---|---|---|
| 初始 | 哑结点 | 1 | 否 | p = 1 | 1 2 3 2 4 |
| 1 | 1 | 2 | 是 | 1.next = 3，p 不动 | 1 3 2 4 |
| 2 | 1 | 3 | 否 | p = 3 | 1 3 2 4 |
| 3 | 3 | 2 | 是 | 3.next = 4，p 不动 | 1 3 4 |
| 4 | 3 | 4 | 否 | p = 4 | 1 3 4 |
| 5 | 4 | null | — | 结束 | 1 3 4 |

第 1 步删完 p 不动，第 2 步才能看到新后继 3；若删完就前进，$1\to 2\to 2\to 3$ 会漏掉第二个 2。
4. 复杂度：每结点至多被 p 越过一次，删除 $O(1)$ → $\Theta(n)$，空间 $O(1)$。

**(2) 查询**

5. 值域 0–100，开 101 个 boolean，先遍历置位 $O(n)$；每个查询先判 $0\le x\le 100$，再查数组 $O(1)$；n 个查询 $O(n)$。
6. 总计 $O(n+101)+O(n)=O(n)$，空间 $O(101)=O(1)$。101 是常数，要说明它不随 n 增长。

> **验证**：删除过程按上表逐结点复核；查询的 101 次置位可用一遍循环复算，无需求值脚本。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| p 从哑结点开始 | 删除需要前驱，哨兵给第一个数据结点当前驱 | 从 head.next 起删不掉第一个结点，还得单独改 head |
| 删除后 p 不前进 | 新后继可能还是 x（连续重复） | 前进会漏掉 `2,2,2` 中的后两个 |
| 第二问用数组 | 值域固定 0–100，直接寻址 $O(1)$ | 每个查询扫链表是 $\Theta(n^2)$，不满足 $O(n)$ |

### 易错点

1. 删除后写 `p = p.next`——连续两个 x 只删一个，最经典的丢分点。
2. 判断写 `p.data == x` 但 p 从 `head.next` 起——第一个结点永远删不掉。
3. 循环写 `while p != null` 却在体内访问 `p.next.data`——最后一轮空指针。
4. 第二问答「先排序再二分」——排序已 $O(n\log n)$，超过 $O(n)$。

### 变体

- 只删第一个 x：命中后 `break`。
- 删除区间 $[a,b]$：条件改成 `a <= p.next.data && p.next.data <= b`。
- 值域 $0$–$10^9$：数组开不下，改 HashSet（期望 $O(n)$）或先排序再二分（$O(n\log n)$）。

## 题型 03.6 双向链表：反转、拼接与结构判断

### 识别特征

- 结点有 `prev` 和 `next`，题干出现 "doubly linked list"。
- 三种问法：反转并 "draw all node connections"（B 6）、两表 $O(1)$ 拼接（F 1(9)、22SP 2）、结构性质辨析（B 1(5)）。
- 画图题按「每个结点的 next/prev 各指谁」列表，不能只画一根线；拼接题数「改了几条链」。

### 原题

> **来源**：B 6（10 分）· PDF p14

The following pseudocode receives a reference to the head of a doubly linked list. Draw all node connections after it is called on

node1 <-> node2 <-> node3 <-> node4 <-> node5 <-> node6.

Initially head_ref = node1; prev and next are the previous and next pointers.

```text
fun(head_ref):
    temp = null
    current = head_ref
    while current != null:
        temp = current.prev
        current.prev = current.next
        current.next = temp
        current = current.prev
    if temp != null:
        head_ref = temp.prev
```

> **同组**：F 1(9)（2 分，p27）Two doubly linked lists, each of length n, have head and tail references available in $O(1)$. How long does it take to combine them into one circular linked list? A. $O(n)$ B. $O(\log n)$ C. $O(1)$ D. Illegal operation

> B 1(5)（3 分，p11）Which statement about a doubly linked list is NOT true? A. Traversal is possible in both directions. B. It requires extra space. C. It is easier to implement than a singly linked list. D. It stores next and previous node addresses.

> 22SP 2（10 分，p1）Suppose the nodes of a doubly linked list structure are defined as follows: `Public class Node { public int data; public Node next, prev; };` Design an algorithm with pseudocodes which concatenates two given lists (the first node of the second list will follow the last node of the first list) and returns the new list. Note that it does not create new nodes; it just rearranges the links of some existing nodes.

### 官方答案

**B 6**：The doubly linked list is reversed.

head_ref -> node6 <-> node5 <-> node4 <-> node3 <-> node2 <-> node1.

Now node6.prev = null and node1.next = null. For each $i=2,\ldots,6$, node_i.next points to node_(i-1); for each $i=1,\ldots,5$, node_i.prev points to node_(i+1). At each step, the old next becomes prev, which is then followed to continue along the original list. Finally, temp.prev is the new head. Time is $\Theta(n)$; auxiliary space is $O(1)$.

**F 1(9)**：**C**. Link tail1 to head2 and tail2 to head1, and set the corresponding previous links. A constant number of pointer changes suffices.

**B 1(5)**：**C**. Two-way pointer maintenance makes implementation more involved than for a singly linked list.

**22SP 2**：（本题无官方答案，答案为按定义自推，建议对照笔记复核。）

```text
concat(L1, L2):
    if L1.head == null: return L2
    if L2.head == null: return L1
    L1.tail.next = L2.head
    L2.head.prev = L1.tail
    L1.tail = L2.tail
    return L1
```

Two links are rewired and the tail reference is updated; no node is allocated, so the time is $\Theta(1)$ with head/tail references assumed. If a list object stores only `head`, finding its tail costs $\Theta(n)$.

### 解题步骤

**(A) B 6 反转：逐结点填表**

1. 双向表反转就是每结点交换 prev 和 next，再把表头换到原表尾。`current` 沿 `current.prev` 前进——它已被换成旧 next，所以能走到原表末尾。
2. 逐步填表（temp 记「旧的 prev」）：

| 轮 | current | temp = 旧 prev | 改后 current.prev | 改后 current.next | 下一个 current |
|---|---|---|---|---|---|
| 0 | node1 | null | node2 | null | node2 |
| 1 | node2 | node1 | node3 | node1 | node3 |
| 2 | node3 | node2 | node4 | node2 | node4 |
| 3 | node4 | node3 | node5 | node3 | node5 |
| 4 | node5 | node4 | node6 | node4 | node6 |
| 5 | node6 | node5 | null | node5 | null（停） |

3. 结束时 `temp` 是 node5，它的 prev 在第 4 轮已改成 node6，所以 `head_ref = node6`。画图题按每个结点两条指针列表：node1 的 next 为 null、prev 为 node2；node6 的 next 为 node5、prev 为 null；中间每个 node_i 的 next 指向 node_(i-1)、prev 指向 node_(i+1)。图上写成 `node6 <-> node5 <-> ... <-> node1`。

**(B) 拼接**

4. F 1(9) 要成环，首尾都要接，共四条：`tail1.next = head2`、`head2.prev = tail1`、`tail2.next = head1`、`head1.prev = tail2`。四个赋值与 n 无关，$O(1)$。
5. 22SP 2 是线性拼接，只需两条：`tail1.next = head2`、`head2.prev = tail1`，再更新 `tail`。题目禁止建新结点，必须复用原结点（原卷 `Public class Node` 首字母大写属印刷错误，按 `public` 读）。边界：L1 空返回 L2，L2 空返回 L1。

**(C) 结构判断**

6. B 1(5) 选 C：双向每结点多一个指针，插入删除要维护两条链，实现比单链表麻烦；A、B、D 都是定义性质。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `current = current.prev`（改链后） | 交换后 prev 就是旧 next，沿它走等于沿原表前进 | 写 `current = current.next` 会原地打转，因为 next 已改成旧 prev |
| `head_ref = temp.prev` | 最后一轮的 temp 是原表尾的前驱，它的 prev 已指向原表尾 | 不能写 `head_ref = temp`：那是 node5，不是新头 node6 |
| 拼接是 $O(1)$ | 有 head 和 tail，改常数条链 | 不能答 $O(n)$：没有遍历，也没搬结点 |
| 22SP 2 复用结点 | 题目明确 "does not create new nodes" | `new Node` 多 $O(n)$ 空间且改原表，违反要求 |

### 易错点

1. 反转时按 `current.next` 前进——改完链后 next 指向旧 prev，两结点间来回跳，死循环。
2. 画图只画一根线——题目要 "all node connections"，next、prev 两列都要列，首尾 null 也要标。
3. 拼接只改 `tail1.next`，忘改 `head2.prev`——正向能走通，反向一读就断。
4. F 1(9) 把「循环」漏掉——只接两条是线性表，题目要 ring，必须四条。

### 变体

- 反转双向链表并返回新头：把代码包成函数，最后 `return temp == null ? head_ref : temp.prev`。
- 双向循环链表反转：无 null 结尾，循环条件改 `current != head`，头结点要额外处理。
- 删除已知结点 p（有引用）：`p.prev.next = p.next; p.next.prev = p.prev`，$O(1)$，对比单链表 $O(n)$。

## 题型 03.7 循环链表：终止条件与去重输出

### 识别特征

- 题干出现 "circular linked list"、"the last node links to the first"，表里没有 null。
- 两种问法：问遍历终止条件（选择题）；给 `add/test/display` 程序问输出（10 分）。
- 采分点：`curr.next == first` 与 `curr == first` 的区别；do-while 在空表上的行为；删除后 index 的更新位置。

### 原题

> **来源**：C 1(10)（2 分）· PDF p17

In a circular linked list, the last node links to the first. Initially curr = first. Which condition checks that traversal has reached the end of the list?

A. curr == first
B. curr.next == null
C. curr.next.next == first
D. curr.next == first

> **同组**：B 8（10 分，p15）——同一个数据结构，考遍历与去重：

Write the output of the following Java program. The inner node class stores integer data and a next pointer; its constructor initializes data.

```java
public class Question8 {
    public class Node {
        int data; Node next;
        public Node(int data) { this.data = data; }
    }
    public Node head = null, tail = null;
    public void add(int data) {
        Node newNode = new Node(data);
        if (head == null) { head = newNode; tail = newNode; newNode.next = head; }
        else { tail.next = newNode; tail = newNode; tail.next = head; }
    }
    public void test() {
        Node current = head, index = null, temp = null;
        if (head == null) { System.out.println("List is empty"); }
        else {
            do {
                temp = current; index = current.next;
                while (index != head) {
                    if (current.data == index.data) temp.next = index.next;
                    else temp = index;
                    index = index.next;
                }
                current = current.next;
            } while (current.next != head);
        }
    }
    public void display() {
        Node current = head;
        if (head == null) { System.out.println("List is empty"); }
        else {
            do { System.out.print(" " + current.data); current = current.next; } while (current != head);
            System.out.println();
        }
    }
    public static void main(String[] args) {
        Question8 cl = new Question8();
        cl.add(1); cl.add(2); cl.add(3);
        cl.add(2); cl.add(2); cl.add(4);
        System.out.print("Output 1: "); cl.display();
        cl.test();
        System.out.print("Output 2: "); cl.display();
    }
}
```

### 官方答案

**C 1(10)**：**D**, under the last-node interpretation. A nonempty list is at its last node when curr.next = first. In a do-while traversal that advances after processing, curr = first (A) detects completion of a full cycle. The wording does not specify the loop placement, so A is defensible under that alternative interpretation.

**B 8**：Output 1: 1 2 3 2 2 4；Output 2: 1 2 3 4.

There are two spaces after each colon: one from the label and one from display. The first display follows insertion order around the circular list. During test, the first node containing 2 is retained and both later nodes containing 2 are bypassed. The surviving list is $1\to 2\to 3\to 4\to 1$. This input does not expose the method's stale-tail issue when a duplicated tail is removed.

### 解题步骤

**(A) C 1(10)**

1. 循环表没有 null，凡 `.next == null` 的选项直接排除（B）。`curr` 指尾结点时 `curr.next` 是 first，而 `curr.next.next` 是第二个结点，所以 C 排除、D 成立。
2. A 在 do-while 里成立：走完一圈回到 first 时退出。官方取 D，因为题干说「Initially curr = first」后问「reached the end」，默认停在尾结点那一刻。答题写 D 并补一句 A 的适用条件最稳。

**(B) B 8 建表与去重**

3. `add` 是尾插：新结点接在 tail 后，tail 前移，再让 `tail.next` 指回 head。六次 add 后的环：

| 第几次 add | 插入值 | 环（从 head 起） | tail |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 2 | $1\to 2$ | 2 |
| 3 | 3 | $1\to 2\to 3$ | 3 |
| 4 | 2 | $1\to 2\to 3\to 2$ | 第 4 个结点 |
| 5 | 2 | $1\to 2\to 3\to 2\to 2$ | 第 5 个结点 |
| 6 | 4 | $1\to 2\to 3\to 2\to 2\to 4$ | 4 |

4. `display` 用 do-while 走一圈，每个数前打一个空格，最后换行，所以第一行是 `Output 1:  1 2 3 2 2 4`（冒号后两个空格）。
5. `test` 是双重循环：外层 `current` 依次指每个结点；内层 `index` 从 `current.next` 扫到回到 head；`temp` 始终是 index 的前驱。命中时 `temp.next = index.next` 跨过 index 但 `temp` 不动，未命中才 `temp = index`。
6. 逐轮填表：

| 外层 current | 内层扫描 | 命中 | 改链 | 环（从 head） |
|---|---|---|---|---|
| 1 | 2, 3, 2, 2, 4 均不等 | 无 | 无 | $1\to 2\to 3\to 2\to 2\to 4$ |
| 2（第一个 2） | 3 不等；第 4 个结点 2 相等 | 第 1 次 | 3.next = 第 5 个结点 | $1\to 2\to 3\to 2\to 4$ |
| 2（续） | 第 5 个结点 2 相等 | 第 2 次 | 3.next = 4 | $1\to 2\to 3\to 4$ |
| 3 | 4 不等 | 无 | 无 | $1\to 2\to 3\to 4$ |
| 4 | 下一个是 head，退出 | — | — | $1\to 2\to 3\to 4$ |

7. 外层走到 4 时 `current.next == head` 成立，do-while 结束，第二行是 `Output 2:  1 2 3 4`。两次删除都从同一个 temp（结点 3）出发，第二次删的是刚接上的新后继——这正是「删除后 temp 不前进」的用法（对比 03.5）。

> **验证**：两行输出按上表逐结点复核，等价于对 6 个结点手工跑一遍 add/test/display；无需求值脚本。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| D：`curr.next == first` | 尾结点的定义就是「下一个是 first」 | `curr.next == null` 在循环表里永不成立，会死循环 |
| A 也说得通 | do-while 先处理后判断，走完一圈 curr 回到 first | 题干没规定循环体位置；只写 D 不说明也能得分，说明更稳 |
| Output 1 有 6 个数 | display 只遍历，不去重 | 不能把 display 当成 test 之后的结果，顺序看调用先后 |
| Output 2 只剩一个 2 | test 保留第一个 2，跨过后面两个 | 不能以为删完 index 就失效：`index = index.next` 写在 if 外面 |

### 易错点

1. 把 `curr.next == null` 当终止条件——循环链表没有 null，程序死循环。
2. do-while 与 while 混用——空表时 do-while 会先执行一次，访问 null 崩掉。
3. B 8 的 test 里把 `index = index.next` 写进 if 里面——删除后 index 不前进，或漏删后面的重复。
4. 输出漏掉前导空格——`display` 用 `" " + data`，每个数前有一个空格；冒号后共两个空格。
5. 删除尾结点后 `tail` 仍指旧尾——本题输入没删到 tail，换一组输入就错（官方特别点出 stale tail）。

### 变体

- 带头结点的循环链表：终止条件 `curr.next == head`（head 是哑结点），空表条件是 `head.next == head`。
- 约瑟夫环：每数 m 个删一个，链表模拟 $O(nm)$，或递推公式 $O(n)$（见附录）。
- 只给尾指针的循环单链表：头就是 `tail.next`，头插尾插都 $O(1)$——与 03.8 的 G 1(2) 对照，那里是线性表。

## 题型 03.8 链表操作的复杂度

### 识别特征

- 给一段类定义（`first`/`last`/`N`，或只有 `tail`），问五个操作的 worst-case，选项固定 $O(1)$、$O(\log N)$、$O(N)$、$O(N\log N)$、$O(N^2)$。
- 或单问一个：「数元素要多久」「哪个操作最快」「只有尾指针哪个做不到」。
- 采分点不是背表，而是看类里存了哪些引用：有 `last` 才能 $O(1)$ 删尾，没有 `prev` 就删不了前驱。

### 原题

> **来源**：H 5（15 分）· PDF p9；同题 22SU 6（15 分，p4–5）

Suppose java.util.LinkedList uses a doubly linked list with references to the first and last node, together with its size, as below.

```java
public class LinkedList<Item> {
    private Node first;
    private Node last;
    private int N;
    private class Node {
        private Item item;
        private Node next, prev;
    }
    // ...
}
```

Give the best estimates of the worst-case running times (3 marks each), choosing from $O(1)$, $O(\log N)$, $O(N)$, $O(N\log N)$, and $O(N^2)$.

(1) addFirst(item): insert at the beginning.
(2) get(i): return the item at position i.
(3) set(i,item): replace the item at position i.
(4) removeLast(): remove and return the last item.
(5) contains(item): test whether the item occurs.

> **同题**：22SU 6（15 分，p4–5）——题干等价（"maintaining a reference to the first and last node in the list, along with its size"），五问同序，答案相同。

> **同组**：H 1(5)（2 分，p7）Which operation typically runs the fastest? A. Searching for an element in a singly linked list. B. Computing the hash value for a given input. C. Searching for a value in a BST. D. Emptying all elements from a stack.

> D 1(2)（3 分，p20）How long does it take to count the elements in a singly linked list of n elements? A. $O(1)$ B. $O(n)$ C. $O(\log n)$ D. $O(n^2)$

> G 1(2)（3 分，p30）For a singly linked list, only a reference to the tail is available. Which operation is NOT possible in $O(1)$? A. Insert a new node at the tail. B. Delete the node before the tail. C. Update the tail data. D. Check whether the tail is null.

### 官方答案

| Operation | Worst-case time | Reason |
|---|---|---|
| addFirst(item) | $O(1)$ | Update first and a few links. |
| get(i) | $O(N)$ | Traverse to an arbitrary position. |
| set(i,item) | $O(N)$ | Locate the node, then assign. |
| removeLast() | $O(1)$ | Use last and its previous link. |
| contains(item) | $O(N)$ | May inspect every item. |

With both endpoints, indexed access can start from the nearer end, taking $\Theta(\min(i,N-1-i)+1)$ time; the worst case is still linear.

**H 1(5)**：**B**. Hashing a machine-word key typically takes $O(1)$ time. Linked-list search and removing every stack item take $O(N)$, and balanced-BST search takes $O(\log N)$.

**D 1(2)**：**B**. Without a stored size field, every node must be visited once.

**G 1(2)**：**B**. A singly linked tail has no backward link. From only the tail of a null-terminated list, its predecessor is not reachable at all; if the head were also available, finding the predecessor would require a scan. The other listed operations need only the tail reference.

### 解题步骤

1. 先圈出类里存了哪些引用：`first`、`last`、`N` 三个都有，结点里还有 `prev`。
2. 对每个操作问三句：要不要按下标走？有没有直接可用的指针？改几条链？

| 操作 | 要不要遍历 | 用到的指针 | 改几条链 | 答案 |
|---|---|---|---|---|
| addFirst | 否 | first | 2–3 | $O(1)$ |
| get(i) | 是，从头或尾走近的一端 | first、last | 0 | $O(N)$ |
| set(i,item) | 是，先定位再赋值 | first、last | 0（只改 item） | $O(N)$ |
| removeLast | 否 | last、last.prev | 2 | $O(1)$ |
| contains | 是，最坏走完 | first | 0 | $O(N)$ |

3. get 不是 $O(1)$：链表没有地址算术，第 i 个只能一个个走；从近端出发只省常数，i 接近 $N/2$ 时仍是 $\Theta(N)$。
4. removeLast 是 $O(1)$：`last.prev` 直接拿到前驱，改 `last.prev.next = null`、`last = last.prev`、`N--`。
5. 三个单问：D 1(2) 类里没有 size 字段，数元素只能走一遍，$O(n)$；G 1(2) 只有 tail，尾插 $O(1)$、改 data $O(1)$、判空 $O(1)$，删前驱既无 prev 又回不到 head，所以 B 不行；H 1(5) 哈希 $O(1)$ 快于 BST 的 $O(\log N)$，更快于链表与清栈的 $O(N)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| removeLast 给 $O(1)$ | 双向表加 last 指针，前驱可直接取 | 单链表删尾要先 $O(N)$ 找前驱，这是本题与变体的分界 |
| get/set 给 $O(N)$ | 按下标访问必须走链 | 不能因为「双向」就答 $O(1)$：双向只省常数，不省数量级 |
| contains 给 $O(N)$ | 最坏要比较每个 item | 不能答 $O(\log N)$：链表无序，没法二分 |
| G 1(2) 选 B | 没有 prev 就没有前驱 | 不能选 A：只有 tail 也能尾插 |

### 易错点

1. 看到「双向链表」就把 get 答成 $O(1)$——双向只让你从近端出发，仍是 $O(N)$。
2. removeLast 答 $O(N)$——忘了 `last.prev`；题目改成单链表才是 $O(N)$。
3. 把 set 当成「只改值不遍历」——先定位再赋值，定位是 $O(N)$。
4. 在选项里挑 $O(N\log N)$ 或 $O(N^2)$——链表操作没有排序、没有嵌套循环，这两档不会出现。
5. D 1(2) 选 $O(1)$——假定有 size 字段，题干只说 "n elements"，没给 N。

### 变体

- 单链表只有 head：addFirst $O(1)$，addLast $O(N)$，removeLast $O(N)$，get/set/contains $O(N)$。
- 单链表只有 tail（线性、null 结尾）：尾插 $O(1)$，头插与删前驱都不可达；若是循环表，`tail.next` 就是 head，头尾操作都 $O(1)$。
- 加一个「值到结点」的哈希表（LRU 结构）：contains 期望 $O(1)$，删除已知结点 $O(1)$。
- 问「数元素」但类里有 N 字段：$O(1)$，直接返回 N——这是 D 1(2) 最常设的陷阱。

## 题型 03.9 链表与数组的取舍

### 识别特征

- 关键词 "advantages of a linked list over an array"、"compare ... memory allocation and random-access efficiency"。
- 5–6 分简答，或 2 分「哪个不是链表的优点」。
- 采分点四条：连续与离散、$O(1)$ 下标与 $O(N)$、插入删除是否搬元素、指针的额外空间。

### 原题

> **来源**：B 2(b)（5 分）· PDF p12；同题 C 2(b)（5 分，p17）

Describe advantages of a linked list over an array.

> **同题**：C 2(b)（5 分，p17）——题干逐字相同，答案同。

> **同型**：G 2(3)（6 分，p31）Compare linked lists and arrays in memory allocation and random-access efficiency.

### 官方答案

A linked list can grow or shrink by allocating individual nodes; it does not need contiguous storage. Insertion or deletion at a known suitable node/predecessor takes $O(1)$ pointer updates, without shifting the remaining elements. This advantage excludes the time needed to locate that position. Lists incur pointer overhead and have slower indexed access than arrays.

**G 2(3)**：An ordinary array uses contiguous storage and gives $O(1)$ indexed access. Growing a fixed allocation typically requires a larger allocation and copying (dynamic arrays hide this through resizing). Linked-list nodes are allocated separately and may be scattered in memory; they can be added/removed without moving all elements, but require pointer overhead. Indexed list access requires a traversal and is $O(n)$ in the worst case. A known-node insertion/deletion can be constant time when the required predecessor/reference is available.

### 解题步骤

1. 先答存储：数组是一整块连续内存；链表结点各自分配，靠指针串起来。
2. 再答扩容：数组满要重新申请并拷贝 $O(n)$ 个元素；链表加一个结点 $O(1)$（忽略分配器开销）。
3. 再答插入删除：已知位置时链表改常数条指针 $O(1)$，数组要搬 $O(n)$ 个元素。
4. 再答访问：数组下标 $O(1)$；链表要遍历，$O(n)$。
5. 最后补代价：每结点多 1–2 个指针，缓存局部性差，不能二分。5 分题写「三条优点加一句代价」正好。
6. 用两列表收束：

| 维度 | 数组 | 链表 |
|---|---|---|
| 内存布局 | 连续 | 离散，结点各自分配 |
| 扩容 | 重新分配 + 拷贝 $O(n)$ | 单结点分配 $O(1)$ |
| 按下标访问 | $O(1)$ | $O(n)$ |
| 已知位置插入/删除 | $O(n)$ 搬元素 | $O(1)$ 改指针 |
| 额外空间 | 无（可能有预留空位） | 每结点 1–2 个指针 |
| 缓存局部性 | 好 | 差 |
| 二分查找 | 可以 | 不可以（除非跳表） |

7. G 2(3) 按两个维度问，答案要分别落在 memory allocation 和 random-access efficiency 上，不要写成大杂烩。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "grow or shrink by allocating individual nodes" | 链表按需增长，无预留 | 不能说「链表一定省内存」：指针反而更费 |
| "insertion/deletion ... $O(1)$" | 前提是已知位置或已知前驱 | 不写前提会被扣分：找位置本身是 $O(n)$ |
| "does not need contiguous storage" | 离散分配，不要求连续空间 | 数组扩容失败常因找不到连续大块，这正是链表的长处 |
| "slower indexed access" | 没有地址算术，只能走链 | 不能答「链表也能 $O(1)$ 随机访问」 |

### 易错点

1. 只写「链表插入快」不写前提——5 分题丢一半；插入前找位置是 $O(n)$。
2. 说「链表省内存」——每结点多 1–2 个指针，通常更费；这是最常设的错误选项。
3. 只列优点不提代价——用一句点出 trade-off，否则像背书。
4. 把「动态数组」当成链表——Java 的 ArrayList 扩容是 $O(n)$ 拷贝，不是 $O(1)$。
5. 不分维度——G 2(3) 明确问了 allocation 与 random access 两块，混着写只拿一半。

### 变体

- 问「数组相对链表的优点」：反过来答——$O(1)$ 随机访问、无指针开销、缓存友好、可二分。
- 问「什么时候该用链表」：频繁在已知位置插入删除、大小不可预知、不需要随机访问。
- 问「Java 的 ArrayList 与 LinkedList」：前者动态数组（扩容拷贝），后者双向链表（get $O(n)$，头尾 $O(1)$）。
- 问「LRU 缓存」：哈希表加双向链表，get/put 都 $O(1)$，是本题的高分延伸。

## 附：双指针与环的五个模板（11 套卷未出，防备考）

> 本章真题只考反转、合并、删除、拼接、复杂度五类，但课程大纲里的快慢指针、倒数第 k、判环、交点、约瑟夫环随时可能以 10 分代码题出现。下面五个模板没有原题，直接背结构。

### 1. 找中点（快慢指针）

```java
Node slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}
// 奇数个：slow 指向正中；偶数个：slow 指向后中点（想取前中点，fast 初值设 head.next）
```

时间 $O(n)$、空间 $O(1)$。用途：链表归并排序的切分点、判断回文（后半段反转后与前半段比较）。

### 2. 倒数第 k 个

```java
Node fast = head;
for (int i = 0; i < k; i++) {
    if (fast == null) return null;   // k 大于表长
    fast = fast.next;
}
Node slow = head;
while (fast != null) { slow = slow.next; fast = fast.next; }
return slow;                        // 删它需要前驱，让 slow 少走一步
```

两个指针固定相差 k 步，fast 到尾时 slow 正好是倒数第 k 个。

### 3. 判环与环入口（Floyd）

```java
Node slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next; fast = fast.next.next;
    if (slow == fast) break;
}
if (fast == null || fast.next == null) return null;   // 无环
slow = head;
while (slow != fast) { slow = slow.next; fast = fast.next; }
return slow;                                          // 环入口
```

设头到入口为 $a$、入口到相遇点为 $b$、环长为 $L$。慢走 $a+b$，快走 $a+b+kL$，且快是慢的两倍，得 $a=(k-1)L+(L-b)$，所以从头和从相遇点同速走，一定在入口相遇。

### 4. 两个链表的交点（Y 形）

```java
Node p = headA, q = headB;
while (p != q) {
    p = (p == null) ? headB : p.next;
    q = (q == null) ? headA : q.next;
}
return p;   // 交点，或 null
```

两人走完自己的表再走对方的表，总路程都是 $a+b+c$，必然同时到达交点；无交点时同时变成 null。

### 5. 约瑟夫环

n 个人围成一圈，每数到第 m 个删掉，求最后剩下的人的编号：

```text
last = 0
for (i = 2; i <= n; i++)
    last = (last + m) % i
return last + 1        // 编号从 1 开始
```

递推 $O(n)$、$O(1)$。若要输出删除顺序，用循环链表模拟：`prev.next = current.next`，每轮走 $m-1$ 步，$O(nm)$。

> **易错**：快指针写 `fast.next.next` 之前必须判 `fast.next != null`；无环时 `slow == fast` 只可能发生在起点（都等于 head），所以循环里要先各走一步再比较。
