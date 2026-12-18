---
title: "Lecture 24 Java 数据结构：从集合接口到排序总表"
course: CSC3100 Data Structures
lecture: "Lecture 24 - Java Data Structures"
instructor: "Li Jiang (SDS, CUHK-Shenzhen)"
source: "lecture 24 (some java data structures).pdf, p.1-38"
tags: [CSC3100, java, collections-framework, data-structures, lecture-notes]
edition: "课堂笔记：基于课件整理"
---

# Lecture 24 Java 数据结构：从集合接口到排序总表

> [!IMPORTANT]
> **考试范围（p.1）**：课件首页用红字明确写着 “Materials of this lecture will NOT be tested in the final exam”，即本讲材料不会在期末考试中考查。这是考试范围说明，不表示这些内容可以跳过。ArrayList、LinkedList、HashSet、HashMap、PriorityQueue 这些名字，在之后的 Java 代码里还会反复出现；这一讲也把整学期的数据结构与排序表收束了一遍。下面仍按完整一讲展开，你可以把它们当作工具箱来熟悉，不必当作期末背诵负担。

学到这里，你已经亲手实现过数组、链表、栈、队列、树、堆和哈希表。这一讲换一个视角：这些结构放进 Java 标准库以后，统称 Java 集合框架（Java Collections Framework, JCF）。课件没有重新推导红黑树或堆的细节，重点在于标准库怎样用接口约定“能做什么”，再用不同类决定“具体怎么做、代价有多大”。

整讲可以沿着一条问题链往下读：一个集合对外承诺了什么（接口）→ 它在内存里长成什么样（数据结构）→ 哪些操作快、哪些操作慢（代价）→ 面对具体任务该选哪个实现（取舍）。到了 p.37–38，再把这条链拉远，看成整门课的地图。课件混用了不同年代的 Java 写法：p.9–12 已经用了泛型，p.13–23 却又出现原始类型和 `new Integer(88)`。正文会保留课件的关键写法，同时在需要的地方给出今天推荐的版本，并把“课件原话”和“整理补充”分开。

## 一、先立地图：框架、接口与 Iterable 家族（p.1–7）

### 1.1 框架省掉的是重复造轮子的工作（p.2–3）

p.2 的大纲列出五块内容：Iterator/Iterable、List、Queue/Deque、Set/SortedSet、Map。p.3 先解释“框架”的含义：它提供一套现成的架构，由一组类和接口组成，而且是可选的。Java 并不强迫你使用集合框架，你完全可以自己拿数组或手写链表解决问题；使用它，图的是标准、复用和互操作性。

p.3 对集合框架的定义是“用来存储和操作一组对象的统一架构”，并明确它包含接口、实现类以及一些算法。旁边的小注说，接口是一种抽象类型，规定类必须做什么，不规定怎么做，相当于类的蓝图。理解整讲，先要抓住这层区分：`List` 这个接口说“我是有先后次序、可重复的序列，可以按下标访问”，`ArrayList` 和 `LinkedList` 则分别用动态数组和双向链表把这句承诺实现出来。

把这种分离落实到方法签名，便是参数尽量声明成接口类型：例如写 `void printAll(List<String> data)`，调用者可以传 `ArrayList`，也可以传 `LinkedList`，方法只依赖 List 的承诺。反过来，如果方法内部要用到头尾插删，就声明 `Deque<String>`，这样能表达它需要的操作范围，也更容易替换实现。

所以写 Java 时常见这样的声明：

```java
List<String> queueNames = new ArrayList<>();
Deque<Integer> stack = new ArrayDeque<>();
```

等号左边写接口，描述“我要的是一份有序、可重复的名单”；等号右边写实现，决定“用数组还是链表来存”。将来需求变了，换右边的类，左边的调用代码大多不用动。p.8 的示例把类型写成 `<data-type>`，右边仍写成不带类型参数的 `new ArrayList()`；真实代码里，今天用菱形运算符 `new ArrayList<>()` 就能让编译器从左边推断类型，不必两边重复。

### 1.2 把 p.4 的层次图读成四条分支

p.4 的图例先交代了读法：绿色框是接口（Interface），橙色框是类（Class）；实线箭头表示继承，虚线箭头表示实现，箭头都指向更一般的超类型。这里的“继承”既包括类对类的 `extends`，也包括接口对接口的 `extends`；“实现”是类对接口的 `implements`。沿着箭头往上看，可以分成四条分支：

| 分支 | 图上的关系（箭头指向上级） | 要特别留意的地方 |
|---|---|---|
| 根与 Collection | `Collection` 用实线指向 `Iterable`；`List`、`Queue`、`Set` 都用实线指向 `Collection` | `Iterable` 是最上层的根；`Collection` 是它下面容纳一组对象的总接口 |
| List 一支 | `ArrayList`、`LinkedList`、`Vector` 用虚线指向 `List`；`Stack` 用实线指向 `Vector`；`LinkedList` 另有虚线指向 `Deque` | `LinkedList` 同时能做列表和双端队列；`Stack` 只是老式 `Vector` 的子类 |
| Queue 一支 | `PriorityQueue` 用虚线指向 `Queue`；`Deque` 用实线指向 `Queue`；`ArrayDeque` 用虚线指向 `Deque` | `Queue` 下面既有普通队列的实现，也有按优先级出队的 `PriorityQueue` |
| Set 一支 | `HashSet`、`LinkedHashSet` 用虚线指向 `Set`；`SortedSet` 用实线指向 `Set`；`TreeSet` 用虚线指向 `SortedSet` | `SortedSet` 比 `Set` 多出“全序”的承诺；`TreeSet` 是它下面的树实现 |

p.4 的右半边还有独立的一支：`Map` 是顶层接口，`SortedMap` 用实线指向 `Map`；`HashMap`、`LinkedHashMap`、`Hashtable` 用虚线指向 `Map`，`TreeMap` 用虚线指向 `SortedMap`。这张图按“实现了哪条接口”来归类，因此有些线画的是间接实现关系。比如 p.31 明说 `LinkedHashSet` 同时 extends `HashSet`，标准库里 `LinkedHashMap` 也继承 `HashMap`；读图时抓住“它属于哪个接口家族”就够了，不必把每条虚线都当成直接的 `implements` 声明。

### 1.3 Iterable、Iterator 与 Collection：能遍历，才像集合（p.5–7）

p.6 说 `Iterator` 接口只提供沿一个方向（forward）逐个访问元素的能力；`Iterable` 则只规定了一个方法：

```java
Iterator<T> iterator();
```

课件进一步列出 `Iterator` 的三个方法：`hasNext()` 问还有没有下一个元素，`next()` 返回当前元素并把游标向后移动，`remove()` 删除最近一次由 `next()` 返回的元素，课件也注明它较少使用。现代 Java 的 `Iterable` 除了这个抽象方法，还带有 `forEach`、`spliterator` 等默认方法，但就这一讲而言，抓住 `iterator()` 这个入口即可。

p.7 的层次关系是：`Iterable` 是所有集合类的根接口，`Collection` 接口 extends `Iterable`，所以 `Collection` 的所有子类型也都能迭代。这样设计的直接好处是，任何“是集合”的对象都能用统一的方式遍历：

```java
Iterator<String> it = names.iterator();
while (it.hasNext()) {
    String name = it.next();
    System.out.println(name);
}

for (String name : names) {   // 增强 for，也就是 for-each
    System.out.println(name);
}
```

这两段正是 p.35 第一问问到的两种遍历方式。第二段看起来更简单，编译器在背后仍会取 `iterator()`，只是把 `hasNext()` 和 `next()` 藏了起来。p.28 遍历 `ArrayDeque` 用的正是 for-each，p.9–11 和 p.30–33 则偏好显式 `Iterator`。

`Collection` 把这些“每个集合都要会”的操作收拢成统一方法表。p.5 一共列出 19 个，按用途分组更好记：

- **增删与批量整理**：`boolean add(E e)`、`boolean addAll(Collection<? extends E> c)`、`boolean remove(Object element)`、`boolean removeAll(Collection<?> c)`、`boolean retainAll(Collection<?> c)`，以及带谓词的默认方法 `removeIf(Predicate<? super E> filter)`。`retainAll` 只保留指定集合里也出现的元素，`removeIf` 删除满足条件的元素。
- **规模与清空**：`int size()`、`boolean isEmpty()`、`void clear()`。这些方法让调用者不用关心底层是数组还是链表。
- **查询成员**：`boolean contains(Object element)`、`boolean containsAll(Collection<?> c)`。
- **转换成其他形态**：`Iterator<E> iterator()`、`Object[] toArray()`、`<T> T[] toArray(T[] a)`；还有返回顺序流、并行流和分割迭代器的 `stream()`、`parallelStream()`、`spliterator()`。
- **通用对象约定**：`equals(Object)` 与 `hashCode()`。

注意，p.5 大部分是带泛型的现代签名（例如 `add(E e)`），但 `iterator()` 一行仍写作原始的 `public Iterator iterator()`；p.7 的课堂提纲则简写成了 `boolean add(Object obj)`、`boolean addAll(Collection c)`。两种写法说的是同一个方法契约：早期没有泛型时，集合里装的都是 `Object` 引用；泛型只是在编译期替你把类型检查补上，并没有改变“集合存引用”这个运行时事实。

## 二、List 的两种骨架：动态数组与双向链表（p.8–23）

### 2.1 List 的承诺，以及课件四段示例在演示什么（p.8–12）

p.8 对 `List` 的说明有三层：它 extends `Collection`；它描述一种有顺序的（ordered）对象序列；它允许重复元素。这里的“有序”主要指有确定的先后位置和下标，不等于“按大小排序”。同一个名字可以出现两次，位置不同就是两个元素。p.8 列出的实现类是 `ArrayList`、`LinkedList`、`Vector` 和 `Stack`，并给出用 `List` 接口去实例化它们的例子。

p.9–12 连续放了四段结构相同的小程序：往容器里加若干名字，用 `Iterator` 打印，观察输出。把图面逐段核对后，可以整理成下面这张表：

| 课件页与类 | 课件的存储方式与关键词 | 加入的元素 | 图面输出 | 这张图真正想说明的事 |
|---|---|---|---|---|
| p.9 `ArrayList` | 动态数组（dynamic array）；保持插入顺序；非同步（non-synchronized）；可随机访问 | Ravi, Vijay, Ravi, Ajay | Ravi, Vijay, Ravi, Ajay | 重复的 Ravi 被保留；按加入次序迭代；数组支持按下标直接取 |
| p.10 `LinkedList` | 内部是双向链表（doubly linked list）；可重复；保持插入顺序；非同步；“操作快，因为不用移位” | Ravi, Vijay, Ravi, Ajay | Ravi, Vijay, Ravi, Ajay | 同一组数据，用链表也能保持相同顺序；删除或插入节点时不必像数组那样整体挪位 |
| p.11 `Vector` | 和 `ArrayList` 类似的动态数组；同步（synchronized）；带有许多不属于集合框架的旧方法 | Ayush, Amit, Ashish, Garima | Ayush, Amit, Ashish, Garima | 旧式容器也能按加入顺序打印，同步是它和 `ArrayList` 的关键差别 |
| p.12 `Stack` | `Vector` 的子类；实现后进先出（last-in-first-out, LIFO）；有 `push`、`pop`、`peek` | 依次 push：Ayush, Garvit, Amit, Ashish, Garima；然后 `pop()` 一次 | Ayush, Garvit, Amit, Ashish | `pop()` 弹掉的是最后入栈的 Garima，但迭代器仍按栈底到栈顶的存储顺序打印 |

p.10 的文字写 `LinkedList implements the Collection interface`，严格说只是间接成立：p.4 的图和真实 Java 类型声明都显示它实现了 `List` 与 `Deque`，而这两个接口又继承 `Collection`。p.12 的 `Stack` 演示最容易让人看糊涂：它是把名字一个一个 push 进去的，`pop()` 又确实移走了最上面的 Garima，可迭代剩下的元素却从 Ayush 开始，因为 `Stack` 继承自 `Vector`，迭代器走的是底层数组从下标 0 到末尾的方向，并非每次从栈顶弹出。用 `for (String s : stack)` 打印栈，得到的是“栈底到栈顶”的状态快照，不是连续 `pop` 的出栈顺序。

### 2.2 ArrayList：Object[]、size 与扩容这笔账（p.13–16）

p.13 说 `ArrayList` 用数组实现 `List`。数组声明为 `Object[]`，所以它能存放任意引用类型；基本类型（primitive types）不能直接塞进数组元素，但可以借由包装类型（wrapper types）间接存入。p.13 的声明是原始类型写法：

```java
ArrayList addressSequence = new ArrayList();
```

它画出的对象图里，变量 `addressSequence` 指向一个 `ArrayList` 对象，对象里有两个关键字段：`size` 和 `array`；`size` 初始为 0，`array` 指向底层数组（图里画成空数组的示意）。课件反复用的是“属性”这个词，换成 Java 实现的语言，就是 ArrayList 内部维护的字段。p.14 执行 `addressSequence.add(anAddressCounter);` 后做了三件事：把 `size` 从 0 改成 1；确保底层数组可用；让下标 `[0]` 的元素指向传入的 `anAddressCounter` 对象。图里显示的对象内容是一串类似 IP 地址的字符串加一个计数，例如 `128.159.4.201`；它只是说明“数组槽里存的是对象的引用，真正的对象在别处”。

这里还涉及泛型和自动装箱。今天推荐写 `List<Integer> nums = new ArrayList<>();`。Java 的泛型类型参数不能是基本类型，`ArrayList<int>` 不合法；能放进去的是 `Integer` 这类包装类的引用。写 `nums.add(88)` 时，编译器会自动把 `int` 装箱成 `Integer`（通常通过 `Integer.valueOf`），这叫作自动装箱（autoboxing）；写 `int x = nums.get(0)` 则会自动拆箱。理解“只能直接存引用类型”之后，看到 p.17 的 `new Integer(88)` 就不会误以为它在存 Java 的基本整数了。现代代码不需要、也不应该模仿这个构造器：Java 21 已把它标成 deprecated and marked for removal，用 `add(88)` 或 `Arrays.asList(88, 77, 66)`、`List.of(88, 77, 66)` 这样的方式即可。包装对象有额外的对象开销，空引用拆箱还会触发运行时异常，这些是理解代价时该知道的（整理补充）。

p.15 讲扩容：当已分配的数组满了，再加一个元素，就必须换更大的数组。课件给出的步骤是：分配一个长度为 $n>m$ 的新数组（旧数组长度为 $m$）；把旧数组里的值复制到新数组；让 `array` 指向新数组，旧数组被替换。图里下标从 `[0]` 一直到 `[n-1]`，原有的几个地址计数器对象仍被复制过去，数组末尾多出了可用的空槽。这里要把两个量分开：`size` 是当前实际存了多少个元素，数组的容量（capacity）是底层数组一共能放多少个槽。`size` 总是不超过容量。

课件没有规定初始容量，也没有规定一定要扩成两倍，只写了新数组长度 $n>m$。为了弄明白“为什么扩容不把追加拖成平方级”，可以做一次倍增模型的分析（整理补充，并非 p.15 原话）：假设从容量 1 开始，数组满时把容量翻倍。连续追加到 $N=2^k$ 个元素时，各次扩容的搬运量依次是 $1,2,4,\ldots,2^{k-1}$，总搬运量为

$$1+2+4+\cdots+2^{k-1}=2^k-1=N-1.$$

再加上写入这 $N$ 个新元素本身，总工作量是 $O(N)$，平均到每次追加是 $O(1)$。这个 $O(1)$ 是摊还（amortized）意义下的，并不表示每次 `add` 都立刻只花常数时间：恰好撞上扩容的那一次，要搬 $O(N)$ 个元素，单次最坏是 $O(N)$。如果反过来让容量每次只增加 1，总搬运量就会是 $1+2+\cdots+(N-1)=N(N-1)/2=O(N^2)$。可见“按几何级数增长”才是摊还分析成立的关键，具体是 1.5 倍、2 倍还是别的常数倍，只影响常数和空间浪费程度。

具体到实现，在我实际运行示例的 OpenJDK 21.0.12.1 里，用反射读取 `ArrayList` 底层 `elementData` 的长度，容量轨迹是：空列表容量 0，第一次 `add` 后为 10，第 11 次追加后为 15，第 16 次后为 22，第 23 次后为 33，第 34 次后为 49。它按大约 1.5 倍增长，并非每次都严格翻倍，符合把旧容量加上旧容量一半的常见实现策略。这个数字属于具体 JDK 的实现细节，规范没有承诺，代码不能依赖它；知道大致数量时，也可以用 `new ArrayList<>(expectedCapacity)` 预先留够空间，减少搬运（补充）。

p.16 接着讲数组实现的短处：值可以在数组尾部追加，但往中间插值需要“移位”（shifting），删值也需要移位。具体说，在下标 $i$ 处插入一个元素，要把从 $i$ 到末尾的元素统一向右挪一格，再把新值放进空出的位置；删除下标 $i$ 的元素则把右侧元素统一向左挪一格。最坏情况下 $i$ 在开头，要挪 $O(n)$ 个元素；在尾部插入或删除最后一项不需要挪动，所以很快。课件这一页的标题是 “ArrayList drawback”，它想引出链表，因此用“只能在后面加”来概括数组的廉价操作；Java 的 `ArrayList` 当然提供了带下标的 `add(index, e)` 和 `remove(index)`，只是那些操作要付出上述移位代价（关于措辞的说明见文末诚实备注）。数组的优势同样来自连续布局：只要知道基址和下标，`get(i)` 与 `set(i, e)` 都能直接定位到槽位，随机访问是 $O(1)$。

### 2.3 LinkedList：head、size、tail 与每个结点的三根句柄（p.17–20）

p.17 先给出一段旧式代码：声明原始类型 `LinkedList aList = new LinkedList();`，再依次 `add(new Integer(88))`、`add(new Integer(77))`、`add(new Integer(66))`。图里画的是三次添加后的状态：`aList` 对象有 `head`、`size`、`tail` 三个字段，`size` 为 3；`head` 指向装着 88 的第一个结点，`tail` 指向装着 66 的第三个结点；三个结点之间，向前的箭头依次连接，向后的箭头也依次连接，分别指向相邻节点。p.18 把属性写得很直白：`head` 是对第一个结点的链接，`size` 是结点数，`tail` 是对最后一个结点的链接；每个结点含三根句柄（handles），分别指向下一个结点、前一个结点、所存的对象；正是 next 和 previous 这两根链接让它成为双向链表。

把 p.17–18 的图转写成等宽示意，大致是这样（按图重画，并补出端点通常为 `null`）：

```text
aList:  head ─► [prev | 88 | next] ⇄ [prev | 77 | next] ⇄ [prev | 66 | next] ◄─ tail
        size = 3
```

这里的“句柄”可以理解成 Java 的对象引用。图画成带箭头的格子，是为了强调引用关系；实际写 Java 时，链表的结点是内部对象，程序员通常只通过 `head`、`tail` 和公共方法间接操作它，不会在外部手动改 next 指针。`head` 的前驱和 `tail` 的后继在图里没有画出另一个结点，标准实现中对应 `null`：走到链表两端就停止。

p.19–20 演示从空表到第一次添加。执行 `LinkedList addressSequence = new LinkedList();` 后，构造出空表，`size` 为 0，`head` 和 `tail` 都没有指向任何结点。第一次 `addressSequence.add(anAddressCounter);` 时，系统新建一个结点，让结点的数据部分指向传入的 `AddressCounter` 对象（图里写的是 `123.111.345.444, 1`，表示这串地址和计数 1），再让 `head` 和 `tail` 同时指向它，最后把 `size` 改成 1；此时它的前驱和后继都为空。p.20 的文字接着说明，后续每次添加都会“创建更多结点和数据值，并调整链接”：在尾部添加时，让旧尾结点的 next 指向新结点，让新结点的 prev 指向旧尾结点，再把 `tail` 移到新结点，`size` 加一。有 `tail` 直接指向最后一个结点，尾部追加不需要从头遍历，花费 $O(1)$；头部操作也有 `head` 可用，同样是 $O(1)$。

p.17 的 `new Integer(88)` 是旧式显式装箱写法，现代 Java 中应写成 `aList.add(88)`，让自动装箱完成转换；若是类型安全的写法，则声明为 `List<Integer> aList = new LinkedList<>();` 或 `LinkedList<Integer> aList = new LinkedList<>();`。之所以把原始类型当作旧时代写法来讲，是因为 p.21 马上就要展示它的后果：从原始链表中取出来的引用，编译器只知道它是 `Object`。

### 2.4 按下标读写，为什么比按下标访问数组慢（p.21–22）

p.21 的代码是关键的一行：

```java
((AddressCounter) addressSequence.get(index)).incrementCount();
```

课件把它拆成两步理解。第一步，`LinkedList` 没有一块带下标的连续数组，所以 `get(index)` 要先从 `head` 出发，沿 next 链接逐个经过结点，找到第 `index` 个结点，再返回该结点里存的对象引用。第二步，因为 `addressSequence` 是原始类型，`get` 的返回类型被视为 `Object`，要调用 `AddressCounter` 的方法，前面必须加 `(AddressCounter)` 强制转换。写成现代泛型 `List<AddressCounter> addressSequence = new LinkedList<>();` 后，`get(index)` 的静态类型就是 `AddressCounter`，可以直接写 `addressSequence.get(index).incrementCount();`，既省掉了强制转换，也让编译器在加入错误类型时立刻报错。

p.22 用 `for (int i = 0; i < addressSequence.size(); i++) System.out.println(addressSequence.get(i));` 打印整个链表，并在图上标了两处：`size()` 决定循环次数上界；`get(i)` 从第一个结点开始，走约 $i$ 步才到达目标。紧接着的结论是，每次 `get(i)` 都会重新经过前面已经访问过的那段结点，因此这种打印方式效率低。把代价算完（由课件机制直接推得）：取第 $0$ 个元素几乎立刻返回，取第 $1$ 个走一步，取第 $2$ 个走两步，直到取第 $n-1$ 个走 $n-1$ 步；合计

$$0+1+\cdots+(n-1)=\frac{n(n-1)}{2}=O(n^2).$$

所以同样是“遍历并打印 $n$ 个元素”，用 for-each 是 $O(n)$，用“下标 for 循环 + `get(i)`”在课件模型下却是 $O(n^2)$。p.21 和 p.22 的文字有一处差一陷阱：p.22 说每次 `get(i)` 会经过前 $i-1$ 个结点，而按它自己前一句“从 head 走 $i$ 次”以及一般从 0 开始的下标，代价的量级都是 $O(i)$，差一个常数不影响平方级结论。另外，现代 OpenJDK 的 `LinkedList.get(i)` 会判断下标离头近还是离尾近，从较近的一端走，单次是 $O(\min(i,n-1-i))$；最坏仍是 $O(n)$，整段下标循环仍是 $O(n^2)$，只是系数可能小一些（整理补充，课件按从 head 出发的模型讲）。

### 2.5 任意位置插入：改几根链接容易，先找到位置不容易（p.23）

p.23 回应了 p.16 留下的问题：数组往中间插要整体移位，而链表可以“把新结点放到任何位置”。课件给出的调用是 `addressSequence.add(n, new anAddressCounter);`，并列出它要做的事：建立新结点；必要时更新 `head` 和 `tail` 的链接；调整相邻结点的句柄链接，使新结点成为第 $n$ 个元素；为数据项分配内存。图面没有展开的一步是“先走到第 $n$ 个位置”。链表没有下标槽，`add(index, e)` 仍要先从 `head` 找到第 `index-1` 个结点（或者从 `tail` 反向找），这需要 $O(n)$ 时间；找到之后，改变前后结点的 next/prev 指针确实是 $O(1)$。因此，“不用移位”省掉的是搬元素的线性代价，定位的那份线性代价还在。

下表把两种实现放在一起。除特别注明外，这张复杂度表是整理补充，课件并未给 L24 的 Big-O 表；p.22 只明确说了重复 `get` 的低效，p.16、p.23 则定性讲了移位和插入过程。

| 操作 | `ArrayList` | `LinkedList` | 原因与备注 |
|---|---|---|---|
| `get(i)`、`set(i, e)` | $O(1)$ | 最坏 $O(n)$ | 数组直接定位槽位；链表要沿链接走；课件 p.21–22 按从 `head` 找的模型讲解 |
| `add(e)` 尾部追加 | 摊还 $O(1)$，触发扩容时单次 $O(n)$ | $O(1)$ | 数组直接写到 `size` 处；链表通过 `tail` 接到末尾 |
| 删除最后一个元素 | $O(1)$ | $O(1)$ | `ArrayList.remove(size - 1)` 不用挪动；有尾指针时直接改链接 |
| `add(0, e)` 或 `add(i, e)` | 最坏 $O(n)$ | 最坏 $O(n)$；在头/尾且直接操作首尾方法时为 $O(1)$ | 数组要移位；链表要先定位到第 $i$ 个位置，再改指针 |
| `remove(i)` | 最坏 $O(n)$ | 最坏 $O(n)$；删首尾用 `removeFirst`/`removeLast` 或相应迭代器方法时为 $O(1)$ | 同上；按对象删除还多一步查找 |
| `size()` | $O(1)$ | $O(1)$ | 两边都维护 `size` 字段；p.18 的图里有这个字段 |
| `contains(e)`、`remove(Object)` | 最坏 $O(n)$ | 最坏 $O(n)$ | 不知道位置时都要逐个比；数组移位另算，但量级仍为 $O(n)$ |
| 迭代全部元素 | $O(n)$ | $O(n)$ | 用迭代器或 for-each；链表顺序访问时不必每次 `get` 重走 |

从工程选择看，`ArrayList` 适合读多写少、尤其是频繁按下标读和尾部追加；`LinkedList` 适合已知位置在头尾、需要频繁在头尾接上的队列式使用，或者已经拿着迭代器/结点位置做中间插入删除的场合。Java 的 `LinkedList` 还实现了 `Deque`，所以在“链表更适合队列”的场景里，现代代码更常选 `ArrayDeque`，或者把 `LinkedList` 当作双端队列。顺带说内存：数组要预留连续空间，可能有空槽；链表每个结点除数据引用外，还要保存 prev、next 两根引用和对象头开销，总空间未必更省。这也是为什么不能只背一句“链表增删快”。

### 2.6 Vector 与 Stack：能运行的老设计，不一定是今天的好选择（p.11–12）

p.11 说 `Vector` 和 `ArrayList` 一样使用动态数组，差别在于它是同步的（synchronized），并且带有不少不属于 Collection framework 的方法。p.12 说 `Stack` 是 `Vector` 的子类，用它的所有方法，再加 `pop()`、`peek()`、`push(Object o)` 来体现后进先出。旧教材和旧项目里常能见到 `Vector`、`Stack`，读得懂是必要的。

今天的建议要分开两层。第一层是课件陈述：`Vector` 方法带同步，`Stack` 继承 `Vector`，所以 `Stack` 也带着列表的随机访问和迭代能力，它的迭代顺序是存储顺序而非出栈顺序。第二层是补充的工程判断：`Vector` 的同步是方法级的，只能保证单个调用互斥，若你要“先检查再修改”或“一边迭代一边改”，仍然要自己加锁，所以它并不能让一整段业务逻辑自动线程安全；在单线程代码里，每次取锁还白付同步开销。现代 Java 更常用的替代是：要列表用 `ArrayList`，要栈或双端操作用 `Deque<E> stack = new ArrayDeque<>();`，并调用 `push`、`pop`、`peek`（这些方法在 `Deque` 上的含义会在第四节说明）；确实需要线程安全的列表时，再按场景考虑并发容器或显式同步。这个旧式问题不考，却是读旧项目时常见的一类例子。

## 三、Queue 与 PriorityQueue：排队的规则，由谁先出队（p.24–26）

### 3.1 Queue 的 FIFO 约定，以及一个特殊的实现（p.24）

p.24 说 `Queue` 接口保持先进先出（first-in-first-out, FIFO）的性质，可以把它看成一种用来暂存待处理元素的有序表：先放进去的元素先出来。图上列出三个实现：`PriorityQueue`、`LinkedList`、`ArrayDeque`。其中 `PriorityQueue` 的元素按优先级处理，而且不允许存 `null`。课件还给出实例化写法：

```java
Queue<String> q1 = new PriorityQueue<>();
Queue<String> q2 = new ArrayDeque<>();
```

这里需要把“普通队列的 FIFO”与“优先队列的优先级顺序”分开。`LinkedList` 和 `ArrayDeque` 当普通队列用时，`offer` 从队尾进、`poll` 从队头出，FIFO；`PriorityQueue` 虽然也实现 `Queue` 接口，却重写了“下一个出队是谁”的规则：它每次让优先级最高（默认自然顺序下最小）的元素出队。因此不要把 p.24 开头那句“Queue 保持 FIFO”直接套到所有 `Queue` 对象上，课件从 p.25 开始就在专门处理这个反差。标准 Java 的 `Queue` 文档也说得更谨慎：队列通常按 FIFO 排列，但并不一定，优先级队列就是反例（补充）。

p.25–26 还交替用了 `element()`/`peek()` 和 `remove()`/`poll()` 两对方法。标准 `Queue` 的常见约定是成对提供两套接口：`offer`/`add` 负责入队，`poll`/`remove` 负责取队首并删除，`peek`/`element` 只看队首。前一套在队列为空或容量受限时用特殊返回值表示失败，`offer` 返回 `false`、`poll` 与 `peek` 返回 `null`；后一套在无法完成时抛异常，`add` 可能抛 `IllegalStateException`，空的队列调用 `remove` 或 `element` 会抛 `NoSuchElementException`。由于本讲的 `PriorityQueue` 和 `ArrayDeque` 都不允许元素本身为 `null`，`poll`/`peek` 得到的 `null` 只可能表示队列为空。这些命名分工是标准 Queue 接口的通常语义，课件只演示了调用和输出，属于补充。

### 3.2 PriorityQueue 的两个顺序：迭代不是排序（p.25–26）

p.25 的程序新建 `PriorityQueue<String>`，依次加入四个名字：`Amit Sharma`、`Vijay Raj`、`JaiShankar`、`Raj`。然后它做了几件事：

- 打印 `queue.element()` 和 `queue.peek()`，两次输出都是 `head:Amit Sharma`。这两个方法都只返回队首、不删除元素，所以连续打印两次不会少人。
- 用 `Iterator` 遍历，红框标出的顺序是：`Amit Sharma`、`Raj`、`JaiShankar`、`Vijay Raj`。课件在旁边追问 “Why we get a different order?”。
- 调用 `queue.remove()` 和 `queue.poll()`，各删除一个元素；再用新的迭代器遍历，输出剩下两个：`Raj`、`Vijay Raj`。

p.26 用同一组名字换了一段更短的代码：先用迭代器打印，输出与 p.25 的迭代顺序相同；再用 `while (q.size() > 0) System.out.println("pool:" + q.poll());` 反复弹出。图面输出如下，`iter:` 和 `pool:` 两个前缀都照录：

```text
iter: Amit Sharma
iter: Raj
iter: JaiShankar
iter: Vijay Raj

pool:Amit Sharma
pool:JaiShankar
pool:Raj
pool:Vijay Raj
```

这里的 `pool:` 是课件笔误：代码里的打印标签写成了 `pool:`，所以输出也跟着这样显示，实际调用的方法却是 `poll()`。两边对照，答案就藏在 p.26 的三句话里：`PriorityQueue` 用堆（heap）这个数据结构实现；从队列里删除元素时，被删除的是优先级最高的元素；用迭代器枚举元素时，枚举过程不考虑优先级值。

把这两条顺序放回堆的底层数组，道理就清楚了。默认自然排序下，字符串越小优先级越高，所以这四个名字按优先级从小到大依次是 `Amit Sharma`、`JaiShankar`、`Raj`、`Vijay Raj`。但堆只保证父结点不大于子结点，并不保证整个数组已经排好。课件这四次插入后，堆数组访问顺序恰好是：

```text
下标:    0             1          2           3
内容:  Amit Sharma     Raj     JaiShankar   Vijay Raj
```

看下标关系：下标 0 的 `Amit Sharma` 比下标 1、2 的都小；下标 1 的 `Raj` 是下标 3 的 `Vijay Raj` 的父结点，也满足 `Raj < Vijay Raj`。下标 1 的 `Raj` 与下标 2 的 `JaiShankar` 是兄弟，谁在数组前面都可以。迭代器只是从数组下标 0 顺着走到 `size - 1`，于是直接看到这个“层序数组”，以为 `Raj` 排在 `JaiShankar` 前面；可只要调用 `poll()`，堆就会拿最后一个元素补到根、再向下调整，让 `JaiShankar` 成为新的根。第一次 `poll()` 得到 `Amit Sharma`，第二次得到 `JaiShankar`，之后的迭代才看到剩余的 `Raj`、`Vijay Raj`。把四个名字全部 `poll` 完，出队顺序正好是从小到大。我们的运行示例用整数 `3, 1, 2` 复现了同一现象：直接打印队列得到 `[1, 3, 2]`，连续 `poll` 得到 `1, 2, 3`（真实输出见第七节）。

因此判断优先队列不能靠“打印出来看着是否有序”，要看你是用 `poll` 按优先级取，还是用迭代器/`toString()` 只观察内部数组。`PriorityQueue` 不允许 `null`，因为优先级比较需要可比较的非空元素；这一条 p.24 已明确写出。若想按从大到小出队，可在构造时传入反向比较器，例如 `new PriorityQueue<>(Comparator.reverseOrder())`，这是补充写法，课件没有展开比较器。

课件本身没有给 `PriorityQueue` 写 Big-O。作为整理补充，标准实现的常见代价是：`offer`/`add` 与 `poll`/`remove` 最坏 $O(\log n)$，对应堆的一次上滤或下滤；`peek`/`element` 是 $O(1)$；`contains`、按对象 `remove` 与迭代是 $O(n)$，因为堆数组并没有按查找顺序组织。把这一节和 L17 的堆放在一起看，`poll` 之所以能“每次拿出最小/最大”，靠的是堆性质，而非一个随时保持全序的数组。

## 四、Deque 与 ArrayDeque：两端都能进出的队列（p.27–28）

p.27 说 `Deque` 接口 extends `Queue`，表示双端队列（double-ended queue），允许在两端进行插入和删除。p.27 的示例是旧式写法 `Deque d = new ArrayDeque();`，今天写成 `Deque<String> d = new ArrayDeque<>();`。p.28 的程序把三个名字依次 `add` 到 `Deque<String>`：`Gautam`、`Karan`、`Ajay`，再用 p.28 展示的 for-each 迭代，输出正是加入的顺序：

```text
Gautam
Karan
Ajay
```

`ArrayDeque` 实现了 `Deque` 接口，和普通队列相比，它既能从队头进出，也能从队尾进出。p.28 末尾还给了两个性能与容量上的说法：它比 `ArrayList` 和 `Stack` 快；它没有容量限制（no capacity restrictions）。这里的“没有容量限制”要按“不是固定容量数组，元素多了会自动扩容”来理解，并非数学上可以无限存储：实际实现是可扩容的数组（环形缓冲区），最终仍受内存和整数下标范围限制。标准 API 中 `ArrayDeque` 不允许 `null`，也没有对外承诺线程安全；这两点是补充说明，p.28 没有逐条写出。

课件 p.28 的示例只用了 `add` 和 for-each，没有演示两端方法。要真正把双端能力用起来，常用的成对操作如下（整理补充，方法名来自 `Deque` 接口）：

| 想做的事 | 队头（first/head） | 队尾（last/tail） |
|---|---|---|
| 尾部追加或两端插入 | `addFirst(e)` / `offerFirst(e)` | `addLast(e)` / `offerLast(e)` |
| 只看不删 | `getFirst()` / `peekFirst()` | `getLast()` / `peekLast()` |
| 删除元素 | `removeFirst()` / `pollFirst()` | `removeLast()` / `pollLast()` |
| 当栈用时 | `push(e)` 相当于 `addFirst(e)`；`pop()` 相当于 `removeFirst()`；`peek()` 看队头 | 通常不在“栈顶”这一端操作 |
| 当普通队列用时 | `poll()` 从队头取，`peek()` 看队头 | `offer(e)` 或 `add(e)` 从队尾加 |

带 `First`/`Last` 的方法把“从哪一端”写进了名字，读代码时不容易混。`ArrayDeque` 同时适合队列和栈：作为队列时，默认 `offer`/`poll` 走队尾进、队头出，所以 p.28 连续 `add` 后从头到尾迭代得到 `Gautam, Karan, Ajay`；作为栈时，`push` 和 `pop` 都在队头一端完成，不必再依赖 `Vector` 的旧类。我们的运行示例展示了这一点：依次 `addLast("middle")`、`addFirst("front")`、`addLast("back")` 后内容为 `[front, middle, back]`，再分别 `removeFirst()` 和 `removeLast()`，得到 `front`、`back`，只剩 `[middle]`。

至于 p.28 说 “ArrayDeque is faster than ArrayList and Stack”，这是课件给出的使用倾向，可理解为在常见的队列、栈用法下它通常比旧式 `Stack` 及更重的 `ArrayList` 更合适；它不是对所有数据量、所有操作和所有 JVM 的性能保证。作为整理补充，标准实现中 `ArrayDeque` 在两端 `offer`、`poll`、`push`、`pop` 的摊还代价是 $O(1)$，偶尔触发扩容时单次会变慢；它不实现 `List`，所以没有按任意下标访问的 `get(i)`。具体选型时，记住它的定位就够了：需要两端进出或想替代 `Stack` 时，优先考虑 `ArrayDeque`。

## 五、Set 家族：先保证不重复，再谈用什么顺序（p.29–33）

### 5.1 Set 的约定：没有下标，重复只留一份（p.29）

p.29 说 `Set` 接口 extends `Collection`，表示不允许重复项的无序集合，最多可以存放一个 `null`，并列出三个实现：`HashSet`、`LinkedHashSet`、`TreeSet`。这里“无序”的准确读法是接口不提供像 `List` 那样的位置下标，也不要求每个实现都保留插入顺序；具体到实现，`HashSet` 不保证顺序，`LinkedHashSet` 明确维护插入顺序，`TreeSet` 则按大小升序排列。把“没有位置下标”与“所有 Set 都乱序”分开，后面三页的差异就讲得通了。

对调用者而言，Set 最常用的操作是“加进去看看是否已经存在”和“在不在里面”。现代 Java 中，标准实现用 `equals` 判断两个元素是否相等，并配合 `hashCode` 定位哈希桶；两个逻辑相等的对象只会留下一个（整理补充）。同一个元素重复加入时，`add` 返回 `false`，集合内容不变；第一次加入返回 `true`。这一点用输出体会最直接，后面第七节的程序也会实际运行。

把这条规则放进一个小场景：遍历一份学号列表时，执行 `if (!seen.add(id)) duplicates.add(id);`，第一次见到的学号被加入 `seen` 并返回 `true`，重复学号返回 `false`，于是被收集到 `duplicates`；`seen` 本身只留每个学号一份。这段惯用法同时用到 `add` 的返回值与 Set 的去重语义，正是后面 p.35 第六问想引导的应用场景。

### 5.2 三种 Set，三种排序方式（p.30–33）

p.30 的 `HashSet`、p.31 的 `LinkedHashSet`、p.33 的 `TreeSet` 都用了 `Ravi`、`Vijay`、`Ajay` 这一组名字做演示，而且每页都把 `Ravi` 加了两次，但课件图面上的输出并不一样。下面这一列是从三张图里分别读出的，不用某个 JDK 的运行结果去改它：

| 课件页与实现 | 图面强调的机制与性质 | 加入的名字（按课件代码） | 课件图面的迭代输出 |
|---|---|---|---|
| p.30 `HashSet` | 用哈希表存储，contains unique items | Ravi、Vijay、Ravi、Ajay | `Vijay, Ravi, Ajay` |
| p.31 `LinkedHashSet` | extends `HashSet`、implements `Set`；保存唯一元素；维护插入顺序；允许 null | Ravi、Vijay、Ravi、Ajay | `Ravi, Vijay, Ajay` |
| p.33 `TreeSet` | 用树存储；具体是红黑树（red-black tree）；元素唯一；按升序存放 | Ravi、Vijay、Ravi、Ajay | `Ajay, Ravi, Vijay` |

p.30 的图说明 HashSet 靠哈希表（hash table）保存元素，因此元素唯一，但没有承诺按加入的先后输出。Ravi 加了两遍，最后只见一次；输出以 Vijay 开头，和加入顺序不同。它也没有按字母排序，因为 Ajay 排在 Ravi 后面。哈希表究竟按什么次序遍历，要看对象的哈希值、表容量以及具体实现版本；同样的代码在另一台 JDK、另一个初始容量下可能给出不同的行序（整理补充）。所以 `HashSet` 的正确用法是只依赖“有哪些元素、每个至多一次”，不依赖“第几个是谁”。

p.31 的 LinkedHashSet 补上了顺序这一项：它 extends HashSet，同时实现 Set，拥有 HashSet 的唯一性，另外维护插入顺序（insertion order），并且允许 null 元素。第二次加入 Ravi 不产生新元素，也不改变 Ravi 原来所在的位置，所以剩下的是 `Ravi, Vijay, Ajay`。课件把这句性质表述成 “LinkedList implementation of Set interface”，听起来像它用 `java.util.LinkedList` 存元素；准确理解应是它在哈希表之外还用一条贯穿所有条目的链接链表来记住插入先后，它本身并不是 `java.util.LinkedList` 的子类，继承链上的父类是 `HashSet`。这是整理时补出的实现背景，p.31 的文字只给了“extends HashSet / maintains insertion order”这些结论。

p.32 的 SortedSet 是 Set 的一个分支。课件说它是在 Set 基础上提供全序（total ordering）的接口，元素按递增（升序）排列，还提供一些体现自然顺序（natural ordering）的额外方法。回到 p.4 的层次图，`SortedSet` 用实线指向 `Set`，也就是说它比 Set 多了与顺序有关的承诺；p.32 没有展开这些额外方法的名字，作为补充，标准库中常见的有 `first()`、`last()`、`headSet()`、`tailSet()`、`subSet()`，用于取最小、最大和按范围取子集。标准的 `TreeSet` 实现了 `SortedSet`，它的自然顺序来自元素实现的 `Comparable` 比较；字符串按字典序比较，所以 `Ajay`、`Ravi`、`Vijay` 三个名字的先后可以直接比较出来。

p.33 的 TreeSet 讲存储：使用树结构，具体是红黑树（red-black tree），像 HashSet 一样只包含唯一元素，访问与查找很快，元素按升序存放。图面输出 `Ajay, Ravi, Vijay`，与加入的次序不同，却正好是字母升序。红黑树是自平衡二叉搜索树的一种（补充），它通过着色与旋转把树高保持在 $O(\log n)$ 量级，因此标准实现对 `add`、`remove`、`contains` 等单元素操作通常给出 $O(\log n)$ 的代价，完整迭代是 $O(n)$；p.33 只说了“quite fast”，这些 Big-O 是整理补充。课件 p.32–33 没有提比较器，因此默认情形下看自然顺序即可；现代 Java 也允许在构造 TreeSet 时传入 `Comparator` 自定义次序，例如 `new TreeSet<>(Comparator.reverseOrder())` 会得到降序，Comparator 本身属于补充用法。自然顺序的 TreeSet 要求元素能互相比较，向其中加入 `null` 会在比较时抛出 `NullPointerException`（我们已在 OpenJDK 21 实测）；带能处理 null 的 Comparator 属于特殊变体，不改变这里的默认结论。

把三种实现放在一起，可以整理成下面这张选型表。前三行“如何存”的机制与复杂度是补充说明，顺序与 null 规则则分别有 p.29–33 的文字为据：

| 实现 | 底层机制（补充） | 允许重复？ | 迭代顺序 | 能否放 null |
|---|---|---|---|---|
| `HashSet` | 哈希表 | 不允许 | 不保证；随哈希值与容量而变 | 至多一个 |
| `LinkedHashSet` | 哈希表 + 记录插入次序的双向链表 | 不允许 | 插入顺序，重复加入不改变首次位置 | 至多一个 |
| `TreeSet` | 红黑树（自平衡二叉搜索树） | 不允许 | 按自然顺序或给定 Comparator 排列 | 自然顺序时不接受 null |

选择时按需求分层：只需要成员查询和去重、不关心顺序，用 `HashSet` 平均代价最低；既要删除重复又要保留首次出现顺序，用 `LinkedHashSet`；还要随时按大小取或有序输出，用 `TreeSet`。要记住 TreeSet 同时承担了“去重”和“排序”，如果原列表有重复而你希望排序后保留重复，就不该直接塞进 TreeSet，而应考虑先对列表排序或使用其他结构（补充）。

## 六、Map：用键来找值，和 Collection 并列（p.34 及 p.4）

p.34 开头先交代了一个容易被忽略的定位：Map 接口不是 Collection 接口的子类型，所以它的行为与前面几类集合有所不同。Map 仍然是 Java Collections Framework 的一部分，但继承树上它站在 p.4 的右边，是单独的一支。它保存的是键值对（key-value pair），每个键（key）唯一，一个键至多对应一个值，不同键可以对应相同的值。因为装的是“键到值”的映射而不是一排单独的元素，Map 没有 `iterator()`，不能直接写 `for (String s : hashMap)`；遍历它通常要取键集合、值集合或键值条目集合（补充）。

p.34 介绍 `HashMap` 是基于哈希表（hash table）的 Map 实现，用键值对存元素。图上还给出了构造语句 `HashMap<Integer, String> hashMap = new HashMap<Integer, String>();` 和四个 `put`：`1 → One`、`2 → Two`、`3 → Three`、`4 → Four`。课件底部的输出是：

```text
{1=One, 2=Two, 3=Three, 4=Four}
```

这个输出碰巧按键从小到大显示，但不能据此把 HashMap 当作有序映射。它的迭代顺序由哈希表决定，换一组键就可能变，并且同样不保证在不同运行、不同容量下保持一致。p.4 的 Map 分支还列了 `LinkedHashMap`、`Hashtable` 和 `TreeMap`，以及 `Map` 下的 `SortedMap`：`SortedMap` 用实线指向 `Map`，`TreeMap` 用虚线指向 `SortedMap`，表示按键有序的映射家族。补充一句，`LinkedHashMap` 默认保留插入顺序，`TreeMap` 按键的自然顺序或 Comparator 排列，`Hashtable` 是较旧的同步实现；这些内部性质在 p.34 只有名字，没有展开。

Map 的两条基本语义，用 p.34 的四个 put 就能理解。`put(key, value)` 在键不存在时新建映射；键已存在时用新值覆盖旧值，并返回旧值（补充）。`get(key)` 按键取对应的值，键不存在时返回 `null`（补充）。课件没有演示计数，我们第七节的程序会用 `freq.merge(w, 1, Integer::sum)` 一边遍历词列表一边修改映射：键第一次出现时放入 1，再次出现时与旧值相加。这个例子把三者的分工说得很清楚：List 负责保留每一个词的原始顺序与重复，Set 只留下不同的词，Map 则给每个不同的词配一个计数。

实际写代码时，遍历 Map 一般不能直接对 Map 用 for-each，而要先选一个视图：`entrySet()` 给出键值对条目，适合同时用到键和值；`keySet()` 只给键，`values()` 只给值。例如 `for (Map.Entry<String, Integer> e : freq.entrySet())` 可以分别用 `e.getKey()` 和 `e.getValue()` 读取。现代 Java 还提供 `forEach`、`getOrDefault`、`compute` 等便捷方法（补充）。遍历期间直接修改映射的结构可能让迭代器失效，若只是读取或按约定更新已有键的值，应留意所用方法是否允许并发修改的语义。

下面这张表是整理补充，对应 p.34 以及对前面 List、Set 的回顾，并非 p.35 的原始问答：

| 维度 | `List` | `Set` | `Map` |
|---|---|---|---|
| 元素单位 | 单个元素 | 单个元素 | 键值对 key → value |
| 重复规则 | 允许重复 | 不允许重复 | 键唯一；值可以重复 |
| 位置与顺序 | 有下标、有先后次序 | 没有位置下标；`LinkedHashSet` 保插入顺序，`TreeSet` 按值排序，`HashSet` 不保序 | 不靠下标；按键或条目访问；`HashMap` 不保序，`TreeMap` 按键排序（补充） |
| 取数据入口 | `get(i)`、`add(e)`、迭代 | `contains(e)`、`add(e)`、迭代 | `get(k)`、`put(k,v)`、`entrySet()`、`keySet()`、`values()` |
| 和 Collection 的关系 | extends `Collection` | extends `Collection` | 不是 `Collection` 的子类型 |

当题目问“HashMap 和 HashSet 的区别”时，它们都用了哈希表，却不是一种东西的两个名字：HashSet 是“单个元素不重复”的集合，看的是某个元素在不在；HashMap 是“键到值”的映射，看的是某个键对应什么值。标准实现里 HashSet 确实借用了 HashMap 来存元素，把元素当作键、值统一使用一个共享的固定哑值对象，所以二者在哈希查找代价上相近；从接口和用途看，一个是 Set，一个是 Map，后者不属于 Collection。下面的对照同样是补充：

| 对照点 | `HashMap<K, V>` | `HashSet<E>` |
|---|---|---|
| 角色 | 键到值的映射 | 不重复元素的集合 |
| 唯一性约束 | 键唯一，值可重复 | 元素唯一 |
| 主要查询 | `get(key)` 得到值 | `contains(element)` 得到布尔值 |
| 接口归属 | `Map`，不是 `Collection` 的子类型 | `Set`，而 `Set` extends `Collection` |

## 七、把容器放进一个可运行的程序（真实编译与输出）

前面很多例子是课件里的片段。为了把“顺序”放在同一个程序里比较，我写了一个单文件程序，只使用现代 Java 的泛型声明和菱形运算符，保存为课程工作区的 `_work/tmp/L24/CollectionsDemo.java`。它用 JDK 21 编译和运行，实际运行环境是 OpenJDK 21.0.12.1（Temurin），`javac 21.0.12.1`。你看到的 HashSet 和 HashMap 输出行序来自这一次运行，不应被当作这些类的固定顺序。

源码如下：

```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
import java.util.Queue;
import java.util.Set;
import java.util.TreeSet;

public class CollectionsDemo {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(List.of("java", "heap", "java", "map", "set"));
        words.add("queue");
        words.add(1, "list");
        System.out.println("List（允许重复，按加入/插入位置排列）: " + words);

        Set<String> hashSet = new HashSet<>(words);
        Set<String> linkedSet = new LinkedHashSet<>(words);
        Set<String> treeSet = new TreeSet<>(words);
        System.out.println("HashSet（去重，不保证迭代顺序）: " + hashSet);
        System.out.println("LinkedHashSet（去重，保留首次出现顺序）: " + linkedSet);
        System.out.println("TreeSet（去重，字典序升序）: " + treeSet);

        Queue<Integer> fifo = new ArrayDeque<>();
        for (int x : new int[] {3, 1, 2}) {
            fifo.offer(x);
        }
        System.out.println("Queue 出队: " + fifo.poll() + ", " + fifo.poll() + ", " + fifo.poll());

        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.addAll(List.of(3, 1, 2));
        System.out.println("PriorityQueue 迭代顺序: " + heap);
        System.out.println("PriorityQueue 出队: " + heap.poll() + ", " + heap.poll() + ", " + heap.poll());

        Deque<String> deque = new ArrayDeque<>();
        deque.addLast("middle");
        deque.addFirst("front");
        deque.addLast("back");
        System.out.println("Deque 两端加入后: " + deque);
        String first = deque.removeFirst();
        String last = deque.removeLast();
        System.out.println("Deque 两端移除: first=" + first + ", last=" + last + "，剩余=" + deque);

        Map<String, Integer> freq = new HashMap<>();
        for (String w : words) {
            freq.merge(w, 1, Integer::sum);
        }
        System.out.println("Map 计数: " + freq);
        System.out.println("键 java 的值: " + freq.get("java") + "；键 tree 的值: " + freq.get("tree"));
    }
}
```

在源码所在目录执行 `javac -encoding UTF-8 CollectionsDemo.java`，再执行 `java CollectionsDemo`，得到的真实输出如下。中文注释和标签在 UTF-8 终端正常显示：

```text
List（允许重复，按加入/插入位置排列）: [java, list, heap, java, map, set, queue]
HashSet（去重，不保证迭代顺序）: [java, set, list, heap, map, queue]
LinkedHashSet（去重，保留首次出现顺序）: [java, list, heap, map, set, queue]
TreeSet（去重，字典序升序）: [heap, java, list, map, queue, set]
Queue 出队: 3, 1, 2
PriorityQueue 迭代顺序: [1, 3, 2]
PriorityQueue 出队: 1, 2, 3
Deque 两端加入后: [front, middle, back]
Deque 两端移除: first=front, last=back，剩余=[middle]
Map 计数: {set=1, java=2, heap=1, list=1, map=1, queue=1}
键 java 的值: 2；键 tree 的值: null
```

对照着看，输出的每一组都在回答一个区别：

- **List 保留重复与位置。** 初始词表里 `java` 出现两次；尾部追加 `queue`，再在下标 1 插入 `list`，所以 `heap` 从下标 1 被挤到 2，`list` 直接出现在 `java` 之后。`List.of(...)` 只是提供一个不可变的初始数据源，`new ArrayList<>(...)` 复制出了可修改的列表。
- **三个 Set 从同一个 List 构造，却给出三种次序。** 重复的 `java` 都没了。`LinkedHashSet` 是首次出现顺序 `java, list, heap, map, set, queue`；`TreeSet` 是字典序 `heap, java, list, map, queue, set`；`HashSet` 的 `java, set, list, heap, map, queue` 与两者都不同，换一个 JDK 版本或容量可能换个行序。单凭这一点，就能判断某个需求该选哪个实现。
- **普通 Queue 与 PriorityQueue 的对照。** 两者都按 `3, 1, 2` 放入，普通队列按先进先出取出 `3, 1, 2`；优先队列直接打印底层堆数组的顺序是 `[1, 3, 2]`，连续 `poll()` 才按优先级得到 `1, 2, 3`。这与 p.25–26 的四个名字完全同型。
- **Deque 从两端插入、删除。** 先加 `middle`，再在队头加 `front`，最后在队尾加 `back`，得到 `[front, middle, back]`；删头得 `front`，删尾得 `back`，中间只剩 `middle`。
- **Map 是计数表。** 六个不同单词中只有 `java` 出现两次，映射里是 `java=2`，其余五个为 1；不存在的键 `tree` 用 `get` 取到 `null`。映射的打印次序与插入或字典序不一致，再次说明 HashMap 不提供有序迭代的承诺。若没有提供新值时的默认值，直接读取缺失键要留意 `null` 的拆箱风险（补充）。

## 八、p.35 六问逐题作答，以及两处容易记混的补充

p.35 的问答页在课件图面上一共只有六问。下面按原文顺序逐题回答；涉及标准库但课件没有明说的部分，会标注为补充。

1. **遍历集合的两种方式是什么？（What are the two ways to iterate the elements of a collection?）**  
   用增强 for 循环（for-each），或显式取得 `Iterator` 后循环调用 `hasNext()`、`next()`。两种方式本质上都走迭代器；for-each 更短，显式 Iterator 适合需要在遍历中调用 `Iterator.remove()` 等更精细的控制。对 List，还可以用下标 for 循环配合 `get(i)`，但 p.22 已说明这在链表上会退化成低效写法，因此不计入“所有集合通用”的两种标准答案。

2. **ArrayList 和 LinkedList 有什么区别？（What is the difference between ArrayList and LinkedList classes in collection framework?）**  
   ArrayList 用可扩容的动态数组保存元素，按下标 `get(i)`、`set(i,e)` 随机访问快，尾部追加摊还快，但按下标在中间插删要移动一段元素，触发扩容时还要整体复制；它维护连续数组。LinkedList 用双向链表保存元素，每个结点有前驱、后继和数据三根引用；有头尾指针，头尾插删快，但按下标 `get(i)` 要从一端逐个走，任意位置 `add(i,e)` 也要先找到位置，不按下标时顺序迭代是 $O(n)$。两者都保留重复元素、都按加入次序排列，且课件 p.9–10 都标为非同步；空间上链表还要为结点链接和对象头付费。

3. **ArrayList 和 Vector 有什么区别？（What is the difference between ArrayList and Vector classes in collection framework?）**  
   两者都用动态数组，用法相近。p.11 给出的关键差别是 Vector 的方法同步，并且额外带有很多不属于 Collection framework 的旧方法；ArrayList 不同步，属于较新的集合实现。补充的工程判断是：Vector 的同步只保证单方法调用层面的互斥，无法自动保证“检查后再修改”或迭代期间的整体安全，而且单线程使用有锁开销，所以新代码更常直接用 ArrayList，遇到真正的并发需求再选合适的并发工具或显式同步。

4. **HashSet 和 ArrayList 有什么区别？（What is the difference between HashSet and ArrayList classes in collection framework?）**  
   它们分属不同接口家族。ArrayList 是 List，保存有顺序、可重复的元素，可以按下标 `get(i)` 访问；HashSet 是 Set，保存不重复的元素，没有下标，不保证迭代顺序，靠哈希表判断一个元素是否已在其中。简单例子：若用 ArrayList 记录到课学号，重复签名会出现两次；用 HashSet 时同一个学号第二次 `add` 返回 `false`，集合里仍只有一份。如果把题目里的具体类换成接口，List 与 Set 的区别同样成立。

5. **怎样给一个对象的元素排序？（How can we sort the elements of an object?）**  
   按本讲的容器路线，把元素放进 `TreeSet`（或声明为 `SortedSet`）就会按升序保存，字符串按字典序，前提是元素能按自然顺序比较；构造时也可以提供 Comparator（补充）。按算法路线，p.38 列出了十种排序算法，可以直接处理数组或列表中的元素。现代 Java 中对 List 还可以用 `Collections.sort(list)` 或 `list.sort(Comparator...)`（补充）；若元素是自定义对象，通常要实现 `Comparable` 的 `compareTo`，或在调用时给出 `Comparator`。还需留意：TreeSet 会去重，排序与保留重复并不等价；HashMap 不排序，若想按键排序可考虑 TreeMap（补充）。

6. **什么应用场景应该用 HashSet，而不用其他集合类？（Give an application example that we should use HashSet, instead of other collection classes?）**  
   当任务的核心是“只保留出现过的元素、只要成员查询、不要下标也不要任何输出顺序”时，用 HashSet。例如统计一门课有多少个不同的学号、签到记录去重、判断某个用户名是否已被占用：`seen.add(id)` 返回 `false` 就表示重复，返回 `true` 表示第一次出现。HashSet 的标准实现平均提供常数时间的 `add`、`contains`、`remove`，这来自哈希表而非有序结构（这是整理补充，课件只说明它使用哈希表、元素唯一）。若还要求保留首次出现顺序，改用 LinkedHashSet；若要求按学号升序输出，改用 TreeSet；若要按学号查姓名，则应使用 Map 而不是 Set。

题后补充：p.35 的图面没有单独问“List 和 Set 的区别”或“HashMap 和 HashSet 的区别”。后一组已在第六节的两张补充对比表中给出；前一组可以概括为，List 与 Set 都 extends Collection，List 有顺序、可重复、按下标访问，Set 无位置下标、不重复、按成员查询。把课件原题和常见变体分开记，复习时不容易张冠李戴。

## 九、把整学期接起来：阅读材料与 p.37 回顾

### 9.1 p.36 列出的三条阅读材料

课件 p.36 没有新概念，只给课后阅读清单：一是 [java21.pdf](https://fileadmin.cs.lth.se/cs/Education/EDA040/common/java21.pdf)，二是 [Guru99 的 Java Tutorial](https://www.guru99.com/java-tutorial.html)，三是一本书，课件文字写作 “Think in Java”，封面是 Bruce Eckel 的 *Thinking in Java* 第 4 版。它们是课后延伸资源，不必替代本讲的推导；前面已经用一个小程序和几段真实输出把主要接口过了一遍，有需要再按兴趣查阅。

### 9.2 p.37 的知识地图：从如何存，到如何找，再到如何排

p.37 的标题是 “Review of Data Structure”。它把一学期学过的东西压成一页，逐组读下来，像是在按“结构承担什么任务”归类：

| 板块 | p.37 图面列出的内容 | 回忆线索（清单按图；解释为整理） |
|---|---|---|
| 线性结构 | Array、List；Stack (LIFO)；Queue (FIFO) | 数组用连续槽位和下标取数；List 是“有先后次序的序列”这一抽象，具体可以用动态数组或双向链表实现；Stack 后进先出；普通队列先进先出 |
| 树 | Binary Tree（preorder / inorder / postorder）；Binary Search Tree、AVL Tree；Heap | 二叉树有前序、中序、后序三种深度优先遍历；BST 用“左小右大”支持有序查找；AVL 靠旋转维持高度平衡；Heap 只要求父结点与子结点的偏序关系，是优先队列的底层结构 |
| 哈希 | Hashing：chaining、linear probing、double hashing | 哈希把键映射到桶，冲突处理方法包括链地址法（同桶元素挂链），以及开放定址中的线性探测（linear probing）和双哈希（double hashing） |
| 图 | Representations：adjacency list、adjacency matrix；Traversals：BFS、DFS；Minimum Spanning Tree：Prim’s、Kruskal’s；Shortest Path：Dijkstra’s、Floyd’s、Bellman-Ford；Topological Sorting | 邻接表适合稀疏图、邻接矩阵查边直接；BFS 按层扩展，DFS 沿路径深入；Prim 与 Kruskal 求最小生成树；Dijkstra、Floyd、Bellman-Ford 求最短路且适用前提不同；拓扑排序处理有向无环图上的先后依赖 |
| 时间与算法分析 | Time Complexity：Asymptotic Notations、Master Theorem；Sorting Algorithms | 渐近记号描述增长率；主定理用于分治递归式的复杂度界；排序算法在 p.38 汇总 |

把这张清单串成一条主线，可以看到课程是在不断给“数据怎么组织”加约束、换工具。最初用数组，靠连续空间换按下标直接取数；List 把线性序列抽象出来，同一组接口背后可以是数组的随机访问，也可以是链表的灵活插删。Stack 和 Queue 限定只能从特定端操作，换来更清楚的语义，也正好匹配递归、回溯、BFS 等算法中“后进先出”或“先进先出”的访问模式。

树从一维排布转为层次关系。二叉树的三种遍历建立起“先处理根还是后处理根”的访问次序；BST 利用有序性让查找沿单条路径走，AVL 进一步用旋转控制平衡，避免树退化成链表；Heap 不维持整棵树的全序，只维持父结点与孩子之间的堆序，却足以支持优先队列在堆顶反复取出优先级最高的元素。本讲的 PriorityQueue 就接在这里，p.17 的链表和 p.27 的 Deque 则说明底层实现可以替换，接口语义才决定调用者怎样使用。

哈希和树提供了两种不同的查找思路。树靠比较，TreeSet 的红黑树把基本查找限制在 $O(\log n)$ 量级（补充的分析）；哈希靠把键映射到桶，HashSet 与 HashMap 的平均成员查询更快，代价是顺序不可控，还要处理冲突和扩容。p.37 回忆了哈希的三种冲突策略，L24 的框架只交代 `HashSet`、`HashMap` 基于哈希表，并未展开它们具体采用哪一种冲突处理；不能把三种策略直接套到这两个类上（标准实现主要用链地址法，这是补充）。图的章节进一步把关系从树的一对多推广到任意多对多：邻接表或邻接矩阵负责表示，BFS、DFS 负责遍历，Prim、Kruskal、Dijkstra、Floyd、Bellman-Ford 和拓扑排序各自解决生成树、最短路或依赖排序的问题。把图算法和线性结构再对照一次，会发现前面几种容器在这里再次出现：BFS 用队列保存待扩展的顶点，DFS 用栈或递归保存回溯路径；Prim 与 Dijkstra 在稠密或稀疏实现中可用优先队列挑选下一个扩展顶点，Kahn 式拓扑排序也用队列管理入度为零的顶点。这些对应关系是补充的串联，各算法在前面各讲已经分别证明过正确性，这里只提示它们可以怎样与前面的容器接口对应。

末端的时间复杂度与排序，是把“会实现”提升为“能比较”的工具。渐近记号与主定理帮助我们估算前面每项操作随规模增长的成本，排序算法则是把同一组数据按顺序组织的集中训练。p.37 把 Sorting Algorithms 列为最后一项，p.38 就直接给出了完整的排序表。

把这张地图和本讲放在一起看，`ArrayList` 是动态数组的库实现，`LinkedList` 是双向链表的库实现，`Stack` 与 `ArrayDeque` 的栈用法对应 LIFO，普通 `Queue` 对应用队列的 FIFO，`PriorityQueue` 是 Heap 的应用，`HashSet` 与 `HashMap` 是哈希的应用，`TreeSet` 是平衡搜索树的应用。p.37 的树上列了 BST、AVL、Heap，没有把红黑树单列进去；红黑树出现在 p.33 对 TreeSet 的说明里。保留这个出处差别，复习时就不会把两页的清单混写成一份。

## 十、p.38 排序算法总表：逐行照录，再读规律

p.37 末尾的 Sorting Algorithms 在 p.38 展开成十行总表。表头从左到右是排序算法、稳定性（Stability）、时间代价（Time cost：Best / Average / Worst）和额外空间代价（Extra space cost）。下面每个单元格都按 p.38 图面照录，包括稳定性一栏的勾叉，不拿其他资料的行替换：

| Sorting algorithm | Stability | Best | Average | Worst | Extra space cost |
|---|:---:|---:|---:|---:|---:|
| Bubble sort | ✓ | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| Insertion sort | ✓ | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| Selection sort | × | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| MergeSort | ✓ | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(n)$ |
| HeapSort | × | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(1)$ |
| QuickSort | × | $O(n\log n)$ | $O(n\log n)$ | $O(n^2)$ | $O(1)$ |
| ShellSort | × | $O(n)$ | $O(n^{1.3})$ | $O(n^2)$ | $O(1)$ |
| CountingSort | ✓ | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | $O(k)$ |
| BucketSort | ✓ | $O(n)$ | $O(n+k)$ | $O(n^2)$ | $O(k)$ |
| RadixSort | ✓ | $O(nk)$ | $O(nk)$ | $O(nk)$ | $O(n)$ |

原图里 HeapSort 整行都是蓝字，从算法名、稳定性一栏的 ×，到三列时间和最后的 $O(1)$ 空间，全部与其余九行的黑字区分开来；这里只把它当作课件的行内强调，不另赋予“更优”或“特殊含义”。读这张表时，先抓住稳定性一列。稳定性（stability）讨论相等键的相对次序：如果排序前 $A$ 与 $B$ 的键相等且 $A$ 在 $B$ 前面，稳定的算法排完后仍会让 $A$ 在 $B$ 前面。p.38 用 ✓ 标出六种稳定算法：Bubble、Insertion、MergeSort、Counting、Bucket、Radix；Selection、Heap、Quick、Shell 用 × 标为不稳定。对“按分数排序后还要保持同分学生的原始报名顺序”这类需求，稳定性就是硬指标。举个很小的例子：原始记录按报名先后是（90 分，林）、（85 分，周）、（90 分，陈），现在按分数从高到低排；稳定算法排完后，两个 90 分的人仍然林在陈前，不稳定算法可能把陈排到林前。这里说的相等是排序所依据的键相等，并不要求两个完整的对象相同；稳定性也不是“跑得更快”的同义词，它约束的是结果中相同键元素的相对次序。

再把时间三列并排看，十行自然分成几组。Bubble、Insertion、Selection 的平均与最坏都是 $O(n^2)$，但 Bubble 和 Insertion 在已经基本有序时最好到 $O(n)$，并且稳定；Selection 没有这个最好情形，也不稳定。MergeSort、HeapSort、QuickSort 的平均都是 $O(n\log n)$，其中 Merge 稳定但需要 $O(n)$ 额外空间，Heap 与 Quick 只需要 $O(1)$ 额外空间却不稳定，Quick 的最坏还会退化成 $O(n^2)$，所以“平均快”和“最坏也快”要分开看。ShellSort 的最好是 $O(n)$、平均写作 $O(n^{1.3})$、最坏仍是 $O(n^2)$，在表中不稳定。Counting、Bucket、Radix 三行的界里出现 $k$，它们利用键的分布或位数，不再只做键之间的比较；表中 Counting 三列同为 $O(n+k)$，Bucket 最好 $O(n)$、平均 $O(n+k)$、最坏 $O(n^2)$，Radix 三列同为 $O(nk)$。Bucket 的最坏项提醒我们，它并非任何输入都线性。

空间一列沿用 p.38 的记法：Merge 是 $O(n)$，Counting 与 Bucket 是 $O(k)$，Radix 是 $O(n)$，其余为 $O(1)$。这是课件总表的简化口径（补充说明）：QuickSort 的 $O(1)$ 没有把递归调用栈算进额外空间；MergeSort 的 $O(n)$ 来自合并用的临时数组；Counting 与 Bucket 的 $k$ 含义依赖算法，Counting 通常看键值范围，Bucket 通常看桶数，复习时以任课教师当时的定义为准；Radix 的 $k$ 与基数或位数有关，不能脱离具体讲义说它一定是什么。表里这些代价是渐近数量级，不包含具体机器上常数因子的比较。

p.38 只列结果，没有重新演示每种排序的步骤；各算法的过程、交换与划分方式要在前面讲排序的页面里回忆。这张表可以和 L17 的总表对读，两处对同样十种算法给出的数量级可以互相印证，但它们是不同讲次的两张独立复习页，页标题和细节表述以各自页面为准；本节的逐格抄录以 L24 p.38 为唯一依据。

## 本讲速查

### 选型速查（整理）

| 需求 | 优先考虑 | 关键理由 |
|---|---|---|
| 保留重复元素和加入顺序、频繁按下标读 | `ArrayList` | 动态数组随机访问；尾部追加摊还快 |
| 频繁在已知头尾位置插删、或要当双端队列用 | `LinkedList` 或 `ArrayDeque`；只做两端队列/栈时通常选 `ArrayDeque` | 链表改链接便宜但定位贵；`ArrayDeque` 两端操作摊还 $O(1)$ |
| 普通先进先出队列 | `ArrayDeque` 或 `LinkedList`，声明为 `Queue` 接口 | `offer` 队尾进、`poll` 队头出，FIFO |
| 总是取当前优先级最高/最小者 | `PriorityQueue` | 堆结构；`poll` 按优先级，迭代不是排序 |
| 只去重、不要顺序 | `HashSet` | 哈希表；元素唯一，不保证迭代次序 |
| 去重并保留首次出现顺序 | `LinkedHashSet` | 唯一性加插入顺序，允许至多一个 null |
| 去重并按大小排好序 | `TreeSet` | 红黑树；自然顺序或 Comparator，基本操作 $O(\log n)$（补充） |
| 按唯一键查值、计数 | `HashMap`；按键排序用 `TreeMap`（补充） | 键值映射；重复 put 覆盖旧值，键唯一 |

### 机制与代价一句话

- `Collection` 接口 extends `Iterable`，`List`、`Queue`、`Set` 又都 extends `Collection`；`Map` 是并列的一支，不是 `Collection` 的子类型。`Deque` extends `Queue`；`SortedSet` extends `Set`；`Stack` extends `Vector`，而 `Vector` implements `List`；`LinkedList` 同时实现 `List` 与 `Deque`。
- 自动装箱让 `int` 进入 `List<Integer>`，集合元素实际放在引用里；原始类型和 `new Integer(...)` 是旧写法，现代代码用泛型与自动装箱，并留意编译器的 unchecked 警告。
- `ArrayList` 扩容的倍增模型：从容量 1 追加到 $N=2^k$ 元素，共复制 $N-1$ 个元素，总工作量 $O(N)$，追加摊还 $O(1)$，单次最坏 $O(N)$；OpenJDK 21 实测约 1.5 倍增长，属实现细节。
- `LinkedList.get(i)` 最坏 $O(n)$，用下标 for 循环对整条链表逐个 `get` 是 $O(n^2)$；在任意下标插入要先找到位置（$O(n)$），再改链接（$O(1)$）。“不用移位”不等于“按下标什么都快”。
- `PriorityQueue` 用堆，默认最小元素优先出队；`for-each` / `toString()` 枚举的是堆的底层数组顺序，不代表优先级顺序。需要依次取最小/最大时用 `poll()`；不允许 `null`。
- `ArrayDeque` 两端可进出，没有固定容量上限但会扩容，不是 `List`，也不允许 `null`（补充）；需要栈或队列时，它是旧式 `Stack` 的现代替代品。
- Set 的三兄弟：HashSet 不保序；LinkedHashSet 保插入顺序；TreeSet 按值升序且用红黑树。Set 最多一个 null 是 p.29 的总述，TreeSet 自然顺序不接受 null，ArrayDeque/PriorityQueue 也不接受 null（补充，均已用 OpenJDK 21 实测）。
- `HashMap` 不是有序映射，p.34 的 `{1=One, ...}` 只是该例输出；按键有序考虑 `TreeMap`，保留插入顺序考虑 `LinkedHashMap`（补充）。

## 自测题（附答案）

1. **层次关系。** 按 p.4 的图，从 `LinkedList` 出发到根 `Iterable` 有哪些路径？`Stack` 与 `Vector` 又是什么关系？  
   **答案：** `LinkedList` 同时实现 `List` 和 `Deque`。沿 `List` 可走到 `Collection` 再走到 `Iterable`；沿 `Deque` 先到 `Queue`，再到 `Collection`、`Iterable`。`Stack` 直接 extends `Vector`，`Vector` implements `List`，所以 `Stack` 也间接是一个 `List`。

2. **代价计算。** 按 p.22 从 `head` 出发的模型，对一个有 1000 个结点的 `LinkedList` 执行 `for (int i = 0; i < list.size(); i++) list.get(i);`，取完所有元素大约走过多少条 next 链接？量级是什么？  
   **答案：** 取下标 0 的元素走 0 条链接，下标 1 走 1 条，直到下标 999 走 999 条，共 $0+1+\cdots+999=499{,}500$ 条，量级 $O(n^2)$。OpenJDK 实际可能从较近的 `tail` 反向走，单次系数会小一些，但最坏 $O(n)$、整段循环 $O(n^2)$ 不变。

3. **三种 Set 的输出。** 依次把 `Ravi`、`Vijay`、`Ravi`、`Ajay` 加入 `LinkedHashSet` 和 `TreeSet`（自然顺序），迭代结果分别是什么？`HashSet` 的输出为什么不能这样确定？  
   **答案：** `LinkedHashSet` 为 `[Ravi, Vijay, Ajay]`，它保留首次出现顺序并去掉第二个 Ravi；`TreeSet` 为 `[Ajay, Ravi, Vijay]`，它去重并按字典序升序。两者都只留一个 Ravi。`HashSet` 不承诺顺序，其迭代次序与哈希值和表容量有关；p.30 在该课件运行中显示 `Vijay, Ravi, Ajay`，但这不是跨环境保证。

4. **优先队列的小测。** 向一个默认自然顺序的 `PriorityQueue<Integer>` 依次 `offer(5)`、`offer(4)`、`offer(3)`、`offer(2)`、`offer(1)`。`for-each` 打印一定是从小到大吗？连续 `poll()` 的结果是什么？在本文使用的 OpenJDK 21 上，直接打印这个队列得到什么？  
   **答案：** 不一定；迭代器按堆数组的存储次序枚举，不按优先级排序。连续 `poll()` 得到 `1, 2, 3, 4, 5`。我们在 OpenJDK 21 实测的直接打印结果是 `[1, 2, 4, 5, 3]`；具体数组布局是 JDK 实现细节，不能当接口保证。接口保证 `poll()` 按优先级取出，并不保证迭代也按这个次序，所以两者偶尔一致时也不能当作普遍规律。

5. **Map 语义。** 执行 `Map<String,Integer> m = new HashMap<>(); m.put("a", 1); m.put("a", 2); m.put("b", 1);` 后，`m.size()`、`m.get("a")`、`m.get("c")` 分别是什么？Map 是不是 Collection 的子类型？  
   **答案：** `size()` 是 2；`get("a")` 是 2，因为同一个键的新值覆盖旧值；`get("c")` 返回 `null`，键不存在。Map 不是 `Collection` 的子类型，它是独立的一支；HashSet 的“元素唯一”与 HashMap 的“键唯一、值可重复”也不相同。

6. **null 与选型。** 对 `HashSet`、`LinkedHashSet`、`TreeSet`（自然顺序）、`ArrayDeque` 各调用一次 `add(null)`，哪些成功、哪些抛异常？若要把一份有重复的名字列表去重并保持第一次出现的顺序，该选谁？  
   **答案：** 在 OpenJDK 21 实测，`HashSet` 与 `LinkedHashSet` 第一次加入 `null` 成功，之后只能保留一个（再加返回 `false`）；自然顺序的 `TreeSet` 在比较时抛 `NullPointerException`；`ArrayDeque.add(null)` 也抛 `NullPointerException`。要保序去重选 `LinkedHashSet`；只去重不保序可选 `HashSet`，要求按值排序可选 `TreeSet`。

7. **排序表检索。** 只看 p.38 的表：哪些排序算法的最好情况是 $O(n)$？哪些算法既稳定、额外空间又是 $O(1)$？平均 $O(n\log n)$ 但额外空间为 $O(n)$ 的是哪个？平均 $O(n\log n)$、最坏却为 $O(n^2)$ 且不稳定的是哪个？  
   **答案：** 最好情况为 $O(n)$ 的有 Bubble sort、Insertion sort、ShellSort、BucketSort；稳定且额外空间为 $O(1)$ 的是 Bubble sort 与 Insertion sort；平均 $O(n\log n)$、额外空间 $O(n)$ 的是 MergeSort；平均 $O(n\log n)$、最坏 $O(n^2)$ 且不稳定的是 QuickSort。

8. **Deque 的两副面孔。** 用 `ArrayDeque` 当普通队列和当栈时，`offer`/`poll` 与 `push`/`pop` 各在哪一端操作？p.28 的 `add` 示例把新元素加在哪一端？  
   **答案：** 作为普通队列时，`offer(e)` 等价于从队尾 `offerLast(e)`，`poll()` 等价于从队头 `pollFirst()`，符合 FIFO；作为栈时，`push(e)` 把元素压到队头（`addFirst`），`pop()` 从同一端删除（`removeFirst`），符合 LIFO。p.28 的 `add` 等价于 `addLast`，所以按加入次序 `Gautam`、`Karan`、`Ajay` 从队头往队尾迭代，正好是打印出来的顺序。

## 中英术语

| English term | 中文与在本讲中的含义 |
|---|---|
| Java Collections Framework (JCF) | Java 集合框架；接口、实现与算法的统一体系 |
| interface | 接口；规定必须提供什么操作的抽象类型 |
| implementation | 实现；具体的类怎样完成接口承诺 |
| Iterable | 可迭代接口；提供 `iterator()`，使增强 for 可用 |
| Iterator | 迭代器；`hasNext()`、`next()`、`remove()` 沿一个方向访问元素 |
| Collection | 集合总接口；extends `Iterable`，List、Queue、Set 的共同上级 |
| List | 列表接口；有位置次序、允许重复、可按下标访问 |
| ArrayList | 动态数组实现的 List；随机访问快，中间插删要移位 |
| LinkedList | 双向链表实现的 List，同时实现 Deque；头尾插删快，按下标访问慢 |
| Queue | 队列接口；普通实现按先进先出（FIFO）处理 |
| PriorityQueue | 优先队列；按优先级出队，底层是堆，不允许 null |
| Deque | 双端队列接口；队头和队尾都能插入、删除 |
| ArrayDeque | 用可扩容数组实现的双端队列；没有固定容量上限，不是 List |
| Set | 集合接口；不允许重复元素，最多一个 null，没有位置下标 |
| HashSet | 哈希表实现的 Set；不保证迭代顺序 |
| LinkedHashSet | 维护插入顺序的 Set；extends HashSet，允许 null |
| TreeSet | 红黑树实现的有序 Set；按自然顺序或给定的 Comparator 排列，自然顺序默认升序 |
| Map | 映射接口；保存唯一键到值的对应，不是 Collection 的子类型 |
| HashMap | 基于哈希表的 Map；键唯一，值可重复，不保证顺序 |
| autoboxing | 自动装箱；基本类型在需要包装类型引用时自动转换 |

## 诚实备注

- **考试范围。** p.1 的原话是 “Materials of this lecture will NOT be tested in the final exam”。本文照常完整讲解并跑了示例，原因在开头已经说过：不考的是这张卷子上的分值，不是这些工具在后续代码中的使用频率。复习时你可以把精力优先放在会考的推导上，但读代码遇到 `List`、`Set`、`Map` 时至少要知道它们各自承诺了什么。
- **课件的旧式 Java 写法。** p.13–23 使用原始类型，p.17 使用 `new Integer(88)`；这些能编译（并有警告）但不推荐。用 `javac` 编译旧式探针时，我们实际看到 `new Integer(88)` 的 “deprecated and marked for removal” 警告，以及原始 `LinkedList.add` 的 unchecked 警告。现代写法是 `List<Integer>`、`LinkedList<Integer>`、`Deque<String>`、菱形 `new LinkedList<>()`，并让自动装箱处理 `add(88)`。泛型帮助编译期检查，运行时集合仍存对象引用。
- **p.10 与 p.31 的措辞。** p.10 说 LinkedList implements the Collection interface，严格说它直接实现的是 List 和 Deque，Collection 是间接的上级；p.31 说 “LinkedList implementation of Set interface”，意思是内部用链表维护次序，不能理解为它继承 `java.util.LinkedList`；p.31 同时写明它 extends HashSet，p.4 也把它画在 Set 家族里，二者并不矛盾。
- **p.16 与 p.23 的简化。** p.16 的“值只能在数组后面加”是为了突出移位代价的简化说法，实际 `ArrayList.add(index, e)`、`remove(index)` 都可用，只是带下标的中间操作要 $O(n)$ 移位。p.23 说链表能把新结点插到任何位置，完整过程还包含先走到该位置的 $O(n)$ 查找；本文的完整成本表、倍增模型、摊还 $O(1)$ 和 OpenJDK 容量轨迹是整理补充，课件并未给出所有这些 Big-O 或 1.5 倍的实现数字。
- **p.22 的差一与实现差异。** p.22 图旁文字说 `get(i)` 会经过前 `i-1` 个结点，而按“从 head 走 i 次”的通常计法，取下标 i 的结点需要走约 i 条链接；差一个常数不改变它想表达的重复遍历低效和 $O(n^2)$ 结论。OpenJDK 还实现了从较近一端（head 或 tail）走的优化，单次代价可小一些，但最坏和整段循环的量级不变。
- **PriorityQueue 的两种顺序。** p.25–26 的四名字示例中，迭代输出 `Amit Sharma, Raj, JaiShankar, Vijay Raj`，`poll` 完整出队却是 `Amit Sharma, JaiShankar, Raj, Vijay Raj`。p.26 的代码把弹出循环每行的标签误写成 `pool:`，输出也跟着显示 `pool:`，实际调用的方法却是 `poll()`。本文用 `3, 1, 2` 实测到 `[1, 3, 2]` 与 `1, 2, 3` 的对照。堆的具体数组布局和遍历次序是标准实现细节，接口层面可知的是 `poll` 按优先级、迭代不保证排序；p.24 说 PriorityQueue 不允许 null。
- **null 规则不能一概而论。** p.29 说 Set 最多一个 null；p.31 明说 LinkedHashSet 允许 null；p.33 的 TreeSet 按自然顺序存放，实测对 null 抛 `NullPointerException`。p.24 说 PriorityQueue 不允许 null；ArrayDeque 同样不允许 null（实测抛 `NullPointerException`，课件 p.28 未单独提）。这些是具体实现的边界，使用带自定义比较器的 TreeSet 等变体时应单独核对，不应把“Set 最多一个 null”误读成“每个 Set 都保证能放 null”。
- **“无容量限制”与“更快”。** p.28 说 ArrayDeque has no capacity restrictions，实际意思是会自动扩容，并非无限容量；它也受可用内存和数组下标极限约束。标准实现的 `ArrayDeque` 不实现 `List`，没有 `get(i)`；本文提示它不是线程安全、不应存 null，都是补充。p.28 的“faster than ArrayList and Stack”是课件的倾向性说法，不应延伸成任何负载下的绝对性能保证。
- **排序表的口径。** p.38 的十行数值和勾叉已逐格对照原图，`√`、`×` 在表格中转为 ✓、×；HeapSort 整行（包括稳定性 ×、三列时间和 $O(1)$ 空间格）原本都用蓝字。表中 Quick 的额外空间 $O(1)$ 是省略递归栈的简化计法，Merge 的 $O(n)$ 与 Radix 的 $O(n)$ 都按课件口径记录，不同教材对 Shell 的平均界和 $k$ 的定义会略有差异；考试若按此前的排序讲次出题，以任课教师当时的定义为准。p.37 的树清单没有列红黑树，红黑树来自 p.33，两者不要混抄。
- **哪些是补充。** 成本对比表、倍增求和、OpenJDK 容量与 null 实测、Comparator 用法、Queue/Deque 的成对方法、Map 的 `merge` 与 `get` 缺失返回 null、TreeMap/LinkedHashMap 的排序特点、HashSet 与 HashMap 的对照、TreeSet 基本操作 $O(\log n)$、图的各算法一句用途，都是整理补充；课件原图只给出本文明确标注为 p.N 的陈述与输出。我们的实际运行环境是 OpenJDK 21.0.12.1（Temurin，Windows），`HashSet`、`HashMap` 的行序换一个实现或容量可能变化；`TreeSet` 输出、`PriorityQueue` 出队顺序和普通队列的 FIFO 由当次真实运行记录在第七节，未作润色。
