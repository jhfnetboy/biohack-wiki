---
title: "可穿戴设备估算最大摄氧量"
titleZh: "可穿戴设备估算最大摄氧量"
description: "为什么心肺适能是很强的死亡风险标志，手表如何在不戴面罩的情况下估算 VO2max，以及与实验室测试相比误差有多大。本页不是医疗建议。"
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "VO2max"
  - "VO₂max"
  - "Cardio fitness"
  - "Cardiorespiratory fitness"
  - "CRF"
evidenceLevel: "B"
layer: "observe"
goals:
  - enhance
  - extend
maturity: "commercial"
regulatoryStatus: "在美国，可穿戴设备的 VO2max 估算属于一般健康功能。在 openFDA 中没有查到任何可穿戴 VO2max 功能获得 FDA 许可。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/27881567/"
    title: "Ross R et al. (2016). Importance of Assessing Cardiorespiratory Fitness in Clinical Practice: A Case for Fitness as a Clinical Vital Sign. AHA Scientific Statement. Circulation 134:e653-99"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19454641/"
    title: "Kodama S et al. (2009). Cardiorespiratory fitness as a quantitative predictor of all-cause mortality and cardiovascular events: a meta-analysis. JAMA 301(19):2024-35"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30646252/"
    title: "Mandsager K et al. (2018). Association of Cardiorespiratory Fitness With Long-term Mortality Among Adults Undergoing Exercise Treadmill Testing. JAMA Netw Open 1(6):e183605"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35926933/"
    title: "Kokkinos P et al. (2022). Cardiorespiratory Fitness and Mortality Risk Across the Spectra of Age, Race, and Sex. J Am Coll Cardiol 80(6):598-609"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34809986/"
    title: "Kaminsky LA et al. (2022). Updated Reference Standards for Cardiorespiratory Fitness Measured with CPX Testing: FRIEND. Mayo Clin Proc 97(2):285-93"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14624296/"
    title: "Uth N et al. (2004). Estimation of VO2max from the ratio between HRmax and HRrest: the Heart Rate Ratio Method. Eur J Appl Physiol 91:111-5"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35072942/"
    title: "Molina-Garcia P et al. (2022). Validity of Estimating VO2max by Consumer Wearables: Systematic Review with Meta-analysis and INTERLIVE Expert Statement. Sports Med 52:1577-97"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31443347/"
    title: "Passler S et al. (2019). Validity of Wrist-Worn Activity Trackers for Estimating VO2max and Energy Expenditure. Int J Environ Res Public Health 16(17):3037"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39083800/"
    title: "Caserman P et al. (2024). Accuracy of Smartwatch-Based Estimation of VO2max Using the Apple Watch Series 7: Validation Study. JMIR Biomed Eng 9:e59459"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.apple.com/healthcare/docs/site/Using_Apple_Watch_to_Estimate_Cardio_Fitness_with_VO2_max.pdf"
    title: "Apple (May 2021). Using Apple Watch to Estimate Cardio Fitness with VO2 max (vendor white paper)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28538708/"
    title: "Shcherbina A et al. (2017). Accuracy in Wrist-Worn, Sensor-Based Measurements of Heart Rate and Energy Expenditure in a Diverse Cohort. J Pers Med 7(2):3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39797066/"
    title: "Carrier B et al. (2025). Validation of Aerobic Capacity (VO2max) and Pulse Oximetry in Wearable Technology. Sensors (Basel) 25:"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---

VO2max（最大摄氧量）是身体摄取和利用氧气的最高速率，通常以每公斤体重每分钟毫升数表示。它是心肺适能（CRF）的标准指标。现在很多手表会显示估算的 VO2max 或"心肺适能"数值。本页介绍这一指标为什么重要、实验室如何测量、手表如何估算，以及估算偏差有多大。本页不提供训练计划。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 体能能预测生存吗？ | 能，而且关联很强。在大型队列和荟萃分析中，低体能与更高的全因死亡率相关。 | B（观察性） |
| 怎样正确测量 VO2max？ | 心肺运动试验（CPET 或 CPX）：在递增负荷直至力竭的测试中戴面罩做气体分析。 | 临床标准 |
| 手表怎么估算？ | 根据运动时心率与配速或功率的关系，或根据静息数据加年龄、性别和体型。 | 方法学论文、厂商白皮书 |
| 手表估算有多准？ | 基于运动的估算平均偏差接近零，但一致性界限约为 ±10 ml/kg/min；基于静息的估算平均高估约 2 ml/kg/min，界限更宽。 | 14 项验证研究的荟萃分析 |

## 由来

VO2max 作为健康标志的依据来自队列研究。2016 年美国心脏协会（AHA）发表科学声明，主张把心肺适能当作"临床生命体征"，因为它"可能是比吸烟、高血压、高胆固醇和 2 型糖尿病等既定危险因素更强的死亡预测因子"（Ross 等 2016）。

美国的参考值来自 FRIEND 登记库。其 2022 年更新汇总了 34 个美国实验室在 1968 至 2021 年间对 20–89 岁表面健康成人所做的 22,379 次实验室测试。跑步机测试的 VO2max 中位数平均每十年下降 13.5%（Kaminsky 等 2022）。

## 体能与死亡率

| 研究 | 设计 | 主要发现 |
| --- | --- | --- |
| Kodama 等 2009，《JAMA》 | 33 项队列研究的荟萃分析；死亡率分析纳入 102,980 人 | 体能每高 1 MET，全因死亡率低 13%（RR 0.87，95% CI 0.84–0.90），心脏事件少 15%。低体能（低于 7.9 MET）对比高体能：死亡 RR 1.70。 |
| Mandsager 等 2018，《JAMA Netw Open》 | 美国一家学术医疗中心 1991–2014 年转诊做跑步机测试的 122,007 名患者，中位随访 8.4 年 | 最低体能组对比"精英"组（前 2.3%）：校正后死亡 HR 5.04。作者"没有观察到获益上限"。 |
| Kokkinos 等 2022，《JACC》 | 750,302 名 30–95 岁美国退伍军人，中位随访 10.2 年 | 关联在不同年龄、性别和种族中呈梯度。最低体能（第 20 百分位）对比极高体能：HR 4.09。极高体能未见风险增加。 |

这些都是关联。体能部分由遗传决定，也与整体健康同步，所以这些研究不能说明改变自己的 VO2max 会在多大程度上改变自己的风险。三项研究都用跑步机测得的体能，而不是可穿戴设备估算值。

## 可穿戴设备如何估算 VO2max

手表无法测量氧气，只能用它有的信号来估算：

- **基于运动的方法**：在一次锻炼中，把心率与测得的做功（GPS 得出的跑步配速或骑行功率）联系起来，外推出预测的最大值。
- **基于静息或非运动的方法**：使用静息心率、年龄、性别、体型和活动史。Uth 等（2004）在 46 名训练有素的男性中发现，VO2max 约等于最大心率与静息心率之比的 15 倍；实测最大心率时误差约 2.7 ml/kg/min，用年龄预测最大心率时为 4.7。他们提醒，其他人群需要另行验证。

苹果 2021 年的白皮书描述了一种根据户外步行、跑步和徒步估算 VO2max 的算法。在它自己的 221 人验证集中，与次极量测试外推值（而不是极量 CPET）相比，平均误差为 1.4 ml/kg/min（SD 4.7）。这是厂商文件。

## 估算有多准？

| 研究 | 设计 | 主要发现 |
| --- | --- | --- |
| Molina-Garcia 等 2022，《Sports Med》 | 14 项验证研究的荟萃分析，加 INTERLIVE 专家建议 | 基于静息的算法高估 VO2max（偏差 2.17 ml/kg/min；一致性界限 −13.07 至 17.41）。基于运动的算法偏差接近零（−0.09），但一致性界限为 −9.92 至 9.74。作者认为基于运动的估算适用于人群层面，但个体误差很大。 |
| Passler 等 2019 | 24 名健康成人，五款腕戴设备，以间接测热法为参照 | 除一项外，所有 VO2max 估算的平均绝对百分比误差都超过 10%。Garmin Forerunner 920XT 最好，为 7.3%，但存在低估。作者认为这些设备不适合运动或临床用途。 |
| Caserman 等 2024，《JMIR Biomed Eng》 | 19 名成人，Apple Watch Series 7 对照实验室功率车 CPET | 手表低估（41.4 对 45.9 ml/kg/min）。平均绝对百分比误差 15.8%；ICC 0.47，作者评为信度差。体能较差者倾向被高估，体能很好者倾向被低估。 |
| Carrier 等 2025，*Sensors* | 19 名健康成人的 VO2max（分级运动测试和户外跑步），Garmin fēnix 6 对照代谢系统参考值 | VO2max 估算达到作者的验证标准（对照 30 秒平均实验室数据，MAPE 7.05%，Lin 一致性相关系数 0.73），但同一块手表在任何条件下的血氧饱和度都未达到标准（一致性 0.10）。[^carr] |

作为参照：约 ±10 ml/kg/min 的一致性界限，大致相当于 FRIEND 报告的两到三个十年衰老带来的下降。因此单次手表读数可能把一个人错放好几个体能等级，而同一个人在同一设备上的趋势可能更稳定。

心率准确性也很关键，因为所有方法都依赖心率。Shcherbina 等（2017）发现，多数腕戴设备在骑行时心率误差约在 5% 以内，但步行时、男性、肤色较深和体重指数较高者误差更大。

## 监管

**美国。** VO2max 和心肺适能数值作为一般健康功能销售。2026 年 12 月 10 日检索 openFDA 的 510(k) 和 De Novo 记录，没有查到可穿戴 VO2max 功能的许可。苹果白皮书描述的低心肺适能通知不是 FDA 授权的功能。

**其他地区。** 本页没有打开 EMA/欧盟、TGA 或泰国 FDA 的文件。

## 产业与商业格局

VO2max 估算是跑步手表和智能手表的标准功能，也用于训练负荷和"体能年龄"等功能。没有打开专门针对 VO2max 功能的市场数据。不列价格。

## 争议与风险

- **个体误差大。** 验证研究显示，单个估算值可能偏差约 10 ml/kg/min 或更多。
- **随体能水平的偏差。** 估算倾向于向平均值靠拢：体能差的人看起来更好，体能很好的人看起来更差（Caserman 2024）。
- **输入很重要。** 年龄、体重或最大心率设置错误、GPS 质量差或表带松动都会改变估算。
- **关联不是目标。** 死亡率数据描述的是体能好的人，而不是提高手表数字的效果。

## 证据小结

| 论断 | 等级 | 依据 |
| --- | --- | --- |
| 实验室测得的体能越高，死亡率越低 | B（大型队列和荟萃分析） | Kodama 2009、Mandsager 2018、Kokkinos 2022 |
| 基于运动的可穿戴 VO2max 平均无偏 | 验证证据 | Molina-Garcia 2022 |
| 单次可穿戴 VO2max 读数对个人准确 | 不支持 | Molina-Garcia 2022、Passler 2019、Caserman 2024 |
| 提高可穿戴 VO2max 能降低死亡率 | 未找到直接证据 | — |

等级采用本维基的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 局限

本页不提供剂量、滴定方案、注射或植入技术、制备步骤或购买渠道。不提供训练计划、目标心率或测试方案，也不为购买给设备排名。

## 另见

- [自我量化概览](/zh-cn/quantified-self/)
- [Zone 2 与 VO2max 训练](/zh-cn/lifestyle/zone-2-training/)
- [心率变异性](/zh-cn/quantified-self/hrv/)
- [消费级可穿戴设备：Oura、WHOOP、Apple Watch](/zh-cn/quantified-self/consumer-wearables/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)

[^carr]: Carrier B 等，Sensors 2025;25:275。
