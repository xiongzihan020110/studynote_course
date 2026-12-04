# Chapter 1 逐句翻译与知识点讲解

> 课程：MCST1063 | Statistics for Data Science
> 课件：Chapter 1 — Introduction to Data Analysis（数据分析导论）
> 讲者：Dr Sharin Hazlin binti Huspi
> 说明：本文件按原 PDF 页序组织。每页包含「原文 → 逐句翻译 → 知识点讲解」。原文中因 PDF 提取而连写、断行的句子已按语义还原；拼写错误（如 Qualititive、dan）按原意翻译并在讲解中指出。纯图片页已逐张核对原页并把图中文字抄录翻译。

---

## 章节概述

本章回答四个问题：
1. 统计学是什么？它在数据科学中处于什么地位？（第 1–11 页）
2. 统计学的两大分支——描述性统计与推断性统计——各做什么？（第 12–20 页）
3. 数据如何分类？涉及哪些基本术语？（第 21–44 页）
4. 按变量个数和时间维度，数据可分为哪些类型？（第 45–57 页）

## 学习要点

- 区分 descriptive statistics（描述性统计）与 inferential statistics（推断性统计）。
- 区分 population（总体）、sample（样本）、parameter（参数）、statistic（统计量）。
- 掌握四种测量尺度：nominal（定类）、ordinal（定序）、interval（定距）、ratio（定比）。
- 区分 qualitative/categorical（定性/分类）与 quantitative/numerical（定量/数值）数据，以及 discrete（离散）与 continuous（连续）数据。
- 区分 univariate（单变量）、bivariate（双变量）、multivariate（多变量）数据。
- 区分 time series（时间序列）与 non-time series（非时间序列）数据，理解趋势、季节性、周期性、自相关。

---

## 第 1 页（封面）

**原文**
> Chapter 1: Introduction to Data Analysis
> Prepared by: Dr Sharin Hazlin binti Huspi
> Faculty of Computing Innovating Sustainable Solutions
> MCST1063 | STATISTICS FOR DATA SCIENCE

**逐句翻译**
> 第 1 章：数据分析导论
> 编写者：Sharin Hazlin binti Huspi 博士
> 计算机学院——创新可持续解决方案
> MCST1063｜数据科学统计学

**知识点讲解**
「数据分析导论」是整门课的起点。Data Science（数据科学）不是单纯写代码，而是「用统计思维把数据变成结论」。本章先建立 vocabulary（词汇表），后面三章才展开描述统计、概率与推断。

---

## 第 2 页

**原文／翻译**：本页仅有校徽与学院页眉，无正文。

**知识点讲解**
PPT 模板页，可跳过。

---

## 第 3 页（CHAPTER CONTENT 目录）

**原文**
> CHAPTER CONTENT
> TWO AREA OF STATISTICS IN DATA SCIENCE
> DESCRIPTIVE AND INFERENTIAL STATISTICS
> STATISTICS TERMS AND DEFINITIONS
> TYPE OF DATA
> DISCRETE AND CONTINUOUS DATA
> DATA MEASUREMENT SCALES
> UNIVARIATE AND MULTIVARIATE DATA
> TIME SERIES & NON TIME SERIES DATA

**逐句翻译**
> 章节内容
> 数据科学中统计学的两大领域
> 描述性统计与推断性统计
> 统计学术语与定义
> 数据类型
> 离散数据与连续数据
> 数据测量尺度
> 单变量与多变量数据
> 时间序列数据与非时间序列数据

**知识点讲解**
这八项构成本章骨架。注意前两项是「统计学的职能划分」，后六项是「数据的分类维度」。学习时建议先记住这条主线：先问「用统计做什么」，再问「数据是什么样」。

---

## 第 4 页（章节分隔页）

**原文**：# INTRODUCTION TO STATISTICS AND DATA SCIENCE
**翻译**：统计学与数据科学导论

**知识点讲解**
从第 4 页起进入第一部分。

---

## 第 5 页（WHAT IS STATISTICS?）

**原文**
> WHAT IS STATISTICS?
> Statistics is the science of collecting, analyzing, interpreting and presenting data.
> It helps in making data-driven decisions.
> Two main branches: Descriptive statistics, Inferential statistics.

**逐句翻译**
> 什么是统计学？
> 统计学是一门关于收集、分析、解释和呈现数据的科学。
> 它帮助我们做出数据驱动的决策。
> 两大主要分支：描述性统计、推断性统计。

**知识点讲解**
Statistics 的四个动作依次是：collect（收集）→ analyze（分析）→ interpret（解释）→ present（呈现）。很多同学只重视 analyze，但「解释」才是把数字变成结论的一步。Data-driven decision（数据驱动决策）强调用证据而非直觉做判断。

---

## 第 6–7 页（图示页，已核对原页）

**原文／翻译**：两页均由「统计学 → 数据科学」的关系图构成，图中文字为 statistics、data science、data 等标签，无独立句子。

**知识点讲解**
示意图想表达：统计学是数据科学的基础设施之一，数据科学还融合计算机科学、领域知识。

---

## 第 8 页（IMPORTANCE OF STATISTICS IN DATA SCIENCE）

**原文**
> IMPORTANCE OF STATISTICS IN DATA SCIENCE
> Statistics is foundation of Data Science.
> Helps in understanding patterns, making predictions and validating results.
> Common statistical concepts used in Data Science: Data descriptive, Probability distributions, Hypothesis testing.

**逐句翻译**
> 统计学在数据科学中的重要性
> 统计学是数据科学的基础。
> 它帮助理解模式、做出预测并验证结果。
> 数据科学中常用的统计概念：数据描述、概率分布、假设检验。

**知识点讲解**
三个动词对应三类任务：understanding patterns（描述性统计）、making predictions（预测建模）、validating results（假设检验）。这正好对应后面 Chapter 2、3、4 的内容。

---

## 第 9 页（APPLICATIONS）

**原文**
> APPLICATIONS OF STATISTICS AND DATA SCIENCE
> Business: Customer segmentation, sales forecasting.
> Healthcare: Disease prediction, medical image analysis.
> Finance: Fraud detection, risk assessment.
> Social Media: Sentiment analysis, recommendation systems.
> Sports: Performance analysis, game strategy optimization.

**逐句翻译**
> 统计学与数据科学的应用
> 商业：客户细分、销售预测。
> 医疗：疾病预测、医学影像分析。
> 金融：欺诈检测、风险评估。
> 社交媒体：情感分析、推荐系统。
> 体育：表现分析、比赛策略优化。

**知识点讲解**
每个行业例子都可对应统计方法：客户细分用 cluster analysis（聚类）；销售预测用 time series（时间序列）；欺诈检测用 anomaly detection（异常检测）；情感分析用文本统计；推荐系统用协同过滤与概率模型。

---

## 第 10 页（PRINCIPLES OF DATA ANALYSIS）

**原文**
> PRINCIPLES OF DATA ANALYSIS
> Shoppers Number Male Old Young 6 4 Female Old Young 10 15
> More female shoppers than male shoppers.
> More young female shoppers than young male shoppers.
> Young male shoppers are not interested to shop at the shopping complex.

**逐句翻译**
> 数据分析的原则
> 购物者人数：男性——老年 6 人、年轻 4 人；女性——老年 10 人、年轻 15 人。
> 女性购物者多于男性购物者。
> 年轻女性购物者多于年轻男性购物者。
> 年轻男性对在这家购物中心购物不感兴趣。

**知识点讲解**
关键教学点在前两句：它们是对数据的正确描述。第三句「年轻男性不感兴趣」则是 over-interpretation（过度解读）——数据只说明他们人少，不能推出「不感兴趣」，可能是营业时间、交通、样本偏差等原因。这页在提醒：描述事实与推断原因之间有鸿沟。

---

## 第 11 页（图示页）

**原文**：What can you tell me about this graph?
**翻译**：关于这张图，你能说出什么？

**知识点讲解**
课堂讨论页。读图顺序：先看坐标轴与单位，再看整体形态，最后看异常点。

---

## 第 12 页（TWO AREAS OF STATISTICAL IN DATA SCIENCE）

**原文**
> TWO AREAS OF STATISTICAL IN DATA SCIENCE
> 1. Descriptive Statistics
> – It concern with development of certain indices from the raw data
> – It summarizes collected/classified data

**逐句翻译**
> 数据科学中统计学的两大领域
> 1. 描述性统计
> ——关注从原始数据构造某些指标
> ——对收集／分类后的数据进行概括

**知识点讲解**
Descriptive statistics 不试图推广到更大范围，只回答「这批数据本身长什么样」。indices（指标）指 mean、median、mode、range、standard deviation 等。原文 “It concern with” 语法有误，应为 “It is concerned with”。

---

## 第 13 页（DESCRIPTIVE STATISTICS）

**原文**
> DESCRIPTIVE STATISTICS
> Mean μ Median μ Mode μ
> Range Infinity in both directions. Standard Deviation σ
> Skewness 0 Kurtosis 3 Parametric description

**逐句翻译**
> 描述性统计
> 均值 μ、中位数 μ、众数 μ
> 极差：向两个方向无限延伸。标准差 σ
> 偏度 0、峰度 3、参数化描述

**知识点讲解**
这一页描述的是 ideal normal distribution（理想正态分布）的参数特征：均值＝中位数＝众数；偏度 skewness＝0 表示对称；峰度 kurtosis＝3 是正态分布的基准值（很多软件报告 excess kurtosis，即峰度减 3，正态为 0）。「Range Infinity in both directions」指正态分布在数学上取值范围是 (−∞, +∞)。

---

## 第 14 页（图示页）

**原文／翻译**：仅标题页眉与图片，无正文句子。

**知识点讲解**
承接上页，用图展示正态分布形态。

---

## 第 15 页（Inferential Statistics）

**原文**
> 2. Inferential Statistics
> – It adopts the process of generalization from small groups (i.e., samples) to population
> – Its also knows as sampling statistics
> – It concern with two major parameters
>   - Estimation of population parameters
>   - Testing of statistical hypothesis

**逐句翻译**
> 2. 推断性统计
> ——采用从小群体（即样本）推广到总体的过程
> ——也称为抽样统计
> ——关注两个主要方面：
>   - 总体参数的估计
>   - 统计假设的检验

**知识点讲解**
Inference（推断）的本质是「以小见大」，但必须借助 probability（概率）来量化不确定性。两个核心任务：estimation（估计总体参数，如用样本均值估计总体均值）与 hypothesis testing（检验关于总体的断言是否成立）。原文 “Its also knows as” 应为 “It is also known as”。

---

## 第 16 页

**原文**
> Inferential statistics are used to draw inferences about a population from a sample.
> Use Probability (chance of an event occurring)
> It includes: point estimation, interval estimation, hypothesis testing (or significance testing), prediction.

**逐句翻译**
> 推断性统计用于从样本出发对总体得出结论。
> 使用概率（某事件发生的可能性）。
> 它包括：点估计、区间估计、假设检验（或显著性检验）、预测。

**知识点讲解**
Point estimation（点估计）给一个数，如「平均学习时间＝8.2 小时」；interval estimation（区间估计）给一个范围，如「95% 置信区间 [7.5, 8.9]」。区间估计比点估计多提供不确定性信息。Prediction（预测）针对个体未来值，与估计总体参数不同。

---

## 第 17 页（INFERENCE PROCESS 图示页）

**原文／翻译**：标题 “INFERENCE PROCESS”（推断过程），其余为流程图：Population → Sample → Data → Inference。

**知识点讲解**
标准流程：从总体抽样 → 收集样本数据 → 计算统计量 → 回到总体做推断。

---

## 第 18 页（POPULATION & SAMPLE）

**原文**
> Population: The entire collection of individuals or object about which information is desired
> Sample: subset of the population, selected for study in some prescribed manner

**逐句翻译**
> 总体：希望获得其信息的全部个体或对象的集合。
> 样本：按某种既定方式从总体中选出、用于研究的一个子集。

**知识点讲解**
“some prescribed manner”（既定方式）暗示抽样方法很重要：simple random sampling（简单随机抽样）保证每个个体等概率被选中；非随机抽样（如方便抽样）会产生 selection bias（选择偏差），后续推断就不可靠。

---

## 第 19 页（EXAMPLE: STUDENTS' STUDY HOURS）

**原文**
> A researcher wants to investigate the average number of hours university students spend studying per week.
> Population: All 15,000 students enrolled at the university.
> Sample: 300 students randomly selected from the university.
> Brief Description: The population refers to the entire group of individuals that the researcher wants to study, while the sample is a smaller group selected from that population to collect data. In this example, the researcher collects study-hour data from 300 students (sample) to estimate the average weekly study hours of all 15,000 students (population).
> 15,000 students / 300 students

**逐句翻译**
> 一位研究者想调查大学生每周平均花多少小时学习。
> 总体：该校全部 15,000 名在校学生。
> 样本：从该校随机抽取的 300 名学生。
> 简要说明：总体指研究者想研究的全部个体；样本是从该总体中选出用于收集数据的较小群体。本例中，研究者从 300 名学生（样本）收集学习时长数据，以估计全部 15,000 名学生（总体）的平均每周学习时长。
> 15,000 名学生 / 300 名学生

**知识点讲解**
注意样本容量 n＝300 远小于总体容量 N＝15,000，但只要随机抽样且样本有代表性，样本均值就是总体均值的良好估计。这里还隐含参数与统计量的对应：总体均值 μ 未知，样本均值 x̄ 可计算。

---

## 第 20 页（UNDERSTANDING THE STATISTICAL ANALYSIS PROCESS）

**原文**
> Statistics helps us use information from a small group (sample) to understand a larger group (population):
> 1. Collect Data: Select a sample from the population and collect information.
> 2. Explore Data: Organise and summarise the data using tables, graphs, and simple calculations.
> 3. Probability: Understand how results may differ when we select different samples from the same population.
> 4. Statistical Inference: Use sample results to make conclusions about the population.
> 1. Estimation: Estimate population values, such as the average.
> 2. Hypothesis Testing: Test whether a claim about the population is supported by the data.

**逐句翻译**
> 统计学帮助我们利用小群体（样本）的信息来理解大群体（总体）：
> 1. 收集数据：从总体中抽取样本并收集信息。
> 2. 探索数据：用表格、图形和简单计算整理并概括数据。
> 3. 概率：理解从同一总体抽取不同样本时，结果可能如何变化。
> 4. 统计推断：用样本结果对总体做出结论。
> 其中：1. 估计：估计总体数值，如平均值。
> 2. 假设检验：检验关于总体的断言是否得到数据支持。

**知识点讲解**
第 3 步 probability 是桥梁：它解释 sampling variability（抽样变异性）——同一总体抽不同样本，均值会不同。没有这一步，就无法理解置信区间和 p 值。

---

## 第 21 页（章节分隔页）

**原文**：STATISTICS TERMS AND DEFINITIONS
**翻译**：统计学术语与定义

---

## 第 22 页

**原文**
> Data: Raw facts and figures collected for analysis.
> Dataset: A collection of related data points.
> Parameter: A numerical value that describes a characteristic of a population.
> Statistic: A numerical value that describes a characteristic of a sample.
> Distribution: The way in which data values are spread out.
> Correlation: A measure of the relationship between two variables.

**逐句翻译**
> 数据：为分析而收集的原始事实与数字。
> 数据集：一组相互关联的数据点的集合。
> 参数：描述总体特征的数值。
> 统计量：描述样本特征的数值。
> 分布：数据值展开／散布的方式。
> 相关：衡量两个变量之间关系的指标。

**知识点讲解**
Parameter vs Statistic 是考试高频考点。记忆法：P 对 Population（总体参数），S 对 Sample（样本统计量）。常用符号：总体均值 μ、总体标准差 σ；样本均值 x̄、样本标准差 s。

---

## 第 23 页

**原文**
> Population: The entire set of individuals or items being studied.
> Sample: A subset of the population selected for analysis.
> Variable: A characteristic that can take different values.
> Qualitative (Categorical): Non-numerical data (e.g., gender, color).
> Quantitative (Numerical): Numerical data (e.g., age, height).

**逐句翻译**
> 总体：被研究的全部个体或项目的集合。
> 样本：从总体中选出用于分析的子集。
> 变量：可以取不同值的特征。
> 定性（分类）数据：非数值数据（如性别、颜色）。
> 定量（数值）数据：数值数据（如年龄、身高）。

**知识点讲解**
Variable（变量）是统计的基本单位。注意「定性数据」虽然可能用数字编码（如性别 1＝男、2＝女），但数字只是标签，不能做加减运算；这是判断定性与定量的关键。

---

## 第 24 页

**原文**
> Variance: A measure of how much data points differ from the mean.
> Standard Deviation: The square root of variance; indicates data spread.
> Probability: The likelihood of an event occurring, ranging from 0 to 1.
> Outliers: Data points that are significantly different from others in a dataset.

**逐句翻译**
> 方差：衡量各数据点与均值相差程度的指标。
> 标准差：方差的平方根，表示数据的离散程度。
> 概率：某事件发生的可能性，取值范围 0 到 1。
> 异常值：与数据集中其他数据点显著不同的数据点。

**知识点讲解**
Variance 单位是原单位的平方（如 kg²），Standard Deviation 开方后回到原单位（kg），所以解读时更常用标准差。Outliers 会显著影响 mean 和 standard deviation，但对 median 影响小——这是第 2 章中位数与箱线图的重要内容。

---

## 第 25 页（TYPES OF DATA 分隔页）

**原文／翻译**：TYPES OF DATA → 数据类型

---

## 第 26 页

**原文**
> Understanding Data Types:
> Data is the foundation of data science, analytics and machine learning.
> Proper classification of data helps in selecting appropriate analytical methods.
> Two type of categories: Qualititive (Categorical) Data and Quantitative (Numerical) Data

**逐句翻译**
> 理解数据类型：
> 数据是数据科学、分析和机器学习的基础。
> 正确分类数据有助于选择合适的分析方法。
> 两大类：定性（分类）数据和定量（数值）数据。

**知识点讲解**
「先分类，再选方法」是数据分析的首要原则。例如：分类数据用频数表、条形图、卡方检验；数值数据用直方图、均值、t 检验。原文 Qualititive 为拼写错误，应为 Qualitative。

---

## 第 27–28 页（图示页）

**原文／翻译**：仅标题 “TYPES OF DATA”，其余为分类树状图，图中标签为 categorical / numerical 等。

**知识点讲解**
分类树：Data → Qualitative（Nominal / Ordinal）与 Quantitative（Discrete / Continuous）。

---

## 第 29 页（QUALITATIVE vs QUANTITATIVE VARIABLES）

**原文**
> Variables that can be placed into distinct categories, according to some characteristics or attribute.
> Gender, religious preference, geographic location.
> Qualitative Data Subtype: Nominal: Categories without order (gender, blood type); Ordinal: Categories with a meaningful order (education level, customer satisfaction).
> QUALITATIVE VARIABLES
> Numerical and can be ordered or ranked.
> Age, heights, weights and body temperature; Discrete variables; Continuous variables.
> QUANTITATIVE VARIABLES

**逐句翻译**
> 可根据某些特征或属性划分到不同类别的变量。
> 例如：性别、宗教偏好、地理位置。
> 定性数据的子类型：定类——无顺序的类别（性别、血型）；定序——有明确顺序的类别（教育程度、客户满意度）。
> 定性变量
> 数值型，可以排序或分等级。
> 例如：年龄、身高、体重、体温；离散变量；连续变量。
> 定量变量

**知识点讲解**
判断口诀：「能不能做有意义的加减？」血型 A/B 不能相加；教育程度虽有顺序，但「硕士－本科」不等于「本科－高中」的差距，所以仍是定序而非定距。

---

## 第 30 页（DISCRETE AND CONTINUOUS DATA）

**原文**
> Discrete data can only take on certain individual values.
> Continuous data can take on any value in a certain range.
> Countable values / Measurable values
> DISCRETE AND CONTINUOUS DATA

**逐句翻译**
> 离散数据只能取某些单独的特定值。
> 连续数据可以在某一区间内取任意值。
> 可数的值 / 可测的值
> 离散数据与连续数据

**知识点讲解**
离散：可数（countable），如「种子发芽数」只能是 0,1,2,…，不能是 1.5。连续：可测（measurable），如温度 89.761114°C。注意「货币金额」虽看起来连续，实际最小单位是分，所以严格说是离散。

---

## 第 31 页（DATA MEASUREMENT SCALES 分隔页）

**原文／翻译**：DATA MEASUREMENT SCALES → 数据测量尺度

---

## 第 32 页（LEVELS OF MEASUREMENT）

**原文**
> Measurement scales define how data is categorized, ranked and quantified.
> Different statistical methods apply to different measurement scales.
> There are four levels of data measurement: Nominal scale, Ordinal scale, Interval scale, Ratio scale.

**逐句翻译**
> 测量尺度定义了数据如何被分类、排序和量化。
> 不同的统计方法适用于不同的测量尺度。
> 数据测量有四个层次：定类尺度、定序尺度、定距尺度、定比尺度。

**知识点讲解**
Stephen Stevens 的四级尺度，信息量逐级递增：定类（标签）＜定序（标签＋顺序）＜定距（＋等距差）＜定比（＋绝对零点）。「能用」的统计方法随层级提升而增多。

---

## 第 33 页（1. NOMINAL SCALE）

**原文**
> Definition: Categorizes data without a meaningful order.
> Characteristics: Labels or names only. No inherent ranking. No arithmetic operations possible.
> Examples: Gender (Male, Female, Other); Blood Type (A, B, AB, O); Country of Origin (USA, UK, India, etc.)
> Analysis: Mode, Frequency counts, Chi-square tests.

**逐句翻译**
> 定义：对数据进行分类，但类别之间没有有意义的顺序。
> 特征：只有标签或名称；没有内在等级；不能进行算术运算。
> 例子：性别（男、女、其他）；血型（A、B、AB、O）；原籍国（美国、英国、印度等）。
> 可用分析：众数、频数计数、卡方检验。

**知识点讲解**
定类数据只能数「各有多少」。即使把性别编码为 0/1，也不能算平均性别（0.5 无意义）。卡方检验用于检验两个定类变量是否独立。

---

## 第 34 页（延伸阅读页）

**原文**：More information? Click here: Nominal Data
**翻译**：更多信息？点击此处：定类数据

**知识点讲解**
延伸阅读入口，无新知识点。

---

## 第 35 页（2. ORDINAL SCALE）

**原文**
> Definition: Categorizes data with a meaningful order but without equal intervals.
> Characteristics: Ordered categories. Differences between values are not uniform. Cannot perform precise arithmetic operations.
> Examples: Education Level (High School < Bachelor < Master < PhD); Customer Satisfaction (Poor, Fair, Good, Excellent); Ranking in a competition (1st, 2nd, 3rd).
> Analysis: Median, percentile, non-parametric test (Mann-Whitney U).

**逐句翻译**
> 定义：对有明确顺序但间距不相等的数据进行分类。
> 特征：类别有序；数值之间的差异不均匀；不能进行精确的算术运算。
> 例子：教育程度（高中＜本科＜硕士＜博士）；客户满意度（差、一般、好、优秀）；比赛名次（第一、第二、第三）。
> 可用分析：中位数、百分位数、非参数检验（Mann-Whitney U 检验）。

**知识点讲解**
「有名次但差距不等」是定序的核心。第 1 名和第 2 名的时间差，未必等于第 2 名和第 3 名的时间差。因此只能用中位数、秩和检验，不能直接用均值。

---

## 第 36 页（The Likert Scale 图示页）

**原文**：The Likert Scale. Example.
**翻译**：李克特量表。示例。

**知识点讲解**
Likert scale（李克特量表）如「非常不同意 → 非常同意」1–5 分，严格说是定序数据。实践中常被当作定距处理（算均值），这在统计上有争议：若视为定序，应用中位数与非参数检验。

---

## 第 37 页（延伸阅读）

**原文**：More information? Click here: Ordinal Data
**翻译**：更多信息？点击此处：定序数据

---

## 第 38 页（3. INTERVAL SCALE）

**原文**
> Ranks data and precise differences between units of measure do exist; however, there is NO MEANINGFUL ZERO.
> In interval-scaled data, the gaps between the numbers are comparable, unlike with ordinal data.
> Interval scales not only show you the order and the direction, but also the exact differences between the values.
> The distances between each value on the interval scale are meaningful and equal.
> There is no true zero point or fixed beginning.

**逐句翻译**
> 定距尺度对数据进行排序，且测量单位之间存在精确差异；但没有有意义的零点。
> 在定距数据中，数字之间的间隔是可比的，这与定序数据不同。
> 定距尺度不仅显示顺序和方向，还显示数值之间的精确差异。
> 定距尺度上各值之间的距离有意义且相等。
> 它不存在真正的零点或固定起点。

**知识点讲解**
关键：no meaningful zero（没有绝对零点）。温度 0°C 只是人为规定的冰点，不代表「没有温度」。因此不能说 20°C 是 10°C 的「两倍热」——比值无意义，但差值（20−10＝10°C）有意义。

---

## 第 39 页

**原文**
> Zero degrees Fahrenheit does not mean the total absence of temperature.
> Zero decibels does not mean there is no sound.
> There are meaningful difference of 1°C between each unit, such as 35°C and 36°C.

**逐句翻译**
> 华氏 0 度并不意味着温度完全不存在。
> 0 分贝也不意味着没有声音。
> 每 1°C 的间隔是有意义的，例如 35°C 与 36°C 之间的差。

**知识点讲解**
分贝是 logarithmic scale（对数尺度），0 dB 是参考阈值而非无声；进一步说明「零点」的含义要小心。定距数据可做加减，不可做乘除。

---

## 第 40 页（延伸阅读）

**原文**：More information? Click here: Interval Data
**翻译**：更多信息？点击此处：定距数据

---

## 第 41 页（4. RATIO SCALE）

**原文**
> Possesses all the characteristics of interval measurement and there EXISTS A TRUE ZERO.
> True zero exists when the same variable is measured on two different members of the population.
> For ratio data both differences and ratios are interpretable.
> However, the zero point has a special meaning in ratio-scaled data: it indicates the absence of whatever property is being measured.

**逐句翻译**
> 具备定距测量的全部特征，并且存在真正的零点。
> 当对总体中两个不同成员测量同一变量时，真正零点就存在。
> 对定比数据而言，差值和比值都可以解释。
> 不过，零点在定比数据中有特殊含义：它表示所测量属性完全不存在。

**知识点讲解**
True zero（绝对零点）意味着 0＝完全没有。身高 0 cm 不存在，收入 0 元＝没有收入，因此可以说「A 的收入是 B 的两倍」。定比是信息量最高的尺度，几乎所有算术运算和参数统计都可用。

---

## 第 42 页（延伸阅读）

**原文**：More information? Click here: Ratio Data
**翻译**：更多信息？点击此处：定比数据

---

## 第 43–44 页（图示页）

**原文**：https://www.eimt.edu.eu/types-of-data-in-statistics-and-data-science
**翻译**：（延伸阅读网址）

**知识点讲解**
两页展示四尺度对照图。记忆表：

| 尺度 | 顺序 | 等距 | 绝对零点 | 典型例子 |
|---|---|---|---|---|
| 定类 Nominal | 否 | 否 | 否 | 血型、性别 |
| 定序 Ordinal | 是 | 否 | 否 | 教育程度、名次 |
| 定距 Interval | 是 | 是 | 否 | 摄氏温度、年份 |
| 定比 Ratio | 是 | 是 | 是 | 身高、收入、体重 |

---

## 第 45 页（分隔页）

**原文／翻译**：UNIVARIATE & MULTIVARIATE DATA → 单变量与多变量数据

---

## 第 46 页

**原文**
> Data analysis involves examining datasets to extract insights and patterns.
> Based on the number of variables analyzed, data can be categorized into:
> Univariate Data (Single variable)
> Bivariate Data (Two variables)
> Multivariate Data (More than two variables)

**逐句翻译**
> 数据分析包括检查数据集以提取洞见和模式。
> 根据所分析变量的数量，数据可分为：
> 单变量数据（一个变量）、双变量数据（两个变量）、多变量数据（两个以上变量）。

**知识点讲解**
分类依据是「同时分析几个变量」。注意 multivariate 严格指「两个以上」，但有些教材把 bivariate 也视为 multivariate 的特例；本课采用区分写法。

---

## 第 47 页（UNIVARIATE DATA）

**原文**
> Definition: Data with only one variable.
> Purpose: Summarizing and understanding the distribution of a single variable.
> Common Analysis Techniques: Measures of Central Tendency (Mean, Median, Mode); Measures of Dispersion (Variance, Standard Deviation, Range); Data Visualization (Histograms, Box Plots, Bar Charts).
> Examples: Height of students in a class; Monthly sales revenue of a store; Temperature recorded each day.

**逐句翻译**
> 定义：只包含一个变量的数据。
> 目的：概括并理解单个变量的分布。
> 常用分析技术：集中趋势度量（均值、中位数、众数）；离散程度度量（方差、标准差、极差）；数据可视化（直方图、箱线图、条形图）。
> 例子：一个班学生的身高；某商店的月销售额；每天记录的温度。

**知识点讲解**
单变量分析是所有分析的起点，回答「这个变量长什么样」：中心在哪、散不散、什么形状。

---

## 第 48 页（延伸阅读）

**原文**：More information? Click here: Univariate Data
**翻译**：更多信息？点击此处：单变量数据

---

## 第 49 页（MULTIVARIATE DATA）

**原文**
> Definition: Data involving three or more variables.
> Purpose: Understanding complex relationships and interactions among multiple variables.
> Common Analysis Techniques: Multivariate Regression; Principal Component Analysis (PCA); Cluster Analysis.
> Examples: Customer demographics (Age, Income, Spending Habits); Weather forecasting (Temperature, Humidity, Wind Speed, Air Pressure); Disease diagnosis (Blood Pressure, Heart Rate, Cholesterol Levels).

**逐句翻译**
> 定义：涉及三个或更多变量的数据。
> 目的：理解多个变量之间复杂的关系与相互作用。
> 常用分析技术：多元回归；主成分分析（PCA）；聚类分析。
> 例子：客户人口特征（年龄、收入、消费习惯）；天气预报（温度、湿度、风速、气压）；疾病诊断（血压、心率、胆固醇水平）。

**知识点讲解**
PCA（主成分分析）用于降维：把多个相关变量压缩成少数综合指标。Cluster Analysis（聚类）用于把相似样本分组，如客户细分。

---

## 第 50 页（延伸阅读）

**原文**：More information? Click here: Multivariate Data
**翻译**：更多信息？点击此处：多变量数据

---

## 第 51 页（SUMMARY & KEY TAKEAWAYS）

**原文**
> Univariate Data: Focuses on a single variable (e.g., Sales revenue, Height of students).
> Bivariate Data: Examines the relationship between two variables (e.g., Study hours vs. Exam scores).
> Multivariate Data: Analyzes multiple variables simultaneously (e.g., Weather forecasting, Customer demographics).
> Choosing the appropriate analysis method depends on the number of variables involved and the research question.

**逐句翻译**
> 单变量数据：聚焦一个变量（如销售额、学生身高）。
> 双变量数据：考察两个变量之间的关系（如学习时长与考试分数）。
> 多变量数据：同时分析多个变量（如天气预报、客户人口特征）。
> 选择合适的分析方法取决于所涉及变量的数量和研究问题。

**知识点讲解**
双变量常用散点图与相关系数；多变量用多元回归、PCA、聚类。方法选择永远服从研究问题，而不是相反。

---

## 第 52 页（图示页）

**原文／翻译**：仅章节页眉与图片，无正文。

---

## 第 53 页（分隔页）

**原文／翻译**：TIME SERIES & NON TIME SERIES DATA → 时间序列数据与非时间序列数据

---

## 第 54 页（TIME SERIES DATA）

**原文**
> Definition: Data points collected or recorded sequentially over time at specific intervals.
> Key Feature: Time is an explicit dimension (e.g., daily, monthly, yearly).
> Examples: 1. Stock prices (daily closing price). 2. Monthly unemployment rates. 3. Hourly temperature readings.
> Visual: Line graph of stock prices over time.

**逐句翻译**
> 定义：按特定时间间隔、随时间顺序收集或记录的数据点。
> 关键特征：时间是一个显式的维度（如按日、按月、按年）。
> 例子：1. 股票价格（每日收盘价）；2. 月度失业率；3. 每小时气温读数。
> 图示：股票价格随时间变化的折线图。

**知识点讲解**
时间序列的核心是「顺序不可打乱」。普通回归假设样本独立同分布，而时间序列的相邻观测往往相关（autocorrelation），需要专门模型（ARIMA 等）。

---

## 第 55 页（Characteristics of time series data）

**原文**
> Characteristics of time series data:
> 1. Trend: Long-term increase/decrease (e.g., rising GDP).
> 2. Seasonality: Regular patterns (e.g., holiday sales spikes).
> 3. Cyclicity: Irregular fluctuations (e.g., economic cycles).
> 4. Autocorrelation: Past values influence future values.
> Challenge: Handling missing data and irregular intervals.
> Visual: Annotated time series graph showing trend, seasonality, and noise.

**逐句翻译**
> 时间序列数据的特征：
> 1. 趋势：长期上升或下降（如 GDP 增长）。
> 2. 季节性：有规律的模式（如节假日销售激增）。
> 3. 周期性：不规则的波动（如经济周期）。
> 4. 自相关：过去的值影响未来的值。
> 挑战：处理缺失数据和不规则间隔。
> 图示：标注了趋势、季节性和噪声的时间序列图。

**知识点讲解**
Trend 是长期方向；Seasonality 是固定周期（如每年 12 月）；Cyclicity 周期不固定（如经济繁荣/衰退，长度数年）；Autocorrelation 是时间序列区别于横截面数据的本质特征。Noise（噪声）是随机波动。

---

## 第 56 页（NON-TIME SERIES DATA）

**原文**
> Definition: Data collected at a single point in time (no temporal dimension).
> Key Feature: Focuses on variability across subjects, not time.
> Examples: 1. Survey of student grades in a semester (snapshot). 2. Census data (population demographics in 2023). 3. Customer satisfaction scores collected once.
> Visual: Bar chart of survey responses (no time axis).

**逐句翻译**
> 定义：在单一时间点收集的数据（没有时间维度）。
> 关键特征：关注不同个体之间的差异，而不是时间变化。
> 例子：1. 某学期学生成绩调查（快照）；2. 人口普查数据（2023 年人口特征）；3. 一次性收集的满意度评分。
> 图示：调查响应的条形图（无时间轴）。

**知识点讲解**
非时间序列又称 cross-sectional data（横截面数据）。它可以有日期字段，但只要分析不涉及「随时间演变」，就不是时间序列。

---

## 第 57 页（图示页）

**原文／翻译**：仅页眉与图片，无正文。

**知识点讲解**
对比展示时间序列（折线、带时间轴）与非时间序列（条形、无时间轴）的图形差异。

---

## 第 58 页（结束页）

**原文**
> Thank you
> For more info about this report, send an email to XXXXXXXXXX

**翻译**
> 谢谢
> 如需了解更多关于本报告的信息，请发送邮件至 XXXXXXXXXX

---

## 本章知识图谱小结

```
数据分析导论
├── 统计学是什么：收集→分析→解释→呈现；支撑数据驱动决策
├── 两大分支
│   ├── 描述性统计：均值/中位数/众数/极差/标准差；只概括样本
│   └── 推断性统计：从样本推总体；估计 + 假设检验 + 预测；依赖概率
├── 核心术语
│   ├── 总体 Population / 样本 Sample
│   ├── 参数 Parameter（总体）/ 统计量 Statistic（样本）
│   ├── 变量、分布、相关、方差、标准差、概率、异常值
│   └── 分析流程：收集→探索→概率→推断
├── 数据类型
│   ├── 定性 Qualitative：定类 Nominal / 定序 Ordinal
│   └── 定量 Quantitative：离散 Discrete / 连续 Continuous
├── 测量尺度（信息量递增）
│   └── 定类 → 定序 → 定距（无绝对零点）→ 定比（有绝对零点）
├── 按变量个数
│   └── 单变量 / 双变量 / 多变量（≥3）
└── 按时间维度
    ├── 时间序列：趋势、季节性、周期性、自相关
    └── 非时间序列（横截面）：单一时间点，跨个体比较
```

### 课件勘误与易错提醒

1. 第 10 页「年轻男性不感兴趣」是过度解读，数据只能说明人数少。
2. 第 12、15 页 “It concern with” 应为 “It is concerned with”；“Its also knows as” 应为 “It is also known as”。
3. 第 26 页 “Qualititive” 应为 “Qualitative”。
4. 第 13 页「偏度 0、峰度 3」针对理想正态分布；软件常报告 excess kurtosis＝0。
5. 第 36 页李克特量表严格属定序，实务中常被当作定距处理，需在作业中说明假设。
