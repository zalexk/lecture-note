---
title: Lecture 18 简单线性回归（Introduction to Regression）
---

# STA2002 概率与统计 II · 第 18 讲笔记

## Introduction to Regression（简单线性回归：一条直线怎么拟合、估计量服从什么分布）

> 授课：Zhenxing Guo、Ka Wai Tseng（香港中文大学（深圳）数据科学学院，2026 年 11 月）
> 教材：Hogg, Tanis & Zimmerman (2015) *Probability and Statistical Inference*, 9th ed., Pearson
> 对应教材章节：讲义第 2 页写 "Suggested reading: Chapter 6.5, 7.6 of the textbook"。我在教材目录核对过：**§6.5 = A Simple Regression Problem**（第 6 章 Point Estimation，p275–281），**§7.6\* = More Regression**（第 7 章 Interval Estimation，p346–355）。§6.5 与本讲义**几乎逐段同构**（同一条"化学反应温度"引例、同样的中心化重参数化 $\alpha_1=\alpha-\beta\bar{x}$、同样的 $H(\alpha,\beta)$）；§7.6 的 $t$ 统计量与置信区间是**下一讲的**内容，本讲只用到它开头陈述的分解式 (7.6-1)。教材有两处与本讲对照起来很有意思：一是 p276 明说 "the maximum likelihood estimates of $\alpha$ and $\beta$ are also called least squares estimates"（MLE = LS 这层关系教材点破了，讲义没有）；二是 $\chi^2(n-2)$ 与"三个估计量互独立"教材只写了 "we might guess … This is true"，把证明推给另一本书，**讲义用定理 9.3.1 把这一步真证了**（§18–§19）。
> 材料构成：讲义 `Lecture18 - Introduction to Regression.pdf`（**25 页**，页脚 1/25–25/25 无错位），笔记内容**完全基于课件（PDF）整理**，本讲没有收到板书，全文没有 `【板书 NN】` 标记；凡属我补充、推导或复算的部分，一律用 alert 或文末诚实备注的 D 编号标出。
> **组织方式**：正文按讲义页序（p1 → p25）撰写，一页不缺。第 17 页有一处**影响答案的笔误**（$\hat{\sigma}^2$ 的代入式丢了两个 $n$，字面代入得 $-38.25$ 而不是 $0.558$），见诚实备注第 1 条与 §13 的 WARNING。
> **数值核验**：例题五个和（$15$、$10.3$、$55$、$25.815$、$35.15$）、$\hat{\beta}=0.425$、$\hat{\alpha}=2.06$、$\hat{\sigma}^2=0.55815$（定义式与 p16 公式两条路互证）、回归线 $0.785+0.425x$、五个残差、残差和为零、二次型分解恒等式（2000 组随机数据对拍，最大相对误差 $1.9\times10^{-15}$）、$\mathbb{E}(\hat{\sigma}^2)/\sigma^2=(n-2)/n$ 与 $n\hat{\sigma}^2/\sigma^2\sim\chi^2(n-2)$（三个 $n$ 的 Monte-Carlo，KS 检验 $p$ 值 $0.089/0.243/0.678$）我都复算过，与讲义一致。**我补算了讲义没有的数**：试探线 $0.75x$ 的残差平方和 $4.0275$（对比 LS 的 $2.79075$）、五个残差 $\hat{\epsilon}_i$、$S_R^2=0.93025$、相关系数 $r=0.6268$、$R^2=0.3929$、$\mathrm{Var}$ 因子 $\sigma^2/5$ 与 $\sigma^2/10$，见诚实备注 D 表。

---

## 0. 本讲地图（先说清楚这一讲在干什么）

*这一节回答：第 16、17 讲处理的是"组"（$x$ 是离散的标签），这一讲开始处理"线"（$x$ 是连续的数值）；一条直线怎么"最优"地拟合数据；以及拟合出来的三个估计量各自服从什么分布——为下一讲的置信区间与检验备好弹药。*

**三遍阅读路线。** 本讲 25 页的结构非常整齐：p2–p11 纯几何/纯代数（拟合一条线，不需要任何概率假设），p12–p17 立模型并证明"MLE 就是 LS"，p18–p24 算三个估计量的分布，p25 总结。建议分三遍：

| 遍次 | 读哪里 | 读完应该能 |
| --- | --- | --- |
| 第一遍（主线） | §1–§3（引例与试探线）→ §5（残差与目标函数）→ §7–§8（解正规方程）→ §13（例题全算） | 给任何一组 $(x_i,y_i)$，手算 $\hat{\alpha},\hat{\beta}$ 并写出回归线 |
| 第二遍（深化） | §6（中心化移位）→ §9–§12（模型与 MLE=LS）→ §14–§16（$\hat{\alpha},\hat{\beta}$ 的分布） | 说清"为什么 MLE=LS"、为什么把线改写成 $\hat{y}=\alpha+\beta(x_i-\bar{x})$ 再求导 |
| 第三遍（考前） | §17–§19（三个二次型与分解定理）→ §20（$\hat{\sigma}^2$ 有偏与 $S_R^2$）→ §21 | 背出三个分布、解释自由度为什么是 $n-2$、知道 $\hat{\sigma}^2$ 偏小多少 |

第一遍可以完全跳过 §17–§19 的二次型部分——那三页是"分布弹药"，做题（算回归线）用不到；但第二遍必须回来，下一讲的置信区间全部建在它们上面。

本讲与第 16、17 讲的关系一句话：**ANOVA 与回归是同一个模型的两种皮肤**——都是"均值结构 + 正态噪声"，$x$ 离散就是 ANOVA，$x$ 连续就是回归：

| | 第 16 讲（单因素 ANOVA） | 第 17 讲（两因素 ANOVA） | 本讲（简单线性回归） |
| --- | --- | --- | --- |
| 均值结构 | $\mu_i$（每组一个） | $\mu_{ij}=\mu+\alpha_i+\beta_j(+\gamma_{ij})$ | $\alpha+\beta(x_i-\bar{x})$（**线性**于 $x$） |
| 噪声 | $\epsilon_{ij}\sim N(0,\sigma^2)$ | $\epsilon_{ij}\sim N(0,\sigma^2)$ | $\epsilon_i\sim N(0,\sigma^2)$ |
| $x$ 的角色 | 离散标签（组的编号） | 两个离散因子 | **连续数值** |
| 估完参数想要什么 | $F$ 检验 | $F$ 检验 $\times3$ | 下一讲：$t$ 区间与预测区间 |

| PDF 页 | 页脚号 | 内容 | 本笔记 | 配图 |
| --- | --- | --- | --- | --- |
| 第 1 页 | 1/25 | 封面 | —— | — |
| 第 2 页 | 2/25 | Introduction：两个变量的关系、解释/响应变量 | §1 | — |
| 第 3 页 | 3/25 | 贯穿全讲的例题数据（$x=1..5$） | §2 | — |
| 第 4 页 | 4/25 | 散点图；"看起来线性" | §3 | 图 1 |
| 第 5 页 | 5/25 | 试探线 $\hat{y}=0.75x$ 与叠加图 | §3 | 图 1 |
| 第 6 页 | 6/25 | 残差 $\hat{\epsilon}_i$ 与最小二乘目标 | §4 | 图 2 |
| 第 7 页 | 7/25 | 最小二乘回归线的定义 | §5 | — |
| 第 8 页 | 8/25 | 把线改写成 $\hat{y}=\alpha+\beta(x_i-\bar{x})$ | §6 | — |
| 第 9 页 | 9/25 | 对 $H(\alpha,\beta)$ 求偏导 | §7 | — |
| 第 10 页 | 10/25 | 解两个正规方程 | §7 | — |
| 第 11 页 | 11/25 | 最小二乘估计量（大写 $Y_i$ 的含义） | §8 | — |
| 第 12 页 | 12/25 | 简单线性回归模型的定义 | §9 | — |
| 第 13 页 | 13/25 | MLE 三件套（定理陈述） | §10 | — |
| 第 14 页 | 14/25 | 似然函数与对数似然 | §11 | — |
| 第 15 页 | 15/25 | 对 $\sigma^2$ 求偏导得 $\hat{\sigma}^2$；二阶条件 | §11 | — |
| 第 16 页 | 16/25 | 计算公式（用五个和表达） | §12 | — |
| 第 17 页 | 17/25 | 例题全算一遍（**此处有笔误**） | §13 | — |
| 第 18 页 | 18/25 | 定理 5.5-1（正态线性组合） | §14 | — |
| 第 19 页 | 19/25 | $\hat{\alpha}=\bar{Y}\sim N(\alpha,\sigma^2/n)$ | §15 | — |
| 第 20 页 | 20/25 | $\hat{\beta}\sim N(\beta,\sigma^2/S_{xx})$ | §16 | — |
| 第 21 页 | 21/25 | 三个二次型 $Q,Q_1,Q_2$ | §17 | — |
| 第 22 页 | 22/25 | 定理 9.3.1（二次型分解） | §18 | — |
| 第 23 页 | 23/25 | 分解 $Q=Q_1+Q_2+Q_3$；互独立；$\chi^2(n-2)$ | §19 | — |
| 第 24 页 | 24/25 | $\hat{\sigma}^2$ 有偏；$S_R^2$ 无偏 | §20 | 图 3 |
| 第 25 页 | 25/25 | Summary | §21 | — |
| — | — | 速查表、核心直觉、术语对照、诚实备注 | §22–§25 | — |

### 0.1 一句话概括本讲的结构

> [!IMPORTANT]
> **全讲只做一件事：把"拟合直线"从几何动作升级成统计估计，然后给升级后的三个估计量各发一张"分布身份证"。** 写成链条就是：
> $$\text{残差平方和 }H(\alpha,\beta)\ \xrightarrow{\ \text{求偏导}\ }\ (\alpha_{LS},\beta_{LS})\ \xrightarrow{\ \text{正态噪声下}\ }\ \text{MLE 三件套}\ \xrightarrow{\ \text{定理 5.5-1 + 定理 9.3.1}\ }\ \text{三个分布}$$
> 中间那个箭头是本讲最重要的一步：正态噪声的似然里，均值结构部分的系数是**负的** $-\frac{1}{2\sigma^2}H(\alpha,\beta)$，所以**最大化似然 $\iff$ 最小化 $H$**——"最小二乘"不是一条几何偏好，它就是正态假设下的最大似然（§11 点破）。右边那个箭头产出三件套：
> $$\hat{\alpha}=\bar{Y}\sim N\!\left(\alpha,\ \frac{\sigma^2}{n}\right),\qquad \hat{\beta}\sim N\!\left(\beta,\ \frac{\sigma^2}{S_{xx}}\right),\qquad \frac{n\hat{\sigma}^2}{\sigma^2}\sim\chi^2(n-2),$$
> 且三者**互独立**。最后一件发现 $\hat{\sigma}^2$ 平均只到 $\sigma^2$ 的 $(n-2)/n$，于是乘上 $n/(n-2)$ 修正成无偏的 $S_R^2$——这个数下一讲要用。

### 0.2 与往讲接口（这张表是我整理的，讲义没有画）

| 往讲留下的线 | 本讲在哪里接上 |
| --- | --- |
| 第 17 讲的加法模型 $\mu_{ij}=\mu+\alpha_i+\beta_j$（单元均值为"总效应 + 行效应 + 列效应"），$\epsilon_{ij}\overset{\text{i.i.d.}}{\sim}N(0,\sigma^2)$ | **同构**：本讲的 $Y_i=\alpha+\beta(x_i-\bar{x})+\epsilon_i$ 是同一个骨架——"均值结构 + 正态噪声"。区别只在均值结构：ANOVA 的均值只依赖**离散标签**（第几组、第几行第几列），回归的均值依赖**连续数值** $x_i$（且是线性函数）。第 17 讲检验"效应是否为零"（$H_A:\alpha_i=0$），本讲下一讲检验"$\beta$ 是否为零"——问法同构 |
| 定理 9.3.1（二次型分解，讲义第 22 页）：第 16 讲第 10 页**逐字出现过同一条定理**（当时没编号，叫 "A Useful Theorem"）；教材第 9 章正是用它证明两因素 ANOVA 里 $SS(A)/SS(B)/SS(E)$ 互独立（§18 有出处）；本讲第三次正面使用 | 同一条定理，三种用法：L16 分解 $SS(TO)$、教材（对应 L17）分解 $SS(A)+SS(B)+SS(E)$、本讲分解 $Q=Q_1+Q_2+Q_3$。套路完全一样：**写出一个非负的"余项" $Q_k$，白拿一条 $\chi^2$ 和一包独立性** |
| 第 5 讲：$\chi^2$ 分布（独立标准正态的平方和）、样本方差 $S^2$ 无偏而 MLE $\hat{\sigma}^2=\frac{1}{n}\sum(X_i-\bar{X})^2$ 有偏 | §17 的 $Q\sim\chi^2(n)$ 就是"L5 老朋友"；§20 的"$\hat{\sigma}^2$ 偏小、除以 $n$ 换成除以 $n-2$"与样本方差的 $n-1$ 是**同一笔账**，只是这里被估掉的参数是 $\alpha,\beta$ 两个 |
| 第 2、3 讲：MLE 方法、正态样本的 $\hat{\mu}=\bar{X}$、$\hat{\sigma}^2=\frac1n\sum(X_i-\bar X)^2$ | §10–§11 全套重演：只是均值从常数 $\mu$ 换成了线性结构 $\alpha+\beta(x_i-\bar{x})$ |
| 第 4、5 讲：$\bar{X}\sim N(\mu,\sigma^2/n)$、$t$ 与 $F$ 的构造 | §15 的 $\hat{\alpha}=\bar{Y}\sim N(\alpha,\sigma^2/n)$ **就是这个定理换个记号**；§14 的定理 5.5-1 是它的一般形式 |
| 第 11 讲：散点图、Q-Q 图是"看数据"的第一步 | §3 的散点图正是整条流水线的第一站：**先看图，再决定用不用直线** |

### 0.3 拿到一组 $(x_i,y_i)$ 数据，本讲的路线怎么走

```mermaid
flowchart TD
    A["拿到 n 对数据 (xi, yi)"] --> B["先画散点图"]
    B --> C{"点大致沿一条直线吗？"}
    C -- "是" --> D["最小二乘拟合<br/>算 α̂=ȳ, β̂=ΣYi(xi−x̄)/Sxx<br/>得回归线（纯几何，不需要假设）"]
    C -- "否（弯曲）" --> E["本课不展开：<br/>变换 x 或 y / 多项式<br/>下一讲提一句"]
    D --> F{"只想预测？<br/>还是要给 α、β 做<br/>区间与检验？"}
    F -- "只预测" --> G["到此为止：<br/>ŷ = α̂ + β̂(x − x̄) 代入用"]
    F -- "要做推断" --> H["立模型：Yi = α + β(xi − x̄) + ϵi<br/>ϵi i.i.d. ~ N(0, σ²)"]
    H --> I["MLE 三件套 = LS + σ̂²<br/>（正态噪声下最大似然 = 最小二乘）"]
    I --> J["分布三件套：<br/>α̂ ~ N(α, σ²/n)<br/>β̂ ~ N(β, σ²/Sxx)<br/>nσ̂²/σ² ~ χ²(n−2)（互独立）"]
    J --> K["发现 σ̂² 有偏（因子 (n−2)/n）<br/>换无偏的 S²R = nσ̂²/(n−2)"]
    K --> L["下一讲：t 统计量、<br/>α/β 的置信区间、预测区间"]
```

**这张图是我整理的，讲义没有画。** 两个真正的分岔点：散点图是否线性（决定"直线"这个模型合不合适）、要不要做统计推断（决定止步于几何拟合、还是把整套概率机器开起来）。讲义按页序把这条路从头走到尾，但没有画出"哪里可以停"。

### 0.4 来源标注约定

- 无标记 → 讲义原文或对讲义的直接展开；
- alert → 我补充、推导或复算的内容，标题写明它属于哪一类（补充 / 技巧 / 重要 / 课件笔误 / 注意）；内容较短的补充直接以 **补充：** 开头的段落呈现。两类都会在文末诚实备注的 D 编号里逐条列出；
- 蓝色 `> 原文` 引用块 → 讲义原话（英文照抄，便于对照）。

---

## 1. 为什么要回归（讲义第 2 页）

讲义第 2 页原文：

> In this lecture we will introduce simple linear regression model.
> Often, there is interest in the relation between two variables. For example, the temperature at which a certain chemical reaction is performed and the yield of a chemical compound resulting from the reaction.
> Frequently, one of these variables, say X, is known in advance, so there is interest in predicting a future random variable Y.
> Suggested reading: Chapter 6.5, 7.6 of the textbook.

三个术语先钉死，全讲都要用：

- **简单线性回归**（simple linear regression）：只用**一个**解释变量、用一条直线 $\mu(x)=\alpha+\beta x$ 刻画响应变量均值的回归模型。"simple" 指"只有一个 $x$"，不是"简单易学"；多个解释变量的版本是后话。它也是教材 Remark 意义下的**线性模型**（linear model）——"线性"指对**参数** $\alpha,\beta$ 线性，对 $x$ 本身未必（$\alpha+\beta x+\gamma x^2$ 对参数线性，也是线性模型，但图像不是直线）。
- **解释变量**（explanatory variable，又叫 predictor 或 independent variable）：事先已知、由实验者设定或观测到的量 $x$，用来解释或预测 $Y$。本讲把 $x_i$ 当**固定的常数**（第 12 页明确说 $x_i$ deterministic）。
- **响应变量**（response variable，又叫 dependent variable）：被预测的随机变量 $Y$。同一个 $x$ 之下 $Y$ 仍有随机波动，所以只能预测它的**均值** $\mathbb{E}(Y\mid x)$。

教材把动机说得更直白（§6.5 开头，p275）：$Y$ 是随机变量，无法确定地预测它的**未来取值**，所以先退一步，集中估计**均值** $\mathbb{E}(Y\mid x)=\mu(x)$——"回归曲线"（regression curve）这个词指的就是 $\mu(x)$。本讲假设 $\mu(x)$ 是直线。

一个最直接的例子：$Y$ 是考试分数，$x$ 是学习时长——知道一个新生"学了 $x$ 小时"，想预测他大概考多少分。回归给的答案是"平均而言考 $\alpha+\beta x$ 分"（讲义举的正是这个例子）。

---

## 2. 贯穿全讲的例题（讲义第 3 页）

> We would like to study the relationship between two variables, namely X and Y.
> X: explanatory/predictor/independent variable. Y: response/dependent variable.
> Example: Y is exam score, and X is the amount of time spent on study.
> Consider the following data as our running example.

| $i$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| $x_i$ | 1.0 | 2.0 | 3.0 | 4.0 | 5.0 |
| $y_i$ | 1.0 | 2.0 | 1.3 | 3.75 | 2.25 |

$n=5$，$\bar{x}=3$，$\bar{y}=2.06$。这五个点是**全讲唯一的例题**：§3 用它画图，§4 用它讲残差，§13 用它把公式全算一遍，§20 的无偏修正也要靠它的 $n=5$ 才显得触目惊心（$\hat{\sigma}^2$ 平均只有 $\sigma^2$ 的六成）。后面每一节的公式都随手代入它。

---

## 3. 先随手试一条线（讲义第 4–5 页）

把五个点画成**散点图**（scatter plot）：平面上每个观测 $(x_i,y_i)$ 画一个点。五个点的走势大致沿一条直线（图 1 的散点），于是提出用

$$\hat{y}=\alpha+\beta x$$

这种形式的直线去预测 $y$。记号约定：$\hat{y}$ 读"y-hat"，表示**直线的预测值**（fitted value，拟合值——把 $x_i$ 代进拟合直线得到的数），帽子是"估计/拟合"的通用记号。

讲义第 5 页先**随手**试了一条线 $\hat{y}=0+0.75x$，算出五个拟合值：

| $i$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| $x_i$ | 1.0 | 2.0 | 3.0 | 4.0 | 5.0 |
| $y_i$ | 1.0 | 2.0 | 1.3 | 3.75 | 2.25 |
| $\hat{y}_i=0.75x_i$ | 0.75 | 1.50 | 2.25 | 3.00 | 3.75 |

再把这些 $\hat{y}_i$ 连成直线叠加在散点图上。图 1 用真实例题数据重画了这两步（散点、试探线、以及马上要推出的最小二乘线）：

![五个数据点与两条候选直线](img/STA2002-L18-fig01-scatter-ls-line.png)

*图 1　五个例题点 $(1,1.0),(2,2.0),(3,1.3),(4,3.75),(5,2.25)$，橙色虚线是随手取的试探线 $\hat{y}=0.75x$，蓝色实线是 §13 将算出的最小二乘线 $\hat{y}=0.785+0.425x$；灰色点虚线的十字交在 $(\bar{x},\bar{y})=(3,2.06)$——最小二乘线必过这一点（§9）。试探线在点 $3,4,5$ 附近明显偏离，最小二乘线整体贴得更近（出自讲义 p4–p5，用真实数据重画）。*

> [!NOTE] 补充：两条线的差距可以算出来
> 试探线 $\hat{y}=0.75x$ 的五个残差是 $0.25,\ 0.50,\ -0.95,\ 0.75,\ -1.50$，平方和 $\sum\hat{\epsilon}_i^2=4.0275$；§13 的最小二乘线同样的平方和只有 $2.79075$。"最优"不是感觉，是一个可以比大小的数——而"把可比的数压到最小"正是 §4 的目标函数。注意试探线故意取了截距 $0$，这不是最优解的一部分，只是演示"任何一条线都能算出一个平方和"。

---

## 4. 残差：衡量"线贴不贴"的尺子（讲义第 6 页）

> The difference $\hat{\epsilon}_i = y_i − \hat{y}_i$ is called the $i$th residual.
> While there are many lines of the form $\hat{y} = \alpha + \beta x$ to choose, we aim to make the sum of the squared residuals of $\hat{y}$ as small as possible.

**残差**（residual）$\hat{\epsilon}_i=y_i-\hat{y}_i$：第 $i$ 个观测值减去拟合值，即数据点 $(x_i,y_i)$ 到直线在**竖直方向**上的偏差（带符号，点在线上方为正）。图 2 把五个残差逐个画了出来：

![五个点到回归线的竖直残差](img/STA2002-L18-fig02-residuals.png)

*图 2　每个数据点到最小二乘线 $\hat{y}=0.785+0.425x$ 的竖直虚线段就是残差 $\hat{\epsilon}_i$，旁边标了数值：$-0.21,\ +0.365,\ -0.76,\ +1.265,\ -0.66$。注意符号：点在线上方残差为正（$i=2,4$），下方为负（$i=1,3,5$）；五个残差之和恰好为 $0$（§7 的第一个正规方程，见 §19）。残差平方和 $\sum\hat{\epsilon}_i^2=2.79075$，除以 $n=5$ 得 $\hat{\sigma}^2=0.55815$（出自讲义 p6，用真实数据重画）。*

形式不同的直线有无穷多条，总得选一条"最好"的。讲义选的准则是：让**残差平方和**最小。也就是说，要找 $\alpha,\beta$ 使

$$\sum_{i=1}^{n}\bigl(y_i-\hat{y}_i\bigr)^2=\sum_{i=1}^{n}\bigl(y_i-(\alpha+\beta x_i)\bigr)^2$$

达到最小。为什么是"平方"而不是"绝对值"或"最大残差"？讲义这里没有论证，只说 aiming to make it as small as possible；先接受它，§11 会看到平方和从正态假设里**自己长出来**——那时"为什么平方"就有了统计学的答案。

> [!CAUTION] 注意：$\epsilon_i$ 与 $\hat{\epsilon}_i$ 差一顶帽子
> 本讲有两个长得像的符号：**真误差** $\epsilon_i=Y_i-\bigl[\alpha+\beta(x_i-\bar{x})\bigr]$ 是模型里不可观测的随机变量（真值 $\alpha,\beta$ 未知，永远算不出 $\epsilon_i$）；**残差** $\hat{\epsilon}_i=y_i-\hat{y}_i$ 是用估计量算出来的、数据到手就能算的数。帽子表示"用估计量替换真值之后的版本"。整套理论是"用 $\hat{\epsilon}_i$ 反推 $\epsilon_i$ 的性质"，别把两者混用。

---

## 5. 最小二乘回归线的定义（讲义第 7 页）

讲义第 7 页原文：

> **Definition (Least Squares Regression Line)** The least squares regression line is the line $\hat{y} = \alpha_{LS} + \beta_{LS}x$, where $(\alpha_{LS}, \beta_{LS})$ minimizes the sum of squared residuals $\sum_{i=1}^{n}(Y_i − \hat{Y}_i)^2 = \sum_{i=1}^{n}(Y_i − (\alpha + \beta x_i))^2$. $(\alpha_{LS}, \beta_{LS})$ is called the least square estimator of $(\alpha, \beta)$.

拆开读：

- **最小二乘回归线**（least squares regression line）：使残差平方和达到最小的那条直线 $\hat{y}=\alpha_{LS}+\beta_{LS}x$。定义里没有概率，只有"最小化"这个动作——**任何一个数据集都有一条最小二乘线，不需要任何分布假设**。
- **最小二乘估计量**（least squares estimator）：使目标达到最小的那对参数 $(\alpha_{LS},\beta_{LS})$。它叫"估计量"（estimator）而不是"估计值"（estimate），因为它写成 $Y_i$ 的函数——数据随机，它就随机（§8 展开）。
- 下标 LS = least squares。注意 p7 的目标函数用的是**老参数化** $\alpha+\beta x_i$（截距 $\alpha$ 配原始 $x$），下一页才换形式。

留了一个问题：这个优化问题怎么解？直接对 $\alpha+\beta x_i$ 的形式求导也能做，但两个方程会纠缠在一起——§6 的变形就是为解开这个纠缠做的。

---

## 6. 全讲最聪明的一步：把线平移到 $\bar{x}$ 上（讲义第 8 页）

> To simplify the derivation, we consider lines of the form $\hat{y}_i = \alpha_{new} + \beta(x_i − \bar{x})$, where $\alpha_{new} − \beta\bar{x} = \alpha_{old}$, and $\bar{x}$ is the sample mean of all $x_i$.

同一族直线换一种写法：令新参数 $\alpha_{new}=\alpha_{old}+\beta\bar{x}$（这正是讲义写的 $\alpha_{new}-\beta\bar{x}=\alpha_{old}$），则

$$\hat{y}_i=\alpha_{new}+\beta(x_i-\bar{x})=\underbrace{\alpha_{new}-\beta\bar{x}}_{=\ \alpha_{old}}+\beta x_i,$$

**斜率 $\beta$ 一点没变，只是截距的记账方式变了**：新参数 $\alpha_{new}$ 的几何含义是"直线在 $x=\bar{x}$ 处的高度"。于是优化问题等价地写成（讲义顺手定义了 argmin）

$$(\alpha_{LS},\beta_{LS})=\operatorname*{argmin}_{\alpha,\beta}\ \sum_{i=1}^{n}\bigl(Y_i-\alpha-\beta(x_i-\bar{x})\bigr)^2,$$

其中 $\operatorname*{argmin}_{\theta}f(\theta)$ 表示**使 $f$ 取到最小值的那个参数值 $\theta$**（注意：是自变量的取值，不是最小值本身；最小值是 $\min f$）。

> [!TIP] 技巧：这一步为什么聪明
> 看似只是换了个截距，实则让两个方程**解耦**了。关键是恒等式
> $$\sum_{i=1}^{n}(x_i-\bar{x})=\sum x_i-n\bar{x}=0.$$
> 往后每一次出现 $\sum(x_i-\bar{x})$ 都直接归零：§7 里 $\alpha$ 的方程因此**一步解出**（$\alpha=\bar{y}$，无需解方程组）；§11 里交叉项消失、$\beta$ 的公式因此干净；§15 里 $\mathbb{E}(\hat{\alpha})$ 因此无偏；§19 里分解的交叉项因此全灭。**把数据先对中心平移，是回归理论里性价比最高的一次移位**——第 16 讲"每组离差减组均值"的交叉项消失、第 17 讲的行/列中心化，是同一思想的近亲。

教材在同一步做了同样的事（§6.5 p276）：令 $\alpha_1=\alpha-\beta\bar{x}$，把模型写成 $Y_i=\alpha+\beta(x_i-\bar{x})+\epsilon_i$——讲义与教材连重参数化的方向都一致（教材的 $\alpha$ 对应讲义这里的 $\alpha_{new}$）。

---

## 7. 解正规方程（讲义第 9–10 页）

记目标函数为

$$H(\alpha,\beta):=\sum_{i=1}^{n}\bigl(y_i-\alpha-\beta(x_i-\bar{x})\bigr)^2 .$$

$H$ 是 $(\alpha,\beta)$ 的二次多项式，最小值存在（$H\ge0$ 且 $\to\infty$ 当 $\lvert\alpha\rvert+\lvert\beta\rvert\to\infty$），所以令两个偏导为零即可（正规方程，normal equations——令各偏导为零得到的方程组）：

$$\frac{\partial H}{\partial\alpha}=2\sum_{i=1}^{n}\bigl(y_i-\alpha-\beta(x_i-\bar{x})\bigr)(-1)\ \overset{\text{set}}{=}\ 0,\qquad
\frac{\partial H}{\partial\beta}=2\sum_{i=1}^{n}\bigl(y_i-\alpha-\beta(x_i-\bar{x})\bigr)\bigl(-(x_i-\bar{x})\bigr)\ \overset{\text{set}}{=}\ 0 .$$

**第一个方程**（讲义第 10 页）：展开，

$$\sum_{i=1}^{n}y_i=n\alpha+\beta\sum_{i=1}^{n}(x_i-\bar{x})=n\alpha+0
\ \Longrightarrow\ \alpha_{LS}=\frac{1}{n}\sum_{i=1}^{n}Y_i=\bar{Y}.$$

如 TIP 所说，$\sum(x_i-\bar{x})=0$ 一步把 $\alpha$ 隔离出来——不用解联立方程。

**第二个方程**：展开，

$$\sum_{i=1}^{n}y_i(x_i-\bar{x})=\alpha\underbrace{\sum_{i=1}^{n}(x_i-\bar{x})}_{=0}+\beta\sum_{i=1}^{n}(x_i-\bar{x})^2
\ \Longrightarrow\ \beta_{LS}=\frac{\sum_{i=1}^{n}Y_i(x_i-\bar{x})}{\sum_{i=1}^{n}(x_i-\bar{x})^2}.$$

这个解确实是全局最小：$H$ 的 Hessian 是 $\begin{pmatrix}2n & 0\\ 0 & 2S_{xx}\end{pmatrix}$（其中 $S_{xx}=\sum(x_i-\bar{x})^2>0$，只要 $x_i$ 不全相等），正定，故驻点唯一且为最小（这是我补的二阶条件，讲义没写，教材 §6.5 只说 "Standard methods of multivariate calculus can be used to show…"）。

顺带记两个以后天天用的缩写：

$$S_{xx}:=\sum_{i=1}^{n}(x_i-\bar{x})^2,\qquad S_{xy}:=\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y}),$$

例题里 $S_{xx}=10$、$S_{xy}=4.25$（§13 现算）。注意 $\beta_{LS}$ 的分子 $\sum Y_i(x_i-\bar{x})=\sum Y_i\{(x_i-\bar{x})\}$ 也可以写成 $S_{xy}$（因为 $\sum\bar{Y}(x_i-\bar{x})=\bar{Y}\cdot0=0$），所以

$$\beta_{LS}=\frac{S_{xy}}{S_{xx}}\quad\text{（"协方差除以 x 的方差"，把 }n\text{ 约掉后的说法）}.$$

---

## 8. 记号切换：从 $y_i$ 到 $Y_i$（讲义第 11 页）

> The least squares regression line is $\hat{Y}_i = \alpha_{LS} + \beta_{LS}(x_i − \bar{x})$, where $\alpha_{LS} = \bar{Y}$, $\beta_{LS} = \frac{\sum Y_i(x_i-\bar{x})}{\sum(x_i-\bar{x})^2}$.
> When we solve the optimization problem, we focus on the relationship between the minimizer and any specific value of $Y_i$ denoted by $y_i$. In the representation of the estimators, we use $Y_i$ to emphasize that the estimator is a random variable.

讲义在这里把小写 $y_i$ 换成大写 $Y_i$，并解释了原因。这是本讲第一次正面立"估计量 vs 观测值"的记号法，值得单独一节说清：

- **小写 $y_i$**：数据的一次**实现值**（具体数字，如例题的 $2.06$）。对固定的数字做优化，解是确定的数，这时的 $\alpha_{LS}(y_1,\dots,y_n)$ 是**估计值**。
- **大写 $Y_i$**：把数据看成**随机变量**（还没观测时的地位）。同样的公式 $\bar{Y}$、$\frac{\sum Y_i(x_i-\bar{x})}{S_{xx}}$ 这时是随机变量，叫**估计量**。
- 同一个公式、两种身份：数据到手之前谈**分布**（用大写，§14 起的全部内容），数据到手之后谈**数值**（用小写，例题的全部计算）。老规矩是第 2、3 讲立下的：$\bar{X}$ 是估计量，$\bar{x}$ 是估计值。

所以最小二乘线作为**随机对象**是

$$\hat{Y}_i=\alpha_{LS}+\beta_{LS}(x_i-\bar{x}),\qquad \alpha_{LS}=\bar{Y},\quad \beta_{LS}=\frac{\sum_{i=1}^{n}Y_i(x_i-\bar{x})}{S_{xx}},$$

它随样本而变——换一组 $y$ 就换一条线。既然它是 $Y_1,\dots,Y_n$ 的（线性）函数，它的抽样分布就是可以算的：这正是 §14 之后的任务。

---

## 9. 从拟合线到统计模型（讲义第 12 页）

> **Definition (Simple linear regression model)** Let $\epsilon_1, \ldots, \epsilon_n$ i.i.d. $\sim N(0, \sigma^2)$. The model $Y_i = \alpha + \beta(x_i − \bar{x}) + \epsilon_i$ is called a simple linear regression model.
> Note that $x_i$ for $i = 1, \ldots, n$ and $\bar{x}$ are fixed and deterministic values, while $Y_i$ for $i = 1, \ldots, n$ are mutually independent normal random variables with mean $\alpha + \beta(x_i − \bar{x})$ and variance $\sigma^2$.

> [!NOTE] 补充：为什么要立模型
> §3–§8 的 LS 是**纯几何**：任何数据都有一条 LS 线，但"线画完了"不代表完事——$\hat{\alpha},\hat{\beta}$ 只是数，没有分布，就做不了置信区间、也检验不了"$\beta=0$ 吗"。第 12 页把噪声正式立为**随机项**，$\alpha,\beta$ 升格为**参数**，才有了后面一切统计推断。立模型的目的讲义自己在页首写了：build confidence intervals or conduct hypothesis tests on $\alpha$ and $\beta$。

拆开读这个定义，四个要点：

1. **均值结构**：$\mathbb{E}(Y_i)=\alpha+\beta(x_i-\bar{x})$，$Y_i$ 的均值随 $x_i$ 线性变化。参数只有 $\alpha,\beta$ 两个（$\sigma^2$ 算第三个，马上加入）。
2. **$\alpha$ 的含义变了**（老截距 $\alpha_{old}=\alpha-\beta\bar{x}$，见 §6）：现在 $\alpha$ 是**直线在 $x=\bar{x}$ 处的高度**，即 $\mathbb{E}(Y)$ 在解释变量取均值时的值。一般教材用"$\alpha$ 是 $x=0$ 处的截距"的写法（老参数化 $\mu(x)=\alpha_{old}+\beta x$）；中心化后"x=0 处截距"这个角色转给了 $\alpha+\beta\bar{x}$。
3. **噪声假设一次到位**：$\epsilon_i$ 独立同分布 $N(0,\sigma^2)$——独立（i）、正态（N）、零均值（结构对 $\alpha,\beta$ 无偏的基础）、同方差 $\sigma^2$（所有 $x$ 处波动幅度相同）。四条各管一件事，缺一条后面就有一处结论失效（第 16 讲三条假设的教训在这里同样适用）。
4. **$x$ 是常数，$Y$ 是随机**：$x_i,\bar{x}$ 固定（实验者设定或条件化处理），$Y_i$ 之间**互相独立**、各自 $N(\alpha+\beta(x_i-\bar{x}),\,\sigma^2)$。教材 §6.5 p279 对此有一句原话：把 $x_1,\dots,x_n$ "treated as nonrandom constants"——即使 $x$ 本来也是随机的（比如学生的学习时长不是你设定的），理论也**条件在观测到的 $x$ 上**进行。

由 1 与 4 立刻得到 $Y_i$ 的边际分布：

$$Y_i\ \overset{\text{ind.}}{\sim}\ N\bigl(\alpha+\beta(x_i-\bar{x}),\ \sigma^2\bigr),\qquad i=1,\dots,n .$$

这是整讲的概率起点：五个（或 $n$ 个）**均值不同、方差相同、互相独立**的正态变量——与第 16 讲 ANOVA 的 $X_{ij}\sim N(\mu_i,\sigma^2)$ 是同一形状，只是均值从"分组常数"换成了"线性函数"。

---

## 10. MLE 三件套（讲义第 13 页）

> **Definition (MLEs of a simple linear regression model)** Suppose that $\{Y_1, \ldots, Y_n\}$ is an independent random sample of size $n$ for a simple linear regression model $Y_i = \alpha + \beta(x_i − \bar{x}) + \epsilon_i$. The maximum likelihood estimators of $\alpha$, $\beta$ and $\sigma^2$ are
> $$\hat{\alpha} = \alpha_{LS} = \bar{Y},\qquad \hat{\beta} = \beta_{LS} = \frac{\sum_{i=1}^{n} Y_i(x_i − \bar{x})}{\sum_{i=1}^{n}(x_i − \bar{x})^2},\qquad \hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^{n}\bigl[Y_i − \hat{\alpha} − \hat{\beta}(x_i − \bar{x})\bigr]^2 .$$

先记住结论，下一节证明。三个 MLE：

- $\hat{\alpha}=\bar{Y}$、$\hat{\beta}=\beta_{LS}$：**前两个 MLE 与最小二乘估计量完全相同**（为什么，§11 一句话点破）；
- $\hat{\sigma}^2=\frac{1}{n}\sum\hat{\epsilon}_i^2$：残差平方和除以 $n$。**分母是 $n$，不是 $n-2$**——这是 MLE 的本色（把参数全部当未知量拟合），与第 2、3 讲正态样本的 $\hat{\sigma}^2=\frac1n\sum(X_i-\bar X)^2$ 同一笔法；代价是它**有偏**，§20 处理。

> [!NOTE] 补充：$\hat{\sigma}^2$ 的分母为什么先是 $n$
> 单样本正态里 MLE 的方差估计用 $\frac1n$、无偏估计用 $\frac{1}{n-1}$（第 5 讲 $S^2$），这一讲完全平行：MLE 用 $\frac1n$、无偏版本 $S_R^2=\frac{n}{n-2}\hat{\sigma}^2$ 用 $n-2$。"减掉的数 = 被估掉的参数个数"——单样本减 1（$\mu$），这里减 2（$\alpha,\beta$）。§20 给出严格论证，这里先立好直觉。

另注意定理结尾那句提醒（第 13 页 Note）：$\hat{\alpha},\hat{\beta},\hat{\sigma}^2$ 都是 $Y_1,\dots,Y_n$ 的函数，都是**随机变量**——"估计量的分布"一节（§14 起）问的就是它们作为随机变量的分布。

---

## 11. 为什么 MLE = LS：似然函数推导（讲义第 14–15 页）

**似然函数**（likelihood function）$L$：把联合密度中的参数换成字母、把观测值当成已知数，看作参数的函数。由 $Y_i$ 独立正态（§9 末），联合密度是各边际密度之积：

$$L(\alpha,\beta,\sigma^2)=\prod_{i=1}^{n}\frac{1}{\sqrt{2\pi\sigma^2}}\exp\!\left\{-\frac{[y_i-\alpha-\beta(x_i-\bar{x})]^2}{2\sigma^2}\right\}
=\left(\frac{1}{2\pi\sigma^2}\right)^{n/2}\exp\!\left\{-\frac{\sum_{i=1}^{n}[y_i-\alpha-\beta(x_i-\bar{x})]^2}{2\sigma^2}\right\}.$$

取对数（**对数似然**，log-likelihood，乘积变求和、指数掉下来）：

$$l(\alpha,\beta,\sigma^2)=-\frac{n}{2}\log(2\pi\sigma^2)-\frac{H(\alpha,\beta)}{2\sigma^2},\qquad
H(\alpha,\beta):=\sum_{i=1}^{n}\bigl(y_i-\alpha-\beta(x_i-\bar{x})\bigr)^2 .$$

> [!IMPORTANT] 重要：MLE = LS 的符号看一眼就懂
> 对数似然里带 $\alpha,\beta$ 的项**只有** $-\dfrac{1}{2\sigma^2}H(\alpha,\beta)$，系数是**负**的。于是固定 $\sigma^2$ 时：
> $$\max_{\alpha,\beta}\,l(\alpha,\beta,\sigma^2)\ \Longleftrightarrow\ \min_{\alpha,\beta}\,H(\alpha,\beta).$$
> **最大化似然就是最小化残差平方和**——所以 $\hat{\alpha}=\alpha_{LS}$、$\hat{\beta}=\beta_{LS}$。这一句是全讲的枢纽：§3–§5 那个"凭直觉选平方和"的几何准则，在这里被证明是正态假设下的统计最优。"最小二乘"从此有了概率论的户口。教材 p276 把话说得更直白："the maximum likelihood estimates of $\alpha$ and $\beta$ are also called least squares estimates"。讲义只写了 "Therefore, $\hat{\alpha}=\alpha_{LS}$ and $\hat{\beta}=\beta_{LS}$ are MLEs"，中间这个符号关系没有说破——你只需要盯着 $l$ 里那个负号。

**对 $\sigma^2$ 求偏导**（讲义第 15 页）。把 $\sigma^2$ 整体当一个变量 $v$ 用：

$$\frac{\partial\, l}{\partial(\sigma^2)}=-\frac{n}{2\sigma^2}+\frac{1}{2(\sigma^2)^2}\sum_{i=1}^{n}\bigl[y_i-\alpha-\beta(x_i-\bar{x})\bigr]^2\ \overset{\text{set}}{=}\ 0
\ \Longrightarrow\ \hat{\sigma}^2=\frac{1}{n}\sum_{i=1}^{n}\bigl[Y_i-\hat{\alpha}-\hat{\beta}(x_i-\bar{x})\bigr]^2 .$$

即 $\hat{\sigma}^2=H(\hat{\alpha},\hat{\beta})/n$：先把 $\alpha,\beta$ 用各自的 MLE 填掉，再解出 $\sigma^2$。

> [!NOTE] 补充：二阶条件，确认是全局最大而不是驻点凑数
> 一阶条件只给驻点，还得确认它是最大。对 $v=\sigma^2$ 再求一次导：$\dfrac{\partial^2 l}{\partial v^2}=\dfrac{n}{2v^2}-\dfrac{H}{v^3}$，代 $v=H/n$ 得 $-\dfrac{n^3}{2H^2}<0$（例题数值：$H=2.79075$，$n=5$，得 $-8.02$）。而且 $l$ 作为 $v$ 的函数在 $(0,\infty)$ 上先增后减、驻点唯一，所以是**全局**最大（讲义 Remark 只说 "By checking the second-order derivative, we can show that these solutions are the unique global maximizer"，这里是把这句话兑现）。对 $(\alpha,\beta)$ 同理：$H$ 的 Hessian 正定（§7 末），驻点唯一、全局最小。两条二阶条件合起来，定理 13 页的"MLE 三件套"就没有任何悬案了。

---

## 12. 计算公式：只用五个和（讲义第 16 页）

> Suppose the first-order and second-order sample moment of $(x_i, y_i)$ are provided, including $\bar{y}$, $\bar{x}$, $\sum y_i^2$, $\sum x_iy_i$, $\sum x_i^2$. The MLEs can be computed using the following formulas…

实践里不想处处带着离差符号，**只用五个和**就够了（讲义第 16 页给的公式）：

$$\hat{\alpha}=\frac{1}{n}\sum_{i=1}^{n}y_i=\bar{y},\qquad
\hat{\beta}=\frac{\sum_{i=1}^{n}y_i(x_i-\bar{x})}{\sum_{i=1}^{n}(x_i-\bar{x})^2}
=\frac{\sum_{i=1}^{n}x_iy_i-n\bar{x}\bar{y}}{\sum_{i=1}^{n}x_i^2-n\bar{x}^2},$$

$$\hat{\sigma}^2=\frac{1}{n}\left(\sum_{i=1}^{n}y_i^2\right)-\bar{y}^2-\hat{\beta}\cdot\frac{1}{n}\left(\sum_{i=1}^{n}x_iy_i\right)+\hat{\beta}\,\bar{x}\bar{y}.$$

两条推导（都是纯代数，值得会，因为考试常要求"用原始和计算"）：

**$\hat{\beta}$ 的两个形式等价**：分子 $\sum y_i(x_i-\bar{x})=\sum x_iy_i-\bar{x}\sum y_i=\sum x_iy_i-n\bar{x}\bar{y}$；分母 $S_{xx}=\sum x_i^2-2\bar{x}\sum x_i+n\bar{x}^2=\sum x_i^2-n\bar{x}^2$。教材的 (6.5-2) 写的是同一回事。

**$\hat{\sigma}^2$ 公式的来历**：由 $n\hat{\sigma}^2=\sum\hat{\epsilon}_i^2$ 与 $\hat{\epsilon}_i=y_i-\hat{\alpha}-\hat{\beta}(x_i-\bar{x})$ 展开平方（保留 $\sum\hat{\epsilon}_i=0$、$\sum\hat{\epsilon}_i(x_i-\bar{x})=0$ 这两条正规方程的帮助），可得教材式 (6.5-4) 的形状

$$n\hat{\sigma}^2=\sum_{i=1}^{n}y_i^2-\frac{1}{n}\Bigl(\sum_{i=1}^{n}y_i\Bigr)^{\!2}-\hat{\beta}\sum_{i=1}^{n}x_iy_i+\hat{\beta}\cdot\frac{1}{n}\Bigl(\sum_{i=1}^{n}x_i\Bigr)\Bigl(\sum_{i=1}^{n}y_i\Bigr),$$

整体除以 $n$ 正是讲义 p16 的公式（$\bar{y}^2=(\sum y_i)^2/n^2$，$\bar{x}\bar{y}=(\sum x_i)(\sum y_i)/n^2$）。这条公式考试最实用：**不用先算五个拟合值**，四个和一按就出 $\hat{\sigma}^2$。

---

## 13. 例题全算一遍（讲义第 17 页）

> Returning to our running example, we have $\sum x_i=15,\ \sum y_i=10.3,\ \sum x_i^2=55,\ \sum y_i^2=25.815,\ \sum x_iy_i=35.15$.

五个和先自己从数据逐项算一遍（这是本章唯一需要动手的表）：

| $i$ | $x_i$ | $y_i$ | $x_i^2$ | $x_iy_i$ | $y_i^2$ |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1.0 | 1 | 1.00 | 1.000 |
| 2 | 2 | 2.0 | 4 | 4.00 | 4.000 |
| 3 | 3 | 1.3 | 9 | 3.90 | 1.690 |
| 4 | 4 | 3.75 | 16 | 15.00 | 14.0625 |
| 5 | 5 | 2.25 | 25 | 11.25 | 5.0625 |
| **和** | **15** | **10.3** | **55** | **35.15** | **25.815** |

与讲义一致。代入：

$$\hat{\alpha}=\bar{y}=\frac{10.3}{5}=2.06,$$

$$\hat{\beta}=\frac{35.15-15\cdot10.3/5}{55-15^2/5}=\frac{35.15-30.9}{55-45}=\frac{4.25}{10}=0.425,$$

$$\hat{\sigma}^2=\frac{25.815}{5}-2.06^2-0.425\cdot\frac{35.15}{5}+0.425\cdot3\cdot2.06
=5.163-4.2436-2.98775+2.6265=0.55815\approx0.558 .$$

> [!WARNING] 课件笔误（⚠️ 影响答案）：第 17 页 $\hat{\sigma}^2$ 的代入式丢了两个 $n$
> 幻灯片上这一行写作 $\hat{\sigma}^2=\dfrac{25.815}{n}-(10.3)^2-0.425\cdot\dfrac{35.15}{n}+0.425\cdot15\cdot10.3=0.558$。**照字面代入算不出 $0.558$**：$\frac{25.815}{5}-10.3^2-0.425\cdot\frac{35.15}{5}+0.425\cdot15\cdot10.3=-38.25225$。问题出在两个替换：$\bar{y}^2$ 应替换成 $(10.3/n)^2=2.06^2=4.2436$（幻灯片写了 $10.3^2=106.09$），$\bar{x}\bar{y}$ 应替换成 $(15/n)(10.3/n)=3\times2.06=6.18$（幻灯片写了 $15\times10.3=154.5$）——**两处都漏除了 $n$（严格说是 $n^2$）**。判断依据有三：①按 p16 的公式（以 $\bar{y},\bar{x}$ 书写）代入，得 $0.55815\approx0.558$，与幻灯片自己的答案吻合；②教材式 (6.5-4)（p278）用原始和书写时是 $\sum y_i^2-\frac{(\sum y_i)^2}{n}-\hat\beta\sum x_iy_i+\hat\beta\frac{(\sum x_i)(\sum y_i)}{n}$，除以 $n$ 后与 p16 公式恒等；③同一页 $\hat{\beta}$ 那行的 "$15\cdot10.3/n$""$15^2/n$" 是自洽的（只除一次 $n$，对应 $n\bar{x}\bar{y}$ 与 $n\bar{x}^2$），可见 $\hat{\sigma}^2$ 行只是抄丢了 $n$。**结论：数值 $0.558$ 是对的，中间的代入式要按本节上面那行写。**

最小二乘回归线（换回老参数化）：

$$y=\hat{\alpha}+\hat{\beta}(x-\bar{x})=2.06+0.425(x-3)=0.785+0.425x .$$

顺手验证两条性质（讲义没写，我补的）：

- **回归线必过 $(\bar{x},\bar{y})$**：$x=3$ 时 $\hat{y}=0.785+0.425\cdot3=2.06=\bar{y}$。这不是巧合——$\hat{\alpha}=\bar{y}$ 本身就是说"线在 $x=\bar{x}$ 处的高度是 $\bar y$"（图 1 的灰色十字）。
- **拟合值与残差**：$\hat{y}_i=0.785+0.425x_i$ 逐点算出 $1.21,\ 1.635,\ 2.06,\ 2.485,\ 2.91$；残差 $\hat{\epsilon}_i=y_i-\hat{y}_i$ 为

| $i$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| $\hat{\epsilon}_i$ | $-0.21$ | $+0.365$ | $-0.76$ | $+1.265$ | $-0.66$ |
| $\hat{\epsilon}_i^2$ | 0.0441 | 0.133225 | 0.5776 | 1.600225 | 0.4356 |

  五个残差之和 $=0$（正规方程第一条 $\sum\hat{\epsilon}_i=0$ 的数值版），平方和 $\sum\hat{\epsilon}_i^2=2.79075$，除以 $n=5$ 得 $\hat{\sigma}^2=0.55815$——与公式法**完全一致**（这是 $\hat{\sigma}^2$ 的第二条计算路：先拟合值、再残差、再平均）。

> [!NOTE] 补充：本讲补算的三个数（下一讲与读图都要用）
> **$S_R^2=\dfrac{n}{n-2}\hat{\sigma}^2=\dfrac{5}{3}\times0.55815=0.93025\approx0.93$**——无偏方差估计，讲义给了定义没给例题数值，第 19 讲会直接用它。**相关系数 $r=\dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}=0.6268$** 与 **$R^2=r^2=0.3929$**（$S_{yy}=\sum(y_i-\bar y)^2=4.597$）——线性关系"强弱"的度量；$R^2=0.39$ 说明这条直线只解释了 $y$ 总变差的约 $39\%$，剩下 $61\%$ 是围绕直线的散布（这正是 $\hat{\sigma}^2$ 在量的东西）。二者在讲义里完全没出现，但第 19 讲（More regression）与读图都会用到，先算好备着。

---

## 14. 分布的起点：定理 5.5-1（讲义第 18 页）

> To construct confidence intervals for $\alpha$ and $\beta$, we need to know the distributions of the MLEs $\hat{\alpha}$, $\hat{\beta}$ and $\hat{\sigma}^2$.

从这里开始进入全讲第二阶段：**给三个估计量发"分布身份证"**。工具只有两件——本节的定理 5.5-1 与 §18 的定理 9.3.1。

> **Theorem (Theorem 5.5-1 in the reference book)** Let $Y_1, \ldots, Y_n$ be $n$ mutually independent normal random variables with means $\mu_1, \ldots, \mu_n$ and variances $\sigma^2_1, \ldots, \sigma^2_n$ respectively. Then, the linear combination of $(Y_1, Y_2, \cdots, Y_n)$
> $$\sum_{i=1}^{n}c_iY_i\sim N\!\left(\sum_{i=1}^{n}c_i\mu_i,\ \sum_{i=1}^{n}c_i^2\sigma_i^2\right).$$

**线性组合**（linear combination）$\sum c_iY_i$：每个 $Y_i$ 乘一个常数再相加。定理说：**独立正态变量的线性组合仍是正态**，均值是各均值的同权组合，方差是各方差乘 $c_i^2$ 后相加（方差永远非负，$c_i$ 的正负不影响）。这就是第 4、5 讲"$\bar{X}\sim N(\mu,\sigma^2/n)$"（取 $c_i=1/n$、$\sigma_i^2\equiv\sigma^2$ 的特例，教材 Corollary 5.5-1）的一般形式，本讲用它两次：§15 取 $c_i=1/n$，§16 取 $c_i=(x_i-\bar{x})/S_{xx}$。

注意适用条件：**独立性**与**正态性**缺一不可——它们由 §9 的模型假设保证（$x_i$ 固定不碍事，因为定理只对随机部分 $Y_i$ 说话）。

---

## 15. $\hat{\alpha}$ 的分布（讲义第 19 页）

> For each $i$, $\mathbb{E}(Y_i) = \alpha + \beta(x_i − \bar{x})$ and $\mathrm{Var}(Y_i) = \sigma^2$. Let $c_i = \frac{1}{n}$…

$\hat{\alpha}=\bar{Y}=\sum_{i=1}^{n}\frac{1}{n}Y_i$ 是线性组合（$c_i=\frac1n$，各 $Y_i$ 独立、方差同为 $\sigma^2$），定理 5.5-1 直接给：

$$\mathbb{E}(\hat{\alpha})=\frac{1}{n}\sum_{i=1}^{n}\mathbb{E}(Y_i)=\frac{1}{n}\sum_{i=1}^{n}\bigl[\alpha+\beta(x_i-\bar{x})\bigr]=\alpha+\beta\cdot\frac{1}{n}\underbrace{\sum_{i=1}^{n}(x_i-\bar{x})}_{=0}=\alpha,$$

$$\mathrm{Var}(\hat{\alpha})=\sum_{i=1}^{n}\frac{1}{n^2}\,\sigma^2=\frac{\sigma^2}{n}.$$

$$\boxed{\ \hat{\alpha}=\bar{Y}\sim N\!\left(\alpha,\ \frac{\sigma^2}{n}\right)\ }$$

三件事值得说：

1. **无偏**：$\mathbb{E}(\hat{\alpha})=\alpha$。那步 $\sum(x_i-\bar{x})=0$ 又立功——中心化让"$\beta$ 到底是多少"完全不影响 $\hat{\alpha}$ 的期望。
2. **精度与单样本均值一模一样**：$\sigma^2/n$。这不是新定理，就是"$\bar X\sim N(\mu,\sigma^2/n)$"换了记号——因为中心化之后 $\hat\alpha$ **就是**"以 $\bar x$ 为重心的样本均值"。$n$ 个观测共担噪声，$\hat{\alpha}$ 的标准误是 $\sigma/\sqrt{n}$。
3. **$\alpha$ 在中心化模型里是 $x=\bar{x}$ 处的均值**（§9），所以这句话的统计含义是："在 $x=\bar x$ 处，均值估计的精度由 $n$ 个点共同提供"。

---

## 16. $\hat{\beta}$ 的分布（讲义第 20 页）

$\hat{\beta}=\sum_{i=1}^{n}\frac{x_i-\bar{x}}{S_{xx}}Y_i$ 也是线性组合（$c_i=\frac{x_i-\bar{x}}{S_{xx}}$，常数——因为 $x_i$ 固定）：

$$\mathbb{E}(\hat{\beta})=\frac{\sum_{i=1}^{n}(x_i-\bar{x})\,\mathbb{E}(Y_i)}{S_{xx}}
=\frac{\alpha\sum_{i=1}^{n}(x_i-\bar{x})+\beta\sum_{i=1}^{n}(x_i-\bar{x})^2}{S_{xx}}=\frac{0+\beta\,S_{xx}}{S_{xx}}=\beta,$$

$$\mathrm{Var}(\hat{\beta})=\sum_{i=1}^{n}\left(\frac{x_i-\bar{x}}{S_{xx}}\right)^{\!2}\sigma^2=\frac{\sigma^2\sum_{i=1}^{n}(x_i-\bar{x})^2}{S_{xx}^2}=\frac{\sigma^2}{S_{xx}}.$$

$$\boxed{\ \hat{\beta}\sim N\!\left(\beta,\ \frac{\sigma^2}{S_{xx}}\right)\ }$$

例题：$S_{xx}=10$，所以 $\hat{\beta}\sim N(\beta,\sigma^2/10)$——同样一批 $y$ 的噪声，分摊到斜率上只有分摊到截距上的一半方差（$1/10$ 对 $1/5$），因为斜率"吃得到"五个 $x$ 值的分散度。

> [!NOTE] 补充：$S_{xx}$ 是斜率精度的命根
> $\mathrm{Var}(\hat{\beta})=\sigma^2/S_{xx}$：$x$ 值越分散（$S_{xx}$ 越大），斜率估计越准。这是设计实验时唯一能自己控制的旋钮——$x$ 固定后 $S_{xx}$ 就定死，但在**收集数据之前**，把试验点铺开（比如温度取 $60,80,100\,^\circ$C 而不是 $78,80,82\,^\circ$C）比在窄区间里重复取样更能看清斜率。反过来，若所有 $x_i$ 几乎相等，$S_{xx}\to0$，斜率将不可估计——公式把这句话说成了数学。

---

## 17. 三个二次型（讲义第 21 页）

> Correspondingly, we have
> $$Q:=\sum_{i=1}^{n}\left(\frac{Y_i-\alpha-\beta(x_i-\bar{x})}{\sigma}\right)^{\!2}\sim\chi^2(n),\qquad
Q_1:=\left(\frac{\hat{\alpha}-\alpha}{\sigma/\sqrt{n}}\right)^{\!2}\sim\chi^2(1),\qquad
Q_2:=\left(\frac{\hat{\beta}-\beta}{\sigma\big/\sqrt{S_{xx}}}\right)^{\!2}\sim\chi^2(1).$$

三个都是**二次型**（quadratic form，第 16 讲定义过：随机变量的加权平方和 $\sum\sum a_{ij}Z_iZ_j$；这里是"平方和"这一特例）——而且都写成了 $\epsilon_i$ 的函数，讲义页末一句 "All quadratic forms in terms of $\epsilon_i = Y_i − \alpha − \beta(x_i − \bar{x})$" 就是这个意思。逐个看：

- **$Q\sim\chi^2(n)$**：$\dfrac{Y_i-\alpha-\beta(x_i-\bar{x})}{\sigma}=\dfrac{\epsilon_i}{\sigma}$ 是 $n$ 个 i.i.d. $N(0,1)$，平方求和——标准正态平方和即 $\chi^2(n)$（第 5 讲的老朋友，ANOVA 里 $SS(E)/\sigma^2$ 的同款论证）。
- **$Q_1\sim\chi^2(1)$**：由 §15，$\dfrac{\hat{\alpha}-\alpha}{\sigma/\sqrt{n}}\sim N(0,1)$，标准正态的平方是 $\chi^2(1)$。
- **$Q_2\sim\chi^2(1)$**：由 §16，同理。

到这一页为止**没有任何新定理**：$Q,Q_1,Q_2$ 的 $\chi^2$ 分布都是"标准化正态的平方和"的直接套用。真正的问题是：$Q$ 与 $Q_1,Q_2$ **什么关系**？如果 $Q$ 能拆成 $Q_1+Q_2+\text{剩下的非负项}$，而"剩下的项"也是某个 $\chi^2$、且与 $Q_1,Q_2$ 独立，那 $\hat{\sigma}^2$ 的分布就到手了。这正是下面两节的事。

---

## 18. 定理 9.3.1：二次型分解（讲义第 22 页）

> **Theorem (Theorem 9.3.1)** Let $Q = Q_1 + Q_2 + \cdots + Q_k$, where $Q, Q_1, \ldots, Q_k$ are $k+1$ real quadratic forms in $n$ mutually independent random variables normally distributed with the same variance $\sigma^2$. Let $Q/\sigma^2, Q_1/\sigma^2, \ldots, Q_{k-1}/\sigma^2$ have chi-square distributions with $r, r_1, \ldots, r_{k-1}$ degrees of freedom, respectively. If $Q_k$ is nonnegative, then
> **(a)** $Q_1, \ldots, Q_k$ are mutually independent, and hence,
> **(b)** $Q_k/\sigma^2$ has a chi-square distribution with $r − (r_1 + \cdots + r_{k-1}) = r_k$ degrees of freedom.

逐条拆解（这条定理第 16 讲第 10 页逐字出现过，当时没编号；教材编号写作 Theorem 9.3-1，练习 6.5-2 与 §9.3 两处都点名它）：

- **前提一（正态性）**：这些二次型的自变量是 $n$ 个**独立、同方差 $\sigma^2$** 的正态变量——本讲里就是 $\epsilon_1,\dots,\epsilon_n$（$Y_i$ 减去各自的均值后，剩下的正是 i.i.d. $N(0,\sigma^2)$ 的 $\epsilon_i$）。
- **前提二（已知 $\chi^2$）**：$Q$ 与**前 $k-1$ 个** $Q_j$ 的 $\chi^2$ 分布已知（自由度 $r$ 与 $r_1,\dots,r_{k-1}$）。注意定理**不要求**你事先知道 $Q_k$ 的分布——$Q_k$ 的分布恰恰是结论 (b) 送出来的。
- **前提三（非负性）**：$Q_k\ge0$。这在分解式里通常自动成立（余项是某个残差平方和）。
- **结论 (a)**：$k$ 个分量**互独立**——独立性是"白送"的，这是这条定理最不直观也最有用的部分；第 16 讲靠它送出 $SS(T)\perp SS(E)$，本讲靠它送出 $\hat{\alpha},\hat{\beta}\perp\hat{\sigma}^2$。
- **结论 (b)**：自由度**相减**：$r_k=r-r_1-\cdots-r_{k-1}$。自由度是守恒的账本：$Q$ 有 $r$ 个，被前 $k-1$ 项拿走 $r_1+\cdots+r_{k-1}$ 个，剩下都是 $Q_k$ 的。

教材里这条定理的出处与用法（我核对过）：它住在教材第 9 章 §9.3；教材第 9 章正是用它证明**两因素 ANOVA** 的 $SS(A)/\sigma^2,\ SS(B)/\sigma^2,\ SS(E)/\sigma^2$ 互独立且 $\chi^2$（教材 p352 附近原话 "by Theorem 9.3-1, … are independent chi-square variables"）——也就是说，**第 17 讲的分布理论在教材里同样是这条定理撑的**。第 16 讲（未编号引用）、第 17 讲（经教材中介）、本讲（编号引用），同一条定理第三次上岗。

---

## 19. 分解与两大结论（讲义第 23 页）

**第一步：插入恒等式。** 把 LS 估计量"塞进" $Q$ 的分子。对每个 $i$：

$$Y_i-\alpha-\beta(x_i-\bar{x})
=\underbrace{(\hat{\alpha}-\alpha)}_{\text{截距的误差}}+\underbrace{(\hat{\beta}-\beta)(x_i-\bar{x})}_{\text{斜率的误差}}+\underbrace{Y_i-\hat{\alpha}-\hat{\beta}(x_i-\bar{x})}_{=\ \hat{\epsilon}_i\text{（残差）}}.$$

（右边展开：$(\hat\alpha-\alpha)+(\hat\beta-\beta)(x_i-\bar x)+Y_i-\hat\alpha-\hat\beta(x_i-\bar x)=Y_i-\alpha-\beta(x_i-\bar x)$，恒等。）

**第二步：平方求和，交叉项全部消失。** 展开平方和后出现三枚交叉项，逐枚归零：

$$2(\hat{\alpha}-\alpha)(\hat{\beta}-\beta)\underbrace{\sum_{i=1}^{n}(x_i-\bar{x})}_{=0}=0,\qquad
2(\hat{\alpha}-\alpha)\underbrace{\sum_{i=1}^{n}\hat{\epsilon}_i}_{=0}=0,\qquad
2(\hat{\beta}-\beta)\underbrace{\sum_{i=1}^{n}\hat{\epsilon}_i(x_i-\bar{x})}_{=0}=0 .$$

第二个与第三个为零**正是 §7 的两条正规方程**（$\alpha_{LS}=\bar{Y}$ 给 $\sum\hat\epsilon_i=0$；第二条正规方程给 $\sum\hat\epsilon_i(x_i-\bar x)=0$）——"分解能成立"与"LS 是最优解"是同一件事的两面。于是

$$Q=\frac{n(\hat{\alpha}-\alpha)^2}{\sigma^2}+\frac{S_{xx}(\hat{\beta}-\beta)^2}{\sigma^2}+\frac{1}{\sigma^2}\sum_{i=1}^{n}\bigl(Y_i-\hat{\alpha}-\hat{\beta}(x_i-\bar{x})\bigr)^2=Q_1+Q_2+Q_3,$$

其中第三块定义为

$$Q_3:=\frac{n\hat{\sigma}^2}{\sigma^2}=\frac{1}{\sigma^2}\sum_{i=1}^{n}\bigl(Y_i-\hat{\alpha}-\hat{\beta}(x_i-\bar{x})\bigr)^2\ \ge 0$$

（讲义第 22 页末尾先立好了这个定义——它是"余项"，非负性自动满足）。

**第三步：套定理 9.3.1（$k=3$）。** 前提逐条对上：$Q,Q_1,Q_2,Q_3$ 都是 $n$ 个独立同方差正态变量（$\epsilon_i$）的二次型；$Q/\sigma^2\sim\chi^2(n)$（$r=n$，§17）、$Q_1/\sigma^2\sim\chi^2(1)$（$r_1=1$）、$Q_2/\sigma^2\sim\chi^2(1)$（$r_2=1$）；$Q_3\ge0$。结论：

- **(a)** $Q_1,Q_2,Q_3$ 互独立；
- **(b)** $Q_3/\sigma^2$ 的自由度 $=n-1-1=n-2$，即

$$\boxed{\ \frac{n\hat{\sigma}^2}{\sigma^2}\sim\chi^2(n-2)\ }$$

**第四步：从"$Q_j$ 独立"到"$\hat{\alpha},\hat{\beta},\hat{\sigma}^2$ 独立"。** 讲义与教材都直接断言 $\hat{\alpha},\hat{\beta},\hat{\sigma}^2$ 互独立，但"$Q_1,Q_2,Q_3$ 独立"只说明**平方**独立，中间还差一小步。这一步值得补上（讲义没有的论证，也顺便解释了自由度为什么恰好少 2）：

> [!NOTE] 补充：正交变换论证——把独立性一次看穿
> 把误差向量 $\boldsymbol{\epsilon}=(\epsilon_1,\dots,\epsilon_n)^{\mathsf T}$ 看成 $\mathbb{R}^n$ 里的随机向量，取三个**互相垂直**的方向：
> **方向 1** $\boldsymbol{e}_1=\frac{1}{\sqrt n}(1,\dots,1)$：投影 $u_1=\boldsymbol{e}_1^{\mathsf T}\boldsymbol{\epsilon}=\frac{1}{\sqrt n}\sum\epsilon_i=\sqrt n\,(\hat{\alpha}-\alpha)$；
> **方向 2** $\boldsymbol{e}_2=\frac{1}{\sqrt{S_{xx}}}(x_1-\bar x,\dots,x_n-\bar x)$：投影 $u_2=\sqrt{S_{xx}}\,(\hat{\beta}-\beta)$；
> **方向 3..n**：与 $\boldsymbol e_1,\boldsymbol e_2$ 都垂直的 $n-2$ 维补空间的标准正交基，投影 $u_3,\dots,u_n$ 满足 $\sum_{k=3}^{n}u_k^2=\sum\hat{\epsilon}_i^2=n\hat{\sigma}^2$（勾股：向垂直方向的投影的平方和 = 原向量长度的平方减去前两个方向的投影平方和，而后两者正是 $Q_1,Q_2$ 的分子）。
> **正交变换把 i.i.d. $N(0,\sigma^2)$ 向量变成 i.i.d. $N(0,\sigma^2)$ 向量**（旋转不改变联合密度），所以 $u_1,\dots,u_n$ 是 $n$ 个**独立**的 $N(0,\sigma^2)$。于是：$\hat{\alpha}$ 只含 $u_1$、$\hat{\beta}$ 只含 $u_2$、$\hat{\sigma}^2$ 只含 $u_3,\dots,u_n$——不同块之间的独立性立即成立；而 $n\hat{\sigma}^2/\sigma^2=\sum_{k=3}^{n}(u_k/\sigma)^2$ 是 $n-2$ 个独立标准正态的平方和，$\chi^2(n-2)$ 顺手出来。**这幅图还解释了"自由度少 2"的几何意义：$n$ 个正交方向里有 2 个被 $\hat\alpha$ 与 $\hat\beta$ 占用了，留给 $\hat\sigma^2$ 的只剩 $n-2$ 维。**（"$u_1\perp u_2$" 同时给出 $\mathrm{Cov}(\hat{\alpha},\hat{\beta})=0$：分子 $\sum(x_i-\bar x)=0$。）

> [!CAUTION] 注意：互独立的是这三个估计量，别外推
> 讲义第 23 页的结论 "$\hat{\alpha},\ \hat{\beta}$ and $\hat{\sigma}^2$ are independent" 里，**互独立的主语只有这三个量本身**。两类常见误读要挡住：①**它们的函数不再有这种独立性**：拟合值 $\hat{Y}_i=\hat{\alpha}+\hat{\beta}(x_i-\bar{x})$ 本身就是 $\hat\alpha,\hat\beta$ 的函数，与 $\hat\alpha$（或 $\hat\beta$）当然不独立；第 19 讲构造 $t$ 统计量时谁与谁独立全部以这里为边界。②**独立性是正态送的，不是代数送的**：$\mathrm{Cov}(\hat\alpha,\hat\beta)=0$ 是纯代数（永远成立），但"零协方差 $\Rightarrow$ 独立"只在正态下成立——噪声换成偏态分布，两个估计量仍不相关却**不**独立。答题时写"独立"必须带上"因为正态 + 定理 9.3.1"这个前提。

---

## 20. $\hat{\sigma}^2$ 有偏，$S_R^2$ 无偏（讲义第 24 页）

> Note that $\mathbb{E}(\hat{\sigma}^2) = \sigma^2\cdot\frac{n-2}{n}$. Thus, $\hat{\sigma}^2$ is a biased estimator of $\sigma^2$. Define, the mean of squared errors $S_R^2 = \frac{n\hat{\sigma}^2}{n-2}=\frac{1}{n-2}\sum_{i=1}^{n}\bigl[Y_i-\hat{\alpha}-\hat{\beta}(x_i-\bar{x})\bigr]^2$ is an unbiased estimator of $\sigma^2$. Equivalently, $\frac{(n-2)S_R^2}{\sigma^2}\sim\chi^2(n-2)$.

**期望的计算一步完成**：$n\hat{\sigma}^2/\sigma^2\sim\chi^2(n-2)$，而 $\chi^2(\nu)$ 的期望是 $\nu$（第 5 讲），所以

$$\mathbb{E}(\hat{\sigma}^2)=\frac{\sigma^2}{n}\,\mathbb{E}\!\left[\frac{n\hat{\sigma}^2}{\sigma^2}\right]=\frac{\sigma^2(n-2)}{n}.$$

**为什么恰好差 $(n-2)/n$**——用自由度的账本数一遍（这是全讲最后一块拼图，也是与往讲对齐的地方）：

> [!IMPORTANT] 重要：自由度 = 观测数 − 被估掉的参数个数
> 残差平方和 $\sum\hat{\epsilon}_i^2$ 名义上有 $n$ 个平方项，但 $\hat\alpha,\hat\beta$ 是**用同一批数据**估出来的，它们对残差强加了**两条线性约束**（正是正规方程）：$\sum\hat{\epsilon}_i=0$ 与 $\sum\hat{\epsilon}_i(x_i-\bar{x})=0$。$n$ 个残差被两条约束拴住，只剩 $n-2$ 个自由变动的维度——所以 $\chi^2$ 的自由度是 $n-2$，$\mathbb{E}$ 也就只有 $\frac{n-2}{n}\sigma^2$。**这条数法与本课三处老账完全一致**：单样本方差 $S^2$ 的 $n-1$（减 $\bar{X}$）；第 16 讲 $SS(E)/(n-m)$（减 $m$ 个组均值）；第 17 讲 $SS(E)/(ab(c-1))$（减 $ab$ 个格子均值）。"观测数 − 参数数"数到底，回归是 $n-2$。
> **$\hat{\sigma}^2$ 的偏差是系统性的**：平均只有真值的 $(n-2)/n$（例题 $n=5$：只有 60%），且永远**低估**。MLE 分母用 $n$ 的代价在此——拟合时"顺手"吃掉了 2 个参数的自由度。修正就是补回比例：$S_R^2=\frac{n}{n-2}\hat{\sigma}^2=\frac{1}{n-2}\sum\hat{\epsilon}_i^2$，$\mathbb{E}(S_R^2)=\sigma^2$ 无偏，且 $\frac{(n-2)S_R^2}{\sigma^2}=\frac{n\hat{\sigma}^2}{\sigma^2}\sim\chi^2(n-2)$（同一个量换个写法）。$n$ 很大时 $(n-2)/n\to1$ 可忽略；$n$ 小（如例题的 5）时偏差三成起，必须修正。图 3 画出这条收敛曲线。

![sigma2hat 的偏差随 n 收缩](img/STA2002-L18-fig03-df-bias.png)

*图 3　$\mathbb{E}(\hat{\sigma}^2)/\sigma^2=(n-2)/n$ 随样本量 $n$ 的收敛（蓝线），绿色水平线是无偏的 $S_R^2$（对任何 $n$ 都恰为 1）。例题的 $n=5$ 落在 $0.6$：MLE 方差估计平均只有真值的六成，要乘 $n/(n-2)=5/3$ 才无偏——这就是第 24 页定义 $S_R^2$ 的动机（数值为解析公式，非模拟；例题点用真实数据）。*

例题数值（我补的）：$S_R^2=\frac{5}{3}\times0.55815=0.93025\approx0.93$。**这个数第 19 讲的 $t$ 统计量会直接用到**（教材 §7.6 的 $T_1,T_2$ 分母里的 $\sqrt{S_R^2}$ 就是它）。

---

## 21. Summary：全讲一张表（讲义第 25 页）

全讲的结论压缩成一张表（转写自讲义第 25 页，记号统一成本笔记的写法）：

| 块 | 内容 |
| --- | --- |
| 模型 | $Y_i=\alpha+\beta(x_i-\bar{x})+\epsilon_i$，$\epsilon_i\overset{\text{i.i.d.}}{\sim}N(0,\sigma^2)$；$x_i$ 固定 |
| 最小二乘 | $\alpha_{LS}=\bar{Y}$，$\beta_{LS}=\dfrac{\sum Y_i(x_i-\bar{x})}{\sum(x_i-\bar{x})^2}$（最小化残差平方和） |
| MLE | $\hat{\alpha}=\alpha_{LS}$、$\hat{\beta}=\beta_{LS}$ 是 $\alpha,\beta$ 的**无偏**估计；$\hat{\sigma}^2=\frac1n\sum(Y_i-\hat{Y}_i)^2$ 是 $\sigma^2$ 的**有偏**估计 |
| 无偏修正 | $S_R^2=\dfrac{n}{n-2}\hat{\sigma}^2=\dfrac{1}{n-2}\sum\hat{\epsilon}_i^2$ 无偏 |
| 分布 | $\hat{\alpha}\sim N\bigl(\alpha,\frac{\sigma^2}{n}\bigr)$；$\hat{\beta}\sim N\bigl(\beta,\frac{\sigma^2}{S_{xx}}\bigr)$；$\dfrac{n\hat{\sigma}^2}{\sigma^2}=\dfrac{(n-2)S_R^2}{\sigma^2}\sim\chi^2(n-2)$ |
| 独立性 | $\hat{\alpha},\hat{\beta},\hat{\sigma}^2$ 互独立（定理 9.3.1） |

对照讲义原文有两处小的措辞差：第 25 页写 $S_R^2=\frac{n}{n-2}\hat{\sigma}^2$，第 24 页写 $S_R^2=\frac{n\hat{\sigma}^2}{n-2}$——同一个式子的两种排版；第 25 页把 MLE 的无偏性集中在 $\hat\alpha,\hat\beta$ 上说、把有偏性集中在 $\hat\sigma^2$ 上说，与本笔记 §15、§16、§20 的展开一致。

---

## 22. 一页纸速查表

| 要什么 | 内容 | 课件位置 |
| --- | --- | --- |
| 角色 | $x$：解释变量（固定常数）；$Y$：响应变量（随机） | 第 2、3 页 |
| 例题 | $(1,1.0),(2,2.0),(3,1.3),(4,3.75),(5,2.25)$，$n=5$，$\bar x=3$，$\bar y=2.06$ | 第 3 页 |
| 残差 | $\hat{\epsilon}_i=y_i-\hat{y}_i$（竖直偏差，带符号）；例题五个：$-0.21,+0.365,-0.76,+1.265,-0.66$ | 第 6 页；数值【补】§13 |
| LS 目标 | $\min_{\alpha,\beta}\sum\bigl(y_i-\alpha-\beta(x_i-\bar{x})\bigr)^2=H(\alpha,\beta)$ | 第 6、8 页 |
| LS 解 | $\hat\alpha=\bar Y$；$\hat\beta=\dfrac{\sum Y_i(x_i-\bar x)}{S_{xx}}=\dfrac{\sum x_iy_i-n\bar x\bar y}{\sum x_i^2-n\bar x^2}$ | 第 10、16 页 |
| 模型 | $Y_i=\alpha+\beta(x_i-\bar x)+\epsilon_i$，$\epsilon_i$ i.i.d. $N(0,\sigma^2)$；$Y_i$ 独立正态 | 第 12 页 |
| MLE | $\hat\alpha=\alpha_{LS}$、$\hat\beta=\beta_{LS}$、$\hat\sigma^2=\frac1n\sum\hat\epsilon_i^2$ | 第 13 页 |
| MLE=LS 的理由 | $l=-\frac n2\log(2\pi\sigma^2)-\frac{H}{2\sigma^2}$，$H$ 前是负号：固定 $\sigma^2$ 时最大化 $l$ $\iff$ 最小化 $H$ | 第 14 页；点破【补】§11 |
| 计算公式 | $\hat\beta=\dfrac{\sum x_iy_i-n\bar x\bar y}{\sum x_i^2-n\bar x^2}$；$n\hat\sigma^2=\sum y_i^2-\frac{(\sum y_i)^2}{n}-\hat\beta\sum x_iy_i+\hat\beta\frac{(\sum x_i)(\sum y_i)}{n}$ | 第 16 页；教材 (6.5-4) |
| 例题答案 | $\hat\alpha=2.06$，$\hat\beta=0.425$，$\hat\sigma^2=0.55815\approx0.558$；线 $y=0.785+0.425x$，必过 $(3,2.06)$ | 第 17 页（σ̂² 代入式有笔误 ⚠️） |
| 正态性工具 | 定理 5.5-1：独立正态的线性组合 $\sum c_iY_i\sim N(\sum c_i\mu_i,\sum c_i^2\sigma_i^2)$ | 第 18 页 |
| $\hat\alpha$ 分布 | $\bar Y\sim N(\alpha,\sigma^2/n)$；例题 $\sigma^2/5$ | 第 19 页 |
| $\hat\beta$ 分布 | $\hat\beta\sim N(\beta,\sigma^2/S_{xx})$；例题 $\sigma^2/10$ | 第 20 页 |
| 三个二次型 | $Q\sim\chi^2(n)$；$Q_1=\bigl(\frac{\hat\alpha-\alpha}{\sigma/\sqrt n}\bigr)^2$、$Q_2=\bigl(\frac{\hat\beta-\beta}{\sigma/\sqrt{S_{xx}}}\bigr)^2$ 各 $\sim\chi^2(1)$ | 第 21 页 |
| 分解 | $Q=Q_1+Q_2+Q_3$，$Q_3=\frac{n\hat\sigma^2}{\sigma^2}\ge0$；交叉项消失 = 正规方程 | 第 23 页 |
| 分解定理 | 定理 9.3.1：独立性白送 + 自由度相减（$k=3$ 时 $n-1-1=n-2$） | 第 22 页 |
| 方差估计 | $\mathbb{E}(\hat\sigma^2)=\frac{n-2}{n}\sigma^2$（有偏）；$S_R^2=\frac{n}{n-2}\hat\sigma^2$ 无偏；$\frac{(n-2)S_R^2}{\sigma^2}\sim\chi^2(n-2)$ | 第 24 页 |
| 例题补充数 | $S_R^2=0.93025$；$r=0.6268$；$R^2=0.3929$；$S_{xx}=10$，$S_{xy}=4.25$，$S_{yy}=4.597$ | 【补】§13、§20 |

**例题答案（考前对照用）：**

| 量 | 值 | 出处 |
| --- | --- | --- |
| 五个和 | $\sum x_i=15$，$\sum y_i=10.3$，$\sum x_i^2=55$，$\sum y_i^2=25.815$，$\sum x_iy_i=35.15$ | 第 17 页 ✓（逐项复算一致） |
| $\hat{\alpha}$ / $\hat{\beta}$ | $2.06$ / $0.425$（三条路互证） | 第 17 页 ✓ |
| $\hat{\sigma}^2$ | $0.55815\approx0.558$（定义式与 p16 公式两条路一致） | 第 17 页 ✓（代入式笔误已修正） |
| 回归线 | $y=2.06+0.425(x-3)=0.785+0.425x$，过 $(3,2.06)$ | 第 17 页 ✓ |
| 残差平方和 | $2.79075$；试探线 $0.75x$ 的为 $4.0275$ | 【补】§3、§13 |
| $S_R^2$ | $0.93025\approx0.93$ | 【补】§20 |
| $r$ / $R^2$ | $0.6268$ / $0.3929$ | 【补】§13 |

**四个最常错的点：**

1. **把 $\hat{\sigma}^2$ 的分母写成 $n-2$。** MLE 的分母是 $n$（第 13 页定义如此）；$n-2$ 是**修正之后**的 $S_R^2$ 的分母。两步别混（§10、§20）。
2. **$\alpha$ 的含义按老截距记。** 中心化模型里 $\alpha$ 是"$x=\bar x$ 处的均值"，不是 $x=0$ 处的截距；$x=0$ 处的截距是 $\alpha+\beta\bar{x}$（例题 $2.06-0.425\times3=0.785$）。问"$\hat\alpha$ 服从什么分布"时，$\hat\alpha=\bar Y$ 只在**中心化**写法下成立（§6、§9、§15）。
3. **$\hat\beta$ 的方差分母写错。** 是 $S_{xx}=\sum(x_i-\bar x)^2$（例题 $10$），不是 $n$、不是 $S_{xx}/n$、也不是 $\sum x_i^2$（§16）。
4. **独立性外推。** "$\hat\alpha,\hat\beta,\hat\sigma^2$ 互独立"到"任何派生量之间也独立"是错的：拟合值 $\hat Y_i$ 与 $\hat\alpha,\hat\beta$ 不独立；非正态噪声下连"零协方差=独立"都失效（§19 CAUTION）。

---

## 23. 本讲核心直觉（考前回顾用）

1. **回归是 ANOVA 的连续版**：两者都是"均值结构 + 正态噪声"。ANOVA 的均值由**离散标签**决定，回归的均值由**连续数值**线性决定；第 16 讲比较 $m$ 个均值，本讲估一条线，第 19 讲检验"$\beta$ 是不是 0"。
2. **中心化移位是全讲最省力的一步**：把线写成 $\hat y=\alpha+\beta(x-\bar x)$ 后，$\sum(x_i-\bar x)=0$ 让 $\alpha$ 的方程一步解出、交叉项全灭、$\hat\alpha$ 的无偏性白送。斜率不变，只是截距换了记账点。
3. **MLE = LS 不是巧合，是一个负号**：正态似然的对数里均值结构部分是 $-\frac{H}{2\sigma^2}$，最大化时负号把"最大"翻成"最小"。任何"正态噪声 + 均值结构"的模型（ANOVA、回归）都自动继承这条：最小化残差平方和 = 最大似然。
4. **$\alpha$ 的身份变了**：中心化后 $\alpha$ 是直线在 $x=\bar x$ 处的高度，回归线**必过 $(\bar x,\bar y)$**；$\hat\alpha=\bar Y\sim N(\alpha,\sigma^2/n)$ 与单样本均值分布一字不差——因为中心化后它**就是**样本均值。
5. **两个估计量的精度由两个不同的分母决定**：$\hat\alpha$ 靠 $n$（点数），$\hat\beta$ 靠 $S_{xx}$（点的分散度）。$x$ 铺得开，斜率才看得清；$x$ 挤成一团，$S_{xx}\to0$，斜率不可估。
6. **$\hat\sigma^2$ 的自由度是 $n-2$，因为 $\hat\alpha,\hat\beta$ 先吃掉 2 维**：两条正规方程（$\sum\hat\epsilon_i=0$、$\sum\hat\epsilon_i(x_i-\bar x)=0$）是那 2 维约束的显式形式。与 $S^2$ 的 $n-1$、ANOVA 的 $n-m$ 是同一条数法。
7. **分解定理一次给两样**：定理 9.3.1 同时送出独立性（$\hat\alpha,\hat\beta,\hat\sigma^2$ 互独立）与分布（$\chi^2(n-2)$）。几何版：$n$ 个正交方向，2 个被截距、斜率占用，余下 $n-2$ 维属于残差。
8. **几何准则最终有了统计户口**：第 3–8 页的 LS 是纯几何动作（任何数据都做得到），第 11 页证明它就是正态下的 MLE，第 24 页再补上"MLE 版方差有偏、要乘 $n/(n-2)$"。三步合起来才是完整的估计理论。

---

## 24. 中英术语对照

| 英文 | 中文 | 一句话 |
| --- | --- | --- |
| simple linear regression model | 简单线性回归模型 | $Y_i=\alpha+\beta(x_i-\bar x)+\epsilon_i$，$\epsilon_i$ i.i.d. $N(0,\sigma^2)$；"simple"= 只有一个解释变量 |
| explanatory / predictor / independent variable | 解释变量（预测变量/自变量） | 事先已知、用来解释 $Y$ 的 $x$；本讲视为固定常数 |
| response / dependent variable | 响应变量（因变量） | 被预测的随机变量 $Y$ |
| scatter plot | 散点图 | 每个观测 $(x_i,y_i)$ 画一个点，回归的第一站 |
| fitted value $\hat y_i$ | 拟合值 | 把 $x_i$ 代入拟合直线得到的预测值 |
| residual $\hat\epsilon_i$ | 残差 | $y_i-\hat y_i$，点到线的竖直带符号偏差 |
| least squares regression line | 最小二乘回归线 | 使残差平方和最小的直线 |
| least squares estimator | 最小二乘估计量 | $(\alpha_{LS},\beta_{LS})$，目标函数的最小值点 |
| $\operatorname*{argmin}$ | 最小值点 | 使 $f(\theta)$ 取最小值的自变量取值 |
| normal equations | 正规方程 | 两个偏导为零的方程组；残差的正交性是它的化身 |
| sample moment | 样本矩 | $\bar y,\bar x,\sum y_i^2,\sum x_iy_i,\sum x_i^2$ 这类原始和 |
| likelihood function $L$ / log-likelihood $l$ | 似然函数 / 对数似然 | 联合密度看作参数的函数 / 其对数 |
| maximum likelihood estimator (MLE) | 最大似然估计量 | 使似然最大的参数值；正态下 $\hat\alpha=\hat\beta=$ LS |
| linear combination | 线性组合 | $\sum c_iY_i$；独立正态的组合仍正态（定理 5.5-1） |
| quadratic form | 二次型 | 随机变量的加权平方和；平方和是其特例 |
| decomposition $Q=Q_1+Q_2+Q_3$ | 二次型分解 | 定理 9.3.1 的舞台：独立性 + 自由度相减 |
| degrees of freedom | 自由度 | 平方和里独立信息项的个数；$n-2$ |
| biased / unbiased estimator | 有偏 / 无偏估计量 | 期望 $\neq$ / $=$ 真值；$\hat\sigma^2$ 有偏，$S_R^2$ 无偏 |
| mean of squared errors $S_R^2$ | 均方误差 | $\frac{1}{n-2}\sum\hat\epsilon_i^2$，$\sigma^2$ 的无偏估计，第 19 讲的主力 |
| correlation coefficient $r$ | 相关系数 | $S_{xy}/\sqrt{S_{xx}S_{yy}}$，线性关系强弱（讲义未出现，【补】） |
| coefficient of determination $R^2$ | 决定系数 | $r^2$，直线解释掉的 $y$ 总变差比例（【补】） |

---

## 25. 附：本笔记相对讲义的补充与说明（诚实备注）

### 发现的课件问题

1. **⚠️ 第 17 页 $\hat{\sigma}^2$ 的代入式丢了两个 $n$（影响答案）。**
   - **位置**：讲义第 17 页第三个公式的中间步骤。
   - **原文**：$\hat{\sigma}^2=\dfrac{25.815}{n}-(10.3)^2-0.425\cdot\dfrac{35.15}{n}+0.425\cdot15\cdot10.3=0.558$。
   - **应为**：$\hat{\sigma}^2=\dfrac{25.815}{n}-\Bigl(\dfrac{10.3}{n}\Bigr)^{\!2}-0.425\cdot\dfrac{35.15}{n}+0.425\cdot\dfrac{15}{n}\cdot\dfrac{10.3}{n}$（即按第 16 页公式用 $\bar y=10.3/n=2.06$、$\bar x=15/n=3$ 代入），数值 $0.55815\approx0.558$ 不变。
   - **判据**：字面代入原式得 $-38.25225$，与该页自己给出的答案 $0.558$ 矛盾；按第 16 页公式（以 $\bar y,\bar x$ 书写）代入得 $0.55815$，吻合；教材式 (6.5-4)（p278）与第 16 页公式恒等，可交叉验证；同页 $\hat\beta$ 行的 "$15\cdot10.3/n$"（对应 $n\bar x\bar y=30.9$）只除一次 $n$ 且自洽，说明 $\hat\sigma^2$ 行是抄写遗漏。已就近在 §13 用 WARNING 更正。
2. **定理编号写法与教材不一致（不影响内容）。**
   - **位置**：讲义第 18、22 页："Theorem 5.5-1"、"Theorem 9.3.1"。
   - **原文/应为**：教材里写作 Theorem 9.3-**1**（连字符），第 22 页的 "9.3.1" 是点号版；查教材第 9 章按 "9.3-1" 找。Theorem 5.5-1 的写法与教材一致。内容上两页定理陈述我逐字核对过：第 22 页与教材、与第 16 讲第 10 页（当时无编号）完全一致。
3. **第 10 页推导里的记号跳跃（影响初读）。**
   - **位置**：讲义第 10 页第一行："$\sum y_i = n\alpha + \beta\sum(x_i-\bar x)=n\alpha \Rightarrow \alpha_{LS}=\frac1n\sum Y_i=\bar Y$"。
   - **判据**：同一行左边用小写 $y_i$、箭头后突然跳到大写 $Y_i$，而大小写之别到第 11 页才解释。不熟这套记号的读者会在这里卡住。本笔记把"估计值 vs 估计量"的切换提前到 §7 的推导语境里说了一句，并在 §8 整节展开。
4. **第 14 页的"因此"跨度过大（MLE=LS 没有点破）。**
   - **位置**：讲义第 14 页末行："Therefore, $\hat\alpha=\alpha_{LS}$ and $\hat\beta=\beta_{LS}$ are MLEs of $\alpha$ and $\beta$"。
   - **判据**：从 $l=-\frac n2\log(2\pi\sigma^2)-\frac{H}{2\sigma^2}$ 到"MLE = LS"之间缺一句"$H$ 前是负号，固定 $\sigma^2$ 时最大化 $l$ $\iff$ 最小化 $H$"。教材 p276 有原话点破（"…are also called least squares estimates"）。已在 §11 用 IMPORTANT 补齐。

### 我补充的内容（逐条指回正文）

| 编号 | 内容 | 位置 |
| --- | --- | --- |
| D1 | 教材 §6.5 / §7.6 的节号、页码与同构性核对；教材 p276 "MLE also called least squares estimates" 原话 | 元信息、§11 |
| D2 | 定理 9.3-1 的三次使用谱系（L16 未编号 → 教材中介 L17 → 本讲编号）与教材 Ch09 中的出处 | §0.2、§18 |
| D3 | 试探线 $0.75x$ 的五个残差与平方和 $4.0275$（对比 LS 的 $2.79075$） | §3 alert |
| D4 | 图 1（散点 + 两线 + $(\bar x,\bar y)$ 十字）与图 2（残差逐点标注）的重画 | §3、§4 |
| D5 | $\epsilon_i$（真误差）与 $\hat\epsilon_i$（残差）的记号区分 | §4 alert |
| D6 | 中心化移位"为什么聪明"的三点总结（解耦、交叉项、无偏性）与教材同一步的重参数化对照 | §6 alert |
| D7 | $S_{xx},S_{xy}$ 缩写与 $\beta_{LS}=S_{xy}/S_{xx}$ 的写法 | §7 |
| D8 | $H$ 的 Hessian 正定（唯一全局最小）的验证 | §7 末 |
| D9 | 估计值 vs 估计量的记号法展开（大写/小写的两种身份） | §8 |
| D10 | "为什么要立模型"与四条噪声假设各管什么；$\alpha$ 新旧含义、回归线过 $(\bar x,\bar y)$ | §9 |
| D11 | $\hat\sigma^2$ 分母 $n$ 与"减参数个数"的直觉预热 | §10 alert |
| D12 | MLE=LS 的符号点破（IMPORTANT） | §11 |
| D13 | 二阶条件的显式计算（$-n^3/(2H^2)<0$；例题值 $-8.02$） | §11 alert |
| D14 | $\hat\sigma^2$ 计算公式的来历与教材 (6.5-4) 的恒等对照 | §12 |
| D15 | 五个和的逐项计算表、回归线必过 $(\bar x,\bar y)$ 的验证、拟合值/残差/平方和的第二条计算路 | §13 |
| D16 | ⚠️ p17 笔误的完整勘误（WARNING） | §13 |
| D17 | $S_R^2=0.93025$、$r=0.6268$、$R^2=0.3929$ 及其含义 | §13 alert |
| D18 | 定理 5.5-1 与 Corollary 5.5-1（$\bar X$ 分布）的关系 | §14 |
| D19 | $\hat\alpha$ 分布的三点解读（无偏机制、与 L4/L5 的衔接、$\alpha$ 的几何含义） | §15 |
| D20 | $S_{xx}$ 与实验设计（斜率精度的命根） | §16 alert |
| D21 | 三个二次型逐个的推导来源；"还没有新定理"的定位 | §17 |
| D22 | 定理 9.3.1 的逐条拆解（三个前提、两个结论、"白送"的含义） | §18 |
| D23 | 恒等式插入 → 三枚交叉项逐一归零（两枚正是正规方程）的完整推导 | §19 |
| D24 | 正交变换论证（独立性 + $\chi^2(n-2)$ + 自由度的几何意义一次讲透） | §19 alert |
| D25 | 独立性结论的边界（CAUTION：拟合值不独立、非正态下失效） | §19 alert |
| D26 | 自由度账本与三处老账（$S^2$、L16、L17）的统一数法（IMPORTANT） | §20 |
| D27 | 图 3（偏差收敛曲线） | §20 |
| D28 | 例题的 $S_R^2=0.93$ 及其与第 19 讲的接口 | §20 |
| D29 | Summary 转写表与两处措辞差说明 | §21 |
| D30 | 速查表、例题答案表、四个易错点 | §22 |
| D31 | 核心直觉 8 条 | §23 |
| D32 | 术语表的 $r$、$R^2$ 等讲义未出现词条 | §24 |

**图片登记**：图 1、图 2、图 3 **三张全部由我绘制**（讲义有 p4、p5 两张统计图，我用真实数据合并重画为图 1；p6 的残差概念无图，我补画为图 2；图 3 是讲义没有的增益图）。生成脚本 `_scripts/STA2002-L18_figs.py`，重跑即可复现；图中数值全部来自例题真实数据与本笔记的复算结果，无一处手编。

### 数值核验

下面各条是本笔记新算的、讲义上没有的数，交代它们为什么敢用：

- **五个和**：$\sum x_i=15$、$\sum y_i=10.3$、$\sum x_i^2=55$、$\sum y_i^2=25.815$、$\sum x_iy_i=35.15$，逐项手算表见 §13，与讲义第 17 页一致。
- **$\hat\beta$ 三条路**：原始和公式 $(35.15-30.9)/(55-45)=0.425$；中心化定义式 $\sum y_i(x_i-\bar x)/S_{xx}=0.425$；去 $\bar y$ 版（利用 $\sum(x_i-\bar x)=0$）同值。$S_{xx}=10$、$S_{xy}=4.25$。
- **$\hat\sigma^2$ 两条路**：定义式 $\frac15\sum\hat\epsilon_i^2=2.79075/5=0.55815$；第 16 页公式 $5.163-4.2436-2.98775+2.6265=0.55815$。一致。**p17 字面代入得 $-38.25225$**（勘误判据，见课件问题 1）。
- **残差与正交性**：$\hat\epsilon_i=(-0.21,\,0.365,\,-0.76,\,1.265,\,-0.66)$；$\sum\hat\epsilon_i=0$（$-4.4\times10^{-16}$）、$\sum\hat\epsilon_i x_i=0$（$2.2\times10^{-15}$）、$\sum\hat\epsilon_i(x_i-\bar x)=0$（$3.8\times10^{-15}$，浮点精度内为零）。
- **$S_R^2=\frac53\times0.55815=0.93025$**；$r=\frac{4.25}{\sqrt{10\times4.597}}=0.626833$；$R^2=r^2=0.392919$；$SS_{\text{reg}}=\hat\beta S_{xy}=1.80625$，$SS_{\text{reg}}+SSE=S_{yy}=4.597$（分解自洽）。
- **二次型分解恒等式**：随机生成 2000 组（$n=7$，随机 $x$、随机 $\alpha,\beta,\sigma$）对拍 $Q=Q_1+Q_2+Q_3$，最大相对误差 $1.86\times10^{-15}$——恒等式在浮点上精确成立（§19 第一步的代数，数值兜底）。
- **分布结论的 Monte-Carlo**：取 $n=5,8,20$，各模拟 200000 次（真实 $\alpha,\beta,\sigma$，噪声正态），$\mathbb{E}(\hat\sigma^2)/\sigma^2$ 的模拟值 $0.6013/0.7494/0.9005$ 对理论 $(n-2)/n=0.600/0.750/0.900$；$n\hat\sigma^2/\sigma^2$ 的均值 $3.007/5.995/18.011$ 对理论 $n-2$，方差 $5.980/12.023/36.052$ 对理论 $2(n-2)$；KS 检验（对 $\chi^2(n-2)$）$p$ 值 $0.089/0.243/0.678$，无一拒绝。§20 的两条结论（有偏因子与 $\chi^2(n-2)$）数值上成立。
- **教材式 (6.5-4) 交叉验证**：$n\hat\sigma^2=25.815-\frac{10.3^2}{5}-0.425\times35.15+0.425\times\frac{15\times10.3}{5}=2.79075$，与定义式同值——p16 公式与教材公式恒等的直接证据（也是课件问题 1 的判据之一）。

### 与上一讲（第 17 讲）的对账

| 第 17 讲（两因素 ANOVA）留下的线 | 本讲是否接上 |
| --- | --- |
| 第 17 讲第 42 页 Summary 只列了模型、三个假设、三个 $F$ 检验与"先测交互再测主效应"的顺序，**没有预告下一讲** | **未命中**。与 L15→L16 一样，本讲的衔接由我在 §0.2 自接 |
| 加法模型 $\mu_{ij}=\mu+\alpha_i+\beta_j(+\gamma_{ij})$、$\epsilon_{ij}$ i.i.d. $N(0,\sigma^2)$ | **命中（同构）**。本讲 $Y_i=\alpha+\beta(x_i-\bar x)+\epsilon_i$ 是同一骨架：均值结构 + 正态噪声；$x$ 从离散标签换成连续数值（§0.2 对照表） |
| 第 17 讲的 $F$ 检验依赖 $SS(A)/SS(B)/SS(E)$ 互独立且各为 $\chi^2$ | **命中（同源）**。教材里这一步正是定理 9.3-1 证的；本讲第 22 页把这条定理原样搬来分解 $Q$（§18） |
| 第 17 讲的"Student 定理 → $\bar X_{i\cdot}\sim N(\mu+\alpha_i,\sigma^2/b)$ → 平方和"路线 | **命中（同法）**。本讲 §15–§16 用定理 5.5-1 推 $\hat\alpha,\hat\beta$ 的分布，是同一招：**线性组合的正态性** |
| 第 16 讲第 10 页 "A Useful Theorem"（无编号） | **命中（同一页定理）**。本讲第 22 页逐字同文、首次编号 Theorem 9.3.1（§18 对过原文） |

### 本讲的"够 / 不够"

**够（讲足了的部分）：**

- **优化问题的求解全程无跳步**：第 8 页的变形动机明确（$\alpha_{new}-\beta\bar x=\alpha_{old}$ 写清了新旧截距关系），第 9–10 页两个偏导、两个正规方程、两步化简全给出，$\sum(x_i-\bar x)=0$ 的关键作用看得见。
- **MLE 三件套的证明完整**：似然、对数似然、对 $\sigma^2$ 求偏导、二阶条件 Remark 一条不缺——比很多教材课件只给结论要负责（教材 §7.6 甚至把独立性证明推给了另一本书，讲义用定理 9.3.1 现场补上了）。
- **$\hat\alpha,\hat\beta$ 的分布推导只用一页定理**：定理 5.5-1 一用就出，$\mathbb{E}$ 与 $\mathrm{Var}$ 的每一步都写了。
- **二次型分解的账目清楚**：$Q,Q_1,Q_2$ 的 $\chi^2$ 来源（§17）、$Q_3$ 的定义与非负性（第 22 页末）、分解恒等式与 $k=3$ 的套用（第 23 页）环节齐全。
- **例题小而全**：五个点、五个和、三件套数值、回归线，手算两分钟走完全程，适合当模板背。

**不够（按重要性排序）：**

1. **只有点估计，没有任何区间与检验**。教材 §7.6 的核心内容（$T_1,T_2$ 统计量、$\alpha,\beta$ 的置信区间、均值响应的置信区间、新观测的预测区间）全部留给第 19 讲；本讲只在第 18 页说了一句动机（"To construct confidence intervals…"）。
2. **MLE=LS 的符号关系没说破**（第 14 页）。一个负号的事，却是全讲的枢纽；不看教材 p276 的读者未必意识到"最小二乘"在这里被证明了是"正态下的最优"。§11 已补。
3. **$\hat\sigma^2$ 有偏的原因只给了期望没有给原因**（第 24 页）。"为什么是 $n-2$"、"为什么 MLE 偏小"没有解释；§20 的自由度账本与"参数吃掉维度"是补的。
4. **散点图之外无任何诊断**。残差图（教材 Figure 6.5-2 专门画过）、残差和为零的检查、非线性迹象的识别，讲义一概未提；回归的前提（独立/正态/同方差）只在第 12 页的模型定义里隐含，没有像 L16 那样列"违反会怎样"。
5. **$r$ 与 $R^2$ 完全缺席**。拟合优度、相关系数、"直线解释了多少变差"一个字没有——读例题时无法回答"这条线拟合得好不好"（§13 补了数：$R^2=0.39$，坦白说拟合得一般）。
6. **没有练习题**。教材 §6.5 有 6.5-1（证明残差和为零）、6.5-2（过原点回归，且点名定理 9.3-1）、6.5-3 等现成题，讲义一道没选。残差和为零那条（$\sum\hat\epsilon_i=0$）讲义也只字未提，而它是 §19 交叉项消失的关键之一。
7. **"简单"二字的边界没划**：多元回归、线性模型（对参数线性 $\neq$ 对 $x$ 线性，教材 Remark 讲了）、过原点回归（教材 6.5-2）都没碰；$x_i$ 是否可以重复（例题五个 $x$ 互不相同，$S_{xx}>0$ 的最低要求）也没有说。

**如果只做三件事，建议这三件：**

1. **把例题从头手算一遍**（不看 §13）：五个和 → $\hat\alpha,\hat\beta,\hat\sigma^2$ → 回归线 → 五个残差 → 验证 $\sum\hat\epsilon_i=0$ 且 $\sum\hat\epsilon_i^2/5=0.55815$。这十分钟做完，p16–p17 的公式就长在手上了。
2. **对着 $l=-\frac n2\log(2\pi\sigma^2)-\frac{H}{2\sigma^2}$ 说一遍"为什么 MLE=LS"**，再对 $v=\sigma^2$ 求一次二阶导确认全局最大（§11）。考试问"证明 $\hat\alpha=\bar Y$ 是 MLE"，答案就是这两步。
3. **把 $n\hat\sigma^2/\sigma^2\sim\chi^2(n-2)$ 的"2"数出来**：写出两条正规方程（$\sum\hat\epsilon_i=0$、$\sum\hat\epsilon_i(x_i-\bar x)=0$），说明每个残差被 2 条约束拴住；再顺手算例题的 $S_R^2=0.93$（§20）。下一讲第一个 $t$ 统计量的分母就是它。
