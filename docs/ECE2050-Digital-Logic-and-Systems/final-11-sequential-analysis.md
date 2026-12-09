---
title: 同步时序电路分析（Sequential Analysis）
---

# 11 同步时序电路分析

> **真题分布**：F2024 Q7（15 分）· F2025s Q7（15 分）· F2025f Q8(1)–(4)（16 分）· HW6 Q4 · HW4 Q7 —— 共 5 题 46 分（作业不计分）
> **考频**：★★★★★（三套期末卷连续压轴，都是 15 分大题）

> **一句话**：这类题只做一件事——把"触发器 + 门电路"翻译成"激励方程 → 次态表 → 状态图 → 一句话功能"，再按题问法补时间或波形。

## 这个课题在考什么

1. **它是 Chapter 9 的综合应用题**。前面章节分别讲触发器、状态图、时序参数；这一章把它们缝在一起：给一个"触发器 + 门电路"搭成的电路，要你反推出整个状态机。三套期末卷都把它放在压轴 15 分大题的位置。
2. **固定四步，一步一分**：写激励方程（每个触发器 J/K 或 T 端的表达式）→ 套触发器特征方程算次态 → 列次态表 / 画状态图 → 用状态图回答"功能是什么、灯怎么亮、多长时间"。
3. **评分点可预测**：方程 3–4 分，次态表 4–6 分，状态图 2–3 分，功能/时间 2–3 分。方程写错，后面的表和图连锁全错，所以第一步必须写对。
4. **题目故意留陷阱**：题干文字不提控制输入 X（F2025s Q7 的 X 只在图上）、把 K 端接常数 1、把状态表按"计数顺序"而不是二进制升序排。套路不变，但只看文字的人会卡住。
5. **作业题只改问法不改方法**：HW6 Q4 把"次态表"换成"(次态, 输出)对"，HW4 Q7 把"状态"换成"波形"，内核仍是逐时刻推演。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| JK / T FF 电路 + "derive logic expressions for FF inputs" | 写出 $J_0,K_0,\dots$ 或 $T_A,T_B,T_C$ | 3–4 |
| "derive the next-state table" | 穷举 $2^n$ 行现态 | 4–6 |
| "draw the state diagram" / "explain the circuit's function" | 表 → 圈 + 箭头 → 一句话功能 | 2–3 |
| "lighting sequence" / "cumulative time" | 在主循环上读输出位与时长 | 3–4 |
| 带输入 X + 输出 Z 的电路 | 方程 + (次态, Z) 表 + 序列 | 作业 |

## 必备知识

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 同步时序电路（synchronous sequential circuit） | 所有触发器共用同一 CLK，只在时钟沿（本章卷面全是上升沿 ↑）同时更新 | 判断"状态什么时候变" |
| 2 | JK 特征方程（characteristic equation） | $Q^+=J\overline{Q}+\overline{K}Q$ | 已知 $J,K$ 求次态 |
| 3 | JK 功能表 | $J=0,K=0$ 保持；$0,1$ 清 0；$1,0$ 置 1；$1,1$ 翻转 | 口算次态 |
| 4 | JK 转移表（激励表） | $0\to0:J=0,K=X$；$0\to1:J=1,K=X$；$1\to0:J=X,K=1$；$1\to1:J=X,K=0$ | F2025f Q8(2) 填表 |
| 5 | T 触发器（T flip-flop） | 把 JK 的 $J,K$ 短接成 $T$：$Q^+=T\oplus Q$；$T=0$ 保持，$T=1$ 翻转 | F2025s Q7 |
| 6 | D 触发器（对照） | $Q^+=D$ | 第 12 章用 |
| 7 | 激励方程（excitation equation） | 触发器输入端的逻辑表达式，由门电路读出 | 每卷第 (1) 问 |
| 8 | 次态表（next-state table） | 每行一个现态，列出次态；$n$ 个 FF 共 $2^n$ 行 | 第 (2)/(3) 问 |
| 9 | 状态图（state diagram） | 一个状态一个圈，现态 → 次态画箭头；未用态也要画去向 | 第 (3)/(4) 问 |
| 10 | 输出与时间 | 每个状态持续一个时钟周期 $T=1/f$；输出接 $Q_i$ 就在该位为 1 的状态里亮 | F2024 Q7(3)(4) |
| 11 | 格雷码（Gray code） | 相邻两个状态只差 1 位 | F2025f Q8 的隐藏结构 |
| 12 | 电容电压不能突变 | $V_C$ 连续：一端跳变多少，另一端跟着跳多少 | HW4 Q7 波形 |
| 13 | 单稳态（monostable） | 一个窄触发沿进来，出一个固定宽度的脉冲 | HW4 Q7 的功能 |

最容易混的两组：**特征方程 vs 激励方程**（前者"已知输入求次态"，后者"已知次态反推输入"，方向相反）；**次态表 vs 状态图**（同一份数据的两种写法，表按现态排序，图按箭头走）。另外 $K=1$ 不等于"清零"：$J=1,K=1$ 是翻转，$J=0,K=1$ 才是清零。

## 一条通式与一张归纳表

**通式：任何一道本章题都按这五步走。**

1. **标变量**：数触发器个数 $n$，状态就是 $n$ 位。按图上标签写（$Q_1Q_2Q_3$ / $A,B,C$ / $Q_2Q_1Q_0$），先确认谁是高位数（题干一般会写 `state bits are ordered ... with ... as the most significant bit`）。
2. **写激励方程**：顺着每个触发器的 $J$、$K$（或 $T$、$D$）端往回找，遇到门就把门输出写成其输入的函数；有外部输入 $X$ 就保留 $X$。
3. **套特征方程**：JK 用 $Q^+=J\overline{Q}+\overline{K}Q$；T 用 $Q^+=T\oplus Q$。逐位算，不跳步。
4. **穷举现态**：$2^n$ 行，按题目要求排序（二进制升序，或"从 0 开始计数"的序列顺序），每行算出次态；带输出的题再按现态算输出。
5. **画图读功能**：表变箭头 → 找主循环（可能不止一条）→ 用主循环回答"几进制 / 什么序列 / 灯怎么亮 / 多长时间"。

**看到什么 → 跳到哪一节：**

| 卷面给出 | 要你做的事 | 去 |
|---|---|---|
| 3 个 JK FF + 三盏灯 + CLK 频率 | 激励方程 → 次态表 → 状态图 → 灯序列 → 时间 | 11.1、11.2 |
| T FF 定义 + 3 个 T FF + 输入 X | 填 T 表 → 次态表 → 状态图 → 功能 | 11.3 |
| 3 个 JK FF，只问 (1)–(4) | 激励方程 → JK 转移表 → 次态表 → 状态图 | 11.4 |
| 2 个 JK FF + 输入 X + 输出 Z | 方程 → (次态, Z) 表 → X=1 序列 | 11.5 |
| 门 + 电容 + 电阻 + 画波形 | 稳态 → 事件 → RC 衰减 → 画四行 | 11.6 |

一句话决策：**先数触发器定状态位数，再看触发器类型定特征方程，最后看有没有外部输入 X——有 X 就分"X=0 / X=1"两张表。**

---

## 题型 11.1 求 JK 电路的激励方程、次态表与状态图

### 识别特征

- 卷面给 3 个 JK 触发器组成的电路，触发器输出 $Q_1,Q_2,Q_3$ 直接接指示灯或作为输出；题干问 `logic expressions for each Flip-Flop Input`、`Next-State Table`、`state diagram`。
- 触发器输入端接门电路或常数 1，需要"顺着线往回读"。
- 通常紧跟两小问：灯序列 + 累计时间（下一题型），或直接问功能。
- 看到"3 个 JK FF + 三盏灯/三个输出 + 要求列表"→ 本节。

### 原题

> **来源**：F2024 Q7(1)(2)（各 4 分，共 8 分）· PDF p9–p10

7. (15 points) A synchronous circuit with J-K Flip-Flops is shown below.

![图 11-1 F2024 Q7 的 JK 同步电路](img/ch11-f2024-q7-circuit.png)

*图 11-1：三个 JK 触发器 F1/F2/F3，输出 Q1/Q2/Q3 分别驱动黄、绿、红三盏灯；F2 的 J 端前有一个门电路（**图上多画了输出小圈，应为 OR，见本节勘误**）。*

The truth table for a positive edge-triggered J-K flip-flop is given as follows.

| Inputs | | | Outputs | |
|---|---|---|---|---|
| $J$ | $K$ | $CLK$ | $Q$ | $\overline{Q}$ |
| 0 | 0 | ↑ | $Q_0$ | $\overline{Q_0}$ |
| 0 | 1 | ↑ | 0 | 1 |
| 1 | 0 | ↑ | 1 | 0 |
| 1 | 1 | ↑ | $\overline{Q_0}$ | $Q_0$ |

↑ = clock transition LOW to HIGH；$Q_0$ = output level prior to clock transition.

- The red light is on when $Q_3=1$, otherwise the red light is off;
- The green light is on when $Q_2=1$, otherwise the green light is off;
- The yellow light is on when $Q_1=1$, otherwise the yellow light is off.

(1) (4 points) Write down logic expressions for each Flip-Flop Input;
(2) (4 points) Write down the Next-State Table and draw the state diagram;

（本小节处理 (1)(2)，(3)(4) 见题型 11.2。）

### 官方答案

(1) $J_1=Q_2,\ K_1=Q_3,\ J_2=Q_3+Q_1,\ K_2=1,\ J_3=\overline{Q_2},\ K_3=1.$

(2) Next-state table:

| Present State | | | Next State | | |
|---|---|---|---|---|---|
| $Q_3$ | $Q_2$ | $Q_1$ | $Q_3$ | $Q_2$ | $Q_1$ |
| 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 |

State diagram: main loop $000\to100\to010\to001\to111\to000$; unused states go $011\to001$, $101\to010$, $110\to001$.

### 解题步骤

1. **认触发器与位序**：F1→$Q_1$、F2→$Q_2$、F3→$Q_3$；三个输出就是三个灯。
2. **顺着 $J$、$K$ 端读线**：
   - $J_1$ 接 F2 的 $Q$ 输出 → $J_1=Q_2$；$K_1$ 接 F3 的 $Q$ → $K_1=Q_3$；
   - $J_2$ 接门电路输出，门的两个输入是 $Q_3$、$Q_1$ → $J_2=Q_3+Q_1$；$K_2$ 接常数 1；
   - $J_3$ 接 F2 的 $\overline{Q}$ 输出 → $J_3=\overline{Q_2}$；$K_3$ 接常数 1。
3. **套 JK 特征方程** $Q^+=J\overline{Q}+\overline{K}Q$，先写出三个次态方程：
   $$Q_1^+=Q_2\overline{Q_1}+\overline{Q_3}Q_1,\qquad Q_2^+=(Q_3+Q_1)\overline{Q_2},\qquad Q_3^+=\overline{Q_2}\,\overline{Q_3}.$$
   （$K_2=K_3=1\Rightarrow\overline{K_2}=\overline{K_3}=0$，所以后两位的第二项消失。）
4. **穷举 8 个现态**逐行代入上式，填表。
5. **把表画成图**：主循环 + 每条未用态的箭头；再从主循环读灯序列（题型 11.2）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $J_1=Q_2$，$K_1=Q_3$ | J、K 端直接连到别的触发器的 Q 输出，读线即得 | 没有门，不需要化简 |
| $J_2=Q_3+Q_1$ | 门电路输出要先写成门输入的函数；该门两个输入分别是 $Q_3$ 与 $Q_1$，输出取"或"关系（官方答案） | 把门当成"只传一路信号"会漏掉 $Q_1$ |
| $K_2=1$，$K_3=1$ | $K=1$ 时 $\overline{K}=0$，次态只剩 $J\overline{Q}$：$J=1$ 置 1、$J=0$ 保持 | $K=1$ 不是清零（清零要 $J=0,K=1$） |
| $J_3=\overline{Q_2}$ | F2 的 $\overline{Q}$ 输出带小圈，是反相信号 | 写成 $Q_2$ 会让 000 卡在 000 |
| $000\to100$ | $Q_3^+=\overline{Q_2}\,\overline{Q_3}=1$，$Q_2^+=0$，$Q_1^+=0$ | 三式逐位算，不能整组猜 |
| $011\to001$、$101\to010$、$110\to001$ | 未用态也按方程算去向 | "主循环之外不用管"是错的，题目要 8 行 |

验证：把 8 个现态代入三个次态方程，与官方表逐行比对 8/8 一致；主循环复算为 $000\to100\to010\to001\to111\to000$。

### 易错点

1. **把 $K=1$ 当复位**：$K=1$ 只在 $J=0$ 时清零；$J=1,K=1$ 是翻转。错法：看到 $K_2=1$ 就写 $Q_2^+=0$，前几行碰巧对，到 001 态就错。
2. **$\overline{Q_2}$ 抄成 $Q_2$**：文本提取和手抄都爱丢上划线。自检方法：现态 000 必须进 100；若 $J_3=Q_2=0,\ K_3=1$，000 会停在 000。
3. **只填 5 行主循环**：次态表要穷举 8 行；三个未用态（011、101、110）是自启动考点。
4. **状态图箭头画反**：箭头从现态指向次态，$000\to100$ 不能画成 $100\to000$。
5. **门电路读漏输入**：$J_2$ 是两输入门（$Q_3$ 与 $Q_1$），漏掉 $Q_1$ 时 001 态的次态会算成 101 而不是 111。

### 变体

- 若把 $K_1$ 从 $Q_3$ 改接 $\overline{Q_3}$：$Q_1^+=Q_2\overline{Q_1}+Q_3Q_1$，按步骤 3 改方程后重算全表。
- 若触发器换成 T FF：$Q^+=T\oplus Q$，把激励方程改写成 $T$ 端表达式，五步流程不变。
- 若只给次态表不给电路：反过来从表推方程 → 第 12 章同步计数器设计。

---

## 题型 11.2 读灯序列并计算累计时间

### 识别特征

- 与 11.1 同一个电路，追加两问：`lighting sequence`、`cumulative time`，并给出 CLK 频率。
- 灯（或输出）直接由状态位驱动：`red is on when Q3 = 1`。
- 看到"灯/输出 + 频率/时间"→ 本节；核心是把"状态循环"翻译成"输出时间线"。

### 原题

> **来源**：F2024 Q7(3)(4)（4 分 + 3 分）· PDF p9–p10

(3) (4 points) Write down the lighting sequence;
(4) (3 points) Assume the clock (CLK) frequency is 5Hz, write down each light on cumulative time during each state period.

（本小节处理 (3)(4)，题干其余部分与电路图见题型 11.1。）

### 官方答案

(3) Sequence: all off→red on→green on→yellow on→all on→all off;
(4) red: 0.4 s; green: 0.4 s; yellow: 0.4 s (period: 0.2 s, all rights are on twice in each state period, there are 5 states.).

> **勘误 1（编号）**：原卷 Solution 的编号整体后移一号——状态图答案只写了一个空的 "(3)"，灯序列答案标成 "(4)"，时间答案标成 "(5)"；且 "all rights are on twice in each state period" 文字有误（rights 应为 lights，意为每盏灯在一个 5 态循环里亮 2 个状态）。序列与数值 0.4 s 都正确。
>
> **勘误 2（题图）**：原卷 p9 图上 F2 的 $J$ 端前画的是**带输出小圈的与非门（NAND）**，但正确答案要求 $J_2=Q_3+Q_1$（OR）。按图取 $J_2=\overline{Q_3Q_1}$ 穷举，只能得到 4 态循环 $000\to110\to001\to111\to000$，且 000、101 两行的次态与官方表不符；只有 $J_2=Q_3+Q_1$ 才能复现官方 8 行次态表与 5 态循环 $000\to100\to010\to001\to111\to000$。所以是**题图门符号画错（应为 OR）**，考试按官方答案 $J_2=Q_3+Q_1$ 写。

### 解题步骤

1. **抄主循环**：$000\to100\to010\to001\to111\to000$，一圈 5 个状态。
2. **对号入座**：$Q_3$=红、$Q_2$=绿、$Q_1$=黄（题给）。逐状态读输出：
   - 000：全灭；100：红；010：绿；001：黄；111：三灯全亮。
3. **定时长**：$T=1/f=1/5=0.2$ s，同步电路每个状态保持一个 $T$。
4. **算累计**：一圈 5 态 $=5\times0.2=1.0$ s；每盏灯在 5 态里亮 2 态（自身独占 1 态 + 全亮 1 态）$\to 2\times0.2=0.4$ s。
5. **写答案**时把"每循环 0.4 s、占空比 40%"一起写，避免"单态还是整圈"的口径歧义。

| 状态 $Q_3Q_2Q_1$ | 亮灯 | 本状态时长 | 红 | 绿 | 黄 |
|---|---|---|---|---|---|
| 000 | 全灭 | 0.2 s | 0 | 0 | 0 |
| 100 | 红 | 0.2 s | 1 | 0 | 0 |
| 010 | 绿 | 0.2 s | 0 | 1 | 0 |
| 001 | 黄 | 0.2 s | 0 | 0 | 1 |
| 111 | 全亮 | 0.2 s | 1 | 1 | 1 |
| 合计（1.0 s） | | | 0.4 s | 0.4 s | 0.4 s |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么 |
|---|---|---|
| period: 0.2 s | $T=1/f$，同步电路每个状态一个时钟周期 | 5 Hz → 0.2 s，不是"5 个状态 5 秒" |
| all off→red→green→yellow→all on | 在主循环上按 $Q_3,Q_2,Q_1$ 逐位读 | 顺序由状态循环定，不是二进制升序 |
| 0.4 s | 每灯亮 2 个状态 × 0.2 s | 不是只算 111 那一态 |
| 5 states | 一圈 5 个状态，循环长 1.0 s | 未用态不进循环，不计时间 |

验证：复算主循环与每灯亮态，红/绿/黄各 2 态、各 0.4 s，循环 1.0 s，与官方一致。

### 易错点

1. **把状态周期当 CLK 周期**：状态时长 $=1/f_{\text{CLK}}=0.2$ s；"5 Hz"不是"5 s"。
2. **只数 111 那一态**：三灯同时亮容易让人以为"每灯 0.2 s"；每灯还有各自独占的一态。
3. **按二进制升序读灯**：$001\to010\to011\to100$ 是错的；必须用 $000\to100\to010\to001\to111$ 的循环顺序。
4. **口径写错**：题目的 0.4 s 是对一整圈（5 态）而言；答题写"每盏灯每个 5 态循环累计亮 0.4 s"最稳。

### 变体

- CLK 改成 2 Hz：$T=0.5$ s，每灯 1.0 s/循环，循环 2.5 s。
- 灯改接 $\overline{Q_i}$：每灯亮 3 态、0.6 s/循环。
- 第 4 盏灯接 $Q_2Q_1$：只在 111 亮，0.2 s/循环。

---

## 题型 11.3 分析 T 触发器电路（含控制输入 X）

### 识别特征

- 题目前半段先定义 T FF（把 JK 的 J、K 短接成 T），让你填 4 行功能表；后半段给 3 个 T FF + 门电路。
- 题干只写 "A synchronous counter is designed using 3 TFFs"，**外部输入 X 只出现在电路图上**。
- 问法：`Fill in the below table` → `Derive the Next-state table` → `derive the state diagram` → `explain the circuit's function`。
- 看到"T FF 定义 + 3 个 T FF 电路"→ 本节。

### 原题

> **来源**：F2025s Q7（4+6+2+3 = 15 分）· PDF p10–p12

7. (15 points) For JK Flip Flop (JK FF), the input J is connected with the input K as an input T, as shown below.

（把 JK FF 的 $J$、$K$ 两脚连在一起当作输入 $T$，就得到 T Flip Flop（TFF）：$T=0$ 保持，$T=1$ 翻转。）

(1) (4 points) Fill in the below table, where $Q^{(n)}$ means the present state output and $Q^{(n+1)}$ means the next state output.

| Input | | Output | |
|---|---|---|---|
| CLK | $T$ | $Q^{(n)}$ | $Q^{(n+1)}$ |
| ↑ | 0 | 0 | |
| ↑ | 0 | 1 | |
| ↑ | 1 | 0 | |
| ↑ | 1 | 1 | |

(2) (6 points) A synchronous counter is designed using 3 TFFs, as shown below. Derive the Next-state table.

![图 11-2 F2025s Q7(2) 的三个 TFF 电路](img/ch11-f2025s-q7-circuit.png)

*图 11-2：三个 T 触发器 A、B、C 与两个门。X 是外部输入（题干文字没提）；OR 门输出接 B 的 T 端，反相器接 C 的 T 端，AND 门输出接 A 的 T 端。*

(3) (2 points) Based on (2), derive the state diagram.
(4) (3 points) Based on (3), explain the circuit's function.

### 官方答案

(1) $Q^{(n+1)}$ column: 0, 1, 1, 0, i.e. $Q^+=T\oplus Q$.

(2) $T_A=(X+C)B,\qquad T_B=X+C,\qquad T_C=\overline{X}.$

When $X=0$：

| Present State | | | Next State | | |
|---|---|---|---|---|---|
| A | B | C | A' | B' | C' |
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 |

When $X=1$：

| Present State | | | Next State | | |
|---|---|---|---|---|---|
| A | B | C | A' | B' | C' |
| 0 | 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |

(3) The state diagrams are shown below (states numbered 0–7, $ABC$ read as a binary number with A as MSB):

- $X=0$: one 8-state loop $0\to1\to2\to3\to4\to5\to6\to7\to0$.
- $X=1$: two loops $0\to2\to4\to6\to0$ and $1\to3\to5\to7\to1$ (grouped by C = 0/1).

(4)

> 原卷未给答案，以下为推导答案（已用 Python 穷举验证）。

This circuit is an 8-state counter whose step size is selected by $X$: with $X=0$ it counts up by 1 every clock (mod 8); with $X=1$, C is held, B toggles every clock and A toggles when B = 1, giving two separate mod-4 loops ($0\to2\to4\to6\to0$ and $1\to3\to5\to7\to1$), with A as the CLK divided by 4.

### 解题步骤

1. **(1) 用 JK 功能表推 T FF**：$J=K=T$，$T=0$ 时 $J=K=0$ 保持、$T=1$ 时 $J=K=1$ 翻转 → 逐行填 0,1,1,0。
2. **写三个 T 端方程**（顺着线读）：
   - 反相器输入 X，输出接 C 的 T 端 → $T_C=\overline{X}$；
   - OR 门输入 X 与 C，输出接 B 的 T 端 → $T_B=X+C$；
   - AND 门输入是 OR 门输出与 B，输出接 A 的 T 端 → $T_A=(X+C)B$。
3. **套 T 特征方程**：$A^+=A\oplus T_A$，$B^+=B\oplus T_B$，$C^+=C\oplus T_C$。
4. **分 $X=0$、$X=1$ 两张表**，各穷举 8 行（X 固定，现态取 000–111）。
5. **画状态图**：$X=0$ 一条 8 循环；$X=1$ 两条 4 循环。
6. **读功能**：X=0 时看谁翻转最快（C 每拍翻转 = 最低位，A 最慢 = 最高位）→ 二进制加 1；X=1 时 C 冻结 → 步长为 2。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么 |
|---|---|---|
| (1) 0,1,1,0 | T FF：$Q^+=T\oplus Q$ | 行序是 $(T,Q^{(n)})$，不是 $(Q,T)$ |
| $T_C=\overline{X}$ | 反相器接在 X 与 C 的 T 端之间 | X=0 时 C 每拍翻转 → C 是最低位 |
| $T_B=X+C$ | OR 门输出直接接 B 的 T 端 | 门有两个输入，X 和 C 都要写 |
| $T_A=(X+C)B$ | AND 门输入是 OR 输出和 B | 漏掉 B 会让 A 每拍翻转，X=1 时序列退化成 010101… |
| $X=0$：$0\to1\to\dots\to7\to0$ | C 翻转最快、B 在 C=1 时翻转、A 在 B=C=1 时翻转 | 这正是二进制加法的进位链 |
| $X=1$：两条 4 循环 | $T_C=0$ → C 不动；$T_B=1$ → B 每拍翻转；$T_A=B$ → A 在 B=1 时翻转 | C 只当"停放位"，同一个 C 值内部自成 mod-4 |

验证：用 $T_A,T_B,T_C$ 穷举 16 行（两种 X 各 8 行），与官方两张表 16/16 一致；X=1 偶数分支复算为 $000\to010\to100\to110\to000$。

### 易错点

1. **漏掉 X**：题干 (2) 的文字只写 "using 3 TFFs"；X 在图上，漏了会把两张表写成一张。
2. **把 $T=1$ 当置 1**：T=1 是翻转（$Q^+=\overline{Q}$），不是 $Q^+=1$。
3. **C 当最高位**：X=0 的循环 $000\to001\to010$ 说明 C 翻转最快 → C 是 LSB、A 是 MSB。
4. **X=1 的状态图画成一个 8 循环**：C 不参与变化，实际是两条 4 循环；画成 8 循环与表矛盾（$110\to000$、$111\to001$）。
5. **$T_A$ 只写 $X+C$**：AND 门还有 B 一路；漏掉后 X=1 时 A 每拍都翻转，表全错。

### 变体

- 若把反相器改接到 OR 门的输入上（$T_C=X$、$T_B=\overline{X}+C$）：$X=1$ 变成 8 循环 $0\to1\to\dots\to7\to0$，$X=0$ 变成两条 4 循环 $0\to2\to4\to6\to0$ 与 $1\to3\to5\to7\to1$，正好与原电路 X=0 / X=1 的角色互换。
- 若问"X=1 时 A 输出频率"：A 每 4 拍循环一次，$f_A=f_{\text{CLK}}/4$。
- 若 T 端换成 D 端（第 12 章）：$Q^+=D$，读线方法一样。

---

## 题型 11.4 分析 JK 计数器（8 状态 / 格雷码）

### 识别特征

- 3 个 JK 触发器首尾相接构成计数器，题干直接说 "synchronous counter"；只问 (1) 激励方程 (2) JK 转移表 (3) 次态表 (4) 状态图。
- 次态表要求 "assuming the counter initially counts zero"——表的行按计数顺序排，不是二进制升序。
- 后半题可能接时序参数 (5)(6)（属于第 10 章，不在本节）。
- 看到"3 个 JK FF + 计数器 + 转移表"→ 本节。

### 原题

> **来源**：F2025f Q8(1)–(4)（3+4+6+3 = 16 分；Q8 全题 22 分）· PDF p10–p11

8. (22 points) A synchronous counter is designed using three JK flip flops, as shown below.

![图 11-3 F2025f Q8 的三个 JK 触发器电路](img/ch11-f2025f-q8-circuit.png)

*图 11-3：三个 JK FF（FF0/FF1/FF2）与五个门。FF0 的 J、K 分别由 XNOR、XOR 门驱动；FF1、FF2 的 J、K 各由一个 AND 门驱动。*

(1) (3 points) Please derive the logic expressions for the flip flop inputs ($J_0,K_0,J_1,K_1,J_2,K_2$).
(2) (4 points) Please complete the transition table for JK flip flop.

| Output Transitions | | | FF Inputs | |
|---|---|---|---|---|
| CLK | $Q_N$ | $Q_{N+1}$ | $J$ | $K$ |
| ↑ | 0 | 0 | | |
| ↑ | 0 | 1 | | |
| ↑ | 1 | 0 | | |
| ↑ | 1 | 1 | | |

(3) (6 points) Please derive the next state table for this counter, assuming the counter initially counts zero.
(4) (3 points) Based on above, derive the state diagram.

（(5)(6) 是时序参数题，见[第 10 章 时序参数与约束](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)。）

### 官方答案

(1)
$$J_0=\overline{Q_2\oplus Q_1},\quad K_0=Q_2\oplus Q_1,\qquad J_1=\overline{Q_2}Q_0,\quad K_1=Q_2Q_0,\qquad J_2=Q_1\overline{Q_0},\quad K_2=\overline{Q_1}\,\overline{Q_0}.$$

(2)

| Output Transitions | | | FF Inputs | |
|---|---|---|---|---|
| CLK | $Q_N$ | $Q_{N+1}$ | $J$ | $K$ |
| ↑ | 0 | 0 | 0 | X |
| ↑ | 0 | 1 | 1 | X |
| ↑ | 1 | 0 | X | 1 |
| ↑ | 1 | 1 | X | 0 |

(3) Next-state table (rows ordered by the counting sequence, initially zero):

| Present State | | | Next State | | |
|---|---|---|---|---|---|
| $Q_2$ | $Q_1$ | $Q_0$ | $Q_2$ | $Q_1$ | $Q_0$ |
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 |

(4) State diagram: one 8-state loop $000\to001\to011\to010\to110\to111\to101\to100\to000$. The official text answer is "This circuit implements a 8-state counter."

### 解题步骤

1. **定位序**：$Q_2$ 最高位、$Q_0$ 最低位（图中 FF0/FF1/FF2）。
2. **写激励**：FF0 的 $J_0$ 来自带小圈的 XOR（XNOR）门、$K_0$ 来自 XOR 门，两门输入都是 $Q_2,Q_1$ → $J_0=\overline{Q_2\oplus Q_1}$、$K_0=Q_2\oplus Q_1$；FF1：$J_1=\overline{Q_2}Q_0$、$K_1=Q_2Q_0$；FF2：$J_2=Q_1\overline{Q_0}$、$K_2=\overline{Q_1}\,\overline{Q_0}$。
3. **填 JK 转移表**：由 $Q_N\to Q_{N+1}$ 反推四种情况（见必备知识第 4 行）。
4. **算次态**：$Q^+=J\overline{Q}+\overline{K}Q$ 逐位代入，从 000 开始迭代 8 步。
5. **写表、画图**，检查第 8 步回到 000。
6. **读功能**：这个循环是 3 位**格雷码**——相邻两个状态只差 1 位（已逐对验证 8/8），所以更准确的描述是"3 位格雷码计数器（8 状态，每拍只改变一个输出位）"，比官方"This circuit implements a 8-state counter"更细。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么 |
|---|---|---|
| $J_0=\overline{Q_2\oplus Q_1},K_0=Q_2\oplus Q_1$ | 一对互补门（XNOR + XOR） | $J_0=\overline{K_0}$，故 $Q_0^+=\overline{Q_2\oplus Q_1}$：$Q_0$ 次态只由 $Q_2,Q_1$ 决定 |
| $J_1=\overline{Q_2}Q_0,K_1=Q_2Q_0$ | 两个 AND 门，各两输入 | $Q_1^+=\overline{Q_2}Q_0\overline{Q_1}+\overline{Q_2Q_0}Q_1$：$Q_2=0$ 时 $Q_1^+=Q_0+Q_1$（$Q_0=1$ 置位、否则保持）；$Q_2=1$ 时 $Q_1^+=Q_1\overline{Q_0}$（$Q_0=1$ 清零、否则保持） |
| $J_2=Q_1\overline{Q_0},K_2=\overline{Q_1}\,\overline{Q_0}$ | 两个 AND 门 | 两式都含 $\overline{Q_0}$：只有 $Q_0=0$ 时 $Q_2$ 才可能翻转（$Q_1=1$ 置 1、$Q_1=0$ 清 0） |
| 转移表填 X | $J,K$ 在"不会发生的转移"上可任取 | 标准写法是 X，填 0 不算错但不合规范 |
| 表行序 000,001,011,010… | "initially counts zero"：按计数器实走顺序排 | 不是二进制升序；两种排法要能互转 |
| 8 状态一循环 | 从 000 起 8 拍回到 000 | 所有状态都用到，无未用态 |

验证：用 6 个激励方程穷举 8 个现态，与官方次态表 8/8 一致；逐对检查相邻状态只差 1 位（格雷码性质）8/8 成立。

### 易错点

1. **XNOR 读成 XOR**：$J_0$ 前的门有小圈（XNOR），$K_0$ 前的没有（XOR）；读错一个门整张表全错。
2. **位序搞反**：$Q_2Q_1Q_0$ 中 $Q_2$ 是 MSB；000→001→011，不是 000→001→010。
3. **转移表用 0 代替 X**：$J,K$ 的无关项标准写法是 X。
4. **表按二进制升序排**：题干说"从 0 开始计数"，官方按走位顺序排；两种都能推状态图，但要与图一致。

### 变体

- 若 $J_0$、$K_0$ 两门互换（XOR 接 $J_0$、XNOR 接 $K_0$）：$Q_0^+$ 变成 $Q_2\oplus Q_1$，格雷码结构被破坏——000 变成自锁态，$100\to001\to010\to111\to100$ 是 4 态循环。
- 若问"各输出多少分频"：$Q_2$ 在 8 拍里高低各 4 拍 → $f/8$；$Q_1,Q_0$ 各 4 拍一循环 → $f/4$。
- 若题目给的是 D 触发器（第 12 章）：把激励方程换成 $D_i$ 表达式即可。

---

## 题型 11.5 分析带输入 X 的 JK 时序电路

### 识别特征

- 电路里有外部输入 X（不是时钟），两个 JK FF 的 J、K 由 X 和触发器输出经门电路给出；另有一个输出 Z。
- 表格格式特殊：每格要求写一对"(次态, Z)"，而 Z 是"沿前"的值（Mealy 输出，用现态算）。
- 问法：`write equations` → `Complete the table` → `list the state sequence ... until it first returns to 00`。
- 看到"JK + 输入 X + 输出 Z + (Q⁺, Z) 表"→ 本节。

### 原题

> **来源**：HW6 Q4 · PDF p4（作业题，无官方答案）

Q4 Analyze the synchronous sequential circuit below. Both J-K flip-flops sample the same rising edge. Repeated net labels refer to the same signal. State bits are ordered $Q_1Q_0$, with $Q_1$ as the most significant bit. Neglect propagation delays.

![图 11-4 HW6 Q4 的 JK 时序电路](img/ch11-hw6-q4-circuit.png)

*图 11-4：上方 JK FF 输出 $Q_0$，其 J、K 都接 X；下方 JK FF 输出 $Q_1$，其 J、K 由 AND 门（输入 X 与 $\overline{Q_0}$）驱动；输出 $Z$ 是 X、$\overline{Q_1}$、$\overline{Q_0}$ 的 AND。*

(1) From the diagram, write equations for $J_0$, $K_0$, $J_1$, $K_1$ and $Z$ in terms of $X$, $Q_1$, $Q_0$.
(2) Complete the table. Each entry must give the two-bit state $Q_1^+Q_0^+$ just after the rising edge, followed by the output $Z$ just before that edge, as a pair $(Q_1^+Q_0^+, Z)$.

| Present $Q_1Q_0$ | $X=0$ | $X=1$ |
|---|---|---|
| 00 | | |
| 01 | | |
| 10 | | |
| 11 | | |

(3) With $X=1$ on every edge, list the state sequence from 00 until it first returns to 00. State the present state for which $Z=1$ in this sequence.

### 官方答案

> 原卷未给答案，以下为推导答案（已用 Python 穷举验证）。

(1) $J_0=K_0=X$; $J_1=K_1=X\overline{Q_0}$; $Z=X\overline{Q_1}\,\overline{Q_0}$.

(2)

| Present $Q_1Q_0$ | $X=0$ | $X=1$ |
|---|---|---|
| 00 | (00, 0) | (11, 1) |
| 01 | (01, 0) | (00, 0) |
| 10 | (10, 0) | (01, 0) |
| 11 | (11, 0) | (10, 0) |

(3) State sequence with $X=1$: $00\to11\to10\to01\to00$. $Z=1$ at the present state $00$ (when $X=1$ and $Q_1Q_0=00$).

### 解题步骤

1. **写方程**：上面 FF 的 J、K 连在一起接 X → $J_0=K_0=X$；下面 FF 的 J、K 连在一起接 AND 门输出，AND 输入是 X 和 $\overline{Q_0}$ → $J_1=K_1=X\overline{Q_0}$；Z 的 AND 输入 X、$\overline{Q_1}$、$\overline{Q_0}$ → $Z=X\overline{Q_1}\,\overline{Q_0}$。
2. **化成闭式**：$J=K$ 时就是 T FF，$Q_0^+=X\oplus Q_0$；$Q_1^+=J_1\overline{Q_1}+\overline{K_1}Q_1=X\overline{Q_0}\,\overline{Q_1}+(\overline{X\overline{Q_0}})Q_1$。
3. **逐格算**：X=0 时 $J=K=0$ → 保持；X=1 时 $Q_0$ 翻转，且 $Q_0=0$ 时 $Q_1$ 也翻转。
4. **Z 用现态算**（"just before that edge"）：$Z=X\overline{Q_1}\,\overline{Q_0}$，只有现态 00 且 X=1 时为 1。
5. **从 00 开始迭代**：X=1 恒定时 4 拍回到 00；读出 Z=1 的现态。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么 |
|---|---|---|
| $J_0=K_0=X$ | 两条线短接后一起接 X | J=K 时触发器就是 T FF：X=1 翻转、X=0 保持 |
| $J_1=K_1=X\overline{Q_0}$ | AND 门输入 X 和 $\overline{Q_0}$（$Q_0$ 的反相输出） | $\overline{Q_0}$ 是关键：只有 $Q_0=0$ 时 $Q_1$ 才允许翻转 |
| $Z$ 用现态 | 题目说 "Z just before that edge" | Mealy 输出由"现态 + 输入"决定，不能先更新状态再算 |
| 00 行 X=1 写 (11,1) | $Q_0$ 翻转 0→1，$Q_1$ 也翻转 0→1 | 两个 FF 同一上升沿动作 |
| 11 行 X=1 写 (10,0) | $Q_0$ 翻转 1→0；此时 $\overline{Q_0}=0$ → $Q_1$ 不翻转 | 一个 FF 翻转不代表另一个也翻转 |
| 序列 00→11→10→01→00 | 把 X=1 列依次串起来 | 4 拍一循环；Z 只在现态 00 时为 1，即循环的第一拍 |

验证：穷举 4 现态 × 2 输入，次态与 Z 全部与上表一致；X=1 序列复算 $00\to11\to10\to01\to00$，Z=1 只在现态 00。

### 易错点

1. **Z 用次态算**：00 行 X=1 若用次态 11 算 Z 会得 0，正确是 1。
2. **(Z, Q⁺) 顺序写反**：题目明确 $(Q_1^+Q_0^+, Z)$。
3. **漏掉 $\overline{Q_0}$ 的上划线**：写成 $J_1=K_1=XQ_0$ 会让序列变成 00→11→01→…，完全不同。
4. **忘了两个 FF 同一沿更新**：次态是同时算出来的，不是先算一个再算另一个。
5. **序列写 8 步**：题目要求到"第一次回到 00"为止，4 步就停。

### 变体

- 若 $Z=XQ_1Q_0$：Z=1 的现态变成 11（序列中仍在 X=1 时出现一次）。
- 若 $J_0=K_0=\overline{X}$：X=0 时 $Q_0$ 每拍翻转，但 $J_1=K_1=X\overline{Q_0}=0$ 使 $Q_1$ 保持不变，于是出现 $00\leftrightarrow01$ 与 $10\leftrightarrow11$ 两条 2 态循环；X=1 时 $J_0=K_0=0$，$Q_0$ 保持不翻转，次态列变为 $00\to10$、$01\to01$、$10\to00$、$11\to11$——两列都变了，要重算表。
- 若 Z 改为用次态算（Moore 输出）：00 行 X=1 的 Z 变 0，其余行重算。

---

## 题型 11.6 分析门电路并画波形（NAND + RC 单稳态）

### 识别特征

- 电路里出现电容、电阻、反相器和反馈，输入是波形（不是时钟）；要求 "Analyze the below circuit and draw the waveforms"。
- 波形图一般给 4 行：输入 X + 三个待填节点（O、Y、Z）。
- 看到"电容 + 电阻 + 画波形"→ 本节；它不属于同步时序，但分析方法仍是同一套"逐时刻推演"。

### 原题

> **来源**：HW4 Q7 · PDF p7（作业题，无官方答案）

Q7 Analyze the below circuit and draw the waveforms.

![图 11-6 HW4 Q7 的原卷电路与待填波形](img/ch11-hw4-q7-circuit.png)

*图 11-6：HW4 Q7 原卷（p7）。NAND 门的两个输入是 X 与 O（反馈），输出为 Y；Y 经电容 C 接到节点 Z，Z 经电阻 R 接地；Z 再经反相器得到 O。题目下半部分给了 X 的波形，并给出 O 的第 1 段时间轴（“1”表示初始为高）。*

连接关系如下：

| 元件 | 连接 |
|---|---|
| NAND 门 | 输入 1 = X，输入 2 = O（输出端反馈回来），输出 = Y |
| 电容 C | 串在 Y 与节点 Z 之间（隔直） |
| 电阻 R | 节点 Z 对地 |
| 反相器 | 输入 Z，输出 O |

给出的输入波形：X 先是高电平，出现一个低电平脉冲后回到高电平；要求在 X 下方补画 O、Y、Z 三行。

### 官方答案

> 原卷未给答案，以下为推导答案（稳态 + 事件逐项推演，波形已用 Python 数值仿真核对）。

In steady state the capacitor is open, so Z is pulled to 0 by R, giving O = 1 and Y = 0 (with X = 1). The waveform is shown below ($t_0$ = falling edge of X, $t_1$ = rising edge):

| 时段 | X | Y | Z | O |
|---|---|---|---|---|
| $t<t_0$（稳态） | 1 | 0 | 0 | 1 |
| $t_0$ 之后约 RC 内 | 0 | 1 | 从 1 指数衰减到 0 | 0（负脉冲） |
| $t_0+RC<t<t_1$ | 0 | 1 | 0 | 1 |
| $t_1$ 瞬间 | 1 | 0 | 负尖峰后回到 0 | 1 |
| $t>t_1$（稳态） | 1 | 0 | 0 | 1 |

<svg width="660" viewBox="0 0 660 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HW4 Q7 四行波形：X、Y、Z、O">
  <g fill="none" stroke="#2f3e46" stroke-width="2" stroke-linejoin="round">
    <polyline points="60,28 170,28 170,58 350,58 350,28 640,28"/>
    <polyline points="60,126 170,126 170,96 350,96 350,126 640,126"/>
    <polyline points="60,182 170,182 170,152 176,154 186,161 196,168 206,173 216,177 226,180 240,181.5 250,182 350,182 353,210 363,186 372,182 640,182"/>
    <polyline points="60,246 170,246 170,276 195,276 195,246 640,246"/>
    <g stroke="#90a4ae" stroke-width="1" stroke-dasharray="4 4"><line x1="170" y1="18" x2="170" y2="292"/><line x1="350" y1="18" x2="350" y2="292"/></g>
  </g>
  <g fill="#37474f" font-family="Helvetica, Arial, sans-serif" font-size="14">
    <text x="12" y="52">X</text><text x="12" y="120">Y</text><text x="12" y="186">Z</text><text x="12" y="268">O</text>
  </g>
  <g fill="#90a4ae" font-family="Helvetica, Arial, sans-serif" font-size="11"><text x="156" y="14">t0</text><text x="336" y="14">t1</text></g>
  <g fill="#607d8b" font-family="Helvetica, Arial, sans-serif" font-size="11"><text x="196" y="146">≈ RC 放电</text><text x="380" y="196">负尖峰</text></g>
  <line x1="55" y1="305" x2="645" y2="305" stroke="#90a4ae" stroke-width="1"/>
  <text x="598" y="320" fill="#607d8b" font-size="11" font-family="Helvetica, Arial, sans-serif">t</text>
</svg>

*图 11-5：HW4 Q7 的参考波形（自绘）。X 下降沿后 Z 跳高、指数衰减，O 出负脉冲；X 上升沿处 Z 只有一个负尖峰。*

### 解题步骤

1. **先找稳态**：电容直流开路 → Z=0（R 下拉）→ O=1；X=1 时 Y=$\overline{1\cdot1}=0$。
2. **记住唯一不能突变的量**：电容两端电压 $V_C=Y-Z$ 连续，Y 一跳，Z 跟着跳同样幅度。
3. **按事件分析**：
   - X 1→0：Y 0→1（跳 +1），Z 跟着跳高 → O=0；随后 Z 经 R 放电回 0，O 回 1。
   - X 保持 0：Y=$\overline{0\cdot O}=1$，与 O 无关。
   - X 0→1：Y 1→0（跳 −1），Z 出现负尖峰，R 立刻把它拉回 0；O 仍为 1。
4. **画四行波形**，标出 $t_0$、$t_1$ 和 RC。
5. **读功能**：把 X 的下降沿变成固定宽度的负脉冲（单稳态 / 边沿检测），脉宽 $=RC\ln(V_{dd}/V_{th})\approx0.7RC$（$V_{th}=0.5V_{dd}$ 时），与 X 的低电平宽度无关。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么 |
|---|---|---|
| Z 稳态 = 0 | 电容隔直，R 提供直流通路 | 不能把 Z 当 Y 的连线 |
| X 下降沿 Z 跳高 | $V_C$ 不能突变，Y 跳 +1 → Z 跳 +1 | 这是本题唯一需要"物理"的地方 |
| O 出负脉冲 | $O=\overline{Z}$ | Z 高 → O 低 |
| 脉宽 ≈ RC | Z 经 R 放电到反相器阈值的时间 | 与门延迟无关（对比[第 09 章 锁存器与触发器](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) 题型 09.6 的门延迟窄脉冲） |
| X 上升沿 Z 负尖峰 | Y 跳 −1 耦合过去 | 负尖峰被 R 拉回 0，O 不变 |
| Y = $\overline{X}$ | 稳态下 $NAND(0,O)=1$、$NAND(1,1)=0$ | Y 是 X 的反相（只看稳态） |

验证：用 Python 数值仿真（理想 NAND + 阈值反相器 + RC 放电，$V_{th}=0.5V_{dd}$）确认三件事：长低脉冲时 $O$ 的负脉冲宽度恒为 $RC\ln2\approx0.69RC$，与 X 宽度无关；X 上升沿只产生负尖峰、$O$ 不变；当 X 的低电平短于约 $0.7RC$ 时 Y 的高电平被展宽到约 $0.7RC$。

### 易错点

1. **把电容当导线**：直接写 Z=Y；忽略"电压不能突变"，整题失去意义。
2. **忘记 R**：Z 会永远保持高，O 永远低。
3. **以为 X 上升沿产生正脉冲**：上升沿给的是负尖峰，且 O 不变。
4. **脉宽写成 X 的低电平宽度**：只要 X 的低电平长于约 $0.7RC$，脉宽就由 RC 定，与 X 宽度无关。
5. **当同步电路套**：这里没有时钟，不能套"状态在上升沿更新"的那一套。

### 变体

- 若去掉反相器（O=Z）：输出变正脉冲（高有效），其余分析不变。
- 若 X 的低电平宽度短于 $RC\ln(V_{dd}/V_{th})$（阈值取 $0.5V_{dd}$ 时约 0.7 RC）：X 上升时 Z 还没放到阈值，O 仍为 0，$NAND(1,0)=1$ → Y 不下降；要等 Z 放到阈值、O 回 1 后 Y 才变 0，于是 Y 的高电平被展宽到约 0.7 RC。
- 若 R 变大或 C 变大：脉宽变宽（≈RC）；R 太小则 Z 几乎跳不高。
- 若要求"正脉冲 + 宽度与门延迟无关"：用[第 09 章 锁存器与触发器](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) 题型 09.6 的门延迟方案，或本节输出后再加一级反相。

---
