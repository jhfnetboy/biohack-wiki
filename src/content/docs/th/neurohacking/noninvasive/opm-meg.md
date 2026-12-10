---
title: "OPM-MEG (แมกนีโตเอนเซฟาโลกราฟีแบบสวมใส่ได้)"
titleZh: "OPM-MEG（可穿戴脑磁图）"
description: "เครื่องวัดสนามแม่เหล็กควอนตัมที่ทำให้ MEG สวมใส่ได้เหมือนหมวกกันน็อก: ประวัติจาก SQUID การศึกษาของ Nottingham ข้อมูลโรคลมชักแรก และสิ่งที่ยังจำกัดอยู่"
entityType: "topic"
domain: "neurohacking"
aliases:
  - "OPM-MEG"
  - "optically pumped magnetometer"
  - "wearable MEG"
  - "on-scalp MEG"
  - "magnetoencephalography"
evidenceLevel: "B"
layer: "observe"
goals:
  - "restore"
maturity: "research"
invasiveness: "noninvasive"
regulatoryStatus: "ระบบ MEG เป็นอุปกรณ์ FDA Class II (21 CFR 882.1400, รหัส OLY) ไม่พบระบบที่ใช้ OPM ในบันทึก 510(k) ของ OLY เมื่อตรวจสอบ"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/5663803/"
    title: "Cohen D (1968). Magnetoencephalography: evidence of magnetic fields produced by alpha-rhythm currents. Science 161(3843):784-6 doi:10.1126/science.161.3843.784"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/5009769/"
    title: "Cohen D (1972). Magnetoencephalography: detection of the brain's electrical activity with a superconducting magnetometer. Science 175(4022):664-6 doi:10.1126/science.175.4022.664"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28131890/"
    title: "Boto E et al. (2017). A new generation of magnetoencephalography: Room temperature measurements using optically-pumped magnetometers. Neuroimage 149:404-414 doi:10.1016/j.neuroimage.2017.01.034"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29562238/"
    title: "Boto E et al. (2018). Moving magnetoencephalography towards real-world applications with a wearable system. Nature 555(7698):657-661 doi:10.1038/nature26147"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31690797/"
    title: "Hill RM et al. (2019). A tool for functional brain imaging with lifespan compliance. Nat Commun 10(1):4785 doi:10.1038/s41467-019-12486-x"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35503013/"
    title: "Feys O et al. (2022). On-Scalp Optically Pumped Magnetometers versus Cryogenic Magnetoencephalography for Diagnostic Evaluation of Epilepsy in School-aged Children. Radiology 304(2):429-434 doi:10.1148/radiol.212453"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35779970/"
    title: "Brookes MJ et al. (2022). Magnetoencephalography with optically pumped magnetometers (OPM-MEG): the next generation of functional neuroimaging. Trends Neurosci 45(8):621-634 doi:10.1016/j.tins.2022.05.008"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39502465/"
    title: "Schofield H et al. (2024). A novel, robust, and portable platform for magnetoencephalography using optically-pumped magnetometers. Imaging Neurosci (Camb) 2:1-22 doi:10.1162/imag_a_00283"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38311614/"
    title: "Mellor S et al. (2024). Combining OPM and lesion mapping data for epilepsy surgery planning: a simulation study. Sci Rep 14(1):2882 doi:10.1038/s41598-024-51857-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40780572/"
    title: "Wang R et al. (2025). Noise and artifact suppression in SQUID and wearable OPM-MEG: A systematic review of background, physiological, and Technical interference. Neuroimage 318:121403 doi:10.1016/j.neuroimage.2025.121403"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://api.fda.gov/device/510k.json?search=product_code:OLY&limit=50"
    title: "openFDA 510(k) records for product code OLY (Magnetoencephalograph, Class 2, 21 CFR 882.1400)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:OLY"
    title: "openFDA classification: Magnetoencephalograph (OLY), Class 2, 21 CFR 882.1400"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

แมกนีโตเอนเซฟาโลกราฟี (magnetoencephalography, MEG) วัดสนามแม่เหล็กขนาดเล็กที่เกิดจากกิจกรรมไฟฟ้าในเซลล์ประสาท MEG แบบดั้งเดิมใช้เซนเซอร์ตัวนำยิ่งยวด (SQUID) ที่ทำให้เย็นด้วยฮีเลียมเหลวภายในหมวกกันน็อกแบบตายตัวขนาดเดียว จึงต้องให้ศีรษะอยู่นิ่ง เครื่องวัดสนามแม่เหล็กแบบปั๊มด้วยแสง (optically pumped magnetometers, OPM) เป็นเซนเซอร์ควอนตัมที่ทำงานได้โดยไม่ต้องใช้ความเย็นจัดและวางบนหนังศีรษะได้โดยตรง OPM-MEG เปลี่ยน MEG ให้เป็นสิ่งที่สวมใส่ได้เหมือนหมวกกันน็อก ทั้งเด็กและผู้ใหญ่ ขณะเคลื่อนไหว

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| วัดอะไร | สนามแม่เหล็กจากกระแสของเซลล์ประสาท พร้อมจังหวะเวลาในระดับมิลลิวินาที |  |
| ทำไมต้อง OPM | ไม่ต้องใช้ความเย็นจัด; เซนเซอร์บนหนังศีรษะให้สัญญาณใหญ่กว่า; อาร์เรย์ปรับให้พอดีกับศีรษะทุกขนาดได้ | B (การศึกษาในห้องปฏิบัติการ) |
| คนเคลื่อนไหวได้หรือไม่ | ได้; ระบบใน *Nature* ปี 2018 บันทึกระหว่างการพยักหน้า การดื่ม และการเล่นบอล | B |
| การใช้ทางคลินิก | การศึกษาโรคลมชักขนาดเล็ก; หนึ่งในห้าของเด็กพบสัญญาณโรคลมชักใหญ่กว่า MEG แบบความเย็นจัด | B (เล็ก) |
| สถานะ | เทคนิคการวิจัย; MEG แบบดั้งเดิมเป็น FDA Class II |  |

## ประวัติ

| ปี | เหตุการณ์สำคัญ |
| --- | --- |
| 1968 | Cohen วัดสนามแม่เหล็กจากกระแสของจังหวะแอลฟานอกหนังศีรษะ ในห้องที่มีการป้องกันพร้อมการเฉลี่ยสัญญาณ |
| 1972 | Cohen บันทึก MEG โดยตรงโดยไม่มีการเฉลี่ย โดยใช้เครื่องวัดสนามแม่เหล็กแบบตัวนำยิ่งยวดในห้องที่มีการป้องกันอย่างหนัก |
| 2017 | Boto et al. ใช้ OPM ตัวเดียวกับแบบหล่อศีรษะที่พิมพ์ 3 มิติ: สัญญาณใหญ่กว่าการวัด SQUID ที่เทียบเท่าประมาณสี่เท่า |
| 2018 | Boto et al. (*Nature*) อธิบาย OPM-MEG แบบสวมใส่ได้ที่มีการหักล้างสนามพื้นหลัง บันทึกระหว่างการเคลื่อนไหวตามธรรมชาติ |
| 2019 | Hill et al. แสดงระบบ "ที่รองรับทุกช่วงวัย" พร้อมข้อมูลตั้งแต่เด็กวัยเตาะแตะจนถึงผู้ใหญ่ |
| 2022 | Feys et al. เปรียบเทียบ OPM และ MEG แบบความเย็นจัดในเด็กที่เป็นโรคลมชัก Brookes et al. ทบทวน OPM-MEG ในฐานะ "รุ่นถัดไป" ของการสร้างภาพประสาทเชิงหน้าที่ |
| 2024 | Schofield et al. รายงานแพลตฟอร์ม OPM-MEG แบบพกพาที่มีช่วงไดนามิกของเซนเซอร์มากกว่า ย้ายระหว่างสองห้องปฏิบัติการ |

## ทำงานอย่างไร

OPM ใช้แสงเลเซอร์และไอของอะตอมที่สปินตอบสนองต่อสนามแม่เหล็ก ต้องมีพื้นหลังแม่เหล็กต่ำมาก ดังนั้น OPM-MEG ยังคงทำงานในห้องที่มีการป้องกันสนามแม่เหล็ก มักมีการหักล้างสนามแบบแอ็กทีฟ (Boto 2018) เนื่องจากเซนเซอร์แต่ละตัววางบนหนังศีรษะแทนที่จะอยู่หลังช่องว่างของระบบความเย็นจัด สัญญาณสมองจึงแรงกว่าที่เซนเซอร์ (Boto 2017) ราคาที่ต้องจ่ายคือความไวต่อการรบกวนจากสิ่งแวดล้อมและการเคลื่อนไหว ซึ่งวรรณกรรมด้านวิธีการขนาดใหญ่พยายามระงับ (การทบทวนของ Wang 2025)

## หลักฐานในมนุษย์

| การศึกษา | ผู้เข้าร่วม | ผล |
| --- | --- | --- |
| Boto 2017, *NeuroImage* | ผู้ใหญ่สุขภาพดี เซนเซอร์เดี่ยว | ด้วยการวัดต่อเนื่อง 13 ครั้ง อัตราสัญญาณต่อสัญญาณรบกวนในปริภูมิต้นกำเนิดเทียบเคียงได้กับระบบ SQUID 271 ช่อง |
| Boto 2018, *Nature* | ผู้ใหญ่สุขภาพดี | การบันทึกความละเอียดระดับมิลลิวินาทีระหว่างการเคลื่อนศีรษะมาก เทียบเคียงได้กับ MEG ที่ทันสมัยที่สุด |
| Hill 2019, *Nat Commun* | เด็กวัยเตาะแตะ เด็ก วัยรุ่น ผู้ใหญ่ | ข้อมูลความเที่ยงตรงสูงในทุกวัยและกระบวนทัศน์การเรียนรู้ตามธรรมชาติ |
| Feys 2022, *Radiology* | เด็กที่เป็นโรคลมชักเฉพาะที่ 5 ราย | มีการปล่อยคลื่นโรคลมชักในทั้งห้าคน; แอมพลิจูดสูงกว่า MEG แบบความเย็นจัด 2.3 ถึง 4.6 เท่า; การระบุตำแหน่งคล้ายกัน |
| Schofield 2024, *Imaging Neurosci* | ผู้ใหญ่สุขภาพดี | ระบบพกพาใหม่เทียบเท่า OPM-MEG ที่ตั้งมั่น (สหสัมพันธ์เชิงเวลาสูงกว่า 0.7 รายบุคคล สูงกว่า 0.9 สำหรับกลุ่ม); ทำงานระหว่างการลุกจากนั่งเป็นยืนและพร้อมกับ EEG พร้อมกัน |

## กฎระเบียบ

ในสหรัฐฯ เครื่องแมกนีโตเอนเซฟาโลกราฟเป็นอุปกรณ์ Class II ภายใต้ 21 CFR 882.1400 (รหัสผลิตภัณฑ์ OLY) บันทึก 510(k) หกฉบับภายใต้ OLY มีตั้งแต่ปี 1986 ถึง 2020; ไม่มีฉบับใดระบุได้จากชื่ออุปกรณ์ว่าใช้ OPM เมื่อตรวจสอบหน้านี้ ซอฟต์แวร์ระบุตำแหน่งต้นกำเนิดสำหรับ EEG หรือ MEG มีรหัส Class II ของตนเอง (OLX)

## ภาพรวมอุตสาหกรรม

- งานก่อตั้งส่วนใหญ่มาจากกลุ่ม University of Nottingham (Boto, Hill, Brookes)
- ผู้ผลิต MEG ที่ตั้งมั่นปรากฏในบันทึก 510(k) ของ FDA แต่ผลิตภัณฑ์ OPM-MEG เชิงพาณิชย์และสถานะด้านกฎระเบียบไม่ได้ถูกตรวจสอบสำหรับหน้านี้

## ข้อถกเถียงและความเสี่ยง

- **กลุ่มตัวอย่างทางคลินิกเล็ก.** การเปรียบเทียบโรคลมชักมีเด็กห้าราย และการเคลื่อนศีรษะของผู้เข้าร่วมหนึ่งรายทำให้เกิดสิ่งแปลกปลอมจากการเคลื่อนไหว (Feys 2022)
- **ยังต้องมีการป้องกันสนาม.** "สวมใส่ได้" ไม่ได้หมายถึง "ที่ไหนก็ได้": ระบบยังขึ้นอยู่กับห้องที่มีการป้องกันและการควบคุมสนาม
- **ความครอบคลุมและจำนวนช่อง.** Feys 2022 ระบุจำนวนเซนเซอร์และความครอบคลุมหนังศีรษะที่จำกัด
- **การวางแผนการผ่าตัดยังอยู่ในขั้นจำลอง.** Mellor 2024 ศึกษา OPM สำหรับการวางแผนการผ่าตัดโรคลมชักโดยใช้ข้อมูลจำลอง ไม่ใช่ผู้ป่วย

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| OPM-MEG บันทึกกิจกรรมสมองระหว่างการเคลื่อนไหวตามธรรมชาติ | B | การศึกษาในห้องปฏิบัติการในมนุษย์ |
| OPM-MEG ใช้ได้ทุกช่วงวัย รวมถึงเด็กวัยเตาะแตะ | B | Hill 2019 |
| OPM-MEG ตรวจจับการปล่อยคลื่นโรคลมชักได้อย่างน้อยเท่ากับ MEG แบบความเย็นจัด | B (เล็ก) | Feys 2022 เด็กห้าราย |

ระดับหลักฐานเป็นไปตาม[มาตราหลักฐาน](/th/overview/evidence-and-safety/)ของวิกินี้

## คำถามที่ยังเปิดอยู่

- ระบบ OPM ทั้งศีรษะจะเทียบเท่า MEG แบบ SQUID สำหรับงานโรคลมชักทางคลินิกประจำในกลุ่มที่ใหญ่ขึ้นหรือไม่
- สามารถทำให้การป้องกันสนามเบาและถูกพอสำหรับโรงพยาบาลทั่วไปได้หรือไม่
- ควรจัดการการเคลื่อนไหวและการรบกวนในเด็กและผู้ป่วยที่อยู่นิ่งไม่ได้อย่างไร

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางปรับขนาด เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือสถานที่ซื้อผลิตภัณฑ์ อธิบายเทคนิคการวัดและไม่ให้คำแนะนำด้านการวินิจฉัย

## ดูเพิ่มเติม

- [เทคโนโลยีประสาทแบบไม่รุกล้ำ](/th/neurohacking/noninvasive/)
- [กระบวนทัศน์ EEG](/th/neurohacking/noninvasive/eeg-paradigms/)
- [fNIRS และ Kernel](/th/neurohacking/noninvasive/fnirs-kernel/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
