---
title: "仿生胰腺与自动胰岛素输注"
titleZh: "仿生胰腺与自动胰岛素输注"
description: "根据葡萄糖传感器数据自动给胰岛素的闭环系统：从双激素原型到获 FDA 许可的 iLet，以及关键随机试验。本页不是医疗建议。"
entityType: "topic"
domain: "bionic"
aliases:
  - "bionic pancreas"
  - "artificial pancreas"
  - "automated insulin delivery"
  - "AID"
  - "closed-loop insulin"
  - "hybrid closed loop"
  - "iLet"
evidenceLevel: "A"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
invasiveness: "minimally"
regulatoryStatus: "美国：混合闭环系统自 2016 年起获批（MiniMed 670G，PMA）；给药算法作为 21 CFR 862.1356 下的 II 类控制器管理；iLet 于 2023 年 5 月获得许可。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/20393188/"
    title: "El-Khatib FH et al. (2010). A bihormonal closed-loop artificial pancreas for type 1 diabetes. Sci Transl Med 2(27):27ra27 doi:10.1126/scitranslmed.3000619"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24931572/"
    title: "Russell SJ et al. (2014). Outpatient glycemic control with a bionic pancreas in type 1 diabetes. N Engl J Med 371(4):313-325 doi:10.1056/NEJMoa1314474"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28007348/"
    title: "El-Khatib FH et al. (2017). Home use of a bihormonal bionic pancreas versus insulin pump therapy in adults with type 1 diabetes: a multicentre randomised crossover trial. Lancet 389(10067):369-380 doi:10.1016/S0140-6736(16)32567-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27629148/"
    title: "Bergenstal RM et al. (2016). Safety of a Hybrid Closed-Loop Insulin Delivery System in Patients With Type 1 Diabetes. JAMA 316(13):1407-1408 doi:10.1001/jama.2016.11708"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31618560/"
    title: "Brown SA et al. (2019). Six-Month Randomized, Multicenter Trial of Closed-Loop Control in Type 1 Diabetes. N Engl J Med 381(18):1707-1717 doi:10.1056/NEJMoa1907863"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36170500/"
    title: "Bionic Pancreas Research Group et al. (2022). Multicenter, Randomized Trial of a Bionic Pancreas in Type 1 Diabetes. N Engl J Med 387(13):1161-1172 doi:10.1056/NEJMoa2205225"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36173238/"
    title: "Lynch J et al. (2022). The Insulin-Only Bionic Pancreas Pivotal Trial Extension Study: A Multi-Center Single-Arm Evaluation of the Insulin-Only Configuration of the Bionic Pancreas in Adults and Youth with Type 1 Diabetes. Diabetes Technol Ther 24(10):726-736 doi:10.1089/dia.2022.0341"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/pma.json?search=pma_number:P160017&sort=decision_date:asc&limit=1"
    title: "openFDA PMA record P160017: MiniMed 670G System (Medtronic MiniMed), approved 28 Sep 2016"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN190034"
    title: "FDA De Novo DEN190034: Control-IQ Technology (Tandem Diabetes Care), interoperable automated glycemic controller, 21 CFR 862.1356, granted 13 Dec 2019"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K220916"
    title: "openFDA 510(k) record K220916: iLet Dosing Decision Software (Beta Bionics), 19 May 2023"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K223846"
    title: "openFDA 510(k) record K223846: iLet ACE Pump (Beta Bionics), 19 May 2023"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:QJI"
    title: "openFDA classification: Interoperable Automated Glycemic Controller (QJI), Class 2, 21 CFR 862.1356"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=applicant:%22beta+bionics%22&limit=20"
    title: "openFDA 510(k) records for applicant Beta Bionics (2023 to 2026)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 13
---
"仿生胰腺"或自动胰岛素输注（AID）系统把连续葡萄糖监测仪（CGM）、胰岛素泵和给药算法连在一起，由设备而不是患者本人决定大部分胰岛素剂量。对于自身胰腺已不能分泌胰岛素的 1 型糖尿病患者，它用一台可穿戴机器替代了部分丧失的器官功能。本页介绍技术和试验，不提供任何胰岛素剂量或设置，也不是糖尿病管理指南。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| 它做什么？ | 读取 CGM 数据并自动调整胰岛素输注。 | |
| 有效吗？ | 大型 RCT 显示血糖控制优于标准治疗。 | A |
| 全自动吗？ | 还不是：多数系统需要输入餐食信息；iLet 只需餐食通告，无需计算碳水。 | A |
| 获批了吗？ | 在美国是：首个混合闭环系统 2016 年获批；iLet 2023 年获得许可。 | |
| 主要风险 | 仍可能发生严重低血糖和酮症酸中毒；试验中发生率低。 | A |

## 历史

| 年份 | 里程碑 |
| --- | --- |
| 2010 | El-Khatib 等在 11 名 1 型糖尿病患者中、通过 27 小时住院实验测试了双激素（胰岛素加胰高血糖素）闭环系统。 |
| 2014 | Russell 等（*NEJM*）：可穿戴双激素"仿生"胰腺与胰岛素泵治疗在院外对比 5 天，纳入 20 名成人和 32 名青少年。 |
| 2016 | FDA 批准美敦力 MiniMed 670G 混合闭环系统（PMA P160017，2016 年 9 月 28 日），适用于 14 岁及以上人群；Bergenstal 等报告了其关键安全性研究。 |
| 2017 | El-Khatib 等（*Lancet*）：11 天居家交叉试验；仿生胰腺只用参与者体重进行初始化。 |
| 2019 | Brown 等（*NEJM*）：6 个月闭环控制 RCT。FDA 于 2019 年 12 月 13 日授予 De Novo DEN190034（Tandem Control-IQ），设立"可互操作自动血糖控制器"类别。 |
| 2022 | 仿生胰腺研究组（*NEJM*）：在 326 名 6 至 79 岁人群中进行 13 周的纯胰岛素仿生胰腺 RCT。 |
| 2023 | FDA 于 2023 年 5 月 19 日许可 Beta Bionics 的 iLet ACE 泵（K223846）和 iLet 给药决策软件（K220916）。 |

## 工作原理

CGM 每隔几分钟报告一次血糖。算法利用这些读数通过胰岛素泵调整胰岛素输注（Russell 2014）。"混合"系统自动输注基础胰岛素，但要求用户输入餐食碳水。仿生胰腺的设计更进一步：只用体重初始化，所有剂量都由它决定，只需餐食通告（BPRG 2022）。双激素版本除用胰岛素降糖外，还用胰高血糖素升糖（El-Khatib 2010；2017）。

## 关键试验

| 试验 | 设计与规模 | 主要结果 |
| --- | --- | --- |
| Russell 2014，*NEJM* | 交叉，5 天，20 名成人和 32 名青少年 | 成人：第 1 天后 CGM 平均血糖 133 对 159 mg/dL，低血糖时间更少（4.1% 对 7.3%）。 |
| El-Khatib 2017，*Lancet* | 居家交叉，11 天，39 名成人完成 | 血糖控制优于常规泵或传感器增强泵；恶心更多；无严重不良事件。 |
| Brown 2019，*NEJM* | RCT，6 个月，168 名 14 至 71 岁患者 | 目标范围内时间从 61% 升至 71%，对照组为 59%（差 11 个百分点）。 |
| BPRG 2022，*NEJM* | RCT，13 周，219 人用仿生胰腺对 107 人标准治疗 | HbA1c 从 7.9% 降至 7.3%，对照组维持 7.7%；低于 54 mg/dL 的时间非劣效；无酮症酸中毒。 |
| Lynch 2022，*Diabetes Technol Ther* | 延伸研究，标准治疗组转用仿生胰腺，90 人 | HbA1c 下降 0.55 个百分点，目标范围内时间上升 12 个百分点；两次严重低血糖和一次酮症酸中毒。 |

## 监管

- **美国。** MiniMed 670G 混合闭环系统于 2016 年通过 PMA 获批。自 2019 年 De Novo 起，与兼容泵和 CGM 配合工作的给药算法属 II 类"可互操作自动血糖控制器"（21 CFR 862.1356，产品代码 QJI）。iLet 的软件和泵于 2023 年通过 510(k) 获得许可。
- 本页未核查其他地区。

## 产业概况

- 美敦力、Tandem Diabetes Care 和 Beta Bionics 出现在本页引用的 FDA 记录中。2023 年之后 Beta Bionics 的泵和软件继续获得许可（openFDA）。
- iLet 背后的学术仿生胰腺研究来自 Russell 和 El-Khatib 团队（Russell 2014；El-Khatib 2017）。

## 争议与风险

- **严重低血糖。** BPRG 2022 中仿生胰腺组为每 100 人年 17.7 次，标准治疗组为 10.8 次；差异不显著（P = 0.39）。
- **胰高血糖素副作用。** 双激素系统引起的恶心多于常规治疗（El-Khatib 2017）。
- **试验时间短。** 多数 RCT 只持续数周到数月；El-Khatib 2017 呼吁开展更大、更长的研究。
- **依赖设备。** 剂量决定取决于算法收到的 CGM 数据以及泵是否正常输注胰岛素。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| AID 改善 1 型糖尿病血糖控制 | A | 多项多中心 RCT |
| 纯胰岛素仿生胰腺比标准治疗更能降低 HbA1c | A | BPRG 2022 |
| 双激素系统在家中改善控制 | A | 交叉 RCT（El-Khatib 2017） |
| 长期结局（并发症、死亡率） | 未确立 | 试验时间太短 |

等级依据本站的[证据等级](/zh-cn/overview/evidence-and-safety/)。

## 未解问题

- 全闭环系统能否完全取消餐食通告？
- 稳定的胰高血糖素制剂能否让双激素系统变得实用？
- 试验中的血糖改善能否转化为更少的长期并发症？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤，也不提供购买渠道。本页不提供胰岛素剂量、泵设置或算法目标值。糖尿病治疗决定应由临床医生作出。

## 另见

- [仿生](/zh-cn/bionic/)
- [连续血糖监测](/zh-cn/quantified-self/cgm/)
- [人工耳蜗](/zh-cn/bionic/cochlear-implants/)
- [医疗免责声明](/zh-cn/disclaimer/)
- [闭环胰岛素输注（人工胰腺）与连续血糖监测：随机试验证据](/zh-cn/studies/closed-loop-insulin-delivery/)
