---
title: "支付植入"
titleZh: "支付植入"
description: "皮下非接触支付芯片：Walletmor 与 BioTeq 的说法、NFC 与卡片 RFID、调查开放度，以及短距植入的安全边界。"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "Walletmor"
  - "payment chip implant"
  - "NFC payment implant"
evidenceLevel: "E"
layer: "augment"
goals:
  - enhance
maturity: "commercial"
regulatoryStatus: "Payment implants are fintech/hardware products, not FDA-approved therapies. Card-network and medical-device rules may both apply depending on design and claims. No implantation instructions here."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.bbc.co.uk/news/business-61008730"
    title: "BBC (11 Apr 2022). Microchip implants that let you pay with your hand"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.independent.co.uk/tech/sweden-cyborg-rfid-chips-biohackers-biohax-a8601601.html"
    title: "Independent (2018). Swedish RFID lifestyle implants / Biohax"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/16929037/"
    title: "Halamka J et al. (2006). The security implications of VeriChip cloning. J Am Med Inform Assoc 13(6):601-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32426543/"
    title: "Gangadharbatla H (2020). Embedded tech adoption survey"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36478943/"
    title: "Heffernan KJ et al. (2022). Insertables socio-technical context"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). Hand microchip clinical overview"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://web.archive.org/web/20170811064350/http://www.pressherald.com/2017/07/25/companys-new-perk-for-employees-microchip-implants/"
    title: "AP (2017). Workplace chip payments for snacks precursor"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300 (medical ID transponders — different intended use)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 8
---
支付植入物把非接触式 NFC 或 RFID 元件置于皮下，让手像银行卡或手机钱包一样使用。厂商宣传便利；批评者关心安全性、撤销机制与医疗风险。**本站不含价格或植入步骤。**

## 一览

| 来源中的说法 | 详情 | 来源 |
| --- | --- | --- |
| Walletmor | 英国–波兰公司；BBC 2022：公司称已售出 **>500** 个支付植入物 | BBC |
| BioTeq | 英国公司；创始人告诉 BBC 在英国已实施 **>500** 例植入 | BBC |
| 调查中的开放态度 | BBC 引用 2021 年英国/欧盟对 **>4,000** 人的调查：**51%** 会考虑植入 | BBC |
| 采纳预测因素 | N=1,063：有用性、易用性、自我效能、**风险**、**隐私**、年龄、性别可预测对嵌入式技术的意向 | Gangadharbatla 2020 |
| 物理原理 | 短距磁耦合；不像手机那样做 GPS 追踪 | BBC 采访中的物理解释 |
| 仿冒前科 | 早期医用 RFID 身份标签可被克隆 | Halamka 2006 |

## 与医用 ID 芯片有何不同

医用 ID 应答器常存储查找键。支付植入旨在授权交易。监管路径可能与 II 类患者识别系统不同，尤其当作为消费电子而非医疗器械销售时。

## 采用情况速览

BBC（2022）报道了用户在商店挥手付款，并引述 Walletmor 首席执行官关于只要支持非接触支付就能从海滩到杂货店通用的说法。Independent（2018）报道了瑞典的生活方式 RFID，包括通过 Biohax 使用的火车票。职场零食支付（AP 2017）是更早的组织化用例。

Gangadharbatla（《Heliyon》2020；PMID 32426543）对 **N=1,063** 名受访者调查体内**嵌入式**技术采纳的影响因素。在这一修订版技术接受模型中，年龄、性别、感知有用性、感知易用性、嵌入式技术自我效能、**风险**与**隐私关切**均能预测采纳意向。新闻所称“51% 会考虑植入”（BBC 引用的 2021 年调查）应与这项同行评议结果对照阅读：**风险与隐私**不是旁注，而是与人们是否答应在统计上相关的预测因子。

## 时间线

| 年份 | 快照 | 来源 |
| --- | --- | --- |
| 2004–2008 | 医用身份 RFID 路径与仿冒文献（VeriChip 时代） | 21 CFR；Halamka 2006 |
| 2017 | Three Square Market 职场芯片（AP）模糊支付/门禁用例 | Wayback AP |
| 2018 | Biohax 瑞典规模宣称 | Independent |
| 2022 | BBC 报道中的 Walletmor / BioTeq 支付植入数字 | BBC |

支付植入继承医用 RFID 身份的**可克隆教训**（Halamka 2006），除非令牌化与密码学经过独立审计——公司营销宣称不是这类审计。


## 代币化警示

支付网络可能在植入物轻触后代币化卡凭证，但这并不自动使植入物本地 UID 不可克隆。安全主张需要供应商文档，区分（1）本地 NFC UID 行为与（2）网络支付授权。Halamka 的识别 vs 认证区分仍适用于门禁式用途。



## 「在店里能刷」证明不了什么

BBC（2022）记录了用户用植入芯片完成非接触支付，并引用厂商数百枚量级的销售数字。那是支付路径的**存在证明**，不是相对手机/银行卡的更优安全、医疗安全或消费者保护证据。若无已发表的独立审计区分本地 UID 行为与网络代币化，便利新闻不应被读成安全认证。

## 争议

- 关系或账户变更后的撤销问题。
- 为“无摩擦”零售而被施压植入。
- 与其他 [RFID 植入](/zh-cn/cyborg/rfid-nfc-implants/)共有的感染/MRI 问题。
- 功能蔓延到身份与门禁。

## 监管模糊地带

支付植入处于**消费级 NFC 配件**、**身体改造**，以及（若带健康宣称时）**医疗器械**预期的交界。VeriChip 类医用身份标签是明确的美国器械类型（21 CFR 880.6300）；生活方式支付芯片通常不是。只要把静态 UID 当作认证，Halamka 对植入式 RF ID 的仿冒批评就仍然相关。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| 商用支付植入物已售出数百个 | 经 BBC 转述的厂商宣称 | E |
| 一项 2021 年调查中多数人愿意 | BBC 引用的调查 | E/二手 |
| 健康或财务结局的 RCT | 未找到证据 | — |

## 未决问题

- 代币化支付网络是否实质降低相对原始 NFC UID 的克隆风险（Halamka 框架）？
- 有多少支付植入用户在手机/钱包体验改善后要求手术取出？
- 消费者保护机构应将植入支付产品视为金融器械、医疗器械，抑或两者？


## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。

## 另见

- [VeriChip 与医用身份](/zh-cn/cyborg/verichip-and-medical-id/)
- [RFID 与 NFC 植入](/zh-cn/cyborg/rfid-nfc-implants/)
- [职场微芯片植入](/zh-cn/cyborg/workplace-microchipping/)
- [赛博格伦理与同意](/zh-cn/cyborg/cyborg-ethics/)
- [医疗免责声明](/zh-cn/disclaimer/)
