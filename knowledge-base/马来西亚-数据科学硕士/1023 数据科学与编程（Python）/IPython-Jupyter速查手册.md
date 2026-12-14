# IPython / Jupyter 全技巧速查手册

> 适用环境：Jupyter Notebook（经典版）、JupyterLab、IPython 终端
> 键位以**默认配置**为准，不同版本略有差异
> 整理日期：2026-12-14

---

## 目录

- [0. 先记住这四条](#0-先记住这四条)
- [1. 查看函数 / 方法 / 对象的信息](#1-查看函数--方法--对象的信息)
  - [1.1 问号家族](#11-问号家族)
  - [1.2 Shift + Tab 浮窗](#12-shift--tab-浮窗)
  - [1.3 通配符搜索](#13-通配符搜索)
  - [1.4 p 系列命令](#14-p-系列命令)
  - [1.5 其他内省手段](#15-其他内省手段)
- [2. 键盘快捷键](#2-键盘快捷键)
  - [2.1 两种模式](#21-两种模式)
  - [2.2 命令模式](#22-命令模式)
  - [2.3 编辑模式](#23-编辑模式)
  - [2.4 JupyterLab 特有](#24-jupyterlab-特有)
- [3. 魔术命令 Magic Commands](#3-魔术命令-magic-commands)
  - [3.0 三条说明书命令](#30-三条说明书命令)
  - [3.1 计时与性能](#31-计时与性能)
  - [3.2 变量与环境管理](#32-变量与环境管理)
  - [3.3 运行与存取代码](#33-运行与存取代码)
  - [3.4 文件系统](#34-文件系统)
  - [3.5 调试与报错](#35-调试与报错)
  - [3.6 配置与体验](#36-配置与体验)
  - [3.7 Shell 与包管理](#37-shell-与包管理)
  - [3.8 单元格魔术 %%](#38-单元格魔术-)
- [4. 历史与输出引用](#4-历史与输出引用)
- [5. 富输出与显示控制](#5-富输出与显示控制)
- [6. 实战工作流模板](#6-实战工作流模板)
- [7. 常用问题速查表](#7-常用问题速查表)
- [8. 附录：命令总索引](#8-附录命令总索引)

---

## 0. 先记住这四条

| 快捷键 / 命令 | 作用 | 什么时候用 |
|---|---|---|
| `H`（命令模式） | 打开**当前环境真实**的快捷键表 | 键位记不清 / 换版本了 |
| `%quickref` | 一页纸的所有魔术命令速查 | 想不起命令名 |
| `Shift + Tab` | 弹出函数签名与文档浮窗 | 光标停在 `func(` 里 |
| `obj??` | 看源码 | 想知道内部怎么实现的 |

其余内容都可以在需要时现场查，但这四条是「元技能」。

---

## 1. 查看函数 / 方法 / 对象的信息

IPython 最有价值的能力。比任何一个快捷键都重要。

### 1.1 问号家族

| 写法 | 得到什么 |
|---|---|
| `np.mean?` | 文档字符串 + 签名 + 定义所在的文件与行号 |
| `?np.mean` | 同上（问号放前面也行） |
| `np.mean??` | 额外给出**完整源码**（纯 Python 实现时） |
| `np.mean.__doc__` | 只取原始文档字符串 |
| `help(np.mean)` | 打开完整帮助页（pager），按 `q` 退出 |

```python
import numpy as np

np.mean?     # Signature: np.mean(a, axis=None, dtype=None, out=None, keepdims=...)
np.mean??    # 连实现一起看
```

> 注意：C 扩展（如 `np.dot`、`len`）只能看到文档，`??` 不会有源码，这是正常的。

### 1.2 Shift + Tab 浮窗

最顺手的路径，不用离开键盘、不用改代码：

1. 输入 `pd.read_csv(`，光标停在括号内
2. 按 `Shift + Tab` → 弹出签名
3. 连按几次 `Shift + Tab` → 逐级展开为完整文档
4. 在 JupyterLab 里浮窗右上角有展开按钮

同样适用于魔术命令：`%timeit` 后面直接 `Shift+Tab`。

### 1.3 通配符搜索

不知道名字只记得片段时用。`*` 可以匹配任意字符：

```python
np.*fft*?          # numpy 里所有名字含 fft 的对象
*pandas*           # 当前命名空间里所有含 pandas 的名字
%psearch np.*load* # 等价写法（注意 %psearch 与模式之间有空格）
```

### 1.4 p 系列命令

比 `?` 更精准，能单独取出某一类信息：

| 命令 | 只取什么 | 典型用途 |
|---|---|---|
| `%pdoc obj` | 文档字符串 | 只想看说明 |
| `%pdef obj` | **函数签名** | 快速看参数列表 |
| `%psource obj` | 源码 | 看实现 |
| `%pfile obj` | **文件路径** | 查某个库装在哪、是哪份源码 |
| `%pinfo obj` | 详情 | 约等于 `?` |
| `%pinfo2 obj` | 详情 + 源码 | 约等于 `??` |
| `%psearch pat` | 按模式搜名字 | 通配符查找 |

```python
%pdef pd.read_csv
# pandas.read_csv(filepath_or_buffer, *, sep=..., delimiter=None, header='infer', ...)

%pfile pd.read_csv
# D:\Anaconda3\Lib\site-packages\pandas\io\parsers\readers.py
```

`%pfile` 在排查"我改的到底是不是这个包"时特别好用。

### 1.5 其他内省手段

```python
dir(obj)                                    # 所有属性名
[x for x in dir(np) if "fft" in x]          # 过滤属性
type(obj), obj.__class__                    # 类型
obj.__dict__.keys()                         # 实例属性（自定义类）
import inspect; inspect.signature(f)        # 结构化签名
```

---

## 2. 键盘快捷键

### 2.1 两种模式

单元格有两种状态，键位完全不同：

| 模式 | 进入方式 | 边框颜色 | 按键作用于 |
|---|---|---|---|
| **命令模式** | 按 `Esc`（或 `Ctrl + M`） | 蓝色 | 整个单元格 |
| **编辑模式** | 按 `Enter` 或双击单元格 | 绿色 | 单元格内的文字 |

> 新手最常踩的坑：在编辑模式里按 `D` 只会打出字母 d，必须先 `Esc`。

### 2.2 命令模式

#### 单元格增删改

| 快捷键 | 作用 |
|---|---|
| `A` | 在上方插入新单元格（Above） |
| `B` | 在下方插入新单元格（Below） |
| `X` | 剪切单元格 |
| `C` | 复制单元格 |
| `V` | 粘贴到下方 |
| `Shift + V` | 粘贴到上方 |
| `D, D` | 删除单元格（连按两次 D） |
| `Z` | 撤销删除 |
| `Shift + M` | 合并选中单元格 |

#### 类型与运行

| 快捷键 | 作用 |
|---|---|
| `Y` | 转为 Code |
| `M` | 转为 Markdown |
| `R` | 转为 Raw |
| `1` ~ `6` | 设为一级 ~ 六级标题（Markdown 格） |
| `Shift + Enter` | **运行并跳到下一格**（最常用） |
| `Ctrl + Enter` | 运行并停留本格 |
| `Alt + Enter` | 运行并在下方插入新格 |

#### 导航与显示

| 快捷键 | 作用 |
|---|---|
| `↑` / `↓` 或 `K` / `J` | 上下移动选中 |
| `Shift + ↑/↓` 或 `Shift + K/J` | 扩展多选，批量操作 |
| `Space` / `Shift + Space` | 向下 / 向上翻页 |
| `L` / `Shift + L` | 切换当前行号 / 全部行号 |
| `O` / `Shift + O` | 折叠展开输出 / 切换输出滚动区 |
| `H` | **快捷键帮助** |
| `P` | 命令面板（经典版） |
| `F` | 查找替换（部分版本需 nbextensions） |

#### 内核与文件

| 快捷键 | 作用 |
|---|---|
| `I, I` | 中断内核（连按两次 I） |
| `0, 0` | 重启内核（连按两次 0） |
| `Ctrl + S` | 保存 |

### 2.3 编辑模式

| 快捷键 | 作用 |
|---|---|
| `Tab` | 补全（变量名、属性、**文件路径**、关键词） |
| `Shift + Tab` | 文档浮窗（见 1.2） |
| `Ctrl + ]` / `Ctrl + [` | 缩进 / 取消缩进整行 |
| `Ctrl + /` | 注释 / 取消注释整行（部分版本需确认生效） |
| `Ctrl + D` | 删除整行 |
| `Ctrl + Z` / `Ctrl + Shift + Z` | 撤销 / 重做 |
| `Ctrl + Shift + -`（减号） | 在光标处拆分单元格 |
| `Ctrl + A` | 全选 |
| `Ctrl + Home` / `Ctrl + End` | 跳到文本开头 / 结尾 |
| `Ctrl + M` | 回到命令模式（等价 `Esc`） |
| `Ctrl + Shift + P` | 命令面板（部分版本） |

### 2.4 JupyterLab 特有

| 快捷键 | 作用 |
|---|---|
| `Ctrl + Shift + C` | 打开命令面板（所有菜单功能都能搜索到） |
| `Ctrl + B` | 展开 / 收起左侧文件栏 |
| `Ctrl + Shift + F` | 全局全文搜索 |
| `Ctrl + Shift + E` | 文件浏览器 / 目录面板 |
| `Alt + 鼠标点击` | **多光标**同时编辑（批量改参数） |
| `Ctrl + Alt + ↑/↓` | 向上 / 向下增加光标 |

> 命令面板是 JupyterLab 的隐藏入口：几乎所有菜单项、插件功能都能在 `Ctrl + Shift + C` 里搜到，比记快捷键更实用。

---

## 3. 魔术命令 Magic Commands

两种形式：

- **行魔术** `%cmd`：只作用于当前行
- **单元格魔术** `%%cmd`：作用于整个单元格，必须写在第一行

### 3.0 三条说明书命令

```python
%quickref        # 所有常用命令的一页速查（建议存书签）
%magic           # 每个魔术命令的完整文档
%lsmagic         # 列出所有可用魔术命令
%timeit?         # 任何魔术命令后面加 ? 看它自己的用法
```

### 3.1 计时与性能

| 命令 | 用途 |
|---|---|
| `%time expr` | 跑一次并报告耗时（含一次性开销） |
| `%timeit expr` | **自动多次运行取最佳值**，比 `%time` 可靠得多 |
| `%%time` | 整格计时一次 |
| `%%timeit` | 整格多次计时 |
| `%timeit -n 100 -r 5 f()` | 跑 100 次、重复 5 轮 |
| `%prun f()` | 按**函数**统计耗时（cProfile） |
| `%prun -s cumtime f()` | 按累计时间排序 |
| `%lprun -f f f()` | **逐行**耗时（先 `%load_ext line_profiler`） |
| `%memit f()` | 内存峰值（需 `memory_profiler`） |
| `%mprun -f f f()` | 逐行内存（需 `memory_profiler`） |

```python
# 典型排查链条：先量化，再定位函数，最后定位到行
%timeit df.groupby("city").sum()
%prun -s cumtime model.fit(X, y)
%load_ext line_profiler
%lprun -f preprocess preprocess(df)
```

### 3.2 变量与环境管理

| 命令 | 用途 |
|---|---|
| `%who` | 列出所有变量名 |
| `%whos` | 列出变量名 + 类型 + 值（排查变量被覆盖神器） |
| `%who_ls` | 以 Python 列表返回变量名（可编程） |
| `%reset -f` | 清空全部变量（不重启内核，更快） |
| `%reset_selective -f pat` | 按正则删除变量 |
| `%xdel var` | 删除变量并清理引用 |
| `%env` | 查看所有环境变量 |
| `%env OMP_NUM_THREADS=4` | 设置环境变量 |
| `%store var` | **跨会话持久化**变量 |
| `%store -r var` | 从持久化存储读回 |
| `%store -d var` | 删除持久化项 |

> `%whos` 是排错第一招：明明赋值了却用的是旧值，一敲 `%whos` 就现形。

### 3.3 运行与存取代码

| 命令 | 用途 |
|---|---|
| `%run script.py` | 在**当前命名空间**执行脚本，变量直接可用 |
| `%run -i script.py` | 用交互式命名空间运行 |
| `%run -t script.py` | 运行并计时 |
| `%run -d script.py` | 用调试器运行 |
| `%run -m module` | 以模块方式运行 |
| `%load script.py` | 把文件内容载入单元格（变成注释，取消注释即可用） |
| `%save name.py 1-10` | 把第 1~10 格存为 .py 文件 |
| `%%writefile a.py` | 把当前格写成文件 |
| `%history` | 查看历史输入 |
| `%hist -n 1-10` | 带格号查看第 1~10 条 |
| `%history -g pattern` | 跨所有会话搜索历史 |
| `%history -f out.py` | 把历史导出成脚本 |
| `%macro` / `%recall` / `%rerun` | 把历史打包成宏 / 召回 / 重跑 |
| `%edit` | 用外部编辑器改代码再执行 |
| `%paste` / `%cpaste` | 粘贴多行代码（现代前端直接 Ctrl+V 即可，`%cpaste` 更稳） |

### 3.4 文件系统（免 `import os`）

| 命令 | 用途 |
|---|---|
| `%pwd` | 当前工作目录 |
| `%cd path` | 切换目录 |
| `%ls` | 列出文件 |
| `%cat file` / `%less` / `%more` | 查看文件内容 |
| `%mkdir` / `%rmdir` | 建 / 删目录 |
| `%cp` / `%mv` / `%rm` | 复制 / 移动 / 删除 |
| `%bookmark name path` | 给目录起别名，之后 `%cd name` 直达 |
| `%bookmark -l` | 列出所有书签 |
| `%dhist` | 目录变更历史 |
| `%dirs` / `%pushd` / `%popd` | 目录栈操作 |

> Windows 下 `%rm` 不会进回收站，慎用。日常删除建议用 `os.remove` 或资源管理器。

### 3.5 调试与报错

| 命令 | 用途 |
|---|---|
| `%debug` | 报错后立刻进入**事后调试器** |
| `%pdb on` | 之后每次报错**自动**进调试器 |
| `%xmode Verbose` | 报错显示完整上下文（默认精简） |
| `%xmode Plain` | 最简模式 |
| `%tb` | 打印最后一次 traceback |
| `%%capture err` | 把输出 / 报错捕获到变量 |

调试器内常用：`p expr` 打印值、`n` 下一步、`s` 进入函数、`c` 继续、`q` 退出、`l` 看代码。

主动打断点：

```python
import ipdb; ipdb.set_trace()   # 需 pip install ipdb
breakpoint()                    # Python 3.7+ 内置写法
```

### 3.6 配置与体验

| 命令 | 用途 |
|---|---|
| `%load_ext autoreload` + `%autoreload 2` | **改 .py 文件后自动重载**，不必重启内核 |
| `%aimport module` | 指定自动重载 / 排除的模块 |
| `%matplotlib inline` | 图表内嵌 |
| `%matplotlib widget` | 可缩放交互图（需 `ipympl`） |
| `%config InlineBackend.figure_format = 'retina'` | 高清图 |
| `%precision 3` | 浮点数显示 3 位 |
| `%pprint` | 切换美化输出 |
| `%colors linux` | 换配色方案 |
| `%autosave 60` | 每 60 秒自动保存 |
| `%logstart` / `%logstop` | 记录整段会话到文件 |
| `%cls` 或 `Ctrl + L` | 清屏 |
| `%doctest_mode` | 切换 doctest 风格提示符 |

### 3.7 Shell 与包管理

| 写法 | 说明 |
|---|---|
| `!pip install x` | 直接执行系统命令 |
| `files = !ls` | **把命令输出捕获成 Python 列表** |
| `!!cmd` | 执行并把结果存入 `Out[n]` |
| `%sx cmd` | 捕获输出的显式写法 |
| `!echo {x}` | 用 `{}` 把 Python 变量插值进 shell |
| `!echo $x` | `$` 插值写法也可 |
| `%pip install x` | **推荐**：作用于当前内核的解释器，不会装错环境 |
| `%conda install x` | 同上，走 conda |
| `%alias` | 自定义命令别名 |
| `%conda_env list` | 查看 conda 环境 |

> 常见坑：`!pip` 装到的是系统 Python，`%pip` 装到当前 kernel。装完 import 不到，先换成 `%pip`。

### 3.8 单元格魔术 %%

必须写在单元格第一行：

```python
%%timeit                 # 整格计时
%%time                   # 整格计时一次
%%capture out            # 输出存进变量，之后 out.stdout 读取
%%writefile a.py         # 写成文件
%%bash                   # 整格当 bash 跑（Windows 不可用）
%%sh                     # 同上
%%script python          # 用指定解释器执行
%%html                   # 内容按 HTML 渲染
%%javascript  /  %%js    # 执行 JS
%%latex                  # 渲染公式
%%markdown               # 渲染 Markdown
%%svg                    # 渲染 SVG
%%prun                   # 整格性能分析
%%cython                 # Cython 编译（需扩展）
%%R                      # 调 R（需 rpy2）
%%sql                    # SQL 查询（需 ipython-sql）
```

`%%capture` 的用法：

```python
%%capture captured
print("hello")
some_expensive_call()

captured.stdout   # 'hello\n'
captured.stderr
```

---

## 4. 历史与输出引用

省去反复赋值的麻烦：

| 写法 | 含义 |
|---|---|
| `_` | 上一个输出 |
| `__` | 上上个输出 |
| `___` | 上上上个输出 |
| `_i` / `_ii` / `_iii` | 最近三条**输入** |
| `_5` | 第 5 格的输出（等价 `Out[5]`） |
| `_i5` | 第 5 格的输入（等价 `In[5]`） |
| `Out[5]` | 显式引用 |
| `In[5]` | 显式查看源码 |
| `%hist -n` | 带格号看历史 |

```python
df = pd.read_csv("data.csv")
len(df)          # 假设输入是 10000，这会成为 _
_ * 2            # 20000
```

> 注意：`_` 只保存**最新一次显示出来的结果**，被 `print()` 打印的值不算。

---

## 5. 富输出与显示控制

### 5.1 自动打印规则

单元格**只自动打印最后一个表达式**，中间的不会：

```python
a = 1 + 1        # 不打印
b = 2 + 2        # 不打印
b                # 打印 4
```

### 5.2 display() 一次显示多个

```python
from IPython.display import (
    display, HTML, Markdown, Latex, JSON,
    Image, Audio, Video, IFrame, clear_output
)

display(df1, df2)                  # 一个格里显示多个对象
display(HTML("<b>加粗</b>"))
display(Markdown("## 二级标题"))
display(Image("plot.png", width=400))
display(Audio("a.wav"))
```

### 5.3 抑制输出

行尾加分号：

```python
plt.plot(x, y);      # 不再打印 <Figure size ...>
```

### 5.4 动态刷新（进度显示）

```python
from IPython.display import clear_output
import time

for i in range(10):
    clear_output(wait=True)
    print(f"进度 {i+1}/10")
    time.sleep(0.5)
```

做进度条更推荐 `tqdm`：

```python
from tqdm.auto import tqdm
for x in tqdm(range(1000)):
    pass
```

### 5.5 自定义富显示

给自己的类加上 `_repr_html_` 方法，Jupyter 就会用 HTML 渲染它：

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
    def _repr_html_(self):
        return f"<b>Point</b> ({self.x}, {self.y})"
```

---

## 6. 实战工作流模板

### 6.1 每个 notebook 开头都加这一段

```python
# ---- 环境初始化 ----
%load_ext autoreload
%autoreload 2                      # 改 .py 自动重载
%config InlineBackend.figure_format = 'retina'
%matplotlib inline

import pandas as pd, numpy as np
pd.set_option("display.max_columns", None)
pd.set_option("display.width", 160)
```

### 6.2 查文档的标准动作

```python
pd.read_csv?            # 光标进括号按 Shift+Tab 更快
pd.read_csv??           # 看源码
np.*fft*?               # 只记得片段时搜
%pdef pd.read_csv       # 只要参数列表
%pfile pd.read_csv      # 只要文件位置
```

### 6.3 性能变慢时的排查流程

```python
# 1. 量化
%timeit -n 50 f(df)

# 2. 定位到函数
%prun -s cumtime f(df)

# 3. 定位到行
%load_ext line_profiler
%lprun -f f f(df)

# 4. 看内存
%load_ext memory_profiler
%memit f(df)
```

### 6.4 报错后的处理流程

```python
# 1. 让报错更详细
%xmode Verbose

# 2. 复现后进入现场
%debug

# 3. 常用调试指令
# p df.shape     打印变量
# n / s / c      单步 / 进入 / 继续
# q              退出
```

### 6.5 环境混乱时的重置

```python
%whos              # 先看清有哪些变量、各占多少内存
%reset -f          # 清空变量（比重启内核快）
# 或者：命令模式按 0, 0 重启内核
```

### 6.6 把 notebook 变成脚本

```python
%save analysis.py 1-30          # 存前 30 格
%history -f analysis.py         # 全部历史存成脚本
```

命令行转换：

```bash
jupyter nbconvert --to script notebook.ipynb    # 转 .py
jupyter nbconvert --to html notebook.ipynb      # 转 html
jupyter nbconvert --to pdf notebook.ipynb       # 转 pdf（需 LaTeX）
```

---

## 7. 常用问题速查表

| 症状 | 解决 |
|---|---|
| 改了 .py 文件，notebook 里还是旧的 | `%load_ext autoreload` + `%autoreload 2` |
| import 不到刚装的包 | 把 `!pip install` 换成 `%pip install` |
| 变量名被意外覆盖 | `%whos` 看一遍全部变量 |
| 内核越跑越慢、内存涨 | `%whos` 查大对象 → `%reset -f` → 或重启内核 |
| 图不显示 | `%matplotlib inline` |
| 图很模糊 | `%config InlineBackend.figure_format = 'retina'` |
| 输出太长刷屏 | 行尾加 `;` 或 `%%capture out` |
| 报错信息看不到变量值 | `%xmode Verbose` ，再 `%debug` 进现场 |
| 按 D 只是打字没删格 | 先按 `Esc` 进命令模式 |
| 快捷键记不住 | 命令模式按 `H` |
| 想找某个功能不知道叫什么 | `%psearch*关键词*` 或 `np.*关键词*?` |
| 想看某个库装在哪 | `%pfile module.func` |
| 单元格跑太久想中止 | 命令模式 `I, I`，或菜单 Kernel → Interrupt |
| 想给一段代码计时又不想污染变量 | `%%timeit`（自动隔离运行） |

---

## 8. 附录：命令总索引

### 按需求倒查

| 需求 | 命令 |
|---|---|
| 看文档 | `obj?`、`Shift+Tab`、`help(obj)`、`%pdoc` |
| 看源码 | `obj??`、`%psource`、`%pinfo2` |
| 看签名 | `%pdef` |
| 看文件位置 | `%pfile` |
| 搜名字 | `*kw*?`、`%psearch` |
| 全部命令列表 | `%lsmagic`、`%quickref`、`%magic` |
| 计时 | `%time`、`%timeit`、`%%timeit` |
| 性能分析 | `%prun`、`%lprun` |
| 内存 | `%memit`、`%mprun` |
| 变量清单 | `%who`、`%whos`、`%who_ls` |
| 清空变量 | `%reset -f` |
| 跨会话存值 | `%store` |
| 跑脚本 | `%run`、`%load` |
| 存代码 | `%save`、`%%writefile`、`%history -f` |
| 查历史 | `%hist`、`_`、`_i5`、`Out[5]` |
| 调 shell | `!cmd`、`%sx`、`!!` |
| 装包 | `%pip`、`%conda` |
| 调试 | `%debug`、`%pdb`、`%xmode`、`%tb` |
| 自动重载 | `%load_ext autoreload` + `%autoreload 2` |
| 画图配置 | `%matplotlib inline` / `widget` |
| 目录操作 | `%pwd`、`%cd`、`%ls`、`%bookmark` |
| 录会话 | `%logstart` / `%logstop` |
| 渲染 HTML/JS/LaTeX | `%%html`、`%%js`、`%%latex` |

### 一行记忆口诀

> **看**（`?` `??` `Shift+Tab`）→ **测**（`%timeit` `%prun`）→ **清**（`%whos` `%reset`）→ **调**（`%debug`）→ **存**（`%save` `%store`）

---

## 参考

- IPython 官方文档：<https://ipython.readthedocs.io/>
- Jupyter Notebook 快捷键：菜单 `Help → Keyboard Shortcuts`，或命令模式按 `H`
- JupyterLab 命令面板：`Ctrl + Shift + C`
