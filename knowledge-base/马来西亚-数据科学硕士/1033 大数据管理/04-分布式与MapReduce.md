---
title: 04 分布式与 MapReduce
aliases:
  - MapReduce
  - Distributed Parallel Processing
  - Chapter 02-03
tags:
  - 大数据管理
  - 第04章
  - MapReduce
  - 必考
course: 1033 大数据管理
source: 02 - 03 - Big Data Processing - Distributed Parallel - 03.pptx
status: 学习中
created: 2026-12-05
---

# 04 分布式与 MapReduce

> [!abstract] 这一章在讲什么（一句话版）
> 上章说批处理要处理全量数据，那具体怎么让几千台机器一起算？答案就是 **MapReduce**：先把任务拆开（Map/映射），再合并结果（Reduce/归约）。这章还会带你走一遍经典的 **WordCount（词频统计）** 和 **共同好友** 例子。

> [!success] 学完这章你应该能做到
> - 说出 MapReduce 五个步骤：Read → Map → Shuffle & Sort → Reduce → Write
> - 解释什么是 (key, value) 对
> - 用大白话讲清 WordCount 怎么算
> - 说出 Google 用 MapReduce 做什么

## 📖 本章导航

- [[#1. 为什么需要 MapReduce|1. 为什么需要 MapReduce]]
- [[#2. MapReduce 是什么|2. MapReduce 是什么]]
- [[#3. 核心流程（必考）|3. 核心流程（必考）]]
- [[#4. 数据模型：key-value 对|4. 数据模型：key-value 对]]
- [[#5. Map 阶段|5. Map 阶段]]
- [[#6. Reduce 阶段|6. Reduce 阶段]]
- [[#7. 经典案例一：共同好友|7. 经典案例一：共同好友]]
- [[#8. 经典案例二：WordCount|8. 经典案例二：WordCount]]
- [[#9. 考试怎么考|9. 考试怎么考]]
- [[#10. 本章必备单词表|10. 本章必备单词表]]
- [[#11. 自检清单|11. 自检清单]]

---

## 📋 PPT 页码对照表（已逐页核对，36 页全覆盖）

| PPT 页 | 对应笔记位置 |
|---|---|
| P1 标题 | 封面 |
| P2-P3 Parallel framework / MapReduce | [[#1. 为什么需要 MapReduce\|1.1 挑战]] |
| P4 What is MapReduce framework | [[#2. MapReduce 是什么\|2. 定义]] |
| P5 What is MapReduce | [[#2. MapReduce 是什么\|2. 定义]] |
| P6 Google Example | [[#1. 为什么需要 MapReduce\|1.2 Google 例子]] |
| P7-P8 What used for | [[#2. MapReduce 是什么\|2.2 用途]] |
| P9 Motivation | [[#1. 为什么需要 MapReduce\|1.3 动机]] |
| P10 Idea and Solution | [[#1. 为什么需要 MapReduce\|1.4 核心思想]] |
| P11-P12 MapReduce Abstraction 图 | [[#3. 核心流程（必考）\|3. 核心流程]] |
| P13 Typical problem | [[#3. 核心流程（必考）\|3. 核心流程]] |
| P14 Data Model | [[#4. 数据模型：key-value 对\|4. 数据模型]] |
| P15 Map+Reduce | [[#3. 核心流程（必考）\|3. 核心流程]] |
| P16-P17 Map Step | [[#5. Map 阶段\|5. Map 阶段]] |
| P18-P20 Reduce Step | [[#6. Reduce 阶段\|6. Reduce 阶段]] |
| P21-P22 Facebook Friends Finder | [[#7. 经典案例一：共同好友\|7. 共同好友]] |
| P23-P26 Mapper Stage | [[#7. 经典案例一：共同好友\|7.2 Mapper]] |
| P27-P29 Reducer Stage | [[#7. 经典案例一：共同好友\|7.3 Reducer]] |
| P30-P32 Word count Example | [[#8. 经典案例二：WordCount\|8. WordCount]] |
| P33-P35 All is not perfect / In practice | [[#8. 经典案例二：WordCount\|8.3 局限]] |
| P36 THANK YOU | 结尾 |

---

## 1. 为什么需要 MapReduce

> [!note] 对应 PPT：P2、P6、P9、P10

### 1.1 挑战（P2）

#### ① 原文 · 翻译 · 讲解

**Parallel and distributed programming framework（并行分布式编程框架）的挑战：**

- How to distribute computation? — 如何分配计算？
- Communication between machines — 机器之间如何通信（交换数据和中间结果）
- Scalability — 机器数量增加时能否继续有效运行
- Fault tolerance — 集群中机器失效时仍能完成任务
- 网络传输耗时 — 大量数据在机器间复制/传输会消耗时间和带宽
- Distributed/parallel programming is **hard** — 分布式/并行编程很难

**MapReduce addresses all of the above** — MapReduce 解决了以上所有问题。它是 Google 的 computational/data manipulation model（计算/数据处理模型），是处理大数据的优雅方式。

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **三大难点**：怎么把计算分下去、机器间怎么通信、机器变多还能正常跑，别漏"通信"。
> - **MapReduce 是把麻烦藏起来**，别答成"让程序员写更多代码"。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：写分布式程序很难，难在三件事——怎么把计算分下去、机器之间怎么通信、机器变多了还能不能正常跑。MapReduce 就是帮你把这些麻烦全包办的框架。
> **生活类比**：一个人搬砖很简单，但让你指挥 1000 个人一起搬、还要互相传话、还不能乱——这就是分布式编程的难。MapReduce 像个包工头，你只管说「搬什么」，怎么分工它来安排。
> **为什么重要**：理解「难点」才能明白 MapReduce 存在的意义——它把复杂细节藏起来，让小白也能写分布式程序。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w013|acquire]] · [[97-必备单词总表#^w092|challenge]] · [[97-必备单词总表#^w118|complexity]] · [[97-必备单词总表#^w188|deal with]] · [[97-必备单词总表#^w265|exceed]] · [[97-必备单词总表#^w280|fault-tolerance]]
> [[97-必备单词总表#^w314|handle]] · [[97-必备单词总表#^w393|large-scale]] · [[97-必备单词总表#^w408|machine]] · [[97-必备单词总表#^w573|require]] · [[97-必备单词总表#^w599|scalability]] · [[97-必备单词总表#^w601|scale]]
> [[97-必备单词总表#^w637|size]] · [[97-必备单词总表#^w643|solution]] · [[97-必备单词总表#^w752|volume]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 1.2 Google 例子（P6）

#### ① 原文 · 翻译 · 讲解

- 20+ billion web pages × 20KB = **400+ TB**
- 1 computer reads 30-35 MB/sec from disk — 一台电脑每秒读 30-35 MB
- 需要约 **4 months** 才能读完整个网络
- 需要约 **1,000 hard drives** 来存储
- 而对数据做有用的事需要更多资源

**今天的方案：** Cluster of commodity Linux nodes（普通 Linux 节点集群）+ Commodity network (ethernet)（普通以太网）

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **数字别串台**：400+ TB 网页、30-35 MB/s 读取、4 个月、1000 硬盘。
> - **这页是"为什么必须分布式"的证据**，别当成 MapReduce 定义。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：Google 要处理 200 多亿个网页（400+ TB），一台电脑每秒读 30-35 MB，读完要 4 个月，还得 1000 个硬盘才存得下——单机根本搞不定。
> **生活类比**：一个人读完整个图书馆要 4 个月；但 1000 个人每人读一本，一天就读完了——这就是分布式的力量。
> **为什么重要**：400+ TB、4 个月、1000 硬盘这几个数字是考点，用来说明「为什么必须分布式」。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w109|commodity Linux node]] · [[97-必备单词总表#^w110|commodity node]] · [[97-必备单词总表#^w251|ethernet]] · [[97-必备单词总表#^w305|GFS]] · [[97-必备单词总表#^w312|Hadoop]] · [[97-必备单词总表#^w317|HDFS]]
> [[97-必备单词总表#^w498|petabyte]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 1.3 动机（P9）

#### ① 原文 · 翻译 · 讲解

- Process lots of data — 处理大量数据：Google 2009 年每天处理约 **24 petabytes**
- A single machine cannot serve all the data — 单机无法处理所有数据，需要分布式系统并行存储和处理
- Parallel programming is hard：
  - Threading is hard! — 多线程很难
  - How do you facilitate communication between nodes? — 节点间如何通信？
  - How do you scale to more machines? — 如何扩展到更多机器？
  - How do you handle machine failures? — 如何处理机器故障？

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **24 petabytes/天是 2009 年数据**，别记成 24 TB。
> - **两大动机**：单机不够 + threading is hard（多线程难写），别只答一个。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：Google 2009 年每天处理 24 PB 数据，单机扛不住，必须分布式并行。而且多线程编程太难（threading is hard），需要更简单的模型。
> **生活类比**：与其自己写复杂的多线程代码（容易出错），不如用一套现成的流水线框架——你只管定义「第一步干嘛、第二步干嘛」。
> **为什么重要**：24 petabytes/day 是记忆点；理解「单机不够 + 编程太难」两大动机。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w480|parallel processing]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 1.4 核心思想（P10）⭐⭐⭐

#### ① 原文 · 翻译 · 讲解

- Issue: Copying data over a network takes time — 问题：网上拷贝数据很耗时
- Idea: **Bring computation close to the data** — 把计算搬到数据旁边（而不是把数据搬到计算处）
- Store files multiple times for reliability — 多存几份保证可靠

**MapReduce 的两大支柱：**

| 层次 | Google | Hadoop |
|---|---|---|
| Storage Infrastructure – File system（存储基础设施-文件系统） | GFS | HDFS |
| Programming model（编程模型） | Map-Reduce | MapReduce |

---

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **方向别反**：是"把计算搬到数据旁边"，不是"把数据搬到计算处"。
> - **data locality（数据本地性）**是关键词，别答成"数据复制"。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：网上搬数据很慢，所以反过来——「把计算搬到数据旁边」（bring computation close to the data），而不是把数据搬到计算处；文件多存几份保证可靠。这就是 data locality（数据本地性）。
> **生活类比**：与其把全世界的食材运到大厨房（慢），不如派厨师到各个产地就地做菜——省运输、快。
> **为什么重要**：这是 MapReduce 最核心的思想，必考。data locality 是关键词。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w019|advantage]] · [[97-必备单词总表#^w027|allocate]] · [[97-必备单词总表#^w037|approach]] · [[97-必备单词总表#^w054|available]] · [[97-必备单词总表#^w073|block]] · [[97-必备单词总表#^w090|centralize]]
> [[97-必备单词总表#^w140|consume]] · [[97-必备单词总表#^w164|critical]] · [[97-必备单词总表#^w198|deliver]] · [[97-必备单词总表#^w214|distribute]] · [[97-必备单词总表#^w221|divide]] · [[97-必备单词总表#^w242|emphasize]]
> [[97-必备单词总表#^w243|enable]] · [[97-必备单词总表#^w245|enhance]] · [[97-必备单词总表#^w246|ensure]] · [[97-必备单词总表#^w268|expand]] · [[97-必备单词总表#^w274|extend]] · [[97-必备单词总表#^w283|fetch]]
> [[97-必备单词总表#^w336|impact]] · [[97-必备单词总表#^w403|local]] · [[97-必备单词总表#^w424|message]] · [[97-必备单词总表#^w445|network]] · [[97-必备单词总表#^w446|node]] · [[97-必备单词总表#^w478|parallel]]
> [[97-必备单词总表#^w486|partition]] · [[97-必备单词总表#^w553|receive]] · [[97-必备单词总表#^w562|region]] · [[97-必备单词总表#^w566|reliability]] · [[97-必备单词总表#^w572|request]] · [[97-必备单词总表#^w576|respond]]
> [[97-必备单词总表#^w613|segment]] · [[97-必备单词总表#^w624|shard]] · [[97-必备单词总表#^w630|significant]] · [[97-必备单词总表#^w632|simple]] · [[97-必备单词总表#^w651|split]] · [[97-必备单词总表#^w658|storage]]
> [[97-必备单词总表#^w662|strategy]] · [[97-必备单词总表#^w686|task]] · [[97-必备单词总表#^w760|worker]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

## 2. MapReduce 是什么

> [!note] 对应 PPT：P4、P5、P7、P8

### 2.1 定义（P4、P5）⭐⭐⭐

#### ① 原文 · 翻译 · 讲解

> MapReduce is a framework for processing and managing large-scale datasets in a distributed cluster.

中文：MapReduce 是在分布式集群中处理和管理大规模数据集的框架。

- 应用：generating search indexes（生成搜索索引）、document clustering（文档聚类）、access log analysis（访问日志分析）、various data analytics
- Within Hadoop framework initially used to retrieve data stored in **HDFS**
- Now also adopted in cloud and some distributed database (e.g. MongoDB)
- **Batch Processing!** — 注意：MapReduce 是**批处理**！

> [!important] 老师考前提醒（语音稿原话）
> "That video will be asked during your final exam. You will be asked questions to show that you understand my videos, to show your mastery of my videos."
> 老师明确说：MapReduce 相关的**视频内容会在期末考**，要求理解原理，不只是背名词。

> [!note] 一个更准确的定位
> "MapReduce is an abstraction for distributed algorithms." — MapReduce 是对分布式算法的一种**抽象**（你只写 Map 和 Reduce 两个函数，框架帮你搞定分发、通信、容错）。

**特点（P5）：**

- Simple **data-parallel** programming model designed for **scalability and fault-tolerance** — 简单的数据并行编程模型，为可扩展性和容错而设计
- Pioneered by Google — Google 首创：Processes **20 petabytes** of data per day
- Popularized by open-source Hadoop project — 开源 Hadoop 推广：Used at Yahoo!, Facebook, Amazon

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **Google 首创、Hadoop 推广**，别记反。
> - **scalability + fault-tolerance 两大特性**别漏；每天 20 PB 别记成 24 PB（那是动机页）。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：MapReduce 是在分布式集群里处理海量数据的框架，简单、可扩展、能容错，由 Google 首创、Hadoop 推广，每天能处理 20 PB。
> **生活类比**：它像一条标准化的加工流水线——不管你有多大一批货，按 Map（拆分加工）→Reduce（汇总）的固定流程走，坏一台机器也不影响。
> **为什么重要**：定义必背，Google 首创、Hadoop 推广、 scalability + fault-tolerance 是关键词。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w003|abstraction]] · [[97-必备单词总表#^w024|algorithm]] · [[97-必备单词总表#^w036|apply]] · [[97-必备单词总表#^w061|basic]] · [[97-必备单词总表#^w065|batch processing]] · [[97-必备单词总表#^w079|build]]
> [[97-必备单词总表#^w083|capable]] · [[97-必备单词总表#^w113|compatible]] · [[97-必备单词总表#^w119|component]] · [[97-必备单词总表#^w121|computational model]] · [[97-必备单词总表#^w124|concept]] · [[97-必备单词总表#^w139|construct]]
> [[97-必备单词总表#^w179|data manipulation]] · [[97-必备单词总表#^w182|data-parallel]] · [[97-必备单词总表#^w185|data set]] · [[97-必备单词总表#^w195|define]] · [[97-必备单词总表#^w206|design]] · [[97-必备单词总表#^w208|develop]]
> [[97-必备单词总表#^w217|distributed cluster]] · [[97-必备单词总表#^w267|exist]] · [[97-必备单词总表#^w281|feature]] · [[97-必备单词总表#^w299|framework]] · [[97-必备单词总表#^w337|implement]] · [[97-必备单词总表#^w364|instance]]
> [[97-必备单词总表#^w365|integrate]] · [[97-必备单词总表#^w378|introduce]] · [[97-必备单词总表#^w411|manage]] · [[97-必备单词总表#^w415|MapReduce]] · [[97-必备单词总表#^w431|model]] · [[97-必备单词总表#^w458|operate]]
> [[97-必备单词总表#^w503|platform]] · [[97-必备单词总表#^w519|process]] · [[97-必备单词总表#^w526|provide]] · [[97-必备单词总表#^w607|scheme]] · [[97-必备单词总表#^w676|support]] · [[97-必备单词总表#^w683|system]]
> [[97-必备单词总表#^w687|technique]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 2.2 用途（P7、P8）

#### ① 原文 · 翻译 · 讲解

| 公司/领域 | 用途 |
|---|---|
| Google | Index construction for Google Search（搜索索引构建）、Article clustering for Google News（新闻聚类）、Statistical machine translation（统计机器翻译） |
| Yahoo! | "Web map" powering Yahoo! Search（网络地图）、Spam detection for Yahoo! Mail（垃圾邮件检测） |
| Facebook | Data mining（数据挖掘）、Ad optimization（广告优化）、Spam detection |
| Research | Astronomical image analysis（天文图像分析）、Bioinformatics（生物信息学）、Analyzing Wikipedia conflicts（维基百科冲突分析）、Natural language processing（自然语言处理）、Particle physics（粒子物理）、Ocean climate simulation（海洋气候模拟） |

---

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **公司别对调**：Google 做搜索索引/新闻聚类；Yahoo 做网页地图/垃圾邮件。
> - **天文图像/生物信息/NLP 是研究界用途**，别答成 Google 的。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：MapReduce 用途很广——Google 用来做搜索索引、新闻聚类、机器翻译；Yahoo 用来做网页地图、垃圾邮件检测；研究界用来做天文图像、生物信息、自然语言处理。
> **生活类比**：同一套「拆分-汇总」的思路，能用来数词频、建索引、聚类文章——只要任务能拆成「先各算各的，再合起来」。
> **为什么重要**：用途举例是选择题素材，理解「什么任务适合 MapReduce」。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w004|access]] · [[97-必备单词总表#^w006|access log analysis]] · [[97-必备单词总表#^w018|ad optimization]] · [[97-必备单词总表#^w032|analyze]] · [[97-必备单词总表#^w072|bioinformatics]] · [[97-必备单词总表#^w086|capture]]
> [[97-必备单词总表#^w180|data mining]] · [[97-必备单词总表#^w222|document clustering]] · [[97-必备单词总表#^w223|domain]] · [[97-必备单词总表#^w275|external]] · [[97-必备单词总表#^w404|log]] · [[97-必备单词总表#^w443|natural language processing]]
> [[97-必备单词总表#^w453|offer]] · [[97-必备单词总表#^w484|particle physics]] · [[97-必备单词总表#^w489|pattern]] · [[97-必备单词总表#^w510|predict]] · [[97-必备单词总表#^w533|query]] · [[97-必备单词总表#^w552|real-world]]
> [[97-必备单词总表#^w587|reveal]] · [[97-必备单词总表#^w611|search index]] · [[97-必备单词总表#^w645|source]] · [[97-必备单词总表#^w646|spam detection]] · [[97-必备单词总表#^w656|statistical machine translation]] · [[97-必备单词总表#^w732|utilize]]
> [[97-必备单词总表#^w739|various]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

## 3. 核心流程（必考）

> [!note] 对应 PPT：P11-P13、P15

### 3.1 五个步骤（P13）⭐⭐⭐

#### ① 原文 · 翻译 · 讲解

> [!important] MapReduce 典型问题的五步流程
> 1. **Read a lot of data** — 读大量数据
> 2. **Map**: extract something you care about from each record — 从每条记录中提取你关心的东西
> 3. **Shuffle and Sort** — 洗牌和排序
> 4. **Reduce**: aggregate, summarize, filter, or transform — 聚合、总结、过滤或转换
> 5. **Write the results** — 写结果

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **五步别漏 Shuffle**：读数据→Map→Shuffle&Sort→Reduce→写结果。
> - **Map 提取关心的东西，Reduce 聚合汇总**，别对调。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：MapReduce 五步走——读大量数据 → Map（从每条记录提取关心的东西）→ Shuffle & Sort（按 key 分组排序）→ Reduce（聚合汇总）→ 写结果。
> **生活类比**：统计一堆书里每个词出现几次——先分给多人各读各的（Map），把相同的词归堆（Shuffle），再数每堆有多少（Reduce），最后记下来。
> **为什么重要**：五步流程是必考核心，尤其 Map 和 Reduce 各干什么必须清楚。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w116|complete]] · [[97-必备单词总表#^w266|execute]] · [[97-必备单词总表#^w287|final]] · [[97-必备单词总表#^w297|follow]] · [[97-必备单词总表#^w310|group]] · [[97-必备单词总表#^w340|include]]
> [[97-必备单词总表#^w370|intermediate]] · [[97-必备单词总表#^w372|intermediate key/value]] · [[97-必备单词总表#^w380|involve]] · [[97-必备单词总表#^w384|iteration]] · [[97-必备单词总表#^w429|method]] · [[97-必备单词总表#^w462|order]]
> [[97-必备单词总表#^w499|phase]] · [[97-必备单词总表#^w502|pipeline]] · [[97-必备单词总表#^w512|prepare]] · [[97-必备单词总表#^w518|procedure]] · [[97-必备单词总表#^w580|result]] · [[97-必备单词总表#^w620|sequence]]
> [[97-必备单词总表#^w628|shuffle]] · [[97-必备单词总表#^w628|Shuffle]] · [[97-必备单词总表#^w644|Sort]] · [[97-必备单词总表#^w644|sort]] · [[97-必备单词总表#^w654|stage]] · [[97-必备单词总表#^w657|step]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 3.2 抽象图（P11、P12）

#### ① 原文 · 翻译 · 讲解

```
Distributed Data Storage（分布式数据存储）
        ↓
   Map（映射，多个 map 任务并行）
        ↓
   (Shuffle)（洗牌）
        ↓
  Reduce（归约，多个 reduce 任务）
```

> [!tip] 记忆口诀
> **读 → Map（拆）→ Shuffle（分组）→ Reduce（合）→ 写**。「分而治之，再合并」。

> [!example] 课堂比喻：做三明治（旧笔记整理，帮你理解）
> 老师用做三明治讲 MapReduce：
> - 原料：一整块奶酪（cheese）、生菜（lettuce）、番茄（tomato）、椰子（coconut）、意大利腊肠（salami）、面包片（roti/bread）。
> - **Map** = 把原料切配成组件：奶酪切片、生菜番茄切碎 → slices of cheese, cut-up lettuce, cut-up tomato。
> - **Reduce** = 把组件组装起来 → 变成美味三明治（delicious sandwich）。
>
> 英文原句："From these elements we then will map it to slices of cheese, cut-up lettuce, cut-up tomato... Once you have mapped it to the components, then we will reduce it, and then it will become this delicious sandwich."
>
> ⚠️ 这只是帮小白理解「拆 → 整理 → 合」的比喻，**不是 MapReduce 的正式定义**。


---

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **抽象是存储→Map→Shuffle→Reduce**，别把 Shuffle 漏掉。
> - **这是流程图帮建整体印象**，别当成新知识点。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：MapReduce 的抽象就三个动作：分布式存储 → Map（多个 map 任务并行）→ Shuffle（洗牌分组）→ Reduce（归约）。
> **生活类比**：像工厂流水线——原料仓（存储）→ 多个工位同时加工（Map）→ 按型号分拣（Shuffle）→ 打包成品（Reduce）。
> **为什么重要**：这张抽象图帮你建立整体印象，考试画流程图就按这个来。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w002|abstract]] · [[97-必备单词总表#^w112|compare]] · [[97-必备单词总表#^w200|demonstrate]] · [[97-必备单词总表#^w210|difference]] · [[97-必备单词总表#^w270|explain]] · [[97-必备单词总表#^w338|imply]]
> [[97-必备单词总表#^w346|indicate]] · [[97-必备单词总表#^w475|overview]] · [[97-必备单词总表#^w513|present]] · [[97-必备单词总表#^w668|structure]] · [[97-必备单词总表#^w746|view]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

## 4. 数据模型：key-value 对

> [!note] 对应 PPT：P14

**MapReduce's Data Model（P14）：**

- **Files!** — 数据就是文件
- A File is a bag of **(key, value) pairs** — 文件是一袋（key, value）对
  - A bag is a **multiset** — bag 是多重集（允许重复）
- A map-reduce program：
  - Input: a bag of (inputkey, value) pairs — 输入：一袋 (输入键, 值) 对
  - Output: a bag of (outputkey, value) pairs — 输出：一袋 (输出键, 值) 对

> [!tip] 小白理解
> (key, value) 就是「标签 + 内容」。比如 (单词, 1) 表示「这个词出现了一次」。MapReduce 就是把一堆这样的键值对变来变去。

**三组记号（旧笔记整理，考试别混淆）：**

```
输入 (K1, V1) → Map → 中间 (K2, V2) → Shuffle 按 K2 分组 → Reduce → 输出 (K3, V3)
```

- **Key（键）**：用来标识、分类、分组的字段。
- **Value（值）**：跟这个键关联的具体数据。
- **Bag = multiset（多重集）**：允许相同元素重复，不等于只保留唯一值的 set。
- 英文原句："A Map program has an input which is a bag of input key-value pairs, and its output is a bag of output key-value pairs."（Map 程序输入一袋键值对，输出也是一袋键值对。）
- 不同教材下标写法可能不同，重点是分清**输入 / 中间 / 输出**三个阶段的键值对。
> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w050|attribute]] · [[97-必备单词总表#^w057|bag]] · [[97-必备单词总表#^w141|contain]] · [[97-必备单词总表#^w153|correspond]] · [[97-必备单词总表#^w202|denote]] · [[97-必备单词总表#^w226|duplicate]]
> [[97-必备单词总表#^w237|element]] · [[97-必备单词总表#^w248|entity]] · [[97-必备单词总表#^w273|express]] · [[97-必备单词总表#^w284|field]] · [[97-必备单词总表#^w298|format]] · [[97-必备单词总表#^w360|input key]]
> [[97-必备单词总表#^w374|interpret]] · [[97-必备单词总表#^w387|key]] · [[97-必备单词总表#^w389|key-value pair]] · [[97-必备单词总表#^w439|multiset]] · [[97-必备单词总表#^w440|multiset / bag]] · [[97-必备单词总表#^w470|output key]]
> [[97-必备单词总表#^w571|represent]] · [[97-必备单词总表#^w724|unique]] · [[97-必备单词总表#^w736|value]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

---

## 5. Map 阶段

> [!note] 对应 PPT：P16、P17

**The Map Step（P17）：**

> Map: (input shard) → intermediate (key/value pairs)
> Map：输入分片 → 中间 (键/值) 对

- Automatically partition input data into **M shards** — 自动把输入数据分成 M 个分片（M = Map 输入分片数量）
- 每个 **Map worker** 读取一个 input shard，执行用户定义的 map function — 所以不同分片可由不同 worker **并行**处理
- Discard unnecessary data and generate (key, value) sets — 丢弃不需要的数据，生成 (键, 值) 集合
- Map 的输出**不是最终结果**，是交给 Shuffle 继续整理的中间结果
- Framework groups together all intermediate values with the **same intermediate key** & pass them to the Reduce function — 框架把相同中间键的所有值分组，传给 Reduce 函数

> [!example] 直观理解
> Map 就是「看到一条记录，吐出一个或多个 (标签, 值)」。比如统计词频时，看到单词 "Bear" 就吐出 ("Bear", 1)。

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w081|call]] · [[97-必备单词总表#^w103|collect]] · [[97-必备单词总表#^w105|command]] · [[97-必备单词总表#^w107|commit]] · [[97-必备单词总表#^w122|compute]] · [[97-必备单词总表#^w150|convert]]
> [[97-必备单词总表#^w161|create]] · [[97-必备单词总表#^w190|decide]] · [[97-必备单词总表#^w192|declare]] · [[97-必备单词总表#^w241|emit]] · [[97-必备单词总表#^w286|filter]] · [[97-必备单词总表#^w301|function]]
> [[97-必备单词总表#^w302|generate]] · [[97-必备单词总表#^w359|input]] · [[97-必备单词总表#^w361|input shard]] · [[97-必备单词总表#^w391|label]] · [[97-必备单词总表#^w413|map]] · [[97-必备单词总表#^w413|Map]]
> [[97-必备单词总表#^w414|map function]] · [[97-必备单词总表#^w469|output]] · [[97-必备单词总表#^w481|parameter]] · [[97-必备单词总表#^w523|produce]] · [[97-必备单词总表#^w555|record]] · [[97-必备单词总表#^w595|rule]]
> [[97-必备单词总表#^w614|select]] · [[97-必备单词总表#^w670|submit]] · [[97-必备单词总表#^w712|transform]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

---

## 6. Reduce 阶段

> [!note] 对应 PPT：P18、P19、P27-P29

**The Reduce Step：**

- Reduce 接收相同 key 的一组 value，进行聚合
- 在共同好友例子里：Reduce function **intersect the list of values**（对值列表求交集）并输出相同的 key

> [!example] 直观理解
> Reduce 就是「把所有相同标签的东西收拢起来算总数」。比如收到 ("Bear", [1,1])，数一下有几个 1，输出 ("Bear", 2)。

> [!important] Reduce 的分区机制（旧笔记整理，必考）⭐⭐⭐
> - **Reduce 输入**：一个 key + 一组 values（"the input is a key and a set of values"）。
> - Reduce function 把这些 values 合并成更小的集合（"merge these values together to form a smaller set of values"）。
> - **Reduce workers 的分配方式**：把 intermediate key space 切成 **R 个部分**（"partitioning the intermediate key space into R pieces"）。
> - **分区函数例子**：`hash(key) mod R` — 用户要指定 **R 的数量** 和 **partitioning function（分区函数）**。
>
> **M 和 R 千万别混**（旧笔记特别提醒）：
> - **M** = Map 输入分片数量（1. 输入切几块）
> - **R** = Reduce 输出分区数量（3. 输出切成几份交个 reducer）

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w022|aggregate]] · [[97-必备单词总表#^w104|combine]] · [[97-必备单词总表#^w147|control]] · [[97-必备单词总表#^w204|derive]] · [[97-必备单词总表#^w238|eliminate]] · [[97-必备单词总表#^w388|key space]]
> [[97-必备单词总表#^w423|merge]] · [[97-必备单词总表#^w452|obtain]] · [[97-必备单词总表#^w487|partitioning function]] · [[97-必备单词总表#^w515|preserve]] · [[97-必备单词总表#^w557|reduce]] · [[97-必备单词总表#^w557|Reduce]]
> [[97-必备单词总表#^w558|reduce function]] · [[97-必备单词总表#^w674|summarize]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

---

## 7. 经典案例一：共同好友

> [!note] 对应 PPT：P21-P29

### 7.1 问题背景（P21、P22）

#### ① 原文 · 翻译 · 讲解

**Facebook Friends Finder：**

- FB has a list of friends — friends are **bi-directional**（好友是双向的：我是你好友，你就是我好友）
- They have lots of disk space and serve hundreds of millions of requests everyday — 磁盘空间大、每天数亿请求
- They've decided to **pre-compute calculations** when they can to reduce processing time — 预先计算以减少处理时间
- One common request: "You and Joe have **230 friends in common**" — 「你和 Joe 有 230 个共同好友」
- This list doesn't change frequently so it'd be wasteful to recalculate it every time — 这个列表不常变，每次重算很浪费

**Problem statement（P22）：**

> Use mapreduce so that we can calculate everyone's common friends **once a day** and store those results. Later on it's just a quick lookup. We've got lots of disk, it's cheap.

中文：用 MapReduce 每天算一次所有人的共同好友并存起来，之后只需快速查找。磁盘便宜，随便用。

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **好友关系是双向的(bi-directional)**，别答成单向。
> - **预计算共同好友存起来换快速查询**，别答成"每次现场算"。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：Facebook 要找「共同好友」。好友关系是双向的（我是你好友你就是我好友），FB 磁盘多、每天数亿请求，所以决定每天用 MapReduce 预计算一次共同好友存起来，之后查就很快。
> **生活类比**：与其每次你来问「我俩有啥共同好友」都现场算（慢），不如每天晚上把所有人的共同好友提前算好存着，你要看直接查表（快）。
> **为什么重要**：理解「预计算换取快速查询」的思想，这是 MapReduce 应用的经典案例。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w088|causal]] · [[97-必备单词总表#^w091|certain]] · [[97-必备单词总表#^w111|common friends]] · [[97-必备单词总表#^w129|condition]] · [[97-必备单词总表#^w166|current]] · [[97-必备单词总表#^w207|determine]]
> [[97-必备单词总表#^w333|identify]] · [[97-必备单词总表#^w347|individual]] · [[97-必备单词总表#^w367|interact]] · [[97-必备单词总表#^w377|interval]] · [[97-必备单词总表#^w399|list of friends]] · [[97-必备单词总表#^w410|maintain]]
> [[97-必备单词总表#^w437|multiple]] · [[97-必备单词总表#^w516|prioritize]] · [[97-必备单词总表#^w524|profile]] · [[97-必备单词总表#^w540|range]] · [[97-必备单词总表#^w554|recognize]] · [[97-必备单词总表#^w563|relation]]
> [[97-必备单词总表#^w586|reuse]] · [[97-必备单词总表#^w631|similar]] · [[97-必备单词总表#^w727|update]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 7.2 Mapper Stage（P23-P26）

#### ① 原文 · 翻译 · 讲解

假设好友存储为 **Person → [List of Friend]**：

```
A → B C D
B → A C D E
C → A B D E
D → A B C E
E → B C D
```

- Each line — argument to mapper — 每行是 mapper 的一个参数
- Mapper output is **key-value pair** — 输出键值对
- **Key** — a friend along with the person — 一个人和他的一个好友组成 **pair（好友对）**，字母按顺序排列（the letters are sorted）
- **Value** — **该 mapper 所代表用户的完整好友列表**（the mapper's whole friend list），不是这两个人的名字

> [!warning] 最容易搞混的一点（旧笔记课堂答疑）
> Key 是「正在比较的两个人」，Value 不是这两个人的名字，而是**当前 mapper 用户的好友列表**。
> 例如 A 的好友是 B、C、D，A 产生 (A,B)、(A,C)、(A,D) 三个 key，但三个 value **都是** A 的好友列表 [B,C,D]。

**Mapper 输出示例：**

```
For map(A → B C D):
  (A B) → B C D
  (A C) → B C D
  (A D) → B C D

For map(B → A C D E):
  (A B) → A C D E
  (B C) → A C D E
  (B D) → A C D E
  (B E) → A C D E
```

- Keys are sorted — key 会被排序

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **key 是"好友对"，value 是"该人的好友列表"**，别对调。
> - **(A,B)→BCD 这种配对别写反方向**。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：Map 阶段把「每个人→好友列表」拆成「每一对好友→该人的好友列表」。比如 A→BCD，就拆成 (A,B)→BCD、(A,C)→BCD、(A,D)→BCD。
> **生活类比**：每人交出自己的通讯录，然后拆成「我和每一个朋友」的配对卡片，每张卡片写着「我从这人的视角看到的其他朋友」。
> **为什么重要**：这是共同好友案例的关键一步，理解「生成配对 key」是解开整个案例的钥匙。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w069|bi-directional]] · [[97-必备单词总表#^w509|precompute]] · [[97-必备单词总表#^w509|pre-compute]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 7.3 Reducer Stage（P27-P29）

#### ① 原文 · 翻译 · 讲解

**分组（P27）：** 发往 reducer 前，按 key 分组：

```
(A B) → (A C D E) (B C D)
(A C) → (A B D E) (B C D)
(A D) → (A B C E) (B C D)
...
```

> [!question] 为什么每个 key 最后有**两个**列表？（旧笔记课堂答疑）
> 因为好友关系是**双向的（bi-directional）**：比如 (A,B)，A 的 mapper 产生一次 (A,B)，B 的 mapper 也产生一次 (A,B)。Shuffle 把这两条记录合并到同一个 key 下。五个人理论上有 10 种两两组合，但 **A 和 E 不是好友**，所以本例实际只有 **9 个好友对**，不会生成 (A,E)。

**Reduce 求交集（P28）：**

> Each line will passed as an argument to a reducer. Reduce function **intersect the list of values** and output the same key.

注意：求交集时**不把这两个人自己算作共同好友**。

例如：reduce ((A B) → (A C D E) (B C D)) 输出 **(A B) : (C D)**，意思是 A 和 B 的共同好友是 C 和 D。

**最终结果（P29）：**

```
(A B) → (C D)
(A C) → (B D)
(A D) → (B C)
(B C) → (A D E)
(B D) → (A C E)
(B E) → (C D)
(C D) → (A B E)
(C E) → (B D)
(D E) → (B C)
```

> [!example] 应用（P29）
> When D visit B's profile we can quickly look up (B D) and see they have **3 friends in common**, (A C E).

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **Reduce 对两个列表求"交集"(intersect)**，别答成"并集"。
> - **同一 key 会收到两个列表**（各自的好友列表），别答成"一个"。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：Reduce 前先按 key 分组——同一个好友对会收到两个列表（各自的好友列表），Reduce 对这两个列表求交集，得到的就是共同好友。
> **生活类比**：把 (A,B) 这个配对收到的两张好友名单叠在一起，重复的那些名字就是 A 和 B 共同认识的人——这就是交集。
> **为什么重要**：求交集（intersect）是这题的答案，考试问「怎么算共同好友」就答这个。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w375|intersect]] · [[97-必备单词总表#^w376|intersection]] · [[97-必备单词总表#^w534|quick lookup]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 课堂活动答疑（旧笔记整理，最容易卡住）

#### ① 原文 · 翻译 · 讲解

**Shuffle 后每个 key 收集到的两个好友列表：**

| 好友对 Key | 收集到的两个好友列表 |
|---|---|
| (A,B) | [A,C,D,E]、[B,C,D] |
| (A,C) | [A,B,D,E]、[B,C,D] |
| (A,D) | [A,B,C,E]、[B,C,D] |
| (B,C) | [A,B,D,E]、[A,C,D,E] |
| (B,D) | [A,B,C,E]、[A,C,D,E] |
| (B,E) | [A,C,D,E]、[B,C,D] |
| (C,D) | [A,B,C,E]、[A,B,D,E] |
| (C,E) | [A,B,D,E]、[B,C,D] |
| (D,E) | [A,B,C,E]、[B,C,D] |

- **为什么没有 (A,E)？** A 的好友列表没有 E，E 的好友列表也没有 A；他们不是好友，不会生成这个 key。
- **为什么同一 key 出现两次？** 好友关系双向，pair 中两个人各自的 mapper 都会生成同一个规范化 key。
- **为什么 value 会变？** 同一 key 的两个 value 分别来自 pair 中两个人各自的完整好友列表。
- **并行体现在哪？** 每个用户由一个 mapper 处理，可并行；之后 Shuffle 按 key 汇总，Reduce 求交集。

---

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **最容易卡的是"Shuffle 后每个 key 收到两个列表"**，别跳过这步。
> - **交集是"两个列表都有的名字"**，别答成"任一个列表里的"。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：这里把 Shuffle 后每个 key 收到的两个列表列清楚，让你看清「交集」到底怎么算出来的——最容易卡住的就是这步。
> **生活类比**：像对答案——把两张名单摆一起，一个个比对，重叠的圈出来，剩下的就是共同好友。
> **为什么重要**：这是旧笔记里你最容易卡住的地方，务必对着表格走一遍。

#### ④ 本节单词

> [!tip] 🔤 本节词汇
> 本节无独立词汇框，相关词见 [[04-分布式与MapReduce#10. 本章必备单词表|本章单词表]]。

## 8. 经典案例二：WordCount

> [!note] 对应 PPT：P30-P35

### 8.1 问题（P30）

#### ① 原文 · 翻译 · 讲解

- Input: Large number of document — 大量文档
- Example: Dear, Bear, River, Car, Car, River, Deer, Car and Bear
- Task: **Compute word count across all the document** — 统计所有文档中的词频

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **WordCount=统计每个词出现几次**，别答成"统计文档数"。
> - **是 MapReduce 的 Hello World**，别当成复杂应用。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：WordCount（词频统计）= 统计一堆文档里每个词出现几次。输入是一堆文档（Dear, Bear, River, Car, Car...），输出是每个词的数量。
> **生活类比**：像统计一箱子报纸里「苹果」这个词出现了多少次——最经典的 MapReduce 入门题。
> **为什么重要**：WordCount 是 MapReduce 的 Hello World，必考，必须能讲清全流程。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w007|account]] · [[97-必备单词总表#^w047|assume]] · [[97-必备单词总表#^w263|exact]] · [[97-必备单词总表#^w597|sample]] · [[97-必备单词总表#^w605|scenario]] · [[97-必备单词总表#^w759|WordCount]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 8.2 步骤（P30、P31）⭐⭐⭐

#### ① 原文 · 翻译 · 讲解

**Step 1 — 切分（P30）：**

- First, we divide the input into three splits — 把输入分成三份，分发给所有 map 节点

**Step 2 — Map（P30）：**

- Then, we **tokenize** the words in each of the mappers and give a hardcoded value (**1**) to each of the tokens — 分词，给每个词赋值 1
- The rationale for giving value 1: every word, in itself, will occur once — 因为每个词本身出现一次
- a list of key-value pair is created where key is the individual words and value is one — 生成 (单词, 1) 键值对
- For the first line (Dear Bear River) we have 3 key-value pairs: Dear,1; Bear,1; River,1

**Step 3 — Partition / Shuffle / Sort（P31）：**

- After the mapper phase, a **partition** process takes place where **sorting and shuffling** happen so that all the tuples with the same key are sent to the corresponding reducer — 排序和洗牌，相同 key 的元组送到同一个 reducer
- after sorting and shuffling, each reducer will have a unique key and a list of values: Bear [1,1]; Car [1,1,1]
- Shuffle 的例子（旧笔记）：(Car,1)、(Car,1)、(Car,1) → Shuffle 后变成 **(Car, [1,1,1])**；Shuffle 的重点是按 key 重新组织数据，**不做最终计算**

**Step 4 — Reduce（P31）：**

- each Reducer **counts the values** in that list — reducer 数列表里有多少个 1
- reducer gets [1,1] for key Bear → counts the number of ones → final output **Bear, 2**

**Step 5 — Write（P31）：**

- Finally, all the output key/value pairs are then collected and written in the output file — 所有输出写入文件

> [!tip] 记忆口诀
> 分词打 1 → 洗牌分组 → 数 1 求和 → 写出结果。

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **Map 输出 (word,1)，Reduce 求和**，别对调。
> - **Shuffle 把相同词聚到一起**，别漏这步。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：WordCount 分三步——先切分输入成几份；Map 阶段每份把词变成 (词,1)；Shuffle 排序把相同的词聚到一起；Reduce 把每个词的 1 加起来得总数。
> **生活类比**：多人分头数词，每看到一个词就记「这个词 1 次」；然后把所有人的纸条按词归类；最后每堆数一数总共几个 1，就是词频。
> **为什么重要**：必考全流程，Map 输出 (word,1)、Reduce 求和是核心。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w046|assign]] · [[97-必备单词总表#^w080|calculate]] · [[97-必备单词总表#^w482|parse]] · [[97-必备单词总表#^w544|read]] · [[97-必备单词总表#^w699|token]] · [[97-必备单词总表#^w700|tokenize]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

### 8.3 局限与实践（P33-P35）

#### ① 原文 · 翻译 · 讲解

P33-P35 标题为 "All is not perfect" 和 "In practice"，但课件这几页**没有文字内容**（只有图表占位），无法提取具体知识点。考试中若涉及，按 MapReduce 的常见局限理解：**不适合迭代计算、不适合低延迟实时查询、中间结果写磁盘导致慢**。

---

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **不适合迭代计算、不适合低延迟实时**，别答成"万能"。
> - **中间结果写磁盘所以慢**，别答成"内存快"。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：MapReduce 不是万能的——它不适合迭代计算、不适合低延迟实时查询，中间结果写磁盘所以慢。
> **生活类比**：它像批量货运——一次运很多很划算，但你让它「立刻送一个小包裹」（实时查询）或「反复来回改」（迭代）就很 inefficient。
> **为什么重要**：理解局限才能知道什么时候不该用 MapReduce，是分析题考点。

#### ④ 本节单词

> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[97-必备单词总表#^w015|adapt]] · [[97-必备单词总表#^w038|appropriate]] · [[97-必备单词总表#^w040|arbitrary]] · [[97-必备单词总表#^w049|attempt]] · [[97-必备单词总表#^w055|avoid]] · [[97-必备单词总表#^w106|comment]]
> [[97-必备单词总表#^w115|compile]] · [[97-必备单词总表#^w130|configure]] · [[97-必备单词总表#^w142|context]] · [[97-必备单词总表#^w144|continue]] · [[97-必备单词总表#^w244|encounter]] · [[97-必备单词总表#^w253|evaluate]]
> [[97-必备单词总表#^w261|evidence]] · [[97-必备单词总表#^w269|experience]] · [[97-必备单词总表#^w315|hardcoded value]] · [[97-必备单词总表#^w334|ignore]] · [[97-必备单词总表#^w339|improve]] · [[97-必备单词总表#^w348|inefficient]]
> [[97-必备单词总表#^w383|issue]] · [[97-必备单词总表#^w397|linear]] · [[97-必备单词总表#^w419|materialize]] · [[97-必备单词总表#^w420|measure]] · [[97-必备单词总表#^w433|modify]] · [[97-必备单词总表#^w460|optimize]]
> [[97-必备单词总表#^w473|overhead]] · [[97-必备单词总表#^w491|performance]] · [[97-必备单词总表#^w542|rationale]] · [[97-必备单词总表#^w647|specific]] · [[97-必备单词总表#^w692|throughput]] · [[97-必备单词总表#^w733|valid]]
> [[97-必备单词总表#^w743|verify]] · [[97-必备单词总表#^w744|version]]
> 📖 [[04-分布式与MapReduce#10. 本章必备单词表|回到本章单词表]]

## 9. 考试怎么考

> [!question] Q1（流程题）
> **List the five steps of a typical MapReduce program.**
> 答案：Read a lot of data → Map (extract key/value) → Shuffle and Sort → Reduce (aggregate) → Write the results.

> [!question] Q2（概念题）
> **What is the data model of MapReduce?**
> 思路：Files! A file is a bag (multiset) of (key, value) pairs. Input and output are both bags of (key, value) pairs.

> [!question] Q3（理解题）
> **Explain "bring computation close to the data" and why it matters.**
> 思路：网络传输数据耗时；把计算搬到数据所在节点，避免大量数据拷贝；配合多副本存储保证可靠性。

> [!question] Q4（应用题）
> **In WordCount, why does the mapper assign value 1 to each word?**
> 答案：因为每个词自身出现一次，所以赋值 1；reducer 只需统计该 key 对应的 1 的个数即可得到词频。

> [!question] Q5（对比题）
> **Is MapReduce batch or stream processing? Justify.**
> 答案：Batch processing。课件 P4 明确写 "Batch Processing!"，它处理全量数据、不追求低延迟。

> [!question] Q6（案例题）
> **How does Facebook find common friends with MapReduce?**
> 思路：Mapper 把每个人+好友组成 key，值为好友列表；Shuffle 按 key 分组；Reducer 对两个列表求交集，输出共同好友。每天预计算一次存起来，访问时快速查找。

### 考点速查表（旧笔记整理，考前对着过一遍）

#### ① 原文 · 翻译 · 讲解

| 考点 | 需要掌握的答案 |
|---|---|
| MapReduce 定义 | Google 提出的分布式计算/数据处理模型，在集群中处理大规模数据 |
| 设计目标 | Scalability（可扩展性）与 Fault Tolerance（容错性） |
| Data locality | 把计算放到数据附近，减少网络传输 |
| Replication | 保存多个数据副本，提高可靠性 |
| 四个主要阶段 | Distributed Data Storage → Map → Shuffle → Reduce（→ Output） |
| Map 输入/输出 | 输入分片（input shard）；输出 intermediate key-value pairs |
| Shuffle 的作用 | 按相同 intermediate key 分组并收集 values，**千万别漏写** |
| Reduce 输入/输出 | 输入 key + set/list of values；输出处理后的 key-value pairs |
| M 与 R | M 是 Map 输入分片数；R 是 Reduce 分区数 |
| 分区函数例子 | `hash(key) mod R` |
| 共同好友案例 | Map 生成好友对和原用户好友列表；Shuffle 按好友对聚合；Reduce 求两个列表交集 |
| Word Count | Map 输出 (word,1)，Shuffle 分组，Reduce 求和 |

> [!success] 一段可用于考试的英文概括（旧笔记原句，建议背下来）
> MapReduce is a distributed programming model designed to process large datasets in a cluster. The input data is divided into shards and processed by Map workers. The Map function generates intermediate key-value pairs. During the Shuffle phase, values with the same key are grouped together and sent to Reduce workers. The Reduce function processes or combines these values to produce the final output. MapReduce improves scalability and fault tolerance. It also uses data locality to reduce network data transfer and replication to improve reliability.

> [!warning] 答题建议
> 解释流程时**不要只写 Map、Reduce**，一定要写出中间的 **Shuffle**：它负责把相同 key 的 values 聚合后交给 Reduce。这是老师强调的得分点。

---

#### ② 易混点

> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **这是汇总表不是新知识点**，别逐字背当成新内容。
> - **考前对着过一遍即可**，别在这里钻牛角尖。

#### ③ 费曼讲解

> [!tip] 🧠 费曼讲透（小白版）
> **大白话**：这张表把本章所有考点的标准答案浓缩到一起，考前对着过一遍就能快速回忆。
> **生活类比**：像考试前的「小抄」——不用重新看整章，扫一眼表就能把定义、目标、核心思想全过一遍。
> **为什么重要**：考前 10 分钟看这张表，性价比最高。

#### ④ 本节单词

> [!tip] 🔤 本节词汇
> 本节无独立词汇框，相关词见 [[04-分布式与MapReduce#10. 本章必备单词表|本章单词表]]。

## 10. 本章必备单词表

> [!tip] 已按 A→Z 排序。点「出现位置」跳到正文对应知识点。

| English | 中文 | 记忆提示（小白版） | 出现位置（点击跳转） |
|---|---|---|---|
| [[97-必备单词总表#^w002\|abstract ⭐]] | 抽象的/摘要 | abstract 抽象 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w003\|abstraction]] | 抽象 | abstract 抽象 → 框架帮你搞定细节 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w004\|access ⭐]] | 访问 | access 进入 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w006\|access log analysis]] | 访问日志分析 | access + log | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w007\|account]] | 账户/考虑 | account 账户 | [[#8.1 问题（P30）\|WordCount问题]] |
| [[97-必备单词总表#^w013\|acquire]] | 获取 | acquire 获得 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w015\|adapt]] | 适应 | adapt 调整 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w018\|ad optimization]] | 广告优化 | ad 广告 + optimization | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w019\|advantage ⭐]] | 优势 | advantage 优点 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w022\|aggregate ⭐]] | 聚合 | 汇总 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w024\|algorithm ⭐]] | 算法 | algorithm 算法 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w027\|allocate]] | 分配 | allocate 分派 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w032\|analyze ⭐]] | 分析 | analyze 分析 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w036\|apply]] | 应用 | apply 应用 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w037\|approach ⭐]] | 方法 | approach 靠近 → 方法 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w038\|appropriate]] | 合适的 | appropriate 恰当 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w040\|arbitrary]] | 任意的 | arbitrary 随意 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w046\|assign ⭐]] | 分配 | assign 指派 | [[#8.2 步骤（P30、P31）⭐⭐⭐\|WordCount步骤]] |
| [[97-必备单词总表#^w047\|assume]] | 假设 | assume 假定 | [[#8.1 问题（P30）\|WordCount问题]] |
| [[97-必备单词总表#^w049\|attempt]] | 尝试 | attempt 尝试 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w050\|attribute]] | 属性 | attribute 属性 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w054\|available ⭐]] | 可用的 | avail 有用 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w055\|avoid]] | 避免 | avoid 避开 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w057\|bag]] | 袋/多重集合 | bag = multiset 允许重复 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w061\|basic]] | 基本的 | basic 基础 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w065\|batch processing ⭐]] | 批处理 | batch 一批 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w069\|bi-directional]] | 双向的 | bi 双 + directional | [[#7.2 Mapper Stage（P23-P26）\|Mapper阶段]] |
| [[97-必备单词总表#^w072\|bioinformatics]] | 生物信息学 | bio 生物 + informatics | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w073\|block ⭐]] | 块/阻塞 | block 块 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w079\|build]] | 构建 | build 建造 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w080\|calculate ⭐]] | 计算 | calculate 计算 | [[#8.2 步骤（P30、P31）⭐⭐⭐\|WordCount步骤]] |
| [[97-必备单词总表#^w081\|call]] | 调用 | call 呼叫 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w083\|capable]] | 能够的 | capable 有能力 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w086\|capture ⭐]] | 捕获 | capture 抓取 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w088\|causal]] | 因果的 | cause 原因 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w090\|centralize]] | 集中 | center 中心 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w091\|certain ⭐]] | 特定的 | certain 确定 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w092\|challenge ⭐]] | 挑战 | challenge 挑战 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w103\|collect ⭐]] | 收集 | collect 收集 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w104\|combine ⭐]] | 组合 | combine 结合 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w105\|command]] | 命令 | command 命令 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w106\|comment]] | 评论 | comment 注释 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w107\|commit]] | 提交 | commit 托付 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w109\|commodity Linux node]] | 普通 Linux 节点 | commodity 普通 | [[#1.2 Google 例子（P6）\|Google例子]] |
| [[97-必备单词总表#^w110\|commodity node]] | 普通节点 | commodity 普通 + node 节点 | [[#1.2 Google 例子（P6）\|Google例子]] |
| [[97-必备单词总表#^w111\|common friends ⭐]] | 共同好友 | common 共同 + friends | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w112\|compare ⭐]] | 比较 | compare 对比 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w113\|compatible]] | 兼容的 | compat 相容 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w115\|compile]] | 编译 | compile 编译 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w116\|complete ⭐]] | 完成 | complete 完整 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w118\|complexity ⭐]] | 复杂度 | complex 复杂 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w119\|component]] | 组件 | component 组件 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w121\|computational model]] | 计算模型 | computational 计算的 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w122\|compute ⭐]] | 计算 | compute 计算 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w124\|concept ⭐]] | 概念 | concept 概念 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w129\|condition]] | 条件 | condition 条件 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w130\|configure]] | 配置 | configure 配置 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w139\|construct]] | 构造 | construct 建造 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w140\|consume]] | 消耗 | consume 消耗 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w141\|contain]] | 包含 | contain 容纳 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w142\|context]] | 上下文 | con + text | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w144\|continue ⭐]] | 继续 | continue 继续 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w147\|control ⭐]] | 控制 | control 控制 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w150\|convert]] | 转换 | convert 转变 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w153\|correspond ⭐]] | 对应 | correlate 相关 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w161\|create ⭐]] | 创建 | create 创造 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w164\|critical ⭐]] | 关键的 | critical 关键 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w166\|current ⭐]] | 当前的 | current 当前 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w179\|data manipulation]] | 数据处理 | manipulate 操作 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w180\|data mining ⭐]] | 数据挖掘 | data + mining 挖矿 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w182\|data-parallel ⭐]] | 数据并行 | data + parallel | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w185\|data set ⭐]] | 数据集 | data + set | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w188\|deal with ⭐]] | 处理 | deal 处理 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w190\|decide]] | 决定 | decide 决定 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w192\|declare]] | 声明 | declare 声明 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w195\|define ⭐]] | 定义 | define 定义 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w198\|deliver]] | 交付 | deliver 递送 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w200\|demonstrate]] | 演示 | demo 演示 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w202\|denote]] | 表示 | denote 指示 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w204\|derive ⭐]] | 派生/推导 | de + rive 引出 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w206\|design ⭐]] | 设计 | design 设计 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w207\|determine ⭐]] | 确定 | determine 决定 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w208\|develop ⭐]] | 开发 | develop 发展 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w210\|difference ⭐]] | 区别 | differ 不同 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w214\|distribute ⭐]] | 分发 | distribute 分配 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w217\|distributed cluster ⭐]] | 分布式集群 | distributed + cluster | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w221\|divide ⭐]] | 划分 | divide 分割 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w222\|document clustering]] | 文档聚类 | document + clustering | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w223\|domain ⭐]] | 领域 | domain 域 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w226\|duplicate ⭐]] | 重复的 | duo 二 + plicate 折叠 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w237\|element]] | 元素 | element 要素 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w238\|eliminate]] | 消除 | eliminate 排除 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w241\|emit ⭐]] | 发出 | emit 发出 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w242\|emphasize]] | 强调 | emphasis 重点 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w243\|enable ⭐]] | 使能够 | en + able | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w244\|encounter]] | 遇到 | en + counter 对抗 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w245\|enhance]] | 增强 | enhance 提高 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w246\|ensure ⭐]] | 确保 | en + sure | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w248\|entity]] | 实体 | entity 实体 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w251\|ethernet]] | 以太网 | 网络类型 | [[#1.2 Google 例子（P6）\|Google例子]] |
| [[97-必备单词总表#^w253\|evaluate ⭐]] | 评估 | evaluate 评价 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w261\|evidence]] | 证据 | evidence 证据 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w263\|exact]] | 精确的 | exact 准确 | [[#8.1 问题（P30）\|WordCount问题]] |
| [[97-必备单词总表#^w265\|exceed]] | 超过 | exceed 超出 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w266\|execute ⭐]] | 执行 | execute 执行 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w267\|exist]] | 存在 | exist 存在 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w268\|expand ⭐]] | 扩展 | expand 扩张 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w269\|experience]] | 经验 | experience 经历 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w270\|explain ⭐]] | 解释 | explain 说明 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w273\|express]] | 表达 | express 表达 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w274\|extend]] | 扩展 | extend 延伸 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w275\|external]] | 外部的 | external 外部 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w280\|fault-tolerance ⭐]] | 容错 | fault 故障 + tolerance 容忍 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w281\|feature ⭐]] | 特征 | feature 特征 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w283\|fetch]] | 取回 | fetch 取来 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w284\|field ⭐]] | 字段 | field 字段 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w286\|filter]] | 过滤 | 筛选 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w287\|final ⭐]] | 最终的 | final 最后 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w297\|follow]] | 遵循 | follow 跟随 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w298\|format ⭐]] | 格式 | format 格式 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w299\|framework ⭐]] | 框架 | 提供结构的东西 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w301\|function ⭐]] | 函数/功能 | function 功能 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w302\|generate ⭐]] | 生成 | generate 产生 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w305\|GFS]] | Google 文件系统 | Google File System | [[#1.2 Google 例子（P6）\|Google例子]] |
| [[97-必备单词总表#^w310\|group ⭐]] | 分组 | group 组 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w312\|Hadoop ⭐]] | Hadoop 框架 | 开源大数据框架 | [[#1.2 Google 例子（P6）\|Google例子]] |
| [[97-必备单词总表#^w314\|handle ⭐]] | 处理 | handle 把手 → 掌控 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w315\|hardcoded value]] | 硬编码值 | hard 硬 + coded | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w317\|HDFS ⭐]] | Hadoop 分布式文件系统 | Hadoop Distributed File System | [[#1.2 Google 例子（P6）\|Google例子]] |
| [[97-必备单词总表#^w333\|identify ⭐]] | 识别 | identify 认出 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w334\|ignore]] | 忽略 | ignore 忽视 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w336\|impact ⭐]] | 影响 | impact 冲击 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w337\|implement ⭐]] | 实现 | implement 实施 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w338\|imply]] | 暗示 | imply 隐含 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w339\|improve]] | 改善 | improve 改进 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w340\|include ⭐]] | 包括 | include 包含 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w346\|indicate ⭐]] | 表明 | indicate 指示 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w347\|individual ⭐]] | 个体 | individual 个人 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w348\|inefficient]] | 低效的 | in + efficient | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w359\|input ⭐]] | 输入 | input 输入 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w360\|input key]] | 输入键 | input 输入 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w361\|input shard]] | 输入分片 | input 输入 + shard 碎片 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w364\|instance]] | 实例 | instance 实例 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w365\|integrate ⭐]] | 整合 | integrate 集成 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w367\|interact]] | 交互 | inter 之间 + act | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w370\|intermediate ⭐]] | 中间的 | inter 之间 + mediate | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w372\|intermediate key/value]] | 中间键值对 | intermediate 中间的 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w374\|interpret]] | 解读 | interpret 解释 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w375\|intersect ⭐]] | 求交集 | 两个集合的交 | [[#7.3 Reducer Stage（P27-P29）\|Reducer阶段]] |
| [[97-必备单词总表#^w376\|intersection ⭐]] | 交集 | inter 之间 + section 切 → 共同部分 | [[#7.3 Reducer Stage（P27-P29）\|Reducer阶段]] |
| [[97-必备单词总表#^w377\|interval]] | 间隔 | interval 间隔 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w378\|introduce]] | 引入 | introduce 介绍 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w380\|involve ⭐]] | 涉及 | involve 包含 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w383\|issue ⭐]] | 问题 | issue 议题 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w384\|iteration]] | 迭代 | iterate 重复 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w387\|key ⭐]] | 键 | key 钥匙 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w388\|key space]] | 键空间 | key 键 + space 空间（R 份） | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w389\|key-value pair ⭐]] | 键值对 | (key, value) | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w391\|label ⭐]] | 标签 | label 标签 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w393\|large-scale ⭐]] | 大规模 | large 大 + scale | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w397\|linear ⭐]] | 线性的 | line 线 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w399\|list of friends]] | 好友列表 | list 列表 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w403\|local ⭐]] | 本地的 | local 本地 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w404\|log ⭐]] | 日志 | log 记录 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w408\|machine ⭐]] | 机器 | machine 机器 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w410\|maintain]] | 维护 | maintain 保持 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w411\|manage]] | 管理 | manage 管理 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w413\|Map ⭐]] | 映射/映射阶段 | 提取键值对 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w413\|map ⭐]] | 映射 | map 地图 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w414\|map function]] | 映射函数 | map 映射 + function 函数 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w415\|MapReduce ⭐]] | 映射归约框架 | Map + Reduce | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w419\|materialize]] | 物化 | material 物质 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w420\|measure ⭐]] | 衡量 | measure 测量 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w423\|merge ⭐]] | 合并 | merge 融合 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w424\|message ⭐]] | 消息 | message 消息 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w429\|method ⭐]] | 方法 | method 方法 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w431\|model ⭐]] | 模型 | model 模型 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w433\|modify]] | 修改 | modify 修改 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w437\|multiple ⭐]] | 多个 | multi 多 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w439\|multiset ⭐]] | 多重集合 | multi 多 + set 集合（允许重复） | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w440\|multiset / bag]] | 多重集/袋 | 允许重复 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w443\|natural language processing]] | 自然语言处理 | NLP | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w445\|network ⭐]] | 网络 | network 网络 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w446\|node ⭐]] | 节点 | node 节点 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w452\|obtain]] | 获得 | obtain 获得 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w453\|offer]] | 提供 | offer 提供 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w458\|operate ⭐]] | 运行 | operate 运作 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w460\|optimize ⭐]] | 优化 | optimum 最优 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w462\|order ⭐]] | 顺序 | order 顺序 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w469\|output ⭐]] | 输出 | output 输出 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w470\|output key]] | 输出键 | output 输出 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w473\|overhead ⭐]] | 开销 | over 上 + head | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w475\|overview]] | 概览 | over 全部 + view | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w478\|parallel ⭐]] | 并行 | parallel 平行 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w480\|parallel processing ⭐]] | 并行处理 | parallel 并行 + processing 处理 | [[#1.3 动机（P9）\|动机]] |
| [[97-必备单词总表#^w481\|parameter ⭐]] | 参数 | parameter 参数 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w482\|parse]] | 解析 | parse 解析 | [[#8.2 步骤（P30、P31）⭐⭐⭐\|WordCount步骤]] |
| [[97-必备单词总表#^w484\|particle physics]] | 粒子物理 | particle 粒子 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w486\|partition ⭐]] | 分区 | part 部分 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w486\|partition ⭐]] | 分区/分割 | part 部分 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w487\|partitioning function ⭐]] | 分区函数 | partition 分区 + function 函数 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w489\|pattern ⭐]] | 模式 | pattern 模式 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w491\|performance ⭐]] | 性能 | perform 执行 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w498\|petabyte ⭐]] | 拍字节 10¹⁵ | 24 petabytes/day | [[#1.2 Google 例子（P6）\|Google例子]] |
| [[97-必备单词总表#^w499\|phase ⭐]] | 阶段 | phase 阶段 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w502\|pipeline ⭐]] | 流水线 | pipe 管 + line | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w503\|platform ⭐]] | 平台 | platform 平台 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w509\|pre-compute ⭐]] | 预计算 | pre 预 + compute | [[#7.2 Mapper Stage（P23-P26）\|Mapper阶段]] |
| [[97-必备单词总表#^w509\|precompute ⭐]] | 预计算 | pre 预 + compute | [[#7.2 Mapper Stage（P23-P26）\|Mapper阶段]] |
| [[97-必备单词总表#^w510\|predict]] | 预测 | pre 先 + dict | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w512\|prepare]] | 准备 | prepare 预备 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w513\|present]] | 呈现 | present 呈现 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w515\|preserve]] | 保留 | preserve 保存 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w516\|prioritize]] | 优先处理 | prior 优先 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w518\|procedure]] | 过程 | procedure 程序 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w519\|process ⭐]] | 处理 | process 过程 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w523\|produce ⭐]] | 产生 | produce 生产 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w524\|profile]] | 个人资料 | 用户主页 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w526\|provide ⭐]] | 提供 | provide 提供 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w533\|query ⭐]] | 查询 | query 查询 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w534\|quick lookup]] | 快速查找 | lookup 查找 | [[#7.3 Reducer Stage（P27-P29）\|Reducer阶段]] |
| [[97-必备单词总表#^w540\|range ⭐]] | 范围 | range 范围 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w542\|rationale]] | 理由 | 为什么这么做 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w542\|rationale ⭐]] | 原理/理由 | rational 理性 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w544\|read ⭐]] | 读取 | read 读 | [[#8.2 步骤（P30、P31）⭐⭐⭐\|WordCount步骤]] |
| [[97-必备单词总表#^w552\|real-world ⭐]] | 真实世界的 | real 真 + world | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w553\|receive]] | 接收 | receive 收到 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w554\|recognize]] | 识别 | recognize 认出 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w555\|record ⭐]] | 记录 | record 记录 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w557\|Reduce ⭐]] | 归约/归约阶段 | 聚合结果 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w557\|reduce ⭐]] | 归约/减少 | reduce 减少 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w558\|reduce function]] | 归约函数 | reduce 归约 + function 函数 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w562\|region]] | 区域 | region 区域 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w563\|relation ⭐]] | 关系 | relate 关联 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w566\|reliability]] | 可靠性 | reliable 可靠的（多副本保证） | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w571\|represent ⭐]] | 表示 | represent 代表 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w572\|request]] | 请求 | request 请求 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w573\|require ⭐]] | 需要 | require 要求 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w576\|respond]] | 响应 | respond 回应 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w580\|result ⭐]] | 结果 | result 结果 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w586\|reuse ⭐]] | 复用 | re + use 再用 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w587\|reveal ⭐]] | 揭示 | reveal 揭露 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w595\|rule ⭐]] | 规则 | rule 规则 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w597\|sample]] | 样本 | sample 样品 | [[#8.1 问题（P30）\|WordCount问题]] |
| [[97-必备单词总表#^w599\|scalability ⭐]] | 可扩展性 | scale + ability | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w601\|scale ⭐]] | 规模/扩展 | scale 规模 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w605\|scenario ⭐]] | 场景 | scenario 情景 | [[#8.1 问题（P30）\|WordCount问题]] |
| [[97-必备单词总表#^w607\|scheme]] | 方案 | scheme 计划 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w611\|search index ⭐]] | 搜索索引 | search + index | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w613\|segment]] | 段 | segment 分段 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w614\|select ⭐]] | 选择 | select 选择 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w620\|sequence ⭐]] | 序列 | sequence 顺序 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w624\|shard ⭐]] | 分片 | 切小块 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w628\|shuffle ⭐]] | 洗牌 | shuffle 洗牌 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w628\|Shuffle ⭐]] | 洗牌 | 重新分组 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w630\|significant ⭐]] | 显著的 | significant 重大 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w631\|similar ⭐]] | 相似的 | similar 类似 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w632\|simple ⭐]] | 简单的 | simple 简单 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w637\|size ⭐]] | 大小 | size 尺寸 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w643\|solution ⭐]] | 解决方案 | solve 解决 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w644\|Sort ⭐]] | 排序 | 按 key 排 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w644\|sort ⭐]] | 排序 | sort 分类 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w645\|source ⭐]] | 来源 | source 源头 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w646\|spam detection ⭐]] | 垃圾邮件检测 | spam 垃圾邮件 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w647\|specific ⭐]] | 具体的 | specific 特定 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w651\|split ⭐]] | 分割 | split 切开 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w654\|stage ⭐]] | 阶段 | stage 舞台 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w656\|statistical machine translation]] | 统计机器翻译 | statistical 统计 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w657\|step ⭐]] | 步骤 | step 脚步 | [[#3.1 五个步骤（P13）⭐⭐⭐\|五个步骤]] |
| [[97-必备单词总表#^w658\|storage ⭐]] | 存储 | storage 存储 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w662\|strategy]] | 策略 | strategy 战略 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w668\|structure ⭐]] | 结构 | structure 结构 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w670\|submit]] | 提交 | submit 提交 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w674\|summarize]] | 总结 | 概括 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w674\|summarize ⭐]] | 汇总 | sum 总和 | [[#6. Reduce 阶段\|Reduce阶段]] |
| [[97-必备单词总表#^w676\|support ⭐]] | 支持 | support 支持 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w683\|system ⭐]] | 系统 | system 系统 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w686\|task ⭐]] | 任务 | task 任务 | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
| [[97-必备单词总表#^w687\|technique ⭐]] | 技术 | technique 技法 | [[#2.1 定义（P4、P5）⭐⭐⭐\|定义]] |
| [[97-必备单词总表#^w692\|throughput ⭐]] | 吞吐量 | through 通过 + put | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w699\|token]] | 词元/标记 | 一个词 | [[#8.2 步骤（P30、P31）⭐⭐⭐\|WordCount步骤]] |
| [[97-必备单词总表#^w700\|tokenize ⭐]] | 分词 | token 标记 | [[#8.2 步骤（P30、P31）⭐⭐⭐\|WordCount步骤]] |
| [[97-必备单词总表#^w712\|transform]] | 转换 | 变换 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w712\|transform ⭐]] | 转换 | transform 转变 | [[#5. Map 阶段\|Map阶段]] |
| [[97-必备单词总表#^w724\|unique ⭐]] | 唯一的 | unique 唯一 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w727\|update ⭐]] | 更新 | update 更新 | [[#7.1 问题背景（P21、P22）\|共同好友背景]] |
| [[97-必备单词总表#^w732\|utilize]] | 利用 | utilize 利用 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w733\|valid ⭐]] | 有效的 | valid 有效 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w736\|value ⭐]] | 值 | value 值 | [[#4. 数据模型：key-value 对\|key-value模型]] |
| [[97-必备单词总表#^w739\|various ⭐]] | 各种的 | various 多样 | [[#2.2 用途（P7、P8）\|用途]] |
| [[97-必备单词总表#^w743\|verify]] | 验证 | verify 核实 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w744\|version]] | 版本 | version 版本 | [[#8.3 局限与实践（P33-P35）\|局限与实践]] |
| [[97-必备单词总表#^w746\|view ⭐]] | 视图 | view 看 | [[#3.2 抽象图（P11、P12）\|抽象图]] |
| [[97-必备单词总表#^w752\|volume ⭐]] | 量 | volume 体积 | [[#1.1 挑战（P2）\|挑战]] |
| [[97-必备单词总表#^w759\|WordCount ⭐]] | 词频统计 | word 词 + count 数 | [[#8.1 问题（P30）\|WordCount问题]] |
| [[97-必备单词总表#^w760\|worker ⭐]] | 工作节点 | work 工作 + er | [[#1.4 核心思想（P10）⭐⭐⭐\|核心思想]] |
---
## 11. 自检清单

- [ ] 我能说出 MapReduce 五个步骤
- [ ] 我知道 MapReduce 是批处理（不是流处理）
- [ ] 我能说出 GFS（Google）和 HDFS（Hadoop）的对应
- [ ] 我能解释 (key, value) 对是什么
- [ ] 我能用大白话讲清 WordCount 的 Map 和 Reduce 分别做什么
- [ ] 我能讲清共同好友案例的 Mapper 和 Reducer 怎么做
- [ ] 我知道 "bring computation close to the data" 的意思

---

> [!question] 下一章
> 知道了批处理的 MapReduce，最后看如何把批处理和实时处理合在一起 → [[05-Lambda架构与Storm]]
