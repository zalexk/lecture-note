---
title: ECE2050 精华笔记 · 总览
---

# ECE2050 精华笔记 · 总览

> **一句话**：把 11 章 Lecture 课件（共 481 页）压成 11 篇能在一周内读完的精华笔记——只留概念、机制、公式、判断标准与考法指向。
> **覆盖范围**：`ECE2050-Chap1`–`Chap11` 的 Lecture 课件（按你的选择，不含 VHDL / Vivado Tutorial）。
> **配套手册**：[期中题型大全](/ECE2050-Digital-Logic-and-Systems/midterm-00-overview) · [期末题型大全](/ECE2050-Digital-Logic-and-Systems/final-00-overview)

---

## 一、这份笔记怎么用

### 1. 每章都是同一套六块 + 跨章联系

| 部分 | 里面有什么 | 什么时候看 |
|---|---|---|
| **节（4.1、4.2…）** | 概念、机制、公式、小例子，块尾标 `（讲义 p.N）` | 第一遍补概念 |
| **考法** | 一句话：这个知识点考试怎么问、去题型大全哪一章练 | 想押题时 |
| **公式卡** | 本章公式一页表：名字 / 公式 / 什么时候用 | 刷题前默写 |
| **答题三步** | 本章最典型题型的答题骨架 | 考前背模板 |
| **练习** | 4–6 道小自测，答案和解析紧跟题目 | 读完自测 |
| **易错点 + 术语对照** | 「误区 → 正确」表；中英术语表 | 考前最后一遍 |

### 2. 三种时间预算

| 你还有多少时间 | 怎么用 |
|---|---|
| **7 天左右** | 按本文件第四节的「复习路线 A」逐章读，每章读完做「练习」；最后一天 = [99-考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet) + 一套整卷 |
| **3 天左右** | 每章只读「概念块 + 公式卡 + 易错点」，跳过推导与例子；第 3 天刷 99 |
| **考前 2 小时** | 按第四节「复习路线 C」：先过 [99-考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet) 的公式墙与判断表，再回 11 章易错点与公式卡，最后默写三张模板 |

### 3. 它和题型大全怎么分工

- **精华笔记（本套）**：回答「**这个知识点是什么、为什么、公式长什么样**」。范围是全部 11 章 Lecture 课件。
- **[题型大全](/ECE2050-Digital-Logic-and-Systems/final-00-overview)**：回答「**这道题在卷面上怎么写答案**」。共 12 章期中 + 18 章期末、143 个题型，含英文原题、参考答案（官方答案；个别卷为自算并验算）、解题步骤与勘误。
- 推荐顺序：**先读一章精华笔记 → 遇到 `> **考法**` 链接就跳到对应题型看真题** → 回来看下一节。基础差时先懂知识，再学答题。
- 课件与笔记冲突：以课件为准；课件没明说、为帮助理解补充的说明或推断会用 `※` 标出。

---

## 二、课程地图：一条主线串起 11 章

```
模拟世界（连续）
   │ 量化、编码——Chap1 为什么要数字化
   ▼
0/1 与数制（Chap2） → 逻辑门（Chap3）
   ▼
布尔代数与化简（Chap4） → 组合逻辑设计（Chap5） → 组合构件（Chap6）
   ▼            （以上“无记忆”：输出只看当前输入）
加上记忆：锁存器 / 触发器（Chap7） → 移位寄存器（Chap8） → FSM（Chap9） → 计数器（Chap10）
   ▼
存储器与逻辑阵列（Chap11）
```

| 层次 | 章 | 回答的问题 | 这一层你能做出来的东西 |
|---|---|---|---|
| 导入 | 01 | 数字系统是什么？为什么分层次？ | 说清 bit、逻辑电平、组合 / 时序、设计流程 |
| 表示 | 02 | 数、负数、小数、编码怎么用 0/1 表示？ | 做进制转换、补码运算、IEEE 754、BCD、Gray、校验 |
| 门 | 03 | 最基本的逻辑门有哪些？电压怎么变成 1/0？ | 读真值表、算噪声容限、看传输特性 |
| 化简 | 04 | 怎样把一个逻辑式压到最简？ | 用布尔规则 / K-map 化到最简 SOP、POS |
| 设计 | 05 | 从一段文字需求怎么走到电路？ | 真值表 → K-map → 带校验的电路 |
| 构件 | 06 | 加法器、比较器、译码器、MUX 怎么用？ | 用小芯片搭大功能、算延迟、看毛刺 |
| 存储 | 07 | 1 bit 的记忆怎么来？ | 区分锁存器 / 触发器，算建立时间 / 保持时间 |
| 变换 | 08 | 数据怎么串并转换？ | 画 SISO/SIPO/PISO/PIPO 波形，用 Johnson/ring 计数 |
| 控制 | 09 | 状态机怎么设计？时钟能跑多快？ | 状态图 → 状态表 → 方程 → 电路，算 $f_{\max}$ |
| 计数 | 10 | 数脉冲的电路怎么设计？ | 行波 / 同步 / 可逆 / 级联计数器、数字钟 |
| 阵列 | 11 | 大量 bit 怎么组织成存储器？ | ROM / RAM / PLA / LUT / FPGA 的读图与设计 |

---

## 三、11 章速览

| 章 | 文件 | 核心问题 | 对应题型大全 |
|---|---|---|---|
| 01 | [01-数字系统与逻辑导论](/ECE2050-Digital-Logic-and-Systems/essence-01-introduction) | 数字系统是什么、为什么数字化、抽象如何分层 | 期中 04、12；期末 18 |
| 02 | [02-数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems) | 进制转换、补码运算、IEEE 754、BCD/Gray、校验 | 期中 01、02、03；期末 01、02、03 |
| 03 | [03-逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates) | 有哪几种门、电平和噪声容限怎么判 | 期中 04、11；期末 10、18 |
| 04 | [04-布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra) | 布尔定律、DeMorgan、SOP/POS、K-map | 期中 05、06、07、08；期末 04、05、06 |
| 05 | [05-组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design) | 从需求到真值表、K-map、最简电路的完整流程 | 期中 05、06、07、08；期末 06、07、08 |
| 06 | [06-组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks) | 加法器 / 比较器 / 译码器 / 编码器 / MUX 与延迟 | 期中 07、08、09、10、11；期末 06、07、08 |
| 07 | [07-时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design) | 锁存器与触发器：为什么能记住 1 bit | 期末 09、10、18 |
| 08 | [08-移位寄存器](/ECE2050-Digital-Logic-and-Systems/essence-08-shift-registers) | 串 / 并移位、双向寄存器、Johnson 与环形计数器 | 期末 13、14、18 |
| 09 | [09-有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm) | Moore/Mealy、状态编码、设计七步、时序约束 | 期末 10、11、15；另引期中 11 的延迟概念 |
| 10 | [10-计数器](/ECE2050-Digital-Logic-and-Systems/essence-10-counters) | 行波 / 同步 / 可逆计数器、级联、分频、数字钟 | 期末 12、14 |
| 11 | [11-存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/essence-11-memory-arrays) | RAM/ROM、位单元、ROM 点阵、PLA、LUT、FPGA | 期末 16、18 |

---

## 四、复习路线

### 路线 A：还有 7 天（推荐）

| 天 | 读 | 动手 |
|---|---|---|
| 第 1 天 | 01、02 | 02 章练习里的进制转换与补码各手算一遍 |
| 第 2 天 | 03、04 | 默写布尔规则与 K-map 圈组规则；做 04 章练习 |
| 第 3 天 | 05、06 | 读 06 的构件表（加法器、比较器、译码器、MUX），背 74HC 系列接法 |
| 第 4 天 | 07 | 自己画 D 触发器时序图；区分 latch 与 flip-flop |
| 第 5 天 | 08、09 | 画 Moore / Mealy 状态图；算一次 $f_{\max}$ |
| 第 6 天 | 10、11 | 同步计数器设计六步做一遍；读 ROM 点阵与 PLA |
| 第 7 天 | [99-考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet) + 一套整卷 | 限时 120 分钟做 2026 卷，只看错题回到对应章 |

### 路线 B：还有 3 天

- 第 1 天：01–04 的「公式卡 + 易错点 + 练习」。
- 第 2 天：05–07 的「公式卡 + 易错点」；重点看 04、06、07。
- 第 3 天：08–11 速读 + 99 考前速查 + 限时一套卷。

### 路线 C：考前 2 小时

1. 40 分钟：[99-考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet) 的公式墙与判断表。
2. 50 分钟：11 章的「易错点」与「公式卡」。
3. 30 分钟：默写三张模板——组合逻辑设计五步、FSM 七步、时序约束两式。

> 两条 2 小时路线二选一：上面这条是「回章看易错点 + 默写」；只想带一张纸、不翻章节的，用 [99-考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet) 第五节的路线（判断表 → 公式墙 → 答题骨架 → 十条丢分点，时段已排满 120 分钟）。

---

## 五、记号约定

| 记号 | 含义 |
|---|---|
| `（讲义 p.12）` | Lecture 课件第 12 页（页码为 PDF 页序） |
| `※` | 本套笔记为帮助理解补充的说明或推断，不是课件原话 |
| `$...$` | 行内 KaTeX 公式；`$$...$$` 为独立公式 |
| `> **考法**` | 这个知识点怎么考 + 去题型大全哪一章练 |
| 期中 05.2 / 期末 06.1 | 题型大全的「章.题型」编号（章号分别属于两套手册） |
| F2024 / F2025s / F2025f / F2026 | 四套期末卷的缩写（见 [期末总纲](/ECE2050-Digital-Logic-and-Systems/final-00-overview)） |

---

## 六、边界与说明

- **范围**：只提炼 11 章 Lecture；VHDL / Vivado 两份 Tutorial 不在本套内（VHDL 相关考点可看 [期末 17 VHDL 与 Verilog 填空](/ECE2050-Digital-Logic-and-Systems/final-17-vhdl-fill-in)）。
- **不重复原题**：每章只给 `> **考法**` 一句话 + 链接；英文原题、参考答案、完整步骤在题型大全里。
- **官方答案勘误**：四套期末卷共 12 处，详见 [期末总纲](/ECE2050-Digital-Logic-and-Systems/final-00-overview) 第五节；本套不重复列。
- **数字与公式**：用 Python 复算或对照课件页核验；课件没明说的补充说明或推断以 `※` 标出，所附页码指向相关课件页。
- **页数**：11 章课件合计 481 页（不含 Chap3 速查表 2 页）。

---

## 七、全部章节

1. [01-数字系统与逻辑导论](/ECE2050-Digital-Logic-and-Systems/essence-01-introduction) —— 数字化、抽象、门与布尔、组合 / 时序的全景。
2. [02-数制系统](/ECE2050-Digital-Logic-and-Systems/essence-02-number-systems) —— 进制转换、补码、IEEE 754、BCD、Gray、校验。
3. [03-逻辑门与电特性](/ECE2050-Digital-Logic-and-Systems/essence-03-logic-gates) —— 8 种门（含缓冲器 BUF）、电平、噪声容限、门族与逻辑族。
4. [04-布尔代数与逻辑化简](/ECE2050-Digital-Logic-and-Systems/essence-04-boolean-algebra) —— 公理与规则、DeMorgan、SOP/POS、K-map。
5. [05-组合逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-05-combinational-design) —— AND-OR / AOI / XOR、奇偶校验、don't care。
6. [06-组合逻辑基本构件](/ECE2050-Digital-Logic-and-Systems/essence-06-building-blocks) —— 加法器、比较器、译码器、编码器、MUX、延迟。
7. [07-时序逻辑设计](/ECE2050-Digital-Logic-and-Systems/essence-07-sequential-design) —— SR/D/JK 锁存器与触发器、建立 / 保持时间。
8. [08-移位寄存器](/ECE2050-Digital-Logic-and-Systems/essence-08-shift-registers) —— SISO/SIPO/PISO/PIPO、双向寄存器、Johnson / ring。
9. [09-有限状态机](/ECE2050-Digital-Logic-and-Systems/essence-09-fsm) —— Moore/Mealy、编码、七步设计、时序约束。
10. [10-计数器](/ECE2050-Digital-Logic-and-Systems/essence-10-counters) —— 行波 / 同步 / 可逆、截断与毛刺、级联、数字钟。
11. [11-存储器与逻辑阵列](/ECE2050-Digital-Logic-and-Systems/essence-11-memory-arrays) —— RAM/ROM、点阵记法、PLA、LUT、FPGA。

**最后一页**：[99-考前速查](/ECE2050-Digital-Logic-and-Systems/essence-99-cheatsheet) —— 全书公式墙、判断表与十个扣分点。

---

*本套笔记由 Lecture 课件 + 既有课堂笔记 + 期中 / 期末题型大全交叉核对后提炼；课件没明说的补充说明或推断以 `※` 标出。*

