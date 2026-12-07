# Python 第一章 逐句精讲：Python 基础 · 函数 · 逻辑 · 循环
<!-- NAV:START -->
> [!info] 🗺️ MCST1023 · Python 数据科学编程 知识库导航
> **学习路线**：[[0 jupyter使用注意事项|① Jupyter 使用]] → [[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）|② Ch1 基础·函数·逻辑·循环]] → [[1.1 作业1|③ Ch1 作业1]] → [[2 Python 第二章 逐句精讲（内置数据结构）|④ Ch2 内置数据结构]] → [[2.1  作业2|⑤ Ch2 作业2]] → [[3 Python 第三章 逐句精讲（NumPy基础）|⑥ Ch3 NumPy 基础]]
> **📍 当前**：② Ch1 基础·函数·逻辑·循环 ｜ **⬅️ 上一篇**：[[0 jupyter使用注意事项|① Jupyter 使用]] ｜ **➡️ 下一篇**：[[1.1 作业1|③ Ch1 作业1]]
<!-- NAV:END -->

> **资料来源**（逐句对照原始 Notebook，覆盖全部知识点）
> 1. `Lecture Chapter 1 - Python 01.ipynb` —— Python Basics（Python 基础）
> 2. `Lecture Chapter 1 - Python 02.ipynb` —— Logic and Repetition（逻辑与重复）
>
> **笔记说明**
> - 每一处英文课件原文都给出「原文 + 逐句中文翻译」，再配通俗讲解与可运行代码。
> - 代码块保留课件写法；输出按 Notebook 实际运行结果给出。
> - 标 `<font color="#ff0000">红色</font>` 的是易错点和必须记住的结论。
> - 本文件为新整理的逐句精讲版，与目录下原有的课堂笔记互为补充，不改动原文件。

---

## 学习路线（本文件覆盖的源文件知识点）

| 源文件 | 主题 | 本文件章节 |
|---|---|---|
| [[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）.md#第一部分：Python 01 —— Python Basics（Python 基础）\|Python 01]] | Python Basics（基础、算术、变量、字符串） | 第一部分 第 1–20 节 |
| [[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）.md#第二部分：Python 02 —— Logic and Repetition（逻辑与重复）\|Python 02]] | Logic and Repetition（函数、逻辑、条件、循环） | 第二部分 第 21–33 节 |

---

# 第一部分：Python 01 —— Python Basics（Python 基础）

## 1. 课程目录（Contents）

**课件原文：**
> # Python Basics
> ## Contents:
> - Hello World
> - Arithmetic
> - Variables
> - Strings
> - Logic

**逐句翻译：**
- **Python Basics** —— Python 基础。
- **Contents** —— 目录。
- **Hello World** —— 你好，世界（第一个程序）。
- **Arithmetic** —— 算术运算。
- **Variables** —— 变量。
- **Strings** —— 字符串。
- **Logic** —— 逻辑。

这一份课件带你从零认识 Python：先学会输出文字、做算术，再学会用变量保存数据、用字符串处理文本。第二份课件（Python 02）接着讲逻辑判断和循环。

---

## 2. Hello World：你的第一个程序

### 原文逐句翻译

**原文：** `# Hello World / Your first program: Print!`
**翻译：** 你好世界 / 你的第一个程序：打印（Print）！

**原文：** `Python can handle strings of letters that are enclosed in quotation marks like: "Hello World" or 'Hello World'`
**翻译：** Python 能够处理用引号括起来的字符文本（字符串），比如：`"Hello World"` 或者 `'Hello World'`。

**原文：** `One of the simplest programs is print, which works like the following:`
**翻译：** 最简单的程序之一是 `print`（打印），它的用法如下。

**原文：** `This is my own notes..`
**翻译：** 这是我自己的笔记。

### 代码逐行讲解

```python
print('Hello World!')
```
输出：
```
Hello World!
```
- `print()` 是输出指令，括号里放想显示的内容。
- `'Hello World!'` 是**字符串**（string），因为它被单引号包住。

```python
'Hello World!'      # 输出 'Hello World!'
'Hello World'       # 输出 'Hello World'
```
- 在 Notebook 里，单独写字符串会显示它的**表示形式**（带引号），这是交互环境的特性。

```python
print("Hello World!")       # 输出 Hello World!  —— 正确
print("'Hello World!'")     # 输出 'Hello World!' —— 把内部单引号也当文本
print(Hello World!)         # 报错 SyntaxError
```
<font color="#ff0000">**最后一行报错原因：文字没有放进引号，Python 把 `Hello` 当成变量名，中间的空格又不符合语法，所以报"invalid syntax"（也许你漏了逗号）。**</font>

**记忆：** 要输出普通文字，必须用单引号或双引号包起来；想让引号本身显示，就用另一种引号包住它。

### 小练习
写一行代码，让屏幕显示 `I am learning Python.`
```python
print("I am learning Python.")
```

---

## 3. Arithmetic：算术运算

### 原文逐句翻译

**原文：** `Python can also handle numbers, and basic arithmetic using the following functions.`
**翻译：** Python 也能处理数字，并且用下面这些运算符完成基本算术。

| 符号 Symbol | 执行的任务 Task Performed | 中文含义 | 示例 |
|---|---|---|---|
| `+` | Addition | 加法 | `3+3=6` |
| `-` | Subtraction | 减法 | `3-2=1` |
| `/` | division | 除法 | `8/2=4.0` |
| `%` | modulo | 取余数（求模） | `9%4=1` |
| `*` | multiplication | 乘法 | `3*5=15` |
| `//` | floor division | 地板除（向下取整） | `9//4=2` |
| `**` | to the power of | 幂运算 | `2**3=8` |

### 代码逐行讲解

```python
print(3)      # 3
print(3*5)    # 15
print(3+3)    # 6
print(3-2)    # 1
print(8/2)    # 4.0
```
注意 `8/2` 得到 `4.0` 而不是 `4`：在 Python 3 里，`/` 永远返回浮点数（float）。

```python
3        # 3
3*5      # 15
3+3      # 6（Notebook 只显示最后一个表达式的结果）
```

### 括号与运算优先级

**原文：** `Parentheses work too! And they are used similarly to arithmetic rules.`
**翻译：** 括号也能用！它的用法和数学里的运算规则一样（先算括号里的）。

```python
print(2+3*4)     # 14  先乘后加：2+12
print((2+3)*4)   # 20  先算括号：5*4
```

### Quick Exercise 1：一年有多少秒？

**原文：** `How many seconds are there in a year? 365 days x 24 hours x 60 minutes x 60 seconds`
**翻译：** 一年有多少秒？365 天 × 24 小时 × 60 分钟 × 60 秒。

```python
365 * 24 * 60 * 60   # 31536000
```

---

## 4. Integers vs. Float：整数与浮点数

### 原文逐句翻译

**原文：** `Python allows you to work with both integers (int) and numbers containing decimals (float).`
**翻译：** Python 允许你同时使用整数（int）和带小数点的数（float，浮点数）。

**原文：** `Of course, every integer can be represented as a float, but there are some things you can do with integers that you cannot do with floats that mostly have to do with precision.`
**翻译：** 当然，每个整数都能表示成浮点数，但有些事只能用整数做、浮点数做不了，这主要和精度有关。

**原文：** `Python can tell automatically if a number is an int or a float, though you can override this as you see fit.`
**翻译：** Python 能自动判断一个数是 int 还是 float，不过你也可以按需要强制改变它。

### 代码逐行讲解

```python
print(type(10))          # <class 'int'>     整数
print(type(10.))         # <class 'float'>   带小数点就是浮点
print(10 / 3)            # 3.3333333333333335
print(10 % 3)            # 1                 取余数
print(float(10) / 3)     # 3.3333333333333335  强制把 10 变成浮点
print(13.0 / 3.5)        # 3.7142857142857144
print(13.0 // 3.5)       # 3.0   地板除，向下取整到最接近的整数
print(round(7.5))        # 8     round 把浮点四舍五入到整数
```

**知识点：**
- `type()` 查看数据类型。
- `10.` 末尾的点让它成为浮点。
- `//` 地板除：结果向下取整（`13.0//3.5 = 3.0`）。
- `round()` 四舍五入；注意 `round(7.5)=8`（Python 采用"银行家舍入"，7.5 这种正好一半的情况取偶数，8 是偶数）。

---

## 5. Integer arithmetic：整数运算

### 原文逐句翻译

**原文：** `Arithmetic with integers works the same way as normal arithmetic. When you divide one integer by another, you drop the remainder.`
**翻译：** 整数运算和普通算术一样。当你用一个整数除以另一个整数时，（在地板除下）余数会被丢掉。

**原文：** `To get the remainder, you can use the % (mod) operation. To get the exact result, however, you need another data type - you turn one of the integers into a float.`
**翻译：** 想得到余数，用 `%`（mod，求模）运算。想得到精确结果，你需要另一种数据类型——把其中一个整数转成浮点数。

**原文：** `In general, if you perform an arithmetic operation with one integer and one float, Python 3 will turn both numbers into floats before performing the operation.`
**翻译：** 一般来说，如果用一个整数和一个浮点数做运算，Python 3 会先把两个数都变成浮点数再计算。

### 代码逐行讲解

```python
print(9/3)    # 3.0    Python 3 的 / 结果是浮点
print(9/4)    # 2.25   精确结果
print(9%4)    # 1      余数
```

<font color="#ff0000">**易错点：Python 2 里 `9/2=4`（整数相除取整），Python 3 里 `9/2=4.5`。本课程用 Python 3。**</font>

### Quick Exercise 2：求余数

**原文：** `Find the remainder of x in 11x + -2 = 100 + 2x.`
**翻译：** 求方程 11x − 2 = 100 + 2x 中 x 的余数（即解出 x 后看它的余数）。

```python
# 11x - 2 = 100 + 2x  →  9x = 102  →  x = 102/9
102 / 9      # 11.333333333333334
102 % 9      # 3  （余数）
```

---

## 6. Float arithmetic：浮点数运算

**原文：** `# Examples:`
**翻译：** 示例：

```python
print(5.5 + 2.2)   # 7.7
print(5.5 - 2.2)   # 3.3
```

```python
print(5.5 * 2.2)   # 12.100000000000001
```
**原文注释逐句翻译：**
> `Note that the output is in the very nature of binary floating-point: this is not a bug in Python, and it is not a bug in your code either. You'll see the same kind of thing in all languages that support your hardware's floating-point arithmetic...`
> 注意，这个输出是二进制浮点数的本质特性：这不是 Python 的 bug，也不是你代码的 bug。在所有支持硬件浮点运算的语言里你都会看到类似现象（只是有些语言默认不显示这个差异）。

<font color="#ff0000">**核心结论：计算机用二进制存小数，`5.5*2.2` 得不到精确的 12.1，这是所有编程语言共有的现象，不是错误。**</font>

```python
# We can format the answer according to the significant numbers that we want
print(format(5.5 * 2.2, '.2f'))   # 12.10
```
**翻译：** 我们可以按想要的有效位数来格式化答案。`.2f` 表示保留 2 位小数。

```python
print(5.5 / 2.2)    # 2.5
print(5.5 // 2.2)   # 2.0   地板除
print(5.5 ** 2.2)   # 42.540042248725975  幂运算
print(5.5 < 2.2)    # False 比较运算
print(5.5 != 2.2)   # True  != 表示不等于
```

---

## 7. Variables：变量

### 原文逐句翻译

**原文：** `A name that is used to denote something or a value is called a variable. This is how a computer stores data, by assigning it to a variable!`
**翻译：** 用来表示某个东西或某个值的名字叫做**变量**。计算机就是这样保存数据的——把数据赋值给一个变量。

**原文：** `In python, variables can be declared and values can be assigned to it as follows:`
**翻译：** 在 Python 里，变量可以这样声明并赋值：

### 代码逐行讲解

```python
b = -10
c = 2.7
print(b)          # -10
print(c)          # 2.7
print(b + c)      # -7.3
print(type(b))    # <class 'int'>
print(type(c))    # <class 'float'>
```
- `=` 是**赋值**，把右边的值交给左边的名字。

```python
# Note how changing the type to an int rounds down
b = float(b)   # -10.0   int → float
c = int(c)     # 2       float → int，直接截断小数（不是四舍五入！）
```
**原文注释翻译：** 注意把类型改成 int 时是怎样向下取整的。

**原文：** `Multiple variables can be assigned with the same value.`（多个变量可以被赋相同的值。）
```python
x = y = 1
print(x, y)   # (1, 1)
```

### id()：对象的"身份证号"

```python
id(x)
```
**原文注释逐句翻译：**
> `Return the "identity" of an object (This is the address of the object in memory)` —— 返回对象的"身份"（也就是对象在内存中的地址）。
> `It is an integer which is guaranteed to be unique and constant for this object during its lifetime` —— 它是一个整数，在该对象的整个生命周期内保证唯一且不变。
> `Think of it as a IC number or employee id number for Python objects` —— 可以把它想成 Python 对象的身份证号或员工编号。
> `Do not use 'id' as your variable!` —— 不要把 `id` 当变量名用！

```python
id(x)   # 140709816279976
id(y)   # 140709816279976  与 id(x) 相同，说明 x、y 指向同一个对象
```
**原文注释翻译：** `Return the same number as id(x)` —— 返回与 id(x) 相同的数字；`Indicates that two objects with non-overlapping lifetimes may have the same id() value` —— 说明两个生命周期不重叠的对象可能有相同的 id 值。

### 多重赋值与交换变量

```python
# Multiple Assignment - What does this do?
x, y = 2, 3
x, y = y, x      # 交换：不用临时变量
print(x, y)      # (3, 2)
```
**翻译：** 多重赋值——这段代码做了什么？它把 x、y 的值互换了。在很多语言里要写 `tmp=a; a=b; b=tmp`，Python 一行就够。

### 变量命名规则（课件原文逐条翻译）

**原文：** `Follow the following variable naming rules:`（遵守下面的变量命名规则：）

1. `Variable names can only contain letters, numbers, and underscores. Variable names can start with a letter or an underscore, but not a number.` —— 变量名只能包含字母、数字和下划线；可以以字母或下划线开头，但不能以数字开头。
2. `Spaces are not allowed in variable names, so we use underscores instead of spaces. For example, use student_name instead of "student name".` —— 变量名里不能有空格，用下划线代替。比如用 `student_name` 而不是 `student name`。
3. `You cannot use Python keywords as variable names.` —— 不能用 Python 关键字当变量名。
4. `Variable names should be descriptive, without being too long. For example mc_wheels is better than just "wheels", and number_of_wheels_on_a_motorycle.` —— 变量名要有描述性但别太长。比如 `mc_wheels` 比 `wheels` 好，也比 `number_of_wheels_on_a_motorcycle` 好。
5. `Be careful about using the lowercase letter l and the uppercase letter O in places where they could be confused with the numbers 1 and 0.` —— 小心小写字母 `l` 和大写字母 `O`，它们容易和数字 `1`、`0` 混淆。

### Quick Exercise 3：变量会变化

**原文：** `Variables can vary! Guess the final value of guess_this_number of this code:`
**翻译：** 变量是会变的！猜猜这段代码里 `guess_this_number` 的最终值。

```python
guess_this_number = 17
guess_this_number = guess_this_number / 2     # 8.5
guess_this_number = guess_this_number - 5     # 3.5
guess_this_number                              # 3.5
```

### TIPS：Jupyter 小技巧

```python
%whos
```
**原文：** `Some Jupyter Magic on variables`（关于变量的 Jupyter 魔法命令。）
输出：列出当前所有变量的名称、类型、值：
```
Variable   Type     Data/Info
-----------------------------
b          float    -10.0
c          int      2
x          int      3
y          int      2
```
`%whos` 是 Jupyter 的魔法命令，用来查看当前命名空间里的变量。

---

## 8. Strings：字符串

### 原文逐句翻译

**原文：** `A string is a set of characters. Strings are used to store data that is text.`
**翻译：** 字符串是一组字符，用来保存**文本**数据。

**原文：** `In Python, Strings are abbreviated "str" and there are many built-in features that allow you to manipulate those strings.`
**翻译：** 在 Python 里，字符串缩写为 `str`，有很多内置功能可以操作字符串。

**原文：** `Strings can be enclosed by either double or single quotes, although single quotes are more common.`
**翻译：** 字符串可以用双引号或单引号括起来，不过单引号更常见。

### 哪些写法是有效字符串？

```python
print('hello')     # 正确
#print("hello')    # 错：引号不配对
#print('hello)     # 错：少了右引号
#print('hello")    # 错：引号不配对
#print "hello"     # 错：Python 3 必须加括号
#print hello       # 错：hello 没引号会被当变量
```

### 把变量放进输出

```python
name = 'Suhaila'
age = "48"
print('My name is', name, "and my age is ", age)
# My name is Suhaila and my age is  48
```
`print()` 可以接收多个参数，用逗号隔开，输出时自动用空格连接。

### ord()：字符对应的编码数值

**原文注释翻译：** `Given a string of length one, return an integer representing the Unicode code point of the character` —— 给定一个长度为 1 的字符串，返回该字符对应的 Unicode 码点（整数）。

```python
print(ord('A'))    # 65
print(ord('a'))    # 97
print(ord('€'))    # 8364
```
**知识点：** 大写 A(65) 比小写 a(97) 小；`ord()` 是 `chr()` 的逆运算。

### String Operations：字符串运算

**原文：**
> `s + t -- the concatenation of s and t`
> `n * s -- equivalent to adding s to itself n times`
**翻译：**
- `s + t` —— 把 s 和 t **拼接**（concatenation）起来。
- `n * s` —— 相当于把 s 重复 n 次相加。

```python
b = 'French'
print(b + 'Fries')   # FrenchFries  拼接（没有空格）
print(b, 'Fries')    # French Fries  print 用逗号，自动加空格
```

**字符串不能直接和数字拼接：**
```python
pi = 3.14
print('pi is approximately: ' + pi)
# TypeError: can only concatenate str (not "float") to str
```
**原文注释：** `why does this throw an error?`（为什么会报错？）
<font color="#ff0000">**原因：`+` 两边必须都是字符串；3.14 是 float，不能直接加。**</font>

```python
pi = '3.14'
print('pi is approximately: ' + pi)   # pi is approximately: 3.14  正确：转成字符串
```

```python
a = 'oleh '
print(a*2 + 'Malaysia b' + a)      # oleh oleh Malaysia boleh
print(a*2, 'Malaysia b', a)        # ('oleh oleh ', 'Malaysia b', 'oleh ')
```

---

## 9. Slices of String Indices：字符串索引与切片

### 原文逐句翻译

**原文：** `Characters in a string can be accessed using the standard [ ] syntax, and like Java and C++, Python uses zero-based indexing. This concept will extend much further than strings.`
**翻译：** 字符串里的字符可以用标准的 `[ ]` 语法访问。和 Java、C++ 一样，Python 使用**从 0 开始**的索引。这个概念的应用远不止字符串。

**原文：** `This is easiest to think about if you think of each letter as being in its own box.`
**翻译：** 把每个字母想象成住在自己的小格子里，最容易理解。

以 `hello` 为例（正文原文举例，虽然正文写 s，代码用 h）：
```
 h  e  l  l  o
 0  1  2  3  4      ← 正索引（从 0 开始）
-5 -4 -3 -2 -1      ← 负索引（从 -1 开始，最后一个字符）
```

**原文逐条翻译：**
- `s[1:4] is 'ell' -- chars starting at index 1 and extending up to but not including index 4` —— `s[1:4]` 是 `'ell'`：从索引 1 开始，直到但**不包含**索引 4。
- `s[1:] is 'ello' -- omitting either index defaults to the start or end of the string` —— `s[1:]` 是 `'ello'`：省略任一索引，默认取字符串的开头或结尾。
- `s[:] is 'Hello' -- omitting both always gives us a copy of the whole thing` —— `s[:]` 是整个字符串：两个都省略得到完整副本（这是复制字符串/列表这类序列的 Python 风格写法）。
- `s[1:100] is 'ello' -- an index that is too big is truncated down to the string length` —— `s[1:100]` 是 `'ello'`：太大的索引会被截断到字符串长度。
- `s[-1] is 'o' -- last char` —— `s[-1]` 是 `'o'`：最后一个字符。
- `s[-4] is 'e' -- 4th from the end` —— `s[-4]` 是 `'e'`：倒数第 4 个。
- `s[:-3] is 'He' -- going up to but not including the last 3 chars.` —— `s[:-3]` 是 `'He'`：直到但不包含最后 3 个字符。
- `s[-3:] is 'llo' -- starting with the 3rd char from the end and extending to the end.` —— `s[-3:]` 是 `'llo'`：从倒数第 3 个开始到结尾。

**原文语法：**
- `s[i] -- ith item of s, origin 0` —— `s[i]`：s 的第 i 项，从 0 开始。
- `s[i:j] -- slice of s from i to j` —— `s[i:j]`：从 i 到 j 的切片。
- `s[i:j:k] -- slice of s from i to j with step k` —— `s[i:j:k]`：从 i 到 j、步长为 k 的切片。

### 代码逐行讲解

```python
h = 'hello'
print(h[1:4])    # ell
print(h[1:])     # ello
print(h[:])      # hello
print(h[1:100])  # ello  超界自动截断
print(h[-1])     # o
print(h[-4])     # e
print(h[:-3])    # he
print(h[-3:])    # llo
```

```python
h[-1:-3]   # ''  空字符串：从 -1 开始往 -3 走，方向矛盾（步长默认 +1），取不到东西
```
<font color="#ff0000">**易错点：切片 `[起点:终点]` 默认步长为 +1，只能从左往右取。`h[-1:-3]` 起点在终点右边，所以得到空串。**</font>

```python
i, j, k = 1, 5, 2
z = 'Jupyter'      # J u p y t e r  → 索引 0 1 2 3 4 5 6
print(z[i])        # u       第 1 项
print(z[i:j])      # upyt    索引 1 到 4
print(z[i:j:k])    # uy      索引 1 到 4，步长 2
print(z[-7:-2:2])  # Jpt     从 -7 到 -3，步长 2
```

```python
a = 'text string here'
print(a[0])        # t
print(a[1:4])      # ext
```

### Quick Exercise 4

**原文：** `For which pairs will the result, for any string s, always be the same?`
**翻译：** 对任意字符串 s，下面哪几对的结果总是相同的？

```python
s = 'hello'
print(s[3], s[1+1+1])       # l l      相同（3 = 1+1+1）
print(s[0], (s+s)[0])        # h h      相同
print(s[0]+s[1], s[0+1])     # he e     不同
print(s[1], (s+'ed')[1])     # e e      相同
print(s[-1], (s+s)[-1])      # o o      相同
```

**原文：** `Which slices will return the string s exactly as it is?`
**翻译：** 哪些切片会原样返回字符串 s？

```python
g = 'world'
print(g[:])          # world   是
print(g + g[0:-1+1]) # worldworld  不是（除非只要前半）
print(g[0:])         # world   是
print(g[:-1])        # worl    不是
print(g[:3] + s[3:]) # wor + lo = worlo  不是
```

---

## 10. String Indices related methods：字符串索引相关方法

### 原文逐条翻译
- `len(s) -- length of string s` —— `len(s)`：字符串 s 的长度。
- `s.index(x) -- index of the first occurrence of x in string s` —— `s.index(x)`：x 在 s 中第一次出现的位置。
- `s.find('other') -- searches for the given other string (not a regular expression) within string s, and returns the first index where it begins or -1 if not found` —— `s.find('other')`：在 s 中查找给定子串（不是正则表达式），返回它开始的第一个位置；找不到返回 **-1**。

### 代码逐行讲解

```python
data_vs_info = "You can have data without information,but you cannot have information \
without data.~ Daniel Keys Moran,  science fiction writer"
```
**原文注释：** `Note what \ does.`（注意 `\` 的作用。）—— 反斜杠把长字符串接到下一行，不产生换行。

```python
print(data_vs_info)                       # 完整句子
print(len(data_vs_info))                  # 127   长度
print(data_vs_info.find('Daniel'))        # 85
print(data_vs_info.index('Daniel'))       # 85
```

```python
print(data_vs_info.find('Daniela'))   # -1   找不到，find 返回 -1
print(data_vs_info.index('Daniela'))  # ValueError: substring not found
```
<font color="#ff0000">**`find()` 与 `index()` 的关键区别：找不到时 `find()` 返回 `-1`，而 `index()` 直接报错 ValueError。**</font>

### 用切片按位置截取内容

```python
# Slice the name of the author（截取作者名字）
print(data_vs_info.find('Daniel'))          # 85
print(data_vs_info.index('Moran'))          # 97
print(data_vs_info[85:97+5])                # Daniel Keys Moran
```

```python
# Slice the profession（截取职业）
print(data_vs_info.index('science'))        # 105
print(data_vs_info.index('writer'))         # 121
print(data_vs_info[data_vs_info.index('science'):data_vs_info.index('writer')+6])
# science fiction writer
```

```python
# Slice the quote only（只截取名言部分）
print(data_vs_info[:data_vs_info.index('.')])
# You can have data without information,but you cannot have information without data
```

### Quick Exercise 5

**原文：** `Combine the find/index functions and string slicing to return: (1) Just the first part of the quote (2) Just the second part (3) Just the author's name.`
**翻译：** 结合 find/index 和字符串切片，返回：（1）名言前半句（2）后半句（3）作者名字。

```python
pythagoras = "There is geometry in the humming of the strings, there is music in the spacing of the spheres. -Pythagoras"
# 提示：先 find 出逗号和句点的位置，再用切片
```

**原文：** `Which of these will evaluate to -1?`（下面哪些结果是 -1？）
```python
"test".find("t")     # 0
"test".find("st")    # 2
"Test".find("te")    # -1  大小写敏感，T 与 t 不同
"west".find("test")  # -1
```

**原文：** `Which of these will always return the value zero for any given string s?`（对任意字符串 s，哪些总返回 0？）
```python
s.find(s[2:3])        # 2   子串在位置 2
s.find("s")           # -1  s 里没有字母 s（除非 s 含 s）
"s".find("s")         # 0   总是 0
s.find("")            # 0   空串总被认为是任何串的子串，返回 0
s.find(s+"!!!") + 1   # 0   找不到返回 -1，加 1 得 0
```

### TIPS：查帮助

```python
# How to look for help. Equivalent to looking at https://docs.python.org/3/library/string.html
help("str.find")
```
**翻译：** 怎样查帮助——等价于查看 Python 官方文档。`help()` 是内置帮助函数。

---

## 11. Common built-in methods：常见字符串内置方法

### 原文逐条翻译
- `min(s) -- smallest item of s` —— `min(s)`：s 中最小的元素（按 Unicode 码）。
- `max(s) -- largest item of s` —— `max(s)`：s 中最大的元素。
- `s.count(x) -- total number of occurrences of x in s` —— `s.count(x)`：x 在 s 中出现的总次数。
- `s.lower(), s.upper() -- returns the lowercase or uppercase version of the string` —— 返回字符串的小写/大写版本。
- `s.strip() -- returns a string with whitespace removed from the start and end` —— 返回去掉首尾空白的字符串。
- `s.isalpha()/s.isdigit()/s.isspace()... -- tests if all the string chars are in the various character classes` —— 测试字符串是否全部由字母/数字/空白组成。
- `s.startswith('other'), s.endswith('other') -- tests if the string starts or ends with the given other string` —— 测试字符串是否以给定子串开头/结尾。
- `s.replace('old', 'new') -- returns a string where all occurrences of 'old' have been replaced by 'new'` —— 返回把 old 全部替换成 new 的新字符串。
- `s.split('delim') -- returns a list of substrings separated by the given delimiter... 'aaa,bbb,ccc'.split(',') -> ['aaa','bbb','ccc']. As a convenient special case s.split() splits on all whitespace chars.` —— 按分隔符拆分成列表；不带参数的 `split()` 按所有空白字符拆分。
- `s.join(list) -- opposite of split(), joins the elements in the given list together using the string as the delimiter. e.g. '---'.join(['aaa','bbb','ccc']) -> aaa---bbb---ccc` —— `join()` 是 `split()` 的逆操作，用该字符串作分隔符把列表元素连接起来。

### 逐个看例子

```python
s = 'abcdefghijklMnoPqrstuvwxxxxyz'
print(min(s))        # M   大写 M 的码点比所有小写字母小
print(max(s))        # z
print(s.count('x'))  # 4
```

```python
s1 = '    abcdefghijklMnoPqrstuvw xxxxyz   '
print(s1.lower())    # 全转小写
print(s1.upper())    # 全转大写
print(s1.strip())    # abcdefghijklMnoPqrstuvw xxxxyz  去掉两端空格
print(s.isalpha())   # True   全为字母
print(s.isdigit())   # False
print(s.isspace())   # False
```

```python
s2 = 'Python is an interesting language!'
print(s2.startswith('Python'))  # True  大小写敏感
print(s2.endswith('an'))        # False  结尾是 '!'
print(s2.replace('Python', 'Java'))  # Java is an interesting language!
print(s2.replace('python', 'Java'))  # 原样  python 小写匹配不到
```

```python
print(s2.split('an'))
# ['Python is ', ' interesting l', 'guage!']   按 'an' 拆开
```

```python
s3, s4 = '1234', 'abc'
print(s4 + s3)          # abc1234
print(s4.join(s3))      # 1abc2abc3abc4  用 'abc' 把 '1234' 的各个字符连起来
print(s3.join(s4))      # a1234b1234c   用 '1234' 把 'abc' 的各个字符连起来
```
<font color="#ff0000">**`join()` 的写法容易记反：是「分隔符字符串.join(要连接的序列)」。**</font>

---

## 12. Format：格式化字符串

### 原文逐句翻译

**原文：** `The % operator takes a printf-type format string on the left (%d int, %s string, %f/%g floating point), and the matching values in a tuple on the right (a tuple is made of values separated by commas, typically grouped inside parenthesis)... more about tuples later.`
**翻译：** `%` 运算符左边是 printf 风格的格式字符串（`%d` 整数、`%s` 字符串、`%f/%g` 浮点数），右边是元组里对应的值（元组由逗号分隔的值组成，通常放在括号里）……元组后面会详细讲。

### 代码逐行讲解

```python
# % operator
print("We were going nearly %f km/hr. But there were %d %s going faster!" % (100.5, 4, "buses"))
# We were going nearly 100.500000 km/hr. But there were 4 buses going faster!
```
- `%f` → 100.5（默认 6 位小数）、`%d` → 4、`%s` → buses，顺序必须对应。

```python
print("We were going nearly %f km/hr. But there were %d %s going faster!" % (10, "buses", 46.9))
# TypeError: %d format: a real number is required, not str
```
<font color="#ff0000">**报错原因：占位符顺序是 `%f, %d, %s`，但给的值是 `10, "buses", 46.9`，第二个该给整数却给了字符串。**</font>

```python
# format method
"We were going nearly {} km/hr. But there were {} {} going faster!".format(130.5, 4, "cars")
# 'We were going nearly 130.5 km/hr. But there were 4 cars going faster!'
```
`{}` 是位置占位符，按顺序填入 `.format()` 的参数。

```python
"We were going nearly {} km/hr. But there were {} {} going faster!".format("cars", 130, 4)
# 'We were going nearly cars km/hr. But there were 130 4 going faster!'
```
<font color="#ff0000">**结论：`.format()` 填错顺序不会报错，但会得到语义混乱的句子——这就是它比 `%` "危险"的地方。**</font>

---

## 13. ord() 与 id() 复习（课件结尾）

```python
ord('a')   # 97
ord('h')   # 104
ord('z')   # 122
ord('Z')   # 90
```
小写 a→z 是 97→122 连续递增；大写 Z 是 90，比小写 a 小。

```python
x = y = 1
print(id(x), id(y))   # 两个相同的数字：x、y 指向同一个整数对象 1

y = 6
print(x)              # 1   改 y 不影响 x（整数不可变，y 只是重新绑定）

a = 1; b = 1
print(id(a), id(b))   # 相同：Python 对小整数做了缓存（驻留）
```
**整数驻留（interning）小知识：** Python 把 −5 到 256 的小整数缓存复用，所以 `1` 只有一份，`id(a)==id(b)`。

```python
b = 5
print(a)   # 1   a 仍然是 1
```
**核心结论：** 对不可变对象（int、float、str），赋值/重绑定不会改动原对象；多个名字可能指向同一个对象，改其中一个名字的绑定，不影响其他名字。

---

# 第二部分：Python 02 —— Logic and Repetition（逻辑与重复）

## 14. 单元导言

### 原文逐句翻译

**原文：** `In this unit, we'll first understand what procedures are and why you might want to use them. Then you'll start to write some procedures. Next, we'll learn about Python logic, or how to make comparisons. Finally, we'll go on to repetition, and how to repeat operations in Python using while and for loops.`
**翻译：** 在这一单元，我们先理解什么是过程（procedure）、为什么要用它；然后开始写一些过程；接着学习 Python 逻辑，也就是怎样做比较；最后学习重复（repetition），即如何用 `while` 循环和 `for` 循环重复执行操作。

- `Procedural Abstraction` —— 过程抽象。
- `Computer Logic` —— 计算机逻辑。
- `Repetition` —— 重复（循环）。

---

## 15. Procedural Abstraction：过程抽象

### 原文逐句翻译

**原文：** `What is a procedure? Why might you want to abstract it?`
**翻译：** 什么是过程（procedure）？为什么要把它抽象出来？

**原文：** `We use procedures because we want to stop us from doing tedious work. Anything we might want to do again and again we will want to 'abstract'.`
**翻译：** 我们使用过程，是为了避免做重复繁琐的工作。任何我们想反复做的事情，都值得把它"抽象"出来。

**通俗理解：** "抽象"就是把一段反复用的代码打包成一个名字，以后只要叫这个名字就能执行整段代码——这就是函数。

---

## 16. Functions：函数

### 原文逐句翻译

**原文：** `A function is a block of organized, reusable code that is used to perform a single, related action. For example, we can use the same procedure to multiply two numbers, whatever they are. We then specify the numbers being multiplied as arguments of the function. Many functions return a value which you can then use; they can also print something out immediately.`
**翻译：** 函数是一段有组织、可复用的代码块，用来完成一个单一的、相关的动作。比如，我们可以用同一个过程把任意两个数相乘，然后把要相乘的数作为函数的**参数**（arguments）传进去。很多函数会返回一个值供你使用；它们也可以直接打印出一些内容。

### 函数语法（原文）

```python
# def means define the function（def 表示定义函数）
def functionname(parameters):   # colon represents function start（冒号表示函数开始）
    # the body of function must be indented（函数体必须缩进）
    "This is the doctring of functionname. It is good practice to put a description of what your function does here."
    block_of_code
    return [expression]
```
- 文档字符串（docstring）：函数开头的多行说明，可以用 `functionname.__doc__` 查看。

```python
print(functionname.__doc__)   # 打印函数的文档字符串
```

### void 函数（不返回值）

```python
# void: does not return（void：不返回）
def myPrinter(text):
    print(text)

myPrinter(234)                 # 直接传数字，不用引号
myPrinter("This is python class")   # 传字符串要加引号
```
**知识点：** 没有 `return` 的函数只是执行动作（打印），调用后得到 `None`。

### 有返回值的函数

```python
# has return（有返回）
def multiplyer(i, j):   # 函数没声明类型，所以参数也可以是字符串
    return i*j

print(multiplyer('hello', 3))   # hellohellohello  字符串 * 整数 = 重复
print(multiplyer(4, 3))         # 12
print(multiplyer(4, 3) + 1)     # 13  返回值可以参与运算
```

```python
multiplyer(23, 24, 5)   # 报错：参数个数不对（只需 2 个，给了 3 个）
```

```python
def multiplyer(i, j):
    return i*j

b = multiplyer(2, 4)
print(b)      # 8   把返回值存进变量
```

### 默认参数

```python
def print_info(name, age=35, height=150, weight=60):
    # name 是必填（MUST specify）；age、height、weight 如果不提供就用默认值
    "This prints a passed info into this function"
    print(("Name: ", name))
    print(("Age: ", age))
    print(("Height: ", height))
    print(("Weight: ", weight))
    print()

print_info(22, 'Hafiz', 65, 145)
```
**原文注释翻译：** `name is mandatory (MUST specify), age, height and weight will take default values if not specified by the input` —— name 是必填项，age、height、weight 若输入不提供就取默认值。

<font color="#ff0000">**易错点：课件里的调用 `print_info(22,'Hafiz',65,145)` 把数字传给了 name、字符串传给了 age，位置对不上。按顺序传参时，第一个值必须是名字字符串，如 `print_info('Hafiz', 22, 150, 65)`；或用关键字参数 `print_info(age=22, name='Hafiz', weight=65, height=180)`。**</font>

### find_second：找出子串第二次出现的位置

**原文：** `Define a procedure that finds the index of the second instance of a string in a larger string.`
**翻译：** 定义一个过程，找出某个字符串在较长字符串中第二次出现的位置。

```python
def find_second(findin, whattofind):
    first_index = findin.find(whattofind)                     # 第一次出现的位置
    print(first_index)
    second_index = findin.find(whattofind, first_index+1)     # 从第一次之后一位开始找
    return second_index

find_second('dance, dance, dance everyday', 'dance')          # 7
find_second('learning about data, surprisingly, requires a lot of data', 'data')
```
**知识点：** `find(sub, start)` 的第二个参数指定从哪个位置开始找，这是找"第二次出现"的关键。

---

## 17. Python Logic：Python 逻辑

### 原文逐句翻译

**原文：** `Can a computer think? How does a computer think differently from how we do? We've seen how computers can represent abstract concepts. One of those abstract concepts is logic. We've developed programs that can use logic.`
**翻译：** 计算机能"思考"吗？它的思考方式和我们有什么不同？我们已经看到计算机能表示抽象概念，其中一个抽象概念就是**逻辑**。我们已经编写出能使用逻辑的程序。

**原文：** `A boolean expression is an expression that is either true or false. The following examples use the operator ==, which compares two operands and produces True if they are equal and False otherwise.`
**翻译：** **布尔表达式**是结果要么为真（True）要么为假（False）的表达式。下面的例子用 `==` 运算符，它比较两个操作数：相等得 True，否则 False。

**原文：** `There are three logical operators: and, or, and not. The semantics (meaning) of these operators is similar to their meaning in English.`
**翻译：** 有三个逻辑运算符：`and`、`or`、`not`。它们的语义（含义）和英语里的意思类似。

### String logic：字符串/对象逻辑运算（原文逐条翻译）
- `is -- object identity` —— `is`：对象身份相同（是不是同一个对象）。
- `is not -- negated object identity` —— `is not`：对象身份不同。
- `x in s -- True if an item of s is equal to x, else False` —— `x in s`：若 s 中有元素等于 x 则 True，否则 False。
- `x not in s -- False if an item of s is equal to x, else True` —— `x not in s`：`in` 的取反。
- `x or y -- if x is false, then y, else x` —— `x or y`：若 x 为假取 y，否则取 x。
- `x and y -- if x is false, then x, else y` —— `x and y`：若 x 为假取 x，否则取 y。
- `not x -- if x is false, then True, else False` —— `not x`：取反。

### Arithmetic logic：算术比较运算（原文逐条翻译）
- `> Strictly larger than` —— 严格大于。
- `< Strictly less than` —— 严格小于。
- `== Is the identity of` —— 等于（判断值相等）。
- `>= Greater than or equal to` —— 大于等于。
- `<= Less than or equal to` —— 小于等于。
- `!= Is not the identity of` —— 不等于。

### 代码逐行讲解

```python
s = "my string"; s2 = "my string"
'my' in s          # True    子串判断
'mys' in s         # False
'my' not in s      # False
not 'my' in s      # False   与上一行等价（doing the negation，取反）
```

```python
a = True; b = False   # 首字母必须大写（Capital (T) and (F)）
a or b                # True
not (a and b)         # True   与 a or b 在此例结果相同
```

```python
print(5 > 2)               # True
print(2 > 5)               # False
print(2 == 2)              # True
print(2 == 3)              # False
print(5 > 2 or 1 > 2)      # True
print(5 > 2 and 2 > 2)     # False
print('s' in 'datascience')# True
print('x' in 'datascience')# False
```

**原文提问：** `Why is == equals, not = ?`（为什么判断相等用 `==` 而不是 `=`？）
<font color="#ff0000">**答案：`=` 是赋值（把右边交给左边），`==` 是比较（判断两边是否相等）。**</font>

---

## 18. Conditional Execution：条件执行

### 原文逐句翻译

**原文：** `Python does not use { } to enclose blocks of code for if/loops/function etc. like C. Instead, Python uses the colon (:) and indentation/whitespace to group statements.`
**翻译：** Python 不像 C 那样用 `{ }` 包住 if / 循环 / 函数等代码块，而是用**冒号 `:` 和缩进（空白）**来组织语句。

**原文：** `In order to write useful programs, we almost always need the ability to check conditions and change the behavior of the program accordingly. Conditional statements give us this ability. The simplest form is the if statement:`
**翻译：** 为了写出有用的程序，我们几乎总需要检查条件并据此改变程序行为。条件语句提供了这种能力。最简单的形式是 `if` 语句。

```python
if x > 0:
    print('x is positive')   # 课件原文用 print 'x is positive'（Python 2 写法），Python 3 要加括号
```
**原文：** `The boolean expression after the if statement is called the condition. We end the if statement with a colon character (:) and the line(s) after the if statement are indented. If the logical condition is true, then the indented statement gets executed. If the logical condition is false, the indented statement is skipped.`
**翻译：** `if` 后面的布尔表达式叫**条件**。if 语句以冒号结尾，后面的语句要缩进。条件为真则执行缩进的语句，为假则跳过。

### Alternative execution：二选一

**原文：** `A second form of the if statement is alternative execution, in which there are two possibilities and the condition determines which one gets executed.`
**翻译：** if 的第二种形式是"二选一"，有两种可能，由条件决定执行哪一个。

```python
if x % 2 == 0:
    print('x is even')    # 偶数
else:
    print('x is odd')     # 奇数
```
**原文：** `Since the condition must be true or false, exactly one of the alternatives will be executed. The alternatives are called branches, because they are branches in the flow of execution.`
**翻译：** 因为条件非真即假，两个分支中恰好执行一个。这些选项叫**分支（branches）**，因为它们是执行流程中的分叉。

### Chained conditionals：多分支链

**原文：** `Sometimes there are more than two possibilities and we need more than two branches. One way to express a computation like that is a chained conditional:`
**翻译：** 有时可能性超过两种，需要两个以上的分支。表达这种计算的一种方法是链式条件：

```python
if x < y:
    print('x is less than y')
elif x > y:
    print('x is greater than y')
else:
    print('x and y are equal')
```
**原文：** `elif is an abbreviation of "else if". Again, exactly one branch will be executed. There is no limit on the number of elif statements. If there is an else clause, it has to be at the end, but there doesn't have to be one.`
**翻译：** `elif` 是 "else if" 的缩写。同样只执行一个分支。`elif` 数量不限；如果有 `else`，它必须放在最后，但不是必须有。

### 代码逐行讲解

```python
if False:
    print("block of code 1")
elif True:
    print("block of code 2")   # 执行这个
else:
    print("block of code 3")
```

```python
speed = 95
mood = 'terrible'
if speed >= 80:
    print('License and registration please')
    if mood == 'terrible' or speed >= 100:
        print('You have the right to remain silent.')     # 嵌套 if：执行这个
    elif mood == 'bad' or speed >= 90:
        print("I'm going to have to write you a ticket.")
    else:
        print("Let's try to keep it under 80 ok?")
else:
    print("You're a slow driver")
```
**知识点：** if 里可以再套 if（**嵌套条件**），内层缩进更深。

```python
string = 'Good bye'      # 换成 'Hi there' 会是 True 的例子
result = string.find('ere')   # -1  没找到
print(result)
if result != -1:
    print('Success!')
else:
    print('Not found!')  # 执行这个
```
**知识点：** 用 `find()` 判断子串是否存在：结果 `!= -1` 表示找到。

### Quick Exercise 1：starts_with_B

**原文：** `Define a function starts_with_B that takes a string as input and returns True if the string starts with B, False otherwise`
**翻译：** 定义函数 `starts_with_B`，输入一个字符串，若以 B 开头返回 True，否则 False。

```python
def starts_with_B(inp):
    return inp.startswith('B')

starts_with_B('Boyce')        # True
starts_with_B('Joyce')        # False
starts_with_B('Boyce Joyce')  # True
starts_with_B('Joyce Boyce')  # False
```

### Quick Exercise 2：bigger(a, b)

**原文：** `Define a function bigger(a,b) that takes two numbers a and b as input and returns True if and only if a is bigger than b.`
**翻译：** 定义函数 `bigger(a,b)`，输入两个数，当且仅当 a 大于 b 时返回 True。

```python
def bigger(a, b):
    return a > b

bigger(4, 3)          # True
bigger(1, 2)          # False
bigger(1, 2) == False # True
bigger(2.1, 1)        # True
```

### Quick Exercise 3：biggest(a, b, c)（嵌套 if）

**原文：** `Define a function biggest(a,b,c) that takes three numbers a,b and c as input and returns the biggest number.`
**翻译：** 定义函数 `biggest(a,b,c)`，输入三个数，返回最大的那个。

```python
def biggest(a, b, c):
    if a >= b and a >= c:
        return a
    elif b >= a and b >= c:
        return b
    else:
        return c

biggest(1, 2, 3)   # 3
biggest(4, 3, 1)   # 4
biggest(4, 8, 1)   # 8
```

---

## 19. Repetition / While：while 循环

### 原文逐句翻译

**原文：** `The while loop continues iterating until it's condition stops being true:`
**翻译：** `while` 循环会一直重复迭代，直到它的条件不再为真。

```python
i = 0
while i < 5:
    i = i + 1
    print(i)      # 1 2 3 4 5  先加再打印
```

```python
i = 0
while i < 5:
    print(i)      # 0 1 2 3 4  先打印再加
    i = i + 1
```
<font color="#ff0000">**区别：两行顺序不同，输出序列不同。第一组打印 1–5，第二组打印 0–4。**</font>

### 无限循环（不要运行！）

```python
# What happens here? Don't run it!
# i = 0
# while i != 11:
#     i = i+2
#     print i
# the loop will never end because it will True always!!
# in case want to end the loop, go to Kernel > Interrupt
```
**原文逐句翻译：** 这里会发生什么？不要运行！循环永远不会结束，因为条件永远为真！（i 从 0 每次加 2：0,2,4,6,8,10,12…永远跳不过 11。）如果想终止循环，去菜单 Kernel > Interrupt（中断）。

### 用 while 打印 3 次 Dance

```python
# A function that prints 'Dance' 3 times using the while loop
i = 0
while i < 3:
    print("Dance")
    i = i + 1
```

```python
while True:
    print('Dance')
    break        # break 立刻跳出循环，所以只打印一次
```

### my_sum：用 while 求和

**原文：** `Write a function my_sum that uses a while loop to sum all numbers from 0 to n`
**翻译：** 写函数 `my_sum`，用 while 循环求 0 到 n 的所有数之和。

```python
def my_sum(n):
    i = mysum = 0
    while i != n + 1:      # 从 0 累加到 n
        mysum = mysum + i
        i += 1
    return mysum

my_sum(2)   # 3  0+1+2
my_sum(5)   # 15 0+1+2+3+4+5
```

### continue 与 break

```python
i = 0
while True:
    i = i + 1
    if i % 2 == 0:
        continue        # 偶数跳过本次循环剩余部分
    else:
        print("exit")
    if i >= 10:
        break           # 到 10 就跳出循环
    print(i)
```
- `continue`：跳过本次循环剩下的语句，直接进入下一轮。
- `break`：立刻结束整个循环。

### factorial：阶乘

**原文：** `Define a function called factorial(n)`
**翻译：** 定义函数 factorial(n)（阶乘）。

```python
def factorial(n):
    i = 1
    result = 1
    while i < n + 1:
        result = result * i
        i += 1
    return result

factorial(3)   # 6   1*2*3
factorial(5)   # 120 1*2*3*4*5
```

```python
import math
math.factorial(5)              # 120   Python 内置阶乘函数
math.factorial(1) == factorial(1)   # True  自己写的和内置的结果一致
```

### Quick Exercise 4：莱布尼茨公式求 π

**原文：** `Write a program that computes 4 * Σ(k=1 to 10^6) (-1)^(k+1)/(2k-1). Above segment means 4 × (1 - 1/3 + 1/5 - 1/7 + 1/9 - 1/11 ...)`
**翻译：** 写程序计算 4 × (1 − 1/3 + 1/5 − 1/7 + 1/9 − 1/11 …)，这个级数收敛到 π。

```python
k = 1
result = 0
while k <= 10**6:
    result += (-1)**(k+1) / (2*k - 1)
    k += 1
print(result * 4)   # ≈ 3.14159...
```

---

## 20. Repetition / For：for 循环

### 原文逐句翻译

**原文：** `For iterating over a collection or an iterator`
**翻译：** `for` 用来遍历一个集合（collection）或迭代器（iterator）。

### 求和

```python
# write a for loop to sum all numbers for [3, 41, 12, 9, 74, 15]
def listsum(numList):
    theSum = 0
    for i in numList:
        theSum = theSum + i
    return theSum

listsum([3, 41, 12, 9, 74, 15])   # 154
```

### continue：跳过 None

```python
sequence = [1, 2, None, 4, None, 5]
total = 0
for value in sequence:
    if value is None:
        continue        # skipping the remainder of the block（跳过本块剩下的语句）
    total += value
total   # 12
```
**原文注释翻译：** `skipping the remainder of the block` —— 跳过当前循环块中剩下的语句。

### break：遇到 5 就停

```python
seq = [1, 2, 0, 4, 6, 5, 2, 1]
total_until_5 = 0
for value in seq:
    if value == 5:
        break           # exit the loop（退出循环）
    total_until_5 += value
total_until_5   # 13  1+2+0+4+6
```

### 用 for 数篮子里的水果

```python
# Use the for loop to count number of items in basket
basket = ['banana', 'apple', 'durian', 'orange', 'rambutan']
number = 0
for item in basket:
    number += 1
number   # 5
```

---

## 第一章知识清单（自查用）

- [ ] `print()` 输出；字符串要加引号；`print()` 多参数自动空格连接
- [ ] 算术运算符 `+ - / % * // **`；Python 3 的 `/` 返回 float
- [ ] 括号改变优先级
- [ ] `int` 与 `float`；`type()`；`float()`/`int()` 转换（int 截断小数）
- [ ] 浮点精度误差是二进制本质；`format(x,'.2f')` 控制小数位
- [ ] 变量赋值、多重赋值、交换变量、`id()`、整数驻留
- [ ] 变量命名 5 条规则；`%whos` 魔法命令
- [ ] 字符串：`ord()`、拼接 `+`、重复 `*`、不能和数字直接拼
- [ ] 索引切片 `[i] [i:j] [i:j:k]`、负索引、`[::-1]` 反转
- [ ] `len()` `find()`（找不到 -1）`index()`（找不到报错）
- [ ] 内置方法 `min max count lower upper strip isalpha isdigit isspace startswith endswith replace split join`
- [ ] 格式化 `%d %s %f` 与 `.format()`
- [ ] 函数：`def`、docstring、`return`、void 函数、默认参数、`find` 的起始位置参数
- [ ] 布尔表达式；`and or not`；`is/in/==/!=/>=/<=`；`==` 与 `=` 的区别
- [ ] 条件：`if/elif/else`、缩进、嵌套；`find()!=-1` 判断存在
- [ ] `while` 循环、无限循环、`break`/`continue`、阶乘、莱布尼茨公式
- [ ] `for` 循环遍历列表、求和、计数
<!-- REL:START -->

> [!tip] 🔗 相关笔记
> - **配套作业**：[[1.1 作业1|作业1 —— Python 基础]]
> - **前置工具**：[[0 jupyter使用注意事项|Jupyter Notebook 使用说明]]
> - **后续章节**：[[2 Python 第二章 逐句精讲（内置数据结构）|Ch2 内置数据结构]]
> - **本章重点**：[[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）#第一部分：Python 01 —— Python Basics（Python 基础）|Python 基础]] · [[1 Python 第一章 逐句精讲（Python基础·函数·逻辑·循环）#第二部分：Python 02 —— Logic and Repetition（逻辑与重复）|逻辑与重复]]
<!-- REL:END -->
