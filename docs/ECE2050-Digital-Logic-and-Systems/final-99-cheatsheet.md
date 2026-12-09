---
title: 考前速查（Cheatsheet）
---

# ECE2050 Final · 一页速查

> 考前最后一小时只看这一页：先扫题型表找题干原话，再背公式墙、防扣分点、控时间；需要推导时点回对应章节。卷面 9 题、120 分钟、100 分。

## 一、题型压缩表（76 个题型，按章排序）

> 用法：先扫左列找题干里的**原话关键词**，再看第二列定位题型号 / 章号，然后照第四列动作写。

| 看到题面出现什么 | 编号 / 章 | 第一步（30 秒内做完） | 关键动作 / 一句话陷阱 |
|---|---|---|---|
| "…to octal and hexadecimal"（带小数的二进制） | 01.1 / 01 | 整数往左 3/4 位分组，小数往右分组 | 小数补零补在**右**端；答案带下标 $2.2\text{A}4_{16}$ |
| "to decimal" / 题给 $124_5$ 这类带底数的串 | 01.2 / 01 | 按权展开，个位权永远是 1 | 最高位指数 = 位数 − 1；$R^0=1$ 不是 0 |
| "write … in BCD" / "Perform BCD Addition" | 01.3 / 01 | 每位十进制独立译成 4 位 | 不是整体转二进制；和 >9 或组间进位 → $+0110$ |
| "Fixed Point Representation … 4 integer bits and 4 fraction bits" | 01.4 / 01 | 画槽位：整数 4 格 + 小数 4 格 | 小数位权 $\frac12,\frac14\dots$；整数左补、小数右补 |
| "Convert the Gray code … to binary" | 01.5 / 01 | $b_1=g_1$，之后逐位前缀异或 | 方向反了整题报废：Gray→bin 前缀异或，bin→Gray 相邻异或 |
| "Reverse the decimal number … to 5-bit Two's complement form" | 02.1 / 02 | 先验范围 $[-2^{N-1},2^{N-1}-1]$ | 先取反**后**加一；不是"符号位 + 绝对值" |
| "Perform binary Addition … in 2's complement form" | 02.2 / 02 | 定位宽，把两个位串按补码读成十进制 | 符号位当普通数据位一起加，$C_{out}$ 丢弃 |
| "Perform binary subtraction on the following signed numbers" | 02.3 / 02 | $A-B=A+\overline B+1$，只动减数 | 取反后别忘 +1；对被减数取补就变成 $B-A$ |
| "Multiply … both numbers are in the 2's compliment form" | 02.4 / 02 | 符号异或定正负，绝对值相乘 | 积需 $2N$ 位；别把补码当无符号乘 |
| "…and indicate whether the sum overflows a 6-bit result" | 02.5 / 02 | 定位宽，读两个加数真值 | 只看同号相加异号结果；$C_{out}$ 不等于溢出 |
| "…to a single precision floating-point binary number. Show the intermediate calculation steps" | 03.1 / 03 | 先算十进制量值（$-0.516\times10^3=-516$） | $E_{field}=E+127$；尾数右侧补到 23 位，前导 1 不存 |
| "Perform the subtraction / addition of the two IEEE 754 numbers: 0x…" | 03.2 / 03 | 拆 $1/8/23$ 还原成两个十进制数 | 尾数算完要乘回公共指数；规格化后指数会变 |
| "Simplify the Boolean equations … using Boolean theorems"（无真值表） | 04.1 / 04 | 数杠，标出每条长杠盖到哪里 | 漏看长杠整题毁；每步在等号右侧写定理名 |
| "convert the expression … to its minimized SOP form using Boolean Algebra rules and laws" | 04.2 / 04 | 数杠层数，给每块起名 $X,W$ | 先破最外层长杠；$\oplus$ 展开成 $\overline AB+A\overline B$ |
| "Develop a truth table for …"（给与或式） | 05.1 / 05 | 数变量定行数 $2^n$，按二进制计数排列 | $\overline ABC$ 只反 $A$；$A$ 是最高位不是最低位 |
| 文字场景 + "develop the truth table" + "standard POS" | 05.2 / 05 | 把文字翻成"故障个数 $k$ → 输出"规则表 | 最后一句（all three）优先；$Z_1,Z_2$ 各数各的 0 行 |
| "Convert … into the standard POS"（原式是积之和） | 05.3 / 05 | 数变量，算每个积项覆盖哪些 1 行 | POS 数 **0 行**；0 写原变量、1 写反变量 |
| "Convert … into the standard SOP"（原式含括号相乘） | 05.4 / 05 | 乘开成积之和，再补缺的变量 | 不能照抄括号；$B\cdot BC=BC$ |
| "…to standard POS form"（原式已是和之积但括号缺变量） | 05.5 / 05 | 数变量，把"积 + 变量"分配成纯和项 | $P=(P+X)(P+\overline X)$；写成 $P+X+\overline X$ 全变 1 |
| 一句功能描述 + "BCD-encoded" / "1-digit decimal number $X$ in BCD" | 06.1 / 06 | 写位权 $X=8A+4B+2C+D$，按 0–15 排 | 1010–1111 写 X，别写 0 或 1；位序别反 |
| "use K-Map … minimum SOP"（或给真值表要最小与或式） | 06.2 / 06 | 画 16 格，行 $AB$ 列 $CD$ 均按 00/01/11/10 | 必须拿 X 圈大组（官方就栽在这）；组只能是 2 的幂矩形 |
| "implement this circuit with minimum number of NAND gates" | 06.3 / 06 | 取出上一问的最小 SOP，先确认它最小 | NAND-NAND 末级输入是"项的反"；反相器也要数门 |
| "simplify it into the AND-OR expression" | 06.4 / 06 | 从真值表抄最小项 $\Sigma m(\dots)$ | 用了 don't-care 就写 $B+CD$ 并注明理由；别交因式分解 |
| "use one 74HC138 chip … to implement the expressions in (2)"，且 (2) 是 POS | 07.1 / 07 | 把 POS 换成"0 行清单"并对齐地址 | 0 行 → 低有效输出送**与门**；送或门、送 1 行都错 |
| "use a below 3-to-8 line decoder and logic gates"（4 变量函数） | 07.2 / 07 | 找最外层整体因子，把它留在门外 | 其余 3 变量进地址；门外是 $A'$ 与**与非门**输出相与 |
| "use a below 8-to-1 multiplexer"（4 变量函数） | 07.3 / 07 | 选 3 个变量进选择端，$S_2$ 为最高位 | 数据端只能 $0/1/X/\overline X$；选择端顺序别接反 |
| "Use basic logic gates to design a 1-bit full adder" | 08.1 / 08 | 列 8 行真值表，先算三数之和 | $\Sigma=A\oplus B\oplus C_{in}$，$C_{out}=AB+C_{in}(A\oplus B)$ |
| "Use 4 1-bit full adders to implement a 4-bit adder" | 08.2 / 08 | 认清"4 位进、5 位出"（含 $C_4$） | $C_0$ 必须显式接地；进位方向别接反 |
| "two 1-bit full adders and one 4-bit adder … Parity Generator/Checker" | 08.3 / 08 | 把奇偶翻成 $k=A+B+\dots+E$ 取最低位 | 按功能表读 H/L，别按输入极性；$\mathrm{FA}_1$ 的 $C_{in}$ 别接地 |
| 两个 NAND 交叉耦合、输入带横线、8 行功能表 | 09.1 / 09 | 从图写 $Q,\overline Q$ 的输出方程 | NAND 版非法态 (0,0)、保持 (1,1)——与 NOR 版互换 |
| "Use one S̄R̄ latch … design a D latch with an EN input" | 09.2 / 09 | 列 D 锁存器两种行为：EN=1 时 $Q=D$ | 关闭必须给 11 → 只能用 NAND；$D$ 要反相再进 |
| "Use D latches … falling edge triggered, synchronously resettable D Flip Flop" | 09.3 / 09 | 先解决"边沿"：两个锁存器主从接力 | 主用 $\overline C$、从用 $C$；一个锁存器抓不住沿 |
| "design a … JK Flip Flop"（给 D FF 与门） | 09.4 / 09 | 写 $Q^+=J\overline Q+\overline KQ$，令 $D=Q^+$ | $K$ 要经反相器；JK 的 J、K 都是高有效 |
| 并排 EN（无三角）与 CLK（三角）符号 + 空白 Q 波形 | 09.5 / 09 | 先认器件：无三角=锁存器，三角=边沿触发 | 两条 Q 不能画成一样；触发器只在沿上更新 |
| "generate a very short-duration positive spike on the negative-going transition" | 09.6 / 09 | 拆三条件：下降沿 / 极窄 / 正脉冲 | 反相器 + 门（延时差）；别做成上升沿版本 |
| 波形多一行 RESET/CLR，题干 "asynchronous reset" | 09.7 / 09 | 先判复位极性（端上有小圈 = 低有效） | 异步 = 立刻清、不等沿；极性判反整条错 |
| "Is it a Mealy or Moore FSM?" | 10.1 / 10 | 找产生 $z$ 的那一级门 | 输出门接外部输入 → Mealy；只接 $Q,\overline Q$ → Moore |
| "Determine the maximum clock frequency" / "verify the setup time constraint" | 10.2 / 10 | 抄参数表（$t_{pcq},t_{setup},t_{pd}$） | 只数 FF→FF 路径；$T_{min}=t_{pcq}+n_{max}t_{pd}+t_{setup}$ |
| "verify the hold time constraint" | 10.3 / 10 | 抄 $t_{ccq},t_{cd},t_{hold}$，找门数最少的路 | 用 $t_{cd}$ 不是 $t_{pd}$；降频救不了 hold |
| 3 个 JK FF + "logic expressions for each Flip-Flop Input / Next-State Table / state diagram" | 11.1 / 11 | 认触发器与位序 $Q_1Q_2Q_3$ | $J=1,K=1$ 是翻转不是清零；$\overline Q$ 别丢上划线 |
| 同电路 + "lighting sequence"、"cumulative time" + CLK 频率 | 11.2 / 11 | 抄主循环状态（5 个一圈） | 状态时长 $=1/f_{CLK}$；每灯亮 2 个状态 |
| "A synchronous counter is designed using 3 TFFs"，X 只在图上 | 11.3 / 11 | 由 JK 短接推 T FF：$T=0$ 保持、$T=1$ 翻转 | 别漏外部输入 X；$T=1$ 是翻转不是置 1 |
| 3 个 JK 首尾相接，"synchronous counter"，四小问 | 11.4 / 11 | 定位序，$Q_2$ 是最高位 | XNOR 与 XOR 看门上有无小圈；次态表按计数顺序排 |
| 电路有外部输入 X 与输出 Z，每格写"(次态, Z)" | 11.5 / 11 | 写三条方程（$J_0=K_0=X$ 等） | Z 用**现态**算（Mealy）；顺序是 $(Q^+,Z)$ 不能反 |
| 出现电容、电阻、反馈，给波形要 "Analyze … draw the waveforms" | 11.6 / 11 | 先找稳态：电容直流开路 | 电容电压不能突变；别忘 R 的下拉作用 |
| 先给异步行波电路，再要求 "two D flip flops … synchronous counter of modulus 3" | 12.1 / 12 | 定状态序列 $00\to01\to10\to00$ | 不能改异步图，必须重画；代 00 验 $D_0$ 是否停在 00 |
| 只给 CLK 与三路 Q 波形，"Assume D Flip Flops" | 12.2 / 12 | 读波形定采样沿，排状态序列 | 模数 = 闭合循环状态数；未用态按惯例填 X |
| 给序列 $0\to3\to7\to4$ + 3 个 JK + 规定未用态去向 | 12.3 / 12 | 序列转二进制，画状态图 | 未用态按题意填、不能当 X；$J_0$ 只能圈 2 格 |
| 4 位双向移位寄存器，共用 RIGHT/LEFT 线，逐拍填表 | 13.1 / 13 | 抄初态 $Q_0Q_1Q_2Q_3$（按标号，不按权位） | HIGH 右移、LOW 左移；每拍只以前一拍为源 |
| 同电路但左移一半 mux 断线，"complete the circuit diagram … left shifting" | 13.2 / 13 | 先把十进制初值转位，认 LSB 在最右 | 左移源接"右邻"；FF3 的串入也要补够 4 根线 |
| 74ACT165 引脚图 + "implement an n-bit shift register / rotate-right" | 13.3 / 13 | 引脚分四类：控制/时钟/数据/输出 | `SH/LD` 高=移位；`CLK INH` 显式接地 |
| 键盘系统图 + ring counter + 8×8 矩阵 + ROW/COLUMN 编码器 | 13.4 / 13 | 定谁在扫描：ring counter 只有一个 0 | 按键冻结 ring，0 停在按键行；行线低有效 |
| "We only have a 100 MHz clock … generate a 5 kHz clock" | 13.5 / 13 | $M=f_{in}/f_{out}=20000$ | 预置值 $P=2^n-M$ 不是 $M$；先验 $2^n\ge M$ |
| 矩阵图 + "what are the outputs of the ROW encoder and COLUMN encoder" | 13.6 / 13 | 数按键在第几行（从 0 数） | 输入低有效、输出仍是正逻辑；编号从 0 起 |
| 单稳态 + "increase/decrease the pulse width, how to change C and R" | 13.7 / 13 | 认出单稳态：脉宽由 $RC$ 决定 | 只调 R、C；与触发脉宽、电源电压无关 |
| "Use six JK Flip-Flops to implement the key code register" | 13.8 / 13 | 6 位并行寄存器 = 6 个 FF 共享时钟 | $K_i=\overline D_i$（$J=K=D$ 就成了 T FF）；每位一个反相器 |
| 方波 + 一串 D FF（$D=\overline Q$），"Complete the timing diagram … $Q_A,Q_B,f_{out}$" | 14.1 / 14 | 认接法：每级 $T'$，每个有效沿翻转 | 初态 LOW 时第 1 沿照样翻；$f_{Q_B}=f_{Q_A}/2$ |
| 带 $D_3..D_0$、$\overline{LOAD}$、$EN$、$DOWN$ 的 BCD 计数器 + "apply the following rules in order" | 14.2 / 14 | 写常数：预置值、初值 | 优先级 LOAD > EN > DOWN；逐沿按顺序命中即停 |
| 数字钟整图 + "If INV2 is removed, can the remaining design work properly?" | 14.3 / 14 | 定位元件在哪条路径（INV2 在译码 9 到 J） | 答 cannot 并说清"显示 19"；功能对 ≠ 连线通 |
| "CTR DIV 10" 模块 + "LOAD is a synchronous input" + 模 6/60/12 | 14.4 / 14 | 定最后状态（模 6 → 5 = 0101） | 译码"最后一个状态"不是模数；$\overline{LOAD}$ 用 NAND |
| 一串计数器 + 写使能表达式 + 填"时刻 → 信号 → 显示"表 | 14.5 / 14 | 把时刻翻成电平：$EH=TS\cdot TM$ | $ET=EH\cdot TU$（漏 $TU$ 十位就提前进位）；与 23 无关 |
| 英文场景（蜗牛/序列检测/密码锁）+ "Write down the state transition and output tables" | 15.1 / 15 | 写清"输出条件"的精确含义 | Moore 输出只能由状态定 → 该加状态就加；末位是 1 要回 S1 |
| 题干明确 "Mealy" + "State Transition and Output Tables" | 15.2 / 15 | 定状态：Mealy 只需记住上一位 | $S1$ 收 1 仍留 $S1$；$Y=S\overline A$ 不是 $SA$ |
| 同题换成 "Moore"，15 分三小问 | 15.3 / 15 | 定 3 个状态（含"已见 10"那一个） | 未用态 11 填 X 并查自恢复；$Y=Q_1$ 不是 $Q_0$ |
| 给状态图（圈 + 箭头 + `AB/Y`）+ 判机型 + 编码表 + 方程 | 15.4 / 15 | 判机型：输出写在边上 = Mealy | $\overline A+B$ 是布尔式覆盖 3 行；官方表有重复行，自己重推 |
| "detect … overlapping"、Mealy、检测到立即输出 | 15.5 / 15 | 把"已匹配前缀"列成状态 | 状态数 = 模式长度；重叠要求 $S2$ 收 1 仍留 $S2$ |
| "six-segment display decoder"、"decoding table"、"Use Dot Notation" | 16.1 / 16 | 读图，列每个方向亮哪三段 | 行序是 $A_1A_0$ 不是 $AB$；虚线 = 灭 |
| "4-word ROM organized as three bits per word"、"one-hot"、"tri-state driver" | 16.2 / 16 | 逐行扫点阵，bitline 是 $D_2D_1D_0$ | 存的位 ≠ 驱动状态（未选中 = Z）；容量 $2^N\times M$ bit ÷8 |
| "D flip-flop with synchronous reset"，`process( ____ )` 骨架 | 17.1 / 17 | 看 "synchronous" → 敏感表只写 `CLK` | 别写 `process(CLK,RESET)`；赋值写 `Q <= '0';` |
| "Bidirectional Shift Register"，已有 component + port map，4 条虚线 | 17.2 / 17 | 读 port map 位置映射 `(D, C, Q)` | 方向看 `dd(0)` 接谁；`(X and R) or (not R and Y)` 别漏 not |
| "4-Bit Parallel-Access Shift Register, where CLR is asynchronous" | 17.3 / 17 | 异步 → 敏感表写 `CLR_bar, CLK` | 清零分支要在沿判据**外面**；漏 `CLR_bar` 丢全部分 |
| "Moore FSM with synchronous reset"，端口声明缺 `in/out` | 17.4 / 17 | 先填端口模式：输入 `in`、`Y` 是 `out` | `sta(1 downto 0)` 左高右低；别往敏感表塞 Reset |
| "Are the following statements necessarily true (Y) or not (N)?" 10 句 | 18.1 / 18 | 先扫绝对词 whenever / all / two / periodically | 触发器 ≠ 锁存器；异步 ≠ 同步的别名 |
| 同样 10 句，但一半能算（$1/T$、异或、数沿、modulus） | 18.2 / 18 | 先做能算的，草稿上各写一行算式 | modulo-2 sum 是逐位异或无进位；一个周期 = 两个沿 |
| 10 句成对术语（最大/最小延迟、SET/RESET、ring/Johnson…） | 18.3 / 18 | 按"数制/门/布尔/延迟/模块"分组互证 | 补码零唯一（反码才有两个）；AND 输入数不是只能 2 |
| 最新一卷 10 句（其中 3 句与上一卷逐字相同） | 18.4 / 18 | 先标出上一卷原句，秒答省时间 | 方向词 before/after、times/divided by；XOR ≠ XNOR |

## 二、公式墙

**数制与编码**

$$N=\sum_i d_iR^i;\quad 2^3\leftrightarrow 8,\ 2^4\leftrightarrow 16\ \ \to\ \text{"to octal/hex" 直接分组，小数往右补 0}$$
$$\text{BCD: }S>9\ \text{或组间有进位}\Rightarrow S+0110;\quad b_1=g_1,\ b_i=b_{i-1}\oplus g_i\ \ \to\ \text{只此一个方向}$$
$$(-1)^S(1.F)_2\,2^{E_{field}-127},\quad E_{field}=E+127\ \ \to\ \text{先算量值，尾数右补到 23 位}$$

**补码与有符号算术**

$$X\in[-2^{N-1},\,2^{N-1}-1],\qquad -x=\overline x+1\ \ \to\ \text{先验范围再取反加一}$$
$$A-B=A+\overline B+1\quad(C_{out}\ \text{丢弃});\quad \text{overflow}\iff\text{同号相加、结果异号}\iff C_{out}\oplus C_{N-1}=1$$

**布尔代数与标准式**

$$X+XY=X,\quad X+\overline XY=X+Y,\quad XY+\overline XZ+YZ=XY+\overline XZ\ \ \to\ \text{先找"一项含另一项"}$$
$$m_i=\text{第 }i\text{ 行取 1 的积项},\ M_i=\overline{m_i}:\quad \textstyle\sum m=\text{数 1 行},\ \prod M=\text{数 0 行},\ \#m+\#M=2^n$$

**K-map**

$$\text{轴序 }00,01,11,10;\quad \text{组}=1/2/4/8/16\ \text{格矩形，跨边界与四角相邻，对角不相邻}$$
$$\text{don't-care }X\ \ \to\ \text{圈组时当 1、圈完当 0；不敢用就永远多一个文字}$$

**译码器 / MUX**

$$\text{74HC138}:\ \overline Y_i=\overline{m_i}\ \ \to\ \text{POS 的 0 行清单配低有效输出 + 与门}$$
$$\text{8}\ \to\ \text{1 MUX}:\ Y=\sum_{i=0}^{7}m_iD_i,\quad D_i\in\{0,1,X,\overline X\}\ \ \to\ \text{数据端出现乘积就是配对错}$$

**加法器**

$$\Sigma=A\oplus B\oplus C_{in},\qquad C_{out}=AB+C_{in}(A\oplus B)=AB+AC_{in}+BC_{in}$$
$$\text{5 输入奇偶}=\text{各输入之和的最低位};\quad \text{行波进位延迟}=n\,t_{pd}(\mathrm{FA})\ \ \to\ \text{4 位结果写 5 位}$$

**触发器**

$$Q^+=D;\qquad Q^+=J\overline Q+\overline KQ;\qquad Q^+=T\oplus Q\quad(T=1\ \text{翻转})$$
$$\text{转换万能钥匙：}D=Q^+_{\text{target}}\ \ \to\ \text{D FF 搭一切；latch 无三角=电平透明，flop 有三角=沿采样}$$

**时序参数**

$$T_{min}=t_{pcq}+n_{max}t_{pd}+t_{setup},\qquad f_{max}=1/T_{min}$$
$$t_{ccq}+n_{min}t_{cd}\ge t_{hold}\ \ \to\ \text{最短路径，式子里没有}T_c\text{，降频无用}$$
$$\text{setup 用 }t_{pcq},t_{pd}\text{（最迟/最长）；hold 用 }t_{ccq},t_{cd}\text{（最早/最短）}$$

**计数器**

$$M\ \text{个状态}\Rightarrow n=\lceil\log_2M\rceil\ \text{个 FF},\quad 2^n-M\ \text{个未用态}$$
$$f_{out}=f_{in}/M;\quad \text{同步预置 }P\ \text{满足 }2^n-P=M\ \ \to\ \text{分频题先算}n$$
$$\text{自启动：每个未用态代入方程走 2–3 拍，能回主循环才算完}$$

**FSM**

$$\text{Mealy: 输出写边上、依赖输入，状态比 Moore 少 1 个}$$
$$\text{Moore: 输出写圈里、只依赖状态}\ \ \to\ \text{先判机型，再定状态数}$$
$$\text{重叠检测：状态数 = 模式长度；不重叠才能省一态}$$

**VHDL**

$$\text{同步复位}\Rightarrow\texttt{process(CLK)};\quad \text{异步}\Rightarrow\texttt{process(CLK, RESET)}\ \ \to\ \text{只由题干 synchronous/asynchronous 决定}$$
$$\texttt{if rising\_edge(CLK) then ...}\ \text{；异步复位分支写在沿判据外层；端口模式：输入 in、输出 out}$$

## 三、十个最常见扣分点

1. **K-map 不敢用 X、把对角当相邻。** 圈出 L 形或三格组 → 只圈 2 的幂矩形；BCD 的 6 个 X 必须圈进大组。依据 [06](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)
2. **POS 拿 1 行来写、反变量套错。** → 数 0 行；0 写原变量、1 写反变量，项数必须等于 0 行数。依据 [05](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms)
3. **译码器输出送错门。** 低有效脚 + POS 却接或门、SOP 却接与门，门外还漏掉 $A'$。→ POS→与门、SOP→与非门。依据 [07](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders)
4. **补码减法忘 +1、拿 $C_{out}$ 当溢出。** → 取反后加一；溢出只看"同号相加、结果异号"。依据 [02](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic)
5. **setup 用了 $t_{ccq}$、hold 用了 $t_{pd}$。** → 最长路用 $t_{pcq},t_{pd}$；最短路用 $t_{ccq},t_{cd}$；hold 与频率无关。依据 [10](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)
6. **$J=K=1$ 写成清零、$\overline Q$ 的上划线丢掉。** → $J=K=1$ 是翻转；方程写完先代 000 看下一拍是否为 100。依据 [11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis)
7. **同步计数器直接改异步图、未用态一律当 X。** → 必须重画成共时钟；题目规定去向时填确定值，填 X 就违背题意。依据 [12](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design)
8. **移位寄存器方向反、LSB 认错端。** → 本课 HIGH 右移、LOW 左移；"right-most DFF storing the LSB" 决定整个初值。依据 [13](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers)
9. **模 N 译码成 N、预置值写 $M$。** → 同步装载译"最后一个状态"（模 6 译 5）；预置 $P$ 满足 $2^n-P=M$，$\overline{LOAD}$ 用 NAND。依据 [14](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications)
10. **VHDL 把同步复位写进敏感表、端口漏 `in`、`end` 名字照抄。** → synchronous 只写 `CLK`；端口方向按数据流向；`end` 必须与 architecture 名一致。依据 [17](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in)

## 四、120 分钟怎么分配（9 大题）

| 题号 | 建议用时 | 这一题的关键动作 | 超时怎么办 |
|---|---|---|---|
| Q1 判断 10 句 | 8 min | 先答数字句与"上一卷原句"，再啃绝对词句 | 超 10 min 就按直觉填完，别回来 |
| Q2 数制/编码 | 12 min | 换底 / 补码 / IEEE 754，各小问独立、先易后难 | 每小问 ≤4 min，卡住只写公式吃步骤分 |
| Q3 布尔→K-map→实现 | 18 min | 三段是同一函数的连续小问，前一问喂后一问 | 化简卡住就退回 K-map 圈组，电路别空着 |
| Q4 时序参数 | 12 min | 判 Mealy/Moore + 数最长路径 + 数最短路径 | 先用笔在图上点门数，超时先写 $T_{min}$ 式子 |
| Q5 FSM | 15 min | 状态图 → 编码表 → 输出/激励方程 → 画电路 | 状态图必须画全（分值最重），电路可简画 |
| Q6 加法器 / 存储器 | 10 min | 加法器画进位链；ROM 按行扫点阵、容量最后算 | 点阵逐行扫，容量题留到检查段 |
| Q7 锁存器/触发器 | 12 min | 填功能表 → 用锁存器搭 FF → 触发器转换 → 波形 | 每小问 3 分，波形题记得画内部节点 |
| Q8 综合大题 | 18 min | 计数器/数字钟/键盘/移位寄存器，先做"填表、读值"小问 | 设计小问留最后，能写几条方程就写几条 |
| Q9 HDL 填空 | 6 min | 逐空按 synchronous / asynchronous 判敏感表与分支 | 最后 6 分钟也要拿这 4–6 分，空着最亏 |
| 检查 | 9 min | 见下面清单 | 按清单从后往前查 |

**最后 10 分钟检查清单**

1. 每张表是否 $2^n$ 行全齐（未用态、don't-care 有没有交代）。
2. 每个方程是否代过一行现态验证（特别是 000 与全 1）。
3. 基数下标、上划线、低有效气泡有没有漏写。
4. 时序题的 $n_{max}$ / $n_{min}$ 是否分别对应最长 / 最短路径。
5. 勘误表里的 12 处（下表合并为 10 组），卷面若与官方答案不同，按本书写。

## 五、附录：官方勘误快查

| 卷·题 | 官方错的 | 卷面写什么 |
|---|---|---|
| F2024 Q2(1) | 推导行把题干抄成 $10.1010101001_2$（少一个 0） | $2.1244_8$、$2.2\text{A}4_{16}$（以题干为准） |
| F2025s Q3(2) | 化简第 5 行多一个右括号 $A+C))$ | $A(B+\overline B)(B+C)+B(A+\overline A)(A+C)$ |
| F2026 Q3(2) | 声明 10–15 为 don't-care 却没用，得 $A'B+A'CD$ | $Y=B+CD$（8 格块 $B$ + 4 格块 $CD$） |
| F2026 Q3(3) | 文字写 "5-input OR gate"，图却是与非门 | $Y=A'\cdot\overline{\overline Y_3\overline Y_4\overline Y_5\overline Y_6\overline Y_7}$ |
| F2026 Q4(3) | hold 误用 $t_{pd}=35$ 得 100 ps | $t_{ccq}+2t_{cd}=30+2\times25=80$ ps（结论仍 satisfy） |
| F2024 Q7(1) | 题图 F2 的 $J$ 端画成 NAND，正确应为 OR | $J_2=Q_3+Q_1$（按图读线会得到 4 态循环，与官方表冲突） |
| F2024 Q7(4) | 第 (4) 问标成 "(5)"；"rights" 应为 lights | 提问按 (1)–(4)；每灯在一个 5 态循环里亮 2 个状态 |
| F2025s Q5 | 未用态 000 填 0、$D_0$ 三项非最小 | $D_2=Q_1$、$D_1=\overline Q_1\overline Q_0+Q_1Q_0+\overline Q_2Q_0$、$D_0=\overline Q_2+\overline Q_1Q_0$ |
| F2025f Q5 | 状态表仅 7 行且 `S1 1 0` 重复；$Y$ 非最小 | 补 `S0 0 0` 成全 8 行；$Y=\overline SB$ |
| F2026 Q9 | 末行 `end DFF_ARCH;` | `end FSM_ARCH;`（与 architecture 名一致） |

> 考场上按本书写：与官方答案不同而与本表一致时，说明你对，不要改。
