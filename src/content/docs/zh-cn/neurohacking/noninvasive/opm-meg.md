---
title: "OPM-MEG（可穿戴脑磁图）"
titleZh: "OPM-MEG（可穿戴脑磁图）"
description: "量子磁力计让脑磁图可以像头盔一样佩戴：从 SQUID 到诺丁汉研究、首批癫痫数据，以及仍然限制它的因素。本页不是医疗建议。"
entityType: "topic"
domain: "neurohacking"
aliases:
  - "OPM-MEG"
  - "optically pumped magnetometer"
  - "wearable MEG"
  - "on-scalp MEG"
  - "magnetoencephalography"
evidenceLevel: "B"
layer: "observe"
goals:
  - "restore"
maturity: "research"
invasiveness: "noninvasive"
regulatoryStatus: "MEG 系统在 FDA 属 II 类（21 CFR 882.1400，代码 OLY）。核查时 OLY 的 510(k) 记录中未能识别出基于 OPM 的系统。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/5663803/"
    title: "Cohen D (1968). Magnetoencephalography: evidence of magnetic fields produced by alpha-rhythm currents. Science 161(3843):784-6 doi:10.1126/science.161.3843.784"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/5009769/"
    title: "Cohen D (1972). Magnetoencephalography: detection of the brain's electrical activity with a superconducting magnetometer. Science 175(4022):664-6 doi:10.1126/science.175.4022.664"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28131890/"
    title: "Boto E et al. (2017). A new generation of magnetoencephalography: Room temperature measurements using optically-pumped magnetometers. Neuroimage 149:404-414 doi:10.1016/j.neuroimage.2017.01.034"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29562238/"
    title: "Boto E et al. (2018). Moving magnetoencephalography towards real-world applications with a wearable system. Nature 555(7698):657-661 doi:10.1038/nature26147"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31690797/"
    title: "Hill RM et al. (2019). A tool for functional brain imaging with lifespan compliance. Nat Commun 10(1):4785 doi:10.1038/s41467-019-12486-x"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35503013/"
    title: "Feys O et al. (2022). On-Scalp Optically Pumped Magnetometers versus Cryogenic Magnetoencephalography for Diagnostic Evaluation of Epilepsy in School-aged Children. Radiology 304(2):429-434 doi:10.1148/radiol.212453"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35779970/"
    title: "Brookes MJ et al. (2022). Magnetoencephalography with optically pumped magnetometers (OPM-MEG): the next generation of functional neuroimaging. Trends Neurosci 45(8):621-634 doi:10.1016/j.tins.2022.05.008"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39502465/"
    title: "Schofield H et al. (2024). A novel, robust, and portable platform for magnetoencephalography using optically-pumped magnetometers. Imaging Neurosci (Camb) 2:1-22 doi:10.1162/imag_a_00283"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38311614/"
    title: "Mellor S et al. (2024). Combining OPM and lesion mapping data for epilepsy surgery planning: a simulation study. Sci Rep 14(1):2882 doi:10.1038/s41598-024-51857-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40780572/"
    title: "Wang R et al. (2025). Noise and artifact suppression in SQUID and wearable OPM-MEG: A systematic review of background, physiological, and Technical interference. Neuroimage 318:121403 doi:10.1016/j.neuroimage.2025.121403"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://api.fda.gov/device/510k.json?search=product_code:OLY&limit=50"
    title: "openFDA 510(k) records for product code OLY (Magnetoencephalograph, Class 2, 21 CFR 882.1400)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:OLY"
    title: "openFDA classification: Magnetoencephalograph (OLY), Class 2, 21 CFR 882.1400"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---
脑磁图（MEG）测量神经元电活动产生的微弱磁场。传统 MEG 使用液氦冷却的超导传感器（SQUID），装在固定的统一尺寸头盔中，头部必须保持不动。光泵磁力计（OPM）是一种量子传感器，不需要低温，可以直接贴在头皮上。OPM-MEG 让脑磁图可以像头盔一样佩戴，儿童和成人都能在活动中使用。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 测量什么？ | 神经元电流产生的磁场，时间分辨率达毫秒级。 | |
| 为什么用 OPM？ | 无需低温；传感器贴近头皮，信号更大；阵列可适配任何头型。 | B（实验室研究） |
| 能活动吗？ | 能；2018 年 *Nature* 系统在点头、喝水和玩球时完成记录。 | B |
| 临床用途 | 小型癫痫研究；一项五名儿童的研究发现癫痫信号比低温 MEG 更大。 | B（小样本） |
| 现状 | 研究技术；传统 MEG 在 FDA 属 II 类。 | |

## 历史

| 年份 | 里程碑 |
| --- | --- |
| 1968 | Cohen 在屏蔽室中借助信号平均，测到头皮外由 α 节律电流产生的磁场。 |
| 1972 | Cohen 在重度屏蔽室中用超导磁力计直接记录 MEG，无需平均。 |
| 2017 | Boto 等用单个 OPM 加 3D 打印头模：信号约为同等 SQUID 测量的四倍。 |
| 2018 | Boto 等（*Nature*）描述了带背景磁场抵消的可穿戴 OPM-MEG，可在自然活动中记录。 |
| 2019 | Hill 等展示了"全生命周期适用"的系统，数据覆盖幼儿到成人。 |
| 2022 | Feys 等在癫痫儿童中比较 OPM 与低温 MEG。Brookes 等发表综述，称 OPM-MEG 为"下一代"功能神经成像。 |
| 2024 | Schofield 等报告了一个动态范围更大的便携 OPM-MEG 平台，并在两个实验室之间搬运使用。 |

## 工作原理

OPM 利用激光和一团原子蒸气，原子自旋会对磁场作出响应。它需要极低的磁场背景，因此 OPM-MEG 仍在磁屏蔽室中运行，并常配合主动磁场抵消（Boto 2018）。传感器贴在头皮上而不是隔着低温间隙，所以传感器处的脑信号更强（Boto 2017）。代价是对环境干扰和运动更敏感，大量方法学研究致力于抑制这些干扰（Wang 2025 综述）。

## 人体证据

| 研究 | 参与者 | 结果 |
| --- | --- | --- |
| Boto 2017，*NeuroImage* | 健康成人，单传感器 | 13 次顺序测量后，源空间信噪比与 271 通道 SQUID 系统相当。 |
| Boto 2018，*Nature* | 健康成人 | 在大幅头部运动中获得毫秒级记录，与最先进 MEG 相当。 |
| Hill 2019，*Nat Commun* | 幼儿、儿童、青少年、成人 | 各年龄段均获得高保真数据，并支持自然学习范式。 |
| Feys 2022，*Radiology* | 5 名局灶性癫痫儿童 | 五人均检出癫痫放电；波幅为低温 MEG 的 2.3 至 4.6 倍；定位相近。 |
| Schofield 2024，*Imaging Neurosci* | 健康成人 | 新的便携系统与成熟 OPM-MEG 结果一致（个体时间相关性 >0.7，群体 >0.9）；可在坐起到站立时及同步 EEG 下工作。 |

## 监管

在美国，脑磁图仪是 21 CFR 882.1400 下的 II 类器械（产品代码 OLY）。OLY 下共有六条 510(k) 记录，时间从 1986 年到 2020 年；核查时无法从设备名称识别出任何基于 OPM 的系统。EEG 或 MEG 的源定位软件另有 II 类代码（OLX）。

## 产业概况

- 大量奠基性工作来自诺丁汉大学团队（Boto、Hill、Brookes）。
- FDA 510(k) 记录中可见现有 MEG 厂商，但本页未核实商业 OPM-MEG 产品及其监管状态。

## 争议与风险

- **临床样本小。** 癫痫对比研究只有五名儿童，其中一人的头部运动造成了运动伪迹（Feys 2022）。
- **仍需屏蔽。** "可穿戴"不等于"随处可用"：系统仍依赖屏蔽室和磁场控制。
- **覆盖范围和通道数。** Feys 2022 指出传感器数量和头皮覆盖有限。
- **手术规划仍停留在仿真。** Mellor 2024 用仿真数据而非患者研究 OPM 在癫痫手术规划中的作用。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| OPM-MEG 能在自然活动中记录脑活动 | B | 人体实验室研究 |
| OPM-MEG 适用于全生命周期，包括幼儿 | B | Hill 2019 |
| OPM-MEG 检出癫痫放电不逊于低温 MEG | B（小样本） | Feys 2022，五名儿童 |

等级依据本站的[证据等级](/zh-cn/overview/evidence-and-safety/)。

## 未解问题

- 全头 OPM 系统能否在更大队列的常规临床癫痫工作中达到 SQUID MEG 的水平？
- 屏蔽能否做得足够轻便、便宜，适合普通医院？
- 对无法保持静止的儿童和患者，应如何处理运动和干扰？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。本页介绍的是一种测量技术，不提供诊断建议。

## 另见

- [非侵入式神经技术](/zh-cn/neurohacking/noninvasive/)
- [EEG 范式](/zh-cn/neurohacking/noninvasive/eeg-paradigms/)
- [fNIRS 与 Kernel](/zh-cn/neurohacking/noninvasive/fnirs-kernel/)
- [医疗免责声明](/zh-cn/disclaimer/)
