---
title: "碱基编辑与先导编辑"
titleZh: "碱基编辑与先导编辑"
description: "碱基编辑器与先导编辑器如何在不依赖经典双链断裂的情况下改写 DNA，奠基论文显示了什么，以及至 2026 年末临床项目进展。"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "base editing"
  - "prime editing"
  - "ABE"
  - "CBE"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "截至 2026-12-10 未查到 FDA 已批准的碱基/先导编辑上市产品。人体使用需 IND 试验。Prime Medicine PM359 已有 CGD 早期临床数据。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/27096365/"
    title: "Komor AC et al. (2016). Programmable editing of a target base… Nature 533(7603):420-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29160308/"
    title: "Gaudelli NM et al. (2017). Programmable base editing of A•T to G•C… Nature 551(7681):464-471"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31634902/"
    title: "Anzalone AV et al. (2019). Search-and-replace genome editing without double-strand breaks or donor DNA. Nature 576(7785):149-157"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41358590/"
    title: "Gori JL et al. (2026). Prime Editing for p47phox-Deficient Chronic Granulomatous Disease. N Engl J Med 394(12):1195-1203"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40373211/"
    title: "Musunuru K et al. (2025). Patient-Specific In Vivo Gene Editing to Treat a Rare Genetic Disease. N Engl J Med 392(22):2235-2243"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://finance.yahoo.com/news/lilly-acquire-verve-therapeutics-advance-104500731.html"
    title: "Eli Lilly / Verve (17 Jun 2025). Lilly to acquire Verve Therapeutics (company PR via Yahoo Finance); ~$1.0B plus CVR"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=base%20editing&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for base editing (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=prime%20editing&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for prime editing (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29813047/"
    title: "Koblan LW et al. (2018). Improving cytidine and adenine base editors… Nat Biotechnol 36(9):843-846"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 11
---

碱基编辑器与先导编辑器是 CRISPR 衍生工具，可在不制造经典 Cas9 双链断裂、也不依赖供体模板的情况下改写 DNA。它们扩大了“原则上可纠正”的变异范围，并进入早期人体试验。本页汇总奠基论文与临床快照，不是操作流程。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 首个胞嘧啶碱基编辑器？ | 在狭窄窗口内做 C→T（G→A），融合失活 Cas9，无需 dsDNA 切割。 | Komor 2016 |
| 腺嘌呤碱基编辑器？ | 进化脱氨酶融合，使 A•T→G•C，论文报告人类细胞约 50% 效率、高产物纯度。 | Gaudelli 2017 |
| 何为先导编辑？ | 催化受损 Cas9 融合逆转录酶，由编码编辑的 pegRNA 编程。 | Anzalone 2019 |
| 先导编辑临床信号？ | Gori 等（2026）报告两名 p47-CGD 患者接受 PM359，1 个月内出现 NADPH 氧化酶活性。 | *NEJM* |
| 登记试验（2026-12-10）？ | ClinicalTrials.gov：“base editing” 195；“prime editing” 6。 | API |

## 它们是什么

**CBE（Komor 2016）** 将胞苷脱氨酶与不产生双链断裂的 Cas9 变体融合，在约五个核苷酸窗口内实现 C•G→T•A。**ABE（Gaudelli 2017）** 将 tRNA 腺苷脱氨酶进化到 DNA 上工作。**先导编辑（Anzalone 2019）** 完成 175 次以上人类细胞编辑（插入、缺失、全部 12 类点突变），并写到原则上可纠正最多约 **89%** 已知致病变异。

## 人体证据（节选）

- **先导编辑 CGD：** Gori 等（*NEJM* 2026）PM359 纠正 *NCF1* delGT；两名受试者总线预处理后植入，不良事件符合预处理；氧化酶活性 1 个月内出现，随访至 6 个月与 4 个月（NCT06559176）。
- **体内碱基编辑新生儿：** Musunuru 等（*NEJM* 2025）定制 LNP 碱基编辑治疗重症 CPS1 缺乏，约 7–8 月龄两次输注，短期代谢改善，报道窗口内无严重不良事件。
- **心血管产业押注：** Lilly 2025-06-17 公告收购 Verve，领先项目 VERVE-102（体内 PCSK9）处 1b 期；现金约 **10 亿美元** + CVR，潜在总对价约 **13 亿美元**。

## 关键试验 / 项目表

| 项目 | 编辑器类别 | 快照 | 来源 |
| --- | --- | --- | --- |
| 奠基 CBE / ABE / prime | 方法学 | Komor 2016；Gaudelli 2017；Anzalone 2019 | *Nature* 论文 |
| BE4 / ABE 表达优化 | 方法学 | NLS、密码子、祖先重建改进编辑器 | Koblan 2018 |
| PM359 p47-CGD | 先导，体外 HSC | n=2；1 个月内出现氧化酶活性（Gori 2026） | *NEJM* |
| 新生儿 CPS1 | 体内碱基编辑 | n-of-1；短窗口代谢改善（Musunuru 2025） | *NEJM* |
| VERVE-102 PCSK9 | 体内碱基编辑 | Ib 期；Lilly 收购新闻稿 2025-06-17 | 公司稿 |
| 登记体量 | — | “base editing” 195；“prime editing” 6（2026-12-10） | CT.gov API |

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| CBE/ABE 可在人类细胞中安装转换突变且无需 dsDNA 断裂 | A（细胞） | Komor；Gaudelli |
| 先导编辑可在人类细胞中安装多样编辑 | A（细胞） | Anzalone 2019 |
| 先导编辑自体造血干细胞可恢复 p47-CGD 氧化酶活性 | A（n=2，早期） | Gori 2026 |


## 早期临床锚点（人体）

| 项目 | 模态 | 快照 | 来源 |
| --- | --- | --- | --- |
| BEAM-101 / BEACON | 碱基编辑 HSPC（SCD） | 登记 ACTIVE_NOT_RECRUITING（NCT05456880）；本站待同行评审疗效 | CT.gov；[Beam](/zh-cn/companies/beam-therapeutics/) |
| EDIT-101 / BRILLIANCE | 体内 CRISPR（CEP290） | 14 例给药；9/14（64%）有意义视力相关改善；无 DLT | Pierce 2024；[Editas](/zh-cn/companies/editas-medicine/) |
| PM359 | 先导编辑 HSPC（p47-CGD） | n=2；1 个月内 NADPH 氧化酶；NCT06559176 | Gori 2026；[Prime](/zh-cn/companies/prime-medicine/) |

这些与 [Casgevy](/zh-cn/genetic/casgevy/) 等核酸酶 CRISPR 产品不可互换。

## 未决问题

- BEAM-101 与 PM359 读出能否在不以清髓毒性为主的前提下显示持久临床获益？
- IND 资料应如何比较脱氨酶与 Cas 切口酶的向导非依赖脱靶？
- 先导编辑能否把 pegRNA 质量生产扩展到与核酸酶 CRISPR HSPC 产品相当？
- 碱基/先导编辑应在何时取代同一单基因病的 AAV 基因替代？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤、向导/pegRNA 序列，也不提供购买渠道。

## 另见

- [Beam Therapeutics](/zh-cn/companies/beam-therapeutics/)
- [Prime Medicine](/zh-cn/companies/prime-medicine/)
- [CRISPR-Cas9](/zh-cn/genetic/crispr-cas9/)
- [体内基因编辑](/zh-cn/genetic/in-vivo-editing/)
- [Casgevy](/zh-cn/genetic/casgevy/)
- [医疗免责声明](/zh-cn/disclaimer/)
