# Python 第二章 逐句精讲：内置数据结构与函数
<!-- NAV:START -->
> [!info] 🗺️ MCST1023 · Python 数据科学编程 知识库导航
> **学习路线**：[[0 jupyter使用注意事项|① Jupyter 使用]] → [[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）|② Ch1 基础·函数·逻辑·循环]] → [[1.1 作业1|③ Ch1 作业1]] → [[2 Python 第二章 逐句精讲（内置数据结构）|④ Ch2 内置数据结构]] → [[2.1  作业2|⑤ Ch2 作业2]] → [[3 Python 第三章 逐句精讲（NumPy基础）|⑥ Ch3 NumPy 基础]]
> **📍 当前**：④ Ch2 内置数据结构 ｜ **⬅️ 上一篇**：[[1.1 作业1|③ Ch1 作业1]] ｜ **➡️ 下一篇**：[[2.1  作业2|⑤ Ch2 作业2]]
<!-- NAV:END -->

> **资料来源**（逐句对照原始 Notebook，覆盖全部知识点）
> - `Chapter 2 - Python 01.ipynb` —— CHAPTER 2 / Built-in Data Structures and Functions
> - 配图来自 `Chapter 2 Figures and Tables.zip`，已解压到 `attachments/`
>
> **笔记说明**
> - 每处英文课件原文都给出「原文 + 逐句中文翻译」，再配通俗讲解与可运行代码。
> - 每张课件配图下方都给出**图讲解**（不直接贴图）。
> - 本文件为新整理的逐句精讲版，与目录下原有的课堂笔记互为补充，不改动原文件。

---

## 章节导览（覆盖的源文件知识点）

| 节 | 主题 | 源文件位置 |
|---|---|---|
| [[2 Python 第二章 逐句精讲（内置数据结构）.md#2.1 Data Structures and Sequences：数据结构与序列\|2.1]] | Data Structures and Sequences（数据结构与序列） | Cell 1 |
| [[2 Python 第二章 逐句精讲（内置数据结构）.md#2.1.1 Tuple：元组\|2.1.1]] | Tuple（元组）：创建 / 解包 / 方法 | Cell 1–50 |
| [[2 Python 第二章 逐句精讲（内置数据结构）.md#2.1.2 List：列表\|2.1.2]] | List（列表）：创建 / 增删 / 拼接 / 排序 / 二分 / 切片 | Cell 51–135 |
| [[2 Python 第二章 逐句精讲（内置数据结构）.md#2.1.3 Built-in Sequence Function：内置序列函数\|2.1.3]] | Built-in Sequence Function（内置序列函数）：enumerate / sorted / zip / reversed | Cell 136–169 |
| [[2 Python 第二章 逐句精讲（内置数据结构）.md#2.1.4 Hash Function and dict：哈希函数与字典\|2.1.4]] | Hash Function and dict（哈希与字典） | Cell 170–221 |
| [[2 Python 第二章 逐句精讲（内置数据结构）.md#2.1.5 set：集合\|2.1.5]] | set（集合） | Cell 222–246 |
| [[2 Python 第二章 逐句精讲（内置数据结构）.md#2.1.6 List, Set, and Dict Comprehensions：列表、集合与字典推导式\|2.1.6]] | List / Set / Dict Comprehensions（推导式） | Cell 247–263 |

---

# 2.1 Data Structures and Sequences：数据结构与序列

### 原文逐句翻译

**原文：** `We'll start with Python's workhorse data structures: tuples, lists, dicts, and sets.`
**翻译：** 我们先从 Python 的"主力"数据结构开始：元组（tuples）、列表（lists）、字典（dicts）和集合（sets）。

**通俗理解：** 这四种结构是装数据的"容器"。元组像封死的盒子，列表像能增删的购物清单，字典像通讯录（按名字查），集合像不重复的会员名单。

---

## 2.1.1 Tuple：元组

### 原文逐句翻译

**原文：** `A tuple is a fixed size grouping of elements, such as an (x, y) co-ordinate. Tuples are immutable and do not change size (tuples are not strictly immutable since one of the contained elements could be mutable). Tuples are a convenient way to pass around a little logical, fixed size bundle of values. A function that needs to return multiple values can just return a tuple of the values.`
**翻译：** 元组是**固定大小**的元素分组，比如坐标 `(x, y)`。元组是**不可变的**，大小不会改变（严格来说元组并非完全不可变，因为其中的某个元素本身可能是可变的）。元组是传递一小捆逻辑上相关、大小固定的值的便捷方式。一个需要返回多个值的函数，直接返回一个元组就行。

**配图：**

![[attachments/Figure1.jpg]]

**图讲解：** 这张图展示元组的结构——它像一个编号固定的格子序列，每个格子放一个元素。元组的"不可变"指的是**格子里的东西不能换**（不能给某个位置重新赋值），但格子本身的位置编号从 0 开始固定不变。图中强调的是元组作为"一组固定值"的整体形象，常用来表示坐标、记录等。

### 2.1.1.1 Creating Tuples：创建元组

**原文：** `The easiest way to create a Tuple is with a comma-separated sequence of values.`
**翻译：** 创建元组最简单的方法，就是写一串用逗号分隔的值。

```python
t = 4,          # 注意逗号 → 元组
print(t)        # (4,)
type(t)         # <class 'tuple'>

t = 4           # 没有逗号 → 整数
print(t)        # 4
type(t)         # <class 'int'>

tup = 4, 5, 6
tup             # (4, 5, 6)
type(tup)       # <class 'tuple'>
```
<font color="#ff0000">**关键：单个值后面必须加逗号才是元组；`(4)` 只是加了括号的整数 4。**</font>

```python
a, b, c = 1, 2, 3     # 依次赋值：a=1, b=2, c=3
print(a, b, c)        # 1 2 3
print(type(a))        # <class 'int'>

test = 1, 2, 3        # 右边没有括号也是元组
print(test)           # (1, 2, 3)
```

**原文：** `When you're defining tuples in more complicated expressions, it's often necessary to enclose the values in parentheses.`
**翻译：** 在较复杂的表达式里定义元组时，通常需要用括号把值括起来。

```python
# Example of creating a tuple of tuples（创建"元组的元组"的例子）
nested_tup = (4, 5, 6), (7, 8)
nested_tup     # ((4, 5, 6), (7, 8))
```

**原文：** `You can convert any sequence or iterator to a tuple by invoking tuple.`
**翻译：** 调用 `tuple()` 可以把任何序列或迭代器转换成元组。

```python
x = tuple([4, 0, 2])   # 列表 → 元组
y = 4, 0, 2
print(x)               # (4, 0, 2)
print(y)               # (4, 0, 2)
```

**原文：** `Tuple converts a string into tuple of individual characters.`
**翻译：** `tuple()` 会把字符串转换成由单个字符组成的元组。

```python
tup = tuple('hello')       # ('h', 'e', 'l', 'l', 'o')  逐个字符
tup1 = tuple(['hello'])    # ('hello',)  列表里只有一个字符串元素
print(tup); print(tup1); print(type(tup1))

tup = ('hello',)           # 单元素元组，逗号不能少
print(tup)                 # ('hello',)
print(type(tup))           # <class 'tuple'>
```

**原文：** `It also turns a list object into a tuple.`
**翻译：** 它也能把列表对象变成元组。

```python
list_of_objects = [1, 2, 3, 4, 5]
print(type(list_of_objects))        # <class 'list'>
list_1 = tuple(list_of_objects)
print(type(list_1))                 # <class 'tuple'>
```

**原文：** `Elements can be accessed with square brackets [ ] as with most other sequence types. As in C, C++, Java, and many other languages, sequences are 0-indexed in Python.`
**翻译：** 和大多数序列类型一样，元素用方括号 `[ ]` 访问。和 C、C++、Java 等许多语言一样，Python 的序列是**从 0 开始索引**的。

```python
tup1 = tuple('python')   # ('p','y','t','h','o','n')
print(tup1)
tup1[4]                  # 'o'  索引 4 是第 5 个字符
```

### 元组的不可变性与可变元素

**原文：** `While the objects stored in a tuple may be mutable themselves, once the tuple is created it's not possible to modify which object is stored in each slot.`
**翻译：** 虽然元组里存的对象本身可能是可变的，但元组一旦创建，就不可能修改每个格子里存的是哪个对象。

```python
tup = tuple(['amin', [1, 2], True])
print(tup)              # ('amin', [1, 2], True)
tup[0] = 'False'        # TypeError: 'tuple' object does not support item assignment
```
<font color="#ff0000">**给元组某个位置重新赋值会报错——这正是"不可变"的含义。**</font>

**原文：** `If an object inside a tuple is mutable (changeable), such as a list, you can modify it in-place.`
**翻译：** 如果元组里的某个对象是可变的（可改变的），比如一个列表，你可以**就地修改**它。

```python
tup                      # ('amin', [1, 2], True)
tup[1] = [2, 4, 5]       # 报错：不能替换格子里的对象
tup[1].append(3)         # 正确：修改列表内部，往 [1,2] 末尾加 3
tup                      # ('amin', [1, 2, 3], True)
```
**核心理解：** 元组不让换"格子里的东西"，但如果格子里装的是列表，你可以往列表内部加东西——因为改的是列表，不是元组。

### 元组的拼接与重复

**原文：** `You can concatenate tuples using the + operator to produce longer tuples.`
**翻译：** 可以用 `+` 运算符合并元组，生成更长的元组。

```python
add_tup = tup + tup1
print(add_tup); type(add_tup)                       # 合并成一个长元组
(4, None, 'amin') + (6, 0) + ('hello',) + (10,)
# (4, None, 'amin', 6, 0, 'hello', 10)
```

**原文：** `By putting a comma after the string 'hello', note that string hello is stored as one string (not as individual character). <span style="color:red">Without the comma, it will raise an error</span>. Remember!! When creating a tuple with a single entry, you must add a comma after the entry (regardless it is a string or a number/value).`
**翻译：** 在字符串 `'hello'` 后面加逗号，注意此时 hello 被当作**一个字符串**存储（不是单个字符）。没有逗号会报错。记住！！创建只有一个元素的元组时，必须在元素后加逗号（无论它是字符串还是数字/值）。

**原文：** `Multiplying a tuple by an integer, as with lists, has the effect of concatenating together that many copies of the tuple.`
**翻译：** 和列表一样，把元组乘以一个整数，效果是把该元组复制那么多份并合并起来。

```python
('amin', 'ila') * 3
# ('amin', 'ila', 'amin', 'ila', 'amin', 'ila')
# Note that the objects themselves are not copied, only the references to them
# 注意：复制的不是对象本身，只是对它们的引用
```

### 2.1.1.2 Unpacking Tuples：元组解包

**原文：** `If you try to assign to a tuple-like expression of variables, Python will attempt to unpack the value on the righthand side of the equals sign.`
**翻译：** 如果你把值赋给一个类似元组的变量表达式，Python 会尝试把等号右边的值**解包**（unpack）。

```python
tup = (4, 5, 6)
a, b, c = tup    # 变量个数必须等于元组元素个数
print(a, b, c)   # 4 5 6
```
<font color="#ff0000">**变量个数必须和元素个数相等，否则报错。**</font>

**原文：** `Even sequences with nested tuples can be unpacked.`
**翻译：** 即使是带嵌套元组的序列也能解包。

```python
tup = 4, 5, (6, 7)
a, b, (c, d) = tup
print(d)         # 7

tup2 = 4, 5, (7, 8)
x, y, z = tup2
print(z)         # (7, 8)
print(z[0])      # 7
print(z[1])      # 8
```

**原文：** `Using this functionality you can easily swap variable names, a task which in many languages might look like: tmp = a; a = b; b = tmp. But, in Python, the swap can be done like below.`
**翻译：** 利用这个功能可以轻松交换变量名。在很多语言里要写成 `tmp=a; a=b; b=tmp`，但在 Python 里可以这样：

```python
a, b = 1, 2
print('a =', a, 'b =', b)   # a = 1 b = 2
b, a = a, b                 # 交换
print('After swapping')     # After swapping
print('a =', a, 'b =', b)   # a = 2 b = 1
```

**原文：** `A common use of variable unpacking is iterating over sequences of tuples or lists.`
**翻译：** 变量解包的一个常见用途，是遍历由元组或列表组成的序列。

```python
seq = [(1, 2, 3), (4, 5, 6), (7, 8, 9)]
for a, b, c in seq:               # 自动把每个三元组解成 a、b、c
    print('a={0},b={1},c={2}'.format(c, a, b))
    print(a); print(b); print(c)
```

**原文：** `The Python language recently acquired some more advanced tuple unpacking to help with situations where you may want to "pluck" a few elements from the beginning of a tuple. This uses the special syntax *rest, which is also used in function signatures to capture an arbitrarily long list of positional arguments.`
**翻译：** Python 后来增加了更高级的元组解包，用于你想从元组**开头"摘取"几个元素**的情况。它使用特殊语法 `*rest`，这个语法也用在函数签名里，用来捕获任意长度的位置参数。

```python
tup = (5, 1, [7, 8], 3, 'Python', 'Java', 'Ç++')
C, D, *rest, A = tup     # C=5, D=1, rest=[7,8],3,'Python','Java', A='Ç++'
print(A)                 # Ç++
print(*rest)             # [7, 8] 3 Python Java
print(C); print(D)       # 5  1

values = 1, 2, 3, 4, 5
a, b, *rest = values     # a=1, b=2, rest=[3,4,5]
print(*rest)             # 3 4 5
```

**原文：** `This rest bit is sometimes something you want to discard; there is nothing special about the rest name. As a matter of convention, many Python programmers will use the underscore (_) for unwanted variables.`
**翻译：** 有时你想丢弃 `*rest` 收集的这部分；`rest` 这个名字本身没什么特殊。按惯例，许多 Python 程序员用下划线 `_` 表示不要的变量。

```python
tup = (5, 1, [7, 8], 3, 'Python', 'Java', 'Ç++')
C, D, *_, A = tup        # 用 _ 接收不需要的中间部分
print(A); print(C); print(D); print(*_)

a, b, *_ = values
print(*_)                # 3 4 5
```

### 2.1.1.3 Tuple Methods：元组方法

**原文：** `Since the size and contents of a tuple cannot be modified, it is very light on instance methods. A particularly useful one (also available on lists) is count, which counts the number of occurrences of a value.`
**翻译：** 因为元组的大小和内容都不能修改，所以它的实例方法很少。一个特别有用的方法（列表也有）是 `count`，用来统计某个值出现的次数。

```python
a = (1, 2, 2, 2, 3, 4, 2)
a.count(2)   # 4   2 出现了 4 次
```

---

## 2.1.2 List：列表

### 原文逐句翻译

**原文：** `Well done so far! Now, we're going to introduce the list data type, and lists are much more powerful than strings, so whereas for a string, all of the elements had to be characters, in a list, the elements can be anything we want. They could be characters. They could be strings. They could be numbers. They could also be other lists.`
**翻译：** 到目前为止做得很好！现在介绍列表（list）数据类型。列表比字符串强大得多：字符串的元素只能是字符，而列表的元素可以是任何东西——字符、字符串、数字，甚至其他列表。

**原文：** `Like a string, a list is a sequence of values. In a string, the values are characters; in a list, they can be any type. The values in list are called elements or sometimes items.`
**翻译：** 和字符串一样，列表是值的序列。字符串里的值是字符，列表里的值可以是任意类型。列表里的值叫**元素（elements）**，有时也叫 **items**。

**原文：** `List elements are written within square brackets [ ]. Square brackets [ ] access data, with the first element at index 0. Many of the operations defined above for strings also apply to lists. So it can be convenient to think of a string simply as a list of characters.`
**翻译：** 列表元素写在方括号 `[ ]` 里。方括号用来访问数据，第一个元素的索引是 0。前面针对字符串定义的许多操作也适用于列表，所以把字符串简单看成"字符的列表"很方便。

**原文：** `In contrast with tuples, lists are variable-length and their contents can be modified in-place.`
**翻译：** 和元组相反，列表是**可变长度**的，其内容可以**就地修改**。

### array 与 list 的区别（原文）

**原文：** `Arrays and lists are both used in Python to store data, but they don't serve exactly the same purposes. They both can be used to store any data type (real numbers, strings, etc), and they both can be indexed and iterated through, but the similarities between the two don't go much further. The main difference between a list and an array is the functions that you can perform to them. For example, you can divide an array by 3, and each number in the array will be divided by 3 and the result will be printed if you request it. If you try to divide a list by 3, Python will tell you that it can't be done, and an error will be thrown.`
**翻译：** 数组（array）和列表（list）在 Python 里都用来存数据，但用途不完全相同。两者都能存任意数据类型（实数、字符串等），都能索引和遍历，但相似之处也仅此而已。列表和数组的主要区别在于能对它执行的运算。例如，数组可以除以 3，数组中每个数都会除以 3，你要的话就打印结果；如果试图把列表除以 3，Python 会告诉你做不到，并抛出异常。（这里说的数组指 NumPy 数组，第三章会讲。）

### 2.1.2.1 Creating List：创建列表

```python
a_list = [2, 3, 7, None]
tup = ('amin', 'foo', 'david')
print(a_list); print(type(a_list))   # [2, 3, 7, None]  <class 'list'>
print(tup); print(type(tup))         # ('amin', 'foo', 'david')  <class 'tuple'>

b_list = list(tup)        # 元组 → 列表
print(b_list); print(type(b_list))
```
**原文：** `you can always modifies the list`（你随时可以修改列表。）
```python
b_list[1] = 'amirah'      # 列表可以改；元组 tup[0]='aminah' 会报错
b_list
```

**原文：** `Assignment with an = on lists does not make a copy. Instead, assignment makes the two variables point to the one list in memory.`
**翻译：** 对列表用 `=` 赋值**不会创建副本**，而是让两个变量指向内存中的同一个列表。

```python
b = a = [1, 2, 3, 5, 6]   # a、b 指向同一个列表
a.append(0)               # 通过 a 修改
a = [4, 5]                # a 重新绑定新列表
print(b)                  # [1, 2, 3, 5, 6, 0]  ← b 看到了 append 的效果
print(a)                  # [4, 5]
# Note: The above is true for all objects in Python, not only lists.
# 注意：这适用于 Python 中所有对象，不只是列表。
```

**原文：** `Lists and tuples are semantically similar (though tuples cannot be modified) and can be used interchangeably in many functions. The list function is frequently used in data processing as a way to materialize an iterator or generator expression.`
**翻译：** 列表和元组在语义上相似（虽然元组不能改），很多函数里可以互换使用。`list()` 函数在数据处理中常被用来把迭代器或生成器表达式**实体化**（materialize）。

```python
gen = range(10)           # range 对象（迭代器），不是列表
print(type(gen)); print(gen)      # <class 'range'>  range(0, 10)
c_list = list(gen)        # 实体化成列表
print(type(c_list)); print(c_list)   # <class 'list'>  [0,1,...,9]
```

```python
colors = ['red', 'blue', 'green']
print(colors[0], colors[1], colors[2])   # red blue green

numbers = [5, 4, 3, 2, 1, 'hello', 2.3]  # 可以混放不同类型
print(len(numbers))                       # 7

list_of_lists = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(list_of_lists); print(len(list_of_lists))   # 3（外层 3 个元素）

c = []            # 空列表
print(c, len(c))  # [] 0
```

### 2.1.2.2 Adding and Removing Elements：增删元素

**原文：** `Elements can be appended to the end of the list with the append method.`
**翻译：** 用 `append` 方法可以把元素追加到列表末尾。

```python
c_list = ['Legolas', 'Gimli', 'Saruman', 'Frodo', 'Merry', 'Pippin', 'Merry', 'Gimli']
c_list.append('Sam')
c_list.append('Boromir')
print(c_list)
```

**原文：** `Using insert you can insert an element at a specific location in the list. The insertion index must be between 0 and the length of the list, inclusive.`
**翻译：** 用 `insert` 可以在列表的指定位置插入元素。插入索引必须在 0 到列表长度之间（含两端）。

```python
c_list.insert?    # 查看 insert 的帮助（Jupyter 用法）
c_list.insert(1, 'Aragorn')   # 在索引 1 处插入
print(c_list)
c_list.insert(3, 'Gandalf')
print(c_list)
```

**原文：** `Insert is computationally expensive compared with append, because references to subsequent elements have to be shifted internally to make room for the new element. If you need to insert elements at both the beginning and end of a sequence, you may wish to explore collections.deque, a double-ended queue, for this purpose. The inverse operation to insert is pop, which removes and returns an element at a particular index.`
**翻译：** 相比 `append`，`insert` 计算代价高，因为要在内部移动后面元素的引用，给新元素腾地方。如果你需要在序列的两端都插入元素，可以考虑 `collections.deque`（双端队列）。`insert` 的逆操作是 `pop`，它移除并返回指定索引处的元素。

```python
c_list.pop(5)     # 移除并返回索引 5 的元素
print(c_list)
```

**原文：** `The del operator does deletions. In the simplest case, it can remove the definition of a variable, as if that variable had not been defined. del can also be used on list elements or slices to delete that part of the list.`
**翻译：** `del` 运算符执行删除。最简单的情况，它能删除一个变量的定义，就像这个变量从没定义过。`del` 也能用于列表元素或切片，删除列表的相应部分。

```python
del c_list[0]     # 删除索引 0
print(c_list)
del c_list[-2:]   # 删除最后两个
print(c_list)
```

**原文：** `Elements can be removed by value with remove, which locates the first such value and removes it from the list.`
**翻译：** 用 `remove` 可以按**值**删除元素，它找到第一个匹配的值并从列表移除。

```python
c_list.remove('Gimli')   # 删除第一个 'Gimli'
print(c_list)
```

**原文：** `If performance is not a concern, by using append and remove, you can use a Python list as a perfectly suitable "multiset" data structure.`
**翻译：** 如果不考虑性能，用 `append` 和 `remove` 可以把 Python 列表当作非常合适的"多重集合"（multiset）数据结构。

```python
# Check if a list contains a value using the in keyword（用 in 关键字检查列表是否含某值）
print('Saruman' in c_list)   # True/False
print('Legolas' in c_list)
```

**原文：** `Checking whether a list contains a value is a lot slower than doing so with dicts and sets (to be introduced later), as Python makes a linear scan across the values of the list, whereas it can check the others (based on hash tables) in constant time.`
**翻译：** 检查列表是否包含某值，比用字典和集合（后面介绍）慢得多：Python 要对列表做**线性扫描**，而对基于哈希表的字典/集合能在**常数时间**内完成检查。

### Quick Exercise 1

**原文：** `By looking at c_list below, how to remove all the occurrences of 'Merry'?`
**翻译：** 看下面的 `c_list`，怎样删除所有出现的 'Merry'？
```python
# Hint: You can use for loop（提示：可以用 for 循环）
# 思路：新建一个列表，只保留不等于 'Merry' 的元素
c_list = [x for x in c_list if x != 'Merry']
```

### 2.1.2.3 Concatenating and Combining Lists：拼接与合并

```python
# Similar to tuples, adding two lists together with + concatenates them
[4, None, 'amin'] + [7, 8, (2, 3)]    # [4, None, 'amin', 7, 8, (2, 3)]
```

**原文：** `If you have a list already defined, you can append multiple elements to it using the extend method.`
**翻译：** 如果已有列表，可以用 `extend` 方法一次性追加多个元素。

```python
x = [4, None, 'amin']
x.extend([7, 8, (2, 3)])
x.append([1, 2])      # 注意：append 把整个列表当成一个元素
x                     # [4, None, 'amin', 7, 8, (2, 3), [1, 2]]
```
<font color="#ff0000">**`extend` 把序列里的元素逐个加进去；`append` 把整个对象当成一个元素加进去。**</font>

**原文：** `Note that list concatenation by addition is a comparatively expensive operation since a new list must be created and the objects copied over. Using extend to append elements to an existing list, especially if you are building up a large list, is usually preferable.`
**翻译：** 注意用 `+` 拼接列表代价较高，因为必须创建新列表并复制对象。用 `extend` 往已有列表追加元素通常更好，尤其是在构建一个大列表时。

```python
d_list = ['Frodo', 'Sam']
everything = []
for item in d_list:
    everything.extend(d_list)   # 每次把整个 d_list 加进去
everything
```

### 2.1.2.4 Sorting Lists：列表排序

**原文：** `You can sort a list in-place (without creating a new object) by calling its sort function.`
**翻译：** 调用列表的 `sort` 函数可以**就地排序**（不创建新对象）。

```python
a = [7, 2, 5, 1, 3]
a.sort()
a          # [1, 2, 3, 5, 7]
a.sort?    # 查看帮助
```

**原文：** `sort has a few options that will occasionally come in handy. One is the ability to pass a secondary sort key—that is, a function that produces a value to use to sort the objects. For example, we could sort a collection of strings by their lengths. By default, sort() doesn't require any extra parameters. However, it has two optional parameters: (i) reverse - If true, the sorted list is reversed (or sorted in Descending order) (ii) key - function that serves as a key for the sort comparison.`
**翻译：** `sort` 有几个偶尔很有用的选项。一是可以传入**排序键（sort key）**——即一个函数，它产生用于排序的值。比如按字符串长度排序。默认情况下 `sort()` 不需要额外参数，但它有两个可选参数：(i) `reverse`——若为 True，排序结果反转（降序）；(ii) `key`——作为排序比较依据的函数。

```python
b = ['six', 'foxes', 'He', 'small', 'saw']
b.sort(key=len)          # 按长度排序
b
# Note that if two strings have the same length, it will appear according to the order of their occurrence
# 注意：长度相同的字符串，按它们出现的先后顺序排列（稳定排序）

b = ['six', 'foxes', 'He', 'small', 'saw']
b.sort(reverse=True)     # 降序
print(b)

b = ['six', 'foxes', 'He', 'small', 'saw']
b.sort(reverse=True, key=len)   # 降序 + 按长度
print(b)
```

**原文：** `Soon, we'll look at the sorted function, which can produce a sorted copy of a general sequence.`
**翻译：** 稍后我们会看 `sorted` 函数，它能产生任意序列的**排序副本**。

### 2.1.2.5 Binary Search and Maintaining a Sorted List：二分查找与维护有序列表

**原文：** `The built-in bisect module implements binary search and insertion into a sorted list. bisect.bisect finds the location where an element should be inserted to keep it sorted, while bisect.insort actually inserts the element into that location.`
**翻译：** 内置 `bisect` 模块实现了**二分查找**和向有序列表插入元素。`bisect.bisect` 找出为保持有序应插入的位置，`bisect.insort` 则真正把元素插到那个位置。

```python
import bisect
c = [1, 2, 2, 2, 3, 4, 7]
bisect.bisect(c, 5)   # 6   值 5 应插到第 6 个位置（从 1 数）
bisect.bisect(c, 8)   # 7   值 8 应插到第 7 个位置
c                     # 列表本身没变
bisect.insort(c, 8)   # 真正插入 8
c                     # [1,2,2,2,3,4,7,8]
```

**原文：** `The bisect module functions do not check whether the list is sorted, as doing so would be computationally expensive. Thus, using them with an unsorted list will succeed without error but may lead to incorrect results.`
**翻译：** `bisect` 模块的函数**不检查**列表是否有序，因为检查代价高。因此，对无序列表使用它们不会报错，但可能得到错误结果。

```python
c = [1, 2, 8, 5, 3, 4, 7]
bisect.insort(c, 6)   # 插到它认为的位置，但结果不一定有序
c

c = [1, 2, 8, 5, 3, 4, 7]
c.sort(reverse=True)
bisect.insort(c, 6)   # 对降序列表用 bisect 更乱
c
```

### Quick Exercise 2

**原文：** `Given an ordered list of courses as below: (i) find the location where course SCSP 3223 should be inserted (ii) insert the course into the list`
**翻译：** 给定下面的有序课程列表：(i) 找出课程 SCSP 3223 应插入的位置；(ii) 把该课程插入列表。
```python
import bisect
courses = ['SCSI 1103', 'SCSJ 1013', 'SCSJ 3213', 'SCSR 2103', 'SCSV 4312']
idx = bisect.bisect(courses, 'SCSP 3223')   # 找位置
bisect.insort(courses, 'SCSP 3223')         # 插入
```

### 2.1.2.6 Slicing：切片

**原文：** `You can select sections of most sequence types by using slice notation, which in its basic form consists of start:stop passed to the indexing operator [ ]. While the element at the start index is included, the stop index is not included, so that the number of elements in the result is stop - start.`
**翻译：** 用切片语法可以选择大多数序列类型的一段，基本形式是传给索引运算符 `[ ]` 的 `start:stop`。**包含** start 索引处的元素，**不包含** stop 索引处的元素，所以结果元素个数是 `stop - start`。

**配图：**

![[attachments/Figure3.jpg]]

**图讲解：** 这张图说明切片 `[start:stop]` 的"含头不含尾"规则：索引标在"格子边界"上，切片选中从 start 边界到 stop 边界之间的格子。记住"取到 stop 但不包含 stop"，就能理解为什么 `seq[1:5]` 取的是索引 1、2、3、4 共 4 个元素。

```python
seq = [7, 2, 3, 7, 5, 6, 0, 1]
seq[1:5]   # [2, 3, 7, 5]  取索引 1 到 4（索引 5 被排除）
```

**原文：** `Slicing a list doesn't change the original list.`（切片不会改变原列表。）
```python
print(seq); print(len(seq))   # 原列表仍是 8 个元素
```

**原文：** `Slices can also be assigned to with a sequence. The original list will change!`
**翻译：** 也可以给切片赋值一个序列，这时**原列表会改变**！

```python
seq[3:5] = [16]       # 把索引 3、4 两个位置替换成一个元素 16（列表变短）
print(seq); print(len(seq))
seq[3:4] = [9, 8]     # 把索引 3 一个位置替换成两个元素（列表变长）
print(seq); print(len(seq))
seq[4]                # 取索引 4 的元素
```

**原文：** `Either the start or stop can be omitted, in which case they default to the start of the sequence and the end of the sequence, respectively.`
**翻译：** `start` 或 `stop` 都可以省略，省略时分别默认取序列的开头和结尾。

```python
seq[:5]       # 从开头到索引 5（不含）
seq[3:]       # 从索引 3 到结尾
seq[-4:]      # 最后 4 个
seq[-6:-2]    # 从倒数第 6 个到倒数第 2 个（不含）
seq[-2:-6]    # 空：起点在终点右边
```

**原文：** `Slicing semantics takes a bit of getting used to, especially if you're coming from R or MATLAB. See figure below for a helpful illustration of slicing with positive and negative integers. In the figure, the indices are shown at the "bin edges" to help show where the slice selections start and stop using positive or negative indices.`
**翻译：** 切片语义需要一点时间适应，尤其如果你来自 R 或 MATLAB。下面的图有助于理解用正整数和负整数切片：图中索引标在"格子边界"上，帮助说明用正/负索引时切片从哪里开始、到哪里结束。

**配图：**

![[attachments/Figure2.jpg]]

**图讲解：** 这张图用"格子边界"展示正负索引的切片。正索引从左边 0 开始递增，负索引从右边 −1 开始递减。切片 `[a:b]` 取的是边界 a 到边界 b 之间的格子。理解"边界"而不是"格子中心"，是掌握负索引切片的关键。

**原文：** `A step can also be used after a second colon to, say, take every other element.`
**翻译：** 在第二个冒号后还可以用**步长（step）**，比如每隔一个取一个元素。

```python
print(seq)
print(seq[::2])   # 每 2 个取 1 个
print(seq[::1])   # 每 1 个取 1 个（原样）
print(seq[::3])   # 每 3 个取 1 个
```

**原文：** `A clever use of this is to pass -1, which has the useful effect of reversing a list or tuple.`
**翻译：** 一个巧妙用法是传 `-1`，它能**反转**列表或元组。

```python
print(seq)
print(seq[::])    # 原样
print(seq[::-1])  # 反转
```

---

# 2.1.3 Built-in Sequence Function：内置序列函数

**原文：** `Python has a handful of useful sequence functions that you should familiarize yourself with and use at any opportunity.`
**翻译：** Python 有一些有用的序列函数，你应该熟悉它们并抓住机会使用。

## 2.1.3.1 enumerate：枚举

**原文：** `It's common when iterating over a sequence to want to keep track of the index of the current item. A do-it-yourself approach would look like: i = 0; for value in collection: #do something with value; i += 1. Since this is so common, Python has a built-in function, enumerate, which returns a sequence of (i, value) tuples: for i, value in enumerate(collection): #do something with value. When you are indexing data, a helpful pattern that uses enumerate is computing a dict mapping the values of a sequence (which are assumed to be unique) to their locations in the sequence.`
**翻译：** 遍历序列时，常常需要跟踪当前元素的索引。自己写是 `i=0; for value in collection: ...; i+=1`。因为这太常见，Python 内置了 `enumerate` 函数，返回 `(i, value)` 元组序列：`for i, value in enumerate(collection): ...`。给数据建索引时，一个有用的模式是用 `enumerate` 计算一个字典，把序列的值（假设唯一）映射到它们在序列中的位置。

**配图：**

![[attachments/Figure6.jpg]]

**图讲解：** 这张图展示 `enumerate` 如何给序列的每个元素配上一个从 0 开始的序号，形成 `(索引, 值)` 的配对。它相当于自动帮你维护了一个计数器，省去手动 `i += 1`。

```python
my_fruit_list = ['apple', 'banana', 'grapes', 'pear']
for f, value in enumerate(my_fruit_list, 1):   # 索引从 1 开始（而不是 0）
    print(f, value)

some_list = ['foo', 'baz', 'bar']
mapping = {}
for i, v in enumerate(some_list):
    mapping[v] = i              # 值 → 位置
mapping                         # {'foo':0, 'baz':1, 'bar':2}

# returns a list whose items are the same and in the same order as iterable's items
choices = ['pizza', 'pasta', 'salad', 'nachos']
print(enumerate(choices, 1))            # <enumerate object ...>
list(enumerate(choices, 1))             # [(1,'pizza'),(2,'pasta'),...]
tuple(enumerate(choices))               # ((0,'pizza'),...)
dict(enumerate(choices))                # {0:'pizza', 1:'pasta', ...}
```
**知识点：** `enumerate` 返回的是迭代器，直接打印看不到内容，要用 `list()`/`tuple()`/`dict()` 实体化。第二个参数可指定起始编号。

## 2.1.3.2 sorted：排序函数

**原文：** `The sorted function returns a new sorted list from the elements of any sequence.`
**翻译：** `sorted` 函数从任意序列的元素返回一个**新的已排序列表**（不改动原序列）。

```python
a = [7, 1, 2, 6, 0, 3, 2]
a.sort()                  # 就地排序，返回 None
a
sorted([7, 1, 2, 6, 0, 3, 2])   # 返回新列表 [0,1,2,2,3,6,7]
sorted(a)                 # 返回 a 的排序副本
a.sorted()                # 报错！列表没有 sorted 方法（只有 sort）
sorted(['Python', 'Class'])     # ['Class', 'Python']  按字母序（大写在前）
```
<font color="#ff0000">**`list.sort()` 就地排序、返回 None；`sorted(list)` 返回新列表、不改原列表。没有 `a.sorted()` 这种写法。**</font>

### Quick Exercise 3

**原文：** `Given an unordered list of courses: (i) sort the list (ii) find the location where course SCSP 3223 should be inserted (iii) insert the course into the list`
**翻译：** 给定无序课程列表：(i) 排序；(ii) 找出 SCSP 3223 应插入的位置；(iii) 插入该课程。
```python
courses = ['SCSJ 1013', 'SCSR 2103', 'SCSJ 3213', 'SCSV 4312', 'SCSI 1103']
courses.sort()
bisect.insort(courses, 'SCSP 3223')
```

## 2.1.3.3 zip：配对

**原文：** `zip "pairs" up the elements of a number of lists, tuples, or other sequences to create a list of tuples.`
**翻译：** `zip` 把若干列表、元组或其他序列的元素"配对"起来，创建元组列表。

**配图：**

![[attachments/Figure4.jpg]]

**图讲解：** 这张图展示 `zip` 像拉链一样，把两个（或多个）序列同一位置的元素一一配对，形成元组。第一个序列的第 i 项和第二个序列的第 i 项组成第 i 个元组。

```python
seq1 = ['foo', 'baz', 'bar']
seq2 = ['one', 'two', 'three']
zipped = zip(seq1, seq2)
print(zipped)             # <zip object ...>  迭代器
x = list(zipped)
print(type(x)); print(x)  # [('foo','one'),('baz','two'),('bar','three')]
s1, s2 = zip(*x)          # 用 zip(*) 拆开（unzip）
print(s1); print(s2)
```

**原文：** `zip can take an arbitrary number of sequences, and the number of elements it produces is determined by the shortest sequence.`
**翻译：** `zip` 可以接收任意数量的序列，它产生的元素个数由**最短的序列**决定。

**配图：**

![[attachments/Figure5.jpg]]

**图讲解：** 这张图说明当输入序列长度不同时，`zip` 以最短的那个为准——最短序列用完后就停止，较长序列多出来的元素被忽略。这点是 `zip` 最容易踩坑的地方。

```python
seq3 = [False, True]      # 只有 2 个元素
y = list(zip(seq1, seq2, seq3))
print(y)                  # 只有 2 个元组，第 3 个序列用尽
s1, s2, s3 = zip(*y)
print(s1); print(s2); print(s3)
```

**原文：** `A very common use of zip is simultaneously iterating over multiple sequences, possibly also combined with enumerate.`
**翻译：** `zip` 一个很常见的用途是同时遍历多个序列，也可能和 `enumerate` 组合使用。

```python
list(enumerate(zip(seq1, seq2), 1))
for i, (a, b) in enumerate(zip(seq1, seq2)):
    print('{0}:{1},{2}'.format(i, a, b))
```

**原文：** `Given a "zipped" sequence, zip can be applied in a clever way to "unzip" the sequence. Another way to think about this is converting a list of rows into a list of columns. The syntax, which looks a bit magical, is shown below.`
**翻译：** 对一个"压缩（zipped）"过的序列，可以巧妙地再用 `zip` 来"解压缩（unzip）"。另一种理解方式是：把"行"的列表转成"列"的列表。下面这个语法看起来有点神奇：

```python
person = [('Misbun', 'Sidek'), ('Chong Wei', 'Lee'), ('Mei Choo', 'Wong')]
first_names, last_names = zip(*person)
print(list(first_names))   # ['Misbun', 'Chong Wei', 'Mei Choo']
print(list(last_names))    # ['Sidek', 'Lee', 'Wong']
```
**核心语法：** `zip(*序列)` 中的 `*` 把外层列表"拆开"成多个参数，实现行列互换。

## 2.1.3.4 reversed：反转迭代

**原文：** `reversed iterates over the elements of a sequence in reverse order. The range(n) function used in below code yields the numbers 0, 1, ... (n-1), and range(a, b) returns a, a+1, ... b-1 -- up to but not including the last number.`
**翻译：** `reversed` 按**相反顺序**遍历序列元素。下面代码用的 `range(n)` 函数产生 0, 1, ... (n−1)；`range(a, b)` 返回 a, a+1, ... b−1——直到但不含最后一个数。

```python
y = list(range(10))       # [0,1,2,...,9]
print(y)
x = list(reversed(y))     # [9,8,...,0]
print(x)
print(y[::-1])            # 用切片反转，效果相同

# Example of range usage（range 用法示例）
a0 = list(range(10))          # 0..9
a1 = list(range(100, 110))    # 100..109
a2 = list(range(20, 10, -2))  # 从 20 开始，每次减 2，直到 10（不含）
```

**原文：** `Keep in mind that reversed is a generator (to be discussed in some more detail later), so it does not create the reversed sequence until materialized (e.g., with list or a for loop).`
**翻译：** 记住 `reversed` 是一个**生成器**（后面会详细讨论），所以在被实体化之前（比如用 `list()` 或 `for` 循环），它不会真正创建反转后的序列。

```python
a1 = range(100, 110)          # range 对象
a1 = list(range(100, 110))    # 实体化为列表
print(a1)
```

---

# 2.1.4 Hash Function and dict：哈希函数与字典

## Hash Function：哈希函数

### 原文逐句翻译

**原文：** `The reason find(element, list) was so slow is that we were doing this for loop, we were going through all the elements in order, and we're checking if they match the keyword. To determine that a keyword not in the list is not there, we had to go through the whole index. That's slow. What might be a better way to go through a list? You can sort it - it'll be like an index? But that takes time and effort too and isn't necessary!`
**翻译：** `find(element, list)` 之所以慢，是因为我们用 for 循环按顺序遍历所有元素，逐个检查是否匹配关键字。要确定一个关键字不在列表里，得把整个列表走一遍。这很慢。有没有更好的查找办法？可以排序——像索引一样？但排序也要花时间精力，而且没必要！

**原文：** `What we want is something that will allow us, given a keyword, to have some function that tells us where it belongs. That's called a hash function. The Hash function tells us where in the entry to look. Instead of looking through the whole index, you can just look at where it belongs.`
**翻译：** 我们想要的是：给定一个关键字，有个函数能告诉我们它该放在哪里。这就叫**哈希函数（hash function）**。哈希函数告诉我们在条目的哪个位置查找。不用遍历整个索引，只看它该在的位置就行。

**原文：** `One easy way is using the first letter of a word. But there are problems with this: It works best if you have roughly equal buckets of words. If you have a million keywords, it only makes things 26 times faster at best. Let's use some function on the whole 'key' or 'keyword' that will be able to tell us where it belongs. A hash function is a function that takes in a keyword, produces a number. It outputs the position in the hash table which is the bucket where that keyword would appear.`
**翻译：** 一个简单的办法是用单词的首字母，但有问题：它在各字母"桶"里单词数量大致相等时效果最好；如果有一百万个关键字，最多也只快 26 倍。让我们对整个"键"用某个函数，告诉它该放哪里。**哈希函数就是接收一个关键字、产生一个数字的函数**，它输出该关键字在哈希表中应出现的桶位置。

**通俗理解：** 哈希函数像一个"智能分拣员"：给它一个键，它立刻算出这个键该放在哪个格子，查找时直接去那个格子，不用一个个翻。

## dict：字典

### 原文逐句翻译

**原文：** `Fortunately, Python has a built in hash table structure. Python's efficient key/value hash table structure is called a dict.`
**翻译：** 幸运的是，Python 有内置的哈希表结构。Python 高效的"键/值"哈希表结构叫 `dict`（字典）。

**原文：** `A dictionary is similar to a list, but you access values by looking up a key instead of an index. A key can be any string or number.`
**翻译：** 字典类似列表，但你是**通过查找键（key）而不是索引**来访问值的。键可以是任意字符串或数字。

**原文：** `The contents of a dict can be written as a series of key:value pairs within braces { }, e.g. dict = {key1:value1, key2:value2, ... }. The "empty dict" is just an empty pair of curly braces {}.`
**翻译：** 字典内容写成花括号 `{ }` 里的一串 `键:值` 对，如 `dict = {key1:value1, key2:value2, ...}`。空字典就是一对空花括号 `{}`。

**原文：** `Looking up or setting a value in a dict uses square brackets, e.g. dict['foo'] looks up the value under the key 'foo'. Strings, numbers, and tuples work as keys, and any type can be a value. Other types may or may not work correctly as keys. Dictionaries are mutable!`
**翻译：** 在字典里查找或设置值用方括号，如 `dict['foo']` 查找键 `'foo'` 下的值。字符串、数字、元组可作键，任何类型都可作值。其他类型作为键可能可用也可能不行。字典是**可变的**！

**原文：** `dict is likely the most important built-in Python data structure. A more common name for it is hash map or associative array. It is a flexibly sized collection of key-value pairs, where key and value are Python objects. One approach for creating one is to use curly braces { } and colons to separate keys and values.`
**翻译：** `dict` 大概是 Python 最重要的内置数据结构，更常见的叫法是**哈希表（hash map）或关联数组（associative array）**。它是大小灵活的"键-值"对集合，键和值都是 Python 对象。创建方法之一是用花括号 `{ }`，用冒号分隔键和值。

## Dictionary Methods：字典方法

### 原文逐条翻译
- `len(dict)` —— 给出字典总长度（条目数）。
- `str(dict)` —— 产生字典的可打印字符串表示。
- `type(variable)` —— 返回传入变量的类型，若是字典则返回字典类型。
- `dict.clear()` —— 移除字典所有元素。
- `dict.copy()` —— 返回字典的浅拷贝。
- `dict.fromkeys()` —— 用 seq 的键、统一的值创建新字典。
- `dict.get(key, default=None)` —— 返回 key 对应的值；key 不存在则返回默认值。
- `dict.items()` —— 返回字典 `(key, value)` 元组的列表。
- `dict.keys()` —— 返回字典所有键的列表。
- `dict.setdefault(key, default=None)` —— 类似 get()，但若 key 不在字典中会设置 `dict[key]=default`。
- `dict.update(dict2)` —— 把 dict2 的键值对加到 dict 中。
- `dict.values()` —— 返回字典所有值的列表。

**配图：**

![[attachments/Figure7.jpg]]

**图讲解：** 这张图展示字典的"键 → 值"映射结构：每个键唯一，通过键直接定位到值。和列表用数字索引不同，字典用有意义的键（如名字、单词）作索引，这正是它查找快、语义清晰的原因。

### 代码逐行讲解

```python
d1 = {}
d1 = {'a': 'some value', 'b': [1, 2, 3, 4]}
print(d1)          # {'a': 'some value', 'b': [1, 2, 3, 4]}
len(d1)            # 2

print(type(d1))    # <class 'dict'>
print(d1['b'])     # [1, 2, 3, 4]  用方括号按键取值

# to list all the keys and its value（列出所有键及其值）
for k in d1:       # 遍历键
    print(k, d1[k])

print(d1.items())
for v in d1.items():    # 遍历 (键,值) 元组
    print(v)
for i, v in d1.items(): # 同时解出键和值
    print(i, v)
```

**原文：** `You can access, insert, or set elements using the same syntax as for accessing elements of a list or tuple.`
**翻译：** 可以像访问列表或元组元素一样，用同样的语法访问、插入、设置字典元素。

```python
d1[7] = 'an integer'   # 插入新键 7（整数也能作键）
print(d1); print(d1[7])
```

**原文：** `You can also use get function. If the key is not in dict, it will return key error unless we specify the default value, it will not return any key error message.`
**翻译：** 也可以用 `get` 函数。如果键不在字典里，会返回 key error，除非指定默认值——指定了默认值就不会报错。

```python
d1.get('a')                    # 存在 → 返回值
d1.get('z')                    # 不存在 → None（不报错）
d1.get('z', 'sorry not found') # 不存在 → 'sorry not found'
```
<font color="#ff0000">**`d1['z']` 直接访问不存在的键会报 KeyError；`d1.get('z')` 返回 None 不报错；`get('z', 默认值)` 返回指定默认值。**</font>

**原文：** `You can check if a dict contains a key using the same syntax used for checking whether a list or tuple contains a value.`
**翻译：** 可以用和检查列表/元组是否含某值相同的语法，检查字典是否含某个键。

```python
'z' in d1   # False  检查键
```

**原文：** `You can delete values either using the del keyword or the pop method (which simultaneously returns the value and deletes the key).`
**翻译：** 可以用 `del` 关键字或 `pop` 方法删除值（`pop` 会同时返回值并删除该键）。

```python
d1[5] = 'some value'
d1['dummy'] = 'another value'
del d1[7]                      # 删除键 7
del d1[7]                      # 再删一次 → KeyError（已不存在）
d1.pop('dummy')                # 删除并返回值
d1.pop('dummy')                # 再 pop → KeyError
ret = d1.pop('dummy', 'not found')  # 带默认值，不报错，返回 'not found'
print(ret); print(d1)
d1[9] = 'number 9'
d1[5] = 'number 5'             # 修改已有键的值
```

**原文：** `The keys and values method give you iterators of the dict's keys and values, respectively. While the key-value pairs are not in any particular order, these functions output the keys and values in the same order.`
**翻译：** `keys()` 和 `values()` 方法分别给出字典键和值的迭代器。虽然键值对没有特定顺序，但这两个函数输出的键和值顺序是对应的。

```python
list(d1.keys())    # 所有键
list(d1.values())  # 所有值（与 keys 顺序对应）
```

**原文：** `You can merge one dict into another using the update method. The update method changes dicts in-place, so any existing keys in the data passed to update will have their old values discarded.`
**翻译：** 可以用 `update` 方法把一个字典合并进另一个。`update` 就地修改字典，传入数据里已有的键会覆盖（丢弃）旧值。

```python
d1.update({'b': 'foo', 'c': 12})   # b 旧值被覆盖，新增 c
d1
```

### 2.1.4.1 Creating dicts from Sequences：从序列创建字典

**原文：** `It's common to occasionally end up with two sequences that you want to pair up element-wise in a dict. As a first cut, you might write code like this: mapping = {}; for key, value in zip(key_list, value_list): mapping[key] = value. Since a dict is essentially a collection of 2-tuples, the dict function accepts a list of 2-tuples.`
**翻译：** 经常会得到两个序列，想把它们的元素逐一配对成字典。第一版代码可能这样：`mapping = {}; for key, value in zip(key_list, value_list): mapping[key] = value`。因为字典本质上是"二元组"的集合，`dict` 函数接收一个由二元组组成的列表。

```python
print(list(range(5)))            # [0,1,2,3,4]
print(list(reversed(range(5))))  # [4,3,2,1,0]
mapping = dict(zip(range(5), reversed(range(5))))
mapping   # {0:4, 1:3, 2:2, 3:1, 4:0}
```
**原文：** `Later we'll talk about dict comprehensions, another elegant way to construct dicts.`（稍后会讲字典推导式，另一种优雅的构造字典的方法。）

### 2.1.4.2 Default values：默认值

**原文：** `It's very common to have logic like: if key in some_dict: value = some_dict[key] else: value = default_value. Thus, the dict methods get and pop can take a default value to be returned, so that the above if-else block can be written simply as: value = some_dict.get(key, default_value). get by default will return None if the key is not present, while pop will raise an exception. With setting values, a common case is for the values in a dict to be other collections, like lists. For example, you could imagine categorizing a list of words by their first letters as a dict of lists.`
**翻译：** 这样的逻辑很常见：`if key in some_dict: value = some_dict[key] else: value = default_value`。因此字典的 `get` 和 `pop` 方法可接收默认值返回，上面的 if-else 就能简写成 `value = some_dict.get(key, default_value)`。`get` 默认在键不存在时返回 `None`，而 `pop` 会抛异常。设置值时，常见情况是字典的值是其他集合（如列表）。比如把单词按首字母分类，形成一个"列表字典"。

```python
words = ['apple', 'bat', 'bar', 'atom', 'book']
by_letter = {}
for word in words:
    letter = word[0]
    if letter not in by_letter:
        by_letter[letter] = [word]
    else:
        by_letter[letter].append(word)
by_letter   # {'a':['apple','atom'], 'b':['bat','bar','book']}
```

**原文：** `The setdefault dict method is for precisely this purpose. The preceding for loop can be rewritten as:`
**翻译：** `setdefault` 方法正是为此而生。上面的 for 循环可改写成：

```python
words = ['apple', 'bat', 'bar', 'atom', 'book']
by_letter = {}
for word in words:
    letter = word[0]
    by_letter.setdefault(letter, []).append(word)
by_letter
```

**原文：** `The built-in collections module has a useful class, defaultdict, which makes this even easier. To create one, you pass a type or function for generating the default value for each slot in the dict:`
**翻译：** 内置 `collections` 模块有个有用的类 `defaultdict`，让这件事更简单。创建时传入一个类型或函数，用来为字典每个格子生成默认值：

```python
from collections import defaultdict
by_letter = defaultdict(list)   # 默认值是空列表
for word in words:
    by_letter[word[0]].append(word)
print(by_letter)
```

### 2.1.4.3 Valid dict key types：合法的字典键类型

**原文：** `While the values of a dict can be any Python object, the keys generally have to be immutable (unchanging over time) objects like scalar types (int, float, string) or tuples (all the objects in the tuple need to be immutable, too). The technical term here is hashability. You can check whether an object is hashable (can be used as a key in a dict) with the hash function.`
**翻译：** 字典的值可以是任意 Python 对象，但键通常必须是**不可变的**（不随时间改变）对象，如标量类型（int、float、string）或元组（元组里所有对象也必须不可变）。技术术语叫**可哈希性（hashability）**。可以用 `hash` 函数检查一个对象是否可哈希（能否作字典键）。

**原文：** `Hashing is a concept in computer science which is used to create high performance, pseudo random access data structures where large amount of data is to be stored and accessed quickly. For example, if you have 10,000 phone numbers, and you want to store them in an array (which is a sequential data structure that stores data in contiguous memory locations, and provides random access), but you might not have the required amount of contiguous memory locations. So, you can instead use an array of size 100, and use a hash function to map a set of values to same indices, and these values can be stored in a linked list. This provides a performance similar to an array.`
**翻译：** 哈希是计算机科学里的概念，用于创建高性能、伪随机访问的数据结构，以便快速存取大量数据。比如有 1 万个电话号码，想存进数组（一种把数据存在连续内存位置、提供随机访问的顺序数据结构），但可能没有足够的连续内存。于是可以用一个大小为 100 的数组，用哈希函数把一组值映射到相同索引，这些值存在链表里。这样能提供接近数组的性能。

```python
x = hash('string')          # 字符串可哈希 → 一个整数
print(x)
hash((1, 2, (2, 3)))        # 元组可哈希（内含的元组也不可变）
hash((1, 2, [2, 3]))        # 报错：列表可变，不可哈希
```

**原文：** `Hash values are just integers which are used to compare dictionary keys during a dictionary lookup quickly. The hash() method returns the hash value of an object if it has one.`
**翻译：** 哈希值只是整数，用于字典查找时快速比较键。`hash()` 方法返回对象的哈希值（如果有的话）。

**原文：** `To use a list as a key, one option is to convert it to a tuple, which can be hashed as long as its elements also can:`
**翻译：** 想把列表当键用，一个办法是把它转成元组——只要元组元素也可哈希，元组就能哈希：

```python
d = {}
# d[[1,2,3]] = 5        # 报错：列表不可作键
d[tuple([1, 2, 3])] = 5  # 正确：转成元组
print(d); print(type(d))
```

### Quick Exercise 4：计算购物车总价

**原文：** `Compute the price of the cart. By default everything is RM1 unless stated.`
**翻译：** 计算购物车价格。默认所有商品 1 马币（RM1），除非另有说明。

```python
cart = {'apple': 12, 'banana': 1, 'orange': 2, 'pear': 10}
prices = {'mango': 12, 'apple': 2.5, 'orange': 5.5, 'banana': 3}
total = sum(prices.get(item, 1) * qty for item, qty in cart.items())
# 有报价用报价，没报价默认 RM1
```

---

# 2.1.5 set：集合

### 原文逐句翻译

**原文：** `A set is an unordered collection of unique elements. You can think of them like dicts, but keys only, no values. A set can be created in two ways: via the set function or via a set literal with curly braces { }.`
**翻译：** 集合是**无序的、元素唯一**的集合。可以把它想成字典，但只有键、没有值。集合有两种创建方式：用 `set()` 函数，或用花括号 `{ }` 的集合字面量。

**配图：**

![[attachments/Figure9.jpg]]

**图讲解：** 这张图展示集合"自动去重、无序"的特点：往集合里放重复元素，只会保留一份，而且元素的排列顺序不保证和输入一致。这是集合和列表最本质的区别。

```python
set([2, 2, 2, 1, 3, 3])   # {1, 2, 3}  自动去重
{2, 2, 2, 1, 3, 3}        # {1, 2, 3}
type({2, 2, 2, 1, 3, 3})  # <class 'set'>
```

### 集合运算

**原文：** `Sets support mathematical set operations like union, intersection, difference, and symmetric difference. Consider these two example sets.`
**翻译：** 集合支持数学上的集合运算：并集（union）、交集（intersection）、差集（difference）和对称差（symmetric difference）。看这两个示例集合。

```python
a = {1, 2, 3, 4, 5}
b = {3, 4, 5, 6, 7, 8}
```

**原文：** `The union of these two sets is the set of distinct elements occurring in either set. This can be computed with either the union method or the | binary operator.`
**翻译：** 两个集合的**并集**是出现在任一集合中的所有不同元素。可用 `union` 方法或 `|` 运算符计算。

```python
print(a.union(b))   # {1,2,3,4,5,6,7,8}
print(a | b)        # 同上
```

**原文：** `The intersection contains the elements occurring in both sets. The & operator or the intersection method can be used.`
**翻译：** **交集**包含同时出现在两个集合中的元素。可用 `&` 运算符或 `intersection` 方法。

```python
print(a.intersection(b))   # {3,4,5}
print(a & b)               # 同上
```

**原文：** `See Table 2.1 for a list of commonly used set methods.`
**翻译：** 常用集合方法见表 2.1。

**配图：**

![[attachments/Table2.1.jpg]]

**图讲解：** 这张表汇总了 Python 集合的常用运算和方法，包括并集 `|`、交集 `&`、差集 `−`、对称差 `^`，以及对应的方法形式 `union()`、`intersection()`、`difference()`、`symmetric_difference()`，还有 `issubset`、`issuperset` 等。它是集合运算的速查表。

**原文：** `All of the logical set operations have in-place counterparts, which enable you to replace the contents of the set on the left side of the operation with the result. For very large sets, this may be more efficient.`
**翻译：** 所有集合逻辑运算都有**就地版本**，能把运算结果替换回左边的集合。对很大的集合，这样可能更高效。

```python
print(a)
c = a.copy()
print(c); print(b)
c |= b        # 把 c 设为 c 与 b 的并集
c
d = a.copy()
d &= b        # 把 d 设为 d 与 b 的交集
d
a             # a 本身没被改动
```

**原文：** `Like dicts, set elements generally must be immutable. To have list-like elements, you must convert it to a tuple.`
**翻译：** 和字典一样，集合元素通常必须是不可变的。想要"类列表"的元素，必须把它转成元组。

```python
my_data = [1, 2, 3, 4]
my_set = {tuple(my_data)}   # {(1,2,3,4)}
my_set
```

**原文：** `You can also check if a set is a subset of (is contained in) or a superset of (contains all elements of) another set.`
**翻译：** 还可以检查一个集合是否是另一个集合的**子集**（被包含）或**超集**（包含其所有元素）。

```python
a_set = {1, 2, 3, 4, 5}
{1, 2, 3}.issubset({1, 2, 3})   # True
{1, 2, 3}.issubset(a_set)       # True
{1, 2, 3, 7}.issubset(a_set)    # False（7 不在）
a_set.issuperset({1, 2, 3})     # True
a_set.issuperset({1, 2, 3, 5, 7}) # False
{1, 2, 3, 4, 5, 7}.issuperset(a_set) # True
```

**原文：** `Sets are equal if and only if their contents are equal.`
**翻译：** 两个集合**相等当且仅当它们的内容相同**（与顺序、重复无关）。

```python
{1, 2, 3} == {2, 3, 1, 1, 1, 1, 1, 1}   # True
```

---

# 2.1.6 List, Set, and Dict Comprehensions：列表、集合与字典推导式

### 原文逐句翻译

**原文：** `List comprehensions are one of the most-loved Python language features. They allow you to concisely form a new list by filtering the elements of a collection, transforming the elements passing the filter in one concise expression. A list comprehension is a compact expression to define a whole set. It can be used to construct lists in a very natural, easy way, like a mathematician is used to do. The following comprehension says "For each item in numbers, square it and add it to a new list squares." While we could also do this using a for-loop, it's often more convenient to use a list comprehension.`
**翻译：** 列表推导式（list comprehension）是 Python 最受欢迎的特性之一。它让你用一个简洁的表达式，通过**过滤**集合元素、对通过过滤的元素做**变换**，来生成新列表。列表推导式是定义整个集合的紧凑表达式，能像数学家习惯的那样自然、简单地构造列表。下面的推导式表示"对 numbers 里的每一项，求平方，加入新列表 squares"。虽然用 for 循环也能做，但列表推导式通常更方便。

**for 循环写法：**
```python
output = []
for element in iterable:
    if condition(element):
        output.append(expression(element))
```
**等价的列表推导式（一行）：**
```python
[expression(element) for element in iterable if condition(element)]
```

**配图：**

![[attachments/Figure10.jpg]]

**图讲解：** 这张图对比了 for 循环和列表推导式的结构对应关系：推导式把"循环 + 条件 + 追加"三步压缩成一行 `[表达式 for 变量 in 序列 if 条件]`。读的顺序是：遍历序列 → 满足条件 → 对每个元素做表达式变换 → 收集成列表。

### 代码逐行讲解

```python
# An example of a list comprehension with strings（字符串列表推导式示例）
fruits = ['banana', 'apple', 'cherry', 'lime', 'mango']
my_list = [s.upper() + '!!!' for s in fruits if 'a' in s]
print(my_list)   # ['BANANA!!!', 'APPLE!!!', 'MANGO!!!']  只保留含 'a' 的并转大写
```

```python
# without list comprehension（不用列表推导式）
numbers = [1, 2, 3, 4, 5, 6, 7, 8]
squares = []
for n in numbers:
    squares.append(n * n)
print(squares)
# with list comprehension（用列表推导式）
squares = [n * n for n in numbers]
print(squares)
```

**原文：** `For example, given a list of strings, we could filter out strings with length 2 or less and also convert them to uppercase like below.`
**翻译：** 比如给一个字符串列表，可以过滤掉长度 ≤ 2 的字符串，并把剩下的转成大写。

```python
strings = ['a', 'as', 'bat', 'car', 'dove', 'python']
strings = [x.upper() for x in strings if len(x) > 2]
strings   # ['BAT', 'CAR', 'DOVE', 'PYTHON']
```

### 集合推导式与字典推导式

**原文：** `Set and dict comprehensions are a natural extension, producing sets and dicts in an idiomatically similar way instead of lists. A dict comprehension looks like: dict_comp = {key_expr: value-expr for value in collection if condition}. A set comprehension looks like the equivalent list comprehension except with curly braces { } instead of square brackets [ ]: set_comp = {expr for value in collection if condition}. Like list comprehensions, set and dict comprehensions are mostly conveniences, but they similarly can make code both easier to write and read. Consider the list of strings from before. Suppose we wanted a set containing just the lengths of the strings contained in the collection; we could easily compute this using a set comprehension.`
**翻译：** 集合推导式和字典推导式是自然的扩展，用类似习惯生成集合和字典而非列表。字典推导式形如 `{键表达式: 值表达式 for 值 in 集合 if 条件}`；集合推导式和列表推导式类似，只是用花括号 `{ }` 代替方括号 `[ ]`：`{表达式 for 值 in 集合 if 条件}`。和列表推导式一样，集合/字典推导式主要是便利语法，但同样能让代码更易写易读。考虑前面的字符串列表，想要一个只含字符串长度的集合，用集合推导式很容易算出来。

**配图：**

![[attachments/Figure11.jpg]]

**图讲解：** 这张图展示三种推导式的语法对照：列表推导式用 `[]`、集合推导式用 `{}`、字典推导式用 `{键:值}`。它们共享相同的 `for ... in ... if ...` 骨架，只是外层括号和产出内容不同。

```python
strings   # ['BAT', 'CAR', 'DOVE', 'PYTHON']

# 用 for 循环建立"值 → 位置"字典
loc_mapping = {}
for index, val in enumerate(strings):
    loc_mapping[val] = index
print(loc_mapping)

# 用字典推导式（一行）
loc_mapping = {val: index for index, val in enumerate(strings)}
loc_mapping

# 集合推导式：只要长度
unique_lengths = {len(x) for x in strings}
unique_lengths   # {3, 4, 6}
```

**原文：** `We could also express this more functionally using the map function, introduced shortly.`
**翻译：** 也可以用函数式风格、用稍后介绍的 `map` 函数表达。

```python
set(map(len, strings))   # 与集合推导式效果相同
```

**原文：** `As a simple dict comprehension example, we could create a lookup map of these strings to their locations in the list.`
**翻译：** 一个简单的字典推导式例子：创建这些字符串到它们在列表中位置的查找映射。（即上面的 `loc_mapping`。）

### Quick Exercise 5

**原文：** `Write one line of Python that takes this list a and makes a new list that has only the odd elements and power it with 3.`
**翻译：** 写一行 Python，接收列表 a，生成一个新列表，只包含奇数元素并把它们取 3 次方。

```python
a = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
b = [n * n * n for n in a if n % 2 != 0]
b   # [1, 729, 15625, 117649, 1000000]  1³, 9³, 25³, 49³, 81³
```

---

## 第二章知识清单（自查用）

- [ ] 元组：单元素要加逗号；`tuple()` 转换；`[ ]` 索引从 0 开始
- [ ] 元组不可变；但内部可变元素（列表）可就地修改
- [ ] 元组 `+` 拼接、`*` 重复（复制引用）
- [ ] 解包 `a,b,c = tup`；嵌套解包；交换 `b,a=a,b`；`*rest` / `*_` 收集多余
- [ ] 元组方法 `count()`
- [ ] 列表：可变长度、就地修改；`list()` 实体化迭代器
- [ ] `=` 赋值不复制（指向同一对象）；`append` vs `extend`
- [ ] 增删：`append` `insert` `pop` `del` `remove` `in`；insert 代价高（deque）
- [ ] 排序：`sort()` 就地、`key`/`reverse` 参数；`sorted()` 返回副本
- [ ] `bisect.bisect`（找位置）/ `insort`（插入）；不检查是否有序
- [ ] 切片 `[start:stop]` 含头不含尾；切片赋值改变原列表；省略/负索引/步长/`[::-1]` 反转
- [ ] `enumerate`（(i,value) 配对、起始编号、实体化）；`sorted`；`zip`（配对、最短为准、`zip(*)` 解包）；`reversed`（生成器）
- [ ] 哈希函数思想：按键直接定位桶
- [ ] dict：键值对 `{}`；`[]` 访问；`get`（默认值）；`in` 查键；`del`/`pop`；`keys`/`values`/`items`；`update`
- [ ] 从序列建 dict：`dict(zip(...))`；默认值 `setdefault` / `defaultdict`
- [ ] 键必须可哈希（不可变）；`hash()`；列表转元组作键
- [ ] set：自动去重、无序；并交差对称差；`|=`/`&=` 就地；`issubset`/`issuperset`；相等判定
- [ ] 推导式：列表 `[]`、集合 `{}`、字典 `{k:v}`；`map()` 函数式写法
<!-- REL:START -->

> [!tip] 🔗 相关笔记
> - **配套作业**：[[2.1  作业2|作业2 —— 内置数据结构]]
> - **前置基础**：[[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）|Ch1 Python 基础·函数·逻辑·循环]]
> - **后续章节**：[[3 Python 第三章 逐句精讲（NumPy基础）|Ch3 NumPy 基础]]
> - **本章重点**：[[2 Python 第二章 逐句精讲（内置数据结构）#2.1.1 Tuple：元组|元组]] · [[2 Python 第二章 逐句精讲（内置数据结构）#2.1.2 List：列表|列表]] · [[2 Python 第二章 逐句精讲（内置数据结构）#2.1.4 Hash Function and dict：哈希函数与字典|字典]] · [[2 Python 第二章 逐句精讲（内置数据结构）#2.1.6 List, Set, and Dict Comprehensions：列表、集合与字典推导式|推导式]]
<!-- REL:END -->
