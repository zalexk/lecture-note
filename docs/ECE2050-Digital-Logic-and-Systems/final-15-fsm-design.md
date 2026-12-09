---
title: 有限状态机设计（FSM Design）
---

# 15 有限状态机（FSM）设计

> **真题分布**：F2025s Q8（15 分）· F2025f Q5（13 分）· F2026 Q5（15 分）· HW5 Q2(1)–(3) · HW5 Q3。共 3 道期末大题 43 分，另加 2 道作业题。
> **考频**：★★★★★（四卷里三卷出 FSM 设计题，且 F2025s 与 F2026 是同一道"蜗牛"题换 Mealy/Moore）。

> **一句话**：FSM 题就是把"一句英文需求"翻译成"几个状态 + 一张表 + 几个 D 触发器的 D 方程"，再画出来；Mealy 的输出来自转移边，Moore 的输出来自状态本身。

## 这个课题在考什么

- 考试只考一件事：**你能不能把一段文字需求或一张状态图，完整走完"状态定义 → 状态图 → 状态转移表 → 二进制编码 → 次态/输出方程 → 电路"这条流水线**。
- 题型固定，评分点也固定：状态定义 2–3 分、表 4–6 分、方程 3–5 分、电路 3–4 分。漏一个"未用状态检查"通常只扣 1 分，但漏一个状态直接掉 5 分以上。
- 官方答案经常"方程写对了、表填错了"（本卷 F2025f Q5 就有一行重复），所以**自己重推表**比背答案可靠。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| 给一段英文需求（蜗牛/检测器） | 自己定状态、画状态图、列表 | 6–8 分 |
| 给状态图 + 二进制编码 | 填状态转移/输出表 | 4 分 |
| 给表或给图 | 最小 SOP 次态/输出方程 | 5 分 |
| 给方程 | 画 DFF + 门级电路 | 4 分 |

## 必备知识

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 状态图（state diagram） | 圆圈=状态，箭头=转移，箭头上的标注 `输入/输出` | 15.2–15.5 每题的第一问 |
| 2 | 状态转移表（state transition table） | 列：现态 `S`、输入 `A`（或 `A B`）、次态 `S'`、输出 `Y` | 每题的中间产物，直接得分 |
| 3 | Mealy 机 | 输出写在**转移边**上：`Y = f(现态, 输入)`，与时钟无关，输入一变输出就变 | F2025s Q8、F2025f Q5、HW5 Q3 |
| 4 | Moore 机 | 输出写在**状态圈里**：`Y = f(现态)`，只在时钟沿后变 | F2026 Q5、HW5 Q2 |
| 5 | 状态编码（state encoding） | 给每个状态分配二进制码，$n$ 个状态用 $\lceil \log_2 n\rceil$ 位 | 编码后才能列真值表、写方程 |
| 6 | 未用状态（unused state） | 编码后多出来的状态（如 3 个状态用 2 位，`11` 没人用） | 方程可当 don't-care，但要检查它能不能自己回到合法状态 |
| 7 | D 触发器 | $Q^{+}=D$，次态方程直接就是 $D$ 端方程 | 写电路时 D 端接方程的输出 |
| 8 | 最小 SOP | 卡诺图圈 1，或观察法：某个次态位为 1 的所有行写出与项再化简 | 第 (2) 问的标准答案形式 |

两个最容易混的点：

1. **Mealy 还是 Moore，看输出画在哪。** 输出写在箭头上（`1/0`、`AB/1`）就是 Mealy；输出写在圆圈里（`S2/1`）就是 Moore。同一个"检测 10"的功能，两种机型的状态数不同：Mealy 只要 2 个状态，Moore 要 3 个。
2. **Moore 的输出列与输入无关。** 填 Moore 的表时，同一个现态下的两行（A=0、A=1）输出必须相同；如果不同，说明你其实画成了 Mealy。
3. **同一功能，Moore 的输出比 Mealy 晚一拍。** Mealy 的输出在第 $n$ 拍就能看到第 $n$ 个输入位的效果（组合逻辑，输入一变输出就变）；Moore 的输出只由"已经进入的状态"决定，而状态要在时钟沿后才更新，所以"最后两位是 10"要到再下一拍才表现为 $Y=1$。两种机型的状态数不同（2 vs 3），输出时序也不同，答题时不要混着写。

## 一条通式与一张归纳表

所有 FSM 设计题都走这 6 步（后面每题只讲差异）：

1. **定状态**：问自己"为了判断下一个输出，我最少需要记住过去的什么？"——把这句话写成每个状态的含义。
2. **画状态图**：从每个状态出发，对每个输入组合画一条箭头，标 `输入/输出`。
3. **列表**：行 = 状态 × 输入组合，列 = 现态、输入、次态、输出。
4. **编码**：给状态编号（`S0=00`、`S1=01`……），把表换成"Q 位 + 输入 → Q 位 + 输出"的真值表。
5. **求方程**：对每个次态位 $Q_i^{+}$ 和输出 $Y$ 各做一次最小 SOP；有未用状态时把对应行填 X。
6. **画电路 + 检查**：每个状态位一个 DFF，D 端接方程；最后把未用状态代进方程，确认它能回到合法状态。

| 看到什么 | 用哪条路 |
|---|---|
| 给一段文字需求，问"状态图/表" | 题型 15.1（先定状态含义）→ 15.2 或 15.3 |
| 题干出现 **Mealy** | 题型 15.2：输出跟输入走，状态数少 |
| 题干出现 **Moore** | 题型 15.3：输出只跟状态走，表里输出列成块相同 |
| 给状态图，问"什么类型 + 编码表 + 方程" | 题型 15.4 |
| 检测固定串且"允许重叠" | 题型 15.5：重叠靠"前缀状态"实现 |

---

## 题型 15.1 从文字描述定状态、画状态图与状态转移表

### 识别特征

- 题干是一段英文场景（蜗牛爬纸带、序列检测器、密码锁、交通灯），**不给状态图**，第一问就是"Write down the state transition and output tables"或"Give state definitions and draw the state transition diagram"。
- 关键词：`detect`、`last two bits`、`sequence`、`overlapping`、`design the FSM`。
- 通常同时给出机型（Mealy / Moore），这决定输出写在哪里。

> 看到"只给文字、不给图" → 用本节的三步定型法；定完状态后，Mealy 题跳到 15.2，Moore 题跳到 15.3。

### 原题

> **来源**：HW5 Q2(1)–(3)（p2）· 同题即 F2026 Q5 的作业版

> Q2 Alyssa P. Hacker owns a pet robotic snail with an Moore FSM brain. The snail crawls from left to right along a paper tape containing a sequence of 1's and 0's. On each clock cycle, the snail crawls to the next bit. The snail smiles when the last two bits that it has crawled over are '10'. Design the Moore FSM to compute when the snail should smile. The input A is the bit underneath the snail's antennae. The output Y is TRUE when the snail smiles.
>
> 1. Write down Moore State Transition and Output Tables.
> 2. Based on (1), write down the next state equations and output equations in minimum sum of product form.
> 3. Based on (2), draw Moore FSM Schematic.

（本题 (4)(5) 问最大时钟频率与 hold 约束，属于时序参数，见[第 10 章](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)。）

### 官方答案

HW5 未附答案。以下为推导答案（已用 Python 逐位模拟验证，见本节末）。

**State definitions**

| State | Meaning | Y |
|---|---|---|
| S0 | No useful previous 1 detected, or last bit was 0 | 0 |
| S1 | Last bit was 1 | 0 |
| S2 | Last two bits were 10 | 1 |

**Moore state transition and output table**

| Present State | A = 0 | A = 1 | Y |
|---|---|---|---|
| S0 | S0 | S1 | 0 |
| S1 | S2 | S1 | 0 |
| S2 | S0 | S1 | 1 |

**State diagram**

（用文字给出，考试时画成圆圈箭头）

- `S0 --0--> S0`，`S0 --1--> S1`
- `S1 --0--> S2`，`S1 --1--> S1`
- `S2 --0--> S0`，`S2 --1--> S1`
- 输出写在圈内：`S0/0`、`S1/0`、`S2/1`

**（2）（3）的答案**（编码与方程）：编码 `S0=00`、`S1=01`、`S2=10`，`11` 为未用状态，

$$D_1=Q_1^{+}=\overline{A}\,Q_0,\qquad D_0=Q_0^{+}=A,\qquad Y=Q_1$$

为什么这样化简、电路怎么画、未用态怎么查，见本文件「题型 15.3」——那就是同一道 HW5 Q2（= F2026 Q5）的完整推导，此处不重复。

### 解题步骤

1. **写出"输出条件"的精确含义。** 题干说"最后两位是 10 就笑"，即 $Y=1$ 当且仅当 $A_{n-1}=1$ 且 $A_n=0$（当前位是 0，上一位是 1）。
2. **问"要记住多少历史"。** 只看当前位不够（要知道上一位是不是 1），所以至少要有"上一位是 1"这个记忆 → 状态 S1。但 Moore 的输出必须在**进入**某状态后就固定，不能等看到当前输入才决定，所以还需要一个"已经看到 10"的状态 S2。
3. **给每个状态写一句人话含义**（上表）。这一步是评分点，不能只写 S0/S1/S2。
4. **逐状态逐输入画箭头。** 对每个状态问："在这个状态下又来一位 A，新的'最后两位'是什么？该去哪个状态？"
   - S0（上一位不是 1）：来 0 仍是"没有 1"→ S0；来 1 → S1。
   - S1（上一位是 1）：来 0 → 最后两位 10 → S2；来 1 → 最后两位 11，仍以 1 结尾 → S1。
   - S2（刚看过 10）：来 0 → 最后两位 00 → S0；来 1 → 最后两位 01，以 1 结尾 → S1。
5. **按"行 = 状态 × 输入"列表**，输出列只由现态决定（Moore），所以同一现态两行输出相同。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 3 个状态而不是 2 个 | Moore 输出只由状态决定，所以"刚看到 10"必须单独成为一个状态 | 用 2 个状态只能做 Mealy（输出挂在边上），见 15.2 |
| S2 --1--> S1 | 新的一位是 1，则"最后两位"= 01，仍以 1 结尾 | 不能回 S0，因为 S0 表示"上一位不是 1" |
| S2 --0--> S0 | 新的一位是 0 且上一位是 0（S2 的上一位就是 0），最后两位 00 | 不能留在 S2，否则会连续笑两拍 |
| 输出列 S0/S1 都是 0 | Moore 的 $Y$ 只查现态 | 若写成随 A 变，就变成 Mealy 了 |

**验证**：对输入串 `1 0 1 1 0 0 1 0` 逐拍推进。第 0 拍（还没吃位）在 S0；第 1–9 拍的状态依次为 `S0 → S1 → S2 → S1 → S1 → S2 → S0 → S1 → S2`，对应输出 `0 0 1 0 0 1 0 0 1`。注意 Moore 输出滞后一拍：$Y$ 在第 $n$ 拍为 1 当且仅当 $b_{n-2}b_{n-1}=10$（"10"出现在第 2、5、8 位 → $Y$ 在第 3、6、9 拍为 1）；同一输入串用 Mealy 机（15.2）在第 2、5、8 拍就出 1。脚本对长度 ≤ 7 的全部 128 个输入串与参考式 $Y_n=1 \iff b_{n-2}b_{n-1}=10$ 逐拍比对，全过（`_final_work/verify/ch15-verify.py`）。

### 易错点

- **错法**：只设 S0、S1 两个状态就写 Moore 表。→ **为什么错**：Moore 输出必须只由状态决定，"看到 10"这个事件没法用"上一位是 1"表达。→ **正确**：加 S2。
- **错法**：S2 收到 1 时回到 S0。→ **为什么错**：最后两位变成 01，最后一位是 1，应该进 S1，否则下一拍遇到 0 就漏检。→ **正确**：`S2 --1--> S1`。
- **错法**：输出列写成 `S0:0, S1:0, S2:1` 却在 S1 行写 A=0 时 Y=1。→ **为什么错**：Moore 表输出列与输入无关，同一现态两行必须相同。→ **正确**：输出只看现态。
- **错法**：状态含义不写，只写 S0/S1/S2。→ **为什么错**：阅卷按"状态定义"给分，且后面列方程时你自己也会混。→ **正确**：每个状态配一句"上一位是几/最后两位是什么"。

### 变体

- **改成检测 "01"**：状态含义整体镜像，S0 表示"上一位是 1 或没有有效位"，S1 表示"上一位是 0"，S2 表示"最后两位 01"。方程形式对称。
- **改成检测 "11"**：Moore 只需 2 个状态（S0=上一位不是 1，S1=最后两位 11），因为"看到 11"与"上一位是 1"可以合并。
- **改成 Mealy**：状态数降到 2，输出挂边，见 15.2。
- **改成"连续三位 101"**：需要 4 个状态（记住前缀长度 0/1/2/3），方法完全相同。

---

## 题型 15.2 Mealy 蜗牛：检测 "10"（F2025s Q8）

### 识别特征

- 题干明确写 **Mealy**，并要求"State Transition and Output Tables"（注意是"表"，不是图）。
- 输出要求写成"最小 SOP 形式"，并画 Mealy FSM Schematic。
- 状态数比同功能的 Moore 少一个。

> 看到"Mealy + 检测 10 + 最小 SOP + 画电路" → 直接套本节。

### 原题

> **来源**：F2025s Q8（15 分）· PDF p13

> 8. (15 points) Alyssa P. Hacker owns a pet robotic snail with an FSM brain. The snail crawls from left to right along a paper tape containing a sequence of 1's and 0's. On each clock cycle, the snail crawls to the next bit. The snail smiles when the last two bits that it has crawled over are '10'. Design the FSM to compute when the snail should smile. The input A is the bit underneath the snail's antennae. The output Y is TRUE when the snail smiles.
>
> (1) (6 points) Write down **Mealy** State Transition and Output Tables.
> (2) (5 points) Based on (1), write down the next state equations and output equations in **minimum sum of product form**.
> (3) (4 points) Based on (2), draw **Mealy** FSM Schematic.

### 官方答案

**State diagram**（官方 p13）

![图 15-1 F2025s Q8 的 Mealy 状态图](img/ch15-f2025s-q8-fig.png)

*图 15-1：S0 表示"刚爬过的位是 0"，S1 表示"刚爬过的位是 1"；箭头标注为 `A/Y`。*

**State definitions**

| State | Meaning |
|---|---|
| S0 | Currently crawled over 0 |
| S1 | Currently crawled over 1 |

**(1) Mealy state transition and output table**

| S | A | S' | Y |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |

**(2) Minimum SOP equations**

$$S' = A \tag{15.1}$$

$$Y = S\,\overline{A} \tag{15.2}$$

**(3) Mealy FSM schematic**（官方 p13）

![图 15-2 F2025s Q8 的官方 Mealy 电路](img/ch15-f2025s-q8-schematic.png)

*图 15-2：一个 DFF 存状态 S，D 端直接接 A；Y 由 S 与 $\overline{A}$ 相与得到。*

### 解题步骤

1. **定状态。** Mealy 的输出可以在"边"上算，所以只需要记住**上一位**：S0 = 上一位是 0，S1 = 上一位是 1。
2. **画/列转移。** 从每个状态出发看两种输入：
   - S0：A=0 留在 S0（Y=0）；A=1 去 S1（Y=0）。
   - S1：A=0 去 S0，且此时"最后两位 = 10" → Y=1；A=1 留在 S1（Y=0）。
3. **列表。** 4 行 = 2 状态 × 2 输入。**先写 S' 列再写 Y 列**，因为 Y 只取决于"现态 + 输入"。
4. **编码。** 题目说状态表里 S 用 0/1 表示（S0=0，S1=1），1 位状态就是 1 个 DFF。
5. **求方程。**
   - $S'$：观察表，次态列 `0,1,1,0` 正好等于 A 列 → $S'=A$。
   - $Y$：Y=1 只在 S=1、A=0 这一行 → 与项 $S\overline{A}$，只有一项，已是最小 SOP。
6. **画电路。** DFF 的 D 端接 A；把输入 A 取反（NOT）后与状态 S 相与（AND）得 Y。注意 Mealy 的 Y 组合逻辑里**必须出现输入 A**，这是判卷时区分 Mealy/Moore 的标志。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $S'=A$ | 次态就是"当前位"——因为状态编码恰好表示"上一位" | 用卡诺图也能得到同一结果，但观察法更快：次态列与 A 列逐行相同 |
| $Y=S\overline{A}$ | Y=1 当且仅当"上一位是 1（S=1）且当前位是 0（A=0）" | 不能用 $S\oplus A$：那只在两位不同时为 1，会在 01 时也输出 1 |
| 表只有 4 行 | Mealy 表行数 = 状态数 × 输入组合数 = 2×2 | 不要按 2 位状态写 8 行，状态只有 1 位 |
| 电路里 Y 经过 AND 且带 A 的反相 | Mealy 输出组合依赖于输入 | Moore 的 Y 只接 Q（或 Q 的组合），不接 A |

> **关于"官方最小 SOP 有笔误"的核查**：按 p13 原图，官方给的是 $S'=A$、$Y=S\overline{A}$，两项都已是最小 SOP（$S'$ 是单文字，$Y$ 是单质蕴含项），**没有重复项，也没有笔误**。真正有重复行的官方表在 F2025f Q5，见题型 15.4 的勘误。

**验证**：用 Python 把 $S'=A$、$Y=S\overline{A}$ 代回，对 2 个状态 × 2 个输入共 4 种组合穷举，与上表逐行一致；再对输入串 `1 1 0 1 0 0 1 0` 逐拍推进，输出序列 `0 0 1 0 1 0 0 1`，即第 3、5、8 拍为 1（正是 "10" 的第二位出现的拍），与"当前位为 0 且上一位为 1"完全吻合；脚本还对长度 ≤ 8 的全部 256 个输入串与参考式 $Y_n=1 \iff b_{n-1}b_n=10$ 逐拍比对，全过（`_final_work/verify/ch15-verify.py`）。

### 易错点

- **错法**：把 S1 收到 A=1 写成去 S0。→ **为什么错**：最后一位仍是 1，下一位来 0 时应立即输出 1；若回 S0 就漏检 "110"。→ **正确**：`S1 --1--> S1`。
- **错法**：Y 写成 $S\,A$。→ **为什么错**：那表示"上一位 1 且当前位 1"，检测的是 11。→ **正确**：$S\overline{A}$。
- **错法**：把 Y 画成只接 Q。→ **为什么错**：那是 Moore 的画法，Mealy 的输出必须与输入组合。→ **正确**：Y 的与门一个输入接 $\overline{A}$。
- **错法**：表里写 8 行（当成 2 位状态）。→ **为什么错**：Mealy 蜗牛只有 2 个状态，1 位编码。→ **正确**：4 行。

### 变体

- **改成 Moore**：状态数 +1，输出只接状态位，见 15.3；两题对照是本章最值钱的复习点。
- **改成检测 "01"**：$S'=A$ 不变（次态永远是当前位），$Y=\overline{S}A$。
- **改成检测 "11"**：$S'=A$，$Y=SA$；状态含义变为"上一位是 1"。
- **改成"允许重叠"的长串**（如 110）：见 15.5，需要更多状态。

---

## 题型 15.3 Moore 蜗牛：检测 "10"（F2026 Q5）

### 识别特征

- 题干与 15.2 几乎逐字相同，但把 **Mealy** 换成 **Moore**，分值 15 分，三小问结构一样。
- 官方解答会出现"用 2 位编码、未用状态 11 当 don't-care"的讨论，以及 "safe output equation" 的说法。
- 输出方程可能有两种写法：利用 X 化简的 $Y=Q_1$，和不依赖未用状态的 $Y=Q_1\overline{Q_0}$。

> 看到"Moore + 检测 10 + 15 分三小问" → 本节；与 15.2 逐项对照记忆。

### 原题

> **来源**：F2026 Q5（15 分）· PDF p9–13

> 5. (15 points) Alyssa P. Hacker owns a pet robotic snail with an Moore FSM brain. The snail crawls from left to right along a paper tape containing a sequence of 1's and 0's. On each clock cycle, the snail crawls to the next bit. The snail smiles when the last two bits that it has crawled over are '10'. Design the Moore FSM to compute when the snail should smile. The input A is the bit underneath the snail's antennae. The output Y is TRUE when the snail smiles.
>
> (1) (6 points) Write down Moore State Transition and Output Tables.
> (2) (5 points) Based on (1), write down the next state equations and output equations in minimum sum of product form.
> (3) (4 points) Based on (2), draw Moore FSM Schematic.

### 官方答案

**State definitions**（官方 p10）

| State | Meaning | Y |
|---|---|---|
| S0 | No useful previous 1 detected, or last bit was 0 | 0 |
| S1 | Last bit was 1 | 0 |
| S2 | Last two bits were 10 | 1 |

**(1) Moore state transition and output table**

| Present State | A = 0 | A = 1 | Y |
|---|---|---|---|
| S0 | S0 | S1 | 0 |
| S1 | S2 | S1 | 0 |
| S2 | S0 | S1 | 1 |

**State diagram**（官方解答只有文字描述，这里转成与表等价的箭头清单；图上输出写在圈里）

- `S0 --0--> S0`，`S0 --1--> S1`
- `S1 --0--> S2`，`S1 --1--> S1`
- `S2 --0--> S0`，`S2 --1--> S1`
- 圈内输出：`S0/0`、`S1/0`、`S2/1`（与 15.1 的表、15.2 的 Mealy 图逐条对照，差别只在输出写的位置）

**State encoding**（官方 p10）

| State | Q1Q0 |
|---|---|
| S0 | 00 |
| S1 | 01 |
| S2 | 10 |
| （11） | unused |

**Encoded state transition and output table**

| Q1 | Q0 | A | Q1+ | Q0+ | Y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | X | X | X |
| 1 | 1 | 1 | X | X | X |

**(2) Minimum SOP equations**（官方 p12）

$$D_1 = Q_0\overline{A} \tag{15.3}$$

$$D_0 = A \tag{15.4}$$

$$Y = Q_1 \quad\text{(using unused state 11 as don't-care)} \tag{15.5}$$

$$Y = Q_1\overline{Q_0} \quad\text{(safe output)} \tag{15.6}$$

**(3) Moore FSM schematic**

官方 p12–13 用文字描述（没有画图），转述如下：

- 两个 DFF，输出 `Q1`、`Q0`；
- 一个 NOT 门产生 $\overline{A}$；
- 一个 AND 门：$Q_0\cdot\overline{A}\to D_1$；
- $A$ 直接接 $D_0$；
- 输出 $Y=Q_1$（或 $Y=Q_1\overline{Q_0}$，多一个 NOT + AND）。

### 解题步骤

1. **定状态（与 15.1 相同）。** Moore 要 3 个状态：S0 无有效 1、S1 上一位是 1、S2 最后两位是 10。
2. **列表。** Moore 表的输出列只由现态决定，S0/S1 两行输出 0，S2 两行输出 1。
3. **编码。** 3 个状态用 2 位：S0=00、S1=01、S2=10，剩下 11 未用。
4. **把表换成"Q 位 + 输入 → Q 位 + 输出"的真值表**，未用状态两行填 X（don't-care）。
5. **求次态方程。** 对 $Q_1^{+}$ 找为 1 的行：只有 `Q1Q0=01, A=0` 一行 → $Q_1^{+}=Q_0\overline{A}$。对 $Q_0^{+}$ 观察：A=0 的行全 0、A=1 的行全 1 → $Q_0^{+}=A$。
6. **求输出方程。** 用 X 化简：Y=1 的行为 100、101，未用态 110、111 是 X，四格合并得 $Y=Q_1$。若要求"任何情况下都不会误笑"，只用 100、101 两格 → $Y=Q_1\overline{Q_0}$。
7. **画电路。** 每个状态位一个 DFF，D 端接第 5、6 步的方程。
8. **检查未用状态。** 把 `Q1Q0=11` 代进方程：$D_1=Q_0\overline{A}=1\cdot\overline{A}$，$D_0=A$。A=0 → 次态 `10`（S2）；A=1 → 次态 `01`（S1）。两种都回到合法状态，说明用 X 化简是安全的（不会锁死在 11）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $D_0=A$ | 观察编码表：$Q_0^{+}$ 列与 A 列逐行相同 | 也可以对 $Q_0^{+}$ 做卡诺图，会得到 $A$，但观察法 5 秒完成 |
| $D_1=Q_0\overline{A}$ | $Q_1^{+}=1$ 只有一行（现态 S1=01 且 A=0） | 若把未用态当 1 会多出项，反而错 |
| $Y=Q_1$ | 未用态 11 当 X，与 10 两格合并成 $Q_1$ | 若考试要求"safe"，则写 $Y=Q_1\overline{Q_0}$，代价是多一个门 |
| 输出列 S0/S1 全 0、S2 全 1 | Moore 输出只由状态决定 | 若 S1 行 A=0 写 1，就变成 Mealy 了 |

**验证**：Python 对 8 种"Q1Q0 × A"组合穷举，$D_1=Q_0\overline{A}$、$D_0=A$ 给出的次态与官方编码表逐行一致；把 `Q1Q0=11` 代入方程，A=0 → 次态 `10`、A=1 → 次态 `01`，**一拍内**回到合法状态。对输入串 `1 0 1 1 0 0 1 0` 逐拍模拟，状态序列 `00→01→10→01→01→10→00→01→10`，Y 序列 `0 0 1 0 0 1 0 0 1`；脚本对长度 ≤ 7 的全部 128 个输入串与参考式 $Y_n=1 \iff b_{n-2}b_{n-1}=10$ 逐拍比对，全过（`_final_work/verify/ch15-verify.py`）。这条参考式正好量化了"Moore 比 Mealy 晚一拍"：同一功能在 15.2 中 $Y_n=1 \iff b_{n-1}b_n=10$。

### 易错点

- **错法**：3 个状态只编 2 位却忘了 11 是未用态，表里把 11 两行也填成真实转移。→ **为什么错**：11 不会出现在正常序列里，硬填会限制化简。→ **正确**：填 X，并在最后检查它能自恢复。
- **错法**：输出写成 $Y=Q_0$。→ **为什么错**：Q0=1 是 S1（上一位是 1），不是"最后两位 10"。→ **正确**：$Y=Q_1$（或 $Y=Q_1\overline{Q_0}$）。
- **错法**：$D_1$ 写成 $Q_1\overline{A}$。→ **为什么错**：$Q_1^{+}$ 为 1 的条件是现态 01，即 $Q_0=1$，不是 $Q_1=1$。→ **正确**：$D_1=Q_0\overline{A}$。
- **错法**：认为 Moore 和 Mealy 电路可以互抄。→ **为什么错**：Moore 输出不接输入，且多一个状态位；两题的分值分布也不同。→ **正确**：分别按 15.2 / 15.3 的表重推。

### 变体

- **改成 Mealy**：见 15.2，状态数 2、$Y=S\overline{A}$、电路少一个 DFF 但 Y 要接输入。
- **要求"用 3 个状态但 one-hot 编码"**：状态位 3 个，$D_{S2}=Q_{S1}\overline{A}$ 等，方程更直观但触发器更多。
- **要求"safe output"**：答案写 $Y=Q_1\overline{Q_0}$，并在复盘里说明为什么 $Y=Q_1$ 在 11 态会误输出 1。
- **改成检测 "01"**：状态含义镜像，$D_1=\overline{Q_0}\,\overline{A}$ 类形式需重推。

---

## 题型 15.4 给状态图：判机型、写编码表与方程（F2025f Q5）

### 识别特征

- 题干给一张**状态图**（圆圈 + 箭头 + `输入/输出` 标注），三问：① 判断 Mealy/Moore（1 分）② 用二进制编码填状态转移表和输出表（4 分）③ 写 Boolean 方程并画电路（8 分）。
- 输入有两位（`A B`），状态只有 2 个，所以编码 1 位，电路只有 1 个 DFF。
- 官方答案的表**可能有重复行**，必须自己按图重推。

> 看到"给状态图 + 问类型 + 编码表 + 方程 + 电路" → 本节。

### 原题

> **来源**：F2025f Q5（13 分）· PDF p6

> 5. (13 points) What type is the below state machine (1 points)? Using binary state encoding, complete a state transition table and output table for the FSM (4 points). Write Boolean equations for the next state and output and sketch a schematic of the FSM (8 points).

![图 15-3 F2025f Q5 的状态图](img/ch15-f2025f-q5-fig.png)

*图 15-3：S0 带 Reset 输入；边标注为 `AB/Y`，其中 `ĀB/1`、`AB/1`、`AB̄/0`、`Ā+B/0`（上划线在文本提取中会丢失，以本图为准）。*

### 官方答案

**(1)** Mealy FSM.

**(2)** Using 0 to represent S0 and 1 to represent S1（以下为官方原表照录，**只有 7 行且有重复行，见勘误**）:

| Current S | A | B | Next S' | Output Y |
|---|---|---|---|---|
| S0 | 1 | 1 | S0 | 1 |
| S0 | 0 | 1 | S1 | 1 |
| S1 | 1 | 0 | S1 | 0 |
| S1 | 0 | 1 | S0 | 0 |
| S1 | 0 | 0 | S0 | 0 |
| S1 | 1 | 0 | S0 | 0 |
| S1 | 1 | 1 | S0 | 0 |

**(3)**

$$S' = \overline{S}\,\overline{A}B + S\,A\overline{B} \tag{15.7}$$

$$Y = \overline{S}AB + \overline{S}\,\overline{A}B = \overline{S}B \tag{15.8}$$

### 解题步骤

1. **判机型。** 输出标注写在箭头上（`AB/1` 这种形式，斜杠后是输出）→ Mealy。若是 `S1/0` 写在圈里 → Moore。
2. **读图列"完整"表。** 状态 2 个、输入 2 位 → 表应有 2×4 = 8 行。逐条边抄：
   - S0 自环 `AB/1` → (S0,1,1)→S0, Y=1；
   - S0→S1 `ĀB/1` → (S0,0,1)→S1, Y=1；
   - S1 自环 `AB̄/0` → (S1,1,0)→S1, Y=0；
   - S1→S0 `Ā+B/0` → (S1,0,1)、(S1,0,0)、(S1,1,1)→S0, Y=0。
   注意 `Ā+B` 覆盖 3 个输入组合，这是本题最容易漏行的地方。
3. **编码。** S0=0，S1=1，1 位状态。
4. **补全 8 行。** 2 个状态 × 4 种输入组合 = 8 行，而图上 S0 只画了 B=1 的两条边（B=0 时没画箭头，属原卷图的残缺）；按"未画即留在本状态、Mealy 输出为 0"补：`(S0,0,0)→S0,0`、`(S0,1,0)→S0,0`。这两行与官方方程 (15.7) 隐含的处理一致（$S'=0$、$Y=0$）。
5. **求方程（观察法）。** $S'=1$ 的两行：`S=0,A=0,B=1` → $\overline{S}\,\overline{A}B$；`S=1,A=1,B=0` → $SA\overline{B}$。两项不相邻，已是最小 SOP。$Y=1$ 的两行都在 S=0：$AB$ 与 $\overline{A}B$，合并得 $\overline{S}B$。
6. **画电路。** 1 个 DFF 存 S；$D=S'$ 的表达式用 NOT/AND/OR 实现；$Y$ 用 NOT（取 $\overline{S}$）+ AND（乘 B）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| (1) Mealy | 输出写在转移边上，且 `AB/1` 中的 1 与 A、B 同时出现在边上 | Moore 的输出只写在状态圈里，与输入无关 |
| $S'=\overline{S}\,\overline{A}B+SA\overline{B}$ | 次态为 1 的行只有两行，每行一个与项 | 若用卡诺图，两格不相邻，同样得两项 |
| $Y=\overline{S}B$ | S=0 时输出恰为 B（AB 与 ĀB 合并） | 官方写成两项没合并，$Y=\overline{S}AB+\overline{S}\,\overline{A}B$ 与 $\overline{S}B$ 等价、逻辑上并不错，只是不是最小形式；写一项更简洁 |
| 表 8 行 | 2 状态 × 4 输入组合 | 只写图上 4 条边会漏掉 3 个输入组合 |

> **勘误 1（表）**：官方 (2) 的表只有 7 行，且 `S1 1 0` 出现两次（第 3 行写 `S1 1 0 → S1 0`，第 6 行写 `S1 1 0 → S0 0`），两行自相矛盾；同时缺 `S0 0 0` 一行。按状态图重推，第 6 行应是 `S0 1 0 → S0 0`（排版时把 `S0` 误印成 `S1`），并补 `S0 0 0 → S0 0`，才是完整 8 行表。修正后的完整表（也已用 Python 交叉验证）：

| Current S | A | B | Next S' | Y |
|---|---|---|---|---|
| S0 | 0 | 0 | S0 | 0 |
| S0 | 0 | 1 | S1 | 1 |
| S0 | 1 | 0 | S0 | 0 |
| S0 | 1 | 1 | S0 | 1 |
| S1 | 0 | 0 | S0 | 0 |
| S1 | 0 | 1 | S0 | 0 |
| S1 | 1 | 0 | S1 | 0 |
| S1 | 1 | 1 | S0 | 0 |

> **勘误 2（输出方程）**：官方 $Y=\overline{S}AB+\overline{S}\,\overline{A}B$ 不是最小 SOP，最小形式为 $Y=\overline{S}B$。两者逻辑等价（已用 Python 穷举 8 种输入验证），题目只要求"Boolean equations"，写两项也不算错，写一项更稳。

**验证**：Python 按状态图重推 8 行表，与官方 7 行表逐行比对，除上述重复/缺失行外全部一致；把 (15.7)(15.8) 代回穷举 8 种组合，与重推表一致。

### 易错点

- **错法**：把 `Ā+B` 当成一个输入组合 `A=0,B=1`。→ **为什么错**：它是布尔表达式，覆盖 `00、01、11` 三个组合。→ **正确**：拆成三行分别填 S0。
- **错法**：判成 Moore。→ **为什么错**：输出在边上且随输入变。→ **正确**：看斜杠后的输出写在哪。
- **错法**：$S'$ 里把 `SA\overline{B}` 写成 `S\overline{A}B`。→ **为什么错**：S1 自环的条件是 A=1、B=0，即 `AB̄`。→ **正确**：逐条边抄条件，抄完再化简。
- **错法**：直接抄官方 7 行表。→ **为什么错**：官方表有重复行和缺行，照抄会丢分且方程对不上。→ **正确**：按图重列 8 行。

### 变体

- **状态图给 4 个状态**：编码 2 位，表 4×4=16 行，方程用卡诺图。
- **输入只有 1 位**：表行数 = 状态数 × 2，如 15.2/15.3。
- **改成 Moore 图**：输出写在圈里，表的输出列与输入无关，$Y$ 方程只含 Q 位。
- **要求"最小 NAND 实现"**：见[第 06 章](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)的 NAND 转换法。

---

## 题型 15.5 重叠检测 "110"（HW5 Q3）

### 识别特征

- 题干给一段"检测固定串"的需求，明确写 **Mealy**、**允许重叠（overlapping）**、**检测到立即输出 1（不等时钟沿）**。
- 两问：① 状态定义 + 状态图；② 转移/输出表。
- 关键在"重叠"：`110110` 要报两次，`11010` 里 `110` 之后的新串要从已匹配的前缀继续接。

> 看到"detect 110 / overlapping / output immediately" → 本节。

### 原题

> **来源**：HW5 Q3（p3）

> Q3 A simplified Large Language Model output monitor maps each token to a binary category x. It must detect the category pattern 110 in the token stream. Consecutive detections and overlapping input processing must be supported. We will design a Mealy FSM to implement this detector. Once the category pattern 110 is detected, the detector will output 1 immediately and we don't need to wait for next input and clock rising edge.
>
> 1. Give state definitions and draw its state transition diagram.
> 2. Construct the combined transition/output table for your Mealy detector and the transition.
>
> （原卷 Q3 只有两小问；扫描页底部的 "3" 是页码，不是第 3 问。）

### 官方答案

HW5 未附答案。以下为推导答案（已用 Python 对全部输入串穷举验证）。

**State definitions**（每个状态 = "当前已匹配的前缀"）

| State | Meaning |
|---|---|
| S0 | No prefix matched（最近一位不是 1） |
| S1 | Last bit was 1（已匹配 "1"） |
| S2 | Last two bits were 11（已匹配 "11"） |

**State transition diagram**

- `S0 --0/0--> S0`，`S0 --1/0--> S1`
- `S1 --0/0--> S0`，`S1 --1/0--> S2`
- `S2 --0/1--> S0`，`S2 --1/0--> S2`

**Combined transition/output table**

| Present State | x = 0 | x = 1 |
|---|---|---|
| S0 | S0 / 0 | S1 / 0 |
| S1 | S0 / 0 | S2 / 0 |
| S2 | S0 / 1 | S2 / 0 |

（若按真值表展开：列 `S x | S' Y` 共 6 行；如果再把 S 编成 2 位，就变成 4 种 S 组合 × 2 输入 = 8 行，其中 2 行属于未用状态。题目只要求 combined table，用上面的 3×2 格内 `S'/Y` 写法即可。）

### 解题步骤

1. **把"已匹配前缀"列成状态。** 检测 "110" 需要记住：还没开始（S0）、已看到 "1"（S1）、已看到 "11"（S2）。**状态数 = 模式长度**（3 个状态），因为最后一个 "0" 一到就输出，不需要单独"已检测"状态（Mealy 的输出挂在边上）。
2. **逐状态想"来 0 去哪、来 1 去哪"。** 规则：把当前已匹配前缀 + 新输入拼起来，取**最长的、仍然是 "110" 前缀的后缀**。
   - S0 + 0 → 后缀 "0" 不是前缀 → S0；S0 + 1 → "1" 是前缀 → S1。
   - S1 + 0 → "10" 不是前缀（"110" 的前缀只有 ""、"1"、"11"）→ 回 S0；S1 + 1 → "11" → S2。
   - S2 + 0 → "110" 匹配完成 → 输出 1，并回 S0（"0" 不是前缀）；S2 + 1 → 末尾 "11" 仍是前缀 → S2（**这就是重叠**：`110110` 的第二个 110 从第 4 位开始）。
3. **输出只写在 Mealy 边上。** 只有 S2 + 0 这条边输出 1；其余 5 条边输出 0。
4. **列表。** 3 状态 × 2 输入 = 6 行（真值表形式）或 3 行 × 2 列（表格形式）。两种写法考试都接受，题目说 "combined transition/output table" 建议用后者（格内写 `S'/Y`）。
5. **检查重叠。** 输入 `1 1 0 1 1 0`：S0→S1→S2→(0/1)S0→S1→S2→(0/1)S0，输出在第 3、6 拍各为 1，正确报两次。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 3 个状态 | 每个状态 = 已匹配前缀长度 0/1/2 | 若加一个"检测成功"状态就是 Moore 思路，Mealy 不需要 |
| S2 --1--> S2 | 末尾 "11" 仍是最长前缀后缀 | 若回 S0，`110110` 的第二个 110 会漏检 |
| S2 --0--> S0 | "110" 报完后，最后的 0 不是任何前缀 | 若留在 S2，下一拍会误报 |
| S1 --0--> S0 | "10" 不是 "110" 的前缀 | 若去 S1 会漏掉后续 `10110` 中的 110 |
| 输出 1 只在 S2+0 | Mealy 输出 = f(现态, 输入) | Moore 会把 1 写在 S3 圈里，晚一拍 |

**验证**：Python 对全部 $2^9=512$ 个长度 9 的输入串穷举，逐拍比较 FSM 输出与"当前三位是否为 110"（滑动窗口），全部一致；重叠串 `110110` 输出 2 次（第 3、6 拍），`1110` 输出 1 次（第 4 拍）——这两条正是"重叠"与"最长前缀后缀"规则的判据（`_final_work/verify/ch15-verify.py`）。

### 易错点

- **错法**：S2 收到 1 时回 S0。→ **为什么错**：丢掉末尾的 "11"，`110110` 只会报一次。→ **正确**：留在 S2。
- **错法**：S1 收到 0 时留在 S1。→ **为什么错**：状态含义是"上一位是 1"，来 0 后不成立。→ **正确**：回 S0。
- **错法**：加第 4 个状态 "S3 检测成功"。→ **为什么错**：Mealy 输出挂边，检测到的那一拍直接输出；加状态会让输出晚一拍，且表多两行。→ **正确**：3 个状态。
- **错法**：表里把输出列成"与输入无关"。→ **为什么错**：那是 Moore。→ **正确**：同一现态两行的输出可以不同（如 S2：x=0 输出 1，x=1 输出 0）。

### 变体

- **改成 Moore**：加 S3（输出 1），转移 `S2 --0--> S3`，输出晚一拍；状态数 4。
- **改成检测 "101"**：状态 = ""、"1"、"10"；S2（"10"）+1 → 输出 1 且次态 S1（末尾 "1" 可复用，体现重叠）。
- **改成"不允许重叠"**：检测到后强制回 S0，且不保留末尾前缀（如 "110110" 只报一次）。
- **改成检测 "111"**：状态 ""、"1"、"11"；S2+1 → 输出 1 且留在 S2（三个 1 的串要连续报）。

---

## 交卷前 30 秒：公式速查与通用检查

| 功能 | 机型 | 状态数 | 编码 | 次态方程 | 输出方程 |
|---|---|---|---|---|---|
| 检测 "10" | Mealy | 2 | S0=0, S1=1 | $S'=A$ | $Y=S\overline{A}$ |
| 检测 "10" | Moore | 3 | 00/01/10 | $D_1=Q_0\overline{A}$, $D_0=A$ | $Y=Q_1$ 或 $Y=Q_1\overline{Q_0}$ |
| 检测 "110" | Mealy | 3 | S0/S1/S2 | 见 15.5 的表 | 仅 S2·x=0 时为 1 |
| F2025f Q5 状态图 | Mealy | 2 | S0=0, S1=1 | $S'=\overline{S}\,\overline{A}B+SA\overline{B}$ | $Y=\overline{S}B$ |

三个通用检查（交卷前 30 秒）：

1. 表的行数 = 状态数 × 输入组合数（Mealy 与 Moore 相同；Moore 的输出列成块相同）。
2. 每个次态位、每个输出都写了最小 SOP，没有把 X 行当真实行。
3. 未用状态代回方程能回到合法状态；Mealy 的 Y 方程含输入，Moore 的不含。
