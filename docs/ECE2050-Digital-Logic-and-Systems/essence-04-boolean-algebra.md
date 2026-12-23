---
title: ECE2050 Chapter 04 · 布尔代数与逻辑化简（Boolean Algebra and Logic Simplification）
---

# ECE2050 Chapter 04 · 布尔代数与逻辑化简（Boolean Algebra and Logic Simplification）

> **一句话主线**：先把文字规格翻成布尔方程，再用公理、定理或 K-map 化成最简 SOP/POS，最后用通用门落到电路。
> **对应课件**：ECE2050-Chap4 - Boolean Algebra and Logic Simplification.pdf（63 页）
> **考法索引**：[期中 05 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/midterm-05-boolean-algebra-simplification) · [期中 06 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/midterm-06-canonical-forms-and-logic-conversion) · [期中 07 卡诺图与最小化](/ECE2050-Digital-Logic-and-Systems/midterm-07-karnaugh-maps-and-minimization) · [期中 08 通用门实现](/ECE2050-Digital-Logic-and-Systems/midterm-08-universal-gate-implementation) · [期末 04 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/final-04-boolean-algebra) · [期末 05 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) · [期末 06 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)
> **前置**：[02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems) 的二进制 0/1 与 [03 逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates) 的 AND/OR/NOT 门、真值表是本章的语言。

## 目录

| 节 | 解决的问题 | 一句话记忆 |
|---|---|---|
| 4.1 | 逻辑电路与布尔方程 | 先定 0/1 含义，再把输出写成输入的函数 |
| 4.2 | 公理 A1–A5、三定律、Rule 1–12 | 对偶成对出现，Rule 10–12 是化简主力 |
| 4.3 | Rule 10、11、12 的证法 | 真值表能证，代数规则链也能证 |
| 4.4 | DeMorgan 定理与气泡推移 | 破长杠、变运算、逐项取反 |
| 4.5 | 代数化简的规则链 | 每写一步，就在旁边写依据 |
| 4.6 | SOP/POS、最小项/最大项、真值表互转 | 取 1 行写最小项，取 0 行写最大项 |
| 4.7 | K-map 的 2/3/4 变量、相邻圈组 | Gray 序、二的幂、圈尽量大、可卷边 |
| 4.8 | POS 最小化与无关项 | POS 圈 0；X 只用来撑大圈 |
| 4.9 | NAND/NOR 通用门与气泡推移 | 两次取反，SOP 变 NAND–NAND |

## 4.1　逻辑电路与布尔方程（Logic Circuits and Boolean Equations）

### 4.1.1　四要素、节点与元件
一个逻辑电路的规格说明要回答四件事（讲义 p.4）：
- **输入（inputs）**：可用 0/1 编码的输入信号；**输出（outputs）**：电路的 0/1 结果。
- **功能规格（functional specification）**：输入与输出之间的逻辑关系，可用真值表、布尔方程或门电路表示。
- **时序规格（timing specification）**：信号从输入传到输出所需的时间，即延迟约束。

**节点（node）** 是电路里的连线所代表的信号，**元件（circuit element）** 是基本门或子电路（讲义 p.5）。节点要么是电路输入，要么恰好接在一个元件的输出端，并可同时送给多个元件的输入。电路是分层的：每个元件本身又可看作一个电路，内部还有节点和子元件。

### 4.1.2　组合逻辑与时序逻辑
| 类型 | 输出的决定因素 | 有无记忆 | 典型例子 |
|---|---|---|---|
| 组合逻辑（combinational） | 当前输入 | 无记忆、无反馈 | 加法器、比较器、多路选择器 |
| 时序逻辑（sequential） | 当前输入与此前输入（内部状态） | 有记忆、有反馈 | 锁存器、触发器、计数器、状态机 |

组合电路的三个构成条件（讲义 p.7）：每个元件都是组合的；每个节点要么是输入，要么恰接一个元件输出；不存在闭合的循环路径。时序逻辑用反馈存储状态，锁存器、触发器、计数器和有限状态机见 [07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design)。

### 4.1.3　从英文描述写方程
先确定输入、输出各取 0 和 1 时代表什么，再翻译连接词（讲义 p.9–14）：**and / both** → AND（乘）；**or / either** → OR（加）；**not / negated** → 上划线。运算优先级为括号 → NOT → AND → OR，所以 AND 比 OR 先算。

| 英文条件的含义 | 方程 | 化简与依据 |
|---|---|---|
| not Raining, and Sandwiches | $P=\overline R S$ | 两个条件同时成立，直接相乘 |
| Mail or Telephone | $W=M+N$ | “或”写加号 |
| $M$, or ($C$ and $T$ and not $X$) | $E=M+CT\overline X$ | AND 先于 OR，括号先算 |
| $H$ and $S$, or $H$ | $E=HS+H=H$ | Rule 10 吸收 |
| $H$ and $S$, or $H$ and not $S$ | $E=HS+H\overline S=H(S+\overline S)=H$ | 提公因子，再用 Rule 6 |

写完后先做代数检查：含重复条件或被吸收的项往往还能缩短，别把未化简方程直接当最终 SOP/POS。

> **考法**：先看文字条件如何对应 and/or/not，把输入输出列成真值表或方程，再进入标准式。[期末 05 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) 考过文字条件 → 真值表 → POS，[期中 06 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/midterm-06-canonical-forms-and-logic-conversion) 也常用这条链路。

## 4.2　布尔代数的公理、定律与规则（Axioms, Laws and Rules）

### 4.2.1　公理 A1–A5 与对偶
布尔代数研究只取 0、1 的变量，OR 是加法、AND 是乘法、NOT 是上划线（讲义 p.16–18）。**对偶式（dual）** 的换法是：$\cdot\leftrightarrow+$、$0\leftrightarrow1$，变量和上划线原样不动。公理 A1–A5 成对出现：

| 编号 | 公理 | 对偶式 | 说明 |
|---|---|---|---|
| A1 | 若 $B\ne1$，则 $B=0$ | 若 $B\ne0$，则 $B=1$ | 变量只有 0、1 两种值 |
| A2 | $\overline0=1$ | $\overline1=0$ | NOT 的边界 |
| A3 | $0\cdot0=0$ | $1+1=1$ | AND / OR 的边界 |
| A4 | $1\cdot1=1$ | $0+0=0$ | AND / OR 的边界 |
| A5 | $0\cdot1=1\cdot0=0$ | $1+0=0+1=1$ | AND / OR 的边界 |

逐点求值要记牢（讲义 p.18）：和项 $A+\overline B+C+\overline D=0$ 当且仅当每个文字为 0，即 $A=0,B=1,C=0,D=1$；积项 $A\overline B C\overline D=1$ 当且仅当每个文字为 1，即 $A=1,B=0,C=1,D=0$。

### 4.2.2　三条定律与 Rule 1–12
| 定律 | 形式 |
|---|---|
| 交换律（commutative law） | $A+B=B+A$，$AB=BA$ |
| 结合律（associative law） | $A+(B+C)=(A+B)+C$，$A(BC)=(AB)C$ |
| 分配律（distributive law） | $A(B+C)=AB+AC$；对偶形式 $(A+B)(A+C)=A+BC$ |

常见基本规则（Basic Rules，讲义 p.29）；每一条的乘加互换也自动成立：

| # | 规则 | # | 规则 |
|---|---|---|---|
| 1 | $A+0=A$ | 7 | $A\cdot A=A$ |
| 2 | $A+1=1$ | 8 | $A\cdot\overline A=0$ |
| 3 | $A\cdot0=0$ | 9 | $\overline{\overline A}=A$ |
| 4 | $A\cdot1=A$ | 10 | $A+AB=A$ |
| 5 | $A+A=A$ | 11 | $A+\overline A B=A+B$ |
| 6 | $A+\overline A=1$ | 12 | $(A+B)(A+C)=A+BC$ |

记忆分组：1–4 是 0/1 的边界，5–8 是同一变量的幂等与互补，9 是双重否定，10–12 是化简主力。※ 对偶后还得到 $A(A+B)=A$、$A(\overline A+B)=AB$；Rule 12 反用则是 $X+YZ=(X+Y)(X+Z)$。

### 4.2.3　两种证法：完美归纳与定理推导
- **完美归纳法（perfect induction）**：穷举全部输入组合，列出等号两边的真值表，逐行相同就证明了恒等式；又称穷举证明（proof by exhaustion）（讲义 p.20–21）。
- **定理推导法**：从一边出发，反复用公理、已证规则和定律，把式子变成另一边；每一步注明依据（讲义 p.20、p.23–27）。

简单的一两变量恒等式用真值表很快；式子较长时用规则链，并注意只能使用已证结论。下面三条重点规则各有两种证法。

## 4.3　三条重点规则的证法与用法（Rules 10–12）

### 4.3.1　Rule 10：$A+AB=A$（吸收律 Absorption）
四行真值表里 $A+AB$ 与 $A$ 完全相同（讲义 p.22）。代数证法是把 $A$ 看成 $A\cdot1$，提出 $A$（讲义 p.23）：

$$
\begin{aligned}
A+AB &= A\cdot 1+AB && \text{(Rule 4)}\\
&= A(1+B) && \text{(Distributive)}\\
&= A\cdot 1 && \text{(Rule 2)}\\
&= A && \text{(Rule 4)}
\end{aligned}
$$

用起来只要认结构：一项是另一项的“因子”时，长的乘积项被短的 $A$ 吸收，例如 $AB+ABC=AB$、$B+B\overline D=B$。反向使用 $A=A+AB$ 可在证明中添一项配对，Rule 11 的推导正是这样起步的（讲义 p.25）。

### 4.3.2　Rule 11：$A+\overline A B=A+B$（消去多余补号）
真值表四行逐列比较即可（讲义 p.24）。代数证明比 Rule 10 曲折：先用 Rule 10 把 $A$ 扩成 $A+AB$，再制造 $A\overline A=0$ 来因式分解（讲义 p.25）。

$$
\begin{aligned}
A+\overline A B &= (A+AB)+\overline A B && \text{(Rule 10)}\\
&= (AA+AB)+\overline A B && \text{(Rule 7)}\\
&= AA+AB+A\overline A+\overline A B && \text{(Rule 8, add 0)}\\
&= (A+\overline A)(A+B) && \text{(Factoring)}\\
&= 1\cdot(A+B) && \text{(Rule 6)}\\
&= A+B && \text{(Rule 4)}
\end{aligned}
$$

用法：看到“一项 + 它的补乘以另一项”，就把补号删掉、保留两个原变量相加，如 $\overline X+XY=\overline X+Y$、$B+\overline B\,AC=B+AC$。千万不要把 $A+\overline A B$ 写成 $B$：当 $A=1$ 时原式等于 1，而 $B$ 可以为 0。另一个更短的看法：$A+\overline A B=(A+\overline A)(A+B)=A+B$，这其实是 Rule 12 的反向特例。

### 4.3.3　Rule 12：$(A+B)(A+C)=A+BC$（分配律的对偶）
这是分配律 $A(B+C)=AB+AC$ 的对偶形式。直接展开左边，再用 Rule 7、Rule 2 把 $A$ 收回（讲义 p.26–27）：

$$
\begin{aligned}
(A+B)(A+C) &= AA+AC+AB+BC && \text{(Distributive)}\\
&= A+AC+AB+BC && \text{(Rule 7)}\\
&= A(1+C)+AB+BC && \text{(Factoring)}\\
&= A\cdot 1+AB+BC && \text{(Rule 2)}\\
&= A(1+B)+BC && \text{(Factoring)}\\
&= A\cdot 1+BC && \text{(Rule 2)}\\
&= A+BC && \text{(Rule 4)}
\end{aligned}
$$

用法有两个方向：正向把 $(A+B)(A+C)$ 展开；反向把 $A+BC$ 拆成两个含 $A$ 的和项。后者在 POS 补变量、提公因子时特别有用。分工上，Rule 10 吸收整项，Rule 11 消去补号文字，Rule 12 处理“和与积”的互换。

## 4.4　DeMorgan 定理与气泡推移（DeMorgan's Theorems and Bubble Pushing）

DeMorgan 定理把“整体取反”变成“对每个因子取反、同时换运算”（讲义 p.28）：

$$\overline{X\cdot Y}=\overline X+\overline Y,\qquad \overline{X+Y}=\overline X\cdot\overline Y$$

- **破乘积的杠**：$\overline{XY}=\overline X+\overline Y$；门级上 NAND 等价于“输入取反的 OR”，即 negative-OR。
- **破和的杠**：$\overline{X+Y}=\overline X\,\overline Y$；门级上 NOR 等价于“输入取反的 AND”，即 negative-AND。

操作步骤：每次只看最外层一条杠，把它下面的整体当作一项；破杠时乘变加、加变乘，并对每个因子取反；遇到 $\overline{\overline X}=X$ 就消去双杠（Rule 9）。括号不能丢，逐层剥到杠只罩单个变量为止。

- (a) $\overline{\overline{(A+B)}+\overline C}=\overline{\overline{(A+B)}}\cdot\overline{\overline C}=(A+B)C$。
- (b) $\overline{(\overline A+B)+CD}=(\overline{\overline A+B})(\overline{CD})=(A\overline B)(\overline C+\overline D)=A\overline B(\overline C+\overline D)$。
- (c) $\overline{(A+B)\overline C\overline D+E+\overline F}=(\overline A\overline B+C+D)\overline E F$（讲义 p.29）。

(c) 的读法：最外层的“和”变“积”，第一项是 $\overline{(A+B)\overline C\overline D}$，再破内部的积，$E$ 与 $\overline F$ 各自取反。**气泡推移（bubble pushing）** 是同一件事的门级写法：把输出端的气泡往输入侧推时，AND 与 OR 的门形互换，同时给每个输入加一个气泡；同一条线上两个泡相消。NAND = 输出带泡的 AND = 输入带泡的 OR，NOR = 输出带泡的 OR = 输入带泡的 AND。※ 气泡推移的图示法属于课堂补充，课件 p.28–29 只讲 DeMorgan 的代数形式与例子。

| 比较 | 运算符 / 常量 | 变量与上划线 |
|---|---|---|
| 对偶（duality） | · 与 + 互换，0 与 1 互换 | 原样保留，包括补号 |
| 求补（DeMorgan） | 整个式子取反，同样 · 与 + 互换 | 每个变量也要取反 |

例：$A+\overline B C$ 的对偶是 $A(\overline B+C)$；它的补是 $\overline A(B+\overline C)$，两者不同。气泡推移与通用门实现详见 [05 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design)。

> **考法**：[期末 04 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/final-04-boolean-algebra) 的 F2025s Q3(2)、F2025f Q3(1) 都给了多重上划线，必须用布尔代数而非法诺图；按“先剥哪一层、用了哪条定理”写中间步，跳步会失分。

## 4.5　布尔代数化简的规则链（Algebraic Simplification）

代数化简的目标是项数少、每项文字少，从而少门、少输入。没有唯一算法，核心是认结构：提公因子、吸收、消补号、拆括号、复制项或补 0/1。规范写法是等号链右边注明依据（讲义 p.31–33）。

**例 1（提公因子）**
$$Y=\overline A B+AB=(\overline A+A)B=1\cdot B=B$$
依据：分配律逆用提出 $B$；Rule 6 得 $\overline A+A=1$；Rule 4 得 $B$。

**例 2（复制项后配对）** 先把 $ABC$ 用 Rule 5 复制一份，再两两提取公因子：
$$
\begin{aligned}
Y&=\overline A B C+ABC+A\overline B C\\
&=(\overline A BC+ABC)+(ABC+A\overline B C) && \text{(Rule 5)}\\
&=BC(\overline A+A)+AC(B+\overline B) && \text{(Distributive)}\\
&=BC+AC && \text{(Rule 6, Rule 4)}
\end{aligned}
$$

**例 3（先展开，再吸收）**
$$
\begin{aligned}
Y&=AB+A(B+C)+B(B+C)\\
&=AB+AB+AC+BB+BC && \text{(Distributive)}\\
&=AB+AC+B+BC && \text{(Rule 5, Rule 7)}\\
&=AB+AC+B && \text{(Rule 10)}\\
&=AC+B && \text{(Rule 10)}
\end{aligned}
$$
这里 $B+BC=B$、$B+AB=B$ 连续吸收，说明不一定要从上到下按原顺序消项，先处理最长的可吸收项。

**例 4（共识项冗余）** 给 $CD$ 乘 $(B+\overline B)=1$ 再展开：
$$
\begin{aligned}
Y&=BC+\overline B D+CD\\
&=BC+\overline B D+CD(B+\overline B) && \text{(Rule 6)}\\
&=BC+\overline B D+BCD+\overline B CD && \text{(Distributive)}\\
&=BC(1+D)+\overline B D(1+C) && \text{(Factoring)}\\
&=BC+\overline B D && \text{(Rule 2, Rule 4)}
\end{aligned}
$$
※ 这正是共识定理（consensus theorem）$XY+\overline X Z+YZ=XY+\overline X Z$ 的一例，$YZ$ 是冗余项；课件未点名，但例 4 就是它。

| 想做什么 | 常用招式 | 依据 |
|---|---|---|
| 删掉被包含的项 | $A+AB=A$；$A+\overline A B=A+B$ | Rule 10、Rule 11 |
| 凑出公因子 | 复制项 $X=X+X$；补 $1=X+\overline X$；补 $0=X\overline X$ | Rule 5、Rule 6、Rule 8 |
| 乘 1 或加 0 | $X=X\cdot1=X+0$，$X=X(Y+\overline Y)$ | Rule 4、Rule 6 |
| 拆括号或配和项 | $A+BC=(A+B)(A+C)$ | Rule 12 反向 |
| 检查是否最简 | 逐项问：还能吸收吗？能消补号吗？两个和项能合并吗？ | Rule 10–12 |

代数法依赖眼光，可能绕路；小变量函数用 4.7 的 K-map 更系统，也能保证找到最小 SOP/POS。

> **考法**：[期中 05 布尔代数化简](/ECE2050-Digital-Logic-and-Systems/midterm-05-boolean-algebra-simplification) 四年四考，通常给一个式子或门电路图，要求用布尔代数定理化到最简 SOP 并写明每一步依据；答案对而依据缺失仍会被扣过程分。

## 4.6　标准形式：SOP 与 POS（Standard SOP and POS Forms）

### 4.6.1　五个基本术语
| 术语 | 定义 | 三变量 $A,B,C$ 中的例子 |
|---|---|---|
| 补（complement） | 变量取反 | $\overline A$ 是 $A$ 的补 |
| 文字（literal） | 一个变量或它的补 | $A,\overline A,B,C$ |
| 蕴含项（implicant） | 若干文字的乘积（乘积项），可不含全部变量 | $ABC,AC,BC$ |
| 最小项（minterm） | 含全部变量各一次（原变量或补）的乘积 | $m_5=A\overline B C$ |
| 最大项（maxterm） | 含全部变量各一次（原变量或补）的和 | $M_5=\overline A+B+\overline C$ |

最小项只在对应那一行输入下为 1，最大项只在对应那一行输入下为 0；同一行的 $m_i$ 与 $M_i$ 互为补，$M_i=\overline{m_i}$（讲义 p.35）。

### 4.6.2　SOP 与标准 SOP（Sum of Products）
**积之和（SOP）** 是若干乘积项相 OR，如 $Y=AB+\overline B C+DE$ 是 SOP；$DF+E(\overline A+B)$ 含括号乘积，不是 SOP；$Z=A+BC+DEF$ 是 SOP，单独一个文字也算乘积项（讲义 p.40）。

**标准 SOP（canonical / standard SOP）** 要求每个乘积项都含有论域内全部变量各一次，即若干个最小项之和。把普通 SOP 变成标准 SOP：缺变量 $X$ 的乘积项乘 $(X+\overline X)=1$ 再展开（讲义 p.40）。

$$A\overline B C+AB\overline C D=A\overline B C(D+\overline D)+AB\overline C D=A\overline B CD+A\overline B C\overline D+AB\overline C D$$

由真值表写标准 SOP：只取输出为 1 的行，每行写一个最小项——该行变量取 1 写原变量，取 0 写补——再把它们全部 OR，可记作 $\sum m(\ldots)$。

### 4.6.3　POS 与标准 POS（Product of Sums）
**和之积（POS）** 是若干和项相 AND：$(A+B)(C+D)(\overline E+F)$ 是 POS；$(D+E)(\overline F+GH)$ 不是，因为有一个因子不是和项；$Z=A(B+C)(D+\overline E)$ 是 POS，单文字 $A$ 也算一个和项（讲义 p.41）。

**标准 POS（canonical / standard POS）** 要求每个和项都含全部变量各一次，即若干个最大项之积。给缺 $X$ 的和项补 $X\overline X=0$，再用 Rule 12 拆开（讲义 p.41）：

$$A+\overline B+C=A+\overline B+C+D\overline D=(A+\overline B+C+D)(A+\overline B+C+\overline D)$$

由真值表写标准 POS：只取输出为 0 的行，每行写一个最大项——该行变量取 0 写原变量，取 1 写补——再把它们全部 AND，可记作 $\prod M(\ldots)$。

### 4.6.4　真值表 ↔ 标准式 ↔ 电路
| 目标 | 取真值表哪些行 | 行内变量为 1 | 行内变量为 0 | 标准式 |
|---|---|---|---|---|
| 标准 SOP（最小项之和） | 输出为 1 的行 | 写原变量 | 写补变量 | 各最小项相 OR，记 $\sum m$ |
| 标准 POS（最大项之积） | 输出为 0 的行 | 写补变量 | 写原变量 | 各最大项相 AND，记 $\prod M$ |

三变量函数 $X$ 在 $m_3,m_4,m_6,m_7$ 为 1，在 $m_0,m_1,m_2,m_5$ 为 0。按 1 行写最小项、0 行写最大项：

$$X=\overline A B C+A\overline B\overline C+AB\overline C+ABC=\sum m(3,4,6,7)$$

$$X=(A+B+C)(A+B+\overline C)(A+\overline B+C)(\overline A+B+\overline C)=\prod M(0,1,2,5)$$

核对：$m_3$ 的编号是二进制 011，故为 $\overline A B C$；$M_5$ 的编号是 101，取反得和项 $\overline A+B+\overline C$。同一函数的两种标准式相等，但所用的项集互补：标准 SOP 有 $k$ 个最小项，标准 POS 就有 $2^n-k$ 个最大项，二者的下标集合互为补集（讲义 p.43–46）。

电路对应：标准 SOP 用 NOT 产生补变量，第一级 AND 产生各乘积项，第二级 OR 合并，即两级 AND–OR；标准 POS 第一级 OR、第二级 AND，即 OR–AND。由真值表直接搭标准式一定正确，但门数不一定最少；先化简再实现，下一节 K-map 就是系统找最简式的方法，门级设计细节见 [05 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design)。

> **考法**：标准式互转是固定送分题——给表达式或真值表，问标准 SOP/POS、最小项列表或 $m_i/M_i$ 下标。[期中 06 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/midterm-06-canonical-forms-and-logic-conversion) 每年一道（4–15 分）；[期末 05 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) 四套卷三套出现（如 F2024 Q3 为 10 分）。看到 “standard” 就必须补全所有变量。

## 4.7　卡诺图基础与圈组（Karnaugh Map Basics）

卡诺图（K-map）把真值表的最小项按特殊顺序排成方格，让“只差一个变量”的最小项在图上相邻，从而可以目测合并。它系统、直观，适合 2–4 个变量（讲义 p.48）。

### 4.7.1　结构：格数、编号与 Gray 序
- $n$ 个变量有 $2^n$ 格，每格对应一个最小项（对 SOP 而言）；格内的 1 表示该最小项出现，0 或空白表示不出现。
- 行、列标签按 **Gray code（格雷码）** 顺序 $00,01,11,10$ 排列：相邻码字只变一位；因此相邻两格只差一个变量，可以合并。
- 这里的“相邻”包括几何相邻，也包括首尾卷边相邻：最上行与最下行、最左列与最右列也相邻。几何对角的两格差两位，不直接相邻，卷边相邻也不会改变这一点。

三变量图：列标 $AB=00,01,11,10$，行标 $C=0,1$；格内最小项编号上排为 $0,2,6,4$，下排为 $1,3,7,5$。四变量图：列标 $AB=00,01,11,10$，行标 $CD=00,01,11,10$；某格格号就是把该列 $AB$ 与该行 $CD$ 拼成的二进制数，例如 $AB=01,CD=01$ 是 $m_5$，$AB=10,CD=10$ 是 $m_{10}$。

※ 两变量图课件没有单独作画，方法是 2×2 格：列 $A=0,1$、行 $B=0,1$，四格分别是 $m_0,m_1,m_2,m_3$（左上 $A=0,B=0$ 为 $m_0$；上排右侧 $A=1,B=0$ 为 $m_2$，下排为 $m_1,m_3$）。相邻两格可消一个变量，例如同一 $B=1$ 行的 $m_1+m_3=\overline A B+AB=B$。

### 4.7.2　圈组的五条规则
1. **全覆盖**：图中每个 1 至少要属于一个圈。
2. **只横竖**：圈只能由同一行、同一列或矩形块组成，不能走对角线，不能走 L 形。
3. **二的幂**：每个圈含 $1,2,4,8,\ldots$ 格；矩形每边格数也必须是 2 的幂（如 $1\times2,2\times2,2\times4,4\times4$），不能圈 3 格或 6 格。
4. **尽量大**：覆盖同一个 1 时优先用最大的圈；大圈消掉的变量更多。但每个圈都必须至少贡献一个尚未被覆盖的 1，否则是冗余圈。
5. **可卷边（wrap-around）**：最上行与最下行、最左列与最右列可以拼成一个圈；四个角可以合圈。

读乘积项：对每个圈，圈内值始终为 1 的变量写原变量、始终为 0 的写补变量，发生 0/1 变化的变量消去。$2^k$ 格圈起来消去 $k$ 个变量，$n$ 变量图的一项还剩 $n-k$ 个文字（讲义 p.49）。最后把各圈的乘积项相 OR。允许同一个 1 被多个圈共用，只要每个圈都能独立贡献信息（讲义 p.50）。

### 4.7.3　三变量例子：重叠圈与读式
![三变量 K-map 的两个圈](img/ECE2050-Chap4-fig04-kmap-3var-groups.png)

**图怎么看**：
- 列是按 Gray 序排的 $AB=00,01,11,10$，行是 $C=0,1$；只有 $m_2$（第 2 列上格）、$m_3$（第 2 列下格）、$m_7$（第 3 列下格）为 1，对应 $Y=\sum m(2,3,7)$。
- 蓝色竖圈含 $m_2,m_3$：同一列 $AB=01$ 固定，$C$ 从 0 变 1 被消去，得 $\overline A B$。
- 绿色横圈含 $m_3,m_7$：同一行 $C=1$ 固定，$A$ 从 0 变 1 被消去，得 $BC$。两圈在 $m_3$ 重叠是允许的，故 $Y=\overline A B+BC$（讲义 p.50）。

### 4.7.4　四变量例子：矩形圈、竖对与四角
![四变量 K-map 的四个圈](img/ECE2050-Chap4-fig06-kmap-4var-groups.png)

**图怎么看**：
- 列 $AB=00,01,11,10$，行 $CD=00,01,11,10$，每格左上角的小字是最小项编号，大号 1 或 0 表示该格输出。图中为 1 的是 $m_0,m_2,m_3,m_5,m_6,m_7,m_8,m_9,m_{10}$，对应的函数为 $Y=\sum m(0,2,3,5,6,7,8,9,10)$。
- 绿色 2×2 圈覆盖 $m_2,m_3,m_6,m_7$：$A=0,C=1$ 固定，$B,D$ 变化，得 $\overline A C$；蓝色竖对 $m_5,m_7$ 得 $\overline A B D$；红色竖对 $m_8,m_9$ 得 $A\overline B\overline C$。
- 紫色圈是四个角 $m_0,m_2,m_8,m_{10}$：上下卷起成两对，再左右卷起接成一个四格圈，固定 $B=0,D=0$，消去 $A,C$，得 $\overline B\overline D$。最终 $Y=\overline A C+\overline A B D+A\overline B\overline C+\overline B\overline D$（讲义 p.52）。

若题目给的是文字规格或真值表：先按二进制编号填 1（其余留 0，不确定的填 X），再从边角或只有一个圈法的 1 开始圈大圈，最后按上面方法读式并核对每个 1 都被覆盖。四变量图一共 16 格，最小项编号由 $AB$ 与 $CD$ 拼接，不要按普通二进制顺序横着数。

> **考法**：给真值表或文字规格画 K-map、圈组、读最简式，再进入门级实现。[期中 07 卡诺图与最小化](/ECE2050-Digital-Logic-and-Systems/midterm-07-karnaugh-maps-and-minimization) 每年一道（单题 5–16 分）；[期末 06 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) 也考过 BCD 七段显示译码的完整链路（F2025f Q4 共 13 分）。先练圈 1，下一节练圈 0 与 X。

## 4.8　POS 最小化与无关项（POS Minimization and Don't Cares）

### 4.8.1　圈 0 得最小 POS
用 K-map 求最小 POS 时，改圈图中的 **0**，规则与圈 1 完全相同（横竖、二的幂、尽量大、可卷边、可重叠）。每个 0 圈先写一个和项，再把各和项相 AND（讲义 p.54）。

读和项时极性与 SOP 相反：圈内恒为 0 的变量写**原变量**，恒为 1 的变量写**补变量**，发生变化的变量消去。单个 0 圈就写一个含全部变量的最大项。

以讲义 p.55 的三变量题为例：0 在 $m_0,m_1,m_2,m_3,m_6$，1 在 $m_4,m_5,m_7$。圈 0：四格圈 $m_0,m_1,m_2,m_3$ 固定 $A=0$，得和项 $A$；两格圈 $m_2,m_6$ 固定 $B=1,C=0$，得 $\overline B+C$。于是最小 POS $Y=A(\overline B+C)$。同图的 1 圈给出最小 SOP $Y=A\overline B+AC$；展开 $A(\overline B+C)=A\overline B+AC$ 可验两式相等。

| 目标 | 圈哪些格 | 每个圈给出 | 圈间运算 | 固定变量怎么读 |
|---|---|---|---|---|
| 最小 SOP | 1（可借 X） | 乘积项 | OR | 恒 1 写原变量，恒 0 写补变量 |
| 最小 POS | 0（可借 X） | 和项 | AND | 恒 0 写原变量，恒 1 写补变量 |

### 4.8.2　无关项 Don't Care（X）
**无关项（don't care）** 是输入组合不会出现、或输出无论 0/1 都不影响后续的情况；在真值表与 K-map 中记 X（讲义 p.58）。X 不是必须覆盖的 1：需要撑大圈时把它当 1（求 POS 时可当 0）圈进去，不需要时当 0/1 或不用。只圈 X 而没有 1 的圈没有意义，也不要为了“不漏 X”硬圈。判断标准很实用：把某个 X 当 1 若能扩大圈，从而少一个项或少一个文字，就用它；否则不用。

![带无关项的 K-map](img/ECE2050-Chap4-fig09-kmap-dontcare.png)

**图怎么看**：
- 列 $AB=00,01,11,10$，行 $CD=00,01,11,10$。1 在 $m_0,m_2,m_3,m_6,m_7,m_8,m_9$，X 在 $m_5,m_{10},m_{11},m_{12},m_{13},m_{14},m_{15}$，其余为 0。
- 红圈（①）用 1 的 $m_8,m_9$ 加 X 的 $m_{12},m_{13}$ 凑成 2×2：$A=1,C=0$ 固定，读作 $A\overline C$；蓝圈（②）是下面两行 8 格，$C=1$ 固定，读作 $C$，其中含 4 个 X；紫圈（③）是四角 $m_0,m_2,m_8,m_{10}$，读作 $\overline B\overline D$，$m_{10}$ 是 X。$m_5$ 的 X 没被使用。
- 先得到 $A\overline C+C+\overline B\overline D$，再用 Rule 11：$A\overline C+C=A+C$，所以结果写成 $Y=A+C+\overline B\overline D$（讲义 p.59）。※ 圈 0 求 POS 时也可借 X，只需把“圈 1”全部换成“圈 0”。

用 K-map 在 POS 与 SOP 之间转换（讲义 p.56）：把标准 POS 的每个最大项按下标在格中填 0，其余格填 1；全部为 1 的格写成最小项之和就是标准 SOP，圈 1 得最小 SOP，圈 0 得最小 POS。反向从标准 SOP 出发时，最小项下标处填 1、其余填 0；全部 0 格对应的最大项之积就是标准 POS。

讲义 p.60–61 的 BCD 七段译码是无关项的典型应用：输入只取 0000–1001 表示十进制 0–9，1010–1111 这六个无效码不会出现，故对各段输出都填 X，再分别圈出最简式；例如 a 段仅在数字 1、4 时应熄灭。

## 4.9　通用门与气泡推移（Universal Gates and Bubble Pushing）

**通用门（universal gate）** 是只要用一种就能实现任意布尔函数的门；**NAND 门**与 **NOR 门**都是通用门。依据就是 4.4 的等价关系：NAND 输出 $\overline{AB}$，可当“输入带泡的 OR”；NOR 输出 $\overline{A+B}$，可当“输入带泡的 AND”（讲义 p.28）。※ 本节的通用门实现与气泡推移，是把 p.28–29 的 DeMorgan 定理和基本规则用于解题的延伸，课件未单独列节。

- **SOP → NAND–NAND**：把两级 AND–OR 中的 AND 与 OR 都换成 NAND。表达式上就是两次取反：$AB+CD=\overline{\overline{AB+CD}}=\overline{\overline{AB}\cdot\overline{CD}}$；先由前级 NAND 得到 $\overline{AB}$、$\overline{CD}$，末级 NAND 合并。一般地 $\sum P_i=\overline{\overline{P_1}\cdot\overline{P_2}\cdots}$。
- **POS → NOR–NOR**：同理 $(A+B)(C+D)=\overline{\overline{(A+B)(C+D)}}=\overline{\overline{A+B}+\overline{C+D}}$；前级 NOR 给出各和项的补，末级 NOR 合成积。
- **单变量取反**：只用 NAND 时把两个输入接在一起，$X\uparrow X=\overline X$；只用 NOR 时同理 $X\downarrow X=\overline X$。所以 SOP 中若有 $\overline A$ 这类已取反文字，而输入只有 $A$，需要额外用一个 NAND 当反相器。

**气泡推移** 的实用读法：线路上“输出泡”可以换成下一级门输入侧的泡；跨过一个门时门形在 AND 与 OR 之间互换，并给该门的每个输入各配一个泡。两个泡在同一导线上相消。NAND 符号也可改画成“输入带泡的 OR”（negative-OR），NOR 可改画成“输入带泡的 AND”（negative-AND）。这些是第 05 章通用门实现与第 06 章标准构件（译码器、多路选择器等）反复使用的工具，见 [05 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design)、[06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks)。

> **考法**：[期中 08 通用门实现](/ECE2050-Digital-Logic-and-Systems/midterm-08-universal-gate-implementation) 每年一道（3–12 分），限定 “only NAND gates” / “only NOR gates” 时，先把式子化成 SOP/POS，再整体换成 NAND–NAND / NOR–NOR；[期末 06 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) 也会问最少 NAND 门数，注意补变量与反相器是否要计数。

## 公式卡（Formula Card）

| 名称 | 公式 | 什么时候用 |
|---|---|---|
| DeMorgan：破乘积 | $\overline{XY}=\overline X+\overline Y$ | 长杠下是乘积，先变加号再逐项取反 |
| DeMorgan：破和 | $\overline{X+Y}=\overline X\,\overline Y$ | 长杠下是和，先变乘号再逐项取反 |
| 双重否定 | $\overline{\overline X}=X$ | 两条杠压在同一项上先消去 |
| 分配律 | $X(Y+Z)=XY+XZ$ | 展开括号或提公因子 |
| Rule 12 | $(X+Y)(X+Z)=X+YZ$ | 补齐和项缺的变量；反向拆项 |
| Rule 6 | $X+\overline X=1$ | 把某变量配成 1，或把 1 拆成 $X+\overline X$ |
| Rule 8 | $X\overline X=0$ | 加 0 凑项，或把 0 拆成 $X\overline X$ |
| Rule 10 | $X+XY=X$ | 长乘积项含短项作因子时吸收掉长项 |
| Rule 11 | $X+\overline X Y=X+Y$ | 一项的补乘上另一项，去掉补号保留两项 |
| Rule 5 | $X+X=X$ | 复制一份相同项去配对 |
| 标准 SOP | $\sum m_i$，每个 1 行写一个最小项后 OR | 真值表到标准积之和 |
| 标准 POS | $\prod M_i$，每个 0 行写一个最大项后 AND | 真值表到标准和之积 |
| 积项补全变量 | $XY=XY(Z+\overline Z)=XYZ+XY\overline Z$ | 非标准 SOP 补成标准 SOP |
| 和项补全变量 | $X+Y=X+Y+Z\overline Z=(X+Y+Z)(X+Y+\overline Z)$ | 非标准 POS 补成标准 POS |
| K-map 合并 | $2^k$ 格 → 消去 $k$ 个变量 | 圈 1 得 SOP，圈 0 得 POS |
| SOP 转 NAND–NAND | $AB+CD=\overline{\overline{AB}\cdot\overline{CD}}$ | 只允许 NAND 的通用门实现 |
| POS 转 NOR–NOR | $(A+B)(C+D)=\overline{\overline{A+B}+\overline{C+D}}$ | 只允许 NOR 的通用门实现 |

## 答题三步（Answer Template）

1. **定目标与论域**：圈出题目要的是“最简 SOP”还是“最简 POS”、哪些是输入变量、有没有要求 “using Boolean algebra” 或 “only NAND/NOR”。先确认上划线的层数和真值表里哪些输出是 1、0、X。
2. **选工具并逐步推**：代数题从最外层长杠开始逐层做 DeMorgan，再用提公因子、Rule 10/11、补 0 乘 1 等化到目标式，每个等号旁写依据；K-map 题按 Gray 序填 1/0/X，目标 SOP 圈 1、目标 POS 圈 0，优先圈大圈并检查卷边；标准式题按 1 行取最小项、0 行取最大项。
3. **回代核对最简性**：检查每个 1（或 0）都被覆盖、每个圈是 2 的幂矩形且不含相反值、没有冗余圈；把结果按原式取样几组输入或列真值表验证等价；最后确认项数和文字数已尽量少，通用门实现每个反相都有来源。

## 练习（Check Yourself）

**判断**：（1）一个函数的标准 SOP 一定是最简 SOP。（2）$A+\overline B C$ 的对偶式是 $A(\overline B+C)$。
**答案**：（1）错误；（2）正确。　**解析**：标准 SOP 只是把全部为 1 的最小项写全，可能含可合并项。例如 $F(A,B)=A$ 的标准 SOP 是 $A\overline B+AB$，还能再化成最简的 $A$。对偶只交换 $\cdot$ 与 $+$、0 与 1，$\overline B$ 保持不变，故（2）正确。

**选择**：$\overline{(A+B)\overline C}$ 等于下列哪一个？
A. $\overline A\,\overline B+C$　B. $\overline A+\overline B+C$　C. $\overline A\,\overline B\,\overline C$　D. $A+B+\overline C$
**答案**：A。　**解析**：把 $(A+B)$ 与 $\overline C$ 看成两因子之积，破杠得 $\overline{A+B}+\overline{\overline C}$；再由 DeMorgan 得 $\overline A\overline B+C$，注意 $\overline{\overline C}=C$。

**填空**：三变量 $A,B,C$ 中，$m_6=$ ______，$M_6=$ ______；若 $Y=\sum m(1,2,5)$，则 $Y=\prod M(\ldots)$ 的括号里应填哪些编号？
**答案**：$AB\overline C$；$\overline A+\overline B+C$；$0,3,4,6,7$。　**解析**：$6=110_2$，最小项取 1 的原变量、取 0 的补，得 $AB\overline C$；最大项极性相反，得 $\overline A+\overline B+C$。三变量的最大项编号为 $0$ 到 $7$，去掉 1、2、5 即得 0、3、4、6、7。

**简算**：用布尔代数化简 $Y=AB+\overline A B+A\overline B C$，并写出每步依据。
**答案**：$Y=B+AC$。　**解析**：$AB+\overline A B=B(A+\overline A)=B$（分配律、Rule 6、Rule 4）；于是 $Y=B+A\overline B C=B+\overline B(AC)=B+AC$（Rule 11）。验证：$B=1$ 时原式含 $AB+\overline A B=1$；$B=0$ 时原式为 $A\cdot0+\overline A\cdot0+A\cdot1\cdot C=AC$，故整体为 $B+AC$。

**画图**：四变量函数 $F(A,B,C,D)$ 在 $m_0,m_1,m_2,m_4$ 为 1，在 $m_3,m_5,m_6,m_8$ 为 X，其余为 0。求最简 SOP 与最简 POS，并说明哪些 X 被当作 1 或 0 使用。
**答案**：最简 SOP $F=\overline A\overline B+\overline A\overline C$；最简 POS $F=\overline A(\overline B+\overline C)$。　**解析**：求 SOP 时把 $m_3$ 当 1，与 $m_0,m_1,m_2$ 圈成 $A=0,B=0$ 的四格，得 $\overline A\overline B$；把 $m_5$ 当 1，与 $m_0,m_1,m_4$ 圈成 $A=0,C=0$ 的四格，得 $\overline A\overline C$；$m_6,m_8$ 不作 1。求 POS 时把 $m_8$ 当 0，与 $m_9$–$m_{15}$ 圈成 $A=1$ 的八格，得和项 $\overline A$；把 $m_6$ 当 0，与 $m_7,m_{14},m_{15}$ 圈成 $B=1,C=1$ 的四格，得和项 $\overline B+\overline C$。X 的赋值可以随 SOP/POS 的圈法不同。

**应用**：仅用 2 输入 NAND 门实现 $Y=AB+C$，输入只有 $A,B,C$ 原变量（没有现成的反相信号）。至少需要几个 NAND 门？写出各级输出。
**答案**：3 个。令 $N_1=\operatorname{NAND}(A,B)=\overline{AB}$（第 1 个门），$N_2=\operatorname{NAND}(C,C)=\overline C$（第 2 个门，双输入并接当反相器），$Y=\operatorname{NAND}(N_1,N_2)=\overline{\overline{AB}\cdot\overline C}=AB+C$（第 3 个门）。　**解析**：末级 NAND 的两个输入带泡，相当于先把 $\overline{AB}$ 与 $\overline C$ 取反再 OR，即 $AB+C$。若题目允许直接给反变量 $\overline C$，就不需要第 2 个门；本题输入没有反相信号，所以共需 3 个。

## 易错点（Pitfalls）

| 易错点 | 正确做法 |
|---|---|
| 把对偶与求补混为一谈 | 对偶只换运算与 0/1，变量和补号不动；求补是整个式子取反，每个变量也要取反 |
| DeMorgan 只把杠摘掉一半就变号 | 每次破最外层一条杠：·↔+，并对每个因子取反；括号与双重否定逐层处理 |
| 把 $A+\overline A B$ 化成 $B$，或把 $A+\overline A$ 当成 0 | $A+\overline A B=A+B$（Rule 11）；$A+\overline A=1$，$A\overline A=0$（Rule 6、Rule 8） |
| 标准式不补全变量，或标准式写完不化简 | 标准 SOP/POS 每一项必须含全部变量；标准式唯一但未必最简，最终答案再看题目要不要 minimum |
| 最小项与最大项的极性记反 | 最小项按 1 写原变量、0 写补；最大项按 0 写原变量、1 写补。K-map 圈 0 读出的和项与最大项一致（恒 0 写原变量、恒 1 写补），不要套用圈 1 的极性 |
| K-map 圈对角线、圈 3/6 格或漏掉边角 | 只圈横竖的 $2^k$ 矩形；上下、左右、四角都可卷边；大圈优先，每个圈要有新贡献 |
| 求 POS 时去圈 1，或和项文字读反 | POS 圈 0；和项中恒 0 写原变量、恒 1 写补变量；圈间用 AND |
| 把 X 全部圈进去或只圈 X | X 是自由项，不必覆盖；只在能扩大 1 圈（求 POS 时为 0 圈）时使用，未用的 X 不影响正确性 |

## 术语对照（Glossary）

| 中文 | English | 一句话定义 |
|---|---|---|
| 布尔代数 | Boolean algebra | 变量只取 0、1，运算为 OR、AND、NOT 的代数系统 |
| 补 | complement | 变量取反，$0\leftrightarrow1$，记作 $\overline A$ |
| 文字 | literal | 一个变量或它的补 |
| 对偶 | duality | 交换 · 与 +、0 与 1 而不改变变量与补号得到的式子 |
| 交换律 | commutative law | $A+B=B+A$，$AB=BA$ |
| 结合律 | associative law | 三个量相 OR 或相 AND 时分组方式不影响结果 |
| 分配律 | distributive law | $A(B+C)=AB+AC$，对偶为 $A+BC=(A+B)(A+C)$ |
| 吸收律 | absorption law | Rule 10：$A+AB=A$，被 $A$ 包含的乘积项可删 |
| 完美归纳法 | perfect induction | 穷举输入组合，用真值表逐行相同证明恒等 |
| DeMorgan 定理 | DeMorgan's theorems | 积的补等于各补之和，和的补等于各补之积 |
| 气泡推移 | bubble pushing | 把输出端气泡推到输入侧：AND↔OR 并给每个输入加泡 |
| 蕴含项 | implicant | 若干文字的乘积；可含少于全部变量 |
| 积之和 | Sum of Products（SOP） | 若干乘积项相 OR 的表达式 |
| 和之积 | Product of Sums（POS） | 若干和项相 AND 的表达式 |
| 最小项 | minterm | 含全部变量各一次（原或补）的乘积，仅一行输入使其为 1 |
| 最大项 | maxterm | 含全部变量各一次（原或补）的和，仅一行输入使其为 0 |
| 标准 SOP | standard / canonical SOP | 全部由最小项组成的 SOP，记作 $\sum m$ |
| 标准 POS | standard / canonical POS | 全部由最大项组成的 POS，记作 $\prod M$ |
| 卡诺图 | Karnaugh map（K-map） | 按 Gray 序排最小项、便于圈组化简的方格图 |
| 格雷码 | Gray code | 相邻码字只差一位的编码，如 $00,01,11,10$ |
| 无关项 | don't care | 输出可自由取 0/1 的输入格，记 X，按需使用 |
| 通用门 | universal gate | 只用一种即可实现任意布尔函数的门，例如 NAND、NOR |
| NAND 门 | NAND gate | 先 AND 后 NOT，输出 $\overline{AB}$ |
| NOR 门 | NOR gate | 先 OR 后 NOT，输出 $\overline{A+B}$ |

## 与其他章的联系（Links）

- **先修**：[03 逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates) 的 AND/OR/NOT 门、NAND/NOR 符号和真值表，是本章公式的物理含义；[02 数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems) 的二进制编号用来给最小项编号。
- **下一站**：[05 组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design) 把最简 SOP/POS 直接搭成 AND–OR、NAND–NAND、NOR–NOR 电路，并继续学 MUX、译码器、加法器的设计与通用门门数。
- **模块化**：[06 组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks) 中的比较器、编码器、译码器等标准模块，内部仍是本章的标准式与通用门网络。
- **带记忆的电路**：[07 时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design) 的锁存器、触发器、计数器和状态机在组合逻辑外加入反馈与状态，对应 4.1 的 sequential logic。

