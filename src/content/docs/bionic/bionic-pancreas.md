---
title: "Bionic pancreas and automated insulin delivery"
titleZh: "仿生胰腺与自动胰岛素输注"
description: "Closed-loop systems that dose insulin from glucose-sensor data: from bihormonal prototypes to the FDA-cleared iLet, with the key randomised trials."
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
regulatoryStatus: "US: hybrid closed-loop systems approved since 2016 (MiniMed 670G, PMA); dosing algorithms are Class II controllers under 21 CFR 862.1356; iLet cleared May 2023."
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
A "bionic pancreas" or automated insulin delivery (AID) system links a continuous glucose monitor (CGM), an insulin pump and a dosing algorithm, so the device rather than the person decides most insulin doses. For people with type 1 diabetes, whose own pancreas no longer makes insulin, it replaces part of a lost organ function with a wearable machine. This page describes the technology and trials. It gives no insulin doses or settings, and it is not a guide to managing diabetes.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What does it do? | Reads CGM data and adjusts insulin delivery automatically. | |
| Does it work? | Large RCTs show better glucose control than standard care. | A |
| Fully automatic? | Not yet: most systems need meal input; the iLet uses meal announcements without carbohydrate counting. | A |
| Approved? | Yes in the US: first hybrid closed loop approved 2016; iLet cleared 2023. | |
| Main risks | Severe hypoglycaemia and ketoacidosis remain possible; trial rates were low. | A |

## History

| Year | Milestone |
| --- | --- |
| 2010 | El-Khatib et al. tested a bihormonal (insulin plus glucagon) closed-loop system in 11 people with type 1 diabetes over 27-hour inpatient experiments. |
| 2014 | Russell et al. (*NEJM*): wearable bihormonal "bionic" pancreas versus pump therapy for 5 days in 20 adults and 32 adolescents, outside hospital. |
| 2016 | FDA approved the Medtronic MiniMed 670G hybrid closed-loop system (PMA P160017, 28 Sep 2016) for people aged 14 and over; Bergenstal et al. reported its pivotal safety study. |
| 2017 | El-Khatib et al. (*Lancet*): 11-day home-use crossover trial; the bionic pancreas was initialised with only the participant's body mass. |
| 2019 | Brown et al. (*NEJM*): 6-month RCT of closed-loop control. FDA granted De Novo DEN190034 (Tandem Control-IQ) on 13 Dec 2019, creating the "interoperable automated glycemic controller" type. |
| 2022 | Bionic Pancreas Research Group (*NEJM*): 13-week RCT of the insulin-only bionic pancreas in 326 people aged 6 to 79. |
| 2023 | FDA cleared Beta Bionics' iLet ACE Pump (K223846) and iLet Dosing Decision Software (K220916) on 19 May 2023. |

## How it works

The CGM reports glucose every few minutes. The algorithm uses those readings to change insulin delivery through the pump (Russell 2014). "Hybrid" systems automate background insulin but ask the user to enter meal carbohydrates. The bionic pancreas design aims further: it is initialised from body weight alone, makes all dose decisions, and uses only meal announcements (BPRG 2022). Bihormonal versions add glucagon to push glucose up as well as insulin to bring it down (El-Khatib 2010; 2017).

## Key trials

| Trial | Design and size | Main result |
| --- | --- | --- |
| Russell 2014, *NEJM* | Crossover, 5 days, 20 adults and 32 adolescents | Adults: mean CGM glucose 133 vs 159 mg/dL after day 1, with less time low (4.1% vs 7.3%). |
| El-Khatib 2017, *Lancet* | Home-use crossover, 11 days, 39 adults completed | Better glucose control than conventional or sensor-augmented pumps; more nausea; no serious adverse events. |
| Brown 2019, *NEJM* | RCT, 6 months, 168 people aged 14 to 71 | Time in range rose from 61% to 71% vs 59% in controls (difference 11 points). |
| BPRG 2022, *NEJM* | RCT, 13 weeks, 219 bionic pancreas vs 107 standard care | HbA1c fell from 7.9% to 7.3% vs unchanged 7.7%; time below 54 mg/dL non-inferior; no ketoacidosis. |
| Lynch 2022, *Diabetes Technol Ther* | Extension, standard-care arm switched to bionic pancreas, 90 people | HbA1c fell by 0.55 points and time in range rose 12 points; two severe hypoglycaemia events and one ketoacidosis event. |

## Regulation

- **United States.** The MiniMed 670G hybrid closed-loop system was approved through PMA in 2016. Since the 2019 De Novo, dosing algorithms that work with compatible pumps and CGMs are Class II "interoperable automated glycemic controllers" (21 CFR 862.1356, product code QJI). The iLet's software and pump were cleared through 510(k) in 2023.
- Other regions were not checked for this page.

## Industry picture

- Medtronic, Tandem Diabetes Care and Beta Bionics appear in the FDA records cited here. Beta Bionics continued to receive clearances for its pumps and software after 2023 (openFDA).
- The academic bionic-pancreas work behind the iLet came from the Russell and El-Khatib group (Russell 2014; El-Khatib 2017).

## Controversies and risks

- **Severe hypoglycaemia.** In BPRG 2022 the rate was 17.7 per 100 participant-years with the bionic pancreas versus 10.8 with standard care; the difference was not significant (P = 0.39).
- **Glucagon side effects.** The bihormonal system caused more nausea than usual care (El-Khatib 2017).
- **Short trials.** Most RCTs run for weeks to months; El-Khatib 2017 called for larger and longer studies.
- **Device dependence.** Dosing decisions depend on the CGM data the algorithm receives and on the pump delivering insulin.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| AID improves glucose control in type 1 diabetes | A | Multiple multicentre RCTs |
| The insulin-only bionic pancreas lowers HbA1c vs standard care | A | BPRG 2022 |
| Bihormonal systems improve control at home | A | Crossover RCT (El-Khatib 2017) |
| Long-term outcomes (complications, mortality) | Not established | Trials too short |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Can fully closed-loop systems remove meal announcements entirely?
- Will a stable glucagon formulation make bihormonal systems practical?
- Do the glucose gains in trials translate into fewer long-term complications?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no insulin doses, pump settings or algorithm targets. Diabetes treatment decisions belong with a clinician.

## See also

- [Bionics](/bionic/)
- [Continuous glucose monitoring](/quantified-self/cgm/)
- [Cochlear implants](/bionic/cochlear-implants/)
- [Medical disclaimer](/disclaimer/)
- [Closed-loop insulin delivery (artificial pancreas) and CGM: the randomised evidence](/studies/closed-loop-insulin-delivery/)
