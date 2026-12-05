# Chapter 2 描述性统计（Descriptive Statistics）—— 逐句翻译与知识点详解

> 课程：MCST1063 Statistics for Data Science（数据科学统计学）
> 课件作者：Dr Sharin Hazlin binti Huspi，Faculty of Computing（计算学院），UTM
> 文档结构说明：每页按「课件原文（英文）」→「逐句翻译（中文）」→「补充讲解（知识点详解）」组织。补充讲解是对课件内容的扩展解释；课件中计算错误、拼写或不严谨之处，以「⚠️ 课件标注」单独说明并给出正确结果。

---

## 章节概述

本章是全课程的计算核心，共五大板块：

1. **集中趋势（Central Tendency）**：均值、中位数、众数、中列数、加权均值，以及分布形状（偏态）；
2. **变异度量（Variation）**：极差、总体/样本方差与标准差、分组数据方差、变异系数；
3. **位置度量（Position）**：Z 分数、百分位数、四分位数与十分位数、箱线图、偏度与峰度；
4. **可视化（Visualization）**：分类数据（饼图、条形图、频数分布）与数值数据（点图、茎叶图、直方图、散点图、箱线图）的绘制与图形误用识别；
5. **探索性数据分析（EDA）**：线性（含残差与残差图）、同质性（方差齐性）、正态性（检验方法）三假设。

## 学习要点

- 会用原始数据与分组数据两套公式计算均值、中位数、众数、方差、标准差；
- 牢记样本方差除以 n−1（无偏估计）而总体方差除以 N；
- 会计算 Z 分数、百分位数（c=n×p/100 的进位规则）、四分位数，并绘制与解读箱线图（含 1.5×IQR 异常值规则）；
- 会用 CVar = s/x̄×100% 比较不同单位的波动；
- 能按数据类型选择图形（分类→饼图/条形图；数值→直方图/茎叶图/点图；双变量→散点图）并识别误导性图表；
- 能用残差图判断线性、用箱线图/检验判断方差齐性、用直方图/Q-Q 图/Shapiro-Wilk 等判断正态性。

---

## 第 1 页

**课件原文（英文）**

- Chapter 2: Descriptive Statistics
- Prepared by: Dr Sharin Hazlin binti Huspi
- Faculty of Computing, Innovating Sustainable Solutions
- MCST1063 | STATISTICS FOR DATA SCIENCE

**逐句翻译（中文）**

- 第二章：描述性统计
- 制作人：Dr Sharin Hazlin binti Huspi 博士
- 计算学院——以可持续方案推动创新
- MCST1063 | 数据科学统计学

**补充讲解（知识点详解）**

描述性统计回答第一章留下的第一个问题："手头这批数据长什么样？"本章的一切计算都只针对**已收集的数据本身**，不做任何向总体的外推——那是第三章之后的任务。

---

## 第 2 页

**课件原文（英文）**

- CHAPTER CONTENT
- Introduction
- Measures of Central Tendency: The mean / The median / The mode / The midrange / The weighted mean / Distribution shapes
- Measures of Variation: Range / Population variation & SD / Sample variation and SD / Variance and SD for grouped data
- Measures of Position: Standard scores / Percentiles / Quartiles and Deciles / Outliers / Skewness and kurtosis
- Visualization
- Exploratory Data Analysis: Linearity / Homogenity / Normality

**逐句翻译（中文）**

- 本章内容
- 导论
- 集中趋势度量：均值 / 中位数 / 众数 / 中列数 / 加权均值 / 分布形状
- 变异度量：极差 / 总体方差与标准差 / 样本方差与标准差 / 分组数据的方差与标准差
- 位置度量：标准分数 / 百分位数 / 四分位数与十分位数 / 离群值 / 偏度与峰度
- 可视化
- 探索性数据分析：线性 / 同质性 / 正态性

**补充讲解（知识点详解）**

- 目录可压缩成一句记忆口诀：**"中心—散布—位置—图形—三假设"**。
- "中心 + 散布"是描述一个分布的最低配置（第一章第 13 页预告过），"位置"与"图形"是升级工具，"三假设"（线性/同质/正态）则是通向回归与推断统计的桥。
- ⚠️ 课件标注："Homogenity" 拼写错误，应为 "Homogeneity"（同质性）。

---

## 第 3 页

**课件原文（英文）**

- INTRODUCTION（章节标题页）

**逐句翻译（中文）**

- 导论（章节标题页）

**补充讲解（知识点详解）**

本节（第 4–6 页）用两幅真实统计图引出"平均"与"散布"两个主题。

---

## 第 4 页

**课件原文（英文）**

（本页为两幅信息图：
1. Salaries and Wages（薪资）——马来西亚 2010–2018 年工资：Median salary (RM)（中位数工资）与 Mean salary (RM)（平均工资）逐年对比：2010 年中位 1,500 / 平均 1,936；2011 年 1,500/1,959；2012 年 1,556/2,052；2013 年 1,700/2,186；2014 年 1,800/2,377；2015 年 1,942/2,487；2016 年 2,000/2,657；2017 年 2,160/2,879；2018 年 2,308/3,087。每年平均工资都高于中位数工资。
2. COUNTRIES THAT CATCH UP ON THEIR SLEEP ON FRIDAYS（周五补觉的国家）——以色列 7h14m（+38 min）、瑞典 7h48m（+33 min）、希腊 7h21m（+27 min）、新西兰 7h45m（+16 min）、马来西亚 6h35m（+8 min）。报告基于 941,329 名 18–55 岁用户 2014 年 6 月 1 日至 2015 年 3 月 31 日的自愿睡眠数据。）

**逐句翻译（中文）**

见上括号内的逐条翻译。

**补充讲解（知识点详解）**

- 左图是本章最重要的一张"预告图"：**为什么每年平均工资都高于中位数？**因为工资分布右偏（少数高薪者把均值拉高，而中位数不受极端值影响）。这张图提前演示了本章第 62–66 页"偏态分布下均值>中位数"的结论。
- 右图是描述性统计的日常应用：把 94 万条睡眠记录汇总成 5 个国家的 5 个差值——"均值/中位数 + 图形"让海量数据变得可读。马来西亚人的平均就寝时间是 6 小时 35 分。
- 学习提示：看图先看图例（median vs mean）和坐标轴单位（RM、小时），再比较高低。

---

## 第 5 页

**课件原文（英文）**

- INTRODUCTION
- The word average is ambiguous.
- Several methods to obtain average.
- Measures of average also called measures of central tendency, includes, Mean, median, mode, midrange.

**逐句翻译（中文）**

- 导论
- "平均"这个词是有歧义的。
- 求平均有多种方法。
- 度量平均的指标也称为集中趋势度量，包括：均值、中位数、众数、中列数。

**补充讲解（知识点详解）**

- "average is ambiguous（平均有歧义）"的意思：日常说"平均"时，可能指均值（算术平均）、中位数（位置居中）、众数（最常见）甚至中列数（最大最小的中点）。新闻里"平均工资"若是均值，会被高收入群体拉高；若是中位数，更能代表"典型人"。
- 四种集中趋势度量的选择逻辑本章逐步展开：均值（最常用、受极端值影响）→ 中位数（抗极端值）→ 众数（可用于分类数据）→ 中列数（粗糙速算）。

---

## 第 6 页

**课件原文（英文）**

- INTRODUCTION
- The owner shop in Canada, should they just order size 8 for male?
- Data value are dispersed
- Measures of variation or measures of dispersion
- Range / Variance / Standard deviation

**逐句翻译（中文）**

- 导论
- 加拿大的一家鞋店主，是否应该只订购男款 8 码的鞋？
- 数据值是分散的。
- 变异度量（离散度量）：极差 / 方差 / 标准差。

**补充讲解（知识点详解）**

- 鞋店例子是"只知道平均还不够"的经典引子：即使男鞋平均尺码是 8，顾客的脚长是分散的——若只订 8 码，绝大多数顾客买不到鞋。**集中趋势 + 离散程度**必须配套使用才能描述分布。
- ⚠️ 课件标注："The owner shop in Canada" 语句不通，应为 "The owner of a shoe shop in Canada"（加拿大某鞋店的店主）。
- 三种变异度量的分工预告：极差（最粗糙）→ 方差/标准差（标准工具，本章主角）→ （后续还有变异系数）。

---

## 第 7 页

**课件原文（英文）**

- MEASURES OF CENTRAL TENDENCY（章节标题页）

**逐句翻译（中文）**

- 集中趋势度量（章节标题页）

**补充讲解（知识点详解）**

本节（第 8–28 页）依次讲均值、中位数、众数、中列数、加权均值，每种都分"原始数据"与"分组数据"两套算法。

---

## 第 8 页

**课件原文（英文）**

- MEASURES OF CENTRAL TENDENCY
- A measure of central tendency of a distribution is a numerical value that describes the central position of the data or how the data tend to build up in the center.
- Measurements: Mean / Mode / Median

**逐句翻译（中文）**

- 集中趋势度量
- 分布的集中趋势度量是一个描述数据中心位置、或数据如何向中心聚集的数值。
- 度量指标：均值 / 众数 / 中位数。

**补充讲解（知识点详解）**

- 定义中的关键短语是 "how the data tend to build up in the center"（数据向中心堆积的倾向）——集中趋势不是"把数据加工出来的数"，而是数据本身固有的聚集性质的一个代表值。
- 三者的适用性速查：均值（定距/定比数据）；中位数（定序及以上，抗极端值）；众数（任何数据，包括定类）。第一章的测量尺度理论在这里落地。

---

## 第 9 页

**课件原文（英文）**

- MEAN
- Mean is the sum of the observations divided by the number of observations.
- The most common measure of central tendency
- Sample: $\bar X$; Population: $\mu$
- The raw data: $\bar X=\dfrac{\sum x}{n}$
- Group data: $\bar X=\dfrac{\sum(f\times X_m)}{n}$

**逐句翻译（中文）**

- 均值
- 均值是全部观测值之和除以观测值个数。
- 最常用的集中趋势度量。
- 样本均值记作 $\bar X$；总体均值记作 $\mu$。
- 原始数据：$\bar X=\dfrac{\sum x}{n}$。
- 分组数据：$\bar X=\dfrac{\sum(f\times X_m)}{n}$（各组频数 × 组中值之和 ÷ n）。

**补充讲解（知识点详解））

- 符号系统必须焊死（第一章第 22 页的 parameter/statistic 之分的落地）：$\bar X$（样本均值，会变）vs $\mu$（总体均值，固定）。
- 分组均值公式的原理：**假设组内每个观测值都等于组中值 $X_m$**，用频数加权求和。这是"用中值近似"的普遍思想，代价是精度损失。
- 加权平均的视角：$\sum(f\times X_m)/n$ 就是"以频数为权重的加权平均"。凡是出现"频数、比例、学分"的求平均，都是加权平均的变形（如第 30 页之后的加权均值）。

---

## 第 10 页

**课件原文（英文）**

- EXAMPLE 1:
- Increasing joint extension is one goal of athletic trainers. In a study to investigate the effect of a therapy that uses ultrasound and stretching, passive knee extension was measured after treatment. Passive knee extension (in degrees) is given for each of 10 participants in the study (59, 46, 64, 49, 56, 70, 45, 52, 63, 52).
- $\mu=\dfrac{59+46+64+49+56+70+45+52+63+52}{10}=55.6$

**逐句翻译（中文）**

- 例 1
- 增加关节活动度是运动防护师的目标之一。在一项研究超声波加拉伸疗法效果的研究中，治疗后测量了被动膝关节伸展度。10 名参与者的被动膝伸展角度（单位：度）为（59, 46, 64, 49, 56, 70, 45, 52, 63, 52）。
- 均值 = 556/10 = **55.6 度**。

**补充讲解（知识点详解）**

- 验算：总和 = 59+46+64+49+56+70+45+52+63+52 = 556，556/10 = 55.6 ✓。
- ⚠️ 课件标注：这里 10 名参与者只是研究的一个**样本**，严格说应记为 $\bar X=55.6$ 而非 $\mu$。课件用 μ 属于符号不严谨，数值本身正确。考试若区分总体/样本符号，需注意。
- 读题背景：这是一个"治疗前/后对比"研究的描述性部分——先算均值给出水平感，之后才谈疗法是否有效（推断问题）。

---

## 第 11 页

**课件原文（英文）**

- EXAMPLE 2: Mean for Grouped Data
- Given data below for the distribution of the miles that 20 randomly selected runners ran during a given week:
- Class boundary / Frequency: 5.5–10.5: 1; 10.5–15.5: 2; 15.5–20.5: 3; 20.5–25.5: 5; 25.5–30.5: 4; 30.5–35.5: 3; 35.5–40.5: 2
- 计算表：Class / Frequency(f) / Midpoint(Xm) / f×Xm：组中值分别为 8, 13, 18, 23, 28, 33, 38；f×Xm 依次为 8, 26, 54, 115, 112, 66, 76；SUM: 20, 457
- Mean: 457/20 = 22.85

**逐句翻译（中文）**

- 例 2：分组数据的均值
- 20 名随机选取的跑者一周跑量的分布如下（组界/频数）：5.5–10.5: 1；10.5–15.5: 2；15.5–20.5: 3；20.5–25.5: 5；25.5–30.5: 4；30.5–35.5: 3；35.5–40.5: 2。
- 组中值 Xm =（组下界+组上界）/2：8, 13, 18, 23, 28, 33, 38。
- f×Xm 依次为：8, 26, 54, 115, 112, 66, 76，合计 457；均值 = 457/20 = 22.85 英里。

**补充讲解（知识点详解）**

- ⚠️ 课件标注（本页计算有误，须修正）：
  - 第 6 组（30.5–35.5，f=3）的 f×Xm 应为 3×33 = **99**，课件写成 66（66 = 22×3，疑似误用了中值 22）；
  - 因此总和应为 8+26+54+115+112+99+76 = **490**，而非 457；
  - 正确的分组均值 = 490/20 = **24.5 英里**，课件答案 22.85 错误。
- 方法本身（组中值法）是标准做法，考试请按正确数值 24.5 计算，并记住课件此表的错误来源。
- 组中值为什么取（下界+上界）/2：组界 5.5、10.5 之间宽度为 5，中点 8 正好覆盖组内全部可能取值的中心。**组界取 .5 结尾**是为了让离散的观测值（如整数英里）明确归组、不落在边界上——这是连续型分组的设计惯例。

---

## 第 12 页

**课件原文（英文）**

- MEDIAN
- The halfway point in a data set.
- The data must be arranged in order, called data array.
- Specific value in the data set or will fall between two values.
- 1. Raw data: median = [number of data points]/2
- 2. Grouped data:（下一页公式）

**逐句翻译（中文）**

- 中位数
- 数据集的"中点"。
- 数据必须先按顺序排列（称为数据阵列，data array）。
- 中位数可能是数据集中的某个具体值，也可能落在两个值之间。
- 原始数据：中位数位置 = 数据点个数/2（n 为奇数取中间那个值；n 为偶数取中间两值的平均）。
- 分组数据：见下一页公式。

**补充讲解（知识点详解）**

- 求中位数的固定流程：**排序 → 定位置 → 取值**。n 为奇数：取第 (n+1)/2 个值；n 为偶数：取第 n/2 与第 n/2+1 个值的平均。
- 课件把位置写成 [number of data points]/2，注意这是**位置**公式不是值本身——初学者常把"位置"当"数值"。
- 中位数的第一大优点：对极端值**完全不敏感**（只看排序位置）。这使它成为收入、房价等右偏数据的首选（第 4 页工资图中位数低于均值正是这个道理）。

---

## 第 13 页

**课件原文（英文）**

- EXAMPLE 3
- Find the median for the ages of seven preschool children. The ages are 1, 3, 4, 2, 3, 5, 1
- 1, 1, 2, 3, 3, 4, 5 → median = 3

**逐句翻译（中文）**

- 例 3
- 求 7 名学龄前儿童年龄的中位数。年龄为 1, 3, 4, 2, 3, 5, 1。
- 排序后：1, 1, 2, 3, 3, 4, 5 → 中位数 = 3。

**补充讲解（知识点详解）**

- n=7（奇数），中位数位置 = (7+1)/2 = 第 4 个值 = 3 ✓。
- 注意重复值不影响中位数：两个 1、两个 3 都按位置各自计数。
- 若此题改求均值：(1+1+2+3+3+4+5)/7 = 19/7 ≈ 2.71，与中位数 3 不同——当分布对称时两者接近，偏态时分离（第 66 页图）。

---

## 第 14 页

**课件原文（英文）**

- EXAMPLE 4
- The number of cloudy days for the top ten cloudiest cities is shown, find the median. 209, 223, 211, 227, 213, 240, 211, 229, 212 What the answer?
- 209, 211, 211, 212, 213, 223, 227, 229, 240

**逐句翻译（中文）**

- 例 4
- 十大最多阴天城市的阴天数如下，求中位数。209, 223, 211, 227, 213, 240, 211, 229, 212。答案是什么？
- 排序后：209, 211, 211, 212, 213, 223, 227, 229, 240（共 9 个数）→ 中位数 = 213。

**补充讲解（知识点详解）**

- ⚠️ 课件标注：标题说"十大（top ten）城市"，但实际只列了 **9 个**数值。按给出的 9 个数计算：n=9（奇数），中位数位置 = 第 5 个值 = **213**。若题目本意是 10 个数（缺一个），答案会不同——考试请以实际给出的 9 个数为准。
- 本题演示偶数/奇数情形的区别：9 个数时中位数直接就是第 5 个值（213），不需要平均。

---

## 第 15 页

**课件原文（英文）**

- MEDIAN FOR GROUPED DATA
- Estimated Median = $L+\dfrac{\frac{n}{2}-B}{G}\times W$
- Where: L: lower class boundary of the group containing the median（中位数组的下组界）
- n: total number of values（总频数）
- B: cumulative frequency of the group before the median group（中位数组之前各组的累计频数）
- G: frequency of the median group（中位数组的频数）
- W: the group width（组距）

**逐句翻译（中文））

- 分组数据的中位数
- 估计中位数 = $L+\dfrac{\frac{n}{2}-B}{G}\times W$
- 其中：L 为中位数所在组的下组界；n/2 为中位数位置；B 为中位数组之前各组的累计频数；G 为中位数组的频数；W 为组距。

**补充讲解（知识点详解）**

- 公式的几何直觉（必须建立）：假设中位数组内的 G 个观测值**均匀铺满**该组宽度 W。中位数位置在累计第 n/2 个，而中位数组之前已有 B 个，因此需要在组内再"走" (n/2−B) 个 → 占组宽的比例 (n/2−B)/G → 距下组界的距离 = 该比例 × W。加上 L 即为中位数。
- 计算五步：① 算累计频数；② 定 n/2 落在哪一组（第一个累计频数 ≥ n/2 的组）；③ 写出 L、B、G、W；④ 代公式；⑤ 结果单位与数据一致。
- 易错点：B 是"之前各组"的累计，**不含**中位数组自己；组界要用 .5 型边界（连续分组）。

---

## 第 16 页

**课件原文（英文）**

- EXAMPLE 5: Median for Grouped Data
- We grew fifty baby carrots using special soil. We dig them up and measure their lengths (to the nearest mm) and group the results:
- Length (mm) / Frequency: 149.5–154.5: 5; 154.5–159.5: 2; 159.5–164.5: 6; 164.5–169.5: 8; 169.5–174.5: 9; 174.5–179.5: 11; 179.5–184.5: 6; 184.5–189.5: 3

**逐句翻译（中文）**

- 例 5：分组数据的中位数
- 我们用特殊土壤种了 50 根迷你胡萝卜，挖出后测量长度（精确到毫米）并分组：
- 长度(mm)/频数：149.5–154.5: 5；154.5–159.5: 2；159.5–164.5: 6；164.5–169.5: 8；169.5–174.5: 9；174.5–179.5: 11；179.5–184.5: 6；184.5–189.5: 3。

**补充讲解（知识点详解）**

- 本例与例 2 的分组风格一致（组界 .5 结尾、组距 5）。50 根胡萝卜长度是连续型数据（测量值），分组后原始信息丢失，只能"估计"中位数——课件标题中的 "Estimated（估计的）" 正是这个含义。
- 解题第一步永远是**累加频数**（下一页给出），拿到累计表才能定位中位数组。

---

## 第 17 页

**课件原文（英文）**

- Length (mm) / Frequency / Cumulative: 149.5–154.5: 5/5; 154.5–159.5: 2/7; 159.5–164.5: 6/13; 164.5–169.5: 8/21; 169.5–174.5: 9/30; 174.5–179.5: 11/41; 179.5–184.5: 6/47; 184.5–189.5: 3/50
- L=169.5, W=174.5−169.5=5, B=21, G=9, n=50, 50/2=25
- M = 171.722

**逐句翻译（中文）**

- 累计频数表如上（5, 7, 13, 21, 30, 41, 47, 50）。
- n/2 = 25，落在累计频数首次 ≥25 的组，即 169.5–174.5（累计 30）。
- L=169.5，B=21（前四组累计），G=9，W=5。
- 估计中位数 = 169.5 + (25−21)/9 × 5 = 169.5 + 20/9 = **171.72 mm**。

**补充讲解（知识点详解）**

- 逐步验算：(25−21)/9 = 4/9 ≈ 0.444；0.444×5 = 2.222；169.5+2.222 = 171.72 ✓（课件写 171.722，正确）。
- 直觉检查：累计到第 4 组已有 21 根，还差 4 根到"半数 25"；该组 9 根均匀铺 5 mm，每根占 5/9 mm，走 4 根即 20/9≈2.2 mm——中位数就在组内偏下的位置，171.7 合理。
- 学习提示：先判断 25 落哪一组（不能直接看频数最大的组！），是这类题的第一失分点。

---

## 第 18 页

**课件原文（英文）**

- MODE
- The value that occurs most often in the data set.
- A data can be one mode, 2 modes or no mode at all
- 1. Raw data
- 2. Grouped data: The modal class is the class with the largest frequency

**逐句翻译（中文）**

- 众数
- 数据集中出现次数最多的值。
- 一组数据可以有一个众数、两个众数（双众数）或没有众数。
- 原始数据：直接找出出现最多的值。
- 分组数据：频数最大的组称为众数组（modal class）。

**补充讲解（知识点详解）**

- 众数的独特优势：**唯一可用于定类数据**的集中趋势指标（"最受欢迎的血型""最常见的品牌"）。定距数据也可以用，但只有当某个值重复出现时众数才存在。
- 三种情形要会判别：单众数（unimodal）、双众数（bimodal，如第 19 页例 6）、无众数（所有值只出现一次）。
- 分组数据只能给"众数组"（哪个组最多），要更精确的众数值需用下一页的插值公式。

---

## 第 19 页

**课件原文（英文）**

- EXAMPLE 6
- Eleven different automobiles were tested at a speed of 15 miles per hour for stopping distance. The data, in feet, are shown below. Find the mode.
- 15, 18, 18, 18, 20, 22, 24, 24, 24, 26, 26

**逐句翻译（中文）**

- 例 6
- 11 辆不同汽车以 15 英里/小时的速度测试刹车距离（单位：英尺）。数据如下，求众数。
- 15, 18, 18, 18, 20, 22, 24, 24, 24, 26, 26。

**补充讲解（知识点详解））

- 频数清点：18 出现 3 次，24 出现 3 次，26 出现 2 次，其余各 1 次。
- 答案：**双众数（bimodal）：18 与 24 英尺**。
- 这个例子解释了第 18 页"可以有 2 个众数"——当两个值并列最多时，数据有两个众数。若写成"众数是 18 或 24"不如"众数为 18 和 24"严谨。
- 顺带：均值 = (15+18×3+20+22+24×3+26×2)/11 = 233/11 ≈ 21.2，与两个众数都不重合——双峰数据的均值落在两峰之间的"无人区"，代表性差。

---

## 第 20 页

**课件原文（英文））

- EXAMPLE 7
- Find the modal class for the frequency distribution for miles of 20 runners ran in one week:
- Class boundary / Frequency: 5.5–10.5: 1; 10.5–15.5: 2; 15.5–20.5: 3; 20.5–25.5: 5; 25.5–30.5: 4; 30.5–35.5: 3; 35.5–40.5: 2

**逐句翻译（中文）**

- 例 7
- 求 20 名跑者一周跑量频数分布的众数组：
- 频数依次为 1, 2, 3, 5, 4, 3, 2 → 最大频数 5 出现在 20.5–25.5 组。
- **众数组 = 20.5–25.5 英里组**。

**补充讲解（知识点详解）**

- 众数组的判定只需"扫一眼频数最大值"——本例 5 在 20.5–25.5 组。若只需粗略描述，报"众数组"即可。
- 若需要更精确的"估计众数"（组内具体位置），用下一页的插值公式——它同样基于"左右邻组频数对比"的逻辑。

---

## 第 21 页

**课件原文（英文））

- MODE FOR GROUPED DATA
- estimated Mode = $L+\dfrac{f_m-f_{m-1}}{(f_m-f_{m-1})+(f_m-f_{m+1})}\times W$
- Where: L: the lower class boundary of the modal group
- fm−1: frequency of the group before the modal group
- fm: frequency of the modal group
- fm+1: frequency of the group after the modal group
- w: group width

**逐句翻译（中文）**

- 分组数据的众数
- 估计众数 = $L+\dfrac{f_m-f_{m-1}}{(f_m-f_{m-1})+(f_m-f_{m+1})}\times W$
- 其中：L 为众数组的下组界；fm−1 为众数组前一组的频数；fm 为众数组的频数；fm+1 为众数组后一组的频数；W 为组距。

**补充讲解（知识点详解）**

- 公式的几何直觉：众数在组内的位置由**左右邻组的"拉力"**决定——左邻组频数越大，众数被拉向组左侧；右邻组频数越大，被拉向右侧。分母是两个"频数差"之和，分子是"左差"。若左邻=右邻（对称），分子分母相等、比值为 1/2，众数落在组中点——完全符合直觉。
- 特例：若 fm−1 = fm（左邻与众数组等频），分子为 0，估计众数 = L（组下界）；边界情形要用常识判断合理性。
- 易错点：分子只有**左差**（fm−fm−1），分母是**左差+右差**；W 是组距而非频数。

---

## 第 22 页

**课件原文（英文）**

- EXAMPLE 7: Mode for Grouped Data
- We grew fifty baby carrots using special soil. We dig them up and measure their lengths (to the nearest mm) and group the results:
- Length (mm) / Frequency: 149.5–154.5: 5; 154.5–159.5: 2; 159.5–164.5: 6; 164.5–169.5: 8; 169.5–174.5: 9; 174.5–179.5: 11; 179.5–184.5: 6; 184.5–189.5: 3

**逐句翻译（中文）**

- 例 7：分组数据的众数
- 50 根迷你胡萝卜长度分组同例 5：频数 5, 2, 6, 8, 9, 11, 6, 3。

**补充讲解（知识点详解）**

- 最大频数 11 → 众数组 = 174.5–179.5；下一页代入公式计算。
- 注意此时众数组**不是**中位数组（中位数组是 169.5–174.5）——分布略右偏时众数通常小于中位数（本例即如此），与第 63 页偏度理论呼应。

---

## 第 23 页

**课件原文（英文）**

- Length (mm) / Frequency: …；L=174.5, W=5, Fm=11, Fm−1=9, Fm+1=6
- Mod = 176.43

**逐句翻译（中文）**

- 代入：L=174.5，W=5，fm=11，fm−1=9，fm+1=6。
- 估计众数 = 174.5 + (11−9)/[(11−9)+(11−6)] × 5 = 174.5 + 2/7 × 5 = **175.93 mm**。
- 课件给出 Mod = 176.43。

**补充讲解（知识点详解）**

- ⚠️ 课件标注（计算错误）：按公式正确计算为 174.5 + (2/7)×5 = 174.5 + 1.4286 = **175.93**，课件答案 176.43 错误（差值恰好 0.5，疑似在组内距离或组界上取整出错）。
- 三种集中趋势对比（本例）：均值（按正确数据计算约 170.3）< 中位数 171.72 < 众数 175.93 —— 等等，这个顺序值得分析：均值（24.5 那例）不是本例。本例胡萝卜数据：均值 = Σ(f×Xm)/50 = (5×152+2×157+6×162+8×167+9×172+11×177+6×182+3×187)/50 = (760+314+972+1336+1548+1947+1092+561)/50 = 8530/50 = **170.6**。所以均值 170.6 < 中位数 171.72 < 众数 175.93，均值 < 中位数 < 众数 → **左偏（负偏）分布**。这与"众数组在中位数组右侧"一致。
- 学习提示：考试遇到此题按 175.93 作答，并可注明课件 176.43 有误。

---

## 第 24 页

**课件原文（英文）**

- THE MIDRANGE
- Rough estimate of the middle.
- Very rough estimate of the average
- Effected by one extremely high or low value.
- MR = (lowest value + highest value)/2

**逐句翻译（中文）**

- 中列数
- 对"中间位置"的粗略估计。
- 对平均数的非常粗略的估计。
- 极易受一个极高或极低的值影响。
- 中列数 MR =（最小值 + 最大值）/2

**补充讲解（知识点详解）**

- 中列数只用两个端点值，计算最快，但**两个极端值完全主导结果**——优点缺点同源。
- 适用场景：数据两端可靠且对称时（如物理测量范围、温度极值）作为速算；正式分析中很少单独使用。
- 对比记忆：均值用**全部**数据（稳健但算得慢）、中位数用**中间位置**（抗极端值）、中列数用**两端**（最脆弱）。下面两例（第 25、26 页）专们演示它的脆弱性。

---

## 第 25 页

**课件原文（英文）**

- EXAMPLE 8:
- In the last two winter seasons, the city Brownsville, Minnesota, reported these numbers of water-line breaks per month: 2, 3, 6, 8, 4, 1. Find the midrange.
- MR = (1+8)/2 = 4.5

**逐句翻译（中文）**

- 例 8
- 明尼苏达州布朗斯维尔市在过去两个冬季报告的每月水管破裂次数为：2, 3, 6, 8, 4, 1。求中列数。
- MR = (1+8)/2 = **4.5 次**。

**补充讲解（知识点详解）**

- 验算：最小值 1、最大值 8，(1+8)/2 = 4.5 ✓。
- 参考：此数据的均值 = (2+3+6+8+4+1)/6 = 24/6 = 4.0，中位数 = (3+4)/2 = 3.5——三者接近，说明该分布较对称、无极端值，此时中列数尚可用。

---

## 第 26 页

**课件原文（英文）**

- EXAMPLE 9:
- Suppose the numbers of water-line breaks per month: 2, 3, 6, 16, 4, 1. Find the midrange.
- MR = (1+16)/2 = 8.5

**逐句翻译（中文））

- 例 9
- 假设每月水管破裂次数为：2, 3, 6, 16, 4, 1。求中列数。
- MR = (1+16)/2 = **8.5 次**。

**补充讲解（知识点详解）**

- 与例 8 只差一个数（8→16），中列数从 4.5 飙到 8.5——**一个极端值让它几乎翻倍**，而均值只从 4.0 升到 5.33，中位数仍是 3.5 不变。
- 这组对照实验清楚展示了三种指标对极端值的敏感度排序：**中列数 > 均值 > 中位数**（众数也不受影响）。这正是"收入报告用中位数"的原因。

---

## 第 27 页

**课件原文（英文）**

- MEASURES OF CENTRAL TENDENCY（章节过渡页，无正文）

**逐句翻译（中文））

- 集中趋势度量（过渡页）

**补充讲解（知识点详解）**

过渡页。接下来第 28 页用一个开放组距的例子收尾，提醒分组的局限性。

---

## 第 28 页

**课件原文（英文）**

- Can we calculate the exact mean number of death from this table?
- If you were designing a survey, would you use open-ended classes? Why or why not?

**逐句翻译（中文）**

- 我们能从这张表计算出死亡人数的精确均值吗？
- 如果由你来设计调查，你会使用开放式组距吗？为什么或为什么不？

**补充讲解（知识点详解）**

- 配图（课件原图）是一张含 "**more than X**"（超过某值）这类**开放式组距（open-ended class）**的频数表。开放式组没有上界，**无法确定组中值**，因此分组均值公式失效——这正是第一问的答案：**不能**。
- 第二问的讨论要点：设计问卷/频数表时，开放组的优点是兜住极端值、保护隐私（如收入">100k"）；缺点是丢失信息、无法算均值/方差。折中方案：把最极端的组拆细一点，或按数据分析需求提前规划组距。
- 学习提示：这是典型的"讨论题"考法——答题要点 = 开放组无组中值 → 均值方差不可算 → 设计上尽量避免（除非确需兜底）。

---

## 第 29 页

**课件原文（英文）**

- MEASURES OF VARIATION（章节标题页）

**逐句翻译（中文））

- 变异度量（章节标题页）

**补充讲解（知识点详解）**

本节（第 30–43 页）讲极差、总体/样本方差与标准差、分组方差、变异系数。这是本章计算量最大的板块，公式必须分清"总体"与"样本"两套。

---

## 第 30 页

**课件原文（英文）**

- MEASURES OF VARIATION
- RANGE
- The simplest measurement: R = highest value − lowest value
- EXAMPLE 10: Salary for the staff of the XYZ manufacturing company are shown here:
  - Owner $100,000; Manager $40,000; Sales Representative $30,000; Workers $25,000; Clerks $15,000; Assistant manager $18,000
  - Find the range.

**逐句翻译（中文）**

- 变异度量
- 极差
- 最简单的度量：R = 最大值 − 最小值。
- 例 10：XYZ 制造公司员工的工资如下：老板 100,000 美元；经理 40,000；销售代表 30,000；工人 25,000；文员 15,000；副经理 18,000。求极差。

**补充讲解（知识点详解）**

- R = 100,000 − 15,000 = **85,000 美元**。
- 极差的两大缺陷在此暴露无遗：
  1. **只依赖两个端点**——老板一个人的工资决定了 92% 的极差，中层与工人的分布信息完全丢失；
  2. **不能跨样本量比较**——n 越大，极差倾向于越大（更容易撞上极端值）。
- 它的价值：快速检查数据录入错误（极差异常大 → 可能混入错值）以及给后续的方差计算提供"数据跨度"的第一印象。

---

## 第 31 页

**课件原文（英文）**

- POPULATION'S VARIANCE
- Rounding rule: the final answer should be rounded to one or more decimal place than the original data
- $\sigma^2=\dfrac{\sum(X-\mu)^2}{N}$
- X: individual value; μ: population mean; N: population size

**逐句翻译（中文））

- 总体方差
- 舍入规则：最终答案应比原始数据多保留一位或更多小数。
- 总体方差 $\sigma^2=\dfrac{\sum(X-\mu)^2}{N}$
- 其中 X 为个体取值，μ 为总体均值，N 为总体容量。

**补充讲解（知识点详解）**

- 方差的思想三步：① 算每个值与均值的偏差 (X−μ)；② 平方（消除正负抵消、放大离群点）；③ 平均（除以 N）。
- 为什么平方而不是取绝对值：平方在数学上可微、可分解（后面方差分析的分解定理都依赖平方和的可加性），绝对值不可微、难处理。
- 单位问题：方差单位是原单位的**平方**（如"美元²"），不便解释——这就是标准差存在的理由（下一页）。
- 舍入规则记忆：原始数据 2 位小数 → 结果至少保留 3 位。

---

## 第 32 页

**课件原文（英文））

- POPULATION'S STANDARD DEVIATION
- STANDARD DEVIATION: Square root of the variance
- $\sigma=\sqrt{\sigma^2}=\sqrt{\dfrac{\sum(X-\mu)^2}{N}}$

**逐句翻译（中文））

- 总体标准差
- 标准差：方差的平方根。
- $\sigma=\sqrt{\dfrac{\sum(X-\mu)^2}{N}}$

**补充讲解（知识点详解）**

- 标准差 = 方差开根号 → 单位回到原单位，解释性恢复："平均而言，数据偏离均值约 σ 个单位"。
- 两个方向的直觉：σ=0 → 所有值等于均值（无变异）；σ 越大 → 数据越散。第一章第 24 页的定义在此获得计算工具。
- σ 的三大后续用途（伏笔）：① 变异系数的分子（第 41 页）；② Z 分数的分母（第 46 页）；③ 正态分布的形状参数（第三章）。

---

## 第 33 页

**课件原文（英文）**

- SAMPLE VARIANCE AND STANDARD DEVIATION
- Sample is small (usually less than 30).
- Variance: Divide by (n-1):
  - giving slightly larger value
  - An unbiased estimate of the population variance
- mean (x̄) cannot mix with variance (s²) – why?
- $s^2=\dfrac{\sum(X-\bar X)^2}{n-1}$
- x̄: sample mean; n: sample size

**逐句翻译（中文）**

- 样本方差与标准差
- 样本通常较小（一般少于 30）。
- 样本方差：除以 (n−1)：
  - 得到略大的值；
  - 是总体方差的无偏估计。
- 注意：均值 (x̄) 不能与方差 (s²) 混用——为什么？
- $s^2=\dfrac{\sum(X-\bar X)^2}{n-1}$
- x̄ 为样本均值，n 为样本容量。

**补充讲解（知识点详解）**

- **为什么除以 n−1 而不是 n？**这是本章最常考的概念题，三层理由：
  1. **偏差修正**：计算 s² 时用的是 x̄ 而非真值 μ。数据点天然"贴近自己的均值"（∑(X−x̄)² 在所有以常数 c 为中心的平方和中**最小**），因此除以 n 会**低估**总体方差；除以 n−1 恰好补偿，使 E[s²]=σ²（无偏）。
  2. **自由度**：n 个偏差 (X−x̄) 受 ∑(X−x̄)=0 约束，只有 n−1 个能自由变化——所以只有 n−1 个"信息单位"。
  3. **n 小效应大**：n=5 时除以 n 比除以 n−1 低估 20%；n 大时两者趋同。
- "x̄ cannot mix with variance" 的含义提醒：公式分子必须用 x̄（样本自己的均值），分母必须用 n−1——两处错任何一处，整个计算报废。
- 最后一问 "why?" 的答案：因为样本均值 ≠ 总体均值，混用会系统性低估。

---

## 第 34 页

**课件原文（英文）**

- MEASURES OF VARIATION
- Sample standard deviation
- $s=\sqrt{s^2}=\sqrt{\dfrac{\sum(X-\bar X)^2}{n-1}}$

**逐句翻译（中文）**

- 变异度量
- 样本标准差
- $s=\sqrt{\dfrac{\sum(X-\bar X)^2}{n-1}}$

**补充讲解（知识点详解）**

- 符号对仗表（考试速查）：

  | | 总体 | 样本 |
  |---|---|---|
  | 均值 | μ | x̄ |
  | 容量 | N | n |
  | 方差 | σ²（除以 N） | s²（除以 n−1） |
  | 标准差 | σ | s |

- 计算标准差的完整工序：求均值 → 逐个求偏差 → 平方 → 求和 → 除以 (n−1) → 开根号。建议列三列表（X | X−x̄ | (X−x̄)²）防错。

---

## 第 35 页

**课件原文（英文）**

- EXAMPLE 11:
- Find the variance and standard deviation for the data set for brand A as follows (kg): 10, 60, 50, 30, 40, 20

**逐句翻译（中文））

- 例 11
- 求 A 品牌数据集（单位 kg）的方差与标准差：10, 60, 50, 30, 40, 20。

**补充讲解（知识点详解）**

- 完整计算：
  - x̄ = (10+60+50+30+40+20)/6 = 210/6 = 35；
  - 偏差：−25, 25, 15, −5, 5, −15；平方和 = 625+625+225+25+25+225 = 1750；
  - s² = 1750/5 = **350 kg²**；s = √350 ≈ **18.71 kg**。
- 这组数据来自教材"止痛药起效时间"的对比案例（品牌 A vs 品牌 B）：A 的标准差非常大（相当于均值的 53%）——说明 A 药疗效极不稳定。
- 学习提示：方差单位是 kg²，报告时写标准差（kg）更直观。

---

## 第 36 页

**课件原文（英文）**

- EXAMPLE 12:
- Find the variance and standard deviation for brand B pain data set. The months were: 35, 45, 30, 35, 40, 25

**逐句翻译（中文））

- 例 12
- 求 B 品牌止痛数据集的方差与标准差：35, 45, 30, 35, 40, 25。

**补充讲解（知识点详解）**

- 完整计算：
  - x̄ = (35+45+30+35+40+25)/6 = 210/6 = 35；
  - 偏差：0, 10, −5, 0, 5, −10；平方和 = 0+100+25+0+25+100 = 250；
  - s² = 250/5 = **50**；s = √50 ≈ **7.07**。
- **对比结论**：两品牌均值完全相同（35），但 B 的标准差（7.07）远小于 A（18.71）——均值相同、波动悬殊。若你是病人，选 B：疗效稳定可预期。这个对比正是"变异度量为什么必要"的最佳答案。
- 技巧：均值相同的两组数据，方差大者更"散"；下一节的变异系数进一步处理"均值不同"的情形。

---

## 第 37 页

**课件原文（英文）**

- EXAMPLE 13:
- Find the sample variance and standard deviation for the amount of European auto sales for a sample of 6 years shown. The data are in millions of dollars: 11.2, 11.9, 12.0, 12.8, 13.4, 14.3

**逐句翻译（中文））

- 例 13
- 求某欧洲汽车销售额样本（6 年数据，单位：百万美元）的样本方差与标准差：11.2, 11.9, 12.0, 12.8, 13.4, 14.3。

**补充讲解（知识点详解）**

- 完整计算：
  - x̄ = (11.2+11.9+12.0+12.8+13.4+14.3)/6 = 75.6/6 = 12.6；
  - 偏差：−1.4, −0.7, −0.6, 0.2, 0.8, 1.7；平方和 = 1.96+0.49+0.36+0.04+0.64+2.89 = 6.38；
  - s² = 6.38/5 = **1.276**；s = √1.276 ≈ **1.13（百万美元）**。
- 本例演示**小数数据的舍入纪律**（第 31 页规则）：原始数据 1 位小数 → 中间过程多保留，最终 s² 保留 3 位、s 保留 2 位。
- 数据逐年上升（11.2→14.3）说明含趋势成分——这样的时序数据算出的方差混合了"趋势波动"，提示后续应做时间序列分析而非静态方差分析。

---

## 第 38 页

**课件原文（英文）**

- VARIANCE AND STANDARD DEVIATION FOR GROUPED DATA
- Use midpoint of each class
- The procedure still the same as for raw data
- $s^2=\dfrac{\sum f\cdot X_m^2-\frac{(\sum f\cdot X_m)^2}{n}}{n-1}$

**逐句翻译（中文））

- 分组数据的方差与标准差
- 用每组的组中值代替组内观测值。
- 计算步骤与原始数据相同。
- $s^2=\dfrac{\sum f\cdot X_m^2-\frac{(\sum f\cdot X_m)^2}{n}}{n-1}$

**补充讲解（知识点详解））

- 这是**计算公式（computational formula）**，与定义公式 $\sum f(X_m-\bar X)^2/(n-1)$ 数学等价但免去了逐项求偏差，表格化计算更快。
- 公式解读：$\sum f\cdot X_m^2$ = 各组（频数×中值平方）之和；$(\sum f\cdot X_m)^2/n$ = "总和平方除以 n"即均值的修正项；差值除以 n−1 得样本方差。
- 精度警告：分组方差用组中值近似，**总是与真实方差有出入**（组内变异被抹平）——数据组数越少、组距越宽，误差越大。
- ⚠️ 注意与第 11 页的错误联动：该跑者数据 Σf·Xm 应为 490（课件误为 457），这会影响本页公式的结果（见第 39–40 页详解）。

---

## 第 39 页

**课件原文（英文）**

- EXAMPLE 14:
- Find the variance and the standard deviation for the frequency distribution of the following data. The data represent the number of miles that 20 runners ran during one week:
- Class boundary / Frequency: 5.5–10.5: 1; 10.5–15.5: 2; 15.5–20.5: 3; 20.5–25.5: 5; 25.5–30.5: 4; 30.5–35.5: 3; 35.5–40.5: 2

**逐句翻译（中文））

- 例 14
- 求 20 名跑者一周跑量频数分布的方差与标准差（分组同例 2）。

**补充讲解（知识点详解）**

- 需要的表格列：A 组段、B 频数 f、C 组中值 Xm、D f·Xm、E f·Xm²（下一页给出表格框架）。
- 正确数据（⚠️ 课件表格有误，以下为修正值）：
  - Xm = 8, 13, 18, 23, 28, 33, 38；
  - f·Xm = 8, 26, 54, 115, 112, **99**（课件误写 66）, 76，**Σf·Xm = 490**（课件误写 457）；
  - f·Xm² = 1×64 + 2×169 + 3×324 + 5×529 + 4×784 + 3×1089 + 2×1444 = 64+338+972+2645+3136+3267+2888 = **13310**；
  - s² = [13310 − 490²/20]/19 = (13310 − 12005)/19 = 1305/19 ≈ **68.68**；s ≈ **8.29 英里**。
- 注意：若沿用课件错误的 457，会得到 (13310−10442.45)/19 ≈ 150.9 的荒谬方差——这是连锁错误的典型案例，务必先修正均值表。

---

## 第 40 页

**课件原文（英文）**

- MEASURES OF VARIATION
- （计算表框架）A: Class；B: Frequency (f)；C: Midpoint (Xm)；D: f·Xm；E: f·Xm²
- 5.5–10.5 … 35.5–40.5；f = 1, 2, 3, 5, 4, 3, 2；总计 20

**逐句翻译（中文）**

- 计算表列说明：A 组段 / B 频数 / C 组中值 / D 频数×中值 / E 频数×中值平方；总频数 20。

**补充讲解（知识点详解））

- 本页是例 14 的表格框架。填表顺序自左向右：先 C（中值），再 D=C×B，最后 E=C×D（即 C²×B）；D 列合计用于均值与公式第二项，E 列合计用于公式第一项。
- 填表防错三查：① Σf=20（与题目一致）；② 每组 D=C×B 单独验算；③ Xm=(下界+上界)/2 逐组核对。
- 按第 39 页修正后的数据完成全表后：Σf·Xm=490、Σf·Xm²=13310 → s²≈68.68、s≈8.29。

---

## 第 41 页

**课件原文（英文））

- MEASURES OF VARIATION
- COEFFICIENT OF VARIATION
- Want to compare standard deviations the units are different.
- For sample: CVar = (s/x̄)×100%
- For Population: CVar = (σ/μ)×100%

**逐句翻译（中文））

- 变异度量
- 变异系数
- 当单位不同时，想比较标准差（直接比较无意义）。
- 样本：CVar = (s/x̄)×100%；总体：CVar = (σ/μ)×100%。

**补充讲解（知识点详解））

- **变异系数（CV）= 标准差 ÷ 均值**，把"散布"除以"水平"，得到**无量纲的相对波动**。
- 为什么需要它：比较"大象体重（均值 4000 kg，σ=300 kg）"与"田鼠体重（均值 0.03 kg，σ=0.005 kg）"——σ 差 6 万倍但毫无可比性；CV 分别为 7.5% 与 16.7%，立刻看出田鼠体重**相对**波动更大。
- 使用前提（第一章定比尺度的落地）：CV 是比值运算，**只对定比尺度数据有意义**（必须有真零点）；摄氏温度算 CV 无意义。
- 易错点：CVar 用的是**标准差**（不是方差）除以**均值**（不是别的），别代错。

---

## 第 42 页

**课件原文（英文）**

- EXAMPLE 15:
- The mean of the number of sales of cars over a 3-month period is 87, and the standard deviation is 5.
- The mean of commission is $5225 and the standard deviation is $773. Compare the variations of the two.
- 5/87×100 = 5.747
- 773/5225×100 = 14.794

**逐句翻译（中文））

- 例 15
- 3 个月内汽车销量的均值为 87 辆，标准差为 5 辆。
- 佣金均值为 5225 美元，标准差为 773 美元。比较两者的变异程度。
- CVar(销量) = 5/87×100% = **5.75%**；CVar(佣金) = 773/5225×100% = **14.79%**。

**补充讲解（知识点详解）**

- 验算：5/87 = 0.05747 → 5.75% ✓；773/5225 = 0.14794 → 14.79% ✓。
- 结论：**佣金的相对波动远大于销量**（14.79% vs 5.75%，约 2.6 倍）。原因很直观：佣金 = 销量×单价×提成率，价格与提成率的双重变动放大了波动。
- 管理启示：直接比较 σ（5 辆 vs 773 美元）毫无意义（单位不同）；CVar 使"卖几辆车"与"赚多少钱"的波动可以在同一把尺子下比较。这是 CV 在商业分析中的典型用法。

---

## 第 43 页

**课件原文（英文）**

- MEASURES OF VARIATION（章节过渡页）

**逐句翻译（中文）**

- 变异度量（过渡页）

**补充讲解（知识点详解）**

本节到此结束。过渡到"位置度量"：知道了中心与散布，下一步回答"某个具体值在数据中站在哪里"。

---

## 第 44 页

**课件原文（英文）**

- MEASURES OF POSITIONS（章节标题页）

**逐句翻译（中文））

- 位置度量（章节标题页）

**补充讲解（知识点详解）**

本节（第 45–61 页）讲 Z 分数、百分位数、四分位数/十分位数、箱线图（EDA 五数概括）、密度图、偏度、峰度。

---

## 第 45 页

**课件原文（英文）**

- MEASURES OF POSITIONS
- A measure of position tells us where a particular value is located within a dataset compared to other values.
- It helps us understand whether a value is low, middle, or high relative to the rest of the data.
- Use to locate the relative position of a data value in the data set.

**逐句翻译（中文））

- 位置度量
- 位置度量告诉我们某个具体值相对于数据集中其他值所处的位置。
- 它帮助我们理解一个值相对于其余数据是偏低、居中还是偏高。
- 用于确定一个数据值在数据集中的相对位置。

**补充讲解（知识点详解）**

- 关键词是 **relative（相对）**：65 分本身说明不了好坏——若全班均值 50、σ=10，65 分相当出色；若均值 80，则是下游。位置度量把"绝对数值"翻译成"相对排名"。
- 三大位置工具与各自的"语言"：Z 分数（"高出均值几个标准差"）、百分位数（"超过了百分之多少的人"）、四分位数（"处于哪个四分之一段"）。

---

## 第 46 页

**课件原文（英文）**

- STANDARD SCORE
- You can't compare apples and orange
- Direct comparison of raw score is impossible.
- Can made a comparison of a relative standard similar.
- Use standard score use mean and standard deviation. (unitless)
- Z = (Value − mean)/standard deviation

**逐句翻译（中文））

- 标准分数
- 你不能拿苹果和橘子做比较。
- 原始分数的直接比较是不可能的。
- 可以借助一个相对的、标准化的量进行比较。
- 标准分数利用均值与标准差（无量纲）。
- Z = （取值 − 均值）/ 标准差

**补充讲解（知识点详解）**

- "苹果与橘子"的例子：数学 85 分（均值 70、σ=10）与语文 90 分（均值 85、σ=8），直接比 85<90 是错的——两科的"分值密度"不同。换算 Z：数学 z=(85−70)/10=1.5；语文 z=(90−85)/8=0.625 → 数学相对更出色。
- Z 分数三性质：① 无量纲（单位消掉了）；② 可正可负（高于/低于均值）；③ 均值变换后为 0（任何数据集的 Z 分数均值恒为 0，标准差恒为 1）——这就是"标准化"。
- 与第三章的衔接：这里的 Z 是**描述性**的（描述本批数据的相对位置）；第三章的 z 是把正态变量标准化后查表求概率——同一个公式、两种用途。

---

## 第 47 页

**课件原文（英文）**

- MEASURES OF POSITIONS
- Z score for samples: $Z=\dfrac{X-\bar X}{s}$
- Z score for populations: $Z=\dfrac{X-\mu}{\sigma}$

**逐句翻译（中文））

- 位置度量
- 样本 Z 分数：$Z=\dfrac{X-\bar X}{s}$；总体 Z 分数：$Z=\dfrac{X-\mu}{\sigma}$。

**补充讲解（知识点详解）**

- 分子分母必须"同源"：样本数据配样本均值 x̄ 与样本标准差 s；总体数据配 μ 与 σ。**样本值减总体均值、除以样本标准差**这类混搭是常见错误。
- ⚠️ 课件标注："Z crore" 是拼写错误，应为 "Z score"。
- 记忆：竖线前面是谁的数据，就用谁所属集合的均值与标准差。

---

## 第 48 页

**课件原文（英文））

- EXAMPLE 16:
- A student scored 65 on a calculus test that had a mean of 50 and a standard deviation of 10.
- She scored 30 on a history test with mean of 25 and standard deviation of 5.
- Compare her relative position on the two tests.
- $Z_{calc}=\dfrac{65-50}{10}=1.5$
- $Z_{hist}=\dfrac{30-25}{5}=1$

**逐句翻译（中文））

- 例 16
- 某学生微积分考试得 65 分（均值 50、标准差 10）；历史考试得 30 分（均值 25、标准差 5）。比较她在两门考试中的相对位置。
- 微积分 z = (65−50)/10 = 1.5；历史 z = (30−25)/5 = 1。

**补充讲解（知识点详解））

- 结论：**微积分成绩相对更好**（z=1.5 > z=1）——尽管原始分 30 看起来低得多。
- 直观翻译：微积分成绩比全班平均高出 1.5 个标准差；历史只高出 1 个标准差。
- 扩展（衔接第三章）：若两科成绩都近似正态，z=1.5 对应约超过 93% 的考生；z=1 对应约超过 84%——Z 分数直接通向百分位。

---

## 第 49 页

**课件原文（英文）**

- EXAMPLE 17:
- Find the Z score for each test and state which is higher:
- Test A: X=38, mean = 40, SD = 5
- Test B: X=94, mean = 100, SD = 10

**逐句翻译（中文））

- 例 17
- 求各考试的 Z 分数并指出哪个更高：
- 测验 A：X=38，均值 40，标准差 5；测验 B：X=94，均值 100，标准差 10。

**补充讲解（知识点详解））

- 计算：z_A = (38−40)/5 = **−0.4**；z_B = (94−100)/10 = **−0.6**。
- 结论：**A 更高**（−0.4 > −0.6）——两次成绩其实都低于各自均值（z 为负），但 A 落后得少一些。
- 本例的新知识点是**负 Z 的比较**：两个都是负数时，绝对值小者位置更高。初学者容易误以为"94 分比 38 分大所以 B 高"——忽略各自均值不同。
- 扩展：z=−0.4 意为"低于均值 0.4 个标准差"，若正态，约位于第 34 百分位。

---

## 第 50 页

**课件原文（英文）**

- PERCENTILES
- In a population or a sample, the P-th percentile is a value such that at least P percent of the values take on this value or less and at least (100−P) percent of the values take on this value or more.
- Used in educational and health-related fields to indicate the position of an individual in a group.
- Divide the data set into 100 equal groups and given value of X.

**逐句翻译（中文））

- 百分位数
- 在总体或样本中，第 P 百分位数是满足以下条件的值：至少 P% 的取值小于或等于它，且至少 (100−P)% 的取值大于或等于它。
- 用于教育与健康相关领域，表示个体在群体中的位置。
- 它把数据集分成 100 个相等的组，并给出对应值 X。

**补充讲解（知识点详解）**

- 定义中的"至少（at least）"两处限定是处理重复值的精细设计：当有大量相同值时，"P% 以下 + (100−P)% 以上"不可能同时严格成立，"至少"让它总能成立。
- 熟悉的应用语境：婴儿身高体重表（"您的宝宝在第 90 百分位"）、标准化考试（"SAT 第 75 百分位"）、体检指标。
- 术语辨析：**百分位数（percentile）**是一个数据值（位置上的点）；**百分位秩（percentile rank）**是一个百分数（某值的排名比例）。第 51–52 页算的是百分位秩，第 53–54 页算的是百分位数——方向相反的两类题。

---

## 第 51 页

**课件原文（英文））

- EXAMPLE 18:
- A teacher gives a 20-point test to 10 students. The scores are: 18, 15, 12, 6, 8, 2, 3, 5, 20, 10. Find the percentile rank of 12.
- 1. Sort the data & get the position: 2, 3, 4(?)…：2, 3, 6(?), 8, 10, 12, 15, 18, 20（原文给出排序：2, 3, 4, 6, 8, 10, 12, 15, 18, 20——注：原数据中无 4，课件此处把 5 误写为 4）
- 2. Calculate: = (6+0.5)/10 × 100 = 65%

**逐句翻译（中文）**

- 例 18
- 某教师对 10 名学生进行 20 分制测验，得分为 18, 15, 12, 6, 8, 2, 3, 5, 20, 10。求 12 分的百分位秩。
- 排序：2, 3, 5, 6, 8, 10, 12, 15, 18, 20。
- 计算：百分位秩 = (低于 12 的个数 6 + 0.5×相同值个数 1)/10 × 100 = 65%。

**补充讲解（知识点详解））

- ⚠️ 课件标注：课件排序行写 "2, 3, 4, 6, 8, 10, 12, 15, 18, 20"，把原数据中的 5 误写成了 4；不影响 12 的百分位秩计算（12 前仍是 6 个值）。
- **百分位秩公式**：PR = (低于该值的个数 + 0.5×等于该值的个数)/总个数 × 100%。12 分低于者有 6 个（2,3,5,6,8,10），等于者 1 个（12 自己）→ (6+0.5)/10×100 = 65%。
- "0.5×等于" 的含义：把与该值相同的数据各算一半，避免重复值的高估/低估。解读：12 分超过了 65% 的学生。
- 速算法（无重复时）：PR = 低于个数/总个数×100。

---

## 第 52 页

**课件原文（英文）**

- EXAMPLE 19:
- From example 18, find the percentile rank for score of 6.

**逐句翻译（中文））

- 例 19
- 沿用例 18 的数据，求 6 分的百分位秩。

**补充讲解（知识点详解）**

- 计算：排序后 2, 3, 5, 6, 8, 10, 12, 15, 18, 20。低于 6 的有 3 个（2, 3, 5），等于 1 个（6）。
- PR = (3+0.5)/10×100 = **35%**。
- 对照：12 分在 65%，6 分在 35%——注意这不是线性关系，因为数据分布不均匀。
- 自查：若数据无重复，PR×总个数/100 ≈ "低于该值的个数"，可用来快速验证（0.35×10=3.5≈3+0.5 ✓）。

---

## 第 53 页

**课件原文（英文）**

- DATA VALUE CORRESPONDING TO A GIVEN PERCENTILE
- Steps: 1. Arrange the data, smallest to the largest
- 2. Use formula: $c=\dfrac{n\times p}{100}$ (n = total number of values, p = percentile)
- 3. Count the number.
- NOTE: If C is not a whole number: Round up, and count the number. If C is whole number: Use the value halfway between the c and c+1 value.

**逐句翻译（中文））

- 求对应给定百分位数的数据值
- 步骤：1. 将数据从小到大排列。
- 2. 用公式 $c=\dfrac{n\times p}{100}$（n 为数据总个数，p 为百分位数）。
- 3. 数出对应位置的值。
- 注意：若 c 不是整数：**向上取整**，取第 c 个值；若 c 是整数：取第 c 与第 c+1 个值的平均。

**补充讲解（知识点详解）**

- 这是"百分位数"方向的算法（与第 51 页方向相反）。规则记忆口诀：**"非整进位取一个，整数取两平均"**。
- 例：n=10、p=25 → c=2.5 → 进位到 3 → 取第 3 个值；n=10、p=60 → c=6（整数）→ 取第 6、7 个值的平均。
- ⚠️ 注意不同教材的百分位数公式不同（SPSS/Excel 用线性插值），本课程的考试**以课件规则为准**：c 非整 → ceil；c 整 → 平均。
- 为什么非整要进位而不是四舍五入：c=2.5 意味着"位置在 2 与 3 之间"，由于该百分位必须落在某个具体数据值上，取第 3 个（保证至少 25% 的数据 ≤ 它）。

---

## 第 54 页

**课件原文（英文）**

- EXAMPLE 20:
- From example 17(应为 example 18), find
- a) The value corresponding to the 25th percentile
- c = 10×25/100 = 2.1 = [3] (position) → 4
- b) The value that corresponds to the 60th percentile.
- c = 10×60/100 = 6 (position)
- because it is a round number, get number in position [6] =10 and [7] = 12: (10+12)/2 = 11

**逐句翻译（中文））

- 例 20
- 沿用例 18 数据，求：
- a) 第 25 百分位数：c = 10×25/100 = 2.5 → 向上取整为位置 [3] → 第 3 个值 = 5（按正确排序 2,3,5,6,8,10,12,15,18,20）。
- b) 第 60 百分位数：c = 10×60/100 = 6（整数）→ 取第 6 个值 10 与第 7 个值 12 的平均 = **11**。

**补充讲解（知识点详解）**

- ⚠️ 课件标注两处：
  1. **"From example 17" 应为 "example 18"**（数据来自 10 名学生的 20 分制测验）；
  2. **计算笔误**：10×25/100 = **2.5**（课件写成 2.1）。c=2.5 非整数 → 进位为位置 [3]。
  3. a 小题的取值：按课件自己的排序表（把 5 写成 4）第 3 个值是 4；按原数据正确排序（…5, 6…）第 3 个值是 **5**。考试时以正确数据 5 为准，但两种口径的算法一致。
- b 小题无争议：c=6 整数 → (10+12)/2 = **11** ✓。
- 本页同时演示了规则的两种分支，是百分位数计算的标准范例。

---

## 第 55 页

**课件原文（英文））

- QUARTILES AND DECILES
- Q1: 25%; Q2: 50%; Q3: 75%
- Steps: 1. Arrange the data
- 2. Find the median of the data: Q2
- 3. Find the median of the data that fall below Q2 → Q1
- 4. Find the median of the data that fall above Q2 → Q3

**逐句翻译（中文））

- 四分位数与十分位数
- Q1 = 第 25 百分位；Q2 = 第 50 百分位（即中位数）；Q3 = 第 75 百分位。
- 步骤：1. 排序；2. 求数据的中位数 = Q2；3. 求 Q2 以下数据的中位数 = Q1；4. 求 Q2 以上数据的中位数 = Q3。

**补充讲解（知识点详解））

- 四分位数把数据切成四段，各占约 25%：Min—Q1—Q2—Q3—Max 五个数就是**五数概括**（下一页 EDA 的主角）。
- 十分位数（deciles）：D1~D9 把数据十等分，Dk = 第 10k 百分位。考试较少单独考，知道对应关系即可。
- 本页的"半分法"（先中位数再分左右求中位数）与课件第 53 页的 c 公式法在边界处理上略有差异（偶数 n 时左右半是否含 Q2 的争议）；考试按题目指定方法。IQR = Q3−Q1 是箱线图与异常值判定的核心量。

---

## 第 56 页

**课件原文（英文））

- EXAMPLE 21:
- Find Q1, Q2, and Q3 for the data set 15, 13, 6, 5, 12, 50, 22, 18
- 5, 6, 12, 13, 15, 18, 22, 50
- Q1: c = 8×25/100 = [2]; so [2]+[3] (position) → (6+12)/2 = 9
- Q2: c = 8×50/100 = [4]; so [4]+[5] (position) → (13+15)/2 = 14
- Q3: c = 8×75/100 = [6]; so [6]+[7] (position) → (18+22)/2 = 20

**逐句翻译（中文））

- 例 21
- 求数据 15, 13, 6, 5, 12, 50, 22, 18 的 Q1、Q2、Q3。
- 排序：5, 6, 12, 13, 15, 18, 22, 50（n=8）。
- Q1：c = 8×25/100 = 2（整数）→ (第2个+第3个)/2 = (6+12)/2 = **9**。
- Q2：c = 4（整数）→ (13+15)/2 = **14**。
- Q3：c = 6（整数）→ (18+22)/2 = **20**。

**补充讲解（知识点详解））

- 验算全部正确 ✓。三个 c 值（2、4、6）都是整数，因此全部走"平均"分支。
- 检查五数概括：Min=5、Q1=9、Median=14、Q3=20、Max=50——注意 **50 是潜在的离群值**：IQR=11，上限 = Q3+1.5×IQR = 20+16.5 = 36.5 < 50 → 按第 103 页规则 50 是异常值。这组数据是为箱线图与异常值讨论埋的伏笔。
- 学习提示：算完四分位数顺手算一下 IQR 和异常值围栏，考试常连环设问。

---

## 第 57 页

**课件原文（英文）**

- EXPLORATORY DATA ANALYSIS (EDA)
- Data are presented graphically using box plot
- Purpose EDA: to examine data to find out what information can be discovered about the data such as the centre and the spread
- Five-Number Summary and Boxplots:
  1. The lowest value of the data set (minimum)
  2. Q1
  3. The median Q2
  4. Q3
  5. The highest value of the data set

**逐句翻译（中文））

- 探索性数据分析（EDA）
- 数据用箱线图（box plot）图形化呈现。
- EDA 的目的：检查数据，发现关于数据的可得信息，如中心与散布。
- 五数概括与箱线图：① 最小值；② Q1；③ 中位数 Q2；④ Q3；⑤ 最大值。

**补充讲解（知识点详解）**

- **五数概括（five-number summary）**是 Tukey 提出的 EDA 核心工具：五个数概括了数据的水平（中位数）、散布（IQR）、偏态（中位数在箱中的位置）与范围（须线）。
- 箱线图与直方图的分工：直方图显示**完整的分布形状**（细节多但占地大）；箱线图显示**压缩后的骨架**（适合多组并排比较）。
- "EDA（探索性数据分析）"的哲学：先探索、后建模——不看图就跑回归是数据分析大忌。

---

## 第 58 页

**课件原文（英文））

- EXAMPLE 22:
- A dietitian is interested in comparing the sodium content of real cheese with the sodium content of a cheese substitute. The data for two random samples are shown. Compare the distributions using boxplots.
- Real Cheese: 310, 420, 45, 40, 220, 240, 180, 90
- Cheese substitute: 270, 180, 250, 290, 130, 260, 340, 310

**逐句翻译（中文））

- 例 22
- 一位营养学家想比较天然奶酪与奶酪替代品的钠含量。两份随机样本数据如下。请用箱线图比较两个分布。
- 真奶酪：310, 420, 45, 40, 220, 240, 180, 90（mg）。
- 奶酪替代品：270, 180, 250, 290, 130, 260, 340, 310（mg）。

**补充讲解（知识点详解）**

- 五数概括计算（练习）：
  - 真奶酪排序：40, 45, 90, 180, 220, 240, 310, 420。n=8。Min=40；Q1=(45+90)/2=67.5；Median=(180+220)/2=200；Q3=(240+310)/2=275；Max=420。
  - 替代品排序：130, 180, 250, 260, 270, 290, 310, 340。Min=130；Q1=(180+250)/2=215；Median=(260+270)/2=265；Q3=(290+310)/2=300；Max=340。
- 对比解读：替代品的钠含量整体更高且更集中（箱体 215–300 vs 真奶酪 67.5–275）；真奶酪分布更散且**右偏**（箱内中位数 200 偏左、上须长）。
- 结论示例：想控钠摄入，天然奶酪并非必然更低——真奶酪的波动大，个别种类钠极高（420）。

---

## 第 59 页

**课件原文（英文））

- INFORMATION OBTAINED FROM BOXPLOT
- 1. If a median near the centre of the box, the distribution is approximately symmetric.
- 2. If the median falls to the left of the centre of the box: the distribution is positive skewed
- 3. If the median falls to the right of the centre: negative skewed.
- 4. If the lines are about the same length: approximately symmetric
- 5. Right line larger than the left line: positive skewed.
- 6. Left line larger than the right line: negative skewed

**逐句翻译（中文））

- 从箱线图获得的信息
- 1. 中位数靠近箱体中央：分布近似对称。
- 2. 中位数偏箱体左侧：分布正偏（右偏）。
- 3. 中位数偏箱体右侧：负偏（左偏）。
- 4. 上下须线长度相近：近似对称。
- 5. 上须长于下须：正偏。
- 6. 下须长于上须：负偏。

**补充讲解（知识点详解））

- 这六条是**读箱线图判偏态**的速查规则，两条线索（中位数位置、须线长度）任一即可。
- 逻辑解析："中位数偏左 → 右偏"听起来反直觉，其实一致：右偏（正偏）时大量数据挤在低值区、少数大值拖长右侧尾巴——箱内 25%~50% 段被挤压，中位数便贴近箱体左端；同时右尾长 → 上须长。
- 注意"线（lines）"指**须线（whiskers）**。用第 58 页真奶酪数据验证：中位数 200 在箱 67.5~275 中略偏左、上须 420−275=145 > 下须 67.5−40=27.5 → 判断右偏 ✓（两个线索一致）。

---

## 第 60 页

**课件原文（英文）**

- MEASURES OF POSITIONS（章节过渡页）

**逐句翻译（中文）**

- 位置度量（过渡页）

**补充讲解（知识点详解）**

过渡页。下面两页补充直方图绘制中的进阶话题：不等组距与密度图。

---

## 第 61 页

**课件原文（英文））

- DENSITY GRAPH
- When data is unevenly distributed
- You may want to use unequal groups of intervals
- This may only be done if you graph the density
- density = relative frequency of class / class width

**逐句翻译（中文））

- 密度图
- 当数据分布不均匀时，你可能想使用不相等的组距。
- 但这只有在绘制**密度**时才可行。
- 密度 = 该组的相对频率 ÷ 组宽。

**补充讲解（知识点详解）**

- 问题背景：不等组距下，宽组的条形天然更高（容纳更多频数），直接画频数会**误导**——高条形可能只是因为组宽，而非数据密集。
- 解决方案：纵轴改画**密度**（单位宽度上的相对频率），使"面积=相对频率"。宽组的条被压矮、窄组的条被抬高，视觉高度才真实反映数据密集程度。
- 例子：组 [0,10) 相对频率 0.4（密度 0.04）；组 [10,40) 相对频率 0.4（密度 0.0133）——两块面积相等（各 0.4），密度图上第一组条更高。
- 记忆锚点：**不等组距必画密度；等组距画频数/相对频率皆可**。

---

## 第 62 页

**课件原文（英文））

- SKEWNESS
- For normal distribution (symmetric distribution): skewness = 0.
- Any symmetric data should have: Skewness value near zero. Distribution with mean, median and mode fall at the same point.

**逐句翻译（中文））

- 偏度
- 对正态分布（对称分布）：偏度 = 0。
- 任何对称数据应当：偏度值接近 0；均值、中位数、众数落在同一点。

**补充讲解（知识点详解）**

- **偏度（skewness）**度量分布的不对称方向与程度。对称 ⇒ 偏度 ≈ 0 且三值合一；偏态 ⇒ 三值分离。
- "near zero（接近 0）"的措辞很准确：真实样本数据几乎不会偏度恰为 0，|偏度|<0.5 一般视为近似对称（经验口径，课件未量化）。
- 与第一章第 13 页呼应：正态分布的偏度参考值就是 0。偏度的计算公式（三阶矩）本课件未给出，只需会判方向与读数。

---

## 第 63 页

**课件原文（英文）**

- SKEWNESS
- Skewness > 0
- The distribution is asymmetrical and points in the positive direction.
- Example: Test scores of difficult examination where almost everyone did poorly on it
- mode < median < mean

**逐句翻译（中文））

- 偏度
- 偏度 > 0（正偏/右偏）
- 分布不对称，向正方向（高值方向）延伸。
- 例子：很难的考试中几乎所有人都考得差的分数分布。
- 众数 < 中位数 < 均值。

**补充讲解（知识点详解））

- 正偏（右偏）的图像：峰在左侧、**右尾长**。"右偏"指尾巴朝右（高值方向）拖长，不是峰偏右——术语最容易反直觉，牢记"**偏的方向 = 尾巴的方向**"。
- 三值排序口诀：**右偏 mean > median > mode**（均值被右侧大值拉走最多，众数留在峰处）。难考试例子：多数人挤在低分（众数在低处），少数高分拉高均值。
- 现实中的右偏数据：收入、房价、等待时间、点击量。记住这个例子集合，判断题秒杀。

---

## 第 64 页

**课件原文（英文））

- SKEWNESS
- Skewness < 0
- The distribution is asymmetrical and points in the negative direction.
- Example: Test scores of difficult examination where almost everyone did good on it
- mode > median > mean

**逐句翻译（中文））

- 偏度
- 偏度 < 0（负偏/左偏）
- 分布不对称，向负方向（低值方向）延伸。
- 例子：考试很容易时几乎大家都考得好的分数分布。
- 众数 > 中位数 > 均值。

**补充讲解（知识点详解））

- 负偏（左偏）：峰在右侧、**左尾长**。容易的考试：多数人高分（众数在高处），少数低分拖长左尾、拉低均值。
- 三值排序对称记忆：**左偏 mean < median < mode**——均值永远被"尾巴"拖走。
- ⚠️ 课件标注："did good" 应为 "did well"。
- 三个排序一起背：右偏 mode<median<mean；对称三者相等；左偏 mode>median>mean。考试判断偏态的最快方法：算出三个数比大小。

---

## 第 65 页

**课件原文（英文）**

- SKEWNESS / MEASURES OF POSITIONS（图示页）

**逐句翻译（中文））

- 偏度（图示页）

**补充讲解（知识点详解））

- 本页配图展示右偏与左偏曲线的形态对照（峰位与尾向），配合第 62–64 页文字理解。图上要点：曲线的"峰"侧是众数所在，"尾"侧被均值占据。

---

## 第 66 页

**课件原文（英文）**

- FIGURE 3.2 Frequency distributions showing measures of central tendency. Values of the variable are along the abscissa (horizontal axis), and the frequencies are along the ordinate (vertical axis). Distributions (a) and (b) are symmetrical, (c) is positively skewed, and (d) is negatively skewed. Distributions (a), (c), and (d) are unimodal, and distribution (b) is bimodal. In a unimodal asymmetric distribution, the median lies about one-third the distance between the mean and the mode.

**逐句翻译（中文））

- 图 3.2 展示集中趋势度量的频数分布。变量取值沿横轴，频数沿纵轴。分布 (a) 与 (b) 对称，(c) 正偏，(d) 负偏。分布 (a)、(c)、(d) 为单峰，(b) 为双峰。在单峰不对称分布中，中位数大约位于均值与众数之间三分之一处。
- 图中标注：(a) Mean=Median=Mode 重合于峰下；(b) 双峰、Mode–Mean–Median–Mode；(c) Mode、Median、Mean 从左到右（右偏）；(d) Mean、Median、Mode 从左到右（左偏）。

**补充讲解（知识点详解）**

- 这是本章偏态理论的**总图**（源自教材 Ott & Longnecker 图 3.2），四幅子图把第 62–64 页的规则全部可视化：(a) 对称单峰：三值合一；(b) 对称双峰：均值居中、两个众数在两峰、中位数在中间；(c) 右偏：mode < median < mean；(d) 左偏：mean < median < mode。
- **经验规则（重点背诵）**："中位数约在均值与众数之间 1/3 处"——已知两个可估第三个。例如右偏分布 mean=30、mode=24，则 median ≈ 24+(30−24)/3 = 26。
- 用途：考试给出均值与众数（或图中读出），用 1/3 规则估计中位数；或反过来用三者相对位置判断偏态方向。

---

## 第 67 页

**课件原文（英文））

- KURTOSIS
- Kurtosis measures the 'tailedness' or peakedness of a data distribution.
- Types of Kurtosis:
  - Mesokurtic (kurtosis ≈ 3): Normal distribution
  - Leptokurtic (kurtosis > 3): Heavy tails, more outliers
  - Platykurtic (kurtosis < 3): Light tails, fewer outliers

**逐句翻译（中文））

- 峰度
- 峰度度量数据分布的"尾部厚度"或尖峰程度。
- 峰度类型：
  - 中峰（Mesokurtic，峰度 ≈ 3）：正态分布。
  - 尖峰（Leptokurtic，峰度 > 3）：厚尾、离群值更多。
  - 平峰（Platykurtic，峰度 < 3）：薄尾、离群值更少。

**补充讲解（知识点详解））

- 峰度三型记忆：**Meso=中间（正态基准 3）、Lepto=瘦高（尖峰厚尾）、Platy=扁平（矮胖薄尾）**。词根：lepto-（薄、尖）、platy-（宽、平）。
- 为什么峰度重要：尖峰厚尾（>3）意味着**极端值出现频率高于正态假设**——金融收益率、网络流量常是 leptokurtic；用正态模型低估风险。平峰则相反，极端值罕见。
- ⚠️ 术语说明：峰度按 Pearson 定义以 3 为正态基准（课件口径）；某些软件（如 Excel KURT）报告**超额峰度**（excess kurtosis = 峰度−3，正态为 0）——读软件输出时注意换算。
- 峰度与偏度组合用于判断正态性（第 131 页）。

---

## 第 68 页

**课件原文（英文）**

- MEASURES OF POSITIONS（章节过渡页/图示页）

**逐句翻译（中文）**

- 位置度量（过渡页/图示页）

**补充讲解（知识点详解）**

本页配图补充峰度三种形态的曲线对照。位置度量板块到此完整结束，下一节进入可视化。

---

## 第 69 页

**课件原文（英文）**

- VISUALIZATION（章节标题页）

**逐句翻译（中文）**

- 可视化（章节标题页）

**补充讲解（知识点详解）**

本节（第 70–109 页）是全章篇幅最大的板块：先分类数据（饼图、条形图、分段条形图），再数值数据（点图、茎叶图、频数分布、直方图），然后双变量（散点图）、箱线图，最后专们讲"如何识破误导性图表"。

---

## 第 70 页

**课件原文（英文））

- DISPLAYING CATEGORICAL DATA
- What method can be used for categorical data?
- What is categorical data?
- When should you use a pie chart and how are they made?
- How do you organize a frequency distribution?

**逐句翻译（中文））

- 展示分类数据
- 哪些方法可用于分类数据？什么是分类数据？何时该用饼图、如何制作？如何组织频数分布？

**补充讲解（知识点详解）**

- 本页是引导性提问页，答案将在第 71–80 页逐条展开：
  - 分类数据 = 定类 + 定序（第一章）；
  - 方法：频数分布表、条形图、饼图（第 72 页汇总）；
  - 饼图适用于类别少（≤8）的情形（第 73 页）。

---

## 第 71 页

**课件原文（英文）**

- Does this data mean anything to you? And can you answer questions about it in its current form?
- Example: Leisure time activities W T A W G T W W C W T W A T T W G W W C A W A W W W T W W T
- W=walking, T=weight training, C=cycling, G=gardening, A=aerobics

**逐句翻译（中文））

- 这些数据以现在的形式对你有意义吗？你能回答关于它的问题吗？
- 例子：休闲活动（30 个字母）：W=散步、T=力量训练、C=骑行、G=园艺、A=有氧操。

**补充讲解（知识点详解））

- 本页演示"原始分类数据的不可读性"：30 个字母堆在一起，无法回答"最受欢迎的活动是什么"。
- 解决方案即第 80 页的**频数分布**：清点得 W=13、T=6、A=4、C=2、G=5（可自行验证）→ 立即可答"散步最受欢迎"。这张表随后被用于制作饼图与条形图。
- 教学意图：数据 → 表 → 图的三级加工链是可视化的固定流程。

---

## 第 72 页

**课件原文（英文））

- REMINDER:
- Categorical - any non numerical data - nominal and ordinal data
  - Use frequency distributions / Bar charts / Pie charts
- Numeric - anything that can be measured and listed by number: ratio & interval
  - Dotplots / Stem and leaf / Frequency distributions / Histogram

**逐句翻译（中文））

- 提醒：
- 分类数据——任何非数值数据——定类与定序数据：使用频数分布、条形图、饼图。
- 数值数据——任何可测量、可用数字罗列的数据：定比与定距数据：使用点图、茎叶图、频数分布、直方图。

**补充讲解（知识点详解））

- 这是**图形选择总表**，第一性原理仍是第一章的数据类型决定方法：
  - 分类（定性）→ 计数类图形（频数表、条形图、饼图）；
  - 数值（定量）→ 分布类图形（点图、茎叶图、直方图、箱线图）。
- 注意箱线图与散点图在此表之外（后续页补充）：箱线图用于数值数据的位置概括；散点图用于双变量数值数据。
- 易错点：对分类数据画直方图（直方图横轴是**连续数值区间**，条形之间**不留缝**；条形图横轴是类别，条形之间**留缝**）——两者形状相似但语义完全不同。

---

## 第 73 页

**课件原文（英文））

- PIE CHARTS (CIRCLE GRAPHS)
- Used when there are not too many categories
  - Rule of thumb: 8 or fewer
- Each "slice" is determined by relative frequency
  - Degrees in slice = relative frequency × 360

**逐句翻译（中文））

- 饼图（圆形图）
- 用于类别不太多的情况。经验法则：8 类或更少。
- 每个"扇区"大小由相对频率决定。
- 扇区角度 = 相对频率 × 360°。

**补充讲解（知识点详解）**

- 角度公式演练（第 71 页数据）：散步 W=13/30 → 0.433×360 ≈ 156°；T=6/30 → 72°；G=5/30 → 60°；A=4/30 → 48°；C=2/30 → 24°。合计 360° ✓。
- 为什么限制 8 类以内：扇区过多过小时（<5%）肉眼无法比较，读者只能去读数字——图就失去了意义。
- 饼图的局限（考试可能考）：难以比较相近比例（人眼对角度差不敏感）、不能显示时间趋势；科研正式报告中多用条形图替代。

---

## 第 74 页

**课件原文（英文））

- BAR CHART
- Graphs the frequency of categorical data
- Bars DO NOT touch since the data has unique characteristics
- Categories are on the x-axis
- Frequencies are on the y-axis
- Both axes MUST be labelled

**逐句翻译（中文））

- 条形图
- 图形化展示分类数据的频数。
- 各条形**互不接触**，因为每个类别具有独立的特征。
- 类别在 x 轴，频数在 y 轴。
- 两轴都必须标注。

**补充讲解（知识点详解）**

- "条形不接触"是与直方图最核心的区分：条形图的条代表**互斥的类别**（散步与骑行没有连续关系），留缝强调"离散类别"；直方图的条代表**连续数值区间**，贴紧强调"连续数轴"。
- "两轴必须标注"看似啰嗦，其实是学术图表的硬规范：无数值刻度或无轴标签的条形图在考试与期刊中都会被扣分。
- 进阶规范（第 107–108 页伏笔）：y 轴（频数）应从 0 开始，否则视觉差异被夸大。

---

## 第 75 页

**课件原文（英文））

- SEGMENT BAR CHART
- A combination of the bar graph and the pie chart
  - The bars are the same length
  - But the bars are broken into segments that are color coded for the data type being represented in the segment
  - Can be used for individual data sets or for comparing two sets.

**逐句翻译（中文））

- 分段条形图（堆叠条形图）
- 条形图与饼图的结合体。
  - 各条形等长；
  - 条形被分成若干色块（segment），按颜色编码所代表的数据类型；
  - 可用于单个数据集，也可用于比较两个数据集。

**补充讲解（知识点详解））

- 分段条形图的语义：每根等长条代表 100%（与饼图同理），内部色块比例展示构成——本质是"躺平的饼图"。
- 优势场景：**多组构成对比**。例如三个年级的课程偏好构成，用三根 100% 条并排，比三张饼图更容易比较"某个色块在谁那里更宽"。
- 局限：只能比较构成比例，不能比较总量（等长条抹掉了总频数差异）——想同时看总量与构成，用并列分组条形图（下一页）。

---

## 第 76 页

**课件原文（英文）**

- VISUALIZATION（章节过渡页）

**逐句翻译（中文））

- 可视化（过渡页）

**补充讲解（知识点详解）**

过渡页。接下来是分组比较类图形（第 78–79 页）。

---

## 第 77 页

**课件原文（英文）**

- VISUALIZATION（章节过渡页）

**逐句翻译（中文）**

- 可视化（过渡页）

**补充讲解（知识点详解）**

过渡页。

---

## 第 78 页

**课件原文（英文）**

- COMPARATIVE BAR CHART
- A bar chart coded by some type of block: gender, distance, etc
- Used for comparing two or more data sets

**逐句翻译（中文））

- 对比条形图（分组条形图）
- 用某种分组维度（如性别、距离等）编码的条形图。
- 用于比较两个或更多数据集。

**补充讲解（知识点详解））

- 分组条形图 = 每个类别下并排多根条（每组一根，代表一个分组维度取值），**保留频数刻度**——与分段条形图（等长、看比例）形成互补：看绝对量用分组条形图，看构成比用分段条形图。
- 阅读要点：先看图例（哪色代表哪组），再比较"同类内差异"与"同类间趋势"。下一页例 23 用"学生贷款来源：女 vs 男"演示。

---

## 第 79 页

**课件原文（英文））

- EXAMPLE 23:
- Source of funding / Frequency (Female, Male) / Relative Frequency (Female, Male):
  - Student loans: 50, 30 / 0.50, 0.50
  - Parents and/or family: 30, 20 / 0.30, 0.33
  - Scholarships: 20, 10 / 0.20, 0.17
  - Total: 100, 60 / 1.00, 1.00
- （配图：两张并列条形图——左图 Frequency 纵轴 0~60；右图 Relative Frequency 纵轴 0~0.6。）

**逐句翻译（中文））

- 例 23
- 资金来源 / 频数（女, 男）/ 相对频率（女, 男）：学生贷款 50, 30 / 0.50, 0.50；父母或家庭 30, 20 / 0.30, 0.33；奖学金 20, 10 / 0.20, 0.17；合计 100, 60 / 1.00, 1.00。
- 配图为频数与相对频率两张对比条形图。

**补充讲解（知识点详解）**

- 本例的核心教学点：**频数图与相对频率图会讲出不同的故事**。
  - 频数图：女性总数 100 > 男性 60 → 女性的每根条都更高，但其中混着"样本量更大"的效应；
  - 相对频率图：消除样本量差异后，男女在贷款来源上的结构几乎相同（0.50/0.30/0.20 vs 0.50/0.33/0.17）。
- 结论示范：比较两组构成时**必须用相对频率**；频数图适合展示总量。考试常问"哪个图更适合比较男女差异"——答案：相对频率图。

---

## 第 80 页

**课件原文（英文）**

- FREQUENCY DISTRIBUTION
- Displays all categories and a tally for each
- Relative frequency - the percentage as a decimal of times this category appears in the data
- The relative frequency for a particular category is the fraction or proportion of the observations resulting in the category.
- RELATIVE FREQUENCY = frequency / number of observation

**逐句翻译（中文））

- 频数分布
- 展示所有类别及每类的计数（tally）。
- 相对频率——该类别出现次数占总观测数的比例（以小数表示的百分比）。
- 某类别的相对频率是观测结果中落在该类别的比例。
- 相对频率 = 频数 ÷ 观测总数。

**补充讲解（知识点详解））

- 频数分布表的标准结构：类别 | 计数（tally，用正字） | 频数 f | 相对频率 f/n；各相对频率之和必为 1（好用的自查）。
- 相对频率 = 经验概率（第三章 $P(E)\approx n_e/n$ 的雏形）——同一张表既是描述工具又是概率估计。
- 分组数值数据的频数分布还应有组界、组中值、累计频数列（例 2/5/7 已练）。

---

## 第 81 页

**课件原文（英文））

- DISPLAYING NUMERIC DATA
- How can you display numeric data?
- Numeric: anything that can be measured and listed by number
- Dotplots / Stem and leaf / Frequency distributions / Histogram / Box plot

**逐句翻译（中文））

- 展示数值数据
- 数值数据如何展示？数值数据指一切可测量、可用数字罗列的数据。
- 方法：点图、茎叶图、频数分布、直方图、箱线图。

**补充讲解（知识点详解））

- 五种方法的数据量适配：点图（数据量很小，n<30）、茎叶图（小到中等，n<200）、频数分布/直方图（任意大小）、箱线图（任意大小、组间比较）。
- 选择逻辑还可按目的：看**原始值** → 点图/茎叶图（保留每个数值）；看**形状** → 直方图；看**五数与异常值** → 箱线图。

---

## 第 82 页

**课件原文（英文））

- DOTPLOTS
- Simple way to represent small amount of data
- Each piece of data has its own dot
- Dots each vertically above the position on the x-axis
- Depending on the data set, we may lost the exact value for each piece

**逐句翻译（中文））

- 点图
- 表示少量数据的简单方法。
- 每个数据点有自己的圆点。
- 圆点垂直堆叠在 x 轴对应位置上方。
- 取决于数据集，可能无法显示每个数据点的精确值（重叠点堆叠）。

**补充讲解（知识点详解））

- 点图的读法：x 轴数值、点的堆叠高度 = 该值的频数——本质是"最小颗粒度的直方图"（组宽缩到最小）。
- 优点：完全保留每个观测值的位置，重复值一目了然；适合课堂演示与小组数据。缺点：数据量大时堆叠过高、可读性崩塌。
- 与茎叶图同为"保留原始数值"的图形，两者常一起出现在小数据集分析中。

---

## 第 83 页

**课件原文（英文））

- STEM-AND-LEAF
- A stem-and-leaf display is an effective and compact way to summarize univariate numerical data.
- Each number in the data set is broken into two pieces, a stem and a leaf.
- The stem is the first part of the number and consists of the beginning digit(s).
- The leaf is the last part of the number and consists of the final digit(s).
- Works for a small to moderate set of data
- stems go in a vertical column
- Comparative or double stem plot-shows multiple data sets

**逐句翻译（中文））

- 茎叶图
- 茎叶图是概括单变量数值数据的有效而紧凑的方式。
- 数据集中每个数被拆成两部分：茎（stem）与叶（leaf）。
- 茎是数字的开头部分（前几位数字）。
- 叶是数字的结尾部分（最后一位数字）。
- 适用于小到中等规模的数据。
- 茎按竖列排列。
- 对比茎叶图（double stem plot）可展示多个数据集。

**补充讲解（知识点详解））

- 茎叶图的独特优势：**图即数据**——每个原始值都可从图中还原（茎|叶直接拼接），同时呈现分布形状。这是它区别于直方图（丢失原始值）的最大特征。
- 茎叶的拆分约定必须标注单位（如 "5|2 = 52"），否则读者无法还原。茎的选择（每 10 一茎、每 5 一茎等）影响图形粒度。
- 对比茎叶图：两组数据左右共用茎（如男/女的考试成绩），实现"背靠背"分布对比。

---

## 第 84 页

**课件原文（英文）**

- When to use
  - data sets with a small to moderate number of observations (does not work well for very large data sets)
- How to Construct
  - Select one or more leading digits for the stem values. The trailing digits (or sometimes just the first one of the trailing digits) become the leaves.
  - List possible stem values in a vertical column.
  - Record the leaf for every observation beside the corresponding stem value.
  - Indicate the units for stems and leaves someplace in the display.
  - Stem may be split low and high (0-4 and 5-9) when there is a substantial amount of data to be displayed

**逐句翻译（中文））

- 何时使用：观测数小到中等的数据集（对超大数据集效果不好）。
- 如何构造：
  - 选一个或多个前导数字作为茎值；尾随数字（或尾随数字的第一个）作为叶。
  - 把可能的茎值列成竖列。
  - 把每个观测值的叶记录在对应茎值旁边。
  - 在图中某处标注茎与叶的单位。
  - 数据较多时，茎可拆分为低半（叶 0–4）与高半（叶 5–9）。

**补充讲解（知识点详解））

- 构造五步法是考试操作题的评分点，逐步执行即可。
- **茎拆分（splitting stems）**技巧：一个茎 7 带 9 片叶显得拥挤时，拆成 7L（叶 0–4）与 7H（叶 5–9）两行，分辨率翻倍——等价于把组宽减半，本质是直方图"组距选择"问题的茎叶版。
- 数据量红线：几百个观测以上茎叶图过于冗长，改用直方图。

---

## 第 85 页

**课件原文（英文））

- Example Data set: 109 96 94 95 93 93 89 84 80 78 73 70 55 41 40（应排序为：109, 96, 95, 94, 93, 93, 89, 84, 80, 78, 73, 70, 55, 41, 40）
- （茎叶图）Stem: Tens, Leaf: Ones
  - 10 | 9
  - 9 | 3,3,4,5,6
  - 8 | 0,3,8(,)9（按数据应为 0,3,4,8,9——课件此处行有缺漏）
  - 7 | 0,3,8
  - 6 |（无）
  - 5 | 0,1(?)
  - 4 | 0,1(?)
- （课件原文给出：Stem 10: 9；Stem 9: 3,3,4,5,6；Stem 8: 0,3,8,9…；Stem 7: 0,3,8；Stem 5: 0,1；Stem 4: 0,1）

**逐句翻译（中文））

- 示例数据集如上（15 个两位/三位数）。
- 茎=十位（含百位），叶=个位。10|9 表示 109；9|3,3,4,5,6 表示 93,93,94,95,96；8|0,3,4,8,9 表示 80,83,84,88,89；7|0,3,8 表示 70,73,78；5|5 表示 55；4|0,1 表示 40,41。

**补充讲解（知识点详解）**

- ⚠️ 课件标注：本页茎叶图排版在提取中明显错乱（空茎 6 未列出、部分叶错位）。按给出的 15 个原始数据，正确茎叶图应为：
  ```
  10 | 9
   9 | 3 3 4 5 6
   8 | 0 3 4 8 9
   7 | 0 3 8
   6 |
   5 | 5
   4 | 0 1
  单位：10|9 = 109
  ```
- 读图练习：最大值 109、最小值 40；数据集中在 80–99；6 号茎为空 → 分布在 60 多段出现断层（双峰趋势的提示）。
- 学习提示：茎叶图回查原数据极其方便——考试常考"从茎叶图读中位数/众数"。

---

## 第 86 页

**课件原文（英文））

- Given the following data: 12, 13, 21, 27, 33, 34, 35, 37, 40, 40, 41
- Frequency class / Frequency: 10–19: 2; 20–29: 2; 30–39: 4; 40–49: 3
- Stem: left-hand column that contains the tens digit
- Leaves: right hand column listing the one's digit for each of the tens digit (stem values)
- （本页主题：HISTOGRAM VS STEM-AND-LEAF）

**逐句翻译（中文））

- 给定数据：12, 13, 21, 27, 33, 34, 35, 37, 40, 40, 41。
- 频数分组：10–19: 2；20–29: 2；30–39: 4；40–49: 3。
- 茎=十位数字（左列），叶=各十位值对应的个位数字（右列）。

**补充讲解（知识点详解））

- 本页并排展示同一数据的两种呈现，突出对应关系：
  - 茎叶图：1|2,3；2|1,7；3|3,4,5,7；4|0,0,1；
  - 频数表：各组频数 2, 2, 4, 3（= 各茎叶数）。
- 两种图形的取舍：茎叶图保留原始值（可还原 12, 13, …），直方图/频数表丢失原始值但更适合大数据。**小数据先茎叶，大数据上直方图**。
- 呼应第 83 页：stem 是"前导数字"、leaf 是"末位数字"，本例十位为茎、个位为叶。

---

## 第 87 页

**课件原文（英文））

- NUMERICAL DATA DISPLAY
- What other methods exist to display numeric data?
- Frequency Distribution Histograms
- When is it appropriate to use either of these?

**逐句翻译（中文））

- 数值数据展示
- 还有哪些展示数值数据的方法？频数分布与直方图——分别何时适用？

**补充讲解（知识点详解））

- 本页提问的答案在接下来第 88–89 页（直方图构造规范）与第 90–91 页（完整例子）：
  - 频数分布表：需要精确计数、计算分组统计量时；
  - 直方图：需要直观展示分布形状时。
- 两者通常成对使用：表算数、图说话。

---

## 第 88 页

**课件原文（英文））

- THE CONSTRUCTION OF HISTOGRAM
- ① Collect data and construct a tally sheet:
  - The number of cells should be between 5 and 20.
  - Use 5 to 9 cells when the number of observation <100.
  - Use 8 to 17 (between 100 and 500).
  - Use 15 to 20 (>500).
- ② Determine the range:
  - R = Xh − Xl
  - Where R = range, Xh = highest number, Xl = lowest number

**逐句翻译（中文））

- 直方图的构造
- ① 收集数据并建立计数表：组数（cells）应在 5 到 20 之间；观测数 <100 时用 5–9 组；100–500 之间用 8–17 组；>500 用 15–20 组。
- ② 确定极差：R = 最大值 Xh − 最小值 Xl。

**补充讲解（知识点详解））

- 组数经验表是考试常考的判断依据（给 n 问组数范围）。直觉：数据越多需要越细的分组才能看清形状。
- 组数与组距联动：组数确定后组距 h = R/组数（第 89 页 Sturges 公式提供另一条路径）。组数太多 → 每组太稀疏、噪声化；组数太少 → 过度平滑、形状信息丢失——两者都是坏图。

---

## 第 89 页

**课件原文（英文））

- THE CONSTRUCTION OF HISTOGRAM
- ③ Determine the cell interval:
  - The distance between adjacent cell midpoints.
  - An odd interval is recommended, so that the midpoint values will be the same number of decimal places as the data values.
  - Sturgis' rule: (n = number of observations) i = 1 + 3.322·log n；Trial and error, h = R/i (h = number of cells(应为组距), R = range)
- Cell Midpoint / Lower boundary / Upper boundary（表头）

**逐句翻译（中文））

- ③ 确定组距（cell interval）：
  - 相邻组中点之间的距离。
  - 建议取奇数组距，使组中值的小数位数与原数据一致。
  - Sturges 公式：i = 1 + 3.322·log₁₀(n)（n 为观测数）；试凑法 h = R/i（R 为极差）。
- 表头：组中值 / 下组界 / 上组界。

**补充讲解（知识点详解））

- **Sturges 公式**：组数 k = 1 + 3.322·log₁₀ n。例 24 的 n=91：k = 1+3.322×log₁₀91 = 1+3.322×1.959 ≈ 7.5 → 取 8 组；R = 2.575−2.531 = 0.044 → h = 0.044/8 = 0.0055 ≈ 0.005（课件实际用 0.005、9 个边界）。
- ⚠️ 课件标注：课件把 h 注释为 "number of cells（组数）"，与 i（组数）重复且矛盾——正确读法：**i（或 k）= 组数，h = R/i = 组距（组宽）**。
- "奇数组距"技巧：数据 2 位小数、组距取 0.005（3 位小数，奇数结尾 5）→ 组中值 2.5325 有 4 位小数？——实际操作中"奇数"指整数情形（组距 3、5、7），使中值仍是整数；小数数据按同样精神取"使中值位数最少"的组距。考试按课件口径：建议奇数以保持小数位一致。

---

## 第 90 页

**课件原文（英文）**

- EXAMPLE 24: STEEL SHAFT WEIGHT (KG)
- （91 个钢材重量数据，范围 2.531（最低 l）至 2.575（最高 h），全部为 2.5xx 三位小数形式。数据包括 2.559, 2.556, 2.566, …, 2.531, 2.575 等。）

**逐句翻译（中文）**

- 例 24：钢轴重量（kg）
- 91 根钢轴的重量数据（三位小数），最小值 2.531 kg，最大值 2.575 kg。

**补充讲解（知识点详解））

- 这是直方图构造的完整实战数据（n=91，小数 3 位）。按第 88–89 页流程：
  - R = 2.575−2.531 = 0.044；
  - Sturges：k ≈ 7.5 → 取 8 组；h = 0.044/8 = 0.0055 → 取 0.005（试凑微调组界使覆盖完整范围：2.5305~2.5755）；
  - 课件实际采用 9 条边界（2.533 起，步长 0.005），见第 91 页直方图横轴。
- 学习要点：工业过程数据（钢轴重量）的直方图用于**过程能力检查**——形状对称、集中于目标值、散布在规格限内即合格。

---

## 第 91 页

**课件原文（英文））

- EXAMPLE 24: STEEL SHAFT WEIGHT (KG)
- （直方图：横轴 weight (kg) 从 2.533 到 2.573，间隔 0.005；纵轴频数 0~25。）

**逐句翻译（中文））

- 例 24 直方图：横轴为重量（kg），组界 2.533, 2.538, 2.543, …, 2.573（步长 0.005）；纵轴频数最高约 25。

**补充讲解（知识点详解））

- 直方图形状判读：单峰、大致对称、略呈右偏——钢轴重量受控。若出现双峰 → 可能混入两台机器/两批原料；若偏斜严重 → 过程漂移。这正是第 93 页"直方图形状"分类的工业背景。
- 技术细节：直方图的条**紧贴**（连续数据），纵轴从 0 开始；横轴标注组界而非组中值（也有教材标中值，全组统一即可）。

---

## 第 92 页

**课件原文（英文））

- HISTOGRAM FOR DISCRETE DATA
- （直方图：横轴类别 Normal、Pre-Hypertension、Stage I Hypertension、Stage II Hypertension；纵轴 Frequency 0~1600；四条高度约 1230、1490、660、220。）

**逐句翻译（中文））

- 离散数据的直方图
- 血压分级直方图：正常约 1230 人、高血压前期约 1490 人、一期高血压约 660 人、二期高血压约 220 人。

**补充讲解（知识点详解））

- 本例是**有序分类（定序）数据**的直方图：血压分级是类别，但因有自然顺序（正常→二期）排列成序，条形贴紧呈现"分布"感。
- ⚠️ 概念辨析：严格说定序分类数据用**条形图**更规范（类别非连续数值）；课件称其为"离散数据的直方图"，实际展示了"离散取值（分级）数据"的条形呈现。考试若问图形名称，注意课件口径；但"有序类别按序排列"的作图原则是通用的。
- 数据本身信息：高血压前期人群（1490）多于正常（1230）——公共卫生警示图。

---

## 第 93 页

**课件原文（英文））

- SHAPE OF HISTOGRAMS
- Unimodal（单峰）
- Bimodal（双峰）
- Multimodal（多峰）
- （配三条曲线示意：单峰一座山、双峰两座山、多峰三座山。）

**逐句翻译（中文））

- 直方图的形状：单峰、双峰、多峰（峰 = 局部极大值的"山头"数）。

**补充讲解（知识点详解））

- 峰数是分布形状的第一分类维度，与偏度（第二维度）正交：一个分布可以"右偏且双峰"。
- 峰数的解读价值：
  - 单峰 → 同质总体（一类个体）；
  - 双峰 → 往往暗示**两个混合的子总体**（如男女身高混合、两台机器的产品混合）——是数据分群的视觉信号；
  - 多峰 → 多个子总体或周期性（时间数据）。
- 与第 66 页 Figure 3.2(b) 双峰对称分布呼应：双峰时均值落在两峰之间低谷，代表性最差——此时应分组分析而非算一个总均值。

---

## 第 94 页

**课件原文（英文））

- DISPLAYING BIVARIATE NUMERICAL DATA
- How can bivariate data be displayed?
- Graph these points: (1,3), (2,−4), (−2,−5)

**逐句翻译（中文））

- 展示双变量数值数据
- 双变量数据如何展示？在坐标系中描出这些点：(1,3), (2,−4), (−2,−5)。

**补充讲解（知识点详解））

- 双变量数据 = 每个观测带两个数值 (x, y)（如身高与体重）。展示工具 = **散点图（scatter plot）**：把每个观测画成笛卡尔坐标系中的一个点。
- 本页的三个练习点横跨四个象限（含负值），而真实统计数据多为第一象限（见第 97 页说明）。
- 散点图是第二章通向**相关与回归**（后续章节）的桥：点的云状形态直接揭示两变量的关系类型。

---

## 第 95 页

**课件原文（英文）**

- TERMS
- Bivariate data: data that has two values associate with it
- Scatter plot: plotting the (x,y) on the Cartesian coordinate system
- Correlation: observed pattern to the data

**逐句翻译（中文））

- 术语
- 双变量数据：每个观测关联两个取值的数据。
- 散点图：把 (x, y) 画在笛卡尔坐标系上。
- 相关：数据中观察到的（关联）模式。

**补充讲解（知识点详解））

- 三个术语的关系链：双变量数据（原料）→ 散点图（图形）→ 相关（从图形读出的模式）。
- "Correlation: observed pattern" 的提醒：此阶段"相关"只是**目视模式**（正相关/负相关/无关，见下一页）；量化的相关系数 r 属于后续章节。目视判断是第一步，系数计算是第二步。
- 习惯约定：自变量（解释变量）放 x 轴、因变量（响应变量）放 y 轴——顺序反了不影响相关判断，但影响回归解读。

---

## 第 96 页

**课件原文（英文）**

- Strong Negative Correlation: As x increases, y decreases
- Strong Positive Correlation: As x increases, y increases
- No Correlation: x and y do not appear to related
- （配三幅散点图：左上负相关点云从左上到右下；右上正相关点云从左下到右上；下方无相关点云均匀弥散。）

**逐句翻译（中文））

- 强负相关：x 增大时 y 减小（点云沿下降带分布）。
- 强正相关：x 增大时 y 增大（点云沿上升带分布）。
- 无相关：x 与 y 看不出关联（点云弥散）。

**补充讲解（知识点详解））

- 判读要领看两个特征：**方向**（上升/下降带）与**紧密度**（带越窄相关越强；"strong" 对应点云窄而直）。
- 重要警示（第一章冰淇淋案例的延续）：散点图只能显示**关联**，不能确立因果——强正相关也可能是混杂变量所致。此处先建立视觉直觉，量化与因果推断在后续章节。
- 补充：真实数据还可能出现**曲线相关**（如抛物线形态）——线性相关判断失效，需要曲线拟合（第 112 页"非线性用多项式或变换"呼应）。

---

## 第 97 页

**课件原文（英文））

- SCATTERPLOTS
- Because statistics relate to real world problems many of the scatterplots will be first quadrant plots
- Both axis should have a label for the items being graphed
- Both axis should have a numeric scale
- It would be nice to have a method of summarizing data that gives more detail than just a measure of center and spread and yet less detail than a stem-and-leaf display or histogram.
- It is compact, yet it provides information about center, spread, and symmetry or skewness of the data.

**逐句翻译（中文））

- 散点图
- 由于统计学面向现实问题，许多散点图将是第一象限图（x、y 均为正）。
- 两轴都应有被画项目的标签；两轴都应有数值刻度。
- 若有一种概括数据的方法，其细节多于"中心与散布的两个数"，又少于茎叶图或直方图，那就好了。
- 它很紧凑，却能同时提供关于中心、散布与对称性/偏态的信息。

**补充讲解（知识点详解））

- 本页后半段引出**箱线图**（下一页正式登场）：直方图太详细、均值+标准差太粗糙，箱线图恰好居中——五数概括 + 图形。
- "第一象限"的说明：真实测量值（长度、价格、成绩）多为正数，散点自然落在第一象限；含负值的情况（温度差、利润亏损）少见。
- 图表规范再次强调：轴标签 + 数值刻度是所有正式图形的最低要求（呼应第 74 页条形图规范）。

---

## 第 98 页

**课件原文（英文）**

- BOXPLOTS
- Box plots graphically display five key statistics of a data set:
  - Minimum / First quartile / Median / Third quartile / Maximum
- Very useful in identifying the shape of a distribution and outliers in data set.

**逐句翻译（中文））

- 箱线图
- 箱线图图形化展示数据集的五个关键统计量：最小值、第一四分位数、中位数、第三四分位数、最大值。
- 在识别分布形状与数据集中的离群值方面非常有用。

**补充讲解（知识点详解））

- 五个统计量 = 第 57 页五数概括的图形化。箱体 = Q1 到 Q3（长度即 IQR，覆盖中间 50% 数据）；箱内横线 = 中位数；两条须线延伸到两端。
- 箱线图的两大杀手锏：① 形状判读（第 59 页六条规则）；② **异常值侦测**（第 103 页 1.5×IQR 规则）——后者是它超越直方图之处：直方图看异常值靠肉眼，箱线图有明确数量标准。
- 注意：本页描述的是**骨架箱线图（skeletal boxplot）**；带异常值处理的版本叫**修正箱线图（modified boxplot）**（第 100、103 页）。

---

## 第 99 页

**课件原文（英文）**

- BOXPLOTS
- It is often useful to compare data from two or more groups by viewing box plots from the groups side by side.
- The data from b are higher, more spread out, and have a positive skew.
- That the skew is positive can be determined by the fact that the upper whisker is longer than the lower whisker.

**逐句翻译（中文））

- 箱线图
- 将两个或多个组的箱线图并排放置，常常有助于组间比较。
- 组 b 的数据更高、更分散，且呈正偏。
- 之所以判断其正偏，是因为上须长于下须。

**补充讲解（知识点详解））

- **并排箱线图（side-by-side boxplots）**是组间比较的标准图形：位置比中位线高低、散布比箱体长短、形状比须线与中位数位置——一次读出三个维度的差异。
- 本例读图示范（值得背）：组 b 位置更高（中位线更高）+ 更散（箱更宽）+ 正偏（上须更长）——三个结论全部来自一张图。
- 应用预告：第 124–126 页的三学院 ANOVA 讨论正是用并排箱线图/散点图检查方差齐性——箱线图是 EDA 的枢纽图形。

---

## 第 100 页

**课件原文（英文）**

- Skeletal Boxplot vs Modified Boxplot — Two ways to display a five-number summary and identify outliers
- Skeletal Boxplot（骨架箱线图）:
  - Key Features: ① Displays the five-number summary (minimum, Q1, median, Q3, maximum). ② Whiskers extend to the minimum and maximum values. ③ All data points are within the whiskers. ④ Does not highlight outliers.
  - Five-number summary: Minimum; Q1 (25th percentile); Median (50th percentile); Q3 (75th percentile); Maximum
  - Example: Lower whisker = minimum value (10); Q1 = 30; Median = 50; Q3 = 65; Upper whisker = maximum value (80). No outliers are shown.
- Modified Boxplot（修正箱线图）:
  - Key Features: ① Displays the five-number summary. ② Whiskers extend to the last data point within 1.5 × IQR from Q1 and Q3. ③ Values outside the whiskers are plotted as outliers (individual points). ④ Helps to detect unusually small or large values.
  - Outlier rule: A value is considered an outlier if it is: Less than Q1 − 1.5 × IQR; Greater than Q3 + 1.5 × IQR; where IQR = Q3 − Q1.
  - Example: Q1 = 30, Median = 50, Q3 = 65 (IQR = 35). Lower whisker extends to the last value ≥ Q1 − 1.5 × IQR; Upper whisker extends to the last value ≤ Q3 + 1.5 × IQR. Values outside these limits are shown as outliers (e.g. 12, 18, 75(?), 80).
- 对比表：Outliers（异常值）：Skeletal 不识别不标出；Modified 识别并逐点画出。Whiskers：Skeletal 延伸到最小/最大值；Modified 延伸到 1.5×IQR 范围内最后的数据点。Extreme values（极端值）：Skeletal 全部含在须线内；Modified 超出 1.5×IQR 的值作为异常值处理。Purpose：Skeletal 简单概括分布；Modified 侦测异常大小值。Use case：Skeletal 用于不关心异常值或简单比较；Modified 用于需要识别异常小/大值时。

**逐句翻译（中文）**

- 骨架箱线图 vs 修正箱线图——展示五数概括与识别异常值的两种方式
- 骨架箱线图：展示五数概括；须线直达最小值与最大值；所有数据点都在须线内；不标出异常值。
- 修正箱线图：展示五数概括；须线只延伸到 Q1−1.5×IQR（下）与 Q3+1.5×IQR（上）范围内的最后一个数据点；范围外的值作为异常值逐点画出（实心圆点）；用于侦测异常小/大的值。
- 异常值判定：值 < Q1−1.5×IQR 或 > Q3+1.5×IQR 即为异常值，其中 IQR = Q3−Q1。

**补充讲解（知识点详解）**

- 这张信息图是本章最重要的图形规范图，核心差异一句话：**骨架箱线图的须线管到"最小最大"，修正箱线图的须线只管到"围栏内最后一个点"，围栏外的点单独画出来**。
- 1.5×IQR 规则的来历：Tukey 的经验选择——正态分布下约 0.7% 的数据会落在围栏外，足以敏感地捕捉可疑值而不至于大量误报。
- 两种图的使用纪律：正式数据分析报告**必须用修正箱线图**（异常值是分析重点）；骨架箱线图仅用于展示五数本身。考试若问"哪个箱线图能发现异常值"——答案永远是 modified。
- 数字示例（图中）：Q1=30、Q3=65 → IQR=35 → 围栏 = [30−52.5, 65+52.5] = [−22.5, 117.5]；图中标注的 12、18 在围栏内应属正常点（图中示例数字仅为演示）。

---

## 第 101 页

**课件原文（英文））

- CONSTRUCTION OF A SKELETAL BOXPLOT
- Draw a vertical (or horizontal) measurement scale
- Construct a rectangular box with a lower (or left) edge at the lower quartile and a upper (or right) edge at the upper quartile.
- The box width is then equal to the interquartile range (iqr): iqr = upper quartile – lower quartile
- Draw a horizontal (or vertical) line segment inside the box at the location of the median.
- Extend vertical (or horizontal) line segments, call whiskers, from each of the box to the smallest and largest observations in the data set.

**逐句翻译（中文））

- 骨架箱线图的构造
- 画一条竖直（或水平）的测量刻度尺。
- 构造一个矩形箱：下（或左）边缘位于下四分位数，上（或右）边缘位于上四分位数。
- 箱的宽度即四分位距：iqr = 上四分位数 − 下四分位数。
- 在箱内中位数位置画一条水平（或竖直）线段。
- 从箱的两端向外延伸线段（称为须线，whiskers），直达数据集中的最小与最大观测值。

**补充讲解（知识点详解））

- 构造步骤可归纳为"**尺—箱—线—须**"四步：刻度尺（基准）→ 箱（Q1、Q3）→ 中位线 → 须线（min、max）。
- IQR 的双重身份：既是箱宽（图形量），又是后续异常值判定的标尺（第 103 页）。
- 箱体覆盖中间 50% 的数据这一性质，使箱宽成为"抗异常值的散布度量"——IQR 比极差稳健得多（对照第 26 页中列数的脆弱性）。

---

## 第 102 页

**课件原文（英文）**

- EXAMPLE 25
- （数据，n=31）：45 48 50 54 57 60 60 62 63 63 64 65 67 68 69 71 71 72 72 74 74 75 75 76 80 83 84 88 100 100 100
- Smallest observation = 45; Lower quartile = 62; Median = 71; Upper quartile = 76; Largest observation = 100

**逐句翻译（中文））

- 例 25
- 31 个观测值（已排序）如上。
- 最小观测值 = 45；下四分位数 = 62；中位数 = 71；上四分位数 = 76；最大观测值 = 100。

**补充讲解（知识点详解）**

- 验算（n=31，奇数）：
  - 中位数 = 第 16 个值 = 71 ✓；
  - 下半 15 个值的中位数 = 第 8 个 = 62 ✓（Q1）；上半 15 个值的中位数 = 上半第 8 个 = 76 ✓（Q3）。
- 骨架箱线图：箱 62~76，中位线 71，须线 45 与 100。
- **延伸思考（为第 103 页铺垫）**：IQR = 76−62 = 14；围栏上限 = 76+1.5×14 = 97 → 三个 100 都是（轻度）异常值！本例用骨架图看不出这一点，换成修正箱线图后三个 100 会被单独画出——这正是两种图的实践差异。
- 数据背景疑似考试成绩（45~100），三个满分 100 从统计角度看是"异常高"的观测。

---

## 第 103 页

**课件原文（英文））

- MODIFIED BOXPLOT - OUTLIER
- An observation is an outlier if it is more than 1.5(iqr) away from the nearest quartile (the nearest end of the box)
- An outlier is extreme if it is more than 3(iqr) from the nearest end of the box, and it is mild otherwise.
- A modified boxplot represent mild outliers by solid circles "●" and extreme outliers by open circles "○" or sometimes asterisk "*", and the whiskers extend on each end to the most extreme observations that are not outliers.

**逐句翻译（中文））

- 修正箱线图——异常值
- 若一个观测值距最近的四分位数（箱的最近一端）超过 1.5×IQR，则它是异常值。
- 若距箱端超过 3×IQR，则它是**极端异常值**；否则为**轻度异常值**。
- 修正箱线图用实心圆"●"表示轻度异常值，用空心圆"○"（有时用星号"*"）表示极端异常值；须线在两端各延伸到**不是异常值**的最极端观测值。

**补充讲解（知识点详解））

- 异常值两级判定（完整规则）：
  - 轻度异常（mild）：超出 [Q1−1.5×IQR, Q3+1.5×IQR] 但未超出 [Q1−3×IQR, Q3+3×IQR]；
  - 极端异常（extreme）：超出 3×IQR 围栏。
- 例 25 延伸：IQR=14，1.5×IQR=21，3×IQR=42。围栏：轻度 [41, 97]，极端 [20, 118]。三个 100 ∈ (97, 118) → **轻度异常值**（画 ●）。须线改画到 88（围栏内最大值）。
- 概念澄清（考试易错）：异常值 ≠ 错误值。异常值是"统计上远离主体"的观测，可能是录入错误、也可能是真实极端个体；处理前必须核查来源，不可直接删除。
- "1.5" 与 "3" 的来历：Tukey 选择的经验常数；正态分布下 1.5×IQR 围栏外约 0.7%，3×IQR 围栏外约 0.0002%。

---

## 第 104 页

**课件原文（英文））

- CONSTRUCTION OF A MODIFIED BOXPLOT
- Draw a vertical (or horizontal) measurement scale
- Construct a rectangular box with a lower (or left) edge at the lower quartile and a upper (or right) edge at the upper quartile.
- The box width is then equal to iqr.
- Draw a horizontal (or vertical) line segment inside the box at the location of the median.
- Determine if there are any mild or extreme outliers in the data set
- Draw whiskers that extend from each end of the box to the most extreme observation that is not an outlier.
- Draw a ● to mark the location if any mild outliers in the data set
- Draw a ○ to mark the location if any extreme outliers in the data set

**逐句翻译（中文））

- 修正箱线图的构造
- 画刻度尺；构造箱（Q1 到 Q3）；箱宽 = IQR；画中位线。
- 判断数据集中是否存在轻度或极端异常值。
- 须线从箱两端延伸到**不是异常值**的最极端观测值。
- 用 ● 标记轻度异常值的位置；用 ○ 标记极端异常值的位置。

**补充讲解（知识点详解））

- 与骨架版（第 101 页）的构造差异只在最后三步：**先算围栏、再定须线端点、最后标异常点**——顺序不能颠倒（须线端点取决于围栏判定结果）。
- 完整操作模板（考试直接套）：① 五数；② IQR=Q3−Q1；③ 围栏 [Q1−1.5IQR, Q3+1.5IQR]；④ 围栏外者标 ●/○（3×IQR 再分层）；⑤ 须线画到围栏内最极端值。
- 实战：第 102 页数据按此模板 → 箱 62–76、中位 71、须线 45–88、三个 ● 于 100。

---

## 第 105 页

**课件原文（英文）**

- EXAMPLE 26
- N = 19; DATA2: 0.553, 0.570, 0.576, 0.601, 0.606, 0.606, 0.609, 0.611, 0.615, 0.628, 0.654, 0.662, 0.670, 0.672, 0.690, 0.693, 0.749, 0.844, 0.933
- （配箱线图，纵轴 0.5–1.0。）

**逐句翻译（中文））

- 例 26
- 19 个观测值（已排序）如上。请绘制（修正）箱线图。

**补充讲解（知识点详解））

- 练习计算（n=19，奇数）：
  - 中位数 = 第 10 个值 = **0.628**；
  - 下半 9 个值中位数 = 第 5 个 = **0.606**（Q1）；上半 9 个值中位数 = 第 15 个 = **0.690**（Q3）；
  - Min=0.553，Max=0.933。
- IQR = 0.690−0.606 = 0.084；1.5×IQR = 0.126。围栏：[0.606−0.126, 0.690+0.126] = [0.480, 0.816]。
- 判定：0.844 与 0.933 > 0.816 → 两个**轻度异常值**（●）；须线画到 0.749。极端围栏 [0.354, 0.942] → 无极端异常值。
- 解读：数据主体 0.55–0.75 紧凑，右侧两个"离群大户"（0.844、0.933）被图形明确点出——修正箱线图的价值演示。分布右偏（上须区拉伸 + 右侧异常点）。

---

## 第 106 页

**课件原文（英文））

- INTERPRETING THE RESULTS OF STATISTICAL ANALYSIS
- What should we look for when interpreting the results of statistical analyses?

**逐句翻译（中文））

- 解释统计分析结果
- 在解读统计分析结果时，我们应该注意什么？

**补充讲解（知识点详解））

- 本页引出"统计素养"话题：统计图/表可以被（有意或无意地）画得误导人。接下来第 107–109 页给出三个真实案例。
- 通用检查清单（答题模板）：① 坐标轴从 0 开始吗？② 刻度均匀吗（有无双轴）？③ 图形元素（面积/体积）与数值成比例吗？④ 样本量与数据来源交代了吗？⑤ 相关被说成因果了吗？

---

## 第 107 页

**课件原文（英文））

- INTERPRETING THE RESULTS OF STATISTICAL ANALYSIS
- Looking closely at published graphs
- It looks like more hotdogs are being sold because the hotdogs are the largest item
- The vertical scale does not start at zero
- （配图：热狗销量图，热狗图形大小不一；柱状图纵轴不从 0 开始。）

**逐句翻译（中文））

- 解释统计分析结果
- 仔细审视已发表的图表。
- 因为热狗是图中最大的元素，看起来热狗卖得更多（图形面积误导）。
- 纵轴不从零开始。

**补充讲解（知识点详解））

- 案例一的两个陷阱：
  1. **图形面积误导**：用热狗图标的大小表示销量时，若长度按比例放大而宽度也跟着放大，视觉面积按**平方**增长——销量翻倍看起来像变成四倍。规范做法：面积严格按数值比例，或干脆用条形图；
  2. **纵轴截断（不从 0 开始）**：放大数据间的差异，让微小区别看起来悬殊。
- 应对策略：看图先看纵轴起点与刻度；对图标式信息图保持警惕。

---

## 第 108 页

**课件原文（英文））

- INTERPRETING THE RESULTS OF STATISTICAL ANALYSIS
- The vertical scale does not start at zero
- The last bar is 521 but is higher than 540
- （配图：柱状图，纵轴截断，521 的条形看起来比 540 的高。）

**逐句翻译（中文））

- 解释统计分析结果
- 纵轴不从零开始。
- 最后一根柱的数值是 521，但看起来比 540 的柱更高。

**补充讲解（知识点详解））

- 案例二是纵轴截断的极端展示：**数值更小（521）的条形画得比数值更大（540）的还高**——通过不均匀/截断刻度实现，属于赤裸裸的图形欺骗。
- 教学意义：数值必须以刻度为准，不能以条形高度目测。凡"高者未必大"的图都应触发警觉。
- 规范重申：条形图纵轴必须从 0 开始（这是条形图的定义性要求，因为条形的编码通道就是"长度"）；折线图截断纵轴相对可接受（编码通道是位置/斜率）。

---

## 第 109 页

**课件原文（英文））

- INTERPRETING THE RESULTS OF STATISTICAL ANALYSIS
- Double vertical scale
- The buckets represents different amounts
- （配图：双纵轴图表；桶状图形大小不同。）

**逐句翻译（中文））

- 解释统计分析结果
- 双纵轴刻度。
- 桶状图形代表不同的数量。

**补充讲解（知识点详解））

- 案例三的陷阱：**双纵轴（double vertical scale）**——同一张图左右两套刻度，两条曲线"看起来重合/相交"其实是刻度人为安排的结果，可能制造虚假的关联印象。
- "桶的大小代表不同数量"是三维/图形面积类误导：立体图形的体积感知极不可靠。
- 总结（本板块收束）：**图形是修辞**。三案例的共性——图形通道（面积、长度、双轴）被操纵以放大或扭曲差异。防御手段就是第 106 页的检查清单。

---

## 第 110 页

**课件原文（英文）**

- EXPLORATORY DATA ANALYSIS (EDA)（章节标题页）

**逐句翻译（中文）**

- 探索性数据分析（EDA）（章节标题页）

**补充讲解（知识点详解）**

本章最后一个板块（第 110–135 页）讲 EDA 的三大数据检查假设：**线性（Linearity）、同质性（Homogeneity）、正态性（Normality）**——它们正是回归、方差分析等模型的三个核心前提，是通向后续推断统计的桥。

---

## 第 111 页

**课件原文（英文）**

- EDA is the process of analyzing dataset to summarize their main characteristics, often using visual methods.
- Purpose:
  - Understand data structure & patterns
  - Detect anomalies/outliers
  - Guide model selection
- For time series data:
  - Time-dependent pattern (trend, seasonality)
  - Identify assumptions for modeling

**逐句翻译（中文）**

- EDA 是分析数据集、概括其主要特征的过程，常使用可视化方法。
- 目的：
  - 理解数据的结构与模式；
  - 检测异常/离群点；
  - 指导模型选择。
- 对时间序列数据：
  - 找出随时间变化的模式（趋势、季节性）；
  - 明确建模所需的假设。

**补充讲解（知识点详解）**

- EDA 的哲学（Tukey 提出）：**先看数据，再谈模型**。三项目的对应本章已学工具：结构模式 → 直方图/散点图；异常检测 → 箱线图 1.5×IQR；模型选择 → 三假设检查。
- "identify assumptions（明确假设）"是本节的纲领：接下来线性、同质、正态三页组，每一组都回答"假设是什么、怎么查、违反了怎么办"。
- 时间序列部分呼应第一章第 54–57 页（趋势/季节性）与第三章 CLT 的衔接。

---

## 第 112 页

**课件原文（英文）**

- DATA LINEARITY FOR NON TIME SERIES DATA
- Linearity refers to whether the relationship between the independent variable(s) and the dependent variable can be described by a straight line.
- It's crucial in regression analysis, especially linear regression, which assumes:
  𝒀 = 𝜷𝟎 + 𝜷𝟏𝑿𝟏 + 𝜷𝟐𝑿𝟐 + ⋯ + 𝜷𝒏𝑿𝒏 + 𝜺
- How to check:
  - Scatter plots (between each predictor and the outcome)
  - Residual vs Fitted plot (residuals should have no pattern)
  - Correlation coefficients
  - Use polynomial or transformation if non-linear

**逐句翻译（中文）**

- 非时间序列数据的线性
- 线性指自变量与因变量之间的关系能否用一条直线描述。
- 它在回归分析中至关重要，尤其是线性回归，其模型假设为：
  Y = β₀ + β₁X₁ + β₂X₂ + … + βₙXₙ + ε
- 检查方法：
  - 散点图（每个预测变量与结果变量之间）；
  - 残差-拟合值图（残差应无模式）；
  - 相关系数；
  - 若非线性，使用多项式或变量变换。

**补充讲解（知识点详解）**

- 回归方程逐项解读：Y 是因变量；X₁…Xₙ 是自变量（预测变量）；β₀ 是截距；β₁…βₙ 是各自变量的斜率（X 每增 1 单位 Y 平均变化 β 个单位）；**ε 是随机误差项**——代表模型没解释的部分（呼应第一章"噪声"）。
- "线性假设"的真实含义：Y 与**各系数 β** 呈线性关系。Y=β₀+β₁X+β₂X² 也算线性模型（对系数线性）；非线性指的是关系本身无法用线性系数结构表达。
- 四种检查手段的分工：散点图（原始关系的目视）→ 残差图（拟合后的体检，最权威）→ 相关系数（数值量化）→ 多项式/变换（补救：对数变换可拉直指数关系）。

---

## 第 113 页

**课件原文（英文）**

- DATA LINEARITY FOR NON TIME SERIES DATA - RESIDUAL
- A residual is the difference between the actual value and the predicted value from a regression model:
- Each data point has its own residual.
- residual = Actual Value y − Predicted Value ŷ

**逐句翻译（中文）**

- 非时间序列数据的线性——残差
- 残差是实际值与回归模型预测值之差：
- 每个数据点都有自己的残差。
- 残差 = 实际值 y − 预测值 ŷ。

**补充讲解（知识点详解）**

- ⚠️ 课件标注：课件公式行尾的 "2" 是排版残留（可能来自平方符号），标准定义就是**残差 = 实际值 − 预测值**（e = y − ŷ），不是平方。
- 残差的直觉：预测"差多少"的账本。残差 > 0 → 模型低估了这一点；残差 < 0 → 高估。
- 残差与误差项 ε 的关系：ε 是"真实模型中不可观测的随机误差"，残差 e 是"从样本拟合中算出的 ε 的可观测代理"。残差分析的全部逻辑：**用残差的行为去推断 ε 是否符合模型假设**（无模式、等方差、正态）。
- 几何意义：最小二乘回归就是让残差平方和最小的直线；每个点到回归线的竖直距离就是它的残差。

---

## 第 114 页

**课件原文（英文）**

- DATA LINEARITY FOR NON TIME SERIES DATA – RESIDUAL PLOT
- What is a Residual Plot?
- A residual plot is a graph that shows residuals on the y-axis and the predicted values (or x-values) on the x-axis.
- Purpose:
  - To check if your model is a good fit — especially whether the linear model is appropriate.

**逐句翻译（中文）**

- 非时间序列数据的线性——残差图
- 什么是残差图？
- 残差图是 y 轴放残差、x 轴放预测值（或 x 值）的图形。
- 目的：检查模型拟合是否良好——尤其判断线性模型是否合适。

**补充讲解（知识点详解）**

- 读残差图的黄金法则：**"好的残差图 = 什么都没有"**——点云应像"无结构的雪花"：随机散布、以 0 为中心、散布宽度恒定、无任何可见形状。
- 三种典型"坏图"及其诊断：
  1. **弯曲（U 形/倒 U）** → 线性模型遗漏了曲线关系 → 加二次项或变换；
  2. **喇叭形（散布随 x 变宽/窄）** → 方差不齐（异方差，见第 121 页）；
  3. **点随 x 系统升降** → 漏掉关键变量或趋势。
- 下一页（第 115 页）的信息图完整展示"好残差图"的四项标准。

---

## 第 115 页

**课件原文（英文）**

- Good Residual Plot (What We Want to See)
- ① What a Good Residual Plot Looks Like:（图：Residuals 纵轴 −40~40，Fitted values 横轴 0~100，点云随机散布于 0 线上下。）
- ② Key Characteristics:
  - Random scatter of points above and below the zero line.
  - No obvious pattern (like curves, trends, or clusters).
  - Constant spread (variance) of residuals across all fitted values.
- ③ What This Suggests:
  - The linear model is appropriate.
  - No major issues with non-linearity.
  - No major issues with heteroscedasticity (changing variance).
- ④ Why It Matters: A good residual plot indicates that the model assumptions are reasonably met, so the model provides reliable results and predictions.

**逐句翻译（中文）**

- 良好残差图（我们希望看到的样子）
- ① 良好残差图的外观：残差（纵轴）对拟合值（横轴），点云在零线上下随机散布。
- ② 关键特征：
  - 点在零线上下随机散布；
  - 无明显模式（如曲线、趋势或聚簇）；
  - 残差散布宽度（方差）在所有拟合值上保持恒定。
- ③ 这意味着：线性模型合适；不存在明显的非线性问题；不存在明显的异方差（方差变化）问题。
- ④ 为什么重要：良好的残差图表明模型假设基本满足，因此模型能提供可靠的结果与预测。

**补充讲解（知识点详解）**

- 这张信息图把第 114 页的规则工程化为四象限卡片，是考试问答题的标准答案模板：**随机散布、无模式、等散布**三条特征 ⇔ **线性合适、无非线性、无异方差**三条结论。
- 三条特征与两大假设的映射：特征 1、2 检查**线性**假设（第 112 页）；特征 3 检查**同方差**假设（第 121 页 homoscedasticity）——一张图同时体检两个假设，这正是残差图是回归诊断第一工具的原因。
- 与第 123 页信息图的关系：本页讲"好图长什么样"，第 123 页专门对比"同方差 vs 异方差"两种残差图。

---

## 第 116 页

**课件原文（英文）**

- DATA LINEARITY FOR TIME SERIES DATA
- Linearity refers to whether the current value of the time series depends linearly on its past values.
- Important for models such as:
  - AR (Autoregressive): Predicts future values using previous values of the same variable.
  - MA (Moving Average): Predicts values using current and past forecast errors.
  - ARIMA (Autoregressive Integrated Moving Average): Combines AR, differencing, and MA to model and forecast time series data.

**逐句翻译（中文）**

- 时间序列数据的线性
- 线性指时间序列的当前值是否**线性地依赖于其过去值**。
- 对以下模型很重要：
  - AR（自回归）：用同一变量过去的值预测未来值。
  - MA（移动平均）：用当前与过去的预测误差预测值。
  - ARIMA（自回归积分移动平均）：结合 AR、差分与 MA，对时间序列建模与预测。

**补充讲解（知识点详解）**

- 时间序列的"线性"换了对象：非时序数据查"X 与 Y 的线性"，时序数据查"**自己与自己**（当前值 vs 滞后值）的线性"——这就是第一章第 55 页自相关（autocorrelation）概念的落地。
- 三个模型一句话区分（配合第 117 页例 27）：
  - AR(p)：明天的销量 = 常数 + 系数×今天的销量 + 系数×昨天的销量……（用过去的**值**）；
  - MA(q)：明天的预测 = 基准 + 系数×今天的预测误差……（用过去的**误差**修正）；
  - ARIMA(p,d,q)：先做 d 次差分把非平稳序列变平稳（I 的含义），再用 AR+MA 组合建模。
- 为什么要检查线性：AR/MA/ARIMA 全是线性模型，序列结构非线性（如乘性波动）时它们失效，需转用非线性/机器学习模型。

---

## 第 117 页

**课件原文（英文）**

- EXAMPLE 27: Monthly Sales Forecasting using AR, MA and ARIMA
- （信息图：Sample Monthly Sales Data (RM '000)：Jan 40, Feb 45, Mar 50, Apr 55, May 60, Jun (Forecast) ?
  - AR (Autoregressive)：Predicts future values using previous values of the same variable. How it works: Next month's sales are predicted based on sales from previous months. $\hat Y_t=\alpha+\phi_1Y_{t-1}+\phi_2Y_{t-2}+\cdots+\phi_pY_{t-p}$。Example: AR(1) for Monthly Sales（折线图 Jan–May 实际 + Jun AR 预测）。
  - MA (Moving Average)：Predicts values using current and past forecast errors. How it works: Next month's sales are adjusted using previous forecasting errors. $\hat Y_t=\mu+\theta_1e_{t-1}+\theta_2e_{t-2}+\cdots+\theta_qe_{t-q}$。Example: MA(1) for Monthly Sales。
  - ARIMA：Combines AR, differencing and MA to model and forecast time series data. How it works: Uses past sales, differencing (to make the data stationary), and previous forecasting errors to predict next month's sales. ARIMA(p,d,q) = AR(p) + I(d) + MA(q)。Example: ARIMA(1,1,1) for Monthly Sales。
  - Key Takeaways: ① AR uses past sales values. ② MA uses past forecasting errors. ③ ARIMA combines past sales, differencing and past errors. Purpose: To forecast next month's sales and support business decision-making.）

**逐句翻译（中文）**

- 例 27：使用 AR、MA 与 ARIMA 进行月度销量预测
- 样本月度销量数据（千令吉）：1 月 40、2 月 45、3 月 50、4 月 55、5 月 60、6 月（待预测）?
- AR：用同一变量过去的值预测未来值；下月销量基于前几个月的销量预测。公式：Ŷₜ = α + φ₁Yₜ₋₁ + φ₂Yₜ₋₂ + … + φₚYₜ₋ₚ。
- MA：用当前与过去的预测误差预测；下月销量用过去的预测误差调整。公式：Ŷₜ = μ + θ₁eₜ₋₁ + θ₂eₜ₋₂ + … + θ_qeₜ₋q。
- ARIMA：结合过去销量、差分（使数据平稳）与过去的预测误差来预测下月销量。ARIMA(p,d,q) = AR(p) + I(d) + MA(q)。
- 要点：① AR 用过去的销量值；② MA 用过去的预测误差；③ ARIMA 三者结合。目的：预测下月销量、支持商业决策。

**补充讲解（知识点详解）**

- 用本例数据走一遍 AR(1) 的直觉：销量每月稳定 +5（40→45→50→55→60），下一期自然外推约 65——AR(1) 用 Y₅ₘₐₜ=60 与斜率系数估计 6 月值；MA(1) 则用前几个月的"预测误差"（预测偏差平均很小，因为序列平稳线性）微调预测；ARIMA(1,1,1) 先做一次差分（ΔY=5,5,5,5——变成平稳常数序列！），在差分层面建模后还原。
- 公式符号：Ŷₜ 读"Y-hat"（预测值）；φ（phi）是 AR 系数；θ（theta）是 MA 系数；eₜ₋₁ 是 t−1 期的预测误差（实际−预测）；α/μ 是常数项。
- "stationary（平稳）"：统计性质（均值、方差）不随时间变化。差分 I(d) 的作用就是把趋势/季节性"削掉"变平稳——销量差分后恒为 5，立即平稳。
- 本例的教学意图：三种模型的**输入不同**（值/误差/值+差分+误差），选型依据是数据的自相关结构（第 118 页的 ACF/PACF）。

---

## 第 118 页

**课件原文（英文）**

- DATA LINEARITY FOR TIME SERIES DATA
- LINEARITY Can be checked using:
  - LAG PLOTS
  - AUTOCORRELATION FUNCTION / PARTIAL AUTOCORRELATION FUNCTION (ACF/PACF)
  - LINEARITY TEST
- （配图：滞后散点图、ACF/PACF 条形图等。）

**逐句翻译（中文））

- 时间序列数据的线性
- 线性可用以下方法检查：滞后图（LAG PLOTS）；自相关函数/偏自相关函数（ACF/PACF）；线性检验。

**补充讲解（知识点详解））

- 三种检查工具的原理：
  - **滞后图（lag plot）**：画 Yₜ 对 Yₜ₋₁ 的散点——若呈直线带 → 一阶线性自相关明显；随机云 → 无自相关；
  - **ACF**：序列与滞后 k 期的自己的相关系数 ρ(k) 随 k 的变化图。条形缓慢衰减 → 趋势/AR 特征；周期性条形 → 季节性；
  - **PACF**：剔除中间滞后影响后的"净"相关，用于判定 AR 阶数 p（ACF 拖尾 + PACF p 阶截尾 → AR(p)）；
  - 线性检验：正式统计检验（如 RESET 检验），补充目视方法。
- ACf/PACF 的选模作用（Box-Jenkins 流程）：ACF/PACF 的形态直接决定 ARIMA 的 p、q——这是时间序列建模的标准起手式，后续课程会展开。

---

## 第 119 页

**课件原文（英文）**

- DATA HOMOGENEITY
- Data homogeneity refers to the uniformity or consistency of data in a dataset. A homogeneous dataset contains data points that are similar or come from the same population or category, and they follow the same structure, format, type, and scale.
- Data homogeneity in data means that the variance (spread) of the data is consistent across different groups or over time. It implies that the underlying distribution of data is the same across samples or groups.

**逐句翻译（中文）**

- 数据同质性
- 数据同质性指数据集中数据的一致性/均匀性。同质的数据集包含相似、或来自同一总体/类别的数据点，它们遵循相同的结构、格式、类型与尺度。
- 数据同质性（在统计意义上）意味着数据的方差（散布）在不同组之间或不同时间上保持一致。它暗示数据的底层分布在各样本或各组之间相同。

**补充讲解（知识点详解）**

- 本页给出同质性的**两层含义**，必须分清：
  1. **数据管理层面**：格式/类型/单位/来源一致（第 120 页展开）——数据工程问题；
  2. **统计层面**：**方差齐性（homogeneity of variance / homoscedasticity）**——各组方差相同（第 121 页展开）——统计假设问题。后者是 ANOVA、t 检验、回归的核心前提。
- 为什么方差齐性重要：比较两组均值时（如新药 vs 安慰剂），若一组方差 1、另一组方差 100，标准检验的合并方差估计失真 → p 值不可信。方差齐时，用合并方差（pooled variance）估计更有效。
- 检查方法预告：图形（箱线图、残差图）+ 检验（Levene/Bartlett/Box's M，第 122 页）。

---

## 第 120 页

**课件原文（英文）**

- KEY ASPECT OF DATA HOMOGENEITY
- Data Type Consistency: All entries in a column or dataset are of the same type (e.g., all integers, all strings).
- Format Consistency: Dates, currency, or categorical labels are recorded in the same format (e.g., YYYY MM-DD for dates).
- Scale and Measurement Units: All numerical values use the same unit (e.g., all temperatures in Celsius, not mixed with Fahrenheit).
- Source Consistency: Data comes from similar or identical sources (e.g., all data from one region or demographic).

**逐句翻译（中文）**

- 数据同质性的关键方面
- 数据类型一致性：一列或一个数据集中的所有条目类型相同（如全为整数、全为字符串）。
- 格式一致性：日期、货币或类别标签按同一格式记录（如日期统一为 YYYY-MM-DD）。
- 尺度与测量单位：所有数值使用同一单位（如温度全用摄氏度，不与华氏混用）。
- 来源一致性：数据来自相似或相同来源（如全部来自同一地区或人群）。

**补充讲解（知识点详解））

- 四个一致性是数据清洗的日常清单，每个都有真实的失败后果：
  - 类型混杂："25" 与 25 混存 → 求和报错或结果错乱；
  - 格式混杂：2024/3/1 与 03-01-2024 混存 → 时间排序错乱；
  - 单位混杂：℃ 与 ℉ 混用 → "平均气温 37 度"这类荒谬结果；
  - 来源混杂：不同地区问卷量表不同 → 合并比较失去意义。
- 与第一章"测量尺度"的呼应：单位/尺度一致是数据可比性的前提；本章第 42 页变异系数处理的是"不同数据集间"的单位问题，这里是"同一数据集内"的单位问题。
- ⚠️ 课件标注："YYYY MM-DD" 应为 "YYYY-MM-DD"。

---

## 第 121 页

**课件原文（英文））

- KEY ASPECT OF DATA HOMOGENEITY
- In regression,
- If it is assumed homoscedasticity, which means: The variance of residuals is constant across all levels of the independent variable.
- If variance changes (it get wider or narrower), that called heteroscedasticity, which violates the assumptions

**逐句翻译（中文））

- 数据同质性的关键方面
- 在回归中，
- 若假定同方差性（homoscedasticity），即：残差的方差在自变量的所有水平上保持恒定。
- 若方差发生变化（变宽或变窄），则称为异方差性（heteroscedasticity），违反了模型假设。

**补充讲解（知识点详解）**

- **同方差（homoscedasticity）vs 异方差（heteroscedasticity）**是回归的第二大假设（第一大是线性）。术语拆解：homo（同）+ scedas（散布）+ ity；hetero（异）。
- 直观图像：残差图的点云应当是一条"等宽的水平带"；若呈喇叭形（x 增大残差散布变宽）→ 异方差。
- 异方差的典型场景：收入对消费的回归（高收入者消费波动大）、公司规模对研发支出（大公司波动大）。
- 异方差的后果与对策：后果——标准误估计偏差 → t 检验/置信区间不可靠（系数估计本身仍无偏）；对策——变量变换（取对数）、加权最小二乘、稳健标准误。下一页给出检验方法。

---

## 第 122 页

**课件原文（英文））

- TESTING FOR HOMOGENEITY
- Levene's Test: Tests equality of variances.
- Bartlett's Test: Sensitive to non-normality; tests homogeneity of variances.
- Box's M Test: For multivariate homogeneity of covariance matrices.
- Visual Method
  - Boxplots: Compare spread across groups.
  - Residual plots: Check for constant variance in regression models.

**逐句翻译（中文））

- 同质性检验
- Levene 检验：检验方差相等性。
- Bartlett 检验：对非正态敏感；检验方差齐性。
- Box's M 检验：用于多变量协方差矩阵的同质性。
- 图形方法：
  - 箱线图：比较各组间的散布；
  - 残差图：检查回归模型中的方差恒定性。

**补充讲解（知识点详解））

- 三种检验的选型逻辑：
  - **Levene**：对数据非正态**稳健**（默认首选）；原理是把数据换成"离组均值的偏差"再做方差分析；
  - **Bartlett**：功效高但**前提是各组正态**——非正态时容易误判（对非正态敏感的含义就在这里）；
  - **Box's M**：升级到多变量场景（多因变量），检验协方差矩阵是否相等（MANOVA 前置检查）。
- 图形优先的 EDA 精神：先看并排箱线图（箱长≈方差）与残差图（带宽），图形异常再上正式检验——检验结论也要配图形证据。
- 与第 124–126 页的讨论题衔接：三学院成绩比较正是"先查方差齐性再做 ANOVA"的标准流程。

---

## 第 123 页

**课件原文（英文））

- Data Homogeneity (Homoscedasticity) — The variance of the data (or residuals) should be constant across the range of values.
- ① What is Data Homogeneity? Data homogeneity (homoscedasticity) means the variance of the data (or residuals) is roughly constant across all levels of the independent variable.
- ② How to Check It? Use a residual plot: Plot residuals against fitted values (or an independent variable). Look for a constant spread of points (no funnel shape or pattern).
- ③ Visual Comparison: A homogeneous dataset shows constant variance, while a non-homogeneous dataset shows changing variance.
  - Homogeneous Data (Homoscedasticity)：Random scatter of points above and below zero；Constant spread of residuals；No obvious pattern (trends or curves).
  - Non-homogeneous Data (Heteroscedasticity)：Spread of residuals increases (or decreases) across fitted values；Forms a pattern (e.g., funnel shape)；Indicates non-constant variance (heteroscedasticity).
- ④ Why It Matters? Inconsistent variance (heteroscedasticity) can cause several problems: Biased Standard Errors——Standard errors may be underestimated or overestimated, leading to incorrect inference. Affect p-values and Confidence Intervals——Can lead to invalid p-values and unreliable confidence intervals. Mislead Model Interpretation——May suggest relationships that are not statistically significant or hide truly significant effects.
- ⑤ Key Takeaways: ① Check residual plots to assess homogeneity. ② A random scatter with constant spread indicates homogeneous data. ③ Non-constant variance can bias standard errors, affect p-values and confidence intervals, and mislead model interpretation.

**逐句翻译（中文））

- 数据同质性（同方差性）——数据（或残差）的方差应在整个取值范围内保持恒定。
- ① 什么是数据同质性：数据同质性（同方差性）指数据（或残差）的方差在自变量的所有水平上大致恒定。
- ② 如何检查：使用残差图——把残差对拟合值（或某个自变量）作图；寻找恒定的点散布宽度（无漏斗形或模式）。
- ③ 视觉对比：同质数据集显示恒定方差；非同质数据集显示变化的方差。同方差图：点在零线上下随机散布、残差散布恒定、无明显模式。异方差图：残差散布随拟合值增大（或减小）、形成模式（如漏斗形）、表示方差非恒定。
- ④ 为什么重要：方差不一致（异方差）会导致——标准误有偏（被低估或高估，导致错误推断）；影响 p 值与置信区间（p 值无效、置信区间不可靠）；误导模型解释（可能提示并不显著的关系，或掩盖真正显著的效应）。
- ⑤ 要点：检查残差图评估同质性；随机散布+恒定宽度表示同质；非恒定方差会使标准误有偏、影响 p 值与置信区间并误导解释。

**补充讲解（知识点详解））

- 这张信息图是"同方差性"的完整教学卡，与第 115 页"好残差图"互补：本页的重点是**第 ③ 格的左右对比图**——左图（等宽带）合格，右图（向右张开的漏斗）不合格。
- "漏斗形"是异方差的标志性视觉特征：残差散布随拟合值增大而扩张。成因通常是因变量本身右偏（如收入、房价）——对数变换常能一并解决非线性和异方差。
- 三大后果的记忆链：**方差估不准 → 标准误有偏 → p 值/置信区间失效 → 结论与显著性判断全错**。注意：异方差**不影响回归系数本身的估计**（无偏性仍在），破坏的是"推断"环节——这是概念题的高频考点。

---

## 第 124 页

**课件原文（英文）**

- DISCUSSION
- Scenario: Comparing Test Scores Across Three Faculties. A university conducts the same statistics examination for students from three faculties: Computing, Engineering, and Management. The lecturer wants to compare their average scores using ANOVA. However, before conducting the analysis, students must examine whether the variability of test scores is similar across the faculties.
- Discussion task: Examine the two graphs below. Which situation demonstrates homogeneity of variance, and why does this matter when comparing faculty performance?

**逐句翻译（中文））

- 讨论
- 情境：比较三个学院的成绩。某大学对计算学院、工学院与管理学院的学生进行同一场统计学考试。讲师想用 ANOVA 比较他们的平均分。但在分析之前，学生必须先检查三个学院的分数变异程度是否相似。
- 讨论任务：检查下面两幅图。哪种情形体现了方差齐性？为什么这在比较学院表现时很重要？

**补充讲解（知识点详解））

- ANOVA（方差分析）的三大前提：① 独立性；② 正态性；③ **方差齐性**。本讨论聚焦第三条。
- 讨论题的预期答案框架：
  - 哪种情形齐性：箱长（IQR）/散布宽度相近的那幅图（Case A）体现方差齐性；另一幅（Case B）某学院散布显著更大 → 方差不齐；
  - 为什么重要：ANOVA 用**合并方差**估计共同 σ²，若真实方差悬殊，F 统计量的分子分母失配 → 假阳性/假阴性风险上升 → "学院平均分有差异"的结论不可信。
- 应对：方差不齐时可用 Welch ANOVA（不要求方差齐）或 Kruskal-Wallis 非参数检验。

---

## 第 125 页

**课件原文（英文））

- DISCUSSION – Case Study A
- 1. What do you notice about the spread of examination scores across the three faculties?
- 2. How do the standard deviations and ranges support the assumption of homogeneity of variance?
- 3. If the three faculties have similar mean scores and similar variability, what can you conclude about the consistency of students' examination performance across the faculties?

**逐句翻译（中文））

- 讨论——案例研究 A
- 1. 你注意到三个学院考试成绩的散布有什么特点？
- 2. 标准差与极差如何支持方差齐性假设？
- 3. 若三个学院均值相近、变异程度也相近，关于各学院学生考试表现的一致性你能得出什么结论？

**补充讲解（知识点详解））

- 案例研究 A 是"齐性"的情形（三学院箱长/散布相近）。参考答案：
  1. 三个学院的散布（箱体长度、点的弥散范围）大体相同；
  2. 标准差数值接近、极差相近 → 数值证据支持方差齐性假设（Levene 检验也不会拒绝）；
  3. 结论：三学院表现一致性高——平均分相近且波动相近，说明教学效果稳定、学生水平分布相似；ANOVA 比较均值是**合法**的。
- 答题技巧：讨论题要"图形证据 + 数值证据 + 结论"三段式作答。

---

## 第 126 页

**课件原文（英文）**

- DISCUSSION – Case Study B
- 1. All three faculties have the same mean score of 62. Does this mean their examination performance is equally consistent? Explain.
- 2. Which faculty has the greatest variability in examination scores? How can you identify this from the scatter plot and standard deviations?
- 3. If the three faculties have the same mean score but very different variability, why might comparing their mean scores alone give a misleading picture of students' examination performance?

**逐句翻译（中文））

- 讨论——案例研究 B
- 1. 三个学院的平均分都是 62。这是否意味着他们的考试表现同样稳定？请解释。
- 2. 哪个学院的成绩变异最大？如何从散点图和标准差识别？
- 3. 若三个学院均分相同但变异程度差异很大，为什么只比较平均分可能对学生考试表现给出误导性图景？

**补充讲解（知识点详解））

- 案例研究 B 是"不齐性 + 均值陷阱"的情形。参考答案：
  1. **否**。均值相同只说明"中心相同"；若某学院成绩散布极宽（从 30 到 95），另一学院紧聚（55~70），两者的一致性天差地别——均值不携带散布信息；
  2. 变异最大者 = 散点图上点最弥散、标准差数值最大的学院；
  3. 只看均值会掩盖风险差异：均分 62 的两个学院，一个"人人 62 上下"，一个"一半接近满分一半濒不及格"——教学含义（因材施教 vs 整体均衡）完全不同。这就是"中心趋势必须与离散度量配套"（本章第 5–6 页）的最终演示。
- 本案例是整章的教学闭环：均值（第 9 页）→ 标准差（第 34 页）→ 箱线图（第 98 页）→ 方差齐性（第 121 页），一题串联。

---

## 第 127 页

**课件原文（英文）**

- DATA NORMALITY
- Definition: Data normality refers to the concept of a dataset following a normal distribution (also called a Gaussian distribution), which is a bell-shaped curve where most of the data points are clustered around the mean, with symmetrical tails.
- Characteristics of Normal Distribution:
  - Mean = Median = Mode
  - Symmetrical about the mean
  - 68% of data falls within one standard deviation from the mean
  - 95% falls within two standard deviations
  - 99.7% falls within three standard deviations

**逐句翻译（中文））

- 数据正态性
- 定义：数据正态性指数据集服从正态分布（又称高斯分布）——一种钟形曲线，大部分数据点聚集在均值附近，两端尾部对称。
- 正态分布的特征：
  - 均值 = 中位数 = 众数；
  - 关于均值对称；
  - 68% 的数据落在距均值一个标准差内；
  - 95% 落在两个标准差内；
  - 99.7% 落在三个标准差内。

**补充讲解（知识点详解））

- 本页是第三章正态分布内容在本章的"预告版"，68/95/99.7 法则（经验法则）完全一致。第三章会给出精确值 0.6826/0.9544/0.9974 并教授 z 分数查表计算。
- EDA 语境下的新问题不是"正态分布是什么"，而是"**我的数据是不是正态的？怎么验证？**"——答案在第 130–132 页：图形检查、描述统计、正式检验三层。
- 为什么要验证正态性：下一页给出三大应用场景，核心是 t 检验/ANOVA/回归都对正态性有假设。

---

## 第 128 页

**课件原文（英文））

- DATA NORMALITY
- Example: Let's consider the heights of a group of adult men. The data might be normally distributed, where most individuals are close to the average height, with fewer individuals being extremely tall or short. The distribution can be visualized as a bell curve.

**逐句翻译（中文））

- 数据正态性
- 例子：考虑一群成年男性的身高。数据可能服从正态分布——多数人接近平均身高，极高或极矮者较少。分布可以可视化为钟形曲线。

**补充讲解（知识点详解））

- 身高是正态分布的教科书级例子：多个微小独立因素（基因、营养……）叠加的结果趋近正态——这正是第三章中心极限定理"大量独立微小效应之和趋近正态"思想的体现。
- 反例积累（判断哪些数据**不**正态）：收入（右偏）、考试难卷成绩（左偏）、等待时间（右偏）、地震震级（右偏）——见第 63–64 页偏态例子。

---

## 第 129 页

**课件原文（英文））

- APPLICATION OF DATA NORMALITY
- Statistical Inference: Many statistical tests (e.g., t-tests, ANOVA) assume data normality. If the data is not normal, the results might be unreliable.
- Predictive Modeling: Algorithms such as linear regression work best when the data is normally distributed because they make assumptions about the data's distribution.
- Quality Control: In manufacturing processes, a normal distribution helps in setting acceptable limits for product specifications.

**逐句翻译（中文））

- 数据正态性的应用
- 统计推断：许多统计检验（如 t 检验、ANOVA）要求数据正态。若数据不正态，结果可能不可靠。
- 预测建模：线性回归等算法在数据正态时工作最佳，因为它们对数据分布做了假设。
- 质量控制：在制造过程中，正态分布有助于为产品规格设定可接受的限值。

**补充讲解（知识点详解））

- 三个应用场景各补一句：
  - 统计推断：t 检验/ANOVA 的 p 值公式基于正态假设推导；样本量大时 CLT 提供补救（均值近似正态，即使原始数据不正态——第三章第 58 页）；
  - 预测建模：更精确的说法是线性回归要求**残差**正态（不是原始数据）——第 133–135 页讨论题正是检查残差分布；
  - 质量控制：规格限（如 μ±3σ）直接来自正态假设——3σ 之外仅 0.26%，超出即报警（六西格玛管理的数学根基）。

---

## 第 130 页

**课件原文（英文））

- DATA NORMALITY – HOW?
- 1. Visual Inspection
  - Histogram: Plotting a histogram gives you a rough idea of the shape of the data. A normal distribution will typically have a bell-shaped curve.
  - Q-Q (Quantile-Quantile) Plot: A Q-Q plot compares the quantiles of the data to the quantiles of a normal distribution. If the data points fall approximately along a straight line, the data is likely normal.
  - Boxplot: This can help identify outliers or skewness, which may indicate non-normality. A symmetric boxplot without extreme outliers is a sign of normality.

**逐句翻译（中文））

- 数据正态性——如何检验？
- 1. 目视检查
  - 直方图：粗略给出数据形状。正态分布通常呈钟形曲线。
  - Q-Q（分位数-分位数）图：把数据的分位数与正态分布的分位数对比。数据点大致落在直线上，则数据很可能正态。
  - 箱线图：帮助识别离群值或偏态（可能指示非正态）。对称且无极端离群值的箱线图是正态的标志。

**补充讲解（知识点详解））

- 三种目视工具各有侧重，组成"体检套餐"：
  - 直方图：看**整体形状**（钟形？偏态？双峰？），但受组距选择影响；
  - Q-Q 图：看**尾部细节**（尾部偏离最敏感），是正态检查最可靠的图形；
  - 箱线图：看**对称性与异常值**（中位数居中？须线对称？有无 ●？）。
- 实操顺序建议：直方图概览 → 箱线图查异常 → Q-Q 图定案。三者结论冲突时以 Q-Q 图为准。
- 本章的箱线图与直方图知识（第 88–104 页）在此完成闭环。

---

## 第 131 页

**课件原文（英文））

- DATA NORMALITY – HOW?
- 2. Descriptive Statistics
  - Skewness: A measure of the asymmetry of the data distribution. For a normal distribution, skewness should be close to 0.
  - Kurtosis: A measure of the "tailedness" of the distribution. A normal distribution has a kurtosis close to 3. If kurtosis is significantly higher or lower, the data may not be normal.

**逐句翻译（中文））

- 数据正态性——如何检验？
- 2. 描述统计
  - 偏度：数据分布不对称性的度量。正态分布的偏度应接近 0。
  - 峰度：分布"尾部厚度"的度量。正态分布的峰度接近 3。若峰度显著偏高或偏低，数据可能不正态。

**补充讲解（知识点详解））

- 用偏度+峰度两个数判定正态性 = 第 62–67 页知识的直接应用：正态 ⇔ 偏度 ≈ 0 且峰度 ≈ 3。
- 经验判断口径（课件未量化，供参考）：|偏度| < 0.5 且峰度在 2–4 之间一般视为近似正态；偏度超 ±1 或峰度超 4/低于 2 明显偏离。
- 局限提示：偏度峰度只反映形状的"低阶"特征，两值合格不代表严格正态（尾部可能仍有细微偏离）——所以它们是"快筛"，正式结论仍需图形（Q-Q）与检验（下一页）。

---

## 第 132 页

**课件原文（英文））

- DATA NORMALITY – HOW?
- 3. Statistical Tests
  - Shapiro-Wilk Test: One of the most commonly used tests for normality. The null hypothesis is that the data follows a normal distribution. A small p-value (typically < 0.05) suggests that the data is not normally distributed.
  - Kolmogorov-Smirnov Test (with Lilliefors correction): Compares the sample data with a normal distribution. It tests the goodness-of-fit between the data and a normal distribution.
  - Anderson-Darling Test: An enhancement of the K-S test, it gives more weight to the tails of the distribution.
  - Jarque-Bera Test: Based on skewness and kurtosis, it tests whether the sample has the skewness and kurtosis matching a normal distribution.

**逐句翻译（中文））

- 数据正态性——如何检验？
- 3. 统计检验
  - Shapiro-Wilk 检验：最常用的正态性检验之一。原假设为数据服从正态分布。p 值很小（通常 <0.05）提示数据不正态。
  - Kolmogorov-Smirnov 检验（带 Lilliefors 校正）：将样本数据与正态分布比较，检验数据与正态分布的拟合优度。
  - Anderson-Darling 检验：K-S 检验的增强版，对分布尾部赋予更大权重。
  - Jarque-Bera 检验：基于偏度与峰度，检验样本的偏度和峰度是否与正态分布匹配。

**补充讲解（知识点详解）**

- 四种检验的选型速查：
  - **Shapiro-Wilk**：小样本（n<50）首选，功效最高——默认答案；
  - **K-S（Lilliefors）**：参数（均值方差）由数据估计时需 Lilliefors 校正，否则 p 值失真；大样本常用；
  - **Anderson-Darling**：关心**尾部**行为时选它（金融风险、极端值分析）；
  - **Jarque-Bera**：与第 131 页衔接——把偏度峰度合成一个统计量，经济金融领域常用。
- 原假设方向要背牢：**H₀ = 数据正态**。p < 0.05 → 拒绝 H₀ → 判定非正态。这与多数检验"p 小=有效应"的直觉相反——p 小在这里是"坏消息"（数据不正态）。
- 逻辑闭环：目视（第 130 页）→ 形状指标（第 131 页）→ 正式检验（本页），三层证据链是 EDA 报告的标准写法。

---

## 第 133 页

**课件原文（英文）**

- DISCUSSION
- Scenario: Predicting House Prices. A property company uses linear regression to predict house prices based on house size. After developing the model, the data analyst examines the residuals (the differences between actual and predicted house prices). Two different residual distributions are observed.
- Discussion task: Examine the two graphs below. Which distribution appears more normally distributed? Why does this matter when interpreting the regression model?

**逐句翻译（中文））

- 讨论
- 情境：预测房价。某地产公司用线性回归根据房屋面积预测房价。建模后，数据分析师检查残差（实际房价与预测房价之差）。观察到两种不同的残差分布。
- 讨论任务：检查下面两幅图。哪种分布看起来更接近正态？为什么这在解读回归模型时很重要？

**补充讲解（知识点详解）**

- 场景的知识点定位：正态性检查的**正确对象是残差**而非原始房价（原始房价通常右偏，完全正常）。回归的正态假设是"ε 服从正态"→ 用残差代理检验。
- 讨论预期答案：近似钟形、对称、集中于 0 的残差分布（Case C）更接近正态；右偏带长右尾的残差分布（Case D）偏离正态。
- 重要性：残差正态 → t 检验/置信区间/p 值有效；残差严重偏态 → 显著性检验结果不可靠，需变换变量（如对数房价）或改用稳健方法。

---

## 第 134 页

**课件原文（英文）**

- DISCUSSION – Case Study C
- 1. What do you notice about the shape and symmetry of the residual distribution?
- 2. Are most residuals close to zero or far from zero? What does this tell you about the model's prediction errors?
- 3. Why might an approximately normal distribution of residuals be useful when interpreting statistical results from a regression model?

**逐句翻译（中文））

- 讨论——案例研究 C
- 1. 你注意到残差分布的形状与对称性有什么特点？
- 2. 大多数残差接近零还是远离零？这对模型的预测误差说明了什么？
- 3. 残差近似正态分布在解读回归模型的统计结果时为何有用？

**补充讲解（知识点详解））

- 案例研究 C 是"好残差"情形。参考答案：
  1. 形状近似钟形、关于 0 对称、无长尾；
  2. 大多数残差接近零 → 模型预测误差总体很小、系统性偏差不存在（预测不系统性偏高或偏低）；
  3. 残差近似正态时：回归系数的 t 检验与置信区间**有效**；±2σ 原则可用于给预测区间；解读 "p<0.05 显著" 才有依据。
- 与案例 A/B（方差齐性）的呼应：残差体检的三项——无模式（线性）、等宽（齐性）、钟形（正态）——缺一不可。

---

## 第 135 页

**课件原文（英文）**

- DISCUSSION – Case Study D
- 1. How is the shape of this distribution different from Case A? What does the long right tail indicate?
- 2. What might large positive residuals mean when comparing actual house prices with predicted house prices?
- 3. If the residuals are strongly skewed, what should the data analyst investigate before trusting the statistical conclusions?

**逐句翻译（中文））

- 讨论——案例研究 D
- 1. 这个分布的形状与案例 A 有何不同？长长的右尾说明什么？
- 2. 大的正残差在比较实际房价与预测房价时意味着什么？
- 3. 若残差严重偏态，数据分析师在信任统计结论前应调查什么？

**补充讲解（知识点详解））

- 案例研究 D 是"坏残差"情形。参考答案：
  1. 右偏（正偏）、长右尾——少数残差极大；说明模型对某些房屋**系统性低估**；
  2. 大正残差 = 实际价远高于预测价 → 这些房子可能含有模型未纳入的价值因素（地段、学区、装修豪华、学区房溢价），即**遗漏变量**或需非线性项；
  3. 应调查：① 异常房屋的共性（遗漏变量线索）；② 是否需要变量变换（对数房价）或加入多项式项/新变量；③ 用 Q-Q 图/Shapiro-Wilk 确认非正态程度，必要时用稳健回归。
- 两案例合起来的教学闭环：残差分布是回归模型的"体检报告"——钟形对称 = 健康，偏态长尾 = 病因藏在被遗漏的结构里。

---

## 第 136 页

**课件原文（英文）**

- Thank you

**逐句翻译（中文）**

- 谢谢

**补充讲解（知识点详解）**

结束页。第二章到此完整结束。

---

## 本章知识图谱小结

```
描述性统计
├─ 集中趋势
│   ├─ 均值：x̄=Σx/n；分组 x̄=Σf·Xm/n（组中值法）
│   ├─ 中位数：排序取中；分组 M=L+((n/2−B)/G)×W
│   ├─ 众数：出现最多（可双众数）；分组 Mod=L+((fm−fm−1)/((fm−fm−1)+(fm−fm+1)))×W
│   ├─ 中列数：(max+min)/2（对极端值最脆弱）
│   └─ 分布形状：对称（三者合一）/右偏（mode<median<mean）/左偏（反之）
│       └─ 经验规则：单峰偏态时中位数≈均值与众数间 1/3 处
├─ 变异度量
│   ├─ 极差 R=max−min（只看两端）
│   ├─ 总体 σ²=Σ(X−μ)²/N；样本 s²=Σ(X−x̄)²/(n−1)（无偏，自由度 n−1）
│   ├─ 分组 s²=[Σf·Xm²−(Σf·Xm)²/n]/(n−1)
│   └─ 变异系数 CVar=s/x̄×100%（跨单位比较相对波动）
├─ 位置度量
│   ├─ Z 分数 z=(X−x̄)/s（无量纲相对位置）
│   ├─ 百分位秩=(低于数+0.5×相同数)/n×100%
│   ├─ 百分位数 c=np/100（非整进位取一个；整数取两平均）
│   ├─ 四分位数 Q1/Q2/Q3 → IQR=Q3−Q1
│   ├─ 箱线图：五数概括；骨架（须到 min/max）vs 修正（1.5×IQR 围栏，●/○ 异常值）
│   ├─ 密度图：不等组距时 density=相对频率/组宽
│   └─ 偏度（0=对称）与峰度（正态=3；尖峰>3 厚尾；平峰<3 薄尾）
├─ 可视化
│   ├─ 分类：频数分布、饼图（≤8 类，角度=相对频率×360°）、条形图（留缝）
│   ├─ 数值：点图、茎叶图（保留原值）、直方图（贴紧；组数 Sturges k=1+3.322lg n，h=R/k）
│   ├─ 双变量：散点图（正/负/无相关模式）
│   └─ 图表陷阱：纵轴不归零、面积误导、双轴操纵
└─ EDA 三假设
    ├─ 线性：散点图 + 残差图（残差=实际−预测；好图=随机无模式）
    │   └─ 时间序列：AR/MA/ARIMA；滞后图、ACF/PACF
    ├─ 同质性（方差齐）：箱线图、残差图；Levene（稳健首选）/Bartlett（需正态）/Box's M
    │   └─ 异方差 → 标准误有偏 → p 值/置信区间失效
    └─ 正态性：直方图/Q-Q 图/箱线图；偏度≈0+峰度≈3；Shapiro-Wilk/K-S/AD/JB 检验（H₀=正态）
```

## 课件勘误与标注汇总

| 页码 | 原文问题 | 正确/说明 |
|---|---|---|
| p2 | "Homogenity" | 应为 Homogeneity |
| p6 | "The owner shop in Canada" | 语句不通，应为"加拿大某鞋店的店主" |
| p10 | 用 μ 表示 10 人样本均值 | 应为 x̄；数值 55.6 正确 |
| p11 | 第 6 组 f·Xm 写 66（3×33） | 应为 99；Σf·Xm=490（非 457）；正确分组均值 **24.5**，课件 22.85 错误 |
| p14 | 标题"十大城市"只列 9 个数；排序无误 | 按实际 9 个数：中位数 = 213 |
| p23 | 分组众数 176.43 | 正确 = 174.5+(2/7)×5 = **175.93** |
| p25 | "Minnestosa" | 应为 Minnesota（明尼苏达州） |
| p49 | "Z crore" | 应为 Z score |
| p51 | 排序表把 5 写成 4 | 原数据为 5；不影响 12 的百分位秩 65% |
| p54 | "From example 17" | 应为 example 18 |
| p54 | c=10×25/100 写成 2.1 | 应为 **2.5** → 进位取位置 3；按正确排序第 3 个值为 5 |
| p89 | h = R/i 注释为 "number of cells" | h 是组距（组宽），i 才是组数；Sturges：组数=1+3.322lg n |
| p113 | 残差公式行尾多余 "2" | 残差 = 实际值 − 预测值（无平方） |
| p120 | "YYYY MM-DD" | 应为 YYYY-MM-DD |
