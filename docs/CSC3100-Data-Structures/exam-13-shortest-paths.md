---
title: 精 13 最短路径（Shortest Paths）
---

# 图的最短路径（shortest paths）：Dijkstra 与 Floyd

> 基于课件（PDF/PPT）整理，覆盖 Lecture 21–22 与 Tutorial 12。前置知识：[图与遍历](exam-11-graph-bfs-dfs)。延伸阅读：https://www.hello-algo.com/chapter_graph/shortest_path/ 。讲义后半段（Lecture 23：负权环、Bellman-Ford 展开、拓扑排序）另见 [负权最短路与拓扑排序](exam-14-negative-weights-and-topological-sort)。

::: tip TL;DR
这一章回答"在带权图上怎么走总代价最小"。所有算法共用一个原子操作：**边松弛**（relaxation）——发现绕 u 中转到 v 更近，就更新 d[v]。无权图用 BFS（$O(\lvert V\rvert+\lvert E\rvert)$）；非负权单源用 Dijkstra（堆版 $O((\lvert V\rvert+\lvert E\rvert)\log \lvert V\rvert)$，每轮把最近的点"盖章"）；全对最短路用 Floyd-Warshall（三重循环 $O(\lvert V\rvert^3)$，逐层扩大允许的中转点集合，允许负权边）；有负权的单源用 Bellman-Ford（$O(\lvert V\rvert \lvert E\rvert)$，顺带检测负环）。考试最高频的两道手算题：Dijkstra 逐步填 dist 表、Floyd 逐 k 层更新矩阵——都要练到一步步不出错。负权边会让 Dijkstra 悄悄给错答案，选型题爱考这个。
:::

## 一、问题定义：在地图上找最短的一条路

导航问题的图模型：路口是点（vertex），路段是边（edge），每条边带一个权（weight，距离或耗时）。这是**加权有向图**（weighted directed graph）。

一条路径 $p=\langle v_0,v_1,\dots,v_k\rangle$ 的权是各边权之和：

$$
w(p)=\sum_{i=1}^{k} w(v_{i-1},v_i)
$$

从 u 到 v 的**最短路径权**（shortest-path weight）记作 $\delta(u,v)$：所有 u→v 路径中最小的 $w(p)$，不存在路径时为 $\infty$。最短路径可能不止一条，权相同都算。

考试问的是四种版本，解法同源：

| 版本 | 问题 | 对应算法 |
|---|---|---|
| 单源（single-source） | 从一个源点 s 到每个点 | BFS / Dijkstra / Bellman-Ford |
| 单终点（single-destination） | 从每个点到 t | 把每条边反向，变单源 |
| 单对（single-pair） | 只问 u→v 一对 | 仍按单源算，没有更快的一般方法 |
| 全对（all-pairs） | 每对点之间 | Floyd，或跑 V 次 Dijkstra |

### 最短路里不能有环

最短路（shortest path）永远不含环：正权环删掉更短；**负权环**（negative-weight cycle）每绕一圈更小，"最短"根本不存在。

> [!WARNING] 负环是无解，不是路很长
> 有负环时最短路径没有定义良好的答案（d 可以无限变小）。Bellman-Ford 的一个独特价值就是能把这种情况检测出来。

另一个常用不等式：对任意边 (u, v)，$\delta(s,v) \le \delta(s,u) + w(u,v)$（绕路不会更近；u 恰好在 s→v 的最短路上时取等号）。这就是最短路的三角不等式，Floyd 的正确性也靠它。

## 二、核心操作：松弛（relaxation）

先把这个动词讲透——后面每个算法都是它的不同循环方式。

给每个点 v 维护两个值：d[v]（目前已知从 s 到 v 的最短权）和**前驱** p[v]（目前这条最短路上 v 的上一个点，用来最后还原路径）。初始化（INITIALIZE-SINGLE-SOURCE）：d[s] = 0，其余 d[v] = $\infty$，p[v] = NIL。

**松弛一条边** (u, v) 就是问：经过 u 中转到 v，会不会比 v 现在的记录更近？

$$
\text{若 } d[v] > d[u] + w(u,v)\text{：}\quad d[v] \leftarrow d[u]+w(u,v),\quad p[v] \leftarrow u
$$

手算一个 3 点小例子。设 s→u 权 5，u→v 权 2：

- 初始：d[u] = 5，d[v] = 9（v 之前靠别的路算出 9）。
- 松弛 (u, v)：5 + 2 = 7 < 9，更新 d[v] = 7，p[v] = u。
- 换个局面：若 d[v] 本来是 6，则 6 < 7，不更新。

就这么一个动作。三个算法的区别只是松弛的调度方式：Dijkstra 每次挑最近的点松它一圈；Floyd 逐个点试当中转站；Bellman-Ford 把所有边整轮反复松。

> [!IMPORTANT]
> 判断松不松只看 $d[v]$ 与 $d[u]+w(u,v)$ 的大小。改算法的题（比如把 min 改 max 的变体），改的就是这个比较方向和更新运算，骨架不动。

## 三、无权图：BFS 本身就是单源最短路

边权全是 1（或全相等）时，BFS 按层扩散，第一次碰到某点时的层数就是最短距离。给每个点记 d[v]（层数）、p[v]（从哪个点扩过来），入队时第一次赋的值就是最终值，时间 $O(\lvert V\rvert+\lvert E\rvert)$。

细节与逐层表格见 [图与遍历](exam-11-graph-bfs-dfs)，这里只强调一句：**普通队列保证按层处理，所以首次到达即最短**。多个源点同时出发（多源 BFS，求"离最近的源多远"）就把所有源点一起以距离 0 入队，复杂度不变。

加权图里 BFS 的"首次到达即最短"不再成立——这就是为什么要请出 Dijkstra。

## 四、Dijkstra：贪心地逐个盖章

### 直觉

Dijkstra 是贪心算法（greedy）：每轮从"未盖章"的点里挑 d 最小的 u，宣布它的最短路已定（settle，加入集合 S），然后松弛 u 的所有出边。非负权下贪心是对的：想绕到别的未盖章点再回到 u，路上每条边都非负，只会更贵——所以当前最小的 d[u] 已经没有翻盘的机会。

### 逐帧手算（最典型题型）

以无向带权图、源点 A 为例：

![Dijkstra 逐帧过程](img/exam13-fig01-dijkstra-frames.png)

*图 1　Dijkstra 从 A 出发的四帧：绿 = 已 settle，橙 = 本帧刚更新的值。第 5 步 settle B 时 C 保持 7（经 B 要 3+5=8，更差），算法随之结束。*

| 步 | settle | dist（A,B,C,D,E） | 本步更新 |
|---|---|---|---|
| 0 | — | 0, ∞, ∞, ∞, ∞ | 只有源点已知 |
| 1 | A（0） | 0, 6, ∞, 1, ∞ | 松弛 A–B、A–D |
| 2 | D（1） | 0, 3, ∞, 1, 2 | B：min(6, 1+2)=3；E：1+1=2 |
| 3 | E（2） | 0, 3, 7, 1, 2 | C：2+5=7；经 E 到 B 是 3，不变 |
| 4 | B（3） | 0, 3, 7, 1, 2 | 经 B 到 C 要 8，不如 7，不变 |
| 5 | C（7） | 完成 | 到 C 的路：A→D→E→C，权 1+1+5=7 |

> [!TIP] 填表固定套路
> 每帧三件事：① 未盖章里挑 d 最小的点；② 盖章；③ 只松它的邻边。写答案时只解释本步变化的格子是怎么算出来的，没变的格子一笔带过。

### 复杂度

| 实现 | 时间 | 适用 |
|---|---|---|
| 邻接矩阵 + 每轮线性扫最小 | $O(\lvert V\rvert^2)$ | 稠密图 |
| 二叉堆（EXTRACT-MIN + DECREASE-KEY） | $O(\lvert V\rvert\log \lvert V\rvert + \lvert E\rvert\log \lvert V\rvert)=O(\lvert E\rvert \log \lvert V\rvert)$ | 稀疏图 |

把伪代码的账算清：初始化 $\Theta(V)$；EXTRACT-MIN 执行 V 次、每次 O(log V)；DECREASE-KEY 总共 O(E) 次。这个复杂度也常写成 $O((\lvert V\rvert+\lvert E\rvert)\log \lvert V\rvert)$，同一回事。

::: code-group

```java
// 简单版：每轮线性扫最小 d，O(V^2)，适合稠密图/邻接矩阵
int[] dist = new int[n];
boolean[] used = new boolean[n];
Arrays.fill(dist, INF);
dist[src] = 0;
for (int round = 0; round < n; round++) {
    int u = -1;
    for (int v = 0; v < n; v++)                    // 挑未盖章里 dist 最小的
        if (!used[v] && (u == -1 || dist[v] < dist[u])) u = v; // [!code highlight]
    if (u == -1 || dist[u] == INF) break;          // 剩下的都不可达
    used[u] = true;                                // 盖章
    for (int v = 0; v < n; v++)                    // 松弛 u 的所有出边
        if (dist[u] + w[u][v] < dist[v]) {
            dist[v] = dist[u] + w[u][v];
            prev[v] = u;
        }
}
```

```python
# 堆版：O((V + E) log V)
import heapq
dist = [inf] * (n + 1)
dist[k] = 0
pq = [(0, k)]
while pq:
    d, u = heapq.heappop(pq)
    if d != dist[u]:        # [!code warning] 过期条目直接跳过
        continue
    for v, w in graph[u]:
        if d + w < dist[v]:
            dist[v] = d + w
            heapq.heappush(pq, (d + w, v))
```

:::

### 为什么贪心是对的

定理：u 被加入 S 的那一刻必有 d[u] = δ(s, u)。反证思路：若存在更短的真实路径 P′，取 P′ 上最后一个已盖章点之后那个点 u′，算法松弛过它，于是 d[u′] < δ(s, u) ≤ d[u]，那么堆会先弹出 u′ 而不是 u——矛盾。整个论证的基石是边权非负。

### 负权边反例：Dijkstra 为什么会错

![Dijkstra 负权边反例](img/exam13-fig02-negative-edge.png)

*图 2　s→a=2，s→b=5，b→a=−4。Dijkstra 先把 a 盖章为 2；但 s→b→a 才是 5−4=1。负权边允许"先绕远再变近"，先盖章就永远改不回来了。*

> [!CAUTION]
> Dijkstra 遇到负权边**不会报错，只是悄悄给错答案**。判断"这个图能不能用 Dijkstra"时，第一件事就是扫一眼有没有负权边。

## 五、Floyd-Warshall：全对最短路的动态规划

### 为什么不跑 V 次 Dijkstra？

跑 V 次堆版 Dijkstra 是 $O(\lvert V\rvert \lvert E\rvert \log \lvert V\rvert)$；Floyd 是三重循环 $O(\lvert V\rvert^3)$。稠密图（E 接近 V²）时 Floyd 更快，而且实现极简单。数据结构只有一个 n×n 权矩阵 W：W[i][j] = 0 若 i=j，= $\infty$ 若无边。

### DP 状态与递推

核心想法：限制中转点只能取自前 k 个点 {v₁,…,v_k}，让 k 从 0 涨到 n。定义 $D^{(k)}[i,j]$ = 只许用 {v₁,…,v_k} 做中转时 i→j 的最短权，$D^{(0)} = W$（不许中转，只有直达或 ∞），目标 $D^{(n)}$。

k 层时 i→j 的最短路要么不经过 v_k（原样继承），要么经过 v_k（拆成 i→k 与 k→j 两段，两段都来自上一层）：

$$
D^{(k)}[i,j]=\min\{\,D^{(k-1)}[i,j],\ D^{(k-1)}[i,k]+D^{(k-1)}[k,j]\,\}
$$

![Floyd 递推的两种情形](img/exam13-fig03-floyd-recurrence.png)

*图 3　k 层递推：蓝路不经过 v_k，直接继承上一层；橙路拆成 i→k 和 k→j 两段相加。*

### 逐 k 手算（含负权边的例子）

![Floyd 逐层矩阵](img/exam13-fig04-floyd-frames.png)

*图 4　D⁰→D³ 逐层更新（行 = 起点 i，列 = 终点 j；绿 = 对角线 0，橙 = 本层新值）。D¹ 只更新 D[2][3]，D² 只更新 D[3][1]，D³ 只更新 D[1][2]。*

每层实际发生变化的格子（其余经 v_k 绕更贵，不动）：

| k | 更新 | 计算 |
|---|---|---|
| 1 | D[2][3]：∞ → 7 | min(∞, 2+5) = 7 |
| 2 | D[3][1]：∞ → −1 | min(∞, −3+2) = −1 |
| 3 | D[1][2]：4 → 2 | min(4, 5+(−3)) = 2 |

注意这个例子里有 −3 的负权边，Floyd 照样算对——它允许负权边，只要求没有负权环。

> [!NOTE] 原地更新是合法的
> 课件用三页证明：计算 $D^{(k)}$ 时第 k 行、第 k 列不变，对角线恒为 0（$D^{(k)}[j,j]=\min\{0,\ D^{(k-1)}[j,k]+D^{(k-1)}[k,j]\}=0$）。所以实现不用备两个矩阵，直接 `D[i][j] = min(D[i][j], D[i][k] + D[k][j])` 覆盖——本轮 D[i][k] 和 D[k][j] 根本不会变。

伪代码（考点：k 必须在最外层）：

```text
D ← W;  P ← 0
for k ← 1 to n
    for i ← 1 to n
        for j ← 1 to n
            if D[i][j] > D[i][k] + D[k][j]
                D[i][j] ← D[i][k] + D[k][j]   // 原地更新，合法
                P[i][j] ← k                   // 记下中转点
```

### 还原路径：P 数组

只要距离，三重循环就够；要输出路径就靠 P：每当 i→j 经 k 变小，记 P[i][j] = k。递归展开中转点：

```text
path(q, r):
    if P[q][r] != 0:
        path(q, P[q][r]);  print P[q][r];  path(P[q][r], r)
```

例：P[1][4]=6，P[6][3]=3，P[3][4]=0 → 递归出 1→6 段、打印 v6、再 6→3 段打印 v3、3→4 无中转 → 完整路径 v₁, v₆, v₃, v₄。

## 六、Bellman-Ford：有负权时的单源（详见 exam-14）

本讲只在提纲里点名 Bellman-Ford（"负权图 → Bellman-Ford"）；逐轮手算、负环检测、三条正确性性质都在 Lecture 23，已单独写成 [负权最短路（Bellman-Ford）与拓扑排序](exam-14-negative-weights-and-topological-sort)。这里只留三句话应付选型题：

- 做法：把**所有边**整轮松弛，重复 V−1 轮（最短路最多 V−1 条边，V−1 轮后全部收敛）。
- 第 V 轮若还有边能被松弛 → 存在负权环。
- 复杂度 $O(\lvert V\rvert \lvert E\rvert)$，比 Dijkstra 慢，但能处理负权、能检测负环。

## 七、经典变体：最可靠路径

一道经典变体题：每条边的 $r(u,v)\in[0,1]$ 表示信道不断线的概率，求两给定点间最可靠的路径（一条路径的可靠度 = 各边 r 的乘积，取乘积最大者）。

两条路都能做：

1. **改 Dijkstra**：min 换 max——松弛条件反过来，若 $d[v] < d[u]\cdot r(u,v)$ 则 $d[v] \leftarrow d[u]\cdot r(u,v)$；EXTRACT-MIN 换成 EXTRACT-MAX。
2. **不改算法，改边权**：取 $w(u,v) = -\lg r(u,v) \ge 0$，于是 max ∏ r 等价于 min Σ w，原版 Dijkstra 直接跑。

> [!TIP] 变体题的固定思路
> 先写出目标函数（这里是乘积），再想办法塞回标准松弛框架：取负、取对数、翻转比较方向，三选一通常就通了。

## 八、怎么选算法

| 场景 | 算法 | 复杂度 |
|---|---|---|
| 无权 / 等权 | BFS | $O(\lvert V\rvert+\lvert E\rvert)$ |
| 多源等权（离最近的源多远） | 多源 BFS | $O(\lvert V\rvert+\lvert E\rvert)$ |
| 非负权、单源 | Dijkstra（堆） | $O((\lvert V\rvert+\lvert E\rvert)\log \lvert V\rvert)$ |
| 有负权、单源 | Bellman-Ford | $O(\lvert V\rvert \lvert E\rvert)$ |
| DAG（允许负权） | 拓扑序 + 按序松弛 | $O(\lvert V\rvert+\lvert E\rvert)$ |
| 全对、稠密小图 | Floyd-Warshall | $O(\lvert V\rvert^3)$ 时间，$O(\lvert V\rvert^2)$ 空间 |

## 九、考试雷达

高频题型（按出现概率排）：

- **Dijkstra 填表**：给图，写每步 settle 顺序和 dist/p 表。这个题型基本逢考必有，练到不卡壳为止。
- **Floyd 逐层矩阵**：给 4×4 左右的权矩阵，写某一层 D 或最终矩阵。
- **选型 / 对比**：给场景选算法（有无负权？单源还是全对？），或默写复杂度对比表。
- **手改算法**：最可靠路径这类"改松弛方向或边权"的题。
- **Network Delay Time 类**：信号从 k 出发，答案 = $\max_v \operatorname{dist}(k,v)$，有点不可达返回 −1——本质是单源最短路加一个 max。

常见陷阱：

- 图里有负权边还用 Dijkstra——不报错但答案错。
- 填 Dijkstra 表时忘了"settle 之后不再改"，或者 min 相等时也去更新。
- Floyd 的 k 必须在最外层；k 挪进内层会破坏原地更新论证。
- 无向图的边要双向登记（Dijkstra 例题是无向图，松弛两个方向都要松）。
- 加权图上 BFS 首次到达不保证最短，别混用。

两组对比：

| | Dijkstra（堆） | Floyd-Warshall |
|---|---|---|
| 范围 | 单源 | 全对 |
| 负权边 | 不行 | 行（无负环即可） |
| 时间 | $O((\lvert V\rvert+\lvert E\rvert)\log \lvert V\rvert)$ | $O(\lvert V\rvert^3)$ |
| 空间 | $O(\lvert V\rvert+\lvert E\rvert)$ | $O(\lvert V\rvert^2)$ |
| 风格 | 贪心 | 动态规划 |

| | BFS | Dijkstra |
|---|---|---|
| 边权 | 全 1 | 非负任意 |
| 数据结构 | 普通队列 | 优先队列（堆） |
| 何时定案 | 入队（首次到达） | 出堆（settle） |

### 练习 1（单源 + 取 max）

信号从节点 2 出发：times = [(2,1,1), (2,3,1), (3,4,1)]，n = 4。所有节点最早何时全部收到信号？

> [!TIP] 参考答案
> 单源最短路：dist(2)=0，dist(1)=1，dist(3)=1，dist(4)=2。答案 = max = 2。若某个 dist 为 ∞，返回 −1。

### 练习 2（Floyd 手算）

有向图：x→y=1，x→z=2，x→w=4，y→w=4，z→y=9，z→w=2，w→y=6。求全对最短距离矩阵。

> [!TIP] 参考答案
> 只有 z→y 一格会变：k=w 层时 min(9, 2+6)=8。最终矩阵：x 行 0,1,2,4；y 行 ∞,0,∞,4；z 行 ∞,**8**,0,2；w 行 ∞,6,∞,0。其余格子没有任何中转能变小——别默认每层必有更新。
