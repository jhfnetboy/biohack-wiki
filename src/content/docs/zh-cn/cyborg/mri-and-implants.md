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
  - url: "https://pubmed.ncbi.nlm.nih.gov/19789253/"
    title: "Shellock FG, Woods TO, Crues JV 3rd (2009). MR labeling information for implants and devices: explanation of terminology. Radiology 253(1):26-30"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/media/74201/download"
    title: "FDA (updated 10 Oct 2023). Testing and Labeling Medical Devices for Safety in the MR Environment — guidance; ASTM F2503 terminology"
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


## 标签用语（医疗器械）

Shellock、Woods 与 Crues（《Radiology》2009；PMID 19789253）解释 ASTM **F2503** 为何用 **MR Safe**、**MR Conditional**、**MR Unsafe** 三词（及图标）取代含糊的 “MRI compatible”。FDA 2023 指南《Testing and Labeling Medical Devices for Safety in the MR Environment》（media/74201）同样建议提交材料使用这些 ASTM F2503 用语，并澄清 **MR Conditional** 仅表示在**限定**静磁场、梯度与 RF/SAR 条件下已证明安全。

受监管植入物常按该框架标注。**MR Conditional** 不是对所有扫描仪的空白许可。爱好者 NFC/RFID 玻璃标签与钕磁体几乎从不附带此类报告。Fram 等（2020）指出常见背侧第一虎口区放置，并列 FDA 时代风险含 **MRI 不相容**。FDA 人工耳蜗 MRI 安全页是有用的**受监管对照**：即便获批神经假体也需要特定磁体/扫描方案。

## Baker 2011 数字（1 T 兽用芯片）

Baker 与 MacDonald 在 **1 T** 测试三种商用兽用 RFID：平移力、扭矩、加热、伪影与扫描后功能。平移/扭矩超过正常重力预期；加热不显著；信号空洞可掩盖邻近病理；常规临床成像后器件仍可用。作者认为植入后包囊有助于对抗力/扭矩，并建议在该 1 T 系统上植入后间隔 **3 个月**再成像——同时警告结果**未必**可迁移到其他场强。DIY 人体植入缺少 1.5 T/3 T 等效对照系列。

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
| ASTM F2503 / FDA 指南定义 MR Safe / Conditional / Unsafe | 监管 | Shellock 2009; FDA 74201 |
| 所有爱好者芯片 MRI 安全 | 无证据 | — |


## 筛查主题（非操作规程）

放射科问诊若只问“起搏器与动脉瘤夹”，可能漏掉手部 NFC 芯片与指尖磁体。临床评论与器械标签实践中的主题包括：申报所有植入物；区分有 MR Conditional 标签的医疗器械与无标签生活方式硬件；成分未知时预期检查可能取消。本页不提供扫描仪参数或放行算法。

## 未决问题

- 生活方式 NFC 植入制造商能否在不暗示医疗清关的前提下发布 ASTM 类 MRI 测试报告？
- 未申报手部芯片导致真实放射流程取消 MRI 的频率如何？
- 玻璃包覆钕指磁体在 1.5 T 与 3 T 受控体模中失效方式是否不同？
- 放射科问诊表是否应在医疗器械之外明确提示“身体改造 / NFC / 磁体”植入？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤、扫描参数处方，也不提供购买渠道。

## 另见

- [RFID 与 NFC 植入](/zh-cn/cyborg/rfid-nfc-implants/)
- [磁体植入](/zh-cn/cyborg/magnet-implants/)
- [感官增强](/zh-cn/cyborg/sensory-augmentation/)
- [人工耳蜗](/zh-cn/cyborg/cochlear-implants/)
- [医疗免责声明](/zh-cn/disclaimer/)
