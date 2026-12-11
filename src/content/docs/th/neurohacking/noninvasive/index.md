---
title: "เทคโนโลยีประสาทแบบไม่รุกล้ำ"
titleZh: "非侵入式神经技术"
description: "ดัชนีสำหรับ EEG การถ่ายภาพด้วยแสง และชุดสวมศีรษะสำหรับผู้บริโภค ไม่ได้ระบุสมรรถนะของแต่ละรูปแบบในดัชนีนี้"
entityType: "navigation"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "unrated"
layer: "observe"
goals:
  - restore
  - enhance
maturity: "unknown"
lastReviewed: "2026-11-20"
status: "reviewed"
sources:
  - url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices"
    title: "FDA guidance: General Wellness: Policy for Low Risk Devices (January 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K222101"
    title: "FDA 510(k) K222101: Prism (GrayMatters Health), 21 CFR 882.5050 biofeedback device, product code HCC, decision 17 Mar 2023"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:OLY"
    title: "openFDA classification: Magnetoencephalograph (OLY), Class 2, 21 CFR 882.1400"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.kernel.com/products/flow-2"
    title: "Kernel: Flow 2 technical specifications (\"For research use only\")"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32176800/"
    title: "Ros T et al. (2020). Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist). Brain 143(6):1674-1685 doi:10.1093/brain/awaa009"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 0
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

ส่วนนี้จัดเก็บเทคโนโลยีบันทึกสัญญาณที่ไม่ต้องฝังอุปกรณ์ตามอนุกรมวิธานของวิกิ ขอบเขตทางกฎระเบียบระหว่างอุปกรณ์เพื่อสุขภาพทั่วไปกับอุปกรณ์การแพทย์ไม่ได้สรุปไว้ที่นี่

## หน้าที่ตั้งต้นไว้

- [รูปแบบการควบคุมด้วย EEG](/th/neurohacking/noninvasive/eeg-paradigms/)
- [อุปกรณ์ EEG สำหรับผู้บริโภค](/th/neurohacking/noninvasive/consumer-eeg/)
- [fNIRS และ Kernel](/th/neurohacking/noninvasive/fnirs-kernel/)

## ที่เกี่ยวข้อง

- [ส่วนต่อประสานแบบรุกล้ำ](/th/neurohacking/bci/)
- [การปรับสัญญาณประสาท](/th/neurohacking/neuromodulation/)

## หน้าในส่วนนี้

| หน้า | ครอบคลุมอะไร | จุดอ้างอิงทางกฎระเบียบของสหรัฐฯ |
| --- | --- | --- |
| [กระบวนทัศน์การควบคุมด้วย EEG](/th/neurohacking/noninvasive/eeg-paradigms/) | การจินตนาการการเคลื่อนไหว P300 และ SSVEP สำหรับส่วนต่อประสานสมองกับคอมพิวเตอร์ด้วย EEG | ขึ้นกับอุปกรณ์และข้ออ้างของอุปกรณ์; ดูที่หน้านั้น |
| [อุปกรณ์ EEG สำหรับผู้บริโภค](/th/neurohacking/noninvasive/consumer-eeg/) | ชุดสวมศีรษะที่ขายเพื่อสุขภาพทั่วไป การนอน และการวิจัย; คุณภาพสัญญาณและกฎระเบียบ | ขึ้นกับข้ออ้าง; แนวทางสุขภาพทั่วไปของ FDA (มกราคม 2026) |
| [fNIRS และ Kernel](/th/neurohacking/noninvasive/fnirs-kernel/) | การวัดระดับออกซิเจนในเลือดของเปลือกสมองด้วยแสง | Kernel Flow 2 ระบุว่า "For research use only" |
| [นิวโรฟีดแบ็ก](/th/neurohacking/noninvasive/neurofeedback/) | การฝึกกิจกรรมสมองโดยใช้การป้อนกลับแบบเรียลไทม์ | อุปกรณ์ไบโอฟีดแบ็กภายใต้ 21 CFR 882.5050; K222101 (Prism) ได้รับการรับรอง 17 มีนาคม 2023 |
| [OPM-MEG (แมกนีโตเอนเซฟาโลกราฟีแบบสวมใส่ได้)](/th/neurohacking/noninvasive/opm-meg/) | การวัดสนามแม่เหล็กสมองแบบสวมใส่ | เครื่องวัดสนามแม่เหล็กสมอง Class II, 21 CFR 882.1400 (รหัสผลิตภัณฑ์ OLY); ไม่พบ 510(k) เฉพาะสำหรับ OPM |

อุปกรณ์บันทึกสัญญาณที่ขายให้ผู้บริโภคเพื่อสุขภาพทั่วไปได้รับการปฏิบัติต่างจากอุปกรณ์การแพทย์เมื่อไม่มีข้ออ้างด้านการวินิจฉัยหรือการรักษา; ดูหน้าอุปกรณ์ EEG สำหรับผู้บริโภคเกี่ยวกับแนวทางสุขภาพทั่วไปของ FDA

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือแหล่งซื้อผลิตภัณฑ์
