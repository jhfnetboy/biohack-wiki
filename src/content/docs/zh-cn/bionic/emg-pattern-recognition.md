---
title: "肌电控制与模式识别"
titleZh: "肌电控制与模式识别"
description: "肌肉电信号（EMG）如何驱动假手臂：从单位点控制到模式识别、研究与临床的差距、FDA 许可的系统，以及弃用问题。本页不是医疗建议。"
entityType: "topic"
domain: "bionic"
domains:
  - "bionic"
  - "neurohacking"
aliases:
  - "myoelectric prosthesis"
  - "EMG control"
  - "pattern recognition control"
  - "sEMG"
  - "myoelectric pattern recognition"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
invasiveness: "noninvasive"
regulatoryStatus: "美国：一款模式识别控制器（Coapt）于 2017 年获 510(k) 许可；DEKA 手臂的 De Novo（2014）为多自由度肌电控制手臂设立了 II 类类别。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/8468080/"
    title: "Hudgins B et al. (1993). A new strategy for multifunction myoelectric control. IEEE Trans Biomed Eng 40(1):82-94 doi:10.1109/10.204774"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/12848352/"
    title: "Englehart K et al. (2003). A robust, real-time control scheme for multifunction myoelectric control. IEEE Trans Biomed Eng 50(7):848-54 doi:10.1109/TBME.2003.813539"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21938652/"
    title: "Scheme E et al. (2011). Electromyogram pattern recognition for control of powered upper-limb prostheses: state of the art and challenges for clinical use. J Rehabil Res Dev 48(6):643-59 doi:10.1682/jrrd.2010.09.0177"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24760934/"
    title: "Farina D et al. (2014). The extraction of neural information from the surface EMG for the control of upper-limb prostheses: emerging avenues and challenges. IEEE Trans Neural Syst Rehabil Eng 22(4):797-809 doi:10.1109/TNSRE.2014.2305111"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19211469/"
    title: "Kuiken TA et al. (2009). Targeted muscle reinnervation for real-time myoelectric control of multifunction artificial arms. JAMA 301(6):619-28 doi:10.1001/jama.2009.116"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24066744/"
    title: "Hargrove LJ et al. (2013). Robotic leg control with EMG decoding in an amputee with nerve transfers. N Engl J Med 369(13):1237-42 doi:10.1056/NEJMoa1300126"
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
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K162891"
    title: "FDA 510(k) K162891: Coapt Complete Control System, 21 CFR 882.1320, decision 14 Apr 2017"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN120016"
    title: "FDA De Novo DEN120016: DEKA Arm System, 21 CFR 890.3450, product code PAE, granted 9 May 2014"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K191083"
    title: "openFDA 510(k) record K191083: Coapt COMPLETE CONTROL System Gen2, 24 May 2019"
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
  order: 2
---
肌肉收缩时会产生微弱的电信号，皮肤上的电极可以记录下来（表面肌电，EMG）。肌电假肢用这些信号开合假手、转动腕部或屈伸肘部。传统控制把一两个肌肉位点对应到一次一个动作。**模式识别**则学习每种意图动作在多个电极上的信号模式，以实现更自然的多功能控制。本页介绍历史、证据和监管，不提供可实现的算法或使用设置。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 它是什么？ | 对肌电模式分类以解码意图动作。 | 1990 年代以来的工程研究 |
| 实验室里有效吗？ | 有效；结合 TMR，使用者以接近对照的速度完成虚拟手臂 10 种动作。 | B |
| 进入临床了吗？ | 进入了，以 FDA 许可的附加控制器形式，但普及有限。 | FDA 数据库 |
| 主要差距 | 实验室准确率未能转化为稳健的日常功能。 | 综述 |
| 弃用 | 各研究中成人电动上肢假肢的弃用率约为 23%；一项队列为 44%。 | 综述与队列 |

## 历史

- **模式分类。** Hudgins 等人（1993）表明肌电信号在收缩初期具有确定性结构，并用神经网络对模式分类，在不增加用力的情况下增加单通道可控制的功能数。
- **实时连续控制。** Englehart 等人（2003）提出无需分段即可连续输出决策的方案，实现流畅的多关节动作序列。
- **TMR 加模式识别。** Kuiken 等人（2009）把[靶向肌肉神经移植](/zh-cn/bionic/tmr-osseointegration/)与模式识别结合，实现多功能手臂控制；Hargrove 等人（2013）将其用于机器人腿。
- **转化差距。** Scheme 等人（2011）指出模式识别在研究中前景很好，但尚未成为临床可行的选择。Farina 等人（2014）认为产学差距源于日常场景中功能提升有限、稳健性下降。

## 人体证据

| 研究 | 参与者 | 主要结果 |
| --- | --- | --- |
| Hudgins 1993，*IEEE Trans Biomed Eng* | 实验室受试者 | 神经网络模式分类增加了单个肌电通道可控制的功能。 |
| Englehart 2003，*IEEE Trans Biomed Eng* | 实验室受试者 | 连续分类提高了准确率和响应速度。 |
| Kuiken 2009，*JAMA* | 5 名 TMR 患者，5 名对照 | 5 秒内完成 96.3% 的肘腕动作和 86.9% 的手部动作。 |
| Hargrove 2013，*NEJM* | 1 名膝上截肢者 | 肌电解码加传感器实现跨地形的顺畅切换。 |
| Biddiss 2007，*Prosthet Orthot Int* | 25 年调查综述 | 成人中身体驱动假肢弃用率 26%、电动假肢 23%，各研究差异很大。 |
| Salminger 2022，*Disabil Rehabil* | 上肢截肢者队列 | 弃用率 44%；最常见的抱怨是舒适度和重量；2006 年后没有改善。 |
| Hargrove 2017，*Sci Rep* | 8 名接受 TMR 的经肱骨截肢者；随机交叉家庭试验，每种控制方式 6–8 周 | 模式识别在南安普顿手功能评估（p = 0.04）和衣夹移位任务（p = 0.02）上优于直接控制；8 人中有 7 人偏好模式识别。两名作者在一家肌电控制公司有经济利益（研究未使用该公司产品）。 |

## 监管

- **美国。** FDA 于 2014 年 5 月 9 日授予 DEKA Arm System De Novo 授权 DEN120016，在 21 CFR 890.3450 下设立产品代码 PAE（通过皮肤肌电控制、具有多个同时自由度的上肢假肢，II 类）。Coapt 的模式识别控制器 Complete Control System 于 2017 年 4 月 14 日获 510(k) 许可（K162891），第二代于 2019 年获许可（K191083）。
- **欧盟、中国、泰国。** 本页未核查。

## 产业概况

- 模式识别控制器作为附加组件，由假肢师适配到兼容的手、腕和肘上。本页不列价格。见[仿生手](/zh-cn/bionic/bionic-hands/)。
- 研究方向包括从高密度肌电中解码单个运动神经元活动（Farina 2014）、植入电极（见[感觉反馈](/zh-cn/bionic/sensory-feedback/)）和 [AMI 手术](/zh-cn/bionic/agonist-antagonist-myoneural-interface/)。

## 争议与风险

- **稳健性。** 电极移位、出汗、疲劳和肢体位置都会改变信号，降低实验室外的控制效果（Scheme 2011；Farina 2014）。
- **训练负担。** Farina 等人（2014）把"训练最少"列为尚无系统完全满足的标准之一。
- **弃用。** 尽管技术进步，高弃用率依然存在（Salminger 2022）。

## 证据汇总

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 模式识别能从肌电中解码多种动作 | B | 实验室和小型临床研究 |
| 模式识别比传统控制更能改善日常功能 | 未分级 | 本页引用的对照试验未证实 |
| 上肢假肢弃用仍很常见 | B | 调查综述和队列 |

等级依据本站的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 开放问题

- 当电极移位、出汗、疲劳和肢体位置改变信号时，模式识别控制能否保持可靠？
- 系统能否在实验室之外满足最少训练的标准？
- 更稳健的控制能否降低假手的高弃用率？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。本页不提供算法代码或校准设置。

## 另见

- [假肢与辅助技术](/zh-cn/bionic/)
- [TMR 与骨整合](/zh-cn/bionic/tmr-osseointegration/)
- [仿生手](/zh-cn/bionic/bionic-hands/)
- [神经接口](/zh-cn/neurohacking/bci/)
- [编辑方针](/zh-cn/policies/editorial/)
- [医疗免责声明](/zh-cn/disclaimer/)
