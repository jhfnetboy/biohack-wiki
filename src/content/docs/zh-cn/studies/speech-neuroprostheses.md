---
title: "语音神经假体，2019–2025"
titleZh: "语音神经假体，2019–2025"
description: "从瘫痪者大脑皮层解码尝试说话或内部语音的研究：速度、错误率、声音合成、隐私保护与局限。仅供教育。"
entityType: "study"
domain: "neurohacking"
domains:
  - "neurohacking"
  - "cyborg"
aliases:
  - "speech BCI"
  - "brain-to-text"
  - "speech decoding"
evidenceLevel: "B"
layer: "augment"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "研究性；相关试验在注册库中登记为早期可行性或先导研究（NCT00912041、NCT03698149）。"
pmid: "37612500"
doi: "10.1038/s41586-023-06377-x"
design: "Single-participant clinical-trial case studies"
species: "Human"
sampleSize: "1–4 participants per paper"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/31019317/"
    title: "Anumanchipalli GK et al. (2019). Speech synthesis from neural decoding of spoken sentences. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34260835/"
    title: "Moses DA et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36347863/"
    title: "Metzger SL et al. (2022). Generalizable spelling using a speech neuroprosthesis in an individual with severe limb and vocal paralysis. Nat Commun"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612505/"
    title: "Metzger SL et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612500/"
    title: "Willett FR et al. (2023). A high-performance speech neuroprosthesis. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39141853/"
    title: "Card NS et al. (2024). An Accurate and Rapidly Calibrating Speech Neuroprosthesis. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40816265/"
    title: "Kunz EM et al. (2025). Inner speech in motor cortex and implications for speech neuroprostheses. Cell"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40506548/"
    title: "Wairagkar M et al. (2025). An instantaneous voice-synthesis neuroprosthesis. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT03698149"
    title: "ClinicalTrials.gov NCT03698149: ECoG BMI for Motor and Speech Control"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT00912041"
    title: "ClinicalTrials.gov NCT00912041: BrainGate2 feasibility study"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 11
---

语音神经假体读取一个人尝试说话时的神经活动，并转换成文字、声音或动画面孔。以下论文是因脑卒中或 ALS 而无法说话者的小型临床试验报告。本页是教育性总结，不是操作指导。

## 一览

| 论文 | 参与者与信号 | 已发表的主要结果 |
| --- | --- | --- |
| Anumanchipalli 2019 | 说话者的皮层记录；合成语音 | 在封闭词汇测试中，听者能识别并转写合成语音 |
| Moses 2021 | 脑干卒中、构音障碍；皮层表面阵列；NCT03698149 | 中位速度每分钟 15.2 词，词错误率中位数 25.6% |
| Metzger 2022 | 严重肢体与发声瘫痪；无声拼写 | 每分钟 29.4 个字符，1,152 词词表字符错误率中位数 6.13% |
| Metzger 2023 | 同一项目；文字、音频、虚拟面孔 | 中位速度每分钟 78 词，词错误率中位数 25% |
| Willett 2023 | ALS；皮层内阵列 | 词错误率 9.1%（50 词）；23.8%（125,000 词）；每分钟 62 词 |
| Card 2024 | ALS；256 个皮层内电极；BrainGate2 | 第一天 99.6%（50 词）；8.4 个月内持续 97.5% |
| Wairagkar 2025 | ALS；256 个微电极 | 带闭环音频反馈的即时声音合成，可调语调并唱短旋律 |
| Kunz 2025 | 四名参与者 | 内部语音在运动皮层有表征；保护措施可阻止非预期解码 |

## 背景

[Anumanchipalli 2019](https://pubmed.ncbi.nlm.nih.gov/31019317/) 设计的解码器先把记录到的皮层活动转为发音动作表征，再转为声学信号。参与者无声模仿句子时，该解码器也能合成语音，其中一个组件可在不同参与者之间迁移。这项工作为后来针对无法说话者的临床试验奠定了基础。

## 设计

后续报告都是只有一到四名参与者的单臂研究，使用皮层表面电图（ECoG）或穿透式微电极阵列。解码器是深度学习模型加语言模型，用数天到数周的尝试说话数据训练。没有对照组；表现与早期系统以及自然语速作比较。

## 已发表的结果

- **Moses 2021（NEJM）。** 一名因脑干卒中而构音障碍、痉挛性四肢轻瘫的参与者，句子被实时解码，速度中位数每分钟 15.2 词，词错误率中位数 25.6%。事后分析中，98% 的尝试说词被检测到；利用 81 周研究期间保持稳定的皮层信号，词分类准确率为 47.1%（[Moses 2021](https://pubmed.ncbi.nlm.nih.gov/34260835/)）。
- **Metzger 2022。** 用代码词（“alpha”代表“a”）无声拼写，在 1,152 词词表上字符错误率中位数 6.13%，速度每分钟 29.4 个字符；离线在超过 9,000 词的词表上为 8.23%（[Metzger 2022](https://pubmed.ncbi.nlm.nih.gov/36347863/)）。
- **Metzger 2023。** 高密度表面记录驱动文字（中位速度每分钟 78 词，词错误率中位数 25%）、按参与者受伤前声音个性化的合成音频，以及面部虚拟形象。解码器训练不到两周即达到高水平（[Metzger 2023](https://pubmed.ncbi.nlm.nih.gov/37612505/)）。
- **Willett 2023。** 使用皮层内阵列，一名 ALS 参与者在 50 词词表上词错误率 9.1%（比此前最佳系统少 2.7 倍错误），在 125,000 词词表上 23.8%，速度每分钟 62 词（为此前纪录的 3.4 倍）（[Willett 2023](https://pubmed.ncbi.nlm.nih.gov/37612500/)）。
- **Card 2024（NEJM）。** 第一天（术后 25 天），经 30 分钟记录后，50 词词表准确率 99.6%。第二天再训练 1.4 小时，125,000 词词表准确率 90.2%。97.5% 的准确率在 8.4 个月内保持，他用该系统以约每分钟 32 词的速度自主交谈，累计超过 248 小时（[Card 2024](https://pubmed.ncbi.nlm.nih.gov/39141853/)）。
- **Wairagkar 2025。** 一个脑到声音系统解码一名 ALS 重度构音障碍男性的 256 个微电极信号，即时合成他的声音并提供闭环音频反馈。他可以改变语调并唱短旋律（[Wairagkar 2025](https://pubmed.ncbi.nlm.nih.gov/40506548/)）。
- **Kunz 2025（Cell）。** 四名参与者中，内部语音在运动皮层有稳健表征，想象的句子可被实时解码。在序列回忆和计数任务中，部分自由形式的内部语音可被解码；作者展示了防止无意解码私人内部语音的策略（[Kunz 2025](https://pubmed.ncbi.nlm.nih.gov/40816265/)）。

## 局限

- 每篇论文只有一到四名参与者，都是严重瘫痪并经试验筛选的人。
- 大词表上约 24–25% 的词错误率仍远不及自然语言；最好的结果出现在小词表或进一步训练后。
- 每分钟 15–78 词的速度，对比自然对话约每分钟 160 词（Willett 2023 引用的数字）。
- 系统需要手术、经皮连接器或线缆以及专业支持。已报告随访之外的长期可靠性未知。
- 隐私：内部语音的结果表明解码器可以对想象的语言作出反应，所以作者测试了保护措施。

## 后续

这些项目仍在进行。NCT03698149 正在招募，估计入组 3 人；BrainGate2（NCT00912041）正在招募（ClinicalTrials.gov，2026-12-10 读取）。安全记录见 [BrainGate 页面](/zh-cn/studies/braingate/)。

## 对生物黑客意味着什么

- 这些是为失去言语能力者设计的辅助设备。证据没有说明能增强健康人的言语或实现“意念打字”。
- 消费级脑电头戴设备的信号质量无法相比；声称能从中读出言语的说法应保持怀疑。
- 隐私发现对未来很重要：神经数据可能很敏感，解码器应带着明确的保护措施来构建。

## 证据小结

| 说法 | 等级 | 依据 |
| --- | --- | --- |
| 瘫痪者尝试说话可被解码为文字或声音 | B | 单一参与者的试验报告 |
| 在一名 ALS 参与者中，大词表准确率已足以对话 | B | Card 2024，单一参与者 |
| 适用于健康人或非侵入式设备 | 未发现 | — |

## 边界

本页不提供剂量、操作技术、配制步骤或购买渠道。

## 另见

- [BrainGate](/zh-cn/studies/braingate/)
- [脑脊接口（Lorach 2023）](/zh-cn/studies/lorach-brain-spine-interface/)
- [研究库](/zh-cn/studies/)
- [临床试验库](/zh-cn/trials/)
- [神经黑客概览](/zh-cn/neurohacking/)
- [证据与安全](/zh-cn/overview/evidence-and-safety/)
