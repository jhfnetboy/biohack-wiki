---
title: "กระบวนทัศน์การควบคุมด้วย EEG"
titleZh: "脑电控制范式"
description: "กระบวนทัศน์ BCI ด้วย EEG: การจินตนาการการเคลื่อนไหว P300 และศักย์ไฟฟ้าสมองที่ถูกกระตุ้นด้วยการมองเห็นแบบคงที่ ประวัติตั้งแต่ปี 1973 ข้อจำกัดการถ่ายโอนข้อมูล และปัญหาผู้ใช้ที่ควบคุม BCI ไม่ได้"
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "C"
layer: "observe"
goals:
  - restore
  - enhance
maturity: "research"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/4583653/"
    title: "Vidal JJ (1973). Toward direct brain-computer communication. Annu Rev Biophys Bioeng 2:157-80 doi:10.1146/annurev.bb.02.060173.001105"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/2461285/"
    title: "Farwell LA et al. (1988). Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. Electroencephalogr Clin Neurophysiol 70(6):510-23 doi:10.1016/0013-4694(88)90149-6"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/12048038/"
    title: "Wolpaw JR et al. (2002). Brain-computer interfaces for communication and control. Clin Neurophysiol 113(6):767-91 doi:10.1016/s1388-2457(02)00057-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22811657/"
    title: "Tangermann M et al. (2012). Review of the BCI Competition IV. Front Neurosci 6:55 doi:10.3389/fnins.2012.00055"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25668430/"
    title: "Ahn M, Jun SC (2015). Performance variation in motor imagery brain-computer interface: a brief review. J Neurosci Methods 243:103-110 doi:10.1016/j.jneumeth.2015.01.033"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29601538/"
    title: "Rezeika A et al. (2018). Brain-Computer Interface Spellers: A Review. Brain Sci 8(4):57 doi:10.3390/brainsci8040057"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33916189/"
    title: "Li M et al. (2021). Brain-Computer Interface Speller Based on Steady-State Visual Evoked Potential: A Review Focusing on the Stimulus Paradigm and Performance. Brain Sci 11(4):450 doi:10.3390/brainsci11040450"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37680264/"
    title: "Maslova O et al. (2023). Non-invasive EEG-based BCI spellers from the beginning to today: a mini-review. Front Hum Neurosci 17:1216648 doi:10.3389/fnhum.2023.1216648"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40903968/"
    title: "Yu H et al. (2026). Technical system of electroencephalography-based brain-computer interface: Advances, applications, and challenges. Neural Regen Res 21(9):3885-3907 doi:10.4103/NRR.NRR-D-25-00217"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164869/"
    title: "Vansteensel MJ, Jarosiewicz B (2020). Brain-computer interfaces for communication. Handb Clin Neurol 168:67-85 doi:10.1016/B978-0-444-63934-9.00007-X"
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

ส่วนต่อประสานสมองกับคอมพิวเตอร์ (brain-computer interface, BCI) ด้วย EEG แปลงรูปแบบในกิจกรรมสมองที่บันทึกจากหนังศีรษะเป็นคำสั่งโดยไม่ใช้กล้ามเนื้อ มีกระบวนทัศน์หลักสามแบบ ได้แก่ การจินตนาการการเคลื่อนไหว การตอบสนอง P300 และศักย์ไฟฟ้าสมองที่ถูกกระตุ้นด้วยการมองเห็นแบบคงที่ (steady-state visual evoked potentials, SSVEP) หน้านี้อธิบายว่าแต่ละแบบคืออะไร สาขานี้พัฒนามาอย่างไร และเหตุใดสมรรถนะจึงแตกต่างกันมากระหว่างบุคคล ไม่ให้การจัดวางอิเล็กโทรดหรือโปรโตคอลการฝึก และไม่ใช่คำแนะนำทางการแพทย์

## ภาพรวมโดยย่อ

| รายการ | สิ่งที่แหล่งข้อมูลระบุ |
| --- | --- |
| การจินตนาการการเคลื่อนไหว | ผู้ใช้จินตนาการว่าขยับแขนขา; การเปลี่ยนแปลงของจังหวะประสาทสั่งการและรับความรู้สึกถูกถอดรหัส |
| P300 | การตอบสนองเชิงบวกของสมองประมาณ 300 มิลลิวินาทีหลังสิ่งเร้าที่เกิดขึ้นน้อยและได้รับความสนใจ; ใช้ในเครื่องสะกดคำตั้งแต่ปี 1988 |
| SSVEP | การตอบสนองของสมองที่ความถี่ของสิ่งเร้าทางสายตาที่กะพริบ; ใช้สำหรับเครื่องสะกดคำความเร็วสูง |
| ความเร็ว | บททบทวนปี 2002 ให้อัตราการถ่ายโอนข้อมูลสูงสุด 10 ถึง 25 บิตต่อนาทีสำหรับ BCI ในขณะนั้น |
| ระดับหลักฐาน | C (การศึกษาในห้องปฏิบัติการ; การนำไปใช้ทางคลินิกจำกัด) |

## ประวัติ

- **1973** Vidal ตีพิมพ์ "Toward direct brain-computer communication" ซึ่งเป็นข้อเสนอระยะแรกสำหรับการใช้สัญญาณสมองเพื่อสื่อสารกับคอมพิวเตอร์
- **1988** Farwell และ Donchin อธิบายเครื่องสะกดคำที่ใช้ P300: แถวและคอลัมน์ของตารางตัวอักษรกะพริบ และแสงกะพริบที่มีตัวอักษรที่เลือกจะกระตุ้น P300 อาสาสมัครปกติสื่อสารได้ประมาณ 2.3 ตัวอักษรต่อนาที
- **2002** Wolpaw และคณะทบทวน BCI ที่ใช้ศักย์ไฟฟ้าเปลือกสมองแบบช้า P300 จังหวะมิวและเบตา และอิเล็กโทรดแบบฝัง และระบุว่าผู้ใช้และระบบต้องปรับตัวเข้าหากัน
- **2012** BCI Competition IV จัดให้มีชุดข้อมูลเปิดสำหรับงานต่าง ๆ เช่น การจินตนาการการเคลื่อนไหวและการเคลื่อนไหวนิ้วที่บันทึกด้วย ECoG

## กระบวนทัศน์ทั้งสาม

| กระบวนทัศน์ | สัญญาณ | จุดแข็ง | ข้อจำกัด |
| --- | --- | --- | --- |
| การจินตนาการการเคลื่อนไหว | การเปลี่ยนแปลงของจังหวะประสาทสั่งการและรับความรู้สึกเมื่อจินตนาการการเคลื่อนไหว | ไม่ต้องใช้สิ่งเร้าภายนอก | ต้องฝึกผู้ใช้หลายสัปดาห์; ความแปรปรวนระหว่างผู้ใช้มาก (Yu 2026; Ahn 2015) |
| P300 | การตอบสนองต่อสิ่งเร้าที่เกิดน้อยและได้รับความสนใจในตารางที่กะพริบ | ฝึกน้อย | สิ่งเร้าที่กะพริบอาจทำให้ล้าทางสายตาและการรู้คิด (Yu 2026) |
| SSVEP | การตอบสนองที่ความถี่การกะพริบของเป้าหมายที่จ้องมอง | อัตราการถ่ายโอนข้อมูลและอัตราส่วนสัญญาณต่อสัญญาณรบกวนสูง | ต้องควบคุมการจ้องมองและใช้สิ่งเร้าที่กะพริบ; ล้าทางสายตา (Li 2021) |

บททบทวนเครื่องสะกดคำด้วย BCI จัดกลุ่มระบบตามกระบวนทัศน์เหล่านี้ และระบุว่าเครื่องสะกดคำแบบผสมผสานรวมกระบวนทัศน์เข้าด้วยกันเพื่อปรับปรุงความแม่นยำและลดเวลาการฝึก (Rezeika 2018; Maslova 2023) และยังเตือนว่าการเปรียบเทียบเครื่องสะกดคำทำได้ยากเพราะแต่ละระบบมีตัวแปรและเงื่อนไขของตนเอง (Rezeika 2018)

## ข้อถกเถียงและความเสี่ยง

- **"BCI illiteracy"** ผู้ใช้บางรายไม่สามารถควบคุม BCI แบบจินตนาการการเคลื่อนไหวได้อย่างน่าเชื่อถือ บททบทวนหนึ่งระบุว่าสมรรถนะต่ำเกิดจากเครือข่ายสมองสำหรับการจินตนาการการเคลื่อนไหวที่พัฒนาน้อยกว่า และระบุว่าสภาวะทางจิตใจและสรีรวิทยามีผลต่อสมรรถนะภายในบุคคลเดียวกัน (Ahn 2015)
- **ห้องปฏิบัติการเทียบกับบ้าน** ผลส่วนใหญ่มาจากสภาพห้องปฏิบัติการที่ควบคุม; คุณภาพสัญญาณที่เสถียรตลอดระยะเวลานานยังคงเป็นความท้าทาย (Yu 2026)
- **ความล้า** สิ่งเร้าที่กะพริบและวูบวาบทำให้ล้าทางสายตาและการรู้คิด
- **การนำไปใช้ทางคลินิก** บททบทวน BCI เพื่อการสื่อสารเน้นช่องว่างระหว่างการวิจัยกับระบบที่ใช้งานได้สำหรับผู้ที่เป็นกลุ่มอาการล็อกอิน (locked-in syndrome) (Vansteensel 2020)

## คำถามที่ยังเปิดอยู่

- ลดสัดส่วนผู้ใช้ที่ควบคุม BCI ไม่ได้โดยการปรับกระบวนทัศน์ได้หรือไม่?
- จะทำให้การปรับเทียบสั้นลงหรือตัดออกข้ามเซสชันและผู้ใช้ได้อย่างไร?
- กระบวนทัศน์ใดเหมาะกับผู้ใช้คนใดในชีวิตประจำวัน?

## ไม่ได้ตรวจสอบสำหรับหน้านี้

ผลิตภัณฑ์ EEG-BCI เชิงพาณิชย์ในปัจจุบัน ตัวเลขความแม่นยำของระบบเฉพาะ และสถานะทางกฎระเบียบ

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [อุปกรณ์ EEG สำหรับผู้บริโภค](/th/neurohacking/noninvasive/consumer-eeg/)
- [เทคโนโลยีประสาทแบบไม่รุกล้ำ](/th/neurohacking/noninvasive/)
- [ส่วนต่อประสานสมองกับคอมพิวเตอร์](/th/neurohacking/bci/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
