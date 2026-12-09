---
title: 时序参数与约束（Timing Parameters）
---

# 10 时序参数与约束

> **真题分布**：两套期末卷共 18 分（F2025f Q8(5)(6) 6 分、F2026 Q4(1)(2)(3) 12 分），外加 HW5 Q2(4)(5) 两小问（原卷未标分值）。三套卷共用同一张触发器／门延迟参数表，考的只有三件事：判 Mealy 还是 Moore、用最长路径求最高时钟频率、用最短路径验 hold。
> **考频**：★★★★☆（几乎每套卷都有一道；参数表年年不变，是最容易稳拿的分，也是最容易因为多数或少算一级门而丢分的地方）
> **一句话**：setup 问"最长的那条路够不够快"，hold 问"最短的那条路够不够慢"——同一个电路，两条路径，两个方向的问题。

## 这个课题在考什么

- 卷面先给一张表：触发器四个参数（$t_{ccq}$、$t_{pcq}$、$t_{setup}$、$t_{hold}$）加逻辑门两个延迟（$t_{pd}$、$t_{cd}$）。这张表三套卷一字不差，认得它比背它有用。
- 真正的动作是**数门**：从某个触发器的输出出发，沿导线走到另一个触发器的输入，中间经过几级逻辑门。取最大值代 setup，取最小值代 hold。
- 触发器是 JK 还是 D 不影响算法，组合逻辑是 XNOR 还是 AND 也不影响算法。F2025f 是三个 JK 触发器、F2026 是两个 D 触发器加一堆异或门、HW5 是一只蜗牛的 Moore 机，数的都是同一样东西。
- F2026 那题四个小问咬在同一个电路上：第 (1) 问判 Mealy/Moore 时要读输出门，第 (2)(3) 问数路径时读的是 D 端的门——读懂一遍，两问都有分。
- 答案必须写成三步：**代入数字 → 比较不等号 → 结论**。只写一个频率或一个"不满足"会丢过程分。

| 卷面出现形式 | 实际要求 | 通常分值 |
| --- | --- | --- |
| 给参数表 + "Determine the maximum clock frequency" | 数最长路径，算 $1/T_{min}$ | 3 分 |
| 给时钟频率 + "verify the setup time constraint" | 频率换周期，与 $T_{min}$ 比大小，判 satisfy | 5 分 |
| "verify the hold time constraint" | 数最短路径，用 $t_{cd}$ 与 $t_{hold}$ 比 | 3–5 分 |
| "Is it a Mealy or Moore FSM" | 看输出表达式里有没有外部输入 | 2 分 |

## 必备知识

本章所有式子只需要下面这张表里的六个数。先把每个参数"是谁延迟到谁"记清楚，后面就没有新东西了。

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
| --- | --- | --- | --- |
| 1 | 污染时钟到 Q 延迟（contamination clock-to-Q delay, $t_{ccq}$） | 时钟沿之后，Q **最早**开始变化所需的时间 | 算 hold 时用（最"早"的那条） |
| 2 | 传播时钟到 Q 延迟（propagation clock-to-Q delay, $t_{pcq}$） | 时钟沿之后，Q **最迟**稳定所需的时间 | 算 setup 时用（最"慢"的那条） |
| 3 | 建立时间（setup time, $t_{setup}$） | 时钟沿到来**之前**，D 必须已经稳定的最小时间 | 加在周期式子的末尾 |
| 4 | 保持时间（hold time, $t_{hold}$） | 时钟沿到来**之后**，D 还必须保持稳定的最小时间 | 与 $t_{ccq}+t_{cd}$ 比 |
| 5 | 传播延迟（propagation delay, $t_{pd}$） | 一级逻辑门从输入稳到输出稳的最**长**时间 | 算 setup 时乘级数 |
| 6 | 污染延迟（contamination delay, $t_{cd}$） | 一级逻辑门从输入变到输出开始变的最**短**时间 | 算 hold 时乘级数 |
| 7 | 最长路径 | 从某触发器 Q 走到某触发器 D／J／K 门数最多的路径 | 决定时钟周期下限 |
| 8 | 最短路径 | 同类路径中门数最少的那条 | 决定 hold 是否成立 |
| 9 | 时钟周期 $T_c$ | $T_c=1/f$；$1\text{ ps}=10^{-12}\text{ s}$，$5\text{ GHz}\to 200\text{ ps}$ | 频率与周期互换，不要写反 |
| 10 | setup 约束 | $T_c\ge t_{pcq}+n_{max}\cdot t_{pd}+t_{setup}$ | 求 $f_{max}$ 或判 setup |
| 11 | hold 约束 | $t_{ccq}+n_{min}\cdot t_{cd}\ge t_{hold}$ | 判 hold（式子里没有 $T_c$） |
| 12 | 缓冲器（buffer） | 插在路径上的一级逻辑，按一级门延迟计 | 修 hold 时加在最短路径上 |

最容易混的是三处。第一处：$t_{pcq}$ 与 $t_{ccq}$——同一个 Q 端，一个说"最迟稳定"，一个说"最早开始动"；算最慢用最迟的，算最早用最早的。第二处：$t_{pd}$ 与 $t_{cd}$——同一个门，一个是最大延迟，一个是最小延迟；setup 走最长路径所以用 $t_{pd}$，hold 走最短路径所以用 $t_{cd}$，两者不能互换。第三处：频率与周期——卷面几乎总用 GHz 给时钟，而两条式子里的量都是时间，先换成周期再代。

这六个数字不是凭空给的，它们描述的是触发器内部两段路。数据从 D 进来到内部锁存要走一段，这段的长度决定 $t_{setup}$；时钟沿过后，内部锁存把值送到 Q 端又要走一段，这段的长短给出 $t_{pcq}$ 与 $t_{ccq}$——最迟稳定与最早开始动，是同一段路的两个口径。门延迟分成两个数也是同样的道理：同一批门受工艺波动影响，实际延迟落在 $t_{cd}$ 与 $t_{pd}$ 之间，算最慢用上限，算最快用下限。卷面不要求你解释来源，但牢记"最大／最小"这两个词，大半的错误就不会犯。

setup 与 hold 在时间轴上的位置如图 10-1：$t_{setup}$ 是沿前的一段，$t_{hold}$ 是沿后的一段，合起来才是 D 端必须稳定的窗口。

<svg xmlns="http://www.w3.org/2000/svg" width="640" height="218" viewBox="0 0 640 218" role="img" aria-label="setup 与 hold 时间窗示意">
  <polyline points="70,92 320,92 320,52 600,52" fill="none" stroke="#555" stroke-width="1.6"/>
  <text x="44" y="96" font-size="13" font-family="sans-serif" fill="#333">clk</text>
  <line x1="320" y1="24" x2="320" y2="196" stroke="#888" stroke-width="1.1" stroke-dasharray="4 3"/>
  <text x="327" y="30" font-size="12" font-family="sans-serif" fill="#555">时钟沿</text>
  <rect x="260" y="124" width="120" height="40" fill="#eaf0f8" stroke="#7a9cc6" stroke-width="1.1" stroke-dasharray="4 3"/>
  <text x="320" y="149" font-size="13" font-family="sans-serif" fill="#2b4c7e" text-anchor="middle">D 必须稳定</text>
  <text x="188" y="149" font-size="12" font-family="sans-serif" fill="#777" text-anchor="middle">D 可变</text>
  <text x="462" y="149" font-size="12" font-family="sans-serif" fill="#777" text-anchor="middle">D 可变</text>
  <g stroke="#2b6cb0" stroke-width="1.2">
    <line x1="260" y1="184" x2="320" y2="184"/>
    <line x1="260" y1="178" x2="260" y2="190"/>
    <line x1="320" y1="178" x2="320" y2="190"/>
    <line x1="320" y1="184" x2="380" y2="184"/>
    <line x1="380" y1="178" x2="380" y2="190"/>
  </g>
  <text x="290" y="209" font-size="13" font-family="sans-serif" fill="#2b6cb0" text-anchor="middle">t<tspan font-size="10" dy="3">su</tspan></text>
  <text x="350" y="209" font-size="13" font-family="sans-serif" fill="#2b6cb0" text-anchor="middle">t<tspan font-size="10" dy="3">h</tspan></text>
</svg>

*图 10-1：D 端在时钟沿前后各有一段不能变的时间，前沿那段是 $t_{setup}$，后沿那段是 $t_{hold}$（示意，非按比例）。*

图 10-1 给出的是两条路的方向感。setup 那条路从**上一个时钟沿**出发：Q 要等 $t_{pcq}$ 才稳定，组合逻辑再要 $n\cdot t_{pd}$，还得赶在**下一个时钟沿**之前 $t_{setup}$ 就把 D 稳住，所以一个周期必须容得下这三段，这就是周期式子的来源。hold 那条路从**同一个时钟沿**出发：新数据在沿后最早 $t_{ccq}+n\cdot t_{cd}$ 就冲到 D 端，而旧数据还得再撑 $t_{hold}$，所以最短的那条路不能"跑得太快"。两条路起点相同、方向相反，这就是为什么最长路径决定周期、最短路径决定保持。

## 一条通式与一张归纳表

这一章所有计算都能压成七步。卷面换什么电路，顺序都不变。

1. **抄参数**：把四个触发器参数与两个门延迟抄到草稿纸，单位统一成 ps。
2. **走路径**：从每个触发器的 $Q$（或 $\overline{Q}$）出发，沿导线走到每个触发器的 $D$（或 $J$、$K$），数中间经过几级门。
3. **挑最长**：记下门数最大值 $n_{max}$。
4. **算最小周期**：$T_{min}=t_{pcq}+n_{max}\cdot t_{pd}+t_{setup}$。
5. **答频率或判 setup**：$f_{max}=1/T_{min}$；若卷面给了频率，先 $T_c=1/f$，再比 $T_c\ge T_{min}$。
6. **挑最短**：记下门数最小值 $n_{min}$，代入 $t_{ccq}+n_{min}\cdot t_{cd}\ge t_{hold}$。
7. **写结论**：satisfy／no satisfy／not satisfied，再加一句"要修就怎么修"。

卷面题型与式子一一对应：

| 看到卷面上的这句话 | 题型 | 用哪条规则 | 跳到 |
| --- | --- | --- | --- |
| "Determine the maximum clock frequency" | 求最高频率 | $f_{max}=1/(t_{pcq}+n_{max}t_{pd}+t_{setup})$ | 10.2 |
| "clock frequency is set to be 5GHz, verify the setup time constraint" | 判 setup | 先 $T_c=1/f$，再比 $T_c\ge T_{min}$ | 10.2 |
| "verify the hold time constraint" | 判 hold | $t_{ccq}+n_{min}t_{cd}\ge t_{hold}$ | 10.3 |
| "Is it a Mealy or Moore FSM" | 判机型 | 输出表达式里有没有输入 | 10.1 |
| "where the external input w delay is ignored" | 数路径时的约定 | 只数触发器到触发器的路径 | 10.2、10.3 |

把三套卷的电路摆在一起，会发现"数门"这件事有多机械：

| 电路 | 触发器 | 最长路径 | $n_{max}$ | $T_{min}$ | $f_{max}$ | 最短路径 | $n_{min}$ | hold 结果 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F2025f Q8（图 10-3） | 3 个 JK | $Q\to$ 1 门$\to J/K$ | 1 | 145 ps | 6.8966 GHz | 同左（每条都只有 1 级） | 1 | $30+25=55<70$，违例 |
| F2026 Q4（图 10-2） | 2 个 D | $Q\to$ NOT $\to$ XOR $\to$ XOR $\to D_0$ | 3 | 215 ps | 4.6512 GHz | $Q\to$ XNOR $\to$ XNOR $\to D_1$ | 2 | $30+50=80>70$，满足 |
| HW5 Q2（图 10-4） | 2 个 D | $Q_0\to$ AND $\to D_1$ | 1 | 145 ps | 6.8966 GHz | 同左 | 1 | $30+25=55<70$，违例 |

这张表顺带回答两个常见的疑问：同一张参数表，为什么 F2025f 能跑到 6.9 GHz 而 F2026 只能到 4.65 GHz？差别全在 $n_{max}$（1 级对 3 级）。为什么 F2026 的 hold 能过而另外两题过不了？差别全在 $n_{min}$（2 级对 1 级）。参数表是常数，电路的连接方式才是变量。

---

## 题型 10.1 判断 FSM 是 Mealy 还是 Moore

### 识别特征

- 卷面给一个触发器加组合逻辑的电路，问 "Is it a Mealy or Moore FSM?"，通常紧跟一句"why"或只要一个词。
- 电路里有一个**外部输入**（F2026 叫 $w$）和至少一个输出（$z$），输出由逻辑门产生。
- 输出门（产生 $z$ 的那级门）的输入里若出现外部输入，就是 Mealy；只接 $Q$、$\overline{Q}$，就是 Moore。
- 同一道大题的第 (2)(3) 问多半要数这个电路的门数，所以这一问顺便把网表读出来，后面直接复用。
- 输出一般单独引一条横线到图的右边（F2026 是 $z$），输出门就挂在这条线的最左端，顺着它往回看一级即可。
- 这一问常只有 2 分，但它逼你把电路读一遍；读懂了，后面 (2)(3) 的路径计算才有依据。
- 这一问有时换皮出现，写 "classify this machine" 或 "is the output registered?"；机型名就写 Mealy／Moore 两个词，不要写成 "Moore type machine" 之类的长句。

### 原题

> **来源**：F2026 Q4(1)（2 分）· PDF p8

> 4. (12 points) A FSM circuit is show below, where the external input w delay is ignored.
> (1) (2 points) Is it a Mealy or Moore FSM?

![图 10-2 F2026 Q4 的 FSM 电路](img/ch10-f2026-q4-circuit.png)

*图 10-2：F2026 Q4 电路。两个 D 触发器（$Q_1$ 在上、$Q_0$ 在下），$w$ 为外部输入，$z$ 为输出，resetn 接两个触发器的异步复位端。*

本题共三小问：第 (1) 问在这里解决，第 (2)(3) 问的路径计算分别在 10.2 与 10.3，同一张电路图后面继续用。读图时先认三样东西：两个触发器的 Q 端就是状态位 $Q_1Q_0$；外围的组合逻辑是两个带输出反相泡的 XNOR、两个反相器、两个 XOR 与一个三输入 AND；外部输入 $w$ 从图的左侧引入，一路进到 XNOR 类门，另一路经分支进到输出 AND 门。

### 官方答案

> (1) Mealy

官方答案只给一个词，两分全在这一个词上。要写理由，一句话即可：输出 $z$ 由外部输入 $w$ 参与决定，所以是 Mealy 机。

阅卷时两分通常拆成"结论 1 分、依据 1 分"。结论写 Mealy，依据写 "because the output depends on the external input $w$"，一行就能拿满；只写结论也有分，但万一电路看着像 Moore 又有争议，有依据的那句才保得住。

### 解题步骤

1. **找输出门**：顺着 $z$ 往回看一级，$z$ 由电路底部那个三输入 AND 门产生。
2. **读输出门的输入**：这个 AND 门的三个输入分别是 $\overline{Q_1}$（顶输入带反相泡）、$w$、$Q_0$，于是 $z=\overline{Q_1}\cdot w\cdot Q_0$。
3. **判断输入里有没有外部输入**：有 $w$，且 $w$ 不是触发器输出，是卷面给的外部输入。
4. **下结论**：输出同时依赖状态（$Q_1,Q_0$）与输入（$w$），所以是 Mealy 机。
5. **（保险做法）用真值表验**：固定 $Q_1Q_0=01$，把 $w$ 从 0 翻到 1，$z$ 从 0 变 1。同一个状态下改变输入会改变输出，正是 Mealy 的定义。反过来，若 $z$ 只由 $Q_1Q_0$ 决定，翻 $w$ 输出不动，才是 Moore。
6. **顺便把两条链的长度记下来**：上方 $D$ 端前面串着 XNOR1 与 XNOR2 两级门，下方 $D$ 端前面串着"反相器 → XOR → XOR"三级门。这两个门数（2 和 3）就是 10.2 与 10.3 的全部原料，比写出完整函数式更重要。

把 $z$ 的八种输入组合枚举一遍，Mealy 的证据就摆在纸面上：

| $Q_1$ | $Q_0$ | $w$ | $z=\overline{Q_1}\,w\,Q_0$ |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 |

状态 $Q_1Q_0=01$ 保持不变，$w$ 从 0 翻到 1，$z$ 就从 0 变成 1。同一状态下输出随输入改变，这就是 Mealy 机的定义；Moore 机在真值表里会表现为"固定状态的两行输出必然相同"。

两个机型的判据可以压成一张表，考场上看一眼就能定：

| 看什么 | Mealy | Moore |
| --- | --- | --- |
| 输出表达式的自变量 | 状态 $+$ 输入 | 只有状态 |
| 输出门是否接外部输入 | 接 | 不接 |
| 输入变化时输出怎么变 | 立刻跟着变，不用等时钟沿 | 不动，等下一个沿、状态变了才变 |
| 状态图里输出标在哪 | 转移弧上（$A/Y$） | 状态圈里（$S/Y$） |
| 本章的实例 | F2026 Q4 的 $z=\overline{Q_1}wQ_0$ | HW5 蜗牛的 $Y=Q_1$ |

三套卷的机型放在一起对照，判据是同一句话——输出端接不接输入：

| 卷面 | 电路 | 输出表达式 | 机型 | 判据 |
| --- | --- | --- | --- | --- |
| F2026 Q4 | 两个 DFF 加组合逻辑 | $z=\overline{Q_1}\,w\,Q_0$ | Mealy | 输出门有 $w$ 这一路 |
| HW5 Q2 | 蜗牛机，两个 DFF | $Y=Q_1$ | Moore | 输出只由状态位直出 |
| F2025f Q8 | 三个 JK FF 的同步计数器 | 状态 $Q_2Q_1Q_0$ 本身就是结果 | Moore（输出即状态） | 无外部输入，输出只由状态决定 |

读输出门时按三个问题走一遍，基本不会看错。第一，唯一连到输出引脚的那级门是不是它？F2026 里 $z$ 只有一根线从 AND 门引出，所以它就是输出门。第二，它的输入里哪些追得到触发器的 $Q$／$\overline{Q}$（状态），哪些追得到独立引脚（输入）？两类分清楚，判据就出来了。第三，有没有输入只经过一个泡或一个反相器就进了输出门？照算 Mealy，泡只改电平，不改"依赖输入"这个事实。

反过来，若输出门的所有输入都能追到触发器的 $Q$／$\overline{Q}$，追不到任何外部引脚，那就是 Moore。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
| --- | --- | --- |
| "Mealy" | 输出 $=$ 状态 $+$ 输入，输出门上有 $w$ | 不能只数触发器个数：触发器个数决定状态位数，与机型无关 |
| 官方没写理由 | 判机型的唯一依据是输出端的依赖关系 | 不能凭"看起来有 2 个触发器就是 Moore"猜：Moore 只要求输出不接输入，不要求触发器个数 |
| 输出门是 AND、带反相泡的顶输入 | 门形状与泡只影响表达式，不影响机型 | 不能因为"输出是组合逻辑"就判 Mealy：Moore 的输出也常是组合逻辑（例如 $Y=Q_1Q_0'$） |
| $w$ 从 AND 门的一路进入 | 外部输入只经一级门就到输出，输入一变输出立刻变 | 不能用"输出在时钟沿才变"来判：Mealy 的输出同样会随输入立刻变，这是它的定义特征 |
| 官方只给 "(1) Mealy" | 这一问只值 2 分，判机型不需要任何计算 | 不能把后面路径计算的式子塞进 (1)：阅卷按小问给分，写多了不给分还容易串错 |
| 输出是"三输入 AND" | 输出门有几个输入、几级门都不影响机型判据 | 不能因为输出门很复杂就判 Mealy：Moore 的输出也可以是任意组合函数，只要自变量只有状态 |
| 三套卷的机型不同 | 判据只看输出端依赖什么，与触发器个数、电路规模无关 | 不能先入为主"这章是时序题所以都算 Moore"：F2026 恰好是 Mealy |
| F2025f 的计数器归为 Moore | 输出就是状态位本身，没有外部输入 | 不能说"计数器没有输出"：$Q_2Q_1Q_0$ 的读数就是它的输出 |
| 若题目带 "why" | 依据要落在"输出门接输入"上 | 不能写 "because it has two flip-flops"：触发器个数说明状态位数，与机型无关 |

验证方式：`python _final_work/verify/ch10-verify.py` 的 B 段把图 10-2 读成网表，枚举 $(Q_1,Q_0,w)$ 八种组合，确认 $z=1$ 只出现在 $(0,1,1)$、且同一状态下改变 $w$ 会使 $z$ 改变，断言 `True -> Mealy`，全部通过。

### 易错点

- **把"输出只由状态决定"当成 Mealy**。Mealy 的判据是"输出依赖输入"，不是"输出接在门后面"；Moore 的输出门只接 $Q$。
- **只看 $z$ 的表达式不看结构**。若表达式里没有独立出现的 $w$（$w$ 已被异或消掉之类），仍要看电路：凡是 $w$ 能影响 $z$ 就是 Mealy。
- **把 Mealy/Moore 与"有没有时钟"混淆**。两者都是时钟同步机，区别只在输出是否直接受输入影响。
- **一个词答完就走**。两分的题只写 "Mealy" 通常够，但补一句 "because $z$ depends on $w$" 更稳，也不多花时间。
- **把外部输入 $w$ 当状态位**。状态位只能是触发器的 Q。若把 $w$ 也算进状态，会以为状态位有三位，后面对 $D$ 端的路径计算也会跟着全错。
- **输出经过反相器就以为机型变了**。加一个泡只改电平，不改依赖关系；$\overline{Q_1}$ 仍然只是状态，接在输出门上不构成 Mealy。
- **把时钟当外部输入**。$CLK$ 即使画进组合逻辑也不改变机型判据：它只决定"何时"更新状态，不参与"输出取决于什么"这个判断。
- **把 resetn 当外部输入**。异步复位只在复位瞬间强制状态，复位之后不进入 $z$ 的表达式，不能拿它当 Mealy 的依据。
- **写成 "Mealy machine with Moore outputs" 之类的混搭**。两个术语不能各取一半，卷面只要二选一；写混了等于没答。

### 变体

- 若输出门只接 $Q_1$、$Q_0$（例如 $z=Q_1Q_0'$，HW5 蜗牛那题的 $Y=Q_1$），答案换成 **Moore**。
- 若电路有多个输出，只有一个输出接输入，其他不接：整个电路按 Mealy 机算（有输出依赖输入）。
- 若题目改问"draw the state transition diagram and mark the outputs"：Mealy 的输出标在**转移弧**上（$A/Y$），Moore 的输出标在**状态圈里**（$S/Y$）。状态图部分见第 11 章。
- 若题目问"how many flip-flops are needed"：与机型无关，由状态数 $N$ 决定，$\lceil\log_2 N\rceil$ 个。
- 若题目改问"write the output equation of this FSM"：把输出门直接读出来，F2026 这题就是 $z=\overline{Q_1}\,w\,Q_0$，与 (1) 的答案放在一起写。
- 若有两个输出，其中只有一个由输入直接驱动（例如 $z_1=w$、$z_2=Q_0$）：整体仍按 Mealy 机算，因为存在输出依赖输入。
- 若电路的外部输入先经过一个触发器再参与输出（输入被寄存）：输出只由状态决定，机型变回 Moore。这在卷面上很少见，但恰好考"依赖关系"的本质。
- 若给的是状态图而不是电路图：输出标在**转移弧**上就是 Mealy，标在**状态圈里**就是 Moore，不必再读门。
- 若同一题还要画时序图：Mealy 的输出在输入变化后立刻变、不等时钟沿；Moore 的输出在时钟沿之后随状态变。这两句话配一个波形示意就够，不必逐门推。
- 若问 "which machine can respond to an input within the same cycle?"：Mealy 可以，它的输出不等时钟沿；Moore 必须等状态更新，最快也要等到下一个沿之后。
- 若题目反过来问 "convert this Mealy machine to Moore"：把输出搬到状态上，状态数可能翻倍；这属第 15 章的 FSM 设计，本章只负责判机型。
- 若给的是 Verilog 片段而不是电路图：看输出那个 `assign` 语句里有没有数据输入信号；有就是 Mealy，只有状态寄存器就是 Moore。
- 若卷面只有一句文字描述 "the output depends on both the state and the input"：这就是 Mealy 的定义，直接照定义答，不必纠结电路细节。

---

## 题型 10.2 数最长路径，求最高时钟频率（验证 setup）

### 识别特征

- 卷面给"timing characteristics"表，问 "Determine the maximum clock frequency"，或给一个时钟频率问 "verify the setup time constraint"。
- 电路里有至少两个触发器，触发器的输入由其他触发器的输出经组合逻辑驱动。
- 题干常带一句 "the external input delay is ignored"，意思是只数触发器到触发器的那条路。
- 三个小问的电路不同（JK 触发器阵列、两个 DFF 加异或门、蜗牛 Moore 机），但问法一模一样。

### 原题

> **来源**：F2025f Q8(5)（3 分）· PDF p10（原卷解答见 p11）；F2026 Q4(2)（5 分）· PDF p8；HW5 Q2(4)（分值未标）· PDF p2

三套卷共用同一张参数表：

| FF 参数 | $t_{ccq}$ | $t_{pcq}$ | $t_{setup}$ | $t_{hold}$ |
| --- | --- | --- | --- | --- |
| 数值（ps） | 30 | 50 | 60 | 70 |

| 门延迟 | $t_{pd}$ | $t_{cd}$ |
| --- | --- | --- |
| 数值（ps） | 35 | 25 |

**(a) F2025f Q8(5)**（电路见图 10-3）

> (5) (3 points) The timing characteristics of each FF and logic gate are shown below. Determine the maximum clock frequency;

![图 10-3 F2025f Q8 的三触发器电路](img/ch10-f2025f-q8-circuit.png)

*图 10-3：F2025f Q8 电路，三个 JK 触发器，每个 $J$、$K$ 端各由一级门驱动，$CLK$ 在底部。*

**(b) F2026 Q4(2)**（电路见图 10-2）

> (2) (5 points) The timing characteristics of each Flip Flop and logic gate are shown below. When the clock (clk) frequency is set to be 5GHz, verify the setup time constraint.

**(c) HW5 Q2(4)**（电路需按 (1)–(3) 自己设计，见图 10-4）

> Q2 Alyssa P. Hacker owns a pet robotic snail with an Moore FSM brain. The snail crawls from left to right along a paper tape containing a sequence of 1’s and 0’s. On each clock cycle, the snail crawls to the next bit. The snail smiles when the last two bits that it has crawled over are ‘10’. Design the Moore FSM to compute when the snail should smile. The input A is the bit underneath the snail’s antennae. The output Y is TRUE when the snail smiles.
> 4. Based on (3), the timing characteristics of each FF and logic gate are shown below. Determine the maximum clock frequency.

HW5 的第 (3) 问要求画出 Moore 机电路。按最小化设计：状态 $S_0=00$（还看不到有用的 1）、$S_1=01$（上一位是 1）、$S_2=10$（最后两位已是 10，$Y=1$），次态方程 $D_1=Q_0A'$、$D_0=A$、$Y=Q_1$，电路如图 10-4（状态表的由来与 K-map 圈组推导见第 15 章 15.1，本节只用方程与电路做时序分析）。

<svg xmlns="http://www.w3.org/2000/svg" width="660" height="290" viewBox="0 0 660 290" role="img" aria-label="HW5 蜗牛 Moore 机电路">
  <rect x="450" y="60" width="80" height="70" fill="#f7f8fa" stroke="#555" stroke-width="1.6"/>
  <text x="460" y="80" font-size="12" font-family="sans-serif" fill="#333">D1</text>
  <text x="508" y="80" font-size="12" font-family="sans-serif" fill="#333">Q1</text>
  <text x="474" y="122" font-size="10" font-family="sans-serif" fill="#777">clk↑</text>
  <rect x="450" y="170" width="80" height="70" fill="#f7f8fa" stroke="#555" stroke-width="1.6"/>
  <text x="460" y="190" font-size="12" font-family="sans-serif" fill="#333">D0</text>
  <text x="508" y="190" font-size="12" font-family="sans-serif" fill="#333">Q0</text>
  <text x="474" y="232" font-size="10" font-family="sans-serif" fill="#777">clk↑</text>
  <path d="M110,56 L110,100 L141,78 Z" fill="#f7f8fa" stroke="#555" stroke-width="1.6"/>
  <circle cx="146" cy="78" r="4" fill="#f7f8fa" stroke="#555" stroke-width="1.4"/>
  <text x="108" y="46" font-size="10" font-family="sans-serif" fill="#777">NOT</text>
  <path d="M300,62 L317,62 A27,27 0 0 1 317,116 L300,116 Z" fill="#f7f8fa" stroke="#555" stroke-width="1.6"/>
  <text x="296" y="52" font-size="10" font-family="sans-serif" fill="#777">AND</text>
  <line x1="34" y1="192" x2="450" y2="192" stroke="#555" stroke-width="1.6"/>
  <circle cx="70" cy="192" r="2.6" fill="#555"/>
  <line x1="70" y1="192" x2="70" y2="78" stroke="#555" stroke-width="1.6"/>
  <line x1="70" y1="78" x2="110" y2="78" stroke="#555" stroke-width="1.6"/>
  <line x1="150" y1="78" x2="300" y2="78" stroke="#555" stroke-width="1.6"/>
  <line x1="344" y1="89" x2="450" y2="89" stroke="#555" stroke-width="1.6"/>
  <line x1="530" y1="89" x2="612" y2="89" stroke="#555" stroke-width="1.6"/>
  <line x1="530" y1="192" x2="590" y2="192" stroke="#555" stroke-width="1.6"/>
  <line x1="590" y1="192" x2="590" y2="262" stroke="#555" stroke-width="1.6"/>
  <line x1="590" y1="262" x2="256" y2="262" stroke="#555" stroke-width="1.6"/>
  <line x1="256" y1="262" x2="256" y2="100" stroke="#555" stroke-width="1.6"/>
  <line x1="256" y1="100" x2="300" y2="100" stroke="#555" stroke-width="1.6"/>
  <text x="18" y="196" font-size="13" font-family="sans-serif" fill="#333">A</text>
  <text x="196" y="72" font-size="12" font-family="sans-serif" fill="#555">A′</text>
  <text x="616" y="93" font-size="13" font-family="sans-serif" fill="#333">Y</text>
  <text x="386" y="80" font-size="11" font-family="sans-serif" fill="#2b6cb0">1 级门</text>
  <text x="470" y="252" font-size="10" font-family="sans-serif" fill="#777">D0 由 A 直连</text>
</svg>

*图 10-4：HW5 Q2 的最小化 Moore 机电路。$A$ 经 NOT 得 $A'$，$A'$ 与 $Q_0$ 进 AND 得 $D_1$；$A$ 直连 $D_0$；$Y$ 直连 $Q_1$。*

### 官方答案

F2025f：

> (5) The minimum period t ≥tpcq + tpd + tsetup = 50 + 35 + 60 = 145ps, The maximum frequency f = 1/145 = 6.896GHz

F2026：

> (2) Tc > tpcq + tpd + tsetup, 200ps < 50ps + 3 ∗35ps + 60ps = 215, no satisfy

HW5 原卷未给答案，以下为推导答案（已用 Python 逐项验证）：$T_{min}=t_{pcq}+1\cdot t_{pd}+t_{setup}=50+35+60=145$ ps，$f_{max}=1/145\text{ ps}=6.8966$ GHz。

### 解题步骤

1. **抄参数**：$t_{ccq}=30$、$t_{pcq}=50$、$t_{setup}=60$、$t_{hold}=70$、$t_{pd}=35$、$t_{cd}=25$，单位全是 ps。
2. **只找触发器到触发器的路径**：起点是某个触发器的 $Q$ 或 $\overline{Q}$，终点是另一个触发器的 $D$（JK 触发器则是 $J$、$K$）。外部输入到触发器、触发器到输出这两类路径，题干要么明说忽略，要么没给输入到达时间，本章三题都不数。
3. **逐条数门数**，写成"路径：起点 → 门 → 门 → 终点"的形式：
   - F2025f：六个 J/K 端各由一级门驱动（$J_0=\overline{Q_2\oplus Q_1}$、$K_0=Q_2\oplus Q_1$、$J_1=\overline{Q_2}Q_0$、$K_1=Q_2Q_0$、$J_2=Q_1\overline{Q_0}$、$K_2=\overline{Q_1}\overline{Q_0}$），每条都是 $Q\to$ 1 门 $\to J$ 或 $K$，故 $n_{max}=1$。
   - F2026：$D_1$ 前面是 XNOR→XNOR，共 2 级；$D_0$ 前面是 NOT→XOR→XOR，共 3 级。$n_{max}=3$。
   - HW5：$D_1$ 前面只有 AND 一级；$D_0$ 由 $A$ 直连（起点是输入，不计）。$n_{max}=1$。
4. **取最长**：F2025f $n_{max}=1$，F2026 $n_{max}=3$，HW5 $n_{max}=1$。
5. **代式子**：$T_{min}=t_{pcq}+n_{max}\cdot t_{pd}+t_{setup}$。
   - F2025f：$50+1\times35+60=145$ ps，$f_{max}=1/145\text{ ps}=6.8966$ GHz。
   - F2026：$50+3\times35+60=215$ ps；卷面给 5 GHz，$T_c=1/5\text{ GHz}=200$ ps。
   - HW5：$50+1\times35+60=145$ ps，$f_{max}=6.8966$ GHz。
6. **比较并写结论**：
   - 求频率的两题：$f_{max}=6.8966\approx6.896$ GHz（卷面答案取三位小数）。
   - 判 setup 的两题：$200\text{ ps}<215\text{ ps}$，需要的周期比给的长，**no satisfy**（电路跑不到 5 GHz，最高约 $1/215\text{ ps}=4.6512$ GHz）。

三个电路的路径列成台账，数门这一步就不会漏：

| 电路 | 路径（起点 → 门 → 终点） | 门数 |
| --- | --- | --- |
| F2025f | $Q_2,Q_1\to$ XNOR $\to J_0$；$Q_2,Q_1\to$ XOR $\to K_0$ | 1、1 |
| F2025f | $Q_0\to$ AND（另一输入取 $\overline{Q_2}$）$\to J_1$ | 1 |
| F2025f | $Q_0\to$ AND（另一输入取 $Q_2$）$\to K_1$ | 1 |
| F2025f | $Q_1\to$ AND（另一输入取 $\overline{Q_0}$）$\to J_2$ | 1 |
| F2025f | $Q_1,Q_0\to$ AND（取 $\overline{Q_1}$、$\overline{Q_0}$）$\to K_2$ | 1 |
| F2026 | $Q_1,Q_0\to$ XNOR $\to$ XNOR（另一输入 $w$）$\to D_1$ | 2 |
| F2026 | $Q_1,Q_0\to$ NOT $\to$ XOR $\to$ XOR（另一输入 $w$）$\to D_0$ | 3 |
| HW5 | $Q_0,A\to$ AND（另一输入 $A'$）$\to D_1$ | 1 |
| HW5 | $A\to D_0$（起点是外部输入，不计入） | 不计 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
| --- | --- | --- |
| $t_{pcq}+t_{pd}+t_{setup}$ | 一个时钟周期里，最慢的一条路要走完：$Q$ 从沿后 $t_{pcq}$ 稳定 → 组合逻辑最慢 $t_{pd}$ → 下次沿前 $t_{setup}$ 就到 | 不能用 $t_{ccq}$：$t_{ccq}$ 是 $Q$ 最早开始变的时间，算"最慢"时用最早时间无意义 |
| F2025f 的 $50+35+60$ | $n_{max}=1$：每个 J／K 端前面只有一级门 | 不能把 $J$ 和 $K$ 当成串联：它们是同一个触发器两个并列的输入脚，各走各的路 |
| F2026 的 $3\times35$ | 最长路径是 $Q\to$ NOT $\to$ XOR $\to$ XOR $\to D_0$，共 3 级 | 不能只数中间那个 XOR 就到（那是 2 级），也不能漏掉反相器；更不能用 XNOR 那条 2 级的路代替最长路 |
| $f=1/145=6.896$ GHz | 周期与频率互为倒数，1 ps $=10^{-12}$ s | 不能把 145 ps 直接当频率写：量纲不对，单位必须是 GHz |
| $200\text{ ps}<215$，no satisfy | 5 GHz 换成 $T_c=200$ ps；给的周期短于最小允许周期 | 不能直接拿频率比：要先把 $f$ 换成 $T$，再比 $T_c\ge T_{min}$ |
| 结论写 "no satisfy" | 卷面问 verify，必须给出满足／不满足的判断 | 不能只写 215 ps 不写结论：判分点是结论那句话 |
| F2026 只问 verify，没问最高频率 | setup 不满足时，可以补写能跑的最高频率 $1/215=4.6512$ GHz | 不能只写一句 "no satisfy"：多写一句"最高约 4.65 GHz"能证明你懂这个数的含义 |
| 三题的 $t_{pcq}$、$t_{setup}$ 一模一样 | 参数表年年不变，抄错一项整题归零 | 不能凭记忆写参数：每道题都把表抄一遍，只花十秒 |
| F2026 取 3 级而不是 2 级 | setup 走最长路径，最长的是通向 $D_0$ 的 NOT→XOR→XOR | 不能随便数到 $D_1$ 的 2 级：取 2 级会算出 $180\le200$ 判满足，把结论判反 |
| HW5 的 $D_0$ 由 $A$ 直连 | 起点是外部输入不是触发器，这条不算 FF→FF 路径 | 不能把 input→FF 也算进去：卷面只给门延迟，输入到达时间未给（F2026 还明说忽略） |

验证方式：`python _final_work/verify/ch10-verify.py` 的 A 段枚举 $n=0\ldots4$ 的 $T_{min}$ 与 $f_{max}$（$n=1\to145$ ps、6.8966 GHz；$n=3\to215$ ps、4.6512 GHz），B 段复算 F2026 的 3 级路径与 $200<215$，C 段复算 F2025f 的 $n=1$，D 段复算 HW5 的 $n=1$，全部断言通过。

### 易错点

- **用错 $t_{pcq}$／$t_{ccq}$**。setup 用 $t_{pcq}$（最迟稳定），hold 才用 $t_{ccq}$（最早开始动）。这对参数是同一张表里最容易互换的两个数。
- **数漏门**。F2026 的 $D_0$ 路径上有两个 XOR 加一个 NOT，是 3 级不是 2 级；数路径时用笔在图上从 $Q$ 数到 $D$，每过一个门记号，别凭印象。
- **把 JK 的 $J$、$K$ 串起来数**。$J$ 与 $K$ 是两个输入脚，从同一个 $Q$ 分两路各过一级门，路径长度取 $1+1$ 中的最大者，不是 2。
- **把频率当周期**。5 GHz 对应 200 ps，不是 5 ps；1/145 ps 是 6.8966 GHz，不是 145 GHz。
- **忘了取最长**。当电路里有多条 FF→FF 路径时，$T_{min}$ 由最长的那条决定；用较短的那条算出来的频率会偏乐观。
- **把泡当一级门**。门的输出泡或输入泡只表示取反，不额外增加一级门延迟；只有单独画出的反相器三角形才算一级。F2026 的 XNOR 带泡仍按 1 级计。
- **反向数路径**。数门必须从触发器的 $Q$ 出发往 $D$ 走；从 $D$ 往回数容易分不清"哪一级是最后一级"，也会把输出端的门误算进来。
- **题干说忽略输入延迟却去数输入路径**。F2026 明写 "external input w delay is ignored"，HW5 虽未明写但没给输入到达时间，两题都只数触发器到触发器。若硬把 $w\to D_0$ 数进去，会得出 0 级门的荒谬结论。
- **只挑门最多的一条却不核对端点**。门最多但两端不是 FF→FF 的路径（例如 $w\to z$）不参与 setup；先确认起点是 $Q$、终点是 $D$／$J$／$K$，再数门。

### 变体

- 若卷面给的是时钟周期而不是频率（例如 "$T_c=300$ ps，能容忍最多几级门"）：上限 $n_{max}\le\lfloor(T_c-t_{pcq}-t_{setup})/t_{pd}\rfloor$，代入得 $\lfloor(300-50-60)/35\rfloor=5$ 级。
- 若把触发器的 $t_{setup}$ 换成 80 ps：F2025f 的 $T_{min}=50+35+80=165$ ps，$f_{max}=6.0606$ GHz，流程不变。
- 若电路里出现 0 级门路径（某触发器的 $D$ 直接连另一个触发器的 $Q$）：$T_{min}=t_{pcq}+t_{setup}=110$ ps，$f_{max}=9.0909$ GHz。这条路径同时也会成为 hold 的检查对象。
- 若再给一级多输入门：三级输入的 AND 仍按**一级**门算，不要按输入个数乘。F2026 的 $z$ 门就是三输入 AND，但 $z$ 是输出端，本来就不参与 FF→FF 的路径计算。
- 若卷面问的是 "minimum clock period" 而不是频率：直接回答 $T_{min}$ 的数值，不必取倒数。
- 若时钟频率翻倍到 10 GHz：$T_c=100$ ps，比 215 ps 差得更多，结论仍是 no satisfy，但要重新写代入过程。
- 若触发器变多而每个输入仍只有一级门（F2025f 就是三个）：频率只由最长链决定，与触发器个数无关；三个触发器一样能跑到 6.9 GHz。
- 若电路里有好几对触发器，各对之间路径长短不同：把每一对的最长路径都算一遍，取其中最大的 $T_{min}$，"系统的最高频率"由最慢的那一对决定。
- 若 setup 违例而 hold 满足（例如 $T_c=150$ ps 对 3 级路径）：setup 可以靠降频救，最高约 4.6512 GHz；hold 这时已经满足，不需要加缓冲器。
- 若参数单位换成 ns 或 $\mu$ s：全部换算成同一单位再代式子，频率单位随之变成 GHz 或 MHz；常见的错是把 1 ps 当成 1 ns，差了三个数量级。

---

## 题型 10.3 数最短路径，验证 hold

### 识别特征

- 卷面紧接着 setup 那问，写 "verify the hold time constraint"，参数表还是同一张。
- 也有卷面跳过 setup 直接问 hold（但按 F2025f 的格式，(6) 通常以 (5) 为前提）。
- 电路与题型 10.2 完全相同，只是这次要找**门数最少**的那条路。
- 题干给"保持时间"这个方向，意味着要判断数据是否"来得太早"——最快的路径有多快。

hold 违例的物理画面是"数据跑得太快"：同一个时钟沿到来时，前一个数据还应该被 D 端稳稳采到，新数据却已经从 Q 端抄近路冲到了 D 端，把还没采完的值冲掉。所以 hold 检查只关心两件事——新数据最早什么时候到（$t_{ccq}+n_{min}\cdot t_{cd}$），旧数据还要再撑多久（$t_{hold}$）。到达早于 $t_{hold}$，就违例。

也正因为式子里没有 $T_c$，hold 与时钟频率无关：把时钟放慢，同一个沿上"数据到达"与"采样窗口"的相对时间差不变，违例照旧。这是 hold 与 setup 最本质的区别——setup 可以靠降频救，hold 只能靠改电路救。

还有一点：hold 用的最短路径与 setup 用的最长路径，不一定落在同一对端点上。F2026 的最长路径通向 $D_0$（3 级），最短路径通向 $D_1$（2 级），所以两问都要把所有 FF→FF 路径扫一遍，不能只盯着自己先数到的那条。

### 原题

> **来源**：F2025f Q8(6)（3 分）· PDF p10（原卷解答见 p11）；F2026 Q4(3)（5 分）· PDF p8；HW5 Q2(5)（分值未标）· PDF p2

**(a) F2025f Q8(6)**

> (6) (3 points) Based on the timing characteristics in (5), verify the hold time constraint.

**(b) F2026 Q4(3)**

> (3) (5 points) Based on the timing characteristics in (2), verify the hold time constraint.

**(c) HW5 Q2(5)**

> 5. Based on (4), verify the hold time constraint.

电路与参数表见题型 10.2 的图 10-2、图 10-3、图 10-4。

### 官方答案

F2025f：

> (6) thold = 70; tccq + tcd = 30 + 25 = 55; thold > tccq + tcd. The hold time constraint is not satisfied.

F2026：

> (3) thold < tccq + tcd, 70 < 30 + 2 ∗35 = 100, satisfy

> **勘误**：F2026 官方答案 (3) 写 $30+2\times35=100$，把门延迟用成了 $t_{pd}=35$ ps；hold 走最短路径，必须用 $t_{cd}=25$ ps，正确代入是 $30+2\times25=80$ ps。结论 satisfy 不变，但这一行数值要改。

HW5 原卷未给答案，以下为推导答案（已用 Python 逐项验证）：最短路径是 $Q_0\to$ AND $\to D_1$，$t_{ccq}+1\cdot t_{cd}=30+25=55$ ps $<t_{hold}=70$ ps，hold 约束**不满足**。

### 解题步骤

1. **抄参数**：这次只用三个数 $t_{ccq}=30$ ps、$t_{cd}=25$ ps、$t_{hold}=70$ ps。
2. **找最短路径**：还是从触发器输出到触发器输入，但取门数最少的那条。起点可能是 $Q$，也可能经 $\overline{Q}$（$\overline{Q}$ 由触发器内部产生，不算门）。
   - F2025f：六条路都只有一级门，$n_{min}=1$。
   - F2026：$D_1$ 前面是 XNOR→XNOR 共 2 级，$D_0$ 前面是 NOT→XOR→XOR 共 3 级，最短是 2 级，$n_{min}=2$。
   - HW5：$D_1$ 前面一级 AND，$D_0$ 由 $A$ 直连（起点是输入，不计），$n_{min}=1$。

3. **代式子**：$t_{ccq}+n_{min}\cdot t_{cd}$。
   - F2025f：$30+1\times25=55$ ps。
   - F2026：$30+2\times25=80$ ps。
   - HW5：$30+1\times25=55$ ps。
4. **跟 $t_{hold}$ 比**：$t_{hold}=70$ ps。
   - F2025f：$55<70$，**不满足**。
   - F2026：$80>70$，**满足**。
   - HW5：$55<70$，**不满足**。
5. **写结论**：F2025f 与 HW5 写 "hold time constraint is not satisfied"；F2026 写 "satisfy"。
6. **（若问怎么修）**：hold 只能靠拉长最短路径来修，在最短路径上串缓冲器（按一级门延迟计）。注意 F2025f 的六条 J/K 路径**全是 1 级门**（见上表），六条都违例，必须**每条路径各串一级缓冲**（或把每路门统一改成两级），使 $n_{min}=n_{max}=2$ 时 $30+2\times25=80$ ps $>70$ ps 才满足；只把缓冲器加在其中一条路径上，其余五条仍是 $55<70$ ps，整机依然违例。六条都加后 $T_{min}$ 升到 $50+2\times35+60=180$ ps，$f_{max}$ 降到 5.5556 GHz。

反过来也常考：已知 $t_{cd}$，问最短路径至少要几级才安全？把 $t_{ccq}+n_{min}t_{cd}\ge t_{hold}$ 解开，$n_{min}\ge(t_{hold}-t_{ccq})/t_{cd}$ 再取上整。$t_{hold}=70$、$t_{ccq}=30$ 时门槛是 40 ps：$t_{cd}=25$ ps 要 2 级；$t_{cd}=20$ ps 也正好 2 级（$30+2\times20=70$，取等号算满足）；$t_{cd}=15$ ps 要 3 级（2 级只有 60 ps，3 级才到 75 ps）。

三题的最短路径与代入值并列：

| 电路 | 最短路径 | $n_{min}$ | $t_{ccq}+n_{min}t_{cd}$ | 与 $t_{hold}=70$ ps 比 |
| --- | --- | --- | --- | --- |
| F2025f（图 10-3） | $Q\to$ 1 门$\to J/K$ | 1 | 30+25=55 ps | 55<70，违例 |
| F2026（图 10-2） | $Q\to$ XNOR $\to$ XNOR $\to D_1$ | 2 | 30+50=80 ps | 80>70，满足 |
| HW5（图 10-4） | $Q_0\to$ AND $\to D_1$ | 1 | 30+25=55 ps | 55<70，违例 |

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
| --- | --- | --- |
| $t_{hold}=70$；$t_{ccq}+t_{cd}=30+25=55$ | hold 比的是"新沿后 D 还要稳多久"与"新数据最早多久到" | 不能把 $t_{pcq}$ 拉进来：hold 关心最早到达，$t_{pcq}$ 是最迟稳定 |
| 只有 $t_{ccq}$ 与 $t_{cd}$ 两项 | 最快路径上，数据从沿到到达 $D$ 的时间是 $t_{ccq}+n_{min}t_{cd}$ | 式子里没有 $T_c$，所以不能靠降频解决；也不能用 $t_{pd}$ 替代 $t_{cd}$ |
| 代价 55 与 70 比 | $t_{hold}\le t_{ccq}+n_{min}t_{cd}$ 才满足，等价于 $n_{min}t_{cd}\ge t_{hold}-t_{ccq}=40$ ps | 不能写反：$55<70$ 是违例，不是满足；"数据到得比要求的还晚"才是安全方向 |
| F2026 的 $2$ 级 | 最短路径是 XNOR→XNOR 那 2 级，不是 3 级的 NOT→XOR→XOR | 不能用最长路径算 hold：那样会低估违例风险（这道题若用 3 级，$30+75=105$，同样满足，但过程不对） |
| "not satisfied" | 违例要让电路"慢不下来"的路径变长 | 不能写"降低频率即可"：hold 与频率无关，F2025f 的式子 55 与 $T_c$ 无关，频率再低也还是 55 |
| F2025f 算出 55，F2026 算出 80 | 两题的最短路径级数不同（1 级对 2 级），公式是同一条 | 不能把上一题的 55 照抄到下一题：级数必须按本电路的图重新数 |
| 加一级缓冲后变成 80 ps | 缓冲器本身就是一级逻辑，按门延迟表里的 $t_{cd}$ 计 | 不能以为缓冲器"不花时间"：它就是为了拖慢新数据到达而存在的 |
| 修完 hold，$f_{max}$ 从 6.8966 掉到 5.5556 GHz | 缓冲器把最短路径拉长了，而这道题六条路等长，它同时成了最长路径 | 不能承诺"修 hold 不掉性能"：要回头看 $n_{max}$ 有没有跟着变 |
| F2025f 的六条路等长 | 每个 J／K 前都只有一级门，$n_{max}=n_{min}=1$ | 不能以为"输入端多就有不同长度的路"：路径长度看门数，不看输入端个数 |
| F2026 最短 2 级、最长 3 级 | 同一电路里 $n_{min}\ne n_{max}$ 很正常，两问各取所需 | 不能只数一遍门就套两个公式：setup 取最大、hold 取最小，方向正好相反 |

验证方式：`python _final_work/verify/ch10-verify.py` 的 C 段算出 F2025f 的 $55<70$ 判违例、加一级缓冲后 $80>70$ 且 $f_{max}=5.5556$ GHz；B 段算出 F2026 的 $30+2\times25=80>70$ 判满足，并输出"原卷把 $t_{cd}$ 写成了 $t_{pd}$"的对照；D 段算出 HW5 的 $55<70$ 判违例，全部断言通过。

### 易错点

- **用 $t_{pd}$ 算 hold**。这是 F2026 官方答案犯过的错（$30+2\times35=100$）。hold 走最短路径，必须用最小延迟 $t_{cd}=25$ ps，正确值是 80 ps。抄答案时看清楚：结论没变，但代入的数错了。
- **以为降频能救 hold**。hold 式子里没有 $T_c$，频率降到 1 Hz 也不影响；只能改电路（加缓冲器、加门）。
- **加缓冲器一定不影响频率**。若电路里所有路径等长（如 F2025f 全是 1 级），把缓冲器加在"最短路径"上就等于加在最长路径上，$f_{max}$ 会跟着降：$145$ ps → $180$ ps。
- **把 hold 的结论写反**。$t_{ccq}+t_{cd}\ge t_{hold}$ 才 satisfy；算出 55 与 70 时，55 小是坏消息。
- **忘记 $\overline{Q}$ 不算门**。触发器自带的 $\overline{Q}$ 端不消耗门延迟，路径从它出发与从 $Q$ 出发计数相同。
- **把缓冲器加在最长路径上**。hold 只看最短路径，加在最长路径上既修不了 hold，又白白拉低 $f_{max}$，是两头都不划算的做法。
- **取等号当成违例**。$t_{ccq}+n_{min}t_{cd}=t_{hold}$ 时算满足；例如 $t_{cd}$ 取 20 ps 时 F2026 的 $30+2\times20=70$，正好卡线，仍判 satisfy。
- **以为"最短路径"指图上画线最短**。最短是门数最少、延迟最小，跟连线画得多长无关；数门，不量长度。
- **只算一条路径就下结论**。F2026 要扫过 $D_1$（2 级）与 $D_0$（3 级）两条：hold 取 2 级、setup 取 3 级，只算一条有两处会错。

### 变体

- 若 $t_{cd}$ 更小（例如 20 ps）：F2025f 的 $30+20=50<70$ 更严重；F2026 的 $30+2\times20=70$，刚好 $70\ge70$ 满足（取等号也算满足）。
- 若换成长路径已为 3 级、最短路径 1 级的电路：给最短路径加缓冲器不影响 $f_{max}$（最长路径没变），这是"修 hold 不影响频率"的常见情形。
- 若卷面把时钟偏斜（clock skew）加进来：setup 与 hold 两条式子各多一项 $t_{skew}$，setup 变宽松、hold 变严格。本课程三套卷都没出现，遇到时按讲义口径补项即可。
- 若题目还问 "what is the maximum clock frequency after the fix"：先按修完的电路重新数最长路径，再取 $1/T_{min}$。F2025f 加缓冲后六条路等长，$T_{min}=180$ ps，答案 5.5556 GHz。

修 hold 的办法不外三种，代价各不相同：

| 修法 | 做法 | 代价 |
| --- | --- | --- |
| 串缓冲器 | 在最短路径上串 1–2 级 | 若该路径同时是最长路径（如 F2025f 六条路等长），$f_{max}$ 跟着下降 |
| 串两级反相器 | 逻辑不变，只把新数据到达时间往后推 | 延迟与缓冲器相同，还多占面积，答题时直接写"缓冲器"即可 |
| 改逻辑、重画 | 让每条 FF→FF 路径都至少两级 | 要重做组合逻辑，只在设计题里出现，计算题不必写 |
- 若题目问"maximum safe clock frequency considering both constraints"：两个约束都要满足，取二者中更严的那个——通常 setup 给出的频率上限更低，hold 与频率无关，只决定电路能不能工作。
- 若题目只问 "Is the hold time constraint violated?"：答 yes／no 加一行数值代入即可，不必写修补方案，多写不扣分但占时间。
- 若 hold 违例而 setup 还有富余：优先加缓冲器；若 setup 已经卡在边缘（例如 $T_{min}$ 与卷面周期只差几 ps），加缓冲器会同时拉低 $f_{max}$，宁可重画组合逻辑。
- 若 $t_{hold}$ 变小（例如 40 ps）：F2025f 的 $55>40$ 立刻满足，违例消失。参数一改结论就翻转，说明这类题不能背结论，只能背流程。
- 若题目的门延迟表里没有缓冲器这一行：缓冲器按一级门计，$t_{cd}$ 与 $t_{pd}$ 都取表里的门延迟值，不要自己编一个更小的数。
- 若 hold 满足但余量很小（例如 80 对 70 只差 10 ps）：结论照写 satisfy，可以补一句余量，方便回头检查有没有漏算一级门。
