---
title: "身体成分：DEXA 与 BIA"
titleZh: "身体成分：DEXA 与 BIA"
description: "DXA 扫描、生物电阻抗秤和 MRI 如何估算脂肪与瘦体重，BIA 与 DXA 的一致性如何，以及为何肥胖定义不再只看 BMI。本页不是医疗建议。"
entityType: "comparison"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "DEXA"
  - "DXA"
  - "BIA"
  - "Bioelectrical impedance"
  - "Body fat percentage"
  - "Visceral fat"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
  - extend
maturity: "commercial"
regulatoryStatus: "美国：根据 FDA 分类数据库，身体成分分析仪属于 21 CFR 870.2770 下的 II 类器械（代码 MNW、豁免的 PUH、OAC、OMV）。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/28625918/"
    title: "Shepherd JA et al. (2017). Body composition by DXA. Bone 104:101-5"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15380917/"
    title: "Kyle UG et al. (2004). Bioelectrical impedance analysis, part I: review of principles and methods. Clin Nutr 23:1226-43"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28987018/"
    title: "Ramírez-Vélez R et al. (2018). Validation of multi-frequency BIA versus DXA to measure body fat percentage in overweight/obese Colombian adults. Am J Hum Biol 30"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/42105645/"
    title: "Tang HK et al. (2026). The agreement between body composition indices measured by DXA and BIA in adults. J Clin Densitom 29:101713"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29581385/"
    title: "Borga M et al. (2018). Advanced body composition assessment: from body mass index to body composition profiling. J Investig Med 66:1-9"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28238606/"
    title: "Schousboe JT et al. (2017). Comparison of associations of DXA and CT visceral adipose tissue measures with insulin resistance, lipid levels, and inflammatory markers. J Clin Densitom 20:256-64"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39824205/"
    title: "Rubino F et al. (2025). Definition and diagnostic criteria of clinical obesity (Lancet Commission). Lancet Diabetes Endocrinol 13:221-62"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30312372/"
    title: "Cruz-Jentoft AJ et al. (2019). Sarcopenia: revised European consensus on definition and diagnosis (EWGSOP2). Age Ageing 48:16-31"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=device_name:%22body+composition%22"
    title: "openFDA device classification API: body composition analyzers (21 CFR 870.2770)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/20054195/"
    title: "Bosy-Westphal A et al. (2008). Accuracy of bioelectrical impedance consumer devices for measurement of body composition in comparison to whole body magnetic resonance imaging and dual X-ray absorptiometry. Obes Facts 1:319-24"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36853902/"
    title: "Dzator S et al. (2023). Agreement Between Dual-Energy X-ray Absorptiometry and Bioelectric Impedance Analysis for Assessing Body Composition in Athletes: A Systematic Review and Meta-Analysis. Clin J Sport Med 33:557-568"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30297760/"
    title: "Ward LC (2019). Bioelectrical impedance analysis for body composition assessment: reflections on accuracy, clinical utility, and standardisation. Eur J Clin Nutr 73:194-199"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 8
---

体重和 BMI 不能说明一个人身上有多少是脂肪、肌肉、骨骼或水分。身体成分测量方法试图回答这个问题。本页比较几种主要方法：双能 X 射线吸收法（DXA 或 DEXA）、诊所设备和家用秤中的生物电阻抗分析（BIA），以及定量 MRI，并介绍它们彼此一致的程度。本页不给出目标体脂值，也不给设备排名。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 通常的参考方法是什么？ | 多数临床和研究场景用 DXA；腹内和器官脂肪用 MRI 和 CT。 | 综述 |
| BIA 与 DXA 一致吗？ | 在群体层面高度相关，但个人结果可能相差几个百分点的体脂，偏差随设备、身体部位和人群而变。 | 方法比较研究 |
| 只看 BMI 够吗？ | 2025 年《柳叶刀》委员会表示，BMI 只应作为人群层面的替代指标或筛查工具，脂肪过多应以其他测量确认。 | 专家共识 |
| 家用秤是医疗器械吗？ | 在 FDA 分类中，身体成分分析仪属于 21 CFR 870.2770 下的 II 类器械；部分代码豁免 510(k)。 | FDA 分类数据库 |

## 方法

| 方法 | 测量什么 | 优点 | 局限 |
| --- | --- | --- | --- |
| DXA | 用两种能量的 X 射线区分全身及各部位的骨骼、脂肪和瘦软组织 | 低剂量、快速、可分部位，还能估计内脏脂肪 | 需要扫描仪和受训操作人员；有少量辐射 |
| BIA（单频或多频） | 微弱电流的电阻和电抗，用方程换算成体水分和去脂体重 | 便宜、快速、可在家用 | 依赖按参考人群拟合的方程，也依赖水合状态 |
| 定量 MRI | 通过图像测量脂肪和瘦组织体积，包括内脏脂肪、异位脂肪和肌肉 | 无辐射；能测器官和肌肉脂肪 | 昂贵；可及性有限 |
| CT | 通过图像测组织密度，常用单个腹部层面测内脏脂肪 | 长期以来的内脏脂肪参考方法 | 辐射剂量高于 DXA |

### DXA

Shepherd 等（2017）在纪念 DXA 身体成分测量 30 周年时指出，它在历史上一直被低估使用。他们提到具有代表性的美国参考数据、国际临床骨密度学会的官方指导，以及内脏脂肪等分部位指标。在 MrOS 研究的 1,117 名老年男性中，DXA 测得的内脏脂肪与胰岛素抵抗和 HDL 胆固醇的关联，至少与 CT 测得的内脏脂肪一样强（Schousboe 等 2017）。

### BIA

Kyle 等（2004）的 ESPEN 综述指出，BIA 可以估计没有明显体液或电解质异常者的去脂体重和总体水，但前提是"使用适合人群、年龄或病理的 BIA 方程和既定程序"。综述也指出缺乏标准化方法和质量控制。

### 定量 MRI

Borga 等（2018）在 4,753 名英国生物银行参与者中比较了脂肪参照 MRI 与 DXA。全身脂肪和瘦组织高度一致（相关系数 0.99 和 0.97），但内脏脂肪的一致性弱得多（变异系数超过 20%）。

## BIA 与 DXA 的一致性如何？

| 研究 | 设计 | 主要发现 |
| --- | --- | --- |
| Ramírez-Vélez 等 2018 | 哥伦比亚 48 名超重或肥胖成人；多频 BIA 对照 DXA | 平均体脂为 39.0%（DXA）和 38.3%（BIA）。相关性强（r = 0.92），但差值的 95% 范围约为 −5.0 至 +3.7 个百分点。作者只建议在群体层面使用 BIA。 |
| Tang 等 2026，《J Clin Densitom》 | 456 名健康越南成人；多频 BIA 对照 DXA | BIA 全身体脂低估 6.19 个百分点，去脂体重高估 4.26 kg。瘦体重相关系数 0.95–0.97。躯干和手臂偏差最大。 |

这些研究的共同模式是：高度相关，但存在系统性的、因设备而异的偏差。两项研究都没有测试消费级体重秤。本页没有打开针对任何具体消费级体重秤的独立验证。

## 更多一致性证据

| 研究 | 设计 | 报告的结果 | 主要局限 |
| --- | --- | --- | --- |
| Bosy-Westphal 2008（*Obes Facts*） | 106 名健康成人（正常体重到肥胖）；三种足对足和一种四电极消费级 BIA 设备，与全身 MRI 和 DXA 比较 | 两种双极和一种四电极设备与参照方法一致性良好（r² 0.92–0.96；平均偏差低于 1.5% 体脂和 1 kg 肌肉或瘦体重）；另一种双极设备一致性较差（r² 0.82–0.84；平均偏差约 3% 体脂）。95% 一致性界限四电极设备最窄（−6.59 至 4.61% 体脂），双极设备最宽（最大 −14.54 至 8.58% 体脂）。所有足对足设备对体脂百分比都有系统性偏差，四电极设备没有。[^bw] | 单一实验室；设备为 2008 年产品。 |
| Dzator 2023（*Clin J Sport Med*） | 运动员中 BIA 与 DXA 比较的系统综述和荟萃分析：8 项运动员研究（n = 461），其中 5 项纳入荟萃分析 | BIA 比 DXA 高估去脂体重 2.78 kg（1.38–4.18）；相关性高，但一致性界限宽；综述者不建议在运动员中把 BIA 与 DXA 互换使用，指出 DXA 会使人暴露于低剂量电离辐射，应有医学上的合理性，并认为长期使用 BIA 对运动员是可行的。[^dz] | 仅运动员；合并研究数量少。 |
| Ward 2019（*Eur J Clin Nutr*） | 观点性综述 | 对 BIA 的批评集中在绝对准确性和不同分析仪或方程测量结果不一致上；作者认为其误差与所谓“金标准”方法的误差相差不大，统计上显著但很小的差异可能掩盖实际等效；呼吁统一方案，并对方法间最小临床重要差异达成共识。[^wa] | 观点文章，不是系统综述。 |

## 为什么重要：肥胖和肌少症的定义

- **肥胖。** 2025 年《柳叶刀》委员会（58 名专家）写道，基于 BMI 的指标"既可能低估也可能高估脂肪量"。委员会建议 BMI 只用作人群层面的替代指标，用于流行病学或筛查；脂肪过多应在可行时用直接体脂测量确认，或至少用一项人体测量指标确认，如腰围、腰臀比或腰高比。BMI 超过 40 时，可以直接认定脂肪过多。委员会以器官功能障碍而不只是体型来定义"临床肥胖"。
- **肌少症。** 欧洲共识 EWGSOP2（2019）把低肌力放在首位，并以检出低肌肉量或低肌肉质量来确认诊断。实际中，肌肉量要靠身体成分方法来测。

## 监管

**美国。** 在 FDA 分类数据库中，身体成分分析仪属于 21 CFR 870.2770 下的 II 类器械。产品代码包括 MNW（身体成分分析仪）、PUH（同类，豁免 510(k)）、OAC（空气置换体积描记仪）和 OMV（超声）。DXA 扫描仪属于 X 射线设备，也受辐射安全规定约束，本页未审查。

**其他地区。** 没有打开欧盟、TGA 或泰国 FDA 的文件。

## 产业与商业格局

BIA 内置于家用秤、部分智能手表和诊所分析仪中。DXA 身体成分扫描由医院和面向健身、长寿客户的独立扫描诊所提供。没有打开市场数据。不列价格。

## 争议与风险

- **精密不等于准确。** 一台秤可能给出一致的数字，却对某个人一贯偏差。
- **水合状态。** BIA 依赖体内水分。Kyle 等把其有效性限定在没有明显体液异常的人。
- **设备之间比较。** 不同 BIA 设备、不同厂商 DXA 扫描仪得到的数值不能互换。
- **内脏脂肪数字。** 家用设备报告的内脏脂肪指数没有查到验证。即使 MRI 和 DXA 在内脏脂肪上也有很大分歧（Borga 2018）。
- **电极布局。** 在一项消费级设备比较中，足对足秤显示出系统性偏差，一致性界限比四电极设备宽，因此设备类型很重要（Bosy-Westphal 2008）。
- **分歧有多大？** 综述者意见不一：一项运动员荟萃分析不建议把 BIA 与 DXA 互换使用（Dzator 2023），而一篇观点性综述认为 BIA 的误差与参照方法相差不大，并呼吁就临床上有意义的差异达成共识（Ward 2019）。

## 证据小结

| 论断 | 等级 | 依据 |
| --- | --- | --- |
| DXA 与 MRI 在全身脂肪和瘦体重上高度一致 | 方法比较证据 | Borga 2018 |
| BIA 与 DXA 在群体层面相关，但有设备特异性偏差 | 方法比较证据 | Ramírez-Vélez 2018、Tang 2026 |
| DXA 内脏脂肪与心血管代谢指标的关联不弱于 CT | B（横断面） | Schousboe 2017 |
| BMI 会错误判断个人的脂肪量 | 专家共识 | 《柳叶刀》委员会 2025 |

等级采用本维基的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 局限

本页不提供剂量、滴定方案、注射或植入技术、制备步骤或购买渠道。不给体脂目标、饮食或训练计划，也不给设备排名。

## 另见

- [自我量化概览](/zh-cn/quantified-self/)
- [抗阻训练](/zh-cn/lifestyle/resistance-training/)
- [居家血液检测与生物标志物套餐](/zh-cn/quantified-self/home-blood-tests/)
- [GLP-1 受体激动剂](/zh-cn/peptides/glp-1-agonists/)
- [全身 MRI 筛查](/zh-cn/quantified-self/whole-body-mri/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)

[^bw]: Bosy-Westphal A 等，Obes Facts 2008;1:319–324。
[^dz]: Dzator S 等，Clin J Sport Med 2023;33:557–568。
[^wa]: Ward LC，Eur J Clin Nutr 2019;73:194–199。
