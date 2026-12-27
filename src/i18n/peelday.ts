import { latestVersion } from "@/lib/releases";
import type { Locale } from "./ui";

/**
 * Copy for the Peelday page (aligned with Peelday v1.2.3, Dec 2026).
 * Every claim is checked against ../peelday/Peelday/docs/{RELEASE_NOTES.md,APP_STORE_SUBMISSION.md}
 * and the fresh simulator captures. Retired Ticket and Washi Tape styles are omitted.
 */

const content = {
	en: {
		meta: {
			title: "Peelday · a sticker diary for iPhone and iPad",
			description:
				"Peelday turns photos, notes and emoji into stickers on your iPhone and iPad, with customizable per-page paper and a pinch-to-zoom Memory Wall. Cutouts run on device, there is no account, and iCloud sync is optional.",
		},
		status: `v${latestVersion("peelday")} · On the App Store`,
		appStore: "Download on the App Store",
		howItWorks: "See how a page happens",
		requirement: "iPhone & iPad · iOS 18 or later · Free to start",
		hero: {
			lead: "Sticker your",
			words: ["day", "trip", "date", "walk", "gig"],
			tail: "into a page.",
			bodyBefore: "A quiet visual diary for the little things. Turn photos and notes into stickers ",
			bodyMark: "right on your device",
			bodyAfter: ", pick a paper style for each day, and pinch out whenever you want to see the whole month on your Memory Wall. No account, no feed.",
		},
		why: {
			kicker: "Why Peelday?",
			text: "Your camera roll keeps everything and remembers nothing. Peelday keeps the few moments you chose: the coffee, the walk, the weather, a line you wrote, laid out on one sheet of paper that belongs to that day, so a year from now you can open it in a heartbeat.",
		},
		make: {
			steps: [
				{
					label: "Pick",
					title: "Start from photos, a note or an emoji.",
					body: "Tap + for the camera, pick up to nine photos at once from your library, add built-in weather or travel stickers, or write a line. Blank days greet you with gentle hand-drawn scenes, and Peelday only ever reads the photos you select.",
				},
				{
					label: "Style",
					title: "Give every cutout its own edge.",
					body: "Switch between Rectangle and Cutout, try a new look with one tap, or turn several photos into a matching set with face-aware framing. Pick a stamp, photo frame, colored border, film frame, rainbow, sparkle or neon.",
				},
				{
					label: "Paper",
					title: "Dress each day in its own stationery.",
					body: "Every page keeps its own paper: Dotted, Grid, Ruled, Isometric, Cross, Gingham or Blank, in one of eight colors from Cream and Kraft to Lavender and Mint. A rainy afternoon and a Sunday market do not need the same sheet.",
				},
				{
					label: "Place",
					title: "Lay the day out by hand, or tidy up in one tap.",
					body: "Drag, rotate and layer stickers freely on iPhone or iPad, or tap Tidy Up to rearrange the whole page with instant undo. Pages roll over at 2:00 a.m. so late-night entries still belong to tonight.",
				},
			],
		},
		library: {
			kicker: "Styles, paper & stamps",
			heading: "Dozens of ways to frame a moment.",
			body: "Every photo becomes a stamp, framed print or crisp cutout. Add a weather stamp or pressed flower, switch per-page paper textures, and unlock stamps from 32 countries with Pro.",
		},
		find: {
			kicker: "Calendar & Memory Wall",
			heading: "A year of pages, a pinch away.",
			body: "Swipe smoothly through months where every decorated day carries its sticker preview right on the calendar. Or pinch with two fingers on any page to zoom out into the Memory Wall and see your days side by side.",
			points: [
				{ title: "Pinch into Memory Wall", body: "Two-finger pinch from any page, or open from the calendar, to browse every decorated day in one scrollable gallery." },
				{ title: "Swipeable months & search", body: "Flip smoothly across months with sticker previews on each date, and search text stickers or captions locally on device." },
				{ title: "Night-owl friendly & safe", body: "Days roll over at 2:00 a.m. instead of midnight, and deleted stickers stay recoverable for 30 days." },
			],
		},
		widget: {
			kicker: "Home Screen & Lock Screen",
			heading: "Today's page, one glance away.",
			body: "Add Today's Stub to your Home Screen and your latest stickers sit quietly among your apps; tap it to land straight on today's page. A diary works best when it takes one tap to reach.",
			points: [
				"Small and medium widgets for the Home Screen",
				"Today's date and sticker count on the Lock Screen",
				"Capture a moment in Control Center opens the camera straight onto today",
			],
			shot: "An iPhone Home Screen with small and medium Peelday widgets showing photo cutouts and stickers",
		},
		story: {
			demo: "A Peelday page you can try",
			maker: "Make Sticker",
			wall: "Memory Wall",
			cutAgain: "Cut it out again",
			edges: { border: "Colored Border", backing: "Color Backing", rainbow: "Rainbow", neon: "Neon", sparkle: "Sparkle" },
			paper: "Paper",
			tints: { cream: "Cream", white: "White", kraft: "Kraft", butter: "Butter", blush: "Blush", lavender: "Lavender", sky: "Sky", mint: "Mint" },
			patterns: { dotted: "Dotted", grid: "Grid", ruled: "Ruled", isometric: "Isometric", cross: "Cross", gingham: "Gingham", plain: "Blank" },
			sticker: "Spring in Hobart",
			add: "Add a sticker",
			open: "Open day",
		},
		privacy: {
			kicker: "Private by default",
			heading: "There is nowhere for your diary to go.",
			body: "Peelday has no account system and no server holding your pages. Subject cutouts and diary search run entirely on your device, and the app only ever sees the photos you pick.",
			keptTitle: "Stays on your device",
			kept: [
				"Pages, paper choices, stickers and the photos you picked",
				"Text stickers and the local search index",
				"Sticker images, included in your device backup",
			],
			neverTitle: "Never happens",
			never: [
				"Signing up, signing in, or a public profile",
				"Uploading photos to cut out or process",
				"Ads, analytics SDKs or third-party tracking",
			],
			facts: [
				{ icon: "cloud", text: "iCloud sync is opt-in, through your own iCloud across iPhone & iPad" },
				{ icon: "eye", text: "Only the photos you select are read" },
				{ icon: "page", text: "Works completely offline on planes and trains" },
				{ icon: "database", text: "Clear all data from Settings at any time" },
			],
		},
		pricing: {
			kicker: "Pricing",
			heading: "Free to keep. Pro is yours for good.",
			body: "Everything you need for a page a day is free. Peelday Pro is a single lifetime unlock, never a subscription.",
			plans: [
				{
					name: "Peelday",
					price: "Free",
					unit: "",
					for: "Everything for a page a day",
					points: [
						"Photo cutout, frame, text and emoji stickers",
						"Memory Wall, swipeable calendar and search",
						"Home Screen and Lock Screen widgets",
						"Share a whole page as an image",
					],
					featured: false,
				},
				{
					name: "Peelday Pro",
					price: "One-time",
					unit: "lifetime unlock",
					for: "Full catalog, custom paper and iCloud sync",
					points: [
						"Every premium style, frame and color variant",
						"All per-page paper patterns, colors and gingham",
						"32 country stamps and the full sticker catalog",
						"iCloud sync across your iPhone and iPad",
						"Share single stickers to other apps",
						"Family Sharing for up to five people",
					],
					featured: true,
				},
			],
			note: "The exact price appears in the App Store for your region. Restore Purchases lives in Settings.",
		},
		faq: {
			heading: "Before you start, you might want to know.",
			body: "About privacy, devices and price.",
			email: "Email me",
			items: [
				{ q: "Do I need an account?", a: "No. There is nothing to sign up for or sign in to. Open the app and start today's page right away." },
				{
					q: "Are my photos uploaded anywhere?",
					a: "No. Subject cutouts and local search run on your device, and Peelday only reads the photos you pick, never the rest of your library.",
				},
				{ q: "Does it work offline?", a: "Yes. Making pages, browsing the Memory Wall and styling stickers need no connection; only optional iCloud sync and purchases do." },
				{
					q: "What happens when I switch devices or use an iPad?",
					a: "Your pages and stickers are part of your device backup. With Pro, optional iCloud sync keeps your diary in step across iPhone and iPad.",
				},
				{ q: "Can I get back something I deleted?", a: "Yes. Deleted stickers wait in Recently Deleted for 30 days, and multi-photo editing supports instant undo." },
				{
					q: "Which devices and languages?",
					a: "iPhone and iPad running iOS 18 or later (including iPhone Duo layouts). Peelday supports 12 languages: English, Simplified and Traditional Chinese, Japanese, Korean, French, German, Spanish, Italian, Brazilian Portuguese, Dutch and Swedish.",
				},
				{
					q: "What does Pro add?",
					a: "Every premium sticker style and color variant, full per-page paper patterns and colors, 32 country stamps, iCloud sync, sharing single stickers and Family Sharing, all for one one-time purchase.",
				},
			],
		},
		final: {
			heading: "Keep the little things.",
			body: "Free on the App Store for iPhone and iPad. One page a day is enough.",
		},
	},
	zh: {
		meta: {
			title: "贴贴手帐 · iPhone 与 iPad 上的贴纸手帐",
			description:
				"贴贴手帐（Peelday）在你的 iPhone 与 iPad 上把照片、文字和 Emoji 做成贴纸，支持每页独立纸张底纹与双指捏合回忆墙。抠图全在设备端完成，无需账号，iCloud 同步可选。",
		},
		status: `v${latestVersion("peelday")} · App Store 已上架`,
		appStore: "在 App Store 下载",
		howItWorks: "看看一页怎么贴",
		requirement: "iPhone 与 iPad · iOS 18 及以上 · 免费开始",
		hero: {
			lead: "把",
			words: ["今天", "旅行", "约会", "散步", "演出"],
			tail: "贴成一页。",
			bodyBefore: "记录日常小事的安静手帐。把照片和随手记变成贴纸",
			bodyMark: "全在你的设备上完成",
			bodyAfter: "，为每天挑一张喜欢的纸张底纹，双指一捏还能展开整月回忆墙。不用注册，没有信息流，也没有别人在看。",
		},
		why: {
			kicker: "为什么是贴贴手帐？",
			text: "相册什么都存，却什么都记不住。贴贴手帐只留下你挑出来的那几样：一杯咖啡、一次散步、当天的天气、一句随手写下的话，贴在属于那一天的纸页上，一年以后翻开，那一天的空气还在。",
		},
		make: {
			steps: [
				{
					label: "挑选",
					title: "从照片、一句话或一个 Emoji 开始。",
					body: "点 + 可以拍照、从相册一次挑最多九张照片、添加内置天气或旅行贴纸，或随手写一句话。空白日页有温柔的手绘插画陪伴，贴贴手帐只会读取你选中的照片。",
				},
				{
					label: "样式",
					title: "给每张抠图配好边框与质感。",
					body: "在矩形和主体抠图之间切换，支持「灵感换装」一键换风格、多张照片搭成协调套装，相框和邮票会自动保留完整人脸。提供邮票、照片相框、彩色边框、胶片画、彩虹、闪光和霓虹样式。",
				},
				{
					label: "选纸",
					title: "每一天都可以换一张专属纸张。",
					body: "每一页独立保存纸张风格：点阵、方格、横线、等距、十字、格纹或空白，再从米白、牛皮纸到薰衣草、薄荷八种纸色里挑一种。下雨的午后和热闹的周末，不必用同一张纸。",
				},
				{
					label: "摆放",
					title: "自由排版，或一键整理。",
					body: "在 iPhone 或 iPad 上自由拖动、旋转、叠放贴纸，也可以轻点「整理」一键重新排版并随时撤销。支持凌晨 2 点日切，深夜补记依然归属今天。",
				},
			],
		},
		library: {
			kicker: "样式、纸张与邮票",
			heading: "几十种方式，框住一个瞬间。",
			body: "每张照片都能变成邮票、相框照或干净的抠图。搭配天气贴纸、压花植物与每页纸张底纹，升级 Pro 还能解锁 32 个国家的旅行邮票。",
		},
		find: {
			kicker: "日历与回忆墙",
			heading: "一整年的日子，双指一捏就展开。",
			body: "左右轻滑翻阅月份，贴过贴纸的日子在日历格里直接露出缩略预览。在任意手帐页双指一捏，立刻退远进入「回忆墙」，一眼看尽一路贴下的时光。",
			points: [
				{ title: "双指捏合进入回忆墙", body: "在任意页面双指捏合，或从日历顶部直达，像翻看整本画册一样滑览所有贴过的日子。" },
				{ title: "流畅切月与本地搜索", body: "丝滑滑动切换月份，日期格内自带贴纸预览；文字贴纸与说明支持设备端离线搜索。" },
				{ title: "熬夜友好，误删无忧", body: "每天凌晨 2:00 才翻新日期，夜猫子也能从容收尾；删除的贴纸会在最近删除里保留 30 天。" },
			],
		},
		widget: {
			kicker: "主屏幕与锁定屏幕",
			heading: "今天这一页，抬眼就能看到。",
			body: "把「今日贴纸」小组件放到主屏幕，今天最新贴上的贴纸就安静待在你的应用之间；点一下直达今日页面。手帐只有足够顺手，才会每天都想打开。",
			points: ["主屏幕的小号和中号小组件", "锁定屏幕显示今天的日期与贴纸数", "控制中心的「拍下此刻」一键打开相机贴到今天"],
			shot: "iPhone 主屏幕上的小号和中号贴贴手帐小组件，展示照片抠图与贴纸",
		},
		story: {
			demo: "可以上手试的贴贴手帐页面",
			maker: "制作贴纸",
			wall: "回忆墙",
			cutAgain: "再抠一次",
			edges: { border: "彩色边框", backing: "立体底色", rainbow: "彩虹", neon: "霓虹", sparkle: "闪光" },
			paper: "纸张",
			tints: { cream: "奶油", white: "白色", kraft: "牛皮", butter: "奶黄", blush: "淡粉", lavender: "薰衣草", sky: "天蓝", mint: "薄荷" },
			patterns: { dotted: "点阵", grid: "网格", ruled: "横线", isometric: "三角点阵", cross: "十字", gingham: "格纹", plain: "空白" },
			sticker: "霍巴特的春天",
			add: "添加贴纸",
			open: "打开日期",
		},
		privacy: {
			kicker: "默认私密",
			heading: "你的手帐，没有可以上传的地方。",
			body: "贴贴手帐没有账号系统，也没有存放你页面的服务器。主体抠图与手帐搜索都在你的设备上完成，App 只能读取你主动选中的照片。",
			keptTitle: "只留在你的设备上",
			kept: ["手帐页面、纸张样式、贴纸与你选中的照片", "文字贴纸与本地搜索索引", "贴纸图片，会随设备备份一起保存"],
			neverTitle: "从来不会发生",
			never: ["注册、登录，或建立公开主页", "为了抠图或处理而上传照片", "广告、统计 SDK 或第三方追踪"],
			facts: [
				{ icon: "cloud", text: "iCloud 同步默认关闭，开启后走你自己的 iCloud 在 iPhone 与 iPad 间同步" },
				{ icon: "eye", text: "只读取你主动选中的照片" },
				{ icon: "page", text: "完全离线可用，飞机和旅途中同样顺手" },
				{ icon: "database", text: "随时可在设置里一键清除全部数据" },
			],
		},
		pricing: {
			kicker: "价格",
			heading: "免费就能记。Pro 买一次，一直是你的。",
			body: "一天一页需要的基础体验全部免费。Peelday Pro 是一次性终身解锁，永远不做订阅。",
			plans: [
				{
					name: "贴贴手帐",
					price: "免费",
					unit: "",
					for: "一天一页需要的全部",
					points: ["照片抠图、相框、文字和 Emoji 贴纸", "回忆墙、滑动月历与本地搜索", "主屏幕与锁屏小组件", "把整页导出分享成图片"],
					featured: false,
				},
				{
					name: "Peelday Pro",
					price: "一次买断",
					unit: "终身解锁",
					for: "完整样式库、定制纸张与 iCloud 同步",
					points: [
						"全部高级贴纸样式、相框与配色",
						"全部每页纸张纹理、底色与格纹纸",
						"32 个国家邮票与完整内置贴纸库",
						"iPhone 与 iPad 间的 iCloud 同步",
						"单张贴纸分享到其他应用",
						"家人共享，最多五人共用",
					],
					featured: true,
				},
			],
			note: "具体价格以你所在地区的 App Store 显示为准。「恢复购买」位于设置页内。",
		},
		faq: {
			heading: "开始之前，你可能想知道。",
			body: "关于隐私、设备和价格。",
			email: "给我写邮件",
			items: [
				{ q: "需要注册账号吗？", a: "不需要。没有任何注册或登录步骤，打开应用就能开始贴今天这一页。" },
				{ q: "我的照片会被上传吗？", a: "不会。主体抠图与本地搜索都在你的设备上完成，贴贴手帐只读取你主动挑选的照片，从不触碰相册里的其他内容。" },
				{ q: "没网能用吗？", a: "能。贴页面、看回忆墙和选样式都不需要联网，只有可选的 iCloud 同步和购买需要网络。" },
				{ q: "换设备或在 iPad 上用怎么办？", a: "页面和贴纸会随系统备份保存。解锁 Pro 后开启 iCloud 同步，就能在 iPhone 与 iPad 之间自动保持同步。" },
				{ q: "删掉的东西还能找回吗？", a: "能。删掉的贴纸会在「最近删除」里保留 30 天；多图编辑时也可以随时撤销移除。" },
				{
					q: "支持哪些设备和语言？",
					a: "支持运行 iOS 18 及以上的 iPhone 与 iPad（亦适配宽屏与折叠屏布局）。界面与照片文字识别支持 12 种语言：简体中文、繁体中文、英语、日语、韩语、法语、德语、西班牙语、意大利语、巴西葡萄牙语、荷兰语和瑞典语。",
				},
				{
					q: "Pro 多了什么？",
					a: "全部高级贴纸样式与配色、全部纸张纹理与格纹底色、32 个国家邮票、iCloud 同步、单张贴纸分享以及家人共享，买一次终身拥有。",
				},
			],
		},
		final: {
			heading: "把小事留下来。",
			body: "App Store 免费下载，支持 iPhone 与 iPad。一天一页就够了。",
		},
	},
} as const;

export function getPeelday(locale: Locale | string | undefined) {
	return content[locale === "zh" ? "zh" : "en"];
}
