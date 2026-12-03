---
title: Lecture 20 似然比检验（Likelihood Ratio Test）
---

# STA2002 概率与统计 II · 第 20 讲笔记
## Likelihood Ratio Test（似然比检验：把学过的检验装回同一台机器）

> 授课：Zhenxing Guo、Ka Wai Tseng（香港中文大学（深圳）数据科学学院，2026 年 12 月）
> 教材：Hogg, Tanis & Zimmerman (2015) *Probability and Statistical Inference*, 9th ed., Pearson。讲义第 2 页写 "Suggested reading: Chapter 8.7 of the textbook"，我在教材目录核对过：第 8 章 Tests of Statistical Hypotheses 的目录里正是 **8.7\* Likelihood Ratio Tests**（带星号的可选节，正文书页 p414–419，习题从 p419 起一串到节末）。教材与本讲同内容，例题同源——教材 Example 8.7-1（p415–416）就是讲义的糖包例题，连数字都一样（$N(\mu,5)$、$H_0:\mu=162$）；教材 Figure 8.7-1 还画过 $\lambda$ 对 $\bar x$ 的曲线（本笔记图 1 的原型）。两处顺序差异值得知道：① 教材先讲**未知方差的均值检验**（p416–418）再讲**方差检验**（p418–419），讲义把方差检验放在中间；② 教材 p418 有句讲义没有的收口原话："all six of the tests given in Tables 8.1-2 and 8.2-1 are likelihood ratio tests"，p419 又点名 "tests involving regression and analysis of variance" 也是 LRT 或其修改版——这句把第 18–19 讲遗留的回归检验线索接上了。
> 材料构成：讲义 `Lecture20 - Likelihood Ratio Test.pdf`（**21 页**），笔记内容**完全基于课件（PDF）整理**，本讲没有收到板书，全文没有 `【板书 NN】` 标记；凡属我补充、推导或复算的部分，一律用 alert 或文末诚实备注的 D 编号标出。
> **组织方式**：正文按讲义页序（p1 → p21）撰写，**页码无错位**（页脚 $1/21$ 至 $21/21$ 逐一核对过），也没有复制页。讲义全讲**没有一个数值例**——三个例子全是符号推导——所以本笔记新算了三例的 $k$ 值、做了教材两道数值习题，全部在诚实备注交代判据。
> **数值核验**：$z$ 例的 $k=\mathrm{e}^{-z_{\alpha/2}^2/2}=0.1465$、$n=10$ 时临界半宽 $1.386$；$t$ 例 $k=[1+t_{0.025}^2(9)/9]^{-5}=0.1053$（反代验证 $(n-1)(k^{-2/n}-1)=t^2$ 精确成立）；方差检验的"等尾边界不在同一条 $\Lambda$ 水平线上"用 $\mathrm{df}=5$ 数值演示（$\Lambda(c_1)=0.0352\neq\Lambda(c_2)=0.3212$；单一 $k$ 的精确 LRT 为 $k^*=0.0729$，两尾 $4.67\%/0.33\%$）；教材习题 8.7-1 复算 $Z=-1.80$、$p=0.0718$，与书末官方答案一致。唯一要标 ⚠️ 的是第 21 页的考试日期自相矛盾（诚实备注第 1 条）。

---

## 0. 本讲地图（先说清楚这一讲在干什么）

*这一节回答：第 6–8 讲那些各自长一张脸的检验，凭什么能装进同一台机器；"H0 也可以是复合假设"难在哪；以及为什么这一讲 21 页里三道例题的答案全部是你已经见过的老检验。*

**三遍阅读路线。** 本讲的公式只有两个动作（两处最大化、求比值），三道例题的结论全是旧相识。建议分三遍：

| 遍次 | 读哪里 | 读完应该能 |
| --- | --- | --- |
| 第一遍（主线） | §1–§5（定义与流程）→ §6（例一全程） | 把糖包例从 $\omega/\Omega$ 手推到 $\lvert\bar x-162\rvert\ge z_{\alpha/2}\sqrt{5/n}$ |
| 第二遍（深化） | §7（方差检验与图 2）→ §8（$t$ 检验与图 3） | 解释方差检验为什么双尾、等尾边界为什么不是严格 LRT |
| 第三遍（考前） | §0.1 总表 → §9（收口）→ §11 速查表 | 3 分钟默写三个检验的 $\Lambda$、统计量与拒绝域 |

本讲与第 19 讲的关系一句话：L19 用**枢轴量法**给回归参数造区间，本讲换一台机器——**似然比**——造检验；两台机器在正态情形的三个例题上给出完全相同的临界域（对偶），讲义没有点破这层关系，本笔记 §6–§8 逐一补上。

| PDF 页 | 页脚号 | 内容 | 本笔记 | 配图 |
| --- | --- | --- | --- | --- |
| 第 1 页 | 1/21 | 封面 | —— | — |
| 第 2 页 | 2/21 | Introduction：通用造检验法；ANOVA 统计量就是 LRT；Ch 8.7 | §1 | — |
| 第 3 页 | 3/21 | $\Omega$、$\omega$、$\omega^c$ 与假设的一般写法 | §2 | — |
| 第 4 页 | 4/21 | $\Lambda$ 的定义；$\Lambda$ 随机、$\lambda$ 为实现值 | §3 | — |
| 第 5 页 | 5/21 | $0\le\Lambda\le1$ 与直觉 | §4 | — |
| 第 6 页 | 6/21 | 临界域 $C=\{\Lambda\le k\}$ 与 $\alpha$ | §5 | — |
| 第 7 页 | 7/21 | 例一 setup：糖包 $N(\mu,5)$，$H_0:\mu=162$ | §6 | — |
| 第 8 页 | 8/21 | 例一：$\Lambda=\exp[-n(\bar X-162)^2/10]$ | §6 | 图 1 |
| 第 9 页 | 9/21 | 例一：$\Lambda\le k$ 化成 $\lvert\bar X-162\rvert\ge z_{\alpha/2}\sqrt{5/n}$ | §6 | — |
| 第 10 页 | 10/21 | 例一收尾：就是 $z$ 检验 | §6 | — |
| 第 11 页 | 11/21 | 例二 setup：方差检验 | §7 | — |
| 第 12 页 | 12/21 | 例二：$\omega/\Omega$ 与两处最大化 | §7 | — |
| 第 13 页 | 13/21 | 例二：$\Lambda=(W/n)^{n/2}\mathrm{e}^{-W/2+n/2}$ | §7 | — |
| 第 14 页 | 14/21 | 例二：$W\le c_1$ 或 $W\ge c_2$；$W\sim\chi^2(n-1)$ | §7 | 图 2 |
| 第 15 页 | 15/21 | 例三 setup：未知方差的均值检验 | §8 | — |
| 第 16 页 | 16/21 | 例三：两处最大化；$\hat\sigma_0^2=\hat\sigma^2+(\bar X-\mu_0)^2$ | §8 | — |
| 第 17 页 | 17/21 | 例三：$\Lambda=[1+T^2/(n-1)]^{-n/2}$ | §8 | 图 3 |
| 第 18 页 | 18/21 | 例三：$T\sim t(n-1)$ 的构造 | §8 | — |
| 第 19 页 | 19/21 | 例三收尾：$\lvert t\rvert\ge t_{\alpha/2}(n-1)$ | §8 | — |
| 第 20 页 | 20/21 | Summary：三例一张表；"most tests are LRT" | §9 | — |
| 第 21 页 | 21/21 | 期末考试信息（**日期印作 2025**，见 ⚠️） | §10 | — |
| — | — | 速查表、核心直觉、术语对照、诚实备注 | §11–§14 | — |

### 0.1 一句话概括本讲的结构

> [!IMPORTANT]
> **整台机器只有一个动作：在 $H_0$ 圈住的子空间 $\omega$ 里最大化似然、在全空间 $\Omega$ 里最大化似然，两个最大值一比就是 $\Lambda$；$\Lambda$ 小到 $k$ 以下就拒绝。** 三个例子一张表（数值见 §11 速查表）：
>
> | 检验 | $H_0$ vs $H_1$ | $\omega$（$H_0$ 圈住什么） | $H_0$ 下仍自由的参数 | $\Lambda$ | 拒绝域（水平 $\alpha$） | 是哪个老检验 |
> | --- | --- | --- | --- | --- | --- | --- |
> | 均值（$\sigma^2$ 已知） | $\mu=\mu_0$ vs $\mu\neq\mu_0$ | 单点 $\{\mu_0\}$ | 无 | $\mathrm{e}^{-Z^2/2}$ | $\lvert Z\rvert\ge z_{\alpha/2}$ | 第 6 讲 $z$ 检验 |
> | 方差（$\mu$ 未知） | $\sigma^2=\sigma_0^2$ vs $\sigma^2\neq\sigma_0^2$ | 水平线 $\sigma^2=\sigma_0^2$ | $\mu$ | $(W/n)^{n/2}\mathrm{e}^{-W/2+n/2}$ | $W\le\chi^2_{1-\alpha/2}(n-1)$ 或 $W\ge\chi^2_{\alpha/2}(n-1)$ | **此前没教过**（本讲首交付） |
> | 均值（$\sigma^2$ 未知） | $\mu=\mu_0$ vs $\mu\neq\mu_0$ | 竖线 $\mu=\mu_0$ | $\sigma^2$ | $[1+T^2/(n-1)]^{-n/2}$ | $\lvert t\rvert\ge t_{\alpha/2}(n-1)$ | 第 6 讲 $t$ 检验 |
>
> 其中 $Z=\frac{\bar X-\mu_0}{\sigma/\sqrt n}$、$W=\frac{\sum(X_i-\bar X)^2}{\sigma_0^2}$、$T=\frac{\bar X-\mu_0}{S/\sqrt n}$。"方差检验此前没教过"的判据：第 1–19 讲的笔记里从未出现过 $\sigma_0^2$ 作检验对象，第 6 讲笔记的对账表还专门记过"方差检验空缺、维持原判"——本讲用 LRT 把这个空缺顺手补上了。

### 0.2 与往讲关系最近的接口（这张表是我整理的，讲义没有画）

| 往讲留下的线 | 本讲在哪里接上 |
| --- | --- |
| 第 2–3 讲：极大似然估计（MLE） | §3：$\Lambda$ 的分母 $L(\hat\theta_\Omega)$ 就是全空间 MLE 处的似然，分子是"被 $H_0$ 限制后还能达到的最大似然"。估计机器（第 2–3 讲）直接搬进检验机器 |
| 第 6 讲：$z$ 检验（$\sigma^2$ 已知）与 $t$ 检验（$\sigma^2$ 未知） | §6、§8 原样复现。教材 p418 原话更进一步："all six of the tests given in Tables 8.1-2 and 8.2-1 are likelihood ratio tests" |
| 第 6 讲笔记记录的"方差检验空缺" | §7 兑现：单样本方差检验此前从未教过，本讲用 LRT 首次交付 |
| 第 5 讲：$\sigma^2$ 的 $\chi^2$ 置信区间 | §7 的对偶：$\sigma_0^2$ 落在区间外 $\iff$ 拒绝（随机数据验证过） |
| 第 7 讲前后没讲成的 Neyman–Pearson / 最佳临界域（教材 §8.6） | §1 的 NOTE：教材 p414 说 LRT 是 Neyman–Pearson 比值在复合假设上的自然推广——血缘关系；本课没讲过 NP，不构成阅读前提 |
| 第 16–17 讲：ANOVA 的 $F$ 检验 | 第 2 页的承诺 "The statistics constructed for ANOVA are actually likelihood ratio statistics"，§9 用一行推导兑现 |
| 第 14–15 讲：Pearson $\chi^2$（拟合优度、齐性、独立性） | §9 的 NOTE：Pearson $\chi^2$ 严格说是另一台机器（score 检验）的产物，似然比统计量是 $G^2$——"most of the tests" 不是 "all" |
| 第 18–19 讲遗留：对 $\alpha,\beta$ 的假设检验没做 | 教材 p419 原话点名 "tests involving regression and analysis of variance" 也是 LRT 或其修改版——方法论收了口，具体检验仍然没做（见"不够"第 5 条） |

### 0.3 拿到"用 LRT 造一个检验"这类题，怎么走

```mermaid
flowchart TD
    A["拿到一道『用 LRT 造检验』的题"] --> B["写 H0: θ∈ω 与 H1: θ∈ω^c<br/>圈出全空间 Ω 与子集 ω"]
    B --> C["写似然 L(θ)"]
    C --> D["在 Ω 内最大化<br/>→ 就是 MLE（第 2–3 讲）"]
    C --> E["在 ω 内最大化<br/>→ H0 没圈住的参数照样取 MLE"]
    D --> F["求比值 Λ = L(θ̂_ω) / L(θ̂_Ω)"]
    E --> F
    F --> G["把 Λ ≤ k 化简成<br/>已知分布统计量的尾事件"]
    G --> H{"H0 之下还剩<br/>什么未知参数？"}
    H -- "没有了（σ² 已知）" --> I["Z = (X̄−μ₀)/(σ/√n) ~ N(0,1)<br/>拒绝域 |Z| ≥ z_{α/2}"]
    H -- "σ² 未知（检验均值）" --> J["T = (X̄−μ₀)/(S/√n) ~ t(n−1)<br/>拒绝域 |t| ≥ t_{α/2}(n−1)"]
    H -- "μ 未知（检验方差）" --> K["W = Σ(Xᵢ−X̄)²/σ₀² ~ χ²(n−1)<br/>拒绝域 W ≤ χ²_{1−α/2} 或 W ≥ χ²_{α/2}"]
```

**这张图是我整理的，讲义没有画。** 两个分岔点：第一处在"在 $\omega$ 内最大化"——看 $H_0$ 圈住了谁、漏了谁（漏掉的参数就是多余参数）；第二处在"化简后落到哪个已知分布"——由 $H_0$ 之下还剩什么未知参数决定。讲义没有把流程总结成步骤，三道例题是直接做的。

### 0.4 来源标注约定

- 无标记 → 讲义原文或对讲义的直接展开；
- alert → 我补充、推导或复算的内容，标题写明它属于哪一类（补充 / 技巧 / 重要 / 课件笔误 / 注意）；内容较短的补充不占提示框，直接以 **补充：** 开头的段落呈现。两类都会在文末诚实备注的 D 编号里逐条列出；
- 蓝色 `> 原文` 引用块 → 讲义原话（英文照抄，便于对照）。

---

## 1. 引言：一台造检验的通用机器（讲义第 2 页）

讲义第 2 页原文：

> In this lecture, we introduce a general test-construction method—likelihood ratio tests (LRT).
> Likelihood ratio tests allow that either or both of the null and alternative hypotheses H0 and H1 are composite.
> The statistics constructed for ANOVA are actually likelihood ratio statistics.
> Suggested reading: Chapter 8.7 of the textbook.

大白话动机：到第 19 讲为止，这门课造过的检验都是**一个一个手工造**的——$\sigma^2$ 已知用 $z$（第 6 讲）、$\sigma^2$ 未知用 $t$（第 6 讲）、两方差比用 $F$（第 7 讲）、比例用 $z$（第 8 讲）、拟合优度与独立性用 $\chi^2$（第 14、15 讲）、组间差异用 $F$（第 16、17 讲）。每个检验长一张不同的脸，考前靠背。LRT 的卖点是**一台通用机器**：给任何一对假设（参数可以是向量、$H_0$ 可以不是单点），它按同一套流程吐出一个检验统计量；而且吐出来的不是新面孔——本讲三道例题的答案恰好全是上面那些老检验。

先钉死两个术语：

- **简单假设**（simple hypothesis）：把总体分布**完全定死**的假设。比如糖包例的 $H_0:\mu=162$ 配合已知的 $\sigma^2=5$——参数没有任何自由度，分布唯一确定。
- **复合假设**（composite hypothesis）：**没有**把分布完全定死的假设。两个来源：一是 $H_0$ 里还留着没定的参数（如"$\sigma^2=\sigma_0^2$ 而 $\mu$ 未知"），二是假设本身覆盖一堆取值（如 $H_1:\mu\neq\mu_0$）。

之前讲过的检验里，$H_1:\mu\neq\mu_0$ 本来就是复合的；真正的新困难是 **$H_0$ 也可以复合**——"$\sigma^2=\sigma_0^2$"这个 $H_0$ 里 $\mu$ 仍然未知，手工方法没有直接处理过这种"$H_0$ 圈住一部分、还留一个参数自由"的场面。LRT 的解法一句话：**$H_0$ 没圈住的参数，在 $H_0$ 里照样取最优（MLE）**——§7、§8 两例全靠这一步。

> [!NOTE] 补充：LRT 与 Neyman–Pearson 的血缘
> 教材 p414 有句讲义没引的话："In a sense, this is a natural generalization of the ratio appearing in the Neyman–Pearson lemma when the two hypotheses were simple."——simple-vs-simple 的似然比检验正是 Neyman–Pearson 引理给出的最优检验（最佳临界域，教材 §8.6）。不过这一节在本课的讲义序列里**从头到尾没讲过**：第 6、7、8 讲笔记的对账都记录过这块空缺（第 6 讲预判它进第 7 讲、第 7 讲对账"未命中"）。所以这句话在课上落不了地，**不需要它也不影响读本讲**——LRT 自己的直觉（§4）完全自洽。值得带走的一句话：LRT 把"两个固定点的似然比"推广成"两边各自取最大之比"，牺牲一点最优性保证，换来对复合假设的普适性。

---

## 2. 假设的一般写法：Ω、ω 与余集（讲义第 3 页）

讲义第 3 页原文：

> Parameter space Ω: the set of all possible values of the parameter θ.
> ω ⊂ Ω: any subset of Ω. ωᶜ ⊂ Ω: the complementary of ω.
> The hypotheses will be stated in general as H0 : θ ∈ ω v.s. H1 : θ ∈ ωᶜ.
> The test statistics will be constructed by the ratio of likelihood functions maximized in ω and Ω, respectively.

三个记号：

- **参数空间**（parameter space）$\Omega$：参数 $\theta$ 所有可能取值的集合，全集；
- $\omega$：$\Omega$ 的任意子集，$H_0$ 圈住它；
- $\omega^c$：$\omega$ 在 $\Omega$ 里的**补集**（complement），$H_1$ 就是"参数落在圈外"。

于是全课的检验统一写成 $H_0:\theta\in\omega$ vs $H_1:\theta\in\omega^c$。本讲三个例子的 $\Omega$ 与 $\omega$ 摆出来看（几何读法是我补的，帮记忆）：

| 例子 | 参数 $\theta$ | $\Omega$ | $\omega$ |
| --- | --- | --- | --- |
| 糖包（$\sigma^2$ 已知） | $\mu$ | $\mathbb{R}$（一条直线） | 单点 $\{162\}$ |
| 方差检验 | $(\mu,\sigma^2)$ | 上半平面 $\sigma^2>0$ | 水平线 $\sigma^2=\sigma_0^2$（$\mu$ 任意） |
| 均值检验（$\sigma^2$ 未知） | $(\mu,\sigma^2)$ | 上半平面 $\sigma^2>0$ | 竖线 $\mu=\mu_0$（$\sigma^2$ 任意） |

$H_0$ 说"参数在这条线/这个点上"，$H_1$ 说"不在"。注意大小写：$\Omega$ 是大写 Omega（全集）、$\omega$ 是小写 omega（子集），印刷体容易混，认语义不认长相。

---

## 3. 似然比统计量 Λ 的定义（讲义第 4 页）

讲义第 4 页原文：

> Definition (Likelihood Ratio Statistic)
> The likelihood ratio is the ratio
> Λ := L(θ̂ω; X1, . . . , Xn) / L(θ̂Ω; X1, . . . , Xn),
> where L(θ̂ω; X1, . . . , Xn) is the maximum of the likelihood function with respect to θ for θ ∈ ω and L(θ̂Ω; X1, . . . , Xn) is the maximum of the likelihood function with respect to θ for θ ∈ Ω.
> Note that, Λ is a function of a random sample X1, . . . , Xn, thus Λ is random.
> When observe realized values x1, . . . , xn, the corresponding realized value of Λ is denoted as λ.

大白话读法：**$\Lambda$ = "$H_0$ 圈内能达到的最佳解释力" ÷ "全部参数空间能达到的最佳解释力"。** 分子分母都是似然（likelihood，给定样本后参数的"解释力"函数 $L(\theta)$）的最大值。最大似然估计（maximum likelihood estimator, MLE，第 2–3 讲）就是让似然最大的那个取值，所以：

- 分母 $L(\hat\theta_\Omega)$：全空间 MLE 处的似然——就是第 2、3 讲求过的那个东西；
- 分子 $L(\hat\theta_\omega)$：被 $H_0$ 限制之后还能达到的最大似然。**补充：** 讲义只写 $\hat\theta_\omega$ 没给它名字，本笔记把它叫作**受限 MLE**（constrained MLE），意思是"圈里最优"，避免和全空间 MLE 混。

为什么用"最大值之比"，而不是像简单假设那样"固定点之比"？因为 $H_0$ 复合时根本没有唯一的 $\theta_0$ 可代——方差检验的 $H_0$ 里 $\mu$ 还没定，你不知道该把 $L$ 在哪个 $(\mu,\sigma_0^2)$ 处求值。取最大值是对简单情形的自然推广（教材 p414 原话，见 §1 的 NOTE）。

最后是记号约定：$\Lambda$ 是随机样本的函数，所以是**随机变量**；把观测值 $x_1,\dots,x_n$ 代进去后得到的数记作小写 $\lambda$（实现值）。后文概率语句里写 $\Lambda$、代数据算数时写 $\lambda$。

---

## 4. 直觉与两条性质（讲义第 5 页）

讲义第 5 页给了两条性质和一句直觉：

> Because Λ is the ratio of two nonnegative functions, Λ ≥ 0 always.
> In addition, since θ̂ω ∈ ω ⊂ Ω ⇒ θ̂ω ∈ Ω, L(θ̂ω) ≤ L(θ̂Ω) ⇒ Λ ≤ 1.
> Therefore, 0 ≤ Λ ≤ 1 always.
> A small value of the ratio Λ would lead to the rejection of H0.
> In contrast, a large value of the ratio Λ would support the null hypothesis H0.

两条性质逐条看：

1. **$\Lambda\ge0$**：两个非负函数之比，天然非负。
2. **$\Lambda\le1$**：讲义的论证是 $\hat\theta_\omega\in\omega\subset\Omega$，即圈里的最优解也是全空间里的合法取值，所以全空间的最大值不会更小。**补充（第二条论证）**：同一件事的等价读法是"约束问题的最优值不可能超过无约束问题的最优值"——圈住一部分参数去最大化，成绩最多不高于不圈。两条论证二选一即可。

于是 $0\le\Lambda\le1$ 恒成立。**$\Lambda=1$ 什么时候发生？** $\iff L(\hat\theta_\omega)=L(\hat\theta_\Omega)$ $\iff$ 不用出圈就能把似然做到全局最大 $\iff$ **数据在 $H_0$ 之下已经被解释得尽可能好**。直觉随之而来：$\lambda$ 接近 1，说明 $H_0$ 没有损失任何解释力，支持 $H_0$；$\lambda$ 很小，说明为了满足 $H_0$、解释力被压掉了很大一块，拒绝 $H_0$。

**注意值域方向**：$\Lambda\in[0,1]$ 且"小才可疑"——方向单一。这是后面临界域只会是 $\{\Lambda\le k\}$ 而不会出现 $\{\Lambda\ge k\}$ 的原因；也是"似然比"不做成 $L(\hat\theta_\Omega)/L(\hat\theta_\omega)\ge1$ 形式的原因——分母放大的形式方向不单一，没法直接定临界域。

---

## 5. 临界域与显著性水平（讲义第 6 页）

讲义第 6 页原文：

> Definition (Critical Region for likelihood ratio test)
> To test H0 : θ ∈ ω v.s. H1 : θ ∈ ωᶜ, the critical region for the likelihood ratio test is
> C = {Λ = L(θ̂ω; X1, X2, · · · , Xn) / L(θ̂Ω; X1, X2, · · · , Xn) ≤ k}
> where 0 < k < 1 and k is selected so that the test has a desired significance level
> α = Pr(Λ ≤ k; θ = θ̂ω) = Pr(Λ ≤ k; H0)

**临界域**（critical region，又叫拒绝域）$C$ 是导致拒绝 $H_0$ 的全部样本点集合；**显著性水平**（significance level）$\alpha$ 是 $H_0$ 真时错误拒绝的概率上限（第 6 讲的定义）。$k$ 是"可疑阈值"：似然比掉到 $k$ 以下就拒绝；$k$ 本身由想要的 $\alpha$ 反推。

> [!CAUTION] 注意：第 6 页 α 的写法不严谨
> 讲义把 $\alpha$ 写成 $\Pr(\Lambda\le k;\ \theta=\hat\theta_\omega)$。$\hat\theta_\omega$ 是**统计量**——$\omega$ 不是单点时它是随机的（方差检验里 $\hat\theta_\omega=(\bar X,\sigma_0^2)$）——概率语句里不能拿一个随机量充当参数值。严格的水平定义是 $\alpha=\sup_{\theta\in\omega}\Pr_\theta(\Lambda\le k)$（沿 $\omega$ 取最坏情形）。本讲三例在 $H_0$ 下检验统计量的分布都不含未知参数（$z$、$t$、$\chi^2$ 全部自由于参数），所以这个粗糙写法没有造成实际伤害；教材 p415 的 Definition 8.7-2 只写 "a desired significance level $\alpha$"，没有这个式子。判据与影响详见诚实备注问题 2。

> [!TIP] 技巧：造 LRT 的通用四步流程
> 1. **写 $\omega$ 与 $\Omega$**：谁被 $H_0$ 圈住、谁还自由；
> 2. **写似然 $L(\theta)$，两处最大化**：$\Omega$ 内最大化就是 MLE（第 2–3 讲）；$\omega$ 内最大化时，$H_0$ 没圈住的参数照样取 MLE；
> 3. **求比值 $\Lambda$ 并化简**（目标：把 $\Lambda$ 写成熟悉量的函数）；
> 4. **把 $\Lambda\le k$ 翻译成已知分布统计量的尾事件**，$k$ 由 $\alpha$ 定。
>
> 第 4 步是整台机器的输出接口：讲义第 9 页原话 "The inequality Λ ≤ k can often be expressed in terms of a statistic whose distribution is known."——你**不需要**真的求出 $k$ 是多少，只需要知道"$\Lambda\le k$ 等价于某个熟面孔的统计量落在它的尾区"。本讲三道例题全是这条流程的执行；考试考的也几乎一定是这条流程的执行。

---

## 6. 例一：已知方差的均值检验——z 检验是 LRT（讲义第 7–10 页）

讲义第 7 页原文：

> Example (Represent test for mean as likelihood ratio test)
> Assume that the weight X in ounces of a "10-pound" bag of sugar is N(µ, 5). We randomly select n bags and record their weights as X1, X2, · · · , Xn. Based on the random sample of size n, we would test the hypothesis H0 : µ = 162 against the alternative hypothesis H1 : µ̸ = 162.
> Derive the form of critical region using the likelihood ratio statistic.

十磅装糖包的重量 $X\sim N(\mu,5)$（方差已知为 5），抽 $n$ 袋称重，检验 $H_0:\mu=162$ vs $H_1:\mu\neq162$。这个例子整段来自教材 Example 8.7-1（p415–416），连分布与数字都一样。

**第一步：写 $\omega$ 与 $\Omega$。** $\Omega=\mathbb{R}$，$\omega=\{162\}$——单点，最简单的情形：$H_0$ 下没有自由参数。

**第二步：写似然，两处最大化。** $n$ 个样本的似然是

$$L(\mu)=\prod_{i=1}^{n}\frac{1}{\sqrt{10\pi}}\exp\left[-\frac{(X_i-\mu)^2}{10}\right].$$

（系数来自 $N(\mu,5)$ 的密度：$2\sigma^2=10$、$\sqrt{2\pi\sigma^2}=\sqrt{10\pi}$。）两处最大化：

- $\omega$ 内：只有 $\mu=162$ 一个点，$\hat\theta_\omega=162$，无需求最大化；
- $\Omega$ 内：$\hat\theta_\Omega=\bar X$（正态均值 MLE，第 2 讲），$\hat\theta_\Omega$ 处 $\sum(X_i-\bar X)^2$ 最小。

**第三步：求比值并化简。** 用平方和分解（一行推导：$\sum(X_i-\mu_0)^2=\sum[(X_i-\bar X)+(\bar X-\mu_0)]^2=\sum(X_i-\bar X)^2+n(\bar X-\mu_0)^2$，交叉项因 $\sum(X_i-\bar X)=0$ 消失——第 16 页的 $\hat\sigma_0^2=\hat\sigma^2+(\bar X-\mu_0)^2$ 与它是同一条）：

$$\Lambda=\frac{L(162;\,X_1,\dots,X_n)}{L(\bar X;\,X_1,\dots,X_n)}
=\exp\left[-\frac{n(\bar X-162)^2}{10}\right],
\qquad
\lambda=\exp\left[-\frac{n(\bar x-162)^2}{10}\right].$$

读法：$\bar x$ 离 162 越远，$\lambda$ 越小（讲义第 8 页的两句话：$\bar x$ close to 162 → $\lambda$ close to 1；differs by too much → support $H_1$）。图 1(a) 画的就是这条钟形曲线。

![例一的似然比曲线与 z 坐标](img/STA2002-L20-fig01-lambda-vs-xbar.png)

*图 1　例一（糖包，$n=10$、$\alpha=0.05$）的几何。(a) $\Lambda$ 作为 $\bar x$ 的函数：钟形峰在 $\bar x=162$、高度 1，虚线是 $k=\mathrm{e}^{-z_{\alpha/2}^2/2}=0.1465$，阴影是拒绝域 $\lvert\bar x-162\rvert\ge1.386$；白点是 $\bar x=163$ 的演示：$\lambda=0.368>k$，不拒绝。(b) 同一个拒绝事件在 $z$ 坐标下就是标准正态的双尾 $\lvert Z\rvert\ge z_{0.025}=1.96$。教材 Figure 8.7-1（p416）画过同款曲线（$n=5$）；(b) 面板、$k$ 线与阴影是本笔记补的（讲义 21 页没有任何统计图形）。*

**第四步：翻译成已知分布的尾事件。** 讲义第 9 页的不等式链（逐步照写）：

$$\Lambda\le k
\iff -\frac{n}{10}(\bar X-162)^2\le\ln k
\iff (\bar X-162)^2\ge-\frac{10}{n}\ln k
\iff \frac{\lvert\bar X-162\rvert}{\sqrt{5/n}}\ge\sqrt{-2\ln k}.$$

$H_0$ 下 $Z=\dfrac{\bar X-162}{\sqrt{5/n}}\sim N(0,1)$（第 6 讲），要 $\Pr(\lvert Z\rvert\ge\sqrt{-2\ln k})=\alpha$，就取 $\sqrt{-2\ln k}=z_{\alpha/2}$。于是

$$C=\left\{(x_1,\dots,x_n):\ \lvert\bar X-162\rvert\ \ge\ z_{\alpha/2}\sqrt{\frac{5}{n}}\right\}.$$

讲义第 10 页的收尾原话："the critical region built by likelihood ratio test is the same as that of test for one-sample mean with known variance (z-test)"——**LRT 造出来的正是第 6 讲的 $z$ 检验**。

**补充（$k$ 与 $-2\ln\Lambda$ 的读法，讲义没算数）：** 由 $\sqrt{-2\ln k}=z_{\alpha/2}$ 反解 $k=\mathrm{e}^{-z_{\alpha/2}^2/2}$——$k$ 只跟 $\alpha$ 走、与 $n$ 无关：$\alpha=0.05$ 时 $k=0.1465$。更值得记的是恒等式 $-2\ln\Lambda=Z^2$：取对数立刻验证 $-2\ln\Lambda=n(\bar X-162)^2/10=Z^2$。也就是说 $z$ 检验的平方统计量 $Z^2$ **就是** $-2\ln\Lambda$，两台机器在这里逐字重合。图 1 的演示点：$n=10$、$\bar x=163$ 时 $\lambda=\mathrm{e}^{-1}=0.368>0.1465$，不拒绝（$Z=1.414<1.96$，两种判定一致）。

> [!NOTE] 补充：单侧备择，这台机器照样转
> 讲义只做了双侧。若备择是单侧，把 $H_0$ 也扩成单侧（$H_0:\mu\le\mu_0$ vs $H_1:\mu>\mu_0$，即 $\omega=(-\infty,\mu_0]$），机器照样输出：$\bar X\le\mu_0$ 时圈内的最优就是 $\bar X$ 本身，$\Lambda=1$ 永不拒绝；$\bar X>\mu_0$ 时圈内最优只能取到边界 $\mu_0$，$\Lambda=\mathrm{e}^{-Z^2/2}$（此时 $Z>0$）。于是 $\Lambda\le k\iff Z\ge\sqrt{-2\ln k}=z_\alpha$，拒绝域变**单尾** $\{Z\ge z_\alpha\}$。教材习题 8.7-2 的 hint（"if $\mu\ge10.35$ and $\bar x<10.35$, then $\hat\mu_\omega=10.35$"）与 8.7-3 的答案（$\bar X\ge230+10z_\alpha/\sqrt n$）用的正是这个机制——单侧情形的核心就一句：**圈内最优被推到边界上**。

> [!TIP] 参考答案（教材习题 8.7-1：本例的数值版）
> 题目：$n=20$、$\bar x=161.1$，问 $\alpha=0.10$、$\alpha=0.05$ 下是否拒绝，并求 $p$ 值。答：$Z=\dfrac{161.1-162}{\sqrt{5/20}}=\dfrac{-0.9}{0.5}=-1.80$。(a) $\alpha=0.10$：$\lvert-1.80\rvert=1.80>1.645$，**拒绝**；(b) $\alpha=0.05$：$1.80<1.96$，**不拒绝**；(c) $p=2\Phi(-1.80)=0.0718$。三个数与教材书末官方答案（"$\lvert-1.80\rvert>1.645$, reject; $\lvert-1.80\rvert<1.96$, do not reject; p-value = 0.0718"）逐位一致。这道题同时演示了"同一份数据、换 $\alpha$ 换结论"——拒绝与否是 $\alpha$ 的函数，数据本身只给 $p$ 值。

---

## 7. 例二：正态方差的检验——本讲首次交付的新检验（讲义第 11–14 页）

讲义第 11 页原文：

> Test for One-sample Variance
> Next, we construct a test for the variance of a normal population.
> Let X1, X2, . . . , Xn be a random sample from N(µ, σ2), where µ and σ2 are unknown.
> We would test H0 : σ2 = σ2_0 against H1 : σ2̸ = σ2_0.
> Question: How to use likelihood ratio statistic to construct a critical region?

$\mu$、$\sigma^2$ 都未知，检验 $H_0:\sigma^2=\sigma_0^2$ vs $H_1:\sigma^2\neq\sigma_0^2$。**这是本讲唯一一个"新"检验**——前两例是复现老检验，这一例是 LRT 首次交付（第 1–19 讲从未教过单样本方差检验，第 6 讲笔记的对账表记录过这个空缺）。

**第一步：写 $\omega$ 与 $\Omega$。** 讲义第 12 页：

$$\omega=\{(\mu,\sigma^2):\ \mu\in\mathbb{R},\ \sigma^2=\sigma_0^2\},
\qquad
\Omega=\{(\mu,\sigma^2):\ \mu\in\mathbb{R},\ \sigma^2>0\}.$$

关键点：$H_0$ 只圈住了 $\sigma^2$，**$\mu$ 仍然自由**——$\mu$ 是这个检验的多余参数（nuisance parameter）。

**第二步：两处最大化。** 似然是 $L(\mu,\sigma^2)=(2\pi\sigma^2)^{-n/2}\exp\left[-\frac{1}{2\sigma^2}\sum_{i=1}^n(X_i-\mu)^2\right]$。

- $\Omega$ 内：$\hat\mu=\bar X$、$\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$（MLE 版方差，**除以 $n$**）。代回去有个小化简：$\sum(X_i-\bar X)^2/(2\hat\sigma^2)=n/2$，于是 $L(\hat\mu,\hat\sigma^2)=(2\pi\hat\sigma^2)^{-n/2}\mathrm{e}^{-n/2}$。
- $\omega$ 内：$\sigma^2$ 被钉死在 $\sigma_0^2$，但 $\mu$ 没被圈住——**照样取 $\hat\mu=\bar X$**（多余参数不被惩罚）：

$$L(\hat\mu,\sigma_0^2)=(2\pi\sigma_0^2)^{-n/2}\exp\left[-\frac{\sum(X_i-\bar X)^2}{2\sigma_0^2}\right].$$

**第三步：求比值并化简。** 讲义第 13 页，令 $W=\dfrac{\sum_{i=1}^n(X_i-\bar X)^2}{\sigma_0^2}$：

$$\Lambda=\frac{L(\hat\mu,\sigma_0^2)}{L(\hat\mu,\hat\sigma^2)}
=\left(\frac{\hat\sigma^2}{\sigma_0^2}\right)^{n/2}\exp\left[-\frac{W}{2}+\frac{n}{2}\right]
=\left(\frac{W}{n}\right)^{n/2}\mathrm{e}^{-W/2+n/2}.$$

（两个等号分别来自系数比 $(\hat\sigma^2/\sigma_0^2)^{n/2}=(W/n)^{n/2}$ 与指数项 $-\frac{\sum(X_i-\bar X)^2}{2\sigma_0^2}+\frac n2=-\frac W2+\frac n2$。）**$\Lambda$ 现在只是 $W$ 的函数**，多余参数 $\mu$ 成功消失。

**第四步：翻译成已知分布的尾事件。** 先看 $\Lambda(W)$ 的形状（图 2(a)）：$\ln\Lambda=\frac n2\ln\frac Wn-\frac W2+\frac n2$，求导 $\frac{\mathrm{d}\ln\Lambda}{\mathrm{d}W}=\frac{n}{2W}-\frac12=0\iff W=n$，且 $\Lambda(n)=1$——**单峰、峰在 $W=n$**（即 $\hat\sigma^2=\sigma_0^2$），两侧都降到 0。所以 $\{\Lambda\le k\}$ 必然是**两段**：$\{W\le c_1\}\cup\{W\ge c_2\}$——方差太大或太小都拒绝，这就是双尾的几何原因。

$H_0$ 下 $W=\dfrac{\sum(X_i-\bar X)^2}{\sigma_0^2}=\dfrac{(n-1)S^2}{\sigma_0^2}\sim\chi^2(n-1)$（第 5、6 讲的老朋友，且分布不含 $\mu$——多余参数被 studentization 消掉了）。讲义第 14 页取等尾分位点：

$$c_1=\chi^2_{1-\alpha/2}(n-1),\qquad c_2=\chi^2_{\alpha/2}(n-1),
\qquad
\Pr(W\le c_1\ \text{或}\ W\ge c_2;\ H_0)=\alpha.$$

![方差检验的几何：Λ(W) 单峰与 χ² 双尾](img/STA2002-L20-fig02-variance-test-geometry.png)

*图 2　方差检验的几何（$n=6$、$\mathrm{df}=5$、$\alpha=0.05$）。(a) $\Lambda(W)$ 单峰、峰在 $W=n=6$（$\hat\sigma^2=\sigma_0^2$ 时 $\Lambda=1$）；两个橙点是等尾边界 $c_1=0.83$、$c_2=12.83$ 在曲线上的高度 $\Lambda(c_1)=0.0352$、$\Lambda(c_2)=0.3212$——高度不等，说明等尾两点不对应同一个 $k$。(b) $H_0$ 下 $W\sim\chi^2(5)$，等尾拒绝域两块阴影各 $2.5\%$。曲线、分位点与精确 LRT 的数值全部由 scipy 当场计算（等尾边界与精确边界见 §7 的 NOTE）。*

> [!CAUTION] 注意：χ² 下标的方向——本课记号是"右尾面积"
> 本课沿 Hogg 记号，$\chi^2_\alpha(n)$ 表示**右尾面积为 $\alpha$** 的分位点（不是从左数第 $\alpha$ 分位）。所以 $c_2=\chi^2_{\alpha/2}(n-1)$ 是**大的**那个数（右尾 $\alpha/2$，$\mathrm{df}=5$ 时 $12.83$），$c_1=\chi^2_{1-\alpha/2}(n-1)$ 是**小的**那个数（左尾 $\alpha/2$，$\mathrm{df}=5$ 时 $0.83$）——$c_1<n<c_2$。把下标读反，拒绝域就变成"中间拒绝、两边接受"，整道题报废。$t_{\alpha/2}(n-1)$ 同理（上 $\alpha/2$ 分位点，L19 笔记的 $t_{0.025}(3)=3.182$ 也是这个方向）。

> [!NOTE] 补充：等尾边界不是严格 LRT——教材明说了，讲义没说
> 讲义第 14 页的行文是"$\Lambda\le k\Rightarrow W\le c_1$ or $W\ge c_2$，其中 $c_1,c_2$ 是使水平为 $\alpha$ 的适当常数"，然后直接取等尾分位点。严格说：$\{\Lambda\le k\}$ 的两个边界应满足**同一个 $k$**，即 $\Lambda(c_1)=\Lambda(c_2)=k$；等尾分位点一般不满足。教材 p419 原话："However these values of c1 and c2 do not place probability α/2 in each of the two regions w ≤ c1 and w ≥ c2. … most statisticians modify this test slightly by taking c1 = χ²1−α/2(n −1) and c2 = χ²α/2(n −1)." 数值演示（$\mathrm{df}=5$、$\alpha=0.05$）：$\Lambda(c_1)=0.0352\neq\Lambda(c_2)=0.3212$——两点不在同一条水平线上，图 2(a) 的两个橙点高度一眼可见。数值求根解 $\Pr(\Lambda\le k)=0.05$ 得精确 LRT 的 $k^*=0.0729$、边界 $1.109$ 与 $17.743$，两尾概率**不对称**：左尾 $4.67\%$、右尾 $0.33\%$（$\Lambda$ 左边按 $W^3$ 多项式降、右边按 $\mathrm{e}^{-W/2}$ 指数降，右边要走出很远才能降到同样低）。**结论**：等尾版是约定俗成的轻微修改，不是那个单一 $k$ 的精确 LRT；它的好处是能用 $\chi^2$ 表、并与第 5 讲的 $\chi^2$ 区间精确对偶（见下）。课程（讲义与教材）最终都采用等尾版。

**补充（与第 5 讲 $\chi^2$ 区间的对偶，讲义没提）：** 第 5 讲的 $100(1-\alpha)\%$ 区间是 $\left[\dfrac{(n-1)S^2}{\chi^2_{\alpha/2}(n-1)},\ \dfrac{(n-1)S^2}{\chi^2_{1-\alpha/2}(n-1)}\right]$。把 $W=\frac{(n-1)S^2}{\sigma_0^2}$ 代进去逐项推：$\sigma_0^2$ 低于区间下端 $\iff W>\chi^2_{\alpha/2}=c_2$；高于区间上端 $\iff W<\chi^2_{1-\alpha/2}=c_1$。**"$\sigma_0^2$ 出区间"与"$W$ 进拒绝域"是同一事件**——等尾选择让对偶严格成立，这是等尾版真正的动机。随机数据验证过：$n=12$ 的样本 $W=40.43>c_2=21.92$，同一样本算出的 $95\%$ 区间 $(1.844,\ 10.595)$ 也确实不含 $\sigma_0^2=1$（诚实备注数值核验第 4 条）。

> [!CAUTION] 注意：分子分母都必须用除以 n 的 MLE 版方差
> LRT 的分母是全空间 MLE $L(\hat\mu,\hat\sigma^2)$，其中 $\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$——**除以 $n$**，不是无偏的 $S^2$（除以 $n-1$）。分子在 $\omega$ 内同理。若把任何一处换成 $S^2$，$\Lambda$ 的表达式、峰的位置、$W$ 的定义全部变形（峰值会从 $W=n$ 挪走），后续的 $\chi^2$ 翻译就接不上了。第 5 讲造 $\chi^2$ **区间**时用的是 $S^2$（枢轴量 $(n-1)S^2/\sigma^2$），与本讲的 $W=\sum(X_i-\bar X)^2/\sigma_0^2$ 其实是同一个量（$(n-1)S^2/\sigma_0^2$）——别把"哪一步除 $n$、哪一步除 $n-1$"记混：**似然里一律 MLE（除 $n$），枢轴量里用 $S^2$（除 $n-1$），两者数值相通**。

---

## 8. 例三：未知方差的均值检验——t 检验是 LRT（讲义第 15–19 页）

讲义第 15 页原文：

> Test for One-sample Mean with Unknown Variance
> Assume X1, X2, . . . , Xn i.i.d. ∼ N(µ, σ2), where µ and σ2 are unknown.
> We would test H0 : µ = µ0 against H1 : µ̸ = µ0.
> Question: How to use likelihood ratio statistic to construct a critical region?

**第一步：写 $\omega$ 与 $\Omega$。** 讲义第 16 页：

$$\omega=\{(\mu,\sigma^2):\ \mu=\mu_0,\ \sigma^2>0\},
\qquad
\Omega=\{(\mu,\sigma^2):\ \mu\in\mathbb{R},\ \sigma^2>0\}.$$

与例二正好镜像：这次 $H_0$ 圈住的是 $\mu$，**$\sigma^2$ 是多余参数**。

**第二步：两处最大化。** $\Omega$ 内与例二相同：$L(\hat\mu,\hat\sigma^2)=(2\pi\hat\sigma^2)^{-n/2}\mathrm{e}^{-n/2}$。$\omega$ 内 $\mu$ 被钉死在 $\mu_0$、$\sigma^2$ 自由，对 $\sigma^2$ 求最大仍得 MLE 形式（除以 $n$）：

$$\hat\sigma_0^2=\frac1n\sum_{i=1}^n(X_i-\mu_0)^2
\;\underbrace{=\;}_{\text{平方和分解}}\;
\hat\sigma^2+(\bar X-\mu_0)^2,
\qquad
L(\mu_0,\hat\sigma_0^2)=(2\pi\hat\sigma_0^2)^{-n/2}\mathrm{e}^{-n/2}.$$

中间那个恒等式就是 §6 推过的平方和分解除以 $n$：$H_0$ 把中心从 $\bar X$ 挪到 $\mu_0$，付出的代价是**多出一项离均差的平方**——结构与回归里 $S_{yy}=S_R^2+S_{\text{reg}}^2$ 的平方和分解同型（我的补充读法，讲义没点）。

**第三步：求比值并化简。** 讲义第 17 页：

$$\Lambda=\frac{L(\mu_0,\hat\sigma_0^2)}{L(\hat\mu,\hat\sigma^2)}
=\left(\frac{\hat\sigma_0^2}{\hat\sigma^2}\right)^{-n/2}
=\left[1+\frac{(\bar X-\mu_0)^2}{\hat\sigma^2}\right]^{-n/2}
=\left[1+\frac{n(\bar X-\mu_0)^2}{\sum(X_i-\bar X)^2}\right]^{-n/2}.$$

顺带一眼看出 $\Lambda\le1$ 的第二条路：$\hat\sigma_0^2=\hat\sigma^2+(\bar X-\mu_0)^2\ge\hat\sigma^2$，所以 $(\hat\sigma_0^2/\hat\sigma^2)^{-n/2}\le1$——约束版方差只会更大，似然只会更低。

**第四步：翻译成已知分布的尾事件。** $\Lambda\le k$ 时（指数为负，不等号反向）：

$$1+\frac{n(\bar X-\mu_0)^2}{\sum(X_i-\bar X)^2}\ \ge\ k^{-2/n}
\iff
\frac{n(\bar X-\mu_0)^2}{\frac{1}{n-1}\sum(X_i-\bar X)^2}\ \ge\ (n-1)\left(k^{-2/n}-1\right).$$

左边正是 $T^2$，其中 $T=\dfrac{\bar X-\mu_0}{S/\sqrt n}$。讲义第 18 页把 $T$ 的构造完整铺了一遍（第 4、6 讲的标准动作）：分子 $\sqrt n(\bar X-\mu_0)/\sigma\sim N(0,1)$；分母 $\sqrt{\sum(X_i-\bar X)^2/[\sigma^2(n-1)]}=\sqrt{\chi^2(n-1)/(n-1)}$；且 $\bar X$ 与 $S^2$ 独立——**分子标准正态、分母独立卡方开根号，商是 $t(n-1)$**。于是拒绝条件为

$$t^2\ \ge\ (n-1)\left(k^{-2/n}-1\right),
\qquad
C=\left\{(x_1,\dots,x_n):\ \lvert t\rvert\ \ge\ t_{\alpha/2}(n-1)\right\}.$$

讲义第 19 页收尾——**LRT 造出来的正是第 6 讲的 $t$ 检验**。图 3 画出 $\Lambda$ 作为 $\lvert T\rvert$ 的函数：单调递减（与例二的单峰不同），所以 $\{\Lambda\le k\}$ 自动是一段双尾区间 $\{\lvert T\rvert\ge$ 常数$\}$。

![t 检验的几何：Λ 是 |T| 的减函数](img/STA2002-L20-fig03-t-test-geometry.png)

*图 3　例三的几何（$n=10$、$\mathrm{df}=9$、$\alpha=0.05$）。$\Lambda=[1+T^2/(n-1)]^{-n/2}$ 是 $\lvert T\rvert$ 的减函数：$T=0$（$\bar x=\mu_0$）时 $\Lambda=1$，$\lvert T\rvert$ 越大越低。虚线 $k=[1+t_{0.025}^2(9)/9]^{-5}=0.1053$，阴影拒绝域 $\lvert T\rvert\ge t_{0.025}(9)=2.262$。图中只画 $T\ge0$ 一侧，$-T$ 侧对称（讲义 21 页没有统计图形，本图为绘制）。*

**补充（$k$ 的显式式，讲义没解出来）：** 由 $t^2=(n-1)(k^{-2/n}-1)$ 反解 $k=\left[1+\dfrac{t_{\alpha/2}^2(n-1)}{n-1}\right]^{-n/2}$。$n=10$、$\alpha=0.05$：$t_{0.025}(9)=2.2622$，$k=0.1053$；反代验证 $(n-1)(k^{-2/n}-1)=5.1174=t^2$，往返一致。

> [!TIP] 参考答案（教材习题 8.7-5：本例的数值版）
> 题目：$H_0:\mu=30$ vs $H_1:\mu\neq30$，$\sigma^2$ 未知，$n=9$、$\bar x=32.8$、$s=4$，$\alpha=0.05$ 下是否接受？答：$T=\dfrac{32.8-30}{4/\sqrt9}=\dfrac{2.8}{1.3333}=2.1$，$t_{0.025}(8)=2.306$，$\lvert2.1\rvert<2.306$，**不拒绝**。$p=2\,\Pr(t(8)\ge2.1)=0.069$（教材答案用表内插给 $0.05<p<0.10$，一致）。注意 $p=0.069$ 离 $0.05$ 很近——"不拒绝"不代表证据强，只是没到阈值。

---

## 9. 收口：老检验都是 LRT（讲义第 20 页）

讲义第 20 页把三例装进一张表，并用一句话收口：

> Test for one-sample mean with known variance H0 : µ = µ0 (σ2 known) =⇒ √(−2 ln Λ) = (X̄ − µ0)/(σ/√n) ∼ N(0, 1).
> Test for one-sample mean with unknown variance H0 : µ = µ0 (σ2 unknown) =⇒ T = (X̄ − µ0)/(S/√n) ∼ t_{n−1}. LRT reduces to t-test: Λ = [1 + T2/(n−1)]^{−n/2}.
> Test for one-sample variance H0 : σ2 = σ2_0 (µ unknown) =⇒ W = (n−1)S2/σ2_0 ∼ χ2_{n−1}. LRT statistic: Λ = (W/n)^{n/2} e^{−W/2 + n/2}.
> Most of the tests we have learnt can be considered as a special case of LRT.

整理成"统计量 ↔ $\Lambda$"对照（$-2\ln\Lambda$ 那格是我按例一的恒等式补齐的）：

| 检验 | 统计量（$H_0$ 下分布已知） | $\Lambda$ 与统计量的关系 | 临界域（水平 $\alpha$） |
| --- | --- | --- | --- |
| 均值（$\sigma^2$ 已知） | $Z=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}\sim N(0,1)$ | $-2\ln\Lambda=Z^2$，即 $\Lambda=\mathrm{e}^{-Z^2/2}$ | $\lvert Z\rvert\ge z_{\alpha/2}$ |
| 均值（$\sigma^2$ 未知） | $T=\dfrac{\bar X-\mu_0}{S/\sqrt n}\sim t(n-1)$ | $\Lambda=\left[1+\dfrac{T^2}{n-1}\right]^{-n/2}$ | $\lvert T\rvert\ge t_{\alpha/2}(n-1)$ |
| 方差（$\mu$ 未知） | $W=\dfrac{(n-1)S^2}{\sigma_0^2}\sim\chi^2(n-1)$ | $\Lambda=\left(\dfrac Wn\right)^{n/2}\mathrm{e}^{-W/2+n/2}$ | $W\le c_1$ 或 $W\ge c_2$ |

三行的共同点：**$\Lambda$ 都是已知统计量的确定函数**——所以"$\Lambda\le k$"永远能翻译成"统计量进尾区"，$k$ 只在中间出现、最后总会消失。

> [!NOTE] 补充：第 2 页的 ANOVA 承诺，一行兑现
> 第 2 页说 "The statistics constructed for ANOVA are actually likelihood ratio statistics."。这是可以直接验证的：单因素 ANOVA（$m$ 组、总样本 $N$）里，全空间 MLE 是各组均值 $\bar X_j$ 与 $\hat\sigma^2=\mathrm{SSE}/N$（组内平方和），$H_0:\mu_1=\cdots=\mu_m$ 下只剩总均值，$\hat\sigma_0^2=\mathrm{SST}/N$（总平方和）。于是 $\Lambda=\left(\dfrac{\mathrm{SSE}}{\mathrm{SST}}\right)^{N/2}$，且 $\Lambda^{-2/N}-1=\dfrac{\mathrm{SSB}}{\mathrm{SSE}}=\dfrac{m-1}{N-m}F$——$\Lambda$ 是 $F$ 的严格减函数，$\{\Lambda\le k\}\iff\{F\ge\text{常数}\}$。我用 200 组随机数据验证了单调性：$\operatorname{Spearman}(\Lambda,F)=-1.0$（完全单调）。所以第 16–17 讲的 $F$ 检验就是这台机器的产物，教材 p419 原话把它与回归一起点名（"tests involving regression and analysis of variance"）。

> [!NOTE] 补充："most" 不是 "all"——哪些不是 LRT
> 第 20 页说 "Most of the tests we have learnt can be considered as a special case of LRT"，措辞准确。盘点一下本课的检验：**是** LRT 的——$z$、$t$、方差 $\chi^2$（本讲三例）、两样本 pooled $t$（教材习题 8.7-9 的答案给出了 $\Lambda$ 的显式式）、ANOVA $F$（上一条 NOTE）、回归系数的 $t$ 检验（教材 p419 点名）。**不是**的——Pearson $\chi^2$（第 14、15 讲的拟合优度/齐性/独立性）：它是另一台机器（score 检验）的产物，对应的似然比统计量是 $G^2=2\sum O\ln(O/E)$，两者在大样本下数值接近但不是同一个统计量；sign 与 Wilcoxon（第 13 讲）：非参数方法，根本不经过似然；Welch $t$（第 7 讲）：是 pooled（严格 LRT）的修改版，教材 p419 的 "or modifications of them" 说的就是这一类。考试如果问"某某检验是不是 LRT"，按这张清单判。

---

## 10. 期末考试信息（讲义第 21 页）

讲义第 21 页是全学期唯一一页考试信息，逐条照录：

- **Date**: December 14, 2025 (Sunday) ⚠️（日期与封面矛盾，见下方 WARNING）
- **Time**: 13:30 – 15:30（两小时）
- **Venue**: Announced by the Registry（以注册处公布为准）
- **Scope**: Lectures 1–19, tutorials and assignments
- **Cheating Paper**: Two A4 double-sided pages（两张 A4、双面共四页 cheat sheet）
- **Calculator**: Allowed；DO bring your student ID card

> [!WARNING] 课件笔误：考试日期印作 2025 年
> 第 21 页写 "December 14, 2025 (Sunday)"，但同讲封面写 "December, 2026"，且本学期是 2026 秋季（今天 2026-12-03）。判据：2025-12-14 确实是周日（`datetime` 验证），2026-12-14 是**周一**——"日期+星期"自洽于 2025，与学期矛盾，疑似沿用去年模板没改年份。**以 Registry 公布为准**；若考试确为 2026-12-14，则是周一 13:30–15:30。这是全讲唯一影响行动安排（记日历）的笔误，故标 ⚠️。

> [!IMPORTANT] 重要：印刷的考试范围不含本讲
> Scope 印的是 **Lectures 1–19**——按讲义原文，本讲（L20）与其后的内容不在期末范围内（是否属实以老师最新通知为准，范围行可能也是模板残留）。两件事跟着确定：① cheat sheet 四个面的分配应覆盖 L1–L19 的公式量（Midterm 冲刺包已覆盖 L1–L8，L9–L19 需要另行压缩）；② 本讲的 LRT 是**方法论收口**而非考点新 burden——就算不进考试，它也是把 L2–L3（MLE）、L6–L8（检验）、L16（ANOVA）串成一台机器的复习线索，串讲价值高于它的页数占比。

---

## 11. 一页纸速查表

| 要什么 | 内容 | 课件位置 |
| --- | --- | --- |
| 假设的一般写法 | $H_0:\theta\in\omega$ vs $H_1:\theta\in\omega^c$；$\Omega$ 全空间、$\omega$ 子集、$\omega^c$ 补集 | 第 3 页 |
| $\Lambda$ 的定义 | $\Lambda=\dfrac{L(\hat\theta_\omega;X_1,\dots,X_n)}{L(\hat\theta_\Omega;X_1,\dots,X_n)}$；$\Lambda$ 随机、$\lambda$ 为实现值 | 第 4 页 |
| 两条性质 | $0\le\Lambda\le1$；$\Lambda=1\iff$ 两处最大似然相等 | 第 5 页 |
| 临界域 | $C=\{\Lambda\le k\}$，$0<k<1$，$\alpha=\Pr(\Lambda\le k;H_0)$ | 第 6 页 |
| 四步流程 | 写 $\omega/\Omega$ → 两处最大化 → 求比化简 → 翻译成已知分布尾事件 | 【补】§5 |
| 例一（$\sigma^2$ 已知） | $\Lambda=\mathrm{e}^{-Z^2/2}$（$-2\ln\Lambda=Z^2$）；$C=\{\lvert Z\rvert\ge z_{\alpha/2}\}$，$Z=\frac{\bar X-\mu_0}{\sigma/\sqrt n}$ | 第 7–10 页 |
| 例二（方差） | $\Lambda=(W/n)^{n/2}\mathrm{e}^{-W/2+n/2}$，$W=\frac{\sum(X_i-\bar X)^2}{\sigma_0^2}$；$C=\{W\le\chi^2_{1-\alpha/2}(n-1)$ 或 $W\ge\chi^2_{\alpha/2}(n-1)\}$ | 第 11–14 页 |
| 例三（$\sigma^2$ 未知） | $\Lambda=[1+T^2/(n-1)]^{-n/2}$，$T=\frac{\bar X-\mu_0}{S/\sqrt n}$；$C=\{\lvert t\rvert\ge t_{\alpha/2}(n-1)\}$ | 第 15–19 页 |
| $\hat\sigma_0^2$ 恒等式 | $\hat\sigma_0^2=\hat\sigma^2+(\bar X-\mu_0)^2$（平方和分解除以 $n$） | 第 16 页 |
| 老检验收口 | 教材 Tables 8.1-2、8.2-1 的六个检验全是 LRT；回归与 ANOVA 也是（或修改版） | 第 20 页【补】（教材 p418–419） |
| $k$ 的显式值 | $z$ 例 $\mathrm{e}^{-z_{\alpha/2}^2/2}$；$t$ 例 $[1+t_{\alpha/2}^2(n-1)/(n-1)]^{-n/2}$；方差例无单一 $k$（等尾是修改版） | 【补】§6–§8 |
| 对偶 | $\mu_0$ 或 $\sigma_0^2$ 出 CI $\iff$ 拒绝（三例全部成立） | 【补】§6–§8 |
| 单侧备择 | $H_0$ 也扩成单侧，$\Lambda=\min(1,\mathrm{e}^{-Z^2/2})$，拒绝域变 $\{Z\ge z_\alpha\}$ | 【补】§6 |
| 期末 | 12 月 14 日 13:30–15:30；范围印作 L1–19；两张 A4 双面；可带计算器；带学生证 | 第 21 页 ⚠️ 日期 |

**三例 $k$ 的数值（考前对照用；讲义全讲没算过任何数）：**

| 检验 | $k$ 的公式 | $\alpha=0.05$ 的数 |
| --- | --- | --- |
| $\sigma^2$ 已知（$n=10$） | $\mathrm{e}^{-z_{\alpha/2}^2/2}$ | $0.1465$（与 $n$ 无关）；临界半宽 $1.96\sqrt{5/10}=1.386$ |
| 方差（$\mathrm{df}=5$，等尾修改版） | 无单一 $k$ | 等尾 $c_1=0.831$、$c_2=12.833$；精确 LRT $k^*=0.0729$、边界 $1.109/17.743$、两尾 $4.67\%/0.33\%$ |
| $\sigma^2$ 未知（$n=10$） | $[1+t_{0.025}^2(9)/9]^{-5}$ | $0.1053$（$t_{0.025}(9)=2.262$） |

**五个最常错的点：**

1. **$\chi^2$/$t$ 下标方向读反。** 本课记号是右尾面积：$\chi^2_{\alpha/2}$ 是大的右尾点、$\chi^2_{1-\alpha/2}$ 是小的左尾点（§7 的 CAUTION）。读反了拒绝域变成"中间拒绝"，整题报废。
2. **$H_0$ 下忘了对多余参数最大化。** 方差检验的 $\omega$ 里 $\mu$ 仍自由（$\hat\mu=\bar X$）；未知方差均值检验的 $\omega$ 里 $\sigma^2$ 仍自由（$\hat\sigma_0^2$ 取 MLE 形式）。漏掉这一步，$\Lambda$ 就不是讲义的形式，多余参数也消不掉（§0.3 的第一个分岔）。
3. **似然里用了 $S^2$（除以 $n-1$）。** 两处最大化都必须用 MLE 版 $\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$；换成 $S^2$ 公式形状全变（§7 的 CAUTION）。
4. **方差检验的拒绝域写成单尾。** $\Lambda(W)$ 单峰、峰在 $W=n$，两侧都低——方差太大**或**太小都拒绝，必须双尾（图 2）。
5. **$\Lambda$ 与 $\lambda$ 混用。** $\Lambda$ 是统计量（随机），$\lambda$ 是实现值（数）：概率语句 $\Pr(\Lambda\le k)$ 里写 $\Lambda$，代数据算判定时写 $\lambda$（§3）。

---

## 12. 本讲核心直觉（考前回顾用）

1. **LRT 是造检验的通用机器**：$\Lambda$ = $H_0$ 圈内最佳似然 ÷ 全空间最佳似然。它不发明新检验——本讲三例的答案全是老面孔，它把散装的检验装回同一台机器。
2. **$\Lambda\in[0,1]$，小才可疑**：$\Lambda=1$ 意味着 $H_0$ 没损失任何解释力；$\Lambda$ 小意味着"为了满足 $H_0$、解释力被压掉一大块"。方向单一，所以临界域只会是 $\{\Lambda\le k\}$。
3. **真正的技术活是"两处最大化"**：全空间最大化就是 MLE（白捡，第 2–3 讲）；圈内的最大化要把多余参数照样喂饱（$\hat\mu=\bar X$ 或 $\hat\sigma_0^2$ 取 MLE 形式）。喂饱之后，多余参数才会在 $\Lambda$ 里消失。
4. **$\Lambda\le k$ 只是中间站，终点永远是已知分布的尾事件**：三例分别落到 $z$、$\chi^2$、$t$；$k$ 本身从头到尾不需要算出来（除非题目专门问）。
5. **方差检验双尾的几何原因**：$\Lambda(W)$ 单峰、峰在 $W=n$（$\hat\sigma^2=\sigma_0^2$），两侧都低——"方差太大或太小都拒绝"在图 2(a) 上一眼可见。均值检验则是 $\Lambda$ 对 $\lvert\cdot\rvert$ 单调递减（图 3），拒绝域自动双尾。
6. **与 CI 的对偶在三个例子上全部成立**：$\mu_0$（或 $\sigma_0^2$）出区间 $\iff$ 拒绝。第 4–8 讲的"造区间"与本讲的"造检验"在正态情形是同一件事的两次印刷；等尾选择正是为了让方差检验与 $\chi^2$ 区间严格对偶。
7. **记号方向是最大的坑**：本课 $\chi^2_\alpha$、$t_\alpha$ 的下标是**右尾面积**。$c_1=\chi^2_{1-\alpha/2}$ 小、$c_2=\chi^2_{\alpha/2}$ 大；$t_{0.025}(9)=2.262$ 是上分位点。
8. **等尾边界不是严格 LRT**：精确 LRT 要求 $\Lambda(c_1)=\Lambda(c_2)=k$（单一 $k$），等尾分位点一般不满足（$\mathrm{df}=5$ 时 $0.0352$ vs $0.3212$）；等尾是约定俗成的轻微修改（教材原话 "modify this test slightly"），换来 $\chi^2$ 表可用与 CI 对偶。两个版本都是水平 $\alpha$ 的检验。
9. **考试范围（印刷）不含本讲**：但它是全课程检验部分的收口——$z$、$t$、$\chi^2$、$F$ 全是这台机器的产物（教材 p418 原话 "all six of the tests … are likelihood ratio tests"）。复习检验部分时，用 $\Lambda$ 把它们串一遍比逐个背公式省内存。

---

## 13. 中英术语对照

| 英文 | 中文 | 一句话 |
| --- | --- | --- |
| likelihood ratio statistic $\Lambda$ | 似然比统计量 | $L(\hat\theta_\omega)/L(\hat\theta_\Omega)$；随机变量，$0\le\Lambda\le1$ |
| realized value $\lambda$ | 实现值 | 观测数据代进 $\Lambda$ 后得到的数 |
| parameter space $\Omega$ | 参数空间 | 参数所有可能取值的集合（全集） |
| $\omega\subset\Omega$、$\omega^c$ | $H_0$ 子集与补集 | $H_0:\theta\in\omega$、$H_1:\theta\in\omega^c$ |
| simple hypothesis | 简单假设 | 把分布完全定死的假设（单点） |
| composite hypothesis | 复合假设 | 没把分布完全定死的假设（含多余参数或非单点） |
| nuisance parameter | 多余参数 | 不是检验对象、但碍事的参数（方差检验里的 $\mu$）；LRT 的处理是"在约束内照样取 MLE" |
| restricted MLE $\hat\theta_\omega$ | 受限极大似然估计 | $\omega$ 内的最大似然点（叫法是我起的，讲义只写 $\hat\theta_\omega$） |
| likelihood function | 似然函数 | 给定样本后参数的"解释力"函数 $L(\theta)$ |
| maximum likelihood estimator (MLE) | 极大似然估计 | 让似然最大的参数取值（第 2–3 讲） |
| critical region | 临界域 / 拒绝域 | 导致拒绝 $H_0$ 的样本点集合，本讲 $C=\{\Lambda\le k\}$ |
| significance level $\alpha$ | 显著性水平 | $H_0$ 真时错误拒绝的概率上限 |
| sufficient statistic | 充分统计量 | 教材 REMARK（p419）：LRT 只通过充分统计量依赖数据——本课不展开，记一句备查 |
| likelihood ratio test (LRT) | 似然比检验 | 本讲的通用造检验机器 |
| score test | 得分检验 | 另一台造检验的机器；Pearson $\chi^2$ 是它的产物（§9 的 NOTE） |

---

## 14. 附：本笔记相对讲义的补充与说明（诚实备注）

### 发现的课件问题

1. ⚠️ **第 21 页考试日期与封面矛盾。**
   - **位置**：讲义第 21 页（页脚 21/21）Final Exam Information。
   - **原文**："Date: December 14, 2025 (Sunday)"；同讲封面写 "December, 2026"。
   - **应为**：考试日期以 Registry 公布为准。按学期推断应为 2026 年 12 月 14 日（周一）13:30–15:30；讲义的 "(Sunday)" 与 2025-12-14 自洽（`datetime` 验证 2025-12-14=Sunday、2026-12-14=Monday），疑似沿用去年模板没改年份。
   - **影响**：⚠️ 唯一影响行动安排（记日历、排复习）的一条，故加 ⚠️。正文 §10 就近更正。
2. **第 6 页把显著性水平写成 $\alpha=\Pr(\Lambda\le k;\ \theta=\hat\theta_\omega)$。**
   - $\hat\theta_\omega$ 是统计量（$\omega$ 非单点时随机，如方差检验的 $(\bar X,\sigma_0^2)$），概率语句不能以随机量充当参数值；严格定义为 $\alpha=\sup_{\theta\in\omega}\Pr_\theta(\Lambda\le k)$。本讲三例 $H_0$ 下检验统计量的分布都不含未知参数，粗糙写法无实际伤害；教材 p415 的 Definition 8.7-2 没有这个式子。正文 §5 就近用 CAUTION 说明。
3. **第 14 页把等尾分位点直接接在"$\Lambda\le k\Rightarrow W\le c_1$ or $W\ge c_2$"之后。**
   - **原文**："where c1 and c2 are appropriate constants so as to achieve the desired significance level α. … We can set c1 = χ²1−α/2(n −1), c2 = χ²α/2(n −1)"。
   - **问题**：行文读起来像"等尾点就是 $\Lambda\le k$ 的精确边界"。教材 p419 明说精确边界 "do not place probability α/2 in each of the two regions"，等尾是 "most statisticians modify this test slightly"。**判据**：$\mathrm{df}=5$、$\alpha=0.05$ 时 $\Lambda(c_1)=0.0352\neq\Lambda(c_2)=0.3212$，等尾两点不在同一条 $\Lambda$ 水平线上；单一 $k$ 的精确 LRT 两尾为 $4.67\%/0.33\%$。
   - **影响**：不算计算错误——等尾检验确实水平 $\alpha$、且与第 5 讲 $\chi^2$ 区间精确对偶；但"这就是那个 $k$ 的拒绝域"的说法差一层。正文 §7 用 NOTE 展开并画进图 2。
4. **第 20 页 "$\sqrt{-2\ln\Lambda}=(\bar X-\mu_0)/(\sigma/\sqrt n)\sim N(0,1)$"**：左边非负，严格应写作 $\lvert Z\rvert$（或直接写 $-2\ln\Lambda=Z^2$）。教材 p416 处理同一处时明确用了 $\lvert\bar x-162\rvert$。取平方后无差别，影响为零，记一笔防较真。

### 我补充的内容（逐条指回正文）

| 编号 | 内容 | 位置 |
| --- | --- | --- |
| D1 | simple vs composite 术语定义、"$H_0$ 复合才是新困难"的读法 | §1 |
| D2 | LRT 与 Neyman–Pearson 的血缘（教材 p414 原话）+ 本课没讲过 §8.6 的空缺记录 | §1 NOTE |
| D3 | "$\hat\theta_\omega$=受限 MLE"的叫法；$\Lambda$ 的两种大白话读法 | §3 |
| D4 | $\Lambda\le1$ 的第二条论证（约束最优 ≤ 无约束最优） | §4 |
| D5 | 值域方向的读法（为什么临界域只会是 $\{\Lambda\le k\}$） | §4 |
| D6 | 造 LRT 的通用四步流程（讲义没总结成步骤） | §5 TIP |
| D7 | $\alpha$ 记号严格性的 CAUTION 与严格定义 | §5 CAUTION |
| D8 | 平方和分解 $\sum(X_i-\mu_0)^2=\sum(X_i-\bar X)^2+n(\bar X-\mu_0)^2$ 的一行推导 | §6 |
| D9 | 三例 $k$ 的显式式与数值（$0.1465$、$0.1053$）、$\lambda(163)=0.368$ 演示点 | §6、§8、图 1、图 3 |
| D10 | $-2\ln\Lambda=Z^2$ 的恒等读法 | §6 |
| D11 | 单侧备择的 LRT（$\Lambda=\min(1,\mathrm{e}^{-Z^2/2})$，拒绝域变 $\{Z\ge z_\alpha\}$） | §6 NOTE |
| D12 | 教材 8.7-1 做数并与书末官方答案对账 | §6 TIP |
| D13 | $\omega/\Omega$ 的几何读法（点、水平线、竖线） | §2 表 |
| D14 | $\chi^2_\alpha$ 上尾记号方向的 CAUTION | §7 CAUTION |
| D15 | 等尾是修改版：教材原话 + $\mathrm{df}=5$ 数值演示 + 精确 LRT 两尾 $4.67\%/0.33\%$ | §7 NOTE、图 2 |
| D16 | 方差检验与第 5 讲 $\chi^2$ 区间的对偶（含随机数据验证） | §7 补充 |
| D17 | 似然里必须用 $1/n$ 的 MLE 方差、不能用 $S^2$ 的 CAUTION | §7 CAUTION |
| D18 | $\hat\sigma_0^2$ 恒等式与平方和分解同型的读法 | §8 |
| D19 | 教材 8.7-5 做数（$T=2.1$、$p=0.069$） | §8 TIP |
| D20 | ANOVA $F$=LRT 的一行推导 + 200 组随机数据 $\operatorname{Spearman}(\Lambda,F)=-1.0$ | §9 NOTE |
| D21 | "most 不是 all"清单（Pearson $\chi^2$=score、$G^2$ 才是 LRT、Welch 是修改版、非参数无关） | §9 NOTE |
| D22 | 考试日期矛盾、范围不含本讲的提醒与 cheat sheet 建议 | §10 |
| D23 | §0.1 三检验总表、§0.2 接口表、§0.3 决策图、三遍阅读路线 | §0 |
| D24 | 速查表、$k$ 数值表、五个易错点、核心直觉 9 条、术语表 | §11–§13 |

**图片登记**：图 1–图 3 三张全部由我绘制（讲义 21 页没有任何统计图形——`get_images()` 逐页为 0，`get_drawings()` 是文本框与下划线；图 1 对应教材 Figure 8.7-1 的同款曲线，教材用 $n=5$，本图用 $n=10$ 并补了 $z$ 坐标面板与拒绝域阴影）。生成脚本 `_scripts/STA2002-L20_figs.py`，重跑即可复现。三张图的曲线、分位点、$k$ 值全部来自 `scipy.stats` 当场计算；图 2 的精确 LRT 边界与两尾概率由数值求根（`brentq`）算出，图内标注与 §7 正文数字一致。

### 数值核验

讲义全讲没有一个数值例（三个例子全是符号推导），没有"既有答案"可比对；下面交代本笔记新算的数为什么敢用：

- **$z$ 例**：$z_{0.025}=1.95996$（`scipy.stats.norm.ppf(0.975)`）；$k=\mathrm{e}^{-z_{\alpha/2}^2/2}=0.146500$；$n=10$ 临界半宽 $1.96\sqrt{5/10}=1.385904$；$\lambda(163)=\mathrm{e}^{-1}=0.367879$，与 $Z=1.414<1.96$ 判定一致（§6、图 1）。
- **$t$ 例**：$t_{0.025}(9)=2.262157$；$k=[1+t^2/9]^{-5}=0.105304$；反代 $(n-1)(k^{-2/n}-1)=5.117355=t^2$，往返精确一致（§8、图 3）。
- **等尾 vs 单一 $k$（$\mathrm{df}=5$、$\alpha=0.05$）**：$c_1=0.831212$、$c_2=12.832502$；$\Lambda(c_1)=0.035243\neq\Lambda(c_2)=0.321234$。`brentq` 解 $\Pr(\Lambda\le k)=0.05$ 得 $k^*=0.072879$，边界 $1.109204$ 与 $17.743444$，两尾概率 $4.67\%$ 与 $0.33\%$（§7、图 2）。
- **$\hat\sigma_0^2$ 恒等式**：随机样本（$n=12$、固定种子）验证 $\hat\sigma_0^2=\hat\sigma^2+(\bar x-\mu_0)^2$ 到机器精度（差 $8.9\times10^{-16}$）（§8）。
- **对偶验证**：同一样本 $W=40.43>c_2=21.92$，且 $\sigma_0^2=1$ 落在 $95\%$ 区间 $(1.844,\ 10.595)$ 之外——两种判定一致（§7 补充）。
- **ANOVA $F$=LRT**：恒等关系 $\Lambda^{-2/N}-1=\frac{(m-1)F}{N-m}$（代数可得）；200 组随机数据 $\operatorname{Spearman}(\Lambda,F)=-1.0$，完全单调（§9 NOTE）。
- **教材 8.7-1**：$Z=(161.1-162)/\sqrt{5/20}=-1.80$，$p=2\Phi(-1.80)=0.07186$——与书末官方答案 0.0718 一致；$\alpha=0.10$ 拒绝、$\alpha=0.05$ 不拒绝（§6 TIP）。
- **教材 8.7-5**：$T=2.1$，$p=2\Pr(t(8)\ge2.1)=0.0689$——教材答案用表内插 $0.05<p<0.10$，一致（§8 TIP）。
- **日期**：2025-12-14=Sunday、2026-12-14=Monday（`datetime` 验证）——问题 1 的判据。

### 与上一讲（第 19 讲）的对账

| 第 19 讲留下的线 | 本讲是否接上 |
| --- | --- |
| 第 19 讲 p17 Summary（无 forward pointer） | **未命中**。上一讲末页没预告本讲内容，§0.2 的衔接由我自己接 |
| 第 19 讲诚实备注遗留："对 $\alpha,\beta$ 的假设检验没做……检验要么留给下一讲，要么默认自学" | **部分命中**。本讲没做回归系数检验；但第 20 页说 most tests are LRT、教材 p419 点名 regression 也是 LRT——方法论上收了口，具体检验仍然缺（见"不够"第 5 条） |
| 第 19 讲的四个区间（枢轴量法） | **平行线**。本讲的 LRT 是第二台机器：在正态三例上两台机器给出完全相同的临界域/区间（对偶），讲义没有做这层连接，本笔记 §6–§8 逐一补上 |
| 第 6 讲笔记对账表遗留："方差的检验……维持原判（仍为空缺）" | **补上**（这条是第 6 讲的遗留、挂了四讲）：单样本方差检验在本讲首次交付 |

### 本讲的"够 / 不够"

**够（讲足了的部分）：**

- **三个例子每个都完整走完四步**：从 $\omega/\Omega$ 到两处最大化到 $\Lambda$ 到临界域，中间没有跳步；第 20 页把三例装回一张表。
- **定义—性质—临界域三页（第 4–6 页）干净利落**：$\Lambda\in[0,1]$ 两行证完；第 9 页那句 "The inequality Λ ≤ k can often be expressed in terms of a statistic whose distribution is known" 把机器的输出接口说透了。
- **第 2 页的两个承诺可查证**：ANOVA 统计量是 LRT（§9 验证为真）；Suggested reading 的 Ch 8.7 在教材目录核对存在（8.7\*，p414 起）。
- **例题与教材同源**：糖包例整段来自教材 Example 8.7-1，教材还有 Figure 8.7-1 与十余道习题可供练习。

**不够（按重要性排序）：**

1. **全讲没有一个数值例。** $k$ 是多少、拒绝域在具体数据上长什么样，全部没落地；"翻译成已知分布"停在符号层面。本笔记补了三例的 $k$（D9）与教材两道数值习题（D12、D19）。
2. **方差检验"等尾是修改版"没讲。** 教材 p419 有现成原话，讲义直接给等尾分位点；不点破的话，学生会以为等尾点就是那个 $k$ 的精确边界。§7 的 NOTE 与图 2 补了。
3. **单侧备择完全没出现。** LRT 机器照样能做单侧（$H_0$ 扩成单侧集合），教材练习 8.7-2/8.7-3/8.7-6/8.7-7 全是这一类。§6 的 NOTE 补了最短版本。
4. **大样本理论没提。** $-2\ln\Lambda$ 在 $H_0$ 下的渐近分布（Wilks 定理，渐近 $\chi^2$）才是 LRT 真正通用的原因——不依赖"恰好能化简成 $z/t/\chi^2$"。超出本课范围，教材 8.7\* 也没展开；记在这里当下一步。
5. **回归系数的检验（L18 p12 承诺的后一半、L19 又留了一次）依然没做。** 教材 p419 点名它属于 LRT 家族，补的话一行就够：$T=\hat\beta/\sqrt{S_R^2/S_{xx}}\sim t(n-2)$，临界域 $\lvert t\rvert\ge t_{\alpha/2}(n-2)$——第 19 讲 §6 的对偶里已经埋了这个数（$T=1.393$、$p=0.258$）。
6. **没有课堂练习题。** 教材 8.7-1 起的习题一道没选；本笔记选了 8.7-1、8.7-5 两道做成带答案练习（§6、§8），其余可自取。

**如果只做三件事，建议这三件：**

1. **默写 §0.1 的总表**：三个检验各自的 $\omega$、$\Lambda$、已知分布统计量、拒绝域。这张表就是第 20 页，也是本讲的全部。
2. **把例一（糖包）从 $\omega/\Omega$ 手推到 $\lvert\bar x-162\rvert\ge z_{\alpha/2}\sqrt{5/n}$**——三例里它最短，但 §5 TIP 的四步一步不少；推完它，例二、例三只是换零件（多余参数从"无"变成 $\mu$ 或 $\sigma^2$）。
3. **做教材 8.7-1 并对书末答案**（本笔记 §6 已给全过程），再自己算一遍 8.7-5 对 §8 的答案。如果还有余力，把例三的 $\Lambda=[1+T^2/(n-1)]^{-n/2}$ 自己从 $\hat\sigma_0^2=\hat\sigma^2+(\bar X-\mu_0)^2$ 推出来——这条链是三例里最长的一环。
