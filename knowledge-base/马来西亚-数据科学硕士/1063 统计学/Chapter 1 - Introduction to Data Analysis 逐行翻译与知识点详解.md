# Chapter 1 — Introduction to Data Analysis → 第 1 章：数据分析导论。

## 章首与目录（第 01–03 页）

### 第 01 页｜封面

>  <font color="#245bdb">提示词：</font>请基于用户上传的 /mnt/data/Chapter 1.pdf（58页）制作一份完整、标准的 Markdown 学习文档。要求：按原课件页码和内容顺序逐条/逐行翻译英文，保留原有章节结构、术语和例子；每个知识点都用中文详细讲解，补充必要公式、直观解释、例子、易混点与学习提示；图表/示意图中的信息也要结合对应页码解释。区分“课件原文翻译”和“补充讲解”，不要擅自改写课件结论；课件存在表述不严谨或简化处时，单独标注说明。输出完整可下载的 .md 文件，建议文件名《Chapter 1 - Introduction to Data Analysis 逐行翻译与知识点详解.md》

**课件原文翻译**

- Chapter 1: Introduction to Data Analysis → 第 1 章：数据分析导论。
- MCST1063 | Statistics for Data Science → MCST1063｜数据科学统计学。
- Prepared by: Dr Sharin Hazlin binti Huspi → 编制：Sharin Hazlin binti Huspi 博士。

**补充讲解**

数据分析从研究问题出发，把记录转化为可解释的结果。例如，要比较两家门店的经营表现，应先明确比较的是客流、销售额还是利润，并对齐时间范围与统计单位。

### 第 02 页｜研究方法词云

**课件原文翻译**

- 主词：qualitative 定性、quantitative 定量、statistics 统计学、research 研究、methodology 方法论、survey 调查、analysis 分析、methods 方法、data 数据、SPSS 统计分析软件、proposal 研究计划。
- 可辨的辅助术语：measurement 测量、observation 观察、design 设计、correlation 相关、standard deviation 标准差、t-test t 检验、random sample 随机样本、content analysis 内容分析、null hypothesis 零假设、operationalization 操作化、validity 效度、reliability 信度、triangulation 三角验证、transferability 可迁移性、action research 行动研究、ethics 伦理、peer review 同行评审、article review 文章评阅、feedback 反馈、questions 问题、inductive 归纳、deductive 演绎、qualitative vs quantitative 定性与定量的比较。图中还有个人感想和极细小的装饰文字。

### 第 03 页｜章节内容

**课件原文翻译**

1. Two area of statistics in data science → 统计学在数据科学中的两个领域。
2. Descriptive and inferential statistics → 描述统计与推断统计。
3. Statistics terms and definitions → 统计术语与定义。
4. Type of data → 数据类型。
5. Discrete and continuous data → 离散与连续数据。
6. Data measurement scales → 数据测量尺度。
7. Univariate and multivariate data → 单变量与多变量数据。
8. Time series & non time series data → 时间序列与非时间序列数据。

**补充讲解**

复习时用四个问题组织本章。
你要描述已观察的数据还是推断更大的总体？
变量的值代表类别还是数量？
分析同时涉及几个变量？
时间顺序是否影响问题？

## 统计学与数据科学导论（第 04–20 页）

### 第 04 页｜章节扉页

**课件原文翻译**

Introduction to Statistics and Data Science → 统计学与数据科学导论。

**补充讲解**

统计学为数据科学提供描述变异、评价证据和表达不确定性的方法。看见模式之后，继续追问数据如何取得、结论覆盖哪些对象，以及换一批数据是否还可能观察到同样的模式。

### 第 05 页｜什么是统计学？

**课件原文翻译**

- What is statistics? → 什么是统计学？
- Statistics is the science of collecting, analyzing, interpreting and presenting data. → 统计学是收集、分析、解释和呈现数据的科学。
- It helps in making data-driven decisions. → 它有助于依据数据作决策。
- Two main branches → 两个主要分支。
  - Descriptive statistics → 描述统计。
  - Inferential statistics → 推断统计。

**补充讲解**

收集决定测量什么和覆盖谁，分析提取规律，解释把数字放回情境，呈现使读者看得懂结果及其限制。例如，报告本次问卷 60% 的参与者满意属于描述。用概率样本估计全体客户满意率，并给出误差范围，属于推断。

### 第 06 页｜从原始数据到可沟通的信息

**课件原文翻译**

- Data → 数据。
- Sorted → 已分类。
- Arranged → 已整理。
- Presented visually → 以可视化方式呈现。
- Explained with a story → 用叙事解释。

**补充讲解**

左图用漏斗表示来自不同来源的记录汇入系统，电脑屏幕展示汇总结果。右图用散落的积木、分色积木、整理后的积木、柱形和搭好的房屋表现处理的五步。以交易记录为例，可先统一日期和金额格式，再按品类汇总，最后解释哪些品类贡献了销售变化。叙事应交代比较对象、时间范围及数据出处。

### 第 07 页｜数据可视化实例

**课件原文翻译**

- 左上「马来西亚电子商务活动」，2019 年 9 月展示。统计对象是 16–64 岁互联网用户，指标为受访者自报过去一个月从事各项活动的比例。在线搜寻欲购买商品或服务 91%，访问在线商店或网站（任意设备）88%，在线购买商品或服务（任意设备）80%，经笔记本或台式电脑网购 37%，经手机网购 62%。来源为 GlobalWebIndex 2019 年第二季度调查。设备类别可重叠。
- 左下「全球出现冠状病毒感染的国家」，图中横条依次标出泰国 10、澳门 7、台湾 7、澳大利亚 5、新加坡 5、美国 5、日本 4、马来西亚 4、韩国 4、法国 3、加拿大 2、越南 2、柬埔寨 1、德国 1、尼泊尔 1、斯里兰卡 1。
- 右图「Shopee 趋势研究」，2017 年 6 月结合平台数据以及来自马来西亚各州逾 7,500 名网购者的调查资料。购买驱动因素依序为折扣与限时抢购、免运费、最低价格保证。97% 的受访者围绕折扣和限时促销安排购物。
- 想购物时查看优惠的频率：46% 每天查看 3–6 次，25% 每天查看超过 6 次。浏览高峰为中午 12 点至下午 2 点及晚上 9 点至午夜。
- 图称最精明的网购者为 18–32 岁。18–24 岁女性倾向购买时尚和健康美容商品，25–35 岁女性偏好家居生活、玩具及母婴用品。60% 的男性买家偏好找手机及电子小装置的优惠。
- 经常搜优惠的五类商品依次为时尚配饰、家居生活、健康美容、手机及电子小装置、家用电器。从搜优惠到下单通常在一周内。25% 的受访者愿为较贵商品等一个月或更久。右下为 2017 年 7 月 9 日促销预告及应用下载入口。

**补充讲解**

比较比例先看分母。37% 与 62% 可以包含同一位跨设备买家，因此相加会重复计数。横条图借助共同基线比较图中数值。Shopee 图把因素排名、比例和分组画像放在一起，引用时需说明是哪个样本和哪个问题。

**严谨性说明**

左下是课件中的历史截图，未标明具体统计日期、口径或人口分母，图中数值只作为读图练习。右图年龄范围和各比例对应不同叙述，不能把所有比例直接用同一分母重算。

### 第 08 页｜统计学在数据科学中的重要性

**课件原文翻译**

- Importance of statistics in data science → 统计学在数据科学中的重要性。
- Statistics is foundation of Data Science → 统计学是数据科学的基础。
- Helps in understanding patterns, making predictions and validating results. → 有助于理解模式、作出预测和验证结果。
- Common statistical concepts used in Data Science → 数据科学中常用的统计概念。
  - Data descriptive → 数据描述。
  - Probability distributions → 概率分布。
  - Hypothesis testing → 假设检验。

**补充讲解**

描述帮助发现集中趋势、波动和异常。概率分布描绘可能结果及其不确定性，例如可用二项分布描述满足独立、同成功概率条件的多次成败试验。假设检验评估数据和指定假设是否相容。验证预测可用未参与拟合的数据，并按问题选择误差指标。

### 第 09 页｜统计与数据科学的应用

**课件原文翻译**

- Business: Customer segmentation, sales forecasting. → 商业：客户细分、销售预测。
- Healthcare: Disease prediction, medical image analysis. → 医疗保健：疾病预测、医学图像分析。
- Finance: Fraud detection, risk assessment. → 金融：欺诈检测、风险评估。
- Social Media: Sentiment analysis, recommendation systems. → 社交媒体：情感分析、推荐系统。
- Sports: Performance analysis, game strategy optimization. → 体育：表现分析、比赛策略优化。

**补充讲解**

商业可按消费频率和品类识别客群，也可从历史销量估计备货量。
医疗中的疾病预测处理个体风险，图像分析处理像素或图像特征。
欺诈检测中异常交易往往很少，整体准确率容易掩盖漏报。
情感分析识别文本态度，推荐系统排序用户可能感兴趣的内容。
比较运动员表现时可以每分钟或每回合为单位，避免把出场时间差异当成能力差异。

### 第 10 页｜数据分析原则

**课件原文翻译**

Principles of Data Analysis → 数据分析原则。Shoppers / Number → 购物者／人数。

| 购物者 | 年龄组 | 人数 |
| --- | --- | ---: |
| 男性 | 年长 | 6 |
| 男性 | 年轻 | 4 |
| 女性 | 年长 | 10 |
| 女性 | 年轻 | 15 |

- More female shoppers than male shoppers → 女性购物者多于男性购物者。
- More young female shoppers than young male shoppers → 年轻女性购物者多于年轻男性购物者。
- Young male shoppers are not interested to shop at the shopping complex → 年轻男性购物者对在这个购物中心购物不感兴趣。

**补充讲解**

图中共 35 人，女性 25 人、男性 10 人，年轻女性 15 人、年轻男性 4 人。「年轻人中有多少是男性」用分母 19，得 $4/19$。「男性顾客中有多少是年轻人」用分母 10，得 $4/10$。先问清所关心的群体再选分母。

**严谨性说明**

最后一句从到店人数推断兴趣，表中没有测量兴趣，也没有各组潜在顾客的基数。观察时段、可达性和抽样方式都可能影响计数。若要比较购物兴趣，应收集相应态度或行为数据，并说明目标人群。

### 第 11 页｜冰淇淋销量与鲨鱼袭击

**课件原文翻译**

- What can you tell me about this graph? → 你能从这张图看出什么？
- Ice Cream Sales → 冰淇淋销量。Shark Attacks → 鲨鱼袭击。横轴可见 April（四月）、July（七月）、September（九月）。
- Warning! Restricting the number of ice creams sold reduces the likelihood of shark attack. → 警告！限制冰淇淋销售数量会降低遭鲨鱼袭击的可能性。

**补充讲解**

红线为销量，蓝线为袭击，两者大致同升同降，在年中附近较高。天气变热可以同时增加冷饮购买和游泳人数，后者可能增加接触鲨鱼的机会。这是共同因素造成相关的例子。若比较风险，先明确分母，例如每万次下水发生多少次袭击。

**严谨性说明**

警告语是示意图里的因果主张。缺少可辨的纵轴单位、暴露人数和因果识别设计，图只能说明走势相似。

### 第 12 页｜两个领域之一：描述统计

**课件原文翻译**

- Two areas of statistical in data science → 统计学在数据科学中的两个领域。
- Descriptive Statistics → 描述统计。
  - It concern with development of certain indices from the raw data → <font color="#245bdb">它关注从原始数据得到若干指标。</font>
  - It summarizes collected/classified data → <font color="#245bdb">它对已收集或已分类的数据进行汇总。</font>
- 插图：Mean 均值、Median 中位数、Mode 众数、Std. Dev. 标准差。饼图表示分类占比，钟形图标出离中心 1、2、3 个标准差的覆盖范围，下方曲线示意右偏和左偏。

**补充讲解**

描述可从水平、离散和形状三个角度入手。均值代表重心，中位数代表排序后的中间位置，众数代表最常见的值。标准差刻画值到均值的典型尺度。正态分布中，均值左右各 1、2、3 个标准差内约有 68.27%、95.45%、99.73% 的概率质量。偏态按长尾方向命名，右偏的长尾在大值一侧。

**严谨性说明**

这些覆盖率来自正态模型。插图写的是以 $n$ 作分母的标准差形式，常用样本方差 $s^2$ 见第 24 页。

### 第 13 页｜正态分布的描述

**课件原文翻译**

Descriptive Statistics / Parametric description → 描述统计／参数化描述。

| 原文 | 译文及课件值 |
| --- | --- |
| Mean | 均值 $\mu$ |
| Median | 中位数 $\mu$ |
| Mode | 众数 $\mu$ |
| Range | 两个方向都延伸至无穷 |
| Standard Deviation | 标准差 $\sigma$ |
| Skewness | 偏度 0 |
| Kurtosis | 峰度 3 |

图中 Normal PDF → 正态概率密度函数。横轴为 $x$，纵轴为概率密度，曲线在中心最高，左右对称。

**补充讲解**

若 $X\sim N(\mu,\sigma^2)$，$\mu$ 控制曲线的中心，$\sigma>0$ 控制宽度。曲线下两点之间的面积是落入该区间的概率。密度的高度本身没有「某个精确值出现概率」的含义。偏度衡量不对称性，峰度基于标准化四阶矩，对远离中心的值很敏感。

**严谨性说明**

<font color="#245bdb">均值、中位数和众数重合及表中偏度和峰度属于正态模型。</font>这里的 Range 实际指正态分布的支持集 $(-\infty,\infty)$。有限样本的极差为最大值减最小值。若使用超额峰度，正态分布基准为 $3-3=0$。

### 第 14 页｜原始数据变为描述统计

**课件原文翻译**

左侧 Raw Data → 原始数据。列标题为受访者编号、年龄、性别、最喜欢的冰淇淋口味。m/f 为男性／女性，N/A 为未提供或不适用。

| 编号 | 年龄 | 性别 | 口味 |
| ---: | ---: | --- | --- |
| 1 | 36 | 男 | 香草 |
| 2 | 22 | 女 | 巧克力 |
| 3 | 61 | 男 | 草莓 |
| 4 | 88 | 男 | 其他 |
| 5 | 31 | 男 | N/A |
| 6 | 53 | 男 | N/A |
| 7 | 30 | 女 | 巧克力 |
| 8 | 64 | 女 | 巧克力 |
| 9 | 18 | 男 | 香草 |
| 10 | 16 | 女 | 香草 |
| 11 | 83 | 男 | 草莓 |
| 12 | 16 | 女 | 草莓 |
| 13 | 94 | 男 | 草莓 |
| 14 | 55 | 男 | 香草 |
| 15 | 42 | 女 | 巧克力 |
| 16 | 18 | 女 | 香草 |

右侧 Descriptive Statistics → 描述统计。年龄均值 42.6、标准差 21.9。性别柱状图中男性柱略高于女性柱。口味图为香草 37%、巧克力 26%、草莓 17%、其他 14%、N/A 6%。

**补充讲解**

年龄适合用数值指标汇总，性别和口味适合计频数或比例。以 N/A 为一个单独类别时分母包括无有效口味回答的个体。如果改报有效回答中香草所占的比例，用图上舍入数近似为 $37/(100-6)\approx39.4\%$，发布精确结果应使用原始计数。

**严谨性说明**

左表底部还有截断行，完整记录未展示，右侧指标不能从上表精确重算。性别柱图纵轴从 10 开始，柱高视觉比例会夸大差距。

### 第 15 页｜两个领域之二：推断统计

**课件原文翻译**

- Inferential Statistics → 推断统计。
  - It adopts the process of generalization from small groups (i.e., samples) to population → <font color="#245bdb">它采用从小群体（即样本）推广到总体的过程。</font>
  - Its also knows as sampling statistics → <font color="#245bdb">它也称为抽样统计</font>。
  - It concern with two major parameters → 它涉及两个主要方面（原文使用 parameters 一词）。
    - Estimation of population parameters →<font color="#245bdb"> 估计总体参数</font>。
    - Testing of statistical hypothesis → <font color="#245bdb">检验统计假设</font>。
- 图：Population / Parameters → <font color="#245bdb">总体／参数</font>。Sampling → <font color="#245bdb">抽样。</font>Sample / Statistics → <font color="#245bdb">样本／统计量</font>。Statistical Inference → <font color="#245bdb">统计推断</font>。可通过构造总体参数的置信区间，或对总体参数建立假设检验来进行推断。下方小图以红色样本和黄色总体示意二者关系。

**补充讲解**

抽样的方向是总体到样本，推断的方向是样本到总体。例如总体满意比例 $p$ 未知，用样本满意比例 $\hat p$ 估计。若有业务目标 $p=0.8$，也可以检验所观察到的结果是否与这一设定相容。

**严谨性说明**

<font color="#245bdb">估计和检验是任务，参数是总体特征的数值</font>。「抽样统计」保留课件用语，通常用 statistical inference 或 inferential statistics 指本节的概念。下方两条曲线只作示意，样本分布的宽度不由总体和样本规模的大小关系直接决定。

### 第 16 页｜推断统计的任务

**课件原文翻译**

- Inferential statistics are used to draw inferences about a population from a sample. → <font color="#245bdb">推断统计用于从样本对总体作出推断。</font>
- Use Probability (chance of an event occurring). → <font color="#245bdb">使用概率</font>（事件发生的可能性）。
- It includes → 包括：
  - point estimation → <font color="#245bdb">点估计。</font>
  - interval estimation → <font color="#245bdb">区间估计</font>。
  - hypothesis testing (or significance testing) → <font color="#245bdb">假设检验（或显著性检验）</font>。
  - prediction → <font color="#245bdb">预测。</font>

**补充讲解**

点估计给一个值，例如平均学习时长 12 小时。区间估计给出参数的不确定性。以独立样本的均值为例，常见置信区间形式为 $\bar x\pm t_{1-\alpha/2,n-1}s/\sqrt n$，需满足相应模型条件或有适当的大样本近似。95% 置信水平指该程序重复使用时的长期覆盖率。检验回答某个假设与数据的相容性，预测回答新的个体或未来观测可能是多少。预测区间通常还计入新观测自身的随机波动。

### 第 17 页｜推断过程

**课件原文翻译**

Inference Process → 推断过程。
图从 <font color="#245bdb">Population（总体）</font>出发，依次经过 1 Producing Data<font color="#245bdb">（产生数据）</font>、2 Exploratory Data Analysis（<font color="#245bdb">探索性数据分析</font>）、3 Probability（<font color="#245bdb">概率</font>）、4 Inference（<font color="#245bdb">推断</font>），再回到总体。

**补充讲解**

<font color="#245bdb">第一步</font>设计抽样或测量，<font color="#245bdb">第二步</font>用图表检查偏态、缺失和异常，<font color="#245bdb">第三步</font>建立抽样或观测的概率模型，<font color="#245bdb">第四步</font>把结果和不确定性带回总体问题。图中的大圆代表总体，小圆代表数据，回箭头表示结论的指向。探索到异常时，也可以回看数据产生环节，判断是否由调查范围或测量方式造成。

### 第 18 页｜总体与样本

**课件原文翻译**

- Population: The entire collection of individuals or object about which information is desired → <font color="#245bdb">总体：希望获得其信息的全部个体或对象。</font>
- Sample: subset of the population, selected for study in some prescribed manner → <font color="#245bdb">样本：按某种规定方式选来研究的总体子集。</font>
- 图标 Population / Sample 1 / Sample 2 / Sample 3 → 总体／样本 1／样本 2／样本 3。

**补充讲解**

<font color="#ff0000">同一个彩色点总体能抽出不同颜色比例和大小的样本，说明样本统计量会波动。明确总体时应写出个体、时间和范围。例如「本学期该校注册学生」和「全市大学生」对应不同总体。能用来抽取个体的名单是抽样框，若缺少某些群体会带来覆盖偏差。</font>

### 第 19 页｜大学生学习时长实例

**课件原文翻译**

- Example: Students' study hours at a university → 实例：某大学学生的学习时长。
- A researcher wants to investigate the average number of hours university students spend studying per week. → 研究者想调查大学生平均每周花多少小时学习。
- Population: All 15,000 students enrolled at the university. → <font color="#ff0000">总体为该大学全部 15,000 名在校注册学生。</font>
- Sample: 300 students randomly selected from the university. → <font color="#ff0000">样本为从该校随机抽取的 300 名学生。</font>
- Brief description →<font color="#245bdb"> 简要说明。总体是研究者想研究的整个群体。样本是从总体选出来收集数据的较小群体。研究者收集 300 名学生的学习时长，从而估计 15,000 名学生的每周平均学习时长。</font>
- 图中人群与箭头：15,000 students → 300 students，即从 15,000 名学生抽出 300 名。

**补充讲解**

设第 $i$ 名受访学生的周学习时长为 $x_i$，点估计是 $\bar x=\sum_{i=1}^{300}x_i/300$。抽样比例为 $300/15000=2\%$。提高样本量有助于降低随机误差，但遗漏某类学生或大量被抽中者未答仍可能造成偏差。问卷应定义学习是否包含上课及统计的是哪一周。

### 第 20 页｜理解统计分析过程

**课件原文翻译**

<font color="#245bdb">统计学帮助我们利用小群体（样本）的信息理解更大的群体（总体）</font>。
1. Collect Data → <font color="#245bdb">收集数据</font>：从总体选取样本并收集信息。
2. Explore Data →<font color="#245bdb"> 探索数据</font>：用表格、图形和简单计算组织并汇总数据。
3. Probability → <font color="#245bdb">概率：</font>理解从同一总体选取不同样本时结果可以怎样变化。
4. Statistical Inference →<font color="#245bdb"> 统计推断</font>：利用样本结果得出关于总体的结论。
   5. Estimation → <font color="#245bdb">估计：</font>估计总体数值，例如平均数。
   6. Hypothesis Testing → <font color="#245bdb">假设检验</font>：检验有关总体的主张是否得到数据支持。




图中标注依序是产生数据、总体、探索性数据分析、数据、概率、推断。图下进一步问：将观察数据与来自总体的随机样本相联系，随机样本会有多少变异？何时可用正态曲线对变异建模？用样本估计总体时，预期误差多大、对估计有多大信心？检验总体主张时，若主张成立，样本结果通常会波动多少？观察结果是典型的还是少见的？

**补充讲解**

继续沿用学习时长实例。<font color="#245bdb">先查问卷分布、缺失和极端填报，再根据抽样设计估计均值的标准误。大样本下，在独立性及有限方差等常见条件满足时，样本均值的抽样分布可近似正态。这个近似用于均值在重复抽样时的变动，即使原始学习时长偏斜也有可能成立。</font>

**严谨性说明**

检验中未拒绝零假设表示证据不足以拒绝它。解释时应结合样本设计、显著性水平、效应大小和检验能力。

## 统计术语与定义（第 21–24 页）

本节页眉 Statistics Terms and Definitions 译为「统计术语与定义」。

### 第 21 页｜章节扉页

**课件原文翻译**

Statistics Terms and Definitions → 统计术语与定义。

**补充讲解**

用一张学生调查表串起术语。每行通常代表一名学生，每列代表一种特征，每个单元格是一次观测。样本平均学习时长是统计量，全校真实平均学习时长是总体参数。

### 第 22 页｜数据、数据集、参数、统计量、分布与相关

**课件原文翻译**

- Data: Raw facts and figures collected for analysis. →<font color="#245bdb"> 数据：</font>为分析而收集的原始事实与数字。
- Dataset: A collection of related data points. → <font color="#245bdb">数据集：</font>一组相互关联的数据点。
- Parameter: A numerical value that describes a characteristic of a population. → <font color="#245bdb">参数</font>：描述总体某项特征的数值。
- Statistic: A numerical value that describes a characteristic of a sample. → <font color="#245bdb">统计量</font>：描述样本某项特征的数值。
- Distribution: The way in which data values are spread out. →<font color="#245bdb"> 分布</font>：数据值分布或散布的方式。
- Correlation: A measure of the relationship between two variables. →<font color="#245bdb"> 相关</font>：衡量两个变量之间关系的量。

**补充讲解**

<font color="#245bdb">数据</font>可包括测量值和分类标签，<font color="#245bdb">数据集</font>则把共同主题或可关联的观测组织起来。对固定总体，均值 $\mu$ 是固定的。不同随机样本的均值 $\bar X$ 会不同。<font color="#245bdb">分布</font>可用类别、比例、直方图或概率模型描述。皮尔逊相关系数用协同偏离的程度来度量线性关系。

$$
r=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}
{\sqrt{\sum_i(x_i-\bar x)^2\sum_i(y_i-\bar y)^2}}.
$$

在两变量均有变异时，$r$ 在 $[-1,1]$ 内。正号通常表示较大的 $x$ 伴随较大的 $y$，负号表示反向。看散点图有助于识别曲线关系和极端点。

**严谨性说明**

皮尔逊 $r$ 接近 0 时仍可能存在很强的非线性关系。相关系数本身也无法识别因果作用。

### 第 23 页｜总体、样本与变量

**课件原文翻译**

- Population: The entire set of individuals or items being studied. → <font color="#245bdb">总体：</font>研究涉及的全部个体或项目。
- Sample: A subset of the population selected for analysis. →<font color="#245bdb"> 样本：</font>从总体选出用于分析的子集。
- Variable: A characteristic that can take different values. → <font color="#245bdb">变量：</font>可以取不同值的特征。
  - Qualitative (Categorical): Non-numerical data (e.g., gender, color). → <font color="#245bdb">定性（分类）数据</font>：非数值数据，例如性别、颜色。
  - Quantitative (Numerical): Numerical data (e.g., age, height). → <font color="#245bdb">定量（数值）数据：</font>数值数据，例如年龄、身高。

**补充讲解**

<font color="#245bdb">学生是观测单位，身高是变量，172 cm 是一个观测值。颜色可编码成整数供计算机储存，编码本身没有计量单位。年龄可作为数值，也可以分成儿童、青年、中年等有序类别。分组能让结果更易读，同时会丢失同组内的原始差异。</font>

### 第 24 页｜方差、标准差、概率和异常值

**课件原文翻译**

- Variance: A measure of how much data points differ from the mean. → <font color="#245bdb">方差</font>：衡量数据点偏离均值的程度。
- Standard Deviation: The square root of variance; indicates data spread. →<font color="#245bdb"> 标准差：</font>方差的平方根，反映数据的离散程度。
- Probability: The likelihood of an event occurring, ranging from 0 to 1. → <font color="#245bdb">概率：</font>事件发生的可能性，范围为 0 到 1。
- Outliers: Data points that are significantly different from others in a dataset. → <font color="#245bdb">异常值：</font>与数据集中其他观测明显不同的数据点。

**补充讲解**

总体方差 $\sigma^2=\sum_{i=1}^{N}(x_i-\mu)^2/N$。常用样本方差 $s^2=\sum_{i=1}^{n}(x_i-\bar x)^2/(n-1)$，样本标准差 $s=\sqrt{s^2}$。平方可防止正负偏差抵消。以 2、4、6 小时为例，样本均值为 4 小时，样本方差为 4 小时²，样本标准差为 2 小时。以 $n-1$ 为分母是因为估计样本均值之后，离均差之和为零。在独立同分布抽样下，这样计算的样本方差对总体方差无偏。

概率满足 $0\leq P(A)\leq1$ 与 $P(A^c)=1-P(A)$。例如雨天概率为 0.3，则同一时空范围内不下雨的概率为 0.7。异常值可用 $IQR=Q_3-Q_1$ 配合 $Q_1-1.5IQR$ 与 $Q_3+1.5IQR$ 初筛。确认是输入错误还是罕见但真实的观测之后，再决定怎么处理。

**严谨性说明**

课件中的 significantly 表示「明显不同」，没有指定显著性检验。连续模型中单个可能取值的概率可以为零。

## 数据类型（第 25–30 页）

本节页眉 Types of Data 译为「数据类型」。

### 第 25 页｜章节扉页

**课件原文翻译**

Types of Data → 数据类型。

**补充讲解**

判定类型时读值的含义与单位。手机号表面上全是数字，但加减手机号没有所研究的数量含义。订单金额能按相同币种比较差额，属于定量记录。

### 第 26 页｜理解数据类型

**课件原文翻译**

- Understanding Data Types → 理解数据类型。
- Data is the foundation of data science, analytics and machine learning. → 数据是数据科学、分析和机器学习的基础。
- Proper classification of data helps in selecting appropriate analytical methods. → 正确分类有助于选择适当的分析方法。
- Two type of categories: Qualititive (Categorical) Data and Quantitative (Numerical) Data. → <font color="#245bdb">两类数据：定性（分类）数据与定量（数值）数据</font>。

**补充讲解**

同一问卷可以有多种类型。血型可报告频数，自习小时数可报告中位数或均值。建模时，分类变量通常需要按模型要求编码，定量变量有时需要缩放。检查类型还应查单位、允许值和缺失代码，防止把 −999 等占位值当成实际测量。

### 第 27 页｜定性与定量的比较

**课件原文翻译**

| 比较依据（Basis for Comparison）  | 定性数据（Qualitative Data）                         | 定量数据（Quantitative Data）              |
| --------------------------- | ---------------------------------------------- | ------------------------------------ |
| 定义（Definition）              | 无法用数字表达的信息。                                    | 可以用数字表达或可以量化的数据。                     |
| 能否计数？（Can data be counted?） | 否。                                             | 是。                                   |
| 数据形式（Data type）             | <font color="#245bdb">文字、物体、图片、观察结果和符号。</font> | <font color="#245bdb">数字与统计量。</font> |

**补充讲解**

开放式访谈回答是文字，可归纳成主题。商品数或时间是数量，可用数字比较。给文字标主题后仍会保留原始文字，主题标签本身可以做分类统计。

**严谨性说明**

「不能计数」若指出现次数则有误，例如可以数各血型的人数。应区分定量变量的取值与分类标签的频数。连续定量变量的理论取值也不只限于可逐个枚举的数。

### 第 28 页｜收集与分析方法对照

**课件原文翻译**

| 比较项目 | 定量（Quantitative）                                 | 定性（Qualitative）                                |
| ---- | ------------------------------------------------ | ---------------------------------------------- |
| 定义   | <font color="#245bdb">可以用数字分析、量化为确切事实的数据。</font> | <font color="#245bdb">描述特质、观点或感受的非数值数据。</font> |
| 收集方法 | 网络、面谈和电话访谈或含封闭题的问卷，以及受控实验等。                      | 开放式问卷题、非结构式访谈、焦点小组、观察等。                        |
| 最适合  | 从较大规模的研究得出结论，开展统计分析。                             | 提出假设，并从较小群体获得详细信息。                             |
| 分析   | 使用图形、表格和统计软件开展统计分析。                              | 归纳共同主题等人工分析方法。                                 |
| 示例问题 | 「你今天买冰淇淋了吗？1）是 2）否。」                             | <font color="#245bdb">「你今天为什么买冰淇淋？」</font>     |
| 示例数据 | 67% 的受访者今天买了冰淇淋。                                 | 「我在收银台旁看到冰淇淋促销，就一时冲动买了。我想犒劳一下自己。」              |

**补充讲解**

封闭题便于统一统计，开放题便于获得预先没有想到的理由。可先访谈提取到「促销」「犒劳自己」等主题，再设计问卷估计其出现比例。记下题目措辞和筛选条件，例如只有买过的人才回答购买原因。

**严谨性说明**

「是／否」是二元名义变量。把它编码为 $1/0$ 后，均值等于「是」的比例，课件的 67% 就是<font color="#245bdb">分类变量的定量汇总</font>。研究规模、软件使用和证据质量也不能仅由定性或定量决定。

### 第 29 页｜定性变量与定量变量

**课件原文翻译**

- Qualitative Variables → <font color="#245bdb">定性变量。</font>
  - <font color="#245bdb">可依据某种特征或属性归入明确类别。例如性别、宗教偏好、地理位置。</font>
  - 定性数据子类：
    - Nominal →<font color="#245bdb"> 名义</font>：没有顺序的类别，例如性别、血型。
    - Ordinal → <font color="#245bdb">顺序</font>：有意义的顺序，例如教育水平、顾客满意度。
- Quantitative Variables → <font color="#245bdb">定量变量</font>。
  <font color="#245bdb">- 以数值表示，可以排序或排列名次。</font>
  - 例<font color="#245bdb">如年龄、身高、体重、体温。</font>
  - Discrete variables →<font color="#245bdb"> 离散变量</font>。
  - Continuous variables → <font color="#245bdb">连续变量</font>。

**补充讲解**

名义类别可比较是否相同，顺序类别还可比较高低。定量变量通常能解释单位差，例如 180 cm 与 170 cm 相差 10 cm。离散或连续描述的是取值集合，和显示的小数位数是两回事。

**严谨性说明**

能排名也适用于顺序变量。判定定量变量时还要看数字是否表示数量或测量结果。

### 第 30 页｜离散与连续数据

**课件原文翻译**

- Discrete data can only take on certain individual values. → 离散数据只能取某些单独的值。
- Countable values → <font color="#245bdb">可数的值</font>。上方数轴只在 0、1、2、3、4、5、6 等单个位置标箭头。
- Continuous data can take on any value in a certain range. →<font color="#245bdb"> 连续数据可在某个范围内取任意值。</font>
- Measurable values → <font color="#245bdb">可测量的值。</font>下方数轴用线表示 0 至 6 刻度之间也可取值。

**补充讲解**

<font color="#245bdb">客户数可以是 2 或 3，不能有 2.4 位客户。排队时长可以是 2.4 分钟，还可细分到 2.41。固定步长的小数也能构成离散变量，例如规定以 0.5 分为评分最小步长。测量数据记录成整数时，可以区分理论连续的物理量和离散的记录精度。</font>

## 数据测量尺度（第 31–44 页）

本节页眉 Data Measurement Scales 译为「数据测量尺度」。

### 第 31 页｜章节扉页

**课件原文翻译**

Data Measurement Scales → 数据测量尺度。

**补充讲解**

依次问：能区分类别吗？能排序吗？相同差值是否表示等量差距？零点是否固定并支持倍数解释？<font color="#245bdb">每增加一项性质，通常就能多解释一种数值关系</font>。

### 第 32 页｜测量层级

**课件原文翻译**

- Levels of Measurement → <font color="#245bdb">测量层级</font>。
- Measurement scales define how data is categorized, ranked and quantified. → <font color="#245bdb">测量尺度定义数据如何分类、排序和量化。</font>
- Different statistical methods apply to different measurement scales. → <font color="#245bdb">不同测量尺度适用不同统计方法。</font>
- There are four levels of data measurement. → <font color="#245bdb">有四个测量层级</font>。
<font color="#245bdb">  - Nominal scale → 名义尺度（定类）。</font>
<font color="#245bdb">  - Ordinal scale → 顺序尺度（定序）。</font>
<font color="#245bdb">  - Interval scale → 区间尺度（等距）。</font>
<font color="#245bdb">  - Ratio scale → 比率尺度（等比）</font>。

**补充讲解**

| 尺度 | 可以解释 | 示例 |
| --- | --- | --- |
| 名义 | 是否同类 | 血型 |
| 顺序 | 类别及次序 | 满意度等级 |
| 区间 | 次序和差值 | 摄氏温度 |
| 比率 | 次序、差值和在分母非零时的倍数 | 质量、用时 |

选择方法还需考虑独立性、研究设计、样本量及模型假设。例如拥有比率尺度的变量，仍要检查用均值概括是否会被极端值主导。

### 第 33 页｜名义尺度

**课件原文翻译**

- 1. Nominal Scale →<font color="#245bdb"> 1. 名义尺度</font>。
- Definition → <font color="#245bdb">定义：</font>对数据分类，类别间没有有意义的顺序。
- Characteristics →<font color="#245bdb"> 特征：</font>只有标签或名称，无内在排名，无法进行算术运算。
- Examples →<font color="#245bdb"> 例子</font>：性别（男、女、其他），血型（A、B、AB、O），原籍国（美国、英国、印度等）。
- Analysis → <font color="#245bdb">分析</font>：众数、频数计数、卡方检验。
- 问卷图：Are you married? → 你已婚吗？Yes / No → 是／否。What languages do you speak? → 你会说哪些语言？English / French / German / Spanish → 英语／法语／德语／西班牙语。

**补充讲解**

类别频数 $n_j$ 是落入第 $j$ 类的观察数，单选题的类别比例为 $n_j/n$。众数是出现最多的类别。两个分类变量可作列联表，用 $\chi^2=\sum (O-E)^2/E$ 比较观察计数 $O$ 与独立假设下的期望计数 $E$。独立性检验要求观测设计适合且期望频数足以支持近似。语言题允许多选时，可分别以是否会各语言建列，比例之和可能超过 100%。

### 第 34 页｜名义数据示例

**课件原文翻译**

- Examples of Nominal Data → 名义数据示例。
- Gender (women, men) → 性别（女、男）。
- Hair color (blonde, brown, brunette) → 发色（金色、棕色、深棕色）。
- Housing style (ranch house, modernist, art deco) → 住房风格（牧场式、现代主义、装饰艺术式）。
- Marital status (married, single, widowed) → 婚姻状况（已婚、单身、丧偶）。
- Ethnicity (Hispanic, Asian) → 族裔（西语裔、亚裔）。
- More information? Click here: Nominal Data → 想了解更多？点击「名义数据」。[课件原链接](https://www.chi2innovations.com/blog/discover-data-blog-series/nominal-data/)插图署名 intellspot.com。

**补充讲解**

环形布局用于排列五个示例，没有比例统计的分母或数据标签。人为把房屋风格编码为 1、2、3，换一套编码也不会改变每种风格的户数。设计分类时应定义易重叠的类别，例如图中的棕色与深棕色。

### 第 35 页｜顺序尺度

**课件原文翻译**

- 2. Ordinal Scale → <font color="#245bdb">2. 顺序尺度。</font>
- Definition →<font color="#245bdb"> 定义</font>：有意义的类别顺序，类别间没有等距保证。
- Characteristics → <font color="#245bdb">特征</font>：类别有序，数值间差距不均，不可作精确算术运算。
- Examples → 例子：
  - 学历：高中 < 学士 < 硕士 < 博士。
  - 客户满意度：差、一般、好、优秀。
  - 竞赛名次：第 1、第 2、第 3。
- Analysis → <font color="#245bdb">分析</font>：中位数、百分位数、非参数检验（Mann–Whitney U 检验）。

**补充讲解**

把回答按等级排序可找中位等级，也可由累计比例找分位数。第一名比第二名快 0.1 秒、第二名比第三名快 2 秒依然会依次排成 1、2、3。Mann–Whitney U 用两独立组混合后的秩比较相对位置。含并列数据时需要适当处理并列。

**严谨性说明**

U 检验一般反映两组秩或分布的差异。若要进一步把结果解释为中位数差，通常还需要两组分布形状相近等条件。

### 第 36 页｜李克特量表和分组频次

**课件原文翻译**

Example / The Likert Scale → 示例／李克特量表。

- 同意程度从正向到负向：Strongly Agree 非常同意、Agree 同意、Neutral 中立、Disagree 不同意、Strongly Disagree 非常不同意。图中以虚线将中立与两边分隔。
- How many email messages do you receive each day? → 你每天收到多少封电子邮件？
  1. None (I don't use email) → 无（我不使用电子邮件）。
  2. 1–5 per day → 每天 1–5 封。
  3. 6–25 per day → 每天 6–25 封。
  4. 26–100 per day → 每天 26–100 封。
  5. More than 100 per day → 每天超过 100 封。

**补充讲解**

单道李克特题通常按顺序类别处理。可报「同意或非常同意」的占比，并展示完整等级分布。邮件原始封数是离散比率数据，分档后只知道区间，1–5 到 6–25 的变化与 26–100 到 100 以上的跨度无法用同一个等级差表示。上限开放的一档也没有已知的组中点。

**严谨性说明**

「没有收到」和「不使用邮件」是两件事，问卷可将它们分别询问。多道李克特题合成总分时，有时会按近似等距建模，需要依据量表设计和数据论证。

### 第 37 页｜顺序数据示例

**课件原文翻译**

- Examples of Ordinal Data → <font color="#245bdb">顺序数据示例</font>。图自左向右：
  1. 比赛的第一、第二和第三名。
  2. 经济地位：低、中、高。
  3. 字母成绩：A、B、C 等。
  4. 教育水平：小学、高中、大学毕业。
  5. 客户满意程度：满意、中立、不满意等。
- More information? Click here: Ordinal Data → 想了解更多？点击「顺序数据」。[课件原链接](https://www.chi2innovations.com/blog/discover-data-blog-series/ordinal-data/)插图署名 intellspot.com。

**补充讲解**

字母成绩通常有顺序，但 A 与 B 的分数线间距未必等于 B 与 C。经济地位的「低、中、高」取决于研究定义，需写下分界标准。重新编码为 10、20、100 可以保留等级顺序，编码差值却会改变，因此等级的解释应依靠秩。

### 第 38 页｜区间尺度

**课件原文翻译**

- 3. Interval Scale → 3.<font color="#245bdb"> 区间尺度。</font>
<font color="#245bdb">- 能给数据排序，测量单位之间有明确差值，但没有具有所测属性缺失含义的零点。</font>
<font color="#245bdb">- 区间尺度数据的数字间距可比较，这一点与顺序数据不同。</font>
<font color="#245bdb">- 区间尺度可显示顺序、方向以及各值的精确差异。</font>
<font color="#245bdb">- 尺度上相同单位间隔等距且有意义。</font>
<font color="#245bdb">- 没有真零点或固定起点。</font>

**补充讲解**

例如摄氏与华氏的转换为 $F=1.8C+32$。原点平移后，两次摄氏读数的温差仍按 1.8 倍换算。10°C 与 20°C 的温差为 10°C，转换后是 50°F 与 68°F，相差 18°F。两个读数的比从 $20/10=2$ 变为 $68/50=1.36$，说明摄氏读数的倍数不具有跨单位意义。

### 第 39 页｜温差与参考零点

**课件原文翻译**

- There are meaningful difference of 1°C between each unit, such as 35°C and 36°C. → <font color="#245bdb">相邻摄氏度之间有同样有意义的 1°C 差，</font>例如 35°C 与 36°C。
- Zero degrees Fahrenheit does not mean the total absence of temperature. → 华氏 0 度不表示温度完全不存在。
- Zero decibels does not mean there is no sound. → 0 分贝不表示没有声音。

**补充讲解**

35°C 到 36°C 和 19°C 到 20°C 描述相同大小的温差。分贝以对数表示相对于参考量的比。对于同一参考强度，$L=10\log_{10}(I/I_0)$，$L=0$ 对应 $I=I_0$。声级上升 10 dB 表示强度变为 10 倍，前提是参考与度量方式一致。

**严谨性说明**

分贝应明确参考量。可直接解释分贝差对应的底层比值，声级读数本身的倍数不具有同样含义。

### 第 40 页｜区间数据示例及分析

**课件原文翻译**

- Interval Data → <font color="#245bdb">区间数据。沿相邻刻度等距的数值尺度测量</font>。
- Examples → 示例：温度（图示 70°、80°、90°），IQ 分数（40、100、160），收入分档（19–29、30–39、40–49 千美元）。
- How is interval data analyzed? → 如何分析区间数据？
  <font color="#245bdb">- 描述统计：频数分布，众数、中位数、均值，极差、标准差、方差。</font>
  - 参数统计方法，例如 t 检验和线性回归。
- More information? Click here: Interval Data → 想了解更多？点击「区间数据」。[课件原链接](http://www.intellspot.com/interval-data-examples/)

**补充讲解**

可以用差值解释温度变化，用标准差描述温度波动。t 检验可在设计和分布条件适当时比较均值。线性回归可以建模条件均值，使用何种误差估计仍取决于数据生成过程。IQ 图示为钟形分布示意，各测验的标准化分数和解释依其设计而定。

**严谨性说明**

收入分档在数据表中是有序组别。底层金额在常见非负收入定义和统一货币单位下可作比率比较。若只有分档，计算均值通常需要组中点或额外模型，无法恢复原始收入。

### 第 41 页｜比率尺度

**课件原文翻译**

- 4. Ratio Scale → <font color="#245bdb">4. 比率尺度。</font>
- 具备区间尺度的全部特征，而且有真零点。
- 对总体中两个不同成员测量同一变量时，真零点存在。
- 比率数据的差值和比值都可以解释。
- 比率尺度的零点具有特殊意义，表示被测属性不存在。

**补充讲解**

用时 8 分钟是 4 分钟的两倍，换成 480 秒和 240 秒所得比相同。比率尺度的合法单位变换可写为 $x'=ax,\ a>0$，零点不随单位平移。绝对热力学温度用开尔文表示时属于常见例子。

**严谨性说明**

是否存在真零点由变量定义决定。测量两个不同的人并不能建立真零点。两个成员的差可以为 0，也只说明同一指标的读数相等。

### 第 42 页｜比率数据图解

**课件原文翻译**

- Ratio Data: Definition, Analysis and Example →<font color="#245bdb"> 比率数据：</font>定义、分析和示例。
- True Zero → 真零点。Equal Intervals → 等距。Can Multiply/Divide → 可作乘除与倍数比较。
- 图用尺、秒表、硬币、堆叠物和天平示意长度、时长、金额和重量。图中的顶部小标签有重复和拼写失真。
- More information? Click here: Ratio Data → 想了解更多？点击「比率数据」。[课件原链接](https://www.chi2innovations.com/blog/discover-data-blog-series/ratio-data/)

**补充讲解**

6 kg 与 3 kg 相差 3 kg，前者是后者两倍。换算成克后两倍关系仍成立。以秒表测量经过时长，0 秒表示没有经过时间。报倍数时比较的对象需同单位、同口径，作为除数的量须非零。

**严谨性说明**

插图刻度数字重复且排列异常，适合作概念示意。实际数轴应确保标注与等距性质一致。

### 第 43 页｜数据类型分类图

**课件原文翻译**

统计与数据科学中的数据类型。理解数据类型有助于选择合适的分析。

- Qualitative Data（Categorical / Descriptive）→<font color="#245bdb"> 定性数据</font>（分类／描述性）：描述性质或类别，以非数值标签表示。
  - Nominal → <font color="#245bdb">名义</font>：没有顺序和距离。例如血型、颜色、国家。
  - Ordinal → <font color="#245bdb">顺序：</font>有序、间隔不等。例如评分、李克特量表。
- Quantitative Data（Numerical / Measurable）→ <font color="#245bdb">定量数据</font>（数值／可测量）：以数值表示数量或测量结果。
  - Discrete → <font color="#245bdb">离散</font>：可数的整数。例如进球数、缺陷数、点击量。
  - Continuous →<font color="#245bdb"> 连续：</font>精度可无限细分。例如身高、温度、营收。
    - Interval → 区间：等距、无真零点，例如摄氏温度、IQ 分数。
    - Ratio → 比率：等距、有真零点，例如体重、收入、年龄。
- Common Data Structures (Storage) → <font color="#245bdb">常见数据结构</font>（存储）：<font color="#ff0000">结构化</font>（SQL、CSV、电子表格），<font color="#ff0000">半结构化</font>（JSON、XML、HTML），<font color="#ff0000">非结构化</font>（文本、图像、音频）。
- Common Data Contexts (How Data Is Used) → <font color="#ff0000">常见数据情境</font>（如何使用）：一手数据（调查、实验），二手数据（政府数据集、论文），时间序列（有次序、带索引），空间数据（经纬度、GIS、地图），嵌入表示（向量、大语言模型时代）。
- Legend →<font color="#ff0000"> 图例：</font>基本分类、定性分类、定量分类、存储结构、现代应用情境。Key Takeaway → <font color="#ff0000">要点：</font>先辨认数据类型，正确分析始于正确分类。
- 图下来源 [课件所列数据类型资料](https://www.eimt.edu.eu/types-of-data-in-statistics-and-data-science)。

**补充讲解**

同一个数据集可同时属于多个维度。某公司每月自行采集的区域订单数可以是 CSV 中的一手数据，拥有空间标识和时间索引，订单数为离散比率变量。嵌入把文本或图像转换成一组数值特征，方便比较相似性，单个维度通常没有像厘米一样直观的物理解释。

**严谨性说明**

图把区间、比率画在连续变量下方，测量尺度也适用于离散数值。0、1、2 件的数量属于离散比率量。离散值可以有小数，连续量的实际记录精度也有限。定序类别的间距一般是未知或未证实相等，不能一概断定实际间距都不等。

### 第 44 页｜医师手上的三块记录板

**课件原文翻译**

- Imagine you are a doctor handed three clipboards. → 想象你是一名医生，别人递给你三块记录板。
- 第一块记录病人的血型（A、B、O）。第二块是 1 至 10 的疼痛评分。第三块是病人的精确体温 38.4°C。图中称为「三个数字，三种根本不同的信息」。
  1. Blood type →<font color="#ff0000"> 血型</font>：不能对血型求平均，类别没有自然顺序。
  2. Pain rating → <font color="#ff0000">疼痛评分</font>：1 为不痛，10 为能想象到的最剧烈疼痛。不能假定疼痛量表的各步等距。类别有序而间隔不等。
  3. Body temperature (°C) → <font color="#ff0000">体温（</font>°C）：图称「可以进行完整的算术运算」，并称它是「具有等距与真零点的数值」。
- That intuition is the entire foundation of data type classification. → 这种直觉是数据类型分类的基础。
- 图下来源 [课件所列数据类型资料](https://www.eimt.edu.eu/types-of-data-in-statistics-and-data-science)。

**补充讲解**

血型可比较相同与不同。疼痛评分可比较等级高低。摄氏体温可以计算均值与温差，例如 38.4°C 比 37.0°C 高 1.4°C。这个例子适合练习从值的意义选择运算。

**严谨性说明**

图中第三块与第 38–39 页矛盾。摄氏温标等距但零点是约定的，属于区间尺度。若讨论绝对温度的倍数，应先换算至开尔文 $K=C+273.15$。图中血型示例只列 A、B、O，仍有 AB 型。血型是类别标签，「三个数字」是图中的简化措辞。

## 单变量与多变量数据（第 45–52 页）

本节页眉 Univariate & Multivariate Data 译为「单变量与多变量数据」。

### 第 45 页｜章节扉页

**课件原文翻译**

Univariate & Multivariate Data → 单变量与多变量数据。

**补充讲解**

<font color="#ff0000">变量个数应按一次分析使用的变量来数。</font>表中可以有姓名、身高、年龄、体重，但只研究身高的分布时仍然是单变量分析。姓名或编号若只用来标识个体，可以不计入分析变量数。

### 第 46 页｜按变量数分类

**课件原文翻译**

- Data analysis involves examining datasets to extract insights and patterns. → <font color="#245bdb">数据分析通过检查数据集来提取见解和模式。</font>
- Based on the number of variables analyzed, data can be categorized into → <font color="#245bdb">按分析的变量个数可分为：</font>
  - Univariate Data (Single variable) → <font color="#245bdb">单变量数据</font>（一个变量）。
  - Bivariate Data (Two variables) → <font color="#245bdb">双变量数据</font>（两个变量）。
  - Multivariate Data (More than two variables) → <font color="#245bdb">多变量数据</font>（多于两个变量）。
- 图题 Types of Statistical Analysis → 统计分析的类型。例子依序为年龄、年龄与收入的关系，以及年龄＋收入＋教育程度 → 工资。图底说明：从理解单一变量到探索复杂关系，统计分析把数据转化为有意义的见解。

**补充讲解**

年龄一个变量可作直方图。年龄与收入都为数值时可画散点图。同一数据集若研究多项因素与工资的关系，可作多元回归。若「收入」已经包含待预测的工资，应明确定义输入时期或排除这一输入，否则模型可能因提前读到目标信息而高估预测表现。

### 第 47 页｜单变量数据

**课件原文翻译**

- Univariate Data → <font color="#245bdb">单变量数据</font>。
- Definition →<font color="#245bdb"> 定义</font>：只有一个变量的数据。
- Purpose → <font color="#245bdb">目的：</font>汇总并理解单个变量的分布。
- Common Analysis Techniques → <font color="#245bdb">常见分析技术</font>：
  -<font color="#245bdb"> 集中趋势</font>指标：均值、中位数、众数。
  - <font color="#245bdb">离散程度</font>指标：方差、标准差、极差。
  - <font color="#245bdb">数据可视化</font>：直方图、箱线图、条形图。
- Examples → 例子：一个班学生的身高、一家门店的月销售收入、每天记录的气温。

**补充讲解**

均值 $\bar x=\sum_i x_i/n$ 使用所有数值，中位数看排序后的中心，极差仅使用两端。用 2、3、4、5、16 举例，均值为 6，中位数为 4，极差为 14。直方图用于数值分箱，箱线图突出中位数和四分位范围，条形图适合类别计数。每月只记录销售收入时可分析该变量的边际分布，也可保留月份次序做单变量时间序列分析。

### 第 48 页｜单变量分析类型

**课件原文翻译**

- Types of Univariate Analysis → <font color="#245bdb">单变量分析的类型</font>。
  1. Frequency Analysis → 频数分析。
  2. Measures of Central Tendency → 集中趋势指标。
  3. Measures of Dispersion → 离散程度指标。
  4. Measures of Shape → 分布形状指标。
  5. Descriptive Statistics → 描述统计。
- More information? Click here: Univariate Data → 想了解更多？点击「单变量数据」。[课件原链接](https://medium.com/@divyarbe/understanding-univariate-analysis-a-beginners-guide-72ee5c70ffa0)

**补充讲解**

图中表格代表频数，曲线代表集中位置和形状，箱线图代表离散程度。数值变量可一起报告中心、离散和形状，例如收入通常应检查是否右偏，再选择均值与标准差或中位数与四分位距。描述统计可以涵盖前几项，分支之间有交叉。

### 第 49 页｜多变量数据

**课件原文翻译**

- Multivariate Data → <font color="#245bdb">多变量数据。</font>
- Definition → <font color="#245bdb">定义：</font>涉及三个或更多变量的数据。
- Purpose →<font color="#245bdb"> 目的：</font>理解多个变量之间复杂的关系和交互作用。
- Common Analysis Techniques → 常见分析技术：
  - Multivariate Regression → 多变量回归。
  - Principal Component Analysis (PCA) → 主成分分析。
  - Cluster Analysis → 聚类分析。
- Examples → 例子：客户人口特征（年龄、收入、消费习惯），天气预测（温度、湿度、风速、气压），疾病诊断（血压、心率、胆固醇水平）。

**补充讲解**

多元线性回归可写成 $Y=\beta_0+\beta_1X_1+\beta_2X_2+\varepsilon$，例如用收入和年龄解释消费额。若加入 $X_1X_2$，$X_1$ 与 $Y$ 的模型关系可随 $X_2$ 变化。PCA 用原变量的线性组合提取解释较多方差的方向，量纲差异较大时常需考虑标准化。聚类按相似度把观测分组，例如用消费习惯探索客群，结果取决于特征、缩放和距离。

**严谨性说明**

严格用语中，单一响应加多个解释变量常叫 multiple regression（多元回归），multivariate regression 通常指联合分析多个响应变量的回归。课件此处沿用较广义的「多变量分析」语境。

### 第 50 页｜散点图矩阵

**课件原文翻译**

- 对角线变量：Sepal.Length 萼片长度、Sepal.Width 萼片宽度、Petal.Length 花瓣长度、Petal.Width 花瓣宽度、Species 物种。
- 非对角格显示两个变量的散点关系。图用黑、红、绿区分三个物种，物种轴显示数字代码。
- More information? Click here: Multivariate Data → 想了解更多？点击「多变量数据」。[课件原链接](https://medium.com/@akankshaverma136/multivariate-data-analysis-5870bfac5849)

**补充讲解**

矩阵每格的横轴取该列变量，纵轴取该行变量，可快速比较多对关系。花瓣长度与宽度大体正相关，黑色点在这两个变量上与另外两类分开得较明显。物种数字是类别代码，在相应格子里显示为条带。整群趋势可能部分来自物种之间的差异，可再按颜色查看组内趋势。

### 第 51 页｜总结与要点

**课件原文翻译**

- Summary & Key Takeaways → 总结与要点。
- Univariate Data: Focuses on a single variable (e.g., Sales revenue, Height of students). →<font color="#245bdb"> 单变量数据聚焦单一变量</font>，例如销售收入或学生身高。
- Bivariate Data: Examines the relationship between two variables (e.g., Study hours vs. Exam scores). →<font color="#245bdb"> 双变量数据考察两个变量的关系</font>，例如学习时长与考试成绩。
- Multivariate Data: Analyzes multiple variables simultaneously (e.g., Weather forecasting, Customer demographics). →<font color="#245bdb"> 多变量数据同时分析多个变量</font>，例如天气预测或客户人口特征。
- Choosing the appropriate analysis method depends on the number of variables involved and the research question. → 适用方法取决于涉及的变量个数和研究问题。

**补充讲解**

同一张成绩表可以回答三个问题。分数分布如何？适合画直方图。时长和分数是否相关？先画散点图。考虑先修成绩、出勤和时长后哪些因素仍与分数相关？可以建立回归模型，同时讨论遗漏变量和因果限制。

### 第 52 页｜体检数据对照

**课件原文翻译**

- 左图 Univariate Data (One Variable) → <font color="#245bdb">单变量数据</font>（一个变量）。现实类比：医生在体检中测量 100 名病人的体重。示例表只使用下表的病人编号和体重。
- 左图典型问题：病人平均体重是多少？最高和最低体重是多少？体重差异有多大？核心思想：<font color="#245bdb">每次考察一个变量以理解其特征</font>。常见方法：均值、中位数、标准差、直方图。
- 右图 Multivariate Data (Multiple Variables) → <font color="#245bdb">多变量数据</font>（多个变量）。现实类比：医生从每位病人收集多项测量结果<font color="#245bdb">，研究整体健康</font>。示例变量为体重、身高、年龄和血压。

| 病人 | 体重（kg） | 身高（cm） | 年龄（岁） | 血压（mmHg） |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 65 | 165 | 25 | 120 |
| 2 | 72 | 170 | 35 | 130 |
| 3 | 80 | 175 | 45 | 140 |
| 4 | 68 | 160 | 30 | 125 |
| 5 | 75 | 172 | 40 | 135 |
| … | … | … | … | … |

- 右图典型问题：年龄会影响血压吗？体重和血压有关吗？年龄、体重、身高共同与血压有何关系？核心思想：联合考察多个变量，理解它们的关系和综合效应。常见方法：多元回归、多元方差分析（MANOVA）、主成分分析（PCA）。

**补充讲解**

表中仅展示五人，其体重均值是 $360/5=72$ kg，中位数为 72 kg，范围 65–80 kg，极差 15 kg。右图可先观察体重与血压的散点关系，再建立包含年龄和身高的模型。若要联合比较若干连续响应在组间是否有差异，可以考虑 MANOVA。

**严谨性说明**

只有五行示例，无法用其计算 100 人的均值。即使在完整的观测数据中，题目里的「影响」也需要额外设计或假设支持因果解释。图仅列一个血压数值，未注明为收缩压或其他定义。

## 时间序列与非时间序列数据（第 53–57 页）

本节页眉 Time Series & Non Time Series Data 译为「时间序列与非时间序列数据」。

### 第 53 页｜章节扉页

**课件原文翻译**

Time Series & Non Time Series Data → 时间序列与非时间序列数据。

**补充讲解**

如果打乱观测时间就失去研究所需的结构，例如无法看出销售在涨还是跌，应考虑时间序列方法。问卷收集日期也可能被记录，但横截面问题可能只比较同一调查期内的受访者。

### 第 54 页｜时间序列数据

**课件原文翻译**

- Time Series Data → <font color="#245bdb">时间序列数据。</font>
- Definition → <font color="#245bdb">定义：</font>随时间以特定间隔顺序收集或记录的数据点。
- Key Feature → 关键特征：时间是明确的维度，例如每日、每月、每年。
- Examples → 例子：股票价格（每日收盘价）、月度失业率、每小时气温。
- Visual: Line graph of stock prices over time. → 可视化：股票价格随时间变化的折线图。
- 插图实际标题 Time Series Plot of Trade → 贸易量时间序列图。纵轴 Trade（贸易指标），横轴 Month（月），显示第 1 至第 60 月，数值总体上升且定期回落。

**补充讲解**

用 $y_t$ 表示第 $t$ 期数值，$y_{t-1}$ 是上期滞后值。绝对变化可写为 $y_t-y_{t-1}$，上期为正时，相对变化常写为 $100(y_t/y_{t-1}-1)\%$。图中在约第 12、24、36、48 月的局部高点后出现回落，可提出存在年度模式的假设，再结合原始资料和更多周期验证。

**严谨性说明**

正文的股票折线图是举例，实际插图画的是 Trade，未标明其具体计量单位。实际时间序列可能有不规则间隔，时间索引仍有分析意义。

### 第 55 页｜时间序列的特征

**课件原文翻译**

- Characteristics of time series data →<font color="#245bdb"> 时间序列数据的特征</font>。
  1. Trend → <font color="#245bdb">趋势</font>：长期上涨或下跌，例如 GDP 上升。
  2. Seasonality → <font color="#245bdb">季节性</font>：规律出现的模式，例如节假日销量激增。
  3. Cyclicity → <font color="#245bdb">周期性</font>：不规则的波动，例如经济周期。
  4. Autocorrelation →<font color="#245bdb"> 自相关：</font>过去的取值影响未来的取值。
- Challenge → <font color="#245bdb">挑战：</font>处理缺失数据与不规则间隔。
- Visual → <font color="#245bdb">可视化</font>：标注趋势、季节性和噪声的时间序列图。右图自上而下四栏为 Temp（原始温度）、Trend（趋势）、Seasonal（季节项）、Resid（残差）。

**补充讲解**

加法分解可写成 $y_t=T_t+S_t+R_t$。趋势显示缓慢变化的水平，季节项在固定周期附近重复，余项保留前两项未解释的波动。经济周期具有高低往复但周期长短可变。自相关可理解为序列与自己的滞后版本的相关，例如比较 $(y_t,y_{t-1})$，温度相邻时点往往较相似。判断季节性时可寻找与日历周期相符的滞后。缺测时先检查是设备故障、闭店还是实际为零，再决定是否保留缺口、插补或采用允许不规则时间的模型。

**严谨性说明**

自相关表示统计依赖，本身不能证明过去取值对未来有因果作用。不规则波动只有在存在某种反复的涨落结构时才适合称为周期波动。残差中还可能留下模型漏掉的结构。

### 第 56 页｜非时间序列数据

**课件原文翻译**

- Non-time Series Data →<font color="#245bdb"> 非时间序列数据</font>。
- Definition → <font color="#245bdb">定义</font>：单一时点采集、没有时间维度的数据。
- Key Feature → <font color="#245bdb">关键特征</font>：关注不同研究对象之间的差异，<font color="#245bdb">不关注时间变化</font>。
- Examples → 例子：某学期学生成绩调查（快照）、人口普查数据（2023 年人口特征）、一次性收集的顾客满意度评分。
- Visual → 可视化：没有时间轴的调查回答柱状图。
- 图题 Team cohesion improved → 团队凝聚力有所改善。横轴 Level of Agreement（同意程度），纵轴 Number of responses（回答数）。从图读得非常同意约 5、同意约 9、中立约 7、不同意约 6、非常不同意约 4。

**补充讲解**

该图以回答等级为横轴，比较同一调查中各选项的频数。「同意」人数最大。从图估计，合并两个同意选项约 14 人，共约 31 人，占约 45%。题干用了「改善」，图里仍是对改善主张的自报同意度。如果要直接测量随时间改善的程度，可对同一批团队做前后测并处理配对关系。

**严谨性说明**

本页定义主要描述横截面数据。横截面数据常在一段调查窗口内收集。多个主体在多个时期反复测量则可能形成面板或纵向数据，通常需要同时考虑对象和时间。

### 第 57 页｜两类数据对照

**课件原文翻译**

| 比较方面（Aspect）  | 时间序列数据（Time Series Data）                                            | 非时间序列数据（Non-time Series Data）                                                                                         |
| ------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 维度（数据关于什么？）   | 时间＋变量。随时间收集一个或多个变量。图画出 1 至 5 月的折线。                                  | 只有变量。数据没有时间次序，每个观测相互独立。图示 A、B、C 三组。                                                                                   |
| 分析目标（我们想做什么？） | 预测和寻找模式，理解数据如何随时间变化并预测未来值。                                          | 比较各组并作描述，比较不同组别或考察变量关系。                                                                                               |
| 数据结构（数据如何排列？） | 按日、月、年等时间次序排列。图示 1 月→2 月→3 月→4 月→5 月。                               | 随机或分组。观测不依时间排列，可来自不同群体或类别。                                                                                            |
| 方法（常见统计方法）    | ARIMA、LTSM、移动平均，用于建模和预测时间变化。                                        | 回归、ANOVA，用于研究关系或比较组别。                                                                                                 |
| 实例（现实问题）      | <font color="#245bdb">用过去销量预测下月销量。图中实线为 1 至 6 月的历史值，虚线连向预测点。</font> | <font color="#245bdb">比较东部、西部、北部等地区的<font color="#245bdb">平<font color="#245bdb">均销售额。图用三根柱示意比较。</font></font></font> |

**补充讲解**

简单的三期移动平均预测可写为 $\hat y_{t+1}=(y_t+y_{t-1}+y_{t-2})/3$。ARIMA 利用滞后值、差分和过去的预测误差建立模型。LSTM 是处理顺序数据的循环神经网络结构。区域销售比较可用回归中的地区指示变量，或在模型条件下用 ANOVA 检验各地区平均值是否存在差异。验证下月销量预测时，应以过去训练、用随后时期检验。

**严谨性说明**

图中 LTSM 通常应写作 LSTM（Long Short-Term Memory，长短期记忆）。非时间序列观测也可能因学校、家庭或地区聚类而相关。回归同样可用于时间序列，需对时间依赖和验证方式作合适处理。

## 结束页（第 58 页）

### 第 58 页｜致谢

**课件原文翻译**

- Thank you → 谢谢。
- For more info about this report, send an email to XXXXXXXXXX → 如需进一步了解本报告，请发电子邮件至 XXXXXXXXXX。
- 课件末页右下印有「16」，本学习文档按 PDF 物理页序标为第 58 页。左侧为校园航拍照片。

**补充讲解**

复习时可以回到第 10、11、19、44、52 和 57 页，用实例各回答一个问题：哪些数据直接支持结论？有没有共同因素？总体和样本分别是谁？单位与零点允许怎样的运算？实际分析了几个变量？时间顺序能否打乱？这些问题可以用于本章各类实例的自查。
