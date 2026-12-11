---
title: "การควบคุมด้วยไฟฟ้ากล้ามเนื้อและการรู้จำรูปแบบ"
titleZh: "肌电控制与模式识别"
description: "สัญญาณกล้ามเนื้อ (EMG) ขับเคลื่อนแขนเทียมอย่างไร: จากการควบคุมจุดเดียวสู่การรู้จำรูปแบบ ช่องว่างจากงานวิจัยสู่คลินิก ระบบที่ได้รับการรับรองจาก FDA และการเลิกใช้"
entityType: "topic"
domain: "bionic"
domains:
  - "bionic"
  - "neurohacking"
aliases:
  - "myoelectric prosthesis"
  - "EMG control"
  - "pattern recognition control"
  - "sEMG"
  - "myoelectric pattern recognition"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
invasiveness: "noninvasive"
regulatoryStatus: "สหรัฐฯ: ตัวควบคุมการรู้จำรูปแบบ (Coapt) ได้รับการรับรอง 510(k) ในปี 2017; De Novo ของ DEKA Arm (2014) สร้างหมวด Class II สำหรับแขนควบคุมด้วย EMG หลายองศาอิสระ"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/8468080/"
    title: "Hudgins B et al. (1993). A new strategy for multifunction myoelectric control. IEEE Trans Biomed Eng 40(1):82-94 doi:10.1109/10.204774"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/12848352/"
    title: "Englehart K et al. (2003). A robust, real-time control scheme for multifunction myoelectric control. IEEE Trans Biomed Eng 50(7):848-54 doi:10.1109/TBME.2003.813539"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21938652/"
    title: "Scheme E et al. (2011). Electromyogram pattern recognition for control of powered upper-limb prostheses: state of the art and challenges for clinical use. J Rehabil Res Dev 48(6):643-59 doi:10.1682/jrrd.2010.09.0177"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24760934/"
    title: "Farina D et al. (2014). The extraction of neural information from the surface EMG for the control of upper-limb prostheses: emerging avenues and challenges. IEEE Trans Neural Syst Rehabil Eng 22(4):797-809 doi:10.1109/TNSRE.2014.2305111"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19211469/"
    title: "Kuiken TA et al. (2009). Targeted muscle reinnervation for real-time myoelectric control of multifunction artificial arms. JAMA 301(6):619-28 doi:10.1001/jama.2009.116"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24066744/"
    title: "Hargrove LJ et al. (2013). Robotic leg control with EMG decoding in an amputee with nerve transfers. N Engl J Med 369(13):1237-42 doi:10.1056/NEJMoa1300126"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/17979010/"
    title: "Biddiss EA et al. (2007). Upper limb prosthesis use and abandonment: a survey of the last 25 years. Prosthet Orthot Int 31(3):236-57 doi:10.1080/03093640600994581"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33377803/"
    title: "Salminger S et al. (2022). Current rates of prosthetic usage in upper-limb amputees - have innovations had an impact on device acceptance?. Disabil Rehabil 44(14):3708-3713 doi:10.1080/09638288.2020.1866684"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K162891"
    title: "FDA 510(k) K162891: Coapt Complete Control System, 21 CFR 882.1320, decision 14 Apr 2017"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN120016"
    title: "FDA De Novo DEN120016: DEKA Arm System, 21 CFR 890.3450, product code PAE, granted 9 May 2014"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K191083"
    title: "openFDA 510(k) record K191083: Coapt COMPLETE CONTROL System Gen2, 24 May 2019"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29062019/"
    title: "Hargrove LJ et al. (2017). Myoelectric Pattern Recognition Outperforms Direct Control for Transhumeral Amputees with Targeted Muscle Reinnervation: A Randomized Clinical Trial. Sci Rep 7(1):13840 doi:10.1038/s41598-017-14386-w"
    accessed: "2026-12-10"
    type: "primary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 2
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

เมื่อกล้ามเนื้อหดตัว จะสร้างสัญญาณไฟฟ้าเล็ก ๆ ที่อิเล็กโทรดบนผิวบันทึกได้ (อิเล็กโทรไมโอกราฟีบนผิว, EMG) อุปกรณ์เทียมไฟฟ้ากล้ามเนื้อใช้สัญญาณเหล่านี้เพื่อเปิดและปิดมือหรือขยับข้อมือหรือข้อศอก การควบคุมแบบดั้งเดิมจับคู่จุดกล้ามเนื้อหนึ่งหรือสองจุดกับการเคลื่อนไหวหนึ่งแบบในแต่ละครั้ง **การรู้จำรูปแบบ** (pattern recognition) แทนที่จะเรียนรู้รูปแบบข้ามอิเล็กโทรดหลายตัวสำหรับการเคลื่อนไหวที่ตั้งใจแต่ละแบบ โดยมุ่งการควบคุมหลายหน้าที่ที่เป็นธรรมชาติมากขึ้น หน้านี้ครอบคลุมประวัติศาสตร์ หลักฐาน และการกำกับดูแล ไม่ให้อัลกอริทึมสำหรับสร้างหรือการตั้งค่าสำหรับใช้

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| คืออะไร | การจำแนกรูปแบบ EMG เพื่อถอดรหัสการเคลื่อนไหวที่ตั้งใจ | การศึกษาด้านวิศวกรรมตั้งแต่ทศวรรษ 1990 |
| ใช้ได้ในห้องปฏิบัติการหรือไม่ | ใช่; ด้วย TMR ผู้ใช้ทำการเคลื่อนไหวแขนเสมือน 10 แบบใกล้ความเร็วกลุ่มควบคุม | B |
| อยู่ในคลินิกหรือไม่ | ใช่ ในฐานะตัวควบคุมเสริมที่ได้รับการรับรองจาก FDA แต่การนำไปใช้จำกัด | ฐานข้อมูล FDA |
| ช่องว่างหลัก | ความแม่นยำในห้องปฏิบัติการไม่แปลเป็นการทำงานประจำวันที่ทนทาน | บทวิจารณ์ |
| การเลิกใช้ | การปฏิเสธอุปกรณ์เทียมแขนส่วนบนแบบไฟฟ้าเฉลี่ยประมาณ 23% ในผู้ใหญ่ข้ามการศึกษา; กลุ่มติดตามหนึ่งพบการปฏิเสธ 44% | บททบทวนและกลุ่มติดตาม |

## ประวัติ

- **การจำแนกรูปแบบ.** Hudgins et al. (1993) แสดงว่าสัญญาณ EMG มีโครงสร้างแบบกำหนดได้ในช่วงต้นของการหดตัว และใช้เครือข่ายประสาทเพื่อจำแนกรูปแบบ เพิ่มหน้าที่ที่ควบคุมได้จากช่องเดียวโดยไม่ต้องออกแรงเพิ่ม
- **การควบคุมต่อเนื่องแบบเรียลไทม์.** Englehart et al. (2003) อธิบายโครงร่างที่ส่งกระแสการตัดสินใจต่อเนื่องโดยไม่แบ่งสัญญาณ ทำให้ได้ลำดับหลายข้อต่อที่ราบรื่น
- **TMR บวกการรู้จำรูปแบบ.** Kuiken et al. (2009) รวม[การเปลี่ยนเส้นทางเส้นประสาทไปยังกล้ามเนื้อเป้าหมาย](/th/bionic/tmr-osseointegration/)กับการรู้จำรูปแบบสำหรับการควบคุมแขนหลายหน้าที่; Hargrove et al. (2013) นำไปใช้กับขาหุ่นยนต์
- **ช่องว่างการแปลผล.** Scheme et al. (2011) ระบุว่าการรู้จำรูปแบบแสดงแนวโน้มมากในงานวิจัยแต่ยังไม่สามารถใช้ได้ทางคลินิก Farina et al. (2014) แย้งว่าช่องว่างระหว่างอุตสาหกรรมกับวิชาการเกิดจากผลได้ในโลกจริงที่เล็กและความทนทานที่ลดลง

## หลักฐานในมนุษย์

| การศึกษา | ผู้เข้าร่วม | ผลสำคัญ |
| --- | --- | --- |
| Hudgins 1993, *IEEE Trans Biomed Eng* | ผู้เข้าร่วมในห้องปฏิบัติการ | การจำแนกรูปแบบด้วยเครือข่ายประสาทเพิ่มหน้าที่ที่ควบคุมได้จากช่อง EMG หนึ่งช่อง |
| Englehart 2003, *IEEE Trans Biomed Eng* | ผู้เข้าร่วมในห้องปฏิบัติการ | การจำแนกต่อเนื่องปรับปรุงความแม่นยำและเวลาตอบสนอง |
| Kuiken 2009, *JAMA* | ผู้ป่วย TMR 5 ราย กลุ่มควบคุม 5 ราย | การเคลื่อนไหวข้อศอกและข้อมือ 96.3% และการเคลื่อนไหวมือ 86.9% เสร็จภายใน 5 วินาที |
| Hargrove 2013, *NEJM* | ผู้ถูกตัดขาเหนือเข่า 1 ราย | การถอดรหัส EMG บวกเซนเซอร์ให้การเปลี่ยนข้ามพื้นที่อย่างราบรื่น |
| Biddiss 2007, *Prosthet Orthot Int* | บททบทวนการสำรวจ 25 ปี | อัตราการปฏิเสธในผู้ใหญ่ 26% สำหรับอุปกรณ์ที่ขับเคลื่อนด้วยร่างกาย และ 23% สำหรับอุปกรณ์ไฟฟ้า โดยมีความแปรผันกว้างระหว่างการศึกษา |
| Salminger 2022, *Disabil Rehabil* | กลุ่มติดตามผู้ถูกตัดแขนส่วนบน | การปฏิเสธ 44%; ความสบายและน้ำหนักเป็นข้อร้องเรียนที่พบบ่อยที่สุด; ไม่มีการปรับปรุงหลังปี 2006 |
| Hargrove 2017, *Sci Rep* | ผู้ถูกตัดแขนระดับเหนือข้อศอกที่มี TMR 8 คน; การทดลองแบบสุ่มไขว้ที่บ้าน 6–8 สัปดาห์ต่อวิธีการควบคุม | การรู้จำรูปแบบทำงานได้ดีกว่าการควบคุมโดยตรงในการประเมินมือ Southampton Hand Assessment Procedure (p = 0.04) และการย้ายตำแหน่งไม้หนีบผ้า (p = 0.02); 7 จาก 8 คนชอบการรู้จำรูปแบบ ผู้เขียนสองคนมีส่วนได้เสียทางการเงินในบริษัทควบคุมกล้ามเนื้อไฟฟ้า (ไม่ได้ใช้ผลิตภัณฑ์ของบริษัท) |

## กฎระเบียบ

- **สหรัฐอเมริกา.** FDA ให้ De Novo DEN120016 แก่ระบบ DEKA Arm เมื่อ 9 พฤษภาคม 2014 สร้างรหัสผลิตภัณฑ์ PAE ภายใต้ 21 CFR 890.3450 (อุปกรณ์เทียมแขนส่วนบนที่มีหลายองศาอิสระพร้อมกันควบคุมผ่าน EMG บนผิว, Class II) Complete Control System ของ Coapt ซึ่งเป็นตัวควบคุมการรู้จำรูปแบบ ได้รับการรับรอง 510(k) เมื่อ 14 เมษายน 2017 (K162891) โดยมีการรับรอง Gen2 ในปี 2019 (K191083)
- **สหภาพยุโรป จีน ไทย.** ไม่ได้ตรวจสอบสำหรับหน้านี้

## ภาพรวมอุตสาหกรรม

- ตัวควบคุมการรู้จำรูปแบบขายเป็นอุปกรณ์เสริมที่ช่างอุปกรณ์เทียมติดตั้งกับมือ ข้อมือ และข้อศอกที่เข้ากันได้ ไม่แสดงราคาที่นี่ ดู[มือไบโอนิก](/th/bionic/bionic-hands/)
- ทิศทางการวิจัยรวมถึงการถอดรหัสกิจกรรมของเซลล์ประสาทสั่งการแต่ละตัวจาก EMG ความหนาแน่นสูง (Farina 2014) อิเล็กโทรดที่ฝัง (ดู[การป้อนกลับทางประสาทสัมผัส](/th/bionic/sensory-feedback/)) และ[การผ่าตัด AMI](/th/bionic/agonist-antagonist-myoneural-interface/)

## ข้อถกเถียงและความเสี่ยง

- **ความทนทาน.** การเลื่อนของอิเล็กโทรด เหงื่อ ความล้า และตำแหน่งแขนขาเปลี่ยนสัญญาณ ทำให้การควบคุมแย่ลงนอกห้องปฏิบัติการ (Scheme 2011; Farina 2014)
- **ภาระการฝึก.** Farina et al. (2014) ระบุการฝึกน้อยที่สุดเป็นหนึ่งในเกณฑ์ที่ยังไม่มีระบบที่เสนอใดบรรลุเต็มที่
- **การเลิกใช้.** อัตราการปฏิเสธสูงยังคงอยู่แม้มีความก้าวหน้าทางเทคนิค (Salminger 2022)

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| การรู้จำรูปแบบถอดรหัสการเคลื่อนไหวหลายแบบจาก EMG | B | การศึกษาในห้องปฏิบัติการและทางคลินิกขนาดเล็ก |
| การรู้จำรูปแบบปรับปรุงการทำงานประจำวันเหนือการควบคุมแบบดั้งเดิม | ไม่ได้ให้ระดับ | ยังไม่ได้รับการยืนยันในการทดลองควบคุมที่อ้างถึงที่นี่ |
| การปฏิเสธอุปกรณ์เทียมแขนส่วนบนยังพบบ่อย | B | บทวิจารณ์แบบสำรวจและกลุ่มศึกษา |

ระดับหลักฐานเป็นไปตาม[มาตราหลักฐาน](/th/overview/evidence-and-safety/)ของวิกินี้

## คำถามที่ยังเปิดอยู่

- การควบคุมด้วยการรู้จำรูปแบบยังคงน่าเชื่อถือได้หรือไม่เมื่อการเลื่อนของอิเล็กโทรด เหงื่อ ความล้า และตำแหน่งแขนขาเปลี่ยนสัญญาณ?
- ระบบบรรลุเกณฑ์การฝึกน้อยที่สุดนอกห้องปฏิบัติการได้หรือไม่?
- การควบคุมที่ทนทานขึ้นจะลดอัตราการปฏิเสธมือเทียมที่สูงได้หรือไม่?

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางปรับขนาด เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือสถานที่ซื้อผลิตภัณฑ์ ไม่ให้รหัสอัลกอริทึมหรือการตั้งค่าการปรับเทียบ

## ดูเพิ่มเติม

- [อวัยวะเทียมและเทคโนโลยีสิ่งอำนวยความสะดวก](/th/bionic/)
- [TMR และการยึดกระดูก](/th/bionic/tmr-osseointegration/)
- [มือไบโอนิก](/th/bionic/bionic-hands/)
- [ส่วนต่อประสานประสาท](/th/neurohacking/bci/)
- [นโยบายบรรณาธิการ](/th/policies/editorial/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
