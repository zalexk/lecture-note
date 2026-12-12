---
title: Ch15 汇率、国际贸易与资本流动（Exchange Rates, International Trade, and Capital Flows）
---

# ECO2021 课堂笔记：第 15 章　汇率、国际贸易与资本流动（Exchange Rates, International Trade, and Capital Flows）

> 对应课件：Chapter 15（文件 `Ch15 Exchange Rates, International Trade, and Capital Flows.pdf`，Instructor: Jieshuang He），共 **93 页**，页脚编号 `1` … `93`，与本笔记的 p 号一一对应，无偏移
> **本讲有课堂手写批注**：PDF 里的 Ink 注释共 **约 100 条**（作者 Jieshuang），集中在 p.35、p.37、p.49–p.50、p.63、p.75、p.79–p.93，注释的文字层（content）**全部为空**——本笔记把批注密集的 14 页逐一按 150–400 dpi 渲染读图，提炼出手写的答案图、公式与分组标注，正文以【师批】就地标注，读图口径见第十七节备注 0
> 本讲的主线是一对"**价格与账本**"：前半章讲**价格**——汇率这个"货币之间的兑换价"短期由外汇市场供求决定（§三、§四）、长期由购买力平价决定（§九）；后半章讲**账本**——贸易差额与国际收支平衡表（§十、§十二），以及把两边扣在一起的恒等式 $\mathrm{NX} + \mathrm{KI} = 0$ 与 $\mathrm{S} + \mathrm{KI} = \mathrm{I}$（§十三）。制度上再用"固定 vs 浮动"把货币政策自主权这道选择题摆在台面上（§五、§六）

---

## 〇、本讲地图

本章的骨架是一份三分节目录：I. Nominal Exchange Rates、II. Long Run Real Exchange Rates、III. International Trade and Capital Flows（首次出现在课件 p.3，随后在 p.13、p.23、p.29、p.51、p.64 各重复一次，起分隔作用）。本笔记按这个骨架铺开，把三分节切成十五节正文，**页区间首尾相接、不重叠、不遗漏**。

| 本章小节 | 对应讲义页 | 这一节在回答什么问题 |
|---|---|---|
| 一、开场：全球经济互扣与一个问题 | p.1–p.6 | 为什么汇率值得单独一章；一个"日本央行卖中国国债→你的车贷"的钩子问题 |
| 二、名义汇率：定义、换算与升值贬值 | p.7–p.12 | 汇率怎么报、交叉汇率怎么算、什么叫升值/贬值 |
| 三、浮动汇率：外汇市场的供给与需求 | p.13–p.22 | 谁在买卖美元；两条曲线为什么一个正斜率一个负斜率；什么让它移动 |
| 四、货币政策与汇率 | p.23–p.28 | 紧缩怎样通过汇率这条国际通道传导；为什么浮动汇率让货币政策更有效 |
| 五、固定汇率：制度、权衡与 Latinia 案例 | p.29–p.40 | 官价守不住时政府有哪三个选项；为什么固定汇率会吃掉货币政策 |
| 六、三个真实世界的固定汇率故事 | p.41–p.48 | 阿根廷钉住十年再崩溃；欧元区交出货币主权；世界人口的汇率制度分布 |
| 七、练习：美元价值三情形 | p.49–p.50 | 三道概念检查（老师批注给出答案图） |
| 八、实际汇率：同一种货币下的比价 | p.51–p.55 | 名义汇率换成"实际购买力"之后还剩多少差距 |
| 九、一价定律与购买力平价 | p.56–p.63 | 长期汇率由什么钉住；巨无霸指数为什么能当" PPP 温度计" |
| 十、贸易差额与贸易的政治经济学 | p.64–p.67 | 贸易差额的定义；美国和谁的贸易是顺差 |
| 十一、国际资本流动 | p.68–p.74 | FDI 与 FPI；资本流入曲线为什么向上倾斜、风险怎么移动它 |
| 十二、国际收支平衡表 | p.75–p.79 | 经常账户、金融账户、资本账户各记什么；$\mathrm{NX}+\mathrm{KI}=0$ 怎么读 |
| 十三、开放经济的储蓄与投资 | p.80–p.85 | $\mathrm{S}+\mathrm{KI}=\mathrm{I}$ 从哪来；开放经济里财政政策的挤出为什么更大 |
| 十四、贸易逆差的真凶：低国民储蓄 | p.86–p.90 | 开场问题的答案；贸易逆差的三个"不是"与一个"是" |
| 十五、练习：净借入国四情形 | p.91–p.93 | 四道画图题（老师批注给出答案与四组结论） |
| 十六、速查表与易错点 | — | 四张表 + 十个坑 |
| 十七、附：诚实备注 | — | 批注读图口径、课件问题清单、复算与数据来源 |

**这份笔记的读法。** 括号里第一次出现的英文是术语的英文原名，中文是我给的译名，考试与作业以英文术语为准。本讲的公式密度比 Ch14 高：三个恒等式（$\mathrm{NX}+\mathrm{KI}=0$、$\mathrm{S}+\mathrm{KI}=\mathrm{I}$、$\mathrm{S}-\mathrm{I}=\mathrm{NX}$）贯穿后半章，第十六节的表三把它们串成一条推导链，建议先背链再回头读推导。

两个符号口径先立好（全章通用，§八会再次核对）：

- **$e$ = 每一单位本币能换到的外币数量**（p.11 的定义）。比如 $1 = ¥110$，则 $e = 110$（日元/美元）。$e$ 上升 = 本币**升值**，$e$ 下降 = 本币**贬值**。注意这不是"1 外币值多少本币"的报价方向，读数时先看分母。
- **凡"国内 vs 国外"都以美国为"国内"展开**（课件的叙事立场），例子里日本是"外国"。换成任何其他国家对，公式不变。

凡【师批】是老师手写批注的提炼，凡"**我的补充，非讲义内容**"是我补充的内容（不是讲义原文），第十七节逐条汇总。

---

---

## 一、开场：全球经济互扣与一个问题（p.1–p.6）

### 1.1 四条学习目标（p.2）

1. **Define** the nominal exchange rate and discuss the advantages and disadvantages of flexible versus fixed exchange rates（定义名义汇率，讨论浮动与固定汇率的优劣）
2. **Use** supply and demand to analyze how the nominal exchange rate is determined in the short run（用供求分析短期名义汇率的决定）
3. **Define** the real exchange rate, summarize the law of one price, and understand how purchasing power parity determines the long-run real exchange rate（定义实际汇率，概括一价定律，理解购买力平价如何决定长期实际汇率）
4. **Analyze** the factors that determine international capital flows to understand how domestic saving, the trade balance, and net capital inflows are related（分析国际资本流动的决定因素，理解国内储蓄、贸易差额与净资本流入的关系）

四条的**动词梯度**就是题型梯度：第 1 条概念题 + 政策讨论（§二、§五、§六）；第 2 条全章的画图主体（§三、§四、§七）；第 3 条公式推导与算例（§八、§九）；第 4 条恒等式推导 + 画图（§十一到§十五）——第 4 条是本章后半章的总纲，$S$、$\mathrm{NX}$、$\mathrm{KI}$ 三个量在这条里首次同框。

### 1.2 为什么值得单独一章（p.4）

> Since the mid 1980s, international trade has grown twice as fast as world GDP
> Innovations in transportation and communication can make events abroad an immediate issue worldwide

两条背景事实：1980 年代中期以来**国际贸易的增速是世界 GDP 增速的两倍**（贸易在 GDP 里的份额持续上升）；交通与通信的进步让外国事件**即时**传导到全球（2007–2008 年美国次贷危机靠抵押贷款证券的跨国贸易迅速变成世界性事件）。贸易份额越大，汇率波动的实感越强——这是本章工具的用武之地。

### 1.3 钩子问题：日银卖中国国债，与你的车贷何干（p.5）

> "The Bank of Japan, Japan's central bank, announces it will sell its large holdings of Chinese government bonds." What effect might these news have on the interest rate you pay on your car loan?

课件在开课第一页就抛出这个问题（卖债券 → 债券价格下跌 → 利率上升的链条，Ch9 口径），答案**留到 p.86** 才揭——中间隔着 80 页的汇率与资本流动。答案的关键词先预告在这里：**经济体是相互依存的**（economies are interdependent），一国的利率不完全由本国人的行动决定。读到 §十四时回来对一次账。

---

---

## 二、名义汇率：定义、换算与升值贬值（p.7–p.12）

### 2.1 名义汇率与汇率表（p.7）

**名义汇率（nominal exchange rate）**：两种货币互相兑换的比率（the rate at which two currencies can be traded for each other）。课件给出 2014 年 9 月 5 日的报价表（两列互为倒数）：

| 货币 | 外币/美元 | 美元/外币 |
|---|---|---|
| 英国（£） | 1.631 | 0.613 |
| 加拿大（加元） | 1.089 | 0.918 |
| 墨西哥（比索） | 13.068 | 0.077 |
| 日本（¥） | 104.940 | 0.010 |
| 中国（¥） | 6.140 | 0.163 |
| 欧盟（€） | 1.296 | 0.772 |

同一对货币有两种报价方向（"1 美元换多少外币"与"1 外币换多少美元"），**两列互为倒数**：$1/1.631 = 0.613$。读表先看列名，别把方向读反——这是本章第一个高频失分点。

### 2.2 交叉汇率：从两个报价推出第三个（p.8）

> Consider 3 currencies: \$, C\$, and £. One dollar buys £ 1.631 or C\$ 1.089.
> £ 1.631 = C\$ 1.089 → £ 1 = C\$ 0.668，or C\$ 1 = £ 1.498

**交叉汇率（cross rate）**：任两种货币的汇率可以从它们各自对美元的报价推出来——美元是"公共参照系"。推法是把两个等式连立：1 美元既值 £1.631 又值 C\$1.089，所以 £1.631 = C\$1.089，两边同除即得 £1 = C\$1.089/1.631 = C\$0.668，倒数方向 C\$1 = £1.631/1.089 = £1.498。**我的复算**：$1.089/1.631 = 0.6677$、$1.631/1.089 = 1.4977$，与课件四舍五入后的 0.668、1.498 一致，算例无误。

### 2.3 美元指数：对"一篮子货币"的平均值（p.9）

课件配了一张 1973–2019 年的美元对主要货币名义指数图（FRED 序列 DTWEXM，**我的重绘**见图 1；数据为真实日频序列）。它度量的是**美元对一篮子主要货币的加权平均值**（weighted average），不是对某一种货币的汇率，基期 1973 年 3 月 = 100。图 1 上有四个关键位置与真实数据核对过的读数：1985 年 2 月峰 **148.1**、2002 年 1 月小峰 **113.1**、2011 年 5 月谷 **68.0**（2008 年金融危机当期反而反弹——避险资金买美元）、2014–15 年回升至 **95** 附近。

![美元对主要货币名义指数1973至2019](img/ECO2021-L15-fig01-dollar-index-fred.png)

*图 1　美元对主要货币名义指数（1973 年 3 月 = 100），按课件 p.9 用 FRED DTWEXM 真实日频数据重绘（每 21 个交易日取样），阴影为 NBER 衰退期。四个标注为真实数据读数：1985 峰 148.1、2002 峰 113.1、2011 谷 68.0、2014–15 回升至 95 上下。注意 1980–85 的"美元大升值"与 2002–2011 的"美元长贬值"在 §四 会分别找到政策解释。（出自讲义 p.9）*

这张图会反复回来用：§四 用货币政策解释 1980s 初的升值与 2002–2005 的贬值，§三 的"强货币 ≠ 强经济"（p.22）也用它举反例。

### 2.4 升值与贬值：两个方向的命名（p.10–p.11）

> Appreciation (or "strengthening") is an increase in the value of a currency relative to other currencies
> Depreciation (or "weakening") is a decrease in the value of a currency relative to other currencies

**升值（appreciation / strengthening）**：一种货币对其他货币的价值**上升**；**贬值（depreciation / weakening）**：价值**下降**。课件的例子刻意用了两种报价方向各一次，正好用来检验方向感：美元从 $1 = £0.5$ 到 $1 = £0.6$——1 美元换到的英镑变多，**升值**；加元从 C$1 = ¥96 到 C$1 = ¥95——1 加元换到的日元变少，**贬值**。

形式化定义（p.11）：$e$ = 每一单位本国货币能买到的外币数量（the number of units of foreign currency that each unit of domestic currency will buy）。于是判据只有一行：**$e$ 上升 = 本币升值；$e$ 下降 = 本币贬值**。全章所有"升值/贬值"的判断最后都回到这一行。

### 2.5 两种汇率制度（p.12）

**外汇市场（foreign exchange market）**：各国货币互相交易的市场（少数例外，汇率基本由供求决定）。汇率如何决定，分两种制度：

- **浮动汇率（flexible exchange rate）**：不由官方固定，随外汇市场上对该货币的供求浮动；
- **固定汇率（fixed exchange rate）**：由政府政策设定——可以独立设定，也可以与一批政府协议设定，钉住的对象可以是美元、欧元，甚至黄金。

这两个词是 §五、§六 的主角。一句预告（p.30 补充的事实）：大多数大型工业国用浮动，小型与发展中经济体常选固定——为什么小国反而爱固定，§5.2 有答案。

---

---

## 三、浮动汇率：外汇市场的供给与需求（p.13–p.22）

### 3.1 谁在供给、谁在需求美元（p.14）

> Dollars are demanded by foreigners who seek to purchase U.S. goods or financial assets
> Dollars are supplied by U.S. residents who need foreign currency to buy foreign goods or financial assets
> Not the same as the money supply set by the Fed

外汇市场上（以美元为标的）：

- **需求美元**的：想买**美国商品或美国金融资产**的外国人（Japanese consumers 想买美国货、外国投资者想买美股美债，都得先弄到美元）；
- **供给美元**的：需要外币去买**外国商品或外国金融资产**的美国人（美国人买日本货，先卖美元换日元）。

课件特意加粗了一行：**这里的"美元供给"不是美联储设定的货币供给（money supply）**——前者是外汇市场上"愿意把美元换出去的流量"，后者是银行体系里的货币存量（Ch9 口径）。两个"供给"同词不同物，是本章最容易与前面章节打架的概念。

### 3.2 两条曲线为什么这样斜（p.15–p.16）

> Supply curve has a positive slope. When $1 = ¥100, a ¥5,000 item costs $50; if $1 = ¥200, that same ¥5,000 item costs $25.
> Demand curve has a negative slope. When $1 = ¥100, a $30 item costs ¥3,000; if $1 = ¥200, that same $30 item costs ¥6,000.

两条曲线的斜率都来自**同一个机制：汇率变了，外国货的美元价跟着变**，只是视角相反。

**供给（正斜率）**：$e$ 越大（1 美元换越多日元），日本货的美元价越低——¥5,000 的商品在 $e=100$ 时要 $50，在 $e=200$ 时只要 $25。日本货变便宜 → 美国人买得更多 → 需要换出去的美元更多 → **美元供给量增加**。所以供给曲线向上：汇率越高，供给量越大。

**需求（负斜率）**：反过来，$e$ 越大，美国货的日元价越高——\$30 的商品在 $e=100$ 时要 ¥3,000，在 $e=200$ 时要 ¥6,000。美国货变贵 → 日本人买得更少 → 需要买入的美元更少 → **美元需求量减少**。所以需求曲线向下。

两条算例表（**我的整理**，两页合并）：

| 汇率 | ¥5,000 日本货的美元价 | \$30 美国货的日元价 |
|---|---|---|
| $1 = ¥100（$e=100$） | $50 | ¥3,000 |
| $1 = ¥200（$e=200$） | $25 | ¥6,000 |

### 3.3 均衡（p.17）

![外汇市场均衡供需图](img/ECO2021-L15-fig02-market-for-dollars.png)

*图 2　美元市场（Market for Dollars）的均衡：纵轴是日元/美元汇率 $e$，横轴是美元交易量。需求 D 向下、供给 S 向上，交点定均衡汇率 $e^{*}$ 与均衡量 $Q^{*}$。$e^{*}$ 上升即美元升值，下降即贬值。（按 p.17 重绘）*

均衡的含义：**使美元供给量与需求量相等的汇率**就是市场均衡汇率。这不是教材修辞——下一节的全部"移动分析"都以图 2 为底图。

### 3.4 什么在移动这两条线（p.18–p.20）

移动因子三个一组，供给与需求各一组，**结构完全对称**（**我的整理**对照表）：

| 因子 | 供给曲线（美国人卖美元） | 需求曲线（外国人买美元） | 课件位置 |
|---|---|---|---|
| 对**外国商品**（日）的偏好 | 偏好↑ → 供给↑（右移） | — | p.18 |
| 对**本国商品**（美）的偏好 | — | 偏好↑ → 需求↑（右移） | p.20 |
| 本国实际 GDP（美国） | GDP↑ → 买进口↑ → 供给↑ | — | p.18 |
| 外国实际 GDP（日本） | — | GDP↑ → 买美国货↑ → 需求↑ | p.20 |
| **外国资产**实际利率（日） | 日利率↑ → 美国人买日资产↑ → 供给↑ | 日利率↑ → 外国人留在本国资产 → 需求↓ | p.18、p.20 |
| **本国资产**实际利率（美） | 美利率↓ → 美国人买外资产↑ → 供给↑ | 美利率↑ → 外国人买美资产↑ → 需求↑ | p.18、p.20 |

注意利率这一行的**对称性**：美国实际利率上升会**同时**让需求右移（外国人想买美资产）与供给左移（美国人不想卖美元）——§四 的"双移"正是从这里来的。

### 3.5 两次移动演示（p.19–p.21）

![供给右移导致美元贬值](img/ECO2021-L15-fig03-supply-shift-depreciation.png)

*图 3　偏好移动供给：美国消费者迷上日本新游戏机（对日商品偏好↑），美元供给 S 右移到 S'，均衡从 E 移到 F——美元贬值到 $e^{*'} < e^{*}$，交易量增至 $Q^{*'}$。（按 p.19 重绘）*

![需求右移导致美元升值](img/ECO2021-L15-fig04-demand-shift-appreciation.png)

*图 4　偏好移动需求：日本消费者迷上美国新游戏（对美国商品偏好↑），美元需求 D 右移到 D'，均衡从 E 移到 F——美元升值到 $e^{*'} > e^{*}$，交易量增至 $Q^{*'}$。（按 p.21 重绘）*

两张图合起来记一句话（**我的整理**）：**谁想买对方的东西，谁的货币就贬值**——想买日本货的美国人多卖美元（美元贬），想买美国货的日本人多买美元（美元升）。对称地，**谁家的资产利息高，谁家的货币就升值**（§四 展开）。

### 3.6 强货币 ≠ 强经济（p.22）

> A strong currency is unrelated to a strong economy. Dollar was strong in 1973, a time of recession. The dollar was weak in 2007 but the domestic economy was strong.
> Strong currencies reduce net exports.

反直觉的第一课：**币值强不等于经济强**。反例直接来自图 1 的数据：1973 年美元处于高位，美国却在衰退；2007 年美元疲弱，美国经济反而强劲。"强货币"只说明**该货币对其他货币的价值高**，它的实际后果是对出口不利——强美元让美国货在世界上变贵、日本货显得便宜，**净出口（NX）下降**，美国产业的销售与利润受损。这条为 §十四 的"贸易逆差怪谁"埋下伏笔：汇率强弱是价格信号，不是国力评分。

---

---

## 四、货币政策与汇率（p.23–p.28）

### 4.1 紧缩的双移（p.24–p.25）

> Tighter U.S. monetary policy leads to a higher real interest rate. Higher interest rates make U.S. assets more attractive than foreign assets.
> Demand for the dollar increases by foreigners — Demand curve shifts to the right. Supply of dollars by U.S. decreases — Supply curve shifts to the left. Dollar appreciates.

美联储紧缩 → 美国实际利率上升 → 美国资产更有吸引力。这一件事在图 2 的底图上打出**两拳**：外国人多买美资产 → **需求右移**；美国人不想把美元换成外币 → **供给左移**。两拳同向，都推高 $e$——**美元升值**。

![紧缩货币的双移使美元升值](img/ECO2021-L15-fig05-tight-money-two-shifts.png)

*图 5　紧缩货币的双移（按 p.25 重绘）：D 右移到 D'（外国人买美资产）、S 左移到 S'（美国人惜售美元），均衡从 E 到 F，$e^{*'} > e^{*}$。唯一不确定的是交易量：$Q^{*}$ 与 $Q^{*'}$ 谁大，取决于两个位移的相对大小与两条曲线的斜率——这是 p.25 明写的模糊点，画图题里要写出来。（出自讲义 p.25）*

### 4.2 两条传导链：货币政策为什么在开放经济更有效（p.26–p.27）

> Monetary policy is more effective in an open economy with flexible exchange rates

紧缩的完整后果是**两条链并联**（p.26，箭头为课件原文）：

- **国内链**：$r \uparrow$ → $C, I^p \downarrow$ → $PAE \downarrow$ → $Y \downarrow$（Ch11–Ch13 的老通道）；
- **国际链（本章新增）**：$r \uparrow$ → $e^{*} \uparrow$ → $\mathrm{NX} \downarrow$ → $PAE \downarrow$ → $Y \downarrow$。

两条链**同向叠加**：紧缩不仅压低国内消费与投资，还通过升值压低净出口——所以**浮动汇率放大了货币政策的效力**。英格兰银行的传导机制图（p.27）把这套逻辑画成全景（图 6）：政策利率一路分四条通道（市场利率、资产价格、预期与信心、汇率），前三条走"国内总需求"，汇率一条**同时**走"净出口"与"进口价格"两个入口，最后汇入通胀。

![英格兰银行货币政策传导机制图](img/ECO2021-L15-fig06-transmission-bank-of-england.png)

*图 6　货币政策传导机制全景（按 p.27 重绘，原图来源：The Bank of England）：政策利率 → 四条并列通道；汇率通道（橙色框）有两条支线——净出口与进口价格，这是开放经济独有的路径。对照 p.26 的两条链：这张图把"国内链"拆成三条通道，把"国际链"画成汇率框的两个出口。（按 p.27 重绘）*

### 4.3 历史对账：两次大变动（p.28）

> Dollar appreciation in the early 1980s: Real interest rate rose from negative values in 1979 and 1980 to over 5% in 1983 and 1984.
> Dollar depreciation 2002–2005: U.S. economy grew faster than its trading partners' economies; Fed funds rate went from 6% in 2001 to 1% in 2003.

课件用图 1 的两个区段做对账：**1980s 初美元大升值**——沃尔克反通胀（Ch14 §六）把美国实际利率从 1979–80 的负值推到 1983–84 的 5% 以上，按 §4.1 的双移逻辑美元该升值，图 1 的 1980–85 段（100 → 148）兑现；**2002–2005 美元贬值**——两个原因叠加：美国增速快于贸易伙伴（加、墨、日）→ 进口需求涨 → 供给右移；联邦基金利率从 2001 年的 6% 降到 2003 年的 1% → 美资产吸引力降 → 需求左移。结论一句（p.28 原话的归纳）：**货币政策是近年美元汇率变动的主因**。

---

---

## 五、固定汇率：制度、权衡与 Latinia 案例（p.29–p.40）

### 5.1 制度简史与两边的好处（p.30–p.33）

> Most large industrial countries use a flexible (floating) exchange rate. Small and developing countries may use a fixed exchange rate.
> Gold standard until the 1930s. The Bretton Woods system from 1944 to early 1970s.

**固定汇率体系（fixed exchange rate system）**：一批国家同意让它们货币之间的汇率保持固定的制度。历史上的两次实践：**金本位**（gold standard，至 1930s）与**布雷顿森林体系（Bretton Woods system，1944–1970s 初）**——后者终因"汇率守不住"被放弃。分布事实：大型工业国几乎都浮动，小型/发展中经济体常固定。

**为什么小国爱固定**（p.31）：可预测性与稳定性（foreign transactions 的确定性），企业规划更容易——从外国银行借款的企业不必再承受汇率波动带来的意外损失。**浮动的好处**同页对举：浮动汇率强化货币政策对（国内）稳定的效力——§4.2 的两条链只在浮动制下畅通。

但固定不是铁板一块（p.32）：突发的大幅变动随时可能；长期预测在两种制度下都难；最要命的是——**固定汇率迫使央行二选一：保卫币值，还是稳定经济**。这一句是 p.39–p.40 的预告。

两个制度词汇（p.33）：政府按市场情况**主动**调整官方价值时——官方价值**下调**叫 **devaluation（法定贬值）**，**上调**叫 **revaluation（法定升值）**。注意它们是"官方动作"，与市场制的 depreciation/appreciation（市场结果）成对区分——考试常见的名词辨析。

### 5.2 Latinia：一个高估的比索（p.34–p.35）

虚构国家 **Latinia** 把比索钉在 $0.125 = 1$ peso（即 8 pesos = \$1）。外汇市场照常运作：比索的供给来自买美国商品与资产的拉提尼亚人，需求来自想买拉丁尼亚商品与资产的美国人——**供求决定的均衡价可以等于、也可以不等于官价**。

![比索高估与无谓损失](img/ECO2021-L15-fig07-overvalued-peso-dwl.png)

*图 7　高估的汇率（按 p.35 重绘，含【师批】的 DWL 三角）：官价线 $0.125 高于均衡价 $0.100，官价下供给量 $Q_B$ 大于需求量 $Q_A$，超额供给 $Q_B - Q_A$ 每天都在堆积——比索高估（overvalued：官价 > 均衡价）；若官价低于均衡价则叫低估（undervalued）。【师批】老师在官价线与两条曲线围成的三角里写了 "DWL"：把价格人为钉在均衡之上，交易量被压到 $Q_A$，$Q_A$ 到 $Q_B$ 之间本可发生的互利交易没有发生——这就是无谓损失（deadweight loss），与价格上限分析（微观口径）同构。（按 p.35 重绘）*

**overvalued（高估）**：货币的官定价值**高于**均衡价值（p.35 黑体定义）。图 7 的拉丁尼亚比索就是典型：官方说 1 比索值 $0.125，市场只肯出 $0.100。

### 5.3 政府的三个短期选项（p.36–p.37）

> 1. Devalue the currency to \$0.10 = 1 peso — Devaluation is reluctantly used with fixed exchange rates; defeats the idea of fixed exchange rates
> 2. Impose trade barriers to reduce the supply of pesos — Limits the efficient functioning of markets
> 3. Direct central bank to sell dollars to buy pesos — if it holds enough foreign currency reserves

官价下每天多出 $Q_B - Q_A$ 的超额供给，政府三条路（每条都有代价，课件原话已给判词）：

1. **认赔贬值**：把官价调到 \$0.10——但 devaluation "不情愿被使用"，因为它**破坏了固定汇率制的本意**（固定的承诺本身失效）；
2. **压制供给**：设贸易壁垒限制进口、禁止买外国资产——供给是少了，但"限制了市场的有效运转"；
3. **动用储备**：央行**卖出美元、买入比索**，把超额供给 $Q_B - Q_A$ 每次照单全收。央行手里的外币存量叫**国际储备（international reserves）**。

第三条路的时间轴（p.37）：**每期都买 $Q_B - Q_A$，储备逐期下降——比索的官价"守得住但越来越贵"**。这是一个倒计时：储备烧完之日，就是官价守不住之时。

### 5.4 紧缩可以"治好"高估——但代价是货币政策（p.38–p.39）

> Tightening the money supply can eliminate the overvalued currency: Tighter money increases real interest rates, Demand for the peso increases and supply of pesos decrease, New equilibrium is at F — Equilibrium exchange rate is at the official value.

![紧缩货币使新均衡回到官价](img/ECO2021-L15-fig08-tight-money-fixes-overvaluation.png)

*图 8　紧缩消除高估（按 p.38 重绘）：紧缩 → 实际利率升 → 外国人多要比索（D 右移到 D'）、拉丁尼亚人少卖比索（S 左移到 S'），新均衡 F 恰好落在官价线上——高估消失。代价见正文。（按 p.38 重绘）*

市场手段也能消除高估：紧缩货币让均衡价**上浮到官价**（图 8 的 F 点），不再需要每天烧储备。但 p.39 立刻把账单翻给你看：

> Monetary policy is no longer available for stabilizing the domestic economy.

**货币政策被钉死在"维持官价"上，不能再用于稳定国内经济。**矛盾在两个方向同时出现：若经济恰好有**衰退缺口**——治衰退要**降息**，而治高估要**加息**，同一个工具被两个目标往反方向拽。"限制货币政策作为稳定工具，是反对固定汇率最有力的论据"（p.39 原话）。

### 5.5 宽松的自我反转（p.40）

![固定汇率下宽松货币被反转](img/ECO2021-L15-fig09-loose-money-under-peg.png)

*图 9　固定汇率下宽松的自我反转（按 p.40 重绘）：衰退中央行宽松 → D 左移、S 右移 → 市场均衡跌破官价（F 点）→ 央行必须按官价买回超额供给（每次买 A'B' 段）→ 外汇储备下降、买汇投放的本国货币收缩——**宽松政策被它自己的后果抵消**。（按 p.40 重绘）*

把 p.39 的两难动态化：衰退国若执意宽松，图 9 的链条会**自动撤销**这次宽松——央行买比索护价的过程就是回收本币的过程。固定汇率下，货币政策名义上还在，实际上已被官价锁定。这一页是 §六阿根廷故事的理论引擎。

---

---

## 六、三个真实世界的固定汇率故事（p.41–p.48）

### 6.1 阿根廷：钉住治通胀，十年而崩（p.41–p.44）

> Argentina fought hyperinflation by valuing its peso on par with the dollar — Inflation quickly decreased and stayed stable for more than 10 years — Fixed exchange system broke down because unsound domestic policies created fears that Argentina would default on international loans.

**阿根廷把比索按 1:1 钉住美元来对抗恶性通胀**（【补】这套 1991 年的制度叫**可兑换计划（Convertibility Plan）**，课件未给计划名）：通胀确实迅速降下来并稳定了十年以上（图 10 右面板 1991–2001 段），但汇率钉住只是"锚"，锚链的另一头是财政纪律——国内政策失当让市场开始怀疑阿根廷会对外违约，钉住随之崩溃。

![阿根廷双面板对数汇率与通胀](img/ECO2021-L15-fig10-argentina-peg-two-panels.png)

*图 10　阿根廷 1991–2001 钉住的两张脸（按 p.42–p.43 重绘；**两面板均为按课件形状的读图近似，非逐点数据**）。左：名义汇率指数（1960=1，对数轴）——1975–1990 爆炸性贬值（恶性通胀期），1991–2001 水平直线（1:1 钉住十年），2002 崩溃后重启贬值；1990→1991 的竖直虚线是货币改值造成的口径跳变，不是市场行为。右：CPI 通胀率（%/年，纵轴按课件截断在 100）——1975–1990 长期顶格（恶性通胀出图），1991 骤降并在 1994 年后贴住零线，2002 回升，2019 年再次顶格。课件的深色高亮段（1989–1993）标的就是"从顶格到贴零"的骤降。（按 p.42–p.43 重绘）*

读图要点（**我的整理**）：两张图共用同一条时间轴，钉住十年的定义性特征是**图 10 左面板的水平段与右面板的贴零段一一对齐**——汇率钉住与通胀锚定是同一件事的两面。课件标题写 "Inflation and the Nominal Exchange Rate in Argentina: 1991–2001"，指的正是这段对齐期。

![阿根廷钉住崩溃流程图](img/ECO2021-L15-fig11-argentina-collapse-flow.png)

*图 11　钉住制怎么走向崩溃（按 p.44 重绘）：钉住同时带来两个约束——比索创造受限（货币融资受限，虚线：限制财政融资）与无法贬值（钉住存续期间）；一旦放弃钉住，美元债务的比索成本上跳。底部链条：衰退（1998–2001）→ 财政紧张（税收↓、债务+利息高）→ 资金缺口（贷款人撤资、援助不足）→ 违约/暂停偿付（2001 年 12 月）。（按 p.44 重绘）*

图 11 把"钉住如何从药变成病"画成一条因果链：钉住本身**限制了货币创造**（不能再印钞救财政）与**排除了贬值选项**（出口无法靠贬值自救，衰退更难走出）；两头的约束在衰退期同时收紧财政，最终违约。课件正文（p.41）只给了一句 "unsound domestic policies"，图 11 的链条是把那句话展开（【补】此页为课件配的概念总结图，正文未逐条讲述）。

### 6.2 欧元：把固定汇率推到极致（p.45–p.47）

> European Common Market was formed in 1957. European Union was created by the Maastricht Treaty in 1991. Euro currency was phased in and local currency phased out in 20 member countries (by 2024).

欧洲走的是比固定汇率更远的路——**直接取消汇率**：1957 年欧洲共同市场（自由贸易）；1970s 建立固定汇率体系、1992 年放弃；1991 年《马斯特里赫特条约》创立欧盟并约定走向共同货币；欧元先作为记账单位引入，**至 2024 年已在 20 个成员国流通**（本地货币退出）。

代价（p.47）：单一货币 = **共同货币政策**——欧洲央行（ECB）成为欧元区央行，各成员国**交出货币主权**。各国经济状况不同而央行无法分别应对：2010s 初德国通胀偏高，希腊、爱尔兰、葡萄牙、西班牙则深陷政府预算赤字引发的金融危机——同一个利率，治不了两种病。这正是 §5.4 "货币政策被汇率制度吃掉"的欧盟版：固定汇率让货币政策失自主，单一货币把失自主写进宪法。

### 6.3 世界全景：谁有货币政策自主权（p.48）

![世界汇率制度人口份额饼图](img/ECO2021-L15-fig12-regime-pie.png)

*图 12　按汇率制度划分的世界人口份额（IMF 分类，2017–2022；数值为课件标注：浮动 37%、爬行+管理浮动 32%、自由浮动 12%、其他固定 12%、欧元区 4%、美元化或欧元化 3%）。从 12 点钟方向顺时针起画的是欧元区与美元化/欧元化两块——合计约 7% 的世界人口生活在"没有本国独立货币政策"的制度下（欧元区共用 ECB；美元化/欧元化国家干脆没有自己的货币）。（按 p.48 重绘）*

这张饼图给 §五 的理论画了人口分布的注脚：**12% + 37% = 49% 的人口生活在浮动制下**（自由浮动 + 浮动），固定系（其他固定 + 爬行管理 + 欧元区 + 美元化）合计约 51%——"大型工业国浮动、小国常固定"（p.30）在人口口径下大致对半。

---

---

## 七、练习：美元价值三情形（p.49–p.50）

> How would each of the following be likely to affect the value of the dollar, all else being equal?
> a. European computer firms switch from U.S.-produced software to software produced in India, Israel, and other nations.
> b. U.S. stocks are perceived as having become much riskier financial investments.
> c. As East Asian economies grow, international financial investors become aware of many new high-return investment opportunities in the region.

课件此页没有印答案，**【师批】老师在手写批注里把三问全部答了**（手绘供需图 + 结论），本节把批注提炼成文字。全部用图 2 的底图分析。

**（a）欧洲买家转向印度/以色列软件**：美国的"服务出口"被替代 → 外国人对美国商品的需求下降 → **D 左移** → $e$ 下降，**美元贬值**。【师批】手写图：D 移到虚线 D'，标注 "e ↓"。

**（b）美股被认为风险大增**：两拳同时打——外国投资者减持美资产 → **D 左移**；美国投资者转买外国资产 → **S 右移**。两移都压低 $e$ → **美元贬值**（交易量变化不定）。【师批】手写图：D' 与 S' 双虚线，标注 "e ↓"。

**（c）东亚高回报机会浮现**：国际投资者转投东亚资产 → 美国人多卖美元买外币（**S 右移**），外国人对美资产需求也降（**D 左移**）。【师批】老师在 c 旁直接写了 **"Same as (b)"**——结论同为 **e ↓**。

![练习答案三面板](img/ECO2021-L15-fig13-practice-exrate-shifts.png)

*图 13　三问的答案图（按【师批】p.49–p.50 手绘重绘）：（a）D 左移 → $e\downarrow$；（b）D 左移 + S 右移 → $e\downarrow$；（c）与（b）相同（老师的原话是 "Same as (b)"）。灰色点是原均衡，黑色点是移动后的市场均衡方向。三问的共同答案：美元贬值。*

答题模板（**我的整理**）：这类题只答"升/贬"不给满分，要走三步——① 判断冲击落在**哪一侧**（美国人 → S；外国人 → D）；② 曲线往**哪边**移（多买美元 → D 右移；多卖美元 → S 右移）；③ 用图 2 读出新均衡的 $e$ 方向。资产类冲击常同时打两侧（如 b、c），商品类冲击一般只动一侧（如 a）。

---

---

## 八、实际汇率：同一种货币下的比价（p.51–p.55）

### 8.1 从一道算例开始（p.52）

> US computer costs $2,400. Japanese computer costs ¥242,000. $1 = ¥110.
> The Japanese computer costs ¥242,000 / (¥110/$1) or $2,200. The Japanese computer is cheaper.
> The relative price of the U.S. computer to the Japanese computer is $2,400 / $2,200 = 1.09.

买电脑要"比价"，但两台机器标的是两种货币——先把外币价**换算成本币价**再比：日本电脑的美元价 = $242{,}000 / 110 = \$2{,}200$。相对价格 = $2400/2200 = 1.09$：**美国电脑贵 9%**。注意换算方向：外币价**除以** $e$（$e$ = 每美元换的外币数）得到美元价——分母是汇率方向，读错了结果会差 $e^2$ 倍。

### 8.2 实际汇率的定义（p.53–p.54）

> The real exchange rate is the price of the average domestic good relative to the price of the average foreign good when prices are expressed in a common currency.

**实际汇率（real exchange rate）**：把两国价格换成**同一种货币**后，本国商品相对外国商品的价格。短期的前提是各国价格 $P$、$P_f$ 固定（§八的短期口径），长期放开（§九）。公式（p.54）：

$$\text{实际汇率} = \frac{P}{P_f / e} = \frac{P \cdot e}{P_f}$$

逐符号解释：$P$ 是**本国**价格水平（美元计），$P_f$ 是**外国**价格水平（外币计），$e$ 是名义汇率（每美元换的外币数）。$P_f/e$ 把外国价翻译成美元价，分子分母同单位，商是纯数（无量纲）。用 p.52 的数字验算：$2400 \times 110 / 242{,}000 = 1.09$，与算例一致——**实际汇率 1.09 的含义就是"美国电脑贵 9%"**。

### 8.3 实际汇率与净出口（p.55）

> If the real exchange rate is high, domestic goods are expensive relative to foreign goods. Net exports will tend to be low when the real exchange rate is high.

两个结论：**实际汇率高 → 本国商品贵 → NX 低**（出口难、进口易）；**$P$、$P_f$ 不变时 $e$ 上升 → 实际汇率上升**（名义贬值与实际贬值的区分在长期会失效，见 §九）。这两句把 §三 的短期分析（$e$ 动 → NX 动）与后半章的恒等式（NX 进 $\mathrm{S}+\mathrm{KI}=\mathrm{I}$）接了起来。

---

---

## 九、一价定律与购买力平价（p.56–p.63）

### 9.1 一价定律：套利怎么抹平差价（p.56）

> The law of one price states that if transportation costs are relatively small, the price of an internationally traded commodity must be the same in all locations.

**一价定律（law of one price）**：运输成本足够低时，同一种国际贸易品的**价格在所有地点必须相同**。机制是套利（arbitrage）：若悉尼小麦只有孟买一半价——人们在悉尼买（需求↑、价↑）、往孟买卖（供给↑、价↓）——套利持续到两地同价为止。课件由它引出一句"一价定律**蕴含**长期实际汇率 prevail"——按 p.57 的展开，它的严格含义是：可贸易品的实际汇率趋于 1（详见 9.2 的张力备注）。

### 9.2 购买力平价：长期汇率的锚（p.57–p.59）

> Purchasing power parity is the theory that nominal exchange rates are determined as necessary for the law of one price to hold. Implies that the real exchange rate = 1.
> $e \times P = P_f$，solve for $e$: $e = P_f / P$

**购买力平价（purchasing power parity, PPP）**：名义汇率恰好使一价定律成立的理论。PPP 下实际汇率 = 1（两国的"平均一篮子货"同价），汇率公式：

$$e = \frac{P_f}{P}$$

（口径核对：$e$ = 每美元换的外币数，$P$ = 美国价、$P_f$ = 外国价，$e \cdot P$ 把"一美元的美国商品"翻译成外币价 $P_f$——与 §八 的实际汇率公式 $P e / P_f$ 完全同口径，两个公式互为反函数。）

两个推论（p.58，全部用 $e = P_f/P$ 读出来）：

- **外国通胀更高**（$P_f$ 涨得比 $P$ 快）→ $e$ 上升 → **美元升值**；
- **美国通胀更高**（$P$ 涨得比 $P_f$ 快）→ $e$ 下降 → **美元贬值**。

一句话记：**长期里，通胀更高的货币贬值**（高通胀国的购买力掉得快，其货币的"含货量"缩水）。谷物算例（p.59）：一蒲式耳谷物悉尼 A\$5、孟买 Rs150 → PPP 隐含汇率 A\$1 = Rs30；印度通胀后孟买价涨到 Rs300 → A\$1 = Rs60——**澳元升值一倍，恰是印度通胀一倍的结果**。

南美的长期证据（p.60）：横轴 1995–2004 平均通胀、纵轴同期年均贬值，45° 线是"贬值 = 通胀差"的点（即实际汇率不变的点）——**贴着 45° 线的国家（阿根廷、玻利维亚、秘鲁、智利、乌拉圭、哥伦比亚、巴拉圭、巴西）支持 PPP**；厄瓜多尔、委内瑞拉明显偏离（贬值远小于通胀差 = 实际升值）。阿根廷在原点：0 通胀 + 0 贬值，正是钉住制下的极端"命中"。

![南美九国通胀与贬值散点](img/ECO2021-L15-fig14-ppp-scatter-south-america.png)

*图 14　南美九国：1995–2004 平均通胀与年均汇率贬值（按 p.60 重绘；坐标为读图近似）。虚线 45° 线 = 贬值率等于通胀差的点集；贴线的国家支持 PPP 的长期含义，厄瓜多尔与委内瑞拉显著偏离（货币实际升值），阿根廷在原点附近（钉住 + 零通胀）。（出自讲义 p.60）*

### 9.3 PPP 的极限：为什么现实对不齐（p.61–p.62）

- **短期不成立**：价格黏性（§八 的短期口径），汇率先行、价格慢动；
- **长期也有四条折扣**：① **非贸易品**（non-traded goods）——理发市场是纯本地的，无法套利，非贸易品份额越大 PPP 越不准；② **非标准化商品**——同一产品各国口味不同、价格本可不同；③ **贸易壁垒**——**关税（tariff）**：政府对进口征的税；**配额（quota）**：政府对进口数量设的限额。壁垒制造价差且套利无法抹平。

### 9.4 巨无霸指数：一份"平民 PPP 温度计"（p.63）

> If purchasing power parity holds, you should be able to take the dollars required to buy a Big Mac in the United States (\$4.07) and exchange them for the amount of foreign currency needed to buy a Big Mac in any other country.

《经济学人》的巨无霸指数用"一个巨无霸"当统一篮子：**隐含汇率 = 巨无霸外币价 ÷ 美国价（\$4.07）**，再与实际汇率比。完整表格（2011 年 7 月 28 日）：

| 国家 | 巨无霸价 | 隐含汇率（每美元） | 实际汇率（每美元） | 偏离方向 |
|---|---|---|---|---|
| 墨西哥 | 32.0 比索 | 7.86 | 11.70 | 比索低估约 33% |
| 日本 | 320 日元 | 78.62 | 78.40 | 几乎精确（差 0.3%） |
| 英国 | 2.39 英镑 | 0.59 | 0.61 | 接近 |
| 瑞士 | 6.50 瑞郎 | 1.60 | 0.81 | **瑞郎高估约 98%** |
| 印尼 | 22,534 卢比亚 | 5,537 | 8,523 | 卢比亚低估约 35% |
| 加拿大 | 4.73 加元 | 1.16 | 0.95 | 接近 |
| 中国 | 14.7 元 | 3.61 | 6.45 | 人民币低估约 44% |

**我的复算**：七行隐含汇率 = 巨无霸价 ÷ 4.07 全部对上（$32.0/4.07=7.86$、$320/4.07=78.62$、$2.39/4.07=0.587$、$6.50/4.07=1.60$、$22534/4.07=5537$、$4.73/4.07=1.16$、$14.7/4.07=3.61$）；"低估"的算法：实际每美元换的本币**多于** PPP 隐含值 → 本币不值 PPP 说的那么多 → 低估（墨西哥 $1-7.86/11.70=32.8\%$，中国 $1-3.61/6.45=44.0\%$；瑞士反向 $1.60/0.81-1=97.5\%$ 高估）。

【师批】老师在表上做了三件事：① 顶部写出公式 **"PPP ⟹ $e = P_f/P$"**；② 在墨西哥行示范算法 "32.0 ÷ 4.07 = 7.86"；③ 用下划线把七国分成三组——**蓝线**（墨西哥、印尼、中国：本币明显低估）、**绿线**（日、英、加：接近 PPP）、**橙圈**（瑞士：法郎大幅高估）。读表时先看老师的三组划分，再看我的"偏离方向"列——两者完全一致。

**为什么巨无霸仍是好教学例**（**我的补充，非讲义内容**）：巨无霸在每个国家都是本地生产、本地定价的**非贸易品**——它恰好踩在 §9.3 第①条折扣上。所以巨无霸指数长期偏离并不"证伪"PPP，反而直观演示了"非贸易品份额越大、PPP 越不准"。用一份汉堡测出的偏差，就是理论的边界样本。

---

---

## 十、贸易差额与贸易的政治经济学（p.64–p.67）

### 10.1 贸易为什么政治化（p.65）

> Trade and capital flows are easily politicized — Free trade can be seen to cost U.S. jobs — Foreign control of "essential" assets such as ports or telecommunications infrastructure.

贸易与资本流动天然惹政治争议：自由贸易被解读为"抢走美国工作"；外资并购港口、电信等"关键"资产会被放大审视。课件配的 2010 年美国贸易流向图我重排成表（数字为课件标注，方向按原图核对：绿箭头 = 美国出口、橙箭头 = 美国进口——**原图没有图例，方向是【补】与 2010 年实际贸易数据对账后确认的**，见第十七节备注 5）：

| 地区 | 美国出口 | 美国进口 | 差额 |
|---|---|---|---|
| 加拿大 | $248B | $276B | −28 |
| 中国 | 92 | 365 | −273 |
| 欧洲 | 286 | 382 | −96 |
| 日本 | 61 | 120 | −59 |
| 中东 | 60 | 94 | −34 |
| 非洲 | 17 | 65 | −48 |
| 亚洲（除中日） | 212 | 248 | −36 |
| 墨西哥 | 163 | 230 | −67 |
| 拉丁美洲（除墨西哥） | **139** | **131** | **+8** |

课件的结论句：**美国对所有主要贸易伙伴、对除拉美之外的全球每一个地区都是逆差**——表里唯一的正数是拉丁美洲那 +8（【补】2010 年美国对拉美出口 $139B 略超进口 $131B）。

### 10.2 贸易差额的定义（p.66）

> Trade balance is another name for net exports (NX) — Monetary value of a country's exports minus the monetary value of its imports.

**贸易差额（trade balance）**：就是净出口 NX 的别名——出口额减进口额。**贸易顺差（trade surplus）** = 正（出口 > 进口）；**贸易逆差（trade deficit）** = 负（进口 > 出口）。

### 10.3 贸易的相对规模：一张 1947–2026 的长图（p.67）

课件配了 FRED 季度序列（B021RE1Q156NBEA 及同源出口序列，"进出口占 GDP 百分比，未季调"）：

- 1947–1970s 中期：出口与进口各在 **4%–6%** 区间缠绕，多次互相穿越；
- **1976 年前后进口线永久越过出口线**（贸易逆差时代的起点，与 §十四 的 S/I 翻转同一年）；
- 2000 年代进口冲到峰 **约 17.5%**（2008 危机骤落），出口约 12.5%；2010s 进口 14–15%、出口 12–13%；2020 年双双跳水后反弹（课件图已更新到 2026Q3）。

这页的要点不是"逆差"（那是 §十四 的主题）而是**贸易的相对规模翻了一倍以上**——从占 GDP 的 5% 到 15%，汇率与资本流动对实体经济的杠杆变大了，这正是本章工具值得学的宏观背景。

---

---

## 十一、国际资本流动（p.68–p.74）

### 11.1 定义与两个容易混的区分（p.68–p.70）

> International capital flows are purchases or sales of real and financial assets across international borders.
> Capital inflows are purchases of domestic assets by foreign households and firms. Capital outflows are purchases of foreign assets by domestic households and firms. Net capital inflows (KI) are capital inflows minus capital outflows.

**国际资本流动（international capital flows）**：真实资产与金融资产的跨境买卖。三个量：**资本流入（capital inflows）** = 外国人买本国资产；**资本流出（capital outflows）** = 本国人买外国资产；**净资本流入（net capital inflows, KI）** = 流入 − 流出（可以取负值）。

两组"不是"（p.69–p.70）：

1. **资本流动不是进出口**：买卖的是存量资产（股票、债券、土地、厂房），不是当期生产的消费品与服务，所以**不计入** NX；
2. **这里的 capital 不限于实物**：既包括建厂买房的**外国直接投资（foreign direct investment, FDI）**，也包括买股买债的**外国证券投资（foreign portfolio investment, FPI）**。配对概念（p.70）：**放贷（lending）= 买入资产**，**借款（borrowing = 卖出资产**）——站在资产买卖的角度，"借"与"贷"只是买卖的两个方向。

市场规模的决定因素（p.70）：一国法规（跨境金融交易受来源国与目的国双重法律管辖）、经济一体化程度、政治稳定性。金融中心的分布（p.71）：**纽约、伦敦、东京**三大国际金融中心；1990 年代起外国资金大量流入美国股债（portfolio investment）。

### 11.2 资本流动为什么要流动（p.72）

> Trade surplus means net capital outflows. Trade deficit means net capital inflows.
> International capital flows allow savers to invest in the most profitable opportunities — Independent of location — Fills savings gap in destination country.

资本流动的两大功能：**① 补偿贸易失衡**——贸易顺差必然伴随净资本**流出**（顺差国攒下的外汇去外国买了资产），贸易逆差必然伴随净资本**流入**（逆差国向外国人卖出资产换外汇付账）——这就是 §十二 要证明的 $\mathrm{NX}+\mathrm{KI}=0$ 的经济直觉；**② 有效配置储蓄**——储蓄追逐回报最高的机会，不受国界限制，顺带填补目的地的储蓄缺口。

### 11.3 KI 曲线：利率驱动，风险移动（p.73–p.74）

![资本流入曲线与风险溢价](img/ECO2021-L15-fig15-ki-curve-risk.png)

*图 15　净资本流入曲线（按 p.73–p.74 合并重绘）：横轴 KI（净资本流入），纵轴国内实际利率 $r$。实线 KI 向上倾斜——$r$ 越高，流入越多、流出越少（给定利率，资本流向回报高处）；竖直虚线标 KI = 0。本国资产风险上升时整条曲线左移到虚线 KI'：任一利率下流入减少（外国人不敢买）、流出增加（本国人想跑）；同一利率下 KI 与 KI' 的水平距离就是风险溢价（risk premium）。*

两条性质：**① KI 正斜率**——国内实际利率越高，对全球资本的吸引力越强；**② 风险左移**——给定利率，本国资产风险性上升 → 外国人更不愿买本国资产、本国储蓄者更愿意买外国资产 → 曲线左移，左移的水平距离即**风险溢价（risk premium）**。图 15 是 §十三 的 S+KI 曲线的零件：先记住"利率高 → KI 大"，再记住"风险 → 曲线左移"。

---

---

## 十二、国际收支平衡表（p.75–p.79）

### 12.1 一张真实的平衡表（p.75）

课件给出美国 2010 年国际收支平衡表（十亿美元；【师批】老师在表上圈了三处关键行，见行末标注）：

| 项目 | 金额 |
|---|---|
| **经常账户（CURRENT ACCOUNT）** | |
| 商品出口 | \$1,289 |
| 商品进口 | −1,935 |
| 贸易差额（balance of trade） | **−646** |
| 服务出口 | 549 |
| 服务进口 | −403 |
| 服务差额（balance of services） | **146** |
| 投资收益收入 | 663 |
| 投资收益支付 | −498 |
| 净投资收益（net income on investments） | 165【师批：与净转移合计 ≈ 0，简化掉】 |
| 净转移（net transfers） | −136【师批：同上】 |
| **经常账户差额（balance on current account）** | **−471**【师批：≈ NX】 |
| **金融账户（FINANCIAL ACCOUNT）** | |
| 外国增持美国资产 | 1,259 |
| 美国增持外国资产 | −1,005 |
| **金融账户差额（balance on financial account）** | **254**【师批：= KI】 |
| **资本账户（CAPITAL ACCOUNT）差额** | **0** |
| 统计差异（statistical discrepancy） | 217 |
| **国际收支（balance of payments）** | **0** |

**我的复算**：贸易差额 $1289-1935=-646$ ✓；服务差额 $549-403=146$ ✓；经常账户 $-646+146+165-136=-471$ ✓；金融账户 $1259-1005=254$ ✓；总账 $-471+254+0+217=0$ ✓——**统计差异那一行是补平用的塞子**：真实世界的统计有误差，把 217 塞进去凑平。

### 12.2 三个账户各记什么（p.76–p.78）

- **经常账户（current account）**：记录一国的**净出口、净投资收益与净转移**——"当期（current）"的资金流，都是流量；
- **金融账户（financial account）**：记录**本国人在外国买资产 + 外国人在本国买资产**——度量净资本流（= KI）；
- **资本账户（capital account）**：记录次要交易（移民转移，及版权、专利、商标、自然资源权利等**非生产性、非金融资产**的买卖）——课件明说"我们忽略它"。

总账恒等式（p.78）：**经常账户 + 金融账户 + 资本账户 = 国际收支（balance of payments）= 0**。统计差异是让账面恒等的技术行。【师批】老师在 p.75 圈注的简化在此落定：净投资收益与净转移相对不重要 → 忽略 → **$\mathrm{CA} \approx \mathrm{NX}$**；金融账户 = KI。于是总账恒等式变成后半章的主角：

$$\mathrm{NX} + \mathrm{KI} = 0$$

### 12.3 一辆日本车跟到哪里，NX 与 KI 就记到哪里（p.79）

> U.S. resident purchases Japanese car for \$20,000 — Imports = \$20,000. Manufacturer holds \$20,000 in a U.S. bank account.
> Option 1: purchase $20,000 of U.S. goods and services so exports = $20,000 【师批：NX = 0, KI = 0】
> Option 2: purchase U.S. bonds or U.S. real estate — NX = −$20,000, KI = $20,000
> Option 3: sell dollars for yen — Follow the dollars and see what the purchaser does with them.

美国人买日本车：进口 +$20,000（NX 先记 −20,000）。但车厂拿到的那 $20,000 **不会消失**——它在纽约银行账户里，之后干什么决定 KI 的记账：

- **选项 1**：车厂用这 \$20,000 买美国货 → 美国出口 +\$20,000 → 【师批】**NX = 0、KI = 0**（车与货对冲，账户两清）；
- **选项 2**：车厂买美国债券/房地产 → 车厂在买美国资产 = 资本**流入** → **NX = −20,000、KI = +20,000**（商品账的逆差被资产账的流入补平）；
- **选项 3**：车厂把美元卖掉换日元 → **跟着这笔美元走**，看买走美元的人再拿它干什么——无论如何，最终结果仍是 $\mathrm{NX}+\mathrm{KI}=0$。

这一页是 $\mathrm{NX}+\mathrm{KI}=0$ 的"追踪美元"教学法：**每笔跨国交易都有商品面与资产面，两面的记账必然等量反向**。

---

---

## 十三、开放经济的储蓄与投资：S+KI=I（p.80–p.85）

### 13.1 四步推导（p.80）

从国民收入恒等式出发，把 $S$、$\mathrm{NX}$、$\mathrm{KI}$ 三个量扣在一起：

$$Y = C + I + G + \mathrm{NX} \;\Rightarrow\; Y - C - G - \mathrm{NX} = I \;\Rightarrow\; S - \mathrm{NX} = I$$

第一步：产出按用途分解（Ch4 口径）；第二步：移项解出 $I$；第三步：代入**国民储蓄**的定义（national saving, $S = Y - C - G$）。再补上 §十二 的 $\mathrm{KI} = -\mathrm{NX}$，两式合并：

$$\boxed{\;S + \mathrm{KI} = I\;}$$

**储蓄 + 净资本流入 = 投资**。同时它也给出 $S - I = \mathrm{NX}$ 的等价形式（§十四 的主角，**我的整理**：三式的等价链是 $S-\mathrm{NX}=I \Leftrightarrow S-I=\mathrm{NX} \Leftrightarrow S+\mathrm{KI}=I$，课件在 p.87 把这条链完整写出）。经济含义（p.81）：**外国储蓄可以补充本国储蓄**，一起凑足资本形成——开放经济的投资不再受本国储蓄的硬约束。

### 13.2 均衡图：三条线的交点（p.81–p.82）

![开放经济的储蓄投资均衡](img/ECO2021-L15-fig16-open-economy-saving-investment.png)

*图 16　开放经济的储蓄-投资均衡（按 p.81–p.82 重绘，含【师批】的 A、B 两点）：绿线 S 是本国储蓄曲线；红线 S+KI = 在每个利率下把 S 加上对应的净资本流入——$r > r_{World}$ 时 KI > 0（S+KI 在 S 右侧，橙色箭头即"资本流入"），$r < r_{World}$ 时 KI < 0（S+KI 在 S 左侧），$r = r_{World}$ 处 KI = 0（绿点，两条线重合）；蓝线 I 向下。封闭经济均衡 A = S ∩ I，利率 $r_{Closed}$；开放经济均衡 B = (S+KI) ∩ I，利率 $r^{*}$ 低于 $r_{Closed}$——外国资本涌入压低了本国利率。（按 p.81–p.82 重绘）*

【师批】老师在讲义 p.82 上补了 A、B 两个字母点，正好把"从封闭到开放"画成一段路径：**封闭均衡在 A（高利率 $r_{Closed}$），开放后资本流入把均衡沿 I 曲线拉到 B（低利率 $r^{*}$）**。读图的三个关键位：$r_{World}$ 是"本国利率等于世界利率"的分水岭（KI 变号）；$r^{*}$ 落在 $r_{Closed}$ 与 $r_{World}$ 之间（净借入国的特征）。

这一节还有两条附言（p.82）：若本国利率**高于**世界利率 → 净资本流入为正 → 资本流入增加投资、压低利率 → **该国将有贸易逆差**（$\mathrm{KI}>0 \Rightarrow \mathrm{NX}=-\mathrm{KI}<0$）——恒等式的又一次落地。

### 13.3 开放经济的财政政策：挤出范围扩大（p.83–p.85）

> In a closed economy, the main effect of higher interest rates is to reduce domestic investment spending and purchases of consumer durables — crowd out effect.
> In an open economy, higher interest rates will also lead to an increase in the foreign exchange value of the dollar and a decrease in net exports.

扩张性财政（$G\uparrow$ 或 $T\downarrow$）推高利率，利率**挤出的清单**变长了：

- **封闭经济**：挤出 $C$ 与 $I$；
- **开放经济**：$C$ 与 $I$ 之外，**净出口也被挤出**（$r\uparrow$ → 美元升值 → $\mathrm{NX}\downarrow$）。

【师批】老师在 p.83 把完整因果链手写在正文旁：$G\uparrow, T\downarrow \Rightarrow S\downarrow \Rightarrow r\uparrow \Rightarrow \{I\downarrow,\; \mathrm{KI}\uparrow + \mathrm{NX}\downarrow(=0)\} \Rightarrow AD\downarrow$（相对封闭经济多出的挤出部分）。结论（p.84）：**财政政策在开放经济中对总需求的效果比封闭经济小**——扩张的一部分被"漏"给了进口。

全章最后一张图是**开放经济循环流图**（Open Economy Circular Flow，p.85）：七节点（企业、政府、家庭、外国部门、商品市场、要素市场、可贷资金市场）之间，出口 X 与进口 M、对外借款与 FDI 等跨境箭头全部画出；图注假设**政府预算赤字与贸易赤字并存**（盈余时箭头反向）。【补】原图上带 * 号的两条线（borrowing from foreign sector、borrowing to cover budget deficit）依赖这个假设——课件正文未解释 * 号含义，特此登记。这张图不新增任何公式，是 $\mathrm{S}+\mathrm{KI}=\mathrm{I}$ 的"流转图版"。

---

---

## 十四、贸易逆差的真凶：低国民储蓄（p.86–p.90）

### 14.1 开场问题揭底（p.86）

> Selling Chinese bonds drives its price to fall, and its interest rates to rise. Then the interest rates on corporate bonds and bank loans, including car loans, may also increase.
> In practice, the interest rate on your car loan is likely to be affected only if Bank of Japan sells a very large number of bonds... Economies are interdependent, and interest rates in China are not determined entirely by the actions of domestic people.

第一章的钩子问题在此揭晓（p.5）：日本央行抛售中国国债 → 中国债券价格下跌 → 中国利率上升 → 企业债与银行贷款（**包括你的车贷**）利率可能跟着升。但课件立刻给出**现实折扣**：只有抛售规模足够大、且市场预期其他央行跟进时，传导才明显。核心结论是那句加粗级的话：**经济体相互依存，一国利率不完全由本国人的行动决定**——这正是本章为什么值得单独一章的最好注脚。

### 14.2 三个"不是"与一个"是"（p.87–p.88）

> What causes trade deficits? — Not the production of inferior goods — Not the result of unfair trade restrictions — A low rate of national saving is the primary cause.

贸易逆差的三个流行解释全被点名否定：**不是**劣质品生产；**不是**不公平的贸易限制；真正的答案是**国民储蓄率低**。判据来自恒等式 $S - I = \mathrm{NX}$（p.87 把推导链 $S+\mathrm{KI}=\mathrm{I} \Rightarrow S-\mathrm{NX}=\mathrm{I} \Rightarrow S-\mathrm{I}=\mathrm{NX}$ 完整重写）：固定 $I$ 不变，$S$ 高则 $\mathrm{NX}$ 高，$S$ 低则 $\mathrm{NX}$ 低。【师批】老师在公式框旁标注了两个框的身份：**$S - I$ 是可贷资金市场（Loanable Funds Mkt）的量，$\mathrm{NX}$ 是商品市场（Goods Mkt）的量**——恒等式把两个市场锁在一起。

机制展开（p.88，**我的整理**为因果链）：低储蓄 → 高消费支出 → 支出里进口占的份多、且可出口的剩余少 → 进口高 + 出口低 = 逆差；同时储蓄不足以支撑本国投资 → 利率上升 → 吸引资本流入（KI > 0）→ 资产面自动补平。

### 14.3 美国的账：1970s 中期起的剪刀差（p.89–p.90）

> U.S. trade balanced until the mid 1970's. Large deficits since the mid 1970's. National saving has been less than investment since the mid 1970's.

课件配的 1960–2013 三线图（BEA 口径），我用 World Bank WDI 真实数据重绘（图 17，口径差异见备注 6）：1960s–70s 中期 $S > I$、$\mathrm{NX} > 0$；**1976 年前后 $S$ 与 $I$ 交叉，$\mathrm{NX}$ 转负**；之后 $S < I$、$\mathrm{NX} < 0$ 的格局延续至今。历史归因（p.90）：1980s 大额政府预算赤字；1990s 私人储蓄随消费激增而下滑（进口随之增加）；2000s 政府赤字再度扩张。课件的收尾判断：**只要经济持续增长，贸易逆差本身不是问题**——逆差是"低储蓄 + 高投资"的记账结果，不是国力衰退的症状。

![美国储蓄投资与贸易差额](img/ECO2021-L15-fig17-us-saving-investment-nx-wdi.png)

*图 17　美国：国民总储蓄、总投资与贸易差额占 GDP（按 p.89 重绘；数据为【补】的 World Bank WDI 真实年度序列 1970–2024，课件原图为 BEA 口径 1960–2013，两口径的图形形态一致）。蓝线 S/GDP、玫红线 I/GDP、绿线 NX/GDP（= 出口 − 进口份额）。竖虚线 1976：WDI 口径下 NX/GDP 首次转负（−0.09%），此后除个别年份外持续为负，2005 年前后最深（约 −5.7%）。左上 $S>I,\ \mathrm{NX}>0$、右上 $S<I,\ \mathrm{NX}<0$ 的分区标注对应【师批】p.89 的手写分区。（出自讲义 p.89）*

---

---

## 十五、练习：净借入国四情形（p.91–p.93）

> Use a diagram to show the effects of each of the following on the real interest rate and capital investment of a country that is a net borrower from abroad.

净借入国 = $\mathrm{KI} > 0$（【师批】老师在题干 "net borrower from abroad" 下画线并补写 "KI > 0"）。分析底图是图 16：纵轴 $r$，横轴储蓄/投资，曲线 I 与 S+KI，均衡点 B。四问的答案全部来自【师批】的手绘图与结论标注（**老师按 a/b/c/d 四小问各画一图**）：

- **（a）新技术改善投资机会**：$I$ 右移 → 均衡沿 S+KI 上移 → $r^{*}\uparrow$、$I^{*}\uparrow$、$S^{*}\uparrow$（沿线上移）、$\mathrm{KI}^{*}\uparrow$；
- **（b）政府预算赤字上升**【师批：$G\uparrow - T\downarrow$】：$S$ 左移 → S+KI 左移 → $r^{*}\uparrow$、$I^{*}\downarrow$、$S^{*}\downarrow$、$\mathrm{KI}^{*}\uparrow$（本国储蓄更少、缺口由更多外资补）；
- **（c）国民决定多储蓄**：$S$ 右移 → S+KI 右移 → $r^{*}\downarrow$、$I^{*}\uparrow$、$S^{*}\uparrow$、$\mathrm{KI}^{*}\downarrow$（本国储蓄多、对外资依赖小）；
- **（d）外国投资者认为放贷风险上升**：KI 曲线左移（图 15 的风险溢价）→ S+KI 左移 → $r^{*}\uparrow$、$I^{*}\downarrow$、$\mathrm{KI}^{*}\downarrow$、$S^{*}\uparrow$（**move along**——S 曲线本身不动，储蓄量沿曲线因利率升高而增加）。

![练习答案四面板](img/ECO2021-L15-fig18-practice-solutions-2x2.png)

*图 18　四问的答案图（按【师批】p.91–p.93 手绘重绘；每面板画 I 与 S+KI，灰点为原均衡、黑点为新均衡）：（a）I 右移；（b）S+KI 左移（源于 S↓）；（c）S+KI 右移（源于 S↑）；（d）S+KI 左移（源于 KI 曲线左移，S 不动）。四问的完整结论见正文列表；注意（b）与（d）的 S+KI 都左移，但 $S^{*}$ 的方向相反——（b）是曲线动了，$S^{*}$ 在更低水平；（d）是沿线移动，$S^{*}$ 因利率升高而增加。*

（b）与（d）的辨析是本题的隐藏考点（**我的整理**）：两问的图面变化相同（S+KI 左移），但机制不同——（b）动的是 **S 本身**（财政吸收储蓄），（d）动的是 **KI 曲线**（风险溢价）。$S^{*}$ 与 $\mathrm{KI}^{*}$ 的方向正好看作两机制的指纹。（d）中 $\mathrm{KI}^{*}\downarrow$ 的严格性登记在第十七节备注 7：利率上升会部分抵消左移，$\mathrm{KI}^{*}$ 净变化取决于两力相对大小，老师的答案默认风险溢价效应主导。

---

---

## 十六、速查表与易错点

### 表一：外汇市场总账（§三、§四、§七 的答题底图）

| 冲击 | 哪条线怎么移 | $e$（美元） | 交易量 | 课件位置 |
|---|---|---|---|---|
| 美国人偏爱外国商品 | S 右移 | 贬值 | 增加 | p.19 |
| 外国人偏爱美国商品 | D 右移 | 升值 | 增加 | p.21 |
| 美国实际 GDP↑（买进口） | S 右移 | 贬值 | 增加 | p.18 |
| 日本实际 GDP↑（买美国货） | D 右移 | 升值 | 增加 | p.20 |
| 美国实际利率↑ | D 右移 + S 左移 | 升值 | 不定 | p.24–p.25 |
| 外国资产风险↑ / 美股风险↑ | D 左移 + S 右移 | 贬值 | 不定 | p.50 |

判据一句话：**先分"谁在行动"（美国人 → S；外国人 → D），再看"行动方向"（多买美元 → D 右移；多卖美元 → S 右移）**；资产类冲击常双侧同向。

### 表二：固定汇率保卫手册（§五）

| 选项 | 动作 | 代价 | 课件位置 |
|---|---|---|---|
| 认赔贬值（devaluation） | 官价调到均衡价 | 固定承诺失效 | p.36 |
| 压制供给 | 贸易壁垒限进口、禁购外资产 | 市场效率受损 | p.36 |
| 动用储备 | 央行卖美元买比索，每期买 $Q_B - Q_A$ | 储备逐期烧减、守价越来越贵 | p.37 |
| 紧缩货币 | 让均衡价上浮回官价 | **货币政策被吃掉**（衰退要降息 vs 高估要加息） | p.38–p.39 |
| 执意宽松 | 均衡跌破官价 → 央行买回超额供给 | 买汇回收本币 → 宽松被自我反转 | p.40 |

### 表三：恒等式推导链（§十二、§十三、§十四 的骨架）

| 等式 | 从哪来 | 读法 |
|---|---|---|
| $Y = C + I + G + \mathrm{NX}$ | 国民收入恒等式（Ch4） | 产出的用途分解 |
| $S - \mathrm{NX} = I$ | 移项，$S = Y - C - G$ | 投资由储蓄与净出口凑 |
| $\mathrm{NX} + \mathrm{KI} = 0$ | 国际收支总账 + CA≈NX + FA=KI | 商品面的差额 = 资产面差额的反数 |
| $S + \mathrm{KI} = I$ | 前两式合并 | 本国储蓄 + 外国储蓄 = 投资 |
| $S - I = \mathrm{NX}$ | 同一条链的等价形式 | 贸易差额 = 储蓄 − 投资 |

**背链顺序**：$Y$ 恒等式 → $S+\mathrm{KI}=I$ → 其余都是变形。考试里"推出 $S-I=\mathrm{NX}$"与"解释贸易逆差"用的是同一条链。

### 表四：国际收支三账户（§十二）

| 账户 | 记什么 | 2010 美国 | 备注 |
|---|---|---|---|
| 经常账户 CA | 净出口 + 净投资收益 + 净转移 | −471 | 简化后 CA ≈ NX |
| 金融账户 FA | 资产买卖（本国人与外国人） | +254 | 度量净资本流 KI |
| 资本账户 | 次要：移民转移、非生产非金融资产 | 0 | 课件忽略 |
| 统计差异 | 塞平账面 | +217 | 技术行 |
| 国际收支 | CA + FA + 资本账户 + 统计差异 | **0** | 恒等于零 |

### 十个坑

1. **把外汇市场的"美元供给"当成 Fed 的货币供给**（p.14 明写 "Not the same"）：前者是买卖美元的流量，后者是银行体系存量。
2. **汇率报价方向读反**：$e$ = 每美元换的外币数（p.11）。"\$1 = ¥110" 里 $e=110$，不是 1/110。
3. **换算外币价时除错方向**：外币价 → 美元价是**除以** $e$（$242000/110$）；写成乘就差了 $e^2$ 倍（p.52）。
4. **depreciation 与 devaluation 混用**：前者是市场结果（浮动制），后者是官方动作（固定制调价）（p.10 vs p.33）。
5. **以为固定汇率"守住了"就是安全**：守价靠烧储备（图 7 的 $Q_B-Q_A$ 每期照付），储备是有限弹药（p.37）。
6. **紧缩消除高估后忘记代价**：图 8 的 F 点很漂亮，但货币政策从此被钉死在官价上（p.39 的两难是考点）。
7. **PPP 的 $e = P_f/P$ 与实际汇率的 $Pe/P_f$ 当成矛盾**：同一条式的两个方向，PPP 下实际汇率恰为 1（§8.2 已核对口径）。
8. **巨无霸表的"低估"方向记反**：实际每美元换到的本币**多于**隐含值 = 本币低估（墨西哥、印尼、中国）；**少于** = 高估（瑞士）。
9. **资本流动计入进出口**：买卖存量资产不入 NX（p.69 明写）；FDI/FPI 都算资本流动，都不算贸易。
10. **（b）与（d）类画图题写漏 $S^{*}$ 或 $\mathrm{KI}^{*}$**：老师四问的结论都是四个量一起报（$r^{*}, I^{*}, S^{*}, \mathrm{KI}^{*}$），只报两个扣一半。

---

---

## 十七、附：诚实备注

### 17.1 老师批注的读图口径（备注 0，先行交代）

本讲 Ink 注释约 100 条、content 全空，【师批】全部来自对 p.35、p.37、p.49–p.50、p.63、p.74–p.75、p.79–p.93 共 14 页的 150–400 dpi 渲染读图。提炼规则与 Ch14 相同：字母点标按落点采用；手绘供需图按形态归纳为"哪条线怎么移 + 结论"；手写公式（p.63 顶部 $e=P_f/P$、p.79 的 NX=0/KI=0、p.83 的因果链）逐字转写。**一处读法两可**（p.37 的手写虚线，见备注 3）已登记不并入正文。手写内容无原文可核对，这是所有【师批】条目的共同限定。

### 17.2 发现的课件问题（编号；⚠️ = 会影响答案）

1. **p.12 与 p.30 的 fixed exchange rate 定义重复**：p.12 给过 fixed exchange rate（单数、一种汇率），p.30 再给 fixed exchange rate system（复数、一批国家之间的体系）。不冲突，但课件没有点破两者关系，引用时注意对象（一种汇率 vs 一套体系）。
2. ⚠️ **p.30 的 "led to the abandon of the system" 语法瑕疵**：abandon 应为 abandonment。不影响内容，口头引用时别照念。
3. **p.37 有一条两可的手写虚线（【师批】）**：虚线自均衡点向右上方延伸穿过官价线、带右上箭头。读法 A（未并入正文）：S 继续右移时超额供给扩大、每期要买的量更多（储备消耗加速）；读法 B：需求回升时均衡上穿官价、高估自解、不再需要干预。两种读法都能自洽，无法从图面判定，**本笔记不采用任何一种**；建议直接问老师。
4. ⚠️ **p.57 "Implies that the real exchange rate = 1" 是理想化极限**：PPP 蕴含实际汇率=1 需要一价定律对**所有**商品（含非贸易品）成立；而 p.61–p.62 又承认非贸易品、非标准化商品与贸易壁垒使 PPP 失准。两页合读的正确姿势：实际汇率=1 是"可贸易品、无壁垒"的理想锚，现实围绕它波动（图 14 的偏离点就是波动样本）。答题时建议写"PPP 下实际汇率趋于 1"，不写"恒等于 1"。
5. ⚠️ **p.65 贸易流向图没有图例**：绿/橙箭头谁出口谁进口，课件未标注。本笔记的方向判定依据：与 2010 年实际贸易数据对账（中国：美出口 92 / 美进口 365；欧洲：286/382；加拿大 248/276——三组数字与 Census 口径的 2010 年货物贸易吻合），确认**绿箭头 = 美国出口、橙箭头 = 美国进口**，且"对拉美顺差"的课件结论只在绿=出口的读法下成立。
6. ⚠️ **p.89 原图（BEA 1960–2013）与图 17（WDI 1970–2024）口径差异**：课件用国民储蓄与投资（NIPA 口径），图 17 用 WDI 的**国民总储蓄**（含折旧）与**总资本形成**——水平略高于 NIPA 口径，但"1976 前后 NX 转负、S/I 交叉"的形态完全一致；且 WDI 无法提供 1960s 数据（序列从 1970 起），图 17 因此比课件少前十年。引用具体数字时用 WDI 口径（1976 年 NX/GDP = −0.09%、2005 年 −5.67%），不要与课件原图混读。
7. ⚠️ **p.93 (d) 的 $\mathrm{KI}^{*}\downarrow$ 是默认性判断**：风险溢价使 KI 曲线左移，但 $r^{*}$ 上升本身会部分吸引回流——$\mathrm{KI}^{*}$ 的净变化取决于溢价幅度与曲线斜率的相对大小。【师批】直接判 $\mathrm{KI}^{*}\downarrow$，隐含"溢价效应主导"。考试按老师口径答；若被追问严格性，就答"在溢价大于利率回流效应的前提下成立"。
8. **p.85 循环流图的两处未解释记号**：图注假设"政府预算与贸易双赤字"（盈余时箭头反向），带 * 号的两条借款线依赖该假设；正文没有解释。本笔记在 §13.3 登记了一句。
9. **p.63 巨无霸表与 p.7 汇率表的年份不同**（2011 vs 2014）：日本从 78.40 变到 104.94——两表都是真实报价，只是不同期；别把巨无霸表的"实际汇率"列当成 2014 年的行情。
10. **p.42–p.43 无底表**：两面板只能读图近似，图 10 已注明"按课件形状重绘，非逐点数据"；1990→1991 的竖直跳变是货币改值（面值更换）的口径效应，不是市场贬值，课件未解释（【补】已注明）。
11. **p.63 的 Swiss 行数值对，但"高估幅度"课件没算**：隐含 1.60 vs 实际 0.81 → 法郎对美元高估约 98%（复算：$1.60/0.81 - 1 = 97.5\%$）。这是全表偏离最大的一行，老师橙圈的是它。

### 17.3 我复算/补充的内容（按小节索引）

**复算**：§2.2 交叉汇率两向（0.668 / 1.498）；§8.1 电脑算例（242,000/110 = 2,200；2400/2,200 = 1.09）；§9.2 谷物算例（30 → 60）；§9.4 巨无霸七行隐含汇率全部对上 4.07 口径 + 三组低估/高估幅度（墨 32.8%、中 44.0%、瑞郎 97.5%）；§12.1 平衡表四处加总（−646、146、−471、254）与总账（−471+254+0+217=0）；图 1 的四个读数（148.1 / 113.1 / 68.0 / 95）与图 17 的关键数字（1976 年 −0.09%、2005 年 −5.67%）来自 FRED/WDI 真实数据而非读图。

**补充的机制与口径**：§2.1 "两列互为倒数"的读表提醒；§3.4 供需移动因子对照表；§3.5 "谁想买对方的东西谁的货币就贬值"的记忆句；§4.3 历史案例与图 1 区段的对账；§5.1 金本位/布雷顿森林的一句话史注；§6.1 阿根廷计划的名称（Convertibility Plan，课件未给名）；§9.4 "巨无霸是非贸易品、偏差即理论边界样本"的解读；§12.3 "追踪美元"的三选项记账；§14.2 低储蓄 → 逆差的因果链展开；§15 (b)/(d) 的 $S^{*}$ 指纹辨析；练习三步答题模板（§七）。

**图**：18 张全部重绘（DeepSeek V4.1 Flash 生成 matplotlib 代码、本地渲染验证）。fig01（p.9，FRED DTWEXM 真数据）、fig02–fig09（p.17–p.40 八张操作图）、fig10（p.42–43 读图近似）、fig11（p.44 流程图）、fig12（p.48 饼图，数值为课件标注）、fig13（p.49–50 师批答案）、fig14（p.60 读图近似）、fig15（p.73–74 合并）、fig16（p.81–82 含师批 A/B）、fig17（p.89，WDI 真数据）、fig18（p.91–93 师批答案）。数据图 3 张（fig01、fig17 真数据；fig10、fig14 读图近似并已标注），其余为示意图（坐标为显式给定值）。**没有裁切任何课件原图**（p.65 贸易流向图因方向判定依赖对账，已转成表格并注明判定依据；p.46 欧元区地图与 p.27 英格兰银行图重绘）。

### 17.4 数值核验

- **p.75 平衡表自洽**：四处小计与总账全部复算通过（见 §12.1）；统计差异 217 恰为 CA+FA+资本账户之和的反数（$-471+254+0=-217$）。
- **FRED 数据**：DTWEXM（1973-01-02 起，12262 个日频观测）画图 1；USREC（1854 起月度）供衰退阴影；B020RE1Q156NBEA / B021RE1Q156NBEA（出口/进口占 GDP，季度）已下载，p.67 的读数取自渲染图与序列首尾核对（1947Q1 出口 7.6%、进口 3.1%）。
- **WDI 数据**：图 17 用 NY.GNS.ICTR.ZS（总储蓄）、NE.GDI.TOTL.ZS（资本形成）、NE.EXP.GNFS.ZS / NE.IMP.GNFS.ZS（出口/进口），1970–2024；NX = 出口 − 进口份额。
- **p.2 学习目标、p.34–p.38 Latinia 数值（0.125 / 0.10）、p.52–p.59 算例、p.63 巨无霸表**：均为课件自带数值，复算通过后才入正文。

### 17.5 与上一讲（及前几章）的对账

| 前章预告/口径 | 本章落点 | 判定 |
|---|---|---|
| Ch14 无明确预告本章内容 | 本讲是全新的开放经济模块 | **平移**（无承接性预告可对账） |
| Ch14 §4.2 "利率是工具、通胀是目标" | §5.4 固定汇率下工具被官价征用——同一原则的制度反面 | **命中**（p.39 的两难正是"工具被占用"） |
| Ch12/Ch13 的 MPRF 与两条传导链 | §4.2 的国际链 $r\uparrow \to e^{*}\uparrow \to \mathrm{NX}\downarrow$ 补上了 AD-AS 框架里缺席的汇率通道 | **命中**（Ch13 备注的"开放经济缺席"在此补齐） |
| Ch11 的 PAE 与乘数 | p.26 传导链仍用 $PAE$ 记号 | **命中** |
| Ch8 的封闭经济 $S=I$ 与可贷资金市场 | §13.2 的开放版 $S+\mathrm{KI}=I$；【师批】p.87 明写 "Loanable Funds Mkt" | **命中并扩展** |
| Ch9 的货币与通胀（长期货币中性） | §9.2 PPP 的"高通胀 → 贬值"是长期货币中性的汇率面 | **命中**（课件未点破联系，【补】口径） |
| Ch4 的 $Y=C+I+G+\mathrm{NX}$ | §13.1 推导的起点 | **命中** |
| 本章内部：p.5 开场问题 ↔ p.86 答案 | 课件自设自答，答案与"相互依存"主题吻合 | **命中**（课件唯一的前后呼应结构） |

### 17.6 本讲的"够 / 不够"与复习顺序

**够的部分。** 三块扎实。**其一，短期汇率的市场化讲法完整**：从"谁买卖美元"到三条移动因子到双移（图 2–图 5），每一次移动都有明确的 curves 与终点，且 p.25 明写了交易量的模糊点——画图题可以做到每笔有出处。**其二，固定汇率的代价被具体化**：Latinia 三选项 + 两个方向的两难（p.39）+ 宽松自我反转（图 9）+ 三个真实案例（阿根廷、欧元、世界分布），制度权衡不是口号而是机制链。**其三，恒等式链完整**：$Y \to S-\mathrm{NX}=I \to \mathrm{NX}+\mathrm{KI}=0 \to S+\mathrm{KI}=I \to S-I=\mathrm{NX}$ 五式贯通，每一式都有真实数据的落点（p.75 平衡表、图 17）。

**不够的部分。** 按重要性排：**① 三元悖论没有被命名**——固定汇率 + 资本自由流动 + 货币政策自主三者不可兼得（§5.4/§5.5 的机制就是它），课件整章在"演示"它却从未点破，论述题若直接考 impossible trinity/trilemma 会没有现成课件语言（【补】本文已在 §17.6 此处给名，考试可自引用）。**② 汇率只有名义与实际之分，没有利率平价**——$r$ 对 $e$ 的短期效应讲了（§四），但"为什么持有高息货币资产不能无风险套利"（未抛补利率平价）缺席，p.20 的利率移动因子背后缺一层理论。**③ 数据图的口径不统一**：p.9（1973–2019）、p.67（1947–2026Q3）、p.89（1960–2013）三个时段三种来源，课件未做衔接（本笔记图 1、图 17 用统一来源重绘了对账）。**④ J 曲线、汇率超调等短期动态完全缺席**——短期 $e$ 的分析停留在比较静态。**⑤ 资本流动的福利面只有半页**（p.72 的"有效配置"），危机传导（p.4 提到的次贷）没有展开机制。

**复习顺序。** ① 先背**表三的恒等式链**（五个等式 + 两个简化 CA≈NX、FA=KI），这是后半章的语法。② 画**图 2**（外汇市场均衡）并口述 §3.4 对照表的六种移动——配合图 13 的三问自测。③ 画**图 16**（S+KI=I）并把【师批】A/B 两点的"封闭 → 开放"路径讲一遍；随后做 §十五 四问（图 18），每问按"哪条线动 → 四个量怎么变"报全。④ 过一遍**表二的固定汇率保卫手册**，能不看笔记复述 p.39 的两难与 p.40 的反转链。⑤ 最后读图 1 与图 17 的真实数据标注（148/113/68；1976 转负、2005 最深），把"理论线"与"数据线"接上。①–⑤ 走完，四个学习目标各有落点。
