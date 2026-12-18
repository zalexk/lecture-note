---
title: 精 14 负权最短路与拓扑排序（Bellman-Ford & Topological Sort）
---

# 负权最短路（Bellman-Ford）与拓扑排序（Negative Weights & Topological Sort）

> 基于课件（PDF/PPT）整理，覆盖 Lecture 23。前置知识：[最短路径：Dijkstra 与 Floyd](exam-13-shortest-paths)、[图与遍历](exam-11-graph-bfs-dfs)。延伸阅读：https://www.hello-algo.com/chapter_graph/

::: tip TL;DR
有了负权边，"最短"这件事要重新审一遍：**只要从源点 s 能走到一个负权环，s 到那些点的最短距离就是 $-\infty$，问题没有答案**——算法要做的是检测出来并报告 FALSE。没有负环、但有负权边时，Dijkstra 的"盖章就定稿"会出错（先盖的章可能被绕近），必须换 **Bellman-Ford**：全部边整轮松弛，做 $V-1$ 轮（$O(\lvert V\rvert\lvert E\rvert)$）；第 $V$ 次扫描还能松任何一条边 → 有负环。同一讲的最后一部分是完全独立的 **拓扑排序**：给有向无环图（DAG）的所有点排一个线性序，使每条边都"从左指向右"；队列版（入度 0 的点进队、出队后给邻居减入度）$O(\lvert V\rvert+\lvert E\rvert)$，朴素版每轮扫全部点 $O(\lvert V\rvert^2)$。有环就排不出全部点，这恰好也是环检测。
:::

## 一、负权边：什么时候"越走越便宜"变成"越走越亏"

边权不一定代表距离。常见的两种解释：

- **代价 / 损失**：罚款（penalty）、手续费（fee）、折扣（discount）；
- **换汇图**（currency exchange graph）：负权代表一笔"划算的汇率"，换一圈手里的钱变多。

负权边本身不破坏任何定义："绕路更便宜"照样是最短路问题。真正会把问题弄崩的是**负权环**。

### 负权环（negative-weight cycle）

环上所有边的权值加起来小于 0 的环。

> [!WARNING] "可达"两个字是前提
> 只有当负权环**从源点 s 可达**（reachable）时，$\delta(s,v)$ 才失去定义：绕一圈少一点、绕 $k$ 圈少 $k$ 倍，于是环上（及环后面的）点没有最小权，原话是 "keep going around the cycle, and get $w(s,v)=-\infty$"。
> s 到不了的负环不影响从 s 出发的答案；"可达"限定不能丢。

![含负权环的 8 点图](img/exam14-fig01-negative-cycle.png)

*图 1　8 个点的有向图：e→f 权 3、f→e 权 −6，构成负权环（环权 $3+(-6)=-3<0$）；c↔d 那一对 6 与 −3 的环权是 $+3$，是正环。从 s 到 e 有路（s→e=2），所以这个负环是"可达"的。*

| 图的情况 | 结论 | 该用谁 |
| --- | --- | --- |
| 无负权边 | 正常求最短路 | Dijkstra / Floyd |
| 有负权边、无负环 | 最短路存在且有限 | 单源：Bellman-Ford；全对：Floyd |
| 有从 s 可达的负环 | 答案不存在（$\delta=-\infty$），要**检测出来** | Bellman-Ford 的第 $V$ 次扫描判定 |

## 二、Dijkstra 遇到负权也会错（即使没有负环）

Dijkstra 的贪心依赖"边权非负"：它每轮把 $d$ 最小的未盖章点盖章，并宣布"以后不会被绕近"。负权边让这句话**不成立**，而盖章之后它不再改。

最小反例（三个点 $u,v,w$）：$u\to v=3$，$v\to w=-2$，$u\to w=2$，源点 $u$。

- Dijkstra：松 $(u,v)$ 得 $d[v]=3$，松 $(u,w)$ 得 $d[w]=2$；接着 $w$ 的 $d=2$ 最小，**盖章**。
- 真实最短路：$u\to v\to w=3+(-2)=1<2$。但 $w$ 已经盖章，$d[w]$ 就停在 2。

同一个坑的另一种画法（$s\to a=2$、$s\to b=5$、$b\to a=-4$）见 [最短路径 · 图 2](exam-13-shortest-paths)。

> [!CAUTION]
> Dijkstra 撞上负权边**不会报错，只会悄悄给出错答案**。拿到一张图，第一件事是扫一眼有没有负权边。

## 三、Bellman-Ford：每轮把每条边都松一遍

### 想法

一句话：**一条最短路最多 $\lvert V\rvert-1$ 条边**（经过同一个点两次就是有环，可以删掉或缩成更短）。所以只要让"每条边各被松弛 $\lvert V\rvert-1$ 次"这件事发生，答案就出来了。

最笨的做法恰好是对的：**做 $\lvert V\rvert-1$ 轮，每轮把边表从头到尾扫一遍，每条边试一次松弛。**

> [!NOTE] 原文表述
> "Each edge is relaxed $\lvert V\rvert-1$ times by making $\lvert V\rvert-1$ passes over the whole edge set"；"Any path will contain at most $\lvert V\rvert-1$ edges"。

### 伪代码（和它的三个复杂度数字）

```text
INITIALIZE-SINGLE-SOURCE(V, s)          Θ(|V|)       // d[s]=0，其余 d=∞，p=NIL

for i ← 1 to |V| - 1                    O(|V|)       // V-1 轮
    for each edge (u, v) ∈ E            O(|E|)       // 每轮整表扫一遍
        RELAX(u, v, w)                               // 若 d[v] > d[u]+w 则更新

for each edge (u, v) ∈ E                O(|E|)       // 第 V 遍：只检查，不改值
    if d[v] > d[u] + w(u, v) then return FALSE       // 有负环
return TRUE                                          // 无负环
```

全过程 $O(\lvert V\rvert\lvert E\rvert)$：外层 $V-1$ 轮 × 每轮扫 $E$ 条边，加两次 $O(E)$ 的检查，量级不变。

::: code-group

```java
// 朴素版 Bellman-Ford：O(V·E)。edges 里每条是 {u, v, w}
int[] d = new int[V];
Arrays.fill(d, INF); d[s] = 0;
for (int i = 0; i < V - 1; i++) {            // V-1 轮，不能少
    for (int[] e : edges) {
        int u = e[0], v = e[1], w = e[2];
        if (d[u] != INF && d[u] + w < d[v]) {
            d[v] = d[u] + w;
            prev[v] = u;
        }
    }
}
// 第 V 遍：如果还有边能松，说明存在可达负环
for (int[] e : edges) {
    if (d[e[0]] + e[2] < d[e[1]]) return false;
}
return true;
```

```python
# 同一个算法，Python 版
dist = [inf] * n
dist[s] = 0
for _ in range(n - 1):                       # V-1 轮
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
for u, v, w in edges:                        # 第 V 遍检查
    if dist[u] + w < dist[v]:
        return False                         # 存在负环
return True
```

:::

### 手算一遍：$s,t,x,y,z$ 五点的图

![Bellman-Ford 四轮更新](img/exam14-fig02-bellman-ford-passes.png)

*图 2　5 个点、10 条有向边的例子；边序是 $(t,x),(t,y),(t,z),(x,t),(y,x),(y,z),(z,x),(z,s),(s,t),(s,y)$。四帧是第 1～4 轮结束时的 $d$ 值；橙边是本轮真正改写了 $d$ 的松弛，橙色数字是本轮被改写的点。*

| 轮 | $s$ | $t$ | $x$ | $y$ | $z$ | 本轮真正发生的更新（按边序） |
| --- | --- | --- | --- | --- | --- | --- |
| 初始 | 0 | ∞ | ∞ | ∞ | ∞ | — |
| 第 1 轮 | 0 | 6 | ∞ | 7 | ∞ | $(s,t)$：$t=6$；$(s,y)$：$y=7$ |
| 第 2 轮 | 0 | 6 | 4 | 7 | 2 | $(t,x)$ 先把 $x$ 抬到 11 → $(t,z)$：$z=2$ → $(y,x)$：$x=\min(11,7-3)=4$ |
| 第 3 轮 | 0 | 2 | 4 | 7 | 2 | $(x,t)$：$t=4-2=2$ |
| 第 4 轮 | 0 | 2 | 4 | 7 | $-2$ | $(t,z)$：$z=2-4=-2$ |

四轮后：$\delta(s,t)=2$，$\delta(s,x)=4$，$\delta(s,y)=7$，$\delta(s,z)=-2$。

> [!TIP] 手算的两个习惯
> ① 严格按题目给的**边序**一行一行走，每行只做「$d[v] > d[u]+w$ 就改」，别跳边；同一个点在一轮内可以被多条边改好几次（第 2 轮的 $x$ 就是 11 → 4）。
> ② $V-1$ 轮**一轮都不能省**：这个例子到第 4 轮才算出 $z=-2$。边序不同，中间几轮的数值会不同，但做完 $V-1$ 轮的结果完全相同。

### 和 Dijkstra 摆在一起

| | Bellman-Ford | Dijkstra（堆） |
| --- | --- | --- |
| 时间 | $O(\lvert V\rvert\lvert E\rvert)$ | $O((\lvert V\rvert+\lvert E\rvert)\log\lvert V\rvert)$ |
| 额外空间 | $O(\lvert V\rvert)$ | $O(\lvert V\rvert+\lvert E\rvert)$ |
| 负权边 | 可以 | 不可以 |
| 负环检测 | 可以（第 $V$ 遍） | 不可以 |
| 核心动作 | 所有边反复松弛 | 每次挑 $d$ 最小的点盖章 |

> [!NOTE] 提前收工
> 如果某一轮**一条边都没被更新**，后面再扫也不会变（所有边都已满足 $d[v]\le d[u]+w$），可以直接 `break`。这是常见加速，不影响正确性；但别拿它当正确性证明的替代。

## 四、负环检测：多扫一遍就够

第 $V$ 遍（$V-1$ 轮之后再走一次边表）只检查、不更新：

$$
\text{对每条边 }(u,v)\in E:\quad \text{若 } d[v] > d[u]+w(u,v) \ \Rightarrow\ \text{return FALSE}
$$

为什么这能判？两句话：

- **没有负环**：$V-1$ 轮之后 $d$ 已收敛，所有边满足三角不等式 $d[v]\le d[u]+w(u,v)$，再扫一遍不会有任何一条边违规；
- **有可达负环**：环上总还有边能满足 $d[v] > d[u]+w(u,v)$——值可以无限往下掉，永远"没收敛"。

![负环检测的三帧](img/exam14-fig03-negative-cycle-detection.png)

*图 3　$s\to b=2$、$b\to c=3$、$c\to s=-8$（一圈 $-3$）。$V=3$ 所以只做 2 轮：第 1 轮后 $s=-3,b=2,c=5$；第 2 轮后 $s=-6,b=-1,c=2$。第 3 遍（红边）看 $(s,b)$：$d[b]=-1 > d[s]+2=-4$，还能松 → 有负环 → `return FALSE`。*

> [!IMPORTANT]
> 两个易错点：**轮数是 $V-1$**，检测是**多出来的第 $V$ 遍**；检测那一遍**只看不写**（这时还写值会把自己绕进去，判定条件却没变）。

## 五、为什么 Bellman-Ford 是对的：三条性质 + 一个归纳

先把三条性质记住（正确性证明就靠它们）：

| 性质 | 一句话 | 直觉 |
| --- | --- | --- |
| 上界性质（upper-bound） | 任何时刻 $d[v]\ge \delta(s,v)$ | $d$ 的每个值都对应某条真实路径；初始的 $\infty$ 也是上界 |
| 收敛性质（convergence） | 若 $s\rightsquigarrow u\to v$ 是最短路的一段且此刻 $d[u]=\delta(s,u)$，则松弛 $(u,v)$ 后 $d[v]=\delta(s,v)$ | 松完 $d[v]\le \delta(s,u)+w=\delta(s,v)$，配上来上界性质得等号 |
| 路径松弛性质（path-relaxation） | 若把一条最短路上的边按路径顺序依次松弛（中间夹着别的松弛也没关系），最后就有 $d[v_k]=\delta(s,v_k)$ | 沿路径一站一站地"接力"传值 |

### 定理与归纳证明

**定理**：没有可达负环时，做 $V-1$ 轮后对每个点 $d[v]=\delta(s,v)$。

取一条从 $s$ 到 $v$ 的最短路 $p=\langle v_0,v_1,\dots,v_k\rangle$（$v_0=s$，$k\le V-1$），对**路径长度 $i$** 归纳：

- **基例 $i=0$**：$d[v_0]=d[s]=0=\delta(s,s)$。
- **归纳步**：设前 $i-1$ 轮结束时 $d[v_{i-1}]=\delta(s,v_{i-1})$。第 $i$ 轮里 $\lvert E\rvert$ 条边都会被松一次，轮到边 $(v_{i-1},v_i)$ 时由**收敛性质**得 $d[v_i]=\delta(s,v_i)$；再由**上界性质** $d[v_i]\ge\delta(s,v_i)$，两边夹出等号。
- 最短路最多 $V-1$ 条边，所以 $V-1$ 轮之内整条路径都被按序松过，$d[v_k]=\delta(s,v)$。

**情形 2：存在可达负环时**，反证：若算法仍返回 TRUE，则 $V-1$ 轮后每条边都满足 $d[v]\le d[u]+w(u,v)$；沿某个负环把环上每条边的不等式相加，左边 $d$ 项两两抵消得 $0\le\sum w$，与环权为负矛盾。

## 六、拓扑排序（Topological Sort）

### 定义与存在性

**拓扑排序**：有向无环图（DAG，directed acyclic graph）所有顶点的一个线性排列，满足——若从 $v_i$ 到 $v_j$ 有路径，则 $v_j$ 排在 $v_i$ 之后；两点之间没有路径，谁先谁后都可以。

- 有环的图**没有**拓扑序：环上每个点都要求"我在下一个之前"，绕回自己矛盾。
- DAG 至少有一个拓扑序，而且往往不止一个。
- 用途：job scheduling（先修任务排程）、logistics planning（物流顺序）、course selection（选课先修）……凡是"有依赖的排期"。

**关键观察**：当前**入度（indegree）为 0** 的点（没有入边）一定是某个合法拓扑序的第一名；把它连同它的出边删掉，剩下的问题一模一样。下面两个算法都是这个观察的不同实现。

### 算法一：每轮扫全部点，找入度 0 的点（$O(\lvert V\rvert^2)$）

思路四步：算入度 → 找任意入度 0 的点 → 输出它并删掉它和它的边 → 对剩下的图重复。

```java
// 每轮扫所有点找 min indegree=0 的顶点：O(V^2)
void topsort() {
    for (int counter = 0; counter < numVertex; counter++) {
        Vertex v = FindNewVertexOfInDegreeZero();     // 扫所有点，O(V)
        if (v == null) { Error("Cycle Found"); return; }
        v.topNum = counter;
        for each Vertex w adjacent to v
            w.indegree--;
    }
}
```

复杂度：外层 $V$ 轮 × 每轮 O(V) 的线性查找 = $O(\lvert V\rvert^2)$；更新所有邻边总共只 O(E)，被 $V^2$ 压住。

### 算法二：把入度 0 的点都放进队列（$O(\lvert V\rvert+\lvert E\rvert)$）

- 初始：把所有入度 0 的点入队；
- while 队列非空：出队一个点 $v$（输出它）；对 $v$ 的每个邻点 $w$ 执行 `w.indegree--`；$w$ 的入度变成 0 就立刻入队；
- 输出个数 $< V$ → 说明还有环，没有完整拓扑序。

```java
// 队列版（Kahn 算法）：O(V + E)
Queue<Vertex> q = new ArrayDeque<>();
for (Vertex v : vertices) if (v.indegree == 0) q.add(v);
int cnt = 0;
while (!q.isEmpty()) {
    Vertex v = q.poll();
    order[cnt++] = v;                       // 输出它
    for (Vertex w : adj(v)) {
        if (--w.indegree == 0) q.add(w);    // 减到 0 才入队
    }
}
if (cnt < V) System.out.println("Cycle Found");
```

复杂度：每个点入队、出队各一次 → $O(\lvert V\rvert)$；每条边被看一次 → $O(\lvert E\rvert)$。

### 手算：$v_1$ 到 $v_7$ 的七个点

![拓扑排序队列版四帧](img/exam14-fig04-topo-queue-frames.png)

*图 4　队列版拓扑排序的四帧（点右上角小圈是当前入度，橙色 = 0；绿点 = 在队列里；灰点 = 已经输出）。输出序 $v_1,v_2,v_5,v_4,v_3,v_7,v_6$，七个点全出 → 没有环。*

| 出队 | 被减小的入度 | 新入队（减到 0 的点） |
| --- | --- | --- |
| $v_1$ | $v_2\to0$，$v_3\to1$，$v_4\to2$ | $v_2$ |
| $v_2$ | $v_4\to1$，$v_5\to0$ | $v_5$ |
| $v_5$ | $v_4\to0$，$v_7\to1$ | $v_4$ |
| $v_4$ | $v_3\to0$，$v_6\to2$，$v_7\to0$ | $v_3$、$v_7$ |
| $v_3$ | $v_6\to1$ | — |
| $v_7$ | $v_6\to0$ | $v_6$ |
| $v_6$ | — | —（结束） |

> [!TIP] 手算模板
> 先列一遍初始入度，然后每出一行就从邻接表里把该点的出边划掉、把对应点入度减一；减到 0 的拖进队列。**入度不是 0 别入队**，入队后别再重复入。最后数一数输出个数：等于 $\lvert V\rvert$ 才成功。

### 练一练：$A$ 到 $H$ 的八个点

![拓扑排序练习图 A 到 H](img/exam14-fig05-topo-exercise.png)

*图 5　练习用图：12 条边，其中 $E\to H$ 是绕底部的长弧。求一个拓扑序。*

> [!TIP] 参考答案
> 合法答案之一：$A,B,C,D,E,F,H,G$。任何满足"每条边都从左指向右"的排列都算对——例如按字母序入队的队列版会给出 $A,B,C,E,D,F,H,G$，同样合法。拓扑序不唯一，除非题目额外规定（如"字典序最小"）。

## 七、考试雷达

**典型题型**（按出现概率排）

- **Bellman-Ford 逐轮填表**：给边表和固定边序，问每轮结束后 $d$ 数组长什么样、或某个值第几轮才定稿（2021 Fall Final 的图题就是这种"按序手算"风格）。
- **有没有负环 / 最短路是否存在**：给图或邻接矩阵，问 $\delta(s,v)$ 是否无定义、或某条边上还能不能松。
- **负环检测的判定**：第 $V$ 遍扫描时看到哪条边违规 → 返回 FALSE。
- **拓扑排序**：给 DAG 写一个合法拓扑序（历年材料里只考过一次：2021 Fall Final 一道 10 分题要求写**两个**拓扑序）；或问"有环会怎样"。
- **选型 / 复杂度对比**：给场景（有负权？单源还是全对？有环？）选算法。

**常见陷阱**

- Bellman-Ford 是 **$V-1$ 轮**，检测是**多出来的第 $V$ 遍**，别写成 $V$ 轮。
- 负环要**可达**才算；s 走不到的负环不影响答案。
- 边序影响"中间几轮"的 $d$，不影响最终答案；填空时按题目给的边序老实走。
- 在"有负权边但无负环"的情形下，Dijkstra **可能**对也可能错；考试口径是"有负权边就别用 Dijkstra"。
- 拓扑排序：入度**减到 0** 才入队（别重复入队）；输出个数 $< V$ 说明有环。
- 两版复杂度别混：朴素 $O(\lvert V\rvert^2)$、队列 $O(\lvert V\rvert+\lvert E\rvert)$。

**选型对比**

| | Bellman-Ford | Dijkstra（堆） | Floyd-Warshall | 拓扑序 + 松弛 |
| --- | --- | --- | --- | --- |
| 处理负权 | 可以 | 不可以 | 可以 | 可以（教材延伸） |
| 检测负环 | 可以（第 $V$ 遍） | 不可以 | 收尾看对角线 $<0$ | 不可以 |
| 时间 | $O(\lvert V\rvert\lvert E\rvert)$ | $O((\lvert V\rvert+\lvert E\rvert)\log\lvert V\rvert)$ | $O(\lvert V\rvert^3)$ | $O(\lvert V\rvert+\lvert E\rvert)$ |
| 适用 | 单源、任意权 | 单源、非负权 | 全对、无负环 | DAG 上的单源 |

| | 拓扑排序 | DFS |
| --- | --- | --- |
| 输入 | DAG | 任意图 |
| 输出 | 所有点的线性序 | 访问序 / 完成时间 / 环检测 |
| 有环时 | 排不出完整序（个数 $< V$） | 能检测到回边 |

### 练习 1（Bellman-Ford + 负环）

三点图：$s\to a=1$，$a\to b=-4$，$b\to a=2$，源点 $s$。边序按上面这个顺序。① 做完 $V-1$ 轮后 $d$ 是多少？② 有负环吗？

> [!TIP] 参考答案
> $V=3$，做 2 轮。第 1 轮：$a=1$，$b=1-4=-3$，$b\to a: -3+2=-1<1$ 所以 $a=-1$。第 2 轮：$b=-1-4=-5$，$a=-5+2=-3$。第 3 遍检查：$(a,b)$ 上 $d[b]=-5 > d[a]-4=-7$，还能松 → **有负环**（$a\to b\to a$ 权 $-4+2=-2$），$\delta(s,b)=-\infty$，返回 FALSE。

### 练习 2（拓扑排序）

五门课依赖：$C_1$ 无先修；$C_2,C_3$ 都要求 $C_1$；$C_4$ 要求 $C_2$ 与 $C_3$；$C_5$ 要求 $C_4$。① 写一个合法拓扑序。② 再加一条"$C_4$ 是 $C_1$ 的先修"（即 $C_4\to C_1$），还有拓扑序吗？

> [!TIP] 参考答案
> ① 例如 $C_1,C_2,C_3,C_4,C_5$（$C_3$ 排在 $C_2$ 前也合法）。② 没有：$C_1\to C_2\to C_4\to C_1$ 成环，队列版最后只输出 3 个点（$<5$）→ Cycle Found。
