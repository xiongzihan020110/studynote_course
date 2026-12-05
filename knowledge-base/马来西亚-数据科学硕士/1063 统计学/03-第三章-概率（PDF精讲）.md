---
title: 03 第三章 概率
aliases:
  - Probability
  - Chapter 3
tags:
  - MCST1063
  - 第03章
course: MCST1063 Statistics for Data Science
source: Chapter 3.pdf
status: 已完成核对
created: 2026-12-05
updated: 2026-12-05
---

# 03 第三章 概率（Probability）

> [!abstract] 一句话概括
> 第三章教你**面对不确定**：用 0 到 1 的数字表达把握有多大，从样本空间出发，学会条件概率、独立事件、贝叶斯定理和二项分布。

学完你能做到：

- 说出随机试验、结果、样本空间、事件、随机变量的定义。
- 用补集、并集、交集、互斥算基本概率。
- 分清条件概率 $P(A|B)$ 与独立事件，避免方向写反。
- 用全概率公式与贝叶斯定理做"由结果反推原因"的题。
- 识别二项分布四个条件并套公式算概率、均值、方差。

配套复习（双链）：[[期中复习-MCST1063_三章知识点_小白通俗讲解|三章知识点·小白通俗讲解]] · [[期中复习-MCST1063_两套试题_逐题翻译与完整答案|两套试题·逐题翻译与完整答案]]

## 📖 本章导航

  - [[#3.1 概率的地基：随机试验、样本空间、事件与概率规则（P4–P9）|3.1 概率的地基：随机试验、样本空间、事件与概率规则]]
  - [[#3.2 互斥、补集、并集与交集（P10–P17）|3.2 互斥、补集、并集与交集]]
  - [[#3.3 条件概率与乘法法则（P18–P26）|3.3 条件概率与乘法法则]]
  - [[#3.4 独立事件（P28–P31）|3.4 独立事件]]
  - [[#3.5 贝叶斯定理：从结果反推原因（P33–P40）|3.5 贝叶斯定理：从结果反推原因]]
  - [[#3.6 二项分布：伯努利试验的成功次数（P43–P49）|3.6 二项分布：伯努利试验的成功次数]]

## 📋 PPT 页码对照表

> [!note]- 点击展开：Chapter 3 PDF 逐页对照表（61 页）
> **用法**：左边是 PDF 页码，右边是这份笔记里对应的小节；仅标题/图的页如实标注。
> | PDF 页 | 页面内容 | 笔记对应 |
> |---|---|---|
> | P1 | 封面 Chapter 3: Probability | 封面 |
> | P2 | CHAPTER CONTENT 目录 | 本章导航 |
> | P3 | Overview of probability 分隔页 | 仅标题 |
> | P4 | Basic concept：variability 与不确定性 | [[#3.1 概率的地基：随机试验、样本空间、事件与概率规则（P4–P9）\|3.1]] |
> | P5 | Plan-do-study-act 与概率模型 | [[#3.1 概率的地基：随机试验、样本空间、事件与概率规则（P4–P9）\|3.1]] |
> | P6 | Notation：random experiment / outcome space / sample space | [[#3.1 概率的地基：随机试验、样本空间、事件与概率规则（P4–P9）\|3.1]] |
> | P7 | 图页 | 仅图 |
> | P8 | Example 1 血型频数分布 | [[#3.1 概率的地基：随机试验、样本空间、事件与概率规则（P4–P9）\|3.1]] |
> | P9 | Example 1 solution | [[#3.1 概率的地基：随机试验、样本空间、事件与概率规则（P4–P9）\|3.1]] |
> | P10 | Mutual exclusive | [[#3.2 互斥、补集、并集与交集（P10–P17）\|3.2]] |
> | P11 | Properties of probability 符号 | [[#3.2 互斥、补集、并集与交集（P10–P17）\|3.2]] |
> | P12 | 图页 | 仅图 |
> | P13 | Example 2 住院天数 | [[#3.2 互斥、补集、并集与交集（P10–P17）\|3.2]] |
> | P14 | Example 2 solution | [[#3.2 互斥、补集、并集与交集（P10–P17）\|3.2]] |
> | P15 | Union and intersection | [[#3.2 互斥、补集、并集与交集（P10–P17）\|3.2]] |
> | P16 | 图页 | 仅图 |
> | P17 | 图页 | 仅图 |
> | P18 | Conditional probability 分隔页 | 仅标题 |
> | P19 | 条件概率与乘法法则公式 | [[#3.3 条件概率与乘法法则（P18–P26）\|3.3]] |
> | P20 | 图页 | 仅图 |
> | P21 | Example 3 违规停车罚单 | [[#3.3 条件概率与乘法法则（P18–P26）\|3.3]] |
> | P22 | Example 3 solution | [[#3.3 条件概率与乘法法则（P18–P26）\|3.3]] |
> | P23 | Example 4 性别与参战调查 | [[#3.3 条件概率与乘法法则（P18–P26）\|3.3]] |
> | P24 | Example 4 solution | [[#3.3 条件概率与乘法法则（P18–P26）\|3.3]] |
> | P25 | Example 5 素食与性别 | [[#3.3 条件概率与乘法法则（P18–P26）\|3.3]] |
> | P26 | Example 5 solution | [[#3.3 条件概率与乘法法则（P18–P26）\|3.3]] |
> | P27 | 图页 | 仅图 |
> | P28 | Independent events 分隔页 | 仅标题 |
> | P29 | 独立事件定义 | [[#3.4 独立事件（P28–P31）\|3.4]] |
> | P30 | Example 6 压力调查 | [[#3.4 独立事件（P28–P31）\|3.4]] |
> | P31 | Example 6 solution | [[#3.4 独立事件（P28–P31）\|3.4]] |
> | P32 | 图页 | 仅图 |
> | P33 | Bayes theorem 分隔页 | 仅标题 |
> | P34 | Thomas Bayes 生平 | [[#3.5 贝叶斯定理：从结果反推原因（P33–P40）\|3.5]] |
> | P35 | 图页 | 仅图 |
> | P36 | 图页 | 仅图 |
> | P37 | Basic concept 公式 | [[#3.5 贝叶斯定理：从结果反推原因（P33–P40）\|3.5]] |
> | P38 | Bayes' rule 两事件/多事件 | [[#3.5 贝叶斯定理：从结果反推原因（P33–P40）\|3.5]] |
> | P39 | Example 7 巴氏涂片假阳性 | [[#3.5 贝叶斯定理：从结果反推原因（P33–P40）\|3.5]] |
> | P40 | Example 7 solution | [[#3.5 贝叶斯定理：从结果反推原因（P33–P40）\|3.5]] |
> | P41 | 图页 | 仅图 |
> | P42 | 图页 | 仅图 |
> | P43 | Binomial distribution 分隔页 | 仅标题 |
> | P44 | 25 名新生儿的提问 | [[#3.6 二项分布：伯努利试验的成功次数（P43–P49）\|3.6]] |
> | P45 | 二项分布定义、公式、均值方差 | [[#3.6 二项分布：伯努利试验的成功次数（P43–P49）\|3.6]] |
> | P46 | Example 8 元件抗冲击 | [[#3.6 二项分布：伯努利试验的成功次数（P43–P49）\|3.6]] |
> | P47 | Example 8 solution | [[#3.6 二项分布：伯努利试验的成功次数（P43–P49）\|3.6]] |
> | P48 | Example 9 抛硬币四次 | [[#3.6 二项分布：伯努利试验的成功次数（P43–P49）\|3.6]] |
> | P49 | Example 9 solution | [[#3.6 二项分布：伯努利试验的成功次数（P43–P49）\|3.6]] |
> | P50 | 图页 | 仅图 |
> | P51 | 图页 | 仅图 |
> | P52 | 图页 | 仅图 |
> | P53 | 图页 | 仅图 |
> | P54 | 图页 | 仅图 |
> | P55 | 图页 | 仅图 |
> | P56 | 图页 | 仅图 |
> | P57 | 图页 | 仅图 |
> | P58 | 图页 | 仅图 |
> | P59 | 图页 | 仅图 |
> | P60 | 图页 | 仅图 |
> | P61 | Thank you | 结束页 |

## 1. 概率基础与规则

### 3.1 概率的地基：随机试验、样本空间、事件与概率规则（P4–P9）

#### 3.1.1 Notation 记号（P6）

##### 定义：统计学处理数据的收集与分析。

**The discipline of statistics deals with the collection and analysis of data — 统计学处理数据的收集与分析**。

**随机试验的记号**：Random experiment 是结果无法事先确定的试验；outcome（结果）是一次具体发生的事；sample space（样本空间 N）是所有可能结果的集合。注意 outcome 是"掷出 3"这一次，sample space 是"{1,2,3,4,5,6}"这整组，别混为一谈。

**血型例子的概率计算**：50 人里 O 型 21、A 型 22、B 型 5、AB 型 2。概率就是频数比总数：P(O)=21/50；P(A or B)=22/50+5/50=27/50（A、B 互斥可直接加）；P(neither A nor O)=1−P(A∪O)=23/50，用补集思路把 B 和 AB 一起收进来；P(not AB)=1−2/50=24/25。试卷 Q4(a)(c)、作业 Q5(a) 都从这类频数表出发。

##### 定义：统计学家仍想找模式。

**Despite variability of the results, a statistician tries to find a pattern — 尽管结果有波动，统计学家仍想找模式**。

##### 定义：不是所有数据都贴合模式。

**Due to 'noise', not all data fit into the pattern — 因为有"噪声"，不是所有数据都贴合模式**。

##### 定义：合适的统计方法帮我们理解自带波动的数据。

**Variability: proper statistical methods can help us understand data collected under inherent variability — 变异性：合适的统计方法帮我们理解自带波动的数据**。

**统计为什么需要概率**：统计处理数据的收集与分析，但结果自带 variability（变异性）和 noise（噪声）——同样的人量两次血压都不同，不是所有数据都贴合模式。统计学家仍要在波动中找 pattern，合适的统计方法帮我们理解这种"自带波动"的数据。因为波动，很多决策天然带不确定性：疫苗有效性、下雨概率、污染是否减少，都不是非黑即白。

##### 定义：很多决策带不确定性。

**Because of variability, many decisions involve uncertainties — 因为有波动，很多决策带不确定性**。

例子：medical research（新冠疫苗有效性）、meteorologist（下雨概率）、environmental（污染是否减少）。

##### 定义：循环的一环。

**Statistics is part of important "plan-do-study-act" cycle — 统计是"计划—执行—研究—行动"循环的一环**。

##### 定义：计划并执行调查。

**Questions are raised and investigations planned and carried out — 提出问题、计划并执行调查**。

**统计在决策循环中的位置**：统计是 plan-do-study-act 循环的一环——提出问题、计划并执行调查、研究分析数据、据结果调整行动。要把复杂数据读懂，光靠描述不够，必须用 probability 和数学模型，这正是第三章的主题。

##### 定义：数据被研究与分析。

**The resulting data are studied and analyzed — 数据被研究与分析**。

##### 定义：需要概率与数学模型才能读懂复杂数据。

**Appropriate probability and mathematical models are required to make sense out of complicated data sets — 需要概率与数学模型才能读懂复杂数据**。

##### 定义：结果无法事先确定。

**Random experiments: outcome that cannot be predicted with certainty — 随机试验：结果无法事先确定**。

##### 定义：所有结果的集合。

**Outcome space: collection of all outcomes — 结果空间：所有结果的集合**。

##### 定义：所有可能结果的集合。

**Sample space or space N: collection of every possible outcomes — 样本空间：所有可能结果的集合**。

![[attachments/Ch3-P06-Notation.png]]
（PDF P6 原生页面：随机试验、结果空间、样本空间）

> [!example] 🖼️ 图讲解
> **图里是什么**：三个基础记号——Random experiment（结果不能确定）、Outcome space（所有结果集合）、Sample space N（所有可能结果集合）。
> **怎么理解**：掷骰子一次，"掷出 3"是 outcome，"{1,2,3,4,5,6}"才是 sample space。一个是单次结果，一个是全部结果的集合，别把单个结果当成样本空间。

#### 3.1.2 Example 1 血型（P8–P9）

##### 定义：型 21。

**A sample of 50 people: 21 type O, 22 type A, 5 type B, 2 type AB — 50 人：O 型 21、A 型 22、B 型 5、AB 型 2**。

##### 定义：血型频数分布。

**Frequency distribution: A 22, B 5, AB 2, O 21, Total 50**。 — 血型频数分布：A 型 22 人、B 型 5 人、AB 型 2 人、O 型 21 人，共 50 人。

##### 定义：a. $P(O)=f/n=21/50$。

**a. $P(O)=f/n=21/50$**。

##### 定义：型或 B 型的概率是两者相加。

**b. $P(A\text{ or }B)=P(A)+P(B)=22/50+5/50=27/50$**。 — A 型或 B 型的概率是两者相加。

##### 定义：既不是 A 型也不是 O 型。

**c. $P(\text{neither A nor O})=1-(5/50+22/50)=23/50$**。 — 既不是 A 型也不是 O 型，用 1 减去两者概率。

##### 定义：不是 AB 型的概率等于 1 减去 AB 型概率。

**d. $P(\text{not AB})=1-P(AB)=1-2/50=48/50=24/25$**。 — 不是 AB 型的概率等于 1 减去 AB 型概率。

![[attachments/Ch3-P08-Example1-Blood.png]]
（PDF P8 原生页面：血型频数分布）

> [!example] 🖼️ 图讲解
> **图里是什么**：50 人血型频数分布表——O 21、A 22、B 5、AB 2，总计 50。
> **怎么理解**：这是全章概率计算的起点。每一行频数除以总数 50 就是该血型的概率。先看懂表，后面四问都只是"取哪几行相加"的问题。



![[attachments/Ch3-P09-Example1-Solution.png]]
（PDF P9 原生页面：血型概率答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：血型例子的四问答案：P(O)=21/50，P(A or B)=27/50，P(neither A nor O)=23/50，P(not AB)=24/25。
> **怎么理解**：四问对应四种基本操作——直接取频数、互斥相加、补集、补集。"neither A nor O"用 1−P(A∪O)，把 B 和 AB 一起收进来，比逐行相加快。

**考点提醒**：**Outcome 是一次具体结果，Sample space 是所有结果的集合**；别把"掷出 3"当成样本空间。**"neither A nor O" 是补集思路**：$1-P(A\cup O)$，别漏掉 B 与 AB。概率就是"在全部可能里，我关心的那部分占多大比例"。记忆口诀：随机试验结果不定，样本空间全收集；概率等于频数比总数。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.0 先认清几个"地基"概念 The Building Blocks|3.0 地基概念]]：旧笔记列了 random experiment / sample space / event / random variable，本节是 PPT 原始记号。
> - [[01-第一章-数据分析导论（PDF精讲）#1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic（P21–P24）|第一章 1.3 统计学术语]]：第一章的 Probability 术语在这里正式展开。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w133|Random experiment]] · [[98-必备单词总表#^w144|Sample space]] · [[98-必备单词总表#^w114|Outcome]] · [[98-必备单词总表#^w115|Outcome space]] · [[98-必备单词总表#^w173|variability]]




#### 本节原文翻译（P4–P9）

**Notation 记号（P6）**

- The discipline of statistics deals with the collection and analysis of data — 统计学处理数据的收集与分析。
- Despite variability of the results, a statistician tries to find a pattern — 尽管结果有波动，统计学家仍想找模式。
- Due to 'noise', not all data fit into the pattern — 因为有"噪声"，不是所有数据都贴合模式。
- Variability: proper statistical methods can help us understand data collected under inherent variability — **变异性**：合适的统计方法帮我们理解自带波动的数据。
- Because of variability, many decisions involve uncertainties — 因为有波动，很多决策带不确定性。
- 例子：medical research（新冠疫苗有效性）、meteorologist（下雨概率）、environmental（污染是否减少）。
- Statistics is part of important "plan-do-study-act" cycle — 统计是"计划—执行—研究—行动"循环的一环。
- Questions are raised and investigations planned and carried out — 提出问题、计划并执行调查。
- The resulting data are studied and analyzed — 数据被研究与分析。
- Appropriate probability and mathematical models are required to make sense out of complicated data sets — 需要概率与数学模型才能读懂复杂数据。
- Random experiments: outcome that cannot be predicted with certainty — **随机试验**：结果无法事先确定。
- Outcome space: collection of all outcomes — **结果空间**：所有结果的集合。
- Sample space or space N: collection of every possible outcomes — **样本空间**：所有可能结果的集合。

**Example 1 血型（P8–P9）**

- A sample of 50 people: 21 type O, 22 type A, 5 type B, 2 type AB — 50 人：O 型 21、A 型 22、B 型 5、AB 型 2。
- Frequency distribution: A 22, B 5, AB 2, O 21, Total 50。 — 血型频数分布：A 型 22 人、B 型 5 人、AB 型 2 人、O 型 21 人，共 50 人。
- a. $P(O)=f/n=21/50$。
- b. $P(A\text{ or }B)=P(A)+P(B)=22/50+5/50=27/50$。 — A 型或 B 型的概率是两者相加。
- c. $P(\text{neither A nor O})=1-(5/50+22/50)=23/50$。 — 既不是 A 型也不是 O 型，用 1 减去两者概率。
- d. $P(\text{not AB})=1-P(AB)=1-2/50=48/50=24/25$。 — 不是 AB 型的概率等于 1 减去 AB 型概率。

### 3.2 互斥、补集、并集与交集（P10–P17）

#### 3.2.1 Mutually exclusive 互斥（P10）

##### 定义：空集。

**$\phi$: null or empty set — 空集**。

**互斥与对立的区别**：Mutually exclusive 指两事件不能同时发生，此时 P(A∩B)=0，并集概率可以直接相加。但互斥 ≠ 对立（complement）：对立还要求"两者必居其一、概率和为 1"。掷骰子的"1 点"和"2 点"互斥但不对立，"偶数"和"奇数"才是对立。

**住院天数例子的三种问法**：分布是 3 天 15 人、4 天 32 人、5 天 56 人、6 天 19 人、7 天 5 人，共 127。P(x=5) 直接取 56/127；P(x<6) 要把 3、4、5 天加起来；P(x≤4) 取 3、4 天；P(x≥5) 用补集 1−[P(3)+P(4)]。练的就是"或"用加、"至少"用补。

**并集要减交集**：一般情况下 P(A∪B)=P(A)+P(B)−P(A∩B)。减交集是为了避免双重计数——掷骰子"偶数或质数"里，2 既是偶数又是质数，直接相加会把 2 算两次。只有当两事件互斥（交集为 0）时，才退化为直接相加。

##### 定义：是 B 的子集。

**$A\subset B$: A is subset of B — A 是 B 的子集**。

**集合符号是概率的语言**：φ 是空集；A⊂B 表示 A 是 B 的子集；A∪B 是并集（A 或 B 至少一个发生）；A∩B 是交集（两者都发生）；A' 是补集（A 不发生）。把这套符号读熟，后面所有公式都只是这些符号的概率化。

##### 定义：或 B。

**$A\cup B$: union of A and B — 并集（A 或 B）**。

##### 定义：且 B。

**$A\cap B$: intersection of A and B — 交集（A 且 B）**。

##### 定义：的补集。

**$A'$: complement of A — A 的补集（A 不发生）**。

##### 定义：两个事件不可能同时发生。

**Two events cannot occur at the same time — 两个事件不可能同时发生**；此时 $P(A\cap B)=0$，并集概率直接相加。

![[attachments/Ch3-P10-Mutually-Exclusive.png]]
（PDF P10 原生页面：互斥事件）

> [!example] 🖼️ 图讲解
> **图里是什么**：互斥事件图示——两个集合完全不重叠，P(A∩B)=0。
> **怎么理解**：互斥意味着"不可能同时发生"，所以并集概率可以直接相加。但注意互斥≠对立：对立还要求两者概率和为 1，互斥只要求不重叠。

#### 3.2.2 Example 2 住院天数（P13–P14）

##### 定义：天 15 人。

**分布：3 天 15 人、4 天 32 人、5 天 56 人、6 天 19 人、7 天 5 人，总 127**。

##### 定义：a. $P(x=5)$；b. $P(x<6)=P(3。

**a. $P(x=5)$**；b. $P(x<6)=P(3)+P(4)+P(5)$；c. $P(x\le4)=P(3)+P(4)$；d. $P(x\ge5)=1-[P(3)+P(4)]$。

![[attachments/Ch3-P13-Example2-Hospital.png]]
（PDF P13 原生页面：住院天数分布）

> [!example] 🖼️ 图讲解
> **图里是什么**：住院天数分布表——3 天 15 人、4 天 32 人、5 天 56 人、6 天 19 人、7 天 5 人，总 127。
> **怎么理解**：和血型表同一套路，只是变量换成了天数。P(x<6) 要把 3、4、5 天加起来；P(x≥5) 用补集 1−[P(3)+P(4)] 更快。



![[attachments/Ch3-P14-Example2-Solution.png]]
（PDF P14 原生页面：住院天数答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：住院天数四问的计算过程与答案。
> **怎么理解**：重点看"至少/至多"类问题怎么转成补集。P(x≥5)=1−[P(3)+P(4)] 比直接加 5、6、7 天少算一步，考试用补集能省时间也少出错。

#### 3.2.3 Union and intersection 并集与交集（P15–P17）

##### 定义：减去交集避免重复计数。

**一般情况：$P(A\cup B)=P(A)+P(B)-P(A\cap B)$ — 减去交集避免重复计数（avoid double counting）**。

##### 定义：互斥时交集为 0。

**互斥时交集为 0，退化为直接相加**。

![[attachments/Ch3-P15-Union-Intersection.png]]
（PDF P15 原生页面：并集与交集）

> [!example] 🖼️ 图讲解
> **图里是什么**：并集与交集的韦恩图，标注 P(A∪B)=P(A)+P(B)−P(A∩B)。
> **怎么理解**：中间重叠部分在 P(A)+P(B) 里被算了两次，所以要减一次交集。这就是 avoid double counting（避免重复计数）。只有互斥时交集为 0，才不用减。

**考点提醒**：**互斥 ≠ 对立（complement）**：互斥只是不能同时发生，对立还要求"两者必居其一"。**并集要减交集**：$P(A\cup B)=P(A)+P(B)-P(A\cap B)$，除非已知互斥。并集是"或"（A 或 B 至少一个发生），交集是"且"（两个都发生），补集是"不发生"。记忆口诀：或是并、且是交、不发生的叫补；并集减交防重数。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.1 概率的基本规则 Basic Rules of Probability|3.1 概率基本规则]]：旧笔记的补集/并集公式与本节一一对应。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 4（12 分）|试卷 Q4]]：并集与两个反直觉坑的真题。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w103|Mutually exclusive]] · [[98-必备单词总表#^w025|complement]] · [[98-必备单词总表#^w171|Union]] · [[98-必备单词总表#^w074|intersection]] · [[98-必备单词总表#^w110|null set]] · [[98-必备单词总表#^w049|empty set]]




#### 本节原文翻译（P10–P17）

**Mutually exclusive 互斥（P10）**

- $\phi$: null or empty set — 空集。
- $A\subset B$: A is subset of B — A 是 B 的子集。
- $A\cup B$: union of A and B — 并集（A 或 B）。
- $A\cap B$: intersection of A and B — 交集（A 且 B）。
- $A'$: complement of A — A 的补集（A 不发生）。
- Two events cannot occur at the same time — 两个事件不可能同时发生；此时 $P(A\cap B)=0$，并集概率直接相加。

**Example 2 住院天数（P13–P14）**

- 分布：3 天 15 人、4 天 32 人、5 天 56 人、6 天 19 人、7 天 5 人，总 127。
- a. $P(x=5)$；b. $P(x<6)=P(3)+P(4)+P(5)$；c. $P(x\le4)=P(3)+P(4)$；d. $P(x\ge5)=1-[P(3)+P(4)]$。

**Union and intersection 并集与交集（P15–P17）**

- 一般情况：$P(A\cup B)=P(A)+P(B)-P(A\cap B)$ — 减去交集避免重复计数（avoid double counting）。
- 互斥时交集为 0，退化为直接相加。

### 3.3 条件概率与乘法法则（P18–P26）

#### 3.3.1 Example 3 违规停车（P21–P22）

##### 定义：在 B 已发生条件下 A 的概率。

**The conditional probability of event A, given that event B has occurred, is defined by $P(A|B)=\frac{P(A\cap B)}{P(B)}$, provided that $P(B)>0$ — 在 B 已发生条件下 A 的概率**。

**条件概率就是"缩小宇宙"**：P(A|B)=P(A∩B)/P(B)，前提是 P(B)>0。直觉是把考察范围从"全世界"缩到"B 这个小世界"，分母除以 P(B) 就是在做缩放。竖线后面的 B 是**已知条件**，方向绝对不能反：P(A|B)≠P(B|A)。

**三道例题的套路**：停车罚单题 P(T|N)=P(N∩T)/P(N)=0.06/0.20=0.30，先找联合概率再除以条件概率。性别与参战态度表用 (8/100)/(50/100)=4/25 求 P(Y|F)。素食调查表用 (15/100)/(47/100)=15/47 求 P(V|W)。三题都是"在条件行/列里数目标占多少"，分母永远是条件的边缘概率。

##### 定义：乘法法则。

**The probability that two events A and B both occur is given by the multiplication rule $P(A\cap B)=P(A)P(B|A)$ — 乘法法则**。

课件第二行写的是 $P(A\cap B)=P(B)P(B|A)$——这是原页笔误（正确应为 $P(B)P(A|B)$）；考试按标准公式：$P(A\cap B)=P(B)P(A|B)$。

##### 定义：找不到合法车位而违停概率 0。

**$P(\text{no-parking zone and ticket})=0.06$，$P(\text{no legal space, park in no-parking zone})=0.2$**。 — 违停且被开罚单概率 0.06；找不到合法车位而违停概率 0.2。

##### 定义：求。

**求 $P(T|N)=P(N\cap T)/P(N)=0.06/0.20=0.30$**。

![[attachments/Ch3-P21-Example3-Parking.png]]
（PDF P21 原生页面：停车罚单题）

> [!example] 🖼️ 图讲解
> **图里是什么**：违规停车题——违停且被开罚单概率 0.06，因找不到合法车位而违停概率 0.2，求 P(T|N)。
> **怎么理解**：这题把两个概率直接给了，不用从表里数。条件是"违停 N"，所以分母是 0.2；目标是"被开罚单 T 且违停"，分子是 0.06。条件是分母，这是最快的定位法。



![[attachments/Ch3-P22-Example3-Solution.png]]
（PDF P22 原生页面：停车罚单答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：停车题答案 P(T|N)=0.06/0.20=0.30。
> **怎么理解**：30% 的违停会被开罚单。看答案时反推：分子是联合概率，分母是条件的边缘概率。这个结构在后面所有条件概率题里都一样。

#### 3.3.2 Example 4 性别与参战态度（P23–P24）

##### 定义：表：Male Yes 32 / No 18 /。

**表：Male Yes 32 / No 18 / Total 50**；Female Yes 8 / No 42 / Total 50；Total Yes 40 / No 60 / 100。

##### 定义：a. $P(Y|F)=P(F\cap Y)/P(F)。

**a. $P(Y|F)=P(F\cap Y)/P(F)=(8/100)/(50/100)=4/25$**。

##### 定义：b. $P(M|N)=P(N\cap M)/P(N)。

**b. $P(M|N)=P(N\cap M)/P(N)=(18/100)/(60/100)=3/10$**。

![[attachments/Ch3-P23-Example4-Survey.png]]
（PDF P23 原生页面：调查表）

> [!example] 🖼️ 图讲解
> **图里是什么**：性别与参战态度调查表——Male Yes 32/No 18，Female Yes 8/No 42，合计 100。
> **怎么理解**：典型的双向表（列联表）。求 P(Y|F) 时只看 Female 那一行（共 50），其中 Yes 有 8 人，所以是 8/50=4/25。条件概率在表里就是"锁定一行或一列再数比例"。



![[attachments/Ch3-P24-Example4-Solution.png]]
（PDF P24 原生页面：条件概率答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：调查表两问答案——P(Y|F)=4/25，P(M|N)=3/10。
> **怎么理解**：第一问锁定 Female 行（50 人），第二问锁定 No 列（60 人）。两问的分母不同，正说明"竖线后面是谁，分母就是谁"。

#### 3.3.3 Example 5 素食与性别（P25–P26）

##### 定义：表：Women vegetarian 15 /。

**表：Women vegetarian 15 / not 32 / total 47**；Men 29 / 24 / 53；Total 44 / 56 / 100。

##### 定义：已知是女性时她吃素的概率约 0。

**$P(V|W)=P(W\cap V)/P(W)=(15/100)/(47/100)=15/47\approx0.32$**。 — 已知是女性时她吃素的概率约 0.32。

![[attachments/Ch3-P25-Example5-Vegetarian.png]]
（PDF P25 原生页面：素食调查表）

> [!example] 🖼️ 图讲解
> **图里是什么**：性别与素食调查表——Women 吃素 15/不吃 32/共 47；Men 29/24/53；合计 44/56/100。
> **怎么理解**：行合计不再是整齐的 50，更接近真实考题。求 P(V|W) 时锁定 Women 行，分母是 47 而不是 100。



![[attachments/Ch3-P26-Example5-Solution.png]]
（PDF P26 原生页面：素食概率答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：素食题答案 P(V|W)=(15/100)/(47/100)=15/47≈0.32。
> **怎么理解**：分子分母同时除以 100 后约掉，本质就是"女性里吃素的比例 15/47"。看答案要知道为什么可以这样约——条件概率的分子分母本是同一个样本空间的联合与边缘。


**乘法法则**:两个事件同时发生的概率 P(A∩B)=P(A)P(B|A)=P(B)P(A|B)。两种写法是同一件事，只是选谁当"已知"。课件 P19 第二行写成 P(B)P(B|A) 是原页笔误（正确应为 P(B)P(A|B)），考试按标准公式写。

**考点提醒**：**方向不能反**：$P(A|B)\ne P(B|A)$；竖线后面是"已知条件"。**乘法法则的配对**：$P(A\cap B)=P(A)P(B|A)=P(B)P(A|B)$；课件 P19 第二式笔误要按标准写法。已知 B 发生，就在 B 的小圈子里数 A 占多少，所以分母是 $P(B)$。记忆口诀：竖线后面是已知，分母就是它的概率；乘法定则交叉配。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.2 条件概率 Conditional Probability：已知某事发生后的概率|3.2 条件概率]]：旧笔记的"缩小宇宙"直觉与三个陷阱，本节补上 PPT 原题。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 4（12 分）|试卷 Q4]]：$P(B|B^c)=0$ 等反直觉坑。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w026|Conditional probability]] · [[98-必备单词总表#^w101|multiplication rule]] · [[98-必备单词总表#^w062|given that]]




#### 本节原文翻译（P18–P26）

**Example 3 违规停车（P21–P22）**

- The conditional probability of event A, given that event B has occurred, is defined by $P(A|B)=\frac{P(A\cap B)}{P(B)}$, provided that $P(B)>0$ — 在 B 已发生条件下 A 的概率。
- The probability that two events A and B both occur is given by the multiplication rule $P(A\cap B)=P(A)P(B|A)$ — 乘法法则。
- 课件第二行写的是 $P(A\cap B)=P(B)P(B|A)$——这是**原页笔误**（正确应为 $P(B)P(A|B)$）；考试按标准公式：$P(A\cap B)=P(B)P(A|B)$。
- $P(\text{no-parking zone and ticket})=0.06$，$P(\text{no legal space, park in no-parking zone})=0.2$。 — 违停且被开罚单概率 0.06；找不到合法车位而违停概率 0.2。
- 求 $P(T|N)=P(N\cap T)/P(N)=0.06/0.20=0.30$。

**Example 4 性别与参战态度（P23–P24）**

- 表：Male Yes 32 / No 18 / Total 50；Female Yes 8 / No 42 / Total 50；Total Yes 40 / No 60 / 100。
- a. $P(Y|F)=P(F\cap Y)/P(F)=(8/100)/(50/100)=4/25$。
- b. $P(M|N)=P(N\cap M)/P(N)=(18/100)/(60/100)=3/10$。

**Example 5 素食与性别（P25–P26）**

- 表：Women vegetarian 15 / not 32 / total 47；Men 29 / 24 / 53；Total 44 / 56 / 100。
- $P(V|W)=P(W\cap V)/P(W)=(15/100)/(47/100)=15/47\approx0.32$。 — 已知是女性时她吃素的概率约 0.32。

### 3.4 独立事件（P28–P31）

#### 3.4.1 Example 6 压力调查（P30–P31）

##### 定义：一个事件发不发生可能改变。

**The occurrence of one event may or may not change the probability of the other — 一个事件发不发生可能改变、也可能不改变另一个的概率**。

**有放回才独立**：with replacement（有放回）时每次概率不变，各次独立；without replacement（无放回）时第二次的概率被第一次改变，不独立。第一章的抽样题和这里的独立性是同一件事。

##### 定义：独立当且仅当联合概率等于边缘概率乘积。

**Event A and B are independent if and only if $P(A\cap B)=P(A)P(B)$ — 独立当且仅当联合概率等于边缘概率乘积**。

##### 定义：否则叫相依事件。

**Otherwise A and B are called dependent events — 否则叫相依事件**。

##### 定义：知道 B 发生对 A 毫无信息。

**等价写法：$P(A|B)=P(A)$ — 知道 B 发生对 A 毫无信息**。

**独立的定义与检验**：一个事件发生可能改变、也可能不改变另一个的概率。若 P(A∩B)=P(A)P(B)，则 A、B 独立；否则叫相依事件。等价写法 P(A|B)=P(A)——知道 B 发生对 A 毫无信息，这句话是理解独立的钥匙。

**互斥 ≠ 独立**：这是本章最经典的坑。若两个概率都大于 0 的事件互斥，知道 A 发生 B 就必不发生，B 的概率瞬间变 0，所以它们一定不独立。反过来，独立事件可以同时发生（交集不为 0）。

##### 定义：美国人每周至少经历一次巨大压力。

**46% 美国人每周至少经历一次巨大压力**；随机选 3 人，求三人都是的概率。

**压力调查例子**：46% 美国人每周至少经历一次巨大压力，随机选 3 人，三人都是的概率 =(0.46)³=0.097。这个连乘成立的前提正是"三人互相独立"——把它和后面的二项分布连起来看，二项分布的独立性要求就来自这里。

##### 定义：三人都有巨大压力的概率等于 0。

**$P(S\text{ and }S\text{ and }S)=P(S)P(S)P(S)=(0.46)^3=0.097$**。 — 三人都有巨大压力的概率等于 0.46 的三次方。

![[attachments/Ch3-P30-Example6-Stress.png]]
（PDF P30 原生页面：压力调查题）

> [!example] 🖼️ 图讲解
> **图里是什么**：压力调查题——46% 美国人每周至少经历一次巨大压力，随机选 3 人求三人都是的概率。
> **怎么理解**：先想"独立吗"——随机选不同的人，可视为独立。独立才能连乘，这是题目隐含的前提。



![[attachments/Ch3-P31-Example6-Solution.png]]
（PDF P31 原生页面：压力调查答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：压力题答案 (0.46)³=0.097。
> **怎么理解**：三个独立事件同时发生，概率直接相乘。把这个连乘和二项分布的公式对照：b(3;3,0.46)=C(3,3)(0.46)³(0.54)⁰，正好等于这里的结果。

**考点提醒**：**互斥 ≠ 独立**：都大于 0 的两个事件若互斥，知道 A 发生 B 就必不发生，所以一定不独立。**有放回 with replacement 才独立**；无放回 without replacement 时第二次概率变了，不独立。独立就是"你发生不发生，跟我没关系"，数学上写成乘积等于联合概率。记忆口诀：独立乘起来，互斥不加和；有放回才独立。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.3 独立事件 Independent Events|3.3 独立事件]]：旧笔记的"互斥≠独立"经典误区，本节给 PPT 原始定义。
> - [[01-第一章-数据分析导论（PDF精讲）#1.3 统计学术语地基：Data / Dataset / Variable / Parameter / Statistic（P21–P24）|第一章 1.3 抽样术语]]：有放回/无放回在第一章已出现。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w071|Independent events]] · [[98-必备单词总表#^w040|dependent events]] · [[98-必备单词总表#^w177|with replacement]] · [[98-必备单词总表#^w178|without replacement]]




#### 本节原文翻译（P28–P31）

**Example 6 压力调查（P30–P31）**

- The occurrence of one event may or may not change the probability of the other — 一个事件发不发生可能改变、也可能不改变另一个的概率。
- Event A and B are independent if and only if $P(A\cap B)=P(A)P(B)$ — **独立**当且仅当联合概率等于边缘概率乘积。
- Otherwise A and B are called dependent events — 否则叫**相依事件**。
- 等价写法：$P(A|B)=P(A)$ — 知道 B 发生对 A 毫无信息。
- 46% 美国人每周至少经历一次巨大压力；随机选 3 人，求三人都是的概率。
- $P(S\text{ and }S\text{ and }S)=P(S)P(S)P(S)=(0.46)^3=0.097$。 — 三人都有巨大压力的概率等于 0.46 的三次方。

### 3.5 贝叶斯定理：从结果反推原因（P33–P40）

#### 3.5.1 Basic concept（P37）

##### 定义：课件 P34 人物介绍。

**Thomas Bayes 1701 年前后生于伦敦，是一位牧师兼数学家、统计学家**；成果在他 1761 年去世后发表——课件 P34 人物介绍。

**贝叶斯在做什么**：条件概率是"已知原因猜结果"，贝叶斯反过来——"看到结果反推哪个原因最可能"。Thomas Bayes 是 1701 年前后生于伦敦的牧师兼数学家，成果在他 1761 年去世后才发表。公式两事件版 P(A|B)=P(A)P(B|A)/P(B)。

**三个名字要分清**：先验 prior P(B_i) 是看到证据前的把握；似然 likelihood P(E|B_i) 是"若这个原因成立，看到这份证据的可能性"；后验 posterior P(B_i|E) 是综合证据后更新的把握。先验 × 似然 ÷ 证据总概率 = 后验，这是贝叶斯的全部逻辑。

##### 定义：求联合概率或条件概率。

**Given two dependent events A and B, find $P(A\cap B)$ or $P(B|A)$ — 给定两个相依事件，求联合概率或条件概率**。

**分母是全概率**：多事件版 P(B_k|E)=P(B_k)P(E|B_k)/Σ_j P(B_j)P(E|B_j)。分母是把所有原因的"先验×似然"加起来，也就是证据 E 的总概率（全概率公式），绝不是某个单一原因的先验概率——这是最容易写错的地方。

##### 定义：贝叶斯公式。

**$P(A|B)=\frac{P(A)P(B|A)}{P(B)}$ — 贝叶斯公式（两事件版）**。

##### 定义：多事件版。

**$P(B_k|A)=\frac{P(B_k)P(A|B_k)}{\sum_{i=1}^m P(B_i)P(A|B_i)}$ — 多事件版**。

![[attachments/Ch3-P37-Bayes-Formula.png]]
（PDF P37 原生页面：贝叶斯公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：贝叶斯公式两事件版 P(A|B)=P(A)P(B|A)/P(B) 与多事件版。
> **怎么理解**：公式把"正向的 P(B|A)"转成"反向的 P(A|B)"。分子是先验乘似然，分母是证据总概率。看到公式先找这三块，不要死记整串。

#### 3.5.2 Bayes' rule（P38）

##### 定义：则对任意事件 E 有下面的贝叶斯公式。

**If $B_1$ and $B_2$ are disjoint with $P(B_1)+P(B_2)=1$, then for any event E: — 若 $B_1$、$B_2$ 互斥且概率和为 1，则对任意事件 E 有下面的贝叶斯公式**。

##### 定义：个原因互斥且概率和为 1。

**More generally, if $B_1,\ldots,B_k$ are disjoint with probabilities summing to 1: — 更一般地，若 $k$ 个原因互斥且概率和为 1，则用下面的多事件版**。

![[attachments/Ch3-P38-Bayes-Rule.png]]
（PDF P38 原生页面：Bayes' rule）

> [!example] 🖼️ 图讲解
> **图里是什么**：Bayes' rule——两个互斥且概率和为 1 的原因 B₁、B₂，对任意证据 E 有 P(B₁|E)=P(E|B₁)P(B₁)/[P(E|B₁)P(B₁)+P(E|B₂)P(B₂)]。
> **怎么理解**：分母那一项就是全概率公式——把所有原因的"似然×先验"加起来。互斥且和为 1 保证分母恰好等于 P(E)。

#### 3.5.3 Example 7 巴氏涂片（P39–P40）

##### 定义：所以。

**For women with cancer: 16% false negative → $P(T^-|C)=0.16$，所以 $P(T^+|C)=0.84$**。

##### 定义：所以。

**For women without cancer: 19% false positive → $P(T^+|C')=0.19$，所以 $P(T^-|C')=0.81$**。

##### 定义：患病率。

**患病率：8 in 100,000 → $P(C)=0.000008$，$P(C')=0.99992$**。

##### 定义：求。

**求 $P(C|T^+)=\frac{P(C\cap T^+)}{P(T^+)}=\frac{(0.000008)(0.84)}{(0.000008)(0.84)+(0.99992)(0.19)}\approx0.000354$**。

##### 定义：假阳性悖论。

**结论：每百万次阳性涂片，只有约 354 例是真癌症——假阳性悖论**。

![[attachments/Ch3-P39-Example7-Pap.png]]
（PDF P39 原生页面：巴氏涂片题目）

> [!example] 🖼️ 图讲解
> **图里是什么**：巴氏涂片题——患者假阴性 16%（灵敏度 84%），健康人假阳性 19%，患病率 8/100000，求 P(C|T⁺)。
> **怎么理解**：这题反直觉的关键在患病率极低。虽然检测看着挺准，但 100000 人里只有 8 个患者，健康人却有近 10 万——19% 的假阳性基数远超真阳性。做题时先把所有百分比转成小数写清楚。



![[attachments/Ch3-P40-Example7-Solution.png]]
（PDF P40 原生页面：巴氏涂片答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：巴氏涂片答案 P(C|T⁺)≈0.000354，即每百万次阳性只有约 354 例真癌症。
> **怎么理解**：这是假阳性悖论的量化结果。沿着答案的分子分母看：分子 (0.000008)(0.84) 是真阳性贡献，分母还加了 (0.99992)(0.19) 的假阳性贡献。后者虽然概率小，但基数大，几乎淹没了前者。

**假阳性悖论**：巴氏涂片例子里，患病率只有 8/100000（P(C)=0.000008），检测对患者的灵敏度 84%、对健康人的假阳性率 19%。代入公式得 P(C|T⁺)≈0.000354：每百万次阳性涂片只有约 354 例真癌症。原因是健康人基数太大，19% 的假阳性数量远超真阳性——检测准确率高 ≠ 阳性后真患病概率高。作业 Q5(c) 整问就是这类反推题。

**考点提醒**：**分母是证据 E 的总概率**（所有原因加权求和），不是某个原因的先验概率。**先验 prior $P(B_i)$ → 似然 likelihood $P(E|B_i)$ → 后验 posterior $P(B_i|E)$**，三者别混名。检测准确率高 ≠ 阳性后真患病概率高：健康人基数太大时假阳性会淹没真阳性。全概率是"已知原因猜结果"，贝叶斯是"看到结果反推哪个原因最可能"。记忆口诀：先验乘似然，除以总概率；分母别写错，反推靠贝叶斯。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.5 贝叶斯定理 Bayes' Theorem：反过来猜原因|3.5 贝叶斯定理]]：旧笔记给了五步答题法与假阳性悖论，本节是 PPT 原公式与原题。
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.4 全概率公式 Law of Total Probability：分情况讨论|3.4 全概率公式]]：贝叶斯的分母就是全概率。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 5（20 分）|作业 Q5]]：联合→全概率→贝叶斯→二项一条龙。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w009|Bayes' theorem]] · [[98-必备单词总表#^w127|prior]] · [[98-必备单词总表#^w125|posterior]] · [[98-必备单词总表#^w081|likelihood]] · [[98-必备单词总表#^w056|false positive]] · [[98-必备单词总表#^w055|false negative]] · [[98-必备单词总表#^w168|Thomas Bayes]]




#### 本节原文翻译（P33–P40）

**Basic concept（P37）**

- Thomas Bayes 1701 年前后生于伦敦，是一位牧师兼数学家、统计学家；成果在他 1761 年去世后发表——课件 P34 人物介绍。
- Given two dependent events A and B, find $P(A\cap B)$ or $P(B|A)$ — 给定两个相依事件，求联合概率或条件概率。
- $P(A|B)=\frac{P(A)P(B|A)}{P(B)}$ — 贝叶斯公式（两事件版）。
- $P(B_k|A)=\frac{P(B_k)P(A|B_k)}{\sum_{i=1}^m P(B_i)P(A|B_i)}$ — 多事件版。

**Bayes' rule（P38）**

- If $B_1$ and $B_2$ are disjoint with $P(B_1)+P(B_2)=1$, then for any event E: — 若 $B_1$、$B_2$ 互斥且概率和为 1，则对任意事件 E 有下面的贝叶斯公式。
- More generally, if $B_1,\ldots,B_k$ are disjoint with probabilities summing to 1: — 更一般地，若 $k$ 个原因互斥且概率和为 1，则用下面的多事件版。

**Example 7 巴氏涂片（P39–P40）**

- For women with cancer: 16% false negative → $P(T^-|C)=0.16$，所以 $P(T^+|C)=0.84$。
- For women without cancer: 19% false positive → $P(T^+|C')=0.19$，所以 $P(T^-|C')=0.81$。
- 患病率：8 in 100,000 → $P(C)=0.000008$，$P(C')=0.99992$。
- 求 $P(C|T^+)=\frac{P(C\cap T^+)}{P(T^+)}=\frac{(0.000008)(0.84)}{(0.000008)(0.84)+(0.99992)(0.19)}\approx0.000354$。
- 结论：每百万次阳性涂片，只有约 354 例是真癌症——**假阳性悖论**。

### 3.6 二项分布：伯努利试验的成功次数（P43–P49）

#### 3.6.1 定义与公式（P45）

##### 定义：至少 15 名是女孩的概率。

**开场提问（P44）：记录某医院接下来 25 名新生儿性别——至少 15 名是女孩的概率？10 到 15 名之间的概率？期望有多少名女孩？**

**二项分布的四个条件**：次数 n 固定、每次只有成功/失败两种结果、成功概率 p 每次相同、各次试验独立。四个缺一不可——无放回抽样破坏独立性，就不能用二项分布。开场那道"25 名新生儿至少 15 名女孩"的题，就是 n=25、p≈0.5 的二项问题。

**抛硬币例子的均值方差**：抛 4 次正面数分布是 1/16, 4/16, 6/16, 4/16, 1/16，对称钟形。n=4, p=1/2 → μ=np=2，σ²=npq=4×½×½=1。用分布表加权求和也能算出同样结果，这是验证公式的好方法。

##### 定义：次伯努利试验中的成功次数。

**The number $X$ of successes in $n$ Bernoulli trials is called a binomial random variable — $n$ 次伯努利试验中的成功次数 $X$ 叫二项随机变量**。

**公式与数字含义**：n 次伯努利试验的成功次数 X 叫二项随机变量，其分布 P(X=x)=C(n,x)p^x q^(n−x)，x=0,1,…,n。其中 C(n,x) 是**组合数**，数"从 n 次里挑 x 次成功有多少种挑法"，不是排列；p^x 是那些成功的概率，q^(n−x) 是其余失败的概率。均值 μ=np，方差 σ²=npq（q=1−p，别漏乘 q）。

##### 定义：它的分布叫二项分布。

**Its probability distribution is called the binomial distribution — 它的分布叫二项分布**。

##### 定义：伯努利试验成功概率。

**A Bernoulli trial: success with probability $p$, failure with probability $q=1-p$ — 伯努利试验成功概率 $p$，失败 $q=1-p$**。

##### 定义：组合数乘成功与失败概率的幂。

**Formula: $b(x;n,p)=\binom{n}{x}p^xq^{n-x},\quad x=0,1,2,\ldots,n$**。 — 二项分布概率公式：组合数乘成功与失败概率的幂。

##### 定义：二项分布的均值是。

**Mean and variance: $\mu=np$**；$\sigma^2=npq$。 — 二项分布的均值是 $np$，方差是 $npq$。

![[attachments/Ch3-P45-Binomial-Formula.png]]
（PDF P45 原生页面：二项分布定义与公式）

> [!example] 🖼️ 图讲解
> **图里是什么**：二项分布定义与公式 b(x;n,p)=C(n,x)p^x q^(n−x)，以及均值 np、方差 npq。
> **怎么理解**：公式三个因子各有分工——组合数数"几种挑法"，p^x 是成功的概率，q^(n−x) 是失败的概率。均值方差只依赖 n 和 p，不用展开整个分布就能算。



![[attachments/Ch3-P44-Binomial-Questions.png]]
（PDF P44 原生页面：25 名新生儿提问）

> [!example] 🖼️ 图讲解
> **图里是什么**：开场提问——记录接下来 25 名新生儿性别，至少 15 名女孩的概率、10 到 15 名之间的概率、期望女孩数。
> **怎么理解**：三问分别对应"累积概率""区间概率""均值"。识别这是二项分布要先检查四条件：n=25 固定、每次男/女两种结果、p≈0.5 相同、各婴儿性别独立。

#### 3.6.2 Example 8 元件抗冲击（P46–P47）

##### 定义：求接下来 4 个中恰好 2 个通过的概率。

**某元件通过冲击测试概率 3/4**；求接下来 4 个中恰好 2 个通过的概率。

**元件抗冲击例子**：通过概率 3/4，4 个中恰好 2 个通过：b(2;4,3/4)=C(4,2)(3/4)²(1/4)²=27/128。三个因子分别对应"挑哪 2 个通过""通过的概率""另外 2 个失败的概率"。

##### 定义：假设独立且。

**假设独立且 $p=3/4$：$b(2;4,3/4)=\binom{4}{2}(3/4)^2(1/4)^2=27/128$**。

![[attachments/Ch3-P46-Example8.png]]
（PDF P46 原生页面：元件测试题）

> [!example] 🖼️ 图讲解
> **图里是什么**：元件抗冲击题——通过概率 3/4，求 4 个中恰好 2 个通过的概率。
> **怎么理解**：先确认独立（题目明说），再套 b(2;4,3/4)。"恰好 2 个"意味着另外 2 个必须失败，q=1/4 这一项不能漏。



![[attachments/Ch3-P47-Example8-Solution.png]]
（PDF P47 原生页面：元件测试答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：元件题答案 b(2;4,3/4)=C(4,2)(3/4)²(1/4)²=27/128。
> **怎么理解**：C(4,2)=6 数"4 个里挑 2 个通过有 6 种挑法"，(3/4)² 是两个通过的概率，(1/4)² 是两个失败的概率。三部分相乘得到 27/128。

#### 3.6.3 Example 9 抛硬币四次（P48–P49）

##### 定义：对应概率 1/16。

**分布：正面数 0,1,2,3,4 对应概率 1/16, 4/16, 6/16, 4/16, 1/16**。

##### 定义：抛四次硬币正面数的均值为 2。

**$n=4,\ p=1/2,\ q=1/2$ → $\mu=np=2$**；$\sigma^2=npq=4\times\frac12\times\frac12=1$。 — 抛四次硬币正面数的均值为 2、方差为 1。

![[attachments/Ch3-P48-Example9.png]]
（PDF P48 原生页面：抛硬币分布表）

> [!example] 🖼️ 图讲解
> **图里是什么**：抛 4 次硬币的分布表——正面数 0,1,2,3,4 对应概率 1/16, 4/16, 6/16, 4/16, 1/16。
> **怎么理解**：系数 1,4,6,4,1 就是 C(4,x)，可用帕斯卡三角或组合数算出。分布左右对称，因为 p=q=0.5。



![[attachments/Ch3-P49-Example9-Solution.png]]
（PDF P49 原生页面：抛硬币均值方差答案）

> [!example] 🖼️ 图讲解
> **图里是什么**：抛硬币题答案 μ=np=2，σ²=npq=4×½×½=1。
> **怎么理解**：用公式一步到位。也可以用分布表验证：Σx·P(x)=2，Σ(x−2)²·P(x)=1，结果一致。两种算法互相印证，说明公式没记错。

**考点提醒**：**四个条件缺一不可**：次数 $n$ 固定、每次只有成功/失败、$p$ 相同、各次**独立**；无放回抽样就不满足独立。**$\binom{n}{x}$ 是组合数**，不是排列；它数"从 $n$ 次里挑 $x$ 次成功有多少种挑法"。**方差是 $npq$ 不是 $np(1-p)$ 的另一种写法**——其实 $q=1-p$，两者相同，别漏乘 $q$。重复做 $n$ 次只有成/败两结果的试验，数成功几次，就是二项分布。记忆口诀：固定次数二结果，概率相同且独立；成功次数二项分布，均值 np 方差 npq。

> [!note] 🔗 关联旧知识
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.6 二项分布 Binomial Distribution：重复试验的成功次数|3.6 二项分布]]：旧笔记的四个条件与公式，本节补 PPT 原题。
> - [[期中复习-MCST1063_三章知识点_小白通俗讲解#3.0 先认清几个"地基"概念 The Building Blocks|3.0 伯努利试验]]：二项分布是伯努利试验独立重复 $n$ 次的结果。
> - [[期中复习-MCST1063_两套试题_逐题翻译与完整答案#Question 5（20 分）|作业 Q5]]：二项分布真题。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w012|Binomial distribution]] · [[98-必备单词总表#^w010|Bernoulli trial]] · [[98-必备单词总表#^w013|binomial random variable]] · [[98-必备单词总表#^w165|success]] · [[98-必备单词总表#^w054|failure]] · [[98-必备单词总表#^w129|probability distribution]]




#### 本节原文翻译（P43–P49）

**定义与公式（P45）**

- 开场提问（P44）：记录某医院接下来 25 名新生儿性别——至少 15 名是女孩的概率？10 到 15 名之间的概率？期望有多少名女孩？
- The number $X$ of successes in $n$ Bernoulli trials is called a **binomial random variable** — $n$ 次伯努利试验中的成功次数 $X$ 叫二项随机变量。
- Its probability distribution is called the **binomial distribution** — 它的分布叫二项分布。
- A Bernoulli trial: success with probability $p$, failure with probability $q=1-p$ — 伯努利试验成功概率 $p$，失败 $q=1-p$。
- Formula: $b(x;n,p)=\binom{n}{x}p^xq^{n-x},\quad x=0,1,2,\ldots,n$。 — 二项分布概率公式：组合数乘成功与失败概率的幂。
- Mean and variance: $\mu=np$；$\sigma^2=npq$。 — 二项分布的均值是 $np$，方差是 $npq$。

**Example 8 元件抗冲击（P46–P47）**

- 某元件通过冲击测试概率 3/4；求接下来 4 个中恰好 2 个通过的概率。
- 假设独立且 $p=3/4$：$b(2;4,3/4)=\binom{4}{2}(3/4)^2(1/4)^2=27/128$。

**Example 9 抛硬币四次（P48–P49）**

- 分布：正面数 0,1,2,3,4 对应概率 1/16, 4/16, 6/16, 4/16, 1/16。
- $n=4,\ p=1/2,\ q=1/2$ → $\mu=np=2$；$\sigma^2=npq=4\times\frac12\times\frac12=1$。 — 抛四次硬币正面数的均值为 2、方差为 1。

## 2. 费曼自测题（本章）

<details>
<summary>Q1. $P(A|B)$ 竖线后面是谁？</summary>

后面 B 是已知条件；分母是 $P(B)$。方向不能反：$P(A|B)\ne P(B|A)$。
</details>

<details>
<summary>Q2. 互斥事件一定不独立吗？</summary>

若两者概率都大于 0 且互斥，则一定不独立：知道 A 发生，B 的概率立刻变 0。
</details>

<details>
<summary>Q3. 贝叶斯公式的分母是什么？</summary>

证据 E 的全概率 $\sum_j P(E|B_j)P(B_j)$，不是单个先验概率。
</details>

<details>
<summary>Q4. 二项分布的四个条件？</summary>

$n$ 固定、每次只有成功/失败、$p$ 相同、各次独立。
</details>

<details>
<summary>Q5. 抛 4 次硬币正面数的均值与方差？</summary>

$\mu=np=2$，$\sigma^2=npq=1$。
</details>

## 3. 自检清单

- [ ] 能说出随机试验、结果、样本空间、事件的定义。
- [ ] 能用补集、并集、交集公式算概率。
- [ ] 能正确写出条件概率并解释"缩小宇宙"。
- [ ] 能判断两事件是否独立，并说出互斥≠独立。
- [ ] 能用贝叶斯公式做反推题，分母用全概率。
- [ ] 能识别二项分布四条件并算 $b(x;n,p)$、$\mu$、$\sigma^2$。