---
title: "表观遗传时钟"
titleZh: "表观遗传时钟"
description: "从 Horvath 到 GrimAge 和 DunedinPACE 的 DNA 甲基化年龄预测器：它们测量什么、预测死亡的能力如何，以及为何单次读数意义有限。"
entityType: "topic"
domain: "cellular"
domains:
  - "cellular"
  - "genetic"
aliases:
  - "DNA 甲基化年龄"
  - "DNAm age"
  - "Horvath 时钟"
  - "GrimAge"
  - "DunedinPACE"
  - "PhenoAge"
  - "生物学年龄"
evidenceLevel: "B"
layer: "observe"
goals:
  - extend
maturity: "research"
regulatoryStatus: "研究与消费保健用途。2026 年 12 月 10 日未发现任何表观遗传时钟检测被 FDA 作为诊断批准；消费检测不作疾病宣称销售。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/24138928/"
    title: "Horvath S (2013). DNA methylation age of human tissues and cell types. Genome Biol 14:R115"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23177740/"
    title: "Hannum G et al. (2013). Genome-wide methylation profiles reveal quantitative views of human aging rates. Mol Cell 49:359-67"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29676998/"
    title: "Levine ME et al. (2018). An epigenetic biomarker of aging for lifespan and healthspan (PhenoAge). Aging (Albany NY) 10:573-91"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30669119/"
    title: "Lu AT et al. (2019). DNA methylation GrimAge strongly predicts lifespan and healthspan. Aging (Albany NY) 11:303-27"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35029144/"
    title: "Belsky DW et al. (2022). DunedinPACE, a DNA methylation biomarker of the pace of aging. eLife 11:e73420"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25633388/"
    title: "Marioni RE et al. (2015). DNA methylation age of blood predicts all-cause mortality in later life. Genome Biol 16:25"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29643443/"
    title: "Horvath S, Raj K (2018). DNA methylation-based biomarkers and the epigenetic clock theory of ageing. Nat Rev Genet 19:371-84"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36277076/"
    title: "Higgins-Chen AT et al. (2022). A computational solution for bolstering reliability of epigenetic clocks. Nat Aging 2:644-61"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36855161/"
    title: "Bernabeu E et al. (2023). Refining epigenetic prediction of chronological and biological age. Genome Med 15:12"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37118425/"
    title: "Waziry R et al. (2023). Effect of long-term caloric restriction on DNA methylation measures of biological aging (CALERIE). Nat Aging 3:248-57"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31496122/"
    title: "Fahy GM et al. (2019). Reversal of epigenetic aging and immunosenescent trends in humans (TRIIM). Aging Cell 18:e13028"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/search?term=epigenetic%20clock%20aging"
    title: "ClinicalTrials.gov 检索：epigenetic clock aging"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 3
---

表观遗传时钟是一种统计模型，根据基因组中许多位点的 DNA 甲基化水平估计年龄。由这种时钟得出的「生物学年龄」常被作为长寿读数销售。本页介绍主要时钟测量什么、它们预测疾病和死亡的能力，以及为何单次读数是薄弱的证据。本页不背书任何检测，也不解读个人结果。

## 速览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| DNA 甲基化能估计年龄吗？ | 能。2013 年 Horvath 时钟用 353 个甲基化位点跨组织估计年龄。 | 模型，广泛重现 |
| 「加速」的表观遗传年龄能预测死亡吗？ | 能，作为关联。比实际年龄高 5 年与死亡风险高 16–21% 相关。 | B（队列荟萃分析） |
| 哪种时钟预测最好？ | 第二代时钟（GrimAge、DunedinPACE、PhenoAge）在健康结局上优于第一代。 | B |
| 单次读数可靠吗？ | 否。早期时钟重复检测时噪声大；可靠性是活跃的改进方向。 | 方法研究 |
| 你能降低自己的时钟吗？ | 少数试验能略微改变时钟指标；尚无证据显示这能延长人类寿命。 | 小变化为 A，无结局证明 |

## 几代时钟

**第一代（以实际年龄训练）。**

- **Horvath（2013）** 用跨 51 种组织的约 8,000 个样本、353 个 CpG 位点构建了多组织预测器。它对胚胎和诱导多能干细胞读数接近零，而所检查的全部 20 种癌症都显示甲基化年龄加速（平均 +36 岁）。Horvath 提出它测量的是「表观遗传维持系统的累积效应」。
- **Hannum（2013）** 从 656 名 19–101 岁者的 45 万多个 CpG 标记构建了基于血液的模型，并显示衰老速率受性别和遗传变异影响。

**第二代（以健康和死亡训练）。**

- **PhenoAge（Levine 2018）** 以「表型年龄」的复合临床指标训练，比以年龄训练的时钟更好地预测寿命和健康寿命。
- **GrimAge（Lu 2019）** 结合七种血浆蛋白和吸烟包年的 DNAm 替代指标。作者报告它在预测至死亡时间（Cox P=2.0×10⁻⁷⁵）、至冠心病时间和至癌症时间方面「在现有表观遗传时钟中脱颖而出」。
- **DunedinPACE（Belsky 2022）** 从单次血样估计衰老的*速度*（每日历年的生物学年数），以 Dunedin 队列中 19 个器官系统生物标志物 20 年的变化训练。它重复检测高度可靠，与病残、残疾和死亡相关，在 GrimAge 之外增加了预测力。

## 时钟预测什么

Marioni 等（2015）汇总了四个老年人纵向队列，发现甲基化年龄与实际年龄之间 5 年的差距（「Δage」）在校正年龄与性别后与死亡风险高 21% 相关，在进一步校正 IQ、教育、社会阶层、高血压、糖尿病、心血管病和 APOE 状态后为 16%。这些是关联，并非甲基化改变导致死亡的证明。

Horvath 与 Raj（2018）综述把时钟定位为将发育与维持过程和衰老联系起来，同时告诫时钟是预测模型，而非已验证的衰老机制。

## 干预能改变时钟吗？

- **热量限制（CALERIE，2023）。** Waziry 等重新分析了随机 CALERIE 试验（n=220，25% 热量限制 vs 自由进食，持续 2 年），发现 CR 减慢了 DunedinPACE，但未显著改变 Horvath 或 PhenoAge 时钟。这是迄今最强的随机信号，且幅度很小。
- **胸腺再生试点（TRIIM，2019）。** Fahy 等给 9 名男性一年方案，报告平均表观遗传年龄比无治疗对照低约 2.5 岁，停药六个月后 GrimAge 仍低约 2 岁。这是一项联合用药的小型、无对照试点，不是已验证的抗衰老治疗；本页不描述其方案。

2026 年 12 月 10 日，ClinicalTrials.gov 对「epigenetic clock aging」的检索返回的注册研究大多把时钟用作结局指标，而非检验降低时钟的产品。

## 监管与消费市场

- 消费级「生物学年龄」检测测量血液或唾液的甲基化并报告时钟估计。本页未发现任何表观遗传时钟检测被 FDA 作为诊断批准；此类检测作为保健产品销售，不作疾病宣称。
- 若干时钟（GrimAge、DunedinPACE、PhenoAge）授权给商业实体，部分学术作者披露了相关利益（见其论文）。
- 本页不列任何检测、品牌或价格。

## 争议与风险

- **可靠性。** Higgins-Chen 等（2022）显示早期时钟在同一样本重测时可能明显变化，这对追踪个体随时间变化很重要；他们提出一种主成分方法来改善。单次读数可能有噪声。
- **实际 vs. 生物学。** 以年龄训练的时钟（Horvath、Hannum）测量甲基化与日历年龄的吻合程度；它们并非最擅长预测健康。第二代时钟为此而建，但仍只在群体层面预测风险。
- **相关而非因果。** 降低时钟数值尚未被证明能延长人类寿命。
- **个体解读。** Bernabeu 等（2023）指出更好的模型能改善预测，但群体层面的准确性不能转化为精确的个人「年龄」。
- **营销超前于证据。** 把时钟读数作为可行动的「生物学年龄」销售，超前于结局数据所支持的范围。

## 关键研究

| 研究 | 设计 | 发现 | 局限 |
| --- | --- | --- | --- |
| Horvath 2013 | 8,000 个样本，82 个数据集，51 种组织 | 多组织 DNA 甲基化年龄预测器；胚胎和 iPS 细胞中接近零 | 预测实足年龄 |
| Hannum 2013 | 全血，656 人，19 至 101 岁 | 基于甲基化的衰老速率定量模型 | 仅血液 |
| Marioni 2015 | 四个老年人纵向队列 | 甲基化年龄差高 5 年：死亡风险高 21% | 观察性 |
| Levine 2018（PhenoAge） | 基于血液 | DNAm PhenoAge 在死亡和健康寿命结局上优于早期指标 | 基于血液训练 |
| Lu 2019（GrimAge） | 大型验证集 | GrimAge 强烈预测死亡时间、冠心病和癌症 | 观察性 |
| Belsky 2022（DunedinPACE） | Dunedin 队列，二十年 | 单时间点血液检测衰老速度；重测信度高 | 生物标志物 |
| Higgins-Chen 2022 | 计算再分析 | 技术噪声使重复样本间偏差达 9 年；主成分版本在 1.5 年内一致 | 方法 |
| Fahy 2019（TRIIM） | 小型试验，胸腺再生方案 | 1 年后平均表观遗传年龄比基线低约 1.5 年（研究结束时比无治疗对照低约 2.5 年） | 样本小（9 名男性）；无对照 |
| Waziry 2023（CALERIE） | 随机对照试验的事后分析，220 名成人，2 年 | 热量限制减缓衰老速度（DunedinPACE） | 事后分析 |
## 证据小结

| 论断 | 等级 | 依据 |
| --- | --- | --- |
| DNA 甲基化可跨组织估计实际年龄 | 模型，已重现 | Horvath 2013；Hannum 2013 |
| 加速的表观遗传年龄与更高死亡率相关 | B | Marioni 2015（4 个队列） |
| GrimAge/DunedinPACE 比年龄训练时钟更好地预测死亡和疾病 | B | Lu 2019；Belsky 2022 |
| 热量限制减慢某项表观遗传衰老速度指标 | A，效应小 | CALERIE 重分析（Waziry 2023） |
| 降低时钟能延长人类寿命 | 未找到证据 | — |

等级遵循本站[证据分级](/zh-cn/overview/evidence-and-safety/)。本页的 `B` 反映观察性的死亡率关联。

## 边界

本页不推荐任何检测，不解读个人结果，也不提供改变时钟读数的方案。不点名任何产品，不列价格。

## 另见

- [细胞与再生总览](/zh-cn/cellular/)
- [部分表观遗传重编程](/zh-cn/cellular/partial-reprogramming/)
- [衰老的标志](/zh-cn/goals/longevity/hallmarks-of-aging/)
- [端粒与端粒检测](/zh-cn/cellular/telomeres/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)
- [Horvath 2013 与表观遗传时钟](/zh-cn/studies/horvath-2013-epigenetic-clock/)
