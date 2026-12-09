---
title: 11 图的基本概念与度序列（Graph Basics and Degree Sequences）
---

# 11 图的基本概念与度序列

> **真题分布**：2022F Q1(20 分，p2)、2021F Q5(a)(b)(12 分，p4)、2023F Q2(16 分，p2)、2023S Q3(16 分，p2) —— 共 4 题 64 分
> **考频**：★★★★★（7 套 Final 出了 4 次；图论的第一块砖，2021–2023 连续三年出现，且都排在前 5 题）

> **一句话**：卷面只考四件事——把度加一遍、判一串整数能否实现、数 4 个顶点的图、用边数逼出环。

## 这个课题在考什么

图论的第一章不考算法，只考三个定义（度、正则、同构）加一个引理（握手）。四道真题正好把这四个动作各考一遍，彼此不重叠：一道纯代数、一道具体构造、一道计数、一道反证。

2022F Q1 是纯代数题。给 $k$-正则图，先证度数和为 $kn$，再证 $k,n$ 至少一个为偶。两问各 10 分，写法都只有三五行，但每一步都要点名依据：第一问用正则定义，第二问用握手引理。官方答案把两问压成两句话，恰恰说明这题考的是“说不说得清”，不是“算不算得出”。

2021F Q5(a)(b) 给两串具体整数，问能否作为无环多重图的度序列。否定只需一条：度和为奇就不可能；要判“可以”还得让序列通过构造或判据。真正的陷阱在题干的第一个词 multigraph：$(3,2,1)$ 在简单图里不可能（3 个顶点最大度只能是 2），在多重图里两条平行边就够；$(3,3,2,1)$ 度和为 9，任何图都不可能。一个小问考构造，一个小问考否定，方向相反。

2023F Q2 数 4 个顶点上的简单图。题首一句 “if two graphs are isomorphic, they are considered as the same graph” 把答案从 $2^6=64$ 压到 11。官方按边数分类，给出 $1,1,2,3,2,1,1$ 的分布；这串数还可以用补图对称性核对，用度序列复核。

2023S Q3 把“边多”与“有环”挂钩。连通图若无环则是树，树只有 $|V|-1$ 条边，与 $|E|\ge|V|$ 矛盾；第二问删去环上一条边，图仍连通，再套第一问。两问共用同一个定量事实——树的边数公式。

从分值看，四题都按中档题定价：20 分拆成 10+10，12 分拆成 6+6，16 分要么两问各 8，要么一问到底。拆法透露评分点。11.1 的两个 10 分分别对应“求和”与“奇偶”；11.4 的两个 8 分分别对应“一个环”与“两个环”，中间“删边仍连通”单独算分；11.2 的两个 6 分一问构造一问否定；11.3 的 16 分按分类表的完整性给。答题时按小问分段，每段先写结论句，再写依据，最后写“故……”。

三年的命题惯性也值得注意。2021F 与 2022F 都把图论排在第 5 题之前，2023F 与 2023S 放在第 2、3 题，位置稳定在“送分但必须写清楚”的区间：会的人十五分钟拿满，不会的人连定义分都拿不到。四题没有一道需要画复杂图，11.2 的图只有三个顶点，11.3 的图可以完全不画（用分类表代替），11.4 是纯文字证明。复习时不必练大图，练的是“把一句话的依据说全”。

四题的先后关系：11.1 立公式（度和 $=2\lvert E\rvert$），11.2 用它判存在，11.3 用它算边数上界（4 个顶点最多 6 条边），11.4 用它配合树的公式推环。一条握手引理串起四题，复习时按这个顺序做，不必按年份。

在知识体系里的位置：本章向前接第 04 章的反证与第 02 章的计数，向后给第 12 章《树与连通性》提供“连通 + 无环 = 树”的入口，给第 13 章平面图的边数上界提供同型论证，给第 14 章匹配的 Hall 定理提供二部图语言。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Show that the sum of degrees is $kn$; at least one of $k,n$ is even | 正则定义求和 + 握手引理定奇偶 | 20 |
| Does there exist a multigraph … degree sequence …? Draw … | 度和判偶；能实现就画图并标度 | 6+6 |
| How many different simple graphs with exactly 4 vertices? | 按边数或度序列分类，商掉同构 | 16 |
| $\lvert E\rvert\ge\lvert V\rvert\Rightarrow$ cycle；$\lvert E\rvert\ge\lvert V\rvert+1\Rightarrow$ two cycles | 反证 + 树边数 + 删环边 | 8+8 |

**与其它章节的接口**：第 04 章题型 04.6 用“度和为偶 + 最大度不超过其余和”对度和归纳，本章 11.2 只做具体序列；第 12 章把“树有 $\lvert V\rvert-1$ 条边”展开成证明；第 13 章题型 13.1 的 $\lvert E\rvert\le3\lvert V\rvert-6$ 与 11.4 是同一套边数估计的两个方向；第 14 章的二部图以本章的度为语言。本章不依赖任何后续章节。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 图（graph） | $G=(V,E)$：$V$ 是顶点集，$E$ 是边集，边是无序对 $\{u,v\}$ | 题干第一句的记号 |
| 2 | 简单图（simple graph） | 无环、无平行边；任两点之间至多一条边 | 2023F Q2、2023S Q3 默认 |
| 3 | 多重图（multigraph） | 允许平行边（同一对端点之间多条边）；可再要求无环 | 2021F Q5 的题设 |
| 4 | 环（loop） | 两端点相同的边；给该顶点贡献 **2** 度 | 题干写 “without loops” 时要排除 |
| 5 | 度（degree） | $\deg(v)$：与 $v$ 关联的边数，环算 2 度 | 求度数和、判正则 |
| 6 | 度序列（degree sequence） | 各顶点度排成的序列，顺序无关，常按降序写 | 2021F Q5 的 $(3,2,1)$ |
| 7 | 握手引理（handshaking lemma） | $\sum_{v\in V}\deg(v)=2\lvert E\rvert$，必为偶数 | 一切奇偶论证的依据 |
| 8 | $k$-正则图（$k$-regular graph） | 每个顶点的度都等于 $k$ | 2022F Q1 的定义 |
| 9 | 完全图（complete graph） | $K_n$：任两点相邻，$\lvert E\rvert=\binom n2$ | 4 顶点最多 6 条边 |
| 10 | 同构（isomorphic） | 存在双射 $\varphi:V_1\to V_2$，使 $uv\in E_1\iff\varphi(u)\varphi(v)\in E_2$ | “considered as the same graph” |
| 11 | 补图（complement） | $\overline G$：同顶点集，$uv\in E(\overline G)\iff uv\notin E(G)$ | 把 $m$ 条边映成 $\binom n2-m$ 条边 |
| 12 | 树（tree） | 连通且无环的图；$\lvert E\rvert=\lvert V\rvert-1$ | 2023S Q3 反证的落点 |
| 13 | 生成树（spanning tree） | 含全部顶点的树子图；连通图必有 | 数“余边”的参照物 |
| 14 | 圈秩（cyclomatic number） | $\lvert E\rvert-\lvert V\rvert+1$：连通图独立环的个数 | 11.4 路线 B |
| 15 | 桥（bridge） | 删去后图不再连通的边 | 环上的边一定不是桥 |
| 16 | 森林（forest） | 无环图；$c$ 个分支时 $\lvert E\rvert=\lvert V\rvert-c$ | 无环但不必连通 |
| 17 | 轨道（orbit） | 群作用下能互相到达的元素组成的集合 | 64 个有标号图在 $S_4$ 下分成 11 个轨道 |

记号约定，全章统一：

- $n=\lvert V\rvert$，$m=\lvert E\rvert$。卷面用 $\lvert V\rvert,\lvert E\rvert$ 时不必换记号，但同一段里只用一套。
- 度序列按降序写，$(3,2,1)$ 与 $(1,2,3)$ 是同一个序列。
- $K_n$ 是完全图，$P_k$ 是 $k$ 个顶点的路径，$C_k$ 是 $k$ 个顶点的环，$K_{1,3}$ 是 4 个顶点的星。
- $G-e$ 表示从 $G$ 删去边 $e$，顶点集不变；$G-v$ 表示删去顶点 $v$ 及与它关联的所有边。
- $\overline{G}$ 是补图，$G\cup H$ 是不相交并。

最容易混的是四件事。

第一件：度和为偶只是**必要**条件，不是充分条件。$(3,3,2,1)$ 度和 9，直接否定；$(3,2,1)$ 度和 6，可实现，但只在多重图里可实现。同样是偶数和，简单图未必行。

第二件：有标号与无标号。4 个顶点、顶点带编号时，6 个位置各连或不连，共 $2^6=64$ 个图；把同构的图视为同一个，只剩 11 类。题首那句同构声明就是切换开关，读漏它必答 64。

第三件：“有一个环”与“有两个环”。$K_4$ 有 4 个三角形，两两共边；定理说的是两个**不同**的环，不要求边不相交。反过来，两个环共边也不影响计数。

第四件：握手引理里环算 2 度。若把环算 1 度，$\sum\deg=2\lvert E\rvert$ 不成立，奇偶结论全崩。本章题目都是简单图或无环多重图，暂时不碰环，但概念题会单独问。

> **本章口诀**：度数和必偶，正则看 $kn$；四顶点十一类，边多必有环。

**五个必背公式**：

1. 握手引理：$\sum_{v\in V}\deg(v)=2\lvert E\rvert$。
2. 正则图边数：$k$-正则 $\Rightarrow\lvert E\rvert=kn/2$，且 $kn$ 为偶。
3. 完全图边数：$\lvert E(K_n)\rvert=\binom n2$，$n=4$ 时为 6。
4. 树边数：连通且无环 $\Rightarrow\lvert E\rvert=\lvert V\rvert-1$。
5. 圈秩：连通图的独立环数 $=\lvert E\rvert-\lvert V\rvert+1$。

五条覆盖本章 64 分的全部计算。考场先默写这五条，再逐题套；写不出第 2 条，(b) 问就只剩半句；写不出第 4 条，11.4 全崩。

图有三种读法，四题各用其一：画图适合 11.2 的构造，边集适合 11.3 的枚举，邻接矩阵适合 11.4 的证明（$K_4$ 的矩阵有 6 个 1）。考试只要求前两种能写清楚，邻接矩阵了解即可，第 13 章讲平面图时会再用一次。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. **圈出定义词**：simple / multigraph / without loops / isomorphic considered the same。这四个词决定答案的落点，先圈再动笔。
2. **把度加起来**：和为奇，存在性问题直接答 No；和为偶，才进入构造或计数。
3. **看问法定路线**：问“是否存在”就构造或找矛盾；问“有多少个”就分类；问“证明”就反证或找定量事实。
4. **计数题先定视角**：有标号用 $2^{\binom n2}$，无标号按边数或度序列分类，两类不能混用。
5. **证明题找定量事实**：握手引理给偶性，树的边数公式给 $\lvert V\rvert-1$，生成树给余边数 $\lvert E\rvert-\lvert V\rvert+1$。
6. **写结论句**：存在给图和度数表；不存在给矛盾；计数给总和并说明分类互斥且穷尽。
7. **回读题干**：答案是否落在要求的对象上——简单图还是多重图，有标号还是无标号。

三次判断都在读题阶段完成，动笔后只做计算，不再回头换路线。顺序不能倒：先定对象，再定问法，最后看数字。若中途发现对象读错（把 multigraph 读成 simple graph），整段作废重写比修补快，因为结论方向已经反了。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| $k$-regular … sum of degrees … at least one of $k,n$ even | 11.1 | 度和 $=kn=2\lvert E\rvert$，故 $kn$ 偶 | 题型 11.1 |
| Does there exist a multigraph … degree sequence …? | 11.2 | 度和为奇即否定；为偶就画平行边 | 题型 11.2 |
| How many simple graphs with exactly 4 vertices? | 11.3 | 按边数分类，$1,1,2,3,2,1,1$，合计 11 | 题型 11.3 |
| $\lvert E\rvert\ge\lvert V\rvert$ implies a cycle | 11.4 | 无环 ⇒ 树 ⇒ $\lvert E\rvert=\lvert V\rvert-1$，矛盾 | 题型 11.4 |
| $\lvert E\rvert\ge\lvert V\rvert+1$ implies two cycles | 11.4 | 删环上一边仍连通，再用一次 (a) | 题型 11.4 |

---

## 题型 11.1 握手引理与 k-正则图

### 识别特征

- 题干出现 “$k$-regular”“sum of degrees”“handshaking lemma” 三个词中的至少两个。
- 只有字母 $k,n$，没有具体图形；两问各 10 分，第二问依赖第一问。
- 结论是 “at least one of $k$ and $n$ is even” 这类奇偶断言，不是具体数值。
- 两问的难度不对称：第一问是定义题，第二问才是引理题；第一问写错，第二问跟着丢分。

### 原题

> **来源**：2022F Q1（20 分）· PDF p2

> 1. (20 points) A graph is $k$-regular if and only if all of its vertices are of degree $k$. Let $k,n\in\mathbb{Z}^+$, $k\ge1$, $n\ge2$. Let $G$ be a $k$-regular graph with $n$ vertices.
>
> (a) (10 points) Show that the sum of degrees of all vertices in $G$ is $kn$.
>
> (b) (10 points) Show that at least one of $k$ and $n$ is even.

### 官方答案

Part (a) Because all vertices are of the same degree, the sum of degrees is the product of the number of vertices and the degree of each vertex, which is $kn$.

Part (b) By the handshaking lemma the sum of degrees must be even. Therefore $kn$ must be even and subsequently at least one of $k$, $n$ must be even.

> **补全**：官方把握手引理当已知结论直接引用，没有写它的证明。补一行：每条边有两个端点，把各顶点的度相加时每条边恰好被计两次，故 $\sum_{v\in V}\deg(v)=2\lvert E\rvert$，右边是偶数。这一行是 (b) 的全部依据；考场上写出来不占时间，还能防止“度和为什么必须偶”被扣过程分。

**为什么 (a) 只能这么写**：(a) 的本质是“同一个数加 $n$ 次等于乘 $n$”。若不用乘法，就得写成 $\deg(v_1)+\deg(v_2)+\cdots+\deg(v_n)=k+k+\cdots+k=kn$，多花两行，结果一样。两种写法都给分，乘法省时间。

**为什么 (b) 不是“偶数乘任何数都是偶数”**：题目的已知量是 $kn$ 等于一个偶数，要反过来拆因子。正确说法是 “$2\mid kn$ and 2 is prime, hence $2\mid k$ or $2\mid n$”。用素数性质比用“偶数的倍数”直觉更稳，因为 $kn$ 是乘积，不是单一整数的倍数关系。若只写“$kn$ 是偶数所以 $k$ 或 $n$ 是偶数”，逻辑上跳过了“2 是素数”这一步，严苛的阅卷会扣一分。

### 解题步骤

1. **设记号**：$V=\{v_1,v_2,\dots,v_n\}$，$\lvert V\rvert=n$，边数为 $\lvert E\rvert$。题干已给 $n\ge2$、$k\ge1$。
2. **用正则性展开 (a)**：$k$-正则意味着对每个 $i$ 都有 $\deg(v_i)=k$，于是

$$\sum_{i=1}^{n}\deg(v_i)=\sum_{i=1}^{n}k=kn.$$

这一步只用了“每个度都相同”与“共有 $n$ 个顶点”，与边数无关。
3. **接上握手引理**：同一条边在 $\sum_v\deg(v)$ 中被数两次（两个端点各一次），所以

$$\sum_{i=1}^{n}\deg(v_i)=2\lvert E\rvert.$$

4. **合并两式**：由第 2、3 步得 $kn=2\lvert E\rvert$，右边含因子 2，故 $kn$ 为偶数。
5. **拆奇偶**：若 $k,n$ 都是奇数，则 $kn$ 为奇数，与第 4 步矛盾；所以 $k,n$ 不能同时为奇，即至少一个为偶。
6. **写结论句**：$kn$ even implies $2\mid k$ or $2\mid n$; hence at least one of $k$ and $n$ is even. 结论必须显式回到题干的两个字母。

(b) 也可以整段写成逆否：设 $k,n$ 都奇，则 $kn$ 奇，故度和奇，与握手引理矛盾。逆否写法更短，但“度和必偶”这句话仍要写出来，否则读者不知道矛盾从哪来。

**英文答题模板（照这个句式写，不会丢过程分）**：

1. Let $V=\{v_1,\dots,v_n\}$, so that $\lvert V\rvert=n$.
2. Since $G$ is $k$-regular, $\deg(v_i)=k$ for every $i=1,\dots,n$.
3. Hence $\sum_{i=1}^{n}\deg(v_i)=nk$.
4. By the handshaking lemma, $\sum_{i=1}^{n}\deg(v_i)=2\lvert E\rvert$, which is even.
5. Therefore $nk$ is even; if both $n$ and $k$ were odd, $nk$ would be odd, a contradiction.
6. Thus at least one of $k$ and $n$ is even.

六句对应六个给分点，句子之间不需要过渡词，用 Hence / Therefore / Thus 标出推理方向即可。第 4 句的 “which is even” 是整段的关键，缺了它，第 5 句的 “Therefore” 就悬空。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| Because all vertices are of the same degree | $k$-正则的定义 | 一般图不能把 $n$ 与一个公共度相乘 |
| the product of the number of vertices and the degree of each vertex | 有限和 $\sum_{i=1}^{n}k=kn$ | 逐点相加结果相同，乘积一句到位 |
| By the handshaking lemma the sum of degrees must be even | $\sum\deg=2\lvert E\rvert$ | 这是把“度”与“偶”连起来的唯一桥梁 |
| $kn$ must be even | 把 (a) 的等式代入 | 不用 (a) 就没有 $kn$ 这个量 |
| at least one of $k$, $n$ must be even | 奇 $\times$ 奇 $=$ 奇 的逆否 | “至少一个”不等于“两个都是” |

这张表只有五行，却覆盖了 20 分的全部给分点：定义一句、求和一句、引理一句、代换一句、结论一句。官方答案能压到两句话，是因为每一步都用了“命名结论”（$k$-正则、握手引理、奇偶），而不是重新推导。考场上若时间紧，可以只写这五行；若要满分，在第 2 步与第 5 步之间补一句显式等式 $kn=2\lvert E\rvert$，让代换看得见。

另一个常被忽略的细节：官方答案的 (a) 没有出现 $\lvert E\rvert$，(b) 也没有再算 $\lvert E\rvert$。说明本题刻意只考“度和”，不考“边数”。考生若画蛇添足去求 $\lvert E\rvert=kn/2$，反而要多解释一步整除，增加出错面。只有当题目问“$G$ 有几条边”时，才需要写 $\lvert E\rvert=kn/2$，并且此时必须先用一次 (b) 保证 $kn$ 为偶。

> **验证**：`_final_work/verify/ch11-graphs.py` 穷举 $n\le5$ 的全部 1099 个简单图，逐一核对 $\sum\deg=2\lvert E\rvert$ 且为偶数；再穷举 $n\le6$ 的全部图，取出 198 个正则图，核对 $kn$ 恒为偶；并用圆周构造验证“$kn$ 偶且 $k\le n-1$ ⇒ 存在 $k$-正则图”，$n=2..7$ 全部通过。输出 `[ok] handshaking: sum(deg)=2|E| even on all 1099 graphs with n<=5`、`[ok] k-regular: n<=6 exhaustive 198 regular graphs, always kn even; exists iff kn even, checked n=2..7`、`[ok] k-regular: (n,k)=(4,3) exists (K4), (5,3) impossible since kn=15 odd`。

### 易错点

1. **把“至少一个为偶”写成“两个都为偶”**。$k=2,n=3$ 时 $kn=6$ 为偶，但 $n$ 是奇数。防法：结论句照抄题干的 “at least one”。
2. **用 (a) 直接说 $kn$ 是偶数**。(a) 只给出“度和等于 $kn$”，偶数性来自握手引理，两句缺一不可。
3. **把度数和当成边数**。$\sum\deg=2\lvert E\rvert$，差一个因子 2；$k$-正则图有 $\lvert E\rvert=kn/2$ 条边，这是本题的副产品。
4. **用具体图代替一般证明**。只验 $K_4$（$k=3,n=4$）不能证明所有 $k,n$，最多当例子。
5. **忘记 $n\ge2$ 与 $k\ge1$**。$k=0$ 时 $kn=0$ 为偶，结论仍成立，但题干已排除；引用假设时要与前文一致。
6. **把环算 1 度**。环给顶点 2 度，握手引理才成立；本题是简单图，不涉及环，但概念题会单独问。

### 变体

- **改问“$n$ 为奇数时 $k$ 必为偶”**：这是本题的直接推论。$kn$ 偶而 $n$ 奇，若 $k$ 也奇则乘积奇，矛盾，故 $2\mid k$。答题三行：度和 $=kn$ 偶、$n$ 奇、故 $k$ 偶。
- **改问“$k$ 为奇数时 $n$ 必为偶”**：同一推理交换角色。两句话合起来就是原题的“至少一个为偶”。
- **存在性版本**：“For which $n,k$ does a simple $k$-regular graph exist?” 答案：$0\le k\le n-1$ 且 $kn$ 为偶。构造用圆周法：偶数 $k$ 时每个顶点向左右各连 $k/2$ 个邻居；奇数 $k$（此时 $n$ 必偶）先连对径点，再连 $(k-1)/2$ 层。
- **补图版本**：$G$ 是 $k$-正则，则 $\overline{G}$ 是 $(n-1-k)$-正则，两者边数和为 $\binom n2$，度数和为 $n(n-1)$。
- **多重图与自环**（超出考纲）：握手引理对多重图仍成立，前提是环按 2 度计；一条环给一个顶点增加 2 度，仍是偶数贡献。变的是 $k$ 的上界：有平行边时 $k$ 可以超过 $n-1$，所以“$k\le n-1$”只对简单图成立。
- **只给度数和为偶**：不能反推 $k$-正则。$(2,2,2,0)$ 度和 6 为偶，三个顶点度 2、一个度 0，不是正则图。
- **$k=n-1$ 的特殊情形**：完全图 $K_n$ 是 $(n-1)$-正则，$kn=n(n-1)$ 为偶，与 $\lvert E\rvert=\binom n2$ 一致；这是“乘积为偶”最直观的实例。
- **反向提问**：“若 $kn$ 为奇，是否存在 $k$-正则图？”不存在，因为 $kn$ 必偶；这正是 (b) 的逆否，可直接引用。
- **两边同时奇偶**：$k$ 奇、$n$ 偶时 $kn$ 偶，(b) 通过；但还需 $k\le n-1$ 才有简单图。$k=5,n=2$ 时 $kn=10$ 偶却无图，说明奇偶只是必要条件。
- **$k=n$ 为何不行**：简单图每个顶点最多与其余 $n-1$ 个顶点相邻，故 $k\le n-1$。$k=n$ 时即使 $kn=n^2$ 为偶，也不存在这样的简单图；奇偶条件之外还有度数上界。
- **两问的依赖**：先有 (a) 的等式，才有 (b) 的“$kn$ 偶”。若 (b) 独立作答，就得重新求和，多写一遍；所以 (b) 开头写 “By part (a), $kn$ is the sum of degrees”，把依赖显式说出来。

---

## 题型 11.2 度序列与多重图

### 识别特征

- 题干先给 multigraph 的定义，再给一串 3–4 个整数，问 “Does there exist …?”。
- 两小问一正一反：能画的要求画，不能画的要求解释。
- 关键词 “without loops”；序列很短，答案只有 Yes/No 加一张小图。
- 两问各 6 分，结论只占开头一句，理由或图才是主体；结论写对但理由空着，拿不到一半。

### 原题

> **来源**：2021F Q5(a)(b)（12 分）· PDF p4

（c）见第 04 章《数学归纳法》题型 04.6。本题卷面 16 分，(a)(b) 各 6 分共 12 分，余下 4 分在 (c)。

> 5. (16 points) A multigraph is an undirected graph which is allowed to have multiple edges that have the same end vertices.
>
> (a) (6 points) Does there exist a multigraph without loops for the degree sequence $(3,2,1)$? Draw such a graph if it exists. If it does not exist, explain why.
>
> (b) (6 points) Does there exist a multigraph without loops for the degree sequence $(3,3,2,1)$? Draw such a graph if it exists. If it does not exist, explain why.

### 官方答案

Part (a) Yes. The drawing is omitted.

Part (b) No. By the handshaking lemma, the sum of the degrees must be even.

> **补全**：官方 (a) 省略了图，(b) 省略了算术，两处都补出（不改变结论）。
> (a) 取顶点 $A,B,C$，在 $A,B$ 之间连两条平行边，在 $A,C$ 之间连一条边；三个度依次为 $3,2,1$，且没有自环。
> (b) $3+3+2+1=9$ 为奇数，与握手引理 $\sum_v\deg(v)=2\lvert E\rvert$ 矛盾，故不存在。

官方 (a) 只写 “The drawing is omitted.”，不是漏答，而是这份答案只判存在性、不提供图形。考试时要补图，因为这一问的答案主体就是那张图，不画等于没答。反过来，(b) 的 “By the handshaking lemma” 一句就够 6 分，因为它直接命中“不可能”的充要理由，不需要再画不存在的图。

![2021F Q5(a) 的示意图](img/ch11-2021F-q5a-multigraph.png)

*图：2021F Q5(a) 的示意图，非原卷。官方写 “The drawing is omitted.”，此处补画：$A$ 与 $B$ 之间两条平行边、$A$ 与 $C$ 之间一条边，度数依次为 $3,2,1$。*

### 解题步骤

1. **先加和**：度数和必须是偶数，这是最快的筛子。$3+2+1=6$ 偶，$3+3+2+1=9$ 奇。
2. **奇数直接否定**：(b) 到此结束，写 “By the handshaking lemma, $\sum\deg=2\lvert E\rvert$ is even, but $9$ is odd.”
3. **偶数才进入构造**：按度数从大到小安排，最大度的顶点先连，不足的度用平行边补。
4. **(a) 的构造**：$A$ 要 3 度，与 $B$ 连两条、与 $C$ 连一条；此时 $B=2$、$C=1$，正好对上。
5. **核对每个顶点的度**：画完逐个数字，确认没有自环，平行边的条数清楚可数。
6. **收口**：存在就给图和度数表；不存在就给奇偶矛盾。两问答案应一 Yes 一 No，若都写成 No，回查 (a) 是否漏了平行边。

**画图的三条规矩**：

1. 重边画成两条平行线，中间留缝，不要画成一条粗线；重数写在边旁（如 “$\times2$”）。
2. 每个顶点旁直接写度数，写 $3$ 而不是“三条边”，方便最后逐个核对。
3. 顶点按度数从大到小排，重边放短、放上，避免线与线交叉导致数错。

**用一般判据复核**：无环多重图的度序列可实现 $\iff$ 度和为偶且 $d_{\max}\le$ 其余度之和。$(3,2,1)$：$6$ 偶，$3\le2+1=3$，两关都过；$(3,3,2,1)$：$9$ 奇，第一关就挂。第二关只在第一关通过后才有意义，顺序不能反。这条判据的充分性证明见第 04 章题型 04.6，本章只需用它做快速核对。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| Part (a) Yes | 度和 6 为偶，且 $3\le2+1$ | 构造只需重边，不违反任何条件 |
| The drawing is omitted | 官方只判存在性 | 考试要画，图是答案的一半 |
| Part (b) No | $3+3+2+1=9$ 为奇 | 握手引理是必要条件，省去试画 |
| By the handshaking lemma the sum of the degrees must be even | $\sum\deg=2\lvert E\rvert$ | 不用画图就能否定 |

两问的答案方向相反，这是本题的设计：先给一个“看着不可能其实可能”的序列，再给一个“看着可能其实不可能”的序列，考的是条件反射的顺序——先加和、再看定义、最后才动笔画。若顺序颠倒，(a) 会因为只想到简单图而判 No，(b) 会因为试着画而浪费时间。

度数表要写成“顶点—度”两列，不要只写在图旁。图上标度容易漏标孤立点，表里不会。$A$ 的 3 度来自两条平行边加一条普通边，这三个数分开数，不会把重边数成一条。

> **验证**：`_final_work/verify/ch11-graphs.py` 用三条边 $AB,AB,AC$ 构造出度数 $(3,2,1)$，逐点核对且确认无自环；再穷举 3 顶点、重数 $\le3$ 的全部无环多重图，确认 $(3,2,1)$ 可实现。另穷举 4 顶点同类图，确认 $(3,3,2,1)$ 不在可实现集合中。输出 `[ok] 2021F Q5(a): (3,2,1) realized by loopless multigraph, edges=[(0, 1), (0, 1), (0, 2)], degrees=(3, 2, 1)`、`[ok] 2021F Q5(b): (3,3,2,1) impossible, degree sum 9 is odd; exhaustive multigraphs on 4 vertices (multiplicity<=3) confirm`。

### 易错点

1. **把 (a) 判成 No**。这是最常见的错：把 multigraph 当成 simple graph。简单图里 $n=3$ 时最大度只能是 2，$(3,2,1)$ 确实不可能；但题干第一句允许平行边。防法：先按题干定义画，再另写一句简单图版本的对照。
2. **把 (b) 判成 Yes 并硬画**。度和为奇，画到最后一个顶点总会差 1 度；先加和就不会浪费时间。
3. **(a) 只画一条 $A$–$B$ 边**。此时度数会变成 $(2,2,1)$ 或 $(2,3,2)$，都对不上；平行边必须画成两条独立的线。
4. **把重边画成一条粗线**。阅卷数不出重数，等于没画；两条线之间留一点缝。
5. **认为 “without loops” 是 (b) 不存在的理由**。不是：即使允许环，环贡献 2 度，度和仍为奇，仍不存在。真正的原因是奇偶。
6. **度序列写成升序就认不出**。$(3,2,1)$ 与 $(1,2,3)$ 是同一个序列，比较前先排序。

### 变体

- **简单图版本**：两问都答 No，理由不同。(a) 最大度 $3>n-1=2$，简单图不可能；(b) 度和 9 为奇。
- **允许环**：判据只剩度和为偶。一条环给一个顶点 2 度，可在孤立点上单独加环，构造更自由。
- **$(3,3,2,2)$ 的简单图**：Havel–Hakimi 一步，删去 3 度顶点、后三个度各减 1 得 $(2,1,1)$；再删 2 度顶点得 $(0,0)$，可实现，图是 $K_4$ 去掉一条边。
- **一般判据**：无环多重图的度序列可实现 $\iff$ 度和为偶且 $d_n\le\sum_{i=1}^{n-1}d_i$。充分性证明见第 04 章题型 04.6，本章只用了必要性（奇偶）。
- **Erdős–Gallai**：简单图的判据是一组不等式，$n=4$ 时可手算，$n$ 大时不适合考场。
- **$(1,1,1)$ 与 $(2,2,2)$**：前者度和 3 为奇，不行；后者是三角形，可行。三个顶点可实现的度序列只有 $(2,2,2)$、$(2,1,1)$、$(1,1,0)$、$(0,0,0)$ 四种，可当作口算练习。
- **与 04.6 的分工**：本章判两个具体序列，04.6 证一般判据并对度和归纳；两处不重复。

四串常见序列的对照：

| 序列 | 度和 | 奇偶 | 简单图 | 无环多重图 |
|---|---|---|---|---|
| $(3,2,1)$ | 6 | 偶 | 不可（最大度 $3>2$） | 可，$AB\times2+AC$ |
| $(3,3,2,1)$ | 9 | 奇 | 不可 | 不可 |
| $(3,3,2,2)$ | 10 | 偶 | 可（$K_4-e$） | 可 |
| $(2,2,2,2)$ | 8 | 偶 | 可（$C_4$） | 可 |

表里只有第一行同时出现“简单图不可、多重图可”，这正是 2021F Q5(a) 的全部考点。

> **接第 04 章**：本题 (c) 问“一般情形下何时存在”，官方用强归纳证明“度和为偶且 $d_{\max}\le$ 其余和 ⇒ 可实现”，原文与完整证明见第 04 章题型 04.6。本节的 (a)(b) 是该判据的两个实例：一个两关都过，一个第一关就挂。复习时把两处对着看，判据的“必要性”在 11.2，“充分性”在 04.6。

---

## 题型 11.3 4 顶点简单图的计数

### 识别特征

- “How many different simple graphs are there with exactly $n$ vertices?”，且题首有 “if two graphs are isomorphic, they are considered as the same graph”。
- $n$ 很小（4），答案 11；分值 16，只要求 “briefly justify”。
- 若题首没有同构那句，答案会变成 $2^{\binom n2}$，4 个顶点时为 64。

### 原题

> **来源**：2023F Q2（16 分）· PDF p2

> 2. (16 points) In this question, if two graphs are isomorphic, they are considered as the same graph.
>
> How many different simple graphs are there with exactly 4 vertices? Briefly justify your answer.

### 官方答案

There are at most 6 edges. There are 1, 1, 2, 3, 2, 1, 1 different graphs with 0, 1, 2, 3, 4, 5, 6 edges, respectively. These total to 11.

### 解题步骤

**路线 A：按边数分类（官方路线）**

| 边数 $m$ | 同构类（每类给一个代表） | 类数 |
|---|---|---|
| 0 | 空图，4 个孤立点 | 1 |
| 1 | $K_2\cup2K_1$ | 1 |
| 2 | $2K_2$；$P_3\cup K_1$ | 2 |
| 3 | $K_{1,3}$；$P_4$；$K_3\cup K_1$ | 3 |
| 4 | $C_4$；$K_3$ 加一条悬挂边（paw） | 2 |
| 5 | $K_4$ 去掉一条边 | 1 |
| 6 | $K_4$ | 1 |
| 合计 | | 11 |

逐行给理由：

1. $m=0,1$：没有边只有空图；一条边无论放哪里都同构。
2. $m=2$：两条边要么共用一个顶点（$P_3$ 加孤立点），要么不共用（$2K_2$），只有两类。
3. $m=3$：若某个顶点度为 3，得到星 $K_{1,3}$；否则最大度不超过 2，3 条边在 4 个顶点上要么是一条经过 4 点的路径 $P_4$，要么是三角形加孤立点。没有第三种：4 个顶点的 3 条边，若最大度为 3，3 度顶点与其余三点都相邻，三条边已全部用完，图就是星；若最大度 $\le2$，度和为 6 的分配只剩 $2+2+1+1$ 与 $2+2+2+0$ 两种，前者是 $P_4$，后者是三角形加孤立点。$(3,2,1,0)$ 与 $(3,3,0,0)$ 虽也是度和 6 的分拆，但 3 度顶点必须连所有顶点，与度 0 的顶点矛盾，不可实现。
4. $m=4,5,6$：用补图。补图把 $m$ 条边的图一一映到 $6-m$ 条边的图，并保持同构关系，所以类数对称：$c_4=c_2=2$、$c_5=c_1=1$、$c_6=c_0=1$。

**路线 B：按度序列分类**

4 个顶点的简单图，度序列只能是下面 11 个（降序写）：

| 度序列 | 边数 | 代表图 |
|---|---|---|
| $(0,0,0,0)$ | 0 | 空图 |
| $(1,1,0,0)$ | 1 | 一条边加两个孤立点 |
| $(2,1,1,0)$ | 2 | $P_3$ 加孤立点 |
| $(1,1,1,1)$ | 2 | $2K_2$ |
| $(3,1,1,1)$ | 3 | 星 $K_{1,3}$ |
| $(2,2,1,1)$ | 3 | $P_4$ |
| $(2,2,2,0)$ | 3 | 三角形加孤立点 |
| $(2,2,2,2)$ | 4 | $C_4$ |
| $(3,2,2,1)$ | 4 | paw |
| $(3,3,2,2)$ | 5 | $K_4$ 去掉一条边 |
| $(3,3,3,3)$ | 6 | $K_4$ |

在 4 个顶点上，每个可实现的度序列恰好对应一个同构类，所以数度序列就是数图。这条规律只对 $n\le4$ 成立：$n=5$ 时 $(2,2,2,1,1)$ 有 $P_5$ 与 $K_3\cup K_2$ 两个不同构的实现，不能再用度序列代替分类。

两条路线互为校验：按边数数得 $1+1+2+3+2+1+1=11$，按度序列数得 11 个签名，一一对应。若两次数出的数不同，说明有一类被重复或漏掉，回查边数最大、度最均匀的那几类（$C_4$、paw、$K_4-e$），它们最容易混。

官方没有逐类画图，因为 16 分题只要求 “briefly justify”，分类表比 11 张图省时间；但阅卷需要“每类长什么样”的证据，所以表里每格要写代表图的名字（$P_4$、$K_{1,3}$、$C_4$），不能只写数字。名字是图的身份证，写不出来说明没数清。

**三句话的 justify 模板**：

1. $K_4$ has $\binom42=6$ possible edges, so a simple graph on 4 vertices has at most 6 edges.
2. Classifying by the number of edges gives $1,1,2,3,2,1,1$ isomorphism classes for $0,1,\dots,6$ edges.
3. These classes are disjoint and exhaustive, so there are $1+1+2+3+2+1+1=11$ graphs in total.

第二句的七个数字必须与边数一一对应，写成 “$1,1,2,3,2,1,1$ for $0$ to $6$ edges” 才不会错位；第三句的 “disjoint and exhaustive” 是把分类计数合法化的两个词，缺一不可。

**有标号与无标号的对照**

| 视角 | 计数 | 理由 |
|---|---|---|
| 顶点有标号（labeled） | $2^6=64$ | 6 个顶点对，每对独立决定连或不连 |
| 顶点无标号（up to isomorphism） | 11 | 官方答案；64 个图按 $S_4$ 的作用分成 11 个轨道 |
| 轨道大小 | $1,1,3,3,4,4,6,6,12,12,12$ | 合计 64，说明 64 不是 11 的整数倍 |

轨道大小不等，是因为各类的对称性不同。逐个类对得上：空图与 $K_4$ 各 1 个；$2K_2$（3 种完美匹配）与 $C_4$（3 个 4-轮换）各 3 个；星（选中心 4 种）与三角形加孤立点（选孤立点 4 种）各 4 个；一条边加两个孤立点（选那条边 6 种）与 $K_4-e$（选缺的边 6 种）各 6 个；$P_3$ 加孤立点、$P_4$、paw 各 12 个。$1+1+3+3+4+4+6+6+12+12+12=64$，正好是有标号图的总数。

若用 $64/24$ 去算，会得到非整数，因为 24 个置换对不同图的固定数不一样，不能平均分。正确做法是数轨道（本题 11 个），不是除群的大小；这就是“无标号计数”与“有标号计数除以 $n!$”的区别。

![4 顶点 11 个同构类](img/ch11-2023F-q2-eleven.png)

*图：4 顶点 11 个简单图的同构类，非原卷。按边数 0–6 排列，格内数字为顶点编号，可与上表逐行对照。*

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| There are at most 6 edges | $K_4$ 有 $\binom42=6$ 条边 | 上界给分类划出范围 |
| $1,1,2,3,2,1,1$ | 逐边数分类，补图对称 | 直接数 64 个再去重会重复计数 |
| These total to 11 | 分类互斥且穷尽，用加法原理 | 少一类就少一个数，必须逐类核对 |

官方答案只有三句，却把“上界—分类—求和”三步都写了：第一句给边数上界，第二句给分布，第三句给总和。考生常犯的毛病是只写第三句，把 11 直接抛出来；阅卷看不到分类过程，分数会被压低。正确做法是把七个数字写全，哪怕不画图。

第二句的七个数字还可以用对称性记：$1,1,2,3,2,1,1$ 关于第 3 项对称（$c_m=c_{6-m}$），因为补图把 $m$ 条边映成 $6-m$ 条边。记住前四项 $1,1,2,3$，后三项照抄即可，考场上不必重新数。

> **验证**：`_final_work/verify/ch11-graphs.py` 枚举 4 顶点全部 $2^6=64$ 个有标号简单图，用 24 个顶点置换取字典序最小的边集作规范形，去重得 11 类；边数分布为 $[1,1,2,3,2,1,1]$；轨道大小为 $[1,1,3,3,4,4,6,6,12,12,12]$，合计 64；11 类的度序列签名恰好是上表 11 个。输出 `[ok] 2023F Q2: 4 vertices -> 64 labeled graphs, 11 unlabeled classes`、`[ok] 2023F Q2: classes by 0..6 edges = [1, 1, 2, 3, 2, 1, 1], total 11`、`[ok] 2023F Q2: orbit sizes under S4 = [1, 1, 3, 3, 4, 4, 6, 6, 12, 12, 12], sum 64`。

### 易错点

1. **答 64**。漏读题首的同构声明，把有标号计数当成无标号。防法：先在题首那句下面划线。
2. **2 条边只算 1 类**。把“两条边相邻”与“两条边不相邻”混为一谈，得 10。
3. **3 条边只算 2 类**。漏掉星或漏掉三角形，得 9 或 10；三类分别是星、路径、三角形加孤立点。
4. **5 条边算 2 类**。把 $C_4$ 加一条对角线误当成新图，它同构于 $K_4$ 去掉一条边。
5. **用度序列分类时把 $(2,2,1,1)$ 与 $(2,2,2,0)$ 混为一类**。两者边数同为 3，但一个连通、一个不连通。
6. **把 “at most 6 edges” 当成 “$2^6$ 种子图”**。上界只是分类范围，不是计数结果。
7. **把补图的对应关系用反**。$m$ 条边的补图有 $6-m$ 条边，用它可以少数一半；若写成 $6+m$，$m=4$ 时会得到 10，直接错。

### 变体

- **$n=5$**：34 类，有标号 $2^{10}=1024$；分类表长得多，考场不会要求手数。
- **4 顶点连通图**：6 类（$P_4$、$K_{1,3}$、$C_4$、paw、$K_4-e$、$K_4$）；树 2 类。
- **4 顶点二分图**：在上表 11 类中筛掉含奇环的类，剩下 7 类；筛选比重新枚举快。
- **补图配对**：$m\leftrightarrow\binom n2-m$ 使类数对称，只需数一半的边数。
- **有标号版本**：直接 $2^{\binom n2}$，$n=4$ 为 64，$n=5$ 为 1024，不必分类。
- **$n=4$ 的正则图**：$k=0$（空图）、$k=1$（$2K_2$）、$k=2$（$C_4$）、$k=3$（$K_4$），每种恰好一个。四类都在 11 类里，可作为核对的抓手。
- **$n$ 个顶点的无标号图数**：$n=1..6$ 依次为 $1,2,4,11,34,156$，本题是序列中的第 4 项。相邻两项的比约为 3，$n$ 每加 1，类数翻三倍左右，而 $2^{\binom n2}$ 翻 $2^{n}$ 倍，增长快得多。

---

## 题型 11.4 边数与环

### 识别特征

- “Let $G=(V,E)$ be a connected simple graph with at least two vertices”，结论含 $\lvert E\rvert\ge\lvert V\rvert$ 与 “cycle”。
- 两问递进：先一个环，再两个环；第二问在第一问的图上删边。
- 8+8 分，纯证明，没有具体图。
- 题干只给 $\lvert E\rvert$ 与 $\lvert V\rvert$ 的大小关系，不给具体数字，说明解法必须与计数无关。

### 原题

> **来源**：2023S Q3（16 分）· PDF p2

> 3. (16 points) Let $G=(V,E)$ be a connected simple graph with at least two vertices. We denote the number of vertices as $|V|$ and the number of edges as $|E|$.
>
> (a) (8 points) Show that if $|E|\ge|V|$, then $G$ has a cycle.
>
> (b) (8 points) Show that if $|E|\ge|V|+1$, then $G$ has two cycles.

### 官方答案

Part (a) We prove it by contradiction. If $G$ does not contain a cycle, then $G$ is a tree. Then $|E|=|V|-1<v$. Contradiction.

Part (b) Because $|E|\ge|V|+1\ge|V|$, $G$ has a cycle. Specify a cycle and remove an arbitrary edge from the cycle. We have $|E|=|V|\ge|V|$. Therefore there is another cycle. Hence $G$ has two cycles.

> **补全**：官方两问都跳了步骤，补出（不改变结论）。
> (a) “$G$ 是树”的依据是定义：连通且无环的图称为树；树的边数公式 $\lvert E\rvert=\lvert V\rvert-1$ 是第 12 章的基本结论，此处可直接引用。
> (b) 删去环上的一条边 $e$ 后，$G-e$ 仍然连通：$e$ 的两个端点还可以沿环的其余部分互通，所以 $e$ 不是桥。$G-e$ 仍是简单图、顶点数不变，边数为 $\lvert E\rvert-1\ge\lvert V\rvert$，可以对它套用 (a)。得到的环不含 $e$，而原来的环含 $e$，两者必不相同。

### 解题步骤

**(a) 反证**

1. 假设 $G$ 不含环。
2. $G$ 连通（已知）且无环，按定义 $G$ 是一棵树。
3. 树有 $\lvert E\rvert=\lvert V\rvert-1$。
4. 由 $\lvert V\rvert\ge2$ 得 $\lvert V\rvert-1<\lvert V\rvert$，故 $\lvert E\rvert<\lvert V\rvert$，与 $\lvert E\rvert\ge\lvert V\rvert$ 矛盾。
5. 所以 $G$ 含环。

**(b) 删环边再套 (a)**

1. 由 $\lvert E\rvert\ge\lvert V\rvert+1>\lvert V\rvert$，(a) 给出一个环 $C$。
2. 取 $e\in E(C)$。$e$ 在环上，删去后两端仍沿 $C$ 的其余部分连通，故 $G-e$ 连通。
3. $G-e$ 的边数为 $\lvert E\rvert-1\ge\lvert V\rvert$。
4. 对 $G-e$ 用 (a)，得一个环 $C'$。
5. $C'$ 不含 $e$，$C$ 含 $e$，故 $C\ne C'$。
6. 所以 $G$ 至少有两个环。

**路线 B：生成树 + 余边**

1. 连通图有生成树 $T$，$\lvert E(T)\rvert=\lvert V\rvert-1$。
2. 不在 $T$ 中的边称为余边，条数为 $\lvert E\rvert-(\lvert V\rvert-1)=\lvert E\rvert-\lvert V\rvert+1$，即圈秩。
3. 每条余边 $f$ 与 $T$ 中连接其两端点的唯一路径合成一个环；不同余边给出的环不同，因为每个环含自己的余边、不含别的余边。
4. $\lvert E\rvert\ge\lvert V\rvert$ 时圈秩至少 1，得一个环；$\lvert E\rvert\ge\lvert V\rvert+1$ 时圈秩至少 2，得两个环。

**(a) 的英文成文**：Suppose, for contradiction, that $G$ contains no cycle. Since $G$ is connected and acyclic, $G$ is a tree, so $\lvert E\rvert=\lvert V\rvert-1<\lvert V\rvert$. This contradicts $\lvert E\rvert\ge\lvert V\rvert$. Hence $G$ contains a cycle.

**(b) 的英文成文**：Since $\lvert E\rvert\ge\lvert V\rvert+1>\lvert V\rvert$, part (a) gives a cycle $C$. Choose $e\in E(C)$ and delete it. The endpoints of $e$ remain connected along $C-e$, so $G-e$ is connected, and $\lvert E(G-e)\rvert=\lvert E\rvert-1\ge\lvert V\rvert$. Applying (a) to $G-e$ yields a cycle $C'$, and $C'\ne C$ because $C'$ avoids $e$. Hence $G$ has two cycles.

三句话不能省：删边后仍连通、边数仍够、新环与旧环不同。少任何一句，(b) 就变成“我觉得还有环”。

环的严格说法要统一：在简单图里，环是长度至少 3 的闭路径，除起点外顶点不重复；等价地，是一个 2-正则的连通子图。官方答案直接用 “cycle”，按教材定义理解为后者。三角形、四边形都算环，长度 2 的往返不算，自环在本章题目中被“simple graph”排除。若把环写成“闭 walk”，$u\to v\to u$ 也会被算进去，结论就错了。

**三条路线的比较**：

| 路线 | 关键一步 | 优点 | 缺点 |
|---|---|---|---|
| 反证 + 树 | 无环 $\Rightarrow$ 树 $\Rightarrow\lvert E\rvert=\lvert V\rvert-1$ | 只用一条公式，与官方一致 | 依赖树的边数公式 |
| 生成树 + 余边 | 余边数 $=\lvert E\rvert-\lvert V\rvert+1$ | 直接给出环的个数下界 | 要先证生成树存在 |
| 平均度 | 无环图中 $\sum\deg<2\lvert V\rvert$ | 一行出结果 | 只给存在性，不定位环 |

三条路线都通，考场上选第一条，因为书写最短；若题目追问“至少几个环”，换第二条。

**为什么只证“两个环”**：题目不要求环的精确个数，只要求两个。一是两个环已足以说明“边多导致结构复杂”，足够支撑后续欧拉公式与平面图的讨论；二是精确计数要用生成树，超出 8 分的容量。若把 (b) 写成“恰好 $\lvert E\rvert-\lvert V\rvert+1$ 个环”，反而要多证生成树存在，风险更大。评分只看“两个不同的环”，不看是否最优。

**假设 $\lvert V\rvert\ge2$ 的作用**：(a) 的反证在 $\lvert V\rvert=1$ 时退化——单点图无环，树公式给出 $\lvert E\rvert=0=\lvert V\rvert-1$，与 $\lvert E\rvert\ge\lvert V\rvert$ 不冲突，因为前提不成立。加上这条假设，树公式才保证 $\lvert V\rvert-1\ge1$，删边后仍有顶点可用。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| We prove it by contradiction | 反证法 | 直接找一个环要分情况讨论边怎么连 |
| If $G$ does not contain a cycle, then $G$ is a tree | 连通 + 无环 = 树 | 少了连通性只是森林，边数上界不同 |
| $\lvert E\rvert=\lvert V\rvert-1$ | 树的边数公式 | 本题唯一的定量事实，必须先引用 |
| $<v$ | 应为 $<\lvert V\rvert$ | $v$ 是 $\lvert V\rvert$ 的笔误，见下方勘误 |
| Because $\lvert E\rvert\ge\lvert V\rvert+1\ge\lvert V\rvert$ | 弱化不等式以套 (a) | 不能直接说“边更多所以环更多” |
| remove an arbitrary edge from the cycle | 环上的边不是桥 | 删桥会破坏连通性，(a) 用不了 |
| another cycle | 对 $G-e$ 用 (a) | 新环不含 $e$，必与 $C$ 不同 |

表格里的前三行是骨架，后四行是细节。骨架决定得分区间，细节决定能否满分。官方 (a) 的 “Then $|E|=|V|-1<v$” 一句里塞了两个动作：先引用树的公式，再比较大小；抄答案时容易只抄前半句，漏掉“$<|V|$”的比较，矛盾就不成立。

> **勘误**：官方 (b) 写 “We have $|E|=|V|\ge|V|$”，此行有误。删去一条边后边数是 $\lvert E\rvert-1$，由假设 $\lvert E\rvert\ge\lvert V\rvert+1$ 得 $\lvert E\rvert-1\ge\lvert V\rvert$，并不是 $\lvert E\rvert=\lvert V\rvert$；若真有 $\lvert E\rvert=\lvert V\rvert$，又与假设 $\lvert E\rvert\ge\lvert V\rvert+1$ 矛盾。应读作 $\lvert E\rvert-1\ge\lvert V\rvert$。另外 (a) 末句的 “$<v$” 应为 “$<\lvert V\rvert$”，$v$ 是 $\lvert V\rvert$ 的笔误。两处都是记号笔误，结论不变，页面图 p2 可逐字核对。

> **验证**：`_final_work/verify/ch11-graphs.py` 枚举 $n=4,5$ 的全部 766 个连通简单图，逐一核对：$\lvert E\rvert\ge\lvert V\rvert$ 必有环、$\lvert E\rvert\ge\lvert V\rvert+1$ 至少两个不同的环（共 388 个图满足）、无环时 $\lvert E\rvert\le\lvert V\rvert-1$、环上的每条边删去后图仍连通。另用 Kirchhoff 矩阵树定理算生成树数，与圈秩对照：$C_4$ 有 4 棵、圈秩 1，$K_4$ 有 16 棵、圈秩 3，paw 有 3 棵、圈秩 1，$K_4-e$ 有 8 棵、圈秩 2。输出 `[ok] 2023S Q3: 766 connected graphs n=4,5: |E|>=|V| => cycle, |E|>=|V|+1 => >=2 cycles (388 such)`、`[ok] 2023S Q3: forest has |E|<=|V|-1; each cycle edge is not a bridge`、`[ok] spanning trees C4: 4, cycle rank |E|-|V|+1 = 1`。

### 易错点

1. **忘记说明“$G$ 是树”需要连通**。只说“无环”得到的是森林，边数上界是 $\lvert V\rvert-c$（$c$ 为分支数），推不出矛盾。
2. **用 $\lvert E\rvert=\lvert V\rvert-1$ 时不提这是树的公式**。直接写“所以 $\lvert E\rvert<\lvert V\rvert$”，读者不知道等式从哪来。
3. **(b) 删边后不证连通就套 (a)**。关键一句：环上的边不是桥，删去后两端仍连通。
4. **把“两个环”理解成“边不相交的两个环”**。定理只给两个不同的环，可以共边；$K_4$ 中任意两个三角形都共边。
5. **忘记 $\lvert V\rvert\ge2$**。单点图 $\lvert E\rvert=0<\lvert V\rvert=1$，结论空成立；有这条假设，树公式才给出 $\lvert V\rvert-1\ge1$。
6. **把 closed walk 当成 cycle**。简单图的环要求长度至少 3，且除起点外顶点不重复。
7. **漏写“$G-e$ 是简单图”**。删边不会产生环或重边，但仍要一句“删去边不改变顶点集、不产生多重边”，否则套 (a) 的前提不完整。

### 变体

- **圈秩版本**：连通图至少有 $\lvert E\rvert-\lvert V\rvert+1$ 个不同的环；一般地，$\lvert E\rvert\ge\lvert V\rvert+k-1$ 蕴含至少 $k$ 个环。
- **非连通版本**：$c$ 个连通分支时，森林边数上界为 $\lvert V\rvert-c$，故 $\lvert E\rvert\ge\lvert V\rvert-c+1$ 蕴含一个环。
- **生成树计数**：$C_4$ 有 4 棵、$K_4$ 有 16 棵生成树，用 Kirchhoff 矩阵树定理算；本章验证脚本已复算。
- **树的性质**：树的五个等价刻画见第 12 章《树与连通性》。
- **平面图**：$\lvert E\rvert\le3\lvert V\rvert-6$ 是反方向的边数上界，见第 13 章题型 13.1。
- **桥与环的对偶**：一条边在某环上 $\iff$ 它不是桥。11.4(b) 删边那步就是这句话的应用：环上的边删掉，图不会断。
- **平均度路线**：无环图有 $\sum\deg=2(\lvert V\rvert-c)<2\lvert V\rvert$，平均度小于 2；故平均度 $\ge2$ 的图必有环。这条路线不给环的位置，只给存在性，适合做选择题。
- **边数上界与最小度**：若每个顶点度至少 2，则 $\lvert E\rvert\ge\lvert V\rvert$，由 11.4(a) 必有环；这是“最小度 $\ge2$ ⇒ 有环”的又一版本。
