---
title: 00 精华笔记总览（Final Review Notes Overview）
---

# CSC3001 Final 精华笔记 · 总览

> **依据**：7 套 Final 共 44 道大题、700 分、51 个题型（见 [00-总纲](/CSC3001-Discrete-Mathematics/final-00-overview) 与 15 章《题型大全》）；16 份 Lecture PDF（LN0–LN13）与 12 份 Tutorial PDF（逐页提取的文本在 `_notes_work/text/`）；全部知识点以课件与教程为准。
> **产出**：15 章复习笔记（`复习_CSC3001_Ch01–Ch15_*.md`）+ 本总览 + 15 个章节验算脚本。每章对应题型大全的同一编号，读完笔记可直接回题型大全刷真题。

**一句话**：把 15 章压成 **94 个模块、195 个 Quiz check、60 道章末练习**的骨架，再用题型大全的 51 个题型模板把骨架接回 700 分的真题。

---

## 一、这套笔记怎么读

每章固定骨架：

1. **一句话主线** + 考频 + 删去/保留声明 + 记号说明（章首引用块）；
2. **目录**（模块 → 一句话内容 → 对应 LN/Tut 页码）；
3. **5–7 个模块**：每个模块含中英对照小节标题、定义（首次出现给英文原名）、机制推导、对照表和至少 1 个 **Quiz check**（题干后紧跟答案与一句解释）；
4. **公式卡**：本章进考场前必须能默写的公式/判断表；
5. **答题三步**：识别 → 展开 → 收口；
6. **练习**：4 道章末题（选择/填空/计算），答案与解析紧跟在题后；
7. **六个坑**：高频失分点；
8. **术语对照 Glossary**（每章 20–25 条：中文 | English | 一句话定义）；
9. **与其他章的联系**（并给出可衔接的题型编号）。

约定：

- 正文公式一律行内 `$...$`，可直接在 Obsidian / Typora / VS Code 渲染；
- `※` = 课件未明说、但标准且已由脚本验算的补全（多数是“从课件结论一步推出”的小引理）；
- 每一条 LN/Tut 引用都写成 `LNx p.N` / `Tutx p.N` 形式，页码对应 `_notes_work/text/` 里按 `===== PAGE n =====` 切分的文本。

**推荐顺序**：先花 8–12 分钟通读一章笔记并做 Quiz → 做章末 4 题 → 打开 [00-总纲](/CSC3001-Discrete-Mathematics/final-00-overview) 找到该章在真题里的落点 → 回同编号《题型大全》做「通式 + 真题」。考前用 [99-常用公式与结论速查](/CSC3001-Discrete-Mathematics/final-99-cheatsheet) 的公式墙与考场八条收口。

---

## 二、15 章总表

| 章 | 笔记 | 分值（7 套 Final 按章归属） | 主要来源 | 模块 | 行数 | Quiz |
|---|---|---|---:|---:|---:|---:|
| 01 | [命题逻辑与真值表](/CSC3001-Discrete-Mathematics/review-01-propositional-logic) | 16 | LN1 · Tut1 | 5 | 445 | 14 |
| 02 | [集合、幂集与容斥](/CSC3001-Discrete-Mathematics/review-02-sets-power-sets-inclusion-exclusion) | 36 | LN2.1 · LN11 p15–33 · Tut2 · Tut10 | 6 | 457 | 20 |
| 03 | [谓词逻辑与序关系](/CSC3001-Discrete-Mathematics/review-03-predicate-logic-and-order-relations) | 18 | LN2.2 · Tut2 p13–21 | 6 | 426 | 12 |
| 04 | [数学归纳法](/CSC3001-Discrete-Mathematics/review-04-mathematical-induction) | 68 | LN4.1–4.2 · Tut4 | 6 | 521 | 15 |
| 05 | [递归定义与递推关系](/CSC3001-Discrete-Mathematics/review-05-recursive-definitions-and-recurrences) | 48 | LN5 · Tut5 p3–18 | 7 | 427 | 7 |
| 06 | [整除、gcd 与素数](/CSC3001-Discrete-Mathematics/review-06-divisibility-gcd-and-primes) | 40 | LN6（+LN3 p15–19）· Tut5 p19–25 | 6 | 472 | 22 |
| 07 | [模算术与欧拉定理](/CSC3001-Discrete-Mathematics/review-07-modular-arithmetic-and-euler) | 36 | LN7（+LN11 p33）· Tut6 | 7 | 462 | 19 |
| 08 | [双计数与组合恒等式](/CSC3001-Discrete-Mathematics/review-08-double-counting-and-identities) | 74 | LN11 p3–14 · LN12 p42–69 · Tut10 p3–10 · Tut11 p6–11 | 7 | 421 | 18 |
| 09 | [星星棒、满射与鸽巢](/CSC3001-Discrete-Mathematics/review-09-stars-and-bars-surjections-pigeonhole) | 60 | LN11 p34–50 · LN12 p11–41 · Tut10 p14–22 · Tut11 p2–20 | 6 | 442 | 6 |
| 10 | [牌型计数与对称性](/CSC3001-Discrete-Mathematics/review-10-poker-counting-and-symmetry) | 48 | LN12 p3–69 · LN11 p15–33 · Tut11 | 7 | 474 | 9 |
| 11 | [图的基本概念与度序列](/CSC3001-Discrete-Mathematics/review-11-graph-basics-and-degree-sequences) | 64 | LN8 p3–28、43–79 · Tut8-Intro p3–11 | 6 | 446 | 6 |
| 12 | [树与连通性](/CSC3001-Discrete-Mathematics/review-12-trees-and-connectivity) | 28 | LN8 p30–42 · Tut8-Intro p6–8 | 5 | 430 | 6 |
| 13 | [平面图与图着色](/CSC3001-Discrete-Mathematics/review-13-planar-graphs-and-colouring) | 62 | LN10 · Tut9 | 7 | 445 | 20 |
| 14 | [匹配与稳定匹配](/CSC3001-Discrete-Mathematics/review-14-matchings-and-stable-matchings) | 82 | LN9 · Tut8-Match | 7 | 518 | 9 |
| 15 | [基数与可数性](/CSC3001-Discrete-Mathematics/review-15-cardinality-and-countability) | 20 | LN13（+LN4.2 p22–23、LN12 p7–9）· 无 Tutorial | 6 | 386 | 12 |
| — | **合计** | **700** | 15 份 Lecture（LN0–LN13 去掉导论 LN0）+ 12 份 Tutorial（其中 Tut3 未单独引用） | **94** | **约 6.8 千行** | **195** |

> 分值按《题型大全》的章归属统计；同一道大题拆到两章时按小问归属（如 2024F Q3(a)→04、(b)(c)→05；2021F Q6(a)–(c)→03、(d)→15；2022Sum Q5 归 12），所以“按章归属题数”相加会多于 44。

---

## 三、15 章一句话主线

| 章 | 主线 |
|---|---|
| 01 | 命题逻辑只有一把尺——真值表：先会判命题、列联结词，再把表读成 DNF/CNF，最后用等价与有效推理把证明写成可检查的步骤。 |
| 02 | 集合先分清元素与子集；子集数靠每个元素“取/不取”得 $2^{\lvert S\rvert}$，并集数靠容斥“先加后减”，遇到“至少一个”先翻补集。 |
| 03 | 谓词要论域才谈真假 → 量词定 “对所有 / 存在” → 否定翻量词、顺序定依赖 → 用三性质把绝对值谓词验成偏序。 |
| 04 | 先验基例，再证 $P(k)\Rightarrow P(k+1)$；一步不够就加强假设、换归纳变量，或改用最小反例与不变量。 |
| 05 | 基础情形加递归步骤把问题化小，按第一项或末元素分类得递推，再用展开、生成函数或特征方程解出闭式。 |
| 06 | 整数的语法——商余定理把数切成块，欧几里得把 gcd 化小，Bézout 把 gcd 变成线性组合，唯一分解把整数拆成素数。 |
| 07 | 同余把差为 $n$ 的倍数当成相等 → 互素才有逆元与消去律 → 欧拉定理数单位集 → CRT 拼合、RSA 求逆指数。 |
| 08 | 同一个数两边数 → 系数即方案数 → 纤维同大才能除 → 坏路径翻成好数。 |
| 09 | 陌生计数找双射 → 方程解用隔板 → 满射用容斥 → 只问存在就造鸽巢。 |
| 10 | 难数的对象先双射到好数的对象（位串/序列）→ 有重标号就除以一致的 $k$ 或按 $S_4$ 求轨道 → 求并时用容斥，求「不越过」时用反射把坏路径搬到新终点。 |
| 11 | 七桥抽象成图 → 度与握手定奇偶 → 度序列与同构定结构 → 连通且 0/2 奇度时圈拼接成欧拉迹。 |
| 12 | 树 = 连通 + 无圈 → 唯一简单路 $\Leftrightarrow$ 连通且 $m=n-1$ → 删叶归纳与叶子计数收口。 |
| 13 | 着色问色数 $\chi$，奇圈一票否决 2-色；平面图用面长与欧拉三条恒等式逼出 $m\le3n-6$，再把色数压到 6。 |
| 14 | 完美匹配是“覆盖所有人”的骨架：Hall 判存在、GS 求稳定端点、Tutte 行列式给代数判据（题型大全 14）。 |
| 15 | 无限集比大小只认双射：整数、有理数能排成一列故可数，实数对角线总漏一个故不可数，幂集永远更大。 |

**按分值看重点**：14 匹配（82）> 08 双计数（74）> 04 归纳（68）> 11 图基本（64）> 13 平面图着色（62）> 09 星星棒/鸽巢（60）> 05/10（各 48）> 06（40）> 02/07（各 36）> 12（28）> 15（20）> 03（18）> 01（16）。前六章（14、08、04、11、13、09）合计 **410 分，占 58.6%**。

---

## 四、三条复习路线（同 [00-总纲](/CSC3001-Discrete-Mathematics/final-00-overview) 第六节）

- **三天路线（60 分保底）**：01 真值表 → 02 容斥 → 04 归纳六型 → 05 递推 → 06 gcd/欧几里得 → 07 模 11 与 $\varphi$ → 11 握手、度序列 → 13 Euler 公式、$K_5$ 非平面 → 14 稳定匹配定义 → 99 速查。计数三章（08、09、10）只背模板与公式墙，不做整套题。
- **七天路线（冲 80+）**：三天路线之后补 03、08、09、10、12、15，每章做完「练习」与 00 总纲里的变体自测；最后两天按卷限时 150 分钟刷 2024F、2025F、2022Sum。
- **考前一晚（只做三件事）**：把 15 章的「公式卡」连起来默写一遍；把 [99-常用公式与结论速查](/CSC3001-Discrete-Mathematics/final-99-cheatsheet) 的公式墙与考场八条过一遍；把 [00-总纲](/CSC3001-Discrete-Mathematics/final-00-overview) 第五节的勘误表看一遍，避免照抄官方错答案。

---

## 五、分工与质检

- **lead**：读 00-总纲与 16 份 Lecture + 12 份 Tutorial 的按页文本，制定 `_notes_work/STYLE.md`，写第 01 章样板，逐章独立复跑验收，统一口径与格式，写本总览。
- **章节子代理（deepseek-v4.1-flash，6 个 Wave）**：Wave 0 样板 Ch01（lead）→ Wave 1 Ch02–04 → Wave 2 Ch05–07 → Wave 3 Ch08–10 → Wave 4 Ch11–13 → Wave 5 Ch14–15。每章一个子代理，同时读 LN/Tut 原页文本与同编号题型大全，写正文 + 一个独立可运行的验算脚本 `_notes_work/verify/chNN-*.py`，并回报 flags（官方笔误、课件笔误、口径冲突、存疑处）。
- **lead 验收**：每章交稿后独立运行章节脚本与结构校验；发现疑点直接回改题型大全（如 09.2 的变体单射方向写反已修正）或回改笔记；最后全量重跑 15 章。

**最终质检实跑结果**（`PYTHONUTF8=1 python _notes_work/tools/run_all.py` 与 `python _scripts/verify_notes.py`）：

| 检查 | 结果 |
|---|---|
| 15 个章节验算脚本 | **15 / 15 PASS**，累计 **967 项断言**，0 失败 |
| 结构校验 `verify_notes.py` | **15 个文件，0 个问题** |
| 每章模块 / Quiz / 练习 | 每章 5–7 模块；每模块至少 1 个 Quiz check（共 195 个）；每章 4 道练习（共 60 道，答案与解析齐全） |
| 术语对照 | 每章 20–25 条，合计 352 条 |
| 图片 | 未使用外部图片；以 ASCII/文字图、表格与公式为主（无裁图可缺失） |
| 勘误 flag | 官方答案 6 条（笔误/修正/补全/存疑，另 1 条“不是错误”的说明）+ 讲义原文 6 处笔误，全部写入对应章并在 00-总纲第五节汇总 |

各章验算脚本的断言数（[ok] 条）：01 28、02 117、03 62、04 58、05 62、06 83、07 88、08 94、09 31、10 99、11 52、12 17、13 78、14 28、15 70，合计 967。脚本覆盖：真值表枚举、集合恒等式穷举、偏序三性质检验、归纳/递推的数值与闭式对照、gcd/Bézout/CRT 穷举、二项式与容斥恒等式、隔板与鸽巢计数、牌型枚举 2,598,960 手牌、图同构/欧拉/着色穷举、树的等价刻画、平面图/色数枚举、稳定匹配枚举与格运算、Tutte 行列式随机检验、基数双射与对角线构造等。

---

## 六、勘误与口径（详见 [00-总纲](/CSC3001-Discrete-Mathematics/final-00-overview) 第五节与 [99-常用公式与结论速查](/CSC3001-Discrete-Mathematics/final-99-cheatsheet)）

**官方答案 / 讲义要点**（笔记正文已按正确版写并就地标注）：

1. **2022Sum Q5**：官方 $2|E|=2|V|-1$ 是笔误，应为 $2|E|=2(|V|-1)$。
2. **2023S Q7(b)**：官方“影子同色再抄色”的下界论证按字面不成立；第 13 章 7.3 给反例并改用正确改染证明，结论 $\chi(M(G))=\chi(G)+1$ 仍成立。
3. **2023F Q4**：官方解释句 “differ by at least 1” 应为 “differ by at least 2”；按 $\binom{11}{3}$ 算出的 3744 不受影响。
4. **2021F Q5(a)**：可行的是 $(3,2,1)$，$(3,3,2,1)$ 不可行；官答有修正，见第 11、12 章接口。
5. **2024F Q6(c)**：官方是排版碎片，结论按 $\bigl(2^n+(p-1)2^{n/p}\bigr)/p$。
6. **2025F Q6(c)**：官方把 15 元分配格说成只能单链或两链乘积，这一般不成立（$V$ 形理想格 5 元 × 二元链理想格 3 元就是 15 元反例）；**存疑**。第 14 章保留官方考场两段口径，同时注明需要稳定匹配格的乘积分解定理（超纲），并把它列入「六个坑」。
7. **不是官方错误**：2024F Q3(c) 的 $b_n=\frac23(1-(-\frac12)^n)$ 在 PDF 文本层被抽成 $3(1-\cdots)$，页面图正确；笔记按页面图照录。
8. **讲义原文笔误**（已在笔记中按正确版写并用 `※` 注明）：LN4.1 p.11 根式化简；LN4.1 p.34 Hadamard 猜想的 “even $n$” 应为 $4\mid n$；LN5 p.3 调和递推应为 $a_{i+1}=\frac{(i+1)a_i}{i+2}$；LN5 p.30/48 归并上界应为 $n\lceil\log_2 n\rceil$（$T_3=5$ 是反例）；LN6 p.43 “emptied exactly $t$ times” 应为 $|t|$ 次；LN8 p.16 例图 $\deg(b)=4$ 按同页边表应为 2。

**口径说明**：

- 可数：LN13 p.4 只把与 $\mathbb{Z}^+$ 等势的集合叫 countable；题型大全把有限集也算可数。第 15 章正文按 LN13 口径并在 M1 与六个坑中明示差异。
- 题型大全 09.2 变体原先写反了单射方向（$n\ge k$、$\binom nk k!$），lead 已改回 $n\le k$、$\binom kn n!=k!/(k-n)!$。
- 第 06 章按课件主线写欧几里得与唯一分解；Fermat 小定理的计数证明在 LN7 p.40–41，属第 07 章，第 06 章只做接口。第 08 章把 LN12 p.58–69 的单调路径/反射法收作方法储备；第 14 章纳入稳定匹配格、紧集与 Tutte 矩阵（题型大全 14.4–14.5 的内容，LN9 只讲到 Hall 与匹配），相关位置已标来源。

---

## 七、复跑与文件清单

```powershell
# 在 D:\University\Year 2\CSC3001 下
$env:PYTHONUTF8=1
python _scripts/verify_notes.py        # 15 个文件结构校验 → 0 个问题
python _notes_work/tools/run_all.py    # 逐章跑 15 个验算脚本 + 结构校验 → 15/15 PASS
```

| 路径 | 内容 |
|---|---|
| `复习_CSC3001_总览.md` | 本文件：总表、15 章主线、路线、分工与质检、勘误口径、复跑命令 |
| `复习_CSC3001_Ch01_PropositionalLogic.md` … `复习_CSC3001_Ch15_Cardinality.md` | 15 章复习笔记（共约 6.8 千行） |
| `_notes_work/STYLE.md` | 写作规范（结构、来源映射、硬约束、交付 JSON 格式） |
| `_notes_work/verify/ch01-*.py` … `ch15-*.py` | 15 个章节验算脚本（合计 967 项断言） |
| `_notes_work/tools/run_all.py` | 一键复跑全部脚本与结构校验 |
| `_notes_work/tools/collect_notes.py` | 抽取各章主线/模块/Quiz，生成 `_notes_work/notes_digest.json` |
| `_notes_work/text/lecture/`、`_notes_work/text/tutorial/` | 16 份 LN 与 12 份 Tutorial 的按页文本（含 `===== PAGE n =====` 标记） |
| `_scripts/verify_notes.py` | 结构校验：图片路径、公式定界、模块/Quiz/答案/术语/题型落点等 |
| `00-总纲.md`、`99-常用公式与结论速查.md`、15 章《题型大全》 | 原有真题资料，本轮只做了 00 的勘误附录、09.2 变体回改与个别笔误修正 |

**复跑实测**（2026-12-21）：`verify_notes.py` → `15 个文件，0 个问题`；`run_all.py` → `TOTAL: 15 / 15 chapters PASS`。各脚本耗时 0.0–4.7 秒，单章最长为第 10 章的 4.7 秒（枚举 2,598,960 手牌）。

> 复习笔记与《题型大全》是两套东西：这里回答“这个知识点是什么、为什么、怎么用”，题型大全回答“考试怎么问、答案怎么写、变体怎么换”。两条线用同一套章节编号，最后在真题上汇合。
