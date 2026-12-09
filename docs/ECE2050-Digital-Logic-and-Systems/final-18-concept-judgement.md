---
title: 概念判断题（Concept Judgement）
---

# 18 概念判断题

> **真题分布**：F2024 Q1（10 分，p1）· F2025s Q1（10 分，p1）· F2025f Q1（10 分，p1）· F2026 Q1（10 分，p1）· 共 4 道题、40 句判断（每题 10 句 × 1 分）
> **考频**：★★★★★（四套期末卷的 Q1 全是这一题型，题号、分值、卷面位置都不变，是全书唯一"每卷必考且固定在开头"的章节）

> **一句话**：这一章不要求推导，只要求你把每句"概念话"翻译回定义，再用一个反例拆掉它——40 句里有 21 句是错的，错的全部出在"关键词被换掉"上。

## 这个课题在考什么

1. **形式固定**：Q1 十句话，逐句写 Y/N，1 分一句，不写过程。F2024、F2025s 卷首写 "Show all intermediate steps, except Question 1"；F2025f、F2026 写 "except Question 1 and Question 2"——都在强调这一题只要结论。
2. **覆盖面最广**：40 句横跨全书十一章，从 bit 的定义（第 01 章）到 PLA 结构（第 16 章），是全书唯一"每章都被抽查一句"的题。
3. **套路固定**：出题人只做三件事——换关键词（minimum ↔ maximum）、换主语（同步 ↔ 异步）、加绝对词（only / must / always / necessarily）。**看着像对的那句，往往就是错的**。
4. **账面分布**：40 句里 Y 19 句、N 21 句；四卷的 Y 数分别是 3 / 6 / 6 / 4，没有"全 Y"或"全 N"的卷子，拿不准时不要赌同一边。
5. **复习性价比**：1 分一句、不要过程，判断依据全是定义原话。把本章末三张汇总表背下来，比分章重读划算。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| 10 句陈述，写 Y/N | 逐句判对错 | 10 × 1 分 |
| 句中带 only / must / always / necessary | 找绝对化词，构造反例 | 1 分 |
| 句中带数字（2、4、8、100、1000、n、2n、2^k） | 心算模数、格数或延迟定义 | 1 分 |
| 句中带一对近义术语（sync/async、Mealy/Moore、SET/RESET） | 辨定义差别 | 1 分 |

## 必备知识

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 锁存器 latch（电平敏感） | 使能有效期间 Q 跟随 D（透明）；无效时保持 | F2025f(8)、F2026(10) 判 SET 态 |
| 2 | 触发器 flip-flop（边沿敏感） | 只在时钟有效沿采样 D，两沿之间 D 怎么变都不影响 Q | F2024(1) 判"D 变就变" |
| 3 | 同步计数器 synchronous counter | 所有 FF 共用**同一个**时钟，进位由组合逻辑提前算好 | F2024(4)、F2026(6) |
| 4 | 异步 / 行波计数器 asynchronous counter | 只有第一级接外部时钟，后级由前级 $Q$ 驱动（ripple） | F2024(4)(9)、F2026(6) |
| 5 | SR 锁存器状态 | SET = $Q=1$（置位），RESET = $Q=0$（复位） | F2025f(8)、F2026(10) |
| 6 | JK 触发器 $J=K=1$ | Toggle：每个有效沿翻转一次，输出频率 = 时钟频率 $/2$ | F2025s(3) |
| 7 | Mealy 机 | 输出 $=f(\text{现态},\text{输入})$，由组合逻辑直接给出，画在转移弧上 | F2024(3) |
| 8 | Moore 机 | 输出 $=f(\text{现态})$，画在状态圈内，只随状态变 | F2024(3) 的反面对照 |
| 9 | 环形计数器 ring counter | $n$ 个 FF、$n$ 个状态、模 $n$，每个状态恰有一个 1（one-hot） | F2024(2)、F2025f(9) |
| 10 | 约翰逊计数器 Johnson counter | $n$ 个 FF、$2n$ 个状态、模 $2n$ | F2025s(7) |
| 11 | 十进制计数器级联 | $k$ 片模 10 级联 → 总模 $10^k$ | F2025s(8)、F2025f(10) |
| 12 | 传播延迟 propagation delay $t_{pd}$ | 输入变化到输出稳定所需的**最大**时间（最小的是污染延迟 $t_{cd}$） | F2025f(6)、F2026(5) |
| 13 | 建立 / 保持时间 $t_{su}$ / $t_h$ | 时钟沿**之前** / **之后**数据必须稳定的最短时间 | F2026(8) |
| 14 | 万能门 universal gate | NAND、NOR 单独就能实现 AND / OR / NOT，从而实现任意逻辑 | F2024(5)(8)、F2025s(5)、F2026(1) |
| 15 | 对偶符号 dual symbol | NAND ≡ Negative-OR；NOR ≡ Negative-AND | F2025f(5) |
| 16 | 补码 two's complement | 零唯一（0000）；原码、反码才有 $+0/-0$ 两个码 | F2025f(2)、F2026(2) |
| 17 | 卡诺图 K-map | $k$ 变量 $2^k$ 格（4 变量 16 格） | F2025f(4) |
| 18 | SRAM / DRAM | SRAM 靠交叉耦合反相器，**不需刷新但易失**；DRAM 靠电容，漏电 + 破坏性读出，必须刷新 | F2024(6) |
| 19 | RAM / ROM | RAM 易失、可读写；ROM 非易失（Flash 可写但判断仍算 ROM） | F2025s(9) |
| 20 | 存储器层次 memory hierarchy | 寄存器最快最小、位于最顶层；缓存 → 主存 → 磁盘依次向下 | F2024(7)(10) |
| 21 | 解复用器 demultiplexer | 1 入 $2^n$ 出，把数据分配到选中输出线，别名 data distributor | F2025f(7) |
| 22 | 带使能的译码器 | 数据接 EN、选择接地址 → 等价于解复用器 | F2026(3) |
| 23 | 奇偶校验 parity | 偶校验 = 1 的个数为偶；奇校验 = 1 的个数为奇 | F2025s(6) |
| 24 | 单稳态 one-shot | 一个（窄）触发 → 一个由 RC 定宽的脉冲 | F2026(9) |
| 25 | PLA | 可编程 AND 阵列 + 可编程 OR 阵列（实现 SOP） | F2025s(10) |
| 26 | XOR / XNOR | XOR 输入不同为 1；XNOR（negative-XOR）输入相同为 1 | F2026(4)、F2024(8) |
| 27 | 模 2 加法 | 无进位的异或：$01\oplus 11=10$ | F2025s(2) |
| 28 | 模 $m$ 计数分频 | 模 $m$ 计数 → 输出频率 = 输入 $/m$（模 4 是 ÷4，不是 ×4） | F2026(7) |
| 29 | 周期与频率 | $f=1/T$ | F2025s(1) |
| 30 | bit | binary digit 的缩写；正逻辑下 1 = 高电平 | F2025f(1) |
| 31 | 门扇入 fan-in | 门可以有 2 个以上输入，2 输入只是画图惯例 | F2025f(3) |

## 一条通式与一张归纳表

**通式（每句判断都按这四步走，10 句 10 分钟）：**

1. **圈关键词**：`only` / `must` / `always` / `necessarily` / 数字 / 一对术语（sync-async、Mealy-Moore、setup-hold）。出现绝对化词先假定它是错的。
2. **还原定义**：把句子主体翻成"定义里的那句话"，特别检查主语和方向（谁在前、谁在后；`minimum` 还是 `maximum`；`before` 还是 `after`）。
3. **数字验证**：句中出现 $n$、$2n$、$10^k$、$2^k$、$f$、$t$ 的，当场按公式算一遍，别凭感觉。
4. **构造反例**：觉得"差不多对"的，找一个边界反例（一个输入组合、一级触发器）；找得到反例写 N，找不到才写 Y。

**看到什么 → 跳到哪条规则：**

| 卷面给出 | 要你做的事 | 本质 | 去 |
|---|---|---|---|
| D 触发器 + "whenever D changes" | 判采样时刻 | 边沿 vs 电平 | 18.1 / 第 09 章 |
| 同步 ↔ 异步、ripple | 看时钟是否共用 | 时钟接法 | 18.1 / 18.4 / 第 12、14 章 |
| Mealy / Moore + "outputs come from…" | 追输出来源 | 组合逻辑 vs 状态存储器 | 18.1 / 第 15 章 |
| ring / Johnson + 模数、触发器数 | 套 $n$ / $2n$ | 状态数 = 有效编码数 | 18.2 / 18.3 / 第 13 章 |
| 十进制计数器 + 模 100 / 1000 | 数 10 的指数 | 级联相乘 | 18.2 / 18.3 / 第 14 章 |
| `minimum` / `maximum` + delay | 认准延迟种类 | $t_{pd}$ 最大、$t_{cd}$ 最小 | 18.3 / 18.4 / 第 10 章 |
| setup / hold + before / after | 交换 or 不交换 | 沿前 vs 沿后 | 18.4 / 第 10 章 |
| 万能门 + "only NAND / only NOR" | 判能否单独实现 | 布尔完备性 | 18.1 / 18.2 / 18.4 / 第 05 章 |
| SRAM / DRAM / RAM / ROM + refresh / volatile | 判刷新与掉电 | 存储机理 | 18.1 / 18.2 / 第 16 章 |
| 数字表示 + "two representations for 0" | 数零的编码数 | 补码唯一 | 18.3 / 18.4 / 第 02 章 |
| K-map + 格数 / 变量数 | $2^k$ | 格雷码排布 | 18.3 / 第 06 章 |
| demux / decoder + enable | 判数据分配 | 1 入多出 | 18.3 / 18.4 / 第 07 章 |
| one-shot / 单脉冲 | 一个触发一个脉冲 | 单稳态 | 18.4 / 第 13 章 |
| 频率 + 分频 / 倍频 | 套 $f_{out}=f_{in}/m$ | 计数器分频 | 18.2 / 18.4 |

---

## 题型 18.1 F2024 Q1：定义关键词被换掉（错句最多的一份）

### 识别特征

- 卷面固定是 "Are the following statements necessarily true (Y) or not (N)?"，10 句编号 (1)–(10)，每句一行，不要求写理由。
- 十句来自十个不同章节，句子之间没有依赖，**可以跳着做**：先做有数字的、有把握的，再回来处理术语对。
- 本卷特征：正确率最低的一份（只有 3 句 Y），且三处错误都出在"把 A 的定义安到 B 头上"——触发器当锁存器、异步当同步、SRAM 当 DRAM。

### 原题

> **来源**：F2024 Q1（10 分）· PDF p1（官方答案印在同页 Solution 区）· 卷首 Date: May 16, 2023

1. (1) An edge-triggered D flip-flop changes states whenever the D input changes.
2. (2) A ring counter can use one flip-flop to represent two states in its sequence.
3. (3) For the Mealy machine, the outputs come directly from the combinational logic and not the memory.
4. (4) A synchronous counter is also known as an asynchronous counter.
5. (5) NAND gates can be used to produce the AND functions.
6. (6) Static RAM (SRAM) must be periodically refreshed to retain data.
7. (7) Registers are at the top of a memory hierarchy.
8. (8) A 2-input NAND gate and a 2-input negative-XOR gate have the same function.
9. (9) In the design of asynchronous counters with J-K flip-flops, all flip-flops should be connected to the same clock.
10. (10) In a computer, the overall processing speed is usually limited by the processor, not the memory.

### 官方答案

> (1) N　(2) N　(3) Y　(4) N　(5) Y　(6) N　(7) Y　(8) N　(9) N　(10) N
>
> 一行写全：**N N Y N Y N Y N N N**（Y 3 句、N 7 句）

### 解题步骤

1. **先扫绝对词和数字**：本卷出现 `whenever`(1)、`two`(2)、`all`(9)、`periodically`(6)，先给这四句打问号，默认它们可能是陷阱句。
2. **逐句还原定义**：把句子读成"这一章的定义原话是什么"，重点核对主语（谁跟随谁）与方向（同步还是异步、刷新还是不刷新）。
3. **对存疑句构造反例**：例如 (8) 取 $A=0,B=1$，NAND 出 1、XNOR 出 0，一句反例即可判 N；(2) 取一个触发器，环里只有一个 1，只有一个状态。
4. **最后统一成一行 Y/N**：按题号顺序誊写，避免串行错位；本卷 N 多，写完后不要再"凭直觉"改答案。

### 答案复盘

**逐句表：**

| # | 原句（英文原文） | 答案 | 依据（英文 1–2 句） | 中文解释 | 关联章节 |
|---|---|---|---|---|---|
| 1 | An edge-triggered D flip-flop changes states whenever the D input changes. | N | Edge-triggered means sampling only at the active clock edge; changes of D between edges do not affect Q. | 边沿触发只在时钟沿采样，两沿之间 D 怎么变都不改 Q；"D 一变就变"是电平敏感锁存器的行为 | [第 09 章](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| 2 | A ring counter can use one flip-flop to represent two states in its sequence. | N | An $n$-flip-flop ring has $n$ states, one flip-flop per state; a single flip-flop gives only one state. | 环形计数器每个状态恰有一个 1（one-hot），$n$ 个触发器只有 $n$ 个状态，一位触发器撑不出两个状态 | [第 13 章](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| 3 | For the Mealy machine, the outputs come directly from the combinational logic and not the memory. | Y | Mealy output is produced by the output combinational logic from present state and present input; the state memory only stores the state. | Mealy 输出 $=f(\text{现态},\text{输入})$，由输出组合逻辑直接给出，不经过状态存储器——这正是它相对 Moore 的定义特征 | [第 15 章](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| 4 | A synchronous counter is also known as an asynchronous counter. | N | Synchronous counters share one clock; asynchronous (ripple) counters clock each stage from the previous Q — the two names are opposites. | 同步计数器的所有触发器共用一个时钟；异步（行波）计数器逐级以前级 $Q$ 当时钟。两者是相反的分类，不是别名 | [第 12 章](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) |
| 5 | NAND gates can be used to produce the AND functions. | Y | NAND is universal: a NAND followed by an inverter gives AND, $AB=\overline{\overline{AB}}$. | NAND 是万能门；把两个输入并在一起当反相器，NAND 后接一个反相器就是 AND | [第 05 章](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) |
| 6 | Static RAM (SRAM) must be periodically refreshed to retain data. | N | SRAM holds bits in cross-coupled inverters and needs no refresh while powered; only DRAM (capacitor leakage + destructive read) must be refreshed. | SRAM 用交叉耦合反相器存位，通电期间不用刷新，但仍**易失**；必须周期刷新的是 DRAM | [第 16 章](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) |
| 7 | Registers are at the top of a memory hierarchy. | Y | Registers are the fastest and smallest level, at the top of the hierarchy (registers → cache → main memory → disk). | 寄存器最快、最小、最贵，位于存储器层次的最顶端（CPU 内，离运算器最近） | [第 16 章](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) |
| 8 | A 2-input NAND gate and a 2-input negative-XOR gate have the same function. | N | NAND and XNOR differ on 3 of 4 input rows: for $A=0,B=1$ NAND $=1$ but XNOR $=0$; negative-XOR means XNOR, not NAND. | NAND 与 XNOR（negative-XOR）不是同一函数：11 时 NAND 出 0、XNOR 出 1；01/10 时 NAND 出 1、XNOR 出 0 | [第 05 章](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) |
| 9 | In the design of asynchronous counters with J-K flip-flops, all flip-flops should be connected to the same clock. | N | In ripple design only the first flip-flop is clocked by the external clock; each later stage is clocked by the previous $Q$ (with $J=K=1$ it toggles on every such edge). | 异步计数器只有第一级接外部时钟，后级用前级 $Q$ 当时钟；"所有触发器接同一时钟"恰恰是同步计数器的接法 | [第 14 章](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| 10 | In a computer, the overall processing speed is usually limited by the processor, not the memory. | N | The processor is much faster than main memory; overall speed is limited by memory access (the memory wall), which is why caches exist. | 处理器比主存快得多，整机速度受主存访问拖累（存储器墙），缓存正是为此而设 | [第 16 章](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) |

**按知识点归类复盘：**

**A 组（1、4、9）——一句话三个词：边沿、同步、异步。** 三句是同一个"时钟"知识点的三种问法。(1) 问采样时刻：触发器是边沿器件，"whenever D changes" 描述的是 EN=1 的 D 锁存器，故 N。(4) 问命名：同步/异步是**时钟接法**的对立，不是同一事物的两个名字，故 N。(9) 问接法：异步计数器逐级 ripple，只有第一级接外部时钟，故 N。三句全 N，考点都是"时钟"两个字，会一句就会三句。

**B 组（2、7）——把数量塞错了地方。** (2) ring counter 是 one-hot 编码，每个状态用一个触发器表示，所以 $n$ 个触发器 = $n$ 个状态；一个触发器在环里只剩一个 1，转不出第二个状态，故 N。(7) 相反，是一句"纯记忆题"：寄存器最快最贵最小，位于存储器层次最顶端，故 Y。这一组说明本卷不全是否定句——判断依据是定义，不是语感。

**C 组（3）——Mealy 与 Moore 的唯一差别。** Mealy 输出 $=f(\text{现态},\text{输入})$，由输出组合逻辑给出，在状态图上画在"转移弧"上；Moore 输出 $=f(\text{现态})$，接在状态记忆的输出上，画在"状态圈内"。句子说 Mealy 的输出"直接来自组合逻辑、不来自存储器"，正是定义原话，故 Y。

**D 组（5、8）——万能门不等于随便哪个门。** (5) NAND 可造 AND（NAND + 反相器），是万能门，故 Y。(8) 但 NAND 不是 XNOR：negative-XOR 的 negative 修饰的是 XOR，指"输入取反的 XOR"，即 XNOR。两函数在 01、10、11 三行上都不同，故 N。本卷最容易"看着像对"的就是这一句。

**E 组（6、10）——存储器的两个常见错觉。** (6) SRAM 不用刷新（交叉耦合反相器自保持），但"static"只说明不用刷新，不代表断电保留；需要刷新的是 DRAM，故 N。(10) 处理器不是系统瓶颈，主存访问才是，故 N。两句合起来是一条：存储器是慢的那一头。

**验证**：Python（`_final_work/verify/ch18-verify.py`）穷举核对——D 触发器在两个时钟沿之间 8 次 D 抖动全部不改变 Q；ring 计数器 $n=1,2,3,4,8$ 的状态数恒为 $n$；NAND 与 XNOR 的 4 行真值表有 3 行不同；同步 / 异步时钟映射分别只有 1 个 / $n$ 个时钟源。全部与官方答案一致，本卷无勘误。

### 易错点

- **把 (1) 判成 Y**：把"触发器"读成"锁存器"。触发器只在时钟沿看 D，"D 一变就变"是锁存器 EN=1 的行为。
- **把 (4) 判成 Y**：以为"异步计数器"是"同步计数器"的另一种叫法。二者反义；题面出现 "all flip-flops connected to the same clock" 时，那是同步的定义。
- **把 (9) 判成 Y**：看到 "asynchronous counters with J-K flip-flops" 以为 J-K 只能同步。异步 J-K 计数器每级用前级 $Q$ 当时钟、令 $J=K=1$ 翻转即可。
- **把 (6) 判成 Y**：把 "static" 理解成"永远保持"。static 只表示不用刷新；SRAM 与 DRAM 一样易失。
- **把 (8) 判成 Y**：negative-XOR 字面像"NAND 的否定写法"。记住这条：**negative 在 OR/XOR 前 = 输入端取反**，negative-OR ≡ NAND，negative-AND ≡ NOR，negative-XOR ≡ XNOR。

### 变体

把本卷的 N 句改成 Y 句，是这份卷最容易再考的形式：

1. (1) → *An edge-triggered D flip-flop changes state only at the active clock edge.*（Y）
2. (4) → *In a synchronous counter all flip-flops are clocked by the same clock.*（Y）
3. (8) → *A 2-input NAND gate and a 2-input negative-OR gate have the same function.*（Y，negative-OR ≡ NAND）
4. (9) → *In an asynchronous counter only the first flip-flop is driven by the external clock.*（Y）

---

## 题型 18.2 F2025s Q1：数字换算题（能用算式判的占一半）

### 识别特征

- 同样 10 句 Y/N，但本卷有 6 句可以直接算：(1) $f=1/T$、(2) 模 2 加法、(3) JK 分频、(6) 奇偶位、(7)(8) 计数器模数——算出来就知道对错，不用背定义。
- 卷面特征：句子短、数字多；出现 $1/T$、6 kHz、11010101、modulus-8、modulus of 100 这类可验算的量。
- 做题顺序建议：先做数字句（本卷的 1、2、3、6、7、8），再做纯概念句（4、5、9、10），最后回头检查 Y/N 比例。

### 原题

> **来源**：F2025s Q1（10 分）· PDF p1（官方答案印在同页 Solution 区）· 卷首 Date: May 12, 2025

1. (1) In a certain digital waveform, the clock period is $T$. Its frequency is $1/T$.
2. (2) The modulo-2 sum of 01 and 11 is 100.
3. (3) A JK flip flop with $J=1$ and $K=1$ has a 6 KHz clock input. The $Q$ output is a 3 KHz square wave.
4. (4) VHDL is a type of hardware description language.
5. (5) Any Sum-of-Product expression can be implemented using only NOR gates.
6. (6) The code 11010101 exhibits even polarity.
7. (7) A modulus-8 Johnson counter requires 8 flip-flops.
8. (8) To achieve a modulus of 100, ten decade counters are required.
9. (9) RAM is volatile while ROM is nonvolatile.
10. (10) The Programmable Logic Array has an AND array followed by an OR array.

### 官方答案

> (1) Y　(2) N　(3) Y　(4) Y　(5) Y　(6) N　(7) N　(8) N　(9) Y　(10) Y
>
> 一行写全：**Y N Y Y Y N N N Y Y**（Y 6 句、N 4 句）

### 解题步骤

1. **先做能算的**：(1) 代 $f=1/T$；(2) 按位异或；(3) 数沿、算周期；(6) 数 1 的个数；(7) 套 $2n$；(8) 套 $10^k$。六句在草稿上各写一行算式，不凭记忆。
2. **再做术语句**：(4) VHDL 是什么、(5) NOR 是否万能、(9) 易失性、(10) PLA 结构。这四句考"有没有读过"。
3. **检查数字句的陷阱方向**：本卷数字句大多朝"看起来合理但差一个因子"的方向出——$10^2$ 写成十片、$2n$ 写成 $n$、$f/2$ 写成 $f$。算完再对一遍量纲。
4. **誊写**：本卷 Y 偏多（6 句），N 只有 4 句；若算完发现 N 超过 5 句，回头复查 (5)(9)(10) 这类"读起来像对"的概念句。

### 答案复盘

**逐句表：**

| # | 原句（英文原文） | 答案 | 依据（English 1–2 sentences） | 中文解释 | 关联章节 |
|---|---|---|---|---|---|
| 1 | In a certain digital waveform, the clock period is $T$. Its frequency is $1/T$. | Y | Period and frequency are reciprocal: $f=1/T$ (e.g. $T=20$ ms → 50 Hz). | 周期与频率互为倒数，$f=1/T$；这是波形的基本定义 | [第 01 章](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion) |
| 2 | The modulo-2 sum of 01 and 11 is 100. | N | Modulo-2 addition is bitwise XOR with no carry: $01\oplus 11=10$ (= 2); $100$ comes from ordinary addition $01+11=100$. | 模 2 加法就是无进位异或，$01\oplus 11=10$；$100$ 是带进位的普通二进制加法 | [第 01 章](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion) |
| 3 | A JK flip flop with $J=1$ and $K=1$ has a 6 KHz clock input. The $Q$ output is a 3 KHz square wave. | Y | With $J=K=1$ the flip-flop toggles once per active edge, so $Q$ completes one cycle every two clock periods: $f_Q=6/2=3$ kHz. | $J=K=1$ 是翻转态，每个时钟沿翻一次，$Q$ 两个时钟周期完成一个周期 → 二分频，6 kHz 变 3 kHz | [第 12 章](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) |
| 4 | VHDL is a type of hardware description language. | Y | VHDL (VHSIC Hardware Description Language) is an HDL used to model, simulate and synthesize digital hardware. | VHDL 是硬件描述语言（HDL），用于建模、仿真与综合，与 Verilog 同类 | [第 17 章](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in) |
| 5 | Any Sum-of-Product expression can be implemented using only NOR gates. | Y | NOR is universal: NOT = NOR $(x,x)$, OR = NOR + inverter, AND via De Morgan, so every SOP expression can be built. | NOR 是万能门：NOT、OR、AND 都能用 NOR 拼出，因此任意与或式都能只用 NOR 实现 | [第 05 章](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) |
| 6 | The code 11010101 exhibits even polarity. | N | Even parity requires an even number of 1s; 11010101 has five 1s, so it is odd parity. | 偶校验要求 1 的个数为偶；11010101 有五个 1，是奇校验（odd parity） | [第 08 章](/ECE2050-Digital-Logic-and-Systems/final-08-adders-and-parity) |
| 7 | A modulus-8 Johnson counter requires 8 flip-flops. | N | A Johnson counter with $n$ flip-flops has $2n$ states, so modulus 8 needs $n=4$ flip-flops. | 约翰逊计数器 $n$ 个触发器有 $2n$ 个状态，模 8 只需 4 个触发器，不是 8 个 | [第 13 章](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| 8 | To achieve a modulus of 100, ten decade counters are required. | N | $k$ cascaded decade counters give modulus $10^k$; $10^2=100$ needs two counters, ten would give $10^{10}$. | $k$ 片模 10 级联总模 $10^k$；模 100 两片就够，十片是 $10^{10}$ | [第 14 章](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| 9 | RAM is volatile while ROM is nonvolatile. | Y | RAM loses its contents when power is removed; ROM retains data without power. | RAM 断电即失（易失），ROM 断电保留（非易失）；这是两类存储器的基本分工 | [第 16 章](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) |
| 10 | The Programmable Logic Array has an AND array followed by an OR array. | Y | A PLA consists of a programmable AND array feeding a programmable OR array, implementing SOP directly. | PLA = 可编程 AND 阵列 + 可编程 OR 阵列，先与后或，正好实现与或式（SOP） | [第 16 章](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) |

**按知识点归类复盘：**

**A 组（1、2、6）—— 三句都是"当场能算"的数字基础。** (1) 周期频率互为倒数，$f=1/T$，直接 Y。(2) 关键在 "modulo-2"：模 2 加法是无进位的按位异或，$01\oplus 11=10$；出题人故意写了普通加法才有的 $100$，故 N。(6) 数 1：11010101 共五个 1，奇校验，故 N。三句错一句都是"算错"而不是"没背到"，属于必须拿下的分。

**B 组（3、7、8）—— 三个计数器数字题，考"乘还是除"。** (3) $J=K=1$ 时每个沿翻转一次，$Q$ 两个时钟周期一个完整周期，$6/2=3$ kHz，故 Y。(7) Johnson 计数器 $n$ 个触发器 $2n$ 个状态，模 8 要 $n=4$；句子把触发器数当成模数，故 N。(8) $k$ 片模 10 级联总模 $10^k$，模 100 要两片；"十片"是 $10^{10}$，故 N。三句共用一条：**计数器的模数来自状态数，不来自器件数**。

**C 组（5）—— 万能门。** 判据是布尔完备性：NOR 能造 NOT（输入并接）、OR（NOR 后接反相器）、AND（德摩根），所以任意 SOP 都能只用 NOR 实现，故 Y。注意"only NOR"不等于"只用一个 NOR"，而是"连线和门型只用 NOR"。

**D 组（9、10）—— 存储器与可编程逻辑。** (9) RAM 易失、ROM 非易失，Y。(10) PLA 的固定结构是"可编程与阵列 → 可编程或阵列"，与 ROM 的"固定与阵列 + 可编程或阵列"、PAL 的"可编程与 + 固定或"要分清，本句 Y。

**E 组（4）—— 送分句。** VHDL = VHSIC Hardware Description Language，硬件描述语言；同类的还有 Verilog。看到 "hardware description language" 直接 Y。

**验证**：Python（`_final_work/verify/ch18-verify.py`）核对——$1/T$ 在 $T=1$ ms、$20$ ms 下与 $f$ 互倒；$01\oplus 11=10$ 而普通加法得 $100$；JK 12 个沿后 $Q$ 走完 6 个周期（3 kHz）；Johnson $n=2,3,4$ 状态数分别为 $4,6,8$，模 8 需 $n=4$；11010101 的 1 个数为 5；16 种两变量函数全部可用 NOR 拼出；$10^2=100$、$10^3=1000$、$10^{10}\ne 100$。全部与官方答案一致，本卷无勘误。

### 易错点

- **(2) 用普通加法**：把 "modulo-2 sum" 读成 "sum"，写出 $100$。模 2 加法没有进位，逐位异或。
- **(3) 分频方向反了**：JK 翻转是二分频，6 kHz 出 3 kHz；若把 $Q$ 当每次沿都取反且数错沿，会算成 6 kHz 或 12 kHz。记住：**一个完整方波周期 = 两个沿**。
- **(6) 数 1 数错**：11010101 是 5 个 1（不是 4 个），奇校验。偶校验的码要 1 的个数为偶数。
- **(7) 用 ring 的公式套 Johnson**：ring 是模 $n$，Johnson 是模 $2n$；也别套 $2^n$（那是二进制计数器）。
- **(8) 把 $10^k$ 记成 $10k$**：模 100 是 $10^2$（两片），模 1000 是 $10^3$（三片）。十片模 10 是 $10^{10}$。

### 变体

本卷最容易再考的改法，是把 N 句修成 Y 句：

1. (2) → *The modulo-2 sum of 01 and 11 is 10.*（Y）
2. (3) → *A T flip-flop with $T=1$ and a 6 kHz clock produces a 3 kHz square wave.*（Y，换成 T 触发器，同一考点）
3. (7) → *A modulus-8 Johnson counter requires four flip-flops.*（Y）
4. (8) → *To achieve a modulus of 1000, three decade counters are required.*（Y）

---

## 题型 18.3 F2025f Q1：术语对照题（定义成对出现）

### 识别特征

- 本卷的句子几乎都是"成对术语"里挑一个说错：最大/最小延迟、SET/RESET、ring/Johnson、MUX/demux、补码/反码、AND 的扇入、对偶符号。
- 数字句只有两句（K-map格数、十进制级联），其余八句靠定义与符号记忆。
- 卷面特征：出现 "the dual symbol"、"is essentially"、"is considered to be" 这类"等价/命名"句式——这类句子判的是"名字对不对"，不是"功能对不对"。
- 本卷 Y 6 句、N 4 句，错的四句全部是"术语配错"：(2) 补码配反码的性质、(3) 扇入、(4) 格数、(6) 延迟种类。

### 原题

> **来源**：F2025f Q1（10 分）· PDF p1（官方答案印在同页 Solution 区）· 卷首 Date: Dec 20, 2025

1. (1) Bit is the abbreviation of Binary digit.
2. (2) Two's complement representation for signed integers have two representations for 0.
3. (3) AND gates can only have two inputs.
4. (4) A 4-variable Karnaugh map has 8 cells.
5. (5) The dual symbol for a NOR gate is a negative-AND symbol.
6. (6) Propagation delay is the minimum delay from input to output.
7. (7) A demultiplexer is essentially a data distributor.
8. (8) A latch is considered to be in SET state when the $Q$ output is high.
9. (9) The modulus of an $n$-bit ring counter is $n$.
10. (10) To achieve a modulus of 1000, three decade counters are required.

### 官方答案

> (1) Y　(2) N　(3) N　(4) N　(5) Y　(6) N　(7) Y　(8) Y　(9) Y　(10) Y
>
> 一行写全：**Y N N N Y N Y Y Y Y**（Y 6 句、N 4 句）

### 解题步骤

1. **先分类**：把 10 句按"数制 / 门与符号 / 布尔与 K-map / 延迟 / 模块识别"分组，每组内部互相印证（同组句子的判据常常是同一条定义）。
2. **符号题画小图**：第 (5) 句在草稿上画 NOR 符号 → 推泡泡到输入端 → 得到 negative-AND；第 (7) 句画 1 入 4 出的 demux 框图。画一次比背十次牢。
3. **数字题套公式**：$k$ 变量 K-map $2^k$ 格；$n$ 位 ring 模 $n$；$k$ 片十进制级联模 $10^k$。
4. **延迟题认"最大"**：$t_{pd}$ 是最大延迟（worst case），$t_{cd}$ 才是最小延迟；句子把 minimum 安到 propagation delay 上，直接 N。

### 答案复盘

**逐句表：**

| # | 原句（英文原文） | 答案 | 依据（English 1–2 sentences） | 中文解释 | 关联章节 |
|---|---|---|---|---|---|
| 1 | Bit is the abbreviation of Binary digit. | Y | "Bit" is a contraction of binary digit; positive logic maps 1 to HIGH and 0 to LOW. | bit 是 binary digit（二进制位）的缩写；正逻辑下 1 对应高电平 | [第 01 章](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion) |
| 2 | Two's complement representation for signed integers have two representations for 0. | N | Two's complement has a single zero code (0000); it is sign-magnitude and one's complement that have $+0$ and $-0$. | 补码的零唯一（0000）；原码与反码才有 $+0/-0$ 两个零码，句子把补码与它们混了 | [第 02 章](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic) |
| 3 | AND gates can only have two inputs. | N | Gate fan-in is not limited to two; 3-, 4-input AND gates are standard, and 2-input symbols are only a drawing convention. | 门的扇入不限于 2；3 输入、4 输入 AND 都是标准门，教材只画 2 输入是为了画图方便 | [第 06 章](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) |
| 4 | A 4-variable Karnaugh map has 8 cells. | N | A $k$-variable K-map has $2^k$ cells, so 4 variables give 16 cells (a $4\times 4$ grid). | $k$ 变量卡诺图有 $2^k$ 格：4 变量是 $4\times 4=16$ 格，不是 8 格 | [第 06 章](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) |
| 5 | The dual symbol for a NOR gate is a negative-AND symbol. | Y | Bubble-pushing / De Morgan: $A+B=\overline{\overline A\cdot\overline B}$, so NOR ≡ Negative-AND (input bubbles + AND body). | 把输出端的泡泡推到两个输入端，OR 门身翻成 AND → NOR 的对偶符号是负与门（negative-AND） | [第 05 章](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) |
| 6 | Propagation delay is the minimum delay from input to output. | N | Propagation delay is the maximum (worst-case) delay; the minimum is the contamination delay $t_{cd}$. | 传播延迟是输入变化到输出稳定所需的**最大**时间（最坏情况）；最小延迟叫污染延迟 $t_{cd}$ | [第 10 章](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters) |
| 7 | A demultiplexer is essentially a data distributor. | Y | A demux routes one data input to one of $2^n$ outputs selected by $n$ select bits — literally distributing data, hence "data distributor". | 解复用器把 1 路数据分配到 $2^n$ 根输出线中的选中一根，所以又叫数据分配器（data distributor） | [第 07 章](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders) |
| 8 | A latch is considered to be in SET state when the $Q$ output is high. | Y | SET means writing 1 to the latch, i.e. $Q=1$; RESET means $Q=0$. | SET（置位）就是把锁存器写成 1，即 $Q$ 为高；RESET（复位）对应 $Q$ 为低 | [第 09 章](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| 9 | The modulus of an $n$-bit ring counter is $n$. | Y | An $n$-stage ring counter has $n$ states (one-hot code rotates), so its modulus is $n$. | $n$ 位环形计数器有 $n$ 个状态（one-hot 码循环移位），模数就是 $n$ | [第 13 章](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| 10 | To achieve a modulus of 1000, three decade counters are required. | Y | Three cascaded decade counters give $10\times 10\times 10=10^3=1000$. | 三片模 10 计数器级联，总模 $10^3=1000$，正好三片 | [第 14 章](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |

**按知识点归类复盘：**

**A 组（1、2）—— 数制与表示。** (1) 纯定义：bit = binary digit 的缩写，Y。(2) 四种表示法的"零的个数"是常考点：原码两个零、反码两个零、补码一个零。句子把"两个零"安给补码，故 N。判据一句话：**补码零唯一**。

**B 组（3、5）—— 门的三件事：扇入、符号、对偶。** (3) 门可以有任意多个输入，2 输入只是画图惯例，N。(5) 对偶符号靠推泡泡：NAND 的对偶是 negative-OR，NOR 的对偶是 negative-AND；句子说 NOR 的对偶是 negative-AND，Y。注意别把 (5) 的反向记混——这是本卷唯一的"符号记忆题"。

**C 组（4）—— 卡诺图格数。** $k$ 变量 $2^k$ 格：2 变量 4 格、3 变量 8 格、4 变量 16 格、5 变量 32 格。句子说 8 格，是把 4 变量记成 3 变量，N。

**D 组（6、8）—— 时序器件的两个"方向"定义。** (6) 传播延迟 $t_{pd}$ 是**最大**延迟（最坏情况），最小的是污染延迟 $t_{cd}$，故 N。(8) SET/RESET 是状态命名，SET = $Q$ 高、RESET = $Q$ 低，故 Y。两句都在考"方向/极性别搞反"。

**E 组（7、9、10）—— 三个模块的识别。** (7) demux = 1 入多出的数据分配器，Y。(9) ring 计数器模 $n$（每状态一个触发器），Y。(10) 三片模 10 = $10^3$，Y。这一组是记忆分，三个都 Y，别因为前面 N 多就手抖改答案。

**验证**：Python（`_final_work/verify/ch18-verify.py`）核对——4 变量 K-map为 $2^4=16$ 格；4 位补码只有 $x=0$ 编码为 0000（1 个零码），反码有 0000/1111 两个零码；3 输入 AND 与 2 输入级联等价；NOR 与 negative-AND 的 4 行真值表全等；ring 计数器 $n=1,2,3,4$ 状态数恒为 $n$；三片模 10 总模 $10^3=1000$。全部与官方答案一致，本卷无勘误。

### 易错点

- **(2) 补码与反码/原码混淆**：补码零唯一；反码、原码才有两个零。看到 "two representations for 0" 先想"这是反码的性质"。
- **(3) 把画图惯例当限制**：教材画 2 输入 AND 是为了图面干净，不代表物理上只能 2 输入。看到 "can only have two inputs" 基本可以判 N。
- **(4) 把列数当格数**：4 变量 K-map是 $4\times 4$ 的网格——4 行 4 列共 16 格，不是 8。
- **(6) 延迟种类反向**：propagation delay = 最大；contamination delay = 最小。考试喜欢把 minimum 与 propagation delay 拼在一起考。
- **(5) 对偶符号记反**：NAND ↔ negative-OR，NOR ↔ negative-AND。口诀：**输出反 + 输入反，门身翻面**。

### 变体

1. (2) → *Two's complement representation has a single representation for 0.*（Y）
2. (3) → *AND gates can have more than two inputs.*（Y）
3. (4) → *A 4-variable Karnaugh map has 16 cells.*（Y）
4. (6) → *Propagation delay is the maximum delay from input to output.*（Y）

---

## 题型 18.4 F2026 Q1：最新一卷（三句与 F2025f 重复）

### 识别特征

- 十年内最新一卷（May 9, 2026），命题风格与 F2025f 一脉相承：**三句与 F2025f 逐字相同**——(2) 补码两个零、(5) 传播延迟 minimum、(10) 锁存器 SET 态——说明题库在"易错概念"上高度复用。
- 本卷新增两类高频套路：**方向词**（before/after、times/divided by）与 **"合适组合"**（a suitable combination of only NAND gates）。
- 十句里 6 句 N、4 句 Y，与 F2025s 的分布正好相反；做题时不要沿用上一卷的"感觉"。
- (7) 句有个小笔误 "A module-4 counter"（应为 modulus-4），不影响判题。

### 原题

> **来源**：F2026 Q1（10 分）· PDF p1（官方答案印在同页 Solution 区）· 卷首 Date: May 9, 2026

1. (1) A suitable combination of only NAND gates is sufficient to construct an adder.
2. (2) Two's complement representation for signed integers have two representations for 0.
3. (3) A decoder with an enable input can be used as a substitute for a demultiplexer.
4. (4) The XOR gate output is true only when the inputs are the same.
5. (5) Propagation delay is the minimum delay from input to output.
6. (6) Cascading two asynchronous counters will always result in a synchronous counter.
7. (7) A module-4 counter generates a clock signal with a frequency four times of the input clock.
8. (8) The setup time is the minimum time a data input must be stable after the clock edge.
9. (9) A one-shot circuit generates a single output pulse in response to an input trigger.
10. (10) A latch is considered to be in SET state when the $Q$ output is high.

### 官方答案

> (1) Y　(2) N　(3) Y　(4) N　(5) N　(6) N　(7) N　(8) N　(9) Y　(10) Y
>
> 一行写全：**Y N Y N N N N N Y Y**（Y 4 句、N 6 句）

### 解题步骤

1. **先标出"上一卷原句"**：(2)(5)(10) 与 F2025f 完全相同，答案也相同（N / N / Y），看到就秒答，把时间省给方向词句。
2. **圈方向词**：before/after（8）、times/divided（7）、always（6）、only（4）、minimum（5）——本卷 6 句 N 里有 5 句栽在方向或绝对词上。
3. **判"合适组合"题**：(1) 出现 "only NAND" + "suitable combination"，考的是 NAND 万能性（第 08 章的加法器可用 NAND 拼），判 Y 只需确认 NAND 能造 XOR。
4. **模块题画框图**：(3) 画 2-4 译码器 + EN，把数据接 EN、地址接选择端，输出就是 demux 的行为；(9) 画 one-shot：一个窄触发 → 一个 RC 定宽脉冲。
5. **誊写并复核 Y 数**：本卷 Y 4 句（1、3、9、10）。

### 答案复盘

**逐句表：**

| # | 原句（英文原文） | 答案 | 依据（English 1–2 sentences） | 中文解释 | 关联章节 |
|---|---|---|---|---|---|
| 1 | A suitable combination of only NAND gates is sufficient to construct an adder. | Y | NAND is universal: NOT, AND, OR and XOR can all be built from NANDs, so a full adder can be realized with a suitable NAND network. | NAND 是万能门，反相器、与、或、异或都能用 NAND 拼出，因此全加器可以用 NAND 网络搭成 | [第 08 章](/ECE2050-Digital-Logic-and-Systems/final-08-adders-and-parity) |
| 2 | Two's complement representation for signed integers have two representations for 0. | N | Two's complement has a unique zero; sign-magnitude and one's complement have $+0$ and $-0$. | 补码零唯一；原码与反码才有 $+0/-0$ 两个零码（与 F2025f(2) 逐字相同） | [第 02 章](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic) |
| 3 | A decoder with an enable input can be used as a substitute for a demultiplexer. | Y | Feed data into EN and select bits into the address inputs of a decoder with enable; the active output then carries the data, so it acts as a demultiplexer. | 把数据接译码器的使能端 EN、选择位接地址端，被选中的输出就携带数据——这正是解复用器的功能 | [第 07 章](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders) |
| 4 | The XOR gate output is true only when the inputs are the same. | N | XOR outputs 1 when the inputs differ; output 1 for equal inputs is XNOR. | XOR 是"不同为 1、相同为 0"；"相同为 1"是 XNOR（同或） | [第 05 章](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) |
| 5 | Propagation delay is the minimum delay from input to output. | N | Propagation delay is the maximum (worst-case) delay; the minimum is the contamination delay $t_{cd}$. | 传播延迟是**最大**延迟；最小延迟是污染延迟 $t_{cd}$（与 F2025f(6) 逐字相同） | [第 10 章](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters) |
| 6 | Cascading two asynchronous counters will always result in a synchronous counter. | N | Cascading keeps the ripple clocking: only the first stage sees the external clock, so the result is still an asynchronous (ripple) counter. | 级联不改变行波结构：只有第一级接外部时钟，结果仍是异步计数器；"异步 + 异步 = 同步"没有依据 | [第 14 章](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| 7 | A module-4 counter generates a clock signal with a frequency four times of the input clock. | N | A modulus-4 counter divides the input clock by 4: $f_{out}=f_{in}/4$, not $4f_{in}$. | 模 4 计数器是四分频：输出频率 $=f_{in}/4$，不是四倍频 | [第 14 章](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| 8 | The setup time is the minimum time a data input must be stable after the clock edge. | N | Setup time is the minimum stable time *before* the clock edge; the time after the edge is the hold time. | 建立时间是时钟沿**之前**数据必须稳定的最短时间；沿之后的那段是保持时间（hold time） | [第 10 章](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters) |
| 9 | A one-shot circuit generates a single output pulse in response to an input trigger. | Y | A one-shot (monostable multivibrator) has one stable state: each trigger produces one pulse whose width is set by the RC time constant. | 单稳态电路（one-shot）每个触发只产生一个脉冲，脉宽由 RC 时间常数决定 | [第 13 章](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| 10 | A latch is considered to be in SET state when the $Q$ output is high. | Y | SET means $Q=1$ (write 1); RESET means $Q=0$. | SET（置位）= $Q$ 为高；RESET（复位）= $Q$ 为低（与 F2025f(8) 逐字相同） | [第 09 章](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |

**按知识点归类复盘：**

**A 组（1、4）—— 通用门与基本门。** (1) 考 NAND 的布尔完备性：能造 NOT/AND/OR，自然能造 XOR 与全加器，Y。注意 "suitable combination" 是关键——不是"一个 NAND 门"，而是"合适的 NAND 网络"。(4) 考 XOR 定义：不同为 1，相同为 1 是 XNOR，N。两句合起来说明：(1) 是"某门是否万能"，(4) 是"某门真值表是否写反"，别混为一谈。

**B 组（2）—— 数据表示。** 补码零唯一；反码、原码有两个零。这句与 F2025f(2) 逐字相同，答案也相同（N）。看到 "two representations for 0"，条件反射答 N。

**C 组（3、9）—— 两个"功能等价"型模块。** (3) 带使能译码器 = 解复用器：数据进 EN、选择进地址，被选中输出 = 数据，Y。(9) one-shot = 单稳态：一个触发一个 RC 定宽脉冲，Y。两句都是"模块别名/等价"题，判据是"能不能用已知模块复现它的功能"。

**D 组（6、7）—— 两个计数器方向题。** (6) 级联两个异步计数器仍是异步（ripple 链不变），"always result in synchronous" 无依据，N。(7) 模 4 计数器是**分频**：$f_{out}=f_{in}/4$，句子写成 4 倍，N。两句栽的是同一个词——"方向"。

**E 组（5、8）—— 两个时序参数定义。** (5) $t_{pd}$ 是最大延迟，N。(8) setup 在沿前，hold 在沿后，句子把 after 安给 setup，N。这两句是全书时序参数的"定义原文"，必须逐字记：$t_{pd}$ 取 max、$t_{su}$ 管 before、$t_h$ 管 after、$t_{cd}$ 取 min。

**F 组（10）—— 锁存器状态命名。** SET = $Q$ 高、RESET = $Q$ 低，Y（与 F2025f(8) 逐字相同）。这是四卷里唯一一字不差重复两次的"送分句"。

**验证**：Python（`_final_work/verify/ch18-verify.py`）核对——只用 NAND 拼出的全加器在 8 行真值表上全部正确；XOR 的 4 行真值表为 0,1,1,0；4 位补码零码唯一；带使能译码器的 8 组 $(d,addr)$ 输出与 1-4demux 完全一致；异步级联后时钟源仍多于 1 个；模 4 计数把 8 kHz 变 2 kHz；setup 稳定窗为 $[t_{edge}-t_{su},\,t_{edge}+t_h]$；one-shot 对两段触发各给一个脉冲。全部与官方答案一致，本卷无勘误。

### 易错点

- **(1) 判成 N**：以为"加法器必须用 XOR/AND 原语门搭"。NAND 是万能门，"only NAND" 在逻辑上完全够用；注意 "suitable combination" 指网络，不是单个门。
- **(4) XOR 与 XNOR 反着记**：XOR = 不同为 1；XNOR = 相同为 1。英文里 "exclusive OR" 的 exclusive 就是"排他/不同"。
- **(6) 想当然"级联升级"**：级联只是把模相乘，不改变时钟结构；异步级联仍是异步。
- **(7) 分频与倍频混**：计数器只能分频（除以模数）；倍频需要锁相环（PLL）之类，不在本课程。
- **(8) setup/hold 时间点交换**：setup 在沿前，hold 在沿后；句子把 after 写进 setup 就是错的。

### 变体

1. (2) → *Two's complement has a unique representation for zero.*（Y）
2. (4) → *The XOR gate output is true when the inputs differ.*（Y）
3. (5) → *Propagation delay is the maximum delay from input to output.*（Y）
4. (6) → *Cascading two asynchronous counters still results in an asynchronous counter.*（Y）

---

## 全章汇总表一：易错概念对照表

本章 40 句几乎全部来自下面这些"成对概念"的偷换。考前只背这张表，比把四套卷子重做一遍有效：左列是容易混的一对，右列是"考场上怎么一句话把它们分开"。

| # | 概念对（中英） | 一句话区别 | 四卷中的出处 |
|---|---|---|---|
| 1 | 锁存器 latch vs 触发器 flip-flop | 电平敏感（使能期间透明） vs 边沿敏感（只在时钟沿采样） | F2024(1)、F2025f(8)、F2026(10) |
| 2 | 同步计数器 vs 异步（行波）计数器 | 所有 FF 共用同一时钟 vs 后级由前级 $Q$ 驱动 | F2024(4)(9)、F2026(6) |
| 3 | 同步复位 vs 异步复位 | 时钟沿上经 D 入口生效 vs 任何时刻直接强制 | 本章未直接考，第 09 章大题必考 |
| 4 | Mealy 机 vs Moore 机 | 输出 $f(\text{现态},\text{输入})$，画在弧上 vs 输出 $f(\text{现态})$，画在圈内 | F2024(3) |
| 5 | SET 态 vs RESET 态 | $Q=1$ vs $Q=0$ | F2025f(8)、F2026(10) |
| 6 | 传播延迟 $t_{pd}$ vs 污染延迟 $t_{cd}$ | 最大（最坏情况） vs 最小（最好情况） | F2025f(6)、F2026(5) |
| 7 | 建立时间 $t_{su}$ vs 保持时间 $t_h$ | 时钟沿**前**稳定 vs 时钟沿**后**稳定 | F2026(8) |
| 8 | 正逻辑 vs 负逻辑 | 1 = 高电平 vs 1 = 低电平 | F2025f(1)（bit 句的背景） |
| 9 | SRAM vs DRAM | 交叉耦合反相器、不用刷新、易失 vs 电容储能、必须刷新、易失 | F2024(6) |
| 10 | RAM vs ROM | 易失、可读写 vs 非易失、只读（Flash 可写仍算 ROM） | F2025s(9) |
| 11 | 环形计数器 vs 约翰逊计数器 | $n$ 个 FF → 模 $n$（one-hot） vs $n$ 个 FF → 模 $2n$ | F2024(2)、F2025s(7)、F2025f(9) |
| 12 | 十进制级联 vs 二进制级联 | 总模 $10^k$ vs 总模 $2^k$ | F2025s(8)、F2025f(10) |
| 13 | MUX vs demux | 多入一出（选一路送出去） vs 一入多出（分配到选中线） | F2025f(7)、F2026(3) |
| 14 | 译码器 vs 解复用器 | 输入当地址，选中输出为 1 vs 数据进使能，选中输出 = 数据 | F2026(3) |
| 15 | NAND vs negative-OR | **同一功能**（对偶符号：输出反 + 输入反） | F2024(8) 的反面；四卷未直接出句（与第 16 组互为镜像） |
| 16 | NOR vs negative-AND | **同一功能**（对偶符号） | F2025f(5) |
| 17 | NAND vs negative-XOR | **不同函数**：NAND $=\overline{AB}$，XNOR $=A\odot B$；01、10、11 三行都不同 | F2024(8) |
| 18 | XOR vs XNOR | 不同为 1 vs 相同为 1 | F2026(4)、F2024(8) |
| 19 | 补码 vs 反码 / 原码 | 零唯一（0000） vs 有 $+0/-0$ 两个零码 | F2025f(2)、F2026(2) |
| 20 | 模 2 加法 vs 普通加法 | 无进位（按位异或） vs 有进位 | F2025s(2) |
| 21 | 分频 vs 倍频 | 模 $m$ 计数 → $f_{out}=f_{in}/m$；模 4 是 ÷4，不是 ×4 | F2026(7)、F2025s(3) |
| 22 | 万能门 vs 普通门 | NAND、NOR 单独可实现任意逻辑；XOR、AND 不能单独实现任意逻辑 | F2024(5)、F2025s(5)、F2026(1) |
| 23 | 单稳态 one-shot vs 双稳态 | 一个稳态 + RC 定宽脉冲 vs 两个稳态（锁存器/触发器） | F2026(9) |
| 24 | 寄存器 vs 主存 | 寄存器最快最小、在层次最顶端；整机瓶颈在存储器访问 | F2024(7)(10) |
| 25 | PLA vs ROM vs PAL | 与阵可编程 + 或阵可编程 / 与阵固定 + 或阵可编程 / 与阵可编程 + 或阵固定 | F2025s(10) |
| 26 | 卡诺图格数 vs 变量数 | $k$ 变量 → $2^k$ 格（4 变量 16 格） | F2025f(4) |
| 27 | 门扇入 vs 画图惯例 | 物理上门可以有 $>2$ 个输入；教材画 2 输入只是习惯 | F2025f(3) |

**背法**：第 1、2、5、6、7 组（时序器件与参数）每年必出 3–4 句；第 11、12、21 组（计数器模数与分频方向）每年必出 2 句；第 15–18 组（门的对偶与同或），外加第 19 组（编码零码），是"看起来最像对"的坑。其余组按"是/否易失、是/否刷新、是/否共同时钟"这类二值问题记即可。

## 全章汇总表二：一句话真相（考前速记）

每条都在 15 字以内，进考场前扫一遍；右列是它专门打掉的错法。

| # | 一句话真相（≤15 字） | 打掉的错法 |
|---|---|---|
| 1 | 触发器只在时钟沿采样 | "D 一变 Q 就变"（F2024-1） |
| 2 | 同步计数器共用一个时钟 | "同步又叫异步"（F2024-4） |
| 3 | 异步计数器逐级当时钟 | "异步计数器共同时钟"（F2024-9） |
| 4 | 环形计数器模 n | "一个触发器两状态"（F2024-2） |
| 5 | 约翰逊计数器模 2n | "模 8 要 8 个 FF"（F2025s-7） |
| 6 | 十进制 k 片总模 10^k | "模 100 要十片"（F2025s-8） |
| 7 | 三片模 10 就是 1000 | 与第 6 条同模板、答案相反的 Y 句（F2025f-10） |
| 8 | 补码零唯一 | "补码有两个零"（F2025f-2、F2026-2） |
| 9 | 反码才有两个零 | 同上，被混淆的对象 |
| 10 | 传播延迟取最大 | "传播延迟取最小"（F2025f-6、F2026-5） |
| 11 | 污染延迟取最小 | 与第 10 条成对出现 |
| 12 | setup 在沿前 | "setup 在沿后"（F2026-8） |
| 13 | hold 在沿后 | 与第 12 条成对出现 |
| 14 | SET 是 Q 高 | "SET 是 Q 低"（F2025f-8、F2026-10） |
| 15 | RESET 是 Q 低 | 与第 14 条成对出现 |
| 16 | SRAM 不刷新但易失 | "SRAM 必须刷新"（F2024-6） |
| 17 | DRAM 必须刷新 | 与第 16 条成对出现 |
| 18 | RAM 易失 ROM 不失 | "RAM 非易失"（F2025s-9，此句为 Y） |
| 19 | 寄存器在层次顶端 | "寄存器在最底层"（F2024-7，此句为 Y） |
| 20 | 整机瓶颈在存储器 | "处理器才是瓶颈"（F2024-10） |
| 21 | demux 即数据分配器 | "demux 是选择器"（F2025f-7，此句为 Y） |
| 22 | 译码器加使能变 demux | 只会背"译码器输出全有效"（F2026-3） |
| 23 | NOR 对偶是负与门 | 把对偶记成负或门（F2025f-5，此句为 Y） |
| 24 | NAND 对偶是负或门 | 与第 23 条成对出现 |
| 25 | NAND ≠ 负异或 | "NAND 与 negative-XOR 同功能"（F2024-8） |
| 26 | XOR 不同为 1 | "XOR 相同为 1"（F2026-4） |
| 27 | 万能门只有 NAND/NOR | 以为 XOR 也万能（F2025s-5 的反面） |
| 28 | 加法器可用纯 NAND | "加法器只能用 XOR+AND"（F2026-1 的反面） |
| 29 | 4 变量 K-map 16 格 | "8 格"（F2025f-4） |
| 30 | 门扇入不限 2 | "AND 只能 2 输入"（F2025f-3） |
| 31 | 模 4 计数是四分频 | "模 4 计数是四倍频"（F2026-7） |
| 32 | JK 翻转是二分频 | "6 kHz 出 6 kHz"（F2025s-3，此句为 Y） |
| 33 | 模 2 加法无进位 | "01⊕11=100"（F2025s-2） |
| 34 | 偶校验数 1 的个数 | 11010101 数成 4 个 1（F2025s-6） |
| 35 | 一个触发一个脉冲 | "one-shot 输出连续脉冲"（F2026-9，此句为 Y） |
| 36 | 频率周期互为倒数 | "$f=T$"（F2025s-1 的反面） |
| 37 | 计数器只能分频 | "计数器能倍频"（F2026-7） |
| 38 | 时序三字经：max、前、后 | 本卷所有"方向词"句的总口诀 |

**用法**：考前 10 分钟从第 1 条默到第 38 条，卡住的那条就是第二天要补的那章。第 1、2、3、10、12、14、25、26 条是四卷里真正出过的错法，其余是它们的两两配对，用来防"改一个字再考"。

## 全章汇总表三：四卷重复 / 近义句对照

四卷 40 句里，**3 句逐字相同、12 组近义换说**。下表按"重复程度"排列，可以直接当押题表用。

| # | 重复类型 | 句子对照（卷-题号：答案） | 判据 |
|---|---|---|---|
| 1 | 逐字相同 | F2025f(2) = F2026(2)："Two's complement … two representations for 0"：N / N | 补码零唯一；反码、原码才有两个零码 |
| 2 | 逐字相同 | F2025f(6) = F2026(5)："Propagation delay is the minimum delay …"：N / N | $t_{pd}$ 取**最大**，取最小的是污染延迟 $t_{cd}$ |
| 3 | 逐字相同 | F2025f(8) = F2026(10)："A latch is in SET state when Q is high"：Y / Y | SET = $Q$ 高；RESET = $Q$ 低 |
| 4 | 同一概念、两个错误方向 | F2024(4) "同步也叫异步" / F2026(6) "异步级联变同步"：N / N | 同步/异步是时钟接法的对立，不能互称、不能级联互换 |
| 5 | 同一模板、答案相反 | F2025s(8) "模 100 要十片" / F2025f(10) "模 1000 要三片"：N / Y | $k$ 片模 10 → 总模 $10^k$，别被"片数"骗 |
| 6 | 同族模板（移位型计数器） | F2024(2) "一个 FF 表示两状态" / F2025f(9) "ring 模 $n$" / F2025s(7) "Johnson 模 8 要 8 个"：N / Y / N | ring 模 $n$（每态一个 FF）；Johnson 模 $2n$ |
| 7 | 同一考点三卷重复（万能门） | F2024(5) "NAND 可造 AND" / F2025s(5) "SOP 只用 NOR" / F2026(1) "只用 NAND 搭加法器"：Y / Y / Y | NAND、NOR 布尔完备；"only X" 考的是完备性，不是数量 |
| 8 | 同一章两个侧面（存储器） | F2024(6) "SRAM 必须刷新" / F2025s(9) "RAM 易失 ROM 非易失"：N / Y | SRAM 不刷新但仍易失；必须刷新的是 DRAM |
| 9 | 同卷对照（存储器层次） | F2024(7) "寄存器在顶端" / F2024(10) "速度受处理器限制"：Y / N | 寄存器最快最小；整机瓶颈在存储器访问 |
| 10 | 同一模块两种说法（demux） | F2025f(7) "demux 即 data distributor" / F2026(3) "带使能译码器可代替 demux"：Y / Y | 1 入多出即分配；数据接 EN、选择接地址就成 demux |
| 11 | 同卷两个方向词（时序参数） | F2026(5) "$t_{pd}$ 取最小" / F2026(8) "setup 在沿后"：N / N | 三个字：max、before、after |
| 12 | 边沿 vs 电平 | F2024(1) "D FF 随 D 变" / F2025f(8) & F2026(10) "SET 态 = Q 高"：N / Y | 触发器 = 边沿器件；锁存器 = 电平器件 |
| 13 | 两卷都考"两个门的关系" | F2024(8) "NAND = negative-XOR" / F2026(4) "XOR 相同为 1"：N / N | NAND ≠ XNOR；XOR 是不同为 1 |
| 14 | 一个对的分频、一个错的方向 | F2025s(3) "JK 6 kHz → 3 kHz" / F2026(7) "模 4 = 4 倍频"：Y / N | 两者都是分频；$f/2$、$f/4$，绝无倍频 |
| 15 | 门的基本认知 | F2025f(3) "AND 只能 2 输入" / F2025f(5) "NOR 对偶负与门"：N / Y | 扇入不限于 2；对偶符号要按推泡泡记 |

**从重复率看押题**：补码零唯一、$t_{pd}$ 取最大、SET 态 = $Q$ 高这三句已经**连续两卷（2025 秋 → 2026 春）逐字重复**，2026 之后照抄的概率最高；万能门（NAND/NOR）三年三卷都考，只是换句子外壳；"方向词"（before/after、times/divided、min/max）是近两卷的新增偏好，复习时把第 10–14 组当成模板背，比逐句记更稳。

> **勘误记录**：本章 40 句的官方答案逐句与四份卷面 Solution 区核对（并用 `_final_work/verify/ch18-verify.py` 对可计算的 26 组断言做穷举验证），全部与教材、课堂笔记概念自洽，**未发现官方答案错误**，因此本章没有任何勘误标注。三句跨卷逐字重复的句子（补码两个零、传播延迟 minimum、锁存器 SET 态）在三卷中的答案也完全一致。
