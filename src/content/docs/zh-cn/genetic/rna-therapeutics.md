---
title: "RNA 治疗"
titleZh: "RNA 治疗"
description: "不切割 DNA 的反义寡核苷酸与 RNAi 药物：nusinersen、patisiran、inclisiran 关键数字，以及它们与 CRISPR 的差别。"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "antisense oligonucleotide"
  - "ASO"
  - "RNAi"
  - "siRNA"
  - "nusinersen"
  - "patisiran"
  - "Spinraza"
  - "Onpattro"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "Multiple approved ASO/RNAi products (e.g. nusinersen/Spinraza; patisiran/Onpattro). They are regulated drugs/biologics, not DIY reagents."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/29091570/"
    title: "Finkel RS et al. (2017). Nusinersen versus Sham Control in Infantile-Onset SMA. N Engl J Med 377(18):1723-1732"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ema.europa.eu/en/medicines/human/EPAR/spinraza"
    title: "EMA EPAR: Spinraza (nusinersen)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29972753/"
    title: "Adams D et al. (2018). Patisiran, an RNAi Therapeutic, for Hereditary ATTR. N Engl J Med 379(1):11-21"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ema.europa.eu/en/medicines/human/EPAR/onpattro"
    title: "EMA EPAR: Onpattro (patisiran)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33212063/"
    title: "Adams D et al. (2021). Long-term safety and efficacy of patisiran… Lancet Neurol 20(1):49-59"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34215024/"
    title: "Gillmore JD et al. (2021). CRISPR-Cas9 In Vivo Gene Editing for TTR… (contrast modality)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=antisense%20oligonucleotide&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API totalCount antisense oligonucleotide (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA self-administration gene therapy page (contrast: approved RNA drugs ≠ DIY kits)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32187462/"
    title: "Ray KK et al. (2020). Two Phase 3 Trials of Inclisiran (ORION-10/11). N Engl J Med 382(16):1507-1519"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ema.europa.eu/en/medicines/human/EPAR/leqvio"
    title: "EMA EPAR: Leqvio (inclisiran)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 19
---
RNA 治疗通过反义寡核苷酸（ASO）或 RNA 干扰（RNAi）改变细胞处理信使 RNA 的方式——通常**不永久切割基因组 DNA**。它们是最成功的核酸药物之一，也是对照一次性 CRISPR 编辑器的有用参照。此处无给药说明。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| Nusinersen（Spinraza） | 婴儿型 SMA：运动里程碑应答 51%（37/73）对假手术 0%；无事件生存更好（HR 0.53）。 | Finkel 2017；EMA EPAR |
| Patisiran（Onpattro） | hATTR：18 个月 mNIS+7 LS 均值变化 −6.0 对安慰剂 +28.0（差 −34.0；P&lt;0.001）。 | Adams 2018；EMA EPAR |
| Inclisiran（Leqvio） | ORION-10/11：第 510 天 LDL-C 相对安慰剂降 52.3% / 49.9%。 | Ray 2020；EMA EPAR |
| 相对 CRISPR | 停药后效应通常可逆；无故意 DNA 双链断裂。 | 机制 |
| 试验体量 | 2026-12-10 ClinicalTrials.gov “antisense oligonucleotide” **224** 项。 | API |

## 它们是什么

ASO 结合转录本以调节剪接或促进降解。siRNA（RNAi）利用 RISC 切割互补 mRNA。递送化学很关键：脂质纳米粒（patisiran）与 GalNAc 偶联（inclisiran）实现肝靶向。与 [Casgevy](/zh-cn/genetic/casgevy/) 或[体内 CRISPR](/zh-cn/genetic/in-vivo-editing/) 不同，获批 RNA 药通常是标签下的慢性或间歇再给药方案——不是一次性基因组编辑。

## 关键试验表

| 产品 / 试验 | 设计快照 | 主要疗效信号 | 来源 |
| --- | --- | --- | --- |
| Nusinersen ENDEAR | 婴儿型 SMA vs 假手术 | 最终运动里程碑应答 **37/73（51%）** vs **0/37**；死亡/永久通气 HR **0.53**（P=0.005）；死亡 HR **0.37**（P=0.004） | Finkel *NEJM* 2017 |
| Patisiran APOLLO | hATTR 多神经病；n=225（148/77） | 18 月 mNIS+7 LS 均值 **−6.0** vs **+28.0**（差 **−34.0**；P&lt;0.001）；Norfolk QOL-DN 差 **−21.1**（P&lt;0.001） | Adams *NEJM* 2018 |
| Patisiran 全球 OLE | 开放标签延长期；12 月中期 | APOLLO-patisiran 相对原研究基线 mNIS+7 均值变化 **−4.0**（95% CI −7.7 至 −0.3）；输液反应常见；原安慰剂亚组疾病负担更高、死亡更多 | Adams *Lancet Neurol* 2021 |
| Inclisiran ORION-10 / 11 | 最大他汀下高 LDL-C；n=1561 / 1617 | 第 510 天 LDL-C ↓ **52.3%**（95% CI 48.8–55.7）/ **49.9%**（46.6–53.1）对安慰剂 | Ray *NEJM* 2020 |

EMA 对 Spinraza、Onpattro 与 Leqvio 的 EPAR 记录了这些模态的欧洲上市许可（2026-12-10 打开）。


Adams 等（《Lancet Neurol》2021；PMID 33212063）报告全球开放标签延长期 **12 个月**中期结果：从 APOLLO 继续用 patisiran 者，相对原研究基线的 mNIS+7 均值变化为 **−4.0**（95% CI −7.7 至 −0.3）；原安慰剂组转入活性药后也有改善。**204/211（97%）** 报告不良事件；**82（39%）** 严重不良事件；**23（11%）** 死亡——原安慰剂组进入时疾病负担更高、死亡更频繁。最常见治疗相关 AE 为轻中度输液相关反应。作者将中期结果表述为在可接受安全谱下维持疗效，仍需更长随访——不是 DIY RNAi 配方。

## 模态对比（高层）

| 模态 | 典型作用 | 再给药 | 是否改变基因组？ |
| --- | --- | --- | --- |
| ASO（如 nusinersen） | 结合 RNA → 剪接或敲低 | 长期 | 否 |
| GalNAc siRNA（如 inclisiran、patisiran 类） | RISC 介导 mRNA 切割 | 周期性 | 否 |
| AAV 基因替换 | 递送表达盒 | 常一次（免疫限制） | 通常为附加体载荷 |
| 体内 CRISPR / 碱基编辑器 | 编辑 DNA 序列 | 常一次 | 是 |

已批准寡核苷酸**不是**基因组编辑器。混淆上述行的营销是常见 DIY/消费级误解——见[DIY 基因治疗宣称](/zh-cn/genetic/diy-gene-therapy/)。

## 产业图景

Alnylam（RNAi）、Ionis（ASO）以及 Novartis（inclisiran）等伙伴主导特许经营。管线日益与瞄准同一蛋白（如 TTR、PCSK9）的体内基因编辑器竞争——见[体内编辑](/zh-cn/genetic/in-vivo-editing/)与 [Verve / Lilly](/zh-cn/companies/verve-therapeutics/)。本页不列价格。

## 争议与风险

- 注射部位与输注相关反应（ORION 中 inclisiran 部位 AE 多于安慰剂）。
- 终身或多年度再给药 vs 一次性编辑器的权衡（疗效持久性 vs 不可逆性）。
- DIY“基因治疗”营销错误混同获批寡核苷酸——FDA 禁止自我给药基因治疗试剂盒。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| Nusinersen 相对假手术改善婴儿 SMA 运动里程碑与生存 | A | Finkel 2017 |
| Patisiran 相对安慰剂改善 hATTR 神经病变评分 | A | Adams 2018 |
| Patisiran OLE 中期在 12 个月维持 mNIS+7 改善 | A | Adams 2021 |
| Inclisiran 在第 510 天使 LDL-C 相对安慰剂约降 50% | A | Ray 2020 |
| 获批 RNA 药等同基因组编辑器 | 错误 | 机制 / 标签 |

## 未决问题

- GalNAc RNAi 给药频率能否继续改善到足以削弱肝靶点“一次搞定”CRISPR 的价值主张？
- 标签应如何沟通慢性寡核苷酸的妊娠/哺乳数据缺口？
- 真实世界依从失败何时会抹去 III 期 LDL 或神经病变获益？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [Alnylam](/zh-cn/companies/alnylam/)
- [Ionis](/zh-cn/companies/ionis/)
- [诺华（Leqvio）](/zh-cn/companies/novartis-leqvio/)
- [体内基因编辑](/zh-cn/genetic/in-vivo-editing/)
- [AAV 基因治疗](/zh-cn/genetic/aav-gene-therapy/)
- [碱基编辑与先导编辑](/zh-cn/genetic/base-and-prime-editing/)
- [医疗免责声明](/zh-cn/disclaimer/)
