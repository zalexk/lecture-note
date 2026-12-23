---
title: ECE2050 Chapter 01 · 数字系统与逻辑导论（Introduction to Digital Systems and Logic）
---

# ECE2050 Chapter 01 · 数字系统与逻辑导论（Introduction to Digital Systems and Logic）

> **一句话主线**：先约定用只有 0 和 1 的离散电平表示信息，再用抽象、纪律与三个 Y 管理复杂度，从三种基本门一路搭到组合构件、存储元件、处理器与 FPGA。
> **对应课件**：`ECE2050-Chap1 - Introduction.pdf`（44 页）
> **考法索引**：[期中 04](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics) · [期中 12](/ECE2050-Digital-Logic-and-Systems/midterm-12-concept-judgement) · [期末 18](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement)

---

## 目录

| 节 | 内容 | 一句话记忆 |
|---|---|---|
| 1.1 | 课程全景：从门到处理器与 FPGA | 编码 → 门 → 构件 → 时序 → 系统 |
| 1.2 | 管理复杂度：抽象、纪律与三个 Y | 分层、分块、可复制 |
| 1.3 | 模拟量与数字量 | 模拟连续，数字离散 |
| 1.4 | 数字纪律：位、电平与正负逻辑 | 正逻辑 HIGH = 1 |
| 1.5 | 三种基本逻辑门与布尔代数 | NOT 反、AND 全 1、OR 有 1 |
| 1.6 | 组合逻辑与时序逻辑 | 组合看现在，时序看现在 + 过去 |
| 1.7 | 组合逻辑基本构件 | 算、比、编/译、选/分 |
| 1.8 | 时序逻辑：锁存器与触发器 | 双稳态两状态只存 1 bit |
| 1.9 | 移位寄存器 | 串行省线，并行省时 |
| 1.10 | 计数器 | 记住当前数，才能数下一个 |
| 1.11 | 有限状态机 | 状态寄存器 + 组合逻辑 |
| 1.12 | 存储器 | 大量位排成阵列 |
| 1.13 | 系统实例：药片装瓶过程控制 | 计数器 + 比较器 + 反馈 |
| 1.14 | 集成电路：固定功能与可编程逻辑 | 出厂定型 vs 用户可配置 |

---

## 1.1　课程全景：从逻辑门到处理器与 FPGA（Course Panorama）

**问题**：一块芯片里有数百万到数十亿个晶体管，这门课从哪里入手、又走到哪里？

- **为什么要学**：数字逻辑是电路设计、计算机体系结构与高性能软件的共同底座；读数据手册（datasheet）和原理图都绕不开它。（讲义 p.12）
- **数字系统家族**：CPU、GPU、DSP、MCU、SoC、ASIC、FPGA 都是数字系统，区别在通用还是专用、出厂后能否再配置。（讲义 p.13）
- **这条线怎么走**：现实信息先编码成二进制（第 02 章）→ 逻辑门实现布尔函数（第 03–05 章）→ 组合构件（第 06 章）→ 加入存储得到时序电路（第 07–10 章）→ 存储阵列与可配置硬件（第 11 章）。
- **终点一瞥**：处理器（processor）可看成"组合逻辑的数据通路 + 控制逻辑 + 寄存器"的集合；FPGA 用可配置的逻辑块把同一套积木重新连线。（※ 对 p.13 与 p.42 的综合，第 05–11 章会逐块补齐）

---

## 1.2　管理复杂度：抽象、纪律与三个 Y（Managing Complexity: Abstraction, Discipline and the 3-Y's）

**问题**：现代数字系统动辄数百万乃至数十亿个晶体管，一个人脑中装不下，工程上靠什么设计？

课件的答案是三件方法论：**抽象（abstraction）**、**纪律（discipline）**、**三个 Y**——**层次化（hierarchy）**、**模块化（modularity）**、**规律性（regularity）**。（讲义 p.15）

### 1.2.1　抽象（Abstraction）

**定义**：忽略低层细节，在更高的表示层级上工作，用更少的概念抓住主要行为。（讲义 p.16）

- 设计逻辑门时不必追电子迁移率（electron mobility）、阈值电压（voltage threshold）与开关延迟（switching delay）。
- 本课程把重点放在数字电路与逻辑层：把晶体管当受控开关，用门、布尔式与状态图说话，而不深挖半导体物理。（讲义 p.16）

### 1.2.2　纪律（Discipline）

**定义**：主动施加约束与约定，以保证一致性（consistency）、正确性（correctness）与互操作性（interoperability）。（讲义 p.17）

- 典型例子是**数字纪律**：不用连续电压表示信息，只取两个离散电压区间来区分 0 和 1。
- 回报：数字电路比模拟电路更易设计，因而能搭出更复杂的系统。（讲义 p.17）

### 1.2.3　层次化（Hierarchy）

**定义**：把系统按层（layer）组织；每一层用下一层做成的"零件"搭出来。（讲义 p.18）

| 层次 | 由什么搭成 | 形成什么（课件例子） |
|---|---|---|
| Level 1 | 晶体管（transistors） | 逻辑门（logic gates） |
| Level 2 | 逻辑门 | 基本电路（半加器、多路选择器） |
| Level 3 | 基本电路 | 功能单元（全加器、触发器） |
| Level 4 | 功能单元 | 系统（计数器、状态机） |

（讲义 p.18）

![图 1-1　数字系统的层次化：从晶体管到完整系统](img/ECE2050-Chap1-fig02-abstraction-hierarchy.png)

**图怎么看**：

- 自下而上读五级实体（晶体管 → 逻辑门 → 基本电路 → 功能单元 → 完整系统），橙色 Level 1–4 标的是从下一级跨到上一级的台阶。
- 左侧箭头表示越往上越不必关心低层物理细节；右列是本图补充的"这一层关心什么"。
- 用来记层次化：每层只把下一层的输出当零件，用计数器时不必重算每个触发器内部怎么造。

### 1.2.4　模块化（Modularity）

**定义**：把组件设计成独立、定义良好、可互换（interchangeable）的模块，每个模块有明确的功能与接口（interface）。（讲义 p.19）

- 例子：2 选 1 多路选择器（2-to-1 MUX）一旦验证正确，就能原样复用进状态机、存储控制器等不同系统。
- ※ 接口包括数据位宽、输入/输出方向与时序约定；接口不清的模块无法互换，再强也只能单独使用。

### 1.2.5　规律性（Regularity）

**定义**：鼓励统一与重复，让同类模块像彼此、易复用。（讲义 p.20–21）

- 4 位寄存器由 4 个完全相同的 D 触发器（DFF）组成；存储阵列是相同位单元（bit cell）排成的网格；n 位加法器重复同一个全加器级。
- 好处：简化版图（layout）、测试与制造，也便于扩展（scaling）、布局布线（placement and routing）。（讲义 p.20–21）
- ※ 一句话区分：层次化管"怎么分层"，模块化管"每层的边界与接口"，规律性管"同类模块尽量长得一样"。

### 1.2.6　设计流程：规格、设计、验证（Specification, Design, Verification）

> **注意**：本小节是教材式补充，讲义 p.15–21 没有展开成步骤；它说明上面三条方法论在工程里怎样落地。

1. **规格（specification）**：先写清电路要做什么——功能、输入输出信号、时序与面积等约束。
2. **设计（design）**：按层次化把系统拆成模块，再选实现方式：列真值表、写布尔式、画状态图或写成硬件描述语言。
3. **验证（verification）**：用仿真穷举输入或测试用例，核对实现是否满足规格；不一致就回到设计修改，直至通过。
4. **※ 迭代**：验证通过后再综合、下载到开发板或制造；规格若改动，流程要重走。

---

## 1.3　模拟量与数字量（Analog Quantities and Digital Quantities）

**问题**：现实世界的量是连续的，数字系统为什么只从中取离散的几档？

- **模拟量（analog quantity）**：在一定范围内连续取值的量，例如导线上的电压、振荡的频率、重物的位置。（讲义 p.22）
- **数字量（digital quantity）**：只取一个离散集合中的值；数字抽象（digital abstraction）只保留连续量的一个离散子集。（讲义 p.22）
- **量化（quantization）**：把连续范围映射到有限个离散档位的过程；每个档位用一个二进制码字表示，n 位最多给出 $2^n$ 个码字。（※ 对 p.22"离散子集"的展开，详见第 02 章）
- **为什么值得**：数字数据能被更高效、可靠地存储、处理和传输，也更抗噪声（noise resilient）——判读只问"高还是低"，小扰动不改变位值。（讲义 p.23）
- **代价**：量化会丢掉档位之间的细节，转换也有延迟；真实系统还常常是数模混合的。（※ 课件只提问"你能想到数字系统的缺点吗"，未给答案）
- **数模混合的例子**：带 CD 播放器的音响仍是模拟系统；CD 读出的数字数据先由数模转换器（D/A converter）变成连续电压，再送放大器驱动扬声器。（讲义 p.23）

> **考法**：本节是理解后续“数字电路为何抗噪、为何可量化分析”的背景；现有期中 12、期末 18 的概念句没有直接考“模拟/数字量”定义，不要把时间花在背这两句的变形上，抓住“连续 vs 离散、任意精度 vs 有限量化级”即可。

---

## 1.4　数字纪律：位、逻辑电平与正负逻辑（Digital Discipline: Bits, Logic Levels and Positive/Negative Logic）

**问题**：数字电路用什么物理量表示 0 和 1？谁代表 1 由什么决定？

- **二值约定**：1 对应 TRUE / HIGH，0 对应 FALSE / LOW；数字电路用电压实现，低电压对应 GND、高电压对应 VDD。（讲义 p.25）
- **位（bit，binary digit）**：二进制位，一次只能取 0 或 1，是信息的最小单位。（讲义 p.25–26）
- ※ 1 和 0 不一定非用电平实现（也可以是齿轮位置、液面高低）；电子数字电路选电压，只是最方便的一种物理实现。

| 逻辑值 | 正逻辑（positive logic） | 负逻辑（negative logic） |
|---|---|---|
| 1 | HIGH（高电平） | LOW（低电平） |
| 0 | LOW（低电平） | HIGH（高电平） |

（讲义 p.26）

> **注意**：正、负逻辑是同一电压的两种读法，不是把电压反过来；本课程与考试若未另行声明，默认按正逻辑。

> **考法**：[期中 04](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics) 把正逻辑列为必备约定，并在变体中收录了判断原句；真正的概念判断真题集中在[期中 12](/ECE2050-Digital-Logic-and-Systems/midterm-12-concept-judgement)（如“正逻辑下 HIGH 表示 0”判错）。先分清电平（HIGH/LOW）与逻辑值（1/0），正逻辑下 HIGH=1。

---

## 1.5　三种基本逻辑门与布尔代数（Basic Logic Gates and Boolean Algebra）

**问题**：几种晶体管组成的电路怎样"算"逻辑？为什么说三种基本门就够了？

- **逻辑门（logic gate）**：执行指定逻辑功能的电路，是数字系统的积木。（讲义 p.28）
- **非 NOT**：输出与输入相反，Y 非 A，写作 $Y=\overline{A}$；这种门叫反相器（inverter）。（讲义 p.28）
- **与 AND**：只有当所有输入都为真（1）时，输出才为真；写作 $Y=AB$，输入可以多于两个。（讲义 p.28）
- **或 OR**：只要有一个输入为真（1），输出就为真；写作 $Y=A+B$，输入可以多于两个。（讲义 p.28）

| $A$ | $B$ | AND：$AB$ | OR：$A+B$ | NOT：$\overline{A}$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

NOT 列只看 $A$，与 $B$ 无关；多输入 AND/OR 的规则不变。

![图 1-2　三种基本逻辑门的电路符号与判别口诀](img/ECE2050-Chap1-fig06-gate-symbols.png)

**图怎么看**：

- 左 NOT（反相器）输出端多一个小圆圈，表示取反；中 AND（与门）输入侧平直、输出侧圆弧；右 OR（或门）输入侧内凹成弧。
- 符号下方就是判别口诀：NOT 把输入翻转，AND 全 1 才出 1，OR 有 1 就出 1。
- 记牢"符号、真值表、布尔式"三件套：第 03 章把它们落到电压与电特性，第 04 章用布尔代数化简它们。

**从门到布尔代数**：把输入输出关系写成 $Y=f(A,B)$，求反、乘、加分别对应 NOT、AND、OR，这套二值代数就是布尔代数（Boolean algebra）。（讲义 p.30）

- 同一个逻辑函数有三种表示：真值表（truth table）、布尔式、逻辑图；课件 p.30 还列出交换律、结合律、分配律、DeMorgan 定理与卡诺图（Karnaugh map）。（讲义 p.29–30）
- 化简的意义：布尔式越短，实现它所需的门和输入越少；系统方法留到 [04 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra)。
- 本课还会学 NAND、NOR、XOR、XNOR 等门族及噪声容限等电特性，那是 [03 逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates) 的内容；本章只要求三种基本门。

> **考法**：期中 04 的逻辑门题把门符号、布尔式、真值表与波形互相翻译；见 [期中 04](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics)，先认门型，再按每组输入逐行填输出。

---

## 1.6　组合逻辑与时序逻辑（Combinational Logic and Sequential Logic）

**问题**：同样用门搭电路，什么结构会让电路"记得"过去？

- **组合逻辑（combinational logic）**：无记忆（memoryless），输出只由当前输入决定，$Y=f(\text{当前输入})$。（讲义 p.29）
- **时序逻辑（sequential logic）**：有记忆（has memory），输出由当前输入与过去的输入共同决定；引入状态后写成 $Y=f(\text{当前输入},\text{状态})$。（讲义 p.29、p.34）
- **状态（state）**：解释电路未来行为所需的全部信息；它不是流水账，而是历史的"摘要"。（讲义 p.34）
- **反馈（feedback）※**：把输出或状态经存储元件引回输入，电路才能保持信息；纯门网络无记忆，只能做组合逻辑。

| 比较 | 组合逻辑 | 时序逻辑 |
|---|---|---|
| 记忆 | 无 | 有，由锁存器、触发器等存储 |
| 输出由什么决定 | 当前输入 | 当前输入 + 当前状态 |
| 例子 | 加法器、比较器、编码器、MUX | 寄存器、移位寄存器、计数器、FSM |

![图 1-3　组合逻辑（左）与时序逻辑（右）的结构差别](img/ECE2050-Chap1-fig07-combinational-vs-sequential.png)

**图怎么看**：

- 左图输入 → 组合电路 → 输出，一条直路、没有回头箭头；同一组输入永远给同一组输出。
- 右图多了粉色的反馈环：右侧状态被送进状态寄存器（触发器），再回到组合电路，与当前输入一起参与运算。
- 判断"有没有记忆"就看有没有存储 + 反馈；别把"存状态"误解成存下完整的历史波形。

> **考法**：本节是无记忆组合电路与有记忆时序电路的分界；期末 18 的概念句会在后续章节直接考锁存器/触发器行为（如 D 触发器是否“D 一变就变”、SET 态对应 $Q$ 高）和 Mealy 输出是否经过存储器，见[期末 18](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement)。解题先找存储元件与反馈，再判断输出是否依赖现态。

---

## 1.7　组合逻辑基本构件（Combinational Building Blocks）

**问题**：把门多搭几层，能做出哪些常用的运算与选路模块？

- **加法器（adder）**：做二进制加法，如 A 加 B；结果分为和（sum）与进位（carry）两部分，进位线不能省。（讲义 p.32）
- **比较器（comparator）**：比较两个数的大小，用三条输出线分别表示 $A>B$、$A=B$、$A<B$；如 2 与 5 比较时 $A<B$ 线为 HIGH。（讲义 p.32）
- **编码器（encoder）**：把"多条输入线中哪一条有效"压成较少的二进制码；**译码器（decoder）**反过来，把二进制码还原成选中一条输出线。（讲义 p.33）
- **多路选择器（multiplexer, MUX）**：在多路输入中选出选定的一路送到单根输出线；**多路分配器（demultiplexer, DeMUX）**反过来，把一路输入分配到选定的某一路输出。（讲义 p.33）
- ※ n 位二进制码最多对应 $2^n$ 条输出线，所以译码器常用来做地址译码或片选；编码器的输入线数不必是 2 的幂。

这些模块有输入、有输出、没有记忆，属于组合逻辑。第 06 章逐个展开它们的电路，课件 p.39 的装瓶系统则把它们与计数器拼成整机；MUX 与译码器也是期中 10 的主考点。

---

## 1.8　时序逻辑：锁存器与触发器（Sequential Logic: Latches and Flip-Flops）

**问题**：怎样让电路存住一个 bit，并在需要的时候更新它？

- **双稳态电路（bistable circuit）**：只有两个稳定状态的电路，一次存 0 或 1，即一个 bit；两个稳定状态不等于能存 2 bit。（讲义 p.34）
- **锁存器（latch）**：基本存储元件，课件列出 SR 锁存器（SR latch）与 D 锁存器（D latch）。（讲义 p.34）
- **触发器（flip-flop）**：课件列出 D 触发器（D flip-flop, DFF）与 JK 触发器（JK flip-flop）；※ 触发器通常只在时钟有效沿写入，详见第 07 章。（讲义 p.34）
- **学习路线**：[07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design) 从双稳态与 SR 锁存器讲起，再到 D 锁存器与 D/JK 触发器，用波形区分电平与边沿动作、建立/保持时间。

---

## 1.9　移位寄存器（Shift Registers）

- **定义**：移位寄存器（shift register）由若干触发器（flip-flops）级联而成，用来做数据存储（data storage）与数据移动（data movement）。（讲义 p.35）
- **串行（serial）**：一次传 1 bit、只走一根线；8 bit 要 8 个时间间隔。（讲义 p.35）
- **并行（parallel）**：多个 bit 同时走多根线；8 bit 只要 1 个时间间隔。（讲义 p.35）
- **取舍**：串行省线但费时，并行费线但省时；※ 按数据进出的方式还有串入串出、串入并出、并入串出、并入并出四种，详见 [08 移位寄存器](/ECE2050-Digital-Logic-and-Systems/essence-08-shift-registers)。

---

## 1.10　计数器（Counters）

- **定义**：计数器（counter）统计脉冲个数；要能走到序列中的下一个数，它必须"记住"当前的数。（讲义 p.36）
- **实现**：存储能力是计数器的关键特性，通常用触发器（flip-flops）实现。（讲义 p.36）
- **课程地图**：[10 计数器](/ECE2050-Digital-Logic-and-Systems/essence-10-counters) 分异步（asynchronous）与同步（synchronous）计数器，讲设计、时序与应用；1.13 的装瓶系统里，每片药经过就让计数器加 1。

---

## 1.11　有限状态机（Finite State Machines）

- **组成**：有限状态机（finite state machine, FSM）= 状态寄存器（state register）+ 组合逻辑（combinational logic）。（讲义 p.37）
- **机制**：状态寄存器记住当前处于哪个状态；组合逻辑根据当前状态与输入决定下一个状态（next state）和输出；状态之间按转移（transition）跳转。（讲义 p.37）
- **例子**：交通灯控制器（traffic light controller）是一个 FSM，按各方向是否有车在绿灯、黄灯、红灯等状态间切换；课件 p.37 给出它的状态图。（讲义 p.37）
- **课程地图**：[09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm) 区分 Moore 型与 Mealy 型，讲状态图、状态表与时序约束；存储状态的元件来自 [07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design)。

---

## 1.12　存储器（Memory）

**问题**：一个触发器只存一个 bit，大量数据存在哪里？

- **定义**：存储器（memory）用来保存大量位；第 11 章会把它按行、列组织成阵列来讲存储单元与读写机制。（※ 课件 p.38 只列出 SRAM、DRAM、ROM、Flash 与实物图，阵列组织是补充）
- **课件列出的四类**：SRAM、DRAM、ROM、Flash。（讲义 p.38）
- **先记大区别**：SRAM 与 DRAM 是随机存取存储器（RAM），可读写但断电丢失；ROM 与 Flash 非易失，正常工作时 ROM 只读、Flash 可电擦写（※ 课件 p.38 只列名词，区别见第 11 章）。
- **课程地图**：[11 存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/essence-11-memory-arrays) 讲 SRAM/DRAM 单元、ROM、Flash，以及如何用逻辑阵列实现电路并走向 FPGA。

---

## 1.13　系统实例：药片装瓶过程控制（A Process Control System）

**问题**：把编码器、计数器、比较器等零件放回真实机器，它们怎样协同？

课件 p.39 的装瓶系统按六步循环：

1. 从键盘输入每瓶最多装几片（进入比较器的 A 端作为设定值）。
2. 光学传感器（optical sensor）每检测到一片药经过，就向计数器发一个脉冲，使计数加 1。
3. 计数器的二进制值送到比较器（comparator）的 B 输入端。
4. 当 A=B 时，比较器输出变为 HIGH，表示瓶已装满。
5. HIGH 关闭料斗阀门（hopper valve）、停止下片，同时启动传送带把下一个空瓶送到位。
6. 空瓶到位后发出一个脉冲，把计数器复位为零；比较器输出回到 LOW，阀门重新打开，开始下一瓶。

- **为什么是时序系统**：计数器要记住"已装几片"，比较器的输出又反过来停止出片；有存储、有反馈，才能数满一瓶停一次。（※ 对 p.39 的小结）
- **这张图的地位**：它把本章的组合构件与时序元件放进同一个系统，是"从门到系统"的实证。（※ 图中编码器、寄存器等细部配置见课件 p.39 原图）

---

## 1.14　集成电路：固定功能与可编程逻辑（Integrated Circuits: Fixed-Function and Programmable Logic）

**问题**：把成千上万个门做到一块芯片上之后，芯片有哪几种形态？

- **集成电路（integrated circuit, IC）**：把整个电路做在一小片硅（silicon）上的器件；按功能是否可由用户配置，分为**固定功能逻辑（fixed-function logic）**与**可编程逻辑（programmable logic）**两大类。（讲义 p.40）
- **封装（package）**：课件 p.40 在“IC packages”下列出穿孔安装（through-hole mounted）、表面贴装（surface-mounted）与免焊面包板（solderless breadboard）。（讲义 p.40）※ 前两者才是芯片封装；免焊面包板是插接原型工具，并非封装形式。

固定功能 IC 按单片所含门电路数分级：

| 集成度 | 每片门电路数 | 典型例子 |
|---|---|---|
| 小规模 SSI（Small-Scale Integration） | $<10$ | 基本门、触发器 |
| 中规模 MSI（Medium-Scale Integration） | 10–100 | 编码器、译码器、计数器、寄存器、MUX、算术电路、小容量存储器 |
| 甚大规模 VLSI（Very Large-Scale Integration） | 10,000–100,000 | 存储器 |
| 超大规模 ULSI（Ultra Large-Scale Integration） | $>100{,}000$ | 超大容量存储器、大型微处理器、更大的单芯片计算机 |

（讲义 p.41；※ 表中没有列出 100–10,000 门一档，考试按课件这一张表记）

- **可编程逻辑家族**：可编程逻辑器件（programmable logic device, PLD）包括简单 PLD（SPLD）与复杂 PLD（CPLD）；另一类是现场可编程门阵列（field-programmable gate array, FPGA）。（讲义 p.42）
- **开发过程**：电脑上安装软件开发包 → 用图形方式或 VHDL 等文本方式输入电路 → 准备开发板与下载线，把配置写进芯片。（讲义 p.42）

**回到主线**：用第 04–06 章把门组成组合模块，用第 07 章的触发器保存状态，用第 09、10 章搭出 FSM 与计数器，再用第 11 章的存储阵列与逻辑块连成完整芯片——这就是"从门到处理器 / FPGA"的路线。处理器本身是 ULSI 级的固定功能芯片，FPGA 则让你用同一套积木自行配置电路。（※ 对全章课程地图的综合）

> **考法**：本节两类 IC 与可编程器件家族在现有四套期中/期末真题中没有单独成题；后续[期末 16 存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays)讲 PLA/FPGA 时承接“可编程”这条主线，期末 18 只涉及 PLA/PAL 的阵列结构。先按“固定连接 vs 可编程”理解分类，不必死背芯片型号。

---

## 公式卡（Formula Card）

| 名称 | 公式 / 判别式 | 什么时候用 |
|---|---|---|
| 位（bit） | $b\in\{0,1\}$ | 判断二进制位、信息单位的概念题 |
| n 位可区分的状态数 | $2^n$ | 量化档数、码字个数的小计算 |
| 正逻辑 | HIGH = 1，LOW = 0 | 题目未声明时默认 |
| 负逻辑 | LOW = 1，HIGH = 0 | 题目明确说负逻辑时 |
| NOT（非） | $Y=\overline{A}$：0 变 1，1 变 0 | 反相器输入输出互换 |
| AND（与） | $Y=AB$：全 1 才出 1 | 多输入同样，有一个 0 就出 0 |
| OR（或） | $Y=A+B$：有 1 就出 1 | 多输入同样，全 0 才出 0 |
| 组合逻辑 | $Y=f(\text{当前输入})$，无记忆 | 输出只看现在 |
| 时序逻辑 | $Y=f(\text{当前输入},\text{状态})$，有记忆 | 输出看现在与过去 |
| 状态（state） | 解释电路未来行为所需的全部信息 | 判断电路"记了什么" |
| 双稳态电路 | 2 个稳定状态 = 存 1 bit | 触发器、锁存器计数状态数 |
| 三个 Y | Hierarchy + Modularity + Regularity | 管理复杂度的三道工具 |
| DeMorgan 定理（预告） | $\overline{A\cdot B}=\overline{A}+\overline{B}$，$\overline{A+B}=\overline{A}\cdot\overline{B}$ | 第 04 章化简与门等效 |

---

## 答题三步（Answer Template）

**题型模板：概念判断与小计算（Chapter 1 的主考法）**

1. **圈绝对词与成对概念**：圈出 only、all、every、must、always 等词；标出句子在比哪一对——模拟/数字、组合/时序、固定功能/可编程、正逻辑/负逻辑。
2. **还原课件定义**：把"连续/离散""HIGH = 1 还是 LOW = 1""2 个稳定状态 = 1 bit""输出只看当前输入还是当前输入 + 状态"逐条对回定义，不凭语感。
3. **举反例或代数值检验**：绝对化陈述只要找到一个反例就判错（如负逻辑下 HIGH = 0）；涉及 $2^n$ 的小计算先代最小规模（1 位只有 2 种状态），最后只写 Y/N 或题目要的数。

---

## 练习（Check Yourself）

### 练习 1（判断）

数字量是在一个连续范围内取任意值的量。

**答案**：错误。　**解析**：连续取值的是模拟量；数字量只取离散集合中的值，例如 bit 只取 0 或 1。（讲义 p.22）

### 练习 2（选择）

课件所说的三个 Y（the 3-Y's）是哪三项？

- A. Yield、Hierarchy、Modularity
- B. Hierarchy、Modularity、Regularity
- C. Abstraction、Discipline、Hierarchy
- D. Regularity、Yield、Scaling

**答案**：B。　**解析**：三个 Y 是 Hierarchy、Modularity、Regularity（词尾都是 y）；yield（良率）不在其中，Abstraction 与 Discipline 是与三个 Y 并列的方法论。（讲义 p.15）

### 练习 3（填空）

三种基本门中，只有当所有输入都为 1 时输出才为 1 的是______；只要有一个输入为 1 就输出 1 的是______。

**答案**：AND（与门）；OR（或门）。　**解析**：全 1 才 1 是与；有 1 就 1 是或；把输入取反的是 NOT/反相器。（讲义 p.28）

### 练习 4（简算）

把 0–8 V 的连续电压均匀量化成 3 位二进制码所能表示的档位，最多有几档？每档跨度是多少伏？

**答案**：$2^3=8$ 档，每档 $8/8=1\text{ V}$。　**解析**：n 位码字有 $2^n$ 个，用 8 个档位覆盖 8 V；去掉档位间细节就是量化误差的来源。（※ 量化是 p.22"离散子集"的展开，n 位对应 $2^n$ 档）

### 练习 5（判断）

某同学说："一个触发器有两个稳定状态，所以它一次能存 2 bit。"这句话对吗？

**答案**：不对。　**解析**：两个稳定状态只能编码 0 或 1，即 1 bit；要存 2 bit 需要 4 个状态，也就是 2 个触发器。（讲义 p.34）

### 练习 6（简答）

带 CD 播放机的音响系统里，从 CD 到扬声器的信号是否全程都是数字的？说明理由。

**答案**：不是。　**解析**：CD 读出的是数字数据，必须先经数模转换器（D/A converter）变成连续电压，再经放大电路驱动扬声器；它是数模混合系统。（讲义 p.23）

---

## 易错点（Pitfalls）

| 常见错误 | 正确认识 |
|---|---|
| 把三个 Y 背成 yield、yield、yield | 三个 Y 是 Hierarchy、Modularity、Regularity（词尾都是 y）；抽象与纪律是另外两件并列的方法论。（讲义 p.15） |
| 把数字量说成连续取值 | 模拟量连续，数字量只取离散集合中的值；量化是用有限档位近似连续量。（讲义 p.22） |
| 正逻辑里 HIGH 是 0 | 正逻辑 HIGH = 1、LOW = 0；负逻辑才相反。两者是同一电压的两种读法，不是把电压反接。（讲义 p.26） |
| 把"双稳态"理解成"一次存 2 bit" | 两个稳定状态只够编码 1 bit；2 bit 要 4 个状态，即 2 个触发器。（讲义 p.34） |
| 以为组合逻辑会记得上一次输入 | 组合逻辑无记忆，输出只由当前输入决定；有记忆必须引入存储元件与反馈，属于时序逻辑。（讲义 p.29、p.34） |
| 把 MUX 与 DeMUX、编码器与译码器方向弄反 | 编码器/译码器在"多线"与"码"之间互转；MUX 多进一出，DeMUX 一进多出。（讲义 p.33） |
| 认为带数字芯片的整机全程都是数字信号 | CD 音响在 D/A 之后是模拟放大；真实系统常是数模混合的。（讲义 p.23） |
| 可编程与固定功能混淆，或以为 VLSI 门数最多 | 固定功能出厂即定型，分 SSI/MSI/VLSI/ULSI；PLD、FPGA 可编程可重配，表内门数最多的是 ULSI。（讲义 p.40–42） |

---

## 术语对照（Glossary）

| 中文 | English | 一句话定义 |
|---|---|---|
| 抽象 | abstraction | 忽略低层细节，在更高的表示层级上工作 |
| 纪律 | discipline | 主动施加约束与约定，以保证一致性、正确性与互操作性 |
| 层次化 | hierarchy | 把系统按层组织，每层由下一层的部件构成 |
| 模块化 | modularity | 把组件设计成独立、定义良好、可互换且接口明确的功能块 |
| 规律性 | regularity | 让同类模块采用统一、重复的结构，便于复制、扩展和复用 |
| 规格 / 验证 | specification / verification | 规格写清功能与约束；验证核对实现是否满足规格（※ 流程的补充） |
| 模拟量 / 数字量 | analog quantity / digital quantity | 模拟量连续取值；数字量只取离散集合中的值 |
| 量化 | quantization | 把连续范围映射到有限个离散档位的过程（※ 增补） |
| 位 | bit（binary digit） | 二进制位，取值只能是 0 或 1 |
| 逻辑电平 | logic level | 用高电压（HIGH）或低电压（LOW）表示的逻辑状态 |
| 正逻辑 / 负逻辑 | positive logic / negative logic | 正逻辑 HIGH = 1、LOW = 0；负逻辑 LOW = 1、HIGH = 0 |
| 逻辑门 | logic gate | 执行指定逻辑功能的电路，是数字系统的基本积木 |
| 反相器 | inverter | 实现 NOT 的电路，输出与输入相反 |
| 与门 / 或门 | AND gate / OR gate | AND 全 1 才输出 1；OR 有 1 就输出 1 |
| 布尔代数 / 真值表 | Boolean algebra / truth table | 用变量与 NOT/AND/OR 运算研究逻辑函数；真值表列全输入组合及对应输出 |
| 组合逻辑 | combinational logic | 无记忆：输出只由当前输入决定 |
| 时序逻辑 | sequential logic | 有记忆：输出由当前输入与状态（过去信息）共同决定 |
| 状态 / 反馈 | state / feedback | 状态是解释未来行为所需的全部信息；反馈把输出或状态引回输入（※） |
| 双稳态电路 / 触发器 | bistable circuit / flip-flop | 双稳态有两个稳定状态、一次存 1 bit；触发器是用时钟控制的存储元件（D、JK 等） |
| 锁存器 / 寄存器 | latch / register | 锁存器是最简单的存储元件（SR、D）；寄存器由多个触发器组成，按位存储 |
| 移位寄存器 / 计数器 | shift register / counter | 前者把触发器级联以存储并逐位移动数据；后者记住当前数并按序列前进 |
| 有限状态机 | finite state machine（FSM） | 状态寄存器 + 组合逻辑，由现态与输入决定次态和输出 |
| 组合构件 | combinational building blocks | 加法器 adder、比较器 comparator、编码器 encoder、译码器 decoder、多路选择器 multiplexer（MUX）、多路分配器 demultiplexer（DeMUX） |
| 存储器 / 集成电路 | memory / integrated circuit（IC） | 存储器是存放位的阵列（SRAM、DRAM、ROM、Flash）；IC 是集成在单块硅片上的电路 |
| 固定功能 / 可编程逻辑 | fixed-function logic / programmable logic | 前者出厂功能固定（SSI、MSI、VLSI、ULSI）；后者可配置，包括 PLD（SPLD、CPLD）与 FPGA |

---

## 与其他章的联系（Links）

- **下一章 · 用位表示数**：[02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems) —— 把本章的 0/1 位组合成二进制、八进制、十六进制，并做补码与各类编码。
- **门与电特性**：[03 逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates) —— 把 NOT/AND/OR 扩展成完整门族，用电压解释逻辑电平、噪声容限与门电路特性。
- **分析与化简**：[04 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra) —— 把本章引出的布尔代数、真值表、DeMorgan 定理系统化，用代数与卡诺图化简。
- **从组合到时序**：[05 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design)、[06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks) 把组合构件做成电路；[07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design) 展开锁存器与触发器。
- **系统与实现**：[08 移位寄存器](/ECE2050-Digital-Logic-and-Systems/essence-08-shift-registers)、[09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm)、[10 计数器](/ECE2050-Digital-Logic-and-Systems/essence-10-counters)、[11 存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/essence-11-memory-arrays) —— 逐块填满本章的课程地图，最终落到存储器与 FPGA。

