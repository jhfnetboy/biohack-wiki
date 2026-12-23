---
title: "植入式传感器"
titleZh: "植入式传感器"
description: "受监管的植入监测如 Eversense CGM 与心律/压力传感器——准确性数据、批准，以及与 grinder 装置的区别。"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "Eversense"
  - "implantable CGM"
  - "implantable cardiac monitor"
  - "CardioMEMS"
evidenceLevel: "A"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "Eversense CGM FDA approved 21 Jun 2018 (90-day sensor). Implantable cardiac monitors and PA pressure sensors are regulated Class II/III medical devices with labelled indications—not DIY."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-continuous-glucose-monitoring-system-fully-implantable-glucose-sensor-and"
    title: "FDA (21 Jun 2018). Approves Eversense CGM with fully implantable sensor"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29381090/"
    title: "Christiansen MP et al. (2018). PRECISE II Eversense accuracy. Diabetes Technol Ther 20(3):197-206"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30925083/"
    title: "Christiansen MP et al. (2019). PRECISION Eversense study. Diabetes Technol Ther 21(5):231-237"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34515521/"
    title: "Garg SK et al. (2022). PROMISE 180-day Eversense. Diabetes Technol Ther 24(2):84-92"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24963567/"
    title: "Sanna T et al. (2014). Cryptogenic stroke and underlying atrial fibrillation (CRYSTAL-AF). N Engl J Med 370(26):2478-86"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21315441/"
    title: "Abraham WT et al. (2011). Wireless pulmonary artery haemodynamic monitoring (CHAMPION). Lancet 377(9766):658-66"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=implantable%20cardiac%20monitor&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov totalCount implantable cardiac monitor (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=Eversense&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov totalCount Eversense (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://collection.powerhouse.com.au/object/562714"
    title: "Powerhouse Collection. Circadia 1.0 DIY biosensor contrast case"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 5
---
受监管的植入式监测器——如 Eversense CGM 与植入式心律/压力传感器——带有准确性数据与批准，不同于 grinder 小工具。本页汇总锚点研究与监管节点。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| Eversense FDA | 首个全植入式 CGM 传感器于 2018-06-21 批准（至多 90 天）。 | FDA |
| PRECISE II 准确性 | 相对 YSI 的 MARD 8.8%；91% 传感器功能至第 90 天。 | Christiansen 2018 |
| PROMISE 180 天 | 主传感器 MARD 9.1%；65% 存活至 180 天；报告中无器械/操作 SAE。 | Garg 2022 |
| 卒中后房颤 ICM | CRYSTAL-AF 使用插入式心电监测。 | Sanna 2014 |
| 肺动脉压力传感器 | CHAMPION 无线肺动脉血流动力学监测 RCT。 | Abraham 2011 |
| 试验计数（2026-12-10） | “implantable cardiac monitor” 433；“Eversense” 13。 | ClinicalTrials.gov |

## 植入式 CGM（Eversense）

FDA（2018）批准 Senseonics 的 Eversense 用于成人：临床医生置入的皮下传感器、荧光葡萄糖测量与智能手机警报。安全性评估称受试者中与植入传感器相关的严重不良事件 <1%，顾问委员会获益–风险投票 8–0。

PRECISE II（n=90；NCT02647905）：相对 YSI 参比（40–400 mg/dL）总体 MARD **8.8%**（95% CI 8.1–9.3），显著低于预设 **20%** 性能目标；**93%** CGM 值在参比 20/20% 内；Clarke 误差网格 **99.3%** 落在临床可接受 A（**92.8%**）+ B（**6.5%**）区；**91%** 传感器至第 90 日仍功能；取出时 1 例相关 SAE（**1.1%**）（Christiansen 2018）。PRECISION 确认准确性（MARD **9.6%**）。PROMISE 评估至多 **180 天**：主传感器 MARD **9.1%**，确认警报检出在 70 mg/dL 为 93%、180 mg/dL 为 99%；65% 主传感器存活至 180 天（该臂中 SBA 改良传感器为 90%）。

## 心脏植入式监测

Sanna 等（《NEJM》2014；PMID 24963567，CRYSTAL-AF；NCT00924638）将 **441** 例 ≥40 岁隐源性卒中患者（≥24 小时心电图无房颤）随机分入插入式心电监测（ICM）与常规随访。房颤 >30 秒在 **6 个月**：**8.9%** ICM vs **1.4%** 对照（HR **6.4**，95% CI 1.9–21.7；P<0.001）；**12 个月**：**12.4%** vs **2.0%**（HR **7.3**）。Abraham 等（《Lancet》2011；PMID 21315441，CHAMPION）在美国 64 中心将 NYHA III 且曾因心衰住院的患者随机分入无线植入肺动脉压监测（n=270）与对照（n=280）。**6 个月**心衰住院 **83** vs **120**（率 0.31 vs 0.44；HR **0.70**；P<0.0001）；平均随访 **15** 个月心衰住院减少 **39%**（HR **0.64**）。该报告 6 个月器械/系统相关并发症免除率 **98.6%**、压力传感器故障免除率 **100%**。这些是医生植入、有适应证约束的装置——不是生活方式芯片。

## DIY 对照

Circadia 类实验传感器缺乏上述准确性试验与器械批准。见 [Grinder 植入物](/zh-cn/cyborg/grinder-implants/)。

## 争议与风险

- 置入/取出操作风险。
- 厂商云的数据隐私。
- 把医疗 CGM 证据误贴到无标签爱好者装置。


## 受监管 vs DIY 传感器

| 维度 | Eversense 类 CGM | DIY“grinder”传感器实验 |
| --- | --- | --- |
| 证据 | 前瞻精度试验（如 PRECISE II） | 轶事 / 演示 |
| 监管 | FDA 器械路径 | 往往无 |
| MRI / 影像 | 适用处有标签条件 | 通常未知 |
| 本站立场 | 临床对照案例 | 仅风险/文化，无操作指南 |




## 与感官增强的边界

受监管的植入式传感器（如连续葡萄糖监测）追求**临床测量**。North Sense / Eyeborg 类装置追求**新知觉通道**，证据基础完全不同。见[感官增强](/zh-cn/cyborg/sensory-augmentation/)与[人工耳蜗](/zh-cn/cyborg/cochlear-implants/)边界页，避免把艺术/消费级装置读成医疗传感器。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| Eversense 达到研究中的准确性终点并获 FDA 批准 | A | Christiansen；Garg；FDA |
| 插入式心电/PA 传感器可改变特定心脏路径中的检测/管理 | A | Sanna；Abraham |
| DIY 植入传感器具有同等证据 | 无 | — |

## 未决问题

- 全植入 CGM 在第 90 天及以后的精度能否在更广人群中继续匹配门诊指尖/参比表现？
- 放射流程应如何把荧光/电子植入与被动 NFC 玻璃标签区分标记？
- 上市后登记能否在不成营销的前提下量化 Eversense 类传感器取出率？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [Senseonics（Eversense）](/zh-cn/companies/senseonics/)
- [智能隐形眼镜](/zh-cn/cyborg/smart-contact-lenses/)
- [Grinder 植入物](/zh-cn/cyborg/grinder-implants/)
- [赛博格概览](/zh-cn/cyborg/)
- [医疗免责声明](/zh-cn/disclaimer/)
