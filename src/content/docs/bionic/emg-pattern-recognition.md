---
title: "Myoelectric control and pattern recognition"
titleZh: "肌电控制与模式识别"
description: "How muscle signals (EMG) drive prosthetic arms: from single-site control to pattern recognition, the research-to-clinic gap, FDA-cleared systems and abandonment."
entityType: "topic"
domain: "bionic"
domains:
  - "bionic"
  - "neurohacking"
aliases:
  - "myoelectric prosthesis"
  - "EMG control"
  - "pattern recognition control"
  - "sEMG"
  - "myoelectric pattern recognition"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
invasiveness: "noninvasive"
regulatoryStatus: "US: a pattern-recognition controller (Coapt) was 510(k)-cleared in 2017; the DEKA Arm's De Novo (2014) created a Class II category for multi-degree-of-freedom EMG-controlled arms."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/8468080/"
    title: "Hudgins B et al. (1993). A new strategy for multifunction myoelectric control. IEEE Trans Biomed Eng 40(1):82-94 doi:10.1109/10.204774"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/12848352/"
    title: "Englehart K et al. (2003). A robust, real-time control scheme for multifunction myoelectric control. IEEE Trans Biomed Eng 50(7):848-54 doi:10.1109/TBME.2003.813539"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21938652/"
    title: "Scheme E et al. (2011). Electromyogram pattern recognition for control of powered upper-limb prostheses: state of the art and challenges for clinical use. J Rehabil Res Dev 48(6):643-59 doi:10.1682/jrrd.2010.09.0177"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24760934/"
    title: "Farina D et al. (2014). The extraction of neural information from the surface EMG for the control of upper-limb prostheses: emerging avenues and challenges. IEEE Trans Neural Syst Rehabil Eng 22(4):797-809 doi:10.1109/TNSRE.2014.2305111"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19211469/"
    title: "Kuiken TA et al. (2009). Targeted muscle reinnervation for real-time myoelectric control of multifunction artificial arms. JAMA 301(6):619-28 doi:10.1001/jama.2009.116"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24066744/"
    title: "Hargrove LJ et al. (2013). Robotic leg control with EMG decoding in an amputee with nerve transfers. N Engl J Med 369(13):1237-42 doi:10.1056/NEJMoa1300126"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/17979010/"
    title: "Biddiss EA et al. (2007). Upper limb prosthesis use and abandonment: a survey of the last 25 years. Prosthet Orthot Int 31(3):236-57 doi:10.1080/03093640600994581"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33377803/"
    title: "Salminger S et al. (2022). Current rates of prosthetic usage in upper-limb amputees - have innovations had an impact on device acceptance?. Disabil Rehabil 44(14):3708-3713 doi:10.1080/09638288.2020.1866684"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K162891"
    title: "FDA 510(k) K162891: Coapt Complete Control System, 21 CFR 882.1320, decision 14 Apr 2017"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN120016"
    title: "FDA De Novo DEN120016: DEKA Arm System, 21 CFR 890.3450, product code PAE, granted 9 May 2014"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K191083"
    title: "openFDA 510(k) record K191083: Coapt COMPLETE CONTROL System Gen2, 24 May 2019"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29062019/"
    title: "Hargrove LJ et al. (2017). Myoelectric Pattern Recognition Outperforms Direct Control for Transhumeral Amputees with Targeted Muscle Reinnervation: A Randomized Clinical Trial. Sci Rep 7(1):13840 doi:10.1038/s41598-017-14386-w"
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
When a muscle contracts it produces small electrical signals that electrodes on the skin can record (surface electromyography, EMG). Myoelectric prostheses use these signals to open and close a hand or move a wrist or elbow. Conventional control maps one or two muscle sites to one movement at a time. **Pattern recognition** instead learns the pattern across many electrodes for each intended movement, aiming for more natural, multi-function control. This page covers the history, the evidence and regulation. It gives no algorithms to build or settings to use.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What is it? | Classifying EMG patterns to decode intended movements. | Engineering studies since the 1990s |
| Does it work in the lab? | Yes; with TMR, users performed 10 virtual arm motions close to control speed. | B |
| Is it in clinics? | Yes, as FDA-cleared add-on controllers, but adoption is limited. | FDA database |
| Main gap | Lab accuracy does not translate into robust daily function. | Reviews |
| Abandonment | Rejection of electric upper-limb prostheses averages about 23% in adults across studies; one cohort found 44% rejection. | Reviews and cohorts |

## History

- **Pattern classification.** Hudgins et al. (1993) showed that the EMG signal has a deterministic structure early in a contraction and used a neural network to classify patterns, increasing the functions controllable from one channel without extra effort.
- **Real-time continuous control.** Englehart et al. (2003) described a scheme delivering a continuous stream of decisions without segmenting the signal, enabling smooth multi-joint sequences.
- **TMR plus pattern recognition.** Kuiken et al. (2009) combined [targeted muscle reinnervation](/bionic/tmr-osseointegration/) with pattern recognition for multi-function arm control; Hargrove et al. (2013) applied it to a robotic leg.
- **The translation gap.** Scheme et al. (2011) noted that pattern recognition had shown great promise in research but had yet to become clinically viable. Farina et al. (2014) argued the industry-academia gap stems from small real-world gains and reduced robustness.

## Human evidence

| Study | Participants | Key result |
| --- | --- | --- |
| Hudgins 1993, *IEEE Trans Biomed Eng* | Laboratory subjects | Neural-network pattern classification increased controllable functions from one EMG channel. |
| Englehart 2003, *IEEE Trans Biomed Eng* | Laboratory subjects | Continuous classification improved accuracy and response time. |
| Kuiken 2009, *JAMA* | 5 TMR patients, 5 controls | 96.3% of elbow and wrist and 86.9% of hand movements completed within 5 seconds. |
| Hargrove 2013, *NEJM* | 1 above-knee amputee | EMG decoding plus sensors gave seamless transitions across terrain. |
| Biddiss 2007, *Prosthet Orthot Int* | Review of 25 years of surveys | Rejection rates in adults of 26% for body-powered and 23% for electric devices, with wide variation between studies. |
| Salminger 2022, *Disabil Rehabil* | Upper-limb amputee cohort | 44% rejection; comfort and weight were the commonest complaints; no improvement after 2006. |
| Hargrove 2017, *Sci Rep* | 8 transhumeral amputees with TMR; randomised cross-over home trial, 6–8 weeks per control method | Pattern recognition performed better than direct control on the Southampton Hand Assessment Procedure (p = 0.04) and clothespin relocation (p = 0.02); 7 of 8 preferred pattern recognition. Two authors have a financial interest in a myoelectric-control company (no company products used). |

## Regulation

- **United States.** The FDA granted De Novo DEN120016 to the DEKA Arm System on 9 May 2014, creating product code PAE under 21 CFR 890.3450 (upper-extremity prosthesis with multiple simultaneous degrees of freedom controlled via cutaneous EMG, Class II). Coapt's Complete Control System, a pattern-recognition controller, was 510(k)-cleared on 14 April 2017 (K162891), with a Gen2 clearance in 2019 (K191083).
- **EU, China, Thailand.** Not checked for this page.

## Industry picture

- Pattern-recognition controllers are sold as add-ons fitted by prosthetists to compatible hands, wrists and elbows. Prices are not listed here. See [bionic hands](/bionic/bionic-hands/).
- Research directions include decoding individual motor-neuron activity from high-density EMG (Farina 2014), implanted electrodes (see [sensory feedback](/bionic/sensory-feedback/)) and [AMI surgery](/bionic/agonist-antagonist-myoneural-interface/).

## Controversies and risks

- **Robustness.** Electrode shift, sweat, fatigue and limb position change the signals, degrading control outside the lab (Scheme 2011; Farina 2014).
- **Training burden.** Farina et al. (2014) list minimal training among the criteria no proposed system yet fully met.
- **Abandonment.** High rejection rates persist despite technical advances (Salminger 2022).

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Pattern recognition decodes multiple movements from EMG | B | Laboratory and small clinical studies |
| Pattern recognition improves daily function over conventional control | Unrated | Not established in controlled trials cited here |
| Upper-limb prosthesis rejection remains common | B | Survey reviews and cohorts |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Can pattern-recognition control stay reliable when electrode shift, sweat, fatigue and limb position change the signals?
- Can systems meet the criterion of minimal training outside the lab?
- Will more robust control reduce the high rejection rates of prosthetic hands?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no algorithm code or calibration settings.

## See also

- [Prosthetics and assistive technology](/bionic/)
- [TMR and osseointegration](/bionic/tmr-osseointegration/)
- [Bionic hands](/bionic/bionic-hands/)
- [Neural interfaces](/neurohacking/bci/)
- [Editorial policy](/policies/editorial/)
- [Medical disclaimer](/disclaimer/)
