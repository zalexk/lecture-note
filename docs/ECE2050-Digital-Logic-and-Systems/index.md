# ECE2050 · Digital Logic and Systems

数字逻辑与系统。

| 项目 | 内容 |
| --- | --- |
| 课程代码 | ECE2050 |
| 课程名称 | Digital Logic and Systems（数字逻辑与系统） |
| 授课教师 | Tinghuan Chen |
| 主要教材 | Harris & Harris, *Digital Design and Computer Architecture* (Elsevier, 2024) |

## 本课程笔记

| 章节 | 主题 | 对应课件 |
| --- | --- | --- |
| [Ch1 数字逻辑导论](/ECE2050-Digital-Logic-and-Systems/chap1-introduction) | Introduction | Chapter 1（共 44 页） |
| [Ch2 数制系统](/ECE2050-Digital-Logic-and-Systems/chap2-number-systems) | Number Systems | Chapter 2（共 73 页） |
| [Ch3 逻辑门](/ECE2050-Digital-Logic-and-Systems/chap3-logic-gates) | Logic Gates | Chapter 3（共 25 页） |
| [Ch4 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/chap4-boolean-algebra-and-logic-simplification) | Boolean Algebra and Logic Simplification | Chapter 4（共 63 页） |
| [Ch5 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/chap5-combinational-logic-design) | Combinational Logic Design | Chapter 5（共 33 页） |
| [Ch6 组合逻辑标准构件](/ECE2050-Digital-Logic-and-Systems/chap6-combinational-building-blocks) | Combinational Building Blocks | Chapter 6（共 56 页） |
| [Ch7 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/chap7-sequential-logic-design) | Sequential Logic Design | Chapter 7（共 32 页） |
| [Ch8 移位寄存器](/ECE2050-Digital-Logic-and-Systems/chap8-shift-registers) | Shift Registers | Chapter 8（共 34 页） |
| [Ch9 有限状态机](/ECE2050-Digital-Logic-and-Systems/chap9-finite-state-machine) | Finite State Machine | Chapter 9（共 42 页） |
| [Ch10 计数器](/ECE2050-Digital-Logic-and-Systems/chap10-counter) | Counter | Chapter 10（共 40 页） |
| [Ch11 存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/chap11-memory-and-logic-arrays) | Memory & Logic Arrays | Chapter 11（共 38 页） |

## 期中题型大全

把四套历届期中卷（2024、2025 春、2025 秋、2026）与 HW1–HW3 拆成 12 个课题、67 个题型。每个题型按「识别特征 → 原题 → 官方答案 → 解题步骤 → 答案复盘 → 易错点 → 变体」写，重点是复盘官方答案每一步依据的规则。

| 篇 | 主题 | 题型数 |
| --- | --- | --- |
| [00 总纲](/ECE2050-Digital-Logic-and-Systems/midterm-00-overview) | 使用说明、考试信息、按卷索引 | — |
| [01 数制与转换](/ECE2050-Digital-Logic-and-Systems/midterm-01-number-systems-and-conversion) | Number Systems and Conversion | 6 |
| [02 补码与有符号算术](/ECE2050-Digital-Logic-and-Systems/midterm-02-twos-complement-and-signed-arithmetic) | Two's Complement and Signed Arithmetic | 7 |
| [03 编码、校验与浮点](/ECE2050-Digital-Logic-and-Systems/midterm-03-codes-error-detection-and-floating-point) | Codes, Error Detection and Floating Point | 5 |
| [04 逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics) | Logic Gates and Electrical Characteristics | 5 |
| [05 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/midterm-05-boolean-algebra-simplification) | Boolean Algebra Simplification | 4 |
| [06 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/midterm-06-canonical-forms-and-logic-conversion) | Canonical Forms and Logic Conversion | 7 |
| [07 卡诺图与最小化](/ECE2050-Digital-Logic-and-Systems/midterm-07-karnaugh-maps-and-minimization) | Karnaugh Maps and Minimization | 8 |
| [08 通用门实现](/ECE2050-Digital-Logic-and-Systems/midterm-08-universal-gate-implementation) | Universal Gate Implementation | 5 |
| [09 加法器与运算电路](/ECE2050-Digital-Logic-and-Systems/midterm-09-adders-and-arithmetic-circuits) | Adders and Arithmetic Circuits | 6 |
| [10 多路选择器与译码器](/ECE2050-Digital-Logic-and-Systems/midterm-10-multiplexers-and-decoders) | Multiplexers and Decoders | 9 |
| [11 延迟、时序与毛刺](/ECE2050-Digital-Logic-and-Systems/midterm-11-delay-timing-and-glitches) | Delay, Timing and Glitches | 4 |
| [12 概念判断题](/ECE2050-Digital-Logic-and-Systems/midterm-12-concept-judgement) | Concept Judgement | 40 句 |
| [99 考前速查](/ECE2050-Digital-Logic-and-Systems/midterm-99-cheatsheet) | 一页速查 | — |

::: tip 阅读顺序建议
Chapter 1 是一张「全课程导览图」——它不教具体电路，只把后面十几章的地图先摊开。先读它建立全局视野，再按 Ch2（数制）→ Ch3（逻辑门）→ Ch4（化简）→ Ch5（门级实现）→ Ch6（标准构件）→ Ch7（时序元件）→ Ch8（移位寄存器）→ Ch9（状态机）往下走，之后各章才有落点。

Ch4 解决"给定功能怎么写出一条尽量短的布尔式"，Ch5 紧接着把这条式子真正变成门：AND-OR / AOI 两种两级结构、XOR 与奇偶校验、NAND/NOR 的通用性、以及读多级电路用的气泡推移（bubble pushing）。Ch6 再把方向掉过头来：不再从真值表出发自己化简，而是从已有型号的标准构件里挑、然后级联。三章连着读效果最好——Ch6 的译码器（p29–p31）、Mux（p40、p43–p44）与毛刺修复（p52–p53）全都直接用到 Ch4 的最小项、SOP 与 K-map，而 Ch6 那些"每个输入都带气泡"的多级门电路，读法正是 Ch5 的气泡推移。

Ch7–Ch9 是同一条链的三级台阶：Ch7 先造出能记住一位的元件（锁存器与触发器），并把 Ch6 末尾的传播延迟、污染延迟接成建立/保持时间约束；Ch8 把这些元件串成移位寄存器，第一次让"状态"按拍流动；Ch9 再把状态抽象成状态机，给出从文字需求到电路的一整套设计流程。**读 Ch9 的时序分析（p31–p40）之前务必先读 Ch6 的 $t_{pd}$ / $t_{cd}$ 与 Ch7 的触发器**——$T_c \ge t_{pcq}+t_{pd}+t_{setup}$ 这条式子里的每一项都来自前几章。Ch10 把 Ch9 的设计法收到最规律的特例——计数器；Ch11 换一个视角讲存储阵列，并揭示存储器与查找表（LUT）是同一种硬件的两种用法。
:::

## 期末题型大全

把四套历届期末卷（2024、2025 春、2025 秋、2026）与 HW4–HW6 拆成 11 个课题、18 章、76 个题型。每个题型按「识别特征 → 原题 → 官方答案 → 解题步骤 → 答案复盘 → 易错点 → 变体」写：原题与答案保留英文原文，解题思路与复盘用中文，逐行说明官方答案依据的规则。

| 篇 | 主题 | 题型数 |
| --- | --- | --- |
| [00 总纲](/ECE2050-Digital-Logic-and-Systems/final-00-overview) | 使用说明、考试信息、按卷索引、复习路线 | — |
| [01 数制与编码转换](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion) | Number Systems and Conversion | 5 |
| [02 补码与有符号算术](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic) | Two's Complement and Signed Arithmetic | 5 |
| [03 浮点与校验编码](/ECE2050-Digital-Logic-and-Systems/final-03-floating-point-and-codes) | Floating Point and Codes | 2 |
| [04 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/final-04-boolean-algebra) | Boolean Algebra and Simplification | 2 |
| [05 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) | Canonical Forms and Logic Conversion | 5 |
| [06 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) | Karnaugh Maps and Gate-Level Implementation | 4 |
| [07 译码器、MUX 与编码器](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders) | Decoders, Multiplexers and Encoders | 3 |
| [08 加法器与奇偶校验](/ECE2050-Digital-Logic-and-Systems/final-08-adders-and-parity) | Adders and Parity Circuits | 3 |
| [09 锁存器与触发器](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) | Latches and Flip-Flops | 7 |
| [10 时序参数与约束](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters) | Timing Parameters and Constraints | 3 |
| [11 同步时序电路分析](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) | Synchronous Sequential Circuit Analysis | 6 |
| [12 同步计数器设计](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) | Synchronous Counter Design | 3 |
| [13 寄存器与移位寄存器](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) | Registers and Shift Registers | 8 |
| [14 计数器应用与数字钟](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) | Counter Applications and Digital Clock | 5 |
| [15 FSM 设计](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) | Finite State Machine Design | 5 |
| [16 存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) | Memory and Logic Arrays | 2 |
| [17 VHDL 与 Verilog 填空](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in) | VHDL and Verilog Fill-in | 4 |
| [18 概念判断题](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement) | Concept Judgement | 40 句 |
| [99 考前速查](/ECE2050-Digital-Logic-and-Systems/final-99-cheatsheet) | 一页速查 | — |

::: tip 期末怎么用
期末卷固定 9 题 120 分钟：Q1 十句判断、Q9 一道 VHDL 填空，中间七题来回重复四个老课题——数制与补码、布尔化简与卡诺图、组合构件（译码器/MUX/加法器/奇偶）、时序（触发器、计数器、状态机）。先读 [00 总纲](/ECE2050-Digital-Logic-and-Systems/final-00-overview) 的「按卷子索引」，把四套卷的同一位置串起来看；考前两小时只看 [99 考前速查](/ECE2050-Digital-Logic-and-Systems/final-99-cheatsheet)。

全书标出 12 处官方答案勘误（例如 F2026 Q4 的 hold 检查把 $t_{cd}$ 写成了 $t_{pd}$），都在各章 `> **勘误**` 引用块里并附 Python 复算；照抄官方答案之前先看一眼。
:::

## 精华笔记

把 11 章 Lecture 课件（481 页）压成 11 篇「精华笔记」：只留概念、机制、公式与判断标准。每章固定六块——公式卡、答题三步、练习（带解析）、易错点、术语对照、与其他章的联系。完整讲解与考题见[本课程笔记](#本课程笔记)，题型见[期中题型大全](#期中题型大全)与[期末题型大全](#期末题型大全)。

| 篇 | 主题 |
| --- | --- |
| [00 总览](/ECE2050-Digital-Logic-and-Systems/essence-00-overview) | 课程地图、章间联系、三条复习路线 |
| [01 数字系统与逻辑导论](/ECE2050-Digital-Logic-and-Systems/essence-01-introduction) | 数字/模拟、抽象层次、三个 Y、基本门与组合/时序 |
| [02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems) | 位置加权、进制转换、原码/反码/补码、乘除、IEEE 754 |
| [03 逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates) | 门符号与真值表、逻辑电平、噪声容限、DC 传输特性 |
| [04 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra) | 公理与定理、DeMorgan、对偶、SOP/POS、最小项/最大项、K-map |
| [05 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design) | 设计流程、AND-OR/AOI、XOR 与奇偶、优先级电路 |
| [06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks) | 半/全加器、74HC283、RCA/CLA、比较器、译码器、编码器、MUX |
| [07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design) | 锁存器与主从、边沿触发器、D/JK/T、setup/hold 与延迟 |
| [08 移位寄存器](/ECE2050-Digital-Logic-and-Systems/essence-08-shift-registers) | SISO/SIPO/PISO/PIPO、74HC194、环形/约翰逊计数器 |
| [09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm) | Mealy/Moore、状态图与状态表、状态编码、设计步骤 |
| [10 计数器](/ECE2050-Digital-Logic-and-Systems/essence-10-counters) | 异步/同步、模 N、可逆、级联、分频与数字钟 |
| [11 存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/essence-11-memory-arrays) | RAM/ROM、存储阵列译码、ROM 点阵、PLA/PAL、FPGA |
| [99 考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet) | 公式卡、必记判断与考前 10 分钟 |

::: tip 精华笔记与题型大全怎么配合
先读一章精华笔记建立框架，再打开对应的[期末题型大全](/ECE2050-Digital-Logic-and-Systems/final-00-overview)章节练习具体题型；考前一晚用本页的[99 考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet)过一遍公式与易错点。
:::

## 概念精要笔记

只保留概念、公式、功能与引脚事实，不写推导、不配例题；适合考前快速核对数制运算、常用组合/时序器件、74 系列 IC 引脚与 VHDL 易混点。完整讲解见[本课程笔记](#本课程笔记)，分章延伸见[精华笔记](#精华笔记)。

| 笔记 | 内容 |
| --- | --- |
| [ECE2050 概念精要笔记](/ECE2050-Digital-Logic-and-Systems/concept-essentials) | 数制与编码、布尔与组合/时序器件、74HC 系列引脚、计数器/时序、存储器、VHDL 要点 |
