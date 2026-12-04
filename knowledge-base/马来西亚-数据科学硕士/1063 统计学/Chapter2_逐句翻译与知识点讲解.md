# Chapter 2 逐句翻译与知识点讲解

> 课程：MCST1063 | Statistics for Data Science
> 课件：Chapter 2 — Descriptive Statistics（描述性统计）
> 讲者：Dr Sharin Hazlin binti Huspi
> 说明：按原 PDF 页序组织。每页包含「原文 → 逐句翻译 → 知识点讲解」。图片页已逐张核对原页并抄录图中文字。公式统一用 LaTeX 表示。

---

## 章节概述

本章是「描述性统计」的完整工具箱，分五大块：
1. Introduction（导论）：为什么"平均数"这个词有歧义。
2. Measures of Central Tendency（集中趋势度量）：mean、median、mode、midrange、weighted mean 及分布形状。
3. Measures of Variation（变异度量）：range、variance、standard deviation、grouped data、coefficient of variation。
4. Measures of Position（位置度量）：z-score、percentile、quartile、decile、outlier、skewness、kurtosis、boxplot。
5. Visualization 与 Exploratory Data Analysis（可视化与探索性数据分析）：分类/数值数据图表、残差图、线性/齐性/正态性检验。

## 学习要点

- 样本与总体的方差分母不同：样本用 n−1，总体用 N。
- z-score 让不同量纲的分数可比（无量纲）。
- 箱线图用五数概括；修正箱线图用 1.5×IQR 判定异常值。
- 偏度看尾巴方向，峰度看尾部厚度（正态峰度＝3）。
- EDA 三假设：linearity（线性）、homogeneity（方差齐性）、normality（正态性）。

---

## 第 1 页（封面）

**原文**：Chapter 2: Descriptive Statistics / Prepared by: Dr Sharin Hazlin binti Huspi / Faculty of Computing Innovating Sustainable Solutions / MCST1063 | STATISTICS FOR DATA SCIENCE
**翻译**：第 2 章：描述性统计／编写者：Sharin Hazlin binti Huspi 博士／计算机学院·创新可持续解决方案／MCST1063｜数据科学统计学

---

## 第 2 页（CHAPTER CONTENT）

**原文**
> CHAPTER CONTENT
> Introduction
> Measures of Central Tendency — The mean, The median, The mode, The midrange, The weighted mean, Distribution shapes
> Measures of Variation — Range, Population variation & SD, Sample variation and SD, Variance and SD for grouped data
> Measures of Position — Standard scores, Percentiles, Quartiles and Deciles, Outliers, Skewness and kurtosis
> Visualization
> Exploratory Data Analysis — Linearity, Homogenity, Normality

**翻译**
> 章节内容
> 导论
> 集中趋势度量——均值、中位数、众数、中距数、加权均值、分布形状
> 变异度量——极差、总体方差与标准差、样本方差与标准差、分组数据的方差与标准差
> 位置度量——标准分数、百分位数、四分位数与十分位数、异常值、偏度与峰度
> 可视化
> 探索性数据分析——线性、齐性、正态性

**讲解**
注意 "Homogenity" 是拼写错误，应为 Homogeneity（齐性）。本章结构遵循描述数据的标准流程：先描述中心，再描述离散，再定位个体，最后用图形与诊断工具检查假设。

---

## 第 3–4 页（INTRODUCTION 分隔页）

**原文／翻译**：INTRODUCTION → 导论。两页为标题与图示，无正文句子。

---

## 第 5 页

**原文**
> The word average is ambiguous.
> Several methods to obtain average.
> Measures of average also called measures of central tendency, includes, Mean, median, mode, midrange.

**翻译**
> "平均"这个词含义模糊。
> 有多种求"平均"的方法。
> 平均的度量也称为集中趋势度量，包括均值、中位数、众数、中距数。

**讲解**
"Average" 日常用法混乱：统计里严格指 arithmetic mean（算术平均），但也可泛指任何代表"典型值"的指标。这就是为什么报告数据时要写明用的是 mean 还是 median。例如收入数据右偏，用 mean 会被少数高收入者拉高，median 更稳健。

---

## 第 6 页

**原文**
> The owner shop in Canada, should they just order size 8 for male?
> Data value are dispersed — Measures of variation or measures of dispersion — Range, Variance, Standard deviation.

**翻译**
> 加拿大那家店的老板，应该只进男式 8 码吗？
> 数据值是分散的——因此需要变异度量或离散度量——极差、方差、标准差。

**讲解**
这个例子说明：只知道"平均鞋码是 8"不够，因为尺码有分布。如果只进 8 码会丢失大量顾客。离散度量回答"数据围绕中心散开多少"。

---

## 第 7 页（MEASURES OF CENTRAL TENDENCY 分隔页）

**原文／翻译**：MEASURES OF CENTRAL TENDENCY → 集中趋势度量

---

## 第 8 页

**原文**
> A measure of central tendency of a distribution is a numerical value that describes the central position of the data or how the data tend to build up in the center.
> Measurements: Mean, Mode, Median.

**翻译**
> 分布的集中趋势度量是一个数值，用来描述数据的中心位置，或数据在中心聚集的方式。
> 度量指标：均值、众数、中位数。

**讲解**
三种度量各有适用场景：均值利用全部信息但对异常值敏感；中位数对异常值稳健；众数适用于分类数据。

---

## 第 9 页（MEAN）

**原文**
> Sample: X̄; Population: μ
> The raw data: X̄ = Σx / n
> Group data: X̄ = Σ(f × Xₘ) / n
> MEAN
> Mean is the sum of the observations divided by the number of observations.
> The most common measure of central tendency.

**翻译**
> 样本均值：X̄；总体均值：μ
> 原始数据：X̄ = Σx / n
> 分组数据：X̄ = Σ(f × Xₘ) / n
> 均值
> 均值是各观测值之和除以观测个数。
> 最常用的集中趋势度量。

**讲解**
分组数据公式中 Xₘ 是组中值（midpoint），f 是频数。用组中值代替真实值是近似，因为原始数据已丢失。均值性质：Σ(x − X̄) = 0；对异常值敏感。

---

## 第 10 页（EXAMPLE 1）

**原文**
> Increasing join extension is one goal of athletic trainers. In study to investigate the effect of a therapy that uses ultrasound and stretching passive knee extension was measured after treatment. Passive knee extension (in degree) is given for each of 10 participants in the study (59, 46, 64, 49, 56, 70, 45, 52, 63, 52).
> μ = (59+46+64+49+56+70+45+52+63+52)/10 = 55.6

**翻译**
> 增加关节伸展度是运动教练的目标之一。一项研究考察了"超声＋拉伸"疗法的效果，治疗后测量了被动膝关节伸展度。10 名参与者的被动膝关节伸展度（单位：度）为：59、46、64、49、56、70、45、52、63、52。
> μ = (59+46+64+49+56+70+45+52+63+52)/10 = 55.6

**讲解**
计算核对：总和 556，除以 10 得 55.6。注意课件用 μ 表示，但这 10 人是一个样本，严格应写 X̄ = 55.6；μ 只用于总体。这是符号使用不严谨之处。

---

## 第 11 页（EXAMPLE 2: Mean for Grouped Data）

**原文**
> Given data below for the distribution of the miles that 20 randomly selected runners ran during a given week: Class boundary 5.5–10.5, 10.5–15.5, 15.5–20.5, 20.5–25.5, 25.5–30.5, 30.5–35.5, 35.5–40.5; Frequency 1, 2, 3, 5, 4, 3, 2. Midpoints 8, 13, 18, 23, 28, 33, 38; f×Xₘ = 8, 26, 54, 115, 112, 66, 76; SUM = 20, 457.
> Mean: 457/20 = 22.85

**翻译**
> 下表给出随机抽取的 20 名跑者某一周跑步里程的分布：组界 5.5–10.5、10.5–15.5、15.5–20.5、20.5–25.5、25.5–30.5、30.5–35.5、35.5–40.5；频数 1、2、3、5、4、3、2。组中值 8、13、18、23、28、33、38；f×Xₘ 分别为 8、26、54、115、112、66、76；合计 n=20、ΣfXₘ=457。
> 均值：457/20 = 22.85

**讲解**
组中值＝(下限+上限)/2，如 (5.5+10.5)/2=8。用 8 代表该组所有数据的近似值。核对：8+26+54+115+112+66+76=457，正确。

---

## 第 12 页（MEDIAN）

**原文**
> The halfway point in a data set.
> The data must be arranged in order, called data array.
> Specific value in the data set or will fall between two values.
> Raw data / Grouped data
> median = [number of data points] / 2

**翻译**
> 数据集中的中点。
> 数据必须按顺序排列，称为数据阵列（data array）。
> 中位数可能是数据集中的某个具体值，也可能落在两个值之间。
> 原始数据／分组数据
> 中位数位置 = 数据点个数 / 2

**讲解**
注意课件只写了"位置公式"，没写取平均的规则：n 为奇数取第 (n+1)/2 个；n 为偶数取第 n/2 与 n/2+1 个的平均。

---

## 第 13 页（EXAMPLE 3）

**原文**：Find the median for the ages of seven preschool children. The age are 1,3,4,2,3,5,1. → 1,1,2,3,3,4,5 → median = 3
**翻译**：求 7 名学龄前儿童年龄的中位数。年龄为 1、3、4、2、3、5、1。排序后 1、1、2、3、3、4、5 → 中位数 = 3
**讲解**：n=7 为奇数，第 4 个数即中位数。

---

## 第 14 页（EXAMPLE 4）

**原文**
> The number of cloudy days for the top ten cloudiest cities is shown, find the median. 209, 223, 211, 227, 213, 240, 211, 229, 212. What the answer?
> 209, 211, 211, 212, 213, 223, 227, 229, 240

**翻译**
> 下表为"最阴天城市前十名"的阴天数，求中位数：209、223、211、227、213、240、211、229、212。答案是什么？
> 排序后：209、211、211、212、213、223、227、229、240

**讲解**
勘误：题目说"前十个城市"但只列了 9 个数。按 9 个数算，中位数是第 5 个＝213。课件只给排序结果未给答案，应补 213。

---

## 第 15 页（MEDIAN FOR GROUPED DATA）

**原文**
> Estimated Median = L + (n/2 − B)/G × W
> Where: L: lower class boundary of the group containing the median; n: total number of values; B: cumulative frequency of the group before the median group; G: frequency of the median group; W: the group width.

**翻译**
> 估计中位数 = L + (n/2 − B)/G × W
> 其中：L 为含中位数组的下组界；n 为总频数；B 为中位数组前一组的累计频数；G 为中位数组的频数；W 为组距。

**讲解**
这是线性插值公式：假设组内数据均匀分布。先找 n/2 落在哪一组，再用组内比例定位。

---

## 第 16–17 页（EXAMPLE 5）

**原文**
> We grew fifty baby carrots using special soil. We dig them up and measure their lengths (to the nearest mm) and group the results: Length (mm) 149.5–154.5, 154.5–159.5, 159.5–164.5, 164.5–169.5, 169.5–174.5, 174.5–179.5, 179.5–184.5, 184.5–189.5; Frequency 5, 2, 6, 8, 9, 11, 6, 3.
> Cumulative: 5, 7, 13, 21, 30, 41, 47, 50. L=169.5, W=174.5−169.5=5, B=21, G=9, n=50, 50/2=25, M=171.722

**翻译**
> 我们用特殊土壤种了 50 根小胡萝卜，挖出后测量长度（精确到毫米）并分组：长度（mm）149.5–154.5、154.5–159.5、159.5–164.5、164.5–169.5、169.5–174.5、174.5–179.5、179.5–184.5、184.5–189.5；频数 5、2、6、8、9、11、6、3。
> 累计频数：5、7、13、21、30、41、47、50。L=169.5，W=174.5−169.5=5，B=21，G=9，n=50，50/2=25，M=171.722

**讲解**
核对：169.5 + (25−21)/9 × 5 = 169.5 + 2.222 = 171.722，正确。25 落在累计频数 21 与 30 之间，所以中位数组是 169.5–174.5。

---

## 第 18 页（MODE）

**原文**
> The value that occurs most often in the data set.
> A data can be one mode, 2 modes or no mode at all.
> Raw data / Grouped data — The modal class is the class with the largest frequency.

**翻译**
> 数据集中出现次数最多的值。
> 数据可以有一个众数、两个众数或没有众数。
> 原始数据／分组数据——众数组是频数最大的组。

**讲解**
有两个众数叫 bimodal（双峰），多个叫 multimodal；所有值频数相同则 no mode。众数唯一适用于定性数据的"集中趋势"。

---

## 第 19 页（EXAMPLE 6）

**原文**：Eleven different automobiles were tested at a speed of 15 miles per hour for stopping distance. The data, in feet, are: 15, 18, 18, 18, 20, 22, 24, 24, 24, 26, 26. Find the mode.
**翻译**：11 辆不同汽车以每小时 15 英里速度测试制动距离，数据（英尺）为：15、18、18、18、20、22、24、24、24、26、26。求众数。
**讲解**：18 和 24 各出现 3 次，故为双峰（bimodal）：18 与 24。

---

## 第 20 页（EXAMPLE 7）

**原文**：Find the modal class for the frequency distribution for miles of 20 runners ran in one week: Class boundary 5.5–10.5 ... 35.5–40.5; Frequency 1, 2, 3, 5, 4, 3, 2.
**翻译**：求 20 名跑者一周跑步里程频数分布的众数组：组界 5.5–10.5 至 35.5–40.5；频数 1、2、3、5、4、3、2。
**讲解**：最大频数 5 对应组 20.5–25.5，即众数组。

---

## 第 21 页（MODE FOR GROUPED DATA）

**原文**
> estimated Mode = L + (fₘ − fₘ₋₁) / [(fₘ − fₘ₋₁) + (fₘ − fₘ₊₁)] × W
> Where: L: lower class boundary of the modal group; fₘ₋₁: frequency of the group before the modal group; fₘ: frequency of the modal group; fₘ₊₁: frequency of the group after the modal group; W: group width.

**翻译**
> 估计众数 = L + (fₘ − fₘ₋₁)/[(fₘ − fₘ₋₁) + (fₘ − fₘ₊₁)] × W
> 其中：L 为众数组下组界；fₘ₋₁ 为前一组频数；fₘ 为众数组频数；fₘ₊₁ 为后一组频数；W 为组距。

**讲解**
该公式按众数组与相邻组频数之差进行插值，邻组频数越接近众数组，估计众数越靠近该侧。

---

## 第 22–23 页（EXAMPLE 7: Mode for Grouped Data）

**原文**
> Same carrot data. L=174.5, W=5, Fm=11, Fm−1=9, Fm+1=6. Mod = 176.43

**翻译**
> 同一组胡萝卜数据。L=174.5，W=5，fₘ=11，fₘ₋₁=9，fₘ₊₁=6。众数 = 176.43

**讲解**
勘误：按课件给出的公式计算：174.5 + (11−9)/[(11−9)+(11−6)]×5 = 174.5 + 2/7×5 = 174.5 + 1.429 = **175.93**，不是 176.43。课件结果有误，正确值约 175.93 mm。

---

## 第 24 页（THE MIDRANGE）

**原文**
> Rough estimate of the middle.
> Very rough estimate of the average.
> Effected by one extremely high or low value.
> MR = (lowest value + highest value) / 2

**翻译**
> 对中点的粗略估计。
> 对平均数的非常粗略的估计。
> 会受一个极高或极低值影响。
> 中距数 MR =（最小值 + 最大值）/ 2

**讲解**
Midrange 只用两个极端值，忽略中间全部信息，所以极不稳健。原文 "Effected" 应为 "Affected"。

---

## 第 25 页（EXAMPLE 8）

**原文**：In the last two winter seasons, the city Brownsville, Minnestosa, reported these numbers of water-line breaks per month: 2,3,6,8,4,1. Find the midrange. MR = (1+8)/2 = 4.5
**翻译**：过去两个冬季，明尼苏达州布朗斯维尔市每月水管爆裂数为：2、3、6、8、4、1。求中距数。MR = (1+8)/2 = 4.5
**讲解**：最小 1，最大 8，中距数 4.5。注意与中位数（排序后 1,2,3,4,6,8，中位数=(3+4)/2=3.5）区分。

---

## 第 26 页（EXAMPLE 9）

**原文**：Suppose the numbers of water-line breaks per month: 2,3,6,16,4,1. Find the midrange. MR = (1+16)/2 = 8.5
**翻译**：假设每月水管爆裂数为：2、3、6、16、4、1。求中距数。MR = (1+16)/2 = 8.5
**讲解**：仅把 8 改成 16（一个异常值），中距数就从 4.5 跳到 8.5，直观展示其不稳健性；而中位数仍是 3.5。

---

## 第 27–28 页（图示与讨论页）

**原文**
> Can we calculate the exact mean number of death from this table?
> If you were designing a survey, would you use open-ended classes? Why or why not?

**翻译**
> 我们能从这张表算出确切的死亡人数均值吗？
> 如果你设计一份调查，会使用开口组吗？为什么？

**讲解**
开口组（如"65 岁以上"）没有明确上限，无法取组中值，因此不能算确切均值，只能近似。设计调查时应尽量避免开口组，除非必要时说明其近似性。

---

## 第 29 页（MEASURES OF VARIATION 分隔页）

**原文／翻译**：MEASURES OF VARIATION → 变异度量

---

## 第 30 页（RANGE）

**原文**
> The simplest measurement: R = highest value − lowest value
> EXAMPLE 10: Salary for the staff of the XYZ manufacturing company: Owner $100,000; Manager $40,000; Sales Representative $30,000; Workers $25,000; Clerks $15,000; Assistant manager $18,000. Find the range.

**翻译**
> 最简单的度量：R = 最大值 − 最小值
> 例 10：XYZ 制造公司员工薪资：老板 100,000 美元；经理 40,000；销售代表 30,000；工人 25,000；文员 15,000；助理经理 18,000。求极差。

**讲解**
R = 100,000 − 15,000 = 85,000 美元。极差只考虑两个极端值，对异常值极敏感，且忽略中间分布。

---

## 第 31 页（POPULATION'S VARIANCE）

**原文**
> Rounding rule: the final answer should be rounded to one or more decimal place than the original data.
> σ² = Σ(X − μ)² / N
> X = individual value; μ = population mean; N = population size

**翻译**
> 舍入规则：最终答案应比原始数据多保留一位或更多小数。
> σ² = Σ(X − μ)² / N
> X 为个体值；μ 为总体均值；N 为总体容量。

**讲解**
总体方差除以 N。舍入规则的意思是：若原始数据是整数，结果保留至少 1 位小数，避免中间舍入误差。

---

## 第 32 页（POPULATION'S STANDARD DEVIATION）

**原文**
> STANDARD DEVIATION: Square root of the variance.
> σ = √σ² = √[Σ(X − μ)² / N]

**翻译**
> 标准差：方差的平方根。
> σ = √σ² = √[Σ(X − μ)² / N]

**讲解**
标准差把方差还原到原单位，便于解释。σ 越大表示数据越分散。

---

## 第 33 页（SAMPLE VARIANCE AND STANDARD DEVIATION）

**原文**
> Sample is small (usually less than 30).
> Variance: Divide by (n−1): giving slightly larger value; An unbiased estimate of the population variance.
> mean (x̄) cannot mix with variance (s²) – why?
> s² = Σ(X − X̄)² / (n−1); X̄ = sample mean; n = sample size

**翻译**
> 样本较小（通常少于 30）。
> 方差：除以 (n−1)：得到稍大的值；是总体方差的无偏估计。
> 样本均值 x̄ 不能与方差 s² 混用——为什么？
> s² = Σ(X − X̄)² / (n−1)；X̄ 为样本均值；n 为样本容量。

**讲解**
"不能混用"指不能在样本方差公式里用总体均值 μ，也不能在总体方差公式里用样本均值 x̄。除以 n−1 的原因：用 x̄ 代替未知 μ 会损失一个自由度，且 Σ(X−x̄)² 系统偏小，除以 n−1 可得到无偏估计（Bessel 校正）。

---

## 第 34 页（Sample standard deviation）

**原文**：# Sample standard deviation: s = √s² = √[Σ(X − X̄)² / (n−1)]
**翻译**：样本标准差：s = √s² = √[Σ(X − X̄)² / (n−1)]

**讲解**
记忆：分母 n−1 只用于样本；总体用 N。

---

## 第 35 页（EXAMPLE 11）

**原文**：Find the variance and standard deviation for the data set for brand A as follows (kg): 10, 60, 50, 30, 40, 20.
**翻译**：求 A 品牌数据的方差和标准差（kg）：10、60、50、30、40、20。
**讲解**
均值 = 35。离差平方和 = 625+625+225+25+25+225 = 1750。
若视为样本：s² = 1750/5 = 350，s = 18.71 kg；若视为总体：σ² = 1750/6 ≈ 291.67，σ ≈ 17.08 kg。课件未说明是样本还是总体，应明确。

---

## 第 36 页（EXAMPLE 12）

**原文**：Find the variance and standard deviation for brand B pain data set. The months were: 35, 45, 30, 35, 40, 25.
**翻译**：求 B 品牌数据的方差和标准差，月份数据为：35、45、30、35、40、25。
**讲解**
均值 = 35。离差平方和 = 0+100+25+0+25+100 = 250。样本方差 = 250/5 = 50，s ≈ 7.07 kg。对比 A 品牌 18.71，B 品牌波动小得多。

---

## 第 37 页（EXAMPLE 13）

**原文**：Find the sample variance and standard deviation for the amount of European auto sales for a sample of 6 years: 11.2, 11.9, 12.0, 12.8, 13.4, 14.3 (millions of dollars).
**翻译**：求 6 年欧洲汽车销售额样本的方差和标准差（百万美元）：11.2、11.9、12.0、12.8、13.4、14.3。
**讲解**
均值 = 12.6；离差平方和 = 1.96+0.49+0.36+0.04+0.64+2.89 = 6.38；s² = 6.38/5 = 1.276；s ≈ 1.13（百万美元）。

---

## 第 38 页（VARIANCE AND SD FOR GROUPED DATA）

**原文**
> Use midpoint of each class.
> The procedure still the same as for raw data.
> s² = [Σf·Xₘ² − (Σf·Xₘ)²/n] / (n−1)

**翻译**
> 使用每组的组中值。
> 步骤与原始数据相同。
> s² = [Σf·Xₘ² − (Σf·Xₘ)²/n] / (n−1)

**讲解**
课件公式提取成 "σ f.Xm² − σ f.Xm ²/n / n−1"，正确写法是上面的计算式：先算 ΣfXₘ²，再减去 (ΣfXₘ)²/n，最后除以 n−1。

---

## 第 39–40 页（EXAMPLE 14）

**原文**：Find the variance and the standard deviation for the frequency distribution of the number of miles that 20 runners ran during one week (class boundaries 5.5–10.5 ... 35.5–40.5; frequency 1,2,3,5,4,3,2). Table columns: Class, Frequency (f), Midpoint (Xₘ), f·Xₘ, f·Xₘ².
**翻译**：求 20 名跑者一周跑步里程频数分布的方差和标准差（组界 5.5–10.5 至 35.5–40.5；频数 1、2、3、5、4、3、2）。表列：组、频数 f、组中值 Xₘ、f·Xₘ、f·Xₘ²。
**讲解**
前面已算 ΣfXₘ = 457，均值 22.85。继续算 ΣfXₘ² = 8²×1 + 13²×2 + 18²×3 + 23²×5 + 28²×4 + 33²×3 + 38²×2 = 64+338+972+2645+3136+3267+2888 = 13310。s² = [13310 − 457²/20]/19 = [13310 − 10442.45]/19 = 2867.55/19 ≈ 150.92；s ≈ 12.29 英里。

---

## 第 41 页（COEFFICIENT OF VARIATION）

**原文**
> Want to compare standard deviations the units are different.
> For sample: CVar = (s / X̄) × 100%
> For Population: CVar = (σ / μ) × 100%

**翻译**
> 当单位不同时，希望比较标准差。
> 样本：CVar = (s / X̄) × 100%
> 总体：CVar = (σ / μ) × 100%

**讲解**
变异系数 CV 是标准差除以均值，消去单位，用于比较不同量纲或不同均值水平的数据离散程度。均值接近 0 时 CV 不稳定，慎用。

---

## 第 42 页（EXAMPLE 15）

**原文**
> The mean of the number of sales of cars over a 3-month period is 87, and the standard deviation is 5. The mean of commission is $5225 and the standard deviation is $773. Compare the variations of the two. 5/87 × 100 = 5.747; 773/5225 × 100 = 14.794.

**翻译**
> 3 个月内汽车销售数量的均值为 87，标准差为 5；佣金的均值为 5225 美元，标准差为 773 美元。比较两者的变异程度。5/87×100 = 5.747；773/5225×100 = 14.794。

**讲解**
汽车销量 CV≈5.75%，佣金 CV≈14.79%，因此佣金的相对波动更大。注意不能直接比较 5 与 773，因为单位不同。

---

## 第 43 页（图示页）

**原文／翻译**：仅标题 MEASURES OF VARIATION 与图片，无正文。

---

## 第 44 页（MEASURES OF POSITIONS 分隔页）

**原文／翻译**：MEASURES OF POSITIONS → 位置度量

---

## 第 45 页

**原文**
> A measure of position tells us where a particular value is located within a dataset compared to other values.
> It helps us understand whether a value is low, middle, or high relative to the rest of the data.
> Use to locate the relative position of a data value in the data set.

**翻译**
> 位置度量告诉我们某个特定值相对于其他值在数据集中的位置。
> 它帮助我们理解某个值相对于其余数据是偏低、居中还是偏高。
> 用于定位数据值在数据集中的相对位置。

**讲解**
位置度量回答"这个个体处在什么位置"，而集中/变异度量回答"整体长什么样"。

---

## 第 46 页（STANDARD SCORE）

**原文**
> You can't compare apples and orange.
> Direct comparison of raw score is impossible.
> Can made a comparison of a relative standard similar.
> Use standard score use mean and standard deviation (unitless).
> Z = (Value − mean) / standard deviation

**翻译**
> 不能拿苹果和橙子比较。
> 原始分数无法直接比较。
> 可以用相似的相对标准来比较。
> 使用标准分数，借助均值和标准差（无量纲）。
> Z =（数值 − 均值）/ 标准差

**讲解**
Z-score 把不同分布的数据转换到同一把尺子上：平均值对应 z=0，高于均值 1 个标准差对应 z=1。

---

## 第 47 页

**原文**：Z score for samples: Z = (X − X̄)/s; Z score for populations: Z = (X − μ)/σ
**翻译**：样本 z 分数：Z = (X − X̄)/s；总体 z 分数：Z = (X − μ)/σ
**讲解**：课件 "Z crore" 是 "Z score" 的笔误。

---

## 第 48 页（EXAMPLE 16）

**原文**
> A student scored 65 on a calculus test that had a mean of 50 and a standard deviation of 10. She scored 30 on a history test with mean 25 and standard deviation 5. Compare her relative position on the two tests. Z_calc = (65−50)/10 = 1.5; Z_hist = (30−25)/5 = 1.

**翻译**
> 一名学生微积分考试得 65 分，该科均值 50、标准差 10；历史考试得 30 分，均值 25、标准差 5。比较她两次考试的相对位置。Z_calc = (65−50)/10 = 1.5；Z_hist = (30−25)/5 = 1。

**讲解**
虽然原始分 65 与 30 不可比，但 z 分数 1.5 > 1，说明微积分相对表现更好。

---

## 第 49 页（EXAMPLE 17）

**原文**：Find the Z score for each test and state which is higher: Test A: X=38, mean=40, SD=5; Test B: X=94, mean=100, SD=10.
**翻译**：求每次考试的 z 分数并说明哪个更高：测验 A：X=38，均值 40，标准差 5；测验 B：X=94，均值 100，标准差 10。
**讲解**
z_A = (38−40)/5 = −0.4；z_B = (94−100)/10 = −0.6。−0.4 > −0.6，所以 A 相对更高（虽然两科都低于均值）。

---

## 第 50 页（PERCENTILES）

**原文**
> In a population or a sample, the P-th percentile is a value such that at least P percent of the values take on this value or less and at least (100−P) percent of the values take on this value or more.
> Used in educational and health-related fields to indicate the position of an individual in a group.
> Divide the data set into 100 equal groups and given value of X.

**翻译**
> 在总体或样本中，第 P 百分位数是这样一个值：至少 P% 的值小于或等于它，且至少 (100−P)% 的值大于或等于它。
> 用于教育和健康领域，表示个体在群体中的位置。
> 将数据集分成 100 个相等的组，并给出 X 值。

**讲解**
百分位数是"低于该值的比例"。第 90 百分位意味着 90% 的观测不超过它。

---

## 第 51 页（EXAMPLE 18）

**原文**
> A teacher gives a 20-point test to 10 students. The scores are: 18, 15, 12, 6, 8, 2, 3, 5, 20, 10. Find the percentile rank of 12.
> 1. Sort the data & get the position: 2, 3, 4, 6, 8, 10, 12, 15, 18, 20.
> 2. Calculate: (6+0.5)/10 × 100 = 65%

**翻译**
> 老师对 10 名学生进行 20 分制测验，分数为：18、15、12、6、8、2、3、5、20、10。求 12 分的百分位秩。
> 1. 排序并确定位置：2、3、4、6、8、10、12、15、18、20。
> 2. 计算：(6+0.5)/10 × 100 = 65%

**讲解**
勘误：原始数据有 5，排序后写成 4 是笔误，正确排序为 2、3、5、6、8、10、12、15、18、20。但 12 以下仍有 6 个数，故百分位秩 65% 不受影响。公式含义：低于该值的个数 + 该值自身的一半，除以总数。

---

## 第 52 页（EXAMPLE 19）

**原文**：From example 18, find the percentile rank for score of 6.
**翻译**：由例 18，求 6 分的百分位秩。
**讲解**
低于 6 的有 2、3、5 共 3 个，故 (3+0.5)/10×100 = 35%。

---

## 第 53 页（DATA VALUE CORRESPONDING TO A GIVEN PERCENTILE）

**原文**
> Steps: 1. Arrange the data, smallest to the largest. 2. Use formula: c = n × p/100 (n = total number of values, p = percentile). 3. Count the number.
> NOTE: If C is not a whole number: Round up, and count the number. If C is whole number: Use the value halfway between the c and c+1 value.

**翻译**
> 步骤：1. 将数据从小到大排列。2. 使用公式：c = n × p/100（n 为数值总数，p 为百分位数）。3. 数出对应位置。
> 注意：若 c 不是整数：向上取整后数数。若 c 是整数：取第 c 个与第 c+1 个值的中间值。

**讲解**
这是"由百分位反查数值"的常用规则，与上一页"由数值查百分位秩"方向相反。

---

## 第 54 页（EXAMPLE 20）

**原文**
> From example 17, find a) The value corresponding to the 25th percentile: c = 10×25/100 = 2.1 = [3] (position) → 4. b) The value that corresponds to the 60th percentile: c = 10×60/100 = 6 (position). Because it is a round number, get number in position [6]=10 and [7]=12: (10+12)/2 = 11.

**翻译**
> 由例 17，求 a) 第 25 百分位数对应的值：c = 10×25/100 = 2.1 = [3]（位置）→ 4。b) 第 60 百分位数对应的值：c = 10×60/100 = 6（位置）。因为是整数，取第 [6] 个＝10 与第 [7] 个＝12 的中间值：(10+12)/2 = 11。

**讲解**
勘误：10×25/100 = 2.5，不是 2.1；向上取整为 3，对应第 3 个值。若用正确排序数据 2、3、5、6、8、10、12、15、18、20，第 3 个是 5（课件写 4，源于前面把 5 误写成 4）。b 部分正确：第 60 百分位＝11。

---

## 第 55 页（QUARTILES AND DECILES）

**原文**
> Q1: 25%, Q2: 50%, Q3: 75%
> Steps: 1. Arrange the data. 2. Find the median of the data: Q2. 3. Find the median of the data that fall below Q2: Q1. 4. Find the median of the data that fall above Q2: Q3.

**翻译**
> Q1：25%，Q2：50%，Q3：75%
> 步骤：1. 排列数据。2. 求数据的中位数：Q2。3. 求 Q2 以下数据的中位数：Q1。4. 求 Q2 以上数据的中位数：Q3。

**讲解**
四分位数把数据四等分；十分位数（deciles）把数据十等分。IQR = Q3 − Q1，是箱线图的核心。

---

## 第 56 页（EXAMPLE 21）

**原文**
> Find Q1, Q2, and Q3 for the data set 15, 13, 6, 5, 12, 50, 22, 18. Sorted: 5, 6, 12, 13, 15, 18, 22, 50. Q1: c = 8×25/100 = [2]; so [2]+[3] → (6+12)/2 = 9. Q2: c = 8×50/100 = [4]; so [4]+[5] → (13+15)/2 = 14. Q3: c = 8×75/100 = [6]; so [6]+[7] → (18+22)/2 = 20.

**翻译**
> 求数据集 15、13、6、5、12、50、22、18 的 Q1、Q2、Q3。排序：5、6、12、13、15、18、22、50。Q1：c = 8×25/100 = [2]，故取 [2] 与 [3]：(6+12)/2 = 9。Q2：c = 8×50/100 = [4]，故取 [4] 与 [5]：(13+15)/2 = 14。Q3：c = 8×75/100 = [6]，故取 [6] 与 [7]：(18+22)/2 = 20。

**讲解**
数值 50 是明显异常值，但对四分位数影响很小（Q3 仅 20），再次体现四分位数的稳健性。

---

## 第 57 页（EDA 与箱线图）

**原文**
> Data are presented graphically using box plot.
> Purpose EDA: to examine data to find out what information can be discovered about the data such as the centre and the spread.
> Five-Number Summary and Boxplots: 1. The lowest value of the data set (minimum); 2. Q1; 3. The median Q2; 4. Q3; 5. The highest value of the data set.

**翻译**
> 数据用箱线图以图形方式呈现。
> EDA 的目的：检查数据，发现有关数据的信息，如中心和离散程度。
> 五数概括与箱线图：1. 最小值；2. Q1；3. 中位数 Q2；4. Q3；5. 最大值。

**讲解**
箱线图把五数概括画成"箱（Q1 到 Q3）＋中线（中位数）＋须（延伸到最小/最大值）"，一眼看出中心、离散与偏态。

---

## 第 58 页（EXAMPLE 22）

**原文**
> A dietitian is interested in comparing the sodium content of real with the sodium content of a cheese substitute. The data for two random samples are shown. Compare the distributions using boxplots. Real Cheese: 310, 420, 45, 40, 220, 240, 180, 90. Cheese substitute: 270, 180, 250, 290, 130, 260, 340, 310.

**翻译**
> 一位营养师想比较真实奶酪与奶酪替代品的钠含量。两个随机样本数据如下，请用箱线图比较其分布。真实奶酪：310、420、45、40、220、240、180、90；奶酪替代品：270、180、250、290、130、260、340、310。

**讲解**
真实奶酪范围 40–420，跨度大且有极端值；替代品范围 130–340，更集中。箱线图比较时看中位数位置、箱宽（IQR）与须长度。

---

## 第 59 页（INFORMATION OBTAINED FROM BOXPLOT）

**原文**
> 1. If a median near the centre of the box, the distribution is approximately symmetric.
> 2. If the median falls to the left of the centre of the box: the distribution is positive skewed.
> 3. If the median falls to the right of the centre: negative skewed.
> 4. If the lines are about the same length: approximately symmetric.
> 5. Right line larger than the left line: positive skewed.
> 6. Left line larger than the right line: negative skewed.

**翻译**
> 1. 中位数靠近箱中心，分布近似对称。
> 2. 中位数落在箱中心左侧：正偏（右偏）。
> 3. 中位数落在箱中心右侧：负偏（左偏）。
> 4. 两条须长度相近：近似对称。
> 5. 右须长于左须：正偏。
> 6. 左须长于右须：负偏。

**讲解**
偏态名称按"尾巴方向"命名：右尾长＝正偏。中位数靠左是因为右侧长尾把均值拉向右，而中位数位置变化小。

---

## 第 60 页（图示页）

**原文／翻译**：仅标题 MEASURES OF POSITIONS 与图片。

---

## 第 61 页（DENSITY GRAPH）

**原文**
> When data is unevenly distributed: You may want to use unequal groups of intervals. This may only be done if you graph the density.
> density = relative frequency of class / class width

**翻译**
> 当数据分布不均匀时：可能需要使用不等宽的区间组。只有当绘制密度图时才可这样做。
> 密度 = 该组相对频数 / 组距

**讲解**
不等宽直方图若直接画频数会误导（宽组显得更高），必须画 frequency density（频率密度），使柱面积代表相对频数。

---

## 第 62–64 页（SKEWNESS）

**原文**
> For normal distribution (symmetric distribution): skewness = 0.
> Any symmetric data should have: Skewness value near zero; Distribution with mean, median and mode fall at the same point.
> Skewness > 0: The distribution is asymmetrical and points in the positive direction. Example: Test scores of difficult examination where almost everyone did poorly on it. mode < median < mean.
> Skewness < 0: The distribution is asymmetrical and points in the negative direction. Example: Test scores of difficult examination where almost everyone did good on it. mode > median > mean.

**翻译**
> 对于正态分布（对称分布）：偏度 = 0。
> 任何对称数据应满足：偏度接近 0；分布的均值、中位数和众数落在同一点。
> 偏度 > 0：分布不对称且指向正方向。例子：难度很高的考试，几乎所有人都考得差。mode < median < mean。
> 偏度 < 0：分布不对称且指向负方向。例子：很简单的考试，几乎所有人都考得好。mode > median > mean。

**讲解**
课件第 64 页写 "Test scores of difficult examination where almost everyone did good on it" 自相矛盾：应是 easy examination（简单考试）才会人人考好。正偏时均值被右尾拉高，所以 mean > median > mode；负偏相反。记忆："尾巴在哪，均值就在哪"。

---

## 第 65–66 页（SKEWNESS 图示，已核对原页）

**原文（图注 Figure 3.2）**
> Figure 3.2 Frequency distributions showing measures of central tendency. Values of the variable are along the abscissa (horizontal axis), and the frequencies are along the ordinate (vertical axis). Distributions (a) and (b) are symmetrical, (c) is positively skewed, and (d) is negatively skewed. Distributions (a), (c), and (d) are unimodal, and distribution (b) is bimodal. In a unimodal asymmetric distribution, the median lies about one-third the distance between the mean and the mode.

**翻译**
> 图 3.2 展示集中趋势度量的频数分布。变量值沿横轴（abscissa），频数沿纵轴（ordinate）。分布 (a)、(b) 对称，(c) 正偏，(d) 负偏。(a)、(c)、(d) 为单峰，(b) 为双峰。在单峰非对称分布中，中位数大约位于均值与众数之间距离的三分之一处。

**讲解**
图中 (a) mean=median=mode；(b) 双峰时 mean/median 落在两峰之间；(c) 左峰右尾；(d) 右峰左尾。

---

## 第 67 页（KURTOSIS）

**原文**
> Kurtosis measures the 'tailedness' or peakedness of a data distribution.
> Types of Kurtosis: Mesokurtic (kurtosis ≈ 3): Normal distribution; Leptokurtic (kurtosis > 3): Heavy tails, more outliers; Platykurtic (kurtosis < 3): Light tails, fewer outliers.

**翻译**
> 峰度衡量数据分布的"尾部厚度"或尖峰程度。
> 峰度类型：常峰态（峰度≈3）：正态分布；尖峰态（峰度>3）：尾部厚重，异常值更多；平峰态（峰度<3）：尾部轻薄，异常值更少。

**讲解**
注意 kurtosis 主要看 tails（尾部），不只是 peak。很多软件输出 excess kurtosis＝kurtosis−3，此时正态为 0，尖峰 >0，平峰 <0。

---

## 第 68 页（图示页）

**原文／翻译**：仅标题 MEASURES OF POSITIONS 与峰度示意图。

---

## 第 69 页（VISUALIZATION 分隔页）

**原文／翻译**：VISUALIZATION → 可视化

---

## 第 70 页（DISPLAYING CATEGORICAL DATA）

**原文**
> What method can be used for categorical data?
> What is categorical data?
> When should you use a pie chart and how are they made?
> How do you organize a frequency distribution?

**翻译**
> 分类数据可用什么方法展示？
> 什么是分类数据？
> 什么时候用饼图，饼图如何制作？
> 如何整理频数分布？

**讲解**
分类数据用频数表、条形图、饼图；数值数据用点图、茎叶图、直方图、箱线图。

---

## 第 71 页

**原文**
> Does this data mean anything to you? And can you answer questions about it in its current form?
> Example: Leisure time activities W T A W G T W W C W T W A T T W G W W C A W A W W W T W W T
> W=walking, T=weight training, C=cycling, G=gardening, A=aerobics

**翻译**
> 这堆数据对你有意义吗？以目前的形式能回答关于它的问题吗？
> 例：休闲活动 W T A W G T W W C W T W A T T W G W W C A W A W W W T W W T
> W＝散步，T＝负重训练，C＝骑行，G＝园艺，A＝有氧运动

**讲解**
原始字母串无法直接解读，需要整理成频数分布：统计每个字母出现次数，再画图。

---

## 第 72 页

**原文**
> REMINDER:
> Categorical — any non numerical data — nominal and ordinal data — Use frequency distributions, Bar charts, Pie charts.
> Numeric — anything that can be measured and listed by number: ratio & interval — Dotplots, Stem and leaf, Frequency distributions, Histogram.

**翻译**
> 提醒：
> 分类数据——任何非数值数据——定类和定序数据——使用频数分布、条形图、饼图。
> 数值数据——任何可测量并用数字列出的数：定比和定距——点图、茎叶图、频数分布、直方图。

**讲解**
这是图表选择的总原则，考试常考。

---

## 第 73 页（PIE CHARTS）

**原文**
> Used when there are not too many categories — Rule of thumb: 8 or fewer.
> Each "slice" is determined by relative frequency — Degrees in slice = relative frequency × 360.

**翻译**
> 类别数不多时使用——经验法则：8 类或更少。
> 每个"扇区"由相对频数决定——扇区角度 = 相对频数 × 360。

**讲解**
饼图适合展示构成比例；类别太多时扇区过碎，应改用条形图。

---

## 第 74 页（BAR CHART）

**原文**
> Graphs the frequency of categorical data.
> Bars DO NOT touch since the data has unique characteristics.
> Categories are on the x-axis.
> Frequencies are on the y-axis.
> Both axes MUST be labelled.

**翻译**
> 用图形表示分类数据的频数。
> 条形之间不相连，因为数据具有各自独立的特征。
> 类别放在 x 轴。
> 频数放在 y 轴。
> 两个轴都必须标注。

**讲解**
条形图与直方图的关键区别：条形图柱间有空隙（分类数据），直方图柱通常相连（连续数据）。

---

## 第 75 页（SEGMENT BAR CHART）

**原文**
> A combination of the bar graph and the pie chart — The bars are the same length — But the bars are broken into segments that are color coded for the data type being represented in the segment — Can be used for individual data sets or for comparing two sets.

**翻译**
> 条形图与饼图的结合——条形长度相同——但条形被分成若干段，每段用颜色编码表示所代表的数据类型——可用于单个数据集或比较两组数据。

**讲解**
又称 stacked bar chart（堆叠条形图），适合比较各构成的占比。

---

## 第 76–77 页（图示页）

**原文／翻译**：仅 VISUALIZATION 标题与图片。

---

## 第 78 页（COMPARATIVE BAR CHART）

**原文**：A bar chart coded by some type of block: gender, distance, etc. Used for comparing two or more data sets.
**翻译**：用某种分组（如性别、距离等）编码的条形图，用于比较两个或更多数据集。

**讲解**
复式条形图便于按组比较同一类别。

---

## 第 79 页（EXAMPLE 23）

**原文**
> Source of funding / Frequency / Relative Frequency — Female Male Female Male: Student loans 50 30 0.5 0.50; Parents and/or family 30 20 0.3 0.33; Scholarships 20 10 0.2 0.17; Total 100 60 1.00 1.00. Two charts: FREQUENCY and RELATIVE FREQUENCY.

**翻译**
> 资金来源／频数／相对频数——女性 男性 女性 男性：学生贷款 50、30、0.5、0.50；父母和/或家庭 30、20、0.3、0.33；奖学金 20、10、0.2、0.17；合计 100、60、1.00、1.00。两幅图：频数图与相对频数图。

**讲解**
女性样本 100 人、男性 60 人，样本量不同，直接比频数不公平；用相对频数（比例）比较才合理。0.17 是 10/60 四舍五入的结果。

---

## 第 80 页（FREQUENCY DISTRIBUTION）

**原文**
> Displays all categories and a tally for each.
> Relative frequency — the percentage as a decimal of time this category appears in the data.
> The relative frequency for a particular category is the fraction or proportion of the observations resulting in the category.
> RELATIVE FREQUENCY = frequency / number of observation

**翻译**
> 显示所有类别及每类的计数。
> 相对频数——该类别在数据中出现的百分比的小数形式。
> 某类别的相对频数是落入该类别的观测所占的分数或比例。
> 相对频数 = 频数 / 观测总数

**讲解**
频数表是第一步整理，加上相对频数（和百分比）后才便于比较不同样本量的数据。

---

## 第 81 页（DISPLAYING NUMERIC DATA）

**原文**
> How can you display numeric data?
> Numeric: anything that can be measured and listed by number — Dotplots, Stem and leaf, Frequency distributions, Histogram, Box plot.

**翻译**
> 数值数据如何展示？
> 数值数据：任何可测量并用数字列出的数——点图、茎叶图、频数分布、直方图、箱线图。

---

## 第 82 页（DOTPLOTS）

**原文**
> Simple way to represent small amount of data.
> Each piece of data has its own dot.
> Dots each vertically above the position on the x-axis.
> Depending on the data set, we may lost the exact value for each piece.

**翻译**
> 表示少量数据的简单方法。
> 每个数据点用一个圆点表示。
> 圆点垂直堆在 x 轴对应位置上方。
> 根据数据集不同，可能会丢失每个点的精确值。

**讲解**
点图适合小样本；点重叠时读出的是大致位置，精确值可能看不出。原文 "may lost" 应为 "may lose"。

---

## 第 83–84 页（STEM-AND-LEAF）

**原文**
> A stem-and-leaf display is an effective and compact way to summarize univariate numerical data.
> Each number in the data set is broken into two pieces, a stem and a leaf.
> The stem is the first part of the number and consists of the beginning digit(s).
> The leaf is the last part of the number and consists of the final digit(s).
> Works for a small to moderate set of data.
> Stems go in a vertical column.
> Comparative or double stem plot — shows multiple data sets.
> When to use: data sets with a small to moderate number of observations (does not work well for very large data sets).
> How to Construct: Select one or more leading digits for the stem values. The trailing digits become the leaves. List possible stem values in a vertical column. Record the leaf for every observation beside the corresponding stem value. Indicate the units for stems and leaves. Stem may be split low and high (0–4 and 5–9) when there is a substantial amount of data.

**翻译**
> 茎叶图是概括单变量数值数据的一种有效而紧凑的方法。
> 数据中每个数被拆成两部分：茎和叶。
> 茎是数的前半部分，由开头的数字组成。
> 叶是数的后半部分，由末尾的数字组成。
> 适用于小规模到中等规模的数据。
> 茎竖排成一列。
> 比较型或双茎叶图可展示多个数据集。
> 何时使用：观测数小到中等的数据集（对很大的数据集效果不好）。
> 构造方法：选取一个或多个前导数字作为茎；末尾数字作为叶；把可能的茎值竖排列出；把每个观测的叶记在对应茎旁；在图中注明茎和叶的单位；数据较多时可把茎拆成低段（0–4）和高段（5–9）。

**讲解**
茎叶图比直方图优越之处：保留原始数值。关键三要素：茎、叶、key（如 5|0＝50）。

---

## 第 85 页（Example Data set）

**原文**：Example Data set 109 96 94 95 93 93 89 84 80 78 73 70 55 41 40; Stem: Tens Leaf: Ones; stems 10, 9, 8, 7, 5, 4 with leaves 9 / 3,3,4,5,6 / 0,4,9 / 0,3,8 / 5 / 0,1
**翻译**：示例数据集 109、96、94、95、93、93、89、84、80、78、73、70、55、41、40；茎为十位，叶为个位；茎 10 叶 9；茎 9 叶 3,3,4,5,6；茎 8 叶 0,4,9；茎 7 叶 0,3,8；茎 5 叶 5；茎 4 叶 0,1
**讲解**
读法：9|3 表示 93。茎 10 叶 9 表示 109。

---

## 第 86 页（HISTOGRAM VS STEM-AND-LEAF）

**原文**
> Given the following data: 12, 13, 21, 27, 33, 34, 35, 37, 40, 40, 41.
> Frequency class: 10–19 (2), 20–29 (2), 30–39 (4), 40–49 (3).
> Stem: left-hand column that contains the tens digit. Leaves: right hand column listing the one's digit for each of the tens digit (stem values).

**翻译**
> 给定数据：12、13、21、27、33、34、35、37、40、40、41。
> 频数组：10–19（2 个）、20–29（2 个）、30–39（4 个）、40–49（3 个）。
> 茎：左列，包含十位数字。叶：右列，列出每个十位（茎值）对应的个位数字。

**讲解**
同一数据用直方图和茎叶图展示，茎叶图保留了 12、13 等具体值，直方图只给出组频数。

---

## 第 87 页

**原文**：What other methods exist to display numeric data? NUMERICAL DATA DISPLAY: Frequency Distribution, Histograms. When is it appropriate to use either of these?
**翻译**：还有哪些展示数值数据的方法？数值数据展示：频数分布、直方图。什么时候适合使用它们？
**讲解**
引出一连串直方图构造步骤。

---

## 第 88 页（THE CONSTRUCTION OF HISTOGRAM）

**原文**
> ① Collect data and construct a tally sheet:
> The number of cells should be between 5 and 20.
> Use 5 to 9 cells when the number of observation <100.
> Use 8 to 17 (between 100 and 500).
> Use 15 to 20 (>500).
> ② Determine the range: R = Xh − Xl, where R = range, Xh = highest number, Xl = lowest number.

**翻译**
> ① 收集数据并制作计数表：
> 组数应在 5 到 20 之间。
> 观测数 <100 时用 5–9 组。
> 100–500 时用 8–17 组。
> >500 时用 15–20 组。
> ② 确定极差：R = Xh − Xl，其中 R 为极差，Xh 为最大值，Xl 为最小值。

---

## 第 89 页

**原文**
> ③ Determine the cell interval:
> The distance between adjacent cell midpoints.
> An odd interval is recommended, so that the midpoint values will be the same number of decimal places as the data values.
> Sturgis' rule: i = R / (1 + 3.322 log(n)) (n = number of observations).
> Trial and error, h = R/i (h = number of cells, R = range).

**翻译**
> ③ 确定组距：
> 相邻组中点之间的距离。
> 建议使用奇数组距，使中点值的小数位数与数据值一致。
> Sturgis 法则：i = R / (1 + 3.322 log(n))（n 为观测数）。
> 试错法：h = R/i（h 为组数，R 为极差）。

**讲解**
课件公式提取混乱，正确 Sturgis 公式为组数 h ≈ 1 + 3.322·log₁₀(n)，组距 i ≈ R/h。建议组距取奇数是为了让组中值更"整齐"。

---

## 第 90–91 页（EXAMPLE 24: STEEL SHAFT WEIGHT）

**原文**：A long list of steel shaft weights (kg), e.g. 2.559, 2.556, 2.566, ... highest (h) 2.575, lowest (l) 2.531. Histogram with x-axis weights 2.533 to 2.573.
**翻译**：一长串钢轴重量数据（kg），如 2.559、2.556、2.566……最大值 2.575，最小值 2.531。横轴为 2.533 至 2.573 重量的直方图。
**讲解**
极差 R = 2.575 − 2.531 = 0.044 kg。若 n≈100，按 Sturgis 组数约 8，组距约 0.0055，可取 0.005。

---

## 第 92 页（HISTOGRAM FOR DISCRETE DATA）

**原文／翻译**：HISTOGRAM FOR DISCRETE DATA → 离散数据的直方图。图示页。
**讲解**
离散数据直方图柱间可有空隙，强调取值是孤立的整数。

---

## 第 93 页（SHAPE OF HISTOGRAMS）

**原文／翻译**：SHAPE OF HISTOGRAMS → 直方图的形状。图示页，展示对称、右偏、左偏等形状。

---

## 第 94 页（DISPLAYING BIVARIATE NUMERICAL DATA）

**原文**
> How can bivariate data be displayed?
> Graph these points: (1,3), (2,−4), (−2,−5).

**翻译**
> 双变量数据如何展示？
> 画出这些点：(1,3)、(2,−4)、(−2,−5)。

---

## 第 95 页（TERMS）

**原文**
> Bivariate data: data that has two values associate with it.
> Scatter plot: plotting the (x,y) on the Cartesian coordinate system.
> Correlation: observed pattern to the data.

**翻译**
> 双变量数据：带有两个相关联数值的数据。
> 散点图：在笛卡尔坐标系上绘制 (x,y) 点。
> 相关：数据中观察到的模式。

**讲解**
散点图是查看两个数值变量关系的首选工具。

---

## 第 96 页

**原文**
> Strong Negative Correlation: As x increases, y decreases.
> Strong Positive Correlation: As x increases, y increases.
> No Correlation: x and y do not appear to related.

**翻译**
> 强负相关：随着 x 增加，y 减少。
> 强正相关：随着 x 增加，y 增加。
> 无相关：x 与 y 似乎没有关系。

**讲解**
注意相关≠因果；非线性关系（如抛物线）也可能相关系数接近 0。

---

## 第 97 页（SCATTERPLOTS）

**原文**
> Because statistics relate to real world problems many of the scatterplots will be first quadrant plots.
> Both axis should have a label for the items being graphed.
> Both axis should have a numeric scale.
> It would be nice to have a method of summarizing data that gives more detail than just a measure of center and spread and yet less detail than a stem-and-leaf display or histogram.
> It is compact, yet it provides information about center, spread, and symmetry or skewness of the data.

**翻译**
> 由于统计学与现实问题相关，许多散点图落在第一象限。
> 两个坐标轴都应标注所绘制的项目。
> 两个坐标轴都应有数值刻度。
> 我们希望有一种汇总数据的方法，比单纯的中心和离散度量更详细，又比茎叶图或直方图更简洁。
> 它紧凑，却能提供关于中心、离散以及对称或偏斜的信息。

**讲解**
这里引出箱线图的优势：比"均值±标准差"信息多，比直方图简洁。

---

## 第 98 页（BOXPLOTS）

**原文**
> Box plots graphically display five key statistics of a data set — Minimum, First quartile, Median, Third quartile, Maximum.
> Very useful in identifying the shape of a distribution and outliers in data set.

**翻译**
> 箱线图以图形方式展示数据集的五个关键统计量——最小值、第一四分位数、中位数、第三四分位数、最大值。
> 对识别分布形状和数据中的异常值非常有用。

---

## 第 99 页

**原文**
> It is often useful to compare data from two or more groups by viewing box plots from the groups side by side.
> The data from b are higher, more spread out, and have a positive skew.
> That the skew is positive can be determined by the fact that the upper whisker is longer than the lower whisker.

**翻译**
> 通过并排查看多组箱线图来比较数据通常很有用。
> b 组数据更高、更分散，且呈正偏。
> 正偏可通过上须长于下须来判断。

---

## 第 100 页（Skeletal Boxplot vs Modified Boxplot，已核对原页）

**原文（图中文字）**
> Skeletal Boxplot vs Modified Boxplot — Two ways to display a five-number summary and identify outliers.
> Skeletal Boxplot: Shows the five-number summary without identifying outliers. Key Features: 1 Displays the five-number summary (minimum, Q1, median, Q3, maximum). 2 Whiskers extend to the minimum and maximum values. 3 All data points are within the whiskers. 4 Does not highlight outliers. Example: Lower whisker = minimum value (10); Q1 = 30; Q2, Median = 50; Q3 = 65; Upper whisker = maximum value (80); No outliers are shown.
> Modified Boxplot: Shows the five-number summary and identifies potential outliers. Key Features: 1 Displays the five-number summary. 2 Whiskers extend to the last data point within 1.5 × IQR from Q1 and Q3. 3 Values outside the whiskers are plotted separately. 4 Helps detect unusually small or large values. Outlier rule: A value is considered an outlier if it is: Less than Q1 − 1.5 × IQR; or Greater than Q3 + 1.5 × IQR; where IQR = Q3 − Q1. Example: Q1=20, Median=50, Q3=65 (IQR=35). Lower whisker extends to last value ≥ Q1 − 1.5×IQR. Upper whisker extends to last value ≤ Q3 + 1.5×IQR. Values outside these limits shown as outliers (e.g., 12, 18, 75, 80).
> Comparison table: Outliers (Not identified/highlighted vs Identified and plotted); Whiskers (Extend to min and max vs Extend to last data point within 1.5×IQR); Extreme values (All values included within whiskers vs Values beyond 1.5×IQR treated as outliers); Purpose (Simple summary vs Detects outliers); Use case (When outliers are not a concern vs When identifying unusual values matters).

**翻译**
> 骨架箱线图与修正箱线图——展示五数概括并识别异常值的两种方式。
> 骨架箱线图：只展示五数概括，不单独标出异常值。主要特征：1 展示五数概括（最小值、Q1、中位数、Q3、最大值）；2 须延伸到最小值和最大值；3 所有数据点都在须内；4 不突出异常值。示例：下须＝最小值 10，Q1＝30，中位数＝50，Q3＝65，上须＝最大值 80，未显示异常值。
> 修正箱线图：展示五数概括并识别潜在异常值。主要特征：1 展示五数概括；2 须延伸到距 Q1 和 Q3 不超过 1.5×IQR 的最后一个数据点；3 须外的值单独绘制；4 有助于发现异常小或异常大的值。异常值规则：小于 Q1 − 1.5×IQR，或大于 Q3 + 1.5×IQR，即视为异常值，其中 IQR = Q3 − Q1。示例：Q1=20、中位数=50、Q3=65（IQR=35）。下须延伸到 ≥ Q1−1.5×IQR 的最后一个值；上须延伸到 ≤ Q3+1.5×IQR 的最后一个值；超出界限的值画成异常值（如 12、18、75、80）。
> 对照表：异常值（不识别／突出 vs 识别并绘制）；须（延伸到最小最大值 vs 延伸到 1.5×IQR 内的最后一个数据点）；极端值（全部包含在须内 vs 超出 1.5×IQR 视为异常值）；目的（简单概括 vs 检测异常值）；适用场景（不关心异常值时 vs 需要识别异常值时）。

**讲解**
1.5×IQR 是 Tukey 的经验规则。若某值距最近四分位数超过 3×IQR，称为 extreme outlier（极端异常值），介于 1.5–3 倍之间为 mild outlier（轻度异常值）。

---

## 第 101 页（CONSTRUCTION OF A SKELETAL BOXPLOT）

**原文**
> Draw a vertical (or horizontal) measurement scale.
> Construct a rectangular box with a lower (or left) edge at the lower quartile and an upper (or right) edge at the upper quartile.
> The box width is then equal to the interquartile range (IQR). IQR = upper quartile − lower quartile.
> Draw a horizontal (or vertical) line segment inside the box at the location of the median.
> Extend vertical (or horizontal) line segments, called whiskers, from each of the box to the smallest and largest observations in the data set.

**翻译**
> 画一条垂直（或水平）测量刻度。
> 画一个矩形箱，下（或左）边位于下四分位数，上（或右）边位于上四分位数。
> 箱宽等于四分位距 IQR。IQR = 上四分位数 − 下四分位数。
> 在箱内中位数位置画一条水平（或垂直）线段。
> 从箱的两端向数据集的最小和最大观测值延伸线段，称为须。

---

## 第 102 页（EXAMPLE 25）

**原文**：Data: 45 48 50 54 57 60 60 62 63 63 64 65 67 68 69 71 71 72 72 74 74 75 75 76 80 83 84 88 100 100 100. Smallest observation = 45; Lower quartile = 62; Median = 71; Upper quartile = 76; Largest observation = 100.
**翻译**：数据：45、48、50、54、57、60、60、62、63、63、64、65、67、68、69、71、71、72、72、74、74、75、75、76、80、83、84、88、100、100、100。最小观测值＝45；下四分位数＝62；中位数＝71；上四分位数＝76；最大观测值＝100。
**讲解**
共 31 个数，中位数第 16 个＝71；下半 15 个的中位数第 8 个＝62；上半 15 个的中位数＝76。核对无误。

---

## 第 103 页（MODIFIED BOXPLOT - OUTLIER）

**原文**
> An observation is an outlier if it is more than 1.5(iqr) away from the nearest quartile (the nearest end of the box).
> An outlier is extreme if it is more than 3(iqr) from the nearest end of the box, and it is mild otherwise.
> A modified boxplot represent mild outliers by solid circles "●" and extreme outliers by open circles "○" or sometimes asterisk "*", and the whiskers extend on each end to the most extreme observations that are not outliers.

**翻译**
> 若某观测值距最近四分位数（箱的最近端）超过 1.5×IQR，则它是异常值。
> 若距箱端超过 3×IQR，则为极端异常值；否则为轻度异常值。
> 修正箱线图用实心圆"●"表示轻度异常值，用空心圆"○"或星号"*"表示极端异常值，须延伸到每端最远的、非异常值的观测。

---

## 第 104 页（CONSTRUCTION OF A MODIFIED BOXPLOT）

**原文**
> Draw a vertical (or horizontal) measurement scale. Construct a rectangular box with edges at Q1 and Q3. The box width equals IQR. Draw a line inside the box at the median. Determine if there are any mild or extreme outliers. Draw whiskers that extend from each end of the box to the most extreme observation that is not an outlier. Draw a symbol to mark mild outliers, and another to mark extreme outliers.

**翻译**
> 画测量刻度；画边位于 Q1 和 Q3 的矩形箱；箱宽等于 IQR；在箱内中位数处画线；判断是否存在轻度或极端异常值；从箱两端画须，延伸到最远的、非异常值的观测；用符号标出轻度异常值，用另一符号标出极端异常值。

---

## 第 105 页（EXAMPLE 26）

**原文**：N=19 DATA2: 0.553, 0.570, 0.576, 0.601, 0.606, 0.606, 0.609, 0.611, 0.615, 0.628, 0.654, 0.662, 0.670, 0.672, 0.690, 0.693, 0.749, 0.844, 0.933.
**翻译**：N=19，数据 2：0.553、0.570、0.576、0.601、0.606、0.606、0.609、0.611、0.615、0.628、0.654、0.662、0.670、0.672、0.690、0.693、0.749、0.844、0.933。
**讲解**
用 1.5×IQR 规则可检验 0.933 是否异常：Q1≈0.606，Q3≈0.690，IQR≈0.084，上限 Q3+1.5×0.084≈0.816，故 0.844 与 0.933 都是异常值。

---

## 第 106 页

**原文**：What should we look for when interpreting the results of statistical analyses? INTERPRETING THE RESULTS OF STATISTICAL ANALYSIS
**翻译**：解读统计分析结果时应该看什么？——解读统计分析结果

---

## 第 107 页

**原文**
> Looking closely at published graphs.
> It looks like more hotdogs are being sold because the hotdogs are the largest item.
> The vertical scale does not start at zero.

**翻译**
> 仔细审视已发表的图表。
> 看起来热狗卖得更多，因为热狗是最大的项目。
> 但纵轴刻度并非从零开始。

**讲解**
这是误导性图表的典型：截断纵轴会放大差异。读图第一步永远是检查坐标轴起点。

---

## 第 108 页

**原文**：The vertical scale does not start at zero. The last bar is 521 but is higher than 540.
**翻译**：纵轴刻度不是从零开始。最后一根柱是 521，却画得比 540 还高。
**讲解**
图形高度与数值不成比例，属于严重误导。

---

## 第 109 页

**原文**：Double vertical scale. The buckets represents different amounts.
**翻译**：双重纵轴刻度。这些"桶"代表不同的量。
**讲解**
双轴图容易制造虚假相关，因为可自由调整两轴比例。

---

## 第 110 页（EDA 分隔页）

**原文／翻译**：EXPLORATORY DATA ANALYSIS (EDA) → 探索性数据分析

---

## 第 111 页

**原文**
> EDA is the process of analyzing dataset to summarize their main characteristics, often using visual methods.
> Purpose: Understand data structure & patterns; Detect anomalies/outliers; Guide model selection.
> For time series data: Time-dependent pattern (trend, seasonality); Identify assumptions for modeling.

**翻译**
> EDA 是分析数据集以概括其主要特征的过程，通常使用可视化方法。
> 目的：理解数据结构与模式；检测异常／离群点；指导模型选择。
> 对时间序列数据：时间相关模式（趋势、季节性）；识别建模假设。

---

## 第 112 页（DATA LINEARITY FOR NON TIME SERIES DATA）

**原文**
> Linearity refers to whether the relationship between the independent variable(s) and the dependent variable can be described by a straight line.
> It's crucial in regression analysis, especially linear regression, which assumes: Y = β₀ + β₁X₁ + β₂X₂ + ⋯ + βₙXₙ + ε
> How to check: Scatter plots (between each predictor and the outcome); Residual vs Fitted plot (residuals should have no pattern); Correlation coefficients; Use polynomial or transformation if non-linear.

**翻译**
> 线性指自变量与因变量之间的关系能否用直线描述。
> 这在回归分析尤其是线性回归中至关重要，其假设为：Y = β₀ + β₁X₁ + β₂X₂ + ⋯ + βₙXₙ + ε
> 如何检查：散点图（每个预测变量与结果之间）；残差对拟合值图（残差应无模式）；相关系数；若非线性则使用多项式或变换。

**讲解**
ε 是误差项，假设均值为 0、方差恒定、相互独立。若散点呈曲线，可考虑 polynomial regression（多项式回归）或对变量做 log 变换。

---

## 第 113 页（RESIDUAL）

**原文**
> A residual is the difference between the actual value and the predicted value from a regression model. Each data point has its own residual.
> residual = Actual Value y − Predicted Value ŷ

**翻译**
> 残差是实际值与回归模型预测值之差。每个数据点都有自己的残差。
> 残差 = 实际值 y − 预测值 ŷ

**讲解**
课件公式末尾多出一个 "2"（应为页脚页码或排版残留），正确公式无平方：e = y − ŷ。

---

## 第 114 页（RESIDUAL PLOT）

**原文**
> What is a Residual Plot? A residual plot is a graph that shows residuals on the y-axis and the predicted values (or x-values) on the x-axis.
> Purpose: To check if your model is a good fit — especially whether the linear model is appropriate.

**翻译**
> 什么是残差图？残差图是把残差放在 y 轴、预测值（或 x 值）放在 x 轴的图形。
> 目的：检验模型拟合是否良好——尤其是线性模型是否合适。

---

## 第 115 页（Good Residual Plot，已核对原页）

**原文（图中文字）**
> Good Residual Plot (What We Want to See).
> 1 What a Good Residual Plot Looks Like: scatter of residuals vs fitted values around zero line.
> 2 Key Characteristics: Random scatter of points above and below the zero line; No obvious pattern (like curves, trends, or clusters); Constant spread (variance) of residuals across all fitted values.
> 3 What This Suggests: The linear model is appropriate; No major issues with non-linearity; No major issues with heteroscedasticity (changing variance).
> 4 Why It Matters: A good residual plot indicates that the model assumptions are reasonably met, so the model provides reliable results and predictions.

**翻译**
> 良好的残差图（我们希望看到的）。
> 1 良好残差图的样子：残差相对拟合值在零线上下随机散布。
> 2 关键特征：点在零线上下随机散布；无明显模式（如曲线、趋势或簇）；残差在所有拟合值上散布恒定（方差齐性）。
> 3 这说明：线性模型合适；没有明显非线性问题；没有明显异方差问题。
> 4 重要性：良好的残差图表明模型假设基本满足，因此模型给出可靠的结果和预测。

**讲解**
反之，若残差呈 U 形→非线性；漏斗形→异方差；随时间呈趋势→遗漏时间结构。

---

## 第 116 页（DATA LINEARITY FOR TIME SERIES DATA）

**原文**
> Linearity refers to whether the current value of the time series depends linearly on its past values. Important for models such as:
> AR (Autoregressive): Predicts future values using previous values of the same variable.
> MA (Moving Average): Predicts values using current and past forecast errors.
> ARIMA (Autoregressive Integrated Moving Average): Combines AR, differencing, and MA to model and forecast time series data.

**翻译**
> 线性指时间序列的当前值是否线性依赖于其过去值。对以下模型很重要：
> AR（自回归）：用同一变量的过去值预测未来值。
> MA（移动平均）：用当前和过去的预测误差预测值。
> ARIMA（自回归积分移动平均）：结合 AR、差分和 MA 来建模和预测时间序列数据。

**讲解**
AR(p) 用前 p 期值；MA(q) 用前 q 期误差；I（积分/差分）用于把非平稳序列变平稳。

---

## 第 117 页（EXAMPLE 27）

**原文／翻译**：EXAMPLE 27 → 例 27。图示页，展示时间序列线性性案例。

---

## 第 118 页（LINEARITY TEST）

**原文**
> Can be checked using: Lag Plots; Autocorrelation Function / Partial Autocorrelation Function (ACF/PACF).

**翻译**
> 可用以下方法检验：滞后图（Lag Plots）；自相关函数／偏自相关函数（ACF/PACF）。

**讲解**
滞后图把 yₜ 对 yₜ₋ₖ 作图，若呈线性关系说明存在 k 阶自相关。ACF 看总体相关，PACF 剔除中间滞后影响。

---

## 第 119 页（DATA HOMOGENEITY）

**原文**
> Data homogeneity refers to the uniformity or consistency of data in a dataset. A homogeneous dataset contains data points that are similar or come from the same population or category, and they follow the same structure, format, type, and scale.
> Data homogeneity means that the variance (spread) of the data is consistent across different groups or over time. It implies that the underlying distribution of data is the same across samples or groups.

**翻译**
> 数据齐性指数据集中数据的一致性或均一性。齐性数据集包含相似或来自同一总体／类别的数据点，并遵循相同的结构、格式、类型和尺度。
> 数据齐性意味着数据的方差（离散程度）在不同组之间或随时间保持一致。这意味着不同样本或组背后的数据分布相同。

**讲解**
在统计建模语境中，homogeneity 主要指 variance homogeneity（方差齐性，homoscedasticity），它是 ANOVA 和线性回归的重要假设。

---

## 第 120 页（KEY ASPECT OF DATA HOMOGENEITY）

**原文**
> Data Type Consistency: All entries in a column or dataset are of the same type (e.g., all integers, all strings).
> Format Consistency: Dates, currency, or categorical labels are recorded in the same format (e.g., YYYY-MM-DD for dates).
> Scale and Measurement Units: All numerical values use the same unit (e.g., all temperatures in Celsius, not mixed with Fahrenheit).
> Source Consistency: Data comes from similar or identical sources.

**翻译**
> 数据类型一致性：某一列或数据集中的所有条目类型相同（如全为整数、全为字符串）。
> 格式一致性：日期、货币或分类标签以相同格式记录（如日期用 YYYY-MM-DD）。
> 尺度与测量单位：所有数值使用同一单位（如温度全用摄氏度，不与华氏度混用）。
> 来源一致性：数据来自相似或相同的来源。

**讲解**
数据清洗阶段就要检查齐性：单位混用是常见错误，会导致分析结果完全失真。

---

## 第 121 页

**原文**
> In regression, if it is assumed homoscedasticity, which means: The variance of residuals is constant across all levels of the independent variable.
> If variance changes (it get wider or narrower), that called heteroscedasticity, which violates the assumptions.

**翻译**
> 在回归中，若假设方差齐性（homoscedasticity），意味着：残差的方差在自变量所有水平上保持恒定。
> 若方差变化（变宽或变窄），则称为异方差（heteroscedasticity），违反了该假设。

**讲解**
异方差不会使回归系数有偏，但会使标准误不可靠，从而影响 p 值和置信区间。 remedies 包括加权最小二乘或对因变量取对数。

---

## 第 122 页（TESTING FOR HOMOGENEITY）

**原文**
> Levene's Test: Tests equality of variances.
> Bartlett's Test: Sensitive to non-normality; tests homogeneity of variances.
> Box's M Test: For multivariate homogeneity of covariance matrices.
> Visual Method: Boxplots — Compare spread across groups; Residual plots — Check for constant variance in regression models.

**翻译**
> Levene 检验：检验方差相等。
> Bartlett 检验：对非正态性敏感；检验方差齐性。
> Box's M 检验：用于多元协方差矩阵的齐性。
> 可视化方法：箱线图——比较各组离散程度；残差图——检查回归模型中的方差是否恒定。

**讲解**
Levene 检验对非正态数据更稳健；Bartlett 检验在数据正态时更有力。

---

## 第 123 页（Data Homogeneity 信息图，已核对原页）

**原文（图中文字）**
> Data Homogeneity (Homoscedasticity) — The variance of the data (or residuals) should be constant across the range of values.
> 1 What is Data Homogeneity? means the variance of the data (or residuals) is roughly constant across all levels of the independent variable.
> 2 How to Check It? Plot residuals against fitted values (or an independent variable); Look for a constant spread of points (no funnel shape or pattern).
> 3 Visual Comparison: A homogeneous dataset shows constant variance, while a non-homogeneous dataset shows changing variance. Homogeneous Data (Homoscedasticity): Random scatter of points above and below zero; Constant spread; No obvious pattern. Non-homogeneous Data (Heteroscedasticity): Spread of residuals increases or decreases across fitted values; Forms a pattern (e.g., funnel shape); Indicates non-constant variance.
> 4 Why It Matters? Inconsistent variance can cause: Biased Standard Errors (standard errors may be under/overestimated, leading to incorrect inference); Affect p-values and Confidence Intervals (invalid conclusions); Mislead Model Interpretation.
> 5 Key Takeaways: Check residual plots; A random scatter with constant spread indicates homogeneity; Non-constant variance can bias standard errors, affect p-values and confidence intervals, and mislead interpretation.

**翻译**
> 数据齐性（方差齐性）——数据（或残差）的方差应在整个取值范围内保持恒定。
> 1 什么是数据齐性？指数据（或残差）的方差在自变量所有水平上大致恒定。
> 2 如何检查？绘制残差对拟合值（或自变量）的图；观察点的散布是否恒定（无漏斗形或模式）。
> 3 视觉比较：齐性数据显示恒定方差，非齐性数据显示变化的方差。齐性：点在零线上下随机散布、散布恒定、无明显模式。非齐性：残差散布随拟合值增大或减小、形成模式（如漏斗形）、表明方差非恒定。
> 4 重要性：方差不一致会导致——标准误有偏（可能低估或高估，导致错误推断）；影响 p 值和置信区间（结论无效）；误导模型解释。
> 5 要点：检查残差图；随机散布且散布恒定表示齐性；方差非恒定会扭曲标准误、影响 p 值和置信区间、误导解释。

---

## 第 124 页（DISCUSSION）

**原文**
> Scenario: Comparing Test Scores Across Three Faculties. A university conducts the same statistics examination for students from three faculties: Computing, Engineering, and Management. The lecturer wants to compare their average scores using ANOVA. However, before conducting the analysis, students must examine whether the variability of test scores is similar across the faculties.
> Discussion task: Examine the two graphs below. Which situation demonstrates homogeneity of variance, and why does this matter when comparing faculty performance?

**翻译**
> 情景：比较三个学院的成绩。某大学对计算机、工程和管理三个学院的学生进行同一份统计学考试。讲师想用 ANOVA 比较他们的平均分。但在分析前，学生必须检查各学院成绩的变异性是否相似。
> 讨论任务：检查下面两幅图。哪种情况体现方差齐性？为什么这对比较学院表现很重要？

**讲解**
ANOVA 假设各组方差相等；若方差不齐，F 检验的 p 值不可靠，可改用 Welch's ANOVA。

---

## 第 125 页（Case Study A）

**原文**
> 1. What do you notice about the spread of examination scores across the three faculties?
> 2. How do the standard deviations and ranges support the assumption of homogeneity of variance?
> 3. If the three faculties have similar mean scores and similar variability, what can you conclude about the consistency of students' examination performance across the faculties?

**翻译**
> 1. 关于三个学院考试成绩的离散程度，你注意到什么？
> 2. 标准差和极差如何支持方差齐性的假设？
> 3. 如果三个学院平均分相近且变异性相似，关于各学院学生考试表现的一致性你能得出什么结论？

---

## 第 126 页（Case Study B）

**原文**
> 1. All three faculties have the same mean score of 62. Does this mean their examination performance is equally consistent? Explain.
> 2. Which faculty has the greatest variability in examination scores? How can you identify this from the scatter plot and standard deviations?
> 3. If the three faculties have the same mean score but very different variability, why might comparing their mean scores alone give a misleading picture of students' examination performance?

**翻译**
> 1. 三个学院平均分都是 62。这是否意味着他们的考试表现同样稳定？请解释。
> 2. 哪个学院的成绩变异性最大？如何从散点图和标准差中识别？
> 3. 如果三个学院平均分相同但变异性差异很大，为什么只比较平均分可能会误导对学生考试表现的理解？

**讲解**
核心答案：平均分相同不代表分布相同；方差大的学院学生差异大，均值掩盖了这一信息。

---

## 第 127 页（DATA NORMALITY）

**原文**
> Definition: Data normality refers to the concept of a dataset following a normal distribution (also called a Gaussian distribution), which is a bell-shaped curve where most of the data points are clustered around the mean, with symmetrical tails.
> Characteristics of Normal Distribution: Mean = Median = Mode; Symmetrical about the mean; 68% of data falls within one standard deviation from the mean; 95% falls within two standard deviations; 99.7% falls within three standard deviations.

**翻译**
> 定义：数据正态性指数据集服从正态分布（也称高斯分布）的概念，即钟形曲线，大多数数据点聚集在均值附近，尾部对称。
> 正态分布的特征：均值＝中位数＝众数；关于均值对称；68% 的数据落在均值一个标准差内；95% 落在两个标准差内；99.7% 落在三个标准差内。

**讲解**
这就是 empirical rule（68-95-99.7 法则），第 3 章会再次出现。

---

## 第 128 页

**原文**：Example: Let's consider the heights of a group of adult men. The data might be normally distributed, where most individuals are close to the average height, with fewer individuals being extremely tall or short. The distribution can be visualized as a bell curve.
**翻译**：例子：考虑一组成年男性的身高。数据可能服从正态分布，大多数人接近平均身高，极高或极矮的人较少。该分布可用钟形曲线可视化。

---

## 第 129 页（APPLICATION OF DATA NORMALITY）

**原文**
> Statistical Inference: Many statistical tests (e.g., t-tests, ANOVA) assume data normality. If the data is not normal, the results might be unreliable.
> Predictive Modeling: Algorithms such as linear regression work best when the data is normally distributed because they make assumptions about the data's distribution.
> Quality Control: In manufacturing processes, a normal distribution helps in setting acceptable limits for product specifications.

**翻译**
> 统计推断：许多统计检验（如 t 检验、ANOVA）假设数据正态。若数据非正态，结果可能不可靠。
> 预测建模：线性回归等算法在数据正态时表现最好，因为它们对数据分布有假设。
> 质量控制：在制造过程中，正态分布有助于设定产品规格的可接受界限。

---

## 第 130 页（DATA NORMALITY – HOW? 1. Visual Inspection）

**原文**
> 1. Visual Inspection
> Histogram: Plotting a histogram gives you a rough idea of the shape of the data. A normal distribution will typically have a bell-shaped curve.
> Q-Q (Quantile-Quantile) Plot: A Q-Q plot compares the quantiles of the data to the quantiles of a normal distribution. If the data points fall approximately along a straight line, the data is likely normal.
> Boxplot: This can help identify outliers or skewness, which may indicate non-normality. A symmetric boxplot without extreme outliers is a sign of normality.

**翻译**
> 1. 目视检查
> 直方图：绘制直方图可粗略了解数据形状。正态分布通常呈钟形曲线。
> Q-Q（分位数-分位数）图：把数据的分位数与正态分布的分位数比较。若数据点大致落在一条直线上，则数据可能正态。
> 箱线图：帮助识别异常值或偏斜，这可能表明非正态。对称且无极端异常值的箱线图是正态性的迹象。

---

## 第 131 页（2. Descriptive Statistics）

**原文**
> Skewness: A measure of the asymmetry of the data distribution. For a normal distribution, skewness should be close to 0.
> Kurtosis: A measure of the "tailedness" of the distribution. A normal distribution has a kurtosis close to 3. If kurtosis is significantly higher or lower, the data may not be normal.

**翻译**
> 偏度：衡量数据分布不对称程度的指标。正态分布偏度应接近 0。
> 峰度：衡量分布"尾部厚度"的指标。正态分布峰度接近 3。若峰度显著高于或低于 3，数据可能非正态。

---

## 第 132 页（3. Statistical Tests）

**原文**
> Shapiro-Wilk Test: One of the most commonly used tests for normality. The null hypothesis is that the data follows a normal distribution. A small p-value (typically < 0.05) suggests that the data is not normally distributed.
> Kolmogorov-Smirnov Test (with Lilliefors correction): Compares the sample data with a normal distribution. It tests the goodness-of-fit between the data and a normal distribution.
> Anderson-Darling Test: An enhancement of the K-S test, it gives more weight to the tails of the distribution.
> Jarque-Bera Test: Based on skewness and kurtosis, it tests whether the sample has the skewness and kurtosis matching a normal distribution.

**翻译**
> Shapiro-Wilk 检验：最常用的正态性检验之一。原假设是数据服从正态分布。p 值很小（通常 <0.05）表明数据非正态。
> Kolmogorov-Smirnov 检验（含 Lilliefors 校正）：将样本数据与正态分布比较，检验数据与正态分布的拟合优度。
> Anderson-Darling 检验：K-S 检验的改进，对分布尾部赋予更大权重。
> Jarque-Bera 检验：基于偏度和峰度，检验样本的偏度与峰度是否与正态分布一致。

**讲解**
原假设 H₀ 都是"数据正态"，所以 p<0.05 要拒绝正态性。样本量大时检验过于敏感，需结合 Q-Q 图判断。

---

## 第 133 页（DISCUSSION）

**原文**
> Scenario: Predicting House Prices. A property company uses linear regression to predict house prices based on house size. After developing the model, the data analyst examines the residuals (the differences between actual and predicted house prices). Two different residual distributions are observed.
> Discussion task: Examine the two graphs below. Which distribution appears more normally distributed? Why does this matter when interpreting the regression model?

**翻译**
> 情景：预测房价。一家地产公司用线性回归根据房屋面积预测房价。模型建立后，数据分析师检查残差（实际房价与预测房价之差），观察到两种不同的残差分布。
> 讨论任务：检查下面两幅图。哪种分布看起来更接近正态？为什么这对解释回归模型很重要？

---

## 第 134 页（Case Study C）

**原文**
> 1. What do you notice about the shape and symmetry of the residual distribution?
> 2. Are most residuals close to zero or far from zero? What does this tell you about the model's prediction errors?
> 3. Why might an approximately normal distribution of residuals be useful when interpreting statistical results from a regression model?

**翻译**
> 1. 关于残差分布的形状和对称性，你注意到什么？
> 2. 大多数残差接近零还是远离零？这告诉你关于模型预测误差的什么信息？
> 3. 为什么近似正态的残差分布有助于解释回归模型的统计结果？

---

## 第 135 页（Case Study D）

**原文**
> 1. How is the shape of this distribution different from Case A? What does the long right tail indicate?
> 2. What might large positive residuals mean when comparing actual house prices with predicted house prices?
> 3. If the residuals are strongly skewed, what should the data analyst investigate before trusting the statistical conclusions?

**翻译**
> 1. 这个分布的形状与案例 A 有何不同？长长的右尾说明什么？
> 2. 当比较实际房价与预测房价时，大的正残差可能意味着什么？
> 3. 如果残差强烈偏斜，数据分析师在相信统计结论前应调查什么？

**讲解**
大正残差＝实际价格远高于预测价，说明模型低估；右尾长说明存在一些被严重低估的房产（如豪宅特征未纳入模型）。

---

## 第 136 页（结束页）

**原文**：Thank you
**翻译**：谢谢

---

## 本章知识图谱小结

```
描述性统计
├── 导论：average 有歧义 → 需明确用哪种集中趋势
├── 集中趋势
│   ├── Mean X̄=Σx/n；分组 X̄=ΣfXₘ/n（对异常值敏感）
│   ├── Median：排序取中点；分组用插值公式
│   ├── Mode：出现最多；分组用众数组插值
│   ├── Midrange：(min+max)/2（极不稳健）
│   └── 分布形状：symmetry / positive skew / negative skew
├── 变异度量
│   ├── Range = max − min
│   ├── 总体方差 σ²=Σ(X−μ)²/N；样本方差 s²=Σ(X−X̄)²/(n−1)
│   ├── 标准差 = √方差（回到原单位）
│   ├── 分组数据 s²=[ΣfXₘ²−(ΣfXₘ)²/n]/(n−1)
│   └── CV = s/X̄ ×100%（跨单位比较）
├── 位置度量
│   ├── z = (X−μ)/σ 或 (X−X̄)/s（无量纲）
│   ├── Percentile / Quartile / Decile
│   ├── 五数概括 → 箱线图；1.5×IQR 判异常值（>3×IQR 极端）
│   ├── Skewness：0 对称，>0 右偏，<0 左偏
│   └── Kurtosis：3 正态，>3 尖峰重尾，<3 平峰轻尾
├── 可视化
│   ├── 分类数据：频数表、条形图、饼图、段条图
│   ├── 数值数据：点图、茎叶图、直方图、箱线图
│   ├── 双变量：散点图、相关
│   └── 读图陷阱：纵轴不从0起、双轴、比例失真
└── EDA
    ├── Linearity：散点图、残差图、ACF/PACF
    ├── Homogeneity：Levene/Bartlett/Box's M；残差漏斗形=异方差
    └── Normality：直方图、Q-Q 图、偏度峰度、Shapiro-Wilk 等
```

### 课件勘误汇总

1. 第 10 页：μ 用于样本均值，应为 X̄。
2. 第 14 页：题目称"前十个城市"却只给 9 个数；中位数应为 213。
3. 第 21–23 页：分组众数按公式计算应为 175.93，课件 176.43 有误。
4. 第 47 页："Z crore" 应为 "Z score"。
5. 第 51 页：排序列表把 5 误写成 4（不影响百分位秩 65%）。
6. 第 54 页：10×25/100 = 2.5 而非 2.1；第 25 百分位对应值应为 5。
7. 第 64 页：负偏例子说 "difficult examination ... everyone did good" 矛盾，应为 easy examination。
8. 第 89 页：Sturgis 公式应为 h ≈ 1+3.322·log₁₀(n)，i ≈ R/h。
9. 第 113 页：残差公式末尾多余的 "2" 应删除，正确为 e = y − ŷ。
10. 第 2 页 "Homogenity" 应为 "Homogeneity"。
