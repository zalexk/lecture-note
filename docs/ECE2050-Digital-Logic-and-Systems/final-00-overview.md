---
title: 总纲（Overview）
---

# ECE2050 Final 题型大全 · 总纲

> **一句话**：把 ECE2050 四套期末卷（2024、2025 Spring、2025 Fall、2026）里的 **全部 36 道题**按课题拆成 **76 个题型**，每题给「英文原题 → 英文答案 → 中文步骤 → 答案复盘 → 易错点 → 变体」，另加 HW4–HW6 里同型的题目作补充练习。

这份笔记只做一件事：**让你在考场上遇到某道题时，能立刻认出它属于哪个题型、按哪几步写、哪一步最容易被扣分。**

---

## 一、这份笔记怎么用

### 1. 每个题型都是同一个七段结构

| 小节 | 里面有什么 | 什么时候看 |
|---|---|---|
| **识别特征** | 题目长什么样、题干里哪些词是信号 | 拿到卷子头 30 秒 |
| **原题** | 英文原题（含图、真值表），注明卷别/题号/分值/页码 | 第一次学、对答案 |
| **官方答案** | 卷子给的英文答案，原样照录 | 对答案 |
| **解题步骤** | 编号的答题骨架，**可以直接照着写** | 考前默写 |
| **答案复盘** | 把官方答案的每一行对应回一条规则，解释“为什么用这一步” | 想真正弄懂时 |
| **易错点** | 这个题型历史上最容易错的地方 | 考前最后一遍 |
| **变体** | 同一题型换数字/换问法后怎么变 | 想举一反三时 |

> 时间紧就只看「识别特征 → 解题步骤 → 易错点」，这三节是整个题型的主干。

### 2. 三种处境，三条路线

| 你还有多少时间 | 怎么用 |
|---|---|
| **7 天以上** | 按第六节的七天路线，逐章读「原题 + 解题步骤 + 答案复盘」，最后两天刷全书速查 |
| **3 天左右** | 只读高频章的「解题步骤 + 易错点」，用第七节的三天路线；不追细节推导 |
| **考前 2 小时** | 只看 [99-考前速查](/ECE2050-Digital-Logic-and-Systems/final-99-cheatsheet)：题型压缩表、公式墙、十个扣分点、时间分配 |

### 3. 这份笔记和课本、和期中笔记的关系

- **与 `Midterm题型大全/`**：期中范围（Ch1–Ch6）在期末卷里会以“小题”的形式反复出现，两套笔记内容重叠的部分，以本书的期末视角为准；需要更细的概念推导时回查期中对应章。
- **与 `ECE2050-Chap7~11-课堂笔记.md`**：课堂笔记讲“概念与推导”，本书讲“卷面怎么答”。看不懂某一步为什么对时，先回课堂笔记补概念，再回来看「答案复盘」。
- **与官方答案**：官方答案有错的题，本书用 `> **勘误**` 标出，并给出正确写法与验证方式——**考场上请写本书的版本**。汇总见第五节。

---

## 二、考试信息

| 项目 | 情况 |
|---|---|
| 时长 / 满分 | 120 分钟 / 100 分（四套卷一致） |
| 题量 | 9 道大题，其中第 1 题是 10 句判断，第 9 题是 VHDL/Verilog 填空 |
| 题型分布 | 第 1 题判断（10 分）；第 2–3 题数制/编码/布尔（18–22 分）；第 4–8 题组合与时序设计（55–60 分）；第 9 题 HDL 填空（4–6 分） |
| 卷面特点 | 每道大题内部都是 2–5 个连续小问，**前一问的答案通常是后一问的输入**；第一问错了会连坐 |
| 高频章 | 数制转换、补码、标准式、K-map、计数器设计、时序分析、FSM、数字钟、VHDL 填空——几乎每套卷都有 |
| 低频章 | 浮点（2 套卷各 1 小问）、存储器（仅 2026 卷）、键盘编码器（仅 2024 卷）——但不能放弃，卷面分值不低 |

> **一条经验**：期末卷 9 道题里有 7 道能在本书找到“几乎一模一样的题型”。把「解题步骤」默写到能背，比多做十道新题有用。

---

## 三、各章速览

| 章 | 文件 | 题型数 | 真题出处（卷·题号，分值） | 考频 |
|---|---|---|---|---|
| 01 | `01-数制与编码转换.md` | 5 | F2024 Q2(1)（3 分）｜ F2025s Q2(2)(3)（6 分）｜ F2025f Q2（9 分）｜ F2026 Q2(1)（3 分） — 共 5 题 21 分 | ★★★★★ |
| 02 | `02-补码与有符号算术.md` | 5 | F2024 Q2(2)（3 分）｜ F2024 Q2(3)（4 分）｜ F2025s Q2(1)（3 分）｜ F2025f Q3(2)（4 分）｜ F2026 Q2(3)（3 分） — 共 5 题 17 分 | ★★★★★ |
| 03 | `03-浮点与校验编码.md` | 2 | F2025s Q3(1)（5 分）｜ F2026 Q2(2)（3 分） — 共 2 题 8 分 | ★★★☆☆ |
| 04 | `04-布尔代数化简.md` | 2 | F2025s Q3(2)（5 分）｜ F2025f Q3(1)（4 分） — 共 2 题 9 分 | ★★★☆☆ |
| 05 | `05-标准形式与逻辑互转.md` | 5 | F2024 Q3（10 分）｜ F2025s Q4(1)(2)（6 分）｜ F2025f Q3(3)（4 分） — 共 3 题 6 小问 20 分 | ★★★★☆ |
| 06 | `06-卡诺图与门级实现.md` | 4 | F2025f Q4(1)(2)(3)（13 分）｜ F2026 Q3(1)(2)（5 分） — 两套卷共 18 分，全部落在同一条流水线上：BCD 输入 → 真值表 → K-map → 最小 SOP → 门电路 | ★★★★☆ |
| 07 | `07-译码器MUX与编码器.md` | 3 | F2025s Q4(3)（4 分）｜ F2026 Q3(3)（5 分）｜ F2026 Q3(4)（5 分） — 共 3 题 14 分 | ★★★☆☆ |
| 08 | `08-加法器与奇偶校验电路.md` | 3 | F2024 Q6(1)（3 分）｜ F2024 Q6(2)（4 分）｜ F2024 Q6(3)（5 分） — 共 1 题 3 小问 12 分（原卷 p7–p8） | ★★★★☆ |
| 09 | `09-锁存器与触发器.md` | 7 | F2026 Q7（12 分，p16–p17）｜ HW4 Q1–Q5（p1–p5）｜ 共 6 道题（F2026 Q7 一个题包含 4 小问、计 12 分），本章拆成 7 个题型 | ★★★☆☆ |
| 10 | `10-时序参数与约束.md` | 3 | 两套期末卷共 18 分（F2025f Q8(5)(6) 6 分、F2026 Q4(1)(2)(3) 12 分），外加 HW5 Q2(4)(5) 两小问（原卷未标分值）。三套卷共用同一张触发器／门延迟参数表，考的只有三件事：判 Mealy 还… | ★★★★☆ |
| 11 | `11-同步时序电路分析.md` | 6 | F2024 Q7（15 分）｜ F2025s Q7（15 分）｜ F2025f Q8(1)–(4)（16 分）｜ HW6 Q4 ｜ HW4 Q7 — 共 5 题 46 分（作业不计分） | ★★★★★ |
| 12 | `12-同步计数器设计.md` | 3 | F2024 Q5（10 分）｜ F2025s Q5（15 分）｜ HW6 Q1（作业题）共 3 题 25 分 | ★★★☆☆ |
| 13 | `13-寄存器与移位寄存器.md` | 8 | F2024 Q4（10 分，p4–p5）｜ F2025f Q7（10 分，p8–p9）｜ F2024 Q8（19 分，p10–p12）｜ HW4 Q6（p6）｜ HW5 Q1（p1） — 共 5 题，3 道期末真题合计 39 分，本章拆成… | ★★★☆☆ |
| 14 | `14-计数器应用与数字钟.md` | 5 | F2025f Q6（7 分，p7）｜ HW6 Q2（p2）｜ F2025s Q6（12 分，p8–p9）｜ F2026 Q8（12 分，p18–p20）｜ HW6 Q3（p3）｜ 共 5 题，期末卷面占 31 分 | ★★★★★ |
| 15 | `15-FSM设计.md` | 5 | F2025s Q8（15 分）｜ F2025f Q5（13 分）｜ F2026 Q5（15 分）｜ HW5 Q2(1)–(3) ｜ HW5 Q3。共 3 道期末大题 43 分，另加 2 道作业题。 | ★★★★★ |
| 16 | `16-存储器与逻辑阵列.md` | 2 | F2026 Q6（9 分，p14–15）｜ HW6 Q5（作业，4 小问，p5） — 共 1 道大题 + 1 道作业；概念句散见 F2024 Q1(6)(7)(10)、F2025s Q1(9)(10) | ★★☆☆☆ |
| 17 | `17-VHDL与Verilog填空.md` | 4 | F2024 Q9（4 分）｜ F2025s Q9（4 分）｜ F2025f Q9（4 分）｜ F2026 Q9（6 分），共 4 题 18 分 | ★★★★★ |
| 18 | `18-概念判断题.md` | 4 | F2024 Q1（10 分，p1）｜ F2025s Q1（10 分，p1）｜ F2025f Q1（10 分，p1）｜ F2026 Q1（10 分，p1）｜ 共 4 道题、40 句判断（每题 10 句 × 1 分） | ★★★★★ |


## 四、按卷子索引：先做哪套卷？

> 复习顺序建议：**先做 2024 与 2025 Fall**（题型最标准），再用 **2025 Spring** 练综合，最后用 **2026** 实战模拟（最新、最像本年考题）。

### Final 2024

| 题号 | 分值 | 内容（章） | 去这里 |
|---|---|---|---|
| Q1 | 10 | 第 18 章 概念判断题 | [18](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement) |
| Q2 | 10 | 第 1 章 数制与编码转换、第 2 章 补码与有符号算术 | [1](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion)、[2](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic) |
| Q3 | 10 | 第 5 章 标准形式与逻辑互转 | [5](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) |
| Q4 | 10 | 第 13 章 寄存器与移位寄存器（含键盘编码器） | [13](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| Q5 | 10 | 第 12 章 同步计数器设计 | [12](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) |
| Q6 | 12 | 第 8 章 加法器与奇偶校验电路 | [8](/ECE2050-Digital-Logic-and-Systems/final-08-adders-and-parity) |
| Q7 | 15 | 第 11 章 同步时序电路分析 | [11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) |
| Q8 | 19 | 第 13 章 寄存器与移位寄存器（含键盘编码器） | [13](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| Q9 | 4 | 第 17 章 VHDL 与 Verilog 填空 | [17](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in) |

### Final 2025 Spring

| 题号 | 分值 | 内容（章） | 去这里 |
|---|---|---|---|
| Q1 | 10 | 第 18 章 概念判断题 | [18](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement) |
| Q2 | 9 | 第 1 章 数制与编码转换、第 2 章 补码与有符号算术 | [1](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion)、[2](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic) |
| Q3 | 10 | 第 3 章 浮点与校验编码、第 4 章 布尔代数化简 | [3](/ECE2050-Digital-Logic-and-Systems/final-03-floating-point-and-codes)、[4](/ECE2050-Digital-Logic-and-Systems/final-04-boolean-algebra) |
| Q4 | 10 | 第 5 章 标准形式与逻辑互转、第 7 章 译码器、多路选择器与编码器 | [5](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms)、[7](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders) |
| Q5 | 15 | 第 12 章 同步计数器设计 | [12](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) |
| Q6 | 12 | 第 14 章 计数器应用：分频、模 N 与数字钟 | [14](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| Q7 | 15 | 第 11 章 同步时序电路分析 | [11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) |
| Q8 | 15 | 第 15 章 有限状态机（FSM）设计 | [15](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| Q9 | 4 | 第 17 章 VHDL 与 Verilog 填空 | [17](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in) |

### Final 2025 Fall

| 题号 | 分值 | 内容（章） | 去这里 |
|---|---|---|---|
| Q1 | 10 | 第 18 章 概念判断题 | [18](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement) |
| Q2 | 9 | 第 1 章 数制与编码转换 | [1](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion) |
| Q3 | 12 | 第 2 章 补码与有符号算术、第 4 章 布尔代数化简、第 5 章 标准形式与逻辑互转 | [2](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic)、[4](/ECE2050-Digital-Logic-and-Systems/final-04-boolean-algebra)、[5](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms) |
| Q4 | 13 | 第 6 章 卡诺图与门级实现 | [6](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) |
| Q5 | 13 | 第 15 章 有限状态机（FSM）设计 | [15](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| Q6 | 7 | 第 14 章 计数器应用：分频、模 N 与数字钟 | [14](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| Q7 | 10 | 第 13 章 寄存器与移位寄存器（含键盘编码器） | [13](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| Q8 | 22 | 第 10 章 时序参数与约束、第 11 章 同步时序电路分析 | [10](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)、[11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) |
| Q9 | 4 | 第 17 章 VHDL 与 Verilog 填空 | [17](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in) |

### Final 2026

| 题号 | 分值 | 内容（章） | 去这里 |
|---|---|---|---|
| Q1 | 10 | 第 18 章 概念判断题 | [18](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement) |
| Q2 | 9 | 第 1 章 数制与编码转换、第 2 章 补码与有符号算术、第 3 章 浮点与校验编码 | [1](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion)、[2](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic)、[3](/ECE2050-Digital-Logic-and-Systems/final-03-floating-point-and-codes) |
| Q3 | 15 | 第 6 章 卡诺图与门级实现、第 7 章 译码器、多路选择器与编码器 | [6](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)、[7](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders) |
| Q4 | 12 | 第 10 章 时序参数与约束 | [10](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters) |
| Q5 | 15 | 第 15 章 有限状态机（FSM）设计 | [15](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| Q6 | 9 | 第 16 章 存储器与逻辑阵列 | [16](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) |
| Q7 | 12 | 第 9 章 锁存器与触发器 | [9](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| Q8 | 12 | 第 14 章 计数器应用：分频、模 N 与数字钟 | [14](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| Q9 | 6 | 第 17 章 VHDL 与 Verilog 填空 | [17](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in) |

### 作业（补充练习，非期末原题）

| 卷 | 题号 | 内容（章） | 去这里 |
|---|---|---|---|
| HW4 | Q1 | 第 9 章 锁存器与触发器 | [9](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| HW4 | Q2 | 第 9 章 锁存器与触发器 | [9](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| HW4 | Q3 | 第 9 章 锁存器与触发器 | [9](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| HW4 | Q4 | 第 9 章 锁存器与触发器 | [9](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| HW4 | Q5 | 第 9 章 锁存器与触发器 | [9](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops) |
| HW4 | Q6 | 第 13 章 寄存器与移位寄存器（含键盘编码器） | [13](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| HW4 | Q7 | 第 11 章 同步时序电路分析 | [11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) |
| HW5 | Q1 | 第 13 章 寄存器与移位寄存器（含键盘编码器） | [13](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers) |
| HW5 | Q2 | 第 10 章 时序参数与约束、第 15 章 有限状态机（FSM）设计 | [10](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)、[15](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| HW5 | Q3 | 第 15 章 有限状态机（FSM）设计 | [15](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| HW6 | Q1 | 第 12 章 同步计数器设计 | [12](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) |
| HW6 | Q2 | 第 14 章 计数器应用：分频、模 N 与数字钟 | [14](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| HW6 | Q3 | 第 14 章 计数器应用：分频、模 N 与数字钟 | [14](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications) |
| HW6 | Q4 | 第 11 章 同步时序电路分析 | [11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) |
| HW6 | Q5 | 第 16 章 存储器与逻辑阵列 | [16](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays) |

## 五、官方答案勘误汇总

四套卷的官方解答**不是全对**。下表把本书发现的问题集中列出，共 12 处。考场上一律按“应改为”写。

| # | 卷·题 | 官方答案写的 | 考场上应当写 | 性质 | 详见 |
|---|---|---|---|---|---|
| 1 | F2024 Q2(1) | 推导行把题干抄成 $10.1010101001_2$，再得 $2.1244_8=2.2\text{A}4_{16}$ | 以题干 $10.0010101001_2$ 为准，答案仍是 $2.1244_8$、$2.2\text{A}4_{16}$ | 抄写漏一位（**答案本身对**） | [01](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion) |
| 2 | F2024 Q7(4) | 第 (4) 问标成 "(5)"；"all rights are on twice" | 按 (4) 编号；每盏灯在一个循环里亮 2 个状态，数值 0.4 s 正确 | 编号与拼写笔误（数值对） | [11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) |
| 3 | F2025s Q3(2) | 化简某行末尾多写一个右括号 $A+C))$ | $A(B+\overline B)(B+C)+B(A+\overline A)(A+C)$ | 排版笔误 | [04](/ECE2050-Digital-Logic-and-Systems/final-04-boolean-algebra) |
| 4 | F2025s Q5(3) | $D_0$ 含冗余项 $\overline Q_2Q_0$ | $D_0=\overline Q_2Q_1+\overline Q_1Q_0$ | 未化简到最小 SOP | [12](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) |
| 5 | F2025s Q5(3) | 未用状态 $000$ 当作 0，导致 $000\to000$ 自锁 | 用 don't-care 重圈，$000\to011$ 可自启动 | 设计缺陷（会锁死） | [12](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design) |
| 6 | F2025f Q5(2) | 状态表只有 7 行，`S1 1 0` 重复且自相矛盾 | 补成 8 行：第 6 行应为 `S0 1 0 → S0 0`，并补 `S0 0 0 → S0 0` | 排版造成的重复/缺行 | [15](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| 7 | F2025f Q5(3) | $Y=\overline SAB+\overline S\overline AB$ | $Y=\overline SB$（等价但更简） | 未化简（写两项不算错） | [15](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design) |
| 8 | F2026 Q3(2) | $Y=A'B+A'CD$（未用 don't-care） | $Y=B+CD$（3 个文字、2 个门） | 未用 X 圈图，非最简 | [06](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps) |
| 9 | F2026 Q3(3) | 文字称合并门为 "5-input OR gate" | 5 输入 **NAND**（与低有效输出配套） | 图与文字矛盾（按图与逻辑） | [07](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders) |
| 10 | F2026 Q4(3) | $30+2\times35=100$ ps（用了 $t_{pd}$） | $30+2\times25=80$ ps（hold 用 $t_{cd}$），结论仍 satisfy | 概念错误：hold 走最短路径 | [10](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters) |
| 12 | F2024 Q7(1) | p9 图上 F2 的 $J$ 端前画成带输出小圈的与非门 | $J_2=Q_3+Q_1$（OR），按图 $J_2=\overline{Q_3Q_1}$ 只能得到 4 态循环但与官方表冲突 | 题图门符号画错（答案正确） | [11](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis) |
| 11 | F2026 Q9 | 代码末行 `end DFF_ARCH;` | `end FSM_ARCH;`（architecture 名为 FSM_ARCH，照抄会编译错误） | 复制模板后忘改 | [17](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in) |

> 另有 **1 处存疑但不算勘误**：F2024 Q8(2) 官方行/列编码器答案 `001`/`000` 与图上箭头位置对不上（考卷沿用教材原图）。官方答案按“按下 key 'push' 时行 1、列 0”给出，考场照官方答案写即可，方法见 [第 13 章](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers)。

> 使用方式：做完一套卷对答案时，先看这张表——如果你的答案与官方不同而与本表一致，说明你对了，不要改。

---

## 六、复习路线

### 路线 A：还有 7 天（推荐）

| 天 | 内容 | 具体动作 |
|---|---|---|
| 第 1 天 | 第 01–03 章（数制、补码、浮点） | 每章读「原题 + 步骤」，把 5 个题型的手算各做一遍；补码那章务必手算到位 |
| 第 2 天 | 第 04–06 章（布尔、标准式、K-map） | 这三章是同一道大题的三段，连着读；K-map 每题自己画一遍 |
| 第 3 天 | 第 07–08 章（译码器/MUX、加法器） | 记 74HC138 与 8→1 MUX 的接法模板；门数与文字数双目标 |
| 第 4 天 | 第 09–10 章（锁存器/触发器、时序参数） | 波形题要自己画；时序参数把“最长路径 setup、最短路径 hold”两张题练熟 |
| 第 5 天 | 第 11–13 章（时序分析、计数器、寄存器） | 时序分析是期末最大的一道题；计数器的 D/JK 激励方程要会推 |
| 第 6 天 | 第 14–16 章（数字钟、FSM、存储器） | 数字钟把进位/装载逻辑整理成一张表；FSM 完整走一遍“状态图→编码→方程→电路” |
| 第 7 天 | 第 17–18 章 + 99 速查 + 一套整卷 | 上午背 VHDL 填空模板与 40 句判断；下午限时 120 分钟做一套卷，晚上对答案并回查错题所在章 |

### 路线 B：还有 3 天

| 天 | 内容 |
|---|---|
| 第 1 天 | 第 01–06 章只做「解题步骤」；18 章判断表通读一遍 |
| 第 2 天 | 第 07–13 章，重点 10、11、12 三章（时序题占分最多） |
| 第 3 天 | 第 14–17 章 + 99 速查；限时做 2026 卷，对答案只看错题 |

### 路线 C：考前 2 小时

1. 先花 40 分钟看 [99-考前速查](/ECE2050-Digital-Logic-and-Systems/final-99-cheatsheet) 的题型压缩表与公式墙。
2. 再花 50 分钟看「官方答案勘误汇总」（第五节）与各章「易错点」。
3. 最后 30 分钟默写三套模板：K-map 三步、时序分析五步、VHDL 填空模板。

---

## 七、记号约定

| 记号 | 含义 |
|---|---|
| `Qn` / `Qn(x)` | 第 n 大题 / 第 n 大题的第 x 小问 |
| `F2024`、`F2025s`、`F2025f`、`F2026` | 2024、2025 Spring、2025 Fall、2026 四套期末卷 |
| `HW4`–`HW6` | 对应作业卷，作为同型补充练习，不是期末原题 |
| `pNN` | 原卷 PDF 的页号（便于回查截图） |
| `X` / `d`（don't-care） | 不会出现的输入组合，可当作 0 或 1 来圈 K-map |
| `Q̄`（上划线） | 取反，等价于 `Q'` 或 `NOT Q`；文本里上划线常被吃掉，一律看截图 |
| `★`×1–5 | 考频（★★★★★ = 四套卷都考；★☆☆☆☆ = 只在作业里出现） |
| `SOP` / `POS` | 积之和（与或式）/ 和之积（或与式） |
| `→` | 状态转移：`000→100` 表示下一拍进入 100 |

---

## 八、题型总索引


**第 01 章 数制与编码转换**（[文件](/ECE2050-Digital-Logic-and-Systems/final-01-number-systems-and-conversion)）

| 编号 | 题型 |
|---|---|
| 01.1 | 二进制小数写成八进制和十六进制 |
| 01.2 | 任意 R 进制数与十进制互转 |
| 01.3 | 十进制转 BCD 与 BCD 加法 |
| 01.4 | 定点数表示 |
| 01.5 | Gray 码转二进制 |

**第 02 章 补码与有符号算术**（[文件](/ECE2050-Digital-Logic-and-Systems/final-02-twos-complement-and-signed-arithmetic)）

| 编号 | 题型 |
|---|---|
| 02.1 | 把负十进制数写成定长补码 |
| 02.2 | 补码加法：符号位当普通数据位一起加 |
| 02.3 | 补码减法：把减数取补，改成加法 |
| 02.4 | 补码乘法：符号单独定，绝对值按无符号乘 |
| 02.5 | 判溢出：同号相加、异号结果 |

**第 03 章 浮点与校验编码**（[文件](/ECE2050-Digital-Logic-and-Systems/final-03-floating-point-and-codes)）

| 编号 | 题型 |
|---|---|
| 03.1 | 把十进制浮点数写成 IEEE 754 单精度 |
| 03.2 | 两个 IEEE 754 单精度数做加减 |

**第 04 章 布尔代数化简**（[文件](/ECE2050-Digital-Logic-and-Systems/final-04-boolean-algebra)）

| 编号 | 题型 |
|---|---|
| 04.1 | 把带长杠的反变量式子化简到最简 SOP |
| 04.2 | 剥掉多重横杠并把 XOR 展开成最简 SOP |

**第 05 章 标准形式与逻辑互转**（[文件](/ECE2050-Digital-Logic-and-Systems/final-05-canonical-forms)）

| 编号 | 题型 |
|---|---|
| 05.1 | 列真值表并读出 1 的行 |
| 05.2 | 建真值表、写标准 POS（文字场景） |
| 05.3 | 数 0 行把积之和写成标准 POS |
| 05.4 | 乘开括号把和之积写成标准 SOP |
| 05.5 | 补全和项变量写成标准 POS |

**第 06 章 卡诺图与门级实现**（[文件](/ECE2050-Digital-Logic-and-Systems/final-06-karnaugh-maps)）

| 编号 | 题型 |
|---|---|
| 06.1 | 由文字描述写 4 变量真值表 |
| 06.2 | 用 K-map 求最小 SOP |
| 06.3 | 用最少 NAND 门实现最小 SOP |
| 06.4 | 写 AND-OR 表达式并两级实现 |

**第 07 章 译码器、多路选择器与编码器**（[文件](/ECE2050-Digital-Logic-and-Systems/final-07-decoders-mux-encoders)）

| 编号 | 题型 |
|---|---|
| 07.1 | 用 74HC138 实现标准 POS |
| 07.2 | 用 3→8 译码器实现 SOP（含门外补变量） |
| 07.3 | 用 8→1 MUX 实现四变量函数 |

**第 08 章 加法器与奇偶校验电路**（[文件](/ECE2050-Digital-Logic-and-Systems/final-08-adders-and-parity)）

| 编号 | 题型 |
|---|---|
| 08.1 | 用与或异或门搭 1 位全加器 |
| 08.2 | 用 4 个全加器搭 4 位行波进位加法器 |
| 08.3 | 用全加器与 4 位加法器搭 5 输入奇偶发生器/校验器 |

**第 09 章 锁存器与触发器**（[文件](/ECE2050-Digital-Logic-and-Systems/final-09-latches-and-flip-flops)）

| 编号 | 题型 |
|---|---|
| 09.1 | 填 NAND 锁存器（S̄R̄ latch）的功能表 |
| 09.2 | 用 S̄R̄ 锁存器 + 门搭带 EN 的 D 锁存器 |
| 09.3 | 用 D 锁存器搭"下降沿触发 + 同步复位"的 D 触发器 |
| 09.4 | 用 D 触发器 + 门搭 JK 触发器（触发器转换） |
| 09.5 | 给 CLK/D 波形，分别画锁存器与触发器的输出（latch vs flop） |
| 09.6 | 设计"时钟下降沿产生极窄正脉冲"的电路 |
| 09.7 | 给 CLK/Reset/D 波形画异步复位触发器的输出 |

**第 10 章 时序参数与约束**（[文件](/ECE2050-Digital-Logic-and-Systems/final-10-timing-parameters)）

| 编号 | 题型 |
|---|---|
| 10.1 | 判断 FSM 是 Mealy 还是 Moore |
| 10.2 | 数最长路径，求最高时钟频率（验证 setup） |
| 10.3 | 数最短路径，验证 hold |

**第 11 章 同步时序电路分析**（[文件](/ECE2050-Digital-Logic-and-Systems/final-11-sequential-analysis)）

| 编号 | 题型 |
|---|---|
| 11.1 | 求 JK 电路的激励方程、次态表与状态图 |
| 11.2 | 读灯序列并计算累计时间 |
| 11.3 | 分析 T 触发器电路（含控制输入 X） |
| 11.4 | 分析 JK 计数器（8 状态 / 格雷码） |
| 11.5 | 分析带输入 X 的 JK 时序电路 |
| 11.6 | 分析门电路并画波形（NAND + RC 单稳态） |

**第 12 章 同步计数器设计**（[文件](/ECE2050-Digital-Logic-and-Systems/final-12-counter-design)）

| 编号 | 题型 |
|---|---|
| 12.1 | 用两个 D 触发器设计模 3 同步计数器 |
| 12.2 | 从波形反推并重建 3 位同步计数器 |
| 12.3 | 为指定计数序列推导 JK 激励逻辑 |

**第 13 章 寄存器与移位寄存器（含键盘编码器）**（[文件](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers)）

| 编号 | 题型 |
|---|---|
| 13.1 | 按 RIGHT/LEFT 波形逐拍填双向移位寄存器状态表 |
| 13.2 | 补全双向移位寄存器的左移接线并写逐拍状态 |
| 13.3 | 用 74ACT165 引脚图接 8 位循环右移寄存器 |
| 13.4 | 键盘扫描系统：按键时 ring counter 与行/列编码器输出 |
| 13.5 | 把 100 MHz 分频成 5 kHz（模 20000 计数器） |
| 13.6 | 按键位置 → ROW/COLUMN 编码器输出（6 位键码） |
| 13.7 | 单稳态脉宽怎么改（R/C 与 t≈kRC） |
| 13.8 | 用 6 个 JK 触发器实现 key code register |

**第 14 章 计数器应用：分频、模 N 与数字钟**（[文件](/ECE2050-Digital-Logic-and-Systems/final-14-counter-applications)）

| 编号 | 题型 |
|---|---|
| 14.1 | 按 D 触发器级联画分频波形（求 $Q_A/Q_B/f_{out}$、数分频级数） |
| 14.2 | 按规则表逐拍画可逆十进制计数器波形 |
| 14.3 | 数字钟：读值、"去掉一个门还能不能工作"、12→24 小时制改造 |
| 14.4 | 用十进制计数器模块搭模 N 计数器（模 6 / 模 60 / 模 12） |
| 14.5 | 24 小时钟的进位逻辑（写使能表达式 + 填时刻表） |

**第 15 章 有限状态机（FSM）设计**（[文件](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design)）

| 编号 | 题型 |
|---|---|
| 15.1 | 从文字描述定状态、画状态图与状态转移表 |
| 15.2 | Mealy 蜗牛：检测 "10"（F2025s Q8） |
| 15.3 | Moore 蜗牛：检测 "10"（F2026 Q5） |
| 15.4 | 给状态图：判机型、写编码表与方程（F2025f Q5） |
| 15.5 | 重叠检测 "110"（HW5 Q3） |

**第 16 章 存储器与逻辑阵列**（[文件](/ECE2050-Digital-Logic-and-Systems/final-16-memory-and-logic-arrays)）

| 编号 | 题型 |
|---|---|
| 16.1 | 六段显示译码器：写译码表并画 ROM 点阵 |
| 16.2 | 读 ROM 点阵：写输出字、求最小 SOP、算容量、判高阻 |

**第 17 章 VHDL 与 Verilog 填空**（[文件](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in)）

| 编号 | 题型 |
|---|---|
| 17.1 | 填写同步复位 D 触发器的进程骨架（F2024 Q9） |
| 17.2 | 填写双向移位寄存器的四条次态方程（F2025s Q9） |
| 17.3 | 填写异步清零的并行存取移位寄存器（F2025f Q9） |
| 17.4 | 填写 Moore 状态机的进程与端口模式（F2026 Q9） |

**第 18 章 概念判断题**（[文件](/ECE2050-Digital-Logic-and-Systems/final-18-concept-judgement)）

| 编号 | 题型 |
|---|---|
| 18.1 | F2024 Q1：定义关键词被换掉（错句最多的一份） |
| 18.2 | F2025s Q1：数字换算题（能用算式判的占一半） |
| 18.3 | F2025f Q1：术语对照题（定义成对出现） |
| 18.4 | F2026 Q1：最新一卷（三句与 F2025f 重复） |

---

## 九、下一步

- 考前最后 2 小时：直接打开 [99-考前速查](/ECE2050-Digital-Logic-and-Systems/final-99-cheatsheet)
- 想按卷子刷题：回到第四节的按卷子索引
- 想补概念：`ECE2050-Chap7~11-课堂笔记.md`；想练期中范围：`Midterm题型大全/`
