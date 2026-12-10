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
regulatoryStatus: "FDA 批准了 Aktiia G0 腕带（K250415，2025 年 7 月 2 日；需要定期袖带校准；非诊断设备）和 Apple 高血压通知功能（K250507，2025 年 9 月 11 日；仅通知）。未发现有无袖带设备被批准作为独立诊断工具；2023 年 ESH 声明称无一经临床决策验证。"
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
  - url: "https://pubmed.ncbi.nlm.nih.gov/33675592/"
    title: "Vybornova A et al. (2021). Blood pressure from the optical Aktiia Bracelet: a 1-month validation study using an extended ISO81060-2 protocol adapted for a cuffless wrist device. Blood Press Monit 26:305-311"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36713001/"
    title: "Islam SMS et al. (2022). Wearable cuffless blood pressure monitoring devices: a systematic review and meta-analysis. Eur Heart J Digit Health 3:323-337"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41321467/"
    title: "Lee I et al. (2025). Comparing the accuracy of continuous blood pressure monitoring using wearable cuffless devices with conventional 24-hour ambulatory blood pressure monitoring: A systematic review and meta-analysis. Am J Prev Cardiol 24:101342"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41602947/"
    title: "Walzel S et al. (2026). Long-term accuracy and stability of blood pressure measurements from a smartwatch: Prospective validation study. Digit Health 12:20552076261415923"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250507.pdf"
    title: "FDA 510(k) summary K250507: Apple Hypertension Notification Feature (decision 11 Sep 2025)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250415.pdf"
    title: "FDA 510(k) K250415: Aktiia G0 Blood Pressure Monitoring System (decision 2 Jul 2025)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.medtechdive.com/news/aktiia-josep-sola-otc-blood-pressure/758162/"
    title: "Reuter E. How Aktiia built the first over-the-counter cuffless blood pressure monitor. MedTech Dive 20 Aug 2025"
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
| 获批用于诊断了吗？ | 不用于诊断。有两项有限的批准：Aktiia 需校准的腕带（2025）和 Apple 的高血压通知（2025）。2023 年 ESH 声明称无一经临床决策验证。 | 监管/专家 |
| 有什么用处？ | 在研究中或许可看趋势，但不能用于诊断或管理高血压。 | B |

## 无袖带方法如何工作

大多数无袖带设备使用光电容积描记（PPG）——与心率和[脉搏血氧测量](/zh-cn/quantified-self/pulse-oximetry/)相同的光学传感器——有时结合 ECG，以测量脉搏的特征，如波形或传播时间（脉搏传导或到达时间）。算法将这些转换为估计的收缩压和舒张压。由于脉搏计时与血压之间的关系因人而异并随时间漂移，大多数系统需要定期用真实袖带校准。

## 准确性问题

- **专家观点（Mukkamala 2021；ESH 2023）。** 2021 年的一篇综述和 2023 年欧洲高血压学会声明都认为，无袖带设备存在特殊的验证问题，不推荐用于临床。针对普通袖带监测仪的 2018 年标准验证方案不适用于它们，因此 ESH 提出了六项新测试（静态准确性、位置、治疗引起的变化、清醒/睡眠、运动和重新校准）。
- **智能手表测试（Falter 2022）。** 一款获 CE 标志的三星 Galaxy Watch Active 2 在 40 名患者中与 24 小时动态监测比较。它表现出比例性偏差——高估低血压、低估高血压——并低报血压变异性。检测收缩期高血压的敏感性为 83%，但特异性仅为 41%。
- **智能手机 App（Schoettker 2020；Degott 2021）。** OptiBP App 在验证研究中达到了 ISO 标准，在选定人群中收缩压和舒张压的平均差接近零，标准差约为收缩压 7–8 mmHg、舒张压 4–5 mmHg。这些是单一 App、与厂商相关的验证，并不证明无袖带方法总体有效。

反复出现的发现是：无袖带估计在平均值上看起来不错，却漏掉了对诊断至关重要的极值和变异性。

## 主要研究

| 研究 | 设计 | 报告的结果 | 主要局限 |
| --- | --- | --- | --- |
| Vybornova 2021 | 86 名 21–65 岁成年人；光学腕带（Aktiia）对比双盲听诊，持续一个月，使用两次参考读数校准 | 在坐位下满足 ISO 81060-2 标准的第 1 和第 2 条（收缩压平均差 0.46 ± 7.75 mmHg，舒张压 0.39 ± 6.86 mmHg）。[^vyb] | 作者受雇于厂商；仅坐位；年龄至 65 岁；经过校准的设备。 |
| Islam 2022 | 系统综述与荟萃分析，16 项研究、15 种设备、974 名参与者 | 8 种设备的平均偏差小于 5 mmHg；与参考的合并差异无统计学意义，但异质性很高（收缩压 I² 95%）；作者称验证标准差异太大，无法指出最准确的设备。[^isl] | 仅看偏差不能反映精密度；各研究方案不同。 |
| Falter 2022 | 40 名患者；智能手表对比 24 小时动态监测 | 存在比例偏差，低估变异性，对收缩期高血压的敏感性 83%，但特异性仅 41%。[^fal] | 单一设备，样本小。 |
| Stergiou 2023（ESH） | 专家建议 | 提出六项验证测试；不推荐任何现有设备用于临床决策。[^erg] | 共识声明，写于下述 2025 年批准之前。 |
| Lee 2025 | 对可穿戴无袖带设备与 24 小时动态血压监测的系统综述与荟萃分析 | 白天准确性与动态监测相当，但夜间读数差异显著（收缩压约 4.5 mmHg）；作者结论是这些设备尚不能可靠评估夜间血压。[^lee25] | 设备异质；亚组结果为探索性。 |
| Walzel 2026 | 37 名参与者；用 Samsung Galaxy Watch 5 与经验证的参考设备进行 28 天方案 | 除一项指标外均满足 ISO 和 IEEE 准确性标准，漂移很小，但血压偏离校准点时准确性下降；作者建议在血压变化或要做决策时用袖带确认。[^wal] | 单臂小样本研究；单一设备。 |
| Apple 高血压通知功能，FDA K250507（2025 年 9 月 11 日） | 2,229 名未诊断高血压的成年人佩戴手表 30 天，以家用袖带为参考；1,863 人有至少 15 天可用数据 | FDA 摘要报告总体敏感性 41.2%、特异性 92.3%；2 期高血压的敏感性为 53.7%。[^k250507] | 是可能有高血压的通知，不是血压读数；多数高血压患者不会被标出。 |

## 监管更新：2025 年的两项批准

- **Aktiia G0（Hilo 手环），FDA K250415，2025 年 7 月 2 日批准。** FDA 数据库把它列为无创血压测量系统。MedTech Dive 报道称，它被描述为首个非处方无袖带监测仪，据 510(k) 摘要，这种腕戴设备必须定期用血压袖带校准，公司称它不是诊断设备，并计划 2026 年在美国上市。[^k250415][^mtd]
- **Apple 高血压通知功能，FDA K250507，2025 年 9 月 11 日批准。** 一项面向 22 岁及以上、未被诊断高血压成年人的非处方软件功能。其适应证称它不用于取代诊断、不用于监测治疗，也不适用于孕期；没有通知并不代表没有高血压。[^k250507]
- 这些批准都是针对具体、有限的用途；没有发现任何一项被批准作为独立的高血压诊断工具。

## 监管

- **美国。** FDA 在 2025 年批准了两项与无袖带相关的产品（见上文更新），均不是独立的高血压诊断工具。有些手表血压功能在美国根本不作医疗用途销售。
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

[^vyb]: Vybornova A 等，Blood Press Monit 2021;26:305–311（ClinicalTrials.gov NCT04027777）。
[^isl]: Islam SMS 等，Eur Heart J Digit Health 2022;3:323–337。
[^fal]: Falter M 等，Front Cardiovasc Med 2022;9:958212。
[^erg]: Stergiou GS 等，J Hypertens 2023;41:2074–2087。
[^lee25]: Lee I 等，Am J Prev Cardiol 2025;24:101342。
[^wal]: Walzel S 等，Digit Health 2026;12:20552076261415923（NCT06098092）。
[^k250507]: FDA 510(k) K250507 摘要，Apple Inc.，Hypertension Notification Feature，2025 年 9 月 11 日决定。
[^k250415]: FDA 510(k) 数据库记录 K250415，Aktiia SA，G0 Blood Pressure Monitoring System，2025 年 7 月 2 日决定（产品代码 DXN）。
[^mtd]: Reuter E，MedTech Dive，2025 年 8 月 20 日，“How Aktiia built the first over-the-counter cuffless blood pressure monitor”。
