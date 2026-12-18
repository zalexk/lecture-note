---
title: 04 栈与队列（Stack and Queue）
---

# 04 栈与队列

> **真题分布**：A3(15) B1(6,7,8,9,10)（各 3）B2(c,d,f)（各 5）B5(5) C1(3,6,7,9)（各 2）C2(c,d)（各 5）C5(5) C7(10) C8(20) D1(3,4)（各 3）D4(15) E1(2,3)（各 3）E4(15) F1(3,4,10)（各 2）F2Q2(15) F2Q4(15) G1(6,7)（各 3）G3(10) H2(1,2,3)（各 2）22SU1(3)(2) 22SU2(1,2)（各 2）—— 共 30 题 209 分
> **考频**：★★★★★（11 套卷里 9 套出现；选择题保底 1–3 题，另必有一道 15–20 分的实现题，是全书唯一「概念 + 代码 + 复杂度」一次考完的结构）

> **一句话**：栈的题只有三种面目——判 LIFO、判合法出栈序列、在同一个数组里塞两个栈；队列的题只有两种——判 FIFO 与 front/rear 指针、反过来用队列实现栈。

## 这个课题在考什么

04 章从不默写「栈的定义」。卷面给的是 5 个入栈的数加 4 个输出序列，问哪个不可能；或者给 `front = 7, rear = 3` 问下一个元素插到哪。判的是你能不能把「一端进出 / 两端分工」翻译成下标运算。

选择与判断部分稳定占 6–12 分，考的全是边界：空栈 `top = -1`、满栈 `top1 + 1 == top2`、循环队列的 `(rear + 1) % n`、链表栈的顶在表头还是表尾。这些点错一个就是 2–3 分，而且每年换一个问法重考。

大题只有四类，轮着出。双栈共享数组出现 3 次（A3、D4、F2Q4，各 15 分）；用两个队列实现栈出现 1 次但是 20 分（C8）；反转队列出现 2 次（C7 10 分、F2Q2 15 分，后者要求栈 / 队列 / 递归三种写法）；后缀表达式 15 分（E4）。2024 年之后，实现题从「写一个结构」变成「同一个操作换三种工具，比较复杂度」。

为什么偏爱这一章：15 行代码就能同时考抽象数据类型、数组与链表两种实现、单次与摊销复杂度、以及空 / 满边界。它还是后面树遍历（第 08 章）、DFS/BFS（第 12 章）的地基——DFS 用栈、BFS 用队列，H2(3) 与 22SU2(3) 就是在这里埋的伏笔。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| 「which pop order is impossible」 | 用栈模拟 push/pop，或查 312 模式 | 2–3 |
| 「front / rear」「circular queue」 | 取模、空/满判定、元素个数 | 2–3 |
| 判断题「each individual push $O(1)$」 | 区分最坏与摊销 | 2 |
| 「design two stacks in one array」 | 相向增长 + 满条件 + 五个方法 | 15 |
| 「evaluate 545*+5/」 | 遇数入栈，遇符弹两个 | 15 |
| 「reverse Q 三种方式」 | 栈 / 队列 / 递归，三套复杂度 | 15 |
| 「two queues implement a stack」 | 搬 $k-1$ 个再交换引用 | 20 |
| 「print each word reversed」 | 按词入栈、遇空格弹出 | 10 |
**与其它章节的接口**：栈与队列的链表实现直接复用 [第 03 章](final-03-linked-lists.md) 的头插与删头；共享数组的下标运算依赖 [第 02 章](final-02-arrays-and-memory-layout.md) 的 0-based 地址；摊销分析的语言来自 [第 01 章](final-01-complexity-and-recursion.md)。往后，[第 08 章](final-08-tree-and-binary-tree.md) 的三种遍历、[第 12 章](final-12-graph-basics-and-traversal.md) 的 DFS/BFS 都要回来用这一章的栈与队列。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | LIFO / FIFO | 栈后进先出，只在 top 一端 push/pop；队列先进先出，rear 进、front 出 | 一切概念选择题的第一判断 |
| 2 | 栈的两种实现 | 数组：`top` 下标，push 前判满；链表：top 在表头，push/pop 改常数个指针 | B1(10)、F1(4)、H2(1) |
| 3 | 循环队列 | rear 指最后一个元素时，下一空位 $(rear+1) \bmod n$；元素个数 $(rear-front+1+n) \bmod n$ | B1(8)、G1(7) |
| 4 | 线性队列的假溢出 | rear 到数组末端、front 前仍有空位；搬移元素要 $O(n)$ | B2(c)、C2(c) |
| 5 | 双栈共享数组 | 栈 1 从左往右、栈 2 从右往左；满条件 `top1 + 1 == top2` | A3、D4、F2Q4 |
| 6 | 合法出栈序列 | 任一前缀「已入栈未弹出」的个数非负；等价于不含 312 模式；总数 Catalan $C_n$ | D1(3)、E1(2)、F1(3) |
| 7 | 括号匹配 | 左括号入栈，右括号弹栈；空栈弹 = 错，结束时栈非空 = 错 | 22SU1(3) |
| 8 | 后缀表达式 | 遇数入栈；遇运算符先弹 right 再弹 left，算 `left op right` | E4 |
| 9 | 两个队列实现栈 | push $O(1)$ / pop $O(n)$，或反过来 | C8 |
| 10 | 反转队列 | 栈 $\Theta(n)$；另一个队列 $\Theta(n^2)$；递归 $\Theta(n)$ 时间、$O(n)$ 栈空间 | C7、F2Q2 |
最容易被当成同一件事的，是「逻辑结构」与「实现方式」。队列用两个端点、栈用一个端点，这是逻辑；用数组还是链表，这是实现。所以「队列必须用链表」永远错（B1(7) 的 A、B 两个干扰项），「数组栈需要两个整数存 top 和 bottom」也永远错（F1(4) 的 B）。

第二个坑是循环队列的空与满都可能出现 `front == rear`。只有约定「牺牲一个单元」时，`front == (rear+1) % n` 才是满；B1(8) 用的是 `front = rear = -1` 的哨兵约定，此时 `-1` 就是「空队」的专用编码。看到 front/rear 题，先确认三件事：数组 0-based 还是 1-based、rear 指最后一个元素还是下一个空位、有没有 size 字段。

第三个坑是满条件差一格。`top1` 指向栈 1 的栈顶元素、`top2` 指向栈 2 的栈顶元素，两者相邻（`top1 + 1 == top2`）时数组才真正没有空位；写成 `top1 == top2` 会漏掉最后一格。第四个坑是「不用其它数据结构」被读成「不用额外空间」：F2Q2(c) 的递归没有声明任何容器，但调用栈深 $n$，空间仍是 $O(n)$。

> **本章口诀**：栈在一端进出，队列两端分工；双栈相向，满在相邻；后缀遇符弹两个，先右后左别弄反。

## 一条通式与一张归纳表

**通式（做题流程）**：1. 先认结构：只有一个口进出 → 栈；rear 进、front 出 → 队列。2. 画容器：数组实现画下标与 `top / front / rear`，链表实现画 head 与箭头。3. 逐步模拟：每步写「操作 → 容器内容」，判错要精确到第几步、第几个字符。4. 判边界：空（`top = -1`、空栈弹）、满（`top1+1 == top2`、`(rear+1)%n == front`）。5. 报复杂度：单次最坏 + 总时间 + 额外空间，摊销要写明「摊销」。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| Which statement about a stack is WRONG / FALSE | 04.1 | 栈一个口、队列两个口，与数组/链表无关 | §04.1 |
| State the major difference between a stack and a queue | 04.1 | LIFO + 一端 vs FIFO + 两端 | §04.1 |
| front = 7, rear = 3, at which index is the next element inserted | 04.2 | 先定 rear 含义，再 `(rear+1) % n` | §04.2 |
| drawbacks of an array-based linear queue | 04.2 | 固定容量 + 假溢出 + 搬移 $O(n)$ | §04.2 |
| each individual push/pop in $O(1)$ | 04.3 | individual 问最坏，扩容只有摊销 | §04.3 |
| which pop order is impossible | 04.4 | 贪心模拟，或查 312 模式 | §04.4 |
| design two stacks in one array A[1..n] | 04.5 | 相向增长，满在 `top1+1 == top2` | §04.5 |
| INCORRECT pseudocode for balanced parentheses | 04.6 | 结束时栈必须为空 | §04.6 |
| evaluate postfix 545*+5/ | 04.7 | 遇数入栈，遇符弹 right 再弹 left | §04.7 |
| reverse queue using a stack / another queue / recursion | 04.8 | 三种工具，三套复杂度 | §04.8 |
| two queues implement a stack | 04.9 | 始终保持一个队列空 | §04.9 |
| print each word reversed | 04.10 | 按字符入栈，遇空格弹空 | §04.10 |

## 题型 04.1 栈与队列的概念辨析

### 识别特征

- 出现 `Which statement about a stack is WRONG / FALSE`、`difference between a queue and a stack`、`follows which principle`、`LIFO / FIFO`。
- 只问性质，无数据无代码；干扰项多在「必须用链表 / 必须用数组」上做文章。

### 原题

> **来源**：B1(7)（3 分，p12）；C1(6)（2 分，p17）——题干与选项逐字相同。

(7) Which difference between a queue and a stack is correct? A. Queues require linked lists; stacks do not. B. Stacks require linked lists; queues do not. C. Queues use two ends; stacks use only one. D. Stacks use two ends; queues use only one.

> **来源**：C1(3)（2 分，p16）

(3) Which statement about a stack is WRONG? A. Push and pop are stack operations. B. A stack contains zero or more items of the same type. C. A list-based stack has no fixed limit on its item count. D. A stack is FIFO.

> **来源**：D1(4)（3 分，p20）；E1(3)（3 分，p23）——同一知识点，只换「队列 / 栈」。

(4) A linear queue follows which principle? A. LIFO B. FIFO C. Linear tree D. Ordered array
(3) A stack follows which principle? A. LIFO B. FIFO C. Linear tree D. Ordered array

> **来源**：G1(6)（3 分，p30）；F1(10)（2 分，p27）

(6) Which properties do a stack and a queue respectively follow? A. LIFO and FIFO B. FIFO and LIFO C. LIFO and LIFO D. FIFO and FIFO
(10) A computer handles tasks in arrival order: earlier tasks are usually processed earlier. Which data structure models this? A. Queue B. Stack C. Binary tree D. Binary search tree

> **来源**：B2(d)（5 分，p12）；C2(d)（5 分，p17）——后者改写为 `the primary conceptual difference`，答案相同。

(d) State the major difference between a stack and a queue.

> **来源**：B2(f)（5 分，p12）

(f) Explain LIFO and FIFO.

### 官方答案

(7) **C.** A queue enqueues at the rear and dequeues at the front; a stack pushes and pops at the top. (3) **D.** Stacks are LIFO; a list-based stack is limited by memory, not by a fixed capacity.

(4) **B.** (3) **A.** A stack is last in, first out. (6) **A.** Stack: LIFO; queue: FIFO. (10) **A.** FIFO service is modeled by a queue.

(d) Stack: LIFO, insertion and removal at one end. Queue: FIFO, insertion at the rear and removal from the front.

(f) LIFO means “last in, first out”: the newest item leaves first. FIFO means “first in, first out”: the oldest item leaves first.

### 解题步骤

1. 数端点：栈只有 top 一个口；队列 rear 进、front 出。
2. 划掉「用实现代替逻辑」的选项：`require linked lists` 一律错。
3. 缩写对号：栈 → LIFO，队列 → FIFO，任一选项把两者对调就是答案。
4. 简答写三件套：规则 + 端点 + 一个例子。

| B1(7) 选项 | 判断 | 理由 |
|---|---|---|
| A / B：队列或栈必须用链表 | 错 | 数组同样能实现栈与队列 |
| C：队列用两端，栈只用一端 | 对 | rear 进、front 出；栈只在 top 进出 |
| D：栈用两端，队列只用一端 | 错 | 与事实相反 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| Queues use two ends; stacks use only one | 队列 rear 入、front 出；栈只在 top 进出 | 不能用「链表 / 数组」区分，两者都能实现两种结构 |
| A stack is FIFO → WRONG | 栈是 LIFO | 不能因「都是线性结构」就套同一进出规则 |
| Stack: LIFO; queue: FIFO | 缩写一一对应 | 顺序不能反 |
> **验证**：概念题，按教材定义逐条对照，无需求值。

### 易错点

1. 把「队列用两个端点」记成「队列必须用链表」→ 看到 `require linked lists` 就选。防法：逻辑规则与物理实现分两栏记。
2. 简答只写「栈后进先出」一句 → 5 分只得 2 分。防法：三件套缺一不可。
3. LIFO / FIFO 对调。防法：暗念「栈 = 叠盘子，队列 = 排队」。
4. D1(4) 选 `linear tree` 或 `ordered array`——那是形状，不是进出规则。

### 变体

- 换成「哪个操作体现栈」→ 括号匹配、后缀表达式、函数调用；「体现队列」→ 打印任务、BFS。
- 换成「浏览器后退用哪种结构」→ 栈。
- 加问「栈和队列的共同点」→ 都只在端点操作，都能用数组或链表实现。

## 题型 04.2 队列的行为与表示

### 识别特征

- 出现 `front` / `rear` / `circular queue` / `at which index is the next element inserted`。
- 出现 `drawbacks of an array-based linear queue`、`false overflow`，或两个队列交替出队的代码问输出。

### 原题

> **来源**：B1(8)（3 分，p12）；G1(7)（3 分，p31）

(8) In a zero-based circular queue, front points to the first element and rear to the last. Which condition can specify that the queue is empty? A. $front = rear = -1$ B. $front = rear = 0$ C. $front = rear + 1$ D. None of the above.

(7) A circular queue uses a zero-based array of size 10. Its front is 7 and rear is 3. At which index is the next element inserted? A. 2 B. 4 C. 6 D. 8

> **来源**：B2(c)（5 分，p12）；C2(c)（5 分，p17）——题干只把 `List` 改成 `State`。

(c) List drawbacks of an array-based linear queue.

> **来源**：B5（5 分，p13）；C5（5 分，p18）——题干与方法逐字相同。

What is printed by the following method?

```text
F():
    q1 = empty queue; q2 = empty queue
    for i = 1; i < 10; i = i + 2:
        q1.enqueue(i); q2.enqueue(i + 1)
    while not q1.isEmpty():
        print(q1.dequeue(), " "); print(q2.dequeue(), " ")
```

### 官方答案

(8) **A.** The reserved sentinel state $front = rear = -1$ can represent emptiness; equal nonnegative indices can represent a one-element queue when both pointers identify elements.

(7) **B.** Under the convention that rear points to the last occupied slot, insert at `(rear + 1) mod 10 = 4`.

(c) A fixed array has a capacity limit. In a noncircular linear queue, the rear can reach the array end while freed positions remain at the front, causing wasted space or “false overflow.” Reclaiming that space by shifting elements costs $O(n)$. A circular queue avoids that waste; a resizable array can grow, with occasional copying costs.

**Answer.** 1 2 3 4 5 6 7 8 9 10. Queue q1 stores 1, 3, 5, 7, 9 and q2 stores 2, 4, 6, 8, 10. Alternating FIFO removals interleave them into ascending order.

### 解题步骤

**B1(8)**：$-1$ 不是合法下标，所以 $front = rear = -1$ 只能是人设的空队哨兵；B、C 在「两指针都指元素」的约定下分别是「1 个元素」与「满」。选 A。

**G1(7)**：若 rear 指「下一个空位」，答案应是 3，选项里没有 → 本题 rear 指「最后一个元素」，下一空位 $= (3+1) \bmod 10 = 4$。验算元素个数 $(3-7+1+10) \bmod 10 = 7$。

**B2(c)**：按「容量 → 假溢出 → 代价 → 解法」四段写，关键词照抄 `false overflow`、`shifting costs O(n)`、`circular queue`。

**B5**：

| 轮次 | q1 出队 | q2 出队 | 输出 |
|---|---|---|---|
| 1 | 1 | 2 | 1 2 |
| 2 | 3 | 4 | 3 4 |
| 3 | 5 | 6 | 5 6 |
| 4 | 7 | 8 | 7 8 |
| 5 | 9 | 10 | 9 10 |
循环只判 `q1`，但两队列各 5 个元素，`q2.dequeue()` 不会下溢——这是采分点。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $front = rear = -1$ 表示空 | 空队要用不与「1 个元素」冲突的编码 | 不能用 `front == rear`，两指针都指元素时也相等 |
| `(rear + 1) mod 10 = 4` | 循环队列下标取模 | 不能写 `rear + 1` 就完事，9 之后必须回到 0 |
| 假溢出 | rear 到顶而 front 前仍有空位 | 不能用「数组没满就没溢出」判断 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 8、9 节——两队列输出 1…10；两种 rear 约定下只有 4 落在选项里；元素个数公式算出 7。

### 易错点

1. 循环队列一律 `front == rear` 判空 → 与「牺牲一个单元」的满条件打架。防法：先抄题目约定再套公式。
2. `(rear + 1) mod 10` 写成 `rear + 1` → 下标 9 之后应回 0。
3. 线性队列缺点只答「浪费空间」→ 丢关键词。防法：写全「固定容量 + 假溢出 + 搬移 $O(n)$」。
4. B5 以为 `q2` 会先空 → 两队列个数相同、每轮各取一个，恰好同步。

### 变体

- 给 `front`、`rear` 求元素个数 → rear 指最后元素时 `(rear - front + 1 + n) % n`。
- 改成 rear 指下一空位 → 空 `front == rear`，满 `(rear + 1) % n == front`。
- 问「最多存多少元素」→ 牺牲一个单元时 $n-1$，带 size 字段时 $n$。

## 题型 04.3 实现的代价：判断与选择

### 识别特征

- 出现 `overflow` / `underflow` / `capacity`，或 True/False 里的 `each individual push/pop`。
- 见到 `linear array` 与 $O(1)$ 同现，就是在考「最坏 $O(1)$ 还是摊销 $O(1)$」。

### 原题

> **来源**：B1(9)（3 分，p12）；B1(10)（3 分，p12）

(9) A stack has capacity 10 and an 11th item is pushed. What is this condition called? A. Underflow B. Garbage collection C. Overflow D. None of the above

(10) In a conventional singly linked implementation of a stack, which node is the top? A. First node B. Second node C. Last node D. None of the above

> **来源**：F1(4)（3 分，p24）

(4) Which statement about stacks and queues is FALSE? A. Recursion has a stronger connection with stacks than queues. B. An array-based stack needs two integers to store its top and bottom. C. A queue is FIFO. D. An array-based queue has a limited item capacity.

> **来源**：H2(1)(2)(3)（各 2 分，p7）；22SU2(1)(2)（各 2 分，p2）——同题，措辞略异。

(1) A linked-list stack can implement every individual push/pop in $O(1)$ time.
(2) A stack of unlimited size can be implemented with a linear array so that every individual push/pop takes $O(1)$ time.
(3) The core data structure used in depth-first search is a queue.

### 官方答案

(9) **C.** Reaching the capacity and pushing again is overflow. Popping an empty stack is underflow. (10) **A.** Push and pop at the list head keep both operations $O(1)$.

(4) **B.** Only `top` is needed; the bottom is fixed at index 0.

H2(1) **True.** Head insert/remove touches a constant number of pointers. H2(2) **False** under the ordinary contiguous-array implementation. A fixed array has finite capacity. A resizable array occasionally copies $\Theta(N)$ elements when growing, so pushes are amortized $O(1)$ rather than worst-case $O(1)$ individually. H2(3) **False.** DFS uses an explicit stack or the implicit recursion stack; BFS uses a queue.

**（22SU2(1)(2) 原卷无答案，以下为自推并已验证）** (1) **True.** Head insertion and head deletion touch a constant number of pointers. (2) **False.** A linear array has finite capacity, and growing it copies $Θ(n)$ elements once, so pushes are amortized $O(1)$ rather than worst-case $O(1)$.

### 解题步骤

1. 分实现：数组看下标，链表看指针。
2. 分口径：`each individual push/pop` 问最坏单次，`amortized` / `on average` 才是平均。
3. 判断题找反例：H2(2) 的反例就是「第 $n$ 次 push 时扩容」。

| 实现 | push | pop | 上限 | 前提 |
|---|---|---|---|---|
| 数组栈，不扩容 | $O(1)$ | $O(1)$ | $n$，第 $n+1$ 个 overflow | 预设容量 |
| 数组栈，倍增扩容 | 最坏 $Θ(n)$，摊销 $O(1)$ | $O(1)$ | 无固定上限 | 复制偶发 |
| 链表栈 | $O(1)$ | $O(1)$ | 受内存限制 | 头结点当栈顶 |
| 循环数组队列 | $O(1)$ | $O(1)$ | $n$ 或 $n-1$ | rear/front 取模 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 满容量再 push 叫 overflow | 入栈满 = overflow，出栈空 = underflow | 两词常被互换设置干扰 |
| 栈顶 = 第一个结点 | 单链表只能在头部 $O(1)$ 插删 | 尾结点当栈顶要遍历找前驱 |
| 「每次 $O(1)$」对扩容数组是 False | 摊销 $O(1)$ $\ne$ 最坏 $O(1)$ | 不能由「总共 $O(n)$」推出「每次 $O(1)$」 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 11 节——倍增数组统计复制次数：$n=1024$ 累计复制 1023 个，$n=4096$ 累计 4095 个，印证「摊销 $O(1)$ 但单次可达 $Θ(n)$」。

### 易错点

1. 看到 `unlimited size` 就选 True → 反例是扩容那一次。防法：`each individual` 与 `linear array` 同现即想扩容复制。
2. 把摊销 $O(1)$ 当最坏 $O(1)$。防法：两个词都写「摊销 $O(1)$，单次最坏 $Θ(n)$」。
3. overflow 与 underflow 记反。防法：**o**ver 是装不下，**u**nder 是已空。
4. B1(10) 选 `Last node`，理由是「后进先出该放最后」→ 混淆逻辑顺序与物理位置。

### 变体

- 问「数组队列为什么不能只用一个整数」→ 两端都在动，需 front 与 rear。
- 问「链表实现队列需要几个指针」→ 两个（head/tail），否则 enqueue 要遍历到尾。
- 把 H2(3) 换成「BFS 的核心结构」→ 队列。

## 题型 04.4 合法出栈序列

### 识别特征

- 出现 `pushed in that order`、`pops allowed between pushes`、`impossible / NOT possible`。
- 输入 $1,2,\dots,n$，选项全是排列；三个能模拟出来，一个在某个位置卡住。

### 原题

> **来源**：D1(3)（3 分，p20）；E1(2)（3 分，p23）——题干与四个选项逐字相同。

(3) The values 1,2,3,4,5 are pushed in that order, with pops allowed between pushes. Which pop order is impossible? A. 2 3 4 1 5 B. 5 4 1 3 2 C. 2 3 1 4 5 D. 1 5 4 3 2

> **来源**：F1(3)（2 分，p26）——同一题型，选项不同。

(3) With push order 1,2,3,4,5 and interleaved pops, which pop order is NOT possible? A. 1 2 3 4 5 B. 2 3 1 5 4 C. 1 5 4 3 2 D. 5 4 3 1 2

### 官方答案

D1(3) / E1(2): **B.** `5 4 1 3 2` is impossible — after popping 5 and 4 the top is 3, so 1 cannot be popped before 3. F1(3): **D.** `5 4 3 1 2` is impossible — after popping 5, 4 and 3 only 1 and 2 remain, so 2 must come next.

### 解题步骤

**模拟法**：按排列从左到右取值，取到 $x$ 就把 $1..x$ 逐个 push 再 pop 出 $x$；若栈顶不等于目标值，非法。

| 目标 5 4 1 3 2 | 操作 | 栈（底→顶） | 结果 |
|---|---|---|---|
| 要 5 | push 1..5，pop 5 | `[1,2,3,4]` | 得 5 |
| 要 4 | pop 4 | `[1,2,3]` | 得 4 |
| 要 1 | 栈顶 $3 \ne 1$ | `[1,2,3]` | 卡住，非法 |
**312 判据**（选择题用）：存在 $i<j<k$ 使 $p_i<p_k<p_j$ 则非法。`5 4 1 3 2` 取 $i=1,j=3,k=4$，$1<3<5$，命中。再扫一遍「已入栈未弹出」个数非负；纯递增、纯递减的选项务必先划掉。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `5 4 1 3 2` 不可能 | 弹出 5、4 后栈顶锁定为 3 | 四个选项都是排列，查「是否含 1..5」无用 |
| 312 模式判非法 | 两元素相对顺序被压栈顺序约束 | 不能凭「看起来乱」猜：`2 3 1 5 4` 乱却合法 |
| 合法序列共 Catalan $C_n$ 个 | 每个 push 对应唯一的 pop 出口 | 不能用「任意排列都行」的直觉 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 2 节——8 个选项逐一贪心模拟，非法项恰为 B 与 D；$n=5$ 穷举 120 个排列，合法 42 个，等于 Catalan $C_5$。

### 易错点

1. 只查「1 到 5 是否都出现一次」→ 四个选项都是排列。防法：必须模拟 push/pop 相对顺序。
2. 忘记「pops allowed between pushes」→ 误以为必须全部入栈后再弹。
3. 栈画成队列方向 → 栈顶永远在右。防法：统一写 `[底 … 顶]`。
4. 把 `1 5 4 3 2` 判非法 → 它可：push 1、pop 1，再 push 2..5、pop 5 4 3 2。

### 变体

- 问「$n$ 个元素共多少种合法出栈序列」→ Catalan $C_n=\frac{1}{n+1}\binom{2n}{n}$，$n=5$ 时 42。
- 输入换成 `push(A) push(B) push(C)` 问哪种 pop 串合法 → 映射成序号即同构。
- 改成「栈容量至少多大」→ 模拟时记录栈高最大值。

## 题型 04.5 双栈共享一个数组

### 识别特征

- 出现 `two stacks in one array`、`shared array`、`neither overflows unless their combined size is n`。
- 要求给 `push1 / pop1 / push2 / pop2`（或加 `isEmpty / isFull / size`）并说明满条件。

### 原题

> **来源**：A3（15 分，p5）；D4（15 分，p22）——D 卷末句改为 `give O(1) PUSH and POP pseudocode for both stacks`，其余逐字相同。

Design two stacks in one array A[1..n], n > 1, so neither overflows unless their combined size is n. Explain the design and give pseudocode for PUSH and POP for both stacks, each in $O(1)$ time.

> **来源**：F2Q4（15 分，p28）——同一题型的完整 ADT 版。

Implement two stacks in a shared array A of size n. For each stack implement isEmpty, isFull, size, push, and pop. The full test must be true exactly when the combined sizes equal n. Write Java or pseudocode.

### 官方答案

Stack 1 grows up from $A[0]$ and stack 2 grows down from $A[n-1]$.

```text
top1 = -1          // top index of stack 1
top2 = n           // top index of stack 2
isEmpty1(): return top1 == -1        isEmpty2(): return top2 == n
isFull():   return top1 + 1 == top2
size1():    return top1 + 1          size2():    return n - top2
push1(x): if isFull() return "overflow"; top1 = top1 + 1; A[top1] = x
pop1():   if isEmpty1() return "underflow"; x = A[top1]; top1 = top1 - 1; return x
push2(x): if isFull() return "overflow"; top2 = top2 - 1; A[top2] = x
pop2():   if isEmpty2() return "underflow"; x = A[top2]; top2 = top2 + 1; return x
```
The combined size $(top1+1)+(n-top2)$ equals $n$ exactly when $top1+1=top2$, so the test fires only when the array is full. Every operation touches a constant number of indices: $Θ(1)$ time and $O(1)$ extra metadata. The paper writes `A[1..n]`; in 1-based form use `top1 = 0` and `top2 = n+1`, with the same full test.

### 解题步骤

**① 定方向。** 两栈都从左端向右长必然互相踩踏；栈 1 从左向右、栈 2 从右向左，中间空位共享。$n=6$、两栈各 2 个元素时数组为 `[1][2][ ][ ][8][9]`，`top1=1`、`top2=4`，下标 2、3 仍空。

**② 写满条件。** 栈 1 用 $top1+1$ 格、栈 2 用 $n-top2$ 格，合计 $n$ 时无空位：$(top1+1)+(n-top2)=n \Rightarrow top1+1=top2$。

**③ 为什么不是 `top1 == top2`。** 两个 `top` 都指向**已占用**的格子；相等表示两栈争用同一格（重叠），而 `top1+1 == top2` 时中间恰无空位，是最紧边界。

**④ 推演（$n=5$）。**

| 操作 | top1 | top2 | 数组 |
|---|---|---|---|
| 初始 | $-1$ | 5 | `[ , , , , ]` |
| push1(1) / push2(9) | 0 | 4 | `[1, , , ,9]` |
| push1(2) / push2(8) | 1 | 3 | `[1,2, ,8,9]` |
| push1(3) | 2 | 3 | `[1,2,3,8,9]`，`top1+1==top2` 满 |

**⑤ 完整可编译的 Java 类。**

```java
public class TwoStacks {
    private final int[] a;
    private int top1, top2;

    public TwoStacks(int n) { a = new int[n]; top1 = -1; top2 = n; }

    public boolean isEmpty1() { return top1 == -1; }
    public boolean isEmpty2() { return top2 == a.length; }
    public boolean isFull()   { return top1 + 1 == top2; }
    public int size1()        { return top1 + 1; }
    public int size2()        { return a.length - top2; }

    public void push1(int x) {
        if (isFull()) throw new RuntimeException("overflow");
        a[++top1] = x;
    }
    public void push2(int x) {
        if (isFull()) throw new RuntimeException("overflow");
        a[--top2] = x;
    }
    public int pop1() {
        if (isEmpty1()) throw new RuntimeException("underflow");
        return a[top1--];
    }
    public int pop2() {
        if (isEmpty2()) throw new RuntimeException("underflow");
        return a[top2++];
    }
}
```
**⑥ 卷面顺序。** 设计图 → 满条件 → 五个方法 → 复杂度，最后一句「每个操作 $Θ(1)$，元数据 $O(1)$」。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `top1 + 1 == top2` 判满 | 两栈顶相邻 = 中间无空位 | 不能写 `top1 == top2`，那表示重叠而非满 |
| `push1` 先 `++top1` 再写 | `top1` 指向栈顶元素，不是空位 | 先写再自增会写错位置 |
| `size1 = top1+1`、`size2 = n-top2` | 栈 1 占前段、栈 2 占后段 | 共用同一个 size 无法验证合满 |
| 相向生长而不固定分区 | 中间空位共享，合满才溢出 | 固定分区会一栈满另一栈闲置 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 4 节——$n=5$ 依次 push1(1)、push2(9)、push1(2)、push2(8) 得 `[1,2,None,8,9]`，再 push1(3) 后 `top1+1==top2` 成立，第 6 次 push 抛 overflow；300 组随机操作对拍一致。`_final_work/verify/SharedArrayTwoStacks.java` 与上文逐字相同，`javac` 编译通过，输出 `pops: 8 3 9 2 1`。

### 易错点

1. 满条件写成 `top1 == top2` → 少算一格或写成重叠态。防法：用「合计 = n」推一遍。
2. 1-based 与 0-based 混用：`A[1..n]` 时 `top1 = 0`、`top2 = n+1`。防法：开篇声明约定。
3. `push1` 写成 `a[top1++] = x` → 先写 `A[-1]`。防法：push 先移动再写，pop 先读再移动。
4. `pop2` 里写成 `top2--` → 栈 2 越弹越深。防法：栈 2 向 0 生长，pop 时下标增大（`top2++`）。
5. 不判 underflow，空栈 pop 读到垃圾值。防法：两个 pop 第一行都判空。

### 变体

- $k$ 个栈共享一个数组：头部放 $k$ 个栈顶，中间按段分配，动态搬移 $O(n)$。
- 要求只给 `size()` 且不许额外字段 → 用 `top1+1` 与 `n-top2` 推。
- 改成链表实现双栈 → 各用一条链，天然不共享空间，失去本题意义。

## 题型 04.6 括号匹配与出错位置判定

### 识别特征

- 出现 `parentheses` / `balanced` / `unbalanced`，伪代码里直接 `print` 而没有返回值。
- 选项是一串括号，问「哪个被误判」「哪个最先出错」——要盯栈高，不要数左右括号个数。

### 原题

> **来源**：22SU1(3)（2 分，p1–p2，原卷无答案，以下为自推并已验证）

The following pseudocode loop is intended to check whether parentheses are balanced. It prints `"unbalanced"` as soon as a mismatch is detected, and prints `"balanced"` on normal completion:

```text
1   declare a character stack
2   while ( more input is available )
3   {
4       read a character
5       if ( the character is a '(' )
6           push it on the stack
7       else if ( the character is a ')' and the stack is not empty )
8           pop a character off the stack
9       else
10          print "unbalanced" and exit
11  }
12  print "balanced"
```
The algorithm prints `"balanced"` for one of the strings below even though it is not balanced. Which string is it?

A. ((())  B. ())( ()  C. (()()))  D. ()))()

### 官方答案

**（原卷无答案，以下为自推并已验证） Answer: A.** String `((())` pushes three `(` and pops only twice, and it never pops an empty stack, so the missing end-of-input test makes the algorithm print `balanced`.

### 解题步骤

1. 找 bug：第 12 行在循环结束后**无条件**打印 `balanced`，漏了「结束时栈必须为空」。左括号多出来的串因此被放过。
2. 定判定规则：能打印 `balanced` 的串必须 ① 全程没有「栈空时遇到 `)`」；② 结束时栈为空。
3. 逐串模拟（栈高轨迹，↑ 为报错）：

| 串 | 栈高轨迹 | 是否走到第 12 行 |
|---|---|---|
| A. `((())` | 1 2 3 2 1 | 是（栈非空，误判 balanced） |
| B. `())(()` | 1 0 ↑ | 否，第 3 个字符空栈弹 |
| C. `(()()))` | 1 2 1 2 1 0 ↑ | 否，第 7 个字符空栈弹 |
| D. `()))()` | 1 0 ↑ | 否，第 3 个字符空栈弹 |
4. 数量校验：A 有 3 个左括号、2 个右括号，个数就不平衡，正是被漏判的那一个。
5. 修法（卷面加一句）：在第 12 行前插入 `if ( the stack is not empty ) print "unbalanced" and exit`。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 答案是 A 而不是 C | 只有「全程不报错且结束时栈非空」才会被误判 | 不能按括号个数判断，C 同样不配对但中途就报错 |
| 第 12 行的 bug 是缺判空 | 合法括号串要求结束时栈为空 | 不能把 `else if` 的条件写宽，去掉判空会下溢 |
| D 第 3 个字符就报错 | 以 `)` 开头即空栈弹 | 不能因为后面还有 `()` 就认为能配平 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 1 节——四串跑 buggy 版，只有 A 打印 `balanced`；第 12 行改为 `if not stack.empty(): print("unbalanced")` 后四串全判 unbalanced。

### 易错点

1. 数左右括号个数就下结论 → A 与 C 都不配对，只有 A 被误判。防法：必须模拟栈高轨迹。
2. 把 `else` 那支当成「遇到右括号就崩」→ 其实在空栈弹那一步才崩。
3. 修 bug 时把 `and the stack is not empty` 删掉 → 空栈 pop 下溢依旧。
4. 忽略「读完整个输入才打印」→ B 在第 3 个字符就退出，到不了第 12 行。

### 变体

- 支持 `[]`、`{}` → 弹栈时比对**类型**，不只比对个数。
- 问「最少补几个字符能配平」→ 记栈高最小值与终值，答案 $|\min|+|end|$。
- 问「用栈还是用计数」→ 单一括号可用计数，多类型必须用栈。

## 题型 04.7 后缀表达式求值

### 识别特征

- 输入是数字与 $+, -, *, /$ 混排、没有括号，或题干写 `postfix expression`。
- 要你给出求值结果和一段能报错的伪代码。

### 原题

> **来源**：E4（15 分，p24）

Evaluate a postfix expression using a stack. Only single-digit numeric operands and the binary operators $+$, $-$, $*$, $/$ are considered, with no whitespace.

(1) [5] Describe the idea and evaluate `545*+5/`.
(2) [10] Give pseudocode that returns the value for a valid expression and reports an error otherwise.

### 官方答案

(1) Scan left to right: push operands; on an operator pop two operands — the first popped is the right operand — compute, then push the result back.

| token | stack (bottom → top) | note |
|---|---|---|
| 5 | [5] | push |
| 4 | [5,4] | push |
| 5 | [5,4,5] | push |
| ∗ | [5,20] | $4 \times 5 = 20$ |
| + | [25] | $5 + 20 = 25$ |
| 5 | [25,5] | push |
| / | [5] | $25 / 5 = 5$ |
**Answer: 5**, since $5\ 4\ 5 * + 5 / = (5 + 4\times 5) / 5 = 5$.

(2)

```text
evaluatePostfix(expression E):
    S = empty stack
    for each token t in E in left-to-right order:
        if t is an operand: S.push(value(t))
        else if t is one of +, −, ∗, /:
            if S.size() < 2: report "missing operand" and terminate
            y = S.pop(); x = S.pop()
            switch t:
                '+': S.push(x + y)   '−': S.push(x − y)
                '∗': S.push(x * y)   '/': if y == 0 report "division by zero"
                                            else S.push(x / y)
        else: report "invalid token" and terminate
    if S.size() != 1: report "malformed expression" and terminate
    return S.pop()
```
Each step does constant work: $Θ(L)$ time and $O(L)$ space, where $L$ is the number of tokens.

### 解题步骤

1. 表达式分段并顺序扫描：`5 4 5 * + 5 /`，数字按个位拆开（题面无空格），遇到数字就 push。
3. 遇运算符连 pop 两次，第一个出来的是右操作数，第二个是左操作数。
4. 扫完栈里应只剩一个元素，即答案 5。
5. 报错写四条：操作数不足、除数为 0、非法字符、结束时栈大小不为 1。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `y = S.pop(); x = S.pop()` | 运算符紧跟两个操作数，后弹出的是左操作数 | 反过来算 $y-x$、$y/x$ 结果错（本题 25/5 与 5/25 差很大） |
| 最后 `S.size() != 1` 报错 | 合法表达式结束时栈中恰剩一个值 | 不能只判空，多一个操作数会留两个元素 |
| 结果 5 | 先乘后加再除 | 不能按中缀从左往右读 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 3 节——按官方伪代码跑 `545*+5/`，栈轨迹与上表逐行一致，返回值 5。

### 易错点

1. 左右操作数弄反 → 除法、减法结果错。防法：写死「先弹出的是右」。
2. 一位数字串忘了逐字符拆 → `545` 被当成五百四十五。防法：题干说 `single-digit`，按字符读。
3. 不判 `S.size() < 2` → 非法表达式直接抛下溢。
4. 不判除零 → 运行时崩溃。防法：`if y == 0` 单独一行。

### 变体

- 多位整数与空格分隔 → 扫描时按空格切词。
- 中缀转后缀（调度场算法）→ 运算符栈比较优先级，括号特判。
- 支持一元负号 → 用 `#` 或 `~` 单独表示，与二元 $-$ 区分。

## 题型 04.8 用栈或队列反转序列

### 识别特征

- 出现 `reverse the queue`、`reverse all elements`，或给一段 `while not Q.isEmpty(): S.push(Q.dequeue())` 问效果。
- 限定「只能用 enqueue / dequeue / isEmpty / size」时不能下标访问。

### 原题

> **来源**：B1(6)（3 分，p12）；C1(9)（3 分，p17）——同一段代码的两个问法，选项相同。

```text
func(Q):                      // Q is a queue
    S = empty stack
    while not Q.isEmpty():
        S.push(Q.dequeue())
    while not S.isEmpty():
        Q.enqueue(S.pop())
```
(6) What does `func(Q)` do to Q? A. Removes the last element B. Leaves Q unchanged C. Makes Q empty D. Reverses Q

> **来源**：C1(7)（2 分，p17）

(7) A program pushes every character of a word onto a stack, then pops and prints until the stack is empty. What is printed for the word `carpets`? A. serc B. carpets C. steprac D. ccaarrppeettss

> **来源**：C7（10 分，p19）

Reverse queue Q by using another initially empty queue Q1. Use only the standard queue ADT operations (enqueue, dequeue, isEmpty, size). Write Java or pseudocode; return either queue containing the reversed sequence.

> **来源**：F2Q2（15 分，p28）

Describe three different methods to reverse the elements of a queue using only queue and stack ADT operations. (a) Using a stack. (b) Using another queue. (c) Using no other data structure. Analyse the time and space complexity of each.

### 官方答案

(6) **D.** Every element is pushed as it is dequeued, so the pops come out in reverse order and are enqueued back in that reversed order. (7) **C.** `carpets` pushed and then popped gives `s t e p r a c`, i.e. `steprac`.

C7, official rotate version:

```text
reverseWithQueue(Q, R):                     // R starts empty
    remaining = Q.size()
    while remaining > 0:
        for j = 1 to remaining − 1:
            Q.enqueue(Q.dequeue())          // rotate front to rear
        R.enqueue(Q.dequeue())              // front is now the largest item
        remaining = remaining − 1
    while not R.isEmpty():
        Q.enqueue(R.dequeue())              // move the items back into Q
```
Time $Θ(n^2)$, space $O(n)$. F2Q2: (a) dequeue everything into a stack and pop it back into the queue, $Θ(n)$ time and $O(n)$ space; (b) the rotate method of C7; (c) recursion:

```text
reverseRecursive(Q):
    if Q.isEmpty(): return
    x = Q.dequeue()
    reverseRecursive(Q)
    Q.enqueue(x)
```
Each call stores one element: $Θ(n)$ time and $O(n)$ call-stack space — the official note adds that “it is not a constant-space algorithm.”

### 解题步骤

**B1(6)**：① 第一段循环把队列整体搬空、压栈；② 第二段弹栈入队，出栈顺序与原顺序相反；③ 长度与元素都不变，只有次序反转 → D。

**C1(7)**：`carpets` 入栈得（底）`c a r p e t s`（顶），弹出顺序 `s t e p r a c`，拼成 `steprac`。

**C7**：第 1 轮把前 $n-1$ 个依次转到队尾，第 $n$ 个（原队首）成为队首，收进 R；第 2 轮剩 $n-1$ 个，转 $n-2$ 次收一个……第 $k$ 轮转 $n-k$ 次。总旋转次数 $\sum_{k=1}^{n}(n-k)=\frac{n(n-1)}{2}$，故 $Θ(n^2)$。

**F2Q2(c)**：`x = Q.dequeue()` 后递归处理剩下的队列，返回时把 `x` 入队，最先出队的最先入队。

| 方法 | 时间 | 空间 | 额外结构 |
|---|---|---|---|
| 栈 | $Θ(n)$ | $O(n)$ | 一个栈 |
| 另一个队列 | $Θ(n^2)$ | $O(n)$ | 一个队列 |
| 递归 | $Θ(n)$ | $O(n)$ 调用栈 | 不额外声明结构 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 栈的弹出顺序与入队顺序相反 | 栈 FILO 与队列 FIFO 组合 | 不能说「队列变成栈」，队列仍是 FIFO |
| `carpets` → `steprac` | 整词入栈、再逐个弹出 | 不能只反转首尾字母 |
| 旋转法 $Θ(n^2)$ | 每轮用旋转找出当前最大者，共 $n$ 轮 | 题目只给 ADT 操作，不能下标随机访问 |
| 递归版不是 $O(1)$ 空间 | 递归深度 $n$，每层一个栈帧 | 只能说不额外开数据结构 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 6、7 节——队列 `[1,2,3,4]` 经三种方法都得到 `[4,3,2,1]`；`carpets` 经栈输出 `steprac`。

### 易错点

1. 以为 `func(Q)` 只是清空队列 → 元素个数不变（选项 C 是陷阱）。
2. 队列反转时用了 `Q[i]` 下标访问 → C7 只允许 ADT 操作。
3. 旋转法写成转 $n$ 次再收 → 每轮收进重复值。防法：内层 $j = 1 \text{ to } \mathrm{remaining}-1$。
4. 递归版声称 $O(1)$ 空间 → 递归深度 $n$，要写 $O(n)$ 调用栈。

### 变体

- 反转链表 → 迭代三指针（$O(1)$ 空间），递归用调用栈。
- 只反转前 $k$ 个元素 → 栈法先出 $k$ 个，或旋转 $k$ 次。
- 用两个栈模拟队列 → 一个 in 栈、一个 out 栈，摊销 $O(1)$。

## 题型 04.9 用两个队列实现栈

### 识别特征

- 出现 `two queues` + `implement a stack`、`implement push / pop / isEmpty / size`。
- 题面强调两个队列初始为空、只能用队列 ADT 操作。

### 原题

> **来源**：C8（20 分，p19）

Using two initially empty queues Q1, Q2, implement a stack with `pop`, `push`, `isEmpty`, and `size`. You may use the queue operations `enqueue`, `dequeue`, `isEmpty`, and `size`. Write Java or pseudocode.

### 官方答案

The official version makes `push` expensive and `pop` cheap:

```text
Stack:
    Q1 = empty queue        // holds the items; the front is the top
    Q2 = empty queue        // temporary buffer for each push

push(x):
    Q2.enqueue(x)                    // the new item enters Q2 first
    while not Q1.isEmpty():
        Q2.enqueue(Q1.dequeue())     // old items keep their order behind it
    swap(Q1, Q2)                     // Q1 becomes the main queue again

pop():
    if Q1.isEmpty(): report "underflow"
    return Q1.dequeue()              // the front is the stack top

isEmpty(): return Q1.isEmpty()
size():    return Q1.size()
```
`push` moves $k$ old items once, $Θ(k+1)$ time; `pop` performs one dequeue, $Θ(1)$. The official note adds that the design with $O(1)$ push and $O(n)$ pop is equally valid.

### 解题步骤

1. 认清目标：栈要后进先出，队列先进先出，所以要么入栈时把新元素顶到队首，要么出栈时把队尾翻出来。
2. **push 贵版**（官方）：新元素进 Q2，把 Q1 全部按原顺序接到 Q2 后面，交换 Q1 与 Q2 的引用。此后 Q1 队首始终是栈顶。
3. 推演 push(1)、push(2)、push(3)：每次 Q2 收新元素、再把 Q1 整体接上去，依次得 Q1 = `[1]`、`[2,1]`、`[3,2,1]`，队首始终是最新元素。
4. `pop()` 直接 `Q1.dequeue()`，依次弹出 3、2、1，与栈一致。
5. **对称的 pop 贵版**：push 直接 `Q1.enqueue(x)`；pop 时把 Q1 前 $\mathrm{size}-1$ 个搬到 Q2，弹出最后一个，再交换 Q1 与 Q2。

| 方案 | push | pop | 适用场合 |
|---|---|---|---|
| 官方版（push 贵） | $Θ(k+1)$ | $Θ(1)$ | pop 远多于 push |
| 对称版（pop 贵） | $Θ(1)$ | $Θ(k+1)$ | push 远多于 pop |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 新元素先进 `Q2` 再搬 Q1 | 新元素必须成为队首才能先被取出 | 直接 `Q1.enqueue(x)` 会先取出最老的元素 |
| 搬完 `swap(Q1, Q2)` | 主队始终是 Q1，接口不外露实现细节 | 不交换就要每次判断哪个队列有数据，易错 |
| pop 只做一次 dequeue | 栈顶已被维护在 Q1 队首 | 每次都翻转两队列会重复搬运 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 5 节——两版实现都跑 push，pop 序列均与标准栈一致（LIFO）。

### 易错点

1. push 直接进主队列 → 弹出最早元素，变成队列。
2. 忘记交换 → 下一轮把旧元素又搬回 Q2，顺序错乱。
3. pop 时不判空 → 空栈出队抛异常。防法：`isEmpty` 转发主队列。
4. 只写一版 → 官方明确两版都给分，写两版并附复杂度表更稳。

### 变体

- 用两个栈实现队列 → `out` 空时把 `in` 全倒过去，摊销 $O(1)$。
- 用一个队列实现栈 → pop 时把前 $\mathrm{size}-1$ 个轮转回队尾，$Θ(n)$。
- 要求 push、pop 都 $O(1)$ → 只能用 deque 或链表，超出「只用队列操作」的前提。

## 题型 04.10 逐词反转字符串

### 识别特征

- 出现 `reverse each word`、`keeping word order`，例子是 `Hello World` 变 `olleH dlroW`。
- 要求 $O(n)$，且空格个数与位置不变。

### 原题

> **来源**：G3（10 分，p31）

For a string s of n characters, print each individual word reversed while keeping word order. Example: `Hello World` becomes `olleH dlroW`. Give an $O(n)$ algorithm.

### 官方答案

Scan character by character, keeping the current word on a stack. At a space or at the end of the string, pop the whole stack; emit a space after each complete word except the last.

```text
printReversedWords(s):
    S = empty stack
    for i = 1 to n:
        if s[i] != ' ':
            S.push(s[i])              // build the current word
        else:
            while not S.isEmpty(): print(S.pop())   // emit the word reversed
            print(' ')                               // separator unchanged
    while not S.isEmpty(): print(S.pop())            // the last word has no space
```
Each character is pushed and popped once: $Θ(n)$ time. The stack holds at most one word of length $w$, so $O(w)$ space.

### 解题步骤

1. 定界面：输入 `Hello World`，输出 `olleH dlroW`，单词顺序与空格位置都不变。
2. 逐字符走一遍：

| 读到 | 栈内容 | 输出 |
|---|---|---|
| H | [H] | |
| e | [H,e] | |
| l l o | [H,e,l,l,o] | |
| 空格 | 空 | `olleH` + 空格 |
| W o r l d | 逐个入栈 | 遇串尾弹空 → `dlroW` |
3. 输出 `olleH dlroW`。
4. 边界：连续两个空格时，第一个空格弹空（本来就空）并输出空格，第二个照做，两个空格都保留，只有单词被反转。
5. 复杂度按「每字符进出栈各一次」写，$Θ(n)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 用栈而不是倒着扫 | 栈天然把一段字符倒序吐出，且只占单词长度 | 整串反转会把单词顺序也反了 |
| 空格分支先弹栈再输出空格 | 分隔符不属于单词，不参与反转 | 空格入栈会让空格位置乱跳 |
| 串尾再弹一次 | 最后一个单词后面没有空格触发弹栈 | 只依赖空格分支会漏尾词 |
> **验证**：`_final_work/verify/ch04-stack-queue.py` 第 7 节——`Hello World` 输出 `olleH dlroW`，`abc  de` 输出 `cba  ed`（连续两个空格保留）。

### 易错点

1. 只反转整串 → 得 `dlroW olleH`，词序也反了。
2. 忘记处理最后一个单词（串尾无空格）→ 缺尾词。
3. 连续空格被压成一个 → 格式不符。防法：遇空格必 `print(' ')`。
4. 用 `+=` 拼字符串 → 退化 $O(n^2)$。防法：用可变缓冲或直接打印。

### 变体

- 反转整句词序但词内不变（`World Hello`）→ 先整句反转，再逐词反转，两遍 $Θ(n)$。
- 反转前 $k$ 个单词 → 同法，计空格数到 $k$。
- 不用栈，用双指针原地反转每个词 → $Θ(n)$ 时间、$O(1)$ 空间。
