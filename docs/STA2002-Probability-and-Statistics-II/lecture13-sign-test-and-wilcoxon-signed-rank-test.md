---
title: Lecture 13 符号检验与 Wilcoxon 符号秩检验（Sign Test & Wilcoxon Signed Rank Test）
---

# STA2002 概率与统计 II · 第 13 讲笔记
## Sign Test & Wilcoxon Signed Rank Test（符号检验与符号秩检验）

> 授课：Zhenxing Guo、Ka Wai Tseng（香港中文大学（深圳）数据科学学院，2026 年 11 月）
> 教材：Hogg, Tanis & Zimmerman (2015) *Probability and Statistical Inference*, 9th ed.，对应 **§8.4 The Wilcoxon Tests**（页 389–399）。教材两道例题与讲义相同（呼叫中心 20 个间隔、10 条太阳鱼），另多给 Table 8.4-1（16 个绝对差的全局秩表）与并列值处理说明。
> 材料：讲义 `Lecture13 - Sign Test, Wilcoxon Signed Rank Test.pdf`（**21 页**），笔记完全基于课件，本讲无板书。我补充、推导或复算的内容一律标 **【补】** 或 alert，文末诚实备注逐条列出。
> **页码**：第 7 页是第 6 页的完整复制（两页页脚都印 "6 / 20"），所以 PDF 有 21 页而页脚只到 20；第 8 页起 PDF 页码比页脚大 1。本笔记统一用 **PDF 物理页码**，§0 对照表附页脚号。
> **核验**：讲义每个数（$w=9$、$0.748$、$0.0414$、十个差值、十个秩、$w=25$、$385$、$0.11$、$n=14$、$2.5$、$26$、$1015$、$31.86$、$52.41$）都复算过。零分布没查表，用 $2^n$ 枚举重建，$n=10$ 走完 $2^{10}=1024$ 个符号分配，精确尾概率 $\Pr(W\ge25)=0.116211$（讲义只给近似 $0.11$）。**并发现一处实质错误：第 19 页秩表按"分行顺序"发秩、不是全局按大小发放，$w$ 应为 $48$ 不是 $26$**（结论不变，统计量与 $p$ 值都错，见诚实备注第 1 条 ⚠️）。

---

## 0. 本讲地图（这一讲在干什么）

*第 12 讲给了"不假设分布的区间"，本讲给"不假设分布的检验"，并解释为什么同一份数据在两个检验下 $p$ 值不同。*

**建议分三遍读。** 前半（符号检验）很短；后半（Wilcoxon）有四块硬内容：零分布（$H_0$ 下统计量的分布）、CLT、连续性修正、ties。

| 遍次 | 读哪里 | 读完应该能 |
| --- | --- | --- |
| 第一遍（主线） | §2–§4（符号检验与例题一）→ §7–§9（Wilcoxon 的三步构造与例题二）→ §18（例题三结论） | 拿到一组数，会算 $W$、查/算尾概率、下结论 |
| 第二遍（深化） | §5（双侧临界域与 $\alpha$）→ §10–§13（零分布、Lyapunov CLT、为什么修正量是 $+1$）→ §14 | 解释 $W$ 为什么等于 $\sum\pm k$ 的分布、为什么步长是 2 |
| 第三遍（考前） | §15–§17（ties）→ §19（两个检验怎么选）→ §21–§24 | 知道假设差别、功效代价，哪些是我补的 |

第一遍可跳过 §11（讲义注明 "not required for this course"）与 §10–§12（零分布的来由，"为什么"不是"怎么做"）。

第 6–9 讲的检验全部建立在"$\bar X$ 分布已知"上（正态总体 → $Z$/$t$/$\chi^2$/$F$；大样本 → CLT）；第 12 讲换了区间，本讲换检验这半边。两种新检验的差别：

| | 用到什么信息 | 需要什么假设 | 代价 |
| --- | --- | --- | --- |
| **符号检验（sign test）** | 只用差值的**正负号** | 只需总体连续 | 扔掉幅度，功效低 |
| **Wilcoxon 符号秩检验** | 用差值的**符号 + 绝对值大小** | 总体连续 **且分布对称** | 多一条假设；假设不成立时水平会失真 |

**"多一条假设换更高功效"是本讲主线。** 讲义第 8 页只说前半句（"ignore the magnitude"），后半句（Wilcoxon 要对称性）没说，§6、§19 补上。

| PDF 页 | 页脚号 | 内容 | 本笔记 | 配图 |
| --- | --- | --- | --- | --- |
| 第 1 页 | 1/20 | 封面 | —— | — |
| 第 2 页 | 2/20 | Introduction：两种 distribution-free 检验 | §1 | — |
| 第 3 页 | 3/20 | 符号检验的设定与三种备择 | §2 | — |
| 第 4 页 | 4/20 | 例题一题干：呼叫中心 20 个间隔 | §3 | — |
| 第 5 页 | 5/20 | 例题一解答：$w=9$、$p$ 值 $0.748$ | §4 | — |
| 第 6 页 | 6/20 | 双侧临界域与第一类错误 $0.0414$ | §5 | 图 5.1 |
| **第 7 页** | **6/20（重复）** | **与第 6 页逐字相同** | §5.4 | — |
| 第 8 页 | 7/20 | 符号检验的局限 → Wilcoxon 的动机 | §6 | — |
| 第 9 页 | 8/20 | Wilcoxon 的假设与符号函数 | §7 | — |
| 第 10 页 | 9/20 | 三步构造带符号秩统计量 | §8 | — |
| 第 11 页 | 10/20 | 例题二：10 条太阳鱼，$w=25$ | §9 | 图 9.1 |
| 第 12 页 | 11/20 | 零分布：$V=\sum V_k$ 的构造 | §10 | 图 10.1 |
| 第 13 页 | 12/20 | Lyapunov CLT 定理（注明不考） | §11 | — |
| 第 14 页 | 13/20 | 用 Lyapunov 得到 $W$ 的正态近似 | §12 | — |
| 第 15 页 | 14/20 | 连续性修正：为什么是 $+1$ 而不是 $+0.5$ | §13 | 图 13.1 |
| 第 16 页 | 15/20 | 例题二续：$p$ 值 $\approx0.11$，不拒绝 | §14 | — |
| 第 17 页 | 16/20 | ties 的两条处理规则 | §15 | — |
| 第 18 页 | 17/20 | 例题三题干：16 个观测、两个等于 $m_0$ | §16 | — |
| 第 19 页 | 18/20 | 例题三的秩表与 $w=26$（**秩发错了**） | §17 | 图 17.1 |
| 第 20 页 | 19/20 | 例题三结论：$\sigma_W\approx31.86$、临界值 $52.41$ | §18 | — |
| 第 21 页 | 20/20 | Summary：两个检验的假设与零分布对照 | §20 | — |
| — | — | 功效实测、速查表、核心直觉、术语对照、诚实备注 | §19、§21–§24 | 图 19.1 |

### 0.1 一句话概括本讲的结构

> [!IMPORTANT]
> **两个检验共用"翻转符号"机制，区别在符号贴在哪。** 符号检验把每个观测压成一个 $\pm$，统计量是 $n$ 个伯努利之和 $\Rightarrow W\sim\mathrm{Bin}(n,\tfrac12)$；Wilcoxon 把绝对差的大小保留成秩 $1,2,\ldots,n$，再给每个秩随机贴一个 $\pm$：
> $$W=\sum_{k=1}^{n}\mathrm{sign}(X_k-m_0)\cdot R_k\ \overset{H_0}{=}\ \sum_{k=1}^{n}V_k,\qquad P(V_k=\pm k)=\tfrac12,$$
> 于是 $E(W)=0$、$\operatorname{Var}(W)=\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}{6}$，$n$ 大时用正态近似。**关键在"$\overset{H_0}{=}$"：需要总体对称**，对称才能让秩等概率拿到正负号——连续保证不了这条独立性（§7、§10 详述）。

### 0.2 与本讲关系最近的三处往讲接口

| 往讲留下的线 | 本讲在哪里接上 |
| --- | --- |
| 第 6 讲：$\alpha$、$p$ 值、拒绝域方向（"大值/小值/两头"哪种算极端） | 第 3、5、6 页全在重复这套语言；第 5 页那句 "As large value of $W$ favors $H_1$" 就是在定方向 |
| 第 9 讲 §16.3–§16.5：离散数据的实际水平是阶梯函数，名义 $5\%$ 常够不到，必须用精确分布回验 | 本讲再现两次：$n=20$ 单侧想要 $5\%$，$\Pr(W\ge14)=0.0577$ 超了、$\Pr(W\ge15)=0.0207$ 又太保守；$n=10$ 的 Wilcoxon 精确临界值 $W\ge35$（实际 $\alpha=0.0420$），下一档 $W\ge33$ 就到 $0.0527$ |
| 第 12 讲：$\Pr(X_{(i)}<m_0<X_{(j)})=\Pr(i\le W\le j-1)$，$W\sim\mathrm{Bin}(n,p)$ | 与本讲符号检验**是同一个二项分布**：第 12 讲的区间盖住 $m_0$ $\iff$ 本讲符号检验不拒绝 $H_0:m=m_0$（对偶见 §19.3） |

这张表是我整理的，讲义没有画。第 10–11 讲的顺序统计量在本讲只以"秩"出现——第 10 页的 $R_k$ 就是 $\lvert X_k-m_0\rvert$ 这 $n$ 个数的名次。

### 0.3 中位数检验题怎么走（流程图）

```mermaid
flowchart TD
    A["一组观测 x1..xn 与给定 m0<br/>要检验中位数"] --> B{"先看图：差值的分布<br/>对称吗？（第 11 讲 Q-Q 图）"}
    B -- "明显偏态或不知道" --> C["符号检验：只数正负号"]
    B -- "近似对称" --> D{"样本里有没有<br/>等于 m0 或并列的差值？"}
    C --> D2["没有 ties 问题<br/>（符号只分正负）"]
    D -- "有 xk = m0" --> E["删掉这些观测<br/>n 变小，重算秩"]
    D -- "有 |xk-m0|=|xj-m0|" --> F["并列的绝对差<br/>取平均秩"]
    D -- "都没有" --> G["正常发秩 1..n"]
    E --> G
    F --> G
    G --> H["Wilcoxon：算带符号秩之和 w"]
    C --> I{"n 大不大？"}
    H --> I
    I -- "n 约小于等于 15" --> J["用 2 的 n 次方枚举<br/>或查表拿精确尾概率"]
    I -- "n 大" --> K["正态近似：均值 0<br/>方差 n(n+1)(2n+1)/6<br/>Wilcoxon 要加整单位修正 +1"]
    J --> L["比较 p 值与 alpha<br/>下结论"]
    K --> L
    D2 --> I
```

**这张图是我整理的，讲义没有画。** 三个分岔点：能否假设对称（用哪个检验）、有无 ties（秩怎么发）、$n$ 大不大（枚举还是正态近似）。

### 0.4 来源标注约定

- 无标记 → 讲义原文或对讲义的直接展开；
- **【补】** → 讲义没有、由我补充、推导或复算（文末诚实备注逐条列出）；
- alert → 同为补充，标题写明类别（补充 / 技巧 / 重要 / 课件笔误 / 注意）。

---

## 1. 本讲要交付什么（讲义第 2 页）

讲义第 2 页原文：

> In this lecture, we will learn two kinds of distribution-free hypothesis testing
> Sign test
> Wilcoxon signed rank test
> Suggested reading: Chapter 8.4 of the textbook.

**"distribution-free"（分布无关：结论不依赖总体的具体分布形状）在本讲比第 12 讲微妙。**【补】符号检验的零分布对一切连续 $F$ 都成立（$W\sim\mathrm{Bin}(n,\tfrac12)$ 只用到 $\Pr(X_i<m_0)=\tfrac12$）；**但 Wilcoxon 的零分布多要一条"$F$ 关于 $m$ 对称"**——它 free 的是分布形状，不是一切假设。

教材 §8.4 原话："in addition to assuming that the random variable $X$ is of the continuous type, we must also assume that the pdf of $X$ is symmetric about the median **in order to find the distribution of this new statistic**"。对称性是为**求统计量的分布**，不是为检验本身成立。

> [!NOTE] 补充：为什么"检验不需要分布、但零分布需要分布"
> 【补】$H_0$ 为真时 $\Pr(X_i<m_0)=\Pr(X_i>m_0)=\tfrac12$，只用连续；符号检验的统计量只依赖这些 0/1 信息，零分布对一切连续 $F$ 成立。Wilcoxon 还依赖"$\lvert X_i-m_0\rvert$ 排第几"，要"$\pm$ 号与秩独立、各秩等概率拿正负号"，就需要左右两侧形状一样，即对称。不对称时（如右偏）大的绝对差更常出现在正号一侧，$W$ 的零分布右移，名义 $5\%$ 实际水平偏高（§19.2 实测）。

---

## 2. 符号检验的设定（讲义第 3 页）

讲义第 3 页原文：

> Suppose we have random sample $X_1,\ldots,X_n$, i.i.d., from continuous distribution with median $m$. We would like to test for median $m$: $H_0:m=m_0$ against either $H_1:m>m_0$ or $H_1:m<m_0$ or $H_1:m\ne m_0$.
> **Sign test counts the number of $X_i$'s that favor $H_1$.**

**四个要素**【补】：

1. **检验对象是中位数 $m$**，不是均值（第 6–9 讲检验的是 $\mu$、$\sigma^2$、$p$）。中位数对分布形状无偏好，代价是没有 $\bar X$ 那样好用的精确分布。
2. **只假设"连续"**：连续保证 $\Pr(X_i=m_0)=0$，每个观测非左即右，计数干净。
3. **三种备择都会判方向**：$H_1:m>m_0$ ⇒ $m_0$ 左边的观测偏**少**；$H_1:m<m_0$ ⇒ 左边的偏**多**。
4. **"counts the number of $X_i$'s that favor $H_1$"** 是总原则：统计量选成"越大越支持 $H_1$"的形式。

> [!WARNING] 注意：同一个字母 W 在两种方向定义下含义相反，先看清数的是哪一边
> 【补】本讲定义 $W=\sum_{i=1}^{n}\mathbf{1}(X_i<m_0)$，"**小于** $m_0$ 的个数"（第 5、21 页同）：$H_1:m<m_0$ 对应**大** $W$、$H_1:m>m_0$ 对应**小** $W$。教材 §8.4 的 $Y$（负差个数）与讲义一致；很多软件与另一派教材（含第 12 讲的 $S^{+}=\#(X_i>m_0)$）方向相反，同一数据的 $p$ 值互补。保险动作：先问"若 $H_1$ 为真，$m_0$ 左边的观测变多还是变少"再定尾，别背"大于就右尾"。

---

## 3. 例题一：呼叫中心的 20 个时间间隔（讲义第 4 页）

讲义第 4 页原文：

> **Example.** Let $X$ denote the length of time in seconds between two calls entering a call center. Let $m$ be the median of time intervals. Based on a sample of 20 observations,
> 6.8, 5.7, 6.9, 5.3, 4.1, 9.8, 1.7, 7.0, 2.1, 19.0, 18.9, 16.9, 10.4, 44.1, 2.9, 2.4, 4.8, 18.9, 4.8, 7.9
> We would like to test $H_0:m=6.2$ vs $H_1:m<6.2$ at significant level $\alpha=0.05$.

**数据核对。**【补】20 个数 ✓；小于 $6.2$ 的有 $5.7,5.3,4.1,1.7,2.1,2.9,2.4,4.8,4.8$ 共 **9 个** ✓，与第 5 页 $w=9$ 一致（无并列值，也没有恰等于 $6.2$ 的）。

**数据形状**【补】：排序后 $1.7,2.1,2.4,2.9,4.1,4.8,4.8,5.3,5.7,6.8,6.9,7.0,7.9,9.8,10.4,16.9,18.9,18.9,19.0,44.1$，样本中位数 $=6.85$、均值 $=10.585$。均值远大于中位数、右尾很长（$44.1$ 是明显离群值）——这正是该用非参数方法的情形，也是教材选它的原因。

> [!TIP] 技巧：备择方向与数据相反时 p 值会大于 0.5，这不是算错
> 【补】本例 $H_1:m<6.2$ 期待左边观测多，实际只有 $9/20=45\%$，数据微微**反对** $H_1$，故 $p=\Pr(W\ge9)=0.748>0.5$ ✓。$p>0.5$ 的含义是"观测连方向都不对"，任何水平都不会拒绝。

---

## 4. 例题一解答：$w=9$、$p$ 值 $0.748$（讲义第 5 页）

讲义第 5 页原文：

> **Solution.** Let $W$ denote the number of time intervals less than 6.2, $W=\sum_{i=1}^{20}\mathbf{1}(X_i<6.2)$. Under $H_0$, $m=6.2$ is median, so $\Pr(X_i<6.2)=\frac12$, $W\sim\mathrm{Bin}(20,\frac12)$. Thus, we let $W$ be the test statistics. Based on the observations, the realized value is $w=9$.
> As large value of $W$ favors $H_1$, so $p$-value is $\Pr(W\ge9;H_0)=\Pr(W\ge9;W\sim\mathrm{Bin}(20,\frac12))=0.748>0.05$.
> Thus, we fail to reject $H_0$ at level 5%.

**四步核对。**【补】

1. **分布**：$H_0$ 下 $\Pr(X_i<6.2)=F(6.2)=\tfrac12$（中位数定义 + 连续性），$n=20$ 次独立 ⇒ $W\sim\mathrm{Bin}(20,\tfrac12)$。没用 $F$ 的任何形状信息——这就是 distribution-free。
2. **实现值**：$w=9$ ✓（§3 已点数）。
3. **方向**：$H_1:m<6.2$ ⇒ 真中位数更小 ⇒ $6.2$ 左边更多 ⇒ **大 $W$ 支持 $H_1$** ✓。
4. **$p$ 值**：$\Pr(W\ge9)=1-\Pr(W\le8)$，`scipy.stats.binom(20,0.5).sf(8)` 算得 $0.748278$ ✓ 讲义 $0.748$。

> [!IMPORTANT] 重要：p 值是"零假设下出现至少同样支持备择假设的结果"的概率
> 【补】$p=\Pr_{H_0}(W\ge w)$（大值方向）或 $\Pr_{H_0}(W\le w)$（小值方向），双侧取两尾之和；第 5 页那句 "As large value of $W$ favors $H_1$" 就是实例——**先定方向，再定尾**。"双侧乘 2"在离散分布上常不等于两尾之和；本讲 $0.0414=2\times\Pr(W\le5)$ 纯属 $\mathrm{Bin}(20,\tfrac12)$ 对称的巧合，$p\ne\tfrac12$ 时不等。

---

## 5. 双侧临界域与第一类错误（讲义第 6 页；第 7 页是它的复制）

### 5.1 题目与解答

讲义第 6 页原文：

> For the hypothesis test for the median $H_0:m=7.2$ vs $H_1:m\ne7.2$. Large or small values of $W$ both favor $H_1$. Consider the critical region $C=\{(x_1,\ldots,x_n)\mid w\le5 \text{ or } w\ge15\}$. What is the type I error of the test or the significance level $\alpha$?
> Under $H_0$, $W\sim\mathrm{Bin}(20,\frac12)$. The probability of a type I error is
> $$\Pr(W\in C;H_0)=\Pr(W\le5;H_0)+\Pr(W\ge15;H_0)=\Pr(W\le5)+\Pr(W\ge15)=0.0414.$$

**核对。**【补】$\Pr(W\le5)=\Pr(W\ge15)=0.020695$（对称），和为 $0.041389$ ✓ 讲义 $0.0414$。这道题换了 $m_0$（$6.2\to7.2$）但没换数据【补】：只问临界域的水平、不需要实现值，是"设计检验"题，与第 4–5 页的"用数据检验"是两种题型；讲义未说明，易被误读成第二问。

### 5.2 为什么临界域取 $\{w\le5\}\cup\{w\ge15\}$（【补】）

$n=20$ 时 $\mathrm{Bin}(20,\tfrac12)$ 关于 $10$ 对称，两尾各取 $\le5$ 与 $\ge15$ 最自然；实际水平离散，候选如下：

| 临界域 | $\alpha$（实际水平） | 评价 |
| --- | --- | --- |
| $w\le6$ 或 $w\ge14$ | $0.1153$ | 远超 $0.05$ |
| $w\le5$ 或 $w\ge15$ | $0.0414$ | 讲义采用，**最接近且不超过 $0.05$** ✓ |
| $w\le4$ 或 $w\ge16$ | $0.0118$ | 保守得多 |

**离散 α 台阶（本讲只在此展开）**：离散世界里"恰好 $5\%$"通常不存在，只能取"不超过名义值的最大一档"，与第 9 讲 §16.3 同构。

### 5.3 单侧呢？（【补】，教材给了答案）

教材 Example 8.4-1 用同一份呼叫中心数据取**单侧** $C=\{y:y\ge14\}$，$\alpha=0.0577$；我复算 $\Pr(W\ge14)=0.057659$ ✓。$0.0577>0.05$——**教材取"最接近名义值"而非"不超过"**，下一档 $\Pr(W\ge15)=0.0207$ 又太保守。答题按课程口径（第 6 页用"不超过"档）。

### 5.4 关于第 6 页与第 7 页

讲义第 7 页与第 6 页**逐字相同**（页脚都印 "6 / 20"）——排版重复，不是"第二问"。

> [!WARNING] 课件笔误：第 7 页是第 6 页的完整复制，页码也重复
> 讲义共 21 页、页脚只到 "20 / 20"，因为第 6 页被插了两次。**影响**：第 8 页起 PDF 第 $N$ 页对应页脚第 $N-1$ 页，老师报页码时要确认体系；本笔记统一用 PDF 物理页码。**判据（`pymupdf` 比对与页脚序列）见诚实备注第 2 条。**

![Bin(20,1/2) 的概率条，两端拒绝域与观测值高亮](img/STA2002-L13-可视化01-符号检验的二项零分布.png)

*图 5.1　符号检验零分布 $W\sim\mathrm{Bin}(20,\tfrac12)$ 与双侧拒绝域（我绘制；`binom.pmf` 现算）。玫红是 $w\le5$ 与 $w\ge15$，合计 $\alpha=0.0414$；深蓝是观测值 $w=9$。① 分布关于 $10$ 对称，两尾各 $0.0207$；② 观测偏左，与 $H_1:m<6.2$ 方向**相反**，故 $p$ 高达 $0.7483$；③ 相邻格点概率落差大（离散档位的几何原因）*

---

## 6. 符号检验的局限与 Wilcoxon 的动机（讲义第 8 页）

讲义第 8 页原文：

> In the sign test, the test statistic is the number of $X_i$'s less than the median value under the null hypothesis $m=m_0$: $W=\sum_{i=1}^{n}\mathbf{1}(X_i<m_0)$.
> The limitation of the sign test is that we only consider the sign of the difference between $X_i$ and $m_0$ but ignore the magnitude of the difference.
> Wilcoxon signed rank test considers both the sign and magnitude of the difference between $X_i$ and $m_0$.

**"扔掉幅度"损失了什么。**【补】两个假想样本（$n=5$、$m_0=0$）：A $-0.1,\;0.2,\;-0.3,\;0.4,\;-0.5$，B $-100,\;0.2,\;-50,\;0.4,\;-80$——都是三个负号，符号检验的计数和 **$p$ 值完全一样**。但 B 的负差大得离谱，直觉上 B 更有力地说明"中位数在 0 左边"。Wilcoxon 先按绝对差发秩 $1,\ldots,5$，再连同符号相加——B 的巨大负差拿到大秩 $4,5$，把 $W$ 狠狠拉向负方向。

> [!CAUTION] 注意：讲义只说了"多用了信息"，没说"多付了一条假设"（对称性警告，本讲只此一次展开）
> 【补】第 8 页把 Wilcoxon 写成纯粹的升级，像"免费的功效"。**不是免费的**：第 9 页第一行就要求对称（"from a **symmetric** and continuous distribution"）。符号检验只要连续，Wilcoxon 要连续**加对称**；不对称时实际水平失真——右偏总体模拟（$n=10$、$H_0$ 成立、名义单侧 $5\%$，Wilcoxon 实际水平 $0.0420$）：**真实拒绝率 $0.095$，接近名义值两倍**（§19.2、图 19.1）。**Wilcoxon 用一条对称性假设，买更高的功效。**

---

## 7. Wilcoxon 的假设与符号函数（讲义第 9 页）

讲义第 9 页原文：

> **Assumption:** $X_1,\ldots,X_n$ are i.i.d. random samples from a symmetric and continuous distribution with median $m$.
> **Null Hypothesis:** $H_0:m=m_0$, where $m_0$ is a given constant.
> To build the test statistics, we first introduce sign function $\mathrm{sign}(z)=\begin{cases}1 & z>0\\ -1 & z<0\end{cases}$

**两条假设各自挡掉什么。**【补】

| 假设 | 挡掉的问题 | 违反后会怎样 |
| --- | --- | --- |
| 连续 | $\Pr(X_i=m_0)>0$（差值恰好为 0） | 符号无从定义；第 17 页的"删掉等于 $m_0$ 的观测"就是补救 |
| 对称 | 秩与符号不再独立 | $W$ 的零分布不是 $\sum\pm k$，$p$ 值算错（§19.2 实测失真到 $0.095$） |

**对称 + 连续 ⇒ 中位数唯一且 $F(m+x)+F(m-x)=1$**：给定 $\lvert X_i-m_0\rvert=d$，左右各有概率 $\tfrac12$——第 12 页"$\pm$ 独立等概率"论证依赖的正是它（§10）。

> [!NOTE] 补充：sign(0) 没定义，但处理规则要到第 17 页才给
> 【补】第 9 页的符号函数只列 $z>0$ 与 $z<0$，$z=0$ 悬空；第 17 页才补"若 $x_k=m_0$ 就删掉该观测、用缩小后的样本量继续"。**遇到 $x_k=m_0$ 不是报错，是删数据并把 $n$ 改小**（秩的个数、方差里的 $n$ 都跟着改——第 20 页正是 $16-2=14$）。

---

## 8. 三步构造带符号秩统计量（讲义第 10 页）

讲义第 10 页原文（三条编号步骤）：

> 1. Rank the absolute values $\lvert X_1-m_0\rvert,\ldots,\lvert X_n-m_0\rvert$ in ascending order. Denote the rank of $\lvert X_k-m_0\rvert$ by $R_k$.
> 2. For each $R_k$, associate the sign of difference $X_k-m_0$: if $X_k-m_0>0$, use $R_k$; if $X_k-m_0<0$, use $-R_k$. We call the product of $\mathrm{sign}(X_k-m_0)$ and $R_k$ signed ranks.
> 3. Construct the test statistics $W:=\sum_{k=1}^{n}\mathrm{sign}(X_k-m_0)\cdot R_k$. $W$ is called the Wilcoxon signed rank statistic.

**三步合成一个式子**【补】：

$$W=\sum_{k=1}^{n}\mathrm{sign}(X_k-m_0)\cdot R_k,\qquad R_k=\#\{j:\lvert X_j-m_0\rvert\le\lvert X_k-m_0\rvert\}\ \ (\text{并列时取平均}).$$

$R_k$ 就是"第 $k$ 个观测的绝对差排第几小"，$(R_1,\ldots,R_n)$ 是 $1,\ldots,n$ 的排列（无 ties 时）。教材特别强调："Note that $R_1,R_2,\ldots,R_n$ is a permutation of the first $n$ positive integers $1,2,\ldots,n$"——**这是 $\operatorname{Var}(W)=\sum k^2$ 的前提**：$\sum R_k^2=\sum k^2=\frac{n(n+1)(2n+1)}{6}$，与数据大小无关。

> [!WARNING] 注意：W 这个字母在本讲被用了两次，含义完全不同
> 【补】第 5 页的 $W=\sum\mathbf{1}(X_i<m_0)$ 是符号检验计数（取值 $0,\ldots,n$，$\mathrm{Bin}(n,\tfrac12)$）；第 10 页的 $W=\sum\mathrm{sign}(X_k-m_0)R_k$ 是 Wilcoxon 秩和（可正可负、步长 2，分布 $\sum\pm k$）。第 21 页 Summary 把两个 $W$ 并排。**建议**：记 $W_{\text{sign}}$/$W_{\text{rank}}$，或把 Wilcoxon 的写成 $T$——两者方差、临界值、修正量全不同，混用是最容易失分的坑。

---

## 9. 例题二：10 条太阳鱼（讲义第 11 页）

讲义第 11 页原文：

> **Example.** Suppose the lengths of $n=10$ sunfish are 5.0, 3.9, 5.2, 5.5, 2.8, 6.1, 6.4, 2.6, 1.7, 4.3. We shall test $H_0:m=3.7$ against $H_1:m>3.7$. Based on the data, we have
>
> | $x_k-m_0$ | 1.3 | 0.2 | 1.5 | 1.8 | −0.9 | 2.4 | 2.7 | −1.1 | −2.0 | 0.6 |
> | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
> | $\lvert x_k-m_0\rvert$ | 1.3 | 0.2 | 1.5 | 1.8 | 0.9 | 2.4 | 2.7 | 1.1 | 2.0 | 0.6 |
> | Ranks | 5 | 1 | 6 | 7 | 3 | 9 | 10 | 4 | 8 | 2 |
> | Signed Ranks | 5 | 1 | 6 | 7 | −3 | 9 | 10 | −4 | −8 | 2 |
>
> The realized Wilcoxon signed rank statistic is $w=5+1+6+7-3+9+10-4-8+2=25$.
> **Question:** What is distribution of test statistic $W$ under $H_0$?

**逐列核对。**【补】十个差值逐一复算 ✓：$1.3,0.2,1.5,1.8,-0.9,2.4,2.7,-1.1,-2.0,0.6$；绝对值升序 $0.2,0.6,0.9,1.1,1.3,1.5,1.8,2.0,2.4,2.7$ → 秩 $1,\ldots,10$ ✓（`scipy.stats.rankdata` 独立验证一致）；带符号秩之和 $5+1+6+7-3+9+10-4-8+2=25$ ✓；正负号 7 正 3 负 ✓（教材也点出 "the number of the 10 lengths that are less than 3.7 is 3"）。方向【补】：$H_1:m>3.7$ ⇒ 正差多且大 ⇒ **大 $W$ 支持 $H_1$** ✓。

![十个带符号秩的柱与累计和折线](img/STA2002-L13-可视化02-太阳鱼的带符号秩.png)

*图 9.1　太阳鱼十个带符号秩（我绘制；数值同第 11 页的表，横轴按观测顺序 $k=1,\ldots,10$）。绿柱正差（7 个）、玫红柱负差（3 个），柱高是秩；蓝线是累计和，终点 $w=25$。① 最大两秩 $+9,+10$ 都是正号——"大差偏正"支持 $H_1:m>3.7$；② 三个负号拿到 $-3,-4,-8$，没把累计和拉回零点；③ 同样的符号分配给"绝对值全相等"的数据，$w$ 退化为符号检验的信息量——**柱高差异就是 Wilcoxon 多用的信息***

> [!TIP] 练习 9.1
> 【补】不用查表，判断：若把这 10 个数改成 $3.7\pm0.001$（所有 $\lvert x_k-m_0\rvert$ 都相等），$w$ 会是多少？
> **参考答案。** 所有秩都变成平均秩 $\frac{1+2+\cdots+10}{10}=5.5$，$w=5.5\times(\text{正号数}-\text{负号数})=5.5\times(7-3)=22$。**这时 $w$ 只携带符号信息**，与符号检验完全等价——"绝对值大小被抹平"的极端情形。

---

## 10. 零分布：$V=\sum V_k$ 的构造（讲义第 12 页）

讲义第 12 页原文：

> Consider $V=\sum_{k=1}^{n}V_k$, where $v_1,\ldots,v_k,\ldots,v_n$ are independent, and $v_k=\begin{cases}k & \text{with probability }1/2\\ -k & \text{with probability }1/2\end{cases}$. $V$ is a sum of integers $1,2,\ldots,n$, each of which independently receives their positive/negative signs.
> The distribution of $W$ under $H_0$ is the same as $V$: $W$ is a sum that contains the integers $1,2,\ldots,n$, each with a positive or negative sign. The assignments of these $n$ signs are independent because $X_1,X_2,\ldots,X_n$ are mutually independent. Under $H_0$, both the probabilities of positive and negative sign are $1/2$.

**这段论证有三层，中间一层讲义漏了。**【补】

1. **秩是确定的集合 $\{1,\ldots,n\}$**（§8），$W$ 的随机性**只在符号上**。
2. **每个符号概率 $1/2$**：$H_0$ 下 $\Pr(X_k<m_0)=\tfrac12$ ✓（连续 + 中位数定义）。
3. **符号与秩相互独立** ← **讲义没写这步**：符号之间独立 ≠ 符号与秩独立；需要的是给定任意绝对值大小，各观测落在哪侧仍各 $\tfrac12$ 且互不影响——**这正是对称性的作用**（右偏反例见 §1）。

> [!IMPORTANT] 重要：W 与 V 同分布的条件是"连续 + 对称"，不是只有连续
> 【补】三层写全：$\Pr(\text{符号}\mid \text{绝对值})=\tfrac12$ 且独立 $\iff$ 总体关于 $m_0$ 对称。Wilcoxon 的表、$\frac{n(n+1)(2n+1)}{6}$ 方差、$+1$ 修正**全部只在对称前提下有效**；第 12 页论证只引用"独立"和"$1/2$"、没调用第 9 页的 symmetric——本讲论证上最大的缺口（诚实备注第 3 条）。

**$V$ 的分布怎么算。**【补】$V$ 取 $2^n$ 个符号分配，每个概率 $2^{-n}$：

$$\Pr(V=v)=2^{-n}\cdot\#\{(\varepsilon_1,\ldots,\varepsilon_n)\in\{\pm1\}^n:\textstyle\sum k\varepsilon_k=v\}.$$

我没查表，用 DP 卷积重建 $n=10$ 的分布（1024 个分配）：支撑 56 个点、$E(V)=0$、$\operatorname{Var}(V)=385.0000$ ✓ 与 $\frac{10\cdot11\cdot21}{6}=385$ 一致。

**奇偶性**【补】：$V=\sum k\varepsilon_k=\sum k-2\sum_{\varepsilon_k=-1}k=55-2(\text{某些整数之和})$，故 $n=10$ 时 **$V$ 恒为奇数**、格点间隔 $2$——直接决定 §13 的修正量。奇偶一般随 $\frac{n(n+1)}2$：$n=10$ 时 $55$ 奇 ⇒ 全奇；$n=4$ 时 $10$ 偶 ⇒ 全偶（枚举验证 ✓）。

![n=10 的精确零分布概率条与叠加的正态密度](img/STA2002-L13-可视化03-精确零分布与正态近似.png)

*图 10.1　$W$ 的精确零分布（$n=10$，1024 个分配枚举，我绘制）与正态近似 $N(0,385)$（橙色，$\sigma=19.621$）。红虚线是 $w=25$，绿点线是单侧 $5\%$ 精确临界值 $W\ge35$（实际 $\alpha=0.0420$）。① 精确分布是**离散奇数格点**、正态连续——修正的由来；② 形状接近但尾部有差：$\Pr(W\ge25)$ 精确 $0.1162$、近似 $0.1106$；③ $W\ge35$ 给 $0.0420$、退一档 $W\ge33$ 跳到 $0.0527$*

---

## 11. Lyapunov 的中心极限定理（讲义第 13 页）

讲义第 13 页原文：

> **Theorem.** Let $X_1,X_2,\ldots,X_n$ be independent random variables with: Finite means $E[X_k]=\mu_k$; Finite variances $\operatorname{Var}(X_k)=\sigma_k^2$; Finite $(2+\delta)$-th moments for some $\delta>0$. If the above three conditions hold,
> $$\frac{T_n}{s_n}=\frac{\sum_{k=1}^{n}(X_k-\mu_k)}{\sqrt{\sum_{k=1}^{n}\sigma_k^2}}\xrightarrow{d}N(0,1),\qquad s_n^2=\sum_{k=1}^{n}\sigma_k^2,\quad T_n=\sum_{k=1}^{n}(X_k-\mu_k).$$
> Lyapunov's CLT is not required for this course.

**讲义声明"不考"，但定理陈述不完整。**【补】Lyapunov 条件的正式写法：存在 $\delta>0$ 使

$$\lim_{n\to\infty}\frac{1}{s_n^{2+\delta}}\sum_{k=1}^{n}E\bigl|X_k-\mu_k\bigr|^{2+\delta}=0 .$$

讲义列的三条"矩有限"只让比值**有意义**，不自动让它**趋于 0**；i.i.d. 情形三条有限确实足够（比值 $\sim n\cdot C/(n\sigma^2)^{1+\delta/2}\to0$），但本讲 $V_k$ **独立不同分布**（方差 $k^2$ 随 $k$ 增大），必须真验。**我替讲义验了一遍（$\delta=1$）。**【补】

$$\sum_{k=1}^{n}E\lvert V_k\rvert^3=\sum_{k=1}^{n}k^3=\left[\frac{n(n+1)}{2}\right]^2,\qquad s_n^3=\left[\frac{n(n+1)(2n+1)}{6}\right]^{3/2},$$

比值 $=\dfrac{[n(n+1)/2]^2}{[n(n+1)(2n+1)/6]^{3/2}}\to0$（分子 $\sim n^4/4$、分母 $\sim n^{9/2}/(3\sqrt3)$）；$n=5,10,20,50,100,1000$ 处为 $0.5516,\,0.4004,\,0.2868,\,0.1828,\,0.1296,\,0.0411$ ✓ 单调趋于 0。第 14 页"三个条件成立 ⇒ 可以用 CLT"结论对，只是**理由写漏了**。

> [!NOTE] 补充：n=10 时这个比值还有 0.40，别把渐近结论当精确结论
> 【补】"趋于 0"是 $n\to\infty$ 的陈述；$n=10$ 时比值 $0.4004$ 离 0 很远，渐近正态性在这个样本量没被定理"保证"。实测够用：精确尾 $0.1162$ vs 近似 $0.1106$ 只差 $0.0056$（图 10.1）。**定理给"为什么可以"，模拟/枚举给"这里准不准"。**

---

## 12. 用 Lyapunov 得到 $W$ 的正态近似（讲义第 14 页）

讲义第 14 页原文：

> For each $v_k$, $E(v_k)=0$, $\operatorname{Var}(v_k)=k^2$, $E(v_k^3)=0$. Thus, three conditions of Lyapunov's CLT hold for $V$. We have
> $$T_n=\sum_{k=1}^{n}[v_k-E(v_k)]=\sum_{k=1}^{n}v_k=V,\qquad s_n=\sum_{k=1}^{n}\operatorname{Var}(v_k)=\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}.$$
> Apply Lyapunov's CLT: $\dfrac{V}{\sqrt{n(n+1)(2n+1)/6}}\overset{\text{approx}}{\sim}N(0,1)$. Under $H_0$, $\dfrac{W}{\sqrt{n(n+1)(2n+1)/6}}\overset{\text{approx}}{\sim}N(0,1)$.

**三个矩核对。**【补】$E(V_k)=k\tfrac12+(-k)\tfrac12=0$ ✓；$\operatorname{Var}(V_k)=E(V_k^2)=k^2$ ✓；$E(V_k^3)=k^3\tfrac12+(-k)^3\tfrac12=0$ ✓（关于 0 对称，奇数矩全为 0）。**一处排版错误**【补】：讲义写 $s_n=\sum\operatorname{Var}(v_k)$，按第 13 页定义左边应是 $s_n^2$；下一行分母取根号用的才是 $s_n=\sqrt{\sum k^2}$（判据见诚实备注第 4 条）。

**$\sum k^2$ 检查**【补】：$n=10$ 得 $385$ ✓、$n=14$ 得 $1015$ ✓（第 20 页用它）；量级 $\approx n^3/3$（$1015$ vs $2744/3=915$，低阶项偏差）。

**结论的读法**：$H_0$ 下 $W\approx N\!\left(0,\frac{n(n+1)(2n+1)}{6}\right)$，均值恒为 0（$\pm$ 各半），方差只依赖 $n$；近似检验只需要 $\sigma_W=\sqrt{n(n+1)(2n+1)/6}$。

---

## 13. 连续性修正：为什么是 $+1$ 而不是 $+0.5$（讲义第 15 页）

讲义第 15 页原文：

> Recall half-unit correction: to approximate $\Pr(X\le k)$ for $X\sim\mathrm{Bin}(n,p)$ and integer $k$ by a normal distribution, we apply $\Pr(X\le k+0.5)$, as the discrete variable $X$ only takes the value of $0,1,2,\ldots,n$.
> Here, the Wilcoxon signed rank statistics $W$ takes values in steps of 2. Half-unit correction for binomial approximation turns to whole-unit correction for $W$, that is
> $$\Pr(W\le k)\approx\Phi\!\left(\frac{k+1}{\sqrt{n(n+1)(2n+1)/6}}\right).$$

**逻辑链（本讲最值得慢读的一页）。**【补】

1. **二项的格点间隔是 1**：要包含整数 $k$，把连续边界推到 $k+0.5$（格点占一格、中心在整数上）。
2. **Wilcoxon 的格点间隔是 2**（§10 已证）：格点占据宽度 2 的连续区间，右边界推到 $k+1$。
3. **一般规则**：格点间隔 $h$，修正量 $h/2$。二项 $h=1\Rightarrow0.5$；Wilcoxon $h=2\Rightarrow1$ ✓。

> [!TIP] 技巧：修正量算错，p 值会差出半个格点
> 【补】例题二：$n=10$、$\sigma_W=\sqrt{385}=19.6214$、观测 $w=25$。**正确（$+1$）** $\Pr(W\le23)\approx\Phi(24/19.6214)=\Phi(1.2232)=0.8894$ ⇒ $p=0.1106$ ✓ 讲义 $0.11$；**误用 $+0.5$** $\Phi(23.5/19.6214)=\Phi(1.1977)=0.8845$ ⇒ $p=0.1155$；**不修正** $\Phi(25/19.6214)=\Phi(1.2741)=0.8987$ ⇒ $p=0.1013$。结论不变，但精确值 $0.116211$，$+1$ 最接近。判据：把要包含的格点整个包住——$W\le23$ 的边界是 $24$（$23$ 与 $25$ 的中点），不是 $23.5$。

![左右两个面板，分别是二项与 Wilcoxon 的格点与修正区间](img/STA2002-L13-可视化04-两种格点与修正宽度.png)

*图 13.1　两种格点并排：左 $Y\sim\mathrm{Bin}(10,\tfrac12)$（间隔 1），包含 $k=8$ 推边界到 $7.5\sim8.5$；右 $n=10$ 的 $W$（间隔 2、全奇数），包含 $W=25$ 推到 $24\sim26$（我绘制）。橙色阴影是"多让出来的那一截"——**修正量恰为格点间隔的一半**，即第 15 页 "half-unit correction ... turns to whole-unit correction" 的几何含义*

---

## 14. 例题二续：$p$ 值与结论（讲义第 16 页）

讲义第 16 页原文：

> In the previous example, we consider the test $H_0:m=3.7$ vs $H_1:m>3.7$. Based on the sample of $n=10$ with $\frac{n(n+1)(2n+1)}{6}=385$, the Wilcoxon signed rank statistic $W\overset{\text{approx}}{\sim}N(0,385)$.
> As large values of $W$ favors $H_1$, the $p$-value is $\Pr(W\ge25;H_0)=1-\Pr(W\le23;H_0)\approx1-\Phi\!\left(\frac{24}{\sqrt{385}}\right)=0.11$.
> Fail to reject $H_0$ at 5% significance level.

**逐步核对。**【补】方差 $385$ ✓（§12）。$\Pr(W\ge25)=1-\Pr(W\le23)$：$W$ 只取奇数，"$W\ge25$"的补集是"$W\le23$" ✓——这步自动完成离散化，不用再想修正。$\Pr(W\le23)\approx\Phi(24/\sqrt{385})=\Phi(1.22324)=0.889364$ ⇒ $p=0.110636$ ✓ 讲义 $0.11$；$0.11>0.05$ ⇒ 不拒绝 ✓。

**精确值**【补】（讲义没给）：$2^{10}$ 枚举得 $\Pr(W\ge25)=0.116211$，比近似高 $0.0056$。教材同题直接用附录表，其 ties 例题另给 Maple 精确值 $4251/65536=0.0649$（$n=16$）。

> [!CAUTION] 注意：n 不超过 15 时别用正态近似，直接枚举或查表
> 【补】$2^{15}=32768$ 个分配现代计算机毫秒级（脚本 `_scripts/STA2002-L13_figs.py` 的 `null_dist(n)` 即 DP 卷积；$n=14$ 支撑 106 点、几秒跑完）。近似引入 $0.005\sim0.01$ 误差，且**可能落在临界值错误的一侧**。

---

## 15. 并列值（ties）的两条处理规则（讲义第 17 页）

讲义第 17 页原文：

> Under our assumption, the sample follows a continuous distribution, so theoretically we would not have the same data point appearing more than once. However, it does happen in practice. When there is a tie, we do the following:
> - If $x_k=m_0$ for some $k$, delete these data and test with reduced sample size.
> - If $\lvert x_k-m_0\rvert=|x_j-m_0|$ for some $k\ne j$, assign the average of corresponding ranks to each observation.

ties（并列值）：观测恰等于 $m_0$，或两个绝对差相等。两条规则各治一个病【补】：

| 情形 | 病因 | 处理 | 后续影响 |
| --- | --- | --- | --- |
| $x_k=m_0$ | $\mathrm{sign}(0)$ 无定义（§7 的坑） | 删掉该观测，$n$ 变小 | 方差公式里的 $n$ 要用**新**的 $n$；秩的个数也变 |
| $\lvert x_k-m_0\rvert=\lvert x_j-m_0\rvert$ | 两个观测抢同一个秩 | 都取平均秩 | $\sum R_k^2$ 略小于 $\frac{n(n+1)(2n+1)}6$；格点不再是"间隔 2" |

教材对第二条有免责说明【补】："The change this causes in the distribution of $W$ is **not very great, provided that the number of ties is relatively small**; thus, we continue using the same normal approximation."——并列时沿用 $\frac{n(n+1)(2n+1)}6$ 是被许可的近似；§18 量化之。

> [!TIP] 技巧：先删等于 m0 的观测，再发秩，最后才处理并列
> 【补】顺序不能反。例题三即如此：16 个观测里两个等于 $160$ ⇒ 先删成 $n=14$，**再**对 14 个绝对差发 $1,\ldots,14$（最大秩 14 不是 16），并列对拿 $2.5,2.5$。先发秩再删，编号留空洞，方差公式对不上。

---

## 16. 例题三题干（讲义第 18 页）

讲义第 18 页原文：

> **Example.** Let $m$ be the median of a symmetric continuous distribution. Consider the hypothesis test $H_0:m=160$ vs $H_1:m>160$. We take a random sample of size $n=16$:
> 176.9, 158.3, 152.1, 158.8, 172.4, 169.8, 159.7, 161.2, 156.6, 174.5, 184.4, 165.2, 147.8, 177.8, 160.0, 160.0
> Compute the realized value of Wilcoxon signed rank statistic and conclude the test at significance level $\alpha=0.05$.
> Note: Two observations equal 160.0 (equal to $m_0$), and $\lvert158.8-160\rvert=\lvert161.2-160\rvert=1.2$ (tie in absolute differences).

**核对。**【补】16 个数 ✓；恰好两个 $160.0$ ✓；$\lvert158.8-160\rvert=1.2=\lvert161.2-160\rvert$ ✓ 是一对并列绝对差，一个在 $m_0$ 左、一个在右——平均秩让两者贡献部分抵消（$-2.5$ 与 $+2.5$）。

---

## 17. 例题三的秩表（讲义第 19 页）——这一页的秩发错了

### 17.1 讲义的表（照录）

讲义第 19 页先删两个 $160.0$（$n=16\to14$），然后给了一张分两行的表：

| $x_k$ | 159.7 | 158.8 | 161.2 | 158.3 | 156.6 | 165.2 | 169.8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\lvert x_k-160\rvert$ | 0.3 | 1.2 | 1.2 | 1.7 | 3.4 | 5.2 | 9.8 |
| Rank | 1 | 2.5 | 2.5 | 4 | 5 | 6 | 7 |
| Signed rank | −1 | −2.5 | +2.5 | −4 | −5 | +6 | +7 |

| $x_k$ | 172.4 | 174.5 | 176.9 | 177.8 | 184.4 | 152.1 | 147.8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\lvert x_k-160\rvert$ | 12.4 | 14.5 | 16.9 | 17.8 | 24.4 | 7.9 | 12.2 |
| Rank | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
| Signed rank | +8 | +9 | +10 | +11 | +12 | −13 | −14 |

> $w=-1-2.5+2.5-4-5+6+7+8+9+10+11+12-13-14=26$

**第一行的秩是对的，第二行不是。**【补】第二行的绝对差 $12.4,14.5,16.9,17.8,24.4,7.9,12.2$ **不是升序**（$7.9$、$12.2$ 排在 $24.4$ 后面），秩 $8,\ldots,14$ 却按**列的顺序**发：$152.1$ 的 $7.9$ 拿秩 **13**，比第一行末尾 $169.8$ 的 $9.8$ 更小；$169.8$ 的 $9.8$ 拿秩 **7**，按大小应是 **8**。秩必须按绝对差大小**全局发放**（论证见下方笔误说明）。

### 17.2 正确的秩表与正确的 $w$（【补】）

14 个绝对差全局升序排列（`scipy.stats.rankdata` 独立验证）：

| $\lvert x_k-160\rvert$ | 0.3 | 1.2 | 1.2 | 1.7 | 3.4 | 5.2 | 7.9 | 9.8 | 12.2 | 12.4 | 14.5 | 16.9 | 17.8 | 24.4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $x_k$ | 159.7 | 158.8 | 161.2 | 158.3 | 156.6 | 165.2 | **152.1** | **169.8** | **147.8** | 172.4 | 174.5 | 176.9 | 177.8 | 184.4 |
| 正确秩 | 1 | 2.5 | 2.5 | 4 | 5 | 6 | **7** | **8** | **9** | **10** | **11** | **12** | **13** | **14** |
| 讲义秩 | 1 | 2.5 | 2.5 | 4 | 5 | 6 | **13** | **7** | **14** | **8** | **9** | **10** | **11** | **12** |
| 带符号 | −1 | −2.5 | +2.5 | −4 | −5 | +6 | **−7** | **+8** | **−9** | **+10** | **+11** | **+12** | **+13** | **+14** |

**两种算法的 $w$：**

$$w_{\text{讲义}}=-1-2.5+2.5-4-5+6+7+8+9+10+11+12-13-14=\mathbf{26},$$
$$w_{\text{正确}}=-1-2.5+2.5-4-5+6-7+8-9+10+11+12+13+14=\mathbf{48}.$$

**两条独立路径都得 $48$**：`scipy.stats.rankdata`（全局升序 + 并列平均）得 $48.0$；按上表逐项相加同为 $48$。差值 $48-26=22$ 逐项定位：$152.1$（$13\to7$，$+6$）、$147.8$（$14\to9$，$+5$）、$169.8$（$7\to8$，$+1$）、$172.4/174.5/176.9/177.8/184.4$（各 $+2$，共 $+10$）——合计 $22$ ✓。

![横向双条图，每个绝对差对应两个秩，错用处标注改动](img/STA2002-L13-可视化05-并列值例题的秩对照.png)

*图 17.1　例题三 14 个观测的两套秩对照（我绘制；纵轴按绝对差全局升序，每行上橙下蓝）。蓝色是正确的全局秩，橙色是讲义按"两行各自顺序"发的秩，**八处不一致**（玫红字标出，如 "$x=152.1$：$13\to7$"），其余六行一致。标题给出两个统计量：橙色 $w=26$，蓝色 $w=48$*

> [!WARNING] 课件笔误：第 19 页第二行的秩按"列顺序"发放，未按全局升序（⚠️ 影响统计量）
> **原文**：$\lvert x_k-160\rvert$ 依次 $12.4,14.5,16.9,17.8,24.4,7.9,12.2$，Rank 依次 $8$–$14$，得 $w=26$。**应为**：全局升序发放 $7.9\to7$、$9.8\to8$、$12.2\to9$、$12.4\to10$、$14.5\to11$、$16.9\to12$、$17.8\to13$、$24.4\to14$，得 $w=48$；$p$ 值约 $0.218\to0.070$（§18），结论不变（都不拒绝 $H_0$）。**完整判据与逐项来源见诚实备注第 1 条与 §17.2。**

---

## 18. 例题三的结论（讲义第 20 页）

讲义第 20 页原文：

> The realized value of Wilcoxon signed-rank statistic is $w=\cdots=26$. Under $H_0$, $W\overset{\text{approx}}{\sim}N(0,\sigma_W^2)$, where $\sigma_W^2=\frac{14\cdot15\cdot29}{6}=1015$, $\sigma_W=\sqrt{1015}\approx31.86$.
> Critical region for one-tailed test at $\alpha=0.05$: Reject $H_0$ if $w\ge z_{0.05}\cdot\sigma_W=1.645\cdot31.86\approx52.41$.
> Since $w=26.0<52.41$, we fail to reject $H_0$ at 5% significance level.

**逐项核对。**【补】$\sigma_W^2=\frac{14\cdot15\cdot29}{6}=\frac{6090}{6}=1015$ ✓，$\sigma_W=31.8591$ ✓ 讲义 $31.86$；$z_{0.05}=1.6449$（右尾面积 $0.05$ 口径）✓，$1.645\times31.8591=52.4082$ ✓ 讲义 $52.41$；$26<52.41$ ⇒ 不拒绝 ✓——算术正确，只是 $26$ 来自 §17 的错误秩表。

**换成正确的 $w=48$**【补】：$48<52.41$ ⇒ **仍不拒绝**，结论不变，但说服力完全不同：

| 口径 | $w$ | 精确 $p$ 值 | 正态近似 $p$ 值 | 结论 |
| --- | --- | --- | --- | --- |
| 讲义（分行发秩） | $26$ | $0.2177$ | $0.2147$ | 不拒绝 |
| **正确（全局发秩）** | $\mathbf{48}$ | $\mathbf{0.0698}$ | $0.0701$ | 不拒绝 |

精确 $p$ 值按实际秩向量 $(1,2.5,2.5,4,\ldots,14)$、$2^{14}=16384$ 个分配枚举（非查表、非未并列格点）；正态近似很准（$0.0698$ vs $0.0701$）。**并列值对方差的影响**【补】：严格说 $\operatorname{Var}(W)=\sum_k R_k^2$，用平均秩后

$$\sum_{k}R_k^2=1^2+2.5^2+2.5^2+4^2+\cdots+14^2=1014.5\ne\frac{14\cdot15\cdot29}{6}=1015.$$

差别只有 $0.5$（$\sigma$ $31.8591\to31.8512$，临界值 $52.4082\to52.3953$），**对结论毫无影响**——教材 "not very great" 的量化版；讲义用 $1015$ **不算错**，但它是近似。

> [!NOTE] 补充：第 20 页用的是临界值法，没有再提连续性修正
> 【补】第 16 页的 $p$ 值法用了 $+1$（$\Pr(W\le23)\to\Phi(24/\cdot)$）；第 20 页改用临界值法，**没对临界值修正**，按修正口径拒绝域应为 $w\ge51.41$ 一侧（$w$ 远小于临界值时无影响）。

> [!TIP] 练习 18.1
> 【补】用第 12 讲的口径回答：例题三 $w=48$、$n=14$、单侧 $H_1:m>160$，对应的符号检验结论是什么？
> **参考答案。** 删掉两个等于 $m_0$ 的观测后，14 个差值正号 8 个（$161.2,165.2,169.8,172.4,174.5,176.9,177.8,184.4$）、负号 6 个（$147.8,152.1,156.6,158.3,158.8,159.7$），与 §17.2 表一致。符号检验 $S^{+}=\#\{x_k>160\}=8$，$p=\Pr_{H_0}(S^{+}\ge8)=\texttt{binom.sf}(7,14,0.5)=0.3953$。**同一数据，Wilcoxon 给 $0.070$、符号检验给 $0.395$**——§6 说的"幅度信息"的价钱：$24.4$ 与 $0.3$ 在符号检验里完全等价。

---

## 19. 两个检验到底怎么选（【补】整节）

讲义说符号检验"扔掉幅度"、第 21 页并列两检验，但**没回答"该用哪个"**；这节用模拟量化。**设定**【补】：$n=10$、$H_0:m=0$、单侧 $H_1:m>0$、名义 $\alpha=0.05$，两个检验都用**精确**尾概率（符号检验 $\mathrm{Bin}(10,\tfrac12)$，Wilcoxon 用 $2^{10}$ 枚举的零分布），各自取"不超过 $0.05$ 的最大一档"：

| 检验 | 拒绝域 | 实际水平 |
| --- | --- | --- |
| 符号检验 | $S^{+}\ge9$ | $\Pr(S^{+}\ge9)=0.0107$ |
| Wilcoxon | $W\ge35$ | $\Pr(W\ge35)=0.0420$ |

名义都是 $5\%$，实际水平差 4 倍——离散性的后果，比较功效时要记住。

### 19.1 对称总体：Wilcoxon 明显更强

模拟 12000 组、$X_i\sim N(\delta,1)$（对称 ✓，两个检验的假设都满足）：

| 真实中位数 $\delta$ | 符号检验功效 | Wilcoxon 功效 |
| --- | --- | --- |
| $0.0$（$H_0$ 真） | $0.010$ | $0.042$ |
| $0.3$ | $0.055$ | $0.184$ |
| $0.5$ | $0.137$ | $0.392$ |
| $0.8$ | $0.343$ | $0.711$ |
| $1.0$ | $0.518$ | $0.865$ |

每档 Wilcoxon 都强得多（$\delta=0.5$ 时 $0.392$ vs $0.137$，约 2.9 倍）。第三个面板（重尾 $t(2)+\delta$，对称 ✓）：$\delta=0.3$ 时 $0.046$ vs $0.138$、$\delta=0.5$ 时 $0.107$ vs $0.252$、$\delta=1.0$ 时 $0.338$ vs $0.572$，Wilcoxon 仍占优但整体低于正态情形——秩对极端值不敏感，$t(2)$ 中间部分又比正态更集中，可分辨信号变少。

### 19.2 右偏总体：Wilcoxon 的水平会失真

换成 $X_i\sim\mathrm{Exp}(1)-\ln 2+\delta$（**中位数恰好是 $\delta$**，强烈右偏，不满足对称）：

| 真实中位数 $\delta$ | 符号检验（拒绝率） | Wilcoxon（拒绝率） |
| --- | --- | --- |
| $0.0$（$H_0$ 真） | $0.012$ ✓ 守水平 | $\mathbf{0.095}$ ✗ 超名义 |
| $0.3$ | $0.121$ | $0.514$ |
| $0.5$ | $0.455$ | $0.918$ |

**$H_0$ 为真那一行是关键**：符号检验 $0.012$（零分布不需要对称，与自身水平 $0.0107$ 吻合 ✓）；Wilcoxon $0.095$——**比自身水平 $0.0420$ 高一倍多，远超名义 $0.05$**。右偏时 Wilcoxon"过度自信"：不该拒绝时也拒绝。

> [!IMPORTANT] 重要：Wilcoxon 的功效优势只在对称总体里成立；不对称时它连水平都守不住
> 【补】两节合读：对称 ⇒ Wilcoxon 功效约为符号检验的 2–3 倍，值得用；右偏 ⇒ $p$ 值不可信（实际水平 $0.095$），**宁可要功效低的符号检验，也不要水平失控的检验**。判断工具是第 11 讲的 Q-Q 图（§0.3 第一分岔）。

### 19.3 与第 12 讲区间的对偶

符号检验与第 12 讲的非参数置信区间是同一件事的两面：$S^{+}=\#\{X_i>m_0\}=n-W$（$W$ 是第 5 页定义的"小于 $m_0$ 的个数"），于是

$$\{i\le W\le j-1\}\iff\{n-j+1\le S^{+}\le n-i\}\iff\text{第 12 讲的区间 }(X_{(i)},X_{(j))}\text{ 盖住 }m_0.$$

**具体到第 6 页**：接受域 $6\le W\le14$（临界域 $\{w\le5\}\cup\{w\ge15\}$、$\alpha=0.0414$）；写成 $\Pr(i\le W\le j-1)$ 得 $i=6$、$j=15$——**对偶区间 $(X_{(6)},X_{(15)})$，覆盖率 $0.9586=1-\alpha$** ✓（`scipy`：$\Pr(6\le W\le14)=0.958611=1-0.041389$）。换 $S^{+}=20-W$ 看，接受域两侧对称 ✓；即第 12 讲 §12.1 枚举表的同一档。

### 19.4 图：三条功效曲线

![三个面板，符号检验与 Wilcoxon 的功效曲线随 delta 上升](img/STA2002-L13-可视化06-两个检验的功效对比.png)

*图 19.1　$n=10$、单侧、名义 $\alpha=0.05$ 的功效曲线（我绘制；12000 组模拟，seed 20261108，实际水平 $0.0107$ 与 $0.0420$）。左栏对称 $N(\delta,1)$：Wilcoxon 全程在上；中栏右偏：**Wilcoxon 在 $\delta=0$ 起步于 $0.095$，高于名义水平**——违反对称性的直接证据；右栏重尾 $t(2)+\delta$：仍占优但低于正态情形。比较时务必看 $\delta=0$ 那列——那是"水平"不是"功效"*

---

## 20. 小结（讲义第 21 页）

讲义第 21 页 Summary 原文：

> In this lecture, we discuss two types of distribution-free hypothesis test for the population median $m$.
> **Sign test:** Assumption: $X_1,X_2,\ldots,X_n$ are an i.i.d. random sample from an unknown continuous distribution $F$. Null distribution: $W=\sum_{i=1}^{n}\mathbf{1}(X_i<m_0)\sim\mathrm{Bin}(n,\frac12)$.
> **Signed rank test (Wilcoxon test):** Assumption: $X_1,\ldots,X_n$ are an i.i.d. random sample from an unknown symmetric and continuous distribution. Null distribution: $W=\sum_{k=1}^{n}\mathrm{sign}(X_k-m_0)\cdot R_k\overset{\text{approx}}{\sim}N\!\left(0,\frac{n(n+1)(2n+1)}{6}\right)$.
> **Data with ties:** Remove observations equal to $m_0$ and adjust sample size. Assign average ranks to tied absolute differences.

**Summary 写清了假设差异**（continuous vs symmetric and continuous），比第 8 页诚实。【补】两条遗漏：① 没写精确零分布是 $2^n$ 个符号分配（$n$ 小应用精确，§14）；② 没提修正 $+1$。速查表补上。

> [!NOTE] 补充：Summary 里 W 一字母两用的问题在这里最刺眼
> 【补】两个 $W$ 并排、取值范围不重合（§8 有各自的范围）。考试写解答先声明"以下 $W$ 指哪个检验"，或改用 $T$。

---

## 21. 一页纸速查表

| 要什么 | 符号检验 | Wilcoxon 符号秩检验 | 课件位置 |
| --- | --- | --- | --- |
| 假设 | 总体**连续** | 总体**连续且对称** | 第 3、9、21 页 |
| 统计量 | $W=\sum\mathbf{1}(X_i<m_0)$ | $W=\sum\mathrm{sign}(X_k-m_0)R_k$ | 第 5、10 页 |
| 精确零分布 | $\mathrm{Bin}(n,\tfrac12)$ | $\sum_{k=1}^{n}V_k$，$P(V_k=\pm k)=\tfrac12$（$2^n$ 个分配） | 第 5、12 页 |
| 均值 / 方差 | $\tfrac n2$ / $\tfrac n4$ | $0$ / $\tfrac{n(n+1)(2n+1)}{6}$ | 第 5、14、20 页 |
| 格点间隔 | $1$ | $2$（无 ties 时；奇偶随 $\tfrac{n(n+1)}2$） | 第 15 页 |
| 连续性修正 | $+0.5$ | $+1$ | 第 10、15 页 |
| $p$ 值（大值方向） | $\Pr(W\ge w)=\texttt{binom.sf}(w-1,n,0.5)$ | $\Pr(W\ge w)=1-\Pr(W\le w-2)$ | 第 5、16 页 |
| 双侧 | 两尾之和（对称时 $=2$ 倍单尾） | 同 | 第 6 页 |
| $x_k=m_0$ | 无影响（符号只分正负） | **删掉，$n$ 变小** | 第 17 页 |
| 绝对差并列 | 无影响 | **取平均秩** | 第 17 页 |
| 何时用 | 分布形状可疑/偏态 | 有理由相信对称，要更高功效 | 【补】§19 |

**四道例题的答案（考前对照用）：**

| 题 | $n$ | 统计量实现值 | $p$ 值（近似） | $p$ 值（精确，我算） | 结论 |
| --- | --- | --- | --- | --- | --- |
| 第 5 页 呼叫中心 | 20 | $w=9$ | $0.748$ | $0.7483$ | 不拒绝 |
| 第 6 页 双侧临界域 | 20 | $\{w\le5\}\cup\{w\ge15\}$ | —— | $\alpha=0.0414$ | 水平低于 $0.05$ ✓ |
| 第 11/16 页 太阳鱼 | 10 | $w=25$ | $0.11$ | $0.1162$ | 不拒绝 |
| 第 19/20 页 ties | 14 | 讲义 $w=26$、**正确 $w=48$** | —— | $0.2177$ / $0.0698$ | 都不拒绝 |

**四个最常错的点：**

1. **秩按分行顺序发**（第 19 页就犯了，§17）——必须按绝对差**全局升序**发。
2. **删了等于 $m_0$ 的观测却忘了改 $n$**：方差、秩的最大值都跟着变（$16\to14$，$\sigma^2$ 用 $14\cdot15\cdot29/6$）。
3. **连续性修正用 $+0.5$**：Wilcoxon 的格点间隔是 2，修正量是 $+1$（§13）。
4. **忘了对称性假设**：右偏时实际水平失控（§19.2 实测 $0.095$）。

---

## 22. 本讲核心直觉（考前回顾用）

1. **两个检验都是"把观测变成符号"，差别只在符号贴在什么上**：符号检验贴在 1 上（只剩计数），Wilcoxon 贴在秩上（保留大小顺序）。
2. **Wilcoxon 的零分布与数据无关，只与 $n$ 有关**：秩必然是 $1,\ldots,n$ 的排列，随机性全在符号上。这是 "distribution-free" 在本讲的准确含义。
3. **$\operatorname{Var}(W)=\sum k^2$ 不是巧合**：$V_k$ 独立、$E=0$、$\operatorname{Var}=k^2$，加起来就是平方和公式。
4. **修正量 = 格点间隔的一半**：二项间隔 1 ⇒ $0.5$；Wilcoxon 间隔 2 ⇒ $1$。可推广到任何离散统计量。
5. **离散 ⇒ 名义 $\alpha$ 常取不到**：$n=10$ 时符号检验只能做到 $0.0107$、Wilcoxon 只能做到 $0.0420$；与第 9、12 讲的台阶是同一件事。
6. **功效不是免费的**：Wilcoxon 强 2–3 倍，代价一条对称性假设；不对称时连水平都守不住（$0.095$）。
7. **ties 的处理顺序是"先删、再发秩、并列取平均"**，反过来会毁掉 $\sum R_k^2$ 的公式。
8. **区间与检验对偶**：本讲符号检验拒绝域 $\iff$ 第 12 讲非参数区间不盖住 $m_0$。两讲合起来才是完整的非参数推断。

---

## 23. 中英术语对照

| 英文 | 中文 | 一句话 |
| --- | --- | --- |
| sign test | 符号检验 | 只数差值正负，$W\sim\mathrm{Bin}(n,\tfrac12)$ |
| Wilcoxon signed rank test | Wilcoxon 符号秩检验 | 用符号 + 秩，需总体对称 |
| signed rank | 带符号的秩 | $\mathrm{sign}(x_k-m_0)\cdot R_k$ |
| rank of absolute difference | 绝对差的秩 | $R_k$：$\lvert x_k-m_0\rvert$ 在全局升序中的位置 |
| sign function | 符号函数 | $z>0$ 取 1、$z<0$ 取 $-1$，$z=0$ 未定义 |
| null distribution | 零分布 | $H_0$ 下统计量的分布 |
| Lyapunov's CLT | Lyapunov 中心极限定理 | 独立不同分布版本的 CLT，需三阶（或 $2+\delta$ 阶）矩的比值趋于 0 |
| whole-unit correction | 整单位修正 | Wilcoxon 的连续性修正量 $+1$ |
| half-unit correction | 半单位修正 | 二项的连续性修正量 $+0.5$ |
| lattice / step size | 格点 / 间隔 | 离散统计量相邻取值之差 |
| ties | 并列值 | $x_k=m_0$ 或 $\lvert x_k-m_0\rvert$ 相等 |
| average ranks | 平均秩 | 并列观测取所占秩位的算术平均 |
| critical region | 拒绝域 | 第 6 页 $\{w\le5\}\cup\{w\ge15\}$ |
| significance level | 显著性水平 | 名义 $\alpha$；离散时实际水平只能取有限档 |
| power | 功效 | 备择为真时拒绝的概率（§19 实测） |
| duality of test and interval | 检验与区间的对偶 | §19.3，接第 12 讲 |

---

## 24. 附：本笔记相对讲义的补充与说明（诚实备注）

### 发现的课件问题

1. **⚠️ 第 19 页第二行的秩按"列顺序"发放，未按 $\lvert x_k-m_0\rvert$ 全局升序，导致 $w$ 由 $48$ 变成 $26$。**
   - **位置**：讲义第 19 页第二张表（Rank 行 $8,9,10,11,12,13,14$）与第 20 页第一行 "$w=\cdots=26$"。
   - **原文**：第二行 $\lvert x_k-160\rvert$ 依次为 $12.4,14.5,16.9,17.8,24.4,7.9,12.2$，秩依次 $8$–$14$。
   - **应为**：$7.9\to7$、$9.8\to8$（第一行末项也要改）、$12.2\to9$、$12.4\to10$、$14.5\to11$、$16.9\to12$、$17.8\to13$、$24.4\to14$，得 $w=48$。
   - **判据（四条独立）**：① 同页上方的项目符号自己写着 "Compute absolute differences $\lvert x_k-160\rvert$, **sort**, and assign ranks"，而第二行的 7 个绝对差并不升序（$7.9$ 排在 $24.4$ 之后），秩却按列顺序发成 $8$–$14$——违反了本页自己的指令；② 第 10 页第 1 步同样要求 "Rank the absolute values ... **in ascending order**"；③ `scipy.stats.rankdata` 与手工逐项列表都得 $w=48$，七个错位次的贡献差之和恰为 $48-26=22$（逐项：$+6,+5,+1,+2,+2,+2,+2$）；④ 教材 Table 8.4-1 把同类数据放**一张升序表**统一编号，无分行发秩的做法。另附视觉证据：$152.1$ 的 $7.9$ 拿秩 13，第一行末尾 $169.8$ 的 $9.8$ 只拿 7——$7.9<9.8$ 却秩更大，直接矛盾。
   - **影响**：统计量与 $p$ 值都错（精确 $p$ $0.2177\to0.0698$），但**结论"不拒绝 $H_0$"不变**（$48<52.41$）；答案不受影响，过程要按 $w=48$ 写。
2. **第 7 页是第 6 页的完整复制，页码也重复（排版缺陷）。** 全篇 21 页、页脚只到 "20 / 20"，第 6、7 页页脚同为 "6 / 20"。**判据**：`pymupdf` 逐页比对两页字符串完全相等；页脚序列 1,2,3,4,5,6,**6**,7,…,20。**影响**：页码引用有歧义，本笔记统一用 PDF 物理页码（§0 标页脚号）。
3. **第 12 页的论证漏了"符号与秩独立"这一环（论证不完整，结论正确）。** 原文只给两条理由："assignments of these $n$ signs are independent because $X_1,\ldots,X_n$ are mutually independent" 与 "Under $H_0$, both the probabilities of positive and negative sign are $1/2$"。**应为**：还需"$\pm$ 号与 $\lvert X_k-m_0\rvert$ 的大小独立"，由**对称性**保证。**判据**：第 9 页明写 "symmetric"，第 12 页没调用；教材 §8.4 明说对称性是求零分布所必需。后果实测：右偏时 Wilcoxon 实际拒绝率 $0.095$，两倍于自身水平（§19.2）。
4. **第 14 页把 $s_n$ 与 $s_n^2$ 写混（排版错误，公式本身对）。** 原文 "$s_n=\sum_{k=1}^{n}\operatorname{Var}(v_k)=\sum k^2=\frac{n(n+1)(2n+1)}{6}$"，按第 13 页定义应为 $s_n^2=\sum\sigma_k^2$。**判据**：下一行是 $\frac{V}{\sqrt{n(n+1)(2n+1)/6}}$（分母取根号），且第 16 页写 "$W\overset{\text{approx}}{\sim}N(0,385)$"——$385$ 是方差；若 $s_n=385$ 则方差是 $385^2$，矛盾。
5. **第 13 页的 Lyapunov 定理陈述不完整（数学上不足以保证结论）。** 原文只列"均值有限、方差有限、$(2+\delta)$ 阶矩有限"三条。**应为**：Lyapunov 条件是 $\dfrac{1}{s_n^{2+\delta}}\sum_k E\lvert X_k-\mu_k\rvert^{2+\delta}\to0$，"矩有限"只让它有意义。**判据**：i.i.d. 时三条有限确实足够，但本题 $V_k$ 独立**不同**分布（方差 $=k^2$），必须真验；$\delta=1$ 时比值六个实测值（§11）单调趋于 0 ✓——**结论**成立、**理由**漏了；讲义又注明 "not required for this course"，不影响考点。
6. **第 9 页的 $\mathrm{sign}(z)$ 未定义 $z=0$，规则到第 17 页才补（顺序问题）。** 见 §7 的 alert；不影响结果，但单看第 9 页会卡住。
7. **第 20 页的方差用未调整并列的 $1015$（可接受的近似，讲义未说明）。** 严格值 $\sum R_k^2=1014.5$（$2^2+3^2=13$ 被 $2.5^2+2.5^2=12.5$ 取代）。**判据**：$\sigma$ 从 $31.8591$ 变 $31.8512$、临界值从 $52.4082$ 变 $52.3953$，结论不变。**教材明确许可这种沿用**（原文引句见 §15），记为"未说明的近似"而非错误。
8. **第 16、20 页只给近似 $p$ 值，没给精确值（与第 12 讲同款问题）。** 太阳鱼题精确 $\Pr(W\ge25)=0.116211$ vs 近似 $0.110636$；ties 题（按正确 $w=48$）精确 $0.069763$ vs 近似 $0.070073$。**判据**：$2^n$ 枚举即得，$n\le15$ 无计算障碍。
9. **第 20 页改用临界值法后不再提连续性修正，与第 15 页口径不一致（措辞）。** 且并列值使 $W$ 可取偶数（$w=48$ 就是偶数），第 15 页"步长 2 ⇒ 修正 $+1$"的前提在 ties 下不成立。讲义与教材都未讨论。

### 我补充的内容（逐条指回正文）

| 编号 | 内容 | 位置 |
| --- | --- | --- |
| D1 | 页码体系（第 7 页重复、PDF 页 vs 页脚号）与对照表页脚号列 | 元信息、§0、§5.4 |
| D2 | distribution-free 在两讲里含义不同；对称性是为求零分布 | §1 |
| D3 | "检验不需要分布、零分布需要分布"的机制 | §1 |
| D4 | W 的方向定义与教材/软件记号对照；先问方向再定尾 | §2 |
| D5 | 呼叫中心数据排序、中位数 $6.85$、均值 $10.585$、右偏与离群值 | §3 |
| D6 | "p 值大于 0.5 不是算错" | §3 |
| D7 | 第 5 页四步逐条复核（`scipy` 值 $0.748278$） | §4 |
| D8 | 双侧"两尾之和"与"单尾乘 2"在离散情形的区别 | §4 |
| D9 | 第 6 页换了 $m_0$ 但不需要实现值（题型不同） | §5.1 |
| D10 | $n=20$ 双侧三个候选临界域的实际水平（$0.1153/0.0414/0.0118$） | §5.2 |
| D11 | 教材 Example 8.4-1 单侧 $\{y\ge14\}$、$\alpha=0.0577$；"最接近"vs"不超过" | §5.3 |
| D12 | 图 5.1 | §5.4 |
| D13 | "扔掉幅度损失了什么"的对照样本 A/B | §6 |
| D14 | ⚠️ 提醒：Wilcoxon 多付一条对称假设 + 右偏失真实测 | §6 |
| D15 | 两条假设各自挡掉什么的对照表 | §7 |
| D16 | $\mathrm{sign}(0)$ 悬空与第 17 页规则的位置 | §7 |
| D17 | 三步合成一个公式、$R_k$ 定义、"秩是 $1..n$ 排列"对方差的意义 | §8 |
| D18 | 记号冲突（两个 W）与改名建议 | §8 |
| D19 | 太阳鱼差值/秩/带符号秩逐列复核（`rankdata`） | §9 |
| D20 | 图 9.1 | §9 |
| D21 | 练习 9.1（绝对值全相等时 $w=22$、退化为符号检验） | §9 |
| D22 | 第 12 页论证三层拆解，指出漏掉的"符号与秩独立" | §10 |
| D23 | $2^{10}$ 枚举重建零分布：56 支撑点、$E=0$、$\operatorname{Var}=385.0000$ | §10 |
| D24 | 奇偶性（$W$ 与 $\frac{n(n+1)}2$ 同奇偶）及 $n=4$ 验证 | §10 |
| D25 | 图 10.1 | §10 |
| D26 | Lyapunov 条件正式形式、比值六个实测值 | §11 |
| D27 | "$n=10$ 时比值还有 0.40"：定理给理由、模拟给精度 | §11 |
| D28 | 三个矩逐项核对与 $\sum k^2$ 检查点 | §12 |
| D29 | $s_n$/$s_n^2$ 写混及判据 | §12 |
| D30 | 一般规则"修正量 = 格点间隔的一半" | §13 |
| D31 | 三种修正的 $p$ 值对照（$0.1106/0.1155/0.1013$）与精确值 $0.116211$ | §13 |
| D32 | 图 13.1 | §13 |
| D33 | "$\Pr(W\ge25)=1-\Pr(W\le23)$ 已自动完成离散化" | §14 |
| D34 | $n\le15$ 直接枚举的建议与 DP 实现位置 | §14 |
| D35 | ties 两规则"各治什么病"对照表 | §15 |
| D36 | 教材 ties 沿用近似的原文引句 | §15 |
| D37 | "先删、再发秩、后取平均"的顺序及理由 | §15 |
| D38 | 例题三数据核对（两个 $160.0$、并列对一左一右） | §16 |
| D39 | §17 完整更正：全局升序秩表、$w=48$、$22$ 的逐项来源 | §17.2 |
| D40 | 图 17.1 | §17.2 |
| D41 | 第 20 页三项数值复核（$1015$、$31.8591$、$52.4082$） | §18 |
| D42 | $w=48$ 下的精确/近似 $p$ 值与讲义口径对照表 | §18 |
| D43 | ties 对方差的影响量化（$1014.5$ vs $1015$） | §18 |
| D44 | 临界值法未用修正、ties 破坏"间隔 2"前提 | §18 |
| D45 | 练习 18.1（符号检验 $p=0.3953$） | §18 |
| D46 | §19 整节：实际水平、三种总体功效模拟、图 19.1 | §19 |
| D47 | 符号检验与第 12 讲区间的对偶推导及第 6 页对应 | §19.3 |
| D48 | 速查表"何时用"行与四道例题精确 $p$ 值列 | §21 |
| D49 | 核心直觉第 4、5、6、7、8 条 | §22 |

**图片登记**：图 5.1、9.1、10.1、13.1、17.1、19.1 **六张全部由我绘制**——讲义 21 页里没有任何统计图形。脚本 `_scripts/STA2002-L13_figs.py`：零分布用 DP 卷积按 $2^n$ 枚举，功效曲线用 12000 组模拟（seed 20261108），图 17.1 两套秩分别来自"全局升序"与"照讲义表读取的分行顺序"。图中数字全部当场计算；图 9.1 与图 13.1 左栏的示例数据（练习 9.1 的"绝对值全相等"）是解析计算，非模拟。

### 数值核验

讲义数值全部复算，除第 19 页秩表（第 1 条）外没有算错的数。以下是我算出的、讲义上没有的数：

- **Wilcoxon 零分布（$n=4,5,6,8,10,14$）**：DP 卷积枚举全部 $2^n$ 个符号分配。交叉验证：$n=10$ 的 $\operatorname{Var}=385.0000$ 与公式一致；$n=4$ 全偶、$n=5$ 全奇（支撑 11/16 点），与 $\frac{n(n+1)}2$ 奇偶预测一致。
- **精确尾概率**：$\Pr(W\ge25)=0.116211$（$n=10$）；$\Pr(W\ge48)=0.069763$、$\Pr(W\ge26)=0.217651$（$n=14$，用实际并列秩向量 $(1,2.5,2.5,4,\ldots,14)$，$2^{14}=16384$ 个分配）。ties 题没用未并列格点近似——平均秩改变了支撑集。
- **$n=10$ 单侧 5% 精确临界值**：$W\ge35$（$\alpha=0.0420$），下一档 $W\ge33$ 到 $0.0527$；并列秩版本 $W\ge53$（$\alpha=0.0469$）。图 10.1 与 §19 表格的依据。
- **Lyapunov 比值**：$\sum k^3/(\sum k^2)^{3/2}$ 六个实测值见 §11（$0.5516\to0.0411$，单调趋于 0）。
- **功效模拟**：$n=10$、12000 组、seed 20261108，三种总体（$N(\delta,1)$、$\mathrm{Exp}(1)-\ln2+\delta$、$t(2)+\delta$），两个检验都用精确尾概率。右偏 $\delta=0$ 的拒绝率 $0.095$ 是 §6、§19.2 警告的唯一依据，非从讲义推出。

### 与上一讲（第 12 讲）的对账

| 第 12 讲留下的线 | 本讲是否接上 |
| --- | --- |
| §13 我补的"区间与符号检验对偶"（$S^{+}=n-W$、$\alpha=1-\text{覆盖率}$） | **命中**。本讲第 5、6 页的 $W$ 正是第 12 讲那个计数变量，$\alpha=0.0414$ 与第 12 讲 $n=20$ 的覆盖率同出一源 |
| §12.1 "覆盖率离散、95% 常取不到，只能取最接近且不小于它的一档" | **命中但讲义没接**。第 6 页同样遇到离散 $\alpha$（$0.0414$ / $0.1153$ / $0.0118$），讲义只报了 $0.0414$，没解释为什么不是 $0.05$ |
| §12.2 教材 Table 7.5-1 与"对称取法 $i+j=n+1$" | **部分命中**。教材 §8.4 的 Table 8.4-1 同样是"全局升序 + 统一编号"，本讲第 19 页恰恰破坏了这个做法 |
| §14 第 18 页 Summary 的点估计公式 | **未涉及**（本讲不做估计，只做检验） |
| 第 11 讲"Q-Q 图只是可视化、不是严格检验"，并预告第 13 讲 | **命中**。本讲就是那个"严格检验"；讲义没回头引用 Q-Q 图，§0.3 第一个分岔接上了 |

### 本讲的"够 / 不够"

**够（讲足了的）：**

- **符号检验两道例题（第 4–6 页）分工清楚**：一道练"$p$ 值 + 方向"，一道练"给定临界域算 $\alpha$"，第 6 页特意用双侧。
- **第 8 页动机一句话到位**："only consider the sign ... but ignore the magnitude"，理解 Wilcoxon 为什么存在的最短路径。
- **第 10 页三步构造可操作**：发秩 → 贴符号 → 求和，照做就能算。
- **第 15 页是全讲最好的一页**：从"二项格点间隔 1"推到"Wilcoxon 间隔 2 ⇒ 修正 $+1$"，给了修正量的**来源**，第 16 页立刻用上。
- **第 17–18 页主动引入 ties**，明说"理论上不会有、实务上会"。
- **第 21 页 Summary 并列写出假设差异**（continuous vs symmetric and continuous），比第 8 页完整。

**不够（按重要性排序）：**

1. **第 19 页的秩发错（⚠️）**。见第 1 条，四讲里最实质的错误：$w$ 从 $48$ 变 $26$，结论侥幸不变，过程与 $p$ 值都错。
2. **对称性假设的实际作用没讲**：第 9 页列了、第 12 页没调用、第 8 页没提代价，读完会以为 Wilcoxon 是免费升级。**下一步**：用 Q-Q 图（第 11 讲）先判对称再选检验；§19 是量化依据。
3. **精确零分布没有可操作性**：第 12 页定义了 $V$，第 14 页立刻转正态近似，$n$ 小时怎么算精确概率没讲（教材有附录表，讲义没有）；第 16 页的 $p$ 值因此只有近似。
4. **没讲 ties 对方差/格点的实际影响**：第 20 页直接用 $\frac{n(n+1)(2n+1)}6$（严格值 $1014.5$），也没说"步长 2 ⇒ 修正 $+1$"在 ties 下不严格成立。教材至少留了 "not very great"，讲义连这句都没有。
5. **没有练习题，也没对照 $p$ 值法与临界值法**：第 5、16 页用前者、第 20 页用后者，没解释两者等价、也没说第 20 页那次省掉了修正。
6. **没讲"配对设计"**：教材 §8.4 有 paired data（Example 8.4-5，体脂前后差值）和 $P(X>Y)=\tfrac12$，讲义完全跳过——而这类检验最常用于配对比较，是脱节最大的一块。
7. **没有功效比较**：讲义说 Wilcoxon 用了更多信息，没给量化（§19 是我补的）。

**如果只做三件事：**

1. **把太阳鱼题（第 11、16 页）用精确枚举重做一遍**：列出 $2^{10}$ 个符号分配（或写十行 DP 代码），算出 $\Pr(W\ge25)=0.1162$，与近似 $0.11$ 比较。做完同时掌握零分布、奇偶格点、修正量三件事。
2. **把例题三（第 18–20 页）当作"自己发秩"的练习**：先删两个 $160.0$，14 个绝对差全局升序、并列对取 $2.5$、算出 $w=48$、与 $52.41$ 比较。**别照讲义的两行表填数**——那正是它出错的地方；做完对照图 17.1 检查七处错位。
3. **回答一道讲义没问的题**："这 14 个差值里正号 8 个、负号 6 个，符号检验的 $p$ 值是多少？为什么比 Wilcoxon 的 $0.070$ 大这么多？"（答：$0.3953$；符号检验把 $24.4$ 和 $0.3$ 视为等价，只看到 8 比 6 的微弱优势。）想清楚这条，两个检验的分工就真正理解了。
