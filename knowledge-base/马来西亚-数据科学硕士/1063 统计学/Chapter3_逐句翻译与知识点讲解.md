# Chapter 3 逐句翻译与知识点讲解

> 课程：MCST1063 | Statistics for Data Science
> 课件：Chapter 3 — Probability（概率）
> 讲者：Dr Sharin Hazlin binti Huspi
> 参考教材：An Introduction to Statistical Methods and Data Analysis (7th Edition), pp.149–212
> 说明：按原 PDF 页序组织，每页含「原文 → 逐句翻译 → 知识点讲解」。第三章有大量纯图片页（第 7、10、12、15–17、20、27、32、35–36、41–42、50–60 页等），已逐张核对原页并抄录图中英文后翻译。

---

## 章节概述

本章从「不确定性」出发，建立概率论的核心工具：
1. 概率概览：变异性、随机试验、样本空间、古典概率与经验概率、互斥、概率性质、并集与交集。
2. 条件概率：公式、乘法规则、缩小样本空间、独立性。
3. 贝叶斯定理：逆概率、先验/后验、检测 Example。
4. 随机变量与分布：离散 vs 连续、二项分布、泊松分布、正态分布、z 分数。
5. 抽样与推断桥梁：偏差 vs 随机抽样、中心极限定理、Q-Q 图。

## 学习要点

- P(A|B) = P(A∩B)/P(B)，P(B)>0；独立 ⟺ P(A∩B)=P(A)P(B)。
- 互斥 ≠ 独立：互斥事件通常高度相关。
- 贝叶斯公式：后验 ∝ 似然 × 先验。
- 正态：面积＝概率；z=(x−μ)/σ；68/95/99.7 法则。
- CLT：样本均值的分布近似正态（通常 n>30），无论总体形状如何。

---

## 第 1 页（封面）

**原文**：Chapter 3: Probability / Prepared by: Dr Sharin Hazlin binti Huspi / Faculty of Computing Innovating Sustainable Solutions / MCST1063 | STATISTICS FOR DATA SCIENCE
**翻译**：第 3 章：概率／编写者：Sharin Hazlin binti Huspi 博士／计算机学院·创新可持续解决方案／MCST1063｜数据科学统计学

---

## 第 2 页（CHAPTER CONTENT）

**原文**
> CHAPTER CONTENT
> OVERVIEW OF PROBABILITY
> CONDITIONAL PROBABILITY
> INDEPENDENT EVENTS
> BAYES'S THEOREM
> Refer book An Introduction to Statistical Methods and Data Analysis (7th Edition) (Page: 149-212)

**翻译**
> 章节内容
> 概率概览
> 条件概率
> 独立事件
> 贝叶斯定理
> 参考教材：《An Introduction to Statistical Methods and Data Analysis》第 7 版（第 149–212 页）

---

## 第 3 页（分隔页）

**原文／翻译**：OVERVIEW OF PROBABILITY → 概率概览

---

## 第 4 页（BASIC CONCEPT）

**原文**
> The discipline of statistics deals with the collection and analysis of data.
> Despite of variability of the results (data), a statistician tries to find a pattern.
> Due to 'noise', not all data fit into the pattern.
> Variability: a proper statistical methods can help us understand data collected under inherent variability.
> Because of variability, many decisions have to be made that involve uncertainties.
> In medical research: interest may center on the effectiveness of a new covid vaccine.
> Meteorologist: interested in predicting the probability of rain.
> Environmentalist: test whether new controls have resulted in a reduction in pollution.

**翻译**
> 统计学这门学科处理数据的收集与分析。
> 尽管结果（数据）存在变异性，统计学家仍试图找出模式。
> 由于"噪声"，并非所有数据都符合该模式。
> 变异性：恰当的统计方法能帮助我们理解在固有变异性下收集的数据。
> 由于变异性，许多决策不得不在不确定中做出。
> 在医学研究中：关注点可能是新型新冠疫苗的有效性。
> 气象学家：关心预测下雨的概率。
> 环境学家：检验新的管控措施是否减少了污染。

**讲解**
Variability（变异性）是统计学的出发点；Noise（噪声）是偏离模式的随机波动。三个例子分别对应假设检验、概率预测、前后对比。

---

## 第 5 页

**原文**
> Statistics is part of important "plan-do-study-act" cycle.
> Questions are raised and investigations planned and carried out.
> The resulting data are studied and analyzed.
> The acted upon and often raising new questions.
> Many aspect of statistics:
> Some people get interested in the subject by collecting data and trying to make sense out of their observations.
> Some focus on theory that to help describe the error structure associated with the various estimates of the patterns.
> Appropriate probability and mathematical models are required to make sense out of complicated data sets.
> Foundations of statistics and probabilistic foundation can provide model for complicated dataset.

**翻译**
> 统计学是重要的"计划—执行—研究—行动"循环的一部分。
> 提出问题，规划并实施调查。
> 对由此产生的数据进行研究和分析。
> 据此采取行动，并常常引出新的问题。
> 统计学的多个方面：
> 有些人因收集数据、试图理解观察结果而对这门学科产生兴趣。
> 有些人专注于理论，以帮助描述与各种模式估计相关的误差结构。
> 需要恰当的概率模型和数学模型才能理解复杂数据集。
> 统计学基础和概率基础能够为复杂数据集提供模型。

**讲解**
PDSA 循环（Deming 循环）强调统计是迭代改进的一部分。原文 "The acted upon" 语法有误，应为 "Action is taken on the results"。

---

## 第 6 页（NOTATION）

**原文**
> Random experiments: outcome that cannot be predicted with certainty.
> Outcome space: collection of all outcomes.
> Sample space or space N: collection of every possible outcomes.
> NOTATION

**翻译**
> 随机试验：结果无法确定性预测的实验。
> 结果空间：所有结果的集合。
> 样本空间或空间 N：每一个可能结果的集合。
> 记号

**讲解**
Sample space S（课件写 N）是所有可能结果的集合，如掷骰子 S={1,2,3,4,5,6}。Event（事件）是样本空间的子集。

---

## 第 7 页（Two Lenses for Measuring the Future，已核对原页）

**原文（图中文字）**
> Two Lenses for Measuring the Future.
> Classical Probability: P(E) = Ne/N. Theory-driven. Used when all outcomes are known and equally likely. Deduced by logic before the event happens. Diagram labels: Sample Space, Known Outcomes, Theoretical Overlay, S={H,T}.
> Empirical / Relative Frequency: P(E) ≈ ne/n. Data-driven. Used when observing a large number of trials. Discovered by repetition and real-world observation. Figure labels: Total Trials: n=500; =250 Heads; =250 Tails; Heads (nₕ); Tails (nₜ); Outcome Frequency; Trial Number.

**翻译**
> 衡量未来的两种视角。
> 古典概率：P(E) = Ne/N。理论驱动。适用于所有结果已知且等可能的情况。在事件发生前通过逻辑推导得出。图中标注：样本空间、已知结果、理论覆盖层、S={H,T}。
> 经验／相对频率概率：P(E) ≈ ne/n。数据驱动。适用于观察大量试验的情况。通过重复和现实观察发现。图中标注：总试验次数 n=500；250 次正面；250 次反面；正面次数 nₕ；反面次数 nₜ；结果频率；试验序号。

**讲解**
古典概率靠先验逻辑（如公平硬币正面概率 1/2）；经验概率靠大数定律——试验次数越多，相对频率越接近真实概率。注意 nₑ 是事件发生次数，n 是总试验次数。

---

## 第 8 页（EXAMPLE 1）

**原文**
> A sample of 50 people, 21 had type O blood, 22 had type A blood, 5 had type B blood and 2 had type AB blood. Set up a frequency distribution and find the following probabilities:
> a. A person has type O blood.
> b. A person has type A or type B blood.
> c. A person has neither type A nor type O blood.
> d. A person does not have type AB blood.
> Type Frequency: A 22, B 5, AB 2, O 21, Total 50.

**翻译**
> 50 人的样本中，21 人为 O 型血，22 人为 A 型，5 人为 B 型，2 人为 AB 型。建立频数分布并求下列概率：
> a. 此人为 O 型血。
> b. 此人为 A 型或 B 型血。
> c. 此人既非 A 型也非 O 型血。
> d. 此人不是 AB 型血。
> 血型与频数：A 22，B 5，AB 2，O 21，合计 50。

---

## 第 9 页（EXAMPLE 1 SOLUTION）

**原文**
> a. P(O) = f/n = 21/50
> b. P(A or B) = P(A)+P(B) = 22/50 + 5/50 = 27/50
> c. P(neither A nor B) = 1 − (5/50 + 22/50) = 23/50 or P(A')+P(B')
> d. P(not AB) = 1 − P(AB) = 1 − 2/50 = 48/50 = 24/25

**翻译**
> a. P(O) = f/n = 21/50
> b. P(A 或 B) = P(A)+P(B) = 22/50 + 5/50 = 27/50
> c. P(既非 A 也非 B) = 1 − (5/50 + 22/50) = 23/50，或 P(A')+P(B')
> d. P(非 AB) = 1 − P(AB) = 1 − 2/50 = 48/50 = 24/25

**讲解**
c 的结果 23/50 对应「既非 A 也非 B」＝O+AB＝21+2＝23，正确。但解中写 "or P(A')+P(B')" 不严谨：应为 P(A'∩B')，因为 A' 与 B' 并不互斥（AB 型同时属于两者），直接相加会重复计 AB。d 正确。

---

## 第 10 页（MUTUAL EXCLUSIVE，已核对原页）

**原文（图中文字）**
> MUTUAL EXCLUSIVE
> Two events A and B are said to be mutually exclusive if (when the experiment is performed a single time) the occurrence of one of the events excludes the possibility of the occurrence of the other event.
> If two events, A and B, are mutually exclusive, the probability that either event occurs is P(either A or B) = P(A) + P(B).

**翻译**
> 互斥
> 若（在单次试验中）一个事件的发生排除了另一个事件发生的可能性，则称事件 A 与 B 互斥。
> 若两个事件 A、B 互斥，则任一事件发生的概率为 P(A 或 B) = P(A) + P(B)。

**讲解**
互斥＝A∩B=∅（交集为空）。注意互斥不等于独立：若 P(A),P(B)>0 且互斥，则 P(A|B)=0≠P(A)，二者强烈相关。

---

## 第 11 页（PROPERTIES OF PROBABILITY）

**原文**
> PROPERTIES OF PROBABILITY
> φ: null or empty set
> A ⊂ B: A is subset of B
> A ∪ B: union of A and B
> A ∩ B: intersection of A and B
> A': complement of A

**翻译**
> 概率的性质
> φ：空集
> A ⊂ B：A 是 B 的子集
> A ∪ B：A 与 B 的并集
> A ∩ B：A 与 B 的交集
> A'：A 的补集

**讲解**
集合记号是概率的语言。并集对应"或"，交集对应"且"，补集对应"非"。

---

## 第 12 页（The Absolute Boundaries of Chance，已核对原页）

**原文（图中文字）**
> The Absolute Boundaries of Chance.
> Slider from 0 (Impossible) to 1 (Sure Thing), Event A at 0.25.
> Event A / Event A-bar (Not A).
> P(A) + P(Ā) = 1.

**翻译**
> 概率的绝对边界。
> 从 0（不可能）到 1（必然）的滑块，事件 A 位于 0.25。
> 事件 A／事件 A 的补（非 A）。
> P(A) + P(Ā) = 1。

**讲解**
公理：0 ≤ P(A) ≤ 1；P(S)=1；互斥事件的可加性。补集公式是解题常用工具。

---

## 第 13 页（EXAMPLE 2）

**原文**
> Hospital records indicated that maternity patients stayed in the hospital for the number of days shown in the distribution. Find these probabilities:
> a. A patient stayed exactly 5 days.
> b. A patient stayed less than 6 days.
> c. A patient at most 4 days.
> d. A patient stayed at least 5 days.
> Number of days stayed / Frequency: 3→15, 4→32, 5→56, 6→19, 7→5, Total 127.

**翻译**
> 医院记录显示产妇住院天数分布如下。求下列概率：
> a. 患者恰好住院 5 天。
> b. 患者住院少于 6 天。
> c. 患者最多住院 4 天。
> d. 患者至少住院 5 天。
> 住院天数／频数：3 天 15 人，4 天 32 人，5 天 56 人，6 天 19 人，7 天 5 人，合计 127 人。

---

## 第 14 页（EXAMPLE 2 SOLUTION）

**原文**
> a) P(x=5)
> b) P(x=3)+P(x=4)+P(x=5)
> c) P(x=3)+P(x=4)
> d) 1−(P(x=3)+P(x=4))

**翻译**
> a) P(x=5)
> b) P(x=3)+P(x=4)+P(x=5)
> c) P(x=3)+P(x=4)
> d) 1−(P(x=3)+P(x=4))

**讲解**
补上数值：a) 56/127≈0.441；b) (15+32+56)/127=103/127≈0.811；c) 47/127≈0.370；d) 80/127≈0.630。d 与 "at least 5" 一致（5、6、7 天）。

---

## 第 15 页（Union and Intersection，已核对原页）

**原文（图中文字）**
> Union and Intersection
> The union of two events A and B is the set of all outcomes that are included in either A or B (or both). The union is denoted as A∪B.
> The intersection of two events A and B is the set of all outcomes that are included in both A and B. The intersection is denoted as A∩B.
> Consider two events A and B; the probability of the union of A and B is P(A∪B) = P(A) + P(B) − P(A∩B).

**翻译**
> 并集与交集
> 两事件 A、B 的并集是所有属于 A 或属于 B（或两者都属于）的结果组成的集合，记作 A∪B。
> 两事件 A、B 的交集是同时属于 A 和 B 的所有结果组成的集合，记作 A∩B。
> 对事件 A、B，并集的概率为 P(A∪B) = P(A) + P(B) − P(A∩B)。

**讲解**
这是加法规则（addition rule）。减去交集是因为 A、B 重叠部分在 P(A)+P(B) 中被算了两次。若互斥，交集为 0，公式退化为第 10 页形式。

---

## 第 16 页（The Logic of Events，已核对原页）

**原文（图中文字）**
> The Logic of Events
> Mutually Exclusive: Events cannot happen at the same time. If A occurs, B cannot. P(A or B) = P(A) + P(B).
> Intersection (AND): Only the outcomes where both events occur simultaneously. Venn diagram: Even / >3 with dice.
> Union (OR): Outcomes included in either Event A, Event B, or both.

**翻译**
> 事件的逻辑
> 互斥：事件不能同时发生。若 A 发生，B 就不能发生。P(A 或 B) = P(A) + P(B)。
> 交集（AND）：只有两个事件同时发生的结果。韦恩图示例：骰子点数"偶数"与">3"。
> 并集（OR）：属于事件 A、事件 B 或两者的结果。

**讲解**
韦恩图中交集是两圆重叠的绿色区域；并集是两个圆的全部蓝色区域。骰子例子：A={2,4,6}（偶数），B={4,5,6}（>3），交集={4,6}，并集={2,4,5,6}。

---

## 第 17 页（Synthesis: The Laws of the Unconditional Universe，已核对原页）

**原文（图中文字）**
> Synthesis: The Laws of the Unconditional Universe.
> The Scale: 0 ≤ P(A) ≤ 1.
> The Complement: P(A) + P(Ā) = 1.
> Mutually Exclusive: P(A∪B) = P(A) + P(B).
> The Overlap: P(A∪B) = P(A) + P(B) − P(A∩B).
> These laws map the entire static universe. But what happens when the universe changes?

**翻译**
> 综合：无条件宇宙的法则。
> 尺度：0 ≤ P(A) ≤ 1。
> 补集：P(A) + P(Ā) = 1。
> 互斥：P(A∪B) = P(A) + P(B)。
> 重叠：P(A∪B) = P(A) + P(B) − P(A∩B)。
> 这些法则描绘了整个静态宇宙。但当"宇宙"发生变化时会怎样？

**讲解**
最后一句引出条件概率：当我们获得新信息（样本空间缩小）时，概率需要重新计算。

---

## 第 18 页（分隔页）

**原文／翻译**：CONDITIONAL PROBABILITY → 条件概率

---

## 第 19 页（BASIC CONCEPT）

**原文**
> The conditional probability of an event A, given that event B has occurred, is defined by: P(A|B) = P(A∩B)/P(B), provided that P(B)>0.
> The probability that two events, A and B, both occur is given by the multiplication rule: P(A∩B) = P(A)P(B|A) or by P(A∩B) = P(B)P(A|B).

**翻译**
> 在事件 B 已发生的条件下，事件 A 的条件概率定义为：P(A|B) = P(A∩B)/P(B)，其中 P(B)>0。
> 两事件 A、B 同时发生的概率由乘法规则给出：P(A∩B) = P(A)P(B|A)，或 P(A∩B) = P(B)P(A|B)。

**讲解**
课件第二个式子写成 P(B)P(B|A) 是笔误，正确为 P(B)P(A|B)。竖线 "|" 读作 given that（在……条件下）。

---

## 第 20 页（Formalizing the Concept，已核对原页）

**原文（图中文字）**
> Formalizing the Concept: Conditional Probability.
> The target event inside the restricted space.
> GIVEN THAT / GIVEN THAT.
> P(A|B) = P(A∩B)/P(B).
> The new, shrunk universe (The Spotlight).
> Key Insight: Unconditional probability divides by everything. Conditional probability divides only by what we now know to be true.

**翻译**
> 概念形式化：条件概率。
> 受限空间内的目标事件。
> 给定条件／给定条件。
> P(A|B) = P(A∩B)/P(B)。
> 新的、缩小的宇宙（聚光灯）。
> 关键洞见：无条件概率除以全部；条件概率只除以我们已知为真的部分。

**讲解**
分母 P(B) 就是把样本空间从 S 缩小到 B。分子 P(A∩B) 是在缩小后的空间中仍属于 A 的部分。

---

## 第 21 页（EXAMPLE 3）

**原文**
> The probability that Sam parks in a no-parking zone and gets a parking ticket is 0.06, and the probability that Sam cannot find a legal parking space and to park in the no-parking zone is 0.2. On Tuesday, Sam arrives at school and has to park in a no-parking zone. Find the probability that he will get a parking ticket.

**翻译**
> Sam 把车停在禁停区并收到罚单的概率是 0.06；Sam 找不到合法车位而停在禁停区的概率是 0.2。周二，Sam 到校后不得不停在禁停区。求他收到罚单的概率。

---

## 第 22 页（EXAMPLE 3 SOLUTION）

**原文**
> Let: N = parking in a no-parking zone; T = getting a ticket.
> Then P(T|N) = P(N and T)/P(N) = 0.06/0.20 = 0.30

**翻译**
> 设 N＝停在禁停区，T＝收到罚单。
> 则 P(T|N) = P(N 且 T)/P(N) = 0.06/0.20 = 0.30

**讲解**
已知"已停在禁停区"，样本空间缩小到 N，所以除以 P(N)=0.2 而非 1。

---

## 第 23 页（EXAMPLE 4）

**原文**
> A recent survey asked 100 people if they thought women in the armed forces should be permitted to participate in combat. The results are shown. Find: a. The respondent answered yes, given that the respondent was a female. b. The respondent was a male, given that the respondent answered no. Gender / Yes / No / Total: Male 32/18/50; Female 8/42/50; Total 40/60/100.

**翻译**
> 最近一项调查询问 100 人是否认为武装部队中的女性应被允许参加作战。结果如下。求：a. 已知受访者是女性，她回答"是"的概率。b. 已知受访者回答"否"，他是男性的概率。性别／是／否／合计：男性 32/18/50；女性 8/42/50；合计 40/60/100。

---

## 第 24 页（EXAMPLE 4 Solution）

**原文**
> Let M = male, Y = answered yes, F = female, N = answered no.
> a. P(Y|F) = P(F∩Y)/P(F). P(F∩Y)=8/100, P(F)=50/100. Thus P(Y|F) = (8/100)/(50/100) = 4/25.
> b. P(M|N) = P(N∩M)/P(N). P(N∩M)=18/100, P(N)=60/100. Thus P(M|N) = (18/100)/(60/100) = 3/10.

**翻译**
> 设 M＝男性，Y＝回答"是"，F＝女性，N＝回答"否"。
> a. P(Y|F) = P(F∩Y)/P(F)。P(F∩Y)=8/100，P(F)=50/100。故 P(Y|F) = (8/100)/(50/100) = 4/25。
> b. P(M|N) = P(N∩M)/P(N)。P(N∩M)=18/100，P(N)=60/100。故 P(M|N) = (18/100)/(60/100) = 3/10。

**讲解**
列联表是条件概率的标准题型：分母取"已知条件"那一行或列的总计。

---

## 第 25–26 页（EXAMPLE 5）

**原文**
> Many scientific papers rely on conducting experiments or surveys. They often provide summarized statistics we use to analyze and interpret how certain factors affect one another. Imagine you conducted a survey where you asked 100 men and women of all ages if they eat meat and obtain the following results. That the likelihood that vegetarian, given that the gender is women (the likelihood of a woman being vegetarian).
> Vegetarian / Not vegetarian / total: Women 15/32/47; Men 29/24/53; Total 44/56/100.
> Let W is women, V is vegetarian, M is men, nV is non vegetarian. P(V|W) = P(W∩V)/P(W) = (15/100)/(47/100) = 15/47 = 0.32.

**翻译**
> 许多科学论文依赖实验或调查。它们常提供汇总统计，我们据此分析和解释某些因素如何相互影响。假设你调查了 100 名各年龄段的男女是否吃肉，得到如下结果。求在性别为女性的条件下是素食者的概率（即女性是素食者的可能性）。
> 素食／非素食／合计：女性 15/32/47；男性 29/24/53；合计 44/56/100。
> 设 W 为女性，V 为素食者，M 为男性，nV 为非素食者。P(V|W) = P(W∩V)/P(W) = (15/100)/(47/100) = 15/47 = 0.32。

**讲解**
15/47≈0.319，课件写 0.32 正确。

---

## 第 27 页（Conditional Probability: Shrinking the Universe，已核对原页）

**原文（图中文字）**
> Conditional Probability: Shrinking the Universe.
> The Concept: Conditional Probability P(A|B) is the probability of A, given that B has already happened. The vertical bar | means "given that".
> The Insurance Example: Overall, 10% of all claims are fraudulent. But what if we know the claim is a Fire Policy? We ignore the 80 Auto claims. Our universe shrinks to 20 Fire claims. 6 of those 20 are fraudulent. P(Fraud | Fire Policy) = 6/20 = 30%.
> Independence: Two events are independent if knowing B gives us zero new information about A.
> Diagram: 100 Total Claims; Auto Policy (80 claims); Fire Policy (20 claims); Legitimate (14 claims); Fraudulent (6 claims).

**翻译**
> 条件概率：缩小宇宙。
> 概念：条件概率 P(A|B) 是在 B 已发生的条件下 A 的概率。竖线 | 表示"在……条件下"。
> 保险例子：总体上，10% 的索赔是欺诈。但如果我们知道该索赔来自火险保单呢？我们忽略 80 份车险索赔，宇宙缩小到 20 份火险索赔，其中 6 份是欺诈。P(欺诈 | 火险保单) = 6/20 = 30%。
> 独立性：若知道 B 对 A 没有提供任何新信息，则两事件独立。
> 图示：100 份索赔；车险保单 80 份；火险保单 20 份；合法 14 份；欺诈 6 份。

**讲解**
总体欺诈率 10/100=10%，但火险子群欺诈率 30%，说明"保单类型"与"欺诈"相关。这正是条件概率改变判断的例子。

---

## 第 28 页（分隔页）

**原文／翻译**：INDEPENDENT EVENTS → 独立事件

---

## 第 29 页（BASIC CONCEPT）

**原文**
> The occurrence of one of event may or may not change the probability of the occurrence of the other. Event A and B are independent if and only if P(A∩B) = P(A)P(B). Otherwise A and B are called dependent event.

**翻译**
> 一个事件的发生可能改变、也可能不改变另一事件发生的概率。当且仅当 P(A∩B) = P(A)P(B) 时，事件 A 与 B 独立。否则称 A 与 B 为相依事件。

**讲解**
等价判据：P(A|B)=P(A)（当 P(B)>0）。独立性是对称的：A 独立 B ⟺ B 独立 A。

---

## 第 30–31 页（EXAMPLE 6）

**原文**
> A nation-wide survey found that 46% of Americans say they suffer great stress at least once a week. If three people are selected at random, find the probability that all three will say that they suffer great stress at least once a week.
> Let S denote stress, then P(S and S and S) = P(S)·P(S)·P(S) = (0.46)(0.46)(0.46) = 0.097.

**翻译**
> 一项全国调查发现 46% 的美国人表示他们每周至少经历一次巨大压力。若随机抽取 3 人，求三人都表示每周至少经历一次巨大压力的概率。
> 设 S 表示有压力，则 P(S 且 S 且 S) = P(S)·P(S)·P(S) = (0.46)(0.46)(0.46) = 0.097。

**讲解**
0.46³≈0.0973，课件取 0.097。三人独立是相乘的前提；若从很小总体无放回抽取，则不严格独立。

---

## 第 32 页（Diagnostic Matrix: Independence vs. Dependence，已核对原页）

**原文（图中文字）**
> Diagnostic Matrix: Independence vs. Dependence.
> Independent Events: The Core Test P(A|B) = P(A). Multiplication Rule simplifies beautifully to P(A∩B) = P(A) × P(B). Real World Application: Drawing cards with replacement (The universe resets).
> Dependent Events: P(A|B) ≠ P(A). Requires the update: P(A∩B) = P(A) × P(B|A). Real World Application: Drawing cards without replacement (The universe shrinks).

**翻译**
> 诊断矩阵：独立 vs 相依。
> 独立事件：核心检验 P(A|B) = P(A)。乘法规则简化为 P(A∩B) = P(A) × P(B)。现实应用：有放回抽牌（宇宙重置）。
> 相依事件：P(A|B) ≠ P(A)。需要更新：P(A∩B) = P(A) × P(B|A)。现实应用：无放回抽牌（宇宙缩小）。

**讲解**
有放回时总体构成不变，故独立；无放回时每次抽后构成改变，故相依。

---

## 第 33 页（分隔页）

**原文／翻译**：BAYES THEOREM → 贝叶斯定理

---

## 第 34 页

**原文**
> Thomas Bayes was born in around 1701 and lived in London. He was an ordained minister who double in mathematics and statistics. All his findings and writings were published after his death in 1761.

**翻译**
> 托马斯·贝叶斯约生于 1701 年，生活在伦敦。他是一位受命的神职人员，同时兼做数学和统计研究。他所有的发现和著作都在他 1761 年去世后出版。

**讲解**
"who double in" 应为 "who doubled in"（兼具）。贝叶斯定理在他身后由 Laplace 等人推广。

---

## 第 35–36 页（Bayes' Formula 信息图，已核对原页）

**原文（图中文字）**
> Bayes' Formula: Updating Beliefs with Evidence.
> How do we reverse conditional probabilities? If a meat inspection test is positive, what is the actual chance E. coli is present?
> The Inputs: Prior Probability: Baseline E. coli prevalence is 4.5%. Sensitivity (True Positive): Test accurately detects E. coli 95% of the time. False Positive Rate: Test incorrectly flags clean meat 1% of the time.
> The Output: Due to the rarity of the bacteria, a positive test means there is an 81.7% chance the meat actually has E. coli. (18.3% of positive alarms are false!)
> Diagram: Prior Probability; The Filter; False Positive; Posterior Probability.

**翻译**
> 贝叶斯公式：用证据更新信念。
> 如何反转条件概率？如果肉类检测呈阳性，实际存在大肠杆菌的概率是多少？
> 输入：先验概率——大肠杆菌 baseline 患病率为 4.5%；灵敏度（真阳性）——检测能准确检出大肠杆菌的概率为 95%；假阳性率——检测错误地把干净肉类判为阳性的概率为 1%。
> 输出：由于该细菌罕见，阳性结果意味着肉类确实含有大肠杆菌的概率为 81.7%（18.3% 的阳性警报是假警报！）。
> 图示：先验概率；过滤器；假阳性；后验概率。

**讲解**
这里体现「基础率效应」：即使检测灵敏度高，低患病率仍导致不少假阳性。81.7% = 427/(427+95)（见第 36 页流程图）。

---

## 第 36 页（Bayes' Formula in Action: E. Coli Flowchart，已核对原页）

**原文（图中文字）**
> Bayes' Formula in Action: The E. Coli Flowchart.
> 10,000 Meat Samples → E. coli Present (4.5%) → 450 Samples → Sensitivity 95% → 427 Test Positive (True); 5% → 23 Test Negative.
> No E. coli (95.5%) → 9,550 Samples → Specificity 99% → 9,455 Test Negative; 1% False Positives → 95 Test Positive (False).
> Posterior Probability: P(E. coli | Positive) = 427/(427+95) = 81.7%.
> Bayes' Formula perfectly maps this visual tree to a mathematical numerator and denominator.

**翻译**
> 贝叶斯公式实战：大肠杆菌流程图。
> 10,000 份肉类样本 → 存在大肠杆菌（4.5%）→ 450 份样本 → 灵敏度 95% → 427 份检测阳性（真阳性）；5% → 23 份检测阴性。
> 无大肠杆菌（95.5%）→ 9,550 份样本 → 特异度 99% → 9,455 份检测阴性；1% 假阳性 → 95 份检测阳性（假阳性）。
> 后验概率：P(大肠杆菌 | 阳性) = 427/(427+95) = 81.7%。
> 贝叶斯公式完美地把这棵可视化树映射到数学上的分子和分母。

**讲解**
勘误：4.5%×10000=450，95%×450=427.5，图中写 427 是取整（若按 427.5，后验≈81.8%）。流程树是理解贝叶斯的最佳工具：分子＝真阳性路径，分母＝所有阳性路径。

---

## 第 37 页（BASIC CONCEPT）

**原文**
> Given two dependent events A and B, find P(A and B) or P(B|A).
> P(B|A): probability B happens given that A happens.
> P(A|B) = P(A)P(B|A)/P(B)
> P(Bₖ|A) = P(Bₖ)P(A|Bₖ) / Σᵢ₌₁ᵐ P(Bᵢ)P(A|Bᵢ)

**翻译**
> 给定两个相依事件 A 和 B，求 P(A 且 B) 或 P(B|A)。
> P(B|A)：在 A 发生的条件下 B 发生的概率。
> P(A|B) = P(A)P(B|A)/P(B)
> P(Bₖ|A) = P(Bₖ)P(A|Bₖ) / Σᵢ₌₁ᵐ P(Bᵢ)P(A|Bᵢ)

**讲解**
第二个公式是贝叶斯定理的一般形式：分子＝某假设的先验×似然；分母＝所有假设的先验×似然之和（全概率）。

---

## 第 38 页（BAYES' RULE）

**原文**
> If B₁ and B₂ are disjoint events with P(B₁)+P(B₂)=1, then for any event E:
> P(B₁|E) = P(E|B₁)P(B₁) / [P(E|B₁)P(B₁) + P(E|B₂)P(B₂)]
> More generally, if B₁,B₂,…,Bₖ are disjoint events with P(B₁)+…+P(Bₖ)=1 then for any event E:
> P(Bₖ|E) = P(E|Bₖ)P(Bₖ) / [P(E|B₁)P(B₁)+…+P(E|Bₖ)P(Bₖ)]

**翻译**
> 若 B₁、B₂ 是不相交事件且 P(B₁)+P(B₂)=1，则对任意事件 E：
> P(B₁|E) = P(E|B₁)P(B₁) / [P(E|B₁)P(B₁) + P(E|B₂)P(B₂)]
> 更一般地，若 B₁,B₂,…,Bₖ 是不相交事件且 P(B₁)+…+P(Bₖ)=1，则对任意事件 E：
> P(Bₖ|E) = P(E|Bₖ)P(Bₖ) / [P(E|B₁)P(B₁)+…+P(E|Bₖ)P(Bₖ)]

**讲解**
Bᵢ 构成样本空间的一个划分（互斥且穷尽）。后验概率＝该路径权重 / 所有路径权重之和。

---

## 第 39 页（EXAMPLE 7）

**原文**
> A Pap smear is a screening procedure used to detect cervical cancer. For women with this cancer, there are about 16% false negative: P(T⁻ = test negative | C = cancer) = 0.16. Thus P(T⁺ = test positive | C = cancer) = 0.84. For women without cancer, there are about 19% false positive: P(T⁺ | C' = not cancer) = 0.19, hence P(T⁻ | C' = not cancer) = 0.81.

**翻译**
> 巴氏涂片是用于检测宫颈癌的筛查方法。对患癌女性，约有 16% 假阴性：P(T⁻＝检测阴性 | C＝癌症) = 0.16。因此 P(T⁺＝检测阳性 | C＝癌症) = 0.84。对未患癌女性，约有 19% 假阳性：P(T⁺ | C'＝未患癌) = 0.19，故 P(T⁻ | C'＝未患癌) = 0.81。

**讲解**
灵敏度＝P(T⁺|C)=0.84；特异度＝P(T⁻|C')=0.81；假阳性率＝0.19。

---

## 第 40 页（EXAMPLE 7 续）

**原文**
> In the US, there are about 8 in 100,000 who have this cancer: P(C) = 0.000008; so P(C') = 0.99992.
> P(C|T⁺): Cancer positive given that the test positive.
> P(C|T⁺) = P(C∩T⁺)/P(T⁺) = (0.000008)(0.84) / [0.000008(0.84) + (0.99992)(0.19)] = 0.000354.
> This means that for every million positive Pap smear, only 354 represent true cases of cervical cancer.

**翻译**
> 在美国，约每 10 万人中有 8 人患此癌：P(C) = 0.000008；故 P(C') = 0.99992。
> P(C|T⁺)：检测阳性条件下确实患癌的概率。
> P(C|T⁺) = P(C∩T⁺)/P(T⁺) = (0.000008)(0.84) / [0.000008(0.84) + (0.99992)(0.19)] = 0.000354。
> 这意味着每 100 万例阳性巴氏涂片中，只有 354 例是真正的宫颈癌。

**讲解**
课件勘误：分母中 "0.00008 0.84" 应为 0.000008×0.84。正确计算：分子 6.72×10⁻⁶，分母 ≈0.1899915，结果 ≈3.54×10⁻⁵＝0.0000354，即每百万阳性中约 35 例真阳性，而非 354 例。课件结果大了 10 倍。这也说明低患病率下阳性预测值很低。

---

## 第 41–42 页（Two Types of Random Variables，已核对原页）

**原文（图中文字，p41）**
> The Two Types of Random Variables.
> Discrete Variables: Nature: Countable, distinct chunks. Scale: Finite (Cannot have 1.5 heads in a coin toss). Examples: Number of germinated seeds, number of typos per page, cars passing a toll booth. Visualization: Displayed as Bar Charts. Probability: We calculate the exact probability of a specific value occurring.
> Continuous Variables: Nature: Infinite scale, measured rather than counted. Scale: Uncountable (Exact temperature could be 89.761114 degrees). Examples: Time to load a webpage, vehicle emission levels, exact height. Visualization: Displayed as Smooth Curves. Probability: The probability of a single exact point is zero; we only calculate probabilities within intervals (areas).

**翻译（p41）**
> 两种随机变量。
> 离散变量：性质——可数的、离散的"块"；尺度——有限（掷硬币不可能出现 1.5 次正面）；例子——发芽种子数、每页错字数、通过收费站的车辆数；可视化——用条形图；概率——可计算某个具体值发生的精确概率。
> 连续变量：性质——无限尺度，靠测量而非计数；尺度——不可数（精确温度可能是 89.761114 度）；例子——网页加载时间、车辆排放水平、精确身高；可视化——用平滑曲线；概率——单个精确点的概率为零，只计算区间内的概率（面积）。

**原文（图中文字，p42）**
> Discrete Modeling: The Binomial Distribution.
> The Binomial Recipe (4 Rules): 1. A fixed number of identical trials (n). 2. Only two outcomes per trial (Success or Failure). 3. The probability of success (p) remains constant. 4. All trials are perfectly independent.
> Turf Grass Seed Example: A new seed has an 85% germination rate (p=0.85). We plant 20 seeds (n=20). What is the probability that exactly 18, 19, or 20 seeds germinate? We can predict the exact shape of the outcomes: P(y≥18) = P(18)+P(19)+P(20) = 40.5%.

**翻译（p42）**
> 离散建模：二项分布。
> 二项分布配方（4 条规则）：1. 固定次数的相同试验（n）；2. 每次试验只有两种结果（成功或失败）；3. 成功概率 p 保持不变；4. 所有试验完全独立。
> 草坪草籽例子：新品种发芽率 85%（p=0.85），播种 20 粒（n=20）。恰好 18、19 或 20 粒发芽的概率是多少？可以预测结果的精确形状：P(y≥18) = P(18)+P(19)+P(20) = 40.5%。

**讲解**
二项分布四个条件缺一不可；播种例子验证：P(18)+P(19)+P(20)≈0.4047，即 40.5%，课件正确。

---

## 第 43 页（分隔页）

**原文**：BINOMIAL DISTRIBUTION / BAYES THEOREM
**翻译**：二项分布／贝叶斯定理（章节标题沿用上一节页眉，实际已进入二项分布）

---

## 第 44 页

**原文**
> Suppose we decide to record the gender of the next 25 newborns at a particular hospital.
> What is the chance that at least 15 are female?
> What is the chance that between 10 and 15 are female?
> Out of the 25 newborns, how many can we expect to be female?

**翻译**
> 假设我们记录某家医院接下来 25 名新生儿的性别。
> 至少 15 名是女孩的概率是多少？
> 10 到 15 名之间是女孩的概率是多少？
> 这 25 名新生儿中，预计有多少名是女孩？

**讲解**
三个问题分别对应 P(X≥15)、P(10≤X≤15)、期望 E(X)=np。

---

## 第 45 页

**原文**
> The number X of success in n Bernoulli trials is called a binomial random variable.
> The probability distribution of this discrete random variable is called the binomial distribution.
> Formula: A Bernoulli trial can result in a success with probability p and a failure with probability q = 1−p. Then the probability distribution of the binomial random variable X, the number of successes in n independent trials, is b(x; n, p) = C(n,x) pˣ qⁿ⁻ˣ, x = 0,1,2,…,n.
> The mean and variance: μ = np; σ² = npq.

**翻译**
> n 次伯努利试验中成功次数 X 称为二项随机变量。
> 这个离散随机变量的概率分布称为二项分布。
> 公式：一次伯努利试验以概率 p 得到成功、以概率 q=1−p 得到失败。则在 n 次独立试验中成功次数 X 的二项分布为 b(x; n, p) = C(n,x) pˣ qⁿ⁻ˣ，x = 0,1,2,…,n。
> 均值与方差：μ = np；σ² = npq。

**讲解**
C(n,x)=n!/(x!(n−x)!) 是组合数，表示 n 次中挑出 x 次成功的方式数。

---

## 第 46–47 页（EXAMPLE 8）

**原文**
> The probability that a certain kind of component will survive a shock test is ¾. Find the probability that exactly 2 of the next 4 components tested survive.
> Solution: Assuming that the tests are independent and p = ¾ for each of the 4 tests, we obtain b(2; 4, 3/4) = C(4,2)(3/4)²(1/4)² = 27/128.

**翻译**
> 某类元件通过冲击测试的概率为 ¾。求接下来 4 个被测元件中恰好 2 个通过的概率。
> 解：假设各次测试独立且每次 p=¾，得 b(2; 4, 3/4) = C(4,2)(3/4)²(1/4)² = 27/128。

**讲解**
C(4,2)=6；6×(9/16)×(1/16)=54/256=27/128≈0.211，正确。

---

## 第 48–49 页（EXAMPLE 9）

**原文**
> A coin is tossed four times. Find the mean and variance of the number of heads. Distribution: x=0,1,2,3,4 with probability 1/16, 4/16, 6/16, 4/16, 1/16.
> n=4, p=1/2, q=1/2. μ = 4(1/2) = 2; σ² = 4(1/2)(1/2) = 1.

**翻译**
> 一枚硬币抛 4 次。求正面次数的均值与方差。分布：x=0,1,2,3,4 的概率分别为 1/16、4/16、6/16、4/16、1/16。
> n=4，p=1/2，q=1/2。μ = 4×1/2 = 2；σ² = 4×1/2×1/2 = 1。

**讲解**
也可用定义验算：E(X)=Σx·P(x)=2；E(X²)=5，Var=5−4=1。

---

## 第 50 页（Discrete Modeling: The Poisson Distribution，已核对原页）

**原文（图中文字）**
> Discrete Modeling: The Poisson Distribution.
> The Poisson Recipe: 1. Models the number of events over a fixed interval of time or space. 2. Events happen independently, one at a time. 3. The average rate of occurrence (μ) is constant.
> Field Mice Example: Wildlife scientists trap an average of 2.3 field mice per 24-hour period (μ=2.3). What is the probability of catching exactly 4 mice in a day? Using the Poisson model, we determine the probability is exactly 11.69%. Chart: Probability P(X=k) vs Number of Mice (k), with k=4 highlighted at 11.69%.

**翻译**
> 离散建模：泊松分布。
> 泊松分布配方：1. 建模固定时间或空间区间内事件发生的次数；2. 事件独立地、一次一个地发生；3. 平均发生率 μ 恒定。
> 田鼠例子：野生动物科学家每 24 小时平均捕获 2.3 只田鼠（μ=2.3）。一天内恰好捕获 4 只的概率是多少？使用泊松模型，概率恰为 11.69%。图表：概率 P(X=k) 对田鼠数 k，k=4 处标注 11.69%。

**讲解**
泊松公式 P(X=k)=e⁻ᵘμᵏ/k!。验算：e⁻²·³×2.3⁴/24≈0.1003×27.98/24≈0.1169，正确。泊松适用于"稀有事件计数"。

---

## 第 51 页（Continuous Modeling: The Normal Distribution，已核对原页）

**原文（图中文字）**
> Continuous Modeling: The Normal Distribution.
> The Gaussian Blueprint: Symmetric, bell-shaped, and perfectly centered on the mean (μ). The total area under the entire curve equals exactly 1 (or 100%). Because continuous variables have infinite possibilities, the probability of an exact value (e.g., exactly 89.1234) is zero. Instead, Probability = Area. We calculate the chance of a measurement falling within a specific interval. Figure: μ±1σ 68%, μ±2σ 95%, μ±3σ 99.7%.

**翻译**
> 连续建模：正态分布。
> 高斯蓝图：对称、钟形，且完美地以均值 μ 为中心。整条曲线下的总面积恰好等于 1（即 100%）。由于连续变量有无穷多种可能，某个精确值（如恰好 89.1234）的概率为零。取而代之的是：概率＝面积。我们计算测量值落在特定区间内的机会。图示：μ±1σ 为 68%，μ±2σ 为 95%，μ±3σ 为 99.7%。

**讲解**
连续型 P(X=a)=0，因此 P(a<X<b)=P(a≤X≤b)，端点是否取等号无影响。

---

## 第 52–53 页（Figure 4.8 与 Figure 4.9，已核对原页）

**原文（图中文字，p52）**
> FIGURE 4.8 Probability distributions of normal, t, chi-square, and F.
> (a) Density of the standard normal distribution. (b) Density of the t (df = 3) distribution. (c) Density of the chi-square (df = 5) distribution. (d) Density of the F (df = 2, 6) distribution. Axes: Normal density / t density / Chi-square density / F density vs y, value of random variable.

**翻译（p52）**
> 图 4.8 正态、t、卡方和 F 分布的概率分布。
> (a) 标准正态分布的密度；(b) t 分布（自由度 df=3）的密度；(c) 卡方分布（df=5）的密度；(d) F 分布（df=2,6）的密度。坐标轴：密度对随机变量 y 的取值。

**原文（图中文字，p53）**
> FIGURE 4.9 Normal distribution.
> (a) Normal curve. (b) Area under normal curve within 1 standard deviation of mean: .6826 of the total area. (c) Within 2 standard deviations: .9544. (d) Within 3 standard deviations: .9974. Axes: Normal density vs y.

**翻译（p53）**
> 图 4.9 正态分布。
> (a) 正态曲线；(b) 均值±1 个标准差内的面积：占总面积 .6826；(c) ±2 个标准差内：.9544；(d) ±3 个标准差内：.9974。坐标轴：正态密度对 y。

**讲解**
t 分布比正态尾部更厚（小自由度时），卡方与 F 只取非负值且右偏。这些分布是后续推断（t 检验、方差分析）的基础。

---

## 第 54–55 页（Normal Application: Environmental Compliance，已核对原页）

**原文（图中文字，p54）**
> Normal Application: Measuring Environmental Compliance.
> EPA nitrogen oxide emissions in Houston. Normal Distribution: Mean μ = 70 ppb, Standard Deviation σ = 13 ppb.
> Left-Tail: Goal: < 60 ppb; z = −0.77; Area = 22.06%.
> Right-Tail: Goal: > 90 ppb; z = 1.54; Area = 6.18%.
> Interval: Goal: Between 60 and 90 ppb; Probability Area = 71.76%.
> Takeaway: Standardizing data allows us to instantly map real-world thresholds to precise probabilities.

**翻译（p54）**
> 正态应用：衡量环境合规。
> EPA 休斯顿氮氧化物排放数据。正态分布：均值 μ=70 ppb，标准差 σ=13 ppb。
> 左尾：目标 <60 ppb；z=−0.77；面积 22.06%。
> 右尾：目标 >90 ppb；z=1.54；面积 6.18%。
> 区间：目标 60–90 ppb；概率面积 71.76%。
> 要点：标准化数据使我们能立即把现实阈值映射到精确概率。

**原文（图中文字，p55）**
> Standardizing Reality: Z-Scores.
> The Universal Translator: A Z-score tells you exactly how many standard deviations a specific value is away from the average. It translates any normal distribution into a standard language. Z = (Value − Mean)/Standard Deviation.
> Vehicle Emissions Example: Average emission is 70 ppb (μ) with a standard deviation of 13 (σ). What is the probability a vehicle emits more than 90 ppb? 90 translates to a Z-score of 1.54. Using the standard normal table, we find only a 6.18% probability of exceeding this level.

**翻译（p55）**
> 标准化现实：Z 分数。
> 通用翻译器：Z 分数告诉你某个具体值离平均值恰好有多少个标准差。它把任何正态分布翻译成标准语言。Z =（数值 − 均值）/标准差。
> 车辆排放例子：平均排放 70 ppb（μ），标准差 13（σ）。车辆排放超过 90 ppb 的概率是多少？90 对应 z=1.54。查标准正态表，超过该水平的概率只有 6.18%。

**讲解**
核对：z₆₀=(60−70)/13≈−0.769→P≈0.2206；z₉₀=(90−70)/13≈1.538→右尾≈0.0618；区间=1−0.2206−0.0618=0.7176，全部正确。

---

## 第 56 页（教材例题）

**原文（图中文字，已核对）**
> Consider a normal distribution with μ = 20 and σ = 2. Determine the probability that a measurement will be less than 23.
> Solution: When first working problems of this type, it might be a good idea to draw a picture so that you can see the area in question, as we have in Figure 4.13.
> To determine the area under the curve to the left of the value y=23, we first calculate the number of standard deviations y=23 lies away from the mean.
> z = (y − μ)/s = (23 − 20)/2 = 1.5.
> Thus, y=23 lies 1.5 standard deviations above μ=20. Referring to Table 1 in the Appendix, we find the area corresponding to z=1.5 to be .9332. This is the probability that a measurement is less than 23.

**翻译**
> 考虑均值 μ=20、标准差 σ=2 的正态分布。求测量值小于 23 的概率。
> 解：初次做这类题时，最好先画图，以便看清所求面积，如图 4.13。
> 为求 y=23 左侧曲线下的面积，先计算 23 距均值有多少个标准差。
> z = (y − μ)/s = (23 − 20)/2 = 1.5。
> 因此 23 位于 μ=20 之上 1.5 个标准差处。查附录表 1，z=1.5 对应面积为 .9332。这就是测量值小于 23 的概率。

**讲解**
课件用 s 表示标准差（此处应为 σ），属于符号混用。P(Y<23)=Φ(1.5)=0.9332。

---

## 第 57 页（The Pitfall of Data Collection，已核对原页）

**原文（图中文字）**
> The Pitfall of Data Collection: Bias vs. Randomness.
> A sophisticated probability model is entirely useless if the data is biased.
> Selection Bias: The 1936 Literary Digest Disaster. The magazine mailed 10 million surveys to predict the US Election, and disaster. They used phone books and club memberships, systematically excluding the poor. Massive amounts of bad data always lose. They predicted Landon; Roosevelt won in a landslide.
> Simple Random Sample: The Gallup Triumph. George Gallup polled only 50,000 people, but ensured every individual had an equal probability of being selected. He accurately predicted the Roosevelt victory.

**翻译**
> 数据收集的陷阱：偏差 vs 随机性。
> 如果数据有偏差，再精密的概率模型也毫无用处。
> 选择偏差：1936 年《文学文摘》的灾难。该杂志寄出 1000 万份调查来预测美国大选，结果惨败。他们使用电话簿和俱乐部会员名单，系统性地排除了穷人。大量糟糕的数据注定失败。他们预测兰登获胜；罗斯福以压倒性优势胜出。
> 简单随机抽样：盖洛普的胜利。乔治·盖洛普只调查了 5 万人，但确保每个人有同等的被选概率。他准确预测了罗斯福的胜利。

**讲解**
样本量 1000 万仍输给 5 万，说明代表性比数量更重要。这是第一章"抽样偏差"的概率版注脚。

---

## 第 58 页（The Magic of the CLT，已核对原页）

**原文（图中文字）**
> The Magic of the Central Limit Theorem (CLT). The Most Important Theorem in Statistics.
> Take any population, no matter how weirdly shaped or heavily skewed.
> If you take repeated random samples of size n, and calculate their averages…
> As n gets larger (usually > 30), the distribution of those averages magically transforms into a Normal Distribution.
> This is why the Normal Distribution rules data science: it allows us to use normal probability rules on almost anything at scale.
> Figure: Population → n=5 → n=10 → n=25, progressively more bell-shaped.

**翻译**
> 中心极限定理（CLT）的魔力。统计学中最重要的定理。
> 取任意总体，无论其形状多么奇怪或多么偏斜。
> 若反复抽取容量为 n 的随机样本，并计算它们的平均值……
> 随着 n 增大（通常 >30），这些平均值的分布会神奇地转变为正态分布。
> 这就是正态分布统治数据科学的原因：它让我们能对几乎所有规模化问题使用正态概率规则。
> 图示：总体 → n=5 → n=10 → n=25，形状越来越接近钟形。

**讲解**
注意：CLT 说的是样本均值的分布近似正态，不是原始总体变成正态。经验法则 n>30 只是粗略标准；总体越偏，所需 n 越大。

---

## 第 59 页（Checking Assumptions: Normal Probability Plots，已核对原页）

**原文（图中文字）**
> Checking Assumptions: Normal Probability Plots.
> Trust, But Verify. Many data science algorithms assume the underlying data is normally distributed. How do we visually prove this?
> The Quantile-Quantile (Q-Q) Plot: We plot the quantiles of our actual data against the theoretical quantiles of a perfect normal distribution.
> Straight Line: The population perfectly follows a normal distribution. Proceed with confidence.
> Curving Away: The data is skewed. The assumption of normality fails, and we must adjust our modeling approach.
> Figure: Sample Quantiles vs Theoretical Quantiles (Normal), with Normal Center and Skewed Extremes labeled.

**翻译**
> 检查假设：正态概率图。
> 信任，但要验证。许多数据科学算法假设底层数据服从正态分布。如何用图形证明？
> 分位数-分位数（Q-Q）图：把实际数据的分位数与完美正态分布的理论分位数作图比较。
> 直线：总体完全服从正态分布，可以放心继续。
> 弯曲偏离：数据偏斜，正态性假设不成立，必须调整建模方法。
> 图示：样本分位数对理论分位数（正态），标注了正态中心与偏斜极端。

**讲解**
Q-Q 图是第二章"数据正态性"的延续；点落在参考线上即支持正态假设，S 形或弧形偏离提示偏态或厚尾。

---

## 第 60 页（Synthesis: The Data Scientist's Path，已核对原页）

**原文（图中文字）**
> Synthesis: The Data Scientist's Path.
> Data Science is not about eliminating uncertainty—it is about precisely quantifying it to make the best possible decisions.
> Raw Data → Random Sampling guarantees integrity → CLT provides the bridge to scale → Distributions model reality → Informed Decision.

**翻译**
> 综合：数据科学家的路径。
> 数据科学不是要消除不确定性——而是要精确地量化它，以做出尽可能好的决策。
> 原始数据 → 随机抽样保证完整性 → 中心极限定理提供通向规模化的桥梁 → 分布对现实建模 → 知情决策。

**讲解**
这一页把第 1–3 章串成一条线：数据→抽样→概率模型→决策。正是本章与前两章的逻辑闭环。

---

## 第 61 页（结束页）

**原文／翻译**：Thank you → 谢谢

---

## 本章知识图谱小结

```
概率
├── 概览
│   ├── 变异性与噪声；PDSA 循环
│   ├── 随机试验 / 样本空间 S
│   ├── 古典概率 P(E)=Ne/N vs 经验概率 P(E)≈ne/n
│   ├── 互斥：A∩B=∅；P(A∪B)=P(A)+P(B)
│   ├── 概率性质：0≤P(A)≤1；P(A)+P(Ā)=1
│   └── 并集/交集：P(A∪B)=P(A)+P(B)−P(A∩B)
├── 条件概率
│   ├── P(A|B)=P(A∩B)/P(B)，P(B)>0
│   ├── 乘法规则 P(A∩B)=P(A)P(B|A)=P(B)P(A|B)
│   └── 缩小样本空间（聚光灯）
├── 独立事件
│   ├── P(A∩B)=P(A)P(B) ⟺ P(A|B)=P(A)
│   ├── 有放回独立 / 无放回相依
│   └── 互斥≠独立
├── 贝叶斯定理
│   ├── 后验 = 似然×先验 / 全概率
│   ├── 先验、似然、后验；检测例子（假阳性悖论）
│   └── 划分 B₁…Bₖ 的一般公式
├── 随机变量与分布
│   ├── 离散：可数、条形图、单点概率
│   ├── 连续：不可数、密度曲线、区间概率（面积）
│   ├── 二项：4 条件；b(x;n,p)=C(n,x)pˣqⁿ⁻ˣ；μ=np, σ²=npq
│   ├── 泊松：稀有事件计数；P(X=k)=e⁻ᵘμᵏ/k!
│   └── 正态：对称钟形；面积=1；68/95/99.7 法则
├── 标准化
│   ├── z=(x−μ)/σ
│   └── 查表求尾概率与区间概率
└── 推断桥梁
    ├── 偏差 vs 随机抽样（1936 民意调查）
    ├── CLT：样本均值≈正态（n>30）
    └── Q-Q 图检验正态性
```

### 课件勘误汇总

1. 第 6 页：样本空间记号常用 S，课件写 N。
2. 第 9 页：c 的 "P(A')+P(B')" 应为 P(A'∩B')，否则重复计 AB 型。
3. 第 14 页：答案数值应补为 56/127、103/127、47/127、80/127。
4. 第 19 页：第二个乘法公式应为 P(A∩B)=P(B)P(A|B)，课件写成 P(B)P(B|A) 是笔误。
5. 第 40 页：Pap smear 例题分母中的 0.00008 应为 0.000008；正确后验约 0.0000354（每百万约 35 例），课件的 0.000354 与 354 例均大 10 倍。
6. 第 36 页：4.5%×10000=450，95%×450=427.5，图中用 427 是取整。
7. 第 56 页：公式中 s 应为 σ（总体标准差）。
8. 第 43 页：页眉仍写 "BAYES THEOREM"，实际内容已进入二项分布，属模板沿用。
