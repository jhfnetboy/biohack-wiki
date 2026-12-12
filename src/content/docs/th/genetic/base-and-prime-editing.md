---
title: "การแก้ไขเบสและการแก้ไขแบบพรายม์"
titleZh: "碱基编辑与先导编辑"
description: "ตัวแก้ไขเบสและตัวแก้ไขแบบพรายม์เขียน DNA ใหม่โดยไม่พึ่งการตัดสองสายอย่างไร งานก่อตั้งแสดงอะไร และโครงการทางคลินิกอยู่ตรงไหน ณ ปลายปี 2026"
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "base editing"
  - "prime editing"
  - "ABE"
  - "CBE"
  - "pegRNA"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "ไม่พบผลิตภัณฑ์แก้ไขเบสหรือแบบพรายม์ที่ FDA อนุมัติ ณ 10 ธ.ค. 2026 การใช้ในมนุษย์ต้องผ่านการทดลองที่อยู่ภายใต้ IND Prime Medicine PM359 รายงานข้อมูลทางคลินิกระยะแรกใน CGD"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/27096365/"
    title: "Komor AC et al. (2016). Programmable editing of a target base… Nature 533(7603):420-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29160308/"
    title: "Gaudelli NM et al. (2017). Programmable base editing of A•T to G•C… Nature 551(7681):464-471"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31634902/"
    title: "Anzalone AV et al. (2019). Search-and-replace genome editing without double-strand breaks or donor DNA. Nature 576(7785):149-157"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41358590/"
    title: "Gori JL et al. (2026). Prime Editing for p47phox-Deficient Chronic Granulomatous Disease. N Engl J Med 394(12):1195-1203"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40373211/"
    title: "Musunuru K et al. (2025). Patient-Specific In Vivo Gene Editing to Treat a Rare Genetic Disease. N Engl J Med 392(22):2235-2243"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://finance.yahoo.com/news/lilly-acquire-verve-therapeutics-advance-104500731.html"
    title: "Eli Lilly / Verve (17 Jun 2025). Lilly to acquire Verve Therapeutics (company PR via Yahoo Finance); ~$1.0B plus CVR"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=base%20editing&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for base editing (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=prime%20editing&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for prime editing (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29813047/"
    title: "Koblan LW et al. (2018). Improving cytidine and adenine base editors… Nat Biotechnol 36(9):843-846"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 11
---

:::note[แปลจากภาษาอังกฤษ]
หน้านี้แปลจากฉบับภาษาอังกฤษ หากมีข้อความที่ต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก
:::

ตัวแก้ไขเบส (base editor) และตัวแก้ไขแบบพรายม์ (prime editor) เป็นเครื่องมือที่พัฒนาจาก CRISPR ซึ่งเปลี่ยน DNA โดยไม่ต้องตัดสองสายและไม่ต้องใช้แม่แบบผู้ให้ตามแบบ Cas9 ดั้งเดิม ขยายสิ่งที่แก้ไขได้ในหลักการ และกำลังเข้าสู่การทดลองในมนุษย์ระยะแรก หน้านี้สรุปงานก่อตั้ง ภาพรวมทางคลินิก และข้อจำกัด ไม่ใช่โปรโตคอล

## ภาพรวมโดยย่อ

| คำถาม | คำตอบสั้น | หลักฐาน |
| --- | --- | --- |
| ตัวแก้ไขเบสไซโทซีนตัวแรกทำอะไร | เปลี่ยน C→T (G→A) ในช่วงแคบโดยไม่ตัด DNA สองสาย โดยเชื่อมกับ Cas9 ที่บกพร่อง | Komor 2016 |
| ตัวแก้ไขเบสอะดีนีนเพิ่มอะไร | การเชื่อมดีอะมิเนสที่ผ่านการวิวัฒนาการเปลี่ยน A•T เป็น G•C ที่ประสิทธิภาพ ~50% ในเซลล์มนุษย์ โดยมีความบริสุทธิ์ของผลิตภัณฑ์สูงในการทดสอบของบทความ | Gaudelli 2017 |
| การแก้ไขแบบพรายม์คืออะไร | Cas9 ที่บกพร่องเชิงเร่งปฏิกิริยาเชื่อมกับรีเวิร์สทรานสคริปเทส โปรแกรมด้วย pegRNA ที่เข้ารหัสการแก้ไข | Anzalone 2019 |
| สัญญาณทางคลินิกของการแก้ไขแบบพรายม์ | Gori et al. (2026) รายงาน PM359 ในผู้ป่วย p47-CGD สองราย โดยมีกิจกรรม NADPH ออกซิเดสภายใน 1 เดือน | *NEJM* |
| การทดลองที่ลงทะเบียน (10 ธ.ค. 2026) | ClinicalTrials.gov: 195 "base editing", 6 "prime editing" | ยอดรวมจาก API |

## คืออะไร

**ตัวแก้ไขเบสไซโทซีน (CBE)** Komor et al. (2016) เชื่อมไซติดีนดีอะมิเนสกับ CRISPR/Cas9 ตัวแปรที่ไม่ตัด DNA สองสาย เปลี่ยนไซติดีนเป็นยูริดีน และทำให้ C•G เป็น T•A ภายในช่วงประมาณห้านิวคลีโอไทด์

**ตัวแก้ไขเบสอะดีนีน (ABE)** Gaudelli et al. (2017) วิวัฒนาการ tRNA อะดีโนซีนดีอะมิเนสให้ทำงานบน DNA เมื่อเชื่อมกับ Cas9 ที่บกพร่อง เปลี่ยน A•T เป็น G•C (~50% ในเซลล์มนุษย์; ความบริสุทธิ์ของผลิตภัณฑ์โดยทั่วไป ≥99.9% และอินเดลโดยทั่วไป ≤0.1% ในรายงานนั้น)

**ตัวแก้ไขแบบพรายม์** Anzalone et al. (2019) รวม Cas9 แบบนิกเคสกับรีเวิร์สทรานสคริปเทสที่ผ่านการดัดแปลงและไกด์อาร์เอ็นเอสำหรับการแก้ไขแบบพรายม์ (pegRNA) ทำการแก้ไขมากกว่า 175 ครั้งในเซลล์มนุษย์ (การแทรก การลบ การกลายพันธุ์จุดทั้ง 12 ชนิด) โดยไม่มีการตัด DNA สองสายหรือ DNA ผู้ให้ และเขียนว่าการแก้ไขแบบพรายม์ในหลักการแก้ไขได้ถึง **89%** ของตัวแปรก่อโรคที่รู้จักในมนุษย์ ประสิทธิภาพแตกต่างตามชนิดเซลล์; เซลล์ประสาทปฐมภูมิอยู่ในระบบที่ทดสอบ

## หลักฐานในมนุษย์ (คัดเลือก)

- **การแก้ไขแบบพรายม์ CGD** Gori et al. (*NEJM*, 2026) อธิบายเซลล์ CD34+ ของผู้ป่วยเองที่แก้ไขด้วย PM359 สำหรับอัลลีล *NCF1* delGT ที่พบบ่อย ผู้เข้าร่วมสองรายได้รับเซลล์หลังการเตรียมร่างกายด้วย busulfan; นิวโทรฟิลและเกล็ดเลือดตั้งหลักได้เร็ว; เหตุการณ์ไม่พึงประสงค์สอดคล้องกับการเตรียมร่างกาย; กิจกรรม NADPH ออกซิเดสปรากฏภายใน 1 เดือนและคงอยู่ถึงการติดตามล่าสุด (6 และ 4 เดือน) NCT06559176
- **การแก้ไขเบสในร่างกาย ทารกแรกเกิด** Musunuru et al. (*NEJM*, 2025) รายงานการบำบัดแก้ไขเบสด้วย LNP ที่ปรับแต่งเฉพาะสำหรับภาวะขาด CPS1 รุนแรง ให้สองครั้งเมื่ออายุราว 7–8 เดือน เพิ่มโปรตีนในอาหาร ลดขนาดตัวจับไนโตรเจนลงครึ่งหนึ่ง และไม่มีเหตุการณ์ไม่พึงประสงค์ร้ายแรงในช่วงสั้นที่รายงาน — ต้องการการติดตามผลที่ยาวขึ้น
- **อุตสาหกรรมเดิมพันกับการแก้ไขเบสเพื่อ CVD** EX-99.1 ของ Lilly เมื่อ 17 มิ.ย. 2025 ประกาศการซื้อ Verve ซึ่งยาหลัก VERVE-102 เป็นยาแก้ไขยีน PCSK9 ในร่างกายใน Phase 1b พร้อม FDA Fast Track; เงินล่วงหน้าราว **1.0 พันล้านดอลลาร์** บวก CVR สูงสุดราว **1.3 พันล้านดอลลาร์** เป็นมูลค่าตอบแทนที่เป็นไปได้ทั้งหมด

## ตารางการทดลอง / โครงการสำคัญ

| โครงการ | ชนิดตัวแก้ไข | ภาพรวม | แหล่งที่มา |
| --- | --- | --- | --- |
| CBE / ABE / พรายม์ ก่อตั้ง | วิธีการ | Komor 2016; Gaudelli 2017; Anzalone 2019 | บทความ *Nature* |
| การปรับการแสดงออก BE4 / ABE ให้เหมาะสม | วิธีการ | NLS, โคดอน, การสร้างบรรพบุรุษใหม่ ปรับปรุงตัวแก้ไข | Koblan 2018 |
| PM359 p47-CGD | พรายม์ นอกร่างกาย HSC | n=2; กิจกรรมออกซิเดสภายใน 1 เดือน (Gori 2026) | *NEJM* |
| CPS1 ในทารกแรกเกิด | ตัวแก้ไขเบสในร่างกาย | n-of-1; ประโยชน์ด้านเมแทบอลิกช่วงสั้น (Musunuru 2025) | *NEJM* |
| VERVE-102 PCSK9 | ตัวแก้ไขเบสในร่างกาย | Phase 1b; ข่าวประชาสัมพันธ์การซื้อกิจการโดย Lilly 17 มิ.ย. 2025 | ข่าวประชาสัมพันธ์บริษัท |
| ปริมาณทะเบียน | — | 195 "base editing"; 6 "prime editing" (10 ธ.ค. 2026) | CT.gov API |

## กฎระเบียบ

การแก้ไขในมนุษย์ยังเป็นยีนบำบัดภายใต้ FDA CBER ไม่พบผลิตภัณฑ์แก้ไขเบสหรือแบบพรายม์ที่วางตลาดในประกาศการอนุมัติยีนบำบัดของ FDA ที่ทบทวนสำหรับหน้านี้ ณ 10 ธ.ค. 2026 ชุดทำเองสำหรับให้ตนเองยังผิดกฎหมายที่จะขาย

## ข้อถกเถียงและความเสี่ยง

- **การแก้ไขข้างเคียง (bystander)** ภายในช่วงของตัวแก้ไขเบสและ **ความไม่มีประสิทธิภาพที่ขึ้นกับ pegRNA** จำกัดการออกแบบทางคลินิก
- **การนำส่ง** (LNP, AAV, HSC นอกร่างกาย) กำหนดความเสี่ยงมากพอ ๆ กับเคมีของตัวแก้ไข — ดู [การแก้ไขในร่างกาย](/th/genetic/in-vivo-editing/) และ [ยีนบำบัดด้วย AAV](/th/genetic/aav-gene-therapy/)
- ชุดข้อมูลทางคลินิกระยะแรกมีขนาดเล็กมาก; ความคงทนและโปรไฟล์นอกเป้าหมายต้องการการติดตามที่ยาวขึ้น

## สรุปหลักฐาน

| ข้อกล่าวอ้าง | ระดับ | พื้นฐาน |
| --- | --- | --- |
| CBE และ ABE ติดตั้งการกลายพันธุ์แบบทรานซิชันโดยไม่ตัด DNA สองสายในเซลล์มนุษย์ได้ | A (เซลล์) | Komor 2016; Gaudelli 2017 |
| การแก้ไขแบบพรายม์ติดตั้งการแก้ไขหลากหลายโดยไม่ใช้ DNA ผู้ให้ในเซลล์มนุษย์ได้ | A (เซลล์) | Anzalone 2019 |
| HSC ของผู้ป่วยเองที่แก้ไขแบบพรายม์ฟื้นกิจกรรมออกซิเดสใน p47-CGD ได้ | A (n=2 ระยะแรก) | Gori 2026 |
| การแก้ไขเบสในร่างกายปรับแต่งสำหรับภาวะฉุกเฉินเมแทบอลิกของทารกแรกเกิดได้ | E→A ระยะแรก | กรณี Musunuru 2025 |


## จุดยึดทางคลินิกระยะแรก (มนุษย์)

| โครงการ | รูปแบบการรักษา | ภาพรวม | แหล่งที่มา |
| --- | --- | --- | --- |
| BEAM-101 / BEACON | แก้ไขเบส HSPC (SCD) | ระเบียนทะเบียนระยะ 1/2 สถานะ ACTIVE_NOT_RECRUITING คาดว่ารับอาสาสมัคร 15 คน (NCT05456880 ตรวจสอบเมื่อ 12 ธ.ค. 2026); หน้านี้ไม่ได้อ้างอิงรายงานประสิทธิภาพที่ผ่านการทบทวนโดยผู้ทรงคุณวุฒิ | CT.gov; [Beam](/th/companies/beam-therapeutics/) |
| EDIT-101 / BRILLIANCE | CRISPR ในร่างกาย (CEP290) | ให้ยา 14 ราย; 9/14 (64%) การมองเห็นดีขึ้นอย่างมีความหมาย; ไม่มี DLT | Pierce 2024; [Editas](/th/companies/editas-medicine/) |
| PM359 | แก้ไขแบบพรายม์ HSPC (p47-CGD) | n=2; NADPH ออกซิเดสภายใน 1 เดือน; NCT06559176 | Gori 2026; [Prime](/th/companies/prime-medicine/) |

เหล่านี้ใช้แทนกันกับผลิตภัณฑ์ CRISPR นิวคลีเอส เช่น [Casgevy](/th/genetic/casgevy/) ไม่ได้

## คำถามที่ยังเปิดอยู่

- ผลของ BEAM-101 และ PM359 จะแสดงประโยชน์ทางคลินิกที่คงทนโดยไม่มีพิษจากการทำลายไขกระดูกเป็นหลักหรือไม่
- แพ็กเกจ IND ควรเปรียบเทียบการจับนอกเป้าหมายที่ไม่ขึ้นกับไกด์ของดีอะมิเนสเทียบกับ Cas นิกเคสอย่างไร
- การแก้ไขแบบพรายม์ขยายการผลิตคุณภาพ pegRNA ให้เทียบเท่าผลิตภัณฑ์ HSPC CRISPR นิวคลีเอสได้หรือไม่
- เมื่อใดที่ตัวแก้ไขเบส/พรายม์ควรเข้าแทนที่การแทนที่ยีนด้วย AAV สำหรับโรคยีนเดี่ยวเดียวกัน


## ข้อจำกัด

หน้านี้ไม่ให้ขนาดยา ตารางการปรับขนาดยา เทคนิคการฉีดหรือการฝัง ขั้นตอนการเตรียม ลำดับไกด์หรือ pegRNA หรือแหล่งซื้อผลิตภัณฑ์

## ดูเพิ่มเติม

- [Beam Therapeutics](/th/companies/beam-therapeutics/)
- [Prime Medicine](/th/companies/prime-medicine/)
- [CRISPR-Cas9](/th/genetic/crispr-cas9/)
- [การตัดต่อยีนในร่างกาย](/th/genetic/in-vivo-editing/)
- [Casgevy](/th/genetic/casgevy/)
- [ภาพรวมพันธุกรรม](/th/genetic/)
- [ข้อจำกัดความรับผิดทางการแพทย์](/th/disclaimer/)
