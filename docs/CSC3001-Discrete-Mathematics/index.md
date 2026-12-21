# CSC3001 · Discrete Mathematics

离散数学。

| 项目 | 内容 |
| --- | --- |
| 课程代码 | CSC3001 |
| 课程名称 | Discrete Mathematics（离散数学） |
| 讲义来源 | 基于 Prof. Lap Chi Lau（CUHK）的讲义，并参考 MIT 课程资源 |
| 参考教材 | Rosen, *Discrete Mathematics and Its Applications* (7th ed.) |
| 补充读物 | Levin, *Discrete Mathematics: An Open Introduction* |

## 本课程笔记

| 讲次 | 主题 | 对应课件 |
| --- | --- | --- |
| [LN0 绪论](/CSC3001-Discrete-Mathematics/ln0-introduction) | Introduction | LN0（共 12 页） |
| [LN1 命题逻辑](/CSC3001-Discrete-Mathematics/ln1-propositional-logic) | Propositional Logic | LN1（共 60 页） |
| [LN2.1 集合](/CSC3001-Discrete-Mathematics/ln2-1-sets) | Sets | LN2.1（共 32 页） |
| [LN2.2 一阶逻辑](/CSC3001-Discrete-Mathematics/ln2-2-first-order-logic) | First-order Logic | LN2.2（共 32 页） |
| [LN2.2 勘误与补漏](/CSC3001-Discrete-Mathematics/ln2-2-errata-and-addenda) | Errata and Addenda | LN2.2（共 32 页） |
| [LN3 证明方法](/CSC3001-Discrete-Mathematics/ln3-methods-of-proofs) | Methods of Proofs | LN3（共 24 页） |
| [LN4.1 数学归纳法 I](/CSC3001-Discrete-Mathematics/ln4-1-mathematical-induction-i) | Mathematical Induction I | LN4.1（共 42 页） |
| [LN4.2 数学归纳法 II](/CSC3001-Discrete-Mathematics/ln4-2-mathematical-induction-ii) | Mathematical Induction II | LN4.2（共 44 页） |
| [LN5 递归](/CSC3001-Discrete-Mathematics/ln5-recursion) | Recursion | LN5（共 62 页） |
| [LN6 最大公约数](/CSC3001-Discrete-Mathematics/ln6-greatest-common-divisors) | Greatest Common Divisors | LN6（共 43 页） |
| [LN7 模算术与中国剩余定理](/CSC3001-Discrete-Mathematics/ln7-modular-arithmetic-and-crt) | Modular Arithmetic and CRT | LN7（共 67 页） |
| [LN8 图论初步](/CSC3001-Discrete-Mathematics/ln8-introduction-to-graphs) | Introduction to Graphs | LN8（共 79 页） |
| [LN9 图匹配](/CSC3001-Discrete-Mathematics/ln9-graph-matching) | Graph Matching | LN9（共 72 页） |
| [LN10 图着色](/CSC3001-Discrete-Mathematics/ln10-graph-coloring) | Graph Coloring | LN10（共 75 页） |
| [LN11 组合证明](/CSC3001-Discrete-Mathematics/ln11-combinatorial-proofs) | Combinatorial Proofs | LN11（共 50 页） |
| [LN12 映射计数](/CSC3001-Discrete-Mathematics/ln12-counting-by-mapping) | Counting by Mapping | LN12（共 70 页） |
| [LN13 基数](/CSC3001-Discrete-Mathematics/ln13-cardinality) | Cardinality | LN13（共 11 页） |

::: tip 阅读顺序建议
LN0 是课程导览；LN1–LN2.2 是「逻辑与集合」一段（命题逻辑 → 一阶逻辑，附一篇 LN2.2 的勘误与补漏）；LN3 起进入证明方法，LN4.1–LN4.2 讲数学归纳法（含强归纳、良序原理与不变量法）；LN5 把归纳的同一套动作搬到「递归」上——先用它建立递推式（Fibonacci、Hanoi、归并排序、Catalan），再用生成函数与特征方程把递推式解成闭式；LN6 用一个具体问题（怎么算 gcd）把前面几件工具一次用满——欧几里得算法是递归，spc 存在与唯一分解用良序原理，水壶问题的不可能性用不变量法，最后落到算术基本定理。LN7 从 LN6 留下的商余定理进入模算术：同余类、逆元、费马与威尔逊、韩信点兵与中国剩余定理，并用十五数码把「不变量法」再用一次；LN8 转向图论：七桥问题、度与握手引理、同构、树、欧拉回路，证明套路仍是「取极值再矛盾」。按这个顺序读最顺。再往后，LN9–LN10 接着图论讲匹配与着色；LN11 回到计数，用二项式定理、容斥原理和鸽巢原理练「一物两数」的证明；LN12 转向映射计数；LN13 把“有多少”的问题推到无穷集合。
:::

## 期末题型大全

把七套历届期末卷（2021F、2022F、2022Sum、2023F、2023S、2024F、2025F）拆成 15 个课题、51 个题型。每个题型按「识别特征 → 原题 → 官方答案 → 解题步骤 → 答案复盘 → 易错点 → 变体」写；原题与官方答案保留英文原文，讲解用中文。另附总纲（章表、按卷索引、复习路线）与考前速查。

| 篇 | 主题 | 题型数 |
| --- | --- | --- |
| [00 总纲](/CSC3001-Discrete-Mathematics/final-00-overview) | 使用说明、考试信息、按卷索引、复习路线 | — |
| [01 命题逻辑与真值表](/CSC3001-Discrete-Mathematics/final-01-propositional-logic) | Propositional Logic and Truth Tables | 2 |
| [02 集合、幂集与容斥](/CSC3001-Discrete-Mathematics/final-02-sets-power-sets-inclusion-exclusion) | Sets, Power Sets and Inclusion–Exclusion | 2 |
| [03 谓词逻辑与序关系](/CSC3001-Discrete-Mathematics/final-03-predicate-logic-and-order-relations) | Predicate Logic and Order Relations | 2 |
| [04 数学归纳法](/CSC3001-Discrete-Mathematics/final-04-mathematical-induction) | Mathematical Induction | 6 |
| [05 递归定义与递推关系](/CSC3001-Discrete-Mathematics/final-05-recursive-definitions-and-recurrences) | Recursive Definitions and Recurrences | 3 |
| [06 整除、gcd 与素数](/CSC3001-Discrete-Mathematics/final-06-divisibility-gcd-and-primes) | Divisibility, GCD and Primes | 3 |
| [07 模算术与欧拉定理](/CSC3001-Discrete-Mathematics/final-07-modular-arithmetic-and-euler) | Modular Arithmetic and Euler's Theorem | 3 |
| [08 双计数与组合恒等式](/CSC3001-Discrete-Mathematics/final-08-double-counting-and-identities) | Double Counting and Combinatorial Identities | 5 |
| [09 星星棒、满射与鸽巢](/CSC3001-Discrete-Mathematics/final-09-stars-and-bars-surjections-pigeonhole) | Stars and Bars, Surjections and Pigeonhole | 4 |
| [10 牌型计数与对称性](/CSC3001-Discrete-Mathematics/final-10-poker-counting-and-symmetry) | Poker Counting and Symmetry | 3 |
| [11 图的基本概念与度序列](/CSC3001-Discrete-Mathematics/final-11-graph-basics-and-degree-sequences) | Graph Basics and Degree Sequences | 4 |
| [12 树与连通性](/CSC3001-Discrete-Mathematics/final-12-trees-and-connectivity) | Trees and Connectivity | 2 |
| [13 平面图与图着色](/CSC3001-Discrete-Mathematics/final-13-planar-graphs-and-colouring) | Planar Graphs and Colouring | 4 |
| [14 匹配与稳定匹配](/CSC3001-Discrete-Mathematics/final-14-matchings-and-stable-matchings) | Matchings and Stable Matchings | 5 |
| [15 基数与可数性](/CSC3001-Discrete-Mathematics/final-15-cardinality-and-countability) | Cardinality and Countability | 3 |
| [99 常用公式与结论速查](/CSC3001-Discrete-Mathematics/final-99-cheatsheet) | Formula Sheet | — |

::: tip 三条复习路线
**系统复习**：从 [00 总纲](/CSC3001-Discrete-Mathematics/final-00-overview) 的章表进入各章，按「一条通式 → 题型 → 步骤」顺序过。**按卷刷题**：用总纲的「按卷索引」从某套卷的 Q1 串到最后一题，练在卷面上识别题型。**考前两小时**：只看 [99 考前速查](/CSC3001-Discrete-Mathematics/final-99-cheatsheet)，把每章的「易错点」再扫一遍。
:::
