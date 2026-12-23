---
title: ECE2050 Chapter 05 · 组合逻辑设计（Combinational Logic Design）
---

# ECE2050 Chapter 05 · 组合逻辑设计（Combinational Logic Design）

> **一句话主线**：把文字需求先变成真值表，再用卡诺图或布尔代数得到最简两级式，最后翻译成门电路；本章重点不是再讲一遍化简，而是把“题目”做成“电路”。
> **对应课件**：`ECE2050-Chap5 - Combinational Logic Design.pdf`（33 页）
> **考法索引**：[期中 05 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/midterm-05-boolean-algebra-simplification) · [期中 06 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/midterm-06-canonical-forms-and-logic-conversion) · [期中 07 卡诺图与最小化](/ECE2050-Digital-Logic-and-Systems/midterm-07-karnaugh-maps-and-minimization) · [期中 08 通用门实现](/ECE2050-Digital-Logic-and-Systems/midterm-08-universal-gate-implementation) · [期末 06 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) · [期末 07 译码器MUX与编码器](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders) · [期末 08 加法器与奇偶校验电路](/ECE2050-Digital-Logic-and-Systems/final-08-adders-and-parity)

前置：[04 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra)。第 04 章回答“这个布尔函数还能不能更简”；本章回答“拿到一道文字题，怎样把它做成最简、可画、可检验的门电路”。

## 目录

| 节 | 主题 | 主要课件页 |
|---|---|---|
| 5.1 | 从布尔函数到门级实现 | p4、p16–p21 |
| 5.2 | 组合逻辑设计流程 | p16–p21 |
| 5.3 | AND-OR 与 AOI：三储罐例子 | p4–p7 |
| 5.4 | POS、通用门与气泡推演 | p24–p31 |
| 5.5 | XOR、XNOR 与偶校验 | p8–p14 |
| 5.6 | 无关项的条件与圈法 | p20–p22 |
| 5.7 | 三类设计实例 | p17–p22 |
| 5.8 | 延迟、竞争冒险与后续章节 | 衔接 p16、Ch06、Ch09 |
| — | 公式卡、答题三步、练习、易错点、术语、章间联系 | 全章 |

## 5.1　从布尔函数到门级实现（From Boolean Functions to Gate Networks）

组合逻辑的输出只由当前输入决定，电路中没有记忆、没有把输出接回输入的反馈环。分析（analysis）走“电路 → 表达式”；设计或综合（design / synthesis）走反方向“需求 → 电路”，两种方向本章都要练（讲义 p4、p16–p21）。

第 04 章的布尔代数、标准形式与卡诺图是工具箱；到本章要再把工具串成一条可执行的路线。同一个函数可以在四种表示之间来回翻译：文字规格、真值表、最简布尔式、门级原理图；卡诺图只是中间的一座桥，不是终点。

门级图的读法是“逐级写中间节点”：每个与门产生一个乘积项，每个或门把乘积项相加，每个反相器把该节点取反。输入为原变量还是反变量，决定门输入端有没有气泡或要不要单独放一个 NOT；读图时不能只凭门的外形猜函数。

> **考法**：期中 05 常给一张现成门电路，先问输出表达式，再要求用布尔代数化到最简；先设中间节点、再套恒等式，比盯着整张图硬猜可靠。[期中 05 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/midterm-05-boolean-algebra-simplification)

## 5.2　组合逻辑设计流程（Combinational Logic Design Flow）

从零设计一个组合电路，按下面五步走；每一步的输出都是下一步的输入，最后必须回到真值表核对。

1. **问题描述与变量编码**：列出所有输入、输出，给它们取有意义的名字；说明输入取 1 代表什么、输出在什么条件下为 1。若题目说 HIGH/LOW 有效，先确定变量按高有效还是低有效编码。
2. **列真值表**：$n$ 个输入有 $2^n$ 行，按 `000, 001, …, 111` 的二进制顺序写全；逐行按题意填 0 或 1，不可能出现或输出无意义的组合先标 X（见 5.6）。多个输出就各占一列。
3. **写出并化简标准形式**：输出为 1 的行给出最小项，求和得到 SOP；输出为 0 的行也可写出最大项之积得到 POS。然后用卡诺图圈组或布尔代数化简，得到项数、文字数最少的表达式。
4. **选择最简两级式并画图**：最简 SOP 直接对应 AND-OR（若干与门驱动一个或门）；最简 POS 对应 OR-AND（若干或门驱动一个与门）。需要反变量时加 NOT 或把气泡画在相应输入端。
5. **回验并检查实现**：把最简式代回所有原始行，确认确定的 0/1 没变；再看题目的门型、扇入和级数限制，必要时把两级与或网络改画成 NAND-NAND 或 NOR-NOR。

两个最小起步例（讲义 p16）：已知表达式 $X=AB+CDE$，画两个与门（分别算 $AB$、$CDE$）再送入或门；已知真值表只有 `ABC=011` 和 `100` 两行为 1，则写 $X=\overline{A} B C+A\overline{B}\overline{C}$，用三个反相器（按需）、两个三输入与门和一个二输入或门实现。

![组合逻辑设计的两条起步路径：需求正向设计与现成电路反向分析](img/ECE2050-Chap5-fig07-design-flow.png)

*图 5-1　组合逻辑设计的完整流程：蓝色实线为从需求正向推到门级电路，橙色为两种化简路径，紫红虚线为从已有电路反读方程；方框下标注对应讲义页。据讲义 p5、p16–p21、p24 整理。*

**图怎么看**：从左向右沿蓝色主干，从“需求（一段话规格）”出发，经过真值表，得到方程（SOP/POS），最后画成门级电路。中间两条橙色支路分别表示布尔代数硬算和 K-map 圈组，都是求出方程的化简手段；最终答案按题目要求给方程或门网络。右上角的紫红虚线是反向分析：题目给的是已有门级电路时，由电路反读方程，再反过来化简或验证。

> **考法**：期末 06 常给文字条件或真值表，要求写最简与或式并画两级 AND-OR 实现；先确认 1 的输出行，再把反相器或输入气泡算进图里。[期末 06 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)

## 5.3　AND-OR 与 AOI：三储罐例子（AND-OR and AND-OR-Invert）

**与或式（SOP，Sum-of-Products）**是若干乘积项之“或”：$Y=P_1+P_2+\cdots+P_k$，每个 $P_i$ 是一个或多个文字之“与”。直接实现就是两级 **AND-OR**：第一级与门各算一个乘积项，第二级或门汇总。例如 $Y=AB+CD$ 用两个二输入与门加一个二输入或门（讲义 p4）。

**与或非（AOI，AND-OR-Invert）**是在与或网络的输出端再整体取反：$Y=\overline{AB+CD}$。按正逻辑画，信号先经 AND、再经 OR、最后经过反相气泡；这个末级气泡是 AOI 的名字来源，不能漏掉（讲义 p6）。

对 p6 的式子用德摩根定律拆开，会看到一个“先或后与”的 POS 外形：

$$Y=\overline{AB+CD}=(\overline{A}+\overline{B})(\overline{C}+\overline{D}).$$

所以同一个功能既能看成“与或后取反”，也能看成“和项之积”；讲义 p6 旁注的 ORs followed by ANDs 说的是后一种等效读法，并不是把前级的与门换成或门（讲义 p6）。

**三储罐例子：高有效与低有效。** 三个罐各有一个液位传感器，任意两个或三个罐液位过低时报警。

- 若传感器 HIGH（1）表示“该罐液位低”（讲义 p5），报警条件是至少两个输入为 1。任选两个输入同时为 1 就应报警，故 $X=AB+AC+BC$；三个两输入与门分别做 $AB$、$AC$、$BC$，再送三输入或门。
- 若 LOW（0）才表示“该罐液位低”（讲义 p7），报警条件是至少两个输入为 0。此时 $X=\overline{AB+AC+BC}$，即先把“至少两个为 1”的与或网络算出，再整体取反；末级反相器就是 AOI 的气泡。
- 把后一式的反号推入或门和与门，得到 $X=(\overline{A}+\overline{B})(\overline{A}+\overline{C})(\overline{B}+\overline{C})$：三个或门先做和项，再进一个三输入与门。两种画法功能相同，只是 SOP 与 POS 的外形不同（讲义 p7）。

做这类题的第一件事是统一约定：“1 表示液位低”还是“LOW 表示液位低”。信号有效电平反过来时，同一个报警条件往往在表达式外面多一层取反；先写清物理含义，再套德摩根，可避免整式反号错误。

> **考法**：AOI 的末级气泡常与通用门重画一起考；先认出“与—或—整体取反”，再用 $\overline{U+V}=\overline{U}\overline{V}$ 或气泡推演化成题目要求的形式。[期中 06 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/midterm-06-canonical-forms-and-logic-conversion)

## 5.4　POS、通用门与气泡推演（OR-AND, NAND/NOR and Bubble Pushing）

**或与式（POS，Product-of-Sums）**是若干和项之“积”：$Y=S_1S_2\cdots S_k$，每个 $S_j$ 是若干文字之“或”。直接实现是两级 **OR-AND**：第一级或门产生各和项，第二级与门把和项相乘。例如 $Y=(A+B)(C+D)$ 用两个或门再进一个与门；由真值表的 0 行写最大项时，输入为 0 写原变量、输入为 1 写反变量（讲义 p6、Ch04 标准形式）。

两条实现路径要成对记忆：**最简 SOP → 两级 AND-OR → 等价 NAND-NAND；最简 POS → 两级 OR-AND → 等价 NOR-NOR。** 转换靠双重否定，不是换一种门随便画。

对 SOP，记每个乘积项为 $P_i$，则

$$F=P_1+P_2+\cdots+P_k=\overline{\overline{P_1}\cdot\overline{P_2}\cdots\overline{P_k}}.$$

第一级每个 NAND 产生 $\overline{P_i}$，第二级 NAND 把各反相乘积再“与非”，双反消去后输出 $F$。例如 $AB+CD$ 只要三个二输入 NAND：前两个分别得 $\overline{AB}$、$\overline{CD}$，第三个得 $\overline{\overline{AB}\cdot\overline{CD}}=AB+CD$。

对 POS，记每个和项为 $S_j$，则

$$F=S_1S_2\cdots S_k=\overline{\overline{S_1}+\overline{S_2}+\cdots+\overline{S_k}}.$$

第一级每个 NOR 产生 $\overline{S_j}$，第二级 NOR 再“或非”一次，得到各和项之积。注意：把 POS 错画成 NAND-NAND、把 SOP 错画成 NOR-NOR，通常都不等价。上述写法假定所需扇入可直接取得；若题目只准用二输入门，多输入与/或还要分解，级数可能超过两级。

**NAND 与 NOR 是通用门（universal gate）**：只用其中一种就能实现 NOT、AND、OR 等任意基本门。以二输入门为例，所需门数如下（讲义 p24–p25）。

| 目标门 | 只用二输入 NAND | 只用二输入 NOR |
|---|---|---|
| NOT | 1 个：两输入并接，$\overline{A\cdot A}=\overline{A}$ | 1 个：两输入并接，$\overline{A+A}=\overline{A}$ |
| AND | 2 个：先 NAND 得 $\overline{AB}$，再用并接 NAND 反相 | 3 个：两个 NOR 并接分别产生 $\overline{A},\overline{B}$，再送一个 NOR 得 $\overline{\overline{A}+\overline{B}}=AB$ |
| OR | 3 个：两个并接 NAND 产生 $\overline{A},\overline{B}$，再送 NAND 得 $\overline{\overline{A}\overline{B}}=A+B$ | 2 个：先 NOR 得 $\overline{A+B}$，再用并接 NOR 反相 |
| NOR | 4 个：先按 OR 的 3 个 NAND 接法，再串一个并接 NAND 反相 | 直接实现，1 个 NOR 即可 |
| NAND | 直接实现，1 个 NAND 即可 | 4 个：先按 AND 的 3 个 NOR 接法，再串一个并接 NOR 反相 |

**德摩根等效符号与气泡推演。** 同一逻辑门有两种画法：NAND 既是“与门加输出气泡”，也是“输入带气泡的或门”，后者叫负或（negative-OR）；NOR 既是“或门加输出气泡”，也是“输入带气泡的与门”，后者叫负与（negative-AND）。所以 NAND 的对偶符号是负或，不是负与（讲义 p27）。

推气泡时记住两条：一条导线两端各有一个气泡就成对消去；要把门输出端的气泡“推”到全部输入端，必须同时把门体从 AND 换成 OR（或从 OR 换成 AND），反之亦然。推演通常从最终输出开始，把末级气泡向内推，直到得到题目想要的门型；中间节点每改画一次都要保证逻辑等价（讲义 p28–p30）。

![气泡推演示例：原网络与等价改画](img/ECE2050-Chap5-fig11-bubble-pushing.png)

*图 5-2　讲义 p31 的气泡推演示例；上排为原网络，下排为等效改画，蓝色高亮的是改画的首、末两级。*

**图怎么看**：上排第一级是 NOR，把 $A,B$ 变成 $\overline{A+B}$，后两级都是 NAND；下排把第一级改画成带输入气泡的 AND（仍输出 $\overline{A}\overline{B}=\overline{A+B}$），中间 NAND 保持不变，末级改画成带输入气泡的 OR。沿下排逐级写：左级 $g_1=\overline{A}\overline{B}$，中级 $g_2=\overline{g_1C}$，末级 $Y=\overline{g}_2+\overline{D}=g_1C+\overline{D}=C\overline{A+B}+\overline{D}$；与上排逐级展开所得结果相同。

> **考法**：同一函数不一定只能用两级门，期末 07 也可能把实现载体换成译码器或 MUX；先得到最简式，再按器件的输入/选择端接法翻译。[期末 07 译码器、MUX 与编码器](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders)

## 5.5　XOR、XNOR 与偶校验（XOR, XNOR and Even Parity）

### 异或与同或（XOR and XNOR）

**异或（XOR，exclusive-OR）**两输入不同时输出 1，相同时输出 0；**同或（XNOR，exclusive-NOR）**正好相反，相同时输出 1（讲义 p8–p9）。

| $A$ | $B$ | $A\oplus B$（XOR） | $\overline{A\oplus B}$（XNOR） |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

由真值表或最小项可写 $A\oplus B=\overline{A} B+A\overline{B}$，$\overline{A\oplus B}=\overline{A}\overline{B}+AB$。XNOR 就是 XOR 的输出取反；XOR 满足交换律、结合律，还有 $A\oplus0=A$、$A\oplus1=\overline{A}$、$A\oplus A=0$、$A\oplus\overline{A}=1$。因此多个变量连异或时顺序可换，结果只取决于“输入中 1 的个数是奇数还是偶数”：奇数个 1 时 XOR 输出 1，偶数个 1 时输出 0。

### 偶校验位与生成器（Even Parity Bit and Generator）

**偶校验（even parity）**的约定是：原始数据位加上一个额外的**奇偶位（parity bit）**后，整个码字中 1 的总数必须为偶数。生成器输出记为 $P$；数据里本来有奇数个 1 就补 $P=1$，已有偶数个 1 就补 $P=0$。这正好是“对数据位求异或”，所以偶校验生成器用 XOR 树实现（讲义 p11–p13）。

- **2 位数据生成器**（p11）：$P=A\oplus B$，一个 XOR。数据 `01`、`10` 各含一个 1，故 $P=1$；`00`、`11` 的 $P=0$。加上 P 后，输出的是总宽 3 位的偶校验码。
- **3 位数据生成器**（p12）：$P=A\oplus B\oplus C$，两个 XOR。真值表中 $P=1$ 的最小项为 `001,010,100,111`；用 $A\oplus B$ 与 $B\oplus C$ 等关系可把四项化为 $A\oplus B\oplus C$，不必用四个孤立最小项硬搭与或网络。
- **4 位数据生成器**（p13）：$P=A_0\oplus A_1\oplus A_2\oplus A_3$，三个二输入 XOR。先并行算 $A_0\oplus A_1$、$A_2\oplus A_3$，再把两路结果异或，树深为 2 级门。
- **5 位数据生成器（※同一规律推广）**：$P=A_0\oplus A_1\oplus A_2\oplus A_3\oplus A_4$，四个 XOR。原始数据位原样旁路，P 是额外的一位，不替换任何数据位。

![4 位偶校验生成器的平衡 XOR 树](img/ECE2050-Chap5-fig06-parity-xor-tree.png)

*图 5-3　4 位偶校验生成器的平衡 XOR 树（据讲义 p13 重绘）；示例输入 $I_3I_2I_1I_0=1011$，三个 1 为奇数，故输出 $P=1$。*

**图怎么看**：最左层把相邻数据位两两异或，$I_0\oplus I_1=1\oplus1=0$，$I_2\oplus I_3=0\oplus1=1$；末级再算 $0\oplus1=1$ 即得 $P$；图中只画校验位的生成，四位数据仍从另一条旁路送出，最后与 P 拼成 5 位偶校验码。

### 奇偶校验器（Parity Checker）

校验端收到数据位和一位奇偶位，把**它们全部**一起异或，令 $Error$ 为校验器输出（讲义 p14）：

$$Error=A_0\oplus A_1\oplus A_2\oplus A_3\oplus P.$$

若收到的五位码字中 1 的总数为偶数，逐位异或的结果为 0，故 $Error=0$ 表示通过；若总数为奇数，结果为 1，故 $Error=1$ 表示检出错。对 p13 生成的 5 位偶校验码，p14 的校验器共需 4 个二输入 XOR；其第一层仍可复用 4 位生成器的平衡树，再把结果与 P 异或。

| 原始数据位数 | 生成器输出（偶校验位） | 生成器 XOR 数 | 校验器输出（收到 n 位数据 + P） | 校验器 XOR 数 | 依据 |
|---|---|---|---|---|---|
| 2 | $P=A\oplus B$ | 1 | $Error=A\oplus B\oplus P$ | 2 | p11；校验式为同一规律 |
| 3 | $P=A\oplus B\oplus C$ | 2 | $Error=A\oplus B\oplus C\oplus P$ | 3 | p12；校验式为同一规律 |
| 4 | $P=A_0\oplus A_1\oplus A_2\oplus A_3$ | 3 | $Error=A_0\oplus A_1\oplus A_2\oplus A_3\oplus P$ | 4 | p13–p14 |
| 5 | $P=A_0\oplus A_1\oplus A_2\oplus A_3\oplus A_4$ | 4 | $Error=A_0\oplus\cdots\oplus A_4\oplus P$ | 5 | ※按同一规律推广 |

**奇偶位的位置。** 生成器画出的是额外的 P 支路，原始数据位不变；通常把 P 放在数据位之后，组成 $n+1$ 位码字。异或满足交换律，所以校验端只要把“同一组数据位和那一位 P”全部异或即可，P 在码字中的排列位置不影响校验结果；但发送端和接收端必须约定一致。讲义 p14 标题中的 **5-bit checker** 指总码长 5 位，即 4 个数据位加 1 个校验位，不要误读成 5 个数据位。

**能检什么错。** 校验器只给出 $Error=1$ 或 0，不给错误位置，也不改正数据。以偶校验为例，翻转任意**一个**数据位或校验位都会使 1 的总数由偶变奇，$Error$ 从 0 变 1，所以单比特错一定能检出（讲义 p14）。※若同时翻转两个位，1 的总数奇偶性不变，$Error$ 仍为 0；因此偶校验只能检出奇数个位翻转，无法检出偶数个位翻转，也不能纠错。

> **考法**：奇偶生成器与校验器常被要求改用全 NAND 门或全加器搭建；先写 $P$、$Error$ 的异或表达式，再把 XOR 展开成 $A\oplus B=\overline{A} B+A\overline{B}$ 或用全加器求和端实现。[期中 08 通用门实现](/ECE2050-Digital-Logic-and-Systems/midterm-08-universal-gate-implementation) · [期末 08 加法器与奇偶校验电路](/ECE2050-Digital-Logic-and-Systems/final-08-adders-and-parity)

## 5.6　无关项的条件与圈法（Don't Care Conditions）

**无关项（don't care）**是规格允许输出任意的输入组合，在真值表或卡诺图中记 X。来源有两类：一是输入组合在系统中永远不会发生，例如互斥信号不会同时有效、BCD 码不会出现 `1010`–`1111`；二是输出在这些组合下不被使用，例如优先级电路里被更高优先级压住的低位输入（讲义 p20–p22）。

X 既不是 0，也不是未知故障，而是设计者可自由选 0 或 1 的“弹性格”。在卡诺图中圈组时按以下规则处理：

- 首先保证每一个确定的 1 至少被一个圈覆盖；X 没有覆盖义务，不必把每个 X 都圈进去。
- 如果某个 X 能被圈进一个更大的合法圈，就把它当成 1；若圈进 X 不能使圈变大，或会碰到确定的 0，就把它当 0。
- 同一个 X 可以同时被多个圈借用；不能为了多圈一个 X 而把确定的 0 也包进圈。只由 X 组成、不包含任何确定 1 的圈没有意义。
- 圈组规则与普通卡诺图相同：圈的大小取 $2^k$ 格，尽量少圈、每个圈尽量大，最后写成最简 SOP；也可以把 X 当 0 后按 POS 求最简式，再比较哪种实现更省。

例如讲义 p22 把 4 个输入的 16 行优先级表压缩成 5 行：`0000→0000`、`0001→0001`、`001X→0010`、`01XX→0100`、`1XXX→1000`。这里 X 表示低位输入被更高优先级屏蔽，填 0 或 1 都不改变输出，因此可以把大片条件合成一个乘积项。相反，若把所有 X 一律当 0，就会丢掉扩圈机会、写出更长的表达式。

> **考法**：期中 07 会借 BCD 等约束给出无关项，要求求最简与或式；把永远不会出现的码组标 X，并让 X 帮相邻的 1 扩成更大的 $2^k$ 圈，而不是把它们当成必须避开的 0。[期中 07 卡诺图与最小化](/ECE2050-Digital-Logic-and-Systems/midterm-07-karnaugh-maps-and-minimization)

## 5.7　三类设计实例（Design Examples）

### 恰好三个 1（Exactly Three Ones）

四输入 $A,B,C,D$，输出 $X=1$ 当且仅当四个输入中**恰好**有三个 1。满足条件的只有 `0111`、`1011`、`1101`、`1110` 四行，其余 12 行（包括 `1111` 的四个 1）输出均为 0（讲义 p17）。

$$X=\overline{A} B C D+A\overline{B} C D+AB\overline{C} D+ABC\overline{D}.$$

这四个最小项两两之间至少改变两个输入位，例如 `0111` 与 `1011` 在 A、B 两位上都不同，在四变量卡诺图里不相邻，不能合并成二格圈。因此最小 SOP 就是四个四文字乘积项，各覆盖一个孤立的最小项；实现时可用四个四输入与门（反变量按需由 NOT 或输入气泡提供）再加一个四输入或门。“恰好三个”不等于“至少三个”，漏掉 1111 这一边界判断是常见失分点。

### 化简现成电路（Simplifying an Existing Circuit）

**例 1（讲义 p18）。** 电路先由三个反相器和一个三输入与门产生 $\overline{A}\overline{B}\overline{C}$，再用一个反相器得到节点 $N=\overline{\overline{A}\overline{B}\overline{C}}=A+B+C$。N 一路与 C 相与，另一路直接与 D 一起送进末级或门，所以输出是 $X=NC+N+D$。用吸收律 $N+NC=N$：

$$X=N(C+1)+D=N+D=A+B+C+D.$$

原图多级门的功能其实只是一个四输入或门。若直接把 $NC$ 那一支删掉，必须先用布尔代数证明它被 N 吸收；不能只凭“看起来多余”就删门（讲义 p18）。

**例 2（讲义 p19）。** $X=A\overline{B}\overline{C}+AB\overline{C}\overline{D}+\overline{A}\overline{B}\overline{C} D+\overline{A}\overline{B}\overline{C}\overline{D}$。先展开成最小项得 $m_0,m_1,m_8,m_9,m_{12}$，卡诺图中把 $AB=00$ 与 $AB=10$ 两行、$CD=00$ 与 $CD=01$ 两列的四格合成一组，得 $\overline{B}\overline{C}$；再把 $m_8$ 与 $m_{12}$ 这一对合成 $A\overline{C}\overline{D}$。故最简 SOP 为

$$X=A\overline{C}\overline{D}+\overline{B}\overline{C}.$$

这个例子说明“化简现成电路”的通用做法：先把图读成节点方程或标准式，再用代数或卡诺图化简，最后可画出只剩两个与门和一个或门的电路。代数操作与卡诺图圈组互相印证，比只靠某一套变形更稳（讲义 p19）。

### 优先级电路（Priority Circuit）

四个请求输入 $A_3,A_2,A_1,A_0$，优先级 $A_3>A_2>A_1>A_0$；输出 $Y_3,Y_2,Y_1,Y_0$ 用 one-hot（独热）码指出当前被批准的最高优先级请求。若 $A_3=1$，无论低三位是什么都只响应 A3；只有 A3 为 0 时才轮到 A2；依此类推；全 0 时输出 0000（讲义 p20–p21）。

| $A_3A_2A_1A_0$ | $Y_3Y_2Y_1Y_0$ | 说明 |
|---|---|---|
| 0000 | 0000 | 无请求 |
| 0001 | 0001 | 只有 A0 有效 |
| 001X | 0010 | A1 有效且 A3、A2 均为 0，A0 被忽略 |
| 01XX | 0100 | A2 有效且 A3=0，A1、A0 被忽略 |
| 1XXX | 1000 | A3 最高，低位全被忽略 |

把每一行“输出为 1 的条件”直接写出来，就是四个优先级方程（讲义 p21）：

$$Y_3=A_3,\qquad Y_2=\overline{A}_3A_2,\qquad Y_1=\overline{A}_3\overline{A}_2A_1,\qquad Y_0=\overline{A}_3\overline{A}_2\overline{A}_1A_0.$$

记忆法是“我自己为 1，且所有比我优先级更高的请求都为 0”。一般地 $Y_i=A_i\prod_{j>i}\overline{A}_j$。实现时 Y3 可由 A3 直通；其余输出各用一个与门，较高优先级输入经反相后接进与门。表里的 X 是低优先级输入被屏蔽造成的无关项，不是数据丢失；同一个多输出电路共享优先级信息，不必为每个输出独立重复造门。

## 5.8　延迟、竞争冒险与后续章节（Delay and Hazards）

以上流程都按**理想布尔模型**计算：输入一变，门输出立即跟着变，导线没有延迟。真实逻辑门需要有限的时间才能翻转，这称为传播延迟（propagation delay）；同一信号可能经不同路径、不同级数到达会合点，快慢不同就产生竞争（race）。若输出本应保持稳定却因此短暂跳错一下再恢复，这个窄脉冲称为毛刺（glitch）或竞争冒险（hazard）。

典型情形是静态 1 冒险：固定其余输入，只让一个变量翻转；理论上输出应恒为 1，但“关闭旧乘积项”和“打开新乘积项”的两条路径延迟不同，中间可能出现短暂低电平。它不是卡诺图化简错了，而是零延迟假设在真实硬件中不成立。※这是从本章走向后续章节的接口，具体计算与分析留给后续：

- [06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks) p46–p54 正式定义传播延迟 $t_{pd}$、污染延迟 $t_{cd}$、关键路径，并用 $t_{pd}$ 解释毛刺；对单个输入变化引起的静态毛刺，可在 K-map 上补一个共识项圈（冗余项）来消除。
- [09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm) p30–p40 把组合逻辑放进同步时序系统，讨论寄存器采样与时钟周期约束；只要组合输出在采样沿前已稳定，毛刺可被寄存器隔离，不必也不可能消灭所有毛刺。

## 公式卡（Formula Card）

| 名称 | 公式 | 用途或出处 |
|---|---|---|
| 与或式（SOP） | $Y=P_1+P_2+\cdots+P_k$ | 乘积项之和，两级 AND-OR（p4） |
| 与或非（AOI） | $Y=\overline{P_1+P_2+\cdots+P_k}$ | 与或网络后整体取反（p6） |
| 三罐 LOW 有效 | $X=\overline{AB+AC+BC}=(\overline{A}+\overline{B})(\overline{A}+\overline{C})(\overline{B}+\overline{C})$ | 至少两个输入为 0（p7） |
| 或与式（POS） | $Y=S_1S_2\cdots S_k$ | 和项之积，两级 OR-AND（p6） |
| NAND-NAND | $F=\overline{\overline{P_1}\cdot\overline{P_2}\cdots\overline{P_k}}$ | 把 SOP 改为全 NAND 实现（p24） |
| NOR-NOR | $F=\overline{\overline{S_1}+\overline{S_2}+\cdots+\overline{S_k}}$ | 把 POS 改为全 NOR 实现（p25） |
| XOR | $A\oplus B=\overline{A} B+A\overline{B}$ | 两输入不同时输出 1（p8） |
| XNOR | $\overline{A\oplus B}=\overline{A}\overline{B}+AB$ | 两输入相同时输出 1（p9） |
| XOR 恒等式 | $A\oplus0=A,\quad A\oplus1=\overline{A},\quad A\oplus A=0$ | 奇偶位与校验的基础 |
| 偶校验生成器 | $P=A_0\oplus A_1\oplus\cdots\oplus A_{n-1}$ | n 位数据用 n−1 个二输入 XOR（p11–p13） |
| 偶校验校验器 | $Error=P\oplus A_0\oplus A_1\oplus\cdots\oplus A_{n-1}$ | Error=1 报错，n 位数据用 n 个 XOR（p14） |
| 优先级输出 | $Y_i=A_i\prod_{j>i}\overline{A}_j$；例 $Y_1=\overline{A}_3\overline{A}_2A_1$ | 最高有效请求的 one-hot 指示（p21） |
| 恰好三个 1 | $X=\overline{A} BCD+A\overline{B}CD+AB\overline{C} D+ABC\overline{D}$ | 四个互不相邻的最小项（p17） |
| 吸收律 | $N+NC=N$ | 化简现成电路中的冗余支路（p18） |

## 答题三步（Answer Template）

1. **定变量与规格**：给输入、输出命名，写明 1 代表高电平还是某事件发生；把“恰好、至少、优先、有效电平”翻译成输出为 1 的条件，按二进制顺序列全真值表，不出现或无意义的组合标 X。
2. **列式并化简**：对确定的 1 写最小项之和得到 SOP（必要时对 0 写最大项之积得到 POS）；用卡诺图圈组或布尔代数化简，决定 X 的取舍，比较项数与每项文字数，得到最简式。若题目给现成电路，则先设中间节点写方程，再按同样方法化简。
3. **实现并回验**：按最简 SOP 画 AND-OR、按最简 POS 画 OR-AND，按需补反相器或输入气泡；若限定通用门，就转 NAND-NAND 或 NOR-NOR 并消去成对气泡；最后逐行核对真值表、门型、极性和扇入。

## 练习（Check Yourself）

**练习 1（判断）** 判断下列说法是否正确，并说明理由。

（1）AOI 门实现的是“先与、再或、最后整体取反”。  
（2）只用二输入 NOR 门可以搭出 NOT、AND、OR、NAND 中的任一种。  
（3）偶校验接收端输出 $Error=1$，说明收到的数据位与校验位中 1 的个数为奇数。

**答案**：（1）正确；（2）正确；（3）正确。　**解析**：（1）AOI 即 AND-OR-Invert，末级整体取反不能省（p6）。（2）NOR 是通用门：NOT 用 1 个，OR 用 2 个，AND 用 3 个，NAND 用 4 个（p25）。（3）校验端把所有位异或；总数为奇数时异或为 1，故 $Error=1$。若发生偶数次位翻转，奇偶性不变，$Error$ 仍为 0。

**练习 2（选择）** 四位数据 $A_3A_2A_1A_0=1011$，其偶校验位 P 和用该合法码字输入校验器时的 Error 分别是（　）。  
A. $P=0$，$Error=0$　　B. $P=1$，$Error=0$　　C. $P=1$，$Error=1$　　D. $P=0$，$Error=1$

**答案**：B。　**解析**：数据 1011 中有三个 1，为奇数，故 $P=1$ 使总 1 数为 4（偶数）；$Error=1\oplus0\oplus1\oplus1\oplus1=0$，合法码字通过校验。校验器输出的是“是否检出错”，不是校验位的反。

**练习 3（填空）**  
（1）四输入函数“恰好三个 1”的最小 SOP 有______个乘积项，每项含______个文字。  
（2）四输入优先级 $A_3>A_2>A_1>A_0$ 中，$Y_1=$______。

**答案**：（1）4，4；（2）$\overline{A}_3\overline{A}_2A_1$。　**解析**：（1）`0111,1011,1101,1110` 四个最小项两两不相邻，各占一项且每项四个文字（p17）。（2）A1 获胜当且仅当 $A_3=0,A_2=0,A_1=1$；A0 优先级更低，不影响 Y1（p21）。

**练习 4（简算）** 已知 $F(A,B,C)=\sum m(0,2)+d(1,3)$，用卡诺图求最简 SOP。

**答案**：$F=\overline{A}$。　**解析**：$m_0,m_2$ 对应 `000,010`，$d(1,3)$ 对应 `001,011`。把两个无关项都当 1，则 `000,001,010,011` 四格恰好是 A=0 的整块，圈成一个四格圈，消去 B、C，得 $F=\overline{A}$。若把无关项全当 0，只能得 $\overline{A}\overline{C}$，不是最简。

**练习 5（简算与实现）** 只用二输入 NAND 门实现 $Y=AB+CD$，需要几个门？写出各级输出并说明为什么等价。

**答案**：3 个 NAND 门。　**解析**：令 $G_1=\overline{AB}$、$G_2=\overline{CD}$，分别用一个 NAND；第三个 NAND 接收 $G_1,G_2$，输出 $Y=\overline{G_1G_2}=\overline{\overline{AB}\cdot\overline{CD}}=AB+CD$，正是两级 NAND-NAND 结构（p24）。

## 易错点（Pitfalls）

| 易错写法 | 为什么错 | 正确做法 |
|---|---|---|
| 把“恰好三个 1”写成至少三个，或把 1111 也列入输出 1 | 1111 有四个 1，不满足“恰好” | 只取四个重量为 3 的最小项；它们是孤立格，不能合并（p17） |
| 无关项全填 0，或为了多圈 X 把确定的 0 也圈进去 | X 可自由取 0/1，但不是必须覆盖的 1；确定的 0 绝不能进圈 | 只把能扩大合法圈的 X 当 1；每个确定 1 必须覆盖，不为圈 X 而圈 0（p20–p22） |
| AOI 漏掉末级反相，或德摩根只改符号不换运算 | $\overline{AB+CD}$ 不是 $AB+CD$；反号推入后与、或要互换 | 先确认整体取反，再用 $\overline{U+V}=\overline{U}\overline{V}$ 或 $\overline{UV}=\overline{U}+\overline{V}$ 展开（p6） |
| 把 XOR 与 XNOR 的真值表记反 | XOR 是“不同为 1”，XNOR 是“相同为 1”，两者输出互为反 | 记 $A\oplus B=\overline{A} B+A\overline{B}$；XNOR 写 $\overline{A\oplus B}=\overline{A}\overline{B}+AB$（p8–p9） |
| 校验时漏掉奇偶位 P，或把 Error 当成奇偶位本身 | 校验器要把数据位和收到的 P 一起异或；Error 是“是否出错”的标志 | 生成 $P$ 用数据位异或；校验 `$Error=P\oplus$ 全部数据位，合法偶码字得 0，单比特错得 1（p13–p14） |
| 认为 POS 用 NAND-NAND、SOP 用 NOR-NOR；把 NAND 的负逻辑符号说成负与 | SOP→NAND-NAND，POS→NOR-NOR；NAND 的等效输入气泡符号是负或 | 用双重否定推导；记 NAND＝与门加输出泡＝负或，NOR＝或门加输出泡＝负与（p24–p27） |
| 推气泡时只换门形不换门体，或把一条导线上的气泡随意增加/删除 | 只有同一导线两端各一个气泡才能抵消；推过门体时 AND 与 OR 必须互换 | 从输出向输入逐级推，每改画一级就用德摩根或写中间节点核验等价（p28–p31） |

## 术语对照（Glossary）

| 中文（English） | 一句话含义 |
|---|---|
| 组合逻辑（Combinational Logic） | 输出只由当前输入决定、无记忆的数字逻辑 |
| 真值表（Truth Table） | 按二进制顺序列出所有输入组合及对应输出的表 |
| 积之和 / 与或式（Sum-of-Products, SOP） | 若干乘积项相或；最简式直接对应 AND-OR |
| 和之积 / 或与式（Product-of-Sums, POS） | 若干和项相与；最简式直接对应 OR-AND |
| 最小项（Minterm） | 每个变量恰出现一次、对应真值表某一输出 1 行的乘积项 |
| 最大项（Maxterm） | 每个变量恰出现一次、对应真值表某一输出 0 行的和项 |
| 两级逻辑（Two-Level Logic） | 信号只经过 AND-OR、OR-AND 或等效的通用门两级 |
| 与或非（AND-OR-Invert, AOI） | 先做与或网络，再把输出整体取反的逻辑形式或门类 |
| 通用门（Universal Gate） | 单独一种就能搭出 NOT、AND、OR 等任意逻辑门的门，如 NAND、NOR |
| 与非门（NAND Gate） | AND 后取反；也可画成输入带气泡的 OR（负或） |
| 或非门（NOR Gate） | OR 后取反；也可画成输入带气泡的 AND（负与） |
| 德摩根等效符号（DeMorgan Equivalent Symbols） | 利用取反和 AND/OR 互换得到的同一逻辑门的另一种画法 |
| 异或（Exclusive-OR, XOR） | 两输入不同输出 1、相同输出 0，记作 $\oplus$ |
| 同或（Exclusive-NOR, XNOR） | XOR 的输出取反，两输入相同输出 1 |
| 偶校验（Even Parity） | 数据位加校验位后，码字中 1 的总数为偶数的校验约定 |
| 奇偶位（Parity Bit） | 为满足奇偶约定而附加的冗余位，不是原始数据位 |
| 奇偶生成器（Parity Generator） | 对数据位求异或产生奇偶位的电路 |
| 奇偶校验器（Parity Checker） | 对数据位和收到校验位一起异或，输出 Error 标志的电路 |
| 无关项（Don't Care） | 规格允许输出任意（不可能输入或输出不被关心）的输入组合，记 X |
| 优先级电路（Priority Circuit） | 多个请求同时有效时只响应最高优先级请求的电路 |
| 传播延迟（Propagation Delay） | 输入变化后，输出最迟稳定到正确值所需的门延迟 |
| 毛刺 / 竞争冒险（Glitch / Hazard） | 因不同路径延迟不等，输出短暂偏离正确值的错误脉冲 |

## 与其他章的联系（Links）

- **先修 [04 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra)**：第 04 章给出布尔恒等式、标准形式与卡诺图；本章把这些工具用于“问题描述→真值表→最简式→电路”的完整设计流程。
- **后续 [06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks)**：从 5.8 的理想门假设继续，p46–p54 量化 $t_{pd}$、$t_{cd}$、关键路径与毛刺，并讲补共识项；本章的 XOR、通用门与 AOI 也是加法器、译码器和 MUX 的积木。
- **后续 [09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm)**：p30–p40 把组合逻辑放进寄存器之间，讨论同步时序约束与采样；它回答“组合网络有时延和毛刺，为什么系统仍能可靠工作”。
- **延伸题型 [期中 11 延迟时序与毛刺](/ECE2050-Digital-Logic-and-Systems/midterm-11-delay-timing-and-glitches)**：学完第 06 章后，可把本章 5.8 的定性认识接到延迟计算、关键路径和毛刺消除的题目上。

