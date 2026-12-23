---
title: ECE2050 Chapter 3 · 逻辑门与电特性（Logic Gates）
---

# ECE2050 Chapter 3 · 逻辑门与电特性（Logic Gates）

> **一句话主线**：先看门在算什么（八种基本门的符号、表达式、真值表、波形），再看它凭什么算对（逻辑电平、噪声容限、直流传输特性、门族与 $V_{DD}$）。
> **对应课件**：`ECE2050-Chap3 - Logic Gates.pdf`（25 页）+ `ECE2050-Chap3-Cheatsheet.pdf`（2 页，速查表）
> **考法索引**：[期中 04 逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics) · [期中 11 延迟时序与毛刺](/ECE2050-Digital-Logic-and-Systems/midterm-11-delay-timing-and-glitches) · [期末 10 时序参数与约束](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters) · [期末 18 概念判断题](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement)

**前置**：[01 数字系统与逻辑导论](/ECE2050-Digital-Logic-and-Systems/essence-01-introduction) 的正逻辑约定（HIGH = 1、LOW = 0）与 [02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems) 的二进制加法。本章前半讲"门在算什么"，后半讲"电压为什么能被判成 0/1"。

---

## 目录

| 节 | 内容 | 一句话记忆 |
|---|---|---|
| 3.1 | 逻辑门总览与四种描述（Logic Gates and Four Descriptions） | 一套四件：真值表、时序图、表达式、符号；$n$ 输入 $2^n$ 行 |
| 3.2 | 单输入门：NOT 与 BUF（Single-Input Gates: NOT and BUF） | 三角形加不加 bubble：加 = 取反，不加 = 原样 |
| 3.3 | 二输入基本门：AND、OR、NAND、NOR（Basic Two-Input Gates） | 全 1 才 1 / 有 1 就 1 / 全 1 才 0 / 全 0 才 1 |
| 3.4 | 异或、同或与多输入门（XOR, XNOR and Multiple-Input Gates） | 相异为 1、相同为 1；多输入 XOR 数 1 的个数奇偶 |
| 3.5 | 逻辑电平（Logic Levels） | 0 和 1 是电压区间，中间是禁止区 |
| 3.6 | 噪声与噪声容限（Noise and Noise Margins） | 高怕掉、低怕抬：$NM_H=V_{OH}-V_{IH}$，$NM_L=V_{IL}-V_{OL}$ |
| 3.7 | 直流传输特性（DC Transfer Characteristics） | 理想阶跃 $V_{DD}/2$；真实曲线斜率绝对值 1 定门限 |
| 3.8 | $V_{DD}$ 缩放与功耗（VDD Scaling and Power） | 降压为省电：动态功耗 $\propto V_{DD}^2$，也保护小晶体管 |
| 3.9 | 逻辑门族实例（Logic Family Examples） | 四族电平表：先算容限，再判能否直连 |
| 3.10 | 门延迟引介（Propagation Delay） | 课件波形默认零延迟；真实门有 $t_{pd}$ 与 $t_{cd}$ |

---

## 3.1　逻辑门总览与四种描述（Logic Gates and Four Descriptions）

**逻辑门（logic gate）** 是执行逻辑运算的电路：接收一个或多个 0/1 输入，按固定规则给出 0/1 输出。单输入门只有 NOT 与 BUF；输入不少于两个的有 AND、OR、NAND、NOR、XOR、XNOR（讲义 p3）。

### 3.1.1　描述一个门的四件套

- **真值表（truth table）**：列出每种输入组合对应的输出，同时用**电平**（LOW / HIGH）与**比特**（0 / 1）表示——0 对应真实低电平，不是凭空符号。
- **时序图（timing diagram）**：横轴时间、纵轴电平，把输入输出波形上下对齐；输入跳变处画虚线，输出**只在输入变化时**改变（讲义 p4、p6）。
- **逻辑表达式（logic expression）**：用布尔式写功能，如 $Y=AB$；字母上方的横线叫**求反记号（negation indicator）**，表示**补/取反（complement）**（讲义 p4）。
- **独特形状符号（distinctive shape symbol）**：形状本身表示功能；输出端的小圆圈 **bubble** 表示整体取反，写在输入端则只对该输入取反（速查表 p.1）。

**规模规则**：$n$ 个输入各有 2 种取值，真值表共 $2^n$ 行；行序按二进制顺序（binary order，从全 0 数到全 1），便于不漏行、横向比较各门（讲义 p6、p13）。

**读波形的默认前提**：课件 p4–p10 的时序图都是**理想化零延迟**波形，输入一跳输出立刻跟变；真实门的传播延迟见 3.10 节（讲义 p4；※ 延迟概念见课堂笔记与第 06 章）。

> **考法**：给真值表问"这是哪个门"，或给输入波形要求画输出——按输入组合逐段查表、代表达式，不要按脉冲个数猜。[期中 04 题型 4.1–4.2](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics)

---

## 3.2　单输入门：NOT 与 BUF（Single-Input Gates: NOT and BUF）

单输入门只有一个输入 $A$；输出由输入唯一决定，只能"反相"或"原样"，因此只有 NOT 和 BUF（讲义 p4–p5）。

### 3.2.1　NOT 与 BUF 对照

| 门 | 符号特征 | 表达式 | $A=0$ 时 $Y$ | $A=1$ 时 $Y$ | 波形读法 | 记忆法 |
|---|---|---|---|---|---|---|
| NOT（反相器 inverter） | 三角形 + 输出端 bubble | $Y=\overline{A}$ | 1 | 0 | 与输入处处相反 | 加 bubble = 取反 |
| BUF（缓冲器 buffer） | 纯三角形、无 bubble | $Y=A$ | 0 | 1 | 与输入完全重合 | 不加 bubble = 原样 |

**为什么只有两个**：一个输入只有 0/1 两种取值，输出函数只能是"取反"或"相同"，分别由 NOT、BUF 实现（讲义 p4–p5）。

**波形**：输入在 $t_1$ 跳高、$t_2$ 跳低时，NOT 的输出在 $t_1$ 跳低、$t_2$ 跳高；BUF 则在 $t_1$ 跟随跳高、$t_2$ 跟随跳低（讲义 p4–p5；理想零延迟）。

> **注意**：NOT 门只能有一个输入；"反相器（inverter）"与"NOT 门"是同一个门的两个名字（讲义 p5、p25 自测）。

※ 缓冲器在逻辑上等于导线，实际用来加大驱动能力、带动很多个下级门（扇出 fan-out）、把衰减信号整形；扇出的定量电流判据不在本讲展开（课堂笔记补充）。

---

## 3.3　二输入基本门：AND、OR、NAND、NOR（Basic Two-Input Gates）

四门的输入数都至少为 2；输出由"全 1 / 有 1"以及"是否整体取反"决定（讲义 p6–p9、p12）。

### 3.3.1　规则、表达式与波形

| 门 | 表达式 | 输出规则 | 时序图（波形）怎么读 | 记忆法 |
|---|---|---|---|---|
| AND 与门 | $Y=AB$ | 全 1 才为 1，任一 0 则 0 | 只有 $A,B$ 同时为高的时段 $Y$ 才高 | 像乘法：有 0 出 0 |
| OR 或门 | $Y=A+B$ | 有 1 就为 1，全 0 才为 0 | 任一输入为高的时段 $Y$ 都高 | 有 1 出 1 |
| NAND 与非门 | $Y=\overline{AB}=\overline{A}+\overline{B}$ | 全 1 才为 0，其余为 1 | 只在输入全高时 $Y$ 低，是 AND 的反相 | AND 加 bubble；negative-OR |
| NOR 或非门 | $Y=\overline{A+B}=\overline{A}\,\overline{B}$ | 全 0 才为 1，其余为 0 | 只在输入全低时 $Y$ 高，是 OR 的反相 | OR 加 bubble；negative-AND |

**符号与泡泡**：AND 是"平边进、圆边出"，OR 是"弧形进、尖角出"；NAND = AND 后接 NOT，NOR = OR 后接反相器（讲义 p6–p9）。

**NAND 与 NOR 的等价读法（De Morgan）**：把输出端 bubble"推"到各输入端，门形在 AND 与 OR 间互换、功能不变——NAND 也读作 **negative-OR**（$\overline{A}+\overline{B}$），NOR 也读作 **negative-AND**（$\overline{A}\,\overline{B}$）（讲义 p8–p9、速查表 p.1）。

> **注意**：OR 的"$+$"是布尔或，不是算术加法，所以 $1+1=1$ 正确。NAND、NOR 是先整体 AND / OR、再整体取反，不是把每个输入各自取反（讲义 p7、p9）。

---

## 3.4　异或、同或与多输入门（XOR, XNOR and Multiple-Input Gates）

### 3.4.1　XOR 与 XNOR

**异或门（XOR）**：两输入**相异**时输出 1、相同输出 0；符号是 OR 的输入侧多一条弧线，表示"排他"（讲义 p10）。

$$Y=A\oplus B=\overline{A}B+A\overline{B}$$

**同或门（XNOR）**：XOR 的输出端加 bubble，两输入**相同**时输出 1；它相当于"相等比较器"（equality），也称 negative-XOR（讲义 p10、速查表 p.1）。

$$Y=\overline{A\oplus B}=AB+\overline{A}\,\overline{B}$$

**波形**：XOR 与 XNOR 的输出处处相反；XOR 为高的时段，恰是 $A$、$B$ 电平不同的时段（讲义 p10）。

**应用——一位加法**：XOR 给出和位 $\Sigma=A\oplus B$（$1+1$ 得 0，丢掉进位 1）；进位 $C_{out}=AB$ 要用 AND。两门合起来是半加器（half adder），第 06 章展开（讲义 p11）。

### 3.4.2　六个二输入门的真值表

| $A$ | $B$ | AND $AB$ | OR $A+B$ | NAND $\overline{AB}$ | NOR $\overline{A+B}$ | XOR $A\oplus B$ | XNOR $\overline{A\oplus B}$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

![图 3-1　八个基本门的符号与表达式](img/ECE2050-Chap3-fig01-gate-symbols.png)

**图怎么看**：左边一列是四个独立门，右边是各自输出端加一个 bubble——BUF → NOT、AND → NAND、OR → NOR、XOR → XNOR。每行只做"加 bubble = 取反"一个动作，每行符号下方就是对应的那个表达式；记住左列即可推出右列（对应讲义 p5–p10）。

### 3.4.3　多输入门（Multiple-Input Gates）

AND、OR、NAND、NOR 可直接增加输入：$n$ 输入 AND 全 1 才为 1，OR 有 1 就为 1；NAND 是二者取反（全 1 才为 0），NOR 全 0 才为 1（讲义 p6–p9、p13）。

**多输入 NAND / NOR 的 De Morgan 等价**：

$$\overline{ABC}=\overline{A}+\overline{B}+\overline{C},\qquad \overline{A+B+C}=\overline{A}\,\overline{B}\,\overline{C}$$

即 $n$ 输入 NAND 读作"各输入取反后 OR"，$n$ 输入 NOR 读作"各输入取反后 AND"（※ 由 2 输入形式推广；讲义 p8–p9 给 2 输入、p13 给 3 输入门）。

**多输入 XOR**：输出为 1 当且仅当输入中 1 的个数为**奇数**（odd parity）；因为 XOR 满足结合律，级联结果与分组无关（讲义 p13）。

| $A$ | $B$ | $C$ | AND3 $ABC$ | NAND3 $\overline{ABC}$ | OR3 $A+B+C$ | NOR3 $\overline{A+B+C}$ | XOR3 $A\oplus B\oplus C$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 |

读表：AND3 只在 111 为 1；NOR3 只在 000 为 1；XOR3 在 1 的个数为奇数的四行（001、010、100、111）为 1（讲义 p13）。

> **考法**：概念句爱考定义原句——"NOR 全 LOW 才 HIGH""XNOR 输入不同时输出 0""AND 可以多于两个输入""NOR 的对偶符号是 negative-AND"；多输入 XOR 则数 1 的个数奇偶。[期中 04 题型 4.3–4.4](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics) · [期末 18 概念判断题](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement)

---

## 3.5　逻辑电平（Logic Levels）

**问题**：若约定 0 = ground（GND，0 V）、1 = $V_{DD}$（如 5 V），那么 4.99 V、3.2 V 算 0 还是 1？实际电压总有误差，不可能精确等于 0 或 5 V（讲义 p15）。

**答案**：0 和 1 各自对应一段**电压区间**，而不是一个点；输入与输出故意使用**不同**的区间，为噪声留余量（讲义 p16）。

### 3.5.1　四个关键电平

| 参数 | 含义 | 保证方式 | 属于谁 |
|---|---|---|---|
| $V_{OL}$ | 输出低电平的**最大**值 | 输出 LOW 必 $\le V_{OL}$ | 驱动器 driver |
| $V_{OH}$ | 输出高电平的**最小**值 | 输出 HIGH 必 $\ge V_{OH}$ | 驱动器 driver |
| $V_{IL}$ | 输入仍判为 LOW 的**最大**值 | 输入 $\le V_{IL}$ 必判 0 | 接收器 receiver |
| $V_{IH}$ | 输入判为 HIGH 的**最小**值 | 输入 $\ge V_{IH}$ 必判 1 | 接收器 receiver |

（讲义 p16–p18）

### 3.5.2　禁止区与可靠互连

- **禁止区（forbidden zone）**：输入落在 $(V_{IL},\,V_{IH})$ 内，逻辑值不确定，设计必须避开（讲义 p16、p18）。
- **可靠互连条件**：$V_{OH}>V_{IH}$（高电平够高）且 $V_{OL}<V_{IL}$（低电平够低），等价于两个噪声容限都为正（讲义 p18；判据写法见 [期中 04 题型 4.5](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics)）。

**为什么输出区间比输入区间"更严"**：$V_{OL}$ 低于 $V_{IL}$、$V_{OH}$ 高于 $V_{IH}$，这两段差额就是留给导线上噪声的预算；下一节把它算成两个噪声容限（讲义 p16、p18）。

---

## 3.6　噪声与噪声容限（Noise and Noise Margins）

**噪声（noise）**：任何使信号劣化的因素，如导线电阻、电源噪声、与邻近导线耦合等（讲义 p17）。

**课件例子**：驱动门输出 5 V，长导线电阻使接收端只收到 4.5 V——掉了 0.5 V 未必出错，要看还剩多少噪声预算（讲义 p17）。

### 3.6.1　两个容限公式

$$NM_H=V_{OH}-V_{IH},\qquad NM_L=V_{IL}-V_{OL}$$

| 名称 | 公式 | 物理意义 | 方向 |
|---|---|---|---|
| 高电平噪声容限 high noise margin | $NM_H=V_{OH}-V_{IH}$ | 最坏输出高电平还能被往下拉多少伏仍被认成 1 | 高电平怕掉 |
| 低电平噪声容限 low noise margin | $NM_L=V_{IL}-V_{OL}$ | 最坏输出低电平还能被往上抬多少伏仍被认成 0 | 低电平怕抬 |

**读公式**：$NM_H$ 是“**驱动器**的输出保证值 $V_{OH}$ − **接收器**的高电平输入门限 $V_{IH}$”，$NM_L$ 是“**接收器**的低电平输入门限 $V_{IL}$ − **驱动器**的输出保证值 $V_{OL}$”。被减数在 $NM_H$ 中是驱动器的保证值，在 $NM_L$ 中却是接收器的门限，两者不能一概而论；方向减反会得负数，表示根本不能直连（讲义 p18）。

**系统容限**：两条预算取较小者 $\min(NM_H,NM_L)$——噪声容限常不对称，评估抗噪看最弱的一边（※ 由公式与讲义 p23 数据直接推得）。

![图 3-2　TTL（5 V）的逻辑电平与噪声容限](img/ECE2050-Chap3-fig04-logic-levels-noise-margin.png)

**图怎么看**：数值取讲义 p23 的 TTL 行——底部深色块是驱动器保证的低电平输出（$\le 0.4$ V），顶部是保证的高电平输出（$\ge 2.4$ V）；右侧两根橙色箭头是两份噪声预算。灰色禁止区位于 $V_{IL}=0.8$ V 与 $V_{IH}=2.0$ V 之间：落在橙色区内仍能被正确判读，进入灰色区则逻辑值不确定。

**例（CMOS 行，讲义 p23）**：$V_{OH}=3.84$ V、$V_{IH}=3.15$ V、$V_{IL}=1.35$ V、$V_{OL}=0.33$ V。

- $NM_H=3.84-3.15=0.69$ V，$NM_L=1.35-0.33=1.02$ V，系统容限 $\min=0.69$ V。
- 问"能容忍 1 V 噪声吗？"低电平能（$1<1.02$）；高电平不能——最坏高电平被拉低 1 V 得 $3.84-1=2.84$ V，小于 $V_{IH}=3.15$ V，可能判不出 1。

---

## 3.7　直流传输特性（DC Transfer Characteristics）

**定义**：输入电压变化足够慢、输出跟得上时，输出电压对输入电压的函数 $V(Y)$–$V(A)$ 曲线；它回答"$V_{IL},V_{IH},V_{OL},V_{OH}$ 这四个数从哪来"（讲义 p19–p20）。

### 3.7.1　理想缓冲器与真实缓冲器

| 项目 | 理想缓冲器 ideal buffer | 真实缓冲器 real buffer |
|---|---|---|
| 曲线形状 | 在 $V_{DD}/2$ 处垂直阶跃，增益无穷大 | 平滑过渡，中心未必在 $V_{DD}/2$，增益有限 |
| 四个电平 | $V_{IL}=V_{IH}=V_{DD}/2$，$V_{OL}=0$，$V_{OH}=V_{DD}$ | $V_{IL},V_{IH}$ 取曲线上斜率绝对值为 1 的两点 |
| 噪声容限 | $NM_H=NM_L=V_{DD}/2$ | $NM_H,NM_L<V_{DD}/2$ |

（讲义 p19）

**单位增益点（unity gain points）**：曲线斜率 $\mathrm{d}V(Y)/\mathrm{d}V(A)$ 的**绝对值**等于 1 的两个点，分别定义 $V_{IL}$ 与 $V_{IH}$（讲义 p19）。

**为什么取斜率为 1**：斜率就是小信号增益。$\lvert\text{斜率}\rvert<1$ 的平坦段把输入抖动衰减掉，是数字区；$\lvert\text{斜率}\rvert>1$ 的陡峭段会放大输入扰动，是禁止区。把门限定在 $\lvert\text{斜率}\rvert=1$ 处，等于把不确定区压到最小、把可容忍噪声的平坦段留到最大（※ 依据课堂笔记对教材 §1.6.4 的补充说明）。

**符号不必死记**：非反相缓冲器曲线上升，标 Slope $=1$；反相器曲线下降，斜率标 $-1$。统一记：单位增益点处斜率的**绝对值**为 1（讲义 p19；※ 反相器情形见课堂笔记）。

![图 3-3　理想与真实缓冲器的直流传输特性](img/ECE2050-Chap3-fig07-dc-transfer.png)

**图怎么看**：左图理想缓冲器在 $V_{DD}/2$ 处垂直跳变，$NM_H=NM_L=V_{DD}/2$；右图真实曲线平滑，两个橙色三角形标出 Slope $=1$ 的单位增益点，对应 $V_{IL}=1.75$ V、$V_{IH}=3.25$ V（图中构造值，非实测）。两点之间的灰色竖带（$\lvert\text{斜率}\rvert>1$）是禁止区，两侧 $\lvert\text{斜率}\rvert<1$ 是数字区；真实门的噪声容限因此小于 $V_{DD}/2$。

---

## 3.8　$V_{DD}$ 缩放与功耗（VDD Scaling and Power）

**趋势**：1970–80 年代 $V_{DD}=5$ V 是常态；此后一路降到 3.3、2.5、1.8、1.5、1.2、1.0 V……（讲义 p21–p22）。

**为什么降**：

- **避免烧坏越做越小的晶体管**（avoid frying tiny transistors）；
- **省电**（save power）。

**定性功耗关系**：CMOS 动态功耗满足 $P\propto C V_{DD}^{2} f$（$C$ 为负载电容、$f$ 为翻转频率），所以 $V_{DD}$ 减半，功耗约降为四分之一；这是降压最直接的收益（※ 课堂笔记依据教材补充；讲义 p21 只写 save power）。

**代价与警告**：$V_{DD}$ 不能无限降低——晶体管阈值电压与漏电会限制降压空间，传输曲线会变缓、噪声容限变小（※ 课堂笔记补充）。连接**不同供电电压**的芯片时要格外小心：逻辑功能相同不代表电平能直接对接（讲义 p21–p22）。

---

## 3.9　逻辑门族实例（Logic Family Examples）

**逻辑门族（logic family）** 是一组电平规范相同的逻辑器件。讲义 p23 给出四族数据（$V_{DD}$ 列括号内为容差范围）：

| 门族 Logic Family | $V_{DD}$ (V) | $V_{IL}$ (V) | $V_{IH}$ (V) | $V_{OL}$ (V) | $V_{OH}$ (V) |
|---|---|---|---|---|---|
| TTL | 5（4.75–5.25） | 0.8 | 2.0 | 0.4 | 2.4 |
| CMOS | 5（4.5–6） | 1.35 | 3.15 | 0.33 | 3.84 |
| LVTTL | 3.3（3–3.6） | 0.8 | 2.0 | 0.4 | 2.4 |
| LVCMOS | 3.3（3–3.6） | 0.9 | 1.8 | 0.36 | 2.7 |

（讲义 p23）

### 3.9.1　四族噪声容限复算

| 门族 | $NM_L=V_{IL}-V_{OL}$ (V) | $NM_H=V_{OH}-V_{IH}$ (V) | 系统容限 $\min(NM_L,NM_H)$ (V) |
|---|---|---|---|
| TTL | 0.40 | 0.40 | 0.40 |
| CMOS | 1.02 | 0.69 | 0.69 |
| LVTTL | 0.40 | 0.40 | 0.40 |
| LVCMOS | 0.54 | 0.90 | 0.54 |

**读表三件事**：

- TTL 与 LVTTL 的四个电平完全相同（0.8 / 2.0 / 0.4 / 2.4），只是 $V_{DD}$ 不同（5 V 与 3.3 V），容限同为 0.40 / 0.40 V。
- CMOS 与 LVCMOS 不对称且方向相反：CMOS 低电平余量更大（1.02 对 0.69），LVCMOS 高电平余量更大（0.90 对 0.54）；所以抗噪看 $\min$。
- 四族的 $NM_H$、$NM_L$ 都小于 $V_{DD}/2$（如 TTL 为 2.5 V、LVCMOS 为 1.65 V），印证真实门达不到理想缓冲器的 $V_{DD}/2$（讲义 p19、p23）。

### 3.9.2　跨门族能否直连

用 $V_{OH,\text{driver}}>V_{IH,\text{receiver}}$ 且 $V_{OL,\text{driver}}<V_{IL,\text{receiver}}$ 判断；数值取自讲义 p23，判断为按判据复算：

| 驱动器 → 接收器 | 高电平判据 | 低电平判据 | 结论 |
|---|---|---|---|
| TTL → 5 V CMOS | $2.4<3.15$，不满足 | $0.4<1.35$，满足 | 不行：高电平可能认不出 |
| 5 V CMOS → TTL | $3.84>2.0$，满足 | $0.33<0.8$，满足 | 可以 |
| LVTTL ↔ LVCMOS | $2.4>1.8$、$2.7>2.0$ | $0.4<0.9$、$0.36<0.8$ | 两个方向都可以 |

**教训**：互连先查电平再谈逻辑；TTL、LVTTL、LVCMOS 的 $V_{OH}$ 都低于 5 V CMOS 的 $V_{IH}=3.15$ V，不能直接驱动它。不同 $V_{DD}$ 的芯片还要查接收端能否承受驱动端的高电压（※ 耐压问题不在讲义 p23 表中，工程上需查器件手册）。

※ 有些资料还会按工艺细分出 HC/HCT 等 CMOS 子系列（一般 HCT 做成 TTL 兼容输入）；讲义 p23 未列这些型号，本讲具体数值只记上表四族。

> **考法**：给门族表或 driver/receiver 的四个电平，求 $NM_H$、$NM_L$、系统容限，并判"能否可靠驱动"；电池电压不同的芯片先查电平判据。[期中 04 题型 4.5](/ECE2050-Digital-Logic-and-Systems/midterm-04-logic-gates-and-electrical-characteristics)（HW2 Q1、Q4；四套真题未直接考）

---

## 3.10　门延迟引介（Propagation Delay）

**课件波形是零延迟的**：p4–p10 的时序图都假设输入一变输出立刻变；真实门从输入跳变到输出稳定需要有限时间，称为**传播延迟（propagation delay）**（※ 课堂笔记与教材补充；讲义 p4 只画理想波形）。

- **传播延迟 $t_{pd}$**：输入变化到输出**最迟稳定**所需的最长时间，算最慢路径用 $\max$（※ 见 [期中 11](/ECE2050-Digital-Logic-and-Systems/midterm-11-delay-timing-and-glitches)）。
- **污染延迟 $t_{cd}$**：输入变化后输出**最早开始变化**的最短时间，算最快路径用 $\min$（※ 见 [期末 10](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)）。

**为什么重要**：多级门每级都有延迟，路径长短不同会让输出短暂出现毛刺（glitch），也会限制同步电路的时钟频率；这些在 [06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks) 与 [09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm) 中展开（※ 本章只需知道"课上波形默认无延迟"）。

> **考法**：给电路与输入波形写内部节点表达式并画输出——没给延迟时按零延迟、只在输入跳变沿画竖边；给延迟表时按路径求和取 max/min（[期中 11 题型 11.1–11.3](/ECE2050-Digital-Logic-and-Systems/midterm-11-delay-timing-and-glitches)），期末用它数 setup/hold 路径（[期末 10 题型 10.2–10.3](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)）。

---

## 公式卡（Formula Card）

| 名称 | 公式 | 什么时候用 |
|---|---|---|
| NOT / BUF | $Y=\overline{A}$；$Y=A$ | 单输入取反 / 原样输出 |
| $n$ 输入 AND | $Y=A_1A_2\cdots A_n$（如 $Y=ABC$） | 全 1 才输出 1 |
| $n$ 输入 OR | $Y=A_1+A_2+\cdots+A_n$（如 $Y=A+B+C$） | 有 1 就输出 1；全 0 才为 0 |
| NAND（negative-OR） | $Y=\overline{AB}=\overline{A}+\overline{B}$；$n$ 输入同推广 | 全 1 才输出 0；bubble 推到输入换门形 |
| NOR（negative-AND） | $Y=\overline{A+B}=\overline{A}\,\overline{B}$；$n$ 输入同推广 | 全 0 才输出 1 |
| XOR | $Y=A\oplus B=\overline{A}B+A\overline{B}$ | 两输入相异时为 1 |
| XNOR | $Y=\overline{A\oplus B}=AB+\overline{A}\,\overline{B}$ | 两输入相同时为 1（相等比较） |
| 多输入 XOR | 输入中 1 的个数为奇数则 $Y=1$ | 3 输入及以上按奇校验数个数 |
| 真值表规模 | $n$ 输入共 $2^n$ 行，按二进制顺序 | 列全输入组合、防漏行 |
| 逻辑电平互连 | $V_{OH}>V_{IH}$ 且 $V_{OL}<V_{IL}$ | 判断 driver 能否可靠驱动 receiver |
| 禁止区 | 输入落在 $(V_{IL},\,V_{IH})$ 内 | 逻辑值不确定，必须避开 |
| 高噪声容限 | $NM_H=V_{OH}-V_{IH}$ | 高电平怕往下掉；被减数是驱动器保证值 |
| 低噪声容限 | $NM_L=V_{IL}-V_{OL}$ | 低电平怕往上抬；被减数 $V_{IL}$ 是接收器门限，$V_{OL}$ 是驱动器保证值 |
| 系统噪声容限 | $\min(NM_H,\,NM_L)$ | 两条预算不等长时取较小者 |
| 理想缓冲器 | $V_{IL}=V_{IH}=V_{DD}/2\Rightarrow NM_H=NM_L=V_{DD}/2$ | 只在无限增益阶跃的理想模型下成立 |
| 真实缓冲器 | 取 $\lvert \mathrm{d}V(Y)/\mathrm{d}V(A)\rvert=1$ 的两点定 $V_{IL}$、$V_{IH}$ | $NM_H,NM_L<V_{DD}/2$ |
| 噪声后的接收电平 | $V_{rx,H}=V_{OH}-\Delta V_{\text{drop}}$；$V_{rx,L}=V_{OL}+\Delta V_{\text{rise}}$ | 已知噪声压降/抬升，与 $V_{IH}$、$V_{IL}$ 比 |
| 动态功耗（※ 补充） | $P\propto C V_{DD}^{2} f$ | 解释 $V_{DD}$ 减半则功耗约降为 $1/4$ |

---

## 答题三步（Answer Template）

**题型模板：逻辑门识别、波形与电特性判定**

1. **分清题型与角色**：门级题先确定输入个数，写出表达式或符号特征（AND / OR / XOR 还是它们的取反）；电特性题先分清 $V_{OH},V_{OL}$ 属于驱动器、$V_{IH},V_{IL}$ 属于接收器。
2. **按规则算或画**：门级题列 $2^n$ 行真值表（二进制序）或逐段代式画波形，取反门用 bubble / De Morgan；电特性题算 $NM_H=V_{OH}-V_{IH}$、$NM_L=V_{IL}-V_{OL}$，互连就比 $V_{OH}\ge V_{IH}$ 且 $V_{OL}\le V_{IL}$。
3. **回代检验**：门级题用口诀（全 1 / 有 1 / 相异 / 相同 / 奇数个 1）复述结果并代一组输入核对，波形只在输入跳变处画竖边；电特性题检查两个容限为正（互连才可靠），并与理想上限 $V_{DD}/2$ 对照；有噪声时用实际接收电平再与门限比一次。

---

## 练习（Check Yourself）

### 练习 1（判断）

判断下列说法的对错。

- （a）三输入 NOR 只有三个输入全为 0 时输出 1，只要有一个输入为 1 就输出 0。
- （b）2 输入 XNOR 在输入为 1 和 0 时输出 1。
- （c）三输入 XOR 在输入为 1、1、0 时输出 1。
- （d）在负载电容与翻转频率不变时，把 $V_{DD}$ 从 5 V 降到 2.5 V，动态功耗约变为原来的 $1/4$。

**答案**：（a）对　（b）错　（c）错　（d）对　**解析**：（b）相异时 XNOR 输出 0，相同才为 1；（c）110 中有两个 1，偶数个 1 的多输入 XOR 输出 0；（d）$P\propto C V_{DD}^{2}f$，电压减半、功耗乘 $1/4$。

### 练习 2（选择）

某门的真值表为：输入 00 与 11 时输出 1，输入 01 与 10 时输出 0。它实现的是（　）。

- A. AND　B. OR　C. XOR　D. XNOR

**答案**：D　**解析**：输出为 1 的行是"输入相同"，正是 XNOR 的指纹 $Y=AB+\overline{A}\,\overline{B}$；AND 只在 11 出 1，XOR 只在 01、10 出 1。

### 练习 3（填空）

（1）一个四输入 AND 门的真值表有 ______ 行。

（2）四输入 XOR：输入 1011 时 $Y=$ ______，输入 1111 时 $Y=$ ______。

（3）三输入 NAND 的表达式 $Y=$ ______，它只在输入 ______ 时输出 0。

**答案**：（1）16　（2）1；0　（3）$\overline{ABC}$；111　**解析**：$n$ 输入有 $2^n$ 行；多输入 XOR 看 1 的个数奇偶，1011 有 3 个 1 输出 1，1111 有 4 个 1 输出 0；NAND3 先 AND 再整体取反，只有全 1 时得 0。

### 练习 4（简算）

用讲义 p23 的 CMOS 行：$V_{DD}=5$ V，$V_{IL}=1.35$ V，$V_{IH}=3.15$ V，$V_{OL}=0.33$ V，$V_{OH}=3.84$ V。（1）求 $NM_H$、$NM_L$ 与系统噪声容限。（2）该接口能容忍 0.8 V 的高电平噪声吗？

**答案**：（1）$NM_H=0.69$ V，$NM_L=1.02$ V，系统容限 $0.69$ V。（2）不能。　**解析**：$NM_H=3.84-3.15=0.69$ V，$NM_L=1.35-0.33=1.02$ V，取较小者 $0.69$ V。0.8 V 大于 $0.69$ V：最坏高电平 $3.84-0.8=3.04$ V，小于 $3.15$ V，可能认不出 1（低电平侧 $1.02>0.8$，余量够）。

### 练习 5（简算）

某驱动门 $V_{OH}=3.0$ V、$V_{OL}=0.25$ V；接收门 $V_{IH}=2.1$ V、$V_{IL}=0.8$ V。（1）求 $NM_H$、$NM_L$ 与系统容限。（2）长线使高电平最多下降多少伏仍能保证被认成 1？若实际下降 0.55 V 呢？

**答案**：（1）$NM_H=0.90$ V，$NM_L=0.55$ V，系统容限 $0.55$ V。（2）最多可降 $0.90$ V；实际降 $0.55$ V 时接收端为 $3.0-0.55=2.45$ V，大于 $2.1$ V，仍保证认成 1（剩余余量 $0.35$ V）。　**解析**：$NM_H=3.0-2.1=0.90$ V 就是高电平可承受的噪声量；$NM_L=0.8-0.25=0.55$ V；两条预算取小者为 $0.55$ V。接收电平与门限比：$2.45>2.1$，过关。

### 练习 6（简算）

（1）$V_{DD}=5$ V 的理想缓冲器（$V_{IL}=V_{IH}=V_{DD}/2$，$V_{OL}=0$，$V_{OH}=V_{DD}$），求 $NM_H$ 与 $NM_L$。

（2）某真实门 $V_{DD}=5$ V 时 $NM_H=0.69$ V、$NM_L=1.02$ V，是否满足"真实缓冲器 $NM_H,NM_L<V_{DD}/2$"？用它解释为什么不能把理想值 $2.5$ V 当作真实门的容限。

**答案**：（1）$NM_H=5-2.5=2.5$ V，$NM_L=2.5-0=2.5$ V。（2）满足：$0.69<2.5$，$1.02<2.5$。　**解析**：理想缓冲器在 $V_{DD}/2$ 处垂直跳变，噪声容限用满 $V_{DD}/2$；真实缓冲器过渡区是有限斜率的光滑曲线，$V_{IL},V_{IH}$ 只能取曲线上 $\lvert\text{斜率}\rvert=1$ 的两点，二者之间的禁止区占掉了一部分电压范围，因此 $NM_H,NM_L$ 必然小于 $V_{DD}/2$。

---

## 易错点（Pitfalls）

| 常见错误 | 正确认识 |
|---|---|
| 把 OR 的 $1+1=1$ 当成算错 | "$+$"是布尔或，$1+1=1$ 正确；算术 $1+1=10_2$ 要进位，半加器用 XOR 给和位、AND 给进位 |
| 把 NAND 写成 $\overline{A}\,\overline{B}$ | $\overline{AB}=\overline{A}+\overline{B}$（negative-OR）；$\overline{A}\,\overline{B}$ 是 NOR 的等价式 |
| 多输入 NAND / NOR 把每个输入各自取反 | 先全体 AND / OR、再整体取反：NAND3 全 1 才 0，NOR3 全 0 才 1 |
| 多输入 XOR 理解成"恰好一个 1"或"至少一个 1" | 看 1 的个数是否为奇数：三输入 111 也输出 1，110 输出 0 |
| 把 XNOR 说成"相异为 1"或写成 $\overline{A}+\overline{B}$ | XNOR 相同为 1：$AB+\overline{A}\,\overline{B}=\overline{A\oplus B}$，可用作相等比较 |
| 噪声容限公式记反或拿 $V_{DD}$ 当 $V_{OH}$ | $NM_H=V_{OH}-V_{IH}$，$NM_L=V_{IL}-V_{OL}$：高电平是驱动器 $V_{OH}$ 减接收器 $V_{IH}$，低电平是接收器 $V_{IL}$ 减驱动器 $V_{OL}$；用的是保证值与门限，不是典型值 |
| 把噪声容限当成实际接收电压 | NM 是还能叠加多少噪声的差值；接收电平要另算 $V_{OH}-\Delta V$ 或 $V_{OL}+\Delta V$ 再与门限比 |
| 以为真实门也满足 $NM=V_{DD}/2$ | 只有理想阶跃缓冲器才 $V_{DD}/2$；真实门取 $\lvert\text{斜率}\rvert=1$ 的单位增益点，$NM_H,NM_L<V_{DD}/2$ |

---

## 术语对照（Glossary）

| 中文 | English | 一句话定义 |
|---|---|---|
| 逻辑门 | logic gate | 按固定布尔规则把输入 0/1 变成输出 0/1 的电路单元 |
| 反相器 / 非门 | inverter / NOT gate | 单输入门，输出是输入的补，$Y=\overline{A}$ |
| 缓冲器 | buffer (BUF) | 单输入门，逻辑上原样输出 $Y=A$ |
| 与门 | AND gate | 所有输入全 1 时输出才为 1 |
| 或门 | OR gate | 任一输入为 1 时输出为 1，全 0 才为 0 |
| 与非门 | NAND gate | 先整体 AND 再取反，全 1 才为 0，又称 negative-OR |
| 或非门 | NOR gate | 先整体 OR 再取反，全 0 才为 1，又称 negative-AND |
| 异或门 | XOR gate | 两输入相异时输出 1、相同时输出 0，$Y=A\oplus B$ |
| 同或门 | XNOR gate | 两输入相同时输出 1，即 $\overline{A\oplus B}$，又称 negative-XOR |
| 真值表 | truth table | 列出所有输入组合及对应输出（电平与比特两种写法）的表 |
| 时序图 | timing diagram | 以时间为横轴并排显示输入输出波形的图 |
| 逻辑表达式 | logic expression | 用布尔运算表示门功能的代数式 |
| 补 / 取反 | complement | 变量或函数取反，用上划线表示 |
| 求反记号 | negation indicator | 写在字母上方的横线，表示取反 |
| 独特形状符号 | distinctive shape symbol | 用特定几何形状表示门功能的逻辑符号 |
| 奇校验 | odd parity | 多输入 XOR 的规则：1 的个数为奇数时输出 1 |
| 逻辑电平 | logic level | 表示逻辑 0 或 1 的电压区间，而非单个电压点 |
| 禁止区 | forbidden zone | 输入电压在 $V_{IL}$ 与 $V_{IH}$ 之间时逻辑值不确定的区域 |
| 驱动器 / 接收器 | driver / receiver | 送出信号的门 / 接收信号的门 |
| 噪声 | noise | 任何使信号劣化的因素，如电阻压降、电源噪声、导线耦合 |
| 噪声容限 | noise margin (NM) | 最坏输出还能容忍的噪声量：$NM_H=V_{OH}-V_{IH}$，$NM_L=V_{IL}-V_{OL}$ |
| 直流传输特性 | DC transfer characteristic | 输入缓慢变化时输出电压 $V(Y)$ 对输入电压 $V(A)$ 的曲线 |
| 单位增益点 | unity-gain point | 传输曲线上斜率绝对值为 1 的点，用来定义 $V_{IL}$、$V_{IH}$ |
| 逻辑门族 | logic family | 电平规范相同的一组逻辑器件，如 TTL、CMOS、LVTTL、LVCMOS |
| 扇出 | fan-out | 一个门输出能带动的同类门输入个数（※ 定性补充；本讲未展开定量扇出判据） |

---

## 与其他章的联系（Links）

- **先修**：[01 数字系统与逻辑导论](/ECE2050-Digital-Logic-and-Systems/essence-01-introduction) 与 [02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems)——正逻辑约定（HIGH = 1、LOW = 0）、二进制加法与 0/1 编码是本章真值表和 XOR 加法例子的前提。
- **下一章**：[04 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra)——本章的符号、表达式与真值表是布尔代数的语言，De Morgan 与化简将在那里系统化。
- **后续**：[05 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design)——把本章的门连成多级电路，从表达式/波形走到门级实现。
- **延迟**：[06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks)——传播延迟 $t_{pd}$、污染延迟 $t_{cd}$、关键路径与毛刺；本章只引出理想零延迟波形，题型见 [期中 11](/ECE2050-Digital-Logic-and-Systems/midterm-11-delay-timing-and-glitches)。
- **时序**：[09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm)（及 [07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design)）——触发器 setup / hold 约束要数门级延迟，见 [期末 10](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)。

