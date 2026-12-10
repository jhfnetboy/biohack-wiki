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
    title: "FDA guidance: Use of ISO 10993-1 for biological evaluation of medical devices"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.iso.org/standard/68936.html"
    title: "ISO 10993-1:2018 Biological evaluation of medical devices — Part 1"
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

把硬件放进身体会带来材料、感染、影像与法律问题。医用厂商用生物相容性标准与器械申报回答；DIY grinders 往往没有。本页梳理监管图景，不含植入操作。

## 一览

| Topic | Point | Source |
| --- | --- | --- |
| Materials testing | ISO 10993-1 biological evaluation framework; FDA guidance on its use | ISO; FDA |
| US RFID implants | Class II special controls pathway (21 CFR 880.6300) | eCFR; FDA guidance |
| EU non-medical implants | MDR Annex XVI lists surgically invasive anatomy-modifying products (excl. tattoo/piercing) | Annex XVI PDF |
| Forced chipping | Wisconsin 2006 ban example ($10k/day) | Network World |
| Extreme body mods | R v BM [2018] EWCA Crim 560: consent not a defence to GBH for certain modifications by a tattooist | Case commentaries |

## 生物相容性（ISO 10993）

ISO 10993-1:2018 sets a framework for biological evaluation of medical devices based on nature and duration of body contact. FDA’s guidance explains how sponsors should use that standard in US submissions. Tests may include cytotoxicity, sensitisation, implantation effects, and others selected by risk analysis. **Passing a coating anecdote on a forum is not ISO 10993.**

## 器械监管 vs 生活方式芯片

Cleared/approved implants (for example medical RFID ID systems, [Eversense](/zh-cn/cyborg/implantable-sensors/)) carry labelled indications, IFUs, and postmarket duties. Fram et al. (2020) reiterate FDA-noted risks for human microchips: tissue reaction, migration, security compromise, electrical hazards, MRI issues.

EU MDR **Annex XVI** brings certain products **without** an intended medical purpose into the device regime, including “products intended to be totally or partially introduced into the human body through surgically invasive means for the purpose of modifying the anatomy… with the exception of tattooing products and piercings.” That matters for some aesthetic implants; exact classification needs qualified regulatory advice.

## 同意与刑法（英格兰与威尔士例）

Commentaries on **R v BM [2018] EWCA Crim 560** explain that the Court of Appeal treated serious body modifications (ear removal, nipple removal, tongue splitting) performed by a tattooist as grievous bodily harm to which consent was no defence—unlike tattooing/piercing within recognised exceptions. Grinders should not assume “consent makes it legal” for invasive procedures outside medical practice.

## 强制法（美国例）

Wisconsin’s 2006 statute banning forced microchip implants (Network World) shows legislators separating voluntary augmentation from compelled chipping.

## Practical safety themes (non-howto)

Clinicians quoted in ABC’s Grindfest coverage emphasise infection, inflammation, removal difficulty, and MRI incompatibility. Medical tourism to lightly regulated zones adds further uncertainty.

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| Medical implants require structured biocompatibility evaluation | Regulatory standard | ISO 10993; FDA guidance |
| Some US states prohibit forced implants | Legal fact | Wisconsin 2006 |
| Consent always legalises serious DIY surgery in England & Wales | False per R v BM commentaries | Case law summaries |

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。 It is not legal advice.

## 另见

- [RFID and NFC implants](/zh-cn/cyborg/rfid-nfc-implants/)
- [Grinder implants](/zh-cn/cyborg/grinder-implants/)
- [Cyborg overview](/zh-cn/cyborg/)
- [医疗免责声明](/zh-cn/disclaimer/)
