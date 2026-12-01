---
title: Lecture 19 回归的置信区间与预测区间（More Regression）
---

# STA2002 概率与统计 II · 第 19 讲笔记
## More regression（回归里的置信区间与预测区间：对谁建区间、宽窄差在哪）

> 授课：Zhenxing Guo、Ka Wai Tseng（香港中文大学（深圳）数据科学学院，2026 年 12 月）
> 教材：Hogg, Tanis & Zimmerman (2015) *Probability and Statistical Inference*, 9th ed., Pearson。讲义第 2 页写 "Suggested reading: Chapter 7.6 of the textbook"，我在教材目录核对过：第 7 章 Interval Estimation 的目录里正是 **7.6\* More Regression**（带星号的可选节，正文 p346–353，习题 7.6-1 至 7.6-20 在 p353–355）。教材这一节与讲义讲同一套内容（CI for $\alpha,\beta$、CI for $\mu(x)$、PI），但**例题不同**（教材 Example 7.6-1 用的是 6.5-1 的 ACT/期末成绩数据，不是讲义的五个点）；教材另有讲义没有的三样东西：**"these bands are narrowest at $x=\bar x$" 的原话（教材 p350）**、**pointwise confidence band 与 prediction band 的定义（p350，配 Figure 7.6-1）**，以及恒等式 **$d^2=c^2+n\hat\sigma^2/(n-2)$**（p349–350，即"PI 的方差比 CI 恒多出一整份 $S_R^2$"）。记号差异：教材用 $\gamma$ 作置信水平，讲义用 $\alpha$。
> 材料构成：讲义 `Lecture19 - More regression.pdf`（**17 页**），笔记内容**完全基于课件（PDF）整理**，本讲没有收到板书，全文没有 `【板书 NN】` 标记；凡属我补充、推导或复算的部分，一律用 alert 或文末诚实备注的 D 编号标出。
> **组织方式**：正文按讲义页序（p1 → p17）撰写，**页码无错位**（页脚 $1/17$ 至 $17/17$ 逐一核对过），也没有复制页。上一讲（L18）的 running example（$x:1$–$5$，$y:1.0,2.0,1.3,3.75,2.25$）与本讲例题是**同一批数据**，$\hat\alpha=2.06$、$\hat\beta=0.425$、$\hat\sigma^2=0.558$ 直接沿用 L18 第 17 页的结果，本讲不再重算。
> **数值核验**：例题的 $\hat\alpha=2.06$、$\hat\beta=0.425$、$\hat\sigma^2=0.558$（精确 $0.55815$）、$S_R^2=0.93$（精确 $0.93025$）、$\sum(x_i-\bar x)^2=10$、$t_{0.025}(3)=3.182$、四个半宽 $1.37/0.97/1.456/3.397$（前三个讲义给的是 $1.37/0.97/1.456$）我全部复算过；**唯一对不上的数是第 16 页的 PI 半宽 $3.399$，复算应为 $3.397$**（诚实备注第 1 条）。另外我把讲义没给的**四条区间端点全算了出来**（$(0.69,3.43)$、$(-0.546,1.396)$、$(0.39,3.30)$、$(-1.55,5.24)$），并用 `scipy.stats.t.interval` 逐条交叉验证。

---

## 0. 本讲地图（先说清楚这一讲在干什么）

*这一节回答：第 18 讲已经把三个估计量的分布全求出来了，这一讲拿它们干什么；为什么"对 $\mu(x)$ 建区间"和"对 $Y_{n+1}$ 建区间"是两件不同的事；以及为什么全讲 17 页其实只有一个公式形状。*

**三遍阅读路线。** 本讲 17 页里公式只出现一个形状（$\hat\theta\pm t_{\alpha/2}(r)S\sqrt c$），四次套用各换一个 $c$；例题只有一道，却把四个区间全做了一遍。建议分三遍：

| 遍次 | 读哪里 | 读完应该能 |
| --- | --- | --- |
| 第一遍（主线） | §1–§3（外壳与定理）→ §6（例题：$\alpha,\beta$ 的 CI）→ §12（例题：$\mu$ 的 CI 与 PI 对照） | 拿到回归数据，写出四类区间并算出端点 |
| 第二遍（深化） | §4–§5（两个 $c$ 的来历）→ §7–§8（$\operatorname{Var}(\hat Y)$ 与独立性）→ §9–§11（PI 的构造与那个 1） | 解释 PI 为什么比 CI 多一个 1、方差为什么能直接相加 |
| 第三遍（考前） | §0.1 总表 → §13（Summary）→ §14–§15 | 3 分钟默写四个区间，知道每个符号从哪来 |

第一遍可以先跳过 §10–§11 的推导细节：那两节只是把"根号里多一个 1"这件事证出来，结论本身在 §9 就能用了；但第二遍必须回来——**那个 1 是 CI 与 PI 的全部区别**，跳过去就只剩两个记不住的公式。

本讲与第 18 讲的关系一句话：L18 求**分布**（点估计有多随机），本讲用分布造**区间**（随机性有多大、参数/新观测在哪）。而造区间的模板不是新的——就是第 4、5 讲的枢轴量法。

| PDF 页 | 页脚号 | 内容 | 本笔记 | 配图 |
| --- | --- | --- | --- | --- |
| 第 1 页 | 1/17 | 封面 | —— | — |
| 第 2 页 | 2/17 | Introduction（Suggested reading: Chapter 7.6） | §1 | — |
| 第 3 页 | 3/17 | 模型回顾；三个估计量互独立、无偏 | §2 | — |
| 第 4 页 | 4/17 | 三个估计量的分布 | §2 | — |
| 第 5 页 | 5/17 | Useful Theorem（区间的一般形状） | §3 | — |
| 第 6 页 | 6/17 | CI for $\alpha$ | §4 | — |
| 第 7 页 | 7/17 | CI for $\beta$ | §5 | — |
| 第 8 页 | 8/17 | 例题：数据、$S_R^2$、临界值、CI for $\alpha$ | §6 | 图 1 |
| 第 9 页 | 9/17 | 例题：$S_{xx}=10$、CI for $\beta$ | §6 | — |
| 第 10 页 | 10/17 | $\mu(x)$、$\hat Y$ 的期望 | §7 | — |
| 第 11 页 | 11/17 | $\operatorname{Var}(\hat Y)$ 与 CI for $\mu(x)$ | §7 | — |
| 第 12 页 | 12/17 | 例题：$\mu(2.5)$ 的 CI | §8 | — |
| 第 13 页 | 13/17 | CI 与 PI 的对象差别 | §9 | — |
| 第 14 页 | 14/17 | $Y_{n+1}$ 与 $\hat Y$ 独立；差值的分布 | §10 | — |
| 第 15 页 | 15/17 | $T$ 统计量与 PI 公式 | §11 | — |
| 第 16 页 | 16/17 | 例题：$Y_6$ 的 PI，与 CI 对照（**半宽印作 3.399，应为 3.397**） | §12 | 图 2 |
| 第 17 页 | 17/17 | Summary：四组公式 | §13 | — |
| — | — | 速查表、核心直觉、术语对照、诚实备注 | §14–§17 | — |

### 0.1 一句话概括本讲的结构

> [!IMPORTANT]
> **同一套模板（第 5 页定理）用四次，唯一变化是"根号里的 $c$"；CI 与 PI 中心相同、只差宽度，多的那个 1 就是新噪声 $\epsilon_{n+1}$ 的方差 $\sigma^2$。** 四个对象一张表（数值全部来自例题，$n=5$、自由度 $n-2=3$、$95\%$ 水平）：
>
> | 对象 | 是常数还是随机 | 点估计（例题值） | 根号里的 $c$ | 自由度 | 例题 $95\%$ 区间 | 区间在回答什么 |
> | --- | --- | --- | --- | --- | --- | --- |
> | $\alpha$（截距 $=\mu(\bar x)$） | 参数，常数 | $\hat\alpha=2.06$ | $1/n$ | $3$ | $(0.69,\ 3.43)$ | 截距在哪 |
> | $\beta$（斜率） | 参数，常数 | $\hat\beta=0.425$ | $1/S_{xx}$ | $3$ | $(-0.546,\ 1.396)$ | 斜率在哪 |
> | $\mu(x)$（平均响应） | 参数，常数 | $\hat Y=1.8475$（$x=2.5$） | $1/n+(x-\bar x)^2/S_{xx}$ | $3$ | $(0.39,\ 3.30)$ | 这条线上的平均落在哪 |
> | $Y_{n+1}$（新观测） | **随机变量** | $\hat Y=1.8475$（$x_{n+1}=2.5$） | $1+1/n+(x_{n+1}-\bar x)^2/S_{xx}$ | $3$ | $(-1.55,\ 5.24)$ | 下一次观测落在哪 |
>
> 最后一行的根号比第三行**多一个 1**：$1=\operatorname{Var}(\epsilon_{n+1})/\sigma^2$。参数的不确定性随数据增多可以压到 0（$n\to\infty$ 时 CI 半宽 $\to0$），但**一次新观测自带的噪声永远压不掉**（PI 半宽 $\to t_{\alpha/2}(n-2)\,\sigma\ne0$）——这是两类区间在本质上的区别，第 16 页那句 "PI involves additional uncertainty from random noise $\epsilon_{n+1}$" 说的就是它。

### 0.2 与往讲关系最近的接口（这张表是我整理的，讲义没有画）

| 往讲留下的线 | 本讲在哪里接上 |
| --- | --- |
| 第 18 讲 p12 的承诺："Build their confidence intervals or conduct statistical hypothesis tests on $\alpha$ and $\beta$" | **兑现前一半**：本讲把 $\alpha$、$\beta$、$\mu(x)$ 的 CI 与 PI 全部给了；对 $\alpha,\beta$ 的**假设检验整讲没做**——只在 §6 的对偶里露出一条缝（$\beta$ 的区间含 0 $\iff$ 不拒绝 $H_0:\beta=0$） |
| 第 18 讲 p13、p24–25：$\hat\alpha\sim N(\alpha,\sigma^2/n)$、$\hat\beta\sim N(\beta,\sigma^2/S_{xx})$、$(n-2)S_R^2/\sigma^2\sim\chi^2(n-2)$ | §2 逐行照搬。**这三个分布是本讲全部区间的外壳**，本讲没有再证任何分布 |
| 第 18 讲 p22–23：Theorem 9.3.1 证明 $\hat\alpha,\hat\beta,\hat\sigma^2$ **互独立** | §7 的方差相加、§11 的 $t$ 统计量都靠这条独立性；讲义第 3 页只重述结论没回指（CAUTION 见 §7） |
| 第 4、5 讲：枢轴量法建 $t$ 区间，$\dfrac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$ | §3 的 Useful Theorem 就是它的一般版：取 $c=1$、$S^2$ 取样本方差、$r=n-1$，定理一字不差地退化回第 4 讲 Case 2 |
| 第 5 讲：$\sigma^2$ 的置信区间用 $\chi^2(n-1)$ | 本讲同一模板可给 $\sigma^2$ 的区间（$(n-2)S_R^2/\sigma^2\sim\chi^2(n-2)$ 就在眼前），讲义没做，见 §13 与"不够"第 4 条 |
| 第 6–8 讲：$\lvert t\rvert\ge t_{\alpha/2}$ 拒绝 $\iff$ 置信区间不覆盖 $H_0$ 值 | §6 的 alert：$\beta$ 的 $95\%$ 区间 $(-0.546,1.396)$ 含 0，等价于"水平 $0.05$ 下不拒绝 $H_0:\beta=0$"（$T=1.393$、$p=0.258$） |
| 第 18 讲 p8：两种参数化 $\alpha+\beta(x-\bar x)$ 与 $\alpha+\beta x$ 靠 $\alpha_{\text{new}}-\beta\bar x=\alpha_{\text{old}}$ 相连 | 全讲统一用**中心化**写法（这样 $\hat\alpha=\bar Y$ 才成立）；第 17 页 Summary 里 PI 那行写成 $Y_{n+1}=\alpha+\beta x_{n+1}+\epsilon_{n+1}$，是同一种模型的不中心化拼写，见诚实备注第 3 条 |

### 0.3 拿到"对回归里的什么建区间"这类题，怎么走

```mermaid
flowchart TD
    A["回归线已拟合：要对什么建区间？"] --> B{"对象是线上的固定常数，<br/>还是一次还没发生的新观测？"}
    B -- "固定常数：α、β 或 µ(x)" --> C["置信区间 CI<br/>估计量 ± t_{α/2}(n−2) × S_R × √c"]
    C --> D{"是哪一个参数？"}
    D -- "截距 α" --> E["c = 1/n"]
    D -- "斜率 β" --> F["c = 1/Sxx"]
    D -- "平均响应 µ(x)" --> G["c = 1/n + (x−x̄)²/Sxx<br/>x 离 x̄ 越远越宽"]
    B -- "新观测 Y_n+1" --> H["预测区间 PI<br/>同一个公式，根号里多一个 1：<br/>c = 1 + 1/n + (x_n+1−x̄)²/Sxx"]
    H --> I["同一点上 PI 永远比 CI 宽<br/>多出的部分 = 新噪声 σ²"]
    A --> J["顺手可做：σ² 的区间<br/>χ²(n−2) 模板（第 5 讲套路）<br/>讲义没做"]
```

**这张图是我整理的，讲义没有画。** 两个分岔点：对象是常数还是随机变量（决定 CI 还是 PI）、常数是三个参数里的哪一个（决定 $c$）。讲义只在最后一个分岔上给了信息（第 13、16 页的对照），"审题先问对谁建区间"这一步是我补的。

### 0.4 来源标注约定

- 无标记 → 讲义原文或对讲义的直接展开；
- alert → 我补充、推导或复算的内容，标题写明它属于哪一类（补充 / 技巧 / 重要 / 课件笔误 / 注意）；内容较短的补充不占提示框，直接以 **补充：** 开头的段落呈现。两类都会在文末诚实备注的 D 编号里逐条列出；
- 蓝色 `> 原文` 引用块 → 讲义原话（英文照抄，便于对照）。

---

## 1. 引言：把上一讲的三个分布变成区间（讲义第 2 页）

讲义第 2 页原文：

> In this lecture we will discuss confidence intervals in linear regression.
> Suggested reading: Chapter 7.6 of the textbook.

第 18 讲结束时我们手里有三样东西：模型 $Y_i=\alpha+\beta(x_i-\bar x)+\epsilon_i$、三个估计量 $\hat\alpha,\hat\beta,S_R^2$、以及它们各自的分布。**只有点估计没有区间，等于只报了平均数没报误差条**：$\hat\beta=0.425$ 这个数本身说不出"斜率到底稳不稳"。本讲把三个分布用起来，造出四类区间——对 $\alpha$、对 $\beta$、对均值函数 $\mu(x)$ 的置信区间，和对新观测 $Y_{n+1}$ 的预测区间。

先钉死两个术语：

- **置信区间**（confidence interval, CI）是用样本算出的、以指定概率 $100(1-\alpha)\%$ 盖住**未知参数**的随机区间——参数本身是常数，随样本晃动的是区间。
- **预测区间**（prediction interval, PI）是对**随机变量**（本讲是下一次观测 $Y_{n+1}$）造的区间，要回答"下一次观测大概落在哪"。

第 2 页只有这两句引言加一个阅读指引，真正的货从第 3 页开始。

---

## 2. 外壳回顾：模型与三个分布（讲义第 3–4 页）

第 3、4 页是第 18 讲的复述，但它们是本讲每一步的原材料，值得整段重抄一遍。

**模型。** 响应变量 $Y_1,\dots,Y_n$ 满足

$$Y_i=\alpha+\beta(x_i-\bar x)+\epsilon_i,\qquad \epsilon_1,\dots,\epsilon_n\ \overset{\text{i.i.d.}}{\sim}\ N(0,\sigma^2).$$

逐符号过一遍：$x_1,\dots,x_n$ 与 $\bar x=\frac1n\sum_i x_i$ 是**固定、非随机的**（实验者设定的取值，L18 p12 特别强调过这一点）；$Y_i$ 是相互独立的正态随机变量，均值 $\alpha+\beta(x_i-\bar x)$、方差 $\sigma^2$；$\epsilon_i$ 是噪声。注意 $\alpha$ 在这个**中心化**参数化下的含义是"$x=\bar x$ 处的平均响应"（$\mu(\bar x)=\alpha$）——记好这一点，§4 会用它把两个"不同"的区间接成同一个。

**估计量（L18 p13 的 MLE）。**

$$\hat\alpha=\bar Y,\qquad
\hat\beta=\frac{\sum_{i=1}^n Y_i(x_i-\bar x)}{\sum_{i=1}^n (x_i-\bar x)^2},\qquad
\hat\sigma^2=\frac1n\sum_{i=1}^n\bigl(Y_i-\hat\alpha-\hat\beta(x_i-\bar x)\bigr)^2,$$

以及把 $\hat\sigma^2$ 的偏差修正掉的**残差均方**

$$S_R^2=\frac{n\hat\sigma^2}{n-2}=\frac{1}{n-2}\sum_{i=1}^n\bigl(Y_i-\hat\alpha-\hat\beta(x_i-\bar x)\bigr)^2 .$$

（残差 residual：$\hat\epsilon_i=Y_i-\hat Y_i$ 的实现值，即"数据减拟合"剩下的部分；$S_R^2$ 就是残差平方和除以 $n-2$。）

**三个分布（第 4 页）。**

| 量 | 分布 | 在本讲里的角色 |
| --- | --- | --- |
| $\hat\alpha=\bar Y$ | $\displaystyle N\!\left(\alpha,\ \frac{\sigma^2}{n}\right)$ | $\alpha$ 的区间的"分子" |
| $\hat\beta$ | $\displaystyle N\!\left(\beta,\ \frac{\sigma^2}{S_{xx}}\right)$ | $\beta$ 的区间的"分子" |
| $(n-2)S_R^2/\sigma^2$ | $\chi^2(n-2)$ | 把正态变成 $t$ 的那块"分母" |

三条配套性质（第 3 页）：$\hat\alpha,\hat\beta,S_R^2$ **互独立**（mutually independent：任何一个的取值不给出另外两个的任何信息），且分别是 $\alpha$、$\beta$、$\sigma^2$ 的**无偏估计**（unbiased estimator：期望等于被估真值；$\hat\sigma^2$ 本身有偏，$S_R^2$ 才无偏，L18 p24 算过 $\mathbb{E}(\hat\sigma^2)=\sigma^2(n-2)/n$）。互独立在 L18 p22 是用 Theorem 9.3.1（二次型分解，与第 16 讲 ANOVA 用的是同一个定理）证出来的——本讲两处悄悄用它，见 §7 的 CAUTION。

> [!NOTE] 补充：缩写 $S_{xx}$
> 本笔记用 $S_{xx}=\sum_{i=1}^n(x_i-\bar x)^2$ 表示讲义里反复出现的 $\sum_{i=1}^n (x_i-\bar x)^2$（第 4 页起每一页都有它，全写出来公式会淹没在下标里）。它有手算版 $S_{xx}=\sum x_i^2-n\bar x^2$，例题里 $=55-5\times3^2=10$（第 9 页），两行代数见 §5。

---

## 3. 一个有用的定理：区间的一般形状（讲义第 5 页）

这是全讲的发动机。第 5 页原文：

> **Theorem.** Let $\hat\theta$ be a point estimator for parameter $\theta$, with $\hat\theta\sim N(\theta,c\sigma^2)$ for some known and fixed positive constant $c>0$.
> If $\sigma^2$ is known, then a (two-sided) $100(1-\alpha)\%$ CI for $\theta$ is $\hat\theta\pm z_{\alpha/2}\sigma\sqrt c$.
> If $\sigma^2$ is unknown, let $S^2$ be an unbiased estimator for $\sigma^2$, which is independent of $\hat\theta$ and $rS^2/\sigma^2\sim\chi^2(r)$ for some positive integer $r$, then a (two-sided) $100(1-\alpha)\%$ CI for $\theta$ is $\hat\theta\pm t_{\alpha/2}(r)S\sqrt c$.

逐个符号：$\theta$ 是要估的参数；$\hat\theta$ 是它的**点估计量**（point estimator：用样本算出的、用来估计参数的一个数——它本身是随机变量）；$c>0$ 已知，是 $\hat\theta$ 的方差里 $\sigma^2$ 前面的**系数**；$S^2$ 是 $\sigma^2$ 的无偏估计、与 $\hat\theta$ 独立、$rS^2/\sigma^2\sim\chi^2(r)$；$t_{\alpha/2}(r)$ 是 $t(r)$ 分布的**上 $\alpha/2$ 分位点**（右尾面积为 $\alpha/2$ 的那个点）。

**推导（两条链，讲义只给结论，过程补在这里）。** 两种情形的区别只在分母里的 $\sigma$ 是已知数还是被换成了随机量。

情形一，$\sigma^2$ 已知。标准化：

$$\frac{\hat\theta-\theta}{\sigma\sqrt c}\sim N(0,1)
\quad\Longrightarrow\quad
\Pr\!\left(-z_{\alpha/2}\le\frac{\hat\theta-\theta}{\sigma\sqrt c}\le z_{\alpha/2}\right)=1-\alpha,$$

把中间的不等式对 $\theta$ 解开，得 $\hat\theta\pm z_{\alpha/2}\,\sigma\sqrt c$。

情形二，$\sigma^2$ 未知。分子标准化后还是 $N(0,1)$；分母的 $S$ 是随机的，用独立的卡方把它"除掉"：

$$\frac{\hat\theta-\theta}{S\sqrt c}
=\frac{\ \bigl(\hat\theta-\theta\bigr)/(\sigma\sqrt c)\ }{\sqrt{\bigl(rS^2/\sigma^2\bigr)/r}}
=\frac{Z}{\sqrt{\chi^2(r)/r}}\ \sim\ t(r),$$

（第二步用到 $S^2$ 与 $\hat\theta$ 独立，所以分子分母独立。）于是 $\Pr\bigl(-t_{\alpha/2}(r)\le \frac{\hat\theta-\theta}{S\sqrt c}\le t_{\alpha/2}(r)\bigr)=1-\alpha$，解出 $\theta$：

$$\hat\theta\ \pm\ t_{\alpha/2}(r)\,S\,\sqrt c\,.$$

为什么换成分母随机的 $S$ 之后临界值要从 $z$ 换成 $t$：$S$ 自己在晃，分母多了一份不确定性，$t$ 分布比 $N(0,1)$ **尾巴厚**，正好把这份额外的不确定性算进临界值里（自由度越小尾巴越厚，§6 的图 1 会给本例的数字）。

> [!IMPORTANT] 重要：全讲只有一个公式形状
> 本讲后面四次造区间（$\alpha$、$\beta$、$\mu(x)$、$Y_{n+1}$），**每次都只是往这条定理里填四个空**：$\hat\theta$ 换成对应的估计量、$c$ 换成它方差里 $\sigma^2$ 的系数、$S^2$ 永远是 $S_R^2$、$r$ 永远是 $n-2$。把第 5 页定理记牢，后面每一页都只是"代入"。
>
> 顺带接回第 4 讲：取 $c=1$、$S^2=$ 样本方差、$r=n-1$，定理给的就是第 4、5 讲的 $\bar X\pm t_{\alpha/2}(n-1)S/\sqrt n$——**Useful Theorem 不是新工具，是你们已经会用的那条 $t$ 区间的一般形式**。

> [!TIP] 技巧：套定理的三步
> ① 确认估计量的分布形如 $\hat\theta\sim N(\theta,c\sigma^2)$，把 $c$ 抄下来（它是 $\operatorname{Var}(\hat\theta)/\sigma^2$）；② 找到与 $\hat\theta$ 独立的 $\chi^2$ 估计 $rS^2/\sigma^2$，记下自由度 $r$；③ 代入 $\hat\theta\pm t_{\alpha/2}(r)S\sqrt c$。本讲四次的答案分别是 $c=1/n$、$c=1/S_{xx}$、$c=1/n+(x-\bar x)^2/S_{xx}$、$c=1+1/n+(x_{n+1}-\bar x)^2/S_{xx}$——**只有第②步换东西**。

---

## 4. CI for α（讲义第 6 页）

第一次套用。第 6 页给了三个前提加一个结论：$\hat\alpha=\bar Y\sim N(\alpha,\sigma^2/n)$；$S_R^2$ 无偏且 $(n-2)S_R^2/\sigma^2\sim\chi^2(n-2)$；$\hat\alpha$ 与 $S_R^2$ 独立。于是按定理取

$$c=\frac1n,\qquad r=n-2,\qquad S=S_R,$$

得 $\alpha$ 的 $100(1-\alpha)\%$ 置信区间：

$$\hat\alpha\ \pm\ t_{\alpha/2}(n-2)\,S_R\,\sqrt{\frac1n}\,.$$

结构和第 4 讲"对一个正态均值建 $t$ 区间"一模一样——毕竟 $\hat\alpha$ 就是 $\bar Y$——唯一的不同是分母里的 $S$ 换成了 $S_R$、自由度从 $n-1$ 换成了 $n-2$。这不是笔误，见下面两条。

> [!CAUTION] 注意：自由度是 $n-2$，不是 $n-1$
> $S_R^2$ 是"**残差**平方和 $\div\,(n-2)$"，不是样本方差"数据平方和 $\div\,(n-1)$"。残差 $Y_i-\hat\alpha-\hat\beta(x_i-\bar x)$ 里已经用掉了两个自由度——拟合直线时估了 $\hat\alpha$ 和 $\hat\beta$ 两个参数——所以剩下的独立信息只有 $n-2$ 份。把区间写成 $t_{\alpha/2}(n-1)$ 或用 $S^2$（数据的样本方差）当 $S_R^2$，是本讲最顺手也最致命的错法。

> [!NOTE] 补充：$\alpha$ 的区间是 $\mu(x)$ 区间的特例
> 中心化参数化下 $\mu(\bar x)=\alpha+0=\alpha$，所以"对 $\alpha$ 的 CI"其实就是"对 $\mu(x)$ 的 CI"在 $x=\bar x$ 处的取值：§7 的一般公式里代入 $x=\bar x$，根号里 $(x-\bar x)^2/S_{xx}$ 一项消失，剩下的正是本节的 $\sqrt{1/n}$。讲义把两件事分在第 6 页和第 10–11 页讲，实际是同一个公式在两个 $x$ 上的两个取值。

---

## 5. CI for β（讲义第 7 页）

第二次套用。前提：$\hat\beta\sim N\bigl(\beta,\sigma^2/S_{xx}\bigr)$，$S_R^2$ 与 $\hat\beta$ 独立。取

$$c=\frac{1}{S_{xx}}=\frac{1}{\sum_{i=1}^n (x_i-\bar x)^2},\qquad r=n-2,$$

得 $\beta$ 的 $100(1-\alpha)\%$ 置信区间：

$$\hat\beta\ \pm\ t_{\alpha/2}(n-2)\,S_R\,\sqrt{\frac{1}{S_{xx}}}\,.$$

这个 $c$ 值得单独读一遍：**斜率估得准不准，由 $x$ 的取值铺得多开决定**。$S_{xx}$ 大（$x_i$ 分散在 $\bar x$ 两侧很远）时方差小——把杠杆臂拉长，斜率就容易定准；$S_{xx}$ 小（$x_i$ 挤成一团）时方差大——数据都挤在一个点附近，斜率的方向几乎定不住。设计实验时"把 $x$ 铺开"能直接降低 $\beta$ 的区间宽度，这是这个 $c$ 的实务读法。

**手算 $S_{xx}$（第 9 页用的公式，补两行代数）。**

$$\sum_{i=1}^n (x_i-\bar x)^2=\sum_{i=1}^n x_i^2-2\bar x\sum_{i=1}^n x_i+n\bar x^2=\sum_{i=1}^n x_i^2-n\bar x^2,$$

（中间用了 $\sum x_i=n\bar x$。）所以只需要 $\sum x_i^2$ 与 $\sum x_i$ 两个原始和，例题里 $55-15^2/5=10$。

---

## 6. 例题：α 与 β 的 95% 置信区间（讲义第 8–9 页）

数据（就是第 18 讲第 3 页的 running example）：

| $i$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| $x_i$ | 1.0 | 2.0 | 3.0 | 4.0 | 5.0 |
| $y_i$ | 1.0 | 2.0 | 1.3 | 3.75 | 2.25 |

第 18 讲第 17 页已经算出 $\hat\alpha=2.06$、$\hat\beta=0.425$、$\hat\sigma^2=0.558$（拟合线 $\hat y=2.06+0.425(x-3)=0.785+0.425x$）。本讲开头需要的其余零件：

$$S_R^2=\frac{n}{n-2}\hat\sigma^2=\frac53\times0.558=0.93\quad(\text{精确 }0.93025),$$

以及临界值 $t_{0.025}(3)=3.182$。**为什么是 3.182 这么大**：自由度只有 3，$t$ 分布尾巴很厚，切出双尾合计 $5\%$ 的分位点远在大样本的 $1.96$ 之外——图 1 把这笔账画了出来（$N(0,1)$ 在 $\pm3.182$ 之外的双侧面积只有 $0.15\%$，同样的宽度对 $t(3)$ 却要装下 $5\%$）。

![t(3) 与标准正态的密度对比，临界值 3.182 与 1.96](img/STA2002-L19-fig01-t3-critical-value.png)

*图 1　$t(3)$ 与 $N(0,1)$ 的密度对比。阴影是 $t(3)$ 在 $\pm3.182$ 之外的双尾，合计恰好 $5\%$，所以 $95\%$ 区间的临界值取 $t_{0.025}(3)=3.182$（点线）而不是大样本的 $\pm1.96$（灰色虚线）；同样的宽度对 $N(0,1)$ 只切出 $0.15\%$。本例 $n=5$、自由度 $n-2=3$，临界值肥出一截，是一切区间都宽的直接原因。*

**CI for $\alpha$（第 8 页）。**

$$2.06\ \pm\ 3.182\cdot\sqrt{\frac{0.93}{5}}\ =\ 2.06\ \pm\ 1.37
\quad\Longrightarrow\quad (0.69,\ 3.43).$$

**CI for $\beta$（第 9 页）。** 先算 $S_{xx}$：

$$\sum_{i=1}^n(x_i-\bar x)^2=\sum_{i=1}^n x_i^2-n\bar x^2=55-5\times3^2=10,$$

$$0.425\ \pm\ 3.182\cdot\sqrt{\frac{0.93}{10}}\ =\ 0.425\ \pm\ 0.97
\quad\Longrightarrow\quad (-0.546,\ 1.396).$$

（讲义只印到 "$\pm1.37$"、"$\pm0.97$" 为止；**两个区间的端点是我补算的**，四条端点的精确值见 §14 速查表与诚实备注"数值核验"。）

> [!IMPORTANT] 重要：$\beta$ 的区间包含 0，等价于"不拒绝 $H_0:\beta=0$"
> 区间 $(-0.546,\,1.396)$ 把 0 盖住了。0 对应的假设是 $H_0:\beta=0$（$x$ 与 $y$ 没有线性关系），而这正是第 6–8 讲讲过的对偶：**$100(1-\alpha)\%$ 置信区间覆盖 $\theta_0\iff$ 水平 $\alpha$ 下不拒绝 $H_0:\theta=\theta_0$**。直接跑检验也一样：$T=\dfrac{\hat\beta}{\sqrt{S_R^2/S_{xx}}}=\dfrac{0.425}{0.305}=1.393$，$\lvert T\rvert=1.393<3.182$，双侧 $p=0.258$，不拒绝。
>
> 两件事别混：这不是"证明了 $\beta=0$"，而是"这批数据没能力排除 0"——$n=5$、自由度 3，区间宽到 $\pm0.97$，什么细斜率都盖得住。把这一条与第 18 讲 p12 承诺的"conduct statistical hypothesis tests on $\alpha$ and $\beta$"接上，检验那一半的门就开了。

---

## 7. 对 µ(x) 的置信区间：把两条不确定性加在一起（讲义第 10–11 页）

第三、四次套用里最关键的一步是先造出"线上的估计量"及其分布。

**均值函数**（mean function / mean response）：$\mu(x)=\alpha+\beta(x-\bar x)$。给定 $x$ 后它是**两个未知常数的线性组合，本身是常数**——它回答"x 处的平均响应是多少"。给它配的估计量是**预测值/拟合值**（predicted / fitted value）

$$\hat Y=\hat\alpha+\hat\beta(x-\bar x).$$

**期望（第 10 页）**，线性组合的期望直接代：

$$\mathbb{E}(\hat Y)=\mathbb{E}(\hat\alpha)+(x-\bar x)\,\mathbb{E}(\hat\beta)=\alpha+\beta(x-\bar x)=\mu(x).$$

**方差（第 11 页）**：

$$\operatorname{Var}(\hat Y)=\operatorname{Var}(\hat\alpha)+(x-\bar x)^2\operatorname{Var}(\hat\beta)
=\sigma^2\left[\frac1n+\frac{(x-\bar x)^2}{S_{xx}}\right].$$

于是 $\hat Y\sim N\bigl(\mu(x),\ \sigma^2[\frac1n+\frac{(x-\bar x)^2}{S_{xx}}]\bigr)$，按定理取 $c=\frac1n+\frac{(x-\bar x)^2}{S_{xx}}$、$r=n-2$，得 $\mu(x)$ 的 $100(1-\alpha)\%$ 置信区间：

$$\hat\alpha+\hat\beta(x-\bar x)\ \pm\ t_{\alpha/2}(n-2)\,S_R\,\sqrt{\frac1n+\frac{(x-\bar x)^2}{S_{xx}}}\,.$$

方差公式的**结构读法**：$\frac1n$ 是估 $\hat\alpha$ 的不确定性（在 $x=\bar x$ 处它单独起作用）；$(x-\bar x)^2\operatorname{Var}(\hat\beta)$ 是估 $\hat\beta$ 的不确定性被"离中心的距离平方"放大的部分。$x$ 离 $\bar x$ 越远，斜率的误差在预测里被放得越大——两个区间（本节的 CI 与 §12 的 PI）都因此呈**喇叭口**形状，最窄处恰在 $x=\bar x$（图 2（a））。

> [!CAUTION] 注意：方差能直接相加，靠的是 $\operatorname{Cov}(\hat\alpha,\hat\beta)=0$
> 一般公式 $\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)+2ab\,\operatorname{Cov}(X,Y)$ **本身并不需要独立**；上面那一行里协方差项消失，是因为 $\operatorname{Cov}(\hat\alpha,\hat\beta)=0$，而这来自第 3 页"$\hat\alpha,\hat\beta,S_R^2$ 互独立"（L18 p22 用 Theorem 9.3.1 证的）。讲义第 11 页一步写出 $\operatorname{Var}(\hat Y)=\operatorname{Var}(\hat\alpha)+(x-\bar x)^2\operatorname{Var}(\hat\beta)$，把这条独立性悄悄用掉了。如果没有互独立（例如模型不中心化时，$\hat\alpha_{\text{old}}$ 与 $\hat\beta$ 就**不**独立），协方差项必须保留，整个区间就不再只由 $S_R^2$ 撑起来——这也是本讲坚持中心化写法 $\alpha+\beta(x-\bar x)$ 的真正原因。

> [!NOTE] 补充：$x=\bar x$ 时最窄，外推最险
> 根号里的 $(x-\bar x)^2/S_{xx}$ 在 $x=\bar x$ 处为 0，所以 $\mu(x)$ 的 CI（以及后面的 PI）都在 $x=\bar x$ 处最窄、随 $\lvert x-\bar x\rvert$ **二次**增宽。教材 p350 的原话是 "these bands are narrowest at $x=\bar x$"。实务结论：在数据范围之外外推（extrapolation）时，区间以平方速度失去可信度——§12 末尾给了个 $x=10$ 的数字感受一下。

---

## 8. 例题：µ(2.5) 的 95% 置信区间（讲义第 12 页）

取 $x=2.5$。预测值与根号里的 $c$：

$$\hat\alpha+\hat\beta(2.5-\bar x)=2.06+0.425\times(2.5-3)=2.06-0.2125=1.8475,$$

$$c=\frac15+\frac{(2.5-3)^2}{10}=0.2+0.025=0.225.$$

代入公式（$t_{0.025}(3)=3.182$）：

$$1.8475\ \pm\ 3.182\cdot\sqrt{0.93\times0.225}\ =\ 1.8475\ \pm\ 1.456
\quad\Longrightarrow\quad (0.39,\ 3.30).$$

两个值得注意的数：$x=2.5$ 离 $\bar x=3$ 只有 $0.5$，$(x-\bar x)^2/S_{xx}=0.025$ 远小于 $1/n=0.2$，所以这一处的 CI（半宽 1.456）几乎就是 $\alpha$ 区间的宽度（1.373，§4 的 NOTE 里说的那个特例只差一点）；(0.39, 3.30) 盖住了四个数据点里的三个（$y_1=1.0$、$y_2=2.0$、$y_5=2.25$），只有 $y_3=1.3$ 附近的波动需要 PI 去盖。

---

## 9. 置信区间 vs 预测区间：两个对象，两种问题（讲义第 13 页）

第 13 页原文：

> Confidence intervals are constructed for (nonrandom and unknown) parameters (e.g. $\alpha$, $\beta$, $\sigma^2$) that we would like to estimate.
> Prediction intervals are constructed for random variables that we would like to predict.

到这里为止的三个区间（$\alpha$、$\beta$、$\mu(x)$）全是对**常数**建的。第 13 页把话挑明：换一个对象——下一次还没发生的观测

$$Y_{n+1}=\alpha+\beta(x_{n+1}-\bar x)+\epsilon_{n+1},$$

它是**随机变量**（自带一份新噪声 $\epsilon_{n+1}$），要造的是预测区间。$\alpha,\beta,\sigma^2$ 未知，所以 PI 仍从中心 $\hat Y=\mu(x_{n+1})=\hat\alpha+\hat\beta(x_{n+1}-\bar x)$ 出发搭。

一句话把两类问题钉死：**$\mu(x)$ 是"这批 $x$ 下的平均响应落在哪"，$Y_{n+1}$ 是"平均响应再加一份全新噪声之后落在哪"。** 前者的不确定性全部来自"参数没估准"，后者多出一份与已有数据毫无关系的 $\epsilon_{n+1}$——这份噪声估计不掉，只能整份加进方差。这就是"对谁建区间"的分水岭。

> [!TIP] 技巧：审题先问"平均还是单个"
> 题目问 **mean response / $\mu(x)$ / "平均" / "这条线在哪"** → CI（根号里 $\frac1n+\dots$）；问 **new observation / $Y_{n+1}$ / "下一次" / "单个新值"** → PI（根号里 $1+\frac1n+\dots$）。两个区间的中心是同一个数 $\hat Y$，只差宽度；教材 §7.6 的习题就是把这两问成对出的（7.6-1 与 7.6-2），考试里也常配对出现。

---

## 10. 预测的第一步：Y_{n+1} − Ŷ 的分布（讲义第 14 页）

两条分布（都已在手）：

$$Y_{n+1}\sim N\bigl(\mu(x_{n+1}),\ \sigma^2\bigr),\qquad
\hat Y\sim N\!\left(\mu(x_{n+1}),\ \sigma^2\Bigl[\frac1n+\frac{(x_{n+1}-\bar x)^2}{S_{xx}}\Bigr]\right).$$

**独立性**（第 14 页的关键一步）：$\epsilon_{n+1}$ 是第 $n+1$ 次的新噪声，与 $\epsilon_1,\dots,\epsilon_n$ 独立；而 $\hat\alpha=\bar Y$、$\hat\beta$、$S_R^2$ 全部只由前 $n$ 个观测组成——所以 $Y_{n+1}$ 与 $\hat Y$ 独立。

于是差值的分布（两个独立正态之差，期望相减、方差相加）：

$$Y_{n+1}-\hat Y\ \sim\ N\!\left(0,\ \sigma^2\left[1+\frac1n+\frac{(x_{n+1}-\bar x)^2}{S_{xx}}\right]\right).$$

**那个 1 的来历**，逐项拆开：

$$\operatorname{Var}(Y_{n+1}-\hat Y)=\operatorname{Var}(\epsilon_{n+1})+\operatorname{Var}(\hat Y)=\sigma^2+\sigma^2\Bigl[\frac1n+\frac{(x_{n+1}-\bar x)^2}{S_{xx}}\Bigr].$$

除以 $\sigma^2$ 之后，根号里就多了那个 $1=\operatorname{Var}(\epsilon_{n+1})/\sigma^2$。它**不是估计误差**，是新观测自带的噪声——数据再多它也在。

> [!NOTE] 补充：期望为什么恰好消干净
> $Y_{n+1}$ 与 $\hat Y$ 的期望都是同一个数 $\mu(x_{n+1})$，所以差的期望是 0——差值分布以 0 为中心。这句话反过来读：PI 的中心仍是 $\hat Y$，因为我们能给出"平均而言预测得准"。

---

## 11. T 统计量与预测区间公式（讲义第 15 页）

差值 $Y_{n+1}-\hat Y$ 里还剩一个未知 $\sigma$（藏在方差里）。第 15 页分两步把它除掉：

$$T=\frac{Y_{n+1}-\hat\alpha-\hat\beta(x_{n+1}-\bar x)}{\sigma\sqrt{1+\frac1n+\frac{(x_{n+1}-\bar x)^2}{S_{xx}}}}\cdot\sqrt{\frac{S_R^2}{\sigma^2}}\ \sim\ t(n-2).$$

两步各自在做什么：第一个因子是把 §10 的正态差标准化成 $N(0,1)$（分母用真 $\sigma$，现在还没法用）；第二个因子 $\sqrt{S_R^2/\sigma^2}=S_R/\sigma$ 把分子分母**同时**除掉 $\sigma$，于是分母变成能算的 $S_R$，整体成为"$N(0,1)$ 除以独立的 $\sqrt{\chi^2(r)/r}$"，即 $t(n-2)$。合法性靠两条独立性：$Y_{n+1}-\hat Y$ 与 $S_R^2$ 独立（第 15 页第一行：两者各自与 $S_R^2$ 独立，差也独立——因为 $S_R^2$ 只由前 $n$ 个观测组成，而 $Y_{n+1}$ 用的是新噪声、$\hat Y$ 也只用前 $n$ 个）。

解不等式 $\Pr\bigl(\lvert T\rvert\le t_{\alpha/2}(n-2)\bigr)=1-\alpha$，得 $Y_{n+1}$ 的 $100(1-\alpha)\%$ 预测区间：

$$\hat\alpha+\hat\beta(x_{n+1}-\bar x)\ \pm\ t_{\alpha/2}(n-2)\,S_R\,\sqrt{1+\frac1n+\frac{(x_{n+1}-\bar x)^2}{S_{xx}}}\,.$$

与 §7 的 CI 并排看：**中心相同，唯一差别是根号里多加的 1**。第 15 页最后一行 "Let's compare the prediction interval for $Y_{n+1}$ with confidence interval for $\mu(x_{n+1})$" 引出的正是第 16 页的对照。

---

## 12. 例题：Y₆ 的 95% 预测区间，与 CI 对照（讲义第 16 页）

还用同一批数据，取 $x_6=2.5$。根号里现在是 $1+\frac15+\frac{(2.5-3)^2}{10}=1.225$：

$$1.8475\ \pm\ 3.182\cdot\sqrt{0.93\times1.225}\ =\ 1.8475\ \pm\ 3.397
\quad\Longrightarrow\quad (-1.55,\ 5.24).$$

> [!WARNING] 课件笔误：半宽 3.399 应为 3.397
> 第 16 页把 PI 半宽印作 $3.399$。按讲义自己的舍入链（$S_R^2=0.93$、$t=3.182$）复算是 $3.182\times\sqrt{0.93\times1.225}=3.3968$，按未舍入值（$0.93025$、$3.182446$）复算是 $3.3973$——**两条路都给 3.397**；把 $\sqrt{\cdot}$ 先舍入、$S_R^2$ 取 0.93 等各种中间舍入都试过，没有一个能得出 3.399。应为 $\pm3.397$，区间端点 $(-1.5498,\ 5.2448)$。影响：印出的答案数在第三位小数差 0.002，"PI 宽于 CI"的结论不受影响。图 2 与本节一律用 3.397。

同一点上两个区间并排（$x=2.5$，中心同为 1.8475）：

| 区间 | 半宽 | 端点 | 回答的问题 |
| --- | --- | --- | --- |
| CI for $\mu(2.5)$ | $1.456$ | $(0.39,\ 3.30)$ | 平均响应在哪（只有参数不确定） |
| PI for $Y_6$ | $3.397$ | $(-1.55,\ 5.24)$ | 下一次观测落在哪（参数不确定 + 新噪声） |

第 16 页的结论原话是 "CI for $\mu(x)$: Narrower (parameter uncertainty only). PI: Wider (both parameter uncertainty and random noise)."——图 2 把这段话画了出来。

![置信带与预测带的对照](img/STA2002-L19-fig02-ci-vs-pi-bands.png)

*图 2　例题的 $95\%$ 置信带与预测带（数值全部由例题数据现算）。(a) 两条带都以 $\bar x=3$ 为最窄、随 $(x-\bar x)^2$ 向两边张开（喇叭口），五个数据点与回归线 $\hat y=0.785+0.425x$ 叠印；(b) 在 $x=2.5$ 处两个区间同中心 $\hat\mu(2.5)=1.8475$：CI 半宽 $1.456$、端点 $(0.39,3.30)$；PI 半宽 $3.397$、端点 $(-1.55,5.24)$；PI 比 CI 多出的两段正是新噪声 $\epsilon_{n+1}$ 的 $\sigma^2$。讲义第 16 页只给了两个半宽（且 PI 半宽印作 3.399），端点与整张图是本笔记补的。*

> [!NOTE] 补充：PI 恰好是 CI 的 7/3 倍
> 本例 $x=2.5$ 处 $\frac{\text{PI 半宽}}{\text{CI 半宽}}=\sqrt{\frac{1.225}{0.225}}=\frac73\approx2.33$。一般地，教材 p349–350 给了恒等式 $d^2=c^2+\frac{n\hat\sigma^2}{n-2}=c^2+S_R^2$（$c$ 是 CI 根号内的量、$d$ 是 PI 根号内的量）——**多出来的方差恒为一整份 $S_R^2$**，与 $x$ 无关；所以两条带的**宽度差**不随 $x$ 变，**比值**随 $x$ 变（越靠近 $\bar x$ 比值越大，外推处两者趋同）。

> [!TIP] 参考答案（练习：外推一次看看下场）
> 问：在 $x=10$（数据只到 5）处，$\mu(10)$ 的 $95\%$ CI 多宽？答：$c=\frac15+\frac{(10-3)^2}{10}=5.1$，半宽 $3.182\times\sqrt{0.93\times5.1}=6.93$——是 $x=2.5$ 处（1.456）的 **4.8 倍**，尽管 $x=10$ 处根本没有任何数据。再往远走，宽度按 $\lvert x-\bar x\rvert$ 平方涨。外推之前先看图 2 的喇叭口。

还有一个解读上的提醒（正文说，不占提示框）：PI 的下端 $-1.55$ 是**负数**，而本例全部 $y_i\ge1.0$。"95% 的预测区间盖住了不可能发生的值"听起来吓人，其实是"数据太少（$n=5$、自由度 3）导致区间必然宽"的诚实代价，不是公式错；数据一多，$\frac1n$ 项缩掉，PI 收缩到 $t\,S_R$ 为止，但**不会**收缩到 0。

---

## 13. Summary：四组公式一张表（讲义第 17 页）

第 17 页把全讲收进四组公式：

> Confidence Intervals for $\alpha$ and $\beta$ / Confidence Interval (CI) for $\mu(x)$ / Prediction Interval (PI) for $Y_{n+1}$ … Compared with CI for $\mu(x_{n+1})$, PI involves additional uncertainty from random noise $\epsilon_{n+1}$.

按"根号里的 $c$"重新排列（与 §0.1 总表同构，数值列省略）：

| 区间 | 公式 | 根号里的 $c$ | 讲义页 |
| --- | --- | --- | --- |
| CI for $\alpha$ | $\hat\alpha\pm t_{\alpha/2}(n-2)S_R\sqrt{1/n}$ | $1/n$ | 第 6 页 |
| CI for $\beta$ | $\hat\beta\pm t_{\alpha/2}(n-2)S_R\sqrt{1/S_{xx}}$ | $1/S_{xx}$ | 第 7 页 |
| CI for $\mu(x)$ | $\hat Y\pm t_{\alpha/2}(n-2)S_R\sqrt{1/n+(x-\bar x)^2/S_{xx}}$ | $1/n+(x-\bar x)^2/S_{xx}$ | 第 11 页 |
| PI for $Y_{n+1}$ | $\hat Y\pm t_{\alpha/2}(n-2)S_R\sqrt{1+1/n+(x_{n+1}-\bar x)^2/S_{xx}}$ | $1+1/n+(x_{n+1}-\bar x)^2/S_{xx}$ | 第 15 页 |

四行公式一个模子：**估计量相同（最后一行）的区间，中心相同，宽度由 $c$ 决定**；自由度清一色 $n-2$。

> [!NOTE] 补充：教材 §7.6\* 还有两句讲义没讲的话
> 一是置信水平记号：教材用 $\gamma$（写 $100(1-\gamma)\%$），讲义用 $\alpha$，数值方法完全一样。二是"带"的概念：把每个 $x$ 处 CI 的上下端点连成曲线，叫 **pointwise $100(1-\gamma)\%$ confidence band for $\mu(x)$**，PI 的同款叫 prediction band（教材 Figure 7.6-1，p351）——本笔记图 2 的 (a) 画的就是这两条带；教材 p350 并明说 "these bands are narrowest at $x=\bar x$"。本讲例题只有 5 个点，图 2 的带子宽得像喇叭；数据多点，带子会细但仍保持这个形状。

---

## 14. 一页纸速查表

| 要什么 | 内容 | 课件位置 |
| --- | --- | --- |
| 模型 | $Y_i=\alpha+\beta(x_i-\bar x)+\epsilon_i$，$\epsilon_i\overset{\text{i.i.d.}}{\sim}N(0,\sigma^2)$，$x_i$ 固定 | 第 3 页 |
| 三个分布 | $\hat\alpha=\bar Y\sim N(\alpha,\sigma^2/n)$；$\hat\beta\sim N(\beta,\sigma^2/S_{xx})$；$(n-2)S_R^2/\sigma^2\sim\chi^2(n-2)$；三者互独立 | 第 3–4 页 |
| 定理 | $\hat\theta\sim N(\theta,c\sigma^2)$：$\sigma^2$ 已知给 $\hat\theta\pm z_{\alpha/2}\sigma\sqrt c$；未知且 $rS^2/\sigma^2\sim\chi^2(r)$ 独立给 $\hat\theta\pm t_{\alpha/2}(r)S\sqrt c$ | 第 5 页 |
| CI for $\alpha$ | $\hat\alpha\pm t_{\alpha/2}(n-2)S_R\sqrt{1/n}$ | 第 6 页 |
| CI for $\beta$ | $\hat\beta\pm t_{\alpha/2}(n-2)S_R\sqrt{1/S_{xx}}$ | 第 7 页 |
| CI for $\mu(x)$ | $\hat\alpha+\hat\beta(x-\bar x)\pm t_{\alpha/2}(n-2)S_R\sqrt{1/n+(x-\bar x)^2/S_{xx}}$ | 第 11 页 |
| $\operatorname{Var}(\hat Y)$ | $\sigma^2[1/n+(x-\bar x)^2/S_{xx}]$——相加用掉 $\operatorname{Cov}(\hat\alpha,\hat\beta)=0$ | 第 11 页 |
| 差值分布 | $Y_{n+1}-\hat Y\sim N(0,\sigma^2[1+1/n+(x_{n+1}-\bar x)^2/S_{xx}])$ | 第 14 页 |
| PI for $Y_{n+1}$ | $\hat Y\pm t_{\alpha/2}(n-2)S_R\sqrt{1+1/n+(x_{n+1}-\bar x)^2/S_{xx}}$ | 第 15 页 |
| 手算 $S_{xx}$ | $\sum x_i^2-n\bar x^2$ | 第 9 页 |
| 对象差别 | CI 盖**参数**；PI 盖**新观测**；同中心，PI 根号里多一个 1（$=\operatorname{Var}(\epsilon_{n+1})/\sigma^2$） | 第 13、16 页 |
| 最窄处 | $x=\bar x$；随 $\lvert x-\bar x\rvert$ 二次增宽（外推危险） | 【补】§7、图 2（教材 p350 有原话） |

**例题答案（考前对照用）：**

| 量 | 值 | 出处 |
| --- | --- | --- |
| $n,\ \bar x$ | $5,\ 3$ | 第 8 页 ✓ |
| $\hat\alpha,\ \hat\beta$ | $2.06,\ 0.425$（L18 p17 算出） | 第 8 页 ✓ |
| $\hat\sigma^2,\ S_R^2$ | $0.558,\ 0.93$（精确 $0.55815,\ 0.93025$） | 第 8 页 ✓ |
| $t_{0.025}(3)$ | $3.182$ | 第 8 页 ✓ |
| $S_{xx}$ | $55-5\times3^2=10$ | 第 9 页 ✓ |
| CI for $\alpha$ | $2.06\pm1.37\ \to\ (0.6873,\ 3.4327)$ | 第 8 页 ✓（端点【补】） |
| CI for $\beta$ | $0.425\pm0.97\ \to\ (-0.5456,\ 1.3956)$ | 第 9 页 ✓（端点【补】） |
| $\hat\mu(2.5)$ | $1.8475$ | 第 12 页 ✓ |
| CI for $\mu(2.5)$ | $1.8475\pm1.456\ \to\ (0.3915,\ 3.3035)$ | 第 12 页 ✓（端点【补】） |
| PI for $Y_6$ | $1.8475\pm3.397\ \to\ (-1.5498,\ 5.2448)$ | 第 16 页：**半宽应为 3.397，讲义印 3.399** ⚠️（端点【补】） |
| $\beta$ 的 $t$ 检验 | $T=1.393$，$p=0.258$，不拒绝 $H_0:\beta=0$ | 【补】§6 |

**四个最常错的点：**

1. **给新观测写区间忘了那个 1。** 根号里必须是 $1+\frac1n+\dots$；写成 CI 的 $c$，区间会窄掉 $\sqrt{1+c}/\sqrt c$ 倍（本例在 $x=2.5$ 处就是 $7/3$ 倍的差别）（§9–§12）。
2. **自由度写成 $n-1$。** $S_R^2$ 的自由度是 $n-2$：两个自由度被 $\hat\alpha,\hat\beta$ 吃掉了。$t_{\alpha/2}(n-1)$ 全错（§4 的 CAUTION）。
3. **CI 与 PI 对象搞反。** 先问"平均（$\mu(x)$）还是单个（$Y_{n+1}$）"再动笔；两个区间中心一样，只差那个 1（§9 的 TIP）。
4. **以为方差相加不需要独立。** $\operatorname{Var}(aX+bY)$ 的完整式子有协方差项；本讲能把它扔掉靠的是 $\hat\alpha\perp\hat\beta$（L18 的互独立）。参数化一换（不中心化），这条就没了（§7 的 CAUTION）。

---

## 15. 本讲核心直觉（考前回顾用）

1. **全讲只有一个公式形状**：$\hat\theta\pm t_{\alpha/2}(r)S\sqrt c$。四次套用换的只是 $\hat\theta$ 与 $c$；$S^2$ 恒为 $S_R^2$、$r$ 恒为 $n-2$。它是第 4、5 讲枢轴量 $t$ 区间的一般版（$c=1$ 时退化回去）。
2. **$c$ 的读法是"方差里 $\sigma^2$ 的系数"**：$\operatorname{Var}(\hat\theta)/\sigma^2$。所以"写对区间"等价于"写对方差"——$\operatorname{Var}(\hat Y)$ 那一步（§7）才是真正的技术活。
3. **CI 的宽度由"估计这条线有多难"决定**：$1/n$ 是估截距的份，$(x-\bar x)^2/S_{xx}$ 是斜率误差被距离平方放大的份；$x=\bar x$ 处最窄，外推处喇叭口大开（图 2）。
4. **PI 的 1 永远消不掉**：新噪声 $\epsilon_{n+1}$ 不在数据里，估计不掉，只能整份加进方差。$n\to\infty$ 时 CI 半宽 $\to0$ 而 PI 半宽 $\to t_{\alpha/2}(n-2)\sigma\ne0$——CI 是"知识极限"，PI 是"自然本身的波动"。
5. **区间含 0 ⇔ 不拒绝**：$\beta$ 的 $95\%$ 区间 $(-0.546,1.396)$ 含 0，就是"水平 0.05 下不拒绝 $H_0:\beta=0$"（$T=1.393$、$p=0.258$）。第 6–8 讲的对偶原样搬进回归；别把"没排除 0"读成"证明了 $\beta=0$"。
6. **独立性是本讲最贵的假设**：$\hat\alpha\perp\hat\beta$ 才有 $\operatorname{Var}(\hat Y)$ 直接相加（§7）；$\epsilon_{n+1}$ 独立于前 $n$ 个才有 $Y_{n+1}\perp\hat Y$、差与 $S_R^2$ 独立，$t(n-2)$ 才成立（§10–§11）。这些独立性都来自 L18 的 Theorem 9.3.1 与"新噪声独立"这条模型假设。
7. **自由度 $n-2$ 贯穿全讲**：估两个参数，剩 $n-2$ 份独立信息给残差；本例只剩 3，$t$ 临界值肥到 3.182，四条区间全部被撑宽——小样本的代价在临界值上先现形（图 1）。
8. **同一道例题把四个区间串成一条线**：$\hat\alpha=2.06$、$\hat\beta=0.425$ 算出 $\hat\mu(2.5)=1.8475$；四个区间的中心/宽度全是这两个数加 $S_R^2$、$S_{xx}$、$t_{0.025}(3)$ 的组合。考前把这五个零件默写一遍，四个区间就都在手上了。

---

## 16. 中英术语对照

| 英文 | 中文 | 一句话 |
| --- | --- | --- |
| confidence interval (CI) | 置信区间 | 以 $100(1-\alpha)\%$ 概率盖住未知参数的随机区间 |
| prediction interval (PI) | 预测区间 | 以 $100(1-\alpha)\%$ 概率盖住一次新观测取值的区间 |
| mean function / mean response $\mu(x)$ | 均值函数 / 平均响应 | $\alpha+\beta(x-\bar x)$，给定 $x$ 时平均意义下的响应值 |
| predicted value / fitted value $\hat Y$ | 预测值 / 拟合值 | $\hat\alpha+\hat\beta(x-\bar x)$，$\mu(x)$ 的点估计 |
| residual | 残差 | $Y_i-\hat Y_i$，数据与拟合线之差 |
| mean squared error $S_R^2$ | 残差均方 | 残差平方和 $\div(n-2)$，$\sigma^2$ 的无偏估计 |
| unbiased estimator | 无偏估计 | 期望等于被估真值的估计量 |
| mutually independent | 互独立 | 任何一个的取值不泄露其余变量的信息；本讲方差相加与 $t$ 构造都靠它 |
| pivot | 枢轴量 | 分布已知、把待估参数夹在中间的量，如 $\frac{\hat\theta-\theta}{S\sqrt c}$ |
| degrees of freedom | 自由度 | $\chi^2$（与 $t$）的参数；本讲恒为 $n-2$ |
| critical value $t_{\alpha/2}(r)$ | 临界值 | $t(r)$ 的上 $\alpha/2$ 分位点，双尾合计面积 $\alpha$ |
| $S_{xx}=\sum(x_i-\bar x)^2$ | $x$ 的中心化平方和 | 手算版 $\sum x_i^2-n\bar x^2$；控制斜率估计的精度 |
| confidence band / prediction band | 置信带 / 预测带 | 每个 $x$ 处区间端点连成的曲线（教材 §7.6\*，pointwise） |
| extrapolation | 外推 | 在数据 $x$ 范围之外使用模型；两条带在此最宽 |
| interval–test duality | 区间与检验的对偶 | $100(1-\alpha)\%$ 区间覆盖 $\theta_0\iff$ 水平 $\alpha$ 下不拒绝 $H_0:\theta=\theta_0$ |

---

## 17. 附：本笔记相对讲义的补充与说明（诚实备注）

### 发现的课件问题

1. ⚠️ **第 16 页 PI 半宽 $3.399$ 应为 $3.397$。**
   - **位置**：讲义第 16 页（页脚 16/17）例题最后一行。
   - **原文**：$1.8475\pm3.182\cdot\sqrt{0.93\cdot\left(1+\frac15+\frac{(2.5-3)^2}{10}\right)}=1.8475\pm3.399$。
   - **应为**：半宽 $3.397$；端点 $(-1.5498,\ 5.2448)$。
   - **判据**：按讲义自己的舍入链（$S_R^2=0.93$、$t=3.182$）复算 $3.182\times\sqrt{0.93\times1.225}=3.3968$；按未舍入值（$S_R^2=0.93025$、$t_{0.025}(3)=3.182446$）复算 $3.3973$。两条链都给 $3.397$；再把 $\sqrt{\cdot}$ 先舍入到四位（1.0675）等中间舍入方式逐一试过，没有一个能得出 $3.399$。`scipy.stats.t.interval` 交叉验证同为 $3.3973$。
   - **影响**：⚠️ 印出的答案数不对（第三位小数差 0.002）；"PI 宽于 CI"的结论不受影响。正文 §12 就近用 WARNING 更正，图 2 用 $3.397$。
2. **第 2 页写 "Chapter 7.6"，教材目录实为带星号的 "7.6\* More Regression"（可选节）。** 不算错，记录星号以免学生在教材目录里找不到"7.6"三个字；顺带一提，L18 第 2 页当时就预告了 "Chapter 6.5, 7.6" 两节，本讲兑现的是 7.6。
3. **第 17 页 Summary 里 PI 那行把模型写成了 $Y_{n+1}=\alpha+\beta x_{n+1}+\epsilon_{n+1}$（不中心化），与全讲的 $\alpha+\beta(x_{n+1}-\bar x)$ 差一个拼写。** 两种写法是同一个模型（L18 p8 的 $\alpha_{\text{new}}-\beta\bar x=\alpha_{\text{old}}$），区间公式本页仍写中心化形式，无实质影响。

### 我补充的内容（逐条指回正文）

| 编号 | 内容 | 位置 |
| --- | --- | --- |
| D1 | 缩写 $S_{xx}$ 及手算版 $\sum x_i^2-n\bar x^2$ 的两行代数 | §2、§5 |
| D2 | 定理两种情形的完整推导（标准化 + $t$ 构造）与 $c=1$ 退化回第 4 讲 | §3 |
| D3 | 套定理的三步流程 | §3 alert |
| D4 | $\alpha$ 的区间是 $\mu(x)$ 区间在 $x=\bar x$ 的特例（$\mu(\bar x)=\alpha$） | §4 |
| D5 | 自由度 $n-2$ 的来历与误用警示 | §4 alert |
| D6 | $c=1/S_{xx}$ 的实务读法（把 $x$ 铺开能提精度） | §5 |
| D7 | 图 1（$t(3)$ vs $N(0,1)$，$0.15\%$ 的对比数） | §6 |
| D8 | 四条区间端点全算出（讲义只给 $\pm$ 半宽） | §6、§8、§12 |
| D9 | $\beta$ 区间含 0 ⇔ 不拒绝 $H_0:\beta=0$（$T=1.393$、$p=0.258$），与第 6–8 讲对偶 | §6 alert |
| D10 | $\operatorname{Var}(\hat Y)$ 相加需要 $\operatorname{Cov}(\hat\alpha,\hat\beta)=0$ 的 CAUTION | §7 alert |
| D11 | $x=\bar x$ 最窄、外推喇叭口（含教材 p350 原话） | §7、图 2 |
| D12 | "平均还是单个"的审题判据 | §9 alert |
| D13 | 那个 1 的逐项拆解 $\operatorname{Var}(\epsilon_{n+1})/\sigma^2$ | §10 |
| D14 | $T$ 的两步构造怎么读（先标准化再除 $\sigma$） | §11 |
| D15 | PI/CI $=7/3$ 与 $d^2=c^2+S_R^2$（教材 p349–350） | §12 alert |
| D16 | 外推练习：$x=10$ 处半宽 6.93（4.8 倍） | §12 alert |
| D17 | PI 下端为负的解读（小样本代价，非公式错） | §12 末 |
| D18 | 教材差异（$\gamma$ 记号、pointwise band、"narrowest" 原话） | §13 alert |
| D19 | §0.1 四对象总表、§0.3 决策图、§0.2 接口表 | §0 |
| D20 | 速查表、例题答案表、四个易错点、核心直觉 8 条、术语表 | §14–§16 |

**图片登记**：图 1、图 2 两张全部由我绘制（讲义 17 页没有任何统计图形，全部是公式与表格）。生成脚本 `_scripts/STA2002-L19_figs.py`，重跑即可复现。图 1 的密度与临界值来自 `scipy.stats.t/norm`；图 2 的回归线、两条带、两个区间全部由例题数据当场计算（$t_{0.025}(3)=3.182446$、$S_R^2=0.93025$），图内标注与 §6、§8、§12 的正文数一致。

### 数值核验

课件给过的数全部复核一致：$\hat\alpha=2.06$（`=y.mean()`）、$\hat\beta=0.425$（离差积和 $\div S_{xx}$，并用 `np.polyfit` 独立重算一遍相同）、$\hat\sigma^2=0.55815$、$S_R^2=0.93025$、$S_{xx}=55-15^2/5=10$、$t_{0.025}(3)=3.182446$、半宽 $1.3727/0.9706/1.4560$。唯一不一致的是 PI 半宽（问题 1，$3.399\to3.397$）。下面是新算的、讲义上没有的数，交代它们为什么敢用：

- **四条区间端点**（讲义只给 $\pm$ 半宽）：$\alpha$：$(0.6873,\,3.4327)$；$\beta$：$(-0.5456,\,1.3956)$；$\mu(2.5)$：$(0.3915,\,3.3035)$；$Y_6$：$(-1.5498,\,5.2448)$。全部由半宽手算加减，并用 `scipy.stats.t.interval(0.95, df=3, loc=估计量, scale=标准误)` 四条逐一对上（到小数第六位一致）。
- **$\beta$ 的检验**：$T=\hat\beta/\sqrt{S_R^2/S_{xx}}=1.3934$，双侧 $p=0.2578$（`2*stats.t.sf(1.3934, 3)`）；$\lvert T\rvert<3.182$ 与"区间含 0"两种判定一致（§6）。
- **比值 $7/3$**：$\sqrt{1.225/0.225}=\sqrt{49/9}=7/3=2.3333$，精确（§12）。
- **$N(0,1)$ 在 $\pm3.1824$ 外的双侧面积**：$0.00146=0.15\%$，用于图 1 与图注（§6）。
- **外推练习**：$x=10$ 处 $c=5.1$、半宽 $6.9318$，与 $x=2.5$ 处之比 4.76（§12 的 alert）。

### 与上一讲（第 18 讲）的对账

| 第 18 讲留下的线 | 本讲是否接上 |
| --- | --- |
| 第 18 讲 p2 "Suggested reading: Chapter 6.5, **7.6**" | **命中**。本讲整讲就是 7.6\* 的内容 |
| 第 18 讲 p12 "Build their confidence intervals or conduct statistical hypothesis tests on $\alpha$ and $\beta$" | **部分命中**。CI 一半全部兑现（$\alpha,\beta,\mu(x)$，外加 PI）；**对 $\alpha,\beta$ 的假设检验一页没做**——只在 §6 的对偶里露出一条缝。这是讲义序列的断点：检验要么留给下一讲，要么默认自学 |
| 第 18 讲 p13、p24–25 的三个分布 | **命中**。本讲 §2 逐行沿用，没有重证 |
| 第 18 讲 p22–23 Theorem 9.3.1（$\hat\alpha,\hat\beta,\hat\sigma^2$ 互独立的来源） | **命中（被悄悄使用）**。§7、§11 两处依赖互独立，讲义第 3 页只重述结论未回指 |
| 第 18 讲 p3 的 running example（$x:1$–$5$，$y:1.0/2.0/1.3/3.75/2.25$）与 p17 的估计结果 | **命中**。例题同批数据，$\hat\alpha,\hat\beta,\hat\sigma^2$ 直接沿用 |
| 第 18 讲 p25 Summary（无 forward pointer） | **未命中**。上一讲末页没预告本讲内容，§0.2 的衔接由我自己接 |

### 本讲的"够 / 不够"

**够（讲足了的部分）：**

- **第 5 页的定理给了完整的一般形式**：条件（$\hat\theta\sim N(\theta,c\sigma^2)$、$S^2$ 无偏独立、$rS^2/\sigma^2\sim\chi^2(r)$）、两种情形、结论齐全，后面四次套用每处都写明 $c$ 与 $r$——结构是透明的。
- **第 13–16 页是全讲最好的一段**：先点破 CI 与 PI 的对象差别，再用同一道例题、同一个 $x=2.5$ 把两个区间并排放（除 3.399 一处印错外全部可复算），"宽窄差在哪"有了实感。
- **PI 的独立性交代完整**（第 14–15 页）：$\epsilon_{n+1}$ 独立 $\Rightarrow$ $Y_{n+1}\perp\hat Y$；各自与 $S_R^2$ 独立 $\Rightarrow$ 差与 $S_R^2$ 独立。两步都没跳。
- **例题从 L18 无缝续用**，五个零件（$\hat\alpha,\hat\beta,S_R^2,S_{xx},t$）全部能复算。

**不够（按重要性排序）：**

1. **区间端点全讲没给。** 四条区间都停在 "$\pm$ 半宽"，读者不知道区间长什么样；本笔记全补（D8），考前建议自己加减一遍。
2. **没讲 $x=\bar x$ 最窄与外推危险。** 两条带的喇叭口形状、"外推以 $(x-\bar x)^2$ 失去可信度"一句没提；教材 p350 有现成原话（§7 的 NOTE 与图 2 补上）。
3. **对 $\alpha,\beta$ 的假设检验没有做**（L18 p12 承诺的后一半）：$\beta$ 的检验一行就够——$T=\hat\beta/\sqrt{S_R^2/S_{xx}}\sim t(n-2)$，与 CI 是同一条信息；§6 用对偶把 $H_0:\beta=0$ 的判定补了。
4. **$\sigma^2$ 的置信区间没做**：$(n-2)S_R^2/\sigma^2\sim\chi^2(n-2)$ 就摆在第 4 页，套第 5 讲的 $\chi^2$ 区间模板即可（教材习题 7.6-15 正是这道）。
5. **没有联合（simultaneous）区间**：教材也只有 pointwise band；"整条线同时 $95\%$"的问题（要 Bonferroni 型校正）进了教材脚注层面都没进讲义。
6. **没有练习题**：教材 7.6-1 至 7.6-20 共 20 道一道没选；本讲唯一可练的素材就是例题自身的变体（换 $x$、换水平、CI 换 PI）。
7. **小样本的局限没人说破**：$n=5$、自由度 3 让四条区间全部宽得吓人（PI 盖到负数），"这个区间宽到没有实际用处"这句实务判断讲义没说，本笔记 §12 末补了一句。

**如果只做三件事，建议这三件：**

1. **默写 §0.1 的总表**：四个对象、四个 $c$、一个自由度 $n-2$、PI 多的那个 1。能默写这张表，第 17 页的四组公式就全在手上。
2. **用例题手算四条半宽**：$1.373$、$0.971$、$1.456$、$3.397$（最后一条注意课件印错），再自己加减出端点，与 §14 速查表对答案。
3. **回答一个讲义没问的问题**："$\beta$ 的区间包含 0，能说 $x$ 与 $y$ 没关系吗？"（答：不能。只是没能力排除 $\beta=0$——$n=5$、自由度 3，$95\%$ 区间 $(-0.546,1.396)$ 宽到 $\pm0.97$；要下结论需要更多数据或更强的设计。这条同时复习了第 6–8 讲"不拒绝 ≠ 接受"。）
