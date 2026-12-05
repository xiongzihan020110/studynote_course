---
title: 01 第一章 数据分析导论
aliases:
  - Introduction to Data Analysis
  - Chapter 1
tags:
  - MCST1063
  - 第01章
course: MCST1063 Statistics for Data Science
source: Chapter 1.pdf
status: 已完成核对
created: 2026-12-05
updated: 2026-12-05
---

# 01 第一章 数据分析导论（Introduction to Data Analysis）

> [!abstract] 一句话概括
> 第一章教你**认清数据**：统计是什么、描述统计与推断统计的分工、数据怎么分类、四把尺子怎么用、变量个数怎么分、时间序列有什么特征。

学完你能做到：

- 看到一堆数据，先说出它是定性还是定量、离散还是连续。
- 分清名义、顺序、区间、比例四把尺子，知道每把尺子能做什么运算。
- 分清总体 population 与样本 sample、参数 parameter 与统计量 statistic。
- 判断数据是一变量、两变量还是多变量，是不是时间序列。

配套复习（双链）：[[期中复习-MCST1063_三章知识点_小白通俗讲解|三章知识点·小白通俗讲解]] · [[期中复习-MCST1063_两套试题_逐题翻译与完整答案|两套试题·逐题翻译与完整答案]]

## 📖 本章导航

  - [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）|1.1 统计学是什么：定义、两大分支与数据分析流程]]
  - [[#1.2 为什么数据科学离不开统计：重要性与应用场景（P8–P9）|1.2 为什么数据科学离不开统计：重要性与应用场景]]
  - [[#1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic（P21–P24）|1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic]]
  - [[#1.4 总体与样本：从 15,000 名学生里抽 300 人（P18–P19）|1.4 总体与样本：从 15,000 名学生里抽 300 人]]
  - [[#1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）|1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous]]
  - [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）|1.6 四把尺子：Nominal / Ordinal / Interval / Ratio]]
  - [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）|1.7 按变量个数看数据：Univariate / Bivariate / Multivariate]]
  - [[#1.8 时间序列 vs 非时间序列（P53–P57）|1.8 时间序列 vs 非时间序列]]

## 📋 PPT 页码对照表

> [!note]- 点击展开：Chapter 1 PDF 逐页对照表（58 页）
> **用法**：左边是 PDF 页码，右边是这份笔记里对应的小节；仅标题/图的页如实标注。
> | PDF 页 | 页面内容 | 笔记对应 |
> |---|---|---|
> | P1 | 封面 Chapter 1: Introduction to Data Analysis | 封面 |
> | P2 | 学院页 | 仅学院信息 |
> | P3 | CHAPTER CONTENT 目录 | 本章导航 |
> | P4 | 章节分隔页 INTRODUCTION TO STATISTICS AND DATA SCIENCE | 仅标题 |
> | P5 | What is statistics? 定义、两大分支 | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P6 | 统计分支图示（图页） | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P7 | 统计分支图示（图页） | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P8 | Importance of statistics in data science | [[#1.2 为什么数据科学离不开统计：重要性与应用场景（P8–P9）\|1.2]] |
> | P9 | Applications of statistics and data science | [[#1.2 为什么数据科学离不开统计：重要性与应用场景（P8–P9）\|1.2]] |
> | P10 | Principles of data analysis：购物者表格 | [[#1.2 为什么数据科学离不开统计：重要性与应用场景（P8–P9）\|1.2]] |
> | P11 | What can you tell me about this graph? | [[#1.2 为什么数据科学离不开统计：重要性与应用场景（P8–P9）\|1.2]] |
> | P12 | Two areas of statistical in data science：描述统计 | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P13 | Descriptive statistics 指标 | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P14 | 图示页 | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P15 | Inferential statistics 定义 | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P16 | Inferential statistics 用途 | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P17 | Inference process 流程图 | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P18 | Population & sample 定义 | [[#1.4 总体与样本：从 15,000 名学生里抽 300 人（P18–P19）\|1.4]] |
> | P19 | Example: students' study hours | [[#1.4 总体与样本：从 15,000 名学生里抽 300 人（P18–P19）\|1.4]] |
> | P20 | Understanding the statistical analysis process | [[#1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）\|1.1]] |
> | P21 | Statistics terms and definitions 分隔页 | 仅标题 |
> | P22 | Data / Dataset / Parameter / Statistic / Distribution / Correlation | [[#1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic（P21–P24）\|1.3]] |
> | P23 | Population / Sample / Variable / Qualitative / Quantitative | [[#1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic（P21–P24）\|1.3]] |
> | P24 | Variance / Standard Deviation / Probability / Outliers | [[#1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic（P21–P24）\|1.3]] |
> | P25 | Types of data 分隔页 | 仅标题 |
> | P26 | Understanding data types | [[#1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）\|1.5]] |
> | P27 | 数据类型图页 | [[#1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）\|1.5]] |
> | P28 | 数据类型图页 | [[#1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）\|1.5]] |
> | P29 | Qualitative / Quantitative variables | [[#1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）\|1.5]] |
> | P30 | Discrete and continuous data | [[#1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）\|1.5]] |
> | P31 | Data measurement scales 分隔页 | 仅标题 |
> | P32 | Levels of measurement 四种尺度 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P33 | 1. Nominal scale | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P34 | Nominal data 链接页 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P35 | 2. Ordinal scale | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P36 | Likert scale 例子 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P37 | Ordinal data 链接页 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P38 | 3. Interval scale | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P39 | Interval scale 例子（°F、分贝、°C） | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P40 | Interval data 链接页 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P41 | 4. Ratio scale | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P42 | Ratio data 链接页 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P43 | 数据类型总结图页 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P44 | 数据类型总结图页 | [[#1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）\|1.6]] |
> | P45 | Univariate & multivariate data 分隔页 | 仅标题 |
> | P46 | 按变量个数分类 | [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）\|1.7]] |
> | P47 | Univariate data | [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）\|1.7]] |
> | P48 | Univariate data 链接页 | [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）\|1.7]] |
> | P49 | Multivariate data | [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）\|1.7]] |
> | P50 | Multivariate data 链接页 | [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）\|1.7]] |
> | P51 | Summary & key takeaways | [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）\|1.7]] |
> | P52 | 图示页 | [[#1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）\|1.7]] |
> | P53 | Time series & non time series data 分隔页 | 仅标题 |
> | P54 | Time series data 定义与例子 | [[#1.8 时间序列 vs 非时间序列（P53–P57）\|1.8]] |
> | P55 | 时间序列四大特征与挑战 | [[#1.8 时间序列 vs 非时间序列（P53–P57）\|1.8]] |
> | P56 | Non-time series data | [[#1.8 时间序列 vs 非时间序列（P53–P57）\|1.8]] |
> | P57 | 图示页 | [[#1.8 时间序列 vs 非时间序列（P53–P57）\|1.8]] |
> | P58 | Thank you | 结束页 |

## 1. 统计与数据分析入门

### 1.1 统计学是什么：定义、两大分支与数据分析流程（P4–P7, P20）

#### 1.1.1 统计学的定义（P5）

##### 统计学的定义：收集、分析、解释、呈现数据的科学。

**Statistics 是收集、分析、解释、呈现数据的科学（the science of collecting, analyzing, interpreting and presenting data）**。四个动词不是同义词，而是流水线的四道工序：collect 收集原始数据 → analyze 计算分析 → interpret 解释含义 → present 呈现结论。考题问"统计是什么"时四个词缺一不可。

**统计帮我们做数据驱动的决策（data-driven decisions）——靠证据而非直觉**。商场看购物者人数表决定进货，就是最常见的例子。课件强调它是 science，意味着方法可重复、可检验，这也解释了后面为什么必须用概率量化不确定性。

![[attachments/Ch1-P05-Statistics-Definition.png]]
（PDF P5 原生页面：统计学的定义与两大分支）

> [!example] 🖼️ 图讲解
> **图里是什么**：课件用一句话给出 statistics 的定义，把 collecting / analyzing / interpreting / presenting 四个动词并列排开，下方写着"帮助做数据驱动决策"。
> **怎么理解**：四个动词是**流水线的四道工序**——收集是输入，分析是加工，解释是赋予意义，呈现是交付。记住这条链，考试问"统计的定义"就能答全。

**考点提醒**：Statistics（统计学）是学科名，Statistic（统计量）是样本的数字特征，同一个词两种含义别混。

#### 1.1.2 两大分支：描述统计与推断统计（P12–P16）

**Descriptive statistics 从原始数据算出指标（indices），把收集/分类好的数据概括出来**。常见指标有 Mean 均值、Median 中位数、Mode 众数、Range 极差、Standard deviation 标准差、Skewness 偏度、Kurtosis 峰度。本质是"把一堆数压缩成几个数"，但概括必然丢细节，所以配图形和离散度一起看。

![[attachments/Ch1-P12-Descriptive-Statistics.png]]
（PDF P12 原生页面：描述统计）

> [!example] 🖼️ 图讲解
> **图里是什么**：标题 Descriptive statistics，正文强调 "development of certain indices from the raw data" 和 "summarizes collected/classified data"。
> **怎么理解**：两个关键词——**indices（指标）**和 **summarizes（概括）**。描述统计不往外推，只把手里这堆数压缩成几个有代表性的数，结论只适用于这批数据本身。

![[attachments/Ch1-P13-Descriptive-Indices.png]]
（PDF P13 原生页面：描述统计指标）

> [!example] 🖼️ 图讲解
> **图里是什么**：列出 Mean、Median、Mode、Range、Skewness、Kurtosis 等指标，并标注正态参照值（偏度 0、峰度 3）与 parametric description。
> **怎么理解**：六个指标分两组——**前三个量"中心在哪"**，**后三个量"形状和离散"**。偏度 0、峰度 3 是正态分布的基准，用来判断手上的分布对不对称、尾部厚不厚。


**Inferential statistics 把小群体（样本）的结论推广到总体（generalization from small groups to population），也叫抽样统计**。两件大事是估计总体参数（Estimation）和检验统计假设（Testing of statistical hypothesis）。因为这一跳必然带误差，所以推断永远和概率绑在一起。

![[attachments/Ch1-P15-Inferential-Statistics.png]]
（PDF P15 原生页面：推断统计定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：给出推断统计定义 "generalization from small groups (samples) to population"，并列出 estimation 与 hypothesis testing 两大任务。
> **怎么理解**：核心动作是 **generalization（推广）**——从小的样本跳到大的总体。两大任务对应两种问法：估总体值、检验总体说法。

##### 点估计的定义

**点估计（point estimation）给一个数，区间估计（interval estimation）给一个范围，假设检验（hypothesis testing）判断说法成不成立，预测（prediction）推未来**。四者都从样本出发，只是输出形式不同。

![[attachments/Ch1-P16-Inferential-Uses.png]]
（PDF P16 原生页面：推断统计的四类用途）

> [!example] 🖼️ 图讲解
> **图里是什么**：列出四类用途 point estimation、interval estimation、hypothesis testing、prediction。
> **怎么理解**：**点估计**给一个数（"平均约 12 小时"），**区间估计**给范围（"10–14 小时"），**假设检验**判断说法，"预测"推未来。

![[attachments/Ch1-P17-Inference-Process.png]]
（PDF P17 原生页面：推断流程图）

> [!example] 🖼️ 图讲解
> **图里是什么**：一张流程图，箭头从样本出发，经过概率这座桥，指向关于总体的结论。
> **怎么理解**：箭头方向是**单向的**——从样本到总体，不能反过来。概率量化"换一批样本，结论会变多少"，这就是第三章要学概率的原因。

**考点提醒**：描述统计只概括手里的数据，推断统计要用样本猜总体、会用到概率——这是全课总纲。

#### 1.1.3 统计分析流程（P20）

**Collect 收集数据（从总体选样本）→ Explore 探索数据（表格、图形、简单计算）→ Probability 概率（换样本结果会怎么变）→ Statistical Inference 统计推断（用样本推总体）**。Explore 这一步正是第二章整章在做的事，作业 Q4 的 EDA 也卡在这里。

##### 定义：Estimation 估计总体的平均值等值。

**Estimation 估计总体的平均值等值**。Hypothesis Testing 检验关于总体的说法是否被数据支持。

![[attachments/Ch1-P20-Analysis-Process.png]]
（PDF P20 原生页面：统计分析流程）

> [!example] 🖼️ 图讲解
> **图里是什么**：四步流程 Collect → Explore → Probability → Statistical Inference，最下面还分出 Estimation 与 Hypothesis Testing 两个分支。
> **怎么理解**：**Explore（探索）**用表格、图形摸清数据长相，第二章整章都在做；最后两个分支就是推断的两类用途。

**考点提醒**：口诀"收、探、概、推"——描述概括，推断外推。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#开篇 · Overview：这门课到底在学什么？|开篇总览]]：旧笔记用"认数据—描述数据—猜未来"三句话概括三章，本页就是第一章的官方课件版总纲。
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#1.3 总体、样本、参数、统计量 Population / Sample / Parameter / Statistic|总体/样本/参数/统计量]]：本节的"样本推总体"用到那组术语，详见 1.4。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w158|Statistics]] · [[98-必备单词总表#^w041|Descriptive statistics]] · [[98-必备单词总表#^w073|Inferential statistics]] · [[98-必备单词总表#^w072|Inference]] · [[98-必备单词总表#^w053|Estimation]] · [[98-必备单词总表#^w070|Hypothesis testing]] · [[98-必备单词总表#^w128|Probability]] · [[98-必备单词总表#^w086|Mean]] · [[98-必备单词总表#^w092|Median]] · [[98-必备单词总表#^w099|Mode]] · [[98-必备单词总表#^w151|Skewness]] · [[98-必备单词总表#^w077|Kurtosis]] · [[98-必备单词总表#^w135|Range]]

#### 本节原文翻译（P4–P7, P20）

**统计学定义（P5）**

- Statistics is the science of collecting, analyzing, interpreting and presenting data — 统计学是**收集、分析、解释、呈现数据**的科学。
- It helps in making data-driven decisions — 它帮助我们做**数据驱动**的决策。
- Two main branches: Descriptive statistics, Inferential statistics — 两大分支：**描述统计**与**推断统计**。

**描述统计（P12–P13）**

- It concerns with development of certain indices from the raw data — 它从原始数据算出一些指标（index）。
- It summarizes collected/classified data — 它把收集/分类好的数据概括出来。
- 常见指标：Mean 均值、Median 中位数、Mode 众数、Range 极差、Standard deviation 标准差、Skewness 偏度、Kurtosis 峰度。
- Mean μ Median μ Mode μ；Range Infinity in both directions；Skewness 0 Kurtosis 3 Parametric description — 正态参照下的描述：偏度 0、峰度 3。

**推断统计（P15–P16）**

- It adopts the process of generalization from small groups (samples) to population — 它把**小群体（样本）**的结论推广到**总体**。
- It is also known as sampling statistics — 也叫**抽样统计**。
- Two major parameters: Estimation of population parameters; Testing of statistical hypothesis — 两件大事：**估计总体参数**、**检验统计假设**。
- Inferential statistics are used to draw inferences about a population from a sample — 用样本推断总体。
- Use probability (chance of an event occurring) — 用**概率**（事件发生的可能性）。
- It includes: point estimation, interval estimation, hypothesis testing (significance testing), prediction — 包括点估计、区间估计、假设检验（显著性检验）、预测。

**统计分析流程（P20）**

- Collect Data: select a sample from the population and collect information — **收集数据**：从总体选样本、收集信息。
- Explore Data: organise and summarise using tables, graphs, and simple calculations — **探索数据**：用表格、图形、简单计算整理概括。
- Probability: understand how results may differ when we select different samples — **概率**：理解换一批样本结果会怎么变。
- Statistical Inference: use sample results to make conclusions about the population — **统计推断**：用样本结论推总体。
  - Estimation: estimate population values such as the average — 估计：估总体的平均值等。
  - Hypothesis Testing: test whether a claim about the population is supported — 假设检验：检验关于总体的说法是否被数据支持。

### 1.2 为什么数据科学离不开统计：重要性与应用场景（P8–P9）

#### 1.2.1 统计是数据科学的地基（P8）

**Statistics is foundation of Data Science——统计不是数据科学的附属品，而是底层方法**。机器学习本质是"用数据估参数、做预测"，底层全是统计。三个作用 understanding patterns（理解模式）、making predictions（做预测）、validating results（验证结果）正好对应分析三阶段：看懂现状 → 预测未来 → 检验结论。


**Data Science 常用概念三个：Data descriptive（数据描述）、Probability distributions（概率分布）、Hypothesis testing（假设检验），正好对应第 1、2、3 章**。

![[attachments/Ch1-P08-Importance-in-DS.png]]
（PDF P8 原生页面：统计在数据科学中的重要性）

> [!example] 🖼️ 图讲解
> **图里是什么**：大标题写着统计是 data science 的 foundation，旁边列出理解模式、做预测、验证结果三个作用。
> **怎么理解**：**foundation（地基）**强调统计是底层方法。三个作用对应分析三阶段：看懂现状 → 预测未来 → 检验结论，举例题按这三阶段组织答案最稳。

**考点提醒**：答题时英文原词要照抄，只写"商业、医疗"太笼统。

#### 1.2.2 五大应用领域（P9）

**Business 用 customer segmentation（客户分群）和 sales forecasting（销售预测）**。Healthcare 用 disease prediction（疾病预测）和 medical image analysis；Finance 用 fraud detection（欺诈检测）和 risk assessment；Social Media 用 sentiment analysis（情感分析）和 recommendation systems；Sports 用 performance analysis 和 game strategy optimization。答题时统计动作必须带上，英文原词照抄。

![[attachments/Ch1-P09-Applications.png]]
（PDF P9 原生页面：五大应用领域）

> [!example] 🖼️ 图讲解
> **图里是什么**：五个领域并排——Business、Healthcare、Finance、Social Media、Sports，每个下面配两个具体应用。
> **怎么理解**：这页是"统计有什么用"的答案库。答题时**英文原词要照抄**（customer segmentation、fraud detection、sentiment analysis），只说行业名太笼统。

**考点提醒**：口诀"商医金社体，分群欺诈情"。

#### 1.2.3 数据分析原则：读表说话（P10–P11）

**购物者表 Male Old 6 / Male Young 4 / Female Old 10 / Female Young 15**。读表先看边际：女 25 vs 男 10，年轻 19 vs 年老 16。课件据此读出三句话，前两句有数据支撑（女顾客比男顾客多、年轻女顾客比年轻男顾客多）。


**第三句"年轻男性不爱来"只基于 4 人，是观察而非严格推断**。P11 那页 "What can you tell me about this graph?" 故意不给答案，训练的就是"数据支持到什么程度就说到什么程度"。

![[attachments/Ch1-P10-Principles-Shoppers.png]]
（PDF P10 原生表格：购物者人数）

> [!example] 🖼️ 图讲解
> **图里是什么**：一张 2×2 表格，四个格子分别是 Male Old 6、Male Young 4、Female Old 10、Female Young 15，右侧是课件读出的三句话。
> **怎么理解**：读表先看**边际总数**：女 25 vs 男 10，年轻 19 vs 年老 16。第三句"年轻男性不爱来"只基于 4 人，属于观察而非严格推断。

![[attachments/Ch1-P11-Graph-Question.png]]
（PDF P11 原生页面：读图提问）

> [!example] 🖼️ 图讲解
> **图里是什么**：只给了一个问题 "What can you tell me about this graph?"，没有标准答案。
> **怎么理解**：这页刻意不填答案，训练"读图说话"。答题套路：先说图中模式，再说数据支持的结论，最后注明局限（样本小、不能外推）。

**考点提醒**："数据多"≠"结论可靠"；只基于 4 人的说法是观察，不是严格推断。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#开篇 · Overview：这门课到底在学什么？|开篇总览]]：三章总览，本节是统计的学习动机。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w031|customer segmentation]] · [[98-必备单词总表#^w060|fraud detection]] · [[98-必备单词总表#^w148|sentiment analysis]] · [[98-必备单词总表#^w043|Disease prediction]] · [[98-必备单词总表#^w120|Performance analysis]] · [[98-必备单词总表#^w057|Finance]] · [[98-必备单词总表#^w064|Healthcare]] · [[98-必备单词总表#^w152|Social Media]] · [[98-必备单词总表#^w153|Sports]]

#### 本节原文翻译（P8–P11）

**统计的重要性（P8）**

- Statistics is foundation of Data Science — 统计是数据科学的**地基**。
- Helps in understanding patterns, making predictions and validating results — 帮助理解**模式**、做**预测**、**验证**结果。
- Common statistical concepts used in Data Science: Data descriptive, Probability distributions, Hypothesis testing — 数据科学常用概念：数据描述、概率分布、假设检验。

**五大应用领域（P9）**

- Business: Customer segmentation, sales forecasting — 商业：客户分群、销售预测。
- Healthcare: Disease prediction, medical image analysis — 医疗：疾病预测、医学影像分析。
- Finance: Fraud detection, risk assessment — 金融：欺诈检测、风险评估。
- Social Media: Sentiment analysis, recommendation systems — 社交媒体：情感分析、推荐系统。
- Sports: Performance analysis, game strategy optimization — 体育：表现分析、比赛策略优化。

**购物者表的三句话（P10）**

- More female shoppers than male shoppers — 女顾客比男顾客多。
- More young female shoppers than young male shoppers — 年轻女顾客比年轻男顾客多。
- Young male shoppers are not interested to shop at the shopping complex — 年轻男性不太爱来这个商场。

### 1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic（P21–P24）

#### 1.3.1 数据的基本单位（P22）

**Data 是为分析收集的原始事实与数字（raw facts and figures）**。Dataset 是相关数据点的集合（a collection of related data points）。一个是零散的值，一个是装在一起的表。

**Variable 是能取不同值的特征（a characteristic that can take different values），对应表格的一列**。变量是"列"，数据是"列里填的一堆值"——这是最容易混的一组。

![[attachments/Ch1-P23-Terms-2.png]]
（PDF P23 原生页面：术语第二组）

> [!example] 🖼️ 图讲解
> **图里是什么**：第二组术语——Population、Sample、Variable、Qualitative、Quantitative。
> **怎么理解**：**Variable 是表格的一列，Data 是列里填的一堆值**。Qualitative 与 Quantitative 的判别口诀仍是"求平均有没有意义"。

**考点提醒**：变量是"列"，数据是"值"；一个变量可以有多个数据值。

#### 1.3.2 总体、样本、参数、统计量（P22）

##### 总体的定义

**Parameter 是描述总体特征的数值（a numerical value describing a characteristic of a population）**。ion）；Statistic 是描述**样本**特征的数值。记忆配对：P-P（Parameter-Population）、S-S（Statistic-Sample），别把样本均值叫 parameter。

**Population 是被研究的全部个体/物件（the entire set of individuals or items being studied）**。Sample 是从总体抽出用于分析的子集（a subset of the population selected for analysis）。

![[attachments/Ch1-P22-Terms-1.png]]
（PDF P22 原生页面：术语第一组）

> [!example] 🖼️ 图讲解
> **图里是什么**：第一组六个术语——Data、Dataset、Parameter、Statistic、Distribution、Correlation 及各自定义。
> **怎么理解**：重点记两组配对：**Parameter 配 Population，Statistic 配 Sample**；**Distribution 讲数据怎么铺开，Correlation 讲两个变量怎么联动**。

**考点提醒**：试卷 Q5 的抽样题先分清总体和样本，第一步写清"总体是谁、样本是谁"。

#### 1.3.3 分布与相关（P22）

##### 分布的定义

**Distribution 是数据值铺开的方式（the way in which data values are spread out）——集中在哪、散不散、偏不偏**。同一组数据的均值可能相同，但铺开的形状完全不同：一组挤在中间，一组摊得很开，一组往左边拖着长尾。分布这个词就是把"数据的整体长相"打包成一个概念，后面第二章的直方图、箱线图、偏度峰度都是在量化它。

**Correlation 是两个变量关系的度量（a measure of the relationship between two variables）**。注意相关不等于因果——冰淇淋销量和溺水人数正相关，是因为夏天这个共同原因，不是吃冰淇淋导致溺水。这两个词是连接第二章图形与第三章概率的枢纽：分布引出随机变量，相关引出联合概率。

**考点提醒**：Distribution 讲单个数据怎么铺开，Correlation 讲两个变量怎么联动。看到"relationship between two variables"就写 correlation。
#### 1.3.4 后两章的预告词（P24）

##### 标准差的定义

**Variance 度量数据点偏离均值的程度（a measure of how much data points differ from the mean）**。做法是先把每个数据减去均值、平方、再平均，平方是为了让正负偏差不互相抵消。它是第二章变异程度的核心指标之一。

**Standard deviation 是方差开方（the square root of variance），表示数据离散程度**。开方把单位从"平方单位"还原回原单位（比如方差是 cm²，标准差是 cm），所以标准差更直观。它们是第二章的核心，试卷 Q3 就考两组数据谁更稳定。

##### 概率的定义

**Probability 是事件发生的可能性（the likelihood of an event occurring），取值在 0 到 1 之间**。0 表示不可能发生，1 表示必然发生，中间值表示可能性大小。它是第三章的核心，整章都在算各种事件的概率。

**Outliers 是跟其他点明显不同的数据点（data points that are significantly different from others in a dataset）**。第二章箱线图用 1.5×IQR 的规则找异常值，第三章算概率时也要留意极端值的影响。现在记个脸熟即可。

![[attachments/Ch1-P24-Terms-3.png]]
（PDF P24 原生页面：术语第三组）

> [!example] 🖼️ 图讲解
> **图里是什么**：第三组术语——Variance、Standard Deviation、Probability、Outliers。
> **怎么理解**：这四个词是后两章的预告：**方差/标准差**量数据散不散，**概率**量事件可能性，**异常值**是偏离群体的点。现在记个脸熟。

**考点提醒**：这一页是后两章的预告片，现在记脸熟即可。
#### 本节原文翻译（P21–P24）

**数据基本单位（P22–P23）**

- Data: raw facts and figures collected for analysis — **数据**：为分析收集的原始事实与数字。
- Dataset: a collection of related data points — **数据集**：相关数据点的集合。
- Variable: a characteristic that can take different values — **变量**：能取不同值的特征。
- Qualitative (Categorical): non-numerical data (e.g., gender, color) — **定性/分类数据**：非数值数据（性别、颜色）。
- Quantitative (Numerical): numerical data (e.g., age, height) — **定量/数值数据**：数值数据（年龄、身高）。

**总体与样本（P22）**

- Parameter: a numerical value that describes a characteristic of a population — **参数**：描述**总体**特征的数值。
- Statistic: a numerical value that describes a characteristic of a sample — **统计量**：描述**样本**特征的数值。
- Population: the entire set of individuals or items being studied — **总体**：被研究的全部个体/物件。
- Sample: a subset of the population selected for analysis — **样本**：从总体抽出用于分析的子集。

**分布与相关（P22）**

- Distribution: the way in which data values are spread out — **分布**：数据值铺开的方式。
- Correlation: a measure of the relationship between two variables — **相关**：两个变量关系的度量。

**后两章预告词（P24）**

- Variance: a measure of how much data points differ from the mean — **方差**：数据点偏离均值多少的度量。
- Standard deviation: the square root of variance; indicates data spread — **标准差**：方差开方，表示数据离散程度。
- Probability: the likelihood of an event occurring, ranging from 0 to 1 — **概率**：事件发生的可能性，0 到 1。
- Outliers: data points that are significantly different from others — **异常值**：跟其他点明显不同的数据点。

### 1.4 总体与样本：从 15,000 名学生里抽 300 人（P18–P19）

#### 1.4.1 定义与边界（P18）

##### 总体的定义：

**Population 是想了解信息的全部个体/对象（the entire collection of individuals or object about which information is desired）**。它由研究目的界定，不是地理范围——研究某校学生就不包括别校。

**Sample 是按某种规定方式从总体选出、用于研究的一部分（subset of the population, selected for study in some prescribed manner）**。prescribed manner 要求抽样方法事先设计好。

![[attachments/Ch1-P18-Population-Sample.png]]
（PDF P18 原生页面：总体与样本定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：左右并排给出 Population 与 Sample 的官方定义，Population 强调 "entire collection"，Sample 强调 "subset ... in some prescribed manner"。
> **怎么理解**：关键在限定词——**entire（全部）**划清总体边界，**prescribed manner（规定方式）**要求抽样方法事先设计。研究结论想推广到谁，谁就是总体。

**考点提醒**：研究结论想推广到谁，谁就是总体；实际收数据的那批人才是样本。

#### 1.4.2 15,000 人与 300 人的例子（P19）


**研究者想调查大学生每周平均学习时长**。总体是全校 15,000 名在册学生（enrolled 划清边界），样本是随机抽出的 300 人（randomly selected）。300 人能代表全校，靠的不是数量大，而是抽法随机——每人被抽中机会相等。

**15,000 人的真实平均是参数 μ（未知），300 人算出的是统计量 $\bar X$（已知），用 $\bar X$ 估 μ 就是推断**。抽样代价是误差：换一批 300 人，平均值会波动。样本是一批人的集合，不是其中某一个学生。

![[attachments/Ch1-P19-Example-Study-Hours.png]]
（PDF P19 原生页面：15,000 人与 300 人的例子）

> [!example] 🖼️ 图讲解
> **图里是什么**：具体例子——研究大学生每周学习时长，总体是全校 15,000 名在册学生，样本是随机抽取的 300 人。
> **怎么理解**：**randomly selected** 是这页的灵魂。300 人若能代表全校，靠的不是数量大，而是抽法随机。换一批随机样本，平均值会略有波动，这就是抽样误差。

**考点提醒**：随机抽选 randomly selected 是关键词，非随机抽的样本推断不可靠。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#1.3 总体、样本、参数、统计量 Population / Sample / Parameter / Statistic|总体/样本/参数/统计量]]：尝汤类比，本节给 PPT 官方定义。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w134|randomly selected]] · [[98-必备单词总表#^w164|subset]] · [[98-必备单词总表#^w050|enrolled]] · [[98-必备单词总表#^w126|prescribed manner]]

#### 本节原文翻译（P18–P19）

**总体与样本（P18）**

- Population: the entire collection of individuals or object about which information is desired — **总体**：想了解信息的全部个体/对象。
- Sample: subset of the population, selected for study in some prescribed manner — **样本**：按某种规定方式从总体选出、用于研究的一部分。

**例子（P19）**

- A researcher wants to investigate the average number of hours university students spend studying per week — 研究者想调查大学生每周平均学习时长。
- Population: All 15,000 students enrolled at the university — **总体**：全校 15,000 名学生。
- Sample: 300 students randomly selected — **样本**：随机抽出的 300 名学生。
- Brief Description: the population refers to the entire group... the sample is a smaller group... — 说明：用 300 人的学习时长数据，去估计 15,000 人的平均每周学习时长。

### 1.5 数据的两大类型：Qualitative / Quantitative / Discrete / Continuous（P25–P30）

#### 1.5.1 先分类再选方法（P26）

##### 定义：名义变量只能算频数，定量变量才能算均值。

**Data 是数据科学、分析与机器学习的地基，Proper classification of data 帮你选对方法——名义变量只能算频数，定量变量才能算均值**。分类错误会导致后面全盘皆错。

**Two categories: Qualitative (Categorical) Data 与 Quantitative (Numerical) Data**。判断秘诀是"求平均有没有意义"——平均学号无意义，所以学号是定性。

![[attachments/Ch1-P26-Data-Types.png]]
（PDF P26 原生页面：数据类型总览）

> [!example] 🖼️ 图讲解
> **图里是什么**：数据类型总览图，顶层分成 Qualitative (Categorical) 与 Quantitative (Numerical) 两大类，各自往下细分。
> **怎么理解**：先按"标签还是数值"分两大类，再按"有没有顺序""可数还是可量"细分。**分类决定方法**，这张图实际上是"选方法的流程图"。

**考点提醒**：带数字 ≠ 定量。学号 20240001 是标签（nominal），不是 quantitative。

#### 1.5.2 定性与定量（P29）

##### 定性变量的定义

**Qualitative variables 能按某种特征放进不同类别（placed into distinct categories according to some characteristic or attribute）**。例子有 Gender 性别、religious preference 宗教、geographic location 地理位置。这些是标签而非数值，即便编号也不能加减——学号 20240001 减 20240002 没有意义。

**定性变量再分 Nominal（无顺序，如性别、血型）和 Ordinal（有顺序，如教育程度、满意度）**。判别秘诀仍是"求平均有没有意义"：血型 A、B 求平均没意义，所以是定性；满意度 1–5 分能排序但间距不等，是 ordinal。

##### 定量数据的定义

**Quantitative variables 是数值且能排序/排名（numerical and can be ordered or ranked）**。例子有 Age 年龄、heights 身高、weights 体重、body temperature 体温。它们能做加减运算，求平均有意义，这是与定性变量最本质的区别。

**定量数据再分 Discrete 离散与 Continuous 连续**。能一个个数出来的是离散（家里 3 口人），需要测量的是连续（身高 170.2 cm）。作业 Q1 给五个汽车变量让你分类，就是考这一步。

![[attachments/Ch1-P29-Qualitative-Quantitative.png]]
（PDF P29 原生页面：定性与定量变量）

> [!example] 🖼️ 图讲解
> **图里是什么**：对照定性变量与定量变量，分别给出 Gender、religious preference、geographic location 和 Age、heights、weights、body temperature。
> **怎么理解**：左边三个都是**标签**，右边四个都是**可运算的数值**。geographic location 即使写成邮编也是定性——"平均邮编 518000"没有意义。

**考点提醒**：定性看"能不能分类"，定量看"求平均有没有意义"。
#### 1.5.3 离散与连续（P30）

##### 离散的定义

**Discrete data 只能取某些单独的值（can only take on certain individual values），也叫 Countable values 可数**。典型例子是"卖了几杯咖啡""家里几口人"——只能取整数，3 和 4 之间没有 3.5 杯。判断口诀是"数出来的"：能一个一个数的就是离散数据，数值之间有空隙。

**Continuous data 能取某区间内任意值（can take on any value in a certain range），也叫 Measurable values 可量**。典型例子是"等待 3.25 分钟""身高 170.2 cm"——在某个区间里可以取任意精度的值。判断口诀是"量出来的"：需要测量工具、能无限细分的就是连续数据。

**最直观的判别就是数出来的 vs 量出来的**。数出来（counted）的离散，量出来（measured）的连续；离散值之间有空隙，连续值在区间内任意可取。这两组术语成对记忆，考试给出变量让你判断时，先问"这是数出来的还是量出来的"。

![[attachments/Ch1-P30-Discrete-Continuous.png]]
（PDF P30 原生页面：离散 vs 连续）

> [!example] 🖼️ 图讲解
> **图里是什么**：左右对照 Discrete（Countable values）与 Continuous（Measurable values），各配例子。
> **怎么理解**：判别口诀——**数出来的（几个苹果、几杯咖啡）是离散，量出来的（多高、多久、多重）是连续**。离散值之间有空隙，连续值在区间内任意可取。

**考点提醒**：分类定性、算数定量；数出离散、量出连续。身高 170.2 cm 是连续，卖 120 杯是离散。
#### 本节原文翻译（P26–P30）

**分类的意义（P26）**

- Data is the foundation of data science, analytics and machine learning — 数据是数据科学、分析与机器学习的地基。
- Proper classification of data helps in selecting appropriate analytical methods — 正确分类帮你选对分析方法。
- Two categories: Qualitative (Categorical) Data and Quantitative (Numerical) Data — 两大类：**定性（分类）数据**与**定量（数值）数据**。

**定性与定量变量（P26–P29）**

- Qualitative variables: variables that can be placed into distinct categories according to some characteristic or attribute — **定性变量**：能按某种特征放进不同类别的变量。例子：Gender、religious preference、geographic location。
- Qualitative Data Subtype: Nominal (categories without order); Ordinal (categories with a meaningful order) — 定性 subtypes：**名义**（无顺序）、**顺序**（有顺序）。
- Quantitative variables: numerical and can be ordered or ranked — **定量变量**：数值型，能排序/排名。例子：Age、heights、weights、body temperature；再分 Discrete、Continuous。

**离散与连续（P30）**

- Discrete data can only take on certain individual values — **离散数据**只能取某些单独的值（Countable values 可数）。
- Continuous data can take on any value in a certain range — **连续数据**能取某区间内任意值（Measurable values 可量）。

### 1.6 四把尺子：Nominal / Ordinal / Interval / Ratio（P31–P44）

#### 1.6.1 测量尺度决定运算（P32）

##### 定义：

**Measurement scales 定义数据如何被分类、排序、量化（define how data is categorized, ranked and quantified），不同尺度用不同统计方法**。"尺子"的比喻很贴切——不同尺子量出不同信息，选错方法比算错更严重。

**从弱到强有四把尺子：Nominal 名义、Ordinal 顺序、Interval 区间、Ratio 比例**。每升一级就多一种合法运算：名义只能分类、顺序能排序、区间能算差、比例能算倍。判断用哪把尺子，就问它能做到哪一级——这是试卷 Q1(b) 的直接考点。

![[attachments/Ch1-P32-Measurement-Scales.png]]
（PDF P32 原生页面：四种尺度总览）

> [!example] 🖼️ 图讲解
> **图里是什么**：四种尺度的总览图，把 Nominal、Ordinal、Interval、Ratio 并列展示。
> **怎么理解**：按能力从弱到强读——**分类 → 排序 → 算差 → 算倍**。每升一级多一种合法运算。考试问"用哪把尺子"，就问它能做到哪一级。

**考点提醒**：名贴标签、序排座、区间算差、比例算倍——这是试卷 Q1(b) 的直接考点。
#### 1.6.2 Nominal 名义尺度（P33）

##### 定义

**Definition: categorizes data without a meaningful order——只分类、无顺序**。只有标签或名字（labels or names only），无内在排名，不能做算术。例子：Gender (Male, Female, Other)、Blood Type (A, B, AB, O)、Country of Origin。


**Mode、Frequency counts、Chi-square tests——众数、频数、卡方检验**。名义尺度连排序都不合法，血型 A 不比 B 大。

![[attachments/Ch1-P33-Nominal.png]]
（PDF P33 原生页面：名义尺度）

> [!example] 🖼️ 图讲解
> **图里是什么**：Nominal scale 定义页，强调 "categorizes data without a meaningful order"，配 Gender、Blood Type、Country 例子。
> **怎么理解**：名义尺度只做一件事——**贴标签**。类别之间没有高低，能做的运算只有计数和求众数。

**考点提醒**：名义尺度唯一合法运算是计数和众数，别拿类别编号做加减。

#### 1.6.3 Ordinal 顺序尺度（P35–P36）

**Definition: categorizes data with a meaningful order but without equal intervals——有顺序，但间距不相等**。能排中位数和百分位，不能用均值。例子：Education Level (High School < Bachelor < Master < PhD)、Customer Satisfaction (Poor, Fair, Good, Excellent)、Ranking (1st, 2nd, 3rd)。

**Likert scale 李克特量表是典型 ordinal 例子（P36）**。Strongly Agree → Strongly Disagree 排成五档并标出正负两端，档位有高低但真实差距不等。可用分析：Median、percentile、非参数检验 Mann-Whitney U。

![[attachments/Ch1-P35-Ordinal.png]]
（PDF P35 原生页面：顺序尺度）

> [!example] 🖼️ 图讲解
> **图里是什么**：Ordinal scale 定义页，强调 "meaningful order but without equal intervals"，给出 Education Level、Satisfaction、Ranking 等例子。
> **怎么理解**：顺序尺度比名义多了一层**排序能力**，但少了**等距保证**。能说"谁更靠前"，不能说"差了多少"。

![[attachments/Ch1-P36-Likert.png]]
（PDF P36 原生页面：Likert 量表例子）

> [!example] 🖼️ 图讲解
> **图里是什么**：左侧 Likert 量表五个色块从 Strongly Agree 到 Strongly Disagree；右侧 "How many email messages do you receive each day?" 选项 1–5 档。
> **怎么理解**：两个顺序尺度实例。都能排序，但档与档真实差距不相等——这就是 ordinal 不能做精确算术的直观原因。

**考点提醒**：Ordinal 有顺序但间距不均，别因为能排 1、2、3 就去做减法；Likert 的 1–5 分严格说是顺序数据。

#### 1.6.4 Interval 区间尺度（P38–P39）

**Ranks data and precise differences between units of measure do exist**。however, there is NO MEANINGFUL ZERO——能排名、差值精确，但没有有意义的零点。有顺序、方向、精确差值，距离有意义且相等，但没有真零点或固定起点。

**Zero degrees Fahrenheit does not mean total absence of temperature**。Zero decibels does not mean no sound；35°C 与 36°C 差 1 度有意义。因为零点人为，所以不能说倍数——20°C 不是 10°C 的两倍热。

![[attachments/Ch1-P38-Interval.png]]
（PDF P38 原生页面：区间尺度）

> [!example] 🖼️ 图讲解
> **图里是什么**：Interval scale 定义页，红字强调 "NO MEANINGFUL ZERO"，并说明 gaps comparable、shows order/direction/exact differences。
> **怎么理解**：区间尺度是**能力很强的尺子但有缺陷**——能排序、能算精确差值，唯独零点是人为定的，导致"倍数"说法失效。

![[attachments/Ch1-P39-Interval-Examples.png]]
（PDF P39 原生页面：区间尺度例子）

> [!example] 🖼️ 图讲解
> **图里是什么**：三个例子——0°F 不是没温度、0 分贝不是没声音、35°C 与 36°C 差 1 度有意义。
> **怎么理解**：前两个说明**零点人为**，第三个说明**差值真实**。一正一反，把 interval 的两个特征讲透。

**考点提醒**：0°C 不代表没温度（interval），所以 20°C 不能说成 10°C 的"两倍热"。

#### 1.6.5 Ratio 比例尺度（P41）

**Possesses all characteristics of interval measurement and there EXISTS A TRUE ZERO——具备区间尺度全部特点，且存在真零点**。True zero exists when the same variable is measured on two different members of the population——真零点指"完全没有"该属性。For ratio data both differences and ratios are interpretable——差值与倍数都可解释。

![[attachments/Ch1-P41-Ratio.png]]
（PDF P41 原生页面：比例尺度）

> [!example] 🖼️ 图讲解
> **图里是什么**：Ratio scale 定义页，强调 "EXISTS A TRUE ZERO"，并说明 differences and ratios are both interpretable。
> **怎么理解**：比例尺度是**最强的尺子**——包含区间尺度的全部能力，再加真零点，于是倍数也成立。判断方法：问"0 是不是代表完全没有"，0 元、0 kg 都是。

**考点提醒**：Interval 没真零点、Ratio 有——0 元就是没钱（ratio），0°C 不是没温度（interval）。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#1.2 四把"尺子"：测量尺度 Levels of Measurement|1.2 四把尺子]]：旧笔记的四把尺子表与本节一一对应。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 1（12 分）|试卷 Q1]]：题目让 pick the measurement scale，直接考本节。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w107|Nominal]] · [[98-必备单词总表#^w113|Ordinal]] · [[98-必备单词总表#^w075|Interval]] · [[98-必备单词总表#^w137|Ratio]] · [[98-必备单词总表#^w082|Likert]] · [[98-必备单词总表#^w084|Mann-Whitney U]] · [[98-必备单词总表#^w162|Strongly Agree]] · [[98-必备单词总表#^w104|Neutral]] · [[98-必备单词总表#^w163|Strongly Disagree]] · [[98-必备单词总表#^w015|Blood Type]] · [[98-必备单词总表#^w048|Education Level]] · [[98-必备单词总表#^w136|Ranking]]

#### 本节原文翻译（P32–P41）

**四把尺子总览（P32）**

- Measurement scales define how data is categorized, ranked and quantified — 测量尺度定义数据如何被分类、排序、量化。
- Different statistical methods apply to different measurement scales — 不同尺度用不同统计方法。
- Four levels: Nominal, Ordinal, Interval, Ratio — 四层尺度。

**Nominal 名义尺度（P33）**

- Definition: categorizes data without a meaningful order — **只分类、无顺序**。
- Characteristics: labels or names only; no inherent ranking; no arithmetic operations possible — 只有标签；无内在排名；不能做算术。
- Examples: Gender (Male, Female, Other); Blood Type (A, B, AB, O); Country of Origin — 性别、血型、国籍。
- Analysis: Mode, Frequency counts, Chi-square tests — 众数、频数、卡方检验。

**Ordinal 顺序尺度（P35–P36）**

- Definition: categorizes data with a meaningful order but without equal intervals — **有顺序，但间距不相等**。
- Characteristics: ordered categories; differences between values are not uniform; cannot perform precise arithmetic — 类别有序；差距不均匀；不能精确算术。
- Examples: Education Level; Customer Satisfaction; Ranking — 学历、满意度、比赛名次。
- Analysis: Median, percentile, non-parametric test (Mann-Whitney U) — 中位数、百分位、Mann-Whitney U 检验。
- Likert scale 李克特量表是典型 ordinal 例子（P36）。

**Interval 区间尺度（P38–P39）**

- Ranks data and precise differences between units of measure do exist; however, there is NO MEANINGFUL ZERO — 能排名、差值精确，但没有有意义的零点。
- The gaps between numbers are comparable, unlike ordinal data — 与顺序尺度不同，数值间距可比。
- Shows order, direction and exact differences; distances are meaningful and equal — 有顺序、方向、精确差值。
- No true zero point or fixed beginning — 没有真零点或固定起点。
- Zero degrees Fahrenheit does not mean total absence of temperature；Zero decibels does not mean no sound — 0°F 不是没温度，0 分贝不是没声音。

**Ratio 比例尺度（P41）**

- Possesses all characteristics of interval measurement and there EXISTS A TRUE ZERO — 具备区间尺度全部特点，**且存在真零点**。
- True zero exists when the same variable is measured on two different members of the population — 真零点指"完全没有"该属性。
- For ratio data both differences and ratios are interpretable — 差值与倍数都可解释。
- The zero point indicates the absence of whatever property is being measured — 0 表示所测属性不存在。

### 1.7 按变量个数看数据：Univariate / Bivariate / Multivariate（P45–P52）

#### 1.7.1 分类标准：同时分析几个变量（P45）

**Data analysis involves examining datasets to extract insights and patterns——按变量个数分：Univariate（single 一个）、Bivariate（two 两个）、Multivariate（more**。than two 三个及以上）。判断标准是"这次分析同时用到几个变量"，不是数据集有几列。

**Qualitative/Quantitative 按变量性质分，uni/bi/multivariate 按分析个数分，两者正交可组合（"单变量定性数据"用频数表，"双变量定量数据"用散点图）**。

**考点提醒**：一看分布、二看关系、三看交互。作业 Q1(b) 选统计量与图形，第一步就是数变量个数。

#### 1.7.2 Univariate 单变量（P47）

**Definition: data with only one variable——只有一个变量**。Purpose: summarizing and understanding the distribution of a single variable——概括并理解一个变量的分布。常用技术：Measures of Central Tendency (Mean, Median, Mode)、Measures of Dispersion (Variance, Standard Deviation, Range)、Data Visualization (Histograms, Box Plots, Bar Charts)。例子：学生身高、店铺月销售额、每日气温。

![[attachments/Ch1-P47-Univariate.png]]
（PDF P47 原生页面：单变量数据）

> [!example] 🖼️ 图讲解
> **图里是什么**：Univariate data 定义页，强调一次只分析一个变量。
> **怎么理解**：单变量分析只回答"这个变量的数据长什么样"。工具是直方图、箱线图、茎叶图，指标是均值/中位数/众数/方差/偏度。第二章前半全是它的内容。

**考点提醒**：Bivariate 是"两个数值变量看关系"（散点图/相关），别和"一个变量分两组"混。

#### 1.7.3 Multivariate 多变量（P49）

**Definition: data involving three or more variables——三个及以上变量**。Purpose: understanding complex relationships and interactions among multiple variables——理解多变量间复杂关系与交互。常用技术：Multivariate Regression、Principal Component Analysis (PCA)、Cluster Analysis。例子：Customer demographics (Age, Income, Spending Habits)、Weather forecasting (Temperature, Humidity, Wind Speed, Air Pressure)、Disease diagnosis。

![[attachments/Ch1-P49-Multivariate.png]]
（PDF P49 原生页面：多变量数据）

> [!example] 🖼️ 图讲解
> **图里是什么**：Multivariate data 定义页，强调同时考察多个变量。
> **怎么理解**：多变量分析回答"多个变量联合起来是什么关系"，比双变量更进一步：能控制混杂因素。本课只要求概念识别，不要求会算。

**考点提醒**：Multivariate 要 3 个及以上；2 个叫 bivariate，不叫 multivariate。

#### 1.7.4 Summary 三类对照（P51）

**Univariate 看一个量（sales revenue、height），Bivariate 看两个量的关系（study hours vs exam scores），Multivariate 同时看多个**。Choosing the appropriate analysis method depends on the number of variables and the research question——方法选择取决于变量个数与研究问题。

![[attachments/Ch1-P51-Summary.png]]
（PDF P51 原生页面：三类数据总结）

> [!example] 🖼️ 图讲解
> **图里是什么**：三类数据的总结页，把 Univariate、Bivariate、Multivariate 放在一起对照。
> **怎么理解**：复习看这一页就能回忆分类标准——**同时分析几个变量**。注意与 1.5 的"定性/定量"区分：那是按性质分，这是按个数分，两条线独立。

**考点提醒**：这是按变量个数分，与 1.5 的按性质分是两条线。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#1.6 按变量个数分：单变量、双变量、多变量 Univariate / Bivariate / Multivariate|1.6 按变量个数分]]：旧笔记的变量个数表可直接对照。
> - [[02-第二章-描述性统计（PDF精讲）#2.9 双变量可视化：散点图与相关（P94–P97）|第二章 2.9 散点图与相关]]：双变量怎么画图，第二章接着讲。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w172|Univariate]] · [[98-必备单词总表#^w014|Bivariate]] · [[98-必备单词总表#^w102|Multivariate]] · [[98-必备单词总表#^w067|Histograms]] · [[98-必备单词总表#^w007|Bar Charts]] · [[98-必备单词总表#^w016|Box Plots]] · [[98-必备单词总表#^w022|Cluster Analysis]] · [[98-必备单词总表#^w089|Measures of Central Tendency]] · [[98-必备单词总表#^w090|Measures of Dispersion]] · [[98-必备单词总表#^w036|Data Visualization]]

#### 本节原文翻译（P45–P52）

**分类标准（P45）**

- Data analysis involves examining datasets to extract insights and patterns — 数据分析就是检查数据集、挖出洞见与模式。
- Based on the number of variables analyzed: Univariate (single), Bivariate (two), Multivariate (more than two) — 按变量个数分：单变量、双变量、多变量。

**Univariate 单变量（P47）**

- Definition: data with only one variable — 只有一个变量。
- Purpose: summarizing and understanding the distribution of a single variable — 概括并理解一个变量的分布。
- Common techniques: Measures of Central Tendency; Measures of Dispersion; Data Visualization — 集中趋势、离散程度、直方图/箱线图/条形图。
- Examples: Height of students in a class; Monthly sales revenue of a store; Temperature recorded each day — 学生身高、店铺月销售额、每日气温。

**Multivariate 多变量（P49）**

- Definition: data involving three or more variables — 三个及以上变量。
- Purpose: understanding complex relationships and interactions among multiple variables — 理解多变量间复杂关系与交互。
- Common techniques: Multivariate Regression; Principal Component Analysis (PCA); Cluster Analysis — 多元回归、主成分分析、聚类分析。
- Examples: Customer demographics; Weather forecasting; Disease diagnosis — 客户画像、天气预报、疾病诊断。

**Summary 三类对照（P51）**

- Univariate: focuses on a single variable (e.g., sales revenue, height) — 单变量看一个量。
- Bivariate: examines the relationship between two variables (e.g., study hours vs exam scores) — 双变量看两个量的关系。
- Multivariate: analyzes multiple variables simultaneously — 多变量同时看多个。
- Choosing the appropriate analysis method depends on the number of variables and the research question — 方法选择取决于变量个数与研究问题。

### 1.8 时间序列 vs 非时间序列（P53–P57）

#### 1.8.1 时间序列数据（P54）

##### 定义：按时间顺序、按固定间隔记录的数据。

**Definition: data points collected or recorded sequentially over time at specific intervals——按时间顺序、按固定间隔记录的数据**。Key feature: Time is an explicit dimension (e.g., daily, monthly, yearly)——时间是明确的维度。例子：stock prices (daily closing price)、monthly unemployment rates、hourly temperature readings。画折线图，横轴是时间。

![[attachments/Ch1-P54-Time-Series.png]]
（PDF P54 原生页面：时间序列定义）

> [!example] 🖼️ 图讲解
> **图里是什么**：Time series data 定义页，强调数据按时间顺序收集。
> **怎么理解**：时间序列的**顺序不可打乱**，因为时间本身就是信息。判断秘诀：打乱行的顺序会不会丢信息？会丢就是时间序列。

**考点提醒**：时间序列一定有明确时间轴；打乱顺序会丢信息。

#### 1.8.2 四大特征（P55）

**Trend 趋势是长期上升/下降（rising GDP）**。Seasonality 季节性是固定周期的规律波动（holiday sales spikes）。抓"长期 vs 短期"和"固定 vs 不固定"两个维度区分。


**Cyclicity 周期性是不规则的长期起伏（economic cycles）**。Autocorrelation 自相关是过去值影响未来值。难点是 handling missing data and irregular intervals（缺失值、时间间隔不均匀）。

![[attachments/Ch1-P55-TS-Characteristics.png]]
（PDF P55 原生页面：时间序列四大特征）

> [!example] 🖼️ 图讲解
> **图里是什么**：列出时间序列的四大特征——趋势、季节、周期、不规则波动。
> **怎么理解**：**趋势**看长期方向，**季节**是固定短周期（一年内），**周期**是非固定长周期，**不规则**是随机噪声。考试归类时抓"固定 vs 不固定"和"长期 vs 短期"。

**考点提醒**：Seasonality 是固定周期（每年节假日），Cyclicity 是不规则长期起伏（经济周期），别混。

#### 1.8.3 非时间序列数据（P56）

**Definition: data collected at a single point in time (no temporal dimension)——在单一时间点收集，没有时间维度**。Key feature: focuses on variability across subjects, not time——关心个体之间的差异，不是随时间的变化。例子：survey of student grades in a semester (snapshot)、census data、customer satisfaction scores collected once。画条形图，横轴是类别没有时间轴。

![[attachments/Ch1-P56-Non-Time-Series.png]]
（PDF P56 原生页面：非时间序列数据）

> [!example] 🖼️ 图讲解
> **图里是什么**：Non-time series data 定义页，说明观测之间没有时间顺序。
> **怎么理解**：非时间序列**打乱顺序无所谓**，比如一次考试的全班成绩。看不到趋势和季节，只看分布和相关。这页和上一页对照记最清楚。

**考点提醒**：趋势季节周期自相关；有轴才算时间序列。只在一个时间点收集的横截面数据不是时间序列。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#1.7 时间序列 vs 非时间序列 Time Series vs Non-time Series|1.7 时间序列 vs 非时间序列]]：旧笔记列了同样四特征，本节补上 PPT 原页。
> - [[02-第二章-描述性统计（PDF精讲）#2.12 EDA：线性性、残差、齐性、正态性（P110–P135）|第二章 2.12 EDA]]：时间序列的线性性检查在第二章展开。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w169|Time series data]] · [[98-必备单词总表#^w108|Non-time series data]] · [[98-必备单词总表#^w170|Trend]] · [[98-必备单词总表#^w147|Seasonality]] · [[98-必备单词总表#^w032|Cyclicity]] · [[98-必备单词总表#^w004|Autocorrelation]] · [[98-必备单词总表#^w106|noise]] · [[98-必备单词总表#^w033|daily closing price]] · [[98-必备单词总表#^w019|census data]]

#### 本节原文翻译（P54–P56）

**时间序列数据（P54）**

- Definition: data points collected or recorded sequentially over time at specific intervals — 按时间顺序、按固定间隔记录的数据。
- Key feature: Time is an explicit dimension (e.g., daily, monthly, yearly) — **时间是明确的维度**。
- Examples: stock prices (daily closing price); monthly unemployment rates; hourly temperature readings — 每日股价、每月失业率、每小时气温。
- Visual: line graph of stock prices over time — 画折线图（横轴是时间）。

**四大特征（P55）**

- Trend: long-term increase/decrease (e.g., rising GDP) — **趋势**：长期上升/下降。
- Seasonality: regular patterns (e.g., holiday sales spikes) — **季节性**：固定周期的规律波动。
- Cyclicity: irregular fluctuations (e.g., economic cycles) — **周期性**：不规则的长期起伏。
- Autocorrelation: past values influence future values — **自相关**：过去值影响未来值。
- Challenge: handling missing data and irregular intervals — 难点：缺失值、时间间隔不均匀。
- Visual: annotated time series graph showing trend, seasonality, and noise — 标注了趋势、季节性与噪声的图。

**非时间序列数据（P56）**

- Definition: data collected at a single point in time (no temporal dimension) — 在**单一时间点**收集，没有时间维度。
- Key feature: focuses on variability across subjects, not time — 关心**个体之间**的差异，不是随时间的变化。
- Examples: survey of student grades in a semester (snapshot); census data; customer satisfaction scores collected once — 学期成绩快照、人口普查、一次性满意度评分。
- Visual: bar chart of survey responses (no time axis) — 画条形图（横轴是类别，没有时间轴）。

## 2. 费曼自测题（本章）

<details>
<summary>Q1. 描述统计和推断统计最大的区别是什么？（点开看答案）</summary>

描述统计只概括手里的数据（mean / median / 图）；推断统计用样本推总体，要用到概率（估计、假设检验、预测）。
</details>

<details>
<summary>Q2. 学号 20240001 是定量数据吗？为什么？</summary>

不是。它只是标签（nominal），"平均学号"没意义。判断秘诀：求平均值有没有意义。
</details>

<details>
<summary>Q3. 摄氏度和身高分别用哪把尺子？能算倍数吗？</summary>

摄氏度是 interval（无真零点，不能算倍数）；身高是 ratio（有真零点，能算倍数）。
</details>

<details>
<summary>Q4. 时间序列的四个特征分别是什么？</summary>

Trend 趋势、Seasonality 季节性、Cyclicity 周期性、Autocorrelation 自相关。
</details>

## 3. 自检清单

- [ ] 能说出统计学定义与两大分支。
- [ ] 能区分定性/定量、离散/连续，并知道判断秘诀。
- [ ] 能说出四把尺子各自能做什么运算。
- [ ] 能分清总体/样本/参数/统计量。
- [ ] 能说出单变量、双变量、多变量的研究重点。
- [ ] 能说出时间序列四大特征。