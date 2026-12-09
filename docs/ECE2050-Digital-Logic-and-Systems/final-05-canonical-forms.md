---
title: 标准形式与逻辑互转（Canonical Forms）
---

# 05 标准形式与逻辑互转

> **真题分布**：F2024 Q3（10 分）· F2025s Q4(1)(2)（6 分）· F2025f Q3(3)（4 分）—— 共 3 题 6 小问 20 分
> **考频**：★★★★☆（四套卷有三套出现；F2024 与 F2025s 都是"真值表 → 标准式"的连续小问）

> **一句话**：一份真值表同时是两种标准式的底稿——把 1 的行按"1 取原变量、0 取反变量"抄成积项再相加，就是标准 SOP；把 0 的行按"0 取原变量、1 取反变量"抄成和项再相乘，就是标准 POS。

## 这个课题在考什么

- 本章不做化简，只做"换一种写法"：标准式的每一项都必须含全部变量，所以只有"数行、抄对、别漏"三个动作。
- 卷面有两种入口：直接给布尔表达式要标准式（F2024 Q3(2)(3)、F2025f Q3(3)），或给一段文字场景，先建真值表再写 POS（F2025s Q4(1)(2)）。
- 每小问 2–4 分，评分只看最终式的项数与每项的变量组合。中间过程写一两行即可，但漏一项、重一项、下标错一位就是整问的分。
- 措辞固定：`standard Product Of Sums (POS) form`、`standard Sum Of Products (SOP) form`、`truth table`、`derive … from the truth table`，看到就能对号。

本章和期中的[第 06 章 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/midterm-06-canonical-forms-and-logic-conversion) 是同一主题，期末只考"换算"这三段；化成最简式、画卡诺图属于[第 06 章 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Develop a truth table for … | 列 $2^n$ 行 0/1 表，读出输出为 1 的行 | 2–3 |
| … derive the logic expression in standard POS form from the truth table | 数 0 行，写成最大项之积 | 3 |
| Convert … into the standard POS form（原式是积之和） | 数 0 行，写成最大项之积 | 4 |
| Convert … into the standard SOP form（原式含括号相乘） | 乘开成积之和，再把每个积项补全 | 4 |
| … to standard Product-of-Sum (POS) form（原式是和之积） | 每个和项补缺变量，去重 | 4 |

## 必备知识

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 最小项（minterm）$m_i$ | 行号 $i$ 对应的**一个积项**：第 $k$ 位为 1 就写 $P_k$、为 0 就写 $\overline{P_k}$（1 取原变量、0 取反变量）。3 变量时 $m_0=\overline{A}\,\overline{B}\,\overline{C}$、$m_3=\overline{A}BC$、$m_6=AB\overline{C}$ | "Convert … into standard SOP" 时，每个 1 行抄成一个 $m_i$ |
| 2 | 最大项（maxterm）$M_i$ | 行号 $i$ 对应的**一个和项**：第 $k$ 位为 0 就写 $P_k$、为 1 就写 $\overline{P_k}$（0 取原变量、1 取反变量）。3 变量时 $M_0=A+B+C$、$M_3=A+\overline{B}+\overline{C}$、$M_6=\overline{A}+\overline{B}+C$ | "Convert … into standard POS" 时，每个 0 行抄成一个 $M_i$ |
| 3 | 编号约定 | $n$ 个变量按题目书写顺序排，第一个是最高位。$A$ 为最高位时，行号 $=A\cdot2^{n-1}+B\cdot2^{n-2}+\cdots$：$ABC=011$ 是行 3，$ABC=110$ 是行 6 | 所有题都用这个约定，行号错整题错 |
| 4 | 标准 SOP（sum of minterms） | 所有 1 行对应的最小项相加：$f=\sum m(S_1)$，$S_1$ 是 $f=1$ 的行号集合 | 题目写 "standard Sum Of Products (SOP) form" |
| 5 | 标准 POS（product of maxterms） | 所有 0 行对应的最大项相乘：$f=\prod M(S_0)$，$S_0$ 是 $f=0$ 的行号集合 | 题目写 "standard Product Of Sums (POS) form" |
| 6 | $M_i=\overline{m_i}$ | 把 $m_i$ 整个取反：积变和、每个变量取反。$m_3=\overline{A}BC$ 取反得 $A+\overline{B}+\overline{C}$，正是 $M_3$ | 记不住 POS 规则时，先写 $m_i$ 再整体取反 |
| 7 | 个数校验 | 同一函数 $\#m+\#M=2^n$。例：F2024 Q3(2) 的 1 行 5 个、0 行 11 个，$5+11=16$；11 个最大项是 $M_0,M_1,M_2,M_4,M_5,M_6,M_8,M_9,M_{10},M_{12},M_{13}$ | 写完立刻点项数 |
| 8 | 反函数与两组下标 | 反函数的标准 SOP 是 $\overline{f}=\sum m(S_0)$，$S_0$ 是 $f=0$ 的行，与 $f$ 的 1 行集合 $S_1$ 不是同一组；另一条式子 $\overline{\sum m(S_1)}=\prod M(S_1)$ 说的是"把 $f$ 的最小项和整体取反等于同下标的最大项积" | 用德摩根从 SOP 推 POS 时用第二条 |
| 9 | 符号区别 | $m$ 小写、下标跟 1 行；$M$ 大写、下标跟 0 行。$\sum$ 配 $m$（相加），$\prod$ 配 $M$（相乘）。$\sum m(S)$ 与 $\prod M(S)$ 用同一组 $S$ 时互为反函数，不能把 $S$ 换成补集 | 落笔前先看要 $\sum$ 还是 $\prod$ |

最容易混的是两处。第一处是编号方向：$A$ 是最高位，所以 $ABC=011$ 的行号是 3 不是 6，最高位搞反整套下标全错。第二处是两种标准式里变量的取法相反：最小项"1 取原变量"，最大项"0 取原变量"，同时 $\sum$ 只数 1 行、$\prod$ 只数 0 行。记"小写对 1、大写对 0"就不会串。

3 变量的完整编号表，考试直接查：

| 行号 | $ABC$ | 最小项 $m_i$ | 最大项 $M_i$ |
|---|---|---|---|
| 0 | 000 | $\overline{A}\,\overline{B}\,\overline{C}$ | $A+B+C$ |
| 1 | 001 | $\overline{A}\,\overline{B}C$ | $A+B+\overline{C}$ |
| 2 | 010 | $\overline{A}B\overline{C}$ | $A+\overline{B}+C$ |
| 3 | 011 | $\overline{A}BC$ | $A+\overline{B}+\overline{C}$ |
| 4 | 100 | $A\overline{B}\,\overline{C}$ | $\overline{A}+B+C$ |
| 5 | 101 | $A\overline{B}C$ | $\overline{A}+B+\overline{C}$ |
| 6 | 110 | $AB\overline{C}$ | $\overline{A}+\overline{B}+C$ |
| 7 | 111 | $ABC$ | $\overline{A}+\overline{B}+\overline{C}$ |

4 变量按同样规律扩到 16 行：$m_0=\overline{A}\,\overline{B}\,\overline{C}\,\overline{D}$，$m_9=A\overline{B}\,\overline{C}D$，$m_{14}=ABC\overline{D}$，$M_9=\overline{A}+B+C+\overline{D}$，$M_{14}=\overline{A}+\overline{B}+\overline{C}+D$。

## 一条通式与一张归纳表

任何本章题按下面 7 步走：

1. **数变量、定行数**：表达式里出现的变量按字母顺序排好，第一个记为最高位；$n$ 个变量 → $2^n$ 行，行号从 0 到 $2^n-1$。
2. **写输入列**：最高位 A 连写 $2^{n-1}$ 个 0、$2^{n-1}$ 个 1；下一位每 $2^{n-2}$ 行换一次；最低位每行换一次。
3. **逐行求值**：把这一行的 0/1 代进原式，得输出列。式子里每个乘积项先单独算 0/1，再取或。
4. **分两堆**：输出为 1 的行号集合 $S_1$，为 0 的行号集合 $S_0$；两堆个数之和等于 $2^n$。
5. **要 SOP**：对每个 $i\in S_1$ 写 $m_i$（1 取原变量、0 取反变量），相加，按行号排序。
6. **要 POS**：对每个 $i\in S_0$ 写 $M_i$（0 取原变量、1 取反变量），相乘，按行号排序。
7. **回代互检**：把写出的标准式按 $2^n$ 行代值，必须与原式逐行相同；再点一次项数。

| 看到卷面上的这句话 | 题型 | 用哪条规则 | 跳到 |
|---|---|---|---|
| "Develop a truth table for …" | 05.1 | 逐行代入，数 1 的行 | 题型 05.1 |
| 文字场景 + "develop the truth table" | 05.2 | 规则先翻成"条件个数 → 输出"，再展成行 | 题型 05.2 |
| "Convert … into the standard POS"（原式是积之和） | 05.3 | 数 0 行，写成 $\prod M$ | 题型 05.3 |
| "Convert … into the standard SOP"（原式含括号相乘） | 05.4 | 乘开成积之和，按覆盖行补全 | 题型 05.4 |
| "… to standard POS form"（原式已是和之积） | 05.5 | 每个和项缺变量就加 $X\overline{X}$ 再拆，去重 | 题型 05.5 |
| 分不清 $\sum m$ 与 $\prod M$ | — | 小写 $m$ 对 1 行、大写 $M$ 对 0 行；$\sum$ 配 $m$、$\prod$ 配 $M$；$M_i=\overline{m_i}$ | 必备知识第 1–9 条 |

**落笔前的三道互检**：① 项数：$\#m+\#M=2^n$（5 个 1 行 + 11 个 0 行 = 16）；② 规则：SOP 只数 1 行、POS 只数 0 行，且最大项里"0 取原变量"；③ 编号：最高位是书写顺序的第一个字母（$A$），$ABC=011$ 是行 3 不是行 6。

---

## 题型 05.1 列真值表并读出 1 的行

### 识别特征

- 卷面给一个与或式（几项积相加），要求 "Develop a truth table"。
- 变量 2–4 个、项数 2–4 个，通常带单变量上划线（$\overline{A}$ 只盖一个字母）。
- 可能只要求真值表，也可能进一步问"输出为 1 的是哪几行"或最小项下标。
- 变量一多就用逐行代入，别指望用公式直接数——代入最稳，8 行或 16 行都花不了两分钟。

### 原题

> **来源**：F2024 Q3(1)（2 分）· PDF p3

> (1) (2 points) Develop a truth table for $\overline{A}BC + \overline{A}\,\overline{B}C + AB\overline{C}$

同一大题的 (2)(3) 分别是"积之和转标准 POS"与"和之积转标准 SOP"，见题型 05.3、05.4。

### 官方答案

| $A$ | $B$ | $C$ | $X$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |

官方只给这张表。由表读出：$X=1$ 的行是 001、011、110，即 $m_1,m_3,m_6$，若写成最小项和是 $X=\sum m(1,3,6)=\overline{A}\,\overline{B}C+\overline{A}BC+AB\overline{C}$。

### 解题步骤

**第 1 步：数变量定行数。** 式子里出现 $A,B,C$ 三个变量，按书写顺序 $A$ 最高位 $\to$ 8 行，行号 0–7。

**第 2 步：写输入列。** A 连写 4 个 0、4 个 1；B 每 2 行换一次；C 每行换一次，得到 000、001、010、011、100、101、110、111。

**第 3 步：拆项看条件。** 三项都是三个变量全出现的积项，所以每一项只在一行等于 1：

| 积项 | 它为 1 的条件 | 覆盖的行 |
|---|---|---|
| $\overline{A}BC$ | $A=0,\ B=1,\ C=1$ | 011（行 3） |
| $\overline{A}\,\overline{B}C$ | $A=0,\ B=0,\ C=1$ | 001（行 1） |
| $AB\overline{C}$ | $A=1,\ B=1,\ C=0$ | 110（行 6） |

三项的条件互不重叠，所以 $X$ 恰好有 3 个 1。

**第 4 步：逐行代入填 X 列。** 中间量也列出来，方便对错：

| 行 | $ABC$ | $\overline{A}BC$ | $\overline{A}\,\overline{B}C$ | $AB\overline{C}$ | $X$ |
|---|---|---|---|---|---|
| 0 | 000 | 0 | 0 | 0 | 0 |
| 1 | 001 | 0 | 1 | 0 | 1 |
| 2 | 010 | 0 | 0 | 0 | 0 |
| 3 | 011 | 1 | 0 | 0 | 1 |
| 4 | 100 | 0 | 0 | 0 | 0 |
| 5 | 101 | 0 | 0 | 0 | 0 |
| 6 | 110 | 0 | 0 | 1 | 1 |
| 7 | 111 | 0 | 0 | 0 | 0 |

**第 5 步：读 1 的行号。** 把 1 的行按 $ABC$ 写成二进制再换十进制：$001\to1$、$011\to3$、$110\to6$，即 $m_1,m_3,m_6$。

**第 6 步：需要时写成标准 SOP。** 按行号顺序把三个最小项相加：$X=m_1+m_3+m_6=\overline{A}\,\overline{B}C+\overline{A}BC+AB\overline{C}$。官方原式的书写顺序是 $m_3,m_1,m_6$，集合相同。

### 答案复盘

| 行 | $ABC$ | $X$ | 这一行为什么是这个值 |
|---|---|---|---|
| 0 | 000 | 0 | 三项分别要求 $A=0,B=1,C=1$、$A=0,B=0,C=1$、$A=1,B=1,C=0$，本行一个都不满足 |
| 1 | 001 | 1 | 只有第二项满足（$A=0,B=0,C=1$） |
| 2 | 010 | 0 | 三项条件都不满足（第三项要 $A=1$，本行 $A=0$） |
| 3 | 011 | 1 | 只有第一项满足（$A=0,B=1,C=1$） |
| 4 | 100 | 0 | 第三项要求 $B=1$，本行 $B=0$ |
| 5 | 101 | 0 | 三项都不满足 |
| 6 | 110 | 1 | 只有第三项满足（$A=1,B=1,C=0$） |
| 7 | 111 | 0 | 三项分别含 $\overline{A}$、$\overline{A}\,\overline{B}$、$\overline{C}$，本行三者全为 1，三项全灭 |

验证方式：用 Python 按 8 种输入逐行代原式求值，得到 $X=[0,1,0,1,0,0,1,0]$，与官方 X 列逐项一致；再用脚本把 1 的行号列出来是 $[1,3,6]$。

### 易错点

- **上划线读成整项取反**。$\overline{A}BC$ 是 $(\overline{A})\cdot B\cdot C$，不是 $\overline{ABC}$。原卷 PNG 上横线只盖住 $A$ 一个字。若误读成整项取反，$m_0,m_2,m_4,m_5$ 四行会从 0 变 1，与官方表冲突；注意 $m_7$ 两版都是 0，别拿它当检查点。
- **行号方向搞反**。$ABC$ 三位里 A 是最高位，所以 001 是 1 号不是 4 号；按 C 最高位读，1 的行会变成 4、6、3。
- **以为"几个积项就有几个 1"**。本题三项都含全部变量且条件不重叠，所以 1 的个数等于项数；积项一旦缺变量就会覆盖多行，比如 $ABC+CD$ 两项覆盖 5 行，必须逐行算。
- **表格不写表头或变量顺序换掉**。真值表要写 $A,B,C,X$ 四列；列序换了但按旧顺序读下标，编号会错。
- **只给表不写行号**。题目若问 "which rows" 或 "minterms"，要写成 $m_1,m_3,m_6$，不能只圈表格。

### 变体

- 若本题改问标准 POS：0 行是 0、2、4、5、7 号，答案是 5 个最大项之积 $\prod M(0,2,4,5,7)$。
- 若把第一项写成缺变量的 $\overline{A}B$：该项覆盖 010、011 两行，1 的个数从 3 变 4，行号集合变成 $\{1,2,3,6\}$。
- 4 变量表达式：行数换 16 行，输入列 A 连写 8 个 0、8 个 1，B 每 4 行换一次，其余同理，行号 0–15。
- 若题目直接问"这个式子是哪个最小项集合"，跳过填表，按第 3 步把每项的覆盖行并起来即可。

---

## 题型 05.2 建真值表、写标准 POS（文字场景）

### 识别特征

- 题干是一段"什么条件下亮灯/报警"的文字，第 (1) 问建真值表，第 (2) 问写标准 POS。
- 文字里有 "only one"、"any two"、"all three" 这类数量条件，要逐句翻译成"行条件"。
- 检测类题常有两个输出（$Z_1$、$Z_2$），每个输出各自数 0 行、各自写 POS。
- 后续小问可能要求用译码器/门电路实现，那一步不属于本章。

### 原题

> **来源**：F2025s Q4(1)(2)（6 分）· PDF p4

> 4. (10 points) A lab in CUHKSZ uses two LEDs to display the fault status of three devices (A, B and C). The yellow LED (Z1) turns on if only one device has faults, the red LED (Z2) turns on if any two devices have faults. Both yellow and red LEDs turn on if all three devices have fault detected. Please design a logic circuit to realize the above functions. Note that "fault detected" and "LED on" are represented with logic high ('1'), "no fault" and "LED off" are represented with logic low ('0');
> (1) (3 points) Please develop the truth table for the scenario.
> (2) (3 points) Please derive the logic expression in standard Product of Sum (POS) form from the truth table.

同题 (3)（4 分）要求用一个 74HC138 译码器加必要门电路实现 (2) 的表达式，属于第 07 章。

### 官方答案

| $A$ | $B$ | $C$ | $Z_1$ | $Z_2$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

$$Z_1=(A+B+C)(A+\overline{B}+\overline{C})(\overline{A}+B+\overline{C})(\overline{A}+\overline{B}+C)$$
$$Z_2=(A+B+C)(A+B+\overline{C})(A+\overline{B}+C)(\overline{A}+B+C)$$

### 解题步骤

**第 1 步：先把文字翻成"故障个数 k → 两灯"的规则表。** 三个设备 A、B、C 的故障个数 k 就是三个输入里 1 的个数：

| 故障个数 k | 题干哪一句管它 | $Z_1$ | $Z_2$ |
|---|---|---|---|
| 0 | "no fault" | 0 | 0 |
| 1 | "only one device has faults" | 1 | 0 |
| 2 | "any two devices have faults" | 0 | 1 |
| 3 | "Both … turn on if all three devices have fault detected" | 1 | 1 |

最容易漏的是 k=3：第一句说"只有一个"时黄灯亮，第三句又说三个都故障时两灯都亮，第三句把 k=3 这一行的 $Z_1$ 改成了 1。按更具体的那句，$Z_1(111)=1$。

**第 2 步：把 k 展开成 8 行。** k=0 只有 000；k=1 是 001、010、100；k=2 是 011、101、110；k=3 是 111。

**第 3 步：填表。** 结果就是官方答案那张 8 行表。

**第 4 步：数 $Z_1$ 的 0 行。** $Z_1=0$ 的行是 000、011、101、110，共 4 行 $\to$ 4 个最大项；$Z_1=1$ 的行是 001、010、100、111，共 4 行，$4+4=8$ 校验通过。

**第 5 步：每个 0 行写一个最大项。** 变量取 0 写原字母、取 1 写反变量，按 $A,B,C$ 顺序：

| 0 行 | 行号 | $ABC$ | 最大项 |
|---|---|---|---|
| 000 | 0 | 0 0 0 | $A+B+C$ |
| 011 | 3 | 0 1 1 | $A+\overline{B}+\overline{C}$ |
| 101 | 5 | 1 0 1 | $\overline{A}+B+\overline{C}$ |
| 110 | 6 | 1 1 0 | $\overline{A}+\overline{B}+C$ |

四项相乘即 $Z_1$ 的标准 POS。

**第 6 步：对 $Z_2$ 重复一遍。** $Z_2=0$ 的行是 000、001、010、100，最大项依次为 $A+B+C$、$A+B+\overline{C}$、$A+\overline{B}+C$、$\overline{A}+B+C$，四项相乘即 $Z_2$ 的标准 POS。

**第 7 步：互检。** 两个输出各 4 个 0 行、4 个 1 行，各 4 项最大项；把两个 POS 按 8 行代值，应与官方表逐行一致。

### 答案复盘

| 最大项（$Z_1$ 的） | 下标 | 它在哪一行等于 0 | 该行 $Z_1$ |
|---|---|---|---|
| $A+B+C$ | $M_0$ | 000 | 0 |
| $A+\overline{B}+\overline{C}$ | $M_3$ | 011 | 0 |
| $\overline{A}+B+\overline{C}$ | $M_5$ | 101 | 0 |
| $\overline{A}+\overline{B}+C$ | $M_6$ | 110 | 0 |

| 最大项（$Z_2$ 的） | 下标 | 它在哪一行等于 0 | 该行 $Z_2$ |
|---|---|---|---|
| $A+B+C$ | $M_0$ | 000 | 0 |
| $A+B+\overline{C}$ | $M_1$ | 001 | 0 |
| $A+\overline{B}+C$ | $M_2$ | 010 | 0 |
| $\overline{A}+B+C$ | $M_4$ | 100 | 0 |

两个输出各用各的 0 行，不能互相套：$Z_1$ 的 0 行是 $\{0,3,5,6\}$，$Z_2$ 的 0 行是 $\{0,1,2,4\}$。

验证方式：用 Python 对 8 种输入分别求 $Z_1,Z_2$，与官方真值表逐行一致；再把官方 4 项 POS 按 8 行代值，也逐行一致；两个输出的 0 行集合分别为 $\{0,3,5,6\}$ 与 $\{0,1,2,4\}$。

### 易错点

- **漏读第三句，$Z_1$ 在 111 行写 0**。这是本题唯一但致命的分歧点：按"only one"理解，$Z_1$ 只有 3 个 1、5 个 0，POS 会多一个 $M_7$ 变成 5 项，整问错。第三句"all three 时两灯都亮"更具体，必须优先。
- **两个输出共用一套 0 行**。$Z_1$ 与 $Z_2$ 的 0 行集合不同，各写各的四个最大项。
- **把 POS 写成加法**。POS 是"0 行"的事：项与项之间相乘、括号内相加；写成 $M_0+M_3+\cdots$ 就是 SOP 的格式，直接错。
- **最大项里变量取法照搬最小项**。最小项"1 取原变量"，最大项相反：0 取原变量、1 取反变量。写完后拿 $M_3=A+\overline{B}+\overline{C}$ 代 011 验一下，应为 0。
- **项数数错**。$Z_1$ 有 4 个 0 行，不是 $8-3=5$ 个；$Z_1$ 的 1 行是 4 个（含 111），不是 3 个。

### 变体

- 若把第二句改成 "the red LED turns on if exactly two devices have faults"：$Z_2$ 的 1 行只剩 011、101、110 三个，标准 POS 变 5 项 $\prod M(0,1,2,4,7)$。
- 若 (2) 改问标准 SOP：$Z_1=\sum m(1,2,4,7)=\overline{A}\,\overline{B}C+\overline{A}B\overline{C}+A\overline{B}\,\overline{C}+ABC$；$Z_2=\sum m(3,5,6,7)=\overline{A}BC+A\overline{B}C+AB\overline{C}+ABC$。前一个是三变量奇校验（异或），后一个是多数表决。
- 若设备改成 4 个（A,B,C,D）：行数变 16，k 仍是"1 的个数"，编号与项数按 16 行重新数。
- 同题 (3) 用 74HC138 译码器实现 $Z_1,Z_2$，见第 07 章。

---

## 题型 05.3 数 0 行把积之和写成标准 POS

### 识别特征

- 原式是几项积相加（SOP），要求 "Convert … into the standard POS form"。
- 变量 4 个最常见，原式通常 2–3 个积项，其中有的积项缺变量。
- 求"标准"不是"最简"：不化简，只要每项含全部变量、项数与 0 行数相等。

### 原题

> **来源**：F2024 Q3(2)（4 分）· PDF p3

> (2) (4 points) Convert $ABC + CD$ into the standard Product Of Sums (POS) form.

### 官方答案

$$ABC+CD=(A+B+C+D)(A+B+C+\overline{D})(A+B+\overline{C}+D)(A+\overline{B}+C+D)$$
$$\quad\cdot(A+\overline{B}+C+\overline{D})(A+\overline{B}+\overline{C}+D)(\overline{A}+\overline{B}+C+D)(\overline{A}+\overline{B}+C+\overline{D})$$
$$\quad\cdot(\overline{A}+B+C+D)(\overline{A}+B+C+\overline{D})(\overline{A}+B+\overline{C}+D)$$

共 11 项。官方顺序是 $M_0,M_1,M_2,M_4,M_5,M_6,M_{12},M_{13},M_8,M_9,M_{10}$，不是按行号递增；集合与按行号排的 $M_0,M_1,M_2,M_4,M_5,M_6,M_8,M_9,M_{10},M_{12},M_{13}$ 完全相同。

### 解题步骤

**第 1 步：数变量。** $A,B,C,D$ 四个，$A$ 最高位 $\to$ 16 行，行号 0–15。

**第 2 步：算每个积项覆盖的 1 行。** 缺变量的积项覆盖多行：

| 积项 | 为 1 的条件 | 覆盖的行 |
|---|---|---|
| $ABC$ | $A=1,B=1,C=1$，$D$ 任意 | 1110（14）、1111（15） |
| $CD$ | $C=1,D=1$，$A,B$ 任意 | 0011（3）、0111（7）、1011（11）、1111（15） |

**第 3 步：并集。** 1 行 $=\{3,7,11,14,15\}$，共 5 行；其中 15 被两项同时覆盖，只算一次。

**第 4 步：0 行 = 16 行去掉这 5 行。** $S_0=\{0,1,2,4,5,6,8,9,10,12,13\}$，共 11 行，$5+11=16$ 校验通过。

**第 5 步：每个 0 行写一个最大项。** 变量取 0 写原字母、取 1 写反变量：

| 0 行 | $ABCD$ | 最大项 |
|---|---|---|
| 0 | 0000 | $A+B+C+D$ |
| 1 | 0001 | $A+B+C+\overline{D}$ |
| 2 | 0010 | $A+B+\overline{C}+D$ |
| 4 | 0100 | $A+\overline{B}+C+D$ |
| 5 | 0101 | $A+\overline{B}+C+\overline{D}$ |
| 6 | 0110 | $A+\overline{B}+\overline{C}+D$ |
| 8 | 1000 | $\overline{A}+B+C+D$ |
| 9 | 1001 | $\overline{A}+B+C+\overline{D}$ |
| 10 | 1010 | $\overline{A}+B+\overline{C}+D$ |
| 12 | 1100 | $\overline{A}+\overline{B}+C+D$ |
| 13 | 1101 | $\overline{A}+\overline{B}+C+\overline{D}$ |

**第 6 步：11 项相乘。** 按行号递增写，就是上面答案的第二种顺序。

**第 7 步：互检。** 把 11 项之积按 16 行代值，应与 $ABC+CD$ 逐行相同；11 个下标正好是 0 行集合。

**解法二（代数路线，用来查错）**：先把原式化成和之积，再给每个和项补全变量：

$$ABC+CD=C(AB+D)=C(A+D)(B+D)$$

两个等号分别用了"提公因子 $C$"与 $(A+D)(B+D)=AB+AD+BD+D=AB+D$（$D$ 吸收 $AD+BD+D$）。三个因子各自补全到 4 变量：

| 因子 | 为 0 的行 | 补全后的最大项 |
|---|---|---|
| $C$ | $C=0$：0,1,4,5,8,9,12,13 | $M_0,M_1,M_4,M_5,M_8,M_9,M_{12},M_{13}$ |
| $A+D$ | $A=0,D=0$：0,2,4,6 | $M_0,M_2,M_4,M_6$ |
| $B+D$ | $B=0,D=0$：0,2,8,10 | $M_0,M_2,M_8,M_{10}$ |

三组并起来正好是 11 个下标 $\{0,1,2,4,5,6,8,9,10,12,13\}$，与数 0 行法一致。这条路线不要求写进卷面，但当你数 0 行数到一半怀疑漏项时，用它复核很快。

### 答案复盘

| 类别 | 行 | 为什么是这类 |
|---|---|---|
| $ABC=1$ 的行 | 14、15 | 第一项直接为 1，不论 $CD$ |
| $CD=1$ 的行 | 3、7、11、15 | 第二项为 1；15 已在上一类里 |
| 其余 | 0,1,2,4,5,6,8,9,10,12,13 | $ABC$ 不是 111 且 $CD$ 不是 11 $\to$ 输出 0，共 11 行 |

| 官方答案中的项 | 下标 | 对应 0 行 |
|---|---|---|
| 前 6 项 | $M_0,M_1,M_2,M_4,M_5,M_6$ | $A=0$ 的 0 行：0000、0001、0010、0100、0101、0110 |
| 后 5 项 | $M_{12},M_{13},M_8,M_9,M_{10}$ | $A=1$ 的 0 行：1100、1101、1000、1001、1010 |

验证方式：用 Python 穷举 16 行，把官方 11 项 POS 与原式逐行求值，结果全等；脚本同时列出 0 行集合，与 11 个最大项下标一一对应。

### 易错点

- **用 1 行写 POS**。POS 数的是 0 行；用 5 个 1 行写 5 个最大项，整题方向就错了。
- **反变量范围写错**。行 13 是 1101：$A=1$ 写 $\overline{A}$、$B=1$ 写 $\overline{B}$、$C=0$ 写 $C$、$D=1$ 写 $\overline{D}$，得 $\overline{A}+\overline{B}+C+\overline{D}$；把"取反"套到 0 上会得到 $\overline{A}+\overline{B}+\overline{C}+D$ 之类，代进去就不是 0 了。
- **以为 $ABC$ 覆盖 8 行**。$ABC$ 三项都出现、没有缺变量，只覆盖 $m_{14},m_{15}$ 两行；真正覆盖 4 行的是 $CD$ 这种两项的积。
- **漏项或重项**。11 项要写全；$m_{15}$ 同时被两个积项覆盖，但它是 1 行，本就不进 POS，别把它算进 0 行。
- **与 SOP 混淆**。本题的标准 SOP 是 $\sum m(3,7,11,14,15)$ 五项；标准 POS 是 11 项，两个答案一个 5 项一个 11 项，项数互为补。
- **照抄官方顺序**。官方 11 项不是按行号递增；自己按行号写更稳，判卷看集合。

### 变体

- 若问标准 SOP：$\sum m(3,7,11,14,15)=\overline{A}\,\overline{B}CD+\overline{A}BCD+A\overline{B}CD+ABC\overline{D}+ABCD$。
- 若原式改成 $AB+CD$：1 行 $\{3,7,11,12,13,14,15\}$ 共 7 行，0 行 9 个 $\{0,1,2,4,5,6,8,9,10\}$，标准 POS 是 9 项。
- 3 变量版本：行数 8，方法不变；例如 $AB+C$ 的 1 行是 $\{1,3,5,6,7\}$，0 行是 $\{0,2,4\}$，POS 三项。
- 若积项本身带反变量（如 $A\overline{B}+CD$）：覆盖行要把"反变量=0"也算进去，逐行代入即可。

---

## 题型 05.4 乘开括号把和之积写成标准 SOP

### 识别特征

- 原式含括号相乘（和之积或"和 × 积"的混合式），要求 "Convert … into the standard SOP form"。
- 常见形态 $(A+B)(BC+D)$：一个括号是纯和项，另一个是"积 + 变量"。
- 必须先乘开成"积之和"，再补缺变量；不能直接照括号抄成 SOP。

### 原题

> **来源**：F2024 Q3(3)（4 分）· PDF p3

> (3) (4 points) Convert $(A+B)(BC+D)$ into the standard Sum Of Products (SOP) form.

### 官方答案

$$(A+B)(BC+D)=\overline{A}B\overline{C}D+\overline{A}BCD+\overline{A}BC\overline{D}+AB\overline{C}D+ABCD+ABC\overline{D}+A\overline{B}\,\overline{C}D+A\overline{B}CD$$

共 8 项。官方顺序是 $m_5,m_7,m_6,m_{13},m_{15},m_{14},m_9,m_{11}$，集合与按行号排的 $m_5,m_6,m_7,m_9,m_{11},m_{13},m_{14},m_{15}$ 相同。

### 解题步骤

**第 1 步：乘开成积之和。**

$$(A+B)(BC+D)=A\cdot BC+A\cdot D+B\cdot BC+B\cdot D=ABC+AD+BC+BD$$

注意 $B\cdot BC=BC$（$B\cdot B=B$），这一步丢掉一个 $B$ 或写成 $B^2C$ 都会让后面少行。

**第 2 步：数变量。** $A,B,C,D$ 四个，$A$ 最高位 $\to$ 16 行，行号 0–15。

**第 3 步：算每个积项的覆盖行。** 缺变量的积项覆盖多行：

| 积项 | 为 1 的条件 | 覆盖的行 |
|---|---|---|
| $ABC$ | $A=1,B=1,C=1$，$D$ 任意 | 14、15 |
| $AD$ | $A=1,D=1$，$B,C$ 任意 | 9、11、13、15 |
| $BC$ | $B=1,C=1$，$A,D$ 任意 | 6、7、14、15 |
| $BD$ | $B=1,D=1$，$A,C$ 任意 | 5、7、13、15 |

**第 4 步：并集去重。** 4 个积项共覆盖 $2+4+4+4=14$ 次，去重后是 8 行 $\{5,6,7,9,11,13,14,15\}$。重复的是 $m_7$（$BC$ 与 $BD$）、$m_{13}$（$AD$ 与 $BD$）、$m_{14}$（$ABC$ 与 $BC$）、$m_{15}$（四项都覆盖）。

**第 5 步：每个 1 行写一个最小项。** 变量取 1 写原字母、取 0 写反变量：

| 行 | $ABCD$ | 最小项 |
|---|---|---|
| 5 | 0101 | $\overline{A}B\overline{C}D$ |
| 6 | 0110 | $\overline{A}BC\overline{D}$ |
| 7 | 0111 | $\overline{A}BCD$ |
| 9 | 1001 | $A\overline{B}\,\overline{C}D$ |
| 11 | 1011 | $A\overline{B}CD$ |
| 13 | 1101 | $AB\overline{C}D$ |
| 14 | 1110 | $ABC\overline{D}$ |
| 15 | 1111 | $ABCD$ |

**第 6 步：按行号排序相加。** 8 项之和即标准 SOP。

**第 7 步：互检。** 把 8 项之和与原式逐行代值，16 行应全等；$8+8=16$，0 行恰好 8 个。

### 答案复盘

| 官方答案中的项 | 行号 | 由哪个积项覆盖 |
|---|---|---|
| $\overline{A}B\overline{C}D$ | 5 | $BD$ |
| $\overline{A}BC\overline{D}$ | 6 | $BC$ |
| $\overline{A}BCD$ | 7 | $BC$ 与 $BD$，只写一次 |
| $A\overline{B}\,\overline{C}D$ | 9 | $AD$ |
| $A\overline{B}CD$ | 11 | $AD$ |
| $AB\overline{C}D$ | 13 | $AD$ 与 $BD$，只写一次 |
| $ABC\overline{D}$ | 14 | $ABC$ 与 $BC$，只写一次 |
| $ABCD$ | 15 | 四项都覆盖，只写一次 |

| 展开式里的积项 | 覆盖行 | 说明 |
|---|---|---|
| $ABC$ | 14、15 | 三项全出现，只覆盖 2 行 |
| $AD$ | 9、11、13、15 | 缺 $B,C$，覆盖 4 行 |
| $BC$ | 6、7、14、15 | 缺 $A,D$，覆盖 4 行 |
| $BD$ | 5、7、13、15 | 缺 $A,C$，覆盖 4 行 |

验证方式：用 Python 逐行比较原式与 8 项之和，16 行全等；再把乘开的 $ABC+AD+BC+BD$ 与原式逐行比较，也全等；脚本列出 1 行集合为 $\{5,6,7,9,11,13,14,15\}$。

### 易错点

- **照抄括号**。把 $(A+B)(BC+D)$ 直接当标准 SOP，0 分；标准 SOP 必须是若干个"全变量积项"相加。
- **$B\cdot BC$ 算错**。正确是 $B\cdot BC=BC$；写成 $B^2C$ 不规范，漏掉这个积项则 $m_6,m_7,m_{14},m_{15}$ 全丢。
- **补变量只补一项**。每个积项缺几个变量就乘几对 $(X+\overline{X})$：$ABC$ 缺 $D$ 乘 $(D+\overline{D})$；$AD$ 缺 $B,C$ 乘 $(B+\overline{B})(C+\overline{C})$，得到 4 项。
- **忘记去重**。$ABCD$ 被四个积项各覆盖一次，展开时会出现 4 遍；标准 SOP 里只写一次。
- **行号代错**。$AD$ 覆盖 9、11、13、15 四行（$A=1$ 且 $D=1$），不是 8、10、12、14（那是 $A=1$ 且 $D=0$）。
- **项数不够**。8 项必须写全，用 $8+8=16$ 互检；少一项就是少一个 1 行。

### 变体

- 若问标准 POS：0 行是 $\{0,1,2,3,4,8,10,12\}$，8 个最大项之积。
- 若原式改成 $(A+B)(C+D)$：乘开得 $AC+AD+BC+BD$，4 项各覆盖 4 行，共 16 次覆盖，去重后 9 行 $\{5,6,7,9,10,11,13,14,15\}$。
- 若括号里是三个和项相乘（如 $(A+B)(A+C)(B+C)$）：先两两乘开再乘第三项，之后仍按"覆盖行 → 去重 → 写最小项"走。

---

## 题型 05.5 补全和项变量写成标准 POS

### 识别特征

- 原式已经是和之积，但每个括号里变量不全，要求 "to standard POS form"。
- 括号里可能先出现乘积（如 $A\overline{C}+B$），它不是"和项"，必须先分配成两个和项的乘积。
- 变量 3 个最常见，8 行；补全后要去重。

### 原题

> **来源**：F2025f Q3(3)（4 分）· PDF p3

> (3) (4 points) Please convert the logic expression $(A\overline{C}+B)(A+C)$ to standard Product-of-Sum (POS) form.

### 官方答案

$$(A\overline{C}+B)(A+C)=(A+B)(\overline{C}+B)(A+C)$$
$$=(A+B+C\overline{C})(A\overline{A}+B+\overline{C})(A+C+B\overline{B})$$
$$=(A+B+C)(A+B+\overline{C})(\overline{A}+B+\overline{C})(A+\overline{B}+C)$$

### 解题步骤

**第 1 步：数变量。** $A,B,C$ 三个，$A$ 最高位 $\to$ 8 行。

**第 2 步：把"积 + 变量"的括号分配成纯和项。** 用 $X+YZ=(X+Y)(X+Z)$，取 $X=B$、$Y=A$、$Z=\overline{C}$：

$$A\overline{C}+B=(A+B)(\overline{C}+B)$$

验算：$(A+B)(\overline{C}+B)=A\overline{C}+AB+B\overline{C}+B=B+A\overline{C}$，正确。原式因此变成三个和项的乘积 $(A+B)(\overline{C}+B)(A+C)$。

**第 3 步：每个和项补上缺的变量。** 和项 $P$ 缺变量 $X$ 时，用 $P=P+X\overline{X}=(P+X)(P+\overline{X})$ 拆成两个：

| 和项 | 缺的变量 | 补法 | 拆成 |
|---|---|---|---|
| $A+B$ | $C$ | 加 $C\overline{C}$ | $(A+B+C)(A+B+\overline{C})$ |
| $B+\overline{C}$ | $A$ | 加 $A\overline{A}$ | $(A+B+\overline{C})(\overline{A}+B+\overline{C})$ |
| $A+C$ | $B$ | 加 $B\overline{B}$ | $(A+B+C)(A+\overline{B}+C)$ |

官方第二行写的 $A\overline{A}$ 就是 $A\cdot\overline{A}=0$，所以 $A\overline{A}+B+\overline{C}=B+\overline{C}$；补全靠的是把 $B+\overline{C}$ 拆成两个含 $A$ 与 $\overline{A}$ 的和项。

**第 4 步：去重。** 三个和项各拆成两项，共 6 个括号；其中 $(A+B+C)$ 出现 2 次、$(A+B+\overline{C})$ 出现 2 次，逻辑上重复因子等于一个，去重后剩 4 项。

**第 5 步：按行号排序。** 4 项对应 $M_0,M_1,M_2,M_5$，排序后是 $(A+B+C)(A+B+\overline{C})(A+\overline{B}+C)(\overline{A}+B+\overline{C})$；官方顺序是 $M_0,M_1,M_5,M_2$，集合相同。

**第 6 步：互检。** 4 项 POS 代 8 行，与原式一致；$4+4=8$，0 行恰好 4 个。

### 答案复盘

| 最终的最大项 | 下标 | 它在哪一行等于 0 | 该行原式 |
|---|---|---|---|
| $A+B+C$ | $M_0$ | 000 | $(0\cdot1+0)(0+0)=0$ |
| $A+B+\overline{C}$ | $M_1$ | 001 | $(0\cdot0+0)(0+1)=0$ |
| $A+\overline{B}+C$ | $M_2$ | 010 | $(0\cdot1+1)(0+0)=0$ |
| $\overline{A}+B+\overline{C}$ | $M_5$ | 101 | $(1\cdot0+0)(1+1)=0$ |

| 步骤 | 规则 | 得到什么 |
|---|---|---|
| $A\overline{C}+B\to(A+B)(\overline{C}+B)$ | $X+YZ=(X+Y)(X+Z)$ | 括号里不再含乘积，可当和项处理 |
| 每个和项加 $X\overline{X}$ 再拆 | $P=(P+X)(P+\overline{X})$ | 每个和项含全部三个变量 |
| 6 个括号去重成 4 个 | 重复因子 $Q\cdot Q=Q$ | 标准 POS 里每个下标只出现一次 |
| 4 项 ↔ 4 个 0 行 | $\#m+\#M=2^n$ | $4+4=8$ |

验证方式：用 Python 按 8 种输入比较原式与 4 项 POS，逐行全等；脚本列出 0 行集合为 $\{0,1,2,5\}$，与 4 个最大项下标一致。

### 易错点

- **把 $A\overline{C}+B$ 当和项直接补变量**。它含乘积，不是和项；补 $C$ 会得到 $A\overline{C}+B+C\overline{C}$ 之类，既不是标准 POS 也不等价。必须先分配成 $(A+B)(\overline{C}+B)$。
- **补变量时写成 $P+X+\overline{X}$**。$P+X+\overline{X}=1$，整个乘积变成 1，答案直接废掉。正确是 $P=(P+X)(P+\overline{X})$：乘一对、拆两个和项。
- **6 个括号不去重**。逻辑上重复因子等于一个，但"标准"要求每个下标只出现一次，写 6 项会被判不规范。
- **最大项里变量取法照搬最小项**。最大项"0 取原变量、1 取反变量"，与最小项相反。
- **顺序纠结**。官方是 $M_0,M_1,M_5,M_2$，不按行号；判卷看集合，自己写按行号排即可。

### 变体

- 若问标准 SOP：$\sum m(3,4,6,7)=\overline{A}BC+A\overline{B}\,\overline{C}+AB\overline{C}+ABC$。
- 若原式改成 $(A+B)(\overline{A}+C)$：两项各缺一个变量，补完是 4 项 $M_0,M_1,M_4,M_6$。
- 4 变量版本：一个和项缺 2 个变量时要乘两对 $(X+\overline{X})$，拆成 4 项，最后统一去重；顺序仍是"分配 → 补全 → 去重 → 排序"。
