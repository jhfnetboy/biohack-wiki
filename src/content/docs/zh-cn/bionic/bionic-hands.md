---
title: "仿生手"
titleZh: "仿生手"
description: "多关节肌电假手：按设计和已发表的台架测试比较，以及控制方式、弃用数据、感觉反馈和美国监管。本页不是医疗建议，也不是购买指南。"
entityType: "comparison"
domain: "bionic"
domains:
  - "bionic"
aliases:
  - "multi-articulating hand"
  - "myoelectric hand"
  - "prosthetic hand"
  - "dexterous prosthetic hand"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
invasiveness: "noninvasive"
deviceClass: "I"
regulatoryStatus: "在美国，动力假手属 I 类外部假肢部件（产品代码 IQZ），按 21 CFR 890.3420 免于 510(k)。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/24013909/"
    title: "Belter JT et al. (2013). Mechanical design and performance specifications of anthropomorphic prosthetic hands: a review. J Rehabil Res Dev 50(5):599-618 doi:10.1682/jrrd.2011.10.0188"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39617917/"
    title: "Siegel JR et al. (2024). A performance evaluation of commercially available and 3D-printable prosthetic hands: a comparison using the anthropomorphic hand assessment protocol. BMC Biomed Eng 6(1):11 doi:10.1186/s42490-024-00086-w"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36701412/"
    title: "Simon AM et al. (2023). Myoelectric prosthesis hand grasp control following targeted muscle reinnervation in individuals with transradial amputation. PLoS One 18(1):e0280210 doi:10.1371/journal.pone.0280210"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19211469/"
    title: "Kuiken TA et al. (2009). Targeted muscle reinnervation for real-time myoelectric control of multifunction artificial arms. JAMA 301(6):619-28 doi:10.1001/jama.2009.116"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/17979010/"
    title: "Biddiss EA et al. (2007). Upper limb prosthesis use and abandonment: a survey of the last 25 years. Prosthet Orthot Int 31(3):236-57 doi:10.1080/03093640600994581"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33377803/"
    title: "Salminger S et al. (2022). Current rates of prosthetic usage in upper-limb amputees - have innovations had an impact on device acceptance?. Disabil Rehabil 44(14):3708-3713 doi:10.1080/09638288.2020.1866684"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25298320/"
    title: "Tan DW et al. (2014). A neural interface provides long-term stable natural touch perception. Sci Transl Med 6(257):257ra138 doi:10.1126/scitranslmed.3008669"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32348644/"
    title: "Ortiz-Catalan M et al. (2020). Self-Contained Neuromusculoskeletal Arm Prostheses. N Engl J Med 382(18):1732-1738 doi:10.1056/NEJMoa1917537"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:IQZ"
    title: "openFDA classification: Hand, External Limb Component, Powered (IQZ), Class 1, 21 CFR 890.3420, 510(k)-exempt"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3420"
    title: "21 CFR 890.3420: External limb prosthetic component (eCFR)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29062019/"
    title: "Hargrove LJ et al. (2017). Myoelectric Pattern Recognition Outperforms Direct Control for Transhumeral Amputees with Targeted Muscle Reinnervation: A Randomized Clinical Trial. Sci Rep 7(1):13840 doi:10.1038/s41598-017-14386-w"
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
---
"仿生手"通常指多关节肌电假手：每根手指或几根手指由小电机驱动，使用者用残肢的肌肉信号选择抓握方式。本页只按已发表的独立研究测得的内容比较假手。本页不是购买指南，也不提供价格。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 商用假手有何不同？ | 驱动器数量、关节耦合、重量和握力之间相互权衡。 | 工程综述 |
| 商用假手优于 3D 打印假手吗？ | 一项台架测试中，商用假手在多种抓握类型上总体表现更好。 | 台架研究 |
| 怎么控制？ | 直接肌电控制、模式识别，以及用 TMR 等手术增加信号位点。 | B |
| 人们会坚持使用吗？ | 很多人不会：一项队列弃用率 44%；综述报告成人电动假肢弃用率约 23%。 | B |
| 有感觉吗？ | 标准产品没有；植入式感觉反馈仍属实验。 | B |

## 设计比较

Belter 等人（2013）分析了多款商用假手的手指设计、运动学、关节耦合和驱动方式，包括 Vincent、i-Limb、i-Limb Pulse、Bebionic、Bebionic v2 和 Michelangelo，并指出驱动器数量、复杂度、重量和握力之间的权衡。Siegel 等人（2024）用拟人手评估方案（AHAP）把三款可处方商用假手（Össur i-Limb Quantum、RSL Steeper BeBionic V3 和 PSYONIC Ability Hand）与开源 3D 打印假手进行了对比测试。

| 比较 | 来源 | 发现 |
| --- | --- | --- |
| 商用假手力学 | Belter 2013 | 驱动器、复杂度、重量和握力之间的设计权衡；为设计者提供经验法则。 |
| 商用与 3D 打印假手 | Siegel 2024 | 3D 打印假手在圆柱握、斜掌握、伸展握和球形握上总体表现较差，可能源于设计或制作质量。 |

产品规格、价格和保修变化频繁，本页不列出。

## 控制

- **肌电控制。** 接受腔中的电极读取肌肉信号。见[肌电控制与模式识别](/zh-cn/bionic/emg-pattern-recognition/)。
- **TMR。** Kuiken 等人（2009）展示了高位截肢者 TMR 后的多动作控制。Simon 等人（2023）发现，8 名用模式识别控制多关节假手的经桡骨截肢者，在 TMR 后 9 至 12 个月，五项结局指标中有三项改善。见[TMR 与骨整合](/zh-cn/bionic/tmr-osseointegration/)。
- **随机家庭试验。** Hargrove 等人（2017）在 8 名接受 TMR 的经肱骨截肢者中，以随机交叉家庭试验比较了模式识别与直接控制（每种方式 6–8 周）：模式识别在两项功能测试上更好，8 名参与者中有 7 人偏好模式识别。

- **植入接口。** 小型研究中，带植入电极的骨锚定手臂已被日常使用多年（Ortiz-Catalan 2020）。

## 使用与弃用

- Biddiss 等人（2007）综述了 25 年的调查：成人中身体驱动假肢弃用率 26%、电动假肢 23%，各研究差异很大。
- Salminger 等人（2022）在一项队列中发现弃用率为 44%，最常见的抱怨是舒适度和重量，且 2006 年后没有改善。

## 感觉反馈

商用假手一般不能给使用者自然的触觉。小型研究中，植入式神经接口产生的触觉稳定了一年以上（Tan 2014）。见[假肢感觉反馈](/zh-cn/bionic/sensory-feedback/)。

## 监管

- **美国。** 动力假手属 I 类器械（产品代码 IQZ，"动力外部假肢部件：手"），按 21 CFR 890.3420 免于 510(k)，因此不会出现在 FDA 许可数据库中。另有一个 De Novo 类别，用于通过肌电控制、具有多个同时自由度的上肢假肢（见[肌电控制](/zh-cn/bionic/emg-pattern-recognition/)）。
- **欧盟、中国、泰国。** 本页未核查。

## 争议与风险

- **舒适度和重量**是一项队列中使用者最常见的抱怨（Salminger 2022）。
- **实验室与生活。** 台架抓握测试不衡量耐用性、可靠性或日常实用性。
- **3D 打印假手**更便宜、可定制，但在台架抓握测试中表现较差（Siegel 2024）。

## 证据汇总

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 商用多关节假手在力学权衡上各不相同 | 未分级（工程） | 台架和设计综述 |
| TMR 改善经桡骨截肢者的假手抓握控制 | B | 小型前后对照研究（n = 8） |
| 假肢弃用依然常见 | B | 调查综述和队列 |

等级依据本站的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 开放问题

- 能否在不损失功能的情况下改善舒适度和重量——某队列中用户最常见的抱怨？
- 台式抓握测试结果能否预测在家中的日常实用性和可靠性？
- 低成本 3D 打印假手能否缩小在台式测试中看到的性能差距？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。本页不提供价格或适配建议。

## 另见

- [假肢与辅助技术](/zh-cn/bionic/)
- [肌电控制与模式识别](/zh-cn/bionic/emg-pattern-recognition/)
- [假肢感觉反馈](/zh-cn/bionic/sensory-feedback/)
- [TMR 与骨整合](/zh-cn/bionic/tmr-osseointegration/)
- [编辑方针](/zh-cn/policies/editorial/)
- [医疗免责声明](/zh-cn/disclaimer/)
