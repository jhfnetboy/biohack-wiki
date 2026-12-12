---
title: "脑电、软件与机械臂"
titleZh: "脑电、软件与机械臂"
description: "脑信号、解码软件与机械臂如何组合，基于四项同行评审研究比较植入式阵列与头皮脑电。"
entityType: "topic"
domain: "cross-cutting"
domains:
  - "cross-cutting"
evidenceLevel: "unrated"
layer: "augment"
goals:
  - restore
maturity: "research"
lastReviewed: "2026-12-12"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/22596161/"
    title: "Hochberg LR et al. (2012). Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. Nature 485(7398):372-5 doi:10.1038/nature11076"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23253623/"
    title: "Collinger JL et al. (2013). High-performance neuroprosthetic control by an individual with tetraplegia. Lancet 381(9866):557-64 doi:10.1016/S0140-6736(12)61816-9"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31656937/"
    title: "Edelman BJ et al. (2019). Noninvasive neuroimaging enhances continuous neural tracking for robotic device control. Sci Robot 4(31) doi:10.1126/scirobotics.aaw6844"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40966144/"
    title: "Forenzo D, Zhang Y, Wittenberg GF, He B (2025). Continuous Reaching and Grasping With a BCI Controlled Robotic Arm in Healthy and Stroke-Affected Individuals. IEEE Trans Neural Syst Rehabil Eng 33:3888-3899 doi:10.1109/TNSRE.2025.3611821"
    accessed: "2026-12-12"
    type: "secondary"
sidebar:
  order: 7
---

读取神经系统信号、用软件解码并驱动辅助机械臂的系统，既可归入[神经黑客](/zh-cn/neurohacking/)，也可归入[仿生增强](/zh-cn/bionic/)。当目的是替代失去的运动功能时，用途标签是"恢复"。本页用四项同行评审研究比较植入式和头皮脑电两种方案。

![信号链示意图](/diagrams/bci-signal-chain.svg)

此图为原创，不是某家公司的硬件，也不是接线指南。

## 信号链

1. **传感器。** 电极记录脑活动，可以是植入运动皮层的阵列，也可以是头皮上的脑电电极。
2. **解码器。** 软件（越来越多地采用机器学习）把记录到的活动转换为运动指令。
3. **执行器。** 机械臂或假肢执行指令，用户观察并纠正。

## 研究结果

| 研究 | 信号 | 参与者 | 结果 |
| --- | --- | --- | --- |
| Hochberg 2012 | 运动皮层内一个 96 通道微电极阵列 | 2 名长期四肢瘫痪者 | 用机械臂完成三维伸手和抓握；一名参与者用瓶子喝到了咖啡。动作比健全人慢且不够精确。 |
| Collinger 2013 | 两个 96 通道皮层内阵列 | 1 名 52 岁四肢瘫痪者 | 训练 13 周后可常规进行七自由度假肢控制；伸手任务平均成功率 91.6%，机会水平中位数为 6.2%。 |
| Edelman 2019 | 头皮脑电加源成像 | 健康志愿者 | 连续追踪任务和脑电源成像提高了 BCI 学习效果；该框架从虚拟光标过渡到实时控制机械臂。 |
| Forenzo 2025 | 头皮脑电、运动想象、深度学习解码器 | 健康人和中风幸存者 | 在二维运动之外增加"点击"信号后，用户在 5 分钟内平均最多抓取、移动并放置 7 个杯子。 |

## 植入式与头皮脑电

- 在这些研究中，植入阵列提供了最高维度的控制，但需要神经外科手术。Edelman 2019 指出，所需的医疗和手术专业能力使此类系统只限于少数临床病例。
- 头皮脑电无需手术，但 Forenzo 2025 称其信噪比和空间分辨率低，限制了可解码的内容。
- 两种情况下，"AI"都位于解码器中。更好的解码器能增加自由度，但不会改变传感器本身的局限。

## 现状

这些都是小型研究中的研究系统，四篇论文均未描述已获准上市的消费产品。植入式 BCI 在本维基中的标签见[成熟度矩阵](/zh-cn/overview/maturity/)。

## 本页未说明

器械价格和具体商用机械臂名称。项目笔记中提到的新闻照片不予转载。

本页不提供剂量、滴定方案、注射或植入技术、制备步骤或购买渠道。

## 相关页面

- [脑机接口](/zh-cn/neurohacking/bci/)
- [Utah 阵列](/zh-cn/neurohacking/bci/utah-array/)
- [脑电范式](/zh-cn/neurohacking/noninvasive/eeg-paradigms/)
- [肌电模式识别](/zh-cn/bionic/emg-pattern-recognition/)
