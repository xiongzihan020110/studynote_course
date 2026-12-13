# Assignment 2（Phase 2）第 2 章 中英对照 · 修订终稿

> 说明：本文件与 `XIONGZIHAN-ASSIGNMENT 2 - PHASE 2.docx` 修订终稿逐段对应。英文为提交稿原文，中文为逐段翻译，便于自查与答辩准备。中英术语首次出现处保留英文原词。

---

**ASSIGNMENT 2 – PHASE 2** ｜ 作业 2（第二阶段）

**Chapter 2: Literature Review and Problem Formulation** ｜ 第 2 章：文献综述与问题表述

**Missingness-Aware Few-Shot Transfer Learning for Multivariate Time-Series Forecasting under Cross-Regional Distribution Shifts: A PM2.5 Case Study** ｜ 面向跨区域分布偏移下多元时间序列预测的缺失感知小样本迁移学习：以 PM2.5 为案例

**Xiong Zihan｜1043 Data Science: Research and Analysis｜December 2026**

---

## 2. 文献综述与问题表述 / Literature Review and Problem Formulation

### 2.1 文献综述导论 / Introduction to the Literature Review

**EN.** Accurate PM2.5 forecasting remains difficult where monitoring stations have short records and incomplete sensor data. Phase 1 proposed addressing this by combining few-shot transfer learning with missingness-aware sequence modelling. This chapter examines the evidence on which that proposal rests, compares what previous studies achieved, and establishes what remains unresolved.

**中.** 在监测站历史记录较短、传感器数据不完整的地区，PM2.5 的准确预测依然困难。第一阶段（Phase 1）提出，将小样本迁移学习（few-shot transfer learning）与缺失感知的序列建模（missingness-aware sequence modelling）结合起来应对这一问题。本章考察该设想所依据的证据，比较已有研究取得的成果，并明确仍未解决的问题。

**EN.** Searches were run through Google Scholar and publisher platforms (ScienceDirect, SpringerLink, IEEE Xplore, Nature) with citation chaining, combining air-quality, transfer-learning and data-quality terms. The literature search covered the period from 2018 to 2026, with foundational sources retained where a concept originates in them. A total of 43 sources were included in this review, comprising peer-reviewed journal articles, conference papers, foundational books, preprints and publicly available datasets. The selected studies were critically evaluated according to three criteria: whether the transfer assumption is plausible for the data used, whether the evaluation prevents temporal and station-level leakage, and whether missingness is modelled as a property of the data-generating process rather than removed before modelling.

**中.** 检索通过 Google Scholar 及出版商平台（ScienceDirect、SpringerLink、IEEE Xplore、Nature）进行，并以引文追溯（citation chaining）补充；检索词涵盖空气质量、迁移学习与数据质量三类术语。文献检索时间范围为 2018 年至 2026 年；对于概念发端的奠基性文献，则不受此时间范围限制而予以保留。本综述共纳入 43 项来源，包括同行评审期刊论文、会议论文、奠基性专著、预印本与公开数据集。所选研究按三条标准进行批判性评价：一是迁移假设对所用数据是否成立；二是评价方案是否避免了时间穿越和站点层面的信息泄漏；三是缺失是否被建模为数据生成过程的属性，而非在建模前被直接清除。

### 2.2 关键概念与定义 / Key Concepts and Definitions

#### 2.2.1 多元时间序列预测 / Multivariate time-series forecasting

**EN.** Multivariate forecasting predicts co-evolving variables from their joint history. Let X_t denote the input vector in R^d at time t, L the look-back length and H the horizon; a model maps X_(t-L+1:t) to forecasts for t+1 to t+H. The target here is PM2.5 and the covariates are the other criteria pollutants and meteorological variables; because these are strongly cross-correlated, multivariate models dominate the literature (B. Zhang et al., 2022; Z. Zhang et al., 2024). The horizon also governs adequacy: at six hours persistence explains most variance, whereas at twenty-four hours the model must represent synoptic processes that no single station observes.

**中.** 多元预测依据协同变化的变量序列及其联合历史进行外推。设 X_t 表示 t 时刻 R^d 中的输入向量，L 为回看长度，H 为预测步长；模型将窗口 X_(t-L+1:t) 映射为 t+1 至 t+H 的预测值。本文的预测目标是 PM2.5，协变量为其他常规污染物与气象变量；由于这些变量之间高度互相关，多元模型在该领域占主导地位（B. Zhang et al., 2022; Z. Zhang et al., 2024）。预测步长同样决定模型的充分性：在 6 小时尺度上，持续性（persistence）即可解释大部分方差；而在 24 小时尺度上，模型必须表征任何单一站点都无法观测到的天气尺度过程。

#### 2.2.2 分布偏移与跨区域异质性 / Distribution shift and cross-regional heterogeneity

**EN.** Dataset shift is a difference between the joint distributions of training and deployment data (Quiñonero-Candela et al., 2009). Covariate shift changes the inputs while the conditional is stable; prior shift changes the target distribution; concept shift changes the conditional, and its temporal analogue is studied as concept drift (Gama et al., 2014). Air-quality data may exhibit all three types of distribution shift. Two cities differ in pollutant marginals because of emissions, industry and climate, and may differ in how precursors form secondary aerosol, so an identical NO2 reading implies a different PM2.5 level. The distinction matters because the alignment methods below act on marginals and leave concept shift untouched.

**中.** 数据集偏移（dataset shift）指训练数据与部署数据的联合分布之间存在差异（Quiñonero-Candela et al., 2009）。协变量偏移（covariate shift）改变输入而条件分布保持稳定；先验偏移（prior shift）改变目标分布；概念偏移（concept shift）改变条件分布本身，其时间维度上的对应形式被称为概念漂移（concept drift）（Gama et al., 2014）。空气质量数据可能同时呈现这三类分布偏移。两座城市因排放、产业与气候差异而在污染物边际分布上不同，也可能在前体物生成二次气溶胶的方式上不同，因此相同的 NO2 读数可能对应不同的 PM2.5 水平。这一区分之所以重要，是因为下文所述的对齐方法作用于边际分布，对概念偏移无能为力。

#### 2.2.3 迁移学习与领域自适应 / Transfer learning and domain adaptation

**EN.** A domain is a feature space with a marginal distribution, D = {X, P(X)}, and a task is a label space with a conditional, T = {Y, P(Y|X)}; transfer occurs when either differs (Pan & Yang, 2010; Zhuang et al., 2021), and Wilson and Cook (2020) separate shallow from deep adaptation. This project occupies a specific point in that space: the label space is shared and a few labelled target observations exist, so the problem is homogeneous, supervised and parameter-based. Sharing a feature space is an assumption rather than a given when two public datasets are combined, so Section 2.11 specifies how the variables are harmonised.

**中.** 领域（domain）是带有边际分布的特征空间，记为 D = {X, P(X)}；任务（task）是带有条件分布的标签空间，记为 T = {Y, P(Y|X)}；当二者之一发生变化时即发生迁移（Pan & Yang, 2010; Zhuang et al., 2021）。Wilson 与 Cook（2020）区分了浅层与深度自适应。本项目位于该分类体系中的特定位置：标签空间共享，且目标域存在少量带标签观测，因此问题属于同质、有监督、基于参数的迁移。然而，当两个公开数据集被合并使用时，"特征空间共享"是一个假设而非既定事实，故 2.11 节明确说明变量如何统一。

#### 2.2.4 小样本学习与元学习 / Few-shot learning and meta-learning

**EN.** Few-shot learning means learning from k labelled examples. Here k is the proportion of labelled observations available from the target training period, reported with the equivalent number of days, because consecutive observations are autocorrelated and are not independent evidence. Two commonly used strategies are considered: initialising on source data and fine-tuning on the k target examples, or training a model to be easy to fine-tune by exposing it to many related tasks (Finn et al., 2017; Nichol et al., 2018; Hospedales et al., 2022). The first does not guarantee that the source initialisation suits the target; the second presumes a task distribution that two regions may not supply.

**中.** 小样本学习指仅凭 k 个带标签样本进行学习。在本项目中，k 定义为目标域训练期内可用带标签观测所占的比例，并同时报告其对应的天数，因为相邻观测之间存在自相关，并非彼此独立的证据。本文考虑两种常用策略：其一，在源数据上初始化后在 k 个目标样本上微调（fine-tuning）；其二，通过让模型接触大量相关任务，训练出一个"易于微调"的模型（Finn et al., 2017; Nichol et al., 2018; Hospedales et al., 2022）。前者不能保证源域初始化适用于目标域；后者则预设了一个任务分布，而两个区域未必能够提供这样的分布。

#### 2.2.5 缺失机制与缺失模式 / Missingness mechanisms and patterns

**EN.** Rubin (1976) classified missingness as completely at random, at random given observed values, or not at random when it depends on the unobserved value (Little & Rubin, 2019). Sensor data may exhibit non-random missingness under certain operating conditions, and gaps are often temporally clustered, producing two patterns: random point missingness and block missingness, in which an unbroken interval is absent. Point gaps need local interpolation, whereas block gaps require state to be carried across a period in which no information arrives. Most benchmarks simulate the former, so their gains need not survive in operation.

**中.** Rubin（1976）将缺失划分为完全随机缺失、在给定已观测值下随机缺失，以及当缺失依赖于未观测值时的非随机缺失（Little & Rubin, 2019）。传感器数据在特定运行条件下可能呈现非随机缺失，且缺失往往在时间上聚集，形成两种模式：随机点缺失，以及连续区间整体缺失的块状缺失（block missingness）。点缺失需要局部插值，而块缺失要求模型在没有新信息到达的整个时段内保持状态传递。多数基准数据仅模拟前者，因此其性能提升在真实运行中未必成立。

### 2.3 理论与概念背景 / Theoretical and Conceptual Background

#### 2.3.1 跨域泛化的学习理论解释 / A learning-theoretic account of cross-domain generalisation

**EN.** Ben-David et al. (2010) bound target risk by source risk, the divergence between the two distributions and the error of the ideal joint hypothesis. Although the original bound was developed in a classification setting, it provides a useful conceptual basis for understanding cross-regional forecasting. Reducing divergence may facilitate transfer, but it does not guarantee improved target-domain performance, because alignment can succeed while no single hypothesis performs well on both domains. The joint error is unobservable, so the benefit of transfer must be measured against a target-only baseline trained on the same observations, which is why negative transfer is treated here as a reportable outcome rather than an anomaly.

**中.** Ben-David 等（2010）将目标域风险界定为源域风险、两个分布之间的散度，以及理想联合假设误差的函数。尽管该界最初是在分类设定下推导的，但它为理解跨区域预测提供了有用的概念基础。降低分布散度可能促进迁移，但并不保证目标域性能提升，因为对齐可以在没有任何单一假设能同时在这两个域上表现良好时"成功"。联合误差不可观测，因此迁移的收益必须与在同一批观测上训练的、仅用目标域数据的基线（target-only baseline）相比较——这正是本文将负迁移（negative transfer）视为需要报告的结果而非异常现象的原因。

#### 2.3.2 知识迁移的机制 / Mechanisms of knowledge transfer

**EN.** Three mechanisms recur. Parameter transfer initialises a target model with source weights and adapts them by gradient descent; it dominates air-quality transfer because it needs no architectural change (Ma et al., 2020; Tariq et al., 2021; Yao et al., 2024). Feature alignment adds a loss penalising divergence between representations, measured by second-order statistics in CORAL (Sun & Saenko, 2016) or by an adversarial classifier in DANN (Ganin et al., 2016). Instance reweighting is rare here because similarity in a ten-dimensional pollutant space is hard to estimate from few target points. All three assume a shared conditional, so where concept shift is present alignment can discard the region-specific relationship that distinguishes the domains.

**中.** 反复出现的机制有三类。参数迁移（parameter transfer）以源域权重初始化目标模型，再通过梯度下降进行调整；由于无需改动网络结构，它在空气质量迁移中占主导（Ma et al., 2020; Tariq et al., 2021; Yao et al., 2024）。特征对齐（feature alignment）增加一项惩罚表征间散度的损失，其度量方式在 CORAL 中为二阶统计量（Sun & Saenko, 2016），在 DANN 中为对抗分类器（Ganin et al., 2016）。样本重加权（instance reweighting）在此类问题中较少见，因为仅凭少量目标点难以估计十维污染物空间中的相似度。三类机制都假定条件分布共享，因此在存在概念偏移时，对齐可能丢弃区分两个区域的、区域特有的关系。

#### 2.3.3 缺失感知的表征学习 / Missingness-aware representation learning

**EN.** Two paradigms handle incomplete sequences. Impute-then-forecast estimates missing values first: BRITS imputes in both directions (Cao et al., 2018) and SAITS applies self-attention with a joint reconstruction objective (Du et al., 2023). Both reconstruct accurately, but the stages are optimised separately, so imputation error propagates and the imputer has no incentive to preserve what the forecaster needs. The end-to-end paradigm exposes missingness to the model directly: GRU-D (Che et al., 2018) incorporates masking indicators and elapsed-time information into a gated recurrent architecture, using trainable decay mechanisms that adjust missing input values towards their empirical means and reduce the influence of outdated hidden states.

**中.** 处理不完整序列有两种范式。先插补后预测（impute-then-forecast）先估计缺失值：BRITS 进行双向插补（Cao et al., 2018），SAITS 以联合重构目标应用自注意力（Du et al., 2023）。两者重构精度较高，但各阶段分别优化，插补误差会向下游传播，且插补器没有动机保留预测器真正需要的信息。端到端（end-to-end）范式则把缺失直接暴露给模型：GRU-D（Che et al., 2018）将掩码指示（masking indicators）与经过时间（elapsed-time）信息引入门控循环结构，通过可学习的衰减机制使缺失输入值逐步逼近其经验均值，并降低过时隐状态的影响。

**EN.** This carries an implication for transfer that the reviewed literature has not examined. The decay parameters are estimated from the source region's missingness pattern; if the target pattern differs, these parameters may be miscalibrated, and the missingness representation itself becomes part of the domain shift. Transferring a missingness-aware model therefore carries an additional, region-specific assumption about how data are lost that transferring a missingness-agnostic model does not.

**中.** 这对迁移带来一个本文所综述的文献尚未考察的推论。衰减参数是基于源区域的缺失模式估计的；若目标区域的缺失模式不同，这些参数可能失准，于是缺失表征本身就构成了领域偏移的一部分。因此，迁移一个缺失感知模型，比迁移一个与缺失无关的模型多携带了一项关于"数据如何丢失"的区域特有假设。

#### 2.3.4 序列结构及其归纳偏置 / Sequence architectures and their inductive biases

**EN.** Architecture encodes assumptions about temporal structure. Long short-term memory gates information across many steps (Hochreiter & Schmidhuber, 1997); it is sequential and therefore slow, but accommodates irregular spacing naturally. Temporal convolutional networks replace recurrence with dilated causal convolutions, parallelising over time at the cost of a fixed dependency length (Bai et al., 2018). Attention models weight every position and have been adapted through sparsity (Zhou et al., 2021) and to multi-horizon forecasting with static covariates (Lim et al., 2021); because Zeng et al. (2023) show that a one-layer linear model is competitive with Transformer forecasters, strong conventional baselines should be included. Reversible instance normalisation removes instance-specific location and scale (Kim et al., 2022), neutralising covariate shift in the first two moments but leaving shape and conditional shift intact.

**中.** 结构本身编码了对时间结构的假设。长短期记忆网络（LSTM）在多个时间步上对信息进行门控（Hochreiter & Schmidhuber, 1997），它按序计算因而较慢，但能自然容纳不规则的采样间隔。时序卷积网络（TCN）以膨胀因果卷积替代循环，从而在时间维度上并行，代价是依赖长度固定（Bai et al., 2018）。注意力模型对每个位置加权，并已通过稀疏化改进（Zhou et al., 2021）、并被扩展到带静态协变量的多步预测（Lim et al., 2021）；由于 Zeng 等（2023）证明单层线性模型在标准基准上可与 Transformer 类预测器竞争，因此应纳入强有力的传统基线。可逆实例归一化（RevIN）移除实例特有的位置与尺度（Kim et al., 2022），可消除前两阶矩上的协变量偏移，但保留形状与条件偏移。

#### 2.3.5 本项目的概念框架 / Conceptual framework of the proposed project

**EN.** Figure 2.1 assembles these elements: a missingness-aware encoder is pre-trained on a data-rich source region, adapted to a data-limited target region with a controlled proportion of its labels, and evaluated under simulated missingness against baselines and ablated variants. Three decisions follow: missingness is modelled end to end rather than imputed separately; the adaptation budget is an experimental variable rather than a fixed setting; and every transferred model is compared with a target-only model at the same k, since negative transfer can only be detected empirically.

**中.** 图 2.1 将这些要素组织起来：缺失感知编码器先在数据充足的源区域预训练，再以受控比例的标签量适应到数据有限的目标区域，并在模拟缺失条件下与基线及消融变体进行对比评估。由此产生三项设计决定：缺失以端到端方式建模，而非单独插补；适应预算（adaptation budget）作为实验变量而非固定设定；每个迁移模型都与相同 k 下的目标域单独训练模型比较，因为负迁移只能通过实证检测。

**图 2.1 / Figure 2.1.** 概念框架：源域预训练、小样本适应、缺失条件下评估与消融 ｜ Conceptual framework: source-domain pre-training, few-shot adaptation, evaluation under missingness, and ablation.

### 2.4 前人研究评述 / Review of Previous Studies

#### 2.4.1 单一区域内 PM2.5 预测的深度学习 / Deep learning for PM2.5 forecasting within a single region

**EN.** Surveys report a consistent picture: deep and hybrid models outperform statistical and shallow baselines, although reported accuracies are hard to compare because preprocessing, horizons and splits differ (Méndez et al., 2023; B. Zhang et al., 2022; Z. Zhang et al., 2024). Huang and Kuo (2018) coupled convolutional extraction with an LSTM; Yan et al. (2021) found that clustering Beijing stations before CNN-LSTM modelling helped; Qi et al. (2019), Wang et al. (2020) and Liang et al. (2018) exploited spatial structure through graph networks and multi-level attention; and Shi et al. (2026) proposed an adaptive spatiotemporal graph transformer for sparse monitoring data.

**中.** 综述类研究给出的结论较为一致：深度与混合模型优于统计模型和浅层基线，但由于预处理方式、预测步长与数据划分各不相同，所报告的精度难以横向比较（Méndez et al., 2023; B. Zhang et al., 2022; Z. Zhang et al., 2024）。Huang 与 Kuo（2018）将卷积特征提取与 LSTM 结合；Yan 等（2021）发现在 CNN-LSTM 建模前先对北京站点做时空聚类有助于提升效果；Qi 等（2019）、Wang 等（2020）与 Liang 等（2018）分别通过图网络与多层级注意力利用空间结构；Shi 等（2026）提出了面向非平稳、稀疏监测数据的自适应时空图 Transformer。

**EN.** These studies capture temporal and spatial dependence, but their evaluation limits the conclusions. Most train and test on held-out time from the same stations, so the test distribution is close to the training distribution by construction. Spatial models require the target station to be present in the graph at training time, and a newly commissioned monitor has no edges, so the spatial branch is unavailable in exactly the situation that motivates this project. Shi et al. (2026) model sparsity, but sparsity enters as something the architecture absorbs rather than as a condition whose severity is varied.

**中.** 这些研究确实刻画了时间与空间依赖，但其评价方案限制了结论的适用范围。多数研究在同一批站点上按时间切分训练集与测试集，因此测试分布天然接近训练分布。空间模型要求目标站点在训练时就已存在于图中，而新设立的监测站没有任何连边，于是恰恰在本项目所关注的场景中，空间分支无法使用。Shi 等（2026）对稀疏性进行了建模，但稀疏性是被结构"吸收"的，而不是作为严重程度可调、可报告的条件被对待。

#### 2.4.2 跨站点与跨区域迁移 / Transfer across stations and regions

**EN.** Ma et al. (2020) addressed the new-station problem with a transfer-learning stacked bidirectional LSTM that moved knowledge from established Anhui stations to stations with short records, reporting an average 35.21% RMSE reduction across three pollutants and discussing how the benefit depends on the length of the target record. Source and target share a province, emissions and climate, so divergence is small and the result does not indicate behaviour across countries; missingness is also absent from the design. Tariq et al. (2021) transferred a residual network between subway platforms, reporting an R-squared improvement of 42.84% and RMSE reductions up to 40%. This study most closely approximates a few-shot design, since performance was examined across data-availability levels; but an underground platform is a semi-closed environment in which ventilation dominates dispersion, and no measure of distributional distance is reported.

**中.** Ma 等（2020）以迁移学习堆叠双向 LSTM 解决新站点问题，把安徽已建站点的知识迁移到历史记录较短的站点，报告三种污染物的 RMSE 平均降低 35.21%，并讨论了收益如何依赖目标记录长度。但源域与目标域同处一省，共享排放特征与气候条件，分布散度较小，因而结果不能说明跨国情形；缺失亦未纳入设计。Tariq 等（2021）将残差网络在地铁站台之间迁移，报告 R² 提升 42.84%、RMSE 最多降低 40%。该研究最接近小样本设计，因为它考察了不同数据可用程度下的表现；但地下站台是通风主导扩散的半封闭环境，且研究未报告任何分布距离度量。

**EN.** Yao et al. (2024) proposed multi-source variational-mode transfer for stations with limited history, which reduces dependence on any one source. Variational mode decomposition is defined on continuous signals, so a series with block gaps must be filled first, and the decomposition must be recomputed per station. Recent work widens the geographic scope: Kristjanpoller et al. (2026) found transformer-based transfer competitive with panel econometric models at country level; Mazuruse et al. (2026) fine-tuned particle-swarm-optimised gradient boosting on 20% to 30% of target data for major African cities; and Seo et al. (2025) found that regional fine-tuning outperformed a global model at embassy sites. Each leaves a gap: aggregated series cannot support hourly operation, and the budget stays at a comfortable level rather than varying towards the data-scarce extreme.

**中.** Yao 等（2024）针对历史数据有限的站点提出多源变分模态迁移，降低了对单一源域的依赖。但变分模态分解定义在连续信号上，含块状缺失的序列必须先填补，且分解需按站点重新计算。近期研究进一步扩展了地理范围：Kristjanpoller 等（2026）发现基于 Transformer 的迁移在国家尺度的面板计量模型面前具有竞争力；Mazuruse 等（2026）以 20%–30% 的目标数据对非洲主要城市微调粒子群优化的梯度提升模型；Seo 等（2025）发现区域微调在大使馆站点优于全球统一模型。这些研究各自留下缺口：聚合序列无法支撑小时级运行，且预算始终停留在"较宽裕"的水平，没有向数据极度稀缺的一端推进。

#### 2.4.3 时间序列的小样本与元学习方法 / Few-shot and meta-learning approaches for time series

**EN.** Model-agnostic meta-learning learns an initialisation from which a few gradient steps yield good task-specific performance (Finn et al., 2017), and first-order variants such as Reptile reduce computational costs (Nichol et al., 2018); the family assumes a distribution over tasks (Hospedales et al., 2022). Iwata and Kumagai (2020) trained an attention-based model across 90 time-series datasets so that a forecast for a new series follows from a handful of observations, and Tian et al. (2021) transferred knowledge from multiple source cities to a data-scarce target city for traffic prediction. Both show that k-shot forecasting is feasible, but both work under relatively favourable distribution-shift conditions, and neither measures distributional distance or puts missing observations into the target support set.

**中.** 模型无关元学习（MAML）学习一个初始化，使得少量梯度步即可获得良好的任务特定性能（Finn et al., 2017）；Reptile 等一阶变体以参数差降低计算成本（Nichol et al., 2018）；该族方法假定存在任务分布（Hospedales et al., 2022）。Iwata 与 Kumagai（2020）在 90 个时间序列数据集上训练注意力模型，使新序列仅凭少量观测即可给出预测；Tian 等（2021）将多源城市的知识迁移至数据稀缺的目标城市以预测交通流量。两者都表明 k 样本预测可行，但都工作在相对有利的分布偏移条件下，且均未度量分布距离，也未把缺失观测引入目标域支持集。

**EN.** Two reviews frame the field: Shi et al. (2022) survey deep unsupervised adaptation for sensor time series and Furqon et al. (2026) review time-series adaptation more broadly, both identifying heterogeneous evaluation protocols and little work coupling adaptation with data quality.

**中.** 两篇综述勾勒了该领域：Shi 等（2022）综述面向传感器时间序列的深度无监督自适应，Furqon 等（2026）则更广泛地回顾时间序列自适应；两者都指出评价协议不统一，且将自适应与数据质量结合的工作很少。

#### 2.4.4 缺失感知建模及其与迁移的接口 / Missing-data-aware modelling and its interface with transfer

**EN.** Within machine learning, GRU-D showed that masking and elapsed-time channels let a recurrent network outperform imputation-based baselines on clinical prediction (Che et al., 2018), while imputation advanced separately through BRITS (Cao et al., 2018) and SAITS (Du et al., 2023). In air-quality practice, missingness is usually handled before modelling: B. Zhang et al. (2022) and Méndez et al. (2023) list data quality as a recurring constraint, the common remedies being deletion, filling and interpolation, with Shi et al. (2026) an exception. Two problems follow: imputation benchmarks score reconstruction rather than downstream forecast quality under transfer, and the simulated missingness is predominantly independent rather than clustered, so a model validated on random dropout is not thereby validated on block gaps.

**中.** 在机器学习内部，GRU-D 表明掩码与经过时间通道可使循环网络在临床预测上优于基于插补的基线（Che et al., 2018）；插补技术则沿 BRITS（Cao et al., 2018）与 SAITS（Du et al., 2023）独立发展。在空气质量实践中，缺失通常在建模前处理：B. Zhang 等（2022）与 Méndez 等（2023）都把数据质量列为反复出现的约束，常见做法是删除、填充与插值，Shi 等（2026）属于例外。这带来两个问题：插补基准衡量的是重构精度，而非迁移下的下游预测质量；模拟缺失多为独立随机缺失而非聚集缺失，因此在随机丢点上验证过的模型，并不等于在块状缺失下同样有效。

### 2.5 比较与批判性分析 / Comparison and Critical Analysis

#### 2.5.1 共识与分歧 / Points of agreement and divergence

**EN.** Table 2.1 compares ten representative studies across several dimensions relevant to the proposed project. Most air-quality transfer learning studies report improvements in predictive performance under their respective experimental conditions. However, direct comparisons remain difficult because the studies differ in their datasets, evaluation metrics, forecasting horizons and experimental protocols. While forecasting studies commonly employ MAE and RMSE, missing-data studies may adopt task-specific evaluation metrics. The final two rows address missingness within a single domain rather than transfer and are included for contrast, not for quantitative comparison.

**中.** 表 2.1 从与本项目相关的若干维度比较了十项代表性研究。多数空气质量迁移学习研究在其各自的实验条件下报告了预测性能的提升。然而，由于研究之间在数据集、评价指标、预测步长与实验协议上存在差异，直接比较仍然困难。预测类研究通常采用 MAE 与 RMSE，而缺失数据类研究可能采用任务特定的评价指标。表中最后两行处理的是单一领域内的缺失问题而非迁移问题，仅用于对照，不用于定量比较。

**表 2.1（英文原表）/ Table 2.1. Comparison of representative studies on cross-region transfer and missing-data handling**

| Study | Setting | Method and mechanism | Missingness; budget | Outcome and limitation |
|---|---|---|---|---|
| Ma et al. (2020) | New stations, Anhui, China | Stacked bidirectional LSTM; parameter transfer | None; full record | 35.21% lower RMSE; within-province shift |
| Tariq et al. (2021) | Subway platforms, Korea | Residual network; parameter transfer | None; several availability levels | R-squared +42.84%, RMSE down 40%; indoor |
| Yao et al. (2024) | Data-limited stations, China | Variational mode decomposition; multi-source | None; short record, not k-shot | Accuracy improved; assumes continuous series |
| Mazuruse et al. (2026) | Major African cities | PSO-optimised XGBoost and random forest | None; 20–30% of target data | Gains from partial data; no sequence model |
| Kristjanpoller et al. (2026) | Multi-country panels | Transformer transfer versus panel models | None; aggregated panels | Transfer competitive; no hourly resolution |
| Seo et al. (2025) | Global model to embassy sites | Regional fine-tuning of a global model | None; substantial local data | Regional beats global; mechanism not isolated |
| Tian et al. (2021) | Source cities to one city (traffic) | Reptile with attention | None; few-shot support set | Beats single-source baselines; no shift measure |
| Iwata and Kumagai (2020) | 90 time-series datasets | Attention-based meta-learner | None; k-shot series | Effective few-shot; missingness ignored |
| Che et al. (2018) | Clinical series, single domain | GRU with masking, elapsed time and decay | End to end; no transfer | Beats imputation baselines; AUC used |
| Du et al. (2023) | Imputation benchmarks | Self-attention imputer | Random dropout; no transfer | Strong reconstruction, not forecasting |

**表 2.1（中文对照）**

| 研究 | 场景 | 方法与机制 | 缺失；预算 | 结果与局限 |
|---|---|---|---|---|
| Ma 等（2020） | 中国安徽新站点 | 堆叠双向 LSTM；参数迁移 | 无；完整记录 | RMSE 降 35.21%；省内偏移 |
| Tariq 等（2021） | 韩国地铁站台 | 残差网络；参数迁移 | 无；多个可用程度档位 | R² 提升 42.84%，RMSE 降 40%；室内环境 |
| Yao 等（2024） | 中国数据有限站点 | 变分模态分解；多源迁移 | 无；短记录，非 k 样本 | 精度提升；需序列连续 |
| Mazuruse 等（2026） | 非洲主要城市 | 粒子群优化 XGBoost 与随机森林 | 无；20%–30% 目标数据 | 部分数据即有收益；非序列模型 |
| Kristjanpoller 等（2026） | 多国面板 | Transformer 迁移对比面板模型 | 无；聚合面板 | 迁移具竞争力；无小时级分辨率 |
| Seo 等（2025） | 全球模型到大使馆站点 | 全球模型的区域微调 | 无；本地数据较充足 | 区域优于全球；机制未被分离 |
| Tian 等（2021） | 多源城市到单城（交通） | Reptile + 注意力 | 无；小样本支持集 | 优于单源基线；无偏移度量 |
| Iwata 与 Kumagai（2020） | 90 个时间序列数据集 | 基于注意力的元学习器 | 无；k 样本序列 | 小样本有效；忽略缺失 |
| Che 等（2018） | 临床序列，单一领域 | 含掩码、经过时间与衰减的 GRU | 端到端；无迁移 | 优于插补基线；使用 AUC |
| Du 等（2023） | 插补基准 | 自注意力插补器 | 随机丢点；无迁移 | 重构强，非预测 |

#### 2.5.2 方法学缺陷 / Methodological weaknesses

**EN.** Four weaknesses recur. Evaluation leakage comes first: studies that split the target series at random let test-period information enter training through overlapping windows and through normalisation statistics computed over the whole series, whereas chronological splits are the only defensible choice for forecasting. Second, missingness is treated as preprocessing rather than as a condition whose effect is measured. Third, claim and design diverge: several studies call their contribution few-shot while adapting on tens of percent of the target record, and none reports performance as a function of k. Fourth, negative transfer is rarely reported, although the bound permits it.

**中.** 反复出现的缺陷有四项。首先是评价泄漏：随机切分目标序列的研究，会让测试期信息通过重叠窗口、以及通过在全序列上计算的归一化统计量进入训练；对预测任务而言，按时间顺序切分是唯一站得住脚的做法。其次，缺失被当作预处理步骤，而不是作为一种需要测量其影响的条件。第三，主张与设计不符：一些研究把自身贡献称作小样本，实际却在目标记录的数十个百分点上做适应，且没有一项报告性能随 k 的变化。第四，尽管理论上允许出现负迁移，却极少有研究报告该现象。

#### 2.5.3 比较得出的结论 / What the comparison establishes

**EN.** Read together, the three streams form separate programmes with a common subject and little overlap in method. Air-quality research optimises accuracy at a new station but assumes complete data; few-shot research optimises adaptation from very few examples but works under favourable shift conditions; missing-data research optimises reconstruction but evaluates it apart from forecasting and from transfer. The intersection of few-shot transfer learning, missingness-aware modelling and cross-regional PM2.5 forecasting remains insufficiently explored, particularly under controlled variations in target-data availability and missingness patterns.

**中.** 综合来看，这三条研究脉络构成彼此独立的方案：对象相同，方法上却少有交叉。空气质量研究优化新站点的精度，但假定数据完整；小样本研究优化从极少样本中的适应，却在有利的偏移条件下工作；缺失数据研究优化重构，但把评估与预测、与迁移分开。小样本迁移学习、缺失感知建模与跨区域 PM2.5 预测的交叉区域仍未被充分探索，尤其是在目标数据可用量与缺失模式被受控改变的条件下。

### 2.6 文献综述小结 / Summary of the Literature Review

**EN.** Three findings are well established. Deep sequence models combining temporal and spatial information outperform statistical and shallow baselines within a region (Méndez et al., 2023; Z. Zhang et al., 2024), although the margin depends on the baseline set and split protocol (Zeng et al., 2023). Previous studies have reported substantial improvements in forecasting performance following transfer learning, although the magnitude of improvement varies across monitoring environments, baseline models and evaluation protocols (Ma et al., 2020; Tariq et al., 2021). And end-to-end missingness representations outperform impute-then-forecast pipelines on sequence tasks (Che et al., 2018). What remains contested is whether transfer gains survive when target observations are themselves incomplete.

**中.** 有三点结论已较为确立。在区域内部，融合时间与空间信息的深度序列模型优于统计模型与浅层基线（Méndez et al., 2023; Z. Zhang et al., 2024），但领先幅度取决于基线组合与数据划分协议（Zeng et al., 2023）。已有研究报告迁移学习带来了可观的预测性能提升，尽管提升幅度随监测环境、基线模型与评价协议而变化（Ma et al., 2020; Tariq et al., 2021）。并且，在序列任务上，端到端的缺失表征优于"先插补后预测"的流程（Che et al., 2018）。仍存争议的是：当目标观测本身不完整时，迁移收益是否依然成立。

### 2.7 研究缺口与项目缺口 / Research and Project Gap

**EN.** The gap is a shortage of evidence on the joint behaviour of two mechanisms the literature has studied separately. Table 2.2 states it as five components, each tied to the evidence supporting it.

**中.** 本项目的缺口在于：对于文献分别研究的两种机制，二者共同作用时的表现缺乏证据。表 2.2 将其拆解为五个组成部分，每一部分都对应支撑它的证据。

**表 2.2（英文原表）/ Table 2.2. Components of the research gap and their supporting evidence**

| Gap | Evidence from the reviewed literature | Why it matters | Addressed by |
|---|---|---|---|
| G1. Limited joint investigation of missingness-aware modelling and cross-regional transfer | Missingness studies are single-domain (Che et al., 2018; Du et al., 2023); transfer studies assume complete series (Ma et al., 2020; Yao et al., 2024) | Gains may not hold under realistic gaps; decay parameters may be miscalibrated | RQ2, RQ4 |
| G2. Insufficient systematic evaluation across different target-data budgets | Adaptation is evaluated at a single budget (Mazuruse et al., 2026), along one availability gradient (Tariq et al., 2021) or on a short record (Ma et al., 2020); no accuracy-versus-k curve is reported in the data-scarce range | Operators need the minimum record that justifies deployment | RQ3 |
| G3. Limited evaluation of temporally clustered and block missingness | Benchmarks use random masking (Cao et al., 2018; Du et al., 2023); operational gaps are clustered and often not at random | Block gaps stress state propagation in a way point gaps do not | RQ4 |
| G4. Limited evidence on hourly PM2.5 forecasting across heterogeneous monitoring regions | Transfers are mostly within-province or within-country (Ma et al., 2020; Yao et al., 2024); cross-country work is aggregated (Kristjanpoller et al., 2026; Seo et al., 2025) | The largest divergence is the case with the least hourly evidence | RQ1, RQ3 |
| G5. Insufficient systematic diagnosis and reporting of negative transfer | The bound permits target degradation (Ben-David et al., 2010), yet negative transfer is rarely reported in the reviewed studies | Without a target-only baseline at the same k, the benefit cannot be attributed | RQ3, RQ4 |

**表 2.2（中文对照）**

| 缺口 | 综述文献中的证据 | 为何重要 | 对应问题 |
|---|---|---|---|
| G1 缺失感知建模与跨区域迁移的联合研究有限 | 缺失研究多为单领域（Che et al., 2018; Du et al., 2023）；迁移研究假定序列完整（Ma et al., 2020; Yao et al., 2024） | 真实缺失下收益可能不成立；衰减参数可能失准 | RQ2、RQ4 |
| G2 不同目标数据预算下的系统评估不足 | 适应仅在单一预算（Mazuruse et al., 2026）、单一可用梯度（Tariq et al., 2021）或短记录（Ma et al., 2020）上评估；数据稀缺区间没有"精度—k"曲线 | 业务方需要的是可支持部署的最小记录量 | RQ3 |
| G3 时间聚集型与块状缺失的评估有限 | 基准多用随机掩码（Cao et al., 2018; Du et al., 2023）；实际缺失往往聚集且非随机 | 块状缺失对状态传递的压力不同于点缺失 | RQ4 |
| G4 异构监测区域间小时级 PM2.5 预测证据有限 | 迁移多在同一省内或国内（Ma et al., 2020; Yao et al., 2024）；跨国研究多为聚合数据（Kristjanpoller et al., 2026; Seo et al., 2025） | 偏移最大的情形，恰恰是小时级证据最少的情形 | RQ1、RQ3 |
| G5 负迁移的诊断与报告不足 | 理论上允许目标域性能下降（Ben-David et al., 2010），但综述文献中极少报告负迁移 | 缺少相同 k 下仅用目标域数据的基线，收益无法归因 | RQ3、RQ4 |

**EN.** This review does not establish that no study has combined the two mechanisms: the literature search primarily focused on English-language peer-reviewed publications, supplemented by relevant preprints, foundational books and publicly available datasets, and negative results are poorly indexed. What it establishes is that the closest studies each address one component while holding the others fixed.

**中.** 本综述并不能证明没有任何研究同时结合了这两种机制：文献检索主要集中于英文同行评审出版物，并以相关预印本、奠基性专著与公开数据集作为补充，而负面结果本身难以被检索到。本综述能够确立的是：最接近的研究各自只处理其中一个组成部分，同时把其余部分固定不变。

### 2.8 问题表述 / Problem Formulation

**EN.** Accurate PM2.5 forecasting remains challenging in regions where monitoring stations have limited historical observations and incomplete sensor records. Models trained exclusively on short local time series may struggle to capture seasonal variations, temporal dependencies and pollutant interactions. Although transfer learning offers a potential solution by leveraging knowledge from data-rich regions, differences in environmental conditions, pollutant distributions and monitoring practices may reduce its effectiveness.

**中.** 在监测站历史观测有限、传感器记录不完整的地区，PM2.5 的准确预测仍然具有挑战性。仅用本地短时间序列训练的模型，可能难以刻画季节变化、时间依赖与污染物之间的相互作用。尽管迁移学习通过利用数据充足地区的知识提供了潜在解法，但环境条件、污染物分布与监测实践上的差异可能削弱其效果。

**EN.** Previous studies have demonstrated the potential of transfer learning to improve air-quality forecasting at data-limited monitoring stations (Ma et al., 2020; Tariq et al., 2021; Yao et al., 2024). Meanwhile, missingness-aware approaches such as GRU-D have demonstrated the value of incorporating missingness indicators and elapsed-time information into sequential models (Che et al., 2018). However, the combined effects of cross-regional distribution shift, limited target-domain observations and different missingness patterns remain insufficiently understood.

**中.** 已有研究证明了迁移学习在数据有限的监测站改善空气质量预测的潜力（Ma et al., 2020; Tariq et al., 2021; Yao et al., 2024）。同时，GRU-D 等缺失感知方法证明了把缺失指示与经过时间信息引入序列模型的价值（Che et al., 2018）。然而，跨区域分布偏移、目标域观测有限与不同缺失模式三者的联合效应，仍未被充分理解。

**EN.** This limitation is particularly relevant to newly established monitoring stations and to regions experiencing frequent interruptions in sensor measurements. Understanding when transfer learning improves forecasting accuracy, and when it leads to negative transfer, could support more informed decisions about model deployment and local data collection.

**中.** 这一局限对新建监测站以及传感器测量频繁中断的地区尤为重要。厘清迁移学习在何种情形下提升预测精度、在何种情形下导致负迁移，可为模型部署与本地数据采集的决策提供更充分的依据。

**EN.** Accordingly, this project proposes a controlled evaluation of missingness-aware few-shot transfer learning for cross-regional PM2.5 forecasting. Models pre-trained on a data-rich source region will be adapted using different proportions of labelled target data and evaluated under random and block missingness. Comparisons with target-only baselines and ablation models will be conducted to quantify the contribution of transfer learning and missingness-aware representations under different experimental conditions.

**中.** 据此，本项目提出对跨区域 PM2.5 预测中的缺失感知小样本迁移学习进行受控评估。在数据充足的源区域预训练的模型，将以不同比例的带标签目标数据完成适应，并在随机缺失与块状缺失下接受评估。通过与仅用目标域数据的基线及消融模型的比较，量化迁移学习与缺失感知表征在不同实验条件下的贡献。

### 2.9 项目研究问题 / Project Questions

**EN.** RQ1. What are the characteristics of cross-regional distribution shift and of missingness in multivariate PM2.5 time series, and how do they differ between a data-rich source region and a data-limited target region?

**中.** RQ1. 多元 PM2.5 时间序列中的跨区域分布偏移与缺失具有哪些特征？在数据充足的源区域与数据有限的目标区域之间，这些特征有何差异？

**EN.** RQ2. How can a missingness-aware forecasting model be developed that incorporates missingness indicators and elapsed-time information into a multivariate sequence model for PM2.5 forecasting?

**中.** RQ2. 如何构建一个缺失感知的预测模型，将缺失指示与经过时间信息融入用于 PM2.5 预测的多元序列模型？

**EN.** RQ3. To what extent does few-shot transfer from a source region improve forecasting performance in a target region across different proportions of labelled target data, and under what conditions does it degrade performance relative to training on target data alone?

**中.** RQ3. 在不同比例的带标签目标数据下，来自源区域的小样本迁移在多大程度上改善目标区域的预测性能？又在何种条件下，其表现劣于仅用目标数据训练？

**EN.** RQ4. How robust is the combined missingness-aware few-shot transfer approach under random and continuous block missingness, compared with baseline models and with ablated variants that remove the transfer or the missingness components?

**中.** RQ4. 与基线模型以及去掉迁移成分或缺失成分的消融变体相比，缺失感知的小样本迁移组合方法在随机缺失与连续块状缺失下具有多强的稳健性？

### 2.10 项目研究目标 / Project Objectives

**EN.** The objectives restate each question as an intended achievement, using verbs that denote observable actions. Table 2.3 sets them beside the questions they answer.

**中.** 各项研究目标把每个研究问题改写为预期达成的成果，并采用可观察动作的动词表述。表 2.3 将目标与其所对应的问题并列呈现。

**表 2.3（英文原表）/ Table 2.3. Correspondence between project questions and project objectives**

| Question | Project objective |
|---|---|
| RQ1 | RO1. To characterise the distributional, temporal and missingness properties of multivariate air-quality series from both regions, and to quantify the shift between them using distributional distances such as the Wasserstein distance and maximum mean discrepancy, together with missing-rate and missing-block-length statistics. |
| RQ2 | RO2. To develop a missingness-aware multivariate forecasting model that represents missing observations through masking and elapsed-time channels within a sequence encoder. |
| RQ3 | RO3. To implement and evaluate few-shot transfer learning across different target-data budgets, to compare transferred models with target-only baselines under equivalent training conditions, and to identify the conditions under which negative transfer occurs. |
| RQ4 | RO4. To evaluate the robustness of the combined approach under random and block missingness at several rates, and to analyse the contribution of each component through ablation. |

**表 2.3（中文对照）**

| 研究问题 | 研究目标 |
|---|---|
| RQ1 | RO1. 刻画两个区域多元空气质量序列的分布特征、时间特征与缺失特征，并采用 Wasserstein 距离、最大均值差异（MMD）等分布距离，结合缺失率与缺失块长度统计量，量化两域之间的偏移程度。 |
| RQ2 | RO2. 构建缺失感知的多元预测模型，在序列编码器中通过掩码通道与经过时间通道表征缺失观测。 |
| RQ3 | RO3. 实现并评估不同目标数据预算下的小样本迁移学习，在同等训练条件下将迁移模型与仅用目标域数据的基线比较，并识别负迁移发生的条件。 |
| RQ4 | RO4. 评估组合方法在多个缺失率下、随机与块状缺失条件下的稳健性，并通过消融分析各组成部分的贡献。 |

### 2.11 项目范围 / Project Scope

**EN.** Research area and problem. The project sits in data science and machine learning, specifically in transfer learning and missing-data-aware modelling for multivariate forecasting. It investigates computational methods rather than the atmospheric chemistry or epidemiology of air pollution; PM2.5 is the application through which the methods are evaluated.

**中.** 研究领域与问题。本项目属于数据科学与机器学习，具体聚焦于面向多元预测的迁移学习与缺失感知建模。它研究的是计算方法，而非空气污染的大气化学或流行病学；PM2.5 只是用于评估这些方法的应用场景。

**EN.** Data. Two public datasets are used. The Beijing Multi-Site Air Quality dataset provides hourly observations from twelve stations between March 2013 and February 2017, covering six pollutants and six meteorological variables (Chen, 2017), and the Air Quality Data in India (2015–2020) provides hourly station-level observations from multiple Indian cities (Rao, n.d.). The source domain is drawn from Beijing and the target from Indian stations selected on completeness, continuity and variable availability. No primary data are collected and no human subjects are involved.

**中.** 数据。研究使用两个公开数据集。北京多站点空气质量数据集（Beijing Multi-Site Air Quality）提供 2013 年 3 月至 2017 年 2 月间 12 个站点的小时级观测，涵盖六种污染物与六项气象变量（Chen, 2017）；印度空气质量数据（Air Quality Data in India, 2015–2020）提供多个印度城市的小时级站点观测（Rao, n.d.）。源域取自北京，目标域依据完整性、连续性与变量可得性从印度站点中选取。本研究不采集一手数据，也不涉及人类受试者。

**EN.** To ensure compatibility between the source and target domains, the primary analysis will use a common set of available pollutant variables, including PM2.5, PM10, SO2, NO2, CO and O3, subject to data availability and quality checks. Measurement units and temporal resolutions will be harmonised before model training. Meteorological variables will only be incorporated if comparable observations are available in both domains. Data normalisation parameters will be estimated exclusively from the training data to prevent information leakage, and the missing values present in the original records will be documented before any transformation is applied.

**中.** 为确保源域与目标域之间的兼容性，主分析将使用两域共有的污染物变量，包括 PM2.5、PM10、SO2、NO2、CO 与 O3，具体以数据可得性与质量核查结果为准。测量单位与时间分辨率将在训练前统一。只有当两域都存在可比观测时，才纳入气象变量。数据归一化参数仅由训练数据估计，以避免信息泄漏；原始记录中已有的缺失值将在任何变换之前予以记录建档。

**EN.** Methods. The model set is bounded: persistence, ridge regression and LightGBM as baselines; GRU and TCN as backbones, chosen because they represent the recurrent and convolutional biases reviewed above and are computationally efficient enough for repeated training; and parameter-transfer adaptation with masking and elapsed-time channels as the proposed approach. The adaptation budget, denoted by k, is defined as the proportion of labelled observations available from the target training period, tested at 1, 5, 10, 25, 50 and 100 percent. The lower-budget settings represent data-scarce adaptation, while the higher-budget settings serve as comparative reference conditions; the corresponding numbers of observations and days will also be reported. Missingness is induced at 0 to 40 percent under random and block patterns. Performance is measured by MAE, RMSE and R-squared at horizons of 1 to 24 hours on chronological splits, and every figure is paired with the target-only baseline at the same k.

**中.** 方法。模型集合有明确边界：以持续性模型、岭回归与 LightGBM 作为基线；以 GRU 与 TCN 作为骨干模型，选择它们是因为二者分别代表上文讨论的循环偏置与卷积偏置，且计算效率足以支撑反复训练；所提方法为带掩码与经过时间通道的参数迁移适应。适应预算以 k 表示，定义为目标训练期内可用带标签观测所占比例，取 1%、5%、10%、25%、50% 与 100% 六档。低预算档位代表数据稀缺下的适应，高预算档位作为对照参照条件；相应的观测条数与天数亦将一并报告。缺失按 0% 至 40% 在随机模式与块状模式下人为施加。性能以 MAE、RMSE 与 R² 在 1 至 24 小时步长上衡量，采用按时间顺序的数据划分，且每个数值都与相同 k 下仅用目标域数据的基线配对呈现。

**EN.** Not covered. The project does not develop unsupervised domain adaptation, because the few-shot setting supplies target labels and unsupervised methods would confound the effect being measured. It does not use satellite aerosol optical depth, chemical transport modelling or land-use regression, which would exceed a single-semester scope. It does not implement graph neural networks, because the target station must be representable in the graph and the data-limited setting is precisely where it is not. It does not meta-learn across many source tasks, since two regions may be insufficient to establish a task distribution.

**中.** 不覆盖的内容。本项目不研究无监督领域自适应，因为小样本设定本身提供了目标域标签，采用无监督方法会混淆待测效应。不使用卫星气溶胶光学厚度、化学传输模式或土地利用回归，这些内容超出一个学期的研究范围。不实现图神经网络，因为要求目标站点能在图中被表示，而数据有限的场景恰恰不具备这一条件。不在大量源任务上进行元学习，因为两个区域可能不足以构成一个任务分布。

**EN.** Delimitations. The study covers two countries and one target region, so its findings describe those regions rather than cross-regional transfer in general. Naturally occurring missing values will be analysed to characterise the original datasets, whereas additional missingness will be artificially introduced into observed inputs under controlled random and block patterns to evaluate robustness; forecasting performance will be evaluated only against available ground-truth target values. The primary objective is not a state-of-the-art model but the conditions under which transfer is beneficial.

**中.** 研究界限。本研究覆盖两个国家、一个目标区域，因此结论描述的是这些地区的情形，而非一般意义上的跨区域迁移。对原始数据中自然发生的缺失，将进行分析以刻画数据集特征；额外的缺失则以受控的随机模式与块状模式人为注入观测输入，用以评估稳健性；预测性能仅依据可获得的真实目标值进行评估。本研究的首要目标不是追求最优模型，而是厘清迁移在何种条件下有益。

---

## 参考文献 / References

> 按 APA 7 体例排列，与 Word 终稿完全一致，此处不作翻译。

Bai, S., Kolter, J. Z., & Koltun, V. (2018). An empirical evaluation of generic convolutional and recurrent networks for sequence modeling. arXiv preprint arXiv:1803.01271. https://doi.org/10.48550/arXiv.1803.01271

Ben-David, S., Blitzer, J., Crammer, K., Kulesza, A., Pereira, F., & Vaughan, J. W. (2010). A theory of learning from different domains. Machine Learning, 79(1–2), 151–175. https://doi.org/10.1007/s10994-009-5152-4

Cao, W., Wang, D., Li, J., Zhou, H., Li, L., & Li, Y. (2018). BRITS: Bidirectional recurrent imputation for time series. In Advances in Neural Information Processing Systems 31 (pp. 6774–6784). Curran Associates.

Che, Z., Purushotham, S., Cho, K., Sontag, D., & Liu, Y. (2018). Recurrent neural networks for multivariate time series with missing values. Scientific Reports, 8, 6085. https://doi.org/10.1038/s41598-018-24271-9

Chen, S. (2017). Beijing multi-site air quality [Data set]. UCI Machine Learning Repository. https://doi.org/10.24432/C5RK5G

Du, W., Côté, D., & Liu, Y. (2023). SAITS: Self-attention-based imputation for time series. Expert Systems with Applications, 219, 119619. https://doi.org/10.1016/j.eswa.2023.119619

Finn, C., Abbeel, P., & Levine, S. (2017). Model-agnostic meta-learning for fast adaptation of deep networks. In Proceedings of the 34th International Conference on Machine Learning (Vol. 70, pp. 1126–1135). PMLR.

Furqon, M. T., Pratama, M., & Jatmiko, W. (2026). Time series domain adaptation: A review. WIREs Data Mining and Knowledge Discovery, 16(3), e70130. https://doi.org/10.1002/widm.70130

Gama, J., Žliobaitė, I., Bifet, A., Pechenizkiy, M., & Bouchachia, A. (2014). A survey on concept drift adaptation. ACM Computing Surveys, 46(4), 1–37. https://doi.org/10.1145/2523813

Ganin, Y., Ustinova, E., Ajakan, H., Germain, P., Larochelle, H., Laviolette, F., Marchand, M., & Lempitsky, V. (2016). Domain-adversarial training of neural networks. Journal of Machine Learning Research, 17(59), 1–35.

Hochreiter, S., & Schmidhuber, J. (1997). Long short-term memory. Neural Computation, 9(8), 1735–1780. https://doi.org/10.1162/neco.1997.9.8.1735

Hospedales, T., Antoniou, A., Micaelli, P., & Storkey, A. (2022). Meta-learning in neural networks: A survey. IEEE Transactions on Pattern Analysis and Machine Intelligence, 44(9), 5149–5169. https://doi.org/10.1109/TPAMI.2021.3079209

Huang, C.-J., & Kuo, P.-H. (2018). A deep CNN-LSTM model for particulate matter (PM2.5) forecasting in smart cities. Sensors, 18(7), 2220. https://doi.org/10.3390/s18072220

Iwata, T., & Kumagai, A. (2020). Few-shot learning for time-series forecasting. arXiv preprint arXiv:2009.14379. https://doi.org/10.48550/arXiv.2009.14379

Kim, T., Kim, J., Tae, Y., Park, C., Choi, J.-H., & Choo, J. (2022). Reversible instance normalization for accurate time-series forecasting against distribution shift. In International Conference on Learning Representations.

Kristjanpoller, W., Lopez, A., Mora, F., & Minutolo, M. C. (2026). PM2.5 forecasting: A comparative study of transfer learning with transformer models and panel data approaches for country-level predictions. Expert Systems with Applications, 317, 131971. https://doi.org/10.1016/j.eswa.2026.131971

Liang, Y., Ke, S., Zhang, J., Yi, X., & Zheng, Y. (2018). GeoMAN: Multi-level attention networks for geo-sensory time series prediction. In Proceedings of the 27th International Joint Conference on Artificial Intelligence (pp. 3428–3434). https://doi.org/10.24963/ijcai.2018/476

Lim, B., Arık, S. Ö., Loeff, N., & Pfister, T. (2021). Temporal fusion transformers for interpretable multi-horizon time series forecasting. International Journal of Forecasting, 37(4), 1748–1764. https://doi.org/10.1016/j.ijforecast.2021.03.012

Little, R. J. A., & Rubin, D. B. (2019). Statistical analysis with missing data (3rd ed.). Wiley.

Ma, J., Li, Z., Cheng, J. C. P., Ding, Y., Lin, C., & Xu, Z. (2020). Air quality prediction at new stations using spatially transferred bi-directional long short-term memory network. Science of the Total Environment, 705, 135771. https://doi.org/10.1016/j.scitotenv.2019.135771

Mazuruse, G., Chifurira, R., Zewotir, T., & Chinhamu, K. (2026). Explainable PSO-optimised machine learning models for multi-pollutant air quality forecasting in major African cities with transfer learning. Frontiers in Environmental Science, 14, 1828162. https://doi.org/10.3389/fenvs.2026.1828162

Méndez, M., Merayo, M. G., & Núñez, M. (2023). Machine learning algorithms to forecast air quality: A survey. Artificial Intelligence Review, 56(9), 10031–10066. https://doi.org/10.1007/s10462-023-10424-4

Nichol, A., Achiam, J., & Schulman, J. (2018). On first-order meta-learning algorithms. arXiv preprint arXiv:1803.02999. https://doi.org/10.48550/arXiv.1803.02999

Pan, S. J., & Yang, Q. (2010). A survey on transfer learning. IEEE Transactions on Knowledge and Data Engineering, 22(10), 1345–1359. https://doi.org/10.1109/TKDE.2009.191

Qi, Y., Li, Q., Karimian, H., & Liu, D. (2019). A hybrid model for spatiotemporal forecasting of PM2.5 based on graph convolutional neural network and long short-term memory. Science of the Total Environment, 664, 1–10. https://doi.org/10.1016/j.scitotenv.2019.01.333

Quiñonero-Candela, J., Sugiyama, M., Schwaighofer, A., & Lawrence, N. D. (Eds.). (2009). Dataset shift in machine learning. MIT Press.

Rao, R. (n.d.). Air quality data in India (2015–2020) [Data set]. Kaggle. https://www.kaggle.com/datasets/rohanrao/air-quality-data-in-india

Rubin, D. B. (1976). Inference and missing data. Biometrika, 63(3), 581–592. https://doi.org/10.1093/biomet/63.3.581

Seo, J., Sayeed, A., Park, S., Kerekes, J., Christel, S. M., Tran, M. T., & Gupta, P. (2025). PM2.5 forecasting at U.S. embassies and consulates worldwide using NASA model powered by machine learning. Earth and Space Science, 12(6), e2025EA004210. https://doi.org/10.1029/2025EA004210

Shi, Y., Yang, J., & Qin, D. (2026). An adaptive spatiotemporal graph transformer for multi-site PM2.5 multi-step forecasting with non-stationary and sparse-aware method. Journal of Environmental Management, 414, 130515. https://doi.org/10.1016/j.jenvman.2026.130515

Shi, Y., Ying, X., & Yang, J. (2022). Deep unsupervised domain adaptation with time series sensor data: A survey. Sensors, 22(15), 5507. https://doi.org/10.3390/s22155507

Sun, B., & Saenko, K. (2016). Deep CORAL: Correlation alignment for deep domain adaptation. In Computer Vision – ECCV 2016 Workshops (pp. 443–450). Springer. https://doi.org/10.1007/978-3-319-49409-8_35

Tariq, S., Loy-Benitez, J., Nam, K., Lee, G., Kim, M., Park, D., & Yoo, C. (2021). Transfer learning driven sequential forecasting and ventilation control of PM2.5 associated health risk levels in underground public facilities. Journal of Hazardous Materials, 406, 124753. https://doi.org/10.1016/j.jhazmat.2020.124753

Tian, C., Zhu, X., Hu, Z., & Ma, J. (2021). A transfer approach with attention reptile method and long-term generation mechanism for few-shot traffic prediction. Neurocomputing, 452, 15–27. https://doi.org/10.1016/j.neucom.2021.03.068

Wang, S., Li, Y., Zhang, J., Meng, Q., Meng, L., & Gao, F. (2020). PM2.5-GNN: A domain knowledge enhanced graph neural network for PM2.5 forecasting. In Proceedings of the 28th International Conference on Advances in Geographic Information Systems (pp. 163–166). ACM. https://doi.org/10.1145/3397536.3422208

Wilson, G., & Cook, D. J. (2020). A survey of unsupervised deep domain adaptation. ACM Transactions on Intelligent Systems and Technology, 11(5), 1–46. https://doi.org/10.1145/3400066

Yan, R., Liao, J., Yang, J., Sun, W., Nong, M., & Li, F. (2021). Multi-hour and multi-site air quality index forecasting in Beijing using CNN, LSTM, CNN-LSTM, and spatiotemporal clustering. Expert Systems with Applications, 169, 114513. https://doi.org/10.1016/j.eswa.2020.114513

Yao, B., Ling, G., Liu, F., & Ge, M.-F. (2024). Multi-source variational mode transfer learning for enhanced PM2.5 concentration forecasting at data-limited monitoring stations. Expert Systems with Applications, 238, 121714. https://doi.org/10.1016/j.eswa.2023.121714

Zeng, A., Chen, M., Zhang, L., & Xu, Q. (2023). Are transformers effective for time series forecasting? In Proceedings of the AAAI Conference on Artificial Intelligence, 37(9), 11121–11128. https://doi.org/10.1609/aaai.v37i9.26317

Zhang, B., Rong, Y., Yong, R., Qin, D., Li, M., Zou, G., & Pan, J. (2022). Deep learning for air pollutant concentration prediction: A review. Atmospheric Environment, 290, 119347. https://doi.org/10.1016/j.atmosenv.2022.119347

Zhang, Z., Zhang, S., Chen, C., & Yuan, J. (2024). A systematic survey of air quality prediction based on deep learning. Alexandria Engineering Journal, 93, 128–141. https://doi.org/10.1016/j.aej.2024.03.031

Zhou, H., Zhang, S., Peng, J., Zhang, S., Li, J., Xiong, H., & Zhang, W. (2021). Informer: Beyond efficient transformer for long sequence time-series forecasting. In Proceedings of the AAAI Conference on Artificial Intelligence, 35(12), 11106–11115. https://doi.org/10.1609/aaai.v35i12.17325

Zhuang, F., Qi, Z., Duan, K., Xi, D., Zhu, Y., Zhu, H., Xiong, H., & He, Q. (2021). A comprehensive survey on transfer learning. Proceedings of the IEEE, 109(1), 43–76. https://doi.org/10.1109/JPROC.2020.3004555
