---
title: "无袖带血压"
titleZh: "无袖带血压"
description: "不用袖带的智能手表和手机血压：光学与脉搏计时方法的原理、为何专家认为它们尚不够准确，以及需要袖带校准这一验证难题。"
entityType: "device"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "Cuffless BP"
  - "Wearable blood pressure"
  - "PPG blood pressure"
  - "Pulse transit time"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "在美国没有任何连续无袖带设备获 FDA 批准用于诊断。有些需要定期袖带校准。2023 年 ESH 声明称它们未经临床验证。"
deviceClass: "II"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/34510915/"
    title: "Mukkamala R et al. (2021). Evaluation of the accuracy of cuffless blood pressure measurement devices: challenges and proposals. Hypertension 78:1161-7"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37303198/"
    title: "Stergiou GS et al. (2023). European Society of Hypertension recommendations for the validation of cuffless blood pressure measuring devices. J Hypertens 41:2074-87"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35898281/"
    title: "Falter M et al. (2022). Smartwatch-based blood pressure measurement demonstrates insufficient accuracy. Front Cardiovasc Med 9:958212"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33082436/"
    title: "Schoettker P et al. (2020). Blood pressure measurements with the OptiBP smartphone app validated against reference auscultatory measurements. Sci Rep 10:17827"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34139747/"
    title: "Degott J et al. (2021). Smartphone based blood pressure measurement: accuracy of the OptiBP mobile application according to the AAMI/ESH/ISO universal validation protocol. Blood Press Monit 26:441-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/26179876/"
    title: "Jubran A (2015). Pulse oximetry. Crit Care 19:272"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 10
---

高血压常见、通常无症状，是卒中和心脏病的主要原因，因此一块能在不充气袖带的情况下追踪血压的手表或手机是很有吸引力的想法。目前有若干设备和 App 声称能做到这一点。问题在于准确性：主要的高血压学会表示无袖带设备尚未经临床验证，许多设备其实仍依赖传统袖带进行校准。本页解释这些方法和证据。本页不提供血压目标或治疗建议。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 它们如何工作？ | 多为光学（PPG）传感器加脉搏计时，由算法转换为血压估计值。 | 公认信号处理 |
| 准确吗？ | 不可靠。它们往往把高血压读得偏低、把低血压读得偏高，并在校准之间漂移。 | B |
| 需要袖带吗？ | 许多需要定期袖带校准，因此并非真正无袖带。 | 有据可查 |
| 获批用于诊断了吗？ | 在美国没有连续无袖带设备获 FDA 批准用于诊断；2023 年 ESH 声明称无一经临床验证。 | 监管/专家 |
| 有什么用处？ | 在研究中或许可看趋势，但不能用于诊断或管理高血压。 | B |

## 无袖带方法如何工作

大多数无袖带设备使用光电容积描记（PPG）——与心率和[脉搏血氧测量](/zh-cn/quantified-self/pulse-oximetry/)相同的光学传感器——有时结合 ECG，以测量脉搏的特征，如波形或传播时间（脉搏传导或到达时间）。算法将这些转换为估计的收缩压和舒张压。由于脉搏计时与血压之间的关系因人而异并随时间漂移，大多数系统需要定期用真实袖带校准。

## 准确性问题

- **专家观点（Mukkamala 2021；ESH 2023）。** 2021 年的一篇综述和 2023 年欧洲高血压学会声明都认为，无袖带设备存在特殊的验证问题，不推荐用于临床。针对普通袖带监测仪的 2018 年标准验证方案不适用于它们，因此 ESH 提出了六项新测试（静态准确性、位置、治疗引起的变化、清醒/睡眠、运动和重新校准）。
- **智能手表测试（Falter 2022）。** 一款获 CE 标志的三星 Galaxy Watch Active 2 在 40 名患者中与 24 小时动态监测比较。它表现出比例性偏差——高估低血压、低估高血压——并低报血压变异性。检测收缩期高血压的敏感性为 83%，但特异性仅为 41%。
- **智能手机 App（Schoettker 2020；Degott 2021）。** OptiBP App 在验证研究中达到了 ISO 标准，在选定人群中收缩压和舒张压的平均差接近零，标准差约为收缩压 7–8 mmHg、舒张压 4–5 mmHg。这些是单一 App、与厂商相关的验证，并不证明无袖带方法总体有效。

反复出现的发现是：无袖带估计在平均值上看起来不错，却漏掉了对诊断至关重要的极值和变异性。

## 监管

- **美国。** 没有连续无袖带血压设备获 FDA 批准用于诊断高血压。有些手表血压功能在美国根本不作医疗用途销售。
- **校准。** 在可获得设备的地方（例如某些市场），通常需要用经过验证的袖带定期校准。
- **专家指南。** 2023 年 ESH 声明制定了验证程序，但不认可现有设备用于临床决策。

## 争议与悬而未决的问题

- **需要袖带的"无袖带"。** 对校准的依赖削弱了主要卖点，并意味着校准之间会漂移。
- **验证取巧。** 测试人群中的平均准确性可能掩盖在高、低血压时的糟糕表现。
- **变异性。** 这些设备往往把 24 小时监测中有用的波动抹平。
- **未来。** 更好的传感器和因人而异的模型可能改变现状；此处的证据是一个快照，而非对整个领域的定论。

## 证据小结

| 论断 | 等级 | 依据 |
| --- | --- | --- |
| 无袖带设备通过光学和计时信号估计血压 | A | Mukkamala 2021 |
| 现有无袖带设备足够准确可用于临床 | 不支持 | ESH 2023、Mukkamala 2021 |
| 智能手表可替代经过验证的袖带 | 不支持 | Falter 2022 |
| 一些 App 在选定研究中达到验证标准 | B | Schoettker 2020、Degott 2021 |

等级采用本维基的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 局限

本页不提供剂量、滴定方案、注射或植入技术、制备步骤或购买渠道。本页不提供血压目标，也不能替代经过验证的袖带或医疗建议。高血压应在临床照护下用经过验证的设备诊断和管理。

## 另见

- [量化自我概览](/zh-cn/quantified-self/)
- [脉搏血氧测量](/zh-cn/quantified-self/pulse-oximetry/)
- [消费级可穿戴设备](/zh-cn/quantified-self/consumer-wearables/)
- [可穿戴 ECG 与房颤检测](/zh-cn/quantified-self/wearable-ecg-afib/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)

## 开放问题

- **无袖带设备能追踪真实变化，而不只是基线吗？** 许多设备是对照静态参考验证的；能否随时间跟踪真实的血压升降，是更难也更无定论的问题。
- **多久需要重新校准？** 依赖袖带校准的设备会漂移；实际校准间隔尚不清楚。
- **验证标准能否稳定市场？** 当前相互竞争的方案使跨设备比较变得困难。
