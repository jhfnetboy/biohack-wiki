---
title: "เซนเซอร์ฝังในร่างกาย"
titleZh: "植入式传感器"
description: "เครื่องเฝ้าติดตามฝังในร่างกายที่อยู่ภายใต้การกำกับ เช่น CGM Eversense และเซนเซอร์จังหวะ/ความดันหัวใจ—ข้อมูลความแม่นยำ การอนุมัติ และความแตกต่างจากแกดเจ็ตของกรินเดอร์"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "Eversense"
  - "implantable CGM"
  - "implantable cardiac monitor"
  - "CardioMEMS"
evidenceLevel: "A"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "CGM Eversense ได้รับการอนุมัติจาก FDA 21 มิ.ย. 2018 (เซนเซอร์ 90 วัน) เครื่องเฝ้าติดตามหัวใจฝังในร่างกายและเซนเซอร์ความดัน PA เป็นอุปกรณ์การแพทย์ Class II/III ที่อยู่ภายใต้การกำกับและมีข้อบ่งใช้ตามฉลาก—ไม่ใช่แบบทำเอง"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-continuous-glucose-monitoring-system-fully-implantable-glucose-sensor-and"
    title: "FDA (21 Jun 2018). Approves Eversense CGM with fully implantable sensor"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29381090/"
    title: "Christiansen MP et al. (2018). PRECISE II Eversense accuracy. Diabetes Technol Ther 20(3):197-206"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30925083/"
    title: "Christiansen MP et al. (2019). PRECISION Eversense study. Diabetes Technol Ther 21(5):231-237"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34515521/"
    title: "Garg SK et al. (2022). PROMISE 180-day Eversense. Diabetes Technol Ther 24(2):84-92"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24963567/"
    title: "Sanna T et al. (2014). Cryptogenic stroke and underlying atrial fibrillation (CRYSTAL-AF). N Engl J Med 370(26):2478-86"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21315441/"
    title: "Abraham WT et al. (2011). Wireless pulmonary artery haemodynamic monitoring (CHAMPION). Lancet 377(9766):658-66"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=implantable%20cardiac%20monitor&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov totalCount implantable cardiac monitor (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=Eversense&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov totalCount Eversense (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://collection.powerhouse.com.au/object/562714"
    title: "Powerhouse Collection. Circadia 1.0 DIY biosensor contrast case"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 5
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

เซนเซอร์ฝังในร่างกายในการแพทย์วัดกลูโคส จังหวะหัวใจ หรือการไหลเวียนเลือดภายใต้การอนุมัติตามกฎระเบียบ แสดง “ฮาร์ดแวร์ใต้ผิวหนัง” ที่พัฒนาแล้วซึ่งแตกต่างอย่างชัดเจนจากแกดเจ็ตของกรินเดอร์ที่ไม่มีการกำกับ อุปกรณ์สวมใส่สำหรับผู้บริโภคและ [ภาพรวม CGM](/th/quantified-self/cgm/) ครอบคลุมเซนเซอร์ที่ติดบนผิวหนัง; หน้านี้เน้นอุปกรณ์ที่ฝังสมบูรณ์หรือระยะยาว

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| Eversense FDA | เซนเซอร์ CGM ฝังสมบูรณ์แรกที่ได้รับการอนุมัติ 21 มิ.ย. 2018 (นานสูงสุด 90 วัน) | FDA |
| ความแม่นยำ PRECISE II | MARD 8.8% เทียบกับ YSI; เซนเซอร์ 91% ใช้งานได้ถึงวันที่ 90 | Christiansen 2018 |
| PROMISE 180 วัน | MARD ของเซนเซอร์หลัก 9.1%; 65% อยู่รอดถึง 180 วัน; ไม่มี SAE จากอุปกรณ์/หัตถการในรายงาน | Garg 2022 |
| ICM สำหรับ AF หลังโรคหลอดเลือดสมอง | CRYSTAL-AF ใช้เครื่องเฝ้าติดตามหัวใจแบบฝัง | Sanna 2014 |
| เซนเซอร์ความดัน PA | RCT CHAMPION ของการเฝ้าติดตามการไหลเวียนเลือด PA แบบไร้สาย | Abraham 2011 |
| จำนวนการทดลอง (10 ธ.ค. 2026) | 433 “implantable cardiac monitor”; 13 “Eversense” | ClinicalTrials.gov |

## CGM ฝังในร่างกาย (Eversense)

FDA (2018) อนุมัติ Eversense ของ Senseonics สำหรับผู้ใหญ่ โดยมีเซนเซอร์ใต้ผิวหนังที่แพทย์ใส่ การวัดกลูโคสแบบเรืองแสง และการแจ้งเตือนผ่านแอปสมาร์ทโฟน การประเมินความปลอดภัยอ้างเหตุการณ์ไม่พึงประสงค์ร้ายแรงที่เกี่ยวข้องกับเซนเซอร์ที่ฝัง &lt;1% ในบุคคลที่ศึกษา รวมถึงการลงคะแนนประโยชน์-ความเสี่ยงของคณะกรรมการที่ปรึกษา 8–0

PRECISE II (n=90): MARD โดยรวม **8.8%** (95% CI 8.1–9.3); ค่า CGM 93% อยู่ภายใน 20/20% ของค่าอ้างอิง; SAE ที่เกี่ยวข้องหนึ่งรายการ (1.1%) ระหว่างการนำเซนเซอร์ออก PRECISION ยืนยันความแม่นยำ (MARD **9.6%**) PROMISE ประเมินนานสูงสุด **180 วัน**: MARD ของเซนเซอร์หลัก **9.1%** การตรวจจับการแจ้งเตือนที่ยืนยัน 93% ที่ 70 mg/dL และ 99% ที่ 180 mg/dL; เซนเซอร์หลัก 65% อยู่รอดถึง 180 วัน (90% สำหรับเซนเซอร์ที่ดัดแปลง SBA ในกลุ่มนั้น)

## เครื่องเฝ้าติดตามหัวใจฝังในร่างกาย

Sanna et al. (*NEJM* 2014, CRYSTAL-AF) แสดงบทบาททางคลินิกของเครื่องเฝ้าติดตามหัวใจแบบฝังในการตรวจพบภาวะหัวใจห้องบนสั่นพลิ้วหลังโรคหลอดเลือดสมองที่ไม่มีสาเหตุชัดเจน Abraham et al. (*Lancet* 2011, CHAMPION) สุ่มการเฝ้าติดตามความดันหลอดเลือดแดงปอดแบบไร้สายในภาวะหัวใจล้มเหลวเรื้อรัง สิ่งเหล่านี้เป็นอุปกรณ์ที่แพทย์ฝังและผูกกับข้อบ่งใช้—ไม่ใช่ชิปไลฟ์สไตล์

## ความแตกต่างจากแบบทำเอง

Circadia 1.0 ของ Grindhouse (2013) เป็นการทดลองอุณหภูมิ/บลูทูธโอเพนซอร์ส ไม่ใช่เครื่องเฝ้าติดตามที่ได้รับการรับรองจาก FDA อยู่ในประวัติ [กรินเดอร์](/th/cyborg/grinder-implants/) ไม่ใช่มาตรฐานการดูแลเบาหวาน

## ข้อถกเถียงและความเสี่ยง

- ภาวะแทรกซ้อนจากการใส่/นำออก (การติดเชื้อ แผลเป็น การแพ้กาวสำหรับเครื่องส่งสัญญาณบนร่างกาย)
- ภาระการปรับเทียบและการพลาดการแจ้งเตือนหากโทรศัพท์อยู่ที่อื่น
- ต้นทุนและการเข้าถึงคลินิก (ไม่ระบุราคาที่นี่)
- การสับสนระหว่างเซนเซอร์ทางการแพทย์กับสิ่งฝัง RFID ไลฟ์สไตล์


## เซนเซอร์ที่อยู่ภายใต้การกำกับเทียบกับแบบทำเอง

| มิติ | CGM ระดับ Eversense | การทดลองเซนเซอร์ “กรินเดอร์” แบบทำเอง |
| --- | --- | --- |
| หลักฐาน | การทดลองความแม่นยำแบบไปข้างหน้า (เช่น PRECISE II) | เรื่องเล่า / การสาธิต |
| การกำกับดูแล | เส้นทางอุปกรณ์ของ FDA | มักไม่มี |
| MRI / การถ่ายภาพ | เงื่อนไขตามฉลากเมื่อใช้ได้ | โดยปกติไม่ทราบ |
| จุดยืนของวิกิ | กรณีเปรียบเทียบทางคลินิก | ความเสี่ยง/วัฒนธรรมเท่านั้น ไม่มีวิธีทำ |




## ขอบเขตกับการเสริมประสาทสัมผัส

เซนเซอร์ฝังในร่างกายที่อยู่ภายใต้การกำกับ (เช่น เครื่องวัดกลูโคสต่อเนื่อง) มุ่งที่ **การวัดทางคลินิก** อุปกรณ์ระดับ North Sense / Eyeborg มุ่งที่ **ช่องทางการรับรู้ใหม่** โดยมีฐานหลักฐานต่างกัน ดู [การเสริมประสาทสัมผัส](/th/cyborg/sensory-augmentation/) และหน้าขอบเขต [ประสาทหูเทียม](/th/cyborg/cochlear-implants/) เพื่อไม่ให้อุปกรณ์ศิลปะ/ผู้บริโภคถูกอ่านผิดเป็นเซนเซอร์ทางการแพทย์

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| CGM ฝังในร่างกายสามารถบรรลุเป้าหมายความแม่นยำที่กำหนดไว้ล่วงหน้าได้นาน 90–180 วัน | A | PRECISE II; PROMISE |
| เครื่องเฝ้าติดตามแบบฝังตรวจพบ AF หลังโรคหลอดเลือดสมองที่ไม่มีสาเหตุชัดเจนได้ดีกว่ากลยุทธ์การเฝ้าติดตามระยะสั้นในกรอบ CRYSTAL-AF | A | Sanna 2014 |
| ไบโอเซนเซอร์แบบทำเองมีความแม่นยำเทียบเท่า CGM ทางการแพทย์ | ไม่พบหลักฐาน | — |

## คำถามที่ยังเปิดอยู่

- ความแม่นยำของ CGM ฝังสมบูรณ์ที่วันที่ 90 ขึ้นไปจะยังเทียบเท่าสมรรถภาพการเจาะนิ้ว/ค่าอ้างอิงแบบผู้ป่วยนอกในประชากรที่กว้างขึ้นหรือไม่
- ขั้นตอนงานรังสีวิทยาควรทำเครื่องหมายสิ่งฝังแบบเรืองแสง/อิเล็กทรอนิกส์ต่างจากป้ายแก้ว NFC แบบพาสซีฟอย่างไร
- ทะเบียนหลังการวางจำหน่ายสามารถวัดอัตราการนำออกของเซนเซอร์ระดับ Eversense ได้โดยไม่กลายเป็นการตลาดหรือไม่


## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [Senseonics](/th/companies/senseonics/)
- [เครื่องวัดกลูโคสต่อเนื่อง](/th/quantified-self/cgm/)
- [สิ่งฝัง Grinder](/th/cyborg/grinder-implants/)
- [ภาพรวมไซบอร์ก](/th/cyborg/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
