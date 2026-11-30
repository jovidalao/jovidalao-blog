import type { Locale } from "./ui";

/**
 * Copy for the jovidalao.com home page.
 * Aligned with Peelday v1.2.1 and Converloop v1.2.0 (Nov 2026).
 */
const content = {
	en: {
		pill: "Hobart, Tasmania",
		bodyBefore: "I'm jovidalao, an indie developer. I build ",
		bodyMark: "Peelday",
		bodyMiddle: ", a sticker diary for iPhone and iPad, and ",
		bodyMark2: "Converloop",
		bodyAfter: ", an AI partner for practising a language. Neither asks for an account, and what you create stays on your own devices.",
		seeApps: "See the apps",
		sayHello: "Say hello",
		writing: "Read the blog",
		shots: {
			peeldayHero: "Peelday v1.2.1 diary page with photo cutouts, weather stamps and text stickers on dotted cream paper",
			converloopHero: "Converloop v1.2.0 conversation with expression help, inline corrections and a natural rewrite",
			peeldayCard: "Peelday v1.2.1 Memory Wall showing a grid of decorated diary days across the month",
			converloopCard: "Converloop v1.2.0 Bento Home showing Scene Library, Learning Activity, Sentence Book, Learning Items and live scenarios",
		},
		apps: {
			kicker: "Shipped software",
			heading: "Small apps, built to stay calm.",
			body: "One keeps your days on paper, one helps you speak aloud. Both run local-first without feeds or sign-up walls.",
			peelday: {
				status: "v1.2.1 · App Store",
				tagline: "A sticker diary for iPhone and iPad",
				body: "Cut out photos on device, dress each page in dotted, grid, ruled or gingham paper, and pinch out into a Memory Wall of every decorated day.",
				facts: ["iPhone & iPad · iOS 18+", "Free · Pro is a one-time unlock", "Memory Wall · optional iCloud sync"],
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
			desktop: {
				status: "v0.1.1 · macOS open source",
				tagline: "Converloop for Desktop",
				heading: "The open-source learning workspace for macOS and Windows",
				body: "Inline corrections, an editable evidence timeline, focused lessons and your own model provider stored in local SQLite. A native Mac edition is also on the way.",
				facts: ["macOS · Windows from source", "Free · AGPL-3.0", "Records in local SQLite"],
				cta: "Source on GitHub",
				download: "Download",
			},
		},
		about: {
			kicker: "About",
			heading: "Made by one person in Hobart.",
			body: [
				"I live in Hobart, Tasmania, and build these tools on my own. Every app starts with a habit I wanted in my own daily routine.",
				"Converloop grew out of how I practise English with AI: first saved prompts, then custom skills, then a full loop for listening, speaking, reading and writing. Peelday came from wanting to keep the small, good parts of each day without posting them to a feed.",
			],
		},
		// Newest first. Dates match App Store releases and GitHub releases.
		lately: {
			kicker: "Release log",
			heading: "Lately.",
			items: [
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
				{
					date: "2026-06-29",
					label: "Jun 29, 2026",
					title: "Converloop Desktop v0.1.1",
					body: "The open-source macOS app, with inline corrections and learning records kept locally in SQLite.",
				},
			],
		},
		principles: {
			kicker: "How I build",
			heading: "Four rules every app keeps.",
			body: "No dark patterns, no account walls, and clear boundaries on what stays on your device.",
			items: [
				{ icon: "key", title: "No sign-up", peelday: "No account, no password.", converloop: "No account. Converloop AI registers an anonymous device ID instead." },
				{
					icon: "database",
					title: "Your data, on your device",
					peelday: "Diary pages stay on your iPhone and iPad. iCloud sync is optional.",
					converloop: "Conversations, Sentence Book and learning records stay local. Sync uses your own iCloud.",
				},
				{
					icon: "shield",
					title: "You decide what leaves",
					peelday: "There is no Peelday server to upload anything to.",
					converloop: "Text goes only to the AI service you pick; local speech models run completely offline.",
				},
				{ icon: "eye", title: "No ads, no tracking", peelday: "No ad networks or third-party trackers.", converloop: "No ad networks or third-party trackers." },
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
		bodyBefore: "我是 jovidalao，一名独立开发者。我做了",
		bodyMark: "贴贴手帐",
		bodyMiddle: "（iPhone 与 iPad 上的贴纸手帐），还有 ",
		bodyMark2: "Converloop",
		bodyAfter: "（陪你开口练外语的 AI 伙伴）。两款应用都不需要注册，你在里面留下的记录都存在自己的设备上。",
		seeApps: "看看这些 App",
		sayHello: "打个招呼",
		writing: "读读博客",
		shots: {
			peeldayHero: "贴贴手帐 1.2.1 页面：点阵米色纸上贴着照片抠图、天气贴纸和文字贴纸",
			converloopHero: "Converloop 1.2.0 对话页：地道表达求助、行内红绿纠错与自然润色",
			peeldayCard: "贴贴手帐 1.2.1 回忆墙：一览整月每一天贴好的手帐页面",
			converloopCard: "Converloop 1.2.0 首页：场景库、学习活跃度、句子本、错题与知识点及进行中场景",
		},
		apps: {
			kicker: "已发布的应用",
			heading: "把日常的小事，安静做好。",
			body: "一个帮你留住日子，一个陪你开口练外语。本地优先，不设账号门槛，也没有喧闹的信息流。",
			peelday: {
				status: "v1.2.1 · App Store 已上架",
				tagline: "iPhone 与 iPad 上的贴纸手帐",
				body: "在设备上直接给照片抠图、套上相框和邮票边，为每一天挑选专属纸张与底纹，双指一捏还能展开整月回忆墙。",
				facts: ["iPhone 与 iPad · iOS 18+", "免费 · Pro 一次买断", "回忆墙 · iCloud 同步可选"],
				cta: "了解贴贴手帐",
				store: "App Store",
			},
			converloop: {
				status: "v1.2.0 · App Store 已上架",
				tagline: "陪你开口，也陪你练熟。",
				body: "打字或语音畅聊，行内批改、地道润色和回复思路随手可得；聊过的句子自动进入句子本，串联精听、听写、跟读与回译四维练习，支持端侧离线语音模型。",
				facts: ["iPhone 与 iPad · iOS 26+", "7 天免费试用", "句子本四维练习 · 离线语音"],
				cta: "了解 Converloop",
				store: "App Store",
			},
			desktop: {
				status: "v0.1.1 · macOS 开源版",
				tagline: "Converloop 桌面端",
				heading: "面向 macOS 与 Windows 的开源学习工作区",
				body: "支持行内纠错、可查阅编辑的证据时间线、专项练习与自选模型服务商，记录存于本地 SQLite。原生 Mac 版也正在打磨中。",
				facts: ["macOS · Windows 可从源码运行", "免费 · AGPL-3.0", "记录存在本地 SQLite"],
				cta: "GitHub 源码",
				download: "下载",
			},
		},
		about: {
			kicker: "关于我",
			heading: "一个人在霍巴特写软件。",
			body: [
				"我住在塔斯马尼亚的霍巴特，独立设计和开发这些工具。每款应用都源自自己每天真实会用到的习惯。",
				"Converloop 脱胎于我用 AI 学英语的过程：从最初存进备忘录的提示词、到自定义技能，再到把听说读写收进同一个闭环。贴贴手帐则是想把每天那些小小的好事留在纸面上，不必发到任何社交动态里。",
			],
		},
		lately: {
			kicker: "更新日志",
			heading: "最近。",
			items: [
				{
					date: "2026-11-28",
					label: "2026 年 11 月 28 日",
					title: "贴贴手帐 1.2.1",
					body: "全新回忆墙（在任意页面双指捏合或从日历进入）、左右滑动切月、每页独立的纸张纹理与配色、凌晨 2 点日切、多图贴纸编辑与撤销、手绘空画布动画，以及 iPad 适配。",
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
				{
					date: "2026-06-29",
					label: "2026 年 6 月 29 日",
					title: "Converloop 桌面端 v0.1.1",
					body: "开源的 macOS 学习工作区，带行内纠错，学习记录保存在本地 SQLite。",
				},
			],
		},
		principles: {
			kicker: "我怎么做 App",
			heading: "每款应用都守着这四条。",
			body: "不设账号门槛、不做隐蔽追踪，清晰交代每一份数据的去向。",
			items: [
				{ icon: "key", title: "不用注册", peelday: "没有账号，也没有密码。", converloop: "没有账号。使用 Converloop AI 时仅登记匿名设备 ID。" },
				{
					icon: "database",
					title: "数据在你的设备上",
					peelday: "手帐页面存在你的 iPhone 与 iPad 上，iCloud 同步可选。",
					converloop: "对话、句子本和学习记录都在本机，同步走你自己的 iCloud。",
				},
				{
					icon: "shield",
					title: "发出去什么，由你决定",
					peelday: "贴贴手帐没有可以上传内容的服务器。",
					converloop: "文字只发给你选的 AI 服务；端侧语音模型完全离线运行。",
				},
				{ icon: "eye", title: "没有广告，没有追踪", peelday: "不接广告网络，没有第三方追踪。", converloop: "不接广告网络，没有第三方追踪。" },
			],
		},
		posts: {
			kicker: "写作",
			heading: "关于学习与构建的笔记。",
			all: "全部文章",
		},
		hello: {
			heading: "打个招呼。",
			body: "每封邮件我都会认真看。开源代码、更新记录和正在打磨的新想法都在 GitHub 上。",
			email: "给我写邮件",
		},
	},
} as const;

export function getHome(locale: Locale | string | undefined) {
	return content[locale === "zh" ? "zh" : "en"];
}
