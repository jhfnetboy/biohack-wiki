---

title: "胰岛素抵抗与 HOMA-IR"
titleZh: "胰岛素抵抗与 HOMA-IR"
description: "胰岛素抵抗意味着什么、荟萃分析中 HOMA-IR 预测什么（糖尿病、高血压、非致命 MACE），以及为何实验室指数不是独立诊断或治疗目标。本页不是医疗建议。"
entityType: "topic"
domain: "biochemical"
domains:
  - "biochemical"
aliases:
  - "HOMA-IR"
  - "insulin sensitivity"
  - "metabolic syndrome"
  - "hyperinsulinemia"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "HOMA-IR is a calculated index from fasting insulin and glucose, not a regulated drug or device claim."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/36181637/"
    title: "González-González JG et al. (2022). HOMA-IR as a predictor of health outcomes: systematic review and meta-analysis. High Blood Press Cardiovasc Prev 29(6):547-564"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35909522/"
    title: "Yan H et al. (2022). GLP-1 RAs and SGLT-2 inhibitors for IR in NAFLD: network meta-analysis. Front Endocrinol (Lausanne) 13:923606"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/3899825/"
    title: "Matthews DR et al. (1985). Homeostasis model assessment: insulin resistance and beta-cell function from fasting plasma glucose and insulin. Diabetologia 28(7):412-9"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15161807/"
    title: "Wallace TM et al. (2004). Use and abuse of HOMA modeling. Diabetes Care 27(6):1487-95"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35777578/"
    title: "Fernandes BS et al. (2022). Insulin resistance in depression: large meta-analysis of metabolic parameters. Neurosci Biobehav Rev 139:104758"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34919135/"
    title: "Patikorn C et al. (2021). Intermittent fasting umbrella review (includes HOMA-IR associations). JAMA Netw Open 4(12):e2139558"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34836329/"
    title: "Veronese N et al. (2021). Magnesium and glucose/insulin-sensitivity parameters. Nutrients 13(11)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/26378978/"
    title: "Zinman B et al. (2015). EMPA-REG OUTCOME (outcome-proven T2DM therapy context). N Engl J Med 373(22):2117-28"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30415628/"
    title: "Bhatt DL et al. (2019). REDUCE-IT (triglyceride/CV risk context). N Engl J Med 380(1):11-22"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31642874/"
    title: "Sniderman AD et al. (2019). ApoB particles and CVD narrative review. JAMA Cardiol 4(12):1287-1295"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/search?term=HOMA-IR"
    title: "ClinicalTrials.gov search: HOMA-IR (checked 10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37974258/"
    title: "Deng M et al. (2023). Treatment regimens for NAFLD with T2DM: Bayesian network meta-analysis of RCTs. BMC Med 21(1):447"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34407851/"
    title: "Zhao H et al. (2021). Oral insulin sensitizers in PCOS: network meta-analysis (metformin, TZDs, inositol, berberine). Reprod Health 18(1):171"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 18
---
胰岛素抵抗意味着组织对胰岛素反应较差，常伴有给定血糖下更高的空腹胰岛素。HOMA-IR 是由空腹血糖与胰岛素算出的简单指数，用于研究与部分诊所。本页介绍汇总研究认为 HOMA-IR 预测什么。不是治疗方案，也不给“可黑客”的切点。

## 一览

| 问题 | 简短答案 | 证据 |
| --- | --- | --- |
| 更高 HOMA-IR 预测糖尿病吗？ | 是（一项荟萃分析 HR 1.87）。 | 荟萃分析 |
| 预测高血压/非致命 MACE？ | 是（HR 1.35 与 1.46）。 | 荟萃分析 |
| 预测心血管或癌症死亡？ | 该荟萃分析未显示。 | 荟萃分析 |
| HOMA 历史上是什么？ | 1985 年由空腹血糖+胰岛素反馈模型提出；相对钳夹验证但精度有限。 | 方法学论文 |

## HOMA 简史

Matthews 等（1985）提出稳态模型评估（HOMA）：空腹血糖与胰岛素（或 C 肽）代入反馈模型，得到胰岛素抵抗与 β 细胞功能估计。相对钳夹，HOMA-IR 与正糖钳夹估计相关（该文 Rs ≈ 0.88），但变异系数约 30%。Wallace、Levy 与 Matthews（2004）综述“使用与滥用”：在胰岛素检测稳健时，HOMA 适合队列与流行病学；不宜孤立当作 β 细胞功能替代，也不宜作为个体“优化”目标而脱离临床语境。近似公式比计算机模型更常用。

## 证据
- **Deng 等（2023）。** NAFLD 合并 T2DM 多药类治疗的贝叶斯网络荟萃（24 项 RCT，1 589 人）。GLP-1 受体激动剂在肝脂肪、血糖、体重与胰岛素抵抗指标上排名靠前；作者对该 NMA 中达格列净与吡格列酮的血糖控制及利拉鲁肽用于腹型肥胖减重给出较高把握。与 Yan 2022 GLP-1 vs SGLT2 IR 网络互补——标签代谢药证据，**不是**长寿堆叠。**不复述方案用量。**
- **Yan 等（2022）。** 25 项 RCT（1 595 名 NAFLD）网络荟萃：GLP-1 RA 与 SGLT-2 抑制剂 vs 对照对胰岛素抵抗与代谢标志。平均约 29 周后，GLP-1 RA 改善 HOMA-IR、内脏脂肪、体重、空腹血糖与甘油三酯；纳入的 NAFLD 集合中 SGLT-2 对上述 IR 焦点指标无统计学显著改善；网络对比中 GLP-1 RA 在内脏脂肪与甘油三酯上优于 SGLT-2。标签代谢药的 IR 终点框架——非长寿主张。


- **González-González 等（2022）。** 38 项研究，215,878 人。更高 HOMA-IR 与新发 T2DM（HR 1.87）、非致命 MACE（HR 1.46）与高血压（HR 1.35）相关。癌症死亡与致命 MACE 无关联；癌症发病、血脂异常与 NASH 数据不足。
- 相关文献把胰岛素抵抗指标与抑郁代谢谱联系（Fernandes 2022），生活方式荟萃亦常把 HOMA-IR 当结局（Patikorn 2021）。
- **方法学注释。** 钳夹仍是研究金标准；HOMA 用单次空腹样本换取可操作性。空腹胰岛素检测方法不同，切点并不通用——Wallace 2004 强调这一点。

## 机制笔记

胰岛素抵抗是组织水平反应低下、在给定血糖下代偿性升高胰岛素。HOMA 把空腹稳态压成指数；它不能区分肝与肌抵抗，也不能像 OGTT/钳夹那样追踪餐后动态。

## 未决问题

- 非专科随访的实用标记（HOMA-IR、OGTT、CGM 模式）何者更合适
- SGLT2/GLP-1 硬结局获益与胰岛素抵抗构念、体重与血糖本身的关系

- **Zhao 等（2021）。** PCOS 口服胰岛素增敏剂网络荟萃（22 项 RCT；n=1,079），比较二甲双胍、噻唑烷二酮、肌醇与小檗碱等类别。主要信号：肌醇（myo + D-chiro）与二甲双胍+TZD 联合在 HOMA-IR 与总睾酮上似优于单用二甲双胍；肌醇联合尤其有利于月经恢复；TZD（±二甲双胍）在血脂上优于单用二甲双胍。属**PCOS 特异 NMA**——非一般人群胰岛素抵抗治疗算法，亦非单用小檗碱背书；另见[小檗碱](/zh-cn/biochemical/metabolic/berberine/)（PMID: 34407851）。

## 争议

- **不是诊断。** 胰岛素抵抗综合征与糖尿病需要临床标准；HOMA-IR 是研究/临床辅助。
- **“优化 HOMA”补充剂** 往往缺少 EMPA-REG 或 REDUCE-IT 类硬结局试验。
- **检测变异。** 空腹胰岛素检测方法不同；切点并不通用。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| PCOS 口服胰岛素增敏剂 NMA（含小檗碱类） | B | Zhao 2021 |
| 更高 HOMA-IR 预测 T2DM、HTN、非致命 MACE | B | González-González 2022 |
| HOMA 与钳夹 IR 相关（但不精确） | B | Matthews 1985；Wallace 2004 |
| HOMA-IR 是可用补充剂“优化”以改善生存的治疗目标 | 不支持 | — |

## 限度

不提供切点、补充剂堆叠或胰岛素增敏方案。

## 另见

- [SGLT2 抑制剂](/zh-cn/biochemical/metabolic/sglt2-inhibitors/)
- [GLP-1 代谢概览](/zh-cn/biochemical/metabolic/glp1-metabolic-overview/)
- [ApoB 与血脂](/zh-cn/biochemical/metabolic/apob-lipids/)
- [代谢健康总览](/zh-cn/biochemical/metabolic/)
- [糖尿病预防计划（DPP）：生活方式对比二甲双胍，15 年随访](/zh-cn/trials/diabetes-prevention-program/)
