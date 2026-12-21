---
title: 03 谓词逻辑与序关系（精华笔记 · Predicate Logic and Order Relations）
---

# Ch03 复习笔记 · Predicates and Order Relations

> **来源**：LN2.2 *First-order Logic*（32 页，考点在 PDF p.4–28）· Tutorial 2 *Set Theory & First-Order Logic*（21 页，谓词逻辑部分为 Tut2 p.13–21）· [题型大全 03](/CSC3001-Discrete-Mathematics/final-03-predicate-logic-and-order-relations)（2021F Q6(a)(b)(c)，18 分，考频 ★★☆☆☆；(d) 4 分归第 15 章）。
> **删去**：命题逻辑为何不够的动机铺陈（LN2.2 p.2–3）、Wiles 证明费马大定理的史料（p.7）、杀毒软件的品牌段子（只留句子作例，p.14–15）、“两个孩子” 概率谜题与哥德尔不完备定理（p.30–32）。**保留**：谓词与论域、两种量词、四步翻译、广义 De Morgan 否定、量词顺序、四条量化推理规则，以及题型大全 03 的偏序三性质与良序最小元；LN2.2 未讲、题型大全 03 也未收的等价关系与划分、Hasse 图、极值元、唯一性量词 $\exists!$ 不写。
> `※` = 由课件或题型大全直接推出、但原文未明说的结论；页码均为 PDF 页：`LN2.2 p.15` 即抽取文本的 PAGE 15，`Tut2 p.11` 同理；`题型大全 03.1` 指题型编号，标 “题型大全 03.k；课件未展开” 的条目在 LN2.2 没有对应页。

**一句话主线**：谓词要论域才谈真假 → 量词定 “对所有 / 存在” → 否定翻量词、顺序定依赖 → 用三性质把绝对值谓词验成偏序。

## 0. 目录

| 模块 | 一句话内容 | 对应来源 |
|---|---|---|
| M1　谓词、论域与量词（Predicates, Domains and Quantifiers） | 代入才有真值；$\forall$ 是合取、$\exists$ 是析取；真值随论域变 | LN2.2 p.4–6；Tut2 p.13–14 |
| M2　把数学语句翻译成公式（Translating Statements into Formulas） | 四步法；全称配 $\to$、存在配 $\land$；三个定理模板 | LN2.2 p.7–9、p.21–22；Tut2 p.20 |
| M3　量词的否定（Negating Quantified Statements） | $\neg\forall\equiv\exists\neg$、$\neg\exists\equiv\forall\neg$；多层从左到右逐个翻 | LN2.2 p.11–12、p.20–22；Tut2 p.16、p.20 |
| M4　量词的顺序（Order of Quantifiers） | 见证能否依赖前面的 $\forall$；只能由 $\exists\forall$ 推出 $\forall\exists$ | LN2.2 p.14–19；Tut2 p.15 |
| M5　量化论证与推理规则（Quantified Arguments and Rules of Inference） | 有效性量遍论域；UI / UMP / UMT / UG；$\land$ 可分进 $\forall$，$\lor$ 不行 | LN2.2 p.24–28；Tut2 p.17–19 |
| M6　偏序与良序：三性质与最小元（Partial Orders and Well-Orders） | 自反、反对称、传递；2021F Q6 的绝对值谓词；良序最小元 | 题型大全 03.1–03.2（课件未展开） |
| 真题落点 | 题型大全本章的考法与模板 | 题型大全 03 |

---

## M1　谓词、论域与量词（Predicates, Domains and Quantifiers）

### 1.1　谓词与论域（Predicates and Domains）

- **一阶逻辑（first-order logic, FOL）**：在命题逻辑之上加谓词、论域与量词，用来表达带变量的陈述和对象之间的关系（LN2.2 p.2；Tut2 p.13）。
- 升级的理由：命题逻辑把每条陈述当不可拆的整体，写不出 “所有学生都及格” 或 “存在整数 $x$ 使 $x^2=4$”（LN2.2 p.3；Tut2 p.13）。
- **谓词（predicate）**：带变量的陈述，如 $P(x,y): x+2=y$；代入具体的值以后才变成有真值的命题（LN2.2 p.4）。
- 代入即算：$P(1,3)$ 为真（$1+2=3$），$P(1,4)$ 为假，所以 $\neg P(1,4)$ 为真（LN2.2 p.4）。
- **论域（domain）**：变量允许取值的集合，即所有可以代入变量的值的全体（LN2.2 p.4；Tut2 p.13）。
- 真值依赖论域：$\forall x\,(x^2\ge x)$ 在论域 $\mathbb{Z}$ 上为真，在 $\mathbb{R}$ 上为假（$x=0.5$ 时 $0.25<0.5$）（LN2.2 p.5）。
- 谓词逻辑把命题当特例：代完值的 $P(1,3)$ 就是 Ch01 的命题，不写明论域的 $P(x)$ 没有真值（※由 p.4 的代入规则与 Ch01 的命题定义推出）。

> **Quiz check**：论域取 $\mathbb{R}$ 时，$\forall x\,(x^2\ge x)$ 是真还是假？
> 答：假。取 $x=0.5$ 得 $0.25<0.5$，一个反例就推翻全称；同一个公式在论域 $\mathbb{Z}$ 上却为真（LN2.2 p.5）。

### 1.2　全称量词（Universal Quantifier）

- **全称量词（universal quantifier）** $\forall x$：读作 “for all $x$”，$\forall x\,P(x)$ 为真当且仅当论域中每个 $x$ 都使 $P(x)$ 为真（LN2.2 p.5；Tut2 p.14）。
- 无穷合取：$\forall x\in\mathbb{Z}^+,P(x)$ 就是 $P(1)\land P(2)\land P(3)\land\cdots$，写不完，但一个反例就能判假（LN2.2 p.5；Tut2 p.14）。
- 例：$\forall x\in\mathbb{Z}\ \forall y\in\mathbb{Z},\ x+y=y+x$（整数加法交换律）为真（LN2.2 p.5）。
- 例：勾股定理写成 “$\forall$ 直角三角形，$a^2+b^2=c^2$”（LN2.2 p.5）。

### 1.3　存在量词（Existential Quantifier）

- **存在量词（existential quantifier）** $\exists y$：读作 “there exists some $y$”，$\exists y\,P(y)$ 为真当且仅当论域中至少有一个值使 $P$ 为真（LN2.2 p.6；Tut2 p.14）。
- 无穷析取：$\exists y\in\mathbb{Z}^+,P(y)$ 就是 $P(1)\lor P(2)\lor P(3)\lor\cdots$，找到一个见证就够（LN2.2 p.6；Tut2 p.14）。
- 例：$\exists y\in\mathbb{Z}^+: y=y^2$ 为真（取 $y=1$）；$\exists x\in\mathbb{Z},\ x^2=9$ 为真（取 $x=3$ 或 $-3$）（LN2.2 p.6；Tut2 p.14）。
- 同一公式换论域会翻真值：对 $\forall x\exists y\,(x<y)$，LN2.2 p.6 的表给出：

| 论域 Domain | 真值 | 见证 / 反例 |
|---|---|---|
| 整数 $\mathbb{Z}$ | T | 每个 $x$ 取 $y=x+1$ |
| 正整数 $\mathbb{Z}^+$ | T | 每个 $x$ 取 $y=x+1$ |
| 负整数 $\mathbb{Z}^-$ | F | $x=-1$ 时没有更大的负整数 $y$ |
| 负实数 $\mathbb{R}^-$ | T | 每个 $x$ 取 $y=x/2$，仍为负且 $x<y$ |

- 两表对比：$\forall$ 找反例、$\exists$ 找见证；论域里找不到（或找一个不够）时真值随之翻转（※由 p.5–6 的展开式读出）。

> **Quiz check**：论域只有 $\{-1,-2,-3\}$ 时，$\forall x\exists y\,(x<y)$ 是真是假？
> 答：假。取 $x=-1$，论域中没有 $y>-1$，与 LN2.2 p.6 表里负整数 $\mathbb{Z}^-$ 一行同因。

---

## M2　把数学语句翻译成公式（Translating Statements into Formulas）

### 2.1　四步翻译法（Four-Step Translation）

- 四步：① 抓条件（conditions）；② 列变量（variables）；③ 定论域（domains）；④ 加量词并理顺量词顺序（add quantifiers and reconcile the order）（LN2.2 p.7）。
- 量词限定写法：成员的归属写进量词，如 $\forall n\in\mathbb{Z}^+$、$\exists p,q\in\mathbb{Z}$（LN2.2 p.8）。
- 条件写法：把 “不属于例外” 的条件取反后并进析取，如 $n\le2$、$n<6$、$\mathrm{odd}(n)$，整体仍是 $\forall$（LN2.2 p.7–8）。
- 翻译模板：全称配 $\to$，“所有 $A$ 都是 $B$” 写成 $\forall x\,(A(x)\to B(x))$；存在配 $\land$，“有的 $A$ 是 $B$” 写成 $\exists x\,(A(x)\land B(x))$（Tut2 p.20；※由 LN2.2 p.8–9 的实例归纳）。
- 为什么全称配 $\to$：$x$ 不是 $A$ 时前件假，蕴含自动为真，不会对非 $A$ 的对象作额外要求（Tut2 p.20）。
- 为什么存在配 $\land$：见证必须同时满足 “是 $A$” 和 “是 $B$”，用 $\to$ 会让任何非 $A$ 的元素都变成见证（※由蕴含真值表与 Tut2 p.20 的 CS 学生例对照）。
- 否定条件句时用 $\neg(p\to q)\equiv p\land\neg q$，这是 “所有 $A$ 都 $B$” 之否定的关键一步（Tut2 p.20）。

> **Quiz check**：设 $S(x)$：$x$ 是学生，$L(x)$：$x$ 喜欢逻辑。“有的学生喜欢逻辑” 用 $S,L$ 怎么写？
> 答：$\exists x\,(S(x)\land L(x))$。存在量词的见证必须既是学生又喜欢逻辑，所以用 $\land$（Tut2 p.20 的翻译原则）。

### 2.2　三个定理模板（Fermat, Goldbach, Prime）

- **费马大定理（Fermat's Last Theorem）**：$\forall a,b,c\in\mathbb{Z}^+,\ (n\le2)\lor(n\notin\mathbb{Z})\lor(a^n+b^n\ne c^n)$，把 “$n>2$ 且为整数” 的例外取反写进析取（LN2.2 p.7）。
- ※ 课件此式只对 $a,b,c$ 加了 $\forall$，$n$ 没有加量词（自由变元，约定为任意整数），照录不改写（LN2.2 p.7）。
- **哥德巴赫猜想（Goldbach's conjecture）**：$\forall n\in\mathbb{Z}^+,\ \mathrm{odd}(n)\lor(n<6)\lor\exists p,q\in\mathbb{Z}\,(\mathrm{prime}(p)\land\mathrm{prime}(q)\land p+q=n)$（LN2.2 p.8）。
- 读法：$\exists p,q$ 在 $\forall n$ 里面，表示每给一个 $n$ 都另找一对 $p,q$（LN2.2 p.8）。
- **素数谓词（prime）**：$(p>1)\land(p\in\mathbb{Z})\land\forall a,b\in\mathbb{Z}^+,\ (p\ne a\cdot b)\lor(a=1)\lor(a=p)$，即 “大于 1 的整数且没有非平凡因子分解”（LN2.2 p.9）。
- 写法套路：先声明 $\mathrm{prime},\mathrm{even},\mathrm{odd}$ 当现成谓词用，需要时再像上面那样展开成纯量词公式（LN2.2 p.8–9）。
- “有最小正整数”：$\exists s\in\mathbb{Z}^+\ \forall x\in\mathbb{Z}^+\ s\le x$，$\exists$ 在外、$\forall$ 在内（LN2.2 p.21）。
- “没有最小正实数”：$\forall r\in\mathbb{R}^+\ \exists x\in\mathbb{R}^+\ x<r$，即 “总有更小的正实数”（LN2.2 p.21）。
- “有无穷多个素数” 的两段式：$(\exists p\in\mathbb{Z},\mathrm{prime}(p))\land\forall p\in\mathbb{Z}^+\bigl(\neg\mathrm{prime}(p)\lor\exists q\in\mathbb{Z}\,(\mathrm{prime}(q)\land q>p)\bigr)$（LN2.2 p.22）。
- 也可借集合写：$\forall$ finite $S\subseteq\mathbb{N}\ \exists p:\mathrm{prime}(p)\land p\notin S$，即任何有限素数集都不包含全部素数（LN2.2 p.22）。
- 应用：把语句写成逻辑公式是逻辑编程与数据库查询的基础（LN2.2 p.22）。

> **Quiz check**：$p>1$ 已经写进公式，为什么还要 $\forall a,b$ 那句？
> 答：因为 “没有非平凡因子分解” 是对一切正整数对 $(a,b)$ 的断言：要么 $p\ne ab$，要么 $a=1$，要么 $a=p$；三者全假才说明 $p$ 是合数（LN2.2 p.9）。

---

## M3　量词的否定（Negating Quantified Statements）

### 3.1　广义 De Morgan 律（Generalized De Morgan's Laws）

- **量词否定律 1**：$\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$—— “并非所有人都喜欢足球” 就是 “存在一个人不喜欢足球”（LN2.2 p.11；Tut2 p.16）。
- **量词否定律 2**：$\neg\exists x\,P(x)\equiv\forall x\,\neg P(x)$—— “不存在会飞的植物” 就是 “所有植物都不会飞”（LN2.2 p.12；Tut2 p.16）。
- 小论域证明：$\neg\forall x\,P(x)\equiv\neg(P(1)\land P(2)\land P(3))\equiv\neg P(1)\lor\neg P(2)\lor\neg P(3)\equiv\exists x\,\neg P(x)$（LN2.2 p.11）。
- 同一个思路对任意可数论域都成立：$\forall$ 展开成合取、$\exists$ 展开成析取，再用 Ch01 的 De Morgan 律逐项翻（LN2.2 p.11–12）。
- 口诀：否定穿过量词，$\forall$ 与 $\exists$ 互换，最内层谓词取反（※由 p.11–12 两条等价式读出的操作规则）。
- 常见混淆：$\neg\forall x\,P(x)$ 是 $\exists x\,\neg P(x)$，不是 $\forall x\,\neg P(x)$；后者是 “所有人都不……”，强得多（※由 p.11 的等价式对照）。

> **Quiz check**：“所有人都喜欢足球” 的否定，能不能写成 $\forall x\,\neg L(x)$？
> 答：不能。正确式是 $\exists x\,\neg L(x)$（并非人人喜欢 = 有人不喜欢）；$\forall x\,\neg L(x)$ 是 “所有人都不喜欢”，不是原句的否定（LN2.2 p.11；Tut2 p.16）。

### 3.2　多量词的否定（Negating Multiple Quantifiers）

- 逐步翻：$\neg(\exists P\,\forall V,\mathrm{kill}(P,V))\equiv\forall P\,\neg(\forall V,\mathrm{kill}(P,V))\equiv\forall P\,\exists V\,\neg\mathrm{kill}(P,V)$（LN2.2 p.20）。
- 读法：“存在一个软件能杀所有病毒” 的否定是 “对每个软件，都有某个病毒它杀不掉”（LN2.2 p.20）。
- 总规则：从左到右每个量词换极性（$\forall\leftrightarrow\exists$）、最内层谓词取反，量词的相对次序保持不变（※由 p.20 的两步推导归纳）。
- 条件句版本：$\neg\forall s\,(\mathrm{CS}(s)\to P(s,d))\equiv\exists s\,\neg(\mathrm{CS}(s)\to P(s,d))\equiv\exists s\,(\mathrm{CS}(s)\land\neg P(s,d))$（Tut2 p.20）。

| 原句 | 公式 | 否定 |
|---|---|---|
| 所有人都喜欢足球 | $\forall x\,L(x)$ | $\exists x\,\neg L(x)$ |
| 有植物会飞 | $\exists x\,F(x)$ | $\forall x\,\neg F(x)$ |
| 有软件杀所有病毒 | $\exists P\,\forall V\,K(P,V)$ | $\forall P\,\exists V\,\neg K(P,V)$ |
| 每个 CS 学生都过了离散数学 | $\forall s\,(\mathrm{CS}(s)\to P(s,d))$ | $\exists s\,(\mathrm{CS}(s)\land\neg P(s,d))$ |

- 最后一行读法：“每个 CS 学生都过” 的否定是 “存在一个 CS 学生没过”，而不是 “所有 CS 学生都没过”（Tut2 p.20）。
- “没有最小正实数” 的否定链：$\neg\exists s\in\mathbb{R}^+\forall r\in\mathbb{R}^+\ s\le r\equiv\forall s\in\mathbb{R}^+\exists r\in\mathbb{R}^+\ r<s$（LN2.2 p.21）。
- “没有最大素数”：$\forall p\in\mathbb{Z}^+,\neg\mathrm{prime}(p)\lor\exists q\in\mathbb{Z}\,(\mathrm{prime}(q)\land q>p)$，对每个数 $p$ 要么不是素数、要么有更大的素数 $q$（LN2.2 p.22）。

> **Quiz check**：写出 $\neg\forall x\exists y\,(x<y)$ 在整数论域上的等价式。
> 答：$\exists x\forall y\,\neg(x<y)$，即 $\exists x\forall y\,(x\ge y)$；$\forall$ 变 $\exists$、$\exists$ 变 $\forall$，最内层取反，次序不变（LN2.2 p.20 的规则）。

---

## M4　量词的顺序（Order of Quantifiers）

### 4.1　$\forall\exists$ 与 $\exists\forall$（Dependence on Order）

- 依赖规则：$\forall x\exists y\,P(x,y)$ 的 $y$ 可以随 $x$ 变（每个 $x$ 各找一个）；$\exists y\forall x\,P(x,y)$ 要同一个 $y$ 对所有 $x$ 都成立（LN2.2 p.14–15；Tut2 p.15）。
- 杀毒软件一：$\forall V\exists P\,\mathrm{kill}(P,V)$ 是 “每个病毒都有某个软件能杀它”，不同病毒可以配不同软件（LN2.2 p.14）。
- 杀毒软件二：$\exists P\forall V\,\mathrm{kill}(P,V)$ 是 “存在一个软件能杀所有病毒”，一个软件包打天下，强得多（LN2.2 p.15）。
- 爱情句：$\forall x\exists y\,L(x,y)$ = 每个人都爱某个人；$\exists y\forall x\,L(x,y)$ = 有一个人被所有人爱（Tut2 p.15）。
- 强弱方向：$\exists x\forall y\,P(x,y)\Rightarrow\forall y\exists x\,P(x,y)$ 恒真；反过来不成立（LN2.2 p.18；Tut2 p.15）。
- 为什么这个方向成立：前者有同一个见证 $x^*$ 对所有 $y$ 有效，那么对任意 $y$ 取 $x=x^*$ 就满足后者（※由 p.18 的 “Fact” 与 p.14–15 的依赖说明推出）。
- 反向的反例：论域 $\mathbb{Z}$，$P(x,y): x<y$；$\forall x\exists y\,x<y$ 真（取 $y=x+1$），但 $\exists y\forall x\,x<y$ 假（没有最大的整数）（※由 p.6 的论域表与 p.18 的方向推出）。
- 同量词可交换：$\forall x\forall y\,P(x,y)\equiv\forall y\forall x\,P(x,y)$，$\exists x\exists y\,P(x,y)\equiv\exists y\exists x\,P(x,y)$（LN2.2 p.19；Tut2 p.15）。
- $\forall$ 与 $\exists$ 相邻时不可换：换了就改变见证的依赖关系（LN2.2 p.19；Tut2 p.15）。

> **Quiz check**：$\exists x\forall y\,P(x,y)$ 与 $\forall y\exists x\,P(x,y)$ 哪个强？
> 答：前者强，$\exists\forall\Rightarrow\forall\exists$；反过来不成立，如论域 $\mathbb{Z}$、$P(x,y):x<y$ 时 $\forall x\exists y$ 真而 $\exists y\forall x$ 假（LN2.2 p.18）。

### 4.2　6×6 数组（Array Example）

- 表 $A$ 是 6×6 的 0/1 数组；$\forall$ 列 $y\,\exists$ 行 $x: A[x,y]=1$ 表示每列至少有一个 1，各列可以挑不同的行（LN2.2 p.16）。
- $\exists$ 行 $x\,\forall$ 列 $y: A[x,y]=1$ 表示存在一整行全是 1（LN2.2 p.18）。
- 两者不等价：p.16 的表各列都有 1，却没有全 1 的行，只满足第一个命题（LN2.2 p.16–18）。
- 单向蕴含：全 1 的那一行本身就是每列的见证，所以第二个命题 $\Rightarrow$ 第一个（LN2.2 p.18）。
- 判定口诀：$\forall\exists$ 允许 “每列各挑一行”，$\exists\forall$ 要求 “同一行通吃”（※由 p.16–18 两个表的对比读出）。

> **Quiz check**：若 6×6 表满足 $\exists$ 行 $x\,\forall$ 列 $y: A[x,y]=1$，它是否一定满足 $\forall$ 列 $y\,\exists$ 行 $x: A[x,y]=1$？反过来呢？
> 答：一定；反过来不一定。全 1 行给每列提供同一个见证，而 p.16 的表每列都有 1 却无全 1 行（LN2.2 p.16–18）。

---

## M5　量化论证与推理规则（Quantified Arguments and Rules of Inference）

### 5.1　谓词演算的有效性（Predicate Calculus Validity）

- **量化论证（quantified argument）** 有效：只要假设（前提）全真，结论就必真；判定标准与 Ch01 相同，只是现在要经得起任意论域和任意谓词（LN2.2 p.24；Tut2 p.17）。
- 一阶重言式：不论 $x,y,z$ 的论域是什么、$P,Q$ 是什么谓词都为真的公式，如 $\forall z\,[Q(z)\land P(z)]\to[\forall x\,Q(x)\land\forall y\,P(y)]$（LN2.2 p.24）。
- 与 Ch01 对照：命题重言式 $(A\to B)\lor(B\to A)$ 只看 $A,B$ 的真值；一阶重言式还要量遍论域与谓词解释（LN2.2 p.24）。
- 证有效：对任意论域与谓词，由前提真推出结论真（p.28 的范例）；证无效：找一组论域加谓词，使前提真而结论假（p.27 的范例）（LN2.2 p.27–28）。

### 5.2　四条量化推理规则（Rules of Inference）

- **全称实例化（universal instantiation, UI）**：$\forall x\,P(x)\ \therefore\ P(a)$，把全称命题用在具体元素 $a$ 上（LN2.2 p.25；Tut2 p.18）。
- **全称肯定前件（universal modus ponens, UMP）**：$\forall x\,(P(x)\to Q(x))$ 与 $P(a)$，$\therefore Q(a)$（LN2.2 p.25；Tut2 p.18）。
- **全称否定后件（universal modus tollens, UMT）**：$\forall x\,(P(x)\to Q(x))$ 与 $\neg Q(a)$，$\therefore \neg P(a)$（LN2.2 p.25；Tut2 p.18）。
- **全称推广（universal generalization, UG）**：由 $A\to R(c)$ 得 $A\to\forall x\,R(x)$，条件是 $c$ 与 $A$ 无关（$c$ is independent of $A$）（LN2.2 p.26；Tut2 p.18）。
- UG 的直觉：$c$ 是任取的 “变量”，能对任意 $c$ 证出 $R(c)$，就能对论域中所有值断言 $\forall x\,R(x)$（LN2.2 p.26）。
- UG 的边界：$c$ 若出现在前提 $A$ 里就不能推广；而且全称结论往往难证，后面才用数学归纳法（LN2.2 p.26）。
- 例（Socrates）：$\forall x\,(H(x)\to M(x))$，$H(\text{Socrates})$；对 Socrates 用 UI 得 $H(\text{Socrates})\to M(\text{Socrates})$，再用 Ch01 的 MP 得 $M(\text{Socrates})$（Tut2 p.19）。

| 规则 Rule | 形式 | 识别 |
|---|---|---|
| UI 全称实例化 | $\forall x\,P(x)\ \therefore\ P(a)$ | 全称用在具体 $a$ |
| UMP 全称肯定前件 | $\forall x\,(P(x)\to Q(x)),\ P(a)\ \therefore\ Q(a)$ | 先 UI 再 MP |
| UMT 全称否定后件 | $\forall x\,(P(x)\to Q(x)),\ \neg Q(a)\ \therefore\ \neg P(a)$ | 先 UI 再 MT |
| UG 全称推广 | $A\to R(c)\ \therefore\ A\to\forall x\,R(x)$ | $c$ 任取且与 $A$ 无关 |

> **Quiz check**：“所有素数都大于 1；$7$ 是素数；所以 $7>1$。” 用了哪两条规则？
> 答：UMP（或先 UI 再用 MP）：由 $\forall x\,(\mathrm{prime}(x)\to x>1)$ 与 $\mathrm{prime}(7)$ 得 $7>1$（LN2.2 p.25；Tut2 p.18）。

### 5.3　规则有效性的两个范例（A Valid and an Invalid Rule）

- 有效规则（$\land$ 可分配进 $\forall$）：$\forall z\in D\,[Q(z)\land P(z)]\Rightarrow\forall x\in D\,Q(x)\land\forall y\in D\,P(y)$（LN2.2 p.24、p.28）。
- 证明：设前提真；任取 $c\in D$，UI 得 $Q(c)\land P(c)$，故 $Q(c)$；$c$ 任意，由 UG 得 $\forall x\,Q(x)$；同法得 $\forall y\,P(y)$，合取即结论（LN2.2 p.28）。
- 无效规则（$\lor$ 不能分配进 $\forall$）：$\forall z\,[Q(z)\lor P(z)]\Rightarrow\forall x\,Q(x)\lor\forall y\,P(y)$ 不成立（LN2.2 p.27）。
- 反例：论域 $\mathbb{Z}$，$Q(z)$：$z$ 偶，$P(z)$：$z$ 奇；每个整数非偶即奇，前提真，但 “所有整数是偶数” 假且 “所有整数是奇数” 假，结论假（LN2.2 p.27）。
- 为什么 $\land$ 行而 $\lor$ 不行：$\land$ 给每个 $z$ 同时提供 $Q$ 和 $P$ 两份证据，$\lor$ 只保证每个 $z$ 至少占一边，哪边能全局成立可能随 $z$ 变（※由 p.27–28 的对照读出）。

> **Quiz check**：为什么 $\forall z\,[Q(z)\land P(z)]$ 能推出 $\forall x\,Q(x)\land\forall y\,P(y)$，而把 $\land$ 换成 $\lor$ 就不行？
> 答：$\land$ 为每个 $z$ 同时给出 $Q$ 与 $P$ 的证据，任取 $c$ 即可分别用 UG；$\lor$ 只给 “一边成立”，哪边成立可随 $z$ 变，奇偶反例即推翻（LN2.2 p.27–28）。

---

## M6　偏序与良序：三性质与最小元（Partial Orders and Well-Orders）

### 6.1　二元关系与偏序（Binary Relations and Partial Orders）

- **二元关系（binary relation）** on $A$：$R\subseteq A\times A$，写 $R(x,y)$ 或 $x\,R\,y$；题干给一个谓词 $P(x,y)$ 就是给一个关系（题型大全 03.1；课件未展开）。
- **自反性（reflexivity）**：对一切 $x\in A$，$R(x,x)$ 为真——2021F Q6(a) 的 “Show that $P(x,x)$ is true”（题型大全 03.1；课件未展开）。
- **反对称性（antisymmetry）**：若 $R(x,y)$ 且 $R(y,x)$，则 $x=y$；它与自反性合起来就是 “$x=y\iff R(x,y)\land R(y,x)$” 的完整双向（题型大全 03.1；课件未展开）。
- **传递性（transitivity）**：若 $R(x,y)$ 且 $R(y,z)$，则 $R(x,z)$——2021F Q6(c) 的 “$P(x,y)\land P(y,z)$ implies $P(x,z)$”（题型大全 03.1；课件未展开）。
- **偏序（partial order）**：同时满足自反、反对称、传递的关系；三条全过才能叫偏序（题型大全 03.1；课件未展开）。
- **全序（total order）**：偏序且任意两元素可比，即对一切 $x,y$ 有 $R(x,y)\lor R(y,x)$（题型大全 03.1；课件未展开）。
- **严格序（strict order）**：反自反（irreflexive）加传递，如 $x<y$；它不满足自反，不能叫偏序（题型大全 03.1；课件未展开）。
- **非对称（asymmetry）**：$R(x,y)\Rightarrow\neg R(y,x)$，连 $R(x,x)$ 都不允许；反对称只禁止两个不同元素互相可达（题型大全 03.1；课件未展开）。
- **反例法（counterexample）**：要证 “不是偏序”，挑一条公理，给一组具体元素让它失败即可（题型大全 03.1；课件未展开）。

| 性质 Property | 判定式 | 2021F Q6 的 $P$ 上成立？ |
|---|---|---|
| 自反 Reflexive | $\forall x,\ R(x,x)$ | 真：$\lvert x\rvert<\lvert x\rvert$ 假，但 $\lvert x\rvert=\lvert x\rvert\land x\le x$ 真 |
| 反对称 Antisymmetric | $R(x,y)\land R(y,x)\Rightarrow x=y$ | 真：两向得 $\lvert x\rvert\le\lvert y\rvert\le\lvert x\rvert$，夹逼后代回 |
| 传递 Transitive | $R(x,y)\land R(y,z)\Rightarrow R(x,z)$ | 真：分 “有一步严格小” 与 “两步都取等” |
| 全序 Total | $\forall x,y,\ R(x,y)\lor R(y,x)$ | 真：先比 $\lvert x\rvert,\lvert y\rvert$，相等再比 $x,y$ |

（表内三性质的验证均据题型大全 03.1；课件未展开。）

### 6.2　2021F Q6：绝对值谓词（The Absolute-Value Predicate）

- 题干：对 $x,y\in\mathbb{Z}$，$P(x,y)=(\lvert x\rvert<\lvert y\rvert)\lor(\lvert x\rvert=\lvert y\rvert\land x\le y)$；三小问各 6 分，共 18 分（题型大全 03.1）。
- (a) 自反把 $y$ 换成 $x$：$P(x,x)=F\lor(T\land T)=T$；不能因第一项假就判 $P$ 假（题型大全 03.1）。
- (b) 充分方向（$\Rightarrow$）：设 $x=y$；由 (a) 得 $P(x,y)$ 与 $P(y,x)$ 都真，合取真（题型大全 03.1）。
- (b) 必要方向（$\Leftarrow$）：设 $P(x,y)\land P(y,x)$；由 $P(x,y)$ 得 $\lvert x\rvert\le\lvert y\rvert$，由 $P(y,x)$ 得 $\lvert y\rvert\le\lvert x\rvert$，夹逼出 $\lvert x\rvert=\lvert y\rvert$（题型大全 03.1）。
- 夹逼后代回：$\lvert x\rvert=\lvert y\rvert$ 使第一项为假，$P(x,y)$ 只能靠第二项，得 $x\le y$；同理 $P(y,x)$ 得 $y\le x$，故 $x=y$（题型大全 03.1）。
- (c) 传递先取不等式：设 $P(x,y)\land P(y,z)$，每个 $P$ 都给出 $\le$：$\lvert x\rvert\le\lvert y\rvert$、$\lvert y\rvert\le\lvert z\rvert$，故 $\lvert x\rvert\le\lvert z\rvert$（题型大全 03.1）。
- 情形一（至少一步严格）：若 $\lvert x\rvert<\lvert y\rvert$ 或 $\lvert y\rvert<\lvert z\rvert$，则 $\lvert x\rvert<\lvert z\rvert$，$P(x,z)$ 第一项为真（题型大全 03.1）。
- 情形二（两步都不严格）：由 $P(x,y)\land P(y,z)$ 得 $\lvert x\rvert=\lvert y\rvert$、$x\le y$、$\lvert y\rvert=\lvert z\rvert$、$y\le z$，故 $\lvert x\rvert=\lvert z\rvert$ 且 $x\le z$，$P(x,z)$ 第二项为真（题型大全 03.1）。
- 收尾：三性质成立，$P$ 是偏序；进一步它还是全序，任意 $x,y$ 先比绝对值、相等再比大小，至少一个方向成立（题型大全 03.1）。
- 口诀：自反代 $x$，反对称拆两边夹逼，传递分 “严格小 / 全相等”（题型大全 03.1）。

> **Quiz check**：在 $P$ 下，$B=\{3,-3\}$ 的最小元是谁？为什么不是 $3$？
> 答：$-3$。两者绝对值同为 $3$，平局由第二项 $x\le y$ 打破，$P(-3,3)$ 为真而 $P(3,-3)$ 为假（题型大全 03.1、03.2）。

### 6.3　反例与非偏序（Counterexamples and Non-Orders）

- 非偏序反例：$x\preceq y\iff x\le y+1$ 在 $\mathbb{Z}$ 上，$1\preceq0$（$1\le1$）且 $0\preceq-1$（$0\le0$），但 $1\not\preceq-1$（$1\le0$ 假），传递性失败（※题型大全 03.1 变体的反例修正；课件未展开）。
- 同一关系连反对称也违反：$0\preceq1$ 且 $1\preceq0$，但 $0\ne1$（※同上）。
- 去掉平局项的陷阱：$\lvert x\rvert\le\lvert y\rvert$ 自反且传递，但 $\lvert1\rvert\le\lvert-1\rvert$ 与 $\lvert-1\rvert\le\lvert1\rvert$ 同时成立而 $1\ne-1$，反对称失败；Q6 的第二项 $x\le y$ 正是用来破这个平局的（※题型大全 03.1）。
- 子集关系：$(\mathcal{P}(S),\subseteq)$ 是偏序，不是全序；$S=\{1,2\}$ 时 $\{1\}$ 与 $\{2\}$ 互不包含（题型大全 03.1；课件未展开）。
- 整除关系：$a\preceq b\iff a\mid b$ 在 $\mathbb{Z}^+$ 上是偏序、不是全序，$2\nmid3$ 且 $3\nmid2$（题型大全 03.1；课件未展开）。
- 字典序（lexicographic order）：先比第一关键字、相等再比第二关键字；$P$ 就是 “先比绝对值、再比大小” 的字典序（题型大全 03.1；课件未展开）。
- 严格序变体：$x\prec y\iff\lvert x\rvert<\lvert y\rvert\lor(\lvert x\rvert=\lvert y\rvert\land x<y)$ 反自反且传递，但不能叫偏序（题型大全 03.1；课件未展开）。

### 6.4　良序与最小元（Well-Orders and Least Elements）

- **良序（well-order）**：全序且每个非空子集都有最小元（least element）（题型大全 03.2；课件未展开）。
- **良序原理（well-ordering principle, WOP）**：$\mathbb{Z}_{\ge0}$ 的每个非空子集都有最小元（题型大全 03.2）。
- 良序原理只管 $\mathbb{Z}_{\ge0}$：对非空 $B\subseteq\mathbb{Z}$，先对 $\{\lvert y\rvert: y\in B\}\subseteq\mathbb{Z}_{\ge0}$ 用 WOP 得最小绝对值 $m$，不能对 $\mathbb{Z}$ 直接引用（题型大全 03.2；课件未展开）。
- 候选至多两个：$\lvert y\rvert=m$ 的整数只有 $m$ 与 $-m$；若两个都在 $B$ 中，取负的 $x^*=-m$，用 $x\le y$ 的平局规则打破平局（题型大全 03.2）。
- 验证最小性：任取 $y\in B$；$m<\lvert y\rvert$ 时 $P(x^*,y)$ 第一项真，$m=\lvert y\rvert$ 时 $y=\pm m$ 且 $x^*=-m\le y$，第二项真（题型大全 03.2）。
- 唯一性：若 $x_1^*,x_2^*$ 都最小，则 $P(x_1^*,x_2^*)$ 与 $P(x_2^*,x_1^*)$ 都真，由 03.1(b) 得 $x_1^*=x_2^*$，不必重算（题型大全 03.2）。
- $\mathbb{Q}$ 的版本（2021F Q6(d)，4 分，归 Ch15）：不能直接找最小绝对值；官方构造双射 $f:\mathbb{Q}\to\mathbb{Z}$，令 $R(x,y)=P(f(x),f(y))$，把 $\mathbb{Z}$ 的良序搬到 $\mathbb{Q}$ 上（题型大全 03.2、15.3）。
- 反例：通常序下 $(0,1)\cap\mathbb{Q}$ 无最小元——任取 $q\in(0,1)$，$q/2$ 更小且仍在其中；$\mathbb{Z}$ 本身在通常序下也无最小元（题型大全 03.2；课件未展开）。
- 区分：最小元必须属于集合本身；$(0,1)$ 有下确界 $0$ 但 $0\notin(0,1)$，所以不是最小元（题型大全 03.2；课件未展开）。
- ※ 资料中没有唯一性量词记号 $\exists!$；“唯一” 只是对最小元性质的文字要求（题型大全 03.2）。

> **Quiz check**：为什么说 “每个非空子集 $B\subseteq\mathbb{Z}$ 有 $P$-最小元” 不能直接套良序原理？
> 答：WOP 只保证 $\mathbb{Z}_{\ge0}$ 的非空子集有最小元；必须先把 $B$ 映射到绝对值集合 $\{\lvert y\rvert:y\in B\}$，再回 $B$ 里挑元素并处理 $\pm m$ 的平局（题型大全 03.2）。

---

## 真题落点：题型大全 03

> **考频**：★★☆☆☆（7 套卷只出了 1 次，且只考 “证明三条性质”；但它仍是第 15 章等势与良序的入口）。2021F Q6(a)(b)(c) 共 1 题 18 分（p5），(d) 4 分归第 15 章。

| 题型 | 真题 | 分 | 识别特征 | 考场上写什么 |
|---|---|---|---|---|
| 03.1 证明绝对值谓词是偏序 | 2021F Q6(a)(b)(c) | 18（各 6） | 给显式谓词 $P(x,y)$，分问自反、反对称、传递 | 代值；夹逼；分严格小 / 全相等 |
| 03.2 良序原理与最小元 | 2021F Q6(d)（归 Ch15） | 4 | 问 $\mathbb{Q}$ 上能否造带最小元的谓词 $R$ | 最小绝对值 + 取负破平局；双射指 15.3 |

**最短作答模板（03.1）**

1. 抄定义：写下 $P(x,y)=(\lvert x\rvert<\lvert y\rvert)\lor(\lvert x\rvert=\lvert y\rvert\land x\le y)$，后面每步回到它。
2. (a) 自反：代 $y=x$，$P(x,x)=F\lor(T\land T)=T$，结论句 `Hence P(x,x) is true for all x`。
3. (b) 反对称：两个方向分开写——$x=y$ 由 (a) 两次代值得合取真；反之由合取真得 $\lvert x\rvert\le\lvert y\rvert$ 与 $\lvert y\rvert\le\lvert x\rvert$，夹逼 $\lvert x\rvert=\lvert y\rvert$，代回第二项得 $y\le x$ 与 $x\le y$，故 $x=y$。
4. (c) 传递：先写 $\lvert x\rvert\le\lvert y\rvert\le\lvert z\rvert$；情形一，有一步严格小 $\Rightarrow\lvert x\rvert<\lvert z\rvert$，第一项真；情形二，两步都取等 $\Rightarrow$ 全相等且 $x\le y\le z$，第二项真；两句都落到 $P(x,z)$。
5. 收尾：`P is reflexive, antisymmetric and transitive, so P is a partial order.`；若问全序再补 “任意两元素可比”。

**最短作答模板（03.2）**

1. 对非空 $B\subseteq\mathbb{Z}$，令 $S=\{\lvert y\rvert:y\in B\}$，由 WOP 取 $m=\min S$。
2. 在 $B$ 中取绝对值 $m$ 的元素；平局至多 $m$ 与 $-m$ 两个，取负的 $x^*=-m$。
3. 对任意 $y\in B$：$m<\lvert y\rvert$ 时第一项真；$m=\lvert y\rvert$ 时 $y=\pm m$ 且 $x^*\le y$，第二项真。
4. 唯一性：两个最小元互相满足 $P$，由 03.1(b) 得相等。
5. $\mathbb{Q}$ 的版本：构造双射 $f:\mathbb{Q}\to\mathbb{Z}$，$R(x,y)=P(f(x),f(y))$，细节在 Ch15 题型 15.3。

**官答里最值得抄的一句 / 最该避的坑**

- 官答原句（b）：`If P(x,y) and P(y,x) is true, then |x| ≤ |y| by P(x,y) and |y| ≤ |x| by P(y,x). Then |x| = |y|.`——夹逼出等号才允许代回第二项（题型大全 03.1）。
- 官答原句（c）：`If |x|<|y| or |y|<|z| then |x|<|z|, which implies P(x,z).`——严格情形一句带过；剩下 “none … hold” 的情形必须补完整（题型大全 03.1）。
- 官答原句（03.2）：`We choose x* as an element with the smallest absolute value, whose existence is guaranteed by the well-ordering principle. If there is a tie, ... choose the negative one.`——最小绝对值 + 取负破平局（题型大全 03.2）。
- 最该避的坑：从 $P(x,y)$ 直接写 $x\le y$——只有 $\lvert x\rvert=\lvert y\rvert$ 时才成立；$x=3,y=-5$ 时 $P(3,-5)$ 真但 $3\le-5$ 假（题型大全 03.1 易错点 3）。

---

## 公式卡

| 概念 Concept | 公式 Formula | 什么时候用 When |
|---|---|---|
| 谓词 Predicate | $P(x_1,\dots,x_n)$：代入值后成命题 | 把带变量的陈述写成模板 |
| 全称量词 Universal quantifier | $\forall x\in D\,P(x)\equiv\bigwedge_{a\in D}P(a)$ | “对所有”；一个反例即假 |
| 存在量词 Existential quantifier | $\exists x\in D\,P(x)\equiv\bigvee_{a\in D}P(a)$ | “存在”；一个见证即真 |
| 量词否定（全称） | $\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$ | 否定 “所有人都……” |
| 量词否定（存在） | $\neg\exists x\,P(x)\equiv\forall x\,\neg P(x)$ | 否定 “存在……” |
| 多量词否定 | $\neg\forall x\exists y\,P\equiv\exists x\forall y\,\neg P$ | 逐个翻极性，最内层取反 |
| 量词顺序（有效方向） | $\exists x\forall y\,P(x,y)\Rightarrow\forall y\exists x\,P(x,y)$ | 比较两个公式的强弱 |
| 同量词交换 | $\forall x\forall y\,P\equiv\forall y\forall x\,P$；$\exists x\exists y\,P\equiv\exists y\exists x\,P$ | 同名量词可换序 |
| 全称翻译模板 | $\forall x\,(A(x)\to B(x))$ | “所有 $A$ 都是 $B$” |
| 存在翻译模板 | $\exists x\,(A(x)\land B(x))$ | “有的 $A$ 是 $B$” |
| 条件句否定 | $\neg(p\to q)\equiv p\land\neg q$ | 否定 “所有 $A$ 都 $B$” 时的内层 |
| UI 全称实例化 | $\forall x\,P(x)\ \therefore\ P(a)$ | 全称用在具体元素 |
| UMP 全称肯定前件 | $\forall x\,(P(x)\to Q(x)),\ P(a)\ \therefore\ Q(a)$ | 全称蕴含 + 前件成立 |
| UMT 全称否定后件 | $\forall x\,(P(x)\to Q(x)),\ \neg Q(a)\ \therefore\ \neg P(a)$ | 全称蕴含 + 后件不成立 |
| UG 全称推广 | $A\to R(c)\ \therefore\ A\to\forall x\,R(x)$ | $c$ 任取且与 $A$ 无关 |
| 有效规则（$\land$ 分配） | $\forall z\,[Q(z)\land P(z)]\Rightarrow\forall x\,Q(x)\land\forall y\,P(y)$ | 合取可拆进两个 $\forall$ |
| 无效规则（$\lor$ 分配） | $\forall z\,[Q(z)\lor P(z)]\not\Rightarrow\forall x\,Q(x)\lor\forall y\,P(y)$ | 反例：论域 $\mathbb{Z}$，$Q$ 偶 $P$ 奇 |
| 自反 Reflexive | $\forall x\in A\,R(x,x)$ | 偏序第 1 条 |
| 反对称 Antisymmetric | $R(x,y)\land R(y,x)\Rightarrow x=y$ | 偏序第 2 条 |
| 传递 Transitive | $R(x,y)\land R(y,z)\Rightarrow R(x,z)$ | 偏序第 3 条 |
| 偏序 Partial order | 自反 + 反对称 + 传递 | 验证三性质后收尾 |
| 全序 Total order | 偏序 + $\forall x,y\,(R(x,y)\lor R(y,x))$ | 任意两元素可比 |
| 严格序 Strict order | 反自反 + 传递 | 如 $<$，不叫偏序 |
| 良序原理 WOP | $\mathbb{Z}_{\ge0}$ 的每个非空子集有最小元 | $\mathbb{Z}$ 上先取绝对值 |

## 答题三步

> ① **先定论域与量词前缀**：写下论域 $D$ 与公式的量词顺序，判断每个 $\exists$ 的见证能否随前面的 $\forall$ 变；翻译题按 “条件 → 变量 → 论域 → 量词” 四步落笔（LN2.2 p.7；Tut2 p.15）。
> ② **否定与等价只动规则，不靠语感**：否定从最外层量词开始逐个换极性、最内层谓词取反，条件句用 $\neg(p\to q)\equiv p\land\neg q$；判有效性时有效逐步写规则名，无效给 “论域 + 谓词” 反例（LN2.2 p.20、p.27；Tut2 p.16、p.20）。
> ③ **序关系逐条验证再收尾**：自反代 $y=x$；反对称分两个方向、夹逼后回代；传递分 “严格小 / 全相等”；问良序就再加最小绝对值、取负破平局与唯一性一句（题型大全 03.1、03.2）。

| 题目问法 | 第一步 | 最后一句 |
|---|---|---|
| Translate … into a formula | 圈条件、列变量、定论域 | 检查全称配 $\to$、存在配 $\land$ |
| Negate … / express the negation | 从最外层量词开始翻 | 量词极性全翻、最内层谓词取反 |
| Is the rule / argument valid? | 有效想规则，无效找论域与谓词 | 有效写规则依据；无效写前提真结论假 |
| Show $R$ is a partial order | 抄定义，逐条做三性质 | 三性质成立，所以 $R$ 是偏序 |

## 练习

**练习 1**　设论域为全体学生，$CS(s)$：$s$ 是计算机系学生，$P(s)$：$s$ 通过了离散数学。“并非每个计算机系学生都通过了离散数学” 等价于：
A. $\exists s\,(CS(s)\land\neg P(s))$　B. $\forall s\,(CS(s)\to\neg P(s))$　C. $\exists s\,(CS(s)\to\neg P(s))$　D. $\forall s\,(\neg CS(s)\land P(s))$

> **答案：A**。原句是 $\neg\forall s\,(CS(s)\to P(s))$，翻量词得 $\exists s\,\neg(CS(s)\to P(s))$，再用 $\neg(p\to q)\equiv p\land\neg q$ 得 $\exists s\,(CS(s)\land\neg P(s))$（Tut2 p.20）。B 是 “所有 CS 学生都没过”，强于否定；C 在 “存在非 CS 学生” 时就会为真（蕴含前件假），不与否定等价；D 与原句无关。
> **常见错法**：把否定只放进结论，写成 $\forall s\,(CS(s)\to\neg P(s))$，选了 B；否定全称要先翻成 $\exists$，再否定整个蕴含。

**练习 2**　设论域 $D=\{1,2,3\}$，$P(x,y)$：$x+y=4$。下列命题中为真的是：
A. $\exists x\forall y\,P(x,y)$　B. $\forall x\exists y\,P(x,y)$　C. $\forall x\forall y\,P(x,y)$　D. $\exists x\forall y\,\neg P(x,y)$

> **答案：B**。对 $x=1,2,3$ 分别取 $y=3,2,1$，每个 $x$ 都找到 $y$，故 B 真（LN2.2 p.14–15 的依赖规则）。A 假：没有任何一个 $x$ 与 $y=1,2,3$ 的和全是 4；C 假：$P(1,1)$ 为假；D 假：每个 $x$ 都有 $y=4-x\in D$ 使 $P$ 真，所以没有 $x$ 能让 $\forall y\,\neg P(x,y)$ 成立。
> **常见错法**：把 $\forall x\exists y$ 读成 “存在同一个 $y$ 对所有 $x$”，于是误选 A 或判 B 假；$y$ 可以随 $x$ 变正是顺序的关键。

**练习 3**　下列关系在指定集合上**不是**偏序（partial order）的是：
A. 子集关系 $\subseteq$ 在 $\mathcal{P}(\{1,2\})$ 上　B. 整除关系 $a\mid b$ 在 $\mathbb{Z}^+$ 上　C. $\lvert x\rvert\le\lvert y\rvert$ 在 $\mathbb{Z}$ 上　D. 通常的 $\le$ 在 $\mathbb{Z}$ 上

> **答案：C**。$1$ 与 $-1$：$\lvert1\rvert\le\lvert-1\rvert$ 且 $\lvert-1\rvert\le\lvert1\rvert$，但 $1\ne-1$，反对称失败（题型大全 03.1 的三性质逐条查）。A 的 $\subseteq$ 自反、传递，互相包含推出相等所以反对称；B 的整除在正整数上自反（$a\mid a$）、反对称（$a\mid b,b\mid a\Rightarrow a=b$）、传递；D 是通常的全序。
> **常见错法**：看到 $\lvert x\rvert\le\lvert y\rvert$ 自反又传递就以为它是偏序，漏查反对称；$\pm1$ 就是最小反例。

**练习 4**　在 $\mathbb{Z}$ 上定义 $P(x,y)\iff\lvert x\rvert<\lvert y\rvert\lor(\lvert x\rvert=\lvert y\rvert\land x\le y)$。集合 $B=\{-3,-2,2,3\}$ 在 $P$ 下的最小元（least element）是：
A. $-3$　B. $-2$　C. $2$　D. 不存在

> **答案：B**。四个元素的绝对值是 $3,2,2,3$，最小绝对值 $2$ 的候选为 $-2$ 与 $2$；平局取负者 $-2$。逐项验 $P(-2,y)$：对 $-3$ 有 $2<3$；对 $2$ 有 $\lvert-2\rvert=\lvert2\rvert$ 且 $-2\le2$；对 $3$ 有 $2<3$——全真（题型大全 03.2）。A 是通常序 $\le$ 下的最小元，不是 $P$ 下的；C 忘了平局要取负；D 错在有平局仍可由第二项打破。
> **常见错法**：用通常的 $\le$ 选 $-3$；或以为 “$\pm2$ 并列” 就没有最小元——Q6 的第二个合取项 $x\le y$ 就是专治平局的。

## 六个坑

1. **脱离论域判真值**：同一个 $\forall x\,(x^2\ge x)$ 在 $\mathbb{Z}$ 真、在 $\mathbb{R}$ 假；动笔先写论域，再用反例或见证说话（LN2.2 p.5）。
2. **全称配 $\to$、存在配 $\land$ 写反**：“所有 A 都 B” 写成 $\land$ 会把非 A 的元素也拉进来，“有的 A 是 B” 用 $\to$ 会让非 A 的元素自动成为见证；按 Tut2 p.20 的两个模板检查。
3. **否定不翻量词或只翻一半**：$\neg\forall x\,P(x)$ 是 $\exists x\,\neg P(x)$，不是 $\forall x\,\neg P(x)$；多层否定从左到右逐个换极性，最内层谓词取反（LN2.2 p.11、p.20）。
4. **把 $\forall x\exists y$ 与 $\exists x\forall y$ 当等价**：前者见证可随 $x$ 变，后者要同一个见证；只能由 $\exists\forall$ 推出 $\forall\exists$，反向给反例（LN2.2 p.18；Tut2 p.15）。
5. **从 $P(x,y)$ 直接得 $x\le y$，或反对称只证一个方向**：只有 $\lvert x\rvert=\lvert y\rvert$ 时才有 $x\le y$；先夹逼绝对值再代回，iff 的两个方向都写（题型大全 03.1）。
6. **传递漏掉 “两步都相等”，或对 $\mathbb{Z}$ 直接用良序原理**：分情形要穷尽（严格小 / 全相等）；WOP 只管 $\mathbb{Z}_{\ge0}$，$\mathbb{Z}$ 上先取绝对值、$\mathbb{Q}$ 上要双射（题型大全 03.1、03.2）。

## 术语对照 Glossary

| 中文 | English | 一句话定义 |
|---|---|---|
| 一阶逻辑 | first-order logic (FOL) | 在命题逻辑上加谓词、论域与量词的逻辑 |
| 谓词 | predicate | 带变量的陈述模板，代入论域中的值后才成为有真值的命题 |
| 论域 | domain | 变量允许取值的集合，决定量化命题的真值 |
| 全称量词 | universal quantifier ($\forall$) | 论域中每个值都使 $P$ 为真时才真的量词 |
| 存在量词 | existential quantifier ($\exists$) | 论域中至少有一个值使 $P$ 为真时就真的量词 |
| 广义德摩根律 | generalized De Morgan's law | $\neg\forall xP(x)\equiv\exists x\neg P(x)$ 与 $\neg\exists xP(x)\equiv\forall x\neg P(x)$ |
| 量词顺序 | order of quantifiers | 相邻的 $\forall$ 与 $\exists$ 不可交换，决定见证能否依赖前面的变量 |
| 全称实例化 | universal instantiation (UI) | 由 $\forall xP(x)$ 推出 $P(a)$ |
| 全称肯定前件 | universal modus ponens (UMP) | 由 $\forall x(P(x)\to Q(x))$ 与 $P(a)$ 推出 $Q(a)$ |
| 全称否定后件 | universal modus tollens (UMT) | 由 $\forall x(P(x)\to Q(x))$ 与 $\neg Q(a)$ 推出 $\neg P(a)$ |
| 全称推广 | universal generalization (UG) | 由 $A\to R(c)$（$c$ 与 $A$ 无关）推出 $A\to\forall xR(x)$ |
| 量化论证 | quantified argument | 含量词的前提与结论；前提全真则结论必真时有效 |
| 二元关系 | binary relation | $A$ 上的关系是 $A\times A$ 的子集，写 $R(x,y)$ 或 $xRy$ |
| 自反性 | reflexivity | 对一切 $x$ 都有 $R(x,x)$ |
| 反对称性 | antisymmetry | $R(x,y)$ 与 $R(y,x)$ 同时成立时必有 $x=y$ |
| 非对称 | asymmetry | $R(x,y)$ 推出非 $R(y,x)$，连 $R(x,x)$ 都不允许 |
| 传递性 | transitivity | $R(x,y)$ 且 $R(y,z)$ 推出 $R(x,z)$ |
| 偏序 | partial order | 同时自反、反对称、传递的关系 |
| 全序 | total order | 偏序且任意两元素可比，即 $R(x,y)\lor R(y,x)$ |
| 严格序 | strict order | 反自反且传递的关系，如通常的 $<$ |
| 良序 | well-order | 全序且每个非空子集都有最小元 |
| 良序原理 | well-ordering principle (WOP) | $\mathbb{Z}_{\ge0}$ 的每个非空子集都有最小元 |
| 字典序 | lexicographic order | 先比第一关键字、相等再比第二关键字的序 |
| 反例 | counterexample | 使全称命题为假的一组具体对象，判非偏序只需一个 |

## 与其他章的联系

> **本章的地位**：谓词逻辑把 Ch01 的真值升级为 “对论域一切取值” 的量化命题，M6 的偏序三性质又是 Ch15 良序与等势的语言入口；虽然真题只考 18 分，但后续每一条 “对所有 $n$” 的证明都靠这里立规矩。

- → **Ch01 命题逻辑**：量词否定就是 De Morgan 律的合取 / 析取版本，$\forall$ 读成无穷 $\land$、$\exists$ 读成无穷 $\lor$（LN2.2 p.11–12）；UMP、UMT 是先 UI 再用 Ch01 的 MP、MT（LN2.2 p.25）。
- → **Ch02 集合**：谓词 $P(x)$ 的外延是 $\{x\in D: P(x)\}$，论域就是全集；Tut2 同一份讲义先用集合语言（Tut2 p.3–12）再用量词（Tut2 p.13–21）。
- → **Ch04 数学归纳法**：UG 要求 $c$ 任取且与前提无关，对无穷论域往往难做，LN2.2 p.26 明说因此要引入数学归纳法。
- → **Ch15 基数与可数性**：2021F Q6(d) 用双射 $f:\mathbb{Q}\to\mathbb{Z}$ 把 $P$ 搬到 $\mathbb{Q}$ 上造良序，正是题型大全 15.3 的模板（题型大全 03.2、15.3）。
- → **Ch06 整除 / Ch02 幂集**：整除 $a\mid b$ 与子集 $\subseteq$ 都是 “偏序非全序” 的标准例子（题型大全 03.1 变体），与偏序的定义互相呼应。
- **题型大全**：[03 谓词逻辑与序关系](/CSC3001-Discrete-Mathematics/final-03-predicate-logic-and-order-relations) 共 1 题 18 分（2021F Q6(a)(b)(c)，考频 ★★☆☆☆），另有 03.2 的 Q6(d)（4 分）归 Ch15；本章在真题中的定位是 “给显式谓词验证偏序三性质” 的 18 分固定大题，性价比极高。
