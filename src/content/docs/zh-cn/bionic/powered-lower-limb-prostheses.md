---
title: "动力下肢假肢"
titleZh: "动力下肢假肢"
description: "带电机、能提供蹬地动力的踝和膝：MIT 仿生踝、肌电控制的机器人腿、轻量化设计，以及证据和监管现状。本页不是医疗建议。"
entityType: "topic"
domain: "bionic"
domains:
  - "bionic"
aliases:
  - "bionic ankle"
  - "powered ankle-foot prosthesis"
  - "robotic leg"
  - "powered knee"
  - "active prosthesis"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "clinical-partial"
invasiveness: "noninvasive"
deviceClass: "I"
regulatoryStatus: "在美国，外部假肢部件（包括动力部件）按 21 CFR 890.3420 属 I 类，免于 510(k)（openFDA 分类数据库）。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/18002631/"
    title: "Au SK et al. (2007). Powered ankle-foot prosthesis for the improvement of amputee ambulation. Annu Int Conf IEEE Eng Med Biol Soc 2007:3020-6 doi:10.1109/IEMBS.2007.4352965"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21752817/"
    title: "Herr HM et al. (2012). Bionic ankle-foot prosthesis normalizes walking gait for persons with leg amputation. Proc Biol Sci 279(1728):457-64 doi:10.1098/rspb.2011.1194"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23758860/"
    title: "Grabowski AM et al. (2013). Effects of a powered ankle-foot prosthesis on kinetic loading of the unaffected leg during level-ground walking. J Neuroeng Rehabil 10:49 doi:10.1186/1743-0003-10-49"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19898683/"
    title: "Sup F et al. (2008). Design and Control of a Powered Transfemoral Prosthesis. Int J Rob Res 27(2):263-273 doi:10.1177/0278364907084588"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24066744/"
    title: "Hargrove LJ et al. (2013). Robotic leg control with EMG decoding in an amputee with nerve transfers. N Engl J Med 369(13):1237-42 doi:10.1056/NEJMoa1300126"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36417500/"
    title: "Tran M et al. (2022). A lightweight robotic leg prosthesis replicating the biomechanics of the knee, ankle, and toe joint. Sci Robot 7(72):eabo3996 doi:10.1126/scirobotics.abo3996"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38951635/"
    title: "Song H et al. (2024). Continuous neural control of a bionic limb restores biomimetic gait after amputation. Nat Med 30(7):2010-2019 doi:10.1038/s41591-024-02994-9"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28105948/"
    title: "Windrich M et al. (2016). Active lower limb prosthetics: a systematic review of design issues and solutions. Biomed Eng Online 15(Suppl 3):140 doi:10.1186/s12938-016-0284-9"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3420"
    title: "21 CFR 890.3420: External limb prosthetic component (eCFR)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=regulation_number:890.3420&limit=20"
    title: "openFDA classification: external limb prosthetic components under 21 CFR 890.3420 (Class 1, 510(k)-exempt)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 11
---
大多数假腿是被动的：弹簧和阻尼器能储存和释放能量，却不能额外做功。生物踝在蹬地时会做正功，这也是使用被动假脚的人行走更费力、更慢的原因之一。动力假肢在踝、膝或两者上加装电机。本页介绍主要设计和研究。计算机控制但无动力的膝关节见[微处理器膝关节](/zh-cn/bionic/microprocessor-knees/)。本页不提供价格或适配建议。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 动力踝能减少行走耗能吗？ | 小型研究中，代谢消耗比被动假脚低约 7% 至 20%。 | B（小型自身对照研究） |
| 步态 | 一项研究中，七名使用者的代谢消耗、步速和生物力学与未截肢者相当。 | B |
| 关节负荷 | 健侧腿受力降低，可能减少膝骨关节炎风险。 | B |
| 控制 | 一名使用者借再支配肌肉的肌电信号，在平地、楼梯和坡道间顺畅切换。 | B（病例报告） |
| 主要障碍 | 重量、体积和电池续航。 | 系统综述 |

## 历史与设计

- **MIT 动力踝足假肢。** Au 等人（2007）制造了带串联弹性的电动踝，尺寸和重量与人体踝相当。在三名膝下截肢者中，它比两种被动假脚的代谢经济性提高 7% 至 20%，尽管重量约为其两倍。
- **步态研究中的仿生踝。** Herr 等人（2012）比较了七名膝下截肢者使用仿生踝和自己的被动假脚。
- **动力膝踝。** Sup 等人（2008）描述了一款膝、踝关节均带动力的大腿假肢和基于阻抗的控制器，最初是一台有线连接的实验室样机。
- **神经控制。** Hargrove 等人（2013）解码天然支配和手术再支配的大腿肌肉的肌电信号来控制机器人腿，实现平地、楼梯和坡道之间的直观切换。
- **轻量化机器人腿。** Tran 等人（2022，犹他大学）报告了一款能回收能量的膝-踝-趾假肢，在被动模式下无需充电即可无限行走，在三名膝上截肢者中测试。
- **神经接口加仿生腿。** Song 等人（2024）把 [AMI 手术](/zh-cn/bionic/agonist-antagonist-myoneural-interface/)与动力踝结合，实现连续神经控制。

## 人体证据

| 研究 | 参与者 | 主要结果 |
| --- | --- | --- |
| Au 2007，*IEEE EMBC* | 3 名膝下截肢者 | 代谢经济性比被动假脚提高 7% 至 20%。 |
| Herr 2012，*Proc Biol Sci* | 7 名膝下截肢者对比 7 名未截肢者 | 代谢消耗降低 8%，偏好步速提高 23%；与未截肢者无显著差异。 |
| Grabowski 2013，*J Neuroeng Rehabil* | 膝下截肢者 | 健侧腿峰值力降低 2% 至 11%；较快步速时膝内收力矩降低 21% 和 12%。 |
| Hargrove 2013，*NEJM* | 1 名做过神经移位的膝上截肢者 | 肌电模式识别加假肢传感器实现了跨地形的稳健控制。 |
| Tran 2022，*Sci Robot* | 3 名膝上截肢者 | 用更轻的设备在常见活动中接近正常的运动学和动力学。 |
| Song 2024，*Nat Med* | 7 名 AMI 截肢者对比匹配截肢者 | 神经控制下最高步速提高 41%。 |

## 监管

- **美国。** 外部假肢部件按 21 CFR 890.3420 属 I 类器械。openFDA 分类数据库把踝/足部件、膝关节和动力部件列在该法规下，免于 510(k) 上市前通知。
- **欧盟、中国、泰国。** 本页未核查。

## 产业概况

- 多家假肢厂商提供动力踝和动力膝。本页不比较型号、规格和价格。
- 一项系统综述找到 21 种不同的主动假肢（8 种膝上、9 种膝下、4 种膝踝组合），并指出高力矩、高效率、小体积和轻重量之间相互冲突（Windrich 2016）。

## 争议与风险

- **样本小。** 大多数研究只有 1 至 7 名参与者，测试的是短期实验室行走。
- **重量与电池。** 动力设备更重且需要充电；Tran 2022 指出现有动力假肢比被动假肢重得多、大得多，续航也更短。

## 证据汇总

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 动力踝降低行走代谢消耗 | B | 小型自身对照研究 |
| 动力踝降低健侧腿负荷 | B | 小型生物力学研究 |
| 神经（肌电）控制实现自然的地形切换 | B | 病例报告和小型队列 |

等级依据本站的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 开放问题

- 通常来自 1 至 7 名参与者的短期实验室步行结果，能否转化为日常获益？
- 动力假肢能否变得更轻、电池续航更长，更接近被动假肢？
- 哪些使用者获益足以抵消额外的重量和充电需求？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。本页不给适配或调校参数。

## 另见

- [仿生概览](/zh-cn/bionic/)
- [微处理器膝关节](/zh-cn/bionic/microprocessor-knees/)
- [主动肌-拮抗肌肌神经接口](/zh-cn/bionic/agonist-antagonist-myoneural-interface/)
- [外骨骼](/zh-cn/bionic/exoskeletons/)
- [医疗免责声明](/zh-cn/disclaimer/)
- [外骨骼与动力假肢：研究测量了什么](/zh-cn/studies/exoskeletons-and-powered-prostheses/)
