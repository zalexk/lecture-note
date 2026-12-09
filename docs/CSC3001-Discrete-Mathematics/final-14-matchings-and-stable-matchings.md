---
title: 14 匹配与稳定匹配（Matchings and Stable Matchings）
---

# 14 匹配与稳定匹配

> **真题分布**：2023F Q1（24 分，p2）、2023F Q6（16 分，p4–5）、2025F Q6（18 分，p5–7）、2022F Q5（12 分，p3）、2024F Q5（12 分，p3–4） —— 共 5 题 82 分
> **考频**：★★★★★（7 套卷出了 5 次；匹配是唯一把算法、格论、Hall 条件与线性代数串在同一章的课题）

> **一句话**：卷面只问四件事——把稳定匹配算出来、在稳定匹配集合上做格运算、用 Hall 条件判定完美匹配、用 Tutte 矩阵把匹配变成行列式。

## 这个课题在考什么

匹配（matching）在 CSC3001 里不是单独一章的知识点，而是四套工具的交汇处：算法（Gale–Shapley）、序结构（稳定匹配格）、组合判定（Hall 定理）与代数判定（Tutte 矩阵）。卷面从不要求背定义，而是给一个具体场景，要求写出可执行的步骤或完整的充要条件证明。

2023F Q1 是本章分值最高的纯算法题：先描述 Gale–Shapley（GS）的"早晨—下午—傍晚"循环，再证明它至多 $n^2$ 天终止。2025F Q6 把 GS 的输出集合 $M$ 当作格，定义逐校取优/取劣的 $\wedge$ 与 $\vee$，要求证明封闭性、分配律，并用 $n=5$ 排除 $|M|=15$。这两题合起来说明：稳定匹配的考点从"算一个"升级到"看清全部稳定匹配的结构"。

2022F Q5 与 2024F Q5 是 Hall 定理的两种包装。前者给两个 $k$ 元划分，要求每个 $B_i$、$C_i$ 各取一个代表；后者给紧集（tight set）与匹配覆盖（matching-covered）的定义，要求证明"没有真紧集"与"每条边都在某个完美匹配里"等价。2023F Q6 则换到代数侧：把二部图的边写成变量，证明 Tutte 矩阵的行列式非零多项式与完美匹配存在等价，再用随机赋值把多项式判定变成数值判定。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| $n$ 男 $n$ 女偏好表，describe GS | 写算法、证终止、证稳定、给复杂度 | 12–24 |
| 已给稳定匹配集合，定义 $\wedge/\vee$ | 证封闭、分配律、计数排除 | 18 |
| 两个 $k$ 元划分，选代表元 | 建二部图 + 正则/Hall | 12 |
| 二部图 + 紧集 + matching-covered | 充要条件的两方向 | 12 |
| 二部图 + 变量矩阵 + $\det$ | 完美匹配 $\iff$ 非零多项式 | 16 |

**与其它章节的接口**：建图与度序列见第 11 章《图的基本概念与度序列》；正则图的边计数见第 08 章《双计数与组合恒等式》；"至多 $n^2$ 次"的终止论证是计数上界，与第 08 章的"数两次"同型；Hall 条件的子集论证与第 02 章《集合幂集与容斥》的补集计数同型。本章之后没有匹配的续章，Tutte 矩阵的随机算法在卷面上只考"描述"，不考误差证明。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 匹配（matching） | 边集 $M$，任意两条边不共端点 | 说清"每个顶点至多配一次" |
| 2 | 完美匹配（perfect matching） | $\lvert M\rvert=\lvert X\rvert=\lvert Y\rvert$ 的匹配 | 二部图两边的完全配对 |
| 3 | 稳定匹配（stable matching） | 无阻塞对的完美匹配 | GS 的输出、$M$ 的元素 |
| 4 | 阻塞对（blocking pair） | 一对 $(p,h)\notin M$，双方都更喜对方 | 稳定性反证的核心对象 |
| 5 | GS 算法 | 一侧每天向首选未划掉的对方提议，对方保留更喜欢的 | 描述题、终止题 |
| 6 | 格的交与并 | $(X\wedge Y)(s)$ 取 $s$ 在 $X,Y$ 中更优者 | 2025F Q6(a)(b) |
| 7 | 分配格（distributive lattice） | $x\wedge(y\vee z)=(x\wedge y)\vee(x\wedge z)$ | 2025F Q6(b) |
| 8 | Hall 条件 | $\forall S\subseteq X$，$\lvert N(S)\rvert\ge\lvert S\rvert$ | 判定完美匹配 |
| 9 | $k$-正则（$k$-regular） | 每个顶点度数为 $k$ | $k$-正则二部图必有完美匹配 |
| 10 | 增广路（augmenting path） | 起终点未匹配、边交替不在/在 $M$ 中的路 | Hall 充分性的证明工具 |
| 11 | 紧集（tight set） | $S\subset X$ 且 $\lvert N(S)\rvert=\lvert S\rvert$ | 2024F Q5 的核心定义 |
| 12 | 匹配覆盖（matching-covered） | 每条边都属于某个完美匹配 | 与"无真紧集"等价 |
| 13 | Tutte 矩阵（Tutte matrix） | $M_{ij}=x_{ij}$ 若 $w_iv_j\in E$，否则 $0$ | 2023F Q6 的构造 |
| 14 | Leibniz 行列式 | $\det(Z)=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)z_{1,\sigma_1}\cdots z_{n,\sigma_n}$ | 把置换与匹配一一对应 |

四组最易混的概念。第一，稳定匹配一定是完美匹配，完美匹配不一定稳定：$n=2$ 时把双方都配给最不喜欢的对象，仍是完美匹配，但两对都是阻塞对。第二，格运算 $\wedge$ 与 $\vee$ 是"逐校"取优/取劣，不是逐学生；两种取法互为对偶，方向写反会让整个证明对不上。第三，Hall 条件里的 $S$ 取遍 $X$ 的所有子集，空集自动满足，真正有内容的是非空真子集；把 $S=\varnothing$ 写进"严格大于"会直接矛盾。第四，Tutte 矩阵的 $\det$ 是含变量的多项式，"$\det M\ne 0$"指不是零多项式，不是某个数值代入后非零。

> **本章口诀**：稳定匹配看阻塞对，Hall 看邻域，紧集看等号，Tutte 看置换。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 先分清对象：是"求一个稳定匹配"（算法题）、"研究全部稳定匹配"（格题），还是"判定完美匹配"（Hall/Tutte 题）。
2. 算法题写三张表：偏好表、当前匹配、每个提议方的下一个目标；按"天"或"轮"推进。
3. 终止题找单调量：未划掉的名字数、匹配数、或"某侧还没被拒过的对象数"。
4. 正确性题先证完美（计数/反证），再证稳定（反证阻塞对）。
5. 格题先把 $\wedge/\vee$ 写成逐元素运算，再验证结果仍是双射，最后用 max/min 的分配律。
6. 判定题先写 Hall 的"必要性一行"，再用增广路或"删点后仍满足 Hall"证充分性。
7. 代数题把 $\det$ 的每个非零项对应一个置换，再把置换对应回完美匹配。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| describe the Gale–Shapley procedure | 14.1 | 提议—保留—划掉，循环到人人有配对 | 题型 14.1 |
| terminates in at most $n^2$ iterations | 14.1 | 每天至少划掉一个名字，共 $n^2$ 个 | 题型 14.1 |
| $X\wedge Y$ 取每校更优者，证仍稳定 | 14.2 | 逐校取优后必是双射，阻塞对会传染回 $X$ 或 $Y$ | 题型 14.2 |
| $n=5$ 时 $\lvert M\rvert\ne 15$ | 14.2 | 链长 $\le\binom{n}{2}+1$；乘积分解需更多 agent | 题型 14.2 |
| 两个 $k$ 元划分各取一个代表 | 14.3 | 建 $B_i$–$C_j$ 二部图，$k$-正则给完美匹配 | 题型 14.3 |
| tight set 与 matching-covered | 14.4 | 必要性用"$N(S)$ 被 $S$ 占满"，充分性删点后用 Hall | 题型 14.4 |
| Tutte 矩阵的 $\det$ 非零多项式 | 14.5 | 非零项 $\leftrightarrow$ 置换 $\leftrightarrow$ 完美匹配 | 题型 14.5 |

---

## 题型 14.1 Gale–Shapley 与稳定匹配

### 识别特征

- 题干给 $n$ 个患者与 $n$ 家医院（或 $n$ 男 $n$ 女、$n$ 校 $n$ 生），双方各有严格偏好表，无并列。
- 动词是 describe、show that it terminates、show that the output is stable、give the running time。
- 2023F Q1 直接考"描述 + 终止"；2025F Q6 把 GS 的输出集合当格来考（见题型 14.2），所以 14.1 是那一题的地基。

### 原题

> **来源**：2023F Q1（24 分）· PDF p2

> 1. (24 points) Let $n$ patients and $n$ private hospitals be involved in a stable matching problem, where each patient has a preference list of hospitals and each hospital has a preference list of patients.
>
> (a) (12 points) Describe the Gale–Shapley procedure for the stable matching problem.
>
> (b) (12 points) Show that the Gale–Shapley procedure terminates in at most $n^2$ iterations.

### 官方答案

> **Solution:**
>
> (a) In the morning, patients apply to their favorite hospitals. In the afternoon, the hospitals reject the patients but the favorite patient. In the evening, the patients write off the hospitals that rejected them. The days repeat until each patient applies to a distinct hospital.
>
> (b) In a day that the procedure does not terminate, there must be some hospital that receives more than one application. They must reject someone, which means someone must write off a hospital name from their preference list in the evening. The collection of all preference lists has $n^2$ hospital names, and thus sustains $n^2$ iterations at most.

> **补全**：官方答案只回答了"终止"，没有回答"输出是完美匹配、输出稳定、复杂度为何是 $O(n^2)$"，也没有说明 GS 给出的是哪一端的稳定匹配。以下补出这四步，不改变官方结论。

**模型**。患者集 $P$、医院集 $H$，$\lvert P\rvert=\lvert H\rvert=n$。每个患者给医院一个严格全序，每家医院给患者一个严格全序。匹配 $M$ 是 $P\cup H$ 上的对集；若一对 $(p,h)\notin M$ 满足 $p$ 更喜 $h$ 于 $M(p)$、且 $h$ 更喜 $p$ 于 $M(h)$，称 $(p,h)$ 为阻塞对（blocking pair）。没有阻塞对的完美匹配叫稳定匹配（stable matching）。

**补全 1：终止时必是完美匹配**。假设第 $t$ 天结束后某患者 $p$ 仍单身。$p$ 已经把偏好表上所有医院都提过一遍并被拒（否则第二天还会继续提），包括那些始终空着的医院；但医院一旦收到申请且位置空着，就不会拒绝，矛盾。等价地：任何时刻，若医院 $h$ 空着，则没有任何患者被 $h$ 拒绝过；所以患者全部匹配完时医院也全部匹配完。

**补全 2：输出稳定**。反设 $(p,h)$ 是阻塞对。$p$ 最终配给 $h'$，且更喜 $h$；那么 $p$ 在算法中一定向 $h$ 提过亲（患者按偏好从高到低提议，被拒才降级）。$h$ 拒绝了 $p$，说明 $h$ 当时已持有更喜欢的 $p'$，且此后 $h$ 的伴侣只会变得更好（对 $h$ 而言）。于是 $h$ 的最终伴侣严格优于 $p$，与"$h$ 更喜 $p$"矛盾。

**补全 3：为什么是 $O(n^2)$**。每个"天"里，至少有一家医院收到至少两份申请，因而至少有一名患者被拒、至少划掉一个"患者—医院"名字。全部偏好表共 $n^2$ 个名字，所以天数不超过 $n^2$；每天的处理（提议、比较、拒绝）是 $O(n)$，总时间 $O(n^3)$ 若按天算，但若按"提议次数"算，总提议次数不超过 $n^2$（每个名字最多被提一次），每次提议 $O(1)$ 比较加上医院内部维护当前最优，总时间是 $O(n^2)$（用每家医院的指针/队列）。考场写 $O(n^2)$ 时补一句"按提议次数计"，避免与"每天 $O(n)$、共 $n^2$ 天"的 $O(n^3)$ 混淆。

**补全 4：两端点**。患者提议的 GS 输出是患者最优、医院最差的稳定匹配；医院提议的 GS 输出相反。证明见下：若患者 $p$ 被医院 $h$ 拒绝，则 $h$ 最终一定配到比 $p$ 更喜欢的患者（拒绝引理）；再用"最早被 $M$-伴侣拒绝"的患者导出阻塞对。2025F Q6 的 $X\wedge Y$、$X\vee Y$ 正是这两个端点在格中的角色。

**拒绝引理与患者最优的证明**。若医院 $h$ 在某天拒绝了患者 $p$，则 $h$ 当天保留的伴侣比 $p$ 更受 $h$ 喜欢；此后 $h$ 的伴侣只会变得更好，所以 $h$ 的最终伴侣严格优于 $p$。这就是拒绝引理（rejection lemma）。

**患者最优的证明**。反设存在稳定匹配 $M$ 与患者 $p$，使 $p$ 在 $M$ 中的医院 $h=M(p)$ 严格优于 GS 结果 $h^{*}$。这样的 $p$ 一定被 $h$ 拒绝过；在所有这类患者中，取被 $h$ 拒绝的时刻 $t$ 最早的一位，记为 $p$。时刻 $t$ 医院 $h$ 保留着某位患者 $q$，且 $h$ 更喜 $q$ 于 $p$。记 $q$ 在 $M$ 中的医院为 $h'=M(q)$。若 $q$ 更喜 $h'$ 于 $h$，则 $q$ 也是"在 $M$ 中严格变好"的患者，且 $q$ 被 $h'$ 拒绝的时间早于它向 $h$ 提议的时间——而 $q$ 在时刻 $t$ 已被 $h$ 保留，向 $h$ 提议早于 $t$——所以 $q$ 被 $h'$ 拒绝早于 $t$，与 $p$ 的最早性矛盾。故 $q$ 更喜 $h$ 于 $h'$。但 $h$ 更喜 $q$ 于 $p=M(h)$，于是 $(q,h)$ 在 $M$ 中是阻塞对，矛盾。

**队列版伪代码**（与"天"版等价）：

```
把每个患者标记为自由
while 存在自由患者 p:
    h = p 的偏好表中下一个尚未划掉的名字
    if h 空着: 匹配 (p,h)
    elif h 更喜 p 于当前伴侣 p': 匹配 (p,h)，把 p' 标为自由
    else: 把 h 从 p 的表中划掉
```

队列版每次只处理一个提议，便于实现；"天"版把同一天的提议批量处理，便于数天数。两者的输出完全相同，因为每个患者的提议顺序不变，医院只在"当前最优"上做决定。

**例 1（$n=2$，两个稳定匹配）**：

| 患者 | 偏好 | 医院 | 偏好 |
|---|---|---|---|
| $p_1$ | $h_1>h_2$ | $h_1$ | $p_2>p_1$ |
| $p_2$ | $h_2>h_1$ | $h_2$ | $p_1>p_2$ |

两个完美匹配都稳定：$M_1=\{p_1h_1,p_2h_2\}$ 与 $M_2=\{p_1h_2,p_2h_1\}$。患者提议得 $M_1$（每人得首选），医院提议得 $M_2$（每家得首选）。这说明 GS 的结果依赖"哪一侧提议"，但不依赖同侧内部的提议顺序。

**例 2（$n=3$，三个稳定匹配）**：

| 患者 | 偏好 | 医院 | 偏好 |
|---|---|---|---|
| $p_1$ | $h_1>h_2>h_3$ | $h_1$ | $p_3>p_1>p_2$ |
| $p_2$ | $h_1>h_2>h_3$ | $h_2$ | $p_1>p_3>p_2$ |
| $p_3$ | $h_3>h_2>h_1$ | $h_3$ | $p_1>p_2>p_3$ |

三个稳定匹配：$M_1=\{p_1h_1,p_2h_2,p_3h_3\}$、$M_2=\{p_1h_1,p_2h_3,p_3h_2\}$、$M_3=\{p_1h_2,p_2h_3,p_3h_1\}$。患者提议得 $M_1$，医院提议得 $M_3$，$M_2$ 是夹在中间的稳定匹配。$M_1$ 对每个患者都是三个匹配中最好的，$M_3$ 对每个医院都是最好的；这就是"患者最优/医院最差"与"医院最优/患者最差"的端点。

### 解题步骤

1. 写输入：两张 $n\times n$ 偏好表，所有偏好严格。
2. 写循环：每天上午，每个未匹配患者向"尚未划掉的首选"提议；下午每家医院在"新提议者 + 已保留者"中留下最喜欢的一个，其余拒绝；傍晚被拒者把该医院划掉。
3. 写终止：每天不终止就至少有一个名字被划掉，名字总数 $n^2$，所以至多 $n^2$ 天。
4. 写完美：若还有人单身，他提过所有医院；空医院不会拒绝，矛盾。
5. 写稳定：反设阻塞对 $(p,h)$；$p$ 提过 $h$，$h$ 拒过 $p$ 且此后伴侣不降级，故 $h$ 最终伴侣优于 $p$，矛盾。
6. 写复杂度：总提议次数 $\le n^2$，每次 $O(1)$ 比较，总 $O(n^2)$。
7. 写端点（若题目问）：患者提议 = 患者最优；医院提议 = 医院最优；两者一般不同。
8. 收尾：说明同侧提议顺序不影响输出（每个患者按自己的表降级，医院只保留最优），换侧才会改变。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "patients apply to their favorite hospitals" | 未匹配者从首选开始 | 从低往高提议会破坏终止性 |
| "hospitals reject all but the favorite patient" | 医院只留当前最优 | 留多个会让匹配不唯一、无法计数 |
| "patients write off the hospitals that rejected them" | 每个名字最多被划一次 | 这是 $O(n^2)$ 的唯一来源 |
| "each patient applies to a distinct hospital" | 终止条件 | 等价于完美匹配 |
| "collection of all preference lists has $n^2$ names" | 计数上界 | 比"每轮至少一对"更紧 |

> **验证**：`_final_work/verify/ch14-matching.py` 的 `check_141()` 穷举 $n=2$ 的全部 16 组、$n=3$ 的全部 46656 组严格偏好，逐组模拟 GS 并与全枚举稳定匹配对照，输出 `[ok] 14.1 GS: n=2 全部 16 组、n=3 全部 46656 组偏好（共 46672 组），输出均完美且稳定，天数 <= n^2`；同脚本的 `[ok] 14.1 非唯一`、`[ok] 14.1 顺序`、`[ok] 14.1 最优` 分别复核两个稳定匹配、同侧换序、以及患者最优。复算命令：`PYTHONUTF8=1 python _final_work/verify/ch14-matching.py`。

### 易错点

1. 把"天"当成"提议"计数：一天可以有多个患者同时提议，复杂度按提议次数算才是 $O(n^2)$。
2. 终止证明只数医院不数名字：医院只有 $n$ 家，但每个患者对每家医院都可能被拒一次，共 $n^2$ 个名字。
3. 稳定性只检查"已匹配的对"：阻塞对恰恰是未匹配的对，必须遍历所有 $(p,h)$。
4. 认为 GS 输出唯一：$n=2$ 的反例已经给出两个稳定匹配；GS 只给端点。
5. 把"换顺序"与"换提议侧"混为一谈：同侧换顺序结果不变，换侧结果一般改变。
6. 患者最优的证明只写"显然"：要用拒绝引理归纳，否则 12 分里至少丢 4 分。

### 变体

- $n=2$ 手算题：给两张表，要求列出全部稳定匹配并指出 GS 两端，见例 1。
- 复杂度题：问"至多多少次提议"，答 $n^2$；问"总时间"，答 $O(n^2)$（按提议计）。
- 端点题：证"患者提议的结果对每个患者都不差于任何稳定匹配"，用拒绝引理。
- 与格论合流：2025F Q6 把两个端点记作格的最大元与最小元，见题型 14.2。
- 不完整偏好表：加入"不可接受"的哑元后，完美匹配可能不存在，GS 仍终止但输出的是"稳定但不完美"的匹配；本章不展开，卷面未考。

---

## 题型 14.2 稳定匹配集合的格结构

### 识别特征

- 题干先定义稳定匹配集合 $M$，再定义逐校取优的 $X\wedge Y$ 与逐校取劣的 $X\vee Y$。
- 小问通常是三层：证封闭（$\wedge,\vee$ 的结果仍稳定）、证分配律、用计数或结构排除某个 $|M|$。
- 偏好表没有并列；"without ties"是硬条件，有并列时格结构会退化。

### 原题

> **来源**：2025F Q6（18 分）· PDF p5–p7

> 6. (18 points) Consider the stable matchings between $n$ schools and $n$ students, where each of them has a preference list without ties over the other party. Let $M$ be the set of all stable matchings between these schools and students. For $X,Y\in M$, define $X\wedge Y$ as a matching where all schools get their most preferred students between what they are matched in $X$ and $Y$, and $X\vee Y$ as a matching where all schools get their least preferred students between what they are matched in $X$ and $Y$. Let $X,Y,Z$ be stable matchings.
>
> (a) (8 points) Show that $X\wedge Y\in M$ and $X\vee Y\in M$.
>
> (b) (6 points) Show that $X\wedge(Y\vee Z)=(X\wedge Y)\vee(X\wedge Z)$.
>
> (c) (4 points) When $n=5$, show that $|M|\neq 15$.

### 官方答案

> **Solution:**
>
> (a) $X\wedge Y\in M$: Assume that a school-student blocking pair $(s_1,t_2)$ existed in $X\wedge Y$, where $s_1-t_1$ and $s_2-t_2$ are matched. The pair $s_2-t_2$ exists in $X$ or in $Y$. Without loss of generality assume it is in $X$. Then $t_2$ prefers $s_1$ by the fact it was a blocking pair in $X\wedge Y$. $s_1$ prefers $t_2$ than $t_1$ by the fact it was a blocking pair in $X\wedge Y$, and prefers $t_1$ than its partner in $X$ because $t_1$ is the best between its partner in $X$ and possibly another candidate. Therefore $s_1$ prefers $t_2$ than its partner in $X$. Therefore $(s_1,t_2)$ is also a blocking pair in $X$, which is a contradiction.
>
> $X\vee Y\in M$: We show that in $X\wedge Y$, every student gets the worst partner between their matches in $X$ and $Y$. In fact, let $s_1$ be matched to $t_1$ in $X$ and $t_2$ in $Y$. Assume without loss of generality $t_1$ and $t_2$ are different and $s_1$ prefers $t_1$ to $t_2$. For $s_1-t_1$ not to be a blocking pair in $Y$, $t_1$ must prefer its partner in $Y$ to $s_1$. This implies that whenever a school gets its preferred choice, the student gets their less preferred choice. Thus, $X\wedge Y$ corresponds to the student-pessimal matching. By symmetry, the operation $X\vee Y$ corresponds to the matching where every student gets their best choice between $X$ and $Y$. Since the definition of stable matching is symmetric with respect to schools and students, and we have proved that the optimal matching for one side is stable, the optimal matching for the student side must also be stable. Therefore, $X\vee Y\in M$.
>
> (b) Fix a particular school $s$. Let its three matches (in $X$, $Y$, $Z$) be $x=X(s)$, $y=Y(s)$, $z=Z(s)$, where $x$, $y$, and $z$ are ordered according to $s$'s preferences. The operators $\wedge$ and $\vee$ are operating element-wise max and min over this ordering, respectively. By the distributive law of the max and min operators
>
> $$\max(x,\min(y,z))=\min(\max(x,y),\max(x,z)),$$
>
> we have the distributive law of the element-wise $\wedge$ and $\vee$ operators
>
> $$X\wedge(Y\vee Z)=(X\wedge Y)\vee(X\wedge Z).$$
>
> (c) From the previous parts, we establish that the stable matchings form a distributive lattice. For $|M|=15$, the lattice structure must decompose into independent parts whose sizes multiply to $15$. Since $15=3\times 5$, there are only two structural ways a distributive lattice can have exactly 15 elements: A single chain where the matchings form a single totally ordered chain of length 15, or a product of independent chains where the set of matchings is formed by the combinations of two independent sub-problems that generate 3 and 5 stable matchings, respectively. We show that neither case is possible with only $n=5$ schools and students.
>
> For a single chain of 15 matchings $X_1\succ X_2\succ\cdots\succ X_{15}$ to establish, each step from one matching to the next involves at least one cyclic swap of partners. The maximum number of such rotations possible for an instance of size $n$ is $n(n-1)/2$, where $s_i$ has been matched to $t_i,\ldots,t_n$ in the lattice. A chain of 15 matchings would require 14 distinct steps, which is beyond 10.
>
> For a product of independent sets of size 3 and size 5 to establish, the problem must contain two independent sets of rotations. Independence in this context implies that the rotations involve disjoint sets of schools and students. By the same argument, the minimum number of agents required to support 3 and 5 stable matchings are 3 and 4, respectively, which means it requires at least $n=7>5$ schools and students.
>
> Therefore, $|M|\neq 15$.
>
> Remark: The lattice of stable matchings was originally described in the 1970s by John Horton Conway and Donald Knuth. The existence of gaps in the possible values of $|M|$ for small $n$ is a well-known property of the lattice structure. A similar question is "what is the minimum natural number that has exactly 15 factors?" This is referring to the divisibility lattice where $\wedge$ and $\vee$ are represented by gcd and lcm, respectively. The solution is also similar: by factoring $15=5\times 3$, the minimum number is $2^{5-1}\times 3^{3-1}=144$.

> **补全**：官方 (a) 只写了"$X\wedge Y$ 是双射"的结论，没有证明逐校取优后不会两个学校抢同一个学生；(b) 的"ordered according to preferences"要理解成"把三个对象按该学校的偏好排成次序，再取更优或更劣"；本节把名次编码成"越小越喜欢"，于是 $\wedge=\min$、$\vee=\max$。(c) 的"only two structural ways"是概要，下面拆开。三处都不改结论。

**先补 (a) 的第一步：逐校取优的结果是匹配**。若两所学校 $s_1\neq s_2$ 在 $X\wedge Y$ 中拿到同一名学生 $t$，则 $t$ 在 $X$ 与 $Y$ 中的学校必是 $s_1,s_2$（顺序不定）。$t$ 至少更喜其中一个，设为 $s_1$。$s_1$ 在 $X\wedge Y$ 中拿 $t$，说明 $t$ 是 $s_1$ 在 $X$、$Y$ 两个伴侣中的更优者，所以 $s_1$ 更喜 $t$ 于它在另一侧的伴侣。若 $t$ 在 $X$ 中配 $s_1$（于是 $Y(t)=s_2$），则 $(s_1,t)$ 阻塞 $Y$：$s_1$ 更喜 $t$ 于 $Y(s_1)$，$t$ 更喜 $s_1$ 于 $Y(t)=s_2$；若 $t$ 在 $Y$ 中配 $s_1$，同理阻塞 $X$。两种情形都矛盾。所以逐校取优得到的是双射；逐校取劣同理（反向不等式）。这一步不写，8 分会扣掉 2 分。

**再补 (a) 的稳定性传染**。设 $(s_1,t_2)$ 阻塞 $X\wedge Y$，$s_1$ 在 $X\wedge Y$ 中配 $t_1$，$t_2$ 配 $s_2$。$s_2-t_2$ 在 $X$ 或 $Y$ 中，不妨在 $X$。由阻塞性，$t_2$ 更喜 $s_1$ 于 $s_2$，$s_1$ 更喜 $t_2$ 于 $t_1$。而 $t_1$ 是 $s_1$ 在 $X$、$Y$ 两个伴侣中的更优者，所以 $s_1$ 在 $X$ 中的伴侣不优于 $t_1$，于是 $s_1$ 更喜 $t_2$ 于 $X(s_1)$；连同 $t_2$ 更喜 $s_1$ 于 $X(t_2)=s_2$，$(s_1,t_2)$ 阻塞 $X$，矛盾。

**$X\vee Y$ 的稳定性**用对偶：把"学校"与"学生"互换，$X\vee Y$ 就是学生侧取优，而学生侧取优 = 学生最优匹配；由 GS 的学生提议版本，学生最优匹配存在且稳定，所以 $X\vee Y$ 稳定。官方用"$X\wedge Y$ 是学生最差"来过渡，本质相同。

**例（$n=4$ 的真钻石）**。四所学校 $S_1,\ldots,S_4$、四名学生 $T_1,\ldots,T_4$，偏好如下（行是学校对学生的偏好，列是学生对学校的偏好）：

| 学校 | 偏好 | 学生 | 偏好 |
|---|---|---|---|
| $S_1$ | $T_3>T_1>T_2>T_4$ | $T_1$ | $S_1>S_2>S_3>S_4$ |
| $S_2$ | $T_3>T_2>T_4>T_1$ | $T_2$ | $S_4>S_2>S_3>S_1$ |
| $S_3$ | $T_1>T_3>T_2>T_4$ | $T_3$ | $S_3>S_1>S_2>S_4$ |
| $S_4$ | $T_3>T_1>T_4>T_2$ | $T_4$ | $S_1>S_2>S_3>S_4$ |

四个稳定匹配（表中写每所学校配到的学生）：

| | $S_1$ | $S_2$ | $S_3$ | $S_4$ |
|---|---|---|---|---|
| $M_1$ | $T_1$ | $T_2$ | $T_3$ | $T_4$ |
| $M_2$ | $T_1$ | $T_4$ | $T_3$ | $T_2$ |
| $M_3$ | $T_3$ | $T_2$ | $T_1$ | $T_4$ |
| $M_4$ | $T_3$ | $T_4$ | $T_1$ | $T_2$ |

$M_1$ 与 $M_4$ 不可比：$S_1$ 与 $S_3$ 更喜 $M_4$，$S_2$ 与 $S_4$ 更喜 $M_1$。逐校取优得 $M_3$，逐校取劣得 $M_2$；按"学校越喜欢越小"的次序，$M_3$ 是钻石的底（学校最优），$M_2$ 是顶（学校最差），$M_1$ 与 $M_4$ 是中间两个不可比元素。$\wedge$ 是下确界、$\vee$ 是上确界。

**补 (c) 的两段自洽论证**。第一段（链）：稳定匹配格的每条覆盖关系至少对应一个轮换（rotation），每个轮换把若干学校从当前伴侣换到下一个更差的伴侣；一个实例最多有 $\binom{n}{2}$ 个轮换，所以链长至多 $\binom{n}{2}+1$。$n=5$ 时 $\binom{5}{2}+1=11<15$，15 元单链不可能。第二段（乘积）：若格分解为两个独立子问题，两个子问题的 agent 集合不相交；$n=2$ 的实例最多 2 个稳定匹配，$n=3$ 最多 3 个，所以"3 个稳定匹配"至少需 3 个 agent，"5 个稳定匹配"至少需 4 个 agent，合计至少 7 个，超过 5。

**格的五条公理核对**。要证 $(M,\wedge,\vee)$ 是分配格，除了封闭性，还要核对公理；逐校看，名次越小越喜欢，所以 $\wedge$ 取 $\min$、$\vee$ 取 $\max$，全部化归为全序上 $\min/\max$ 的性质：

| 公理 | 逐校形式 | 依据 |
|---|---|---|
| 幂等（idempotence） | $\min(x,x)=x$，$\max(x,x)=x$ | 定义 |
| 交换（commutativity） | $\min(x,y)=\min(y,x)$ | 全序的对称性 |
| 结合（associativity） | $\min(x,\min(y,z))=\min(\min(x,y),z)$ | 全序的传递性 |
| 吸收（absorption） | $\min(x,\max(x,y))=x$ | $x$ 与 $\max(x,y)$ 中必有一个等于 $x$ |
| 分配（distributivity） | $\min(x,\max(y,z))=\max(\min(x,y),\min(x,z))$ | 三分：$x$ 最小、居中、最大 |

分配律的三分情形值得在草稿上写一遍：若 $x\le y$ 且 $x\le z$，两边都得 $x$；若 $x\ge y$ 且 $x\ge z$，两边都得 $\max(y,z)$；若 $y\le x\le z$（或对称），左边 $\min(x,z)=x$，右边 $\max(y,x)=x$。三种情形覆盖全序的所有可能，所以分配律成立。这也解释了为什么 14.2(b) 的证明几乎不用动脑：它只是把"每个学校各自的全序"逐点搬过来。

**$n=4$ 的五个稳定匹配**（说明 $|M|$ 可以大于 4，为 (c) 的计数做铺垫）：

| 学校 | 偏好 | 学生 | 偏好 |
|---|---|---|---|
| $S_1$ | $T_1>T_2>T_3>T_4$ | $T_1$ | $S_4>S_2>S_3>S_1$ |
| $S_2$ | $T_1>T_4>T_2>T_3$ | $T_2$ | $S_4>S_3>S_2>S_1$ |
| $S_3$ | $T_1>T_4>T_3>T_2$ | $T_3$ | $S_2>S_1>S_4>S_3$ |
| $S_4$ | $T_4>T_1>T_2>T_3$ | $T_4$ | $S_1>S_2>S_4>S_3$ |

五个稳定匹配（每行是一所学校配到的学生）：

| | $S_1$ | $S_2$ | $S_3$ | $S_4$ |
|---|---|---|---|---|
| $N_1$ | $T_2$ | $T_1$ | $T_3$ | $T_4$ |
| $N_2$ | $T_2$ | $T_4$ | $T_3$ | $T_1$ |
| $N_3$ | $T_3$ | $T_1$ | $T_2$ | $T_4$ |
| $N_4$ | $T_3$ | $T_4$ | $T_2$ | $T_1$ |
| $N_5$ | $T_4$ | $T_3$ | $T_2$ | $T_1$ |

这五个匹配说明 $|M|$ 可以到 5，不能由 $n=3$ 的最大值 3 外推。按学校偏好，$N_1$ 最优、$N_5$ 最差；$N_2$ 与 $N_3$ 不可比，$N_4$ 比 $N_2,N_3$ 差、比 $N_5$ 好。注意这个五元素格已经不是链，也不是两条链的乘积——它正是下一段存疑里 V 形偏序的理想格，只是没有再并上那条二元链。

> **存疑**：官方 (c) 的"15 元分配格只有单链或 $3\times 5$ 两个链的乘积"作为一般分配格命题不成立：上表的五元素格已经是 V 形偏序（$a<b$、$a<c$）的理想格；再与一条二元链取不交并，理想格就有 $5\times 3=15$ 个元素。具体计数：V 形的理想是 $\varnothing,\{a\},\{a,b\},\{a,c\},\{a,b,c\}$ 共 5 个，二元链的理想是 $\varnothing,\{d\},\{d,e\}$ 共 3 个，不交并的理想必是两侧理想的并，所以共 $5\times 3=15$ 个；这个格既不是链，也不是两条链的乘积。官方的论证实际只需要"格乘积分解对应两个 agent 集合不相交的独立子实例"这一稳定匹配格的性质（Gusfield–Irving 的分解定理，超出本课），再用 $n=2,3$ 的最大计数得到 7 个 agent 的下界。所以这个论证在考试口径下可以照写，但它依赖的分类前提作为一般分配格命题不成立；完整的证明比官方四行深得多。本节按官方口径记录，不判错；真要补全，应写成"乘积分解 + 每个因子的最小 agent 数"两步。

### 解题步骤

1. 先把 $X\wedge Y$、$X\vee Y$ 逐校写成"取优/取劣"，并立刻证明结果是双射（否则不是匹配）。
2. 用阻塞对反证封闭性：阻塞对的两条边中必有一条来自 $X$ 或 $Y$，把矛盾传回原稳定匹配。
3. $\vee$ 用对偶：交换两侧，或引用"学生最优匹配存在且稳定"。
4. 分配律固定一所学校，把三个伴侣按该校偏好排序，化成 $\max/\min$ 的分配律。
5. 计数题先算小 $n$ 的最大值（$n=2$ 为 2，$n=3$ 为 3），再用链长/乘积给下界。
6. 若题目只要"排除 15"，写"链长 $\le\binom{n}{2}+1=11$"与"乘积至少 7 个 agent"两段即可。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "the pair $s_2-t_2$ exists in $X$ or in $Y$" | 任何匹配都完整覆盖 | 只用一条边就能把矛盾传回 |
| "$t_1$ is the best between its partner in $X$ and ..." | $\wedge$ 逐校取优 | 取劣会把不等式方向弄反 |
| "student-pessimal" | $\wedge$ 与 $\vee$ 在学生侧对偶 | 直接证 $\vee$ 会重复一遍同样的反证 |
| "element-wise max and min" | 每所学校独立比较 | 全局比较会丢失匹配结构 |
| "$n(n-1)/2$ rotations" | 轮换由无序对标记 | 用 $n!$ 会松到没有信息 |
| "3 and 5 ... 3 and 4 agents" | 小 $n$ 的最大稳定匹配数 | 直接构造 15 个匹配做不到 |

> **验证**：`_final_work/verify/ch14-matching.py` 的 `check_142()` 在 $n=4$ 钻石实例上穷举全部 $4\times 4$ 对 $(X,Y)$ 验证 $\wedge/\vee$ 封闭，穷举全部 $4^3=64$ 组 $(X,Y,Z)$ 验证分配律，并在五个稳定匹配的 $n=4$ 例子上验证全部 $5\times 5$ 对的封闭性，最后穷举 $n=3$ 的全部 46656 组偏好统计 $|M|$ 只取 1、2、3；输出 `[ok] 14.2 闭包: ... 全部 16 对 ...`、`[ok] 14.2 分配律: ... 全部 64 组 ...`、`[ok] 14.2 五元格: ... 全部 25 对 ...`、`[ok] 14.2 计数: ... |M| 只取 1,2,3 ...；n=4 例子 |M|=5`、`[ok] 14.2 界: ...`。复算命令同上。

### 易错点

1. 把 $\wedge$ 与 $\vee$ 的方向写反：题面定义"学校取更优"为 $\wedge$，取更劣为 $\vee$；方向反了，(a) 的传染方向与 (b) 的 max/min 会全部对不上。
2. 忘记先证"逐校取优仍是双射"：两个学校可能抢同一个学生，这一步是 (a) 的隐藏前提。
3. 只证 $X\wedge Y$ 稳定，不证 $X\vee Y$：两问共 8 分，通常各 4 分。
4. 分配律只对"数值"验证：要说明每所学校独立，$\wedge/\vee$ 不跨学校耦合。
5. 把 $|M|=15$ 直接当成"链长 15"：还可能是乘积，必须两段都排除。
6. 用 $n=3$ 的最大值 3 外推 $n=5$ 的最大值 15：$n=4$ 的例子已经可以到 5（已知最大值是 10），外推没有依据。

### 变体

- $n=2$：$M$ 是两个元素的链，$\wedge$ 与 $\vee$ 退化为取一端。
- $n=3$：最大 3 个稳定匹配，链或"V"形；用本节例 2 的 $3\times 3$ 表可直接手算。
- $n=4$：最大 10，四元素钻石是本节例；五个稳定匹配的例子见本节解题步骤的偏好表。
- 只考 (a)：把"封闭"改成"$X\wedge Y$ 是稳定匹配且是 $X,Y$ 的下确界"。
- 只考 (c)：把 15 换成 7 或 11，链长论证仍然够用；换成 12 则要重新算。
- 与 14.1 合流：GS 的两个端点分别是格的最大元与最小元，见题型 14.1 的"补全 4"。

---

## 题型 14.3 Hall 定理

### 识别特征

- 题干给两个把同一集合分成 $n$ 个 $k$ 元块的划分，要求选 $n$ 个代表，使每个块恰有一个。
- 或直接问"二部图有完美匹配的充要条件"，出现 neighborhood、$|N(S)|\ge|S|$、$k$-regular。
- 证明通常两步：建图 + 引用 Hall（或 $k$-正则）。

### 原题

> **来源**：2022F Q5（12 分）· PDF p3

> 5. (12 points) Let $k,n$ be positive integers and let $A=\{1,2,\ldots,kn\}$. Suppose $\{B_1,B_2,\ldots,B_n\}$ and $\{C_1,C_2,\ldots,C_n\}$ are both partitions of $A$ into $n$ sets of size $k$. Show that there exists a set $T$ of size $n$ such that for all $i=1,\ldots,n$, it holds that
>
> $$|T\cap B_i|=|T\cap C_i|=1.$$

### 官方答案

> **Solution:**
>
> Construct a bipartite graph $G=(V,W;E)$ as follows. The set $V$ is formed by $n$ vertices corresponding to $B_1,\ldots,B_n$, and the set $W$ is formed by $n$ vertices corresponding to $C_1,\ldots,C_n$. To construct the set $E$, we note that for each $j\in A$, there exist unique $s,t\in\{1,\ldots,n\}$ such that $j\in B_s$ and $j\in C_t$. Put the edge corresponding to $B_s,C_t$ in the set $E$, and the label edge by $j$.
>
> Observe that any perfect matching in $G$ results in a set $T$ satisfying the required property. Indeed, we can simply take $T$ to be the set of the labels of the edges in a perfect matching. So it suffices to show there exists a perfect matching in $G$.
>
> Note that $G$ is $k$-regular bipartite graph as $|B_i|=|C_i|=k$ for all $i=1,\ldots,n$. Since every $k$-regular bipartite graph has a perfect matching, there is a perfect matching in $G$. (Alternatively, you may use Hall's theorem to show there exists a perfect matching in $G$.)

> **补全**：官方把"$k$-正则"当成已知定理。两个细节要补：第一，若 $B_s$ 与 $C_t$ 共享多个元素，图里应放多条平行边（每个元素一条），否则度数会小于 $k$；第二，"$k$-正则二部图有完美匹配"本身要用 Hall 证。以下补出这两点。

**补全 1：重边约定**。把每个 $j\in A$ 变成一条边 $B_sC_t$ 并标号 $j$。若两个块共享多个元素，就得到多条平行边。此时 $B_s$ 的度数恰好是 $|B_s|=k$（每个元素贡献一条边），$C_t$ 的度数也是 $k$，图是 $k$-正则多重图。若硬压成简单图，度数只等于"命中的不同 $C_t$ 数"，可能小于 $k$：取 $n=2,k=2$、$B_1=\{1,2\},B_2=\{3,4\},C_1=\{1,2\},C_2=\{3,4\}$，简单图中 $B_1$ 只邻接 $C_1$，度数为 1 而非 2。官方答案的"edge corresponding to $B_s,C_t$ ... label edge by $j$"已经把重边写进去了，只是没有明说。

**补全 2：$k$-正则 $\Rightarrow$ Hall**。对任意 $S\subseteq V$，数从 $S$ 出发的边：每条边贡献 1，共 $k|S|$ 条；这些边的另一端全在 $N(S)$ 中，而每个 $N(S)$ 中的顶点至多接收 $k$ 条，所以 $k|S|\le k|N(S)|$，即 $|S|\le|N(S)|$（$k>0$）。Hall 条件成立，完美匹配存在。这个"数边两次"的论证只有两行，比引用定理更稳。

**补全 3：Hall 的另一个方向（必要性）**。若完美匹配存在，则 $S$ 中每个顶点配到 $N(S)$ 中不同的顶点，匹配给出单射 $S\to N(S)$，所以 $|N(S)|\ge|S|$。这一步是定义级的，不能省。

**补全 4：Hall 的充分性（增广路）**。设 $M$ 是最大匹配但不是完美匹配，取未匹配的 $x_0\in X$。令 $S$ 为所有能由 $M$-交替路从 $x_0$ 到达的 $X$ 顶点。若存在 $y\in N(S)$ 未匹配，则 $x_0\to\cdots\to y$ 是一条增广路，可把匹配数加 1，与最大性矛盾；所以 $N(S)$ 中每个顶点都已匹配，且其伴侣在 $S$ 中（否则交替路还能延伸）。于是 $N(S)$ 与 $S\setminus\{x_0\}$ 一一对应，$|N(S)|=|S|-1<|S|$，违反 Hall。故最大匹配必为完美匹配。

**补全 5：增广路为什么终止**。每次沿增广路翻转，匹配数严格加 1，最多 $n$ 次；每次找增广路是有限搜索（$O(|E|)$），所以算法终止并给出完美匹配。GS 是"带偏好的构造性存在证明"，Hall 是"无偏好二部图的判定定理"，两者都给出完美匹配，但 GS 多要求稳定，Hall 不要求。

**Hall 定理的完整写法**（考场模板）：

> 定理：二部图 $G=(X,Y;E)$ 有完美匹配，当且仅当对每个 $S\subseteq X$ 都有 $|N(S)|\ge|S|$。

必要性三行：完美匹配把 $S$ 中每个顶点映到 $N(S)$ 中不同顶点，给出单射，故 $|S|\le|N(S)|$。

充分性五步：(1) 取最大匹配 $M$；(2) 若 $M$ 不完美，取未匹配的 $x_0\in X$；(3) 令 $S$ 为所有能由 $M$-交替路从 $x_0$ 到达的 $X$ 顶点；(4) 若 $N(S)$ 有未匹配点，则存在增广路，与最大性矛盾；故 $N(S)$ 全匹配，且伴侣都在 $S\setminus\{x_0\}$ 中；(5) 于是 $|N(S)|=|S|-1<|S|$，违反 Hall。

**Hall 失败的反例**：$X=\{x_1,x_2,x_3\}$，$Y=\{y_1,y_2\}$，$E$ 取所有边。$S=X$ 时 $N(S)=Y$，$|N(S)|=2<3=|S|$，无完美匹配（$|Y|<|X|$ 已经说明）。更隐蔽的反例是 $|X|=|Y|=3$ 但 $N(\{x_1,x_2\})=\{y_1\}$：两条边挤在一个邻点上，Hall 在 $S=\{x_1,x_2\}$ 处失败。

**例（$n=2,k=2$）**：$A=\{1,2,3,4\}$，$B_1=\{1,2\},B_2=\{3,4\}$，$C_1=\{1,2\},C_2=\{3,4\}$。二部图有平行边 $B_1C_1$（标 1、2）与 $B_2C_2$（标 3、4），完美匹配取 $B_1C_1,B_2C_2$，$T=\{1,3\}$ 或 $\{1,4\}$ 或 $\{2,3\}$ 或 $\{2,4\}$，每个都满足 $|T\cap B_i|=|T\cap C_i|=1$。这说明 $T$ 一般不唯一，题目只要求存在。

### 解题步骤

1. 建二部图：左 $B_i$，右 $C_j$，每个元素 $x$ 一条边，标号 $x$。
2. 说明完美匹配 $\Rightarrow$ 代表集：匹配边标号互不相同（每个元素只出现一次），取标号集 $T$。
3. 说明图是 $k$-正则（按重边计），或直接对任意 $S$ 数边。
4. 数边：$k|S|=\sum_{v\in S}\deg(v)\le k|N(S)|$，得 Hall。
5. 引用 Hall 得完美匹配，收尾。
6. 若题目要求自含证明，再补必要性（单射）与充分性（增广路）各三行。

**GS 与 Hall 的分工**。两道题都用二部图，但问的东西不同：

| | 14.1 GS | 14.3 Hall |
|---|---|---|
| 输入 | 两侧都带严格偏好 | 只给边，无偏好 |
| 要的输出 | 一个稳定匹配 | 判定完美匹配是否存在 |
| 方法 | 逐轮提议 + 拒绝 | 最大匹配 + 增广路，或数边 |
| 复杂性 | $O(n^2)$ 提议 | 判定可用增广路，构造也可 $O(n^3)$ |
| 存在性 | 构造性证明 | 判定性证明 |

两者都不是"随便配"：GS 保证稳定（无阻塞对），Hall 保证覆盖（每个左点都配上）。同一张二部图可以既有完美匹配又有多个稳定匹配；稳定匹配是在完美匹配里再挑"无阻塞对"的那些。反过来，稳定匹配问题把边权换成了偏好，Hall 条件不再够用——两个稳定匹配之间的比较要靠格论（14.2）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "for each $j\in A$ ... put the edge" | 每个元素一条边，允许重边 | 压成简单图会丢度数 |
| "take $T$ to be the set of labels" | 匹配边不共端点 $\Rightarrow$ 标号不重复 | 直接选元素无法保证每块一个 |
| "$G$ is $k$-regular" | 每块 $k$ 个元素，每个元素一条边 | 用"平均度"说不清 |
| "every $k$-regular bipartite graph has a perfect matching" | 数边 + Hall | 直接构造匹配要处理重边与交叉 |
| "alternatively, Hall" | 两条路等价 | 考场上选一条写透即可 |

> **验证**：`_final_work/verify/ch14-matching.py` 的 `check_143()` 穷举 $n=3$ 的全部 512 个二部图，验证 Hall 条件与完美匹配存在等价（反例 0 个），并单独复算 $B_1=\{1,2\},B_2=\{3,4\},C_1=\{1,2\},C_2=\{3,4\}$ 的简单图度数为 $(1,1)$、重边版本为 2-正则；输出 `[ok] 14.3 Hall: ... 反例 0 个` 与 `[ok] 14.3 正则: ...`。复算命令同上。

### 易错点

1. 把重边压掉：压成简单图后 $k$-正则不成立，整个证明失效。
2. Hall 的方向写反：条件是 $|N(S)|\ge|S|$，不是 $\le$。
3. 忘记 $S=\varnothing$：空集自动满足，真正要证的是非空子集；写"严格大于"时尤其要小心。
4. 增广路的起点选在 $Y$ 侧：应从"未匹配的 $X$ 顶点"出发，否则 $S$ 的定义对不上。
5. 把"$k$-正则"当结论：它本身要用 Hall 证，不能循环引用。
6. 认为 $T$ 唯一：同一完美匹配的标号集可能不唯一（平行边），题目只要存在。

### 变体

- 2024F Q5：把"两个划分"换成"紧集与 matching-covered"，本质仍是 Hall，见题型 14.4。
- 拉丁方/数独：每行每列各取一个符号，是 $k$-正则二部图匹配的标准应用。
- König 边着色：$k$-正则二部图可分解为 $k$ 个完美匹配，用归纳法逐次删去一个完美匹配。
- 不完全二部图：Hall 条件失败时，取违反的 $S$ 即为"紧集"，可构造反例。
- 稳定匹配版：把"任意完美匹配"换成"稳定匹配"，就是 14.1 的 GS。

---

## 题型 14.4 匹配覆盖与紧集

### 识别特征

- 题干先定义完美匹配、邻域 $N(S)$、紧集（$|N(S)|=|S|$）、matching-covered（每条边属于某个完美匹配）。
- 要求证"matching-covered $\iff$ 没有非空真紧集"，或它的某个方向。
- 图是连通简单二部图，且已知有完美匹配；这三个条件缺一不可。

### 原题

> **来源**：2024F Q5（12 分）· PDF p3–p4

> 5. (12 points) For a simple bipartite graph $G=(X,Y;E)$ with $|X|=|Y|$, define a perfect matching which is a matching with $|X|$ edges. Denote the neighborhood set of $S\subseteq X$ as $N(S)$ which contains all adjacent vertices of vertices in $S$. A subset $S$ of $X$ is said to be tight if $|N(S)|=|S|$. A nonempty connected graph is matching-covered if every edge belongs to some perfect matching.
>
> Let $G=(X,Y;E)$ be a connected simple bipartite graph where a perfect matching exists. Show that $G$ is matching-covered if and only if $X$ has no nonempty proper tight subsets.

### 官方答案

> **Solution:**
>
> We prove the necessity by contradiction. If $X$ has a nonempty proper tight subset, we specify $S\subseteq X$ with $|S|=|N(S)|$ to be a proper tight subset. If there is no vertex in $N(S)$ adjacent to vertices in $X\setminus S$, $G$ will be disconnected. Therefore there is a vertex $v_0\in N(S)$ adjacent to some vertex $u_0\in X\setminus S$. Now the edge $\{v_0,u_0\}$ cannot appear in any perfect matching of $G$, because all vertices in $N(S)$ must be matched to vertices in $S$. Then $G$ is not matching-covered.
>
> For the sufficiency, assume $\forall S\subset X$, $|N(S)|>|S|$. For an arbitrary edge $e=\{x,y\}$, $x\in X$, $y\in Y$, we consider the subgraph induced by removing $x$ and $y$. For $S\subseteq X\setminus\{x\}$ with $y\in N(S)$, since $|N(S)|>|S|$, we have $|N(S)\setminus\{y\}|\ge|S|$. For $S\subseteq X\setminus\{x\}$ without $y\in N(S)$, $|N(S)|>|S|$. By Hall's theorem, there is a perfect matching $M'$ in this subgraph, where $M'\cup\{e\}$ is a perfect matching in $G$. Therefore for an arbitrary edge, $G$ has a perfect matching that contains it, which means $G$ is matching-covered.

> **补全**：官方充分性写"$\forall S\subset X$，$|N(S)|>|S|$"，但 $S=\varnothing$ 时 $|N(\varnothing)|=0=|\varnothing|$，严格大于不成立；应读作"所有非空真子集"。这是量词笔误，不影响结论。官方最后一行用 $M$ 表示 $G-\{x,y\}$ 的完美匹配，再加回 $e$；本节为区分记作 $M'$，不是笔误。以下把两处补清，并补出必要性里"$v_0$ 为什么存在"。

**必要性补全**。设 $S$ 是非空真紧集。若 $N(S)$ 中每个顶点都不邻接 $X\setminus S$，则 $S\cup N(S)$ 与其余顶点之间没有边；它非空、真（因为 $S$ 真且 $N(S)$ 非空），与 $G$ 连通矛盾。所以存在 $v_0\in N(S)$ 邻接某个 $u_0\in X\setminus S$。考虑任意完美匹配 $M$：$S$ 的每个顶点都要配到 $N(S)$ 中，共 $|S|$ 条边；而 $|N(S)|=|S|$，所以 $N(S)$ 全部被 $S$ 占用，$v_0$ 只能配给 $S$ 中的顶点，不可能配 $u_0$。于是边 $v_0u_0$ 不属于任何完美匹配，$G$ 不是 matching-covered。

**充分性补全**。设每个非空真 $S$ 都有 $|N(S)|>|S|$。任取边 $e=\{x,y\}$，在 $G-\{x,y\}$ 上用 Hall。对 $S\subseteq X\setminus\{x\}$：若 $y\in N(S)$，则 $N_{G-\{x,y\}}(S)=N(S)\setminus\{y\}$，由 $|N(S)|>|S|$ 得 $|N(S)|\ge|S|+1$，故 $|N(S)\setminus\{y\}|\ge|S|$；若 $y\notin N(S)$，则 $N_{G-\{x,y\}}(S)=N(S)$，仍有 $|N(S)|>|S|$。两种情况都满足 Hall，故 $G-\{x,y\}$ 有完美匹配 $M'$，$M'\cup\{e\}$ 就是 $G$ 的含 $e$ 的完美匹配。

**小例子（紧集判定）**：

| 图 | 完美匹配 | 紧集 | matching-covered |
|---|---|---|---|
| $C_4$ | 有（2 个） | 无真紧集 | 是 |
| $P_4$：$x_1y_1,x_2y_1,x_2y_2$ | 有（唯一：$x_1y_1,x_2y_2$） | $\{x_1\}$ | 否（$x_2y_1$ 不在任何完美匹配里） |
| 两个不相交的 $C_4$ | 有 | $\{x_1,x_2\}$（第一个 $C_4$ 的左侧） | 是（每条边在各自 $C_4$ 的完美匹配里） |
| 两个不相交的三角形 | 无（奇圈） | 无定义（非二部） | 否 |

**紧集就是 Hall 取等号的地方**。Hall 条件 $|N(S)|\ge|S|$ 在 $S$ 上取等号，就称 $S$ 紧。所以"没有非空真紧集"等价于"每个非空真子集都严格扩张"；matching-covered 的图在 Hall 意义下"处处严格"。$C_4$ 的四个子集可以逐一核对：

| $S$ | $N(S)$ | $\lvert N(S)\rvert-\lvert S\rvert$ | 紧？ |
|---|---|---|---|
| $\varnothing$ | $\varnothing$ | $0$ | 空集，不算 |
| $\{x_1\}$ | $\{y_1,y_2\}$ | $1$ | 否 |
| $\{x_2\}$ | $\{y_1,y_2\}$ | $1$ | 否 |
| $\{x_1,x_2\}$ | $\{y_1,y_2\}$ | $0$ | 是，但不是真子集 |

$P_4$（$x_1y_1,x_2y_1,x_2y_2$）的 $\{x_1\}$ 邻域只有 $\{y_1\}$，差为 $0$，是真紧集；对应的边 $x_2y_1$ 不在唯一完美匹配 $x_1y_1,x_2y_2$ 中。这张表就是必要性的具体化。

第三行说明"连通"不能丢：两个 $C_4$ 不连通，存在真紧集却仍 matching-covered。第四行说明"二部"不能丢：奇圈连 $X,Y$ 的划分都不存在。

### 解题步骤

1. 必要性：取非空真紧集 $S$，由连通性找 $v_0\in N(S)$ 邻接 $u_0\notin S$。
2. 说明 $N(S)$ 被 $S$ 占满：完美匹配给 $S$ 的 $|S|$ 条边全落在 $N(S)$，而 $|N(S)|=|S|$。
3. 断言 $v_0u_0$ 不在任何完美匹配中，故非 matching-covered。
4. 充分性：任取边 $e=\{x,y\}$，删去 $x,y$。
5. 对 $S\subseteq X\setminus\{x\}$ 分"$y\in N(S)$"与"$y\notin N(S)$"两类，分别验证 Hall。
6. 用 Hall 得 $G-\{x,y\}$ 的完美匹配 $M'$，加回 $e$。
7. 收尾：每条边都在某个完美匹配里，即 matching-covered。

**考场写法**。这道题分两段，不要混。第一段只证必要性：设 $S$ 是真紧集，用连通性取 $v_0$，用紧集等号说明 $N(S)$ 被 $S$ 占满，断言 $v_0u_0$ 不属于任何完美匹配。第二段只证充分性：设没有真紧集，任取边 $e$，删点，对 $S\subseteq X\setminus\{x\}$ 分两类验证 Hall，最后 $M'\cup\{e\}$。两段各自独立；第一段里不要用"Hall 严格扩张"，那是充分性的假设。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "If there is no vertex in $N(S)$ adjacent to $X\setminus S$, $G$ will be disconnected" | 连通性保证 $v_0$ 存在 | 没有连通性，$v_0u_0$ 可能不存在 |
| "all vertices in $N(S)$ must be matched to $S$" | 紧集的等号 + 完美匹配 | 不等号时会有富余，边可以出去 |
| "removing $x$ and $y$" | 要把 $e$ 强行放进匹配 | 不删点直接加 $e$ 会撞端点 |
| "$|N(S)\setminus\{y\}|\ge|S|$" | $|N(S)|>|S|$ 的整数版本 | 用 $\ge$ 会把 $+1$ 丢掉 |
| "$M\cup\{e\}$" | 删点后的匹配加回 $e$ | 官方用 $M$ 指 $G-\{x,y\}$ 的匹配，本节记作 $M'$，只是记号不同 |

> **验证**：`_final_work/verify/ch14-matching.py` 的 `check_144()` 穷举 $n=3$ 的全部 512 个二部图，在 196 个连通且有完美匹配的图上验证"matching-covered $\iff$ 无真非空紧集"，并单独复算 $C_4$、$P_4$、两个不相交 $C_4$；输出 `[ok] 14.4 紧集: ... 196 个 ... 等价` 与 `[ok] 14.4 小图: ...`。复算命令同上。

### 易错点

1. 把紧集定义在 $Y$ 上：题面定义在 $X$ 的子集上，换边要重新陈述。
2. 忘记"proper"：$S=X$ 时 $|N(X)|=|X|$ 恒成立，若允许 $X$ 本身，任何有完美匹配的图都"有紧集"，定理变成废话。
3. 忘记"连通"：两个 $C_4$ 是反例；证明里 $v_0$ 的存在性完全依赖连通。
4. 必要性不说明"$N(S)$ 被占满"：这是 $|N(S)|=|S|$ 与完美匹配共同推出的，不能一句带过。
5. 充分性直接对 $G$ 用 Hall：要证的是"含任意给定边"的完美匹配，必须删去该边两个端点。
6. 把 matching-covered 与"有完美匹配"混同：前者要求每条边都能被某个完美匹配覆盖，强得多。

### 变体

- 只考必要性：给一个具体的紧集，要求找一条不属于任何完美匹配的边。
- 只考充分性：把"任意边"换成"指定边"，删点后用 Hall。
- 2022F Q5：连通的 $k$-正则二部图是"无真紧集"的特例（每个真子集都严格扩张），见题型 14.3。
- 把 $X,Y$ 大小不等：完美匹配不存在，紧集定义要改成 $|N(S)|<|S|$ 的"亏集"。
- 与 Dulmage–Mendelsohn 分解合流：紧集对应分解出的"不可约块"，超出本课。

---

## 题型 14.5 Tutte 矩阵与完美匹配

### 识别特征

- 题干先回忆 Leibniz 行列式，再给二部图 $G=(V,W;E)$ 与变量矩阵 $M$。
- 要求证"完美匹配 $\iff$ $\det(M)$ 不是零多项式"，再描述随机赋值判定。
- 关键是把每个置换的单项式与完美匹配一一对应；变量互不相同，所以不同置换的单项式不会合并。

### 原题

> **来源**：2023F Q6（16 分）· PDF p4–p5

> 6. (16 points) We first recall the definition of the determinant $\det(Z)$ of a matrix $Z\in\mathbb{R}^{n\times n}$, $n\in\mathbb{Z}^+$. Let the $i$-th row $j$-th column element of $Z$ be $z_{ij}$. A permutation of the set $\{1,2,\ldots,n\}$ is a function $\sigma$ that reorders this set of integers. The value in the $i$-th position after the reordering $\sigma$ is denoted by $\sigma_i$. The set of all such permutations of $\{1,2,\ldots,n\}$ is denoted as $S_n$. The signature $\operatorname{sgn}(\sigma)$ is $+1$ if the permutation can be obtained with an even number of exchanges of two entries, and $-1$ otherwise. The determinant is then
>
> $$\det(Z)=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)z_{1,\sigma_1}\cdots z_{n,\sigma_n}.$$
>
> This definition is known as the Leibniz formula for matrix determinants.
>
> Let $G=(V,W;E)$ be a simple bipartite graph with two partitions $|V|=|W|$ of the same size. Denote $n=|V|$ and assume $n\ge 2$. Denote $V=\{v_1,\ldots,v_n\}$, $W=\{w_1,\ldots,w_n\}$.
>
> In the lectures, we introduced polynomial generating functions for sequences. In this question, we discuss one algebraic view of bipartite graphs using multivariate polynomial functions. From $G$ we construct a matrix $M\in\mathbb{R}^{n\times n}$. If $w_iv_j\in E$, the $i$-th row $j$-th column element of $M$ is the variable $x_{ij}$. If $w_iv_j\notin E$, the $i$-th row $j$-th column element of $M$ is $0$. The determinant $\det(M)$ of $M$ is then a multivariate polynomial of variables $x_{ij}$, $1\le i,j\le n$.
>
> An example is the graph with $n=2$ vertices for each partition and edge set $E=\{v_1w_1,v_1w_2,v_2w_2\}$. Then $M=\begin{pmatrix}x_{11}&x_{12}\\0&x_{22}\end{pmatrix}$, and $\det(M)=x_{11}x_{22}$. In this example, $x_{11}x_{22}$ is not the zero polynomial and $G$ has a perfect matching.
>
> (a) (8 points) Show that $G$ has a perfect matching if and only if $\det(M)$ is not the zero polynomial.
>
> (b) (8 points) Given a polynomial, it is algorithmically hard to tell if the polynomial is the zero polynomial. But a zero polynomial must be evaluated as zero for any input $x_{ij}$, $1\le i,j\le n$. Based on this fact, one could strategically and sequentially find values $x_{ij}$, $1\le i,j\le n$, so a nonzero polynomial will be eventually evaluated as a nonzero value for some input with high probability. You may use this result without elaboration and without proof.
>
> Describe a procedure that given $G$ as the input, determines if $G$ has a perfect matching with high probability.

### 官方答案

> **Solution:**
>
> (a) Because $\det(M)$ contains only order-$n$ terms, $\det(M)\neq 0$ is equivalent to having at least one order-$n$ term in the polynomial expression. Let this term be $\operatorname{sgn}(\sigma)z_{1,\sigma_1}\cdots z_{n,\sigma_n}$. It is then equivalent to having edges $v_1w_{\sigma_1},\ldots,v_nw_{\sigma_n}\in E$, which by definition is a perfect matching.
>
> (b) Given a graph $G$, one could treat $\det(M)$ as a black-box polynomial that given the input $x_{ij}$, $1\le i,j\le n$ outputs the numerical realization of $\det(M)$. One could then test with high probability whether $\det(M)\neq 0$, which concludes with high probability whether $G$ has a perfect matching.

> **勘误**：PDF 文本把示例矩阵抽成一行 "$M=(x_{11}\ x_{12}\ x_{22})$"，丢掉了一行；页面图 p4 显示的是 $2\times 2$ 矩阵 $\begin{pmatrix}x_{11}&x_{12}\\0&x_{22}\end{pmatrix}$。以页面图为准，本节已复原。题干说"若 $w_iv_j\in E$，第 $i$ 行第 $j$ 列为 $x_{ij}$"，行对应 $w_i$、列对应 $v_j$；示例中 $w_1v_1,w_1v_2,w_2v_2\in E$，正好得到上述矩阵，两者一致，不存在转置错误。官方 (a) 把单项式写成 $z_{1,\sigma_1}\cdots$，指的是 $M$ 的元素，符号混用了 $z$ 与 $x$，按上下文读即可。

> **补全**：官方 (a) 的"$\det(M)\neq 0$ 等价于至少有一个 $n$ 阶项"要说明两件事：每个非零项的次数恰为 $n$；不同置换给出的单项式互不相同，因此不会互相抵消。官方 (b) 只说了"可以测"，没有给误差与重复次数。以下补出。

**补全 1：非零项与完美匹配一一对应**。$\det(M)$ 的每一项取自"每行一个、每列一个"的 $n$ 个元素之积，次数恰为 $n$；若某项非零，则对每个 $i$ 都有 $M_{i,\sigma_i}=x_{i,\sigma_i}\ne 0$，即 $w_iv_{\sigma_i}\in E$，这正是完美匹配 $\{w_iv_{\sigma_i}\}$。反过来，任一完美匹配给出置换 $\sigma$，对应项非零。不同 $\sigma$ 的单项式含不同的变量集合（每行每列各一个），所以不会合并或抵消；$\operatorname{sgn}(\sigma)$ 只影响系数 $\pm1$。

**补全 2：随机判定的单边误差**。随机给每个 $x_{ij}$ 取一个值（例如从 $\{1,\ldots,N\}$ 或有限域 $\mathbb{F}_p$ 中均匀取），计算数值 $\det(M)$。若数值非零，则多项式必非零，答"有完美匹配"必对；若多项式恒为零，数值必为零，答"没有"必对。唯一出错的情形是"多项式非零但代入恰为 0"，这是假阴性。Schwartz–Zippel 引理给出：关于 $n^2$ 个变量、总次数至多 $n$ 的非零多项式在 $S^{n^2}$ 上随机取值，取到零的概率至多 $n/|S|$。取 $|S|=2n$ 时错误率至多 $1/2$，重复 $k$ 次独立取值可降到 $2^{-k}$。

**补全 3：复杂度**。每次取值后算一个 $n\times n$ 数值行列式，用高斯消元 $O(n^3)$；重复常数次仍是 $O(n^3)$，比枚举 $n!$ 个置换快得多。考试只要求描述"随机赋值 + 黑箱求值 + 非零则接受"，不要求误差证明。

**例（$n=2$）**：$E=\{v_1w_1,v_1w_2,v_2w_2\}$，$M=\begin{pmatrix}x_{11}&x_{12}\\0&x_{22}\end{pmatrix}$。两个置换：$\sigma=\mathrm{id}$ 给 $+x_{11}x_{22}$，$\sigma=(12)$ 给 $-x_{12}\cdot0=0$，所以 $\det=x_{11}x_{22}$，对应唯一完美匹配 $\{v_1w_1,v_2w_2\}$。

**例（$n=3$ 六边形）**：边为 $v_1w_1,v_1w_2,v_2w_2,v_2w_3,v_3w_3,v_3w_1$。六个置换中只有两个每行每列都踩到边：$\sigma=\mathrm{id}$ 给 $+x_{11}x_{22}x_{33}$，$\sigma=(1\to2,2\to3,3\to1)$ 给 $+x_{12}x_{23}x_{31}$；其余四项含 0。故 $\det=x_{11}x_{22}x_{33}+x_{12}x_{23}x_{31}$，恰有两个完美匹配。

**$K_{3,3}$ 的六个置换**（每行一个完美匹配）：

| $\sigma$ | $\operatorname{sgn}(\sigma)$ | 单项式 |
|---|---|---|
| $(1)(2)(3)$ | $+1$ | $x_{11}x_{22}x_{33}$ |
| $(12)(3)$ | $-1$ | $x_{12}x_{21}x_{33}$ |
| $(13)(2)$ | $-1$ | $x_{13}x_{22}x_{31}$ |
| $(1)(23)$ | $-1$ | $x_{11}x_{23}x_{32}$ |
| $(123)$ | $+1$ | $x_{12}x_{23}x_{31}$ |
| $(132)$ | $+1$ | $x_{13}x_{21}x_{32}$ |

六个单项式互不相同，$\det$ 是"三正三负"的六项和；每一项对应一个完美匹配，项数等于匹配数。

**随机赋值的数值演示**。取 $n=2$ 的矩阵 $\begin{pmatrix}x_{11}&x_{12}\\0&x_{22}\end{pmatrix}$，赋 $x_{11}=2,x_{12}=3,x_{22}=5$，得 $\det=10\ne0$，判"有完美匹配"，正确。若赋 $x_{11}=0,x_{12}=3,x_{22}=5$，得 $\det=0$，判"没有"，但图确实有完美匹配——这就是假阴性。随机化的作用是把"恰好取到零点"的概率压小；换一组随机值（如 $x_{11}=7$）又会得到非零。

**例（$n=3$ 完全二部图）**：上表已经列出 $K_{3,3}$ 的全部六项；六个置换全非零，三个偶置换取 $+$、三个奇置换取 $-$，对应 $3!=6$ 个完美匹配。项数等于匹配数，没有重复单项式。若图少一条边，含该边的置换项整项消失，其余项仍可能使 $\det$ 非零——这正是"非零多项式"的含义。

### 解题步骤

1. 写出 $\det(M)$ 的 Leibniz 展开，指出每项是"每行每列各一个"的 $n$ 个元素之积。
2. 正向：完美匹配 $\Rightarrow$ 取 $\sigma(i)=$ 匹配中 $w_i$ 所配的 $v_j$，该项系数 $\pm1$、单项式非零，故 $\det\not\equiv 0$。
3. 反向：$\det\not\equiv 0$ $\Rightarrow$ 存在非零项 $\Rightarrow$ 每个因子都是变量 $x_{i,\sigma_i}$ $\Rightarrow$ 对应边全在 $E$ 中 $\Rightarrow$ 完美匹配。
4. 强调"不同 $\sigma$ 的单项式不同"，排除"非零项互相抵消"。
5. (b) 写算法：随机取 $x_{ij}$，算数值 $\det$，非零输出"有"，零输出"没有"；可重复。
6. 写误差：非零多项式被误判为零的概率 $\le n/|S|$，重复 $k$ 次降到 $(n/|S|)^k$。
7. 写复杂度：每次 $O(n^3)$。

**随机化为什么可行**。固定一个非零多项式 $f=\det(M)$，它关于 $n^2$ 个变量总次数至多 $n$。Schwartz–Zippel 引理说：从大小 $p$ 的集合里独立均匀地取每个变量，$f$ 取零的概率至多 $\deg f/p\le n/p$。所以"一次随机赋值判错"的概率很小，重复 $k$ 次仍全错的概率至多 $(n/p)^k$。反过来，$f\equiv0$ 时任何赋值都得零，算法必然答"没有"——错误只可能发生在"有匹配却判没有"这一侧，这叫单边错误（one-sided error）。

**为什么不能直接展开**。Leibniz 展开有 $n!$ 项，$n=20$ 时 $20!\approx2.4\times10^{18}$，逐项枚举不可行；随机化把"枚举项"换成"$O(n^3)$ 求一次数值行列式"，代价是多了一个可控的假阴性概率。这就是 (b) 小问存在的意义：它不仅给出判定方法，还把"多项式时间"落到了 $O(n^3)$ 一次求值上。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| "contains only order-$n$ terms" | 每行每列各取一个，共 $n$ 个因子 | 低阶项不存在，别把 $0$ 元素当项 |
| "at least one order-$n$ term" | 多项式非零 $\iff$ 有非零单项式 | 数值代入为零可能是巧合 |
| "edges $v_1w_{\sigma_1},\ldots$" | 置换的每个位置都要有边 | 缺一条边该项就是 0 |
| "black-box polynomial" | 只求值、不展开 | 展开有 $n!$ 项，不可行 |
| "with high probability" | 单边误差 + 重复 | 不能声称"必然正确" |

> **验证**：`_final_work/verify/ch14-matching.py` 的 `check_145()` 穷举 $n=2$ 的全部 16 个、$n=3$ 的全部 512 个二部图，用 `itertools.permutations` 展开 $\det$ 并验证"非零多项式 $\iff$ 完美匹配"；另用 `det_string` 复算 $n=2$ 示例得 $x_{11}x_{22}$、$n=3$ 六边形得 $x_{11}x_{22}x_{33}+x_{12}x_{23}x_{31}$，并做 1000 次随机赋值统计非零次数。输出 `[ok] 14.5 Tutte: ... 共 528 个 ...`、`[ok] 14.5 Leibniz: ...`、`[ok] 14.5 随机: ...`。复算命令同上。

### 易错点

1. 把 $\det(M)\neq 0$ 理解成"某个数值代入非零"：它是多项式非零，数值代入可能碰巧为零。
2. 忽略 $\operatorname{sgn}(\sigma)$：符号不影响"是否为零"，但写展开式时要保留。
3. 认为不同置换的项会合并：变量 $x_{ij}$ 互不相同，单项式不会同类项合并。
4. 随机赋值取 $0/1$：取值域太小，误差界 $n/|S|$ 没有意义；至少取 $2n$ 个值或一个大素数域。
5. 把 Tutte 矩阵与邻接矩阵混同：邻接矩阵的幂数路径，Tutte 矩阵的 $\det$ 数完美匹配。
6. 说"随机算法必对"：它只有单边保证，零结果可能是假阴性。

### 变体

- $n=2$ 手算：给边集写矩阵、展开 $\det$、指出对应匹配。
- $n=3$：六边形（2 项）与 $K_{3,3}$（6 项）是两个极端，适合考"项数 = 匹配数"。
- 一般图：Tutte 矩阵改为斜对称矩阵，Pfaffian 的平方等于 $\det$，$\det\ne0$ 仍对应完美匹配，超出本课。
- 计数版：把 $\det$ 换成 permanent，得到完美匹配的计数，但 permanent 难算。
- 与 2022F Q5 合流：Hall 给"存在性"，Tutte 给"代数判定"，两者都是完美匹配的充要条件。
