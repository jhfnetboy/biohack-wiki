---
title: "RFID 与 NFC 植入"
titleZh: "RFID 与 NFC 植入"
description: "皮下身份与支付芯片：VeriChip 监管、Warwick 1998、职场与瑞典采用报道、克隆风险，以及证据未证明什么。"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "RFID implant"
  - "NFC implant"
  - "microchip implant"
  - "VeriChip"
evidenceLevel: "B"
layer: "augment"
goals:
  - enhance
maturity: "commercial"
regulatoryStatus: "US Class II device category exists for implantable RF transponders for patient identification (21 CFR 880.6300; special controls guidance Dec 2004). Hobbyist access chips are often sold outside medical pathways. Several US states ban forced employee microchipping (e.g. Wisconsin 2006)."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.cnn.com/TECH/computing/9808/28/armchip.idg/index.html"
    title: "CNN/IDG (28 Aug 1998). Kevin Warwick plants chip in arm"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300 Implantable radiofrequency transponder system for patient identification"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/implantable-radiofrequency-transponder-system-patient-identification-and-health-information-class-ii"
    title: "FDA Class II Special Controls Guidance: Implantable RF Transponder System (10 Dec 2004)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). On Emerging Technology: What to Know When Your Patient Has a Microchip in His Hand. J Hand Surg Am 45(7):645-649"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/16929037/"
    title: "Halamka J et al. (2006). The security implications of VeriChip cloning. J Am Med Inform Assoc 13(6):601-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/18802863/"
    title: "Foster KR, Jaeger J (2008). Ethical implications of implantable RFID tags in humans. Am J Bioeth 8(8):44-8"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://web.archive.org/web/20170811064350/http://www.pressherald.com/2017/07/25/companys-new-perk-for-employees-microchip-implants/"
    title: "AP via Portland Press Herald / Wayback (25 Jul 2017 archived). Three Square Market chip party; >50 volunteers"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.independent.co.uk/tech/sweden-cyborg-rfid-chips-biohackers-biohax-a8601601.html"
    title: "Independent (26 Oct 2018). Biohax reports >4,000 installs in Sweden"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.bbc.co.uk/news/business-61008730"
    title: "BBC (11 Apr 2022). Microchip implants for payment; Walletmor >500 sold"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.networkworld.com/article/839113/network-security-wisconsin-law-bars-forced-rfid-implants.html"
    title: "Network World (12 Jun 2006). Wisconsin law bars forced RFID implants ($10,000/day)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32426543/"
    title: "Gangadharbatla H (2020). Biohacking… adoption of embedded technologies. Heliyon 6(5):e03931"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21388467/"
    title: "Baker MA et al. (2011). Evaluation of magnetic resonance safety of veterinary RFID devices at 1 T. Vet Radiol Ultrasound 52(2):161-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://docs.legis.wisconsin.gov/2005/related/acts/482.pdf"
    title: "2005 Wisconsin Act 482 — Wis. Stat. §146.25 forced microchip ban; ≤$10,000/day"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 3
---
RFID 与 NFC 植入物是米粒大小的被动应答器，置于皮下——通常在手部——用于开门、存储身份指针，或（在部分产品中）非接触支付。它们不读取大脑。本页覆盖历史、监管、采用报道与安全。**不描述植入手法或卖家目录。**

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| 早期人体演示 | Kevin Warwick 于 1998-08 在 Reading 植入 RFID 类芯片（CNN）。 | CNN 1998 |
| 美国器械类别 | 用于患者身份识别的植入式射频应答器系统为 II 类（21 CFR 880.6300）。 | eCFR |
| VeriChip 安全性 | Halamka 等（2006）：可欺骗；宜作识别而非认证。 | JAMIA |
| 职场试验 | Three Square Market（2017）：逾 50 名员工（AP）自愿；BioHax 合作。 | AP |
| 瑞典规模 | Biohax 称至 2018-10 逾 4,000 例植入（Independent）。 | Independent |
| 支付植入 | Walletmor 向 BBC 称售出逾 500 枚支付芯片（2022 文）。 | BBC |

## 它们是什么

被动植入从附近读写器取电。RFID 与 NFC 主要差在频率与协议；消费级“手中芯片”产品常用 NFC，以便手机与门禁读写。Fram 等（《J Hand Surg Am》2020；PMID 32164995）面向手外科医生：米粒大小植入最常放在**皮下背侧第一虎口区**，并展示一名同时有掌骨/指骨急性骨折与 RFID 芯片患者的临床与影像表现。他们列出 2004 年前后批准框架中 FDA 所述潜在风险：不良组织反应、游走、信息安全受损、电气危害与 **MRI 不相容**。这是手术门诊入门——不是 DIY 植入背书。

## 历史与产业快照

- **1998.** Warwick 的楼宇自动化演示（CNN）。
- **2004–2008.** VeriChip 医用身份产品与伦理/安全文献（Foster 2008；Halamka 2006）。
- **2017.** Three Square Market“芯片派对”（AP）：自愿植入用于门禁/电脑/零食；隐私学者警告功能蔓延。
- **2018.** 瑞典 Biohax 规模宣称（逾 4,000）与火车票使用叙事（Independent）。
- **2022.** 支付导向植入（Walletmor；BioTeq 向 BBC 称英国逾 500 例）。

Gangadharbatla（2020，N=1063 调查）用感知有用性、易用性、自我效能、风险与隐私关切建模接受度。

## 监管与胁迫

21 CFR 880.6300 定义 II 类植入式射频应答器系统，存储用于在数据库中查找健康信息的唯一电子身份。**2005 威斯康星州 Act 482** 创设 Wis. Stat. **§146.25**：任何人不得要求植入微芯片；罚款不超过 **10,000 美元**，持续违规每日单独计罚（法案 PDF；Network World 同期报道）——说明即便后来出现自愿职场芯片，美国早期已担忧胁迫。


## 安全快照（Halamka 2006）

Halamka 等（*JAMIA* 2006）主张 VeriChip 类植入标识适于**识别**（指向记录）而非**认证**，因为静态 ID 可被嗅探与伪造。该框架仍塑造对依赖未认证 UID 的职场与支付芯片的批评。现代 NFC 支付产品可能在支付网络层增加代币化——但除非产品文档证明否则，植入物本身仍常向本地读卡器呈现可克隆标识。

## 争议与风险

- **静态 ID 的克隆 / 仿冒**（Halamka 2006）。
- **MRI 伪影与游走**关切（Fram 2020；Baker 2011 兽医 RFID MRI 数据仅为动物证据）。
- **监控恐惧**对短读取距离物理现实（BBC 采访评论）。
- **感染与异物反应**——与任何植入一样；本页打开的同行评审文献中，爱好者并发症登记仍稀少。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| 皮下 RFID/NFC 植入可在人体作为门禁令牌工作 | B/E | 病例系列、新闻、器械监管 |
| VeriChip 类 ID 可空中克隆 | B | Halamka 2006 |
| 威斯康星禁止强制微芯片植入（≤10,000 美元/日） | 法律事实 | Wis. Act 482 / §146.25 |
| 爱好者植入健康结局的大型对照试验 | 未发现证据 | — |

## 未决问题

- 现代 NFC 支付植入是否改变了 Halamka 时代的仿冒图景，还是静态 UID 在实践中仍可克隆？
- 爱好者手部芯片相对 II 类医用身份器械的同行评审并发症率是多少？
- 当拒绝意味着职业代价时，职业健康监管应如何对待“自愿”职场芯片？
- 哪些 MRI 场强与序列对哪些玻璃胶囊设计在人体中真正安全（兽医数据不能定论）？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [Grinder 植入物](/zh-cn/cyborg/grinder-implants/)
- [磁体植入](/zh-cn/cyborg/magnet-implants/)
- [植入生物相容性与监管](/zh-cn/cyborg/implant-biocompatibility-regulation/)
- [赛博格概览](/zh-cn/cyborg/)
- [医疗免责声明](/zh-cn/disclaimer/)
