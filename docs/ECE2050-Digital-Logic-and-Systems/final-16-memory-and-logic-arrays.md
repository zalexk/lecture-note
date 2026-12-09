---
title: 存储器与逻辑阵列（Memory and Logic Arrays）
---

# 16 存储器与逻辑阵列

> **真题分布**：F2026 Q6（9 分，p14–15）· HW6 Q5（作业，4 小问，p5）—— 共 1 道大题 + 1 道作业；概念句散见 F2024 Q1(6)(7)(10)、F2025s Q1(9)(10)
> **考频**：★★☆☆☆（四套期末卷只有 F2026 出了存储器大题，9 分；但 HW6 Q5 的点阵读图与它完全同构，概念判断四卷共 5 句）

> **一句话**：存储器题只有两个方向——**把真值表按地址存进阵列**（在点阵上画点），和**从点阵把函数读出来**（写 SOP、算容量、判断高阻）。

## 这个课题在考什么

存储器与逻辑阵列在卷面上只以两种面目出现，但背后是同一个思想：**用硬件把真值表"存"下来**。

- **F2026 Q6（9 分）**：给一张"六段显示器"四个方向的图形，要你先写译码表（两位输入代码 → 六段 0/1），再把这张表画成 ROM 点阵（在 2:4 译码器加六根竖线组成的骨架上打点）。这是"表 → 阵列"的正向题。
- **HW6 Q5（作业）**：反过来给一张已经打好点的 4 字 × 3 位 ROM 点阵，要你读输出字、从某一列反推最小 SOP、算容量、判断某个单元是不是高阻。这是"阵列 → 表 → 布尔式"的反向题。
- **概念判断**：SRAM/DRAM 谁要刷新、RAM 是否易失、PLA 是不是"与阵列 + 或阵列"、存储层次顶端是谁——四套卷合计 5 句（F2024 三句、F2025s 两句）。

所以本章只有一个核心动作：**行 = 地址（wordline），列 = 输出位（bitline），交叉处有点 = 存 1**。所有题都是这句话的展开或逆运算。

为什么考：这是 Ch11 的收束——译码器、真值表、卡诺图、ROM、PLA 到这里合成一件东西；它同时是 FPGA 中 LUT 的原型（LUT 就是把真值表存进一个小阵列）。期末用一道 9 分题把"真值表 ↔ 点阵"双向各考一次，是性价比很高的出题方式。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| "Write the decoding table … (the corresponding relationship between input address codes and output digital codes)" | 把图形（哪些段亮）翻译成 0/1 表 | 3 |
| "Draw the ROM storage matrix node connection diagram (Use Dot Notation)" | 在给定译码器 + bitline 骨架上按行打点 | 6 |
| "Give the output word D2D1D0 for addresses 01 and 10" | 读点阵 → 二进制字 | 作业 1 小问 |
| "Write D1 in minimum sum-of-products form" | 点阵 → 真值表 → K-map/SOP | 作业 1 小问 |
| "Give its total data capacity in bytes" | $2^N\times M$ bit → 字节 | 作业 1 小问 |
| "state the drive condition (0, 1, or high-impedance)" | 三态单元 + 未选中行 = Z | 作业 1 小问 |

**和其它章节的接口**：本章不引入新工具，用的全是前面的东西——译码器来自 [07 译码器 MUX 与编码器](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders)，真值表到最小 SOP 来自 [06 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)，用硬件描述语言写 ROM/PLA 来自 [17 VHDL 与 Verilog 填空](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in)。所以复习本章的顺序是：先确保"图形 → 真值表"不卡壳，再把点阵当成真值表的另一种写法。

## 必备知识

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 存储阵列（memory array） | $2^N$ 行 × $M$ 列：$N$ 根地址线经译码器变成 $2^N$ 根 wordline（行），$M$ 根 bitline（列）各出一位；容量 $=2^N\times M$ bit | 一切题的骨架：先数清几行几列 |
| 2 | 地址（address）/ 字（word） | 一根 wordline 的编号就是地址；该行 $M$ 个单元合起来是一个字 | "address 01 的输出字" = 读第 01 行 |
| 3 | 译码器（decoder） | $N{:}2^N$ 译码器把地址变成 one-hot：同一时刻只有一根 wordline 为 HIGH | 点阵左边的方框；F2026、HW6 都是 2:4 |
| 4 | 字线 / 位线（wordline / bitline） | wordline 选行（决定这一行是否接上）；bitline 传数据，一列一根、输出一位 | 点阵的横线 / 竖线 |
| 5 | 位单元（bit cell）与三态（tri-state） | 选中行：单元把存的位放上 bitline；未选中行：驱动器呈高阻 Z，不干扰别人 | HW6 Q5(4) 的 "0, 1, or high-impedance" |
| 6 | 点阵记法（dot notation） | 行—列交叉处画点 = 存 **1**，不画 = 存 **0** | "Use Dot Notation" 的作图题 |
| 7 | 点阵约定 vs 课件位单元图 | 课件 ROM 单元图：**有晶体管 → 把 bitline 拉低 → 存 0**；点阵：**有点 → 存 1**。口诀"管子在 0 处，点在 1 处" | 两套图方向相反，别串（见易错点） |
| 8 | 容量（capacity） | $2^N$ words × $M$ bit $=2^N M$ bit；÷8 = 字节；÷1024 = KB | "10 address bits, 16-bit word → bytes" |
| 9 | ROM 用阵列算逻辑 | 地址 = 输入组合，每一列 = 一个输出函数的真值表；读 ROM 就是查表 | 画点阵 / 从点阵反推 SOP |
| 10 | SRAM | 6 个晶体管、交叉耦合反相器（cross-coupled inverters）锁位；**不刷新**；易失 | 判断题 "SRAM must be refreshed" → 错 |
| 11 | DRAM | 1 管 + 1 电容；电容漏电 + 破坏性读出 → **必须刷新**；易失 | 判断题常客；主存用 |
| 12 | ROM | 非易失（nonvolatile）；写入慢或出厂即定（掩模式 mask）；点阵内容固定 | "RAM volatile, ROM nonvolatile" → 对 |
| 13 | PLA | 可编程逻辑阵列：**AND 阵列 → OR 阵列**两级；规模 $M\times N\times P$（$N$ 条乘积项/implicant） | "PLA has an AND array followed by an OR array" → 对 |
| 14 | FPGA / CPLD | FPGA = LE（4 输入 LUT + 触发器 + MUX）+ IOE + 可编程互连；CPLD 属 PLD 一族，本质是多个 PLA 式与或阵列 + 互连 | 概念题；LUT 就是"ROM 算逻辑"的现代版 |

**最容易混的四件事**：

- **"点"和"晶体管"不是一回事**：点阵图里点是"存 1"的记号；课件位单元图里画了晶体管反而表示该位存 0（晶体管把 bitline 拉到地）。两套图各自内部自洽，混用就整列取反。
- **行序 ≠ 字母序**：F2026 里 $A\to A_0$、$B\to A_1$，所以行号是 $A_1A_0=BA$；按 $AB$ 顺序画会把 01、10 两行的点全画反。做题先看译码器输入引脚的标号。
- **"未选中"和"存 0"**：未选中单元输出高阻（不是 0），存 0 的单元被选中时才输出 0。HW6 Q5(4) 同时考这两件事。
- **ROM 与 PLA 的关系**：ROM 相当于"把所有最小项都生成出来"的 PLA，所以同样功能 ROM 用得多、PLA 省；FPGA 的 LUT 又回到"小 ROM 查表"，只是能级联、能接触发器。

> **本章口诀**：**行选列读，点存一；地址定行，列定函数；未选中即高阻；$2^N\times M$ bit，÷8 才是字节。**

## 一条通式与一张归纳表

**通式（做题流程，正向反向都适用）**：

1. **数**：地址几位、数据几位 → 行数 $2^N$、列数 $M$、容量 $2^N M$ bit。
2. **表**：把题目给的"每个输入组合下各输出位是什么"列成真值表（列 = 输出位，行 = 输入组合）。
3. **定地址**：看译码器输入引脚各接哪个变量，定出"行号 ↔ 输入组合"的对应。**这一步定错，后面全错。**
4. **画点**：1 → 打点，0 → 空。行 = 地址，列 = 输出位。
5. **反向读**：逐行读点 → 输出字；逐列读点 → 该列的最小 SOP（1 的行写成最小项，再或起来）。
6. **容量**：$2^N\times M$ bit → 字节（÷8）→ KB（÷1024）。
7. **三态**：只有被选中那一行的单元驱动 bitline，其余呈 Z；线值由被选中行存的位决定。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| "Write the decoding table" | 图 → 表 | 亮 = 1、灭 = 0，逐方向逐段填 | 16.1 |
| "Draw the ROM storage matrix node connection diagram (Use Dot Notation)" | 表 → 点阵 | 行 = 地址，列 = 输出位，1 打点 | 16.1 |
| "Give the output word D2D1D0 for address 01" | 点阵 → 字 | 地址选中该行，有点的列 = 1 | 16.2 |
| "Write D1 in minimum sum-of-products form" | 点阵 → 布尔式 | 列 = 一个函数：1 的行写最小项，再或 | 16.2 |
| "Give its total data capacity in bytes" | 算容量 | $2^N\times M$ bit ÷8 | 16.2 |
| "state the drive condition … and give the logic value on the shared line" | 三态 | 选中才驱动；线值由被选中行决定 | 16.2 |
| "SRAM must be refreshed" / "PLA has an AND array" | 概念 | 背 5 句 | 补充 A |

## 题型 16.1 六段显示译码器：写译码表并画 ROM 点阵

### 识别特征

- 题干出现 "six-segment display decoder"、"decoding table"、"the corresponding relationship between input address codes and output digital codes"、"Use Dot Notation"、"ROM storage matrix node connection diagram" 这些词。
- 配图是"一个显示器 + 几个显示状态"（给段号 a–f 和实线/虚线约定），或者"一个 2:4 译码器 + 若干根竖线"的空骨架。
- 输入是两位代码，输出是若干段，要求从图形推出表、再把表画进阵列。
- 两个小问：(1) 3 分只写表，(2) 6 分写真值表 + 画点阵。

→ 前置：必备知识第 3、6、7 行（译码器、点阵记法、两套约定）；做法按「一条通式」的 7 步走。

### 原题

> **来源**：F2026 Q6（9 分）· PDF p14–15

"6. (9 points) As shown below, the six-segment display decoder (where e is a vertical line and f is a horizontal line) can display one of the four directions: East, South, West, or North. Solid lines indicate "on", and dashed lines indicate "off"."

![图 16-1 六段显示器的段标与四个显示方向](img/ch16-f2026-q6-display.png)

*图 16-1：六段显示器（菱形；e 是竖中线、f 是横中线）的段标 a–f，以及 East / South / West / North 四个显示状态。实线 = on，虚线 = off。*

"(1) (3 points) Write the decoding table to implement this function (the corresponding relationship between input address codes and output digital codes)."

"(2) (6 points) In the below figure, the two-digit number represents the input code, meaning the device accepts a two-bit code and activates the appropriate segments a ∼ f. It is required to list the truth table, assuming the inputs are A and B, with the output logic 1 indicating "on" and logic 0 indicating "off". Draw the ROM storage matrix node connection diagram (Use Dot Notation)."

![图 16-2 待完成的 2:4 译码器 + 六根 bitline 骨架](img/ch16-f2026-q6-rom.png)

*图 16-2：p14 给出的 ROM 点阵骨架。左边 2:4 译码器，$A\to A_0$、$B\to A_1$；四根横线是 wordline，行首标 00 / 01 / 10 / 11；六根竖线是 bitline，标 a–f。要求就在这张图上打点。*

### 官方答案

**(1) 译码表**（官方 p14 Solution，逐字）：

| Direction | A | B | a | b | c | d | e | f |
|---|---|---|---|---|---|---|---|---|
| East | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 |
| South | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| West | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| North | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 |

**(2) 真值表与 ROM 点阵**。真值表与 (1) 的表逐格相同（A、B 为输入，a–f 为输出）。官方 p15 的答案图是一张打好点的点阵，按行列抄成表就是：

| 地址 $A_1A_0$ | 方向 | a | b | c | d | e | f |
|---|---|---|---|---|---|---|---|
| 00 | East | · | ● | ● | · | · | ● |
| 01 | West | ● | · | · | ● | · | ● |
| 10 | South | · | · | ● | ● | ● | · |
| 11 | North | ● | ● | · | · | ● | · |

（● = 画点 = 存 1，· = 空 = 存 0；官方图共 12 个点。）

![图 16-3 F2026 Q6(2) 官方 ROM 点阵答案](img/ch16-f2026-q6-dotm.png)

*图 16-3：官方 p15 给出的点阵答案。行号自上而下 00 / 01 / 10 / 11（= $A_1A_0=BA$），列 a–f；圆点即“存 1”。对照上表可以逐行核对：00 行 b c f、01 行 a d f、10 行 c d e、11 行 a b e。*

注意行序：点阵行号是地址 $A_1A_0$，而图上 $A$ 接 $A_0$、$B$ 接 $A_1$，所以 $00\to$ East、$01\to$ West、$10\to$ South、$11\to$ North。**官方答案本身正确**；这一步最容易抄错——若把 AB 顺序的真值表（East/South/West/North）直接照抄成点阵，01、10 两行就画反了。

### 解题步骤

1. **读图形，列出每个方向亮哪三段**。段 a–d 是四条斜边（a 左上、b 右上、c 右下、d 左下），e 竖中线、f 横中线；实线是亮的。

   | 方向 | 实线（亮，= 1） | 虚线（灭，= 0） |
   |---|---|---|
   | East | b, c, f | a, d, e |
   | South | c, d, e | a, b, f |
   | West | a, d, f | b, c, e |
   | North | a, b, e | c, d, f |

2. **填 (1) 的译码表**：四行 A、B 依次 00 / 01 / 10 / 11，对应 East / South / West / North（表头顺序就是官方给的顺序），每行六段写 0/1。检查：每行恰好 3 个 1。
3. **写 (2) 的真值表**：内容与 (1) 相同，只是把"输出"明确成 a–f 六列，逻辑 1 = on。
4. **定行序**：图 16-2 中 $A$ 接译码器 $A_0$、$B$ 接 $A_1$，所以行号 $=A_1A_0=B\cdot 2+A$。四行：$00\to$ East、$01\to$ West、$10\to$ South、$11\to$ North。**这一步是本题的分水岭。**
5. **逐行打点**：某方向为 1 的段号，就在该段 bitline 与这一行 wordline 的交叉处画点。例如 01 行（West）在 a、d、f 三列打点。
6. **自检**：每行 3 个点、共 12 个点；East 与 West 的点互补、South 与 North 的点互补，与图形的左右/上下对称一致。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| East = 00，b c f 为 1 | East 图只亮右侧上下两条斜边 + 横中线 | 不能按方向名猜段号，必须逐段看实线/虚线 |
| 行 01 的点在 a d f | 地址 $=A_1A_0=BA$，01 表示 $B=0$、$A=1$，即 West | 若按 AB 顺序，01 行会画成 South，三个点全错 |
| 每行恰好 3 个点 | 每个方向由 3 段组成：两段斜边 + 一根中线 | 点多/点少说明漏读，或把虚线当成了实线 |
| 共 12 个点 | 4 方向 × 3 段 | — |
| 六列可化简成 $a=A$、$b=A\odot B$、$c=\overline{A}$、$d=A\oplus B$、$e=B$、$f=\overline{B}$ | 逐列读点即得：e/f 只与 B 有关，a/c 只与 A 有关 | 说明这块 ROM 本质是"两位码 → 六线"的查表器 |

> **验证**：用 Python 把 24 位译码表与官方 12 个点互相核对，并逐列验算上面六条化简式，全部一致（`_final_work/verify/ch16-verify.py`）。

### 易错点

1. **把点阵行序当成 AB 顺序**：01 行画成 South 的点。正确是 West。防法：先在草稿上写"行号 $=A_1A_0=BA$"的四行映射表，再打点。
2. **把虚线当实线**：East 图里虚线是 a、d、e 三段，看反了会把 a、d 也画上。
3. **段号认错**：本章是"六段菱形"，a–d 是四条斜边、e 竖中线、f 横中线；不是七段数码管那套"a 顶横、b 右上竖"的约定。
4. **点画在交叉点之外**：点必须在 wordline 与 bitline 的交点上，画在行列之间的空白处不得分。
5. **只做一半**：(1) 3 分、(2) 6 分分别给分；只写译码表或只画点阵都会丢另一问。
6. **A/B 与 A1/A0 搞混**：图上是 $A\to A_0$、$B\to A_1$，不是 $A\to A_1$。卷面若换一种接法，行序整体变，必须重新推。

### 变体

- **七段数码管**（期中 [07-卡诺图与最小化](/ECE2050-Digital-Logic-and-Systems/midterm-07-karnaugh-maps-and-minimization) 题型 7.5 的七段译码器题）：显示 0–9，段约定换成 a 顶横、b 右上竖……方法不变：图形 → 真值表 → 点阵。
- **3 位地址、8 行点阵**：行数 $2^3=8$，行序仍按 $A_2A_1A_0$；总点数 = 8 行 × 每行 1 的个数。
- **反向问法**："write f in minimum SOP" → 从点阵 f 列读出 $f=\overline{B}$；"which addresses light segment e" → $e=B$，即地址 01、11。
- **问地址线**："how many address lines does this ROM need?" → 输入两位，2 根地址线、4 个字。
- **字扩展**：用两个 4×6 ROM 拼 8 个字，最高位地址接片选（CS），低两位接两个 ROM 的 $A_1A_0$；同一时刻只有一片被选中，其余输出高阻。

## 题型 16.2 读 ROM 点阵：写输出字、求最小 SOP、算容量、判高阻

### 识别特征

- 题干出现 "The figure represents a 4-word ROM organized as three bits per word"、"one-hot address decoder"、"A dot at a row–column crossing denotes a stored 1"、"tri-state driver"、"high-impedance"、"minimum sum-of-products form"、"total data capacity in bytes"。
- 配图是一张**已经打好点**的点阵：2:4 译码器 + 四根 wordline（W0–W3）+ 三根 bitline（D2、D1、D0）。
- 四小问固定套路：给两个地址读输出字 → 某一列写最小 SOP → 换一个更大的存储器算容量 → 问某单元驱动状态和共享线值。
- 与 16.1 正好互逆：16.1 是"表 → 点"，这里是"点 → 表 → 布尔式"。

→ 前置：必备知识第 1、5、8 行（阵列结构、三态、容量）；本节是 16.1 的逆过程。

### 原题

> **来源**：HW6 Q5（作业）· PDF p5

"Q5 The figure represents a 4-word ROM organized as three bits per word. A one-hot address decoder uses A1A0, with A1 as the most significant bit. For address i, only word line Wi is HIGH."

"A dot at a row–column crossing denotes a stored 1. An unmarked crossing denotes a stored 0. Each cell is modeled as a tri-state driver connected to its column. The driver places its stored bit on the column when its word line is HIGH and is in the high-impedance state otherwise."

![图 16-3 4 字 × 3 位 ROM 点阵（带点）](img/ch16-hw6-q5-rom.png)

*图 16-3：HW6 Q5 的 4 字 × 3 位 ROM。2:4 译码器输入 $A_1$（上）、$A_0$（下），四根 wordline 为 $W_0$–$W_3$，三根 bitline 为 $D_2$、$D_1$、$D_0$；交叉处的黑点表示该位存 1。*

"(1) Give the output word D2D1D0 for addresses 01 and 10."

"(2) Write D1 in minimum sum-of-products form in terms of A1, A0."

"(3) A larger memory has 10 address bits and stores a 16-bit word at each address. Give its total data capacity in bytes."

"(4) At address 11, state the drive condition (0, 1, or high-impedance) of the W1 cell in column D1, and give the logic value on the shared D1 line."

### 官方答案

> 原卷（作业）未给答案。以下为推导答案，已用 Python 穷举核对。

**先把点阵读成表**（后面四小问的共同基础）：

| 字线 | 地址 $A_1A_0$ | 有点的列 | 输出字 $D_2D_1D_0$ |
|---|---|---|---|
| $W_0$ | 00 | $D_2,D_0$ | 101 |
| $W_1$ | 01 | $D_1,D_0$ | 011 |
| $W_2$ | 10 | $D_2,D_1$ | 110 |
| $W_3$ | 11 | $D_2$ | 100 |

**(1)** address 01 → $W_1$ → $D_2D_1D_0=011$；address 10 → $W_2$ → $110$。

**(2)** $D_1$ 列只在 $W_1$（01）和 $W_2$（10）两行有点：

$$D_1=\overline{A_1}A_0+A_1\overline{A_0}=A_1\oplus A_0$$

两项各含两个文字、互不相邻，无法再合并，所以这就是最小 SOP 形式。

**(3)** $2^{10}\times16=1024\times16=16384$ bit $=16384/8=2048$ bytes $=2$ KB。

**(4)** 地址 11 时 $W_3$ 为 HIGH、$W_1$ 为 LOW。$W_1$ 在 $D_1$ 列的单元虽然存 1（图上有点），但 wordline 为低 → 三态驱动器关闭 → **高阻（high-impedance）**。此时共享的 $D_1$ 线只由被选中的 $W_3$ 单元驱动；$W_3$ 行 $D_1$ 列无点 → 存 0 → **$D_1$ 线 = 0**。

### 解题步骤

1. **读点阵成表**：逐行扫，有点的列记 1。三根 bitline 从左到右是 $D_2,D_1,D_0$，别按 $D_0,D_1,D_2$ 读。
2. **建地址映射**：one-hot 译码器，地址 $i$ 只选 $W_i$；$A_1$ 是高位，所以 01 是 $W_1$、10 是 $W_2$。
3. **(1) 查表抄字**：选中哪行，就抄哪行的三位。
4. **(2) 单列取 1 的行** → 写成最小项 → 或起来；能合并的用卡诺图合并。本例两个最小项不相邻，两项即最小。
5. **(3) 算容量**：$2^N\times M$ bit，再 ÷8 得字节。注意题目问的是"更大的存储器"，不是图里这个 4×3。
6. **(4) 先判选中**：未选中 → 单元呈 Z（与它存什么无关）；再看被选中那行存什么 → 线值。
7. **自检**：每个地址只有一根 wordline 为 HIGH（one-hot），所以线值 = 该行存的位；(4) 里若把 $W_1$ 存的 1 当成线值就错了。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 01 → 011 | 地址 $i$ 选中 $W_i$，字 = 该行有点的列为 1 | 不能按"第几列"数，要按 bitline 标号读 |
| $D_1=\overline{A_1}A_0+A_1\overline{A_0}$ | 列 = 一个输出函数：有点的行写最小项再或 | 用卡诺图结果相同；两项不相邻，无法再合并 |
| 2048 B | $2^{10}\times16$ bit ÷ 8 | 先算 bit 再除 8；把 1024×16 直接当字节会得 16384 B |
| $W_1$ 的 $D_1$ 单元 = Z | wordline 为低 → 三态驱动器关闭 | 存的值不决定驱动状态，选中与否才决定 |
| $D_1$ 线 = 0 | 只有被选中的 $W_3$ 在驱动，$W_3$ 的 $D_1$ 无点 = 0 | 不能把 $W_1$ 存的 1 当成线值 |
| 变体 $D_0=\overline{A_1}$、$D_2=A_1+\overline{A_0}$ | 逐列读点，再用卡诺图合并 | 与 $D_1$ 同法，都是"列 = 函数" |

> **验证**：Python 逐行比对点阵与输出字、逐列验算 $D_1/D_0/D_2$ 的 SOP、重算容量与三态线值，全部一致（`_final_work/verify/ch16-verify.py`）。

### 易错点

1. **把"存的位"与"驱动状态"混为一谈**：$W_1$ 单元存 1，但没被选中 → 输出 Z，不是 1；线值由被选中的 $W_3$ 决定 = 0。
2. **容量换算错**：$1024\times16=16384$ bit，÷8 = 2048 B = 2 KB；常见错写成 16 KB 或 16384 B。
3. **地址对应错行**：01 是 $W_1$ 不是 $W_0$；$A_1$ 是高位。
4. **列看串**：三列相邻、点很密，$D_2/D_1/D_0$ 要从左到右对清楚；$D_1$ 只有中间两行有点。
5. **以为"无点 = 高阻"**：无点 = 存 0；高阻只由"未选中"造成。
6. **把本题模型套到课件位单元图**：课件里"有晶体管 = 存 0"，本题"有点 = 存 1"，两套约定相反。

### 变体

- **问 $D_0$、$D_2$ 的最小 SOP**：$D_0=\overline{A_1}$（$W_0,W_1$ 有点，合并成一行）；$D_2=A_1+\overline{A_0}$（$W_0,W_2,W_3$ 有点：$m_0+m_2+m_3$，合并 $m_2+m_3=A_1$、$m_0+m_2=\overline{A_0}$）。
- **换地址位数/字长算容量**：如"8 位地址、32 位字" → $2^8\times32=8192$ bit $=1024$ B。
- **换成"晶体管拉低"模型**：同一张图，若单元是"有晶体管 = 0"，读出的字要整体取反——做题必须先看题目给的模型。
- **位扩展 / 字扩展**：两个 4×3 ROM 并排、共用地址线，$D$ 线从 3 根变 6 根（位扩展）；4 个 4×3 ROM 用高位地址接片选 CS，字数从 4 变 16（字扩展）。
- **问"共多少个存储单元"**：$4\times3=12$ 个，其中有点的 7 个存 1（2+2+2+1）。

## 补充 A 概念速答：SRAM / DRAM / ROM / PLA / FPGA

这五句是两套期末卷（F2024、F2025s）里真实出现过的判断题，答案已对照官方 key 核对，考场上一句 30 秒内作答。

| 卷面原句 | 答案 | 一句话理由 |
|---|---|---|
| F2024 Q1(6) "Static RAM (SRAM) must be periodically refreshed to retain data." | **N** | 要刷新的是 DRAM（电容漏电）；SRAM 用交叉耦合反相器锁位，通电就一直保持 |
| F2024 Q1(7) "Registers are at the top of a memory hierarchy." | **Y** | 层次顶端是寄存器（最快、最小、最贵），往下是 cache（SRAM）→ 主存（DRAM）→ Flash/磁盘 |
| F2024 Q1(10) "In a computer, the overall processing speed is usually limited by the processor, not the memory." | **N** | 现实里常被访存拖住（"memory wall"），CPU 与主存速度差越拉越大 |
| F2025s Q1(9) "RAM is volatile while ROM is nonvolatile." | **Y** | RAM 断电丢内容；ROM 断电保留（掩模/熔丝/浮栅） |
| F2025s Q1(10) "The Programmable Logic Array has an AND array followed by an OR array." | **Y** | PLA = 与阵列生成乘积项 → 或阵列把乘积项相加，正好实现两级 SOP |

**对比表一：三种存储器**

| 对比项 | DRAM | SRAM | ROM |
|---|---|---|---|
| 存位元件 | 1 晶体管 + 1 电容 | 6 晶体管（交叉耦合反相器） | 晶体管/熔丝/浮栅，制造或编程时定 |
| 易失性 | 易失 | 易失 | 非易失 |
| 刷新 | **要**（漏电 + 破坏性读出） | **不要** | 不涉及 |
| 写入 | 可读写 | 可读写 | 慢或不可写（掩模式出厂即定） |
| 用途 | 主存 | 缓存、寄存器文件 | 固件、U 盘、SSD |

**对比表二：三种可编程逻辑**

| 器件 | 结构 | 能实现什么 | 一句话记 |
|---|---|---|---|
| PLA | AND 阵列 → OR 阵列（两级） | 组合逻辑，两级 SOP | "AND array followed by OR array" |
| CPLD | 多个 PLA 式与或阵列 + 可编程互连 | 组合 + 有限时序 | 属 PLD 一族（SPLD/CPLD） |
| FPGA | LE（4 输入 LUT + 触发器 + MUX）+ IOE + 可编程互连 | 任意规模组合 + 时序 | LUT 就是"小 ROM 查表" |

**关系三句话**（理解题用）：

- ROM = "把所有最小项都生成出来"的 PLA：$2^M$ 字 × $N$ 位的 ROM 相当于 $M\times2^M\times N$ 的 PLA；PLA 只生成需要的乘积项，所以省。
- FPGA 的 LUT 又回到 ROM 思路：4 输入 LUT = 16 字 × 1 位的 ROM，存的就是真值表；后面接触发器就能做时序。
- SRAM 与 DRAM 都是 RAM（可读写、都易失），区别只在"要不要刷新"和"贵不贵/快不快"。

**可编程性怎么记**（万一判断题问"哪个阵列可编程"）：ROM 的**与阵列（译码器）固定**、或阵列按存储内容定；PLA 的**与阵列和或阵列都可编程**；PAL 的与阵列可编程、或阵列固定。一句话：**ROM 全最小项、PLA 两个都编、PAL 只编与阵列。**

**最容易考的三句话**：

1. SRAM 不用刷新、DRAM 要刷新；两者都易失。
2. ROM 非易失；ROM 用阵列"存真值表"实现组合逻辑。
3. PLA 是"与阵列 + 或阵列"两级；FPGA 的基本单元是 LUT + 触发器。

## 补充 B 点阵作图规范与 5 分钟自测

### 作图规范（画点阵题按这 6 条下笔）

1. **点画在交叉点上**：wordline 与 bitline 的交点，不能画在格子中间或行列末端。
2. **行按地址递增**：$A_1A_0=00$ 在最上；卷面骨架已标行号就照骨架。
3. **bitline 标号照抄卷面**：从左到右是 $D_2D_1D_0$ 还是 a–f，以卷面为准，不要自己重排。
4. **只画点，不画连线**：ROM 点阵里点是唯一记号，不要额外画晶体管或"线与"线。
5. **逐行数 1 的个数**：每行点的个数 = 该输出字里 1 的个数，画完回头数一遍。
6. **图例可加**："● = stored 1" 写一行更稳妥。

### 读图规范（反向题按这 5 条检查）

1. 先确认 bitline 的左右顺序与 wordline 的上下顺序（都印在图上）。
2. 逐行读成表，再逐列转函数；不要一上来就写 SOP。
3. 地址 → 行：one-hot 译码，$A_1$ 是高位，$W_i$ 对应地址 $i$ 的二进制。
4. 列 → 函数：1 的行写最小项，再合并。
5. 高阻题先问"这行被选中没有"，再问"这行存什么"。

### 5 分钟自测

1. F2026 Q6 的点阵里，seg c 在哪些行有点？写出 $c$ 的最小 SOP。
2. F2026 Q6 这块 ROM 一共几个存储单元、多少 bit、多少字节？
3. HW6 Q5 的点阵，地址 00 和 11 的输出字分别是什么？
4. 一个 8 字 × 8 位的 ROM 需要几根地址线？总容量多少字节？
5. HW6 Q5 的 $D_2$ 列后接一个反相器，输出 $Y=\overline{D_2}$ 的表达式是什么？

**答案**：

1. 00、10 两行；$c=\overline{A}$。
2. $4\times6=24$ 个单元 $=24$ bit $=3$ B。
3. 101 和 100。
4. $\log_2 8=3$ 根；$8\times8=64$ bit $=8$ B。
5. $Y=\overline{A_1+\overline{A_0}}=\overline{A_1}\cdot A_0$。
