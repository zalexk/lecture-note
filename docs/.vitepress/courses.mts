/**
 * 课程与笔记清单 —— 全站导航的唯一数据源。
 *
 * 新增一节课时：在下面 courses 数组里加一条记录 —— 顶部导航与左侧边栏会据此自动生成；
 *              首页的课程卡片是手写的，需要另外到 docs/index.md 的 features 里补一条。
 * 新增一讲笔记时：把 md 文件放进 docs/<dir>/，再往该课程的 notes 里加一行即可。
 *
 * 约定：
 *   dir   —— docs 下的文件夹名，格式 `课程代码-课名`（连字符代替空格）
 *   file  —— 该文件夹内不带 .md 后缀的文件名
 *   text  —— 侧边栏显示名，建议写"章节号 + 中文主题（English Topic）"
 */

export interface NoteEntry {
  /** 侧边栏显示名 */
  text: string
  /** 不含 .md 后缀的文件名 */
  file: string
  /** 可选：同一分组的笔记在侧边栏合成一个可折叠小节 */
  group?: string
}

export interface CourseEntry {
  /** 课程代码，如 ECO2021 */
  code: string
  /** 课程英文全名 */
  name: string
  /** docs 下的目录名 */
  dir: string
  /** 一句话简介，显示在课程列表页 */
  summary: string
  /** 该课程已有的笔记 */
  notes: NoteEntry[]
}

export const courses: CourseEntry[] = [
  {
    code: 'CSC3001',
    name: 'Discrete Mathematics',
    dir: 'CSC3001-Discrete-Mathematics',
    summary: '离散数学 —— 命题逻辑与一阶逻辑、集合、证明方法，数学归纳法、良序原理与不变量法，递归与生成函数，以及整除、欧几里得算法与算术基本定理。',
    notes: [
      {
        text: 'LN0 绪论（Introduction）',
        file: 'ln0-introduction',
      },
      {
        text: 'LN1 命题逻辑（Propositional Logic）',
        file: 'ln1-propositional-logic',
      },
      {
        text: 'LN2.1 集合（Sets）',
        file: 'ln2-1-sets',
      },
      {
        text: 'LN2.2 一阶逻辑（First-Order Logic）',
        file: 'ln2-2-first-order-logic',
      },
      {
        text: 'LN2.2 勘误与补漏（Errata and Addenda）',
        file: 'ln2-2-errata-and-addenda',
      },
      {
        text: 'LN3 证明方法（Methods of Proofs）',
        file: 'ln3-methods-of-proofs',
      },
      {
        text: 'LN4.1 数学归纳法 I（Mathematical Induction I）',
        file: 'ln4-1-mathematical-induction-i',
      },
      {
        text: 'LN4.2 数学归纳法 II（Mathematical Induction II）',
        file: 'ln4-2-mathematical-induction-ii',
      },
      {
        text: 'LN5 递归（Recursion）',
        file: 'ln5-recursion',
      },
      {
        text: 'LN6 最大公约数（Greatest Common Divisors）',
        file: 'ln6-greatest-common-divisors',
      },
      {
        text: 'LN7 模算术与中国剩余定理（Modular Arithmetic and CRT）',
        file: 'ln7-modular-arithmetic-and-crt',
      },
      {
        text: 'LN8 图论初步（Introduction to Graphs）',
        file: 'ln8-introduction-to-graphs',
      },
      {
        text: 'LN9 图匹配（Graph Matching）',
        file: 'ln9-graph-matching',
      },
      {
        text: 'LN10 图着色（Graph Coloring）',
        file: 'ln10-graph-coloring',
      },
      {
        text: 'LN11 组合证明（Combinatorial Proofs）',
        file: 'ln11-combinatorial-proofs',
      },
      {
        text: 'LN12 映射计数（Counting by Mapping）',
        file: 'ln12-counting-by-mapping',
      },
      {
        text: 'LN13 基数（Cardinality）',
        file: 'ln13-cardinality',
      },
      {
        text: '00 总览（Overview）',
        file: 'review-00-overview',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '01 命题逻辑与真值表（Propositional Logic）',
        file: 'review-01-propositional-logic',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '02 集合、幂集与容斥（Sets, Power Sets and Inclusion–Exclusion）',
        file: 'review-02-sets-power-sets-inclusion-exclusion',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '03 谓词逻辑与序关系（Predicate Logic and Order Relations）',
        file: 'review-03-predicate-logic-and-order-relations',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '04 数学归纳法（Mathematical Induction）',
        file: 'review-04-mathematical-induction',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '05 递归定义与递推关系（Recursive Definitions and Recurrences）',
        file: 'review-05-recursive-definitions-and-recurrences',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '06 整除、gcd 与素数（Divisibility, GCD and Primes）',
        file: 'review-06-divisibility-gcd-and-primes',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '07 模算术与欧拉定理（Modular Arithmetic and Euler’s Theorem）',
        file: 'review-07-modular-arithmetic-and-euler',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '08 双计数与组合恒等式（Double Counting and Combinatorial Identities）',
        file: 'review-08-double-counting-and-identities',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '09 星星棒、满射与鸽巢（Stars and Bars, Surjections and Pigeonhole）',
        file: 'review-09-stars-and-bars-surjections-pigeonhole',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '10 牌型计数与对称性（Poker Counting and Symmetry）',
        file: 'review-10-poker-counting-and-symmetry',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '11 图的基本概念与度序列（Graph Basics and Degree Sequences）',
        file: 'review-11-graph-basics-and-degree-sequences',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '12 树与连通性（Trees and Connectivity）',
        file: 'review-12-trees-and-connectivity',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '13 平面图与图着色（Planar Graphs and Colouring）',
        file: 'review-13-planar-graphs-and-colouring',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '14 匹配与稳定匹配（Matchings and Stable Matchings）',
        file: 'review-14-matchings-and-stable-matchings',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '15 基数与可数性（Cardinality and Countability）',
        file: 'review-15-cardinality-and-countability',
        group: '期末精华笔记（Final Review Notes）',
      },
      {
        text: '00 总纲',
        file: 'final-00-overview',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '01 命题逻辑与真值表（Propositional Logic and Truth Tables）',
        file: 'final-01-propositional-logic',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '02 集合、幂集与容斥（Sets, Power Sets and Inclusion–Exclusion）',
        file: 'final-02-sets-power-sets-inclusion-exclusion',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '03 谓词逻辑与序关系（Predicate Logic and Order Relations）',
        file: 'final-03-predicate-logic-and-order-relations',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '04 数学归纳法（Mathematical Induction）',
        file: 'final-04-mathematical-induction',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '05 递归定义与递推关系（Recursive Definitions and Recurrences）',
        file: 'final-05-recursive-definitions-and-recurrences',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '06 整除、gcd 与素数（Divisibility, GCD and Primes）',
        file: 'final-06-divisibility-gcd-and-primes',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '07 模算术与欧拉定理（Modular Arithmetic and Euler’s Theorem）',
        file: 'final-07-modular-arithmetic-and-euler',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '08 双计数与组合恒等式（Double Counting and Combinatorial Identities）',
        file: 'final-08-double-counting-and-identities',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '09 星星棒、满射与鸽巢（Stars and Bars, Surjections and Pigeonhole）',
        file: 'final-09-stars-and-bars-surjections-pigeonhole',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '10 牌型计数与对称性（Poker Counting and Symmetry）',
        file: 'final-10-poker-counting-and-symmetry',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '11 图的基本概念与度序列（Graph Basics and Degree Sequences）',
        file: 'final-11-graph-basics-and-degree-sequences',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '12 树与连通性（Trees and Connectivity）',
        file: 'final-12-trees-and-connectivity',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '13 平面图与图着色（Planar Graphs and Colouring）',
        file: 'final-13-planar-graphs-and-colouring',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '14 匹配与稳定匹配（Matchings and Stable Matchings）',
        file: 'final-14-matchings-and-stable-matchings',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '15 基数与可数性（Cardinality and Countability）',
        file: 'final-15-cardinality-and-countability',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '99 常用公式与结论速查（Formula Sheet）',
        file: 'final-99-cheatsheet',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '考前概要：结论与公式（LN0–LN13）',
        file: 'exam-brief',
        group: '考前概要（Exam Brief）',
      },
    ],
  },
  {
    code: 'CSC3100',
    name: 'Data Structures',
    dir: 'CSC3100-Data-Structures',
    summary: '数据结构 —— 逐讲笔记覆盖 Java 基础、排序、树、堆、哈希与图算法，含手算过程、代码与自测；「期末精华」系列按课题重组全部考点，并给出基于历届考卷的出题权重分析与重点预测。',
    notes: [
      {
        text: 'Lecture 1 导论（Introduction）',
        file: 'lecture1-introduction',
      },
      {
        text: 'Lecture 2 Java 基础（Java Basics）',
        file: 'lecture2-java-basics',
      },
      {
        text: 'Lecture 3 内存与数组（Memory and Arrays）',
        file: 'lecture3-memory-and-arrays',
      },
      {
        text: 'Lecture 4 插入排序与归并排序（Insertion Sort and Merge Sort）',
        file: 'lecture4-insertion-sort-and-merge-sort',
      },
      {
        text: 'Lecture 5 渐进记号（Asymptotic Notations）',
        file: 'lecture5-asymptotic-notations',
      },
      {
        text: 'Lecture 6 分治与递归的复杂度（Complexity of Divide-and-Conquer and Recursion）',
        file: 'lecture6-divide-and-conquer-and-recursion',
      },
      {
        text: 'Lecture 7 表 ADT 与链表（List ADT and Linked Lists）',
        file: 'lecture7-list-and-linked-lists',
      },
      {
        text: 'Lecture 8 表的应用（List Applications）',
        file: 'lecture8-list-applications',
      },
      {
        text: 'Lecture 9 栈（Stack）',
        file: 'lecture9-stack',
      },
      {
        text: 'Lecture 10 队列（Queue）',
        file: 'lecture10-queue',
      },
      {
        text: 'Lecture 11 快速排序（QuickSort）',
        file: 'lecture11-quicksort',
      },
      {
        text: 'Lecture 12 更多排序算法（More Sorting Algorithms）',
        file: 'lecture12-more-sorting-algorithms',
      },
      {
        text: 'Lecture 13 树与二叉树（Tree and Binary Tree）',
        file: 'lecture13-tree-and-binary-tree',
      },
      {
        text: 'Lecture 14 二叉搜索树（Binary Search Tree）',
        file: 'lecture14-binary-search-tree',
      },
      {
        text: 'Lecture 15 AVL 树与样卷解析（AVL Trees and Sample Midterm Solutions）',
        file: 'lecture15-avl-tree-and-sample-midterm-solutions',
      },
      {
        text: 'Lecture 16 红黑树（Red-Black Trees）',
        file: 'lecture16-red-black-trees',
      },
      {
        text: 'Lecture 17 堆与优先队列（Heaps and Priority Queues）',
        file: 'lecture17-heaps-and-priority-queues',
      },
      {
        text: 'Lecture 18 哈希表（Hashing）',
        file: 'lecture18-hashing',
      },
      {
        text: 'Lecture 19 图、BFS 与 DFS（Graphs, BFS, DFS）',
        file: 'lecture19-graph-bfs-dfs',
      },
      {
        text: 'Lecture 20 最小生成树（Minimum Spanning Tree）',
        file: 'lecture20-minimum-spanning-tree',
      },
      {
        text: 'Lecture 21 最短路：BFS 与 Dijkstra（Shortest Path）',
        file: 'lecture21-shortest-path-dijkstra',
      },
      {
        text: 'Lecture 22 全源最短路（All-Pairs Shortest Paths）',
        file: 'lecture22-all-pairs-shortest-paths',
      },
      {
        text: 'Lecture 23 负权最短路、Bellman–Ford 与拓扑排序（Bellman–Ford and Topological Sort）',
        file: 'lecture23-bellman-ford-and-topological-sort',
      },
      {
        text: 'Lecture 24 Java 数据结构（Java Data Structures）',
        file: 'lecture24-java-data-structures',
      },
      {
        text: '总览：考试重点预测（Exam Prediction）',
        file: 'exam-00-overview-and-prediction',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 01 数组与链表（Arrays & Linked Lists）',
        file: 'exam-01-arrays-and-linked-lists',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 02 栈与队列（Stack & Queue）',
        file: 'exam-02-stack-and-queue',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 03 插入排序与归并排序（Insertion & Merge Sort）',
        file: 'exam-03-insertion-and-merge-sort',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 04 快速排序与其他排序（Quicksort & More Sorting）',
        file: 'exam-04-quicksort-and-more-sorting',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 05 渐进记号（Asymptotic Notations）',
        file: 'exam-05-asymptotic-notations',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 06 分治与递归的复杂度（Divide-and-Conquer）',
        file: 'exam-06-divide-and-conquer',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 07 树与二叉搜索树（Trees & BST）',
        file: 'exam-07-trees-and-bst',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 08 AVL 树（AVL Tree）',
        file: 'exam-08-avl-tree',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 09 堆（Heap）',
        file: 'exam-09-heap',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 10 哈希（Hashing）',
        file: 'exam-10-hashing',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 11 图与遍历 BFS/DFS（Graph Traversal）',
        file: 'exam-11-graph-bfs-dfs',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 12 最小生成树（MST）',
        file: 'exam-12-mst',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 13 最短路径（Shortest Paths）',
        file: 'exam-13-shortest-paths',
        group: '期末精华（Final Review）',
      },
      {
        text: '精 14 负权最短路与拓扑排序（Bellman-Ford & Topological Sort）',
        file: 'exam-14-negative-weights-and-topological-sort',
        group: '期末精华（Final Review）',
      },
      {
        text: '00 总纲',
        file: 'final-00-overview',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '01 复杂度分析与递归',
        file: 'final-01-complexity-and-recursion',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '02 数组与内存布局',
        file: 'final-02-arrays-and-memory-layout',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '03 链表',
        file: 'final-03-linked-lists',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '04 栈与队列',
        file: 'final-04-stack-and-queue',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '05 比较排序',
        file: 'final-05-comparison-sorting',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '06 线性时间排序',
        file: 'final-06-linear-time-sorting',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '07 堆与堆排序',
        file: 'final-07-heap-and-heapsort',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '08 树与二叉树',
        file: 'final-08-tree-and-binary-tree',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '09 二叉搜索树',
        file: 'final-09-binary-search-tree',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '10 AVL 树与平衡',
        file: 'final-10-avl-tree-and-balance',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '11 哈希',
        file: 'final-11-hashing',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '12 图基础与遍历',
        file: 'final-12-graph-basics-and-traversal',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '13 最小生成树',
        file: 'final-13-minimum-spanning-tree',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '14 最短路径',
        file: 'final-14-shortest-paths',
        group: '期末题型大全（Final Question Types）',
      },
      {
        text: '99 考前速查',
        file: 'final-99-cheatsheet',
        group: '期末题型大全（Final Question Types）',
      },
    ],
  },
  {
    code: 'ECE2050',
    name: 'Digital Logic and Systems',
    dir: 'ECE2050-Digital-Logic-and-Systems',
    summary: '数字逻辑与系统 —— 数制与编码、逻辑门与噪声容限，以及组合逻辑与时序逻辑的基本构件。',
    notes: [
      {
        text: 'Ch1 数字逻辑导论（Introduction）',
        file: 'chap1-introduction',
      },
      {
        text: 'Ch2 数制系统（Number Systems）',
        file: 'chap2-number-systems',
      },
      {
        text: 'Ch3 逻辑门（Logic Gates）',
        file: 'chap3-logic-gates',
      },
      {
        text: 'Ch4 布尔代数与逻辑化简（Boolean Algebra and Logic Simplification）',
        file: 'chap4-boolean-algebra-and-logic-simplification',
      },
      {
        text: 'Ch5 组合逻辑设计（Combinational Logic Design）',
        file: 'chap5-combinational-logic-design',
      },
      {
        text: 'Ch6 组合逻辑标准构件（Combinational Building Blocks）',
        file: 'chap6-combinational-building-blocks',
      },
      { text: '00 总纲', file: 'midterm-00-overview', group: '期中题型大全（Midterm Question Types）' },
      { text: '01 数制与转换', file: 'midterm-01-number-systems-and-conversion', group: '期中题型大全（Midterm Question Types）' },
      { text: '02 补码与有符号算术', file: 'midterm-02-twos-complement-and-signed-arithmetic', group: '期中题型大全（Midterm Question Types）' },
      { text: '03 编码、校验与浮点', file: 'midterm-03-codes-error-detection-and-floating-point', group: '期中题型大全（Midterm Question Types）' },
      { text: '04 逻辑门与电特性', file: 'midterm-04-logic-gates-and-electrical-characteristics', group: '期中题型大全（Midterm Question Types）' },
      { text: '05 布尔代数化简', file: 'midterm-05-boolean-algebra-simplification', group: '期中题型大全（Midterm Question Types）' },
      { text: '06 标准形式与逻辑互转', file: 'midterm-06-canonical-forms-and-logic-conversion', group: '期中题型大全（Midterm Question Types）' },
      { text: '07 卡诺图与最小化', file: 'midterm-07-karnaugh-maps-and-minimization', group: '期中题型大全（Midterm Question Types）' },
      { text: '08 通用门实现', file: 'midterm-08-universal-gate-implementation', group: '期中题型大全（Midterm Question Types）' },
      { text: '09 加法器与运算电路', file: 'midterm-09-adders-and-arithmetic-circuits', group: '期中题型大全（Midterm Question Types）' },
      { text: '10 多路选择器与译码器', file: 'midterm-10-multiplexers-and-decoders', group: '期中题型大全（Midterm Question Types）' },
      { text: '11 延迟、时序与毛刺', file: 'midterm-11-delay-timing-and-glitches', group: '期中题型大全（Midterm Question Types）' },
      { text: '12 概念判断题', file: 'midterm-12-concept-judgement', group: '期中题型大全（Midterm Question Types）' },
      { text: '99 考前速查', file: 'midterm-99-cheatsheet', group: '期中题型大全（Midterm Question Types）' },
      {
        text: 'Ch7 时序逻辑设计（Sequential Logic Design）',
        file: 'chap7-sequential-logic-design',
      },
      {
        text: 'Ch8 移位寄存器（Shift Registers）',
        file: 'chap8-shift-registers',
      },
      {
        text: 'Ch9 有限状态机（Finite State Machine）',
        file: 'chap9-finite-state-machine',
      },
      {
        text: 'Ch10 计数器（Counter）',
        file: 'chap10-counter',
      },
      {
        text: 'Ch11 存储器与逻辑阵列（Memory & Logic Arrays）',
        file: 'chap11-memory-and-logic-arrays',
      },
      { text: '00 总纲', file: 'final-00-overview', group: '期末题型大全（Final Question Types）' },
      { text: '01 数制与编码转换', file: 'final-01-number-systems-and-conversion', group: '期末题型大全（Final Question Types）' },
      { text: '02 补码与有符号算术', file: 'final-02-twos-complement-and-signed-arithmetic', group: '期末题型大全（Final Question Types）' },
      { text: '03 浮点与校验编码', file: 'final-03-floating-point-and-codes', group: '期末题型大全（Final Question Types）' },
      { text: '04 布尔代数化简', file: 'final-04-boolean-algebra', group: '期末题型大全（Final Question Types）' },
      { text: '05 标准形式与逻辑互转', file: 'final-05-canonical-forms', group: '期末题型大全（Final Question Types）' },
      { text: '06 卡诺图与门级实现', file: 'final-06-karnaugh-maps', group: '期末题型大全（Final Question Types）' },
      { text: '07 译码器、MUX 与编码器', file: 'final-07-decoders-mux-encoders', group: '期末题型大全（Final Question Types）' },
      { text: '08 加法器与奇偶校验', file: 'final-08-adders-and-parity', group: '期末题型大全（Final Question Types）' },
      { text: '09 锁存器与触发器', file: 'final-09-latches-and-flip-flops', group: '期末题型大全（Final Question Types）' },
      { text: '10 时序参数与约束', file: 'final-10-timing-parameters', group: '期末题型大全（Final Question Types）' },
      { text: '11 同步时序电路分析', file: 'final-11-sequential-analysis', group: '期末题型大全（Final Question Types）' },
      { text: '12 同步计数器设计', file: 'final-12-counter-design', group: '期末题型大全（Final Question Types）' },
      { text: '13 寄存器与移位寄存器', file: 'final-13-registers-and-shift-registers', group: '期末题型大全（Final Question Types）' },
      { text: '14 计数器应用与数字钟', file: 'final-14-counter-applications', group: '期末题型大全（Final Question Types）' },
      { text: '15 FSM 设计', file: 'final-15-fsm-design', group: '期末题型大全（Final Question Types）' },
      { text: '16 存储器与逻辑阵列（题型）', file: 'final-16-memory-and-logic-arrays', group: '期末题型大全（Final Question Types）' },
      { text: '17 VHDL 与 Verilog 填空', file: 'final-17-vhdl-fill-in', group: '期末题型大全（Final Question Types）' },
      { text: '18 概念判断题', file: 'final-18-concept-judgement', group: '期末题型大全（Final Question Types）' },
      { text: '99 考前速查', file: 'final-99-cheatsheet', group: '期末题型大全（Final Question Types）' },
      { text: '00 总览', file: 'essence-00-overview', group: '精华笔记（Essential Notes）' },
      { text: '01 数字系统与逻辑导论', file: 'essence-01-introduction', group: '精华笔记（Essential Notes）' },
      { text: '02 数制系统', file: 'essence-02-number-systems', group: '精华笔记（Essential Notes）' },
      { text: '03 逻辑门与电特性', file: 'essence-03-logic-gates', group: '精华笔记（Essential Notes）' },
      { text: '04 布尔代数与逻辑化简', file: 'essence-04-boolean-algebra', group: '精华笔记（Essential Notes）' },
      { text: '05 组合逻辑设计', file: 'essence-05-combinational-design', group: '精华笔记（Essential Notes）' },
      { text: '06 组合逻辑基本构件', file: 'essence-06-building-blocks', group: '精华笔记（Essential Notes）' },
      { text: '07 时序逻辑设计', file: 'essence-07-sequential-design', group: '精华笔记（Essential Notes）' },
      { text: '08 移位寄存器', file: 'essence-08-shift-registers', group: '精华笔记（Essential Notes）' },
      { text: '09 有限状态机', file: 'essence-09-fsm', group: '精华笔记（Essential Notes）' },
      { text: '10 计数器', file: 'essence-10-counters', group: '精华笔记（Essential Notes）' },
      { text: '11 存储器与逻辑阵列', file: 'essence-11-memory-arrays', group: '精华笔记（Essential Notes）' },
      { text: '99 考前速查', file: 'essence-99-cheatsheet', group: '精华笔记（Essential Notes）' },
      { text: 'ECE2050 概念精要笔记', file: 'concept-essentials', group: '概念精要笔记（Concept Essentials）' },
    ],
  },
  {
    code: 'ECO2021',
    name: 'Principles of Macroeconomics',
    dir: 'ECO2021-Principles-of-Macroeconomics',
    summary: '宏观经济学原理 —— 从 GDP 核算与物价水平出发，经劳动市场、经济增长与储蓄及可贷资金市场，到货币与金融中介、短期经济波动，再到财政政策、货币政策与凯恩斯 AD-AS 模型。',
    notes: [
      {
        text: 'Ch4 支出、收入与 GDP（Spending, Income and GDP）',
        file: 'ch4-spending-income-gdp',
      },
      {
        text: 'Ch5 通货膨胀与价格水平（Inflation and the Price Level）',
        file: 'ch5-inflation-and-the-price-level',
      },
      {
        text: 'Ch6 工资与失业（Wages and Unemployment）',
        file: 'ch6-wages-and-unemployment',
      },
      {
        text: 'Ch7 经济增长（Economic Growth）',
        file: 'ch7-economic-growth',
      },
      {
        text: 'Ch8 储蓄、资本形成与可贷资金市场（Saving, Capital Formation, and the Loanable Funds Market）',
        file: 'ch8-saving-capital-formation-and-the-loanable-funds-market',
      },
      {
        text: 'Ch9 货币、物价与金融中介（Money, Prices, and Financial Intermediaries）',
        file: 'ch9-money-prices-and-financial-intermediaries',
      },
      {
        text: 'Ch10 短期经济波动（Short-term Economic Fluctuations）',
        file: 'ch10-short-term-economic-fluctuations',
      },
      {
        text: 'Ch11 支出、产出与财政政策（Spending, Output, and Fiscal Policy）',
        file: 'ch11-spending-output-and-fiscal-policy',
      },
      {
        text: 'Ch12 货币政策与美联储（Monetary Policy and the Federal Reserve）',
        file: 'ch12-monetary-policy-and-the-federal-reserve',
      },
      {
        text: 'Ch13 凯恩斯模型的总需求与总供给（The Keynesian Model of AD-AS）',
        file: 'ch13-keynesian-model-ad-as',
      },
      {
        text: 'Ch14 宏观经济政策（Macroeconomic Policy）',
        file: 'ch14-macroeconomic-policy',
      },
      {
        text: 'Ch15 汇率、国际贸易与资本流动（Exchange Rates, International Trade, and Capital Flows）',
        file: 'ch15-exchange-rates-international-trade-and-capital-flows',
      },
      {
        text: 'Ch4–Ch15 期末精简复习（Exam Revision）',
        file: 'ch4-ch15-exam-revision',
      },
      {
        text: 'Ch4–Ch15 中英对照复习（Bilingual）',
        file: 'ch4-ch15-exam-revision-bilingual',
      },
      {
        text: 'Ch4–Ch15 期末公式总表（Exam Formula Sheet）',
        file: 'ch4-ch15-exam-formula-sheet',
      },
    ],
  },
  {
    code: 'GFN1000',
    name: 'In Dialogue with Nature',
    dir: 'GFN1000-In-Dialogue-with-Nature',
    summary: '与自然对话 —— 科学史与科学哲学通识：从柏拉图、亚里士多德与欧几里得，到牛顿、达尔文、沃森、卡森、庞加莱与卡德尔，循「什么是真实 / 科学为何独特 / 生命的法则与密码 / 科学家的心灵 / 心智是什么」逐周追问。',
    notes: [
      {
        text: 'Tutorial 0 课程导论（Introduction）',
        file: 't0-introduction',
      },
      {
        text: 'Tutorial 1 什么是真实？（What is Real?）',
        file: 't1-what-is-real',
      },
      {
        text: 'Lecture 2 亚里士多德（Aristotle）',
        file: 'l2-aristotle',
      },
      {
        text: 'Tutorial 3 现代科学为何独特？（What Makes Modern Science Unique?）',
        file: 't3-what-makes-modern-science-unique',
      },
      {
        text: 'Lecture 3 欧几里得（Euclid）',
        file: 'l3-euclid',
      },
      {
        text: 'Tutorial 4 什么是科学理解？（What is Scientific Understanding?）',
        file: 't4-scientific-understanding',
      },
      {
        text: 'Lecture 4 牛顿（Newton）',
        file: 'l4-newton',
      },
      {
        text: 'Tutorial 5 生命的法则是什么？（What are the Laws of Life?）',
        file: 't5-laws-of-life',
      },
      {
        text: 'Lecture 5 达尔文（Darwin）',
        file: 'l5-darwin',
      },
      {
        text: 'Tutorial 6 生命的密码是什么？（What is the Code of Life?）',
        file: 't6-code-of-life',
      },
      {
        text: 'Lecture 6 沃森（Watson）',
        file: 'l6-watson',
      },
      {
        text: 'Tutorial 7 操纵生命带来什么后果？（What Impact Does the Manipulation of Life Bring?）',
        file: 't7-manipulation-of-life',
      },
      {
        text: 'Lecture 7 卡森（Carson）',
        file: 'l7-carson',
      },
      {
        text: 'Tutorial 8 什么引导科学家的心灵？（What Guides the Scientist\'s Mind?）',
        file: 't8-scientists-mind',
      },
      {
        text: 'Lecture 8 庞加莱（Poincaré）',
        file: 'l8-poincare',
      },
      {
        text: 'Lecture 9 卡德尔（Kandel）',
        file: 'l9-kandel',
      },
      {
        text: 'Tutorial 9 什么是人类心智？（What is the Human Mind?）',
        file: 't9-kandel',
      },
      {
        text: 'Lecture 10 — Needham',
        file: 'l10-needham',
      },
      {
        text: 'Tutorial 10 — Needham（What did the Chinese know about nature?）',
        file: 't10-chinese-knowledge-of-nature',
      },
    ],
  },
  {
    code: 'STA2002',
    name: 'Probability and Statistics II',
    dir: 'STA2002-Probability-and-Statistics-II',
    summary: '概率与统计 II —— 参数估计、置信区间与假设检验：从枢轴量出发的三件套推断链条。',
    notes: [
      {
        text: 'Lecture 1 引言与预备知识（Introduction and Preliminary）',
        file: 'lecture1-introduction-and-preliminary',
      },
      {
        text: 'Lecture 2 参数估计 I（Parameter Estimation I）',
        file: 'lecture2-parameter-estimation-i',
      },
      {
        text: 'Lecture 3 参数估计 II（Parameter Estimation II）',
        file: 'lecture3-parameter-estimation-ii',
      },
      {
        text: 'Lecture 4 置信区间 I（Confidence Interval I）',
        file: 'lecture4-confidence-interval-i',
      },
      {
        text: 'Lecture 5 置信区间 II（Confidence Interval II）',
        file: 'lecture5-confidence-interval-ii',
      },
      {
        text: 'Lecture 6 假设检验 I（Hypothesis Testing I）',
        file: 'lecture6-hypothesis-testing-i',
      },
      {
        text: 'Lecture 7 假设检验 II（Hypothesis Testing II）',
        file: 'lecture7-hypothesis-testing-ii',
      },
      {
        text: 'Lecture 8 假设检验 III（Hypothesis Testing III）',
        file: 'lecture8-hypothesis-testing-iii',
      },
      {
        text: 'Lecture 9 假设检验 IV（Hypothesis Testing IV）',
        file: 'lecture9-hypothesis-testing-iv',
      },
      {
        text: 'Lecture 10 顺序统计量（Order Statistics）',
        file: 'lecture10-order-statistics',
      },
      {
        text: 'Lecture 11 分位数与 Q-Q 图（Quantile and Q-Q Plots）',
        file: 'lecture11-quantile-and-qq-plots',
      },
      {
        text: 'Lecture 12 无分布置信区间（Distribution-free Confidence Interval）',
        file: 'lecture12-distribution-free-confidence-interval',
      },
      {
        text: 'Lecture 13 符号检验与 Wilcoxon 符号秩检验（Sign Test & Wilcoxon Signed Rank Test）',
        file: 'lecture13-sign-test-and-wilcoxon-signed-rank-test',
      },
      {
        text: 'Lecture 14 拟合优度检验（Goodness-of-Fit Test）',
        file: 'lecture14-goodness-of-fit-test',
      },
      {
        text: 'Lecture 15 齐性检验与独立性检验（Test for Homogeneity and Test for Independence）',
        file: 'lecture15-homogeneity-and-independence',
      },
      {
        text: 'Lecture 16 单因素方差分析与 F 检验（One-way ANOVA and F Test）',
        file: 'lecture16-one-way-anova-and-f-test',
      },
      {
        text: 'Lecture 17 双因素方差分析（Two-way ANOVA）',
        file: 'lecture17-two-way-anova',
      },
      {
        text: 'Lecture 18 简单线性回归（Introduction to Regression）',
        file: 'lecture18-introduction-to-regression',
      },
      {
        text: 'Lecture 19 回归的置信区间与预测区间（More Regression）',
        file: 'lecture19-more-regression',
      },
      {
        text: 'Lecture 20 似然比检验（Likelihood Ratio Test）',
        file: 'lecture20-likelihood-ratio-test',
      },
    ],
  },
]

/** 由 dir 拼出站点内的路径前缀（带首尾斜杠） */
export const courseBase = (c: CourseEntry) => `/${c.dir}/`

/** 某节课的侧边栏配置；带 group 的笔记合成一个可折叠小节 */
export const courseSidebar = (c: CourseEntry) => {
  const items: any[] = [{ text: '课程概览', link: `${courseBase(c)}` }]
  const groups = new Map<string, any[]>()

  for (const n of c.notes) {
    const link = `${courseBase(c)}${n.file}`
    if (!n.group) {
      items.push({ text: n.text, link })
      continue
    }
    if (!groups.has(n.group)) {
      const children: any[] = []
      groups.set(n.group, children)
      items.push({ text: n.group, collapsed: false, items: children })
    }
    groups.get(n.group)!.push({ text: n.text, link })
  }

  return [{ text: `${c.code} ${c.name}`, items }]
}

/** 全站 sidebar：按目录前缀匹配 */
export const sidebar = Object.fromEntries(
  courses.map((c) => [courseBase(c), courseSidebar(c)])
)
