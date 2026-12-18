---
title: 12 图基础与遍历（Graph Basics and Traversal）
---

# 12 图基础与遍历

> **真题分布**：23JA 4(1)–(5)（18 分，p4–5）、H 3(1)(2)（10 分，p8；官方解 p39）、H 4（10 分，p8；官方解 p39）、22SU 2(3)（2 分，p2）、22SU 5（10 分，p4）、22SP 8（10 分，p2–3，清单记作 X8）、22SP 9（10 分，p3，清单记作 X9）—— 4 套卷、7 题，共 70 分
>
> **考频**：★★★★★（11 套卷里 4 套有，但一套能连出 18–20 分；H 3+H4、22SP 8+9 都是「一张图问到底」）

> **一句话**：图论题只考三件事——把图翻成矩阵/表、按约定的邻点顺序走一遍、数清边和空间；写序列前先写「邻点按编号/字母升序」，这句话本身就是分。

## 这个课题在考什么

卷面上图论有两种出场方式。第一种是「给一张图，连环问」：H 3 用 A–K 的 11 点无向图问 DFS、BFS、MST；H 4 与 22SU 5 用同形有向图问邻接矩阵、邻接表和两个拓扑序；22SP 9 用 $G_1$ 问 BFS/DFS，再问矩阵下的时间与空间。第二种是「不给图，给定义」：23JA 4 用「$i\gt j$ 就有边」造一个有向完全图，五个小问从画图、边权、表示、空间一直问到边数，18 分全靠定义推。

两种面目考的是同一组动作：读出 $\lvert V\rvert$ 与 $\lvert E\rvert$，选表示，按顺序遍历，算代价。难点不在算法，而在约定——邻点按什么顺序访问、矩阵的行是出点还是入点、有向图的邻接表存一次还是两次。约定不写，序列就有歧义；写了，阅卷人才能按你的约定核对。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| `minimum number of edges ... connected` | 答 $\lvert V\rvert-1$，并给「每条边最多合并两个分量」的理由 | 2 |
| `Draw both its adjacency matrix and adjacency-list representations` | 行列对齐、权重与 0/— 区分、只列出边 | 5 |
| 纯文字定义 `edge from i to j iff i>j` | 画图、边权、两种表示、空间、边数五连 | 7 |
| `Write the pseudocode for a BFS` / `runtime` | 队列模板 + $O(V+E)$ 理由 | 5–7 |
| `Give the DFS discovery order` / `visiting order` | 递归序 + 栈快照 + 邻点顺序 | 2–5 |
| `Give two valid topological orderings` | 两个不同的线性扩展，逐边可核 | 5 |
| 邻接表数边/按度排序/删点；矩阵下 BFS vs DFS | $\Theta(n+m)$、桶排序 $\Theta(n)$、$\Theta(n+m)$；$\Theta(n^2)/\Theta(n)$ | 3–4 |

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 无向图 / 有向图（undirected / directed graph） | 边 $(u,v)$ 无方向；$u\to v$ 有方向，$u$ 起点、$v$ 终点 | 看箭头：有向图矩阵不对称，拓扑序只对有向图 |
| 2 | 度、入度、出度（degree, in-degree, out-degree） | 无向 $\sum \deg=2\lvert E\rvert$；有向 $\sum \mathrm{in}=\sum \mathrm{out}=\lvert E\rvert$ | 数边、算按度排序的桶号、找拓扑起点 |
| 3 | 连通、连通分量、强连通（connected, component, strongly connected） | 无向图任意两点有路径则连通；极大连通子图是分量；有向图互相可达则强连通 | 「minimum edges」；DFS 外层数分量 |
| 4 | 简单图、完全图（simple graph, complete graph） | 无自环无重边；无向 $K_n$ 有 $n(n-1)/2$ 条，有向完全图 $n(n-1)$ 条 | 23JA 4(2) 的 $i\gt j$ 只取一半，是 $n(n-1)/2$ |
| 5 | 邻接矩阵（adjacency matrix） | $n\times n$，$M[u][v]=$ 权或 1；空间 $\Theta(n^2)$；查边 $O(1)$，扫邻点 $\Theta(n)$ | 稠密图、频繁查边；H 4(1)、22SU 5(1) |
| 6 | 邻接表（adjacency list） | $n$ 个表头，每条边一个结点；无向 $\Theta(n+2m)$，有向 $\Theta(n+m)$；扫邻点 $\Theta(\deg)$ | 稀疏图、遍历；22SP 8 三问全在这里 |
| 7 | BFS | 队列；按层扩展；入队时标记；无权最短路；$O(V+E)$ | H 3(2)、22SP 9(1) |
| 8 | DFS | 递归或显式栈；走到底再回溯；进入时标记；$O(V+E)$ | H 3(1)、23JA 4(5)；连通分量、边分类 |
| 9 | 拓扑排序（topological sort） | DAG 的线性序，每条 $u\to v$ 都有 $u$ 在 $v$ 前；Kahn 用入度 0 队列，DFS 用完成时间逆序 | H 4(2)、22SU 5(2) |
| 10 | DAG 与环 | 拓扑序能输出全部 $n$ 点 $\Leftrightarrow$ 无环；DFS 出现 back edge $\Leftrightarrow$ 有环 | 判拓扑序是否存在；Kahn 提前空即有环 |

**一、有向图与无向图的空间账相差一倍。** 无向图每条边在邻接表里出现两次，总长 $2m$；有向图只存出边，总长 $m$。所以无向图占 $n+2m$ 个单元，有向图占 $n+m$ 个。23JA 4(2) 的 $k+k(k-1)/2$ 就是有向图的 $n+m$，不要习惯性乘 2。

**二、BFS 在入队时标记，DFS 在进入时标记。** 都是「第一次见到就置 visited」。BFS 等出队才标记，同一点会被多个前驱重复入队；DFS 等回溯才标记，会重复访问甚至死循环。

**三、拓扑序不唯一，但每条边都必须从左指向右。** 「give two」要给两个真正不同的序；写完逐边核对，比背 Kahn 步骤可靠。0 权边仍是边：H 4 的 $C\to D(0)$ 照样约束 $C$ 在 $D$ 前。

**四、完全图边数分三种问法。** 无向简单完全图 $n(n-1)/2$；有向完全图（每对点两个方向）$n(n-1)$；23JA 的「$i\gt j$ 才有边」只取一个方向，是 $n(n-1)/2$。

> **本章口诀**：先点数边再选表；BFS 入队就标记，DFS 进函数就标记；拓扑算入度，每条边从左指向右。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 读图：$\lvert V\rvert$、$\lvert E\rvert$、有向/无向、带权/无权、简单/完全、连通/有环。
2. 选表示：稠密或频繁查边用矩阵；稀疏或要扫邻点用表。
3. 写约定：邻点按编号或字母升序；有向图只存出边。
4. 遍历：BFS 队列分层，DFS 递归/栈到底；都在第一次见到时标记。
5. 拓扑：列约束 $u\lt v$ → 算入度 → 取 0 入度 → 逐边核对。
6. 验算：$\sum \deg=2\lvert E\rvert$；序列长度 $=\lvert V\rvert$；矩阵每行非空数 $=$ 出度；拓扑序每条边左端在前。

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| `minimum number of edges ... connected` | 12.1 | $\lvert V\rvert-1$，树是极小连通 | §12.1 |
| `adjacency matrix and adjacency-list` | 12.2 | 行=起点、列=终点，0 与 — 分开 | §12.2 |
| `edge from i to j iff i>j` | 12.3 | 严格下三角，边数 $k(k-1)/2$ | §12.3 |
| `BFS` / `breadth-first` / `discovery order` | 12.4 | 队列、入队标记、$O(V+E)$ | §12.4 |
| `DFS` / `visiting order` | 12.5 | 递归、进入标记、栈快照 | §12.5 |
| `two valid topological orderings` | 12.6 | 线性扩展，逐边左→右 | §12.6 |
| `count edges` / `sort by degrees` / `removing a node` | 12.7 | 数 $2m$、桶排序、两边删 | §12.7 |

## 题型 12.1 连通图的边数下界

### 识别特征

- 题干出现 `minimum number of edges`、`connected undirected graph`、`exact answer in terms of the number of vertices |V|`。
- 明确 `not in big-O notion`；2 分，通常是大题第一小问。

### 原题

> **来源**：23JA 4(1)（2 分）· PDF p4

```text
1) [2 marks] What is the minimum number of edges possible in a connected undirected graph that does NOT have self-connected edges?  Give an exact answer in terms of the number of vertices |V|, not in big-O notion. You need to explain the number.
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer: $\lvert V\rvert-1$ edges**（$\lvert V\rvert=1$ 时 0 条）. A connected graph on $n$ vertices contains a spanning tree, and a tree on $n$ vertices has exactly $n-1$ edges, so $n-1$ suffices (take a path or a star). Fewer cannot work: start with $n$ isolated vertices, i.e. $n$ components; one edge can merge at most two components, so reaching one component needs at least $n-1$ edges.

### 解题步骤

1. 确认三条件：无向、连通、无自环。
2. 下界 $n-1$ 条（每条边最多让分量数减 1）；链 $v_1$—…—$v_n$ 恰好 $n-1$ 条且连通。
3. 结论：$\lvert V\rvert-1$；$\lvert V\rvert=1$ 时为 0。若问 maximum，答 $\lvert V\rvert(\lvert V\rvert-1)/2$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $\lvert V\rvert-1$ | 树是连通图的极小连通子图 | 答 $\lvert V\rvert$ 只保证没有孤立点：三角形+孤立点有 4 点 3 边仍不连通 |
| 「每条边最多合并两个分量」 | 加边使分量数 $c$ 最多减 1 | 「每点度 $\ge 1$」只能推出 $m\ge n/2$，太弱 |
| $n=1\to 0$ | 单点图连通 | 别把 $n-1$ 写成负数 |

> **验证**：概念与构造题，按定义对照；$n=1..6$ 时链的边数为 $0..5$，等于生成树边数。

### 易错点

1. 答 $\lvert V\rvert$：把连通误当「每点至少一边」。防法：画三角形+孤立点。
2. 答 $\lvert V\rvert(\lvert V\rvert-1)/2$：那是完全图最大边数。
3. 把 maximum 当 minimum：完全图边数答反。防法：圈出题干 minimum。

### 变体

- 有向图强连通最少边数 → $n$ 条（一个环）。
- 允许自环 → 最小值不变。
- 不连通简单图最多边数 → $\binom{n-1}{2}$。

## 题型 12.2 邻接矩阵与邻接表：给图填两种表示

### 识别特征

- `Draw both its adjacency matrix and adjacency-list representations`（H 4）或 `... adjacency list representations`（22SU 5）；5 点 6 边有向带权图，含 0 权边，常与拓扑序同题。

### 原题

> **来源**：H 4(1)（5 分）· PDF p8（官方解 p39）

```text
For the directed graph below:
(1) Draw both its adjacency matrix and adjacency-list representations.
(2) Give two valid topological orderings.
```

本节做 (1)，(2) 见 §12.6。先把边抄成一行：$A\to B(5)\quad A\to D(10)\quad A\to E(6)\quad B\to D(3)\quad C\to D(0)\quad E\to C(4)$。

![H 4 的有向图](img/ch12-H-q4-digraph.png)
*图 12-1：H 4 的有向图，5 点 6 边；裁图下缘切掉了 $E$ 点，$A\to E(6)$、$E\to C(4)$ 按官方答案补足。*

### 官方答案

**Adjacency matrix**（行=起点，列=终点，`—`=无边）：

| 从 \ 到 | A | B | C | D | E |
|---|---|---|---|---|---|
| A | — | 5 | — | 10 | 6 |
| B | — | — | — | 3 | — |
| C | — | — | — | 0 | — |
| D | — | — | — | — | — |
| E | — | — | 4 | — | — |

**Adjacency list**（只列出边）：

```text
A: B(5), D(10), E(6)    B: D(3)    C: D(0)
D: ∅                    E: C(4)
```

> **同题**：22SU 5(1)（5 分，p4）图同形，唯一差别是 $C\to D$ 的权为 2。

![22SU 5 的 Figure 2](img/ch12-22su-q5-digraph.png)
*图 12-2：22SU 5 的 Figure 2；$C\to D$ 的权是 2。*

### 解题步骤

1. 抄边表并按起点分组；顶点 A–E，矩阵行列、表头都按 A,B,C,D,E。
2. 矩阵：$5\times 5$，行「从」、列「到」，逐条填 $w$，其余 `—`；有向图不对称。
3. 表：每点一行，只写出边，权重加括号，无出边写 $\emptyset$。
4. 自查：第 $u$ 行非 `—` 的个数 $=$ 出度 $=$ 表第 $u$ 行的项数；$C$ 行必须有 0。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 行=起点、列=终点 | $M[u][v]$ 表示 $u\to v$ | 列当起点会得转置矩阵，出度、拓扑全反 |
| C 行 D 列写 0 | 0 是合法权重，`—` 才表示无边 | 把 0 当无边，D 的入度从 3 变 2 |
| 只列出边 | 有向图的表存出边 | 列入边会让 E 行多出 A，出度错 |

> **验证**：H 4 按官方解 p39 逐格对照；22SU 5 按图 12-2 逐边核对，只改 $C\to D$ 的权。

### 易错点

1. 矩阵填成对称：$A\to B$ 在 $(B,A)$ 也写 5。防法：每格问「箭头从行指向列吗」。
2. 把 0 当空格：D 的入度少 1。防法：0 与 `—` 两种符号，C 行不能空。
3. 表写成入边表：E 行写 $A(6)$。防法：表头下只写出边。

### 变体

- 无向图：矩阵对称，表每条边出现两次，空间 $n+2m$。
- 不带权：填 0/1，表头注明「1=有边」。
- 入邻接表：每行改列入边，Kosaraju 第二遍用。

## 题型 12.3 纯文字定义的图：画图、边权、表示与空间

### 识别特征

- 没有图，只有定义 `there is an edge from node i to node j if and only if i>j`；五连问画图→边权→两种表示→空间→边数，$1+1+3+1+1=7$ 分。

### 原题

> **来源**：23JA 4(2)（7 分）· PDF p4（原卷 `presentation`、`in term of k` 照录）

```text
2) [7 marks] Suppose a directed graph has k nodes, where each node corresponds to a number (1, 2, …, k) and there is an edge from node i to node j if and only if i>j.
I. [1 mark] Draw the graph using circles and arrows, assuming k = 5.
II. [1 mark] An edge connects two neighbors, out-neighbor and in-neighbor. Let’s assume the weight of an edge equals to the value of the out-neighbor minus the value of the in-neighbor. Write the weight for each edge that you draw above.
III. [3 marks] Draw both an adjacency list and an adjacency matrix presentation of the graph assuming k=5. You don’t need to care about the edge weight. The matrix and list need to be organized by following the number order.
IV. [1 mark] What is the space consumption of the two representations (i.e. adjacency list and adjacency matrix). Give an exact answer in term of k, not in big-O notion.
V. [1 mark] In terms of k (if k is relevant), exactly how many edges are in the graph assuming an arbitrary value of k?
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**I.** $1..5$ 竖排，所有 $i\gt j$ 的箭头：$2\to 1$；$3\to 1,2$；$4\to 1,2,3$；$5\to 1..4$，共 10 条。**II.** 权 $=$ 出点 $-$ 入点：

| 边 | $2\to 1$ | $3\to 1$ | $3\to 2$ | $4\to 1$ | $4\to 2$ | $4\to 3$ | $5\to 1$ | $5\to 2$ | $5\to 3$ | $5\to 4$ |
|---|---|---|---|---|---|---|---|---|---|---|
| 权 | 1 | 2 | 1 | 3 | 2 | 1 | 4 | 3 | 2 | 1 |

**III.** 邻接表与矩阵：

```text
1: ∅        2: 1        3: 1 → 2
4: 1 → 2 → 3            5: 1 → 2 → 3 → 4
```

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 0 | 0 |
| 2 | 1 | 0 | 0 | 0 | 0 |
| 3 | 1 | 1 | 0 | 0 | 0 |
| 4 | 1 | 1 | 1 | 0 | 0 |
| 5 | 1 | 1 | 1 | 1 | 0 |

**IV.** 矩阵 $k^2$ 个单元（$k=5$ 为 25）。邻接表 $k$ 个表头 $+$ 每条边一个结点 $=k+k(k-1)/2$ 个单元（$k=5$ 为 15）。**V.** $\lvert E\rvert=k(k-1)/2$。

### 解题步骤

1. 固定 $k=5$，画 5 个圈 $1..5$，箭头朝下；按 $i=2,3,4,5$ 枚举所有 $j\lt i$，避免漏边。
2. 标权 $i-j$，别写 $j-i$。
3. 矩阵第 $i$ 行第 $j$ 列 $=1$ 当且仅当 $i\gt j$，是严格下三角；表按编号只列出边。
4. 空间：矩阵 $k^2$；表 $k+\lvert E\rvert$，$\lvert E\rvert$ 是下三角格子数 $k(k-1)/2$；$k=5$ 回代得 10 条边、15 个表单元、25 个矩阵单元。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 10 条边 | 下三角 $1+2+3+4$ | $5\times 4=20$ 把两个方向都算了 |
| 权 $1..4$ | $\mathrm{out}-\mathrm{in}$ | 写 $j-i$ 会出负数 |
| 严格下三角 | $i\gt j$ 才填 1 | 上三角与对角线全 0（无自环） |
| 表 $k+k(k-1)/2$ | 有向图每条边只存一次 | $2\lvert E\rvert$ 是无向图记法；$k+k(k-1)$ 多算一倍 |

> **验证**：`_final_work/verify/ch11-14-graph.py` 输出 $k=5$ 的 10 条边、权重、邻接表/矩阵与本节一致（该脚本空间一栏按无向图写成 $k+2\lvert E\rvert$，本节按有向图更正）。

### 易错点

1. 画成 $i\lt j$：箭头全反，矩阵变上三角。防法：先写「大编号指向小编号」。
2. 权写 $j-i$：出现负数。防法：先写 $i-j$ 再代数字。
3. 空间照抄无向图：表写 $k+2\lvert E\rvert$。防法：有向图每条边一个结点。

### 变体

- 改成 $i\lt j$：箭头反向，矩阵上三角，权改 $j-i$。
- 改成 $\lvert i-j\rvert\le 2$：边集成带状，边数约 $2k-3$。
- 改成无向完全图：边数仍 $k(k-1)/2$，表存 $2\lvert E\rvert$ 个结点，空间 $k+k(k-1)$。

## 题型 12.4 BFS：伪代码、分层序列与 $O(V+E)$

### 识别特征

- `breadth-first search` / `BFS` / `discovery order`，或给 `void bfs(Vertex v)` 空壳；写伪代码（5 分）、给序列（5–6 分）或追问复杂度（2 分）。

### 原题

> **来源**：23JA 4(3)(4)（7 分）· PDF p5

```text
3) [5 marks] Write the pseudocode for a BFS method to print out an ordering of the graph vertices that can be reached in a breadth-first search given some a starting vertex v.
//assuming Vertex v is valid
void bfs(Vertex v) {

}

4) [2 marks] what is the runtime of your pseudocode algorithm in terms of |E| and |V|? You need to provide the tightest bound in big-O notion and discuss the reason.
```

> **同题型**：H 3(2)（5 分，p8）`Give the BFS discovery order starting at A.` 共同约定 `Whenever there is a choice of adjacent vertices to visit, use alphabetical order.`

![H 3 的无向图](img/ch12-H-q3-graph.png)
*图 12-3：H 3 的 11 点无向带权图，18 条边；邻点按字母升序。*

> **同题型**：22SP 9(1)（6 分，p3）`Show the sequences of nodes of BFS traversal and DFS traversal respectively, by assuming that the starting node is set to v0.`（原卷下标 0 被抽成 `𝑣$`；DFS 见 §12.5。）

![22SP 9 的图 G1](img/ch12-22sp-q9-graph.png)
*图 12-4：22SP 9 的无向图 $G_1$，10 点 13 边；从 $v_0$ 出发，邻点按编号升序。*

### 官方答案

**23JA 4(3)（自推）**——队列 + 入队即标记：

```java
void bfs(Vertex v) {
  Queue<Vertex> q = new LinkedList<>(); boolean[] seen = new boolean[V]; q.add(v); seen[v.id] = true;
  while (!q.isEmpty()) {
    Vertex u = q.remove(); print(u);
    for (Vertex w : u.adj) if (!seen[w.id]) { seen[w.id]=true; q.add(w); }
  }
}
```

**23JA 4(4)**：**$O(\lvert V\rvert+\lvert E\rvert)$**。每点入队、出队各一次，$O(V)$；每点的邻接表在出队时扫一遍，每条边只扫一次（无向图两次），$O(E)$。默认邻接表；矩阵则每点扫 $V$ 格，退化 $O(V^2)$。

**H 3(2)（官方）**：$A, B, C, F, D, J, H, K, E, G, I$。层：$\{A\}$、$\{B,C,F\}$、$\{D,J,H,K\}$、$\{E,G,I\}$。邻接表（按字母序）：

$A: B,C,F$；$B: A,D,J$；$C: A,F$；$D: B,E,G,H$；$E: D,G$；$F: A,C,H,K$；$G: D,E,I,J$；$H: D,F,I$；$I: G,H,J,K$；$J: B,G,I,K$；$K: F,I,J$

初态队列 $[A]$，已访问 $\{A\}$：

| 出队 | 新入队（字母序） | 队列（队首→队尾） |
|---|---|---|
| $A$ | $B, C, F$ | $B, C, F$ |
| $B$ | $D, J$ | $C, F, D, J$ |
| $C$ | — | $F, D, J$ |
| $F$ | $H, K$ | $D, J, H, K$ |
| $D$ | $E, G$ | $J, H, K, E, G$ |
| $J$ | $I$ | $H, K, E, G, I$ |
| $H$ | — | $K, E, G, I$ |
| $K$ | — | $E, G, I$ |
| $E$ | — | $G, I$ |
| $G$ | — | $I$ |
| $I$ | — | 空 |

**22SP 9(1) BFS（自推）**：$v_0, v_1, v_2, v_3, v_4, v_5, v_6, v_8, v_9, v_7$。邻接表：

$v_0: v_1,v_2$；$v_1: v_0,v_2,v_3,v_4$；$v_2: v_0,v_1,v_5,v_6$；$v_3: v_1,v_4$；$v_4: v_1,v_3,v_5,v_8$；$v_5: v_2,v_4$；$v_6: v_2,v_8,v_9$；$v_7: v_8$；$v_8: v_4,v_6,v_7$；$v_9: v_6$

| 出队 | 新入队（编号序） | 队列（队首→队尾） |
|---|---|---|
| $v_0$ | $v_1, v_2$ | $v_1, v_2$ |
| $v_1$ | $v_3, v_4$ | $v_2, v_3, v_4$ |
| $v_2$ | $v_5, v_6$ | $v_3, v_4, v_5, v_6$ |
| $v_3$ | — | $v_4, v_5, v_6$ |
| $v_4$ | $v_8$ | $v_5, v_6, v_8$ |
| $v_5$ | — | $v_6, v_8$ |
| $v_6$ | $v_9$ | $v_8, v_9$ |
| $v_8$ | $v_7$ | $v_9, v_7$ |
| $v_9$ | — | $v_7$ |
| $v_7$ | — | 空 |

### 解题步骤

1. 第一行写约定「邻点按编号/字母升序」；初始化 $Q=$[起点]，$\mathrm{visited}=$ {起点}。
2. 出队 $u$ 追加序列；按序扫邻点，未标记的「先标记再入队」。
3. 队列空则止；不连通图外层补循环。
4. 复杂度：每点一次、每边一次 → $O(V+E)$；矩阵 $O(V^2)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 用 `Queue` | BFS 先进先出 | 用栈会变 DFS 变体，层序乱 |
| `seen` 在 `q.add` 前 | 入队即标记 | 出队才标记会重复入队 |
| $O(V+E)$ | 点一次、边一次 | 不能写 $O(V^2)$，除非用矩阵 |

> **验证**：H 3(2) 与官方解 p39–40 的序列、层一致；22SP 9(1) 与 `_final_work/verify/ch11-14-graph.py` 的 BFS 输出一致（队列快照逐行重跑）。

### 易错点

1. 用栈：`Queue` 写成 `Stack`。防法：BFS 只认 FIFO。
2. 出队才标记：同点多入队。防法：`seen` 紧挨 `q.add`。
3. 不写邻点顺序：层内无法复核。防法：抄题干 `alphabetical order`。

### 变体

- 多源 BFS：多个源点先入队，仍 $O(V+E)$。
- 网格 BFS：邻点四格，$O(mn)$。
- 无权最短路：`dist[w]=dist[u]+1`，BFS 树即最短路树。

## 题型 12.5 DFS：递归序列、栈快照与边分类

### 识别特征

- `DFS discovery order` / `visiting order if DFS is used` / 判断题 `The core data structure used in DFS is a queue`；答案是点串不是层，可能追问时间戳、树边/回边、连通分量。

### 原题

> **来源**：H 3(1)（5 分）· PDF p8（官方解 p39）

```text
(1) Give the DFS discovery order starting at A.
```

题面约定 `Whenever there is a choice of adjacent vertices to visit, use alphabetical order.`；图见图 12-3，邻接表见 §12.4。

> **同题型**：23JA 4(5)（2 分，p5）：`5) [2 marks] What is the visiting order if DFS is used? Assuming the traversal is from a smaller id to a larger id.  The traversal is starting from vertex k (i.e., 5).`

> **同题型**：22SU 2(3)（2 分，p2）：`(3) The core data structure used in Depth First Search is a queue.`

> **同题型**：22SP 9(1)（6 分，p3）的 DFS 部分，图见图 12-4。

### 官方答案

**H 3(1)（官方）**：$A, B, D, E, G, I, H, F, C, K, J$。Always recurse to the alphabetically first unvisited neighbor. Initial descent $A\to B\to D\to E\to G\to I\to H\to F$; from $F$, $C$ is explored before $K$, and $K$ then discovers $J$.

| 访问序 | 顶点 | 入栈前弹出 | 栈（底→顶） |
|---|---|---|---|
| 1 | $A$ | — | $A$ |
| 2 | $B$ | — | $A, B$ |
| 3 | $D$ | — | $A, B, D$ |
| 4 | $E$ | — | $A, B, D, E$ |
| 5 | $G$ | — | $A, B, D, E, G$ |
| 6 | $I$ | — | $A, B, D, E, G, I$ |
| 7 | $H$ | — | $A, B, D, E, G, I, H$ |
| 8 | $F$ | — | $A, B, D, E, G, I, H, F$ |
| 9 | $C$ | — | $A, B, D, E, G, I, H, F, C$ |
| 10 | $K$ | $C$ | $A, B, D, E, G, I, H, F, K$ |
| 11 | $J$ | — | $A, B, D, E, G, I, H, F, K, J$ |

$C$ 无未访问邻点，弹出后回 $F$，$F$ 的下一个未访问邻点是 $K$；$J$ 访问完后依次弹栈。

**23JA 4(5)（自推）**：$5, 1, 2, 3, 4$。栈：$[5]$ → $[5,1]$（访问 1）→ 弹 1、$[5,2]$ → 弹 2、$[5,3]$ → 弹 3、$[5,4]$。

**22SU 2(3)**：**False**。DFS 用栈（递归时是调用栈），队列是 BFS 的核心结构。

**22SP 9(1) DFS（自推）**：$v_0, v_1, v_2, v_5, v_4, v_3, v_8, v_6, v_9, v_7$。

| 访问序 | 顶点 | 入栈前弹出 | 栈（底→顶） |
|---|---|---|---|
| 1 | $v_0$ | — | $v_0$ |
| 2 | $v_1$ | — | $v_0, v_1$ |
| 3 | $v_2$ | — | $v_0, v_1, v_2$ |
| 4 | $v_5$ | — | $v_0, v_1, v_2, v_5$ |
| 5 | $v_4$ | — | $v_0, v_1, v_2, v_5, v_4$ |
| 6 | $v_3$ | — | $v_0, v_1, v_2, v_5, v_4, v_3$ |
| 7 | $v_8$ | $v_3$ | $v_0, v_1, v_2, v_5, v_4, v_8$ |
| 8 | $v_6$ | — | $v_0, v_1, v_2, v_5, v_4, v_8, v_6$ |
| 9 | $v_9$ | — | $v_0, v_1, v_2, v_5, v_4, v_8, v_6, v_9$ |
| 10 | $v_7$ | $v_9, v_6$ | $v_0, v_1, v_2, v_5, v_4, v_8, v_7$ |

### 解题步骤

1. 写约定「邻点升序，进入时访问并标记」，按邻接表找第一个未访问邻点递归。
2. 每访问新点记录递归路径（栈）；没有未访问邻点就回溯，继续父节点的下一个邻点。
3. 序列长度=可达点数；不连通图外层补循环。
4. 复杂度：邻接表 $O(V+E)$，矩阵 $O(V^2)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $A,B,D,E,G,I,H,F,C,K,J$ | 递归到底再回溯 | 不能按 BFS 层写 |
| $F$ 后先 $C$ 后 $K$ | 字母序 $C\lt K$；$C$ 无未访问邻点才回 $F$ | 先 $K$ 会把 $J$ 提前 |
| $K$ 发现 $J$ | $K$ 的 $F$、$I$ 已访问，$J$ 未访问 | 不能从 $G$ 到 $J$：$G$ 的 $I$ 在 $J$ 前 |
| 22SU 2(3) False | DFS 用栈/LIFO | 队列是 BFS 的 |

> **验证**：H 3(1) 与官方解 p39 的序列一致，栈快照按邻接表逐点重跑；23JA 4(5) 与 22SP 9(1) 的 DFS 与 `_final_work/verify/ch11-14-graph.py` 输出一致。

### 易错点

1. 把 DFS 写成 BFS。防法：一条路走到黑。
2. 邻点不排序：H 3 的 D 若先走 H，序列全变。防法：抄 `alphabetical order`。
3. 把弹出当访问：显式栈中弹出只是回溯；0 权边 $C\to D(0)$ 也仍是边。

### 变体

- 时间戳 $d[u]/f[u]$；DAG 上 $f$ 逆序是拓扑序。
- 边分类：树边、回边（有环）、前向边、交叉边。
- 迭代写法：弹出时访问得反向后序；复现递归序要逆序压栈。
- 数连通分量：外层 DFS 调用次数即分量数。

## 题型 12.6 拓扑排序：给两个合法序

### 识别特征

- `Give two valid topological orderings`；图是 DAG、5 分，只要两个序；常与邻接矩阵/表同题，图里可能藏 0 权边。

### 原题

> **来源**：H 4(2)（5 分）· PDF p8（官方解 p39），原题 `(2) Give two valid topological orderings.`；图见图 12-1（含 $C\to D(0)$），邻接表见 §12.2。

> **同题型**：22SU 5(2)（5 分，p4），原题 `(2) Give two valid topological orderings of the nodes in the graph.`；图见图 12-2（同形，$C\to D$ 权 2）。

### 官方答案

**H 4(2)（官方）**：$A, B, E, C, D$ 与 $A, E, C, B, D$。六条约束：$A\lt B$、$A\lt D$、$A\lt E$、$B\lt D$、$C\lt D$、$E\lt C$。

| 边 | 在 $A,B,E,C,D$ 中 | 在 $A,E,C,B,D$ 中 |
|---|---|---|
| $A\to B$ | $1\lt 2$ ✓ | $1\lt 4$ ✓ |
| $A\to D$ | $1\lt 5$ ✓ | $1\lt 5$ ✓ |
| $A\to E$ | $1\lt 3$ ✓ | $1\lt 2$ ✓ |
| $B\to D$ | $2\lt 5$ ✓ | $4\lt 5$ ✓ |
| $C\to D$ | $4\lt 5$ ✓ | $3\lt 5$ ✓ |
| $E\to C$ | $3\lt 4$ ✓ | $2\lt 3$ ✓ |

Kahn（入度 A0、B1、C1、D3、E1）：

| 步 | 取出 | 新变 0 入度 | 队列 | 输出 |
|---|---|---|---|---|
| 1 | $A$ | $B, E$ | $B, E$ | $A$ |
| 2 | $B$ | — | $E$ | $A, B$ |
| 3 | $E$ | $C$ | $C$ | $A, B, E$ |
| 4 | $C$ | $D$ | $D$ | $A, B, E, C$ |
| 5 | $D$ | — | 空 | $A, B, E, C, D$ |

**22SU 5(2)（自推）**：约束相同（权 2 不改方向），合法序如 $A,B,E,C,D$、$A,E,B,C,D$、$A,E,C,B,D$，任写两个。

### 解题步骤

1. 每条边 $u\to v$ 写成 $u\lt v$；入度 0 只有 $A$，$A$ 最先，$D$ 最后。
2. Kahn：算入度 → 0 入度入队 → 取出输出 → 出边终点入度减 1 → 新 0 入度入队。
3. 换序：交换无依赖的 $B$、$E$，不改变方向。
4. 逐边核对位置，确认左端 $\lt$ 右端。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $A$ 第一 | $A$ 是唯一入度 0 | $B$ 第一会违反 $A\to B$ |
| $D$ 最后 | $D$ 的入度来自 $A$、$B$、$C$ | 提前会违反至少一条 |
| 只交换 $B$ 与 $E$ | $B$ 与 $E$ 之间无路径，互换仍满足六边 | $C$ 依赖 $E$，不能提到 $E$ 前；$D$ 依赖 $B$、$C$，不能提前 |

> **验证**：H 4 与官方解 p39 的两序一致；22SU 三序按六条边逐条核对位置，全部左端在前。

### 易错点

1. 把 BFS/DFS 序列当拓扑序。防法：必须包含全部点且每边左→右。
2. 忽略 0 权边：$C\to D(0)$ 仍是约束。
3. 两个序写一样，只算一个。防法：交换 B、E。

### 变体

- 字典序最小：Kahn 队列换最小堆，$O((V+E)\log V)$。
- 判环：Kahn 输出点数 $\lt\lvert V\rvert$ 或有回边。
- DFS 拓扑：按 finish 逆序输出。

## 题型 12.7 邻接表/矩阵上的操作代价

### 识别特征

- 给 `adjacent list` 问数边、按度排序、删点，或给 `adjacent matrix` 问 BFS/DFS 时间与空间；3–4 分一小问，答案是一个 $\Theta$ 加理由。

### 原题

> **来源**：22SP 8（10 分）· PDF p2–3

```text
8. [10 marks] Consider an undirected graph with n nodes and m edges (m≥n), and its adjacent list, where for each node v, its adjacent list is denoted by Adj(v).
(1) [3 marks] What is the time complexity to count the total number of edges? Use O notation and the bound should be very tight (as if you are using Θ notation).
(2) [4 marks] Assume that the size of the adjacent list of each node v, denoted by d(v), is known in advance, can we sort all the nodes according to their degrees in an ascending order in O(n) time cost? If yes, briefly show the idea; if no, please explain why.
(3) [3 marks] What is the big-O time cost of removing a node v from the graph? Notice that removing a node means that all the edges linked to this node will be removed as well, and the bound should be very tight (as if you are using Θ notation).
```

原卷 `adjacent list`、$m\ge n$ 斜体，照录。

> **同题型**：22SP 9(2)（4 分，p3）：`(2) [4 marks] Compare BFS with DFS in terms of time cost and extra space cost, if we use the adjacent matrix to represent the graph.`

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**(1) $\Theta(n+m)$.** 无向图 $\sum d(v)=2m$；扫 $n$ 个表头 $+2m$ 个结点 $=n+2m=\Theta(n+m)$。只写 $\Theta(m)$ 漏了表头，不「紧」。
**(2) 可以，$\Theta(n)$.** 度数在 $0..n-1$，是小值域整数：开 $n$ 个桶，按 $d(v)$ 入桶，再按桶号拼接。每点一次，$\Theta(n)$ 时间、$\Theta(n)$ 空间；比较排序下界 $\Omega(n\log n)$，做不到。
**(3) 最坏 $\Theta(n+m)$.** 删 $v$ 自己的表 $\Theta(d(v))$；每个邻居 $u$ 还要在 $\mathrm{Adj}(u)$ 中找 $v$ 并删，$O(d(u))$。求和最坏 $\Theta(n+m)$。若邻接表双向链接且每条边有孪生指针，定位 $O(1)$，降为 $\Theta(d(v))$——要写明假设。
**22SP 9(2)：时间都 $\Theta(n^2)$，额外空间都 $\Theta(n)$.** 矩阵下每点扫整行 $n$ 格，$n$ 点共 $\Theta(n^2)$；BFS 队列与 DFS 栈最多 $n$ 个点，visited 也 $n$，故 $\Theta(n)$。矩阵本身 $\Theta(n^2)$ 是输入，不算 extra。两者渐进相同，差别在常数与用途。

### 解题步骤

1. 认表示：list 总长 $2m$，matrix $n^2$ 格；数边扫 $n$ 头 $+2m$ 项，$\Theta(n+m)$。
2. 按度排序：度数 $0..n-1$，桶/计数排序 $\Theta(n)$。
3. 删点：删自己 $\Theta(d(v))$；邻居表里找 $v$，逐个扫描 $O(d(u))$，最坏 $\Theta(n+m)$。
4. 矩阵对比：每行 $n$ 格 → $\Theta(n^2)$；额外空间 visited+容器 → $\Theta(n)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $\Theta(n+m)$ 不是 $\Theta(m)$ | $n$ 个表头也要扫 | $m\ge n$ 时同阶，但边少时不同 |
| 桶排序 $\Theta(n)$ | 键在 $0..n-1$ | 比较排序 $\Omega(n\log n)$ |
| 删点 $\Theta(n+m)$ | 要改所有邻居的表 | 只算 $d(v)$ 漏了查找 |
| 矩阵 BFS/DFS 都 $\Theta(n^2)$，额外空间 $\Theta(n)$ | 每点扫整行；队列/栈最多 $n$ 点 | 邻接表才是 $\Theta(n+m)$；矩阵 $n^2$ 是输入 |

> **验证**：概念与代价题，无需求值；按 $\sum d(v)=2m$ 与「无向图每条边两端各存一次」逐条对照，删点的扫描上界按邻居表的长度求和。

### 易错点

1. 数边答 $\Theta(m)$：漏表头。防法：写 $n$ 头 $+2m$ 项。
2. 按度排序答不能：度数是小整数，可桶排序。
3. 删点答 $\Theta(d(v))$：漏邻居表里的 $v$。防法：两边都删。

### 变体

- 有向图：$\sum d=m$，仍 $\Theta(n+m)$；删点只删出边。
- 矩阵数边 $\Theta(n^2)$；删点整行整列置 0，$\Theta(n)$。
- 删除一条边：无向图最坏 $\Theta(n)$，双向指针 $O(1)$。
