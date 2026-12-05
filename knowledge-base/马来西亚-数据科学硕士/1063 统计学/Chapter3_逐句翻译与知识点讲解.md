# Chapter 3 概率（Probability）—— 逐句翻译与知识点详解

> 课程：MCST1063 Statistics for Data Science（数据科学统计学）
> 课件作者：Dr Sharin Hazlin binti Huspi，Faculty of Computing（计算学院），UTM
> 配套教材：Ott & Longnecker《An Introduction to Statistical Methods and Data Analysis》(7th Ed.), pp.149–212
> 文档结构说明：每页按「课件原文（英文）」→「逐句翻译（中文）」→「补充讲解（知识点详解）」组织。补充讲解是对课件内容的扩展解释；课件中表述不严谨、拼写或计算有误之处，以「⚠️ 课件标注」单独说明，不擅自改写课件结论。

---

## 章节概述

本章从"为什么需要概率"出发，依次建立四块内容：

1. **概率总览（Overview）**：随机实验、样本空间、古典概率与经验概率、概率的公理与运算规则（补集、互斥、加法法则）；
2. **条件概率（Conditional Probability）**：P(A|B) 的定义、乘法法则；
3. **独立事件（Independent Events）**：独立的判定与乘法简化；
4. **贝叶斯定理（Bayes' Theorem）**：由"原因→现象"反推"现象→原因"，先验/后验、假阳性悖论；
5. **随机变量与三大分布**：离散（二项、泊松）与连续（正态）、Z 分数标准化、中心极限定理（CLT）、正态概率图（Q-Q 图）与抽样偏差问题。

## 学习要点

- 熟练使用 $P(E)=N_e/N$（古典）与 $P(E)\approx n_e/n$（经验频率）；
- 掌握四条无条件概率法则：$0\le P(A)\le1$、$P(A)+P(\bar A)=1$、互斥时 $P(A\cup B)=P(A)+P(B)$、一般情形 $P(A\cup B)=P(A)+P(B)-P(A\cap B)$；
- 会用条件概率定义 $P(A|B)=\frac{P(A\cap B)}{P(B)}$ 与乘法法则；
- 会判断独立：$P(A|B)=P(A)$ 或 $P(A\cap B)=P(A)P(B)$；能区分有放回/无放回抽样；
- 能用贝叶斯公式（含树状频率表法）计算后验概率，并解释"高灵敏度检测为何假阳性很多"；
- 记住二项分布条件（4 条）、公式 $b(x;n,p)=\binom{n}{x}p^xq^{n-x}$、$\mu=np$、$\sigma^2=npq$；泊松分布条件（3 条）与 $P(X=k)=\frac{\mu^k e^{-\mu}}{k!}$；
- 正态分布：68/95/99.7 法则、标准化 $z=\frac{y-\mu}{\sigma}$、查表求概率；
- 理解 CLT：样本均值的分布随 n 增大趋近正态（通常 n>30）。

---

## 第 1 页

**课件原文（英文）**

- Chapter 3: Probability
- Prepared by: Dr Sharin Hazlin binti Huspi
- Faculty of Computing, Innovating Sustainable Solutions
- MCST1063 | STATISTICS FOR DATA SCIENCE

**逐句翻译（中文）**

- 第三章：概率
- 制作人：Dr Sharin Hazlin binti Huspi 博士
- 计算学院——以可持续方案推动创新
- MCST1063 | 数据科学统计学

**补充讲解（知识点详解）**

第一章说过：推断性统计靠"概率"这座桥从样本走向总体。本章就是那座桥本身。概率模型为"不确定性"提供精确的数学语言——没有它，一切"置信区间""p 值"都无从谈起。

---

## 第 2 页

**课件原文（英文）**

- CHAPTER CONTENT
- OVERVIEW OF PROBABILITY
- CONDITIONAL PROBABILITY
- INDEPENDENT EVENTS
- BAYES'S THEOREM
- Refer book An Introduction to Statistical Methods and Data Analysis (7th Edition) (Page: 149-212)

**逐句翻译（中文）**

- 本章内容
- 概率总览
- 条件概率
- 独立事件
- 贝叶斯定理
- 参考教材《统计方法与数据分析导论》（第 7 版）第 149–212 页

**补充讲解（知识点详解）**

注意目录的后半段（随机变量、二项/泊松/正态分布、CLT 等）虽然没写进目录，但课件第 41 页之后实际讲授了。学习时以本节的"章节概述"五块为准。

---

## 第 3 页

**课件原文（英文）**

- OVERVIEW OF PROBABILITY（章节标题页）

**逐句翻译（中文）**

- 概率总览（章节标题页）

**补充讲解（知识点详解）**

本节（第 4–17 页）建立概率的全部基础语言：实验、事件、样本空间、两种概率观、概率运算四法则。

---

## 第 4 页

**课件原文（英文）**

- BASIC CONCEPT
- The discipline of statistics deals with the collection and analysis of data.
- Despite of variability of the results (data), a statistician tries to find a pattern.
- Due to 'noise', not all data fit into the pattern.
- Variability: a proper statistical methods can help us understand data collected under inherent variability.
- Because of variability, many decisions have to be made that involve uncertainties
- In medical research: interest may center on the effectiveness of a new covid vaccine.
- Meteorologist: interested in predicting the probability of rain.
- Environmentalist: test whether new controls have resulted in a reduction in pollution.

**逐句翻译（中文）**

- 基本概念
- 统计学这门学科研究数据的收集与分析。
- 尽管结果（数据）存在变异，统计学家仍试图从中找出模式（规律）。
- 由于"噪声"的存在，并非所有数据都能完全符合该模式。
- 变异性：恰当的统计方法能帮助我们在固有变异性之下理解所收集的数据。
- 正因为存在变异性，许多决策不得不在不确定性的情形下做出。
- 在医学研究中：关注点可能是某种新冠疫苗的有效性。
- 气象学家：关心的是预测降雨的概率。
- 环境学家：检验新的管控措施是否使污染有所减少。

**补充讲解（知识点详解）**

- 本页定义了全章的动机链条：**变异性（variability）→ 噪声（noise）→ 不确定性（uncertainty）→ 概率**。数据永远带着随机波动，模式只能解释一部分，剩下的就是噪声；量化噪声的数学工具就是概率。
- 三个职业例子各对应一种"带不确定性的决策"：
  - 疫苗有效性：两组对比（接种组 vs 安慰剂组）的感染率差异是否超出随机波动 → 假设检验的雏形；
  - 降雨概率：天气预报的"降水概率 70%"就是概率模型的直接输出；
  - 污染管控：政策效果评估——变化是真效果还是噪声？
- ⚠️ 课件标注："Despite of" 应为 "Despite"；"a proper statistical methods" 存在单复数错误，应为 "proper statistical methods"。
- 学习提示：把" variability（变异）"与第一章的"dispersion（离散）"区分开：前者是现象层面的随机性（总体固有），后者是对一组已观测数据波动程度的度量。

---

## 第 5 页

**课件原文（英文）**

- Statistics is part of important "plan-do-study-act" cycle.
- Questions are raised and investigations planned and carried out.
- The resulting data are studied and analyzed
- The acted upon and often raising new questions.
- Many aspect of statistics:
- Some people get interested in the subject by collecting data dan trying to make sense out of their observations.
- Some focus on theory that to help describe the error structure associated with the various estimates of the patterns
- Appropriate probability and mathematical models are required to make sense out of complicated data sets.
- Foundations of statistics and probabilistic foundation can provide model for complicated dataset

**逐句翻译（中文）**

- 统计学是重要的"计划—执行—研究—行动"（PDSA）循环的组成部分。
- 人们提出问题，规划并开展调查。
- 由此得到的数据被研究和分析。
- 分析结果被付诸行动，而且常常引出新的问题。
- 统计学的多个面向：
- 有些人是因为收集数据、并试图从观察中找出意义而对这门学科产生兴趣的。
- 有些人则专注于理论，用以描述与模式的各种估计相伴的误差结构。
- 要从复杂的数据集中解读出意义，需要恰当的概率模型和数学模型。
- 统计学基础与概率论基础可以为复杂数据集提供模型。

**补充讲解（知识点详解）**

- **PDSA 循环**（Plan-Do-Study-Act，戴明环）：质量管理与科学研究的通用迭代框架。统计学贯穿"研究（Study）"环节——分析数据、得出结论；结论付诸行动后又产生新问题，循环往复。这解释了为什么数据分析是"螺旋上升"而非一次性工作。
- "error structure（误差结构）"是关键术语：模型对数据的预测不可能分毫不差，偏差的分布规律（误差服从什么分布、方差多大）本身是理论研究对象。第三章学的分布理论正是描述误差结构的语言。
- ⚠️ 课件标注：多处语法/拼写问题——"Many aspect" 应为 "Many aspects"；"collecting data dan" 中的 "dan"（马来语"与"）应为 "and"；"Some focus on theory that to help describe" 句式不通，按"有些人专注于（能）帮助描述误差结构的理论"理解。
- 学习提示：本页是"理念页"，考试不太直接考，但"为什么学概率"的答案就在这里——**概率模型是解读复杂数据的必备工具**。

---

## 第 6 页

**课件原文（英文）**

- NOTATION
- Random experiments: outcome that cannot be predicted with certainty.
- Outcome space: collection of all outcomes
- Sample space or space N: collection of every possible outcomes

**逐句翻译（中文）**

- 记号与术语
- 随机实验（Random experiment）：其结果无法被确切预测的实验。
- 结果空间（Outcome space）：全部结果（观测值）的集合。
- 样本空间（Sample space，记作 S 或 N）：每一个可能结果的集合。

**补充讲解（知识点详解）**

- 三个概念的关系：**随机实验**（抛硬币、掷骰子、抽一张牌）产生**结果（outcome）**；全部可能结果构成**样本空间 S（sample space）**。例如掷骰子：S = {1, 2, 3, 4, 5, 6}。
- **事件（event）**是样本空间的子集。例如"掷出偶数" = {2, 4, 6}。概率就是给事件（子集）赋予 0 到 1 之间的数值。
- ⚠️ 课件标注：课件把样本空间写作 "space N"，多数教材（含配套教材 Ott & Longnecker）用 **S** 表示样本空间；本讲义后续统一用 S，读题时注意对应。
- 易混点：outcome（单个结果）vs sample space（所有结果的集合）vs event（若干结果的集合/子集）。"掷出 6" 是 outcome，也是 event；"掷出 > 4" 是 event 但不是单个 outcome。

---

## 第 7 页

**课件原文（英文）**

- Two Lenses for Measuring the Future（测量未来的两副透镜）
- Classical Probability（古典概率）：
  - $P(E)=\dfrac{N_e}{N}$
  - Theory-driven. Used when all outcomes are known and equally likely. Deduced by logic before the event happens.
- Empirical / Relative Frequency（经验概率/相对频率）：
  - $P(E)\approx\dfrac{n_e}{n}$
  - Data-driven. Used when observing a large number of trials. Discovered by repetition and real-world observation.
  - （图中示例：Total Trials: n = 500；Heads ≈ 250；Tails ≈ 250；散点随试验次数增加逐渐收敛）

**逐句翻译（中文）**

- 测量未来的两副透镜
- 古典概率：$P(E)=N_e/N$。理论驱动。用于所有结果已知且等可能的情形。在事件发生之前由逻辑推演得出。
- 经验概率/相对频率：$P(E)\approx n_e/n$。数据驱动。用于观察大量重复试验的情形。通过重复与真实世界的观察被发现。
- （图中示例：500 次试验，正面约 250、反面约 250，相对频率随试验次数增加而稳定。）

**补充讲解（知识点详解）**

- 两种概率观是本章的地基，对比记忆：

  | | 古典概率 Classical | 经验概率 Empirical |
  |---|---|---|
  | 公式 | $P(E)=\dfrac{N_e}{N}$（有利结果数 ÷ 总结果数） | $P(E)\approx\dfrac{n_e}{n}$（事件发生次数 ÷ 试验次数） |
  | 前提 | 结果**已知**且**等可能** | 可**重复**大量试验 |
  | 来源 | 逻辑演绎（先验，a priori） | 数据归纳（后验，a posteriori） |
  | 例子 | 掷骰子出 6：1/6 | 疫苗有效率、下雨频率、次品率 |

- 两者的桥梁是**大数定律（Law of Large Numbers）**：当试验次数 n 趋于无穷，相对频率 $n_e/n$ 会收敛到理论概率。图中"500 次试验散点收敛"画的就是这一定律——前期波动大，越往后越贴近 50%。
- 易混点：$N$（样本空间中结果总数，理论值）与 $n$（实际做的试验次数，观测值）不是一回事；同理 $N_e$（理论上有利结果数）与 $n_e$（实际发生次数）。这是选择题常设的陷阱。
- 实际应用中绝大多数概率（次品率、患病率、违约率）无法古典推导，只能靠经验频率估计——这正是"统计"存在的理由。

---

## 第 8 页

**课件原文（英文）**

- EXAMPLE 1
- A sample of 50 people, 21 had type O blood, 22 had type A blood, 5 had type B blood and 2 had type AB blood. Set up a frequency distribution and find the following probabilities:
- a. A person has type O blood.
- b. A person has type A or type B blood.
- c. A person has neither type A nor type O blood.
- d. A person does not have type AB blood.
- Type / Frequency: A: 22, B: 5, AB: 2, O: 21, Total: 50

**逐句翻译（中文）**

- 例 1
- 50 人的样本中，21 人是 O 型血，22 人是 A 型血，5 人是 B 型血，2 人是 AB 型血。建立频数分布并求下列概率：
- a. 某人是 O 型血。
- b. 某人是 A 型或 B 型血。
- c. 某人既不是 A 型也不是 O 型血。
- d. 某人不是 AB 型血。
- 血型频数表：A 22、B 5、AB 2、O 21，合计 50。

**补充讲解（知识点详解）**

- 本题把血型频数表当作"经验概率"的数据来源：每人被抽中的机会均等，属于古典框架下的等可能模型，事件概率 = 频数比例。
- 先把频数转成概率（各除以 50）：$P(A)=0.44$，$P(B)=0.10$，$P(AB)=0.04$，$P(O)=0.42$。四类血型互斥（一个人只能有一种血型）且完备（合计概率为 1），这是后面所有小题的基础。
- 建议的解题习惯：先列表 → 再标出每小题涉及哪些类别 → 最后按互斥加法/补集运算。c、d 两小题都会用到补集思想（详见下一页解答的勘误）。

---

## 第 9 页

**课件原文（英文）**

- EXAMPLE 1 SOLUTION
- a. $P(O)=\dfrac{f}{n}=\dfrac{21}{50}$
- b. $P(A\text{ or }B)=P(A)+P(B)=\dfrac{22}{50}+\dfrac{5}{50}=\dfrac{27}{50}$
- c. $P(\text{neither A nor B})=1-\left(\dfrac{5}{50}+\dfrac{22}{50}\right)=\dfrac{23}{50}$ or $P(A')+P(B')$
- d. $P(\text{not AB})=1-P(AB)=1-\dfrac{2}{50}=\dfrac{48}{50}=\dfrac{24}{25}$

**逐句翻译（中文）**

- 例 1 解答
- a. $P(O)=21/50=0.42$
- b. $P(A 或 B)=P(A)+P(B)=22/50+5/50=27/50=0.54$
- c. $P(既非 A 也非 B)=1-(5/50+22/50)=23/50=0.46$（或 $P(A')+P(B')$）
- d. $P(非 AB)=1-P(AB)=1-2/50=48/50=24/25=0.96$

**补充讲解（知识点详解）**

- a、b、d 三小题的思路完全正确：b 用了**互斥加法法则**（血型互斥，A 与 B 不可能同时成立，概率直接相加）；d 用了**补集法则** $P(A')=1-P(A)$，"不是 AB"的反面就是"是 AB"。
- ⚠️ 课件标注（本页有两处需要修正）：
  1. **题目与解答不匹配**：第 8 页 c 小题问的是"既非 A 型也非 O 型"（neither type A nor type **O**），而解答算的是"既非 A 也非 **B**"。按题面正确答案应为：既非 A 也非 O = 只剩 B 或 AB，$P=\dfrac{5+2}{50}=\dfrac{7}{50}=0.14$。解答给出的 $23/50$ 回答的是另一个问题（"既非 A 也非 B"= 只剩 O 或 AB，$P=\dfrac{21+2}{50}=\dfrac{23}{50}$）。
  2. **"or $P(A')+P(B')$" 是错误写法**：$P(\text{neither A nor B})=P(A'\cap B')=1-P(A\cup B)$，而 $P(A')+P(B')=\dfrac{28}{50}+\dfrac{45}{50}=1.46>1$，显然不可能是一个概率。正确的关系是德摩根律：$A'\cap B'=(A\cup B)'$。
- 记忆口诀："neither A nor B" = 非 A 且非 B = 补(A 或 B)。考试若遇同题，建议按题面文字作答并注明课件解答的口径差异。

---

## 第 10 页

**课件原文（英文）**

- MUTUAL EXCLUSIVE
- Two events A and B are said to be **mutually exclusive** if (when the experiment is performed a single time) the occurrence of one of the events excludes the possibility of the occurrence of the other event.
- If two events, A and B, are mutually exclusive, the **probability** that either event occurs is $P(\text{either } A \text{ or } B)=P(A)+P(B)$.

**逐句翻译（中文）**

- 互斥
- 若在一次实验中，一个事件的发生排除了另一个事件发生的可能，则称事件 A 与 B **互斥（mutually exclusive）**。
- 若两事件 A、B 互斥，则"至少其一发生"的概率为 $P(A 或 B)=P(A)+P(B)$。

**补充讲解（知识点详解）**

- 互斥的集合论表述：$A\cap B=\varnothing$（交集为空集），即两事件**不可能同时发生**。判断标准是"**一次实验**中能否同时出现"——不是"有没有关系"。掷一枚骰子，"出 6"与"出奇数"互斥；"出 6"与"出大于 3"不互斥（6 两者都满足）。
- 加法法则的完整版本分两档：
  - 互斥：$P(A\cup B)=P(A)+P(B)$（交集为空，无需修正）；
  - 不互斥：$P(A\cup B)=P(A)+P(B)-P(A\cap B)$（见第 15 页）。
- 常见错误：对**不互斥**事件直接用互斥公式，把交集概率算了两次。经典反例：抽一张扑克牌，P(红牌 ∪ K) = 26/52 + 4/52 − 2/52 = 28/52；漏掉减法会得 30/52。
- 易混点：**互斥 ≠ 独立**（后者在第 29 页）。互斥事件其实高度"相关"——知道 A 发生了，B 的概率直接变 0。

---

## 第 11 页

**课件原文（英文）**

- PROPERTIES OF PROBABILITY
- $\phi$: null or empty set
- $A\subset B$: A is subset of B
- $A\cup B$: union of A and B
- $A\cap B$: intersection of A and B
- $A'$: complement of A

**逐句翻译（中文）**

- 概率的性质（集合记号复习）
- $\phi$：空集（没有任何结果的集合）
- $A\subset B$：A 是 B 的子集（A 发生则 B 必发生）
- $A\cup B$：A 与 B 的并集（A 或 B 至少其一发生）
- $A\cap B$：A 与 B 的交集（A 与 B 同时发生）
- $A'$：A 的补集（A 不发生）

**补充讲解（知识点详解）**

- 这五个记号是把"概率语言"嫁接在"集合语言"上的接口，必须形成条件反射：
  - "或（or）" → $\cup$（并）；"且/与（and）" → $\cap$（交）；"不（not）" → 补集 $'$；"如果 A 则 B" → $A\subset B$。
- 两条后面会反复用到的集合恒等式：
  - 德摩根律：$(A\cup B)'=A'\cap B'$，$(A\cap B)'=A'\cup B'$（"都不发生"="非(A或B)"）；
  - 拆分恒等式：$A=(A\cap B)\cup(A\cap B')$，用于全概率公式（第 37 页贝叶斯的地基）。
- 学习提示：做题时先把文字事件翻译成集合运算式，再代入概率法则——直接对文字算，最容易漏项或重算。

---

## 第 12 页

**课件原文（英文）**

- The Absolute Boundaries of Chance（机会的绝对边界）
- $0\le P(A)\le 1$
- $P(A)+P(\bar A)=1$
- （图中：0 标注 Impossible（不可能），1 标注 Sure Thing（必然）；Event A（P=0.25）与 Event A-bar (Not A)（P=0.75）拼成完整长条。）

**逐句翻译（中文）**

- 机会的绝对边界
- 任何事件的概率介于 0 与 1 之间：$0\le P(A)\le 1$。
- 事件与其对立事件概率之和为 1：$P(A)+P(\bar A)=1$。
- 图中示例：若 P(A)=0.25，则 P(非 A)=0.75，两者恰好拼满整条概率轴。

**补充讲解（知识点详解））

- 这两条是概率的公理化边界，等价于教材中概率的两条公理：非负性与规范性（全部互斥完备事件概率之和为 1）。
- 直观读法：概率轴是一根 0 到 1 的"线"，0 = 不可能，1 = 必然；事件 A 占据一段，它的补集占据剩余部分——两段拼图刚好补满全轴，这就是 $P(A)+P(\bar A)=1$ 的几何含义。
- 补集法则 $P(A')=1-P(A)$ 是"至少"型题目的万能钥匙：
  - "至少一次成功" 的反面 = "一次都不成功"；
  - "至少两人赞成" 的反面 = "至多一人赞成"。
  - 当正面列举很麻烦时，先算反面再用 1 减，几乎总是更快。

---

## 第 13 页

**课件原文（英文）**

- EXAMPLE 2
- Hospital records indicated that maternity patients stayed in the hospital for the number of days shown in the distribution.
- Find these probabilities:
- a. A patient stayed exactly 5 days
- b. A patient stayed less than 6 days
- c. A patient at most 4 days
- d. A patient stayed at least 5 days
- Number of days stayed / Frequency: 3: 15, 4: 32, 5: 56, 6: 19, 7: 5, Total: 127

**逐句翻译（中文）**

- 例 2
- 医院记录显示，产科病人住院天数分布如下表。
- 求下列概率：
- a. 某病人恰好住了 5 天。
- b. 某病人住了不到 6 天。
- c. 某病人住了至多 4 天。
- d. 某病人至少住了 5 天。
- 住院天数频数表：3 天 15 人、4 天 32 人、5 天 56 人、6 天 19 人、7 天 5 人，合计 127 人。

**补充讲解（知识点详解）**

- 本题的核心训练是**文字到不等式的翻译**，四个短语必须分清：
  - exactly 5 → $X=5$；
  - less than 6 → $X<6$，即 $X\in\{3,4,5\}$；
  - at most 4 → $X\le4$，即 $X\in\{3,4\}$；
  - at least 5 → $X\ge5$，即 $X\in\{5,6,7\}$。
- "less than（小于）"不含 6、"at most（至多）"含 4——英文表述的边界是否含等号，是本题乃至考试的最大失分点。
- 数据背景（住院 3–7 天）是离散型取值，各天概率 = 频数/127，与例 1 同一套方法。

---

## 第 14 页

**课件原文（英文）**

- EXAMPLE 2 SOLUTION
- a) $P(x=5)$
- b) $P(x=3)+P(x=4)+P(x=5)$
- c) $P(x=3)+P(x=4)$
- d) $1-(P(x=3)+P(x=4))$

**逐句翻译（中文）**

- 例 2 解答
- a) $P(X=5)=\dfrac{56}{127}\approx0.441$
- b) $P(X<6)=\dfrac{15+32+56}{127}=\dfrac{103}{127}\approx0.811$
- c) $P(X\le4)=\dfrac{15+32}{127}=\dfrac{47}{127}\approx0.370$
- d) $P(X\ge5)=1-\left(\dfrac{15+32}{127}\right)=\dfrac{80}{127}\approx0.630$

**补充讲解（知识点详解）**

- 解答只列了结构式，代入数值后如上（课件未给出小数结果，此处为完整计算）。
- d 小题再次示范**补集技巧**："至少 5 天"的正面要加 56+19+5 三项，反面只有 3 天与 4 天两项——先算 $1-(15+32)/127$ 更快且更不易错。
- 验算习惯：b 与 c 的关系——$P(X<6)=P(X\le4)+P(X=5)$，即 $0.811=0.370+0.441$，可以自查。
- 学习提示：离散分布求"区间概率"就是**把相关取值的概率相加**（可加性，第 43 页第 3 条性质）；连续分布（正态）则变成**求曲线下面积**——这是第 41 页"两类随机变量"区分的原因。

---

## 第 15 页

**课件原文（英文）**

- Union and Intersection
- The **union** of two events A and B is the set of all outcomes that are included in either A or B (or both). The union is denoted as $A\cup B$.
- The **intersection** of two events A and B is the set of all outcomes that are included in both A and B. The intersection is denoted as $A\cap B$.
- Consider two events A and B; the **probability of the union** of A and B is
  $P(A\cup B)=P(A)+P(B)-P(A\cap B)$

**逐句翻译（中文）**

- 并集与交集
- 两事件 A 与 B 的**并集**是所有属于 A 或属于 B（或同时属于两者）的结果构成的集合，记作 $A\cup B$。
- 两事件 A 与 B 的**交集**是所有同时属于 A 和 B 的结果构成的集合，记作 $A\cap B$。
- 对两事件 A、B，其**并集的概率**为
  $P(A\cup B)=P(A)+P(B)-P(A\cap B)$

**补充讲解（知识点详解）**

- 这就是**一般加法法则**。为什么减 $P(A\cap B)$？因为既属于 A 又属于 B 的结果在 $P(A)$ 和 $P(B)$ 里被**数了两次**，必须减掉一次。韦恩图上看得最清楚：两个圆相加时重叠区被涂了双层。
- 与互斥公式的关系：互斥时 $A\cap B=\varnothing$，$P(A\cap B)=0$，一般公式自动退化成 $P(A)+P(B)$——**互斥公式只是一般公式的特例**。考试写一般公式永远不会错。
- 推广到三事件：$P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C)$（容斥原理），加减交替、符号翻转，本科阶段少用，了解即可。
- 易错点：$P(A\cup B)$ 与 $P(A)+P(B)$ 相等的**充要条件**是 $P(A\cap B)=0$，即互斥。

---

## 第 16 页

**课件原文（英文）**

- The Logic of Events（事件的逻辑）
- Mutually Exclusive（互斥）: Events cannot happen at the same time. If A occurs, B cannot. $P(A \text{ or } B)=P(A)+P(B)$。（图：两圆分离，如骰子的"2 点"与"5 点"）
- Intersection (AND)（交集）: Only the outcomes where both events occur simultaneously.（图：两圆相交，绿色重叠区 = "偶数" ∩ ">3" = {4, 6}）
- Union (OR)（并集）: Outcomes included in either Event A, Event B, or both.（图：两圆整体涂蓝）

**逐句翻译（中文）**

- 事件的逻辑
- 互斥：两事件不能同时发生。A 发生则 B 必不发生。$P(A 或 B)=P(A)+P(B)$。
- 交集（AND）：只有两事件同时发生的结果。掷骰子例子中"偶数"与"大于 3"的交集是 {4, 6}。
- 并集（OR）：属于事件 A、事件 B 或两者的全部结果。

**补充讲解（知识点详解）**

- 本页用骰子把三种逻辑"画"了出来，对应关系要焊死：
  - 互斥 = 韦恩图两圆**分开**（无重叠）→ 概率直接相加；
  - 交集 AND = **重叠区**（本例 $\{$偶数$\}\cap\{$>3$\}=\{4,6\}$，$P=2/6=1/3$）；
  - 并集 OR = **两个圆合起来**（本例 $\{$2,4,6$\}\cup\{$4,5,6$\}=\{2,4,5,6\}$，$P=4/6=2/3$；验证：$3/6+3/6-2/6=4/6$ ✓）。
- 骰子例子同时演示了"OR"的日常歧义：数学的 OR 是**包含性或**（inclusive or）——"A 或 B 或两者都算"；日常语言有时指"二选一"（exclusive or）。概率题中的"or"一律按 $\cup$ 处理。
- 学习提示：凡是抽象的题，都可以先在草稿纸上画韦恩图并填上四块面积（仅 A、仅 B、交集、都不），数字立刻清晰。

---

## 第 17 页

**课件原文（英文）**

- Synthesis: The Laws of the Unconditional Universe（综合：无条件宇宙的法则）
- The Scale（标尺）: $0\le P(A)\le 1$
- The Complement（补集）: $P(A)+P(\bar A)=1$
- Mutually Exclusive（互斥）: $P(A\cup B)=P(A)+P(B)$
- The Overlap（重叠）: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$
- These laws map the entire static universe. But what happens when the universe changes?

**逐句翻译（中文）**

- 综合：无条件概率的四条法则
- 标尺：概率介于 0 与 1 之间。
- 补集：$P(A)+P(\bar A)=1$。
- 互斥：$P(A\cup B)=P(A)+P(B)$。
- 重叠（一般情形）：$P(A\cup B)=P(A)+P(B)-P(A\cap B)$。
- 这些法则描绘了整个"静态"宇宙。但当宇宙发生变化时会发生什么？

**补充讲解（知识点详解）**

- 本页是第 4–16 页的总结卡，把"无条件概率"（不附加任何前提信息的概率）的运算全部收进四格：范围、补、互斥加法、一般加法。这四条建议整体背下来，是计算题的基础工具箱。
- 最后一句话是承上启下的题眼："宇宙变化"指**获得新信息**——"已知 B 发生了"这个条件会缩小我们关心的世界，概率随之改变。这正是下一节"条件概率"的引子：无条件概率是"全景镜头"，条件概率是"聚光灯"。

---

## 第 18 页

**课件原文（英文）**

- CONDITIONAL PROBABILITY（章节标题页）

**逐句翻译（中文）**

- 条件概率（章节标题页）

**补充讲解（知识点详解）**

本节（第 19–27 页）讲解条件概率的定义、乘法法则和三个应用例子（停车罚单、问卷调查、素食者调查）。

---

## 第 19 页

**课件原文（英文）**

- BASIC CONCEPT
- The conditional probability of an event A, given that event B has occurred, is defined by:
  $P(A|B)=\dfrac{P(A\cap B)}{P(B)}$, provided that $P(B)>0$
- The probability that two events, A and B, both occur is given by the multiplication rule
  $P(A\cap B)=P(A)\,P(B|A)$ or by $P(A\cap B)=P(B)\,P(A|B)$

**逐句翻译（中文）**

- 基本概念
- 在事件 B 已经发生的前提下，事件 A 发生的概率（条件概率）定义为：
  $P(A|B)=\dfrac{P(A\cap B)}{P(B)}$，前提是 $P(B)>0$。
- 两事件 A、B 同时发生的概率由**乘法法则**给出：
  $P(A\cap B)=P(A)\,P(B|A)$，或 $P(A\cap B)=P(B)\,P(A|B)$。

**补充讲解（知识点详解）**

- 条件概率定义的直观读法：B 已经发生，意味着我们的"世界"从整个样本空间 S 缩小到 B；在这个新世界里，A 能占到的份额是 $P(A\cap B)$ 除以 $P(B)$。分母之所以是 $P(B)$，是把新世界的"总质量"重新归一化为 1。
- **乘法法则**就是条件概率定义的变形（两边同乘 $P(B)$）。两种写法方向不同、结果相等：沿"先 A 后 B"的路径算用 $P(A)P(B|A)$，沿"先 B 后 A"的路径算用 $P(B)P(A|B)$。选哪条路径，取决于哪条**条件概率更容易得到**。
- ⚠️ 课件标注：课件第二式印作 "$P(A\cap B)=P(B)P(B|A)$"，其中 $P(B|A)$ 应为 $P(A|B)$——按乘法法则的对称形式理解，以正确版本为准。
- 前提 $P(B)>0$ 不能忘：若 P(B)=0，B 不可能发生，"在 B 发生的条件下"无从谈起。

---

## 第 20 页

**课件原文（英文）**

- Formalizing the Concept: Conditional Probability
- $P(A|B)=\dfrac{P(A\cap B)}{P(B)}$
- （图中标注：The target event inside the restricted space.（受限空间中的目标事件）；GIVEN THAT（竖线 | 读作"在……条件下"）；The new, shrunken universe (The Spotlight).（缩小后的新宇宙——"聚光灯"）。）
- Key Insight: Unconditional probability divides by everything. Conditional probability divides only by what we now know to be true.

**逐句翻译（中文）**

- 概念的形式化：条件概率
- $P(A|B)=\dfrac{P(A\cap B)}{P(B)}$
- 图解：分子是"受限空间中的目标事件"（A∩B）；竖线"|"读作"给定/在……条件下"；分母是"缩小后的新宇宙"（聚光灯只照住 B）。
- 关键洞见：无条件概率除以"全部"；条件概率只除以"我们现在已知为真"的部分。

**补充讲解（知识点详解）**

- "Key Insight" 这句话是理解条件概率的最短路径，用一个例子固化它：全班 100 人，60 名女生中 20 人戴眼镜。P(戴眼镜) = 30/100（除以全班）；P(戴眼镜 | 女生) = 20/60（只除以女生）——已知"是女生"后，男生全部出局，分母从 100 缩到 60。
- "聚光灯（Spotlight）"比喻：条件 B 像舞台聚光灯，只照亮样本空间的一部分；概率计算全部改在光圈内进行。
- 竖线"|"的读法规范：$P(A|B)$ 读作 "the probability of A given B"（A 在 B 给定下的概率）。注意 $P(A|B)$ 与 $P(B|A)$ 是**两个不同的数**——下一节例 4 专门演示这一点。

---

## 第 21 页

**课件原文（英文）**

- EXAMPLE 3
- The probability that Sam parks in a no-parking zone and gets a parking ticket is 0.06, and the probability that Sam cannot find a legal parking space and to park in the no-parking zone is 0.2. On Tuesday, Sam arrives at school and has to park in a no-parking zone.
- Find the probability that he will get a parking ticket.

**逐句翻译（中文））

- 例 3
- Sam 停在禁停区**并且**吃到罚单的概率是 0.06；Sam 找不到合法车位**并且**停在禁停区的概率是 0.2。周二，Sam 到校后不得不停在禁停区。
- 求他吃到罚单的概率。

**补充讲解（知识点详解）**

- 题目的叙述顺序已经暗示了结构："已发生"的是"停在禁停区"（N），要问的是"在此条件下吃罚单"（T）——典型条件概率题。
- 读题技巧：出现"and … and get …"的复合概率时，先拆出两个事件：N = 停禁停区，T = 吃罚单；题给 $P(N\cap T)=0.06$ 与 $P(N)=0.2$，所求 $P(T|N)$。识别"谁是条件"是解题的第一步。
- 直觉验证：吃罚单的总概率不可能低于条件概率太多——已知他已在禁停区，吃罚单的机会应当比无条件的 6% 高不少（答案 30%）。

---

## 第 22 页

**课件原文（英文）**

- EXAMPLE 3 SOLUTION
- Let: N = parking in a no-parking zone, T = getting a ticket
- Then $P(T|N)=\dfrac{P(N\cap T)}{P(N)}=\dfrac{0.06}{0.20}=0.30$

**逐句翻译（中文））

- 例 3 解答
- 设 N = 停在禁停区，T = 吃到罚单。
- 则 $P(T|N)=\dfrac{P(N\cap T)}{P(N)}=\dfrac{0.06}{0.20}=0.30$。

**补充讲解（知识点详解））

- 代入前先核对分子分母对应关系：条件（竖线后面的事件 N）做**分母**，交集（N∩T）做**分子**——这是条件概率公式最常犯的填反错误。
- 结果解读：只要 Sam 被迫停进禁停区，他有三成机会吃罚单。反过来 $P(N|T)$（已知吃罚单，问他停在禁停区的概率）是**另一个问题**，本题数据不足以直接回答——这正是"条件概率不可交换"的实例，也是第 37 页贝叶斯定理要解决的问题（从 T 反推 N）。

---

## 第 23 页

**课件原文（英文）**

- EXAMPLE 4
- A recent survey asked 100 people if they thought women in the armed forces should be permitted to participate in combat. The results of the survey are shown:
- Find these probabilities:
- a. The respondent answer yes, given that the respondent was a female.
- b. The respondent was a male, given that the respondent answered no.
- Gender / Yes / No / Total: Male 32, 18, 50; Female 8, 42, 50; Total 40, 60, 100

**逐句翻译（中文）**

- 例 4
- 一项调查询问 100 人：是否认为女性应被允许参加军队作战。结果如下表。
- 求下列概率：
- a. 已知受访者是女性，其回答"是"的概率。
- b. 已知受访者回答"否"，其为男性的概率。
- 列联表（性别 × 回答）：男性：是 32、否 18、合计 50；女性：是 8、否 42、合计 50；合计：是 40、否 60、总计 100。

**补充讲解（知识点详解）**

- 这是一张 **2×2 列联表（contingency table）**：行是性别（M/F），列是回答（Y/N），边缘合计（行末与列末）单独列出。列联表是计算条件概率最常见的数据形态。
- 从表中可以直接读出所有联合概率与边缘概率：
  - 联合：$P(M\cap Y)=32/100$，$P(F\cap N)=42/100$ 等；
  - 边缘：$P(M)=50/100$，$P(Y)=40/100$ 等。
- 两个小题的条件方向刻意相反（a 以性别为条件，b 以回答为条件），训练"竖线后面是谁，谁就是分母"的条件反射。

---

## 第 24 页

**课件原文（英文）**

- EXAMPLE 4 Solution
- Let: M = respondent was a male, Y = respondent answered yes
- F = respondent was a female, N = respondent answered no
- a. The problem is to find P(Y|F)
  $P(Y|F)=\dfrac{P(F\cap Y)}{P(F)}$ where $P(F\cap Y)=\dfrac{8}{100}$ and $P(F)=\dfrac{50}{100}$
  Thus $P(Y|F)=\dfrac{8/100}{50/100}=\dfrac{4}{25}$
- b. The problem is to find P(M|N)
  $P(M|N)=\dfrac{P(N\cap M)}{P(N)}$ where $P(N\cap M)=\dfrac{18}{100}$ and $P(N)=\dfrac{60}{100}$
  Thus $P(M|N)=\dfrac{18/100}{60/100}=\dfrac{3}{10}$

**逐句翻译（中文）**

- 例 4 解答
- 设 M = 受访者为男性，Y = 回答"是"；F = 受访者为女性，N = 回答"否"。
- a. 所求为 P(Y|F)。$P(F\cap Y)=8/100$，$P(F)=50/100$，故 $P(Y|F)=\dfrac{8/100}{50/100}=\dfrac{4}{25}=0.16$。
- b. 所求为 P(M|N)。$P(N\cap M)=18/100$，$P(N)=60/100$，故 $P(M|N)=\dfrac{18/100}{60/100}=\dfrac{3}{10}=0.30$。

**补充讲解（知识点详解）**

- **列联表的捷径**：以女性为条件时，其实根本不用除以 100 再相除——直接在"女性"那一行内部算比例即可：女行共 50 人，答"是"8 人 → $8/50=0.16$。条件概率的行（列）内比例算法在实战中快得多。
- 结果的社会学解读（顺带）：男性赞成率 32/50=64%，女性赞成率仅 16%——性别与态度强相关。这个"相关"在后续章节会用卡方检验正式判定。
- 注意方向陷阱：$P(Y|F)=0.16$ 而 $P(F|Y)=8/40=0.20$——两个数不同！条件概率没有交换律，务必看清竖线后面是谁。

---

## 第 25 页

**课件原文（英文）**

- EXAMPLE 5
- Many scientific papers rely on conducting experiments or surveys. They often provide summarized statistics we use to analyze and interpret how certain factors affect one another. Imagine you conducted a survey where you asked 100 men and women of all ages if they eat meat and obtain the following results:
- Find the likelihood that vegetarian, given that the gender is women (the likelihood of a woman being vegetarian)
- Vegetarian / Not vegetarian / Total: Women 15, 32, 47; Men 29, 24, 53; Total 44, 56, 100

**逐句翻译（中文）**

- 例 5
- 许多科学论文依赖实验或调查。它们常提供概括性的统计数字，供我们分析和解释因素之间如何相互影响。假设你做了一项调查，询问 100 名不同年龄的男性和女性是否吃肉，得到如下结果：
- 求"已知性别为女性，其为素食者"的可能性（即一位女性是素食者的可能性）。
- 列联表：女性：素食 15、非素食 32、合计 47；男性：素食 29、非素食 24、合计 53；合计：素食 44、非素食 56、总计 100。

**补充讲解（知识点详解）**

- 题目括号里给的两个说法其实是同一件事的两种表述："the likelihood that vegetarian, given that the gender is women" 与 "the likelihood of a woman being vegetarian"——前者是严格的条件概率语言，后者是日常口语。做题以条件概率语言为准：$P(V|W)$。
- 与例 4 相比，本例新增的现实语境是"论文中的概括统计"：真实论文给的数据表正是这样的列联表，条件概率就是从表里挖答案的第一工具。

---

## 第 26 页

**课件原文（英文）**

- EXAMPLE 5 Solution
- Lets: W is women, V is vegetarian, M is men, nV is non vegetarian
- $P(V|W)=\dfrac{P(W\cap V)}{P(W)}=\dfrac{15/100}{47/100}=\dfrac{15}{47}\approx0.32$

**逐句翻译（中文）**

- 例 5 解答
- 设 W = 女性，V = 素食者，M = 男性，nV = 非素食者。
- $P(V|W)=\dfrac{P(W\cap V)}{P(W)}=\dfrac{15/100}{47/100}=\dfrac{15}{47}\approx0.32$。

**补充讲解（知识点详解）**

- 与例 4 相同的两步法：锁定条件（女性）做分母 → 交集（女性且素食 15 人）做分子。
- 顺带对比：$P(W|V)=15/44\approx0.34$（素食者中女性占比）与 $P(V|W)=15/47\approx0.32$（女性中素食者占比）——本例两者碰巧接近，但**概念完全不同**，条件方向一变，分母就变。
- 男性对照：$P(V|M)=29/53\approx0.55$。有趣的是本例男性素食比例反而更高——数据是虚构的，不必强行解读，但说明"先看数据再下结论"的重要性。

---

## 第 27 页

**课件原文（英文）**

- Conditional Probability: Shrinking the Universe（条件概率：收缩宇宙）
- The Concept: Conditional Probability P(A|B) is the probability of A, given that B has already happened. The vertical bar | means "given that".
- The Insurance Example: Overall, 10% of all claims are fraudulent. But what if we know the claim is a Fire Policy? We ignore the 80 Auto claims. Our universe shrinks to 20 Fire claims. 6 of those 20 are fraudulent. P(Fraud | Fire Policy) = 6 / 20 = 30%
- Independence: Two events are independent if knowing B gives us zero new information about A.
- （图：100 Total Claims → Auto Policy 80 claims / Fire Policy 20 claims → Fire 下分 Legitimate 14 / Fraudulent 6）

**逐句翻译（中文）**

- 条件概率：收缩宇宙
- 概念：条件概率 P(A|B) 是"已知 B 已发生"时 A 发生的概率。竖线"|"意为"给定"。
- 保险例子：总体上，所有索赔中 10% 是欺诈。但如果我们已知这是一份火险保单呢？我们忽略 80 份车险索赔——宇宙收缩为 20 份火险索赔，其中 6 份是欺诈。P(欺诈 | 火险保单) = 6/20 = 30%。
- 独立性：如果"知道 B"没有给关于 A 的任何新信息，则两事件独立。
- （图：100 份索赔 → 车险 80 份 / 火险 20 份 → 火险中：正常 14 份 / 欺诈 6 份。）

**补充讲解（知识点详解）**

- "收缩宇宙"用数字把第 20 页的比喻落了地：全体 100 份索赔里欺诈率是 10%（无条件）；但一旦知道是火险， universe 缩到 20，欺诈率变成 30%（条件）。**新信息改变了概率**——这正是条件概率的全部意义。
- 反向思考：如果火险里的欺诈率也是 10%（2/20），知道保单类型就没有带来任何新信息——那时"欺诈"与"保单类型"就是**独立**的。本例 30% ≠ 10%，所以不独立。
- "zero new information（零新信息）"是独立性最通俗的定义，第 29 页将把它形式化。
- 注意：100 份中欺诈总数 = 10/100（假设车险欺诈 4 份 + 火险 6 份），图中的树状结构其实就是贝叶斯计算的"频率树"雏形，第 36 页会大规模使用。

---

## 第 28 页

**课件原文（英文）**

- INDEPENDENT EVENTS（章节标题页）

**逐句翻译（中文）**

- 独立事件（章节标题页）

**补充讲解（知识点详解）**

本节（第 29–32 页）给出独立的正式定义、判定矩阵与一个应用例子。

---

## 第 29 页

**课件原文（英文）**

- BASIC CONCEPT
- The occurrence of one of event may or may not change the probability of the occurrence of the other. Event A and B are independent if and only if
  $P(A\cap B)=P(A)\,P(B)$
- Otherwise A and B are called dependent event

**逐句翻译（中文）**

- 基本概念
- 一个事件的发生可能会、也可能不会改变另一事件发生的概率。事件 A 与 B **独立**当且仅当
  $P(A\cap B)=P(A)\,P(B)$。
- 否则称 A 与 B 为**相依事件（dependent events）**。

**补充讲解（知识点详解））

- 独立性的三种等价判定（任一成立即独立）：
  1. $P(A\cap B)=P(A)P(B)$（本页定义式）；
  2. $P(A|B)=P(A)$（知道 B 不改变 A 的概率）；
  3. $P(B|A)=P(B)$（知道 A 不改变 B 的概率）。
- "if and only if（当且仅当）"表明这是充要条件：独立 ⟺ 交集概率等于边缘概率之积。
- ⚠️ 课件标注："one of event""dependent event" 均应为复数 events；按正确形式理解。
- **最大易错点：独立 ≠ 互斥。**两者甚至互相排斥：互斥且概率非零的事件必不独立（A 发生 → B 概率归 0，信息量巨大）。初学者常把"没关系"（独立）与"不同时发生"（互斥）混为一谈，这是概率论第一大概念陷阱。

---

## 第 30 页

**课件原文（英文）**

- EXAMPLE 6
- A nation-wide survey found that 46% of Americans say they suffer great stress at least once a week. If three people are selected at random, find the probability that all three will say that they suffer great stress at least once a week.

**逐句翻译（中文））

- 例 6
- 一项全国调查发现，46% 的美国人表示每周至少经历一次严重压力。若随机选取三人，求三人都表示每周至少经历一次严重压力的概率。

**补充讲解（知识点详解）**

- 本题的关键假设是**独立**：随机选取（且总体庞大、近似有放回），一人是否高压与另一人无关。
- "全部发生"= 三个独立事件的**交集** → 用独立乘法 $P(S\cap S\cap S)=P(S)^3$。
- 类似的框架可以秒杀一类题：已知某事件概率 p，求 n 个独立个体**全部**发生 → $p^n$；**至少一个**发生 → $1-(1-p)^n$（补集思想：全部不发生的反面）。

---

## 第 31 页

**课件原文（英文）**

- EXAMPLE 6 Solution
- Let S denote stress, then
- $P(S \text{ and } S \text{ and } S)=P(S)\cdot P(S)\cdot P(S)=(0.46)(0.46)(0.46)=0.097$

**逐句翻译（中文））

- 例 6 解答
- 设 S = 每周至少一次严重压力，则
- $P(S,S,S)=P(S)^3=0.46^3=0.097336\approx0.097$。

**补充讲解（知识点详解）**

- 0.46³ = 0.097336，课件四舍五入到 0.097（约 9.7%）。直观感受：虽然单人有 46% 的"高压率"，三人全中却不足 10%——多个独立事件同时发生的概率衰减极快。
- 深层含义：这正是第二章"几何平均 < 算术平均"直觉的概率版——小于 1 的数连乘越来越小。营销上"三个目标用户都转化"之所以难，数学根源就在这里。
- 扩展练习：三人中**至少一人**高压的概率 = $1-0.54^3=1-0.157=0.843$（84.3%）——用补集算比逐项枚举快得多。

---

## 第 32 页

**课件原文（英文）**

- Diagnostic Matrix: Independence vs. Dependence（诊断矩阵：独立 vs 相依）
- Independent Events（独立事件）：
  - The Core Test: $P(A|B)=P(A)$
  - The Multiplication Rule: Simplifies beautifully to $P(A\cap B)=P(A)\times P(B)$
  - Real World Application: Drawing cards with replacement. (The universe resets.)（有放回抽牌——宇宙重置。）
- Dependent Events（相依事件）：
  - The Core Test: $P(A|B)\ne P(A)$
  - The Multiplication Rule: Requires the update: $P(A\cap B)=P(A)\times P(B|A)$
  - Real World Application: Drawing cards without replacement. (The universe shrinks.)（无放回抽牌——宇宙收缩。）

**逐句翻译（中文）**

- 独立 vs 相依诊断矩阵
- 独立事件：核心检验 $P(A|B)=P(A)$；乘法法则简化为 $P(A\cap B)=P(A)\times P(B)$；现实应用：有放回抽牌（宇宙重置）。
- 相依事件：核心检验 $P(A|B)\ne P(A)$；乘法法则需更新为 $P(A\cap B)=P(A)\times P(B|A)$；现实应用：无放回抽牌（宇宙收缩）。

**补充讲解（知识点详解）**

- 这张矩阵把独立/相依在"检验、计算、现实原型"三个层面的区别一览无余，建议整表记忆。特别是两个现实原型：
  - **有放回（with replacement）**：抽出又放回，牌堆回到原状，每次试验概率不变 → 独立；
  - **无放回（without replacement）**：抽走一张，牌堆成分改变，下一次概率随之改变 → 相依。
- 例：一副 52 张牌中连抽两张。有放回：两张都是 A 的概率 = $(4/52)^2=1/169$；无放回：$(4/52)(3/51)=1/221$。数字不同，本质是宇宙有没有"收缩"。
- 考题信号词："selected at random"（抽样调查类，通常按独立处理）；"without replacement / 依次取出不放回"（必须用相依乘法）。做题先找这两个信号。

---

## 第 33 页

**课件原文（英文）**

- BAYES THEOREM（章节标题页）

**逐句翻译（中文）**

- 贝叶斯定理（章节标题页）

**补充讲解（知识点详解）**

本节（第 34–40 页）讲贝叶斯定理的历史、公式、一般形式和 Pap smear 癌症筛查例子。

---

## 第 34 页

**课件原文（英文）**

- Thomas Bayes was born in around 1701 and lived in London. He was an ordained minister who double in mathematics and statistics. All his findings and writings were published after his death in 1761.

**逐句翻译（中文）**

- 托马斯·贝叶斯约于 1701 年出生，生活在伦敦。他是一位受按立的牧师，兼修数学与统计学。他的全部研究发现与著述都在他 1761 年去世之后才发表。

**补充讲解（知识点详解）**

- 历史背景：贝叶斯生前默默无闻，其著名的条件概率论文由朋友 Richard Price 在其逝后整理发表。以他命名的"贝叶斯定理"如今是机器学习（朴素贝叶斯分类器、贝叶斯网络）、医学诊断、垃圾邮件过滤的核心引擎。
- ⚠️ 课件标注："who double in mathematics" 应为 "who dabbled in mathematics"（兼涉数学）之误；按正确含义理解。
- 顺带一提：贝叶斯学派（把概率视作"信念的度"）与频率学派（把概率视作"长期频率"）是统计哲学的两大阵营，本课程以频率学派框架为主，但贝叶斯公式本身两派都使用。

---

## 第 35 页

**课件原文（英文）**

- Bayes' Formula: Updating Beliefs with Evidence（贝叶斯公式：用证据更新信念）
- How do we **reverse conditional probabilities**? If a meat inspection test is positive, what is the **actual chance** E. coli is present?
- The Inputs:
  - **Prior Probability**: Baseline E. coli prevalence is 4.5%.
  - **Sensitivity (True Positive)**: Test accurately detects E. coli 95% of the time.
  - **False Positive Rate**: Test incorrectly flags clean meat 1% of the time.
- The Output: Due to the rarity of the bacteria, a positive test means there is an **81.7% chance** the meat actually has E. coli. (**18.3%** of positive alarms are false!)
- （图：Prior Probability（先验概率）→ The Filter（过滤）→ False Positive（假阳性回流）→ Posterior Probability（后验概率）。）

**逐句翻译（中文）**

- 贝叶斯公式：用证据更新信念
- 我们如何**逆转条件概率的方向**？如果肉类检测呈阳性，肉中真的存在大肠杆菌的**实际概率**是多少？
- 已知输入：
  - **先验概率**：大肠杆菌的基线污染率为 4.5%。
  - **灵敏度（真阳性率）**：检测能准确发现大肠杆菌的比例为 95%。
  - **假阳性率**：检测把干净肉误报为阳性的比例为 1%。
- 输出：由于细菌较为罕见，检测呈阳性时，肉真的含有大肠杆菌的概率是 **81.7%**（**18.3%** 的阳性警报是假的！）
- （图示流程：先验概率 → 过滤器 → 假阳性回流 → 后验概率。）

**补充讲解（知识点详解）**

- 本页提出贝叶斯的核心问题——**逆转条件方向**：我们已知的是"有菌 → 阳性"（检测器性能，$P(T+|E)$），要问的却是"阳性 → 有菌"（$P(E|T+)$)。两者方向相反、数值不等，贝叶斯公式就是逆转的数学工具。
- 术语三件套必须分清：
  - **先验概率（prior）** P(E)=0.045：检测前的基线信念；
  - **似然（likelihood）**：$P(T+|E)=0.95$（灵敏度）与 $P(T+|E')=0.01$（假阳性率）——检测器本身的性能，与这批肉无关；
  - **后验概率（posterior）** P(E|T+)：看到阳性证据后更新的信念。
- 术语对照：Sensitivity（灵敏度）= 真阳性率 = $P(T+|E)$；Specificity（特异度）= 真阴性率 = $P(T-|E')=99\%$；假阳性率 = 1 − 特异度。下一页的流程图会用到这些名字。
- 直觉预告：为什么灵敏度 95% 的高精度检测，阳性结果却只有 81.7% 可信？因为干净肉（95.5%）基数太大，1% 的假阳性率也能制造出可观的假警报。下一页用 10,000 份样本彻底算清。

---

## 第 36 页

**课件原文（英文）**

- Bayes' Formula in Action: The E. Coli Flowchart（贝叶斯公式实战：大肠杆菌流程图）
- （图中：10,000 Meat Samples（10,000 份肉类样本）→ E. coli Present (4.5%)：450 Samples → Sensitivity 95%：427 Test Positive (True)；5%：23 Test Negative。No E. coli (95.5%)：9,550 Samples → Specificity 99%：9,455 Test Negative；1% False Positives：95 Test Positive (False)。Posterior Probability: P(E. coli | Positive) = 427 / (427 + 95) = 81.7%。Bayes' Formula perfectly maps this visual tree to a mathematical numerator and denominator.）

**逐句翻译（中文）**

- 贝叶斯公式实战：大肠杆菌流程图
- 设想 10,000 份肉类样本：其中 4.5%（450 份）真有大肠杆菌，95.5%（9,550 份）没有。
- 450 份含菌样本：95% 被正确检出 → 427 份真阳性；5% 漏检 → 23 份假阴性。
- 9,550 份干净样本：99% 被正确放行（特异度）→ 9,455 份真阴性；1% 被误报 → 95 份假阳性。
- 后验概率 = 阳性者中真含菌的比例 = 427 / (427 + 95) = 81.7%。
- 贝叶斯公式恰好把这个可视化的树状图映射为数学上的分子与分母。

**补充讲解（知识点详解）**

- **频率树（自然频率法）**是理解贝叶斯最直观的方式：假设 10,000 份样本，沿树形把每类人数算出来，后验概率就是"树枝末端的比例"——分子 427（真阳性），分母 427+95（所有阳性）。此法由 Gigerenzer 推广，被证明比公式法更不易出错。
- ⚠️ 课件标注（数值取整差异）：按 4.5% × 10,000 = 450，灵敏度 95% × 450 = **427.5** 份真阳性；流程图取 427。因此精确的后验概率 = 427.5/(427.5+95) = 427.5/522.5 ≈ **81.82%**；用图中整数 427 计算则得 427/522 ≈ **81.8%**。课件给出 81.7% 与之略有出入，是取整所致，考试按课件口径 81.7% 作答即可。
- 与公式互证：$P(E|T+)=\dfrac{P(T+|E)P(E)}{P(T+|E)P(E)+P(T+|E')P(E')}=\dfrac{0.95\times0.045}{0.95\times0.045+0.01\times0.955}=\dfrac{0.04275}{0.05230}\approx0.817$ ✓。
- **假阳性悖论的推广**：任何"罕见事件 + 不完美检测"场景（罕见病筛查、欺诈检测、垃圾邮件识别）都会出现"警报响了也多半是虚惊"的现象。基础率（base rate）越低，后验越低——这叫**基础率谬误（base rate fallacy）**，是数据科学面试的经典概念题。

---

## 第 37 页

**课件原文（英文）**

- BASIC CONCEPT
- Given two dependent events A and B, find P(A and B) or P(B|A).
- P(B|A): probability B happens given that A happens
- $P(A|B)=\dfrac{P(A)\,P(B|A)}{P(B)}$
- $P(B_k|A)=\dfrac{P(B_k)\,P(A|B_k)}{\sum_{i=1}^{m}P(B_i)\,P(A|B_i)}$

**逐句翻译（中文）**

- 基本概念
- 给定两个相依事件 A 与 B，求 P(A 且 B) 或 P(B|A)。
- P(B|A)：在 A 发生的条件下 B 发生的概率。
- 贝叶斯公式（两事件形式）：$P(A|B)=\dfrac{P(A)\,P(B|A)}{P(B)}$。
- 一般形式：$P(B_k|A)=\dfrac{P(B_k)\,P(A|B_k)}{\sum_{i=1}^{m}P(B_i)\,P(A|B_i)}$。

**补充讲解（知识点详解）**

- 两事件形式的推导只需三步（考试常考"证明"）：由乘法法则 $P(A\cap B)=P(B)P(A|B)=P(A)P(B|A)$，两边除以 $P(B)$ 即得。分子是"原因→证据"的路径概率，分母是"证据"的总概率。
- 分母 $P(B)$ 本身要用**全概率公式**展开：$P(B)=\sum_i P(B_i)P(A|B_i)$——把"证据"出现的所有可能路径加总。这就是一般形式中分母是求和号的原因：$B_1,\dots,B_m$ 必须互斥且完备（构成对样本空间的一个划分，各概率之和为 1）。
- 用大肠杆菌例子代入读公式：$B_1$=有菌、$B_2$=无菌、A=检测阳性。分子 = 有菌且检出，分母 = 检出的全部（真阳性+假阳性）——与第 36 页的频率树完全对应。
- 记忆结构：**贝叶斯 = 分子（目标路径）÷ 分母（所有通向该证据的路径之和）**。

---

## 第 38 页

**课件原文（英文）**

- BAYES' RULE
- If $B_1$ and $B_2$ are disjoint events with $P(B_1)+P(B_2)=1$, then for any event E:
  $P(B_1|E)=\dfrac{P(E|B_1)P(B_1)}{P(E|B_1)P(B_1)+P(E|B_2)P(B_2)}$
- More generally, if $B_1, B_2, \ldots, B_k$ are disjoint events with $P(B_1)+P(B_2)+\cdots+P(B_k)=1$ then for any event E:
  $P(B_k|E)=\dfrac{P(E|B_k)P(B_k)}{P(E|B_1)P(B_1)+P(E|B_2)P(B_2)+\cdots+P(E|B_k)P(B_k)}$

**逐句翻译（中文）**

- 贝叶斯法则
- 若 $B_1$、$B_2$ 互斥且 $P(B_1)+P(B_2)=1$（即二者构成对样本空间的一个划分），则对任意事件 E：
  $P(B_1|E)=\dfrac{P(E|B_1)P(B_1)}{P(E|B_1)P(B_1)+P(E|B_2)P(B_2)}$。
- 更一般地，若 $B_1,\dots,B_k$ 互斥且概率之和为 1，则对任意事件 E：
  $P(B_k|E)=\dfrac{P(E|B_k)P(B_k)}{P(E|B_1)P(B_1)+\cdots+P(E|B_k)P(B_k)}$。

**补充讲解（知识点详解）**

- 使用前提再强调一遍："disjoint（互斥）+ 概率和为 1"= **划分（partition）**。常见划分如：{有病, 无病}、{A 型, B 型, AB 型, O 型}、{合格, 不合格}。划分不满足时公式不能用。
- 解题模板（考试直接套）：
  1. 明确"原因集" $B_1,\dots,B_k$（划分）与"证据" E；
  2. 列出全部 $P(B_i)$（先验）与 $P(E|B_i)$（似然）；
  3. 分母 = 全概率 $P(E)=\sum P(B_i)P(E|B_i)$；分子 = 目标项 $P(B_k)P(E|B_k)$；
  4. 相除即后验。
- 与第 37 页公式的关系：两事件形式是一般形式取 k=2 的特例；第 39–40 页的 Pap smear 例子就是 k=2 的完整实战。

---

## 第 39 页

**课件原文（英文）**

- EXAMPLE 7
- A Pap smear is a screening procedure used to detect cervical cancer. For women with this cancer, there are about 16% false negative that is:
  $P(T^-=\text{test negative} \mid C=\text{cancer})=0.16$
- Thus $P(T^+=\text{test positive}\mid C=\text{cancer})=0.84$
- For women without cancer, there are about 19% false positive, that is
  $P(T^+\mid C'=\text{not cancer})=0.19$
- hence $P(T^-\mid C'=\text{not cancer})=0.81$

**逐句翻译（中文））

- 例 7
- 巴氏涂片（Pap smear）是一种用于检测宫颈癌的筛查程序。对于患此癌的女性，约有 16% 的假阴性，即 $P(T^-=检测阴性 \mid C=患癌)=0.16$。
- 因此 $P(T^+=检测阳性 \mid C=患癌)=0.84$（灵敏度）。
- 对于未患癌的女性，约有 19% 的假阳性，即 $P(T^+\mid C'=未患癌)=0.19$。
- 从而 $P(T^-\mid C'=未患癌)=0.81$（特异度）。

**补充讲解（知识点详解）**

- 本页整理"检测器性能"四件套，注意**每行两个数互补**（同一条件下阳/阴概率之和为 1）：
  - 患癌者：真阳性（灵敏度）0.84 + 假阴性 0.16 = 1；
  - 未患癌者：真阴性（特异度）0.81 + 假阳性 0.19 = 1。
- 术语钉死：sensitivity（灵敏度）=$P(T+|C)$；specificity（特异度）=$P(T-|C')$；false negative rate（假阴性率）=$P(T-|C)$；false positive rate（假阳性率）=$P(T+|C')$。分不清这四个数是筛查类题目的最大失分源。
- 与第 35 页大肠杆菌例子的对应：灵敏度 0.84（那边是 0.95），假阳性率 0.19（那边是 0.01）——本例假阳性率高得多，可以预告后验会低得多。

---

## 第 40 页

**课件原文（英文）**

- EXAMPLE 7 (continued)
- In the US, there are about 8 in 100,000 who have this cancer that is: $P(C)=0.000008$; so $P(C')=0.99992$
- $P(C|T^+)$: Cancer positive given that the test positive
- $P(C|T^+)=\dfrac{P(C\cap T^+)}{P(T^+)}=\dfrac{(0.000008)(0.84)}{0.00008\times0.84+(0.99992)(0.19)}=0.000354$
- This means that for every million positive Pap smear, only 354 represent true cases of cervical cancer.

**逐句翻译（中文）**

- 例 7（续）
- 在美国，约每 100,000 人中有 8 人患此癌，即 $P(C)=0.000008$；因此 $P(C')=0.99992$。
- $P(C|T^+)$：检测呈阳性时确实患癌的概率。
- $P(C|T^+)=\dfrac{P(C\cap T^+)}{P(T^+)}=\dfrac{(0.000008)(0.84)}{0.00008\times0.84+(0.99992)(0.19)}=0.000354$。
- 这意味着每一百万例阳性巴氏涂片中，只有 354 例是真正的宫颈癌。

**补充讲解（知识点详解）**

- ⚠️ 课件标注（两处需修正/说明）：
  1. **先验概率小数点错误**：8/100,000 = **0.00008**，课件写作 0.000008（小了 10 倍）。从分子 $0.00008\times0.84$ 可以看出，实际计算用的是正确的 0.00008，最终答案不受影响。
  2. **按正确先验验算**：分子 = 0.00008 × 0.84 = 0.0000672；分母 = 0.0000672 + 0.99992 × 0.19 = 0.0000672 + 0.189985 = 0.190052；$P(C|T^+) = 0.0000672/0.190052 ≈ 0.000354$ ✓。课件答案 0.000354 正确。
- 结果的震撼解读：灵敏度 84% 的筛查，阳性者中真正患癌的概率只有**万分之 3.54**！"每一百万阳性仅 354 真"就是这句话的直观翻译。原因：宫颈癌极罕见（先验 0.008%），而假阳性率高达 19%，庞大健康人群的误报淹没了真阳性。
- 用频率树复算一遍（推荐练习）：假设 100 万女性 → 患癌 80 人 → 真阳性 67 人；未患癌 999,920 人 → 假阳性 189,985 人；后验 = 67/(67+189,985) ≈ 0.000353 ✓。
- 现实意义：这就是为什么筛查阳性后**必须做二次确诊检查**（如活检）——单次筛查的阳性证据远不足以定论。医疗、欺诈检测、风控等领域同理。

---

## 第 41 页

**课件原文（英文）**

- The Two Types of Random Variables（两类随机变量）
- Discrete Variables（离散变量）：
  - Nature: Countable, distinct chunks.（本质：可数的、分离的块。）
  - Scale: Finite (Cannot have 1.5 heads in a coin toss).（取值有限/可数——掷硬币不会有 1.5 个正面。）
  - Examples: Number of germinated seeds, number of typos per page, cars passing a toll booth.（例：发芽种子数、每页错别字数、通过收费站的汽车数。）
  - Visualization: Displayed as Bar Charts.（可视化：条形图。）
  - Probability: We calculate the exact probability of a specific value occurring.（概率：可以计算某个具体取值的确切概率。）
- Continuous Variables（连续变量）：
  - Nature: Infinite scale, measured rather than counted.（本质：无限刻度，是"测量"而非"计数"。）
  - Scale: Uncountable (Exact temperature could be 89.761114 degrees).（不可数——精确温度可以是 89.761114 度。）
  - Examples: Time to load a webpage, vehicle emission levels, exact height.（例：网页加载时间、汽车排放水平、精确身高。）
  - Visualization: Displayed as Smooth Curves.（可视化：平滑曲线。）
  - Probability: The probability of a single exact point is zero; we only calculate probabilities within intervals (areas).（概率：单个精确点的概率为 0；只能计算区间概率（面积）。）

**逐句翻译（中文）**

见上括号内的逐条翻译。

**补充讲解（知识点详解）**

- 第一章第 30 页"离散/连续数据"在这里升级为**随机变量**的语言：随机变量就是把随机实验的结果映射成数值的函数。分类逻辑一脉相承：可数 → 离散，测量 → 连续。
- 本页最重要的新知识点是**连续变量单点概率为 0**：正态变量恰等于 89.761114 的概率是 0（不可数无穷多个取值摊薄了概率），所以"概率 = 曲线下区间面积"。这解释了为什么下一页二项/泊松有逐点公式 $P(X=k)$，而正态只能谈 $P(a<Y<b)$。
- ⚠️ 课件标注：离散一栏写 "Scale: Finite"——严格说离散变量取值是**可数的（countable）**，未必有限（如泊松分布取值 0,1,2,… 无上界）；括号里的例子是对的，"Finite" 一词不严谨。
- "Probability: additive" 的伏笔在第 43 页——离散分布的区间概率就是把相关点的概率相加。

---

## 第 42 页

**课件原文（英文）**

- Discrete Modeling: The Binomial Distribution
- The Binomial Recipe (4 Rules):
  - 1. A fixed number of identical trials (n).
  - 2. Only two outcomes per trial (Success or Failure).
  - 3. The probability of success (p) remains constant.
  - 4. All trials are perfectly independent.
- Turf Grass Seed Example: A new seed has an 85% germination rate (p = 0.85). We plant 20 seeds (n = 20). What is the probability that exactly 18, 19, or 20 seeds germinate? We can predict the exact shape of the outcomes: P(y ≥ 18) = P(18) + P(19) + P(20) = **40.5%**
- （图：20 颗种子 18 颗发芽的示意；右图是二项分布条形图，18、19、20 三根绿色柱。）

**逐句翻译（中文）**

- 离散建模：二项分布
- 二项分布的四条配方：
  - 1. 有固定次数的相同试验（n 次）。
  - 2. 每次试验只有两种结果（成功或失败）。
  - 3. 成功概率（p）保持不变。
  - 4. 所有试验完全独立。
- 草坪草籽例子：一种新种子发芽率为 85%（p=0.85）。我们种下 20 颗（n=20）。恰好 18、19 或 20 颗发芽的概率是多少？我们可以预测结果的精确形状：P(y≥18) = P(18)+P(19)+P(20) = **40.5%**。

**补充讲解（知识点详解）**

- 四条规则是**判定"能不能用二项"的清单**，缺一不可。常见误判场景：抽牌不放回（违反第 4 条）、概率随试验变化（违反第 3 条）、试验次数不定（违反第 1 条）。
- 例子的验算：$P(Y=18)=\binom{20}{18}0.85^{18}0.15^2\approx0.2293$，$P(19)\approx0.1368$，$P(20)\approx0.0388$，合计 ≈ **40.5%** ✓（课件数值正确）。
- 注意题目口径：这里 y≥18 表示"恰好 18、19 或 20"（20 是上限），所以只有三项；若 n 无上限的"≥"题要逐项求和或用补集。
- 学习提示：判断二项题的信号词——"n 次试验/抽取""每次成功率为 p""相互独立""恰好/至少 k 次"。看到这组词就应反射出 $b(x;n,p)=\binom{n}{x}p^xq^{n-x}$。

---

## 第 43 页

**课件原文（英文）**

- BINOMIAL DISTRIBUTION
- 1. The probability associated with every value of y lies between 0 and 1.
- 2. The sum of the probabilities for all values of y is equal to 1.
- 3. The probabilities for a discrete random variable are additive. Hence, the probability that y = 1 or 2 is equal to $P(1)+P(2)$.

**逐句翻译（中文）**

- 二项分布（离散随机变量概率分布的性质）
- 1. y 的每一个取值所对应的概率都介于 0 与 1 之间。
- 2. y 的所有取值的概率之和等于 1。
- 3. 离散随机变量的概率具有可加性。因此，"y=1 或 2"的概率等于 $P(1)+P(2)$。

**补充讲解（知识点详解）**

- 这三条是**任何**离散概率分布都必须满足的性质（不只是二项）：
  - 性质 1、2 合起来就是"概率分布的规范性"（非负 + 归一），是检查自己算错没有的免费工具——把算出的各点概率加总，不等于 1 就是有错；
  - 性质 3（可加性）是"区间概率 = 相关点概率之和"的依据，第 14 页例 2 的算法在理论上就站在这里。
- 学习提示：这三条在考试里常以判断题出现（"离散分布各点概率之和可能大于 1——错"）。同时记住连续分布的对应版本：面积之和为 1，单点概率为 0，可加性体现为面积可加。

---

## 第 44 页

**课件原文（英文）**

- BINOMIAL DISTRIBUTION
- Suppose we decide to record the gender of the next 25 newborns at a particular hospital.
- What is the chance that at least 15 are female?
- What is the chance that between 10 and 15 are female?
- Out of the 25 newborns, how many can we expect to be female?

**逐句翻译（中文））

- 二项分布
- 假设我们记录某医院接下来 25 名新生儿的性别。
- 其中至少 15 名是女孩的概率是多少？
- 在 10 到 15 名之间的概率是多少？
- 这 25 名新生儿中，我们预期多少名是女孩？

**补充讲解（知识点详解）**

- 这是一组"二项建模三连问"：概率（至少 15）、概率（10~15 之间）、期望（多少）。建模前的检查：每次记录一个新生儿性别（一次试验）；结果只有男/女两种；假设 P(女孩)=0.5 恒定；新生儿性别彼此独立——四条规则全满足，可用二项分布（n=25, p=0.5）。
- 第三问的答案就是二项分布的均值公式 $\mu=np=25\times0.5=12.5$（下一页给出公式）——"期望"不是"保证出现"，而是长期平均。
- 注意"between 10 and 15"的口径模糊（是否含端点？），实际解题要按教材约定（通常含两端：10 到 15 共 6 项求和）；考试时若题目含糊，注明假设。

---

## 第 45 页

**课件原文（英文）**

- BINOMIAL DISTRIBUTION
- The number X of success in n Bernoulli trials is called a binomial random variable.
- The probability distribution of this discrete random variable is called the binomial distribution.
- Formula: A Bernoulli trial can result in a success with probability p and a failure with probability q = 1-p. Then the probability distribution of the binomial random variable X, the number of successes in n independent trials, is
  $b(x;n,p)=\binom{n}{x}p^xq^{n-x}$, $x=0,1,2,\ldots,n$
- The mean and variance of the binomial distribution: $\mu=np$; $\sigma^2=npq$

**逐句翻译（中文）**

- 二项分布
- n 重伯努利试验中成功次数 X 称为**二项随机变量**。
- 这个离散随机变量的概率分布称为**二项分布**。
- 公式：一次伯努利试验以概率 p 得到成功、以概率 q=1−p 得到失败。则 n 次独立试验中成功次数 X 的概率分布为
  $b(x;n,p)=\binom{n}{x}p^xq^{n-x}$，x = 0, 1, 2, …, n。
- 二项分布的均值与方差：$\mu=np$；$\sigma^2=npq$。

**补充讲解（知识点详解）**

- 公式逐项解剖：$b(x;n,p)$ 读作"n 次试验、成功概率 p 时恰好成功 x 次的概率"。
  - $\binom{n}{x}=\dfrac{n!}{x!(n-x)!}$：哪 x 次试验成功的**排列组合数**（等二项式系数）；
  - $p^x$：x 次成功的概率连乘；
  - $q^{n-x}$：其余 n−x 次失败的概率连乘；
  - 三者相乘 = "所有恰好 x 次成功的序列"的概率总和。
- 例（第 47 页会用）：4 次试验恰好 2 次成功：$\binom{4}{2}p^2q^2=6p^2q^2$。
- 均值方差公式要背：$\mu=np$（期望成功次数）、$\sigma^2=npq$、$\sigma=\sqrt{npq}$。用草籽例验证：μ=20×0.85=17，σ²=20×0.85×0.15=2.55——图上分布峰值恰在 17 附近，理论与图形吻合。
- 术语链：Bernoulli trial（单次两点试验）→ n 次独立重复 → 成功计数 X → Binomial(n, p)。

---

## 第 46 页

**课件原文（英文）**

- EXAMPLE 8
- The probability that a certain kind of component will survive a shock test is 3/4. Find the probability that exactly 2 of the next 4 components tested survive.

**逐句翻译（中文））

- 例 8
- 某种元件通过冲击试验（未损坏）的概率为 3/4。求接下来受测的 4 个元件中恰好 2 个通过的概率。

**补充讲解（知识点详解））

- 建模检查：4 次试验（n=4，每个元件独立受测）；每次结果两种（通过/损坏）；p=3/4 恒定；试验相互独立（元件之间互不影响）——四条规则满足，二项模型适用。
- 这类"工业质检"场景（通过率、次品率）是二项分布最经典的应用背景，考试出现率极高。

---

## 第 47 页

**课件原文（英文）**

- EXAMPLE 8 Solution
- Assuming that the tests are independent and p = 3/4 for each of the 4 tests, we obtain
  $b\left(2;4,\dfrac{3}{4}\right)=\binom{4}{2}\left(\dfrac{3}{4}\right)^2\left(\dfrac{1}{4}\right)^2=\dfrac{27}{128}$

**逐句翻译（中文）**

- 例 8 解答
- 假设各次试验相互独立、每次通过概率 p=3/4，则
  $b(2;4,3/4)=\binom{4}{2}(3/4)^2(1/4)^2=6\times\dfrac{9}{16}\times\dfrac{1}{16}=\dfrac{54}{256}=\dfrac{27}{128}\approx0.211$。

**补充讲解（知识点详解）**

- 计算分解：$\binom{4}{2}=6$（4 选 2 的组合数：哪两个元件通过）；$(3/4)^2$（两个通过）；$(1/4)^2$（两个损坏）。$6\times9\times1/256=54/256=27/128$。
- 直觉校验：p=3/4 时最可能的成功次数是 np=3，"恰好 2 次"的概率（0.211）应低于"恰好 3 次"（$\binom{4}{3}(3/4)^3(1/4)=108/256\approx0.42$）——符合。
- ⚠️ 常见错误提醒：忘记组合数 $\binom{4}{2}$ 是本题最典型错误（得 9/256）。口诀："先数序列数（组合），再乘序列概率"。

---

## 第 48 页

**课件原文（英文）**

- EXAMPLE 9
- A coin is tossed four times. Find the mean and variance of the number of heads that will be obtained? Given the distribution as follows.
- No of head, x: 0, 1, 2, 3, 4
- Probability: 1/16, 4/16, 6/16, 4/16, 1/16

**逐句翻译（中文））

- 例 9
- 一枚硬币抛四次。求正面次数的均值与方差。分布如下：
- 正面数 x：0、1、2、3、4；概率：1/16、4/16、6/16、4/16、1/16。

**补充讲解（知识点详解）**

- 分布表的来历：x 次正面的概率 = $\binom{4}{x}(1/2)^4$，即 $\binom{4}{0}/16=1/16$、$\binom{4}{1}/16=4/16$、$\binom{4}{2}/16=6/16$……这是一个 n=4、p=0.5 的二项分布（也是对称的帕斯卡三角第 4 行）。
- 快速验算：1+4+6+4+1=16，概率之和 = 1 ✓（第 43 页性质 2 的实际运用）。
- 本题可以用两种方法求均值方差：直接按定义 $\mu=\sum xP(x)$、$\sigma^2=\sum(x-\mu)^2P(x)$；或直接套二项公式（下一页）。两种方法结果应当一致——这也是很好的自我检查。

---

## 第 49 页

**课件原文（英文）**

- EXAMPLE 9 Solution
- $n=4,\ p=\dfrac{1}{2};\ q=\dfrac{1}{2}$
- $\therefore\ \mu=4\left(\dfrac{1}{2}\right)=2;$
- $\therefore\ \sigma^2=4\left(\dfrac{1}{2}\right)\left(\dfrac{1}{2}\right)=1$

**逐句翻译（中文））

- 例 9 解答
- n=4，p=1/2，q=1/2。
- 均值 $\mu=np=4\times0.5=2$。
- 方差 $\sigma^2=npq=4\times0.5\times0.5=1$（标准差 σ=1）。

**补充讲解（知识点详解））

- 解答用公式法一步到位：抛 4 次硬币期望 2 个正面、方差 1——符合直觉（对称分布的中心在 2）。
- 用定义法验证（选做）：$\mu=\sum xP(x)=0\cdot\frac{1}{16}+1\cdot\frac{4}{16}+2\cdot\frac{6}{16}+3\cdot\frac{4}{16}+4\cdot\frac{1}{16}=\frac{32}{16}=2$ ✓；$\sigma^2=\sum(x-2)^2P(x)=\frac{1+0+1+4+4}{16}\cdot\ldots=1$ ✓（各偏差平方加权：$4\cdot\frac{1}{16}+1\cdot\frac{4}{16}+0+1\cdot\frac{4}{16}+4\cdot\frac{1}{16}=16/16=1$）。
- 学习提示：公式法快，定义法通用（任何离散分布都能用）。考试若题目给了分布表但不是二项（例如骰子），必须用定义法。

---

## 第 50 页

**课件原文（英文）**

- Discrete Modeling: The Poisson Distribution
- The Poisson Recipe:
  - 1. Models the number of events over a fixed interval of time or space.
  - 2. Events happen independently, one at a time.
  - 3. The average rate of occurrence (μ) is constant.
- Field Mice Example: Wildlife scientists trap an average of 2.3 field mice per 24-hour period (μ = 2.3). What is the probability of catching exactly 4 mice in a day? Using the Poisson model, we determine the probability is exactly 11.69%.
- （图：Start → End (24h) 时间轴上的捕鼠事件点；右侧泊松分布条形图，k=4 处标 11.69%。）

**逐句翻译（中文）**

- 离散建模：泊松分布
- 泊松分布的三条配方：
  - 1. 建模"固定时间或空间区间内事件发生的次数"。
  - 2. 事件独立发生，一次一个。
  - 3. 平均发生速率（μ）保持恒定。
- 田鼠例子：野生动物学家平均每 24 小时捕获 2.3 只田鼠（μ=2.3）。求某天恰好捕获 4 只的概率。用泊松模型计算，该概率恰为 11.69%。

**补充讲解（知识点详解）**

- **泊松 vs 二项**：二项数"n 次试验中的成功数"，泊松数"一段连续时间/空间里的事件数"。泊松适用于：每小时客服来电数、每天事故数、每页错别字数、每毫升水中细菌数——没有固定"试验次数 n"，只有平均速率 μ。
- 验算例子：$P(X=4)=\dfrac{e^{-2.3}2.3^4}{4!}=\dfrac{0.10026\times27.9841}{24}=\dfrac{2.8060}{24}=0.11692\approx11.69\%$ ✓（课件数值正确）。
- 泊松的性质（背诵）：$\mu=\sigma^2=\mu$（均值与方差都等于速率 μ）——这是泊松独有的"均值方差相等"特征。
- 深层关系：泊松是二项的极限——当 n 很大、p 很小、np=μ 适中时（"稀有事件定律"），二项 ≈ 泊松。例如 10,000 人投保、每人 0.00023 出险率 → 用泊松 μ=2.3 计算远比二项省力。

---

## 第 51 页

**课件原文（英文）**

- Continuous Modeling: The Normal Distribution
- The Gaussian Blueprint:
  - Symmetric, bell-shaped, and perfectly centered on the mean (μ).
  - The total area under the entire curve equals exactly 1 (or 100%).
  - Because continuous variables have infinite possibilities, the probability of an exact value (e.g., exactly 89.1234) is zero.
  - Instead, Probability = Area. We calculate the chance of a measurement falling within a specific interval.
- （图：钟形曲线，横轴 μ−3σ 到 μ+3σ；标注 68%（1σ 内）、95%（2σ 内）、99.7%（3σ 内）。）

**逐句翻译（中文）**

- 连续建模：正态分布
- 高斯蓝图：
  - 对称、钟形，完美地以均值 μ 为中心。
  - 整条曲线下的总面积恰好等于 1（即 100%）。
  - 由于连续变量有无穷多种可能取值，某个精确值（如恰好 89.1234）的概率为零。
  - 替代方案：概率 = 面积。我们计算测量值落在特定区间内的机会。
- （图中标注 68/95/99.7 法则。）

**补充讲解（知识点详解）**

- **正态分布**是统计学最重要的分布（下一页 CLT 解释了为什么）。两参数决定一切：μ 定位置（钟的center），σ 定形状（胖瘦）。
- **68/95/99.7 法则（经验法则）**必须背：约 68% 的观测落在 μ±1σ，95% 落在 μ±2σ，99.7% 落在 μ±3σ。教材精确值为 0.6826、0.9544、0.9974（见第 53 页）。反推也常用：±1σ 之外约 32%（两侧各 16%）。
- "单点概率为 0"在图上的读法：曲线在某一点的高度是**密度**（density），不是概率；概率是两点之间曲线下的面积。这也解释了 $P(Y=a)=0$ 但 $P(Y\le a)$ 有意义。
- 易错点：σ 越大曲线越矮胖（同样总面积 1 摊得更宽）；μ 变化只是左右平移，形状不变。

---

## 第 52 页

**课件原文（英文）**

- FIGURE 4.8 Probability distributions of normal, t, chi-square, and F
- (a) Density of the standard normal distribution（标准正态分布的密度）
- (b) Density of the t (df = 3) distribution（自由度 3 的 t 分布密度）
- (c) Density of the chi-square (df = 5) distribution（自由度 5 的卡方分布密度）
- (d) Density of the F (df = 2, 6) distribution（自由度 (2,6) 的 F 分布密度）
- 横轴均为 y, value of random variable（随机变量的取值 y）

**逐句翻译（中文）**

- 图 4.8 正态、t、卡方与 F 的概率分布
- (a) 标准正态分布密度：关于 0 对称的钟形。
- (b) 自由度 df=3 的 t 分布密度：也是对称钟形，但峰更矮、尾更厚。
- (c) 自由度 df=5 的卡方分布密度：取值非负、右偏（长右尾）。
- (d) 自由度 (2,6) 的 F 分布密度：取值非负、强烈右偏。

**补充讲解（知识点详解）**

- 本页预告了后续推断统计的"四大分布家族"：正态（z 检验、大样本）、t（小样本均值检验）、卡方（方差、拟合优度、列联表独立性）、F（方差比较、方差分析）。本章只需要认识正态，但能一眼区分四张密度图对后续课程帮助极大。
- 读图要点：t 分布与正态同属对称钟形，但自由度越小尾部越厚（对极端值更宽容）；卡方与 F 只取非负值且右偏——它们是"方差类"统计量的分布。
- 学习提示：不要背这四张图的公式，先记"长相"与用途的对应关系即可。

---

## 第 53 页

**课件原文（英文）**

- FIGURE 4.9 Normal distribution
- (a) Normal curve（正态曲线）
- (b) Area under normal curve within 1 standard deviation of mean: .6826 of the total area（均值±1 个标准差内的面积：总面积的 0.6826）
- (c) Area within 2 standard deviations: .9544 of the total area（±2 个标准差内：0.9544）
- (d) Area within 3 standard deviations: .9974 of the total area（±3 个标准差内：0.9974）

**逐句翻译（中文）**

- 图 4.9 正态分布
- (a) 正态曲线（以 μ 为中心的对称钟形）。
- (b) μ±1σ 内面积为总面积的 0.6826。
- (c) μ±2σ 内为 0.9544。
- (d) μ±3σ 内为 0.9974。

**补充讲解（知识点详解）**

- 这是 68/95/99.7 法则的**教材精确版**：0.6826、0.9544、0.9974。两个版本的用途不同——经验法则（68/95/99.7）用于口算与检验，精确值用于计算题。
- 派生数值（考试常考）：
  - μ±1σ 之外 = 1−0.6826 = 0.3174，**两侧各 0.1587**；
  - μ±2σ 之外 ≈ 0.0456，单侧 0.0228；
  - μ±3σ 之外 ≈ 0.0026（千分之 2.6）。
- 图 (d) 说明：超出 3σ 的观测在正态总体中极其罕见（约 0.26%）——这也是"3σ 原则"用于异常值检测的依据（第二章提到过 outliers）。

---

## 第 54 页

**课件原文（英文）**

- Normal Application: Measuring Environmental Compliance（正态应用：测量环境合规性）
- EPA nitrogen oxide emissions in Houston. Normal Distribution: Mean μ = 70 ppb, Standard Deviation σ = 13 ppb.
- Left-Tail: Goal: < 60 ppb. z = −0.77. Area = 22.06%.
- Right-Tail: Goal: > 90 ppb. z = 1.54. Area = 6.18%.
- Interval: Goal: Between 60 and 90 ppb. Area = 71.76%.
- Takeaway: Standardizing data allows us to instantly map real-world thresholds to precise probabilities.

**逐句翻译（中文））

- 正态应用：测量环境合规性
- 休斯敦 EPA 氮氧化物排放。正态分布：均值 μ=70 ppb（十亿分之一浓度单位），标准差 σ=13 ppb。
- 左尾：目标 <60 ppb。z=−0.77。面积（概率）= 22.06%。
- 右尾：目标 >90 ppb。z=1.54。面积 = 6.18%。
- 区间：目标介于 60 与 90 ppb 之间。面积 = 71.76%。
- 结论：标准化使我们能把真实世界的阈值立即映射为精确的概率。

**补充讲解（知识点详解）**

- 这是正态应用的标准三件套：**左尾（小于某值）、右尾（大于某值）、区间（两值之间）**。三类问题共用一个套路：
  1. 标准化：$z=\dfrac{y-\mu}{\sigma}$。左尾：$z=(60-70)/13=-0.77$；右尾：$z=(90-70)/13=1.54$；
  2. 查标准正态表：$P(Z<-0.77)=0.2206$；$P(Z>1.54)=1-0.9382=0.0618$；
  3. 区间用加减组合：$P(60<Y<90)=1-0.2206-0.0618=0.7176$ ✓（三个数互相验算，总和为 1）。
- 验算通过：0.2206+0.0618+0.7176=1.0000 ✓——这就是"总面积为 1"的实际用途。
- 读表细节：标准正态表通常给出 $P(Z<z)$（累积概率）。右尾 = 1 − 累积值；左尾直接读；z 为负时用对称性 $P(Z<-z)=P(Z>z)$。

---

## 第 55 页

**课件原文（英文）**

- Standardizing Reality: Z-Scores
- The Universal Translator: A Z-score tells you exactly how many standard deviations a specific value is away from the average. It translates any normal distribution into a standard language.
  $Z=\dfrac{\text{Value} - \text{Mean}}{\text{Standard Deviation}}$
- Vehicle Emissions Example: Average emission is 70 ppb (μ) with a standard deviation of 13 (σ). What is the probability a vehicle emits more than 90 ppb? 90 translates to a Z-score of 1.54. Using the standard normal table, we find only a 6.18% probability of exceeding this level.
- （图：Real World Data (ppb) 70 → 90 与 Standard Normal (Z-score) 0 → 1.54 上下对应。）

**逐句翻译（中文）**

- 标准化现实：Z 分数
- 通用翻译器：Z 分数告诉你某个具体值距离平均值**恰好几个标准差**。它把任何正态分布翻译成一种标准语言。
  $Z=\dfrac{\text{取值} - \text{均值}}{\text{标准差}}$
- 汽车排放例子：平均排放 70 ppb（μ），标准差 13（σ）。一辆车排放超过 90 ppb 的概率是多少？90 换算成 Z 分数为 1.54。查标准正态表，超过该水平的概率仅 6.18%。

**补充讲解（知识点详解）**

- **Z 分数（标准化）**是本章最重要的计算工具，三重含义要分清：
  1. **位置度量**：z=1.54 意为"比均值高 1.54 个标准差"；z 可正可负（负 = 低于均值）；
  2. **跨分布比较器**：数学 85 分（μ=70, σ=10, z=1.5）与物理 90 分（μ=80, σ=8, z=1.25）——数学相对更出色，因为 z 更大。不同单位、不同分布的观测，只有变成 z 才能直接比较；
  3. **查表钥匙**：任何正态问题都先标准化成 Z~N(0,1)，再查同一张标准正态表——"通用翻译器"之名由此而来。
- 计算细节：z=(90−70)/13=20/13=1.538，取两位小数 1.54 查表。查表前**四舍五入到两位**是教材惯例，也是答案略有差异的常见原因。
- 下图的双轴对应（ppb 轴 vs Z 轴）直观展示"平移+缩放"：70→0，90→1.54，曲线形状完全不变。

---

## 第 56 页

**课件原文（英文）**

- Consider a normal distribution with μ = 20 and σ = 2. Determine the probability that a measurement will be less than 23.
- Solution: When first working problems of this type, it might be a good idea to draw a picture so that you can see the area in question, as we have in Figure 4.13.
- （图：正态曲线，μ=20 处峰，23 处竖线，左侧面积标 .9332。）
- To determine the area under the curve to the left of the value y = 23, we first calculate the number of standard deviations y = 23 lies away from the mean.
  $z=\dfrac{y-\mu}{s}=\dfrac{23-20}{2}=1.5$
- Thus, y = 23 lies 1.5 standard deviations above μ = 20. Referring to Table 1 in the Appendix, we find the area corresponding to z = 1.5 to be .9332. This is the probability that a measurement is less than 23.

**逐句翻译（中文）**

- 设正态分布 μ=20、σ=2。求测量值小于 23 的概率。
- 解答：初次做这类题时，建议先画一张图（如图 4.13），看清所求面积的位置。
- 为确定 y=23 左侧曲线下的面积，先计算 23 距均值有多少个标准差：
  $z=\dfrac{y-\mu}{s}=\dfrac{23-20}{2}=1.5$。
- 因此 y=23 位于 μ=20 之上 1.5 个标准差处。查附录表 1，z=1.5 对应的（累积）面积为 0.9332。这就是测量值小于 23 的概率。

**补充讲解（知识点详解）**

- 这是教材（Ott & Longnecker 例 4.13）的完整规范解法，三步模板值得模仿：**画图 → 标准化 → 查表**。画图的价值在于判断"要的是左侧面积还是右侧"，初学者翻错方向多半是因为没画图。
- 查表读数：z=1.5 → 累积面积 0.9332，故 $P(Y<23)=0.9332$（93.32%）。若题目问"大于 23"，则为 1−0.9332=0.0668。
- ⚠️ 课件标注：公式分母写作 $s$（样本标准差符号），此处分布参数其实是总体标准差，规范记法应为 $\sigma$；数值计算不受影响。
- 连续分布的记号细节：$P(Y<23)$ 与 $P(Y\le23)$ 相等（单点概率为 0），因此不等号是否带等号不影响答案——与离散分布（第 13 页例 2）形成鲜明对比。

---

## 第 57 页

**课件原文（英文）**

- The Pitfall of Data Collection: Bias vs. Randomness（数据收集的陷阱：偏差 vs 随机）
- A sophisticated probability model is entirely useless if the data is biased.
- Selection Bias: The 1936 Literary Digest Disaster（选择偏差：1936 年《文学文摘》的灾难）
  - The magazine mailed 10 million surveys to predict the US Election. And disaster.
  - They used phone books and club memberships, systematically excluding the poor.
  - Massive amounts of bad data always lose. They predicted Landon; Roosevelt won in a landslide.
  - （图：靶纸上箭头全部偏向一侧——"不准但一致"。）
- Simple Random Sample: The Gallup Triumph（简单随机抽样：盖洛普的胜利）
  - George Gallup polled only 50,000 people, but ensured every individual had an equal probability of being selected.
  - He accurately predicted the Roosevelt victory.
  - （图：靶纸上箭头围绕靶心散布——"准但分散"。）

**逐句翻译（中文）**

- 数据收集的陷阱：偏差 vs 随机性
- 如果数据有偏，再精巧的概率模型也毫无用处。
- 选择偏差——1936 年《文学文摘》的灾难：该杂志寄出 1,000 万份调查问卷预测美国大选，结果酿成灾难。他们使用电话簿和俱乐部会员名单作为抽样框，系统性地排除了穷人。大量坏数据必输无疑。他们预测兰登获胜，罗斯福却以压倒性优势胜出。
- 简单随机抽样——盖洛普的胜利：盖洛普只调查了 5 万人，但确保每个人都有**同等的被抽中概率**。他准确预测了罗斯福的胜利。

**补充讲解（知识点详解）**

- 这是统计学史上最著名的抽样教训，两个靶纸图是点睛之笔：
  - 《文学文摘》的箭头"一致但整体偏斜"= **偏差（bias）**：样本系统性偏离总体，样本量再大（1,000 万份！）也无法纠正——大数量的错误数据只会更自信地错。1936 年背景：大萧条中装得起电话、加入俱乐部的人多为富人，而富人倾向投兰登；
  - 盖洛普的箭头"围绕靶心随机散布"= **随机误差（randomness）**：样本会有波动，但没有系统性方向；误差随样本设计可控，且可用概率量化。
- 核心结论一句话：**偏差靠随机化消除，不靠样本量**。这是推断统计可靠性的前提——第 4 步"统计推断"的全部概率公式都建立在"随机抽样"假设之上。
- 学习提示：本章从第 1 页讲到现在，最后用这页警示"模型再好，数据有偏全白搭"——概率论解决问题，但解决不了数据质量问题。判断题高频："样本越大估计越准——错（有偏时越大越错）"。

---

## 第 58 页

**课件原文（英文）**

- The Magic of the Central Limit Theorem (CLT)（中心极限定理的魔力）
- The Most Important Theorem in Statistics（统计学中最重要的定理）
- Take any population, no matter how weirdly shaped or heavily skewed.
- If you take repeated random samples of size n, and calculate their averages…
- As n gets larger (usually > 30), the distribution of those averages magically transforms into a Normal Distribution.
- This is why the Normal Distribution rules data science: it allows us to use normal probability rules on almost anything at scale.
- （图：Population（偏态直方图）→ n=5 → n=10 → n=25（逐步变成对称钟形正态）。）

**逐句翻译（中文）**

- 中心极限定理（CLT）的魔力
- ——统计学中最重要的定理
- 取任意总体，无论其形状多么怪异、偏斜多么严重。
- 如果从中反复抽取容量为 n 的随机样本，并计算各样本的均值……
- 随着 n 变大（通常 >30），这些**均值的分布**会神奇地变为正态分布。
- 这就是正态分布统治数据科学的原因：它让我们能对几乎任何事物在大规模上使用正态概率规则。
- （图：总体分布 → 样本均值分布随 n=5、10、25 逐渐对称钟形化。）

**补充讲解（知识点详解）**

- CLT 严格表述（本课程需要掌握的版本）：若总体均值为 μ、标准差为 σ，则当样本容量 n 足够大时，样本均值 $\bar Y$ 近似服从正态分布 $N(\mu,\ \sigma^2/n)$，且 n 越大近似越好。
- 三个"魔法点"逐一解读：
  1. **总体可以任意怪异**（图中最左边的双峰偏态分布）——CLT 对总体形状几乎不作要求；
  2. **正态的是"均值的分布"，不是数据本身**：原始数据依旧偏态，但把"每次抽 n 个算平均"重复很多次，这些平均数呈正态。初学者最大误区就是把两者混同；
  3. **n>30 是经验阈值**：总体越对称所需 n 越小，越偏斜则需更大 n。
- 图中 n=5→10→25 的渐变就是"近似程度随 n 提升"的可视化。
- 意义：这解释了为什么第 51–56 页花大力气讲正态与 z 表——**因为样本均值最终都会正态**，正态概率规则由此成为推断统计的通用引擎（置信区间、假设检验的 z/t 检验都站在这里）。

---

## 第 59 页

**课件原文（英文）**

- Checking Assumptions: Normal Probability Plots（检验假设：正态概率图）
- Trust, But Verify（信任，但要验证）
- Many data science algorithms assume the underlying data is normally distributed. How do we visually prove this?
- The Quantile-Quantile (Q-Q) Plot:
  - We plot the quantiles of our actual data against the theoretical quantiles of a perfect normal distribution.
  - Straight Line: The population perfectly follows a normal distribution. Proceed with confidence.
  - Curving Away: The data is skewed. The assumption of normality fails, and we must adjust our modeling approach.
- （图：横轴 Theoretical Quantiles (Normal)，纵轴 Sample Quantiles；数据点大致沿直线（Normal Center），两端偏离直线的点标注 Skewed Extremes。）

**逐句翻译（中文））

- 检验假设：正态概率图
- 信任，但要验证
- 许多数据科学算法假定底层数据服从正态分布。我们如何用可视化方式验证这一点？
- 分位数-分位数图（Q-Q 图）：
  - 把实际数据的分位数与完美正态分布的理论分位数画在同一张图上。
  - 点落在直线上：总体完美服从正态分布，可以放心继续。
  - 点弯离直线：数据偏态，正态假设不成立，必须调整建模方法。
- （图：散点主体沿参考直线，两端偏离——"偏斜的极端值"。）

**补充讲解（知识点详解））

- Q-Q 图的原理：把数据排序后，第 k 个点与其"理论上应有的位置"（若数据正态，它应落在哪个分位）配对画散点。数据正态 → 点落在 y=x 参考直线上；偏离方式还携带"怎么偏"的信息：
  - 两端上翘/下垂呈弧形 → 偏态（右偏：右上端上翘）；
  - S 形 → 双峰或重尾；
  - 中段直、尾部离开 → 极端值/厚尾（图中 Skewed Extremes 标注）。
- "Trust, But Verify" 的实操含义：CLT 保障的是**样本均值**的正态性，而很多算法（如某些回归诊断）要求**原始数据**正态——这两件事不同，后者必须用 Q-Q 图逐变量检查。
- 判断题方向：Q-Q 图不是"检验"（那是假设检验的任务，如 Shapiro-Wilk），而是"诊断图"——直观、快速，适合第一步筛查。

---

## 第 60 页

**课件原文（英文）**

- Synthesis: The Data Scientist's Path（综合：数据科学家的路径）
- Data Science is not about eliminating uncertainty—it is about precisely quantifying it to make the best possible decisions.
- （流程图五步：Raw Data（原始数据）→ Random Sampling guarantees integrity.（随机抽样保证完整性）→ CLT provides the bridge to scale.（CLT 提供通向规模的桥梁）→ Distributions model reality.（分布为现实建模）→ Informed Decision.（有依据的决策）。）

**逐句翻译（中文）**

- 综合：数据科学家的路径
- 数据科学不是要消除不确定性——而是要精确地量化它，从而做出最好的决策。
- 五步路径：原始数据 → 随机抽样保证数据完整性 → 中心极限定理提供通向大规模推断的桥梁 → 概率分布为现实建模 → 做出有依据的决策。

**补充讲解（知识点详解）**

- 本页是对全章的收束，五步恰好对应本章五个板块：
  1. **Raw Data**（第 4–5 页：变异性与噪声）；
  2. **Random Sampling**（第 57 页：偏差 vs 随机——数据质量的地基）；
  3. **CLT**（第 58 页：为什么可以用正态工具处理一切）；
  4. **Distributions**（第 41–56 页：二项/泊松/正态为不同类型的随机现象建模）；
  5. **Informed Decision**（第 37–40 页贝叶斯 + 后续章节的推断）。
- 开头那句话是整门课的价值观：不确定性与噪声永存，统计学的目标是**量化**不确定性（给出概率、置信度），而非假装它不存在。带着这句话进入后续章节的估计与检验，所有方法的存在意义都会清晰。

---

## 第 61 页

**课件原文（英文）**

- Thank you

**逐句翻译（中文）**

- 谢谢

**补充讲解（知识点详解）**

结束页。第三章到此完整结束。

---

## 本章知识图谱小结

```
概率 Probability
├─ 基础语言：随机实验 / 样本空间 S / 事件（集合记号 ∪ ∩ ' ⊂）
├─ 两种概率观
│   ├─ 古典 P(E)=Ne/N（理论、等可能、先验）
│   └─ 经验 P(E)≈ne/n（数据、重复试验、大数定律）
├─ 无条件概率四法则
│   ├─ 0 ≤ P ≤ 1
│   ├─ P(A)+P(Ā)=1（补集：解"至少"题的钥匙）
│   ├─ 互斥：P(A∪B)=P(A)+P(B)
│   └─ 一般：P(A∪B)=P(A)+P(B)−P(A∩B)
├─ 条件概率：P(A|B)=P(A∩B)/P(B)；乘法法则 P(A∩B)=P(A)P(B|A)
│   └─ "聚光灯"比喻：新信息缩小宇宙
├─ 独立性：P(A|B)=P(A) ⇔ P(A∩B)=P(A)P(B)
│   └─ 有放回（独立，宇宙重置）/ 无放回（相依，宇宙收缩）
│   └─ 互斥 ≠ 独立（最大陷阱）
├─ 贝叶斯定理：P(B|E)=P(E|B)P(B)/ΣP(E|Bi)P(Bi)
│   ├─ 先验 → 似然 → 后验；频率树/自然频率法
│   └─ 假阳性悖论：罕见事件+不完美检测 → 阳性≠确诊（基础率谬误）
├─ 随机变量
│   ├─ 离散：概率分布三性质（0~1、和为1、可加）
│   │   ├─ 二项 b(x;n,p)=C(n,x)p^x q^(n−x)，μ=np，σ²=npq（四条件）
│   │   └─ 泊松 P(X=k)=μ^k e^(−μ)/k!，μ=σ²（三条件；二项的稀有事件极限）
│   └─ 连续：概率=面积，单点概率为 0
│       └─ 正态：对称钟形；68/95/99.7；z=(y−μ)/σ 标准化查表
└─ 推断的根基
    ├─ 偏差 vs 随机：随机抽样消除偏差（1936 Literary Digest 教训）
    ├─ 中心极限定理：样本均值的分布随 n(>30) 趋近正态
    └─ Q-Q 图：验证正态假设的诊断工具
```

## 课件勘误与标注汇总

| 页码 | 原文问题 | 正确/说明 |
|---|---|---|
| p4, p5 | Despite of / Many aspect / data dan / theory that to help | 拼写语法问题：Despite；Many aspects；dan→and；句式重组 |
| p6 | Sample space 记作 "space N" | 教材惯例记作 S |
| p8/p9 | c 小题问 "neither type A nor type O"，解答按 "neither A nor B" 作答 | 按题面：既非 A 非 O = 7/50=0.14；23/50 对应"既非 A 非 B" |
| p9 | "or P(A')+P(B')" | 错误：P(neither A nor B)=P(A'∩B')=1−P(A∪B)；P(A')+P(B') 可超过 1 |
| p19 | 第二个乘法式印作 P(A∩B)=P(B)P(B\|A) | 应为 P(A∩B)=P(B)P(A\|B) |
| p34 | "who double in mathematics" | 应为 dabbled（兼涉） |
| p40 | P(C)=0.000008 | 8/100,000=0.00008（小数点错误）；实际计算用 0.00008，答案 0.000354 正确 |
| p41 | 离散变量 "Scale: Finite" | 严格应为 countable（可数，未必有限） |
| p56 | z=(y−μ)/s 中分母写作 s | 此处应为总体标准差 σ |
