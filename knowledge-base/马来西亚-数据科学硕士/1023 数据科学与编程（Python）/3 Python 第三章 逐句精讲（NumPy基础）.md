# Python 第三章 逐句精讲：NumPy 基础
<!-- NAV:START -->
> [!info] 🗺️ MCST1023 · Python 数据科学编程 知识库导航
> **学习路线**：[[0 jupyter使用注意事项|① Jupyter 使用]] → [[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）|② Ch1 基础·函数·逻辑·循环]] → [[1.1 作业1|③ Ch1 作业1]] → [[2 Python 第二章 逐句精讲（内置数据结构）|④ Ch2 内置数据结构]] → [[2.1  作业2|⑤ Ch2 作业2]] → [[3 Python 第三章 逐句精讲（NumPy基础）|⑥ Ch3 NumPy 基础]]
> **📍 当前**：⑥ Ch3 NumPy 基础 ｜ **⬅️ 上一篇**：[[2.1  作业2|⑤ Ch2 作业2]] ｜ **➡️ 下一篇**：—（本课程最后一章）
<!-- NAV:END -->

> **资料来源**（逐句对照原始 Notebook，覆盖全部知识点）
> - `Lecture Chapter 3 - Python 01.ipynb` —— CHAPTER 3 / NumPy Basics
>
> **笔记说明**
> - 每处英文课件原文都给出「原文 + 逐句中文翻译」，再配通俗讲解与可运行代码。
> - 课件中引用的配图（`Figure3.1a.jpg`、`Table3.1.jpg` 等）未随源文件提供，本笔记以**文字详述图意**代替。
> - **本章此前在知识库中没有笔记，本文件为全新整理，覆盖源文件全部知识点。**

---

## 章节导览（覆盖的源文件知识点）

| 节 | 主题 | 源文件位置 |
|---|---|---|
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#引言：NumPy 是什么，为什么快\|引言]] | NumPy 是什么、为什么快 | Cell 0–6 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.1 The NumPy ndarray：多维数组对象\|3.1]] | The NumPy ndarray（N 维数组对象） | Cell 7–14 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.1.1 Creating ndarrays：创建数组\|3.1.1]] | Creating ndarrays（创建数组） | Cell 15–35 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.1.1.1 Data Types for ndarrays：数组的数据类型\|3.1.1.1]] | Data Types for ndarrays（数据类型） | Cell 36–47 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.1.2 Arithmetic with NumPy Arrays：数组算术\|3.1.2]] | Arithmetic with NumPy Arrays（数组算术） | Cell 48–58 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.1.3 Basic Indexing and Slicing：基础索引与切片\|3.1.3]] | Basic Indexing and Slicing（基础索引与切片） | Cell 59–91 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.1.3.1 Indexing with slices：用切片索引\|3.1.3.1]] | Indexing with slices（切片索引） | Cell 92–110 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.1.4 Transposing Arrays and Swapping Axes：转置与交换轴\|3.1.4]] | Transposing Arrays and Swapping Axes（转置与换轴） | Cell 111–127 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.2 Universal Functions：通用函数（ufunc）\|3.2]] | Universal Functions（通用函数 ufunc） | Cell 128–145 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.3 Array-Oriented Programming with Arrays：面向数组的编程\|3.3]] | Array-Oriented Programming（面向数组编程） | Cell 146–151 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.3.1 Expressing Conditional Logic as Array Operations：把条件逻辑写成数组运算\|3.3.1]] | Conditional Logic as Array Operations（条件逻辑） | Cell 152–163 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.3.2 Mathematical and Statistical Methods：数学与统计方法\|3.3.2]] | Mathematical and Statistical Methods（数学统计方法） | Cell 164–184 |
| [[3 Python 第三章 逐句精讲（NumPy基础）.md#3.3.3 Sorting：排序\|3.3.3]] | Sorting（排序） | Cell 185–193 |

---

# 引言：NumPy 是什么，为什么快

### 原文逐句翻译

**原文：** `NumPy, short for Numerical Python, is one of the most important foundational packages for numerical computing in Python. Most computational packages providing scientific functionality use NumPy's array objects as the lingua franca for data exchange.`
**翻译：** NumPy（Numerical Python 的缩写，即"数值 Python"）是 Python 数值计算最重要的基础包之一。大多数提供科学计算功能的包，都用 NumPy 的数组对象作为数据交换的**通用语言（lingua franca）**。

**原文：** `Here are some of the things you'll find in NumPy:`
**翻译：** 下面是 NumPy 中的一些内容：

- `ndarray, an efficient multidimensional array providing fast array-oriented arithmetic operations and flexible broadcasting capabilities.` —— **ndarray**：高效的多维数组，提供快速的面向数组的算术运算和灵活的广播能力。
- `Mathematical functions for fast operations on entire arrays of data without having to write loops.` —— 数学函数，能对整块数组数据快速运算，无需写循环。
- `Tools for reading/writing array data to disk and working with memory-mapped files.` —— 读写数组数据到磁盘、处理内存映射文件的工具。
- `Linear algebra, random number generation, and Fourier transform capabilities.` —— 线性代数、随机数生成、傅里叶变换能力。
- `A C API (Common Application Programming Interface) for connecting NumPy with libraries written in C, C++, or FORTRAN.` —— 一个 C API（通用应用程序编程接口），用于把 NumPy 和 C、C++、FORTRAN 写的库连接。

**原文：** `While NumPy by itself does not provide modeling or scientific functionality, having an understanding of NumPy arrays and array-oriented computing will help you use tools with array-oriented semantics, like pandas, much more effectively.`
**翻译：** 虽然 NumPy 本身不提供建模或科学功能，但理解 NumPy 数组和面向数组的计算，能帮你更有效地使用具有面向数组语义的工具，比如 pandas。

**原文：** `One of the reasons NumPy is so important for numerical computations in Python is because it is designed for efficiency on large arrays of data. There are a number of reasons for this:`
**翻译：** NumPy 在 Python 数值计算中如此重要的一个原因，是它为大数据量数组的效率而设计。原因如下：

- `NumPy internally stores data in a contiguous block of memory, independent of other built-in Python objects. NumPy's library of algorithms written in the C language can operate on this memory without any type checking or other overhead. NumPy arrays also use much less memory than built-in Python sequences.` —— NumPy 内部把数据存储在**连续的内存块**中，独立于其他 Python 内置对象。NumPy 用 C 语言写的算法库能直接操作这块内存，无需类型检查或其他开销。NumPy 数组占用的内存也比 Python 内置序列少得多。
- `NumPy operations perform complex computations on entire arrays without the need for Python for loops.` —— NumPy 运算能对整块数组执行复杂计算，无需 Python 的 for 循环。

**原文：** `To give you an idea of the performance difference, consider a NumPy array of one million integers, and the equivalent Python list:`
**翻译：** 为了让你直观感受性能差距，考虑一个含一百万个整数的 NumPy 数组和等价的 Python 列表：

```python
import numpy as np
my_arr = np.arange(1000000)       # NumPy 数组：一百万个整数
my_list = list(range(1000000))    # Python 列表：同样一百万个
```

**原文：** `Now let's multiply each sequence by 2:`（现在把每个序列都乘以 2：）
```python
%time for _ in range(100): my_arr2 = my_arr * 2
%time for _ in range(100): my_list2 = [x * 2 for x in my_list]
```
`%time` 是 Jupyter 魔法命令，用来计时。`my_arr * 2` 直接对整个数组运算；列表要用列表推导式逐个乘。

**原文：** `NumPy-based algorithms are generally 10 to 100 times faster (or more) than their pure Python counterparts and use significantly less memory.`
**翻译：** 基于 NumPy 的算法通常比纯 Python 对应实现快 **10 到 100 倍甚至更多**，而且占用内存明显更少。

<font color="#ff0000">**核心结论：NumPy 快的原因——数据存在连续内存中 + C 语言算法直接操作 + 无需 Python 循环和类型检查。**</font>

---

# 3.1 The NumPy ndarray：多维数组对象

### 原文逐句翻译

**原文：** `One of the key features of NumPy is its N-dimensional array object, or ndarray, which is a fast, flexible container for large datasets in Python. Arrays enable you to perform mathematical operations on whole blocks of data using similar syntax to the equivalent operations between scalar elements.`
**翻译：** NumPy 的关键特性之一是它的 **N 维数组对象（ndarray）**，它是 Python 中快速、灵活的大数据集容器。数组让你能对整块数据执行数学运算，语法和标量元素之间的运算类似。

**原文：** `To give you a flavor of how NumPy enables batch computations with similar syntax to scalar values on built-in Python objects, first import NumPy and generate a small array of random data:`
**翻译：** 为了让你体会 NumPy 如何用类似标量运算的语法实现批量计算，先导入 NumPy，生成一小块随机数据数组：

```python
# import numpy as np（已在前面导入）
# Generate some random data（生成一些随机数据）
data = np.random.randn(2, 3)   # 2 行 3 列的标准正态分布随机数
data
```

**原文：** `Then write mathematical operations with data:`（然后对 data 做数学运算：）
```python
data * 10      # 每个元素 ×10
data + data    # 每个元素和自己相加（即 ×2）
```

**原文：** `In the first example, all of the elements have been multiplied by 10. In the second, the corresponding values in each "cell" in the array have been added to each other.`
**翻译：** 第一个例子中，所有元素都乘以了 10；第二个例子中，数组每个"格子"里对应的值互相相加。

**原文：** `An ndarray is a generic multidimensional container for homogeneous data; that is, all of the elements must be the same type. Every array has a shape, a tuple indicating the size of each dimension, and a dtype, an object describing the data type of the array:`
**翻译：** ndarray 是用于**同质数据**（homogeneous，即所有元素必须是同一类型）的通用多维容器。每个数组都有 `shape`（一个元组，表示每个维度的大小）和 `dtype`（描述数组数据类型的对象）：

```python
data.shape   # (2, 3)      2 行 3 列
data.dtype   # dtype('float64')
```

**核心概念：**
- `shape`：各维度大小的元组。
- `dtype`：数组元素的数据类型。
- ndarray 要求所有元素类型相同（与 Python 列表可混放不同类型不同）。

---

## 3.1.1 Creating ndarrays：创建数组

### 原文逐句翻译

**原文：** `The easiest way to create an array is to use the array function. This accepts any sequence-like object (including other arrays) and produces a new NumPy array containing the passed data. For example, a list is a good candidate for conversion:`
**翻译：** 创建数组最简单的方法是用 `array` 函数。它接收任何类序列对象（包括其他数组），产生一个包含传入数据的新 NumPy 数组。比如列表就是很好的转换对象：

```python
data1 = [6, 7.5, 8, 0, 1]
arr1 = np.array(data1)
arr1   # array([ 6. ,  7.5,  8. ,  0. ,  1. ])
```
注意：因为列表里有 7.5 这个浮点数，整个数组的元素类型被统一推断为 float，所以整数 6 显示为 `6.`。

**原文：** `Nested sequences, like a list of equal-length lists, will be converted into a multidimensional array:`
**翻译：** 嵌套序列，比如由等长列表组成的列表，会被转换成多维数组：

```python
data2 = [[1, 2, 3, 4], [5, 6, 7, 8]]
arr2 = np.array(data2)
arr2        # array([[1,2,3,4],[5,6,7,8]])
arr2.shape  # (2, 4)
```

**原文：** `Since data2 was a list of lists, the NumPy array arr2 has two dimensions with shape inferred from the data. We can confirm this by inspecting the ndim and shape attributes:`
**翻译：** 因为 `data2` 是列表的列表，NumPy 数组 `arr2` 有二维，形状从数据推断出来。我们可以通过检查 `ndim` 和 `shape` 属性确认：

```python
print(arr1.ndim)   # 1   一维
print(arr2.ndim)   # 2   二维
print(arr1.shape)  # (5,)
print(arr2.shape)  # (2, 4)
```
- `ndim`：维度个数（轴的数量）。
- `shape`：每个轴的大小。

**原文：** `Unless explicitly specified (more on this later), np.array tries to infer a good data type for the array that it creates. The data type is stored in a special dtype metadata object; for example, in the previous two examples we have:`
**翻译：** 除非显式指定（后面详述），`np.array` 会尝试为创建的数组推断合适的数据类型。数据类型存在一个特殊的 `dtype` 元数据对象里；例如前面两个例子：

```python
print(arr1.dtype)   # float64（因为含 7.5）
print(arr2.dtype)   # int64（全是整数）
```

### 其他创建数组的函数

**原文：** `In addition to np.array, there are a number of other functions for creating new arrays. As examples, zeros and ones create arrays of 0s or 1s, respectively, with a given length or shape. empty creates an array without initializing its values to any particular value. To create a higher dimensional array with these methods, pass a tuple for the shape:`
**翻译：** 除了 `np.array`，还有很多创建新数组的函数。例如 `zeros` 和 `ones` 分别创建给定长度或形状的全 0 / 全 1 数组。`empty` 创建一个**不初始化值**的数组。要用这些方法创建高维数组，传入一个元组作为形状：

```python
np.zeros(5)          # array([0., 0., 0., 0., 0.])  一维 5 个 0
np.zeros((3, 6))     # 3 行 6 列全 0（用元组 (3,6) 指定形状）
np.empty((2, 2, 3))  # 2×2×3 的三维数组，值未初始化
```

**原文：** `It's not safe to assume that np.empty will return an array of all zeros. In some cases, it may return uninitialized "garbage" values.`
**翻译：** 不能想当然认为 `np.empty` 会返回全 0 数组。某些情况下它可能返回未初始化的"垃圾"值。
<font color="#ff0000">**`np.empty` 只分配内存不清零，里面是什么值不确定，别当全 0 用。**</font>

**原文：** `arange is an array-valued version of the built-in Python range function:`
**翻译：** `arange` 是 Python 内置 `range` 函数的**数组版**：

```python
np.arange(15)   # array([ 0,  1,  2, ..., 14])
# range(15) —— Python 基础里的写法，返回 range 对象
```

```python
np.ones((5, 3))    # 5 行 3 列全 1
np.full((2, 3), 6) # 2 行 3 列，全部填 6
np.eye(4)          # 4×4 单位矩阵（对角线 1，其余 0）
```

**原文：** `See Table 3-1 for a short list of standard array creation functions. Since NumPy is focused on numerical computing, the data type, if not specified, will in many cases be float64 (floating point).`
**翻译：** 标准数组创建函数的简短列表见表 3-1。由于 NumPy 专注数值计算，数据类型若不指定，多数情况下是 `float64`（浮点）。

**课件配图（Table 3-1：Array creation functions 数组创建函数表）文字详述：**
> 该表列出常用数组创建函数：`array`（从列表/元组创建）、`asarray`（类似 array 但已是 ndarray 时不复制）、`arange`（类似 range 返回数组）、`ones`/`ones_like`（全 1）、`zeros`/`zeros_like`（全 0）、`empty`/`empty_like`（分配空数组）、`full`/`full_like`（用指定值填充）、`eye`/`identity`（单位矩阵）、`diag`（对角矩阵）。带 `_like` 的版本以某个数组为模板生成同形状的新数组。重点记住：不指定 dtype 时，多数函数默认产生 `float64`。

## 3.1.1.1 Data Types for ndarrays：数组的数据类型

### 原文逐句翻译

**原文：** `The data type or dtype is a special object containing the information (or metadata, data about data) the ndarray needs to interpret a chunk of memory as a particular type of data:`
**翻译：** 数据类型（dtype）是一个特殊对象，包含 ndarray 把一块内存解释为特定类型数据所需的信息（即元数据，关于数据的数据）：

```python
arr1 = np.array([1, 2, 3], dtype=np.float64)
arr2 = np.array([1, 2, 3], dtype=np.int32)
print(arr1.dtype)   # float64
print(arr2.dtype)   # int32
print(arr1)         # [1. 2. 3.]  浮点
print(arr2)         # [1 2 3]     整数
```

**原文：** `dtypes are a source of NumPy's flexibility for interacting with data coming from other systems. In most cases they provide a mapping directly onto an underlying disk or memory representation, which makes it easy to read and write binary streams of data to disk and also to connect to code written in a low-level language like C or Fortran. The numerical dtypes are named the same way: a type name, like float or int, followed by a number indicating the number of bits per element. A standard double-precision floating-point value (what's used under the hood in Python's float object) takes up 8 bytes or 64 bits. Thus, this type is known in NumPy as float64.`
**翻译：** dtype 是 NumPy 与来自其他系统的数据交互时灵活性的来源。多数情况下它们直接映射到底层磁盘或内存表示，便于读写二进制数据流到磁盘，也便于连接 C 或 Fortran 这类低级语言写的代码。数值 dtype 的命名方式一致：类型名（如 float 或 int）后跟一个数字，表示每个元素占多少**位（bits）**。标准**双精度浮点数**（Python float 对象底层使用的类型）占 8 字节即 64 位，因此在 NumPy 中叫 `float64`。

**知识点：** `float64` = 类型名 float + 64 位；`int32` = 整数 + 32 位。

### astype：显式类型转换

**原文：** `You can explicitly convert or cast an array from one dtype to another using ndarray's astype method.`
**翻译：** 可以用 ndarray 的 `astype` 方法，把一个数组从一种 dtype 显式转换（cast）为另一种。

```python
arr = np.array([1, 2, 3, 4, 5])
arr.dtype                        # int64
float_arr = arr.astype(np.float64)
float_arr.dtype                  # float64
arr.dtype                        # int64  原数组没变（astype 返回新数组）
```

**原文：** `In the above example, integers were cast to floating point. If we cast some floating-point numbers to be of integer dtype, the decimal part will be truncated:`
**翻译：** 上例中整数被转成浮点。如果把浮点数转成整数 dtype，**小数部分会被截断**（直接丢掉，不是四舍五入）：

```python
arr = np.array([3.7, -1.2, -2.6, 0.5, 12.9, 10.1])
arr.astype(np.int32)   # [ 3 -1 -2  0 12 10]  小数部分全丢掉
```
<font color="#ff0000">**`astype` 浮点转整数是截断（向零取整），不是四舍五入：`3.7→3`，`-2.6→-2`。**</font>

**原文：** `If you have an array of strings representing numbers, you can use astype to convert them to numeric form:`
**翻译：** 如果有一个由"表示数字的字符串"组成的数组，可以用 `astype` 把它们转成数值形式：

```python
numeric_strings = np.array(['1.25', '-9.6', '42'], dtype=np.string_)
numeric_strings.astype(float)   # [ 1.25 -9.6  42. ]
```

---

## 3.1.2 Arithmetic with NumPy Arrays：数组算术

### 原文逐句翻译

**原文：** `Arrays are important because they enable you to express batch operations on data without writing any for loops. NumPy users call this vectorization. Any arithmetic operations between equal-size arrays applies the operation element-wise:`
**翻译：** 数组之所以重要，是因为它让你无需写任何 for 循环就能表达**批量运算**。NumPy 用户称之为**向量化（vectorization）**。两个大小相同的数组之间的任何算术运算，都会**逐元素（element-wise）**进行：

```python
arr = np.array([[1., 2., 3.], [4., 5., 6.]])
arr
arr * arr    # [[ 1.,  4.,  9.], [16., 25., 36.]]  对应位置相乘
arr - arr    # [[0., 0., 0.], [0., 0., 0.]]       对应位置相减
```

**原文：** `Arithmetic operations with scalars propagate the scalar argument to each element in the array:`
**翻译：** 数组与标量的算术运算，会把标量**传播（广播）**到数组的每个元素：

```python
1 / arr      # 1 除以每个元素
arr ** 0.5   # 每个元素开平方（0.5 次方）
```

**原文：** `Comparisons between arrays of the same size yield boolean arrays:`
**翻译：** 大小相同的数组之间的比较，会得到一个**布尔数组**：

```python
arr
arr2 = np.array([[0., 4., 1.], [7., 2., 12.]])
arr2 > arr   # [[False, True, False], [True, False, True]]  逐元素比较
```

**核心结论：** 数组运算 = 逐元素运算（向量化），不用写循环；与标量运算时标量广播到每个元素；比较运算返回布尔数组。

---

## 3.1.3 Basic Indexing and Slicing：基础索引与切片

### 原文逐句翻译

**原文：** `NumPy array indexing is a rich topic, as there are many ways you may want to select a subset of your data or individual elements. One-dimensional arrays are simple; on the surface they act similarly to Python lists:`
**翻译：** NumPy 数组索引是个内容丰富的主题，因为有很多方式来选择数据子集或单个元素。一维数组很简单，表面上行为类似 Python 列表：

```python
arr = np.arange(10)   # [0 1 2 3 4 5 6 7 8 9]
arr[5]                # 5      单个元素
arr[5:8]              # array([5, 6, 7])  切片
arr[5:8] = 12         # 把切片整体赋标量 12
arr                   # [ 0  1  2  3  4 12 12 12  8  9]
```

### 视图（view）vs 副本：与 Python 列表的关键区别

**原文：** `As you can see, if you assign a scalar value to a slice, as in arr[5:8] = 12, the value is propagated (or broadcasted henceforth) to the entire selection. An important first distinction from Python's built-in lists is that array slices are views on the original array. This means that the data is not copied, and any modifications to the view will be reflected in the source array. To give an example of this, we first create a slice of arr:`
**翻译：** 如你所见，给切片赋标量值（如 `arr[5:8] = 12`）会把该值**传播（即广播）**到整个选中区域。与 Python 内置列表的第一个重要区别是：**数组切片是原数组的视图（view）**。这意味着数据没有被复制，对视图的任何修改都会反映到源数组上。举例说明，先创建 arr 的一个切片：

```python
arr
arr_slice = arr[5:8]   # 这是视图，不是副本
arr_slice
```

**原文：** `Now, when we change values in arr_slice, the mutations are reflected in the original array arr:`
**翻译：** 现在，当我们改变 `arr_slice` 里的值时，这些改动会反映到原数组 `arr` 上：

```python
arr_slice[1] = 12345
arr      # 原数组的对应位置也变成 12345
```

**原文：** `The "bare" slice [ : ] will assign to all values in an array:`
**翻译：** "裸"切片 `[:]` 会赋值给数组中的所有值：

```python
arr_slice[:] = 64
arr      # 视图范围内全部变成 64
```
<font color="#ff0000">**最重要区别：Python 列表切片是副本（复制数据），NumPy 数组切片是视图（共享数据）。改视图 = 改原数组。想拿副本要用 `.copy()`。**</font>

### 多维数组索引

**原文：** `With higher dimensional arrays, you have many more options. In a two-dimensional array, the elements at each index are no longer scalars but rather one-dimensional arrays:`
**翻译：** 对高维数组，你有更多选择。在二维数组中，每个索引处的元素不再是标量，而是一维数组：

```python
arr2d = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(arr2d)
print(arr2d.shape)   # (3, 3)
arr2d[2]             # array([7, 8, 9])  第 3 行是一个一维数组
```

**原文：** `Thus, individual elements can be accessed recursively. But that is a bit too much work, so you can pass a comma-separated list of indices to select individual elements. So these are equivalent:`
**翻译：** 因此，单个元素可以递归访问，但那样太麻烦，所以可以用逗号分隔的索引列表来选择单个元素。下面两种写法等价：

```python
arr2d[0][2]    # 3  先取第 0 行，再取该行第 2 个
arr2d[0, 2]    # 3  等价：行索引 0，列索引 2
```

**原文：** `See Figure 3-1 for an illustration of indexing on a two-dimensional array. We find it helpful to think of axis 0 as the "rows" of the array and axis 1 as the "columns."`
**翻译：** 二维数组索引的图示见图 3-1。把**轴 0 想成"行"、轴 1 想成"列"**很有帮助。

**课件配图（Figure 3.1：Indexing elements in a NumPy array）文字详述：**
> 这张图展示二维数组 `arr2d` 的索引方式：把数组画成 3×3 的表格，横向是轴 0（行，索引 0/1/2 从上到下），纵向是轴 1（列，索引 0/1/2 从左到右）。`arr2d[0, 2]` 表示"第 0 行第 2 列"，即第一行第三个数 3。图中用箭头标出 `arr2d[0]` 取整行（一维数组）、`arr2d[0,2]` 取单个元素的过程。核心记忆：逗号前是行（axis 0），逗号后是列（axis 1）。

**原文：** `In multidimensional arrays, if you omit later indices, the returned object will be a lower dimensional ndarray consisting of all the data along the higher dimensions. So in the 2 × 2 × 3 array arr3d:`
**翻译：** 在多维数组中，如果省略后面的索引，返回的对象将是一个更低维的 ndarray，包含高维方向上的所有数据。以 2×2×3 的数组 `arr3d` 为例：

```python
arr3d = np.array([[[1, 2, 3], [4, 5, 6]], [[7, 8, 9], [10, 11, 12]]])
arr3d
```

**原文：** `arr3d[0] is a 2 × 3 array:`（arr3d[0] 是一个 2×3 数组：）
```python
arr3d[0]   # [[1,2,3],[4,5,6]]
```

**原文：** `Both scalar values and arrays can be assigned to arr3d[0]:`
**翻译：** 标量值和数组都可以赋给 `arr3d[0]`：

```python
old_values = arr3d[0].copy()   # 先备份（用 copy 拿副本）
arr3d[0] = 42                  # 标量广播到整个 2×3 块
arr3d
arr3d[0] = old_values          # 再赋回数组
arr3d
```

**原文：** `Similarly, arr3d[1, 0] gives you all of the values whose indices start with (1, 0), forming a 1-dimensional array:`
**翻译：** 类似地，`arr3d[1, 0]` 给出所有索引以 (1, 0) 开头的值，形成一个一维数组：

```python
arr3d[1, 0]   # [7, 8, 9]
```

**原文：** `This expression is the same as though we had indexed in two steps:`
**翻译：** 这个表达式和分两步索引效果相同：

```python
x = arr3d[1]   # [[7,8,9],[10,11,12]]
x
x[0]           # [7,8,9]  与 arr3d[1,0] 相同
arr3d
arr3d[0, 1, 0] # 1  逐层：第0层→第1行→第0列
```

**原文：** `Note that in all of these cases where subsections of the array have been selected, the returned arrays are views.`
**翻译：** 注意，以上所有这些选取数组子部分的情况，返回的数组都是**视图**。

## 3.1.3.1 Indexing with slices：用切片索引

**原文：** `Like one-dimensional objects such as Python lists, ndarrays can be sliced with the familiar syntax:`
**翻译：** 像 Python 列表这样的一维对象一样，ndarray 可以用熟悉的语法切片：

```python
arr
arr[1:6]   # 取索引 1 到 5（不含 6）
```

**原文：** `Consider the two-dimensional array from before, arr2d. Slicing this array is a bit different:`
**翻译：** 考虑前面的二维数组 `arr2d`，对它切片有点不同：

```python
arr2d
arr2d[0:2]   # 取前两行
```

**原文：** `As you can see, it has sliced along axis 0, the first axis. A slice, therefore, selects a range of elements along an axis. It can be helpful to read the expression arr2d[:2] as "select the first two rows of arr2d." You can pass multiple slices just like you can pass multiple indexes:`
**翻译：** 如你所见，它沿轴 0（第一个轴）切片。因此，切片就是沿某个轴选取一段元素。把 `arr2d[:2]` 读作"选取 arr2d 的前两行"很有帮助。你可以像传多个索引一样传多个切片：

```python
arr2d
arr2d[:2, 1:]   # 前两行 + 从第1列到末尾
```

**原文：** `When slicing like this, you always obtain array views of the same number of dimensions. By mixing integer indexes and slices, you get lower dimensional slices. For example, you can select the second row but only the first two columns like so:`
**翻译：** 这样切片时，你总是得到**维数相同的数组视图**。通过混合整数索引和切片，你能得到更低维的切片。例如，选取第二行但只取前两列：

```python
arr2d[1, :2]   # 第 1 行的前两列 → 一维数组 [4, 5]
arr2d
```

**原文：** `Similarly, you can select the third column but only the first two rows like so:`
**翻译：** 类似地，选取第三列但只取前两行：

```python
arr2d[:2, 2]   # 前两行的第 2 列 → 一维数组
```

**原文：** `See Figure 3-2 for an illustration. Note that a colon by itself means to take the entire axis, so you can slice only higher dimensional axes by doing:`
**翻译：** 图示见图 3-2。注意单独的冒号表示取**整个轴**，所以可以这样只切片更高维的轴：

```python
arr2d[:, :1]   # 所有行 + 第 0 列
```

**课件配图（Figure 3.2：Two-dimensional array slicing）文字详述：**
> 这张图展示二维数组的切片：`arr2d[:2, 1:]` 先看逗号前的 `:2`（沿轴 0 取前两行），再看逗号后的 `1:`（沿轴 1 取第 1 列到末尾），两者交叉得到 2×2 的子块。图中强调：只写冒号 `:` 表示取整轴；用整数索引会降低维度，用切片保持维度。例如 `arr2d[1, :2]` 得到一维数组，`arr2d[:2, 1:]` 得到二维数组。

**原文：** `Of course, assigning to a slice expression assigns to the whole selection:`
**翻译：** 当然，给切片表达式赋值会赋给整个选中区域：

```python
arr2d[:2, 1:] = 0
arr2d   # 前两行、第1列及之后全部变成 0
```

---

## 3.1.4 Transposing Arrays and Swapping Axes：转置与交换轴

### 原文逐句翻译

**原文：** `Transposing is a special form of reshaping that similarly returns a view on the underlying data without copying anything. Arrays have the transpose method and also the special T attribute:`
**翻译：** 转置是**重塑（reshaping）**的一种特殊形式，同样返回底层数据的**视图**，不复制任何东西。数组有 `transpose` 方法，也有特殊的 `T` 属性：

```python
arr = np.arange(15).reshape((3, 5))   # 3 行 5 列
arr
arr.T    # 转置 → 5 行 3 列
```

**原文：** `When doing matrix computations, you may do this very often—for example, when computing the inner matrix product using np.dot:`
**翻译：** 做矩阵计算时你经常会这样做——比如用 `np.dot` 计算矩阵内积时：

```python
arr = np.random.randn(6, 3)
arr
np.dot(arr.T, arr)   # (3×6) · (6×3) = 3×3 矩阵
```

**原文：** `For higher dimensional arrays, transpose will accept a tuple of axis numbers to permute the axes (for extra mind bending):`
**翻译：** 对高维数组，`transpose` 接收一个轴编号的元组来**重排轴**（有点烧脑）：

```python
arr = np.arange(16).reshape((2, 2, 4))
arr
# index 0 - layer (2 layers)  索引 0 = 层（2 层）
# index 1 - row (2 rows)      索引 1 = 行（2 行）
# index 2 - column (4 columns)索引 2 = 列（4 列）
# the order of the shape (layer (0), row (1), column (2))
arr.transpose((1, 0, 2))   # 轴顺序变成 行、层、列
```

**原文：** `Here, the axes have been reordered with the second axis first, the first axis second, and the last axis unchanged.`
**翻译：** 这里轴被重排为：原来的第二个轴放第一，第一个轴放第二，最后一个轴不变。

**原文：** `Simple transposing with .T is a special case of swapping axes. ndarray has the method swapaxes, which takes a pair of axis numbers and switches the indicated axes to rearrange the data:`
**翻译：** 用 `.T` 的简单转置是交换轴的一个特例。ndarray 有 `swapaxes` 方法，接收一对轴编号并交换指定的轴来重排数据：

```python
arr
# 0: layer（层）  1: row（行）  2: column（列）
arr.swapaxes(1, 2)   # 交换行和列
arr.swapaxes(2, 1)   # 交换列和行（与上例等价）
arr
arr.swapaxes(0, 2)   # 交换层和列
# previously, 2 layers and 4 columns（原来 2 层 4 列）
# swapped, 4 layers and 2 columns（交换后 4 层 2 列）
```

**原文：** `swapaxes similarly returns a view on the data without making a copy.`
**翻译：** `swapaxes` 同样返回数据的**视图**，不创建副本。

<font color="#ff0000">**核心结论：`.T`、`transpose()`、`swapaxes()` 都返回视图，不复制数据。**</font>

---

# 3.2 Universal Functions：通用函数（ufunc）

### 原文逐句翻译

**原文：** `A universal function, or ufunc, is a function that performs element-wise operations on data in ndarrays. Many ufuncs are simple element-wise transformations, like sqrt or exp:`
**翻译：** 通用函数（ufunc）是对 ndarray 中的数据执行**逐元素运算**的函数。很多 ufunc 是简单的逐元素变换，如 `sqrt`（平方根）或 `exp`（指数）：

```python
import numpy as np
arr = np.arange(10)
arr
np.sqrt(arr)   # 每个元素开平方
np.exp(arr)    # 每个元素取 e 的幂
```

**原文：** `These are referred to as unary ufuncs. Others, such as add or maximum, take two arrays (thus, binary ufuncs) and return a single array as the result:`
**翻译：** 这些称为**一元 ufunc**（一个输入）。另一些如 `add`、`maximum` 接收两个数组（因此是**二元 ufunc**），返回一个数组作为结果：

```python
x = np.random.randn(8)
y = np.random.randn(8)
print(x); print()
print(y)
np.maximum(x, y)   # 逐个位置取 x、y 中较大的
```

**原文：** `Here, numpy.maximum computed the element-wise maximum of the elements in x and y.`
**翻译：** 这里 `numpy.maximum` 计算了 x 和 y 中元素的**逐元素最大值**。

**原文：** `While not common, a ufunc can return multiple arrays. modf is one example, a vectorized version of the built-in Python divmod; it returns the fractional and integral parts of a floating-point array:`
**翻译：** ufunc 也可以返回多个数组（虽不常见）。`modf` 是一个例子，它是 Python 内置 `divmod` 的向量化版本，返回浮点数组的**小数部分和整数部分**：

```python
arr = np.random.randn(7) * 5
arr
remainder, whole_part = np.modf(arr)   # remainder 小数部分，whole_part 整数部分
remainder
whole_part
```

**原文：** `Ufuncs accept an optional out argument that allows them to operate in-place on arrays:`
**翻译：** ufunc 接收一个可选的 `out` 参数，让它们能**就地（in-place）**操作数组：

```python
arr
np.sqrt(arr)         # 返回新数组，arr 本身不变
arr
np.sqrt(arr, arr)    # 用 out 参数，结果直接写回 arr
arr                  # arr 被就地改成平方根
```

**原文：** `See Tables 3-3 and 3-4 for a listing of available ufuncs.`
**翻译：** 可用 ufunc 的列表见表 3-3 和 3-4。

**课件配图（Table 3.2：Unary ufuncs / Table 3.3：Binary ufuncs）文字详述：**
> - **一元 ufunc（表 3.2）**：`abs`（绝对值）、`sqrt`（平方根）、`square`（平方）、`exp`（e 的幂）、`log`/`log10`/`log2`（对数）、`sign`（符号：正 1 负 −1 零 0）、`ceil`（向上取整）、`floor`（向下取整）、`rint`（四舍五入到最近整数）、`isnan`（判断是否 NaN）、`sin/cos/tan` 等三角函数。
> - **二元 ufunc（表 3.3）**：`add`（加）、`subtract`（减）、`multiply`（乘）、`divide`（除）、`power`（幂）、`maximum`/`minimum`（逐元素最大/最小）、`mod`（取模）、`copysign`（复制符号）、`greater`/`less`/`equal` 等比较运算（返回布尔数组）。

---

# 3.3 Array-Oriented Programming with Arrays：面向数组的编程

### 原文逐句翻译

**原文：** `Using NumPy arrays enables you to express many kinds of data processing tasks as concise array expressions that might otherwise require writing loops. This practice of replacing explicit loops with array expressions is commonly referred to as vectorization. In general, vectorized array operations will often be one or two (or more) orders of magnitude faster than their pure Python equivalents, with the biggest impact in any kind of numerical computations.`
**翻译：** 使用 NumPy 数组，能让你把许多本需要写循环的数据处理任务，表达成简洁的数组表达式。这种用数组表达式替代显式循环的做法通常称为**向量化（vectorization）**。一般来说，向量化数组运算往往比纯 Python 等价写法快一到两个（或更多）数量级，在数值计算中影响最大。

**原文：** `As a simple example, suppose we wished to evaluate the function sqrt(x^2 + y^2) across a regular grid of values. The np.meshgrid function takes two 1D arrays and produces two 2D matrices corresponding to all pairs of (x, y) in the two arrays:`
**翻译：** 一个简单例子：假设我们想在规则网格上计算函数 `sqrt(x² + y²)`。`np.meshgrid` 函数接收两个一维数组，产生两个二维矩阵，对应两个数组中所有 `(x, y)` 的组合：

```python
points = np.arange(-5, 5, 0.01)   # 1000 个等间隔点
xs, ys = np.meshgrid(points, points)
ys
```

**原文：** `Now, evaluating the function is a matter of writing the same expression you would write with two points:`
**翻译：** 现在，计算这个函数只需写下你用两个点时会写的同一个表达式（向量化后自动对整个网格生效）：

```python
z = np.sqrt(xs ** 2 + ys ** 2)
z
```

**原文：** `As a preview of Chapter 7 (Plotting and Visualization), we use matplotlib to create visualizations of this two-dimensional array. Here we used the matplotlib function imshow to create an image plot from a two-dimensional array of function values.`
**翻译：** 作为第 7 章（绘图与可视化）的预览，我们用 matplotlib 可视化这个二维数组。这里用 matplotlib 的 `imshow` 函数，从函数值的二维数组生成图像：

```python
import matplotlib.pyplot as plt
plt.title("Image plot of $\sqrt{x^2 + y^2}$ for a grid of values")
plt.imshow(z, cmap=plt.cm.gray); plt.colorbar()
plt.show()
```

---

## 3.3.1 Expressing Conditional Logic as Array Operations：把条件逻辑写成数组运算

### 原文逐句翻译

**原文：** `The numpy.where function is a vectorized version of the ternary expression x if condition else y. Suppose we had a boolean array and two arrays of values:`
**翻译：** `numpy.where` 函数是三元表达式 `x if condition else y` 的向量化版本。假设有一个布尔数组和两个值数组：

```python
xarr = np.array([1.1, 1.2, 1.3, 1.4, 1.5])
yarr = np.array([2.1, 2.2, 2.3, 2.4, 2.5])
cond = np.array([True, False, True, True, False])
```

**原文：** `Suppose we wanted to take a value from xarr whenever the corresponding value in cond is True, and otherwise take the value from yarr. A list comprehension doing this might look like:`
**翻译：** 假设我们想在 `cond` 对应值为 True 时取 `xarr` 的值，否则取 `yarr` 的值。用列表推导式写可能是：

```python
result = [(x if c else y) for x, y, c in zip(xarr, yarr, cond)]
result
```

**原文：** `This has multiple problems. First, it will not be very fast for large arrays (because all the work is being done in interpreted Python code). Second, it will not work with multidimensional arrays. With np.where you can write this very concisely:`
**翻译：** 这有多个问题：第一，对大数组不够快（因为所有工作都在解释型 Python 代码里完成）；第二，它不适用于多维数组。用 `np.where` 可以写得很简洁：

```python
result = np.where(cond, xarr, yarr)
result
```

**原文：** `The second and third arguments to np.where don't need to be arrays; one or both of them can be scalars. A typical use of where in data analysis is to produce a new array of values based on another array. Suppose you had a matrix of randomly generated data and you wanted to replace all positive values with 2 and all negative values with –2. This is very easy to do with np.where:`
**翻译：** `np.where` 的第二、第三个参数不必是数组，其中一个或两个都可以是标量。在数据分析中 `where` 的典型用途是：基于另一个数组产生一个新数组。假设有一个随机数据矩阵，你想把所有正值换成 2、所有负值换成 −2，用 `np.where` 很容易：

```python
arr = np.random.randn(4, 4)
arr
arr > 0               # 布尔矩阵
np.where(arr > 0, 2, -2)   # 正→2，负→-2
```

**原文：** `You can combine scalars and arrays when using np.where. For example, you can replace all positive values in arr with the constant 2 like so:`
**翻译：** 用 `np.where` 时可以混合标量和数组。例如，把 `arr` 中所有正值替换成常数 2：

```python
np.where(arr > 0, 2, arr)   # 只把正值设为 2，其余保持原值
```

---

## 3.3.2 Mathematical and Statistical Methods：数学与统计方法

### 原文逐句翻译

**原文：** `A set of mathematical functions that compute statistics about an entire array or about the data along an axis are accessible as methods of the array class. You can use aggregations (often called reductions) like sum, mean, and std (standard deviation) either by calling the array instance method or using the top-level NumPy function. Here we generate some normally distributed random data and compute some aggregate statistics:`
**翻译：** 一组计算整个数组或沿某轴数据统计量的数学函数，可作为数组类的方法使用。你可以使用聚合（aggregation，常叫 reduction 归约）函数，如 `sum`、`mean`、`std`（标准差），既可以调用数组实例方法，也可以用顶层 NumPy 函数。这里生成一些正态分布的随机数据并计算聚合统计量：

```python
arr = np.random.randn(5, 4)
arr
arr.mean()      # 数组方法：整体均值
np.mean(arr)    # 顶层函数：结果相同
arr.sum()       # 整体求和
```

**原文：** `Functions like mean and sum take an optional axis argument that computes the statistic over the given axis, resulting in an array with one fewer dimension:`
**翻译：** 像 `mean`、`sum` 这样的函数接收可选的 `axis` 参数，在指定轴上计算统计量，结果是一个少一维的数组：

```python
arr
arr.sum(axis=0)   # 沿轴 0（跨行）求和 → 每列的和
arr.mean(axis=1)  # 沿轴 1（跨列）求均值 → 每行的均值
```

**原文：** `Here, arr.mean(axis=1) means "compute mean across the columns" where arr.sum(axis=0) means "compute sum down the rows."`
**翻译：** 这里 `arr.mean(axis=1)` 表示"跨列计算均值"（即每一行的均值），`arr.sum(axis=0)` 表示"沿行向下求和"（即每一列的和）。

**原文：** `Axes are defined for arrays with more than one dimension. A 2-dimensional array has two corresponding axes: the first running vertically downwards across rows (axis 0), and the second running horizontally across columns (axis 1). Many operation can take place along one of these axes. For example, we can sum each row of an array, in which case we operate along columns, or axis 1:`
**翻译：** 轴只在多维数组中定义。二维数组有两个对应的轴：第一个沿行垂直向下（轴 0），第二个沿列水平方向（轴 1）。很多运算可以沿其中一个轴进行。例如，我们可以对数组的每一行求和，此时是沿列（轴 1）操作：

```python
x = np.arange(12).reshape((3, 4))
x
x.sum(axis=0)   # 沿轴 0：每列的和 → 长度 4
x.sum(axis=1)   # 沿轴 1：每行的和 → 长度 3
```
<font color="#ff0000">**记忆：`axis=0` 是"跨行"（结果按列数）；`axis=1` 是"跨列"（结果按行数）。"</font>

**原文：** `Other methods like cumsum and cumprod do not aggregate, instead producing an array of the intermediate results:`
**翻译：** 其他方法如 `cumsum`、`cumprod` 不做聚合，而是产生一个包含**中间结果**的数组：

```python
arr = np.array([0, 1, 2, 3, 4, 5, 6, 7])
arr.cumsum()   # [ 0  1  3  6 10 15 21 28]  累积和
```

**原文：** `In multidimensional arrays, accumulation functions like cumsum return an array of the same size, but with the partial aggregates computed along the indicated axis according to each lower dimensional slice:`
**翻译：** 在多维数组中，像 `cumsum` 这样的累积函数返回同样大小的数组，但按指定的轴对每个低维切片计算部分累积：

```python
arr = np.array([[0, 1, 2], [3, 4, 5], [6, 7, 8]])
arr
arr.cumsum(axis=0)   # 沿轴 0 累积
arr.cumprod(axis=1)  # 沿轴 1 累积乘积
```

**原文：** `See Table 3-4 for a full listing of basic array statistical method.`
**翻译：** 基本数组统计方法的完整列表见表 3-4。

**课件配图（Table 3.4：Basic array statistical methods）文字详述：**
> 该表列出常用统计方法：`sum`（求和）、`mean`（均值）、`std`（标准差）、`var`（方差）、`min`/`max`（最小/最大值）、`argmin`/`argmax`（最小/最大值的索引）、`cumsum`（累积和）、`cumprod`（累积乘积）。多数方法都可接收 `axis` 参数沿指定轴计算。

---

## 3.3.3 Sorting：排序

### 原文逐句翻译

**原文：** `Like Python's built-in list type, NumPy arrays can be sorted in-place with the sort method:`
**翻译：** 和 Python 内置列表类型一样，NumPy 数组可以用 `sort` 方法**就地排序**：

```python
arr = np.random.randn(6)
arr
arr.sort()   # 就地排序
arr
```

**原文：** `You can sort each one-dimensional section of values in a multidimensional array inplace along an axis by passing the axis number to sort:`
**翻译：** 通过把轴编号传给 `sort`，可以沿某个轴对多维数组中每个一维段的值就地排序：

```python
arr = np.random.randn(5, 3)
arr
arr.sort(axis=1)   # 沿轴 1（每行内部）排序
arr
```

**原文：** `The top-level method np.sort returns a sorted copy of an array instead of modifying the array in-place. A quick-and-dirty way to compute the quantiles of an array is to sort it and select the value at a particular rank:`
**翻译：** 顶层方法 `np.sort` 返回数组的**排序副本**，而不是就地修改数组。计算数组分位数的一种快速粗略方法是：先排序，再选取特定排名的位置的值：

```python
large_arr = np.random.randn(1000)
large_arr.sort()
large_arr[int(0.05 * len(large_arr))]   # 5% 分位数（第 5 百分位）
```
<font color="#ff0000">**`arr.sort()` 就地排序（改原数组）；`np.sort(arr)` 返回排序副本（不改原数组）。**</font>

---

## 第三章知识清单（自查用）

- [ ] NumPy 快的三大原因：连续内存 + C 算法 + 无 Python 循环
- [ ] ndarray：同质数据、`shape`（各维大小）、`dtype`（元素类型）、`ndim`（维数）
- [ ] 创建：`np.array`、`zeros`/`ones`/`empty`/`full`/`eye`/`arange`；`empty` 不保证全 0
- [ ] dtype 命名：float64 = float + 64 位；`astype` 显式转换，浮点转整数是**截断**
- [ ] 数组算术：逐元素（向量化）；标量广播；比较返回布尔数组
- [ ] **切片是视图**：改视图改原数组，副本要 `.copy()`
- [ ] 多维索引：`arr2d[行, 列]`；省略后维取低维数组；`arr3d[1,0]` 等价两步索引
- [ ] 切片：多维沿轴 0 切片；混合整数索引降维；`:` 取整轴
- [ ] 转置换轴：`.T`、`transpose((轴序))`、`swapaxes(a,b)` 都返回视图
- [ ] ufunc：一元（sqrt/exp）与二元（maximum/add）；`modf` 返回小数+整数；`out` 参数就地运算
- [ ] 向量化：meshgrid 生成网格；`sqrt(xs**2+ys**2)` 整块计算；matplotlib imshow 可视化
- [ ] `np.where(条件, 值1, 值2)`：三元表达式的向量化；二三参数可标量
- [ ] 统计：`mean`/`sum`/`std`；`axis=0` 跨行、`axis=1` 跨列；`cumsum`/`cumprod` 累积
- [ ] 排序：`arr.sort()` 就地、`np.sort()` 副本、`sort(axis=1)` 沿轴；分位数 = 排序后取排名位
<!-- REL:START -->

> [!tip] 🔗 相关笔记
> - **上一章**：[[2 Python 第二章 逐句精讲（内置数据结构）|Ch2 内置数据结构]]
> - **对比理解**：[[2 Python 第二章 逐句精讲（内置数据结构）#2.1.2.6 Slicing：切片|列表切片（副本）]] vs [[3 Python 第三章 逐句精讲（NumPy基础）#3.1.3 Basic Indexing and Slicing：基础索引与切片|NumPy 切片（视图）]]
> - **本章重点**：[[3 Python 第三章 逐句精讲（NumPy基础）#3.1 The NumPy ndarray：多维数组对象|ndarray]] · [[3 Python 第三章 逐句精讲（NumPy基础）#3.2 Universal Functions：通用函数（ufunc）|ufunc]] · [[3 Python 第三章 逐句精讲（NumPy基础）#3.3 Array-Oriented Programming with Arrays：面向数组的编程|向量化]]
<!-- REL:END -->
