---
title: "การกระตุ้นด้วยไฟฟ้าเชิงหน้าที่ (FES)"
titleZh: "功能性电刺激（FES）"
description: "การกระตุ้นเส้นประสาทและกล้ามเนื้อด้วยไฟฟ้าเพื่อฟื้นฟูการเคลื่อนไหวหลังโรคหลอดเลือดสมองหรือการบาดเจ็บไขสันหลัง ตั้งแต่อุปกรณ์แก้เท้าตกปี 1961 ไปจนถึงแขนที่ควบคุมด้วย BCI"
entityType: "topic"
domain: "bionic"
domains:
  - "bionic"
  - "neurohacking"
aliases:
  - "FES"
  - "neuromuscular electrical stimulation"
  - "NMES"
  - "foot drop stimulator"
  - "neuroprosthesis"
  - "Freehand system"
evidenceLevel: "A"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
regulatoryStatus: "สหรัฐฯ: เครื่องกระตุ้นระบบประสาทกล้ามเนื้อเชิงหน้าที่แบบภายนอกเป็นอุปกรณ์ Class II (21 CFR 882.5810); เครื่องกระตุ้นระบบประสาทกล้ามเนื้อแบบฝังเป็นอุปกรณ์ Class III (21 CFR 882.5860) เช่น Freehand PMA 1997"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/13761879/"
    title: "LIBERSON WT et al. (1961). Functional electrotherapy: stimulation of the peroneal nerve synchronized with the swing phase of the gait of hemiplegic patients. Arch Phys Med Rehabil 42:101-5"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/11588741/"
    title: "Peckham PH et al. (2001). Efficacy of an implanted neuroprosthesis for restoring hand grasp in tetraplegia: a multicenter study. Arch Phys Med Rehabil 82(10):1380-8 doi:10.1053/apmr.2001.25910"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23640829/"
    title: "Kluding PM et al. (2013). Foot drop stimulation versus ankle foot orthosis after stroke: 30-week outcomes. Stroke 44(6):1660-9 doi:10.1161/STROKEAHA.111.000334"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23558080/"
    title: "Everaert DG et al. (2013). Effect of a foot-drop stimulator and ankle-foot orthosis on walking performance after stroke: a multicenter randomized controlled trial. Neurorehabil Neural Repair 27(7):579-91 doi:10.1177/1545968313481278"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25634620/"
    title: "Howlett OA et al. (2015). Functional electrical stimulation improves activity after stroke: a systematic review with meta-analysis. Arch Phys Med Rehabil 96(5):934-43 doi:10.1016/j.apmr.2015.01.013"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28245858/"
    title: "Eraifej J et al. (2017). Effectiveness of upper limb functional electrical stimulation after stroke for the improvement of activities of daily living and motor function: a systematic review and meta-analysis. Syst Rev 6(1):40 doi:10.1186/s13643-017-0435-5"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27074513/"
    title: "Bouton CE et al. (2016). Restoring cortical control of functional movement in a human with quadriplegia. Nature 533(7602):247-50 doi:10.1038/nature17435"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28363483/"
    title: "Ajiboye AB et al. (2017). Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration. Lancet 389(10081):1821-1830 doi:10.1016/S0140-6736(17)30601-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/pma.json?search=pma_number:P950035&sort=decision_date:asc&limit=1"
    title: "openFDA PMA record P950035: NeuroControl Freehand System, approved 15 Aug 1997 (product code GZC, implanted neuromuscular stimulator)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:GZI"
    title: "openFDA classification: Stimulator, Neuromuscular, External Functional (GZI), Class 2, 21 CFR 882.5810"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:GZC"
    title: "openFDA classification: Stimulator, Neuromuscular, Implanted (GZC), Class 3, 21 CFR 882.5860"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 14
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

การกระตุ้นด้วยไฟฟ้าเชิงหน้าที่ (functional electrical stimulation, FES) ใช้พัลส์ไฟฟ้ากับเส้นประสาทหรือกล้ามเนื้อเพื่อให้กล้ามเนื้อที่เป็นอัมพาตหรืออ่อนแรงหดตัวในจังหวะที่เหมาะสมสำหรับงาน เช่น การยกเท้าขณะเดินหรือการกำมือเพื่อจับ อุปกรณ์มีตั้งแต่เครื่องกระตุ้นภายนอกที่สวมบนขาไปจนถึงระบบฝังทั้งหมด และกลุ่มวิจัยในปัจจุบันขับเคลื่อน FES จากอุปกรณ์ฝังในสมอง หน้านี้ไม่ให้พารามิเตอร์การกระตุ้น ตำแหน่งอิเล็กโทรด หรือระยะเวลาของแต่ละครั้ง

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| เท้าตกหลังโรคหลอดเลือดสมอง | เครื่องกระตุ้นแก้เท้าตกปรับปรุงการเดินได้ประมาณเท่ากับอุปกรณ์พยุงข้อเท้า-เท้า; ผู้ใช้มักชอบเครื่องกระตุ้น | A |
| แขนและมือหลังโรคหลอดเลือดสมอง | อภิวิเคราะห์พบผลระดับปานกลางต่อกิจกรรม แต่คุณภาพหลักฐานต่ำมากสำหรับผลลัพธ์ด้านการใช้ชีวิตประจำวัน | A (คุณภาพต่ำ) |
| การจับในผู้เป็นอัมพาตทั้งสี่ | อุปกรณ์ประสาทเทียมแบบฝังปรับปรุงแรงหยิบและความเป็นอิสระใน 50 คน | B |
| FES ที่ควบคุมด้วยสมอง | การศึกษาผู้เข้าร่วมรายเดียวฟื้นฟูการเอื้อมและการจับ | B |
| ได้รับอนุมัติหรือไม่ | ใช่ ระบบภายนอก (Class II); ระบบ Freehand แบบฝังได้รับ PMA ในปี 1997 |  |

## ประวัติ

| ปี | เหตุการณ์สำคัญ |
| --- | --- |
| 1961 | Liberson et al. กระตุ้นเส้นประสาท peroneal ให้ตรงกับช่วงแกว่งขาของการเดินในผู้เป็นอัมพาตครึ่งซีก ซึ่งเป็นเครื่องกระตุ้นแก้เท้าตกรุ่นแรก |
| 1997 | FDA อนุมัติ NeuroControl Freehand System (PMA P950035) ซึ่งเป็นอุปกรณ์ประสาทเทียมแบบฝังสำหรับการจับด้วยมือ |
| 2001 | Peckham et al. รายงานการศึกษา Freehand แบบหลายศูนย์ในผู้เป็นอัมพาตทั้งสี่ 50 ราย |
| 2013 | RCT สองฉบับ (Kluding; Everaert) เปรียบเทียบเครื่องกระตุ้นแก้เท้าตกกับอุปกรณ์พยุงข้อเท้า-เท้าหลังโรคหลอดเลือดสมอง |
| 2016 | Bouton et al. (*Nature*) ใช้สัญญาณภายในเปลือกสมองเพื่อขับเคลื่อนระบบกระตุ้นระบบประสาทกล้ามเนื้อความละเอียดสูงที่ออกแบบเฉพาะ ทำให้ชายที่เป็นอัมพาตทั้งสี่ควบคุมข้อมือและนิ้วได้ |
| 2017 | Ajiboye et al. (*Lancet*) รวม BCI ภายในเปลือกสมองกับ FES แบบฝัง ทำให้ชายที่เป็นอัมพาตทั้งสี่เอื้อม ดื่มกาแฟ และป้อนอาหารตนเองได้ |

## การทดลองสำคัญ

| การศึกษา | การออกแบบ | ผล |
| --- | --- | --- |
| Peckham 2001, *Arch Phys Med Rehabil* | การศึกษาหลายศูนย์ ผู้เป็นอัมพาตทั้งสี่ 50 ราย ระบบแบบฝัง | แรงหยิบมากขึ้นในทั้ง 50 ราย; ทั้ง 49 รายที่ได้รับการทดสอบมีความเป็นอิสระในกิจกรรมประจำวันมากขึ้น; มากกว่า 90% รายงานการใช้ที่บ้าน |
| Kluding 2013, *Stroke* | RCT ผู้ป่วยโรคหลอดเลือดสมองเรื้อรัง 197 ราย 30 สัปดาห์ | ความเร็วการเดินดีขึ้นในทั้งสองกลุ่มโดยไม่มีความแตกต่างระหว่างกลุ่ม; ความพึงพอใจสูงกว่าด้วยเครื่องกระตุ้น |
| Everaert 2013, *Neurorehabil Neural Repair* | RCT หลายศูนย์ที่มีแขนแบบไขว้ โรคหลอดเลือดสมองภายใน 12 เดือน | อุปกรณ์ทั้งสองให้ผลได้เชิงหน้าที่เทียบเท่ากัน; ผู้ใช้จำนวนมากกว่าชอบเครื่องกระตุ้น |
| Howlett 2015, *Arch Phys Med Rehabil* | อภิวิเคราะห์ 18 การทดลอง | ผลระดับปานกลางต่อกิจกรรมเมื่อเทียบกับการไม่ได้รับการแทรกแซง (SMD 0.40) และเมื่อเทียบกับการฝึกเพียงอย่างเดียว (SMD 0.56); ผลเล็กต่อความเร็วการเดิน |
| Eraifej 2017, *Syst Rev* | อภิวิเคราะห์ 20 การศึกษา รยางค์บนหลังโรคหลอดเลือดสมอง | โดยรวมไม่มีประโยชน์ที่มีนัยสำคัญต่อมาตรวัดการใช้ชีวิตประจำวันเชิงวัตถุวิสัย; มีประโยชน์เมื่อเริ่มภายในประมาณ 2 เดือน; หลักฐานทั้งหมดมีคุณภาพต่ำมาก (GRADE) |
| Ajiboye 2017, *Lancet* | ผู้เข้าร่วมรายเดียว BCI แบบฝังร่วมกับ FES | การเอื้อมเพื่อดื่มตามจังหวะของตนเอง (11 จาก 12 ครั้งในหนึ่งรอบ) และการป้อนอาหารตนเอง |

## กฎระเบียบ

- **สหรัฐอเมริกา.** เครื่องกระตุ้นระบบประสาทกล้ามเนื้อเชิงหน้าที่แบบภายนอกเป็นอุปกรณ์ Class II (21 CFR 882.5810, รหัสผลิตภัณฑ์ GZI) เครื่องกระตุ้นระบบประสาทกล้ามเนื้อแบบฝังเป็นอุปกรณ์ Class III (21 CFR 882.5860, รหัสผลิตภัณฑ์ GZC); Freehand System ได้รับการอนุมัติภายใต้รหัสนั้นในปี 1997
- ระบบ FES ที่ควบคุมด้วยสมองอยู่ระหว่างการวิจัย
- ภูมิภาคอื่นไม่ได้ตรวจสอบสำหรับหน้านี้

## ภาพรวมอุตสาหกรรม

- บันทึก PMA ของ FDA ระบุ Biocontrol Technology เป็นผู้ยื่นคำขอสำหรับ NeuroControl Freehand System
- ผลิตภัณฑ์แก้เท้าตกและ FES เชิงพาณิชย์ในปัจจุบันไม่ได้ถูกตรวจสอบเป็นรายชิ้นสำหรับหน้านี้

## ข้อถกเถียงและความเสี่ยง

- **อุปกรณ์พยุงทำได้ดีพอ ๆ กันสำหรับการเดิน.** RCT ทั้งสองฉบับในปี 2013 พบว่าเครื่องกระตุ้นเทียบเท่าอุปกรณ์พยุงข้อเท้า-เท้าในผลลัพธ์เชิงหน้าที่; ข้อได้เปรียบส่วนใหญ่คือความชอบของผู้ใช้
- **หลักฐานรยางค์บนอ่อน.** Eraifej 2017 ให้คะแนนการวิเคราะห์ทั้งหมดว่ามีคุณภาพต่ำมากเนื่องจากความไม่เป็นเนื้อเดียวกัน จำนวนน้อย และการไม่มีการปกปิด
- **การฝัง.** ระบบแบบฝังเกี่ยวข้องกับการผ่าตัด; Freehand System อธิบายที่นี่จากผลปี 2001 เท่านั้น
- **กลุ่มตัวอย่าง BCI เล็กมาก.** FES ที่ควบคุมด้วยสมองได้รับการแสดงในผู้เข้าร่วมรายเดียว

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| การกระตุ้นแก้เท้าตกปรับปรุงการเดินหลังโรคหลอดเลือดสมอง | A | RCT สองฉบับ (เทียบเท่าอุปกรณ์พยุง) |
| FES ปรับปรุงกิจกรรมหลังโรคหลอดเลือดสมอง | A (ผลระดับปานกลาง) | อภิวิเคราะห์ 18 การทดลอง |
| FES แบบฝังฟื้นฟูการจับที่มีประโยชน์ในผู้เป็นอัมพาตทั้งสี่ | B | การศึกษาหลายศูนย์ 50 คน |
| FES ที่ขับเคลื่อนด้วย BCI ฟื้นฟูการเอื้อมและการจับ | B | การศึกษาผู้เข้าร่วมรายเดียว |

ระดับหลักฐานเป็นไปตาม[มาตราหลักฐาน](/th/overview/evidence-and-safety/)ของวิกินี้

## คำถามที่ยังเปิดอยู่

- FES ระยะแรกหลังโรคหลอดเลือดสมองดีกว่าจริง หรือเป็นสิ่งประดิษฐ์จากการศึกษาขนาดเล็ก
- FES ที่ขับเคลื่อนด้วย BCI จะกลายเป็นระบบที่นำกลับบ้านได้หรือไม่
- FES และการกระตุ้นไขสันหลังเปรียบเทียบหรือรวมกันอย่างไรสำหรับการเดิน

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางปรับขนาด เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือสถานที่ซื้อผลิตภัณฑ์ ไม่ให้ความแรง ความถี่ ตำแหน่งอิเล็กโทรด หรือระยะเวลาของแต่ละครั้งในปัจจุบัน ทางเลือกการฟื้นฟูควรอยู่กับแพทย์

## ดูเพิ่มเติม

- [ไบโอนิก](/th/bionic/)
- [การกระตุ้นไขสันหลังสำหรับการเดิน](/th/bionic/spinal-cord-stimulation-walking/)
- [โครงกระดูกภายนอก](/th/bionic/exoskeletons/)
- [การกระตุ้นจุลภาคภายในเปลือกสมอง](/th/neurohacking/bci/intracortical-microstimulation/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
