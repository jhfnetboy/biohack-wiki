---
title: "นิวคลีเอสแบบซิงก์ฟิงเกอร์และ TALEN"
titleZh: "锌指核酸酶与 TALEN"
description: "นิวคลีเอสแบบตั้งโปรแกรมได้ที่มาก่อน CRISPR ในคลินิกและห้องปฏิบัติการ: ZFN ของ Urnov 2005, TALEN ของ Miller 2011 และเหตุใด Cas9 จึงเข้ามาแทนที่สำหรับการแก้ไขส่วนใหญ่"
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
regulatoryStatus: "แนวทาง ZFN และ TALEN เข้าสู่การวิจัยทางคลินิกแล้ว; ยังคงเป็นเทคโนโลยีการแก้ไขยีนภายใต้การกำกับดูแลของ CBER เมื่อใช้ในมนุษย์ CRISPR ครองความนิยมของเครื่องมือในภายหลัง"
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

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

นิวคลีเอสแบบซิงก์ฟิงเกอร์ (zinc-finger nucleases, ZFN) และนิวคลีเอสแบบเอฟเฟกเตอร์คล้ายตัวกระตุ้นการถอดรหัส (transcription activator–like effector nucleases, TALEN) เป็นเครื่องมือแก้ไขจีโนมที่นำทางด้วยโปรตีน ซึ่งมาก่อนคลื่น CRISPR ที่นำทางด้วย RNA ยังปรากฏในเรื่องราวทางคลินิกและการผลิต และทำให้ชัดเจนว่า “นิวคลีเอสแบบตั้งโปรแกรมได้” หมายถึงอะไรก่อน Cas9 หน้านี้เป็นประวัติศาสตร์และเชิงเปรียบเทียบ—ไม่ใช่บทเรียนการออกแบบ

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| ความก้าวหน้าของ ZFN | Urnov 2005: ZFN ที่ *IL2RG* ผ่าน HDR เซลล์ที่ถูกดัดแปลง **>18%** (ไม่มีการคัดเลือก); ประมาณ **7%** ทั้งสองอัลลีล | *Nature* |
| สถาปัตยกรรม TALEN | Miller et al. (2011) รายงานสถาปัตยกรรมนิวคลีเอส TALE ที่มีประสิทธิภาพ; Hockemeyer 2011 ใช้ TALEN ในเซลล์พหุศักยภาพของมนุษย์ | *Nat Biotechnol* |
| การทดลอง ZFN ในมนุษย์ | Tebas et al. (2014): เซลล์ CD4 ที่ปรับ CCR5 ด้วย ZFN ของผู้ป่วยเองใน HIV; เซลล์ที่ดัดแปลงคงอยู่ (ครึ่งชีวิตประมาณ 48 สัปดาห์) | *NEJM* |
| เทียบกับ CRISPR | การออกแบบโปรตีนใหม่ต่อเป้าหมาย เทียบกับ Cas9 ที่ใช้ร่วมกัน + ไกด์ RNA ใหม่ | ประวัติของสาขา |

## คืออะไร

ZFN เชื่อมต่ออาร์เรย์จับ DNA แบบซิงก์ฟิงเกอร์ Cys2His2 ที่วิศวกรรมเข้ากับโดเมนนิวคลีเอส FokI; ไดเมอร์ตัด DNA TALEN แทนที่ฟิงเกอร์ด้วยการซ้ำของ TALE ซึ่งแต่ละหน่วยชอบเบสหนึ่งตัว และใช้ FokI เช่นกัน ทั้งสองสร้างการแตกของสายคู่แบบกำหนดเป้าหมายที่เซลล์ซ่อมแซมด้วย NHEJ หรือ HDR—ตรรกะการซ่อมแซมเดียวกับที่นิวคลีเอส CRISPR ใช้ในภายหลัง แต่ต้องวิศวกรรมโปรตีนมากขึ้นต่อตำแหน่ง

## บทความที่เป็นหมุดหมายและหมายเหตุทางคลินิก

1. **Urnov 2005** — ZFN ที่กำหนดเป้าหมายการกลายพันธุ์ *IL2RG* ของ SCID-X1 ให้เซลล์มนุษย์ที่ถูกดัดแปลงยีน **>18%** โดยไม่มีการคัดเลือก; ประมาณ **7%** ได้รับการแก้ไขที่ต้องการบนโครโมโซม X **ทั้งสอง** ข้าง (*Nature*; PMID 15806097) ความถี่ในเซลล์ T ของมนุษย์สูงใกล้เคียงกันในรายงานนั้น
2. **Miller 2011** — สถาปัตยกรรมนิวคลีเอส TALE สำหรับการแก้ไขจีโนมอย่างมีประสิทธิภาพ (*Nat Biotechnol*)
3. **Hockemeyer 2011** — การวิศวกรรมเซลล์พหุศักยภาพของมนุษย์ด้วย TALEN
4. **Tebas 2014 (CCR5 ZFN, HIV).** การให้เซลล์ T CD4 ของผู้ป่วยเองที่ดัดแปลงด้วย ZFN: จำนวน CD4 ค่ามัธยฐานเพิ่มขึ้นจาก **448** เป็น **1517**/มม.³ ที่สัปดาห์ที่ 1 (P&lt;0.001); เซลล์ที่ดัดแปลง CCR5 คิดเป็น **13.9%** ของเซลล์ CD4 ในกระแสเลือดที่ 1 สัปดาห์ โดยมีครึ่งชีวิตเฉลี่ยประมาณ **48 สัปดาห์** ระหว่างการหยุดการรักษา เซลล์ที่ดัดแปลงลดลงช้ากว่าเซลล์ที่ไม่ดัดแปลง (−1.81 เทียบกับ −7.25 เซลล์/วัน; P=0.02) มีเหตุการณ์ไม่พึงประสงค์ร้ายแรงหนึ่งรายการที่เกิดจากปฏิกิริยาต่อการถ่ายเลือด RNA ของ HIV ตรวจไม่พบในผู้ป่วยหนึ่งจากสี่รายที่ประเมินได้ในช่วงเวลาของรายงานนั้น

## หมายเหตุทางคลินิกและอุตสาหกรรม

โปรแกรม ZFN/TALEN เข้าสู่มนุษย์ก่อนที่ CRISPR จะขยายตัว ไปป์ไลน์หลายรายการเปลี่ยนแพลตฟอร์มในภายหลังเพื่อความเร็วในการออกแบบ แต่เครื่องมือแก้ไขที่นำทางด้วยโปรตีนยังคงเกี่ยวข้องในกรณีที่ทรัพย์สินทางปัญญา ความจำเพาะ หรือประวัติการผลิตเอื้ออำนวย ดู [CRISPR-Cas9](/th/genetic/crispr-cas9/) และ [ความปลอดภัยของการแก้ไข](/th/genetic/editing-safety/)


## สัญญาณ ZFN ทางคลินิก (Tebas 2014)

Tebas et al. (*NEJM* 2014; NCT00842634) ให้เซลล์ T CD4 ของผู้ป่วยเองที่ถูกทำลาย *CCR5* ด้วย ZFN แก่ผู้ติดเชื้อ HIV **12** รายที่ได้รับ ART ประมาณ **11–28%** ของเซลล์ที่ให้ประมาณ 10 พันล้านเซลล์ถูกดัดแปลง มี SAE ที่เกี่ยวข้องกับการให้ยาหนึ่งรายการ (ปฏิกิริยาต่อการถ่ายเลือด) CD4 ค่ามัธยฐานเพิ่มขึ้น **448 → 1517**/มม.³ ที่สัปดาห์ที่ 1 ระหว่างการหยุดการรักษาเพื่อวิเคราะห์ เซลล์ที่ดัดแปลงลดลงช้ากว่าเซลล์ที่ไม่ดัดแปลง (−1.81 เทียบกับ −7.25 เซลล์/วัน; P=0.02) RNA ของ HIV ตรวจไม่พบใน **1/4** ของผู้ป่วยที่ประเมินได้ นี่เป็นสัญญาณด้านความปลอดภัย/การพิสูจน์แนวคิด ไม่ใช่มาตรฐานการดูแลที่รักษาให้หาย

| รายการ | ค่า | แหล่งที่มา |
| --- | --- | --- |
| N | 12 | Tebas 2014 |
| สัดส่วนที่ดัดแปลงที่ให้ | 11–28% | Tebas 2014 |
| CD4 ค่ามัธยฐานสัปดาห์ที่ 1 | 1517 /มม.³ (จาก 448) | Tebas 2014 |
| RNA ของ HIV ตรวจไม่พบใน ATI | 1 จาก 4 รายที่ประเมินได้ | Tebas 2014 |


## เหตุใด CRISPR จึงเข้ามาแทนที่โปรแกรมส่วนใหญ่

ZFN และ TALEN ต้องออกแบบโปรตีนใหม่สำหรับแต่ละเป้าหมายใหม่; CRISPR เปลี่ยนเป้าหมายด้วยไกด์ RNA ความไม่สมมาตรด้านวิศวกรรมนี้—ไม่ใช่ข้ออ้างว่า CRISPR ปลอดภัยกว่าเสมอ—อธิบายความนิยมของแพลตฟอร์มหลังปี 2012–2013 งาน ZFN ทางคลินิก (Tebas 2014) ยังคงเป็นการพิสูจน์ที่มีความสำคัญทางประวัติศาสตร์ว่านิวคลีเอสแบบตั้งโปรแกรมได้สามารถเข้าสู่มนุษย์ได้

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| ZFN สามารถแก้ไขยีนมนุษย์ภายในเซลล์ได้ด้วยความถี่สูงโดยไม่มีการคัดเลือก (>18% ในแบบจำลอง SCID ของ Urnov) | สะพาน A/D | Urnov 2005 |
| TALEN ทำให้เกิดสถาปัตยกรรมการแก้ไขจีโนมที่มีประสิทธิภาพ | A/วิธีการ | Miller 2011; Hockemeyer 2011 |
| เซลล์ T ที่ดัดแปลงด้วย CCR5-ZFN สามารถคงอยู่ในผู้ติดเชื้อ HIV | A | Tebas 2014 |
| ZFN/TALEN ล้าสมัยโดยสิ้นเชิงหลัง CRISPR | กล่าวเกินจริง | การใช้เฉพาะกลุ่มที่ยังดำเนินอยู่ |

## คำถามที่ยังเปิดอยู่

- แพลตฟอร์ม ZFN/TALEN ยังคงมีข้อได้เปรียบด้านทรัพย์สินทางปัญญาหรือความจำเพาะเหนือ CRISPR ในไปป์ไลน์ปี 2026 ที่ใด
- นิวคลีเอสที่นำทางด้วยโปรตีนสามารถลดกลุ่มผลนอกเป้าหมายบางอย่างของไกด์ RNA ได้มากพอที่จะมีความสำคัญทางคลินิกหรือไม่

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางปรับขนาด เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม พารามิเตอร์การออกแบบนิวคลีเอส หรือสถานที่ซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [Precision BioSciences](/th/companies/precision-biosciences/) (การเปรียบเทียบ ARCUS)
- [Sangamo Therapeutics](/th/companies/sangamo-therapeutics/)
- [CRISPR-Cas9](/th/genetic/crispr-cas9/)
- [การตัดต่อแบบ base และ prime](/th/genetic/base-and-prime-editing/)
- [ความปลอดภัยของการตัดต่อยีน](/th/genetic/editing-safety/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
