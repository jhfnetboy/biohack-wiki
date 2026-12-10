---
title: "免疫衰老与炎症性衰老"
titleZh: "免疫衰老与炎症性衰老"
description: "免疫系统如何随年龄变化：胸腺萎缩导致 T 细胞产生下降，以及慢性低度炎症。已知什么、如何建模，以及为何没有被证明的年轻化治疗。"
entityType: "topic"
domain: "cellular"
domains:
  - "cellular"
aliases:
  - "免疫衰老"
  - "炎症性衰老"
  - "胸腺退化"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
  - extend
maturity: "research"
regulatoryStatus: "本文查阅的来源中，没有描述任何获批的免疫年轻化治疗。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/29375577/"
    title: "Fulop T et al. (2017). Immunosenescence and inflamm-aging as two sides of the same coin: friends or foes? Front Immunol 8:1960"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29432166/"
    title: "Palmer S et al. (2018). Thymic involution and rising disease incidence with age. Proc Natl Acad Sci U S A 115:1883-1888"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31496122/"
    title: "Fahy GM et al. (2019). Reversal of epigenetic aging and immunosenescent trends in humans. Aging Cell 18:e13028"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31578938/"
    title: "Mendelsohn AR, Larrick JW (2019). Epigenetic age reversal by cell-extrinsic and cell-intrinsic means. Rejuvenation Res 22:439-446"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34391943/"
    title: "Santoro A, Bientinesi E, Monti D (2021). Immunosenescence and inflammaging in the aging process: age-related diseases or longevity? Ageing Res Rev 71:101422"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35822239/"
    title: "Liang Z, Dong X, Zhang Z, Zhang Q, Zhao Y (2022). Age-related thymic involution: mechanisms and functional impact. Aging Cell 21:e13671"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37179335/"
    title: "Liu Z et al. (2023). Immunosenescence: molecular mechanisms and diseases. Signal Transduct Target Ther 8:200"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39395575/"
    title: "Ajoolabady A et al. (2024). Immunosenescence and inflammaging: mechanisms and role in diseases. Ageing Res Rev 101:102540"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39478807/"
    title: "Wrona MV et al. (2024). The 3 I's of immunity and aging: immunosenescence, inflammaging, and immune resilience. Front Aging 5:1490302"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 18
---

免疫系统随年龄变化。**免疫衰老**是免疫功能随年龄的衰退和重塑；**炎症性衰老**是伴随衰老的慢性低度炎症。本文解释两者、萎缩胸腺的作用，以及为何没有被证明的免疫年轻化治疗。本文不提供治疗建议。

## 速览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 什么是免疫衰老？ | 先天和适应性免疫随年龄的变化，包括对感染和疫苗的反应减弱。 | 综述 |
| 什么是炎症性衰老？ | 随衰老出现的慢性、低度、全身性炎症，没有明显诱因。 | 综述 |
| 为何 T 细胞产生下降？ | 胸腺从婴儿期开始萎缩；T 细胞输出以约 16 年的半衰期下降。 | 建模研究 |
| 有被证明的免疫系统年轻化方法吗？ | 没有。一项联合用药的小型预试验报告了变化；未经验证。 | B（小） |

## 随年龄的变化

综述描述免疫衰老影响先天和适应性免疫，导致感染易感性增加、疫苗效力降低和更多年龄相关疾病（Liu 等，2023；Wrona 等，2024；Ajoolabady 等，2024）。Liu 等把胸腺退化、初始与记忆细胞失衡、代谢失调和表观遗传改变列为显著特征，并指出衰老免疫细胞产生促炎分泌表型，加重炎症性衰老。Ajoolabady 等把炎症性衰老定义为在没有明显刺激的情况下发生的慢性、低度、全身性炎症。

**并非纯粹有害。** Fulop 等（2017）和 Santoro 等（2021）认为，从进化角度看，这些变化可能是适应性重塑，而不仅仅是有害的，百岁老人表现出复杂的适应表型。Santoro 等还把与年龄相关的肠道微生物群变化描述为炎症性衰老的主要诱因之一。

## 胸腺

Liang 等（2022）综述了与年龄相关的胸腺退化：胸腺逐渐退化，初始 T 细胞产生下降，老年胸腺微环境被破坏。Palmer 等（2018）结合免疫学和流行病学：在人体中，胸腺从婴儿期开始萎缩，T 细胞产生呈指数下降，半衰期约 16 年。基于这种下降的最小模型在描述多种癌症类型的癌症发病率数据方面优于参数数量相同的幂律模型，并且很好地拟合了传染病数据。作者认为 T 细胞输出下降是癌症的主要风险因素。这是建模研究，不是试验。

## 免疫年轻化的尝试

Fahy 等（2019）的 TRIIM 预试验给 9 名男性为期一年、旨在使胸腺再生的方案，报告了保护性免疫变化、多种年龄相关疾病风险指数改善，以及一年后平均表观遗传年龄比基线低约 1.5 年（比无治疗对照低约 2.5 年）。该研究小且无对照。Mendelsohn 和 Larrick（2019）把它描述为一项小型初步试验，提示生长激素、DHEA 和二甲双胍的组合可部分逆转 DNA 甲基化年龄并使胸腺再生，并提出逆转时钟读数在多大程度上反映功能衰退逆转的问题。见[表观遗传时钟](/zh-cn/cellular/epigenetic-clocks/)和[细胞衰老、SASP 与 senolytics](/zh-cn/cellular/senescence-sasp/)。

## 争议与未决问题

- **有害还是适应？** 研究者意见不一（Fulop 2017；Santoro 2021）。
- **生物标志物与功能。** 表观遗传时钟或免疫标志物的变化不是已证明的健康结局。
- **干预。** 综述讨论生活方式和「延缓衰老药物」方法，但人体证据有限。

## 关键研究

| 研究 | 设计 | 发现 | 局限 |
| --- | --- | --- | --- |
| Fulop 2017 | 综述 | 免疫衰老和炎症性衰老可能是适应性的 | 综述 |
| Palmer 2018 | 数学模型，流行病学 | 胸腺 T 细胞输出以约 16 年半衰期下降；模型拟合发病率数据 | 建模 |
| Fahy 2019（TRIIM） | 预试验，9 名男性，1 年 | 免疫变化；表观遗传年龄降低 | 样本小；无对照 |
| Mendelsohn 2019 | 综述 | 讨论 TRIIM 和时钟逆转 | 综述 |
| Santoro 2021 | 综述 | 肠道微生物群是炎症性衰老的诱因；百岁老人 | 综述 |
| Liang 2022 | 综述 | 胸腺退化的机制 | 综述 |
| Liu 2023 | 综述 | 免疫衰老的特征和机制 | 综述 |
| Ajoolabady 2024 | 综述 | 机制和疾病作用 | 综述 |

## 证据小结

| 论断 | 等级 | 依据 |
| --- | --- | --- |
| 免疫功能随年龄变化，疫苗反应减弱 | B | 综述 |
| 胸腺退化减少 T 细胞产生 | B | Liang 2022；Palmer 2018 |
| T 细胞输出下降促成癌症发病率上升 | B（建模） | Palmer 2018 |
| 药物组合使胸腺再生并逆转衰老 | 未确立 | Fahy 2019（小型预试验） |

等级遵循本站[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 边界

本文不提供剂量、方案或治疗建议。

## 另见

- [细胞衰老、SASP 与 senolytics](/zh-cn/cellular/senescence-sasp/)
- [表观遗传时钟](/zh-cn/cellular/epigenetic-clocks/)
- [微生物组与衰老](/zh-cn/microbiome/microbiome-and-aging/)
- [造血干细胞移植](/zh-cn/cellular/hsct/)
