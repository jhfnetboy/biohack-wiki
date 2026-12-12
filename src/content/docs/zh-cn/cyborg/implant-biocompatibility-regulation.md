---
title: "植入生物相容性与监管"
titleZh: "植入生物相容性与监管"
description: "医用植入材料如何评估（ISO 10993）、美国 RFID II 类规则、欧盟 MDR 附件 XVI，以及对极端身体改造的法律限制。"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "ISO 10993"
  - "Annex XVI"
  - "body modification law"
  - "biocompatibility"
evidenceLevel: "B"
layer: "augment"
goals:
  - enhance
maturity: "commercial"
regulatoryStatus: "Medical implants follow device regulations (US FDA; EU MDR). Non-medical surgically invasive aesthetic implants may fall under EU MDR Annex XVI. Forced microchipping banned in some US states. England & Wales Court of Appeal (R v BM [2018] EWCA Crim 560) limits consent as a defence for serious body-modification injuries by non-clinicians."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/use-international-standard-iso-10993-1-biological-evaluation-medical-devices-part-1-evaluation-and"
    title: "FDA (Sept 2023). Use of International Standard ISO 10993-1, Biological evaluation of medical devices - Part 1 (guidance; Docket FDA-2013-D-0350)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/use-international-standard-iso-10993-1-biological-evaluation-medical-devices-part-1-evaluation-and"
    title: "FDA. Use of International Standard ISO 10993-1, Biological evaluation of medical devices - Part 1 (guidance)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300 Implantable RF transponder system"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/implantable-radiofrequency-transponder-system-patient-identification-and-health-information-class-ii"
    title: "FDA Class II special controls guidance for implantable RF transponders (2004)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://webgate.ec.europa.eu/reqs2/public/v2/requirement/auxi/eu/32017R0745_stdmedi1_annex_16.pdf"
    title: "EU MDR 2017/745 Annex XVI (products without intended medical purpose)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.networkworld.com/article/839113/network-security-wisconsin-law-bars-forced-rfid-implants.html"
    title: "Network World (2006). Wisconsin forced RFID implant ban"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://ipsaloquitur.com/criminal-law/cases/r-v-bm/"
    title: "IPSA LOQUITUR case summary: R v BM [2018] EWCA Crim 560"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://caselaw.nationalarchives.gov.uk/ewca/crim/2018/560"
    title: "UK National Archives Caselaw: R v BM [2018] EWCA Crim 560"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). Microchip in hand — clinical/regulatory risks overview"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://abcnews.com/US/diy-biohacker-community-gathers-compare-implants-seek-cybernetic/story?id=119677409"
    title: "ABC News (2025). Clinician caution on unapproved DIY implants"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 6
---
皮下植入物横跨材料生物相容性标准、医疗器械法与（对选修身体改造而言）刑法。本页汇总 ISO 10993、器械路径与同意判例主题——无操作说明。

## 一览

| 主题 | 要点 | 来源 |
| --- | --- | --- |
| 材料测试 | ISO 10993-1 生物学评价框架；FDA 关于其使用的指南 | ISO；FDA |
| 美国 RFID 植入物 | II 类特殊控制路径（21 CFR 880.6300） | eCFR；FDA 指南 |
| 欧盟非医疗植入物 | MDR 附件 XVI 列出以手术侵入方式改变解剖结构的产品（不含纹身/穿刺） | 附件 XVI PDF |
| 强制芯片植入 | 威斯康星 2006 年禁令示例（每日 1 万美元） | Network World |
| 极端身体改造 | R v BM [2018] EWCA Crim 560：对纹身师实施的某些改造，同意不能作为严重身体伤害（GBH）的抗辩 | 判例评论 |

## 生物相容性（ISO 10993）

ISO 10993-1:2018 按与身体接触的性质与时长建立医疗器械生物学评价框架。FDA 指导《Use of International Standard ISO 10993-1…》（**2023 年 9 月**更新，Docket FDA-2013-D-0350）说明申办方在美国 **PMA / HDE / IDE / 510(k) / De Novo** 申报中，对直接或间接接触人体的器械如何使用该标准——判断材料是否可能导致不可接受的不良生物学反应。2023 更新强调以**风险为基础**决定是否需要生物相容性测试、**化学评估**建议、**亚微米/纳米技术**组件与**原位聚合/可吸收**材料的试样制备，以及仅接触**完整皮肤**时的建议。测试可包括细胞毒性、致敏、植入效应等，由风险分析选定。**论坛上的涂层轶事不等于 ISO 10993。**

## 器械监管 vs 生活方式芯片

获批/获准的植入物（例如医用 RFID 身份系统、[Eversense](/zh-cn/cyborg/implantable-sensors/)）带有标注的适应证、使用说明（IFU）与上市后责任。Fram 等（2020）重申 FDA 指出的人体微芯片风险：组织反应、迁移、安全性被破坏、电气危害、MRI 问题。

欧盟 MDR **附件 XVI** 把某些**无**预期医疗目的的产品纳入器械制度，包括“旨在通过手术侵入方式全部或部分导入人体、以改变解剖结构为目的的产品……纹身产品和穿刺除外”。这对某些美容类植入物很重要；具体分类需要合格的监管意见。

## 附件 XVI 快照（欧盟）

欧盟 MDR **附件 XVI** 列出无预期医疗目的、但因与医疗器械风险谱相似而仍受器械类规则约束的产品组。美学植入与某些侵入性产品是政策评论中的经典例子。营销为“非医疗器械”的生活方式 NFC 芯片，在成员国或公告机构将其视为附件 XVI 邻近产品时，仍可能面临生物相容与临床评价预期。具体分类视事实而定；本站不提供合规建议。

## 同意与刑法（英格兰与威尔士例）

**R v BM [2018] EWCA Crim 560**（2018-03-22；首席法官 Burnett）：伍尔弗汉普顿纹身/穿刺师增设“身体改造”后，因**割耳**、**割乳头**与**分舌**面临 1861 年《侵害人身罪法》第 **18** 条控罪。检方接受顾客同意为事实；法律争点是同意能否抗辩。上诉法院裁定**不能**，驳回上诉，并称为此类程序创设新例外须由**议会**——并非纹身/穿刺的“自然延伸”。判决还记载检方曾考虑就**头皮透皮植入**与手部皮下置入物追加罪状。Grinder 不应假设“有同意就合法”适用于医疗执业外的侵入性选修操作。

## 胁迫法（美国例）

州级禁令针对强制微芯片，承认职场权力失衡。

## 实用安全主题（非操作说明）

感染控制、可逆性规划、MRI 披露与诚实的风险沟通——细节见专科页面。


## 速查图

| 层级 | 示例 | 为何重要 |
| --- | --- | --- |
| 生物相容 | ISO 10993 系列 | 细胞毒性、刺激、植入试验 |
| 美国器械身份类 | 21 CFR 880.6300 | II 类植入式射频患者身份系统 |
| 欧盟非医疗 | MDR 附件 XVI | 无医疗目的仍受器械类规则 |
| 刑法（英格兰与威尔士） | R v BM | 同意未必使严肃选修身体改造合法 |
| 劳动 | 州 RFID 胁迫禁令 | 软胁迫 vs 正式强制 |


## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| 医疗植入物需要结构化的生物相容性评价 | 监管标准 | ISO 10993；FDA 2023 年 9 月指南 |
| 美国部分州禁止强制植入 | 法律事实 | 威斯康星 2006 |
| 在英格兰与威尔士，同意总能使严重的 DIY 手术合法 | 据 R v BM 评论为假 | 判例摘要 |

## 两条监管轨道（不要混淆）

| 轨道 | 本维基示例 | 典型监管 |
| --- | --- | --- |
| 医用植入 / 假体 | 人工耳蜗；II 类 RF 医用 ID（21 CFR 880.6300）；Eversense CGM | 器械/药品监管；有标签的 MRI 路径 |
| 生活方式插入式 | 支付 NFC；指尖磁体；业余 RFID | 身体改造实践；消费者法；常**无** MR Conditional 标签 |

当非医疗产品呈现类似风险时，欧盟 MDR **附件 XVI** 可将其纳入类器械规则——但不会把它们变成治疗宣称。支付/职场页见软胁迫主题。

## 未决问题

- 会有更多成员国把消费级 NFC 植入物视为接近附件 XVI 的产品吗？
- 生活方式芯片的 ISO 10993 测试包能否在不暗示治疗宣称的情况下公开？
- 当器械缺少 IFU/UDI 记录时，诊所多频繁拒绝处理选修植入的并发症？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [感官增强](/zh-cn/cyborg/sensory-augmentation/)

- [RFID 与 NFC 植入](/zh-cn/cyborg/rfid-nfc-implants/)
- [Grinder 植入物](/zh-cn/cyborg/grinder-implants/)
- [赛博格概览](/zh-cn/cyborg/)
- [医疗免责声明](/zh-cn/disclaimer/)
