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
  - url: "https://pubmed.ncbi.nlm.nih.gov/28459458/"
    title: "Tsai SQ et al. (2017). CIRCLE-seq: a highly sensitive in vitro screen for genome-wide CRISPR-Cas9 nuclease off-targets. Nat Methods"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32541958/"
    title: "Lazzarotto CR et al. (2020). CHANGE-seq reveals genetic and epigenetic effects on CRISPR-Cas9 genome-wide activity. Nat Biotechnol"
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
    title: "Frangoul H et al. (2024). Exagamglogene Autotemcel for Severe Sickle Cell Disease. N Engl J Med 390(18):1649-1662"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31273115/"
    title: "Zettler PJ et al. (2019). Regulating genetic biohacking. Science 365(6448):34-36"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39576022/"
    title: "Assaf BT (2024). Systemic Toxicity of Recombinant Adeno-Associated Virus Gene Therapy Vectors. Toxicol Pathol 52(8):523-530"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14567964/"
    title: "Raper SE et al. (2003). Fatal SIRS after adenoviral OTCD gene transfer (Gelsinger)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14564000/"
    title: "Hacein-Bey-Abina S et al. (2003). LMO2-associated clonal T cell proliferation after SCID-X1 gene therapy"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 21
---
基因编辑安全涵盖脱靶切割、靶上复杂修复结局、染色体结构变异、递送毒性与长期恶性风险。本页汇总检测方法与主题风险，不是实验室手册。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 脱靶如何发现？ | GUIDE-seq、CIRCLE-seq、CHANGE-seq、全基因组测序等。 | 方法学文献 |
| 靶上“脏”吗？ | 大片段缺失、重排与转基因插入可发生在切割位点。 | 安全研究 |
| 递送风险 | LNP 肝毒性、AAV 剂量限制毒性、清髓（体外）。 | 产品标签 / 试验 |
| DIY | 无 IND 的自我编辑缺乏这些控制——见 [DIY 基因治疗](/zh-cn/genetic/diy-gene-therapy/)。 | FDA |



## 生化全基因组筛查（CIRCLE-seq / CHANGE-seq）

除活细胞中的 GUIDE-seq 外，**体外**生化筛查可扩展脱靶发现：

- **CIRCLE-seq**（Tsai 等，《Nat Methods》2017；PMID 28459458）使基因组 DNA 环化并以测序报告 Cas9 切割位点——该报告称相对此前基于细胞或生化的方法更灵敏且测序高效。
- **CHANGE-seq**（Lazzarotto 等，《Nat Biotechnol》2020；PMID 32541958）是可扩展/可自动化的标签化体外方法。对人类原代 T 细胞中 **13** 个治疗相关位点的 **110** 条 sgRNA 靶点应用，鉴定 **201,934** 个脱靶位点，并支持脱靶活性的机器学习预测器。

这些测定服务 IND 级脱靶包装；它们**不能**替代临床监测——DIY 试剂盒也不会做这些。

## 脱靶检测

Tsai 等（《Nat Biotechnol》2015；PMID 25513782）提出 **GUIDE-seq**（依靠测序的全基因组、无偏 DSB 鉴定）：双链寡聚脱氧核苷酸被捕获进核酸酶诱导的 DSB，再测序以在活细胞中定位切割位点。对两个真人细胞系中的 **13** 种 RNA 引导核酸酶应用后，GUIDE-seq 显示脱靶活性变异很大，且当时计算提名与 ChIP-seq 大多漏检——多数 GUIDE-seq 位点**未被**既有电脑方法预测。截短向导 RNA 在其实验中显著降低 RGN 诱导的脱靶 DSB。现代项目仍组合 GUIDE-seq 类细胞测定、电脑提名与正交生化筛查。敏感度与基准基因组选择影响“干净”判定；DIY 试剂盒不会跑这些包装。

## 靶上混乱

即便向导正确，双链断裂修复也可产生大片段缺失、倒位或染色体异位。碱基/先导编辑降低但对某些风险类别并非消除双链断裂负担——见[碱基与先导编辑](/zh-cn/genetic/base-and-prime-editing/)。

## 递送与系统安全

Assaf（2024）综述高剂量全身 rAAV（**>1×10¹⁴ vg/kg** 主题）可急性或延迟出现肝毒性、与补体/内皮损伤相关的血栓性微血管病及人–NHP 不完全一致——有助于解读 AAV 肝警告与体内编辑器递送相关暂停。

体外 CRISPR（Casgevy）继承移植毒性。体内 LNP CRISPR 在 2025 年 ATTR-CM 工作中显示肝信号（见[体内编辑](/zh-cn/genetic/in-vivo-editing/)）。AAV 有自身的肝与免疫问题。



## 历史基线（CRISPR 药物之前）

现代脱靶测定建立在更早的基因治疗灾难之上。**1999 年 Gelsinger** 腺病毒 OTCD 死亡（肝脏 Ad5 输注后致命 SIRS）与 γ-逆转录病毒矫正后的 **SCID-X1 LMO2 驱动白血病**，让监管明白：递送免疫与插入致癌可以抹掉临床胜利。详见[基因治疗安全史](/zh-cn/genetic/gene-therapy-safety-history/)（Raper 2002/2003；Hacein-Bey-Abina 2003）。CRISPR 项目仍继承这一课：既要测全基因组附带损害，也要测递送栈的器官毒性。

## DIY 角度

爱好者无法复制临床级脱靶表征、释放检测或长期随访。监管禁止销售自我给药基因治疗产品。

## 方法快照（非操作说明）

| 主题 | 文献强调什么 | 本站链接 |
| --- | --- | --- |
| 脱靶作图 | IND 资料下的正交测序（GUIDE-seq 族及后继） | 本页 |
| 靶上结构变异 | 即便向导“正确”，切割位点仍可能大片段缺失/重排 | 核酸酶 vs [碱基/先导](/zh-cn/genetic/base-and-prime-editing/) 权衡 |
| 体外预处理 | 白消安类毒性可主导急性安全（Casgevy 经验） | [Casgevy](/zh-cn/genetic/casgevy/) |
| 体内 LNP | 晚期队列可在早期数据温和后出现肝毒性 | [体内编辑](/zh-cn/genetic/in-vivo-editing/) |
| DIY | 无 IND 级脱靶资料包 | [DIY 基因治疗](/zh-cn/genetic/diy-gene-therapy/) |

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| 可编程核酸酶可造成脱靶与结构变异 | A/B | 方法学与临床前 |
| 受监管产品把编辑安全风险降为零 | 错误 | 标签与试验 AE |
| DIY 编辑安全已确立 | 无证据 | — |


## 核酸酶 vs 碱基/先导权衡

核酸酶编辑器（Cas9）制造 DSB，因此继承 Kosicki 类靶上大片段缺失风险。碱基与先导编辑旨在减少对 DSB 的依赖，但引入自身的向导非依赖与向导依赖错误模式（脱氨酶脱靶；pegRNA 质量）。IND 资料不应把“无 DSB”口号当作完整脱靶故事——仍需正交检测。

## 未决问题

- IND 资料对碱基编辑器与核酸酶编辑器应要求怎样的最低脱靶检测组合？
- n-of-1 新生儿编辑器给药前应如何记录排除生殖系风险？
- 空/满衣壳工艺改进能否把全身 AAV 的 TMA/肝毒性降到足以重开高剂量适应证？
- 申办方应如何沟通 GUIDE-seq 阴性但仍出现靶点结构变异（Kosicki 类事件）的向导？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤、向导设计，也不提供购买渠道。

## 另见

- [CRISPR-Cas9](/zh-cn/genetic/crispr-cas9/)
- [体内基因编辑](/zh-cn/genetic/in-vivo-editing/)
- [生殖系编辑伦理](/zh-cn/genetic/germline-editing-ethics/)
- [医疗免责声明](/zh-cn/disclaimer/)
