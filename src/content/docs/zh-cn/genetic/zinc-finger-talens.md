---
title: "锌指核酸酶与 TALEN"
titleZh: "锌指核酸酶与 TALEN"
description: "CRISPR 之前的蛋白质引导核酸酶：Urnov ZFN、Miller/Hockemeyer TALEN，与 Tebas CCR5 人体试验数字。"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "ZFN"
  - "TALEN"
  - "zinc finger nuclease"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "clinical-partial"
regulatoryStatus: "ZFN and TALEN approaches have entered clinical research; they remain gene-editing technologies under CBER oversight when used in humans. CRISPR later dominated tool popularity."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/15806097/"
    title: "Urnov FD et al. (2005). Highly efficient endogenous human gene correction using designed zinc-finger nucleases. Nature 435(7042):646-51"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/7905633/"
    title: "Kim YG et al. (1994). Chimeric restriction endonuclease. Proc Natl Acad Sci U S A 91(3):883-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/8577732/"
    title: "Kim YG et al. (1996). Hybrid restriction enzymes: zinc finger fusions to Fok I. Proc Natl Acad Sci U S A 93(3):1156-60"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21179091/"
    title: "Miller JC et al. (2011). A TALE nuclease architecture for efficient genome editing. Nat Biotechnol 29(2):143-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21738127/"
    title: "Hockemeyer D et al. (2011). Genetic engineering of human pluripotent cells using TALE nucleases. Nat Biotechnol 29(8):731-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    title: "Jinek M et al. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science 337(6096):816-21"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    title: "Nobel Chemistry 2020 press release (CRISPR era context)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA: human genome editing is gene therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24597865/"
    title: "Tebas P et al. (2014). Gene editing of CCR5 in autologous CD4 T cells of persons infected with HIV. N Engl J Med 370(10):901-10"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 20
---
锌指核酸酶（ZFN）与转录激活样效应物核酸酶（TALEN）是 CRISPR 的 RNA 引导浪潮之前的蛋白质引导基因组编辑器。它们仍出现在临床与生产叙事中，并澄清 Cas9 之前“可编程核酸酶”意味着什么。本页为历史与比较——不是设计教程。

## 一览

| 问题 | 简答 | 证据 |
| --- | --- | --- |
| ZFN 突破 | Urnov 2005：*IL2RG* ZFN HDR **>18%** 修饰细胞（无选择）；约 **7%** 双等位 | *Nature* |
| TALEN 架构 | Miller 等（2011）报告高效 TALE 核酸酶架构；Hockemeyer 2011 用于人类多能细胞。 | *Nat Biotechnol* |
| 人体 ZFN 试验 | Tebas 等（2014）：HIV 患者自体 CCR5-ZFN CD4 细胞；修饰细胞持久（估计半衰期 48 周）。 | *NEJM* |
| 相对 CRISPR | 每个靶点需蛋白质再设计 vs 共用 Cas9 + 新向导 RNA。 | 领域史 |

## 它们是什么

ZFN 将工程化 Cys2His2 锌指 DNA 结合阵列与 FokI 核酸酶结构域融合；二聚体切割 DNA。TALEN 用各偏好一碱基的 TALE 重复取代锌指，同样偶联 FokI。两者造成靶向双链断裂，细胞经 NHEJ 或 HDR 修复——与后来 CRISPR 核酸酶相同的修复逻辑，但每个位点蛋白质工程更重。

## 标志论文与临床笔记

1. **Urnov 2005** — 针对 *IL2RG* SCID-X1 突变的 ZFN 在无选择条件下使 **>18%** 人类细胞获得基因修饰；约 **7%** 在**两条** X 染色体上获得目标编辑（《Nature》；PMID 15806097）。该报告称人类 T 细胞中频率同样高。
2. **Miller 2011** — 高效基因组编辑的 TALE 核酸酶架构（*Nat Biotechnol*）。
3. **Hockemeyer 2011** — TALEN 工程改造人类多能细胞。
4. **Tebas 2014（CCR5 ZFN，HIV）。** 输注 ZFN 修饰的自体 CD4 T 细胞：第 1 周中位 CD4 从 **448** 升至 **1517**/mm³（P&lt;0.001）；CCR5 修饰细胞占循环 CD4 的 **13.9%**，估计平均半衰期 **48 周**。治疗中断期间，修饰细胞下降慢于未修饰（−1.81 vs −7.25 细胞/天；P=0.02）。1 例严重不良事件归因于输血反应。该报告窗口内 4 例可评估患者中 1 例 HIV RNA 不可检出。

## 临床与产业笔记

ZFN/TALEN 项目在 CRISPR 规模化之前进入人体。许多管线后来因设计速度换平台，但在 IP、特异性或生产史有利时，蛋白质引导编辑器仍相关。见 [CRISPR-Cas9](/zh-cn/genetic/crispr-cas9/) 与[编辑安全性](/zh-cn/genetic/editing-safety/)。


## 临床 ZFN 信号（Tebas 2014）

Tebas 等（*NEJM* 2014；NCT00842634）向 **12** 例接受 ART 的 HIV 感染者输注 ZFN 破坏 *CCR5* 的自体 CD4 T 细胞。约 100 亿输注细胞中 **11–28%** 被修饰。1 例输注相关 SAE（输血反应）。第 1 周中位 CD4 **448 → 1517**/mm³。分析性治疗中断期间，修饰细胞下降慢于未修饰（−1.81 vs −7.25 细胞/日；P=0.02）。可评估 4 例中 **1** 例 HIV RNA 检测不到。这是安全/概念验证信号，不是治愈性标准治疗。

| 项目 | 数值 | 来源 |
| --- | --- | --- |
| N | 12 | Tebas 2014 |
| 输注修饰比例 | 11–28% | Tebas 2014 |
| 第 1 周中位 CD4 | 1517 /mm³（自 448） | Tebas 2014 |
| ATI 中 HIV RNA 检测不到 | 可评估 4 例中 1 例 | Tebas 2014 |


## 为何 CRISPR 取代多数项目

ZFN 与 TALEN 每个新靶点都需重新设计蛋白；CRISPR 用向导 RNA 重定向。这种工程不对称——并非主张 CRISPR 总是更安全——解释了 2012–2013 后的平台流行。临床 ZFN 工作（Tebas 2014）仍是可编程核酸酶进入人体的重要历史证明。

## 证据摘要

| 主张 | 等级 | 依据 |
| --- | --- | --- |
| ZFN 可在无选择下高频纠正内源人类基因（Urnov SCID 模型 >18%） | A/D 桥接 | Urnov 2005 |
| TALEN 实现高效基因组编辑架构 | A/方法 | Miller 2011；Hockemeyer 2011 |
| CCR5-ZFN 修饰 T 细胞可在 HIV 感染者中持久 | A | Tebas 2014 |
| CRISPR 后 ZFN/TALEN 完全过时 | 过强 | 仍有 niche 使用 |

## 未决问题

- 在 2026 年管线中，ZFN/TALEN 平台在何处仍保有相对 CRISPR 的 IP 或特异性优势？
- 蛋白质引导核酸酶能否充分减少某些向导 RNA 脱靶类别以至具有临床意义？

## 边界

本页不提供剂量、滴定方案、注射或植入操作、配制步骤、核酸酶设计参数，也不提供购买渠道。

## 另见

- [Precision BioSciences](/zh-cn/companies/precision-biosciences/)（ARCUS 对比）
- [Sangamo Therapeutics](/zh-cn/companies/sangamo-therapeutics/)
- [CRISPR-Cas9](/zh-cn/genetic/crispr-cas9/)
- [碱基编辑与先导编辑](/zh-cn/genetic/base-and-prime-editing/)
- [编辑安全性](/zh-cn/genetic/editing-safety/)
- [医疗免责声明](/zh-cn/disclaimer/)
