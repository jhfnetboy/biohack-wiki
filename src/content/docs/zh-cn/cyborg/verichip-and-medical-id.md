---
title: "VeriChip 与医用身份植入"
titleZh: "VeriChip 与医用身份植入"
description: "首个商用人体 RFID 医用身份产品：FDA II 类路径、克隆研究、伦理辩论，以及它对后来 grinders 的意义。"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "VeriChip"
  - "VeriMed"
  - "implantable medical ID"
evidenceLevel: "B"
layer: "augment"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "Implantable RF transponder systems for patient identification are Class II devices with special controls (21 CFR 880.6300; FDA guidance 10 Dec 2004). VeriChip-era products illustrated benefits and security limits."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/16846997/"
    title: "Vascellari M et al. (2006). Fibrosarcoma with typical features of postinjection sarcoma at site of microchip implant in a dog. Vet Pathol 43(4):545-548"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/18313963/"
    title: "Daly MK et al. (2008). Fibrosarcoma adjacent to the site of microchip implantation in a cat. J Feline Med Surg 10(2):202-205"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/implantable-radiofrequency-transponder-system-patient-identification-and-health-information-class-ii"
    title: "FDA Class II Special Controls Guidance (10 Dec 2004)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/16929037/"
    title: "Halamka J et al. (2006). Security implications of VeriChip cloning. JAMIA 13(6):601-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/18802863/"
    title: "Foster KR, Jaeger J (2008). Ethical implications of implantable RFID tags"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19042524/"
    title: "Smith AD (2007). Evolution and acceptability of medical RFID implants among early users"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). Clinical primer when a patient has a hand microchip"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.networkworld.com/article/839113/network-security-wisconsin-law-bars-forced-rfid-implants.html"
    title: "Network World (2006). Applied Digital / VeriChip chair comments on WI ban"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://docs.legis.wisconsin.gov/2005/related/acts/482.pdf"
    title: "2005 Wisconsin Act 482 — Wis. Stat. §146.25 forced microchip ban; ≤$10,000/day forfeit"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32426543/"
    title: "Gangadharbatla H (2020). Biohacking: An exploratory study to understand the factors influencing the adoption of embedded technologies within the human body. Heliyon 6(5):e03931"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 11
---
VeriChip 是早期植入式医用身份产品，处于 FDA II 类射频应答器路径。安全研究显示克隆风险；伦理辩论预示了后来的职场芯片争议。

## 一览

| 主题 | 要点 | 来源 |
| --- | --- | --- |
| 监管 | II 类植入式射频应答器系统；特殊控制指南 2004 年 12 月 10 日 | eCFR；FDA |
| 功能 | 被动植入物存储 ID 码，由扫描仪读取以调取记录 | 21 CFR 880.6300 |
| 安全 | 易被仿冒；作者认为 ID ≠ 认证；容易仿冒或可降低暴力抢夺的动机 | Halamka 2006 |
| 伦理 | 隐私与强制植入的关切 | Foster 2008 |
| 早期用户 | 关于技术早期采用者可接受度的调查研究 | Smith 2007 |

## 监管覆盖什么

II 类框架设想用唯一电子 ID 在数据库中查找健康信息——急诊身份主张——而非支付或门禁令牌。

## 安全发现

Halamka 等证明空中欺骗，弱化“植入物认证用户”的想法。

## 伦理与劳动外溢

**2005 威斯康星州 Act 482**（2006 年公布）创设 §**146.25**：禁止**要求**个人接受微芯片植入，持续违规每日可罚不超过 **10,000 美元**。Network World（2006）记载 VeriChip 相关企业领导原则上同意该强制植入禁令，同时推广自愿医疗用途——为后来的[职场微芯片](/zh-cn/cyborg/workplace-microchipping/)争议埋下伏笔。2000 年代中期伦理文献中的监控与同意主题，在 2017 年职场试点报道中再次出现。

## 时间线

| 年份 | 快照 | 来源 |
| --- | --- | --- |
| 2004 | FDA II 类植入式射频患者 ID 系统特殊控制指导 | FDA 指导 |
| 2006 | Halamka 等演示 VeriChip 克隆/仿冒 | JAMIA |
| 2006 | Vascellari 等：犬微芯片位点纤维肉瘤（兽医病例） | 《Vet Pathol》 |
| 2008 | Daly 等：猫芯片邻近纤维肉瘤（因果不明） | 《J Feline Med Surg》 |
| 2006 | **Wis. Act 482** / §146.25：不得要求植入；罚款≤**10,000** 美元/日 | Act 482 PDF; Network World |
| 2008 | Foster & Jaeger 植入 RFID 伦理文章 | AJOB |
| 2017+ | 职场与支付芯片重启同意主题 | AP；BBC |

## 动物微芯片相关肿瘤（警示，非人类证据）

兽医病例文献记载识别用微芯片位点罕见肿瘤——**不是**随机化人类癌症试验，也**不能**证明 VeriChip 类医疗 ID 在人体致肉瘤：

- Vascellari 等（《Vet Pathol》2006；PMID 16846997）：犬微芯片植入部位高级别浸润性**纤维肉瘤**，形态类似猫注射后肉瘤；作者提及犬与实验啮齿类芯片位点肿瘤的既往报告。
- Daly 等（《J Feline Med Surg》2008；PMID 18313963）：猫宠物 ID 芯片**邻近**的纤维肉瘤；同一肩胛间区既往接种，故**无法确立因果**，但作者强调炎症并建议分开/观察接种与植入位点。

FDA 2004 年植入式射频患者识别系统特殊控制框架已将不良组织反应列为潜在风险（Fram 2020 手外科综述亦呼应）。对读者：把动物病例当作**生物相容性警戒**信号——并见[植入物生物相容性](/zh-cn/cyborg/implant-biocompatibility-regulation/)——而不是量化的人类癌症发生率。

## 与 grinders 的连续性

爱好者 NFC 植入常复用类似玻璃胶囊形式，但销售渠道与宣称通常在医疗器械路径之外。


## 识别 vs 认证

Halamka 等（2006）区分**识别**（用静态 ID 查记录）与**认证**（证明持有者身份）。可克隆植入 ID 无法做认证。仍依赖静态 UID 的现代支付与门禁产品，除非供应商记录加密挑战–应答或网络侧代币化，否则继承该批评。


## 认证 vs 识别

Halamka 等（2006）表明植入式 RF 医用身份标签可被**空中克隆**。该发现把**识别**（查找记录）与**认证**（证明你有权行动）分开。仍以静态 UID 为键的现代 NFC 医用 ID 应用继承同一逻辑：作为指针有用，作为密钥则弱。当厂商混淆二者时，请对照[支付植入](/zh-cn/cyborg/payment-implants/)。



## 为何对读者仍然重要

VeriChip 已不再是植入话语的文化中心——支付芯片、职场试点与磨床 NFC 珠取而代之。**监管外壳**（21 CFR 880.6300）与 **Halamka 仿冒结果**仍是厂商声称「安全身份」时最清晰的同行评议锚点。若产品无法说明如何避免静态 UID 认证失败，就还没交 2006 年的作业。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| 植入式射频医用 ID 是美国界定的器械类型 | 监管 | 21 CFR 880.6300 |
| VeriChip 类标签可被空中克隆 | B | Halamka 2006 |
| 伦理风险包括隐私与强制 | 有文献记录 | Foster 2008 |
| 微芯片部位有罕见动物纤维肉瘤报告（非人体 RCT） | C（兽医病例） | Vascellari 2006；Daly 2008 |

## 未决问题

- 在 Halamka 伪造批评之后，是否仍有大型医疗系统保留 VeriChip 类流程？
- 与 NFC 植入配对的现代医用身份应用应如何证明其并非用静态 UID 做认证？
- 仍在市的 II 类植入式射频应答器存在何种上市后监测？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [RFID 与 NFC 植入](/zh-cn/cyborg/rfid-nfc-implants/)
- [赛博格伦理与同意](/zh-cn/cyborg/cyborg-ethics/)
- [职场微芯片植入](/zh-cn/cyborg/workplace-microchipping/)
- [医疗免责声明](/zh-cn/disclaimer/)
