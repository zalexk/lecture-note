---
title: 计数器应用与数字钟（Counter Applications）
---

# 14 计数器应用：分频、模 N 与数字钟

> **真题分布**：F2025f Q6（7 分，p7）· HW6 Q2（p2）· F2025s Q6（12 分，p8–p9）· F2026 Q8（12 分，p18–p20）· HW6 Q3（p3）· 共 5 题，期末卷面占 31 分
> **考频**：★★★★★（两张期末卷各出一道 12 分的数字钟大题；F2025f 出 7 分分频题；HW6 整份作业都在练这一章）

> **一句话**：这一章只做三件事——把时钟"变慢"（触发器级联分频）、把模数"改小"（译码终值去装载）、把变慢的时钟一位一位接成进位链（数字钟）。所有题都是这三件事的排列组合。

## 这个课题在考什么

1. **分频是"数 0 的级数"**。一个接成 $T'$ 的 D 触发器（$\overline Q$ 接回 $D$）就是二分频；$n$ 级串起来就是 $2^n$ 分频。题目要么让你画波形，要么直接问"分频 32 要几级"。
2. **模 N 是"掐掉满模的一段"**。十进制计数器（模 10）本身满模；要模 6，就让它数到 5 时被装载（LOAD）回 0。两种掐法：异步清零（译码输出直接清 CLR，有毛刺、状态非瞬态）、同步装载（译码驱动 $\overline{LOAD}$，下一个时钟沿才生效，无毛刺）。**卷面写 "LOAD is synchronous / asynchronous" 就是在指定用哪种**。
3. **数字钟是进位链 + 两处非十进制**。秒/分是模 60（个位模 10 × 十位模 6），小时是模 12 或模 24。进位信号由"低位到终值"产生：$TC$ 在计数器处于序列最后一个状态时为高。
4. **评分点**：(1) 分频题按"每个跳变沿"给分；(2) 可逆计数器题按"每一拍的状态"给分；(3) 数字钟题按"每个 BCD 位 + 每个使能/装载信号"给分。漏一个信号就掉一档。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| 给方波 + 一串 D 触发器，画各级波形 | 指出每级在哪个沿翻转、频率和占空比 | 4–7 分 |
| "分频 N 需几个触发器" | $n=\lceil \log_2 N\rceil$（$N=2^n$ 时取等号） | 2–3 分 |
| BCD 可逆计数器 + LOAD/EN/DOWN 规则，画 4 位波形 | 逐拍按优先级规则推下一状态 | 6–8 分 |
| 数字钟框图 + "某时刻各 BCD 位的 Q 与 LOAD 是多少" | 把显示拆成 BCD，按译码条件判 LOAD | 3–4 分 |
| "用十进制计数器模块 + 门搭模 N 计数器" | 写清装载值、译码式、TC 来源 | 4–6 分 |
| 给进位链文字规则，求使能/装载表达式并填表 | 布尔式 + 逐行代入 | 6–8 分 |

## 必备知识

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | $T'$ 触发器（二分频） | $D=\overline Q$，每个**有效时钟沿**翻转一次；输出频率 $f_{out}=f_{in}/2$，占空比 50% | F2025f Q6 画 $Q_A$/$Q_B$/$f_{out}$ |
| 2 | 级联分频比 | $n$ 级 D 触发器串接：$f_{out}=f_{in}/2^n$；反过来 $n=\log_2(f_{in}/f_{out})$ | F2025f Q6(2) 分频 32 → 5 级 |
| 3 | 计数器的终值/终端计数（terminal count, $TC$） | $TC$ 在计数器处于序列**最后一个状态**时为高（模 10 计数器在 9、模 6 在 5、模 60 在 59） | 用来使能下一级、或译码去装载 |
| 4 | 同步装载 vs 异步装载 | 同步：$\overline{LOAD}$ 有效后要等**下一个时钟沿**才装；异步：$\overline{LOAD}$ 一变低，输出**立即**变成 $D_3D_2D_1D_0$ | F2026 Q8 明说 synchronous；F2025s Q6 明说 asynchronous |
| 5 | 模 $N$ 的两种实现 | 同步装载法：译码状态 $N-1$（即最后一个状态）→ $\overline{LOAD}$，$D=0000$；异步清零法：译码状态 $N$ → 清 0（有瞬态毛刺） | F2026 Q8(1) 模 6 → 译码 5 |
| 6 | 使用计数器自身 $TC$ 做下一级使能 | 个位（低位）的 $TC$ 接十位（高位）的 $EN$：低位到终值时，高位下一沿才 +1 | F2026 Q8(2) 模 60、F2025s Q6 时/分/秒链 |
| 7 | 模 6 计数器 = 0–5 | 状态 5 = $0101$（$Q_2=1,Q_0=1$），所以译码式 $Q_2Q_0$ 即可（$Q_1$ 不必进与门，序列保证不会出现 7） | F2026 Q8(1) 的 NAND 门只接两根线 |
| 8 | 模 60 = 模 10 × 模 6 | 个位十进制（0–9 自然回卷）、十位模 6（0–5）；总 $TC$ = 十位到终值 **且** 个位到终值 | F2025s Q6 秒/分、F2026 Q8(2) |
| 9 | 模 12 小时（本课程 12 小时制） | 个位 BCD 计数器 + 十位 J-K 触发器；小时使能 $EH=TS\cdot TM$（分、秒都到 59） | F2025s Q6(1)、F2026 Q8(3) |
| 10 | 模 24 小时 | 个位、十位都是十进制计数器；22→23 正常加，23:59:59 的下一拍译码"24"装载 00 | F2025s Q6(2)(3)、HW6 Q3 |
| 11 | 计数器的优先级 | 一般 $\overline{LOAD}$ 优先级最高，其次 $EN$（不使能就保持），最后才看 $DOWN$（方向）——不同芯片顺序不同，**以题面给的规则为准** | HW6 Q2 逐拍判断 |
| 12 | "某时刻各输入的 Q / LOAD 值" | 例：23:59:59 → 小时显示 23 → 十位 $Q_3Q_2Q_1Q_0=0010$、个位 $=0011$；装载发生在"下一拍变成 24"的瞬间，所以此刻 $\overline{LOAD}=1$（未装载） | F2025s Q6(3) 表格 |

三个最容易混的概念：**使能（EN）不是时钟**——$EN=1$ 只表示"这个沿允许计数"，时钟仍然共用一根；**$TC$ 不是一个共用的"进位线"**，每个计数器各有一根，接法决定谁在什么时候 +1；**12 小时制有两种写法，看题面给的装载方式**：异步检测 12 并装 00 时显示 00–11（12 只是一瞬间，F2025s 原设计）；若要求计数范围 1–12（F2026 Q8(3)），就要用同步装载，检测 12 时装 0001 并把十位清 0。改 24 小时制就是继续数到 23 再检测 24 装载。

## 一条通式与一张归纳表

看到"计数器 / 分频 / 数字钟"题，固定走这六步：

1. **认出器件**：D 触发器（$D=\overline Q$ → 分频）、BCD 十进制计数器（模 10）、可逆计数器（有 $DOWN$）、门控装载的模 N 计数器。
2. **定模数**：$N$ 已知就写 $N-1$ 的二进制 → 这就是译码状态；$N=2^n$ 时不需要装载，直接串触发器。
3. **定装载/清零方式**：题面写 synchronous 就"译码 → $\overline{LOAD}$ 接下一个沿生效"；写 asynchronous 就"译码 → 立即变"（注意毛刺与瞬态显示）。
4. **定进位链**：低位 $TC$ → 高位 $EN$，逐级往上；最后一级的再进位就是整个模块的 $TC$。
5. **列状态表 / 波形表**：每个时钟沿一行，写"沿前的输入 → 沿后的状态"，不要跳拍。
6. **回读题目问什么**：波形题只画到指定拍；读值题只填表；设计题要画出模块 + 门 + 装载数据。

| 看到什么 | 用哪条 | 跳到 |
|---|---|---|
| 给 $f_{in}$ + 一串 DFF，要画 $Q_A/Q_B/f_{out}$，或问"分频 N 需几个 DFF" | 通则 1、2 | 题型 14.1 |
| 给 BCD 可逆计数器 + LOAD/EN/DOWN 文字规则 + 编号时钟沿 | 通则 6（逐拍） | 题型 14.2 |
| 数字钟框图，问"去掉某个门还工作吗 / 改成 24 小时制 / 某时刻的 Q 与 LOAD" | 通则 3、4 | 题型 14.3 |
| "用同步装载的十进制计数器模块搭模 6 / 模 60 / 模 12" | 通则 2、3 | 题型 14.4 |
| 给使能/终值文字定义，求 $ET$、$LH$ 表达式并填表 | 通则 3、6 | 题型 14.5 |

## 题型 14.1 按 D 触发器级联画分频波形（求各触发器输出频率、数分频级数）

### 识别特征

- 卷面给一个方波输入 $f_{in}$，后面串着若干个 D 触发器，每个触发器的 $D$ 端接回自己的 $\overline Q$。
- 问法一：**"Complete the timing diagram ... showing $Q_A$, $Q_B$ and $f_{out}$ (which are initially LOW)"**——要你逐级补全波形。
- 问法二：**"How many DFFs are required to divide a frequency by $N$?"**——要你用 $2^n$ 算级数。
- 题干出现 8 kHz square wave、divide by 32、initially LOW，而图里只有触发器级联（没有 EN、LOAD、门）→ 直接跳到本节。

### 原题

> **来源**：F2025f Q6（4 分 + 3 分 = 7 分）· PDF p7

**6. (7 points)** As shown in the below circuit, an 8 kHZ square wave input is applied to the clock input of D Flip Flop (DFF) A:

**(1) (4 points)** Complete the timing diagram below by showing the QA, QB and fout (which are initially LOW);

**(2) (3 points)** How many DFFs are required to divide a frequency by 32?

![图 14-1 F2025f Q6 的触发器级联电路](img/ch14-f2025f-q6-circuit.png)

*图 14-1：三个 D 触发器 A、B、C 级联。每个触发器右下角的小圆圈是 $\overline Q$ 输出，它被接回自己的 $D$ 端，所以每一级都是"来一个时钟沿就翻转一次"的 $T'$ 触发器；$f_{out}$ 直接取自 $Q_C$。*

![图 14-2 F2025f Q6 的答题用波形图（只有 $f_{in}$）](img/ch14-f2025f-q6-timing.png)

*图 14-2：卷面给出的横格图，只画了 $f_{in}$ 这一条方波，下面三条 $Q_A$、$Q_B$、$f_{out}$ 留给考生补。*

![图 14-2b 官方解答给出的分段波形](img/ch14-f2025f-q6-solution.png)

*图 14-2b：官方答案附的波形，与本节的逐沿电平表一致——每来一个上升沿，下一级翻转一次；$f_{out}=Q_C$ 是 $f_{in}$ 的 1/8。*

### 官方答案

**(1)** 设 $f_{in}$ 的周期为 $T$。

- $Q_A$ toggles at every rising edge of $f_{in}$: $f_{Q_A}=f_{in}/2=4\ \text{kHz}$, duty cycle 50%.
- $Q_B$ toggles at every rising edge of $Q_A$: $f_{Q_B}=f_{in}/4=2\ \text{kHz}$, duty cycle 50%.
- $f_{out}=Q_C$ toggles at every rising edge of $Q_B$: $f_{out}=f_{in}/8=1\ \text{kHz}$, duty cycle 50%.

各编号上升沿之后的三级电平（H = 高，L = 低）：

| 区间 | 初态 | 沿 1 后 | 沿 2 后 | 沿 3 后 | 沿 4 后 | 沿 5 后 | 沿 6 后 | 沿 7 后 | 沿 8 后 |
|---|---|---|---|---|---|---|---|---|---|
| $Q_A$ | L | H | L | H | L | H | L | H | L |
| $Q_B$ | L | H | H | L | L | H | H | L | L |
| $f_{out}$ | L | H | H | H | H | L | L | L | L |

**(2)** Five.

> 原卷 p7 的 (1) 只印了一张很小的答案波形图，扫描分辨率不足以逐点核对；上面的电平表是按电路规则重推的，已用 Python 逐沿模拟验证（见「答案复盘」）。

### 解题步骤

1. **认接法**：每个 DFF 的 $D$ 端接自己的 $\overline Q$（图上是右下角圆圈引出线回接左上角 $D$）→ 每级都是 $T'$，每个**有效时钟沿**翻转一次。
2. **写时钟关系**：A 的时钟 = $f_{in}$；B 的时钟 = $Q_A$；C 的时钟 = $Q_B$。注意时钟端没有小圆圈 → 上升沿触发。
3. **沿 → 状态表**：初始 $Q_A=Q_B=Q_C=0$；每个 $f_{in}$ 上升沿让 A 翻转；A 由 0→1 的那个沿同时让 B 翻转；B 由 0→1 的沿同时让 C 翻转（忽略传播延迟）。
4. **画波形**：$Q_A$ 每沿翻一次，$Q_B$ 每两沿翻一次，$f_{out}$ 每四沿翻一次；三者的高电平都恰好占半个周期。
5. **第二问**：$2^n=32\Rightarrow n=5$（$2^4=16<32<2^5$，所以是 5 个而不是 4 个或 6 个）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $Q_A$ 在 $f_{in}$ 每个上升沿翻转 | $D=\overline Q$ 的 $T'$ 触发器：每个有效沿翻转一次 | 若 $D=Q$ 会永远保持；若 $D$ 接常数 0/1 则只在第一个沿变一次，都成不了分频 |
| $Q_B$ 的时钟接 $Q_A$ 而不是 $f_{in}$ | 分频靠"上一级输出当时钟"，下一级只看到一半频率 | 若 $Q_B$ 也接 $f_{in}$，B 与 A 同频同相，等于白接一级 |
| $f_{out}=Q_C$ | 图上 $f_{out}$ 从 $Q_C$ 直接引出 | 若取 $\overline Q_C$：频率仍是 1 kHz，但波形整体反相（起始为高） |
| 沿 1 时 A、B、C 同时翻转 | 忽略传播延迟的常规约定，同一沿上多级一起动作 | 若画成逐级延迟，$Q_B$ 会晚于 $Q_A$ 跳变，占空比就不再是 50% |
| Five | $2^n\ge 32\Rightarrow n=5$ | 4 级只有 16 分频，6 级是 64 分频 |

已用 Python 模拟 3 级 $T'$ 触发器跑 8 个 $f_{in}$ 上升沿：状态依次为 `000, 111, 011, 101, 001, 110, 010, 100, 000`，第 8 沿回到全 0，周期正好 8 个 $f_{in}$ 周期；$\log_2 32=5$ 与官方 "Five" 一致。

### 易错点

- **错法**：初态 LOW 就以为第 1 沿不翻转 → **为什么错**：初始电平和"这一沿要不要翻"无关，$T'$ 触发器每个有效沿都翻 → **正确做法**：初态 LOW 只决定起点，第 1 沿照样 0→1。
- **错法**：$Q_B$ 画成与 $Q_A$ 同频 → **为什么错**：B 的时钟是 $Q_A$，它每两个 $f_{in}$ 周期才收到一个上升沿 → **正确做法**：$f_{Q_B}=f_{Q_A}/2$。
- **错法**：分频 32 答 4 个或 6 个 DFF → **为什么错**：$2^4=16$、$2^6=64$ 都不是 32 → **正确做法**：$n=\log_2 32=5$。
- **错法**：把 $f_{out}$ 画成窄脉冲或占空比不是一半 → **为什么错**：$T'$ 级联的每个输出都是方波，高低电平各占半个周期 → **正确做法**：$f_{out}$ 高电平跨 4 个 $f_{in}$ 周期。
- **错法**：不看清时钟端有没有小圆圈 → **为什么错**：小圆圈表示下降沿触发，所有波形会相位反过来 → **正确做法**：本卷 DFF 时钟端无小圈，按上升沿画。

### 变体

- **换频率**：输入 4 MHz 要得到 250 kHz → 分频比 16 → **4 个 DFF**。
- **问 64**：$2^6=64$ → **6 个 DFF**；问"分频 100"则不能用纯 DFF 级联（只能得到 $2^n$），要用模 100 计数器（见题型 14.4）。
- **跳级接时钟**：若第三级时钟从 $Q_B$ 改接 $Q_A$，则 $f_{out}=f_{in}/4$（B、C 同时翻转），说明级联链不能跳级。
- **取反输出**：若 $f_{out}$ 改取 $\overline Q_C$，频率仍 1 kHz，但波形整体反相（起始为高）。

## 题型 14.2 按规则表逐拍画可逆十进制计数器波形

### 识别特征

- 给一个带 $D_3D_2D_1D_0$（预置）、$\overline{LOAD}$、$EN$、$DOWN$、$CLK$ 的 BCD 十进制计数器符号。
- 题面用编号规则写优先级：**"On each rising clock edge, apply the following rules in order"**，并且每条规则写成 if-else 的口气。
- 要求"从 just before edge 1 画到 just after edge 8"，波形图上已经标好 1–8 的编号上升沿。
- 出现 "wraparound between 0 and 9"、"retain the count"、"load the preset digit" → 直接跳到本节。

### 原题

> **来源**：HW6 Q2 · PDF p2

**Q2** The synchronous up/down decade counter below holds one BCD digit Q3Q2Q1Q0. Its initial count is 8. The four preset inputs hold D3D2D1D0 = 0110 throughout.

On each rising clock edge, apply the following rules in order.

- If LOAD = 0, load the preset digit.
- Otherwise, if EN = 1, retain the count.
- Otherwise, count down if DOWN = 1, and count up if DOWN = 0, with wraparound between 0 and 9.

Draw the four output waveforms Q3, Q2, Q1, Q0 from just before edge 1 to just after edge 8. Align changes with the numbered rising edges and ignore propagation delays.

![图 14-3 HW6 Q2 的输入波形与编号上升沿](img/ch14-hw6-q2-waves.png)

*图 14-3：卷面给的 CLK、LOAD、EN、DOWN 四条输入波形，CLK 上标了 1–8 号上升沿。所有判断都取"编号沿前一刻"的电平，例如沿 5 之前 LOAD 已经变低、EN 已经变高。*

### 官方答案

> 原卷（HW6）未附答案波形，以下为推导答案（已用 Python 逐拍模拟，见「答案复盘」）。

每拍先读"沿前一刻"的 (LOAD, EN, DOWN)，再按上面的 if-else 顺序得下一状态。初值 8（`1000`），预置 6（`0110`）：

| 拍 | 沿前 LOAD | 沿前 EN | 沿前 DOWN | 生效的规则 | 计数（十进制） | $Q_3Q_2Q_1Q_0$ |
|---|---|---|---|---|---|---|
| 初态 | — | — | — | — | 8 | 1 0 0 0 |
| 1 | 1 | 0 | 0 | DOWN=0，＋1 | 9 | 1 0 0 1 |
| 2 | 1 | 0 | 0 | ＋1，9→0 回卷 | 0 | 0 0 0 0 |
| 3 | 1 | 0 | 1 | DOWN=1，－1；0→9 回卷 | 9 | 1 0 0 1 |
| 4 | 1 | 1 | 1 | EN=1，保持 | 9 | 1 0 0 1 |
| 5 | 0 | 1 | 1 | **LOAD=0，装 0110** | 6 | 0 1 1 0 |
| 6 | 1 | 0 | 1 | DOWN=1，－1 | 5 | 0 1 0 1 |
| 7 | 1 | 0 | 0 | DOWN=0，＋1 | 6 | 0 1 1 0 |
| 8 | 1 | 1 | 0 | EN=1，保持 | 6 | 0 1 1 0 |

把上表的"每拍状态"展开成 4 条电平波形（共 9 段：初态～沿 1、沿 1～沿 2、……、沿 8 之后）：

| 区间 | 初态～1 | 1～2 | 2～3 | 3～4 | 4～5 | 5～6 | 6～7 | 7～8 | 8 之后 |
|---|---|---|---|---|---|---|---|---|---|
| 计数 | 8 | 9 | 0 | 9 | 9 | 6 | 5 | 6 | 6 |
| $Q_3$ | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| $Q_2$ | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| $Q_1$ | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 |
| $Q_0$ | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 0 |

画法：横轴按编号沿切成等宽的拍，每拍内电平不变、只在编号沿处跳变；把上表每一行照抄成一条高低电平即可。

### 解题步骤

1. **写常数**：预置 $D_3D_2D_1D_0=0110$ → 十进制 6；初值 8 → `1000`。
2. **量输入**：从波形图读出每个编号沿**前一刻**的三条控制电平，列成"拍 / LOAD / EN / DOWN"三列（不要读沿后的值）。
3. **按优先级判断**：每拍从头执行 if-else：先看 LOAD 是否为 0（是就装 $D_3D_2D_1D_0$）；否则看 EN 是否为 1（是就保持）；否则看 DOWN（1 减、0 加）。
4. **回卷**：BCD 十进制只在 0–9 之间：9 加 1 → 0，0 减 1 → 9；**不会出现 1010–1111**。
5. **同步装载**：题面说 synchronous，装载在**同一个沿**生效（不是等到下一沿），所以沿 5 之后立刻是 6。
6. **转成波形**：把每拍状态拆成 4 位，按拍画电平；两沿之间保持，编号沿处竖直跳变。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 沿 1 → 9，沿 2 → 0 | 规则 3：DOWN=0 时 +1，满 9 回卷 | 不能停在 10：计数器是 BCD，序列只有 0–9 |
| 沿 3 → 9 | 规则 3：DOWN=1 时 −1，0 减 1 回卷到 9 | 回卷方向由 DOWN 决定，不是永远向上 |
| 沿 4 保持 9 | 规则 2 排在规则 3 前面：EN=1 优先于方向 | 若先看 DOWN，会写成 9−1=8——错一拍，后面全错 |
| 沿 5 → 6 | 规则 1 排最前：LOAD=0 时哪怕 EN=1、DOWN=1 也照样装载 | 若先看 EN（=1）会保持 9；若先看 DOWN 会 8 |
| 沿 8 保持 6 | 规则 2：EN=1 优先于规则 3 | 若按 DOWN=0 加 1，会得 7 |
| 9 段等宽 | 题面 "from just before edge 1 to just after edge 8" | 每拍一格；不能把跳变画在两沿中间 |

已用 Python 按同一 if-else 顺序逐拍模拟 8 个沿：状态序列 `8, 9, 0, 9, 9, 6, 5, 6, 6`，与上表逐项一致，且每拍 $Q_3Q_2Q_1Q_0$ 都是合法 BCD 码。

### 易错点

- **错法**：沿 4 看到 DOWN=1 就写 9−1=8 → **为什么错**：EN=1 的规则排在 DOWN 之前，先命中就保持 → **正确做法**：沿 4 保持 9。
- **错法**：沿 5 看到 EN=1 就保持 → **为什么错**：LOAD=0 优先级最高，EN 和 DOWN 都被忽略 → **正确做法**：沿 5 装 6。
- **错法**：0−1 写成 −1 或 15 → **为什么错**：这是 BCD 十进制计数器，只有 0–9 → **正确做法**：0 减 1 回卷到 9。
- **错法**：把 LOAD 当高有效 → **为什么错**：题面写 "If LOAD = 0, load"，LOAD 是**低有效** → **正确做法**：沿 5 的 LOAD 低电平才表示装载。
- **错法**：把"just before edge 1"当成"沿 1 之后"→ **为什么错**：波形整体晚一拍，8 段变 9 段对不上 → **正确做法**：初态放在沿 1 左边那一格。

### 变体

- **换预置**：若 $D_3D_2D_1D_0=1000$（预置 8），沿 5 装回 8 而不是 6，序列变成 `8,9,0,9,9,8,7,8,8`。
- **换沿 4 的 EN**：若沿 4 的 EN=0（其余不变），沿 4 由保持变 9−1=8，之后沿 5 仍装 6，序列 `8,9,0,9,8,6,5,6,6`。
- **换规则顺序**：若题面把 EN 规则放最前（EN 优先于 LOAD），沿 5 会因 EN=1 保持 9，装载被忽略——**规则顺序就是答案**，不能套用别的芯片习惯。
- **换成 4 位二进制计数器**（模 16、不回卷 0–9）：9＋1 = 10（`1010`），会出现 $Q_3=Q_1=1$ 的组合，波形与 BCD 版不同。

## 题型 14.3 数字钟：读值、"去掉一个门还能不能工作"、12→24 小时制改造

### 识别特征

- 卷面给一整张数字钟逻辑图：60 Hz ac → wave-shaping → 分频 → 秒 / 分 / 时三级，$EN$、$TC$ 一路级联，小时级含一个 FF 和两个译码门。
- 三个固定问法（常各占 3–6 分）：**"If the inverter INV2 is removed, can the remaining design work properly? Elaborate."**、**"Change the hours counter from a 12-hour to a 24-hour timing method."**、**"Assuming the clock shows 23:59:59, what are the values of $Q_3Q_2Q_1Q_0$ and LOAD?"**
- 题干出现 "TC stands for terminal count"、"CTR DIV 10"、"LOAD is asynchronous"、"12-hour timing method" → 跳到本节。

### 原题

> **来源**：F2025s Q6（3 + 6 + 3 = 12 分）· PDF p8–p9

**6. (12 points)** The design of a digital clock is shown below, where TC stands for terminal count. TC outputs HIGH when the counter is in the last state of its sequence.

**(1) (3 points)** The hours counter is implemented as follows. The module "CTR DIV 10" input LOAD is asynchronous.

If the inverter labeled as "INV2" is removed, i.e., the NAND gate G1 output is directly connected with J, can the remaining design of the hours counter work properly? Elaborate on your answer.

**(2) (6 points)** Change the hours counter implementation from a 12-hour timing method to a 24-hour timing method by using CTR DIV 10 modules and other necessary logic gates.

**(3) (3 points)** Based on your design in (2), assuming that the clock shows "23:59:59", what are the values for the following inputs before the TC input of the units-of-hours turns HIGH.

| units-of-hours Input | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ | LOAD |
|---|---|---|---|---|---|
| Value | | | | | |
| **tens-of-hours Input** | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ | LOAD |
| Value | | | | | |

![图 14-4 F2025s Q6 的数字钟总框图](img/ch14-f2025s-q6-clock.png)

*图 14-4：整台时钟。60 Hz ac 经整形得到 60 Hz 方波，再用 "CTR DIV 6 与 CTR DIV 10" 组成的 divide-by-60 逐级得到 1 Hz；秒、分、时三级靠 $TC\to EN$ 串联，$TC$ 只在计数器处于序列最后一格时为高。*

![图 14-5 小时计数器细节（INV1、INV2、G1、G2）](img/ch14-f2025s-q6-hours.png)

*图 14-5：小时级细节。左下 CTR DIV 10 存"小时个位"（$Q_3Q_2Q_1Q_0$ 送七段数码，$\overline{LOAD}$ 低有效异步装载 0000，$EN$ 接前级来的小时使能 $TC$）；右侧 J-K 触发器存"小时十位"；$G_1$ 译码"个位 = 9"（$Q_3Q_0$），经 INV2 反相后驱动 $J$；$G_2$ 译码"12"（十位 $Q$ 与个位 $Q_1$），驱动 $K$ 与个位的 $\overline{LOAD}$；INV1 把小时使能反相后驱动 FF 的时钟。*

### 官方答案

**(1) cannot work properly.** With INV2 removed the NAND gate $G_1$ output is connected directly to $J$, i.e.

去掉 INV2 后只有一个变化：$J$ 的极性反了——原来 $J=0$ 当"个位 = 9"，现在 $J=1$ 当"个位 = 9"（即 $J$ 变成"译码 9"经 INV2 之前的那一版逻辑电平）。

The tens-of-hours flip-flop is clocked through INV1 by the hour enable, so it samples $J$ right after the units digit has been updated. As soon as the units digit is 9 the new $J$ is 1 and the tens digit is set one hour too early: the clock may display **"19"** instead of "09", i.e. the hours advance too fast.

**(2)** 24 小时制的官方电路：

![图 14-6 F2025s Q6(2) 的官方 24 小时制解答电路](img/ch14-f2025s-q6-24h.png)

*图 14-6：官方解答。两个 CTR DIV 10 分别存小时个位和十位，$D_3D_2D_1D_0=0000$；个位的 $EN$ 接小时使能、十位的 $EN$ 接个位的 $TC$；一个与门（输出即 $\overline{LOAD}$）同时接到两个计数器的 LOAD。*

用文字写清楚（考试按这个写）：

- Units-of-hours: CTR DIV 10, $D_3D_2D_1D_0=0000$, $EN=EH$ (hour-enable from the minutes' $TC$), $\overline{LOAD}=\text{NAND}$ of the decode-24.
- Tens-of-hours: CTR DIV 10, $D_3D_2D_1D_0=0000$, $EN=$ the units-of-hours $TC$ (high when the units digit is 9), same $\overline{LOAD}$.
- $\overline{LOAD}=\overline{Q_{\text{tens},1}\cdot Q_{\text{units},2}}$：24 的 BCD 是 0010 0100 → 十位 $Q_1=1$、个位 $Q_2=1$。

Display sequence: 00:00:00 → 23:59:59 → (24 瞬时) → 00:00:00.

**(3)**

| units-of-hours Input | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ | LOAD |
|---|---|---|---|---|---|
| Value | 0 | 0 | 1 | 1 | 1 |
| **tens-of-hours Input** | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ | LOAD |
| Value | 0 | 0 | 1 | 0 | 1 |

### 解题步骤

**(1) 判断"去掉某个元件还能不能工作"：**

1. **定位元件在哪条路径上**：INV2 在 $G_1$（译码 9）到 $J$ 之间；INV1 在小时使能到 FF 时钟之间。
2. **写出原来的逻辑式**：$J=\overline{Q_3Q_0}$（NAND 输出，即"个位不是 9"）；$K=Q_{\text{tens}}\cdot Q_1$（译码 12）。
3. **写出改动后的逻辑式**：去掉 INV2 → $J=Q_3Q_0$（个位是 9 就为 1）。
4. **问一句"什么时候它会被采样"**：FF 的时钟来自 INV1 反相后的小时使能 → 在个位已经变成 9 之后才采样 → 于是个位一到 9，十位就被置 1 → 本应 09 的时刻显示 **19**。
5. **结论必须落到现象**：cannot work properly + 具体错误显示 19（只写"少了反相器"不给分）。

**(2) 12 小时制改 24 小时制：**

1. **先看懂 12 小时制的规则**：数到 11 之后，译码"12"拉低 $\overline{LOAD}$ 把两位清 0（异步，所以 12 只是一瞬），显示循环 00→11。
2. **24 小时制要数到 23**：只要能正确数 00–23、并在"24"时装载 0000 即可；两位都是 BCD 十进制计数器。
3. **接进位链**：个位 $EN=EH$（每小时 +1），十位 $EN=$ 个位 $TC$（个位到 9 才进位）。
4. **写译码**：24 的 BCD 是 0010 0100 → 十位 $Q_1$ 与个位 $Q_2$ 同时为 1 → $\overline{LOAD}=\overline{Q_{\text{tens},1}Q_{\text{units},2}}$（一个 NAND 门，输出同时接两个 LOAD）。
5. **说明循环**：00…23，23:59:59 的下一个沿个位 3→4 出现 24，$\overline{LOAD}$ 立即变低装 00，于是显示 00:00:00。

**(3) 读 23:59:59 的各输入值：**

1. **拆 BCD**：小时 = 23 → 十位 `0010`、个位 `0011`。
2. **判 LOAD**：LOAD 由译码 **24** 产生；此刻是 23，还没到 24 → 两位 $\overline{LOAD}$ 都是 1（不装载）。
3. **说明下一秒**：下一拍个位 3→4 → 十位 `0010`、个位 `0100` = 24 → 译码命中 → 装 00。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| (1) cannot work properly；may display "19" | 译码 9 + INV2 让 $J$ 只在"个位不是 9"时为 1，配合反沿时钟在 9→0 后才置位 | 若 $J$ 改成裸的译码 9，个位一到 9 就置位 → 提前一小时显示 19 |
| (1) 必须写 "Elaborate" 的解释 | 3 分里解释占主要分值 | 只写结论不解释，最多拿 1 分 |
| (2) 两个 CTR DIV 10，$D=0000$ | 小时是两位 BCD，0–23；装载值就是 00 | 不能用 DIV 6：小时十位要数到 2 且个位 0–9 全用，标准解法是"两个十进制 + 译码 24" |
| (2) 个位 $EN=EH$，十位 $EN=$个位 $TC$ | 进位链：低位到终值（9）才允许高位 +1 | 若十位也接 $EH$，个位和十位每拍同时 +1 → 显示 00,11,22,… |
| (2) $\overline{LOAD}=\overline{Q_{\text{tens},1}Q_{\text{units},2}}$ | 24 的 BCD = 0010 0100 | 不能译码 23：23 是正常显示，一出现就被清掉，时钟永远到不了 23:59:59 之后的状态 |
| (3) 值 0011 / 0010，LOAD 都为 1 | LOAD 是"译码 24"的输出，23:59:59 时尚未命中 | 不能因为"马上要清零"就填 0——清零发生在下一拍出现 24 的瞬间 |

已用 Python 逐秒模拟整条 24 小时链（86401 秒）：小时显示始终等于 $\lfloor t/3600\rfloor$，循环 00→23，23:59:59 时两位 LOAD 都是 1，下一秒经瞬时 24 回到 00:00:00，共 86400 秒一周期。

### 易错点

- **错法**：(1) 看图"线还通"就答 can work properly → **为什么错**：功能正确不等于连线不通；此题考的是时序后果 → **正确做法**：答 cannot，并给出会显示 19。
- **错法**：(1) 解释只说"少了一个反相器，逻辑变了" → **为什么错**：没有落到"FF 什么时候采样 $J$" → **正确做法**：写清"个位一到 9 十位就提前置 1 → 显示 19"。
- **错法**：(2) 把 12 小时制图里的译码门原样保留、只把 $G_2$ 的输入改一改 → **为什么错**：12 小时制的译码目标是 12，24 小时制必须译码 24（24 不在显示范围内，所以只能用异步装载"抓一瞬"）→ **正确做法**：重新写 $G$：$Q_{\text{tens},1}\cdot Q_{\text{units},2}$。
- **错法**：(2) 让十位直接由 $EH$ 使能 → **为什么错**：小时十位应只在个位到 9 时进位 → **正确做法**：十位 $EN=$ 个位 $TC$（$TU$）。
- **错法**：(3) 填 LOAD=0 → **为什么错**：LOAD 由译码 24 产生，23:59:59 还没到 24 → **正确做法**：LOAD=1。

### 变体

- **(1) 若改问"去掉 INV1 会怎样"**：FF 时钟从反沿变正沿，在小时使能上升沿（个位还是 9、$J=0$）就采样，十位永远置不上 1 → 小时只在 00–09 之间循环，10、11 永不出现。这也是原设计中 INV1 存在的理由。
- **(2) 若要求"小时显示 1–12"而不是 00–11**：装载数据改为 0001，并把译码条件改成"13"；这就是 F2026 Q8(3) 的做法，见题型 14.4。
- **(2) 若装载改为同步**：译码到 24 后要等下一个沿才装，显示屏上会看到 "24" 停留一拍；本题模块 LOAD 是异步的，24 只出现一瞬间。
- **(3) 若问 12:59:59**（12 小时制）：小时十位 = 1，个位 = 2，译码 12 已命中 → $\overline{LOAD}=0$，下一拍两位清 00。

## 题型 14.4 用十进制计数器模块搭模 N 计数器（模 6 / 模 60 / 模 12）

### 识别特征

- 给一个 "CTR DIV 10" 模块符号（$D_0$–$D_3$、$Q_0$–$Q_3$、$EN$、$C$、$TC$、$\overline{LOAD}$），并且注明 **"LOAD is a synchronous input"**。
- 要求"用一个 / 两个十进制计数器加逻辑门实现 modulus-6 / modulus-60 / modulus-12"，还常附带一句"$TC$ 要接到下一级的 $EN$"或"output TC is high when it reaches 59"。
- 若是模 12 的小时计数器，会写 **"counting range is from 1 to 12"**，并给"一个十进制计数器 + 一个触发器"。
- 看到 decade counter → 十进制模块、modulus-N、synchronous LOAD、"reaches 59" → 跳到本节。

### 原题

> **来源**：F2026 Q8（4 + 4 + 4 = 12 分）· PDF p18–p20

**8. (12 points)** A simplified logic diagram for a 12-hour digital clock is as shown below, where TC stands for terminal count. TC outputs HIGH when the counter is in the last state of its sequence.

**(1) (4 points)** Use one decade counter (LOAD is a synchronous input) as shown below and logic gates to implement a modulus-6 counter (CTR DIV 6). Note that the counter's output TC will be used to connect with the next stage counter's input EN.

**(2) (4 points)** Use two decade counters (LOAD is a synchronous input) as shown above and logic gates to implement a modulus-60 counter, as a Second/Minute counter, where a output TC is high when it reaches 59, otherwise is low.

**(3) (4 points)** Use one decade counters (LOAD is a synchronous input) as shown above, one Flip Flop and logic gates to implement a modulus-12 counter, as a Hour counter. Its counting range is from 1 to 12.

![图 14-7 F2026 Q8 的整钟框图](img/ch14-f2026-q8-block.png)

*图 14-7：原题总框图。60 Hz ac → wave-shaping → 60 Hz；秒、分各是一个 "CTR DIV 6 + CTR DIV 10" 的 divide-by-60，最后得到 1 Hz；小时级是一个 FF + 一个 CTR DIV 10（0–1、0–9）。图中 $TC$ 标签共 5 处，$EN$ 全部来自上一级的 $TC$。*

![图 14-8 F2026 Q8(1)(2)(3) 用的十进制计数器模块符号](img/ch14-f2026-q8-counter-symbol.png)

*图 14-8：题目给的 "$CTR\ DIV\ 10$" 模块：$D_3D_2D_1D_0$ 是并行装载数据，$Q_3Q_2Q_1Q_0$ 是输出，$EN$ 是计数使能，$C$ 是时钟，$TC$ 是终端计数（最后一格为高），$\overline{LOAD}$ 低有效且**同步**（下一个时钟沿才装）。*

### 官方答案

**(1) Modulus-6 counter**

$$\overline{LOAD}=\overline{Q_2Q_0},\qquad D_3D_2D_1D_0=0000,\qquad TC=Q_2Q_0$$

Count sequence: 0, 1, 2, 3, 4, 5, 0, 1, …；TC 在计数为 5 时为高。

![图 14-9 F2026 Q8(1)(2) 的官方解答电路](img/ch14-f2026-q8-solution.png)

*图 14-9：官方解答上（模 6）：一个 CTR DIV 10，$D=0000$，NAND(Q2,Q0) 输出接 $\overline{LOAD}$，该输出再经一个反相器得到 $TC$。下（模 60）：左计数器的 $TC$ 接右计数器的 $EN$，右计数器用同样的 "NAND(Q2,Q0)+反相器" 得到 decode 5，再与左计数器的 $TC$ 相与，得到整个模 60 的 $TC$。*

**(2) Modulus-60 counter**

- Units (个位): 原生 CTR DIV 10，$EN$ 接模块的 $EN$，自然循环 0–9，$TC$ 在 9 时为高。
- Tens (十位): 按 (1) 接成模 6，$D=0000$，$\overline{LOAD}=\overline{Q_2Q_0}$；其 $EN=$ 个位的 $TC$。
- $\overline{LOAD}$ 只作用于十位（个位自然回卷）；整个模块

$$TC_{60}=\big(\text{decode }5\text{ of tens}\big)\cdot\big(TC_{\text{units}}\big)=Q_{t,2}Q_{t,0}\cdot TC_{\text{units}}.$$

Count sequence: 00…59 → 00…；$TC_{60}$ 只在 59 为高。

**(3) Modulus-12 counter, counting range 1 to 12**

![图 14-10 F2026 Q8(3) 的官方解答逻辑图](img/ch14-f2026-q8-mod12.png)

*图 14-10：官方解答（p20）。用一个十进制计数器存"2–9、0–2"的个位，一个 FF 存十位；译码 12 时给个位同步装载 0001、同时把 FF 清 0。*

- Units decade counter: $D_3D_2D_1D_0=0001$, $EN=EH$; $\overline{LOAD}=\overline{\text{decode }12}$.
- One JK flip-flop (tens bit): $J=EH\cdot TU$（$TU$ = 个位到 9）, $K=EH\cdot\text{decode }12$, clocked by CLK.
- decode 12 = (tens $Q$) · (units $Q_1$)，因为 12 = 0001 0010。

Count sequence: 01, 02, …, 09, 10, 11, 12, 01, …；由于 LOAD 是同步的，12 会显示满一小时，下一个沿才装 01 并清十位。

> 原卷 p20 只印了逻辑图、没有文字答案；上面的式子是按"译码 12 → 同步装 0001 + 清十位 + 个位 9 时置十位"重推的，序列已用 Python 验证（见「答案复盘」）。若与官方图的接法在细节上（例如把门换成等价的与非/与组合）不同，只要功能是"12 → 01、9 → 10"即给分。

### 解题步骤

**(1) 模 6：**

1. **定最后状态**：模 6 的序列是 0–5，最后一格是 5 = `0101`。
2. **选译码变量**：5 的 $Q_2=1$、$Q_0=1$；序列里不会出现 7（`0111`），所以只用 $Q_2Q_0$ 就够，两根线进一个 NAND。
3. **接 $\overline{LOAD}$**：LOAD 低有效 → $\overline{LOAD}=\overline{Q_2Q_0}$（NAND 输出），数到 5 时拉低。
4. **写装载数据**：$D_3D_2D_1D_0=0000$。
5. **接 $TC$**：题面要求 $TC$ 在最后状态为高、且要接下一级 $EN$ → $TC=Q_2Q_0$（把 NAND 输出再反相一次）。

**(2) 模 60：**

1. **拆成两位**：模 60 = 十位模 6 × 个位模 10（这就是秒、分计数器的标准结构）。
2. **个位**：直接用 CTR DIV 10 的天然 0–9，$EN$ 接模块 $EN$；它的 $TC$（9 时为高）接十位的 $EN$。
3. **十位**：照 (1) 接成模 6：$D=0000$，$\overline{LOAD}=\overline{Q_2Q_0}$。
4. **模块 $TC$**：只在 59 为高 → $TC_{60}=Q_{t,2}Q_{t,0}\cdot TC_{\text{units}}$，用 3 输入与门（或两个二输入与门）实现。
5. **检查回卷**：59 之后个位 9→0 自然回卷、十位在 decode 5 的作用下同步装 0 → 00。

**(3) 模 12（1–12）：**

1. **列序列**：01–09（十位 0，个位 1–9）、10–12（十位 1，个位 0–2），然后回 01。个位的序列是 1,2,…,9,0,1,2，共 12 个状态。
2. **个位计数器**：CTR DIV 10，$D_3D_2D_1D_0=0001$（装载值 1，不是 0），$EN=EH$。
3. **十位 FF**：需要"个位到 9 时置 1（09→10）"和"到 12 时清 0（12→01）"——用一个 JK 触发器：$J=EH\cdot TU$、$K=EH\cdot\text{decode }12$。
4. **译码 12**：十位 $Q$ 与个位 $Q_1$ 同时为 1（12 = `0001 0010`）→ decode12；用 NAND 得到 $\overline{LOAD}$ 接个位 LOAD。
5. **为什么 J/K 要串 $EH$**：FF 每个 1 Hz 沿都被时钟采样，若 $J=TU$ 不串 $EH$，个位停在 9 的整整一小时里 $J$ 都是 1，下一秒就置位 → 显示 19（正是 F2025s Q6(1) 的坑）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| (1) 译码 5，而不是 6 | 同步装载：译码**最后一个状态**，装载要到下一个沿才生效 | 若译码 6，数到 6 才装 → 实际是模 7 |
| (1) NAND 驱动 $\overline{LOAD}$ | LOAD 低有效 | 若用与门直连，数到 5 输出高 = 不装载，极性反了 |
| (1) $TC=Q_2Q_0$ | TC 要求在最后状态为高，且要接下一级 EN | 若把 NAND 输出当 TC，在 0–4 反而为高 |
| (2) 十位 $EN=$ 个位 $TC$ | 进位链：低位到终值才允许高位 +1 | 若十位也接模块 $EN$，两位同时 +1 → 00,11,22,… |
| (2) $TC_{60}=$ decode5 · 个位 $TC$ | 59 = 十位 5 且个位 9 | 若只用十位 decode5，则在 19、29… 也输出高，下一级提前进位 |
| (2) 个位不需要装载逻辑 | 十进制计数器到 9 自然回卷到 0 | 若也给个位加装载，得多一个门，功能不变 |
| (3) 装载 0001 | 显示范围 1–12 | 若装 0000，显示范围是 0–11，不合题意 |
| (3) 同步装载让 12 显示满一小时 | LOAD 同步：下一沿才生效 | 若异步，12 一出现就清成 01，12 显示不出来 |
| (3) $J$、$K$ 都串 $EH$ | FF 每 1 Hz 被时钟，需只在"小时沿"动作 | 不串 $EH$ 会把"个位=9"当成"要进位"，提前一小时 → 19 |

已用 Python 验证：模 6 序列 `0,1,2,3,4,5,0,…`；模 60 模拟 600 拍恰好经过 60 个不同码、59 时 $TC$ 高、59 后回 00；模 12 序列 `1,2,…,12,1,…`（$J$ 在 9→10 的沿为 1，$K$ 与 $\overline{LOAD}$ 在 12→01 的沿生效）。三组都与公式一致。

### 易错点

- **错法**：模 6 译码 `0110`（6）→ **为什么错**：同步装载要译码"最后一个状态"，6 已经是模 7 的最后一格 → **正确做法**：译码 5 = `0101`。
- **错法**：用与门（或直接用 $Q_2Q_0$）驱动 $\overline{LOAD}$ → **为什么错**：LOAD 低有效，数到 5 时需要一个低电平 → **正确做法**：用 NAND，或把 $Q_2Q_0$ 反相。
- **错法**：$TC$ 直接取 NAND 输出 → **为什么错**：NAND 在 0–4 为高、在 5 为低，与"最后一格为高"相反 → **正确做法**：再反相一次。
- **错法**：模 60 的十位 $EN$ 也接模块 $EN$（不接个位 $TC$）→ **为什么错**：个位、十位会同时 +1，序列变成 00,11,22,… → **正确做法**：十位 $EN=$ 个位 $TC$。
- **错法**：模 12 装 0000，或不用 FF、直接让十位跟着个位走 → **为什么错**：显示不出 10–12（10–12 的十位固定为 1）→ **正确做法**：FF 只在 9→10 时置 1、12 时清 0。

### 变体

- **换模数**：模 8 → 译码 7 = $Q_2Q_1Q_0$；模 4 → 译码 3 = $Q_1Q_0$；模 9 → 译码 8 = $Q_3$。公式统一为"$\overline{LOAD}=\overline{\text{decode}(N-1)}$，$D=0000$"。
- **若 LOAD 是异步的**：要译码 $N$（例如模 6 译码 6），状态 $N$ 只出现一瞬间就被清掉——显示上会闪一下。
- **模 60 的另一种接法**：两个计数器都按模 10，另外译码 59 去装载两个 0；功能相同，但多一个译码门，不如"十位模 6"简洁。
- **模 12 的另一接法**：FF 的时钟改接 $EH$（下降沿），则 $J=TU$、$K=\text{decode }12$ 不必再串 $EH$；功能相同，属于同一答案的等价实现。

## 题型 14.5 24 小时钟的进位逻辑（写使能表达式 + 填时刻表）

### 识别特征

- 系统里全是计数器，但题目不让你画电路，而是让你**写进位/使能的布尔表达式**，再**填一张"某时刻 → 各使能信号 → 更新后显示"的表**。
- 给了一串名字很像的信号：$TS$、$TM$（秒、分的终端计数）、$EH$（小时使能）、$TU$（小时个位终端计数）、$ET$（小时十位使能）、$LH$（低有效装载）、$H23$（译码 23）。
- 强调 "sample the same rising edge"、"immediately before the rising edge"、"active-low synchronous load ... takes priority over either enable"。
- 看到 terminal count / enable / load priority / "Display before → Display after" 的表格 → 就是本节。

### 原题

> **来源**：HW6 Q3（10 分）· PDF p3

**Q3** A 24-hour digital clock displays $HH:MM:SS$. All counters sample the same rising edge of a 1 Hz clock. The seconds counter advances on every edge. The minutes counter advances if the seconds count is 59 before the edge. An hour advance is requested if both counts are 59 before the edge. The seconds and minutes counters each wrap from 59 to 00.

![图 14-11 HW6 Q3 的三级计数器框图](img/ch14-hw6-q3-block.png)

*图 14-11：Seconds、Minutes、Hours 三级同步计数器，共用 1 Hz 时钟；$TS$、$TM$、$EH$ 在框之间传递。*

The terminal-count signals $TS$ and $TM$ indicate that the seconds and minutes counts, respectively, equal 59. The hours-enable signal is $EH=TS\cdot TM$. Both hour digits are synchronous decade counters. The units digit has enable $EH$ and terminal-count signal $TU$, which is 1 exactly when the units digit is 9. The tens digit has enable $ET$. Both digits share an active-low synchronous load $LH$ that loads 00 and takes priority over either enable. A decoder produces $H23=1$ exactly when the two hour digits show 23.

**(1)** Give Boolean expressions for $ET$ and $LH$. Assert $ET$ exactly when the units digit is enabled and its terminal-count signal is high. Assert the load exactly when an hour advance is requested while the hour digits show 23.

**(2)** Complete the table. Evaluate all four signals immediately before the rising edge, and give the full display immediately after the counters update.

| Display before | $EH$ | $H23$ | $ET$ | $LH$ | Display after |
|---|---|---|---|---|---|
| 19:59:59 | | | | | |
| 23:58:59 | | | | | |
| 23:59:59 | | | | | |

### 官方答案

**(1)**

$$ET=EH\cdot TU,\qquad LH=\overline{EH\cdot H23}$$

其中 $LH$ 低有效（数到 23 且有时钟进位请求时拉低，装载 00），且优先级高于 $EH$、$ET$。

**(2)**

| Display before | $EH$ | $H23$ | $ET$ | $LH$ | Display after |
|---|---|---|---|---|---|
| 19:59:59 | 1 | 0 | 1 | 1 | 20:00:00 |
| 23:58:59 | 0 | 1 | 0 | 1 | 23:59:00 |
| 23:59:59 | 1 | 1 | 0 | 0 | 00:00:00 |

### 解题步骤

1. **先把"时刻"翻译成信号电平**。秒、分都是 59 时 $TS=TM=1$，所以 $EH=TS\cdot TM=1$ 表示"这一沿小时要 +1"；全钟也只有这种时刻 $EH$ 才是 1。
2. **小时个位什么时候回卷**？个位显示 9 时下一沿回 0，这由 $TU$ 表示。给十位的进位必须**同时**满足"小时要进位"（$EH=1$）和"个位到 9"（$TU=1$），因此
   $$ET=EH\cdot TU.$$
3. **装载要译码 23，并且低有效**。$H23$ 是"两位小时 = 23"的译码输出；装载发生在"小时要进位"且"当前是 23"时，即 $EH\cdot H23=1$；而 $\overline{LOAD}$ 低有效，所以对整体取反：
   $$LH=\overline{EH\cdot H23}.$$
4. **填表：按"沿前"电平算四个信号**。
   - 19:59:59：分秒都是 59 → $EH=1$；小时是 19 不是 23 → $H23=0$；个位 9 → $TU=1$ → $ET=1$；`EH·H23=0` → $LH=1$。此沿秒、分回 00，小时个位 9→0 且十位使能 → 19→20，得 20:00:00。
   - 23:58:59：秒是 59、分是 58（≠59）→ $EH=0$；小时 23 → $H23=1$；个位 8 → $TU=0$ → $ET=0$；`EH·H23=0` → $LH=1$。此沿只有秒 +1（59→00）并带动分钟 58→59，得 23:59:00。
   - 23:59:59：分秒都 59 → $EH=1$；小时 23 → $H23=1$；小时个位 3（≠9）→ $TU=0$ → $ET=0$；`EH·H23=1` → $LH=0$。装载优先级最高 → 小时两位同步装 00；同时秒、分各自回 00，得 00:00:00。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $ET=EH\cdot TU$ | 十位使能 = "小时要进位" ∧ "个位已到 9" | 若只写 $ET=EH$，个位没到 9 时十位也会 +1，比如 19 → 1(9+1)(十位+1) 就错了 |
| $LH=\overline{EH\cdot H23}$ | $LOAD$ 低有效，译码"23 且要进位" | 若写成 $LH=EH\cdot H23$（不取反），数值正好相反：23:59:59 时不装载、其他时刻乱装载 |
| 19:59:59 行 $ET=1$，而 23:59:59 行 $ET=0$ | $ET$ 看的是**小时个位**（19 的个位 9 vs 23 的个位 3） | 若把 $ET$ 当成"任何进位都为 1"，就会把 23:59:59 的 $ET$ 写成 1 |
| 23:59:59 行 $LH=0$ 且 after = 00:00:00 | 装载优先级高于两个使能；装载时秒、分同时回卷 | 若以为"靠 $ET$ 让 23→24 再译码"，会写成 24:00:00，而 24 不是合法显示 |
| 23:58:59 行 $EH=0$，after = 23:59:00 | $EH$ 要求**分和秒都是 59** | 若只看秒是 59 就让小时进位，分钟会丢一拍 |
| 三行 after 的秒都回 00 | 秒计数器每沿必动、59→00 | 若把 23:59:59 的秒写成 60，表就不自洽 |

已用 Python 逐拍模拟：把 86400 秒依次喂给"秒/分/时 + $EH,ET,LH$ 逻辑"，19:59:59、23:58:59、23:59:59 三个时刻的四个信号与 after 显示全部与上表一致；23:59:59 之后是 00:00:00，23:58:59 之后是 23:59:00。

### 易错点

- **错法**：$ET=EH$（漏掉 $TU$）→ **为什么错**：只要小时要进位就不管个位，十位会提前 +1 → **正确做法**：$ET=EH\cdot TU$，只有个位到 9 才允许十位动。
- **错法**：$ET=EH\cdot H23$ → **为什么错**：把"十位使能"和"到 23 清零"混在一起；20:59:59 时 $H23=0$ 就永远进不了 20 → **正确做法**：$ET$ 只看 $EH$ 与 $TU$，与 23 无关。
- **错法**：$LH=EH\cdot H23$（不取反）→ **为什么错**：$LOAD$ 低有效，23:59:59 需要的是低电平 → **正确做法**：整体取反（NAND）。
- **错法**：23:59:59 行写成 $ET=1$，或 after 写成 24:00:00 → **为什么错**：23 的个位是 3，$TU=0$；24 不是合法显示 → **正确做法**：$ET=0$，靠 $LH=0$ 装 00。
- **错法**：23:58:59 行认为小时要进位 → **为什么错**：分钟是 58 不是 59，$EH=0$ → **正确做法**：只有秒 +1、分钟 58→59，after = 23:59:00。

### 变体

- **换成 12 小时制**：把 $H23$ 换成 $H12$（十位为 1 且个位 $Q_1=1$），$EH$ 依旧 $TS\cdot TM$，则 12:59:59 → 01:00:00；输出范围 01–12。
- **$LH$ 若改成高有效**：$LH=EH\cdot H23$，直接与门驱动 LOAD，不再取反；其余不变。
- **若问 19:59:58**：秒不是 59 → $EH=0$，小时不动，after = 19:59:59（只有秒 +1）。
- **若十位的终端计数改由 $ET$ 驱动下一级**：相当于把进位链上移一级，$EH$ 的定义要变成"下一级（日/AM-PM）"，表达式结构不变。
- **若题目不给 $H23$ 而只给两位小时的 $Q$ 输出**：自己写译码 $H23=Q_{t}\cdot Q_{u,1}\cdot Q_{u,0}$（23 = `0010 0011`），再代回 $LH$。
