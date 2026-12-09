---
title: 13 平面图与图着色（Planar Graphs and Colouring）
---

# 13 平面图与图着色

> **真题分布**：2024F Q2（16 分，p2）、2025F Q5（18 分，p4–p5）、2023S Q1（12 分，p2）、2023S Q7（16 分，p4） —— 共 4 题 62 分
> **考频**：★★★★☆（7 套 Final 中 3 套考、共 4 题 62 分；2023S 一套独占两题 28 分，2024F 与 2025F 各占一题，2021F、2022F、2022Sum、2023F 未单独出平面图或着色）

> **一句话**：平面图只有三条恒等式可算——度数和 $2m$、面长和 $2m$、Euler 的 $n-m+f=2$——其余都是推论；着色只有一个构造——Mycielski 每做一次色数加一、团数不动。

## 这个课题在考什么

卷面上这一章分成互不重叠的两半。前半是平面图：给一张画在平面上的图，问顶点、边、面三者的关系，或者反过来由关系否定平面性。后半是着色：给色数 $\chi(G)$ 与团数 $\omega(G)$，问能不能把两者拉开。CSC3001 既不考 Kuratowski 定理（用 $K_5$、$K_{3,3}$ 的细分判定平面性），也不考四色定理，考点全部落在“把画图这件事翻译成方程”上。

平面嵌入能提供的独立信息只有三条。第一，简单图没有自环也没有重边，围不出 1 边形与 2 边形，所以每个面的面长至少是 3。第二，每条边被两个面共用（桥的两侧是同一个面，也照样计两次），把所有面的面长相加，每条边恰好被计两次，得 $\sum_{\text{面}}\text{面长}=2m$。第三，顶点、边、面满足 Euler 公式 $n-m+f=2$（连通时；$c$ 个连通分量时右端换成 $1+c$）。三条一联立，用 $3f\le2m$ 与 $f=2-n+m$ 消去 $f$，就得到 $m\le3n-6$。

这条不等式是必要条件：违反它的图一定不平面，满足它的图未必平面（$K_{3,3}$ 满足 $m\le3n-6$ 却不平面）。2024F Q2 的 $K_5$ 站在“违反”的一侧，$m=10>3\cdot5-6=9$，一行完事。2025F Q5 走另一侧：题面给“每个顶点度恰好 4”与“每个面都是三角形”，把同样三条当成方程组反解顶点数，再用 $x\ge3$ 与 $x\le3$ 夹出外边界长度 $x=3$ 唯一，于是一个簇只能是八面体图，$v=6$。

着色部分只考两个量。色数 $\chi(G)$ 是最少用几种颜色；团数 $\omega(G)$ 是最大完全子图有几个顶点。$\omega(G)\le\chi(G)$ 永远成立——完全子图的顶点两两相邻，必须各用一色——反过来不成立，$C_5$ 的 $\omega=2$ 而 $\chi=3$。要把差距做大只能靠构造。2023S Q7 给的 Mycielski 构造每做一次 $\chi$ 恰好加一，而 $\omega$ 从第二次起一直停在 2，所以 $\chi-\omega$ 可以任意大。

2023S Q1 是本章最短的一题，12 分只问“这张图不是二分图”。二分图的判定等价是“不含奇环”，题目给的图是 5-环 $2\to3\to6\to5\to4\to2$ 再挂一片叶子 $1$，奇环长度 5，一句话就够。官方答案也只写了一句，但那一句背后的“奇环为什么让染色必然冲突”要自己补。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Show that $K_5$ … is not planar | 用 $m\le3n-6$ 否定；要过程分时补出上界的来历 | 16 |
| 芯片 / 网络包装，4-正则 + 每面三角形 + $k$ 个同构分量 | 两个方程 $e=2v$、$v-e+g=1$，再夹出 $x=3$，证 $n=6k$ | 18 |
| Show that the below graph is not bipartite | 找出奇环，写出交替染色必冲突 | 12 |
| Mycielski：证 $G_k$ 无三角当且仅当 $G_{k+1}$ 无三角 | 按“含几个影子顶点”分类讨论 | 6 |
| Mycielski：证 $\chi(G_{k+1})=\chi(G_k)+1$ | 上界让影子抄原色、新色给 $w$；下界把 $t$ 色压成 $t-1$ 色（只改染 $w$ 色的点） | 6 |
| Mycielski：证 $\chi-\omega$ 任意大 | 链 $G_1=K_1$，$\chi(G_k)=k$、$\omega(G_k)=2$，取 $k=d+2$ | 4 |

**与其它章节的接口**：第 11 章《图的基本概念与度序列》的度、握手引理 $\sum_v\deg(v)=2m$ 与二分图定义是 13.1、13.3 的入口；第 12 章《树与连通性》的 $m=n-1$ 是 $m\le3n-6$ 的极端对照；Euler 公式 $n-m+f=2$ 在本章首次系统使用，13.1 推上界、13.2 解方程组；第 09 章《星星棒、满射与鸽巢》的鸽巢原理支撑 13.2 里“$x\ge3$”与“至少两个内部顶点各接三个边界点”两步；第 04 章《数学归纳法》的骨架支撑 13.4 的链式构造；第 14 章《匹配与稳定匹配》的 Hall 定理只在二分图上用，判定二分要靠 13.3。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 平面图（planar graph） | 能画在平面上，使任意两条边只在公共端点处相交的图 | 13.1 的结论 “not planar” |
| 2 | 平面嵌入（plane graph / plane embedding） | 已经画好、没有交叉的一个具体画法 | 只有画好才有“面”，图本身没有面 |
| 3 | 面（face） | 平面被边划分出的连通区域；无界的那个叫外面（outer face） | 13.2 的 $g$ 与 $x$ |
| 4 | 面长（face length） | 围成该面的边的条数；桥被同一个面用两次，各计一次 | 面长和 $=2m$ |
| 5 | 面长和恒等式 | $\sum_{\text{面}}\text{面长}=2m$ | 13.1 的核心，13.2 的 $3g+x=2e$ |
| 6 | Euler 公式 | 连通平面图 $n-m+f=2$；$c$ 个分量时 $n-m+f=1+c$ | 与 5 联立消 $f$ |
| 7 | 三角形面 | 面长为 3 的面；$n\ge3$ 的简单平面图每个面长都 $\ge3$ | 13.1 的 $3f\le2m$ |
| 8 | 边数上界（一般版） | 简单平面图且 $n\ge3$ 时 $m\le3n-6$ | 13.1 的主武器 |
| 9 | 边数上界（无三角版） | 简单平面图、$n\ge3$、无三角形时 $m\le2n-4$ | 13.1 变体里的 $K_{3,3}$ |
| 10 | 握手引理（handshake lemma） | $\sum_v\deg(v)=2m$；$d$-正则时 $m=dn/2$ | 13.2 的 $e=2v$ |
| 11 | $d$-正则图（regular graph） | 每个顶点的度都等于 $d$ | 13.2 的 uniform connectivity |
| 12 | 二分图（bipartite graph） | $V$ 能分成 $X\cup Y$，使每条边都跨两边 | 13.3 的判定对象 |
| 13 | 二着色（2-colouring） | 用两种颜色给顶点染色，相邻顶点不同色 | 二分当且仅当 2-可着色 |
| 14 | 奇环（odd cycle） | 长度为奇数的环 | 13.3 的 $2\to3\to6\to5\to4\to2$ |
| 15 | 色数（chromatic number）$\chi(G)$ | 使相邻顶点不同色所需的最少颜色数 | 13.4 的目标量 |
| 16 | 团数（clique number）$\omega(G)$ | 最大完全子图的顶点数，恒有 $\omega\le\chi$ | 13.4 的对照量 |
| 17 | Mycielski 构造（Mycielski construction） | 原顶点加影子加一个新点，边按三条规则接 | 13.4 的全部内容 |
| 18 | 八面体图（octahedron graph） | 即 $K_{2,2,2}$，6 点 12 边，4-正则，8 个面全是三角形 | 13.2 的唯一实现 |

最容易混的是四件事。

第一件：平面图与平面嵌入。平面性是图的性质，面是画法的产物。同一张 $K_4$，画成三角形加中心点没有交叉，随手画成四边形加对角线就有一条交叉；两者说的是同一张图。凡是题干问 “is not planar”，答的是不存在任何一种无交叉画法，不是“这张画法有交叉”。

第二件：$m\le3n-6$ 是必要条件，不是充要条件。$K_{3,3}$ 有 $n=6$、$m=9$，满足 $9\le3\cdot6-6=12$，照样不平面；要否定它得换无三角版 $m\le2n-4$，$9>8$ 才成立。答题时只能写“违反上界，故不平面”，不能写“满足上界，故平面”。

第三件：面长与“边界上的顶点数”。一个面的面长是围它的边数；面是简单圈时两者相等，面经过割点时边界回路会重复经过同一顶点，边数就大于不同顶点数。13.2 的记号争议全出在这里：官方把外边界长度记作 $x$，随后又说“外边界有 $v-3$ 个顶点、内部有 3 个顶点”，默认了外边界是简单圈。

第四件：$\omega$ 与 $\chi$。$\omega\le\chi$ 只是不等式，方向上不可反。$C_5$ 的 $\omega=2$、$\chi=3$，差 1；Grötzsch 图（Grötzsch graph）11 个顶点、没有三角形，$\chi=4$，差 2。要差得更多，就把 Mycielski 构造反复做下去。

> **本章口诀**：三条恒等式联立，边数上界自然来；奇环一票否决二分，影子顶点每步加一色。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. **数清 $n$ 与 $m$**：完全图用 $m=\binom n2$，正则图用 $m=dn/2$，其余按边表数；这一步错，后面全错。
2. **分路线**：问“是否平面”走 13.1；给度与面的条件求参数走 13.2；问“是否二分”走 13.3；问色数与团数走 13.4。
3. **立方程**：度数和 $2m$、面长和 $2m$、Euler $n-m+f=2$（或 $n-m+f=1+c$）三选二，再补一条面的形状约束。
4. **消元**：把目标量以外的都消掉，得到一条只含 $n,m$ 或只含 $x,v$ 的关系。
5. **用不等式**：所有面三角形就写 $3f\le2m$；无三角形（或二分）就写 $4f\le2m$。
6. **代值下结论**：算出上界与真实边数比较，写成 “violates $m\le3n-6$, hence not planar”。
7. **收口**：需要的结论是“非平面”“唯一可能”“$n=6k$”，都要有一句显式的 “therefore”。
8. **回读前提**：$n\ge3$ 吗？简单图吗？连通吗？外边界是简单圈吗？四个前提缺一个，恒等式就要改写。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| Show that $K_5$ … is not planar | 13.1 | $m=10>3\cdot5-6=9$，违反必要条件 | 题型 13.1 |
| 4-regular + every face triangular + $k$ isomorphic components | 13.2 | $e=2v$ 与 $v-e+g=1$ 两个方程，再夹 $x=3$ | 题型 13.2 |
| Show that the below graph is not bipartite | 13.3 | 找一个奇环，交替染色必冲突 | 题型 13.3 |
| Show that $G_k$ is triangle-free iff $G_{k+1}$ is | 13.4 | 按影子顶点个数分类 | 题型 13.4 |
| Show that $\chi(G_{k+1})=\chi(G_k)+1$ | 13.4 | 上界抄色，下界反证 | 题型 13.4 |
| $\chi(G)-\omega(G)\ge d$ for arbitrary $d$ | 13.4 | 链 $G_k$，取 $k=d+2$ | 题型 13.4 |
| $m\le3n-6$ 与 Euler 的联立 | 13.1、13.2 | 面长和加 Euler，消去 $f$ | 题型 13.1 |

**动笔前先答三问**（三问有一问答不上来，这道题就拿不到过程分）：

| 问题 | 答不上来的后果 | 怎么答 |
|---|---|---|
| 这张图是简单图吗？连通吗？$n\ge3$ 吗？ | 恒等式用错版本，$3n-6$ 直接失效 | 先写出前提，再写公式；$K_5$ 三个全满足 |
| 面长与顶点数是一回事吗？ | 把外边界回路长度当成不同顶点数 | 是简单圈才相等；否则只算边数 |
| 结论是“否定平面性”还是“证明唯一性”？ | 13.1 只需否定，13.2 要夹逼 | 否定用违反上界；唯一性用两边夹 |

**本章图的来源**（三张，全部取自原卷，不另外画）：

| 图 | 出处 | 在本章的作用 |
|---|---|---|
| 6 顶点非二分图 | 2023S Q1 第 2 页 | 13.3 的判定对象，奇环 $2\to3\to6\to5\to4\to2$ 就在图上 |
| 两个内部顶点的区域图 | 2025F Q5 第 5 页 | 13.2 官方答案 $x\le3$ 那一步的插图 |
| 八面体 | 2025F Q5 第 5 页 | 13.2 的“唯一可能”，$v=6$、$e=12$、$g=7$ |

---

## 题型 13.1 K5 非平面

### 识别特征

- 题干只有一句 “Show that $K_5$, the complete graph with 5 vertices, is not planar.”，没有配图，没有附加条件。
- 16 分，是少数“三行英文就能满分”的题：官方答案两句立公式、一句代值。
- 关键词 “complete graph with 5 vertices”：$n=5$ 与 $m=\binom52=10$ 都要自己算出来，题面不给。
- 同一位置若换成 $K_{3,3}$，要走二分图版上界 $m\le2n-4$，见变体。

### 原题

> **来源**：2024F Q2（16 分）· PDF p2

> 2. (16 points) Show that $K_5$, the complete graph with 5 vertices, is not planar.

### 官方答案

> **Solution:** For any planar graph with at least 3 vertices, $m\le3n-6$, where $m$ is the number of edges and $n$ is the number of vertices. Because $K_5$ dictates $m=10$ and $n=5$, it does not satisfy $m\le3n-6$, which means it is not planar.

> **补全**：官方把 $m\le3n-6$ 当已知结论直接引用，省掉了它的来历。16 分只写这三句确实够；但只要题干带 “prove”，或者分数落在推导上，就要补四步：(i) 平面嵌入里每条边被两个面共用，故 $\sum_{\text{面}}\text{面长}=2m$；(ii) 简单图在 $n\ge3$ 时每个面长 $\ge3$，故 $3f\le2m$；(iii) Euler 给 $f=2-n+m$；(iv) 代入得 $3(2-n+m)\le2m$，即 $m\le3n-6$。另外官方写 “at least 3 vertices” 时也默认了简单图：有重边能围出 2 边形、有自环能围出 1 边形，面长下界 3 就不成立。$K_5$ 两条都满足，但答卷上要写出前提。

### 解题步骤

1. **认图**：$K_5$ 是 5 个顶点两两相连，$m=\binom52=10$，$n=5$。
2. **写必要条件**：简单平面图且 $n\ge3$ 时 $m\le3n-6$。
3. **代值**：$3\cdot5-6=9$，而 $m=10>9$，必要条件被违反。
4. **收口**：违反必要条件即不可能平面，故 $K_5$ 非平面。
5. **补上界的来历**（要过程分时按这四步写）：
   - (a) 面长和：每个面围若干条边，每条边两侧各属一个面，故 $\sum_{\text{面}}\text{面长}=2m$；桥两侧是同一个面，照样计两次，等式不受影响。
   - (b) 面长下界：简单图围不出 1 边形与 2 边形，每个面长 $\ge3$，故 $3f\le\sum_{\text{面}}\text{面长}=2m$。
   - (c) Euler：连通时 $n-m+f=2$，即 $f=2-n+m$。
   - (d) 联立：$3(2-n+m)\le2m$，展开得 $6-3n+3m\le2m$，即 $m\le3n-6$。
6. **对照 $K_{3,3}$**：二分图没有奇环，也就没有三角形，每个面长 $\ge4$，于是 $4f\le2m$，联立 Euler 得 $m\le2n-4$；$K_{3,3}$ 的 $m=9>2\cdot6-4=8$，同样一句话否定。
7. **边界检查**：$n<3$ 时上界不成立（$n=2$ 时 $3n-6=0$，但 $K_2$ 有一条边）；断开图的 Euler 要写 $n-m+f=1+c$。

把两条上界并排，三个图的判定一目了然：

| 图 | $n$ | $m$ | 一般上界 $3n-6$ | 无三角上界 $2n-4$ | 判定 |
|---|---|---|---|---|---|
| $K_5$ | 5 | 10 | 9 | 有三角形，不适用 | $10>9$，非平面 |
| $K_{3,3}$ | 6 | 9 | 12（不违反） | 8 | $9>8$，靠无三角版否定 |
| $K_5$ 去一条边 | 5 | 9 | 9（恰好取等） | 有三角形，不适用 | 平面，说明上界是紧的 |

**考场答案骨架（三句英文，可直接照抄官方）**：

1. Any planar graph with $n\ge3$ vertices and $m$ edges satisfies $m\le3n-6$.
2. For $K_5$ we have $m=10$ and $n=5$, while $3n-6=9$.
3. Hence $m>3n-6$, so $K_5$ cannot be planar.

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “For any planar graph with at least 3 vertices, $m\le3n-6$” | 必要条件由面长和与 Euler 联立得到 | 说“画不出来”不算证明：交叉是画法的性质，换个画法可能就没有 |
| “where $m$ is the number of edges and $n$ is the number of vertices” | 先声明记号，避免与题面符号冲突 | 题面没给符号，自己定义最省事，也防阅卷人误读 |
| “$K_5$ dictates $m=10$ and $n=5$” | 完全图 $m=\binom n2$ | 数图容易漏边；$\binom52$ 一步到位 |
| “it does not satisfy $m\le3n-6$” | 必要条件被违反，结论的否定成立 | 只有“违反推非平面”这一路；反向不成立 |
| “which means it is not planar” | 收口句，把数值比较翻译成结论 | 缺这句只是算了个数，不算证明 |

> **验证**：`_final_work/verify/ch13-planar.py` 枚举 $n\le5$ 的全部 $1+2+8+64+1024=1099$ 个简单图，只有 $K_5$ 的 $m=10$ 超过 $3n-6=9$；再给出 $K_5$ 去一条边的显式平面嵌入（6 个三角面，每条边恰属两个面，$5-9+6=2$），并核对 $K_{3,3}$ 满足 $m\le3n-6$、违反 $m\le2n-4$。输出 `[ok] 13.1 enumerate all 1+2+8+64+1024 simple graphs with n<=5: only K5 (n=5,m=10) breaks m<=3n-6`、`[ok] 13.1 K5 minus one edge: 9 edges = 3n-6, explicit embedding with 6 triangle faces, Euler 5-9+6=2`、`[ok] 13.1 K3,3: m=9 satisfies m<=3n-6=12 but breaks m<=2n-4=8; bipartite, so the triangular bound applies`。

### 易错点

1. **把上界当充要条件**。$m\le3n-6$ 只是必要条件：$K_{3,3}$ 满足它（$9\le12$）却不平面。防法：凡用这条不等式，只从“违反”推“非平面”，绝不反推。
2. **漏掉 $n\ge3$ 与简单图**。$n=2$ 时 $3n-6=0$ 却有一条边；带重边的图能围出 2 边形，面长下界失效。$K_5$ 两个前提都满足，但答卷上要写出来。
3. **断开图照抄 $n-m+f=2$**。$c$ 个连通分量时是 $n-m+f=1+c$；先确认连通再代。
4. **把面长按顶点数算**。三角形面的面长是 3 条边；外边界重复经过割点时两者不再相等，本题不涉及，13.2 要小心。
5. **用“画出来有交叉”当理由**。$K_4$ 随手画也有交叉却能画平；交叉是画法的性质，不是图的性质。
6. **$m$ 与 $n$ 代反**。写成 $3m-6$ 或把 $m=5$ 代进去，数值立刻不对；代入前先把 $n$ 与 $m$ 写在纸角。

### 变体

- **$K_{3,3}$ 版**：二分图无奇环，故无三角形，$m\le2n-4$，$9>8$。这是同一台机器的“无三角”档，也是 13.2 里“每个面三角形”这一前提的反面。
- **$K_5$ 去一条边**：$m=9=3n-6$，上界取等，且它确实平面（一个顶点放在三角形外、另一个放在三角形内）。这说明上界是紧的，不能再改进。
- **$K_6$**：$m=15>3\cdot6-6=12$，一般上界直接否定；不必再算无三角版，也不要去数面。
- **加一个孤立点**：$K_5$ 加孤立点得 $n=6$、$m=10\le12$，必要条件不再被违反，但图仍非平面（含 $K_5$ 作子图）。这说明“违反推非平面”不能反推，也说明上界对非连通图更松。
- **同一批恒等式的另一用法**：2025F Q5 用度数和、面长和、Euler 解参数，见题型 13.2。

---

## 题型 13.2 4-正则三角面平面图与 $n=6k$

### 识别特征

- 题面是一段工程包装（multi-core processor、silicon wafer、processing cluster），正文里没有一个“图论关键词”，全靠四行 bullet 把图的语言一一对上。
- 两个设计约束各对应一条方程：“uniform connectivity” = 每个顶点度恰好 4；“triangular shielding” = 每个面（除外面）都恰好由 3 条边围成。
- 图不连通：全图有 $k$ 个互相同构的连通分量；问的 $n$ 是全图顶点数，$v,e,g$ 是**单个分量**的量。
- (a) 12 分只要“两条不平凡且互相独立的方程”，(b) 6 分要用外边界长度 $x$ 两边夹；官方答案在 (b) 中间与末尾各插了一张图。

### 原题

> **来源**：2025F Q5（18 分）· PDF p4–p5

> 5. (18 points) A technology firm is designing a new multi-core processor on a single silicon wafer. The design consists of several identical independent processing clusters that are not connected to each other. The layout of the processor’s clusters can be modeled as a planar graph $G=(V,E)$ with $k$ connected components, where the connected components are isomorphic to each other.
>
> - The set $V$ of vertices represents processing nodes.
> - The set $E$ of edges represents wire connections between processing nodes.
> - The faces, except the outer face, of the planar graph represent the empty regions of silicon between the wires.
> - The number $k$ of connected components represents the number of independent processing clusters on the wafer.
>
> This firm has to work with the following design constraints:
>
> - To ensure balanced load distribution, every processing node must be directly connected to exactly four other nodes via wires. This constraint is known as uniform connectivity.
> - For thermal efficiency and stability, every empty region of silicon must be triangular, meaning it is bordered by exactly three wire connections. This constraint is known as triangular shielding.
> - The entire processor contains a total of $n$ processing nodes.
>
> (a) (12 points) Establish two nontrivial, independent equations that relate the number $v$ of processing nodes, the number $e$ of wire connections, and the number $g$ of empty silicon regions in a single independent processing cluster.
>
> (b) (6 points) Show that $n=6k$.

### 官方答案

> **Solution:**
>
> (a) The uniform connectivity induces $e=2v$, while by the Euler’s theorem we obtain $v-e+g=1$
>
> (b) Let the outer face have $x$ edges. Because each edge contributes 2 to the total face length, $3g+x=2e$, which obtains $x=v-3$, which means the graph has $v-3$ vertices on the outer face boundary and 3 vertices inside. Each boundary vertex connects to 2 neighboring boundary vertices. By uniform connectivity, each boundary vertex is connected to exactly 2 inner vertices. Because there are only 3 inner vertices, to have degree 4, each inner vertex must connect to at least 2 boundary vertices. Therefore $x\ge3$.
>
> We now prove that $x\le3$ by contradiction. If $x\ge4$, then the outer vertices requires at least 8 connections to the inner vertices, which means at least 2 inner vertices will each connect to at least 3 boundary vertices by the pigeonhole principle. Specify the first such inner vertex $v_{i1}$ and it divides the graph plane into 3 regions with the 3 connections $v_{b1},v_{b2},v_{b3}$ clockwise to the boundary. Specify the second such inner vertex $v_{i2}$, which connects with 3 boundary vertices $v_{b4},v_{b5},v_{b6}$ clockwise. Without loss of generality assume $v_{i2}$ is within the region $v_{i1}v_{b1}\cdots v_{b5}\cdots v_{b2}$, where the “$\cdots$” notation denotes a simple path with only outer vertices. It is possible for $v_{b1}$ and $v_{b4}$ to coincide, and for $v_{b6}$ and $v_{b2}$ to coincide.
>
> Below is an illustration of the configuration, where a curved edge denotes a simple path with only outer vertices, and a dashed curved edge denotes a simple path with only outer vertices that is possibly empty.

![2025F Q5 官方答案里的两个内部顶点配置](img/ch13-2025F-q5-b5b6-regions.png)

*图：官方原图，2025F Q5 第 5 页。$v_{i1},v_{i2}$ 是两个各接 3 个边界顶点的内部顶点，$v_{b1},\dots,v_{b6}$ 是边界顶点；实曲线表示只经过边界顶点的简单路径，虚曲线表示可能为空的这种路径。*

> Because $v_{b3}$ is not on the edges $v_{i1}v_{b2}$, $v_{i1}v_{b1}$, it must not connect with any vertex within the region $v_{i1}v_{b1}\cdots v_{b5}\cdots v_{b2}$, except vertices on the edges $v_{i1}v_{b2}$, $v_{i1}v_{b1}$. For $v_{b3}$ to have degree 4, there must be an inner vertex within the the region $v_{i1}v_{b1}\cdots v_{b3}\cdots v_{b2}$. Similarly, for $v_{b5}$ to have degree 4, there must be an inner vertex within the the region $v_{i2}v_{b4}\cdots v_{b5}\cdots v_{b6}$. While there is only one more inner vertex apart from $v_{i1}$ and $v_{i2}$, the two regions that need an inner vertex do not intersect at any inner point, which results in a contradiction.
>
> By $x\ge3$ and $x\le3$, the case $x=3$ is the only possibility. In fact, the planar graph for each processing cluster with $x=3$ can be implemented as below, which is known as the octahedron graph.

![2025F Q5 官方答案末尾的八面体图](img/ch13-2025F-q5-octahedron.png)

*图：官方原图，2025F Q5 第 5 页。即 $K_{2,2,2}$：6 个顶点、12 条边，每个顶点的度都是 4，7 个内部面加 1 个外面共 8 个面，每个面都是三角形。*

> We conclude $n=(x+3)k=6k$.

> **补全**：官方答案有三处要补，另有一处记号要统一、一处前提要说明。
>
> **记号统一**（疑点表第 11 条）。官方在 (b) 里同一段先用 $x$ 表示外边界面的**边数**（“Let the outer face have $x$ edges”），紧接着又说“有 $v-3$ 个顶点在外边界上、3 个顶点在内部”。两句话只有在“外边界是一条简单圈”时才同时成立。本章统一写成：$v,e$ 是单个分量的顶点数与边数，$g$ 是该分量的**内部面数**（外面不计），$x$ 一律指**外边界面长**，即外边界闭回路经过的边数；外边界顶点数另记 $b$，内部顶点数记 $v-b$。于是官方那句应读作 $x=v-3$ 与 $b=x$，两条合起来才有 $v-b=3$。$x=3$ 的唯一性不是由这句话给出的，而是由后文 $x\ge3$ 与 $x\le3$ 两边夹出来的；夹出 $x=3$ 之后才反推出 $b=v-3=3$。
>
> **Euler 的 $+1$**。官方写 “by the Euler’s theorem we obtain $v-e+g=1$”，跳了一步：Euler 的原始形式是 $v-e+f=2$，而这里的 $f$ 要算上外面，即 $f=g+1$。代入才得 $v-e+(g+1)=2$，即 $v-e+g=1$。这一步是 (a) 里第二条方程的全部内容，答卷上要写出来，否则 $v-e+g=1$ 像是凭空给的。
>
> **$x\ge3$ 的两句**。官方说“每个内部顶点必须至少接 2 个边界顶点”，理由没写：3 个内部顶点之间最多 3 条边，所以任一内部顶点最多只有 2 个内部邻居，度 4 的剩下部分只能接边界顶点。于是边界—内部边至少 $3\cdot2=6$ 条；另一方面每个边界顶点恰有 2 条边接内部（度 4 减去两条边界边），故边界—内部边恰有 $2x$ 条，得 $2x\ge6$，即 $x\ge3$。
>
> **$x\le3$ 的鸽巢**。官方说“$x\ge4$ 时至少 2 个内部顶点各接 3 个边界顶点”，$x>4$ 时由 $2x>x+4$ 直接成立（若只有一个内部顶点接 $\ge3$ 个边界点，总数最多 $x+2+2=x+4$，而实际是 $2x$ 条）；$x=4$ 要单独看：此时边界—内部边恰有 $8$ 条，内部 3 个顶点的度数和是 $3\cdot4=12$，故内部—内部边为 $(12-8)/2=2$ 条，内部点的内部度数只能是 $(1,2,1)$；$(0,2,2)$ 型要求某两个内部顶点之间有 2 条边，在简单图里做不到。于是内部度数为 1 的那两个点各接 3 个边界点，同样给出“至少 2 个”，官方的鸽巢结论成立。后面“两块互不相交的区域各需一个内部顶点，但只剩一个内部顶点”是平面分割给出的矛盾，看上面的原图最清楚。
>
> **一句存疑**。官方从头到尾没有证明“外边界闭回路不重复经过某个顶点”。只要外边界重复经过一个顶点，该顶点就是割点，它的 4 条边会被外边界用掉 4 条，一条也不剩给内部，“每个边界顶点恰接 2 个内部顶点”立刻失效。本题的最终结论（$x=3$、每分量是八面体）本身是对的，八面体的外边界确实是三角形；但答卷上若要严格，应先写一句“以下把 $x$ 读作外边界面长；当外边界是简单圈时它也是外边界顶点数”，再把夹逼走完。

### 解题步骤

先把记号钉死，再动方程：

| 记号 | 含义 | 单个分量的取值 |
|---|---|---|
| $v,e$ | 顶点数、边数 | 6、12 |
| $g$ | 内部面数（外面的那个面不计） | 7 |
| $x$ | 外边界面长，即外边界闭回路的边数 | 3 |
| $b$ | 外边界顶点数（外边界为简单圈时 $b=x$） | 3 |
| $v-b$ | 内部顶点数 | 3 |

三处记号要一一对上，这是本章唯一容易读错原文的地方：

| 官方这句 | 严格读法 | 八面体上的值 |
|---|---|---|
| “Let the outer face have $x$ edges” | $x$ 是外边界闭回路的**边数**，与顶点数无必然关系 | $x=3$ |
| “$v-3$ vertices on the outer face boundary” | 只有当外边界回路是简单圈时，$b=x$，才能把 $v-x$ 读成“边界顶点数” | $b=3$ |
| “3 vertices inside” | 内部顶点数是 $v-b$；$v-x=3$ 只是代数恒等式，不直接等于内部点数 | $v-b=3$ |
| “By $x\ge3$ and $x\le3$ … $x=3$ is the only possibility” | 唯一性来自两边夹，夹完才反推 $b=x=v-3$ | $x=3$ 唯一 |

1. **拆分量**：$k$ 个分量互相同构且不连通，先只算一个，最后乘 $k$。Euler 对**一个分量连同它自己的外面**用一次：$v-e+(g+1)=2$，即 $v-e+g=1$。
2. **翻“度 4”**：度数和 $4v=2e$，即 $e=2v$。这是 uniform connectivity 的唯一翻译，也是 (a) 的第一条方程。
3. **翻“面三角形”**：每个内部面 3 条边，外面 $x$ 条边，每条边两侧各属一个面，故 $3g+x=2e$。这是 triangular shielding 的唯一翻译。
4. **消元**：把 $e=2v$ 代入 $v-e+g=1$ 得 $g=v+1$；再代入 $3g+x=2e$ 得 $3(v+1)+x=4v$，即 $x=v-3$。
5. **夹出 $x\ge3$**：外边界每点用 2 条边接相邻边界点，剩 2 条接内部；内部 3 点之间至多 3 条边，故每个内部点至少 2 条边接边界；于是 $2x\ge3\cdot2=6$。
6. **夹出 $x\le3$**：反证 $x\ge4$，鸽巢给出两个内部点各接 3 个边界点，它们把平面切成两块互不相交的区域，各需一个内部点，与“只剩一个内部点”矛盾。
7. **收口**：$x=3$ 唯一，于是 $v=x+3=6$、$e=2v=12$、$g=v+1=7$，实现为八面体图；$k$ 个分量得 $n=kv=6k$。
8. **回读**：$3g+x=3\cdot7+3=24=2\cdot12=2e$，$v-e+g=6-12+7=1$，两式都对上；度数 $6\cdot4=24=2\cdot12$ 也对上。

**(a) 为什么恰好两条方程。** 三个未知量 $v,e,g$，方程少一条就解不出来，多一条就必然线性相关。(a) 给的正是“一条关于度数、一条关于 Euler”的组合：$e=2v$ 只用到度约束，与画法无关；$v-e+g=1$ 只用到 Euler，与度无关。第三条常用的式子是面长和 $3g+x=2e$，它把外边界长度 $x$ 也带了进来，而 (a) 的题面只问 $v,e,g$ 三者的关系，此时 $x$ 还没有定义；硬写这条就等于偷跑 (b) 的记法。所以 (a) 的答案不是随便两条恒等式，而是“度的信息 + 平面的信息”各一条；这也解释了为什么 (b) 一开始要引入 $x$——补上外面那条边的账，方程组才封闭，$v$ 才被卡成 6。

**手算一遍（$k=1$，八面体）**：

| 量 | 值 | 用哪条式子算 |
|---|---|---|
| $v$ | 6 | $x+3$ |
| $e$ | 12 | $2v$ |
| $g$ | 7 | $v+1$ |
| $x$ | 3 | $v-3$ |
| $3g+x$ | 24 | $2e$，面长和 |
| $v-e+g$ | 1 | Euler（含外面） |
| $n$（$k$ 份） | $6k$ | $kv$ |

**考场答案骨架（(a) 两句、(b) 五句，可直接照抄）**：

1. Sum of degrees: $4v=2e$, hence $e=2v$.
2. Euler on one cluster with its outer face: $v-e+(g+1)=2$, hence $v-e+g=1$; the two equations are independent because one is about degrees and the other about the embedding.
3. Each edge contributes 2 to the total face length, so $3g+x=2e$ with $x$ the outer face length; substituting $e=2v$ and $g=v+1$ gives $x=v-3$.
4. Each boundary vertex has exactly 2 inner neighbours; each inner vertex has at most 2 inner neighbours, so at least 2 boundary neighbours; hence $2x\ge6$, i.e. $x\ge3$.
5. If $x\ge4$, two inner vertices each see at least 3 boundary vertices, forcing two disjoint regions to contain an inner vertex while only one inner vertex is left — contradiction, so $x\le3$.
6. Hence $x=3$, so $v=x+3=6$ and one cluster is the octahedron; with $k$ clusters, $n=kv=6k$.

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “The uniform connectivity induces $e=2v$” | 握手引理 $\sum_v\deg(v)=2m$，代入每点度 4 | 逐条数边要枚举具体图，度数和对任何 4-正则图都成立 |
| “by the Euler’s theorem we obtain $v-e+g=1$” | Euler 的 $v-e+f=2$ 里 $f=g+1$ | 直接用 $v-e+f=2$ 会把外面的面漏掉，数出来差 1 |
| “$3g+x=2e$” | 面长和：每条边被两侧的面各计一次 | 只数三角形面得 $3g\le2e$，会把外面的 $x$ 丢掉，得不到等式 |
| “which obtains $x=v-3$” | 把 $g=v+1$ 与 $e=2v$ 代进去 | 停在 $3g+x=2e$ 不消元，$x$ 就悬着，后面夹逼无法开始 |
| “$v-3$ vertices on the outer face boundary and 3 vertices inside” | 默认外边界是简单圈，$b=x$ | 外边界重复经过割点时这句失效，官方未证，属默认前提 |
| “each inner vertex must connect to at least 2 boundary vertices” | 3 个内部点之间至多 3 条边，每点至多 2 个内部邻居 | 少了这句，$2x\ge6$ 只是断言 |
| “pigeonhole principle” | $2x\ge8$ 条边界—内部边摊到 3 个内部点上 | $x=4$ 时要先排除一个内部点接满 4 条边界边的可能 |
| “the two regions ... do not intersect” | 平面被两条三点连线切成不相交的区域 | 不做平面分割的论证，只靠计数是推不出矛盾的 |
| “the case $x=3$ is the only possibility” | $x\ge3$ 与 $x\le3$ 两边夹 | 只证一半（例如只证 $x\ge3$）无法排除 $x=4,5,\dots$ |
| “We conclude $n=(x+3)k=6k$” | 每个分量 $v=x+3$，$k$ 个分量相加 | 写成 $n=kx$ 会漏掉那 3 个内部点 |

> **验证**：`_final_work/verify/ch13-planar.py` 用八面体的显式面表复核 $v=6$、$e=12$、$g=7$、$x=3$、每个顶点度 4、7 个内部三角面加外面三角形、$3g+x=24=2e$、$v-e+g=1$；对 $k=1..5$ 的 $k$ 份不交并核对 $n=6k$、$e=12k$、$g=7k$、$n-m+g=k$（$k$ 个分量的 Euler）；再对 $x=3..20$ 解方程组 $e=2v$、$v-e+g=1$、$3g+x=2e$，确认只有 $x=3$ 同时满足 $x\ge3$ 与 $x\le3$。输出 `[ok] 13.2 octahedron: v=6, e=12, g=7, x=3; 4-regular; 8 faces all triangles; 3g+x=24=2e; v-e+g=1`、`[ok] 13.2 k disjoint octahedra, k=1..5: n=6k, e=12k, g=7k, v-e+g=k, 3g+x=2e, so n=6k`、`[ok] 13.2 solving e=2v, v-e+g=1, 3g+x=2e gives x=v-3 for x=3..20; only x=3 obeys both x>=3 and x<=3`。

### 易错点

1. **把 $f$ 当成内部面数**。Euler 里的 $f$ 含外面，所以 $v-e+f=2$ 化出来是 $v-e+g=1$，不是 $0$。防法：先把外面画上记号，写 $f=g+1$ 再代。
2. **用不等式代替等式**。写 $3g\le2e$ 是把外面那一项丢掉了；本题每个内部面都是三角形、外面有 $x$ 条边，所以是等式 $3g+x=2e$。丢一项就差 $x$，后面算不出 $x=v-3$。
3. **把 $v,e,g$ 当成全图的量**。$k$ 个分量时全图的 $v$ 是 $kv$，边是 $ke$，但 $g$ 是 $kg$；Euler 对每个分量成立，对全图是 $n-m+g_{\text{总}}=k$。用全图的量硬套 $v-e+g=1$ 会差 $k$。
4. **只证 $x\ge3$ 就收口**。$x\ge3$ 只排除 $x=1,2$，$x=4,5,\dots$ 仍开着；必须有 $x\le3$ 的那一半，两边夹才有“唯一”。
5. **把 $x$ 当外边界顶点数**。$x$ 是边数；外边界重复经过割点时边数大于顶点数。13.2 的官方答案在这里默认了简单圈，答卷上跟着默认可以，但自己心里要分清。
6. **忘记乘 $k$**。算出 $v=6$ 就写 $n=6$，漏掉“$k$ 个同构分量”；题干第一句只说分量互不相同，并没有说 $k=1$。

### 变体

- **改度数**：若每点度 3 且每面三角形，则 $e=3v/2$，与 $3g+x=2e$、$v-e+g=1$ 联立得 $g=1+v/2$、$x=\frac32(v-2)$，取 $v=4$ 得 $x=3$，正是四面体。同一台机器换一个 $d$，方程照样列，只是解不同。
- **改面形状**：若每面四边形、每点度 3，则 $e=3v/2$，面长和变成 $4g+x=2e$，联立得 $x=v-4$，取 $v=8$、$x=4$ 就是立方体的平面图。一般地，$d$-正则配 $k$ 边形面时 $x=v\left(d-\frac{k(d-2)}{2}\right)-k$；要让 $x$ 为正必须 $1/d+1/k>1/2$，取等时 $x=-k$，方程直接无解（$d=k=4$ 就是这样）。$x$ 为正只是必要条件，能否真的画出来还得另说：$d=k=3$、$v=6$ 时上式给 $x=6$，6 个顶点全落在外边界上，这样的图是外平面图，而最大外平面图至多 $2n-3=9$ 条边且必有两个 2 度点，与 3-正则矛盾——代数有解，图上无解。
- **不假设同构**：若 $k$ 个分量不同构但都满足两条约束，则每个分量仍是八面体（$v=6$ 唯一），所以同构条件是多余的，$n=6k$ 照样成立。
- **只给面条件不给度条件**：若只知每面三角形、每点度 $\ge3$，则 $3f\le2m$ 与 Euler 只能给 $m\le3n-6$，回到 13.1 的一般上界，$n=6k$ 不再成立。
- **与 13.1 的接口**：把 $4$-正则换成 $5$-正则，$e=5v/2$ 与 $3g+x=2e$ 联立得 $x=v/2-3$，最小正解是 $v=12$、$x=3$，即二十面体，八面体不再是解；这说明“$d=4$ 且面三角形”恰好把 $v$ 卡成 6。

---

## 题型 13.3 二分图与奇环

### 识别特征

- 题干只有一句话加一张 6 个顶点的图：“Show that the below graph is not bipartite.”，没有顶点表、没有边表，读图本身是第一步。
- 判据是一条充要条件：$G$ 是二分图 $\iff$ $G$ 不含奇环。答卷只要指认一个奇环，再引用这条定理的“二分图不含奇环”一半即可结案。
- 同一份卷子的 13.4 用“三角形”推进色数，这里用“奇环”判定二分；两题共用“奇数长度的圈”这件工具，只是长度从 3 放宽到任意奇数。
- 图里没有三角形，所以“含三角形 ⇒ 非二分”这条快捷判断用不上，必须找到长度 5、7 这类奇环。

### 原题

> **来源**：2023S Q1（12 分）· PDF p2

> 1. (12 points) Show that the below graph is not bipartite.

![2023S Q1 的图](img/ch13-2023S-q1-graph.png)

*图：2023S Q1 原卷图（第 2 页）。6 个顶点编号 $1$–$6$；边为 $1$-$4$、$4$-$2$、$2$-$3$、$3$-$6$、$6$-$5$、$5$-$4$，即一个 5 圈 $2$-$3$-$6$-$5$-$4$-$2$ 加一条挂在 $4$ 上的叶子边 $4$-$1$。*

### 官方答案

> **Solution:** Because there is an odd cycle 23654 the graph must not be bipartite.

> **补全**：官方一句话十三个词，把两件事都省了。
>
> **第一，为什么要引用定理。** “有奇环 ⇒ 非二分”是充要条件的一半，官方默认学生知道。证明很短：设 $G$ 是二分图，两部为 $X,Y$，把 $X$ 的点染成 0、$Y$ 的点染成 1，则每条边两端异色；沿一个长度为 $2k+1$ 的圈走一圈要换色 $2k+1$ 次，回到起点时颜色必须与出发时相反，与“同一个点只有一种颜色”矛盾。
>
> **第二，“23654”怎么读。** 这是圈的顶点按顺序列出的写法，闭合边 $4$-$2$ 没有写出来。若把这串当成路径，它只有 $4$ 条边，那“奇环”就无从谈起；必须补上回到 $2$ 的那条边，才是长度 $5$ 的奇环 $2$-$3$-$6$-$5$-$4$-$2$。答卷上写全五条边更稳，写“the odd cycle $2,3,6,5,4$”与官方写法等价。
>
> **另一方向**（本题用不到，但同一节常考）：无奇环 $\Rightarrow$ 二分，用 BFS 染色证。从任一点染 0，已染点的邻点染相反色；若某条边两端被迫同色，沿两条 BFS 树路径回到公共祖先就得到一个奇环，与“无奇环”矛盾；若从不冲突，这份染色本身就是二分的一个划分。

### 解题步骤

先读图：本题 6 个点、6 条边，$4$ 是唯一的 3 度点（挂在 $5$ 圈上的那个点），$1$ 是叶子。

| 顶点 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 度 | 1 | 2 | 2 | 3 | 2 | 2 |
| 邻点 | 4 | 4, 3 | 2, 6 | 1, 2, 5 | 6, 4 | 3, 5 |

1. **数点边**：$|V|=6$，$|E|=6$。边数等于点数说明图里恰好有一个圈（若有 $c$ 个连通块，圈秩是 $|E|-|V|+c=1$），这个圈的长度就是关键。
2. **找三角形**：$1$ 是叶子，只看 $\{2,3,4,5,6\}$ 的邻接关系，$2$-$4$、$3$-$2$、$6$-$3$、$5$-$6$、$4$-$5$ 都没有第三条边补成三角形，故图无三角形。
3. **找奇环**：从 $2$ 出发走 $2\to3\to6\to5\to4\to2$，长度 $5$，是奇环。也可以从 $4$ 数：$4$ 的三条边中两条在同一条 $5$ 圈上，第三条是挂在外面的叶子。
4. **引用定理**：二分图的圈全部为偶长度，与“存在长度 5 的圈”矛盾。
5. **收口**：一句话结论 “Because there is an odd cycle $2,3,6,5,4$, the graph is not bipartite.”，官方答案到此为止，分值 12 分给的就是“找到奇环 + 引用判据”这两步。
6. **若题目反过来问**：要把它变成二分图，删去奇环上任意一条边即可（例如删边 $4$-$5$），剩下的图是一个偶环加一条尾巴，$1$ 条边的修改就是最小值；因为二分图的判定等价于“打掉所有奇环”，这里只有一个奇环。

**考场答案骨架（三句英文，可直接照抄）**：

1. In the graph there is the cycle $2\to3\to6\to5\to4\to2$, which has length $5$ and is therefore odd.
2. A graph is bipartite if and only if it contains no odd cycle.
3. Hence the given graph is not bipartite.

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “there is an odd cycle 23654” | 二分 $\iff$ 无奇环 的充要条件 | 逐点尝试双色染色失败不能算证明，必须指认奇环 |
| “23654”（五个标号） | 圈按顶点顺序书写，闭合边默认省略 | 只写 4 个标号就成了路径，按边数只数到 4 条，判不出奇环 |
| “must not be bipartite” | 判据的逆否形式：有奇环 ⇒ 非二分 | 直接说“染色做不下去”是口头说明，不是定理引用 |
| 没有提三角形 | 本题图无三角形，非二分由长 5 环给出 | 有“无三角形 ⇒ 必二分”这个错觉就会判错 |

> **验证**：`_final_work/verify/ch13-planar.py` 按原卷边表建图，BFS 染色在边 $(5,4)$ 处冲突，回溯出奇环并把环规范化成 $(2,3,6,5,4)$，与官方答案逐一对照；再对 $n\le5$ 的 1095 个简单图、$n=6$ 的全部 32768 个简单图，用“BFS 二分判定”与“穷举双色染色 + 找奇环见证”双向互校，确认二分 $\iff$ 无奇环在任何图上都成立，且找到的奇环长度必为奇数。输出 `[ok] 13.3 2023S Q1: 6 vertices, 6 edges, 2-colouring fails; odd cycle 2-3-6-5-4-2 of length 5`、`[ok] 13.3 all 1095 simple graphs with n<=5: bipartite <=> no odd cycle (BFS vs brute-force 2-colouring)`、`[ok] 13.3 all 32768 simple graphs with n=6: bipartite <=> no odd cycle, odd witness length always odd`。

### 易错点

1. **把 “23654” 当成 4 条边**。少写闭合边 $4$-$2$，长度变成 $4$，就自相矛盾地说“偶环说明非二分”。防法：圈的写法永远按“走一圈回到起点”读。
2. **只写“有一个奇环”不写定理**。判据是“二分 $\iff$ 无奇环”，缺了“二分图不含奇环”这句，中间逻辑就断了。防法：答题固定写两句——找到奇环、引用定理。
3. **把“非二分”等同于“有三角形”**。本题无三角形仍非二分；非二分的唯一原因是存在长度 3、5、7、$\dots$ 的奇环。防法：先查三角形，没有就查 5 环。
4. **用“染色失败”当证明**。手染一遍发现冲突只是发现，不是证明；必须把冲突回溯成具体奇环。
5. **把“无奇环”写成“无环”**。二分图可以有偶环（如 $C_6$、$K_{3,3}$ 的 4 环），只有森林才无环。防法：二分对应的是“无奇环”，不是“无环”。
6. **以为两部分唯一**。不连通时每个连通块的两部可以各自交换，划分不唯一；只有连通二分图的两部在交换意义下唯一。

### 变体

- **反向问法**：给出该图，问“最少删去几条边可使其成为二分图”。答 $1$：删掉奇环上任一条边，剩下的偶环加叶子已经二分。
- **给出二分图问部**：BFS 染色顺带输出两部；$K_{3,3}$ 的部是两侧各 3 点，$\chi=2$，与 13.1 里“二分图满足 $m\le2n-4$”的用途一致。
- **一般命题版**：证明“$G$ 二分 $\iff$ $G$ 无奇环”。充分性用 BFS 染色（见 补全），必要性沿奇环走一圈翻转奇数次。
- **换判据**：问“$\chi(G)\le2$ 是否成立”。二分 $\iff$ $\chi(G)\le2$ 对至少一条边的图成立，而本题 $\chi=3$，色数与奇环是同一件事的两种说法。
- **升级版图**：Petersen 图也无三角形但含 5 环，同样非二分；八面体（13.2）含三角形，更直接非二分。看“无三角形”就以为二分是最常见的误判。

---

## 题型 13.4 Mycielski 构造与色数

### 识别特征

- 题干先给一个**递推构造**：$G_k$ 的每个顶点 $v_i$ 生出一个影子 $u_i$，再加一个枢纽 $w$ 连所有影子；边按“$v_iv_j\in E$ 就补 $v_iu_j$ 与 $v_ju_i$”复制。这不是具体图，是一个算子。
- 三问的顺序固定：先证三角形状被保持（结构），再证色数 $+1$（不变量），最后用链条造出“色数任意大于团数”的图（推论）。
- 关键词组合：“triangle-free”、“chromatic number $\chi$”、“$\omega$ largest complete subgraph”、“$\chi(G)-\omega(G)\ge d$”；只要这几样同框，就是 Mycielski。
- $G_{k+1}$ 有 $2n+1$ 个顶点、$3m+n$ 条边；$G_1=K_1$ 时链条是 $1,3,7,15,31,\dots$ 个顶点。

### 原题

> **来源**：2023S Q7（16 分）· PDF p4

> 7. (16 points) Let $G_1$ be a simple graph with at least one vertex. For $k\in\mathbb{Z}^+$, define the recurrence relationship between $G_{k+1}$ and $G_k$ as below. Denote $G_k$ as $(V=\{v_1,\dots,v_n\},E)$. Then $G_{k+1}=(\{v_1,\dots,v_n,u_1,\dots,u_n,w\},\,E_1\cup E_2)$. Here $E_1$ includes $u_1w,\dots,u_nw$, $E_2$ includes edges $v_iv_j$, $v_iu_j$, $v_ju_i$ if and only if $v_iv_j\in E$ ($\forall v_i,v_j\in V$). Note that edges are undirected.
>
> (a) (6 points) Let $k\in\mathbb{Z}^+$. Show that $G_k$ is triangle-free (i.e., the complete graph $K_3$ of 3 vertices is not a subgraph of $G_k$) if and only if $G_{k+1}$ is triangle-free.
>
> (b) (6 points) Recall that the chromatic number $\chi(G)$ of a graph $G$ denotes the minimum number of colors needed to color $G$. Let $k\in\mathbb{Z}^+$. Show that $\chi(G_{k+1})=\chi(G_k)+1$.
>
> (c) (4 points) Recall that $\omega(G)$ of a graph $G$ denotes the size of the largest complete subgraph of $G$. Show that for an arbitrary $d\in\mathbb{Z}^+$, there is a simple graph $G$ such that $\chi(G)-\omega(G)\ge d$.

### 官方答案

> **Solution:**
>
> **Part (a)** Because $G_k$ is a subgraph of $G_{k+1}$, if $G_{k+1}$ has no triangle, then $G_k$ has no triangle.
>
> Meanwhile, we investigate $G_{k+1}$ when $G_k$ has no triangle. Because there is no edge between $u_i,u_j$, a triangle cannot appear with two or more vertices in $\{u_1,\dots,u_n\}$. As $w$ is only connected to $\{u_1,\dots,u_n\}$, a triangle cannot involve $w$. Then a triangle can only involve $v_i,v_j,u_k$ for distinct $i,j,k$. But this is impossible as it requires the triangle $v_i,v_j,v_k$ in $G_k$.
>
> **Part (b)** Consider a coloring of $G_{k+1}$. If the subset $\{u_1,\dots,u_n\}$ of vertices uses less than $\chi(G_k)$ colors, then one could copy the color of $u_i$ to $v_i$, which obtains a less than $\chi(G_k)$-coloring of $G_k$. Contradiction. Therefore any coloring of $G_{k+1}$ requires at least $\chi(G_k)$ different colors on $\{u_1,\dots,u_n\}$. Because $w$ connects to all of them, $\chi(G_{k+1})\ge\chi(G_k)+1$.
>
> Meanwhile, if we have a $j$-coloring of $G_k$, we may color $G_{k+1}$ by using the same color of $v_i$ and $u_i$, $i=1,\dots,n$, and an additional color for $w$. Therefore $\chi(G_{k+1})\le\chi(G_k)+1$. Hence $\chi(G_{k+1})=\chi(G_k)+1$.
>
> **Part (c)** Let $G_1=(\{v_1\},\varnothing)$. Then by induction $\chi(G_k)=k$ but $\omega(G_k)=2$. It amounts to letting $k=d+2$.
>
> **Remark:** This is known as the Mycielskian graph, which was introduced in the lectures.

> **勘误**：官方 (b) 的下界论证按字面**不成立**。它说“若 $\{u_1,\dots,u_n\}$ 用的颜色少于 $\chi(G_k)$，就把 $u_i$ 的颜色抄给 $v_i$，得到 $G_k$ 的一个更少色的染色”。可是影子之间没有边，$u_i$ 与 $u_j$ 完全可以同色，而 $v_iv_j$ 是 $G_k$ 的边——抄色之后 $v_i,v_j$ 可能同色，得到的根本不是合法染色。
>
> 具体的反例就在本章的例子里：$M(C_5)$（Grötzsch 图）用 4 色染色，取原 5 圈 $v_0..v_4$ 的颜色为 $1,2,1,2,3$，五个影子全部染 4 色中的第 4 色，枢纽 $w$ 染 1 色，逐条边验证全部合法。这个染色里影子只用 **1** 种颜色，远小于 $\chi(C_5)=3$，所以官方那句“任何染色都要在 $\{u_1,\dots,u_n\}$ 上用到至少 $\chi(G_k)$ 种颜色”是错的。结论 $\chi(M(G))=\chi(G)+1$ 本身仍然成立，但要用下面的正确论证。
>
> **补全（正确的下界）**：设 $c$ 是 $G_{k+1}$ 的一个 $t$ 染色，令 $c(w)$ 为枢纽的颜色。因为 $w$ 与所有影子相邻，每个 $u_i$ 都不带颜色 $c(w)$。定义 $G_k$ 的染色 $c'$：若 $c(v_i)\ne c(w)$ 就保留，若 $c(v_i)=c(w)$ 就改抄 $c(u_i)$。逐边检验：
>
> - 两端都没改：$c'(v_i)=c(v_i)\ne c(v_j)=c'(v_j)$，因为 $c$ 合法；
> - 一端改了，比如 $c(v_i)=c(w)$：此时 $c'(v_i)=c(u_i)$，而 $v_ju_i$ 是 $G_{k+1}$ 的边（因 $v_iv_j$ 是 $G_k$ 的边），故 $c(v_j)\ne c(u_i)=c'(v_i)$；
> - 两端都改了：不可能，那意味着 $c(v_i)=c(v_j)=c(w)$，而 $v_iv_j$ 是边，合法染色要求两端异色。
>
> 所以 $c'$ 是 $G_k$ 的合法染色，并且**没有任何点带颜色 $c(w)$**（保留的 $\ne c(w)$，改抄的 $c(u_i)\ne c(w)$ 因为 $u_iw$ 是边），故 $c'$ 至多用 $t-1$ 种颜色，即 $\chi(G_k)\le t-1$。取 $t=\chi(G_{k+1})$ 得 $\chi(G_{k+1})\ge\chi(G_k)+1$。这个方法比官方的“抄色”多一个条件——只改染了 $c(w)$ 的那些顶点——正是这个条件保证了新色不含 $c(w)$。
>
> **补全（构造的规模）**：$|V(G_{k+1})|=2n+1$，由 $n_{k+1}=2n_k+1$、$n_1=1$ 解得 $n_k=2^k-1$；$|E(G_{k+1})|=3m+n$（每条 $v_iv_j$ 生出 $v_iv_j$、$v_iu_j$、$v_ju_i$ 三条，再加 $n$ 条枢纽边）。$G_1=K_1$ 时边数 $0,1,6,25,90$。
>
> **补全（(c) 的链条细节）**：$G_1=(\{v_1\},\varnothing)$ 时 $G_2=M(K_1)=P_3$，$\chi(G_2)=2$、$\omega(G_2)=2$；由 (a) 归纳，$k\ge2$ 时 $G_k$ 无三角形，故 $\omega(G_k)\le2$；又 $G_2=M(K_1)=P_3$ 本身就有一条边，$\omega(G_2)=2$，而 $\omega$ 在取子图时不增，$G_2$ 是后续每个 $G_k$ 的子图，故 $k\ge2$ 时 $\omega(G_k)=2$ 精确。$\chi(G_k)=k$ 由 (b) 归纳。取 $k=d+2$，得 $\chi-\omega=(d+2)-2=d$。注意官方那句 “$\omega(G_k)=2$” 在 $k=1$ 时是错的（$G_1=K_1$，$\omega=1$），但 $k=d+2\ge3$，不影响结论。

### 解题步骤

先画清三层结构，再动证明：

| 层 | 顶点 | 连谁 |
|---|---|---|
| 原层 | $v_1,\dots,v_n$ | 与原图 $G_k$ 完全一样 |
| 影子层 | $u_1,\dots,u_n$ | 影子之间无边；$u_i$ 连 $v_i$ 在原图中的每个邻点，$u_i$ 连 $w$ |
| 枢纽 | $w$ | 只连 $u_1,\dots,u_n$ |

$G_{k+1}$ 的边可以按“每条 $G_k$ 的边 $v_iv_j$ 生成三条 $v_iv_j,v_iu_j,v_ju_i$，再加 $n$ 条 $u_iw$”来数：$m'=3m+n$。

**各层度数**（数边、验算都用得上）：

| 顶点 | 连向谁 | 度数 |
|---|---|---|
| $v_i$ | $G_k$ 中 $v_i$ 的每个邻点 $v_j$，以及这些邻点的影子 $u_j$ | $2\deg_{G_k}(v_i)$ |
| $u_i$ | 枢纽 $w$，以及 $v_i$ 在 $G_k$ 中的每个邻点 $v_j$ | $1+\deg_{G_k}(v_i)$ |
| $w$ | 全部 $n$ 个影子 | $n$ |

度数和的校验：$\sum_i2\deg(v_i)+\sum_i(1+\deg(v_i))+n=4m+(n+2m)+n=6m+2n=2(3m+n)$，与 $m'=3m+n$ 一致。$M(C_5)$ 代入：$5\cdot4+5\cdot3+5=40=2\cdot20$。

1. **写全顶点集**：$V'=\{v_1,\dots,v_n\}\cup\{u_1,\dots,u_n\}\cup\{w\}$，$|V'|=2n+1$。
2. **证 (a) 一半**：$G_k$ 是 $G_{k+1}$ 的子图（只取原层），无三角形的图，其子图必无三角形，所以这一半成立的方向只能是“$G_{k+1}$ 无三角形 $\Rightarrow$ $G_k$ 无三角形”——反方向不成立，母图可能多出子图没有的三角形。
3. **证 (a) 另一半**：设 $G_k$ 无三角形，反设 $G_{k+1}$ 有三角形 $T$。按 $T$ 含影子的个数分三种情形。含两个影子 $u_i,u_j$：影子之间没有边，凑不成三角形。含 $w$：$w$ 的邻点全是影子，$T$ 的另两点都得是影子，又回到上一种。恰含一个影子，写成 $v_i,v_j,u_k$：$u_k$ 同时连 $v_i,v_j$ 意味着 $v_kv_i$、$v_kv_j$ 都是 $G_k$ 的边，加上 $v_iv_j$ 得三角形 $v_iv_jv_k$，与 $G_k$ 无三角形矛盾。
4. **证 (b) 上界**：给 $G_k$ 一个 $\chi(G_k)$ 染色，把 $u_i$ 染成与 $v_i$ 同色，$w$ 用一个新色，逐类边检查合法，得 $\chi(G_{k+1})\le\chi(G_k)+1$。
5. **证 (b) 下界**：用 补全 里的改色论证，把 $G_{k+1}$ 的 $t$ 染色压成 $G_k$ 的 $t-1$ 染色，得 $\chi(G_{k+1})\ge\chi(G_k)+1$。
6. **证 (c)**：链条 $G_1=K_1$，$n_k=2^k-1$，$\chi(G_k)=k$，$k\ge2$ 时 $\omega(G_k)=2$；取 $k=d+2$ 即 $\chi-\omega=d$，$d$ 任意。
7. **收口**：两边夹得等式；结论说明色数可以任意超过团数，所以“$\chi(G)$ 等于最大团”这个常见直觉一般不对。

**链条核算（$G_1=K_1$）**：

| $k$ | 图 | 顶点数 $2^k-1$ | 边数 | $\chi$ | $\omega$ | $\chi-\omega$ |
|---|---|---|---|---|---|---|
| 1 | $K_1$ | 1 | 0 | 1 | 1 | 0 |
| 2 | $P_3$ | 3 | 1 | 2 | 2 | 0 |
| 3 | $M(P_3)$ | 7 | 6 | 3 | 2 | 1 |
| 4 | $M^2(P_3)$ | 15 | 25 | 4 | 2 | 2 |
| 5 | $M^3(P_3)$ | 31 | 90 | 5 | 2 | 3 |

表中 $k\ge3$ 的 $\chi-\omega=k-2$，取 $k=d+2$ 就得 $d$；$k=1,2$ 的差是 0，正是官方那句 “$\omega(G_k)=2$” 在 $k=1$ 失效的痕迹。

**例：$G_1=C_5$ 时 $G_2=$ Grötzsch 图（$M(C_5)$）**：

| 量 | 值 | 出处 |
|---|---|---|
| 顶点 | $v_0..v_4$、$u_0..u_4$、$w$，共 11 | $2\cdot5+1$ |
| 边 | 圈 $v_0..v_4$ 的 5 条 + $v_iu_j$ 共 10 条 + $u_iw$ 5 条，共 20 | $3\cdot5+5$ |
| 各点度 | $v_i$ 度 4，$u_i$ 度 3，$w$ 度 5 | 度数和 $40=2\cdot20$ |
| 三角形 | 无 | (a) 保证 |
| 色数 | 4 | (b) 保证 $3+1$ |
| 团数 | 2 | 无三角形但有边 |

影子层的 10 条边可以直接照构造写：$u_0$ 连 $v_1,v_4$；$u_1$ 连 $v_0,v_2$；$u_2$ 连 $v_1,v_3$；$u_3$ 连 $v_2,v_4$；$u_4$ 连 $v_3,v_0$。验一下 $u_0$ 的度：$v_1,v_4,w$ 三点，恰为 3。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| “$G_k$ is a subgraph of $G_{k+1}$” | 原层原封不动地保留 | 不点明包含关系，“无三角形”就传不回去 |
| “no edge between $u_i,u_j$” | 构造里影子之间不连边 | 少了这句，一个两影子的三角形就漏掉了 |
| “$w$ is only connected to $\{u_1,\dots,u_n\}$” | 枢纽只连影子 | 少了这句，三角形 $w,u_i,u_j$ 排不掉 |
| “it requires the triangle $v_i,v_j,v_k$ in $G_k$” | $u_k$ 连 $v_i,v_j$ $\iff$ $v_k$ 连 $v_i,v_j$ | 直接看 $G_{k+1}$ 的边表容易漏掉这条双射 |
| “copy the color of $u_i$ to $v_i$” | 想用“影子用的色数 $\ge\chi(G_k)$” | 抄色会把 $v_iv_j$ 染成同色，必须只改染 $c(w)$ 色的点 |
| “using the same color of $v_i$ and $u_i$” | 上界构造：影子抄原色，$w$ 用新色 | 上界这半边完全正确，与下界的方法要分开记 |
| “$\chi(G_k)=k$ but $\omega(G_k)=2$” | (b) 归纳 + (a) 无三角形 | $k=1$ 时 $\omega=1$，取 $k=d+2$ 前要说明 $k\ge2$ |
| “letting $k=d+2$” | $\chi-\omega=k-2$，令其等于 $d$ | 取 $k=d$ 只能得到 $d-2$，差在常数 2 上 |

> **验证**：`_final_work/verify/ch13-planar.py` 实现构造 $M(G)$，核对 $|V|=2n+1$、$|E|=3m+n$ 与度数和；用 DSATUR 精确求色数，验证 $\chi(M(G))=\chi(G)+1$ 对 $G=K_2,P_3,C_4,C_5,K_3$ 成立；验证 $M(K_2)=C_5$（5 点 5 边、2-正则、无三角形、$\chi=3$）与 $M(C_5)$（Grötzsch 图，11 点 20 边、三角形状、$\chi=4$、$\omega=2$）；验证官方 (b) 下界那句的反例（$M(C_5)$ 存在一个影子全用同一色的 4 染色）与改色论证的结论；验证链条 $G_1=K_1$ 的 $|V|=1,3,7,15$、$\chi=k$、$\omega=1,2,2,2$。输出 `[ok] 13.4 M(K2) = C5: 5 vertices, 5 edges, 2-regular, triangle-free, chi=3`、`[ok] 13.4 M(C5) = Groetzsch graph: 11 vertices, 20 edges, triangle-free, chi=4, omega=2`、`[ok] 13.4 official lower-bound step is false: M(C5) has a proper 4-colouring whose five shadows share one colour; recolouring only the apex-coloured vertices still yields a proper 3-colouring, which is the correct argument`、`[ok] 13.4 chi(M(G)) = chi(G)+1 verified for G = K2, P3, C4, C5, K3 (K3 gives 7 vertices, 12 edges, chi=4)`、`[ok] 13.4 G_k chain k=1..4: |V|=1,3,7,15, chi=k, omega=1 then 2, so chi-omega=k-2 (take k=d+2)`、`[ok] 13.4 k=1 is the only exception: chi(G_1)=omega(G_1)=1, official 'omega=2' holds from k=2 on`。

### 易错点

1. **把 $G_k$ 是子图的方向写反**。子图无三角形不能推出母图无三角形，必须从“$G_{k+1}$ 无三角形 ⇒ $G_k$ 无三角形”这一半先立，再用归纳。
2. **忘了“影子之间不连边”**。这是排除“两影子三角形”的唯一理由，不写就漏情形。
3. **三角形情形漏掉 $v_iv_j,u_k$**。这是唯一能成的形状，能不能否决全靠“$v_iv_jv_k$ 在 $G_k$ 里”。
4. **下界照抄“copy the color of $u_i$”**。抄色不合法（见 勘误），考场上写这句会被扣逻辑分；正确写法是“只把与 $w$ 同色的 $v_i$ 改抄 $u_i$ 的颜色”。
5. **上界与下界混着写**。上界是“影子抄原色 + 新色给 $w$”，下界是“$t$ 染色压成 $t-1$ 染色”，两条方向相反，序号要分开。
6. **$\omega(G_k)=2$ 在 $k=1$ 时直接引用**。$G_1=K_1$ 的团数是 1；取 $k=d+2\ge3$ 就绕开了，但要说明为什么可以取这么大。
7. **数边公式写错**。$m'=3m+n$ 里 $n$ 是枢纽边数，$3m$ 是每条原边生的三条；写成 $3m+2n$ 或 $3n+m$ 都对不上 $M(C_5)$ 的 20 条边。

### 变体

- **只问 (a)**：证明 $M(G)$ 保持无三角形。这是“无三角形图族封闭性”的标准例子：从无三角形图出发，造出来的新图仍无三角形。
- **只问 (b) 的下界**：设 $G$ 为 $C_5$，直接证明 $M(G)$ 不能 3 染色——等价于证明 Grötzsch 图的色数是 4。
- **从 $K_1$ 起步还是从 $K_2$ 起步**：官方从 $K_1$ 起步得到 $1,3,7,15,31$ 个顶点；若从 $C_5$ 起步，$M(C_5)$ 是 11 点 4 色，$M^2(C_5)$ 是 23 点 5 色，都是 4 色/$5$ 色图的经典小例子。
- **$\chi-\omega$ 的比值版**：本题证差可以任意大；更强的是 $\chi(H)\ge k$ 而 $\omega(H)=2$（无三角形任意高色数），由同一构造迭代得到，Mycielski 的原始定理就是这一条。
- **与 13.2 的接口**：把“三角形”换成“4-正则三角面”，同一套“构造 + 计数 + 夹逼”的技术在 13.2 里算 $n=6k$；两题都考“用度数/面数把不变量压出来”。
- **与 13.3 的接口**：$M(G)$ 恒含 5 环（$G$ 有边时），故 $M(G)$ 恒非二分；13.3 的“有奇环即非二分”可以直接套在 $M(G)$ 上，作为二分判定那一节的现成例子。
