---
title: "表观基因组编辑"
titleZh: "表观基因组编辑"
description: "不切断 DNA 的可编程表达调控：dCas9-p300 组蛋白乙酰化、CRISPRoff 可遗传沉默，以及为何这不是 DIY 基因治疗。"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "epigenetic editing"
  - "dCas9-p300"
  - "CRISPRoff"
  - "CRISPRa"
  - "CRISPRi"
evidenceLevel: "B"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "research"
regulatoryStatus: "No FDA-approved human epigenome-editing medicine was identified for this page as of last review. Tools remain largely preclinical/research. Distinct from nuclease CRISPR drug products (e.g. Casgevy) and from illegal DIY gene-therapy kits."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/23452860/"
    title: "Qi LS et al. (2013). Repurposing CRISPR as an RNA-guided platform for sequence-specific control of gene expression. Cell 152(5):1173-1183"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23849981/"
    title: "Gilbert LA et al. (2013). CRISPR-mediated modular RNA-guided regulation of transcription in eukaryotes. Cell 154(2):442-451"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25849900/"
    title: "Hilton IB et al. (2015). Epigenome editing by a CRISPR-Cas9-based acetyltransferase… Nat Biotechnol 33(5):510-517"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://doi.org/10.1038/nbt.3199"
    title: "DOI 10.1038/nbt.3199 — Hilton et al. Nat Biotechnol epigenome editing"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33838111/"
    title: "Nuñez JK et al. (2021). Genome-wide programmable transcriptional memory by CRISPR-based epigenome editing. Cell 184(9):2503-2519.e17"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36652535/"
    title: "Qian J et al. (2023). Multiplex epigenome editing of MECP2 to rescue Rett syndrome neurons. Sci Transl Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31273115/"
    title: "Zettler PJ et al. (2019). Regulating genetic biohacking. Science 365(6448):34-36"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34048692/"
    title: "Lovell-Badge R et al. (2021). ISSCR Guidelines update — stem-cell / genome research norms context"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=epigenome%20editing%20OR%20CRISPRoff%20OR%20dCas9-KRAB&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount=3 for epigenome editing OR CRISPRoff OR dCas9-KRAB (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28712537/"
    title: "Russell S et al. (2017). Luxturna AAV gene replacement — contrast modality (DNA delivery, not epigenome edit)"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 18
---

表观基因组编辑使用可编程 DNA 结合蛋白（通常是无核酸酶活性的 Cas9，**dCas9**）融合染色质修饰结构域，在**不切断 DNA 双螺旋**的情况下上调或下调基因。奠基性 **CRISPRi** 论文（Qi 等 2013；Gilbert 等 2013）显示催化失活 Cas9 可在不切割 DNA 的情况下抑制或激活转录；Hilton 等（2015）加入 dCas9-p300 组蛋白乙酰化，Nuñez 等（2021）提出 CRISPRoff 可遗传沉默。**这是研究技术——不是消费级试剂盒类别。**

## 一览

| 工具 / 论文 | 作用 | 来源 |
| --- | --- | --- |
| CRISPRi 奠基（Qi / Gilbert 2013） | 催化失活 Cas9 + gRNA 阻断转录（先细菌后真核）；融合招募抑制/激活结构域且无 DSB；Gilbert 的 RNA-seq 显示高特异性 | *Cell* |
| dCas9-p300（Hilton 2015） | dCas9 融合 p300 乙酰转移酶核心；沉积 H3K27ac；可从启动子与近/远端增强子激活；单条 gRNA 即可 | *Nat Biotechnol* |
| CRISPRoff（Nuñez 2021） | 瞬时 dCas9 融合写入器建立 DNA 甲基化 + 抑制性组蛋白修饰；沉默可经细胞分裂与干细胞→神经元分化维持 | *Cell* |
| 相对核酸酶 CRISPR | 无故意双链断裂；脱靶与持久性剖面不同于切割型药物 | 工具论文 |
| 监管对照 | FDA 将人体 CRISPR 基因治疗按 IND/BLA 路径管理；销售用于自我给药的 DIY 基因治疗试剂盒违法 | FDA 自我给药页 |
| 临床批准 | 本页未发现已批准的人体表观基因组编辑药物 | — |
| 注册数量 | 2026-12-10 ClinicalTrials.gov 相关检索 **3** 项 | API |

## “表观基因组编辑”指什么

经典 CRISPR-Cas9 药物（如 [Casgevy](/zh-cn/genetic/casgevy/)）在序列层面制造靶向断裂或依赖编辑结果。表观基因组编辑器则招募染色质标记的写入或擦除器：

- **CRISPRi 奠基：** Qi 等（《Cell》2013）显示催化失活 Cas9（dCas9）与向导 RNA 共表达可特异干扰转录延伸或因子结合——即 **CRISPR interference**——在大肠杆菌中高效抑制靶基因且在其测定中无明显脱靶，并支持可逆多重抑制与早期哺乳动物证据。Gilbert 等（《Cell》2013）将该平台扩展到人与酵母：dCas9 融合效应结构域即可稳定抑制或激活，位点仅由 sgRNA 决定；融合抑制结构域可沉默多个内源基因，RNA-seq 显示 **高度特异** 的 CRISPRi 抑制。
- **激活（CRISPRa 类）：** Hilton 的 dCas9-p300 在靶位点催化组蛋白 H3 第 27 位赖氨酸乙酰化，从启动子与增强子产生稳健转录激活，并在报告的全基因组测定中显示高特异性。
- **抑制 / 记忆（CRISPRi / CRISPRoff 类）：** Nuñez 等（《Cell》2021；PMID 33838111）提出 **CRISPRoff**：由**单一失活 Cas9 融合蛋白**构成的可编程表观遗传记忆写入器，可写入 **DNA 甲基化**与**抑制性组蛋白修饰**。瞬时 CRISPRoff 表达启动高度特异的甲基化与基因抑制，并在细胞分裂及**干细胞 → 神经元**分化中维持。全基因组筛选加染色质标记分析确立可遗传沉默规则；sgRNA 可沉默**绝大多数**基因，包括许多**缺乏经典 CpG 岛（CGI）**者，靶向窗口可超出注释 CGI——扩展了经典以 CGI 为中心的沉默模型。作者列出全基因组筛选、多重细胞工程、增强子沉默与表观遗传遗传机制等应用。CRISPRoff 是 2013 可逆 CRISPRi 之上的*表观遗传记忆*层——仍是**细胞工具论文**，不是消费试剂盒。

这些论文确立的是**细胞中的能力**，不是获批疗法。



## 临床前疾病模型（不是药物）

Qian 等（PMID 36652535，2023）用**多重表观基因组编辑**在 Rett 综合征（RTT）人胚胎干细胞及衍生神经元中，尝试从失活 X 染色体重新激活沉默的野生型 *MECP2* 等位基因——包括 dCas9-Tet1 启动子去甲基化等。这是表观遗传再激活可在体外恢复 MECP2 表达的重要**疾病模型演示**。它**不是** FDA 批准疗法，也不给 DIY 表观试剂盒授权。

## 对生物黑客读者为何重要

营销有时把“CRISPR”糊成单一 DIY 承诺。表观基因组编辑澄清三点：

1. **切割 vs 调控。** 保留序列的控制可能降低部分 DSB 基因毒性——但引入自身的持久表观遗传脱靶与可遗传性问题。
2. **实验室工具 ≠ 药物。** 递送、免疫原性、特异性与长期染色质稳定性仍需 IND 级包装。
3. **非法试剂盒。** 无论声称切割还是表观机制，FDA 自我给药页与 Zettler 等（2019）均适用于在受监管路径外销售“人体 CRISPR”。见 [DIY 基因治疗宣称](/zh-cn/genetic/diy-gene-therapy/)。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| dCas9 + gRNA 可不切割 DNA 而抑制转录（CRISPRi） | B（工具） | Qi 2013; Gilbert 2013 |
| dCas9-p300 可经 H3K27ac 从启动子/增强子激活基因 | B（工具） | Hilton 2015 |
| CRISPRoff 可启动经分化维持的可遗传基因沉默 | B（工具） | Nuñez 2021 |
| 多重表观编辑可在 RTT 细胞模型中再激活 Xi *MECP2* | B（临床前） | Qian 2023 |
| 表观基因组编辑是 FDA 已批准的人体疗法类别 | 未发现证据 | — |
| 销售用于自我给药的 DIY 基因治疗试剂盒在所引美国框架下违法 | 监管 | FDA 页 |

## 未决问题

- 哪些疾病需要持久表观沉默而非可逆 CRISPRi？
- CRISPRoff 标记在人体原代组织中数年稳定性如何？
- 临床表观编辑器是否仍受与核酸酶 CRISPR 相同的递送瓶颈（LNP、AAV 嗜性、再给药）？

## 限度

本页不提供剂量、滴定、注射或植入手法、制备步骤、向导 RNA 配方或购买渠道。

## 另见

- [CRISPR-Cas9](/zh-cn/genetic/crispr-cas9/)
- [碱基与先导编辑](/zh-cn/genetic/base-and-prime-editing/)
- [编辑安全性](/zh-cn/genetic/editing-safety/)
- [DIY 基因治疗宣称](/zh-cn/genetic/diy-gene-therapy/)
- [表观遗传时钟](/zh-cn/genetic/epigenetic-clocks/)
- [医疗免责声明](/zh-cn/disclaimer/)
