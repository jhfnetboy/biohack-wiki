---
title: "AliveCor"
titleZh: "AliveCor"
description: "AliveCor 生产 Kardia 个人心电设备，自 2012 年起有 21 条 FDA 510(k) 记录。它是已批准单导联心电、准确性局限以及与苹果长期纠纷的案例。"
entityType: "company"
domain: "quantified-self"
domains:
  - "quantified-self"
evidenceLevel: "unrated"
maturity: "commercial"
lastReviewed: "2026-12-10"
status: "reviewed"
products:
  - "KardiaMobile (single-lead ECG)"
  - "KardiaMobile 6L (six-lead ECG)"
  - "KardiaMobile Card"
  - "Kardia 12L System"
  - "KardiaAI algorithms"
irUrl: "https://www.alivecor.com"
sources:
  - url: "https://api.fda.gov/device/510k.json?search=applicant:%22AliveCor%22&limit=30"
    title: "openFDA device 510(k) database, applicant AliveCor: 21 records, 2012-2026 (queried 10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/pmn.cfm?ID=K140933"
    title: "FDA 510(k) K140933: AliveCor Heart Monitor (decision 15 Aug 2014, product code DXH)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36858690/"
    title: "Mannhart D et al. (2023). Clinical validation of 5 direct-to-consumer wearable smart devices to detect atrial fibrillation: BASEL Wearable Study. JACC Clin Electrophysiol 9:232-242"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31501201/"
    title: "Himmelreich JCL et al. (2019). Diagnostic accuracy of a smartphone-operated, single-lead ECG device for detection of rhythm and conduction abnormalities in primary care. Ann Fam Med 2019"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38971645/"
    title: "Turnbull S et al. (2024). Accuracy of a single-lead ECG device for diagnosis of cardiac arrhythmias compared against cardiac electrophysiology study. Heart Lung Circ 33:1465-1474"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35160117/"
    title: "Lenska-Mieciek M et al. (2022). Mobile single-lead ECG technology for atrial fibrillation detection in acute ischemic stroke patients. J Clin Med 11:665"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32766703/"
    title: "Karregat EPM et al. (2021). Evaluation of general practitioners' single-lead electrocardiogram interpretation skills: a case-vignette study. Fam Pract 38:70-75"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://law.justia.com/cases/federal/appellate-courts/ca9/24-1392/24-1392-2026-01-08.html"
    title: "AliveCor, Inc. v. Apple Inc., No. 24-1392 (9th Cir., 8 Jan 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://9to5mac.com/2025/03/07/apple-alivecor-itc-case-patents/"
    title: "9to5Mac (7 Mar 2025). Apple prevails in AliveCor patent case over Apple Watch"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/denovo.cfm?ID=DEN180044"
    title: "FDA De Novo DEN180044: Apple ECG app (comparator for consumer ECG authorization)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 12
---

AliveCor 生产 Kardia 系列个人心电图（ECG）记录仪：一块口袋大小的板或卡片，以及一条表带，可记录 30 秒心律条带并发送到应用。它是消费级心脏设备中 FDA 批准记录最长的之一。

## FDA 批准历史

openFDA 数据库列出 AliveCor 的 21 项 510(k) 决定，均为"实质等同"。下表为里程碑，完整清单见所引查询。

| 决定日期 | 记录 | 器械（FDA 命名） |
| --- | --- | --- |
| 2012-11-19 | K122356 | AliveCor Heart Monitor for iPhone |
| 2013-09-06 | K130409 | AliveCor Heart Monitor |
| 2014-02-06 | K130921 | AliveCor Heart Monitor OTC |
| 2014-08-15 | K140933 | AliveCor Heart Monitor（产品代码 DXH） |
| 2014-12-03 与 2015-01-27 | K142672、K142743 | AliveCor Heart Monitor |
| 2017-11-16 | K171816 | Kardia Band System |
| 2019-03-11 | K181823 | KardiaAI |
| 2019-04-12 | K182396 | KardiaMobile、KardiaStation |
| 2021-06-30 | K210753 | KardiaMobile 6L |
| 2021-11-30 | K211668 | KardiaMobile Card |
| 2022-05-25 | K220350 | KardiaMobile 6L |
| 2024-06-07 | K231010、K232035 | Corvair、Impala |
| 2026-01-09 | K252589 | Corvair Monza |
| 2026-11-16 与 2026-11-18 | K262139、K262940 | Kardia 1L (AC-037)、Kardia 12L System |

510(k) 表示器械与先前器械实质等同，不意味着它能发现所有心律失常。消费级手表的对照见苹果的 De Novo DEN180044 和[可穿戴 ECG 与房颤](/zh-cn/quantified-self/wearable-ecg-afib/)。

## 验证证据

| 研究 | 场景 | 结果 |
| --- | --- | --- |
| Himmelreich 2019 | 214 名基层就诊者，同步 12 导联心电图为参照 | 对房颤/房扑，心脏科医生读图的敏感性和特异性均为 100%；内置算法为 87.0% 和 97.9% |
| Mannhart 2023（BASEL） | 201 名心内科患者，五种消费设备，对照医生解读的 12 导联心电图 | KardiaMobile 房颤敏感性 79%、特异性 69%，无法判定的记录占 26%（五者中最高）。人工复核后 99% 的单导联记录可判定心律 |
| Turnbull 2024 | 49 名电生理检查患者，502 次记录 | 房颤准确率 91%，室上性心动过速 89%，室性心动过速 91%（审阅者对条带的判读） |
| Lenska-Mieciek 2022 | 急性缺血性卒中患者，三天按需使用 | 在能够使用的入选患者中，房颤敏感性 100%、特异性 98.3%；招募率 26.3% |
| Karregat 2021 | 457 名荷兰全科医生解读 1,613 条单导联记录（病例情景），以心脏科专家组为参照 | 房颤/房扑敏感性 92.5%、特异性 89.8%，但在 13% 患病率下阳性预测值仅 45.7%。展示算法结果没有提高全科医生的准确性 |

100% 与 79% 敏感性之间的差距是核心教训：准确性取决于谁读图（心脏科医生还是算法）、人群（基层还是房颤患病率 31% 的心内科门诊）以及无法判定记录的多少。见[消费级可穿戴设备](/zh-cn/quantified-self/consumer-wearables/)。

## 争议

- **与苹果的诉讼。** 两家公司多年来一直在诉讼。2026 年 1 月 8 日第九巡回法院就 AliveCor v. Apple（No. 24-1392）作出裁决，维持苹果在 AliveCor 反垄断主张上的胜诉；业界媒体还报道苹果在 2025 年 3 月的专利案中取胜。本页不对案情是非表态，请阅读判决书。
- **筛查健康人。** 已批准的记录仪经验证用于记录心律，不是用于人群筛查。假阳性和无法判定的记录会带来后续负担；见[可穿戴 ECG 与房颤](/zh-cn/quantified-self/wearable-ecg-afib/)。
- **健康数据。** 心电图是敏感的健康数据；见[可穿戴健康数据隐私](/zh-cn/quantified-self/wearable-health-data-privacy/)。

## 开放问题

- 消费级房颤检测是减少卒中，还是只增加了诊断？
- 更新的六导联和十二导联产品获批后，会如何改变诊所之外的使用？

## 局限

不给价格、购买建议或个人使用方案，也不是医疗建议。批准记录引自 2026 年 12 月 10 日 FDA 数据库返回的结果。
