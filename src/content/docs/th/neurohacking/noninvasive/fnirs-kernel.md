---
title: "fNIRS และ Kernel"
titleZh: "fNIRS 与 Kernel"
description: "fNIRS วัดการเปลี่ยนแปลงออกซิเจนในเลือดของเปลือกสมองด้วยแสง; ชุดสวมศีรษะ Flow แบบโดเมนเวลาของ Kernel สถานะใช้เพื่อการวิจัย และสิ่งที่ BCI แบบ fNIRS ทำได้"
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
  - url: "https://pubmed.ncbi.nlm.nih.gov/35043610/"
    title: "Ban HY et al. (2022). Kernel Flow: a high channel count scalable time-domain functional near-infrared spectroscopy system. J Biomed Opt 27(7):074710 doi:10.1117/1.JBO.27.7.074710"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25674060/"
    title: "Naseer N, Hong KS (2015). fNIRS-based brain-computer interfaces: a review. Front Hum Neurosci 9:3 doi:10.3389/fnhum.2015.00003"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27429995/"
    title: "Mihara M, Miyai I (2016). Review of functional near-infrared spectroscopy in neurorehabilitation. Neurophotonics 3(3):031414 doi:10.1117/1.NPh.3.3.031414"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164869/"
    title: "Vansteensel MJ, Jarosiewicz B (2020). Brain-computer interfaces for communication. Handb Clin Neurol 168:67-85 doi:10.1016/B978-0-444-63934-9.00007-X"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.kernel.com/products/flow-2"
    title: "Kernel: Flow 2 technical specifications (\"For research use only\")"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40796273/"
    title: "Chu M et al. (2025). Advances in Functional Near-Infrared Spectroscopy: Physical Principles and Expanding Applications in Neuroscience. J Biophotonics 18(11):e202500147 doi:10.1002/jbio.202500147"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33442557/"
    title: "Yücel MA et al. (2021). Best practices for fNIRS publications. Neurophotonics 8(1):012101 doi:10.1117/1.NPh.8.1.012101"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36578778/"
    title: "Kinder KT et al. (2022). Systematic review of fNIRS studies reveals inconsistent chromophore data reporting practices. Neurophotonics 9(4):040601 doi:10.1117/1.NPh.9.4.040601"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37229429/"
    title: "Kwasa J et al. (2023). Demographic reporting and phenotypic exclusion in fNIRS. Front Neurosci 17:1086208 doi:10.3389/fnins.2023.1086208"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40897802/"
    title: "Yücel MA et al. (2025). Quantifying the impact of hair and skin characteristics on fNIRS signal quality for enhanced inclusivity. Nat Hum Behav 9(12):2651-2668 doi:10.1038/s41562-025-02274-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34577313/"
    title: "Uchitel J et al. (2021). Wearable, Integrated EEG-fNIRS Technologies: A Review. Sensors 21(18):6106 doi:10.3390/s21186106"
    accessed: "2026-12-10"
    type: "primary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 4
regulatoryStatus: "หน้าข้อมูลจำเพาะของ Kernel Flow 2 ระบุว่า 'For research use only'; ไม่ได้ตรวจสอบหรือพบการรับรองของ FDA สำหรับอุปกรณ์ Kernel ในแหล่งข้อมูลที่ใช้"
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

สเปกโทรสโกปีอินฟราเรดใกล้เชิงหน้าที่ (functional near-infrared spectroscopy, fNIRS) ฉายแสงอินฟราเรดใกล้เข้าไปที่หนังศีรษะและวัดว่าแสงถูกดูดกลืนหรือกระเจิงไปมากเพียงใดขณะผ่านเนื้อเยื่อ เนื่องจากฮีโมโกลบินที่มีออกซิเจนและไม่มีออกซิเจนดูดกลืนแสงต่างกัน สัญญาณจึงติดตามการเปลี่ยนแปลงของระดับออกซิเจนในเลือดของเปลือกสมองชั้นนอก ซึ่งขึ้นและลงตามกิจกรรมสมองเฉพาะที่ Kernel สร้างระบบ fNIRS แบบโดเมนเวลาที่สวมใส่ได้ หน้านี้อธิบายวิธีการ ระบบ Kernel Flow และหลักฐาน ไม่ใช่คู่มือการซื้อและไม่ให้ราคา

## ภาพรวมโดยย่อ

| รายการ | สิ่งที่แหล่งข้อมูลระบุ |
| --- | --- |
| หลักการ | แสงอินฟราเรดใกล้วัดการเปลี่ยนแปลงของฮีโมโกลบินที่มีออกซิเจนและไม่มีออกซิเจนในเปลือกสมอง |
| fNIRS แบบโดเมนเวลา | ส่งพัลส์แสงสั้น ๆ และวัดเวลาที่โฟตอนมาถึง; ถือเป็นมาตรฐานทองคำในอุปกรณ์ถ่ายภาพสมองด้วยแสงแบบไม่รุกล้ำ แต่ตามธรรมเนียมมีราคาแพงและเทอะทะ (Ban 2022) |
| Kernel Flow | ระบบ fNIRS แบบโดเมนเวลาขนาดเล็กและเป็นโมดูลที่ครอบคลุมหนาแน่น; สมรรถนะคล้ายระบบตั้งโต๊ะในการทดสอบกับหุ่นจำลอง (Ban 2022, ผู้เขียนจากบริษัท) |
| สถานะทางกฎระเบียบ | หน้าข้อมูลจำเพาะของ Kernel Flow 2 ระบุว่า "For research use only" |
| ระดับหลักฐาน | C (บทความอธิบายลักษณะอุปกรณ์และบททบทวน) |

## ต่างจาก EEG อย่างไร

EEG วัดกิจกรรมไฟฟ้าโดยตรงและมีจังหวะเวลาในระดับมิลลิวินาที fNIRS วัดการตอบสนองของการไหลเวียนเลือดที่ช้ากว่าซึ่งตามหลังกิจกรรมของเซลล์ประสาท โดยมีความหน่วงหลายวินาที fNIRS ไวต่อสัญญาณรบกวนทางไฟฟ้าน้อยกว่าและใช้ในบริเวณที่ไม่มีผมได้ เช่น หน้าผาก (Naseer 2015) ข้อแลกเปลี่ยนคือความเร็วและความลึก: แสงไปถึงเฉพาะเปลือกสมองชั้นนอก

## Kernel Flow

บทความปี 2022 โดยผู้เขียนจาก Kernel อธิบาย Flow ว่าเป็นระบบ fNIRS แบบโดเมนเวลาที่ออกแบบให้คงสมรรถนะระดับวิจัยไว้ ขณะที่รวมส่วนประกอบเข้าเป็นอุปกรณ์โมดูลขนาดเล็ก โดยมีโมดูลที่ประกอบกันเพื่อครอบคลุมหนาแน่นทั่วศีรษะ รายงานสมรรถนะคล้ายระบบตั้งโต๊ะตามโปรโตคอลหุ่นจำลองมาตรฐานและผลด้านประสาทวิทยาศาสตร์ในมนุษย์ หน้าข้อมูลจำเพาะของ Flow 2 ปัจจุบันของ Kernel อธิบายระบบรุ่นที่สองที่มีโมดูลแสง 40 ชุดและ EEG บนชุดสวมศีรษะเดียวกัน และระบุว่า "For research use only"

## การใช้ที่ศึกษา

| ด้าน | บททบทวนระบุอะไร |
| --- | --- |
| ส่วนต่อประสานสมองกับคอมพิวเตอร์ | BCI แบบ fNIRS ใช้เปลือกสมองสั่งการ (การจินตนาการการเคลื่อนไหว) และเปลือกสมองส่วนหน้า (งานทางจิต) เป็นหลัก; การกรองแบบผ่านแถบความถี่เป็นวิธีทั่วไปในการกำจัดสัญญาณรบกวนทางสรีรวิทยา (Naseer 2015) |
| การฟื้นฟูระบบประสาท | NIRS ติดตามกลไกการฟื้นตัวและใช้ในแนวทาง BCI และการป้อนกลับทางประสาทได้ (Mihara 2016) |
| การสื่อสารสำหรับกลุ่มอาการล็อกอิน | fNIRS เป็นหนึ่งในแหล่งสัญญาณแบบไม่รุกล้ำหลายแหล่งที่ได้รับการทบทวนสำหรับ BCI เพื่อการสื่อสาร (Vansteensel 2020) |
| หลักการและการประยุกต์ | บททบทวนปี 2025 (Chu) อธิบาย fNIRS แบบคลื่นต่อเนื่อง โดเมนความถี่ โดเมนเวลา และการถ่ายภาพด้วยแสงแบบกระจาย และการประยุกต์ในจิตเวชศาสตร์ ประสาทวิทยา การศึกษา และการถ่ายภาพหลายรูปแบบ |

## ข้อถกเถียงและความเสี่ยง

- **หลักฐานที่เขียนโดยบริษัท** บทความหลักเกี่ยวกับ Kernel Flow เขียนโดยผู้เขียนจากบริษัท
- **การวัดทางอ้อม** fNIRS อนุมานกิจกรรมสมองจากการเปลี่ยนแปลงออกซิเจนในเลือด ซึ่งช้าและได้รับผลจากสรีรวิทยาของหนังศีรษะและทั่วร่างกาย
- **การติดป้ายใช้เพื่อการวิจัย** ป้าย "research use only" หมายความว่าอุปกรณ์ไม่ได้วางตลาดเพื่อการวินิจฉัยหรือการรักษา
- **ข้อจำกัดด้านความลึก** เข้าถึงได้เฉพาะเปลือกสมองชั้นนอก
- **ความครอบคลุมทุกกลุ่มคน** ลักษณะของเส้นผมและผิวหนังมีผลต่อปริมาณแสงอินฟราเรดใกล้ที่ไปถึงสมอง บททบทวนปี 2023 พบว่าบทความ fNIRS แทบไม่รายงานรายละเอียดด้านประชากรและลักษณะปรากฏ และแสดงความกังวลเกี่ยวกับการกีดกันผู้ที่มีผิวคล้ำหรือผมยาวและหยิกกว่า (Kwasa 2023) การศึกษาปี 2025 ในบุคคล 115 รายวัดผลของสมบัติเส้นผมและการสร้างเม็ดสีผิวต่อคุณภาพสัญญาณ และเสนอข้อแนะนำด้านเมทาดาทาและการจัดการเส้นผม (Yücel 2025)
- **การรายงานที่ไม่สม่ำเสมอ** การทบทวนอย่างเป็นระบบของบทความ fNIRS 660 ฉบับพบแนวปฏิบัติการรายงานการวัดฮีโมโกลบินที่แตกต่างกันห้าแบบ โดยการรายงานเฉพาะฮีโมโกลบินที่มีออกซิเจนพบบ่อยที่สุด และเรียกร้องให้มีแนวปฏิบัติมาตรฐาน (Kinder 2022) สมาคม Society for Functional Near-Infrared Spectroscopy เผยแพร่แนวทางปฏิบัติที่ดีที่สุดและรายการตรวจสอบสำหรับการรายงานวิธีการ fNIRS (Yücel 2021)

## คำถามที่ยังเปิดอยู่

- fNIRS แบบโดเมนเวลาที่สวมใส่ได้ให้การวัดที่เชื่อถือได้นอกห้องปฏิบัติการได้หรือไม่?
- fNIRS เปรียบเทียบกับ EEG อย่างไรสำหรับการควบคุม BCI ในการใช้ประจำวัน?
- ชุดข้อมูลเปิดขนาดใหญ่จากอุปกรณ์เหล่านี้จะสนับสนุนแบบจำลองสภาวะสมองที่ใช้ได้ทั่วไปหรือไม่?
- ทำให้ฮาร์ดแวร์และการวิเคราะห์ทำงานได้ดีเท่ากันในเส้นผมทุกประเภทและสีผิวทุกโทนได้หรือไม่?
- ระบบสวมใส่ EEG-fNIRS หลายรูปแบบ (Uchitel 2021) จะปรับปรุงสมรรถนะ BCI เหนือการใช้สัญญาณใดสัญญาณหนึ่งเพียงอย่างเดียวหรือไม่?

## ไม่ได้ตรวจสอบสำหรับหน้านี้

การศึกษาตรวจสอบทางคลินิกของระบบ Kernel สถานะทางกฎระเบียบนอกสหรัฐฯ และการเปรียบเทียบแบบตัวต่อตัวกับวิธีการถ่ายภาพอื่น

## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [อุปกรณ์ EEG สำหรับผู้บริโภค](/th/neurohacking/noninvasive/consumer-eeg/)
- [OPM-MEG (แมกนีโตเอนเซฟาโลกราฟีแบบสวมใส่ได้)](/th/neurohacking/noninvasive/opm-meg/)
- [เทคโนโลยีประสาทแบบไม่รุกล้ำ](/th/neurohacking/noninvasive/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
