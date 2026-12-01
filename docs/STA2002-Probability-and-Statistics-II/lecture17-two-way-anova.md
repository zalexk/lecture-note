---
title: Lecture 17 双因素方差分析（Two-way ANOVA）
---

# STA2002 概率与统计 II · 第 17 讲笔记
## Two-way ANOVA（双因素方差分析：两个因素的影响怎么拆、有交互怎么办）

> 授课：Zhenxing Guo、Ka Wai Tseng（香港中文大学（深圳）数据科学学院，2026 年 11 月）
> 教材：Hogg, Tanis & Zimmerman (2015) *Probability and Statistical Inference*, 9th ed., Pearson
> 对应教材章节：**§9.4 Two-Way Analysis of Variance**（讲义第 2 页写 "Suggested reading: Chapter 9.4 of the textbook"；我在教材目录核对过：第 9 章 More Tests 的第 4 节正是 Two-Way Analysis of Variance，书页 453–461，其后 9.5* 从书页 462 开始）。教材这一节与讲义**共用同两道例题**：Example 9.4-1（3 车 × 4 种汽油，Table 9.4-2 就是讲义第 24 页的数据表）与"数字加法"实验（Table 9.4-5/6/7 对应讲义第 37–39 页的表），SS、$F$ 与 $p$ 值逐格一致。教材另有一样讲义没有的东西：**§9.4 末尾的练习 9.4-1 起**（9.4-1 正是拿例 1 的数据测 $H_A:\alpha_1=\alpha_2=\alpha_3=0$，练习 9.4-2 的脚注还给了加法模型的一句直观，见 §2）。
> 材料构成：讲义 `Lecture17 - Two-way ANOVA.pdf`（**42 页**），笔记内容**完全基于课件（PDF）整理**，本讲没有收到板书，全文没有 `【板书 NN】` 标记；凡属我补充、推导或复算的部分，一律用 alert 或文末诚实备注的 D 编号标出。
> **组织方式**：正文按讲义页序（p1 → p42）撰写，**页码没有错位**（42 页、页脚 1/42…42/42 一一对应）。每格一个观测的模型占 p4–23（其中 p14–22 整整九页在验证同一件事：$SS(A)$、$SS(E)$ 不含 $\beta_j$），交互模型占 p27–42，两道例题分别在 p24–26 与 p37–41。
> **数值核验**：例 1（3 车 × 4 汽油）的全部数字我从原始数据复算过：三个行均值（29、26、26）、四个列均值（25、26、29、28）、总均值 27、四个 SS（24、30、4、58）、三个 MS（12、10、2/3）、两个 $F$（18、15）、临界值 $F_{0.01}(3,6)=9.78$（精确 9.7795），以及讲义只给成 0.003 的两个 $p$ 值（精确 0.00292 与 0.00340）。例 2（108 人加法）讲义没给原始数据，SS 无法从 cell means 复算，但三个 $F$、三个 $p$ 值、四个自由度与总均值 12.9215 都核上了；例 1 的 $F_{0.01}(2,6)=10.92$、例 2 的各档临界值与"显著性解读表"是讲义没有、我补的（见文末 D 表）。发现一处课件数值笔误（第 39 页 MS(A) 与第 41 页 $f_A$ 的 48.669，应为 48.678 与 2.885，就近改正文并标 ⚠️）。

---

## 0. 本讲地图（先说清楚这一讲在干什么）

*这一节回答：第 16 讲已经能一次比较 $m$ 个均值了，为什么还要"两个因素"；两个因素的影响怎么各测各的；"每格一个观测"和"每格多个观测"两种设计差在哪里；以及"有交互"为什么会让整个检验顺序变掉。*

**三遍阅读路线。** 42 页里真正的新东西只有两件：把单因素的 $SS(T)$ 拆成 $SS(A)+SS(B)$（p4–23），以及为交互再添一块 $SS(AB)$（p27–42）。公式最密的 p14–22 全在验证同一个性质，第一遍可以只读它的结论表。

| 遍次 | 读哪里 | 读完应该能 |
| --- | --- | --- |
| 第一遍（主线） | §1–§4（模型与分解）→ §8–§9（ANOVA 表与例 1）→ §10–§13（交互模型与三个检验）→ §14–§16（含交互 ANOVA 表与例 2） | 拿到两因素数据，填出 ANOVA 表、算出 $F_A$/$F_B$（每格多个观测再加 $F_{AB}$）、按"先交互后主效应"的顺序下结论 |
| 第二遍（深化） | §5–§7（三个 $\chi^2$、$k=3$ 定理、"SS 不含另一因子参数"的逐项验证） | 解释自由度为什么是 $a-1$、$b-1$、$(a-1)(b-1)$、$ab(c-1)$；解释为什么测 $H_A$ 时不需要 $H_B$ 为真 |
| 第三遍（考前） | §17（小结）→ §18–§19 | 记住检验顺序、两个"必补"结论（§4 与 §13 的 alert）、易错点 |

**与第 16 讲的关系一句话：本讲是单因素 ANOVA 的"两因素版"**——把一个因子的 $m$ 个水平摆成 $a\times b$ 的格子，$SS(T)$ 换成 $SS(A)+SS(B)$，组内的 $SS(E)$ 后来多了一个室友 $SS(AB)$；检验逻辑、ANOVA 表、右尾拒绝域全部照搬。

| | 第 16 讲（单因素） | 本讲（两因素，每格 1 观测） | 本讲（两因素，每格 $c$ 观测） |
| --- | --- | --- | --- |
| 模型 | $X_{ij}=\mu_i+\varepsilon_{ij}$ | $X_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij}$ | $X_{ijk}=\mu+\alpha_i+\beta_j+\gamma_{ij}+\varepsilon_{ijk}$ |
| 因子水平数 | $m$ | $a$（行）与 $b$（列） | 同左 |
| 组均值 | $\bar X_{i\cdot}$（$n_i$ 个观测平均） | $\bar X_{i\cdot}$（$b$ 个）、$\bar X_{\cdot j}$（$a$ 个） | $\bar X_{ij\cdot}$（$c$ 个）、$\bar X_{i\cdot\cdot}$（$bc$ 个）等 |
| 分解 | $SS(TO)=SS(T)+SS(E)$ | $SS(TO)=SS(A)+SS(B)+SS(E)$ | $SS(TO)=SS(A)+SS(B)+SS(AB)+SS(E)$ |
| 主效应检验 | $F=\frac{MS(T)}{MS(E)}$，$df=(m-1,\,n-m)$ | $F_A$、$F_B$，分母 $df=(a-1)(b-1)$ | $F_A$、$F_B$，分母 $df=ab(c-1)$ |
| 新增检验 | —— | —— | $F_{AB}$，且必须**先测**它 |
| 二次型定理 | $k=2$ | $k=3$ | $k=3$ |

| PDF 页 | 页脚号 | 内容 | 本笔记 | 配图 |
| --- | --- | --- | --- | --- |
| 第 1 页 | 1/42 | 封面 | —— | — |
| 第 2–3 页 | 2/42–3/42 | Introduction：两因素动机与教材指向 | §1 | — |
| 第 4–6 页 | 4/42–6/42 | 每格一个观测：单元、加法模型、约束、$H_A$ 与 $H_B$ | §2 | — |
| 第 7 页 | 7/42 | 行均值、列均值、总均值的分布 | §3 | — |
| 第 8 页 | 8/42 | $SS(TO)=SS(A)+SS(B)+SS(E)$ | §4 | — |
| 第 9–10 页 | 9/42–10/42 | Student 定理给出 $SS(TO)$、$SS(A)$、$SS(B)$ 的 $\chi^2$ | §5.1–§5.2 | — |
| 第 11 页 | 11/42 | 二次型定理（$k=3$）：$SS(E)$ 的分布与相互独立 | §5.3 | — |
| 第 12–13 页 | 12/42–13/42 | $F_A$、$F_B$ 与决策规则 | §6 | — |
| 第 14–22 页 | 14/42–22/42 | $SS(A)$、$SS(E)$ 不依赖 $\beta_j$（逐项代数验证） | §7 | — |
| 第 23 页 | 23/42 | ANOVA 表（每格 1 观测） | §8 | — |
| 第 24–26 页 | 24/42–26/42 | 例 1：3 车 × 4 种汽油 | §9 | 图 1 |
| 第 27–28 页 | 27/42–28/42 | 交互动机与含交互模型（$c>1$） | §10 | 图 2 |
| 第 29 页 | 29/42 | 格/行/列/总均值记号（三个点） | §11 | — |
| 第 30 页 | 30/42 | 四路分解 $SS(TO)=SS(A)+SS(B)+SS(AB)+SS(E)$ | §11 | — |
| 第 31–32 页 | 31/42–32/42 | 四块 SS 的分布与独立性 | §12 | — |
| 第 33–35 页 | 33/42–35/42 | $F_{AB}$、$F_A$、$F_B$ 与检验顺序 | §13 | 流程图 |
| 第 36 页 | 36/42 | ANOVA 表（每格 $c$ 观测） | §14 | — |
| 第 37–39 页 | 37/42–39/42 | 例 2：108 人数字加法实验 | §15 | 图 3 |
| 第 40–41 页 | 40/42–41/42 | 例 2 在各显著性水平下的结论 | §16 | — |
| 第 42 页 | 42/42 | Summary：假设、三个假设检验、顺序 | §17 | — |
| — | — | 速查表、核心直觉、术语对照、诚实备注 | §18–§21 | — |

### 0.1 一句话概括本讲的结构

> [!IMPORTANT]
> **把"全部观测偏离总均值有多远"拆成三块：行均值偏离总均值（$SS(A)$）、列均值偏离总均值（$SS(B)$）、行与列都扣掉之后剩下的残差（$SS(E)$）——然后看"想测的那一块"相对 $SS(E)$ 是不是太大。** 写成公式（每格 1 观测）：
> $$SS(TO)=\sum_{i=1}^{a}\sum_{j=1}^{b}(X_{ij}-\bar X_{\cdot\cdot})^2=\underbrace{b\sum_{i=1}^{a}(\bar X_{i\cdot}-\bar X_{\cdot\cdot})^2}_{SS(A)}+\underbrace{a\sum_{j=1}^{b}(\bar X_{\cdot j}-\bar X_{\cdot\cdot})^2}_{SS(B)}+\underbrace{\sum_{i=1}^{a}\sum_{j=1}^{b}(X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot})^2}_{SS(E)},$$
> 两个检验统计量长得一模一样，都是"自己的均方除以 $MS(E)$"：
> $$F_A=\frac{SS(A)/(a-1)}{SS(E)/[(a-1)(b-1)]}\overset{H_A}{\sim}F\bigl(a-1,\,(a-1)(b-1)\bigr),\qquad F_B=\frac{SS(B)/(b-1)}{SS(E)/[(a-1)(b-1)]}\overset{H_B}{\sim}F\bigl(b-1,\,(a-1)(b-1)\bigr).$$
> 每格 $c>1$ 个观测时，残差里能再剥出一块交互 $SS(AB)$，$SS(E)$ 只剩格内变异，分母自由度变成 $ab(c-1)$，并新增第三个检验 $F_{AB}=MS(AB)/MS(E)$——**顺序是先测 $H_{AB}$，保留才轮到 $H_A$、$H_B$**。与第 16 讲完全同构的一点：分母 $SS(E)/\sigma^2$ 的 $\chi^2$ 分布**不依赖任何假设**，分子只在各自的 $H$ 下"应该小"，所以三个 $F$ 全部右尾拒绝。

### 0.2 与往讲接口（这张表是我整理的，讲义没有画）

| 往讲留下的线 | 本讲在哪里接上 |
| --- | --- |
| 第 16 讲：单因素 ANOVA，$SS(TO)=SS(T)+SS(E)$、$F=MS(T)/MS(E)$ | 本讲的 $SS(A)$ 就是"把 $b$ 个行均值当成一组数据做单因素 ANOVA 的 $SS(T)$"——§5.2 的推导与第 16 讲第 6 页逐字同型，只是每组只含 1 个行均值；$SS(B)$ 对称 |
| 第 16 讲 §9：二次型定理（$k=2$ 版） | 同一条定理被原文重述（第 11 页，标题 "Revisit the Theorem"），取 $k=3$：三个 $\chi^2$ 前件加一个非负的 $SS(E)$，换出独立性与自由度相减（§5.3） |
| 第 16 讲："Under $H_0$" 只管分子，$SS(E)$ 分母无条件合法 | 本讲同样：$SS(E)$ 只是误差 $\varepsilon_{ij}$ 的函数（§7 会逐项算给你看），$\chi^2((a-1)(b-1))$ 无条件成立（§5.3 的 NOTE） |
| 第 16 讲速查表"$m=2$ 时 $F=t^2$" | 本讲例 2 的因子 A 恰好 $a=2$：$F(1,\nu)=t^2$ 的恒等关系还在（$F_A=2.885$ 等价于 $t=\sqrt{2.885}=1.699$，$df=102$） |
| 第 16 讲：结论措辞的边界（"至少一对不等"，不是"全都不同"） | 本讲每个 $F$ 检验照用；交互进入后还多一层：拒绝 $H_{AB}$ 之后主效应问题本身失效（§13） |

### 0.3 来源标注约定

- 无标记 → 讲义原文或对讲义的直接展开；
- alert → 我补充、推导或复算的内容，标题写明它属于哪一类（补充 / 技巧 / 重要 / 课件笔误 / 注意）；内容较短的补充不占提示框，直接以 **补充：** 开头的段落呈现。两类都会在文末诚实备注的 D 编号里逐条列出；
- 蓝色 `> 原文` 引用块 → 讲义（或教材）原话，英文照抄，便于对照。

---

## 1. 为什么这一讲要两个因素（讲义第 2–3 页）

讲义第 2–3 页原文：

> In this lecture, other problems in the analysis of variance will be investigated, and we would consider the two-factor case. Actually, it can be extended to three-factor and other cases.
> Consider a situation in which it is desirable to investigate the effects of two factors that influence an outcome of an experiment. For example
> The type of car and the grade of gasoline used might change the number of miles per gallon.
> The teaching methods (lecture, discussion, computer assisted, television, etc.) and the difficulty levels of study content might influence a student's score on a standard test.

先钉住两个词，后面每一页都用：

- **因子**（factor）是实验者主动设定、想研究它影响的分类变量。第 16 讲只有一个因子（比如"车的位置"）；本讲有**两个**，比如"车型"与"汽油牌号"。
- **水平**（level）是因子的一个取值。因子 A 取 $a$ 个水平、因子 B 取 $b$ 个水平。

两个因子的所有水平组合**交叉**摆开：因子 A 的第 $i$ 个水平配因子 B 的第 $j$ 个水平，得到一个**单元**（cell），共 $ab$ 个。同一个实验 outcome 在每个单元上测一次（或多次），就得到一张 $a$ 行 $b$ 列的数据表——本讲两道例题的原始形态都是这张表。

教材在同样的动机后面多了一句话，值得抄下来：

> If the number of miles per gallon is not affected by the grade of gasoline, we would no doubt use the least expensive grade.

（教材 §9.4 开头）这正是"测列效应"的现实意义：若汽油牌号真的不影响油耗，那就买最便宜的。

两句提醒，免得把本讲学窄：

1. **两因素不是"做两次单因素"。** 同一批 $ab$ 个观测要同时服务两个检验——这正是后面必须把 $SS$ 拆得干干净净、并验证"每一块对另一个因子的参数视而不见"（§7）的原因。
2. "it can be extended to three-factor and other cases"：三因子及更多因子的推广是教材 §9.5* 的内容，本讲不展开（§21"不够"第 8 条）。

---

## 2. 每格一个观测：模型与两个零假设（讲义第 4–6 页）

**设定（第 4–5 页）。** 两个因子，一个 $a$ 个水平、一个 $b$ 个水平，$ab$ 个单元摆成 $a$ 行 $b$ 列，每个单元取**一个**观测，第 $i$ 行第 $j$ 列的记作 $X_{ij}$。假设

$$X_{ij}\sim N(\mu_{ij},\,\sigma^2),\qquad i=1,\ldots,a,\ j=1,\ldots,b,$$

且这 $ab$ 个随机变量相互独立（方差 $\sigma^2$ 全相同）。再假设均值有一个**可加结构**：

$$\mu_{ij}=\mu+\alpha_i+\beta_j,$$

其中 $\alpha_i$ 是第 $i$ 行的**行效应**（row effect，行 $i$ 相对总水平的偏离），满足 $\sum_{i=1}^{a}\alpha_i=0$；$\beta_j$ 是第 $j$ 列的**列效应**（column effect），满足 $\sum_{j=1}^{b}\beta_j=0$；$\mu$ 是总水平。

把均值改写成"均值 + 误差"的形式（本讲第 14 页引入，与上式等价），后面 §7 的验证全靠它：

$$X_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij},\qquad \varepsilon_{ij}\overset{\text{i.i.d.}}{\sim}N(0,\sigma^2).$$

**两个零假设（第 6 页）。** "没有行效应"与"没有列效应"分别写成

$$H_A:\ \alpha_1=\alpha_2=\cdots=\alpha_a=0,\qquad H_B:\ \beta_1=\beta_2=\cdots=\beta_b=0.$$

"无行效应"与"全 0"为什么等价？一句简短的论证（第 6 页）：$H_A$ 之下所有 $\alpha_i$ 相同，而约束 $\sum\alpha_i=0$ 逼着这个共同的值等于零——所以"都相等"与"全为零"在约束下等价。

> [!NOTE] 补充：约束 $\sum\alpha_i=0$、$\sum\beta_j=0$ 在钉什么
> 没有约束时，$\mu_{ij}=\mu+\alpha_i+\beta_j$ 的分解**不唯一**：把 $\mu$ 加 1、所有 $\alpha_i$ 减 1，$\mu_{ij}$ 一个没变。约束的作用是把分解钉成唯一的一套，顺带把"无行效应"钉死成"全 0"——若"无行效应"只要求 $\alpha_1=\cdots=\alpha_a$（都等于某个 $\alpha$），约束立刻给出 $a\alpha=0$，即 $\alpha=0$。这与第 16 讲把 $H_0$ 写成 $\mu_1=\cdots=\mu_m=\mu$（$\mu$ 未指定）是同一招。$\gamma_{ij}$（§10）将来也受两条同样的约束，原因相同。

教材练习 9.4-2 的脚注给过加法模型一个好记的直观：在一行（列）的每个数上**加同一个常数**就得到另一行（列）。换句话说，加法模型里"行的形状"彼此平行——这句直观将在 §10 的交互处失效。

---

## 3. 行均值、列均值、总均值的分布（讲义第 7 页）

三个记号与三条分布（本讲通篇的地基）：

$$\bar X_{i\cdot}:=\frac{1}{b}\sum_{j=1}^{b}X_{ij}\sim N\Bigl(\mu+\alpha_i,\ \frac{\sigma^2}{b}\Bigr),\qquad \bar X_{\cdot j}:=\frac{1}{a}\sum_{i=1}^{a}X_{ij}\sim N\Bigl(\mu+\beta_j,\ \frac{\sigma^2}{a}\Bigr),$$

$$\bar X_{\cdot\cdot}:=\frac{1}{ab}\sum_{i=1}^{a}\sum_{j=1}^{b}X_{ij}\sim N\Bigl(\mu,\ \frac{\sigma^2}{ab}\Bigr).$$

逐条读：

- $\bar X_{i\cdot}$ 把同一行的 $b$ 个观测平均。期望里 $\beta_j$ 消失，因为 $\frac{1}{b}\sum_{j}\beta_j=0$；方差从 $\sigma^2$ 缩成 $\sigma^2/b$，因为平均了 $b$ 个独立观测。
- $\bar X_{\cdot j}$ 对称：期望 $\mu+\beta_j$，方差 $\sigma^2/a$。
- $\bar X_{\cdot\cdot}$ 全平均：$\alpha_i$ 与 $\beta_j$ 的和都为零，期望回到 $\mu$，方差 $\sigma^2/(ab)$。

> [!NOTE] 补充：这三条分布无条件成立
> 推导里只用了"$\sum\alpha_i=0$、$\sum\beta_j=0$"这两条**约束**，没有用到 $H_A$ 或 $H_B$ 是否为真。行均值里根本不含 $\beta_j$、列均值里根本不含 $\alpha_i$——这一点现在只是"期望算出来如此"，§7 会把整条 $\bar X_{i\cdot}-\bar X_{\cdot\cdot}$ 逐项摆开给你看。它是"$F_A$ 的分布不需要 $H_B$ 为真"的源头。

顺带记一个不要犯的错：**行均值与列均值不独立**（它们共享同一批 $X_{ij}$，$\operatorname{Cov}(\bar X_{i\cdot},\bar X_{\cdot j})=\sigma^2/(ab)$）。后面 §5.3 的独立性不是"均值独立"给的，是二次型定理给的。

---

## 4. 把总平方和一分为三（讲义第 8 页）

总平方和被一行恒等式拆成三块（第 8 页）。每个 $X_{ij}-\bar X_{\cdot\cdot}$ 被写成三项之和——"残差 + 行偏离 + 列偏离"：

$$SS(TO)=\sum_{i=1}^{a}\sum_{j=1}^{b}(X_{ij}-\bar X_{\cdot\cdot})^2=\sum_{i=1}^{a}\sum_{j=1}^{b}\Bigl[(X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot})+(\bar X_{i\cdot}-\bar X_{\cdot\cdot})+(\bar X_{\cdot j}-\bar X_{\cdot\cdot})\Bigr]^2$$

$$=\underbrace{b\sum_{i=1}^{a}(\bar X_{i\cdot}-\bar X_{\cdot\cdot})^2}_{SS(A)\text{：行间}}+\underbrace{a\sum_{j=1}^{b}(\bar X_{\cdot j}-\bar X_{\cdot\cdot})^2}_{SS(B)\text{：列间}}+\underbrace{\sum_{i=1}^{a}\sum_{j=1}^{b}(X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot})^2}_{SS(E)\text{：误差/残差}}.$$

三个名字（讲义原文）：$SS(A)$ 是因子 A 各水平之间的 SS（行间），$SS(B)$ 是因子 B 各水平之间的 SS（列间），$SS(E)$ 是误差或残差平方和。注意 $SS(A)$、$SS(B)$ 前面的系数 $b$、$a$：行均值离总均值差 1 个单位，意味着它下面 $b$ 个观测每个都被带偏 1 个单位，所以行效应按 $b$ 倍计权。

**交叉项为什么消失。** 记残差 $r_{ij}=X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot}$。直接求和可验：每一行的残差之和为零（$\sum_j r_{ij}=b\bar X_{i\cdot}-b\bar X_{i\cdot}-b\bar X_{\cdot\cdot}+b\bar X_{\cdot\cdot}=0$），每一列的残差之和为零，总和也为零。展开平方后三类交叉项分别是 $\sum_{ij}r_{ij}(\bar X_{i\cdot}-\bar X_{\cdot\cdot})$、$\sum_{ij}r_{ij}(\bar X_{\cdot j}-\bar X_{\cdot\cdot})$ 与 $\bigl(\sum_i(\bar X_{i\cdot}-\bar X_{\cdot\cdot})\bigr)\bigl(\sum_j(\bar X_{\cdot j}-\bar X_{\cdot\cdot})\bigr)$——第一、二类按行（列）提取后每行的残差和为零，第三类是"和为零"乘"和为零"。全部消失。这与第 16 讲单因素那一步是同一招，只是行、列各来一次。

**自由度对账。** 三块的自由度是 $a-1$、$b-1$、$(a-1)(b-1)$，加起来

$$(a-1)+(b-1)+(a-1)(b-1)=ab-1=SS(TO)\ \text{的} df.\ \checkmark$$

> [!CAUTION] 注意：每格 1 个观测，检验不了交互
> 残差项 $r_{ij}=X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot}$ 身兼两职，这正是本讲后面 §10 要引入 $c>1$ 的全部原因：
>
> 1. **加法模型为真时**（$\mu_{ij}=\mu+\alpha_i+\beta_j$），把误差形式 $X_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij}$ 代进去算（§7 第 21 页会逐项展开），$r_{ij}$ 只是 $\varepsilon$ 的组合——它是纯噪声，$SS(E)$ 是 $\sigma^2$ 的合法估计。
> 2. **真模型若含交互**（$\mu_{ij}=\mu+\alpha_i+\beta_j+\gamma_{ij}$，$\gamma_{ij}\neq 0$），同一个代数给出 $r_{ij}=\gamma_{ij}+(\varepsilon\ \text{的同样组合})$——交互与误差**完全混在同一项里**。每格只有一个观测，没有任何多余信息把两者分开：$SS(E)$ 涨可能是因为有交互，也可能只是噪声大。
> 3. 数字上看得很清楚：$SS(E)$ 的自由度 $(a-1)(b-1)$ 恰好等于将来 $SS(AB)$（交互块）的自由度。也就是说，在"每格 1 观测"的设计里，交互想占的那份自由度已经被误差预定了。
>
> 所以要检验交互，必须**每格测 $c>1$ 次**：格内重复给出纯误差估计 $X_{ijk}-\bar X_{ij\cdot}$，交互才被挤到单独一块 $SS(AB)$ 里（§10–§11）。这是本讲从第 27 页开始换设定的唯一理由。

---

## 5. 三块平方和的分布（讲义第 9–11 页）

### 5.1 总平方和：两个假设同时为真时

第 9 页原文的要点：

> Under $H_A$ and $H_B$ both, we may regard $X_{ij}$, $i=1,\ldots,a$, $j=1,\ldots,b$, as one random sample of size $n=ab$ from the normal distribution $N(\mu,\sigma^2)$.

两个假设同时为真时，$\mu_{ij}\equiv\mu$，$ab$ 个观测就是来自 $N(\mu,\sigma^2)$ 的一个简单随机样本。用 **Student 定理**（第 16 讲第 5 页用过的同一条：独立同分布正态样本的 $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$）：

$$\frac{SS(TO)}{\sigma^2}\overset{H_A\wedge H_B}{\sim}\chi^2(ab-1),\qquad \mathbb{E}\Bigl[\frac{SS(TO)}{\sigma^2}\Bigr]=ab-1\ \Rightarrow\ \mathbb{E}\Bigl[\frac{SS(TO)}{ab-1}\Bigr]=\sigma^2.$$

即"$ab$ 个观测的总方差"在 $H_A\wedge H_B$ 下也是 $\sigma^2$ 的无偏估计——但这条依赖两个假设，单独拎出来用处不大，它的价值是给 5.3 的定理当"总量 $Q$"。

### 5.2 两块主效应：各自只需自己的假设

两块主效应各推一次（第 10 页），用的还是 Student 定理，只是这次"样本"是 $a$ 个行均值（或 $b$ 个列均值）：

$$\frac{SS(A)}{\sigma^2}=\frac{\sum_{i=1}^{a}(\bar X_{i\cdot}-\bar X_{\cdot\cdot})^2}{\sigma^2/b}\overset{H_A}{\sim}\chi^2(a-1),\qquad \frac{SS(B)}{\sigma^2}=\frac{\sum_{j=1}^{b}(\bar X_{\cdot j}-\bar X_{\cdot\cdot})^2}{\sigma^2/a}\overset{H_B}{\sim}\chi^2(b-1).$$

读法（以左边为例）：$H_A$ 之下 $\alpha_i=0$，行均值 $\bar X_{i\cdot}\sim N(\mu,\sigma^2/b)$，且 $a$ 个行均值相互独立（各自只用不相交的观测）；把 $\sigma^2/b$ 当"单元方差"，Student 定理照搬，离差平方和除以它就是 $\chi^2(a-1)$。

> [!NOTE] 补充：这里为什么敢"只假设 $H_A$"、不提 $H_B$
> 第 10 页原文只写 "Under $H_A$"。敢这么写，是因为 §3 已经算出 $\bar X_{i\cdot}$ 的分布**不含 $\beta_j$**：就算列效应真的存在，行均值的期望仍是 $\mu+\alpha_i$、方差仍是 $\sigma^2/b$。$H_B$ 真假只影响列均值那一块，碰不到 $SS(A)$。第 14 页起用整整九页把这件事代数验证一遍（§7），这一条 NOTE 先把伏笔埋在这里。

### 5.3 二次型定理（$k=3$）：误差块的分布与相互独立

第 16 讲 §9 那条定理在这里被原文重述一遍——标题就叫 "Revisit the Theorem"（第 11 页）：

> Let $Q=Q_1+Q_2+\cdots+Q_k$, where $Q$, $Q_1$, $\ldots$, $Q_k$ are $k+1$ real quadratic forms in $n$ mutually independent random variables normally distributed with the same variance $\sigma^2$. Let $Q/\sigma^2$, $Q_1/\sigma^2$, $\ldots$, $Q_{k-1}/\sigma^2$ have chi-square distributions with $r$, $r_1$, $\ldots$, $r_{k-1}$ degrees of freedom, respectively. If $Q_k$ is nonnegative, then
> (a) $Q_1$, $\ldots$, $Q_k$ are mutually independent, and hence,
> (b) $Q_k/\sigma^2$ has a chi-square distribution with $r-(r_1+\cdots+r_{k-1})=r_k$ degrees of freedom.

第 16 讲用的是 $k=2$（两块），本讲取 $k=3$（三块）：在 $H_A\wedge H_B$ 下，$SS(TO)$、$SS(A)$、$SS(B)$ 都是 $ab$ 个独立正态变量 $X_{ij}$ 的二次型，且

$$\frac{SS(TO)}{\sigma^2}\sim\chi^2(ab-1),\qquad \frac{SS(A)}{\sigma^2}\sim\chi^2(a-1),\qquad \frac{SS(B)}{\sigma^2}\sim\chi^2(b-1),$$

而 $SS(E)=\sum\sum r_{ij}^2\ge 0$ 非负。代入定理（$Q=SS(TO)$，$Q_1=SS(A)$，$Q_2=SS(B)$，$Q_3=SS(E)$）：

$$\frac{SS(E)}{\sigma^2}\sim\chi^2\bigl((a-1)(b-1)\bigr),\qquad SS(A),\ SS(B),\ SS(E)\ \text{相互独立}.$$

自由度对账：$(ab-1)-(a-1)-(b-1)=(a-1)(b-1)$。$\checkmark$

两句必要的话：

1. **定理的作用对象是 $ab$ 个独立的 $X_{ij}$，不是那 $a+b$ 个均值。** 行均值与列均值并不独立（§3 末尾），"三块相互独立"不能靠"均值们独立"硬凑；正态变量 + 二次型 + 自由度对上，定理才发牌。
2. **$SS(E)$ 的分布其实无条件成立。** 讲义借定理在 $H_A\wedge H_B$ 下得到它；但 §7 会算出 $r_{ij}$ 只是 $\varepsilon$ 的组合，于是 $SS(E)/\sigma^2\sim\chi^2((a-1)(b-1))$ 与 $\alpha_i$、$\beta_j$ 的真假无关——定理在这里的独占贡献是**相互独立性**这一条。这与第 16 讲"$SS(E)$ 分母永远合法"是同一个地位。

---

## 6. F 统计量与决策规则（讲义第 12–13 页）

两个检验的构造完全对称，第 12–13 页各给一张"规格书"：

$$F_A:=\frac{SS(A)/(a-1)}{SS(E)/[(a-1)(b-1)]}\overset{H_A}{\sim}F\bigl(a-1,\ (a-1)(b-1)\bigr),\qquad F_B:=\frac{SS(B)/(b-1)}{SS(E)/[(a-1)(b-1)]}\overset{H_B}{\sim}F\bigl(b-1,\ (a-1)(b-1)\bigr).$$

三件事与第 16 讲逐字同构：

- **方向。** "$H_A$ 不真时 $F_A$ 倾向于变大"——理由见下面的补充。所以拒绝域只在**右尾**。
- **临界域。** 显著性水平 $\alpha$ 下，$C_A=\{x_{ij}:\ f_A\ge F_\alpha(a-1,(a-1)(b-1))\}$，$C_B$ 对称。
- **$p$ 值。** $p=\Pr(F_A>f_A)$（$F_A\sim F(a-1,(a-1)(b-1))$），$F_B$ 对称；与临界值法等价。

**补充：$H_A$ 不真时 $F_A$ 为什么偏大——把期望算出来。** 行均值离差满足 $\mathbb{E}[(\bar X_{i\cdot}-\bar X_{\cdot\cdot})^2]=\alpha_i^2+\sigma^2(a-1)/(ab)$（方差 $\operatorname{Var}(\bar X_{i\cdot}-\bar X_{\cdot\cdot})=\sigma^2/b-\sigma^2/(ab)$ 加上偏差平方 $\alpha_i^2$），于是

$$\mathbb{E}[SS(A)]=b\sum_{i=1}^{a}\Bigl(\alpha_i^2+\frac{\sigma^2(a-1)}{ab}\Bigr)=b\sum_{i=1}^{a}\alpha_i^2+\sigma^2(a-1),\qquad \mathbb{E}[MS(A)]=\sigma^2+\frac{b\sum_i\alpha_i^2}{a-1}.$$

对称地 $\mathbb{E}[MS(B)]=\sigma^2+\frac{a\sum_j\beta_j^2}{b-1}$，而 $\mathbb{E}[MS(E)]=\sigma^2$ **无条件**成立（§5.3）。于是：假设真时分子分母都在估 $\sigma^2$，比值在 1 附近晃；假设假时分子多出一块非负的 $\sum\alpha_i^2$、分母不动——比值被顶上去。第 16 讲的 $\mathbb{E}[MS(T)]=\sigma^2+\sum n_i(\mu_i-\bar\mu)^2/(m-1)$ 在这里原样复活。

---

## 7. 关键性质：$SS(A)$、$SS(E)$ 不依赖 $\beta_j$（讲义第 14–22 页）

这一段是本讲最"数学课"的部分，也是很多讲义会跳过的部分：整整九页（第 14–22 页）都在把"每一块平方和对另一个因子的参数视而不见"逐项算出来。

**为什么关心（第 14 页）。** $F_A$ 要成为水平 $\alpha$ 的合法检验，需要它的分子分母的分布（以及独立性）在"$H_B$ 真假未知"时依然成立——也就是要求 $SS(A)$ 与 $SS(E)$ 不含 $\beta_j$。出发点是误差形式 $X_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij}$（$\varepsilon_{ij}$ 独立同分布于 $N(0,\sigma^2)$，且 $\sum_i\alpha_i=0$、$\sum_j\beta_j=0$）。

**第一步：$\bar X_{i\cdot}$ 与 $\bar X_{\cdot\cdot}$（第 15–16 页）。**

$$\bar X_{i\cdot}=\frac{1}{b}\sum_{j=1}^{b}(\mu+\alpha_i+\beta_j+\varepsilon_{ij})=\mu+\alpha_i+\frac{1}{b}\sum_{j=1}^{b}\varepsilon_{ij}\qquad\Bigl(\text{因 }\sum_j\beta_j=0\Bigr),$$

$$\bar X_{\cdot\cdot}=\frac{1}{ab}\sum_{i=1}^{a}\sum_{j=1}^{b}(\mu+\alpha_i+\beta_j+\varepsilon_{ij})=\mu+\frac{1}{ab}\sum_{i=1}^{a}\sum_{j=1}^{b}\varepsilon_{ij}\qquad\Bigl(\text{两条约束都用上}\Bigr).$$

**第二步：行离差里只剩 $\alpha_i$ 与 $\varepsilon$（第 17 页）。**

$$\bar X_{i\cdot}-\bar X_{\cdot\cdot}=\alpha_i+\Bigl(\frac{1}{b}\sum_{j=1}^{b}\varepsilon_{ij}-\frac{1}{ab}\sum_{i=1}^{a}\sum_{j=1}^{b}\varepsilon_{ij}\Bigr).$$

$\beta_j$ 在两步里分别被"列和为零"与"总和为零"吃掉了：表达式只含 $\alpha_i$ 和误差项。所以

$$SS(A)=b\sum_{i=1}^{a}(\bar X_{i\cdot}-\bar X_{\cdot\cdot})^2\ \text{不含}\ \beta_j.$$

**第三步：残差里连 $\alpha_i$、$\beta_j$ 都没有（第 18–21 页）。** 先补 $\bar X_{\cdot j}=\mu+\beta_j+\frac{1}{a}\sum_{i=1}^{a}\varepsilon_{ij}$（第 18 页），再把残差逐项展开（第 19–20 页），$\mu$、$\alpha_i$、$\beta_j$ 全部对消，只剩误差的组合（第 21 页）：

$$X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot}=\varepsilon_{ij}-\frac{1}{b}\sum_{\ell=1}^{b}\varepsilon_{i\ell}-\frac{1}{a}\sum_{\ell=1}^{a}\varepsilon_{\ell j}+\frac{1}{ab}\sum_{\ell=1}^{a}\sum_{m=1}^{b}\varepsilon_{\ell m}.$$

关键句写得明明白白（第 21 页）："The $\beta_j$ terms cancel out!"——而且 $\alpha_i$ 也没了。所以 $SS(E)$ 不依赖 $\beta_j$，也不依赖 $\alpha_i$。

**总结与推论（第 22 页）。** 练习（$SS(B)$ 不依赖 $\alpha_i$）的参考答案在下面的 TIP 里。把已证的与对称的放成一张表：

| 量 | 显式依赖 | 不依赖 | 由此得到的分布结论 |
| --- | --- | --- | --- |
| $SS(A)$ | $\alpha_i$ 与 $\varepsilon$ | $\beta_j$ | $H_A$ 下 $\chi^2(a-1)$，与 $H_B$ 真假无关 |
| $SS(B)$ | $\beta_j$ 与 $\varepsilon$ | $\alpha_i$ | $H_B$ 下 $\chi^2(b-1)$，与 $H_A$ 真假无关 |
| $SS(E)$ | 只有 $\varepsilon$ | $\alpha_i$、$\beta_j$ 都不依赖 | $\chi^2((a-1)(b-1))$ **无条件** |
| $SS(TO)$ | $\alpha_i$、$\beta_j$ 与 $\varepsilon$ | —— | 只在 $H_A\wedge H_B$ 下 $\chi^2(ab-1)$ |

"所以呢"这一步也写了出来（第 22 页）：因为 $SS(A)$、$SS(E)$ 不含 $\beta_j$，它们的分布（与独立性）不受 $H_B$ 真假影响——**测 $F_A$ 不需要先把 $H_B$ 当真**；对称的结论给 $F_B$。几何上一句话：$SS(A)$ 是误差向量在"行空间"上的投影长度，$SS(E)$ 是在"残差空间"上的投影长度，两个子空间正交，正态下不相关即独立——$k=3$ 定理在一般情形给的就是这个结构的正式版。

> [!TIP] 参考答案：$SS(B)$ 不依赖 $\alpha_i$（第 22 页练习）
> 与第 15–17 页逐字对称：$\bar X_{\cdot j}=\mu+\beta_j+\frac{1}{a}\sum_{i=1}^{a}\varepsilon_{ij}$（第 18 页已算），$\bar X_{\cdot\cdot}=\mu+\frac{1}{ab}\sum\sum\varepsilon$（第 16 页已算），相减得
> $$\bar X_{\cdot j}-\bar X_{\cdot\cdot}=\beta_j+\Bigl(\frac{1}{a}\sum_{i=1}^{a}\varepsilon_{ij}-\frac{1}{ab}\sum_{i}\sum_{j}\varepsilon_{ij}\Bigr),$$
> $\alpha_i$ 被"行和为零"吃掉，故 $SS(B)=a\sum_j(\bar X_{\cdot j}-\bar X_{\cdot\cdot})^2$ 不含 $\alpha_i$。$\checkmark$

顺带一句：$H_A$ 不真时 $SS(A)/\sigma^2$ 服从**非中心** $\chi^2(a-1)$（非中心参数 $b\sum_i\alpha_i^2/\sigma^2$），这接上第 16 讲"分子在 $H_1$ 下涨多少"的定量说法；$c>1$ 时参数换成 $bc\sum_i\alpha_i^2/\sigma^2$。

---

## 8. ANOVA 表（每格 1 观测）（讲义第 23 页）

本讲前半的记账模板如下（第 23 页；SS = Sum of Squares，D.F. = 自由度，MS = SS 除以自己的 D.F.）：

| 来源 | SS | D.F. | MS | $F$ |
| --- | --- | --- | --- | --- |
| 因子 A（行） | $SS(A)$ | $a-1$ | $MS(A)=\dfrac{SS(A)}{a-1}$ | $\dfrac{MS(A)}{MS(E)}$ |
| 因子 B（列） | $SS(B)$ | $b-1$ | $MS(B)=\dfrac{SS(B)}{b-1}$ | $\dfrac{MS(B)}{MS(E)}$ |
| 误差 | $SS(E)$ | $(a-1)(b-1)$ | $MS(E)=\dfrac{SS(E)}{(a-1)(b-1)}$ | |
| 总 | $SS(TO)$ | $ab-1$ | | |

与第 16 讲的表比，只是把"处理"一行拆成"因子 A、因子 B"两行，误差自由度从 $n-m$ 换成 $(a-1)(b-1)$。这张表在下节的例 1 里逐格落地。

---

## 9. 例题：3 辆车 × 4 种汽油（讲义第 24–26 页）

**题目（第 24 页）。** 3 辆车各用 4 种牌号汽油各跑一遍，记录每加仑英里数（$ab=3\times4=12$ 个组合，每格 1 个观测）：

| 车号（因子 A） | 汽油 1 | 汽油 2 | 汽油 3 | 汽油 4 | 行均值 $\bar X_{i\cdot}$ |
| --- | --- | --- | --- | --- | --- |
| 车 1 | 26 | 28 | 31 | 31 | 29 |
| 车 2 | 24 | 25 | 28 | 27 | 26 |
| 车 3 | 25 | 25 | 28 | 26 | 26 |
| 列均值 $\bar X_{\cdot j}$ | 25 | 26 | 29 | 28 | 总均值 27 |

要检验的是"四种汽油的里程可以期望相同吗"——即 $H_B:\ \beta_1=\beta_2=\beta_3=\beta_4=0$（$\beta_j$ 为汽油/列效应），显著性水平 0.01。

**解（第 25–26 页）。** 全部算式都只用 §4 的定义式：

$$SS(B)=3\bigl[(25-27)^2+(26-27)^2+(29-27)^2+(28-27)^2\bigr]=30,$$

$$SS(E)=(26-29-25+27)^2+\cdots+(26-26-28+27)^2=4,$$

$$f_B=\frac{30/3}{4/6}=15,\qquad F_{0.01}(3,6)=9.78.$$

$f_B>9.78$，拒绝 $H_B$：四种汽油的表现不全相同（至少在这三辆车上）。再补 $SS(A)=4[(29-27)^2+(26-27)^2+(26-27)^2]=24$（第 26 页），并把全部信息汇总成 ANOVA 表：

| 来源 | SS | DF | MS | $F$ | $p$ 值 |
| --- | --- | --- | --- | --- | --- |
| 车（A） | 24 | 2 | 12 | 18 | 0.003 |
| 汽油牌号（B） | 30 | 3 | 10 | 15 | 0.003 |
| 误差 | 4 | 6 | 2/3 | | |
| 总 | 58 | 11 | | | |

同样在 0.01 下拒绝 $H_A:\alpha_1=\alpha_2=\alpha_3=0$：三种车的油耗也不同（至少对这四种汽油）。

![F(3,6) 密度、临界值 9.78 与观测值 15](img/STA2002-L17-fig01-fdist-example1.png)

*图 1　例 1 汽油检验的几何：$F(3,6)$ 的密度、临界值 $F_{0.01}(3,6)=9.78$（虚线）与观测值 $f_B=15$（橙线）。右尾面积 $p=\Pr(F>15)=0.0034$，小于 0.01，观测值落在拒绝域内；全图两幅并列，其中一幅专门把右尾放大。密度与 $p$ 值由 `scipy.stats.f` 现算，数值出自讲义第 24–26 页的例题。*

> [!TIP] 技巧：手算捷径（原始和公式），用本例走一遍
> 定义 $G=\sum_i\sum_j x_{ij}$（总和）与校正项 $K=G^2/(ab)$，行和 $R_i=\sum_j x_{ij}$、列和 $C_j=\sum_i x_{ij}$，则
> $$SS(TO)=\sum_i\sum_j x_{ij}^2-K,\qquad SS(A)=\frac{\sum_i R_i^2}{b}-K,\qquad SS(B)=\frac{\sum_j C_j^2}{a}-K,\qquad SS(E)=SS(TO)-SS(A)-SS(B).$$
> 本例：$G=116+104+104=324$，$K=324^2/12=8748$，$\sum\sum x^2=676+784+961+961+576+625+784+729+625+625+784+676=8806$，故 $SS(TO)=8806-8748=58$；$R=(116,104,104)$，$SS(A)=(13456+10816+10816)/4-8748=24$；$C=(75,78,87,84)$，$SS(B)=(5625+6084+7569+7056)/3-8748=30$；$SS(E)=58-24-30=4$。与定义式逐格一致。$\checkmark$

> [!NOTE] 补充：讲义没给的两个数
> 两个 $p$ 值的精确值：$p_A=\Pr(F(2,6)>18)=0.00292$、$p_B=\Pr(F(3,6)>15)=0.00340$（讲义表里都写 0.003）。$H_A$ 的临界值 $F_{0.01}(2,6)=10.92$ 讲义没印（第 26 页只给 $p$ 值），$18>10.92$，与拒绝结论一致。另注意结论的分寸：讲义两次写 "at least with these three cars / for these four gasoline brands"——两因素 ANOVA 的水平是**固定选定的**（这 3 辆车、这 4 种牌号），拒绝 $H_B$ 只在这些水平上成立，不能自动推广到"所有汽油"。

---

## 10. 交互：加法模型什么时候不够用（讲义第 27–28 页）

回到例 1 的那张表（第 27 页）：汽油 3 看起来最省、车 1 看起来最省油。但讲义紧接着提醒：

> However, it sometimes happens that the two best do not occur together and the joint performance is poor. Sometimes, it happens that we get good results from a combination of some of the poorer levels of each factor.

**交互**（interaction）指的是：特定水平组合的表现**偏离加法模型的预测**——A 的效应随 B 的水平而变（"最好的车配最好的油反而费油"，或"两个平庸水平凑在一起反而出彩"；第 28 页补一句 it frequently occurs in practice, e.g., in chemistry）。

![加法模型与交互模型的结构示意](img/STA2002-L17-fig02-additive-vs-interaction.png)

*图 2　加法模型与交互模型的 $\mu_{ij}$ 结构示意（$a=2$ 行、$b=3$ 列）。$\gamma_{ij}=0$ 时两条线平行，行 1 恒比行 2 高同样多——对应 §2 教材脚注那句"一行加常数即另一行"；加入满足行和、列和均为零约束的 $\gamma_{ij}$ 后，两条线不平行且交叉——$j=1$ 时行 1 好、$j=3$ 时行 2 好，正是"两个最好不在一起"的形状。数值为示意（虚构），仅示形状。*

要**检验**交互，每格 1 个观测已经无能为力（§4 的 CAUTION：交互与误差混在 $r_{ij}$ 里，$(a-1)(b-1)$ 个自由度已被误差占用）。所以接下来换设定（第 28 页）：每个单元取 $c>1$ 个独立观测，$n=abc$ 个

$$X_{ijk}\sim N\bigl(\mu+\alpha_i+\beta_j+\gamma_{ij},\ \sigma^2\bigr),\qquad i=1,\ldots,a,\ j=1,\ldots,b,\ k=1,\ldots,c,$$

其中 $\gamma_{ij}$ 是单元 $(i,j)$ 的**交互效应**（interaction，偏离加法的那一部分），受两条约束

$$\sum_{i=1}^{a}\gamma_{ij}=0\ \text{（对每个 } j\text{）},\qquad \sum_{j=1}^{b}\gamma_{ij}=0\ \text{（对每个 } i\text{）},$$

与 $\alpha_i$、$\beta_j$ 的约束同一性质（钉死分解；没有它们，$\gamma_{ij}$ 加一个"行常数 + 列常数"的组合后 $\mu_{ij}$ 不变）。

设计上掂量一下代价：观测数从 $ab$ 涨到 $abc$（例 2 里是 $2\times3\times18=108$ 人）。多付的 $(c-1)ab$ 个观测换来的，正是把 $SS(E)$ 里那块"可能是交互"的东西剥离出来的能力——所以"先测交互"不只是统计顺序，也是实验设计里"要不要付这个钱"的决定。

---

## 11. 新记号与四路分解（讲义第 29–30 页）

**记号（第 29 页）。** 每个均值记号用"点"表示被平均掉的下标：

$$\bar X_{ij\cdot}=\frac{1}{c}\sum_{k=1}^{c}X_{ijk}\ \text{（格均值）},\qquad \bar X_{i\cdot\cdot}=\frac{1}{bc}\sum_{j}\sum_{k}X_{ijk}\ \text{（行均值）},$$

$$\bar X_{\cdot j\cdot}=\frac{1}{ac}\sum_{i}\sum_{k}X_{ijk}\ \text{（列均值）},\qquad \bar X_{\cdot\cdot\cdot}=\frac{1}{abc}\sum_{i}\sum_{j}\sum_{k}X_{ijk}\ \text{（总均值）}.$$

**四路分解（第 30 页）。** 离差 $X_{ijk}-\bar X_{\cdot\cdot\cdot}$ 依次嵌进"行 + 列 + 格 + 格内"：

$$SS(TO)=\sum_{i}\sum_{j}\sum_{k}(X_{ijk}-\bar X_{\cdot\cdot\cdot})^2=\underbrace{bc\sum_{i}(\bar X_{i\cdot\cdot}-\bar X_{\cdot\cdot\cdot})^2}_{SS(A)}+\underbrace{ac\sum_{j}(\bar X_{\cdot j\cdot}-\bar X_{\cdot\cdot\cdot})^2}_{SS(B)}$$

$$+\underbrace{c\sum_{i}\sum_{j}(\bar X_{ij\cdot}-\bar X_{i\cdot\cdot}-\bar X_{\cdot j\cdot}+\bar X_{\cdot\cdot\cdot})^2}_{SS(AB)\text{：交互平方和}}+\underbrace{\sum_{i}\sum_{j}\sum_{k}(X_{ijk}-\bar X_{ij\cdot})^2}_{SS(E)\text{：格内误差}}=SS(A)+SS(B)+SS(AB)+SS(E).$$

交叉项消失的论证与 §4 同型，只是多一层：格内离差 $\sum_k(X_{ijk}-\bar X_{ij\cdot})=0$ 让第四块与其余各块正交，交互残差 $\bar X_{ij\cdot}-\bar X_{i\cdot\cdot}-\bar X_{\cdot j\cdot}+\bar X_{\cdot\cdot\cdot}$ 在每行之和、每列之和、总和上仍全为零。

**自由度对账。**

$$abc-1=\underbrace{(a-1)}_{SS(A)}+\underbrace{(b-1)}_{SS(B)}+\underbrace{(a-1)(b-1)}_{SS(AB)}+\underbrace{ab(c-1)}_{SS(E)}.$$

**与"每格 1 观测"的账本对上。** 令 $c=1$：$\bar X_{ij\cdot}=X_{ij}$，第三块变成 §4 的 $SS(E)$，第四块自由度 $ab(c-1)=0$、整块消失。也就是说，交互进入并没有打乱旧账本，只是把旧 $SS(E)$ 劈成两半——一半叫 $SS(AB)$（平均层面上的"剩不下"），一半叫 $SS(E)$（格内的纯误差），而只有 $c>1$ 才劈得动。

---

## 12. 四块平方和的分布（讲义第 31–32 页）

四块的分布一次列全如下（第 31–32 页；"成立条件"一列按讲义原文与 §7 同款论证整理）：

| 量 | 分布 | 成立条件 |
| --- | --- | --- |
| $SS(E)/\sigma^2$ | $\chi^2(ab(c-1))$ | **无条件**（格内离差只是 $\varepsilon$ 的函数） |
| $SS(A)/\sigma^2$ | $\chi^2(a-1)$ | 需 $H_A$；与 $H_B$、$\gamma$ 无关（$\bar X_{i\cdot\cdot}$ 期望 $\mu+\alpha_i$，不含 $\beta_j$ 与 $\gamma$） |
| $SS(B)/\sigma^2$ | $\chi^2(b-1)$ | 需 $H_B$；对称 |
| $SS(AB)/\sigma^2$ | $\chi^2((a-1)(b-1))$ | 需 $H_{AB}$（$\gamma=0$ 时它是 $\varepsilon$ 的二次型）；与 $\alpha$、$\beta$ 无关 |
| $SS(TO)/\sigma^2$ | $\chi^2(abc-1)$ | 需 $H_A\wedge H_B\wedge H_{AB}$（全体同分布才是一个样本） |

独立性（第 32 页）：在相应的假设下四块相互独立。讲义的具体说法是：$(\bar X_{ij\cdot}-\bar X_{i\cdot\cdot}-\bar X_{\cdot j\cdot}+\bar X_{\cdot\cdot\cdot})$ 只含 $\varepsilon_{ijk}$ 与 $\gamma_{ij}$、不含 $\alpha_i$ 与 $\beta_j$，故 $SS(AB)$ 与 $SS(E)$ 独立（under $H_{AB}$）；$\bar X_{i\cdot\cdot}-\bar X_{\cdot\cdot\cdot}$ 只含 $\varepsilon$ 与 $\alpha_i$，故 $SS(A)$ 与 $SS(E)$ 独立（under $H_A$）；列均值对称。与 §7 一样，这套"不含别的参数"的性质才是三个 $F$ 各自合法的支点。

**补充：把"为什么 $F$ 会大"一次算清（$c>1$ 版）。** 用与 §6 相同的方差计算（格均值方差 $\sigma^2/c$，双重中心化残差方差 $\frac{\sigma^2}{c}(1-\frac1a)(1-\frac1b)$）：

| 均方 | 期望 | 谁把它顶大 |
| --- | --- | --- |
| $MS(E)$ | $\sigma^2$ | 永远就是 $\sigma^2$（无条件合法的分母） |
| $MS(A)$ | $\sigma^2+\dfrac{bc\sum_i\alpha_i^2}{a-1}$ | $H_A$ 假 |
| $MS(B)$ | $\sigma^2+\dfrac{ac\sum_j\beta_j^2}{b-1}$ | $H_B$ 假 |
| $MS(AB)$ | $\sigma^2+\dfrac{c\sum_{ij}\gamma_{ij}^2}{(a-1)(b-1)}$ | $H_{AB}$ 假 |

（教材 §9.4 没有给这张期望表，是我按第 16 讲 $\mathbb{E}[MS(T)]$ 的同一手法补的；$c=1$ 时它退化为 §6 的两条。）$H$ 假时对应 $SS/\sigma^2$ 服从非中心 $\chi^2$，这就是"$F$ 检验有功效"的定量侧面。

---

## 13. 三个 F 检验与检验顺序（讲义第 33–35 页）

**交互检验（第 33 页）。** $H_{AB}:\ \gamma_{ij}=0$（所有 $i,j$）。统计量（$\sigma^2$ 在分子分母各出现一次、随即约掉——讲义先给"$\mathbb{E}$ 形式"再给化简式）：

$$F_{AB}=\frac{SS(AB)/[(a-1)(b-1)]}{SS(E)/[ab(c-1)]}\overset{H_{AB}}{\sim}F\bigl((a-1)(b-1),\ ab(c-1)\bigr).$$

决策规则：$f_{AB}\ge F_\alpha[(a-1)(b-1),\,ab(c-1)]$ 时在水平 $\alpha$ 下拒绝 $H_{AB}$。

**主效应检验（第 34–35 页）。** 形状与 §6 相同，只是分母换成格内误差（自由度 $ab(c-1)$）：

$$F_A=\frac{SS(A)/(a-1)}{SS(E)/[ab(c-1)]}\overset{H_A}{\sim}F\bigl(a-1,\ ab(c-1)\bigr),\qquad F_B=\frac{SS(B)/(b-1)}{SS(E)/[ab(c-1)]}\overset{H_B}{\sim}F\bigl(b-1,\ ab(c-1)\bigr),$$

拒绝域分别为 $f_A\ge F_\alpha(a-1,\,ab(c-1))$ 与 $f_B\ge F_\alpha(b-1,\,ab(c-1))$。

**顺序规则（第 33 页末尾）。** 讲义原文：

> In general, existence of the interaction between factor $A$ and $B$ implies difference among the means of factor $A$ and those of factor $B$. We do not proceed to test row and column effects if $H_{AB}$ is rejected.

> [!IMPORTANT] 重要：$F_{AB}$ 拒绝之后为什么停
> 先说清楚：**停下来的理由不是"检验做不了"。** 数学上 $F_A$ 在交互存在时依然有效——$SS(A)$ 不含 $\gamma_{ij}$（$\bar X_{i\cdot\cdot}$ 的期望是 $\mu+\alpha_i$，交互按约束在行均值里求和为零，§12 的表），$H_A$ 下 $SS(A)/\sigma^2$ 照样是 $\chi^2(a-1)$，$F_A$ 照样是水平 $\alpha$ 的检验。停，是因为**问题变了**：
>
> 1. 交互存在意味着"因子 A 的效应"不再是一个数：A 的第 $i$ 个水平好不好，取决于你把 B 放在哪个水平（图 2 右：$j=1$ 时行 1 好、$j=3$ 时行 2 好）。
> 2. 此时 $H_A:\alpha_1=\cdots=\alpha_a=0$ 说的只是"行的**边际**均值全相等"。它既不等于"因子 A 没有效应"——交叉型的交互（图 2 右）可以让边际均值全相等、而格内天差地别；也不能回答实用问题——"选 A 的哪个水平"必须按 B 的水平逐格回答。
> 3. 所以正确的下一步是**描述交互**：画交互效应图（例 2 的图 3 就是）、做逐格比较（固定 B 的一个水平比较 A 的各水平，这类"简单效应"分析本课不展开），而不是把主效应检验跑完然后照"显著/不显著"误读。
>
> 这条顺序规则在第 42 页的 Summary 里又收了一遍：先测 $H_{AB}$；保留时才测 $H_A$ 与 $H_B$。

这张图是我整理的，课件没有画：

```mermaid
flowchart TD
    A["两因素数据<br/>每格 c 大于等于 2 个观测"] --> B["先测交互 HAB：γij 是否全为 0<br/>FAB = MS(AB) / MS(E)"]
    B -- "拒绝（fAB 大于等于临界值）" --> C["停止：不再测 HA、HB<br/>改画交互效应图、做逐格比较"]
    B -- "保留" --> D["测 HA：FA = MS(A) / MS(E)"]
    B -- "保留" --> E["测 HB：FB = MS(B) / MS(E)"]
    D --> F["行效应有无，下结论"]
    E --> G["列效应有无，下结论"]
```

四个分岔的语义：只有"拒绝 / 保留 $H_{AB}$"是真分岔（拒绝即停）；测 $H_A$ 与 $H_B$ 互不依赖（§7 的性质），可以各自独立下结论。

---

## 14. ANOVA 表（每格 $c$ 个观测）（讲义第 36 页）

模板与 §8 相比插入了一行交互（第 36 页）：

| 来源 | SS | DF | MS | $F$ |
| --- | --- | --- | --- | --- |
| 因子 A | $SS(A)$ | $a-1$ | $MS(A)=\dfrac{SS(A)}{a-1}$ | $\dfrac{MS(A)}{MS(E)}$ |
| 因子 B | $SS(B)$ | $b-1$ | $MS(B)=\dfrac{SS(B)}{b-1}$ | $\dfrac{MS(B)}{MS(E)}$ |
| 交互 | $SS(AB)$ | $(a-1)(b-1)$ | $MS(AB)=\dfrac{SS(AB)}{(a-1)(b-1)}$ | $\dfrac{MS(AB)}{MS(E)}$ |
| 误差 | $SS(E)$ | $ab(c-1)$ | $MS(E)=\dfrac{SS(E)}{ab(c-1)}$ | |
| 总 | $SS(TO)$ | $abc-1$ | | |

三个 $F$ 共用同一个分母 $MS(E)$；误差自由度 $ab(c-1)$ 一般查不到表（例 2 的 102 就不在附录 B 的表里），现代软件直接给 $p$ 值，见下节。

---

## 15. 例题：108 人数字加法实验（讲义第 37–39 页）

**设计（第 37 页）。** 108 人随机分成 6 组、每组 18 人，每组只做一种题：因子 A 是数字**排布**——竖排（down array）或横排（across array）；因子 B 是**位数**——1 位、2 位或 3 位。每人 90 秒内能做多少做多少，成绩取两次试验答对题数的平均。题目长这样（第 37 页的示意表）：

| 排布 | 1 位 | 2 位 | 3 位 |
| --- | --- | --- | --- |
| Down（竖排） | 5 | 25 | 259 |
| | 3 | 69 | 567 |
| | 8 | 37 | 130 |
| Across（横排） | 5+3+8= | 25+69+37= | 259+567+130= |

每人只属于 6 种组合之一——这正是"每格 $c=18$ 个独立观测"。汇总结果（第 38 页，cell means）：

| 排布 | 1 位 | 2 位 | 3 位 | 行均值 $\bar X_{i\cdot\cdot}$ |
| --- | --- | --- | --- | --- |
| Down | 23.806 | 10.694 | 6.278 | 13.593 |
| Across | 26.056 | 6.750 | 3.944 | 12.250 |
| 列均值 $\bar X_{\cdot j\cdot}$ | 24.931 | 8.722 | 5.111 | 总均值 12.9215 |

![例 2 的交互效应图](img/STA2002-L17-fig03-example2-interaction-plot.png)

*图 3　例 2 的交互效应图：横轴数字位数，两条线分别是 Down（竖排）与 Across（横排）的格均值。1 位数字时 Across（26.06）快于 Down（23.81），2、3 位数字时反转（10.69 对 6.75、6.28 对 3.94），两条线明显不平行——这就是 $SS(AB)$ 显著的直观来源。数据来自讲义第 38 页的 cell means；课件没有画这张图。*

教材对这张均值表有一句现成的解读：

> The largest cell mean occurs for those adding one-digit numbers in an across array. Note, however, that for two- and three-digit numbers, the down arrays have larger means than the across arrays.

（教材 §9.4）——"最大格均值在横排的 1 位数字组；但 2、3 位时竖排反而更大"，正是图 3 的形状。

**解（第 39 页）。** $a=2$、$b=3$、$c=18$。总均值 $\bar X_{\cdot\cdot\cdot}=\frac{1}{2}(13.593+12.250)=12.9215$。五个平方和（原始数据未给，由统计软件算出）填表：

| 来源 | SS | DF | MS | $F$ | $p$ 值 |
| --- | --- | --- | --- | --- | --- |
| 因子 A（排布） | 48.678 | 1 | 48.678* | 2.885 | 0.0925 |
| 因子 B（位数） | 8022.73 | 2 | 4011.363 | 237.778 | $<0.0001$ |
| 交互 | 185.92 | 2 | 92.961 | 5.510 | 0.0053 |
| 误差 | 1720.76 | 102 | 16.870 | | |
| 总 | 9978.08 | 107 | | | |

\*讲义原表此格印 48.669，系笔误（$a=2$ 时 $MS(A)=SS(A)/1=48.678$），见下面的 WARNING。

第 39 页还有一条填表惯例：$p$ 值极小时（如 $\Pr(F(2,102)>237.778)\approx3.96\times10^{-39}$）表里直接填 $<0.0001$，它在几乎所有显著性水平下都足以拒绝。

> [!WARNING] 课件笔误：MS(A) 印成 48.669（⚠️）
> **位置与原文**：第 39 页 ANOVA 表"因子 A"行的 MS 格印 $48.669$；第 41 页又写 "To test for effect of factor A (array), $f_A=48.669$"。
> **应为**：$MS(A)=48.678$；第 41 页那个量的名字是实现值 $f_A=2.885$（不是 48.678——那是分子均方，不是 $F$ 统计量）。
> **判据**：$a=2$，$df=a-1=1$，故 $MS(A)=SS(A)/(a-1)=48.678/1=48.678$；且 $p=0.0925$ 恰为 $\Pr(F(1,102)>2.885)=0.0925$（我算得 0.09246）。若真拿 48.669 当 $F$ 的实现值去算 $p$，会得到 $10^{-9}$ 量级，与讲义自己"保留 $H_A$"的结论矛盾——所以 0.0925 对应的实现值只能是 2.885。
> **影响**：按原表复算 $F_A$ 会卡住、照第 41 页那句话复算 $p$ 值会得出相反结论；讲义自己的结论（各档水平下保留 $H_A$）不受影响。

> [!NOTE] 补充：这张表的 SS 为什么不能从均值表复算
> 第 38 页只给了 6 个 cell means（三位小数），格内信息不在里面：$SS(E)=\sum\sum\sum(X_{ijk}-\bar X_{ij\cdot})^2$ 需要原始的 108 个数。能做的只是近似对账：用 cell means 直接算，$SS(AB)\approx185.91$（对上 185.92）、$SS(A)\approx48.674$（对上 48.678）、$SS(B)\approx8023.2$（对上 8022.73，三位小数的舍入经 36 倍权重放大差 0.5 属正常）；总均值用讲义印出的行均值算恰为 12.9215（用 cell means 直接算是 12.92133，差异同样来自舍入）。三个 $F$、三个 $p$ 值、四个自由度、$SS$ 之间的加总（$48.678+8022.73+185.92+1720.76=9978.09\approx9978.08$）都能核（详见文末"数值核验"）。

**补充：这张表怎么读（各档显著性下的三行判断）。** 三个 $F$ 的实现值与临界值（$F_{0.05}(2,102)=3.086$、$F_{0.01}(2,102)=4.820$、$F_{0.001}(2,102)=7.397$、$F_{0.05}(1,102)=3.934$、$F_{0.001}(1,102)=11.48$，由 `scipy.stats.f` 计算）：

| 效应 | 实现值 | $p$ 值 | $\alpha=0.05$ | $\alpha=0.01$ | $\alpha=0.001$ |
| --- | --- | --- | --- | --- | --- |
| 交互 AB | $f_{AB}=5.510$ | 0.0053 | 拒绝（$5.510>3.086$） | 拒绝（$5.510>4.820$） | 保留（$5.510<7.397$） |
| B（位数） | $f_B=237.778$ | $3.96\times10^{-39}$ | 拒绝 | 拒绝 | 拒绝 |
| A（排布） | $f_A=2.885$ | 0.0925 | 保留（$2.885<3.934$） | 保留 | 保留 |

（$a=2$ 时 $F(1,102)=t^2$ 的老关系还在：$f_A=2.885$ 等价于 $t=1.699$、$df=102$。）下一节把各档显著性水平下的结论一段段走完（第 40–41 页）。

---

## 16. 各显著性水平下的结论（讲义第 40–41 页）

**交互（第 40 页）。** $f_{AB}=5.51$、$p=0.0053$：在 $\alpha=5\%$ 或 $1\%$ 下拒绝"无交互"；在 $\alpha=0.1\%$ 下保留。

**主效应（第 41 页）。** 把水平降到 $\alpha=0.1\%$，交互检验"保留"，于是按顺序规则继续：

- 测 $H_B$（位数）：$f_B=237.778$、$p=3.96\times10^{-39}<0.0001$，即使在 $\alpha=0.001$ 下也拒绝——位数是决定性因素。
- 测 $H_A$（排布）：$f_A=2.885$（讲义此处印 $f_A=48.669$，系笔误，见 §15 的 WARNING）、$p=0.0925$，在 $\alpha=0.001$ 下保留。

合起来读这组数据：位数效应巨大（$F=237.778$，比 0.001 水平的临界值 7.397 高出 30 多倍）；排布的主效应不显著；但排布与位数有交互（常规水平下显著）——"横排只对 1 位数字占优"，与图 3、教材那句解读一致。

> [!NOTE] 补充：第 41 页这轮主效应检验是"演示性质"的
> 在常规水平（5%、1%）下，例 2 的交互**已经被拒绝**——按 §13 的顺序规则，此时正确动作是停在交互上，不该再测 $H_A$、$H_B$。讲义（第 40–41 页）是把水平降到 0.1% 人为让交互"保留"，从而把"保留之后怎么走"这半条规则演示完。教学演示与实际决策要分清：真在 5% 下工作，结论是"有交互，逐格描述"。

> [!CAUTION] 注意：保留 $\neq$ 证明了没有
> "在 $\alpha=0.001$ 下保留 $H_A$"只是证据不足，不是证明了排布没有效应（$p=0.0925$ 在 0.05 下都不显著，但样本量、噪声水平变化都可能翻转它）。第 16 讲的结论措辞边界在这里原样适用；另外别忘了顺序：这份"排布主效应不显著"的读法只在**交互被保留的同一水平**（0.1%）下成立。

---

## 17. 小结（讲义第 42 页）

全讲收成四组（第 42 页）：

**假设**（四条）：

1. 观测相互独立（格内与格间）；
2. 每格内误差正态；
3. 所有格子方差相同（同一个 $\sigma^2$）；
4. 模型 $\mu_{ij}=\mu+\alpha_i+\beta_j+\gamma_{ij}$，约束 $\sum_i\alpha_i=0$、$\sum_j\beta_j=0$、$\sum_i\gamma_{ij}=0$、$\sum_j\gamma_{ij}=0$。（讲义给这行起了 "Additive model" 的标签；严格说 $\gamma_{ij}$ 全为零才是加法模型，这个名字只在"效应以相加形式进入"的意义下成立，见诚实备注第 5 条。）

**假设检验**（三个）：

$$H_{AB}:\ \gamma_{ij}=0\ \text{（所有 } i,j\text{）},\qquad H_A:\ \alpha_1=\cdots=\alpha_a=0,\qquad H_B:\ \beta_1=\cdots=\beta_b=0.$$

**统计量**（$x$ 取 A、B 或 AB）：

$$F_x=\frac{MS(x)}{MS(E)}\overset{H_x}{\sim}F\bigl(DF(x),\ ab(c-1)\bigr),\qquad DF(x)=\begin{cases}(a-1)(b-1), & x=AB,\\ a-1, & x=A,\\ b-1, & x=B.\end{cases}$$

**顺序**：先测 $H_{AB}$；$H_{AB}$ 保留时才测 $H_A$ 与 $H_B$。

---

## 18. 一页纸速查表

| 要什么 | 内容 | 课件位置 |
| --- | --- | --- |
| 设定（每格 1 观测） | $a\times b$ 个单元各 1 个观测 $X_{ij}\sim N(\mu_{ij},\sigma^2)$，独立 | 第 4–5 页 |
| 可加模型 | $\mu_{ij}=\mu+\alpha_i+\beta_j$；$\sum\alpha_i=0$、$\sum\beta_j=0$；误差形式 $X_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij}$ | 第 5、14 页 |
| 两个零假设 | $H_A:\alpha_1=\cdots=\alpha_a=0$；$H_B:\beta_1=\cdots=\beta_b=0$（约束下"无行/列效应" $\Leftrightarrow$ 全 0） | 第 6 页 |
| 均值记号 | $\bar X_{i\cdot}$（$b$ 个平均）、$\bar X_{\cdot j}$（$a$ 个）、$\bar X_{\cdot\cdot}$（$ab$ 个）及各自分布 | 第 7 页 |
| 分解 | $SS(TO)=SS(A)+SS(B)+SS(E)$；$df$：$(a-1)+(b-1)+(a-1)(b-1)=ab-1$ | 第 8 页 |
| 零分布 | $SS(E)/\sigma^2\sim\chi^2((a-1)(b-1))$（无条件）；$H_A$ 下 $SS(A)/\sigma^2\sim\chi^2(a-1)$；$H_B$ 下 $SS(B)/\sigma^2\sim\chi^2(b-1)$；$k=3$ 定理给独立性 | 第 9–11 页 |
| 统计量 | $F_A=\frac{MS(A)}{MS(E)}\overset{H_A}{\sim}F(a-1,(a-1)(b-1))$；$F_B$ 对称；**永远右尾** | 第 12–13 页 |
| 关键性质 | $SS(A)$、$SS(E)$ 不含 $\beta_j$；$SS(B)$、$SS(E)$ 不含 $\alpha_i$（测一个主效应不需另一个假设为真） | 第 14–22 页 |
| 含交互模型 | $X_{ijk}\sim N(\mu+\alpha_i+\beta_j+\gamma_{ij},\sigma^2)$，$c>1$，$n=abc$；$\sum_i\gamma_{ij}=\sum_j\gamma_{ij}=0$ | 第 28 页 |
| 四路分解 | $SS(TO)=SS(A)+SS(B)+SS(AB)+SS(E)$；$df$ 和 $=abc-1$，误差占 $ab(c-1)$ | 第 30 页 |
| 三个 $F$ | $F_{AB}$、$F_A$、$F_B$ 都是 $MS(x)/MS(E)$，右尾拒绝；分母 $df=ab(c-1)$ | 第 33–35 页 |
| 顺序 | **先测 $H_{AB}$**；保留才测 $H_A$、$H_B$；拒绝 $H_{AB}$ 后改用交互图/逐格比较 | 第 33、42 页 |
| 手算捷径 | $SS(TO)=\sum\sum x^2-G^2/(ab)$；$SS(A)=\sum R_i^2/b-G^2/(ab)$；$SS(B)=\sum C_j^2/a-G^2/(ab)$；$SS(E)$ 相减 | 【补】§9 |
| 每格 1 观测的极限 | 检验不了交互：$r_{ij}=\gamma_{ij}+\varepsilon$ 组合，$(a-1)(b-1)$ 个自由度被交互与误差共享 | 【补】§4 |
| 期望（为什么 $F$ 会大） | $\mathbb{E}[MS(x)]=\sigma^2+$ 非负项（$\mathbb{E}[MS(E)]=\sigma^2$ 无条件） | 【补】§6、§12 |
| 保留的措辞 | 保留 $H$ 只说明证据不足，不是证明了没有效应 | 【补】§16 |

**例题答案（考前对照用）：**

| 量 | 例 1（3 车 × 4 汽油） | 例 2（108 人加法） |
| --- | --- | --- |
| $SS(A)$ | $24$（$df=2$） | $48.678$（$df=1$） |
| $SS(B)$ | $30$（$df=3$） | $8022.73$（$df=2$） |
| $SS(AB)$ | ——（每格 1 观测，不存在） | $185.92$（$df=2$） |
| $SS(E)$ | $4$（$df=6$） | $1720.76$（$df=102$） |
| $SS(TO)$ | $58$（$df=11$） | $9978.08$（$df=107$） |
| $MS(E)$ | $2/3$ | $16.870$ |
| $F_A$ | $18$（$p=0.00292$） | $2.885$（$p=0.0925$） |
| $F_B$ | $15$（$p=0.00340$） | $237.778$（$p\approx3.96\times10^{-39}$） |
| $F_{AB}$ | —— | $5.510$（$p=0.0053$） |
| 0.01 下结论 | A、B 都拒绝 | AB 拒绝；B 拒绝；A 保留 |

**四个最常错的点：**

1. **跳过交互直接测主效应。** 顺序是死规则：先 $H_{AB}$，保留才轮到 $H_A$、$H_B$；拒绝 $H_{AB}$ 后主效应问题本身失效（§13）。
2. **自由度配错。** 每格 1 观测时误差是 $(a-1)(b-1)$；每格 $c$ 观测时误差是 $ab(c-1)$——别把交互的 $(a-1)(b-1)$ 误当误差自由度。填表前先对账：四块 $df$ 之和 $=abc-1$。
3. **在每格 1 观测的设计里试图测交互。** $SS(E)$ 与交互混在一起，$(a-1)(b-1)$ 个自由度分不出来；看到 $SS(E)$ 特别大时先想想是不是交互在冒充误差（§4）。
4. **把只有 cell means 的表当原始数据。** 例 2 这类表反推不出 $SS(E)$、$SS(TO)$，手算只能到近似对账为止（§15 的 NOTE）。

---

## 19. 本讲核心直觉（考前回顾用）

1. **两因素 ANOVA 没有引入新机器**：把第 16 讲的"组间 / 组内"二分换成"行 / 列 / 残差"三分，检验的每一块还是"自己的均方 ÷ $MS(E)$"，右尾拒绝。
2. **加法假设 $\mu_{ij}=\mu+\alpha_i+\beta_j$ 就是"行效应与列效应互不干扰"**：行与行平行（教材脚注：一行加常数即另一行）。约束 $\sum\alpha_i=\sum\beta_j=0$ 只钉死分解，不添信息。
3. **残差项 $r_{ij}=X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot}$ 是双重中心化的产物**：行里去一次均值、列里再去一次。加法模型下它是纯噪声；有交互时它等于 $\gamma_{ij}+$ 噪声——每格 1 观测时分不开，这就是 $c>1$ 的存在理由（§4）。
4. **第 14–22 页那九页代数只为一件事**：证明每块 SS 对"另一个因子的参数"是瞎的。于是测 $H_A$ 不需要 $H_B$ 为真，三个 $F$ 各自独立成立（§7）。
5. **$\sigma^2$ 又一次在比值里约掉**：$F_{AB}$ 的定义式分子分母各带一个 $\sigma^2$，相除消失——不知道 $\sigma$ 也能检验，与 $t$、第 16 讲的 $F$ 同一手法。
6. **交互显著 $\Rightarrow$ "主效应"不再是问题的好答案**：效应大小随另一因子的水平而变，边际比较会把两条反向的效应平均成零（图 2 右的交叉）。停掉主效应检验不是统计失败，是换对问题（§13）。
7. **自由度的账永远是"总 = 各块之和"**：$ab-1=(a-1)+(b-1)+(a-1)(b-1)$；$abc-1=(a-1)+(b-1)+(a-1)(b-1)+ab(c-1)$。填表前先对账。
8. **结论措辞守边界**：拒绝 $H_B$ 只说"至少一对列均值不等，且在这几个水平上观察到"；保留 $H_A$ 不等于"证明了没有效应"（§16）。

---

## 20. 中英术语对照

| 英文 | 中文 | 一句话 |
| --- | --- | --- |
| two-way analysis of variance (two-way ANOVA) | 双因素方差分析 | 两个因子各自若干水平，检验行效应、列效应（及交互）的方差分析框架 |
| factor | 因子 | 实验者主动设定的分类变量；本讲有两个，摆成行与列 |
| level | 水平 | 因子的一个取值；A 有 $a$ 个、B 有 $b$ 个 |
| cell | 单元（格子） | 一对水平 $(i,j)$ 对应的组合，设计的基本单位 |
| one observation per cell | 每格一个观测 | 每格只测一次的设计；交互与误差分不开，检验不了交互 |
| additive model | 可加模型 | $\mu_{ij}=\mu+\alpha_i+\beta_j$；两因子的效应互不干扰（行平行） |
| row effect / column effect | 行效应 / 列效应 | $\alpha_i$ / $\beta_j$，相对总水平的偏离，约束和为零 |
| interaction (effect) | 交互（效应） | $\gamma_{ij}$：偏离加法的那一块；A 的效应随 B 的水平而变 |
| cell mean | 格均值 | $\bar X_{ij\cdot}$，格内 $c$ 个观测的平均 |
| grand mean | 总均值 | $\bar X_{\cdot\cdot}$（或 $\bar X_{\cdot\cdot\cdot}$），全部观测的平均 |
| error / residual sum of squares | 误差（残差）平方和 | $SS(E)$；双重（或格内）中心化的平方和，$\sigma^2$ 的无条件合法估计 |
| interaction sum of squares | 交互平方和 | $SS(AB)=c\sum\sum(\bar X_{ij\cdot}-\bar X_{i\cdot\cdot}-\bar X_{\cdot j\cdot}+\bar X_{\cdot\cdot\cdot})^2$ |
| quadratic form | 二次型 | $\boldsymbol{x}^{\mathsf T}A\boldsymbol{x}$ 形状的统计量；本讲全部 SS 都是（$k=3$ 定理的前提） |
| mean square (MS) | 均方 | SS 除以自己的自由度 |
| $F_{AB}$ / $F_A$ / $F_B$ | 交互 / 行 / 列 $F$ 统计量 | $MS(AB)$、$MS(A)$、$MS(B)$ 与 $MS(E)$ 之比，右尾拒绝 |
| critical region / $p$-value | 临界域 / $p$ 值 | $f\ge F_\alpha$ 与 $\Pr(F>f)$ 两种等价判据 |
| interaction plot | 交互效应图 | 横轴一个因子、每条线一个因子水平的均值图；不平行即交互的直观证据【补】 |
| simple effects | 简单效应（逐格效应） | 固定 B 的一个水平比较 A 的各水平；交互显著后的正确工具【补】 |
| noncentral chi-square | 非中心 $\chi^2$ 分布 | 假设为假时分子 SS 的真分布，给"$F$ 有功效"的定量说法【补】 |

---

## 21. 附：本笔记相对讲义的补充与说明（诚实备注）

### 发现的课件问题

1. **第 39 页 ANOVA 表的 MS(A) 与第 41 页的 $f_A$ 印错（⚠️ 影响"照表/照句复算"）。**
   - **位置**：第 39 页 ANOVA 表"因子 A"行 MS 格；第 41 页 "To test for effect of factor A (array), $f_A=48.669$"。
   - **原文**：MS 格 $48.669$；$f_A=48.669$。
   - **应为**：$MS(A)=48.678=SS(A)/(a-1)=48.678/1$；第 41 页应写实现值 $f_A=2.885$（48.678 是分子均方，不是 $F$ 统计量的实现值）。
   - **判据**：$a=2$、$df=a-1=1$；$p=0.0925=\Pr(F(1,102)>2.885)$（精确 0.09246）——若真以 48.669 为实现值，$p$ 值为 $10^{-9}$ 量级，与讲义自己"retain the hypothesis"的结论矛盾，故 0.0925 只能对应 2.885。本笔记 §15 的表已就地改为 48.678 并加 WARNING。
2. **第 39 页 MS(B) 印 4011.363，按表内 SS(B)=8022.73 算应为 4011.365。** 判据：$8022.73/2$；应为用了未舍入的 $SS(B)$（如 8022.726）的舍入链。无影响。
3. **第 39 页 SS(TO) 印 9978.08，四块舍入值之和为 9978.088 → 9978.09。** 同一类舍入链差异（$48.678+8022.73+185.92+1720.76$）。无影响，但说明全表的数字来自未舍入中间值的链式舍入，逐格复算会有末位漂移。
4. **第 39 页总均值记号 $\bar X_{\cdot\cdot}$（两点）应为 $\bar X_{\cdot\cdot\cdot}$（三点）。** 判据：第 29 页自己的定义——每格 $c$ 个观测的设定里总均值有三个下标。无影响。
5. **第 42 页把含 $\gamma_{ij}$ 的模型标成 "Additive model"。** 判据：加法模型指 $\gamma\equiv0$（第 5 页 "composed … in some additive way" 的用法是把效应**加起来**；第 27 页交互的定义就是"偏离 additive model"）。含交互的模型不可加，建议读作 "model with interaction"。无计算影响，但容易让学生把"加法"与"有交互"搅在一起。
6. **第 33 页 $F_{AB}$ 的定义式分子分母各带 $\sigma^2$，第二行又约掉。** 不是错误，是"先给 $\mathbb{E}$ 形式再化简"的写法；第一眼容易当成需要知道 $\sigma^2$。§13 已说明。
7. **例 2 只给 cell means 与成品 ANOVA 表，不给原始数据与 SS 的计算过程。** $SS(E)$、$SS(TO)$ 无法从课件复算（见"数值核验"第 2 条），手算练习只能落在例 1 上。

只有第 1 条标 ⚠️：它不改变讲义自己的结论，但按印错的数复算会得到矛盾的答案；其余六条是记号、命名与舍入链层面的问题。

### 我补充的内容（逐条指回正文）

| 编号 | 内容 | 位置 |
| --- | --- | --- |
| D1 | 第 16 讲 ↔ 本讲的模型/分解/统计量对照表 | §0.2 |
| D2 | 约束 $\sum\alpha_i=0$、$\sum\beta_j=0$ 的可识别性论证 | §2 NOTE |
| D3 | 教材"加法模型一行加常数即另一行"的直观（练习 9.4-2 脚注） | §2 |
| D4 | 残差项双重职责 + "每格 1 观测检验不了交互"的完整论证（自由度对账） | §4 CAUTION |
| D5 | 交叉项消失的两行论证（行/列残差和为零） | §4 |
| D6 | $SS(E)$ 分布无条件成立、定理独占的贡献是独立性 | §5.3 NOTE |
| D7 | 行均值与列均值不独立（$\operatorname{Cov}=\sigma^2/(ab)$）；$k=3$ 定理作用对象是 $ab$ 个 $X_{ij}$ | §3 末、§5.3 |
| D8 | $\mathbb{E}[MS(A)]=\sigma^2+b\sum\alpha_i^2/(a-1)$ 及 $\mathbb{E}[MS(B)]$、$\mathbb{E}[MS(E)]=\sigma^2$（$c=1$ 版） | §6 补充 |
| D9 | 练习参考答案：$SS(B)$ 不依赖 $\alpha_i$ | §7 TIP |
| D10 | 四块 SS"依赖什么参数"总表 + 投影几何一句话 | §7 |
| D11 | 非中心 $\chi^2$ 与非中心参数 | §7 末 |
| D12 | 手算捷径（原始和公式）与例 1 逐步代入 | §9 TIP |
| D13 | 精确 $p$ 值 0.00292/0.00340、$F_{0.01}(2,6)=10.92$ | §9 NOTE |
| D14 | 结论限于固定水平的措辞 | §9 NOTE |
| D15 | 图 1（$F(3,6)$ 密度 + 右尾放大，`scipy.stats.f` 现算） | §9 |
| D16 | 图 2（加法 vs 交互示意；数值为示意、仅示形状） | §10 |
| D17 | $c>1$ 的设计代价（观测数 $ab\to abc$） | §10 末 |
| D18 | $c=1$ 与 $c>1$ 账本的对应（旧 $SS(E)$ 劈成两块） | §11 |
| D19 | 四块分布"成立条件"表（讲义原文的整理与收紧） | §12 |
| D20 | $\mathbb{E}[MS(x)]$ 四元表（$c>1$ 版；教材 §9.4 未给） | §12 补充 |
| D21 | $F_{AB}$ 拒绝后为什么停的完整论证（含"检验仍有效、问题已失效"的区分与交叉反例） | §13 IMPORTANT |
| D22 | 检验顺序决策流程图（mermaid，我整理的） | §13 |
| D23 | 图 3（例 2 交互效应图，按第 38 页 cell means 绘制） | §15 |
| D24 | 例 2 SS 无法从均值表复算的说明与近似对账 | §15 NOTE |
| D25 | 例 2 显著性解读表与各档临界值（含 $F(1,102)=t^2$ 换算） | §15 补充 |
| D26 | "$\alpha=0.1\%$ 这轮主效应检验是演示"的说明 | §16 NOTE |
| D27 | "保留 $\neq$ 证明没有" | §16 CAUTION |
| D28 | 第 42 页 "Additive model" 标签的就地辨析 | §17 |
| D29 | 速查表、例题答案表、四个易错点 | §18 |
| D30 | 核心直觉 8 条 | §19 |

**图片登记**：图 1、图 2、图 3 三张全部由我绘制——讲义全程没有一张统计图形（只有数据表与公式）。生成脚本 `_scripts/STA2002-L17_figs.py`，重跑即可复现。图 1 的密度与 $p$ 值来自 `scipy.stats.f`；图 2 的数值为示意（虚构，仅示形状，图注已注明）；图 3 的全部数字来自第 38 页的 cell means。

### 数值核验

下面交代本笔记新算的、或需要说明"为什么敢用"的数：

1. **例 1 全部复算一致。** 从原始 12 个数：行均值 $29/26/26$、列均值 $25/26/29/28$、总均值 27；$SS(A)=24$、$SS(B)=30$、$SS(E)=4$（12 个残差平方恰为 $1+1+1+1$）、$SS(TO)=58$；$MS=12/10/(2/3)$；$F_A=18$、$F_B=15$；$F_{0.01}(3,6)=9.7795\to9.78$、$F_{0.01}(2,6)=10.9248\to10.92$（讲义没印后者）；两个 $p$ 值 `scipy.stats.f.sf`：$0.00291545\to0.00292$、$0.00340094\to0.00340$，与讲义的 0.003 相符。
2. **例 2 能核的核、不能核的如实说。** 原始数据讲义未给，$SS(E)$、$SS(TO)$ 无法复算；能核的：$MS(E)=1720.76/102=16.87020$；$F_A=48.678/16.87020=2.8854\to2.885$（与讲义一致——这也反证 $SS(A)=48.678$ 是对的、48.669 是错的）；$F_B=4011.363/16.87020=237.778$；$F_{AB}=92.961/16.87020=5.5103\to5.510$；三个 $p$ 值：$0.09246\to0.0925$、$3.9565\times10^{-39}$、$0.00534\to0.0053$；自由度 $1/2/2/102$，和 $=107$；总均值 $\frac12(13.593+12.250)=12.9215$（用 cell means 直接算是 12.92133，差异来自三位舍入）。用 cell means 近似：$SS(AB)\approx185.91$、$SS(A)\approx48.674$、$SS(B)\approx8023.2$，与 185.92/48.678/8022.73 相符（$SS(B)$ 差 0.5 为舍入放大）。
3. **本笔记新补的数**：$F_{0.01}(2,6)=10.92$；$F_{0.05}(1,102)=3.934$、$F_{0.05}(2,102)=3.086$、$F_{0.01}(2,102)=4.820$、$F_{0.001}(1,102)=11.48$、$F_{0.001}(2,102)=7.397$（例 2 解读表用）；手算捷径的中间数（$G=324$、$K=8748$、$\sum\sum x^2=8806$、$R$、$C$）全部由例 1 数据直接算出。
4. **$\mathbb{E}[MS(x)]$ 公式**（§6、§12）：由 $\operatorname{Var}(\bar X_{i\cdot}-\bar X_{\cdot\cdot})=\sigma^2(a-1)/(ab)$（$c=1$）与 $\frac{\sigma^2}{c}(1-\frac1a)(1-\frac1b)$（$c>1$ 的双重中心化残差）直推，教材 §9.4 未给，属我的推导；仅用于解释"$F$ 为什么会大"，不参与任何例题答案。

### 与上一讲（第 16 讲）的对账

| 第 16 讲留下的线 | 本讲是否接上 |
| --- | --- |
| 第 16 讲的 Summary 页只列单因素的三条假设与流程，**没有预告下一讲** | **未命中（无线索）**。衔接只能由我自己接（§0.2），与第 15→16 讲那一次相同 |
| 第 16 讲 §9 的二次型定理（$k=2$） | **命中**。第 11 页标题 "Revisit the Theorem"，原文重述后取 $k=3$ 使用 |
| 第 16 讲的 $F=MS(T)/MS(E)$ 结构与右尾拒绝域 | **命中**。本讲三个 $F$ 全是 $MS(x)/MS(E)$，临界域与 $p$ 值写法照搬 |
| 第 16 讲"分母无条件合法"的不对称性 | **命中**。$SS(E)$ 只是 $\varepsilon$ 的函数（第 21 页验证），无条件 $\chi^2$；讲义与教材在这讲同样只把 "$H$" 加在分子上 |
| 第 16 讲速查表"$m=2$ 时 $F=t^2$" | **命中（顺延）**。例 2 的 $a=2$，$F_A=2.885$ 等价于 $t(102)=1.699$ |
| 第 16 讲例题的"车"主题 | **部分命中**。第 16 讲是车窗五个螺栓（单因子：位置），本讲例 1 是车 × 汽油（把"车"升格为一个因子）——实验语言延续，数据无关 |

### 本讲的"够 / 不够"

**够（讲足了的部分）：**

- **模型与约束交代干净**（第 4–6 页）：可加结构、两条约束、$H_A/H_B$ 的写法及其等价性论证都在。
- **分解式完整**（第 8、30 页）：一分为三与一分为四的恒等式都写成完整链条，交叉项虽未显式证明，但"残差行/列内和为零"足以自证（§4、§11 补了）。
- **第 14–22 页的逐项验证是全讲最珍贵的部分**：绝大多数教材把"$SS(A)$ 不含 $\beta_j$"一句带过，本讲花九页把它算透，学生第一次能看到"分子分布为什么不需要另一个假设为真"的全过程。
- **两道例题的 ANOVA 表都带 $p$ 值**（第 26、39 页）——第 16 讲全讲没有 $p$ 值，本讲补齐了，还给了"极小时填 $<0.0001$"的实务惯例。
- **检验顺序规则明确**（第 33 页末尾 + 第 42 页），且第 40–41 页用一道例题把"不同 $\alpha$ 下怎么走"完整演示。

**不够（按重要性排序）：**

1. **"每格 1 观测为什么检验不了交互"只有半句话**（第 28 页 "In order to test for possible interaction, we shall consider … $c>1$"）。交互与误差混杂、$(a-1)(b-1)$ 个自由度被预定，这两点全靠读者自己悟——§4 的 CAUTION 是补的。
2. **$F_{AB}$ 拒绝后为什么停只有一句话**（第 33 页末尾）。"主效应零假设失去明确含义"没有展开，交叉反例（边际相等、格内天差地别）也没有——§13 的 IMPORTANT 是补的。
3. **拒绝交互之后"怎么办"没有工具**：交互效应图、逐格（简单效应）比较都没有出现；本讲例 2 恰好是最该画交互图的题（图 3 补上，但逐格比较只点名不展开）。
4. **例 2 的原始数据缺席**，$SS(E)$、$SS(TO)$ 无法手算复核；作业里若遇到这类题，只能依赖软件输出（诚实备注"数值核验"第 2 条）。
5. **期望均方 $\mathbb{E}[MS(x)]$ 没有给**（教材 §9.4 也没有），"为什么 $F$ 会大"的定量侧面缺一块——§6、§12 补了。
6. **三因子推广只提了一句**（第 2 页 "it can be extended to three-factor"），教材 §9.5* 也标了星号不讲。
7. **没有练习题**：教材 §9.4 有练习（9.4-1 起到 9.4-7 至少），讲义一道没选；9.4-1 正好是例 1 数据测 $H_A$ 的 5% 版本，适合当自测。
8. **非中心 $F$ / 功效**未提；§7、§12 用非中心 $\chi^2$ 点到为止。

**如果只做三件事，建议这三件：**

1. **用例 1 的数据走一遍手算捷径**（§9 TIP）：$G=324$、$K=8748$、$\sum\sum x^2=8806$ 算出 $58$，再由 $R_i$、$C_j$ 算出 $24$ 与 $30$，相减得 $4$。做完这张 $3\times4$ 的表，两因素 ANOVA 表就再也不会填错。
2. **默写例 2 的 ANOVA 表**：重点核对四个自由度（1、2、2、102）与三个 $F$ 共用分母 $MS(E)=16.870$；再用 §15 的解读表在 0.05/0.01/0.001 三档下各下一遍结论，体会"先交互后主效应"。
3. **合上书回答：$F_{AB}$ 拒绝后为什么不再测主效应？** 要求答出两层：检验在数学上仍有效（$SS(A)$ 不含 $\gamma$），但 $H_A$ 的含义（边际均值相等）已回答不了"因子 A 是否有影响"——用图 2 右的交叉反例说明。
