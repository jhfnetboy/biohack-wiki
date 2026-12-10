---
title: "多基因评分"
titleZh: "多基因评分"
description: "常见病全基因组多基因风险评分、23andMe 的 FDA 轨迹，以及胚胎多基因筛查为何不被临床推荐。"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "polygenic risk score"
  - "PRS"
  - "PGS"
  - "PGT-P"
  - "direct-to-consumer genetic testing"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
  - enhance
maturity: "clinical-partial"
regulatoryStatus: "Adult DTC genetic health risk reports can be FDA-authorised (23andMe pathway after 2013 warning and 2017 authorisation). ACMG (2024) does not recommend polygenic embryo screening as a clinical service. 23andMe consumer assets transferred to TTAM Research Institute (14 Jul 2025) after Chapter 11."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/30104762/"
    title: "Khera AV et al. (2018). Genome-wide polygenic scores for common diseases… Nat Genet 50(9):1219-1224"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34916614/"
    title: "Forzano F et al. (2022). The use of polygenic risk scores in pre-implantation genetic testing: an unproven, unethical practice. Eur J Hum Genet 30(5):493-495"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38393332/"
    title: "Grebe TA et al. (2024). Clinical utility of polygenic risk scores for embryo selection: ACMG points to consider. Genet Med 26(4):101052"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.eurekalert.org/news-releases/1034611"
    title: "EurekAlert (23 Feb 2024). ACMG: PGT-P not recommended for clinical use at this time"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://minerva-clinic.or.jp/wp-content/uploads/2020/04/5cd1e3a596fa717a9c4e521f8a27b0f3.pdf"
    title: "FDA warning letter to 23andMe, Inc. (22 Nov 2013) — archived PDF mirror"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://web.archive.org/web/20170507140600/https://www.fda.gov/NewsEvents/Newsroom/PressAnnouncements/ucm551185.htm"
    title: "FDA (6 Apr 2017). Allows marketing of first DTC tests providing genetic risk information (archive)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.nasdaq.com/press-release/ttam-research-institute-nonprofit-public-benefit-corporation-completes-acquisition"
    title: "TTAM Research Institute (14 Jul 2025). Completes acquisition of 23andMe PGS and Research Services"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=polygenic%20risk%20score&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for polygenic risk score (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://edition.cnn.com/2017/04/06/health/23andme-fda-approval-genetic-disease-test-bn/index.html"
    title: "CNN (6 Apr 2017). At-home genetic test for 10 diseases gets first FDA approval"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 17
---

多基因评分（PRS）把许多常见 DNA 变异合成一个数字，对复杂性状或疾病做相对风险排序。成人研究日增，胚胎筛选营销则有争议。本页区分成人用途、胚胎筛查与消费级基因组学。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| Can PRS identify high-risk adults? | Khera et al. (2018) found 8.0% of people at &gt;3× risk for CAD—about 20× more prevalent than rare monogenic CAD mutations of similar effect. | *Nat Genet* |
| Embryo PRS (PGT-P)? | ESHG authors (Forzano 2022) called it unproven/unethical; ACMG (2024) does not recommend clinical offering. | EJHG; ACMG |
| DTC genetics regulation | FDA warned 23andMe (22 Nov 2013); authorised first DTC genetic health risk reports 6 Apr 2017. | FDA letter/archive |
| 23andMe 2025 | TTAM completed acquisition of PGS/research assets 14 Jul 2025 after Chapter 11. | Nasdaq PR |
| Trials tagged PRS | 154 ClinicalTrials.gov studies on 10 Dec 2026. | API |

## What a polygenic score is

Unlike a single pathogenic variant, a PRS sums weighted effects across thousands to millions of SNPs from genome-wide association studies. Scores are continuous and population-relative. Performance depends on ancestry representation in training data, trait heritability, and clinical context. A high score is a probabilistic risk marker, not a diagnosis.

## Adult evidence highlight

Khera et al. (2018) validated genome-wide polygenic scores for five common diseases. Proportions at greater than threefold risk were **8.0%** (coronary artery disease), **6.1%** (atrial fibrillation), **3.5%** (type 2 diabetes), **3.2%** (IBD), and **1.5%** (breast cancer). For CAD, that high-risk fraction was about **20-fold** more common than carriers of rare monogenic mutations conferring comparable risk in their framing.

## Embryo selection (PGT-P) — not recommended

Forzano et al. (2022, European Society of Human Genetics-associated authors) argued that marketing PRS on IVF embryos is unproven and ethically problematic, noting limited utility and lack of clinical research in embryos. ACMG’s Social, Ethical and Legal Issues Committee (Grebe et al., *Genetics in Medicine* 2024; EurekAlert summary 23 Feb 2024) concluded there is **insufficient evidence of clinical utility** and **does not recommend** offering PGT-P as a clinical service until further research—including ethical examination—is done.

## Direct-to-consumer genetics

FDA’s **22 Nov 2013** warning letter ordered 23andMe to stop marketing Personal Genome Service disease claims without authorisation. On **6 Apr 2017** FDA allowed marketing of the first DTC tests providing genetic risk information for certain conditions (ten diseases in contemporaneous coverage). After 23andMe’s March 2025 Chapter 11 filing, **TTAM Research Institute** announced on **14 Jul 2025** that it completed acquisition of the Personal Genome Service and Research Services lines; services continued under TTAM’s statement.

## 争议与风险

- **Ancestry bias** — scores trained in European cohorts transfer poorly.
- **False reassurance / anxiety** without counselling.
- **Embryo ranking** for complex traits oversells tiny expected differences.
- **Data privacy** after corporate distress (bankruptcy sale).

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| PRS can stratify adult CAD risk at monogenic-comparable odds for a larger share of people | B | Khera 2018 |
| Embryo PRS ready for routine clinical use | Not supported | Forzano 2022; ACMG 2024 |
| DTC disease-risk claims need regulator authorisation in the US | Regulatory | FDA 2013/2017 |

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。 It does not interpret any individual’s genetic report.

## 另见

- [Genetic overview](/zh-cn/genetic/)
- [Germline editing ethics](/zh-cn/genetic/germline-editing-ethics/)
- [证据 and safety](/zh-cn/overview/evidence-and-safety/)
- [医疗免责声明](/zh-cn/disclaimer/)
