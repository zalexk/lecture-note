---
title: 01 命题逻辑与真值表（Propositional Logic and Truth Tables）
---

# 01 命题逻辑与真值表

> **真题分布**：2025F Q1(16 分，p2) —— 共 1 题 16 分
> **考频**：★★☆☆☆（7 套 Final 只出了 1 次，但它是全卷唯一一道“写表就能拿满”的题；2025F 把它放在第 1 题，用意是送分）

> **一句话**：卷面上只给你两个命题变元和一个连接词，要么列 4 行真值表，要么证明两条公式在 4 种赋值下逐行相同。

## 这个课题在考什么

命题逻辑是整门课的地基：后面所有证明（反证、归纳、谓词逻辑）都默认你会判断一个复合命题的真假。Final 不会单独考一大段逻辑，而是把它压成一道 16 分的小题，放在卷首。

卷面形式只有两种。第一种是**列真值表**：给一个连接词（2025F 给的是异或 $\oplus$），要求写出它作用于两个变元时的全部取值。第二种是**证明逻辑等价**：给两个复合命题，要求说明它们对所有赋值同真同假。

这道题的实际要求比表面多一层。列真值表考的是“会不会穷举”和“连接词定义记没记准”；证明等价考的是“知不知道等价要用全表比对，而不是举一个例子”。两问都只值 8 分，但都是“会就会、不会就 0 分”的题，没有部分分可蹭。

它在知识体系里的位置：命题逻辑 → 谓词逻辑（第 03 章）→ 证明方法（第 04 章）。真值表是后面所有“反例法”的原型；逻辑等价是后面“把待证命题改写成逆否命题”的工具。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| Write down the truth table of $x\oplus y$ | 4 行穷举，按定义填目标列 | 8 |
| Show that $x\oplus y\Leftrightarrow y\oplus x$ | 两张表逐行比对，或代数变形 | 8 |
| Show that a formula is a tautology | 目标列全为 1 | 8 |
| Are $A$ and $B$ logically equivalent? | 同表比对，不同则举反例行 | 8 |

**与其它章节的接口**：本章是第 03 章《谓词逻辑与序关系》的前置（量词的真假仍靠真值表判定）；第 04 章《数学归纳法》的“命题对一切 $n$ 成立”也沿用“对所有取值逐一验证”的思路。本章不依赖任何后续章节。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 命题（statement） | 能判断真假的陈述句；真值记 $1$（真）或 $0$（假） | 题干第一句 “Let $x,y$ be statements” |
| 2 | 命题变元（propositional variable） | 取值 $0/1$ 的符号，$n$ 个变元共有 $2^n$ 种赋值 | 决定真值表行数 |
| 3 | 否定（negation） | $\neg x$：$x=0$ 时为 $1$，$x=1$ 时为 $0$ | 表中出现 $\neg$ 就先算它 |
| 4 | 合取（conjunction） | $x\land y$：仅当 $x=y=1$ 时为 $1$ | “and” |
| 5 | 析取（disjunction） | $x\lor y$：只要有一个为 $1$ 就是 $1$ | “or”（inclusive） |
| 6 | 异或（exclusive or, XOR） | $x\oplus y$：$x,y$ **恰好一个**为 $1$ 时为 $1$，否则 $0$ | 2025F Q1 的唯一考点 |
| 7 | 蕴含（implication） | $x\to y\equiv\neg x\lor y$：仅 $x=1,y=0$ 时为 $0$ | 化简与反证题 |
| 8 | 双条件（biconditional） | $x\leftrightarrow y$：$x=y$ 时为 $1$ | “if and only if” |
| 9 | 逻辑等价（logical equivalence） | $A\Leftrightarrow B$：对**所有**赋值，$A,B$ 真值相同 | “Show that … ⇔ …” |
| 10 | 重言式 / 矛盾式（tautology / contradiction） | 恒为 $1$ / 恒为 $0$ 的公式 | 目标列全 $1$ / 全 $0$ |
| 11 | 优先级（precedence） | $\neg$ 最先，其次 $\land$，再次 $\lor$，然后 $\to$，最后 $\leftrightarrow$；$\oplus$ 通常与 $\lor$ 同级 | 读复杂公式时先加括号 |
| 12 | 常用等价律 | 德摩根：$\neg(A\land B)\equiv\neg A\lor\neg B$；分配律：$A\land(B\lor C)\equiv(A\land B)\lor(A\land C)$；蕴含消去：$A\to B\equiv\neg A\lor B$ | 代数法证等价 |

最容易混的是三处。

第一处：$\oplus$ 与 $\lor$ 的区别。$1\lor1=1$，但 $1\oplus1=0$。异或记的是“不同”，不是“至少一个”。表中只要看到两个 $1$，异或列必须写 $0$。

第二处：$\Leftrightarrow$ 与 $\leftrightarrow$ 的身份。$\leftrightarrow$ 是一个连接词，写进公式里；$\Leftrightarrow$ 是**关于两个公式的断言**，意思是“这两列完全一样”。证明 $A\Leftrightarrow B$ 时，不能把 $\Leftrightarrow$ 当成公式里的运算符再列一列。

第三处：蕴含的真值。$0\to0$ 和 $0\to1$ 都是 $1$，只有 $1\to0$ 是 $0$。凭“前提为假，命题不算错”记，不要凭语感。

> **本章口诀**：异或看“不同”，等价看“两列”；一行不同就不等价。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. **数变元**：题干有几个命题变元，就定 $2^n$ 行。两个变元 4 行，三个变元 8 行。
2. **定顺序**：按二进制从小到大写赋值行，例如 $(0,0),(0,1),(1,0),(1,1)$。顺序本身不影响得分，但必须固定，否则比对时会错位。
3. **抄变元列**：先把 $x,y$ 两列抄满，再动笔算子公式。
4. **逐列展开**：按优先级从里到外，每个子公式单独一列；$\neg$ 先算，括号内先算。
5. **填目标列**：照连接词定义逐行填，不跳行、不心算整列。
6. **比对/结论**：等价题把两列逐行比；全同写 “identical for all assignments”；不同则指出哪一行不同，并写该行赋值作为反例。
7. **回读**：用一句话复述结论（“因此 $x\oplus y$ 与 $y\oplus x$ 逻辑等价”），不要只丢一张表。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| Write down the truth table of … | 01.1 | $2^n$ 行，逐列填，异或“不同为 1” | 题型 01.1 |
| Show that $A\Leftrightarrow B$ | 01.2 | 两列逐行相同，或代数变形 | 题型 01.2 |
| Show that … is a tautology | 01.2 | 目标列全为 1 | 题型 01.2 |
| Are $A$ and $B$ logically equivalent? | 01.2 | 同表比对；不同则举一行反例 | 题型 01.2 |
| Simplify … using logical laws | 01.2 | 代数化简后用真值表复核 | 题型 01.2 |

---

## 题型 01.1 写异或的真值表

### 识别特征

- 题干出现 “Write down the truth table of …”，后面紧跟一个连接词，并给出它的名字（“where $\oplus$ denotes the exclusive or operator”）。
- 只有两个命题变元，答案是一张 4 行 3 列的小表。
- 分值 8 分，通常与“证明某条性质”配成一道 16 分的大题。

### 原题

> **来源**：2025F Q1(a)（8 分）· PDF p2

> 1. (16 points) Let $x,y$ be statements.
>
> (a) (8 points) Write down the truth table of $x\oplus y$, where $\oplus$ denotes the exclusive or operator.

### 官方答案

(a) The truth table for $x\oplus y$ is

| $x$ | $y$ | $x\oplus y$ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

### 解题步骤

1. **定行数**：两个变元 $x,y$，赋值共 $2^2=4$ 种，所以表体 4 行。
2. **写表头**：三列，依次是 $x$、$y$、$x\oplus y$。目标列放最后，中间不留空列。
3. **填变元列**：按二进制顺序写 $(0,0),(0,1),(1,0),(1,1)$。也可按 $(1,1),(1,0),(0,1),(0,0)$ 写，只要四行齐全。
4. **逐行判异或**：口诀“相同得 0，不同得 1”。
   - 第 1 行 $0,0$ 相同 → $0$；
   - 第 2 行 $0,1$ 不同 → $1$；
   - 第 3 行 $1,0$ 不同 → $1$；
   - 第 4 行 $1,1$ 相同 → $0$。
5. **自检**：异或列应恰有 2 个 $1$、2 个 $0$（两个变元时，一半赋值“不同”）。若不是，回查第 4 行是否误写成 $1$。
6. **收尾**：表格本身即答案，不必再加解释；若要写一句，写 “$x\oplus y=1$ exactly when $x$ and $y$ differ.”

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 表体 4 行 | $n$ 个变元有 $2^n$ 种赋值 | 少一行就漏一种情况，8 分题直接扣完 |
| 行序 $00,01,10,11$ | 二进制升序，便于核对 | 行序可换，但必须四行齐全且与表头对齐 |
| $0\oplus0=0$ | 两个都为假，“恰好一个为真”不成立 | 不能按“至少一个为真”的 $\lor$ 处理 |
| $0\oplus1=1$、$1\oplus0=1$ | 恰好一个为真 | 异或对称，这两行必须相同 |
| $1\oplus1=0$ | 两个都为真，“恰好一个”不成立 | 这是与 $\lor$ 的唯一区别，也是本题唯一易错点 |
| 目标列 2 个 $1$ | 4 种赋值中“不同”的恰有 2 种 | 可用于自检 |

> **验证**：`_final_work/verify/ch01-xor.py` 用 Python 穷举 $x,y\in\{0,1\}$，按 `x != y` 生成 4 行表，与官方表逐格比对，并检查 1 的个数为 2。输出 `[ok] 2025F Q1(a): truth table matches, #1 = 2`。

### 易错点

1. **把 $1\oplus1$ 写成 $1$**。这是最典型的失分：把异或当成了“或”。防法：填表时对每一行问“是不是恰好一个为真”，不要问“是不是有一个为真”。
2. **只写 3 行**。漏掉 $(1,1)$ 或 $(0,0)$。防法：先写满 4 行赋值再填目标列。
3. **表头写成两列**，把 $x\oplus y$ 直接并在 $y$ 列后面。三列缺一列，阅卷无法对照。
4. **$0/1$ 与 T/F 混用**。题目没规定记号，官方用 $0/1$；全表统一即可，不要一行 T 一行 1。
5. **把 $\oplus$ 当成 $\leftrightarrow$**。$x\leftrightarrow y$ 在 $(1,1)$ 处为 $1$，异或为 $0$；两表恰好互补。记不住时用“异或 = 不同”校验最后一行。

### 变体

- **同或（XNOR）**：$x\odot y=\neg(x\oplus y)$，表为 $1,0,0,1$；也叫逻辑等价 $x\leftrightarrow y$。若题干问 “truth table of $x\leftrightarrow y$”，把本题表的 $0/1$ 全部取反。
- **三个变元的异或**：$x\oplus y\oplus z$ 表体 8 行，取值为三变元中 $1$ 的个数的奇偶性（奇数个 $1$ 时为 $1$）。做法：先算 $x\oplus y$ 一列，再与 $z$ 异或。
- **异或与位串**：把 $0/1$ 看成位，$1011\oplus0110=1101$，逐位异或；这是第 07 章模 2 运算的雏形。
- **只问取值**：“How many rows of the truth table of $x\oplus y\oplus z$ have value 1?” 答 4 行（8 种赋值中奇数个 $1$ 的恰有 4 种），不必列表。

---

## 题型 01.2 证明异或的交换律

### 识别特征

- 题干出现 “Show that $A\Leftrightarrow B$”，两个公式只差变元顺序或等价变形。
- 8 分，紧接着一道真值表题；本质是“把两张表并排比对”。
- 也可能问 “Prove that … is a tautology” 或 “Are … logically equivalent?”。

### 原题

> **来源**：2025F Q1(b)（8 分）· PDF p2

> (b) (8 points) Show that $x\oplus y\Leftrightarrow y\oplus x$.

### 官方答案

(b) From the truth table below, we observe that the columns for $x\oplus y$ and $y\oplus x$ are identical. Therefore they are logically equivalent.

| $x$ | $y$ | $x\oplus y$ | $y\oplus x$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |

### 解题步骤

**路线 A：真值表比对（官方路线，最稳）**

1. 画 4 行表，列 $x,y$ 以及两个待比公式 $x\oplus y$、$y\oplus x$。
2. 先填 $x\oplus y$ 列：相同 $0$、不同 $1$，得 $0,1,1,0$。
3. 再填 $y\oplus x$ 列：注意这一列的第一个变元是 $y$、第二个是 $x$，逐行仍按“相同 $0$、不同 $1$”，得 $0,1,1,0$。
4. 逐行比对两列：四行全部相同。
5. 写结论句：“The two columns are identical for all four assignments; hence $x\oplus y\Leftrightarrow y\oplus x$.” 只列表不写结论，可能被判“未完成证明”。

**路线 B：代数变形（更快，适合检查）**

1. 把异或写成基本连接词：$x\oplus y\equiv(x\lor y)\land\neg(x\land y)$，即“至少一个为真，且不是两个都真”。
2. 把 $x,y$ 互换：$y\oplus x\equiv(y\lor x)\land\neg(y\land x)$。
3. 用 $\lor,\land$ 的交换律：$(y\lor x)\equiv(x\lor y)$，$(y\land x)\equiv(x\land y)$。
4. 两式右边逐项相同，故 $x\oplus y\equiv y\oplus x$。

**路线 C：语义说明（一句话，考场可作补充）**

“$\oplus$ 的取值只取决于 $x,y$ 是否不同；‘不同’这个关系与先后次序无关，所以交换两个变元不改变结果。”

三条路线任选一条即可；官方用 A。若时间允许，A 写完再用 C 补一句，证明更完整。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 表体 4 行、4 列 | 两个变元穷举；两列并排才能比对 | 只列一列无法证明“相同” |
| $x\oplus y$ 列 $0,1,1,0$ | 异或定义：不同为 $1$ | 不能用 $\lor$ 的 $0,1,1,1$ |
| $y\oplus x$ 列 $0,1,1,0$ | 交换变元后逐行重算，不能直接抄上一列 | 直接抄会掩盖“是否真的可交换” |
| “columns … are identical” | 逻辑等价的定义：所有赋值下真值相同 | 举一个赋值相同不是证明 |
| “Therefore they are logically equivalent” | 结论必须显式落到 $\Leftrightarrow$ | 只写“表一样”缺结论 |

> **验证**：`_final_work/verify/ch01-xor.py` 穷举 4 种赋值，比较 `x ^ y` 与 `y ^ x`，并额外验证结合律 $(x\oplus y)\oplus z=x\oplus(y\oplus z)$（8 种赋值）、$x\oplus x=0$、$x\oplus0=x$、$x\oplus1=\neg x$。输出全部 `[ok]`。

### 易错点

1. **举一个例子就下结论**。“取 $x=0,y=1$ 时两边都是 $1$，所以等价”只验证了四分之一的情况，证明无效。等价必须覆盖全部 $2^n$ 种赋值。
2. **把 $\Leftrightarrow$ 当成公式里的 $\leftrightarrow$**。若写成 $(x\oplus y)\leftrightarrow(y\oplus x)$ 再列一列，虽然该列全为 $1$，但题干要的是“两式等价”的断言，答题重心应放在两列比对与结论句。
3. **第二列直接抄第一列**。$y\oplus x$ 的第一个变元是 $y$，虽然结果相同，但必须逐行按定义算，否则过程分丢失。
4. **漏写结论句**。只有一张表，阅卷可以判“未证明”。补一句 “identical for all assignments, hence equivalent”。
5. **把交换律与结合律混为一谈**。本题只交换两个变元；$(x\oplus y)\oplus z=x\oplus(y\oplus z)$ 是另一条性质，需单独列表或另证。
6. **用“异或可交换”证明“异或可交换”**。循环论证，0 分。

### 变体

- **结合律**：证明 $(x\oplus y)\oplus z\Leftrightarrow x\oplus(y\oplus z)$。表体 8 行；或注意两边都等于“$x,y,z$ 中 $1$ 的个数为奇数”。
- **自反/单位元/取反**：$x\oplus x\Leftrightarrow0$、$x\oplus0\Leftrightarrow x$、$x\oplus1\Leftrightarrow\neg x$。三行小表即可，常作为选择题或填空题。
- **德摩根律**：$\neg(x\land y)\Leftrightarrow\neg x\lor\neg y$。表体 4 行，两列比对；这是第 03 章化简谓词否定的工具。
- **分配律**：$x\land(y\lor z)\Leftrightarrow(x\land y)\lor(x\land z)$。表体 8 行；也可用“两边都表示‘$x$ 真且 $y,z$ 至少一个真’”语义说明。
- **蕴含的逆否**：$x\to y\Leftrightarrow\neg y\to\neg x$。表体 4 行；第 04 章反证法会反复用到。
- **多变量等价**：证明 $x\oplus y\oplus z\Leftrightarrow z\oplus y\oplus x$。不必列 8 行，用本题结论两次交换即可，但要写清“交换律已证，可反复使用”。
