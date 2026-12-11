---
title: "TMS และ rTMS"
titleZh: "TMS 与 rTMS"
description: "การกระตุ้นด้วยสนามแม่เหล็กผ่านกะโหลก: พัลส์แม่เหล็กเหนี่ยวนำกระแสในเปลือกสมองอย่างไร การรับรองของ FDA ตั้งแต่ปี 2008 การทดลองภาวะซึมเศร้าสำคัญ ระดับหลักฐานตามแนวทาง และคำถามที่ยังเปิดอยู่"
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "commercial"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/17573044/"
    title: "O'Reardon JP et al. (2007). Efficacy and safety of transcranial magnetic stimulation in the acute treatment of major depression: a multisite randomized controlled trial. Biol Psychiatry 62(11):1208-1216 doi:10.1016/j.biopsych.2007.01.018"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29726344/"
    title: "Blumberger DM et al. (2018). Effectiveness of theta burst versus high-frequency repetitive transcranial magnetic stimulation in patients with depression (THREE-D): a randomised non-inferiority trial. Lancet 391(10131):1683-1692 doi:10.1016/S0140-6736(18)30295-2"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31901449/"
    title: "Lefaucheur JP et al. (2020). Evidence-based guidelines on the therapeutic use of repetitive transcranial magnetic stimulation (rTMS): An update (2014-2018). Clin Neurophysiol 131(2):474-528 doi:10.1016/j.clinph.2019.11.002"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38776083/"
    title: "Sabe M et al. (2024). Transcranial Magnetic Stimulation and Transcranial Direct Current Stimulation Across Mental Disorders: A Systematic Review and Dose-Response Meta-Analysis. JAMA Netw Open 7(5):e2412616 doi:10.1001/jamanetworkopen.2024.12616"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:OBP"
    title: "openFDA classification: OBP, transcranial magnetic stimulator for major depressive disorder, Class 2, 21 CFR 882.5805"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:DEN070003"
    title: "openFDA De Novo DEN070003: Neuronetics NeuroStar TMS System, decision 7 Oct 2008, product code OBP"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:DEN130022"
    title: "openFDA De Novo DEN130022: Neuralieve Cerena transcranial magnetic stimulator (migraine), decision 13 Dec 2013, product code OKP"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:DEN170078"
    title: "openFDA De Novo DEN170078: Brainsway Deep TMS System (obsessive-compulsive disorder), decision 17 Aug 2018, product code QCI"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K200957"
    title: "openFDA 510(k) K200957: Brainsway Deep TMS System (smoking cessation), decision 21 Aug 2020, product code QMD"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K260402"
    title: "openFDA 510(k) K260402: Wave Neuroscience MeRT System (PTSD), decision 3 Jun 2026, product code SIG"
    accessed: "2026-12-10"
    type: "primary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 3
regulatoryStatus: "สหรัฐฯ: TMS สำหรับโรคซึมเศร้ารุนแรงเป็น Class II (21 CFR 882.5805, รหัสผลิตภัณฑ์ OBP); De Novo ครั้งแรก DEN070003 (NeuroStar) ตัดสินเมื่อ 7 ต.ค. 2008 มีการรับรองแยกสำหรับไมเกรน โรคย้ำคิดย้ำทำ การเลิกบุหรี่ และ PTSD"
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

การกระตุ้นด้วยสนามแม่เหล็กผ่านกะโหลกศีรษะ (transcranial magnetic stimulation, TMS) ใช้ขดลวดที่วางชิดหนังศีรษะเพื่อสร้างพัลส์แม่เหล็กสั้น ๆ พัลส์เหล่านี้เหนี่ยวนำกระแสไฟฟ้าขนาดเล็กในเปลือกสมองที่อยู่ข้างใต้ การทำ TMS ซ้ำ ๆ (repeated TMS, rTMS) ให้พัลส์เป็นชุดตลอดคอร์สของเซสชัน และใช้ทางคลินิกสำหรับภาวะซึมเศร้าและภาวะอื่นที่เพิ่มขึ้นเรื่อย ๆ หน้านี้ครอบคลุมบันทึกทางกฎระเบียบและหลักฐานหลัก ไม่ให้การตั้งค่าการกระตุ้นหรือตำแหน่งขดลวด และไม่ใช่คำแนะนำทางการแพทย์

## ภาพรวมโดยย่อ

| รายการ | สิ่งที่แหล่งข้อมูลระบุ |
| --- | --- |
| หลักการ | สนามแม่เหล็กที่เปลี่ยนแปลงอย่างรวดเร็วเหนี่ยวนำกระแสไฟฟ้าในบริเวณเฉพาะของเปลือกสมอง (ถ้อยคำการจำแนกประเภทของ FDA) |
| การรับรองครั้งแรกในสหรัฐฯ สำหรับภาวะซึมเศร้า | De Novo DEN070003, NeuroStar TMS System, 7 ตุลาคม 2008 |
| การรับรองอื่นในสหรัฐฯ | ไมเกรน (2013), โรคย้ำคิดย้ำทำ (2018), การเลิกบุหรี่ (2020), PTSD (2026) |
| หลักฐานตามแนวทาง | แนวทางผู้เชี่ยวชาญยุโรป (2020) ให้ระดับ A (ประสิทธิผลชัดเจน) แก่ rTMS ความถี่สูงของเปลือกสมองส่วนหน้าด้านข้างบนซ้ายสำหรับภาวะซึมเศร้า รวมถึงการใช้อื่น |
| ระดับหลักฐาน | A (การทดลองแบบสุ่มและแนวทาง) |

## ประวัติทางกฎระเบียบ (สหรัฐฯ)

| วันที่ | รายการ | อุปกรณ์และการใช้ |
| --- | --- | --- |
| 7 ต.ค. 2008 | DEN070003 | NeuroStar TMS System, โรคซึมเศร้ารุนแรง (รหัสผลิตภัณฑ์ OBP, Class II, 21 CFR 882.5805) |
| 13 ธ.ค. 2013 | DEN130022 | เครื่องกระตุ้นด้วยสนามแม่เหล็กผ่านกะโหลก Neuralieve Cerena, ไมเกรน (รหัสผลิตภัณฑ์ OKP) |
| 17 ส.ค. 2018 | DEN170078 | Brainsway Deep TMS System, โรคย้ำคิดย้ำทำ (รหัสผลิตภัณฑ์ QCI) |
| 21 ส.ค. 2020 | K200957 | Brainsway Deep TMS System, การเลิกบุหรี่ (รหัสผลิตภัณฑ์ QMD) |
| 3 มิ.ย. 2026 | K260402 | Wave Neuroscience MeRT System, PTSD (รหัสผลิตภัณฑ์ SIG) |

การจำแนกประเภทสำหรับ OBP นิยามเครื่องกระตุ้นด้วยสนามแม่เหล็กผ่านกะโหลกว่าเป็นอุปกรณ์ที่ให้สนามแม่เหล็กสลับอย่างรวดเร็วหรือเป็นพัลส์สั้น ๆ เพื่อเหนี่ยวนำกระแสที่มุ่งไปยังบริเวณเฉพาะของเปลือกสมองสำหรับการรักษาโรคซึมเศร้ารุนแรง

## การทดลองสำคัญ

| การศึกษา | ผู้เข้าร่วม | ผล |
| --- | --- | --- |
| O'Reardon 2007, *Biol Psychiatry* | ผู้ป่วยซึมเศร้ารุนแรงที่ไม่ได้ใช้ยา 301 รายซึ่งไม่ดีขึ้นจากการรักษาก่อนหน้า; จริง (155) หรือหลอก (146) | TMS จริงเหนือกว่าแบบหลอกในแบบวัดภาวะซึมเศร้าที่สัปดาห์ที่ 4; อัตราการตอบสนองสูงกว่า; การหายจากอาการสูงกว่าประมาณสองเท่าที่สัปดาห์ที่ 6; การถอนตัวเพราะเหตุการณ์ไม่พึงประสงค์ 4.5% ส่วนใหญ่เป็นความรู้สึกไม่สบายหรือปวดที่หนังศีรษะชั่วคราว |
| Blumberger 2018, *Lancet* (THREE-D) | สุ่ม 414 ราย (rTMS มาตรฐาน 205, การกระตุ้นแบบทีตาเบิร์สต์เป็นช่วง 209) | การกระตุ้นแบบทีตาเบิร์สต์ไม่ด้อยกว่า rTMS มาตรฐาน 10 Hz; ปวดศีรษะเป็นเหตุการณ์ไม่พึงประสงค์ที่พบบ่อยที่สุด (ประมาณ 64% ถึง 65%) |
| Lefaucheur 2020, *Clin Neurophysiol* | แนวทางผู้เชี่ยวชาญยุโรป | หลักฐานระดับ A สำหรับ rTMS ความถี่สูงของเปลือกสมองส่วนหน้าด้านข้างบนซ้ายสำหรับภาวะซึมเศร้า; ระดับ A เช่นกันสำหรับ rTMS ของเปลือกสมองสั่งการในอาการปวดจากเส้นประสาท และสำหรับ rTMS ของเปลือกสมองสั่งการด้านตรงข้ามรอยโรคเพื่อการฟื้นตัวของการเคลื่อนไหวมือหลังโรคหลอดเลือดสมอง |
| Sabé 2024, *JAMA Netw Open* | การวิเคราะห์อภิมานแบบขนาด-การตอบสนอง การศึกษา 110 ฉบับ ผู้เข้าร่วม 4820 ราย | ความสัมพันธ์แบบขนาด-การตอบสนองที่มีนัยสำคัญสำหรับ TMS ในภาวะซึมเศร้า โรคจิตเภท และความผิดปกติอื่น |

แนวทางเพิ่มข้อควรระวังที่สำคัญ: ความแตกต่างที่มีนัยสำคัญทางสถิติจากแบบหลอกไม่ได้หมายความว่าประโยชน์นั้นมีความสำคัญทางคลินิก

## ข้อถกเถียงและความเสี่ยง

- **ขนาดผลและความสำคัญทางคลินิก** แนวทางแยกประสิทธิผลทางสถิติออกจากประโยชน์ที่มีความหมายทางคลินิก
- **ความรู้สึกไม่สบาย** ความรู้สึกไม่สบายหรือปวดที่หนังศีรษะชั่วคราวและปวดศีรษะเป็นเหตุการณ์ไม่พึงประสงค์ที่พบบ่อยซึ่งรายงานในการทดลองข้างต้น
- **การปกปิด** ผู้เข้าร่วมอาจรู้สึกถึงความรู้สึกที่หนังศีรษะ ซึ่งทำให้การควบคุมแบบหลอกซับซ้อน
- **ข้อบ่งใช้ที่ขยายตัว** การรับรองครอบคลุมไมเกรน OCD การเลิกบุหรี่ และ PTSD แล้ว; ความแข็งแกร่งของหลักฐานแตกต่างกันระหว่างข้อบ่งใช้เหล่านี้
- **ข้ออ้างสำหรับผู้บริโภคและสุขภาพทั่วไป** อุปกรณ์ที่วางตลาดเพื่อเพิ่มสมรรถนะโดยไม่มีข้ออ้างทางการแพทย์อยู่นอกข้อบ่งใช้ที่ได้รับการรับรอง

## คำถามที่ยังเปิดอยู่

- ประโยชน์คงอยู่นานเพียงใด และใครต้องได้รับเซสชันรักษาต่อเนื่อง?
- ปรับการรักษาให้เหมาะกับบุคคลโดยใช้การถ่ายภาพสมองหรือ EEG ได้หรือไม่?
- ตารางแบบเร่งรัดมีประสิทธิผลเท่ากับคอร์สมาตรฐานหรือไม่?

## ไม่ได้ตรวจสอบสำหรับหน้านี้

ตัวเลขอุบัติการณ์ของอาการชัก สถานะทางกฎระเบียบในสหภาพยุโรปและที่อื่น หลักฐานของโปรโตคอลแบบเร่งรัด และผลลัพธ์ในวัยรุ่น

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์ ไม่ให้พารามิเตอร์การกระตุ้น ตำแหน่งขดลวด หรือตารางเซสชัน

## ดูเพิ่มเติม

- [tDCS](/th/neurohacking/neuromodulation/tdcs/)
- [tACS, tRNS และการรบกวนเชิงเวลา](/th/neurohacking/neuromodulation/tacs-trns/)
- [การปรับสัญญาณประสาท](/th/neurohacking/neuromodulation/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
