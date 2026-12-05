# Chapter 1 数据分析导论 —— 逐句翻译与知识点详解

> 课程：MCST1063 Statistics for Data Science（数据科学统计学）
> 课件作者：Dr Sharin Hazlin binti Huspi，Faculty of Computing（计算学院），UTM
> 文档结构说明：每页按「课件原文（英文）」→「逐句翻译（中文）」→「补充讲解（知识点详解）」组织。补充讲解部分是对课件内容的扩展解释，不代表课件原文观点；课件中表述不严谨或简化的地方，会以「⚠️ 课件标注」单独说明。

---

## 章节概述

本章是整门课的地图，回答四个问题：

1. **统计学是什么？** —— 收集、分析、解释并呈现数据的科学，分为描述性统计与推断性统计两大分支。
2. **统计学的术语体系是什么？** —— 总体/样本、参数/统计量、变量、分布、方差、标准差、概率、离群值等基础词汇。
3. **数据有哪些类型？** —— 定性（分类）数据 vs 定量（数值）数据；定量数据再分离散与连续。
4. **数据如何测量与组织？** —— 四种测量尺度（定类、定序、定距、定比）；按变量个数分单变量/双变量/多变量；按时间维度分时间序列与非时间序列数据。

## 学习要点

- 能准确区分 descriptive statistics（描述性统计）与 inferential statistics（推断性统计）的功能与典型方法；
- 能区分 population（总体）/ sample（样本）与 parameter（参数）/ statistic（统计量）这两对概念，并说明它们的关系；
- 能把任意一个变量正确归入 nominal / ordinal / interval / ratio 四种测量尺度，并说出每种尺度允许的统计运算；
- 能区分 discrete（离散）与 continuous（连续）数据；
- 能说明时间序列数据的四个特征：trend（趋势）、seasonality（季节性）、cyclicity（周期性）、autocorrelation（自相关）。

---

## 第 1 页

**课件原文（英文）**

- Chapter 1: Introduction to Data Analysis
- Prepared by: Dr Sharin Hazlin binti Huspi
- Faculty of Computing, Innovating Sustainable Solutions
- MCST1063 | STATISTICS FOR DATA SCIENCE

**逐句翻译（中文）**

- 第一章：数据分析导论
- 制作人：Dr Sharin Hazlin binti Huspi 博士
- 计算学院——以可持续方案推动创新
- MCST1063 | 数据科学统计学

**补充讲解（知识点详解）**

本页是封面页。"Data Analysis（数据分析）"与"Statistics（统计学）"的关系可以理解为：统计学提供数据分析的理论工具（如何抽样、如何概括、如何下结论），数据分析则是把这些工具应用于真实数据的过程。整章内容就是数据分析的"预备知识层"。

---

## 第 2 页

**课件原文（英文）**

（本页为词云图，无正文句子。）

**逐句翻译（中文）**

词云中字号最大的词依次为：qualitative（定性）、quantitative（定量）、statistics（统计学）、research（研究）、methodology（方法论）、analysis（分析）、survey（调查）、SPSS（统计软件）、t-test（t 检验）、correlation（相关）、standard deviation（标准差）、data（数据）等。

**补充讲解（知识点详解）**

- 词云本身就是一种"非结构化数据的可视化"：词出现的频率越高、字号越大。它暗示了本课程的关键词网络——围绕"研究方法论"展开的定量与定性两条路线。
- SPSS 是社会科学常用的统计软件；t-test（t 检验）是后面章节（推断统计）会用到的方法；correlation（相关）与 standard deviation（标准差）分别对应第二章的内容。
- 学习提示：第一遍学不需要记住所有词，学完三章后回看这页词云，会发现所有词都"落位"了。

---

## 第 3 页

**课件原文（英文）**

- CHAPTER CONTENT
- TWO AREA OF STATISTICS IN DATA SCIENCE
- DESCRIPTIVE AND INFERENTIAL STATISTICS
- STATISTICS TERMS AND DEFINITIONS
- TYPE OF DATA
- DISCRETE AND CONTINUOUS DATA
- DATA MEASUREMENT SCALES
- UNIVARIATE AND MULTIVARIATE DATA
- TIME SERIES & NON TIME SERIES DATA

**逐句翻译（中文）**

- 本章内容
- 数据科学中统计学的两大领域
- 描述性统计与推断性统计
- 统计学术语与定义
- 数据的类型
- 离散数据与连续数据
- 数据测量尺度
- 单变量与多变量数据
- 时间序列数据与非时间序列数据

**补充讲解（知识点详解）**

本页目录实际上构成一个"分类体系"：

- 前两条讲"统计学做什么"（两大分支）；
- 第三条讲"统计学说什么话"（术语）；
- 后五条讲"数据长什么样"（类型 → 离散/连续 → 测量尺度 → 变量个数 → 时间维度）。

学习提示：这五层数据分类是并列维度，不是互斥归属。例如"身高"既是定量数据、连续数据、定比尺度、单变量（若只测身高），也可以组织成时间序列（每天记录身高没有意义，但每天记录气温可以）。做题时要先看清题目问的是哪个维度。

---

## 第 4 页

**课件原文（英文）**

- INTRODUCTION TO STATISTICS AND DATA SCIENCE（章节标题页）

**逐句翻译（中文）**

- 统计学与数据科学导论（章节标题页）

**补充讲解（知识点详解）**

章节分隔页。本节（第 5–11 页）回答"统计学是什么、为什么数据科学需要它、它怎么用"。

---

## 第 5 页

**课件原文（英文）**

- WHAT IS STATISTICS?
- Statistics is the science of collecting, analyzing, interpreting and presenting data.
- It helps in making data-driven decisions
- Two main branches: Descriptive statistics / Inferential statistics

**逐句翻译（中文）**

- 什么是统计学？
- 统计学是收集、分析、解释和呈现数据的科学。
- 它帮助我们做出数据驱动的决策。
- 它有两大分支：描述性统计 / 推断性统计。

**补充讲解（知识点详解）**

- 这个定义的四个动词——collecting（收集）、analyzing（分析）、interpreting（解释）、presenting（呈现）——恰好对应数据分析的完整流水线：数据获取 → 建模计算 → 得出结论 → 报告可视化。缺任何一环，结论都不可靠。
- "data-driven decisions（数据驱动决策）"与"经验驱动/直觉驱动"相对。统计学的价值在于把"我觉得"变成"数据显示"。
- 两大分支的记忆法：
  - Descriptive（描述性）= "把手头的数据说清楚"，只针对已收集的数据，不外推；
  - Inferential（推断性）= "用小群体猜大群体"，从样本推广到总体，必然涉及不确定性（因此依赖概率）。
- 易混点：描述性统计不是"简单"、推断性统计不是"高级"的冗余关系——它们回答的问题不同：前者回答"这批数据长什么样"，后者回答"由此能对更大的总体下什么结论"。

---

## 第 6 页

**课件原文（英文）**

（本页为一幅流程示意图，无正文句子。图中文字：DATA（数据）→ SORTED（分拣）→ ARRANGED（排列）→ PRESENTED VISUALLY（可视化呈现）→ EXPLAINED WITH A STORY（用一个故事讲清楚）。左侧图形表示各种来源的数据汇入漏斗，进入笔记本电脑。）

**逐句翻译（中文）**

数据 → 分拣（按颜色分类）→ 排列（整齐码放）→ 可视化呈现（搭成条形图的样子）→ 用一个故事讲清楚（拼成一座完整的房子模型）。

**补充讲解（知识点详解）**

- 这幅乐高积木比喻图是本章最重要的一张概念图，它把原始数据到洞察的过程分成五级：
  1. **DATA**：一堆混杂的积木 = 原始数据（raw data），杂乱无章；
  2. **SORTED**：按颜色分类 = 数据清洗与分类（对应第 10 页"分类后才能比较"）；
  3. **ARRANGED**：排列整齐 = 数据组织（排序、分组、汇总）；
  4. **PRESENTED VISUALLY**：可视化 = 图表（对应第二章的直方图、箱线图等）；
  5. **EXPLAINED WITH A STORY**：讲故事 = 洞察与结论（对应第 10 页那句"年轻男性不来购物中心"）。
- 学习提示："data storytelling（数据叙事）"是数据科学岗位的核心能力：数字只有被组织成有因果/对比结构的叙述，才能驱动决策。

---

## 第 7 页

**课件原文（英文）**

（本页为三幅真实统计信息图，无正文句子。左上：E-COMMERCE ACTIVITIES IN MALAYSIA（马来西亚电商活动）——91% 用户曾在线搜索产品、88% 访问过在线商店、80% 在线购买过产品或服务、37% 用手机购物、62% 用手机购买。左下：CORONAVIRUS INFECTED COUNTRIES IN THE WORLD（全球新冠感染国家）条形图。右侧：SHOPEE TRENDS STUDY（Shopee 购物趋势研究）——97% 的人会等大促（9.9、双 11、双 12）、60% 用手机 App 购物、18–32 岁是最活跃购物群体等。）

**逐句翻译（中文）**

见上方括号内的逐条翻译。

**补充讲解（知识点详解）**

- 这三幅图是"统计学在真实世界长什么样"的例子，分别对应：
  - 电商活动图：百分比汇总 = 描述性统计（frequency counts + 比例）；
  - 疫情条形图：跨国比较 = 分组对比分析；
  - Shopee 趋势图：从 7,000 多名网购者样本推断整体网购人群的行为 = 推断性统计的思想（图中注明数据来自 sample of over 7,000 online shoppers）。
- 学习提示：看到任何信息图先问两个问题——"数据从哪来（样本是谁）？"和"图上想让我得出什么结论？"这两个问题正是第 58 页"偏差 vs 随机"一节（第三章）的伏笔。

---

## 第 8 页

**课件原文（英文）**

- IMPORTANCE OF STATISTICS IN DATA SCIENCE
- Statistics is foundation of Data Science
- Helps in understanding patterns, making predictions and validating results.
- Common statistical concepts used in Data Science: Data descriptive / Probability distributions / Hypothesis testing

**逐句翻译（中文）**

- 统计学在数据科学中的重要性
- 统计学是数据科学的基石。
- 它帮助我们发现模式（规律）、做出预测、并验证结果。
- 数据科学常用的统计概念：数据描述 / 概率分布 / 假设检验。

**补充讲解（知识点详解）**

- "foundation（基石）"的含义：机器学习模型本质上都是统计模型。线性回归是统计学的回归分析，朴素贝叶斯直接建立在概率论上，连神经网络的反向传播也是最小化统计意义上的损失函数。不懂统计，就只能"调包而不懂原理"。
- 三个常用概念与课程的对应：
  - Data descriptive（数据描述）→ Chapter 2；
  - Probability distributions（概率分布）→ Chapter 3；
  - Hypothesis testing（假设检验）→ 后续章节。
- 易混点：patterns（模式）与 predictions（预测）是两类不同任务——前者是"描述已有数据中的规律"（描述性），后者是"外推到未见数据"（推断性）。validate results（验证结果）则是用统计检验判断模式是不是巧合（例如"冰淇淋销量与鲨鱼袭击相关"是不是伪相关，见第 11 页）。

---

## 第 9 页

**课件原文（英文）**

- APPLICATIONS OF STATISTICS AND DATA SCIENCE
- Business: Customer segmentation, sales forecasting.
- Healthcare: Disease prediction, medical image analysis.
- Finance: Fraud detection, risk assessment.
- Social Media: Sentiment analysis, recommendation systems.
- Sports: Performance analysis, game strategy optimization.

**逐句翻译（中文）**

- 统计学与数据科学的应用
- 商业：客户细分、销售预测。
- 医疗：疾病预测、医学影像分析。
- 金融：欺诈检测、风险评估。
- 社交媒体：情感分析、推荐系统。
- 体育：运动表现分析、比赛策略优化。

**补充讲解（知识点详解）**

- 每个应用都能拆成"描述 + 推断"两半，以金融欺诈检测为例：
  - 描述性：统计历史交易金额分布，发现正常交易集中在 10–500 元；
  - 推断性：新交易出现时，判断它"来自正常交易分布"的概率有多大，小到一定程度就报警。
- 客户细分（segmentation）通常是聚类问题（多变量数据，见第 46 页）；销售预测（forecasting）通常是时间序列问题（见第 54 页）。应用场景与方法选型一一对应。

---

## 第 10 页

**课件原文（英文）**

- PRINCIPLES OF DATA ANALYSIS
- Shoppers（购物者）表格：
  | Number | Male Old | Male Young | Female Old | Female Young |
  |---|---|---|---|---|
  | 6 | 4 | | 10 | 15 |
  - More female shoppers than male shoppers
  - More young female shoppers than young male shoppers
  - Young male shoppers are not interested to shop at the shopping complex

**逐句翻译（中文）**

- 数据分析的原则
- 购物者数据表：男性（老年 6 人、青年 4 人）；女性（老年 10 人、青年 15 人）。
- 女性购物者比男性购物者多。
- 青年女性购物者比青年男性购物者多。
- 青年男性购物者对这个购物中心的兴趣不大。

**补充讲解（知识点详解）**

- 这页演示了数据分析的最小完整闭环：**原始计数 → 分类汇总 → 对比 → 结论**。6、4、10、15 四个数字本身没有意义；按性别加总（男 10 vs 女 25）得到第一条结论；再按"性别 × 年龄"交叉分组得到第二条结论；最后把对比翻译成一句可执行的洞察（"商场应把营销资源投向年轻女性，或者调查年轻男性为何不来"）。
- 易混点：第三句"Not interested（不感兴趣）"其实是**过度解读**。数据只支持"来得少"（现象），不能直接推出"不感兴趣"（原因）——也许是没有吸引他们的店铺、交通不便等。"相关不等于因果"以及"描述不等于解释"，是从这门课第一页就要建立的警惕。
- ⚠️ 课件标注：课件把这条过度解读当作正常结论展示，属于教学上的简化；考试可按课件口径回答，但在实际数据分析报告中应写成"年轻男性购物者明显较少"。

---

## 第 11 页

**课件原文（英文）**

- What can you tell me about this graph?
- （图中：Ice Cream Sales（冰淇淋销量）与 Shark Attacks（鲨鱼袭击）两条曲线，4 月到 9 月同步上升，7 月达到峰值后同步下降。图下方警示牌：WARNING! Restricting the number of ice creams sold reduces the likelihood of shark attack.）

**逐句翻译（中文）**

- 你能从这幅图里读出什么？
- 警告！限制冰淇淋的销量可以降低鲨鱼袭击的可能性。

**补充讲解（知识点详解）**

- 这是统计学史上最著名的"伪相关"教学案例。两条曲线高度相关（同时上升、同时下降），但冰淇淋显然不会引来鲨鱼。
- 真正的原因是**混杂变量（confounding variable）**：夏天（气温高）既让人们多买冰淇淋，也让更多人下海游泳，游泳人数增加才导致鲨鱼袭击增多。冰淇淋销量只是"下海人数"的代理指标。
- 图下方警示牌故意写了一个荒谬结论，用来训练学生的本能反应：**相关（correlation）≠ 因果（causation）**。看到两条曲线同步，只说明它们相关；要下因果结论，必须排除混杂变量或做对照实验。
- 学习提示：答题模板——"两变量相关，可能原因有三种：A 导致 B；B 导致 A；C（第三个变量）同时导致 A 和 B；也可能纯属巧合。"

---

## 第 12 页

**课件原文（英文）**

- TWO AREAS OF STATISTICAL IN DATA SCIENCE
- 1. Descriptive Statistics
  - It concern with development of certain indices from the raw data
  - It summarizes collected/classified data

**逐句翻译（中文）**

- 数据科学中统计学的两大领域
- 1. 描述性统计
  - 它关注从原始数据中构造出某些指标。
  - 它对已收集/已分类的数据进行概括总结。

**补充讲解（知识点详解）**

- "indices（指标）"指从原始数据算出来的概括量：平均数、标准差、百分比等。原始数据可能有几十万行，指标把信息压缩成几个数。
- "collected/classified（已收集/已分类）"强调描述性统计的边界：它只描述手头这批数据，不回答"总体怎么样"。比如"本次调查中受访者平均年龄 32 岁"是描述性统计；"全城居民平均年龄约 32 岁"是推断，需要推断统计工具。
- ⚠️ 课件标注：原文 "It concern with" 有语法错误（应为 "It is concerned with" 或 "It concerns"），按"它关注……"理解即可。
- 第 13 页的图（见下页详解）给出了描述性统计的完整指标面板。

---

## 第 13 页

**课件原文（英文）**

- DESCRIPTIVE STATISTICS
- Mean / Median / Mode
- Range: Infinity in both directions. / Standard Deviation
- Skewness 0 / Kurtosis 3
- Parametric description

**逐句翻译（中文）**

- 描述性统计
- 平均数 / 中位数 / 众数
- 极差：两个方向上无限延伸。/ 标准差
- 偏度 0 / 峰度 3
- 参数化描述

**补充讲解（知识点详解）**

- 本页列出了描述一个分布所需的"全家福"，分三组：
  1. **集中趋势**：Mean（均值）、Median（中位数）、Mode（众数）——数据"中心"在哪；
  2. **离散程度**：Range（极差）、Standard Deviation（标准差）——数据"散"得多开。图中注释 "Infinity in both directions" 指正态曲线向两侧无限延伸、永不触地，即极差理论上可以任意大；
  3. **形状**：Skewness（偏度）、Kurtosis（峰度）——分布是否对称、是否尖锐。
- 偏度 0、峰度 3 是**正态分布**的标准形状（峰度按 Pearson 定义，正态分布峰度 = 3）。这两个数告诉你：图中展示的分布是正态分布的参数化描述。若偏度 > 0 右偏（右尾长），偏度 < 0 左偏；峰度 > 3 更尖、< 3 更平。
- 易混点：均值/中位数/众数三者在正态分布下相等；偏态分布下三者分离（第二章第 66 页图会讲）。skewness 与 kurtosis 是"分布形状"的高阶指标，第一章只需记住正态参考值 0 与 3。

---

## 第 14 页

**课件原文（英文）**

（本页为一幅示意图：Raw Data（原始数据）→ Descriptive Statistics（描述性统计）。左侧表格是 16 位受访者的原始记录（Respondent #、Age、Gender、Favorite Ice Cream Flavor，如 36/f/Vanilla、22/f/Chocolate、61/m/Strawberry 等）。右侧是三个汇总结果：年龄均值 Mean 42.6、标准差 Standard Dev. 21.9；性别条形图（男约 18、女约 15）；口味饼图 Vanilla 37%、Chocolate 26%、Strawberry 17%、Other 14%、N/A 6%。）

**逐句翻译（中文）**

原始数据（逐人逐列的记录表）→ 描述性统计（年龄：均值 42.6、标准差 21.9；性别：男/女计数条形图；最喜爱的冰淇淋口味：香草 37%、巧克力 26%、草莓 17%、其他 14%、未回答 6%）。

**补充讲解（知识点详解）**

- 这页是"描述性统计在做什么"的最直观示例，注意左右两边的对应关系：
  - Age（年龄，定量数据）→ 用均值和标准差概括（数值型指标）；
  - Gender（性别，定性数据）→ 用计数条形图概括（分类计数，算均值没有意义）；
  - Flavor（口味，定性数据）→ 用饼图和百分比概括。
- 这印证了第 29 页的知识点：**数据的类型决定分析方法**。对定性数据求"平均性别 = 1.4"是典型错误。
- 表格中的 N/A（未回答）单独占 6%，这提醒我们：真实数据永远有缺失，缺失本身也是一种需要报告的信息（缺失比例、缺失是否随机）。
- 易混点：饼图各类百分比之和应约等于 100%（37+26+17+14+6=100，本图合规）；条形图纵轴起点若不从 0 开始，视觉上会夸大差异（第二章讲图表规范时会展开）。

---

## 第 15 页

**课件原文（英文）**

- 2. Inferential Statistics
  - It adopts the process of generalization from small groups (i.e., samples) to population
  - Its also knows as sampling statistics
  - It concern with two major parameters
    - Estimation of population parameters
    - Testing of statistical hypothesis
- TWO AREAS OF STATISTICAL IN DATA SCIENCE

**逐句翻译（中文）**

- 2. 推断性统计
  - 它采用从小群体（即样本）推广到总体的过程。
  - 它也被称为抽样统计学。
  - 它关注两大类任务：
    - 估计总体参数；
    - 检验统计假设。
- （右栏重复标题）数据科学中统计学的两大领域

**补充讲解（知识点详解）**

- 核心动作是 **generalization（推广/泛化）**：我们永远测不到全体（总体太大、成本太高），只能从样本"往外推"。推断统计的全部数学，都在回答一个问题——**这种外推有多可靠？** 这就是为什么它离不开概率（第 16 页）。
- 两大任务对应后续课程：
  - Estimation（参数估计）：又分 point estimation（点估计，给一个数）与 interval estimation（区间估计，给一个范围，如"均值在 30~34 之间，置信度 95%"）；
  - Hypothesis testing（假设检验）：判断"总体具有某种性质"的说法是否被数据支持。
- ⚠️ 课件标注：原文 "Its also knows as" 应为 "It's also known as"；"It concern with" 应为 "It is concerned with"；"TWO AREAS OF STATISTICAL" 应为 "TWO AREAS OF STATISTICS"。按正确含义理解即可。
- 易混点：sampling statistics（抽样统计）这个词强调"结论依赖抽样方式"。若抽样有偏（例如只调查健身房里的平均体重），再高级的推断方法也救不回来——垃圾进，垃圾出。

---

## 第 16 页

**课件原文（英文）**

- Inferential statistics are used to draw inferences about a population from a sample.
- Use Probability (chance of an event occurring)
- It includes:
  - point estimation
  - interval estimation
  - hypothesis testing (or significance testing)
  - prediction

**逐句翻译（中文）**

- 推断性统计用于从样本出发，对总体做出推断。
- 它使用概率（即某事件发生的可能性）。
- 它包括：
  - 点估计
  - 区间估计
  - 假设检验（或称显著性检验）
  - 预测

**补充讲解（知识点详解）**

- 四种方法的分工：
  - **点估计**：用样本均值 32.1 直接作为总体均值的估计值——简单，但没说把握多大；
  - **区间估计**：给出 30.2~34.0 这样的区间并附上置信度——把不确定性显式写出来，实践中更常用；
  - **假设检验**：先假设"总体均值 = 30"，再看样本数据与这个假设的矛盾程度，矛盾足够大就拒绝它；
  - **预测**：利用拟合的模型外推未来的/未观测的值。
- "Use Probability" 是本页的题眼：概率是"不确定性的度量"。样本只是总体的一部分，必然有抽样误差（sampling error）；概率论让我们能**量化**这个误差——这正是第三章要学的全部内容的动机。

---

## 第 17 页

**课件原文（英文）**

- INFERENCE PROCESS（推断流程图）
- （图中：一个大圆标注 population（总体），其中挖出一个小圆标注 data（数据）；四个步骤编号：1 Producing Data（产生数据）→ 2 Exploratory Data Analysis（探索性数据分析）→ 3 Probability（概率）→ 4 Inference（推断），箭头最终指回 population。）

**逐句翻译（中文）**

推断流程：从总体中产生数据（抽样）→ 对数据做探索性分析 → 通过概率刻画抽样不确定性 → 形成关于总体的推断。

**补充讲解（知识点详解）**

- 这张图（源自经典教材 Moore《Statistics: Concepts and Controversies》的推理循环）画出了推断统计的完整闭环，四个箭头各有含义：
  1. **Producing Data**：从总体中抽样。抽样的质量决定一切（垃圾进垃圾出）；
  2. **Exploratory Data Analysis (EDA)**：先用图表和汇总指标"看清"样本数据，不做任何正式结论；
  3. **Probability**：回答"如果总体真是某个样子，抽到手上这样的样本的可能性有多大？"——这是从样本"倒推"总体的数学桥梁；
  4. **Inference**：基于第 3 步的概率，正式下关于总体的结论。
- 图中 population 大圆包含 sample 小圆的画法，直观体现了"样本嵌在总体之中"。
- 易混点：很多初学者把 EDA 和推断混为一谈。EDA 只是"看数据"，结论必须经过第 3、4 步的概率检验；只看图就宣布结论是常见的学术错误。

---

## 第 18 页

**课件原文（英文）**

- POPULATION & SAMPLE
- Population: The entire collection of individuals or object about which information is desired
- Sample: subset of the population, selected for study in some prescribed manner

**逐句翻译（中文）**

- 总体与样本
- 总体：我们希望获取其信息的全部个体或对象的完整集合。
- 样本：总体的一个子集，以某种规定的方式选出并加以研究。

**补充讲解（知识点详解）**

- 这对定义中有两个容易被忽略的措辞：
  - "entire collection ... about which information is desired（我们想知道的全部对象）"——总体由**研究问题**定义，不是由现有数据定义。你想研究"本校学生"，总体就是全体本校学生，而不是"数据库里恰好有的那批人"；
  - "in some prescribed manner（按规定方式）"——样本怎么选至关重要：随机抽样（random sampling）能让样本有代表性，随意抽样（例如只在食堂门口发问卷）会造成偏差。
- 记忆锚点：总体记 **P**opulation → 参数记 **P**arameter；样本记 **S**ample → 统计量记 **S**tatistic。参数是总体的真实值（通常未知、固定不变），统计量是样本算出的值（已知、随样本不同而变化）。统计量是用来估计参数的。

---

## 第 19 页

**课件原文（英文）**

- EXAMPLE: STUDENTS' STUDY HOURS AT A UNIVERSITY
- A researcher wants to investigate the average number of hours university students spend studying per week.
- Population: All 15,000 students enrolled at the university.
- Sample: 300 students randomly selected from the university.
- Brief Description: The population refers to the entire group of individuals that the researcher wants to study, while the sample is a smaller group selected from that population to collect data. In this example, the researcher collects study-hour data from 300 students (sample) to estimate the average weekly study hours of all 15,000 students (population).

**逐句翻译（中文）**

- 例子：某大学学生的学习时长
- 一位研究者想调查大学生每周学习的平均小时数。
- 总体：该校注册的全部 15,000 名学生。
- 样本：从该校随机抽取的 300 名学生。
- 简要说明：总体指研究者想要研究的全部个体组成的群体，而样本是从总体中选出、用于收集数据的较小群体。本例中，研究者从 300 名学生（样本）那里收集学习时长数据，用来估计全部 15,000 名学生（总体）的平均每周学习时长。

**补充讲解（知识点详解）**

- 把这个例子代入上一页的术语系统：
  - 15,000 名学生的每周学习时长（所有人的值）= 总体；
  - 抽中的 300 人的实际数据 = 样本；
  - "全体 15,000 人真实的平均学习时长 μ" = 参数（未知、固定）；
  - "300 人算出来的平均学习时长 x̄" = 统计量（已知、会变）。
- 为什么"randomly selected（随机抽取）"是画线强调的关键：随机化给了每个学生相同的被抽中机会，使得 300 人这个小群体的结构大体上"复制"了 15,000 人大群体，估计才公平。非随机的 300 人（比如只抽图书馆里的人）会系统性高估学习时长。
- 学习提示：判断总体/样本题目的口诀——先问"研究结论想覆盖谁？"那是总体；再问"数据实际来自谁？"那是样本。两者必须用同一对象类型（都是"学生"，而不是"学生"与"人")。

---

## 第 20 页

**课件原文（英文）**

- UNDERSTANDING THE STATISTICAL ANALYSIS PROCESS
- Statistics helps us use information from a small group (sample) to understand a larger group (population):
- 1. Collect Data: Select a sample from the population and collect information.
- 2. Explore Data: Organise and summarise the data using tables, graphs, and simple calculations.
- 3. Probability: Understand how results may differ when we select different samples from the same population.
- 4. Statistical Inference: Use sample results to make conclusions about the population.
  - 1. Estimation: Estimate population values, such as the average.
  - 2. Hypothesis Testing: Test whether a claim about the population is supported by the data.

**逐句翻译（中文）**

- 理解统计分析流程
- 统计学帮助我们利用小群体（样本）的信息来理解大群体（总体）：
- 1. 收集数据：从总体中选出样本并收集信息。
- 2. 探索数据：用表格、图形和简单计算来组织与汇总数据。
- 3. 概率：理解当我们从同一总体抽取不同样本时，结果会有怎样的差异。
- 4. 统计推断：利用样本结果对总体下结论。
  - （1）估计：估计总体的数值，例如平均值。
  - （2）假设检验：检验关于总体的某个说法是否得到数据支持。

**补充讲解（知识点详解）**

- 这四步与第 17 页的图一一对应，但多了"概率"这一步的通俗解释：**不同样本会给出不同的结果**。同一总体抽 300 人，甲组算出均值 31.5，乙组可能算出 33.2——这种样本与样本之间的波动称为**抽样变异性（sampling variability）**。概率论的任务就是精确刻画这种波动的规律，第 3 步是整座桥的地基。
- 第 4 步的两个子项与前文呼应：估计回答"是多少"，假设检验回答"是不是/有没有差别"。前者给出参数的可能取值，后者裁决一个主张。
- 学习提示：写数据分析报告时按这四步搭框架（数据来源 → 数据概览 → 方法与不确定性 → 结论），逻辑会天然完整。

---

## 第 21 页

**课件原文（英文）**

- STATISTICS TERMS AND DEFINITIONS（章节标题页）

**逐句翻译（中文）**

- 统计学术语与定义（章节标题页）

**补充讲解（知识点详解）**

本节（第 22–24 页）是一份"最低限度词汇表"。这些术语会在后续每一章反复出现，建议全部背熟——它们是考试名词解释题的常客。

---

## 第 22 页

**课件原文（英文）**

- Data: Raw facts and figures collected for analysis.
- Dataset: A collection of related data points.
- Parameter: A numerical value that describes a characteristic of a population.
- Statistic: A numerical value that describes a characteristic of a sample.
- Distribution: The way in which data values are spread out.
- Correlation: A measure of the relationship between two variables.

**逐句翻译（中文）**

- 数据（Data）：为分析而收集的原始事实与数字。
- 数据集（Dataset）：一组相关数据点的集合。
- 参数（Parameter）：描述总体特征的数值。
- 统计量（Statistic）：描述样本特征的数值。
- 分布（Distribution）：数据取值散布的方式。
- 相关（Correlation）：对两个变量之间关系强度的度量。

**补充讲解（知识点详解）**

- **Parameter vs Statistic** 是本章最高频考点，用一张表锁死：

  | | 参数 Parameter | 统计量 Statistic |
  |---|---|---|
  | 描述对象 | 总体 | 样本 |
  | 是否已知 | 通常未知 | 从数据算出，已知 |
  | 是否变动 | 固定（同一总体内不变） | 随样本不同而变化 |
  | 常用符号 | μ（均值）、σ（标准差）、p（比例） | x̄（均值）、s（标准差）、p̂（比例） |

- **Distribution（分布）**：可理解为"每个可能取值出现的相对频繁程度"。它的三种"长相"信息——中心、离散、形状——正是第 13 页那组指标各自度量的对象。
- **Correlation（相关）**：注意它只度量"线性关联的方向与强度"，取值 −1 到 +1；它不证明因果（第 11 页冰淇淋案例）。

---

## 第 23 页

**课件原文（英文）**

- Population: The entire set of individuals or items being studied.
- Sample: A subset of the population selected for analysis.
- Variable: A characteristic that can take different values.
- Qualitative (Categorical): Non-numerical data (e.g., gender, color).
- Quantitative (Numerical): Numerical data (e.g., age, height).

**逐句翻译（中文）**

- 总体（Population）：正在研究的全部个体或条目。
- 样本（Sample）：从总体中选出用于分析的一个子集。
- 变量（Variable）：可以取不同取值的特征。
- 定性数据/分类数据（Qualitative / Categorical）：非数值型数据（如性别、颜色）。
- 定量数据/数值数据（Quantitative / Numerical）：数值型数据（如年龄、身高）。

**补充讲解（知识点详解）**

- **Variable（变量）**的要点：同一个特征在不同个体上取值不同，才叫"变"量。若全班都是 18 岁，"年龄"在这个数据集里就退化为常数，失去分析价值。
- **Qualitative vs Quantitative** 的判别法：不是看数据"长没长数字"，而是看数字**是否参与运算才有意义**。电话号码、邮政编码虽然有数字形态，但只是标签，属于定性数据；"平均电话号码"毫无意义。
- 判别口诀：能自然地做加减并让结果有意义 → 定量；只能数个数、做分类 → 定性。

---

## 第 24 页

**课件原文（英文）**

- Variance: A measure of how much data points differ from the mean.
- Standard Deviation: The square root of variance; indicates data spread.
- Probability: The likelihood of an event occurring, ranging from 0 to 1.
- Outliers: Data points that are significantly different from others in a dataset.

**逐句翻译（中文）**

- 方差（Variance）：度量数据点偏离平均数程度的指标。
- 标准差（Standard Deviation）：方差的平方根；表示数据的散布程度。
- 概率（Probability）：某事件发生的可能性，取值范围从 0 到 1。
- 离群值（Outliers）：数据集中与其他数据点差异显著的数据点。

**补充讲解（知识点详解）**

- **Variance（方差）**的直观理解：先算每个点与均值的差（偏差），平方后求平均。平方的目的有二：让正负偏差不互相抵消；放大离群点的影响。代价是单位变成了原单位的平方（如"岁²"），因此才需要开根号得到**标准差**——与原数据同单位、可直接解释（"平均而言，数据偏离均值约 s 个单位"）。公式细节在第二章展开。
- **Probability**：0 表示不可能，1 表示必然，0.5 表示五五开。它是第三章的全部主题，也是第 16 页"推断统计依赖概率"的那个概率。
- **Outliers（离群值）**：可能来自录入错误、极端个体或真实罕见事件。处理上没有万能答案——先查来源（是错误就修正/删除；是真实值要保留并说明），因为离群值对均值和标准差影响极大（对中位数则影响小，这是第二章"均值 vs 中位数"之争的核心）。

---

## 第 25 页

**课件原文（英文）**

- TYPES OF DATA（章节标题页）

**逐句翻译（中文）**

- 数据的类型（章节标题页）

**补充讲解（知识点详解）**

本节（第 26–30 页）建立"定性 vs 定量"与"离散 vs 连续"两层数据分类，是选择统计方法的第一依据。

---

## 第 26 页

**课件原文（英文）**

- Understanding Data Types:
- Data is the foundation of data science, analytics and machine learning.
- Proper classification of data helps in selecting appropriate analytical methods.
- Two type of categories: Qualititive (Categorical) Data and Quantitative (Numerical) Data

**逐句翻译（中文）**

- 理解数据类型：
- 数据是数据科学、分析与机器学习的根基。
- 对数据进行正确分类，有助于选择合适的分析方法。
- 数据分为两大类：定性（分类）数据与定量（数值）数据。

**补充讲解（知识点详解）**

- 本页的中心句是第二句：**数据类型决定方法选择**。举三个后果链：
  - 定类数据 → 不能求均值 → 只能用众数、卡方检验；
  - 定序数据 → 有顺序但间距不均 → 用中位数、非参数检验；
  - 定比数据 → 全部运算可用 → 均值、标准差、回归都可上。
- ⚠️ 课件标注：原文 "Qualititive" 是拼写错误，正确为 "Qualitative"；"Two type of categories" 应为 "Two categories"。
- 学习提示：拿到新数据集的第一件事不是跑模型，而是逐列判断类型——这是数据科学面试和考试共同的高频题。

---

## 第 27 页

**课件原文（英文）**

（本页为一幅对比表：Qualitative Data vs Quantitative Data。
- Definition 行：定性数据是"无法用数字表达的信息"；定量数据是"可以用数字表达或可以量化的数据"。
- Can data be counted?（能否计数？）行：定性 NO（不能），定量 YES（能）。
- Data type 行：定性 = Words, objects, pictures, observations, and symbols（词语、物体、图片、观察与符号）；定量 = Number and statistics（数字与统计）。）

**逐句翻译（中文）**

对比表内容如上括号所译：定义（能否用数字表达）、能否计数（不能/能）、数据形态（词语/物体/图片/观察/符号 vs 数字与统计）。

**补充讲解（知识点详解）**

- 注意表里"counted（计数）"的准确含义：定量数据能计数、能参与算术；定性数据只能统计"落在各类的个数"（频数），但类别标签本身不能运算。
- 一个高频陷阱：表中把定性数据说成"无法用数字表达"，但实际中我们常用数字给定性变量**编码**（男=1、女=0）。编码后的 0/1 只是标签，不能做均值有意义解读的运算——"数字外观"不等于"定量数据"。这与第 23 页"判别看运算意义"呼应。

---

## 第 28 页

**课件原文（英文）**

（本页为一幅 Quantitative vs Qualitative 详细对比表，行包括：Definition（定义）、Collection Methods（收集方法）、Best For（最适合场景）、Analysis（分析方式）、Question Example（问题示例）、Data Example（数据示例）。
- 定量列：可数值化分析与量化的硬数据；通过在线/面对面/电话访谈或封闭式问卷、对照实验收集；适合大规模研究、统计分析；用图表与统计程序分析；问题示例"你今天买冰淇淋了吗？1) 是 2) 否"；数据示例"67% 的受访者今天买了冰淇淋"。
- 定性列：描述性质、观点或感受的非数值数据；通过开放式问卷、非结构化访谈、焦点小组、观察等收集；适合形成假设、从小组获取详细信息；通过归纳共同主题做人工分析；问题示例"你为什么买冰淇淋？"；数据示例"我看到收银台旁的冰淇淋在促销，就想买来犒劳自己。"）

**逐句翻译（中文）**

见上括号内的逐行翻译。

**补充讲解（知识点详解）**

- 这张表的深层信息是：**两类数据对应两种研究范式**——定量研究回答"是多少/有多少"（How many/How much），定性研究回答"为什么/是什么体验"（Why/How）。
- 示例问句的设计很典型：
  - "Did you buy...? Yes/No" 是封闭式问题 → 产出频数，可算 67% 这样的比例；
  - "Why did you buy...?" 是开放式问题 → 产出文本，需要编码主题后才能统计。
- 实践顺序建议：先用定性访谈发现可能的原因（形成假设），再用定量问卷在大样本上检验假设——两者互补而非对立。

---

## 第 29 页

**课件原文（英文）**

- QUALITATIVE VARIABLES
- Variables that can be placed into distinct categories, according to some characteristics or attribute.
  - Gender, religious preference, geographic location
- Qualitative Data Subtype
  - Nominal: Categories without order (gender, blood type)
  - Ordinal: Categories with a meaningful order (education level, customer satisfaction)
- QUANTITATIVE VARIABLES
- Numerical and can be ordered or ranked.
  - Age, heights, weights and body temperature
  - Discrete variables / Continuous variables

**逐句翻译（中文）**

- 定性变量
- 可以依据某种特征或属性被划入明确类别的变量。
  - 性别、宗教信仰偏好、地理位置
- 定性数据的子类：
  - 定类（Nominal）：没有顺序的类别（性别、血型）
  - 定序（Ordinal）：有意义的顺序的类别（受教育程度、顾客满意度）
- 定量变量
- 数值型，并且可以排序或排名。
  - 年龄、身高、体重、体温
  - 离散变量 / 连续变量

**补充讲解（知识点详解）**

- 本页把变量体系展开成树：

  ```
  变量
  ├─ 定性（分类）：按特征/属性归类
  │   ├─ Nominal 定类（无序）：性别、血型
  │   └─ Ordinal 定序（有序）：学历、满意度
  └─ 定量（数值）：可排序、可运算
      ├─ Discrete 离散（第 30 页展开）
      └─ Continuous 连续（第 30 页展开）
  ```

- 定类与定序的分界只在"有无顺序"：血型 A/B/AB/O 谁大谁小没有意义 → 定类；学历 小学<中学<大学 有明确高低 → 定序。
- 注意"customer satisfaction（顾客满意度）"列在定序里，而第 36 页的 Likert 量表就是它的典型载体；但实践中若量表级数较多（如 1–10 分），许多人会近似当作定距数据处理——这是"教科书定义"与"实际操作"的常见妥协，考试按课件口径判为定序。

---

## 第 30 页

**课件原文（英文）**

- DISCRETE AND CONTINUOUS DATA
- Discrete data can only take on certain individual values.
- Continuous data can take on any value in a certain range.
- Countable values（可数的值）
- Measurable values（可测量的值）

**逐句翻译（中文）**

- 离散数据与连续数据
- 离散数据只能取某些个别的值。
- 连续数据可以在某个范围内取任何值。
- 离散 = 可数的值；连续 = 可测量的值。

**补充讲解（知识点详解）**

- 判别法："**数出来**的是离散，**量出来**的是连续"。
  - 班级人数、家庭子女数、每分钟点击次数 → 数出来，只能是整数 → 离散；
  - 身高、体重、气温、时间 → 量出来，理论上可以无限细分（170.5 cm、170.53 cm……）→ 连续。
- 深层含义（为第三章铺垫）：离散变量可以给"每个取值"分配概率（P(子女数=2)）；连续变量取任何单点值的概率为 0，概率只能谈"区间"（P(身高∈[170,171])）。这决定了两类变量使用完全不同的概率模型（第三章的二项/泊松 vs 正态）。
- 易混点：数据是离散还是连续也取决于**测量与记录方式**。年龄按周岁记录（18、19）时像离散，按出生时刻精确计算时是连续；货币金额理论上连续，但最小单位（分）使其可数。答题以题目给定的口径为准。

---

## 第 31 页

**课件原文（英文）**

- DATA MEASUREMENT SCALES（章节标题页）

**逐句翻译（中文）**

- 数据测量尺度（章节标题页）

**补充讲解（知识点详解）**

本节（第 32–44 页）讲 measurement scales（测量尺度），由心理学家 Stevens 于 1946 年提出的四级框架，是"数据类型决定统计方法"的最精确版本。

---

## 第 32 页

**课件原文（英文）**

- LEVELS OF MEASUREMENT
- Measurement scales define how data is categorized, ranked and quantified.
- Different statistical methods apply to different measurement scales.
- There are four levels of data measurement: Nominal scale / Ordinal scale / Interval scale / Ratio scale

**逐句翻译（中文）**

- 测量层级
- 测量尺度定义了数据如何被分类、排序和量化。
- 不同的统计方法适用于不同的测量尺度。
- 数据测量有四个层级：定类尺度 / 定序尺度 / 定距尺度 / 定比尺度。

**补充讲解（知识点详解）**

- 四个尺度是**层级递进**关系，每一级包含前一级的全部性质，并新增一种能力：

  | 尺度 | 分类 | 排序 | 等距运算 | 有真零点 | 典型例子 |
  |---|---|---|---|---|---|
  | Nominal 定类 | ✓ | ✗ | ✗ | ✗ | 血型、性别 |
  | Ordinal 定序 | ✓ | ✓ | ✗ | ✗ | 满意度等级 |
  | Interval 定距 | ✓ | ✓ | ✓ | ✗ | 摄氏温度 |
  | Ratio 定比 | ✓ | ✓ | ✓ | ✓ | 身高、体重 |

- 记忆口诀：**NOIR**（Nominal → Ordinal → Interval → Ratio），像扑克牌从 9 到 K 一级比一级强。
- 方法匹配是考试重点：定类 → 众数、卡方；定序 → 中位数、百分位数、Mann-Whitney U；定距/定比 → 均值、标准差、相关、t 检验、回归。

---

## 第 33 页

**课件原文（英文）**

- 1. NOMINAL SCALE
- Definition: Categorizes data without a meaningful order.
- Characteristics: Labels or names only. / No inherent ranking. / No arithmetic operations possible.
- Examples: Gender (Male, Female, Other) / Blood Type (A, B, AB, O) / Country of Origin (USA, UK, India, etc.)
- Analysis: Mode, Frequency counts, Chi-square tests.

**逐句翻译（中文）**

- 1. 定类尺度
- 定义：将数据分类，类别之间没有有意义的顺序。
- 特征：只有标签或名称。/ 没有内在排序。/ 不能进行算术运算。
- 例子：性别（男、女、其他）/ 血型（A、B、AB、O）/ 来源国（美国、英国、印度等）。
- 适用分析：众数、频数统计、卡方检验。

**补充讲解（知识点详解）**

- 定类是最低层级：数字编号（男=1、女=2）只是代号，1<2 没有任何含义。
- 可用统计量少到只剩**众数（mode）**——"最多人属于的类别"。频数（frequency count）与百分比是基本描述方式。
- **卡方检验（Chi-square test）**用于检查两个定类变量是否独立（例如"性别与品牌偏好是否有关"），是第三章之后才正式登场的方法，此处记住"定类数据配卡方"即可。
- 学习提示：判断题里出现"对血型求平均"或"血型 A 大于 B"都是典型错误。

---

## 第 34 页

**课件原文（英文）**

- More information? Click here: Nominal Data

**逐句翻译（中文）**

- 想了解更多？点击这里：定类数据

**补充讲解（知识点详解）**

本页是延伸阅读入口（课件中嵌入外部链接），无新知识点。课件在此通过链接提供课外补充材料，建议课后自行点开阅读以加深理解。

---

## 第 35 页

**课件原文（英文）**

- 2. ORDINAL SCALE
- Definition: Categorizes data with a meaningful order but without equal intervals.
- Characteristics: Ordered categories. / Differences between values are not uniform. / Cannot perform precise arithmetic operations.
- Examples: Education Level (High School < Bachelor < Master < PhD) / Customer Satisfaction (Poor, Fair, Good, Excellent) / Ranking in a competition (1st, 2nd, 3rd)
- Analysis: Median, percentile, non-parametric test (Mann-Whitney U)

**逐句翻译（中文）**

- 2. 定序尺度
- 定义：将数据按有意义的顺序分类，但类别之间间距不相等。
- 特征：类别有序。/ 数值之间的差异不均匀。/ 不能进行精确的算术运算。
- 例子：受教育程度（高中 < 学士 < 硕士 < 博士）/ 顾客满意度（差、一般、好、极好）/ 比赛名次（第一、第二、第三）。
- 适用分析：中位数、百分位数、非参数检验（Mann-Whitney U 检验）。

**补充讲解（知识点详解）**

- 定序的核心特征一句话：**能比大小，不能比差距**。"满意"与"一般"的距离未必等于"极好"与"满意"的距离，所以"平均满意度 = 2.7"这类说法不严格成立。
- 竞赛名次是理解"间距不均"的最好例子：第一名与第二名用时可能只差 0.01 秒，第二名与第三名可能差 3 秒——顺序固定，间距任意。
- 适用统计量"降级"到基于**位置**的指标（中位数、百分位数），检验也换用**非参数检验**（non-parametric test）。Mann-Whitney U 检验用于比较两组定序/非正态数据的分布位置，可以理解为"t 检验的定序版替代品"。
- 易混点：第 1、2、3 名的数字 1<2<3 有序，可参与排序运算；但它不是定距数据，因为间距无意义。

---

## 第 36 页

**课件原文（英文）**

- The Likert Scale. Example
- （左图：五级李克特量表：(+) Positive 正向端：Strongly Agree（非常同意）、Agree（同意）、Neutral（中立）、Disagree（不同意）、Strongly Disagree（非常不同意），(-) Negative 负向端。）
- （右图示例问题：How many email messages do you receive each day? 你每天收到多少封邮件？1. None（I don't use email）无（我不用电子邮件）；2. 1–5 per day 每天 1–5 封；3. 6–25 per day 每天 6–25 封；4. 26–100 per day 每天 26–100 封；5. More than 100 per day 每天 100 封以上。）

**逐句翻译（中文）**

- 李克特量表示例
- 五级选项从"非常同意"到"非常不同意"；右侧是一个分箱式问卷题："你每天收到多少封电子邮件？"选项为无 / 1–5 / 6–25 / 26–100 / 100 以上。

**补充讲解（知识点详解）**

- **Likert scale（李克特量表）**是调查问卷的行业标准工具，由心理学家 Rensis Likert 提出。它把主观态度转成有序类别，是定序尺度最著名的应用。
- 两个值得注意的技术细节：
  - 右侧邮件频率题其实是**分箱（binning）**：把连续的"邮件数"切成有序区间。区间宽度并不相等（1–5 宽 5，26–100 宽 75，"100 以上"无上界），这正解释了为什么它仍属定序而非定距——间距不均匀；
  - 实践中常把 Likert 五级赋值 1–5 再求"平均满意度"。严格说这违背定序定义，但因级数多、近似等距，社科界普遍接受；考试判断"Likert 是定序"以课件为准。
- 学习提示：设计问卷时，Likert 选项要**平衡**（正向 2 个 + 中立 1 个 + 负向 2 个），避免诱导性偏移。

---

## 第 37 页

**课件原文（英文）**

- More information? Click here: Ordinal Data

**逐句翻译（中文）**

- 想了解更多？点击这里：定序数据

**补充讲解（知识点详解）**

延伸阅读链接页，无新知识点。

---

## 第 38 页

**课件原文（英文）**

- 3. INTERVAL SCALE
- Ranks data and precise differences between units of measure do exist: however, there is NO MEANINGFUL ZERO
- In interval-scaled data, the gaps between the numbers are comparable, unlike with ordinal data.
- Interval scales not only show you the order and the direction, but also the exact differences between the values.
- The distances between each value on the interval scale are meaningful and equal.
- There is no true zero point or fixed beginning.

**逐句翻译（中文）**

- 3. 定距尺度
- 它对数据排序，且测量单位之间存在精确的差异；然而，它没有有意义的零点。
- 定距数据中数字之间的间距是可比的，这与定序数据不同。
- 定距尺度不仅显示顺序和方向，还显示数值之间精确的差异。
- 定距尺度上每个取值之间的距离是有意义且相等的。
- 它没有真零点或固定起点。

**补充讲解（知识点详解）**

- 相对定序，定距新增的能力是"**减法**"：20℃ 与 25℃ 之差 = 25℃ 与 30℃ 之差 = 5℃，差距可比较、可运算。但仍不允许"**除法/倍数**"表述。
- "NO MEANINGFUL ZERO（无有意义零点）"是判别的关键：0℃ 不是"没有温度"，只是水冰点的位置。零点是**人为约定的**（fixed beginning 是人定的），因此"25℃ 是 10℃ 的 2.5 倍热"是错误说法——换成华氏度倍数关系就完全变了。
- 顺带的推论：定距数据可以做加减、可以算均值与标准差，但**几何平均、变异系数（CV）不适用**（它们依赖比值有意义）。
- 记忆锚点：Interval 定距 = 差距（interval）有意义，零点无意义。

---

## 第 39 页

**课件原文（英文）**

- Zero degrees Fahrenheit does not mean the total absence of temperature.
- Zero decibels does not mean there is no sound.
- There are meaningful difference of 1oc between each unit, such as 35oC and 36oC

**逐句翻译（中文）**

- 华氏 0 度并不意味着温度完全不存在。
- 0 分贝并不意味着没有声音。
- 每个单位之间存在有意义的 1℃ 之差，例如 35℃ 与 36℃。

**补充讲解（知识点详解）**

- 三个"零点无意义"的例证：
  - 华氏 0°F（约 −17.8℃）只是温标上一个刻度，不是"没有温度"；
  - 0 分贝（dB）不是无声，而是人耳听觉阈级的参考值（约对应声压 20 μPa）——0 dB 的房间里仍有声音；
  - 35℃ 与 36℃ 相差 1℃，与 20℃ 和 21℃ 的差完全等价——间距恒定、有意义。
- ⚠️ 课件标注：原文 "difference of 1oc" 中的 "oc" 是排版错误，应为 "1°C"；"There are meaningful difference" 存在主谓不一致，应为 "There is a meaningful difference"。
- 顺带补充：摄氏度是否"完全无真零点"存在学术讨论——热力学温标（开尔文 K）以绝对零度为真零点，属定比尺度；日常摄氏度以水冰点为人为零点，属定距尺度。考试按"摄氏度 = 定距"回答。

---

## 第 40 页

**课件原文（英文）**

- More information? Click here: Interval Data

**逐句翻译（中文）**

- 想了解更多？点击这里：定距数据

**补充讲解（知识点详解）**

延伸阅读链接页，无新知识点。

---

## 第 41 页

**课件原文（英文）**

- 4. RATIO SCALE
- Possesses all the characteristics of interval measurement and there EXISTS A TRUE ZERO.
- True zero exists when the same variable is measured on two different members of the population.
- For ratio data both differences and ratios are interpretable.
- However, the zero point has a special meaning in ratio-scaled data: it indicates the absence of whatever property is being measured.

**逐句翻译（中文）**

- 4. 定比尺度
- 它具备定距测量的全部特征，并且存在真零点。
- 当同一变量在总体的不同成员上测量时，真零点存在（即零点对应属性的完全缺失）。
- 对定比数据而言，差值和比值都是可解释的。
- 零点在定比数据中有特殊含义：它表示所测属性的不存在。

**补充讲解（知识点详解）**

- 定比是最高层级，新增"**除法**"合法：身高 180cm 是 90cm 的 2 倍，收入 1 万是 5 千的 2 倍。倍数关系成立的前提正是**真零点**：0 cm = 没有长度，0 元 = 没有钱。
- 判别技巧（考选择题必备）：问一句"**0 能不能说'没有'？**"——0 元是没有钱（定比）；0℃ 不是没有温度（定距）。体重 0 kg、通话时长 0 秒、销量 0 件、错误数 0 个，都是"没有"→ 定比。
- 定比数据因此可以用全部统计工具：均值、标准差、几何平均、变异系数等。**变异系数 CV = s/x̄** 只在定比尺度有意义，因为它本质是比值。

---

## 第 42 页

**课件原文（英文）**

- More information? Click here: Ratio Data

**逐句翻译（中文）**

- 想了解更多？点击这里：定比数据

**补充讲解（知识点详解）**

延伸阅读链接页，无新知识点。

---

## 第 43 页

**课件原文（英文）**

（本页为一幅 DATA TYPES IN STATISTICS & DATA SCIENCE（统计学与数据科学中的数据类型）总览图，来源 https://www.eimt.edu.eu/types-of-data-in-statistics-and-data-science。图中结构：
- QUALITATIVE DATA（定性数据）：分类/描述性，描述性质或类别，非数字标签；分 NOMINAL（无顺序、无距离；例：血型、颜色）与 ORDINAL（有序、间距不等；例：评分、李克特量表）。
- QUANTITATIVE DATA（定量数据）：数值/可测量，表示数量或测量，是数值；分 DISCRETE（可数整数；例：进球数、缺陷数、点击数）与 CONTINUOUS（无限精度；例：身高、温度、收入）。
- 连续数据再分 INTERVAL（等间距、无真零；例：摄氏度、IQ 分数）与 RATIO（等间距 + 真零；例：体重、身高、收入、年龄）。
- COMMON DATA STRUCTURES (STORAGE)：STRUCTURED（SQL、CSV、电子表格）、SEMI-STRUCTURED（JSON、XML、HTML）、UNSTRUCTURED（文本、图像、音频）。
- COMMON DATA CONTEXTS：PRIMARY（调查、实验）、SECONDARY（政府数据集、论文）、TIME-SERIES（按序、索引）、SPATIAL（经纬度、GIS、地图）、EMBEDDINGS（向量、LLM 时代）。
- KEY TAKEAWAY: Identify the data type first. Every correct analysis starts with the right classification.）

**逐句翻译（中文）**

图中各分支内容如上括号所译；关键结论一句：**先识别数据类型——每一次正确的分析都始于正确的分类。**

**补充讲解（知识点详解）**

- 这幅图把本章前半的全部内容整合成一棵完整的决策树，是**最好的一页复习图**。它的树形正是答题时的检查顺序：
  1. 能用数字表达运算吗？不能 → 定性 → 有序吗？有 → 定序，无 → 定类；
  2. 能 → 定量 → 可数还是可测？可数 → 离散，可测 → 连续 → 有真零吗？无 → 定距，有 → 定比。
- 图中把 IQ 分数归入**定距**值得注意：IQ 0 分不是"零智力"，100 分也不是 50 分的"两倍聪明"——它是以 100 为均值人为标定的分数，属定距。
- 底部的数据结构/数据语境（结构化、半结构化、非结构化；一手/二手数据、时间序列、空间、嵌入向量）是数据工程视角的补充分类，不属于统计学传统框架，了解即可。

---

## 第 44 页

**课件原文（英文）**

（本页为一幅情景类比图："Imagine you are a doctor handed three clipboards.（想象你是一名医生，护士递给你三个记录板。）"第一个记录板写着病人的血型（A、B、O），第二个写着 1 到 10 的疼痛评分（No pain 无痛 → Worst pain imaginable 无法想象的剧痛），第三个写着精确体温 38.4℃。下方三个说明框：血型——"你不能对血型求平均。没有自然顺序的类别"；疼痛评分——"你不应假设疼痛量表上的每一步相等。有序类别但间距不等"；体温——"你可以做完整的算术运算。等间距且有真零点的数值"。底部结论：That intuition is the entire foundation of data type classification. 这种直觉就是数据类型分类的全部基础。）

**逐句翻译（中文）**

见上括号内的逐句翻译。

**补充讲解（知识点详解）**

- 这页用一个医疗场景把三个尺度"体感化"，是全章最好的记忆锚点：
  - **血型**：只能归类、计数 → 定类（你不能说"A 型加 B 型等于 AB 型"，哪怕它听起来像加法，那是血清学的巧合而非尺度运算）；
  - **疼痛评分**：能排序（4 比 2 痛），但 4 分的痛不是 2 分的两倍痛 → 定序；
  - **体温**：38.4℃ 与 36.8℃ 相差 1.6℃ 有精确含义 → 定距（摄氏体温计无真零点）。
- 学习提示：遇到判断尺度的题目，自己造一个"医生三块记录板"式的极端例子测试：能求平均吗？能比差距吗？0 是不是"没有"？三个问题问完，答案自然出来。

---

## 第 45 页

**课件原文（英文）**

- UNIVARIATE & MULTIVARIATE DATA（章节标题页）

**逐句翻译（中文）**

- 单变量与多变量数据（章节标题页）

**补充讲解（知识点详解）**

本节（第 46–52 页）按"分析时涉及几个变量"给数据分类。注意与前几节的区别：前面的分类是"变量本身的属性"，这里的分类是"**一次分析同时研究几个变量**"——同一个数据集可以做单变量分析也可以做多变量分析。

---

## 第 46 页

**课件原文（英文）**

- Data analysis involves examining datasets to extract insights and patterns.
- Based on the number of variables analyzed, data can be categorized into: Univariate Data (Single variable) / Bivariate Data (Two variables) / Multivariate Data (More than two variables)

**逐句翻译（中文）**

- 数据分析包括检查数据集以提取洞察和模式。
- 根据所分析变量的数量，数据可分为：单变量数据（单个变量）/ 双变量数据（两个变量）/ 多变量数据（两个以上的变量）。

**补充讲解（知识点详解）**

- 三个层级的典型方法对应：
  - Univariate（单变量）：直方图、均值、标准差（第二章前半）；
  - Bivariate（双变量）：散点图、相关系数、简单回归、列联表（第二章后半）；
  - Multivariate（多变量）：多元回归、主成分分析（PCA）、聚类分析（第 49 页）。
- 注意术语细节："Multivariate（多变量）"在日常语境下常泛指"两个以上变量"，严格定义下 bivariate（双变量）是 multivariate 的下限情形。考试按课件口径：两变量算 bivariate，三变量及以上算 multivariate。

---

## 第 47 页

**课件原文（英文）**

- UNIVARIATE DATA
- Definition: Data with only one variable.
- Purpose: Summarizing and understanding the distribution of a single variable.
- Common Analysis Techniques: Measures of Central Tendency (Mean, Median, Mode) / Measures of Dispersion (Variance, Standard Deviation, Range) / Data Visualization (Histograms, Box Plots, Bar Charts)
- Examples: Height of students in a class / Monthly sales revenue of a store / Temperature recorded each day

**逐句翻译（中文）**

- 单变量数据
- 定义：只包含一个变量的数据。
- 目的：概括并理解单个变量的分布。
- 常用分析技术：集中趋势度量（均值、中位数、众数）/ 离散程度度量（方差、标准差、极差）/ 数据可视化（直方图、箱线图、条形图）。
- 例子：一个班级学生的身高 / 一家商店的月度销售收入 / 每天记录的气温。

**补充讲解（知识点详解）**

- 本页把第二章的整个框架提前预告了：**集中趋势 + 离散程度 + 图形可视化**，这就是单变量描述性统计的三件套。
- "Purpose: understand the distribution" 强调单变量分析回答的问题模式："这个变量 typically 是多少？波动多大？分布形状如何？有没有异常值？"
- 三个例子的共同点：每次只盯一个量。即使是"每天记录的气温"（带时间标签），若只分析气温这一个量的分布，仍是单变量分析；一旦研究"气温与湿度的关系"，就进入双变量/多变量。
- 易混点：直方图（histogram）用于定量单变量，条形图（bar chart）用于定性单变量，两者横轴含义完全不同，别混用（第二章详述）。

---

## 第 48 页

**课件原文（英文）**

- More information? Click here: Univariate Data

**逐句翻译（中文）**

- 想了解更多？点击这里：单变量数据

**补充讲解（知识点详解）**

延伸阅读链接页，无新知识点。

---

## 第 49 页

**课件原文（英文）**

- MULTIVARIATE DATA
- Definition: Data involving three or more variables.
- Purpose: Understanding complex relationships and interactions among multiple variables.
- Common Analysis Techniques: Multivariate Regression / Principal Component Analysis (PCA) / Cluster Analysis
- Examples: Customer demographics (Age, Income, Spending Habits) / Weather forecasting (Temperature, Humidity, Wind Speed, Air Pressure) / Disease diagnosis (Blood Pressure, Heart Rate, Cholesterol Levels)

**逐句翻译（中文）**

- 多变量数据
- 定义：涉及三个或更多变量的数据。
- 目的：理解多个变量之间复杂的关系与交互作用。
- 常用分析技术：多元回归 / 主成分分析（PCA）/ 聚类分析。
- 例子：客户人口统计特征（年龄、收入、消费习惯）/ 天气预报（气温、湿度、风速、气压）/ 疾病诊断（血压、心率、胆固醇水平）。

**补充讲解（知识点详解）**

- 三个方法的直观解释：
  - **Multivariate Regression（多元回归）**：用多个自变量共同预测一个因变量，例如用气温+湿度+风速预测用电量；
  - **PCA（主成分分析）**：把很多相关的变量压缩成少数几个互不相关的新变量（"成分"），在尽量少丢信息的前提下降维——常用于把 20 个指标浓缩成 3 个综合得分；
  - **Cluster Analysis（聚类分析）**：无标签地把相似的个体自动分组——"客户细分"的标准工具（呼应第 9 页商业应用）。
- 例子设计体现"多变量才有综合判断"：医生不会只看血压诊断疾病，而是同时看血压、心率、胆固醇的**联合模式**——这正是 multivariate 的价值：捕捉单变量看不见的交互效应。

---

## 第 50 页

**课件原文（英文）**

- More information? Click here: Multivariate Data

**逐句翻译（中文）**

- 想了解更多？点击这里：多变量数据

**补充讲解（知识点详解）**

延伸阅读链接页，无新知识点。

---

## 第 51 页

**课件原文（英文）**

- SUMMARY & KEY TAKEAWAYS
- Univariate Data: Focuses on a single variable (e.g., Sales revenue, Height of students).
- Bivariate Data: Examines the relationship between two variables (e.g., Study hours vs. Exam scores).
- Multivariate Data: Analyzes multiple variables simultaneously (e.g., Weather forecasting, Customer demographics).
- Choosing the appropriate analysis method depends on the number of variables involved and the research question.

**逐句翻译（中文）**

- 总结与要点
- 单变量数据：聚焦单个变量（如销售收入、学生身高）。
- 双变量数据：考察两个变量之间的关系（如学习时长与考试成绩）。
- 多变量数据：同时分析多个变量（如天气预报、客户人口特征）。
- 选择合适的分析方法取决于所涉变量的数量与研究问题。

**补充讲解（知识点详解）**

- 本页给本节收口，注意最后一句的双条件：**变量数量 + 研究问题**共同决定方法。同一份双变量数据，若问题是"两者是否相关"用相关分析，若问题是"用前者预测后者"用回归——问题不同，方法不同。
- "Study hours vs. Exam scores（学习时长 vs 考试成绩）"是双变量分析的教科书级例子：预期正相关，但相关系数不会是 1（还有学习方法、休息等因素）——又一次呼应"相关非因果、相关非决定"。

---

## 第 52 页

**课件原文（英文）**

（本页为一幅对比图：Univariate Data (One Variable) vs Multivariate Data (Multiple Variables)。
- 单变量侧：现实类比——医生在体检中测量 100 位病人的体重；示例数据表 Patient 1–5 的 Weight(kg) 为 65、72、80、68、75；典型问题——"病人的平均体重是多少？""最高与最低体重是多少？""病人体重差异有多大？"；核心思想——单变量分析一次检查一个变量以了解其特征；常用方法——均值、中位数、标准差、直方图。
- 多变量侧：现实类比——医生采集每位病人的多项测量值来研究其整体健康；示例数据表含 Weight、Height(cm)、Age、Blood Pressure(mmHg) 四列（如病人 1：65/165/25/120 等）；典型问题——"年龄是否影响血压？""体重是否与血压相关？""年龄、体重和身高如何共同影响血压？"；核心思想——多变量分析同时检查多个变量以理解它们的关系与联合效应；常用方法——多元回归、MANOVA、主成分分析（PCA）。）

**逐句翻译（中文）**

见上括号内的逐句翻译。

**补充讲解（知识点详解）**

- 注意两侧"典型问题"的提问方式差异，这是最快的判别方法：
  - 单变量问题都只出现**一个**量："平均体重是多少？"
  - 多变量问题出现两个量以上的**关系**："年龄是否影响血压？"
- 多变量侧出现的 **MANOVA**（多元方差分析）是 ANOVA（方差分析）的推广：同时比较多个组在多个因变量上的差异。这些方法都是后续章节的内容，本章只需认识名字。
- 图中数据表的形态也是考点暗示：单变量数据表是"一列"，多变量数据表是"多列"——拿到数据表看列数即可初步判断可做的分析层级。

---

## 第 53 页

**课件原文（英文）**

- TIME SERIES & NON TIME SERIES DATA（章节标题页）

**逐句翻译（中文）**

- 时间序列数据与非时间序列数据（章节标题页）

**补充讲解（知识点详解）**

本节（第 54–57 页）按"数据是否带时间维度"分类，是本章最后一个分类维度。

---

## 第 54 页

**课件原文（英文）**

- TIME SERIES DATA
- Definition: Data points collected or recorded sequentially over time at specific intervals.
- Key Feature: Time is an explicit dimension (e.g., daily, monthly, yearly).
- Examples: 1. Stock prices (daily closing price). 2. Monthly unemployment rates. 3. Hourly temperature readings.
- Visual: Line graph of stock prices over time.

**逐句翻译（中文）**

- 时间序列数据
- 定义：按特定时间间隔、随时间顺序收集或记录的数据点。
- 关键特征：时间是一个显式维度（如按日、按月、按年）。
- 例子：1. 股票价格（每日收盘价）。2. 每月失业率。3. 每小时气温读数。
- 可视化：股价随时间变化的折线图。

**补充讲解（知识点详解）**

- 定义中三个关键词缺一不可："**sequentially（按顺序）**"——顺序不能打乱；"**at specific intervals（固定间隔）**"——每天/每月固定采样；"**explicit dimension（显式维度）**"——时间本身就是数据的一列。
- 时间序列分析与普通回归最大的区别：观测点之间**不独立**（今天的股价影响明天的），传统"独立同分布"假设失效，因此需要专门的模型（图中后续页面提到的 ARIMA、LSTM、Moving Average）。
- 与第 47 页呼应：气温记录既可做单变量分析（分布），也可做时间序列分析（走势预测）——取决于研究问题。

---

## 第 55 页

**课件原文（英文）**

- Characteristics of time series data
- 1. Trend: Long-term increase/decrease (e.g., rising GDP).
- 2. Seasonality: Regular patterns (e.g., holiday sales spikes).
- 3. Cyclicity: Irregular fluctuations (e.g., economic cycles).
- 4. Autocorrelation: Past values influence future values.
- Challenge: Handling missing data and irregular intervals.
- Visual: Annotated time series graph showing trend, seasonality, and noise.

**逐句翻译（中文）**

- 时间序列数据的特征
- 1. 趋势（Trend）：长期上升或下降（如不断上涨的 GDP）。
- 2. 季节性（Seasonality）：规律性的模式（如节假日销售高峰）。
- 3. 周期性（Cyclicity）：不规则的波动（如经济周期）。
- 4. 自相关（Autocorrelation）：过去的值影响未来的值。
- 挑战：处理缺失数据与不规则的时间间隔。
- 可视化：标注了趋势、季节性与噪声的时间序列图。

**补充讲解（知识点详解）**

- 四个特征是时间序列分析（第四章之后）的地基，逐一辨析：
  - **Trend vs Seasonality**：趋势是跨年度的长期方向；季节性是固定周期内重复的形态（每年 12 月都旺销）。判断法——把数据按年叠画，年年重复的起伏是季节性，整体往上还是往下是趋势；
  - **Seasonality vs Cyclicity**：都是"周期性波动"，但季节性有**固定且已知**的周期（7 天、12 个月），周期性（如经济周期 3–8 年不等）**周期长度不固定**。⚠️ 课件把 cyclicity 注释为 "Irregular fluctuations（不规则波动）"，更准确的说法是"周期不固定、持续时间可变的波动"；
  - **Autocorrelation**：序列自己与自己的滞后版本的相关。自相关强意味着"今天的信息有助于预测明天"，这是时间序列可预测性的来源。
- "Challenge: missing data and irregular intervals"：真实数据常有缺测（传感器断电）或不等间隔（工作日才有数据），插补与重采样是预处理必备技能。

---

## 第 56 页

**课件原文（英文）**

- NON-TIME SERIES DATA
- Definition: Data collected at a single point in time (no temporal dimension).
- Key Feature: Focuses on variability across subjects, not time.
- Examples: 1. Survey of student grades in a semester (snapshot). 2. Census data (population demographics in 2023). 3. Customer satisfaction scores collected once.
- Visual: Bar chart of survey responses (no time axis).

**逐句翻译（中文）**

- 非时间序列数据
- 定义：在单一时间点收集的数据（没有时间维度）。
- 关键特征：关注的是个体之间的差异，而不是时间上的变化。
- 例子：1. 某学期学生成绩调查（快照）。2. 人口普查数据（2023 年人口特征）。3. 一次性收集的顾客满意度评分。
- 可视化：调查回答的条形图（没有时间轴）。

**补充讲解（知识点详解）**

- 非（时间）序列数据的学名叫**横截面数据（cross-sectional data）**：在某一个时刻"拍照"，比较的是不同个体之间的差异。
- 与时间序列（"录像"）对比记忆：
  - 横截面：2023 年全国各省 GDP —— 比较"谁高谁低"；
  - 时间序列：某省 2000–2023 年 GDP —— 观察"涨跌走势"；
  - 两者结合（多省份 × 多年份）称为**面板数据（panel data）**，超出本章范围，了解即可。
- "snapshot（快照）"一词很传神：一次性满意度评分只能告诉你"现在怎么样"，无法回答"是否在变好"——想回答趋势问题必须重复收集，这就是为什么调查设计里要区分一次性调查与追踪调查。

---

## 第 57 页

**课件原文（英文）**

（本页为一幅 Time Series Data vs Non-time Series Data 对比表，行包括：Dimension（维度）、Analysis Goal（分析目标）、Data Structure（数据结构）、Method（常用统计方法）、Example（真实示例）。
- 时间序列列：时间 + 变量——按时间收集的一或多个变量数据；预测并发现模式——理解数据如何随时间变化并预测未来值；按时间排序——观测按时间先后排列（如日、月、年）；ARIMA、LSTM、移动平均——用于对时间数据建模和预测；预测下个月销量——用过去销量数据预测下月销售（图中折线末端标 Forecast）。
- 非时间序列列：只有变量——不带时间顺序的数据，每条观测相互独立；比较组别并进行描述——比较不同组别或考察变量间关系；随机或分组——观测不按时间排序，数据可来自不同组别或类别（图中 Group A/B/C 表格）；回归、方差分析（ANOVA）——用于考察关系或比较组别；跨地区比较销量——比较不同地区平均销量（图中 East/West/North 条形图）。）

**逐句翻译（中文）**

见上括号内的逐行翻译。

**补充讲解（知识点详解）**

- 这张表是本节的总结矩阵，五行的记忆线索：
  1. **维度**：有没有时间这一列；
  2. **目标**：时间序列想"预测未来"（forecast），横截面想"比较组别/找关系"；
  3. **结构**：按时间排 vs 随机/分组排；
  4. **方法**：ARIMA/移动平均 vs 回归/ANOVA；
  5. **例子**：预测下月销量 vs 东西北三区销量比较。
- 方法名的量级认知：Moving Average（移动平均）是最简单的平滑预测；ARIMA 是经典统计时间序列模型；LSTM 是深度学习序列模型——三者代表"简单统计 → 高级统计 → 机器学习"的演进，本课程以统计部分为主。
- 学习提示：判断题"某公司收集了 2023 年 1 月到 12 月每月销量数据"——这是时间序列（12 个时点）；"2023 年 12 月收集 100 家门店当月销量"——这是横截面。关键看时间是不是分析维度。

---

## 第 58 页

**课件原文（英文）**

- Thank you
- For more info about this report, send an email to XXXXXXXXXX

**逐句翻译（中文）**

- 谢谢
- 如需了解本报告的更多信息，请发送电子邮件至 XXXXXXXXXX。

**补充讲解（知识点详解）**

结束页。第一章到此完整结束。

---

## 本章知识图谱小结

```
数据分析导论
├─ 统计学定义：收集、分析、解释、呈现数据的科学
├─ 两大分支
│   ├─ 描述性统计：概括手头数据（均值/中位数/众数/标准差/偏度/峰度）
│   └─ 推断性统计：样本 → 总体（点估计/区间估计/假设检验/预测，靠概率搭桥）
├─ 核心概念对
│   ├─ 总体 Population ↔ 样本 Sample
│   ├─ 参数 Parameter（μ,σ，未知固定）↔ 统计量 Statistic（x̄,s，已知变动）
│   └─ 相关 Correlation ≠ 因果 Causation（冰淇淋与鲨鱼袭击）
├─ 数据类型（两层）
│   ├─ 定性（分类）→ 定类 Nominal / 定序 Ordinal
│   └─ 定量（数值）→ 离散 Discrete（可数）/ 连续 Continuous（可测）
├─ 四种测量尺度（NOIR，层级递进）
│   ├─ 定类：只分类（众数、卡方）
│   ├─ 定序：+排序，间距不等（中位数、Mann-Whitney U；Likert 量表）
│   ├─ 定距：+等距，无真零（摄氏度、IQ、分贝）
│   └─ 定比：+真零，倍数有意义（身高、体重、收入、年龄）
├─ 按变量个数：单变量 / 双变量 / 多变量（多元回归、PCA、聚类）
└─ 按时间维度：时间序列（趋势/季节性/周期性/自相关）↔ 横截面数据
```

## 课件勘误与标注汇总

| 页码 | 原文问题 | 正确/说明 |
|---|---|---|
| p12, p15 | "It concern with" | 应为 "It is concerned with"（它关注……） |
| p15 | "Its also knows as" | 应为 "It's also known as" |
| p12, p15 | "TWO AREAS OF STATISTICAL" | 应为 "TWO AREAS OF STATISTICS" |
| p26 | "Qualititive" | 拼写错误，应为 Qualitative |
| p26 | "Two type of categories" | 应为 "Two categories" |
| p10 | "Young male shoppers are not interested..." | 数据只支持"来得少"，"不感兴趣"属过度解读（教学简化） |
| p39 | "1oc" | 应为 1°C；"There are meaningful difference" 应为 "There is a meaningful difference" |
| p55 | Cyclicity 注为 "Irregular fluctuations" | 更准确：周期长度不固定、持续时间可变的波动 |
