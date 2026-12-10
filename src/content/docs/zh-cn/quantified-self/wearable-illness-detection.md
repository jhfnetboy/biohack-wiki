---
title: "可穿戴设备疾病检测（感染早期预警）"
titleZh: "可穿戴设备疾病检测（感染早期预警）"
description: "智能手表和戒指能否在症状出现前预警感染？研究发现心率和体温的早期信号，但检出率差异很大，压力、饮酒和旅行也会触发警报。"
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "illness detection"
  - "infection early warning"
  - "wearable infection detection"
evidenceLevel: "C"
layer: "observe"
goals:
  - restore
maturity: "research"
regulatoryStatus: "本页未找到消费级疾病检测功能的监管许可来源；不对设备授权进行评估。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/33208926/"
    title: "Mishra T et al. (2020). Pre-symptomatic detection of COVID-19 from smartwatch data. Nat Biomed Eng 4:1208-1220"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34845389/"
    title: "Alavi A et al. (2022). Real-time alerting system for COVID-19 and other stress events using wearable data. Nat Med 28:175-184"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35461692/"
    title: "Mitratza M et al. (2022). The performance of wearable sensors in the detection of SARS-CoV-2 infection: a systematic review. Lancet Digit Health 4:e370-e383"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38783001/"
    title: "Phipps J et al. (2024). Early adverse physiological event detection using commercial wearables: challenges and opportunities. NPJ Digit Med 7:136"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35759279/"
    title: "Temple DS et al. (2023). Wearable Sensor-Based Detection of Influenza in Presymptomatic and Asymptomatic Individuals. J Infect Dis 227:864-872"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40471995/"
    title: "Zwiers LC et al. (2025). Remote early detection of SARS-CoV-2 infections using a wearable-based algorithm: Results from the COVID-RED study, a prospective randomised single-blinded crossover trial. PLoS One 20:e0325116"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/42621225/"
    title: "Cacheda F et al. (2026). Early detection of infectious diseases using wearable sensor data through personalized baseline deviation modelling. Digit Health 12:20552076261477919"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39018555/"
    title: "Esmaeilpour Z et al. (2024). Detection of Common Respiratory Infections, Including COVID-19, Using Consumer Wearable Devices in Health Care Workers: Prospective Model Validation Study. JMIR Form Res 8:e53716"
    accessed: "2026-12-10"
    type: "primary"
---

一些智能手表和智能戒指根据静息心率、心率变异性、皮肤温度和活动量的变化提供"疾病"或"就绪度"警报。其思路是感染会在症状出现之前改变这些信号。本页概述关于利用可穿戴设备早期检测呼吸道感染的研究。本页不是医疗建议，可穿戴设备的警报也不是诊断。

## 一览

| 问题 | 简短回答 | 来源依据 |
| --- | --- | --- |
| 可穿戴设备能在症状出现前检测到感染吗？ | 在研究环境中常常可以：在一项前瞻性研究中，84 名感染者中有 67 人（80%）产生了警报，症状前信号中位数为症状出现前 3 天。 | Alavi 2022 |
| 结果有多一致？ | 不太一致：一项系统综述发现检测准确度（AUC）从 0.52 到 0.92，症状前检出率为病例的 20% 到 88%。 | Mitratza 2022 |
| 哪些信号会变化？ | 最常与感染相关的是心率升高，其次是皮肤温度和呼吸频率升高。 | Mitratza 2022 |
| 警报只针对感染吗？ | 不是：压力、饮酒和旅行也会触发警报，但平均频率较低。 | Alavi 2022 |

## 主要研究

| 研究 | 设计 | 报告的结果 | 主要局限 |
| --- | --- | --- | --- |
| Mishra 2020（*Nat Biomed Eng*） | 对智能手表数据的回顾性分析；近 5,300 名参与者的队列中有 32 人感染 COVID-19 | 32 人中有 26 人（81%）的心率、每日步数或睡眠时间出现改变；在有症状信息的 25 人中，22 人在症状出现前或当时被检测到；一种两级预警系统本可以在实时条件下于症状出现前检测到 63% 的病例。[^mis] | 回顾性；感染病例少。 |
| Alavi 2022（*Nat Med*） | 前瞻性实时智能手表警报系统，3,318 名参与者，84 人感染 SARS-CoV-2 | 84 名感染者中有 67 人（80%）在症状前和无症状感染时产生警报；症状前信号中位数为症状出现前 3 天；其他感染、压力、饮酒和旅行也会触发警报。[^ala] | 警报不特异；事件为自我报告。 |
| Mitratza 2022（*Lancet Digit Health*） | 关于可穿戴传感器检测 SARS-CoV-2 感染的系统综述 | 算法模型的准确度 AUC 0.52–0.92；症状前检出率为病例的 20% 到 88%，在症状出现前 14 天到 1 天之间；证据仍处于早期阶段。[^mit] | 研究数量有限；多名作者受雇于可穿戴设备公司。 |
| Temple 2023（*J Infect Dis*） | 对照的甲型流感（H3N2）攻毒研究，20 名健康成人，可穿戴心电和活动传感器 | 算法正确识别了 17 名症状前和无症状阳性个体中的 16 名（94%），平均在症状出现前 23 小时。[^tem] | 小型对照攻毒研究；需要在真实生活队列中验证。 |
| Phipps 2024（*npj Digit Med*） | 基于 Oura 智能戒指数据的算法研究，8,000 多名参与者，130 多万小时 | 症状前 COVID-19 检测的 ROC AUC 为 0.725 到 0.777，取决于校正方法；自我报告发热的检测 AUC 为 0.919 到 0.994；呼吸急促为 0.574 到 0.635；早期检测从报告阳性检测前平均 3.5 天提高到 4.1 天。[^phi] | 自我报告标签；算法开发研究。 |
| Zwiers 2025，COVID-RED（*PLoS One*） | 前瞻性、单盲、两阶段随机交叉试验；17,825 名参与者佩戴 Ava 手环并报告症状；实验阶段使用结合手环数据和症状数据的算法，对照阶段仅使用每日症状报告 | 实验算法比症状报告更早发出警报（摘要报告为阳性 SARS-CoV-2 检测前中位数 0 天与 7 天）。在特定时间段内，其灵敏度高（93.8–99.2%），但特异度极低（0.8–4.2%）；按天计算灵敏度为 45–52%，特异度为 38–50%。实验算法高估了感染。[^zwi] | 交叉设计；多名作者受雇于参与研究的公司；仅针对 COVID-19。 |
| Cacheda 2026（*Digit Health*） | 使用 Evidation 2019–2020 年 Fitbit 数据的回顾性观察队列；435 名参与者；机器学习模型利用个体相对自身基线的短期偏差 | 个性化基线偏差特征优于基础可穿戴特征；最佳配置的发作级 F1 分数为 0.784，警报平均比诊断早约 5.5 天；结合步数和睡眠特征时，在提前程度与准确性之间取得折中。[^cac] | 回顾性；单一数据集；未作为实时警报系统进行前瞻性测试。 |
| Esmaeilpour 2024（*JMIR Form Res*） | 在医护人员中对先前开发的基于智能手表的呼吸道感染检测算法进行前瞻性验证；577 人入组，470 人完成 16 周研究；警报后进行病毒检测 | 共 665 次阳性警报；在 512 次随后进行呼吸道病毒检测的警报中，63 次确认有呼吸道感染；估计假阳性率约为每天预测的 2%，该人群中的阳性预测值为 4–10%。[^esm] | 许多警报后未进行检测；单一医疗系统；发病率影响预测值。 |

[^mis]: Mishra T 等，Nat Biomed Eng 2020;4:1208–1220。
[^ala]: Alavi A 等，Nat Med 2022;28:175–184。
[^mit]: Mitratza M 等，Lancet Digit Health 2022;4:e370–e383。
[^tem]: Temple DS 等，J Infect Dis 2023;227:864–872。
[^phi]: Phipps J 等，npj Digit Med 2024;7:136。
[^zwi]: Zwiers LC 等，PLoS One 2025;20:e0325116。
[^cac]: Cacheda F 等，Digit Health 2026;12:20552076261477919。
[^esm]: Esmaeilpour Z 等，JMIR Form Res 2024;8:e53716。

## 争议与悬而未决的问题

- **警报不特异。** 压力、饮酒和旅行也能触发警报，因此警报并不意味着感染。
- **准确度范围很宽。** 报告的准确度从接近随机到很高不等，取决于研究、算法和人群。
- **对照研究少。** Mitratza 2022 指出，12 项方案描述的前瞻性研究尚未完成或发表，其中包括两项随机试验。
- **灵敏度与特异度。** 在随机的 COVID-RED 试验（Zwiers 2025）中，基于可穿戴设备的算法捕获了大多数感染，但也标记了许多没有感染的时段，因此更频繁地警报并不等于检测得更好。
- **行业参与。** 一些综述作者受雇于可穿戴设备公司；阅读设备厂商的说法时应考虑到这一点。
- **不是诊断。** 这些研究评估的是生理变化的检测，而不是临床诊断。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 可穿戴设备能标记感染发生前后的生理变化 | C | 多项观察性和前瞻性研究 |
| 可穿戴设备能可靠地在症状出现前检测到感染 | D | 检出率差异很大（20% 到 88%） |
| 警报只针对感染 | 不支持 | 报告了非感染触发因素 |

等级遵循本维基的[证据等级](/zh-cn/overview/evidence-and-safety/)。

## 另见

- [心率变异性](/zh-cn/quantified-self/hrv/)
- [消费级可穿戴设备：Oura、WHOOP、Apple Watch](/zh-cn/quantified-self/consumer-wearables/)
- [睡眠追踪](/zh-cn/quantified-self/sleep-tracking/)
- [智能戒指与智能手表对比](/zh-cn/quantified-self/smart-rings-vs-smartwatches/)
