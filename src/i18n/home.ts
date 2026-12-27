import type { Locale } from "./ui";

/**
 * Copy for the jovidalao.com home page.
 * Aligned with PopAllInOne v1.3.0, Peelday v1.2.3, and Converloop v1.2.0 (Dec 2026).
 */
const content = {
	en: {
		pill: "Hobart, Tasmania",
		bodyBefore: "I'm jovidalao, an indie developer. I build ",
		bodyMark0: "PopAllInOne",
		bodyMiddle0: ", an all-in-one macOS selection utility, ",
		bodyMark: "Peelday",
		bodyMiddle: ", a sticker diary for iPhone and iPad, and ",
		bodyMark2: "Converloop",
		bodyAfter: ", an AI partner for practising a language. None ask for an account, and your data stays on your own devices.",
		seeApps: "See the apps",
		sayHello: "Say hello",
		writing: "Read the blog",
		shots: {
			popallinoneCard: "PopAllInOne v1.3.0 Action Bar settings window showing customizable actions and live preview",
			peeldayCard: "Peelday v1.2.3 Memory Wall showing a grid of decorated diary days across the month",
			converloopCard: "Converloop v1.2.0 Bento Home showing Scene Library, Learning Activity, Sentence Book, Learning Items and live scenarios",
		},
		apps: {
			kicker: "Shipped software",
			heading: "Focused apps, built local-first.",
			body: "Tools for macOS, iPhone and iPad without account walls, feeds, or tracking.",
			popallinone: {
				status: "v1.3.0 · macOS open source",
				tagline: "All-in-one macOS selection utility for the AI era",
				body: "Select text in any app or sketch with Screen Brush for offline OCR, privacy redaction, multi-engine translation, AI queries, note clipping and sandboxed plugins right at your pointer.",
				facts: ["macOS 14+ · Native Swift", "Free · GPL-3.0", "Offline OCR · Sandboxed plugins"],
				cta: "Explore PopAllInOne",
				source: "GitHub",
			},
			peelday: {
				status: "v1.2.3 · App Store",
				tagline: "A sticker diary for iPhone and iPad",
				body: "Cut out photos on device, restyle stickers or build matching sets with face-aware framing, tidy up a page in one tap, and pinch out into a Memory Wall of every decorated day.",
				facts: ["iPhone & iPad · iOS 18+", "Free · One-time Pro unlock", "12 languages · optional iCloud sync"],
				cta: "Explore Peelday",
				store: "App Store",
			},
			converloop: {
				status: "v1.2.0 · App Store",
				tagline: "Speak freely, then practise until it sticks.",
				body: "Chat by text or voice with inline corrections, natural phrasing and reply ideas, then drill your own lines with Play, Dictation, Shadowing and Recall, backed by offline on-device speech.",
				facts: ["iPhone & iPad · iOS 26+", "7-day free trial", "4 Sentence Book drills · offline speech"],
				cta: "Explore Converloop",
				store: "App Store",
			},
		},
		about: {
			kicker: "About",
			heading: "Made by one person in Hobart.",
			body: [
				"I live in Hobart, Tasmania, and design and build these tools on my own. Every app starts with a workflow I wanted in my own daily routine.",
				"PopAllInOne brings translation, offline OCR, AI queries and sandboxed plugins to any Mac app at the pointer. Converloop grew out of how I practise English with AI, turning daily conversations into structured drills. Peelday keeps the small, meaningful moments of each day on paper without posting them to a feed.",
			],
		},
		// Newest first. Dates match App Store releases and GitHub releases.
		lately: {
			kicker: "Release log",
			heading: "Lately.",
			items: [
				{
					date: "2026-12-25",
					label: "Dec 25, 2026",
					title: "PopAllInOne 1.3.0",
					body: "Added editable AI prompt preview before sending, plugin AI routes and custom SVG icons, narrower sandbox permissions (per-port and per-folder), AI-written plugin docs, and plugin security hardening.",
				},
				{
					date: "2026-12-25",
					label: "Dec 25, 2026",
					title: "PopAllInOne 1.2.0",
					body: "First public open-source release (GPL-3.0) for macOS: selection Action Bar, single-stroke Screen Brush OCR and screenshots, automatic privacy redaction, multi-engine translation, sandboxed .paio plugins, and local AI agent bridge.",
				},
				{
					date: "2026-12-16",
					label: "Dec 16, 2026",
					title: "Peelday 1.2.3",
					body: "One-tap sticker restyling, matching multi-photo sticker sets, face-aware photo framing in frames and stamps, and Tidy Up page layout rearrangement with one-tap undo.",
				},
				{
					date: "2026-12-06",
					label: "Dec 6, 2026",
					title: "Peelday 1.2.2",
					body: "Added Italian, Brazilian Portuguese, Dutch and Swedish (12 languages total) including on-device photo text recognition, plus an emoji picker inside the text sticker editor.",
				},
				{
					date: "2026-11-28",
					label: "Nov 28, 2026",
					title: "Peelday 1.2.1",
					body: "Added Memory Wall (pinch out from any page or jump in from the calendar), swipeable months, per-page paper patterns and colors, 2 a.m. day boundary, multi-photo sticker editing with undo, illustrated empty pages, and iPad support.",
				},
				{
					date: "2026-11",
					label: "Nov 2026",
					title: "Converloop 1.2.0",
					body: "New single-canvas Bento Home with live scenarios, Recall (meaning-judged back-translation), Sentence Book with four practice drills, and on-device offline speech models (Qwen3-ASR, Parakeet and Kokoro).",
				},
				{
					date: "2026-11",
					label: "Nov 2026",
					title: "Converloop 1.1.0 & 1.1.1",
					body: "Introduced Sentence Book, Shadowing with word match, rhythm and intonation curves, Reply Ideas, and the Review Calendar.",
				},
				{
					date: "2026-10",
					label: "Oct 2026",
					title: "Converloop 1.0.1 on the App Store",
					body: "Initial iPhone and iPad release with inline corrections, contextual explanations, 54 built-in scenes and a 7-day free trial.",
				},
			],
		},
		principles: {
			kicker: "How I build",
			heading: "Four rules every app keeps.",
			body: "No dark patterns, no account walls, and clear boundaries on what stays on your device.",
			items: [
				{
					icon: "key",
					title: "No sign-up",
					popallinone: "No account, no password. Free and open source under GPL-3.0.",
					peelday: "No account, no password.",
					converloop: "No account. Converloop AI registers an anonymous device ID instead.",
				},
				{
					icon: "database",
					title: "Your data, on your device",
					popallinone: "History stays encrypted locally (AES-256-GCM); API keys live in macOS Keychain.",
					peelday: "Diary pages stay on your iPhone and iPad. iCloud sync is optional.",
					converloop: "Conversations, Sentence Book and learning records stay local. Sync uses your own iCloud.",
				},
				{
					icon: "shield",
					title: "You decide what leaves",
					popallinone: "OCR, redaction and content detection run offline; online services are only called when invoked.",
					peelday: "There is no Peelday server to upload anything to.",
					converloop: "Text goes only to the AI service you pick; local speech models run completely offline.",
				},
				{
					icon: "eye",
					title: "No ads, no tracking",
					popallinone: "No analytics, telemetry or third-party trackers.",
					peelday: "No ad networks or third-party trackers.",
					converloop: "No ad networks or third-party trackers.",
				},
			],
		},
		posts: {
			kicker: "Writing",
			heading: "Notes on learning and building.",
			all: "All posts",
		},
		hello: {
			heading: "Say hello.",
			body: "I read every email. Source code, release notes and works in progress live on GitHub.",
			email: "Email me",
		},
	},
	zh: {
		pill: "塔斯马尼亚 · 霍巴特",
		bodyBefore: "我是 jovidalao，一名独立开发者。我开发了 ",
		bodyMark0: "PopAllInOne",
		bodyMiddle0: "（AI 时代的 macOS 全能划词弹窗工具）、",
		bodyMark: "贴贴手帐",
		bodyMiddle: "（iPhone 与 iPad 贴纸手帐），以及 ",
		bodyMark2: "Converloop",
		bodyAfter: "（AI 外语陪练应用）。所有应用均无需注册账号，个人数据保存在本地设备。",
		seeApps: "查看应用",
		sayHello: "联系我",
		writing: "阅读博客",
		shots: {
			popallinoneCard: "PopAllInOne 1.3.0 动作栏设置界面，展示可自定义的动作列表与实时预览",
			peeldayCard: "贴贴手帐 1.2.3 回忆墙：一览整月每一天贴好的手帐页面",
			converloopCard: "Converloop 1.2.0 首页：场景库、学习活跃度、句子本、错题与知识点及进行中场景",
		},
		apps: {
			kicker: "已发布应用",
			// \u200b: zh headings break only at punctuation, so this is where a phone may wrap.
			heading: "专注、本地优先的\u200b独立软件。",
			body: "面向 macOS、iPhone 与 iPad，无账号门槛、无信息流、无追踪。",
			popallinone: {
				status: "v1.3.0 · macOS 开源",
				tagline: "AI 时代的 macOS 全能划词弹窗工具",
				body: "在任意应用中划选文字或使用屏幕画笔，即可在指针旁完成离线文字提取、截图隐私脱敏、多引擎翻译、AI 提问、网页归档与沙盒插件扩展。",
				facts: ["macOS 14+ · 原生 Swift", "免费开源 · GPL-3.0", "离线识别 · 沙盒插件"],
				cta: "了解 PopAllInOne",
				source: "GitHub",
			},
			peelday: {
				status: "v1.2.3 · App Store 已上架",
				tagline: "iPhone 与 iPad 上的贴纸手帐",
				body: "设备端离线照片抠图，支持灵感换装、多图协调搭配、人脸智能取景与一键整理排版，双指捏合即可展开整月回忆墙。",
				facts: ["iPhone 与 iPad · iOS 18+", "免费 · Pro 一次买断", "12 种语言 · iCloud 同步可选"],
				cta: "了解贴贴手帐",
				store: "App Store",
			},
			converloop: {
				status: "v1.2.0 · App Store 已上架",
				tagline: "开口练习，并真正练熟。",
				body: "支持文字与语音对话，即时提供行内批改、地道润色与回复思路；对话句子自动沉淀进句子本，配合精听、听写、跟读与回译四维训练及端侧离线语音模型。",
				facts: ["iPhone 与 iPad · iOS 26+", "7 天免费试用", "句子本四维练习 · 离线语音"],
				cta: "了解 Converloop",
				store: "App Store",
			},
		},
		about: {
			kicker: "关于我",
			heading: "独立设计与开发，常驻霍巴特。",
			body: [
				"我住在塔斯马尼亚的霍巴特，独立设计和开发这些工具。每款产品都源自日常工作与学习中的真实需求。",
				"PopAllInOne 把翻译、离线 OCR、AI 提问和沙盒插件整合进 macOS 划词动作栏；Converloop 脱胎于我用 AI 练英语的流程，把听说读写串成完整闭环；贴贴手帐则用于把日常片段安静留在本地纸页上，不发往任何社交动态。",
			],
		},
		lately: {
			kicker: "更新日志",
			heading: "近期发布。",
			items: [
				{
					date: "2026-12-25",
					label: "2026 年 12 月 25 日",
					title: "PopAllInOne 1.3.0",
					body: "新增发送前可编辑的 AI 提示词预览、插件接入本地或任意 AI、自定义 SVG 图标、按端口与单目录隔离的精细沙盒权限、官网插件开发文档及多项插件安全加固。",
				},
				{
					date: "2026-12-25",
					label: "2026 年 12 月 25 日",
					title: "PopAllInOne 1.2.0",
					body: "首个公开开源版本（GPL-3.0）：划词动作栏、单笔屏幕画笔离线取字与截图、自动隐私脱敏、多引擎翻译、沙盒化 .paio 插件系统与本地 AI 智能体桥接。",
				},
				{
					date: "2026-12-16",
					label: "2026 年 12 月 16 日",
					title: "贴贴手帐 1.2.3",
					body: "新增贴纸「灵感换装」、多张照片自动搭配风格套装、相框与邮票的人脸智能取景，以及支持一步撤销的「整理」重新排版功能。",
				},
				{
					date: "2026-12-06",
					label: "2026 年 12 月 6 日",
					title: "贴贴手帐 1.2.2",
					body: "新增意大利语、巴西葡萄牙语、荷兰语和瑞典语支持（共 12 种语言），同步支持照片内对应语言文字识别；文字贴纸编辑器内置 Emoji 选择器。",
				},
				{
					date: "2026-11-28",
					label: "2026 年 11 月 28 日",
					title: "贴贴手帐 1.2.1",
					body: "新增回忆墙（双指捏合或从日历进入）、左右滑动切月、每页独立纸张纹理与配色、凌晨 2 点日切、多图贴纸编辑与撤销、手绘空画布插画及 iPad 适配。",
				},
				{
					date: "2026-11",
					label: "2026 年 11 月",
					title: "Converloop 1.2.0",
					body: "全新单画布 Bento 首页与实时场景、回译练习（语义判分）、句子本四维训练，以及端侧离线语音模型（Qwen3-ASR、Parakeet 与 Kokoro）。",
				},
				{
					date: "2026-11",
					label: "2026 年 11 月",
					title: "Converloop 1.1.0 与 1.1.1",
					body: "上线句子本、带词匹配/节奏/语调曲线的跟读练习、回复思路面板与复习日历。",
				},
				{
					date: "2026-10",
					label: "2026 年 10 月",
					title: "Converloop 1.0.1 上架 App Store",
					body: "iPhone 与 iPad 版首发，带来行内批改、语境讲解、54 个内置场景与 7 天免费试用。",
				},
			],
		},
		principles: {
			kicker: "开发原则",
			heading: "每款应用遵循的\u200b四项约定。",
			body: "不设账号门槛、不接入追踪分析，明确本地与外部服务的边界。",
			items: [
				{
					icon: "key",
					title: "无需注册",
					popallinone: "无账号、无密码，采用 GPL-3.0 协议免费开源。",
					peelday: "没有账号，也没有密码。",
					converloop: "没有账号；使用 Converloop AI 时仅登记匿名设备 ID。",
				},
				{
					icon: "database",
					title: "数据存在本地",
					popallinone: "历史记录本地 AES-256-GCM 加密，密钥保存在 macOS 钥匙串。",
					peelday: "手帐页面存在你的 iPhone 与 iPad 上，iCloud 同步可选。",
					converloop: "对话、句子本和学习记录都在本机，同步走你自己的 iCloud。",
				},
				{
					icon: "shield",
					title: "对外请求透明可控",
					popallinone: "OCR、脱敏与内容识别离线完成；仅在触发在线动作时直连对应服务商。",
					peelday: "贴贴手帐没有可以上传内容的服务器。",
					converloop: "文字只发给你选的 AI 服务；端侧语音模型完全离线运行。",
				},
				{
					icon: "eye",
					title: "无广告，无追踪",
					popallinone: "不接入统计分析、遥测或第三方追踪。",
					peelday: "不接广告网络，没有第三方追踪。",
					converloop: "不接广告网络，没有第三方追踪。",
				},
			],
		},
		posts: {
			kicker: "写作",
			heading: "关于学习与构建的笔记。",
			all: "全部文章",
		},
		hello: {
			heading: "联系我。",
			body: "每封邮件我都会认真阅读。开源代码、发布记录与进行中的项目均托管在 GitHub。",
			email: "发送邮件",
		},
	},
} as const;

export function getHome(locale: Locale | string | undefined) {
	return content[locale === "zh" ? "zh" : "en"];
}
