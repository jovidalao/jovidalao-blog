import enCalendar from "../../public/peelday/en/calendar.webp";
import enEmpty from "../../public/peelday/en/empty.webp";
import enMaker from "../../public/peelday/en/maker.webp";
import enMemoryWall from "../../public/peelday/en/memory-wall.webp";
import enPage from "../../public/peelday/en/page.webp";
import enPaper from "../../public/peelday/en/paper.webp";
import enWidget from "../../public/peelday/en/widget.webp";

import zhCalendar from "../../public/peelday/zh/calendar.webp";
import zhEmpty from "../../public/peelday/zh/empty.webp";
import zhMaker from "../../public/peelday/zh/maker.webp";
import zhMemoryWall from "../../public/peelday/zh/memory-wall.webp";
import zhPage from "../../public/peelday/zh/page.webp";
import zhPaper from "../../public/peelday/zh/paper.webp";
import zhWidget from "../../public/peelday/zh/widget.webp";

// Next.js gives static imports content-hashed URLs, so updated v1.2.1 captures bypass old caches.
export const peeldayShots = {
	en: {
		calendar: enCalendar.src,
		empty: enEmpty.src,
		maker: enMaker.src,
		memoryWall: enMemoryWall.src,
		page: enPage.src,
		paper: enPaper.src,
		widget: enWidget.src,
	},
	zh: {
		calendar: zhCalendar.src,
		empty: zhEmpty.src,
		maker: zhMaker.src,
		memoryWall: zhMemoryWall.src,
		page: zhPage.src,
		paper: zhPaper.src,
		widget: zhWidget.src,
	},
} as const;
