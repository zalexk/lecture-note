---
title: Ch11 存储器与逻辑阵列（Memory & Logic Arrays）
course: ECE2050 Digital Logic and Systems
chapter: Chapter 11 - Memory & Logic Arrays
instructor: Tinghuan Chen
date: 2026-12-09
type: 课堂笔记
source: ECE2050-Chap11 - Memory & Logic Arrays.pdf (38 页)
textbook: Digital Design and Computer Architecture (Harris & Harris, Elsevier 2024) §5.5 Memory Arrays / §5.6 Logic Arrays
---

# ECE2050 Chapter 11 Memory & Logic Arrays 课堂笔记

## 本章在讲什么

Ch7 到 Ch10 一直在做"小而精"的时序电路：触发器存一位、寄存器存几位、FSM 按输入走状态、计数器数数。这些电路的共同点是——每一位都是"手工搭"出来的。本章换一个视角：当数据量到了几千、几亿位时，一位一位搭电路不再可行，需要把"存储"本身变成一个**规整的阵列**——大量重复的位单元排成网格，配上译码器，按地址取数。更有意思的是，本章后半段会揭示：**同一个阵列结构不光能存数据，还能"算逻辑"**——把真值表按地址存进存储器，输出就是组合逻辑函数（这就是查找表 LUT），而 FPGA 里的每个逻辑单元正是靠它工作的。一句话概括：**存储器和查找表是同一种硬件的两种用法；PLA 和 FPGA 是这条思路走到今天的产物**。

| 讲义页 | 本笔记小节 | 内容 |
| --- | --- | --- |
| p1–p2 | 本章在讲什么 | 标题页与上周（Ch10 计数器）回顾 |
| p3–p9 | 存储阵列是什么 | 位单元、地址、depth/width、译码器与 wordline/bitline |
| p10–p12 | RAM 与 ROM | 易失 / 非易失、"random access" 名称由来 |
| p13–p19 | RAM 两兄弟 | DRAM（电容）、SRAM（交叉反相器）、Dennard 与刷新 |
| p20–p24 | ROM 与点阵记法 | dot notation、ROM 位单元、Masuoka 与 Flash、ROM 实现逻辑 |
| p25–p28 | 用存储阵列做逻辑 | 例题 $X = AB$、$Y = A + B$、$Z = A\bar{B}$；LUT |
| p29–p36 | PLA 与 FPGA | AND/OR 阵列、逻辑单元 LE、Cyclone IV、设计流程（p29 分节页） |
| p37–p38 | 速查与判断题 | 章节回顾、7 道判断题（答案已整理进练习节） |

## 存储阵列是什么（讲义 p3–p7）

**存储阵列**（memory array）解决的问题是：高效地存储大量数据——每次按一个 $N$ 位地址读出/写入一个 $M$ 位的数据值。常见形态有三种：DRAM、SRAM、ROM（p4），本章逐一拆开。

阵列是一个二维网格：每个格子叫一个**位单元**（bit cell，大白话：存 1 位的最小仓库隔间），存 1 位。$N$ 根地址线、$M$ 根数据线的阵列有 $2^N$ 行 × $M$ 列：行数叫**深度**（depth，有多少个"字"），列数叫**宽度**（width，一个"字"有多少位），阵列容量 = depth × width = $2^N \times M$（p5）。

![存储阵列的读出](img/ECE2050-Chap11-fig01-memory-array.png)

*图 1　$2^2 \times 3$ 位存储阵列：2 根地址线经 2:4 译码器展开成 4 根 wordline，每行存一个 3 位字（00 → 011，01 → 110，10 → 100，11 → 010）。同一时刻只有一根 wordline 为 HIGH（讲义 p9；行序按真值表习惯自上而下 00 → 11，课件把 wordline₃ 画在最上面）*

拿看得见的数字过一遍（p5–p6）：这个 $2^2 \times 3$ 位的阵列有 4 个字、每个字 3 位。地址 10 那一行存的是 100——想读出"地址 10 的字"，就把地址 10 喂给译码器，它让 wordline₂ 变高，这一行的三个位单元各自把存的位放上自己的 bitline，读出 100。讲义 p7 又给了一个工程尺度的例子：1024-word × 32-bit 的阵列，地址线 10 根（$2^{10} = 1024$），数据线 32 根。

> [!NOTE] 补充：容量换算顺手练一遍
> "1024-word × 32-bit" = $32 \times 1024 = 32\,768$ bit = 4096 字节 = 4 KB。考试爱考这种换算，链条是：位 → 字节（÷8）→ KB（÷1024）。

## 位单元如何被读出来（讲义 p8–p9）

![位单元的读取行为](img/ECE2050-Chap11-fig02-bitcell-read.png)

*图 2　位单元的读取行为：wordline = 1 时，位单元与 bitline 接通，bitline 上出现存储的值（(a)(b)）；wordline = 0 时连接断开，bitline 悬空，读出记作 Z（(c)(d)），与存的是 0 还是 1 无关（讲义 p8）*

每个位单元有两条线：**wordline**（行选线）和 **bitline**（位线）。wordline 的角色像 enable（使能）：它被拉高时，这一行（而且只有这一行——同一时刻全阵列只有一根 wordline 为 HIGH）被选中，每个位单元把自己存的位送到 bitline 上；wordline 为 0 时，位单元与 bitline 之间的开关断开。图 2 的 (c)(d) 里 bitline 的读出值是 **Z**——高阻态（high impedance），大白话：这根导线上没有任何人在驱动它，它是"悬空"的，读的人看到的既不是 0 也不是 1。

> [!IMPORTANT] 重要：wordline 就是"地址被选中"的物理化身
> 译码器把 $N$ 位地址翻译成"$2^N$ 选 1"的一根 wordline。地址 → 译码 → wordline → 位单元把值放上 bitline，这条链是后面所有存储器（DRAM/SRAM/ROM）、乃至 PLA/FPGA 共用的骨架。

> [!CAUTION] 注意：一根 bitline 上挂着一整列单元
> 每根 bitline 连着 $2^N$ 个位单元，但同一时刻只有被 wordline 选中的那个单元在驱动它，其余全部呈高阻 Z。"random access"（随机访问）的硬件基础就在这：任何一个地址被选中时，访问路径完全一样，所以访问任意地址一样快。

## RAM 与 ROM（讲义 p10–p12)

存储器按"断电后还记不记得"分成两大阵营：

- **RAM**（random access memory）：**易失**（volatile）——断电数据就没了；读写都快；电脑主存就是 RAM（具体说是 DRAM）。历史上叫"随机访问存储器"是因为对任意数据字的访问一样容易，以区别于磁带那种必须顺序倒带的**顺序访问**存储器（p11）。
- **ROM**（read only memory）：**非易失**（nonvolatile）——断电保留；读快，但写入不可能或很慢。相机里的 Flash、U 盘都属于 ROM 类。历史上叫"只读存储器"是因为早期 ROM 在制造时写死、或靠烧断熔丝写入，写完不能再改——这对 Flash 早已不成立（p12）。

> [!NOTE] 补充："random access" 不是"随机地址"
> 判断题专门在这里设了坑："RAM is a random address memory" 是错的——RAM 是随机**访问**（访问时间与地址无关），不是"随机地址"。同理，现代 ROM 也能写，只是写得慢，"read only" 是历史遗留的名字。

## RAM 两兄弟：DRAM 与 SRAM（讲义 p13–p19）

RAM 内部按"用什么物理机制存 1 位"分成两种，这是本章最常考的对比。

![DRAM 位单元：1 晶体管 + 1 电容](img/ECE2050-Chap11-fig03-dram-cell.png)

*图 3　DRAM 位单元（1T1C 结构）：wordline 接晶体管栅极，晶体管把电容接到 bitline 上；1 就存成电容上的电荷（讲义 p16）*

**DRAM**（dynamic RAM）用电容存位：电容带电是 1，放电是 0。叫"动态"（dynamic）是因为这个值**需要被刷新（refresh，定期重写）**，原因有二（p16）：① 电容会漏电（charge leakage），放着不动值就退化；② **读取是破坏性的**——读出时电容上那点电荷要分给 bitline，读完值就没了，必须立刻重写。每读一次、每过一段时间都要补一次电，这就是"动态"三个字的代价。

![SRAM 位单元：交叉耦合反相器](img/ECE2050-Chap11-fig04-sram-cell.png)

*图 4　SRAM 位单元：两个反相器首尾相接（交叉耦合，cross-coupled）构成正反馈环路锁住 1 位；wordline 控制两个晶体管把存储节点接到 bitline 与 $\overline{\text{bitline}}$ 两条线上（讲义 p18）*

**SRAM**（static RAM）用**交叉耦合反相器**存位：反相器 A 的输出接反相器 B 的输入、B 的输出又接回 A 的输入，两个反相器互相"顶住"，只要不断电，这个环就稳定地保持原值——不需要刷新。读写通过两个传输晶体管接到一对互补的 bitline 上。代价：6 个晶体管才存 1 位（DRAM 只要 1 管 + 1 电容），所以同样面积下 SRAM 容量小、但速度快。

Robert Dennard（1932–）1966 年在 IBM 发明 DRAM——当时不少人怀疑这想法能行，到 1970 年代中期 DRAM 已进入几乎所有计算机（讲义 p15）。

| 对比项 | DRAM | SRAM |
| --- | --- | --- |
| 存储元件 | 1 电容 + 1 晶体管 | 6 晶体管（交叉耦合反相器） |
| 易失性 | 易失（断电丢） | 易失（断电丢） |
| 需要刷新 | 要：定期 + 每次读之后 | 不要：通电即保持 |
| 速度 | 慢 | 中（比 DRAM 快，比逻辑寄存器慢） |
| 典型用途 | 计算机主存 | 缓存、寄存器文件 |

> [!IMPORTANT] 重要：一对记忆抓手
> DRAM 是"电容蓄水"——水会漏（漏电）、舀一次少一次（破坏性读出），所以要不断补水（刷新）；SRAM 是"两个反相器互相顶住"——只要通电就死死记得，不用管它。考点几乎总在"刷新"和"易失性"上：两种 RAM 都易失（判断题第 4 题的坑），只有 DRAM 要刷新（第 5 题）。

> [!NOTE] 补充：教材里 DRAM 并没有停在"要刷新"这一句
> 教材 §5.5.2 接着讲了 SDRAM 与 DDR：给 DRAM 加时钟流水、在时钟两个沿都出数据，2021 年的 DDR4 已跑过 3 GHz。课件没提这条线，但"主存为什么叫 DDR 内存"的答案就在这。另外教材 Table 5.6 还列了第三行——触发器存 1 位约 20 管、最快；这解释了为什么大容量寄存器堆（register file）用小型 SRAM 而不是触发器阵列（§5.5.5）。

## ROM 与点阵记法（讲义 p20–p24）

ROM 的存储内容在制造（或编程）时就定死了。画 ROM 内容有一套专门的简笔画——**点阵记法**（dot notation）：每行一根 wordline、每列一根 bitline，**行与列交叉处画一个点，表示该位存 1；不画点表示存 0**。

![ROM 的点阵记法](img/ECE2050-Chap11-fig05-rom-dot-notation.png)

*图 5　4 × 3 ROM 的点阵记法与内容表：点在 (00, Data₁)、(00, Data₀)、(01, Data₂)、(01, Data₁)、(10, Data₂)、(11, Data₁) 六处，读出的字依次为 011、110、100、010（讲义 p21–p22）*

点的物理含义才是这一节的真正考点。ROM 位单元的电路是"wordline 控制一个晶体管，晶体管把 bitline 拉到地"：读某一行时，bitline 先被**弱上拉到高电平**，wordline 打开——**如果这个格子有晶体管，它把 bitline 拉低，读出 0；如果没有晶体管，bitline 保持高电平，读出 1**（教材 §5.5.6 原话：*if the transistor is present, it pulls the bitline LOW; if it is absent, the bitline remains HIGH*）。

> [!CAUTION] 注意：两套"有/无"的约定正好相反
> **位单元电路图**（图 3 那种画法）里，画了晶体管的格子存 **0**；**点阵记法**里，有点的格子存 **1**。为什么相反？因为点阵标的是"数据是 1"的格子，而数据是 1 的格子恰恰**没有**晶体管（数据是 0 的格子才有管子去拉低 bitline）。初学十有八九在这里栽跟头——记口诀：**管子在 0 处，点在 1 处**。

Flash 的发明人是 Fujio Masuoka（1944–）：1971–1994 在 Toshiba 工作，1970 年代末利用下班后和周末的时间（一个未获授权的"私活"）发明了 Flash——擦除存储的过程让他想起相机的闪光，故得名。Toshiba 商业化迟缓，Intel 在 1988 年率先上市（讲义 p23）。

> [!WARNING] 课件笔误：Flash 市场规模数字过时
> 讲义 p23 写 "Flash has grown into a \$25 billion per year market"——这是旧版教材的数字。手头这本 2024 版教材的同一段已更新为 **\$170 billion per year**（2021 年数据，并给出约 \$0.10/GB）。复习时以新数字为准；这个数字本身不太可能考，但别在报告/作业里引用 \$25B。

ROM 不只能存数据，还能**实现逻辑函数**（p24）。把图 5 那个阵列的每一列当成一个输出函数、每行当成一个输入组合，三列写出来恰好是：

$$Data_2 = A_1 \oplus A_0 \qquad Data_1 = \overline{A_1} + A_0 \qquad Data_0 = \overline{A_1}\,\overline{A_0}$$

比如 Data₂ 的点落在地址 01 和 10 两行——正是"两位地址输入不相等"的行，所以 $Data_2 = A_1 \oplus A_0$（异或）；Data₀ 只在 00 行有点，即 $\overline{A_1}\,\overline{A_0}$。我把这三条在全真值表上逐行对拍过，与点阵完全一致。

## 用存储阵列做逻辑（讲义 p25–p28）

把上一节的观察倒过来用：**想要实现任何组合逻辑函数，只要把它的真值表按"输入组合 = 地址、输出值 = 存储内容"存进一个存储阵列**。

**例题（p25）**：用 $2^2 \times 3$ 位 ROM 实现三条函数：

$$X = AB \qquad Y = A + B \qquad Z = A\bar{B}$$

![ROM 实现组合逻辑例题](img/ECE2050-Chap11-fig06-rom-logic-example.png)

*图 6　$2^2 \times 3$ 位 ROM 实现三条函数：$A,B$ 接地址端，$X$ 取自 bitline₂、$Y$ 取自 bitline₁、$Z$ 取自 bitline₀。点阵按 $X = AB$（仅 11 行有点）、$Y = A + B$（01、10、11 行有点）、$Z = A\bar{B}$（仅 10 行有点）填入（讲义 p25）*

做法就是填表：$X = AB$ 只在输入 11 时为 1 → 11 行的 bitline₂ 有点；$Y = A + B$ 在 01、10、11 为 1 → 三行有点；$Z = A\bar{B}$ 只在 10 为 1 → 一行有点。同一个内容用"普通存储阵列"（不是 ROM，就是带译码器 + 位单元的阵列）画出来就是 p27 的图，存的内容逐格与函数值一致——我又在全真值表上对拍过一遍，一致。

> [!TIP] 技巧：给函数写 ROM 内容的三步法
> ① 列出全部 $2^N$ 个输入组合，按地址从小到大排；② 把每个输出函数在每行的值填进对应列；③ 点阵/存储内容里"1"的格子就是要有点（对 ROM 电路来说就是"无晶体管"）的格子。考试写"用 ROM 实现 F"时，阅卷看的正是这张表。

p28 给了这套思想一个名字：**查找表**（lookup table, LUT）——在每个输入组合（地址）处查出输出。

![LUT：把真值表存进 4-word × 1-bit 阵列](img/ECE2050-Chap11-fig07-lut.png)

*图 7　4-word × 1-bit 阵列实现与门 $Y = AB$：真值表共 4 行，输入 $A$ 接高位地址线 $A_1$、$B$ 接低位 $A_0$；四行存储内容 0、0、0、1，只有地址 11 的格子存 1，bitline 直接引出 $Y$（讲义 p28）*

> [!IMPORTANT] 重要：查表视角是本章的中心思想
> 组合逻辑函数 = 真值表 = 按地址组织的存储器。一个 $N$ 输入、单输出的函数需要一个 $2^N$-word × 1-bit 的存储阵列。这个等价关系往小了说是"ROM 能算逻辑"，往大了说就是下一节 FPGA 的基本积木——FPGA 的每个逻辑单元里干活的正是一个 LUT。

## PLA 与 FPGA（讲义 p29–p36）

**PLA**（programmable logic array，可编程逻辑阵列）是存储阵列的"省料版"（p30–p32）：它由**AND 阵列接 OR 阵列**两级构成，只能实现组合逻辑。一个 $M \times N \times P$ 位的 PLA 有 $M$ 个输入、$N$ 条**蕴涵项**（implicant，即乘积项）、$P$ 个输出。与 ROM 的差别在于：ROM 的译码器把全部 $2^M$ 个最小项都生成出来（一行都不省），PLA 的 AND 阵列只生成函数实际需要的乘积项——函数用不到所有最小项时，PLA 比 ROM 小。

![PLA 的点阵记法](img/ECE2050-Chap11-fig08-pla-dot-notation.png)

*图 8　$3 \times 3 \times 2$ 位 PLA 实现 $X = \bar{A}\bar{B}C + AB\bar{C}$、$Y = A\bar{B}$：AND 阵列三个门各产出一条乘积项（● 处与输入线相连）；OR 阵列里 $X$ 把两条乘积项或起来、$Y$ 只有一项直接引出（讲义 p31–p32；OR 门符号省略未画，两级门电路实现见教材 Figure 5.58）*

对照图 8 把两条线读一遍：AND 阵列第一行的门在 $\bar{A}$、$\bar{B}$、$C$ 三根线上有点 → 产出 $\bar{A}\bar{B}C$；第二行产出 $AB\bar{C}$；第三行在 $A$、$\bar{B}$ 上有点 → 产出 $A\bar{B}$。OR 阵列里 $X$ 的竖线与前两行的交叉点有点（相或），$Y$ 的竖线只与第三行相连。每一处我都按 $M \times N \times P = 3 \times 3 \times 2$ 对拍核过：$X$ 的两条乘积项之和与 $\bar{A}\bar{B}C + AB\bar{C}$ 在全部 8 组输入上一致。

> [!NOTE] 补充：ROM 其实是 PLA 的特例
> 教材 §5.6.1 一句话点破关系：**$2^M$-word × $N$-bit 的 ROM 就是一个 $M \times 2^M \times N$ 位的 PLA**（译码器 = 生成全部最小项的 AND 阵列）。ROM 是"不省料"的 PLA。所以课件把两者放在同一章讲不是巧合——它们是同一个两级结构在"省不省最小项"上的两个极端。

**FPGA**（field programmable gate array，现场可编程门阵列）是这条路线的现代形态（p33–p36）。它由三类东西构成：**LE**（logic element，逻辑单元，负责干活）、**IOE**（input/output element，输入输出单元，负责与外界接口）、**可编程互连**（programmable interconnection，把 LE 和 IOE 连起来）；不少 FPGA 还内置乘法器、RAM 等大块积木。PLA 内部连线是固定的、只能做两级组合逻辑；FPGA 的内部连接是可编程的，组合逻辑与时序逻辑都能装下——教材 §5.6.2 的原话是 SPLD/PLA "have largely been displaced by FPGAs"。

![FPGA 的整体布局](img/ECE2050-Chap11-fig09-fpga-layout.png)

*图 9　FPGA 的一般布局：四周一圈 IO（灰色），主体是 CLB 阵列（蓝色，可配置逻辑块，由 LE 组成），其间嵌入 DSP（粉）、RAM（绿）硬核与处理器系统 PS（紫）（讲义 p33）*

![Altera Cyclone IV 的逻辑单元](img/ECE2050-Chap11-fig10-cyclone-le.png)

*图 10　Altera Cyclone IV LE（来自数据手册）：4 输入 LUT 做组合逻辑，programmable register（触发器）做时序逻辑，多路选择器决定输出走 LUT 直通（combinational output）还是过触发器（registered output）；另带进位链、寄存器链与各级清零/时钟选择（讲义 p35）*

LE 的内部三件套：**LUT 做组合逻辑、触发器做时序逻辑、多路选择器负责在 LUT 与触发器之间选路径**（讲义 p34）。以图 10 的 Cyclone IV LE 为例：一个 LE = 1 个四输入 LUT + 1 个 registered output + 1 个 combinational output。这意味着一个 LE 能实现任何 4 输入组合函数，或者再配一个触发器把它打成时序逻辑。

> [!TIP] 技巧：FPGA vs PLA 的记忆锚点
> PLA：只能**两级**组合逻辑（AND 阵列 + OR 阵列，到头了）。FPGA：LUT + 触发器 + 可编程互连，能搭出**任意规模**的组合 + 时序系统。所以现代数字系统的载体是 FPGA，PLA 已被淘汰——但 PLA 的"AND 阵列 + OR 阵列"思维仍然是化简与两级逻辑教学的骨架。

用 FPGA 做设计的流程是固定五步（p36，以 Altera Quartus II 为例）：**输入设计**（原理图或 HDL 硬件描述语言）→ **仿真** → **综合并映射到 FPGA**（synthesize and map）→ **下载配置**（download the configuration）→ **测试**。这条流水线会在后续课程（HDL/Lab）里反复走。

## 本章速查表

**存储阵列几何**：$N$ 位地址 → 译码器 → $2^N$ 根 wordline（同刻只有一根 HIGH）；$M$ 根 bitline 输出一个 $M$ 位字；容量 = depth × width = $2^N \times M$；wordline = 行使能，未被选中的单元呈高阻 Z。

**三类存储器对比**：

| 对比项 | DRAM | SRAM | ROM / Flash |
| --- | --- | --- | --- |
| 存储元件 | 1 电容 + 1 晶体管 | 6 晶体管交叉反相器 | 晶体管有/无（编程时定） |
| 易失性 | 易失 | 易失 | 非易失 |
| 刷新 | 要（定期 + 读后重写） | 不要 | — |
| 写入 | 快 | 快 | 慢（Flash 可擦写） |
| 典型用途 | 主存 | 缓存、寄存器文件 | 固件、SSD、U 盘 |

**用阵列做逻辑**（考点主线）：真值表 → 按地址填存储内容 → 输出列即函数。$N$ 输入函数需 $2^N$-word 阵列；ROM 是 PLA 的特例（$2^M$-word × $N$-bit ROM = $M \times 2^M \times N$ PLA）。

**器件/概念速查**：

| 器件/概念 | 是什么 | 关键参数/口诀 | 课件位置 |
| --- | --- | --- | --- |
| bit cell | 存 1 位的单元 | wordline 选通，否则 Z | p8 |
| 2:4 译码器阵列 | 4×3 例题骨架 | 地址 → wordline 一根高 | p9 |
| DRAM | 电容存位 | 刷新 + 破坏性读出 | p16–p17 |
| SRAM | 交叉反相器存位 | 6 管，不刷新，双 bitline | p18 |
| ROM 点阵记法 | 点 = 存 1 | 管子在 0 处，点在 1 处 | p21–p22 |
| ROM Logic | ROM 算逻辑 | $Data_2 = A_1 \oplus A_0$ 等 | p24 |
| LUT | 查找表 | 真值表 = 存储内容 | p28 |
| PLA | AND 阵列 + OR 阵列 | $M \times N \times P$；implicant = 乘积项 | p31–p32 |
| FPGA | LE + IOE + 可编程互连 | 可编程连线，组合 + 时序 | p33 |
| LE | LUT + 触发器 + MUX | 4 输入 LUT，双输出路径 | p34–p35 |
| 设计流程 | 五步 | 输入 → 仿真 → 综合映射 → 下载 → 测试 | p36 |

## 中英术语对照

| 中文 | English |
| --- | --- |
| 位单元 | bit cell |
| 地址 | address |
| 深度 / 宽度 | depth / width |
| 行选线 / 位线 | wordline / bitline |
| 易失 / 非易失 | volatile / nonvolatile |
| 刷新 | refresh |
| 破坏性读出 | destructive read |
| 高阻态 | high impedance (Z) |
| 交叉耦合反相器 | cross-coupled inverters |
| 点阵记法 | dot notation |
| 查找表 | lookup table (LUT) |
| 可编程逻辑阵列 | programmable logic array (PLA) |
| 蕴涵项（乘积项） | implicant |
| 最小项 | minterm |
| 逻辑单元 | logic element (LE) |
| 输入输出单元 | input/output element (IOE) |
| 现场可编程门阵列 | field programmable gate array (FPGA) |
| 硬件描述语言 | HDL (hardware description language) |
| 综合 | synthesis |

## 诚实备注

### 课件的问题与坑（位置 + 原文 + 说明）

1. **文字层的 ⊕ 与上划线系统性丢失**（制作缺陷，直接影响自学）：讲义 PDF 复制出的文本里 $Data_2 = A_1 \oplus A_0$ 退化为 "Data2 = A1 A0"（异或符号丢失），$\overline{A_1}$ 退化为 "A1"、$\overline{Q_3}$ 型上划线同样全丢。本笔记所有带横线/异或的表达式都以渲染图为准逐一核对过，别直接复制讲义文本写答案。
2. **⚠️ Flash 市场规模数字过时**（讲义 p23 原文 "Flash has grown into a \$25 billion per year market"）：2024 版教材同段落为 **\$170 billion per year**。引用时用新数字。
3. **判断题答案标记我逐题核过，7 道全部与内容自洽**（第 1、3、4、7 题为 ✗，第 2、5、6 题为 ✓），无勘误；详见下方练习节逐题解读。

### 我补充的内容（讲义没明说、笔记补齐）

行序统一为真值表习惯（自上而下 00 → 11；课件图 1 原稿 wordline₃ 在顶，图注已注明）；"管子在 0 处、点在 1 处"的两套约定辨析（依据教材 §5.5.6 原话，讲义 p21 图例与 p22 点阵各自正确但极易混淆）；DRAM/SRAM/ROM 三方对比表（课件分散在 p10–p19 各页）；"查表三步法"与 ROM-as-PLA-特例（教材 §5.6.1）；教材 Table 5.6 的管数（触发器约 20 / SRAM 6 / DRAM 1）与寄存器文件、SDRAM/DDR 两条教材补充；容量换算例（4 KB）；图 2 的开关画法是我对"位单元 + 晶体管"行为的简化示意，非课件原图（课件原图见图 3、图 4 的裁图）。

### 数值核验

p24 三条 ROM 函数、p25 例题三条函数与点阵、p27 存储阵列内容、p28 LUT 真值表与存储位、p31/p32 PLA 点阵与公式（含 implicant 与 bullet 两种写法在 400 dpi 下逐字母比对，均为 $X = \bar{A}\bar{B}C + AB\bar{C}$、$Y = A\bar{B}$），全部在 $2^n$ 全真值表上独立对拍一致；对拍脚本存于 `_scripts/`。图 5、图 6、图 8 中每个点的位置逐格按课件核对。

### 与 Chapter 10 的对账

Ch10 诚实备注立过的账，本章回应如下：① "开场回顾页列上一讲目录"的惯性延续——本章 p2 回顾的正是 Ch10 计数器全清单（异步/同步/可逆/级联/译码），判断无变化；② 教材映射：Ch10 对应 §5.4.1，本章对应 §5.5 + §5.6 两节，讲义页序（存储阵列 → 查表逻辑 → 可编程器件）与教材节序完全一致，无错位；③ "判断题带答案"惯例延续（本章 7 题）。Ch9 笔记记录的教材缺口（由电路反推状态表、clock skew、亚稳态）本章不涉及，仍需回教材补。

### 本讲的"够 / 不够"

**够**：存储阵列的几何（地址 → 译码 → wordline/bitline → 读出）一条线讲穿且有 4×3 全程实例；DRAM/SRAM/ROM 三类位单元都有图可看；点阵记法、ROM 实现逻辑、LUT 查表视角都有可复算的例题；PLA 有 $3\times3\times2$ 点阵例题；FPGA 有布局图 + Cyclone IV LE 数据手册图 + 五步设计流程。判断题 7 道带答案，可当自测。

**不够（按备考影响排序）**：① **读出电路细节全空**——sense amplifier（读出放大器）、bitline 预充电、DRAM 的读出-重写时序都没讲，教材 §5.5.2/§5.5.3 也只有一段；若考"DRAM 读出过程"要回教材。② **Flash/EPROM 的浮栅机制只有一句**——教材 §5.5.6 有 EPROM/EEPROM/Flash 全家福（浮栅、紫外擦除、电擦除、块擦除），考试若考"存储器如何被编程"需回教材。③ **FPGA 互连没有抽象模型**——routing row/column、direct link 这两个术语只在 Cyclone IV 数据手册载图（讲义 p35）中出现，没有可考的简化结构。④ **设计流程五步无例题**——"综合/映射"具体做什么没展开，HDL 属后续课程。⑤ **没有计算类例题**——容量换算、LUT 数量估算这类题课件一道都没给（练习节第 1、4 题补了这个位置）。

## 练习（答案就在正下方）

**练 1**　一个 1024-word × 32-bit 的存储阵列：地址线几根？数据线几根？总容量是多少 bit、多少字节？

> [!TIP] 参考答案
> $2^N = 1024 \Rightarrow N = 10$ 根地址线；数据线 32 根。容量 $1024 \times 32 = 32\,768$ bit = $32\,768 / 8 = 4096$ 字节 = 4 KB。深度 1024、宽度 32。

**练 2**　用 $2^2 \times 2$ 位 ROM 实现 $X = A \oplus B$（异或）与 $Y = \overline{A \oplus B}$（同或）。写出四个地址上存储的内容。

> [!TIP] 参考答案
> 异或仅在两输入不同时为 1：地址 00 → $X{=}0, Y{=}1$（存 01）；01 → $1,0$（存 10）；10 → $1,0$（存 10）；11 → $0,1$（存 01）。按 (Data₁=X, Data₀=Y) 列序，点阵中 $X$ 列在 01、10 两行有点，$Y$ 列在 00、11 两行有点。

**练 3**　实现 $F = AB + BC$（3 输入）：用 PLA 需要几条乘积项？用 2³-word ROM 要存满多少行？谁更省、为什么？

> [!TIP] 参考答案
> PLA 只需 2 条 implicant（$AB$、$BC$），AND 阵列规模 3 × 2；ROM 是"全最小项"器件，$2^3 = 8$ 行都得存（$3 \times 8 \times 1$ 位）。函数用不到全部 $2^M$ 个最小项时 PLA 更小——教材 §5.6.1 原话：*if the function does not depend on all $2^M$ minterms, a PLA is likely to be smaller than a ROM*。

**练 4**　估算：一个 FPGA 的 LE 里有 4 输入 LUT。要只用 LE 的纯组合路径实现一个 7 输入的函数，最少要几个 LE？这说明了 LUT 的什么代价？

> [!TIP] 参考答案
> 每个 4 输入 LUT 只能一次查 $2^4 = 16$ 行的表；7 输入函数的真值表有 $2^7 = 128$ 行，需要拆成多级 LUT（树形组合，最少 3 个：两片处理输入拆分、一片合并——具体分解依赖函数结构，考试给"至少 2 级、数量级为 $\lceil 2^7/2^4 \rceil = 8$ 行/级"层面的分析即可）。代价：LUT 方案下存储规模随输入数**指数增长**，这正是 ROM 查表（全真值表都存）与 PLA（只生成需要的乘积项）在规模上拉开差距的动机。

### 课件判断题逐题解读（p38，✓/✗ 已核）

1. "A memory cell can store a byte of data." — **✗**。位单元（bit cell）存 **1 位**，不是一个字节。
2. "The location of a unit of data in a memory array is called its address." — **✓**。地址 = 数据位置的名字。
3. "RAM is a random address memory." — **✗**。是随机**访问**（random **access**）：访问时间与地址无关；不是"随机地址"。
4. "Data stored in a static RAM is retained even after power is removed." — **✗**。SRAM 同样**易失**——交叉反相器靠通电维持，断电就忘。别被"static（静态，不用刷新）"骗了：不刷新 ≠ 断电保留。
5. "Dynamic RAMs must be periodically refreshed to retain data." — **✓**。漏电 + 破坏性读出，双重原因。
6. "ROM is a read-only memory." — **✓**。（历史上得名于此；现代 Flash 也能写，只是慢，判断仍算 ✓。）
7. "FPGA is a fixed-function circuit." — **✗**。FPGA 的卖点就是**可编程**（field programmable）；fixed-function 是 PLA 内部连线（dedicated connections）的描述，别张冠李戴。
