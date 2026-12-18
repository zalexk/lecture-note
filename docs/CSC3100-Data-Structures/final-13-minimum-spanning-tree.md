---
title: 13 最小生成树（Minimum Spanning Tree）
---

# 13 最小生成树

> **真题分布**：23JA 5(3)(4)（6+2 分，p6）、22SU 3(1)(2)（5+5 分，p3）、22SU 8（10 分，p5–6）、H 3(3)（5 分，p8；解答 p40）、H 8（10 分，p10；解答 p41）、22SP 10(1)(2)（5+5 分，p3）— 共 6 题 9 小问 53 分
> **考频**：★★★☆☆（11 套卷有 4 套出了 6 道 MST 题；题量不大，但 22SU 一次占 20 分，四种问法正好覆盖「手工追踪 / 代码 / 性质 / 动态」四层）

> **一句话**：MST 在卷面上只有四副面孔——按 Kruskal 或 Prim 报边权序列、写 Kruskal 核心代码并报复杂度、用并查集数连通分量、改一条边权后只更新不重建。

## 这个课题在考什么

最小生成树是课程里第一个「贪心 + 交换论证」的算法。卷面不问定义，直接给一张带权图或一段矩阵，让你在十分钟内交出一棵树。它考的不是背算法，是能不能按规则一步一步走，并把每一步的理由写出来。

两种手工追踪的分工很清：Kruskal 考「全局排序 + 判环」，Prim 考「跨割 + 起点」。22SU 3 把两者压在同一张 9 点 19 边的图上，各 5 分；两问的首项都是 1，但第二项一个 2、一个 5——这一位就是两种算法的分水岭。

代码题只考三段：邻接矩阵转边表、按权排序、并查集判环。23JA 5(3) 把函数签名和「G is an adjacency matrix」都写好了，等于替你定了存图方式；5(4) 的 2 分只问界，但要求写 reason，所以建表、排序、并查集三项代价必须分别交代。

后两种问法考性质，谁重跑算法谁丢分——题目要的是 $O(V+E)$ 与 $O(V)$，不是 $O(E\log E)$。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| `Complete the sequence of edge weights ... Kruskal` | 19 条边按权升序逐条判环，报被收下的 8 个权 | 5 |
| `... in the order that Prim's algorithm includes them` | 由首项 1 定起点，每轮只在一端在树内的边里选最小 | 5 |
| `Construct an MST ... implement the core algorithm` | 矩阵转边表、排序、并查集，输出 $V-1$ 条边 | 6 |
| `tightest bound ... provide the reason` | $O(V^2+E\log E)$，三项分别对应建表、排序、并查集 | 2 |
| `Show an MST obtained by Kruskal's or Prim's` | 11 点图收 10 条边，总权 44，回代边数 | 5 |
| `how to use Kruskal to compute the number of connected components` | $c=V-$成功 union 次数；不必排序 | 10 |
| `update the MST when ... increased / decreased` | 删树边找最小跨割边；加非树边删环上最大边 | 5+5 |

**与其它章节的接口**：往前，[第 12 章](final-12-graph-basics-and-traversal.md) 的邻接矩阵与邻接表决定你怎么取边，DFS/BFS 用来判断连通、给删边后的两侧标色；Kruskal 的 $E\log E$ 直接来自[第 05 章](final-05-comparison-sorting.md)，同权边的先后由 tie 规则决定；并查集的 $\alpha(V)$ 是[第 01 章](final-01-complexity-and-recursion.md) 摊还分析的例子。往后，[第 14 章](final-14-shortest-paths.md) 的 Dijkstra 与 Prim 长得几乎一样——都是每轮取最小——但一个记「到源点的距离」，一个记「到树的边权」，§13.6 会把这条界线划清。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 生成树（spanning tree） | 连通、无环、恰有 $V-1$ 条边 | 收满 $V-1$ 条就停；末尾回代 |
| 2 | 最小生成树（MST） | 边权和最小的生成树 | 求总权、比较两棵树 |
| 3 | 割（cut） | 把点集分成 $S$ 与 $V-S$，跨两边的边集记作 $\delta(S)$ | Prim 每轮只在 $\delta(S)$ 里选 |
| 4 | 割性质（cut property） | $\delta(S)$ 中权最小的边一定属于某棵 MST | 解释 Prim 与 Kruskal 为什么敢贪心 |
| 5 | 环性质（cycle property） | 环上严格最大的边不属于任何 MST | 解释非树边减小后删环上最大边 |
| 6 | 交换论证（exchange argument） | T 加入 e 成环，环上找一条更大的 f 替换，总权不增 | 证明 4、5 两条性质 |
| 7 | Kruskal | 边按权升序，并查集判环，收 $V-1$ 条 | 19 条边的逐边表 |
| 8 | Prim | 从起点长树，每轮取跨割最小边 | 逐轮候选表 |
| 9 | 并查集（DSU） | find + union；路径压缩 + 按秩合并，单次摊还 $O(\alpha(V))$ | 判环、数分量 |
| 10 | 复杂度 | Kruskal（矩阵）$O(V^2+E\log E)$；Prim（数组）$O(V^2)$；Prim（二叉堆）$O(E\log V)$ | 5(4) 与 22SP 10 都要写 |
| 11 | 连通分量 | $c=V-$成功 union 次数 $=V-$生成森林的边数 | 数分量题 |
| 12 | 动态 MST | 树边增大：删边 + 最小跨割边；非树边减小：加边 + 删环上最大 | 22SP 10 |

**第一件：MST 不是最短路树。** 给 A–B 1、B–C 1、A–C 1.5。MST 取 $AB+BC=2$；以 A 为源的最短路树取 $AB+AC=2.5$，因为 A 到 C 直达 1.5 比绕 B 的 2 更短。同一个「每轮选最小」的动作，Prim 选的是「进树最便宜的边」，Dijkstra 选的是「离源点最近的边」。卷面问 MST 就别写 dist 数组。

**第二件：MST 不一定唯一，但总权唯一。** 只有边权两两不同时 MST 才唯一。22SU 的 19 条边权是 1..19 各一次，所以那题的边集没有争议；H3(3) 的权 3、4、6 各有并列，字母序只决定「收哪几条」，总权 44 不变。

**第三件：稀疏用 Kruskal，稠密用 Prim。** Kruskal 是 $O(E\log E)$，$E\approx V^2$ 时退化成 $O(V^2\log V)$，比 Prim 数组版的 $O(V^2)$ 慢；Prim 二叉堆是 $O(E\log V)$，但要配邻接表。卷面给邻接矩阵又没点名算法时，写 Prim 数组版最省事。复杂度要写全：Kruskal 在矩阵上还有 $\Theta(V^2)$ 的建表。

**第四件：「改一条边」不等于「重建」。** 树边权增大，先看它还是不是跨割最小：增大后仍不大于最小跨割边，MST 不动；非树边权减小，先看它是否小于环上最大边：不小于就什么都不做。

> **本章口诀**：割上最小必进树，环上最大必出树；Kruskal 排序加并查集，Prim 长树选跨割；矩阵 Kruskal 别漏 $V^2$。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 读图三件事：V、E、是否连通。把边写成 $(u,v,w)$ 三列，无向图每条只写一次（$u\lt v$）。
2. 选算法：题目点名就照做；没点名，稀疏图用 Kruskal，稠密图或给矩阵用 Prim。
3. Kruskal：全局按 w 升序（同权按字母序），逐条查两端是否同根；不同根就 union 并收下，同根跳过；收满 $V-1$ 条停。
4. Prim：起点入树；每轮列出「一端在树内、一端在树外」的全部边，取最小；把新点并入，重复到 V 个点。
5. 收尾三查：边数 $=V-1$；无环（每条加入时两端不同根）；连通（所有点在同一棵树里）。再算总权，最后按「建表 / 排序 / 并查集」三项报复杂度。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| `Complete the sequence ... Kruskal` | 13.1 | 排序 + 判环，报被收下的权 | §13.1 |
| `... Prim ... sequence` | 13.2 | 起点定，每轮跨割最小 | §13.2 |
| `implement Kruskal` / `tightest bound` | 13.3 | 边表 + 排序 + DSU；$O(V^2+E\log E)$ | §13.3 |
| `Show an MST` / `draw the MST` | 13.4 | 收 10 条边，总权 44，回代 $V-1$ | §13.4 |
| `number of connected components` | 13.5 | $c=V-\text{union}$ 次数 | §13.5 |
| `weight increased / decreased ... update` | 13.6 | 删边找跨割最小 / 加边删环上最大 | §13.6 |

## 题型 13.1 Kruskal 的逐边序列：把 19 条边排一次队

### 识别特征

- 题干出现 `Complete the sequence of edges in the MST in the order that Kruskal's algorithm includes them (by specifying their edge weights)`，并给出首项 `1,` 和一排空。
- 图是 9 点 19 边，边权恰为 1..19 的连续整数——这是本题的自检点，抄完边要能同时数出「19 条」和「1..19 各一次」。
- 只问权序列，不问边名，也不要求画树；答案就是 8 个数。

### 原题

> **来源**：22SU 3(1)（5 分）· PDF p3

```text
3. (10 points) Consider the following edge-weighted graph (Figure 1) with 9 vertices and
19 edges. Note that the edge weights are distinct integers between 1 and 19.

(1) Complete the sequence of edges in the MST in the order that Kruskal’s algorithm
includes them (by specifying their edge weights): 1, ______, ______, ______,
______, ______, ______, ______
```

![22SU 3 的 9 点 19 边加权图，边权恰为 1–19](img/ch13-22su-q3-mst.png)

*图 13-1　22SU 3 的图：9 个顶点 A–I、19 条边，权 1 到 19 各出现一次；首项 1 是 F–A。*

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer: 1, 2, 3, 4, 5, 8, 11, 15.** Kruskal accepts F–A(1), I–H(2), E–C(3), G–I(4), F–I(5), H–C(8), B–E(11), F–D(15); the total weight is 49.

### 解题步骤

1. 按权 1..19 依次读边，每条权对应唯一一条边，抄完先对两个计数：19 条、权 1..19 各一次，缺一个就说明图读漏了。
2. 并查集初值 9 个单点集：{A}{B}{C}{D}{E}{F}{G}{H}{I}，计数器 `used = 0`。
3. 从权 1 开始逐条扫。每条只做两个 find：同根就成环跳过；不同根就 union、`used++`，把这条权写进答案。
4. 边扫边记「合并后的集合」，这是检查有没有判错环的唯一依据。集合只记「哪几个点在一块」，不必画树。
5. 收到 `used = 8`（$=9-1$）时答案已满；本题把 19 条边扫完，最后几条正好演示「全成环」。

| 权 | 边 | 动作 | 合并后的集合 |
|---|---|---|---|
| 1 | F–A | 加入 | {F,A} |
| 2 | I–H | 加入 | {I,H} |
| 3 | E–C | 加入 | {E,C} |
| 4 | G–I | 加入 | {G,I,H} |
| 5 | F–I | 加入 | {A,F,G,H,I} |
| 6 | F–G | 跳过（同根） | 不变 |
| 7 | G–H | 跳过（同根） | 不变 |
| 8 | H–C | 加入 | {A,C,E,F,G,H,I} |
| 9 | H–E | 跳过（同根） | 不变 |
| 10 | A–C | 跳过（同根） | 不变 |
| 11 | B–E | 加入 | {A,B,C,E,F,G,H,I} |
| 12 | G–E | 跳过（同根） | 不变 |
| 13 | B–C | 跳过（同根） | 不变 |
| 14 | A–B | 跳过（同根） | 不变 |
| 15 | F–D | 加入 | {A,B,C,D,E,F,G,H,I} |
| 16 | G–D | 跳过（同根） | 不变 |
| 17 | D–E | 跳过（同根） | 不变 |
| 18 | A–D | 跳过（同根） | 不变 |
| 19 | B–D | 跳过（同根） | 不变 |

6. 写答案行：$1, 2, 3, 4, 5, 8, 11, 15$。首项与题面给的 1 一致；总权 $1+2+3+4+5+8+11+15=49$，写在旁边当校验。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 1（F–A） | 全图最小边，Kruskal 从全局最小开始，与起点无关 | Prim 的首项受起点影响；Kruskal 根本没有起点 |
| 第 6 个数是 8 不是 6 | 权 6（F–G）、7（G–H）两端都已在同一集合，成环跳过 | 判环只看 find 的根，不能看「这条边是否挨着已画的树」 |
| 第 7 个数是 11（B–E） | B 的最小边是 B–E(11)，在它之前 B 一直是孤点 | 一个点可以很晚入树，不能因为「B 还没连上」就提前收它的边 |
| 8（H–C）把 5 点块与 2 点块并成 7 点块 | 一次 union 只合并两个集合，集合大小不影响判环 | 不能用「边数 < 点数」这种全局计数代替逐步判环 |

> **验证**：`_final_work/verify/ch11-14-graph.py` 的 `kruskal()` 对 19 条边复算，输出序列 1,2,3,4,5,8,11,15、总权 49，与上表逐行一致。

### 易错点

1. 把「按权升序」做成「按边的字母序」。本题的权 1..19 是乱序分配的，按字母序抄会得到完全不同的序列；下笔先写 `sort by weight` 再抄边。
2. 判环只看「这条边的两个点是否都出现过」。出现过不等于连通：权 6 的 F–G、权 9 的 H–E，两端都在树里才是环，必须用 find 比根。
3. 收满 8 条还在答案里继续写 16–19。题目只要 8 个数，多写按错处理。

### 变体

- 不给首项 1 → 答案不变，仍从权 1 开始；首项只是提示。
- 问「依次加入的边」而不是权 → 写 F–A, I–H, E–C, G–I, F–I, H–C, B–E, F–D，权放括号里。
- 图不连通 → 收不满 $V-1$ 条，得到最小生成森林，答案要写 `minimum spanning forest` 并给出分量数。

## 题型 13.2 Prim 的逐轮序列：每轮只在一端在树内的边里选

### 识别特征

- 题干是 `Complete the sequence of edges in the MST in the order that Prim's algorithm includes them`，同样给首项 `1,`。
- 与 13.1 同图同问法，只换了算法名；答案顺序不同（Prim 的第 2 项是 5，不是 2）。题干不写起点，靠首项 1 反推：权 1 的边是 F–A，起点只能是 A 或 F。

### 原题

> **来源**：22SU 3(2)（5 分）· PDF p3；图同 图 13-1（见 §13.1），不重复贴。

```text
(2) Complete the sequence of edges in the MST in the order that Prim’s algorithm
includes them (by specifying their edge weights): 1, ______, ______, ______,
______, ______, ______, ______
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**Answer: 1, 5, 2, 4, 8, 3, 11, 15.** Starting from F (or A — the first edge is F–A either way), Prim adds F–A(1), F–I(5), I–H(2), I–G(4), H–C(8), C–E(3), E–B(11), F–D(15); total 49.

### 解题步骤

1. 定起点。首项必须是 1，而权 1 的边只有 F–A，所以从 F 或从 A 起。两种起法的树集合同为 {F,A}，后续完全一样；本章按 F 写，答案注明 starting from F。
2. 每轮做三件事：列出「一个端点在树内、另一个在树外」的全部边；划掉两端都在树内的（已构成环）；取最小。
3. 选中的边写进答案，把树外那个点并入树；8 轮后树里有 9 个点，停。总权 49 与 13.1 相同。

| 轮 | 树内集合 S | 候选边（权） | 选中 | 累计权 |
|---|---|---|---|---|
| 1 | {F} | FA1, FI5, FG6, FD15 | F–A 1 | 1 |
| 2 | {F,A} | FI5, FG6, FD15, AC10, AB14, AD18 | F–I 5 | 6 |
| 3 | {F,A,I} | FG6, FD15, AC10, AB14, AD18, IG4, IH2 | I–H 2 | 8 |
| 4 | {F,A,I,H} | FG6, FD15, AC10, AB14, AD18, IG4, HC8, HE9 | I–G 4 | 12 |
| 5 | {F,A,I,H,G} | FD15, AC10, AB14, AD18, HC8, HE9, GD16, GE12 | H–C 8 | 20 |
| 6 | {A,C,F,G,H,I} | AB14, AD18, FD15, HE9, GD16, GE12, CE3, CB13 | C–E 3 | 23 |
| 7 | {A,C,E,F,G,H,I} | AB14, AD18, FD15, GD16, EB11 | E–B 11 | 34 |
| 8 | {A,B,C,E,F,G,H,I} | AD18, FD15, GD16 | F–D 15 | 49 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 第 2 项 5（F–I）而不是 2（I–H） | I、H 都还在树外，I–H 不是跨割边，不能选 | 只盯「剩下的最小权」会把 2 提前；候选必须一端在树内 |
| 第 3 项 2（I–H） | I 已进树、H 在外，I–H 这时才是跨割边 | 同一条边在不同轮次身份不同，候选集每轮重算 |
| 第 5 项 8（H–C） | 树 {F,A,I,H,G} 的跨割边里 $HC8\lt HE9\lt AC10$ | 不能把「与树相邻的点」全并进来再选，必须逐边比权 |
| 总权 49 = 13.1 的 49 | MST 总权与算法无关 | 两次结果不同必有一错，这是最便宜的自检 |

> **验证**：`_final_work/verify/ch11-14-graph.py` 的 `prim(N9, E9, "F")` 复算得 1,5,2,4,8,3,11,15、总权 49；A 起的手算结果相同（树集合同为 {F,A}）。

### 易错点

1. 把 Prim 做成 Kruskal：直接按全局权升序报 1,2,3,4,5,…。Prim 的第 2 项是 5，这一位就是两种算法的分水岭。
2. 候选边里混入两端都在树内的边（第 5 轮的 F–G、G–H），选出一个环。
3. 每轮忘记更新候选集，沿用上一轮清单，漏掉新点带来的边（第 6 轮的 CE3 就是靠更新才出现）。

### 变体

- 起点改成 C → 首项变 3（C–E），整条序列重排；这正说明「Prim 的序列依赖起点，总权不依赖」。
- 问「每轮候选边」而不是只报权 → 按上表四列写全，这是 5 分里最容易拿的过程分。
- 图改成邻接矩阵 → 候选边靠扫矩阵一行得到，复杂度 $O(V^2)$，口径见 13.3。

## 题型 13.3 Kruskal 的核心代码与复杂度：矩阵转边表，排序，并查集

### 识别特征

- 题干是 `Construct an MST using Kruskal's algorithm. You need to implement the core algorithm`，并给出 `void KruskalMST(int [][] G, int N)` 空函数和「G is an adjacency matrix」的注释。
- 第二问固定追问 `what's the time complexity in terms of |E| and |V| (the tightest bound)? You need to provide the reason.` 只写核心，不要求建图、不要求输出格式；采分点是「排序 + 判环 + 收满停」。

### 原题

> **来源**：23JA 5(3)(4)（6+2 分）· PDF p6

```text
3) [6 marks] Construct an MST using Kruskal's algorithm. You need to implement the core
algorithm of the Kruskal's algorithm.

// construct an MST using Kruskal's algorithm
// You only need to implement the core algorithm
void KruskalMST(int [][] G, int N) {
         // G is an adjacency matrix

}

4) [2 marks] In your implementation in (3), what’s the time complexity in terms of |E| and
|V| in big-O notion (the tightest bound)? You need to provide the reason.
```

![23JA 5 的 7 点加权图，A–G](img/ch13-23ja-q5-graph.png)

*图 13-2　23JA 5 的图：7 个顶点 A–G、10 条边；5(1) 用它跑 Dijkstra，5(3) 的代码可以拿它验收，MST 总权 14。*

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

```java
void KruskalMST(int[][] G, int N) {
    List<int[]> es = new ArrayList<>();                  // {w,u,v}
    for (int u = 0; u < N; u++) for (int v = u + 1; v < N; v++)
        if (G[u][v] > 0 && G[u][v] < INF) es.add(new int[]{G[u][v], u, v});
    es.sort((a, b) -> a[0] - b[0]);                      // 按权升序
    int[] p = new int[N]; for (int i = 0; i < N; i++) p[i] = i;
    int used = 0;
    for (int[] e : es) {
        int ru = find(p, e[1]), rv = find(p, e[2]);
        if (ru == rv) continue;                          // 成环，跳过
        p[ru] = rv; used++;                              // 合并，收下
        System.out.println(e[1] + "-" + e[2] + ":" + e[0]);
        if (used == N - 1) break;                        // 收满 V−1 条
    }
}
int find(int[] p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
```

**Answer (4): $O(V^2+E\log E)$.** Building the edge list scans the whole adjacency matrix, $\Theta(V^2)$; sorting E edges costs $O(E\log E)$; the disjoint-set work is $O(E\alpha(V))$, absorbed by $O(E\log E)$. The $V^2$ term dominates on sparse graphs and the $E\log E$ term on dense ones, so neither can be dropped.

### 解题步骤

1. 先解决「矩阵里哪些是边」：只扫上三角 $v\gt u$，`G[u][v]` 非 0 且不是 INF 就是一条边，存成 `{w, u, v}`；无向图每条边只存一次。
2. 排序：`es.sort` 按 w 升序。Java 对基本类型用双轴快排，$O(E\log E)$。
3. 并查集：`p[i] = i` 初始化，`find` 带路径压缩，union 直接把一个根挂到另一个根上。
4. 扫描：同根跳过；不同根合并、`used++`；$\text{used}=N-1$ 立即 break。
5. 拿图 13-2 验收。10 条边按权升序：AC1、BD2、CD2、EG2、DE3、DF4、BE5、AB6、EF6、FG8。

| 权 | 边 | 两端是否同根 | 动作 | 合并后 |
|---|---|---|---|---|
| 1 | A–C | 不同 | 加入 | {A,C} |
| 2 | B–D | 不同 | 加入 | {B,D} |
| 2 | C–D | 不同 | 加入 | {A,B,C,D} |
| 2 | E–G | 不同 | 加入 | {E,G} |
| 3 | D–E | 不同 | 加入 | {A,B,C,D,E,G} |
| 4 | D–F | 不同 | 加入 | {A,B,C,D,E,F,G} |
| 5 | B–E | 同根 | 跳过 | 不变 |
| 6 | A–B | 同根 | 跳过 | 不变 |
| 6 | E–F | 同根 | 跳过 | 不变 |
| 8 | F–G | 同根 | 跳过 | 不变 |

6. 收 6 条边（$=7-1$），总权 $1+2+2+2+3+4=14$。回代：6 条边、7 个点、连通、无环，是树；每条都是当时的跨割最小边，是 MST。
7. 复杂度分三段写：建表 $\Theta(V^2)$ + 排序 $O(E\log E)$ + 并查集 $O(E\alpha(V))$，收成 $O(V^2+E\log E)$，最后点明两个项各自在什么图上主导。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| `for (v = u+1; ...)` | 无向图每条边在矩阵里出现两次 | 全矩阵扫会得到 $2E$ 条边，排序白做一倍 |
| `G[u][v] > 0 && < INF` | 矩阵用 0 或 INF 表示「无边」 | 把 0 当权会引入 $N^2$ 条假边 |
| `if (ru == rv) continue` | 两端同根 $\Leftrightarrow$ 加入成环 | 不能用「点是否已访问」判环：树连通，但收边时不必经过所有点 |
| `if (used == N-1) break` | 生成树恰有 $V-1$ 条边 | 收满后继续会收进环边，边数超过 $V-1$ |
| $O(V^2+E\log E)$ | 建表 $\Theta(V^2)$、排序 $O(E\log E)$、DSU $O(E\alpha(V))$ | 只写 $O(E\log E)$ 在稀疏图上不是紧界；只写 $O(V^2)$ 在稠密图上漏了排序 |

> **验证**：按图 13-2 的 10 条边逐行代入上表，收 6 条、总权 14；$6=7-1$，$\Sigma=1+2+2+2+3+4=14$。并查集逻辑与 `_final_work/verify/ch11-14-graph.py` 的 `kruskal()` 相同。

### 易错点

1. 用 `G[u][v] != 0` 判边，但矩阵用 `INF` 表示无边 → 把 INF 当权，排序后第一条就是它。
2. 只写排序不写判环，或判环用 `visited[]` → 收到环边，边数超过 $V-1$。
3. 复杂度只写 $O(E\log E)$。题目明说 tightest，且给的是邻接矩阵；不写 $V^2$ 项要扣分。
4. 忘记 $\text{used}=N-1$ 的终止条件 → 输出里混进成环边；图不连通时还会多收。

### 变体

- 给邻接表而不是矩阵 → 建表变 $O(V+E)$，总复杂度 $O(E\log E)$，$V^2$ 项消失。这是「矩阵 vs 表」的常考点。
- 要求输出总权而不是边 → 累加 `e[0]`，其余不变。
- 要求最小生成森林 → 去掉 break，扫完所有边，输出 `used` 条边与 $N-\text{used}$ 个分量。

## 题型 13.4 一张图直接求 MST：收满 $V-1$ 条就停

### 识别特征

- 题干是 `Show an MST obtained by Kruskal's or Prim's algorithm`，只要求结果，不要求逐轮过程，两种算法任选。
- 图有 11 个点（A–K），权有并列（3、4、6 各出现多次），tie 规则由题面的 `alphabetical order` 给定。采分点：边集 + 总权 + 「10 条边、11 个点」的回代。

### 原题

> **来源**：H 3(3)（5 分）· PDF p8；官方解答 PDF p40

```text
Question 3
[15 marks]
Consider the undirected weighted graph below, with vertices A through K. Answer each part (5
marks each). Whenever there is a choice of adjacent vertices to visit, use alphabetical order.
(1) Give the DFS discovery order starting at A.
(2) Give the BFS discovery order starting at A.
(3) Show an MST obtained by Kruskal’s or Prim’s algorithm.
```

图 H.1 的顶点与边权见卷面 p8（A–K 共 11 点）。本节只做 (3)；(1)(2) 的 DFS/BFS 见[第 12 章](final-12-graph-basics-and-traversal.md)。

### 官方答案

| Edge | GI | AB | CF | DE | AC | EG | BD | DH | IJ | FK |
|---|---|---|---|---|---|---|---|---|---|---|
| Weight | 2 | 3 | 3 | 3 | 4 | 4 | 6 | 6 | 6 | 7 |

The total weight is **44**. There are 10 selected edges for 11 vertices; they connect all vertices without forming a cycle.

### 解题步骤

1. 读图，按权分组：2: GI；3: AB、CF、DE；4: AC、EG；6: BD、DH、IJ；7: FK。同权按题面要求的字母序。
2. 逐条并，边并边记块：GI → {G,I}；AB → {A,B}；CF → {C,F}；DE → {D,E}。权 3 的三条互不相连，全收。
3. AC 把 {A,B} 与 {C,F} 并成 {A,B,C,F}；EG 把 {D,E} 与 {G,I} 并成 {D,E,G,I}。
4. BD 把两个 4 点块并成 8 点块；DH 挂 H（9 点）；IJ 挂 J（10 点）；FK 挂 K（11 点）。
5. 收满 10 条停。回代：$10=11-1$；每个点都在；每条加入时两端不同块，故无环。总权 $2+3+3+3+4+4+6+6+6+7=44$。

| 加入序 | 边 | 权 | 合并后的块 |
|---|---|---|---|
| 1 | G–I | 2 | {G,I} |
| 2 | A–B | 3 | {A,B} |
| 3 | C–F | 3 | {C,F} |
| 4 | D–E | 3 | {D,E} |
| 5 | A–C | 4 | {A,B,C,F} |
| 6 | E–G | 4 | {D,E,G,I} |
| 7 | B–D | 6 | {A,B,C,D,E,F,G,I} |
| 8 | D–H | 6 | 9 点（加 H） |
| 9 | I–J | 6 | 10 点（加 J） |
| 10 | F–K | 7 | 11 点，收满 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 权 3 的三条 AB、CF、DE 全收 | 三条分属三个不同分量，互不成环 | 不能「同权只收一条」；同权边只要不连成环就可以都收 |
| 权 4 的 AC 与 EG 都收 | AC 连接两个 2 点块，EG 连接两个 2 点块，仍不成环 | 判环看两端是否同块，不看权是否重复 |
| 权 6 的 BD、DH、IJ 全收 | BD 并两个 4 点块；DH、IJ 各挂一个孤点 | 收满前每条都要判，不能因为「快满了」就跳过 |
| 10 条边 / 11 个点 | 生成树边数 $=V-1$ | 只报总权不报边数，无法证明是树 |

> **验证**：官方解答照录（边集、总权、$10=11-1$）；再按上表逐条回代合并块，每条加入时两端不同块，故无环。

### 易错点

1. 看到权 3 有三条就只收一条 → 少边，最后凑不满 10 条。
2. 同权时按图上的上下位置选，而不是字母序 → 与官方答案不一致。同权一律字母序：$AB\lt CF\lt DE$。
3. 只画树不写总权 → 题目明写 `total weight`，边集对了也要把 44 写出来。

### 变体

- 要求「用 Prim，从 A 出发」→ 边集可能换成同权的另一组，总权 44；每轮跨割边要写出来。
- 图不连通 → 只能求最小生成森林，边数 $=V-c$，答案说明每个分量各一棵。
- 只问总权 → 44；过程仍要简述，否则 5 分只拿 1 分。

## 题型 13.5 用 Kruskal 数连通分量：$c=V-$成功 union 的次数

### 识别特征

- 题干是 `Explain, in words, how to use Kruskal's algorithm to compute the number of connected components`。
- 不要求真跑出 MST，也不要求排序；问的是「为什么并查集能数分量」。图只用来举例（三个分量）。

### 原题

> **来源**：22SU 8（10 分）· PDF p5–6
> **同题**：H 8（10 分，p10；官方解答 p41）——题干相同，H 卷有官方答案，下面照录。

```text
8. (10 points) A connected component of a graph is a set of nodes where each node can
reach every other node in the component along the given edges, and which is connected to
no additional nodes. For example, the graph in Figure 3 has three connected components.

Explain, in words, how to use Kruskal’s algorithm to compute the number of connected
components in an undirected graph.
```

![22SU 8 的三个连通分量的无向图](img/ch13-22su-q8-components.png)

*图 13-3　22SU 8 的图：左上 4 点方块、中部大分量、下方含三角形的一个分量，共 3 个连通分量。*

### 官方答案

> 22SU 无官方答案；H 8 为同题，官方解答如下（PDF p41，摘录关键句）。

> Initialize one disjoint set for every vertex, including isolated vertices, and a component counter $c=\lvert V\rvert$. Process the graph’s edges as in Kruskal’s algorithm. Whenever an edge joins two different sets, union the sets and decrement c. If both endpoints already belong to the same set, leave the counter unchanged. … Thus the final counter is exactly the number of connected components. Equivalently, $c=\lvert V\rvert-\lvert F\rvert$, where F is the accepted spanning forest. The illustrated graph gives 3.
>
> Edge-weight sorting is unnecessary if the only goal is counting components… With sorting, standard Kruskal costs $O(E\log E+(V+E)\alpha(V))$ time; without sorting, disjoint-set processing costs $O((V+E)\alpha(V))$, using $O(V)$ auxiliary storage.

### 解题步骤

1. 初始化：`p[i] = i`，`c = N`。每个点各自一个分量，孤立点也要建集合。
2. 扫边（顺序任意）：`ru = find(u)`，`rv = find(v)`。
3. 若 `ru != rv`：`p[ru] = rv`，`c--`。若相等：什么都不做，这条边落在环上。
4. 扫完全部 E 条边，`c` 就是分量数。等价写法：$c=N-$成功 union 的次数。
5. 复杂度：排序版 $O(E\log E+(V+E)\alpha(V))$；只数个数就不排序，$O((V+E)\alpha(V))$，空间 $O(V)$。
6. 用图 13-3 验：三个分量内部各自并到只剩一个集合，块与块之间没有边可并，最后 $c=3$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 从 $c=V$ 起（V 是顶点数） | 每个点先自成一个分量，孤立点也是分量 | 只给「出现在边里的点」建集合，会漏掉孤立点 |
| 每次成功 union 才 `c--` | 一条边连接两个不同分量 $\Leftrightarrow$ 分量数减一 | 数边数 E 不行：环上的边不减少分量 |
| 不需要排序 | 分量的划分与「先并哪条」无关，union 可交换 | Kruskal 求 MST 必须排序，数分量不必 |
| $c=V-$森林边数 | 接受的边构成生成森林，森林边数恰为 $V-c$ | BFS/DFS 也能数，但题要求 Kruskal，答并查集才切题 |

> **验证**：`_final_work/verify/ch11-14-graph.py` 的 `kruskal()` 用同一套 union 计数逻辑（`used` 即成功 union 次数，$V-\text{used}$ 即分量数）；图 13-3 按定义数得 3，与 H 卷官方解答一致。

### 易错点

1. 用 $c=V-E$ 数分量 → 只对森林成立；有环时 E 含环边，c 会算少。
2. 忘记孤立点 → 初始化只给边表里出现过的点建集合，c 少算。
3. 中途 break（收满 $V-1$ 条就停）→ 那是求 MST 的终止条件；数分量必须扫完所有边。

### 变体

- 问「图是否连通」→ `c == 1`；问「有几个分量」→ 输出 c。
- 问「每个分量有哪些点」→ 扫完后按根分组，$O(V)$。
- 问「加一条边后分量数」→ 两端不同分量则 $c-1$，否则不变。

## 题型 13.6 动态维护 MST：改一条边，不重建

### 识别特征

- 题干是 `You are given ... the list of edges in its MST. Describe an efficient algorithm for updating the MST`，并给两个操作：树边权增大、非树边权减小。
- 明说 `common graph operations (e.g., DFS, BFS, finding a cycle, etc.) are available`，所以只写思路 + 复杂度，不写代码。采分点：两个操作各一条性质（割 / 环）+ 两个复杂度（$O(V+E)$ 与 $O(V)$）。

### 原题

> **来源**：22SP 10(1)(2)（5+5 分）· PDF p3

```text
10. [10 marks] You are given an edge-weighted undirected graph, using the adjacency list
representation, together with the list of edges in its minimum spanning tree (MST). De-
scribe an efficient algorithm for updating the MST, when each of the following operations
is performed on the graph. Assume that common graph operations (e.g., DFS, BFS, finding
a cycle, etc.) are available to you, and don’t describe how to re-implement them.

(1) [5 marks] Update the MST when the weight of an edge that was part of the MST is
increased. Show the main ideas of your algorithm and give the order-of-growth running
time of your algorithm as a function of V and/or E.

(2) [5 marks] Update the MST when the weight of an edge that was not part of the MST is
decreased. Show the main ideas of your algorithm and give the order-of-growth running
time of your algorithm as a function of V and/or E.
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**(1)** Let $e$ be the tree edge whose weight increased. Delete $e$ from $T$; $T$ splits into two trees $T_1$ and $T_2$. Find the minimum-weight edge $e'$ crossing the cut $(T_1,T_2)$ among all edges other than $e$. If $w(e')\lt w(e)$, replace $e$ by $e'$; otherwise keep $e$. Correctness: $T-e$ is a minimum spanning forest of the two sides, and every spanning tree must cross the cut at least once, so the cheapest crossing edge is safe by the cut property. Time: $O(V+E)$ — one DFS/BFS from an endpoint of $e$ (without using $e$) marks the two sides in $O(V+E)$, then one scan of all edges finds the minimum crossing edge in $O(E)$.

**(2)** Let $e=(u,v)$ be the non-tree edge whose weight decreased. Add $e$ to $T$; this creates the unique cycle made of $e$ plus the tree path from $u$ to $v$. Find the maximum-weight edge $f$ on that path. If $w(f)\gt w(e)$, replace $f$ by $e$; otherwise keep $T$. Correctness: by the cycle property, the heaviest edge on a cycle is in no MST when strictly heaviest, so the exchange does not increase the total weight. Time: $O(V)$ — find the $u$–$v$ path in the tree by DFS/BFS and take its maximum, both $O(V)$.

### 解题步骤

**(1) 树边 e 增大**

1. 从 T 删 e，得到两棵子树。从 e 的一个端点出发、不走 e 做 DFS/BFS，能到的点染成 S 色，其余为 $V-S$。
2. 扫所有边（除 e），只保留一端在 S、一端在 $V-S$ 的，取权最小的 $e'$。
3. 比较：$w(e')\lt w(e)$ 就换成 $T-e+e'$；否则 T 不变。一条跨割边都没有 → 图不连通，原图没有生成树。
4. 复杂度：染色 $O(V+E)$ + 扫边 $O(E)$ = $O(V+E)$；邻接矩阵则 $O(V^2)$。

**(2) 非树边 e 减小**

1. 在 T 上找 u 到 v 的路径（T 是树，路径唯一）：从 u 做 DFS 到 v，记录路径。
2. 取路径上权最大的边 f；$w(e)\lt w(f)$ 就换成 $T+e-f$，否则 T 不变。
3. 复杂度：DFS 找路径 $O(V)$，找最大 $O(V)$，合计 $O(V)$。

**在图 13-2 上代两组数。** 取 $T=\{AC1,BD2,CD2,EG2,DE3,DF4\}$，总权 14。

- (1) DE 从 3 增到 10：删 DE 后两侧为 {A,B,C,D,F} 与 {E,G}；跨割边只有 BE5、EF6，最小 BE5；$5\lt 10$，换成 BE，新总权 $14-3+5=16$。
- (1′) DE 只增到 3.5：跨割边里最小的就是 DE 自己（$3.5\lt BE5$），不换，MST 仍是 14。这一问最能区分「会算」和「会判断」。
- (2) BE 从 5 减到 0.5：加 BE 成环 B–D–E–B，环上 BD2、DE3、BE0.5，最大 DE3；$0.5\lt 3$，删 DE，新总权 $14-3+0.5=11.5$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 删 e 后恰好两棵子树 | 树删一条边必断开，且只有两个分量 | 不能「删了再跑一次 Kruskal」，那是 $O(E\log E)$ 重建 |
| 替代边必须跨割，且取最小 | 新树要连通两侧；割性质说跨割最小边属于某棵 MST | 在剩下的树边里找「次小」找不到；取任意跨割边可能不是最小 |
| 加 e 后唯一环，删环上最大边 | 树 + 一条非树边 $\Rightarrow$ 恰一个环；环性质说严格最大边不在 MST | 删环上任意边会留下更大的边，总权不是最小 |
| $O(V+E)$ / $O(V)$ | 一次染色 + 一次扫边 / 一次树内 DFS | 重建是 $O(E\log E)$，题目要的是 update |

> **验证**：在图 13-2 上代入两组数：DE 3→10 换 BE5，总权 14→16；BE 5→0.5 换 DE3，总权 14→11.5。换后仍是 6 条边、7 个点、连通。

### 易错点

1. 树边增大后直接在原树里找「权第二小」的边替换 → 替代边必须跨割，树内边不跨割。
2. 不判断「是否需要换」：DE 增到 3.5 时跨割最小仍是它自己，MST 不变。题目问 update，不是「一定要换」。
3. 非树边减小后删环上任意边 → 必须删最大边，删错总权变大。
4. 复杂度写成 $O(E\log E)$（重建）或 $O(V^2)$（矩阵）→ 题目给邻接表，答案是 $O(V+E)$ 与 $O(V)$。

### 变体

- 加一条新边 → 同 (2)：加边成环，删环上最大，$O(V)$。
- 删一条边 → 树边同 (1)（先删再找跨割最小）；非树边 MST 不变，$O(1)$。
- 同时改多条边 → 逐条更新可能失效（一条边的替换会改变另一条的环或割），要么重跑，要么用动态树（超出本课）。
