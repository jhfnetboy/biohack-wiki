---
title: "Oura"
titleZh: "Oura"
description: "Oura 生产监测睡眠、HRV 和体温的智能戒指。其功能按健康用途销售，未发现 FDA 510(k) 记录；高血压筛查功能仍处于研究阶段。"
entityType: "company"
domain: "quantified-self"
domains:
  - "quantified-self"
evidenceLevel: "unrated"
maturity: "commercial"
lastReviewed: "2026-12-10"
status: "reviewed"
products:
  - "Oura Ring (Gen3, Gen4, Ring 5)"
  - "Blood Pressure Signals (wellness feature)"
  - "Blood Pressure Profile (investigational study feature)"
irUrl: "https://ouraring.com"
sources:
  - url: "https://www.medtechdive.com/news/oura-to-add-blood-pressure-feature-following-fda-policy-change/821427/"
    title: "MedTech Dive (28 May 2026). Ōura to add blood pressure feature following FDA policy change"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.medtechdive.com/news/5-takeaways-from-ouras-ipo-filing/829858/"
    title: "MedTech Dive (8 Sep 2026). 5 takeaways from Oura's IPO filing"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.medtechdive.com/news/oura-cmo-wearables-fda-pathway/808793/"
    title: "MedTech Dive (5 Jan 2026). Ōura's Ricky Bloomfield proposes new regulatory pathway for wearable health features"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/study/NCT07267871"
    title: "ClinicalTrials.gov NCT07267871. Oura Blood Pressure Profile Study (sponsor Ouraring Inc.)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=applicant:%22Oura%22"
    title: "openFDA device 510(k) database, query applicant = Oura (no matching record returned, 10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36016077/"
    title: "Miller DJ et al. (2022). A validation of six wearable devices for estimating sleep, heart rate and heart rate variability in healthy adults. Sensors 22:6317"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35040799/"
    title: "Cao R et al. (2022). Accuracy assessment of Oura Ring nocturnal heart rate and HRV in comparison with electrocardiography. J Med Internet Res 24:e27487"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32217820/"
    title: "Kinnunen H et al. (2020). Feasible assessment of recovery and cardiovascular health: accuracy of nocturnal HR and HRV assessed via ring PPG in comparison to medical grade ECG. Physiol Meas"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34201861/"
    title: "Altini M, Kinnunen H (2021). The promise of sleep: a multi-sensor approach for accurate sleep stage detection using the Oura Ring. Sensors 21:4302"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35422659/"
    title: "Alzueta E et al. (2022). Tracking sleep, temperature, heart rate, and daily symptoms across the menstrual cycle with the Oura Ring in healthy women. Int J Womens Health 14:491-503"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35767600/"
    title: "Grandner MA et al. (2023). Performance of a multisensor smart ring to evaluate sleep (includes Oura Ring V2 as a comparator). Sleep 46:zsac152"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 10
---

Oura 生产一款戴在手指上的智能戒指，记录脉搏（光电容积描记）、皮肤温度和活动量，并转化为睡眠、准备度和恢复分数。本页按[公司索引](/zh-cn/companies/)的要求，把独立记录显示的内容与公司自述分开。

## 监管记录

| 项目 | 状态 | 来源 |
| --- | --- | --- |
| FDA 510(k) / De Novo 批准 | 未发现。2026 年 12 月 10 日在 openFDA 510(k) 数据库按申请人 "Oura" 查询，没有匹配记录 | openFDA 查询 |
| 当前功能的上市依据 | 一般健康用途。MedTech Dive 报道现有功能均属 FDA 的健康豁免，Oura 的招股书提醒未来功能可能按医疗器械监管 | MedTech Dive，2026-09-08 |
| Blood Pressure Signals（血压信号） | 健康类功能，提示夜间模式，不显示收缩压或舒张压数值 | MedTech Dive，2026-05-28 |
| Blood Pressure Profile（血压档案） | 另一项高血压风险功能，处于美国研究中（NCT07267871，382,200 名参与者，2026-08-12 完成）。主要结局是相对于受试者自报高血压的敏感性。Oura 表示计划提交 FDA | ClinicalTrials.gov；MedTech Dive，2026-01-05 |

数据库查不到并不证明没有提交，2026 年 12 月 10 日之后的批准也不会出现在这里。MedTech Dive 报道，FDA 在 2026 年 1 月的指南中改变了对血压类产品的立场；[WHOOP](/zh-cn/companies/whoop/) 的结案函引用了同一份一般健康用途指南更新。

## 验证证据

| 研究 | 设计 | 结果 |
| --- | --- | --- |
| Miller 2022 | 53 名成人，实验室一夜，六种设备（含 Oura 第 2 代），以多导睡眠图和心电图为参照 | 睡眠/清醒一致率 89%（kappa 0.51）；具体睡眠分期一致率 61%（kappa 0.43）。作者认为六种设备的分期都需改进 |
| Cao 2022 | 35 名健康成人，居家多夜，对照胸带心电图 | 夜间心率和 RMSSD 的平均偏差较小；误差随参数和时间窗口而变 |
| Kinnunen 2020 | 49 名成人，夜均值对照心电图 | 夜均心率 r2 0.996、HRV r2 0.980，平均偏差 -0.63 次/分和 -1.2 毫秒；五分钟片段一致性较低 |
| Altini 2021 | 106 人 440 夜，对照多导睡眠图，机器学习模型 | 加入自主神经和昼夜节律特征后四分期准确率 79%，仅用活动量为 57%。在单一数据集内交叉验证 |
| Alzueta 2022 | 26 名健康女性，一个周期 | 睡眠时皮肤温度和心率呈双相周期模式；睡眠分期不随周期阶段变化 |

请结合[睡眠追踪](/zh-cn/quantified-self/sleep-tracking/)和 [HRV](/zh-cn/quantified-self/hrv/)阅读。健康成人的静息心率和 HRV 与心电图吻合良好，睡眠分期则只是中等。这些研究都没有证明根据评分采取行动能改善健康结局。

## 争议与提醒

- **健康标签与健康用途。** 健康趋势与医疗筛查的界线，正是 FDA 对 [WHOOP 血压功能](/zh-cn/companies/whoop/)划定的那条。Oura 自己的首席医疗官主张为筛查类功能设立中间监管层级，这只是提议，不是现成路径。
- **未找到高血压功能的同行评议验证。** 为本页在 2026 年 12 月 10 日做的 PubMed 检索没有返回验证 Oura 血压或高血压算法的论文，因此这里不给出准确率数字。
- **谁出资、谁撰写验证研究。** Altini 2021 中一位作者受雇于 Oura Health，另一位是其顾问。Miller 2022 披露作者所在实验室获得竞争对手 WHOOP 的支持，同时称 WHOOP 未参与研究。Cao 2022 声明无利益冲突。请阅读每篇的披露。
- **健康数据。** 戒指持续收集体温、心脏和睡眠数据，见[可穿戴健康数据隐私](/zh-cn/quantified-self/wearable-health-data-privacy/)。
- **肤色与运动。** 基于脉搏的传感器有已知误差来源，见[脉搏血氧](/zh-cn/quantified-self/pulse-oximetry/)和[无袖带血压](/zh-cn/quantified-self/cuffless-blood-pressure/)。

## 开放问题

- 高血压风险功能能否获批，依据是什么？
- 戒指给出的准备度分数，能否预测超出睡眠时长和静息心率已有信息之外的东西？
- 睡眠期间体温变化用于[经期追踪](/zh-cn/quantified-self/cycle-tracking/)时，在健康志愿者之外效果如何？见 [Natural Cycles](/zh-cn/companies/natural-cycles/)。

## 局限

本页不给价格、购买建议或个人使用方案，也不是医疗建议。关于融资、合作和 IPO 的事实仅限于所引报道。
