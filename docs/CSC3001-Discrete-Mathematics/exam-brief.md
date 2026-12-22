---
title: 考前概要：结论与公式（LN0–LN13）
---

# CSC3001 考前概要

> 结论与公式速查｜覆盖 LN0–LN13 共 16 份课件
>
> 只列可直接使用的结论、公式与判断标准；不展开推导、证明或演算，不附练习题。`〔LN… p.…〕` 为对应课件页码，方便回查原文。

# 第一部分　逻辑、集合与证明

## LN0　导论（Introduction）

- **空集关系**：$\emptyset\subseteq\mathbb{R}$，不是 $\emptyset\in\mathbb{R}$。〔LN0 p.12〕
- **平方不等式的方向**：$x^2\ne y^2\Rightarrow x\ne y$，但反过来不成立，不能写成 $\Leftrightarrow$。〔LN0 p.12〕
- **同向不等式相乘**：$a>b,\ c>d\;\not\Rightarrow\;ac>bd$；$ac$ 与 $bd$ 可大、可小、可相等。〔LN0 p.12〕
- **奇数个连续正整数之和未必为奇数**：$1+2+3=6$ 是偶数的反例。〔LN0 p.12〕

## LN1　命题逻辑（Propositional Logic）

### 联结词与真值
- **命题**必须能确定真或假；开放句 $x+y>0$ 不是命题。真值表相同即逻辑等价（$\equiv$）；$t$ 记恒真（tautology），$c$ 记恒假（contradiction）。〔LN1 p.11, p.17, p.29, p.34〕
- **真值条件**：$\neg p$ 反转 $p$；$p\land q$ 仅全真才真；$p\lor q$ 仅全假才假（可兼或）；$p\to q$ 仅 $p=T,q=F$ 时为假；$p\leftrightarrow q$ 同真同假时为真。〔LN1 p.12–13, p.32–33, p.40–41〕
- **异或** $p\oplus q$：恰有一个为真；$p\oplus q\equiv(p\lor q)\land\neg(p\land q)\equiv(p\land\neg q)\lor(\neg p\land q)$。〔LN1 p.15–19〕
- **多数算子** $M(P,Q,R)$：三个命题中至少两个为真。〔LN1 p.15, p.20〕
- **构造公式**：$\{\land,\lor,\neg\}$ 足以表达任意真值表。取真值行（Idea 1）：为真变元取正、为假取反，逐行合取，再把真值行的合取式析取；取假值行（Idea 2）则对假值行反写并整体否定，再把各式合取。〔LN1 p.16, p.18–23〕
- 翻译：`but` 仍为 $\land$；`neither p nor q` 为 $\neg p\land\neg q$；长划线标出否定的作用域。〔LN1 p.14〕

### 命题逻辑等价式
| 定律 | 等价式 |
|:------------|:------------------------------------------------------------------------------------------|
| 交换 / 结合 | $p\land q\equiv q\land p$；$p\lor q\equiv q\lor p$；$(p\land q)\land r\equiv p\land(q\land r)$（$\lor$ 同理） |
| 分配律 | $p\land(q\lor r)\equiv(p\land q)\lor(p\land r)$；$p\lor(q\land r)\equiv(p\lor q)\land(p\lor r)$ |
| 同一 / 零律 | $p\land t\equiv p$；$p\lor c\equiv p$；$p\lor t\equiv t$；$p\land c\equiv c$ |
| 否定 / 双重否定 | $p\lor\neg p\equiv t$；$p\land\neg p\equiv c$；$\neg(\neg p)\equiv p$ |
| 幂等 / 吸收 | $p\land p\equiv p$；$p\lor p\equiv p$；$p\lor(p\land q)\equiv p$；$p\land(p\lor q)\equiv p$ |
| 德摩根律 | $\neg(p\land q)\equiv\neg p\lor\neg q$；$\neg(p\lor q)\equiv\neg p\land\neg q$ |
| 常量否定 | $\neg t\equiv c$；$\neg c\equiv t$ |

来源：LN1 p.27。

### 条件句及其变形
- $p\to q\equiv\neg p\lor q$；否定 $\neg(p\to q)\equiv p\land\neg q$。〔LN1 p.35–36〕
- **逆否等价**：$p\to q\equiv\neg q\to\neg p$。逆命题 $q\to p$、否命题 $\neg p\to\neg q$ 一般都不等价于原命题，但它们互为逆否。〔LN1 p.37–39〕
- **双条件**：$p\leftrightarrow q\equiv(p\to q)\land(q\to p)$，即 $p,q$ 互为必要且充分条件。〔LN1 p.40–41〕
- **充分 / 必要**：$p\to q$ 中 $p$ 是 $q$ 的充分条件，$q$ 是 $p$ 的必要条件。$R\text{ if }S\equiv S\to R$；$R\text{ only if }S\equiv R\to S$。〔LN1 p.40〕
- 例：大于 2 的整数，$P$ 为素数，$O$ 为奇数。$P\to O$ 真，所以“奇性”是素性的必要条件；素性是奇性的充分条件。“数学的 if”只取条件句本身，不擅自加上逆命题或双向含义。〔LN1 p.42–43〕

### 有效论证规则
| 规则 | 推理式 |
|:----------------------------|:----------------------------------------------------------------------------|
| 肯定前件 Modus Ponens | $p\to q,\ p\ \therefore\ q$ |
| 否定后件 Modus Tollens | $p\to q,\ \neg q\ \therefore\ \neg p$ |
| 析取引入 Generalization | $p\ \therefore\ p\lor q$（或 $q\ \therefore\ p\lor q$） |
| 合取消去 Specialization | $p\land q\ \therefore\ p$（或 $p\land q\ \therefore\ q$） |
| 合取引入 Conjunction | $p,\ q\ \therefore\ p\land q$ |
| 析取消去 Elimination | $p\lor q,\ \neg q\ \therefore\ p$（或 $p\lor q,\ \neg p\ \therefore\ q$） |
| 假言链 Transitivity | $p\to q,\ q\to r\ \therefore\ p\to r$ |
| 分情况证明 Division into Cases | $p\lor q,\ p\to r,\ q\to r\ \therefore\ r$ |
| 反证规则 Contradiction Rule | $\neg p\to c\ \therefore\ p$，其中 $c$ 恒假 |

来源：LN1 p.46–49, p.54–56, p.59（p.59 为图像页）。

论证 **有效（valid）** $\iff$ 不存在使“所有前提为真而结论为假”的真值指派；上表各推理式均有效（$\therefore$ 表示“所以”）。

- **常见无效式**（均有反例行）：肯定后件 $p\to q,\ q\not\Rightarrow p$；否定前件 $p\to q,\ \neg p\not\Rightarrow\neg q$；由否命题反推原命题 $\neg p\to\neg q\not\Rightarrow p\to q$；循环蕴含 $P\to Q,\ Q\to R,\ R\to P\not\Rightarrow P\land Q\land R$；$p\lor q\not\Rightarrow p$；$p\not\Rightarrow p\land q$。〔LN1 p.50–55〕
- **有效性与事实真值不同**：有效论证只保证“前提全真 $\Rightarrow$ 结论真”。假前提可推出任意结论；结论实际为真也不能证明论证有效。〔LN1 p.46, p.55〕
- ⚠ **课件内部冲突**：LN1 p.55 底部绿色箭头 `True conclusion → Valid argument` 与 p.46 定义及同页有效但荒谬的论证 $1=-1\therefore\text{Today is Tuesday}$ 不一致；应判为笔误，不能背成推理规则。

## LN2.1　集合（Sets）

### 集合语言与包含
- **无序、互异**：集合的元素不重复、不计顺序；属于用 $\in$，集与集之间用 $\subseteq$（子集）或 $\subset$（真子集）。〔LN2.1 p.3, p.6〕
- $A\subseteq B\iff \forall x\,(x\in A\Rightarrow x\in B)$；$A=B\iff A\subseteq B\land B\subseteq A$；$A\subset B\iff A\subseteq B\land A\ne B$。〔LN2.1 p.6〕
- **常用数集**：$\mathbb N$ 为非负整数（含 $0$），$\mathbb Z^{+}/\mathbb Z^{-}$ 为正/负整数，另有 $\mathbb Z,\mathbb Q,\mathbb R,\mathbb C$。〔LN2.1 p.4〕
- **描述法**：$\{x\in A\mid P(x)\}$ 是 $A$ 中满足 $P(x)$ 的元素；有限集 $S$ 的元素个数记 $|S|$。〔LN2.1 p.5〕
- **幂集** $\mathrm{pow}(A)$：$A$ 的全部子集组成的集合，如 $\mathrm{pow}(\{a,b\})=\{\emptyset,\{a\},\{b\},\{a,b\}\}$。$\emptyset\in\mathrm{pow}(A)$；有限集满足 $|\mathrm{pow}(A)|=2^{|A|}$。〔LN2.1 p.3〕

### 运算、划分与计数
| 运算 | 定义或结论 |
|:-------------|:----------------------------------------------------------------------------------|
| 交 / 并 | $A\cap B=\{x\mid x\in A\land x\in B\}$；$A\cup B=\{x\mid x\in A\lor x\in B\}$（可兼或） |
| 差集 | $A-B=\{x\mid x\in A\land x\notin B\}$；$A-B=A\cap B^{c}$ |
| 补集 | $A^{c}=\{x\in U\mid x\notin A\}$，必须相对同一全集 $U$；$\lvert A-B\rvert=\lvert A\rvert-\lvert A\cap B\rvert$ |
| 不相交 | $A\cap B=\emptyset$ |
| 容斥（二集合） | $\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$（有限集） |
| 索引并 / 交 | $\bigcup_{i}A_i=\{x\mid \exists i,\ x\in A_i\}$；$\bigcap_{i}A_i=\{x\mid \forall i,\ x\in A_i\}$ |
| 笛卡尔积 | $A\times B=\{(a,b)\mid a\in A,\ b\in B\}$；有序，$(a,b)\ne(b,a)$（一般）；$\lvert A\times B\rvert=\lvert A\rvert\,\lvert B\rvert$ |
| 多元积 | $A_1\times\cdots\times A_k$ 为有序 $k$ 元组；有限时总基数 $=\lvert A_1\rvert\cdots\lvert A_k\rvert$ |

来源：运算与基数见 LN2.1 p.8–10, p.15–16；差集律见 p.19。

- **划分（partition）**：$\{A_1,\dots,A_n\}$ 是 $A$ 的划分 $\iff$ 每块非空，$A=\bigcup_{i=1}^{n}A_i$，且 $i\ne j\Rightarrow A_i\cap A_j=\emptyset$。漏元素、多出元素或块间重叠都失败。〔LN2.1 p.13–14〕

### 集合恒等式（$A,B,C\subseteq U$）
| 定律 | 公式 |
|:---------------|:-------------------------------------------------------------------------------|
| 交换律 | $A\cup B=B\cup A$；$A\cap B=B\cap A$ |
| 结合律 | $(A\cup B)\cup C=A\cup(B\cup C)$；$(A\cap B)\cap C=A\cap(B\cap C)$ |
| 分配律 | $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$；$A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ |
| 恒等律 | $A\cup\emptyset=A$；$A\cap U=A$ |
| 补律 | $A\cup A^{c}=U$；$A\cap A^{c}=\emptyset$ |
| 补集反序 | $A\subseteq B\Rightarrow B^{c}\subseteq A^{c}$ |
| 德摩根律 | $(A\cup B)^{c}=A^{c}\cap B^{c}$；$(A\cap B)^{c}=A^{c}\cup B^{c}$ |
| 差集律 | $A-B=A\cap B^{c}$ |
| 积与交 | $(A\cap B)\times C=(A\times C)\cap(B\times C)$ |

来源：LN2.1 p.9, p.19–20, p.24。注意 $(A-B)\cup(B-C)=A-C$ 不恒成立（p.21–22 给出反例）。

### 两个不可判定/自指结论
- **罗素悖论**：$W=\{S\mid S\notin S\}$ 会导致 $W\in W\iff W\notin W$，故 $W$ **不是集合**；并非所有可定义对象都能组成集合。〔LN2.1 p.27–29〕
- **停机问题**：不存在对所有程序 $P$ 和输入 $I$ 都正确判定“终止/死循环”、且自身必停机的程序 $H$。〔LN2.1 p.30–31〕

## LN2.2　一阶逻辑（First-order Logic）

- **谓词（predicate）** $P(x_1,\dots,x_n)$ 含变量，指定论域中取值后才成有真值的命题；变量的**论域（domain）**是允许取值的集合。$\forall x$ 读“对所有 $x$”，$\exists x$ 读“存在 $x$”；量化命题的真值依赖论域。〔LN2.2 p.4–6〕
  - 例：$\forall x\,(x^2\ge x)$ 在 $\mathbb Z$ 真、在 $\mathbb R$ 假；$\forall x\exists y\,(x<y)$ 在 $\mathbb Z,\mathbb Z^+,\mathbb R^-$ 真，在 $\mathbb Z^-$ 假。〔LN2.2 p.5–6〕
- **量化翻译四步**：找条件 → 设变量 → 定论域 → 加量词并协调顺序。有限域上，全称相当于逐项合取，存在相当于逐项析取。〔LN2.2 p.5–9〕
- **素数谓词**：$\operatorname{prime}(p)\iff (p>1)\land(p\in\mathbb Z)\land\forall a,b\in\mathbb Z^+\bigl((p\ne ab)\lor(a=1)\lor(a=p)\bigr)$。〔LN2.2 p.9〕
- **典型翻译**：
  - “存在最小正整数”：$\exists s\in\mathbb Z^+\,\forall x\in\mathbb Z^+\,(s\le x)$。〔LN2.2 p.21〕
  - “没有最小正实数”：$\forall r\in\mathbb R^+\,\exists x\in\mathbb R^+\,(x<r)$。〔LN2.2 p.21〕
  - “素数有无穷多个”：$\forall p\in\mathbb Z^+\,\bigl(\operatorname{prime}(p)\to\exists q\in\mathbb Z^+(\operatorname{prime}(q)\land q>p)\bigr)$（且至少存在一个素数）。〔LN2.2 p.22，等价整理〕
  - 哥德巴赫翻译：$\forall n\in\mathbb Z^+\bigl(\operatorname{odd}(n)\lor(n<6)\lor\exists p,q\in\mathbb Z(\operatorname{prime}(p)\land\operatorname{prime}(q)\land p+q=n)\bigr)$。〔LN2.2 p.8〕
  - ⚠ 费马式 p.7 原页只量化 $a,b,c$ 而遗漏 $n$ 的量词，作为反例记：自由变量不得悬空；“$n>2$ 时无正整数解”应写成 $\forall n\in\mathbb Z^+\,\forall a,b,c\in\mathbb Z^+(n>2\to a^n+b^n\ne c^n)$。〔据 LN2.2 p.7 校正〕

### 否定与量词顺序
- **量词否定（广义德摩根律）**：$\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$；$\neg\exists x\,P(x)\equiv\forall x\,\neg P(x)$。否定逐层内移：换量词、论域不动、谓词取反。〔LN2.2 p.11–12, p.20〕
- 例：$\neg(\exists P\,\forall V\,\operatorname{kill}(P,V))\equiv\forall P\,\exists V\,\neg\operatorname{kill}(P,V)$：不是“有一个程序杀死所有病毒”，而是“每个程序都有杀不死的病毒”。〔LN2.2 p.20〕
- **混合量词**：$\exists x\forall y\,P(x,y)\Rightarrow\forall y\exists x\,P(x,y)$，反向不成立。前者要求同一个 $x$ 通吃所有 $y$，后者允许 $x$ 随 $y$ 变。〔LN2.2 p.16–18〕
- **可交换**：$\forall x\forall y\,P(x,y)\equiv\forall y\forall x\,P(x,y)$，$\exists x\exists y\,P(x,y)\equiv\exists y\exists x\,P(x,y)$。相邻且同类的量词可交换，混合量词不可。〔LN2.2 p.19〕

### 量化论证的有效规则
- **有效性**：一个论证有效 $\iff$ 每当所有前提为真时结论必真；一阶重言式须对任意论域、任意谓词解释都为真。〔LN2.2 p.24〕
- **全称实例化**：$\forall x\,P(x)\ \therefore\ P(a)$。〔LN2.2 p.25〕
- **全称假言推理**：$\forall x(P(x)\to Q(x)),\ P(a)\ \therefore\ Q(a)$；**全称拒取式**：$\forall x(P(x)\to Q(x)),\ \neg Q(a)\ \therefore\ \neg P(a)$。〔LN2.2 p.25〕
- **全称推广**：$A\to R(c)$ 可推出 $A\to\forall x\,R(x)$，前提是 $c$ 独立于 $A$（不能依赖 $A$）。〔LN2.2 p.26〕
- **有效**：$\forall z\in D\,[Q(z)\land P(z)]\Rightarrow\forall x\in D\,Q(x)\land\forall y\in D\,P(y)$。〔LN2.2 p.28〕
- **无效**：$\forall z\,[Q(z)\lor P(z)]\not\Rightarrow\forall x\,Q(x)\lor\forall y\,P(y)$。反例：论域整数，$Q$ 偶、$P$ 奇；每个整数至少满足其一，但不全偶也不全奇。〔LN2.2 p.27〕

## LN3　证明方法（Methods of Proofs）

- **奇偶的定义**：整数 $n$ 为偶数 $\iff \exists k\in\mathbb Z,\ n=2k$；为奇数 $\iff \exists k\in\mathbb Z,\ n=2k+1$。〔LN3 p.3〕
- **直接证明**：证 $P\to Q$，先假设 $P$ 成立，再推出 $Q$ 成立。〔LN3 p.4〕
- **逆否证明**：$P\to Q\equiv\neg Q\to\neg P$。若原方向难，可改证其逆否命题；否命题 $\neg P\to\neg Q$ 不等价于原命题。〔LN3 p.8–9〕
- **等价（iff）证明**：可证 $P\to Q$ 与 $Q\to P$（或证 $P\to Q$ 与 $\neg P\to\neg Q$），也可用一串“iff”连接。〔LN3 p.10〕
- **反证法**：为证 $P$，反设 $\neg P$，推出矛盾（某命题及其否定同时成立）。〔LN3 p.14〕
- **分类讨论**：$p\lor q,\ p\to r,\ q\to r\vdash r$。各分支必须覆盖全部情况并推出同一目标。〔LN3 p.21〕

### 必记结论与典型反例
- 有理数：$r\in\mathbb Q\iff \exists a,b\in\mathbb Z,\ b\ne0,\ r=\frac ab$。两个有理数之和仍为有理数：$\frac ab+\frac cd=\frac{ad+bc}{bd}$；有限小数、循环小数都是有理数。〔LN3 p.7〕
- 偶数+偶数=偶数；奇数×奇数=奇数。更一般：若 $m=a^2,n=b^2$，则 $m+n+2\sqrt{mn}=(a+b)^2$ 是完全平方数。〔LN3 p.4–5〕
- $r$ 为无理数且 $\sqrt r$ 有意义（$r\ge0$）$\Rightarrow\sqrt r$ 为无理数；等价逆否：$\sqrt r\in\mathbb Q\Rightarrow r\in\mathbb Q$。〔LN3 p.8–9〕
- 对整数 $n$，$n$ 为偶数 $\iff n^2$ 为偶数；等价地，$n$ 为奇数 $\iff n^2$ 为奇数。〔LN3 p.10–12〕
- $\sqrt2\notin\mathbb Q$。〔LN3 p.15–16〕
- 任意整数 $n>1$ 必有素因子；素数有无穷多个。〔LN3 p.17–19〕
- 若整数 $p\ge2$ 且 $p\mid a$，则 $p\nmid(a+1)$。〔LN3 p.19〕
- 非零实数 $x$ 满足 $x^2>0$；任意奇数 $n$ 满足 $n^2=8m+1$（某 $m\in\mathbb Z$），即 $8\mid(n^2-1)$。〔LN3 p.21–22〕
- 存在无理数 $a,b$ 使 $a^b\in\mathbb Q$。〔LN3 p.23〕

# 第二部分　归纳、递归与数论

## LN4.1　数学归纳法与归纳构造（Mathematical Induction I）

- **归纳公理**：$P(n_0)$ 真，且 $\forall n\ge n_0\,(P(n)\to P(n+1))$ 真 $\Rightarrow\forall n\ge n_0\,P(n)$ 真。必要时须验证多个连续基例或强化命题。〔LN4.1 p.6–7, p.15, p.31〕
- **奇偶性**：奇数×奇数仍为奇数，故奇数 $m$ 的任意非负整数次幂 $m^i$ 仍为奇数（$m^0=1$）。〔LN4.1 p.3–5，按其非负范围表述〕

### 必记公式与不等式
| 名称 / 条件 | 结论 |
|---|---|
| 立方和，$n\ge1$ | $1^3+2^3+\cdots+n^3=\left(\frac{n(n+1)}2\right)^2$ |
| 整除，$n\ge1$ | $3\mid(2^{2n}-1)$ |
| 倒平方根和，$n\ge2$ | $\sum_{k=1}^{n}\frac1{\sqrt k}>\sqrt n$；$n=1$ 时取等，不满足严格大于 |
| 柯西–施瓦茨（Cauchy–Schwarz），$n\ge1$ | $\sum_{i=1}^{n}a_i b_i\le\sqrt{\sum_{i=1}^{n}a_i^2}\sqrt{\sum_{i=1}^{n}b_i^2}$ |
| 二维恒等式 | $(a_1^2+a_2^2)(b_1^2+b_2^2)-(a_1b_1+a_2b_2)^2=(a_1b_2-a_2b_1)^2\ge0$ |

来源：LN4.1 p.9–14（依次为立方和、整除、倒平方根和、柯西–施瓦茨、二维恒等式；实数项）。

### 归纳构造
- **格雷码（Gray code）**：$G_n$ 为全部 $n$ 位二进制串的排列，相邻串恰差一位；$G_{n+1}=(0G_n)\,\Vert\,(1\,\operatorname{rev}(G_n))$，$G_2=(00,01,11,10)$。故任意 $n\ge1$ 存在 $n$ 位格雷码。〔LN4.1 p.17–19〕
- **L 形三格骨牌铺棋盘**：用 L 形 tromino（覆盖 $3$ 格），对任意 $n\ge0$，删去 $2^n\times2^n$ 棋盘中任意指定一格后，余下总可用 L 形骨牌铺满。〔LN4.1 p.20–31〕
- **Hadamard 矩阵**：$n\times n$ 矩阵元素均为 $\pm1$，任意不同两行正交（内积 $0$）。$H_2=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$；$H_n$ 为 $n$ 阶 Hadamard 矩阵时，
  $$H_{2n}=\begin{pmatrix}H_n&H_n\\H_n&-H_n\end{pmatrix}$$
  为 $2n$ 阶 Hadamard 矩阵，故任意 $2^k$ 阶存在。$H_1=[1]$；阶数大于 $2$ 的 Hadamard 矩阵，其阶必为 $4$ 的倍数；每个 $4$ 的倍数阶是否都存在仍为猜想。〔LN4.1 p.32–34〕

## LN4.2　强归纳、良序与不变量（Strong Induction, WOP & Invariants）

### 强归纳与典型结论
- **强归纳**：若基例 $P(n_0)$ 成立，且对任意 $n\ge n_0$，由 $\forall k\in\{n_0,\ldots,n\},\,P(k)$ 可推出 $P(n+1)$，则 $\forall n\ge n_0,\,P(n)$；起点可提高，必要时须验证多个连续基例。强归纳与普通归纳等价。〔LN4.2 p.13〕
- **拆堆游戏（unstacking）**：每步把一堆 $n$ 分为两个非空堆 $a,b$ 得 $ab$ 分；任何合法拆法总分相同，最高分亦为 $S(n)=\frac{n(n-1)}2$，且 $S(a+b)=ab+S(a)+S(b)$。〔LN4.2 p.3, p.8–11〕
- **算术基本结论（存在性）**：任意整数 $n>1$ 有素因子，且可写成若干个素数的乘积（prime factorization existence）。〔LN4.2 p.14–16〕
- **邮票问题**：仅用面值 $3,5$，任意 $n\ge8$ 都可凑出；仅用面值 $5,7$，任意 $n\ge24$ 都可凑出。〔LN4.2 p.17–20〕

### 良序原理（Well Ordering Principle, WOP）
- **标准形式**：$\emptyset\ne S\subseteq\mathbb N\Rightarrow S$ 有最小元。$(0,1]$ 无非负实数最小元；$\mathbb Z$ 也无最小元。〔LN4.2 p.22–23〕
- **可用变体**：$\mathbb Z^+$ 的任意非空子集有最小元；有限多个负整数与 $\mathbb N$ 的并集有最小元。〔LN4.2 p.23〕
- **最小反例法**：若 $P(n)$ 有反例，则非空反例集 $S=\{n\in\mathbb N\mid\neg P(n)\}$ 有最小元；否定“最小反例存在”即可证 $\forall n\in\mathbb N\,P(n)$。〔LN4.2 p.25, p.30〕
- **Non-Fermat 方程**：$4a^3+2b^3=c^3$ 无正整数解 $(a,b,c)$。对照：$a^3+b^3=c^3$ 也无正整数解。〔LN4.2 p.26–29〕

### 不变量法（Invariant Method）
- **判据**：初态满足、每步保持的性质为不变量；若目标状态不满足该不变量，则目标不可达。可用以否定可达性、验证算法正确性。〔LN4.2 p.42, p.44〕
- **棋盘结论**：只沿对角线走的主教始终留在同色格，不能从红格到白格；红白染色的 $1\times2$ 骨牌必盖一红一白，故挖去两个同色格的 $8\times8$ 棋盘不能用 $31$ 块骨牌铺满（剩 $32$ 红、$30$ 白）。红白格数相等只是可铺的必要条件，不是充分条件。〔LN4.2 p.32–41〕

## LN5　递归与递推（Recursion）

### 常见计数递推
- **等差 / 等比 / 调和**：$a_0=a,\ a_{i+1}=a_i+d\Rightarrow a_i=a+id$；$a_0=a,\ a_{i+1}=ra_i\Rightarrow a_i=ar^i$；$a_0=1,\ a_{i+1}=\frac{a_i}{i+1}\Rightarrow a_i=\frac1{i+1}$。〔LN5 p.3〕
- **幂集计数**：$|S_n|=n\Rightarrow r_n=|\mathrm{pow}(S_n)|=2r_{n-1}$，$r_1=2$，故 $r_n=2^n$。〔LN5 p.4–6〕
- **Fibonacci**：$f_0=0,\ f_1=1,\ f_n=f_{n-1}+f_{n-2}$。同类计数如下（下标平移不同）：
  - 不含连续子串 $11$ 的 $n$ 位二进制串：$r_n=r_{n-1}+r_{n-2}$，$r_1=2,r_2=3$，$r_n=F_{n+2}$。〔LN5 p.9–12〕
  - 用 $2\times1$ 骨牌铺满 $2\times n$ 棋盘：$r_n=r_{n-1}+r_{n-2}$，$r_1=1,r_2=2$，$r_n=F_{n+1}$；$r_3=3$。〔LN5 p.14–15〕
  - 兔子模型：$r_n=r_{n-1}+r_{n-2}$，$r_0=0,r_1=1$（$r_n$ 为已有／成年配对数）。〔LN5 p.7–8〕
- **Catalan 数**：$r_0=1$，$r_n=\sum_{k=1}^{n}r_{k-1}r_{n-k}$（$n\ge1$）；闭式 $r_n=\frac1{n+1}\binom{2n}{n}$。$n$ 对括号的合法配对方式数、用 $n$ 个矩形铺满 $n$-stair 的方式数均为此数列，$r_0,r_1,r_2,r_3,\ldots=1,1,2,5,\ldots$。〔LN5 p.33–43〕

### 算法与递推求解
- **Hanoi 塔**：$r_1=1,\ r_n=2r_{n-1}+1\Rightarrow r_n=2^n-1$（三柱递归策略）。〔LN5 p.17–23, p.46〕
- **Bubble sort**：相邻比较、逆序交换，最坏比较（及交换）次数 $\frac{n(n-1)}2$，量级 $O(n^2)$。〔LN5 p.26〕
- **Merge sort**：两个各 $k$ 项的有序表最多 $2k$ 步合并；$T_{2k}=2T_k+2k$，解得 $T_k=k\log_2k$（$k$ 为 $2$ 的幂，$T_1=0$），即 $T_k\le k\log_2k$。〔LN5 p.27–30, p.47–48〕

### 普通生成函数（OGF）
- **定义**：$\langle a_0,a_1,\ldots\rangle\leftrightarrow F(x)=\sum_{n\ge0}a_nx^n$（在 $x=0$ 附近），数列与生成函数一一对应。〔LN5 p.50〕
- **基本公式**：$\langle1,1,1,\ldots\rangle\leftrightarrow\frac1{1-x}$；$\langle1,-1,1,-1,\ldots\rangle\leftrightarrow\frac1{1+x}$；$\langle1,2,3,\ldots\rangle\leftrightarrow\frac1{(1-x)^2}$；$\langle1,4,9,16,\ldots\rangle\leftrightarrow\frac{1+x}{(1-x)^3}$；$\langle0,1,4,9,\ldots\rangle\leftrightarrow\frac{x(1+x)}{(1-x)^3}$。〔LN5 p.50–52〕
- **变换规则**：$\langle a_n\rangle\leftrightarrow F$，则 $\langle c a_n\rangle\leftrightarrow cF$；$\langle a_n+b_n\rangle\leftrightarrow F+G$；前面补 $k$ 个零 $\leftrightarrow x^kF(x)$；$\langle(n+1)a_{n+1}\rangle\leftrightarrow F'(x)$。〔LN5 p.51〕
- **Fibonacci OGF 与 Binet 公式**：$F(x)=\sum_{n\ge0}f_nx^n=\frac{x}{1-x-x^2}$；令 $\alpha_\pm=\frac{1\pm\sqrt5}{2}$，则
  $$f_n=\frac{\alpha_+^{\,n}-\alpha_-^{\,n}}{\sqrt5}=\frac1{\sqrt5}\left[\left(\frac{1+\sqrt5}{2}\right)^n-\left(\frac{1-\sqrt5}{2}\right)^n\right].$$
  〔LN5 p.53–54〕

### 二阶线性齐次常系数递推
- **标准形**：$a_k=Aa_{k-1}+Ba_{k-2}$，$A,B\in\mathbb R,\ B\ne0$。特征方程 $t^2-At-B=0$。〔LN5 p.55〕
- **相异实根定理**：若特征方程有两不同实根 $r,s$，则 $a_n=Cr^n+Ds^n$，$C,D$ 由 $a_0,a_1$ 唯一确定。课件仅讲相异实根情形。〔LN5 p.55–56, p.60〕

## LN6　最大公因数与欧几里得算法（Greatest Common Divisors）

### 整除、商余与 GCD
- **因数与倍数**：对非零整数 $b$，$b\mid a\iff\exists k\in\mathbb Z,\ a=kb$；$b$ 是 $a$ 的因数 $\iff a$ 是 $b$ 的倍数；每个非零整数整除 $0$。〔LN6 p.2〕
- **最大公因数**：$c$ 为 $a,b$ 的公因数 $\iff c\mid a$ 且 $c\mid b$；$\gcd(a,b)$ 为其中最大正整数。$p$ 为素数且 $p\nmid a\Rightarrow\gcd(p,a)=1$。〔LN6 p.3〕
- **商余定理**：对任意 $a\in\mathbb Z$、$b>0$，存在唯一整数 $q,r$ 使 $a=qb+r$，$0\le r<b$；$q=a\operatorname{div}b=\lfloor a/b\rfloor$，$r=a\bmod b=a-qb$。〔LN6 p.4–5, p.9〕

### 欧几里得算法
- **欧几里得约化**：设 $a\ge b>0$，$a=qb+r,\ 0\le r<b$。若 $r=0$，$\gcd(a,b)=b$；若 $r>0$，$\gcd(a,b)=\gcd(b,r)$。〔LN6 p.7–8, p.13–14〕
- **算法**：$\gcd(a,b)$：若 $b=0$ 返回 $a$；否则令 $r=a\bmod b$，返回 $\gcd(b,r)$。首参小于次参时先交换；最后一个非零余数即答案。〔LN6 p.9〕
- **复杂度**：迭代次数约 $2\log_2b=O(\log b)$（恰当选取初始值的量级）；显著快于朴素枚举的约 $b$ 次，且此处计的是迭代次数而非位运算代价。〔LN6 p.6, p.15–16〕

### 整系数线性组合、Bézout 等式与扩展算法
- **整系数线性组合**：$sa+tb$（$s,t\in\mathbb Z$，可正、负或零）称为 $a,b$ 的整系数线性组合；$\operatorname{spc}(a,b)$ 为其中最小的正整数。〔LN6 p.17〕
- **Bézout 定理**：$\gcd(a,b)=\operatorname{spc}(a,b)$；等价地，$\exists s,t\in\mathbb Z$ 使 $sa+tb=\gcd(a,b)$。〔LN6 p.17–22〕
- **公因数整除性**：$d\mid a$ 且 $d\mid b\Rightarrow$ 对任意 $s,t\in\mathbb Z$，$d\mid(sa+tb)$；特别地，$\gcd(a,b)$ 整除 $a,b$ 的每个整系数线性组合。〔LN6 p.19, p.39〕
- **扩展欧几里得算法**：输出 $\gcd(a,b)=sa+tb$ 的 Bézout 系数 $s,t$。〔LN6 p.25–26〕

### 互素、素数整除与算术基本定理
- **互素乘积引理**：$\gcd(a,b)=1$ 且 $\gcd(a,c)=1\Rightarrow\gcd(a,bc)=1$。〔LN6 p.21〕
- **素数整除乘积**：$p$ 为素数且 $p\mid ab\Rightarrow p\mid a$ 或 $p\mid b$；推广：$p\mid a_1a_2\cdots a_m\Rightarrow p\mid a_i$ 对某个 $i$ 成立。（合数不成立。）〔LN6 p.22〕
- **算术基本定理**：每个整数 $n>1$ 可唯一分解为素数之积 $n=p_0p_1\cdots p_k$，$p_0\le\cdots\le p_k$；因子可重复，按非降序排列后唯一。〔LN6 p.23–24〕

### 倒水问题（Die Hard / water jugs）
- **不变量**：两壶容量 $a,b$，初态为空，只允许装满、倒空、互相倾倒至一壶满或另一壶空。任意时刻每壶水量均为 $a,b$ 的整系数线性组合，从而是 $\gcd(a,b)$ 的倍数。〔LN6 p.37–40〕
- **可达判据**：容量 $a\le b$，目标 $k\le b$（水量非负）可在一壶中恰得 $\iff\gcd(a,b)\mid k$。例：容量 $3,9$ 时 $\gcd=3\nmid4$，不可行。〔LN6 p.40–41〕

## LN7　模运算与中国剩余定理（Modular Arithmetic & CRT）

### 同余与运算
- **同余类**：$[a]_n=\{a+kn:k\in\mathbb Z\}$；$[0]_n,\ldots,[n-1]_n$ 两两不交并覆盖 $\mathbb Z$，记 $\mathbb Z_n=\{[0]_n,\ldots,[n-1]_n\}$（模数 $n>0$）。〔LN7 p.4〕
- **同余定义**：$a\equiv b\pmod n\iff n\mid(a-b)\iff\exists t\in\mathbb Z,\ a=b+nt$；代表元可任意取。〔LN7 p.5–7〕
- **保持运算**：$a\equiv c,\ b\equiv d\pmod n\Rightarrow a+b\equiv c+d,\ ab\equiv cd\pmod n$；特别 $a\equiv b\Rightarrow a+c\equiv b+c,\ ac\equiv bc\pmod n$（$c\in\mathbb Z$）。可在每步乘方或乘法后约模。〔LN7 p.6–10, p.36〕
- **被 $9$ 整除**：$n=\sum_{i=0}^kd_i10^i$，则 $n\equiv\sum_{i=0}^kd_i\pmod9$；故 $9\mid n\iff9\mid\sum_{i=0}^kd_i$。〔LN7 p.12–14〕

### 十五数码的奇偶不变量
- **逆序对（disorder pair）**：序列 $(a_1,\ldots,a_n)$ 中下标 $r<s$ 但 $a_r>a_s$ 的一对；总数记 $D$，相等不计。〔LN7 p.19〕
- **状态奇偶性**：$4\times4$ 十五数码中，把 $15$ 个数字按行优先排成 $a_1,\ldots,a_{15}$，空格在第 $i$ 行（行、列从 $1$ 起），定义 $\operatorname{parity}(S)\equiv D+i\pmod2$。任何合法移动保持此量。〔LN7 p.19, p.21–25〕
- **可达判据**：两状态可互达 $\iff$ 奇偶性相同；奇偶性不同必不可互达。（课件 p.28 断言充分性但未证明。）〔LN7 p.27–28〕

### 乘法逆元与消去律
- **逆元定义**：$aa'\equiv1\pmod n$ 时，$a'$ 为 $a$ 的模 $n$ 乘法逆元。$a\not\equiv0\pmod n$ 并不保证逆元存在。〔LN7 p.30〕
- **存在与唯一**：$k$ 在模 $n$ 下有乘法逆元 $\iff\gcd(k,n)=1$。逆元存在时在模 $n$ 下唯一，记 $k^{-1}$。〔LN7 p.33–35〕
- **消去律**：一般 $ac\equiv bc\pmod n$ 且 $c\not\equiv0$ 不能推出 $a\equiv b$（反例：$4\cdot2\equiv1\cdot2\pmod6$，但 $4\not\equiv1$）。若 $\gcd(k,n)=1$，则 $ik\equiv jk\pmod n\Rightarrow i\equiv j\pmod n$。〔LN7 p.36–38〕
- 若 $n$ 为素数，所有非零类均可逆、可消去，模 $n$ 运算构成域。〔LN7 p.38〕

### 素数模下的三个结论
- **费马小定理**：$p$ 为素数且 $\gcd(k,p)=1$（即 $p\nmid k$）时，$k^{p-1}\equiv1\pmod p$。此时指数可按模 $p-1$ 约简，且 $k^{-1}\equiv k^{p-2}\pmod p$。〔LN7 p.40–41〕
- **威尔逊定理**：对整数 $p\ge2$，$p$ 是素数 $\iff(p-1)!\equiv-1\pmod p$。〔LN7 p.42–45〕
- **模素数平方根**：$p$ 素数时，$x^2\equiv1\pmod p\iff x\equiv1$ 或 $x\equiv-1\pmod p$；$p=2$ 时两解为同一同余类。〔LN7 p.43〕

### 一次同余方程与同余组合并
- **可逆情形**：$\gcd(a,n)=1\Rightarrow ax\equiv b\pmod n$ 的解模 $n$ 唯一：$x\equiv a^{-1}b\pmod n$。〔LN7 p.55, p.58〕
- **一般通解**：令 $g=\gcd(a,n)$。$ax\equiv b\pmod n$ 有解 $\iff g\mid b$。有解时令 $a_1=a/g,\ b_1=b/g,\ n_1=n/g$，则 $x\equiv a_1^{-1}b_1\pmod{n_1}$；在原模 $n$ 下共有 $g$ 个解类：若 $y$ 为一解，则 $y,\ y+\frac ng,\ldots,y+(g-1)\frac ng$。〔LN7 p.54, p.56–58〕
- **逐条合并**：已有 $x\equiv x_0\pmod M$，再要求 $x\equiv c\pmod m$，令 $g=\gcd(M,m)$。可解 $\iff g\mid(c-x_0)$；有解时
  $$t_0\equiv\left(\frac Mg\right)^{-1}\frac{c-x_0}{g}\pmod{\frac mg},\qquad x\equiv x_0+Mt_0\pmod{\operatorname{lcm}(M,m)}.$$
  对非互素模数也适用，无需先分解模数。〔LN7 p.67〕

### 中国剩余定理（CRT）
- **两两互素版**：若 $n_1,\ldots,n_k$ 两两互素，$n=n_1\cdots n_k$，则 $x\equiv a_i\pmod{n_i}\ (i=1,\ldots,k)$ 在模 $n$ 下恰有唯一解。〔LN7 p.53, p.62–63〕
- **直接构造**：令 $N_i=n/n_i$，取 $x_i\equiv N_i^{-1}\pmod{n_i}$，则 $x\equiv\sum_{i=1}^ka_iN_ix_i\pmod n$。〔LN7 p.61–64〕
- **两式代入公式**：$\gcd(n_1,n_2)=1$ 时，$x\equiv a_1+n_1u\pmod{n_1n_2}$，其中 $u\equiv n_1^{-1}(a_2-a_1)\pmod{n_2}$。〔LN7 p.60〕
- **非互素相容判据**：同余组 $x\equiv a_i\pmod{n_i}$ 有解 $\iff$ 对所有 $i<j$，$a_i\equiv a_j\pmod{\gcd(n_i,n_j)}$。有解时解集是模 $\operatorname{lcm}(n_1,\ldots,n_k)$ 的唯一余类。〔由 LN7 p.66–67 例归纳〕

# 第三部分　图论、组合计数与无限集

## LN8　图论基础（Introduction to Graphs）

### 图、度与握手引理
- **图** $G=(V,E)$；除特别说明，本课程只讨论有限**简单图**（无重边、无自环、无向）。$G'=(V',E')$ 是子图 $\iff V'\subseteq V,\ E'\subseteq E$ 且 $G'$ 仍是图。〔LN8 p.13–15〕
- **度** $\operatorname{deg}(v)$ 为与 $v$ 关联的边数；自环计 $2$。简单图中 $\operatorname{deg}(v)=|N(v)|$。**握手引理**：$\sum_{v\in V}\operatorname{deg}(v)=2|E|$，故度数和为偶数，奇度顶点有偶数个。〔LN8 p.16–17〕
- 度数和为偶数只是简单图可实现的**必要**条件：$(3,1)$ 无法由简单图实现；若允许自环的多重图，任意偶数和度序列均可实现。〔LN8 p.19〕

### 图同构（Graph Isomorphism）
- $G_1\cong G_2\iff$ 存在双射 $f:V_1\to V_2$，使 $\forall u,v\in V_1$，$uv\in E_1\iff f(u)f(v)\in E_2$（边与非边都保持）。〔LN8 p.22–26〕
- 同构不变量：顶点数 $|V|$、边数 $|E|$、度序列。三者相同不保证同构。〔LN8 p.26–27〕

### 路、连通与圈
- **路（path）**：相邻顶点列，本讲义允许重复顶点；**简单路**：顶点互不重复。最短路按边数最少；最短 $u$–$v$ 路必为简单路。〔LN8 p.30–31, p.34〕
- **连通**：每对顶点间存在路。连通分量是极大连通子图；$G$ 连通 $\iff$ 恰有一个连通分量。〔LN8 p.32〕
- **圈（cycle）**：连通且每个顶点度数均为 $2$ 的图（或这样的连通子图）。与 Eulerian cycle 不同：后者是经过每条边恰一次的闭合游走，可重复顶点。〔LN8 p.33, p.44〕

### 树（Trees）
- **森林**：无圈图；**树**：连通且无圈。**叶**：度为 $1$ 的顶点；有限树若 $n\ge2$，至少有两片叶。〔LN8 p.36–41〕
- **等价刻画**：$G$ 是树 $\iff$ 任意两点间有唯一简单路 $\iff G$ 连通且 $|E|=|V|-1$。有限树有 $|E|=|V|-1$；仅无圈（森林）不能直接用该式。〔LN8 p.38–42〕

### 欧拉路与欧拉圈
- **Eulerian path**：经过每条边恰一次的游走（顶点可重访）。连通图存在欧拉路 $\iff$ 奇度顶点数为 $0$ 或 $2$；若为 $2$，它们为起终点。〔LN8 p.44〕
- **Eulerian cycle**：经过每条边恰一次的闭合游走。连通图存在欧拉圈 $\iff$ 每个顶点度数均为偶数；其边集可分解为若干简单圈。〔LN8 p.44–45, p.54, p.66–67〕

### 有向图（Digraph）
- $G=(V,A)$，弧是有序对 $(a,b),\ a\ne b$；$a$ 为尾、$b$ 为头。**出度** $d^+(v)$ 为从 $v$ 发出的弧数，**入度** $d^-(v)$ 为指向 $v$ 的弧数。〔LN8 p.75–76〕
- **有向路**：每步沿弧箭头方向走；顶点互异时为简单有向路。**强连通**：任意有序对 $(u,v)$ 都有 $u\to v$ 的有向路，即互相可达。**弱连通**：把每条弧换成无向边后底层图连通。〔LN8 p.77–78〕
- **有向圈**：连通有向图且每个顶点 $d^+(v)=d^-(v)=1$；作为子结构时按子图理解。〔LN8 p.78〕

## LN9　图匹配（Graph Matching）

### 稳定婚姻与 Gale–Shapley
- **稳定 vs 最大**：稳定匹配追求没有“私奔／阻塞对”；最大匹配追求配对数最多。二者是不同目标。〔LN9 p.4〕
- **稳定婚姻模型**：$n$ 男 $n$ 女，每人给出对所有异性的严格偏好；要求所有人配对且无**阻塞对（blocking pair）**：对已配对 $(v,w')$ 与 $(v',w)$，若 $v$ 更喜欢 $w$ 且 $w$ 更喜欢 $v$，则 $(v,w)$ 阻塞。稳定匹配 $=$ 完整配对 $+$ 无阻塞对。〔LN9 p.5–9〕
- **Gale–Shapley 定理**：稳定婚姻问题总有稳定匹配，但不一定唯一。〔LN9 p.14, p.23, p.28〕
- **GS 算法结论**：男孩求婚版本至多 $n^2$ 天终止，输出稳定匹配。〔LN9 p.16–18, p.24–27〕
- **提出方最优／接收方最劣**：男孩求婚的 GS 输出中，每个男孩得到所有稳定匹配中自己的**最佳有效伴侣**，每个女孩得到自己的**最差有效伴侣**。有效伴侣指在某稳定匹配中实际能配到的对象。〔LN9 p.29–31〕
- **稳定室友问题**：同一池 $2n$ 人，每人按其余 $2n-1$ 人排序，要求完整配对且无阻塞对。与稳定婚姻不同，**不一定存在**稳定匹配（偶数人也不能保证）。〔LN9 p.12–14〕

### 二分图、匹配与覆盖
- **二分图**：顶点集可分为 $X,Y$，每条边一端在 $X$、一端在 $Y$。〔LN9 p.36〕
- **匹配**：边集 $M\subseteq E$，每个顶点在所选边下度数至多 $1$。**完美匹配**覆盖每个顶点；两侧各 $n$ 个顶点的二分图若存在完美匹配，则恰含 $n$ 条匹配边。〔LN9 p.36–37〕
- **最大匹配**：边数／配对数最多，不要求覆盖每个顶点；完美匹配一定是最大匹配，反之不成立。课件只断言最大匹配可归约为完美匹配，未给构造。〔LN9 p.37〕
- **典型等价模型**：人—工作二分图中，完美匹配 $\leftrightarrow$ 每人恰做一项且每项恰一人；棋盘格为顶点、相邻格连边、黑白格为部，完美匹配 $\leftrightarrow$ 用 $1\times2$ 多米诺铺满。〔LN9 p.46–50〕

### Hall 定理
- **邻居集**：$N(S)=\{v:\exists u\in S,\ uv\in E\}$，按不同顶点计数，不按边计数。〔LN9 p.42〕
- **Hall 定理（完整版）**：二分图 $G=(X,Y;E)$ 有完美匹配 $\iff$ 对每个 $S\subseteq X$ 和每个 $T\subseteq Y$ 都有 $|N(S)|\ge|S|$、$|N(T)|\ge|T|$。〔LN9 p.43–44〕
- **等大两侧的简化**：若 $|X|=|Y|$，只需检查一侧：$G$ 有完美匹配 $\iff\forall S\subseteq X,\ |N(S)|\ge|S|$。两侧不等大时不可能有完美匹配。〔LN9 p.61〕
- **$k$-正则二分图**：每个顶点度都为 $k$（$k\ge1$，两侧非空）时必有完美匹配；$k=0$ 且两侧非空是反例。〔LN9 p.55–57〕

### 拉丁方补全
- **拉丁方**：$n\times n$ 方阵填入 $1,\ldots,n$，每行每列各数字恰出现一次。〔LN9 p.51〕
- **逐行补全定理**：若已合法填入若干**完整行**，总可继续补成 $n\times n$ 拉丁方；任意散落的部分填数不一定可补。〔LN9 p.52–54〕

## LN10　图着色（Graph Coloring）

### 色数与基本判据
- **着色 / 色数**：给全部顶点着色，相邻顶点异色；$\chi(G)$ 为最少颜色数。$G$ 是 $k$-可着色的 $\iff\chi(G)\le k$；无边的非空图 $\chi(G)=1$。〔LN10 p.3–4〕
- **常见图的色数**：$\chi(K_n)=n$；$\chi(C_{\text{偶}})=2,\ \chi(C_{\text{奇}})=3$；至少有两个顶点的树 $\chi=2$。〔LN10 p.5–8〕
- **轮图 $W_m$**：下标 $m$ 为轮缘顶点数（$C_m$ 加一个邻接所有轮缘顶点的中心）。$\chi(W_m)=4$（$m$ 奇），$\chi(W_m)=3$（$m$ 偶）。〔LN10 p.7, p.14–15〕
- **二部图判据**：$G$ 是二部图 $\iff G$ 是 $2$-可着色的 $\iff G$ 不含奇圈。〔LN10 p.11–12〕
- **团数只给下界**：团数 $\omega(G)$ 为最大完全子图顶点数，恒有 $\chi(G)\ge\omega(G)$，未必取等。例：$\chi(W_5)=4$，但 $\omega(W_5)=3$；存在无三角形而色数任意大的图。〔LN10 p.14–15〕
- **复杂度（一般图）**：判定 $k$-可着色是 NP-完全（$k\ge3$），求色数 NP-难；区间图、平面图有特殊结论。〔LN10 p.16–17〕

### 冲突建模与上界
- **冲突建模**：资源 $=$ 颜色，对象 $=$ 顶点，冲突 $=$ 边；可用 $k$ 个资源无冲突安排 $\iff k$-可着色，最少资源数 $=\chi(G)$。〔LN10 p.20–24, p.30〕
  - 航班登机口：时间重叠的航班连边，最少登机口 $=\chi$。
  - 考试排期：同一学生选的两门课连边，最少时间档 $=\chi$。
  - 寄存器分配：活跃区间（live range）重叠时连边，顶点是 live range，最少寄存器 $=\chi$。〔LN10 p.27–30〕
- **最大度上界**：$\Delta(G)\le d\Rightarrow\chi(G)\le d+1$。〔LN10 p.32–33〕
- **前邻（fore neighbor）上界**：若顶点可排序，使每个顶点在序列中的前邻至多 $d$ 个，则 $\chi(G)\le d+1$；树取 $d=1$。〔LN10 p.34–35〕

### 区间图
- **区间图**：每个区间为一个顶点，两区间相交／重叠时连边。〔LN10 p.37〕
- **核心结论**：区间图上 $\chi(G)=\omega(G)$，即最少颜色数 $=$ 最大两两重叠区间数（最大团大小）。〔LN10 p.37–38〕
- **最优贪心**：按右端点由小到大排序后**逆序**（晚结束者先）逐个着色，任选与已着色邻居不同的颜色，至多用 $\omega(G)$ 色。〔LN10 p.39–41〕

### 平面图、欧拉公式与面
- **平面图**：存在一种平面画法，使边仅在公共端点相交；地图区域为顶点、共享边界为边，地图着色即平面图着色。〔LN10 p.43–45〕
- **四色／五色／六色**：每幅地图可 $4$-着色（四色定理，Appel–Haken），故可 $5$-着色；每个平面图可 $6$-着色，即 $\chi(G)\le6$。〔LN10 p.44, p.68, p.72, p.75〕
- **欧拉公式**：连通平面图有 $n$ 个顶点、$m$ 条边、$f$ 个面，则 $n-m+f=2$；平面多重图也成立。一般图有 $k$ 个连通分量时 $n-m+f=k+1$。面数 $f$ 与平面画法无关。〔LN10 p.48, p.61–66〕
- **面与面长**：包括无界的**外面**；桥或悬挂边在同面边界中重复出现，面长按出现次数计（可重复顶点、边）。各面面长 $F_1,\ldots,F_f$ 满足 $\sum_{i=1}^fF_i=2m$；$n\ge3$ 的简单平面图各面长至少 $3$，故 $3f\le2m$。〔LN10 p.49–59, p.69–70〕
- **平面边数上界**：简单平面图 $n\ge3\Rightarrow m\le3n-6$。因此 $m>3n-6\Rightarrow$ 非平面；$K_5$ 有 $n=5,m=10>3\cdot5-6=9$，故非平面。〔LN10 p.69–70, p.74〕

## LN11　组合证明、容斥与鸽巢原理（Combinatorial Proofs & Principles）

### 二项式定理与组合恒等式
- **二项式定理**：$(y+x)^n=\sum_{k=0}^{n}\binom nk x^ky^{n-k}$，其中 $\binom nk=\frac{n!}{k!(n-k)!}$（$n\ge0$）。〔LN11 p.3–6〕
- **系数和**：$\sum_{k=0}^{n}\binom nk=2^n$；$\sum_{k=0}^{n}(-1)^k\binom nk=0$（$n\ge1$），故奇、偶下标项之和均为 $2^{n-1}$。〔LN11 p.6–7〕
- **对称性**：$\binom nk=\binom n{n-k}$。〔LN11 p.8〕
- **Pascal 恒等式**：$\binom{n+1}{k}=\binom n{k-1}+\binom nk$；约定越界二项式系数为 $0$，则 $0\le k\le n+1$ 均成立。〔LN11 p.10–11〕
- **平方和**：$\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$。〔LN11 p.12–13〕
- **组合证明（双计数）**：对同一有限集 $S$ 用两种方法计数，若分别得 $a,b$，则 $a=b$。〔LN11 p.9〕

### 容斥原理（Inclusion–Exclusion）
- **两集合／三集合**：$|A\cup B|=|A|+|B|-|A\cap B|$；$|A\cup B\cup C|=\sum|A_i|-\sum_{i<j}|A_i\cap A_j|+|A\cap B\cap C|$。〔LN11 p.16–19〕
- **一般形式**：$\left|\bigcup_{i=1}^{n}A_i\right|=\sum_{\emptyset\ne I\subseteq[n]}(-1)^{|I|+1}\left|\bigcap_{i\in I}A_i\right|$，其中 $[n]=\{1,\ldots,n\}$。奇数个集合的交取正号，偶数个集合的交取负号。〔LN11 p.21–23〕
- **补集／避开全部坏事件**：若 $U$ 为有限全集、$P_i\subseteq U$ 为坏事件，则 $\left|U\setminus\bigcup_{i=1}^{n}P_i\right|=\sum_{I\subseteq[n]}(-1)^{|I|}\left|\bigcap_{i\in I}P_i\right|$，约定 $I=\emptyset$ 时交集为 $U$。〔LN11 p.25, p.29–30〕
- **有上界的整数解**：$x_1+\cdots+x_k=S,\ 0\le x_i\le u_i$。无上界时共 $\binom{S+k-1}{k-1}$；用容斥减去至少一个 $x_i\ge u_i+1$ 的解。例：$a+b+c=11,\ 0\le a\le3,\ 0\le b\le4,\ 0\le c\le6$ 的合法解数为 $78-36-28-15+6+1=6$。〔LN11 p.25–28〕
- **错排数**：$n$ 件礼物一一分给 $n$ 人、无人拿到自己礼物的方案数为 $D_n=n!\sum_{i=0}^{n}\frac{(-1)^i}{i!}=\sum_{i=0}^{n}(-1)^i\binom ni(n-i)!$；$D_1=0,\ D_2=1,\ D_3=2$。〔LN11 p.29–31〕
- **错排概率**：$p_n=\frac{D_n}{n!}=\sum_{i=0}^{n}\frac{(-1)^i}{i!}\to e^{-1}=\frac1e\approx0.3679$。〔LN11 p.31–32〕
- **欧拉函数**：$1,\ldots,n$ 中与 $n$ 互素的整数个数为 $\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)$（$p$ 取遍 $n$ 的不同素因子）。〔LN11 p.33〕
- **欧拉函数容斥展开**：若 $n$ 的不同素因子为 $p_1,\ldots,p_r$，则 $\varphi(n)=n-\sum_i\frac n{p_i}+\sum_{i<j}\frac n{p_ip_j}-\cdots+(-1)^r\frac n{p_1\cdots p_r}$。〔LN11 p.33〕

### 鸽巢原理（Pigeonhole Principle）
- **基本形式**：$n$ 只鸽子放入 $h$ 个巢，若 $n>h$，至少有一个巢含至少 $2$ 只；等价地，$|X|>|Y|$ 时任何 $f:X\to Y$ 都不是单射。〔LN11 p.35–36〕
- **广义形式**：$n$ 只鸽子放入 $h$ 个巢，必有某巢至少 $\left\lceil n/h\right\rceil$ 只（$n,h>0$）。〔LN11 p.44〕
- **互补配对**：从 $\{1,\ldots,8\}$ 任取 $5$ 个不同整数，必有两数之和为 $9$。〔LN11 p.37〕
- **握手次数**：任意 $n$ 人聚会，必有两人握手次数相同；每人次数取值于 $\{0,\ldots,n-1\}$，而 $0$ 与 $n-1$ 不能同时出现。〔LN11 p.38〕
- **生日问题**：按一年 $365$ 天，$367$ 人必有两人同生日。$n\le365$ 时全不同生日概率 $q_n=\frac{365\cdot364\cdots(365-n+1)}{365^n}$，至少一对相同概率 $1-q_n$。$n=23$ 时 $q_n<\frac12$，$n=57$ 时 $q_n<1\%$。〔LN11 p.39〕
- **子集和碰撞**：任意 $90$ 个至多 $25$ 位的非负整数组成集合 $A$，必有两个不同子集元素和相同；因 $2^{90}>90\cdot10^{25}+1$，而子集和只取 $0,\ldots,90\cdot10^{25}$ 的整数值。〔LN11 p.40–43〕
- **六人定理**：任取 $6$ 人，若每两人之间或“见过”或“未见过”，则必有 $3$ 人两两见过，或 $3$ 人两两未见过。〔LN11 p.45–48〕
- **Ramsey 型推广**：对每个正整数 $k$，人数足够多时，必有 $k$ 人两两见过，或 $k$ 人两两未见过（课件仅作定性陈述）。〔LN11 p.48〕

## LN12　映射计数、隔板法与卡特兰数（Counting by Mapping）

### 映射类型与双射计数
- **函数**：$f:A\to B$ 给每个 $a\in A$ 恰一个 $f(a)\in B$；定义域 $A$，陪域 $B$，值域 $\{f(a):a\in A\}\subseteq B$。〔LN12 p.3–6〕
- **单射／满射／双射**：单射（injective）$a_1\ne a_2\Rightarrow f(a_1)\ne f(a_2)$，有限集上 $|A|\le|B|$；满射（surjective）的值域 $=B$，有限集上 $|A|\ge|B|$；双射（bijective）既单又满，有限集上 $|A|=|B|$。〔LN12 p.7–9〕
- **双射计数规则**：$A$ 与 $B$ 间存在双射 $\Rightarrow|A|=|B|$。〔LN12 p.11, p.22〕
- **幂集计数**：$|\mathrm{pow}(S)|=2^{|S|}$。〔LN12 p.12–15〕

### 隔板法、编码与整数解
- **非负整数解**：$x_1+\cdots+x_k=n\ (x_i\ge0)$ 的解数为 $\binom{n+k-1}{k-1}$。例：$a+b+c=11\Rightarrow\binom{13}{2}=78$。〔LN12 p.32–33〕
- **上界型**：$x_1+\cdots+x_k\le n\ (x_i\ge0)$ 的解数为 $\binom{n+k}{k}$（引入松弛变量）。例：$a+b+c\le11\Rightarrow\binom{14}{3}$。〔LN12 p.34〕
- **五种口味选 $12$ 个（不计次序、可重复）**：等于 $c+l+s+g+p=12$ 的非负解数 $\binom{16}{4}$。〔LN12 p.23–27〕
- **三重嵌套循环** `for i=1..n; for j=1..i; for k=1..j`：执行次数为 $1\le k\le j\le i\le n$ 的整数解数 $\binom{n+2}{3}$。〔LN12 p.28–31〕
- **线性非相邻选取**：$n$ 个排成一列的对象中选 $m$ 个互不相邻者，有 $\binom{n-m+1}{m}$ 种；例 $20$ 选 $6\Rightarrow\binom{15}{6}$。不适用于环形排列。〔LN12 p.35–39〕

### 除法规则与对称性
- **$k$-to-$1$ 除法规则**：若 $f:A\to B$ 使每个 $b\in B$ 恰有 $k$ 个原像，则 $|A|=k|B|$，即 $|B|=|A|/k$；双射是 $k=1$。必须每个像的纤维大小相同。〔LN12 p.43〕
- **两枚相同车不同行、不同列**：$8\times8$ 棋盘上合法局面数为 $\frac{8\cdot8\cdot7\cdot7}{2!}=1568$。〔LN12 p.45–47〕
- **圆桌就座**：$n$ 个不同的人围圆桌，旋转相同、镜像不同，共 $\frac{n!}{n}=(n-1)!$ 种。〔LN12 p.48–50〕

### 子集、多重集排列与典型计数
- **子集数**：$\binom{n}{m}=\frac{n!}{m!(n-m)!}$（$0\le m\le n$）。〔LN12 p.51–53〕
- **多重集排列**：$n$ 个对象分 $r$ 类，各类重复 $n_1,\ldots,n_r$ 次，不同排列数为 $\frac{n!}{n_1!\cdots n_r!}$。例：MISSISSIPPI 共 $\frac{11!}{4!\,4!\,2!}$ 种；各含 $5$ 个 N/E/S/W 的 $20$ 步走法共 $\frac{20!}{(5!)^4}$ 种。〔LN12 p.54–55〕
- **直接计数**：$52$ 张牌取 $5$ 张有 $\binom{52}{5}=2\,598\,960$ 手；Full House（三条 $+$ 一对）有 $13\binom43\cdot12\binom42=3744$ 手；三枚可区分棋子放在 $8\times8$ 棋盘且不同行、不同列，共 $(8\cdot7\cdot6)^2=112\,896$ 种局面。〔LN12 p.16–21〕

### 单调路径、Dyck 词与 Catalan 数
- **单调路径总数**：从 $(0,0)$ 到 $(n,n)$ 只走右 $R$、上 $U$，共 $\binom{2n}{n}$ 条。〔LN12 p.58〕
- **下右路径／Dyck 词**：路径每点 $(x,y)$ 满足 $x\ge y$，等价于词每个前缀满足 $\#x\ge\#y$。合法 $n$ 对括号串、$n$ 上笔 $n$ 下笔且不穿过水平线的山形、下右单调路径，计数均为 $r_n$。〔LN12 p.59–65〕
- **Catalan 数**：
  $$r_n=\frac1{n+1}\binom{2n}{n}=\binom{2n}{n}-\binom{2n}{n+1},\qquad r_0=1.$$
  例 $r_3=5$；合法下右路径数是 $r_n$，不是全部 $R/U$ 路径数 $\binom{2n}{n}$。〔LN12 p.61, p.65–66〕
- **非下右路径数**：$\binom{2n}{n+1}$，等于从 $(0,0)$ 到 $(n-1,n+1)$ 的单调路径数。〔LN12 p.67–69〕

## LN13　基数与可数性（Cardinality）

### 等势与可数集
- **等势**：$|A|=|B|\iff$ 存在双射 $f:A\to B$。单射 $A\to B\Rightarrow|A|\le|B|$；满射 $A\to B\Rightarrow|A|\ge|B|$。〔LN13 p.3–4〕
- **等势的替代判据**：若存在单射 $A\to B$ 且存在单射 $B\to A$，则存在双射（Schröder–Bernstein 定理）。〔LN13 p.4〕
- **可数（countable）**：$A$ 与正整数集等势，即 $|A|=|\mathbb Z_{>0}|=\aleph_0$。有限集 $|\{1,\ldots,n\}|=n$；$|\mathrm{pow}(\{1,\ldots,n\})|=2^n$。〔LN13 p.3–4〕
- **整数集可数**：$|\mathbb Z|=\aleph_0$。显式双射 $f:\mathbb Z_{>0}\to\mathbb Z$：$n$ 偶时 $f(n)=n/2$；$n$ 奇时 $f(n)=-(n-1)/2$。〔LN13 p.5〕
- **有理数集可数**：$|\mathbb Q|=\aleph_0$，故 $|\mathbb Z|=|\mathbb Q|=\aleph_0$。〔LN13 p.6–7〕
- **可数仍可数**：$\mathbb Z\times\mathbb Z$、$\mathbb Q$ 均与 $\mathbb Z_{>0}$ 等势。〔LN13 p.6–7〕

### 实数不可数与 Cantor 对角线
- **实数不可数（uncountable）**：不存在满射 $\mathbb Z_{>0}\to\mathbb R$；$|\mathbb R|>|\mathbb Z_{>0}|=\aleph_0$，且 $|\mathbb R|\ne|\mathbb Z|$。〔LN13 p.8–9〕
- **可数与不可数不同基数**：无限集并非都一样大；存在无穷多个不同基数、无穷多个不可数基数层级。〔LN13 p.9–10〕

### 幂集对角线定理
- **Cantor 定理**：对任意集合 $S$，$|S|\ne|\mathrm{pow}(S)|$；进一步有严格不等式 $|S|<|\mathrm{pow}(S)|$。因此 $\mathrm{pow}(\mathbb Z_{>0})$ 不可数。〔LN13 p.9〕

### 可计算性推论
- **程序可数、函数不可数**：给定语言的所有程序构成可数集；所有函数构成的集合不可数。因此必然存在不可计算函数（non-computable function）。〔LN13 p.10〕
