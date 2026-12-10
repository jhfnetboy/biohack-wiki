---
title: "Jinek 2012 与 CRISPR 基因组编辑的起点"
titleZh: "Jinek 2012 与 CRISPR 基因组编辑的起点"
description: "2012 年《Science》论文证明 Cas9 可由向导 RNA 编程，以及此前的细菌研究、2013 年的人类细胞论文和脱靶警告。仅供教育。"
entityType: "study"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "CRISPR-Cas9"
  - "Jinek Chylinski Doudna Charpentier"
evidenceLevel: "D"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "clinical-partial"
regulatoryStatus: "该编辑方法已用于受监管的临床产品；状态见 Casgevy 页面。"
pmid: "22745249"
doi: "10.1126/science.1225829"
design: "In vitro biochemistry (no animals or humans)"
species: "In vitro (bacterial proteins and RNAs)"
sampleSize: "not applicable"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/17379808/"
    title: "Barrangou R et al. (2007). CRISPR provides acquired resistance against viruses in prokaryotes. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21455174/"
    title: "Deltcheva E et al. (2011). CRISPR RNA maturation by trans-encoded small RNA and host factor RNase III. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    title: "Jinek M et al. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22949671/"
    title: "Gasiunas G et al. (2012). Cas9-crRNA ribonucleoprotein complex mediates specific DNA cleavage for adaptive immunity in bacteria. Proc Natl Acad Sci U S A"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287718/"
    title: "Cong L et al. (2013). Multiplex genome engineering using CRISPR/Cas systems. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287722/"
    title: "Mali P et al. (2013). RNA-guided human genome engineering via Cas9. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23792628/"
    title: "Fu Y et al. (2013). High-frequency off-target mutagenesis induced by CRISPR-Cas nucleases in human cells. Nat Biotechnol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33283989/"
    title: "Frangoul H et al. (2021). CRISPR-Cas9 Gene Editing for Sickle Cell Disease and β-Thalassemia. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    title: "The Nobel Prize in Chemistry 2020: press release (Charpentier and Doudna)"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 20
---

2012 年 6 月，Jinek、Chylinski、Fonfara、Hauer、Doudna 和 Charpentier 在试管中证明，细菌蛋白 Cas9 可以由一条短 RNA 引导，切割指定的 DNA 序列。这一发现是目前大多数基因组编辑项目的基础。本页解释这篇论文、前后相关工作及其局限，是教育性总结，不是操作方案。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 论文证明了什么？ | Cas9 与 crRNA、tracrRNA 配对后切开靶 DNA 双链，两条 RNA 还可融合成一条向导 | D（体外） |
| 是在细胞里做的吗？ | 这篇论文不是。人类细胞的工作出现在 2013 年 | D |
| 为什么重要？ | 它让切割指定 DNA 序列变成换一条向导 RNA 的事，并促成 Charpentier 和 Doudna 获 2020 年诺贝尔化学奖 | 二手来源 |
| 主要安全担忧？ | 在不完全匹配的位点脱靶切割 | D |

## 背景

- **细菌免疫。** Barrangou 等（2007）发现，受病毒攻击后，细菌会整合来自噬菌体基因组的新间隔序列；增减特定间隔序列会改变噬菌体抗性；CRISPR 与 cas 基因提供抗性，特异性由间隔序列与噬菌体序列的相似性决定（[Barrangou 2007](https://pubmed.ncbi.nlm.nih.gov/17379808/)）。
- **tracrRNA。** Deltcheva 等（2011）在化脓性链球菌中发现一种反式编码的小 RNA tracrRNA，与 crRNA 前体的重复区有 24 个核苷酸互补，并与 RNase III 和 Csn1（Cas9）蛋白一起指导 crRNA 成熟（[Deltcheva 2011](https://pubmed.ncbi.nlm.nih.gov/21455174/)）。

## 设计

Jinek 等使用纯化的化脓性链球菌 Cas9、合成 RNA 和体外 DNA 靶标，测试切割 DNA 需要哪些 RNA 成分和 Cas9 结构域。这是一篇生物化学论文：没有细胞、动物或患者。

## 已发表的结果

成熟 crRNA 与 tracrRNA 碱基配对形成双 RNA 结构，引导 Cas9 使靶 DNA 发生双链断裂。在与 crRNA 向导序列互补的位点，Cas9 的 HNH 结构域切割互补链，RuvC 样结构域切割非互补链。把 tracrRNA:crRNA 改造成单一嵌合 RNA 同样能引导 Cas9 序列特异性切割，作者称这凸显了 RNA 可编程基因组编辑的潜力（[Jinek 2012](https://pubmed.ncbi.nlm.nih.gov/22745249/)）。

Gasiunas 等（2012）独立证明，嗜热链球菌 Cas9–crRNA 复合物在体外于与 crRNA 互补的位点造成双链断裂，用 RuvC 和 HNH 两个活性位点分别切开相反的两条链，并指出这为通用的可编程 RNA 引导核酸内切酶铺平了道路（[Gasiunas 2012](https://pubmed.ncbi.nlm.nih.gov/22949671/)）。

## 后续

- **人和小鼠细胞（2013）。** Cong 等改造了两种 II 型 CRISPR/Cas 系统，证明 Cas9 可由短 RNA 引导切割人和小鼠细胞的内源位点，可转为切口酶以促进同源定向修复，一个 CRISPR 阵列还能同时编辑多个位点（[Cong 2013](https://pubmed.ncbi.nlm.nih.gov/23287718/)）。Mali 等报告在 AAVS1 位点，293T 细胞的靶向率为 10–25%，诱导多能干细胞为 2–4%（[Mali 2013](https://pubmed.ncbi.nlm.nih.gov/23287722/)）。
- **脱靶警告。** Fu 等（2013）发现六条向导 RNA 中四条在人类内源位点有脱靶改变；含最多五个错配的位点也被突变，许多位点的频率与预期靶点相当甚至更高（[Fu 2013](https://pubmed.ncbi.nlm.nih.gov/23792628/)）。
- **临床应用。** Frangoul 等（2021）编辑 CD34+ 细胞中的 BCL11A 红系增强子；两名患者（一名输血依赖型 β 地中海贫血，一名镰状细胞病）一年多后等位基因编辑水平高、胎儿血红蛋白升高、脱离输血，镰状细胞病患者不再发生血管闭塞事件（[Frangoul 2021](https://pubmed.ncbi.nlm.nih.gov/33283989/)）。见 [Casgevy 试验页面](/zh-cn/trials/casgevy-climb/)。
- **认可。** 2020 年诺贝尔化学奖授予 Emmanuelle Charpentier 和 Jennifer A. Doudna（[诺贝尔奖](https://www.nobelprize.org/prizes/chemistry/2020/press-release/)）。

## 局限

- 2012 年论文是体外研究，不能说明在人体中的编辑效率或安全性。
- 早期编辑工具存在脱靶活性（Fu 2013），编辑率随细胞类型变化（Mali 2013）。
- 其他团队同期得到了相关结果（Gasiunas 2012）。
- 切断不等于精确编辑；更晚的工具（碱基编辑器和先导编辑器）见[遗传部分](/zh-cn/genetic/)。

## 对生物黑客意味着什么

- CRISPR 是研究和临床工具。人体证据最强的是特定血液病，在医院采集细胞并预处理后进行。
- 这些论文不支持“自己动手”或“基因黑客”套件的说法；人体数据来自受监管的试验。
- 读到 CRISPR 的说法时，问：哪种细胞、哪种编辑、多少患者、随访多久。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| Cas9 可被向导 RNA 编程以切割 DNA | D | 体外（Jinek 2012、Gasiunas 2012） |
| 在人类细胞中有效 | D | 细胞系研究（Cong、Mali 2013） |
| 会发生脱靶切割 | D | Fu 2013 |
| 对血液病有临床获益 | B | 小型临床系列；更大试验见 Casgevy 页面 |

## 边界

本页不提供向导设计、操作方案、剂量或材料购买渠道。

## 另见

- [Casgevy（exa-cel）与 CLIMB 试验](/zh-cn/trials/casgevy-climb/)
- [NTLA-2001 治疗 ATTR 淀粉样变](/zh-cn/trials/ntla-2001-attr/)
- [研究库](/zh-cn/studies/)
- [遗传概览](/zh-cn/genetic/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)
