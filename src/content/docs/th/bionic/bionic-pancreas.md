---
title: "ตับอ่อนไบโอนิกและการให้อินซูลินอัตโนมัติ"
titleZh: "仿生胰腺与自动胰岛素输注"
description: "ระบบวงปิดที่ให้ขนาดอินซูลินจากข้อมูลเซนเซอร์กลูโคส: จากต้นแบบแบบสองฮอร์โมนสู่ iLet ที่ได้รับการรับรองจาก FDA พร้อมการทดลองแบบสุ่มที่สำคัญ"
entityType: "topic"
domain: "bionic"
aliases:
  - "bionic pancreas"
  - "artificial pancreas"
  - "automated insulin delivery"
  - "AID"
  - "closed-loop insulin"
  - "hybrid closed loop"
  - "iLet"
evidenceLevel: "A"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
invasiveness: "minimally"
regulatoryStatus: "สหรัฐฯ: ระบบวงปิดแบบไฮบริดได้รับอนุมัติตั้งแต่ 2016 (MiniMed 670G, PMA); อัลกอริทึมการให้ขนาดเป็นตัวควบคุม Class II ภายใต้ 21 CFR 862.1356; iLet รับรองพฤษภาคม 2023"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/20393188/"
    title: "El-Khatib FH et al. (2010). A bihormonal closed-loop artificial pancreas for type 1 diabetes. Sci Transl Med 2(27):27ra27 doi:10.1126/scitranslmed.3000619"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24931572/"
    title: "Russell SJ et al. (2014). Outpatient glycemic control with a bionic pancreas in type 1 diabetes. N Engl J Med 371(4):313-325 doi:10.1056/NEJMoa1314474"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28007348/"
    title: "El-Khatib FH et al. (2017). Home use of a bihormonal bionic pancreas versus insulin pump therapy in adults with type 1 diabetes: a multicentre randomised crossover trial. Lancet 389(10067):369-380 doi:10.1016/S0140-6736(16)32567-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27629148/"
    title: "Bergenstal RM et al. (2016). Safety of a Hybrid Closed-Loop Insulin Delivery System in Patients With Type 1 Diabetes. JAMA 316(13):1407-1408 doi:10.1001/jama.2016.11708"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31618560/"
    title: "Brown SA et al. (2019). Six-Month Randomized, Multicenter Trial of Closed-Loop Control in Type 1 Diabetes. N Engl J Med 381(18):1707-1717 doi:10.1056/NEJMoa1907863"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36170500/"
    title: "Bionic Pancreas Research Group et al. (2022). Multicenter, Randomized Trial of a Bionic Pancreas in Type 1 Diabetes. N Engl J Med 387(13):1161-1172 doi:10.1056/NEJMoa2205225"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36173238/"
    title: "Lynch J et al. (2022). The Insulin-Only Bionic Pancreas Pivotal Trial Extension Study: A Multi-Center Single-Arm Evaluation of the Insulin-Only Configuration of the Bionic Pancreas in Adults and Youth with Type 1 Diabetes. Diabetes Technol Ther 24(10):726-736 doi:10.1089/dia.2022.0341"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/pma.json?search=pma_number:P160017&sort=decision_date:asc&limit=1"
    title: "openFDA PMA record P160017: MiniMed 670G System (Medtronic MiniMed), approved 28 Sep 2016"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN190034"
    title: "FDA De Novo DEN190034: Control-IQ Technology (Tandem Diabetes Care), interoperable automated glycemic controller, 21 CFR 862.1356, granted 13 Dec 2019"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K220916"
    title: "openFDA 510(k) record K220916: iLet Dosing Decision Software (Beta Bionics), 19 May 2023"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K223846"
    title: "openFDA 510(k) record K223846: iLet ACE Pump (Beta Bionics), 19 May 2023"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:QJI"
    title: "openFDA classification: Interoperable Automated Glycemic Controller (QJI), Class 2, 21 CFR 862.1356"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=applicant:%22beta+bionics%22&limit=20"
    title: "openFDA 510(k) records for applicant Beta Bionics (2023 to 2026)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 13
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

"ตับอ่อนไบโอนิก" (bionic pancreas) หรือระบบให้อินซูลินอัตโนมัติ (AID) เชื่อมเครื่องตรวจวัดกลูโคสต่อเนื่อง (CGM) ปั๊มอินซูลิน และอัลกอริทึมการให้ขนาด ดังนั้นอุปกรณ์ ไม่ใช่คน เป็นผู้ตัดสินขนาดอินซูลินส่วนใหญ่ สำหรับคนที่เป็นเบาหวานชนิดที่ 1 ซึ่งตับอ่อนของตนเองไม่สร้างอินซูลินแล้ว ระบบนี้แทนที่หน้าที่ของอวัยวะที่สูญเสียไปบางส่วนด้วยเครื่องแบบสวมใส่ หน้านี้อธิบายเทคโนโลยีและการทดลอง ไม่ให้ขนาดอินซูลินหรือการตั้งค่า และไม่ใช่คู่มือการจัดการเบาหวาน

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| ทำหน้าที่อะไร | อ่านข้อมูล CGM และปรับการให้อินซูลินโดยอัตโนมัติ |  |
| ใช้ได้ผลหรือไม่ | RCT ขนาดใหญ่แสดงการควบคุมกลูโคสดีกว่าการดูแลมาตรฐาน | A |
| อัตโนมัติเต็มที่หรือไม่ | ยังไม่: ระบบส่วนใหญ่ต้องการการป้อนข้อมูลมื้ออาหาร; iLet ใช้การแจ้งมื้ออาหารโดยไม่ต้องนับคาร์โบไฮเดรต | A |
| ได้รับอนุมัติหรือไม่ | ใช่ในสหรัฐฯ: วงปิดแบบไฮบริดแรกอนุมัติ 2016; iLet รับรอง 2023 |  |
| ความเสี่ยงหลัก | น้ำตาลต่ำรุนแรงและคีโตอะซิโดซิสยังเป็นไปได้; อัตราในการทดลองต่ำ | A |

## ประวัติ

| ปี | เหตุการณ์สำคัญ |
| --- | --- |
| 2010 | El-Khatib et al. ทดสอบระบบวงปิดแบบสองฮอร์โมน (อินซูลินบวกกลูคากอน) ในคนที่เป็นเบาหวานชนิดที่ 1 จำนวน 11 คน ในการทดลองผู้ป่วยใน 27 ชั่วโมง |
| 2014 | Russell et al. (*NEJM*): ตับอ่อน "ไบโอนิก" แบบสองฮอร์โมนที่สวมใส่ได้เทียบกับการรักษาด้วยปั๊มเป็นเวลา 5 วันในผู้ใหญ่ 20 คนและวัยรุ่น 32 คน นอกโรงพยาบาล |
| 2016 | FDA อนุมัติระบบวงปิดแบบไฮบริด Medtronic MiniMed 670G (PMA P160017, 28 ก.ย. 2016) สำหรับผู้ที่มีอายุ 14 ปีขึ้นไป; Bergenstal et al. รายงานการศึกษานำร่องด้านความปลอดภัย |
| 2017 | El-Khatib et al. (*Lancet*): การทดลองแบบไขว้ใช้ที่บ้าน 11 วัน; ตับอ่อนไบโอนิกเริ่มต้นด้วยเพียงมวลกายของผู้เข้าร่วม |
| 2019 | Brown et al. (*NEJM*): RCT 6 เดือนของการควบคุมแบบวงปิด FDA ให้ De Novo DEN190034 (Tandem Control-IQ) เมื่อ 13 ธ.ค. 2019 สร้างประเภท "ตัวควบคุมไกลซีมิกอัตโนมัติที่ทำงานร่วมกันได้" |
| 2022 | Bionic Pancreas Research Group (*NEJM*): RCT 13 สัปดาห์ของตับอ่อนไบโอนิกแบบอินซูลินอย่างเดียวในคน 326 คนอายุ 6 ถึง 79 ปี |
| 2023 | FDA รับรองปั๊ม iLet ACE Pump (K223846) และซอฟต์แวร์ตัดสินใจการให้ขนาด iLet Dosing Decision Software (K220916) ของ Beta Bionics เมื่อ 19 พฤษภาคม 2023 |

## ทำงานอย่างไร

CGM รายงานกลูโคสทุกไม่กี่นาที อัลกอริทึมใช้ค่าที่อ่านได้เหล่านั้นเพื่อเปลี่ยนการให้อินซูลินผ่านปั๊ม (Russell 2014) ระบบ "ไฮบริด" ทำให้การให้อินซูลินพื้นฐานเป็นอัตโนมัติแต่ให้ผู้ใช้ป้อนคาร์โบไฮเดรตของมื้ออาหาร การออกแบบตับอ่อนไบโอนิกมุ่งไปไกลกว่า: เริ่มต้นจากน้ำหนักตัวเพียงอย่างเดียว ตัดสินใจขนาดทั้งหมด และใช้เพียงการแจ้งมื้ออาหาร (BPRG 2022) เวอร์ชันสองฮอร์โมนเพิ่มกลูคากอนเพื่อดันกลูโคสขึ้น และอินซูลินเพื่อลดกลูโคสลง (El-Khatib 2010; 2017)

## การทดลองสำคัญ

| การทดลอง | การออกแบบและขนาด | ผลหลัก |
| --- | --- | --- |
| Russell 2014, *NEJM* | ไขว้ 5 วัน ผู้ใหญ่ 20 คนและวัยรุ่น 32 คน | ผู้ใหญ่: กลูโคส CGM เฉลี่ย 133 เทียบกับ 159 mg/dL หลังวันที่ 1 โดยมีเวลาที่ต่ำน้อยกว่า (4.1% เทียบกับ 7.3%) |
| El-Khatib 2017, *Lancet* | ไขว้ใช้ที่บ้าน 11 วัน ผู้ใหญ่ 39 คนทำเสร็จ | การควบคุมกลูโคสดีกว่าปั๊มแบบดั้งเดิมหรือที่เสริมเซนเซอร์; คลื่นไส้มากขึ้น; ไม่มีเหตุการณ์ไม่พึงประสงค์ร้ายแรง |
| Brown 2019, *NEJM* | RCT 6 เดือน 168 คนอายุ 14 ถึง 71 ปี | เวลาที่อยู่ในช่วงเพิ่มจาก 61% เป็น 71% เทียบกับ 59% ในกลุ่มควบคุม (ผลต่าง 11 จุด) |
| BPRG 2022, *NEJM* | RCT 13 สัปดาห์ ตับอ่อนไบโอนิก 219 คน เทียบกับการดูแลมาตรฐาน 107 คน | HbA1c ลดจาก 7.9% เป็น 7.3% เทียบกับไม่เปลี่ยน 7.7%; เวลาที่ต่ำกว่า 54 mg/dL ไม่ด้อยกว่า; ไม่มีคีโตอะซิโดซิส |
| Lynch 2022, *Diabetes Technol Ther* | ส่วนขยาย กลุ่มการดูแลมาตรฐานเปลี่ยนเป็นตับอ่อนไบโอนิก 90 คน | HbA1c ลดลง 0.55 จุดและเวลาที่อยู่ในช่วงเพิ่ม 12 จุด; น้ำตาลต่ำรุนแรงสองเหตุการณ์และคีโตอะซิโดซิสหนึ่งเหตุการณ์ |

## กฎระเบียบ

- **สหรัฐอเมริกา** ระบบวงปิดแบบไฮบริด MiniMed 670G ได้รับอนุมัติผ่าน PMA ในปี 2016 ตั้งแต่ De Novo ปี 2019 อัลกอริทึมการให้ขนาดที่ทำงานกับปั๊มและ CGM ที่เข้ากันได้เป็น "ตัวควบคุมไกลซีมิกอัตโนมัติที่ทำงานร่วมกันได้" Class II (21 CFR 862.1356 รหัสผลิตภัณฑ์ QJI) ซอฟต์แวร์และปั๊มของ iLet ได้รับการรับรองผ่าน 510(k) ในปี 2023
- ภูมิภาคอื่นไม่ได้ตรวจสอบสำหรับหน้านี้

## ภาพรวมอุตสาหกรรม

- Medtronic, Tandem Diabetes Care และ Beta Bionics ปรากฏในบันทึก FDA ที่อ้างถึงที่นี่ Beta Bionics ยังคงได้รับการรับรองสำหรับปั๊มและซอฟต์แวร์หลังปี 2023 (openFDA)
- งานตับอ่อนไบโอนิกเชิงวิชาการที่อยู่เบื้องหลัง iLet มาจากกลุ่ม Russell และ El-Khatib (Russell 2014; El-Khatib 2017)

## ข้อถกเถียงและความเสี่ยง

- **น้ำตาลต่ำรุนแรง** ใน BPRG 2022 อัตราคือ 17.7 ต่อ 100 ผู้เข้าร่วม-ปีด้วยตับอ่อนไบโอนิก เทียบกับ 10.8 ด้วยการดูแลมาตรฐาน; ความแตกต่างไม่มีนัยสำคัญ (P = 0.39)
- **ผลข้างเคียงของกลูคากอน** ระบบสองฮอร์โมนทำให้คลื่นไส้มากกว่าการดูแลตามปกติ (El-Khatib 2017)
- **การทดลองสั้น** RCT ส่วนใหญ่ใช้เวลาหลายสัปดาห์ถึงหลายเดือน; El-Khatib 2017 เรียกร้องการศึกษาที่ใหญ่และนานขึ้น
- **การพึ่งพาอุปกรณ์** การตัดสินใจขนาดขึ้นกับข้อมูล CGM ที่อัลกอริทึมได้รับและปั๊มที่ให้อินซูลิน

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| AID ปรับปรุงการควบคุมกลูโคสในเบาหวานชนิดที่ 1 | A | RCT หลายศูนย์หลายฉบับ |
| ตับอ่อนไบโอนิกแบบอินซูลินอย่างเดียวลด HbA1c เทียบกับการดูแลมาตรฐาน | A | BPRG 2022 |
| ระบบสองฮอร์โมนปรับปรุงการควบคุมที่บ้าน | A | RCT แบบไขว้ (El-Khatib 2017) |
| ผลลัพธ์ระยะยาว (ภาวะแทรกซ้อน การเสียชีวิต) | ยังไม่ได้รับการยืนยัน | การทดลองสั้นเกินไป |

ระดับหลักฐานเป็นไปตาม[มาตราหลักฐาน](/th/overview/evidence-and-safety/)ของวิกินี้

## คำถามที่ยังเปิดอยู่

- ระบบวงปิดเต็มที่จะเอาการแจ้งมื้ออาหารออกทั้งหมดได้หรือไม่
- สูตรกลูคากอนที่เสถียรจะทำให้ระบบสองฮอร์โมนใช้งานได้จริงหรือไม่
- ผลได้ด้านกลูโคสในการทดลองแปลเป็นการลดภาวะแทรกซ้อนระยะยาวหรือไม่

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางปรับขนาด เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือสถานที่ซื้อผลิตภัณฑ์ ไม่ให้ขนาดอินซูลิน การตั้งค่าปั๊ม หรือเป้าหมายอัลกอริทึม การตัดสินใจรักษาเบาหวานเป็นเรื่องของแพทย์

## ดูเพิ่มเติม

- [ไบโอนิก](/th/bionic/)
- [การตรวจวัดกลูโคสต่อเนื่อง](/th/quantified-self/cgm/)
- [ประสาทหูเทียม](/th/bionic/cochlear-implants/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
- [การให้อินซูลินแบบวงปิด (ตับอ่อนเทียม) และ CGM: หลักฐานจากการทดลองแบบสุ่ม](/th/studies/closed-loop-insulin-delivery/)
