---
title: "编辑安全性与脱靶"
titleZh: "编辑安全性与脱靶"
description: "脱靶切割、大片段缺失与递送毒性对 CRISPR 药物意味着什么——GUIDE-seq、Kosicki 重排与肝损伤信号。"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "off-target editing"
  - "GUIDE-seq"
  - "CRISPR safety"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "Editing safety is reviewed case-by-case in INDs/BLAs. FDA treats CRISPR in humans as gene therapy. Late-stage liver toxicity has halted some in-vivo programmes (2025 Intellia reports)."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/25513782/"
    title: "Tsai SQ et al. (2015). GUIDE-seq enables genome-wide profiling of off-target cleavage… Nat Biotechnol 33(2):187-197"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30010673/"
    title: "Kosicki M et al. (2018). Repair of DSBs induced by CRISPR-Cas9 leads to large deletions and complex rearrangements. Nat Biotechnol 36(8):765-771"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41530266/"
    title: "Freedman BS et al. (2026). Monitoring biological effects of somatic cell genome editing. Nat Rev Genet 27(4):323-342"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.genengnews.com/topics/genome-editing/patient-dies-after-treatment-with-intellia-crispr-therapy-in-phase-iii-trial/"
    title: "GEN (7 Nov 2025). Patient dies after Intellia nex-z; Phase III on hold"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-new-safety-warning-and-revised-indication-limits-use-elevidys-following-reports-fatal"
    title: "FDA (14 Nov 2025). Elevidys boxed warning for acute liver failure"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA self-administration / DIY gene therapy warning"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38661449/"
    title: "Frangoul H et al. (2024). Exa-cel SCD trial safety context"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31273115/"
    title: "Zettler PJ et al. (2019). Regulating genetic biohacking. Science 365(6448):34-36"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 21
---

基因组编辑的失败不止于“切错碱基”。脱靶切割、大片段缺失、染色体重排、免疫反应与递送器官毒性都重要。受监管试验会测量这些；DIY 试剂盒不会。

## 一览

| Hazard | What sources show | Example |
| --- | --- | --- |
| Off-target cleavage | GUIDE-seq profiles genome-wide Cas9 off-targets. | Tsai 2015 |
| Large deletions / rearrangements | CRISPR DSBs can yield large deletions and complex repairs. | Kosicki 2018 |
| Delivery / organ toxicity | AAV and LNP programmes can injure liver; Elevidys label 2025; Intellia 2025 hold. | FDA; GEN |
| Conditioning toxicity | Ex vivo CRISPR inherits busulfan/transplant risks. | Frangoul 2024 |

## 脱靶检测

Tsai et al. (2015) introduced **GUIDE-seq**, tagging DSBs to map Cas9 off-target sites genome-wide in living cells. Modern programmes combine GUIDE-seq-like methods, in silico nomination, and orthogonal assays. Freedman et al. (2026) review monitoring biological effects of somatic editing.

## 靶上复杂性

Kosicki et al. (2018) showed that Cas9-induced DSB repair can produce **large deletions and complex rearrangements**, not only small indels—important for interpreting “editing efficiency” percentages.

## 递送与全身安全

Even perfect on-target edits fail if the vector harms the patient. FDA’s **14 Nov 2025** Elevidys action (boxed warning; ambulatory-only) followed fatal acute liver failure reports. GEN (Nov 2025) reported a death after Intellia’s in-vivo CRISPR nex-z amid Phase 3 holds—delivery/toxicity investigation ongoing in those reports. Ex vivo medicines such as Casgevy shift risk toward myeloablation and engraftment rather than systemic LNP/AAV exposure.

## DIY 角度

Zettler et al. (2019) and FDA consumer pages stress that genetic biohacking sits poorly inside drug/device law when people self-administer. **No off-target assay replaces clinical manufacturing controls.**

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| Cas9 off-targets can be mapped genome-wide | A (methods) | Tsai 2015 |
| CRISPR DSBs can cause large deletions | A (cells) | Kosicki 2018 |
| Gene-therapy delivery can cause fatal liver injury | Regulatory + cases | FDA 2025; 2025 trial reports |

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [CRISPR-Cas9](/zh-cn/genetic/crispr-cas9/)
- [In-vivo gene editing](/zh-cn/genetic/in-vivo-editing/)
- [AAV gene therapy](/zh-cn/genetic/aav-gene-therapy/)
- [DIY gene therapy claims](/zh-cn/genetic/diy-gene-therapy/)
- [医疗免责声明](/zh-cn/disclaimer/)
