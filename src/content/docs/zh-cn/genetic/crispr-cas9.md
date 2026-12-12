---
title: "CRISPR-Cas9"
titleZh: "CRISPR-Cas9"
description: "CRISPR 适应性免疫渊源、2012 年可编程 Cas9、早期真核编辑论文、2020 年诺贝尔奖，以及对生物黑客而言这项工具是什么、不是什么。"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "CRISPR"
  - "Cas9"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
  - extend
maturity: "commercial"
regulatoryStatus: "人体使用 CRISPR/Cas9 在 FDA 属基因治疗（CBER，IND/BLA）。销售自我给药 DIY 试剂盒违法。可遗传生殖系编辑仍被广泛限制。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/3316184/"
    title: "Ishino Y et al. (1987). Nucleotide sequence of the iap gene… J Bacteriol 169(12):5429-33"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15791728/"
    title: "Mojica FJ et al. (2005). Intervening sequences… J Mol Evol 60(2):174-82"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/17379808/"
    title: "Barrangou R et al. (2007). CRISPR provides acquired resistance… Science 315(5819):1709-12"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    title: "Jinek M et al. (2012). A programmable dual-RNA-guided DNA endonuclease… Science 337(6096):816-21"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287718/"
    title: "Cong L et al. (2013). Multiplex genome engineering… Science 339(6121):819-23"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287722/"
    title: "Mali P et al. (2013). RNA-guided human genome engineering via Cas9. Science 339(6121):823-6"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    title: "Nobel Prize in Chemistry 2020 press release: Charpentier and Doudna"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease"
    title: "FDA (8 Dec 2023). Casgevy and Lyfgenia for sickle cell disease"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.govinfo.gov/content/pkg/USCOURTS-ca13-22-01594/pdf/USCOURTS-ca13-22-01594-0.pdf"
    title: "Federal Circuit (12 May 2025). Regents v. Broad Institute"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=CRISPR&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for CRISPR (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25430774/"
    title: "Doudna JA, Charpentier E (2014). The new frontier… Science 346(6213):1258096"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 10
---

CRISPR-Cas9 是由细菌抗病毒防御改造而来的可编程 DNA 切割系统，是现代基因编辑与首个获批 CRISPR 药物的基础。本页覆盖学术渊源、标志论文、产业节点与监管框架。不提供实验流程、向导 RNA 设计或 DIY 操作。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| CRISPR 是否为可编程核酸酶？ | 是。Jinek 等（2012）展示双 RNA 引导的 Cas9 切割；Cong 与 Mali（2013）展示人类细胞编辑。 | 原始论文 |
| 谁因“基因剪刀”获化学诺奖？ | Emmanuelle Charpentier 与 Jennifer Doudna（2020）。 | 诺贝尔新闻稿 |
| 人体 CRISPR 是否算基因治疗？ | FDA 明确：人体 CRISPR/Cas9 基因编辑属于基因治疗。 | FDA 页面 |
| 是否已有获批 CRISPR 药物？ | 有。Casgevy（exa-cel）为 FDA 首个 CRISPR/Cas9 疗法（镰状细胞病，2023-12-08）。 | FDA |
| 登记试验数量？ | 2026-12-10 ClinicalTrials.gov 检索 “CRISPR” 共 **154** 项。 | API |

## 学术渊源与时间线

- **1987。** Ishino 等测序了大肠杆菌 *iap* 下游的异常重复序列，当时并未认识到其后来的 CRISPR 功能。
- **2005。** Mojica 等证明 CRISPR 间隔序列来源于外源遗传元件，并把它们与针对这些元件的免疫联系起来。
- **2007。** Barrangou 等（*Science*；PMID 17379808）通过实验显示，病毒攻击后细菌整合了来自噬菌体基因组的**新间隔序列**；去除或添加特定间隔序列会改变噬菌体抗性表型——CRISPR 与相关 *cas* 基因提供的抗性，其特异性与间隔序列–噬菌体序列相似性相符。
- **2012。** Jinek、Chylinski、Fonfara、Hauer、Doudna 与 Charpentier（*Science*；PMID 22745249）显示，成熟的 **crRNA** 与 **tracrRNA** 碱基配对后引导 Cas9 造成双链 DNA 断裂：**HNH** 结构域切割互补链，**RuvC 样**结构域在与 crRNA 向导匹配的位点切割非互补链。把双 tracrRNA:crRNA 改造成**单一 RNA 嵌合体**后，仍可引导序列特异性的 Cas9 切割——即可编程“剪刀”这一步。
- **2013。** Cong 等（Zhang 实验室；*Science*；PMID 23287718）改造 II 型 CRISPR/Cas 系统，在**人和小鼠**细胞的内源位点实现精确切割；把 Cas9 改为**切口酶**以利于同源定向修复并减少诱变活性；并在单个 CRISPR 阵列中编码多条向导，实现**同时多位点**编辑。Mali 等（Church 实验室；*Science*；PMID 23287722）显示定制 gRNA + Cas9 可在人类细胞中编辑，**AAVS1** 靶向率为 **10–25%**（293T）、**8–13%**（K562）与 **2–4%**（iPS 细胞），并可用多条 gRNA 做多重编辑，还给出约 **190,000** 条独特 gRNA 的计算资源，覆盖约 **40.5%** 的人类外显子。
- **2014。** Doudna 与 Charpentier 把该工具作为基因组工程的新前沿加以综述（*Science*）。
- **2020。** 瑞典皇家科学院因 CRISPR/Cas9 基因剪刀把化学奖授予 Charpentier 与 Doudna。
- **2023–2024。** 监管机构批准了 Casgevy，使 CRISPR 从研究工具变为获批药物（见 [Casgevy](/zh-cn/genetic/casgevy/)）。
- **2025 年 5 月 12 日。** 美国联邦巡回上诉法院对 PTAB 就真核单向导 CRISPR-Cas9 优先权在 Regents（UC/维也纳/Charpentier）与 Broad/MIT/哈佛之间的干扰程序部分维持、部分撤销并发回重审。专利归属仍有争议，本站不作定论。

## 机制（非操作说明）

Cas9 是 RNA 引导的内切酶。向导 RNA（历史上为双 **tracrRNA:crRNA**；常见为 Jinek 2012 式单一嵌合向导）将 Cas9 导向 PAM 旁的互补 DNA。在匹配位点 **HNH** 切割互补链、**RuvC 样**切割非互补链（Jinek《Science》2012），产生双链断裂。细胞随后经非同源末端连接（常留 indel）或在有模板时同源定向修复。这种先断裂设计既强大，也是后来推动[碱基与先导编辑](/zh-cn/genetic/base-and-prime-editing/)的 indel 副产物来源。

## 里程碑论文（节选）

1. Mojica 2005——来自外源 DNA 的间隔序列。
2. Barrangou 2007——适应性噬菌体抗性。
3. Jinek 2012——可编程双 RNA Cas9；单向导嵌合体。
4. Cong 2013——哺乳动物细胞中的多重编辑。
5. Mali 2013——RNA 引导的人类基因组工程。
6. Doudna 与 Charpentier 2014——领域综述。
7. Frangoul 等 2021（*NEJM*）——在 TDT 与 SCD 中对 *BCL11A* 增强子的早期 CRISPR 临床编辑（通往 Casgevy 的桥梁）。

## 产业与商业格局

CRISPR 平台支撑着 CRISPR Therapeutics 与 Vertex（Casgevy）、Intellia、Editas、Beam（碱基编辑）和 Prime Medicine 等公司。2026 年 12 月 10 日，ClinicalTrials.gov 列出 **154** 项与“CRISPR”匹配的研究。学术界与产业界的专利纠纷（UC/维也纳/Charpentier 对 Broad/MIT/哈佛）继续影响许可；2025 年联邦巡回法院的意见并未终结此事——它把干扰程序分析的部分内容发回重审。

本页不列价格，也不为任何试剂盒或诊所背书。

## 争议与风险

- **脱靶切割与染色体重排**是核酸酶编辑固有的风险，在临床上由 IND 监督管理，而不是由爱好者实践来管理。
- **生殖系滥用。**[贺建奎事件](/zh-cn/genetic/germline-editing-ethics/)表明，缺乏伦理与法律管控的临床能力可能产生可遗传的编辑并招致刑事处罚。
- **DIY 框架。** FDA 警告，基因治疗产品和供自我给药的“自己动手”试剂盒销售属违法，并且人体使用 CRISPR/Cas9 属于基因治疗。
- **炒作 vs 医学。** 多数已登记的 CRISPR 试验仍是干预性研究，而非已上市的治愈方案。获批用途仍然很窄（见 Casgevy）。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| CRISPR/Cas 是原核适应性免疫系统 | A/B | Barrangou 2007；Mojica 2005 |
| Cas9 可用 RNA 编程切割选定 DNA | A | Jinek 2012 |
| CRISPR-Cas9 可编辑人类细胞 | A | Cong 2013；Mali 2013 |
| CRISPR/Cas9 可作为获批人体疗法 | A | FDA Casgevy 2023 |

## 未决问题

- 哪些递送平台能使体内 CRISPR 像已批准 AAV 基因替代产品一样可重复？
- 支付方应如何比较一次性 CRISPR HSPC 疗法与针对同一蛋白的终身 RNAi/ASO 方案？
- 清髓体外 CRISPR 后，何种最低长期恶性监测足够？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤、向导序列、电转参数，也不提供购买渠道。

## 另见

- [基因治疗安全史](/zh-cn/genetic/gene-therapy-safety-history/)

- [CRISPR Therapeutics](/zh-cn/companies/crispr-therapeutics/)
- [Vertex / CRISPR Casgevy](/zh-cn/companies/vertex-crispr-casgevy/)
- [Editas Medicine](/zh-cn/companies/editas-medicine/)
- [基因概览](/zh-cn/genetic/)
- [碱基编辑与先导编辑](/zh-cn/genetic/base-and-prime-editing/)
- [Casgevy](/zh-cn/genetic/casgevy/)
- [DIY 基因治疗宣称](/zh-cn/genetic/diy-gene-therapy/)
- [生殖系编辑伦理](/zh-cn/genetic/germline-editing-ethics/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)
- [医疗免责声明](/zh-cn/disclaimer/)
