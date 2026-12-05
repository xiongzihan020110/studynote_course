---
title: 02 第二章 描述性统计
aliases:
  - Descriptive Statistics
  - Chapter 2
tags:
  - MCST1063
  - 第02章
course: MCST1063 Statistics for Data Science
source: Chapter 2.pdf
status: 已完成核对
created: 2026-12-05
updated: 2026-12-05
---

# 02 第二章 描述性统计（Descriptive Statistics）

> [!abstract] 一句话概括
> 第二章教你**把数据说清楚**：中心在哪（集中趋势）、散不散（变异程度）、某个值排第几（位置度量），以及用什么图展示、怎么检查数据是否适合建模。

学完你能做到：

- 手算 mean / median / mode / midrange，以及分组数据的近似值。
- 算 range / variance / standard deviation / CV，知道样本为什么除以 $n-1$。
- 用 z-score、percentile、quartile、IQR 与 1.5×IQR 围栏定位异常值。
- 选对图（条形图、饼图、茎叶图、直方图、散点图、箱线图），并看懂残差图。

配套复习（双链）：[[期中复习-MCST1063_三章知识点_小白通俗讲解|三章知识点·小白通俗讲解]] · [[期中复习-MCST1063_两套试题_逐题翻译与完整答案|两套试题·逐题翻译与完整答案]]

## 📖 本章导航

  - [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）|2.1 集中趋势：Mean / Median / Mode / Midrange]]
  - [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）|2.2 分组数据的均值、中位数与众数]]
  - [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）|2.3 变异程度：Range / Population Variance / Sample Variance / SD]]
  - [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）|2.4 标准分数与百分位数：Z-score / Percentile]]
  - [[#2.5 四分位数、Deciles 与五数概括（P55–P59）|2.5 四分位数、Deciles 与五数概括]]
  - [[#2.6 偏态与峰度：Skewness / Kurtosis（P62–P68）|2.6 偏态与峰度：Skewness / Kurtosis]]
  - [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）|2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图]]
  - [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）|2.8 数值数据可视化：点图 / 茎叶图 / 直方图]]
  - [[#2.9 双变量可视化：散点图与相关（P94–P97）|2.9 双变量可视化：散点图与相关]]
  - [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）|2.10 箱线图：骨架箱线图、修正箱线图与异常值]]
  - [[#2.11 读图陷阱：误导性图形（P106–P109）|2.11 读图陷阱：误导性图形]]
  - [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）|2.12 EDA：线性性、残差、齐性、正态性]]

## 📋 PPT 页码对照表

> [!note]- 点击展开：Chapter 2 PDF 逐页对照表（136 页）
> **用法**：左边是 PDF 页码，右边是这份笔记里对应的小节；仅标题/图的页如实标注。
> | PDF 页 | 页面内容 | 笔记对应 |
> |---|---|---|
> | P1 | 封面 Chapter 2: Descriptive Statistics | 封面 |
> | P2 | CHAPTER CONTENT 目录 | 本章导航 |
> | P3 | INTRODUCTION 分隔页 | 仅标题 |
> | P4 | INTRODUCTION 图页 | 仅图 |
> | P5 | Average is ambiguous；集中趋势四种 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P6 | 加拿大店主尺码问题；离散程度 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P7 | Measures of central tendency 分隔页 | 仅标题 |
> | P8 | 集中趋势定义与 Mean/Mode/Median | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P9 | Mean 公式（样本/总体、raw/grouped） | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P10 | Example 1 膝关节伸展均值 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P11 | Example 2 分组数据均值 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P12 | Median 定义 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P13 | Example 3 七岁儿童中位数 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P14 | Example 4 多云天数中位数 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P15 | 分组中位数公式 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P16 | Example 5 胡萝卜长度分组 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P17 | Example 5 计算过程 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P18 | Mode 定义 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P19 | Example 6 刹车距离众数 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P20 | Example 7 众数组 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P21 | 分组众数公式 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P22 | Example 7 胡萝卜众数 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P23 | Example 7 计算过程 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P24 | Midrange 定义 | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P25 | Example 8 水管破裂 midrange | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P26 | Example 9 极端值影响 midrange | [[#2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）\|2.1]] |
> | P27 | 图页 | 仅图 |
> | P28 | 开放组能否算均值讨论 | [[#2.2 分组数据的均值、中位数与众数（P11, P15–P23）\|2.2]] |
> | P29 | Measures of variation 分隔页 | 仅标题 |
> | P30 | Range 与 Example 10 薪资 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P31 | Population variance 公式 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P32 | Population standard deviation | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P33 | Sample variance 除以 n-1 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P34 | Sample standard deviation | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P35 | Example 11 品牌 A 方差 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P36 | Example 12 品牌 B 方差 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P37 | Example 13 欧洲汽车销售 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P38 | 分组数据方差公式 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P39 | Example 14 分组方差 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P40 | Example 14 计算表 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P41 | Coefficient of variation | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P42 | Example 15 销车数与佣金对比 | [[#2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）\|2.3]] |
> | P43 | 图页 | 仅图 |
> | P44 | Measures of positions 分隔页 | 仅标题 |
> | P45 | 位置度量定义 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P46 | Standard score 概念 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P47 | Z score 样本/总体公式 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P48 | Example 16 两科成绩比较 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P49 | Example 17 Z 分数练习 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P50 | Percentile 定义 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P51 | Example 18 百分位次 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P52 | Example 19 百分位次 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P53 | 求对应百分位的数值规则 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P54 | Example 20 P25 / P60 | [[#2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）\|2.4]] |
> | P55 | Quartiles and deciles 步骤 | [[#2.5 四分位数、Deciles 与五数概括（P55–P59）\|2.5]] |
> | P56 | Example 21 求 Q1/Q2/Q3 | [[#2.5 四分位数、Deciles 与五数概括（P55–P59）\|2.5]] |
> | P57 | EDA 五数概括与箱线图 | [[#2.5 四分位数、Deciles 与五数概括（P55–P59）\|2.5]] |
> | P58 | Example 22 奶酪钠含量箱线图 | [[#2.5 四分位数、Deciles 与五数概括（P55–P59）\|2.5]] |
> | P59 | 从箱线图看分布形状 | [[#2.5 四分位数、Deciles 与五数概括（P55–P59）\|2.5]] |
> | P60 | 图页 | 仅图 |
> | P61 | Density graph | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P62 | Skewness = 0 | [[#2.6 偏态与峰度：Skewness / Kurtosis（P62–P68）\|2.6]] |
> | P63 | Skewness > 0 右偏 | [[#2.6 偏态与峰度：Skewness / Kurtosis（P62–P68）\|2.6]] |
> | P64 | Skewness < 0 左偏 | [[#2.6 偏态与峰度：Skewness / Kurtosis（P62–P68）\|2.6]] |
> | P65 | 偏态图页 | 仅图 |
> | P66 | 偏态图页 | 仅图 |
> | P67 | Kurtosis 三种类型 | [[#2.6 偏态与峰度：Skewness / Kurtosis（P62–P68）\|2.6]] |
> | P68 | 峰度图页 | 仅图 |
> | P69 | Visualization 分隔页 | 仅标题 |
> | P70 | Displaying categorical data | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P71 | 休闲活动原始数据例子 | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P72 | 类别 vs 数值用什么图 | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P73 | Pie charts | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P74 | Bar chart | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P75 | Segment bar chart | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P76 | 图页 | 仅图 |
> | P77 | 图页 | 仅图 |
> | P78 | Comparative bar chart | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P79 | Example 23 资金来源 | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P80 | Frequency distribution 与相对频数 | [[#2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）\|2.7]] |
> | P81 | Displaying numeric data | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P82 | Dotplots | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P83 | Stem-and-leaf 定义 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P84 | 茎叶图构造步骤 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P85 | 茎叶图数据集例子 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P86 | Histogram vs stem-and-leaf | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P87 | Numerical data display | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P88 | 直方图构造 ①② | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P89 | 直方图构造 ③ Sturgis 规则 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P90 | Example 24 钢轴重量数据 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P91 | Example 24 直方图 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P92 | 离散数据直方图 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P93 | 直方图形状 | [[#2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）\|2.8]] |
> | P94 | Displaying bivariate numerical data | [[#2.9 双变量可视化：散点图与相关（P94–P97）\|2.9]] |
> | P95 | Bivariate / scatter plot / correlation 术语 | [[#2.9 双变量可视化：散点图与相关（P94–P97）\|2.9]] |
> | P96 | 强正/强负/无相关 | [[#2.9 双变量可视化：散点图与相关（P94–P97）\|2.9]] |
> | P97 | Scatterplots 轴线要求 | [[#2.9 双变量可视化：散点图与相关（P94–P97）\|2.9]] |
> | P98 | Boxplots 五数概括 | [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）\|2.10]] |
> | P99 | 并排箱线图比较 | [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）\|2.10]] |
> | P100 | 图页 | 仅图 |
> | P101 | 骨架箱线图构造 | [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）\|2.10]] |
> | P102 | Example 25 五数概括 | [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）\|2.10]] |
> | P103 | Modified boxplot 与异常值定义 | [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）\|2.10]] |
> | P104 | 修正箱线图构造步骤 | [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）\|2.10]] |
> | P105 | Example 26 修正箱线图 | [[#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）\|2.10]] |
> | P106 | Interpreting results 分隔页 | 仅标题 |
> | P107 | 纵轴不从零开始 | [[#2.11 读图陷阱：误导性图形（P106–P109）\|2.11]] |
> | P108 | 521 的柱子比 540 高 | [[#2.11 读图陷阱：误导性图形（P106–P109）\|2.11]] |
> | P109 | 双纵轴陷阱 | [[#2.11 读图陷阱：误导性图形（P106–P109）\|2.11]] |
> | P110 | EDA 分隔页 | 仅标题 |
> | P111 | EDA 定义与目的 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P112 | 非时间序列线性性与回归方程 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P113 | Residual 定义 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P114 | Residual plot | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P115 | 残差图页 | 仅图 |
> | P116 | 时间序列线性性 AR/MA/ARIMA | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P117 | Example 图页 | 仅图 |
> | P118 | Lag plots / ACF / PACF | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P119 | Data homogeneity 定义 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P120 | 齐性的四个关键点 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P121 | Homoscedasticity vs heteroscedasticity | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P122 | 齐性检验方法 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P123 | 图页 | 仅图 |
> | P124 | Discussion 三个学院 ANOVA | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P125 | Case Study A | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P126 | Case Study B | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P127 | Data normality 与 68-95-99.7 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P128 | 正态分布例子（身高） | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P129 | 正态性的应用 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P130 | 正态性视觉检查 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P131 | 偏度/峰度检查 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P132 | 正态性统计检验 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P133 | Discussion 房价残差 | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P134 | Case Study C | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P135 | Case Study D | [[#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）\|2.12]] |
> | P136 | Thank you | 结束页 |

## 1. 集中趋势与位置度量

### 2.1 集中趋势：Mean / Median / Mode / Midrange（P5–P28）

#### 2.1.1 Mean 均值（P9–P10）

##### 定义：把观测值加起来除以个数。

**Mean（均值）是最常用的"平均"：把观测值加起来除以个数**。写符号要先分清两件事——手里这批数据算出来的是**样本均值**，记作 $\bar X$（读 X-bar）；研究对象全体的是**总体均值**，记作 $\mu$（希腊字母 mu）。符号是考试语言，看到 $\bar X$ 想到样本、看到 $\mu$ 想到总体，混用会扣分。

##### 定义：把每个观测值 $x$ 求和，再除以个数 $n$。

**原始数据（Raw data）是还没分组的一个个数，公式 $\bar X=\frac{\sum x}{n}$：把每个观测值 $x$ 求和，再除以个数 $n$**。例 1（P10）的 Passive knee extension 数据是 59, 46, 64, 49, 56, 70, 45, 52, 63, 52，求和得 556，除以 10 得 55.6。

##### 定义：分组后单个数值看不见了，只知道每组的频数。

**分组后单个数值看不见了，只知道每组的频数**。这时用组中点 $X_m$（class midpoint）代表整组：$\bar X=\frac{\sum(f\times X_m)}{n}$，$f$ 是该组频数。算出来的是**估计值**——原始值已经被打包成组，这是一切分组近似的误差来源。

![[attachments/Ch2-P09-Mean-Formula.png]]
（PDF P9 原生页面：均值公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：给出样本与总体均值符号 X̄ / μ，以及原始数据与分组数据两套公式。
> **怎么理解**：符号配对是考试语言（样本 X̄、总体 μ）。分组公式里的 Xm 是组中点，乘频数 f 求和再除 n，算出来是估计值，因为原始值已经被打包。

**考点提醒**：Mean 怕异常值——右偏数据里一个极大值就能把 mean 拉高。记忆口诀：总分除以人数，分组用组中点近似。

#### 2.1.2 Median 中位数（P12–P14）

##### 定义：数据排序后的正中点。

**Median（中位数）是数据排序后的正中点（the halfway point）**。必须先排成 data array（数据阵列）再找位置，漏掉排序是这类题最常见的错误。它可能是数据里的某个具体值，也可能落在两值之间。

##### 定义：数据个数为奇数时取正中间那个。

**数据个数为奇数时取正中间那个**。为偶数时取中间两个的平均。例 3（P13）把 1,3,4,2,3,5,1 排成 1,1,2,3,3,4,5，取第 4 个得 3；例 4（P14）把 9 个数排成 209,211,211,212,213,223,227,229,240，取第 5 个得 213。

![[attachments/Ch2-P12-Median.png]]
（PDF P12 原生页面：中位数定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：中位数定义页，强调 The halfway point in a data set 和必须先排成 data array。
> **怎么理解**：中位数的唯一前提是**排序**。奇数取正中一个，偶数取中间两个的平均。例 4 的 9 个数排序后取第 5 个 = 213，别漏掉排序这一步。

**考点提醒**：Median 不怕异常值——班里来一个考 0 分的，mean 立刻掉，median 纹丝不动。记忆口诀：排队站中间，先排序再取中。

#### 2.1.3 Mode 众数（P18–P20）

##### 定义：出现次数最多的值。

**Mode（众数）是出现次数最多的值（the value that occurs most often）**。它看的是**频数**而不是数值大小——最大的数不一定是众数。可能出现一个众数、两个众数（bimodal 双峰），也可能一个都没有（所有值出现次数相同）。

##### 定义：分组后要找 modal class，即频数最大的组，…。

**分组后要找 modal class（众数组），即频数最大的组，再套公式估计众数**。例 6（P19）的刹车距离 15,18,18,18,20,22,24,24,24,26,26 里，18 和 24 都出现 3 次，是**双峰**。

![[attachments/Ch2-P18-Mode.png]]
（PDF P18 原生页面：众数定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：众数定义页——The value that occurs most often，并说明可以单峰、双峰或无众数。
> **怎么理解**：众数看**频数最高**，不看大小。例 6 的刹车距离里 18 和 24 都出现 3 次，是双峰 bimodal；如果所有值出现次数相同，就没有众数。

**考点提醒**：Mode 可以有多个或没有；分组数据先找 modal class 再估。记忆口诀：卖得最好的尺码，看频数不看大小。

#### 2.1.4 Midrange 中距（P24–P26）

##### 定义：$MR=\frac{\text{lowest val…。

**Midrange（中距）是对中点的很粗略估计：$MR=\frac{\text{lowest value}+\text{highest value}}{2}$，只取最小值和最大值求平均**。例 8（P25）的 2,3,6,8,4,1 得 $MR=(1+8)/2=4.5$；例 9（P26）把 8 改成 16 就变成 $MR=(1+16)/2=8.5$。

##### 定义：例 9 只改了一个数，中距就从 4.5 翻倍到 8.…。

**一个极端大/小值就能大幅改变结果——例 9 只改了一个数，中距就从 4.5 翻倍到 8.5，而中位数纹丝不动**。所以它比 mean 还不稳健，不能当正式均值用。

![[attachments/Ch2-P24-Midrange.png]]
（PDF P24 原生页面：中距公式与缺点）

> [!example] 🖼️ 图讲解
> **图里是什么**：中距公式 MR=(lowest+highest)/2，旁边配了例子和缺点说明。
> **怎么理解**：中距只用最大最小两个数。例 8 是 (1+8)/2=4.5，例 9 把 8 改成 16 就变成 8.5——一个极端值就能让它翻倍，这就是"很粗略的估计"的直观证据。

**考点提醒**：四种方法里 Midrange 最不稳健。记忆口诀：最高最低折中，极端一改就翻。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.1 集中趋势三兄弟：平均数 Mean、中位数 Median、众数 Mode|2.1 集中趋势三兄弟]]：旧笔记的三兄弟讲解与偏态大小关系，本节补上 PPT 原页与例子。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 2（10 分）|试卷 Q2]]：分组数据估众数/中位数/均值。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w094|Midrange]] · [[98-必备单词总表#^w005|average]] · [[98-必备单词总表#^w011|bimodal]] · [[98-必备单词总表#^w035|data array]] · [[98-必备单词总表#^w063|Grouped data]] · [[98-必备单词总表#^w138|Raw data]]

#### 本节原文翻译（P5–P28）

**平均的歧义（P5）**

- The word average is ambiguous — "average（平均）"这个词含义模糊。
- Several methods to obtain average — 求"平均"有好几种方法。
- Measures of average are also called measures of central tendency, including Mean, Median, Mode, Midrange — 集中趋势度量包括均值、中位数、众数、中距。

**Mean 均值（P9–P10）**

- Sample: $\bar X$；Population: $\mu$ — 样本均值记 $\bar X$，总体均值记 $\mu$。
- Raw data: $\bar X=\frac{\sum x}{n}$ — 原始数据：求和除以个数。
- Grouped data: $\bar X=\frac{\sum(f\times X_m)}{n}$ — 分组数据：频数乘组中点求和再除以总频数。
- Mean is the sum of the observations divided by the number of observations — 均值是观测值总和除以观测个数。
- Example 1（P10）：Passive knee extension 数据 59, 46, 64, 49, 56, 70, 45, 52, 63, 52；$\mu=(59+46+\cdots+52)/10=55.6$。

**Median 中位数（P12–P14）**

- The halfway point in a data set — 数据中点。
- Data must be arranged in order, called data array — 必须先排序（data array）。
- Specific value or will fall between two values — 可能是某个具体值，也可能落在两值之间。
- Example 3（P13）：1,3,4,2,3,5,1 排序后 1,1,2,3,3,4,5 → median = 3。
- Example 4（P14）：209, 223, 211, 227, 213, 240, 211, 229, 212 排序后 209,211,211,212,213,223,227,229,240 → 9 个数取第 5 个 = 213。

**Mode 众数（P18–P20）**

- The value that occurs most often in the data set — 出现次数最多的值。
- A data can be one mode, 2 modes or no mode at all — 可能单峰、双峰（bimodal）或无众数。
- The modal class is the class with the largest frequency — 分组数据的众数组是频数最大的组。
- Example 6（P19）：刹车距离 15,18,18,18,20,22,24,24,24,26,26 → 18 与 24 都出现 3 次，**双峰**。

**Midrange 中距（P24–P26）**

- Rough estimate of the middle — 对中点的粗略估计。
- Very rough estimate of the average — 对均值的很粗略估计。
- Affected by one extremely high or low value — 受一个极端大/小值影响很大。
- $MR=\frac{\text{lowest value}+\text{highest value}}{2}$。 — 中距等于最小值加最大值除以二。
- Example 8（P25）：2,3,6,8,4,1 → $MR=(1+8)/2=4.5$；Example 9（P26）：把 8 改成 16 → $MR=(1+16)/2=8.5$。

### 2.2 分组数据的均值、中位数与众数（P11, P15–P23）

#### 2.2.1 分组均值（P11）

##### 定义：组中点。

**$\bar X\approx\frac{\sum(f\times X_m)}{n}$，$X_m$ = class midpoint 组中点**。

Example 2：20 名跑者周里程，class 5.5–10.5 等，频数 1,2,3,5,4,3,2；组中点 8,13,18,23,28,33,38；$fX_m$ 合计 457；均值 $=457/20=22.85$。

![[attachments/Ch2-P11-Grouped-Mean-Example.png]]
（PDF P11 原生页面：分组均值例题）

> [!example] 🖼️ 图讲解
> **图里是什么**：20 名跑者周里程的分组表，列出组区间、组中点 8/13/18/…/38、频数 1,2,3,5,4,3,2 和 fXm。
> **怎么理解**：表中 fXm 合计 457，总频数 20，所以均值≈457/20=22.85。关键动作是用组中点代替整组——原本 20 个精确值被压缩成 7 个代表值。

**分组的本质是近似**：原始数据被打包进区间，精确值丢失，所以三个统计量都是估计值，公式里写"≈"而不是"="。核心近似假设是用组中点 X_m=(下限+上限)/2 代表整组；开放组没有上限就算不出组中点，这是 P28 讨论题的关键。

**分组均值与中位数**：均值 X̄≈Σ(f×X_m)/n，例 2 的 20 名跑者 fX_m 合计 457，得 22.85。中位数 M=L+(n/2−B)/G×W，L 是**组下限 boundary**不是组中点——这是最容易错的地方。n/2 是目标位次，靠累计频数定位中位数组，(n/2−B)/G 是在组内走过的比例，乘组距 W 再加到 L 上。例 5 的 50 根胡萝卜，n/2=25 落在 169.5–174.5 组，代入 L=169.5, W=5, B=21, G=9 得 171.722。

**分组众数与开放组**：众数插值式 L+(f_m−f_{m−1})/[(f_m−f_{m−1})+(f_m−f_{m+1})]×W，分子是本组比前组多多少，分母是本组相对前后两组的总优势，比例越大众数越靠近本组上端。例 7 得 176.43。开放组讨论考的是"方法适用条件"，不是算数。

#### 2.2.2 分组中位数（P15–P17）

##### 定义：分组中位数的估计公式。

**Estimated Median $=L+\frac{n/2-B}{G}\times W$**。 — 分组中位数的估计公式。

##### 定义：中位数组之前的累计频数。

**$L$：lower class boundary of the group containing the median 中位数组下限**；$n$：total number of values 总数；$B$：**cumulative frequency** before the median group 中位数组之前的累计频数；$G$：frequency of the median group 中位数组频数；$W$：group width 组距。

Example 5（P16–P17）：50 根胡萝卜长度，累计频数 5,7,13,21,30,41,47,50；$n/2=25$ 落在 169.5–174.5 组；$L=169.5,\ W=5,\ B=21,\ G=9$；$M=171.722$。

![[attachments/Ch2-P15-Grouped-Median-Formula.png]]
（PDF P15 原生页面：分组中位数公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：分组中位数估计公式 M=L+(n/2−B)/G×W，并逐个定义 L、n、B、G、W。
> **怎么理解**：L 是**组下限 boundary**不是组中点，这是最容易错的地方。公式本质是线性插值：先靠累计频数找到中位数组，再按 (n/2−B)/G 的比例在组内定位。



![[attachments/Ch2-P17-Grouped-Median-Example.png]]
（PDF P17 原生页面：分组中位数计算）

> [!example] 🖼️ 图讲解
> **图里是什么**：50 根胡萝卜长度数据，累计频数 5,7,13,21,30,41,47,50，标出 n/2=25 落在 169.5–174.5 组。
> **怎么理解**：从累计频数看，到第 4 组累计 21，第 5 组累计 30，所以第 25 个落在第 5 组。代入 L=169.5, W=5, B=21, G=9 得 M=171.722。定位组这一步错了，后面全错。

#### 2.2.3 分组众数（P21–P23）

##### 定义：课件原页分母写法有排版歧义。

**Estimated Mode $=L+\frac{f_m-f_{m-1}}{(f_m-f_{m-1})+(f_m-f_{m+1})}\times W$（课件原页分母写法有排版歧义，按这一标准插值式理解）**。

##### 定义：前一组频数。

**$L$：modal group 下限**；$f_{m-1}$：前一组频数；$f_m$：众数组频数；$f_{m+1}$：后一组频数；$W$：组距。

Example 7（P22–P23）：同一组胡萝卜数据，$L=174.5,\ W=5,\ f_m=11,\ f_{m-1}=9,\ f_{m+1}=6$；Mode $=176.43$。

##### 定义：调查要不要用开放组。

**开放组 open-ended class（P28）：最后一组没上限，组中点算不出来，必须先说明假设——课件问"能不能算精确均值？调查要不要用开放组？为什么？"**

![[attachments/Ch2-P21-Grouped-Mode-Formula.png]]
（PDF P21 原生页面：分组众数公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：分组众数插值公式，标出 L、fm、fm-1、fm+1、W 含义。
> **怎么理解**：分子 (fm−fm-1) 是本组比前组多多少，分母是本组相对前后两组的总优势。比例越大，众数越靠近本组上端。课件原页分母排版有歧义，按标准插值式理解。



![[attachments/Ch2-P23-Grouped-Mode-Example.png]]
（PDF P23 原生页面：分组众数计算）

> [!example] 🖼️ 图讲解
> **图里是什么**：同一组胡萝卜数据的众数计算，L=174.5, W=5, fm=11, fm-1=9, fm+1=6。
> **怎么理解**：代入标准插值式得 Mode=176.43。注意这组数据的中位数是 171.72，众数更大，说明众数组偏向上限——两个估计量分别从不同角度描述"典型值"。

**考点提醒**：**分组结果是估计值**，不是精确值；公式里的 $L$ 是**组下限 boundary**，不是组标记。**开放组不能直接算均值**：没有上限就没有组中点，这是 P28 讨论题的核心。数据被打包成组后，用组中点代替整组，套公式估均值/中位数/众数。记忆口诀：均值用组中点，中位数找累计，众数看前后组。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.1 集中趋势三兄弟：平均数 Mean、中位数 Median、众数 Mode|2.1 集中趋势三兄弟]]：旧笔记给了 $L,B,G,W$ 记忆法，本节是 PPT 原始公式。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 2（10 分）|试卷 Q2]]：分组估计三兄弟的真题。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w020|class midpoint]] · [[98-必备单词总表#^w021|class width]] · [[98-必备单词总表#^w083|lower class boundary]] · [[98-必备单词总表#^w030|cumulative frequency]] · [[98-必备单词总表#^w098|modal group]] · [[98-必备单词总表#^w051|Estimated Median]] · [[98-必备单词总表#^w052|Estimated Mode]] · [[98-必备单词总表#^w112|open-ended class]]




#### 本节原文翻译（P11, P15–P23）

**分组均值（P11）**

- $\bar X\approx\frac{\sum(f\times X_m)}{n}$，$X_m$ = class midpoint 组中点。
- Example 2：20 名跑者周里程，class 5.5–10.5 等，频数 1,2,3,5,4,3,2；组中点 8,13,18,23,28,33,38；$fX_m$ 合计 457；均值 $=457/20=22.85$。

**分组中位数（P15–P17）**

- Estimated Median $=L+\frac{n/2-B}{G}\times W$。 — 分组中位数的估计公式。
- $L$：lower class boundary of the group containing the median 中位数组下限；$n$：total number of values 总数；$B$：cumulative frequency before the median group 中位数组之前的累计频数；$G$：frequency of the median group 中位数组频数；$W$：group width 组距。
- Example 5（P16–P17）：50 根胡萝卜长度，累计频数 5,7,13,21,30,41,47,50；$n/2=25$ 落在 169.5–174.5 组；$L=169.5,\ W=5,\ B=21,\ G=9$；$M=171.722$。

**分组众数（P21–P23）**

- Estimated Mode $=L+\frac{f_m-f_{m-1}}{(f_m-f_{m-1})+(f_m-f_{m+1})}\times W$（课件原页分母写法有排版歧义，按这一标准插值式理解）。
- $L$：modal group 下限；$f_{m-1}$：前一组频数；$f_m$：众数组频数；$f_{m+1}$：后一组频数；$W$：组距。
- Example 7（P22–P23）：同一组胡萝卜数据，$L=174.5,\ W=5,\ f_m=11,\ f_{m-1}=9,\ f_{m+1}=6$；Mode $=176.43$。
- 开放组 open-ended class（P28）：最后一组没上限，组中点算不出来，必须先说明假设——课件问"能不能算精确均值？调查要不要用开放组？为什么？"

### 2.3 变异程度：Range / Population Variance / Sample Variance / SD（P29–P42）

#### 2.3.1 Range 极差（P30）

##### 定义：衡量数据围绕中心波动多大。

**Measures of variation / dispersion — 变异程度/离散程度，衡量数据围绕中心波动多大**。

**离散程度与集中趋势互补**：集中趋势说"数据在哪儿"，离散程度说"数据散不散"，只报均值等于只说一半。Range 只用最大最小两个极端值，Redis 一个高薪就能把极差撑大，对异常值极敏感。

**分组方差与变异系数**：分组方差用组中点代替原始值，结果同样是估计。变异系数 CVar=s/X̄×100% 把标准差除以均值变成百分比，**只用于比较单位不同的两组数据**——例 15 卖车数 CV=5.747%、佣金 CV=14.794%，说明佣金相对波动更大。均值不能为 0。课件舍入规则：最终比原始数据多保留一位小数。

##### 定义：最大值减最小值。

**$R=\text{highest value}-\text{lowest value}$ — 最大值减最小值**。

Example 10：XYZ 公司薪资 Owner \$100,000、Manager \$40,000、Sales Rep \$30,000、Workers \$25,000、Clerks \$15,000、Assistant manager \$18,000 → $R=100000-15000=85000$。

![[attachments/Ch2-P30-Range.png]]
（PDF P30 原生页面：极差与薪资例子）

> [!example] 🖼️ 图讲解
> **图里是什么**：极差公式 R=highest−lowest，配 XYZ 公司薪资例子（老板 10 万、经理 4 万、销售 3 万、工人 2.5 万、文员 1.5 万、副经理 1.8 万）。
> **怎么理解**：R=100000−15000=85000。一个老板的高薪就把极差撑到 8.5 万，而大多数人工资在 1.5–4 万之间——这就是极差对异常值极敏感的证明。

#### 2.3.2 Population variance 总体方差（P31–P32）

##### 定义：总体方差公式。

**$\sigma^2=\frac{\sum(X-\mu)^2}{N}$，$X$ individual value，$\mu$ population mean，$N$ population size**。 — 总体方差公式，$X$ 是个体值、$\mu$ 是总体均值、$N$ 是总体个数。

Rounding rule: final answer should be rounded to one or more decimal place than the original data — 最终结果比原始数据多保留一位小数。

**方差为什么平方**：总体方差 σ²=Σ(X−μ)²/N，样本方差 s²=Σ(X−X̄)²/(n−1)。平方是为了让正负离差不互相抵消；开方成标准差是为了把单位从 kg² 还原成 kg。样本除以 n−1 而非 n，是因为样本通常比总体更集中，除以 n 会系统性偏小，n−1 给出**无偏估计**。看到 sample 就写 n−1，同时别把样本均值 X̄ 和总体方差 σ² 混用。

##### 定义：标准差是方差开方。

**Standard deviation $\sigma=\sqrt{\sigma^2}$ — 标准差是方差开方，单位还原**。

![[attachments/Ch2-P31-Population-Variance.png]]
（PDF P31 原生页面：总体方差公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：总体方差公式 σ²=Σ(X−μ)²/N，旁边是舍入规则和标准差 σ=√σ²。
> **怎么理解**：四个动作——减均值、平方、求和、除 N。平方是为了让正负离差不互相抵消；开方是为了把单位从 kg² 还原成 kg。舍入规则：最终比原始数据多保留一位小数。

#### 2.3.3 Sample variance 样本方差（P33–P34）

##### 定义：样本通常较小。

**Sample is small (usually less than 30) — 样本通常较小**。

##### 定义：是总体方差的无偏估计。

**Divide by $(n-1)$: giving slightly larger value; an unbiased estimate of the population variance — 除以 $n-1$ 会稍大，是总体方差的无偏估计**。

##### 定义：标准差是方差开方。

**$s^2=\frac{\sum(X-\bar X)^2}{n-1}$**；$s=\sqrt{s^2}$。 — 样本方差除以 $n-1$，标准差是方差开方。

课件提醒：mean ($\bar X$) 不能和总体方差符号 $\sigma^2$ 混用——样本配样本、总体配总体。

![[attachments/Ch2-P33-Sample-Variance.png]]
（PDF P33 原生页面：样本方差为何除以 n-1）

> [!example] 🖼️ 图讲解
> **图里是什么**：样本方差 s²=Σ(X−X̄)²/(n−1)，解释为什么除以 n−1 得到无偏估计。
> **怎么理解**：样本通常比总体更集中，若除以 n 会系统性低估波动；除以 n−1 让结果稍大，恰好无偏。记住"看到 sample 就写 n−1"，同时别把样本均值 X̄ 和总体符号 σ² 混用。

#### 2.3.4 分组数据方差（P38–P40）

##### 定义：步骤同 raw data。

**$s^2=\frac{\sum fX_m^2-(\sum fX_m)^2/n}{n-1}$ — 用组中点代替原始值，步骤同 raw data**。

Example 14（P39–P40）：20 名跑者周里程分组数据套此公式。

![[attachments/Ch2-P38-Grouped-Variance.png]]
（PDF P38 原生页面：分组方差公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：分组方差公式 s²=[ΣfXm²−(ΣfXm)²/n]/(n−1)，配 20 名跑者的例子。
> **怎么理解**：这个展开式省去了逐项算 (X−X̄)² 的麻烦，但仍用组中点代替原始值，所以结果是估计。式中第二项 (ΣfXm)²/n 就是 n×(均值)²。

#### 2.3.5 Coefficient of variation 变异系数（P41–P42）

##### 定义：用来比较单位不同的两组数据的离散程度。

**Sample: $CVar=\frac{s}{\bar X}\times100\%$**；Population: $CVar=\frac{\sigma}{\mu}\times100\%$ — 用来比较单位不同的两组数据的离散程度。

Example 15（P42）：卖车数 mean 87、SD 5 → $CVar=5/87\times100=5.747\%$；佣金 mean \$5225、SD \$773 → $CVar=14.794\%$。佣金相对波动更大。

![[attachments/Ch2-P41-CV.png]]
（PDF P41 原生页面：变异系数公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：变异系数公式（样本 s/X̄×100%，总体 σ/μ×100%），配例 15 的卖车数与佣金对比。
> **怎么理解**：卖车数 mean 87、SD 5 → CV=5.747%；佣金 mean 5225、SD 773 → CV=14.794%。虽然佣金的绝对标准差大得多，但 CV 揭示了**相对波动**更大的是佣金。CV 只用于单位不同的两组比较。

**考点提醒**：**样本方差除以 $n-1$，总体方差除以 $N$**；看到 sample 就写 $n-1$。**标准差有单位，方差是平方单位**；回答"波动多大"通常用标准差。**CV 只在单位不同时才有意义**，且均值不能为 0。方差是"离差平方后平均"，标准差把它开方还原单位，CV 把标准差除以均值变成百分比。记忆口诀：极差看两头，方差平方算；样本 n-1，CV 比单位。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.2 离散程度 Dispersion：数据到底"散不散"|2.2 离散程度]]：旧笔记解释了"为什么除以 n-1"，本节给 PPT 公式。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 3（20 分）|作业 Q3]]：两组均值方差对比。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w124|Population variance]] · [[98-必备单词总表#^w145|Sample variance]] · [[98-必备单词总表#^w023|Coefficient of variation]] · [[98-必备单词总表#^w091|Measures of variation]] · [[98-必备单词总表#^w142|Rounding rule]]




#### 本节原文翻译（P29–P42）

**Range 极差（P30）**

- Measures of variation / dispersion — 变异程度/离散程度，衡量数据围绕中心波动多大。
- $R=\text{highest value}-\text{lowest value}$ — 最大值减最小值。
- Example 10：XYZ 公司薪资 Owner \$100,000、Manager \$40,000、Sales Rep \$30,000、Workers \$25,000、Clerks \$15,000、Assistant manager \$18,000 → $R=100000-15000=85000$。

**Population variance 总体方差（P31–P32）**

- $\sigma^2=\frac{\sum(X-\mu)^2}{N}$，$X$ individual value，$\mu$ population mean，$N$ population size。 — 总体方差公式，$X$ 是个体值、$\mu$ 是总体均值、$N$ 是总体个数。
- Rounding rule: final answer should be rounded to one or more decimal place than the original data — 最终结果比原始数据多保留一位小数。
- Standard deviation $\sigma=\sqrt{\sigma^2}$ — 标准差是方差开方，单位还原。

**Sample variance 样本方差（P33–P34）**

- Sample is small (usually less than 30) — 样本通常较小。
- Divide by $(n-1)$: giving slightly larger value; an unbiased estimate of the population variance — 除以 $n-1$ 会稍大，是总体方差的**无偏估计**。
- $s^2=\frac{\sum(X-\bar X)^2}{n-1}$；$s=\sqrt{s^2}$。 — 样本方差除以 $n-1$，标准差是方差开方。
- 课件提醒：mean ($\bar X$) 不能和总体方差符号 $\sigma^2$ 混用——样本配样本、总体配总体。

**分组数据方差（P38–P40）**

- $s^2=\frac{\sum fX_m^2-(\sum fX_m)^2/n}{n-1}$ — 用组中点代替原始值，步骤同 raw data。
- Example 14（P39–P40）：20 名跑者周里程分组数据套此公式。

**Coefficient of variation 变异系数（P41–P42）**

- Sample: $CVar=\frac{s}{\bar X}\times100\%$；Population: $CVar=\frac{\sigma}{\mu}\times100\%$ — 用来比较**单位不同**的两组数据的离散程度。
- Example 15（P42）：卖车数 mean 87、SD 5 → $CVar=5/87\times100=5.747\%$；佣金 mean \$5225、SD \$773 → $CVar=14.794\%$。佣金相对波动更大。

### 2.4 标准分数与百分位数：Z-score / Percentile（P45–P54）

#### 2.4.1 Standard score 标准分数（P46–P49）

##### 定义：位置度量告诉我们某个值在数据集里排在哪里。

**A measure of position tells us where a particular value is located within a dataset — 位置度量告诉我们某个值在数据集里排在哪里**。

**位置度量的意义**：集中趋势、离散程度之外，位置度量回答"某个值在数据集里排哪里"。不同量纲不能直接比——微积分 65 分和历史 30 分谁更好，光看原始分答不出来。

**z 分数把量纲消掉**：Z=(Value−mean)/standard deviation，转成"离均值几个标准差"，是无单位的相对位置。例 16 微积分 Z=(65−50)/10=1.5，历史 Z=(30−25)/5=1，虽然原始分差 35 分，但微积分相对位置更高。z 正表示高于均值、负表示低于均值，|z| 越大越极端。

##### 定义：不同量纲不能直接比。

**You can't compare apples and orange — 不同量纲不能直接比**。

##### 定义：用均值与标准差把分数变成无单位的 z。

**Use standard score using mean and standard deviation (unitless) — 用均值与标准差把分数变成无单位的 z**。

##### 定义：分数等于原值减均值再除以标准差。

**$Z=\frac{\text{Value}-\text{mean}}{\text{standard deviation}}$**。 — z 分数等于原值减均值再除以标准差。

##### 定义：样本。

**样本：$Z=\frac{X-\bar X}{s}$**；总体：$Z=\frac{X-\mu}{\sigma}$。

Example 16（P48）：微积分 65 分（mean 50, SD 10）→ $Z=1.5$；历史 30 分（mean 25, SD 5）→ $Z=1$。微积分相对位置更高。

![[attachments/Ch2-P46-Z-Score.png]]
（PDF P46 原生页面：标准分数概念）

> [!example] 🖼️ 图讲解
> **图里是什么**：标准分数概念页，从 "You can't compare apples and orange" 引出 Z=(Value−mean)/SD，配例 16。
> **怎么理解**：微积分 65 分（mean 50, SD 10）→ Z=1.5；历史 30 分（mean 25, SD 5）→ Z=1。原始分差 35 分，但标准化后微积分相对位置更高——这就是 z 分数的价值。

#### 2.4.2 Percentile 百分位数（P50–P54）

##### 定义：第 P 百分位数是。

**The P-th percentile is a value such that at least P percent of the values take on this value or less — 第 P 百分位数是"至少 P% 的数据小于等于它"的值**。

##### 定义：把数据分成 100 等份。

**Divide the data set into 100 equal groups — 把数据分成 100 等份**。

##### 定义：分数 12 在 10 人中排第 7。

**求某分数百分位次（P51）：先排序，再 $\frac{\text{below}+0.5}{n}\times100$**。Example 18：分数 12 在 10 人中排第 7，$\frac{6+0.5}{10}\times100=65\%$。

##### 定义：求对应百分位的数值。

**求对应百分位的数值（P53）：$c=n\times\frac{p}{100}$**。

##### 定义：不是整数就向上取整。

**If C is not a whole number: round up, count the number — 不是整数就向上取整**。

**百分位数的两种问法**：定义是"至少 P% 的数据小于等于它"，P50 就是中位数。求某分数的百分位次用 (below+0.5)/n×100；求某百分位对应的数值用 c=n×p/100，注意 c 是**位置不是数值**——不是整数就向上取整，是整数就取第 c 与 c+1 个数的平均（这是课件规定，别的教材可能不同）。

##### 定义：是整数就取第。

**If C is whole number: use the value halfway between the c and c+1 value — 是整数就取第 $c$ 与 $c+1$ 个数的平均**。

Example 20（P54）：$c=10\times25/100=2.5$ → 向上取整第 3 位 = 4；$c=10\times60/100=6$ → 取第 6、7 位平均 $(10+12)/2=11$。

![[attachments/Ch2-P50-Percentile.png]]
（PDF P50 原生页面：百分位数定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：百分位数定义——第 P 百分位数是"至少 P% 的值小于等于它"的值，数据被分成 100 等份。
> **怎么理解**：P50 就是中位数，P25=Q1，P75=Q3。百分位说"打败了百分之几的人"，与 z 分数说"高几个标准差"是两种位置语言。



![[attachments/Ch2-P53-Percentile-Value.png]]
（PDF P53 原生页面：百分位数值规则）

> [!example] 🖼️ 图讲解
> **图里是什么**：求百分位数值的规则 c=n×p/100，分"非整数向上取整"和"整数取两数平均"两种情况。
> **怎么理解**：c 是**位置索引**，不是数据值本身。例 20：c=2.5→取第 3 位得 4；c=6→取第 6、7 位平均 (10+12)/2=11。整数取平均是课件规定，考试按它做。

**考点提醒**：**$c$ 是位置，不是数值本身**；算完位置还要回去数数据。**$c$ 是整数取两数平均**是本课件规定，不同教材规则不同，考试按课件。**Z 分数可正可负**：正表示高于均值，负表示低于均值。z 分数说"比平均高几个标准差"，百分位说"打败了百分之几的人"。记忆口诀：z 看标准差，p 看百分比；c 整取平均，不整向上。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.3 百分位数 Percentile、四分位数 Quartile 与 IQR|2.3 百分位数]]：旧笔记强调"整数取两数平均"这个坑，本节是 PPT 原规则。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 2（20 分）|作业 Q2]]：百分位数真题。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w179|Z-score]] · [[98-必备单词总表#^w156|Standard score]] · [[98-必备单词总表#^w119|Percentile]] · [[98-必备单词总表#^w088|measure of position]] · [[98-必备单词总表#^w141|round up]]




#### 本节原文翻译（P45–P54）

**Standard score 标准分数（P46–P49）**

- A measure of position tells us where a particular value is located within a dataset — 位置度量告诉我们某个值在数据集里排在哪里。
- You can't compare apples and orange — 不同量纲不能直接比。
- Use standard score using mean and standard deviation (unitless) — 用均值与标准差把分数变成**无单位**的 z。
- $Z=\frac{\text{Value}-\text{mean}}{\text{standard deviation}}$。 — z 分数等于原值减均值再除以标准差。
- 样本：$Z=\frac{X-\bar X}{s}$；总体：$Z=\frac{X-\mu}{\sigma}$。
- Example 16（P48）：微积分 65 分（mean 50, SD 10）→ $Z=1.5$；历史 30 分（mean 25, SD 5）→ $Z=1$。微积分相对位置更高。

**Percentile 百分位数（P50–P54）**

- The P-th percentile is a value such that at least P percent of the values take on this value or less — 第 P 百分位数是"至少 P% 的数据小于等于它"的值。
- Divide the data set into 100 equal groups — 把数据分成 100 等份。
- 求某分数百分位次（P51）：先排序，再 $\frac{\text{below}+0.5}{n}\times100$。Example 18：分数 12 在 10 人中排第 7，$\frac{6+0.5}{10}\times100=65\%$。
- 求对应百分位的数值（P53）：$c=n\times\frac{p}{100}$。
  - If C is not a whole number: round up, count the number — 不是整数就向上取整。
  - If C is whole number: use the value halfway between the c and c+1 value — 是整数就取第 $c$ 与 $c+1$ 个数的平均。
- Example 20（P54）：$c=10\times25/100=2.5$ → 向上取整第 3 位 = 4；$c=10\times60/100=6$ → 取第 6、7 位平均 $(10+12)/2=11$。

### 2.5 四分位数、Deciles 与五数概括（P55–P59）

#### 2.5.1 EDA 与五数概括（P57–P59）

##### 定义：25%, $Q_2$: 50%, $Q_3$: 75。

**$Q_1$: 25%, $Q_2$: 50%, $Q_3$: 75%**。

##### 定义：求整体中位数。

**Steps: 1. Arrange the data 排序**；2. Find the median of the data: $Q_2$ 求整体中位数；3. Find the median of data below $Q_2$ → $Q_1$；4. Find the median of data above $Q_2$ → $Q_3$。

**四分位数四步法**：Q1=25%、Q2=50%、Q3=75%，把排序数据切成四等份。步骤是排序 → 求整体中位数 Q2 → 求 Q2 以下那半的中位数 Q1 → 求 Q2 以上那半的中位数 Q3。Q2 就是 Median，不是新指标，别重复算。例 21 排序后 5,6,12,13,15,18,22,50，Q1=(6+12)/2=9，Q2=(13+15)/2=14，Q3=(18+22)/2=20。

##### 定义：十分位数把数据分 10 份。

**Deciles 十分位数把数据分 10 份（本章节标题提及）**。

Example 21（P56）：15,13,6,5,12,50,22,18 排序 5,6,12,13,15,18,22,50 → $Q_1=(6+12)/2=9$，$Q_2=(13+15)/2=14$，$Q_3=(18+22)/2=20$。

##### 定义：用箱线图展示数据。

**Data are presented graphically using box plot — 用箱线图展示数据**。

Purpose EDA: examine data to find out centre and spread — 探索数据，看中心与离散。

**EDA 与五数概括**：EDA 的目的是 examine data to find out centre and spread，箱线图是同时展示两者的最佳工具。五数概括 min、Q1、median、Q3、max 就是画箱线图的全部原料。例 22 用箱线图比较 real cheese 与 cheese substitute 的钠含量分布，这是"并排比较两组"的典型用法。

##### 定义：最小值。

**Five-Number Summary: 1. minimum 最小值**；2. $Q_1$；3. median $Q_2$；4. $Q_3$；5. **maximum** 最大值。

Example 22（P58）：比较 real cheese 与 cheese substitute 的钠含量分布。

##### 定义：从箱线图看形状。

**从箱线图看形状（P59）：median 在箱子中间 → approximately symmetric 近似对称**；median 偏左 → positive skewed 右偏；median 偏右 → negative skewed 左偏；右胡须长 → 右偏；左胡须长 → 左偏。

![[attachments/Ch2-P57-EDA-Boxplot.png]]
（PDF P57 原生页面：五数概括）

> [!example] 🖼️ 图讲解
> **图里是什么**：五数概括定义（minimum、Q1、median、Q3、maximum）和 EDA 目的，配例 22 两种奶酪钠含量对比。
> **怎么理解**：五个数就是一张箱线图的全部原料，能同时看出中心（中线）和离散（箱宽）。并排画两组箱线图就能比较分布差异——例 22 就是这么做的。



![[attachments/Ch2-P59-Boxplot-Info.png]]
（PDF P59 原生页面：从箱线图读偏态）

> [!example] 🖼️ 图讲解
> **图里是什么**：从箱线图读偏态的规则图——中线在箱中间对称、偏左右偏、偏右左偏、胡须长短对应尾巴方向。
> **怎么理解**：最容易错的一条是"中线偏左→右偏"。记住**尾巴在哪边就偏哪边**：右边拖长尾，箱子中线被挤到左边。用这条口诀核对就不会反。

**从箱线图读形状**：中线在箱中间→近似对称；中线偏左→右偏；中线偏右→左偏；右胡须长→右偏；左胡须长→左偏。最容易错的是"中线偏左→右偏"——记住**尾巴在哪边就偏哪边**，右边拖长尾会把中线挤到左边。

**考点提醒**：**$Q_2$ 就是 Median**，不是另一个新指标。**中位数偏左 → 右偏**（不是左偏）：因为尾巴拖在右边，把箱子中线挤到左边。四分位数把排序后的数据切四刀，五数概括用五个数画一张箱线图。记忆口诀：排序切四刀，五数画箱图；中线偏左右偏。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.3 百分位数 Percentile、四分位数 Quartile 与 IQR|2.3 四分位数与 IQR]]：旧笔记的 $Q_1=P_{25}$ 关系可直接对照。
> - [[02-第二章-描述性统计（PDF精讲）#2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）|2.10 箱线图]]：五数概括的画法在后面展开。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w132|Quartile]] · [[98-必备单词总表#^w038|Deciles]] · [[98-必备单词总表#^w059|Five-Number Summary]] · [[98-必备单词总表#^w096|minimum]] · [[98-必备单词总表#^w085|maximum]] · [[98-必备单词总表#^w154|spread]]




#### 本节原文翻译（P55–P59）

**EDA 与五数概括（P57–P59）**

- $Q_1$: 25%, $Q_2$: 50%, $Q_3$: 75%。
- Steps: 1. Arrange the data 排序；2. Find the median of the data: $Q_2$ 求整体中位数；3. Find the median of data below $Q_2$ → $Q_1$；4. Find the median of data above $Q_2$ → $Q_3$。
- Deciles 十分位数把数据分 10 份（本章节标题提及）。
- Example 21（P56）：15,13,6,5,12,50,22,18 排序 5,6,12,13,15,18,22,50 → $Q_1=(6+12)/2=9$，$Q_2=(13+15)/2=14$，$Q_3=(18+22)/2=20$。
- Data are presented graphically using box plot — 用箱线图展示数据。
- Purpose EDA: examine data to find out centre and spread — 探索数据，看中心与离散。
- Five-Number Summary: 1. minimum 最小值；2. $Q_1$；3. median $Q_2$；4. $Q_3$；5. maximum 最大值。
- Example 22（P58）：比较 real cheese 与 cheese substitute 的钠含量分布。
- 从箱线图看形状（P59）：median 在箱子中间 → approximately symmetric 近似对称；median 偏左 → positive skewed 右偏；median 偏右 → negative skewed 左偏；右胡须长 → 右偏；左胡须长 → 左偏。

### 2.6 偏态与峰度：Skewness / Kurtosis（P62–P68）

#### 2.6.1 Skewness 偏度

##### 定义：正态/对称分布偏度为 0。

**For normal distribution (symmetric): skewness = 0 — 正态/对称分布偏度为 0**。

##### 定义：对称数据偏度接近 0。

**Any symmetric data should have skewness value near zero; mean, median and mode fall at the same point — 对称数据偏度接近 0，三个集中趋势指标重合**。

##### 定义：难题考试大家都考差。

**Skewness > 0: distribution asymmetrical and points in the positive direction — 右偏（正偏）**。Example: test scores where almost everyone did poorly — 难题考试大家都考差。关系：mode < median < mean。

**偏度看尾巴方向**：对称分布 skewness=0，此时均值、中位数、众数三点重合。Skewness>0 是右偏，尾巴拖向大值方向，难题考试大家都考差就是典型，此时 mode<median<mean；Skewness<0 是左偏，简单考试大家都考好，此时 mode>median>mean。规律是**均值永远被尾巴拽着走**，中位数只看位置、不受极端值影响，所以右偏数据用 median 更代表普通人（如收入分布）。

##### 定义：简单考试大家都考好。

**Skewness < 0: points in the negative direction — 左偏（负偏）**。Example: easy exam where almost everyone did good — 简单考试大家都考好。关系：mode > median > mean。

![[attachments/Ch2-P62-Skewness-0.png]]
（PDF P62 原生页面：对称分布）

> [!example] 🖼️ 图讲解
> **图里是什么**：对称分布图，标注 skewness=0，mean、median、mode 三点重合。
> **怎么理解**：对称是判断偏度的基准。偏度接近 0 且三个集中趋势指标重合，说明数据左右均衡；此时用均值代表典型水平最合适。



![[attachments/Ch2-P63-Positive-Skew.png]]
（PDF P63 原生页面：正偏/右偏）

> [!example] 🖼️ 图讲解
> **图里是什么**：正偏/右偏分布图，尾巴拖向右侧，标注 mode < median < mean，配"难题考试大家考差"例子。
> **怎么理解**：少数高分把尾巴拉向右，均值被拉得最高，众数还在低分处。收入分布也是右偏——富豪拉高均值，中位数才代表普通人。



![[attachments/Ch2-P64-Negative-Skew.png]]
（PDF P64 原生页面：负偏/左偏）

> [!example] 🖼️ 图讲解
> **图里是什么**：负偏/左偏分布图，尾巴拖向左侧，标注 mode > median > mean，配"简单考试大家考好"例子。
> **怎么理解**：少数低分把尾巴拉向左，均值被拉低。和右偏图对着看，记住规律：**均值永远被尾巴拽着走**。

#### 2.6.2 Kurtosis 峰度（P67）

##### 定义：峰度衡量分布的尾部厚度/尖峭程度。

**Kurtosis measures the 'tailedness' or peakedness of a data distribution — 峰度衡量分布的尾部厚度/尖峭程度**。

##### 定义：正态分布。

**Mesokurtic (kurtosis ≈ 3): Normal distribution — 常峰态，正态分布**。

**峰度看尾巴厚度**：Kurtosis measures the 'tailedness' or peakedness，参照值是正态分布的 3。Mesokurtic≈3 是常峰态；Leptokurtic>3 尖峰厚尾、异常值更多；Platykurtic<3 平峰薄尾、异常值更少。注意峰度看的是**尾部**不是峰顶位置，金融里的"厚尾风险"就是这页的应用。

##### 定义：异常值更多。

**Leptokurtic (kurtosis > 3): Heavy tails, more outliers — 尖峰厚尾，异常值更多**。

##### 定义：异常值更少。

**Platykurtic (kurtosis < 3): Light tails, fewer outliers — 平峰薄尾，异常值更少**。

![[attachments/Ch2-P67-Kurtosis.png]]
（PDF P67 原生页面：峰度三种类型）

> [!example] 🖼️ 图讲解
> **图里是什么**：峰度三种类型对照图——Mesokurtic≈3、Leptokurtic>3、Platykurtic<3。
> **怎么理解**：峰度看的是**尾部厚度**而不是峰顶位置。尖峰厚尾（>3）异常值更多，平峰薄尾（<3）异常值更少，3 是正态参照值。金融里的"厚尾风险"就是这页的应用。

**考点提醒**：**右偏是尾巴在右，均值被拉向右**，所以 mode < median < mean；别把方向记反。**峰度看尾部，不是看峰值位置**；kurtosis = 3 是正态参照值。偏度看"尾巴拖哪边"，峰度看"尾巴厚不厚"。记忆口诀：右偏均值高，左偏均值低；峰度三为界，厚尾尖峰起。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.6 偏态与异常值的影响 Skewness & the Effect of Outliers|2.6 偏态与异常值的影响]]：旧笔记强调"中位数更稳健"，本节补上 PPT 的偏度/峰度定义。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w078|Leptokurtic]] · [[98-必备单词总表#^w093|Mesokurtic]] · [[98-必备单词总表#^w122|Platykurtic]] · [[98-必备单词总表#^w166|tailedness]] · [[98-必备单词总表#^w065|Heavy tails]] · [[98-必备单词总表#^w080|Light tails]] · [[98-必备单词总表#^w109|Normal distribution]]




#### 本节原文翻译（P62–P68）

**Skewness 偏度**

- For normal distribution (symmetric): skewness = 0 — 正态/对称分布偏度为 0。
- Any symmetric data should have skewness value near zero; mean, median and mode fall at the same point — 对称数据偏度接近 0，三个集中趋势指标重合。
- Skewness > 0: distribution asymmetrical and points in the positive direction — 右偏（正偏）。Example: test scores where almost everyone did poorly — 难题考试大家都考差。关系：mode < median < mean。
- Skewness < 0: points in the negative direction — 左偏（负偏）。Example: easy exam where almost everyone did good — 简单考试大家都考好。关系：mode > median > mean。

**Kurtosis 峰度（P67）**

- Kurtosis measures the 'tailedness' or peakedness of a data distribution — 峰度衡量分布的**尾部厚度/尖峭程度**。
- Mesokurtic (kurtosis ≈ 3): Normal distribution — 常峰态，正态分布。
- Leptokurtic (kurtosis > 3): Heavy tails, more outliers — 尖峰厚尾，异常值更多。
- Platykurtic (kurtosis < 3): Light tails, fewer outliers — 平峰薄尾，异常值更少。

### 2.7 分类数据可视化：频数分布 / 饼图 / 条形图 / 分段条形图（P69–P80）

#### 2.7.1 Pie charts 饼图（P73）

##### 定义：非数值数据。

**Categorical: any non-numerical data — nominal and ordinal data — 类别数据：非数值数据（名义、顺序）**。

##### 定义：用频数分布。

**Use frequency distributions, Bar charts, Pie charts — 用频数分布、条形图、饼图**。

**选图先分类型**：Categorical（名义+顺序）用频数分布、条形图、饼图；Numeric（比例+区间）用点图、茎叶图、频数分布、直方图。这张对照表是作业 Q1(b)"推荐图形"的答案来源，选错图类型比画得不好看严重得多。

##### 定义：可用数字列出。

**Numeric: anything that can be measured and listed by number — ratio & interval — 数值数据：可测量、可用数字列出（比例、区间）**。

##### 定义：频数分布。

**Use dotplots, stem and leaf, frequency distributions, histogram — 用点图、茎叶图、频数分布、直方图**。

##### 定义：类别不能太多。

**Used when there are not too many categories — 类别不能太多**。

##### 定义：经验法则。

**Rule of thumb: 8 or fewer — 经验法则：8 类或更少**。

##### 定义：每片由相对频数决定。

**Each slice determined by relative frequency — 每片由相对频数决定**。

##### 定义：相对频数 × 360。

**Degrees in slice = relative frequency × 360 — 角度 = 相对频数 × 360°**。

![[attachments/Ch2-P73-Pie-Chart.png]]
（PDF P73 原生页面：饼图规则）

> [!example] 🖼️ 图讲解
> **图里是什么**：饼图规则页——类别不超过 8 个、每片由相对频数决定、角度=相对频数×360°。
> **怎么理解**：8 类是经验法则 Rule of thumb，不是硬规定，但超过 8 类饼图就难读。所有片的角度加起来正好 360°，可以用这条自检。

**饼图与条形图的规矩**：饼图类别最好 8 类或更少（Rule of thumb），角度=相对频数×360°；条形图画类别频数，柱子**不相连**因为类别彼此独立，横轴类别、纵轴频数，两轴都要标标签。柱子有空隙是条形图、相邻是直方图，这是最直观的区别。

#### 2.7.2 Bar chart 条形图（P74）

##### 定义：画类别数据的频数。

**Graphs the frequency of categorical data — 画类别数据的频数**。

##### 定义：类别彼此独立。

**Bars DO NOT touch since the data has unique characteristics — 柱子不相连（类别彼此独立）**。

##### 定义：两轴都必须标标签。

**Categories on x-axis; frequencies on y-axis; both axes MUST be labelled — 横轴类别、纵轴频数，两轴都必须标标签**。

![[attachments/Ch2-P74-Bar-Chart.png]]
（PDF P74 原生页面：条形图规则）

> [!example] 🖼️ 图讲解
> **图里是什么**：条形图规则页——画类别频数、柱子不相连、横轴类别纵轴频数、两轴必须标标签。
> **怎么理解**：**柱子不相连**是因为类别彼此独立，这与直方图柱子相邻（数值连续）形成鲜明对比。两轴标签是课件明文要求，漏了扣分。

#### 2.7.3 Segment bar chart 分段条形图（P75）

##### 定义：条形图+饼图的组合。

**A combination of bar graph and pie chart — 条形图+饼图的组合**。

##### 定义：按颜色分段。

**Bars same length but broken into color-coded segments — 柱子等长，按颜色分段**。

##### 定义：可比较两组。

**Can be used for individual data sets or comparing two sets — 可比较两组**。

#### 2.7.4 Comparative bar chart 比较条形图（P78–P79）

##### 定义：按性别等分组编码。

**A bar chart coded by some type of block: gender, distance, etc — 按性别等分组编码**。

##### 定义：比较多个数据集。

**Used for comparing two or more data sets — 比较多个数据集**。

Example 23（P79）：Student loans / Parents / Scholarships 的 Female/Male 频数与相对频数。

#### 2.7.5 Frequency distribution 频数分布（P80）

##### 定义：列出所有类别及计数。

**Displays all categories and a tally for each — 列出所有类别及计数**。

##### 定义：频数 ÷ 总数。

**Relative frequency = frequency / number of observations — 相对频数 = 频数 ÷ 总数**。

![[attachments/Ch2-P80-Frequency-Distribution.png]]
（PDF P80 原生页面：频数分布与相对频数）

> [!example] 🖼️ 图讲解
> **图里是什么**：频数分布表，列出各类别及 tally 计数，旁边给出相对频数=频数/观测总数。
> **怎么理解**：频数回答"多少个"，相对频数回答"占多少比例"。转成百分比后，样本量不同的两组数据也能直接比较构成。

**分段与比较条形图**：分段条形图是条形图+饼图的组合，柱子等长按颜色分段表示构成，可比较两组；比较条形图按性别等分组编码并排柱子，例 23 用 Student loans / Parents / Scholarships 的 Female/Male 频数。相对频数=频数÷总数，转成百分比便于跨样本比较。

**考点提醒**：**条形图柱子之间有空隙，直方图没有**：条形图用于类别，直方图用于数值。**饼图类别超过 8 个就不好读**，改用条形图。类别数据数"多少个"，画条形图/饼图；数值数据看"分布"，画直方图/茎叶图。记忆口诀：类别条形饼，数值点茎直；饼图不过八，两轴要标清。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#1.5 什么数据配什么图和统计量 Choosing the Right Graph / Statistic|1.5 什么数据配什么图]]：旧笔记的"工具选择表"与本节一致。
> - [[01-第一章-数据分析导论（PDF精讲）#1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）|第一章 1.5 数据类型]]：先分清类型才能选图。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w061|Frequency distribution]] · [[98-必备单词总表#^w121|Pie charts]] · [[98-必备单词总表#^w006|Bar chart]] · [[98-必备单词总表#^w024|Comparative bar chart]] · [[98-必备单词总表#^w139|relative frequency]]




#### 本节原文翻译（P69–P80）

**Pie charts 饼图（P73）**

- Categorical: any non-numerical data — nominal and ordinal data — 类别数据：非数值数据（名义、顺序）。
  - Use frequency distributions, Bar charts, Pie charts — 用频数分布、条形图、饼图。
- Numeric: anything that can be measured and listed by number — ratio & interval — 数值数据：可测量、可用数字列出（比例、区间）。
  - Use dotplots, stem and leaf, frequency distributions, histogram — 用点图、茎叶图、频数分布、直方图。
- Used when there are not too many categories — 类别不能太多。
- Rule of thumb: 8 or fewer — 经验法则：**8 类或更少**。
- Each slice determined by relative frequency — 每片由相对频数决定。
- Degrees in slice = relative frequency × 360 — 角度 = 相对频数 × 360°。

**Bar chart 条形图（P74）**

- Graphs the frequency of categorical data — 画类别数据的频数。
- Bars DO NOT touch since the data has unique characteristics — 柱子**不相连**（类别彼此独立）。
- Categories on x-axis; frequencies on y-axis; both axes MUST be labelled — 横轴类别、纵轴频数，两轴都必须标标签。

**Segment bar chart 分段条形图（P75）**

- A combination of bar graph and pie chart — 条形图+饼图的组合。
- Bars same length but broken into color-coded segments — 柱子等长，按颜色分段。
- Can be used for individual data sets or comparing two sets — 可比较两组。

**Comparative bar chart 比较条形图（P78–P79）**

- A bar chart coded by some type of block: gender, distance, etc — 按性别等分组编码。
- Used for comparing two or more data sets — 比较多个数据集。
- Example 23（P79）：Student loans / Parents / Scholarships 的 Female/Male 频数与相对频数。

**Frequency distribution 频数分布（P80）**

- Displays all categories and a tally for each — 列出所有类别及计数。
- Relative frequency = frequency / number of observations — 相对频数 = 频数 ÷ 总数。

### 2.8 数值数据可视化：点图 / 茎叶图 / 直方图（P81–P93）

#### 2.8.1 Dotplots 点图（P82）

##### 定义：适合数据量小。

**Simple way to represent small amount of data — 适合数据量小**。

**直方图的组数与组距**：组数 5–20，<100 观测用 5–9 组，100–500 用 8–17 组，>500 用 15–20 组。组距推荐奇数间距；Sturgis 规则 i=1+3.322 log n；试错法 h=R/i。例 24 钢轴重量极差仅 0.044 kg，组距要相应取小。**不等距组必须画密度图**，density=relative frequency/class width，否则宽柱子会造成视觉误导。

##### 定义：每个数据一个点。

**Each piece of data has its own dot — 每个数据一个点**。

##### 定义：点垂直堆在 x 轴对应位置。

**Dots vertically above the position on the x-axis — 点垂直堆在 x 轴对应位置**。

##### 定义：有时会丢掉精确值。

**Depending on the data set, we may lose the exact value — 有时会丢掉精确值**。

![[attachments/Ch2-P82-Dotplot.png]]
（PDF P82 原生页面：点图）

> [!example] 🖼️ 图讲解
> **图里是什么**：点图示例，每个数据画一个点，垂直堆在 x 轴对应位置。
> **怎么理解**：点图适合小数据量，哪里点堆得高哪里数据密集。缺点是点重叠时看不出精确值——这页自己写着 "we may lose the exact value"。

#### 2.8.2 Stem-and-leaf 茎叶图（P83–P86）

##### 定义：紧凑地概括单变量数值数据。

**Effective and compact way to summarize univariate numerical data — 紧凑地概括单变量数值数据**。

##### 定义：拆成。

**Each number broken into stem (beginning digits) and leaf (final digit) — 拆成"茎"（高位）与"叶"（末位）**。

##### 定义：适合小到中等数据量。

**Works for small to moderate set of data — 适合小到中等数据量**。

##### 定义：双茎叶图可比较两组。

**Stems go in a vertical column; comparative/double stem plot shows multiple data sets — 茎竖排**；双茎叶图可比较两组。

##### 定义：数据多可把茎拆成 low/high。

**How to construct（P84）：选前导数字做茎 → 列出所有茎 → 把每个观测的叶写在对应茎旁 → 标注单位 → 数据多可把茎拆成 low/high（0–4 与 5–9）**。

Example（P85）：109 96 94 95 93 93 89 84 80 78 73 70 55 41 40 → 茎为十位、叶为个位。

**小数据的点图与茎叶图**：点图每个数据一个点，垂直堆在 x 轴对应位置，适合小数据量，但点重叠时会丢掉精确值。茎叶图把每个数拆成 stem（前导数字）和 leaf（末位），紧凑地**保留全部原始值**——这是它相对直方图的最大优势。构造五步：选茎 → 列所有茎 → 写叶 → 标单位 → 数据多拆 low(0–4)/high(5–9)。

##### 定义：茎叶图保留原值。

**Histogram vs stem-and-leaf（P86）：数据 12,13,21,27,33,34,35,37,40,40,41**；频数 10–19:2、20–29:2、30–39:4、40–49:3——茎叶图保留原值，直方图打包成组。

![[attachments/Ch2-P83-Stem-Leaf.png]]
（PDF P83 原生页面：茎叶图定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：茎叶图定义与构造步骤——拆 stem（前导数字）和 leaf（末位），竖排列茎，数据多拆 low/high。
> **怎么理解**：茎叶图最大的优点是**保留每个原始值**。例：109 以 10 为茎、9 为叶，读图时能还原出 109。数据多时把茎拆成 0–4 与 5–9 两行避免拥挤。

**茎叶图 vs 直方图**：同一组 11 个数，茎叶图保留每个原值，直方图打包成组（10–19:2 等）。数据小优先茎叶图，试卷 Q3(a) 要求手绘。

#### 2.8.3 Histogram 直方图（P88–P93）

##### 定义：收集数据。

**Collect data and construct a tally sheet — 收集数据、做计数表**。

##### 定义：用 15。

**Number of cells 5–20**；<100 obs 用 5–9 组；100–500 用 8–17 组；>500 用 15–20 组。

##### 定义：最大值减最小值。

**Determine the range: $R=X_h-X_l$**。 — 求极差：最大值减最小值。

##### 定义：推荐奇数间距。

**Determine cell interval — 组距**；odd interval recommended — 推荐奇数间距；Sturgis' rule: $i=1+3.322\log n$；trial and error $h=R/i$。

Example 24（P90–P91）：钢轴重量 kg 数据，最大 2.575、最小 2.531，画直方图。

##### 定义：可看出对称。

**Shape of histograms（P93）：可看出对称、右偏、左偏等形状**。

![[attachments/Ch2-P88-Histogram-Steps.png]]
（PDF P88 原生页面：直方图构造步骤）

> [!example] 🖼️ 图讲解
> **图里是什么**：直方图构造步骤——收集数据做计数表、定组数（5–20）、求极差、定组距。
> **怎么理解**：组数按样本量选：<100 用 5–9 组，100–500 用 8–17 组，>500 用 15–20 组。这是手绘题的标准流程，按步骤走不会漏。



![[attachments/Ch2-P89-Sturgis.png]]
（PDF P89 原生页面：Sturgis 规则）

> [!example] 🖼️ 图讲解
> **图里是什么**：Sturgis 规则 i=1+3.322 log n，以及试错法 h=R/i，推荐用奇数间距。
> **怎么理解**：Sturgis 给出组数的经验起点，不是硬规定；试错法用极差除以组数得组距，取整时推荐奇数以便阅读。考试按课件公式算即可。



![[attachments/Ch2-P91-Histogram-Example.png]]
（PDF P91 原生页面：钢轴重量直方图）

> [!example] 🖼️ 图讲解
> **图里是什么**：钢轴重量直方图例子，数据最大 2.575、最小 2.531 kg。
> **怎么理解**：极差只有 0.044 kg，组距要相应取小（如 0.01）。画完看形状能判断对称、右偏还是左偏——这是直方图的最终目的。



![[attachments/Ch2-P61-Density-Graph.png]]
（PDF P61 原生页面：密度图——不等距组要用 density = relative frequency / class width）

> [!example] 🖼️ 图讲解
> **图里是什么**：密度图，标注 density = relative frequency / class width。
> **怎么理解**：这组图组距不等，如果直接画频数，宽柱子会显得"更多"。用密度（相对频数÷组距）作纵轴才能让面积代表比例，避免视觉误导。这个知识点藏在 2.8 节里，容易被忽略。

**考点提醒**：**茎叶图保留每个原始值，直方图不保留**；数据量小优先茎叶图。**直方图的柱子相邻（数值连续），条形图有空隙（类别独立）**。不等距组必须画 **density graph**，否则视觉误导。点图一个点一个人，茎叶图把数拆成十位个位排开，直方图把数装进箱子数个数。记忆口诀：小数据点茎叶，大数据直方图；组数五到二十。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.5 三种常用图形 Common Graphs|2.5 三种常用图形]]：旧笔记讲了茎叶图、频数多边形、箱线图，本节补 PPT 原图与构造步骤。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 3（10 分）|试卷 Q3]]：手绘茎叶图真题。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w045|Dotplots]] · [[98-必备单词总表#^w159|Stem-and-leaf]] · [[98-必备单词总表#^w066|Histogram]] · [[98-必备单词总表#^w039|density]]




#### 本节原文翻译（P81–P93）

**Dotplots 点图（P82）**

- Simple way to represent small amount of data — 适合数据量小。
- Each piece of data has its own dot — 每个数据一个点。
- Dots vertically above the position on the x-axis — 点垂直堆在 x 轴对应位置。
- Depending on the data set, we may lose the exact value — 有时会丢掉精确值。

**Stem-and-leaf 茎叶图（P83–P86）**

- Effective and compact way to summarize univariate numerical data — 紧凑地概括单变量数值数据。
- Each number broken into stem (beginning digits) and leaf (final digit) — 拆成"茎"（高位）与"叶"（末位）。
- Works for small to moderate set of data — 适合小到中等数据量。
- Stems go in a vertical column; comparative/double stem plot shows multiple data sets — 茎竖排；双茎叶图可比较两组。
- How to construct（P84）：选前导数字做茎 → 列出所有茎 → 把每个观测的叶写在对应茎旁 → 标注单位 → 数据多可把茎拆成 low/high（0–4 与 5–9）。
- Example（P85）：109 96 94 95 93 93 89 84 80 78 73 70 55 41 40 → 茎为十位、叶为个位。
- Histogram vs stem-and-leaf（P86）：数据 12,13,21,27,33,34,35,37,40,40,41；频数 10–19:2、20–29:2、30–39:4、40–49:3——茎叶图保留原值，直方图打包成组。

**Histogram 直方图（P88–P93）**

- Collect data and construct a tally sheet — 收集数据、做计数表。
- Number of cells 5–20；<100 obs 用 5–9 组；100–500 用 8–17 组；>500 用 15–20 组。
- Determine the range: $R=X_h-X_l$。 — 求极差：最大值减最小值。
- Determine cell interval — 组距；odd interval recommended — 推荐奇数间距；Sturgis' rule: $i=1+3.322\log n$；trial and error $h=R/i$。
- Example 24（P90–P91）：钢轴重量 kg 数据，最大 2.575、最小 2.531，画直方图。
- Shape of histograms（P93）：可看出对称、右偏、左偏等形状。

### 2.9 双变量可视化：散点图与相关（P94–P97）

#### 2.9.1 总览

##### 定义：每个样本带两个数值。

**Bivariate data: data that has two values associated with it — 双变量数据：每个样本带两个数值**。

**散点图看双变量关系**：Bivariate data 每个样本带两个数值 (x,y)，画在直角坐标系就是散点图，横轴通常放自变量 x、纵轴放因变量 y，两轴都要有标签和刻度。Correlation 在这里指数据呈现的**模式**，不是严格的相关系数。

**三种相关形态**：强正相关点从左下往右上走（x 增 y 增），强负相关从左上往右下走（x 增 y 减），无相关是一团乱麻。但"无相关"只说明没有线性关系，可能藏着曲线关系。

**相关 ≠ 因果**：散点图只能说明"一起变"，不能证明谁导致谁，可能存在第三变量同时影响两者。学习时长 vs 分数是经典正相关例子，但仍不能说"多学 1 小时必然多 5 分"。这一节是后面 EDA 检查线性性的图形基础。

##### 定义：画在直角坐标系。

**Scatter plot: plotting the (x,y) on the Cartesian coordinate system — 散点图：把 $(x,y)$ 画在直角坐标系**。

##### 定义：数据呈现的模式。

**Correlation: observed pattern to the data — 相关：数据呈现的模式**。

##### 定义：增 y 减。

**Strong Negative Correlation: as x increases, y decreases — 强负相关：x 增 y 减**。

##### 定义：增 y 增。

**Strong Positive Correlation: as x increases, y increases — 强正相关：x 增 y 增**。

##### 定义：看不出关系。

**No Correlation: x and y do not appear to be related — 无相关：看不出关系**。

##### 定义：两轴都要有标签与数值刻度。

**Both axis should have a label and a numeric scale — 两轴都要有标签与数值刻度**。

![[attachments/Ch2-P95-Scatterplot-Terms.png]]
（PDF P95 原生页面：散点图术语）

> [!example] 🖼️ 图讲解
> **图里是什么**：散点图术语页，定义 bivariate data、scatter plot、correlation，强调两轴都要有标签和刻度。
> **怎么理解**：每个样本是一对 (x,y)，画在坐标系里。横轴通常放自变量 x，纵轴放因变量 y。名称写全、刻度标清是基本得分点。



![[attachments/Ch2-P96-Correlation-Types.png]]
（PDF P96 原生页面：三种相关形态）

> [!example] 🖼️ 图讲解
> **图里是什么**：三种相关形态对照——强正相关（右上）、强负相关（右下）、无相关（乱麻）。
> **怎么理解**：看点的整体走向：左下→右上为正，左上→右下为负，一团乱麻为无。但"无相关"只说明没有线性关系，可能还有曲线关系；而且相关≠因果。

**考点提醒**：**相关 ≠ 因果**：散点图只能看"一起变"，不能证明谁导致谁。**无相关是"看不出线性关系"**，可能还有曲线关系。散点图就是把每个样本的两个数点在坐标纸上，看点是往上走、往下走还是一团乱麻。记忆口诀：右上正、右下负、乱麻无；两轴标签刻度不能无。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.8 两个变量的关系：散点图、相关与回归 Scatter Plots, Correlation & Regression|2.8 散点图、相关与回归]]：旧笔记把散点图/相关/回归串成一条线，本节是 PPT 原始定义。
> - [[01-第一章-数据分析导论（PDF精讲）#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）|第一章 1.7 双变量]]：先有 bivariate 概念，才有这里的散点图。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w146|Scatter plot]] · [[98-必备单词总表#^w105|No Correlation]] · [[98-必备单词总表#^w160|Strong Negative Correlation]] · [[98-必备单词总表#^w161|Strong Positive Correlation]]




#### 本节原文翻译（P94–P97）

**总览**

- Bivariate data: data that has two values associated with it — 双变量数据：每个样本带两个数值。
- Scatter plot: plotting the (x,y) on the Cartesian coordinate system — 散点图：把 $(x,y)$ 画在直角坐标系。
- Correlation: observed pattern to the data — 相关：数据呈现的模式。
- Strong Negative Correlation: as x increases, y decreases — 强负相关：x 增 y 减。
- Strong Positive Correlation: as x increases, y increases — 强正相关：x 增 y 增。
- No Correlation: x and y do not appear to be related — 无相关：看不出关系。
- Both axis should have a label and a numeric scale — 两轴都要有标签与数值刻度。

### 2.10 箱线图：骨架箱线图、修正箱线图与异常值（P98–P105）

#### 2.10.1 Boxplots 箱线图（P98–P99）

##### 定义：箱线图展示五数概括。

**Box plots graphically display five key statistics: Minimum, First quartile, Median, Third quartile, Maximum — 箱线图展示五数概括**。

**箱线图展示五数概括**：一张图同时给出 min、Q1、median、Q3、max，比直方图更适合比较多个组，也能看出分布形状和异常值。比较时要三个维度一起说——中心（中线位置）、离散（箱宽/IQR）、偏态（箱子对称性、胡须长度）。课件例子 b 组"higher, more spread out, positive skew"就是三点全占。

##### 定义：看分布形状与异常值很方便。

**Very useful in identifying the shape of a distribution and outliers — 看分布形状与异常值很方便**。

##### 定义：并排比较多个组。

**Compare data from two or more groups by viewing box plots side by side — 并排比较多个组**。

##### 定义：上胡须比下胡须长说明右偏。

**The data from b are higher, more spread out, and have a positive skew — 课件例子：b 组更高、更散、右偏**；上胡须比下胡须长说明右偏。

![[attachments/Ch2-P98-Boxplot-Five-Stats.png]]
（PDF P98 原生页面：箱线图五数概括）

> [!example] 🖼️ 图讲解
> **图里是什么**：箱线图展示五数概括，并排比较两组数据的示例（b 组更高、更散、右偏）。
> **怎么理解**：比较箱线图要三个维度一起说——中心（中线位置）、离散（箱宽/IQR）、偏态（箱子对称性和胡须长度）。课件例子 b 组三点全占。

#### 2.10.2 Construction of a skeletal boxplot 骨架箱线图（P101–P102）

##### 定义：画刻度。

**Draw a measurement scale — 画刻度**。

**骨架箱线图画法**：画刻度 → 从 Q1 到 Q3 画箱 → 箱内画中位数线 → 胡须伸到 min/max。箱宽=IQR=Q3−Q1，代表中间 50% 数据的跨度。例 25 五数 min 45、Q1 62、median 71、Q3 76、max 100。

##### 定义：箱子从。

**Box from lower quartile to upper quartile — 箱子从 $Q_1$ 到 $Q_3$**。

##### 定义：箱宽。

**Box width = IQR = upper quartile − lower quartile — 箱宽 = IQR**。

##### 定义：箱内中线是中位数。

**Line inside box at median — 箱内中线是中位数**。

##### 定义：胡须伸到最小/最大值。

**Whiskers extend to smallest and largest observations — 胡须伸到最小/最大值**。

Example 25（P102）：min 45, $Q_1$ 62, median 71, $Q_3$ 76, max 100。 — 五数概括分别为最小值 45、下四分位 62、中位数 71、上四分位 76、最大值 100。

![[attachments/Ch2-P101-Skeletal-Boxplot.png]]
（PDF P101 原生页面：骨架箱线图构造）

> [!example] 🖼️ 图讲解
> **图里是什么**：骨架箱线图构造步骤，配例 25 的五数 min 45、Q1 62、median 71、Q3 76、max 100。
> **怎么理解**：画刻度 → 从 Q1 到 Q3 画箱 → 箱内画中位数线 → 胡须伸到 min/max。箱宽 IQR=76−62=14。骨架版胡须一直画到极值，这是它与修正版的关键区别。

#### 2.10.3 Modified boxplot 与异常值（P103–P105）

##### 定义：离最近四分位超过 1。

**An observation is an outlier if it is more than 1.5(IQR) away from the nearest quartile — 离最近四分位超过 1.5×IQR 就是轻度异常值**。

##### 定义：超过 3×IQR 是极端异常值。

**An outlier is extreme if more than 3(IQR) from the nearest end of the box, mild otherwise — 超过 3×IQR 是极端异常值，否则轻度**。

**修正箱线图与异常值**：离最近四分位超过 1.5×IQR 是轻度异常值（实心点 ●），超过 3×IQR 是极端异常值（空心点 ○ 或星号 *）。胡须只画到**非异常值**的最远点。骨架版胡须一直画到 min/max，修正版把异常值单独戳出来——试卷 Q3 要画的是修正版。

##### 定义：极端空心点/星号。

**Mild outliers: solid circles ●**；extreme outliers: open circles ○ or asterisk * — 轻度实心点、极端空心点/星号。

##### 定义：胡须只画到非异常值的最远点。

**Whiskers extend to the most extreme observations that are not outliers — 胡须只画到非异常值的最远点**。

##### 定义：画胡须到非异常值。

**Construction（P104）：画刻度 → 画箱 → 画中位数线 → 找异常值 → 画胡须到非异常值 → 单独标异常点**。

Example 26（P105）：19 个数据，画修正箱线图。

![[attachments/Ch2-P103-Outlier-Rule.png]]
（PDF P103 原生页面：1.5×IQR / 3×IQR 异常值规则）

> [!example] 🖼️ 图讲解
> **图里是什么**：异常值规则图——超过 1.5×IQR 是轻度异常值（实心点），超过 3×IQR 是极端异常值（空心点/星号）。
> **怎么理解**：两个门槛都要记。轻度画实心 ●、极端画空心 ○ 或 *，胡须只画到非异常值的最远点。试卷 Q3 画图题按这套符号判分。



![[attachments/Ch2-P105-Modified-Boxplot-Example.png]]
（PDF P105 原生页面：修正箱线图例子）

> [!example] 🖼️ 图讲解
> **图里是什么**：例 26 的 19 个数据画修正箱线图，异常点单独标出，胡须不到异常值。
> **怎么理解**：对照上页骨架箱线图看：修正版把围栏外的点单独戳出来，胡须止于围栏内最远点。这样异常值不会被胡须"藏"进主体分布里。

**考点提醒**：**修正箱线图 vs 骨架箱线图**：修正版把异常值单独画点，胡须不到异常值；骨架版胡须一直画到 min/max。**1.5×IQR 是轻度门槛，3×IQR 才是极端门槛**；别只记一个 1.5。箱子装中间 50%，胡须伸到还没出格的点，出格的单独戳个点。记忆口诀：箱宽 IQR，胡须到非异；一点五轻度，三倍极端。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.4 异常值怎么找？——1.5×IQR 围栏法 The 1.5×IQR Rule|2.4 1.5×IQR 围栏法]]：旧笔记给了三道真题结论，本节给 PPT 原始规则。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 3（10 分）|试卷 Q3]]：手绘修正箱线图真题。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w017|Boxplot]] · [[98-必备单词总表#^w150|skeletal boxplot]] · [[98-必备单词总表#^w100|Modified boxplot]] · [[98-必备单词总表#^w176|whiskers]] · [[98-必备单词总表#^w095|Mild outliers]] · [[98-必备单词总表#^w058|First quartile]] · [[98-必备单词总表#^w167|Third quartile]]




#### 本节原文翻译（P98–P105）

**Boxplots 箱线图（P98–P99）**

- Box plots graphically display five key statistics: Minimum, First quartile, Median, Third quartile, Maximum — 箱线图展示五数概括。
- Very useful in identifying the shape of a distribution and outliers — 看分布形状与异常值很方便。
- Compare data from two or more groups by viewing box plots side by side — 并排比较多个组。
- The data from b are higher, more spread out, and have a positive skew — 课件例子：b 组更高、更散、右偏；上胡须比下胡须长说明右偏。

**Construction of a skeletal boxplot 骨架箱线图（P101–P102）**

- Draw a measurement scale — 画刻度。
- Box from lower quartile to upper quartile — 箱子从 $Q_1$ 到 $Q_3$。
- Box width = IQR = upper quartile − lower quartile — 箱宽 = IQR。
- Line inside box at median — 箱内中线是中位数。
- Whiskers extend to smallest and largest observations — 胡须伸到最小/最大值。
- Example 25（P102）：min 45, $Q_1$ 62, median 71, $Q_3$ 76, max 100。 — 五数概括分别为最小值 45、下四分位 62、中位数 71、上四分位 76、最大值 100。

**Modified boxplot 与异常值（P103–P105）**

- An observation is an outlier if it is more than 1.5(IQR) away from the nearest quartile — 离最近四分位超过 1.5×IQR 就是**轻度异常值**。
- An outlier is extreme if more than 3(IQR) from the nearest end of the box, mild otherwise — 超过 3×IQR 是**极端异常值**，否则轻度。
- Mild outliers: solid circles ●；extreme outliers: open circles ○ or asterisk * — 轻度实心点、极端空心点/星号。
- Whiskers extend to the most extreme observations that are not outliers — 胡须只画到非异常值的最远点。
- Construction（P104）：画刻度 → 画箱 → 画中位数线 → 找异常值 → 画胡须到非异常值 → 单独标异常点。
- Example 26（P105）：19 个数据，画修正箱线图。

### 2.11 读图陷阱：误导性图形（P106–P109）

#### 2.11.1 总览

##### 定义：解读统计图表时要警惕什么。

**What should we look for when interpreting the results of statistical analyses? — 解读统计图表时要警惕什么**？

##### 定义：仔细看已发表的图。

**Looking closely at published graphs — 仔细看已发表的图**。

##### 定义：看起来热狗卖得最多。

**It looks like more hotdogs are being sold because the hotdogs are the largest item — 看起来热狗卖得最多，因为它画得最大**。

**已发表的图也会误导**：Looking closely at published graphs——读图要带怀疑，先看坐标轴再看结论。热狗例子里"看起来热狗卖得最多"只是因为它画得最大，那是图形尺寸不是数据。

##### 定义：纵轴没有从 0 开始。

**The vertical scale does not start at zero — 纵轴没有从 0 开始**。

##### 定义：却画得比 540 还高。

**The last bar is 521 but is higher than 540 — 最后一根柱标 521，却画得比 540 还高**。

**纵轴与刻度的陷阱**：纵轴不从零开始会夸大差异，1% 的差距能画成翻倍；标 521 的柱子画得比 540 还高，说明刻度不均匀或作图错误。视觉与数字矛盾时以数字为准。

##### 定义：代表不同量。

**Double vertical scale — 双重纵轴**；The buckets represent different amounts — 两组"桶"代表不同量。

![[attachments/Ch2-P107-Misleading-Graph1.png]]
（PDF P107 原生页面：纵轴不从零）

> [!example] 🖼️ 图讲解
> **图里是什么**：误导图例一——纵轴没有从 0 开始，热狗柱看起来最大。
> **怎么理解**：截掉纵轴底部会夸大差异。看图第一问就是"纵轴从零开始吗"，不从零就要警惕视觉放大。



![[attachments/Ch2-P108-Misleading-Graph2.png]]
（PDF P108 原生页面：521 画得比 540 高）

> [!example] 🖼️ 图讲解
> **图里是什么**：误导图例二——最后一根柱标 521，却画得比标 540 的柱还高。
> **怎么理解**：这说明刻度不均匀或作图错误。视觉高度与标注数字矛盾时，以数字为准，并指出刻度问题。



![[attachments/Ch2-P109-Double-Scale.png]]
（PDF P109 原生页面：双纵轴陷阱）

> [!example] 🖼️ 图讲解
> **图里是什么**：误导图例三——双重纵轴，两条线各用一套刻度，"桶"代表不同量。
> **怎么理解**：双纵轴能人为制造交叉，让读者以为"某条线超过了另一条"。读这种图必须分别看每套刻度，不能按线的上下位置直接比较。

**双纵轴与读图三问**：双重纵轴让两条线用不同基准，会人为制造交叉，不能直接读"谁超过谁"；分组"桶"代表不同量时比较也无意义。记住三问——纵轴从 0 开始吗？刻度均匀吗？是不是双轴？答题模板是：指出具体陷阱 → 说明造成什么错觉 → 给出正确读法。

**考点提醒**：**"图看起来差很多"≠"数据真的差很多"**：先检查纵轴起点与刻度是否均匀。**双纵轴会让两条线人为交叉**，别直接读"谁超过谁"。看图先三问——纵轴从 0 开始吗？刻度均匀吗？是不是双轴？ 记忆口诀：先看零、再看刻度、三看双轴。
> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w046|Double vertical scale]] · [[98-必备单词总表#^w097|misleading graphs]]




#### 本节原文翻译（P106–P109）

**总览**

- What should we look for when interpreting the results of statistical analyses? — 解读统计图表时要警惕什么？
- Looking closely at published graphs — 仔细看已发表的图。
- It looks like more hotdogs are being sold because the hotdogs are the largest item — 看起来热狗卖得最多，因为它画得最大。
- The vertical scale does not start at zero — **纵轴没有从 0 开始**。
- The last bar is 521 but is higher than 540 — 最后一根柱标 521，却画得比 540 还高。
- Double vertical scale — **双重纵轴**；The buckets represent different amounts — 两组"桶"代表不同量。

### 2.12 EDA：线性性、残差、齐性、正态性（P110–P135）

#### 2.12.1 EDA 定义（P111）

##### 定义：用可视化方法概括数据主要特征。

**EDA is the process of analyzing dataset to summarize their main characteristics, often using visual methods — 探索性数据分析：用可视化方法概括数据主要特征**。

Purpose: understand data structure & patterns; detect anomalies/outliers; guide model selection — 目的：看结构与模式、找异常、指导选模型。

##### 定义：时间序列要找趋势/季节性。

**For time series data: time-dependent pattern (trend, seasonality); identify assumptions for modeling — 时间序列要找趋势/季节性，确认建模假设**。

![[attachments/Ch2-P111-EDA.png]]
（PDF P111 原生页面：EDA 定义与目的）

> [!example] 🖼️ 图讲解
> **图里是什么**：EDA 定义与三个目的，并说明时间序列要找趋势/季节性、确认建模假设。
> **怎么理解**：EDA 是建模前的"体检"，不是直接套模型。三个目的：看结构模式、找异常、指导选模型。作业 Q4 就是完整走一遍。

**EDA 是建模前的体检**：EDA 用可视化概括数据主要特征，三个目的是看结构与模式、找异常/outliers、指导选模型。时间序列还要找趋势/季节性、确认建模假设。作业 Q4 就是完整走一遍这个流程。

**线性性与残差**：线性回归假设 Y=β0+β1X1+…+βnXn+ε，检查方法是散点图、残差对拟合值图、相关系数。残差 e=y−ŷ，**正残差=实际>预测=模型低估了**，方向别写反。理想残差图像随机撒的芝麻；弯成曲线说明非线性，张成漏斗说明异方差。时间序列的线性性指当前值线性依赖过去值，AR 用自身历史、MA 用过去预测误差、ARIMA 两者结合加差分，用滞后图和 ACF/PACF 检查。

#### 2.12.2 非时间序列的线性性（P112–P115）

##### 定义：自变量与因变量能否用直线描述。

**Linearity: whether the relationship between independent variable(s) and dependent variable can be described by a straight line — 线性性：自变量与因变量能否用直线描述**。

**齐性与正态性**：Homogeneity 泛指数据一致（类型/格式/单位/来源），homoscedasticity 专指残差方差恒定；检验有 Levene、Bartlett（对非正态敏感）、Box's M，也可目测箱线图和残差图。正态性是钟形、均值=中位数=众数、68/95/99.7 法则；检查三招是直方图/Q-Q 图/箱线图目测、偏度≈0 峰度≈3 描述、Shapiro-Wilk/K-S/Anderson-Darling/Jarque-Bera 检验。P133 房价例子里 Case C 残差对称近 0，Case D 长右尾大正残差说明模型系统性低估。

##### 定义：线性回归假设因变量是自变量的线性组合加误差项。

**Crucial in regression, especially linear regression, which assumes: $Y=\beta_0+\beta_1X_1+\beta_2X_2+\cdots+\beta_nX_n+\varepsilon$**。 — 线性回归假设因变量是自变量的线性组合加误差项。

##### 定义：非线性则多项式或变换。

**How to check: scatter plots; residual vs fitted plot (residuals should have no pattern); correlation coefficients; polynomial or transformation if non-linear — 检查方法：散点图、残差对拟合值图、相关系数、非线性则多项式或变换**。

##### 定义：实际值。

**Residual = Actual Value $y$ − Predicted Value $\hat y$ — 残差 = 实际值 − 预测值**。

##### 定义：检查线性模型是否合适。

**Residual plot: residuals on y-axis, predicted values (or x-values) on x-axis — 残差图：纵轴残差、横轴预测值**。Purpose: check if linear model is appropriate — 目的：检查线性模型是否合适。

![[attachments/Ch2-P112-Linearity-Regression.png]]
（PDF P112 原生页面：线性回归方程）

> [!example] 🖼️ 图讲解
> **图里是什么**：线性回归方程 Y=β0+β1X1+β2X2+…+βnXn+ε，说明线性性假设。
> **怎么理解**：这个方程说因变量是自变量的线性组合再加误差项 ε。如果真实关系不是直线，模型就不合适——这就是要检查线性性的原因。



![[attachments/Ch2-P113-Residual.png]]
（PDF P113 原生页面：残差定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：残差定义 e=Actual y − Predicted ŷ。
> **怎么理解**：**正残差=实际>预测=模型低估了**。方向最容易写反，用"实际减预测"这五个字锁住。残差是模型没解释掉的部分。



![[attachments/Ch2-P114-Residual-Plot.png]]
（PDF P114 原生页面：残差图）

> [!example] 🖼️ 图讲解
> **图里是什么**：残差图——纵轴残差、横轴预测值或 x 值，用来检查线性模型是否合适。
> **怎么理解**：理想状态是点像随机撒的芝麻，无规律。弯成曲线说明非线性，张成漏斗说明异方差。这页是作业 Q4 的判图依据。

#### 2.12.3 时间序列的线性性（P116–P118）

##### 定义：当前值是否线性依赖过去值。

**Linearity: whether the current value of the time series depends linearly on its past values — 当前值是否线性依赖过去值**。

##### 定义：用自身过去值预测。

**AR (Autoregressive): predicts future values using previous values of same variable — 自回归：用自身过去值预测**。

##### 定义：用当前与过去的预测误差。

**MA (Moving Average): predicts using current and past forecast errors — 移动平均：用当前与过去的预测误差**。

##### 定义：结合 AR。

**ARIMA: combines AR, differencing and MA — 结合 AR、差分、MA**。

##### 定义：滞后图。

**Check using: lag plots; ACF/PACF (autocorrelation / partial autocorrelation function) — 检验：滞后图、ACF/PACF**。

![[attachments/Ch2-P116-TS-Linearity.png]]
（PDF P116 原生页面：AR / MA / ARIMA）

> [!example] 🖼️ 图讲解
> **图里是什么**：时间序列的线性性——AR（用自身过去值）、MA（用过去预测误差）、ARIMA（AR+差分+MA），检验用滞后图与 ACF/PACF。
> **怎么理解**：时间序列的"线性"指当前值线性依赖过去值。AR 看自己的历史，MA 看历史预测误差，ARIMA 两者结合再加差分。ACF/PACF 用来判断用 AR 还是 MA。

#### 2.12.4 数据齐性 Homogeneity（P119–P126）

##### 定义：数据的一致/均匀程度。

**Data homogeneity refers to uniformity or consistency of data — 齐性：数据的一致/均匀程度**。

##### 定义：同结构。

**Homogeneous dataset: similar or from same population/category, same structure, format, type, scale — 同源、同结构、同格式、同类型、同尺度**。

##### 定义：各组/各时间方差一致。

**在统计里：variance (spread) consistent across groups or over time — 各组/各时间方差一致**。

##### 定义：如 YYYY-MM-DD。

**Key aspects（P120）：Data Type Consistency 类型一致**；Format Consistency 格式一致（如 YYYY-MM-DD）；Scale and Measurement Units 单位一致；Source Consistency 来源一致。

##### 定义：残差方差恒定。

**In regression: homoscedasticity = variance of residuals constant across all levels of independent variable — 方差齐性：残差方差恒定**。

##### 定义：异方差违反假设。

**If variance changes (wider or narrower) → heteroscedasticity, violates assumptions — 异方差违反假设**。

##### 定义：齐性检验有 Levene。

**Testing（P122）：Levene's Test**；**Bartlett**'s Test (sensitive to non-normality)；Box's M Test (multivariate covariance)；visual: boxplots, **residual** plots。 — 齐性检验有 **Levene**、Bartlett、Box's M，也可用箱线图与残差图目测。

##### 定义：统计成绩 ANOVA 前先看方差是否齐。

**Discussion（P124–P126）：三个学院（Computing / Engineering / Management）统计成绩 ANOVA 前先看方差是否齐**；Case A 与 Case B 对比。

![[attachments/Ch2-P119-Homogeneity.png]]
（PDF P119 原生页面：齐性定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：齐性定义——数据的一致/均匀程度，同源同结构同格式同类型同尺度。
> **怎么理解**：齐性 homogeneity 是广义的"数据一致"，包括类型、格式、单位、来源。统计里还特指各组/各时间方差一致，那是下一页的 homoscedasticity。



![[attachments/Ch2-P121-Homoscedasticity.png]]
（PDF P121 原生页面：同方差 vs 异方差）

> [!example] 🖼️ 图讲解
> **图里是什么**：同方差 vs 异方差对照图——残差图呈随机带状 vs 呈漏斗状。
> **怎么理解**：异方差在残差图上像**漏斗**（越往右越散），不是曲线。曲线说明非线性，漏斗说明方差不齐——两种病不同，药方也不同。



![[attachments/Ch2-P122-Homogeneity-Tests.png]]
（PDF P122 原生页面：齐性检验）

> [!example] 🖼️ 图讲解
> **图里是什么**：齐性检验方法——Levene's Test、Bartlett's Test（对非正态敏感）、Box's M Test（多元协方差），以及箱线图/残差图目测。
> **怎么理解**：考试通常不要求手算这些检验，但要能说出名字和适用条件。Bartlett 对非正态敏感这点常被考到。



![[attachments/Ch2-P124-Discussion-ANOVA.png]]
（PDF P124 原生页面：三学院 ANOVA 讨论）

> [!example] 🖼️ 图讲解
> **图里是什么**：讨论题——三个学院（Computing / Engineering / Management）成绩做 ANOVA 前先看方差是否齐，对比 Case A 与 Case B。
> **怎么理解**：ANOVA 的前提之一是方差齐性。先看箱线图或残差图判断齐不齐，再决定能否直接做 ANOVA。这页把抽象假设落到具体场景。

#### 2.12.5 数据正态性 Normality（P127–P135）

##### 定义：多数数据聚在均值附近。

**Data normality: dataset follows a normal (Gaussian) distribution, bell-shaped, most data clustered around mean with symmetrical tails — 正态性：钟形曲线、多数数据聚在均值附近、尾部对称**。

Characteristics: Mean = Median = Mode；symmetrical about mean；68% within 1 SD；95% within 2 SD；99.7% within 3 SD。 — 正态分布三种集中趋势重合，约 68%、95%、99.7% 的数据落在 1、2、3 个标准差内。

##### 定义：正态性用于统计推断。

**Applications（P129）：Statistical Inference（t-tests, ANOVA assume normality）**；Predictive Modeling（linear regression works best）；Quality Control（setting acceptable limits）。 — 正态性用于统计推断、预测建模与质量控制。

##### 定义：正态性的检查方法。

**How to check（P130–P132）：（正态性的检查方法，见下面三类）**

Visual: Histogram (bell-shaped); Q-Q plot (points along straight line); Boxplot (symmetric, no extreme outliers)。

##### 定义：Descriptive: Skewness clos。

**Descriptive: Skewness close to 0; Kurtosis close to 3**。

##### 定义：Statistical tests: Shapiro。

**Statistical tests: Shapiro-Wilk (null = normal; p<0.05 suggests non-normal); Kolmogorov-Smirnov with Lilliefors correction; Anderson-Darling (more weight to tails); Jarque-Bera (based on skewness & kurtosis)**。

##### 定义：看两幅残差分布图哪幅更接近正态。

**Discussion（P133–P135）：房价预测，看两幅残差分布图哪幅更接近正态**；Case C 对称、残差近 0；Case D 长右尾、大正残差（实际价高于预测价）。

![[attachments/Ch2-P127-Normality-68-95.png]]
（PDF P127 原生页面：正态分布与 68-95-99.7）

> [!example] 🖼️ 图讲解
> **图里是什么**：正态分布钟形曲线，标注 68% / 95% / 99.7% 落在 1 / 2 / 3 个标准差内。
> **怎么理解**：三个集中趋势指标重合、左右对称，是正态性的核心特征。68-95-99.7 是经验法则，考试给 z 值问比例时直接用。



![[attachments/Ch2-P130-Normality-Visual.png]]
（PDF P130 原生页面：正态性视觉检查）

> [!example] 🖼️ 图讲解
> **图里是什么**：正态性的视觉检查——直方图呈钟形、Q-Q 图点沿直线、箱线图对称且无极端异常值。
> **怎么理解**：三种目测方法各看什么要分清：直方图看形状、Q-Q 图看是否贴直线、箱线图看对称性和异常值。作业 Q4 用的是残差直方图。



![[attachments/Ch2-P132-Normality-Tests.png]]
（PDF P132 原生页面：正态性统计检验）

> [!example] 🖼️ 图讲解
> **图里是什么**：正态性统计检验——Shapiro-Wilk（p<0.05 提示非正态）、Kolmogorov-Smirnov with Lilliefors、Anderson-Darling（重尾部）、Jarque-Bera（基于偏度峰度）。
> **怎么理解**：每种检验的侧重点不同，但共同逻辑是"原假设=正态，p 值小则拒绝"。Jarque-Bera 与本节的偏度/峰度直接呼应。



![[attachments/Ch2-P133-Residual-Discussion.png]]
（PDF P133 原生页面：房价残差讨论）

> [!example] 🖼️ 图讲解
> **图里是什么**：房价预测讨论——两幅残差分布图，Case C 对称、残差近 0；Case D 长右尾、大正残差。
> **怎么理解**：Case C 的残差正态性成立，模型可用；Case D 长右尾说明实际价高于预测价（正残差大），模型系统性低估且不满足正态假设。这页是作业 Q4 的原型。

**考点提醒**：**残差正负方向**：$e=y-\hat y$；正残差 = 实际 > 预测 = 模型**低估**了，别写反。**Homogeneity（数据齐性）vs Homoscedasticity（残差方差齐性）**：前者泛指数据一致，后者专指回归残差方差恒定。**异方差在残差图上像漏斗**，不是曲线；曲线说明非线性。EDA 就是建模前先"看数据脾气"——直不直、方差齐不齐、残差像不像正态。记忆口诀：先看散点直线否，残差无律才合适；漏斗异方差，钟形才正态。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#2.7 EDA 与残差 EDA & Residuals（作业 Q4 的核心）|2.7 EDA 与残差]]：旧笔记把残差方向讲得很透，本节补上 PPT 的线性性/齐性/正态性全套。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 4（20 分）|作业 Q4]]：残差直方图真题。
> - [[01-第一章-数据分析导论（PDF精讲）#1.8 时间序列 vs 非时间序列（P53–P57）|第一章 1.8 时间序列]]：时间序列的 trend/seasonality 是本节 ARIMA 的背景。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w047|EDA]] · [[98-必备单词总表#^w068|Homogeneity]] · [[98-必备单词总表#^w069|homoscedasticity]] · [[98-必备单词总表#^w140|residual]] · [[98-必备单词总表#^w002|ANOVA]] · [[98-必备单词总表#^w008|Bartlett]] · [[98-必备单词总表#^w079|Levene]] · [[98-必备单词总表#^w076|Jarque-Bera]] · [[98-必备单词总表#^w149|Shapiro-Wilk]] · [[98-必备单词总表#^w001|Anderson-Darling]] · [[98-必备单词总表#^w003|ARIMA]] · [[98-必备单词总表#^w117|PACF]]




#### 本节原文翻译（P110–P135）

**EDA 定义（P111）**

- EDA is the process of analyzing dataset to summarize their main characteristics, often using visual methods — 探索性数据分析：用可视化方法概括数据主要特征。
- Purpose: understand data structure & patterns; detect anomalies/outliers; guide model selection — 目的：看结构与模式、找异常、指导选模型。
- For time series data: time-dependent pattern (trend, seasonality); identify assumptions for modeling — 时间序列要找趋势/季节性，确认建模假设。

**非时间序列的线性性（P112–P115）**

- Linearity: whether the relationship between independent variable(s) and dependent variable can be described by a straight line — 线性性：自变量与因变量能否用直线描述。
- Crucial in regression, especially linear regression, which assumes: $Y=\beta_0+\beta_1X_1+\beta_2X_2+\cdots+\beta_nX_n+\varepsilon$。 — 线性回归假设因变量是自变量的线性组合加误差项。
- How to check: scatter plots; residual vs fitted plot (residuals should have no pattern); correlation coefficients; polynomial or transformation if non-linear — 检查方法：散点图、残差对拟合值图、相关系数、非线性则多项式或变换。
- Residual = Actual Value $y$ − Predicted Value $\hat y$ — 残差 = 实际值 − 预测值。
- Residual plot: residuals on y-axis, predicted values (or x-values) on x-axis — 残差图：纵轴残差、横轴预测值。Purpose: check if linear model is appropriate — 目的：检查线性模型是否合适。

**时间序列的线性性（P116–P118）**

- Linearity: whether the current value of the time series depends linearly on its past values — 当前值是否线性依赖过去值。
- AR (Autoregressive): predicts future values using previous values of same variable — 自回归：用自身过去值预测。
- MA (Moving Average): predicts using current and past forecast errors — 移动平均：用当前与过去的预测误差。
- ARIMA: combines AR, differencing and MA — 结合 AR、差分、MA。
- Check using: lag plots; ACF/PACF (autocorrelation / partial autocorrelation function) — 检验：滞后图、ACF/PACF。

**数据齐性 Homogeneity（P119–P126）**

- Data homogeneity refers to uniformity or consistency of data — 齐性：数据的一致/均匀程度。
- Homogeneous dataset: similar or from same population/category, same structure, format, type, scale — 同源、同结构、同格式、同类型、同尺度。
- 在统计里：variance (spread) consistent across groups or over time — 各组/各时间方差一致。
- Key aspects（P120）：Data Type Consistency 类型一致；Format Consistency 格式一致（如 YYYY-MM-DD）；Scale and Measurement Units 单位一致；Source Consistency 来源一致。
- In regression: homoscedasticity = variance of residuals constant across all levels of independent variable — 方差齐性：残差方差恒定。
- If variance changes (wider or narrower) → heteroscedasticity, violates assumptions — 异方差违反假设。
- Testing（P122）：Levene's Test；Bartlett's Test (sensitive to non-normality)；Box's M Test (multivariate covariance)；visual: boxplots, residual plots。 — 齐性检验有 Levene、Bartlett、Box's M，也可用箱线图与残差图目测。
- Discussion（P124–P126）：三个学院（Computing / Engineering / Management）统计成绩 ANOVA 前先看方差是否齐；Case A 与 Case B 对比。

**数据正态性 Normality（P127–P135）**

- Data normality: dataset follows a normal (Gaussian) distribution, bell-shaped, most data clustered around mean with symmetrical tails — 正态性：钟形曲线、多数数据聚在均值附近、尾部对称。
- Characteristics: Mean = Median = Mode；symmetrical about mean；68% within 1 SD；95% within 2 SD；99.7% within 3 SD。 — 正态分布三种集中趋势重合，约 68%、95%、99.7% 的数据落在 1、2、3 个标准差内。
- Applications（P129）：Statistical Inference（t-tests, ANOVA assume normality）；Predictive Modeling（linear regression works best）；Quality Control（setting acceptable limits）。 — 正态性用于统计推断、预测建模与质量控制。
- How to check（P130–P132）：（正态性的检查方法，见下面三类）
  - Visual: Histogram (bell-shaped); Q-Q plot (points along straight line); Boxplot (symmetric, no extreme outliers)。
  - Descriptive: Skewness close to 0; Kurtosis close to 3。
  - Statistical tests: Shapiro-Wilk (null = normal; p<0.05 suggests non-normal); Kolmogorov-Smirnov with Lilliefors correction; Anderson-Darling (more weight to tails); Jarque-Bera (based on skewness & kurtosis)。
- Discussion（P133–P135）：房价预测，看两幅残差分布图哪幅更接近正态；Case C 对称、残差近 0；Case D 长右尾、大正残差（实际价高于预测价）。

## 2. 费曼自测题（本章）

<details>
<summary>Q1. 样本方差为什么除以 n-1？</summary>

样本通常比总体更集中，除以 n 会系统性偏小；除以 n-1 得到无偏估计 unbiased estimate。
</details>

<details>
<summary>Q2. 数据右偏时，mean、median、mode 谁最大？谁代表典型水平？</summary>

通常 mode < median < mean；mean 被大值拉高，median 更稳健，代表典型水平。
</details>

<details>
<summary>Q3. 1.5×IQR 与 3×IQR 围栏分别判什么？</summary>

超出 1.5×IQR 且未超 3×IQR 是轻度异常值 mild outlier；超出 3×IQR 是极端异常值 extreme outlier。
</details>

<details>
<summary>Q4. 残差 +60（千 RM）说明模型高估还是低估？</summary>

$e=y-\hat y=+60$ 表示实际比预测高 6 万，模型**低估**了。
</details>

<details>
<summary>Q5. 条形图和直方图最直观的区别？</summary>

条形图用于类别数据、柱子有空隙；直方图用于数值数据、柱子相邻。
</details>

## 3. 自检清单

- [ ] 能手算 mean / median / mode / midrange 并解释各自优缺点。
- [ ] 能套公式算分组数据的均值、中位数、众数。
- [ ] 能算样本方差与标准差，解释 n-1。
- [ ] 能用 z-score 与 percentile 定位数值。
- [ ] 能求 $Q_1,Q_2,Q_3$、IQR 并用 1.5×IQR 判异常值。
- [ ] 能说出偏度、峰度三种情形。
- [ ] 能按数据类型选图并画出茎叶图/直方图/箱线图。
- [ ] 能解释残差方向与 EDA 三检查（线性、齐性、正态）。