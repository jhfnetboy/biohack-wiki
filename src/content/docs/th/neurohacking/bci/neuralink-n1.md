---
title: "Neuralink N1"
titleZh: "Neuralink N1"
description: "สิ่งฝัง N1 ของ Neuralink: สิ่งที่บริษัทและทะเบียนการทดลองรายงาน ปัญหาการถอยของเส้นอิเล็กโทรด ขั้นตอนด้านการพูดและการทดลองหลัก และสิ่งที่ยังไม่ได้ตีพิมพ์"
entityType: "device"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "C"
layer: "augment"
goals:
  - restore
maturity: "early-clinical"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://clinicaltrials.gov/study/NCT06429735"
    title: "ClinicalTrials.gov NCT06429735: PRIME study, Neuralink robotically implanted BCI for control of external devices (start 9 Jan 2024; estimated 15 participants; active, not recruiting)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT06700304"
    title: "ClinicalTrials.gov NCT06700304: CAN-PRIME, Neuralink robotically implanted BCI for control of external devices (Canada; recruiting; estimated 6 participants)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT07127172"
    title: "ClinicalTrials.gov NCT07127172: GB-PRIME, Neuralink early feasibility study (United Kingdom; recruiting; estimated 7 participants)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT06992596"
    title: "ClinicalTrials.gov NCT06992596: UAE-PRIME, Neuralink feasibility study (United Arab Emirates; recruiting; estimated 10 participants)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT07224256"
    title: "ClinicalTrials.gov NCT07224256: VOICE, Neuralink early feasibility study of the N1 implant for communication restoration (start 3 Oct 2025; estimated 6 participants; recruiting)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://neuralink.com/updates/prime-study-progress-update-user-experience/"
    title: "Neuralink company update (8 May 2024): PRIME study progress update; thread retraction in the first participant"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://neuralink.com/updates/two-years-of-telepathy/"
    title: "Neuralink company update (28 Jan 2026): Two Years of Telepathy, 21 enrolled participants; thread retraction lessons"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://neuralink.com/updates/neuralink-receives-breakthrough-device-designation-for-speech/"
    title: "Neuralink company update (1 May 2025): FDA Breakthrough Device Designation for speech restoration"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://neuralink.com/updates/neuralink-receives-fda-approval-to-launch-link-pivotal-study/"
    title: "Neuralink company update (25 Nov 2026): FDA approval to launch the LINK Pivotal Study, the first pivotal trial for an implantable BCI in the US"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/16838014/"
    title: "Hochberg LR et al. (2006). Neuronal ensemble control of prosthetic devices by a human with tetraplegia. Nature 442(7099):164-71 doi:10.1038/nature04970"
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
invasiveness: "invasive"
modality: "intracortical"
manufacturer: "Neuralink"
regulatoryStatus: "อยู่ระหว่างการวิจัย การศึกษาความเป็นไปได้ระยะแรกของอุปกรณ์ที่อยู่ระหว่างการวิจัยของ FDA ตั้งแต่ปี 2023/2024; Neuralink ประกาศการอนุมัติของ FDA ให้เริ่มการศึกษาหลัก LINK เมื่อ 25 พ.ย. 2026 (คำแถลงของบริษัท); ไม่มีการอนุมัติให้วางตลาด"
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

N1 เป็นส่วนต่อประสานสมองกับคอมพิวเตอร์แบบฝังทั้งชิ้นของ Neuralink บริษัทอธิบายว่าเป็นสิ่งฝังที่ติดกับกะโหลก ไร้สาย ชาร์จซ้ำได้ เชื่อมต่อกับเส้นอิเล็กโทรดที่หุ่นยนต์ผ่าตัด (R1) สอดเข้าไปในเปลือกสมอง หน้านี้แยกสิ่งที่ทะเบียนการทดลองและการอัปเดตของบริษัทกล่าวออกจากกัน เท่าที่แหล่งข้อมูลที่เปิดอ่านที่นี่แสดง ยังไม่มีบทความที่ผ่านการทบทวนโดยผู้ทรงคุณวุฒิซึ่งรายงานผลลัพธ์ในผู้เข้าร่วมมนุษย์ของ Neuralink ไม่ให้รายละเอียดการผ่าตัด และไม่ใช่คำแนะนำทางการแพทย์

## ภาพรวมโดยย่อ

| รายการ | สิ่งที่แหล่งข้อมูลระบุ |
| --- | --- |
| อุปกรณ์ | สิ่งฝังที่ติดกับกะโหลก ไร้สาย ชาร์จซ้ำได้ พร้อมเส้นอิเล็กโทรดที่สอดโดยหุ่นยนต์ R1 (คำอธิบายจาก ClinicalTrials.gov) |
| การฝังในมนุษย์ครั้งแรก | มกราคม 2024 การศึกษา PRIME ที่ Barrow Neurological Institute, ฟีนิกซ์ (การอัปเดตของบริษัท 8 พ.ค. 2024) |
| ผู้เข้าร่วม | การอัปเดตของบริษัท 28 มกราคม 2026: ผู้เข้าร่วม 21 รายลงทะเบียนในการทดลองทั่วโลก การอัปเดตของบริษัท 25 พฤศจิกายน 2026: ผู้เข้าร่วมที่ได้รับการฝังมากกว่า 30 รายในการศึกษาความเป็นไปได้ระยะแรกในสหรัฐฯ แคนาดา และสหราชอาณาจักร |
| สถานะทางกฎระเบียบ | อยู่ระหว่างการวิจัย Neuralink ประกาศการอนุมัติของ FDA ให้เริ่มการศึกษาหลัก (pivotal) LINK เมื่อ 25 พฤศจิกายน 2026 |
| ระดับหลักฐาน | C (ข้อมูลที่บริษัทรายงาน; ไม่พบผลในมนุษย์ที่ผ่านการทบทวนโดยผู้ทรงคุณวุฒิ) |

## ลำดับเวลา

| วันที่ | เหตุการณ์ | แหล่งที่มา |
| --- | --- | --- |
| 2023 | Neuralink ระบุว่าได้รับการอนุมัติให้เริ่มรับผู้เข้าร่วมสำหรับการทดลองในมนุษย์ครั้งแรก | รายการอัปเดตของบริษัท |
| มกราคม 2024 | การฝังในมนุษย์ครั้งแรก การศึกษา PRIME | การอัปเดตของบริษัท 8 พ.ค. 2024 |
| พฤษภาคม 2024 | บริษัทรายงานว่าเส้นอิเล็กโทรดจำนวนหนึ่งถอยออกจากสมองในหลายสัปดาห์หลังผ่าตัด ทำให้จำนวนอิเล็กโทรดที่ใช้ได้ลดลง; การเปลี่ยนแปลงอัลกอริทึมการบันทึกคืนสมรรถนะ | การอัปเดตของบริษัท 8 พ.ค. 2024 |
| พฤษภาคม 2025 | บริษัทรายงานการกำหนดให้เป็นอุปกรณ์นวัตกรรม (Breakthrough Device Designation) ของ FDA สำหรับการฟื้นฟูการพูด | การอัปเดตของบริษัท 1 พ.ค. 2025 |
| 28 มกราคม 2026 | "Two Years of Telepathy": ผู้เข้าร่วม 21 ราย; บริษัทกล่าวว่าบทเรียนจากการถอยของเส้นอิเล็กโทรดในผู้เข้าร่วมรายแรกนำไปสู่คุณภาพสัญญาณที่สูงขึ้นใน 18 จาก 20 รายถัดไป | การอัปเดตของบริษัท |
| 25 พฤศจิกายน 2026 | บริษัทประกาศการอนุมัติของ FDA ให้เริ่มการศึกษาหลัก LINK ซึ่งเป็น "การทดลองหลักครั้งแรกสำหรับ BCI แบบฝังในสหรัฐอเมริกา" | การอัปเดตของบริษัท |

## การศึกษาที่ลงทะเบียน

| การศึกษา | รายการในทะเบียน |
| --- | --- |
| PRIME (สหรัฐฯ) | NCT06429735: การศึกษาความเป็นไปได้ระยะแรกในมนุษย์ครั้งแรกของสิ่งฝัง N1 และหุ่นยนต์ R1 ในภาวะแขนขาอ่อนแรงทั้งสี่หรืออัมพาตทั้งสี่; เริ่ม 9 มกราคม 2024; ประมาณ 15 ราย; กำลังดำเนินการ ไม่รับผู้เข้าร่วมเพิ่ม |
| CAN-PRIME (แคนาดา) | NCT06700304: กำลังรับผู้เข้าร่วม; ประมาณ 6 ราย |
| GB-PRIME (สหราชอาณาจักร) | NCT07127172: กำลังรับผู้เข้าร่วม; ประมาณ 7 ราย |
| UAE-PRIME (สหรัฐอาหรับเอมิเรตส์) | NCT06992596: กำลังรับผู้เข้าร่วม; ประมาณ 10 ราย |
| VOICE | NCT07224256: การฟื้นฟูการสื่อสาร; เริ่ม 3 ตุลาคม 2025; ประมาณ 6 ราย; กำลังรับผู้เข้าร่วม |

## สิ่งที่บริษัทรายงานเกี่ยวกับสมรรถนะ

- ผู้เข้าร่วมรายแรกทำได้ 4.6 บิตต่อวินาทีในงานตารางควบคุมเคอร์เซอร์ในเซสชันวิจัยครั้งแรกของเขา และต่อมาทำได้ 8.0 บิตต่อวินาที (การอัปเดตของบริษัท 8 พ.ค. 2024) การอัปเดตเดียวกันระบุว่าวิศวกรที่ร่างกายปกติซึ่งใช้เมาส์ทำได้ประมาณ 10 บิตต่อวินาที
- การอัปเดตวันที่ 28 มกราคม 2026 ระบุว่าผู้เข้าร่วมหลายรายทำได้เท่ากับหรือเกินช่วง 8 ถึง 10 บิตต่อวินาทีของคนร่างกายปกติที่ใช้เมาส์ และผู้เข้าร่วมรายหนึ่งที่เป็น ALS พิมพ์ได้เร็วถึง 40 คำต่อนาทีโดยจินตนาการการเคลื่อนไหวนิ้ว
- การอัปเดตเดียวกันระบุว่า "zero serious device-related adverse events" สิ่งเหล่านี้เป็นคำกล่าวของบริษัท ไม่ใช่ผลที่ได้รับการทบทวนอย่างอิสระ

สำหรับการเปรียบเทียบ ผล BCI ในเปลือกสมองของมนุษย์ที่รายงานครั้งแรกใช้ Utah array ในปี 2006 (Hochberg 2006, *Nature*): ดู [หน้า Utah array](/th/neurohacking/bci/utah-array/)

## ข้อถกเถียงและความเสี่ยง

- **ไม่มีผลลัพธ์ในมนุษย์ที่ผ่านการทบทวนโดยผู้ทรงคุณวุฒิ** ตัวเลขสมรรถนะและความปลอดภัยมาจากการอัปเดตของบริษัทและรายงานสื่อ
- **การถอยของเส้นอิเล็กโทรด** บริษัทเปิดเผยว่าเส้นอิเล็กโทรดถอยในผู้เข้าร่วมรายแรก ทำให้จำนวนอิเล็กโทรดที่ใช้ได้ลดลง (8 พ.ค. 2024)
- **จำนวนผู้เข้าร่วมที่ไม่สอดคล้องกัน** การอัปเดตของบริษัทระบุผู้เข้าร่วม 21 รายในเดือนมกราคม 2026 และมากกว่า 30 รายในเดือนพฤศจิกายน 2026; ความต่างสะท้อนการลงทะเบียนในภายหลัง แต่ทั้งสองตัวเลขไม่ได้รับการตรวจสอบอย่างอิสระ
- **รายละเอียดการศึกษาหลัก** Neuralink ไม่ได้เผยแพร่จุดสิ้นสุดหรือลำดับเวลาของการศึกษาหลักในการอัปเดตที่เปิดอ่าน; ไม่พบรายละเอียดในทะเบียนการทดลองสำหรับหน้านี้
- **การวิจัยในสัตว์** ข้อกังวลด้านสวัสดิภาพสัตว์เกี่ยวกับงานพรีคลินิกของ Neuralink ได้รับการรายงานในสื่อ; ไม่ได้ประเมินที่นี่

## คำถามที่ยังเปิดอยู่

- จะมีการเผยแพร่ข้อมูลที่ผ่านการทบทวนโดยผู้ทรงคุณวุฒิเรื่องความปลอดภัย ความทนทาน และสมรรถนะหรือไม่?
- สัญญาณยังใช้ได้นานเพียงใด เมื่อพิจารณาจากประสบการณ์การถอยของเส้นอิเล็กโทรด?
- การถอดรหัสเสียงพูดจะถึงความเร็วการสนทนาในผู้ที่พูดไม่ได้หรือไม่ (การศึกษา VOICE)?

## ไม่ได้ตรวจสอบสำหรับหน้านี้

ข้อมูลความปลอดภัยที่เป็นอิสระ การออกแบบการศึกษาหลัก ผลของการศึกษา VOICE และสถานะทางกฎระเบียบนอกสหรัฐฯ แคนาดา สหราชอาณาจักร และสหรัฐอาหรับเอมิเรตส์

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์ ไม่ให้พารามิเตอร์การกระตุ้น

## ดูเพิ่มเติม

- [ส่วนต่อประสานสมองกับคอมพิวเตอร์](/th/neurohacking/bci/)
- [การถอดรหัสเสียงพูด](/th/neurohacking/bci/speech-decoding/)
- [Utah array และ BrainGate](/th/neurohacking/bci/utah-array/)
- [Synchron Stentrode](/th/neurohacking/bci/synchron-stentrode/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
