---
title: "ส่วนต่อประสานอิเล็กโทรคอร์ติโคกราฟี (ECoG)"
titleZh: "皮层脑电（ECoG）接口"
description: "อิเล็กโทรดบนพื้นผิวสมองแทนที่จะอยู่ในเนื้อสมอง: ประวัติ ECoG ผล BCI สำหรับการพิมพ์ การพูด และโครงกระดูกภายนอก การรับรองของ FDA และข้อจำกัด"
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
aliases:
  - "ECoG"
  - "electrocorticography"
  - "intracranial EEG"
  - "subdural grid"
  - "epidural ECoG"
  - "micro-ECoG"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "early-clinical"
regulatoryStatus: "กริด ECoG ใต้เยื่อดูราและอาร์เรย์ฟิล์มบาง Layer 7-T ของ Precision ได้รับการรับรอง 510(k) จาก FDA สำหรับการบันทึกทางคลินิกชั่วคราว ECoG BCI แบบเรื้อรังอยู่ระหว่างการวิจัย"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/9874481/"
    title: "Crone NE et al. (1998). Functional mapping of human sensorimotor cortex with electrocorticographic spectral analysis. II. Event-related synchronization in the gamma band. Brain 121 ( Pt 12):2301-15 doi:10.1093/brain/121.12.2301"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15876624/"
    title: "Leuthardt EC et al. (2004). A brain-computer interface using electrocorticographic signals in humans. J Neural Eng 1(2):63-71 doi:10.1088/1741-2560/1/2/001"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22273796/"
    title: "Schalk G et al. (2011). Brain-computer interfaces using electrocorticographic signals. IEEE Rev Biomed Eng 4:140-54 doi:10.1109/RBME.2011.2172408"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27959736/"
    title: "Vansteensel MJ et al. (2016). Fully Implanted Brain-Computer Interface in a Locked-In Patient with ALS. N Engl J Med 375(21):2060-2066 doi:10.1056/NEJMoa1608085"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31019317/"
    title: "Anumanchipalli GK et al. (2019). Speech synthesis from neural decoding of spoken sentences. Nature 568(7753):493-498 doi:10.1038/s41586-019-1119-1"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31587955/"
    title: "Benabid AL et al. (2019). An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. Lancet Neurol 18(12):1112-1122 doi:10.1016/S1474-4422(19)30321-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34260835/"
    title: "Moses DA et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. N Engl J Med 385(3):217-227 doi:10.1056/NEJMoa2027540"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612505/"
    title: "Metzger SL et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. Nature 620(7976):1037-1046 doi:10.1038/s41586-023-06443-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K191346"
    title: "FDA 510(k) K191346: Blackrock NeuroCoG subdural cortical electrodes (strips and grids), decision 14 Feb 2020"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K242618"
    title: "FDA 510(k) K242618: Layer 7-T (Precision Neuroscience), received 3 Sep 2024, decision 30 Mar 2025, 21 CFR 882.1310"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fiercebiotech.com/medtech/fda-clears-precision-neurosciences-minimally-invasive-brain-computer-interface-implant"
    title: "Fierce Biotech (17 Apr 2025). FDA clears Precision Neuroscience's minimally invasive brain-computer interface implant"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/study/NCT02224469"
    title: "ClinicalTrials.gov NCT02224469: First study with a brain implant to help locked-in patients communicate at home (Utrecht NeuroProsthesis)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37225984/"
    title: "Lorach H et al. (2023). Walking naturally after spinal cord injury using a brain-spine interface. Nature 618(7963):126-133 doi:10.1038/s41586-023-06094-5"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

อิเล็กโทรคอร์ติโคกราฟี (electrocorticography, ECoG) บันทึกกิจกรรมไฟฟ้าจากอิเล็กโทรดที่วางบนพื้นผิวสมอง ไม่ว่าจะใต้เยื่อดูรา (subdural) หรือบนเยื่อดูรา (epidural) อยู่ระหว่าง EEG จากหนังศีรษะและไมโครอิเล็กโทรดแบบแทงทะลุ: ใกล้เซลล์ประสาทมากกว่า EEG แต่ไม่มีเข็มในเนื้อเยื่อ ศัลยแพทย์โรคลมชักใช้กริด ECoG มาหลายทศวรรษเพื่อทำแผนที่ต้นกำเนิดของอาการชักและบริเวณภาษา หน้านี้ครอบคลุมว่า ECoG กลายเป็นสัญญาณของส่วนต่อประสานสมอง-คอมพิวเตอร์ (brain-computer interface, BCI) ได้อย่างไร การศึกษาในมนุษย์แสดงอะไร และภาพรวมด้านกฎระเบียบ ไม่อธิบายการผ่าตัด

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| แตกต่างจาก EEG และอาร์เรย์ Utah อย่างไร | อิเล็กโทรดวางอยู่บนเปลือกสมอง สัญญาณแรงกว่าและมีความถี่สูงกว่า EEG จากหนังศีรษะ แต่มาจากประชากรของเซลล์ประสาท ไม่ใช่เซลล์เดี่ยว | การทบทวน (Schalk 2011) |
| สัญญาณสำคัญ | กิจกรรม "ไฮแกมมา" (high gamma) (ประมาณ 75–100 Hz ขึ้นไป) ติดตามการกระตุ้นของเปลือกสมองเฉพาะที่ (Crone 1998) | การบันทึกทางคลินิก |
| ผล BCI ในมนุษย์ที่ดีที่สุด | การถอดรหัสคำพูดที่ค่ามัธยฐาน 78 คำต่อนาที (Metzger 2023); การพิมพ์ที่บ้านโดยผู้เป็น ALS ระยะท้าย (Vansteensel 2016) | การศึกษาผู้เข้าร่วมรายเดียว, B |
| สถานะด้านกฎระเบียบ | กริดใต้เยื่อดูราและอาร์เรย์ฟิล์มบาง (Layer 7-T) ได้รับการรับรอง 510(k) สำหรับการใช้ชั่วคราว การใช้ BCI แบบเรื้อรังอยู่ระหว่างการวิจัย | ฐานข้อมูล FDA |

## ประวัติ

- **การทำแผนที่ทางคลินิก.** ECoG เริ่มต้นเป็นเครื่องมือในการผ่าตัดโรคลมชัก Crone et al. (1998) บันทึก ECoG ใต้เยื่อดูราในผู้ป่วยห้ารายและแสดงว่ากิจกรรม "ไฮแกมมา" (แถบ 75–100 Hz) เพิ่มขึ้นระหว่างหรือก่อนการเคลื่อนไหวเล็กน้อย ในรูปแบบที่แตกต่างจากแกมมาต่ำและแอลฟา ไฮแกมมากลายเป็นคุณลักษณะหลักของ BCI
- **ECoG BCI แรก.** Leuthardt et al. (2004) รายงานว่าผู้ป่วยที่ติดตามโรคลมชักสี่รายเรียนรู้การควบคุมเคอร์เซอร์หนึ่งมิติภายใน 3–24 นาทีของการฝึก ด้วยความสำเร็จ 74–100% ในงานแบบสองทางเลือก สัญญาณ ECoG สูงถึง 180 Hz ยังมีข้อมูลเกี่ยวกับทิศทางจอยสติ๊กสองมิติ
- **การทบทวน.** Schalk และ Leuthardt (2011) สรุปว่าทำไม ECoG จึงถูกมองว่าเป็นตัวเลือกสำหรับ BCI แบบเรื้อรังที่ทนทาน: สะท้อนรายละเอียดของการกระทำจริงและการกระทำที่จินตนาการ โดยหลีกเลี่ยงการแทงทะลุเนื้อเยื่อสมอง

## หลักฐานในมนุษย์

| การศึกษา | การออกแบบ | สิ่งที่แสดง |
| --- | --- | --- |
| Vansteensel 2016, *NEJM* | ผู้เป็น ALS ระยะท้าย 1 ราย; อิเล็กโทรดใต้เยื่อดูราแบบฝังทั้งหมดพร้อมเครื่องส่งสัญญาณที่หน้าอก (NCT02224469) | พิมพ์ที่บ้านได้อย่างอิสระ 28 สัปดาห์หลังการติดตั้ง ในอัตราเทียบเท่าสองตัวอักษรต่อนาที เสริมและบางครั้งแทนที่อุปกรณ์ติดตามการเคลื่อนไหวตาของผู้ป่วย |
| Anumanchipalli 2019, *Nature* | ผู้ป่วยโรคลมชักที่ติดกริดชั่วคราว | สังเคราะห์คำพูดที่ได้ยินจากกิจกรรมเปลือกสมองผ่านการเคลื่อนไหวของอวัยวะออกเสียงที่ถอดรหัสได้ ผู้ฟังสามารถถอดความได้ในการทดสอบแบบคำศัพท์ปิด |
| Benabid 2019, *Lancet Neurol* | ชาย 1 รายที่เป็นอัมพาตทั้งสี่ระดับ C4–C5; เครื่องบันทึกบนเยื่อดูราแบบไร้สายสองชุด ชุดละ 64 อิเล็กโทรด (WIMAGINE) | ตลอด 24 เดือน เขาควบคุมตัวแทนในบ้าน (สำเร็จ 64.0%) และโครงกระดูกภายนอกในห้องปฏิบัติการ (สำเร็จ 70.9%) ได้ถึงแปดองศาอิสระ ตัวถอดรหัสทำงานได้ประมาณ 7 สัปดาห์โดยไม่ต้องปรับเทียบใหม่ |
| Moses 2021, *NEJM* | ชาย 1 รายที่พูดไม่ได้หลังโรคหลอดเลือดสมองที่ก้านสมอง; อาร์เรย์ใต้เยื่อดูราความหนาแน่นสูง | ถอดรหัสประโยคแบบเรียลไทม์ที่ค่ามัธยฐาน 15.2 คำต่อนาที ด้วยอัตราความผิดพลาดของคำค่ามัธยฐาน 25.6% จากคำศัพท์ 50 คำ สัญญาณเสถียรตลอด 81 สัปดาห์ |
| Metzger 2023, *Nature* | ผู้เข้าร่วมการทดลองทางคลินิก 1 รายที่มีอัมพาตรยางค์และเสียงรุนแรง | ข้อความคำศัพท์ขนาดใหญ่ที่ค่ามัธยฐาน 78 คำต่อนาที (อัตราความผิดพลาดของคำ 25%) บวกเสียงสังเคราะห์และตัวแทนใบหน้าพูดได้ โดยใช้การฝึกตัวถอดรหัสน้อยกว่าสองสัปดาห์ |

## กฎระเบียบ

- **สหรัฐอเมริกา.** อิเล็กโทรดใต้เยื่อดูราชั่วคราวได้รับการรับรองผ่าน 510(k) ตัวอย่างเช่น K191346 ครอบคลุมแถบและกริดใต้เยื่อดูรา Blackrock NeuroCoG (ตัดสินใจ 14 กุมภาพันธ์ 2020) อาร์เรย์ฟิล์มบาง Layer 7-T ของ Precision Neuroscience ได้รับการรับรอง 510(k) K242618 ภายใต้ 21 CFR 882.1310 (ตัดสินใจ 30 มีนาคม 2025) Fierce Biotech รายงานการรับรองนี้ว่าเป็นอุปกรณ์ฝังชั่วคราวได้นานถึง 30 วัน มีอิเล็กโทรด 1,024 ตัว และกล่าวว่าบริษัททดสอบในผู้ป่วย 37 ราย ส่วนใหญ่เป็นการทดสอบสั้น ๆ ระหว่างการผ่าตัดประสาท
- **ECoG BCI แบบเรื้อรัง** ยังอยู่ระหว่างการวิจัย การศึกษาการใช้ที่บ้านของ Utrecht (NCT02224469) ระบุว่าเสร็จสิ้นแล้ว
- **สหภาพยุโรป จีน ไทย.** ไม่พบการอนุญาตการตลาดสำหรับ ECoG BCI แบบเรื้อรัง

## ภาพรวมอุตสาหกรรม

- **Precision Neuroscience** (ก่อตั้งปี 2021) สร้างอาร์เรย์พื้นผิวแบบฟิล์มบาง; ดู[หน้าบริษัท](/th/companies/precision-neuroscience/) Fierce Biotech รายงานการระดมทุน Series C มูลค่า 104 ล้านดอลลาร์ในเดือนธันวาคม 2024
- **Clinatec / CEA (Grenoble)** พัฒนาอุปกรณ์ฝังบนเยื่อดูรา WIMAGINE ที่ใช้ใน Benabid 2019 นักวิจัยของ Clinatec ยังร่วมเขียนส่วนต่อประสานสมอง-ไขสันหลังแบบฝังทั้งหมดที่ทำให้ชายที่เป็นอัมพาตทั้งสี่ยืนและเดินได้ (Lorach 2023; ดู[การกระตุ้นไขสันหลัง](/th/bionic/spinal-cord-stimulation-walking/))
- **ECoG ทางคลินิก** กริดและแถบสำหรับการผ่าตัดโรคลมชักเป็นตลาดที่ตั้งมั่นแล้ว หน้านี้ไม่ระบุขนาดตลาดเนื่องจากไม่ได้เปิดดูจากบริษัทวิจัยที่ระบุชื่อ

## ข้อถกเถียงและความเสี่ยง

- **ไม่ใช่เทคโนโลยีเดียว.** "ECoG" ครอบคลุมกริดทางคลินิกชั่วคราว อุปกรณ์ฝังบนเยื่อดูราแบบเรื้อรัง และอาร์เรย์ฟิล์มบางความหนาแน่นสูงมาก ผลจากแบบหนึ่งไม่ได้ถ่ายโอนไปอีกแบบโดยอัตโนมัติ
- **ผู้เข้าร่วมรายเดียว.** ผล ECoG BCI แบบเรื้อรังทั้งหมดข้างต้นมาจากคนละหนึ่งคน
- **ข้อแลกเปลี่ยนด้านความละเอียด.** อิเล็กโทรดพื้นผิวหลีกเลี่ยงการแทงทะลุเนื้อเยื่อแต่บันทึกกิจกรรมแบบรวม จึงอาจจำกัดงานถอดรหัสบางอย่างเมื่อเทียบกับการบันทึกเซลล์ประสาทเดี่ยว
- **ยังต้องมีการผ่าตัด.** การวางใต้เยื่อดูราและบนเยื่อดูราต้องเปิดกะโหลกหรือกรีดกะโหลก ซึ่งมีความเสี่ยงจากการผ่าตัด

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| ECoG ไฮแกมมาติดตามการกระตุ้นของเปลือกสมองเฉพาะที่ | B | การบันทึกทางคลินิกในผู้ป่วยโรคลมชัก |
| ECoG สามารถขับเคลื่อน BCI สำหรับการควบคุมเคอร์เซอร์และการพิมพ์ | B | การศึกษาขนาดเล็ก (Leuthardt 2004; Vansteensel 2016) |
| ECoG สามารถถอดรหัสความพยายามพูดเป็นข้อความและเสียง | B | การศึกษาผู้เข้าร่วมรายเดียว (Moses 2021; Metzger 2023) |
| ECoG BCI แบบเรื้อรังยังคงเสถียรเป็นเวลาหลายปี | B, จำกัด | 81 สัปดาห์ (Moses 2021); 24 เดือน (Benabid 2019) |

ระดับหลักฐานเป็นไปตาม[มาตราหลักฐาน](/th/overview/evidence-and-safety/)ของวิกินี้

## คำถามที่ยังเปิดอยู่

- ผลจากอาร์เรย์ ECoG ชนิดหนึ่ง (กริดชั่วคราว อุปกรณ์ฝังเรื้อรังนอกเยื่อหุ้มสมองชั้นดูรา อาร์เรย์ฟิล์มบาง) สามารถทำซ้ำได้ด้วยอีกชนิดหนึ่งหรือไม่?
- ผล ECoG เรื้อรังจากผู้เข้าร่วมรายเดียวจะยังคงอยู่ในกลุ่มตัวอย่างที่ใหญ่ขึ้นหรือไม่?
- สำหรับงานถอดรหัสใดบ้างที่กิจกรรมรวมที่บันทึกได้ที่พื้นผิวจำกัดประสิทธิภาพเมื่อเทียบกับการบันทึกเซลล์ประสาทเดี่ยว?

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [ส่วนต่อประสานสมองกับคอมพิวเตอร์](/th/neurohacking/bci/)
- [อาร์เรย์ Utah และ BrainGate](/th/neurohacking/bci/utah-array/)
- [การถอดรหัสเสียงพูด](/th/neurohacking/bci/speech-decoding/)
- [Precision Neuroscience](/th/companies/precision-neuroscience/)
- [กระบวนทัศน์ EEG](/th/neurohacking/noninvasive/eeg-paradigms/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
