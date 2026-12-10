---
title: "เพิ่มหน้า"
titleZh: "如何添加页面"
description: "วิธีเพิ่มหน้า BioHack Wiki เลือกแม่แบบ กรอกสคีมา อ้างแหล่งข้อมูล และห้ามใส่โปรโตคอล"
entityType: "navigation"
domain: "cross-cutting"
domains:
  - "cross-cutting"
evidenceLevel: "unrated"
lastReviewed: "2026-11-20"
status: "reviewed"
sidebar:
  order: 2
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

## 1. คัดลอกแม่แบบ

แม่แบบอยู่ใน `templates/` ที่รากของคลัง หนึ่งไฟล์ต่อหนึ่งประเภทเอนทิตี: compound, device, company, trial, study, vendor, regulation, glossary, topic, guide และ comparison แม่แบบเหล่านี้ไม่ได้เผยแพร่

## 2. บันทึกหน้า

ไฟล์ภาษาอังกฤษอยู่ใน `src/content/docs/` ไฟล์ภาษาจีนตัวย่อที่คู่กันอยู่ใน `src/content/docs/zh-cn/` ที่เส้นทางเดียวกัน Starlight ใช้คู่นี้สำหรับ `hreflang` หากไม่มีไฟล์ภาษาจีน บิลด์จะล้มเหลวที่การตรวจลิงก์ภายใน (`errorOnFallbackPages`)

ใช้ slug ตัวพิมพ์เล็กคั่นด้วยขีดกลาง โฟลเดอร์วิธีคือ `quantified-self/`, `lifestyle/` (สัญญาณสิ่งแวดล้อม), `biochemical/`, `peptides/`, `genetic/`, `cellular/`, `microbiome/`, `neurohacking/` (แสดงเป็น Neurotech), `cyborg/` และ `bionic/` เป้าหมายอยู่ใน `goals/` `overview/`, `regulation/` และโฟลเดอร์ข้ามโดเมนอื่นคงเดิม

## 3. กรอก frontmatter

ฟิลด์ที่จำเป็น ได้แก่ `title`, `description` (40–200 ตัวอักษร), `entityType`, `lastReviewed` และ `status` (`draft`, `reviewed` หรือ `stub`) หน้าฉบับร่างตั้ง `noindex: true` หน้าที่ตรวจแล้วซึ่งไม่ใช่ `navigation` หรือ `policy` ต้องมีอย่างน้อยหนึ่งรายการใน `sources` โดยแต่ละรายการมี `url`, `title` และ `accessed`

`evidenceLevel` คงเป็น `unrated` จนกว่าหน้าจะอ้างแบบการศึกษาที่เจาะจง อย่าให้ระดับแก่ข้อกล่าวอ้างจากหน้าวิกิอื่น

## 4. เขียนเฉพาะที่เปิดอ่านแล้ว

อ้างหรือถอดความจากเอกสารที่เปิดอ่าน บันทึกวันที่เข้าถึง หากตรวจข้อเท็จจริงไม่ได้ ให้ตัดส่วนนั้นออก หรือกำกับหน้าเป็น `stub` และใส่ถ้อยคำ **Stub, needs sourcing**

อย่าเพิ่มขนาดยา การปรับขนาดยา ขั้นตอนการฉีดหรือการฝัง ขั้นตอนการเตรียม หรือที่ซื้อ หน้าผู้ขาย เมื่อมีขึ้น จะบันทึกเหตุการณ์ด้านกฎระเบียบและคุณภาพ ไม่ใช่ร้านค้า

## 5. สัญญาอนุญาต

ข้อความวิกิที่คุณเพิ่มใช้ CC BY-SA 4.0 (`LICENSE-CONTENT`) โค้ดใช้ MIT (`LICENSE`) คลังเป็นสาธารณะ: https://github.com/jhfnetboy/biohack-wiki Starlight แสดง "แก้ไขหน้า" โดยใช้คลังนั้น

## 6. ตรวจสอบ

`node scripts/check-content.mjs` ตรวจกฎสคีมาข้างต้น `npm run build` เรียกตัวตรวจลิงก์ของ Starlight และล้มเหลวเมื่อลิงก์ภายในหรือจุดยึดหัวข้อเสีย
