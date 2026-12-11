import type { GoalId } from './domain-keywords';
import type { LocaleId } from '../lib/locale';

export type Localized = Record<LocaleId, string>;
export type EvidenceBadge = 'approved' | 'cleared' | 'trial' | 'early' | 'limited';

export type Scenario = {
	name: Localized;
	summary: Localized;
	goals: GoalId[];
	badge: EvidenceBadge;
	href?: string;
	sources?: { url: string; label: string }[];
	stub?: boolean;
};

const L = (en: string, zh: string, th: string): Localized => ({ en, zh, th });

export const domainScenarios: Record<string, Scenario[]> = {
	biochemical: [
		{
			name: L('Caffeine with L-theanine', '咖啡因配 L-茶氨酸', 'คาเฟอีนคู่กับแอล-ธีอะนีน'),
			summary: L(
				'One small randomized crossover study found that caffeine plus L-theanine improved some attention measures, including accuracy on a rapid visual task, compared with placebo.',
				'一项小型随机交叉研究发现，咖啡因加上 L-茶氨酸后，快速视觉任务的准确率等一些注意力指标优于安慰剂。',
				'การทดลองไขว้แบบสุ่มขนาดเล็กพบว่าคาเฟอีนร่วมกับแอล-ธีอะนีนทำให้ตัวชี้วัดความใส่ใจบางอย่างดีกว่ายาหลอก รวมถึงความถูกต้องในงานภาพที่ต้องตอบเร็ว',
			),
			goals: ['enhance'],
			badge: 'limited',
			sources: [{
				url: 'https://pubmed.ncbi.nlm.nih.gov/18006208/',
				label: 'Haskell et al., Biological Psychology, 2008. PubMed 18006208',
			}],
		},
		{
			name: L('Creatine', '肌酸', 'ครีเอทีน'),
			summary: L(
				'The International Society of Sports Nutrition position stand says creatine monohydrate is the most effective supplement it reviewed for raising high-intensity exercise capacity and lean mass during training. The same review cites studies in which creatine improved some cognitive tests.',
				'国际运动营养学会的立场声明认为，在它回顾的补充剂里，一水肌酸最能在训练中提高高强度运动能力和瘦体重。同一篇综述还引用了肌酸改善部分认知测验的研究。',
				'แถลงการณ์ของสมาคมโภชนาการการกีฬานานาชาติระบุว่าครีเอทีนโมโนไฮเดรตเป็นผลิตภัณฑ์เสริมที่ได้ผลที่สุดในเอกสารที่ทบทวน สำหรับการเพิ่มความสามารถในการออกกำลังความเข้มสูงและมวลไร้ไขมันระหว่างฝึก บทความเดียวกันอ้างการศึกษาที่ครีเอทีนทำให้แบบทดสอบการรู้คิดบางชุดดีขึ้น',
			),
			goals: ['enhance'],
			badge: 'limited',
			sources: [{
				url: 'https://pubmed.ncbi.nlm.nih.gov/28615996/',
				label: 'Kreider et al., JISSN, 2017. PubMed 28615996',
			}],
		},
		{
			name: L('Melatonin for jet lag', '褪黑素与时差', 'เมลาโทนินกับอาการเจ็ตแล็ก'),
			summary: L(
				'A Cochrane review of randomized trials found that melatonin, taken near bedtime at the destination, reduced jet lag after flights that crossed five or more time zones.',
				'Cochrane 对随机试验的综述发现，在目的地临近就寝时使用褪黑素，能减轻跨越五个及以上时区后的时差反应。',
				'บททบทวน Cochrane ของการทดลองแบบสุ่มพบว่าเมลาโทนินที่กินใกล้เวลานอนของจุดหมาย ลดอาการเจ็ตแล็กหลังเที่ยวบินที่ข้ามห้าเขตเวลาขึ้นไป',
			),
			goals: ['enhance'],
			badge: 'limited',
			sources: [{
				url: 'https://www.cochrane.org/evidence/CD001520_melatonin-prevention-and-treatment-jet-lag',
				label: 'Herxheimer and Petrie, Cochrane, 2002. CD001520',
			}],
		},
		{
			name: L('Metformin and rapamycin', '二甲双胍与雷帕霉素', 'เมตฟอร์มินและราพามัยซิน'),
			summary: L(
				'As of April 2024, AFAR describes TAME as a planned six-year trial of metformin in older adults and says it is still raising money to launch it, so the trial has no result here. Separately, a 2009 mouse study from the NIA Interventions Testing Program found that rapamycin, started late in life, extended median and maximal lifespan in both sexes.',
				'截至 2024 年 4 月，美国衰老研究联合会把 TAME 描述为计划中的六年二甲双胍试验，并表示仍在筹资启动，因此这里没有试验结果。另一边，美国衰老研究所干预测试计划 2009 年的小鼠研究发现，晚年才开始喂食的雷帕霉素延长了雌雄小鼠的中位寿命和最长寿命。',
				'ณ เดือนเมษายน 2024 AFAR อธิบาย TAME ว่าเป็นการทดลองเมตฟอร์มินหกปีที่วางแผนไว้ในผู้สูงวัย และบอกว่ายังระดมทุนเพื่อเริ่ม จึงยังไม่มีผลที่นี่ อีกด้าน การศึกษาหนูปี 2009 ของโครงการทดสอบการแทรกแซง NIA พบว่าราพามัยซินที่เริ่มให้เมื่ออายุมากแล้ว ยืดทั้งอายุขัยมัธยฐานและอายุขัยสูงสุดในหนูทั้งสองเพศ',
			),
			goals: ['extend'],
			badge: 'early',
			sources: [
				{
					url: 'https://www.afar.org/news/afar-initiative-in-the-news-npr-spotlights-tame-trial-and-afar-scientific-leadership',
					label: 'AFAR, TAME trial described as still being launched, 22 April 2024',
				},
				{
					url: 'https://pubmed.ncbi.nlm.nih.gov/19587680/',
					label: 'Harrison et al., Nature, 2009. PubMed 19587680',
				},
			],
		},
	],
	peptides: [
		{
			name: L('Semaglutide and tirzepatide', '司美格鲁肽与替尔泊肽', 'เซมากลูไทด์และเทอร์เซพาไทด์'),
			summary: L(
				'FDA has approved semaglutide (Wegovy) to reduce excess body weight, and approved tirzepatide both as Mounjaro for type 2 diabetes and as Zepbound for chronic weight management. SURMOUNT-1, a 72-week trial, reported substantial weight reduction with weekly tirzepatide in adults with obesity who did not have diabetes.',
				'FDA 已批准司美格鲁肽（Wegovy）用于减轻过多体重，并批准替尔泊肽以 Mounjaro 用于 2 型糖尿病、以 Zepbound 用于长期体重管理。SURMOUNT-1 是一项 72 周试验，报告在没有糖尿病的肥胖成人中，每周一次替尔泊肽带来了明显且持续的体重下降。',
				'FDA อนุมัติเซมากลูไทด์ (Wegovy) เพื่อลดน้ำหนักส่วนเกิน และอนุมัติเทอร์เซพาไทด์ทั้งในชื่อ Mounjaro สำหรับเบาหวานชนิดที่ 2 และ Zepbound สำหรับการควบคุมน้ำหนักระยะยาว SURMOUNT-1 การทดลอง 72 สัปดาห์ รายงานว่าเทอร์เซพาไทด์รายสัปดาห์ทำให้น้ำหนักลดลงมากและคงอยู่ในผู้ใหญ่ที่มีโรคอ้วนที่ไม่ได้เป็นเบาหวาน',
			),
			goals: ['restore'],
			badge: 'approved',
			href: '/peptides/glp-1-agonists/',
			sources: [
				{
					url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management',
					label: 'FDA announcement, Zepbound (tirzepatide), 8 Nov 2023',
				},
				{
					url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/215256s023lbl.pdf',
					label: 'Wegovy (semaglutide) prescribing information, FDA',
				},
				{
					url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2206038',
					label: 'Jastreboff et al., SURMOUNT-1, NEJM 2022',
				},
			],
		},
		{
			name: L('GHK-Cu', 'GHK-Cu', 'GHK-Cu'),
			summary: L(
				'GHK-Cu has cell, animal and small cosmetic-trial data but no injectable human evidence, and FDA notes limited safety data on injectable forms.',
				'GHK-Cu 有细胞、动物和小型化妆品试验数据，但没有注射用的人体证据；FDA 指出注射剂型的安全数据有限。',
				'GHK-Cu มีข้อมูลระดับเซลล์ สัตว์ และการทดลองเครื่องสำอางขนาดเล็ก แต่ไม่มีหลักฐานการฉีดในมนุษย์ และ FDA ระบุว่าข้อมูลความปลอดภัยของรูปแบบฉีดมีจำกัด',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/peptides/ghk-cu/',
			sources: [{
				url: 'https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks',
				label: 'FDA, bulk substances that may present safety risks',
			}],
		},
		{
			name: L('BPC-157', 'BPC-157', 'BPC-157'),
			summary: L(
				'FDA lists BPC-157 among compounding nominations that were withdrawn, and says it has no or only limited safety information for the proposed routes, so it cannot tell whether compounded products would cause harm. This wiki has not summarized animal studies.',
				'FDA 把 BPC-157 列在已撤回的复配提名里，并表示对拟用途径没有或仅有有限的安全信息，因此无法判断复配产品是否会造成伤害。本维基没有总结动物研究。',
				'FDA ใส่ BPC-157 ไว้ในรายการเสนอชื่อผสมยาที่ถูกถอน และบอกว่ามีข้อมูลความปลอดภัยไม่เลยหรือมีจำกัดสำหรับทางที่ใช้ จึงบอกไม่ได้ว่าผลิตภัณฑ์ที่ผสมจะก่ออันตรายหรือไม่ วิกินี้ยังไม่ได้สรุปการศึกษาในสัตว์',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/peptides/bpc-157/',
			sources: [{
				url: 'https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks',
				label: 'FDA, bulk substances that may present safety risks',
			}],
		},
		{
			name: L('Purity and a certificate of analysis', '纯度与检验报告', 'ความบริสุทธิ์และใบรับรองผลวิเคราะห์'),
			summary: L(
				'FDA says unapproved versions of GLP-1 drugs are not reviewed for quality before they are marketed. Reading a certificate of analysis is filed on this wiki; the certificate itself is not proof that a product is appropriate to use.',
				'FDA 指出，未经批准的 GLP-1 药物版本在上市前不会经过质量审评。本维基有一页说明如何阅读检验报告；报告本身并不能证明产品适合使用。',
				'FDA ระบุว่าเวอร์ชันยา GLP-1 ที่ยังไม่อนุมัติไม่ได้รับการตรวจคุณภาพก่อนวางตลาด วิกินี้มีหน้าอธิบายวิธีอ่านใบรับรองผลวิเคราะห์ ตัวใบรับรองเองไม่ได้พิสูจน์ว่าผลิตภัณฑ์เหมาะที่จะใช้',
			),
			goals: ['restore', 'enhance', 'extend'],
			badge: 'limited',
			href: '/peptides/reading-a-coa/',
			sources: [{
				url: 'https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss',
				label: 'FDA, concerns with unapproved GLP-1 drugs',
			}],
		},
	],
	neurohacking: [
		{
			name: L('Neuralink N1', 'Neuralink N1', 'Neuralink N1'),
			summary: L(
				'Neuralink’s April 2024 update says the first person received the N1 in January, in the PRIME study, and that the device is an intracortical implant whose threads are inserted into the cortex at the precentral gyrus. The stated aim is to let people with quadriplegia control external devices. That placement is in the cortex, not under it.',
				'Neuralink 在 2024 年 4 月的更新中说，第一位接受者于 1 月在 PRIME 研究中植入了 N1，这是一种皮层内装置，细丝插入皮层的中央前回。其目标是让四肢瘫痪的人控制外部设备。这个位置在皮层内，不是皮层下。',
				'บันทึกของ Neuralink เมื่อเมษายน 2024 บอกว่าคนแรกได้รับ N1 ในเดือนมกราคม ในการศึกษา PRIME และว่าอุปกรณ์นี้ฝังในคอร์เทกซ์ โดยสอดเส้นเข้าที่คอร์เทกซ์บริเวณพรีเซนทรัลไจรัส เป้าหมายคือให้ผู้ที่เป็นอัมพาตทั้งสี่ข้าควบคุมอุปกรณ์ภายนอก ตำแหน่งนี้อยู่ในคอร์เทกซ์ ไม่ใช่ใต้คอร์เทกซ์',
			),
			goals: ['restore'],
			badge: 'trial',
			href: '/neurohacking/bci/neuralink-n1/',
			sources: [{
				url: 'https://neuralink.com/updates/prime-study-progress-update/',
				label: 'Neuralink, PRIME study update, 12 April 2024',
			}],
		},
		{
			name: L('Synchron Stentrode', 'Synchron Stentrode', 'Synchron Stentrode'),
			summary: L(
				'Synchron reported results from the COMMAND study of its endovascular brain-computer interface in six people with severe arm paralysis. The company said all six met the primary safety endpoint of no device-related serious adverse event causing death or permanent increase in disability over one year. This is the company’s announcement, not an independent write-up.',
				'Synchron 公布了 COMMAND 研究的结果：六名严重手臂瘫痪者接受了血管内脑机接口。公司称六人都达到主要安全终点，即一年内没有因装置导致死亡或永久性加重残疾的严重不良事件。这是公司公告，不是独立综述。',
				'Synchron รายงานผลการศึกษา COMMAND ของส่วนต่อประสานสมองกับคอมพิวเตอร์ในหลอดเลือด ในคนหกคนที่เป็นอัมพาตแขนรุนแรง บริษัทบอกว่าทั้งหกบรรลุจุดสิ้นสุดด้านความปลอดภัยหลัก คือไม่มีเหตุการณ์ไม่พึงประสงค์ร้ายแรงจากอุปกรณ์ที่ทำให้เสียชีวิตหรือพิการถาวรเพิ่มขึ้นในหนึ่งปี นี่คือแถลงการณ์ของบริษัท ไม่ใช่บทสรุปอิสระ',
			),
			goals: ['restore'],
			badge: 'trial',
			href: '/neurohacking/bci/synchron-stentrode/',
			sources: [{
				url: 'https://www.businesswire.com/news/home/20240930433219/en/Synchron-Announces-Positive-Results-from-U.S.-COMMAND-Study-of-Endovascular-Brain-Computer-Interface',
				label: 'Synchron, COMMAND study announcement, 30 Sept 2024',
			}],
		},
		{
			name: L('TMS for depression', '用于抑郁的 TMS', 'TMS สำหรับภาวะซึมเศร้า'),
			summary: L(
				'FDA cleared the NeuroStar TMS system in 2008 for adults with major depressive disorder who had not improved enough on one prior antidepressant. The clearance is for a prescription device used under a psychiatrist’s supervision.',
				'FDA 在 2008 年许可 NeuroStar TMS 系统，用于一种抗抑郁药治疗后改善仍不理想的成人重性抑郁障碍。这是在精神科医师监督下凭处方使用的器械。',
				'FDA รับรองระบบ NeuroStar TMS ในปี 2008 สำหรับผู้ใหญ่ที่มีโรคซึมเศร้าหลักที่ยาต้านเศร้าก่อนหน้าหนึ่งชนิดยังช่วยได้ไม่พอ เป็นเครื่องมือตามใบสั่งที่ใช้ภายใต้การดูแลจิตแพทย์',
			),
			goals: ['restore'],
			badge: 'cleared',
			href: '/neurohacking/neuromodulation/tms/',
			sources: [{
				url: 'https://www.accessdata.fda.gov/cdrh_docs/pdf8/K083538.pdf',
				label: 'FDA 510(k) K083538, NeuroStar TMS, 16 Dec 2008',
			}],
		},
		{
			name: L('EEG neurofeedback', '脑电神经反馈', 'นิวโรฟีดแบ็กด้วย EEG'),
			summary: L(
				'The neurofeedback page covers its 1960s origins, the ADHD trials, the placebo debate and FDA status.',
				'神经反馈页涵盖其 1960 年代起源、ADHD 试验、安慰剂争议与 FDA 状态。',
				'หน้านิวโรฟีดแบ็กครอบคลุมจุดเริ่มต้นในทศวรรษ 1960 การทดลองใน ADHD ข้อถกเถียงเรื่องยาหลอก และสถานะ FDA',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/neurohacking/noninvasive/neurofeedback/',
		},
	],
	cyborg: [
		{
			name: L('Hand chips for doors or payments', '用于开门或支付的手部芯片', 'ชิปในมือเพื่อเปิดประตูหรือจ่ายเงิน'),
			summary: L(
				'Subdermal ID and payment chips: VeriChip regulation, adoption reports, cloning risks and what the evidence does not show.',
				'皮下身份与支付芯片：VeriChip 监管、使用报告、克隆风险，以及证据没有表明的内容。',
				'ชิประบุตัวตนและชำระเงินใต้ผิวหนัง: การกำกับ VeriChip รายงานการใช้งาน ความเสี่ยงการคัดลอก และสิ่งที่หลักฐานไม่ได้แสดง',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/cyborg/rfid-nfc-implants/',
		},
		{
			name: L('Fingertip magnets', '指尖磁体', 'แม่เหล็กที่ปลายนิ้ว'),
			summary: L(
				'Subdermal magnets as a hobbyist sense for electromagnetic fields: lab studies and medical risks, without how-to instructions.',
				'把皮下磁体当作感知电磁场的业余“第六感”：实验室研究与医疗风险，不给操作说明。',
				'แม่เหล็กใต้ผิวหนังในฐานะประสาทสัมผัสสนามแม่เหล็กไฟฟ้าของมือสมัครเล่น: การศึกษาในห้องแล็บและความเสี่ยงทางการแพทย์ โดยไม่มีคำแนะนำวิธีทำ',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/cyborg/magnet-implants/',
		},
		{
			name: L('Sensors that do not touch the nerves', '不接触神经的传感器', 'เซนเซอร์ที่ไม่แตะเส้นประสาท'),
			summary: L(
				'Regulated implantable monitors such as the Eversense CGM and cardiac sensors: accuracy data, approvals and how they differ from grinder gadgets.',
				'Eversense CGM 和心脏传感器等受监管的植入式监测器：准确性数据、审批，以及与改造者小装置的区别。',
				'อุปกรณ์ติดตามแบบฝังที่ได้รับการกำกับ เช่น Eversense CGM และเซนเซอร์หัวใจ: ข้อมูลความแม่นยำ การอนุมัติ และความต่างจากอุปกรณ์ของกรินเดอร์',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/cyborg/implantable-sensors/',
		},
	],
	'quantified-self': [
		{
			name: L('Continuous glucose monitors', '连续血糖监测', 'เครื่องวัดกลูโคสต่อเนื่อง'),
			summary: L(
				'Two over-the-counter CGMs are FDA-cleared for adults not on insulin; benefit for people without diabetes is unproven.',
				'两款非处方 CGM 已获 FDA 许可，用于不使用胰岛素的成人；对非糖尿病人群的益处尚未证实。',
				'CGM แบบไม่ต้องสั่งโดยแพทย์สองรุ่นได้รับอนุญาตจาก FDA สำหรับผู้ใหญ่ที่ไม่ได้ใช้อินซูลิน ประโยชน์ในคนที่ไม่เป็นเบาหวานยังไม่ได้รับการพิสูจน์',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/quantified-self/cgm/',
		},
		{
			name: L('Heart-rate variability', '心率变异性', 'ความแปรปรวนของอัตราหัวใจ'),
			summary: L(
				'What HRV measures, how accurate consumer wearables are against ECG, and what outcome studies show.',
				'HRV 测量的是什么、消费级可穿戴设备与 ECG 相比有多准，以及结局研究的发现。',
				'HRV วัดอะไร อุปกรณ์สวมใส่สำหรับผู้บริโภคแม่นยำเพียงใดเมื่อเทียบกับ ECG และการศึกษาผลลัพธ์แสดงอะไร',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/quantified-self/hrv/',
		},
		{
			name: L('Sleep tracking', '睡眠追踪', 'การติดตามการนอน'),
			summary: L(
				'How well rings, watches and bedside sensors measure sleep against polysomnography, and the limits of sleep scores.',
				'戒指、手表和床边传感器与多导睡眠图相比测睡眠有多准，以及睡眠评分的局限。',
				'แหวน นาฬิกา และเซนเซอร์ข้างเตียงวัดการนอนได้ดีเพียงใดเมื่อเทียบกับการตรวจการนอนหลับ และข้อจำกัดของคะแนนการนอน',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/quantified-self/sleep-tracking/',
		},
	],
	lifestyle: [
		{
			name: L('Morning light', '晨光', 'แสงยามเช้า'),
			summary: L(
				'How light sets the body clock, the bright-light therapy evidence and light-exposure cohort studies.',
				'光如何设定生物钟、强光疗法的证据，以及光照暴露队列研究。',
				'แสงตั้งนาฬิกาชีวภาพอย่างไร หลักฐานของการบำบัดด้วยแสงจ้า และการศึกษากลุ่มประชากรด้านการได้รับแสง',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/lifestyle/light-circadian/',
		},
		{
			name: L('Cold', '冷暴露', 'ความเย็น'),
			summary: L(
				'Cold plunges and ice baths: brown fat biology, the immune and recovery evidence, and where claims outrun data.',
				'冷水浸泡与冰浴：棕色脂肪生物学、免疫与恢复证据，以及说法超出数据之处。',
				'การแช่น้ำเย็นและอ่างน้ำแข็ง: ชีววิทยาของไขมันสีน้ำตาล หลักฐานด้านภูมิคุ้มกันและการฟื้นตัว และจุดที่คำกล่าวอ้างเกินข้อมูล',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/lifestyle/cold-exposure/',
		},
		{
			name: L('Heat', '热暴露', 'ความร้อน'),
			summary: L(
				'The Finnish KIHD cohort links frequent sauna use to lower cardiovascular and dementia risk; this is an association, not proof.',
				'芬兰 KIHD 队列把常洗桑拿与较低的心血管和痴呆风险联系起来；这是相关性，不是证明。',
				'กลุ่มประชากร KIHD ของฟินแลนด์เชื่อมโยงการซาวน่าบ่อยกับความเสี่ยงโรคหัวใจและหลอดเลือดและภาวะสมองเสื่อมที่ต่ำลง นี่เป็นความสัมพันธ์ ไม่ใช่ข้อพิสูจน์',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/lifestyle/sauna/',
		},
		{
			name: L('Eating window', '进食窗口', 'หน้าต่างการกิน'),
			summary: L(
				'Most randomized trials of time-restricted eating find no edge over plain calorie restriction.',
				'多数限时进食的随机试验发现，它并不优于单纯限制热量。',
				'การทดลองแบบสุ่มส่วนใหญ่ของการจำกัดเวลากินพบว่าไม่ได้ดีกว่าการจำกัดแคลอรีธรรมดา',
			),
			goals: ['extend'],
			badge: 'limited',
			href: '/lifestyle/time-restricted-eating/',
		},
	],
	genetic: [
		{
			name: L('Approved gene therapies', '已获批的基因治疗', 'ยีนบำบัดที่ได้รับอนุมัติ'),
			summary: L(
				'AAV gene therapies such as Luxturna, Zolgensma and Elevidys: what the trials showed and the safety updates.',
				'Luxturna、Zolgensma 和 Elevidys 等 AAV 基因疗法：试验结果与安全性更新。',
				'ยีนบำบัด AAV เช่น Luxturna, Zolgensma และ Elevidys: ผลการทดลองและข้อมูลความปลอดภัยที่อัปเดต',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/genetic/aav-gene-therapy/',
		},
		{
			name: L('CRISPR medicines', 'CRISPR 药物', 'ยา CRISPR'),
			summary: L(
				'Casgevy is the first approved CRISPR/Cas9 medicine, for sickle cell disease and transfusion-dependent β-thalassemia.',
				'Casgevy 是首个获批的 CRISPR/Cas9 药物，用于镰状细胞病和输血依赖型 β 地中海贫血。',
				'Casgevy เป็นยา CRISPR/Cas9 ตัวแรกที่ได้รับอนุมัติ สำหรับโรคเม็ดเลือดแดงรูปเคียวและธาลัสซีเมียชนิดเบตาที่ต้องรับเลือด',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/genetic/casgevy/',
		},
		{
			name: L('Consumer DNA tests', '消费级基因检测', 'การตรวจดีเอ็นเอสำหรับผู้บริโภค'),
			summary: L(
				'Polygenic risk scores, consumer genetics after 23andMe’s FDA history, and why embryo polygenic screening is not recommended clinically.',
				'多基因风险评分、23andMe 历经 FDA 监管之后的消费级基因检测，以及为何临床上不推荐胚胎多基因筛查。',
				'คะแนนความเสี่ยงหลายยีน การตรวจพันธุกรรมสำหรับผู้บริโภคหลังประวัติของ 23andMe กับ FDA และเหตุที่ไม่แนะนำการคัดกรองตัวอ่อนด้วยคะแนนหลายยีนทางคลินิก',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/genetic/polygenic-scores/',
		},
		{
			name: L('Epigenetic clocks', '表观遗传时钟', 'นาฬิกาอีพิเจเนติกส์'),
			summary: L(
				'DNA-methylation clocks are covered in full on the Cellular page, including the consumer test market.',
				'DNA 甲基化时钟在细胞页完整介绍，包括消费级检测市场。',
				'นาฬิกาเมทิลเลชันของดีเอ็นเอมีรายละเอียดครบในหน้าเซลล์ รวมถึงตลาดชุดตรวจสำหรับผู้บริโภค',
			),
			goals: ['extend'],
			badge: 'limited',
			href: '/cellular/epigenetic-clocks/',
		},
	],
	cellular: [
		{
			name: L('Approved cell products', '已获批的细胞产品', 'ผลิตภัณฑ์เซลล์ที่ได้รับอนุมัติ'),
			summary: L(
				'Approved CAR-T products, their risks, and the move into autoimmune disease.',
				'已获批的 CAR-T 产品、其风险，以及向自身免疫病的拓展。',
				'ผลิตภัณฑ์ CAR-T ที่ได้รับอนุมัติ ความเสี่ยง และการขยายไปสู่โรคภูมิต้านตนเอง',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/cellular/car-t/',
		},
		{
			name: L('Stem-cell clinic offers', '干细胞诊所的宣传', 'ข้อเสนอจากคลินิกสเต็มเซลล์'),
			summary: L(
				'Documented patient harms, including blindness, and the 2024 court ruling that fat-derived stem cells are a drug.',
				'已记录的患者伤害（包括失明），以及 2024 年法院裁定脂肪来源干细胞属于药品。',
				'อันตรายต่อผู้ป่วยที่มีบันทึก รวมถึงตาบอด และคำตัดสินของศาลปี 2024 ว่าสเต็มเซลล์จากไขมันเป็นยา',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/cellular/stem-cell-clinics/',
		},
		{
			name: L('Platelet-rich plasma', '富血小板血浆', 'พลาสมาเกล็ดเลือดเข้มข้น'),
			summary: L(
				'PRP injections for joints, tendons and skin: the growth-factor rationale and what the best randomized trials show.',
				'用于关节、肌腱和皮肤的 PRP 注射：生长因子的理论依据与最佳随机试验的结果。',
				'การฉีด PRP สำหรับข้อ เอ็น และผิวหนัง: เหตุผลด้านโกรทแฟกเตอร์และสิ่งที่การทดลองแบบสุ่มที่ดีที่สุดแสดง',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/cellular/prp/',
		},
		{
			name: L('Partial reprogramming', '部分重编程', 'การรีโปรแกรมบางส่วน'),
			summary: L(
				'Brief pulses of Yamanaka factors: the mouse evidence, cancer risk and the first 2026 human trial.',
				'短暂表达山中因子：小鼠证据、致癌风险与 2026 年首个人体试验。',
				'การกระตุ้นปัจจัยยามานากะเป็นช่วงสั้น: หลักฐานในหนู ความเสี่ยงมะเร็ง และการทดลองในมนุษย์ครั้งแรกปี 2026',
			),
			goals: ['extend'],
			badge: 'limited',
			href: '/cellular/partial-reprogramming/',
		},
	],
	microbiome: [
		{
			name: L('Fecal microbiota transplant', '粪菌移植', 'การปลูกถ่ายจุลินทรีย์จากอุจจาระ'),
			summary: L(
				'Stool-microbe transplant for recurrent C. difficile: the landmark trial and the first FDA-approved products, Rebyota and Vowst.',
				'用于复发性艰难梭菌感染的粪菌移植：里程碑试验与首批 FDA 批准产品 Rebyota 和 Vowst。',
				'การปลูกถ่ายจุลินทรีย์จากอุจจาระสำหรับ C. difficile ที่กลับเป็นซ้ำ: การทดลองสำคัญและผลิตภัณฑ์แรกที่ FDA อนุมัติ คือ Rebyota และ Vowst',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/microbiome/fmt/',
		},
		{
			name: L('Probiotics', '益生菌', 'โพรไบโอติก'),
			summary: L(
				'Evidence is strongest in some diarrhea settings and weak elsewhere; probiotics may not colonize every gut.',
				'证据在部分腹泻情境中最强，其他情况较弱；益生菌未必能在每个人肠道定植。',
				'หลักฐานแข็งแรงที่สุดในภาวะท้องร่วงบางกรณีและอ่อนในกรณีอื่น โพรไบโอติกอาจไม่ได้ตั้งรกรากในลำไส้ของทุกคน',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/microbiome/probiotics/',
		},
		{
			name: L('Stool sequencing', '粪便测序', 'การหาลำดับจากอุจจาระ'),
			summary: L(
				'Mail-in gut microbiome tests: what the science supports, why results are inconsistent, and regulatory cautions.',
				'邮寄式肠道微生物组检测：科学支持什么、为何结果不一致，以及监管提醒。',
				'ชุดตรวจไมโครไบโอมในลำไส้แบบส่งทางไปรษณีย์: วิทยาศาสตร์สนับสนุนอะไร เหตุใดผลจึงไม่สอดคล้องกัน และข้อควรระวังด้านกฎระเบียบ',
			),
			goals: ['enhance'],
			badge: 'limited',
			href: '/microbiome/microbiome-testing/',
		},
	],
	bionic: [
		{
			name: L('Myoelectric hands', '肌电假手', 'มือเทียมไมโออิเล็กทริก'),
			summary: L(
				'Multi-articulating myoelectric hands compared on design and published bench tests, with abandonment data and US regulation.',
				'多关节肌电假手按设计与已发表的台架测试比较，并附弃用数据与美国监管。',
				'มือไมโออิเล็กทริกหลายข้อต่อเปรียบเทียบตามการออกแบบและผลทดสอบในห้องแล็บที่ตีพิมพ์ พร้อมข้อมูลการเลิกใช้และกฎระเบียบสหรัฐฯ',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/bionic/bionic-hands/',
		},
		{
			name: L('Rehab exoskeletons', '康复外骨骼', 'โครงกระดูกกลเพื่อฟื้นฟู'),
			summary: L(
				'Powered exoskeletons for walking after spinal cord injury and stroke, from FDA’s 2014 ReWalk De Novo to later cleared devices.',
				'用于脊髓损伤和卒中后步行的动力外骨骼，从 FDA 2014 年批准 ReWalk 的 De Novo 到后来许可的器械。',
				'โครงกระดูกภายนอกแบบมีกำลังขับสำหรับการเดินหลังบาดเจ็บไขสันหลังและโรคหลอดเลือดสมอง ตั้งแต่ De Novo ของ ReWalk โดย FDA ปี 2014 ถึงอุปกรณ์ที่ได้รับอนุญาตภายหลัง',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/bionic/exoskeletons/',
		},
		{
			name: L('Bone-anchored prostheses', '骨固定假肢', 'อวัยวะเทียมที่ยึดกับกระดูก'),
			summary: L(
				'Bone-anchored implants (OPRA) and nerve transfers (TMR) for prosthesis users, with trials and FDA status.',
				'面向假肢使用者的骨锚定植入（OPRA）与神经转移（TMR），附试验与 FDA 状态。',
				'รากเทียมยึดกระดูก (OPRA) และการย้ายเส้นประสาท (TMR) สำหรับผู้ใช้ขาเทียม พร้อมการทดลองและสถานะ FDA',
			),
			goals: ['restore'],
			badge: 'limited',
			href: '/bionic/tmr-osseointegration/',
		},
	],
};

export function scenariosFor(slug: string): Scenario[] {
	return domainScenarios[slug] ?? [];
}

export const evidenceBadge: Record<EvidenceBadge, Localized> = {
	approved: L('Approved', '已获批', 'อนุมัติแล้ว'),
	cleared: L('Cleared', '已获许可', 'ได้รับอนุญาต'),
	trial: L('Clinical trial', '临床试验', 'การทดลองทางคลินิก'),
	early: L('Animal or early research', '仅动物或早期研究', 'การศึกษาในสัตว์หรือระยะต้น'),
	limited: L('Limited evidence', '证据有限', 'หลักฐานจำกัด'),
};
