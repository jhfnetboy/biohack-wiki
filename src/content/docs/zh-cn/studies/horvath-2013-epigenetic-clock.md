---
title: "Horvath 2013 与表观遗传时钟"
titleZh: "Horvath 2013 与表观遗传时钟"
description: "2013 年 DNA 甲基化年龄如何建立，后来的时钟（PhenoAge、GrimAge、DunedinPACE）如何改变目标，它们预测什么，以及单次检测为何可能误导。仅供教育。"
entityType: "study"
domain: "quantified-self"
domains:
  - "quantified-self"
  - "cellular"
aliases:
  - "epigenetic clock"
  - "DNA methylation age"
  - "DNAm age"
  - "GrimAge"
  - "PhenoAge"
  - "DunedinPACE"
evidenceLevel: "B"
layer: "observe"
goals:
  - extend
maturity: "research"
regulatoryStatus: "表观遗传时钟是研究工具。本页不涉及任何具体检测的监管状态。"
pmid: "24138928"
doi: "10.1186/gb-2013-14-10-r115"
design: "Model development and validation on pooled public methylation datasets"
species: "Human (and chimpanzee tissues)"
sampleSize: "8,000 samples from 82 datasets (training)"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/24138928/"
    title: "Horvath S (2013). DNA methylation age of human tissues and cell types. Genome Biol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23177740/"
    title: "Hannum G et al. (2013). Genome-wide methylation profiles reveal quantitative views of human aging rates. Mol Cell"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29676998/"
    title: "Levine ME et al. (2018). An epigenetic biomarker of aging for lifespan and healthspan. Aging (Albany NY)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30669119/"
    title: "Lu AT et al. (2019). DNA methylation GrimAge strongly predicts lifespan and healthspan. Aging (Albany NY)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35029144/"
    title: "Belsky DW et al. (2022). DunedinPACE, a DNA methylation biomarker of the pace of aging. Elife"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25633388/"
    title: "Marioni RE et al. (2015). DNA methylation age of blood predicts all-cause mortality in later life. Genome Biol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36277076/"
    title: "Higgins-Chen AT et al. (2022). A computational solution for bolstering reliability of epigenetic clocks: Implications for clinical trials and longitudinal tracking. Nat Aging"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31767039/"
    title: "Bell CG et al. (2019). DNA methylation aging clocks: challenges and recommendations. Genome Biol"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 25
---

表观遗传时钟根据选定位点的 DNA 甲基化来估计年龄。Horvath 2013 年的论文建立了适用于多种组织的单一时钟；后来的时钟把目标从实际年龄改为死亡风险和衰老速度。本页总结它们显示了什么、还不能显示什么。本页不是购买检测的建议。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| Horvath 2013 建了什么？ | 一个多组织年龄预测器，用 353 个 CpG 位点，训练数据为 82 个数据集的 8,000 个样本，涵盖 51 种组织和细胞类型 | B |
| 时钟能预测死亡吗？ | 能，在队列中：Δage 高 5 岁，死亡风险高 21% | B |
| 可靠吗？ | 技术噪声使六种时钟的重复样本之间相差最多 9 岁 | B |
| 能说明干预有效吗？ | 单靠时钟不能；作者呼吁开展纵向、多样人群的研究 | — |

## 背景

Hannum 等（2013）用 656 名 19–101 岁者全血中 45 万多个 CpG 标志物建立定量模型，显示甲基化组的衰老速率受性别和遗传变异影响，并反映在转录组中（[Hannum 2013](https://pubmed.ncbi.nlm.nih.gov/23177740/)）。

## 设计

Horvath（2013）用 82 个 Illumina 甲基化芯片数据集中的 8,000 个样本（涵盖 51 种健康组织和细胞类型）建立多组织预测器，并在 32 个数据集的 6,000 个癌症样本上检验（[Horvath 2013](https://pubmed.ncbi.nlm.nih.gov/24138928/)）。

## 已发表的结果

- **Horvath 2013。** 胚胎干细胞和诱导多能干细胞的 DNA 甲基化年龄接近零，与细胞传代数相关，其年龄加速是高度可遗传的指标，也适用于黑猩猩组织。所考察的 20 种癌症均有显著年龄加速，平均 36 岁。构成时钟的 353 个 CpG 位点按染色质状态和组织差异作了表征。作者提出，DNA 甲基化年龄衡量的是表观遗传维持系统的累积效应（[Horvath 2013](https://pubmed.ncbi.nlm.nih.gov/24138928/)）。
- **死亡率。** 在四个老年人纵向队列中，Δage（甲基化年龄减实际年龄）高 5 岁，校正年龄和性别后死亡风险高 21%，进一步校正童年智商、教育、社会阶层、高血压、糖尿病、心血管病和 APOE e4 状态后为 16%。Δage 的遗传度为 0.43（[Marioni 2015](https://pubmed.ncbi.nlm.nih.gov/25633388/)）。
- **PhenoAge（2018）。** 它利用表型年龄的综合临床指标构建，在全因死亡、癌症、健康寿命、身体功能和阿尔茨海默病方面优于此前的指标；相对于实际年龄更高的表观遗传年龄，与促炎和干扰素通路激活增多相关（[Levine 2018](https://pubmed.ncbi.nlm.nih.gov/29676998/)）。
- **GrimAge（2019）。** 由七种血浆蛋白的 DNAm 替代指标加吸烟包年估计构成。它对死亡时间（Cox P=2.0E-75）、冠心病时间（P=6.2E-24）和癌症时间（P=1.3E-12）的预测优于现有时钟（[Lu 2019](https://pubmed.ncbi.nlm.nih.gov/30669119/)）。
- **DunedinPACE（2022）。** 一种衰老速度的血液生物标志物，重测信度高，与发病、失能和死亡相关，提示有童年逆境的年轻人衰老更快。效应量与 GrimAge 相近，并在其基础上增加了预测力（[Belsky 2022](https://pubmed.ncbi.nlm.nih.gov/35029144/)）。

## 局限

- **可靠性。** 技术噪声使六种主要时钟的重复样本之间相差最多 9 岁；主成分版本使多数重复样本差距在 1.5 岁以内（[Higgins-Chen 2022](https://pubmed.ncbi.nlm.nih.gov/36277076/)）。
- **机制不清。** 一篇综述列出了理解时钟机制和生物标志物效用的关键挑战，以及预测个人衰老轨迹的伦理问题（[Bell 2019](https://pubmed.ncbi.nlm.nih.gov/31767039/)）。
- **是关联，不是干预。** 死亡率结果来自观察性队列，尚未证明时钟可作为干预结局的可靠替代指标。
- **不同时钟回答不同问题。** Horvath 估计年龄；GrimAge 估计与死亡相关的风险；DunedinPACE 估计速度。数字不能互换。

## 后续

CALERIE 试验在热量限制下测量了衰老生物标志物（见 [CALERIE 页面](/zh-cn/trials/calerie/)）。本站[量化自我部分](/zh-cn/quantified-self/)涵盖其他生物标志物。

## 对生物黑客意味着什么

- 消费级检测给出的单个“生物年龄”数字，可能因噪声而相差数岁。重复检测和检测所报告的可靠性，比标题数字更重要。
- 不要把时钟分数的变化当作干预有效或寿命改变的证据。
- 除时钟外，优先看可以据此行动的临床指标（血压、血糖、血脂）。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 甲基化时钟可跨组织追踪实际年龄 | B | Horvath 2013；Hannum 2013 |
| 时钟加速与死亡率相关 | B | Marioni 2015；Lu 2019 |
| 时钟变化说明某干预延长了寿命 | 未发现 | — |

## 边界

本页不提供产品比较、价格、方案或剂量。

## 另见

- [CALERIE](/zh-cn/trials/calerie/)
- [雷帕霉素与 ITP](/zh-cn/studies/itp-rapamycin-2009/)
- [研究库](/zh-cn/studies/)
- [量化自我概览](/zh-cn/quantified-self/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)
- [表观遗传时钟](/zh-cn/cellular/epigenetic-clocks/)
