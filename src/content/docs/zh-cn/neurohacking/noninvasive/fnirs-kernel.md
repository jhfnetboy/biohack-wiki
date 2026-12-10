---
title: "fNIRS 与 Kernel"
titleZh: "fNIRS 与 Kernel"
description: "功能性近红外光谱（fNIRS）用光测量皮层血氧变化；Kernel 的时域 Flow 头戴设备、其研究用途状态，以及 fNIRS 脑机接口能做什么。本页不是医疗建议。"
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
  - url: "https://pubmed.ncbi.nlm.nih.gov/35043610/"
    title: "Ban HY et al. (2022). Kernel Flow: a high channel count scalable time-domain functional near-infrared spectroscopy system. J Biomed Opt 27(7):074710 doi:10.1117/1.JBO.27.7.074710"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25674060/"
    title: "Naseer N, Hong KS (2015). fNIRS-based brain-computer interfaces: a review. Front Hum Neurosci 9:3 doi:10.3389/fnhum.2015.00003"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27429995/"
    title: "Mihara M, Miyai I (2016). Review of functional near-infrared spectroscopy in neurorehabilitation. Neurophotonics 3(3):031414 doi:10.1117/1.NPh.3.3.031414"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164869/"
    title: "Vansteensel MJ, Jarosiewicz B (2020). Brain-computer interfaces for communication. Handb Clin Neurol 168:67-85 doi:10.1016/B978-0-444-63934-9.00007-X"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.kernel.com/products/flow-2"
    title: "Kernel: Flow 2 technical specifications (\"For research use only\")"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40796273/"
    title: "Chu M et al. (2025). Advances in Functional Near-Infrared Spectroscopy: Physical Principles and Expanding Applications in Neuroscience. J Biophotonics 18(11):e202500147 doi:10.1002/jbio.202500147"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33442557/"
    title: "Yücel MA et al. (2021). Best practices for fNIRS publications. Neurophotonics 8(1):012101 doi:10.1117/1.NPh.8.1.012101"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36578778/"
    title: "Kinder KT et al. (2022). Systematic review of fNIRS studies reveals inconsistent chromophore data reporting practices. Neurophotonics 9(4):040601 doi:10.1117/1.NPh.9.4.040601"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37229429/"
    title: "Kwasa J et al. (2023). Demographic reporting and phenotypic exclusion in fNIRS. Front Neurosci 17:1086208 doi:10.3389/fnins.2023.1086208"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40897802/"
    title: "Yücel MA et al. (2025). Quantifying the impact of hair and skin characteristics on fNIRS signal quality for enhanced inclusivity. Nat Hum Behav 9(12):2651-2668 doi:10.1038/s41562-025-02274-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34577313/"
    title: "Uchitel J et al. (2021). Wearable, Integrated EEG-fNIRS Technologies: A Review. Sensors 21(18):6106 doi:10.3390/s21186106"
    accessed: "2026-12-10"
    type: "primary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 4
regulatoryStatus: "Kernel 的 Flow 2 规格页写明\"仅供研究使用\"；在所用的来源中未核实或发现 Kernel 设备的 FDA 许可。"
---
功能性近红外光谱（fNIRS）把近红外光照射到头皮，测量光穿过组织时被吸收或散射的程度。由于含氧和脱氧血红蛋白对光的吸收不同，该信号能追踪外层皮层血氧的变化，而这种变化随局部脑活动升降。Kernel 制造可穿戴的时域 fNIRS 系统。本页解释该方法、Kernel Flow 系统及证据。本页不是购买指南，也不提供价格。

## 一览

| 项目 | 来源所述 |
| --- | --- |
| 原理 | 近红外光测量皮层中含氧和脱氧血红蛋白的变化。 |
| 时域 fNIRS | 发出短光脉冲并测量光子到达时间；被认为是非侵入式光学脑成像设备中的金标准，但传统上昂贵且笨重（Ban 2022）。 |
| Kernel Flow | 一种小型化、模块化的时域 fNIRS 系统，覆盖密集；在仿体测试中性能与台式系统相似（Ban 2022，公司作者）。 |
| 监管状态 | Kernel 的 Flow 2 规格页写明"仅供研究使用"。 |
| 证据等级 | C（设备表征和综述论文） |

## 与脑电的区别

脑电直接测量电活动，具有毫秒级时间分辨率。fNIRS 测量神经活动之后较慢的血流反应，有数秒的延迟。fNIRS 对电噪声不太敏感，并且可用于没有头发的部位，如前额（Naseer 2015）。代价是速度和深度：光只能到达外层皮层。

## Kernel Flow

Kernel 作者 2022 年的论文把 Flow 描述为一种时域 fNIRS 系统，旨在保持研究级性能，同时把组件集成到小型模块化设备中，模块可组装成对整个头部的密集覆盖。它报告在标准化仿体方案和人体神经科学结果中性能与台式系统相似。Kernel 目前的 Flow 2 规格页描述了第二代系统，有 40 个光学模块，并在同一头戴设备上集成脑电，标注"仅供研究使用"。

## 已研究的用途

| 领域 | 综述所述 |
| --- | --- |
| 脑机接口 | fNIRS 脑机接口主要使用运动皮层（运动想象）和前额叶皮层（心理任务）；常用带通滤波去除生理噪声（Naseer 2015）。 |
| 神经康复 | 近红外光谱可监测恢复机制，并用于脑机接口和神经反馈方法（Mihara 2016）。 |
| 闭锁综合征的沟通 | fNIRS 是沟通脑机接口综述中的几种非侵入式信号来源之一（Vansteensel 2020）。 |
| 原理与应用 | 2025 年的一篇综述（Chu）介绍了连续波、频域、时域和漫射光层析 fNIRS，以及其在精神病学、神经病学、教育和多模态成像中的应用。 |

## 争议与风险

- **公司作者的证据。** 主要的 Kernel Flow 论文由公司作者撰写。
- **间接测量。** fNIRS 从血氧变化推断脑活动，这种变化较慢，并受头皮和全身生理的影响。
- **研究用途标注。** "仅供研究使用"的标注意味着该设备不作为诊断或治疗用途销售。
- **深度限制。** 只能到达外层皮层。
- **包容性。** 头发和皮肤特征会影响到达大脑的近红外光量。2023 年的一篇综述发现，fNIRS 论文很少报告人口学和表型细节，并对皮肤较深或头发较长、较卷曲的人群被排除表示担忧（Kwasa 2023）。2025 年一项纳入 115 人的研究量化了头发特性和皮肤色素沉着对信号质量的影响，并提出了元数据和头发处理方面的建议（Yücel 2025）。
- **报告不一致。** 一项对 660 篇 fNIRS 论文的系统综述发现，报告血红蛋白指标的做法有五种，其中仅报告氧合血红蛋白最为常见，并呼吁建立标准做法（Kinder 2022）。功能性近红外光谱学会发布了报告 fNIRS 方法的最佳实践指南和检查清单（Yücel 2021）。

## 开放问题

- 可穿戴时域 fNIRS 能否在实验室之外提供可靠的测量？
- 在日常使用中，fNIRS 与脑电在脑机接口控制方面相比如何？
- 这些设备的大型开放数据集能否支持可推广的脑状态模型？
- 能否让硬件和分析在不同发型和肤色人群中同样有效？
- 多模态可穿戴脑电-fNIRS 系统（Uchitel 2021）能否比单独使用任一信号提高脑机接口性能？

## 本页未核实

Kernel 系统的临床验证研究、美国以外的监管状态，以及与其他成像方法的直接比较。

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [消费级脑电设备](/zh-cn/neurohacking/noninvasive/consumer-eeg/)
- [OPM-MEG](/zh-cn/neurohacking/noninvasive/opm-meg/)
- [非侵入式神经技术](/zh-cn/neurohacking/noninvasive/)
- [医疗免责声明](/zh-cn/disclaimer/)
