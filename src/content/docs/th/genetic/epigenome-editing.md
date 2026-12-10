---
title: "การแก้ไขอีพิยีน"
titleZh: "表观基因组编辑"
description: "การควบคุมการแสดงออกของยีนแบบตั้งโปรแกรมได้โดยไม่ตัด DNA: การเติมหมู่อะซิทิลบนฮิสโตนด้วย dCas9-p300 การปิดยีนที่ถ่ายทอดได้ของ CRISPRoff และเหตุใดสิ่งนี้จึงไม่ใช่ยีนบำบัดแบบ DIY"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "epigenetic editing"
  - "dCas9-p300"
  - "CRISPRoff"
  - "CRISPRa"
  - "CRISPRi"
evidenceLevel: "B"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "research"
regulatoryStatus: "ไม่พบยาแก้ไขอีพิยีนในมนุษย์ที่ได้รับการอนุมัติจาก FDA สำหรับหน้านี้ ณ การทบทวนล่าสุด เครื่องมือส่วนใหญ่ยังอยู่ก่อนคลินิก/การวิจัย แตกต่างจากผลิตภัณฑ์ยา CRISPR แบบนิวคลีเอส (เช่น Casgevy) และจากชุดยีนบำบัด DIY ที่ผิดกฎหมาย"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/25849900/"
    title: "Hilton IB et al. (2015). Epigenome editing by a CRISPR-Cas9-based acetyltransferase… Nat Biotechnol 33(5):510-517"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://doi.org/10.1038/nbt.3199"
    title: "DOI 10.1038/nbt.3199 — Hilton et al. Nat Biotechnol epigenome editing"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33838111/"
    title: "Nuñez JK et al. (2021). Genome-wide programmable transcriptional memory by CRISPR-based epigenome editing. Cell 184(9):2503-2519.e17"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31273115/"
    title: "Zettler PJ et al. (2019). Regulating genetic biohacking. Science 365(6448):34-36"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34048692/"
    title: "Lovell-Badge R et al. (2021). ISSCR Guidelines update — stem-cell / genome research norms context"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=epigenome%20editing%20OR%20CRISPRoff%20OR%20dCas9-KRAB&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount=3 for epigenome editing OR CRISPRoff OR dCas9-KRAB (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28712537/"
    title: "Russell S et al. (2017). Luxturna AAV gene replacement — contrast modality (DNA delivery, not epigenome edit)"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 18
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

การแก้ไขอีพิยีน (epigenome editing) ใช้โปรตีนจับ DNA แบบตั้งโปรแกรมได้ (โดยปกติคือ Cas9 ที่ไม่มีฤทธิ์นิวคลีเอส **dCas9**) เชื่อมกับโดเมนปรับแต่งโครมาตินเพื่อเพิ่มหรือลดการแสดงออกของยีน **โดยไม่ตัดเกลียวคู่ของ DNA** บทความเครื่องมือที่เป็นหมุดหมาย ได้แก่ การกระตุ้น dCas9-p300 ของ Hilton et al. (2015) และการปิดยีนที่ถ่ายทอดได้ของ CRISPRoff โดย Nuñez et al. (2021) **นี่คือเทคโนโลยีการวิจัย—ไม่ใช่หมวดชุดสำหรับผู้บริโภค.**

## ภาพรวมโดยย่อ

| เครื่องมือ / บทความ | ทำอะไร | แหล่งที่มา |
| --- | --- | --- |
| dCas9-p300 (Hilton 2015) | dCas9 เชื่อมกับแกนอะซิทิลทรานสเฟอเรส p300; วาง H3K27ac; กระตุ้นจากโปรโมเตอร์และเอนแฮนเซอร์ใกล้/ไกล; ทำงานด้วย gRNA ตัวเดียว | *Nat Biotechnol* |
| CRISPRoff (Nuñez 2021) | ตัวเขียนแบบฟิวชัน dCas9 ชั่วคราวสร้างเมทิลเลชัน DNA + เครื่องหมายฮิสโตนกดการแสดงออก; การปิดยีนคงอยู่ผ่านการแบ่งเซลล์และการเปลี่ยนจากเซลล์ต้นกำเนิด→เซลล์ประสาท | *Cell* |
| เทียบกับ CRISPR แบบนิวคลีเอส | ไม่มี DSB โดยเจตนา; โปรไฟล์นอกเป้าหมายและความคงทนแตกต่างจากยาที่ตัดด้วย Cas9 | บทความเครื่องมือ |
| ความแตกต่างด้านกฎระเบียบ | FDA ถือว่ายีนบำบัด CRISPR ในมนุษย์เป็นประเภท IND/BLA; การขายชุดยีนบำบัด DIY สำหรับใช้เองผิดกฎหมาย | หน้าการใช้เองของ FDA |
| การอนุมัติทางคลินิก | ไม่พบยาแก้ไขอีพิยีนในมนุษย์ที่ได้รับการอนุมัติสำหรับหน้านี้ | — |
| ปริมาณทะเบียน | การศึกษา ClinicalTrials.gov **3** รายการสำหรับคำว่า epigenome editing / CRISPRoff / dCas9-KRAB (10 ธ.ค. 2026) | API |

## “การแก้ไขอีพิยีน” หมายถึงอะไร

ยา CRISPR-Cas9 แบบดั้งเดิม (เช่น [Casgevy](/th/genetic/casgevy/)) สร้างการแตกของ DNA แบบกำหนดเป้าหมายหรืออาศัยผลลัพธ์การแก้ไขในระดับลำดับ เครื่องมือแก้ไขอีพิยีนกลับดึงตัวเขียนหรือตัวลบเครื่องหมายโครมาตินมา:

- **การกระตุ้น (กลุ่ม CRISPRa):** dCas9-p300 ของ Hilton เร่งปฏิกิริยาการเติมหมู่อะซิทิลบนไลซีน 27 ของฮิสโตน H3 ที่ตำแหน่งเป้าหมาย ทำให้เกิดการกระตุ้นการถอดรหัสที่แข็งแกร่งจากโปรโมเตอร์และเอนแฮนเซอร์ ด้วยความจำเพาะทั้งจีโนมสูงในการทดสอบที่รายงาน ต่างจากฟิวชันตัวกระตุ้นก่อนหน้า อะซิทิลทรานสเฟอเรสนี้กระตุ้นจากบริเวณเอนแฮนเซอร์ด้วยไกด์ RNA ตัวเดียว
- **การกดการแสดงออก / ความจำ (กลุ่ม CRISPRi / CRISPRoff):** Nuñez et al. อธิบาย CRISPRoff ว่าเป็นตัวเขียนความจำอีพิเจเนติกแบบตั้งโปรแกรมได้ การแสดงออกชั่วคราวเริ่มต้นเมทิลเลชัน DNA และการกดยีนที่จำเพาะสูงซึ่งคงอยู่ผ่านการแบ่งเซลล์แบบไมโทซิสและการเปลี่ยนเป็นเซลล์ประสาท การคัดกรองแสดงว่าการปิดยีนเป็นไปได้สำหรับยีนส่วนใหญ่ รวมถึงหลายยีนที่ไม่มีเกาะ CpG แบบคลาสสิก ซึ่งขยายแบบจำลองการปิดยีนที่เน้น CGI แบบดั้งเดิม

บทความทั้งสองไม่ใช่การทดลองทางคลินิก ทั้งสองสร้าง **ความสามารถในเซลล์** ไม่ใช่การบำบัดที่ได้รับการอนุมัติ

## เหตุใดจึงสำคัญสำหรับผู้อ่านด้านไบโอแฮ็ก

การตลาดบางครั้งทำให้ “CRISPR” เบลอเป็นคำสัญญา DIY เดียว การแก้ไขอีพิยีนทำให้ความแตกต่างสามประการชัดขึ้น:

1. **การตัดเทียบกับการปรับ.** การควบคุมที่รักษาลำดับไว้อาจลดความเสี่ยงด้านพิษต่อพันธุกรรมบางอย่างของ DSB—แต่แนะนำคำถามเรื่องนอกเป้าหมายอีพิเจเนติกที่คงทนและการถ่ายทอดได้ของตนเอง (โดยเฉพาะความจำแบบ CRISPRoff)
2. **เครื่องมือในห้องปฏิบัติการ ≠ ยา.** การนำส่ง ภูมิคุ้มกัน ความจำเพาะ และความเสถียรของโครมาตินระยะยาวยังต้องการชุดเอกสารระดับ IND
3. **ชุดผิดกฎหมาย.** หน้าการใช้เองของ FDA และ Zettler et al. (2019) เกี่ยวกับการแฮ็กชีวภาพทางพันธุกรรมใช้ได้ทุกครั้งที่มีคนขาย “CRISPR สำหรับมนุษย์” นอกเส้นทางที่อยู่ภายใต้การกำกับดูแล—รวมถึงชุดที่อ้างกลไกอีพิเจเนติกแทนการตัด ดู [ข้อกล่าวอ้างยีนบำบัดแบบ DIY](/th/genetic/diy-gene-therapy/)

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| dCas9-p300 สามารถกระตุ้นยีนจากโปรโมเตอร์/เอนแฮนเซอร์ผ่าน H3K27ac | B (เครื่องมือ) | Hilton 2015 |
| CRISPRoff สามารถเริ่มการปิดยีนที่ถ่ายทอดได้ซึ่งคงอยู่ผ่านการเปลี่ยนสภาพ | B (เครื่องมือ) | Nuñez 2021 |
| การแก้ไขอีพิยีนเป็นประเภทการบำบัดในมนุษย์ที่ได้รับการอนุมัติจาก FDA | ไม่พบหลักฐาน | — |
| การขายชุดยีนบำบัด DIY สำหรับใช้เองผิดกฎหมายในกรอบของสหรัฐฯ ที่อ้างถึง | กฎระเบียบ | หน้า FDA |

## คำถามที่ยังเปิดอยู่

- โรคใดต้องการการปิดยีนอีพิเจเนติกที่คงทนเทียบกับ CRISPRi ที่กลับคืนได้
- เครื่องหมาย CRISPRoff ในเนื้อเยื่อมนุษย์ปฐมภูมิตลอดหลายปีเสถียรเพียงใด
- เครื่องมือแก้ไขอีพิยีนทางคลินิกจะเผชิญคอขวดการนำส่งเดียวกับ CRISPR แบบนิวคลีเอสหรือไม่ (LNP ทรอพิซึมของ AAV การให้ซ้ำ)

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางปรับขนาด เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม สูตรไกด์ RNA หรือสถานที่ซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [CRISPR-Cas9](/th/genetic/crispr-cas9/)
- [การตัดต่อแบบ base และ prime](/th/genetic/base-and-prime-editing/)
- [ความปลอดภัยของการตัดต่อยีน](/th/genetic/editing-safety/)
- [ข้ออ้างยีนบำบัด DIY](/th/genetic/diy-gene-therapy/)
- [นาฬิกาอีพิเจเนติก](/th/genetic/epigenetic-clocks/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
