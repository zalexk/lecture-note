---
title: 11 哈希（Hashing）
---

# 11 哈希

> **真题分布**：23JA 1(3)（3 分，p2）、1(4)（3 分，p2–3）、23JA 2(1)–(5)（各 3 分，共 15 分，p4）；22SP 6(1)–(4)（$2+2+3+3=10$ 分，p2）—— 共 4 题 31 分。
> **考频**：★★★☆☆（11 套卷里能确证 2 套；但 23JA 一次给出 6 分选择 + 15 分建表大题，占全卷 21%，比图论那道 18 分还重）

> **一句话**：哈希在卷面上只有三副面孔——选择题问「这活儿哈希干不干得了」，建表题让同一组 7 个键在链地址 / 线性探测 / 双哈希下各落一次槽，证明题只考「2-universal 推 universal」那一个对角求和。

## 这个课题在考什么

哈希这一章，卷面从来不问「什么是哈希表」。它给 7 个键、一个 $m=11$，让你用三种冲突策略各建一次表；再给两个定义，让你证一条包含关系；最后用一道 10 分的四小问，问装填因子叫什么、最坏能有多坏。全部是「按定义执行 + 数数」，没有一行代码，也不需要任何算法设计。

建表题的分值分布是 $3+3+3$，三问共用同一组键 $6, 12, 34, 29, 18, 17, 19$ 和同一个 $m=11$，只有冲突策略在换。出题人的意图很直白：同一个键集在三种策略下落点完全不同——34 在链地址法落槽 1、线性探测落槽 2、双哈希落槽 7；18 在链地址法落槽 7、线性探测落槽 8、双哈希干脆绕回槽 0。三张表都填对，才说明你懂的是「探测序列」，不是背下来的答案。

21 分意味着什么：23JA 全卷 100 分，第 1 大题 9 个选择共 27 分，哈希占其中 6 分；第 2 大题 15 分整道都是哈希。合起来 21 分，是全卷单一课题的最高分。原因是哈希是整份卷子里唯一「不看算法思想、只看执行是否精确」的题——会就是 15 分全拿，错一个槽后面全错。

| 卷面出现形式 | 实际要求 | 通常分值 |
|---|---|---|
| `which patterns ... suggest that a hash data structure could provide a significant speed-up` | 认出「重复查找」这一类；最大/最小值不属于 | 3 |
| `not a property that you expect a well-designed hash function to have` | 认出「对每个数据集都均匀打散」是不可能的要求 | 3 |
| Use chaining with $h(k)=k\bmod 11$ and show the table | 算 $h(k)$，同槽挂链，画满 11 个槽 | 3 |
| `Use linear probing ... show the table` | 冲突顺延 +1，逐键记探测次数 | 3 |
| Use double hashing with $h(k,i)=(h(k)+i\cdot h_2(k))\bmod 11$ | 算两个哈希，按 $i$ 递推 | 3 |
| Prove that if $H$ is 2-universal, then it is universal | 对角线上 $n$ 项求和，得 $1/n$ | 3 |
| `Show that the converse ... is not true by a counter example` | 造 $n=2$ 的两函数族 | 3 |
| $k/N$ is the definition of a term / resize the table to $2N$ | 装填因子；$\Theta(k+N)$ | 2–3 |

**与其它章节的接口**：槽数组本身就是[第 02 章](final-02-arrays-and-memory-layout.md)的数组，$h(k)$ 算出来的是下标；链地址法的每条链就是[第 03 章](final-03-linked-lists.md)的单链表，插在链首是 $O(1)$；「哈希为什么替代不了排序」要对照[第 05 章](final-05-comparison-sorting.md)的比较下界；「哈希不能做范围查询、最值、前驱后继」要对照[第 09 章](final-09-binary-search-tree.md)的有序性；期望 $O(1)$ 的推导用的是[第 01 章](final-01-complexity-and-recursion.md)的期望线性性。

**口径说明**：题库清单章表里的 `X6(10)` 与 22SP 6 的题面、分值、四个小问完全一致（separate chaining、N buckets、k items、10 分），按同一题处理，本章只写一次。

## 必备知识

| # | 概念 | 定义 / 公式 | 卷面上怎么用 |
|---|---|---|---|
| 1 | 哈希表（hash table） | 用 $h(k)$ 把键直接映到槽，期望 $O(1)$ 查找 | 建表题的容器；题目给的 $m$ 就是槽数 |
| 2 | 哈希函数（hash function） | $h: U\to\{0,1,\ldots,m-1\}$，确定性、易算、均匀 | 每题要算的第一列 |
| 3 | 除法散列（division method） | $h(k)=k\bmod m$ | 23JA 三小问全用它 |
| 4 | 乘法散列（multiplication method） | $h(k)=\lfloor m\cdot(kA\bmod 1)\rfloor$，$A\approx 0.618$ | 换哈希函数时的替代；$m$ 不必是素数 |
| 5 | $m$ 的选取 | 取素数，且远离 $2$ 的幂 | 若 $m=2^p$，$k\bmod m$ 只取 $k$ 的低 $p$ 位 |
| 6 | 装填因子（load factor） | $\alpha=k/N$（链地址）；$\alpha=n/m$（开放寻址） | 22SP 6(1)；判断性能、决定是否扩容 |
| 7 | 链地址法（separate chaining） | 每个槽挂一条链，冲突就挂链上 | 23JA 2(1)；$\alpha$ 可以大于 1 |
| 8 | 线性探测（linear probing） | $h(k,i)=(h(k)+i)\bmod m$，$i=0,1,2,\ldots$ | 23JA 2(2)；会产生一次聚集 |
| 9 | 二次探测（quadratic probing） | $h(k,i)=(h(k)+c_1i+c_2i^2)\bmod m$ | 减轻一次聚集；$m$ 取素数且 $\alpha\le 1/2$ 才保证有槽 |
| 10 | 双哈希（double hashing） | $h(k,i)=(h_1(k)+i\cdot h_2(k))\bmod m$ | 23JA 2(3)；步长随键变 |
| 11 | 互素条件 | $\gcd(h_2(k),m)=1$ 且 $h_2(k)\ne 0$ | 否则探测序列提前循环，键插不进去 |
| 12 | 再哈希（rehashing） | 表满或 $\alpha$ 超阈值时建 $2m$ 的新表，逐键重算 | 22SP 6(4)；均摊 $O(1)$ |
| 13 | universal 族 | 对任意 $x\ne y$：$P[h(x)=h(y)]\le 1/n$ | 23JA 2(4)(5) 的定义 |
| 14 | 2-universal 族（strongly universal） | 对任意 $x\ne y$、任意 $a,b$：$P[(h(x),h(y))=(a,b)]=1/n^2$ | 推出 universal；反例说明不可逆 |
| 15 | 平均查找长度（ASL） | 成功 / 失败查找的期望探测次数 | 建表题常见的附加一问 |

**第一件容易混的事：$\alpha$ 能不能过 1，取决于冲突策略。** 链地址法里 $\alpha=k/N$ 是「平均链长」，$k\gt N$ 完全合法，只是链变长、查找从 $O(1)$ 退到 $O(\alpha)$；开放寻址里每个槽最多放一个键，$\alpha=n/m$ 必须小于 1，工程上超过 0.7 就扩容，否则探测次数爆炸——线性探测成功查找约 $\frac{1}{2}(1+\frac{1}{1-\alpha})$，$\alpha=0.9$ 时约 5.5 次，$\alpha=0.5$ 时只要 1.5 次。

**第二件：除法散列的 $m$ 为什么必须是素数。** 若 $m=2^p$，则 $k\bmod m$ 只保留 $k$ 的最低 $p$ 位，高位全部丢弃；一群低位相同的键（比如都是 4 的倍数，或者都是 1000 的倍数）会整整齐齐撞进少数几个槽。取素数（且不接近 2 的幂）能让 $k$ 的每一位都参与运算。双哈希的 $h_2$ 还额外要求与 $m$ 互素，理由见 §11.4。

**第三件：探测次数从 1 开始数。** 「探测次数」是检查过的槽数，包括最后成功的那一次。线性探测里它等于 $(\text{落槽}-h(k))\bmod m+1$；双哈希里等于「冲突次数 $i$ 加 1」。23JA 2(2) 的 7 个键合计 14 次探测，平均 2.0——这个数比表本身更容易被扣分。

**第四件：universal 说的是一件事，2-universal 说的是 $n^2$ 件事。** universal 只约束「两个键撞在一起」的总概率，也就是联合分布对角线上 $n$ 个格子之和；2-universal 把 $n^2$ 个格子每一个都钉成 $1/n^2$。所以 2-universal $\Rightarrow$ universal 是一行求和，反过来不成立（§11.6 的两函数族）。

> **本章口诀**：键模素数定首槽，冲突顺延看策略；步长与表长必须互素，$\alpha$ 过 1 只能挂链。

## 一条通式与一张归纳表

**通式（做题流程）**：

1. 读题定三件事：表长 m、哈希函数 h、冲突策略。三者任一读错，整张表作废。
2. 先把每个键的 $h(k)$ 单独算出来，列成一行（7 个键就是 7 次取模）。这一步慢一点，后面全靠它。
3. 按题目给的插入顺序逐个落槽，不要按数值大小排。顺序决定链上次序，也决定线性探测的每次顺延。
4. 边落槽边填「键 → $h(k)$ → 探测次数 → 落槽」四列表；探测次数 = 检查过的槽数。
5. 最后画 $m$ 个槽的终表，空槽写 `–`。槽 0 和槽 $m-1$ 必须出现，数一遍格子数等于 $m$。
6. 三项自检：元素总数等于键数；开放寻址没有两个键同槽；链地址法每条链按插入顺序。

**归纳表（拿到题先对号）**：

| 卷面这句话 | 题型 | 一句话规则 | 去哪 |
|---|---|---|---|
| `suggests that a hash data structure could provide a significant speed-up` | 11.1 | 只有「重复查找」算，最值不算 | §11.1 |
| `not a property ... well-designed hash function` | 11.1 | 「对每个数据集都均匀」不可能 | §11.1 |
| Use chaining with $h(k)=k\bmod 11$ | 11.2 | 只算 $h(k)$，冲突挂链，槽号不变 | §11.2 |
| Use linear probing with $h(k)=k\bmod 11$ | 11.3 | 冲突 $+1$ 顺延，记探测次数 | §11.3 |
| Use double hashing with $h(k)+i\cdot h_2(k)$ | 11.4 | 步长 $=h_2(k)$，与 $m$ 必须互素 | §11.4 |
| Prove that if $H$ is 2-universal, then it is universal | 11.5 | 对角线上 $n$ 项各 $1/n^2$，和为 $1/n$ | §11.5 |
| `Show that the converse ... is not true` | 11.6 | $n=2$、两个函数、对角线 $1/2$ | §11.6 |
| $k/N$ is the definition of a term / resize to $2N$ | 11.7 | 装填因子；$\Theta(k+N)$ | §11.7 |

## 题型 11.1 哈希函数：能加速什么，什么性质不该有

### 识别特征

- 纯文字选择题，2–3 分，通常排在整卷第一大题的前半段（23JA 是第 1 大题的第 3、4 小问）。
- 关键词：`suggests that a hash data structure could provide a significant speed-up`、`not a property that you expect a well-designed hash function to have`。
- 选项全是自然语言短句，没有公式；可能多选（题干带 `check all that apply`）。

### 原题

> **来源**：23JA 1(3)（3 分）· PDF p2

```text
3) Which of the following patterns in a computer program suggests that a hash data
structure could provide a significant speed-up (check all that apply)?
A. Repeated maximum computations
B. Repeated lookups
C. Repeated minimum computations
D. None of the other options
```

> **来源**：23JA 1(4)（3 分）· PDF p2–p3

```text
4) Which of the following is not a property that you expect a well-designed hash function
to have?
A. The hash function should “spread out” every data set (across the buckets/slots of the
hash table).
B. The hash function should “spread out” most (i.e., “non-pathological”) data sets
(across the buckets/slots of the hash table).
C. The hash function should be easy to store (constant space or close to it).
D. The hash function should be easy to compute (constant time or close to it).
```

原卷 1(4) 的选项 D 印在第 3 页页首，与 A–C 分在两页；抄题时按 A/B/C/D 顺序写全即可。

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

**1(3)：B.** Only repeated lookups are served by a dictionary in expected $O(1)$. A hash table keeps no order, so it answers maximum / minimum queries no faster than a full scan.

**1(4)：A.** No deterministic hash function can spread out *every* data set. With $m$ slots, any $m+1$ keys must collide by the pigeonhole principle, so a bad data set always exists for a fixed $h$ (with $h(k)=k\bmod 11$, the keys $0, 11, 22, \ldots$ all land in slot $0$). A well-designed function only promises good behaviour on non-pathological inputs; the "every data set" guarantee is recovered by randomising $h$, and even then the probability is over the choice of $h$, not over the data. B, C and D are exactly the three properties we do expect: spread most data sets, constant space, constant time.

### 解题步骤

1. 1(3) 先把四个选项翻译成「数据结构要回答什么问题」：最大值 → 需要全序；最小值 → 需要全序；查找 → 只需要「键 → 值」的映射。哈希表只有映射，没有顺序。
2. 题干有 `check all that apply`，说明可能多选；本题只有 B 成立。D 是「以上都不是」的兜底项，选了 B 就不能选 D。
3. 1(4) 逐条问「这一条能不能被一个反例打掉」。A 立刻被打掉：固定 h 之后，m 个槽里塞 m+1 个键，必有两个同槽——这是抽屉原理，与 h 设计得多好无关。
4. B 与 A 只差一个词（most / every），这就是本题的题眼。出题人把两个版本并排放，考的就是你会不会读限定词。
5. C、D 是哈希函数的两条工程要求：函数本身要 $O(1)$ 空间存（不能存一张查表）、$O(1)$ 时间算。两条都成立，所以两条都不该选。
6. 3 分题写「选项 + 一行理由」即可，不要展开成散文。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 1(3) B | 哈希表是字典：insert / search / delete 期望 $O(1)$，不做顺序统计 | 堆能 $O(1)$ 取最值，但那不是哈希；有序数组能 $O(1)$ 取最值，代价是插入 $O(n)$ |
| 1(3) 不选 A、C | max/min 需要全序，哈希把顺序打散了 | 不能因为「哈希快」就说它什么都快；快的是「按键取值」这一种操作 |
| 1(4) A | 抽屉原理：m 个槽装 m+1 个键必有碰撞 | 不能选 B；B 说的是 most / non-pathological，正是好哈希的定义 |
| 1(4) 不选 C、D | 存 $O(1)$、算 $O(1)$ 都是期望的性质 | 把「not a property」读成「property」是本题唯一失分点 |

> **验证**：概念题，按教材定义逐条对照，无需求值；A 的反例由抽屉原理直接构造（m 个槽、m+1 个键），不需要脚本。

### 易错点

1. 把 1(4) 读成「应该具备的性质」→ 选 B。下笔前先把题干里的 `not` 圈出来。
2. 1(3) 选 A 或 C，理由是「取最值也要比较很多次」。哈希表根本没有顺序，取最值只能全表扫 $O(n)$，比堆慢。
3. 1(3) 同时选 B 和 D。D 是互斥的兜底项，与 B 不能并存。
4. 1(4) 认为「均匀打散每个数据集」只是很难、不是不可能 → 用 m+1 个键的抽屉原理一句话打死，不要留「也许可以」的余地。

### 变体

- 问法换成 `which application is NOT suitable for a hash table` → 答案变成范围查询、找第 k 小、按序遍历。
- 换成 `which is required for the hash function to be efficient` → 只答「易算 + 均匀」，不要答「有序」或「单射」。
- 换成多选 `which of the following are properties of a good hash function` → B、C、D 全选。
- 键集换成任何数据都不影响答案：只要问的是「能不能对所有数据集均匀」，答案永远是「不能」。

## 题型 11.2 链地址法建表

### 识别特征

- 题干给一串键 + 表长 $m$，动词是 Use chaining with $h(k)=\ldots$ and show the table。
- 只要求「写出表」，不要求探测次数（写了不扣分，还能顺手拿 ASL 的分）。
- 这一问永远是同一道大题的第 1 小问，后面紧跟线性探测与双哈希，三者共用同一个键集。

### 原题

> **来源**：23JA 2(1)（3 分）· PDF p4

```text
2. [15 marks] Assume that we have a sequence of 7 keys: 6, 12, 34, 29, 18, 17, 19 and the
size of the hash table is m = 11.

1) [3 marks] Use chaining with h(k) = k%11 and show the table after inserting the above
keys.
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

The seven hash values are $6, 1, 1, 7, 7, 6, 8$. Inserting in the given order and appending each colliding key to the tail of its chain:

| Key | $h(k)=k\bmod 11$ | Slot | Position in chain | Comparisons |
|---|---|---|---|---|
| 6 | 6 | 6 | 1 | 1 |
| 12 | 1 | 1 | 1 | 1 |
| 34 | 1 | 1 | 2 | 2 |
| 29 | 7 | 7 | 1 | 1 |
| 18 | 7 | 7 | 2 | 2 |
| 17 | 6 | 6 | 2 | 2 |
| 19 | 8 | 8 | 1 | 1 |

The resulting table:

| Slot | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Chain | – | $12\to 34$ | – | – | – | – | $6\to 17$ | $29\to 18$ | 19 | – | – |

The load factor is $\alpha=7/11\approx 0.64$: three chains of length $2$ and one of length $1$, so the average successful search costs $(1+1+2+1+2+2+1)/7=10/7\approx 1.43$ comparisons.

### 解题步骤

1. 先画 11 个槽，标 0–10，全部写「空」。槽数一定等于 m，少写一个就丢分。
2. 算 7 个 $h(k)$：$6\bmod 11=6$、$12\bmod 11=1$、$34\bmod 11=1$、$29\bmod 11=7$、$18\bmod 11=7$、$17\bmod 11=6$、$19\bmod 11=8$。
3. 按题目给的顺序 6, 12, 34, 29, 18, 17, 19 插入，不要按数值排序。顺序决定链上的次序，也就决定比较次数。
4. 空槽直接放；非空槽挂到链尾。若教材用头插，就在卷面上写一句 `inserted at the head`，两种约定都算对，但必须写明。
5. 画表：链用 $12\to 34$ 写，空槽写 `–`。11 格对齐，别漏 0 和 10。
6. 收尾补两个数：$\alpha=7/11\approx 0.64$；成功查找平均比较次数 $=10/7\approx 1.43$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 槽 1 是 $12\to 34$ | $34\bmod 11=1$，与 12 同槽，挂在链尾 | 不能把 34 顺延到槽 2；顺延是开放寻址的做法，链地址法不挪槽号 |
| 槽 6 是 $6\to 17$ | $17\bmod 11=6$，与 6 同槽 | 不能因为槽 7 已经有 29、18 就把 17 塞到 7；槽号只由 $h(k)$ 决定 |
| 槽 9、10 为空 | 没有键的 $h(k)$ 等于 9 或 10 | 不能因为「17 看起来该靠后」就编一个槽；表上每个数都要有 $h(k)$ 支撑 |
| $\alpha=7/11\approx 0.64$ | 装填因子 = 键数 / 槽数 | 不能写 11/7；$\alpha$ 是「每个槽平均装几个键」 |

> **验证**：与 `_final_work/answers/ch11.md` 的已核对表逐行一致；槽号用 $k\bmod 11$ 手算复核，各链长度之和必须等于 7。

### 易错点

1. 把 34 顺延到槽 2（把链地址法当成线性探测）。链地址法里冲突只影响链，不影响槽号。
2. 槽数写成 10 或 12。$m=11$ 就是 0–10 共 11 格，画完数一遍。
3. 按数值大小挂链（写成 $1: 34\to 12$）。题目给的顺序是 6, 12, 34, …，34 后到，只能挂在 12 后面。
4. 只画非空槽。把 0–10 全列出来、空槽写 `–`，比只写四个非空槽更难被判漏。

### 变体

- 改成头插（`insert at the head`）→ 链变成 $34\to 12$、$17\to 6$、$18\to 29$，$\alpha$ 不变，ASL 不变（链长相同，总比较次数一样）。
- 换成 $h(k)=(7k)\bmod 11$ 这类线性变换 → 先把 7 个新槽号全部重算一遍再挂链，方法一个字都不变。
- 加问「删除 12 的代价」→ 链地址法是 $O(1)$（已知前驱）或 $O(\text{链长})$（只给键），没有开放寻址的 tombstone 问题。
- 加问「最坏查找」→ $\Theta(k)$：全部键撞进同一条链。

## 题型 11.3 线性探测建表与探测次数

### 识别特征

- 题干 Use linear probing with $h(k)=k\bmod 11$ and show the table。
- 与 11.2 共用同一组键、同一个 m，只有冲突策略换了；一定紧跟在链地址法之后。
- 有时额外要求 `number of probes` 或平均查找长度，那就必须逐键记探测次数。

### 原题

> **来源**：23JA 2(2)（3 分）· PDF p4

```text
2) [3 marks] Use linear probing with h(k) = k%11 and show the table after inserting the
above keys.
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

The probe sequence for key $k$ is $h(k), h(k)+1, h(k)+2, \ldots$ modulo $11$; the search stops at the first empty slot.

| Key | $h(k)$ | Probes | Slot |
|---|---|---|---|
| 6 | 6 | 1 | 6 |
| 12 | 1 | 1 | 1 |
| 34 | 1 | 2 | 2 |
| 29 | 7 | 1 | 7 |
| 18 | 7 | 2 | 8 |
| 17 | 6 | 4 | 9 |
| 19 | 8 | 3 | 10 |

The resulting table:

| Slot | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Key | – | 12 | 34 | – | – | – | 6 | 29 | 18 | 17 | 19 |

The total number of probes is 14, so the average successful-search cost is $14/7=2.0$ with $\alpha=7/11\approx 0.64$.

### 解题步骤

1. 画出 11 个槽，标 0–10。
2. 逐个算 $h(k)$ 并落槽；每检查一个槽就记一次探测，**包括最后成功的那一次**。
3. 遇到占用就 $+1$（到 11 回 0），继续检查，直到空槽。四个冲突键的走法：34 从 1 顺延到 2（2 次）；18 从 7 到 8（2 次）；17 从 6 一路 $6\to 7\to 8\to 9$（4 次）；19 从 8 一路 $8\to 9\to 10$（3 次）。
4. 画最终表，空槽写 `–`。
5. 校验三个数：非空槽 7 个；探测次数之和 $1+1+2+1+2+4+3=14$；$\mathrm{ASL}=14/7=2.0$。
6. 补一句删除规则：若把 12 直接置空，查 34 时会在槽 1 停下并误判「不存在」，所以删除要留 tombstone（`DELETED` 标记）。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 34 落槽 2、探测 2 次 | $h(34)=1$ 被 12 占，顺延 $+1$ 到 2 | 不能跳到槽 7（那是把 $h_2$ 当步长了）；线性探测的步长恒为 1 |
| 17 探测 4 次 | $6\to 7\to 8\to 9$，前三个都被占 | 数成 3 次是漏了起点；探测次数 = 检查过的槽数，不是交换次数 |
| 19 落槽 10 | 8 被 18 占、9 被 17 占，10 空 | 不能绕回槽 0；10 已经空了，$i$ 就停在那里 |
| 合计 14、ASL 2.0 | $1+1+2+1+2+4+3=14$，除以 7 个键 | 不能写 7（那是键数）；ASL 的分子是总探测次数，不是总冲突次数（12） |

> **验证**：与 `_final_work/answers/ch11.md` 的已核对表逐行一致；另可用恒等式「探测次数 $=(\text{落槽}-h(k))\bmod 11+1$」逐行复算：34 → $(2-1)+1=2$，18 → $(8-7)+1=2$，17 → $(9-6)+1=4$，19 → $(10-8)+1=3$，四项全中。

### 易错点

1. 探测次数从 0 开始数 → 全部少 1，ASL 从 2.0 变成 1.0。第一次检查起点就算 1 次。
2. 34 落槽 2 却写「探测 1 次」。位置对、次数错，是这一问最常见的半对半错。
3. 把顺延写成 $+i^2$ → 那是二次探测。线性探测是 $(h(k)+i)\bmod m$，每步只加 1。
4. 删除时直接置空 → 之后查 34 会在槽 1 中断。要么写 tombstone，要么说明「删除后把后续元素重新插入」。

### 变体

- 改成二次探测 $h(k,i)=(h(k)+i^2)\bmod 11$：34 从 1 到 2（2 次）；18 从 7 到 8（2 次）；17 从 6 撞 6、撞 7 后跳到 $6+4=10$（3 次）；19 从 8 撞 8 后到 9（2 次）。总探测 12 次，$\mathrm{ASL}=12/7\approx 1.71$——比线性探测的 14 次更好，因为二次探测跳过了被占的槽。
- 把 m 换成 13 或换一组键 → 槽号全部重算，流程不变；注意 m 变素数仍保证有解。
- 加问「查找失败的平均探测次数」→ 从 h(k) 数到第一个空槽为止；本题空槽是 0、3、4、5，七个键各自的失败代价可以逐一数出来。
- 加问「为什么线性探测会聚集」→ 一段被占的连续区间会越滚越长，落进这段区间的键都要走到区间末尾。

## 题型 11.4 双哈希建表：$h_2$ 与 $m$ 必须互素

### 识别特征

- 题干同时给两个函数：$h(k)=k\bmod 11$ and $h_2(k)=k\bmod 7$，外加 `i ranging from 0 to 10`。
- 公式形如 $h(k,i)=(h_1(k)+i\cdot h_2(k))\bmod m$，两个下标容易看漏。
- 与 11.2、11.3 共用同一组键；这一问的落点最反直觉（18 会绕回槽 0），也最容易算错。

### 原题

> **来源**：23JA 2(3)（3 分）· PDF p4

```text
3) [3 marks] Use double hashing with h(k, i) = (h(k) + i*h2(k)) % 11, where h(k) = k%11
and h2(k) = k%7 with i ranging from 0 to 10, and show the table after inserting the above
keys.
```

原卷 PDF 的公式层把括号和下标打散了，文本抽取出来是 `*ℎ(𝑘) + 𝑖∙ℎ!(𝑘)-%11`（`ℎ!` 即 $h_2$）；此处按 $(h(k)+i\cdot h_2(k))\bmod 11$ 还原，数值不受影响。

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

| Key | $h_1=k\bmod 11$ | $h_2=k\bmod 7$ | Collisions $i$ | Slot $=(h_1+i\cdot h_2)\bmod 11$ |
|---|---|---|---|---|
| 6 | 6 | 6 | 0 | 6 |
| 12 | 1 | 5 | 0 | 1 |
| 34 | 1 | 6 | 1 | 7 |
| 29 | 7 | 1 | 1 | 8 |
| 18 | 7 | 4 | 1 | 0 |
| 17 | 6 | 3 | 1 | 9 |
| 19 | 8 | 5 | 1 | 2 |

The resulting table:

| Slot | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Key | 18 | 12 | 19 | – | – | – | 6 | 34 | 29 | 17 | – |

Because $m=11$ is prime and every $h_2(k)$ lies in $\{1, \ldots, 10\}$, each step is coprime to $m$, so every probe sequence visits all 11 slots before repeating.

### 解题步骤

1. 先算两列：$h_1=k\bmod 11$、$h_2=k\bmod 7$。7 个键各算一次，写成两行，别边插边算。
2. 从 $i=0$ 开始：位置 = $(h_1+i\cdot h_2)\bmod 11$。空就落，占就 $i$ 加 1 重算。
3. 一个键一个键做，不要并行。每一步的占用状态都依赖前面已经落好的键。
4. 五个冲突键的走法：34 是 $1+6=7$；29 是 $7+1=8$；18 是 $7+4=11\equiv 0$（唯一绕回表头的键，必须写清楚）；17 是 $6+3=9$；19 是 $8+5=13\equiv 2$。
5. 画最终表，空槽写 `–`。
6. 校验：7 个键落在 7 个不同槽；每个键的 i 都不超过 1，说明这组数据在双哈希下几乎不聚集。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 34 落槽 7 | $h_1(34)=1$ 被 12 占，加一个步长 6 得 7 | 不能从槽 1 顺延到槽 2（那是线性探测）；双哈希的步长由键自己决定 |
| 18 落槽 0 | $7+4=11$，模 11 得 0 | 不能写 11 或「越界」；下标是 0–10，加法在模 $m$ 下封闭 |
| 19 落槽 2 | $8+5=13$，$13\bmod 11=2$ | 不能写 13；先取模再比较，顺序反了就会去查一个不存在的槽 |
| 探测序列覆盖全表 | $m=11$ 是素数，$h_2\in\{1,\ldots,10\}$ 都与 11 互素 | 不能假设「随便什么 $h_2$ 都行」；$h_2$ 与 $m$ 不互素时会提前循环，见下面的反例 |

> **验证**：与 `_final_work/answers/ch11.md` 的已核对表逐行一致；每个落点都满足 $(h_1+i\cdot h_2)\bmod 11=\text{槽号}$，且 $i$ 是满足该式的最小非负整数，可逐行回代。

### 易错点

1. 把双哈希当成「第二个哈希函数决定槽号」→ 直接把 $h_2$ 的值 $6,5,6,1,4,3,5$ 当槽号写。$h_2$ 只给步长，槽号仍从 $h_1$ 出发。
2. 18 写成槽 11 或槽 7 → 忘记取模。$7+4=11\equiv 0$，绕回表头。
3. $h_2(34)=34\bmod 7$ 算成 5（$34=28+6$，余数是 6）→ 34 会落到槽 6，撞上 6 号键，后面整表错位。
4. 步长为 0 还继续探测 → 死循环。$h_2(k)=0$ 时（例如 $h_2=k\bmod 3$ 且 $k$ 是 3 的倍数），探测序列恒等于 $h_1(k)$，永远跳不出去。

### 变体

- **把 $h_2$ 换成 $k\bmod 3$。** 本组键里 18 是 3 的倍数，$h_2(18)=0$，插入 18 时永远停在槽 7（被 34 占着），死循环。这就是「$h_2$ 必须非零且与 $m$ 互素」的现场反例。
- **把 $m$ 换成 12、$h_2$ 换成 $k\bmod 4$。** $\gcd(4,12)=4$，探测序列只有 $h_1$、$h_1+4$、$h_1+8$ 三个槽；这三个槽一满，这个键就再也插不进去，哪怕表里还剩 9 个空槽。
- **标准修法**：取 $h_2(k)=1+(k\bmod(m-1))$，值域 $[1,m-1]$；$m$ 是素数时自动与 $m$ 互素，且永不为 0。
- 去掉 `i ranging from 0 to 10` 改成 `probe until an empty slot` → 答案不变，只是不写 $i$ 的上界。

## 题型 11.5 2-universal $\Rightarrow$ universal

### 识别特征

- 题干先给两个定义，再来一句 Prove that if $H$ is 2-universal, then it is universal as well。
- 关键词：`hash family`、mapping $U$ into $n$ buckets、for all $x\ne y$、$P[(h(x),h(y))=(a,b)]$。
- 只有 3 分，答案应该 4–6 行；写成半页反而说明没抓住重点。

### 原题

> **来源**：23JA 2(4)（3 分）· PDF p4

```text
4) [3 marks] A hash family H (mapping U into n buckets) is called 2-universal, if for all
x ≠ y ∈ U and for all a, b ∈ {1, ..., n}, they satisfy P[(h(x), h(y)) = (a, b)] = 1/n^2.
Prove that if H is 2-universal, then it is universal as well.
```

原卷这一行的分式在文本层被拆成两行（一个引号加一个 `#!`），实际是 $1/n^2$；按定义还原即可。

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

Let $x\ne y$. The events $\{(h(x),h(y))=(c,c)\}$ for $c=1,\ldots,n$ are pairwise disjoint, and their union is exactly the event $\{h(x)=h(y)\}$. Therefore

```text
P[h(x) = h(y)] = Σ_{c=1..n} P[(h(x), h(y)) = (c, c)] = Σ_{c=1..n} 1/n² = n · 1/n² = 1/n.
```

Since $1/n\le 1/n$ holds for every pair $x\ne y$, the family $H$ is universal. ∎

### 解题步骤

1. 先把两个定义并排抄下来（抄定义本身就有分）：
   - universal：对任意 $x\ne y$，$P[h(x)=h(y)]\le 1/n$。
   - 2-universal：对任意 $x\ne y$、任意 $a,b\in\{1,\ldots,n\}$，$P[(h(x),h(y))=(a,b)]=1/n^2$。
2. 明确目标：要证的是那条不等式，不是等式。2-universal 给的是等式，等式当然满足不等式。
3. 把事件 $\{h(x)=h(y)\}$ 拆成 $n$ 个互不相交的事件之并：两个键「同落槽 $c$」，$c$ 从 1 到 $n$。互不相交，是因为一对键只能落在一对确定的槽里。
4. 对每个 $c$ 用 2-universal 赋值 $1/n^2$，一共 $n$ 项，和为 $1/n$。
5. 写结论：$1/n\le 1/n$ 成立，故 $H$ 是 universal。
6. 收尾一句「证毕」，并强调求和只有 $n$ 项（对角线），不是 $n^2$ 项。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| 拆成 $\bigcup_c\{(h(x),h(y))=(c,c)\}$ | 「同槽」等价于「存在唯一的 $c$，使两者都等于 $c$」 | 不能对 $a\ne b$ 的格子求和；那些格子与「碰撞」这个事件无关 |
| 每项 $1/n^2$，共 $n$ 项 | 2-universal 对**每一对** $(a,b)$ 都给 $1/n^2$，对角线上的 $n$ 对也在内 | 不能只对 $(1,1)$ 赋值；$n$ 个对角格子每个都要算 |
| 结果 $1/n\le 1/n$ | universal 的定义是「$\le$」，不是「$\lt$」 | 写成 $\lt 1/n$ 就证错了；等号是允许的，本题恰好取等 |
| 只有 $n$ 项 | 对角线上正好 $n$ 个格子 | 加 $n^2$ 项会得 1，再写 $1\le 1/n$ 就自相矛盾（$n\gt 1$ 时为假） |

> **验证**：按定义逐行推导，无需求值；求和项数可代 $n=2$、$n=3$ 检查（2 项得 $1/2$，3 项得 $1/3$），也可用 11.6 的反例确认「反向不成立」。

### 易错点

1. 求和范围写成 $a$、$b$ 两重循环（$n^2$ 项）→ 得到 1，结论变成 $1\le 1/n$，$n\gt 1$ 时是假命题。
2. 把 2-universal 记成 $P[h(x)=h(y)]=1/n$ → 那只是 universal 取等号，两个定义都写错，一分不得。
3. 漏掉「对任意 $x\ne y$」这个全称量词，只证了一对键。这 1 分是白给的。
4. 结论写成「所以 H 是 2-universal 的」→ 方向反了。题目是从强推弱。

### 变体

- 问「2-universal 与 universal 哪个更强」→ 2-universal 更强，而且严格更强（见 §11.6）。
- 问「universal 是否意味着 $P[h(x)=h(y)]$ 恰好等于 $1/n$」→ 不，可以是严格小于；例如「所有键都映射到不同槽」的族，碰撞概率是 0。
- 推广到 k-universal（$k$ 个键的联合分布均匀）→ 同一条路：对 $k-1$ 维对角线求和，得 $1/n^{k-1}$。
- 换成「证明 2-universal 下任意两键的期望碰撞次数 $\le 1/n$」→ 同一套求和，把指示变量写成求和即可。

## 题型 11.6 universal 推不出 2-universal：$n=2$ 的反例

### 识别特征

- 紧跟在证明题后面，题干 `Show that the converse statement of (4) is not true by a counter example`。
- 要求「构造一个族」，不是「解释为什么」。必须有具体的 U、具体的 H、具体的概率。
- 3 分，答案要能被阅卷人逐项验算；只写一句「universal 不要求联合分布均匀」最多给 1 分。

### 原题

> **来源**：23JA 2(5)（3 分）· PDF p4

```text
5) [3 marks] Show that the converse statement of (4) is not true by a counter example.
That is, show that there is a universal family that is not 2-universal.
```

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

Take $n=2$, $U=\{1,2\}$ and $H=\{h_1,h_2\}$ with $h_1(1)=h_1(2)=1$ and $h_2(1)=1, h_2(2)=2$; each function is chosen with probability $1/2$.

- **$H$ is universal.** The only pair is $x=1, y=2$. $h_1$ collides and $h_2$ does not, so $P[h(1)=h(2)]=1/2=1/n$.
- **$H$ is not 2-universal.** $P[(h(1),h(2))=(1,1)]=1/2\ne 1/4$, while $P[(h(1),h(2))=(2,1)]=P[(h(1),h(2))=(2,2)]=0\ne 1/4$. The joint distribution is not uniform on the four cells.

### 解题步骤

1. 从最小的 $n$ 试起。$n=1$ 时两个定义都平凡成立（$1/n=1$），所以必须从 $n=2$ 开始，此时有 4 个格子。
2. 写下要满足的两条：universal 要求碰撞概率 $\le 1/2$；2-universal 要求四个格子各 $1/4$。
3. 造两个函数：一个「全撞」（$h_1$ 把两个键都映到 1），一个「全分开」（$h_2$ 映到 1 和 2）。各给 $1/2$ 的概率。
4. 算碰撞概率：$h_1$ 撞、$h_2$ 不撞，所以是 $1/2$，刚好等于 $1/n$，universal 成立。
5. 算联合分布：只出现 $(1,1)$ 与 $(1,2)$ 两种结果，各 $1/2$；另外两格概率为 0。不是四个 $1/4$，故不是 2-universal。
6. 收尾一句：universal 只约束对角线之和，允许概率质量堆在个别格子上。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $n=2$、$U=\{1,2\}$ | $n$ 越小格子越少，越好造也越好验 | 用 $n=3$ 要凑 9 个格子，容易算错，且没有额外说服力 |
| 两个函数各 $1/2$ | 哈希族的概率是「均匀随机选一个 $h$」 | 不能给两个函数不同概率却不说明；均匀最省事，也最不容易被挑刺 |
| $P[\text{碰撞}]=1/2=1/n$ | universal 是「$\le$」，取等也算满足 | 想让它严格小于也行（把 $h_1$ 的概率改成 $1/3$），但不是必需 |
| 两格概率为 0 | 2-universal 要求每格恰好 $1/n^2$ | 不能只说「不均匀」；要指出哪一格偏了多少（这里是 $1/2$ 对 $1/4$，差 $1/4$） |

> **验证**：穷举 2 个函数 $\times$ 2 个键共 4 种结果，与上表逐项一致。另有一个结构性理由：$\lvert H\rvert=2\lt 4=n^2$，而 2-universal 要求 4 个格子各 $1/4$，至少要 4 个等概率函数才可能做到——所以两函数族必然失败，不用逐个算也知道。

### 易错点

1. 只写「universal 不要求联合分布均匀」而不给具体族 → 3 分里最多 1 分。题目要的是 counter example。
2. 造出来的族连 universal 都不满足（例如碰撞概率 3/4）→ 先把碰撞概率算成 1/2 再往下写。
3. 忘记给每个函数概率 → 「族」必须带分布，否则概率无从谈起。
4. 用 $n=1$ 举例 → 此时 $1/n=1$，两个定义都恒真，构不成反例。

### 变体

- 要求「universal 取严格小于」→ 把 $h_1$ 的概率改成 $1/3$、$h_2$ 改成 $2/3$：碰撞概率 $1/3\lt 1/2$，$(1,1)$ 格是 $1/3\ne 1/4$，结论不变。
- 换成 $n=2$、$\lvert H\rvert=4$ 的族，让 2-universal 成立 → 说明「能造出」与「必然成立」是两回事。
- 问「再给一个 universal 但不是 2-universal 的族」→ 任何「对角线均匀、非对角线有空缺」的分布都行，例如 $n=3$ 时把质量只放在三个对角格上，每格 $1/3$。
- 与 §11.5 合并考「证明包含关系并说明是严格的」→ 11.5 的证明加本节反例，两问连答。

## 题型 11.7 链地址法的装填因子与扩容代价

### 识别特征

- 题干 Consider a hashtable with separate chaining with $N$ buckets and $k$ items，然后四个小问。
- 没有具体键、不画表，全是「一句话 + 一个公式」；分值是 $2+2+3+3=10$。
- 关键词：$k/N$ is the definition of a term、Is it necessary that $k\lt N$、`in the worst-case, how many items could be in a single bucket`、resize the table to $2N$。

### 原题

> **来源**：22SP 6（10 分）· PDF p2

```text
6. [10 marks] Consider a hashtable with separate chaining with N buckets and k items.
(1) [2 marks] k/N is the definition of a term used when discussing hashing. What is the
name of this term?
(2) [2 marks] Is it necessary that k < N?
(3) [3 marks] In the worst-case, how many items could be in a single bucket?
(4) [3 marks] If we resize the table to a table of size 2N, what is the asymptotic running
time in terms of k and N to put all the items in the new table?
```

> **口径说明**：题库清单章表里的 `X6(10)` 与本题的题面、分值、四个小问完全一致，按同一题处理，只写一次。

### 官方答案

> 本题无官方答案，答案为按定义自推，建议对照笔记复核。

1. **Load factor**, $\alpha=k/N$: the average number of items stored per bucket.
2. **No.** With chaining, colliding items simply share a list, so any number of items may sit in one bucket; $k\gt N$ is legal. It only makes $\alpha\gt 1$ and pushes the expected search cost from $O(1)$ to $O(\alpha)$. The constraint $k\lt N$ *is* required for open addressing, where each slot holds at most one item.
3. **$k$.** In the worst case every key hashes to the same bucket, so one chain holds all $k$ items and a search degrades to $\Theta(k)$.
4. **$\Theta(k+N)$.** Allocate and initialise the $2N$ empty buckets ($\Theta(N)$), then walk the $k$ items, recompute each hash and relink it ($\Theta(1)$ each, $\Theta(k)$ total).

### 解题步骤

1. (1) 只写名字加公式：load factor, $\alpha=k/N$。2 分题不要写成段落。
2. (2) 先答 `No`，再给一句理由（链可以无限长），最后补半句「开放寻址才要求 $\alpha\lt 1$」。这半句常常就是 2 分里的 1 分。
3. (3) 答 $k$，并给出构造：所有键的 $h(k)$ 相同。不要答 $k/N$（那是平均），也不要答 $\Theta(k)$（题目问的是个数）。
4. (4) 拆成两段成本：初始化 $2N$ 个桶 $\Theta(N)$；重算并搬运 $k$ 个元素 $\Theta(k)$。相加得 $\Theta(k+N)$。
5. 补一句为什么不是 $\Theta(k)$：新表要先清零/置空，这一步与 $k$ 无关、与 $N$ 成正比；$k=0$ 时一个元素都不用搬，仍要初始化 $2N$ 个桶。
6. 再补一句均摊：容量翻倍时总搬运量是 $k+k/2+k/4+\ldots=\Theta(k)$，所以单次插入均摊 $O(1)$。

### 答案复盘

| 答案里的这一行 | 背后的规则 | 为什么不用别的方法 |
|---|---|---|
| $\alpha=k/N$ | 装填因子 = 元素数 / 桶数 | 不能写 $N/k$；也不能写 $k/m$ 却不说 $m$ 就是桶数 |
| (2) No | 链地址法的桶是链表头，长度没有上限 | 不能套开放寻址的 $\alpha\lt 1$；那是「每槽最多一个元素」的前提 |
| (3) $k$ | 最坏情况 = 全部同槽 | 不能答 $k/N$（平均），也不能答 $\log k$（随机哈希的期望） |
| (4) $\Theta(k+N)$ | 初始化 $2N$ + 搬运 $k$ | 不能只写 $\Theta(k)$；漏掉建表的 $\Theta(N)$ 是这道 3 分题最常见的扣分点 |

> **验证**：与 `_final_work/answers/ch11.md` 的四行答案一致；(4) 的量级可代两组数检查：$N=8$、$k=4$ 时成本 $\propto 16+4=20$；$N=10^6$、$k=0$ 时成本 $\propto 2\times 10^6$，仍是 $\Theta(N)$——说明 $N$ 这一项不能丢。

### 易错点

1. (1) 写「load factor = 0.75」→ 题目没给数，不要凭空编一个 0.75；写公式加名字就够。
2. (2) 答 `Yes, otherwise the table overflows` → 那是开放寻址的规则；链地址法不会溢出。
3. (3) 答 $k/N$ 或 $O(1)$ → 问的是最坏情况下桶里的元素个数，答案是 $k$；对应的查找代价才是 $\Theta(k)$。
4. (4) 只答 $\Theta(k)$ → 漏了 $\Theta(N)$ 的建表；只答 $\Theta(N)$ → 漏了 $\Theta(k)$ 的搬运。两个都要写。

### 变体

- 换成 open addressing with $N$ slots and $k$ items → (2) 变成 Yes（必须 $k\lt N$）；(3) 变成 1（每槽最多一个）；(4) 仍是 $\Theta(k+N)$。
- 加问「翻倍扩容后 $\alpha$ 是多少」→ $\alpha'=k/(2N)=\alpha/2$。
- 加问「为什么工程上按 2 倍而不是 $+1$ 扩容」→ 2 倍是均摊 $O(1)$；每次 $+1$ 会退化成 $\Theta(k^2)$。
- 加问「最坏情况查找的复杂度」→ $\Theta(k)$（一条链），期望是 $O(1+\alpha)$。
