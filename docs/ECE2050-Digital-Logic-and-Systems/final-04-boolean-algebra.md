---
title: 布尔代数化简（Boolean Algebra）
---

# 04 布尔代数化简

> **真题分布**：F2025s Q3(2)（5 分）· F2025f Q3(1)（4 分）—— 共 2 题 9 分
> **考频**：★★★☆☆（四套卷中两套出现；与 Midterm 第 05 章同源，期中几乎每年都考一道化简题）

> **一句话**：化简题的分数不在最后那行答案，而在每一步"用了哪条定理"；把多重横杠一层层剥干净、把每一项压到最短，就是全部工作。

## 这个课题在考什么

- 四套期末卷里，有两套各考了一道 4–5 分的化简小题：给一个式子，要求 "convert/simplify … to minimized SOP using Boolean Algebra rules and laws"。题干限定了方法，所以**不能画卡诺图代替**，必须写代数变形。
- 评分点是过程：原卷 Solution 每行只写变形、不写理由，而判卷要找的是"这一步用了哪条定理"。**只写答案、不标定理名，通常只能拿一半分。**
- 式子本身不难，难在"看对式子"：两题的原始式子都带多重上划线，纯文本提取必丢；**漏看一层杠，答案就是另一个函数**（04.2 会给出对照）。
- 代数化简其实只有三种动作：**破杠**（DeMorgan + Rule 9）、**消项**（Rule 10/11 与一致性定理）、**展开配对**（分配律 + Rule 5 反用）。两题都是这三种动作的组合。
- 两题都限定了方法（"using Boolean Algebra rules and laws" / "using Boolean theorems"），答案必须由代数变形推出；只给结果或写"看图/直觉得到"都拿不到过程分。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| "convert the expression … to its **minimized** Sum of Products (SOP) form using Boolean Algebra rules and laws" | 代数化简；每步注明定理；最终写成若干乘积项之和 | 5 |
| "Simplify the Boolean equations … using Boolean theorems" | 同上；答案可能很短（本题只有 1 个文字） | 4 |
| 题干式子带多重上划线 | 先看原页 PNG 数清杠的层数，再动手 | 两题都是 |

## 必备知识

### 术语、公理与常用定理

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 补（complement） | 带一条上横杠的变量，如 $\overline A$ | 读式子时先把每个反号圈出来 |
| 2 | 文字（literal） | 一个变量**或**它的补；$A$ 与 $\overline A$ 各算 1 个文字 | 数"最简"的第二把尺：文字数 |
| 3 | 蕴含项（implicant） | 若干个文字的乘积，如 $ABC$、$AC$、$BC$ | 最简 SOP 的每一项都是蕴含项 |
| 4 | 最小项（minterm） | 包含**全部**输入变量的乘积，如 $\overline A\overline B\overline C$ | 标准 SOP 的每一项；真值表写成 $\Sigma m(\dots)$ 时的编号 |
| 5 | 最大项（maxterm） | 包含全部输入变量的和，如 $(A+B+C)$ | 第 05 章 POS 用，本章只作对照 |
| 6 | 公理 A1（二值域） | $B=0$ if $B\neq1$；对偶 $B=1$ if $B\neq0$ | 一切"穷举 8 行"验证的前提 |
| 7 | 公理 A2（NOT） | $\overline 0=1$，$\overline 1=0$ | 反相器行为的定义 |
| 8 | 公理 A3 / A4（同号运算） | $0\cdot0=0$、$1\cdot1=1$；对偶 $1+1=1$、$0+0=0$ | Rule 5 / Rule 7 的常数特例 |
| 9 | 公理 A5（混合常数） | $0\cdot1=1\cdot0=0$；对偶 $1+0=0+1=1$ | 证明 Rule 6 / Rule 8 时的落点 |
| 10 | 三条定律 | 交换律、结合律、分配律 $A(B+C)=AB+AC$；还有第二分配律 $A+BC=(A+B)(A+C)$ | 展开、提公因子、拆括号的合法依据 |
| 11 | 对偶原理 | 把 $\cdot$ 与 $+$ 互换、$0$ 与 $1$ 互换，**变量与上划线不动**，等式仍成立 | 12 条规则只需记一半，另一半对偶得到 |
| 12 | DeMorgan（积的补） | $\overline{XY}=\overline X+\overline Y$（NAND ≡ Negative-OR） | 破长杠：乘积取反 → 各自取反再相加 |
| 13 | DeMorgan（和的补） | $\overline{X+Y}=\overline X\overline Y$（NOR ≡ Negative-AND） | 破长杠：和取反 → 各自取反再相乘 |
| 14 | 一致性定理（consensus theorem） | $XY+\overline XZ+YZ=XY+\overline XZ$，$YZ$ 叫 consensus term | 三项里两项含 $X$、两项含 $\overline X$，第三项恰是剩余变量之积时，可直接删第三项 |
| 15 | 异或（XOR） | $A\oplus B=\overline AB+A\overline B=(A+B)\overline{AB}$ | 04.2 把 XOR 展开成两个乘积项 |

先看两道真题里这些术语长什么样：04.1 的 $\overline A\overline B$ 是蕴含项（2 个文字），$\overline A\overline B C$ 是最小项（3 个文字），答案 $\overline A$ 也是蕴含项；04.2 的 $AB$、$AC$、$BC$ 都是蕴含项，而原式里的 $\overline{AB}$、$\overline{(A\oplus B)C}$ 是"整块取反"，连乘积项都还不是。分得清这三层，才知道"最简"在比什么。

### 十二条规则（讲义 p29，编号要背）

| # | 规则 | 卷面上怎么用 |
|---|---|---|
| 1 | $A+0=A$ | 删掉 $+0$，少见 |
| 2 | $A+1=1$ | 括号里出现 $1+\cdots$ 直接打成 1 |
| 3 | $A\cdot0=0$ | 整项乘 0 直接划掉 |
| 4 | $A\cdot1=A$ | 乘 1 不改变，是"乘 $(C+\overline C)$"之后的收尾动作 |
| 5 | $A+A=A$ | 合并重复项；**也允许把一项写两遍**（反用），04.2 的关键一步 |
| 6 | $A+\overline A=1$ | 造 1：$C+\overline C=1$，再乘进某一项 |
| 7 | $A\cdot A=A$ | 合并重复因子 |
| 8 | $A\overline A=0$ | 删掉自相矛盾的项 |
| 9 | $\overline{\overline A}=A$ | 消双杠，DeMorgan 之后必须立刻做 |
| 10 | $A+AB=A$ | 吸收：一项包含另一项时，删掉被包含的那项 |
| 11 | $A+\overline AB=A+B$ | 消补号：$\overline A$ 被前面的 $A$ 吃掉，04.1 的捷径靠它 |
| 12 | $(A+B)(A+C)=A+BC$ | 反向用：$B+\overline BC=(B+\overline B)(B+C)$，把括号打成 1 |

### 三条关键规则怎么推（从公理到规则的链式推导）

讲义 p22–27 给出的套路是两步走：先做**完美归纳**（把 $A=0$、$A=1$ 各代一遍，依据公理 A1 二值域），再做**代数推导**（用已有公理与规则一步步链式推出）。期末若碰到 "prove the theorem" 一类要求，两种写法都接受；但代数推导更贴近本章的化简题。下面三条是 04.1、04.2 真正用到的。

**Rule 10（吸收）**：

$$
\begin{aligned}
A+AB &= A\cdot1+AB &&\text{（Rule 4）}\\
     &= A(1+B) &&\text{（分配律）}\\
     &= A\cdot1 &&\text{（Rule 2）}\\
     &= A &&\text{（Rule 4）}
\end{aligned}
$$

关键在于提出公因子 $A$ 后括号里出现 $1+B$，用 Rule 2 打成 1，整项 $AB$ 就被"吃"掉了。

**Rule 11（消补号）**：

$$
\begin{aligned}
A+\overline AB &= (A+\overline A)(A+B) &&\text{（Rule 12 反用）}\\
          &= 1\cdot(A+B) &&\text{（Rule 6）}\\
          &= A+B &&\text{（Rule 4）}
\end{aligned}
$$

$\overline A$ 不是"划掉"的，而是先被 $(A+\overline A)$ 包起来再化成 1；这正是 Rule 11 与 Rule 10 的差别所在。

**Rule 12（第二分配律）**：

$$
\begin{aligned}
(A+B)(A+C) &= AA+AC+AB+BC &&\text{（分配律）}\\
           &= A+AC+AB+BC &&\text{（Rule 7）}\\
           &= A(1+C+B)+BC &&\text{（分配律、Rule 4）}\\
           &= A\cdot1+BC &&\text{（Rule 2）}\\
           &= A+BC &&\text{（Rule 4）}
\end{aligned}
$$

也就是说第二分配律不是额外公设，而是可以从第一分配律加 Rule 7、Rule 2 推出来的。04.2 第 6 步把这个链条倒过来用：$B+\overline BC=(B+\overline B)(B+C)$。

### 一致性定理为什么成立（顺带记住它的"加项"用途）

课堂笔记只把一致性定理当"删项的捷径"，但它同样可以从基本规则推出来，而且反过来读就是"往式子里加一个不改变函数的项"：

$$
\begin{aligned}
XY+\overline XZ+YZ &= XY+\overline XZ+(X+\overline X)YZ &&\text{（Rule 6 反用：}1=X+\overline X\text{）} \\
&= XY+\overline XZ+XYZ+\overline XYZ &&\text{（分配律）} \\
&= XY(1+Z)+\overline XZ(1+Y) &&\text{（提公因子）} \\
&= XY+\overline XZ &&\text{（Rule 2：}1+Z=1\text{；Rule 4：乘 1）}
\end{aligned}
$$

推导里最关键的一步是给 $YZ$ 乘 $(X+\overline X)$ 造出两个新项，再分别与 $XY$、$\overline XZ$ 吸收。所以一致性定理的真名是"consensus term（共识项）可删"：三项里两项含 $X$、两项含 $\overline X$、第三项恰好是两式剩余变量之积时，第三项是多余的。

上面两张表里最容易混的有三处。

**对偶与反演不是一回事。** 对偶变换只换 $\cdot/+$ 和 $0/1$，变量和上划线都不动（$A+AB=A$ 的对偶是 $A(A+B)=A$）；反演（求反函数）才把每个变量取反，例如 $\overline{AB}=\overline A+\overline B$。写规则名时不要混用。

**长杠与短杠的覆盖范围决定函数。** $\overline{A+\overline C}$ 是"$A$ 或 $\overline C$ 整体取反"，等于 $\overline A C$；而 $\overline A+\overline C$ 是"$\overline A$ 或 $\overline C$"。前者化简后是一个乘积项，后者是两个和项，完全不同的式子。读式子时先看杠盖到哪里。

**Rule 10、Rule 11、一致性定理都在"删东西"，判据不同。** Rule 10 看"包含"（$A$ 与 $AB$，同一变量、同一极性）；Rule 11 看"补号"（$A$ 吃掉紧跟在 $\overline A$ 后面那项里的补号）；一致性定理看"三项配对"（一正一反两项的剩余变量之积是第三项）。用错判据就会删掉不该删的项。

**最简 SOP 有两把尺**：先比项数（越少越好），项数相同再比文字总数（越少越好）。判定"不能再化"的实用办法是逐项删除测试——把每一项单独删掉，看函数是否改变；再配合穷举真值表或卡诺图核对。

两把尺的顺序不能反：一个乘积项对应一个与门，所以项数决定门数；项数相同时才轮到文字数，它影响与门输入数与连线。判卷先数项、再数文字，也是这个顺序。

### 标准 SOP 与最简 SOP 差在哪

标准 SOP 要求每一项都是最小项（含全部输入变量），所以同一个函数的标准 SOP 唯一；"最简 SOP"只要求项数与文字数最少，允许项只含部分变量。同一个函数两者可能差一倍：

$$
AB+AC+BC = \overline ABC + A\overline BC + AB\overline C + ABC = \Sigma m(3,5,6,7)
$$

左边是最简 SOP（3 项、6 个文字），右边是标准 SOP（4 项、12 个文字）。题干写 "minimized SOP" 就要左边；只有明确要 "standard / canonical SOP" 或让你写 $\Sigma m$ 时才写右边（转换方法见第 05 章）。

对照本章两题：04.1 的答案 $\overline A$ 只是 1 文字的蕴含项，连最小项都不是；04.2 的答案 $AB$、$AC$、$BC$ 都是 2 文字蕴含项。判卷若看到 4 个 3 文字项，会直接认为"没化简完"。

## 一条通式与一张归纳表

本章两道题都可以按下面 7 步走：

1. **读题定形式**：目标是不是 minimized SOP？题干是不是限定 "Boolean Algebra rules and laws"？变量有几个、共几分。
2. **数杠标层次**：把每条长杠覆盖的整块内容加上括号并起名（如 $X=\overline{AB}$），先想清楚"长杠盖到哪里"。
3. **破杠到底**：从最外层开始用 DeMorgan，一层一层剥，剥完立刻用 Rule 9 消双杠，直到只剩与、或、XOR 和单变量反号。
4. **展开成与或**：遇到 $\oplus$ 用 $\overline AB+A\overline B$ 展开；遇到括号用分配律展开；重复项用 Rule 5 / Rule 7 合并。
5. **消项**：Rule 10 吸收、Rule 11 消补号、一致性定理删冗余；适时用 Rule 6 造 1、Rule 4 去 1。
6. **检查最简**：数项数与文字数；对每项做删除测试；必要时用穷举或卡诺图对照。
7. **写答案并标规则**：最终写成 SOP，每行等号右边标出所用定理名，宁可多标一行也不要跳步。

| 看到卷面上是这个样子 | 用哪一条 | 跳到 |
|---|---|---|
| 一条长杠盖住整块，如 $\overline{X+Y}$、$\overline{XY}$ | DeMorgan 两定理 + Rule 9 | 04.1 步骤 2；04.2 步骤 1–2 |
| 式子中间夹着 $A\oplus B$ | 展开成 $\overline AB+A\overline B$ | 04.2 步骤 3 |
| 出现 $C+\overline C$、$B+\overline B$ | Rule 6 造 1，Rule 4 去 1 | 04.1 步骤 4；04.2 步骤 6 |
| 出现 $A+\overline AB$ 形态 | Rule 11 消补号 | 04.1 复盘"更短路线" |
| 一项是另一项的超集（$A+AB$） | Rule 10 吸收 | 04.1 步骤 7 |
| 三项两两含 $X$ 与 $\overline X$，第三项是剩余变量之积 | 一致性定理 | 04.1 变体 |
| 需要把同一项用两次（左右各配一个） | Rule 5 反用复制 | 04.2 步骤 4 |
| 拿不准"还能不能化" | 项数 → 文字数 → 删除测试 | 04.1 步骤 8；04.2 步骤 8 |
| 要转 POS、要画 K-map、要用 NAND 搭 | Rule 12 反用、卡诺图、DeMorgan | 第 05、06 章；本章「收尾」 |

破杠顺序值得单独记：**从外往内**。外层长杠拆开后内层结构原样保留，每拆一层括号就少一层；反过来先展开内层，会让式子在还没破杠时就变长，抄写时每个分支都要乘一遍外层因子，漏项几乎必然发生。口诀是"先长杠、后小杠；先外层、后内层"。

两条路线怎么取舍：官方那种"补齐—配对"路线步子碎但每步机械，适合考场保正确；"一眼提公因子、一次消干净"的捷径快，但要求先看穿公共结构，适合复核。两种路线得到同一答案，基本可以确定没算错。

写答案时还有两条格式约定值得养熟：一是每行只做一件事，等号右侧用括号标出定理名（官方解答省掉了定理名，那是留给学生展示的）；二是最终答案单独成行，并在最后一行前用 Rule 10/11/一致性定理做一次"还能不能删"的对照。按这个格式写，即使中间某步算错，也能靠规则名拿到大部分过程分。

---

## 题型 04.1 把带长杠的反变量式子化简到最简 SOP

### 识别特征

- 题干句式 "Simplify the Boolean equations … using Boolean theorems"，没有真值表、也没有要求画卡诺图。
- 式子由 3–4 个乘积项相加组成，其中**至少一项整项带长杠**（如 $\overline{A+\overline C}$），其余项只有单变量反号。
- 目标形式写死为 minimized SOP：答案必须是若干乘积项之和，不能留括号、不能化成 POS。
- 分值通常只有 4 分，但答案可能极短（本题只剩一个文字）。看到这些特征直接跳本小节。
- 题干"看起来很长的式子"往往只是假象：真正要处理的只有一两处结构，即整项取反的括号和多余的那一项；圈出来之后剩的都是机械合并，不要被项数与杠数吓住。

### 原题

> **来源**：F2025f Q3(1)（4 分）· PDF p3

本题所在的 Q3 共 12 分，本小节只处理第 (1) 小问；同题 (2) 是补码加法，见[第 02 章 补码与有符号算术](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic)，(3) 是标准 POS，见[第 05 章 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms)。

> (1) (4 points) Simplify the Boolean equations $Y = \overline A\overline B + \overline A B\overline C + \overline{A+\overline C}$ using Boolean theorems.

![图 04-1 F2025f Q3(1) 题干](img/ch04-f2025f-q3-expr.png)

*图 04-1：F2025f Q3(1) 原题。最后一项是整项取反 $\overline{A+\overline C}$，内层 $\overline C$ 上另有一条短杠（出自原卷 p3）。*

题干只有这一句英文，没有真值表、没有卡诺图；"Boolean theorems" 指的就是讲义里那 12 条规则加 DeMorgan，答题时只能沿代数变形走。

### 官方答案

**Answer.** $Y = \overline A$.

原卷 Solution 逐行誊录如下（上划线位置以图 04-2 为准）：

$$
\begin{aligned}
Y &= \overline A\overline B + \overline A B\overline C + \overline{A+\overline C} \\
  &= \overline A\overline B(C+\overline C) + \overline A B\overline C + \overline AC \\
  &= \overline A\overline B C + \overline A\overline B\overline C + \overline AB\overline C + \overline AC \\
  &= \overline A\overline B C + \overline A\overline C + \overline AC \\
  &= \overline A\overline B C + \overline A \\
  &= \overline A
\end{aligned}
$$

![图 04-2 F2025f Q3(1) 官方解答](img/ch04-f2025f-q3-sol.png)

*图 04-2：原卷 p3 给出的完整解答，共 6 行（出自原卷 p3）。*

> 官方解法本身正确，无勘误；但它只写变形、不写依据，考场上要把每一步的定理名补在等号右侧，理由见下方「答案复盘」表。

官方解答里有两处技巧后面几节还会用到：第二行把 $\overline A\overline B$ 乘上 $(C+\overline C)$，是 Rule 6 反用造 1；第五行把 $\overline A\overline BC+\overline A\overline C$ 收成 $\overline A\overline BC+\overline A$，是 Rule 10 吸收。看官方答案时如果觉得"这一步怎么来的"，先往前找"乘 1"或"提公因子"，基本都能接上。

### 解题步骤

1. **数杠、标层次**。三项里 $\overline A\overline B$ 与 $\overline A B\overline C$ 只有单变量反号；第三项的长杠盖住整个 $A+\overline C$，里面 $\overline C$ 上还有短杠。规则：长杠盖到哪里，DeMorgan 就作用到哪里。把式子照抄一遍：$Y=\overline A\overline B+\overline A B\overline C+\overline{A+\overline C}$。
2. **破最后一项的长杠**：$\overline{A+\overline C}=\overline A\cdot\overline{\overline C}=\overline AC$。规则：DeMorgan 第二定理（和的补 = 各自补的积）$\overline{X+Y}=\overline X\overline Y$，再用 Rule 9（$\overline{\overline C}=C$）消双杠。
3. **重写成纯与或式**：$Y=\overline A\overline B+\overline AB\overline C+\overline AC$。三项都是乘积项，已经是最简 SOP 的候选形式。
4. **给第一项乘 1**：$\overline A\overline B=\overline A\overline B(C+\overline C)$。规则：Rule 6 反用（$C+\overline C=1$）加 Rule 4（乘 1 不变）。目的只有一个——造出 $\overline A\overline B\overline C$，好在下一步与 $\overline AB\overline C$ 配对。
5. **展开并第一次合并**：$\overline A\overline B C+\overline A\overline B\overline C+\overline AB\overline C+\overline AC=\overline A\overline BC+\overline A\overline C+\overline AC$。规则：分配律展开；$\overline A\overline B\overline C+\overline AB\overline C=\overline A\overline C(B+\overline B)=\overline A\overline C$ 是提取公因子 $\overline A\overline C$，再用 Rule 6 得 $B+\overline B=1$、Rule 4 去 1。
6. **第二次合并**：$\overline A\overline C+\overline AC=\overline A(C+\overline C)=\overline A$。规则：提取公因子 $\overline A$，Rule 6 得 $C+\overline C=1$，Rule 4 去 1。
7. **吸收最后一项**：$\overline A\overline BC+\overline A=\overline A$。规则：Rule 10（$A+AB=A$，此处 $A=\overline A$、$B=\overline BC$）。$\overline A\overline BC$ 是 $\overline A$ 的子集，被吸收。
8. **收尾自检**：(a) 结果 1 项 1 文字，无法再少；(b) 复核真值：三项都含 $\overline A$，所以只有 $A=0$ 时 $Y=1$，即 $\Sigma m(0,1,2,3)$，与 $\overline A$ 一致；(c) 检查有没有漏掉的杠——本题唯一的长杠已经在第 2 步剥掉。

这个顺序不是唯一，但每一步都有"不得不这样做"的理由：第 2 步必须最先做，因为第三项是唯一整块取反的，不变成乘积项就无法与另外两项合并；第 4 步的 $(C+\overline C)$ 必须乘在**缺 $C$ 的那一项**上（第一项缺 $C$，第二项已有 $\overline C$，乘它只会得到 $C\overline C=0$）；第 5、6 步连续两次"提公因子 + Rule 6 + Rule 4"，每轮消掉一个变量，最后剩下来的就是三项公共拥有的 $\overline A$。

考场上可以这样连起来写（括号里是给分点）：

$$
\begin{aligned}
Y &= \overline A\overline B + \overline A B\overline C + \overline{A+\overline C} \\
  &= \overline A\overline B + \overline A B\overline C + \overline AC
     &&\text{（DeMorgan + Rule 9）} \\
  &= \overline A\overline B(C+\overline C) + \overline A B\overline C + \overline AC
     &&\text{（Rule 6 反用、Rule 4）} \\
  &= \overline A\overline BC + \overline A\overline B\overline C + \overline AB\overline C + \overline AC
     &&\text{（分配律）} \\
  &= \overline A\overline BC + \overline A\overline C(B+\overline B) + \overline AC
     &&\text{（提公因子）} \\
  &= \overline A\overline BC + \overline A\overline C + \overline AC
     &&\text{（Rule 6、Rule 4）} \\
  &= \overline A\overline BC + \overline A(C+\overline C)
     &&\text{（提公因子、Rule 6）} \\
  &= \overline A\overline BC + \overline A
     &&\text{（Rule 4）} \\
  &= \overline A
     &&\text{（Rule 10）}
\end{aligned}
$$

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $\overline{A+\overline C}=\overline A\cdot\overline{\overline C}=\overline AC$ | DeMorgan 第二定理 $\overline{X+Y}=\overline X\overline Y$，再用 Rule 9 | 不能只把 $\overline C$ 变 $C$：和的补要**每个**变量都取反；也不能不破杠，留着长杠无法变成乘积项 |
| $\overline A\overline B(C+\overline C)$ | Rule 6 反用（$C+\overline C=1$）+ Rule 4（乘 1 不变） | 目的是造出 $\overline A\overline B\overline C$ 与 $\overline AB\overline C$ 配对；不乘这一步，两项没有公共的 $\overline C$ 可提 |
| $\overline A\overline BC+\overline A\overline B\overline C+\overline AB\overline C+\overline AC$ | 分配律展开 | 展开后四项都只差 $B$、$C$ 的极性，才能合并；不展开就只能停在"两项加一项"，看不出化简 |
| $\overline A\overline B\overline C+\overline AB\overline C=\overline A\overline C$ | 提公因子 $\overline A\overline C$ + Rule 6（$B+\overline B=1$）+ Rule 4 | 两项只差 $B/\overline B$，合并后消掉一个文字；不能直接删其中一项，因为它们各自覆盖不同的行 |
| $\overline A\overline C+\overline AC=\overline A$ | 提公因子 $\overline A$ + Rule 6（$C+\overline C=1$）+ Rule 4 | 两项只差 $C/\overline C$；合并后 $C$ 被消掉 |
| $\overline A\overline BC+\overline A=\overline A$ | Rule 10（$A+AB=A$，取 $A=\overline A$、$B=\overline BC$） | 被吸收项 $\overline A\overline BC$ 是 $\overline A$ 的子集；这不是一致性定理，因为两项含的是同一个 $\overline A$，没有"一正一反"的配对项 |

官方走的是"**补齐—配对**"路线：先用 Rule 6 反用把一项写成两项，制造出可以配对的 $\overline A\overline B\overline C$，然后连续两次"提公因子 + Rule 6 + Rule 4"，最后 Rule 10 吸收。每一步只做一件事，适合照抄，缺点是行数多。

还有一条更短的路，考场上同样满分，前提是你能一眼看出三项都含 $\overline A$：

$$
Y=\overline A(\overline B+B\overline C+C)=\overline A(\overline B+\overline C+C)=\overline A(\overline B+1)=\overline A
$$

用到的规则依次是：分配律提 $\overline A$ → Rule 11（$\overline B+B\overline C=\overline B+\overline C$）→ Rule 6（$\overline C+C=1$）→ Rule 2（$\overline B+1=1$）→ Rule 4（乘 1）。

两条路线在考场上可以互补：正式作答按官方路线一步一行地写（碎但稳），检查时用短路线重算一遍（快但要求眼力）。两边答案一致，基本可以放心交卷。

**为什么不能一开始就删项？** Rule 10 要求一项"包含"另一项（同一变量的同一极性）。$\overline A\overline B$ 与 $\overline AB\overline C$ 一个含 $B$、一个含 $\overline B$，互不包含；必须先把 $B$ 消掉（展开配对或提公因子）才能吸收。

**答案确实最简吗？** 答案只有 1 项 1 文字，已经没有可删的项、可合并的同变量。并且三项都含 $\overline A$ 这一点保证了函数只在 $A=0$ 的 4 行取 1，任何不含 $\overline A$ 的项都不能单独覆盖这 4 行，所以形式只能是 $\overline A$。换句话说，$\overline A$ 不是"碰巧"化出来的，而是由"三项都含 $\overline A$、且合起来覆盖全部 $A=0$ 的行"直接决定的；看到这种结构，先猜答案、再验证，往往比硬推更快。

| 卷面上写出的行 | 判卷会找什么 | 漏写会怎样 |
|---|---|---|
| $\overline{A+\overline C}=\overline AC$ | DeMorgan 是否拆对、双杠是否消掉 | 后面全错，答案多留一个和项 |
| $\overline A\overline B(C+\overline C)$ | 有没有说明"乘 1"的依据（Rule 6） | 多出来的项像"凭空的"，可能扣该步 |
| 四行的展开式 | 分配律是否逐项落地 | 跳跃处容易被判"跳步" |
| 两次合并（提公因子） | 是否写出 $B+\overline B=1$、$C+\overline C=1$ | 合并看起来像"直接删项" |
| $Y=\overline A$ | 最后一步 Rule 10 是否标出 | 只剩答案，过程分大部分丢掉 |

以上是评卷的一般倾向，各年给分细则不同，但"每行标定理"永远不亏。

验证方式：已用 Python 对 $A,B,C$ 的 8 种输入穷举，官方解答的 6 行逐行与原式求值一致（真值 11110000，$\Sigma m(0,1,2,3)$）；并对全部合法蕴含项做覆盖搜索，证明 1 项 1 文字的 $\overline A$ 是唯一最小解，脚本为 `_final_work/verify/ch04-verify.py` 的 A 段。

### 易错点

- **漏看最后一项的长杠**。把 $\overline{A+\overline C}$ 当成 $A+\overline C$：前者是 $\overline AC$，后者带着整个 $A$，函数会变成 $A+\overline B+\overline C$，与正确答案 $\overline A$ 有 5 行不同（$m_3,m_4,m_5,m_6,m_7$），答案也从 1 个文字变成 3 项。正确做法：动笔前先给每条杠画出覆盖范围。
- **DeMorgan 只取反一部分变量**。$\overline{A+\overline C}$ 误写成 $\overline A+\overline C$ 或 $\overline A\overline C$。和的补是"各自补的积"：$\overline A\cdot\overline{\overline C}$，再消双杠得 $\overline AC$。
- **把"合并"当成"吸收"**。看到 $\overline A\overline B+\overline AB\overline C$ 就想直接删掉一项；两项的变量集合互不包含时 Rule 10 用不上。要么展开配对，要么提公因子。
- **乘了 $(C+\overline C)$ 却不化 1**。写到 $\overline A\overline B(C+\overline C)$ 就停笔，答案没化简完；看见 $X+\overline X$ 立刻用 Rule 6 换成 1，再用 Rule 4 去掉 1。
- **最后一步不写理由**。过程分按行给，直接写 $Y=\overline A$ 会把大部分分丢掉；每行等号右边都标上定理编号。

### 变体

- **把最后一项改成 $\overline{A+C}$**：$Y=\overline A\overline B+\overline AB\overline C+\overline{A+C}$，则 $\overline{A+C}=\overline A\overline C$，提出 $\overline A$ 后括号内为 $\overline B+B\overline C+\overline C=\overline B+\overline C$，答案 $Y=\overline A\overline B+\overline A\overline C$（2 项 4 文字）。只少一条内层杠，答案就从 1 个文字变成 2 项，这就是"读杠"的分量。
- **讲义同型题（p32 例 3）**：$Y=AB+A(B+C)+B(B+C)$ → 分配律展开、Rule 5/7 合并、两次 Rule 10 吸收，答案 $AC+B$。动作与本题第 5–7 步相同，只是没有长杠。
- **带一致性定理的（p33 例 4）**：$Y=BC+\overline BD+CD$ 中 $CD$ 是 $BC$ 与 $\overline BD$ 的 consensus term，可一步删掉，答案 $BC+\overline BD$；若不敢删，就乘 $(B+\overline B)$ 展开再吸收，殊途同归。
- **若题目要求 "in POS"**：见[第 05 章 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms)；若要求"用 NAND 门实现"，见本章末尾的「收尾」一节。

---

## 题型 04.2 剥掉多重横杠并把 XOR 展开成最简 SOP

### 识别特征

- 题干 "convert the expression … to its minimized Sum of Products (SOP) form using Boolean Algebra rules and laws"，注意 "convert" 与 "minimized" 两个词。
- 式子的典型外形：**一条长杠盖住整个乘积**，乘积内部又有带杠的因子，还可能夹着 $\oplus$（XOR）。
- 直接看不出答案：必须先破杠、再展开 XOR，才能得到乘积项之和；官方解答通常 6–8 行。
- 分值一般 5 分，每一行变形都是独立的采分点。看到多重横杠 + XOR 的组合直接跳本小节。
- 若式子没有 XOR、只有多重横杠（如 $\overline{\overline{A+B}+\overline C}$），动作与本题第 1–2 步完全相同，仍按本小节的破杠顺序处理，只是少了展开 XOR 那一步。

### 原题

> **来源**：F2025s Q3(2)（5 分）· PDF p3

本题所在 Q3 共 10 分，本小节只处理第 (2) 小问；第 (1) 小问是浮点数转 IEEE 754 单精度，见[第 03 章 浮点与校验编码](/ECE2050-Digital-Logic-and-Systems/final-03-floating-point-and-codes)。

> (2) (5 points) Please convert the expression $Y = \overline{\overline{AB}\ \overline{(A \oplus B)C}}$ to its **minimized** Sum of Products (SOP) form using Boolean Algebra rules and laws.

![图 04-3 F2025s Q3(2) 题干](img/ch04-f2025s-q3-expr.png)

*图 04-3：F2025s Q3(2) 原题。外层一条长杠盖住 $\overline{AB}$ 与 $\overline{(A\oplus B)C}$ 两个因子的乘积，两个因子各有一条内层杠（出自原卷 p3）。*

### 官方答案

**Answer.** $Y = AB+AC+BC$.

原卷 Solution 逐行誊录如下（上划线位置以图 04-4 为准）：

$$
\begin{aligned}
Y &= \overline{\overline{AB}\ \overline{(A\oplus B)C}} \\
  &= AB + (A\oplus B)C \\
  &= AB + \overline ABC + A\overline BC + AB \\
  &= A(B+\overline BC) + B(A+\overline AC) \\
  &= A(B+\overline B)(B+C) + B(A+\overline A)(A+C) \\
  &= A(B+C) + B(A+C) \\
  &= AB+AC+BC
\end{aligned}
$$

![图 04-4 F2025s Q3(2) 官方解答](img/ch04-f2025s-q3-sol.png)

*图 04-4：原卷 p3 给出的完整解答，共 7 行（出自原卷 p3）。*

> **勘误**：原卷第 5 行末尾多写了一个右括号（$A+C))$），已按上下行上下文确认是排版笔误，正确写法为 $A(B+\overline B)(B+C)+B(A+\overline A)(A+C)$。另外，第 3 行多写的一项 $AB$ 不是错误：它由 Rule 5 反用（$AB=AB+AB$）复制而来，是下一行左右各配一个 $AB$ 所必需的（讲义 p31 例 2 用过同一招）。

读官方解答时建议先遮住最后一行、用前一行自己推一遍：第 4 行 $A(B+\overline BC)+B(A+\overline AC)$ 里两个括号形状相同，各用一次 Rule 11 就能得到 $A(B+C)+B(A+C)$，再展开就是 $AB+AC+BC$。遮住一行自测，是检查自己"会不会用定理"最快的方法。

### 解题步骤

1. **数杠、给每块起名**。外层长杠盖住整个乘积，设 $X=\overline{AB}$、$W=\overline{(A\oplus B)C}$，则 $Y=\overline{XW}$。规则：先看长杠盖到哪里，再决定 DeMorgan 的作用范围。
2. **外层破杠**：$\overline{XW}=\overline X+\overline W=AB+(A\oplus B)C$。规则：DeMorgan 第一定理（积的补 = 各自补之和）$\overline{XY}=\overline X+\overline Y$，再用 Rule 9 消掉 $\overline{\overline{AB}}$、$\overline{\overline{(A\oplus B)C}}$ 的双杠。
3. **展开 XOR**：$A\oplus B=\overline AB+A\overline B$（异或定义），所以 $(A\oplus B)C=\overline ABC+A\overline BC$（分配律）。
4. **把 $AB$ 复制一份**：$Y=AB+\overline ABC+A\overline BC+AB$。规则：Rule 5 反用（$AB=AB+AB$），把同一项写两遍是合法的。目的：下一行左边一组要以 $A$ 提因子（配一个 $AB$），右边一组要以 $B$ 提因子（再配一个 $AB$）。
5. **分组、提公因子**：$Y=A(B+\overline BC)+B(A+\overline AC)$。规则：分配律反向合并，$(AB+A\overline BC)=A(B+\overline BC)$、$(\overline ABC+AB)=B(A+\overline AC)$。
6. **把两个括号打成 1**：$B+\overline BC=(B+\overline B)(B+C)=B+C$，$A+\overline AC=(A+\overline A)(A+C)=A+C$。规则：Rule 12 反用 $X+YZ=(X+Y)(X+Z)$，再用 Rule 6（$B+\overline B=1$）与 Rule 4（乘 1 不变）。**更快的写法**是直接对 $B+\overline BC$ 用 Rule 11（取 $A=B$）：$B+\overline BC=B+C$，一步到位。
7. **展开合并**：$Y=A(B+C)+B(A+C)=AB+AC+AB+BC=AB+AC+BC$。规则：分配律展开、Rule 5（$AB+AB=AB$）。
8. **收尾自检**：(a) 结果 3 项 6 文字；(b) 真值表核对：只有 $A,B,C$ 中至少两个为 1 时 $Y=1$，即 $\Sigma m(3,5,6,7)$；(c) 逐项删除测试：删 $AB$、$AC$、$BC$ 中任何一项，函数都改变，说明三项缺一不可。

第 4 步复制的对象只能是 $AB$：破杠后式子是 $AB+\overline ABC+A\overline BC$，要凑出的两组分别是"以 $A$ 提因子"的 $AB+A\overline BC$ 和"以 $B$ 提因子"的 $\overline ABC+AB$，两组都需要 $AB$。复制 $AB$ 而不复制别的项，是因为它本来就是原式的一项，复制后不改变函数（Rule 5）；复制其他项反而会引入新的行。

考场上可以这样连起来写（括号里是给分点）：

$$
\begin{aligned}
Y &= \overline{\overline{AB}\ \overline{(A\oplus B)C}} \\
  &= AB+(A\oplus B)C
     &&\text{（DeMorgan、Rule 9）} \\
  &= AB+\overline ABC+A\overline BC+AB
     &&\text{（XOR 定义、分配律、Rule 5 反用）} \\
  &= A(B+\overline BC)+B(A+\overline AC)
     &&\text{（分配律反向合并）} \\
  &= A(B+\overline B)(B+C)+B(A+\overline A)(A+C)
     &&\text{（Rule 12 反用）} \\
  &= A(B+C)+B(A+C)
     &&\text{（Rule 6、Rule 4）} \\
  &= AB+AC+BC
     &&\text{（分配律、Rule 5）}
\end{aligned}
$$

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $\overline{XW}=\overline X+\overline W=AB+(A\oplus B)C$ | DeMorgan 第一定理 $\overline{XY}=\overline X+\overline Y$ + Rule 9 | 若先展开内层 XOR 再破外层杠，会出现三层括号、六个乘积项，漏项概率大幅上升；先破外层最省 |
| $AB+\overline ABC+A\overline BC+AB$ | XOR 定义 $A\oplus B=\overline AB+A\overline B$ + 分配律 + Rule 5 反用 | 官方把 $AB$ 写了两遍，是为下一步左右各配一个 $AB$；只写一遍也能走到答案（先合并 $AB+A\overline BC=A(B+C)=AB+AC$，再处理剩下的 $\overline ABC$），但要多绕两步 |
| $A(B+\overline BC)+B(A+\overline AC)$ | 分配律反向合并 | 四项正好配成两组：$AB+A\overline BC$ 与 $\overline ABC+AB$；不分组就还要继续展开 |
| $A(B+\overline B)(B+C)$ | Rule 12 反用 $X+YZ=(X+Y)(X+Z)$ | 也可以用 Rule 11 一步得 $B+\overline BC=B+C$；官方选 Rule 12 路线，是因为下一行还要用 Rule 6 把 $B+\overline B$ 打成 1，展示"括号里造 1"的完整套路 |
| $A(B+C)+B(A+C)$ | Rule 6（$B+\overline B=1$、$A+\overline A=1$）+ Rule 4 | 两个 1 必须消掉，否则不是与或式的最低项数形式 |
| $AB+AC+BC$ | 分配律展开 + Rule 5（$AB+AB=AB$） | 展开得四项 $AB+AC+AB+BC$，重复的 $AB$ 用 Rule 5 合并；这一步之后没有任何一项包含另一项 |
| 为什么停在 3 项 | Rule 10 与一致性定理都要求特定形态 | 三项两两都不构成"包含"关系，也找不到"一正一反 + 剩余变量之积"的第三项；剩下的候选只有 3 个 2 文字蕴含项，恰好覆盖 $m_3,m_5,m_6,m_7$ |

官方这一题的两处"多余"都值得单独记住：第 3 行多出来的 $AB$ 是**主动复制**（Rule 5 反用），第 5 行末尾的右括号是**排版笔误**。前者是技巧，后者不能照抄。

**为什么不能再合并？** $AB+AC+BC$ 覆盖的是"三变量中至少两个为 1"的四行。任何两项都只覆盖其中两行，第三项是补足剩下两行的必需品；用一致性定理检查也删不掉——若删 $BC$，$A=0,B=C=1$ 这一行就丢了 1。这就是"最简"的判据。

这也解释了官方为什么特意复制 $AB$：复制后四项能配成两组、提出两个因子；若只写一遍，就得先合并 $AB+A\overline BC=A(B+C)=AB+AC$，剩下 $\overline ABC$ 还要再用 Rule 11 转成 $AC+BC$ 才能收尾——多绕两步，中间也更容易漏项。

| 卷面上写出的行 | 判卷会找什么 | 漏写会怎样 |
|---|---|---|
| 外层 DeMorgan 结果 | 长杠覆盖范围是否看对 | 整题方向错，后面全废 |
| XOR 展开 | $\overline AB+A\overline B$ 是否两项齐全 | 少一项，最终少一个乘积项 |
| 四项 + 复制的 $AB$ | Rule 5 反用是否说明 | 多出来的 $AB$ 像"凭空项" |
| 两个括号化成 1 | Rule 12（或 Rule 11）、Rule 6 是否标出 | 括号没消 1，答案不算最简 |
| $AB+AC+BC$ | 项数与文字数是否最少 | 停在 4 项或 7 项只拿部分分 |

验证方式：已用 Python 对 8 种输入穷举，官方 7 行逐行与原式求值一致（真值 00010111，$\Sigma m(3,5,6,7)$）；对全部合法蕴含项做覆盖搜索，证明 3 项 6 文字的 $AB+AC+BC$ 是唯一最小解；并分别删去 $AB$、$AC$、$BC$ 验证函数都会改变（$\Sigma m$ 分别变成 $\{3,5,7\}$、$\{3,6,7\}$、$\{5,6,7\}$），脚本为 `_final_work/verify/ch04-verify.py` 的 B 段。

### 易错点

- **漏掉最外层长杠**。读成 $\overline{AB}\cdot(A\oplus B)C$（题库清单的誊录就是这样），函数变成 $(A\oplus B)C$，最小 SOP 只有 2 项（$\Sigma m(3,5)$）；读成 $\overline{AB}\cdot\overline{(A\oplus B)C}$ 则得到另一个 3 项函数（$\Sigma m(0,1,2,4)$）。两种读法都与官方答案 $AB+AC+BC$ 对不上。正确做法：先数杠的层数——本题外层 1 条、两个因子各 1 条，共 3 条。
- **把 XOR 当 OR 或 XNOR**。$A\oplus B$ 写成 $A+B$，或把 $\oplus$ 当成同或 $\odot$。XOR 展开是 $\overline AB+A\overline B$；若题干给的是 $\odot$（XNOR），才展开成 $AB+\overline A\overline B$。
- **DeMorgan 忘换乘加、双杠不消**。$\overline{XW}$ 误写成 $\overline X\overline W$（这是 $\overline{X+W}$ 的展开），或 $\overline X+W$（漏取反一个因子）；$\overline{\overline{AB}}$ 要立刻用 Rule 9 变成 $AB$，留着双杠既判不出最简，也容易在下一步抄错。积的补是"各自取反再相加"。
- **复制了 $AB$ 却只用掉一份**。第 3 行写四项、第 4 行只配出 $A(B+\overline BC)$ 而把另一个 $AB$ 丢掉，后面就会多出无法合并的项。复制项必须左右各用一次。
- **最后写成 POS**。$AB+AC+BC$ 是对的，$(A+B)(A+C)(B+C)$ 与它等价但形式不对——题目要的是 Sum of Products，POS 是第 05 章的内容。

### 变体

- **同型多重杠（讲义 p29 例 (a)）**：$Y=\overline{\overline{(A+B)}+\overline C}=(A+B)C=AC+BC$（2 项 4 文字）。两次 DeMorgan + Rule 9，动作与本题第 1–2 步相同，只是没有 XOR。
- **练习读杠：把最外层杠去掉**。$Y=\overline{AB}\cdot\overline{(A\oplus B)C}=(\overline A+\overline B)(\overline{A\oplus B}+\overline C)$，展开后最小 SOP 为 $\overline A\overline B+\overline A\overline C+\overline B\overline C$（3 项 6 文字）。项数与官方答案相同、函数完全不同——这正是"读错一层杠"的代价。
- **改问标准 SOP**：$Y=AB+AC+BC$ 的标准 SOP 是 $\overline ABC+A\overline BC+AB\overline C+ABC$（4 个最小项，$\Sigma m(3,5,6,7)$），文字数从 6 涨到 12。"标准"求的是唯一，不是最简，两者转换见第 05 章。
- **改问 POS 或门级实现**：若题目要求 "in POS"，先按本章化简再用 Rule 12 反用转成和项之积，见[第 05 章 标准形式与逻辑互转](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms)；若要求 "using NAND gates only"，见本章「收尾」与[第 06 章 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)。

---

## 收尾：最简式怎么落到二级门（NAND / NOR 与反变量处理）

本章两题的答案都停在"最简 SOP"，但同一套变形会直接用在门级题上（例如 F2025f Q4 的 NAND 实现，见第 06 章）。最简式落到电路，只有三种常见搭法，外加一条"反变量怎么处理"。

这三种搭法对应同一个函数的三种等价写法，门数、级数相同，区别只在允许用哪些门型；考场上按题目给的门型选一行照搭即可。若最简式里还留着单变量反号，再看表末一行补反相器。

| 搭法 | 做法 | 本题对应 | 门数 | 级数 |
|---|---|---|---|---|
| 与-或（SOP） | 每个乘积项一个与门，再把与门输出送进或门 | F2025s：$AB+AC+BC$ | 3 个 2 输入与门 + 1 个 3 输入或门 | 2 |
| NAND-NAND | 对 SOP 整体用 DeMorgan：$AB+AC+BC=\overline{\overline{AB}\cdot\overline{AC}\cdot\overline{BC}}$ | F2025s：$AB+AC+BC$ | 3 个 2 输入 NAND + 1 个 3 输入 NAND | 2 |
| NOR-NOR（POS） | 先把 SOP 转成 POS，再对整体用 DeMorgan | F2025s：$(A+B)(A+C)(B+C)$ | 3 个 2 输入 NOR + 1 个 3 输入 NOR | 2 |
| 单反变量 | $\overline A=NAND(A,A)=NOR(A,A)$ | F2025f：$\overline A$ | 1 个 | 1 |

NAND-NAND 的依据只有一行 De Morgan：$\overline{\overline{AB}\cdot\overline{AC}\cdot\overline{BC}}=AB+AC+BC$；为什么正好抵消、`2n-3` 怎么拼见[第 06 章 06.3](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)。意思是：**把与-或式里的"与门"换成输出带气泡的与门（NAND），再把或门也换成 NAND，功能不变**——因为 NAND 的输出天然带反相，正好吃掉 DeMorgan 产生的那层反号。

从与-或电路改成 NAND-NAND 时，动手只需记两句话：每个与门换成 NAND（输出端多一个气泡），或门也换成 NAND（它的输入正好落在原来与门输出气泡的位置）；每根线上"与门的输出气泡"与"或门的输入气泡"是同一个，互相抵消，所以功能不变。这就是气泡推移（bubble pushing）最简单的形态，更长的链条（或-与式改 NOR-NOR）同理。

![图 04-5 AB+AC+BC 的 NAND-NAND 实现](img/ch04-f2025s-q3-nand.svg)

*图 04-5：$AB+AC+BC$ 的 NAND-NAND 两级实现。三个 2 输入 NAND 分别产生 $\overline{AB}$、$\overline{AC}$、$\overline{BC}$，再送入一个 3 输入 NAND，输出即为 $AB+AC+BC$（按 DeMorgan 反推得到）。*

反变量处理有三条实用规则：

- **先化简、后补反相器**。不要在化简中途为了"消反号"乱加门；最简式里每个带杠的文字，到门级再补一个输入反相器（或用 NAND/NOR 接成反相器）。
- **把整项反压成单变量反**。破杠的目的就是让最终式子里不再有"整块取反"。F2025s 的答案没有反号，直接 4 个门；F2025f 的答案只剩 $\overline A$，补 1 个反相器即可。
- **只有二输入 NAND 时自己拼多输入**。$NAND3(x,y,z)=NAND\!\big(NAND(NAND(x,y),NAND(x,y)),z\big)$：里面两个 NAND 先得到 $xy$，再与 $z$ 做 NAND 就得到 $\overline{xyz}$。NOR 同理可用 DeMorgan 转换。

| 答案里剩下的反号形态 | 门级要补的门 | 本卷例子 |
|---|---|---|
| 没有单变量反号 | 0 个反相器 | F2025s：$AB+AC+BC$ |
| 1 个单变量反号 | 1 个（用 NAND/NOR 接成反相器也算 1 个） | F2025f：$\overline A$ |
| $k$ 个不同变量的反号 | $k$ 个，各乘积项共用 | 如 $A\overline B+\overline AC$ 要 2 个 |
| 整块取反 | 必须先 DeMorgan 拆掉，不能直接补一个反相器 | 本章两题的原式都是 |

二输入 NOR 拼三输入同理：$NOR3(x,y,z)=NOR\!\big(NOR(NOR(x,y),NOR(x,y)),z\big)$——先两个 NOR 拼出 $x+y$，再与 $z$ 做 NOR 得到 $\overline{x+y+z}$。

门数按门型数：与门、或门、与非门、或非门、反相器各算一个门，输入信号和连线不计；多输入门按 1 个门算。若题目规定"只能用二输入门"，先把多输入门按上面的方法拆开，再重新数。

门级题还有三个常见扣分点：漏标输出端的气泡、把 NAND-NAND 画成"与门 + 或门 + 反相器"（白白多一级）、反变量没有统一从输入侧取。画完电路后在每个门输出写上它的逻辑表达式，逐级对照最简式的每一项，能查出绝大多数接线错误。

### 三个常见追问

- **问：最简式一定给出门数最少的电路吗？** 对二级与-或结构基本成立：项数决定与门个数，文字数决定与门输入数。但不同门型库可能有差异；期末题限定二级，按最简式数门即可。
- **问：NAND-NAND 最后那个 NAND 要不要再算一个反相器？** 不用。它的气泡就是 DeMorgan 那层反号，已经在"或门换 NAND"时算进去了。
- **问：题目同时允许反相器和 NAND，反变量怎么取？** 优先让 NAND 兼作反相器（$NAND(A,A)=\overline A$），可以少列一种门型；若题目要求"只用 NAND"，就全用 NAND，反号也用它实现。

### 画完电路后怎么自检

1. 在每个门输出旁写出它的逻辑表达式，不要只画线。
2. 从输入往输出逐级代入，得到最终输出式。
3. 把输出式与最简式**逐项对照**，不是"看起来差不多"就行。
4. 数一遍门数与题目允许的门型，确认没有多用门、没有多一级。

若题目限定"只能用 NAND 门"或"只能用 NOR 门"，完整的填门规则与气泡推移画法见[期中第 08 章 通用门实现](/ECE2050-Digital-Logic-and-Systems/midterm-08-universal-gate-implementation)；期末的门级题与卡诺图见[第 06 章 卡诺图与门级实现](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)。本章要记的只有一句：**最简 SOP 先保证门数少，再换门型；换门型靠的是 DeMorgan，不改变功能。**

验证方式：已用 Python 对 $A,B,C$ 的 8 种输入穷举，NAND-NAND 实现与 NOR-NOR 实现都与 $AB+AC+BC$ 逐行一致；$NAND(A,A)=NOR(A,A)=\overline A$；二输入 NAND 拼出的三输入 NAND 与直接定义一致（脚本 `_final_work/verify/ch04-verify.py` 的 D 段）。
