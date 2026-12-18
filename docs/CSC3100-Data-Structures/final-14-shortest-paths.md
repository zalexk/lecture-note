---
title: 14 最短路径（Shortest Paths）
---

# 14 最短路径

> **真题分布**：23JA 5(1)（Dijkstra 逐行填表，6 分，p6）、23JA 5(2)（Floyd 实现 + 复杂度，6 分，p6）—— 共 2 题 12 分。
> **考频**：★★☆☆☆（11 套卷里只有 2023 年 1 月卷正面考；但它一出手就是 12 分，且与第 13 章共用同一张 A–G 图，第 5 大题四小问合计 20 分）

> **一句话**：最短路径在卷面上只有两副面孔——给你一张 7 点 11 边的图标好源点，让你按轮次把 `d` 和 `pred` 一格格填出来；或者给你一个空函数壳，让你 15 行内写完 Floyd 并报一句 $\Theta(V^3)$。

## 这个课题在考什么

23JA 第 5 大题 20 分，一张图连着问四件事：Dijkstra 填表 6 分、Floyd 实现 6 分、Kruskal 造树 6 分、Kruskal 复杂度 2 分。前两问归本章，后两问见[第 13 章](final-13-minimum-spanning-tree.md)。同一张图既考最小生成树又考最短路，是这门课出题的习惯——命题人只画一次图，两个课题各切一半，所以第 5 题的 20 分里你能拿多少，取决于你对这张图的邻接关系熟不熟。

填表题考的不是「Dijkstra 的思想」，是执行。7 个点 7 轮，每轮做且只做三件事：在没定型的点里挑 `d` 最小的、把它定型、松弛它的每条出边。`d` 是累积的，第 2 轮把 `B` 从 6 改成 3，后面 `E`、`F`、`G` 才跟着对；漏这一步，后三个数一起错。6 分的分配通常是表 4 分、最终的 `pred` 或路径 2 分。

Floyd 那问考两件事，各占一半：能不能在 15 行内写出三重循环（`k` 必须最外层），以及复杂度答不答得成 $\Theta(V^3)$。第二件是送分题，也是最容易送掉的题——题干写 in terms of $\lvert E\rvert$ and $\lvert V\rvert$，很多人就往 `E` 上靠，写出 $O(V^2E)$ 之类的答案。Floyd 的循环次数只由 `V` 决定，矩阵里有多少条边它根本不看。这张表同时查三件事：会不会从图上读邻接关系、会不会做松弛、能不能忍住不提前定型——第三件是分水岭：本题 $A\to B$ 直接是 6，可 $A\to C\to D\to B$ 只有 5，第 1 轮就把 `B` 划掉的人永远看不到这个 5。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| `Update the entries in the following table ... as the algorithm progresses` | 7 轮 $\times$ ($d$, $pred$) 全填对，还要看得出哪一轮改了谁 | 4 |
| `The initial values for the distances are given for you` | 认出 `A` 的两条出边已经松过，第 1 轮不再重复记 | — |
| 表头里的 `Predecessor vertex` 一列 | 每次 `d` 变小时同步改 `pred`；相等时不改 | 2 |
| `Implement the Floyd's algorithm ... less than 15 lines of code` | 三重循环 + 防溢出判断 | 4 |
| `analyze its time complexity in terms of ... big-O notion` | $\Theta(V^3)$，与 `E` 无关；空间 $\Theta(V^2)$ | 2 |
| `which algorithm would you use` / `the tightest bound`（扩展） | 按「单源/全源 + 有无负权 + 稠密/稀疏」三问选型 | 2–4 |
| `negative weight` / `negative cycle`（扩展） | Dijkstra 为何失效；Bellman-Ford 的 $V-1$ 轮与第 $V$ 轮检测 | 3–6 |

**与其它章节的接口**：图的两种存储（邻接矩阵、邻接表）和 BFS 见[第 12 章](final-12-graph-basics-and-traversal.md)，本章默认你已经会读邻接矩阵；同一张 A–G 图的 Kruskal 两问见[第 13 章](final-13-minimum-spanning-tree.md)；Dijkstra 的优先队列就是[第 07 章](final-07-heap-and-heapsort.md)的二叉堆；$\Theta(V^3)$ 与 $O(E\log V)$ 的推导口径见[第 01 章](final-01-complexity-and-recursion.md)；$G[i][j]$ 是[第 02 章](final-02-arrays-and-memory-layout.md)的二维数组。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 单源最短路（single-source shortest path, SSSP） | 求源点 `s` 到每个 `v` 的最小总权 $d[v]$ | 23JA 5(1) 的 `from vertex A to each of the other vertices` |
| 2 | 松弛（relaxation） | `if (d[u] + w(u,v) < d[v]) { d[v] = d[u] + w; pred[v] = u; }` | 填表题每轮真正在做的唯一动作 |
| 3 | 定型（settle） | 被选中后 `d` 不再改变，表格里划掉 | 7 个点各定型一次，共 7 轮 |
| 4 | Dijkstra 贪心 | 每轮取未定型点中 `d` 最小者，松弛其全部出边 | 23JA 5(1) 全题 |
| 5 | Dijkstra 的前提 | 所有边权 $\ge 0$，于是「出队即最终」 | 有负权就换 Bellman-Ford，见 §14.5 |
| 6 | 数组实现 | 每轮扫 V 个找最小 → $O(V^2)$ | 稠密图 / 邻接矩阵的默认写法 |
| 7 | 二叉堆实现 | 每点入队一次、每边可能一次减键 → $O((V+E)\log V)$ | 稀疏图的写法，见 §14.3 |
| 8 | 全源最短路（all-pairs, APSP） | 求每一对 $(i,j)$ 的最小总权 | 23JA 5(2) 的 `Floyd` |
| 9 | Floyd 递推 | $D(k)[i][j]=\min(D(k-1)[i][j],\,D(k-1)[i][k]+D(k-1)[k][j])$ | 三重循环里那句 `if` 的含义 |
| 10 | `k` 的位置 | 必须最外层；`k` 是「允许当中转点的集合」这一阶段 | 写错顺序要扣分，见 §14.2 |
| 11 | Floyd 复杂度 | 时间 $\Theta(V^3)$，空间 $\Theta(V^2)$（原地更新） | `analyze its time complexity` 的唯一正确答案 |
| 12 | 负权边（negative edge） | 边权可为负，最短路仍可能是简单路径 | Dijkstra 失效，Floyd 仍然可用 |
| 13 | 负环（negative cycle） | 环上权值和 $\lt 0$，绕一圈更小，可以无限绕 | 最短路无定义；Bellman-Ford 负责检测 |
| 14 | Bellman-Ford | 全部边松弛 $V-1$ 轮，$O(VE)$；第 $V$ 轮还能松弛 $\Rightarrow$ 负环 | 扩展题的唯一解法，见 §14.5 |
| 15 | `pred` 数组 / 最短路树 | $\mathrm{pred}[v]$ 是 `v` 在树上的父，从 `t` 回溯到 `s` 再反转 | `Predecessor vertex` 列；路径还原见 §14.4 |

**第一件：`d` 是上界，只会降不会升。** 初值是「目前已找到的最好答案」，不是最终答案。本题 `B` 初值 6，第 2 轮经 `C` 降到 3；只有「被选中定型」的点才冻结，没选中的随时可以改。把这条记反，就会在第 1 轮把 `B` 划掉，然后眼睁睁看着 3 出不来。

**第二件：`k` 在最外层不是风格问题，是状态定义。** $D(k)$ 表示「只允许 $1..k$ 这几个点当中转点时的最短路」。$k=1$ 时只能用 1 中转，$k=2$ 时能用 1、2，每加一个 `k` 就多拼一次「$i\to k\to j$」。放最内层，等于对每个 $(i,j)$ 只看一遍所有中转点，而那时 $D[i][k]$、$D[k][j]$ 自己还没算好——两段以上的中转必漏。

**第三件：负权毁掉的是贪心的前提，不是算法本身。** Dijkstra 认定「出队时 `d` 最小 $\Rightarrow$ 以后不可能更小」，理由是任何后续路径都得再往上加 $\ge 0$ 的边。有负边时，一条更长的前缀加一条负边可以更短：$A\to B$ 1、$A\to C$ 2、$C\to B$ $-3$，`B` 在 $d=1$ 时出队，`C` 出队后能把 `B` 改成 $-1$，可 `B` 已经定型，报出来的还是 1，真值是 $-1$。

**第四件：`pred` 有三个坑。** 只在 `d` 严格变小时改（用 $\le$ 会把答案改成另一条等权路径）；源点的 `pred` 记 `—` 或 `NIL`；最短路不唯一时，`pred` 也必须与你的表自洽——本题 $d[E]=8$ 有 `B`（$3+5$）和 `D`（$5+3$）两个来源，$d[D]=5$ 也有 `C`（$1+4$）和 `B`（$3+2$）两个来源，严格 $\lt$ 保留先到的那个，于是不同的表会导出不同的等权路径。

> **本章口诀**：非负单源 Dijkstra，每轮定型最小点；全源 Floyd 三重循环，`k` 死守最外层；有负权先想 Bellman-Ford，$V-1$ 轮后再扫一遍查负环。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 数点、数边，把邻接关系抄在图的旁边：`A–B 6、A–C 1、B–C 2、B–D 2、B–E 5、C–D 4、D–E 3、D–F 4、E–F 6、E–G 2、F–G 8`。抄错一条，整张表作废，这一步不省。
2. 读三个条件：单源还是全源、有没有负权、稠密还是稀疏。三者定算法（§14.3 的表）。
3. 画表：轮次一列、顶点各一列、`d` 与 `pred` 各一行，右上角留「本轮更新」一列。
4. 填初值：$d[s]=0$，`s` 的直接邻点填边权并写 `pred`，其余 $\infty$。**题面若已给出初值，照抄，别重算**——它等于「第 0 轮」，重算只会重复记一次。
5. 每轮三步：在未定型点里选 `d` 最小者 → 划掉它表示定型 → 把它的每条出边都试一次 $d[u]+w$，严格小于才改，改的同时改 `pred`。
6. 重复到全部定型（或无更新）。每轮必有且仅有一个点定型，否则图不连通。
7. 收尾两验：沿 `pred` 从终点回溯到源点，把路径上的边权加一遍，必须等于 $d[\text{终点}]$；再数一遍表的行数，等于顶点数。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| `Update the entries in the following table ... as the algorithm progresses` | 14.1 | 一行一轮，选最小、松弛、记更新 | §14.1 |
| `Implement the Floyd's algorithm ... less than 15 lines` | 14.2 | `k` 最外层，原地改矩阵，$\Theta(V^3)$ | §14.2 |
| `which algorithm would you use` / `the tightest bound` | 14.3 | 非负单源 Dijkstra、全源 Floyd、负权 Bellman-Ford | §14.3 |
| `predecessor vertex` / `give the shortest path from A to G` | 14.4 | 从终点沿 `pred` 回溯，收集完再反转 | §14.4 |
| `negative weight` / `negative cycle` / `Bellman-Ford` | 14.5 | $V-1$ 轮松弛，第 $V$ 轮还能松弛就是负环 | §14.5 |

## 题型 14.1 Dijkstra 逐行填表

### 识别特征

- 题干是 `Update the entries in the following table to indicate the current shortest known distance and predecessor vertex ... as the algorithm progresses`，下面跟一张「Vertex / D / Predecessor vertex」的空表。
- 给一张带权无向图（本章是 A–G 共 7 点 10 边），源点固定，且**初值已经替你填好**（23JA 是 $A=0$、$B=6$、$C=1$，其余 $\infty$）。
- 括号里常带 `Cross out the old entries when you add new ones`——要的是「旧值被新值取代」的过程，用逐行新表实现即可。6 分：表 4 分、`pred` 或路径 2 分。

### 原题

> **来源**：23JA 5(1)（6 分）· PDF p6

```text
5. [20 marks] Consider a weighted undirected graph, which is shown as below, where
each edge carries a weight denoting the distance between two nodes.

1) [6 marks] We want to use Dijkstra's algorithm to determine the shortest path from
vertex A to each of the other vertices. Update the entries in the following table to
indicate the current shortest known distance and predecessor vertex on the path from
vertex A to each vertex as the algorithm progresses. (Cross out the old entries when you
add new ones.). The initial values for the distances are given for you.
```

题面给的填表骨架（照抄到答题纸，右边自己加一列「轮次」）：

| Vertex | D (distance from vertex A) | Predecessor vertex |
|---|---|---|
| A | 0 | |
| B | 6 | |
| C | 1 | |
| D | $\infty$ | |
| E | $\infty$ | |
| F | $\infty$ | |
| G | $\infty$ | |

![A–G 加权无向图](img/ch14-23ja-q5-graph.png)

*图 14-1　23JA 5 的图：7 个顶点、10 条边——A–B 6、A–C 1、B–D 2、B–E 5、C–D 2、D–E 3、D–F 4、E–F 6、E–G 2、F–G 8。注意**没有 B–C 边**，中间那个「2」是 B–D 与 C–D 两条边各自的标号；第 5 大题的 Dijkstra（5(1)）与 Kruskal（5(3)）两问共用这张图。*

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

Final distances: $d(A)=0, d(B)=5, d(C)=1, d(D)=3, d(E)=6, d(F)=7, d(G)=8$.
Predecessors: $\mathrm{pred}(B)=D, \mathrm{pred}(C)=A, \mathrm{pred}(D)=C, \mathrm{pred}(E)=D, \mathrm{pred}(F)=D, \mathrm{pred}(G)=E$; $\mathrm{pred}(A)=\text{—}$.

| 轮次 | 选中（定型） | A | B | C | D | E | F | G | 本轮更新（新值 / 新 pred） |
|---|---|---|---|---|---|---|---|---|---|
| 0 | （初值） | 0 | 6 | 1 | $\infty$ | $\infty$ | $\infty$ | $\infty$ | 题面已给；等价于已松弛 A 的两条出边（$B\leftarrow A$、$C\leftarrow A$） |
| 1 | A | 0 | 6 | 1 | $\infty$ | $\infty$ | $\infty$ | $\infty$ | 无（A 的边已在初值里） |
| 2 | C | 0 | 6 | 1 | **3** | $\infty$ | $\infty$ | $\infty$ | D: $\infty\to 3$（pred C，$1+2$） |
| 3 | D | 0 | **5** | 1 | 3 | **6** | **7** | $\infty$ | B: $6\to 5$（pred D，$3+2$）；E: $\infty\to 6$（$3+3$）；F: $\infty\to 7$（$3+4$） |
| 4 | B | 0 | 5 | 1 | 3 | 6 | 7 | $\infty$ | 无（E: $5+5=10\gt 6$，不改；A 已定型） |
| 5 | E | 0 | 5 | 1 | 3 | 6 | 7 | **8** | G: $\infty\to 8$（pred E，$6+2$）；F: $6+6=12\gt 7$，不改 |
| 6 | F | 0 | 5 | 1 | 3 | 6 | 7 | 8 | 无（G: $7+8=15\gt 8$） |
| 7 | G | 0 | 5 | 1 | 3 | 6 | 7 | 8 | 无 |

| 顶点 | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| `d` | 0 | 5 | 1 | 3 | 6 | 7 | 8 |
| `pred` | — | D | A | C | D | D | E |

**最容易漏的一次更新**：$A\to B$ 直接是 6，但 $A\to C\to D\to B$ 只要 $1+2+2=5$。第 1 轮若因为「B 已经有 6」就把 B 划掉，B 这一列会一直停在 6，最终 $d(B)$、$\mathrm{pred}(B)$ 与 $A\to B$ 的最短路径全错（其余点的 `d` 碰巧不受影响，更容易让人以为没事）。这一格是整题的第一个判卷点。

**从 `A` 到 `G` 的最短路**：沿上表的 `pred` 回溯，得 $A\to C\to D\to E\to G$，权 $1+2+3+2 = 8$，与 $d[G]=8$ 相等。

> **注（本题没有并列）**：7 个点的 `d` 严格互不相同地递增（$A\ 0\to C\ 1\to D\ 3\to B\ 5\to E\ 6\to F\ 7\to G\ 8$），每个可被松弛的点只有一个来源，`pred` 与路径都唯一，不存在「同权路径写哪条都对」的情形。若考卷把某条边权改动导致并列，规则仍是**严格 $\lt$ 保留先到者**，并让 `pred` 与写出的路径自洽。

### 解题步骤

1. 先抄边再画表。把 10 条边读成 `A–B 6、A–C 1、B–D 2、B–E 5、C–D 2、D–E 3、D–F 4、E–F 6、E–G 2、F–G 8` 写在草稿最上面；逐点核对度数（A 2、B 3、C 2、D 4、E 4、F 3、G 2，总和 $2\times10$），表取「轮次、选中、A–G、本轮更新」，1 行初值 + 7 轮 = 8 行。
2. 填初值，照抄题面：$A=0$、$B=6$、$C=1$、$D=E=F=G=\infty$，`pred` 只填 $\mathrm{pred}(B)=A$、$\mathrm{pred}(C)=A$。题面已经替你把 A 的两条出边松过了，别重算。
3. 第 1 轮选 `A`（$d=0$）：两条出边的松弛结果就是初值，本轮记「无」，把 A 划掉表示定型。
4. 第 2 轮在 $\{B\ 6,\ C\ 1,\ D\ \infty,\ E\ \infty,\ F\ \infty,\ G\ \infty\}$ 里选 `C`（1）：$D=\min(\infty, 1+2)=3$（pred C）；`A` 已定型跳过；C 只有 A、D 两个邻点。
5. 第 3 轮选 `D`（3）：$B=\min(6, 3+2)=5$（pred D）、$E=\min(\infty, 3+3)=6$（pred D）、$F=\min(\infty, 3+4)=7$（pred D）；本轮一次改三格，是全题信息量最大的一轮。
6. 第 4 轮选 `B`（5）：$E=\min(6, 5+5)=10$ 不严格小于，**不改**；`A` 已定型跳过。
7. 第 5 轮选 `E`（6）：$G=\min(\infty, 6+2)=8$（pred E）；$F=\min(7, 6+6)=12$，不改。
8. 第 6、7 轮选 `F`（7）、`G`（8），$F\to G$ 给 $15\gt 8$，两轮都记「无」；收尾沿 `pred` 从 G 回溯，边权加起来必须等于 8。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 第 2 轮 $D:\ \infty\to 3$，pred C | 松弛：$d[C]+w(C,D)=1+2=3$ | D 有三条入边（C–D、B–D、D–E、D–F），最早给值的一定是已定型点 C |
| 第 3 轮 $B:\ 6\to 5$，pred D | $d[D]+w(D,B)=3+2=5\lt 6$ | 直接边 `A–B=6` 不是最短，绕 C、D 少 1；这一格是全题第一个判分点 |
| 第 4 轮 `E` 仍是 6 | $d[B]+w(B,E)=5+5=10$，不严格小于 6，按 $\lt$ 不更新 | 若用 $\le$，$\mathrm{pred}[E]$ 会被改成 B，距离不变但路径变成 $A\to C\to D\to B\to E\to G$，与标准答案不同 |
| 第 5 轮 $G=8$ | $d[E]+w(E,G)=6+2=8$；经 F 要 $7+8=15$ | E 定型时 6 已是最小，G 不会再有更小的来路 |
| 路径权值 $1+2+3+2=8$ | 最短路树上每条根到叶路径的边权和等于该点的 `d` | 若不等于 $d[G]$，说明 `pred` 与 `d` 没同步，必须回头改 |

> **验证**：`d` 与 `pred` 两行与 `_final_work/answers/ch14.md` 的已核对表逐项一致；`_final_work/verify/ch11-14-graph.py` 里的 `dijkstra()` 用同一组 10 条边重跑，输出 `0/5/1/3/6/7/8`，与上表相同。另做三项自检：每个点的 `d` 都能由 `pred` 链的边权和复现（$C:1$、$D:1+2=3$、$B:1+2+2=5$、$E:1+2+3=6$、$F:1+2+4=7$、$G:1+2+3+2=8$）；7 轮恰好把 7 个点各定型一次；`d` 沿 `pred` 链严格递减，故不会成环。

### 易错点

1. **漏掉 B 的更新**（B 一路写 6）：B 的 5 变成 6，$\mathrm{pred}(B)$ 停在 A，$d(B)$ 与 $A\to B$ 的路径全错。防法：每选一个点就把它的每条边算一次 $d[u]+w$ 与表比，别凭印象跳过。
2. **提前定型**：第 1 轮看到 $B=6$ 就划掉。防法：只有被选中的点才划掉，其余随时可改；本题 B 的 5 是在第 3 轮才出现的。
3. **松弛方向搞反**：无向图每条边两个方向都要试，$d[D]+w(D,C)$ 也要与 $d[C]$ 比一次；有向图只试出边。
4. **相等时乱改 `pred`**：若某处 $d[u]+w$ 恰等于表里的值，仍按 $\lt$ 处理、不改 `pred`，保证与标准答案的前驱列一致（本题 E 的 $10\gt 6$、F 的 $12\gt 7$ 都是「不严格小于」的情形）。
5. **$\infty$ 参与加法**：纸上把 $\infty+4$ 写成 4 或 0。防法：$\infty$ 加任何数仍是 $\infty$；代码里要 `if (d[u] != INF)` 挡溢出。
6. **只写最终值**：题面要 `as the algorithm progresses`，只给一列终值最多拿一半分。防法：一行一轮，改过的格子写「旧→新」。

### 变体

- **换源点**：把 A 换成 D。初值变成 $D=0$、$B=2$、$C=2$、$E=3$、$F=4$，其余 $\infty$；七轮后 $d = A\ 3,\ B\ 2,\ C\ 2,\ D\ 0,\ E\ 3,\ F\ 4,\ G\ 5$（A 经 C 得 3，G 经 E 得 5），流程一字不改。
- **换成有向图**：只保留箭头方向，出边集变小，可能出现不可达点（`d` 停在 $\infty$）。此时「7 轮」不成立，轮数 = 可达点数，`pred` 留空。
- **加一问「写代码」**：补 $O(V^2)$ 数组版或 $O(E\log V)$ 堆版，模板见 §14.3 的选型表。
- **加一问「复杂度」**：邻接矩阵 $O(V^2)$；邻接表 + 二叉堆 $O((V+E)\log V)$。
- **加一问「路径」**：多给 1–2 分，要求从 `pred` 回溯并写出权值和，见 §14.4。
- **缩成 5 个点**：轮数变 5，判分点仍是「有没有一条绕路更短的边」——出题人换图不换套路。

## 题型 14.2 Floyd 实现与复杂度

### 识别特征

- 题干是 Implement the Floyd's algorithm and analyze its time complexity in terms of $\lvert E\rvert$ and $\lvert V\rvert$ in big-O notion，下面跟一个空函数壳和两行注释。
- 注释里两个信息必须读到：`//Assuming the graph G is using the adjacency matrix representation`（所以是 $G[i][j]$，不是邻接表）、`//You implementation should be less than 15 lines of code`（写长要扣分）。
- 不问某一对点的距离，只要算法本身 + 复杂度。看到 `Implement` + `time complexity` 同时出现就归本节；6 分：代码 4 分、复杂度 2 分。

### 原题

> **来源**：23JA 5(2)（6 分）· PDF p6

```text
2) [6 marks] Implement the Floyd's algorithm and analyze its time complexity in terms
of |E| and |V| in big-O notion.

//Assuming the graph G is using the adjacency matrix representation
//You implementation should be less than 15 lines of code.
void Floyd(int [][] G, int N) {

}
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

```java
void Floyd(int[][] G, int N) {
    for (int k = 0; k < N; k++)                      // 中转点：必须最外层
        for (int i = 0; i < N; i++)
            for (int j = 0; j < N; j++)
                if (G[i][k] != INF && G[k][j] != INF
                        && G[i][k] + G[k][j] < G[i][j])
                    G[i][j] = G[i][k] + G[k][j];
}
```

`INF` 是不可达的哨兵（`Integer.MAX_VALUE` 或 $10^9$）。**Time**: $\Theta(V^3)$ — three nested loops, each running $N=\lvert V\rvert$ times; the running time does not depend on $\lvert E\rvert$ at all. **Space**: $\Theta(V^2)$, the matrix itself, updated in place.

### 解题步骤

1. 先写三层循环的骨架，顺序 $k\to i\to j$，缩进 4 空格。这一步值 2 分，`k` 的位置是唯一采分点。
2. 内层判断分两段写：先 `G[i][k] != INF && G[k][j] != INF`（挡溢出），再 `G[i][k] + G[k][j] < G[i][j]`。
3. 赋值 `G[i][j] = G[i][k] + G[k][j];`，原地改矩阵，不另开数组；加一行注释说明 `k` 是「允许的中转点」。
4. 写复杂度：时间 $\Theta(V^3)$、空间 $\Theta(V^2)$，并补一句「与 `E` 无关」——题干既然提了 $\lvert E\rvert$，就要正面回答为什么不出现 `E`。
5. 数行数：方法体 5 行 + 签名 + 收尾 = 7 行，远低于 15 行上限。注释不算行数也够用。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `for (int k ...)` 在最外层 | $D(k)$ 的定义：只允许 $1..k$ 当中转点，每加一个 `k` 就把 $i\to k\to j$ 两段拼一次 | `k` 进内层时 $G[i][k]$、$G[k][j]$ 自己还没算好，两段以上的中转必漏（见下段反例） |
| `if (G[i][k] != INF && G[k][j] != INF)` | 哨兵取 `Integer.MAX_VALUE` 时，两个 $\infty$ 相加溢出成负数，$\lt G[i][j]$ 会成立，把不可达写成负距离 | 也可以把哨兵取 $10^9$（加两次不溢出），但判空更稳，且不依赖数值大小 |
| $G[i][j]=G[i][k]+G[k][j]$ 原地改 | 固定 `k` 时第 `k` 行、第 `k` 列不会变，原地写不会污染本轮要用的值 | 开三维 $D[k][i][j]$ 要多 $\Theta(V^3)$ 空间，本题只要答案不要过程 |
| $\Theta(V^3)$ 且不出现 `E` | 三重循环各跑 $N$ 次，共 $N^3$ 次；邻接矩阵里非 $\infty$ 的格子有多少，循环一次不少 | 写成 $O(V^2E)$ 是「每个点跑一次 Bellman-Ford」的口径，不是 Floyd |

**为什么 `k` 不能进内层**：4 点图 $1\to 2$、$2\to 3$、$3\to 4$ 各权 1，正确答案 $d[1][4]=3$。`k` 最外层时 $k=2$ 先得 $d[1][3]=2$，$k=3$ 再得 $3$；若 `k` 进内层，算 $i=1$ 时 $d[2][4]$ 还是 $\infty$，$1+\infty$ 不成立，$d[1][4]$ 就停在 $\infty$。

> **验证**：与 `_final_work/answers/ch14.md` 的代码逻辑一致（本版补了 `!= INF` 判空，其余不变）；次数直接数循环：$V=7$ 时 $7^3=343$ 次，与本题 $E=11$ 无关，这就是「复杂度不出现 `E`」的实证。

### 易错点

1. **`k` 写进最内层**（`for i, for j, for k`）→ 代码看着像 Floyd，长路径全漏。防法：写完先念一遍「k 是最外层」，再检查缩进层级。
2. **不防溢出** → $\mathrm{INF}+\mathrm{INF}$ 变负数，不可达点变成负距离，整张矩阵被污染，而且错得很隐蔽。防法：判断里先写 `!= INF`。
3. **复杂度答 $O(V^2E)$ 或 $O(E^3)$** → 0 分。Floyd 只枚举 $(i,k,j)$ 三元组，与边数无关，答案是 $\Theta(V^3)$。
4. **新开 $\mathrm{dist}[N][N]$ 又忘了初始化** → 全是 0，最后整张表 0。防法：原地改 `G`，不改结构。
5. **行数超限**：用 `Math.min` 再拆 if-else、加一堆空行，写到 20 行。判分看「三重循环在不在」，注释点到为止。

### 变体

- **要求打印路径** → 加一张 $\mathrm{next}[i][j]$，初始 $\mathrm{next}[i][j]=j$，更新时 $\mathrm{next}[i][j]=\mathrm{next}[i][k]$，输出时 $u=\mathrm{next}[u][v]$ 跳着走。
- **只求可达性（传递闭包）** → $+$ 换 $\land$、$\min$ 换 $\lor$，变成 Warshall，仍是 $\Theta(V^3)$。
- **图用邻接表给** → Floyd 仍 $\Theta(V^3)$（先转矩阵 $O(V^2+E)$）；若问「稀疏图全源怎么办」，答「每个点跑一次 Dijkstra，$O(V\cdot E\log V)$」。
- **加一问「负权能不能用」** → 能，只要没有负环；有负环时 $G[i][i]\lt 0$，见 §14.5。

## 题型 14.3 单源还是全源：算法选型与复杂度对表（扩展题型 · 无真题）

> **说明**：扩展，本课 11 套未直接考。23JA 5(1)(2) 只考「按算法执行」，没考「选哪个算法」；但同一份卷子的 5(4) 用 `the tightest bound` 追问过 Kruskal 的复杂度，说明命题人习惯在实现题后追一问量级。这一节按那个口径准备，题面自拟。

### 识别特征

- 题干出现 `Which algorithm would you use and why`、the tightest bound in terms of $\lvert E\rvert$ and $\lvert V\rvert$、`is Dijkstra still correct if some edges are negative`。
- 给的条件通常是三组：单源/全源、有无负权、稠密/稀疏（或直接给 `V`、`E` 的量级）。
- 2–4 分，只要求「算法名 + 复杂度 + 一句理由」，不要求代码。

### 原题

> **来源**：本章无对应真题（自拟例题，非真题）

**自拟例题**：For each setting below, name the algorithm you would use and give the tightest bound in terms of $\lvert E\rvert$ and $\lvert V\rvert$. (a) single source, non-negative weights, sparse graph; (b) single source, one negative edge, no negative cycle; (c) all pairs, dense graph, $V=200$; (d) single source in a DAG.

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

(a) Dijkstra with a binary heap: $O((V+E)\log V)$, i.e. $O(E\log V)$ on a connected sparse graph. (b) Bellman-Ford: $O(VE)$; Dijkstra is not correct with negative edges.
(c) Floyd–Warshall: $\Theta(V^3)=8\times 10^6$ for $V=200$; $V$ separate Dijkstras cost $V\cdot E\log V\approx 3\times 10^7$ here. (d) Topological order + one relaxation pass over the edges: $\Theta(V+E)$.

| 条件 | 算法 | 时间 | 空间 | 一句话理由 |
|---|---|---|---|---|
| 单源、权非负、稀疏 | Dijkstra + 二叉堆 | $O((V+E)\log V)$ | $O(V+E)$ | 取最小用堆，每次 $O(\log V)$ |
| 单源、权非负、稠密 | Dijkstra + 数组扫最小 | $O(V^2)$ | $O(V^2)$ | $E\approx V^2$ 时 $\log V$ 因子不划算 |
| 单源、有负权、无负环 | Bellman-Ford | $O(VE)$ | $O(V+E)$ | 允许反复修正，$V-1$ 轮收敛 |
| 单源、DAG | 拓扑序 + 松弛 | $\Theta(V+E)$ | $O(V+E)$ | 每个点只处理一次，负边无害 |
| 全源、稠密 / $V$ 小 | Floyd | $\Theta(V^3)$ | $\Theta(V^2)$ | 三重循环常数小，代码 7 行 |
| 全源、稀疏、权非负 | $V$ 次 Dijkstra | $O(V\cdot E\log V)$ | $O(V+E)$ | 比 $V^3$ 少一个 $V/\log V$ |
| 全源、有负权 | Floyd，或 Johnson | $\Theta(V^3)$ / $O(VE+V\cdot E\log V)$ | $\Theta(V^2)$ / $O(V+E)$ | 稠密用 Floyd，稀疏用 Johnson 重赋权 |

**数组版还是堆版**：$O(V^2)$ 与 $O((V+E)\log V)$ 的分界在 $E\log V\approx V^2$，即 $E\lt V^2/\log V$。本题 $V=7$、$E=11$，数组版 49 次、堆版约 $11\times 2.8\approx 31$ 次，差得不多；$V=10^4$ 的稀疏图（$E=10^5$）就是 $1.3\times 10^6$ 对 $10^8$，差两个数量级。

### 解题步骤

1. 圈出三个词：single source / all pairs、negative、dense or sparse（或直接看 `V`、`E` 的量级）。
2. 有负权：单源 → Bellman-Ford；全源 → Floyd（无负环）或 Johnson。
3. 无负权：单源 → Dijkstra；全源 $E\approx V^2$ 用 Floyd，$E\approx V$ 用 $V$ 次 Dijkstra；DAG 一律拓扑序 + 松弛，$\Theta(V+E)$。
4. 复杂度给最紧界并点明用的结构（数组 / 二叉堆 / 斐波那契堆），再补一句「另一个为什么不行」——这句决定 4 分里的满分。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| (a) $O(E\log V)$ | 每点入堆一次、每边可能一次减键，合计 $O((V+E)\log V)$ | 写 $O(V^2)$ 不算错但不紧，题干要 `tightest bound` |
| (b) Bellman-Ford $O(VE)$ | 有负边时「出队即定型」不成立 | 用 Dijkstra 会给出偏大的 `d`，而且它自己察觉不到 |
| (c) $V^3=8\times 10^6$ | $V=200$ 时三重循环只有 8 百万次，常数还小 | $V$ 次 Dijkstra 要 $200\times 19900\times 7.6\approx 3\times 10^7$，慢 4 倍 |
| (d) $\Theta(V+E)$ | 拓扑序保证每个点被处理时，它的所有前驱都已定型 | 用 Dijkstra 是 $O(E\log V)$，白多一个 $\log$ |

> **验证**：全部按公式代数字核对。(c) $V=200$、$E=V(V-1)/2=19900$：$V^3=8.0\times 10^6$，$V\cdot E\cdot\log_2 V\approx 200\times 19900\times 7.64\approx 3.0\times 10^7$。(a) $V=10^4$、$E=10^5$：$E\log V\approx 1.3\times 10^6$，远小于 $V^2=10^8$，所以稀疏图必须用堆，不能用数组扫。

### 易错点

1. **见「最短路」就写 Dijkstra**，不看负权 → 有负边时答案直接错。防法：动笔前先扫一遍边权符号。
2. **复杂度与实现自相矛盾**：说用堆却写 $O(V^2)$；或把 $O(VE)$ 写成 $O(V^2)$（只有完全图两者才相等）。防法：先定结构再写界，`E` 留在式子里。
3. **全源一律 Floyd**：$V=10^4$ 的稀疏图 $V^3=10^{12}$，直接不可行。防法：先比 `E` 与 $V^2$。
4. **DAG 还用 Dijkstra**：能算对，但白丢一个 $\log$ 的分。防法：看到「无环」「拓扑序」就换算法。

### 变体

- **加一句「图可能不连通」** → 复杂度不变，但要说明不可达点 $d=\infty$，Floyd 矩阵里对应项仍是 `INF`。
- **问「斐波那契堆能到多少」** → $O(E+V\log V)$，比二叉堆少一个 $\log$ 在 `E` 上。
- **只求 `s` 到 `t` 一条** → 仍是单源算法，不能只跑一半；A* 需要启发式，本课不考。
- **边权是 $\le W$ 的整数** → Dial 算法（桶），$O(E+VW)$。

## 题型 14.4 pred 数组与路径还原（扩展题型 · 无真题）

> **说明**：扩展，本课 11 套未单独考「打印路径」。但 23JA 5(1) 的表里就有 `Predecessor vertex` 一整列（6 分里至少 2 分），会填 `pred` 不等于会还原路径；这一节把两者接上，例题用的就是那张表的答案。

### 识别特征

- 题干出现 `predecessor`、`print the shortest path from A to G`、`give the sequence of vertices on the path`。
- 可能只给 `d` 与 `pred` 两行让你写路径，也可能在代码里加一句 `set the predecessor`；1–2 分一问，问「所有最短路」时升到 3 分。

### 原题

> **来源**：本章无对应真题（自拟例题，非真题）

**自拟例题**：Using the predecessor array obtained in 23JA 5(1), (i) write the shortest path from A to G and its total weight; (ii) give pseudocode that prints the path from `s` to any vertex `t`; (iii) state the time to print all $V$ paths.

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

(i) `pred`: $B\leftarrow D,\ C\leftarrow A,\ D\leftarrow C,\ E\leftarrow D,\ F\leftarrow D,\ G\leftarrow E$, $\mathrm{pred}(A)=\text{—}$. Backtracking from $G$ gives $G\leftarrow E\leftarrow D\leftarrow C\leftarrow A$, i.e. $A\to C\to D\to E\to G$, weight $1+2+3+2=8=d[G]$.

(ii)

```text
PRINT-PATH(pred, s, t)
    if t == s
        print s
    else if pred[t] == NIL
        print "no path"
    else
        PRINT-PATH(pred, s, pred[t])
        print t
```

(iii) $O(V)$ per path (at most $V-1$ edges, then reverse), $O(V^2)$ for all $V$ paths, $O(V)$ extra space.

| 步 | 当前点 | `d` | `pred` | 已收集（从 G 往前） |
|---|---|---|---|---|
| 1 | G | 8 | E | G |
| 2 | E | 6 | D | G, E |
| 3 | D | 3 | C | G, E, D |
| 4 | C | 1 | A | G, E, D, C |
| 5 | A | 0 | —（源点，停） | G, E, D, C, A |

反转得 $A\to C\to D\to E\to G$；权值 $1+2+3+2=8$，与 $d[G]$ 相等，说明 `pred` 与 `d` 自洽。

**本题没有并列点**：`d` 沿 $A\ 0\to C\ 1\to D\ 3\to B\ 5\to E\ 6\to F\ 7\to G\ 8$ 严格递增，每个点只有一个松弛来源（`B` 只能从 `D` 得 5，`A–B` 的 6 和 `B–E` 的回代都不更小；`E` 只能从 `D` 得 6，`B` 给的是 10），所以 `pred` 与路径唯一。换成有并列的图时，规则是严格 $\lt$ 保留先到者，再让 `pred` 与路径自洽——这是 §14.1 复盘里那条「相等时不改 `pred`」的同一个约定。

### 解题步骤

1. 先确认 `pred` 的口径：$\mathrm{pred}[v]$ 是「路径上 $v$ 的前一个点」；有的教材存 `next`，看清列名再动手。
2. 从 `t` 出发反复 $v=\mathrm{pred}[v]$ 压栈，直到 `v == s`；中途遇 `NIL` 且不是 `s` → 不可达，输出 `no path`（此时 $d[t]=\infty$）。
3. 出栈（或反转数组）得 $s\to t$ 的正向顺序，把相邻边权相加，必须等于 $d[t]$。
4. 若题目要「所有最短路」：松弛时把 `==` 的前驱也收集起来，得到一张 DAG，再 DFS 枚举。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 回溯结果 $A\to C\to D\to E\to G$ | `pred` 指向前驱，必须反向收集再反转 | 用 `next` 表可以正向走，但填表题给的列名是 predecessor |
| 权值 $1+2+3+2=8$ | 最短路树上每条根到叶路径的边权和等于该点的 `d` | 若不等，说明 `pred` 与 `d` 不同步，必须回头改表 |
| $d(E)=6$ 只有一个来源 `D` | $d[D]+w(D,E)=3+3=6$；`B` 给的是 $5+5=10$ | 有并列时用严格 $\lt$ 保留先到者；本题无并列，不必纠结 |
| 一条路径 $O(V)$ | 简单路径最多 $V-1$ 条边；`d` 沿 `pred` 严格递减，所以不会成环 | 若 `pred` 成环，一定是把前驱写反了 |

> **验证**：`pred` 行与 `_final_work/answers/ch14.md` 一致；回溯链的边权和 $1+2+3+2=8$ 等于 $d[G]=8$；另做交叉检查：$A\to C\to D\to F\to G$ 是 $1+2+4+8=15$、$A\to B$ 直连 6 大于 $d(B)=5$，都不比表里的值更小，说明 `d` 行没有漏更新。

### 易错点

1. **方向搞反**：把 `pred` 当 `next` 用，或忘了反转，写出 `G, E, B, C, A`。防法：先看列名是 `Predecessor` 还是 `next`；用栈，写完从 `A` 往 `G` 念一遍。
2. **路径权值与 `d` 不符还照抄** → 说明 `pred` 漏更新。防法：收尾必做「加一遍边权」。
3. **不核对 `pred` 与路径是否自洽** → 表里 $\mathrm{pred}[B]=D$、路径却写成 $A\to B\to\cdots$，两处打架照样扣分。防法：写完路径逐个点对 `pred` 念一遍，边权和必须等于 $d[t]$。
4. **不可达时死循环**（`pred` 指回自己）→ 防法：循环上限 $V$ 次，或先判 `pred[t] == NIL`。
5. **只写路径不写权值** → 漏掉可以自查的那一步，也常是 1 分的采分点。

### 变体

- **给 `next` 表**（Floyd 版 $\mathrm{next}[i][j]$ $=$ $i$ 到 $j$ 路径上的下一个点）→ 正向跳：$u=\mathrm{next}[u][v]$，不用反转。
- **问「所有最短路」** → 松弛时用 `==` 收集前驱集合，得到 DAG，DFS 枚举，代价与输出规模成正比。
- **问「经过指定点 $x$」** → 拆成 $s\to x$ 与 $x\to t$ 两段，各自回溯后拼接。
- **问「路径上有几条边」** → 回溯时计数，即 `pred` 链长度 $-1$；本题 $A\to C\to D\to E\to G$ 是 4 条边。

## 题型 14.5 负权、负环与 Bellman-Ford（扩展题型 · 无真题）

> **说明**：扩展，本课 11 套未直接考负权。写这一节是因为 23JA 5(1) 的 Dijkstra 有个隐含前提（权非负），而 Bellman-Ford 与负环检测是同一课题的下一层。若卷子把某条边改成负数，本节就是那道题的答案。

### 识别特征

- 题干出现 `negative weight`、`negative cycle`、`Bellman-Ford`、`is Dijkstra still correct if some edges have negative weights`。
- 两种问法：给一张含负边的图问「Dijkstra 会错在哪、错成多少」；或让你写 $V-1$ 轮松弛并判断负环。3–6 分，问「为什么是 $V-1$ 轮」多半值 2 分。

### 原题

> **来源**：本章无对应真题（自拟例题，非真题）

**自拟例题**：(a) Run Dijkstra on the graph $A\to B\ (1)$, $A\to C\ (2)$, $C\to B\ (-3)$ and show where it fails. (b) Implement Bellman-Ford for a single source `s` and explain why $V-1$ rounds suffice. (c) How do you detect a negative cycle?

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

(a) Dijkstra settles `B` at $d=1$ before `C` at $d=2$. `C` then relaxes `B` to $2+(-3)=-1$, but `B` is already settled, so the reported distance stays 1. The true distance is $-1$, via $A\to C\to B$.

(b)

```java
boolean bellmanFord(int V, int E, int[][] edges, int s, int[] d) {
    for (int i = 0; i < V; i++) d[i] = INF;
    d[s] = 0;
    for (int round = 1; round <= V - 1; round++)          // 最多 V−1 条边
        for (int e = 0; e < E; e++) {
            int u = edges[e][0], v = edges[e][1], w = edges[e][2];
            if (d[u] != INF && d[u] + w < d[v])
                d[v] = d[u] + w;
        }
    for (int e = 0; e < E; e++)                            // 第 V 轮：只查不改
        if (d[edges[e][0]] != INF
                && d[edges[e][0]] + edges[e][2] < d[edges[e][1]])
            return false;                                   // 还能松弛 ⇒ 负环
    return true;
}
```

Why $V-1$: after round $r$, every shortest path that uses at most $r$ edges is correct (induction on $r$). A shortest path in a graph without a negative cycle can be taken simple, so it has at most $V-1$ edges.

(c) Run one extra round; if any edge can still be relaxed, there is a negative cycle reachable from `s`.

| | Dijkstra | Bellman-Ford |
|---|---|---|
| 前提 | 所有边权 $\ge 0$ | 允许负边，不允许负环 |
| 每轮动作 | 选 `d` 最小的未定点，定型，松弛其出边 | 把所有边都松一遍，不管定没定型 |
| 轮数 | $V$ 轮（每轮定型一个点） | $V-1$ 轮（每轮多允许一条边） |
| 复杂度 | $O(V^2)$ 或 $O((V+E)\log V)$ | $O(VE)$ |
| 负环 | 检测不了 | 第 $V$ 轮还能松弛即是 |

### 解题步骤

1. 先扫边权：出现负数，把 Dijkstra 划掉，写 Bellman-Ford。
2. 初始化 $d[s]=0$，其余 `INF`；外层 $V-1$ 轮，内层把每条边松一次，顺序无所谓（这里不看排序）。
3. 每轮记一行 `d`；某轮完全没有更新即可提前停（已收敛）。
4. 第 $V$ 轮只查不改：还能松弛 → 有负环，报 `false`，从该边两端沿 `pred` 回溯即可截出环路；否则 `true`。
5. 复杂度写 $O(VE)$；全源 + 负权写 Floyd $\Theta(V^3)$ 或 Johnson $O(VE+V\cdot E\log V)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `B` 被定型在 $d=1$ | Dijkstra 的「出队即最终」依赖「后续路径只加非负权」 | 有负边时前提破了，只能用「反复修正」的 Bellman-Ford |
| $V-1$ 轮 | 第 $r$ 轮结束时，所有 $\le r$ 条边的最短路都算对；简单路径 $\le V-1$ 条边 | 跑 $V$ 轮不算错，但多出的那一轮按定义只能用来查负环 |
| 第 $V$ 轮还能松弛 $\Rightarrow$ 负环 | 若最短路存在，$V-1$ 轮后必然稳定；不稳定说明能无限变小 | 也可以数「某点被更新 $\ge V$ 次」，本质是同一件事 |
| $O(VE)$ | 外层 $V-1$ 轮 $\times$ 内层 $E$ 条边，没有堆、没有排序 | 写成 $O(V^2)$ 只在完全图成立；写成 $O(E)$ 是漏了轮数 |

> **验证**：手算 (a)：$d[A]=0$ → 松出 $d[B]=1$、$d[C]=2$ → 选 $B(1)$（无出边）→ 选 $C(2)$ → 松 $B$ 得 $-1$ 但 $B$ 已定型 → 报 $1$，而枚举 $A\to C\to B=2-3=-1$ 是真值。负环例子 $B\to C\ (-2)$、$C\to B\ (1)$：环和 $-1\lt 0$，$V-1$ 轮之后必仍能松弛，故第 $V$ 轮返回 `false`；同一张图用 Floyd 会在对角线上给出 $G[B][B]\lt 0$。

### 易错点

1. **有负边还用 Dijkstra，或把「有负边」当成「有负环」**：前者结果偏大且无法自查，后者误判无解——有负边仍可能有最短路，只有环和为负才无解。防法：先扫权值符号，再找和为负的环。
2. **Bellman-Ford 只跑 1 轮** → 长路径算不到。防法：轮数写死 $V-1$；手算时列 $V-1$ 行表。
3. **负环检测漏了 `d[u] != INF`** → 不可达点的 `INF` 加负数被当成一次松弛，误报负环。防法：先判可达。
4. **复杂度写成 $O(V^2)$ 或 $O(E)$** → 分别是完全图与「只扫一遍」的错觉。防法：`V` 与 `E` 都留在式子里。

### 变体

- **DAG 上有负边** → 拓扑序 + 一遍松弛，$\Theta(V+E)$，负边完全无害（无环即无负环）。
- **不知道从哪个点出发检测负环** → 加虚拟源点 `s`，向所有点连 0 权边，再跑 Bellman-Ford。
- **问「Floyd 能处理负权吗」** → 能，只要无负环；判据是跑完后 $G[i][i]\lt 0$。
- **问「负环时最短路为什么不存在」** → 绕一圈少 1，可以无限绕，`d` 没有下界，所以「最短」无定义。
