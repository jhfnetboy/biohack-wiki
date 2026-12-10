---
title: "MRI 与植入物"
titleZh: "MRI 与植入物"
description: "为何皮下芯片、磁体与 DIY 电子与磁共振成像冲突：兽医 RFID 数据、临床警示与标签主题。"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "MRI compatibility"
  - "implant MRI safety"
evidenceLevel: "C"
layer: "augment"
goals:
  - enhance
maturity: "research"
regulatoryStatus: "Medical implants carry labelled MRI conditions (MR Safe / Conditional / Unsafe). Most grinder devices lack formal MR Conditional labelling. FDA’s RFID guidance historically flagged MRI incompatibility risks."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/21388467/"
    title: "Baker MA et al. (2011). MR safety of veterinary RFID devices at 1 T. Vet Radiol Ultrasound 52(2):161-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). Microchip in hand — FDA-noted MRI incompatibility among risks"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://abcnews.com/US/diy-biohacker-community-gathers-compare-implants-seek-cybernetic/story?id=119677409"
    title: "ABC News (2025). Grindfest — practitioner notes inability to get MRI"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/implantable-radiofrequency-transponder-system-patient-identification-and-health-information-class-ii"
    title: "FDA Class II guidance: implantable RF transponder (MRI among concerns)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.wired.com/story/diy-biohacking/"
    title: "WIRED UK (2012). Magnet implants culture"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://api.crossref.org/works/10.1080/01969722.2018.1448223"
    title: "Crossref: Harrison I, Warwick K, Ruiz V (2018). Subdermal Magnetic Implants. Cybernetics and Systems 49:122-150"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://collection.powerhouse.com.au/object/562714"
    title: "Circadia 1.0 — battery/coil implant example"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/medical-devices/cochlear-implants/cochlear-implants-and-mri-safety"
    title: "FDA. Cochlear Implants and MRI Safety (regulated contrast case)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 9
---
MRI 与皮下植入物相互作用可通过磁矩、感应产热与伪影造成风险。兽医 RFID 数据存在；爱好者芯片的人体试验稀疏。医疗植入（如人工耳蜗）有专用标签——不要混用。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 兽医 RFID @ 1 T | Baker 等（2011）评估兽医 RFID 装置 MRI 安全性。 | 兽医研究 |
| 人体 DIY 外推 | 不合理——场强、壳体与定位不同。 | 方法学限度 |
| 人工耳蜗 | FDA 有专用 CI MRI 安全页。 | FDA |
| 临床建议主题 | 扫描前告知影像团队一切植入。 | 安全文化 |

## 兽医研究测了什么

Baker 等在 1 T 评估兽医 RFID 装置的偏移/产热相关终点。这是动物器械证据，不是人体 grinder 芯片许可。

## 人体 DIY 缺口

Fram 等（2020）列出微芯片患者的 MRI 不相容为临床关切。受控人体系列按壳体、场强与序列分类爱好者植入的公开数据仍然很少。

## 实用主题（非操作说明）

- 披露一切植入物。
- 不要假设“玻璃胶囊 = MRI 安全”。
- 对 CI 与心脏装置，遵循标注条件——见[人工耳蜗](/zh-cn/cyborg/cochlear-implants/)。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| 某些 RFID 装置在特定 MRI 条件下显示可测效应 | C/B | Baker 2011 |
| 所有爱好者芯片 MRI 安全 | 无证据 | — |

## 未决问题

- 生活方式 NFC 植入制造商能否发布 ASTM 风格 MRI 测试报告而不暗示医疗放行？
- 未申报手部芯片在真实放射流程中导致取消 MRI 的频率如何？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤、扫描参数处方，也不提供购买渠道。

## 另见

- [RFID 与 NFC 植入](/zh-cn/cyborg/rfid-nfc-implants/)
- [磁体植入](/zh-cn/cyborg/magnet-implants/)
- [人工耳蜗](/zh-cn/cyborg/cochlear-implants/)
- [医疗免责声明](/zh-cn/disclaimer/)
