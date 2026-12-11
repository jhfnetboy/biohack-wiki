---
title: "ความปลอดภัยของการแก้ไขและผลนอกเป้าหมาย"
titleZh: "编辑安全性与脱靶"
description: "การตัดนอกเป้าหมาย การขาดหายขนาดใหญ่ และความเป็นพิษของการนำส่งมีความหมายอย่างไรต่อยา CRISPR—GUIDE-seq การจัดเรียงใหม่แบบ Kosicki และสัญญาณการบาดเจ็บของตับ"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "off-target editing"
  - "GUIDE-seq"
  - "CRISPR safety"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "ความปลอดภัยของการแก้ไขได้รับการทบทวนเป็นรายกรณีใน IND/BLA FDA ถือว่า CRISPR ในมนุษย์เป็นยีนบำบัด ความเป็นพิษต่อตับระยะหลังทำให้บางโปรแกรมแบบ in vivo หยุดชะงัก (รายงาน Intellia ปี 2025)"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/25513782/"
    title: "Tsai SQ et al. (2015). GUIDE-seq enables genome-wide profiling of off-target cleavage… Nat Biotechnol 33(2):187-197"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28459458/"
    title: "Tsai SQ et al. (2017). CIRCLE-seq: a highly sensitive in vitro screen for genome-wide CRISPR-Cas9 nuclease off-targets. Nat Methods"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32541958/"
    title: "Lazzarotto CR et al. (2020). CHANGE-seq reveals genetic and epigenetic effects on CRISPR-Cas9 genome-wide activity. Nat Biotechnol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30010673/"
    title: "Kosicki M et al. (2018). Repair of DSBs induced by CRISPR-Cas9 leads to large deletions and complex rearrangements. Nat Biotechnol 36(8):765-771"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41530266/"
    title: "Freedman BS et al. (2026). Monitoring biological effects of somatic cell genome editing. Nat Rev Genet 27(4):323-342"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.genengnews.com/topics/genome-editing/patient-dies-after-treatment-with-intellia-crispr-therapy-in-phase-iii-trial/"
    title: "GEN (7 Nov 2025). Patient dies after Intellia nex-z; Phase III on hold"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-new-safety-warning-and-revised-indication-limits-use-elevidys-following-reports-fatal"
    title: "FDA (14 Nov 2025). Elevidys boxed warning for acute liver failure"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA self-administration / DIY gene therapy warning"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38661449/"
    title: "Frangoul H et al. (2024). Exagamglogene Autotemcel for Severe Sickle Cell Disease. N Engl J Med 390(18):1649-1662"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31273115/"
    title: "Zettler PJ et al. (2019). Regulating genetic biohacking. Science 365(6448):34-36"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39576022/"
    title: "Assaf BT (2024). Systemic Toxicity of Recombinant Adeno-Associated Virus Gene Therapy Vectors. Toxicol Pathol 52(8):523-530"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14567964/"
    title: "Raper SE et al. (2003). Fatal SIRS after adenoviral OTCD gene transfer (Gelsinger)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14564000/"
    title: "Hacein-Bey-Abina S et al. (2003). LMO2-associated clonal T cell proliferation after SCID-X1 gene therapy"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 21
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

เครื่องมือแก้ไขจีโนมล้มเหลวได้หลายแบบมากกว่า “เบสผิด” การตัดนอกเป้าหมาย การขาดหายขนาดใหญ่ การจัดเรียงโครโมโซมใหม่ ปฏิกิริยาภูมิคุ้มกัน และความเป็นพิษต่ออวัยวะจากการนำส่ง ล้วนมีความสำคัญ การทดลองที่อยู่ภายใต้การกำกับดูแลวัดสิ่งเหล่านี้; ชุด DIY ไม่ได้วัด

## ภาพรวมโดยย่อ

| อันตราย | แหล่งข้อมูลแสดงอะไร | ตัวอย่าง |
| --- | --- | --- |
| การตัดนอกเป้าหมาย | GUIDE-seq ทำโปรไฟล์เป้าหมายนอกของ Cas9 ทั้งจีโนม (**13** RGN / เซลล์ **2** สายพันธุ์ใน Tsai 2015) | Tsai 2015 |
| การขาดหายขนาดใหญ่ / การจัดเรียงใหม่ | DSB จาก CRISPR อาจทำให้เกิดการขาดหายขนาดใหญ่และการซ่อมแซมที่ซับซ้อน | Kosicki 2018 |
| การนำส่ง / ความเป็นพิษต่ออวัยวะ | โปรแกรม AAV และ LNP อาจทำร้ายตับ; ฉลาก Elevidys ปี 2025; การระงับ Intellia ปี 2025 | FDA; GEN |
| ความเป็นพิษของการปรับสภาพ | CRISPR แบบ ex vivo รับความเสี่ยงจาก busulfan/การปลูกถ่ายมาด้วย | Frangoul 2024 |

## การตรวจจับนอกเป้าหมาย

Tsai และคณะ (*Nat Biotechnol* 2015; PMID 25513782) แนะนำ **GUIDE-seq** (genome-wide, unbiased identification of DSBs enabled by sequencing): โอลิโกดีออกซีนิวคลีโอไทด์สองสายถูกจับเข้าไปใน DSB ที่เกิดจากนิวคลีเอส แล้วถูกหาลำดับเพื่อทำแผนที่ตำแหน่งการตัดในเซลล์ที่มีชีวิต เมื่อใช้กับนิวคลีเอสที่นำทางด้วย RNA **13** ตัวในเซลล์มนุษย์ **สอง** สายพันธุ์ GUIDE-seq แสดงความแปรผันอย่างมากของกิจกรรมนอกเป้าหมาย และลักษณะลำดับที่เครื่องมือเสนอชื่อด้วยคอมพิวเตอร์และ ChIP-seq พลาดไปเป็นส่วนใหญ่; ตำแหน่ง GUIDE-seq ส่วนใหญ่ **ไม่ได้** ถูกทำนายโดยวิธี in silico ที่มีอยู่ในขณะนั้น guide RNA ที่ถูกตัดให้สั้นลงลด DSB นอกเป้าหมายที่เกิดจาก RGN ได้อย่างมากในการทดลองของพวกเขา โปรแกรมสมัยใหม่ยังคงรวมการทดสอบในเซลล์ระดับ GUIDE-seq การเสนอชื่อด้วยคอมพิวเตอร์ (in silico) และการคัดกรองทางชีวเคมีแบบตั้งฉาก Freedman และคณะ (2026) ทบทวนการติดตามผลทางชีวภาพของการแก้ไขโซมาติก

## การคัดกรองทั้งจีโนมทางชีวเคมี (CIRCLE-seq / CHANGE-seq)

นอกเหนือจาก GUIDE-seq ในเซลล์ที่มีชีวิต การคัดกรองทางชีวเคมี **ในหลอดทดลอง** ขยายการค้นพบนอกเป้าหมายได้:

- **CIRCLE-seq** (Tsai และคณะ, *Nat Methods* 2017; PMID 28459458) ทำให้ดีเอ็นเอจีโนมเป็นวงและรายงานตำแหน่งการตัดของ Cas9 ด้วยการหาลำดับ ซึ่งมีความไวสูงและมีประสิทธิภาพด้านการหาลำดับเมื่อเทียบกับวิธีก่อนหน้าในเซลล์หรือทางชีวเคมีในรายงานนั้น
- **CHANGE-seq** (Lazzarotto และคณะ, *Nat Biotechnol* 2020; PMID 32541958) เป็นวิธีในหลอดทดลองที่ใช้ tagmentation ซึ่งขยายขนาด/ทำอัตโนมัติได้ เมื่อใช้กับเป้าหมาย sgRNA **110** ตัวในตำแหน่งที่เกี่ยวข้องกับการรักษา **13** ตำแหน่งในเซลล์ T ปฐมภูมิของมนุษย์ ระบุตำแหน่งนอกเป้าหมายได้ **201,934** ตำแหน่ง และสนับสนุนตัวทำนายกิจกรรมนอกเป้าหมายด้วยการเรียนรู้ของเครื่อง

การทดสอบเหล่านี้ให้ข้อมูลแก่ชุดข้อมูลนอกเป้าหมายระดับ IND; **ไม่ได้** แทนที่การติดตามทางคลินิก และชุด DIY ไม่ได้ทำการทดสอบเหล่านี้

## ความยุ่งเหยิงที่เป้าหมาย

Kosicki et al. (2018) แสดงว่าการซ่อมแซม DSB ที่เกิดจาก Cas9 อาจทำให้เกิด **การขาดหายขนาดใหญ่และการจัดเรียงใหม่ที่ซับซ้อน** ไม่ใช่แค่ indel เล็ก ๆ ซึ่งสำคัญต่อการตีความเปอร์เซ็นต์ “ประสิทธิภาพการแก้ไข”

## การนำส่งและความปลอดภัยทั่วร่างกาย

แม้การแก้ไขที่เป้าหมายสมบูรณ์แบบก็ล้มเหลวหากเวกเตอร์ทำร้ายผู้ป่วย การดำเนินการของ FDA ต่อ Elevidys เมื่อ **14 พ.ย. 2025** (คำเตือนกรอบดำ; เฉพาะผู้ที่เดินได้) ตามมาหลังรายงานภาวะตับวายเฉียบพลันที่เสียชีวิต GEN (พ.ย. 2025) รายงานการเสียชีวิตหลัง CRISPR แบบ in vivo nex-z ของ Intellia ท่ามกลางการระงับระยะที่ 3—การสอบสวนด้านการนำส่ง/ความเป็นพิษยังดำเนินอยู่ในรายงานเหล่านั้น
Assaf (2024) ทบทวนความเป็นพิษของ rAAV ทั่วร่างกายที่อาจปรากฏแบบเฉียบพลันหรือล่าช้าเมื่อใช้เวกเตอร์ขนาดสูง (ประเด็น **>1×10¹⁴ vg/kg**) รวมถึงความเป็นพิษต่อตับ ภาวะหลอดเลือดฝอยอุดตันจากลิ่มเลือด (thrombotic microangiopathy) ที่เชื่อมโยงกับการบาดเจ็บของคอมพลีเมนต์/เอนโดทีเลียม และความสอดคล้องที่ไม่สมบูรณ์ระหว่างมนุษย์กับไพรเมตที่ไม่ใช่มนุษย์—บริบทที่มีประโยชน์เมื่อตีความคำเตือนเรื่องตับบนผลิตภัณฑ์ AAV และการระงับที่เกี่ยวข้องกับการนำส่งของเครื่องมือแก้ไขแบบ in vivo

ยาแบบ ex vivo เช่น Casgevy เปลี่ยนความเสี่ยงไปสู่การทำลายไขกระดูกและการฝังตัวแทนการสัมผัส LNP/AAV ทั่วร่างกาย



## พื้นฐานทางประวัติศาสตร์ (ก่อนยา CRISPR)

การทดสอบนอกเป้าหมายสมัยใหม่ตั้งอยู่บนภัยพิบัติของยีนบำบัดก่อนหน้า การเสียชีวิตของ **Gelsinger ปี 1999** จากอะดีโนไวรัส OTCD (SIRS ที่เสียชีวิตหลังการให้ Ad5 ทางตับ) และ **มะเร็งเม็ดเลือดขาวที่ขับเคลื่อนด้วย LMO2 ใน SCID-X1** หลังการแก้ไขด้วย γ-retrovirus สอนผู้กำกับดูแลว่าภูมิคุ้มกันต่อการนำส่งและการเกิดมะเร็งจากการแทรกตัวสามารถลบชัยชนะทางคลินิกได้ ดู [ประวัติความปลอดภัยของยีนบำบัด](/th/genetic/gene-therapy-safety-history/) สำหรับการอ้างอิงปฐมภูมิ (Raper 2002/2003; Hacein-Bey-Abina 2003) โปรแกรม CRISPR ยังคงรับบทเรียนนี้มา: วัดความเสียหายข้างเคียงทั้งจีโนม **และ** ความเป็นพิษต่ออวัยวะจากระบบนำส่ง

## มุม DIY

Zettler et al. (2019) และหน้าผู้บริโภคของ FDA เน้นว่าการแฮ็กชีวภาพทางพันธุกรรมเข้ากันได้ไม่ดีกับกฎหมายยา/อุปกรณ์เมื่อคนให้สารแก่ตนเอง **ไม่มีการทดสอบนอกเป้าหมายใดแทนที่การควบคุมการผลิตทางคลินิก.**

## ภาพรวมวิธีการ (ไม่ใช่โปรโตคอล)

| ประเด็น | วรรณกรรมเน้นอะไร | ลิงก์วิกิ |
| --- | --- | --- |
| การทำแผนที่นอกเป้าหมาย | การหาลำดับแบบตั้งฉาก (ตระกูล GUIDE-seq และรุ่นต่อ) ภายใต้ชุดเอกสาร IND | หน้านี้ |
| ความแปรผันเชิงโครงสร้างที่เป้าหมาย | การขาดหายขนาดใหญ่ / การจัดเรียงใหม่ที่ตำแหน่งตัดแม้เมื่อไกด์ “ถูกต้อง” | ข้อแลกเปลี่ยนระหว่างนิวคลีเอสกับ [เบส/ไพรม์](/th/genetic/base-and-prime-editing/) |
| การปรับสภาพแบบ ex vivo | ความเป็นพิษแบบ busulfan อาจครอบงำความปลอดภัยเฉียบพลัน (ประสบการณ์ Casgevy) | [Casgevy](/th/genetic/casgevy/) |
| LNP แบบ in vivo | ความเป็นพิษต่อตับอาจปรากฏในกลุ่มระยะหลังหลังจากข้อมูลระยะแรกที่ไม่รุนแรง | [การแก้ไขแบบ in vivo](/th/genetic/in-vivo-editing/) |
| DIY | ไม่มีชุดข้อมูลนอกเป้าหมายระดับ IND | [ยีนบำบัดแบบ DIY](/th/genetic/diy-gene-therapy/) |

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| สามารถทำแผนที่เป้าหมายนอกของ Cas9 ทั้งจีโนมได้ | A (วิธีการ) | Tsai 2015 |
| DSB จาก CRISPR อาจทำให้เกิดการขาดหายขนาดใหญ่ | A (เซลล์) | Kosicki 2018 |
| AAV ทั่วร่างกายขนาดสูงสัมพันธ์กับประเด็นความเป็นพิษต่อตับ/TMA | B (บทวิจารณ์) | Assaf 2024 |
| การนำส่งยีนบำบัดอาจทำให้เกิดการบาดเจ็บของตับที่เสียชีวิต | กฎระเบียบ + กรณี | FDA 2025; รายงานการทดลองปี 2025 |


## ข้อแลกเปลี่ยนระหว่างนิวคลีเอสกับเบส/ไพรม์

เครื่องมือแก้ไขแบบนิวคลีเอส (Cas9) สร้าง DSB จึงรับความเสี่ยงการขาดหายขนาดใหญ่แบบ Kosicki ที่ตำแหน่งเป้าหมาย เครื่องมือแก้ไขเบสและไพรม์ถูกออกแบบมาเพื่อลดการพึ่งพา DSB แต่แนะนำรูปแบบข้อผิดพลาดที่ไม่ขึ้นกับไกด์และขึ้นกับไกด์ของตนเอง (เป้าหมายนอกของดีอะมิเนส; คุณภาพของ pegRNA) ชุดเอกสาร IND ไม่ควรถือว่าสโลแกน “ไม่มี DSB” เป็นเรื่องราวของเป้าหมายนอกที่ครบถ้วน—การทดสอบแบบตั้งฉากยังจำเป็น

## คำถามที่ยังเปิดอยู่

- ชุดทดสอบนอกเป้าหมายขั้นต่ำที่ชุดเอกสาร IND ควรกำหนดสำหรับเครื่องมือแก้ไขเบสเทียบกับนิวคลีเอสคืออะไร
- เครื่องมือแก้ไขสำหรับทารกแรกเกิดแบบ n-of-1 ควรบันทึกการตัดความเสี่ยงต่อเชื้อสืบพันธุ์ก่อนให้ยาอย่างไร
- ความก้าวหน้าในการผลิตแคปซิดเปล่า/เต็มจะลดอัตรา TMA/ความเป็นพิษต่อตับของ AAV ทั่วร่างกายได้มากพอที่จะเปิดข้อบ่งใช้ขนาดสูงอีกครั้งหรือไม่
- ผู้สนับสนุนควรสื่อสารอย่างไรเกี่ยวกับไกด์ที่ GUIDE-seq เป็นลบแต่ยังแสดงความแปรผันเชิงโครงสร้างที่ตำแหน่งเป้าหมาย (เหตุการณ์แบบ Kosicki)


## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [CRISPR-Cas9](/th/genetic/crispr-cas9/)
- [การตัดต่อยีนในร่างกาย](/th/genetic/in-vivo-editing/)
- [ยีนบำบัด AAV](/th/genetic/aav-gene-therapy/)
- [Astellas Gene Therapies (AT132)](/th/companies/astellas-at132/) (ข้อควรระวัง AAV ขนาดสูงของ ASPIRO)
- [Sarepta Therapeutics](/th/companies/sarepta-therapeutics/) (บทเรียนเรื่องตับของ Elevidys ปี 2025)
- [ข้ออ้างยีนบำบัด DIY](/th/genetic/diy-gene-therapy/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
