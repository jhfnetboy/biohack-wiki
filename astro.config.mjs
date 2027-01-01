import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import starlightLinksValidator from 'starlight-links-validator';
import { glossaryAutolink } from './src/plugins/glossary-autolink.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));

function siteOrigin() {
	const raw = process.env.SITE_URL || 'https://biohack-wiki.pages.dev';
	let url;
	try {
		url = new URL(raw);
	} catch {
		throw new Error(`SITE_URL is not a valid absolute URL: ${raw}`);
	}
	if (url.protocol !== 'http:' && url.protocol !== 'https:') {
		throw new Error('SITE_URL must use http or https');
	}
	if (url.pathname !== '/' || url.search || url.hash) {
		throw new Error('SITE_URL must be an origin with no path, query, or hash');
	}
	return url.origin;
}

function collectNoindex(dir, prefix = '') {
	const found = new Set();
	if (!fs.existsSync(dir)) return found;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (entry.name.startsWith('_')) continue;
		const full = path.join(dir, entry.name);
		const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
		if (entry.isDirectory()) {
			for (const item of collectNoindex(full, rel)) found.add(item);
			continue;
		}
		if (!/\.mdx?$/.test(entry.name)) continue;
		const raw = fs.readFileSync(full, 'utf8');
		const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
		if (!/(^|\n)noindex:\s*true\s*(\n|$)/.test(frontmatter)) continue;
		let slug = rel.replace(/\.mdx?$/, '');
		if (slug.endsWith('/index')) slug = slug.slice(0, -'/index'.length);
		if (slug === 'index') slug = '';
		found.add(slug);
	}
	return found;
}

const noindex = collectNoindex(path.join(root, 'src/content/docs'));
const site = siteOrigin();
const legacyRedirects = JSON.parse(
	fs.readFileSync(path.join(root, 'src/data/legacy-redirects.json'), 'utf8'),
);
const allowIndexing = ['true', '1', 'yes'].includes(
	(process.env.ALLOW_INDEXING ?? '').trim().toLowerCase(),
);

const group = (label, zh, th, directory) => ({
	label,
	translations: { 'zh-CN': zh, th },
	items: [{ autogenerate: { directory } }],
});

const link = (label, zh, th, slug) => ({
	label,
	translations: { 'zh-CN': zh, th },
	slug,
});

const section = (label, zh, th, items) => ({
	label,
	translations: { 'zh-CN': zh, th },
	items,
});

// https://starlight.astro.build/reference/configuration/
export default defineConfig({
	site,
	output: 'static',
	trailingSlash: 'always',
	redirects: legacyRedirects,
	markdown: {
		processor: satteri({
			mdastPlugins: [glossaryAutolink],
		}),
	},
	integrations: [
		starlight({
			title: {
				en: 'BioHack Wiki',
				'zh-CN': 'BioHack 知识库',
				th: 'BioHack Wiki',
			},
			description:
				'An open, open-source wiki helping anyone research every area of biohacking and inform decisions. Not medical advice.',
			head: allowIndexing
				? []
				: [
						{
							tag: 'meta',
							attrs: { name: 'robots', content: 'noindex, nofollow' },
						},
					],
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				'zh-cn': { label: '简体中文', lang: 'zh-CN' },
				th: { label: 'ไทย', lang: 'th' },
			},
			lastUpdated: false,
			credits: true,
			favicon: '/favicon.svg',
			editLink: {
				baseUrl: 'https://github.com/jhfnetboy/biohack-wiki/edit/main/',
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/jhfnetboy/biohack-wiki',
				},
			],
			customCss: ['./src/styles/custom.css'],
			components: {
				Banner: './src/components/Banner.astro',
				Footer: './src/components/Footer.astro',
				Head: './src/components/Head.astro',
				Hero: './src/components/landing/HomeHero.astro',
				PageFrame: './src/components/PageFrame.astro',
				Search: './src/components/Search.astro',
			},
			plugins: [
				starlightLinksValidator({
					// Thai covers the front door. Deeper articles fall back to English.
					errorOnFallbackPages: false,
					errorOnInconsistentLocale: true,
				}),
			],
			sidebar: [
				{
					label: 'Start',
					translations: { 'zh-CN': '开始', th: 'เริ่มต้น' },
					items: [
						{ label: 'Home', translations: { 'zh-CN': '首页', th: 'หน้าแรก' }, slug: '' },
						{
							label: 'What is biohacking',
							translations: { 'zh-CN': '什么是生物黑客', th: 'ไบโอแฮกกิงคืออะไร' },
							slug: 'overview/what-is-biohacking',
						},
						{
							label: 'Learning paths',
							translations: { 'zh-CN': '学习路径', th: 'เส้นทางการเรียนรู้' },
							slug: 'overview/learning-paths',
						},
						{ label: 'About', translations: { 'zh-CN': '关于', th: 'เกี่ยวกับ' }, slug: 'about' },
						{
							label: 'Principles',
							translations: { 'zh-CN': '原则', th: 'หลักการ' },
							slug: 'overview/principles',
						},
						{
							label: 'License',
							translations: { 'zh-CN': '许可', th: 'สัญญาอนุญาต' },
							slug: 'policies/license',
						},
						{
							label: 'Add a page',
							translations: { 'zh-CN': '如何添加页面', th: 'เพิ่มหน้า' },
							slug: 'contributing',
						},
					],
				},
				section('Quantified self', '量化自我', 'การวัดตนเอง', [
					link('Overview', '概览', 'ภาพรวม', 'quantified-self'),
					link('Continuous glucose monitors', '连续血糖监测', 'เครื่องวัดกลูโคสต่อเนื่อง', 'quantified-self/cgm'),
					link('Heart-rate variability', '心率变异性', 'ความแปรปรวนของอัตราหัวใจ', 'quantified-self/hrv'),
					link('Consumer wearables', '消费级可穿戴设备', 'อุปกรณ์สวมใส่สำหรับผู้บริโภค', 'quantified-self/consumer-wearables'),
					link('Wearable ECG & AFib', '可穿戴 ECG 与房颤', 'ECG สวมใส่และ AFib', 'quantified-self/wearable-ecg-afib'),
					link('Sleep tracking', '睡眠追踪', 'การติดตามการนอน', 'quantified-self/sleep-tracking'),
					link('VO2max estimation', 'VO2max 估算', 'การประเมิน VO2max', 'quantified-self/vo2max-estimation'),
					link('Home blood tests', '家用血检', 'ตรวจเลือดที่บ้าน', 'quantified-self/home-blood-tests'),
					link('Body composition (DEXA/BIA)', '身体成分（DEXA/BIA）', 'องค์ประกอบร่างกาย (DEXA/BIA)', 'quantified-self/body-composition'),
					link('Pulse oximetry', '脉搏血氧', 'เครื่องวัดออกซิเจนปลายนิ้ว', 'quantified-self/pulse-oximetry'),
					link('Cuffless blood pressure', '无袖带血压', 'ความดันโลหิตแบบไม่ใช้ปลอกแขน', 'quantified-self/cuffless-blood-pressure'),
					link('Step counting', '计步', 'การนับก้าว', 'quantified-self/step-counting'),
					link('Cycle & fertility tracking', '经期与生育追踪', 'การติดตามรอบเดือนและการเจริญพันธุ์', 'quantified-self/cycle-tracking'),
					link('Wearable data privacy', '可穿戴数据隐私', 'ความเป็นส่วนตัวของข้อมูลสวมใส่', 'quantified-self/wearable-health-data-privacy'),
					link('Continuous ketone monitoring', '连续酮监测', 'การตรวจคีโตนต่อเนื่อง', 'quantified-self/continuous-ketone-monitoring'),
					link('Sleep apnea & home testing', '睡眠呼吸暂停与家庭检测', 'ภาวะหยุดหายใจขณะหลับและการตรวจที่บ้าน', 'quantified-self/sleep-apnea-home-testing'),
					link('Stress & cortisol tracking', '压力与皮质醇追踪', 'การติดตามความเครียดและคอร์ติซอล', 'quantified-self/stress-cortisol-tracking'),
					link('Smart rings vs smartwatches', '智能戒指与智能手表', 'แหวนอัจฉริยะเทียบกับนาฬิกาอัจฉริยะ', 'quantified-self/smart-rings-vs-smartwatches'),
					link('Wearable illness detection', '可穿戴设备疾病检测', 'อุปกรณ์สวมใส่ตรวจจับการเจ็บป่วย', 'quantified-self/wearable-illness-detection'),
					link('Wearable activity-tracker interventions', '可穿戴活动追踪器干预', 'การแทรกแซงด้วยอุปกรณ์ติดตามกิจกรรมแบบสวมใส่', 'quantified-self/wearable-activity-interventions'),
					link('Whole-body MRI screening', '全身 MRI 筛查', 'การตรวจ MRI ทั้งร่างกาย', 'quantified-self/whole-body-mri'),
					link('Multi-cancer early detection blood tests', '多癌种早期检测血液筛查', 'การตรวจเลือดเพื่อคัดกรองมะเร็งหลายชนิดระยะเริ่มต้น', 'quantified-self/multi-cancer-early-detection'),
				]),
				group('Environmental Signals', '环境信号', 'สัญญาณสิ่งแวดล้อม', 'lifestyle'),
				section('Biochemical', '生化小分子', 'ชีวเคมีโมเลกุลเล็ก', [
					link('Overview', '概览', 'ภาพรวม', 'biochemical'),
					section('Hormones', '激素', 'ฮอร์โมน', [
						link('Overview', '概览', 'ภาพรวม', 'biochemical/hormones'),
						link('Testosterone therapy', '睾酮替代治疗', 'การบำบัดด้วยเทสโทสเตอโรน', 'biochemical/hormones/testosterone'),
						link('Menopausal hormone therapy', '绝经激素治疗', 'ฮอร์โมนวัยทอง', 'biochemical/hormones/menopausal-hormone-therapy'),
						link('Thyroid', '甲状腺', 'ไทรอยด์', 'biochemical/hormones/thyroid'),
						link('DHEA', 'DHEA', 'DHEA', 'biochemical/hormones/dhea'),
						link('Growth hormone axis', '生长激素轴', 'แกนโกรทฮอร์โมน', 'biochemical/hormones/growth-hormone-axis'),
						link('Melatonin', '褪黑素', 'เมลาโทนิน', 'biochemical/hormones/melatonin'),
						link('Anabolic steroids and SARMs', '合成代谢类固醇与 SARMs', 'สเตียรอยด์และ SARM', 'biochemical/hormones/anabolic-steroids-sarms'),
						link('Cortisol and adrenal fatigue', '皮质醇与肾上腺疲劳', 'คออร์ติซอลและความล้าต่อมหมวกไต', 'biochemical/hormones/adrenal-fatigue'),
						link('Clomiphene and enclomiphene', '克罗米芬与恩氯米芬', 'คลอมีฟีนและเอนโคลมีฟีน', 'biochemical/hormones/clomiphene-enclomiphene'),
						link('Testosterone in women', '女性睾酮治疗', 'เทสโทสเตอโรนในผู้หญิง', 'biochemical/hormones/testosterone-in-women'),
					]),
					section('Metabolic', '代谢', 'เมแทบอลิซึม', [
						link('Overview', '概览', 'ภาพรวม', 'biochemical/metabolic'),
						link('Vitamin D', '维生素 D', 'วิตามินดี', 'biochemical/metabolic/vitamin-d'),
						link('Omega-3', 'Omega-3', 'โอเมกา-3', 'biochemical/metabolic/omega-3'),
						link('Berberine', '小檗碱', 'เบอร์เบอรีน', 'biochemical/metabolic/berberine'),
						link('SGLT2 inhibitors', 'SGLT2 抑制剂', 'ยาต้าน SGLT2', 'biochemical/metabolic/sglt2-inhibitors'),
						link('Intermittent fasting', '间歇性禁食', 'การอดอาหารเป็นช่วง', 'biochemical/metabolic/intermittent-fasting'),
						link('Ketosis and ketone esters', '酮症与酮酯', 'คีโตซิสและคีโตนเอสเทอร์', 'biochemical/metabolic/ketosis-ketone-esters'),
						link('Magnesium', '镁', 'แมกนีเซียม', 'biochemical/metabolic/magnesium'),
						link('Alpha-lipoic acid', 'α-硫辛酸', 'อัลฟาไลโปอิก', 'biochemical/metabolic/alpha-lipoic-acid'),
						link('Insulin resistance', '胰岛素抵抗', 'ภาวะดื้ออินซูลิน', 'biochemical/metabolic/insulin-resistance'),
						link('ApoB and lipids', 'ApoB 与血脂', 'ApoB และไขมัน', 'biochemical/metabolic/apob-lipids'),
						link('GLP-1 metabolic overview', 'GLP-1 代谢概览', 'ภาพรวม GLP-1 ทางเมแทบอลิซึม', 'biochemical/metabolic/glp1-metabolic-overview'),
					]),
					section('Nootropics', '促智', 'สารเสริมการรู้คิด', [
						link('Overview', '概览', 'ภาพรวม', 'biochemical/nootropics'),
						link('Caffeine and L-theanine', '咖啡因与 L-茶氨酸', 'คาเฟอีนและแอล-ธีอะนีน', 'biochemical/nootropics/caffeine-l-theanine'),
						link('Modafinil', '莫达非尼', 'โมดาฟินิล', 'biochemical/nootropics/modafinil'),
						link('Racetams', '吡拉西坦类', 'ราเซแทม', 'biochemical/nootropics/racetams'),
						link('Creatine and cognition', '肌酸与认知', 'ครีเอทีนและการรู้คิด', 'biochemical/nootropics/creatine'),
						link('Prescription stimulants', '处方兴奋剂', 'ยากระตุ้นตามใบสั่ง', 'biochemical/nootropics/prescription-stimulants'),
						link('Psychedelic microdosing', '迷幻药微剂量', 'ไมโครโดสไซคีเดลิก', 'biochemical/nootropics/psychedelic-microdosing'),
						link('Bacopa', '假马齿苋', 'บาโคพา', 'biochemical/nootropics/bacopa'),
						link('Ginkgo (GEM)', '银杏', 'แปะก๊วย', 'biochemical/nootropics/ginkgo'),
						link('Nicotine (non-smoking)', '尼古丁', 'นิโคติน', 'biochemical/nootropics/nicotine'),
						link('Citicoline', '胞磷胆碱', 'ซิติโคลีน', 'biochemical/nootropics/citicoline'),
						link('Lion\'s mane', '猴头菇', 'เห็ดแผงคอยักษ์', 'biochemical/nootropics/lions-mane'),
						link('Rhodiola', '红景天', 'โรดิโอลา', 'biochemical/nootropics/rhodiola'),
						link('Ashwagandha', '南非醉茄', 'อัชวกันธา', 'biochemical/nootropics/ashwagandha'),
					]),
					section('Longevity compounds', '长寿化合物', 'สารประกอบเพื่ออายุยืน', [
						link('Overview', '概览', 'ภาพรวม', 'biochemical/longevity-compounds'),
						link('Rapamycin', '雷帕霉素', 'ราพาไมซิน', 'biochemical/longevity-compounds/rapamycin'),
						link('NAD+ precursors', 'NAD+ 前体', 'สารตั้งต้น NAD+', 'biochemical/longevity-compounds/nad-precursors'),
						link('Metformin / TAME', '二甲双胍 / TAME', 'เมตฟอร์มิน / TAME', 'biochemical/longevity-compounds/metformin'),
						link('Senolytics', '衰老细胞清除剂', 'ซีโนไลติกส์', 'biochemical/longevity-compounds/senolytics'),
						link('Urolithin A', '尿石素 A', 'ยูโรลิธินเอ', 'biochemical/longevity-compounds/urolithin-a'),
						link('Spermidine', '亚精胺', 'สเปอร์มิดีน', 'biochemical/longevity-compounds/spermidine'),
						link('GlyNAC', 'GlyNAC', 'GlyNAC', 'biochemical/longevity-compounds/glynac'),
						link('Alpha-ketoglutarate', 'α-酮戊二酸', 'อัลฟาคีโตกลูตาเรต', 'biochemical/longevity-compounds/alpha-ketoglutarate'),
						link('Taurine', '牛磺酸', 'ทอรีน', 'biochemical/longevity-compounds/taurine'),
						link('Acarbose (ITP)', '阿卡波糖', 'อะคาร์โบส', 'biochemical/longevity-compounds/acarbose'),
						link('17α-Estradiol (ITP)', '17α-雌二醇', '17α-เอสตราไดออล', 'biochemical/longevity-compounds/17a-estradiol'),
						link('Lithium (hypotheses)', '锂假说', 'ลิเธียม', 'biochemical/longevity-compounds/lithium'),
						link('Resveratrol', '白藜芦醇', 'เรสเวอราทรอล', 'biochemical/longevity-compounds/resveratrol'),
						link('Ergothioneine', '麦角硫因', 'เออร์โกไธโอนีน', 'biochemical/longevity-compounds/ergothioneine'),
					]),
				]),
				group('Peptides', '肽', 'เปปไทด์', 'peptides'),
				group('Genetic', '基因', 'พันธุกรรม', 'genetic'),
				group('Cellular & Regenerative', '细胞与再生', 'เซลล์และการฟื้นฟู', 'cellular'),
				group('Microbiome', '微生物组', 'จุลินทรีย์', 'microbiome'),
				section('Neurotech', '神经科技', 'เทคโนโลยีประสาท', [
					link('Overview', '概览', 'ภาพรวม', 'neurohacking'),
					section('Brain-computer interfaces', '脑机接口', 'ส่วนต่อประสานสมองกับคอมพิวเตอร์', [
						link('Overview', '概览', 'ภาพรวม', 'neurohacking/bci'),
						link('Neuralink N1', 'Neuralink N1', 'Neuralink N1', 'neurohacking/bci/neuralink-n1'),
						link('Speech decoding', '语音解码', 'การถอดรหัสคำพูด', 'neurohacking/bci/speech-decoding'),
						link('Synchron Stentrode', 'Synchron Stentrode', 'Synchron Stentrode', 'neurohacking/bci/synchron-stentrode'),
						link('Utah array', '犹他阵列', 'อาร์เรย์ยูทาห์', 'neurohacking/bci/utah-array'),
						link('ECoG', 'ECoG 皮层脑电', 'ECoG', 'neurohacking/bci/ecog'),
						link('Intracortical microstimulation', '皮层内微刺激', 'การกระตุ้นไมโครในเปลือกสมอง', 'neurohacking/bci/intracortical-microstimulation'),
					]),
					section('Neuromodulation', '神经调控', 'การปรับการทำงานของประสาท', [
						link('Overview', '概览', 'ภาพรวม', 'neurohacking/neuromodulation'),
						link('tDCS', 'tDCS', 'tDCS', 'neurohacking/neuromodulation/tdcs'),
						link('TMS', 'TMS 与 rTMS', 'TMS', 'neurohacking/neuromodulation/tms'),
						link('Vagus nerve', '迷走神经刺激', 'การกระตุ้นเส้นประสาทเวกัส', 'neurohacking/neuromodulation/vagus-nerve'),
						link('Deep brain stimulation', '脑深部电刺激', 'การกระตุ้นสมองส่วนลึก', 'neurohacking/neuromodulation/deep-brain-stimulation'),
						link('Responsive neurostimulation', '响应式神经刺激', 'การกระตุ้นประสาทแบบตอบสนอง', 'neurohacking/neuromodulation/responsive-neurostimulation'),
						link('Focused ultrasound', '聚焦超声', 'อัลตราซาวด์แบบโฟกัส', 'neurohacking/neuromodulation/focused-ultrasound'),
						link('tACS, tRNS and TI', 'tACS、tRNS 与时间干涉', 'tACS, tRNS และ TI', 'neurohacking/neuromodulation/tacs-trns'),
						link('Cranial electrotherapy (CES)', '颅电刺激', 'การกระตุ้นไฟฟ้าทางกะโหลก', 'neurohacking/neuromodulation/cranial-electrotherapy'),
						link('Closed-loop DBS for depression', '用于抑郁症的闭环脑深部刺激', 'DBS แบบวงปิดสำหรับภาวะซึมเศร้า', 'neurohacking/neuromodulation/closed-loop-dbs-depression'),
						link('Sleep closed-loop stimulation', '睡眠闭环刺激', 'การกระตุ้นแบบวงปิดระหว่างการนอนหลับ', 'neurohacking/neuromodulation/sleep-closed-loop-stimulation'),
						link('Optogenetics', '光遗传学', 'ออปโตเจเนติกส์', 'neurohacking/neuromodulation/optogenetics'),
						link('Gamma sensory stimulation (40 Hz)', '伽马感官刺激（40 Hz）', 'การกระตุ้นประสาทรับความรู้สึกแบบแกมมา (40 Hz)', 'neurohacking/neuromodulation/gamma-sensory-stimulation'),
					]),
					section('Non-invasive', '非侵入式神经技术', 'เทคโนโลยีประสาทแบบไม่ผ่าตัด', [
						link('Overview', '概览', 'ภาพรวม', 'neurohacking/noninvasive'),
						link('Consumer EEG', '消费级脑电设备', 'อุปกรณ์ EEG สำหรับผู้บริโภค', 'neurohacking/noninvasive/consumer-eeg'),
						link('EEG paradigms', '脑电控制范式', 'กระบวนทัศน์ EEG', 'neurohacking/noninvasive/eeg-paradigms'),
						link('fNIRS and Kernel', 'fNIRS 与 Kernel', 'fNIRS และ Kernel', 'neurohacking/noninvasive/fnirs-kernel'),
						link('Neurofeedback', '神经反馈', 'นิวโรฟีดแบ็ก', 'neurohacking/noninvasive/neurofeedback'),
						link('OPM-MEG', 'OPM 脑磁图', 'OPM-MEG', 'neurohacking/noninvasive/opm-meg'),
					]),
					section('Neuroethics & neural data', '神经伦理与神经数据', 'จริยธรรมประสาทและข้อมูลประสาท', [
						link('Neurorights and neural data', '神经权利与神经数据', 'สิทธิประสาทและข้อมูลประสาท', 'neurohacking/neuroethics/neurorights-and-neural-data'),
					]),
				]),
				section('Cyborg implants', '植入与赛博格', 'ไซบอร์ก', [
					link('Overview', '概览', 'ภาพรวม', 'cyborg'),
					link('Cyborg history', '赛博格史', 'ประวัติไซบอร์ก', 'cyborg/cyborg-history'),
					link('Implantable sensors', '植入式传感器', 'เซ็นเซอร์ฝังตัว', 'cyborg/implantable-sensors'),
					link('Implant biocompatibility and regulation', '植入生物相容性与监管', 'ความเข้ากันได้ทางชีวภาพ', 'cyborg/implant-biocompatibility-regulation'),
					link('MRI and implants', 'MRI 与植入物', 'MRI กับชิปฝัง', 'cyborg/mri-and-implants'),
					link('Cyborg ethics and consent', '赛博格伦理与同意', 'จริยธรรมไซบอร์ก', 'cyborg/cyborg-ethics'),
					section('Medical ID & payments', '医疗身份与支付', 'บัตรประจำตัวทางการแพทย์และการชำระเงิน', [
						link('VeriChip and medical ID', 'VeriChip 与医用身份植入', 'VeriChip', 'cyborg/verichip-and-medical-id'),
						link('Payment implants', '支付植入', 'ชิปชำระเงิน', 'cyborg/payment-implants'),
						link('Workplace microchipping', '职场微芯片', 'ชิปในที่ทำงาน', 'cyborg/workplace-microchipping'),
					]),
					section('Grinder culture', '改造者文化', 'วัฒนธรรมกรินเดอร์', [
						link('Grinder implants', 'Grinder 植入物', 'อุปกรณ์ฝังของ grinder', 'cyborg/grinder-implants'),
						link('RFID and NFC implants', 'RFID 与 NFC 植入', 'ชิป RFID/NFC', 'cyborg/rfid-nfc-implants'),
						link('Magnet implants', '磁体植入', 'แม่เหล็กฝังใต้ผิว', 'cyborg/magnet-implants'),
						link('Sensory augmentation', '感官增强', 'เสริมประสาทสัมผัส', 'cyborg/sensory-augmentation'),
					]),
					link('Cochlear implants (boundary)', '人工耳蜗（边界）', 'ประสาทหูเทียม', 'cyborg/cochlear-implants'),
					link('Smart contact lenses', '智能隐形眼镜', 'คอนแทคเลนส์อัจฉริยะ', 'cyborg/smart-contact-lenses'),
				]),
				section('Bionics', '仿生', 'ไบโอนิก', [
					link('Overview', '概览', 'ภาพรวม', 'bionic'),
					link('Prosthetic hands', '肌电假手', 'มือเทียม', 'bionic/bionic-hands'),
					link('EMG pattern recognition', '肌电模式识别', 'การรู้จำรูปแบบ EMG', 'bionic/emg-pattern-recognition'),
					section('Bionic senses', '仿生感官', 'ประสาทสัมผัสไบโอนิก', [
						link('Cochlear implants', '人工耳蜗', 'ประสาทหูเทียม', 'bionic/cochlear-implants'),
						link('Retinal prostheses', '视网膜与视觉假体', 'จอประสาทตาเทียม', 'bionic/retinal-prostheses'),
						link('Vestibular implants', '前庭植入', 'อุปกรณ์ฝังระบบการทรงตัว', 'bionic/vestibular-implants'),
						link('Sensory feedback', '假肢感觉反馈', 'การป้อนกลับทางประสาทสัมผัส', 'bionic/sensory-feedback'),
					]),
					section('Lower-limb bionics', '下肢仿生', 'ไบโอนิกส่วนล่างของร่างกาย', [
						link('Powered legs', '动力下肢假肢', 'ขาเทียมแบบมีมอเตอร์', 'bionic/powered-lower-limb-prostheses'),
						link('Microprocessor knees', '微处理器膝关节', 'ข้อเข่าเทียมไมโครโปรเซสเซอร์', 'bionic/microprocessor-knees'),
						link('AMI surgery', 'AMI 肌神经接口', 'การผ่าตัด AMI', 'bionic/agonist-antagonist-myoneural-interface'),
						link('Exoskeletons', '外骨骼', 'โครงกระดูกกล', 'bionic/exoskeletons'),
					]),
					link('Osseointegration', '骨整合', 'การยึดกับกระดูก', 'bionic/tmr-osseointegration'),
					link('Spinal cord stimulation', '脊髓刺激治疗瘫痪', 'การกระตุ้นไขสันหลัง', 'bionic/spinal-cord-stimulation-walking'),
					link('Bionic pancreas', '仿生胰腺', 'ตับอ่อนเทียม', 'bionic/bionic-pancreas'),
					link('Functional electrical stimulation', '功能性电刺激', 'การกระตุ้นไฟฟ้าเชิงหน้าที่', 'bionic/functional-electrical-stimulation'),
					link('Supernumerary robotic limbs', '额外机械肢', 'แขนขาหุ่นยนต์เสริม', 'bionic/supernumerary-robotic-limbs'),
					link('Total artificial heart', '全人工心脏', 'หัวใจเทียมทั้งดวง', 'bionic/total-artificial-heart'),
				]),
				section('Goals', '目标', 'เป้าหมาย', [
					link('Overview', '概览', 'ภาพรวม', 'goals'),
					section('Extend', '延寿', 'ยืดสุขภาพ', [
						link('Overview', '概览', 'ภาพรวม', 'goals/longevity'),
						link('Hallmarks of aging', '衰老标志', 'เครื่องหมายของความชรา', 'goals/longevity/hallmarks-of-aging'),
						link('NIA ITP', 'NIA 干预测试计划', 'โครงการทดสอบ NIA', 'goals/longevity/nia-itp'),
						link('Blueprint case study', 'Blueprint 案例', 'Blueprint', 'goals/longevity/blueprint-bryan-johnson'),
						link('Calorie restriction (CALERIE)', '热量限制（CALERIE）', 'การจำกัดแคลอรี', 'goals/longevity/calorie-restriction'),
					]),
					link('Restore', '修复', 'ฟื้นฟู', 'goals/restore'),
					link('Enhance', '增强', 'เสริมศักยภาพ', 'goals/enhance'),
				]),
				{
					label: 'Guides',
					translations: { 'zh-CN': '导读', th: 'คู่มือ' },
					items: [
						{ label: 'Maturity', translations: { 'zh-CN': '成熟度', th: 'ความพร้อม' }, slug: 'overview/maturity' },
						{
							label: 'Closed loop',
							translations: { 'zh-CN': '闭环', th: 'วงปิด' },
							slug: 'overview/closed-loop',
						},
						{
							label: 'Concepts',
							translations: { 'zh-CN': '概念辨析', th: 'แนวคิด' },
							slug: 'overview/concepts',
						},
						{
							label: 'Evidence and safety',
							translations: { 'zh-CN': '证据与安全', th: 'หลักฐานและความปลอดภัย' },
							slug: 'overview/evidence-and-safety',
						},
						{
							label: 'EEG, AI, and a robotic arm',
							translations: { 'zh-CN': '脑电、AI 与机械臂', th: 'EEG, AI และแขนกล' },
							slug: 'overview/eeg-ai-robotic-arm',
						},
					],
				},
				{
					label: 'Reference',
					translations: { 'zh-CN': '参考', th: 'อ้างอิง' },
					items: [
						group('Companies', '公司', 'บริษัท', 'companies'),
						group('Clinical trials', '临床试验', 'การทดลองทางคลินิก', 'trials'),
						group('Studies', '研究', 'งานวิจัย', 'studies'),
						group('Vendor records', '厂商记录', 'บันทึกผู้ขาย', 'vendors'),
						group('Regulation', '法规', 'กฎระเบียบ', 'regulation'),
						group('Glossary', '术语', 'อภิธานศัพท์', 'glossary'),
						group('News', '动态', 'ข่าว', 'news'),
					],
				},
				group('About and policy', '关于与政策', 'เกี่ยวกับและนโยบาย', 'policies'),
			],
		}),
		{
			name: 'construction-headers',
			hooks: {
				'astro:build:done': ({ dir }) => {
					const headers = allowIndexing
						? '# ALLOW_INDEXING is true. Sitewide X-Robots-Tag is omitted.\n'
						: '/*\n  X-Robots-Tag: noindex, nofollow\n';
					fs.writeFileSync(new URL('_headers', dir), headers);
					const lines = Object.entries(legacyRedirects).flatMap(([from, to]) => {
						const dest = String(to).endsWith('/') ? String(to) : `${to}/`;
						return [`${from} ${dest} 301`, `${from}/ ${dest} 301`];
					});
					fs.writeFileSync(new URL('_redirects', dir), `${lines.join('\n')}\n`);
				},
			},
		},
		sitemap({
			filter: (page) => {
				const pathname = new URL(page).pathname;
				const bare = pathname.replace(/\/$/, '') || '/';
				if (Object.prototype.hasOwnProperty.call(legacyRedirects, bare)) return false;
				const slug = pathname.replace(/^\/|\/$/g, '');
				return !noindex.has(slug);
			},
			i18n: {
				defaultLocale: 'root',
				locales: {
					root: 'en',
					'zh-cn': 'zh-CN',
					th: 'th',
				},
			},
		}),
	],
});
