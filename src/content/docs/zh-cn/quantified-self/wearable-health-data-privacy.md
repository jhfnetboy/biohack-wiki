---
title: "可穿戴健康数据隐私"
titleZh: "可穿戴健康数据隐私"
description: "谁能看到你的可穿戴数据：为何多数健身和经期 App 不受 HIPAA 覆盖、FTC 的 Flo 案与健康数据泄露通知规则，以及存在哪些消费者健康隐私保护。"
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "Health data privacy"
  - "HIPAA"
  - "Health Breach Notification Rule"
  - "Data sharing"
evidenceLevel: "unrated"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "多数消费级可穿戴和 App 数据不受 HIPAA 覆盖。FTC 对欺骗性分享以及自 2024 年起更新的健康数据泄露通知规则进行执法。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about"
    title: "FTC (13 Jan 2021). Developer of popular women's fertility-tracking app settles FTC allegations that it misled consumers about the disclosure of their health data"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google"
    title: "FTC (22 Jun 2021). FTC finalizes order with Flo Health, a fertility-tracking app that shared sensitive health data with Facebook, Google, and others"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ftc.gov/legal-library/browse/cases-proceedings/192-3133-flo-health-inc"
    title: "FTC. In the Matter of Flo Health, Inc. (matter 192 3133), case closed 22 Jun 2021"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31002321/"
    title: "Huckvale K et al. (2019). Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation. JAMA Netw Open 2:e192542"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30894349/"
    title: "Grundy Q et al. (2019). Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis. BMJ 364:l920"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31337762/"
    title: "Rocher L et al. (2019). Estimating the success of re-identifications in incomplete datasets using generative models. Nat Commun 10:3069"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fiercehealthcare.com/health-tech/ftc-finalizes-changes-data-privacy-rule-step-scrutiny-digital-health-apps"
    title: "Landi H. FTC finalizes changes to data privacy rule to step up scrutiny of digital health apps. Fierce Healthcare 26 Apr 2024"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy"
    title: "Washington State Attorney General: Protecting Washingtonians' Personal Health Data and Privacy (My Health My Data Act)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://arstechnica.com/tech-policy/2025/08/jury-finds-meta-broke-wiretap-law-by-collecting-data-from-period-tracker-app/"
    title: "Brodkin J. Meta illegally collected data from Flo period and pregnancy app, jury finds. Ars Technica 5 Aug 2025"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://therecord.media/judge-rejects-meta-attempt-overturn-flo-privacy-lawsuit"
    title: "Smalley S. Judge rejects Meta attempt to overturn Flo privacy verdict. The Record 17 Sep 2025"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 13
---

人们以为设备上的心率、睡眠、步数和周期数据像医疗记录一样受保护。多数情况下并非如此。在美国，主要的医疗隐私法（HIPAA）覆盖医生、医院和保险公司——而不是多数消费类 App 和可穿戴设备。本页用监管机构自己的执法行动解释谁能看到可穿戴数据以及存在哪些保护。本页是一般信息，不是法律建议。

## 一览

| 问题 | 简短回答 |
| --- | --- |
| HIPAA 覆盖我的健身追踪器吗？ | 通常不。HIPAA 覆盖"受监管实体"（临床医生、保险公司），而非多数消费 App。 |
| App 能分享我的数据吗？ | 许多已经分享给分析和广告公司，有时与自己的承诺相悖。 |
| 在美国谁来监管？ | 主要是 FTC，依据其反欺骗权限和健康数据泄露通知规则。 |
| 最近有什么变化？ | FTC 于 2024 年更新了健康数据泄露通知规则，以更清楚地覆盖健康 App。 |
| 我能做什么？ | 查看权限、限制广告/分析分享，并优先选择数据做法清晰的 App。 |

## HIPAA 的空白

美国健康隐私法 HIPAA 适用于"受监管实体"——医疗服务提供者、健康计划和清算机构——及其业务伙伴。你自己购买的健身手环、睡眠 App 或经期追踪器通常不是受监管实体，因此你在其中记录的数据得不到 HIPAA 保护。同一个在医生病历中受保护的读数，在消费 App 中可能不受保护。

## 执法揭示了什么：Flo 案

最清楚的美国例子是 FTC 对 Flo Health 的行动。其 Flo Period & Ovulation Tracker 使用者超过 1 亿。

- FTC 指控，尽管承诺隐私，Flo 把敏感数据——包括某用户已怀孕的"app 事件"——分享给包括 Facebook 和 Google 的分析部门、AppsFlyer 和 Flurry 在内的分析和营销公司，并未限制它们如何使用。
- 直到 2019 年 2 月一篇新闻报道引发数百起投诉，Flo 才停止。
- 2021 年的和解要求 Flo 在分享健康数据前获得明确同意、进行独立隐私审查，并告知受影响用户并让第三方销毁已分享的数据。
- 两名委员认为 FTC 还应依据**健康数据泄露通知规则**起诉 Flo，该规则要求某些健康 App 在未经授权披露后通知用户。

## 健康数据泄露通知规则

健康数据泄露通知规则要求不受 HIPAA 覆盖的个人健康记录供应商及相关实体，在未加保护的健康数据被未经授权披露时通知用户（和 FTC）。在回应 Flo 案的意见时，FTC 表示正在审查该规则如何适用于 App；随后更新了该规则（2024 年定稿），明确其覆盖健康和保健 App，并把未经授权的数据分享视为可报告的"泄露"。

## 主要研究与执法行动

| 项目 | 设计或行动 | 报告的结果 | 主要局限 |
| --- | --- | --- | --- |
| Huckvale 2019 | 对 36 款排名靠前的抑郁和戒烟应用做流量分析 | 36 款中 25 款有隐私政策；在 33 款中检测到向第三方传输数据；多数传输到 Google 和 Facebook，向 Google 发送数据的 28 款中只有 12 款、向 Facebook 发送的 12 款中只有 6 款披露了这一点。[^huc] | 是心理健康和戒烟应用，不是可穿戴设备；2018 年的快照。 |
| Grundy 2019 | 对 24 款药物相关应用做网络分析 | 24 款中 19 款（79%）共享用户数据；55 个实体收到数据；第三方宣称可以与 216 个“第四方”共享数据；有些公司能够汇总并重新识别数据。[^gru] | 药物类应用；样本小。 |
| Rocher 2019 | 重新识别的统计建模 | 估计在任何使用 15 项人口统计属性的数据集中，99.98% 的美国人可被正确重新识别。[^roc] | 基于人口统计数据的模型，不是健康应用；说明“匿名化”不是保证。 |
| FTC 诉 Flo Health（2021） | 联邦和解 | 见上文：与隐私承诺相反，把怀孕相关应用事件分享给分析和广告公司。[^ftc] | 和解，不承认责任。 |
| FTC 诉 GoodRx（2023） | 首次执行《健康数据泄露通知规则》 | GoodRx 同意支付 150 万美元民事罚款，原因是未报告向 Facebook、Google 等披露健康数据的未授权行为。[^fh] | 不是可穿戴公司；显示该规则的适用范围。 |
| FTC 诉 Premom（2023） | 关于一款生育应用的和解 | Premom 的所有者同意停止共享数据并支付 20 万美元，原因是向第三方分享敏感数据且未通知消费者。[^fh] | 罚款金额小。 |
| 更新后的《健康数据泄露通知规则》（2024 年 4 月 26 日） | 最终规则 | 明确该规则涵盖不受 HIPAA 管辖的健康应用和联网设备，包括健身追踪器以及睡眠、生育和健身数据；委员会以 3 比 2 表决通过，两名委员持异议，认为超出法定权限。[^fh] | 2025 年政府更替后的状况本页未核实。 |
| 华盛顿州《我的健康我的数据法》（2023） | 州法律 | 美国第一部专门保护 HIPAA 之外健康数据的隐私法；收集和分享需要同意，并通过州消费者保护法设有私人诉讼权；受监管实体须自 2024 年 3 月 31 日起遵守。[^wa] | 单一州；其他州不同。 |
| Frasco 诉 Flo Health（2025） | 私人集体诉讼；Meta 是剩余被告 | 联邦陪审团 2025 年 8 月裁定 Meta 未经同意从 Flo 应用收集数据，违反加州《侵犯隐私法》；Flo、Google 和 Flurry 已和解；Meta 表示不同意并将考虑法律选项；法官 2025 年 9 月驳回 Meta 推翻裁决的请求。[^ars][^rec] | 仅是依据一部州法律的裁决；上诉状况未核实。 |

## 争议与悬而未决的问题（补充）

- **政策与实际做法。** 在上述研究中，应用向第三方发送了其政策中没有提及的数据，所以读隐私政策并不是可靠的指南。[^huc][^gru]
- **匿名化。** 重新识别模型表明，当其他属性仍在时，去掉姓名并不够。[^roc]
- **谁来执法？** 联邦执法依靠 FTC 的欺诈和泄露通知权力，华盛顿等州法律增加了私人诉讼，两名 FTC 委员认为 2024 年规则越权。[^fh][^wa]
- **针对可穿戴设备的证据很少。** 这里引用的实证研究多数考察的是健康和心理健康应用，而不是腕部可穿戴设备或智能戒指。

## 实用隐私步骤

- 查看设备或 App 与广告和分析伙伴分享什么，并尽量关闭。
- 对特别敏感的数据（生殖健康、心理健康、位置）要谨慎。
- 优先选择在设备本地存储数据、或提供清晰删除和导出的产品。
- 记住隐私政策可能改变，"去标识化"的数据有时可被重新识别。

## 争议与悬而未决的问题

- **范围。** 许多消费健康数据仍处于 HIPAA 和明确的 FTC 规则之外。
- **重新识别。** "匿名"的健康和位置数据有时可被重新关联到个人。
- **生殖数据。** 在 2022 年美国堕胎法变化后，存储的周期和位置数据的法律风险受到新的关注。
- **各国差异。** 各国规则差异很大；本页描述的是美国情况。

## 证据小结

| 论断 | 依据 |
| --- | --- |
| 多数消费可穿戴/App 数据不受 HIPAA 覆盖 | 美国法律（HIPAA 范围） |
| 一款主流经期 App 把生殖数据分享给广告/分析公司 | FTC/Flo 2021 |
| FTC 可对欺骗性健康数据分享采取行动 | FTC 执法 |
| 健康数据泄露通知规则被更新以覆盖健康 App | FTC，2024 年更新 |

本页在临床证据上未分级，因为它关乎隐私和法律，而非健康干预。

## 局限

本页不提供剂量、滴定方案、注射或植入技术、制备步骤或购买渠道。本页是关于数据隐私的一般信息，不是法律建议，且主要描述美国框架。

## 另见

- [量化自我概览](/zh-cn/quantified-self/)
- [月经与生育追踪](/zh-cn/quantified-self/cycle-tracking/)
- [消费级可穿戴设备](/zh-cn/quantified-self/consumer-wearables/)
- [家庭血液检测](/zh-cn/quantified-self/home-blood-tests/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)

## 开放问题

- **到底谁受保护？** 大多数消费级可穿戴数据不受医疗隐私法（如 HIPAA）约束；用户的设想与法律实际保护之间差距仍很大。
- **数据能真正去标识化吗？** 位置、心率和周期模式可能可被重新识别；匿名化的可靠程度存在争议。
- **被收购或泄露时会怎样？** 公司被出售或数据泄露时健康数据的去向，往往只由可随时更改的隐私政策约束。

[^huc]: Huckvale K 等，JAMA Netw Open 2019;2:e192542。
[^gru]: Grundy Q 等，BMJ 2019;364:l920。
[^roc]: Rocher L 等，Nat Commun 2019;10:3069。
[^ftc]: FTC，Flo Health 案件材料（见上文来源）。
[^fh]: Landi H，Fierce Healthcare，2024 年 4 月 26 日，“FTC finalizes changes to data privacy rule to step up scrutiny of digital health apps”。
[^wa]: 华盛顿州总检察长办公室，“Protecting Washingtonians' Personal Health Data and Privacy”（我的健康我的数据法常见问题）。
[^ars]: Brodkin J，Ars Technica，2025 年 8 月 5 日，“Meta illegally collected data from Flo period and pregnancy app, jury finds”。
[^rec]: The Record from Recorded Future News，2025 年 9 月 17 日，“Judge rejects Meta attempt to overturn Flo privacy verdict”。
