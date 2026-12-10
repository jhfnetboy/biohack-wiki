---
title: "脑电控制范式"
titleZh: "脑电控制范式"
description: "脑电脑机接口范式：运动想象、P300 和稳态视觉诱发电位，自 1973 年以来的历史、信息传输限制和脑机接口文盲问题。本页不是医疗建议。"
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "C"
layer: "observe"
goals:
  - restore
  - enhance
maturity: "research"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/4583653/"
    title: "Vidal JJ (1973). Toward direct brain-computer communication. Annu Rev Biophys Bioeng 2:157-80 doi:10.1146/annurev.bb.02.060173.001105"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/2461285/"
    title: "Farwell LA et al. (1988). Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. Electroencephalogr Clin Neurophysiol 70(6):510-23 doi:10.1016/0013-4694(88)90149-6"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/12048038/"
    title: "Wolpaw JR et al. (2002). Brain-computer interfaces for communication and control. Clin Neurophysiol 113(6):767-91 doi:10.1016/s1388-2457(02)00057-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22811657/"
    title: "Tangermann M et al. (2012). Review of the BCI Competition IV. Front Neurosci 6:55 doi:10.3389/fnins.2012.00055"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25668430/"
    title: "Ahn M, Jun SC (2015). Performance variation in motor imagery brain-computer interface: a brief review. J Neurosci Methods 243:103-110 doi:10.1016/j.jneumeth.2015.01.033"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29601538/"
    title: "Rezeika A et al. (2018). Brain-Computer Interface Spellers: A Review. Brain Sci 8(4):57 doi:10.3390/brainsci8040057"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33916189/"
    title: "Li M et al. (2021). Brain-Computer Interface Speller Based on Steady-State Visual Evoked Potential: A Review Focusing on the Stimulus Paradigm and Performance. Brain Sci 11(4):450 doi:10.3390/brainsci11040450"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37680264/"
    title: "Maslova O et al. (2023). Non-invasive EEG-based BCI spellers from the beginning to today: a mini-review. Front Hum Neurosci 17:1216648 doi:10.3389/fnhum.2023.1216648"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40903968/"
    title: "Yu H et al. (2026). Technical system of electroencephalography-based brain-computer interface: Advances, applications, and challenges. Neural Regen Res 21(9):3885-3907 doi:10.4103/NRR.NRR-D-25-00217"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164869/"
    title: "Vansteensel MJ, Jarosiewicz B (2020). Brain-computer interfaces for communication. Handb Clin Neurol 168:67-85 doi:10.1016/B978-0-444-63934-9.00007-X"
    accessed: "2026-12-10"
    type: "primary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 2
---
脑电脑机接口（BCI）把从头皮记录的脑活动模式转化为指令，而无需使用肌肉。三种范式占主导地位：运动想象、P300 反应和稳态视觉诱发电位（SSVEP）。本页解释每种范式是什么、该领域如何发展，以及为什么不同人之间的性能差异如此之大。本页不给电极布局或训练方案，也不是医疗建议。

## 一览

| 项目 | 来源所述 |
| --- | --- |
| 运动想象 | 使用者想象移动肢体；解码感觉运动节律的变化。 |
| P300 | 在罕见的、被注意的刺激后约 300 毫秒出现的正向脑反应；自 1988 年起用于拼写器。 |
| SSVEP | 与闪烁视觉刺激频率一致的脑反应；用于高速拼写器。 |
| 速度 | 2002 年的一篇综述给出当时脑机接口的最大信息传输率为每分钟 10 至 25 比特。 |
| 证据等级 | C（实验室研究；临床转化有限） |

## 历史

- **1973 年。** Vidal 发表《走向直接的脑机通信》，是利用脑信号与计算机通信的早期提议。
- **1988 年。** Farwell 与 Donchin 描述了一种使用 P300 的拼写器：字符矩阵的行和列闪烁，包含所选字符的闪烁会诱发 P300。正常志愿者的通信速度约为每分钟 2.3 个字符。
- **2002 年。** Wolpaw 等人综述了基于慢皮层电位、P300、mu 和 beta 节律以及植入电极的脑机接口，并指出使用者和系统必须相互适应。
- **2012 年。** 第四届脑机接口竞赛提供了运动想象和 ECoG 记录的手指运动等任务的开放数据集。

## 三种范式

| 范式 | 信号 | 优势 | 局限 |
| --- | --- | --- | --- |
| 运动想象 | 想象运动时感觉运动节律的变化 | 不需要外部刺激 | 需要数周的使用者训练；使用者之间差异大（Yu 2026；Ahn 2015） |
| P300 | 对闪烁矩阵中被注意的罕见刺激的反应 | 训练少 | 闪烁刺激可引起视觉和认知疲劳（Yu 2026） |
| SSVEP | 对注视目标闪烁频率的反应 | 信息传输率和信噪比高 | 需要注视控制并使用闪烁刺激；视觉疲劳（Li 2021） |

脑机接口拼写器的综述按这些范式对系统进行分类，并指出混合拼写器将它们结合起来以提高准确度并缩短训练时间（Rezeika 2018；Maslova 2023）。它们还提醒，由于每个拼写器都有自己的变量和条件，比较拼写器很困难（Rezeika 2018）。

## 争议与风险

- **"脑机接口文盲"。** 一些使用者无法用运动想象脑机接口实现可靠控制。一篇综述把低性能归因于运动想象相关脑网络发育不足，并指出心理和生理状态会影响同一个人的表现（Ahn 2015）。
- **实验室与家庭。** 大多数结果来自受控的实验室环境；长时间保持稳定的信号质量仍是挑战（Yu 2026）。
- **疲劳。** 闪烁和闪光刺激会引起视觉和认知疲劳。
- **临床转化。** 关于沟通脑机接口的综述强调了研究与闭锁综合征患者可用系统之间的差距（Vansteensel 2020）。

## 开放问题

- 能否通过调整范式来减少无法控制脑机接口的使用者比例？
- 如何缩短或取消跨会话、跨使用者的校准？
- 在日常生活中，哪种范式适合哪类使用者？

## 本页未核实

目前的商用脑电脑机接口产品、具体系统的准确率数据，以及监管状态。

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [消费级脑电设备](/zh-cn/neurohacking/noninvasive/consumer-eeg/)
- [非侵入式神经技术](/zh-cn/neurohacking/noninvasive/)
- [脑机接口](/zh-cn/neurohacking/bci/)
- [医疗免责声明](/zh-cn/disclaimer/)
