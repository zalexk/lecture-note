---
title: ECE2050 精华速查（考前最后一页）
---

# ECE2050 精华速查（考前最后一页）

> **覆盖范围**：11 章 Lecture 课件共 481 页（Chap1–Chap11，不含 VHDL / Vivado Tutorial）。
> **用法**：先背「一、必记判断 60 条」，再默写「二、公式墙」；「三、四类题型的答题骨架」用于大题起步，「四、十条最容易丢分的地方」考前对照；每章标题可点击回正文复习。

## 一、必记判断 60 条

| 章 | 判断/事实 | 为什么/何时用 |
|---|---|---|
| 01 | 三个 Y 是 Hierarchy、Modularity、Regularity。 | 概念题常拿 yield 设陷；abstraction 与 discipline 是并列的另两件方法论。 |
| 01 | 正逻辑 HIGH = 1、LOW = 0；负逻辑 LOW = 1、HIGH = 0。 | 同一电压的两种读法；题目未声明时按正逻辑。 |
| 01 | 双稳态两个状态只存 1 bit；存 2 bit 要 4 个状态，即 2 个触发器。 | 由状态数 $2^n$ 与存储位数互推。 |
| 01 | 组合逻辑无记忆，输出只看当前输入；时序逻辑还取决于状态。 | 见到反馈、记忆、计数即按时序分析。 |
| 02 | $N$ bit 有 $2^N$ 个码字，无符号最大 $2^N-1$；$N$ 位补码范围 $[-2^{N-1},2^{N-1}-1]$。 | 范围与位宽互推；不要把码字数当成最大值。 |
| 02 | 补码最高位向外的进位要丢弃，有进位不是溢出；溢出判据是两同号数相加得异号。 | 加减法后判溢出；等价于真值越出补码范围。 |
| 02 | 补码扩宽做符号扩展，左侧复制原符号位，不补 0。 | 如 4 位 $-3=1101$，扩成 8 位是 $11111101$。 |
| 02 | 补码乘法先定积的符号，再取绝对值做无符号相乘，负积再取补；积最多需 $2N$ 位。 | 不能把两个补码位串直接当无符号竖式相乘而只取低位。 |
| 02 | 有符号格式 $Qa.b$ 的 $a$ 含 1 位符号位；$Q1.15$ 能表示 $-1$ 不能表示 $+1$。 | 范围为 $[-1,1-2^{-15}]$；读定点数先分清 U / Q 与小数点。 |
| 02 | IEEE 754 阶码字段是无符号偏移值 $E_{\text{true}}+127$，不是补码；23 位尾数字段只存 $F$，前导 1 隐含。 | 单精度编解码；数值为 $(-1)^S\times(1.M)_2\times2^{E_{\text{stored}}-127}$。 |
| 02 | BCD 的 4 位组和 $>9$ 或该组产生进位就加 $0110_2$；Gray 反解时每位与左侧已还原的二进制位异或。 | BCD 逢十纠正；Gray 编码从相邻二进制位异或，反解方向相反。 |
| 02 | 奇偶校验只可靠检出奇数个位错；CRC 余数为 0 只说明未检出，不是绝对无错。 | 两者都是检错不纠错；校验器别忘了把收到的校验位一起异或。 |
| 03 | NAND 是 $\overline{AB}=\overline A+\overline B$（负或）；NOR 是 $\overline{A+B}=\overline A\,\overline B$（负与）。 | 多输入先整体 AND / OR 再取反，不是每个输入各自取反。 |
| 03 | 多输入 XOR 看输入中 1 的个数是否为奇数，不是「恰好一个 1」。 | 三输入 111 也输出 1；XNOR 则相同或偶数个 1 时为 1。 |
| 03 | 高噪声容限 $NM_H=V_{OH}-V_{IH}$，低噪声容限 $NM_L=V_{IL}-V_{OL}$。 | $V_{OH},V_{OL}$ 是驱动器保证值，$V_{IH},V_{IL}$ 是接收器门限；NM 是差值不是实际接收电平。 |
| 03 | 只有理想阶跃缓冲器才 $NM_H=NM_L=V_{DD}/2$；真实门两者都小于 $V_{DD}/2$。 | 真实门的 $V_{IL},V_{IH}$ 取传输曲线上 $\lvert\mathrm{d}V(Y)/\mathrm{d}V(A)\rvert=1$ 的两点。 |
| 04 | 对偶只换运算与 0 / 1，变量和补号不动；求补是整体取反、每个变量都取反。 | 对偶题与反函数题不要混。 |
| 04 | $\overline{XY}=\overline X+\overline Y$，$\overline{X+Y}=\overline X\,\overline Y$；破长杠时运算互换并逐项取反。 | DeMorgan 定理与气泡推移；每一步只破最外一层。 |
| 04 | $A+\overline A B=A+B$（Rule 11），$A\overline A=0$，$A+\overline A=1$。 | 不能把 $A+\overline A B$ 化成 $B$，也不能把 $A+\overline A$ 当成 0。 |
| 04 | 最小项按 1 写原变量、0 写补；最大项按 0 写原变量、1 写补。 | 标准 SOP 取 1 行 $\sum m_i$，标准 POS 取 0 行 $\prod M_i$；每项含全部变量。 |
| 04 | K-map 只圈横竖相邻的 $2^k$ 格矩形，对角不相邻，上下、左右与四角可卷边。 | SOP 圈 1 得原变量项；POS 圈 0 得和项，和项中恒 0 写原、恒 1 写补。 |
| 04 | X 是自由项，不必覆盖，也不能为用它牺牲确定的 1；每个圈都要含至少一个未被覆盖的确定 1（POS 为 0）。 | 先圈大圈再用 X 扩圈；少了必要圈或圈进确定 0 都错。 |
| 05 | 「恰好三个 1」只取四个重量为 3 的最小项，1111（四个 1）不算。 | 这四个最小项互不相邻、不能合并，输出为四个三项乘积之和。 |
| 05 | 无关项 X 可自由取 0 / 1，但不是必须覆盖的 1；确定的 0 绝不能进圈。 | 只在能扩大合法圈时把 X 当 1；未用的 X 不影响正确性。 |
| 05 | AOI 是整体取反；推气泡时推过门体 AND 与 OR 必须互换，同一导线两端成对气泡可抵消。 | NAND＝与门加输出泡＝负或；NOR＝或门加输出泡＝负与。 |
| 05 | 偶校验生成 $P=A_0\oplus\cdots\oplus A_{n-1}$；校验器 $Error=P\oplus A_0\oplus\cdots\oplus A_{n-1}$。 | 校验必须连收到的 P 一起异或；合法偶码字 Error = 0，单比特错 Error = 1。 |
| 06 | 两个半加器搭全加器时，最终的 $C_{\mathrm{out}}$ 是两只 HA 进位之和，第一只的 $AB$ 也要经或门并入。 | 漏掉第一只 HA 的进位就只算了第二只。 |
| 06 | 本课程 CLA 取 $G_i=A_iB_i$、$P_i=A_i+B_i$（包含或），不是 $P_i=A_i\oplus B_i$。 | $A=B=1$ 时生成与传播同时为 1，由 $G$ 产生进位；展开式不能混用异或型。 |
| 06 | 行波进位必须等低位进位逐级上传，最坏路径贯穿进位链；超前进位单块内并行，大位宽仍受扇入、面积与级联约束。 | RCA 延迟随位数线性增长；CLA 不是任意位宽都常数延迟。 |
| 06 | 数值比较从 MSB 向 LSB 扫描，遇第一处不等即定大小；低位只在四位全等时经级联输入透传。 | 不能把各位比较结果 OR 起来，也不能先看最低位。 |
| 06 | 高有效译码器 $Y_i=m_i$；低有效译码器选中输出为 0、未选为 1，不能直接 OR 合并。 | 实现 SOP 时高有效取 1 行送 OR、低有效取 1 行的输出送 NAND；POS 取 0 行。 |
| 06 | MUX 数据端只能是 $0,1,X,\overline X$；$t_{\mathrm{pd}}$ 取路径延迟和的最大值，$t_{\mathrm{cd}}$ 取最小值。 | 变量接选择端后每对最小项归纳成四者之一；最长与最短路径可以不是同一条。 |
| 07 | D 锁存器 $EN=1$ 的整段都透明（D 变 Q 就变），$EN=0$ 保持；D 触发器只在有效时钟沿采样 D。 | 看波形先认器件：有 $EN$ 且无小三角的是锁存器。 |
| 07 | 主从 D 触发器用互补时钟：$CLK=0$ 主级采样、从级保持；$CLK=1$ 主级不透明、从级输出，只在上升沿更新。 | 两级不能同时透明，否则触发器退化为锁存器。 |
| 07 | NOR 型 SR 高有效，$S=R=0$ 保持、$S=R=1$ 非法；NAND 型低有效，$\overline S=\overline R=1$ 保持、$\overline S=\overline R=0$ 非法。 | 有效电平与保持码不能记反；NOR 型 $S=R=1$ 时 $Q=\overline Q=0$，破坏互补。 |
| 07 | JK 触发器 $Q^+=J\overline Q+\overline K Q$：$00$ 保持、$01$ 复位、$10$ 置位、$11$ 翻转；$11$ 合法。 | JK 的 $11$ 是翻转不是非法，按特征方程逐沿求 $Q^+$。 |
| 07 | 同步复位只在下一个有效沿清零（$D_{\text{eff}}=D\cdot\overline{Reset}$）；异步复位 $Reset=1$ 时立即清零。 | 看复位题先问同步还是异步。 |
| 07 | $t_{setup}$ 是沿前 D 稳定的最短时间，$t_{hold}$ 是沿后继续稳定的最短时间；$T_c\ge t_{pcq}+t_{pd,\max}+t_{setup}$，$f_{\max}=1/T_{\min}$。 | 触发器只在有效沿采样 D，D 必须在孔径时间 $t_{setup}+t_{hold}$ 内稳定；完整 setup / hold 见 09。 |
| 08 | 本课程图 $Q_0$ 在左、下标向右增大；右移 $Q_0^+=D_{\text{in}},Q_i^+=Q_{i-1}$，左移 $Q_{n-1}^+=D_{\text{in}},Q_i^+=Q_{i+1}$。 | 先认移位方向与首末级，别把 $Q_0$ 当末级。 |
| 08 | PISO 中 $SHIFT/LOAD=LOW$ 并行置数、$=HIGH$ 右移；置数后末级已输出 $D_3$，随后依次输出 $D_2,D_1,D_0$。 | 置数拍就已经在输出，读串出顺序从末级向首级。 |
| 08 | 74HC194：$S_1S_0=11$ 并载、$01$ 右移、$10$ 左移、$00$ 保持。 | 按 $S_1S_0$ 的顺序读模式；$00$ 时有时钟输出也不变。 |
| 08 | $n$ 级 Johnson（扭环）模数 $2n$，反馈 $Q_0^+=\overline{Q_{n-1}}$；$n$ 级 ring 模数 $n$，反馈 $Q_0^+=Q_{n-1}$ 且须预置单个 1。 | 8 级 Johnson 是模 16 不是模 8；ring 全 0 会自锁。 |
| 08 | 移位寄存器延时 $t_d=nT_{\text{CLK}}=n/f_{\text{CLK}}$；$n$ 位串入并出要 $n$ 个有效沿。 | 8 级、500 kHz 得 $16\,\mu\text{s}$ 不是 $2\,\mu\text{s}$；别忘了乘级数。 |
| 09 | Moore 输出只由现态决定（写在状态圈内）；Mealy 输出由现态和当前输入共同决定（写在转移弧上）。 | 先看输出写在哪里再列表；Moore 输出不会在同一拍随输入变化，通常比 Mealy 晚一拍。 |
| 09 | 同一功能 Moore 与 Mealy 的状态数不一定相同。 | 检测「01」：Moore 要 3 个状态表示已成功，Mealy 输出在完成弧上只需 2 个状态。 |
| 09 | binary 编码触发器数 $b=\lceil\log_2N\rceil$；one-hot 编码 $b=N$。 | 4 状态 binary 用 2 位、one-hot 用 4 位；两套位数公式不能混用。 |
| 09 | one-hot 次态每一位是所有进入该状态之弧的乘积之和，一项至多含一个状态位。 | 合法 one-hot 下多个状态位不可能同时为 1，如 $S_3'=S_2\overline{T_B}$、$S_2'=S_1+S_2T_B$。 |
| 09 | setup 用最长路径 $T_c\ge t_{pcq}+t_{pd}+t_{setup}$，$f_{\max}=1/T_{c,\min}$；hold 用最短路径 $t_{hold}<t_{ccq}+t_{cd}$，且与 $T_c$ 无关。 | 降频只救 setup 不救 hold；未用状态编码必须代回检查能回合法状态。 |
| 10 | 异步计数器各级触发器没有公共时钟，后级时钟来自前级输出；同步计数器所有触发器共用一个时钟。 | 拿到电路先看时钟接法，不要直接把异步图改成同步图。 |
| 10 | 模 $M$ 计数器所需触发器 $M\le2^n$、$n\ge\lceil\log_2M\rceil$；$n$ 位最大模 $2^n$，未用状态 $2^n-M$ 个。 | 4 个触发器最大模 16，但十进制计数器只循环 10 个状态。 |
| 10 | 行波总延迟 $t_{p(\text{tot})}=n\,t$，$f_{\max}=1/t_{p(\text{tot})}$；级数越大最高频率越低。 | 行波延迟随级数线性增大，不是只影响延迟不影响频率。 |
| 10 | 同步计数器输出也可能有毛刺：各 $Q$ 的时钟到输出延迟有差异，多位同时翻转后译码会产生尖峰。 | 用选通（只在输出稳定时使能译码）或同步采样避开。 |
| 10 | 异步清零在译码到状态 $N$ 后立即生效（$N$ 只是瞬态且有毛刺）；同步装载要等下一个时钟沿。 | 截断到模 $N$：异步方案译码 $N$ 拉低 $\overline{CLR}$；同步方案改写次态或用并行置数。 |
| 10 | 满模级联 $M=M_1M_2\cdots M_k$、$f_{\text{out}}=f_{\text{in}}/M$；模 $M$ 分频 $f_{\text{out}}=f_{\text{clk}}/M$；预置值 $P=2^n-N$。 | 两级模 10 级联是模 100，输出为输入的 $1/100$；终端计数 TC 是下一级使能或装载条件。 |
| 11 | 深度（字数）$=2^N$，宽度（字长）$=M$；$N$ 是地址线数不是字数，$M$ 是每字位数不是字数。 | 读阵列几何先数地址线与位线；$N$ 位地址译出 $2^N$ 根字线。 |
| 11 | 容量先算 $C=2^N\times M$ bit，再按需除以 8 得 byte、除以 1024 得 KB；不能直接算成字节。 | 1K×8 是 $8192$ bit $=1$ KB，$N=10$；4M×32 是 $2^{27}$ bit $=16$ MB，$N=22$。 |
| 11 | SRAM 不刷新但仍易失；DRAM 既要定期刷新（漏电）又要读后重写（破坏性读出），两者都易失。 | 「不刷新」不等于「非易失」；ROM、Flash 才非易失。 |
| 11 | 点阵记法有点表示存 1、无点表示存 0，无点不是高阻 Z；Z 只出现在该行未被选中时。 | 读图按行读字、按列写最小项；作图时 1 打点、0 留空。 |
| 11 | PLA 仅实现组合逻辑；FPGA 是可编程 LE 阵列，能实现组合与时序逻辑。 | 概念题不要把 FPGA 当固定功能电路，也不要给 PLA 加记忆。 |
| 11 | 位扩展 $k$ 片共用地址、片选、读写而数据线分位段，得 $2^N\times km$；字扩展用高位地址经译码器片选，得 $k2^N\times M$。 | 位扩展增加字长（宽度），字扩展增加字数（深度）；未选中芯片输出高阻。 |

## 二、公式墙

### 01　数字系统与逻辑导论
| 主题 | 公式 | 何时用 |
|---|---|---|
| 位与状态数 | $b\in\{0,1\}$；$n$ 位可区分 $2^n$ 个状态 | 量化档数、码字个数的小计算 |
| 正 / 负逻辑 | 正逻辑 HIGH = 1、LOW = 0；负逻辑 LOW = 1、HIGH = 0 | 题目未声明时按正逻辑 |
| 三种基本门 | NOT：$Y=\overline{A}$；AND：$Y=AB$；OR：$Y=A+B$ | 由门读式或由式选门 |
| 组合 / 时序 | 组合：$Y=f(\text{当前输入})$，无记忆；时序：$Y=f(\text{当前输入},\text{状态})$，有记忆 | 判断电路有无记忆 |
| 双稳态 | 2 个稳定状态 = 存 1 bit | 触发器数等于要存的位数 |

### 02　数制系统
| 主题 | 公式 | 何时用 |
|---|---|---|
| 按权展开 | $(N)_R=\sum_{i=-m}^{n-1}a_iR^i$，$0\le a_i\le R-1$ | 任意 $R$ 进制转十进制，含小数 |
| 分组互换 | 八进制每位 $\leftrightarrow$ 3 bit；十六进制每位 $\leftrightarrow$ 4 bit | 二 / 八 / 十六进制互转，小数点两侧分别分组 |
| $N$ 位容量 | $N$ bit 有 $2^N$ 个码字，无符号范围 $[0,2^N-1]$ | 求状态数、位宽、无符号最大值 |
| 大幂近似 | $2^{10}\approx10^3$，$2^{20}\approx10^6$，$2^{30}\approx10^9$，$2^{40}\approx10^{12}$，$2^{50}\approx10^{15}$，$2^{60}\approx10^{18}$ | 快速估算数量级 |
| 原码范围 | $[-(2^{N-1}-1),2^{N-1}-1]$，$+0$ 与 $-0$ 并存 | 三种有符号表示对比 |
| 补码值与范围 | $D=-d_{N-1}2^{N-1}+\sum_{i=0}^{N-2}d_i2^i$，范围 $[-2^{N-1},2^{N-1}-1]$ | 把补码位串读成真值 |
| 取负 | $-D=\overline{D}+1$（逐位取反，最低位加 1） | 求负数编码、读负数、写减法 |
| 补码减法 | $A-B=A+\overline{B}+1\pmod{2^N}$ | 补码减法；最高位向外的进位丢弃 |
| 溢出判据 | 两个同号数相加、结果异号则溢出；等价于真值越出 $[-2^{N-1},2^{N-1}-1]$ | 加减法快速检查与确认 |
| 有符号乘除 | 积 / 商的符号 = 两操作数符号异或；数值 = 绝对值做无符号乘除；负结果再取补；积最多需 $2N$ 位 | 补码乘法、除法 |
| 无符号定点 $Ua.b$ | $V=\sum_{i=-b}^{a-1}d_i2^i$，范围 $[0,\,2^a-2^{-b}]$，分辨率 $2^{-b}$ | 读 U 格式、求范围与分辨率 |
| 有符号定点 $Qa.b$ | $V=-d_{a-1}2^{a-1}+\sum_{i=-b}^{a-2}d_i2^i$，范围 $[-2^{a-1},\,2^{a-1}-2^{-b}]$ | 读 Q 格式；$a$ 含符号位 |
| IEEE 754 值 | $V=(-1)^S\times(1.M)_2\times2^{E_{\text{stored}}-127}$ | 单精度规格化数读数；前导 1 隐含 |
| IEEE 754 编码 | $S=0/1$ 按正负；$E_{\text{stored}}=E_{\text{true}}+127$；$F=M$ 右补 0 到 23 位 | 十进制写单精度；阶码字段是无符号偏移值 |
| BCD 校正 | 4 位组和 $>9$ 或该组产生进位 $\Rightarrow$ 加 $0110_2$ | BCD 加法；逐组校正 |
| Gray 码 | $g_{n-1}=b_{n-1}$，$g_i=b_i\oplus b_{i+1}$；反解 $b_i=g_i\oplus b_{i+1}$ | 格雷码编解码；从最高位向右 |
| 奇偶校验 | 偶校验使 1 的总数为偶、奇校验为奇；校验位 = 各数据位异或（偶）或取反（奇） | 只能可靠检出奇数个位错 |
| CRC | $k$ 位 $G$：补 $k-1$ 个 0，$R=(D\cdot2^{k-1})\bmod G$，发送 $D\cdot2^{k-1}+R$ | GF(2) 上模 2 除法；接收端余 0 表示未检出 |

### 03　逻辑门与电特性
| 主题 | 公式 | 何时用 |
|---|---|---|
| 基本门输出 | NOT：$\overline{A}$；BUF：$A$；AND：$A_1A_2\cdots A_n$；OR：$A_1+A_2+\cdots+A_n$ | 全 1 才为 1 / 有 1 就为 1 |
| NAND | $Y=\overline{AB}=\overline{A}+\overline{B}$ | 全 1 才输出 0；负或等效 |
| NOR | $Y=\overline{A+B}=\overline{A}\,\overline{B}$ | 全 0 才输出 1；负与等效 |
| XOR / XNOR | $Y=A\oplus B=\overline{A}B+A\overline{B}$；$Y=\overline{A\oplus B}=AB+\overline{A}\,\overline{B}$ | 相异为 1 / 相同为 1 |
| 多输入 XOR | 输入中 1 的个数为奇数时 $Y=1$ | 3 输入及以上按奇校验数个数 |
| 真值表规模 | $n$ 输入共 $2^n$ 行，按二进制顺序 | 列全输入组合、防漏行 |
| 互连条件 | $V_{OH}>V_{IH}$ 且 $V_{OL}<V_{IL}$ | 驱动器能否可靠驱动接收器 |
| 噪声容限 | $NM_H=V_{OH}-V_{IH}$；$NM_L=V_{IL}-V_{OL}$；系统 $NM=\min(NM_H,\,NM_L)$ | 高电平防往下掉、低电平防往上抬；取较小者 |
| 理想缓冲器 | $V_{IL}=V_{IH}=V_{DD}/2\Rightarrow NM_H=NM_L=V_{DD}/2$ | 仅理想阶跃模型；真实门两者小于 $V_{DD}/2$ |
| 含噪声接收电平 | $V_{rx,H}=V_{OH}-\Delta V_{\text{drop}}$；$V_{rx,L}=V_{OL}+\Delta V_{\text{rise}}$ | 与 $V_{IH}$、$V_{IL}$ 比较；NM 是差值不是实际电平 |

### 04　布尔代数与逻辑化简
| 主题 | 公式 | 何时用 |
|---|---|---|
| DeMorgan：破乘积 | $\overline{XY}=\overline X+\overline Y$ | 长杠下是乘积，先变加号再逐项取反 |
| DeMorgan：破和 | $\overline{X+Y}=\overline X\,\overline Y$ | 长杠下是和，先变乘号再逐项取反 |
| 基本恒等式 | $\overline{\overline X}=X$；$X+\overline X=1$；$X\overline X=0$；$X+X=X$ | 消双重否定、凑 1、加 0 或复制相同项 |
| 分配律 / Rule 12 | $X(Y+Z)=XY+XZ$；$(X+Y)(X+Z)=X+YZ$ | 展开括号、提公因子、补齐和项缺的变量 |
| 吸收 / Rule 11 | $X+XY=X$；$X+\overline X Y=X+Y$ | 长项含短项作因子时吸收；去掉补号保留两项 |
| 标准式 | 标准 SOP：$\sum m_i$，每个 1 行取最小项后 OR；标准 POS：$\prod M_i$，每个 0 行取最大项后 AND | 真值表写标准式；标准式唯一但未必最简 |
| 补齐变量 | 积项：$XY=XY(Z+\overline Z)=XYZ+XY\overline Z$；和项：$X+Y=X+Y+Z\overline Z=(X+Y+Z)(X+Y+\overline Z)$ | 非标准式补成标准式 |
| K-map 合并 | $2^k$ 格合并消去 $k$ 个变量；圈 1 得 SOP、圈 0 得 POS | 卡诺图化简；圈必须是 $2^k$ 格矩形 |
| SOP 转 NAND–NAND | $AB+CD=\overline{\overline{AB}\cdot\overline{CD}}$ | 只允许 NAND 的通用门实现 |
| POS 转 NOR–NOR | $(A+B)(C+D)=\overline{\overline{A+B}+\overline{C+D}}$ | 只允许 NOR 的通用门实现 |

### 05　组合逻辑设计
| 主题 | 公式 | 何时用 |
|---|---|---|
| 与或式 / 或与式 | $Y=P_1+P_2+\cdots+P_k$；$Y=S_1S_2\cdots S_k$ | 最简 SOP 画 AND-OR，最简 POS 画 OR-AND |
| 与或非 AOI | $Y=\overline{P_1+P_2+\cdots+P_k}$ | 与或网络后整体取反，别漏末级反相 |
| NAND–NAND | $F=\overline{\overline{P_1}\cdot\overline{P_2}\cdots\overline{P_k}}$ | 把 SOP 改为全 NAND 实现 |
| NOR–NOR | $F=\overline{\overline{S_1}+\overline{S_2}+\cdots+\overline{S_k}}$ | 把 POS 改为全 NOR 实现 |
| XOR / XNOR | $A\oplus B=\overline A B+A\overline B$；$\overline{A\oplus B}=\overline A\,\overline B+AB$ | 两输入相异 / 相同为 1 |
| XOR 恒等式 | $A\oplus0=A$，$A\oplus1=\overline A$，$A\oplus A=0$ | 奇偶位与校验电路的基础 |
| 奇偶生成与校验 | 偶校验生成：$P=A_0\oplus A_1\oplus\cdots\oplus A_{n-1}$；校验：$Error=P\oplus A_0\oplus A_1\oplus\cdots\oplus A_{n-1}$ | 生成器用 $n-1$ 个二输入 XOR，校验器用 $n$ 个 XOR；Error = 1 报错 |
| 优先级输出 | $Y_i=A_i\prod_{j>i}\overline A_j$，例 $Y_1=\overline A_3\overline A_2A_1$ | 最高有效请求的独热指示 |

### 06　组合逻辑基本构件
| 主题 | 公式 | 何时用 |
|---|---|---|
| 半加器 | $S=A\oplus B$；$C_{\mathrm{out}}=AB$ | 只加本位的两个 bit |
| 全加器：和 | $S=A\oplus B\oplus C_{\mathrm{in}}$ | 三输入相加，本位取模 2 结果 |
| 全加器：进位 | $C_{\mathrm{out}}=AB+(A\oplus B)C_{\mathrm{in}}$ | 求本位向高位的进位 |
| 全加器：算术恒等式 | $A+B+C_{\mathrm{in}}=2C_{\mathrm{out}}+S$ | 核对 FA 输出 |
| CLA：生成与传播 | $G_i=A_iB_i$，$P_i=A_i+B_i$ | 只看本位输入；本课程 $P$ 用包含或 |
| CLA：进位递推 | $C_{i+1}=G_i+P_iC_i$ | 定义与展开的出发点 |
| CLA：四位进位展开 | $C_4=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0C_0$ | 默写四位超前进位的最高进位 |
| 等值比较 | 1 位：$E=\overline{A\oplus B}=A\odot B$；2 位：$E=\overline{A_1\oplus B_1}\cdot\overline{A_0\oplus B_0}$ | 逐位 XNOR 后再 AND |
| 大小比较（1 位） | $A>B=A\overline B$，$A<B=\overline A B$ | 一位数值比较；多位从 MSB 扫 |
| 高有效译码器 | $Y_i=m_i$；实现 SOP：$F=\bigvee_{j:F(j)=1}Y_j$ | 取 1 行送或门 |
| 低有效译码器实现 SOP | $F=\overline{\prod_{j:F(j)=1}\overline{Y_j}}$ | 低有效输出选中为 0，取 1 行的输出送与非门 |
| MUX | 2:1：$Y=D_0\overline S+D_1S$；8:1：$Y=\sum_{i=0}^{7}D_i\,m_i(S_2,S_1,S_0)$ | $S=0$ 选 $D_0$、$S=1$ 选 $D_1$；查表或折叠变量 |
| DeMUX | 选择码为 $i$ 时 $Y_i=\mathrm{Data}$，其余 $Y_k=0$ | 一根数据分送多路 |
| 延迟极值 | $t_{\mathrm{pd}}=\max$ 路径延迟和，$t_{\mathrm{cd}}=\min$ 路径延迟和 | 门延迟表、波形与关键路径 |
| 共识项消静态冒险 | $XY+\overline X Z+YZ=XY+\overline X Z$ | 两路径交接会掉 1 时用 $YZ$ 兜底 |

### 07　时序逻辑设计
| 主题 | 公式 | 何时用 |
|---|---|---|
| NOR 型 SR 功能 | $S=0,R=0\Rightarrow Q^+=Q$；$S=1,R=0\Rightarrow Q^+=1$；$S=0,R=1\Rightarrow Q^+=0$；$S=R=1\Rightarrow Q=\overline Q=0$（非法） | $S$、$R$ 高有效；保持 $00$、非法 $11$ |
| SR 特征方程（※） | $Q^+=S+\overline R\,Q$，约束 $S\cdot R=0$ | 由 $S$、$R$、现态求次态，不能丢约束 |
| NAND 型 SR | $\overline S=0,\overline R=1\Rightarrow Q^+=1$；$\overline S=1,\overline R=0\Rightarrow Q^+=0$；$11$ 保持，$00$ 非法 | 低有效 SR / NAND 锁存器功能表 |
| D 锁存器 | $Q^+=EN\cdot D+\overline{EN}\cdot Q$ | $EN=1$ 时 $Q^+=D$ 透明；$EN=0$ 时保持 |
| D 触发器 | $Q^+=D$（仅有效时钟沿）；其余时间 $Q^+=Q$ | 主从结构：主级 $CLK=0$ 透明采样、从级 $CLK=1$ 透明输出，上升沿更新 |
| JK 触发器 | $Q^+=J\overline Q+\overline K Q$；$00$ 保持、$01$ 复位、$10$ 置位、$11$ 翻转 | 由 $J$、$K$、现态求次态或搭电路 |
| T 触发器（※） | $Q^+=T\oplus Q$；$D=T\oplus Q$ | $T=1$ 每个有效沿翻转；由 D 触发器搭 T 触发器 |
| 同步复位 / 置位 | $D_{\text{eff}}=D\cdot\overline{Reset}$；$D_{\text{eff}}=D+Set$ | 在 D 触发器前加与门 / 或门，等有效沿才生效 |
| 建立 / 保持 | 沿前 $t_{setup}$、沿后 $t_{hold}$ 内 $D$ 必须稳定 | 判断波形能否可靠采样 |
| 最小时钟周期（※） | $T_c\ge t_{pcq}+t_{pd,\max}+t_{setup}$，$f_{\max}=1/T_{\min}$ | 求 $f_{\max}$；完整路径分析见 09 与期末 10 |

### 08　移位寄存器
| 主题 | 公式 | 何时用 |
|---|---|---|
| 右移次态 | $Q_0^+=D_{\text{in}}$，$Q_i^+=Q_{i-1}\ (i=1,\ldots,n-1)$ | 串入右移、双向与通用寄存器右移 |
| 左移次态 | $Q_{n-1}^+=D_{\text{in}}$，$Q_i^+=Q_{i+1}\ (i=0,\ldots,n-2)$ | 串入左移、双向与通用寄存器左移 |
| 装满 / 读全拍数 | $n$ 位数据需 $n$ 个有效时钟沿 | 单线串入并出、串行接收计时 |
| PISO 串出次序与电平 | $D_0D_1D_2D_3\to D_3\to D_2\to D_1\to D_0$；$SHIFT/LOAD=\text{LOW}$ 并行置数、$=\text{HIGH}$ 右移 | 并入串出；末级先出 $D_3$ |
| 双向移位控制 | $RIGHT/LEFT=\text{HIGH}$ 右移；$=\text{LOW}$ 左移 | 四向选通的双向移位寄存器 |
| 74HC194 模式 | $S_1S_0=11$ 并载；$01$ 右移；$10$ 左移；$00$ 保持 | 通用移位寄存器（SRG 4）；$00$ 时 $Inhibit$ |
| 时间延迟 | $t_d=nT_{\text{CLK}}=n/f_{\text{CLK}}$ | 8 级、500 kHz 得 $t_d=8\times2\,\mu\text{s}=16\,\mu\text{s}$ |
| Johnson 计数器 | $Q_0^+=\overline{Q_{n-1}}$；模数 $M=2n$ | $n$ 级扭环计数器；反馈取末级反相 |
| 环形计数器 | $Q_0^+=Q_{n-1}$；模数 $M=n$；须预置单个 1 | $n$ 级 ring；全 0 按反馈式自锁 |
| 4 位 Johnson 循环 | $0000\to1000\to1100\to1110\to1111\to0111\to0011\to0001\to0000$ | 按 $Q_0Q_1Q_2Q_3$ 读，共 8 个状态 |
| 键码与扫描周期（※） | 键码 = 3 位行码 + 3 位列码 = 6 位（8 行 × 8 列 = 64 键）；$T_{\text{scan}}=8/f_{\text{scan}}=8/(5\,\text{kHz})=1.6\,\text{ms}$ | 键盘扫描；每行约 $0.2\,\text{ms}$ |

### 09　有限状态机
| 主题 | 公式 | 何时用 |
|---|---|---|
| 次态统一式 | $S(t+1)=f(S(t),I(t))$ | Moore 与 Mealy 的次态都看现态和输入 |
| Moore / Mealy 输出 | Moore：$Y(t)=g(S(t))$；Mealy：$Y(t)=g(S(t),I(t))$ | 输出只跟状态走 / 当前输入能直接影响输出 |
| 触发器位数 | binary：$b=\lceil\log_2 N\rceil$；one-hot：$b=N$ | 求 $N$ 个状态的最少状态位数 |
| 交通灯 binary 次态 | $S_1'=S_1\oplus S_0$；$S_0'=\overline{S_1}\,\overline{S_0}\,\overline{T_A}+S_1\overline{S_0}\,\overline{T_B}$ | 4 状态 2 位编码，求下一拍灯相 |
| 交通灯 binary 输出 | $L_{A1}=S_1,\ L_{A0}=\overline{S_1}S_0,\ L_{B1}=\overline{S_1},\ L_{B0}=S_1S_0$ | Moore 输出只由现态位译码，不含 $T_A,T_B$ |
| 孔径时间 | $t_a=t_{setup}+t_{hold}$ | 有效沿前后 $D$ 必须稳定的总窗口 |
| 周期（setup）约束 | $T_c\ge t_{pcq}+t_{pd}+t_{setup}$，即 $t_{pd}\le T_c-(t_{pcq}+t_{setup})$ | 取最长寄存器间路径的 $t_{pd}$ |
| 最高频率 | $f_{\max}=\dfrac{1}{T_{c,\min}}$ | 由最小周期换频率；$T_c$ 用秒 |
| Hold 约束 | $t_{hold}<t_{ccq}+t_{cd}$，即 $t_{cd}>t_{hold}-t_{ccq}$ | 取最短路径的 $t_{cd}$；hold 与频率无关 |
| 时序开销 | $t_{pcq}+t_{setup}$ | 触发器固定占用的周期预算 |

### 10　计数器
| 主题 | 公式 | 何时用 |
|---|---|---|
| 模与位数 | $M\le2^n$，$n\ge\lceil\log_2 M\rceil$；未用状态 $2^n-M$ | 由所需模定触发器数 |
| 模 $M$ 分频 | $f_{\text{out}}=f_{\text{clk}}/M$ | 由模求输出频率，或由分频比反推模 |
| 行波延迟与最高频率 | $t_{p(\text{tot})}=n\,t$，$f_{\max}=1/t_{p(\text{tot})}$ | $n$ 级异步计数器，每级触发器延迟 $t$ |
| 异步截断到模 $N$ | 译码状态 $N$ 的二进制，使 $\overline{CLR}$ 变低 | 行波或异步清零方案；注意瞬态毛刺 |
| 同步二进制翻转条件 | $J_i=K_i=Q_{i-1}\cdots Q_0$，$J_0=K_0=1$ | 分析或搭 J-K 同步二进制计数器 |
| 同步 BCD 计数 | $J_1=K_1=Q_0\overline{Q_3}$，$J_2=K_2=Q_0Q_1$，$J_3=K_3=Q_0Q_1Q_2+Q_0Q_3$ | 4 位同步十进制，0000–1001 循环 |
| 可逆计数翻转条件 | $J_1=K_1=Q_0\,UP+\overline{Q_0}\,DOWN$，$J_2=K_2=Q_0Q_1\,UP+\overline{Q_0}\,\overline{Q_1}\,DOWN$ | 向上看低位全 1，向下看低位全 0 |
| J-K 激励表 | $0\to0:J=0,K=X$；$0\to1:J=1,K=X$；$1\to0:J=X,K=1$；$1\to1:J=X,K=0$ | 由现态、次态填 $J$、$K$ 两列 |
| D 触发器激励 | $D=Q^+$ | 用 D 触发器设计，次态直接是 D |
| 级联总模 | $M=M_1M_2\cdots M_k$，$f_{\text{out}}=f_{\text{in}}/M$ | 多片满模级联的分频比 |
| 截断预置值 | $P=2^n-N$ | 满模 $2^n$ 的计数器搭模 $N$，回卷时置入 $P$ |
| 状态译码与终端计数 | 状态 6：$Q_2Q_1\overline{Q_0}$；74HC163 的 TC 在 1111（15）有效 | 产生处于某状态的信号；作下一级使能或装载条件 |

### 11　存储器与逻辑阵列
| 主题 | 公式 | 何时用 |
|---|---|---|
| 阵列几何 | 深度 $\text{depth}=2^N$，地址位数 $N=\log_2(\text{depth})$，字长 / 数据线数 $M=\text{width}$ | $N$ 位地址经译码产生 $2^N$ 根字线、$2^N$ 个字 |
| 容量与换算 | $C=2^N\times M$ bit；$C_{\text{B}}=C/8$，$C_{\text{KB}}=C_{\text{B}}/1024$ | 已知地址位数与字长求总位数并换算字节 / KB |
| 容量例（※） | 1K×8：$1024\times8=8192$ bit $=1$ KB，$N=10$；4M×32：$2^{22}\times32=2^{27}$ bit $=16$ MB，$N=22$ | 快速核对容量与地址位数 |
| 位扩展 | $k$ 片 $2^N\times m\to2^N\times km$ | 共用地址、CS、R/W，数据线分位段，增加字长 |
| 字扩展 | $k$ 片 $2^N\times M\to(k2^N)\times M$；地址位 $N+\log_2k$（$k=2^p$） | 低位地址共用，高位地址译码片选，增加字数 |
| ROM 实现逻辑 | $N$ 输入、$M$ 输出 $\to2^N\times M$ bit | 每个输入组合一行，每个输出一列 |
| LUT 规模 | $N$ 输入单输出 $\to2^N\times1$ bit；4 输入 $\to16$ bit | 查表实现组合逻辑 |
| 点阵规则 | 有点 $\Rightarrow1$，无点 $\Rightarrow0$；$f=\sum_{i\in S}m_i$，$S$ 为有点的行号集合 | 画或读 ROM 点阵；按列反推标准 SOP |
| PLA 规模 | $M$ 输入、$N$ 乘积项、$P$ 输出 $\to M\times N\times P$ | 数输入、乘积项与输出 |

## 三、四类题型的答题骨架

### 3.1　数制与补码（命题、转换与运算）
1. **定约定**：圈出位宽 $N$、原进制与目标形式，确认编码（无符号 / 原码 / 反码 / 补码、$Ua.b$ / $Qa.b$、IEEE 754 单精度），先定正负与小数点位置。
2. **换基**：整数除基取余、从下往上读；小数乘基取整、从上往下读；二、八、十六进制按小数点两侧每 3 位或 4 位分组。
3. **补码运算**：取负 = 逐位取反加 1；减法改为 $A+\overline{B}+1$；符号位一起参加运算，最高位向外的进位丢弃；用「两同号数相加得异号」判溢出。
4. **编码题按序执行**：IEEE 754 按「转二进制 → 规格化 → $E_{\text{stored}}=E_{\text{true}}+127$ → $F$ 补足 23 位 → 拼字段」；BCD 逐组相加，组和 $>9$ 或该组有进位则加 $0110_2$；Gray 从 MSB 起与相邻二进制位异或；CRC 在 GF(2) 上做模 2 长除。
5. **回代检验**：按权展开或用十进制重算；溢出看真值是否越出 $[-2^{N-1},2^{N-1}-1]$；BCD 查每组是否为合法码字；IEEE 把字段拆回来重算；CRC 余数应为 0，奇偶校验重数 1 的个数。

### 3.2　化简与 K-map（标准式、最小化与通用门）
1. **定目标与论域**：最简 SOP 还是最简 POS？是否限定使用布尔代数或只用 NAND / NOR？列出输入变量与输出的 1、0、X。
2. **建表填图**：按二进制顺序列全 $2^n$ 行真值表；K-map 按 Gray 序填 1、0、X；1 行写最小项得标准 SOP $\sum m_i$，0 行写最大项得标准 POS $\prod M_i$。
3. **圈组**：SOP 圈 1、POS 圈 0；只圈 $2^k$ 格横竖矩形，上下、左右、四角可卷边；先圈大圈，X 只在能扩大合法圈时当作对应值。
4. **读项**：SOP 中恒 1 保留原变量、恒 0 取补；POS 中恒 0 保留原变量、恒 1 取补；SOP 的圈间用 OR，POS 的圈间用 AND。
5. **代数与转换**：代数题每一步在等号旁注规则名（DeMorgan、Rule 10 / 11 / 12 等）；SOP→NAND-NAND、POS→NOR-NOR，用双重否定与气泡推移核对。
6. **回代查最简**：取样若干组输入验证等价，核对每个确定的 1（POS 为 0）都被覆盖、没有冗余圈、项数与每项文字数尽量少。

### 3.3　组合构件（加法器、比较器、译码器、MUX 与时序）
1. **认接口与极性**：标出 MSB / LSB、低有效气泡、使能端与级联输入；读芯片先读引脚名与功能表。
2. **写核心式**：半加器 $S=A\oplus B$、$C_{\mathrm{out}}=AB$；全加器 $S=A\oplus B\oplus C_{\mathrm{in}}$、$C_{\mathrm{out}}=AB+(A\oplus B)C_{\mathrm{in}}$；CLA 用 $G_i=A_iB_i$、$P_i=A_i+B_i$、$C_{i+1}=G_i+P_iC_i$ 逐级展开。
3. **比较与查表实现**：比较器从 MSB 扫到 LSB，第一处不等定大小；译码器实现 SOP 时高有效取 1 行送 OR、低有效取 1 行的输出送 NAND；MUX 把输入变量接到选择端，数据端只填 $0,1,X,\overline X$，必要时折叠变量。
4. **查级联与扩展**：位扩展共用地址、片选、读写而数据线分位段；字扩展由高位地址译码产生片选；核对未用输入与使能端是否接有效固定电平。
5. **算延迟与毛刺**：$t_{\mathrm{pd}}$ 取所有输入到输出路径延迟和的最大值，$t_{\mathrm{cd}}$ 取最小值；静态冒险可在卡诺图加共识项，最终以采样时刻的稳定值为准。

### 3.4　时序、FSM 与计数器
1. **认元件与机型**：锁存器看 $EN$ 有效区间（透明跟随、无效保持）；边沿触发器只在有效时钟沿更新；FSM 输出只由现态决定是 Moore，由现态与当前输入共同决定是 Mealy。
2. **列状态与转移**：先设「要记住哪几种历史」，逐个检查每个状态对每种输入都有唯一去向；画状态图，列现态 × 输入 → 次态 / 输出表；Moore 输出另列输出表。
3. **编码、激励与方程**：binary 用 $b=\lceil\log_2N\rceil$ 位、one-hot 用 $b=N$ 位；one-hot 次态每位写进入该状态的所有弧的乘积之和；D 触发器 $D=Q^+$，J-K 触发器查激励表；计数器按模列全循环并处理未用状态。
4. **画电路并回代**：所有触发器共用同一时钟与有效沿；把未用状态编码代回最终方程，检查能回到主循环；截断计数器写出译码 / 装载方程，确认回卷那一拍。
5. **过时序两关**：setup 用最长路径 $T_c\ge t_{pcq}+t_{pd}+t_{setup}$ 与 $f_{\max}=1/T_{c,\min}$；hold 用最短路径 $t_{hold}<t_{ccq}+t_{cd}$，与频率无关；异步行波另算 $t_{p(\text{tot})}=n\,t$。

## 四、十条最容易丢分的地方

1. **补码加减**：最高位向外的进位要丢弃，取负与减法都别漏最后的加 1，溢出只看两同号数相加是否得异号，见 [02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems)。
2. **BCD 与 IEEE 754**：BCD 的 4 位组和 $>9$ 或该组产生进位时加 $0110_2$，IEEE 754 的阶码是无符号偏移值，解码先减 127 且尾数前导 1 隐含，见 [02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems)。
3. **K-map 与极性**：只圈横竖相邻的 $2^k$ 格矩形（四角可卷边、对角不相邻），SOP 圈 1、POS 圈 0，POS 的和项中恒 0 写原变量、恒 1 写补变量，见 [04 布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra)。
4. **译码器与通用门**：高有效译码器选中输出为 1，低有效译码器选中输出为 0、未选为 1，不能把输出直接 OR 合并，实现 SOP 时取 1 行的输出送 NAND，且 SOP→NAND-NAND、POS→NOR-NOR，见 [06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks)。
5. **MUX 数据端**：把变量接到选择端后，数据端只能是 $0,1,X,\overline X$ 四种形式，出现两项相加说明变量没分完或配对错，见 [06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks)。
6. **锁存器与触发器**：$EN=1$ 的整段都透明的是锁存器，只在有效时钟沿采样的是触发器，NOR 型 SR 的 $S=R=1$ 与 NAND 型的 $\overline S=\overline R=0$ 是非法态，而 JK 的 $J=K=1$ 是合法翻转，见 [07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design)。
7. **移位寄存器与反馈计数器**：74HC194 按 $S_1S_0=11$ 并载、$01$ 右移、$10$ 左移、$00$ 保持，PISO 的 $SHIFT/LOAD$ 为 LOW 时并行置数，$n$ 级 Johnson 模数为 $2n$、ring 模数为 $n$ 且要先预置单个 1，见 [08 移位寄存器](/ECE2050-Digital-Logic-and-Systems/essence-08-shift-registers)。
8. **setup / hold**：setup 用最长路径 $t_{pcq}+t_{pd}+t_{setup}$ 与 $T_c$ 比较，hold 用最短路径 $t_{ccq}+t_{cd}$ 与 $t_{hold}$ 比较，hold 违例只能给最短路径加延迟，降频不解决，见 [09 有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm)。
9. **计数器截断与未用态**：用满模 $2^n$ 的计数器搭模 $N$ 时预置值为 $P=2^n-N$，异步清零译码状态 $N$ 且 $N$ 只是瞬态，同步装载等下一个有效沿，未用状态的 X 必须代回确认能回主循环，见 [10 计数器](/ECE2050-Digital-Logic-and-Systems/essence-10-counters)。
10. **存储器容量与片选**：容量先算 $2^N\times M$ bit，再除以 8 换字节、除以 1024 换 KB，未选中芯片输出高阻而 ROM 点阵中的无点表示存 0，见 [11 存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/essence-11-memory-arrays)。

## 五、考前 2 小时路线

| 时段 | 做什么 | 当时产出 |
|---|---|---|
| 0–15 min | 遮住右栏过「一、必记判断 60 条」的 01–04，说不清的回到对应章「易错点」 | 标出 3 条以内不会的判断 |
| 15–40 min | 默写公式墙 01–04：补码取负 / 减法 / 溢出、IEEE 754、DeMorgan 与 Rule 10–12、K-map 圈组；重点区分 SOP 与 POS 极性 | 空白纸上默写核心 12 式 |
| 40–65 min | 公式墙 05–08：加法器 / CLA / 比较器 / 译码器 / MUX、延迟极值、SR / D / JK / T、时序参数、74HC194、Johnson / ring | 默写 $C_{\mathrm{out}}$、$t_{\mathrm{pd}} / t_{\mathrm{cd}}$、74HC194 四模式、$M=2n$ 与 $M=n$ |
| 65–95 min | 公式墙 09–11 与「三、四类题型的答题骨架」：FSM 两输出式与 setup / hold / $f_{\max}$、计数器模 $N$ 与分频、存储器容量 | 每类骨架各默一遍关键词 |
| 95–120 min | 读「四、十条最容易丢分的地方」，限时回看错得最多的 2 条并重算一道对应小题 | 带着 3 条提醒进考场 |

## 六、答卷时间分配

| 题型（对应「三」） | 建议用时 | 先做什么 | 超时怎么办 |
|---|---|---|---|
| 数制与补码 | 15 min | 圈位宽、进制、编码；按权展开或分组，减法先取反加一，IEEE 先规格化再拼字段 | 每小问不超过 3 min，卡住就写公式拿步骤分 |
| 化简与 K-map | 25 min | 先补全真值表（$2^n$ 行），填 K-map 圈组，再做 NAND / NOR 转换 | 代数卡住就退回 K-map 重圈，不空题 |
| 组合构件 | 25 min | 标极性、使能、级联；加法器写和与进位，比较器从 MSB 扫，译码器 / MUX 先定选择端 | 延迟题先写 $t_{\mathrm{pd}}$、$t_{\mathrm{cd}}$ 两式再找路径 |
| 时序、FSM 与计数器 | 40 min | 状态图 → 状态表 → 编码 / 方程 → 激励 → 电路；先写全状态图，再算 setup / hold | 电路简画，状态表和方程优先保分 |
| 检查 | 15 min | 查每张表是否 $2^n$ 行全齐、上划线、低有效气泡、进位丢弃、单位（ps 与 s、bit 与 byte） | 从后往前查，只在确证时改 |

> **时长换算**：上表合计 120 分钟；若卷面为 90 分钟，整体乘以 $0.75$（约 11、19、19、30、11 分钟）。

## 章节目录

1. [00-总览](/ECE2050-Digital-Logic-and-Systems/essence-00-overview)
2. [01-数字系统与逻辑导论](/ECE2050-Digital-Logic-and-Systems/essence-01-introduction)
3. [02-数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems)
4. [03-逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates)
5. [04-布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra)
6. [05-组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design)
7. [06-组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks)
8. [07-时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design)
9. [08-移位寄存器](/ECE2050-Digital-Logic-and-Systems/essence-08-shift-registers)
10. [09-有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm)
11. [10-计数器](/ECE2050-Digital-Logic-and-Systems/essence-10-counters)
12. [11-存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/essence-11-memory-arrays)
13. [99-考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet)（本页）

