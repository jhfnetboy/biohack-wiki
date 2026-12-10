---
title: "สิ่งฝัง RFID และ NFC"
titleZh: "RFID 与 NFC 植入"
description: "ชิปใต้ผิวหนังสำหรับระบุตัวตนและชำระเงิน: กฎระเบียบ VeriChip, Warwick 1998, รายงานการใช้ในที่ทำงานและในสวีเดน, ความเสี่ยงจากการโคลน และสิ่งที่หลักฐานไม่ได้แสดง"
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "RFID implant"
  - "NFC implant"
  - "microchip implant"
  - "VeriChip"
evidenceLevel: "B"
layer: "augment"
goals:
  - enhance
maturity: "commercial"
regulatoryStatus: "สหรัฐฯ มีหมวดอุปกรณ์ Class II สำหรับตัวรับส่งสัญญาณ RF แบบฝังเพื่อระบุตัวผู้ป่วย (21 CFR 880.6300; แนวทางมาตรการควบคุมพิเศษ ธ.ค. 2004) ชิปสำหรับผู้ที่สนใจมักขายนอกช่องทางทางการแพทย์ หลายรัฐในสหรัฐฯ ห้ามบังคับพนักงานฝังไมโครชิป (เช่น วิสคอนซิน 2006)"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.cnn.com/TECH/computing/9808/28/armchip.idg/index.html"
    title: "CNN/IDG (28 Aug 1998). Kevin Warwick plants chip in arm"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300 Implantable radiofrequency transponder system for patient identification"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/implantable-radiofrequency-transponder-system-patient-identification-and-health-information-class-ii"
    title: "FDA Class II Special Controls Guidance: Implantable RF Transponder System (10 Dec 2004)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). On Emerging Technology: What to Know When Your Patient Has a Microchip in His Hand. J Hand Surg Am 45(7):645-649"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/16929037/"
    title: "Halamka J et al. (2006). The security implications of VeriChip cloning. J Am Med Inform Assoc 13(6):601-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/18802863/"
    title: "Foster KR, Jaeger J (2008). Ethical implications of implantable RFID tags in humans. Am J Bioeth 8(8):44-8"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://web.archive.org/web/20170811064350/http://www.pressherald.com/2017/07/25/companys-new-perk-for-employees-microchip-implants/"
    title: "AP via Portland Press Herald / Wayback (25 Jul 2017 archived). Three Square Market chip party; >50 volunteers"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.independent.co.uk/tech/sweden-cyborg-rfid-chips-biohackers-biohax-a8601601.html"
    title: "Independent (26 Oct 2018). Biohax reports >4,000 installs in Sweden"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.bbc.co.uk/news/business-61008730"
    title: "BBC (11 Apr 2022). Microchip implants for payment; Walletmor >500 sold"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.networkworld.com/article/839113/network-security-wisconsin-law-bars-forced-rfid-implants.html"
    title: "Network World (12 Jun 2006). Wisconsin law bars forced RFID implants ($10,000/day)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32426543/"
    title: "Gangadharbatla H (2020). Biohacking… adoption of embedded technologies. Heliyon 6(5):e03931"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21388467/"
    title: "Baker MA et al. (2011). Evaluation of magnetic resonance safety of veterinary RFID devices at 1 T. Vet Radiol Ultrasound 52(2):161-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://docs.legis.wisconsin.gov/2005/related/acts/482.pdf"
    title: "2005 Wisconsin Act 482 — Wis. Stat. §146.25 forced microchip ban; ≤$10,000/day"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 3
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

สิ่งฝัง RFID และ NFC คือตัวรับส่งสัญญาณแบบพาสซีฟขนาดเท่าเม็ดข้าวที่ฝังใต้ผิวหนัง มักอยู่ที่มือ ใช้เปิดประตู เก็บตัวชี้ไปยังรหัสประจำตัว หรือ (ในบางผลิตภัณฑ์) ชำระเงินแบบไร้สัมผัส ไม่ได้อ่านสมอง หน้านี้ครอบคลุมประวัติ กฎระเบียบ รายงานการใช้ และความปลอดภัย **ไม่อธิบายเทคนิคการฝังหรือแค็ตตาล็อกของผู้ขาย.**

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| การสาธิตในมนุษย์ครั้งแรก | Kevin Warwick ได้รับการฝังชิปแบบ RFID เมื่อ ส.ค. 1998 ที่เมืองเรดดิง (CNN) | CNN 1998 |
| ประเภทอุปกรณ์ในสหรัฐฯ | ระบบตัวรับส่งสัญญาณ RF แบบฝังสำหรับระบุตัวผู้ป่วยเป็น Class II (21 CFR 880.6300) | eCFR |
| ความปลอดภัยของ VeriChip | Halamka et al. (2006): ปลอมแปลงได้; ใช้เพื่อระบุตัวตนไม่ใช่เพื่อยืนยันตัวตน | JAMIA |
| การทดลองในที่ทำงาน | Three Square Market (2017): พนักงาน &gt;50 คนจาก ~85 คนอาสา; พันธมิตร BioHax | AP |
| ขนาดในสวีเดน | Biohax รายงานการติดตั้ง &gt;4,000 ราย ณ ต.ค. 2018 (Independent) | Independent |
| สิ่งฝังสำหรับชำระเงิน | Walletmor แจ้ง BBC ว่าขายชิปชำระเงิน &gt;500 ชิ้น (บทความ 2022) | BBC |

## คืออะไร

สิ่งฝังแบบพาสซีฟรับพลังงานจากเครื่องอ่านที่อยู่ใกล้ RFID และ NFC ต่างกันหลัก ๆ ที่ความถี่และโปรโตคอล ผลิตภัณฑ์ "ชิปในมือ" สำหรับผู้บริโภคมักใช้ NFC เพื่อให้โทรศัพท์และเครื่องอ่านควบคุมการเข้าถึงสอบถามได้ Fram et al. (*J Hand Surg Am* 2020; PMID 32164995) เขียนสำหรับศัลยแพทย์มือที่พบอุปกรณ์เหล่านี้ในคลินิก: สิ่งฝังขนาดเท่าเมล็ดข้าวมักถูกวางไว้ใน**ช่องหนังใต้ผิวหนังระหว่างนิ้วหัวแม่มือและนิ้วชี้ด้านหลังมือ** และผู้เขียนนำเสนอภาพรังสี/ภาพทางคลินิกจากผู้ป่วยที่มาด้วยกระดูกฝ่ามือและกระดูกนิ้วหักเฉียบพลันร่วมกับชิป RFID พวกเขาระบุความเสี่ยงที่เป็นไปได้ในยุค FDA (กรอบการอนุมัติปี 2004): ปฏิกิริยาไม่พึงประสงค์ของเนื้อเยื่อ การเคลื่อนที่ การถูกล่วงละเมิดความปลอดภัยของข้อมูล อันตรายจากไฟฟ้า และ**ความไม่เข้ากันกับ MRI** นั่นคือคู่มือเบื้องต้นสำหรับคลินิกศัลยกรรม ไม่ใช่การรับรองการฝังแบบ DIY

## ประวัติและภาพรวมอุตสาหกรรม

- **1998.** การสาธิตระบบอัตโนมัติอาคารของ Warwick (CNN)
- **2004–2008.** ผลิตภัณฑ์ระบุตัวตนทางการแพทย์ VeriChip และงานวิชาการด้านจริยธรรม/ความปลอดภัย (Foster 2008; Halamka 2006)
- **2017.** "ปาร์ตี้ชิป" ของ Three Square Market (AP): การฝังโดยสมัครใจเพื่อเข้าประตู/คอมพิวเตอร์/ตู้ขนม; นักวิชาการด้านความเป็นส่วนตัวเตือนเรื่องการขยายการใช้งานเกินวัตถุประสงค์เดิม
- **2018.** คำกล่าวอ้างระดับของ Biohax ในสวีเดน (&gt;4,000) และเรื่องเล่าการใช้เป็นตั๋วรถไฟ (Independent)
- **2022.** สิ่งฝังที่เน้นการชำระเงิน (Walletmor; BioTeq อ้างกับ BBC ว่าฝังในสหราชอาณาจักร &gt;500 ราย)

Gangadharbatla (2020, แบบสำรวจ N=1063) สร้างแบบจำลองการยอมรับด้วยการรับรู้ประโยชน์ ความง่ายในการใช้ ความเชื่อมั่นในตนเอง ความเสี่ยง และความกังวลด้านความเป็นส่วนตัว

## กฎระเบียบและการบังคับ

21 CFR 880.6300 กำหนดระบบตัวรับส่งสัญญาณ RF แบบฝัง Class II ที่เก็บรหัสอิเล็กทรอนิกส์เฉพาะตัวเพื่อใช้ค้นข้อมูลสุขภาพในฐานข้อมูล **2005 Wisconsin Act 482** สร้าง Wis. Stat. **§146.25**: ห้ามบุคคลใดบังคับให้ฝังไมโครชิป ปรับไม่เกิน **10,000 ดอลลาร์** โดยแต่ละวันถือเป็นความผิดแยกกัน (PDF ของ Act; การรายงานร่วมสมัยของ Network World) ซึ่งแสดงถึงความกังวลเรื่องการบังคับของสหรัฐฯ ตั้งแต่เนิ่น ๆ แม้ภายหลังจะมีชิปที่ทำงานโดยสมัครใจ


## ภาพรวมความปลอดภัย (Halamka 2006)

Halamka et al. (*JAMIA* 2006) โต้แย้งว่ารหัสประจำตัวแบบฝังสไตล์ VeriChip เหมาะสำหรับ **การระบุตัวตน** (ชี้ไปยังบันทึก) แต่ไม่เหมาะสำหรับ **การยืนยันตัวตน** เพราะรหัสคงที่ถูกดักอ่านและปลอมแปลงได้ กรอบนี้ยังคงหล่อหลอมคำวิจารณ์ต่อชิปในที่ทำงานและชิปชำระเงินที่พึ่ง UID ที่ไม่ได้ยืนยัน ผลิตภัณฑ์ชำระเงิน NFC สมัยใหม่อาจเพิ่มการแปลงเป็นโทเคนที่ชั้นเครือข่ายการชำระเงิน แต่ตัวสิ่งฝังเองมักยังแสดงรหัสที่โคลนได้ต่อเครื่องอ่านในพื้นที่ เว้นแต่เอกสารของผลิตภัณฑ์พิสูจน์เป็นอย่างอื่น

## ข้อถกเถียงและความเสี่ยง

- **การโคลน / การปลอมแปลง** รหัสคงที่ (Halamka 2006)
- ข้อกังวลเรื่อง **สิ่งแปลกปลอมใน MRI และการเคลื่อนที่** (Fram 2020; ข้อมูล MRI ของ RFID ในสัตว์ใน Baker 2011 เป็นหลักฐานในสัตว์เท่านั้น)
- **ความกลัวการสอดแนม** เทียบกับฟิสิกส์ของระยะอ่านสั้น (ความเห็นจากการสัมภาษณ์ BBC)
- **การติดเชื้อและปฏิกิริยาต่อสิ่งแปลกปลอม** เช่นเดียวกับสิ่งฝังทั่วไป — ทะเบียนภาวะแทรกซ้อนเชิงปริมาณของผู้ที่สนใจยังมีน้อยในวรรณกรรมที่ผ่านการประเมินโดยผู้เชี่ยวชาญซึ่งเปิดดูสำหรับหน้านี้

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| สิ่งฝัง RFID/NFC แบบพาสซีฟทำหน้าที่เป็นโทเคนเข้าถึงในมนุษย์ได้ | B/E | ชุดผู้ป่วย งานสื่อสารมวลชน กฎระเบียบอุปกรณ์ |
| รหัสสไตล์ VeriChip โคลนได้ผ่านคลื่นวิทยุ | B | Halamka 2006 |
| การบังคับฝังในที่ทำงานถูกห้ามในวิสคอนซิน (≤10,000 ดอลลาร์/วัน) | ข้อเท็จจริงทางกฎหมาย | Wis. Act 482 / §146.25 |
| การทดลองควบคุมขนาดใหญ่ของสิ่งฝังสำหรับผู้ที่สนใจต่อผลลัพธ์ด้านสุขภาพ | ไม่พบหลักฐาน | — |

## คำถามที่ยังเปิดอยู่

- สิ่งฝังชำระเงิน NFC สมัยใหม่เปลี่ยนภาพการปลอมแปลงสมัย Halamka หรือไม่ หรือ UID คงที่ยังโคลนได้ในทางปฏิบัติ
- อัตราภาวะแทรกซ้อนที่ผ่านการประเมินโดยผู้เชี่ยวชาญของชิปที่มือสำหรับผู้ที่สนใจ เทียบกับอุปกรณ์ระบุตัวตนทางการแพทย์ Class II เป็นเท่าใด
- หน่วยงานกำกับดูแลอาชีวอนามัยควรปฏิบัติต่อชิปที่ทำงานแบบ "สมัครใจ" อย่างไร เมื่อการปฏิเสธมีต้นทุนต่ออาชีพ
- ความแรงสนามและลำดับพัลส์ MRI ใดปลอดภัยจริงสำหรับการออกแบบแคปซูลแก้วแบบใดในมนุษย์ (ข้อมูลในสัตว์ไม่สามารถตัดสินเรื่องนี้ได้)


## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [สิ่งฝัง Grinder](/th/cyborg/grinder-implants/)
- [สิ่งฝังแม่เหล็ก](/th/cyborg/magnet-implants/)
- [ความเข้ากันได้ทางชีวภาพและกฎระเบียบของสิ่งฝัง](/th/cyborg/implant-biocompatibility-regulation/)
- [ภาพรวมไซบอร์ก](/th/cyborg/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
