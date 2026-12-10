---
title: "用于行走的脑脊接口（Lorach 2023）"
titleZh: "用于行走的脑脊接口（Lorach 2023）"
description: "完全植入式脑脊接口如何让一名慢性四肢瘫痪男性站立和行走，以及此前灵长类和脊髓刺激研究的结果。仅供教育。"
entityType: "study"
domain: "neurohacking"
domains:
  - "neurohacking"
  - "cyborg"
  - "bionic"
aliases:
  - "brain-spine interface"
  - "BSI"
  - "digital bridge"
evidenceLevel: "B"
layer: "augment"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "研究性；已登记为早期可行性研究（NCT04632290）。"
pmid: "37225984"
doi: "10.1038/s41586-023-06094-5"
design: "Single-participant clinical-trial case report"
species: "Human"
sampleSize: "1"
nctId: "NCT04632290"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/37225984/"
    title: "Lorach H et al. (2023). Walking naturally after spinal cord injury using a brain-spine interface. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27830790/"
    title: "Capogrosso M et al. (2016). A brain-spine interface alleviating gait deficits after spinal cord injury in primates. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30382197/"
    title: "Wagner FB et al. (2018). Targeted neurotechnology restores walking in humans with spinal cord injury. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35132264/"
    title: "Rowald A et al. (2022). Activity-dependent spinal cord neuromodulation rapidly restores trunk and leg motor functions after complete paralysis. Nat Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30247091/"
    title: "Angeli CA et al. (2018). Recovery of Over-Ground Walking after Chronic Motor Complete Spinal Cord Injury. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21601270/"
    title: "Harkema S et al. (2011). Effect of epidural stimulation of the lumbosacral spinal cord on voluntary movement, standing, and assisted stepping after motor complete paraplegia: a case study. Lancet"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT04632290"
    title: "ClinicalTrials.gov NCT04632290: Brain-controlled Spinal Cord Stimulation in Patients With Spinal Cord Injury"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT02936453"
    title: "ClinicalTrials.gov NCT02936453: STIMO, epidural electrical stimulation with robot-assisted rehabilitation"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT02339233"
    title: "ClinicalTrials.gov NCT02339233: Epi Stim to Facilitate Standing and Stepping"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 12
---

脊髓损伤切断了大脑与产生行走的脊髓回路之间的联系。Lorach 等（2023）报告了一座“数字桥梁”：植入的脑记录电极所解码的信号，决定腰段脊髓硬膜外刺激的时机。本页总结该论文及其所基于的工作，不是任何操作指南。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 造了什么？ | 完全植入式系统，把皮层信号与硬膜外脊髓刺激的模拟调制连接起来 | B |
| 谁接受了？ | 一名慢性四肢瘫痪者（单一参与者报告） | B |
| 有什么变化？ | 开启接口时他能站立、行走、爬楼梯并通过复杂地形；校准几分钟即可，一年内可靠性稳定 | B |
| 恢复是否持续？ | 关闭接口后他仍能拄拐在地面行走 | B |
| 它是治疗吗？ | 不是。它是处于早期可行性研究中的研究性器械，计划入组 3 人 | 注册库 |

## 背景

脊髓硬膜外电刺激（EES）此前已帮助部分重度损伤者：

- **Harkema 2011。** 一名运动完全性截瘫男性仅靠平衡辅助即可完全负重站立 4.25 分钟，植入 7 个月后恢复了部分腿部运动的自主控制，但仅限刺激期间（[Harkema 2011](https://pubmed.ncbi.nlm.nih.gov/21601270/)）。
- **Capogrosso 2016。** 在单侧皮质脊髓束损伤的恒河猴中，无线脑脊接口最早在损伤后六天、无需事先训练即恢复了瘫痪腿的负重行走（[Capogrosso 2016](https://pubmed.ncbi.nlm.nih.gov/27830790/)）。
- **Wagner 2018。** 与意图运动同步的时空刺激在受伤四年以上的人中，一周内重新建立了对瘫痪肌肉的控制；数月后，参与者无刺激时也恢复了对此前瘫痪肌肉的自主控制（[Wagner 2018](https://pubmed.ncbi.nlm.nih.gov/30382197/)）。
- **Angeli 2018。** 四名运动完全性损伤患者中，两人分别在 85 周 278 次、15 周 81 次训练后实现地面行走；四人均实现独立站立和躯干稳定。一人训练期间髋部骨折（[Angeli 2018](https://pubmed.ncbi.nlm.nih.gov/30247091/)）。
- **Rowald 2022。** 新型桨状电极上的活动特异性程序，使三名完全瘫痪者在一天内即可站立、行走、骑车、游泳并控制躯干，来自 STIMO 临床试验（NCT02936453）（[Rowald 2022](https://pubmed.ncbi.nlm.nih.gov/35132264/)）。

## Lorach 2023 的设计

系统结合了完全植入的记录与刺激组件。皮层信号解码运动意图，再由解码器选择与行走相关的脊髓区域刺激。参与者在社区和家中使用。试验编号 NCT04632290（申办方：洛桑联邦理工学院；2021 年 7 月开始；状态：进行中，不再招募；估计入组 3 人；主要结局：安全性指标；ClinicalTrials.gov，2026-12-10 读取）。

## 已发表的结果

论文报告，该接口恢复了大脑与腰段脊髓之间的通信。校准只需几分钟，一年内可靠性保持稳定，包括在家独立使用；参与者报告能自然控制腿部运动，站立、行走、爬楼梯并通过复杂地形。由接口支持的神经康复改善了神经功能恢复，即使关闭接口，他也恢复了拄拐在地面行走的能力（[Lorach 2023](https://pubmed.ncbi.nlm.nih.gov/37225984/)）。

## 局限

- **只有一名参与者。** 结果不能外推，而且注册研究计划只入组 3 人。
- **主观报告。** 摘要写的是“参与者报告”自然控制；效应量需要看全文。
- **与康复混杂。** 关闭设备后的恢复发生在接口支持的神经康复之后，无法区分刺激与训练各自的作用。
- **手术与器械风险。** 硬膜外和皮层植入需要神经外科手术；Angeli 2018 记录了四名患者中有一人训练期间髋部骨折。
- **没有对照组。**

## 后续

注册研究仍在进行（估计主要完成时间 2028 年 3 月）。STIMO 试验（NCT02936453）登记入组 12 人，状态为已完成，未发布结果（2026-12-10 读取）。

## 对生物黑客意味着什么

- 这是针对严重脊髓损伤的恢复性神经技术；这里的证据不适用于健康人。
- 不要把它和经皮或消费级“脊髓刺激”产品混为一谈，这些论文没有测试它们。
- 它展示了解码、刺激和康复如何结合，也就是[闭环](/zh-cn/overview/closed-loop/)页面所说的思路。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 脑脊接口在动物中恢复了行走 | C | Capogrosso 2016，猴 |
| 脊髓刺激加训练改善慢性损伤者的行走 | B | 小型临床系列（Wagner、Angeli、Rowald） |
| 脑控刺激使一人自然行走 | B | Lorach 2023，n = 1 |

## 边界

本页不提供剂量、刺激参数、植入操作或购买信息。

## 另见

- [BrainGate](/zh-cn/studies/braingate/)
- [语音神经假体](/zh-cn/studies/speech-neuroprostheses/)
- [研究库](/zh-cn/studies/)
- [临床试验库](/zh-cn/trials/)
- [赛博格概览](/zh-cn/cyborg/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)
