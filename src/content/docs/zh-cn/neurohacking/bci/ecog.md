---
title: "皮层脑电（ECoG）接口"
titleZh: "皮层脑电（ECoG）接口"
description: "电极贴在大脑表面而不插入脑组织：ECoG 的历史，打字、语音和外骨骼的 BCI 结果，FDA 许可与局限。本页不是医疗建议。"
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
aliases:
  - "ECoG"
  - "electrocorticography"
  - "intracranial EEG"
  - "subdural grid"
  - "epidural ECoG"
  - "micro-ECoG"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "early-clinical"
regulatoryStatus: "硬膜下 ECoG 电极栅和 Precision 的 Layer 7-T 薄膜阵列在美国获 510(k) 许可，用于临时临床记录。长期 ECoG 脑机接口仍属研究性质。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/9874481/"
    title: "Crone NE et al. (1998). Functional mapping of human sensorimotor cortex with electrocorticographic spectral analysis. II. Event-related synchronization in the gamma band. Brain 121 ( Pt 12):2301-15 doi:10.1093/brain/121.12.2301"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15876624/"
    title: "Leuthardt EC et al. (2004). A brain-computer interface using electrocorticographic signals in humans. J Neural Eng 1(2):63-71 doi:10.1088/1741-2560/1/2/001"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22273796/"
    title: "Schalk G et al. (2011). Brain-computer interfaces using electrocorticographic signals. IEEE Rev Biomed Eng 4:140-54 doi:10.1109/RBME.2011.2172408"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27959736/"
    title: "Vansteensel MJ et al. (2016). Fully Implanted Brain-Computer Interface in a Locked-In Patient with ALS. N Engl J Med 375(21):2060-2066 doi:10.1056/NEJMoa1608085"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31019317/"
    title: "Anumanchipalli GK et al. (2019). Speech synthesis from neural decoding of spoken sentences. Nature 568(7753):493-498 doi:10.1038/s41586-019-1119-1"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31587955/"
    title: "Benabid AL et al. (2019). An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. Lancet Neurol 18(12):1112-1122 doi:10.1016/S1474-4422(19)30321-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34260835/"
    title: "Moses DA et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. N Engl J Med 385(3):217-227 doi:10.1056/NEJMoa2027540"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612505/"
    title: "Metzger SL et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. Nature 620(7976):1037-1046 doi:10.1038/s41586-023-06443-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K191346"
    title: "FDA 510(k) K191346: Blackrock NeuroCoG subdural cortical electrodes (strips and grids), decision 14 Feb 2020"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K242618"
    title: "FDA 510(k) K242618: Layer 7-T (Precision Neuroscience), received 3 Sep 2024, decision 30 Mar 2025, 21 CFR 882.1310"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fiercebiotech.com/medtech/fda-clears-precision-neurosciences-minimally-invasive-brain-computer-interface-implant"
    title: "Fierce Biotech (17 Apr 2025). FDA clears Precision Neuroscience's minimally invasive brain-computer interface implant"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/study/NCT02224469"
    title: "ClinicalTrials.gov NCT02224469: First study with a brain implant to help locked-in patients communicate at home (Utrecht NeuroProsthesis)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37225984/"
    title: "Lorach H et al. (2023). Walking naturally after spinal cord injury using a brain-spine interface. Nature 618(7963):126-133 doi:10.1038/s41586-023-06094-5"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---
皮层脑电（ECoG）用放在大脑表面的电极记录电活动，电极放在硬脑膜下（硬膜下）或硬脑膜上（硬膜外）。它介于头皮脑电（EEG）和插入式微电极之间：比 EEG 更靠近神经元，但不把针插进脑组织。癫痫外科几十年来一直用 ECoG 电极栅定位癫痫起源和语言区。本页介绍 ECoG 如何成为脑机接口（BCI）信号、人体研究显示了什么，以及监管情况。本页不描述手术。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 它和 EEG、犹他阵列有什么不同？ | 电极贴在皮层表面。信号比头皮 EEG 强，包含更高频率，但反映的是神经元群体而非单个细胞。 | 综述（Schalk 2011） |
| 关键信号 | "高伽马"活动（约 75–100 赫兹及以上）反映局部皮层激活（Crone 1998）。 | 临床记录 |
| 最好的人体 BCI 结果 | 语音解码中位每分钟 78 词（Metzger 2023）；一名晚期渐冻症患者在家打字（Vansteensel 2016）。 | 单人研究，B |
| 监管状态 | 硬膜下电极栅和一款薄膜阵列（Layer 7-T）获 510(k) 许可用于临时使用。长期 BCI 用途仍属研究。 | FDA 数据库 |

## 历史

- **临床定位。** ECoG 最初是癫痫手术的工具。Crone 等（1998）在 5 名患者身上记录硬膜下 ECoG，发现"高伽马"（75–100 赫兹各频段）活动在动作期间或动作前不久上升，模式与低伽马和阿尔法波不同。高伽马后来成为 BCI 的主要特征。
- **第一个 ECoG 脑机接口。** Leuthardt 等（2004）报告，4 名接受癫痫监测的患者经过 3–24 分钟训练就学会控制一维光标，二选一任务成功率 74%–100%。最高 180 赫兹的 ECoG 信号还包含二维摇杆方向的信息。
- **综述。** Schalk 和 Leuthardt（2011）总结了 ECoG 被视为稳健、长期 BCI 候选方案的原因：它能反映实际和想象动作的细节，又不必刺入脑组织。

## 人体证据

| 研究 | 设计 | 结果 |
| --- | --- | --- |
| Vansteensel 2016，*NEJM* | 1 名晚期 ALS 患者；全植入硬膜下电极加胸部发射器（NCT02224469） | 植入 28 周后能在家独立打字，速度相当于每分钟 2 个字母。它补充、有时取代了患者的眼动仪。 |
| Anumanchipalli 2019，*Nature* | 临时植入电极栅的癫痫患者 | 通过解码发音器官运动，从皮层活动合成可听语音。在封闭词汇测试中，听者能转写出来。 |
| Benabid 2019，*Lancet Neurol* | 1 名 C4–C5 四肢瘫痪男性；两枚各 64 电极的无线硬膜外记录器（WIMAGINE） | 24 个月中，他在家控制虚拟化身（成功率 64.0%），在实验室控制外骨骼（成功率 70.9%），最多 8 个自由度。解码器约 7 周无需重新校准。 |
| Moses 2021，*NEJM* | 1 名脑干卒中后构音丧失男性；高密度硬膜下阵列 | 从 50 词词汇表实时解码句子，中位每分钟 15.2 词，中位词错误率 25.6%。信号在 81 周内保持稳定。 |
| Metzger 2023，*Nature* | 1 名肢体和发声重度瘫痪的临床试验参与者 | 大词汇量文字解码中位每分钟 78 词（词错误率 25%），还能合成语音并驱动会说话的面部化身；解码器训练不到两周。 |

## 监管

- **美国。** 临时硬膜下电极走 510(k) 途径。例如 K191346 涵盖 Blackrock NeuroCoG 硬膜下条状和栅状电极（2020 年 2 月 14 日决定）。Precision Neuroscience 的 Layer 7-T 薄膜阵列获 510(k) K242618，法规 21 CFR 882.1310（2025 年 3 月 30 日决定）。Fierce Biotech 报道，该许可是临时植入、最长 30 天，阵列有 1,024 个电极；公司称已在 37 名患者身上测试，大多是在神经外科手术中短时使用。
- **长期 ECoG 脑机接口**仍属研究性质。乌得勒支居家使用研究（NCT02224469）显示为已完成。
- **欧盟、中国、泰国。** 没有查到长期 ECoG 脑机接口获得上市许可。

## 产业格局

- **Precision Neuroscience**（2021 年成立）研发薄膜表面阵列，见[公司页](/zh-cn/companies/precision-neuroscience/)。Fierce Biotech 报道其 2024 年 12 月完成 1.04 亿美元 C 轮融资。
- **Clinatec / CEA（格勒诺布尔）**研发了 Benabid 2019 使用的 WIMAGINE 硬膜外植入物。Clinatec 研究人员也是全植入脑-脊髓接口研究的共同作者，该接口让一名四肢瘫痪男性重新站立和行走（Lorach 2023；见[脊髓刺激](/zh-cn/bionic/spinal-cord-stimulation-walking/)）。
- 用于癫痫手术的**临床 ECoG** 电极栅和电极条是成熟市场。本页不写市场规模，因为没有打开具名研究机构的数据。

## 争议与风险

- **不是单一技术。** "ECoG"包括临时临床电极栅、长期硬膜外植入物和极高密度的薄膜阵列，一种的结果不能直接套用到另一种。
- **单个参与者。** 上面所有长期 ECoG BCI 结果都只来自各自一名参与者。
- **分辨率取舍。** 表面电极避免刺入组织，但记录的是汇总活动，与单神经元记录相比，可能限制某些解码任务。
- **仍需手术。** 硬膜下和硬膜外放置都需要开颅或在颅骨上开缝，有手术风险。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 高伽马 ECoG 反映局部皮层激活 | B | 癫痫患者的临床记录 |
| ECoG 能驱动 BCI 控制光标和打字 | B | 小型研究（Leuthardt 2004；Vansteensel 2016） |
| ECoG 能把尝试说话解码成文字和语音 | B | 单人研究（Moses 2021；Metzger 2023） |
| 长期 ECoG BCI 能稳定多年 | B，有限 | 81 周（Moses 2021）；24 个月（Benabid 2019） |

等级采用本站的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 开放问题

- 一种 ECoG 阵列（临时网格、慢性硬膜外植入、薄膜阵列）的结果能否用另一种复现？
- 单人慢性 ECoG 结果能否在更大的队列中成立？
- 对于哪些解码任务，表面记录到的汇集活动会限制性能，而单神经元记录不会？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [脑机接口](/zh-cn/neurohacking/bci/)
- [犹他阵列与 BrainGate](/zh-cn/neurohacking/bci/utah-array/)
- [语音解码](/zh-cn/neurohacking/bci/speech-decoding/)
- [Precision Neuroscience](/zh-cn/companies/precision-neuroscience/)
- [脑电控制范式](/zh-cn/neurohacking/noninvasive/eeg-paradigms/)
- [医疗免责声明](/zh-cn/disclaimer/)
