---
title: "Synchron Stentrode"
titleZh: "Synchron Stentrode"
description: "Stentrode 是一种经血管放置在运动皮层上方静脉内的电极阵列：它与开颅植入物的区别、SWITCH 和首次人体研究，以及 2026 年的试验暂停。本页不是医疗建议。"
entityType: "device"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "B"
layer: "augment"
goals:
  - restore
maturity: "early-clinical"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/26854476/"
    title: "Oxley TJ et al. (2016). Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity. Nat Biotechnol 34(3):320-7 doi:10.1038/nbt.3428"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33115813/"
    title: "Oxley TJ et al. (2021). Motor neuroprosthesis implanted with neurointerventional surgery improves capacity for activities of daily living tasks in severe paralysis: first in-human experience. J Neurointerv Surg 13(2):102-108 doi:10.1136/neurintsurg-2020-016862"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36622685/"
    title: "Mitchell P et al. (2023). Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) Study. JAMA Neurol 80(3):270-278 doi:10.1001/jamaneurol.2022.4847"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT05035823"
    title: "ClinicalTrials.gov NCT05035823: Synchron COMMAND early feasibility study (6 enrolled, start 27 Apr 2022; active, not recruiting when checked)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT07543367"
    title: "ClinicalTrials.gov NCT07543367: Synchron INTENT early feasibility study (start 7 May 2026; estimated 10 participants)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT07533903"
    title: "ClinicalTrials.gov NCT07533903: Synchron FOCUS (Australia) study (start 22 May 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT07446114"
    title: "ClinicalTrials.gov NCT07446114: Synchron FOCUS (Canada) study, terminated for insufficient recruitment (1 enrolled)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.medtechdive.com/news/synchrons-brain-computer-interface-safety-trial/728494/"
    title: "MedTech Dive (1 Oct 2024). Synchron's brain-computer interface tech meets safety goal (COMMAND 12-month results)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.wired.com/story/synchron-pauses-trials-of-its-brain-implant-due-to-performance-issues/"
    title: "WIRED (12 Nov 2026). Synchron pauses trials of its brain implant due to performance issues"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.bioworld.com/articles/735693-bcis-advance-stop-crawl-toward-commercialization"
    title: "BioWorld (2 Dec 2026). BCIs advance, stop, crawl toward commercialization"
    accessed: "2026-12-10"
    type: "secondary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 3
invasiveness: "minimally"
modality: "endovascular"
manufacturer: "Synchron"
regulatoryStatus: "研究性质。未发现上市批准；用于早期可行性研究。"
---
Stentrode 是一种安装在支架上、经血管输送的脑机接口（BCI）电极阵列，它位于运动皮层旁的静脉内，而不是在脑组织上或脑组织内。它由 Synchron 开发。本页介绍该设备及其证据；公司情况见 [Synchron 公司页](/zh-cn/companies/synchron/)。本页不给操作细节，也不是医疗建议。

## 一览

| 项目 | 来源所述 |
| --- | --- |
| 方式 | 血管内：记录电极位于邻近初级运动皮层的上矢状窦内，经导管输送。 |
| 不同之处 | 避免为放置穿透性或表面电极而开颅（Mitchell 2023）。 |
| 人体数据 | 2 名参与者的首次人体报告（Oxley 2021）和 4 名患者分析的 SWITCH 研究（Mitchell 2023）。 |
| 2026 年 | 第二代试验入组暂停（WIRED，2026 年 11 月 12 日）。 |
| 证据等级 | B（小型人体研究） |

## 工作原理概述

阵列透过静脉壁记录运动皮层的电信号。使用者通过尝试运动来产生信号模式，软件把这些模式映射为鼠标点击等指令。在已发表的研究中，光标导航使用眼动仪，而脑信号提供点击类指令（Oxley 2021）。

## 人体研究

| 研究 | 参与者 | 结果 |
| --- | --- | --- |
| Oxley 2016，*Nat Biotechnol* | 自由活动的绵羊（临床前） | 位于皮层静脉内的支架电极阵列记录长达 190 天；信号与硬膜外阵列相当；静脉保持通畅。 |
| Oxley 2021，*J NeuroIntervent Surg* | 2 名 ALS 伴上肢瘫痪参与者 | 参与者 1 从第 86 天、参与者 2 从第 71 天开始无人监督的居家使用；打字任务点击准确率平均 92.63% 和 93.18%；每分钟 13.81 和 20.10 个正确字符；展示了发短信、网上购物和银行业务。 |
| SWITCH，Mitchell 2023，*JAMA Neurol* | 入组 5 人，分析 4 人（4 名 ALS，1 名原发性侧索硬化） | 12 个月随访无严重不良事件，无血管闭塞或设备移位；平均信号带宽 233 Hz，稳定；每位患者都能控制电脑。 |
| COMMAND，NCT05035823 | 6 名参与者，美国 | 据 MedTech Dive（2024 年 10 月），主要安全终点达到；公司报告。 |

## 试验与 2026 年的暂停

- 已注册的第二代研究：INTENT（NCT07543367，2026 年 5 月 7 日开始，预计 10 名参与者）和澳大利亚的 FOCUS（NCT07533903，2026 年 5 月 22 日开始）。加拿大的 FOCUS 研究（NCT07446114）因招募不足而终止，仅入组 1 名参与者。
- WIRED 于 2026 年 11 月 12 日报道，Synchron 因把信号从 Stentrode 传到植入式电子器件的导线上出现性能问题，自愿暂停第二代试验的入组；公司称未发现安全问题。BioWorld（2026 年 12 月 2 日）也报道了这次暂停。

## 争议与风险

- **信号质量与可及性。** 透过静脉壁记录的信号分辨率低于皮层内电极；换来的是避免开颅手术。
- **样本小。** 同行评审的人体数据只涉及少数人。
- **硬件可靠性。** 2026 年的暂停涉及导线。
- **利益冲突。** 首次人体报告的作者声明持有 Synchron 的股票期权。

## 开放问题

- 该设备能否支持更快的沟通，包括语音？
- 信号在多年内能保持多稳定？
- 导线问题能否解决，使第二代试验得以恢复并进入关键试验？

## 本页未核实

所引论文之外的设备规格、2026 年试验的结果，以及美国和澳大利亚以外的监管状态。

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。本页不给刺激参数。

## 另见

- [Synchron（公司）](/zh-cn/companies/synchron/)
- [脑机接口](/zh-cn/neurohacking/bci/)
- [皮层脑电（ECoG）](/zh-cn/neurohacking/bci/ecog/)
- [Neuralink N1](/zh-cn/neurohacking/bci/neuralink-n1/)
- [医疗免责声明](/zh-cn/disclaimer/)
