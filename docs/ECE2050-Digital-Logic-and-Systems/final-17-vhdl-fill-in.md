---
title: VHDL 与 Verilog 填空（Code Fill-in）
---

# 17 VHDL 与 Verilog 填空

> **真题分布**：F2024 Q9（4 分）· F2025s Q9（4 分）· F2025f Q9（4 分）· F2026 Q9（6 分），共 4 题 18 分
> **考频**：★★★★★（四套卷全部把这道题放在最后一页）

> **一句话**：题目给一段挖了空的 HDL 代码和一张电路图/功能表；先判断复位是同步还是异步（决定敏感表与 `if` 的嵌套顺序），再把图上的连线、表里的行逐条翻成 `<=` 语句。

## 这个课题在考什么

- 考的是"电路 ↔ 代码"的双向翻译：图上的 DFF、与门、非门，表里的"下一状态"，都要变成进程里的一行赋值。
- 位置固定：最后一页最后一大题，题干第一句必然是 "Fill in the VHDL code below to implement ..."；空数 = 分值（4 分 4 空、6 分 6 空），**先填最有把握的敏感表和复位条件**，一个空写错只丢 1 分。
- 评分只认语义：关键字拼写、`<=` 还是 `=`、`end if` 是否配对、同步/异步有没有判断对。

## 必备知识

| # | 东西 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 时钟进程（clocked process） | `process(CLK) ... end process;`，只在敏感表里的信号变化时执行 | 敏感表填错就是同步/异步判断错，本章第一失分点 |
| 2 | 上升沿判据 | `CLK'event and CLK = '1'`，等价于 `rising_edge(CLK)` | 空里已给 `and CLK'event` 时，前面只能补 `CLK = '1'` |
| 3 | 同步复位 | 复位只在时钟沿被采样：`process(CLK)`，复位判断写在沿判据**里面** | F2024、F2026 |
| 4 | 异步复位 | 复位不依赖时钟：`process(CLK, RESET)`，复位判断写在**最外层** | F2025f 的 `CLR_bar` |
| 5 | `std_logic` 字面量 | 单引号包一位：`'0'`、`'1'`；多位向量用双引号：`"00"` | 空里写 `'0'`；写成整数 `0` 类型不匹配 |
| 6 | 信号赋值 `<=` | 进程内所有 `<=` 的右值都取"进入进程时"的旧值（非阻塞） | 移位和次态方程全靠这个性质才对 |
| 7 | 相等比较 `=` | `if (RESET = '1') then` 里的 `=` 是判断，不是赋值 | 与 `<=` 混用是最常见的语法错 |
| 8 | 组件例化（port map） | `dff port map (dd(0), CLK, Q(0));` 是按声明顺序的位置映射 | F2025s 已给出，空的只是 D 端驱动 |
| 9 | 状态信号 | `signal sta : STD_LOGIC_VECTOR (1 downto 0);` 位序左高右低 | F2026 的 `sta(1)` 是高位 $S_1$ |

最需要分清的一组：**同步复位的复位信号不写进敏感表，异步复位的复位信号必须写进敏感表**。这条判断错，后面所有空都跟着错。

## 一条通式与一张归纳表

任何一道 Q9 都按这 5 步走：

1. 读题干末句，圈出 `synchronous` / `asynchronous`，以及端口名里的 `_bar`（原卷是上划线）；据此定敏感表：同步 → `(CLK)`，异步 → `(CLK, RESET)` 或 `(CLR_bar, CLK)`。
2. 定嵌套：异步复位条件放最外层（`if 复位 then ... elsif 时钟沿 then ...`）；同步复位放进时钟沿那一层里面。
3. 填沿判据：`CLK = '1' and CLK'event`；空里已给一半时补另一半。
4. 填数据/次态：看图（谁连到 D 端）或看功能表（"下一状态"那一列），一行表项 = 一个与项。
5. 语法收尾：`<=`、`'0'`、分号、`end if` 个数（等于 `if` 的层数）。

| 卷面线索 | 敏感表 | 复位判断放哪 | 其余空怎么定 |
|---|---|---|---|
| "synchronous reset" | 只写 `CLK` | 时钟沿判据的内层 | 图上的 D 端连线 |
| "asynchronous" + `CLR̄` | `CLR_bar, CLK` | `process` 第一层，时钟之前 | 功能表逐行转与项 |
| 功能表有 `SH/LD̄`、`J`、`K̄` | `CLR_bar, CLK` | 第一层 | 装载分支 + 移位分支各一组 |
| 端口声明缺 `in` / `out` | 与复位无关 | 与复位无关 | `in` / `out` + `STD_LOGIC` |
| 输出已给 `Y <= sta(1)` | — | — | 只填次态，输出不用填 |

### 填空模板（背下来）

```vhdl
-- 同步复位：敏感表只有 CLK，复位判断在沿判据里面
process (CLK)
begin
  if CLK = '1' and CLK'event then
    if (RESET = '1') then  Q <= '0';
    else                   Q <= D;
    end if;
  end if;
end process;

-- 异步复位：敏感表有复位信号，复位判断在 if 最外层
process (CLK, RESET)
begin
  if (RESET = '1') then               Q <= '0';
  elsif CLK = '1' and CLK'event then  Q <= D;
  end if;
end process;
```

### 常见错法对照表

| 错法 | 为什么错 | 正确做法 |
|---|---|---|
| 同步复位写成 `process(CLK, RESET)` | RESET 一变进程就执行，功能上变成异步复位 | 敏感表只列 `CLK` |
| 异步复位敏感表只写 `CLK` | 复位跳变不能触发进程，清零要等时钟沿 | 敏感表补上复位信号 |
| `Q = D`、`Q <= 0` | `=` 是判断不是赋值；`0` 是整数、`Q` 是 `std_logic` | 赋值写 `<=`，字面量写 `'0'` |
| 信号没声明就赋值 | 进程里给未声明的名字赋值，编译报 undeclared | 先在 `architecture` 声明区写 `signal`（如 `sta`、`dd`） |
| 沿判据写 `CLK'event and CLK='0'` | 这是下降沿 | 上升沿用 `'1'` |
| 漏 `end if` | 编译直接报错，整题零分 | 每个 `if` 一个 `end if` |

## 题型 17.1 填写同步复位 D 触发器的进程骨架（F2024 Q9）

### 识别特征

- 题干出现 "D flip-flop (DFF) with **synchronous** reset"，配图只有一个触发器，端口是 `D`、`CLK`、`RESET`、`Q`。
- 代码骨架：`process( ______ )` 后面紧跟 `if ______ and CLK'event then`，里面再套一层 `if ( ______ ) then`；4 分 = 4 个空（敏感表、沿判据、复位条件、复位值）。

### 原题

> **来源**：F2024 Q9（4 分）· PDF p13

9. (4 points) Fill in the VHDL code below to implement a D flip-flop (DFF) with synchronous reset. (If you are not familiar with VHDL, you can use Verilog HDL to implement this DFF.)

```vhdl
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity DFF is
port(D,CLK,RESET: in std_logic;
             Q: out std_logic);
end DFF;
architecture DFF_ARCH of DFF is
begin
  process( ______ )                 -- 空 ①
  begin
    if ______ and CLK'event then    -- 空 ②
      if ( ______ ) then            -- 空 ③
        ______                      -- 空 ④
      else
        Q <= D;
      end if;
    end if;
  end process;
end DFF_ARCH;
```

### 官方答案

| 空 | 答案 |
|---|---|
| ① | `CLK` |
| ② | `CLK = '1'` |
| ③ | `RESET = '1'` |
| ④ | `Q <= '0';` |

把四个空填进去，完整可编译的版本：

```vhdl
architecture DFF_ARCH of DFF is
begin
  process (CLK)                       -- ① 同步复位：只列 CLK
  begin
    if CLK = '1' and CLK'event then   -- ② 上升沿
      if (RESET = '1') then           -- ③ 高有效
        Q <= '0';                     -- ④ 复位值
      else
        Q <= D;
      end if;
    end if;
  end process;
end DFF_ARCH;
```

Verilog 对照（同步复位时敏感表里**没有** RESET）：

```verilog
module DFF (input D, CLK, RESET, output reg Q);
  always @(posedge CLK) begin        // 同步复位：只有 CLK
    if (RESET) Q <= 1'b0;
    else       Q <= D;
  end
endmodule
```

### 解题步骤

1. 题干末句是 "synchronous reset" → 复位是同步的 → RESET 不是触发事件 → 空① 的敏感表只写 `CLK`。
2. 空②在 `if ______ and CLK'event then` 里。`CLK'event` 只说明"CLK 刚发生跳变"，缺的是跳变方向 → 补 `CLK = '1'` 得上升沿。
3. 空③：看图，`RESET` 端没有小圆圈（反相标记）→ 高有效 → `RESET = '1'`。
4. 空④：复位分支要做的动作是清零，目标 `Q`、值 `'0'` → `Q <= '0';`（注意单引号、分号、`<=`）；收尾数 `end if`：两个 `if` 配两个 `end if`。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的 |
|---|---|---|
| `process (CLK)` | 同步复位的复位信号不产生触发事件，只在时钟沿被采样 | 写成 `process(CLK, RESET)` 后 RESET 一跳变进程就执行，功能变成异步复位，与题干矛盾 |
| `CLK = '1' and CLK'event` | 上升沿 = 电平为 1 且刚跳变 | 写 `CLK = '0'` 是下降沿；写 `rising_edge(CLK) and CLK'event` 语义重复 |
| `RESET = '1'` | 图上有无小圈决定有效电平，本题无小圈 | 低有效才会在端口画小圈，或题干写 $\overline{RESET}$ |
| `Q <= '0';` | 复位把输出清成 0；信号赋值用 `<=` | `Q = '0'` 是相等比较，综合器报错；`Q <= 0` 是整数，类型不匹配 |

同步与异步唯一的功能差别就在复位时机：同步复位要等下一个时钟上升沿才清零。已用 Python 行为模型验证：`RESET=1` 但没有时钟沿时 `Q` 保持不变，第一个上升沿后 `Q=0`，释放复位后再来上升沿 `Q` 才跟随 `D`。

### 易错点

1. **敏感表写成 `process(CLK, RESET)`**。这是最贵的错：一个空错，整段语义变成异步复位，后面的分析也全错。
2. **④ 写成 `Q = '0'` 或 `Q <= 0`**。前者是判断语句，后者类型不匹配，都是编译错。
3. **只在 `if RESET='1'` 里写 `Q <= '0'`，不写 `else`**。本骨架的 `else Q <= D;` 已给出，若自己补全一定要保留，否则 `D` 永远进不了触发器。
4. **撇号写成中文引号或 `^`**。`CLK'event` 的 `'` 是 VHDL 的属性运算符，必须是英文单引号。
5. **漏外层 `end if`**。两层 `if` 只写了一个 `end if` 是编译错，属于"会做但丢分"。

### 变体

- 若题干改成 "**asynchronous** reset"：敏感表 `(CLK, RESET)`，写成 `if (RESET='1') then Q<='0'; elsif rising_edge(CLK) then Q<=D; end if;`——一个 `if` + `elsif`，只有一个 `end if`。
- 若题干写 $\overline{RESET}$ 或图上带小圈：条件改 `RESET = '0'`；若 DFF 多一个使能 `EN`：沿内写成 `if EN = '1' then Q <= D; end if;`，不加 `else` 就是"不使能时保持"；若直接让写 Verilog：`always @(posedge CLK)` + 非阻塞 `<=`，判断写 `if (RESET)` 即可，不必写 `== 1'b1`。

## 题型 17.2 填写双向移位寄存器的四条次态方程（F2025s Q9）

### 识别特征

- 题干出现 "Bidirectional Shift Register (BSR)"，配图是 4 个 DFF，每个 D 端前面有一组与门 + 或门（就是 4 个 2:1 MUX）；代码里已有 `component dff` 和 4 条 `port map`，`begin` 之后是 4 条**虚线空行**。
- 4 分 = 4 条 `dd(i) <= ...` 赋值，每条 1 分。看到"component + port map 已给、只留 begin 后面空行"，就是本节。

### 原题

> **来源**：F2025s Q9（4 分）· PDF p14

9. (4 points) Assume the D flip-flop (dff) module has been designed. Fill in the VHDL code below to implement a Bidirectional Shift Register (BSR). (If you are not familiar with VHDL, you can use Verilog HDL to implement this Bidirectional Shift Register (BSR).)

```vhdl
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity BSR is
  Port ( Serial_in  : in  STD_LOGIC;
         CLK        : in  STD_LOGIC;
         RIGHT_LEFT : in  STD_LOGIC;
         Q          : out STD_LOGIC_VECTOR (3 downto 0));
end BSR;

architecture Behavioral of BSR is
  signal dd : STD_LOGIC_VECTOR (3 downto 0);
  component dff
    Port ( D : in  STD_LOGIC;
           C : in  STD_LOGIC;
           Q : out STD_LOGIC );
  end component;
begin
  ----------------------------------------   -- 空 ①
  ----------------------------------------   -- 空 ②
  ----------------------------------------   -- 空 ③
  ----------------------------------------   -- 空 ④
  DFF0: dff port map(dd(0), CLK, Q(0));
  DFF1: dff port map(dd(1), CLK, Q(1));
  DFF2: dff port map(dd(2), CLK, Q(2));
  DFF3: dff port map(dd(3), CLK, Q(3));
end Behavioral;
```

### 官方答案

```vhdl
dd(0) <= (Serial_in and RIGHT_LEFT) or (not RIGHT_LEFT and Q(1));
dd(1) <= (Q(0) and RIGHT_LEFT)      or (not RIGHT_LEFT and Q(2));
dd(2) <= (Q(1) and RIGHT_LEFT)      or (not RIGHT_LEFT and Q(3));
dd(3) <= (Q(2) and RIGHT_LEFT)      or (not RIGHT_LEFT and Serial_in);
```

把这四条填进虚线处即可编译，语义是：`RIGHT_LEFT=1` 时数据沿 Q0 → Q3 方向移动，串行位从 Q0 进入；`RIGHT_LEFT=0` 时方向相反，串行位从 Q3 进入。

Verilog 对照：

```verilog
// dff 就是 17.1 的 Verilog 版：always @(posedge C) Q <= D;
module BSR (input Serial_in, CLK, RIGHT_LEFT, output [3:0] Q);
  wire [3:0] dd;
  assign dd[0] = (Serial_in & RIGHT_LEFT) | (~RIGHT_LEFT & Q[1]);
  assign dd[1] = (Q[0] & RIGHT_LEFT)      | (~RIGHT_LEFT & Q[2]);
  assign dd[2] = (Q[1] & RIGHT_LEFT)      | (~RIGHT_LEFT & Q[3]);
  assign dd[3] = (Q[2] & RIGHT_LEFT)      | (~RIGHT_LEFT & Serial_in);
  dff DFF0 (.D(dd[0]), .C(CLK), .Q(Q[0]));
  dff DFF1 (.D(dd[1]), .C(CLK), .Q(Q[1]));
  dff DFF2 (.D(dd[2]), .C(CLK), .Q(Q[2]));
  dff DFF3 (.D(dd[3]), .C(CLK), .Q(Q[3]));
endmodule
```

### 解题步骤

1. 读 port map：`dff port map(dd(0), CLK, Q(0))` 是**位置映射**，顺序按组件声明 `(D, C, Q)`。所以 0 号触发器 D 端接 `dd(0)`、时钟接 `CLK`、输出是 `Q(0)`。四个空就是四个 D 端的驱动。
2. 认出每个 D 端的结构：`(X and RIGHT_LEFT) or (not RIGHT_LEFT and Y)`，两个与项被 `RIGHT_LEFT` 互斥选中，就是一个 2:1 MUX——`RIGHT_LEFT=1` 取 X，`=0` 取 Y。
3. 定边界：`RIGHT_LEFT=1` 时 Q0 是链头（没有"低位邻居"，串行位直接进 `Serial_in`），`=0` 时链头换成 Q3。
4. 定邻居：`RIGHT_LEFT=1` 时 Q(i) 收 Q(i−1) 的旧值；`RIGHT_LEFT=0` 时收 Q(i+1)。于是 dd(0)=`Serial_in` / `Q(1)`、dd(1)=`Q(0)` / `Q(2)`、dd(2)=`Q(1)` / `Q(3)`、dd(3)=`Q(2)` / `Serial_in`。
5. 自检：每个 `dd(i)` 的表达式里出现 Q 的下标必须与 i 相差 1，不能出现 `Q(i)` 自身（否则是保持而不是移位）；`Serial_in` 恰好出现两次（Q0、Q3 各一次）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的 |
|---|---|---|
| `(X and RIGHT_LEFT) or (not RIGHT_LEFT and Y)` | 2:1 MUX 的与或式：选择线为 1 时第一项有效，为 0 时第二项有效 | 这里在 `architecture` 体内、`process` 之外，是**并发语句**，不能写 `if` 或 `case` |
| dd(0) 的 `Serial_in` | RIGHT_LEFT=1 时 Q0 是链头，串行输入接链头 | 写 `Q(0)` 会自锁；写 `Q(-1)` 不存在 |
| dd(3) 的 `Serial_in` | RIGHT_LEFT=0 时链尾 Q3 变成链头，串行输入改接这一端 | 两端都要接 `Serial_in`，一头进一头出 |
| dd(1) 用 `Q(0)` | 移位就是"下一级拿上一级的旧值" | 用 `Q(2)` 会把移位方向反掉 |
| `not RIGHT_LEFT` | `std_logic` 的取反用 `not`，结果是 `std_logic` | 写成 `RIGHT_LEFT = '0'` 也合法，但官方写法是 `not` |

已用 Python 穷举 `RIGHT_LEFT`、`Serial_in`、`Q(3 downto 0)` 共 64 组输入，四条表达式与"RL=1 则 $Q_i'=Q_{i-1}$、RL=0 则 $Q_i'=Q_{i+1}$"的参考模型完全一致；再按 `Serial_in=1101` 逐拍模拟，得到 `1000 → 1100 → 0110 → 1011`，确认是每拍移一位。
顺带记一个 port map 的坑：组件端口叫 `C` 不叫 `CLK`。若改用名字映射，必须写 `dff port map (D => dd(0), C => CLK, Q => Q(0));`——写成 `CLK => CLK` 会报"没有名为 CLK 的端口"。

### 易错点

1. **方向搞反**：把 dd(1) 写成 `(Q(2) and RIGHT_LEFT) or ...`。判断方向最可靠的办法是先看 dd(0) 接谁——它接 `Serial_in`，说明数据从 Q0 往 Q3 走。
2. **漏掉 `not`**：`(X and RIGHT_LEFT) or (RIGHT_LEFT and Y)` 两个与项可能同时为 1，或出来恒为 1，MUX 变成常数。
3. **把 dd 当变量**：`dd` 已在 architecture 里声明为 `signal`，空行要写并发赋值 `dd(0) <= ...;`，不能写 `variable`。
4. **位置映射顺序写错 / 用 `=` 赋值**：组件声明顺序是 `(D, C, Q)`，`port map(CLK, dd(0), Q(0))` 会把时钟接到 D 端；`dd(0) = ...` 在并发区是语法错，并发赋值只能用 `<=`。

### 变体

- 若原题给的是**名字映射**的 port map：空里只需按 `D =>`、`C => CLK`、`Q =>` 对应填，注意 `C` 的名字。
- 若 `Q(0)` 被定义为最高位（位序写成 `0 to 3`）：四个表达式的下标整体镜像，`dd(0)` 变成收 `Q(1)`；若还要支持"保持"（既不左移也不右移）：引入两位模式信号，MUX 从 2:1 变成 4:1，见[第 13 章 寄存器与移位寄存器](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers)。

## 题型 17.3 填写异步清零的并行存取移位寄存器（F2025f Q9）

### 识别特征

- 题干出现 "4-Bit Parallel-Access Shift Register, where **CLR is asynchronous**"，所有控制端都带 `_bar`（`CLR_bar`、`SH_LDbar`、`K_bar`），说明是低有效；卷面还给一张功能表：行是 `SH/LD̄`、`J`、`K̄` 的组合，列是 `D0–D3` 和 `Q0–Q3` 的**下一状态**。
- 代码骨架已有 `process(CLR_bar, CLK)`、两层 `if`，只留 4 个空。看到"异步 + 功能表 + 两层 if"，就是本节。

### 原题

> **来源**：F2025f Q9（4 分）· PDF p12–13

9. (4 points) Fill in the VHDL code below to implement a 4-Bit Parallel-Access Shift Register, where $\overline{CLR}$ is asynchronous. (If you are not familiar with VHDL, you can use Verilog HDL to implement this Parallel-Access Shift Register.)

功能表（原卷表格，`X` 表示任意值，`q0–q2` 是当前值）：

| `SH/LD̄` | `J` | `K̄` | `D0` | `D1` | `D2` | `D3` | $Q_0$（次态） | $Q_1$ | $Q_2$ | $Q_3$ |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | X | X | $d_0$ | $d_1$ | $d_2$ | $d_3$ | $d_0$ | $d_1$ | $d_2$ | $d_3$ |
| 1 | 1 | 1 | X | X | X | X | 1 | $q_0$ | $q_1$ | $q_2$ |
| 1 | 1 | 0 | X | X | X | X | $\overline q_0$ | $q_0$ | $q_1$ | $q_2$ |
| 1 | 0 | 1 | X | X | X | X | $q_0$ | $q_0$ | $q_1$ | $q_2$ |
| 1 | 0 | 0 | X | X | X | X | 0 | $q_0$ | $q_1$ | $q_2$ |

> 原卷 p12–13 印出的代码是**完整的参考版**（没有残留的下划线空位）。按 4 分给 4 个空、以及题干"CLR asynchronous"的考点，本章把四个空还原为骨架里的四个判断条件；其余代码为原卷所给。

```vhdl
architecture LogicOperation of PAReg is
begin
  process ( ______ )                       -- 空 ①  敏感表
  begin
    if ( ______ ) then                     -- 空 ②  异步清零条件
      Q0 <= '0';  Q1 <= '0';  Q2 <= '0';  Q3 <= '0';
    elsif ______ then                      -- 空 ③  时钟沿判据
      if ( ______ ) then                   -- 空 ④  装载/移位选择
        Q0 <= d0;  Q1 <= d1;  Q2 <= d2;  Q3 <= d3;
      else
        Q0 <= (J and K_bar and '1') or
              (J and (not K_bar) and (not Q0)) or
              ((not J) and K_bar and Q0) or
              ((not J) and (not K_bar) and '0');
        Q1 <= Q0;  Q2 <= Q1;  Q3 <= Q2;
      end if;
    end if;
  end process;
end architecture LogicalOperation;
```

### 官方答案

| 空 | 答案 |
|---|---|
| ① | `CLR_bar, CLK` |
| ② | `CLR_bar = '0'` |
| ③ | `CLK = '1' and CLK'event` |
| ④ | `SH_LDbar = '0'` |

Verilog 对照（异步清零 → `CLR_bar` 进敏感表，且判断在 `posedge CLK` 之前）：

```verilog
module PAReg (input J, K_bar, SH_LDbar, CLR_bar, CLK,
              input D0, D1, D2, D3,
              output reg Q0, Q1, Q2, Q3);
  always @(posedge CLK or negedge CLR_bar) begin   // 异步清零
    if (!CLR_bar) begin
      Q0 <= 1'b0;  Q1 <= 1'b0;  Q2 <= 1'b0;  Q3 <= 1'b0;
    end else if (!SH_LDbar) begin                  // 并行装载
      Q0 <= D0;    Q1 <= D1;    Q2 <= D2;    Q3 <= D3;
    end else begin                                 // 串行移位
      Q0 <= (J & K_bar) | (J & ~K_bar & ~Q0) | (~J & K_bar & Q0);
      Q1 <= Q0;    Q2 <= Q1;    Q3 <= Q2;
    end
  end
endmodule
```

### 解题步骤

1. 题干写 "CLR is asynchronous" → 复位不依赖时钟 → 空① 敏感表写两个信号：`CLR_bar, CLK`。
2. 异步清零优先级最高，放在 `if` 最外层 → 空② 写清零条件。端口名带 `_bar`、表头是 $\overline{CLR}$ → 低有效 → `CLR_bar = '0'`。
3. 清完零才轮到时钟：第二个分支用 `elsif` + 上升沿判据 → 空③ `CLK = '1' and CLK'event`。
4. 时钟沿内再分两种模式，看功能表第一列：`SH/LD̄ = 0` 时 $Q = D$（并行装载），`= 1` 时移位 → 空④ `SH_LDbar = '0'`。
5. 两个分支照抄表：装载分支是表第一行 `Q0<=D0 … Q3<=D3`（原卷写小写 `d0` 也合法，VHDL 不区分大小写）；移位分支先写 `Q1<=Q0; Q2<=Q1; Q3<=Q2;`（每级收上一级旧值），$Q_0$ 的新值由 `J`、`K̄` 决定 → 表里 $Q_0$ 那列有 4 种取值（1、$\overline q_0$、$q_0$、0），每个取值一个与项，加起来就是那长长的一行。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的 |
|---|---|---|
| `process (CLR_bar, CLK)` | 异步复位的复位信号必须能被单独触发，所以要进敏感表 | 只写 `CLK` 就退化成同步复位：CLR 拉低期间状态不变，与功能表第 1 行矛盾 |
| `if (CLR_bar = '0')` 在最外层 | 异步清零优先级最高，可以打断时钟 | 写进时钟沿里面就是同步清零，同样违背 "asynchronous" |
| `elsif CLK = '1' and CLK'event` | 上升沿；用 `elsif` 表示与清零互斥 | 另起一个 `if` 会让两种条件同时成立时的行为依赖语句顺序；用 `CLK='1'` 单独判电平会在高电平期间反复执行 |
| `if (SH_LDbar = '0')` | 表第一行：`SH/LD̄=0` 是并行装载 | 极性写反（`='1'`）会把装载和移位对调 |
| `Q1 <= Q0; Q2 <= Q1; Q3 <= Q2;` | 信号赋值 `<=` 是非阻塞的，右边全是旧值 | 若用变量 `:=`，`Q2` 会拿到本拍刚更新的 `Q1`，一拍照移两位 |
| `(J and not Q0) or (K_bar and Q0)` | 上面 4 项化简后的结果，就是 JK 触发器特征方程 $Q^+=J\overline Q+\overline KQ$（$\overline K$ 即端口 `K_bar`） | 直接写 4 项也与表一致，只是长；两项更省门 |

已用 Python 穷举 `(J, K_bar, Q0)` 共 8 组：功能表、原卷 4 项表达式、化简后的 JK 形式三者完全一致（不一致 0 组）。原卷第 4 项 `((not J) and (not K_bar) and '0')` 恒为 0，可以删掉，这也说明"表里该行输出是 0"的项不必写。

### 易错点

1. **敏感表漏 `CLR_bar`**。题干已明说 asynchronous，漏写直接把这个空的分丢光，而且清零要靠时钟沿才生效。
2. **把 `if (CLR_bar='0')` 写进时钟沿分支里**。结构上变成 `if 沿 then if CLR...`，还是同步清零。
3. **`SH/LD̄` 极性反**。记住表：`=0` 装载（$Q=D$），`=1` 移位；读表时先看第一行。
4. **移位分支用错赋值语义**。在 VHDL 里只要是 `signal` + `<=` 就自动用旧值；一旦改成变量（`variable` + `:=`）就会一拍照移多位。**`elsif` 也不要写成 `else if`**：VHDL 只有 `elsif` 一个词；`if` 层数 2、`end if` 也要 2 个。

### 变体

- 若题干改成 "**synchronous** clear"：敏感表只 `CLK`，清零条件移到沿判据内层，`elsif` 变 `if`，`end if` 仍是 2 个。
- 若 $\overline{CLR}$ 改成高有效 `CLR`：条件写 `CLR = '1'`。
- 若电路没有 `J`/`K̄`，只是普通串行移位：移位分支只剩 `Q3<=Q2; Q2<=Q1; Q1<=Q0; Q0<=Serial_in;`，见[第 13 章 寄存器与移位寄存器](/ECE2050-Digital-Logic-and-Systems/final-13-registers-and-shift-registers)；若 `SH/LD̄` 只控制"装载/保持"（不装就保持）：`else` 分支不写任何赋值，或写成自赋值。

## 题型 17.4 填写 Moore 状态机的进程与端口模式（F2026 Q9）

### 识别特征

- 题干出现 "Moore FSM with **synchronous** reset"，配图是 2 位状态寄存器 + 一个与门 + 一个非门（输出直接取状态位）；代码里 `signal sta : STD_LOGIC_VECTOR (1 downto 0);` 已给，端口声明故意缺 `in` / `out`，复位分支和 `else` 分支各有两条空行。
- 6 分 = 6 个空：2 个端口模式 + 4 条赋值。看到 `sta(1 downto 0)` 和 `Y <= sta(1)`，就是本节。

### 原题

> **来源**：F2026 Q9（6 分）· PDF p21

9. (6 points) Fill in the VHDL code below to implement a Moore FSM with synchronous reset. (If you are not familiar with VHDL, you can use Verilog HDL to implement this FSM.)

![图 17-1 F2026 Q9 的原题代码框：下划线残余标出 6 个空位](img/ch17-f2026-q9-blanks.png)

*图 17-1：原卷代码框。行首的 `_` 与行尾的 `-----` 是空位残余，参考答案被印在空位上；最后一行 `end DFF_ARCH;` 是原卷笔误（见勘误）。*

```vhdl
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
entity FSM is
port(A,CLK,Reset: ______;                 -- 空 ①
                 Y: ______);              -- 空 ②
end FSM;
architecture FSM_ARCH of FSM is
  signal sta : STD_LOGIC_VECTOR (1 downto 0);
begin
  process(CLK)
  begin
    if CLK = '1' and CLK'event then
      if (Reset = '1') then
        ______                            -- 空 ③
        ______                            -- 空 ④
      else
        ______                            -- 空 ⑤
        ______                            -- 空 ⑥
      end if;
    end if;
  end process;
  Y <= sta(1);
end DFF_ARCH;
```

### 官方答案

| 空 | 答案 |
|---|---|
| ① | `in STD_LOGIC` |
| ② | `out STD_LOGIC` |
| ③ | `sta(0) <= '0';` |
| ④ | `sta(1) <= '0';` |
| ⑤ | `sta(0) <= not A;` |
| ⑥ | `sta(1) <= A and sta(0);` |

> **勘误**：原卷代码最后一行写成 `end DFF_ARCH;`，而 architecture 名是 `FSM_ARCH`（代码第 7 行）。VHDL 要求结束名与开头一致，照抄会编译报错（GHDL 实测（**先把空填上再编译**，否则会先报 `an identifier can't start with '_'`）报 `misspelling, "fsm_arch" expected`），应改为 `end FSM_ARCH;`。这是从 F2024 的 DFF 模板复制后忘改。本章四段完整代码均已用 GHDL 分析并细化通过。

Verilog 对照（同步复位 → 敏感表只有 `posedge CLK`）：

```verilog
module FSM (input A, CLK, Reset, output Y);
  reg [1:0] sta;                    // sta[1] = S1, sta[0] = S0
  always @(posedge CLK) begin       // 同步复位：没有 Reset 在敏感表里
    if (Reset) sta <= 2'b00;
    else       sta <= {A & sta[0], ~A};   // {新S1, 新S0}
  end
  assign Y = sta[1];
endmodule
```

### 解题步骤

1. 填端口模式：`A`、`CLK`、`Reset` 是送进电路的方向 → `in`；`Y` 是送出的方向 → `out`。类型跟已给的 `std_logic` 一致，写 `STD_LOGIC`。注意第一条端口后用 `;`，最后一条后用 `);`。
2. 同步复位：敏感表只有 `CLK`（已给），复位判断在沿判据内层（已给），所以只剩下复位动作。
3. 复位分支：把状态位全部清零 → `sta(0) <= '0';` 和 `sta(1) <= '0';`。两位都要清，否则会停在非法状态。
4. `else` 分支从图上读次态，按位序 `sta(1 downto 0)`：左边 `sta(1)` 是 $S_1$，右边 `sta(0)` 是 $S_0$；非门输入接 `A`、输出接 $S_0'$ → `sta(0) <= not A;`。
5. 与门的两个输入是 `A` 和从寄存器输出绕回来的 $S_0$ → `sta(1) <= A and sta(0);`。输出 `Y <= sta(1);` 已给，不用填。
6. 收尾数 `end if`：两层 `if` → 两个 `end if`。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的 |
|---|---|---|
| `in STD_LOGIC` / `out STD_LOGIC` | 端口方向由信号流向决定，类型与 `sta` 一致 | 写 `inout` 会引入双向/三态，题目电路没有双向端口 |
| `sta(0) <= '0';` / `sta(1) <= '0';` | 复位把状态清成 0，即 00 态；`sta` 是 `std_logic` 向量，按位赋值 | 写 `sta <= "00"` 语义也对，但空位是两条语句的位置，评分按行 |
| `sta(0) <= not A;` | 图上非门只接 `A`，其输出就是 $S_0'$ | 写 `not sta(0)` 等于把输出反馈到输入，状态机行为完全改变 |
| `sta(1) <= A and sta(0);` | 与门输入是 `A` 与 $S_0$（$S_0$ 从寄存器输出绕回与门） | 写成 `A and A` 或 `A or sta(0)` 都是没读对连线 |
| `Y <= sta(1);`（已给） | Moore 输出只由状态决定；`sta(1)` 是状态向量高位 $S_1$ | 若取 `sta(0)`，输出会晚一拍且含义变成"上一次输入为 0" |

用 Python 穷举 `A × 4 个状态` 验证：次态方程与电路图一致；从复位态 00 出发喂输入 `0,1,0,1`，状态序列是 `00→01→10→01→10`，`Y` 在第 2、4 拍为 1。也就是说**这个电路的 `Y` 表示"刚检测到输入序列 01"**——`Y=1` 的状态 10 只在"先来 0、再来 1"之后出现。这个观察可以用来核对答案：若你的方程喂 `0,1` 后 `Y` 不为 1，说明某条次态写错了。

### 易错点

1. **位序搞反**。`sta(1 downto 0)` 是左高右低：`sta(1)` = $S_1$（接与门）、`sta(0)` = $S_0$（接非门）。把 `not A` 写到 `sta(1)` 就是换了方程。
2. **把 `Reset` 写进敏感表**。题目明确 synchronous，`process(CLK)` 已给出，别自作主张补成 `process(CLK, Reset)`。
3. **`not A` 写成 `A'`**。VHDL 没有后缀取反；撇号是属性运算符（`CLK'event`），取反只有 `not`。
4. **复位只清一位**。只写 `sta(0) <= '0';` 会让状态停在 01，复位不彻底。
5. **照抄 `end DFF_ARCH;` 或漏 `end if`**。前者是原卷笔误，必须改成 `end FSM_ARCH;`；两层 `if` 要两个 `end if`，进程内赋值一律 `<=`。

### 变体

- 若复位低有效（端口写 $\overline{Reset}$ 或图上带小圈）：条件改 `if (Reset = '0') then`。
- 若输出改成 `Y <= sta(0)`：`Y` 变成"当前状态低位为 1"，时序上比原来早/晚一拍，含义完全不同——这也是答案核对的手段；若题干改成 **Mealy**：输出要写进 `process` 内，由状态和输入 `A` 共同决定，且不经过寄存器。
- 若状态超过 4 个：4 条 `<=` 不够用，改用 `case sta is ... end case;` 按状态逐条写次态，见[第 15 章 FSM 设计](/ECE2050-Digital-Logic-and-Systems/final-15-fsm-design)。
