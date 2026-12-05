---
title: 05 Lambda 架构与 Storm
aliases:
  - Lambda Architecture
  - Storm
  - Chapter 02-04
tags:
  - 大数据管理
  - 第05章
  - Lambda
  - Storm
  - 必考
course: 1033 大数据管理
source: 02 - 04 - Big Data Processing - Lambda Architecture - 04.pptx
status: 学习中
created: 2026-12-05
---

# 05 Lambda 架构与 Storm

> [!abstract] 这一章在讲什么（一句话版）
> 前面学了批处理（准确但慢）和实时处理（快但approximate）。**Lambda 架构**就是把两者合起来：用 batch layer 保证准确、用 speed layer 保证快速、用 serving layer 供查询。后半章讲 **Storm**——一个实时计算框架，核心是 spouts（数据源）和 bolts（处理单元）。

> [!success] 学完这章你应该能做到
> - 说出 Lambda 架构的三层及其作用
> - 解释 query = function(all data)
> - 说出 Storm 的 spout / bolt / topology / stream 是什么
> - 分清四种 stream grouping

## 📖 本章导航

- [[#1. Lambda 架构是什么|1. Lambda 架构是什么]]
  - [[#1.1 定义（P2、P3）⭐⭐⭐|1.1 定义（P2、P3）⭐⭐⭐]]
- [[#2. 数据模型与不可变数据|2. 数据模型与不可变数据]]
  - [[#2.1 数据模型（P4）|2.1 数据模型（P4）]]
  - [[#2.2 不可变 vs 可变数据（P5-P7）|2.2 不可变 vs 可变数据（P5-P7）]]
- [[#3. 三层架构（必考）|3. 三层架构（必考）]]
  - [[#3.1 三层概述（P8）⭐⭐⭐|3.1 三层概述（P8）⭐⭐⭐]]
  - [[#3.1 Batch Layer 批处理层（P9-P13）|3.1 Batch Layer 批处理层（P9-P13）]]
  - [[#3.2 Serving Layer 服务层（P14、P15）|3.2 Serving Layer 服务层（P14、P15）]]
  - [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐|3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐]]
- [[#4. Lambda 中的 CAP 与一致性|4. Lambda 中的 CAP 与一致性]]
  - [[#4.1 CAP 定理回顾（P26、P27）|4.1 CAP 定理回顾（P26、P27）]]
  - [[#4.2 常见误解（P28、P29）⭐⭐⭐|4.2 常见误解（P28、P29）⭐⭐⭐]]
  - [[#4.3 Lambda 的答案（P30）⭐⭐⭐|4.3 Lambda 的答案（P30）⭐⭐⭐]]
- [[#5. Storm 实时计算|5. Storm 实时计算]]
  - [[#5.1 Storm 是什么（P31、P32）|5.1 Storm 是什么（P31、P32）]]
  - [[#5.2 核心概念（P33-P38）⭐⭐⭐|5.2 核心概念（P33-P38）⭐⭐⭐]]
  - [[#5.3 分布式执行（P39-P41）|5.3 分布式执行（P39-P41）]]
- [[#6. Stream Grouping（必考）|6. Stream Grouping（必考）]]
- [[#7. 考试怎么考|7. 考试怎么考]]
- [[#8. 本章必备单词表|8. 本章必备单词表]]
- [[#9. 自检清单|9. 自检清单]]
- [[#10. 费曼自测题（本章）|10. 费曼自测题]]


---

## 📋 PPT 页码对照表（已逐页核对，48 页全覆盖）

> [!note]- 点击展开：PPT 逐页对照表（48 页）
> | PPT 页 | 对应笔记位置 |
> |---|---|
> | P1 标题 | 封面 |
> | P2-P3 Lambda Architecture | [[#1. Lambda 架构是什么\|1. 定义]] |
> | P4 Data model | [[#2. 数据模型与不可变数据\|2.1 数据模型]] |
> | P5-P7 Immutable / Mutable data | [[#2. 数据模型与不可变数据\|2.2 不可变数据]] |
> | P8 三层概述 | [[#3. 三层架构（必考）\|3. 三层概述]] |
> | P9-P13 Batch Layer | [[#3. 三层架构（必考）\|3.1 Batch Layer]] |
> | P14-P15 Serving Layer | [[#3. 三层架构（必考）\|3.2 Serving Layer]] |
> | P16-P21 Speed Layer | [[#3. 三层架构（必考）\|3.3 Speed Layer]] |
> | P22-P24 Layer tools | 仅标题，无文字 |
> | P25 Challenges incremental | [[#3. 三层架构（必考）\|3.3 Speed Layer]] |
> | P26-P29 CAP Theorem | [[#4. Lambda 中的 CAP 与一致性\|4. CAP 定理]] |
> | P30 So what in Lambda | [[#4. Lambda 中的 CAP 与一致性\|4.3 Lambda 的答案]] |
> | P31-P32 Storm / use case | [[#5. Storm 实时计算\|5.1 Storm 是什么]] |
> | P33-P34 Topology / Streams spouts bolts | [[#5. Storm 实时计算\|5.2 核心概念]] |
> | P35-P38 Streams / Spouts / Bolts / Topology | [[#5. Storm 实时计算\|5.2 核心概念]] |
> | P39-P41 Word count topology | [[#5. Storm 实时计算\|5.3 分布式执行]] |
> | P42-P47 Stream Grouping | [[#6. Stream Grouping（必考）\|6. Stream Grouping]] |
> | P48 THANK YOU | 结尾 |

---

## 1. Lambda 架构是什么

### 1.1 定义（P2、P3）⭐⭐⭐


> The idea of Lambda architecture is to fulfil the need of nowadays business data processing approach to have **historic and real-time processing simultaneously**.
> Lambda 架构的思想是满足当今业务数据处理对「历史处理和实时处理同时进行」的需求。

> [!important] 核心定义
> Lambda architecture is a **generic, scalable and fault tolerance** architecture for big data system that combine (**hybrid approach**) **batch and real-time data processing**.
> Lambda 架构是一个通用、可扩展、容错的架构，用**混合方式**结合批处理和实时处理。

- Developed by **Nathan Marz** — 由 Nathan Marz 提出
- Generic, scalable and fault tolerance against **hardware failure and human mistake** — 对硬件故障和人为错误都容错
- General purpose approach to apply an arbitrary function: **query = function(all data)**, return result with **low latency** — 通用方法：查询 = 函数(全部数据)，低延迟返回结果

> [!tip] 记忆公式
> **query = function(all data)** —— 对「所有数据」跑一个函数，得到查询结果，而且要低延迟。这是 Lambda 想达到的理想目标。


---


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **作者是 Nathan Marz**，别记成 Google。
> - **historic + real-time 要同时**，别答成"二选一"。
> - **query = function(all data)** 是核心公式，别写错。


> [!tip] 💡 知识点
> **大白话**：Lambda 架构 = 同时满足「历史数据处理」和「实时数据处理」的一套通用、可扩展、容错的架构。作者是 Nathan Marz，核心公式 query = function(all data)。
> **生活类比**：像一家店既看「过去一年的销售报表」（历史/准确），又盯「此刻的实时客流」（实时/快），两套加起来才能既准又快。
> **为什么重要**：必考定义。historic + real-time 同时、Nathan Marz、query=function(all data) 是三个关键词。
> **记忆口诀**：历史+实时同时；query = function(all data)。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w011|achieve]] · [[98-必备单词总表#^w019|advantage]] · [[98-必备单词总表#^w036|apply]] · [[98-必备单词总表#^w037|approach]] · [[98-必备单词总表#^w041|arbitrary function]] · [[98-必备单词总表#^w067|benefit]]
> [[98-必备单词总表#^w083|capable]] · [[98-必备单词总表#^w092|challenge]] · [[98-必备单词总表#^w104|combine]] · [[98-必备单词总表#^w124|concept]] · [[98-必备单词总表#^w195|define]] · [[98-必备单词总表#^w200|demonstrate]]
> [[98-必备单词总表#^w206|design]] · [[98-必备单词总表#^w208|develop]] · [[98-必备单词总表#^w242|emphasize]] · [[98-必备单词总表#^w243|enable]] · [[98-必备单词总表#^w245|enhance]] · [[98-必备单词总表#^w267|exist]]
> [[98-必备单词总表#^w268|expand]] · [[98-必备单词总表#^w270|explain]] · [[98-必备单词总表#^w274|extend]] · [[98-必备单词总表#^w280|fault tolerance]] · [[98-必备单词总表#^w281|feature]] · [[98-必备单词总表#^w301|function]]
> [[98-必备单词总表#^w303|generic]] · [[98-必备单词总表#^w326|historic]] · [[98-必备单词总表#^w327|historic processing]] · [[98-必备单词总表#^w331|hybrid approach]] · [[98-必备单词总表#^w336|impact]] · [[98-必备单词总表#^w337|implement]]
> [[98-必备单词总表#^w365|integrate]] · [[98-必备单词总表#^w378|introduce]] · [[98-必备单词总表#^w380|involve]] · [[98-必备单词总表#^w392|Lambda Architecture]] · [[98-必备单词总表#^w429|method]] · [[98-必备单词总表#^w431|model]]
> [[98-必备单词总表#^w442|Nathan Marz]] · [[98-必备单词总表#^w453|offer]] · [[98-必备单词总表#^w475|overview]] · [[98-必备单词总表#^w512|prepare]] · [[98-必备单词总表#^w513|present]] · [[98-必备单词总表#^w526|provide]]
> [[98-必备单词总表#^w550|real-time processing]] · [[98-必备单词总表#^w573|require]] · [[98-必备单词总表#^w600|scalable]] · [[98-必备单词总表#^w601|scale]] · [[98-必备单词总表#^w605|scenario]] · [[98-必备单词总表#^w634|simultaneously]]
> [[98-必备单词总表#^w637|size]] · [[98-必备单词总表#^w668|structure]] · [[98-必备单词总表#^w676|support]] · [[98-必备单词总表#^w728|upgrade]] · [[98-必备单词总表#^w732|utilize]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

## 2. 数据模型与不可变数据

### 2.1 数据模型（P4）


**Core – Master data set（核心-主数据集）：**

- Constantly receives new data in an **append only** fashion — 不断以「只追加」方式接收新数据
- Store an **immutable** input data set — 存储不可变的输入数据集
- Simple (using flat file) and distributed — does not require index such as in RDBMS — 简单（用平面文件）、分布式，不需要像关系数据库那样的索引


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **append only（只追加）+ immutable（不可变）**，别答成"可修改"。
> - **用简单平面文件、不需要索引**，别答成"需要复杂索引"。


> [!tip] 💡 知识点
> **大白话**：Lambda 的核心是「主数据集」（master dataset）——不断以「只追加」（append only）方式接收新数据，存的是不可变（immutable）输入，用简单平面文件、分布式存储，不需要索引。
> **生活类比**：像一本只能往后写、不能涂改的日志——每条记录都保留原样，出错就追加一条更正，原始数据永远在。
> **为什么重要**：append only + immutable 是 Lambda 数据模型的两大特征，必考。
> **记忆口诀**：主数据集只追加、不可变、不建索引。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w181|data model]] · [[98-必备单词总表#^w248|entity]] · [[98-必备单词总表#^w273|express]] · [[98-必备单词总表#^w292|flat file]] · [[98-必备单词总表#^w298|format]] · [[98-必备单词总表#^w543|RDBMS]]
> [[98-必备单词总表#^w571|represent]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

### 2.2 不可变 vs 可变数据（P5-P7）


- Immutable data scheme — 不可变数据方案：数据一旦写入就不改，只追加新数据。
- Mutable data scheme — 可变数据方案：数据可以被修改。

> [!tip] 小白理解
> 不可变就像写日记：今天写错了不改昨天那页，而是新写一页「更正」。好处是原始数据永远保留，出问题可以重算。


---


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **immutable=不改只追加，mutable=可修改**，别对调。
> - **选不可变是为了"可重算可追溯"**，别答成"省空间"。


> [!tip] 💡 知识点
> **大白话**：不可变（immutable）= 数据写入就不改，只追加；可变（mutable）= 数据可以被修改。Lambda 选不可变，好处是原始数据永远保留，出错能重算。
> **生活类比**：不可变像写日记——今天写错不改昨天那页，新写一页「更正」；可变像改word文档——直接覆盖。前者能追溯历史，后者改了就没了。
> **为什么重要**：理解为什么选不可变（可重算、可追溯）是设计思想题的考点。
> **记忆口诀**：不可变不改可重算，可变能改会丢原始。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w013|acquire]] · [[98-必备单词总表#^w034|append only]] · [[98-必备单词总表#^w055|avoid]] · [[98-必备单词总表#^w147|control]] · [[98-必备单词总表#^w150|convert]] · [[98-必备单词总表#^w238|eliminate]]
> [[98-必备单词总表#^w329|human mistake]] · [[98-必备单词总表#^w334|ignore]] · [[98-必备单词总表#^w335|immutable]] · [[98-必备单词总表#^w410|maintain]] · [[98-必备单词总表#^w416|master data set]] · [[98-必备单词总表#^w419|materialize]]
> [[98-必备单词总表#^w433|modify]] · [[98-必备单词总表#^w441|mutable]] · [[98-必备单词总表#^w515|preserve]] · [[98-必备单词总表#^w538|random read/write]] · [[98-必备单词总表#^w555|record]] · [[98-必备单词总表#^w582|retain]]
> [[98-必备单词总表#^w655|state]] · [[98-必备单词总表#^w712|transform]] · [[98-必备单词总表#^w727|update]] · [[98-必备单词总表#^w744|version]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

## 3. 三层架构（必考）

### 3.1 三层概述（P8）⭐⭐⭐


> Generally Lambda architecture consist of three layers: **batch, speed, serving**
> Lambda 架构一般包含三层：批处理层、速度层、服务层。


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **三层别对调**：batch 算历史全量、serving 存结果供查、speed 算最新数据。
> - **注意有两个 3.1**（本节的概述 + 后面的 Batch Layer），别混为一谈。


> [!tip] 💡 知识点
> **大白话**：Lambda 分三层——批处理层（batch，算历史全量）、服务层（serving，存结果供查询）、速度层（speed，算最新数据）。
> **生活类比**：像公司的三个部门——批处理层是「财务」慢慢算全年总账，服务层是「档案室」存好报表随时查，速度层是「前台」实时处理当下的事。
> **为什么重要**：三层名字和作用必考，这是 Lambda 的骨架。
> **记忆口诀**：Batch 算历史、Serving 供查询、Speed 算最新。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w060|base]] · [[98-必备单词总表#^w063|batch]] · [[98-必备单词总表#^w064|batch layer]] · [[98-必备单词总表#^w066|batch view]] · [[98-必备单词总表#^w116|complete]] · [[98-必备单词总表#^w153|correspond]]
> [[98-必备单词总表#^w340|include]] · [[98-必备单词总表#^w395|layer]] · [[98-必备单词总表#^w499|phase]] · [[98-必备单词总表#^w509|pre-compute]] · [[98-必备单词总表#^w545|read only]] · [[98-必备单词总表#^w658|storage]]
> [[98-必备单词总表#^w752|volume]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

### 3.1 Batch Layer 批处理层（P9-P13）


- **Pre-computed master dataset into batch views** — 把主数据集预先计算成 batch view
  - Batch view (intermediate data) — just enough information to reduce latency — 中间数据，包含足够信息以降低延迟
  - Computing continuously the batch view — 持续计算 batch view
  - Batch view — record or denormalized table — 记录或非规范化表

**公式（P9）：**

```
batch view = function(all data)   — 调用 batch layer
query      = function(batch view) — 查询 batch view
```

**例子（P9、P10）：** Query on the number of pageviews for URL on any range of days — 查询任意天数范围内某 URL 的浏览量

- run function on all pageviews to precompute an index key of [url, day] to count of pageviews — 对所有浏览量跑函数，预计算 [url, day] → 浏览量计数的索引
- P10 给出了 pageviewsOverTime 的伪代码：遍历 masterDataset，条件匹配（url 相同、时间范围）则 pageviews += 1

**特点（P11、P12）：**

- Pre-computing a query by running a function on the master dataset directly — 直接在主数据集上跑函数预计算
- Produce batch view / intermediate dataset — 产生 batch view
- Splitting the query into pre-computation — 把查询拆成预计算部分


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **batch view = function(all data)**，别写成 query=。
> - **预计算降低延迟**，别答成"查询时现算全量"。


> [!tip] 💡 知识点
> **大白话**：批处理层把主数据集预先算成「batch view」（中间结果）， continually 持续计算，查询时直接查视图，避免每次扫全量数据。
> **生活类比**：像提前把一本厚书的内容做成目录和摘要——要看某章直接翻摘要（快），而不是每次从头到尾读全书（慢）。
> **为什么重要**：batch view = function(all data) 这个公式，以及「预计算降低延迟」的思想是考点。
> **记忆口诀**：预计算 batch view，查询不再扫全量。


### 3.2 Serving Layer 服务层（P14、P15）


- Batch view will be loaded to serving layer to query — batch view 加载到 serving layer 供查询
  - Indexing the batch views — 给 batch view 建索引
  - Access to batch views — 访问 batch view
  - Updated by batch views — 由 batch view 更新
  - **Trivial read only data database** — 简单的只读数据库：Quick（快）、simple（简单）


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **只读、建索引、快速查询**，别答成"可写"。
> - **更新由 batch view 驱动**，别答成"实时写入"。


> [!tip] 💡 知识点
> **大白话**：服务层把 batch view 加载进来、建索引，提供快速查询。它是只读的、简单的、更新由 batch view 驱动。
> **生活类比**：像图书馆的检索台——书（batch view）已经分好类编好目录，你报书名它立刻告诉你在哪，但不让你改书。
> **为什么重要**：serving layer 是「只读、建索引、快速查询」，考点明确。
> **记忆口诀**：只读、建索引、快速查询。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w030|analysis]] · [[98-必备单词总表#^w198|deliver]] · [[98-必备单词总表#^w201|denormalized table]] · [[98-必备单词总表#^w283|fetch]] · [[98-必备单词总表#^w345|index]] · [[98-必备单词总表#^w452|obtain]]
> [[98-必备单词总表#^w533|query]] · [[98-必备单词总表#^w544|read]] · [[98-必备单词总表#^w572|request]] · [[98-必备单词总表#^w621|serving layer]] · [[98-必备单词总表#^w718|trivial]] · [[98-必备单词总表#^w736|value]]
> [[98-必备单词总表#^w746|view]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

### 3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐


**核心思想（P16）：**

- Cater only the **recent data**, therefore **smallest latency** — 只处理最近的数据，延迟最小
- Update **real-time views** as it receive new data — 收到新数据就更新实时视图

**特点（P18）：**

- The speed layer is used to compute the **real-time views** to compliment the batch views — 计算实时视图来补充 batch view
- Based on **Incremental computation** — 基于增量计算
- Purpose to produce view that can be efficiently queried — 产生可高效查询的视图
- Only for recent data and must be update shortly after new data arrive — 只处理最近数据，新数据到达后很快更新

**更多特点（P19）：**

- Processing and stored **small data** compared to serving layer (hourly data) — 相比 serving layer 处理小数据（小时级）
- Requires databases that support **random reads and random writes** — 需要支持随机读写
- More complex and thus **more prone to error** — 更复杂，更容易出错
- The speed layer views are **transient** — 视图是临时的

**real-time view 存储要求（P21）：**

- Random read — should be fast to answer queries quickly — 随机读要快
- Random writes — to support incremental algorithm — 随机写支持增量算法
- Scalability — realtime view can be distributed across many machines — 可扩展
- Fault tolerance — continue function regardless machines crashes. Replicating data across machine — 容错，跨机器复制数据

**Challenges of incremental computation（P25）：**

- Incremental algorithm are **less general** and **less human fault-tolerance**, but **higher performance** — 增量算法不够通用、对人为错误容错差，但性能高
- Challenge in a real-time context: the interaction between incremental algorithm and the CAP theorem — 增量算法与 CAP 定理的相互作用是挑战

> [!tip] 三层对比记忆
> | 层 | 处理数据 | 特点 |
> |---|---|---|
> | Batch layer | 全部历史数据 | 准确、慢、预计算 |
> | Speed layer | 最近数据 | 快、增量、临时、易错 |
> | Serving layer | batch view | 只读、快、供查询 |


---


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **只处理 recent data（最近数据）**，别答成"全部历史数据"。
> - **增量计算、随机读写数据库**，别答成"批处理"。
> - **它"补偿"批处理的延迟**，别答成"取代批处理"。


> [!tip] 💡 知识点
> **大白话**：速度层只处理「最近的数据」，延迟最小，收到新数据就更新实时视图（real-time view），用增量计算，弥补批处理层的滞后。
> **生活类比**：批处理层像月度账单（准但慢），速度层像实时余额提醒（快但只是最近的）——两者结合才既准又快。
> **为什么重要**：速度层处理 recent data、增量计算、随机读写数据库是考点；理解它「补偿」批处理的延迟。
> **记忆口诀**：只算最近数据，增量更新实时视图。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w015|adapt]] · [[98-必备单词总表#^w020|affect]] · [[98-必备单词总表#^w140|consume]] · [[98-必备单词总表#^w166|current]] · [[98-必备单词总表#^w197|delay]] · [[98-必备单词总表#^w207|determine]]
> [[98-必备单词总表#^w265|exceed]] · [[98-必备单词总表#^w269|experience]] · [[98-必备单词总表#^w339|improve]] · [[98-必备单词总表#^w344|incremental computation]] · [[98-必备单词总表#^w371|intermediate data]] · [[98-必备单词总表#^w407|low latency]]
> [[98-必备单词总表#^w422|memory]] · [[98-必备单词总表#^w435|monitor]] · [[98-必备单词总表#^w473|overhead]] · [[98-必备单词总表#^w477|pageview]] · [[98-必备单词总表#^w510|predict]] · [[98-必备单词总表#^w517|priority]]
> [[98-必备单词总表#^w525|prone to error]] · [[98-必备单词总表#^w541|rate]] · [[98-必备单词总表#^w551|real-time view]] · [[98-必备单词总表#^w557|reduce]] · [[98-必备单词总表#^w650|speed layer]] · [[98-必备单词总表#^w653|stable]]
> [[98-必备单词总表#^w678|suspend]] · [[98-必备单词总表#^w688|temporary]] · [[98-必备单词总表#^w692|throughput]] · [[98-必备单词总表#^w694|time]] · [[98-必备单词总表#^w714|transient]] · [[98-必备单词总表#^w715|transition]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

## 4. Lambda 中的 CAP 与一致性

### 4.1 CAP 定理回顾（P26、P27）


Of the three guarantees potentially offered by distributed systems:

- Consistency — 一致性
- Availability — 可用性
- Partition tolerance — 分区容错

**Pick two** — 三选二。这产生三种分布式系统：**CP、AP、CA**。


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **这是第二章 CAP 的复习**，别当成新定理。
> - **三选二**，别答"三个都要"。


> [!tip] 💡 知识点
> **大白话**：CAP 三选二——一致性、可用性、分区容错，分布式系统只能同时满足两个。这里回顾一下为后面「常见误解」做铺垫。
> **生活类比**：老朋友再见面——还记得吗？三个人（C/A/P）只能拉两个上手，第三个得放手。
> **为什么重要**：这是第二章 CAP 的复习，Lambda 架构里的取舍要基于它。
> **记忆口诀**：三选二，P 必选。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w053|availability]] · [[98-必备单词总表#^w054|available]] · [[98-必备单词总表#^w085|CAP theorem]] · [[98-必备单词总表#^w095|choose]] · [[98-必备单词总表#^w133|consistency]] · [[98-必备单词总表#^w134|consistent]]
> [[98-必备单词总表#^w137|constrain]] · [[98-必备单词总表#^w157|CP / AP / CA]] · [[98-必备单词总表#^w190|decide]] · [[98-必备单词总表#^w421|mechanism]] · [[98-必备单词总表#^w461|option]] · [[98-必备单词总表#^w486|partition]]
> [[98-必备单词总表#^w488|partition tolerance]] · [[98-必备单词总表#^w576|respond]] · [[98-必备单词总表#^w702|tolerate]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

### 4.2 常见误解（P28、P29）⭐⭐⭐


> [!warning] A popular misconception: 2 out 3（P28）
> How about CA? Can a distributed system (with unreliable network) really be not tolerant of partitions?
> 「三选二」是常见误解！CA 在真实分布式系统中几乎不存在，因为网络分区不可避免。

**Consistency or Availability is not "binary" decision（P29）：**

- AP systems relax consistency in favor of availability — but are not inconsistent — AP 系统放宽一致性换取可用性，但并非完全不一致
- CP systems sacrifice availability for consistency — but are not unavailable — CP 系统牺牲可用性换取一致性，但并非完全不可用
- Both AP and CP systems can offer a degree of consistency, and availability, as well as partition tolerance — AP 和 CP 都能提供一定程度的一致性、可用性和分区容错

> [!tip] 关键点
> C 和 A 不是非黑即白，而是一个**连续谱（degree）**。


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **"三选二"是误解**：CA 几乎不存在（P 不可避免），别答"可以选 CA"。
> - **AP 不是完全不一致，CP 不是完全不可用**，别答成"绝对二元"。


> [!tip] 💡 知识点
> **大白话**：「三选二」是常见误解！CA 在真实分布式系统里几乎不存在，因为网络分区（P）不可避免。而且 C 和 A 不是非黑即白，AP 系统只是放松一致性（不是完全不一致），CP 系统牺牲可用性（也不是完全不可用）。
> **生活类比**：说「我可以不要防地震（P）」是不现实的——地震随时可能发生。所以真实系统默认都得防，剩下只能在「数据一致」（C）和「随时能用」（A）之间微调。
> **为什么重要**：必考纠错题。「P 是必选、CA 不存在、C/A 非二元」三个结论要记牢。
> **记忆口诀**：P 必选、CA 不存在、C/A 非二元。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w016|address]] · [[98-必备单词总表#^w047|assume]] · [[98-必备单词总表#^w071|binary decision]] · [[98-必备单词总表#^w075|bound]] · [[98-必备单词总表#^w096|claim]] · [[98-必备单词总表#^w129|condition]]
> [[98-必备单词总表#^w142|context]] · [[98-必备单词总表#^w164|critical]] · [[98-必备单词总表#^w196|degree]] · [[98-必备单词总表#^w210|difference]] · [[98-必备单词总表#^w244|encounter]] · [[98-必备单词总表#^w253|evaluate]]
> [[98-必备单词总表#^w261|evidence]] · [[98-必备单词总表#^w333|identify]] · [[98-必备单词总表#^w338|imply]] · [[98-必备单词总表#^w346|indicate]] · [[98-必备单词总表#^w374|interpret]] · [[98-必备单词总表#^w383|issue]]
> [[98-必备单词总表#^w396|limit]] · [[98-必备单词总表#^w420|measure]] · [[98-必备单词总表#^w430|misconception]] · [[98-必备单词总表#^w542|rationale]] · [[98-必备单词总表#^w554|recognize]] · [[98-必备单词总表#^w587|reveal]]
> [[98-必备单词总表#^w630|significant]] · [[98-必备单词总表#^w631|similar]] · [[98-必备单词总表#^w643|solution]] · [[98-必备单词总表#^w647|specific]] · [[98-必备单词总表#^w733|valid]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

### 4.3 Lambda 的答案（P30）⭐⭐⭐


> [!important] So what in Lambda
> - **All data is eventually represented in the batch and serving layer view** — 所有数据最终都会体现在 batch layer 和 serving layer 的视图中
> - **Approximation in speed layer are continually corrected or eventual accuracy** — speed layer 中的近似值会不断被修正，达到最终准确

> [!tip] 小白理解
> Speed layer 先给出「大概对」的快速结果，Batch layer 慢慢算出「精确」结果覆盖它。所以最终答案是准确的——这就是 Lambda 的精髓。


---


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **所有数据最终进 batch/serving 变准确，速度层近似值被修正**，别答成"只靠速度层"。
> - **兼顾实时和准确**，别答成"牺牲准确换实时"。


> [!tip] 💡 知识点
> **大白话**：Lambda 的答案——所有数据最终都会进到 batch/serving 层视图（保证最终准确），速度层的近似值会不断被修正（最终精确）。这样兼顾了实时和准确。
> **生活类比**：先给你一个「大约数」（速度层实时），等你查完账本（批处理层）再给你「精确数」修正——又快又准。
> **为什么重要**：这是 Lambda 如何解决 CAP 难题的核心答案，必考。
> **记忆口诀**：最终进视图修正，实时又准确。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w010|accurate]] · [[98-必备单词总表#^w029|alternative]] · [[98-必备单词总表#^w039|approximation]] · [[98-必备单词总表#^w125|conclude]] · [[98-必备单词总表#^w143|continually corrected]] · [[98-必备单词总表#^w144|continue]]
> [[98-必备单词总表#^w151|correct]] · [[98-必备单词总表#^w204|derive]] · [[98-必备单词总表#^w246|ensure]] · [[98-必备单词总表#^w259|eventual accuracy]] · [[98-必备单词总表#^w264|exactly]] · [[98-必备单词总表#^w287|final]]
> [[98-必备单词总表#^w297|follow]] · [[98-必备单词总表#^w489|pattern]] · [[98-必备单词总表#^w580|result]] · [[98-必备单词总表#^w597|sample]] · [[98-必备单词总表#^w743|verify]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

## 5. Storm 实时计算

### 5.1 Storm 是什么（P31、P32）


**Storm：** Distributed and fault-tolerance real-time computation — 分布式、容错的实时计算

**Use case（P32）：**

- Twitter — 用 Apache Storm 处理 Publisher Analytics products，处理每一条推文和点击，深度集成到 Twitter 基础设施。
- NaviSite — 用 Storm 做事件日志监控 / 审计，每条日志经过 Storm 用正则表达式检查，匹配则存数据库。
- Wego — 新加坡旅行元搜索引擎，Storm 帮助搜索实时数据、解决并发问题、为最终用户找到最佳匹配。


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **distributed + fault-tolerant + real-time computation**，别漏 fault-tolerant。
> - **Twitter 用它**，别记成别的公司。


> [!tip] 💡 知识点
> **大白话**：Storm 是一个分布式、容错的实时计算系统，Twitter 用它处理每一条推文和点击（Publisher Analytics）。
> **生活类比**：像一条 24 小时不停的流水线，推文一条条进来实时处理，坏了一个工位也不停工。
> **为什么重要**：Storm = distributed + fault-tolerant + real-time computation，Twitter 案例是考点。
> **记忆口诀**：分布式、容错、实时计算系统。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w024|algorithm]] · [[98-必备单词总表#^w105|command]] · [[98-必备单词总表#^w122|compute]] · [[98-必备单词总表#^w130|configure]] · [[98-必备单词总表#^w223|domain]] · [[98-必备单词总表#^w266|execute]]
> [[98-必备单词总表#^w364|instance]] · [[98-必备单词总表#^w411|manage]] · [[98-必备单词总表#^w428|metasearch engine]] · [[98-必备单词总表#^w458|operate]] · [[98-必备单词总表#^w503|platform]] · [[98-必备单词总表#^w519|process]]
> [[98-必备单词总表#^w528|publisher analytics]] · [[98-必备单词总表#^w548|real-time computation]] · [[98-必备单词总表#^w660|Storm]] · [[98-必备单词总表#^w683|system]] · [[98-必备单词总表#^w722|typical]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

### 5.2 核心概念（P33-P38）⭐⭐⭐


**Storm topology（P33）：** A Storm topology is a **graph of computation**（计算图）

- Graph contains **nodes and edges** — 图包含节点和边
- Nodes model **processing logic** (i.e., transformation over its input) — 节点建模处理逻辑（对输入的转换）
- Directed edges indicate **communication between nodes** — 有向边表示节点间通信
- No limitations on the topology — 一个节点可有多个入边和出边
- Storm processes topologies in a **distributed and reliable** fashion — 以分布式、可靠方式处理拓扑

**四个核心概念：**

| 概念 | 英文 | 解释 |
|---|---|---|
| 流 | Streams（P35） | Unbounded sequence of **tuples**（无界的元组序列） |
| 元组 | Tuple | 数据流中的基本单位 |
| 喷口 | Spouts（P36） | **Source of streams**（流的来源），产生数据 |
| 螺栓 | Bolts（P37） | Processes input streams and produces new streams — 处理输入流并产生新流；可实现 filters, aggregation, join 等函数 |
| 拓扑 | Topology（P38） | Network of spouts and bolts — defines how tuples flow through a Storm application — spout 和 bolt 组成的网络，定义元组如何在应用中流动 |


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **spout 产生流、bolt 处理流**，别对调这两个角色。
> - **topology 是由 spout 和 bolt 组成的图**，tuple 是里面流动的数据单元，别混。


> [!tip] 💡 知识点
> **大白话**：Storm 的核心是一张「拓扑图」（topology）——由 spout（数据源，产生流）和 bolt（处理单元，过滤/聚合/join）组成，数据以 tuple（元组）的形式在图中流动。
> **生活类比**：像自来水系统——spout 是水源（水龙头），bolt 是各级过滤器和处理站，tuple 是一滴滴水，整个管网就是 topology。
> **为什么重要**：spout/bolt/stream/tuple/topology 五个概念必考，要能说出各自作用。
> **记忆口诀**：Spout 出流、Bolt 处理、Tuple 传数、Topology 组图。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w023|aggregation]] · [[98-必备单词总表#^w050|attribute]] · [[98-必备单词总表#^w074|bolt]] · [[98-必备单词总表#^w079|build]] · [[98-必备单词总表#^w086|capture]] · [[98-必备单词总表#^w117|complex]]
> [[98-必备单词总表#^w119|component]] · [[98-必备单词总表#^w141|contain]] · [[98-必备单词总表#^w161|create]] · [[98-必备单词总表#^w202|denote]] · [[98-必备单词总表#^w211|directed edge]] · [[98-必备单词总表#^w226|duplicate]]
> [[98-必备单词总表#^w234|edge]] · [[98-必备单词总表#^w237|element]] · [[98-必备单词总表#^w241|emit]] · [[98-必备单词总表#^w286|filter]] · [[98-必备单词总表#^w295|flow]] · [[98-必备单词总表#^w302|generate]]
> [[98-必备单词总表#^w309|graph of computation]] · [[98-必备单词总表#^w314|handle]] · [[98-必备单词总表#^w347|individual]] · [[98-必备单词总表#^w359|input]] · [[98-必备单词总表#^w385|join]] · [[98-必备单词总表#^w424|message]]
> [[98-必备单词总表#^w446|node]] · [[98-必备单词总表#^w469|output]] · [[98-必备单词总表#^w502|pipeline]] · [[98-必备单词总表#^w518|procedure]] · [[98-必备单词总表#^w521|processing logic]] · [[98-必备单词总表#^w523|produce]]
> [[98-必备单词总表#^w553|receive]] · [[98-必备单词总表#^w563|relation]] · [[98-必备单词总表#^w592|role]] · [[98-必备单词总表#^w620|sequence]] · [[98-必备单词总表#^w645|source]] · [[98-必备单词总表#^w652|spout]]
> [[98-必备单词总表#^w663|stream]] · [[98-必备单词总表#^w670|submit]] · [[98-必备单词总表#^w703|topology]] · [[98-必备单词总表#^w705|track]] · [[98-必备单词总表#^w717|trigger]] · [[98-必备单词总表#^w721|tuple]]
> [[98-必备单词总表#^w724|unique]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

### 5.3 分布式执行（P39-P41）


- Word count topology — 用拓扑做词频统计（P39）。
- Simple topology — 简单拓扑（P40）。
- **Topology（P41）**：Spouts and bolts execute as **many tasks across the cluster** or in distributed manner — spout 和 bolt 作为多个任务在集群中分布式执行

---


> [!warning] ⚠️ 易混点（最容易考错的地方）
> - **spout/bolt 作为多个 task 分布式并行执行**，别答成"单机执行"。
> - **别和 topology 概念混**：topology 是图，task 是执行单元。


> [!tip] 💡 知识点
> **大白话**：拓扑里的 spout 和 bolt 会作为很多任务（tasks）在集群里分布式并行执行；课件给了词频统计拓扑和简单拓扑的例子。
> **生活类比**：像把一条流水线复制很多份同时开工——每个工位（bolt）有多个工人（task）并行干活，速度快。
> **为什么重要**：理解 topology 是分布式执行的，呼应 Storm 的 distributed 特性。
> **记忆口诀**：拓扑拆成任务，集群并行执行。


> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w189|decentralized]] · [[98-必备单词总表#^w214|distribute]] · [[98-必备单词总表#^w215|distributed and reliable]] · [[98-必备单词总表#^w403|local]] · [[98-必备单词总表#^w445|network]] · [[98-必备单词总表#^w478|parallel]]
> [[98-必备单词总表#^w562|region]] · [[98-必备单词总表#^w760|worker]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

## 6. Stream Grouping（必考）

**问题（P42）：** When a tuple is emitted which task does it go to? — 元组发出后去哪个任务？

**四种分组（P43）⭐⭐⭐：**

| 分组 | 英文 | 课件解释 | 中文记忆 |
|---|---|---|---|
| 洗牌分组 | Shuffle grouping | pick a random task — 随机选一个任务 | 随机分配 |
| 字段分组 | Fields grouping | consistent hashing on a subset of tuple fields — 对元组字段子集做一致性哈希 | 按字段走 |
| 全部分组 | All grouping | send to all tasks — 发给所有任务 | 广播 |
| 全局分组 | Global grouping | pick task with lowest id — 选 id 最小的任务 | 都给最小 id |

**细节：**

- **Shuffle grouping（P44）**：tuples are randomly distributed to bolts so that each task gets an equal number of tuples — 随机分布，每个任务得到相等数量的元组
- **Field grouping（P45）**：tuples are first partitioned by the fields specified. Those in the same partition are always sent to the same bolt — 按指定字段分区，同分区的总发往同一个 bolt
- **Global grouping（P46）**：all the tuples go to the same bolt instance. Bolt with the lowest ID gets all the tuples — 所有元组去同一个 bolt 实例（ID 最小的）
- **All grouping（P47）**：tuples are replicated across all the tasks of the bolt. There will be multiple copies of the tuples — 元组复制到 bolt 的所有任务，有多个副本
> [!tip] 🔤 本节词汇（点词看中文意思 + 音标）
> [[98-必备单词总表#^w026|all grouping]] · [[98-必备单词总表#^w038|appropriate]] · [[98-必备单词总表#^w099|classify]] · [[98-必备单词总表#^w135|consistent hashing]] · [[98-必备单词总表#^w221|divide]] · [[98-必备单词总表#^w241|emit]]
> [[98-必备单词总表#^w284|field]] · [[98-必备单词总表#^w285|fields grouping]] · [[98-必备单词总表#^w306|global grouping]] · [[98-必备单词总表#^w310|group]] · [[98-必备单词总表#^w406|lowest id]] · [[98-必备单词总表#^w437|multiple]]
> [[98-必备单词总表#^w438|multiple copies]] · [[98-必备单词总表#^w462|order]] · [[98-必备单词总表#^w539|random task]] · [[98-必备单词总表#^w540|range]] · [[98-必备单词总表#^w569|replicate]] · [[98-必备单词总表#^w595|rule]]
> [[98-必备单词总表#^w607|scheme]] · [[98-必备单词总表#^w613|segment]] · [[98-必备单词总表#^w614|select]] · [[98-必备单词总表#^w628|shuffle]] · [[98-必备单词总表#^w629|shuffle grouping]] · [[98-必备单词总表#^w651|split]]
> [[98-必备单词总表#^w664|stream grouping]] · [[98-必备单词总表#^w672|subset]] · [[98-必备单词总表#^w680|switch]] · [[98-必备单词总表#^w704|total]] · [[98-必备单词总表#^w739|various]]
> 📖 [[05-Lambda架构与Storm#8. 本章必备单词表|回到本章单词表]]

---

## 7. 考试怎么考

> [!question] Q1（核心题）
> **What is the Lambda Architecture? Describe its three layers.**
> 思路：Lambda 是结合批处理和实时处理的通用、可扩展、容错架构。Batch layer 预计算全部数据的 batch view（准确）；Speed layer 用增量计算处理最近数据（快速、临时）；Serving layer 加载 batch view 供只读查询。

> [!question] Q2（公式题）
> **Explain query = function(all data) and how Lambda achieves it with low latency.**
> 思路：理想是对所有数据跑函数得到答案。Lambda 用 batch layer 预计算 batch view = function(all data)，serving layer 查询 batch view，speed layer 补充最近数据，从而低延迟。

> [!question] Q3（判断题）
> **True or False: In Lambda, the speed layer results are final and never corrected.**
> 答案：**False**。课件 P30 说 speed layer 的近似值会被 batch layer 不断修正，达到最终准确。

> [!question] Q4（概念题）
> **Explain spout, bolt and topology in Storm.**
> 思路：Spout 是流的来源；Bolt 处理输入流产生新流（可做 filter/aggregation/join）；Topology 是 spout 和 bolt 组成的计算图，定义元组如何流动。

> [!question] Q5（对比题）
> **Differentiate shuffle grouping from fields grouping.**
> 思路：Shuffle 随机分配元组，每个任务数量相等；Fields 按指定字段分区，相同字段值的元组总去同一个 bolt（一致性哈希）。

> [!question] Q6（理解题）
> **Why is the "2 out of 3" CAP rule a misconception?**
> 思路：因为网络分区不可避免，P 是必须的；且 C 和 A 不是二元的，AP 和 CP 系统都能提供一定程度的一致性和可用性。

---

## 8. 本章必备单词表

> [!tip] 已按 A→Z 排序。点「出现位置」跳到正文对应知识点。

| English | 中文 | 记忆提示（小白版） | 出现位置（点击跳转） |
|---|---|---|---|
| [[98-必备单词总表#^w010\|accurate ⭐]] | 准确的 | accurate 准确 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w011\|achieve]] | 实现 | achieve 达成 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w013\|acquire]] | 获得 | acquire 获得 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w015\|adapt]] | 适应 | adapt 调整 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w016\|address ⭐]] | 处理/解决 | address 处理 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w019\|advantage ⭐]] | 优势 | advantage 优点 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w020\|affect]] | 影响 | affect 影响 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w023\|aggregation ⭐]] | 聚合 | 汇总 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w024\|algorithm ⭐]] | 算法 | algorithm 算法 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w026\|all grouping ⭐]] | 全部分组 | all 全部 广播 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w029\|alternative ⭐]] | 替代方案 | alternate 交替 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w030\|analysis ⭐]] | 分析 | analysis 分析 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w034\|append only ⭐]] | 只追加 | append 追加 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w036\|apply]] | 应用 | apply 应用 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w037\|approach ⭐]] | 方法 | approach 靠近 → 方法 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w038\|appropriate]] | 恰当的 | appropriate 合适 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w039\|approximation ⭐]] | 近似 | approximate 近似 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w041\|arbitrary function]] | 任意函数 | arbitrary 任意的 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w047\|assume]] | 假设 | assume 假定 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w050\|attribute]] | 属性 | attribute 属性 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w053\|availability ⭐]] | 可用性 | available | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w054\|available ⭐]] | 可用的 | avail 有用 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w055\|avoid]] | 避免 | avoid 避开 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w060\|base ⭐]] | 基础 | base 基础 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w063\|batch ⭐]] | 批 | batch 一批 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w064\|batch layer ⭐]] | 批处理层 | batch 批 + layer | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w066\|batch view ⭐]] | 批处理视图 | batch + view | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w067\|benefit ⭐]] | 好处 | bene 好 + fit | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w071\|binary decision]] | 二元决策 | binary 二元的 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w074\|bolt ⭐]] | 螺栓/处理单元 | 处理 stream | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w075\|bound ⭐]] | 界限/绑定 | bound 边界 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w079\|build ⭐]] | 构建 | build 建造 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w083\|capable ⭐]] | 有能力的 | capable 能够 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w085\|CAP theorem ⭐]] | CAP 定理 | C+A+P | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w086\|capture ⭐]] | 捕获 | capture 抓取 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w092\|challenge ⭐]] | 挑战 | challenge 挑战 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w095\|choose ⭐]] | 选择 | choose 选择 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w096\|claim ⭐]] | 声称 | claim 声称 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w099\|classify]] | 分类 | class 类别 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w104\|combine ⭐]] | 组合 | combine 结合 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w105\|command]] | 命令 | command 命令 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w116\|complete ⭐]] | 完成 | complete 完整 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w117\|complex ⭐]] | 复杂的 | complex 复杂 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w119\|component ⭐]] | 组件 | component 组件 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w122\|compute ⭐]] | 计算 | compute 计算 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w124\|concept ⭐]] | 概念 | concept 概念 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w125\|conclude]] | 得出结论 | conclude 结束 → 结论 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w129\|condition ⭐]] | 条件 | condition 条件 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w130\|configure]] | 配置 | configure 配置 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w133\|consistency ⭐]] | 一致性 | consistent | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w134\|consistent ⭐]] | 一致的 | con + sist 站在一起 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w135\|consistent hashing ⭐]] | 一致性哈希 | consistent + hashing | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w137\|constrain]] | 约束 | constrain 限制 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w140\|consume]] | 消耗 | consume 消耗 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w141\|contain]] | 包含 | contain 容纳 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w142\|context]] | 背景 | con + text | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w143\|continually corrected]] | 不断修正 | continual 持续的 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w144\|continue ⭐]] | 继续 | continue 继续 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w147\|control ⭐]] | 控制 | control 控制 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w150\|convert]] | 转换 | convert 转变 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w151\|correct ⭐]] | 修正/正确的 | correct 改正 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w153\|correspond ⭐]] | 对应 | correspond 相符 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w157\|CP / AP / CA]] | 三种系统 | 三选二 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w161\|create ⭐]] | 创建 | create 创造 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w164\|critical ⭐]] | 关键的 | critical 关键 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w166\|current ⭐]] | 当前的 | current 当前 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w181\|data model ⭐]] | 数据模型 | data + model | [[#2.1 数据模型（P4）\|数据模型]] |
| [[98-必备单词总表#^w189\|decentralized]] | 去中心化的 | de + centralized | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |
| [[98-必备单词总表#^w190\|decide]] | 决定 | decide 决定 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w195\|define ⭐]] | 定义 | define 定义 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w196\|degree]] | 程度 | 连续谱 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w197\|delay ⭐]] | 延迟 | delay 耽搁 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w198\|deliver ⭐]] | 交付 | deliver 递送 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w200\|demonstrate]] | 演示 | demo 演示 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w201\|denormalized table]] | 非规范化表 | de + normalized | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w202\|denote]] | 表示 | denote 指示 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w204\|derive]] | 推导 | derive 引出 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w206\|design ⭐]] | 设计 | design 设计 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w207\|determine ⭐]] | 确定 | determine 决定 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w208\|develop ⭐]] | 开发 | develop 发展 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w210\|difference ⭐]] | 区别 | differ 不同 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w211\|directed edge]] | 有向边 | directed 有向的 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w214\|distribute ⭐]] | 分发 | distribute 分配 | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |
| [[98-必备单词总表#^w215\|distributed and reliable]] | 分布式且可靠 | distributed + reliable | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |
| [[98-必备单词总表#^w221\|divide]] | 划分 | divide 分割 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w223\|domain ⭐]] | 领域 | domain 域 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w226\|duplicate ⭐]] | 重复的 | duplicate 复制 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w234\|edge ⭐]] | 边 | 图中的线 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w237\|element ⭐]] | 元素 | element 要素 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w238\|eliminate]] | 消除 | eliminate 排除 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w241\|emit]] | 发出 | 发出 tuple | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w241\|emit ⭐]] | 发出 | emit 发出 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w242\|emphasize]] | 强调 | emphasis 重点 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w243\|enable ⭐]] | 使能够 | en + able | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w244\|encounter]] | 遇到 | en + counter | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w245\|enhance]] | 增强 | enhance 提高 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w246\|ensure ⭐]] | 确保 | en + sure | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w248\|entity ⭐]] | 实体 | entity 实体 | [[#2.1 数据模型（P4）\|数据模型]] |
| [[98-必备单词总表#^w253\|evaluate ⭐]] | 评估 | evaluate 评价 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w259\|eventual accuracy]] | 最终准确 | eventual 最终 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w261\|evidence ⭐]] | 证据 | evidence 证据 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w264\|exactly]] | 确切地 | exact 准确 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w265\|exceed]] | 超过 | exceed 超出 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w266\|execute ⭐]] | 执行 | execute 执行 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w267\|exist]] | 存在 | exist 存在 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w268\|expand ⭐]] | 扩展 | expand 扩张 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w269\|experience]] | 经验 | experience 经历 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w270\|explain ⭐]] | 解释 | explain 说明 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w273\|express]] | 表达 | express 表达 | [[#2.1 数据模型（P4）\|数据模型]] |
| [[98-必备单词总表#^w274\|extend]] | 扩展 | extend 延伸 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w280\|fault tolerance ⭐]] | 容错 | fault + tolerance | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w281\|feature ⭐]] | 特征 | feature 特征 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w283\|fetch]] | 取回 | fetch 取来 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w284\|field ⭐]] | 字段 | field 字段 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w285\|fields grouping ⭐]] | 字段分组 | fields 字段 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w286\|filter ⭐]] | 过滤 | 筛选 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w287\|final ⭐]] | 最终的 | final 最后 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w292\|flat file]] | 平面文件 | flat 平 + file | [[#2.1 数据模型（P4）\|数据模型]] |
| [[98-必备单词总表#^w295\|flow ⭐]] | 流 | flow 流动 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w297\|follow]] | 遵循 | follow 跟随 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w298\|format ⭐]] | 格式 | format 格式 | [[#2.1 数据模型（P4）\|数据模型]] |
| [[98-必备单词总表#^w301\|function ⭐]] | 函数/功能 | function 功能 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w302\|generate ⭐]] | 生成 | generate 产生 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w303\|generic]] | 通用的 | generic 通用 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w306\|global grouping ⭐]] | 全局分组 | global 全局 最小 id | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w309\|graph of computation]] | 计算图 | graph 图 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w310\|group ⭐]] | 分组 | group 组 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w314\|handle ⭐]] | 处理 | handle 把手 → 掌控 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w326\|historic ⭐]] | 历史的 | history 历史 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w327\|historic processing]] | 历史处理 | historic 历史的 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w329\|human mistake]] | 人为错误 | human + mistake | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w331\|hybrid approach ⭐]] | 混合方法 | hybrid 混合 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w333\|identify ⭐]] | 识别 | identify 认出 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w334\|ignore]] | 忽略 | ignore 忽视 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w335\|immutable ⭐]] | 不可变的 | im 不 + mutable 可变 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w336\|impact ⭐]] | 影响 | impact 冲击 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w337\|implement ⭐]] | 实现 | implement 实施 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w338\|imply]] | 暗示 | imply 隐含 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w339\|improve]] | 改善 | improve 改进 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w340\|include ⭐]] | 包括 | include 包含 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w344\|incremental computation ⭐]] | 增量计算 | incremental 增量的 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w345\|index ⭐]] | 索引 | 加速查询 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w346\|indicate ⭐]] | 表明 | indicate 指示 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w347\|individual ⭐]] | 个体 | individual 个人', | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w359\|input ⭐]] | 输入 | input 输入 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w364\|instance]] | 实例 | instance 实例 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w365\|integrate ⭐]] | 整合 | integrate 集成 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w371\|intermediate data]] | 中间数据 | intermediate 中间的 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w374\|interpret]] | 解读 | interpret 解释 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w378\|introduce]] | 引入 | introduce 介绍 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w380\|involve ⭐]] | 涉及 | involve 包含 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w383\|issue ⭐]] | 问题 | issue 议题 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w385\|join]] | 连接 | 跨流关联 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w392\|Lambda Architecture ⭐]] | Lambda 架构 | λ 形状 两条路汇合 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w395\|layer ⭐]] | 层 | layer 层 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w396\|limit ⭐]] | 限制 | limit 限制 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w403\|local ⭐]] | 本地的 | local 本地 | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |
| [[98-必备单词总表#^w406\|lowest id]] | 最小 id | lowest 最低 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w407\|low latency ⭐]] | 低延迟 | low + latency | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w410\|maintain]] | 维护 | maintain 保持 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w411\|manage]] | 管理 | manage 管理 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w416\|master data set ⭐]] | 主数据集 | master 主 + data set | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w419\|materialize]] | 物化 | material 物质 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w420\|measure ⭐]] | 衡量 | measure 测量 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w421\|mechanism ⭐]] | 机制 | mechanism 机制 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w422\|memory]] | 内存 | memory 记忆 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w424\|message ⭐]] | 消息 | message 消息 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w428\|metasearch engine]] | 元搜索引擎 | meta 元 + search | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w429\|method ⭐]] | 方法 | method 方法 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w430\|misconception ⭐]] | 误解 | mis 错 + conception | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w431\|model ⭐]] | 模型 | model 模型 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w433\|modify]] | 修改 | modify 修改 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w435\|monitor ⭐]] | 监控 | monitor 监控 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w437\|multiple ⭐]] | 多个 | multi 多 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w438\|multiple copies]] | 多个副本 | multiple 多个 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w441\|mutable]] | 可变的 | mutate 变化 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w442\|Nathan Marz]] | 人名 | Lambda 提出者 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w445\|network ⭐]] | 网络 | network 网络 | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |
| [[98-必备单词总表#^w446\|node ⭐]] | 节点 | 图中的点 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w452\|obtain]] | 获得 | obtain 获得 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w453\|offer]] | 提供 | offer 提供 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w458\|operate ⭐]] | 运行 | operate 运作 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w461\|option ⭐]] | 选项 | option 选择 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w462\|order ⭐]] | 顺序 | order 顺序 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w469\|output ⭐]] | 输出 | output 输出 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w473\|overhead ⭐]] | 开销 | over 上 + head | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w475\|overview]] | 概览 | over 全部 + view | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w477\|pageview]] | 页面浏览量 | page + view | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w478\|parallel ⭐]] | 并行 | parallel 平行 | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |
| [[98-必备单词总表#^w486\|partition ⭐]] | 分区 | part 部分 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w488\|partition tolerance ⭐]] | 分区容错 | partition + tolerance | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w489\|pattern]] | 模式 | pattern 模式 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w499\|phase ⭐]] | 阶段 | phase 阶段 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w502\|pipeline ⭐]] | 流水线 | pipe 管 + line | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w503\|platform ⭐]] | 平台 | platform 平台 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w509\|pre-compute ⭐]] | 预计算 | pre + compute | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w510\|predict]] | 预测 | pre 先 + dict | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w512\|prepare]] | 准备 | prepare 预备 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w513\|present]] | 呈现 | present 呈现 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w515\|preserve]] | 保留 | preserve 保存 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w517\|priority]] | 优先级 | prior 优先 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w518\|procedure]] | 过程 | procedure 程序 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w519\|process ⭐]] | 处理 | process 过程 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w521\|processing logic]] | 处理逻辑 | processing + logic | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w523\|produce ⭐]] | 产生 | produce 生产 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w525\|prone to error]] | 易出错 | prone 易于 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w526\|provide ⭐]] | 提供 | provide 提供 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w528\|publisher analytics]] | 发布者分析 | publisher 发布者 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w533\|query ⭐]] | 查询 | query 查询 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w538\|random read/write ⭐]] | 随机读写 | random 随机 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w539\|random task]] | 随机任务 | random 随机 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w540\|range ⭐]] | 范围 | range 范围 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w541\|rate]] | 速率 | rate 比率 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w542\|rationale]] | 理由 | rational 理性 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w543\|RDBMS]] | 关系数据库管理系统 | Relational DBMS | [[#2.1 数据模型（P4）\|数据模型]] |
| [[98-必备单词总表#^w544\|read ⭐]] | 读取 | read 读 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w545\|read only]] | 只读 | read + only | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w548\|real-time computation ⭐]] | 实时计算 | real-time + computation | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w550\|real-time processing ⭐]] | 实时处理 | real-time | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w551\|real-time view ⭐]] | 实时视图 | real-time + view | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w553\|receive]] | 接收 | receive 收到 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w554\|recognize]] | 识别 | recognize 认出 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w555\|record ⭐]] | 记录 | record 记录 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w557\|reduce ⭐]] | 减少 | reduce 减少 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w562\|region]] | 区域 | region 区域 | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |
| [[98-必备单词总表#^w563\|relation]] | 关系 | relate 关联 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w569\|replicate ⭐]] | 复制 | 多个副本 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w571\|represent ⭐]] | 表示 | represent 代表 | [[#2.1 数据模型（P4）\|数据模型]] |
| [[98-必备单词总表#^w572\|request]] | 请求 | request 请求 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w573\|require ⭐]] | 需要 | require 要求 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w576\|respond ⭐]] | 响应 | respond 回应 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w580\|result ⭐]] | 结果 | result 结果 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w582\|retain]] | 保留 | retain 保持 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w587\|reveal ⭐]] | 揭示 | reveal 揭露 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w592\|role ⭐]] | 角色 | role 角色 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w595\|rule ⭐]] | 规则 | rule 规则 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w597\|sample]] | 样本 | sample 样品 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w600\|scalable ⭐]] | 可扩展的 | scale + able | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w601\|scale ⭐]] | 规模/扩展 | scale 规模 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w605\|scenario ⭐]] | 场景 | scenario 情景 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w607\|scheme]] | 方案 | scheme 计划 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w613\|segment]] | 段 | segment 分段 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w614\|select ⭐]] | 选择 | select 选择 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w620\|sequence ⭐]] | 序列 | sequence 顺序 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w621\|serving layer ⭐]] | 服务层 | serving 服务 + layer | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w628\|shuffle ⭐]] | 洗牌 | shuffle 洗牌 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w629\|shuffle grouping ⭐]] | 洗牌分组 | shuffle 洗牌 随机 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w630\|significant ⭐]] | 显著的 | significant 重大 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w631\|similar ⭐]] | 相似的 | similar 类似 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w634\|simultaneously]] | 同时地 | simultan 同时 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w637\|size ⭐]] | 大小 | size 尺寸 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w643\|solution ⭐]] | 解决方案 | solve 解决 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w645\|source ⭐]] | 来源 | source 源头 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w647\|specific ⭐]] | 具体的 | specific 特定 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w650\|speed layer ⭐]] | 速度层 | speed 速度 + layer | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w651\|split]] | 分割 | split 切开 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w652\|spout ⭐]] | 喷口/数据源 | 产生 stream | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w653\|stable ⭐]] | 稳定的 | stable 稳固 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w655\|state ⭐]] | 状态 | state 状态 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w658\|storage ⭐]] | 存储 | storage 存储 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w660\|Storm ⭐]] | Storm 实时计算框架 | 暴风 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w663\|stream ⭐]] | 流 | 数据流 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w663\|stream ⭐]] | 流 | stream 溪流 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w664\|stream grouping ⭐]] | 流分组 | stream + grouping | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w668\|structure ⭐]] | 结构 | structure 结构 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w670\|submit]] | 提交 | submit 提交 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w672\|subset]] | 子集 | sub 子 + set | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w676\|support ⭐]] | 支持 | support 支持 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w678\|suspend]] | 暂停 | suspend 暂停 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w680\|switch]] | 切换 | switch 开关 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w683\|system ⭐]] | 系统 | system 系统 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w688\|temporary ⭐]] | 临时的 | temporary 临时 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w692\|throughput ⭐]] | 吞吐量 | through 通过 + put | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w694\|time ⭐]] | 时间 | time 时间 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w702\|tolerate]] | 容忍 | tolerate 容忍 | [[#4.1 CAP 定理回顾（P26、P27）\|CAP回顾]] |
| [[98-必备单词总表#^w703\|topology ⭐]] | 拓扑 | 计算图 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w704\|total]] | 总计 | total 全部 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w705\|track]] | 跟踪 | track 追踪 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w712\|transform ⭐]] | 转换 | transform 转变 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w714\|transient ⭐]] | 临时的 | 短暂存在 | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w715\|transition]] | 过渡 | trans 跨 + ition | [[#3.3 Speed Layer 速度层（P16-P21、P25）⭐⭐⭐\|Speed层]] |
| [[98-必备单词总表#^w717\|trigger ⭐]] | 触发 | trigger 触发器 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w718\|trivial]] | 简单的 | 不复杂 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w721\|tuple ⭐]] | 元组 | 流的基本单位 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w722\|typical ⭐]] | 典型的 | typical 典型 | [[#5.1 Storm 是什么（P31、P32）\|Storm是什么]] |
| [[98-必备单词总表#^w724\|unique ⭐]] | 唯一的 | unique 唯一 | [[#5.2 核心概念（P33-P38）⭐⭐⭐\|Storm核心概念]] |
| [[98-必备单词总表#^w727\|update ⭐]] | 更新 | update 更新 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w728\|upgrade]] | 升级 | upgrade 升级 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w732\|utilize]] | 利用 | utilize 利用 | [[#1.1 定义（P2、P3）⭐⭐⭐\|Lambda定义]] |
| [[98-必备单词总表#^w733\|valid ⭐]] | 有效的 | valid 有效 | [[#4.2 常见误解（P28、P29）⭐⭐⭐\|CAP常见误解]] |
| [[98-必备单词总表#^w736\|value ⭐]] | 价值 | value 价值 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w739\|various ⭐]] | 各种的 | various 多样 | [[#6. Stream Grouping（必考）\|Stream分组]] |
| [[98-必备单词总表#^w743\|verify ⭐]] | 验证 | verify 核实 | [[#4.3 Lambda 的答案（P30）⭐⭐⭐\|Lambda的答案]] |
| [[98-必备单词总表#^w744\|version ⭐]] | 版本 | version 版本 | [[#2.2 不可变 vs 可变数据（P5-P7）\|不可变vs可变]] |
| [[98-必备单词总表#^w746\|view ⭐]] | 视图 | view 看 | [[#3.2 Serving Layer 服务层（P14、P15）\|Serving层]] |
| [[98-必备单词总表#^w752\|volume ⭐]] | 量 | volume 体积 | [[#3.1 三层概述（P8）⭐⭐⭐\|三层概述]] |
| [[98-必备单词总表#^w760\|worker ⭐]] | 工作节点 | work 工作 + er | [[#5.3 分布式执行（P39-P41）\|分布式执行]] |

---
## 9. 自检清单

- [ ] 我能说出 Lambda 三层：batch / speed / serving
- [ ] 我能解释 query = function(all data)
- [ ] 我知道 batch layer 准确、speed layer 快速且临时
- [ ] 我知道 speed layer 的近似值会被 batch layer 修正
- [ ] 我能说出 spout / bolt / topology / stream 分别是什么
- [ ] 我能分清四种 stream grouping
- [ ] 我知道「三选二」CAP 是常见误解，C 和 A 是连续谱

---

## 10. 费曼自测题（本章）

> [!abstract] 费曼自测题怎么用
> 真正的懂 = **能用大白话讲给别人听**。做法：
> 1. 看题目，先**自己出声说一遍**（假装讲给完全不懂的朋友听）。
> 2. 说完再点开「参考答案」对照。
> 3. 卡壳或说错的地方 = 你还没真懂，点链接回正文看费曼讲解。
>
> 别偷看答案！先说，再看，效果差十倍。

#### ⚡ 30 秒快问快答（本章）

**Q7.** Lambda 架构的三层叫什么？
**Q8.** Storm 里产生数据的叫啥、处理数据的叫啥？

> [!success] 点开对答案
> 7. Batch layer（批处理层）、Speed layer（速度层）、Serving layer（服务层）
> 8. Spout（产生流）、Bolt（处理流）

#### 🗣️ 费曼讲解题（把概念讲给别人听）

> [!question] F2：向朋友解释「为什么 CAP 里 P 是必选的」
> 先自己说 → 再看：[[05-Lambda架构与Storm#4.2 常见误解（P28、P29）⭐⭐⭐|费曼讲解]]
>
> **参考**：因为网络分区（断网、节点失联）在分布式系统里迟早会发生，你无法假装它不存在。所以必须在设计时就容忍它（P 必选），剩下只能在「数据一致」和「随时可用」之间取舍。

> [!question] F5：解释 Lambda 为什么要用「两层」而不是一层
> 先自己说 → 再看：[[05-Lambda架构与Storm#4.3 Lambda 的答案（P30）⭐⭐⭐|费曼讲解]]
>
> **参考**：因为「准」和「快」很难兼得。批处理层算全量数据、结果准但慢；速度层算最近数据、快但只是近似。两层结合，先用速度层给快速近似值，再用批处理层的精确值不断修正，就既快又准。

> [!question] F6：解释「不可变数据」为什么有好处
> 先自己说 → 再看：[[05-Lambda架构与Storm#2.2 不可变 vs 可变数据（P5-P7）|费曼讲解]]
>
> **参考**：数据写进去就不改，只追加新记录（像写日记，写错不涂改、另起一页更正）。这样原始数据永远保留，出问题随时能重算，还能追溯历史。

---

> [!question] 回到总目录
> 五章学完了，回到 [[00-总目录-MOC|总目录]] 复习，或看 [[98-必备单词总表#🎯 考前英文速记卡|考前速记卡]]。

