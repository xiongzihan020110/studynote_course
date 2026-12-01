# MCST1063 Statistics for Data Science

## Assignment 1：完整版中文翻译、逐步计算与英文参考答案

**Semester I 2026/2027｜Chapter 1--3｜总分 100 分**

> **提交规定：** 原 PDF 第 1
> 页要求两人一组、只接受手写作业和纸本提交；使用 MS Word、MS Excel
> 等工具制作的报告或统计工具输出会被拒收。本文是学习和手写准备材料，不应直接作为打字版作业提交。所有最终数值按要求保留两位小数。
>
> **数据核对：** Q1 示例观测值采用常见 Automobile / imports-85
> 数据版本。请务必与老师指定的 Kaggle `Automobile_data.csv`
> 核对列名和实际观测值。Q2、Q3、Q5 的数值来自 PDF 题目本身。
>
> **四分位数方法：** Q2、Q3
> 以下采用"中位数分半法"（median-of-halves）。若课堂指定其他百分位数算法，应以老师教的方法为准。

------------------------------------------------------------------------

# 一、作业说明（PDF 第 1 页）

-   科目：MCST1063 Statistics for Data Science（数据科学统计学）
-   学期：2026/2027 第一学期
-   范围：Chapter 1--3
-   总分：100 分
-   作业形式：两人一组（PAIR assignment）
-   本作业占课程总成绩 7%。
-   首页必须写上两位组员的姓名及学号（matric numbers）。
-   只接受手写作业；字迹必须清楚整洁。
-   需要画图时可用方格纸，也可用普通纸。
-   答案保留两位小数。
-   截止日期：**2026 年 12 月 9 日下午 5:00**。
-   只收纸本：上课时提交，或放入 N28、Level 4、Room 402-04
    办公室外的作业箱。

------------------------------------------------------------------------

# QUESTION 1 \[20 MARKS\] -- Automobile Dataset

## 1.1 题目翻译（PDF 第 2 页）

汽车比较网站准备发布 `Automobile_data.csv`
中汽车资料的摘要。编辑希望了解每个变量代表什么，以及读者可以合理进行哪些比较。

### (a) 选择五个不同变量 \[10 分\]

从数据集选择任意五个变量，但不可使用题目示例中的 `fuel-type` 和
`wheel-base`。每个变量都要：

1.  写出列名、一个实际观测值，并描述变量的含义；
2.  判断是定性变量（qualitative）还是定量变量（quantitative）；若是定量变量，再判断离散型（discrete）或连续型（continuous）；
3.  判断测量尺度（measurement
    level）是名义（nominal）、顺序（ordinal）、区间（interval）或比率（ratio），并解释该尺度允许怎样比较。

### (b) 推荐统计摘要和图表 \[10 分\]

从 (a)
选择的五个变量中，每个变量推荐一个统计摘要和一个图表。利用变量分类解释选择理由，并说明摘要和图表可以展示什么。

## 1.2 统计概念

  ----------------------------------------------------------------------------------------
  概念                    定义                                     例子
  ----------------------- ---------------------------------------- -----------------------
  Qualitative 定性        记录类别或属性，不表示数值大小           品牌、车身类型

  Quantitative 定量       记录数量或测量值                         马力、重量、里程

  Discrete 离散           通过计数得到，通常取整数                 气缸数量

  Continuous 连续         通过测量得到，理论上可取区间内任意实数   重量、距离、功率

  Nominal 名义            类别没有自然顺序                         汽车品牌

  Ordinal 顺序            类别有次序，但相邻等级差距不一定相等     低、中、高

  Interval 区间           差值有意义，但零点不是绝对零点           摄氏温度

  Ratio 比率              有真实零点，差值和倍数比较均有意义       距离、重量、计数
  ----------------------------------------------------------------------------------------

**判断测量尺度的重点：** 若 0 代表该数量完全不存在，且"20 是 10
的两倍"有实际意义，通常是 ratio；只有类别名称、没有自然顺序则是
nominal。

## 1.3 Question 1(a) 详细答案

以下五个变量不包括题目示例的 `fuel-type` 和 `wheel-base`。

### 变量 1：`make`

-   **含义：** 汽车制造商或品牌。
-   **观测值示例：** `alfa-romero`。
-   **类型：** Qualitative（定性）。
-   **尺度：** Nominal（名义）。

**理由：** 品牌是类别标签，例如
alfa-romero、audi、bmw。品牌之间没有自然高低顺序。可以统计每个品牌的频数或百分比，也可以判断两辆车是否属于同一品牌，但不能对品牌名称求平均数或进行加减。

**英文参考答案：**

> The variable `make` represents the manufacturer or brand of the
> automobile. One observed value is `alfa-romero`. It is a qualitative
> variable because it identifies a category rather than a numerical
> amount. Its measurement level is nominal because automobile makes are
> labels with no natural ranking. We can compare whether two cars belong
> to the same or different makes and calculate frequencies for each
> make, but we cannot meaningfully order or average the brand names.

### 变量 2：`body-style`

-   **含义：** 汽车车身类型。
-   **观测值示例：** `convertible`。
-   **类型：** Qualitative（定性）。
-   **尺度：** Nominal（名义）。

**理由：** convertible、hatchback、sedan、wagon
等是不同车身类别，没有统一的自然等级。因此可以比较各类别数量和比例，不能计算类别之间的数值差异。

**英文参考答案：**

> The variable `body-style` describes the body design of a car, such as
> a convertible, hatchback or sedan. One observed value is
> `convertible`. It is qualitative because it records a category. It is
> measured on a nominal scale because the body-style categories have no
> natural order. Frequencies and percentages can be compared across
> categories, but numerical differences between the categories are not
> meaningful.

### 变量 3：`num-of-cylinders`

-   **含义：** 发动机气缸数量。
-   **观测值示例：** `four`，代表 4 个气缸。
-   **类型：** Quantitative, discrete（定量离散）。
-   **尺度：** Ratio（比率）。

**理由：** 气缸数量是计数，通常为 3、4、5、6、8 等整数，不会有 4.6
个气缸。零气缸代表没有气缸，有真实零点；差值和倍数均有意义，例如 8
个气缸是 4 个气缸的两倍。虽然 CSV 可能以文字 `four`
储存，变量概念上仍表示数量。

**英文参考答案：**

> The variable `num-of-cylinders` represents the number of cylinders in
> the car's engine. One observed value is `four`, which means four
> cylinders. It is a quantitative discrete variable because it is a
> count and normally takes whole-number values. It is measured on a
> ratio scale because zero cylinders represents the absence of cylinders
> and both differences and ratios are meaningful. For example, an engine
> with eight cylinders has twice as many cylinders as an engine with
> four cylinders.

### 变量 4：`horsepower`

-   **含义：** 发动机输出功率，以马力表示。
-   **观测值示例：** `111`。
-   **类型：** Quantitative, continuous（定量连续）。
-   **尺度：** Ratio（比率）。

**理由：**
马力属于测量值，理论上可以有小数，数据表记录整数不改变它的连续测量性质。零马力代表没有输出功率，差值和倍数有意义，例如
200 hp 是 100 hp 的两倍。

**英文参考答案：**

> The variable `horsepower` measures the power output of the
> automobile's engine. One observed value is 111 horsepower. It is a
> quantitative continuous variable because engine power is measured and
> can theoretically take decimal values, even if the dataset records
> whole numbers. It is measured on a ratio scale because zero represents
> no power output and ratios are meaningful. For example, 200 horsepower
> is twice 100 horsepower.

### 变量 5：`city-mpg`

-   **含义：** 城市驾驶条件下每加仑燃油可行驶的英里数（miles per
    gallon）。
-   **观测值示例：** `21`。
-   **类型：** Quantitative, continuous（定量连续）。
-   **尺度：** Ratio（比率）。

**理由：** MPG
是燃油经济性的测量值，数值越高代表每加仑燃油可行驶更远。零代表每加仑燃油行驶距离为零，因此具有真实零点。差值和倍数比较有意义。注意
`city-mpg` 越高越省油；Q2 的 L/100 km 则是数值越高越耗油。

**英文参考答案：**

> The variable `city-mpg` measures the number of miles a car can travel
> per gallon of fuel under city-driving conditions. One observed value
> is 21. It is a quantitative continuous variable because it measures
> fuel efficiency and can theoretically take decimal values. It is
> measured on a ratio scale because zero miles per gallon represents no
> distance travelled per gallon, and ratios are meaningful. A car with
> 30 MPG travels farther per gallon than a car with 15 MPG.

### Q1(a) 汇总表

  ------------------------------------------------------------------------------
  Variable             Description and       Variable type     Measurement level
                       example                                 and justification
  -------------------- --------------------- ----------------- -----------------
  `make`               Manufacturer/brand.   Qualitative       **Nominal.**
                       Example:                                Brand names are
                       `alfa-romero`.                          categories with
                                                               no natural order.
                                                               Frequencies can
                                                               be compared.

  `body-style`         Body design. Example: Qualitative       **Nominal.** Body
                       `convertible`.                          styles are
                                                               category labels
                                                               with no inherent
                                                               ranking.

  `num-of-cylinders`   Number of engine      Quantitative,     **Ratio.** It is
                       cylinders. Example:   discrete          a count with a
                       `four` (4).                             meaningful zero;
                                                               differences and
                                                               ratios are
                                                               meaningful.

  `horsepower`         Engine power output.  Quantitative,     **Ratio.** Power
                       Example: `111`.       continuous        has a meaningful
                                                               zero and ratios
                                                               can be
                                                               interpreted.

  `city-mpg`           Miles travelled per   Quantitative,     **Ratio.** It has
                       gallon in city        continuous        a meaningful
                       driving. Example:                       zero; higher MPG
                       `21`.                                   means more
                                                               distance per
                                                               gallon.
  ------------------------------------------------------------------------------

## 1.4 Question 1(b) 详细答案

### `make`

-   **统计摘要：** Frequency / percentage table（频数/百分比表）。
-   **理由：** `make`
    是名义定性变量。统计每个品牌出现次数，并除以汽车总数得到百分比，可显示哪个品牌最常见。
-   **图表：** Bar chart（条形图）。
-   **理由：**
    横轴列出品牌，纵轴表示频数或百分比。每个类别对应一条柱，容易比较不同品牌。类别之间没有连续数值间隔，所以条形图合适。

**英文答案：**

> A frequency or percentage table is recommended for `make` because it
> is a nominal qualitative variable. The table shows how many
> automobiles belong to each manufacturer and the percentage represented
> by each make. A bar chart is suitable because each brand is displayed
> as a separate bar, allowing readers to compare frequencies across
> categories.

### `body-style`

-   **统计摘要：** Frequency / percentage table。
-   **理由：** 统计 sedan、hatchback、convertible
    等类型的数量和比例，显示样本中哪种车身类型最常见。
-   **图表：** Bar chart。
-   **理由：** 每种车身类型对应一条柱，柱高代表频数，便于比较类别数量。

**英文答案：**

> A frequency or percentage table is recommended for `body-style`
> because it is a nominal qualitative variable. It shows the number and
> proportion of cars in each body-style category. A bar chart is
> appropriate because separate bars make it easy to compare the
> frequencies of the different body styles.

### `num-of-cylinders`

-   **统计摘要：** Median（中位数），也可配合 frequency table。
-   **理由：**
    中位数表示排序后处于中间的气缸数量，可代表典型发动机气缸数。频数表可额外展示
    4 缸、6 缸等各有多少辆。
-   **图表：** Bar chart。
-   **理由：** 气缸数是离散计数，横轴列出 3、4、5、6、8
    等气缸数，纵轴为汽车数量。每个计数值独立显示。

**英文答案：**

> The median is recommended for `num-of-cylinders` because it gives the
> middle number of cylinders after the observations are ordered. A
> frequency table may also show how common each cylinder count is. A bar
> chart is suitable because the variable is a discrete count; each
> possible cylinder count can be represented by a separate bar.

### `horsepower`

-   **统计摘要：** Median（中位数）。
-   **理由：**
    中位数代表中间马力水平，若少数汽车马力特别高或特别低，中位数不像平均数那样容易受极端值影响。
-   **图表：** Histogram（直方图）。
-   **理由：**
    把马力分成连续区间，统计每个区间的汽车数量，可显示马力集中位置、分散程度、偏态和可能的极端值。直方图相邻区间的柱通常相连。

**英文答案：**

> The median is recommended for `horsepower` because it represents the
> middle engine-power value and is less affected by unusually high or
> low observations than the mean. A histogram is suitable because
> horsepower is a quantitative continuous variable. It groups values
> into intervals and shows where engine power is concentrated, how
> widely it varies and whether the distribution is skewed.

### `city-mpg`

-   **统计摘要：** Median（中位数）。
-   **理由：** 中位数提供典型城市燃油经济性，较不容易受到极端 MPG
    值影响。
-   **图表：** Histogram。
-   **理由：** 横轴为 MPG
    区间，纵轴为频数，显示汽车燃油经济性集中在哪些范围及分布形状。

**英文答案：**

> The median is recommended for `city-mpg` because it describes typical
> city fuel efficiency and is resistant to extreme observations. A
> histogram is suitable because `city-mpg` is quantitative and can be
> treated as continuous. It shows the concentration, spread and shape of
> the fuel-efficiency distribution.

### Q1(b) 汇总表

  -----------------------------------------------------------------------
  Variable                Recommended summary and Recommended graph and
                          justification           justification
  ----------------------- ----------------------- -----------------------
  `make`                  Frequency/percentage    Bar chart: separate
                          table: shows number and bars make brand
                          proportion of cars for  frequencies easy to
                          each manufacturer.      compare.

  `body-style`            Frequency/percentage    Bar chart: compares
                          table: shows how common counts across
                          each body style is.     body-style categories.

  `num-of-cylinders`      Median: gives the       Bar chart: suitable for
                          middle cylinder count;  a discrete count and
                          frequency table can     compares frequencies.
                          show common counts.     

  `horsepower`            Median: gives the       Histogram: groups
                          central horsepower      continuous measurements
                          value and is less       into intervals and
                          affected by extremes.   shows spread and shape.

  `city-mpg`              Median: describes       Histogram: shows
                          typical city fuel       distribution and
                          efficiency robustly.    variation of MPG
                                                  values.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# QUESTION 2 \[20 MARKS\] -- Fuel Consumption

## 2.1 题目翻译（PDF 第 3 页）

网站在相同城市驾驶路线测试 16 辆汽油乘用车。数字表示每 100
公里消耗的燃油升数（L/100 km）。数值越高，表示行驶相同距离消耗燃油越多。

数据：

`7.3, 6.0, 8.4, 6.5, 7.1, 5.8, 7.8, 6.2, 6.8, 14.8, 6.4, 8.0, 7.0, 6.1, 7.5, 6.6`

(a) 计算平均数、中位数和样本标准差。\[4 分\]

(b) 计算 Q1、Q2、Q3、IQR，并判断离群值是 mild 还是 extreme。\[5 分\]

(c) 手绘 frequency polygon 和 modified boxplot。\[4 分\]

(d) 描述原始分布；暂时排除离群值后重新计算 mean 和
    median，并说明两张图如何变化；比较两种中心测量的变化，判断哪个更能代表典型燃油消耗。\[7
    分\]

## 2.2 (a) Mean、Median、Sample Standard Deviation

### 第一步：排序

\[ 5.8, 6.0, 6.1, 6.2, 6.4, 6.5, 6.6, 6.8, \] \[
7.0, 7.1, 7.3, 7.5, 7.8, 8.0, 8.4, 14.8 \]

样本量：

\[ n=16 \]

### 第二步：平均数 Mean

公式：

\[ `\bar`{=tex}{x}=`\frac{\sum x_i}{n}`{=tex} \]

将 16 个值相加：

\[ `\sum `{=tex}x_i=118.30 \]

所以：

\[ `\bar`{=tex}{x}=`\frac{118.30}{16}`{=tex}=7.39375 \]

\[ `\boxed{\bar{x}=7.39\text{ L/100 km}}`{=tex} \]

解释：样本汽车平均每 100 公里消耗约 7.39 升燃油。由于有一个较大的
14.8，平均数会被向上拉高。

### 第三步：中位数 Median

n=16 是偶数，所以取排序后第 8 个和第 9 个值的平均：

\[ Median=`\frac{x_8+x_9}{2}`{=tex} =`\frac{6.8+7.0}{2}`{=tex}
=`\boxed{6.90}`{=tex} \]

解释：约一半观测值位于 6.90 以下，另一半位于 6.90 以上。

### 第四步：样本标准差 Sample SD

样本标准差衡量观测值围绕样本平均数的分散程度。题目要求 sample standard
deviation，因此分母使用 (n-1)。

\[ s=`\sqrt{\frac{\sum(x_i-\bar{x})^2}{n-1}}`{=tex} \]

也可以用计算公式：

\[ s=`\sqrt{\frac{\sum x_i^2-\frac{(\sum x_i)^2}{n}}{n-1}}`{=tex} \]

本题：

\[
`\sum `{=tex}x_i\^2=941.69,`\quad `{=tex}`\sum `{=tex}x_i=118.30,`\quad `{=tex}n=16
\]

离差平方和：

\[ `\sum`{=tex}(x_i-`\bar`{=tex}{x})\^2
=941.69-`\frac{118.30^2}{16}`{=tex} \]

\[ =941.69-874.680625=67.009375 \]

因此：

\[ s=`\sqrt{\frac{67.009375}{16-1}}`{=tex} =`\sqrt{4.4672917}`{=tex}
=2.1135969 \]

\[ `\boxed{s=2.11\text{ L/100 km}}`{=tex} \]

**英文完整答案：**

> The number of observations is (n=16), and the sum of the values is
> 118.30.
>
> \[ `\bar`{=tex}{x}=`\frac{118.30}{16}`{=tex}=7.39375=7.39 \]
>
> After arranging the observations in ascending order, the 8th and 9th
> values are 6.8 and 7.0. Thus,
>
> \[ Median=`\frac{6.8+7.0}{2}`{=tex}=6.90 \]
>
> The sum of squared deviations is 67.009375. Therefore, the sample
> standard deviation is
>
> \[ s=`\sqrt{\frac{67.009375}{15}}`{=tex}=2.11 \]
>
> Hence, the mean is 7.39 L/100 km, the median is 6.90 L/100 km and the
> sample standard deviation is 2.11 L/100 km.

## 2.3 (b) Quartiles、IQR 和 Outliers

### 第一步：Q2

Q2 就是中位数：

\[ Q_2=`\frac{6.8+7.0}{2}`{=tex}=`\boxed{6.90}`{=tex} \]

### 第二步：Q1

下半组 8 个数：

\[ 5.8, 6.0, 6.1, 6.2, 6.4, 6.5, 6.6, 6.8 \]

下半组中间两个数是 6.2 和 6.4：

\[ Q_1=`\frac{6.2+6.4}{2}`{=tex}=`\boxed{6.30}`{=tex} \]

### 第三步：Q3

上半组 8 个数：

\[ 7.0, 7.1, 7.3, 7.5, 7.8, 8.0, 8.4, 14.8 \]

上半组中间两个数是 7.5 和 7.8：

\[ Q_3=`\frac{7.5+7.8}{2}`{=tex}=`\boxed{7.65}`{=tex} \]

### 第四步：IQR

IQR 是中间 50% 数据的范围：

\[ IQR=Q_3-Q_1=7.65-6.30=`\boxed{1.35}`{=tex} \]

### 第五步：1.5×IQR 离群值界限

下界：

\[ Lower fence=Q_1-1.5(IQR) \]

\[ =6.30-1.5(1.35)=6.30-2.025=`\boxed{4.275}`{=tex} \]

上界：

\[ Upper fence=Q_3+1.5(IQR) \]

\[ =7.65+1.5(1.35)=7.65+2.025=`\boxed{9.675}`{=tex} \]

凡是小于 4.275 或大于 9.675 的数据都属于离群值。14.8 大于
9.675，因此是离群值。

### 第六步：判断 Mild 或 Extreme

常用分类：

-   Mild outlier：超过 1.5×IQR fence，但没有超过 3×IQR outer fence；
-   Extreme outlier：超过 3×IQR outer fence。

上方 outer fence：

\[ Q_3+3(IQR)=7.65+3(1.35)=`\boxed{11.70}`{=tex} \]

因为：

\[ 14.8\>11.70 \]

所以 14.8 是 **extreme outlier（极端离群值）**。

**英文完整答案：**

> Using the median-of-halves method, the quartiles are:
>
> \[ Q_1=`\frac{6.2+6.4}{2}`{=tex}=6.30 \]
>
> \[ Q_2=`\frac{6.8+7.0}{2}`{=tex}=6.90 \]
>
> \[ Q_3=`\frac{7.5+7.8}{2}`{=tex}=7.65 \]
>
> \[ IQR=7.65-6.30=1.35 \]
>
> The lower and upper fences are (6.30-1.5(1.35)=4.275) and
> (7.65+1.5(1.35)=9.675). Since 14.8 is greater than 9.675, it is an
> outlier. The upper outer fence is (7.65+3(1.35)=11.70). Since 14.8 is
> also greater than 11.70, it is an extreme outlier.

## 2.4 (c) 频数多边形和修正箱线图

### (i) Frequency polygon

频数多边形使用组中点（class
midpoint）和频数（frequency）作图。为本题采用下列组距：

  组别（L/100 km）     组中点     频数
  ------------------ -------- --------
  5 至小于 7                6        8
  7 至小于 9                8        7
  9 至小于 11              10        0
  11 至小于 13             12        0
  13 至小于 15             14        1
  **总计**                      **16**

频数核对：8+7+0+0+1=16，与样本量一致。

**手绘步骤：**

1.  横轴写 `Fuel consumption (L/100 km)`，标出组中点 6、8、10、12、14。
2.  纵轴写 `Frequency`，刻度至少从 0 到 8。
3.  标出坐标点 (6,8)、(8,7)、(10,0)、(12,0)、(14,1)。
4.  按顺序用直线连接各点。
5.  图形应显示数据主要集中在 5--9 L/100 km，右侧 13--15 区间只有 14.8
    这一个值。

### (ii) Modified boxplot

修正箱线图包括 Q1、Median、Q3、两端须线和单独标出的离群值。

  位置                               数值
  ------------------------------- -------
  Lower whisker（最小非离群值）      5.80
  Q1                                 6.30
  Median / Q2                        6.90
  Q3                                 7.65
  Upper whisker（最大非离群值）      8.40
  Extreme outlier                   14.80

**手绘步骤：**

1.  画水平数轴，单位为 L/100 km，建议刻度覆盖 5 至 15。
2.  在 6.30 到 7.65 之间画箱体。
3.  在 6.90 画中位数线。
4.  左须从 6.30 延伸至 5.80。
5.  右须从 7.65 延伸至 8.40。
6.  在 14.80 处单独画一个点，并标记 `14.8`。
7.  不可把上须延伸至 14.8，因为它是离群值。

## 2.5 (d) 分布形状、排除离群值后的变化

### (i) 原始分布形状

原始分布是 **positively skewed / right-skewed（正偏/右偏）**。

理由：

-   大部分值集中在 5.8 至 8.4；
-   14.8 远高于主体数据，位于右侧；
-   频数多边形右边出现远端高值；
-   修正箱线图会把 14.8 单独标记为离群点；
-   平均数 7.39 大于中位数 6.90，也符合右偏数据常见特征。

**英文答案：**

> The original fuel-consumption distribution is positively skewed
> (skewed to the right). Most observations are concentrated between
> approximately 5.8 and 8.4 L/100 km, while 14.8 is a much larger value
> located far to the right of the main cluster. The frequency polygon
> therefore has a right-side tail, and the modified boxplot identifies
> 14.8 as an extreme outlier.

### (ii) 排除 14.8 后重算

原始总和：

\[ 118.30 \]

排除 14.8：

\[ New sum=118.30-14.80=103.50 \]

剩下 15 个观测值：

\[ New mean=`\frac{103.50}{15}`{=tex}=`\boxed{6.90}`{=tex} \]

剩余排序数据的第 8 个值是 6.8，所以：

\[ New median=`\boxed{6.80}`{=tex} \]

**频数多边形变化：** 13 至小于 15 区间原来有 1 个观测值，排除 14.8
后频数变为 0，右侧远端高值消失，右尾明显减弱。

**修正箱线图变化：** 14.8 不再作为离群点出现；剩余最大值 8.4
成为最大观测值。图形会更集中，不再显示 14.8 的单独离群点。

**英文答案：**

> After removing 14.8, the new total is (118.30-14.80=103.50), with 15
> observations remaining. The new mean is (103.50/15=6.90). Since there
> are 15 observations, the median is the 8th ordered value, which is
> 6.80. The isolated value in the 13--15 interval disappears from the
> frequency polygon. The modified boxplot no longer shows 14.8 as an
> outlier, and the largest remaining observation is 8.4.

### (iii) 比较 Mean 和 Median 的变化

平均数：

\[ 7.39-6.90=`\boxed{0.49}`{=tex} \]

中位数：

\[ 6.90-6.80=`\boxed{0.10}`{=tex} \]

Mean 改变 0.49，Median 只改变
0.10。平均数受到极端高值的影响更大，中位数较稳健。因此在这组右偏且存在极端离群值的数据中，**Median
更适合代表典型燃油消耗**。

**英文答案：**

> The mean decreases from 7.39 to 6.90, a change of 0.49. The median
> decreases from 6.90 to 6.80, a change of only 0.10. Therefore, the
> mean is affected more strongly by the extreme value than the median.
> The median is a better measure of typical fuel consumption because it
> is more resistant to extreme observations and the distribution is
> right-skewed.

------------------------------------------------------------------------

# QUESTION 3 \[20 MARKS\] -- Comparing Hatchback and Sedan Prices

## 3.1 题目翻译（PDF 第 4 页）

网站选择 8 辆 Hatchback（掀背车）和 8 辆
Sedan（轿车）的广告价格。价格为模拟数据，单位 RM thousands（RM
千元），例如 70 代表 RM70,000。

  -----------------------------------------------------------------------------------
  Body style   Price 1  Price 2  Price 3  Price 4  Price 5  Price 6  Price 7  Price 8
  ----------- -------- -------- -------- -------- -------- -------- -------- --------
  Hatchback         90       70      100       80       60       90       80       70

  Sedan             60       80       70      170       50       80       60       70
  -----------------------------------------------------------------------------------

(a) 分别计算两种车身类型的平均数和样本方差，并比较。\[5 分\]

(b) 分别展示四分位数计算、判断离群值，并使用同一价格刻度画并排修正箱线图。\[12
    分\]

(c) 比较两组中位数，以及中间 50% 价格的分散程度，用 IQR 支持结论。\[2
    分\]

(d) 解释最高 Sedan 价格对 Sedan 平均数和样本方差的影响。\[1 分\]

## 3.2 (a) Mean 和 Sample Variance

样本方差公式：

\[ s\^2=`\frac{\sum(x_i-\bar{x})^2}{n-1}`{=tex} \]

题目要求 sample variance，因此分母为 n−1=7。

### A. Hatchback

排序数据：

\[ 60, 70, 70, 80, 80, 90, 90, 100 \]

**平均数：**

\[ `\sum `{=tex}x_i=90+70+100+80+60+90+80+70=640 \]

\[ `\bar`{=tex}{x}\_H=`\frac{640}{8}`{=tex}=`\boxed{80.00}`{=tex} \]

**离差平方表：**

           x   (x-`\bar`{=tex}{x})   ((x-`\bar`{=tex}{x})\^2)
  ---------- --------------------- --------------------------
          90                    10                        100
          70                   -10                        100
         100                    20                        400
          80                     0                          0
          60                   -20                        400
          90                    10                        100
          80                     0                          0
          70                   -10                        100
    **总计**                 **0**                   **1200**

**样本方差：**

\[ s_H\^2=`\frac{1200}{8-1}`{=tex}=`\frac{1200}{7}`{=tex}
=`\boxed{171.43}`{=tex} \]

### B. Sedan

排序数据：

\[ 50, 60, 60, 70, 70, 80, 80, 170 \]

**平均数：**

\[ `\sum `{=tex}x_i=60+80+70+170+50+80+60+70=640 \]

\[ `\bar`{=tex}{x}\_S=`\frac{640}{8}`{=tex}=`\boxed{80.00}`{=tex} \]

**离差平方表：**

           x   (x-`\bar`{=tex}{x})   ((x-`\bar`{=tex}{x})\^2)
  ---------- --------------------- --------------------------
          60                   -20                        400
          80                     0                          0
          70                   -10                        100
         170                    90                       8100
          50                   -30                        900
          80                     0                          0
          60                   -20                        400
          70                   -10                        100
    **总计**                 **0**                  **10000**

**样本方差：**

\[ s_S\^2=`\frac{10000}{8-1}`{=tex}=`\frac{10000}{7}`{=tex}
=`\boxed{1428.57}`{=tex} \]

### 比较

  Statistic                              Hatchback     Sedan
  ------------------------------------ ----------- ---------
  Mean price (RM thousand)                   80.00     80.00
  Sample variance ((RM thousand)\^2)        171.43   1428.57

两组平均广告价格相同，都是 RM80,000；但 Sedan 方差远大于 Hatchback，说明
Sedan 价格更分散。RM170,000 的高价记录对 Sedan 方差影响很大。

**英文完整答案：**

> For Hatchbacks, the mean is (640/8=80.00). The sum of squared
> deviations from the mean is 1200. Therefore, (s_H\^2=1200/7=171.43).
>
> For Sedans, the mean is (640/8=80.00). The sum of squared deviations
> from the mean is 10000. Therefore, (s_S\^2=10000/7=1428.57).
>
> Both groups have the same mean price of RM80,000. However, the Sedan
> group has a much larger sample variance, indicating that Sedan prices
> are more spread out. The high Sedan price of RM170,000 contributes
> greatly to this variation.

## 3.3 (b) Quartiles、IQR、Outliers 和 Modified Boxplots

### A. Hatchback

排序：

\[ 60, 70, 70, 80, 80, 90, 90, 100 \]

下半组：60、70、70、80。

\[ Q_1=`\frac{70+70}{2}`{=tex}=`\boxed{70}`{=tex} \]

中位数：

\[ Q_2=`\frac{80+80}{2}`{=tex}=`\boxed{80}`{=tex} \]

上半组：80、90、90、100。

\[ Q_3=`\frac{90+90}{2}`{=tex}=`\boxed{90}`{=tex} \]

\[ IQR=Q_3-Q_1=90-70=`\boxed{20}`{=tex} \]

离群值界限：

\[ Lower fence=70-1.5(20)=`\boxed{40}`{=tex} \]

\[ Upper fence=90+1.5(20)=`\boxed{120}`{=tex} \]

所有价格都在 40 至 120 之间，因此 Hatchback **没有离群值**。下须到
60，上须到 100。

### B. Sedan

排序：

\[ 50, 60, 60, 70, 70, 80, 80, 170 \]

下半组：50、60、60、70。

\[ Q_1=`\frac{60+60}{2}`{=tex}=`\boxed{60}`{=tex} \]

中位数：

\[ Q_2=`\frac{70+70}{2}`{=tex}=`\boxed{70}`{=tex} \]

上半组：70、80、80、170。

\[ Q_3=`\frac{80+80}{2}`{=tex}=`\boxed{80}`{=tex} \]

\[ IQR=80-60=`\boxed{20}`{=tex} \]

离群值界限：

\[ Lower fence=60-1.5(20)=`\boxed{30}`{=tex} \]

\[ Upper fence=80+1.5(20)=`\boxed{110}`{=tex} \]

170 大于 110，因此是离群值。

判断是否为 extreme：

\[ Upper outer fence=Q_3+3(IQR)=80+3(20)=140 \]

170 大于 140，因此是 **extreme outlier（极端离群值）**。

Sedan 修正箱线图的下须为 50，上须为最大非离群值 80，170 单独标为离群点。

### 两组箱线图数值汇总

  项目              Hatchback           Sedan
  --------------- ----------- ---------------
  Lower whisker            60              50
  Q1                       70              60
  Median / Q2              80              70
  Q3                       90              80
  Upper whisker           100              80
  IQR                      20              20
  Outlier                None   170 (extreme)

### 并排修正箱线图的画法

1.  使用同一条价格数轴，单位写 `Price (RM thousand)`，建议从 40 画到
    180。
2.  Hatchback：箱体由 70 到 90，中位数线为 80；左须到 60，右须到 100。
3.  Sedan：箱体由 60 到 80，中位数线为 70；左须到 50，右须到 80。
4.  Sedan 的 170 单独画一个点并标记 `170`。
5.  两张箱线图必须使用相同刻度，才能公平比较。

**为什么 Sedan 上须到 80 而不是 170？** 因为 170 大于上离群值界限
110。修正箱线图的须只到最大非离群值。

**英文完整答案：**

> For Hatchbacks, (Q_1=70), (Q_2=80), (Q_3=90), and (IQR=20). The fences
> are 40 and 120. All observations lie within the fences, so there are
> no Hatchback outliers. The whiskers extend from 60 to 100.
>
> For Sedans, (Q_1=60), (Q_2=70), (Q_3=80), and (IQR=20). The fences are
> 30 and 110. Since 170 is greater than 110, it is an outlier. The upper
> outer fence is 140, so 170 is an extreme outlier. The Sedan whiskers
> extend from 50 to 80, and 170 is plotted separately.

## 3.4 (c) 比较 Median 和 IQR

Hatchback 中位数：

\[ Median_H=80 \]

Sedan 中位数：

\[ Median_S=70 \]

Hatchback 中位数高 10 个 RM thousand，即高 RM10,000。

两组 IQR：

\[ IQR_H=90-70=20 \]

\[ IQR_S=80-60=20 \]

因此，两组中间 50% 价格的分散程度相同，因为 IQR 都是 20（RM20,000）。

**英文答案：**

> The median price of Hatchbacks is 80 (RM thousand), while the median
> price of Sedans is 70 (RM thousand). Therefore, the Hatchback median
> is RM10,000 higher. The IQR for Hatchbacks is (90-70=20), and the IQR
> for Sedans is (80-60=20). Hence, the middle 50% of prices have the
> same spread in both groups.

## 3.5 (d) 最高 Sedan 价格的影响

170 远高于其他 Sedan 价格。它与均值 80 的差为 90，平方离差为：

\[ (170-80)^2=90^2=8100 \]

这一个值就对总离差平方 10000 作出很大贡献。因此 170
会把平均数向上拉，并大幅增加样本方差。方差尤其容易受到极端值影响，因为偏差会被平方。

**英文答案：**

> The highest Sedan price of 170 is much larger than the other prices.
> It pulls the mean upward and greatly increases the sample variance
> because its squared deviation from the mean is very large. Therefore,
> the Sedan prices appear much more variable.

------------------------------------------------------------------------

# QUESTION 4 \[20 MARKS\] -- Residual Distributions

## 4.1 题目翻译（PDF 第 5 页）

汽车比较网站使用车辆里程数（mileage）预测二手车广告价格。分析人员检查
Hatchback 和 Sedan 两个样本的模型预测误差。

残差（residual）定义为：

\[ Residual=Actual advertised price-Predicted price \]

残差为零代表预测价格与实际广告价格相同。图 A 是 Hatchback 残差频数图，图
B 是 Sedan 残差频数图。横轴单位为 RM thousands，纵轴为车辆频数。

题目特别说明：

-   正残差：模型预测价格低于实际广告价格，即模型低估价格；
-   负残差：实际价格低于预测价格，即模型高估价格。

(a) 描述每个分布形状，说明是大致对称、左偏还是右偏，并解释主体两侧的模式。\[8
    分\]

(b) 哪个分布更接近正态分布？根据残差集中位置和频数离开中心后的变化说明理由。\[4
    分\]

(c) Graph B 的长右尾说明部分 Sedan 的模型预测情况如何？+60 代表什么？\[4
    分\]

(d) 建议分析人员检查一项内容，解释该检查如何帮助理解部分 Sedan
    为什么有很大的正残差。\[4 分\]

## 4.2 Residual 正负号的解释

公式：

\[ Residual=Actual-Predicted \]

  -----------------------------------------------------------------------
  情况                    例子                    解释
  ----------------------- ----------------------- -----------------------
  正残差                  实际 RM160,000，预测    模型低估 RM60,000
                          RM100,000，残差 +60     

  负残差                  实际 RM80,000，预测     模型高估 RM20,000
                          RM100,000，残差 −20     

  零残差                  实际和预测均 RM100,000  预测准确
  -----------------------------------------------------------------------

注意横轴单位是 RM thousands，所以 +60 代表 RM60,000，不是 RM60。

## 4.3 (a) 两个分布的形状

### Graph A -- Hatchbacks

根据 PDF 第 5 页 Graph A，残差集中在 0
附近。中心左右两边的频数大致相似，离开中心后频数总体下降，左右两侧没有明显一边特别长的尾部。

因此 Graph A 是 **approximately symmetric（大致对称）**。

**英文答案：**

> Graph A (Hatchbacks) is approximately symmetric. Most residuals are
> concentrated around zero. The frequencies decrease on both the left
> and right sides of the centre in a roughly similar pattern. There is
> no clearly longer tail on either side, so the distribution appears
> approximately balanced.

### Graph B -- Sedans

根据 PDF 第 5 页 Graph B，大部分残差集中在约 −20 至 +10
的范围，主群峰值在负残差附近；右侧还有较大的正残差，延伸到约
+60，而左侧没有同样长的尾巴。

因此 Graph B 是 **skewed to the right / positively
skewed（右偏/正偏）**。

**英文答案：**

> Graph B (Sedans) is skewed to the right. Most residuals are
> concentrated around negative values and near zero, but a long tail
> extends towards large positive residuals, reaching approximately +60.
> The right tail is longer than the left tail, indicating a positively
> skewed distribution.

## 4.4 (b) 哪个更接近正态分布？

答案：**Graph A -- Hatchbacks**。

正态分布通常近似钟形，中心频数最高，向左右两边移动时频数大致对称地下降。Graph
A 的残差集中在 0 附近，左右较为平衡。Graph B
有明显长右尾，不符合对称钟形特征。

**英文答案：**

> Graph A (Hatchbacks) looks closer to a normal distribution. Its
> residuals are concentrated around the centre near zero, and the
> frequencies decrease in a roughly symmetrical, bell-shaped pattern as
> the residuals move away from the centre. Graph B is less normal
> because it has a long right tail and large positive residuals.

## 4.5 (c) 长右尾与 +60

Graph B 的长右尾表示部分 Sedan 有很大的正残差。正残差表示：

\[ Actual\>Predicted \]

所以模型对这些 Sedan 的广告价格明显**低估（underestimate）**。

+60 的计算含义：

\[ Residual=Actual-Predicted=+60 \]

即实际广告价格比预测价格高 RM60,000。例如预测 RM100,000、实际
RM160,000，残差就是 +60（RM thousands）。

**英文答案：**

> The long right tail in Graph B indicates that the model has
> substantially underestimated the advertised prices of some Sedans. A
> residual of +60 means that the actual advertised price is RM60,000
> higher than the predicted price, because residual equals actual price
> minus predicted price.

## 4.6 (d) 应检查什么？

可检查具有大正残差的 Sedan
的车辆资料和原始记录，例如品牌、型号、车龄、车况、配置等级，以及是否存在数据录入错误。

**为什么有帮助：** 当前模型使用 mileage 预测价格。如果某些 Sedan
因品牌、型号、车况或配置而有更高价格，但模型没有考虑这些变量，模型就可能低估价格。检查这些车辆可发现模型遗漏的重要预测变量，也可排除录入错误。

**英文答案：**

> The analyst should check the characteristics and original records of
> the Sedans with large positive residuals, such as their brand, model,
> age, condition and equipment level. This may reveal whether these cars
> have features that increase their prices but are not included in the
> model. It can also identify possible data-entry errors. The analyst
> may then improve the model by including relevant variables in addition
> to mileage.

------------------------------------------------------------------------

# QUESTION 5 \[20 MARKS\] -- Probability, Bayes' Theorem and Binomial Distribution

## 5.1 题目翻译（PDF 第 6 页）

维修中心使用自动诊断系统筛查车辆。每辆车只可能属于以下一种情况：

-   Battery fault（电池故障，B）
-   Sensor fault（传感器故障，S）
-   No fault（没有故障，N）

过去检查资料显示：

\[ P(B)=0.20,`\quad `{=tex}P(S)=0.30,`\quad `{=tex}P(N)=0.50 \]

系统每辆车只发出一种警报：Red（R）、Amber（A）或 Green（G）。

  -----------------------------------------------------------------------
  Diagnostic      Battery fault (B)   Sensor fault (S)       No fault (N)
  alert                                                
  -------------- ------------------ ------------------ ------------------
  Red (R)                      0.70               0.30               0.04

  Amber (A)                    0.20               0.40               0.16

  Green (G)                    0.10               0.30               0.80
  -----------------------------------------------------------------------

(a) 求车辆有传感器故障且收到红色警报的概率。\[3 分\]

(b) 求收到红色、琥珀色和绿色警报的总体概率，并检查总和是否为 1。\[6 分\]

(c) 使用 Bayes' theorem，求收到 Red、Amber、Green
    警报时车辆有传感器故障的概率。\[6 分\]

(d) 选择 8 辆收到 Amber 警报的车辆，假设车辆是否有传感器故障互相独立。令
    X 为其中有传感器故障的车辆数，写出 X 的二项分布并计算恰有 3
    辆故障的概率。\[5 分\]

## 5.2 先读懂条件概率表

表格中的值表示 (P(Alert`\mid `{=tex}Condition))。

例如：

\[ P(R`\mid `{=tex}B)=0.70 \]

意思是"已知车辆有电池故障，收到红色警报的概率为 0.70"。

另一个例子：

\[ P(A`\mid `{=tex}S)=0.40 \]

意思是"已知车辆有传感器故障，收到琥珀色警报的概率为 0.40"。

不要混淆：

-   (P(R`\mid `{=tex}S))：已知有传感器故障，收到红色警报的概率；
-   (P(S`\mid `{=tex}R))：已知收到红色警报，有传感器故障的概率。

两者方向不同，通常数值也不同。Q5(c) 要求的是第二种，因此要使用 Bayes'
theorem。

## 5.3 (a) Joint Probability 联合概率

要求：

\[ P(S`\cap `{=tex}R) \]

联合概率公式：

\[ P(S`\cap `{=tex}R)=P(S)`\times `{=tex}P(R`\mid `{=tex}S) \]

代入：

\[ =0.30`\times0.30`{=tex} =`\boxed{0.09}`{=tex} \]

百分比：

\[ 0.09`\times100`{=tex}%=`\boxed{9.00\%}`{=tex} \]

**英文答案：**

> The probability that a vehicle has a sensor fault and receives a red
> alert is:
>
> \[
> P(S`\cap `{=tex}R)=P(S)P(R`\mid `{=tex}S)=0.30`\times0.30`{=tex}=0.09
> \]
>
> Therefore, the required probability is 0.09 or 9.00%.

## 5.4 (b) Law of Total Probability 全概率定理

因为车辆只可能属于 B、S、N 三种互斥且穷尽的情况，所以：

\[ P(Alert)=P(Alert`\mid `{=tex}B)P(B) +P(Alert`\mid `{=tex}S)P(S)
+P(Alert`\mid `{=tex}N)P(N) \]

### (i) Red

\[ P(R)=0.70(0.20)+0.30(0.30)+0.04(0.50) \]

\[ =0.14+0.09+0.02 =`\boxed{0.25}`{=tex} \]

### (ii) Amber

\[ P(A)=0.20(0.20)+0.40(0.30)+0.16(0.50) \]

\[ =0.04+0.12+0.08 =`\boxed{0.24}`{=tex} \]

### (iii) Green

\[ P(G)=0.10(0.20)+0.30(0.30)+0.80(0.50) \]

\[ =0.02+0.09+0.40 =`\boxed{0.51}`{=tex} \]

### 检查总和

\[ P(R)+P(A)+P(G)=0.25+0.24+0.51 =`\boxed{1.00}`{=tex} \]

总和为 1，符合系统每辆车只收到一种警报的设定。

**英文答案：**

> By the law of total probability:
>
> \[ P(R)=0.70(0.20)+0.30(0.30)+0.04(0.50)=0.25 \]
>
> \[ P(A)=0.20(0.20)+0.40(0.30)+0.16(0.50)=0.24 \]
>
> \[ P(G)=0.10(0.20)+0.30(0.30)+0.80(0.50)=0.51 \]
>
> Checking the total:
>
> \[ P(R)+P(A)+P(G)=0.25+0.24+0.51=1.00 \]
>
> The three probabilities sum to 1, as expected.

## 5.5 (c) Bayes' Theorem 贝叶斯定理

公式：

\[ P(S`\mid `{=tex}Alert)=`\frac{P(Alert\mid S)P(S)}{P(Alert)}`{=tex} \]

其中：

-   (P(S`\mid `{=tex}Alert))：已知收到某警报后，有传感器故障的概率；
-   (P(Alert`\mid `{=tex}S))：已知有传感器故障，收到该警报的概率；
-   (P(S)=0.30)：传感器故障的先验概率；
-   (P(Alert))：(b) 中算出的警报总体概率。

### (i) Given Red

\[ P(S`\mid `{=tex}R)=`\frac{P(R\mid S)P(S)}{P(R)}`{=tex} \]

\[ =`\frac{0.30(0.30)}{0.25}`{=tex} =`\frac{0.09}{0.25}`{=tex}
=`\boxed{0.36}`{=tex} \]

即 36.00%。

### (ii) Given Amber

\[ P(S`\mid `{=tex}A)=`\frac{P(A\mid S)P(S)}{P(A)}`{=tex} \]

\[ =`\frac{0.40(0.30)}{0.24}`{=tex} =`\frac{0.12}{0.24}`{=tex}
=`\boxed{0.50}`{=tex} \]

即 50.00%。

### (iii) Given Green

\[ P(S`\mid `{=tex}G)=`\frac{P(G\mid S)P(S)}{P(G)}`{=tex} \]

\[ =`\frac{0.30(0.30)}{0.51}`{=tex} =`\frac{0.09}{0.51}`{=tex}
=0.1764705`\ldots`{=tex} \]

保留两位小数：

\[ `\boxed{P(S\mid G)=0.18}`{=tex} \]

约 17.65%。

### 结果比较

  Alert received     Probability of sensor fault   Percentage
  ---------------- ----------------------------- ------------
  Red                                       0.36       36.00%
  Amber                                     0.50       50.00%
  Green                                     0.18       17.65%

收到 Amber 时有传感器故障的后验概率最高，为 50.00%；收到 Green
时最低，约 17.65%。

**英文答案：**

> Bayes' theorem is:
>
> \[ P(S`\mid `{=tex}Alert)=`\frac{P(Alert\mid S)P(S)}{P(Alert)}`{=tex}
> \]
>
> For a red alert:
>
> \[ P(S`\mid `{=tex}R)=`\frac{0.30(0.30)}{0.25}`{=tex}=0.36 \]
>
> For an amber alert:
>
> \[ P(S`\mid `{=tex}A)=`\frac{0.40(0.30)}{0.24}`{=tex}=0.50 \]
>
> For a green alert:
>
> \[
> P(S`\mid `{=tex}G)=`\frac{0.30(0.30)}{0.51}`{=tex}=0.17647`\approx0.18`{=tex}
> \]
>
> Therefore, the probabilities of a sensor fault given red, amber and
> green alerts are 0.36, 0.50 and 0.18 respectively.

## 5.6 (d) Binomial Distribution 二项分布

### 第一步：确定 n 和 p

二项分布适用于固定试验次数、每次只有成功/失败两种结果、成功概率相同且各次试验独立的情况。

本题：

-   试验次数 (n=8)；
-   成功定义：车辆有传感器故障；
-   成功概率 (p=P(S`\mid `{=tex}A)=0.50)；
-   失败概率 (1-p=0.50)。

因此：

\[ `\boxed{X\sim Binomial(8,0.50)}`{=tex} \]

注意这里的 p 必须使用 Q5(c) 的 (P(S`\mid `{=tex}A))，不能使用先验概率
(P(S)=0.30)，因为题目已限定选出的车辆都收到 Amber 警报。

### 第二步：二项分布公式

\[ P(X=x)=`\binom{n}{x}`{=tex}p^x(1-p)^{n-x} \]

组合数：

\[ `\binom{n}{x}`{=tex}=`\frac{n!}{x!(n-x)!}`{=tex} \]

"Exactly three" 即 (x=3)。

### 第三步：代入

\[ P(X=3)=`\binom{8}{3}`{=tex}(0.50)^3(1-0.50)^{8-3} \]

先计算组合数：

\[ `\binom{8}{3}`{=tex}=`\frac{8!}{3!5!}`{=tex}
=`\frac{8\times7\times6}{3\times2\times1}`{=tex} =56 \]

因此：

\[ P(X=3)=56(0.50)^3(0.50)^5 \]

\[ =56(0.50)\^8 =56(0.00390625) \]

\[ =`\boxed{0.21875}`{=tex} \]

保留两位小数：

\[ `\boxed{0.22}`{=tex} \]

百分比：

\[ 0.21875`\times100`{=tex}%=`\boxed{21.88\%}`{=tex} \]

**英文答案：**

> From Question 5(c), the probability that a vehicle has a sensor fault
> given an amber alert is (p=P(S`\mid `{=tex}A)=0.50). There are eight
> selected vehicles, and the outcomes are assumed to be independent.
>
> Let (X) be the number of selected vehicles with a sensor fault. Then:
>
> \[ X`\sim `{=tex}Binomial(n=8,p=0.50) \]
>
> Using the binomial probability formula:
>
> \[ P(X=3)=`\binom{8}{3}`{=tex}(0.50)^3(1-0.50)^5 \]
>
> \[ =56(0.50)^3(0.50)^5 =56(0.50)\^8=0.21875 \]
>
> Therefore, the probability that exactly three of the eight vehicles
> have a sensor fault is 0.21875, or 21.88% (approximately 0.22 to two
> decimal places).

------------------------------------------------------------------------

# 六、五题最终答案总表

  ---------------------------------------------------------------------------------------------------------------------------------------------
  Question                Part                    Final answer
  ----------------------- ----------------------- ---------------------------------------------------------------------------------------------
  Q1                      \(a\)                   `make`: qualitative/nominal；`body-style`: qualitative/nominal；`num-of-cylinders`:
                                                  quantitative discrete/ratio；`horsepower`: quantitative continuous/ratio；`city-mpg`:
                                                  quantitative continuous/ratio

  Q1                      \(b\)                   `make`、`body-style`: frequency/percentage table + bar chart；`num-of-cylinders`:
                                                  median/frequency + bar chart；`horsepower`、`city-mpg`: median + histogram

  Q2                      \(a\)                   Mean = **7.39**；Median = **6.90**；Sample SD = **2.11**

  Q2                      \(b\)                   Q1 = **6.30**；Q2 = **6.90**；Q3 = **7.65**；IQR = **1.35**；14.8 = **extreme outlier**

  Q2                      \(c\)                   Frequency polygon: (6,8)、(8,7)、(10,0)、(12,0)、(14,1)；boxplot whiskers 5.80--8.40，box
                                                  6.30--7.65，median 6.90，outlier 14.80

  Q2                      \(d\)                   原分布右偏；排除 14.8 后 mean = **6.90**、median = **6.80**；median 更稳健

  Q3                      \(a\)                   Hatchback mean = **80.00**、variance = **171.43**；Sedan mean = **80.00**、variance =
                                                  **1428.57**

  Q3                      \(b\)                   Hatchback Q1/Q2/Q3 = **70/80/90**，IQR = **20**，无离群值；Sedan = **60/70/80**，IQR =
                                                  **20**，170 为极端离群值

  Q3                      \(c\)                   Hatchback median 80；Sedan median 70；两组 IQR 都是 20

  Q3                      \(d\)                   Sedan 的 170 把均值向上拉，并大幅增加样本方差

  Q4                      \(a\)                   Graph A approximately symmetric；Graph B right-skewed

  Q4                      \(b\)                   Graph A closer to a normal distribution

  Q4                      \(c\)                   Graph B 长右尾表示模型低估部分 Sedan；+60 表示实际价格高于预测价格 RM60,000

  Q4                      \(d\)                   检查车辆品牌、型号、车龄、车况、配置及原始数据错误

  Q5                      \(a\)                   (P(S`\cap `{=tex}R)=)**0.09**

  Q5                      \(b\)                   (P(R)=)**0.25**；(P(A)=)**0.24**；(P(G)=)**0.51**；总和 **1.00**

  Q5                      \(c\)                   (P(S`\mid `{=tex}R)=)**0.36**；(P(S`\mid `{=tex}A)=)**0.50**；(P(S`\mid `{=tex}G)=)**0.18**

  Q5                      \(d\)                   (X`\sim `{=tex}Binomial(8,0.50))；(P(X=3)=)**0.21875 ≈ 0.22**
  ---------------------------------------------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

# 七、手写提交检查清单

## 内容检查

-   [ ] Q1 选择五个变量，且不使用示例变量 `fuel-type` 和 `wheel-base`。
-   [ ] Q1 每个变量写出 column name、observed
    value、description、variable type、measurement level 和
    justification。
-   [ ] Q1(b) 每个变量都推荐一个统计摘要和一个图，并说明原因。
-   [ ] Q2(a) 展示 mean、median、sample SD 的公式和计算过程。
-   [ ] Q2(b) 展示 Q1、Q2、Q3、IQR、lower fence、upper fence 和 outlier
    分类。
-   [ ] Q2(c) 画 frequency polygon 和 modified boxplot。
-   [ ] Q2(d) 解释右偏、排除离群值后的新 mean/median，以及 median
    为什么较稳健。
-   [ ] Q3(a) 两组都展示 mean、离差平方和和 sample variance。
-   [ ] Q3(b) 两组都展示 quartiles、IQR、outlier 判断，并画并排箱线图。
-   [ ] Q3(c) 使用 median 和 IQR 比较两组。
-   [ ] Q3(d) 解释 170 对 Sedan mean 和 variance 的影响。
-   [ ] Q4 的答案结合 PDF 第 5 页 Graph A 和 Graph B。
-   [ ] Q5(a) 使用联合概率。
-   [ ] Q5(b) 使用全概率定理并检查总和为 1。
-   [ ] Q5(c) 三种警报分别使用 Bayes' theorem。
-   [ ] Q5(d) 写出二项分布参数 n、p 和 exactly 3 的计算。

## 提交格式检查

-   [ ] 首页写两位组员姓名和学号。
-   [ ] 全部答案手写，字迹清楚。
-   [ ] 最终答案保留两位小数。
-   [ ] 图表有标题、横轴、纵轴、刻度和单位。
-   [ ] Q3 两组箱线图使用同一价格刻度。
-   [ ] 2026 年 12 月 9 日下午 5:00 前提交纸本。
-   [ ] 提交地点：上课时，或 N28 Level 4 Room 402-04 外的作业箱。

------------------------------------------------------------------------

# 八、常见失分点

1.  **Q2 样本标准差分母是 n−1。** 题目写 sample standard deviation，不是
    population standard deviation。
2.  **Q2 的 14.8 是 extreme outlier。** 先计算 1.5×IQR fence，再用 3×IQR
    outer fence 分类。
3.  **Q2 箱线图上须不能延伸到 14.8。** 最大非离群值是 8.4。
4.  **Q3 方差也要除以 n−1。** 不要把 sample variance 和 population
    variance 混淆。
5.  **Q3 Sedan 上须到 80，不是 170。** 170 单独标记为极端离群点。
6.  **Q4 正残差表示模型低估，不是高估。** 因为 residual = actual −
    predicted。
7.  **Q5(b) 要验证三种警报概率之和为 1。**
8.  **Q5(c) 不要混淆 (P(R`\mid `{=tex}S)) 和 (P(S`\mid `{=tex}R))。**
    后者才是题目要求的后验概率。
9.  **Q5(d) 使用 (P(S`\mid `{=tex}A)=0.50)，不要直接使用先验概率
    (P(S)=0.30)。**
10. **Q1 的观测值要以老师指定 CSV 为准。**
    不同版本可能有缺失值、列名或记录差异。

**完成。**
本文件提供完整题意、计算步骤、图表说明和英文参考答案。请结合课堂指定的统计方法及
CSV 文件，完成最终手写稿。
