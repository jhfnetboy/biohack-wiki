---
title: "居家血液检测与生物标志物套餐"
titleZh: "居家血液检测与生物标志物套餐"
description: "直接面向消费者的检验套餐和居家采样：美国实验室规则如何适用，自采血与静脉采血相比如何，以及健康体检试验显示了什么。本页不是医疗建议。"
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "Direct-to-consumer testing"
  - "DTC lab testing"
  - "DTCT"
  - "Biomarker panel"
  - "Longevity blood panel"
evidenceLevel: "A"
layer: "observe"
goals:
  - restore
  - extend
maturity: "commercial"
regulatoryStatus: "美国：实验室需要 CLIA 认证；FDA 2024 年把实验室自建检测作为器械监管的规则于 2025 年 3 月 31 日被法院撤销，并于 2025 年 9 月 19 日正式恢复原条文。"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/30699470/"
    title: "Krogsbøll LT et al. (2019). General health checks in adults for reducing morbidity and mortality from disease. Cochrane Database Syst Rev 1:CD009009"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34421490/"
    title: "Orth M (2021). Direct to Consumer Laboratory Testing (DTCT): Opportunities and Concerns. EJIFCC 32(2):209-15"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39964351/"
    title: "Orth M et al. (2025). Direct-to-Consumer Testing: Benefits and Concerns of Commercially Accessed Laboratory Tests. Clin Chem 71:652-63"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40582631/"
    title: "Schröder D et al. (2025). Laboratory results and pain in self-sampled capillary blood versus venous blood sampling: systematic review and meta-analysis. Clin Biochem 138:110965"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22424236/"
    title: "Chen R et al. (2012). Personal omics profiling reveals dynamic molecular and medical phenotypes. Cell 148:1293-307"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28714965/"
    title: "Price ND et al. (2017). A wellness study of 108 individuals using personal, dense, dynamic data clouds. Nat Biotechnol 35:747-56"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/ivd-regulatory-assistance/clinical-laboratory-improvement-amendments-clia"
    title: "FDA. Clinical Laboratory Improvement Amendments (CLIA)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/in-vitro-diagnostics/laboratory-developed-tests"
    title: "FDA. Laboratory Developed Tests (status of the 2024 final rule, vacated 31 Mar 2025)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/in-vitro-diagnostics/home-use-tests"
    title: "FDA. Home Use Tests"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29768246/"
    title: "Lackner KJ et al. (2018). The Theranos saga and the consequences. Clin Chem Lab Med 56:1395-6"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27191700/"
    title: "Ioannidis JPA (2016). Stealth Research and Theranos: Reflections and Update 1 Year Later. JAMA 316:389-90"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 7
---

居家和直接面向消费者（DTC）的血液检测，让人们无需临床医生发起就能订购实验室检验套餐，通常在家用指尖采血或上臂采血装置采样，或到合作实验室抽血。长寿和"优化"类服务销售包含几十项指标、定期重复的大型套餐。本页介绍这些检测在美国如何监管、居家采集的样本与标准静脉采血相比如何，以及随机证据对广泛检测健康人怎么说。本页不解读任何指标，也不推荐任何套餐。

## 一览

| 问题 | 简短回答 | 证据 |
| --- | --- | --- |
| DTC 实验室受监管吗？ | 在美国，实验室本身必须获得 CLIA 认证。FDA 是否审查检测本身取决于产品；2024 年规则被撤销后，多数实验室自建检测不经 FDA 审查。 | FDA 页面 |
| 指尖血和静脉血一样好吗？ | 对许多检测项目，结果高度相关（合并 r = 0.89），但异质性非常高。 | 26 项研究的荟萃分析 |
| 对健康成人做广泛体检能救命吗？ | 约 25 万人的随机试验发现，对总死亡率、癌症死亡率或心血管死亡率几乎没有影响。 | A（Cochrane RCT 综述） |
| 密集的个人数据能改变结局吗？ | 试点队列表明这种方法可行，并在个人身上发现了风险。没有找到结局试验。 | 队列研究 |

本页 `evidenceLevel` 为 A，指的是它的核心结局论断：Cochrane 对一般健康体检随机试验的综述。

## 由来

两个学术项目确立了如今消费级长寿套餐所沿用的模板：

- **iPOP（斯坦福，2012）。** Chen 等在 14 个月里对一个人做了基因组、转录组、蛋白质组、代谢组和自身抗体的整合分析。分析揭示了包括 2 型糖尿病在内的医学风险，并显示了许多指标在健康与患病状态之间如何变化（《Cell》2012）。
- **"密集、动态的数据云"（系统生物学研究所，2017）。** Price 等对 108 人随访九个月，做了全基因组测序，并在三个时间点采集临床检验、代谢组、蛋白质组和微生物组，外加活动追踪。他们报告说，基于个人数据的指导帮助参与者改善了部分临床生物标志物。该研究没有对照组。

这些项目催生了"科学健康"（scientific wellness）的理念。两者都没有检验这种监测能否减少疾病或死亡。

## 居家和 DTC 检测如何运作

- **订购。** 消费者在网上购买检测，不经自己的临床医生发起。订单在法律上如何下达取决于当地法律，本页未审查。
- **采样。** 在合作站点抽静脉血，或用指尖采血或上臂装置自采毛细血管血，有时做成干血片。
- **分析。** 中心实验室检测套餐并返回结果，通常附带仪表盘和自动解读。

Schröder 等（2025）合并了 26 项比较自采毛细血管血与静脉血样的研究。总体相关性很强（r = 0.89，95% CI 0.86–0.92），异质性非常高（I² = 94.2%）。是/否结果的一致性为 0.99。自采比静脉穿刺疼痛更轻。作者指出，纳入研究中没有一项显示能改善疾病管理或带来成本收益。

## 结局证据怎么说

Krogsbøll 等的 Cochrane 综述（2019）合并了针对未按疾病筛选的成人的一般健康体检随机试验；一般健康体检指在多个器官系统中筛查多种疾病。有结局数据的 15 项试验覆盖 251,891 人。

| 结局 | 结果 | 确定性 |
| --- | --- | --- |
| 总死亡率 | RR 1.00（95% CI 0.97–1.03），11 项试验 | 高 |
| 癌症死亡率 | RR 1.01（0.92–1.12） | 高 |
| 心血管死亡率 | RR 1.05（0.94–1.16） | 中 |
| 缺血性心脏病 | RR 0.98（0.94–1.03） | 高 |
| 卒中 | RR 1.05（0.95–1.17） | 中 |

作者结论是一般健康体检"不太可能有益"。这些试验采用传统的门诊体检，而不是现代消费级套餐，但它们是关于广泛检测健康人最接近的随机证据。没有找到消费级长寿套餐的随机试验。

## 监管

**美国。**

- **CLIA。** 根据 1988 年《临床实验室改进修正案》（42 USC 263a）和 42 CFR 493，临床实验室在接收人体样本前需要取得相应的 CLIA 证书。据 FDA 介绍，该项目由 CMS、FDA 和 CDC 共同负责。
- **实验室自建检测（LDT）。** 2024 年 5 月 6 日，FDA 发布最终规则，把实验室自建检测视为医疗器械。2025 年 3 月 31 日，联邦地区法院撤销该规则；2025 年 9 月 19 日，FDA 正式恢复原有条文。因此许多 DTC 套餐作为 CLIA 下的实验室检测运行，检测本身不经 FDA 上市前审查。
- **家用检测。** FDA 另行审查消费者在家自行操作并读取结果的试剂盒，例如部分胆固醇、HIV 和妊娠检测（FDA《家用检测》页）。
- **州法。** 消费者能否不经临床医生订购检测因州而异。本页未审查各州规定。

**欧洲。** Orth（2021、2025）描述欧洲的 DTC 检测基本在常规医疗保护之外运行，对广告宣传和医学解读的监管很少。本页没有打开欧盟法规原文。

**其他地区。** 没有打开 TGA 或泰国 FDA 的文件。

## 产业与商业格局

DTC 实验室检测由独立初创公司和远程医疗公司以订阅形式销售，把重复套餐与 App 捆绑。本页没有打开具名研究机构的市场规模数据。不列任何公司的价格。

这个领域仍带着 Theranos 的阴影。Theranos 是一家血液检测初创公司，其技术宣称最终崩塌。检验医学和研究界评论者把它当作"隐身研究"（未经同行评议验证就上市的产品）的案例（Ioannidis 2016；Lackner 等 2018）。

## 争议与风险

- **过度诊断与连锁检查。** Orth 等（2025）警告存在"把健康人医疗化的重大风险"。大型套餐会因偶然产生超出范围的结果，从而引发进一步检查。
- **解读。** 结果可能在没有了解此人的临床医生的情况下送达。参考范围、是否空腹、采样时间和样本处理都会影响解读。
- **营销宣称。** 部分服务使用的"最佳"范围不是标准参考区间。本页未审查其依据。
- **隐私。** 消费公司持有的检验、基因和生物标志物数据可能不在医疗隐私法保护范围内。

## 证据小结

| 论断 | 等级 | 依据 |
| --- | --- | --- |
| 对未筛选成人做一般健康体检不能降低总死亡率 | A（RCT 荟萃分析，高确定性） | Krogsbøll 2019 |
| 自采毛细血管血与静脉血在许多项目上一致 | 方法比较荟萃分析，异质性高 | Schröder 2025 |
| 密集纵向个人分析能发现个人风险 | B/E（单人研究和无对照队列） | Chen 2012、Price 2017 |
| 消费级长寿套餐能改善健康结局 | 未找到试验 | — |

等级采用本维基的[证据分级](/zh-cn/overview/evidence-and-safety/)。

## 局限

本页不提供剂量、滴定方案、注射或植入技术、制备步骤或购买渠道。不解读任何指标，不建议检测频率，也不推荐任何公司。

## 另见

- [自我量化概览](/zh-cn/quantified-self/)
- [连续血糖监测](/zh-cn/quantified-self/cgm/)
- [身体成分：DEXA 与 BIA](/zh-cn/quantified-self/body-composition/)
- [全身 MRI 筛查](/zh-cn/quantified-self/whole-body-mri/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)
- [医疗免责声明](/zh-cn/disclaimer/)
