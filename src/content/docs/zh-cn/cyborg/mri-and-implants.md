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
sidebar:
  order: 9
---

MRI 扫描仪的强磁场与射频能量与许多铁磁或导电植入物严重冲突。带磁体或未知合金的 grinders 可能失去 MRI 机会。本页汇总证据——不是扫描协议。

## 一览

| Point | Detail | Source |
| --- | --- | --- |
| Veterinary RFID at 1 T | Baker 2011: translation/torque larger than gravity; heating not significant; function OK; capsule formation matters; wait ~3 months post-implant suggested for that 1 T system | *Vet Radiol Ultrasound* |
| Human microchip primer | Fram 2020 lists MRI incompatibility among FDA-noted risks | *J Hand Surg* |
| Lived experience | ABC Grindfest coverage: heavily implanted person reports no longer able to get MRI | ABC 2025 |
| Magnets | Ferromagnetic fingertip magnets are intuitively MR Unsafe; formal labelling usually absent | WIRED; engineering papers |

## 兽医研究测量了什么

Baker et al. (2011) tested three commercial veterinary microchips at **1 T**: translational force, torque, heating, artefact, and function. Force/torque exceeded normal gravitational expectations; heating was not significant; signal voids could hide pathology; devices kept working. Authors emphasised capsule formation and warned results may not translate across field strengths.

## 人体 DIY 缺口

Consumer NFC/RFID and neodymium magnet implants rarely carry ASTM/ISO MR Conditional labels. Battery-bearing experiments (Circadia) add heating and force hazards. Clinicians in ABC’s 2025 piece stressed unknown long-term interactions and diagnostic blind spots when imaging is impossible.

## 实践主题（非操作）

- Declare all implants before MRI screening.
- Magnets and unknown alloys are high concern.
- Medical devices with “MR Conditional” labels specify field strength and conditions—hobby parts usually do not.

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| Passive RFID chips experience force/torque in 1 T MRI | C (animal devices) | Baker 2011 |
| DIY magnets/chips can preclude MRI access | E + clinical caution | ABC; Fram |
| All NFC implants are formally MR Conditional at 3 T | No evidence found | — |

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤、扫描参数，也不提供购买渠道。

## 另见

- [RFID and NFC implants](/zh-cn/cyborg/rfid-nfc-implants/)
- [Magnet implants](/zh-cn/cyborg/magnet-implants/)
- [Implant biocompatibility and regulation](/zh-cn/cyborg/implant-biocompatibility-regulation/)
- [医疗免责声明](/zh-cn/disclaimer/)
