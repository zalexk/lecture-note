# STA2002 · Probability and Statistics II

概率与统计 II。

| 项目 | 内容 |
| --- | --- |
| 课程代码 | STA2002 |
| 课程名称 | Probability and Statistics II |
| 授课教师 | Zhenxing Guo、Ka Wai Tsang（SDS, CUHK-Shenzhen） |
| 主要教材 | Hogg, Tanis & Zimmerman, *Probability and Statistical Inference*（9th ed., Pearson, 2015） |

## 本课程笔记

| 讲次 | 主题 | 对应课件 |
| --- | --- | --- |
| [Lecture 1 引言与预备知识](/STA2002-Probability-and-Statistics-II/lecture1-introduction-and-preliminary) | Introduction and Preliminary | Lecture 1（36 页） |
| [Lecture 2 参数估计 I](/STA2002-Probability-and-Statistics-II/lecture2-parameter-estimation-i) | Parameter Estimation I | Lecture 2（19 页） |
| [Lecture 3 参数估计 II](/STA2002-Probability-and-Statistics-II/lecture3-parameter-estimation-ii) | Parameter Estimation II | Lecture 3（18 页） |
| [Lecture 4 置信区间 I](/STA2002-Probability-and-Statistics-II/lecture4-confidence-interval-i) | Confidence Interval I | Lecture 4（17 页） |
| [Lecture 5 置信区间 II](/STA2002-Probability-and-Statistics-II/lecture5-confidence-interval-ii) | Confidence Interval II | Lecture 5（31 页） |
| [Lecture 6 假设检验 I](/STA2002-Probability-and-Statistics-II/lecture6-hypothesis-testing-i) | Hypothesis Testing I | Lecture 6（28 页） |
| [Lecture 7 假设检验 II](/STA2002-Probability-and-Statistics-II/lecture7-hypothesis-testing-ii) | Hypothesis Testing II | Lecture 7（21 页） |
| [Lecture 8 假设检验 III](/STA2002-Probability-and-Statistics-II/lecture8-hypothesis-testing-iii) | Hypothesis Testing III | Lecture 8（17 页） |
| [Lecture 9 假设检验 IV](/STA2002-Probability-and-Statistics-II/lecture9-hypothesis-testing-iv) | Hypothesis Testing IV（功效函数与样本量） | Lecture 9（42 页） |
| [Lecture 10 顺序统计量](/STA2002-Probability-and-Statistics-II/lecture10-order-statistics) | Order Statistics | Lecture 10（17 页） |
| [Lecture 11 分位数与 Q-Q 图](/STA2002-Probability-and-Statistics-II/lecture11-quantile-and-qq-plots) | Quantile and Q-Q Plots | Lecture 11（18 页） |
| [Lecture 12 无分布置信区间](/STA2002-Probability-and-Statistics-II/lecture12-distribution-free-confidence-interval) | Distribution-free Confidence Interval | Lecture 12（18 页） |
| [Lecture 13 符号检验与 Wilcoxon 符号秩检验](/STA2002-Probability-and-Statistics-II/lecture13-sign-test-and-wilcoxon-signed-rank-test) | Sign Test & Wilcoxon Signed Rank Test | Lecture 13（21 页） |
| [Lecture 14 拟合优度检验](/STA2002-Probability-and-Statistics-II/lecture14-goodness-of-fit-test) | Goodness-of-Fit Test | Lecture 14（26 页） |
| [Lecture 15 齐性检验与独立性检验](/STA2002-Probability-and-Statistics-II/lecture15-homogeneity-and-independence) | Test for Homogeneity and Test for Independence | Lecture 15（21 页） |
| [Lecture 16 单因素方差分析与 F 检验](/STA2002-Probability-and-Statistics-II/lecture16-one-way-anova-and-f-test) | One-way ANOVA and F Test | Lecture 16（16 页） |
| [Lecture 17 双因素方差分析](/STA2002-Probability-and-Statistics-II/lecture17-two-way-anova) | Two-way ANOVA | Lecture 17（42 页） |
| [Lecture 18 简单线性回归](/STA2002-Probability-and-Statistics-II/lecture18-introduction-to-regression) | Introduction to Regression | Lecture 18（25 页） |
| [Lecture 19 回归的置信区间与预测区间](/STA2002-Probability-and-Statistics-II/lecture19-more-regression) | More Regression | Lecture 19（17 页） |
| [Lecture 20 似然比检验](/STA2002-Probability-and-Statistics-II/lecture20-likelihood-ratio-test) | Likelihood Ratio Test | Lecture 20（21 页） |

::: tip 这门课的主线
第 1 讲把「随机变量 — 分布 — 矩 — 三大抽样分布 — 极限定理」这条链条补齐，第 2–3 讲做**点估计**，第 4–5 讲做**区间估计**，第 6–9 讲做**假设检验**。

三件套（点估计 / 区间估计 / 假设检验）之间其实共用同一批工具：**枢轴量（pivot）**。第 4 讲把它显式化之后，第 6 讲的检验统计量基本就是「把枢轴量里的未知参数换成假设值」。所以第 4 讲是这门课的分水岭，前面读慢了不亏。

假设检验这四讲的分类维度是逐步展开的：第 6 讲按「$\sigma^2$ 已知 / 未知」分两个 case（单个均值），第 7 讲换成「两个样本的结构关系」（是否配对、方差是否相等），第 8 讲讲**比例**——那一讲整讲没有 $t$ 分布，因为 $H_0:p=p_0$ 把分母也定死成了已知常数。第 9 讲则从「拿到数据之后拒不拒」翻到**事前设计**：功效函数 $K(\mu)=\Pr(\text{拒绝};\mu)$ 是一条曲线，$\alpha$ 与 $1-\beta$ 只是它上面两个读数，而样本量 $n$ 是唯一能同时按住两类错误的旋钮。

第 10–13 讲换了轨道：不再假设总体属于某个分布族，只留「连续」这一条。地基是第 10 讲的**顺序统计量**——把「排第几」翻译成「数个数」，于是 $F(X_{(k)})\sim\mathrm{Beta}(k,n-k+1)$，$E[F(X_{(k)})]=\frac{k}{n+1}$。第 11 讲用这条均值公式造出**样本分位数**与 **Q-Q 图**（$\frac{k}{n+1}$ 这个取点约定就来自它）；第 12 讲把它变成**与分布无关的置信区间**，置信系数 $\Pr(i\le W\le j-1)$ 里一个未知参数都没有；第 13 讲再变成**与分布无关的检验**——符号检验用的还是同一个二项分布，Wilcoxon 符号秩检验则多要一条对称性假设，用它在对称总体上换到约两到三倍的功效。

读这四讲要盯住同一个代价：**离散**。覆盖率与显著性水平都只能取有限个值，名义 $95\%$ / $5\%$ 常常够不到，只能取最接近且不越过它的一档——这与第 9 讲比例检验那节的坑是同一件事。

第 14–16 讲换回**有分布**的路子，但用的是另一套算法：**平方和分解 + 数自由度**。第 14 讲把取值范围切成 $k$ 个箱，比 $(O_i-E_i)^2/E_i$，得 $\chi^2(k-1)$（估了 $d$ 个参数就减 $d$）；第 15 讲把"一组数据"换成"一张 $k\times h$ 的列联表"，期望数变成 $n_{i\cdot}n_{\cdot j}/n$，自由度变成 $(k-1)(h-1)$——齐性检验与独立性检验在这一层是**同一个检验**，差别只在行合计是谁定的；第 16 讲把同样的分解推到连续响应变量上，$SS(TO)=SS(T)+SS(E)$，两个均方相除得 $F(m-1,n-m)$，这就是单因素方差分析。

第 17–19 讲收尾：第 17 讲把同一套分解推到**两因素**（多出一块交互项 $SS(AB)$，且要先测交互、保留才测主效应）；第 18 讲换到**连续解释变量**的简单线性回归——正态噪声下最小二乘与最大似然重合，$\hat\alpha$、$\hat\beta$、$\hat\sigma^2$ 的分布全部到手；第 19 讲用它们给 $\alpha$、$\beta$、均值响应 $\mu(x)$ 与新观测 $Y_{n+1}$ 建区间，置信区间与预测区间差在根号里多出的那个 $1$。

三讲的共同骨架是"**先分解，再数自由度，最后查表**"。理解这一层之后，$\chi^2$ 与 $F$ 就不再是两张要背的表，而是同一台机器在两个场景下的输出——第 16 讲还会验证 $m=2$ 时 $F$ 恰好等于 $t$ 的平方。

第 20 讲收口：似然比检验（LRT）把前面学过的检验装回同一台机器——$z$、$t$、$\chi^2$、$F$ 的临界域都能写成 $\Lambda\leq k$ 的形式，教材还点名回归与方差分析的检验也属这一家族。要注意讲义用的等尾边界是对严格 LRT 的「轻微修改」，两者并不完全等价——这是本讲最容易被抹掉的一层。
:::

::: warning 阅读提示
各篇笔记正文按**讲义的页序**组织，节标题后标了课件页码（如 `（p.6-11）`），方便对回原课件。文末的「诚实备注」会逐条列出课件笔误、由我补充或复算的内容。
:::
