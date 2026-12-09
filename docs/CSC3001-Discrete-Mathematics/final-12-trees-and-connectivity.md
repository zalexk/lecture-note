---
title: 12 树与连通性（Trees and Connectivity）
---

# 12 树与连通性

> **真题分布**：2021F Q3（12 分，p3）、2022Sum Q5（16 分，p4） —— 共 2 题 28 分
> **考频**：★★★☆☆（7 套卷出了 2 次；树从不与其他内容混考，每次都是一道 12–16 分的纯证明，考的是把某条定义翻译成计数）

> **一句话**：树只有两副面孔——数叶子（度、分支、握手引理）与证等价（唯一路径 $\Leftrightarrow$ 连通且 $|E|=|V|-1$）。

## 这个课题在考什么

树在图论里是一个“定义多、结论少”的对象。课堂给出五六条互相等价的刻画，Final 每次只挑一条来考：2021F Q3 考叶子计数，度大的顶点必然带出许多叶子；2022Sum Q5 考定义等价，把“任两点有唯一路径”与“连通且 $|V|=|E|+1$”互相翻译。

卷面形式因此只有两种。第一种是**叶子下界**：给一棵树和一个度至少为 $d$ 的顶点，问至少有几片叶。第二种是**定义等价**：给两条定义，要求证明它们描述同一类图。两种都不画图、不给具体数字，答案全靠“删点、数分支、数度、归纳”这几步。

分值与难度不成比例。12 分的叶子题只有一句结论，但要把“删掉高点后每个分支各贡献一片叶”说圆；16 分的等价题要写四段单向证明，任何一段缺理由都会掉分。两题都属于“知道套路就能写满、不知道就无从下手”的类型。

这两题都必须手写一遍再对答案。分值集中在“每一步的理由”上：删掉顶点为什么恰好分成 $k$ 个分支、大分量的叶为什么至少有一片不贴被删点、归纳步为什么能引用假设——这些句子在答案里各占 2 到 4 分，只看懂结论写不出来。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| $T$ 是树，某顶点度 $\ge d$，证至少 $d$ 片叶 | 删该顶点数分支，或按分支各取一叶 | 12 |
| Prove that two definitions of a tree are equivalent | 双向翻译，中间架“连通无环” | 16 |
| 给 $|V|,|E|$ 判断是不是树 | 先查连通，再查 $|E|=|V|-1$ | 4–8 |
| 问一棵树最多或最少有几片叶 | 星形取等，路径取 2 | 8 |

两题的来历可以对照着看：

| 卷次 | 题号与分值 | 卷面要求 | 官方给的解法 |
|---|---|---|---|
| 2021F | Q3（12 分） | 树、度 $\ge d$ 的顶点、证 $\ge d$ 片叶 | 删高点，按连通分量各出一叶 |
| 2022Sum | Q5（16 分） | 两条定义互相等价 | 架“连通无环”，再对 $|V|$ 归纳 |

12.1 问的是“树至少有几片叶”，属于计数下界；12.2 问的是“什么样的图才算树”，属于身份判定。前者靠删点，后者靠删叶归纳，删的对象都是“度数小的一端”，这是本章唯一的统一手法，也是两题最容易被串起来考的原因。

**与其它章节的接口**：第 11 章《图的基本概念与度序列》提供度、连通分量与握手引理 $\sum_v\deg(v)=2|E|$；第 04 章《数学归纳法》题型 04.4 只保留本章 12.2 的归纳骨架；第 13 章《平面图与图着色》用 $|E|\le3|V|-6$ 与本章的 $|E|=|V|-1$ 对照；第 14 章《匹配与稳定匹配》的交替路以“树上路径唯一”为前提。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 树（tree） | 连通且无环的简单图 | 题干第一句 "T is a tree" |
| 2 | 森林（forest） | 无环图；每个连通分量是树 | 变体里把树换成森林 |
| 3 | 叶子（leaf） | 度为 1 的顶点 | "at least d leaves" |
| 4 | 内部顶点（internal vertex） | 度 $\ge2$ 的顶点 | 数叶子时先把非叶顶点隔开 |
| 5 | 路径（path） | 顶点互不相同的走法 $v_0v_1\cdots v_k$ | "unique path between u and v" |
| 6 | 环（cycle） | $v_0v_1\cdots v_kv_0$，$v_0,\dots,v_k$ 互不相同，$k\ge2$ | 唯一性与归纳的反证对象 |
| 7 | 连通分量（connected component） | 极大的连通子图 | 删点后数分支 |
| 8 | 握手引理（handshaking lemma） | $\sum_{v\in V}\deg(v)=2|E|$ | 反推“存在度为 1 的顶点” |
| 9 | 树的基本恒等式 | 树有 $|E|=|V|-1$；森林有 $|E|=|V|-c$，$c$ 为分量数 | 一切计数的起点 |
| 10 | 叶子计数恒等式 | $L=2+\sum_{\deg v\ge3}(\deg v-2)$ | 直接给出 $L\ge\Delta$ |
| 11 | 桥（bridge） | 删去后连通分量增加的边 | 树的每条边都是桥 |
| 12 | 生成树（spanning tree） | 连通图的、含全部顶点的树子图 | 变体：连通图必有生成树 |

最容易混的是四处。

第一处：**叶子按度定义，不按位置定义**。有根树里根若只有 1 个孩子（度为 1），它也是叶子；2021F 题干专门补了这句。不要把“根”与“内部顶点”绑定。

第二处：**连通性不能省**。三角形加一个孤立点满足 $|V|=|E|+1$（$4=3+1$），却有环且不连通；所以定义 2 必须写 "connected graph with $|V|=|E|+1$"，两个条件缺一不可。

第三处：**度数和单独用会松一半**。只按“非叶顶点度 $\ge2$”去挤，得到的是 $L\ge d/2$；要得到 $L\ge d$，必须把每个高度顶点的超额 $\deg v-2$ 逐点记进恒等式 10。

第四处：**"leave" 是官方题面的拼写**。2021F Q3 题干两处都写 leave，官方答案也照写；答题时用 leaf，只有逐字照录题面才保留原拼写。

第五处：**“环”要求顶点互不相同**。两条端点相同、边不同的走法（即重边构成的 2-环）在简单图里不存在；本章两题都在简单图上，所以“有环”与“某两点之间有两条不同的简单路径”是同一件事。

第六处：**"unique path" 指简单路径**。若允许绕圈，同一条路可以来回走两遍，唯一性永远不成立；定义 1 里的 path 与第 5 条一致。

**符号约定**（动笔前先摆好，避免中途换名）：

| 符号 | 含义 | 两题里的用法 |
|---|---|---|
| $n$ | $|V|$ | 12.2 的归纳变量 |
| $m$ | $|E|$ | 等式 $m=n-1$ |
| $L$ | 叶子数 | 12.1 的结论对象 |
| $\Delta$ | 最大度 $\max_v\deg(v)$ | 12.1 的更强界 $L\ge\Delta$ |
| $c$ | 连通分量数 | 森林版本 $m=n-c$ |

**三条恒等式的来历**（背下来比现推快，忘了就现推）：

1. 树的 $m=n-1$：对 $n$ 归纳，删一片叶，$n$ 与 $m$ 同时减一；基 $n=2$ 时 $m=1$。
2. 森林的 $m=n-c$：对每个分量用上一条，$m=\sum_i(n_i-1)=n-c$。
3. 叶子恒等式 $L=2+\sum_{\deg v\ge3}(\deg v-2)$：由握手引理 $\sum_v\deg(v)=2m=2n-2$，两边写成 $\sum_v(2-\deg v)=2$；叶贡献 $1$，度为 2 的贡献 $0$，度 $\ge3$ 的贡献负数。

**五个等价刻画速查**（被问“下面哪条能定义树”时按这张表对号）：

| 刻画 | 一句话 | 何时最顺手 |
|---|---|---|
| 连通且无环 | 官方定义 | 一切证明的中间态 |
| 任两点唯一路径 | 定义 1 | 反证环 |
| 连通且 $m=n-1$ | 定义 2 | 计数、归纳 |
| 连通且每条边是桥 | 第三定义 | 删边论证 |
| 连通且 $m=n-1$ 为最小连通边数 | 第四定义 | 极值论证 |

> **本章口诀**：数叶先删高点，证等价先架“连通无环”。

## 一条通式与一张归纳表

**通式（拿到树题先做这五步）**：

1. **认对象**：树、森林还是有根树；题干有没有排除单点图（两道题都写 "at least 2 vertices"）。
2. **摆参数**：$n=|V|$、$m=|E|$、最大度 $\Delta$、叶子数 $L$；树的题永远先写 $m=n-1$。
3. **选工具**：要叶子 → 删高点、按分支下探、或恒等式 10；要边数 → 删叶归纳；要唯一性 → 反证找环。
4. **拆一步**：删顶点看分支数，删叶子看规模；每一步都要说明“删完仍连通、仍无环”。
5. **收口**：把“至少”“恰好”写清，并指明不同分支给出的叶子互不相同。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| ... degree at least $d$ ... at least $d$ leaves | 12.1 | 删高点，每个分支各取一叶 | 题型 12.1 |
| Prove that the following two definitions ... are equivalent | 12.2 | 架“连通无环”，再对 $|V|$ 归纳 | 题型 12.2 |
| Show that a tree with $n$ vertices has $n-1$ edges | 12.2 | 用 12.2 第 (ii) 块的归纳骨架 | 题型 12.2 |
| Is $G$ a tree? | 12.2 | 连通与 $|E|=|V|-1$ 两条都查 | 题型 12.2 |

---

## 题型 12.1 树的叶子数下界

### 识别特征

- 题干三件套：`T is a tree`、`a vertex with degree at least d`、`Show that T has at least d leaves`。
- 12 分，纯文字证明，卷面无图；$d$ 是任意正整数，不是树的参数。
- 结论是“至少 $d$ 片”，不是“恰好”；当 $\Delta=d$ 时，取等的情形是星形 $K_{1,d}$ 的细分。
- 官方证明只有五句话，每一句对应一个引理：删点看分支、单点分量、树至少两叶、分量只与删点连一条边、求和收口。

### 原题

> **来源**：2021F Q3（12 分）· PDF p3

> 3. (12 points) Let $d$ be a positive integer. $T$ is a tree with at least 2 vertices and there is a vertex in $T$ with degree at least $d$. Show that $T$ has at least $d$ leaves.
> (A leave is a vertex with degree 1. The root of $T$ is also a leave if its degree is 1.)

### 官方答案

We remove a vertex with degree at least $d$ and the graph decomposes into at least $d$ connected components. If a connected component is an isolated vertex then it was a leave in the tree. If a connected component is with at least 2 vertices, then it is a tree and it has at least 2 leaves and subsequently at least 1 out of the leaves was not connected to the removed vertex, which indicates that it was a leave in the tree. Thus there were at least $d$ leaves in the tree.

### 解题步骤

**第 0 步：定记号**。取 $v$ 使 $\deg(v)=k\ge d$，记它的邻居为 $u_1,\dots,u_k$。目标改为数出至少 $k$ 片叶，$k\ge d$ 自动成立。

**第 1 步：删 $v$，分支数恰好是 $k$**。断言 $T-v$ 恰有 $k$ 个连通分量，比官方的“至少 $d$ 个”更强。
- 每个邻居 $u_i$ 落在一个分量里。
- $u_i$ 与 $u_j$（$i\ne j$）不可能同属一个分量：若 $T-v$ 中有 $u_i$ 到 $u_j$ 的路 $Q$，则 $Q$ 加上边 $u_iv$、$vu_j$ 是 $T$ 中的一个环，与树无环矛盾。
- 每个分量至少含一个邻居：设分量 $C$ 含顶点 $x$，$T$ 连通，$x$ 到 $v$ 的路最后一条边必从某个 $u_i$ 进入 $v$，这段路除 $v$ 外都在 $T-v$ 中，故 $u_i\in C$。

两条合起来：分量与邻居一一对应，共 $k$ 个。

**第 2 步：单点分量贡献一片叶**。若分量 $C=\{x\}$，则 $x$ 是某个 $u_i$，它在 $T$ 中唯一的邻居是 $v$（否则还有同分量的邻居），故 $\deg_T(x)=1$，是叶。

**第 3 步：大分量至少贡献一片叶**。若 $|C|\ge2$：$C$ 连通且无环（$T$ 的子图），故 $C$ 是树，由第 5 步的引理至少有两片叶。$C$ 与 $v$ 之间在 $T$ 中只有一条边——若有两条 $vx$、$vy$（$x,y\in C$），则 $x$ 到 $y$ 在 $C$ 中的路加上这两条边成环。于是 $C$ 的叶中至多一片与 $v$ 相邻，另一片在 $T$ 中度仍为 1，是整棵树的叶。

**第 4 步：汇总**。不同分量互不相交，取出的叶互不相同；分量数 $k\ge d$，故 $T$ 至少有 $d$ 片叶。

**第 5 步：引理（$n\ge2$ 的树至少两片叶）**。取一条最长简单路径 $P=x_0x_1\cdots x_m$，$m\ge1$。
- $x_0$ 的每个邻居都在 $P$ 上：否则 $yx_0x_1\cdots x_m$ 是更长的路。
- $x_0$ 在 $P$ 上只有一个邻居：若还与 $x_j$（$j\ge2$）相邻，则 $x_0x_1\cdots x_jx_0$ 是环，与无环矛盾。

故 $\deg(x_0)=1$；同理 $\deg(x_m)=1$。$m\ge1$ 保证 $x_0\ne x_m$，得到两片叶。

**第 6 步：两条替代路线（考场可换，结论相同）**。

路线 B（按分支下探，比官方短）：把 $v$ 看作根，$T-v$ 的 $k$ 个分量就是 $k$ 棵子树，根分别是 $u_1,\dots,u_k$。在第 $i$ 棵子树里从 $u_i$ 出发，每步走向一个没走过的邻居，直至无路可走；停下的顶点在这棵子树里度为 1，又不是 $v$，故在 $T$ 中度为 1。$k$ 棵子树给出 $k$ 片互不相同的叶。

路线 C（恒等式，最快）：对树用握手引理，
$$\sum_{v}\deg(v)=2|E|=2(|V|-1)=2|V|-2,$$
移项得 $\sum_{v}\bigl(2-\deg(v)\bigr)=2$。按度分类：叶贡献 $1$，度为 2 的贡献 $0$，度 $\ge3$ 的贡献 $2-\deg(v)$，于是
$$L=2+\sum_{\deg v\ge3}\bigl(\deg(v)-2\bigr).$$
度至少为 $d$ 的那个顶点贡献 $\deg(v)-2\ge d-2$，其余各项非负，故 $L\ge2+(d-2)=d$。这条路线一步到位，还顺带证出更强的 $L\ge\Delta$。

**第 7 步：两个数值核对**

星形 $K_{1,7}$：$n=8$、$m=7$、$L=7$、$\Delta=7$。取 $d=7$，删中心得 7 个单点分量，每一片都是叶，$7\ge7$ 取等；取 $d=3$ 时同一棵树给出 $7\ge3$。

路径 $P_8$：$n=8$、$m=7$、$L=2$、$\Delta=2$。取 $d=2$，删一个端点邻居得两个分量：一个单点（叶）与一条 $P_6$（两片叶，其中一片不贴删点），共 $2\ge2$ 取等。$P_8$ 说明等号不只在星形上出现。

**第 8 步：三条路线的取舍**

| 路线 | 篇幅 | 需要的额外引理 | 适用场合 |
|---|---|---|---|
| 官方删点 | 中 | “树至少两片叶” | 照抄官方，最稳 |
| 分支下探 | 短 | 无，但要说清“停在叶上” | 时间紧、口述证明 |
| 恒等式 | 最短 | 握手引理 | 想顺带证 $L\ge\Delta$ |

**第 9 步：考场落笔骨架**（英文写，四句起承转合）：

- 起：`Let v be a vertex with deg(v) = k >= d, and let its neighbours be u_1, ..., u_k.`
- 承：`Removing v splits T into exactly k components, one through each u_i.` 补一句理由：两条边若落在同一分量就会成环。
- 转：`A singleton component is a leaf. A larger component is a tree with at least two leaves, at most one of which is adjacent to v.`
- 合：`Hence each of the k components contributes a distinct leaf, so T has at least k >= d leaves.`

**第 10 步：反方向的题型（叶子多了会怎样）**

本章只考下界，但同一套计数能回答上界：$L\le n-1$，等号当且仅当 $T$ 是星形；$L=2$ 当且仅当 $T$ 是路径。证法都用 $L=2+\sum_{\deg\ge3}(\deg-2)$ 与 $\sum_v\deg(v)=2n-2$ 联立，考场上若问“这棵树可能长什么样”，答“看 $\Delta$ 与 $n$ 的比”比画图快。

**第 11 步：官方答案逐句对译**（英文照录，中文解释放在右栏）

| 官方句子 | 中文对照 | 用到的规则 |
|---|---|---|
| We remove a vertex with degree at least $d$ and the graph decomposes into at least $d$ connected components. | 删去一个度至少为 $d$ 的顶点，图分解成至少 $d$ 个连通分量。 | 删点看分支数 |
| If a connected component is an isolated vertex then it was a leave in the tree. | 若某连通分量是孤立顶点，则它就是原树中的一片叶。 | 单点分量的唯一邻居是被删点 |
| If a connected component is with at least 2 vertices, then it is a tree and it has at least 2 leaves ... | 若某连通分量至少含 2 个顶点，则它是树、至少有两片叶…… | 子图继承无环，连通则成树 |
| ... and subsequently at least 1 out of the leaves was not connected to the removed vertex, which indicates that it was a leave in the tree. | ……于是其中至少一片没有与被删点相连，这说明它在原树中仍是叶。 | 分量与删点之间只有一条边 |
| Thus there were at least $d$ leaves in the tree. | 因此原树至少有 $d$ 片叶。 | 各分量的叶互不相同，可相加 |

**第 12 步：评分点分布**（按常见给分习惯估算，非官方评分标准）

| 采分点 | 说明 | 估计分值 |
|---|---|---|
| 取顶点并定 $k=\deg(v)\ge d$ | 写明 $k\ge d$ | 2 |
| 删 $v$ 后至少 $k$ 个分量 | 指出邻居落在不同分量，否则成环 | 4 |
| 单点分量是叶 | 该点原度数为 1 | 2 |
| 大分量是树且有叶 | 引用“树至少两片叶” | 2 |
| 大分量至少一片叶不贴 $v$ | 分量与 $v$ 之间只有一条边 | 2 |
| 收口：$k\ge d$ 且叶互不相同 | 显式写出结论 | 2 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "remove a vertex with degree at least $d$" | 选度至少 $d$ 的顶点，$k=\deg v\ge d$ | 选度小的顶点凑不出 $d$ 个分支 |
| "decomposes into at least $d$ connected components" | 邻居两两不同分支，且每个分支含一个邻居；实际恰好 $k$ 个 | 写 "at least" 够用，写 "exactly $k$" 更能防数错 |
| "an isolated vertex ... was a leave" | 单点分量的唯一顶点只与 $v$ 相邻，度为 1 | 不能说“单点分量没有叶” |
| "it is a tree and it has at least 2 leaves" | 连通无环的子图是树；$n\ge2$ 的树至少两片叶 | 直接写“显然有叶”会丢引理分 |
| "at least 1 out of the leaves was not connected to the removed vertex" | 分支与 $v$ 之间只有一条边，至多一片叶贴着 $v$ | 不排除贴 $v$ 的那片，会把它误算成度 2 |
| "Thus there were at least $d$ leaves" | 各分支的叶互不相同，可相加 | 同一片叶不能跨分支重复计数 |

> **验证**：`_final_work/verify/ch12-trees.py` 用普吕弗序列（Prüfer sequence）枚举 $n=2..8$ 的全部 280392 棵标号树，对每个顶点 $v$ 检查 $T-v$ 的分量数恰为 $\deg(v)$、每个分量都含整棵树的叶，并验证 $L\ge2$、$L\ge\Delta$ 与恒等式 $L=2+\sum_{\deg\ge3}(\deg-2)$。输出 `[ok] 2021F Q3: 280392 labeled trees n=2..8: leaves>=2, leaves>=Delta, and T-v has exactly deg(v) components, each containing a leaf of T`。

### 易错点

1. **只用度数和，得出 $L\ge d/2$**。把非叶顶点一律按度 2 算，挤出来只有一半。防法：走分支路线，或用恒等式 $L=2+\sum(\deg-2)$ 逐点记账。
2. **说“删 $v$ 后至少 $d$ 个分支”却不证**。必须指出邻居两两不同分支（否则成环），否则这句话是猜的。
3. **把分支里的叶直接当成整棵树的叶**。分支的叶可能与 $v$ 相邻，在 $T$ 中度是 2；要挑“不贴 $v$”的那片。
4. **忘记 $|V|\ge2$**。单点树没有叶（度为 0），题干的两点条件正是为此；引用“树至少两片叶”前先看顶点数。
5. **只证“至少两片叶”就收尾**。题目要的是 $d$ 片，两片只是引理。
6. **照抄题面的 leave**。答题写 leaf；只有逐字照录题干时才保留 leave。
7. **把结论写成“恰有 $d$ 片叶”**。题目是“至少”，$K_{1,7}$ 在 $d=3$ 时有 7 片叶，远超 $d$；写“恰好”直接错。
8. **$d=1$ 时以为无话可证**。$d=1$ 的结论是“至少一片叶”，$d=2$ 的结论正是引理本身；两档都要能落笔。

### 变体

- **更强结论**：$L\ge\Delta$（最大度）。取 $d\le\Delta$ 即得本题；证明用恒等式 $L=2+\sum_{\deg\ge3}(\deg-2)$，一行收尾。
- **取等情形**：$L=\Delta$ 当且仅当度 $\ge3$ 的顶点至多一个，即 $T$ 是星形 $K_{1,\Delta}$ 的细分（每个分支是一条路；$\Delta=2$ 时就是路径）。$d$ 取 $\Delta$ 时等号正好落在这些树上。
- **森林版本**：$c$ 个分量的森林有 $|E|=|V|-c$；每个分量各出至少两片叶，叶数 $\ge2c$（$|V|\ge2c$ 时）。
- **有根树版本**：问“根到叶的最长路”，答案是最长路径的另一端；与本题共用“最长路径端点必为叶”的引理。
- **接 12.2**：等价题的归纳步也要“树有叶”这条引理，见题型 12.2 第 (ii) 块。
- **细分版本**：把星形 $K_{1,d}$ 的每条边细分成一条路，得到 $n$ 更大、但 $L=\Delta=d$ 仍取等的树；这说明取等条件与 $n$ 无关，只与“度 $\ge3$ 的顶点只有一个”有关。
- **给定度序列的版本**：若题面直接给度序列，用 $L=2+\sum_{\deg\ge3}(\deg-2)$ 一步算出叶子数，不必数分支；这是本章最快的一条路，也是第 11 章度序列题型与本章的接口。

---

## 题型 12.2 树的两个定义等价

### 识别特征

- 题干出现 "Prove that the following two definitions of a tree are equivalent"，下面跟两条编号定义。
- 一条讲路径（任两点有唯一路径），一条讲计数（连通且 $|V|=|E|+1$），16 分。
- 两条定义都不提“无环”，这是本题的难点：必须自己把“连通且无环”搬出来当桥。

两条定义强在不同方向。定义 1 强在“路径唯一”，一上手就能反证环；定义 2 强在“边数确定”，一上手就能算 $m=n-1$。直接互推会卡在“怎样从路径唯一数出边数”，所以官方先造中间态“连通且无环”，把一段难证的等价拆成两段各自好证的。

| 定义 | 给了什么 | 最顺手的一步 | 最不顺手的一步 |
|---|---|---|---|
| 定义 1 | 每条点对只有一条路 | 有环必出两条路，反证 | 推不出 $m=n-1$ |
| 定义 2 | 连通加边数 | 握手引理找度 1 的顶点 | 推不出路径唯一 |

### 原题

> **来源**：2022Sum Q5（16 分）· PDF p04

> 5. (16 points) Assume that there are at least 2 vertices in a graph in this question. Prove that the following two definitions of a tree are equivalent:
>
> 1. a graph $G=(V,E)$ such that for every two different vertices $u,v\in V$ there is a unique path between $u$ and $v$;
> 2. a connected graph $G=(V,E)$ with $|V|=|E|+1$.

### 官方答案

Let us show that both definitions are equivalent to a connected graph with no cycles.

If $G$ is a connected graph with no cycles then every pair of vertices $u,v$ can be connected by a path $P$. This path is unique because if there are two different paths $P,R$, then their union contains a cycle.

If every two vertices in $G$ can be connected by a unique path then $G$ is connected. $G$ also has no cycles $C$ because any two vertices $u,v\in C$ are connected by at least 2 paths.

Let us show by induction on $|V|$ that for connected graphs having no cycles is equivalent to $|V|=|E|+1$.

Indeed, induction base: $|V|=2$ - it follows immediately by $|E|=1$.

Induction step: assume we are given a connected graph with $|V|>1$. If $G$ has no cycles, then we can find a leaf $u$ (go along any path until we get a vertex of degree 1). Since $G\setminus\{u\}$ also has no cycles we can apply induction base to conclude that $|V|-1=(|E|-1)+1$, hence $|V|=|E|+1$.

Now if $G$ has $|V|=|E|+1$, then from handshaking lemma $\sum_{v}\deg(v)=2|E|=2|V|-1$ and the fact that $\deg(v)>0$ (graph is connected) we find that for some vertex $v$ we have $\deg(v)=1$. It follows that $v$ is a leaf. We conclude by induction that $G\setminus\{v\}$ has no cycles and adding a leaf doesn't add cycles hence $G$ has no cycles.

### 解题步骤

三块分工：第 (i) 块把两条定义都接到“连通且无环”上；第 (ii) 块用归纳把“连通且无环”接到 $|V|=|E|+1$；第 (iii) 块是 (ii) 的反向，官方用握手引理完成。最后用传递性收口。

![树的三条定义等价关系](img/ch12-tree-equivalence.png)

*图：本章证明路线示意（示意图，非原卷）。左框是定义 1，右框是定义 2，中间框是官方答案架起的“连通且无环”；(i) 证第一段双箭头，(ii)(iii) 证第二段双箭头，底部虚线是传递性得到的结论。*

**(i) 定义 1 $\Leftrightarrow$ 连通且无环**

方向 A（连通无环 $\Rightarrow$ 唯一路径）：
- 存在性：连通的定义就是任两点有路。
- 唯一性：设 $u,v$ 之间有两条不同的简单路径 $P,R$。从 $u$ 出发同时走两条路，取最后一个公共顶点 $w$（至少 $u$ 是公共的），再取 $w$ 之后两条路第一次重新相遇的顶点 $z$（至少 $v$ 是相遇点）。$w$ 到 $z$ 的两段路内部不相交，拼起来是一个环，与无环矛盾。

方向 B（唯一路径 $\Rightarrow$ 连通且无环）：
- 连通：唯一路径本身是一条路，存在性已经包含。
- 无环：若有一个环 $C$，在 $C$ 上取两个不同顶点 $u,v$，环的两段弧是两条不同的 $u$–$v$ 路，与唯一性矛盾。

**(ii) 对 $|V|$ 归纳：连通且无环 $\Leftrightarrow|V|=|E|+1$**

基（$|V|=2$）：两点连通则必有一条边；简单图不能有重边，故 $|E|=1=2-1$。

归纳步（$|V|\ge3$，设结论对 $|V|-1$ 成立）：
- 正向（无环 $\Rightarrow$ 计数）：由 12.1 第 5 步的引理取一片叶 $u$（最长路径的端点）。删 $u$：$G-u$ 仍连通（$u$ 只有一条边，其余顶点之间的路不经过 $u$），仍无环，顶点数 $|V|-1\ge2$。用归纳假设得 $|V|-1=(|E|-1)+1$，即 $|V|=|E|+1$。
- 反向（计数 $\Rightarrow$ 无环）：连通保证 $\deg(v)\ge1$；又 $2|E|=2(|V|-1)<2|V|$，平均度 $<2$，故存在 $\deg(v)=1$。删 $v$：$G-v$ 仍连通，且 $(|V|-1)=(|E|-1)+1$ 仍成立，用归纳假设得 $G-v$ 无环；$v$ 只有一条边，任何经过 $v$ 的环要在 $v$ 用两条边，不可能，故 $G$ 无环。

**(iii) 握手引理那一步在做什么**

官方把 (ii) 的反向单独写成一段，核心只有一个不等式：
$$\sum_{v}\deg(v)=2|E|=2(|V|-1)\quad\Longrightarrow\quad\frac{1}{|V|}\sum_{v}\deg(v)=2-\frac{2}{|V|}<2.$$
平均度严格小于 2，而连通图的每个度都 $\ge1$，所以最小值只能是 1。这一步同时排除了“所有度都 $\ge2$”与“存在孤立点”两种情形，是整道题唯一用到边数的地方。

**(iv) 收口**

定义 1 $\Leftrightarrow$ 连通且无环 $\Leftrightarrow$ 定义 2，四段都是单向证明，串起来就是双向等价。最后一句要显式写 "the two definitions are equivalent"，不能只停在中间结论。

**(v) 五个小图逐个核对**（考前自检用，$n\le4$）：

| 图 | $n$ | $m$ | 唯一路径 | 连通且无环 | $m=n-1$ | 是树 |
|---|---|---|---|---|---|---|
| $P_2$ | 2 | 1 | 是 | 是 | 是 | 是 |
| $P_4$ | 4 | 3 | 是 | 是 | 是 | 是 |
| $K_{1,3}$ | 4 | 3 | 是 | 是 | 是 | 是 |
| $C_4$ | 4 | 4 | 否 | 否 | 否 | 否 |
| 三角形加孤立点 | 4 | 3 | 否 | 否（不连通） | 是 | 否 |

最后一行的存在说明：定义 2 里的 "connected" 不是修饰语，而是必要条件；只查 $m=n-1$ 会把三角形加孤立点判成树。

**(vi) 考场落笔骨架**（英文写，五段对应官方四块加收口）：

- 立中间态：`It suffices to show that both definitions are equivalent to "connected and acyclic".`
- 第一段（无环到唯一）：`Connectivity gives existence; if two distinct paths existed, their union would contain a cycle, contradicting acyclicity.`
- 第二段（唯一到无环）：`Uniqueness gives connectivity; a cycle would give two paths between any two of its vertices.`
- 第三段（归纳）：`Induct on |V|. Base |V|=2 gives |E|=1. For the step, remove a leaf u; G-u stays connected and acyclic, so the induction hypothesis gives |V|-1=(|E|-1)+1.`
- 第四段（反向）：`If |V|=|E|+1, the handshaking lemma forces some vertex to have degree 1; remove it, apply the hypothesis, and note that a leaf lies on no cycle.`
- 收口：`By transitivity the two definitions are equivalent.`

**(vii) 与第 04 章的接口**

本题的归纳骨架（删叶、规模减一、引用假设）就是第 04 章题型 04.4 的内容，那里只保留骨架与两行勘误，正文在这里。复习时的顺序应当是：先本章第 (ii) 块，再回 04.4 看骨架，最后合上书写一遍五段骨架；反过来背归纳步骤而不懂为什么删叶仍连通，考场上会写不出第三段的第一句。

**(viii) 官方答案逐句对译**

| 官方句子 | 中文对照 | 对应的块 |
|---|---|---|
| Let us show that both definitions are equivalent to a connected graph with no cycles. | 只证两条定义都与「连通且无环」等价。 | 立中间态 |
| If $G$ is a connected graph with no cycles then every pair of vertices $u,v$ can be connected by a path $P$. | 若连通无环，任意两点之间有路。 | (i) 方向 A 的存在性 |
| This path is unique because if there are two different paths $P,R$, then their union contains a cycle. | 路唯一：两条不同的路并起来必含环。 | (i) 方向 A 的唯一性 |
| If every two vertices in $G$ can be connected by a unique path then $G$ is connected. | 若任两点有唯一路，则图连通。 | (i) 方向 B 的连通性 |
| $G$ also has no cycles $C$ because any two vertices $u,v\in C$ are connected by at least 2 paths. | 图也无环：环上任意两点至少有两条路。 | (i) 方向 B 的无环性 |
| Let us show by induction on $|V|$ that for connected graphs having no cycles is equivalent to $|V|=|E|+1$. | 下面用归纳证明：连通无环等价于边数等式。 | (ii) 的目标 |
| Indeed, induction base: $|V|=2$ - it follows immediately by $|E|=1$. | 基：两点连通就只有一条边。 | (ii) 的基 |
| Induction step: ... If $G$ has no cycles, then we can find a leaf $u$ (go along any path until we get a vertex of degree 1). | 归纳步：无环则必有叶，沿路走到头即可。 | (ii) 的正向 |
| Since $G\setminus\{u\}$ also has no cycles we can apply induction base to conclude that $|V|-1=(|E|-1)+1$, hence $|V|=|E|+1$. | 删叶后仍无环，套用归纳假设得计数式。 | (ii) 的正向 |
| Now if $G$ has $|V|=|E|+1$, then from handshaking lemma $\sum_v\deg(v)=2|E|=2|V|-1$ and the fact that $\deg(v)>0$ we find that for some vertex $v$ we have $\deg(v)=1$. | 反向：握手引理逼出度为 1 的顶点。 | (iii) |
| It follows that $v$ is a leaf. We conclude by induction that $G\setminus\{v\}$ has no cycles and adding a leaf doesn't add cycles hence $G$ has no cycles. | 该点是叶；删叶归纳得无环，加回叶不加环。 | (iii) 收口 |

**(ix) 评分点分布**（按常见给分习惯估算，非官方评分标准）

| 采分点 | 说明 | 估计分值 |
|---|---|---|
| 立中间态 | 点明只需证两条定义都与「连通且无环」等价 | 2 |
| (i) 无环到唯一 | 存在性与唯一性分开写，唯一性指出两条路并出环 | 4 |
| (i) 唯一到无环 | 用“环上两点有两条弧”反证 | 3 |
| (ii) 基 | $|V|=2$ 时 $|E|=1$ | 1 |
| (ii) 正向 | 取叶、删叶后仍连通无环、引用归纳假设 | 3 |
| (iii) 反向 | 握手引理找度 1 点、删点归纳、加叶不加环 | 3 |
| 收口 | 显式写出 "the two definitions are equivalent" | 2 |

**(x) 两题合练：拿到一张图怎么走完流程**

1. 先数 $n$ 与 $m$，若 $m\ne n-1$，立刻不是树（定义 2）。
2. 若 $m=n-1$，跑一次广度优先搜索（BFS）或深度优先搜索（DFS）查连通；不连通就是三角形加孤立点那一类，仍不是树。
3. 连通且 $m=n-1$，由本题第 (ii) 块断定为树，不必再查环——环会自动被边数排除。
4. 是树之后，用 12.1 的恒等式 $L=2+\sum_{\deg\ge3}(\deg-2)$ 直接算叶子数，不必遍历。
5. 若题目追问“叶子为什么至少有两片”，答第 (ii) 块取叶那一句：沿任意路走到头。

这套流程把两题串成一条线：12.2 负责判定身份，12.1 负责在已经判定为树之后做计数。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "both definitions are equivalent to a connected graph with no cycles" | 找共同中间态，把双向拆成四段单向 | 直接互推会在“唯一路径怎样给出边数”处断掉 |
| "their union contains a cycle" | 两条不同路径必有分叉与重汇，中间夹一个环 | 只说“会成环”而不指出分叉点，过程分不稳 |
| "any two vertices $u,v\in C$ are connected by at least 2 paths" | 环上两点有两条弧 | 这是“无环”的必要条件，反向正是方向 A |
| "induction base: $|V|=2$ ... $|E|=1$" | 简单图两点间至多一条边，连通则恰一条 | 基不能取 $|V|=1$，题干已排除 |
| "apply induction base" | 应对 $G\setminus\{u\}$ 用归纳假设（见勘误） | 基只覆盖 $|V|=2$，撑不起归纳步 |
| "$2|E|=2|V|-1$" | 应为 $2(|V|-1)$（见勘误） | 奇偶立刻矛盾：左边偶数，右边奇数 |
| "adding a leaf doesn't add cycles" | 度为 1 的顶点不可能落在任何环上 | 这是反向归纳的收口句，不能省 |

> **勘误**：官方把 $\sum_v\deg(v)=2|E|=2|V|-1$，应为 $2(|V|-1)$；同段 "apply induction base" 应为 induction hypothesis。
> 理由：$2|E|$ 是偶数而 $2|V|-1$ 是奇数，两者不可能相等；由 $|V|=|E|+1$ 移项得 $2|E|=2(|V|-1)$，代 $|V|=2$ 得 $2|E|=2$，与基一致。归纳基只覆盖 $|V|=2$，对 $|V|-1\ge2$ 的 $G\setminus\{u\}$ 只能引用归纳假设。验证脚本对 $n=2..12$ 的路径逐条核对 $2|E|=2(|V|-1)$，并确认 $2|V|-1$ 恒为奇数。

> **验证**：`_final_work/verify/ch12-trees.py` 穷举 $n=2..6$ 的全部 33866 个简单图，逐一比对“任两点有唯一路径”“连通且无环”“连通且 $|E|=|V|-1$”三个条件，三者完全一致；再用三角形加孤立点验证 $|V|=|E|+1$ 单独不成立。输出 `[ok] 2022Sum Q5: all 33866 simple graphs n=2..6: unique u-v path <=> connected and acyclic <=> connected and |E|=|V|-1`、`[ok] 2022Sum Q5: triangle + isolated vertex has |V|=|E|+1=4 but is disconnected and cyclic -> 'connected' is essential`。

### 易错点

1. **只证一个方向**。"equivalent" 要两个方向；官方用中间态把它拆成四段单向，少一段就是半道题。
2. **用 $|V|=|E|+1$ 直接推无环，不检查连通**。三角形加孤立点：$|V|=4$、$|E|=3$，满足等式却有环。防法：把 "connected" 与等式一起写。
3. **反向归纳删点后不证仍连通**。删叶保持连通，删割点会把图拆开；归纳假设要求 $G-v$ 连通，这一步必须点名 $v$ 是叶。
4. **唯一性只说“否则有环”**。要指出分叉点 $w$ 与重汇点 $z$，说明两段内部不相交，环才成立。
5. **把 1 个顶点的图当基**。题干要求至少 2 个顶点；单点图虽然满足 $|V|=|E|+1$，但 "for every two different vertices" 是空真，讨论它会节外生枝。
6. **抄错常数**：$2|E|=2|V|-1$ 是官方笔误，照抄会自相矛盾。
7. **归纳步写成 $|V|>1$**。官方这句不严谨：$|V|=2$ 是基，归纳步必须从 $|V|\ge3$ 起，否则删叶后只剩 1 个点，无基可引。
8. **把“无环”当“没有三角形”**。$C_4$ 是环但不是三角形；本章的环指任意长度的简单环，含 $C_4$ 及更长，方向 B 的证明对任意长度都成立。
9. **第四段忘了“加叶不加环”**。反向归纳删点后要说明“把度 1 的顶点接回去不会产生环”，官方一句 "adding a leaf doesn't add cycles" 就是这句话，漏掉则归纳只证了一半。

### 变体

- **第三定义（每条边都是桥）**：证法与本题同构，仍以“连通无环”为桥。连通无环 $\Rightarrow$ 每条边是桥：若边 $e=xy$ 不是桥，删去后 $x,y$ 仍连通，$e$ 加上那条路成环。反之若每条边是桥，则无环：环上任一边删去后，环的其余部分仍连通它的两端，故该边不是桥。接上本题第 (i)(ii) 块，五种刻画全部互通。
- **第四定义**：$G$ 连通且 $|E|=|V|-1$ 是最小的连通边数（删任一边就不连通）。与 12.1 的删点计数同源。
- **森林版本**：$c$ 个分量时 $|E|=|V|-c$；对分量数归纳，或对每个分量用本题结论后相加。
- **生成树**：连通图只要还有环，就删去环上一条边，反复直到无环，得到生成树；删边次数为 $m-(n-1)$，故任何连通图满足 $m\ge n-1$，取等恰在树上。
- **平均度版本**：由握手引理，树满足 $\frac{1}{n}\sum_v\deg(v)=2-\frac{2}{n}<2$；反过来任何连通且平均度 $\ge2$ 的图必含环。这条与 12.1 的路线 C 是同一个不等式的两种用法。
- **2021F Q3** 的叶子下界是本题归纳步的引理，见题型 12.1 第 5 步；两题合起来就是“树 = 连通无环 = 唯一路径 = 边数确定”的完整闭环。
