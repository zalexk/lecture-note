---
title: 01 命题逻辑与真值表（精华笔记 · Propositional Logic）
---

# Ch01 复习笔记 · Propositional Logic

> **来源**：LN1 *Propositional Logic*（60 页，考点在 PDF p.11–58）· Tutorial 1 *Propositional Logic*（34 页，Tut1 p.3–34）· [题型大全 01](/CSC3001-Discrete-Mathematics/final-01-propositional-logic)（2025F Q1，16 分，考频 ★★☆☆☆）。
> **删去**：勾股定理的“好证明 / 坏证明”与 Euclid 公理（LN1 p.3–9）——它们只说明“证明需要公理”；说谎者悖论与 truth-tellers 谜题（LN1 p.57–60）。**保留**：全部应试动作（真值表、DNF/CNF、逻辑律、条件句、有效论证）与 2025F Q1。
> `※` = 课件未明说、但由课件内容直接推出的结论。页码均为 PDF 页：`LN1 p.15` 即抽取文本的 PAGE 15，`Tut1 p.9` 同理；`题型大全 01.2` 指题型编号。

**一句话主线**：命题逻辑只有一把尺——真值表：先会判命题、列联结词，再把表读成 DNF/CNF，最后用等价与有效推理把证明写成可检查的步骤。

## 0. 目录

| 模块 | 一句话内容 | 对应来源 |
|---|---|---|
| M1　命题与五种联结词（Propositions and Connectives） | 命题怎么认；$\neg,\land,\lor,\oplus$ 与多数函数的真值 | LN1 p.11–15；Tut1 p.3–9 |
| M2　从真值表写公式：DNF 与 CNF（Truth Tables → Formulas） | 抓真行得 DNF、抓假行得 CNF；任何表都能写成 $\neg,\land,\lor$ | LN1 p.17–22；Tut1 p.8–19 |
| M3　逻辑等价与化简（Equivalence and Simplification） | 等价的三条判法、De Morgan、化简五步、重言式与矛盾式 | LN1 p.17–19、24–30；Tut1 p.20–21 |
| M4　条件句、逆否与必要充分（Conditionals and Contrapositive） | $p\to q$ 只在 T→F 假；逆否等价；if/only if/iff 的方向 | LN1 p.32–43；Tut1 p.22–27 |
| M5　有效论证（Valid Arguments） | 前提真必结论真；真值表找反例；MP/MT 有效，两类谬误无效 | LN1 p.46–58；Tut1 p.28–33 |
| 真题落点 | 2025F Q1 两问：写异或真值表、证交换律；考场的落笔模板 | 题型大全 01（01.1–01.2） |

---

## M1　命题与五种联结词（Propositions and Connectives）

### 1.1　命题（Proposition）

- **命题（proposition，也叫 statement）**：能确定真假的陈述句；真值只能是 T 或 F 之一，不能二者都是（Tut1 p.3）。
- 是命题：`It is raining today.`、$2+2=4$（T）、$5<3$（F）、`787009911 is a prime`（真假由数学决定）（LN1 p.11；Tut1 p.3）。
- 不是命题：疑问句 `What time is it?`、祈使句 `Close the door.`、含自由变元的 $x+5=10$ 或 $x+y>0$（真值随取值变）（LN1 p.11；Tut1 p.3）。
- 判断两问：① 是不是陈述句？② 真值是否已经确定？只满足“是陈述句”不够（※由上面两类反例归纳）。

> **Quiz check**：$x+5=10$ 是命题吗？
> 答：不是。它含自由变元 $x$，$x=5$ 时真、$x=0$ 时假，真值未确定，不满足命题定义（Tut1 p.3）。

### 1.2　三个基本联结词（Basic Operators）

- **否定（negation）** $\neg p$：把真值反过来；$p$ 真则 $\neg p$ 假，$p$ 假则 $\neg p$ 真（LN1 p.12；Tut1 p.4）。

| $p$ | $\neg p$ |
|---|---|
| T | F |
| F | T |

- **合取（conjunction）** $p\land q$ 仅当 $p,q$ 都真才真；**析取（disjunction）** $p\lor q$ 至少一个真就真，两者都真时也为真（inclusive OR，LN1 p.13；Tut1 p.5–7）。

| $p$ | $q$ | $p\land q$ | $p\lor q$ |
|---|---|---|---|
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |

- 复合命题的翻译：`It is hot and sunny` = $p\land q$；`It is not hot but sunny` = $\neg p\land q$；`It is neither hot nor sunny` = $\neg p\land\neg q$（LN1 p.14）。
- **真值表（truth table）** 穷举全部输入，是任何复合命题的完整定义（Tut1 p.7）；$n$ 个变元有 $2^n$ 行（※由 $n=2$ 的 4 行、$n=3$ 的 8 行数出，LN1 p.15）。
- 计算顺序：先括号内，再 $\neg$，然后 $\land$，再 $\lor$，最后 $\to$ 与 $\leftrightarrow$（※真值表逐列惯例；Tut1 p.21 的化简即按此展开）。

> **Quiz check**：`It is not hot but sunny`（$p$：hot，$q$：sunny）写成符号是什么？
> 答：$\neg p\land q$。`but` 在逻辑里就是 $\land$，否定只落在 $p$ 上（LN1 p.14）。

### 1.3　异或与多数函数（Exclusive-Or and Majority）

- **异或（exclusive-or, XOR）** $p\oplus q$：“咖啡或茶”的二选一；恰有一个为真时真，两个都真或都假时假（LN1 p.15；Tut1 p.8）。

| $p$ | $q$ | $p\oplus q$ |
|---|---|---|
| T | T | F |
| T | F | T |
| F | T | T |
| F | F | F |

- **多数函数（majority function）** $M(p,q,r)$：三个输入中“超过一半”为真时输出真，即至少两个为真（Tut1 p.19）。

| $p$ | $q$ | $r$ | $M(p,q,r)$ |
|---|---|---|---|
| T | T | T | T |
| T | T | F | T |
| T | F | T | T |
| T | F | F | F |
| F | T | T | T |
| F | T | F | F |
| F | F | T | F |
| F | F | F | F |

- 对比记忆：$\lor$ 在 $(T,T)$ 给 T，$\oplus$ 在 $(T,T)$ 给 F——这是两者唯一不同的行（LN1 p.13、15）。
- 这些新算符都能用 $\neg,\land,\lor$ 重写，方法见 M2（LN1 p.20；Tut1 p.19）。

> **Quiz check**：$T\oplus T$ 与 $M(T,F,T)$ 各是多少？
> 答：$T\oplus T=F$（两个都为真，不满足“恰一个为真”）；$M(T,F,T)=T$（$p,r$ 两票为真，已超过一半）。

---

## M2　从真值表写公式：DNF 与 CNF（Truth Tables → Formulas）

### 2.1　逻辑等价与“表可生式”（Logical Equivalence）

- **逻辑等价（logical equivalence）** $\Phi\equiv\Psi$：两式在每一种赋值下真值相同，即真值表逐列相同（LN1 p.17；Tut1 p.20）。
- 检验等价的三个途径：猜想验证（guess and check）、真值表、逻辑律（LN1 p.34）。
- 真值表是规范（specification），公式是用 $\neg,\land,\lor$ 搭出的数字电路：给定任意真值表，都能造出同功能的公式（LN1 p.20；Tut1 p.13）。
- 只验证一行不能说明等价；只要一行不同就足以否定等价（※由“所有赋值相同”的定义直接推出）。

> **Quiz check**：要否定“$\Phi\equiv\Psi$”，最少只需指出什么？
> 答：一行反例——存在一组赋值使一真一假；反过来要证等价，必须覆盖全部 $2^n$ 行。

### 2.2　DNF：抓真行，OR of ANDs（Disjunctive Normal Form）

- **析取范式（disjunctive normal form, DNF）**：先对每个输出为 T 的行造一个合取件，再把它们用 $\lor$ 连起来，英文叫 “OR of ANDs”（Tut1 p.9）。
- 三步法：① 找所有输出 T 的行；② 每行写一个只在该行全真的合取件（该行取 T 的变元写自身，取 F 的写它的否定）；③ 用 $\lor$ 合并（LN1 p.18；Tut1 p.9、p.12–13）。
- 为什么合取件只在该行真：该行每个变元取 T 就写它、取 F 就写它的否定，合取式中只有该行能让每一项都真（※真值表验证；Tut1 p.12）。
- 例（异或）：真行是 $(T,F)$ 与 $(F,T)$，两件分别是 $p\land\neg q$ 与 $\neg p\land q$，所以 $p\oplus q\equiv(p\land\neg q)\lor(\neg p\land q)$（Tut1 p.13）。
- 例（多数函数）：四个真行给 $S_1=(p\land q\land r)\lor(p\land q\land\neg r)\lor(p\land\neg q\land r)\lor(\neg p\land q\land r)$（Tut1 p.19）。
- 一般能行：任何由真值表定义的算符都能这样写成只含 $\neg,\land,\lor$ 的公式（Tut1 p.13）。

> **Quiz check**：输出为 T 的行是 $(T,T,F)$ 与 $(F,F,T)$，DNF 是什么？
> 答：$p\land q\land\neg r$ 与 $\neg p\land\neg q\land r$ 两件用 $\lor$ 连接；每件只在对应那一行全真。

### 2.3　CNF：抓假行，AND of ORs（Conjunctive Normal Form）

- **合取范式（conjunctive normal form, CNF）**：先对每个输出为 F 的行造一个析取件，再用 $\land$ 连起来，英文叫 “AND of ORs”（Tut1 p.14）。
- 三步法：① 找所有输出 F 的行；② 每行写一个只在该行为假的析取件（该行取 F 的变元写自身、取 T 的写否定）；③ 用 $\land$ 合并（LN1 p.19；Tut1 p.14、p.17–18）。
- 例（异或）：假行 $(T,T)$ 给 $\neg p\lor\neg q$，假行 $(F,F)$ 给 $p\lor q$，所以 $p\oplus q\equiv(\neg p\lor\neg q)\land(p\lor q)$（Tut1 p.18）。
- 例（多数函数）：假行是 $(T,F,F),(F,T,F),(F,F,T),(F,F,F)$，教程写 $S_2=\neg(p\land\neg q\land\neg r)\land\neg(\neg p\land q\land\neg r)\land\neg(\neg p\land\neg q\land r)\land\neg(\neg p\land\neg q\land\neg r)$（Tut1 p.19）；用 De Morgan 可把每项改写成析取件 $(\neg p\lor q\lor r)$ 等（※等价改写，见 M3）。

### 2.4　两种范式对照（DNF vs CNF）

| 对照项 | DNF（OR of ANDs） | CNF（AND of ORs） |
|---|---|---|
| 盯哪些行 | 输出 T 的行 | 输出 F 的行 |
| 每行造什么 | 合取件（AND）：该行 T 写自身、F 写否定 | 析取件（OR）：该行 F 写自身、T 写否定 |
| 每件什么时候有效 | 仅该行为 T | 仅该行为 F |
| 怎么合并 | 用 OR 取并 | 用 AND 取交 |
| 异或的写法 | $(p\land\neg q)\lor(\neg p\land q)$ | $(\neg p\lor\neg q)\land(p\lor q)$ |
| 多数函数 | $S_1$（四个合取件） | $S_2$（四个析取件，教程以否定合取写） |

- 两种写法都只含 $\neg,\land,\lor$ 且都与原表等价，教程称 CNF 是 DNF 的“对偶”做法（Tut1 p.14、p.18）；考题任写一种即可（※2025F Q1 只要求写真值表）。
- 记忆：DNF 是“真行的并”，CNF 是“假行的交”；先数哪边的行少，考场就优先造哪边（※两法等价后的策略）。

> **Quiz check**：$p\to q$ 只在 $(T,F)$ 为假，它的 CNF 是什么？
> 答：假行 $(T,F)$ 的析取件是 $\neg p\lor q$，只有一个假行，所以 $p\to q\equiv\neg p\lor q$（与 M4 的 If-Then as Or 一致；方法见 Tut1 p.18）。

---

## M3　逻辑等价与化简（Equivalence and Simplification）

### 3.1　De Morgan 律与常用逻辑律（De Morgan's Laws and Basic Rules）

- **De Morgan 律（De Morgan's laws）**：$\neg(p\land q)\equiv\neg p\lor\neg q$，$\neg(p\lor q)\equiv\neg p\land\neg q$（LN1 p.24；Tut1 p.20）。
- 口诀：NOT 进括号，**翻运算符**（$\land$ 变 $\lor$，或反过来）、**每项取反**（Tut1 p.20 “flip the operator and negate each term”）。
- 语义理由：$\neg(p\land q)$ 是“并非两项都真”，即至少一项假，正是 $\neg p\lor\neg q$；写成 $\neg p\land\neg q$ 是错的（LN1 p.24）。
- 例子：`Tom is in football and basketball` 的否定是 `Tom is not in football OR not in basketball`；`783477841 is divisible by 7 or 11` 的否定是 `not divisible by 7 AND not divisible by 11`（LN1 p.24–25）。
- 记号：`~` 就是 $\neg$；`t` 表示重言式（恒真）；`c` 表示矛盾式（恒假）（LN1 p.27）。
- 课件用到的律：双重否定 $\neg\neg p\equiv p$；分配律 $p\land(q\lor r)\equiv(p\land q)\lor(p\land r)$ 与 $p\lor(q\land r)\equiv(p\lor q)\land(p\lor r)$；否定律 $q\lor\neg q\equiv T$；同一律 $p\land T\equiv p$（Tut1 p.21）。

### 3.2　化简的路线（How to Simplify）

- 目的：把 NOT 往里推（“move the NOT inside”，LN1 p.28），再用分配律、消去律把式子变短；更短意味着更易读、电路更小更快更便宜（Tut1 p.21）。
- 标准例（Tut1 p.21）：化简 $\neg(\neg p\lor q)\lor(p\land q)$，每步注明依据。

| 步骤 | 式子 | 依据 |
|---|---|---|
| 原式 | $\neg(\neg p\lor q)\lor(p\land q)$ | — |
| ① | $(\neg(\neg p)\land\neg q)\lor(p\land q)$ | De Morgan 律 |
| ② | $(p\land\neg q)\lor(p\land q)$ | 双重否定 |
| ③ | $p\land(\neg q\lor q)$ | 分配律 |
| ④ | $p\land T$ | 否定律 $\neg q\lor q\equiv T$ |
| ⑤ | $p$ | 同一律 $p\land T\equiv p$ |

- 读法：① 用 De Morgan 把外面的 $\neg$ 推进去并把 $\lor$ 翻成 $\land$；② 消去双重否定；③ 提出公因子 $p$；④ 括号里恒真；⑤ 与 T 合取等于自身。
- 反过来也可以用真值表复核化简前后是否等价（LN1 p.34 的第 2 条路）。

> **Quiz check**：$\neg(\neg p\land q)$ 化简的第一步是什么？
> 答：$\neg(\neg p)\lor\neg q\equiv p\lor\neg q$。De Morgan 把 $\land$ 翻成 $\lor$，并对两项分别取反。

### 3.3　重言式、矛盾式与可满足性（Tautology, Contradiction and Satisfiability）

- **重言式（tautology）**：对所有赋值都为真的命题；**矛盾式（contradiction）**：对所有赋值都为假，是重言式的否定（LN1 p.29）。
- 例：$p\lor\neg p$ 是重言式，$p\land\neg p$ 是矛盾式（※由真值表两行直接读出）。
- 判断一个任意公式是否矛盾“一般很难”，它是计算机科学最重要的问题之一：**可满足性（satisfiability）**（LN1 p.29）。
- ※ 可满足性问的是“是否存在一组赋值使公式为真”；可满足不等于恒真，只有对所有赋值都真才是重言式（由 p.29 的上下文与重言式定义推出）。
- 本课程只需会判定：小公式用真值表查全部行，或用逻辑律化到 $T$ / $F$（Tut1 p.21）。

> **Quiz check**：$p\land\neg p$ 与 $p\lor\neg p$ 分别是什么？
> 答：前者是矛盾式（恒 F），后者是重言式（恒 T）；两者互为否定。

---

## M4　条件句、逆否与必要充分（Conditionals and Contrapositive）

### 4.1　蕴涵：只在 T→F 时为假（Implication）

- **条件句（conditional statement，蕴涵 implication）** $p\to q$：读 “If $p$, then $q$”；$p$ 叫**假设（hypothesis / premise）**，$q$ 叫**结论（conclusion / consequence）**（LN1 p.32；Tut1 p.22）。
- 真值表：只有 $p=T,q=F$ 时为 F，其余三行都是 T（LN1 p.33；Tut1 p.22）。

| $p$ | $q$ | $p\to q$ |
|---|---|---|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

- 读法：“承诺被打破”只在 $p$ 真而 $q$ 假时发生；$p$ 假时承诺没被违反，按约定不算错，故为真（LN1 p.33；Tut1 p.22）。
- 例子：`If your GPA is 4.0, then you will have full scholarship`；只有“GPA 4.0 且没拿到奖学金”使它为假；GPA 低于 4.0 不算假（LN1 p.32；Tut1 p.22）。
- $p\to q$ 不主张 $p$ 为真，也不表示 $p$ 与 $q$ 有日常因果（※由“只在 T→F 为假”的定义推出）。

> **Quiz check**：$(1+1=3)\to(2+2=4)$ 是真还是假？
> 答：真。前件 $1+1=3$ 为 F，真值表给出 $F\to T=T$（承诺未被打破；LN1 p.33）。

### 4.2　三种变形：If-Then as Or、否定、逆否

- **If-Then as Or**：$p\to q\equiv\neg p\lor q$（LN1 p.35）。
- **条件句的否定**：$\neg(p\to q)\equiv p\land\neg q$（LN1 p.36）——唯一的假行就是它。
- **逆否命题（contrapositive）**：$p\to q$ 的逆否是 $\neg q\to\neg p$；二者逻辑等价：$p\to q\equiv\neg q\to\neg p$（LN1 p.37–39；Tut1 p.23–24）。
- 为什么等价：使原句为假的唯一情形是 $p=T,q=F$，此时 $\neg q=T,\neg p=F$，恰好也使逆否为假（LN1 p.38；Tut1 p.24）。
- 例子：`If you drive, then you don't drink` 的逆否是 `If you drink, then you don't drive`；`If it is raining, then the ground is wet` 的逆否是 `If the ground is not wet, then it is not raining`（LN1 p.37；Tut1 p.24）。
- **逆否的威力**：If $x^2$ is even, then $x$ is even 的逆否是 If $x$ is odd, then $x^2$ is odd，后者更容易直接证（LN1 p.39）。
- ※ 另外两种变形不等价：逆命题（converse）$q\to p$、否命题（inverse）$\neg p\to\neg q$；只有逆否与原命题等价（真值表在 $p=F,q=T$ 时即可反驳两者）。

| 变形 | 写出的式子 | 与原命题 $p\to q$ 等价？ |
|---|---|---|
| 原命题 | $p\to q$ | — |
| 逆否（contrapositive） | $\neg q\to\neg p$ | 等价 |
| 逆命题（converse）※ | $q\to p$ | 不等价 |
| 否命题（inverse）※ | $\neg p\to\neg q$ | 不等价 |

- 注意区分“否定条件句”与“否命题”：否定是 $p\land\neg q$（合取件，不是条件句），否命题是 $\neg p\to\neg q$（※由 p.35–36 的等价式对照得出）。

> **Quiz check**：写出 If $n$ is even, then $n^2$ is even 的逆否，并写出它的否定。
> 答：逆否是 If $n^2$ is not even, then $n$ is not even（$\neg q\to\neg p$）；否定是 $n$ is even AND $n^2$ is not even（$p\land\neg q$）。

### 4.3　if、only if、iff 与必要充分（If, Only If, Iff; Necessary and Sufficient）

- **`R if S`** = “if S then R” = $S\to R$：$S$ 是 $R$ 的**充分条件（sufficient condition）**（LN1 p.40；Tut1 p.25）。
- **`R only if S`** = “if R then S” = $R\to S$：$S$ 是 $R$ 的**必要条件（necessary condition）**（LN1 p.40；Tut1 p.26）。
- 记忆：`if` 后面跟的是充分条件，`only if` 后面跟的是必要条件；句子主语在 `only if` 里跑到箭头前面（※由 p.40 两条翻译规则直接读出）。
- 例：`You will pass if you study` = study → pass（study 充分）；`You will pass only if you study` = pass → study（study 必要）（Tut1 p.25–26）。
- **双条件（biconditional，iff，if and only if）** $p\leftrightarrow q$：$p$ 与 $q$ 同真同假，即 $(p\to q)\land(q\to p)$（LN1 p.41；Tut1 p.27）。

| $p$ | $q$ | $p\leftrightarrow q$ |
|---|---|---|
| T | T | T |
| T | F | F |
| F | T | F |
| F | F | T |

- 等价说法：$p\leftrightarrow q\equiv(p\land q)\lor(\neg p\land\neg q)$（※把“同真同假”两行写成 DNF，方法见 Tut1 p.9）。
- 必要 / 充分例：if an integer $x>2$ is not odd, then $x$ is not prime，说明“是大于 2 的奇数”是“是素数”的**必要条件**，“是大于 2 的素数”是“是大于 2 的奇数”的**充分条件**（LN1 p.43）。
- 数学英语 vs 日常英语：日常的 `if you don't clean your room, then you can't watch a DVD` 常暗含“反之亦然”，但数学中的 if 只是单向 $C\to D$，不附带 $D\to C$（LN1 p.42）。
- 小词典：$p\Rightarrow q$（元语言）表示“$p$ 蕴含 $q$”这一断言，$p\to q$ 是内部联结词；本节只考内部联结词的真值表（※记号惯例）。

> **Quiz check**：$q$ only if $p$ 写成箭头是什么？谁是必要条件？
> 答：$q\to p$；$p$ 是 $q$ 的必要条件（$q$ 成立必须以 $p$ 成立为必要，Tut1 p.26）。

---

## M5　有效论证（Valid Arguments）

### 5.1　论证与有效性（Argument and Validity）

- **论证（argument）**：一串陈述，最后一句是**结论（conclusion）**，前面所有句子是**前提 / 假设（premises / assumptions）**；常记 $\therefore$ 表示“所以”（LN1 p.46；Tut1 p.28）。
- **有效论证（valid argument）**：当所有前提为真时，结论必为真；等价地，“不可能前提全真而结论假”（LN1 p.46；Tut1 p.28）。
- 有效是“形式”的性质，不是“结论事实上真”：前提可以假，有效论证仍可能给出假结论；结论为真也不说明论证有效（LN1 p.55）。
- 要证有效，必须覆盖全部行或用规则；要证无效，只需一行反例（LN1 p.51）。
- **真值表判定五步**：① 分清前提与结论；② 表里给每个前提、结论各开一列；③ 找反例行（所有前提 T、结论 F）；④ 有一行 → 无效；⑤ 没有这样的行 → 有效（Tut1 p.29）。

> **Quiz check**：一个论证有假前提，它还可能有效吗？
> 答：可能。有效只检查“当前提全真时结论是否也真”；前提已知为假并不违反这一条件，与结论实际真假无关（LN1 p.55）。

### 5.2　有效形式：肯定前件、否定后件、传递、反证

- **肯定前件（Modus Ponens）**：$p\to q$，$p$，$\therefore q$——有效（LN1 p.48；Tut1 p.31）。
- **否定后件（Modus Tollens）**：$p\to q$，$\neg q$，$\therefore\neg p$——有效（LN1 p.49；Tut1 p.31）。
- **传递性（transitivity）**：$p\to q$，$q\to r$，$\therefore p\to r$——有效（Tut1 p.32）。
- **反证法（proof by contradiction）**：$\neg p\to \text{False}$，$\therefore p$——有效；想证 $p$ 就假设 $\neg p$ 并推出矛盾（Tut1 p.33；LN1 p.56）。
- 例：`If typhoon, then class cancelled. Typhoon. ∴ Class cancelled.` 是 MP；把第二句换成 `Class not cancelled`，得 `No typhoon`，是 MT（LN1 p.48–49）。

| 名称 | 前提 | 结论 | 一句话识别 |
|---|---|---|---|
| 肯定前件 Modus Ponens | $p\to q$；$p$ | $q$ | 有箭头也有前件 |
| 否定后件 Modus Tollens | $p\to q$；$\neg q$ | $\neg p$ | 否定后件，回头否定前件 |
| 传递性 Transitivity | $p\to q$；$q\to r$ | $p\to r$ | 箭头首尾相接 |
| 反证法 Contradiction | $\neg p\to F$ | $p$ | 假设反面推出矛盾 |

> **Quiz check**：`If it rains, the ground is wet. The ground is not wet.` 能推出什么？用了哪条规则？
> 答：能推出“没有下雨”（$\neg p$）；这是 Modus Tollens（$p\to q$，$\neg q$，$\therefore\neg p$）。

### 5.3　无效形式与反例（Fallacies and Counterexamples）

- **肯定后件（affirming the consequent）**：$p\to q$，$q$，$\therefore p$——无效；反例 $p=F,q=T$：前提全真而结论假（LN1 p.52；Tut1 p.30）。
- 例（fish）：`If you are a fish, then you drink water. You drink water. ∴ You are a fish.`——反例：你不是鱼但喝水（LN1 p.52；Tut1 p.30）。
- **否定前件（denying the antecedent）**：$p\to q$，$\neg p$，$\therefore\neg q$——无效；反例仍是 $p=F,q=T$（LN1 p.53）。
- 循环推导陷阱：$P\to Q$、$Q\to R$、$R\to P$ 不能推出 $P\land Q\land R$；反例 $P=Q=R=F$ 使三个前提全真、结论为假（LN1 p.50–51）。
- 判定无效的答案格式：写出“赋值 + 每个前提的真值 + 结论真值”，结论句 `premises all true but conclusion false, so invalid`（※由 Tut1 p.29–30 的例题写法归纳）。

| 名称 | 前提 | 结论 | 反例赋值 |
|---|---|---|---|
| 肯定后件 Affirming the consequent | $p\to q$；$q$ | $p$ | $p=F,q=T$ |
| 否定前件 Denying the antecedent | $p\to q$；$\neg p$ | $\neg q$ | $p=F,q=T$ |
| 循环蕴含 Circular implication | $P\to Q$；$Q\to R$；$R\to P$ | $P\land Q\land R$ | $P=Q=R=F$ |

> **Quiz check**：`If it rains, the ground is wet. The ground is wet. ∴ It rained.` 有效吗？给出反例。
> 答：无效，是肯定后件。反例 $p=F$（没下雨）、$q=T$（地面湿，可能洒了水）：$p\to q$ 真、$q$ 真，而 $p$ 假。

---

## 真题落点：题型大全 01

> **考频**：7 套 Final 只出了 1 次——2025F Q1（16 分，p2），考频 ★★☆☆☆；但它是全卷唯一“写表就能拿满”的题，2025F 把它放第 1 题送分。题型只有两个：01.1 写异或真值表、01.2 证明异或交换律。

| 题型 | 真题 | 分 | 识别特征 | 考场上写什么 |
|---|---|---|---|---|
| 01.1 写异或真值表 | 2025F Q1(a) | 8 | `Write down the truth table of` $x\oplus y$，并说明 $\oplus$ 是 exclusive or | 4 行 3 列：$x,y,x\oplus y$；“相同 0、不同 1” |
| 01.2 证明异或交换律 | 2025F Q1(b) | 8 | `Show that` $x\oplus y\Leftrightarrow y\oplus x$ | 两列并排逐行相同，或代数 / 语义；必须写结论句 |

**最短作答模板（01.1 写真值表）**

1. 定行数：两个变元，$2^2=4$ 行；三列 $x$、$y$、$x\oplus y$。
2. 按二进制升序写满变元列：$(0,0),(0,1),(1,0),(1,1)$。
3. 逐行问“恰好一个为真吗”：相同得 0，不同得 1，目标列 $0,1,1,0$。
4. 自检：异或列恰有两个 1；不必多写解释（官方答案就是这张表）。

**最短作答模板（01.2 证交换律）**

1. 画表头 $x,y,x\oplus y,y\oplus x$ 四列；变元列写满 4 行（官方用 0/1，LN1/Tut1 用 T/F，全表统一即可）。
2. 逐列按定义算：$x\oplus y$ 列 $0,1,1,0$；$y\oplus x$ 列也按“不同为 1”重算，不直接抄。
3. 结论句照官方意思写：`The columns for x⊕y and y⊕x are identical for all four assignments; therefore x⊕y ⇔ y⊕x`（官方原句见题型大全 01.2，2025F Q1(b) 8 分）。
4. 备用（代数）：$x\oplus y\equiv(x\lor y)\land\neg(x\land y)$，交换 $x,y$ 后右侧不变；语义说法“是否不同与次序无关”可作补充（题型大全 01.2）。

**官答里最值得抄的一句 / 最该避的坑**

- 官答原句：`From the truth table below, we observe that the columns for x⊕y and y⊕x are identical. Therefore they are logically equivalent.`——表 + 结论句缺一不可（题型大全 01.2）。
- 最该避的坑：举一个赋值（如 $x=0,y=1$）就宣称交换律成立；等价必须覆盖全部 4 行（题型大全 01.2 易错点 1）。
- 与课件接口：这正是 LN1 p.15 的 XOR 定义 + Tut1 p.8–13 的“列真值表”动作；Tut1 p.17–18 的 CNF 也给出 $\oplus$ 的另一种写法，可作检查。

---

## 公式卡

| 概念 Concept | 公式 Formula | 什么时候用 When |
|---|---|---|
| 否定 Negation | $\neg T\equiv F$，$\neg F\equiv T$ | 取反 |
| 合取 Conjunction | $p\land q$ 真 iff $p,q$ 都真 | 合并多个条件 |
| 析取 Disjunction | $p\lor q$ 假 iff $p,q$ 都假 | “至少一个成立” |
| 异或 XOR | $p\oplus q\equiv(p\land\neg q)\lor(\neg p\land q)\equiv(\neg p\lor\neg q)\land(p\lor q)$ | 恰一个为真 |
| 多数函数 Majority | $M(p,q,r)\equiv(p\land q\land r)\lor(p\land q\land\neg r)\lor(p\land\neg q\land r)\lor(\neg p\land q\land r)$ | 三个输入取多数 |
| 德摩根律 De Morgan | $\neg(p\land q)\equiv\neg p\lor\neg q$；$\neg(p\lor q)\equiv\neg p\land\neg q$ | 把 NOT 推进括号 |
| 双重否定 Double Negation | $\neg\neg p\equiv p$ | 消去两个 NOT |
| 分配律 Distributive | $p\land(q\lor r)\equiv(p\land q)\lor(p\land r)$；$p\lor(q\land r)\equiv(p\lor q)\land(p\lor r)$ | 提公因子或展开 |
| 否定律 Negation | $q\lor\neg q\equiv T$；$q\land\neg q\equiv F$ | 括号内消去变元 |
| 同一律 Identity | $p\land T\equiv p$；$p\lor F\equiv p$ | 收尾 |
| 条件句改写 If-Then as Or | $p\to q\equiv\neg p\lor q$ | 把箭头换成基本联结词 |
| 条件句的否定 | $\neg(p\to q)\equiv p\land\neg q$ | 否定“如果…那么…” |
| 逆否 Contrapositive | $p\to q\equiv\neg q\to\neg p$ | 改证逆否 |
| 双条件 Biconditional | $p\leftrightarrow q\equiv(p\to q)\land(q\to p)\equiv(p\land q)\lor(\neg p\land\neg q)$ | “当且仅当”或“同真同假” |
| 肯定前件 Modus Ponens | $p\to q,\ p\ \Rightarrow\ q$ | 有箭头也有前件 |
| 否定后件 Modus Tollens | $p\to q,\ \neg q\ \Rightarrow\ \neg p$ | 否定后件，回否前件 |
| 传递性 Transitivity | $p\to q,\ q\to r\ \Rightarrow\ p\to r$ | 链式蕴含 |
| 反证法 Contradiction | $\neg p\to F\ \Rightarrow\ p$ | 假设反面导出矛盾 |

## 答题三步

> ① **定行与列**：数清变元 $n$，先写满 $2^n$ 行赋值（T/F 或 0/1 全表统一），再按“输入列 + 每个子公式一列 + 目标列”开列。
> ② **逐列算**：括号与 $\neg$ 先算，$\land$ 先于 $\lor$；$\to$ 只在 T→F 写 F；$\oplus$ 每行问“是否恰好一个为真”；等价题把两式各开一列。
> ③ **落结论**：等价或重言式写 `identical for all assignments, therefore …`；无效论证写“前提全真、结论假”的赋值行；有效论证要么穷尽所有行，要么引用 MP / MT / 传递 / 反证并逐句说明依据。

| 题目问法 | 第一步 | 最后一句 |
|---|---|---|
| Write down the truth table of … | $2^n$ 行 + 变元列写满 | 表本身就是答案；可补一句“目标列为 1 当且仅当……” |
| Show that $A\Leftrightarrow B$ / is a tautology | $A$、$B$ 各一列（或目标列全 T） | identical columns ⇒ logically equivalent / tautology |
| Is the argument valid? | 列每个前提到一列、结论一列 | 有反例行 ⇒ invalid（写出该行）；无 ⇒ valid |
| Simplify … | 从外向内用 De Morgan、分配律 | 每步注明律名，末行写最简式 |

## 练习

**练习 1**　下列句子中，哪一个是命题（proposition）？
A. $x+5=10$　B. Close the door.　C. $2+2=5$.　D. What time is it?

> **答案：C**。C 是陈述句且能判定真假（其值为 F），符合命题定义；A 含自由变元 $x$，真值随 $x$ 变；B 是祈使句；D 是疑问句（Tut1 p.3）。
> **常见错法**：认为“假句子不是命题”。命题只要求能判定真假，C 为假仍是命题。

**练习 2**　设 $p=T$、$q=F$、$r=T$。$M(p,q,r)$ 与 $p\to q$ 的真值依次是：
A. T、T　B. T、F　C. F、T　D. F、F

> **答案：B**。$M(p,q,r)$ 中 $p,r$ 两个输入为真（超过一半），故为 T（Tut1 p.19）；$p\to q$ 是 $T\to F$，唯一的假行，故为 F（Tut1 p.22）。
> **常见错法**：把多数函数当“全部为真”而选 F；把 $p\to q$ 与 $q\to p$ 混淆（前者 F、后者 T）。

**练习 3**　下列只含 $\neg,\land,\lor$ 的公式中，与 $p\leftrightarrow q$ 逻辑等价的是：
A. $(p\land q)\lor(\neg p\land\neg q)$　B. $(p\land\neg q)\lor(\neg p\land q)$　C. $(\neg p\lor\neg q)\land(p\lor q)$　D. $\neg(p\lor q)$

> **答案：A**。$p\leftrightarrow q$ 的真行是 $(T,T)$ 与 $(F,F)$，DNF 为 $p\land q$ 与 $\neg p\land\neg q$ 的析取（Tut1 p.27 同真同假 + p.9 方法）。B 是 $p\oplus q$ 的 DNF；C 是 $p\oplus q$ 的 CNF；D 只在 $(F,F)$ 为真。
> **常见错法**：把双条件 $\leftrightarrow$ 与异或 $\oplus$ 当成同一个；$\leftrightarrow$ 在 $(T,T)$ 为 T，$\oplus$ 在 $(T,T)$ 为 F。

**练习 4**　下列论证中，哪一个是有效论证？
A. $p\to q$，$q$，$\therefore p$　B. $p\to q$，$\neg p$，$\therefore\neg q$　C. $p\to q$，$\neg q$，$\therefore\neg p$　D. $p\to q$，$q\to r$，$\therefore r\to p$

> **答案：C**。这是 Modus Tollens，没有反例（Tut1 p.31）。A 是肯定后件，$p=F,q=T$ 时前提全真、结论假；B 是否定前件，同样 $p=F,q=T$ 是反例（LN1 p.52–53）；D 取 $p=F,q=F,r=T$：$p\to q$ 与 $q\to r$ 都真，而 $r\to p$ 是 $T\to F$ 假。
> **常见错法**：把 B 的 $\neg p\to\neg q$（否命题）当作原命题的逆否；逆否是 $\neg q\to\neg p$，方向不能反。

## 六个坑

1. **把异或当或**：$1\oplus1$ 写成 1；逐行问“是否恰好一个为真”，异或列恰有两个 1 可自检（LN1 p.15）。
2. **真值表行数或列数不足**：$n$ 个变元漏行、目标列没单独成列、表头写成两列；先写满 $2^n$ 行再逐列开列（Tut1 p.29）。
3. **只举一例或只列一列就证等价**：举 $x=0,y=1$ 只覆盖 4 行中的 1 行；等价必须比对全部赋值，并在最后写结论句（题型大全 01.2）。
4. **记错 $p\to q$ 的真值或否定**：只排除 $p=T,q=F$，$F\to F$ 也是 T；否定是 $p\land\neg q$，不是 $\neg p\to\neg q$（LN1 p.33、36）。
5. **De Morgan 只否定一部分**：$\neg(p\land q)$ 是 $\neg p\lor\neg q$，不是 $\neg p\land\neg q$；取反要“翻运算符 + 每项取反”（Tut1 p.20）。
6. **把“有效”当“结论真”**：肯定后件、否定前件都是无效形式；判无效只需一行“前提全真、结论假”的反例（LN1 p.52–55；Tut1 p.29）。

## 术语对照 Glossary

| 中文 | English | 一句话定义 |
|---|---|---|
| 命题 | proposition (statement) | 能确定真假的陈述句，真值只能 T 或 F |
| 逻辑联结词 | logical operator / connective | 由旧命题造新命题的运算，本章有 $\neg,\land,\lor,\oplus$ 等 |
| 否定 | negation ($\neg$) | 真值取反的联结词 |
| 合取 | conjunction ($\land$) | 两项都真才为真的联结词 |
| 析取 | disjunction ($\lor$) | 至少一项为真就为真的联结词（inclusive or） |
| 异或 | exclusive-or (XOR, $\oplus$) | 恰有一个为真时为真的联结词 |
| 多数函数 | majority function $M(p,q,r)$ | 三个输入中至少两个为真时输出真 |
| 真值表 | truth table | 列出所有输入组合及对应输出的表 |
| 逻辑等价 | logical equivalence ($\equiv$) | 两式在所有赋值下真值相同 |
| 重言式 | tautology | 所有赋值下都为真的命题（记作 $t$） |
| 矛盾式 | contradiction | 所有赋值下都为假的命题（记作 $c$） |
| 可满足性 | satisfiability | 判断是否存在赋值使公式为真；课件称为 CS 的核心难题之一 |
| 德摩根律 | De Morgan's laws | 把 NOT 推进括号并翻转 $\land,\lor$ 的两条等价式 |
| 析取范式 | disjunctive normal form (DNF) | 对每个真行造一个合取件，再用 OR 合并得到的公式 |
| 合取范式 | conjunctive normal form (CNF) | 对每个假行造一个析取件，再用 AND 合并得到的公式 |
| 条件句 / 蕴涵 | conditional statement / implication ($p\to q$) | 只在 $p$ 真 $q$ 假时为假的“如果…那么…” |
| 逆否命题 | contrapositive | $p\to q$ 的逆否是 $\neg q\to\neg p$，与之等价 |
| 双条件 | biconditional ($\leftrightarrow$) | 同真同假时为真的“当且仅当” |
| 充分条件 | sufficient condition | “if”后面的条件，有它结论就成立 |
| 必要条件 | necessary condition | “only if”后面的条件，结论成立必须有它 |
| 论证 | argument | 一组前提加一个结论构成的序列 |
| 有效论证 | valid argument | 前提全真时结论必真的论证 |
| 肯定前件 | modus ponens | 由 $p\to q$ 与 $p$ 推出 $q$ 的有效形式 |
| 否定后件 | modus tollens | 由 $p\to q$ 与 $\neg q$ 推出 $\neg p$ 的有效形式 |
| 反证法 | proof by contradiction | 由 $\neg p\to F$ 推出 $p$ 的有效形式 |

## 与其他章的联系

> **本章的地位**：命题逻辑是整门课的语法层——Ch03 在它上面加量词，Ch04–05 的证明是它加推理规则，后面每一条定理的逆否、反例、反证都从这里出发。

- → **Ch03 谓词逻辑与序关系**：谓词与量词只是把命题拆开；量词的否定规则（$\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$ 等）就是 De Morgan 律在谓词上的版本，三条序性质的证明是 $p\to q$ 的直接应用。
- → **Ch04 数学归纳法 / Ch05 递归定义与递推关系**：归纳证明的“设 $P(k)$ 真推出 $P(k+1)$ 真”就是一个蕴含；反证法依据 $\neg p\to F\therefore p$（Tut1 p.33），在 Ch04 的强归纳、Ch05 的递推与 Ch15 的良序中都反复出现。
- → **Ch06 整除、gcd 与素数**：If $x^2$ is even then $x$ is even 的证明就是改证逆否 If $x$ is odd then $x^2$ is odd（LN1 p.39）；反证法在“素数无穷”“$\sqrt2$ 无理”中再次出现（LN3 p.14–19）。
- → **Ch02 集合与 Ch07 模算术、Ch08–10 计数**：真值表法、“取假行写 CNF”的对偶思维在容斥原理（Ch02、Ch08）中变成“补集的交”；命题等价的化简规则在判断集合恒等式时同样适用。
- → **Ch11–14 图论**：定义一个性质（连通、二分、可着色）就是写一个带量词的命题；否证它靠一行反例（本章的“无效论证反例行”），证明它靠穷尽情形或构造。
- **题型大全**：[01 命题逻辑与真值表](/CSC3001-Discrete-Mathematics/final-01-propositional-logic) 只有 1 题 16 分（2025F Q1，考频 ★★☆☆☆），属“两小时能拿稳”的性价比章；但真值表、逆否、反证会在其余 14 章的证明里反复用到，不能因为只考 16 分就跳过。
