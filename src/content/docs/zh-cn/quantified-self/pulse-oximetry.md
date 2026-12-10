---
title: "脉搏血氧测量"
titleZh: "脉搏血氧测量"
description: "脉搏血氧仪与手表上的 SpO2 读数：工作原理、为何在肤色较深的人群中高估血氧，以及 2020–2025 年关于这一偏差的证据和 FDA 行动。"
entityType: "device"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "SpO2"
  - "Blood oxygen"
  - "Oximeter"
  - "Occult hypoxemia"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "医用脉搏血氧仪经 FDA 批准（II 类）；手表 SpO2 功能常属一般健康类。FDA 于 2025 年 1 月发布草案指南以改善跨肤色的准确性。"
deviceClass: "II"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/18048890/"
    title: "Severinghaus JW (2007). Takuo Aoyagi: discovery of pulse oximetry. Anesth Analg 105:S1-S4"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/26179876/"
    title: "Jubran A (2015). Pulse oximetry. Crit Care 19:272"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33326721/"
    title: "Sjoding MW et al. (2020). Racial bias in pulse oximetry measurement. N Engl J Med 383:2477-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35793817/"
    title: "Valbuena VSM et al. (2022). Racial bias and reproducibility in pulse oximetry among medical and surgical inpatients in general care in the Veterans Health Administration 2013-19. BMJ 378:e069775"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35639368/"
    title: "Fawzy A et al. (2022). Racial and ethnic discrepancy in pulse oximetry and delayed identification of treatment eligibility among patients with COVID-19. JAMA Intern Med 182:730-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32521167/"
    title: "Luks AM, Swenson ER (2020). Pulse oximetry for monitoring patients with COVID-19 at home: potential pitfalls and practical guidance. Ann Am Thorac Soc 17:1040-6"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-proposes-updated-recommendations-help-improve-performance-pulse-oximeters-across-skin-tones"
    title: "FDA (6 Jan 2025). FDA proposes updated recommendations to help improve performance of pulse oximeters across skin tones"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34510915/"
    title: "Mukkamala R et al. (2021). Evaluation of the accuracy of cuffless blood pressure measurement devices: challenges and proposals. Hypertension 78:1161-7"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35100193/"
    title: "Henry NR et al. (2022). Disparities in Hypoxemia Detection by Pulse Oximetry Across Self-Identified Racial Groups and Associations With Clinical Outcomes. Crit Care Med 50:204-211"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39020232/"
    title: "Parr NJ et al. (2024). Racial and Ethnic Disparities in Occult Hypoxemia Prevalence and Clinical Outcomes Among Hospitalized Patients: A Systematic Review and Meta-analysis. J Gen Intern Med 39:2543-2553"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41534914/"
    title: "Martin DS et al. (2026). The impact of skin tone on performance of pulse oximeters used by NHS England COVID Oximetry @home scheme: measurement and diagnostic accuracy study. BMJ 392:e085535"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40096012/"
    title: "Browne SH et al. (2025). Evaluation of Pulse Oximetry Accuracy in a Commercial Smartphone and Smartwatch Device During Human Hypoxia Laboratory Testing. Sensors (Basel) 25:"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.cnn.com/2025/01/06/health/fda-pulse-oximeters-draft-guidance"
    title: "Howard J. FDA issues draft guidance to improve accuracy of pulse oximeters for people with darker skin tones. CNN 6 Jan 2025"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://arstechnica.com/gadgets/2025/08/redesigned-blood-oxygen-monitoring-returns-to-apple-watch-following-patent-dispute/"
    title: "Cunningham A. Redesigned blood oxygen monitoring returns to Apple Watch following patent dispute. Ars Technica 14 Aug 2025"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.theverge.com/news/759158/apple-watch-blood-oxygen-redesign-import-ban-wearables-smartwatch"
    title: "The Verge (14 Aug 2025). Apple returns blood oxygen monitoring to the latest Apple Watches"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 9
---

脉搏血氧仪夹在手指上或位于手表背面，以百分比报告血氧饱和度（SpO2）。它是医学中最有用的床旁测量之一，但有一个有据可查的缺陷：它在肤色较深的人群中往往高估血氧，从而可能掩盖危险的低水平。本页介绍设备原理以及关于这一偏差的证据。本页不提供诊断或治疗低血氧的指导。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 它测量什么？ | 携氧血红蛋白的百分比，通过红光和红外光穿过搏动血液的方式估算。 | 公认物理 |
| 准确吗？ | 通常在几个百分点以内，但在约 90% 饱和度以下可靠性下降。 | B |
| 肤色重要吗？ | 重要。血氧仪在肤色较深者中更常高估血氧，掩盖低水平（"隐匿性低氧血症"）。 | B（队列研究） |
| 手表 SpO2 是医疗级吗？ | 常常不是；许多是一般健康功能，而非获批的诊断设备。 | 监管 |
| 正在采取什么措施？ | FDA 于 2025 年 1 月发布草案指南，以改善跨肤色的准确性测试。 | 监管记录 |

## 工作原理与由来

脉搏血氧测量通过搏动动脉血吸收的红光与红外光之比来估算血氧饱和度。该原理由东京日本光电的工程师青柳卓雄于 1972 年发现，他注意到可以用搏动来计算饱和度；首批仪器约从 1978 年开始上市（Severinghaus 2007）。现代血氧仪使用多波长和信号处理来应对运动和低灌注（Jubran 2015）。

## 肤色偏差

- **Sjoding 等 2020（NEJM）。** 在血氧仪读数为 92–96% 的患者中，动脉血气显示真实血氧低于 88% 的比例为：黑人患者 11.7%，白人患者仅 3.6%——隐匿性低氧的差异约为三倍。
- **Valbuena 等 2022（BMJ）。** 在退伍军人健康系统超过 3 万对配对读数中，隐匿性低氧血症在黑人患者中为 19.6%，白人患者为 15.6%。
- **Fawzy 等 2022（JAMA Intern Med）。** 在 COVID-19 患者中，血氧仪相对白人患者平均高估真实血氧：亚裔 1.7%、黑人 1.2%、西班牙裔 1.1%，并与黑人和西班牙裔患者延迟确认 COVID-19 治疗资格相关。

物理原因是皮肤色素吸收光线，可能使红光/红外光之比产生偏差。临床后果是肤色较深者的低血氧可能被漏掉。

## COVID-19 与家庭使用

在疫情期间，家用血氧仪被推广用于发现"沉默性低氧"。Luks 和 Swenson（2020）警告，消费级口袋式和智能手机血氧仪的独立验证有限，在 90% 以下准确性下降，并有许多误差来源（运动、手凉、指甲油）。读数应结合症状解读，而非单独使用。

## 监管

- **医疗设备。** 处方和非处方的医用脉搏血氧仪是 FDA 批准的 II 类设备。
- **健康功能。** 许多智能手表上的 SpO2 功能按一般健康销售，不是获批的诊断设备。
- **肤色相关行动。** 在 2022 年和 2024 年的咨询委员会会议之后，FDA 于 2025 年 1 月 6 日发布草案指南，建议采用更大、更多样的临床测试组（150 名或以上参与者，用 Monk 肤色量表分级），并就色素影响提供更清晰的标注。该指南为草案，尚未定稿。

## 主要研究

| 研究 | 设计 | 报告的结果 | 主要局限 |
| --- | --- | --- | --- |
| Sjoding 2020（NEJM） | 回顾性配对脉搏血氧仪与动脉血气读数 | 隐匿性低氧：黑人患者 11.7%，白人患者 3.6%；见上文。 | 住院患者；种族为自报而非测量色素。 |
| Henry 2022（Crit Care Med） | 美国三个中心 26,603 名成人的 128,285 对读数 | 隐匿性低氧（动脉血氧饱和度 <88% 而血氧仪 ≥92%）在黑人（6.2%）、亚裔（6.6%）和美洲原住民（6.6%）中比白人（3.6%）更常见；黑人患者校正比值比 1.65；隐匿性低氧与手术患者（比值比 2.96）和 ICU 患者（1.36）的死亡率升高相关。[^hen] | 观察性；亚裔和美洲原住民的差异在校正后不显著。 |
| Valbuena 2022（BMJ） | 退伍军人健康管理局配对读数 | 隐匿性低氧 19.6% 对 15.6%；见上文。 | 单一医疗系统。 |
| Fawzy 2022（JAMA Intern Med） | COVID-19 住院队列 | 各组高估 1.1–1.7 个百分点，并延误识别治疗资格；见上文。 | 回顾性。 |
| Parr 2024（J Gen Intern Med） | 系统综述与荟萃分析，15 项研究、207,464 名住院患者的 732,505 对测量 | 隐匿性低氧合并患病率比：黑人对白人 1.67（95% CI 1.47–1.90），亚裔、拉丁裔、原住民、多种族或其他 1.39（1.19–1.64）；未发现门诊证据。[^parr] | 种族为自报，可能掩盖差异；同一人的准确性也可能变化。 |
| Martin 2026（BMJ，EXAKT） | 英格兰 24 个 ICU 的 903 名危重成人；NHS COVID Oximetry @home 项目所用类型的五种指夹血氧仪共 11,018 对读数，肤色用分光光度计测量 | 深肤色者读数比浅肤色者高 0.6–1.5 个百分点；动脉血氧饱和度 ≤92% 而读数 >94% 的比例，深肤色 7.6–62.2%，浅肤色 1.2–26.9%（率比 2.3–7.1），而假阳性随肤色变深而下降。[^mar] | 重症监护患者而非家庭用户；注册号 NCT05481515。 |
| Browne 2025（Sensors） | 24 名健康志愿者，受控降氧并采动脉血，测试三星手机和智能手表 | 均方根误差手机 2.6%、手表 1.8%，低于当时 3.0% 的标准；作者称仍需在更深肤色者中测试。参与者中非裔美国人占 16.7%。[^bro] | 健康志愿者；本研究中这些设备并非医用血氧仪。 |

## 监管与法律更新

- **FDA 指南草案（2025 年 1 月 6 日）。** 该机构建议医用血氧仪用 150 名或以上肤色多样的健康参与者测试，同时使用 Monk 肤色量表和个体类型角，并要求在各肤色表现相当时在标签中说明。它适用于医疗用途设备，而非一般健康产品。意见征询期 60 天；截至 2026 年 12 月 10 日未发现最终版本。[^fda][^cnn]
- **Apple Watch 血氧。** 因 Masimo 专利案引发美国国际贸易委员会进口禁令，苹果自 2024 年 1 月起在美国销售的手表上移除了该功能；2025 年 8 月 14 日，它在 Series 9、Series 10 和 Ultra 2 上恢复了重新设计的版本，血氧数值在配对 iPhone 上计算并显示于“健康”应用。专利上诉据报道仍在进行。[^ars][^verge]

## 争议与悬而未决的问题

- **校正系数。** 对深肤色简单减去一个固定值可能无法解决安全问题，因为并非所有血氧仪都呈现相同偏差。
- **消费级与临床级。** 手表 SpO2 读数验证最少，不应用来排除问题。
- **90% 以下。** 在最重要的真实低氧区间，准确性反而下降。

## 证据小结

| 论断 | 等级 | 依据 |
| --- | --- | --- |
| 脉搏血氧测量能无创估算动脉血氧 | A | 公认，Jubran 2015 |
| 血氧仪在深肤色中更常高估血氧 | B | Sjoding 2020、Valbuena 2022、Fawzy 2022 |
| 该偏差延迟了部分患者的救治 | B | Fawzy 2022 |
| 消费级/手表 SpO2 达到诊断级 | 不支持 | Luks 2020；监管状态 |

等级采用本维基的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 局限

本页不提供剂量、滴定方案、注射或植入技术、制备步骤或购买渠道。本页不是诊断或治疗低血氧的建议；无论使用何种设备，持续低于约 90% 的读数或气短都需要紧急就医。

## 另见

- [量化自我概览](/zh-cn/quantified-self/)
- [消费级可穿戴设备](/zh-cn/quantified-self/consumer-wearables/)
- [无袖带血压](/zh-cn/quantified-self/cuffless-blood-pressure/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)

## 开放问题

- **肤色偏差修正到什么程度了？** FDA 于 2025 年 1 月发布了指南草案，设备正在重新评估，但真实世界准确性能提升多少、多快，尚不清楚。
- **家用 SpO2 读数意味着什么？** 消费级血氧仪多属一般健康用途而非诊断；家用数值在何阈值应就医并无统一标准。
- **腕式连续 SpO2 有附加价值吗？** 单次测量准确性尚可，但对健康用户而言，整夜腕式趋势的临床用处尚不明确。

[^hen]: Henry NR 等，Crit Care Med 2022;50:204–211。
[^parr]: Parr NJ 等，J Gen Intern Med 2024;39:2543–2553。
[^mar]: Martin DS 等，BMJ 2026;392:e085535。
[^bro]: Browne SH 等，Sensors (Basel) 2025;25:1286。
[^fda]: FDA 新闻公告，2025 年 1 月 6 日，关于《Pulse Oximeters for Medical Purposes》指南草案。
[^cnn]: Howard J，CNN，2025 年 1 月 6 日，关于 150 名参与者和 Monk 肤色量表的建议。
[^ars]: Cunningham A，Ars Technica，2025 年 8 月 14 日。
[^verge]: The Verge，2025 年 8 月 14 日，关于重新设计的 Apple Watch 血氧功能和 ITC 禁令。
