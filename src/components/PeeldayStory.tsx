"use client";

/*
  One iPhone for the whole story. It starts in the hero, stays on screen while the
  chapters scroll past, glides to whichever side the text is not on, and changes
  screen with each chapter: today's page, the sticker maker, the paper picker, the
  Memory Wall and the Home Screen widget. Everything on its screen can be used.

  It follows the app's onboarding (OnboardingScenes.swift): the same page, the same
  peel, the same pinch into a two-column Memory Wall whose cards gather round the
  page as it lands. Guidance is the onboarding's too: a fingertip shows each
  gesture once, and stops for good as soon as the visitor touches the phone.
*/

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Art, Cutout, EDGES, Img, Instax, Stamp, Tape, Taped, vars, type Edge } from "./PeeldayStickerArt";
import { Slot, StickerFilters, useDrag, type Kind, type Spot } from "./StickerBoard";
import st from "./PeeldayStory.module.css";

type Screen = "page" | "maker" | "wall" | "widget";
export type Chapter = { id: string; side: "left" | "right"; screen: Screen; node: ReactNode };

const TINTS = ["cream", "white", "kraft", "butter", "blush", "lavender", "sky", "mint"] as const;
const PATTERNS = ["dotted", "grid", "ruled", "isometric", "cross", "gingham", "plain"] as const;
type Tint = (typeof TINTS)[number];
type Pattern = (typeof PATTERNS)[number];

export type StoryUi = {
	locale: string;
	demo: string;
	maker: string;
	cutAgain: string;
	edges: Record<Edge, string>;
	paper: string;
	tints: Record<Tint, string>;
	patterns: Record<Pattern, string>;
	sticker: string;
	add: string;
	open: string;
	wall: string;
};

/* Everything on the screen is in screen widths (cqw); the screen is 2622 / 1206 of them tall. */
const SCREEN_H = 217.4;

/* OnboardingHeroScene's page. */
const today = (words: string, date: string): Spot[] => [
	{ key: "tree", x: 33, y: 45, w: 54, r: -7, kind: "card", node: <Taped photo="tree" /> },
	{ key: "stamp", x: 75, y: 59, w: 42, r: 5, kind: "card", node: <Stamp photo="blossom" label={date} /> },
	{ key: "star", x: 47, y: 67, w: 12, r: -12, kind: "flat", node: <Art name="deco-star" /> },
	{ key: "australia", x: 23, y: 87, w: 32, r: -5, kind: "flat", node: <Art name="country-australia" /> },
	{ key: "icecream", x: 60, y: 106, w: 46, r: 4, kind: "cutout", node: <Cutout name="icecream" /> },
	{ key: "instax", x: 26, y: 136, w: 40, r: -6, kind: "card", node: <Instax photo="capybara" title="Hobart" /> },
	{ key: "words", x: 62, y: 166, w: 56, r: -3, kind: "text", node: <Tape text={words} /> },
];

const ADDABLE = ["deco-heart", "deco-cherry", "deco-butterfly", "flower-sakuraSprig", "deco-strawberry", "weather-sunny"];
// PeeldayWidget's WidgetCollage tables, by sticker count, as fractions of the sticker area; ASPECT is each sticker's height over width.
const MEDIUM_ANCHORS = [[[0.4, 0.52]], [[0.32, 0.5], [0.72, 0.54]], [[0.22, 0.55], [0.5, 0.42], [0.76, 0.6]], [[0.2, 0.5], [0.42, 0.4], [0.62, 0.64], [0.82, 0.44]]];
const SMALL_ANCHORS = [[[0.58, 0.6]], [[0.68, 0.38], [0.36, 0.7]], [[0.72, 0.33], [0.32, 0.7], [0.74, 0.74]], [[0.72, 0.3], [0.3, 0.7], [0.74, 0.74], [0.5, 0.52]]];
const COLLAGE_FIT = [[0.76, 0.56], [0.72, 0.46], [0.66, 0.38], [0.6, 0.32]];
const ASPECT: Record<string, number> = { made: 1.35, icecream: 1.57, stamp: 1.13, tree: 0.78 };

// Open paper on today's page, in screen widths, so a new sticker lands beside the others rather than on them.
const OPEN: [number, number][] = [[87, 99], [76, 184], [20, 171]];

/*
  The Memory Wall (DiaryOverviewView): two columns of cards under a glass title and
  month, 16 / 393 of the screen in from the sides, 12 / 393 apart. A card is its
  page cropped to its stickers, so each card here is a whole page, scaled down and
  clipped: opening one only lets go of the crop.
*/
const PAD = 4;
const GAP = 3;
const COL = (100 - PAD * 2 - GAP) / 2;
const S = COL / 100;
const TOP = 36;
const RADIUS = 3.56;
const MID = SCREEN_H / 2;
/** Today's crop: its stickers' bounds plus a margin. */
const TODAY_CROP = [18, 194] as const;

type Card = { col: 0 | 1; aspect: number; tint: Tint; pattern: Pattern; back: number; stickers: Spot[] };
type CardSticker = [key: string, x: number, y: number, w: number, r: number, kind: Kind, node: ReactNode];
/** Stickers as OnboardingMemoryWallScene places them: from the card's centre, in card widths. */
const card = (col: 0 | 1, aspect: number, tint: Tint, pattern: Pattern, back: number, stickers: CardSticker[]): Card => ({
	col, aspect, tint, pattern, back,
	stickers: stickers.map(([key, x, y, w, r, kind, node]) => ({ key, x: 50 + x * 100, y: MID + y * 100, w: w * 100, r, kind, node })),
});
const CARDS: Card[] = [
	card(1, 0.8, "sky", "ruled", 1, [["frame", 0, -0.02, 0.62, 4, "card", <Taped photo="sheep" />]]),
	card(1, 0.95, "mint", "cross", 2, [
		["sunny", -0.24, -0.22, 0.3, -6, "flat", <Art name="weather-sunny" />],
		["matcha", 0.1, 0.08, 0.5, 5, "cutout", <Cutout name="matcha" />],
	]),
	card(0, 0.72, "blush", "grid", 3, [
		["coffee", -0.08, 0, 0.42, -6, "cutout", <Cutout name="coffee" />],
		["heart", 0.3, -0.16, 0.2, 10, "flat", <Art name="deco-heart" />],
	]),
	card(1, 0.8, "butter", "gingham", 5, [
		["stamp", -0.06, -0.04, 0.44, -5, "card", <Stamp photo="cafe" face="minimal" />],
		["tulip", 0.3, 0.12, 0.2, 12, "flat", <Art name="flower-tulipStem" />],
	]),
	card(0, 0.9, "lavender", "isometric", 6, [["wallaby", 0, 0.02, 0.46, 3, "cutout", <Cutout name="wallaby" />]]),
	card(1, 1, "kraft", "dotted", 8, [
		["cloudy", -0.26, -0.26, 0.3, 6, "flat", <Art name="weather-cloudy" />],
		["pho", 0.06, 0.06, 0.56, -4, "cutout", <Cutout name="pho" />],
	]),
	card(0, 0.86, "white", "plain", 9, [
		["plush", -0.04, 0.02, 0.46, 5, "cutout", <Cutout name="plush" />],
		["berry", 0.3, -0.24, 0.18, -10, "flat", <Art name="deco-strawberry" />],
	]),
	card(1, 0.9, "sky", "grid", 10, [
		["cat", -0.02, 0, 0.5, -4, "card", <Instax photo="cat" />],
		["sakura", 0.3, 0.26, 0.24, 8, "flat", <Art name="flower-sakuraSprig" />],
	]),
];

type Rect = { l: number; t: number; h: number };
const centre = (r: Rect) => [r.l + COL / 2, r.t + r.h / 2] as const;
const inset = (top: number, bottom: number) =>
	`inset(${((top / SCREEN_H) * 100).toFixed(2)}% 0 ${(((SCREEN_H - bottom) / SCREEN_H) * 100).toFixed(2)}% 0 round ${(RADIUS / S).toFixed(2)}cqw)`;

/** Shortest column first, as OverviewLayout.columns; today's card leads the left one. */
const WALL = (() => {
	const bottoms = [TOP, TOP];
	const place = (col: 0 | 1, h: number): Rect => {
		const rect = { l: PAD + col * (COL + GAP), t: bottoms[col], h };
		bottoms[col] += h + GAP;
		return rect;
	};
	const todaySlot = place(0, (TODAY_CROP[1] - TODAY_CROP[0]) * S);
	return { today: todaySlot, cards: CARDS.map(c => place(c.col, c.aspect * COL)) };
})();

/** The scale-and-move that lays a page, cropped to top…bottom, into a slot, about the crop's centre. */
function into(slot: Rect, top: number, bottom: number) {
	const [x, y] = centre(slot);
	const cy = (top + bottom) / 2;
	return { "--tx": `${(x - 50).toFixed(2)}cqw`, "--ty": `${(y - cy).toFixed(2)}cqw`, "--cy": `${cy.toFixed(2)}cqw`, "--s": S, "--clip": inset(top, bottom) };
}
const slotVars = (r: Rect) => ({ "--l": `${r.l}cqw`, "--t": `${r.t}cqw`, "--h": `${r.h}cqw`, "--w": `${COL}cqw` });

/** The diary day turns over at 02:00, like DiaryCalendar.today(). */
function useDiaryDay(locale: string) {
	const [day, setDay] = useState<Date | null>(null);
	useEffect(() => setDay(new Date(Date.now() - 2 * 3600_000)), []);
	const tag = locale === "zh" ? "zh-CN" : "en-US";
	const back = (n: number) => (day ? new Date(day.getTime() - n * 86400_000) : null);
	const two = (n: number) => String(n).padStart(2, "0");
	return {
		pill: day?.toLocaleDateString(tag, { weekday: "short", month: "short", day: "numeric" }) ?? "",
		month: day?.toLocaleDateString(tag, { year: "numeric", month: "long" }) ?? "",
		num: day?.getDate() ?? "",
		weekday: day?.toLocaleDateString(tag, { weekday: "long" }) ?? "",
		md: day?.toLocaleDateString(tag, { month: "short", day: "numeric" }) ?? "",
		lock: day?.toLocaleDateString(tag, { weekday: "long", month: "long", day: "numeric" }) ?? "",
		short: day ? `${day.toLocaleDateString(tag, { weekday: "short" })} · ${day.toLocaleDateString(tag, { month: "short" })}` : "",
		dotted: day ? `${day.getFullYear()}.${two(day.getMonth() + 1)}.${two(day.getDate())}` : "",
		label: (n: number) => back(n)?.toLocaleDateString(tag, { day: "numeric", weekday: "short" }) ?? "",
	};
}

function Camera() {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h2.2l1.6-2.2h6.4L16.8 7H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z" />
			<circle cx="12" cy="12.8" r="3.4" />
		</svg>
	);
}

/** Fingertips as the onboarding draws them, at points in screen widths: two for a pinch. */
type Hand = { pts: [number, number][]; down: boolean; shown: boolean };
const NO_HAND: Hand = { pts: [[50, 100]], down: false, shown: false };

type MakerPhase = "photo" | "lifted" | "placed" | "style";
type WallPhase = "page" | "pinch" | "wall";

export function PeeldayStory({ chapters, ui }: { chapters: Chapter[]; ui: StoryUi }) {
	const root = useRef<HTMLDivElement>(null);
	const screenRef = useRef<HTMLDivElement>(null);
	const page = useRef<HTMLDivElement>(null);
	const wall = useRef<HTMLDivElement>(null);
	const maker = useRef<HTMLDivElement>(null);
	const [active, setActive] = useState(0);
	const [phase, setPhase] = useState<MakerPhase>("photo");
	const [run, setRun] = useState(0);
	const [edge, setEdge] = useState<Edge>("border");
	const [tint, setTint] = useState<Tint>("cream");
	const [pattern, setPattern] = useState<Pattern>("dotted");
	const [placed, setPlaced] = useState(false);
	const [added, setAdded] = useState<Spot[]>([]);
	const [wallPhase, setWallPhase] = useState<WallPhase>("page");
	const [open, setOpen] = useState<number | null>(null);
	const [hand, setHand] = useState<Hand>(NO_HAND);
	const touched = useRef(false);
	const day = useDiaryDay(ui.locale);

	const { id, side, screen } = chapters[active];
	const onPage = screen === "page";
	useDrag(page, onPage);

	// The chapter whose body crosses the reading line drives the phone.
	useEffect(() => {
		const narrow = matchMedia("(max-width: 960px)").matches;
		const io = new IntersectionObserver(entries => {
			for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.chapter));
		}, { rootMargin: narrow ? "-74% 0px -26% 0px" : "-50% 0px -50% 0px" });
		root.current?.querySelectorAll("[data-chapter]").forEach(el => io.observe(el));
		return () => io.disconnect();
	}, []);

	function addSticker() {
		setAdded(list => {
			if (list.length >= 10) return list;
			const name = ADDABLE[(list.length * 5 + Math.floor(Math.random() * 3)) % ADDABLE.length];
			return [...list, {
				key: `added-${list.length}`, fresh: true, kind: "flat",
				...(([x, y]) => ({ x: x + (Math.random() - 0.5) * 6, y: y + (Math.random() - 0.5) * 4 }))(OPEN[list.length] ?? [18 + Math.random() * 64, 40 + Math.random() * 120]),
				w: 15 + Math.random() * 6, r: Math.round((Math.random() - 0.5) * 24),
				node: <Art name={name} />,
			}];
		});
	}

	// Each chapter's scene, and the fingertip that shows it once.
	useEffect(() => {
		let alive = true;
		let visible = false;
		const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const sleep = (ms: number) => new Promise<boolean>(done => setTimeout(() => done(alive), reduced ? 0 : ms));
		const showing = () => alive && !touched.current && !reduced;
		const cleanups: (() => void)[] = [];

		/** An element's centre on the screen, in screen widths. */
		const spot = (el: Element | null | undefined): [number, number] | null => {
			const screenEl = screenRef.current;
			if (!el || !screenEl) return null;
			const s = screenEl.getBoundingClientRect();
			const r = el.getBoundingClientRect();
			const k = 100 / s.width;
			return [(r.left + r.width / 2 - s.left) * k, (r.top + r.height / 2 - s.top) * k];
		};
		const hide = () => {
			visible = false;
			setHand(h => ({ ...h, down: false, shown: false }));
		};
		/** Placed unseen first, so a fingertip lands rather than slides in. */
		const show = async (pts: [number, number][]) => {
			setHand({ pts, down: false, shown: false });
			if (!(await sleep(40))) return false;
			setHand({ pts, down: false, shown: true });
			visible = true;
			return sleep(380);
		};
		const tap = async (el: Element | null | undefined, action: () => void) => {
			const p = spot(el);
			if (!p || !showing()) return false;
			if (visible) {
				setHand({ pts: [p], down: false, shown: true });
				if (!(await sleep(460))) return false;
			} else if (!(await show([p]))) return false;
			if (!showing()) return false;
			setHand({ pts: [p], down: true, shown: true });
			action();
			if (!(await sleep(200))) return false;
			setHand({ pts: [p], down: false, shown: true });
			return sleep(260);
		};

		(async () => {
			if (id !== "wall") {
				setWallPhase("page");
				setOpen(null);
			}
			if (id === "place") setPlaced(true);

			if (id === "top") {
				if (!(await sleep(2600)) || !showing()) return;
				const slot = page.current?.querySelector<HTMLElement>('[data-key="icecream"]');
				const p = spot(slot);
				if (!slot || !p || !(await show([p])) || !showing()) return;
				// Hold, lift, carry, drop: the canvas's pickup.
				const px = (screenRef.current?.offsetWidth ?? 300) / 100;
				const dx = Number(slot.dataset.dx ?? 0) - 12 * px;
				const dy = Number(slot.dataset.dy ?? 0) + 10 * px;
				setHand({ pts: [p], down: true, shown: true });
				slot.dataset.lifted = "";
				cleanups.push(() => {
					delete slot.dataset.lifted;
					delete slot.dataset.demo;
				});
				if (!(await sleep(260))) return;
				slot.dataset.demo = "";
				slot.dataset.dx = String(dx);
				slot.dataset.dy = String(dy);
				slot.style.setProperty("--dx", `${dx}px`);
				slot.style.setProperty("--dy", `${dy}px`);
				setHand({ pts: [[p[0] - 12, p[1] + 10]], down: true, shown: true });
				if (!(await sleep(820))) return;
				delete slot.dataset.lifted;
				setHand(h => ({ ...h, down: false }));
				if (!(await sleep(320))) return;
				delete slot.dataset.demo;
				hide();
				if (!(await sleep(700)) || !showing()) return;
				if (!(await tap(page.current?.querySelector(`.${st.add}`), addSticker))) return;
			}

			if (id === "pick") {
				// OnboardingCutoutScene: the subject lifts off its photo, then lands beside it.
				setPhase("photo");
				if (!(await sleep(800))) return;
				if (showing() && run === 0) {
					if (!(await show([[45, 80]]))) return;
					setHand(h => ({ ...h, down: true }));
					if (!(await sleep(160))) return;
					hide();
				}
				setPhase("lifted");
				if (!(await sleep(750))) return;
				setPhase("placed");
			}

			if (id === "style") {
				setPhase("style");
				if (!(await sleep(1100))) return;
				const buttons = maker.current?.querySelectorAll(`.${st.edges} button`);
				if (!(await tap(buttons?.[2], () => setEdge("rainbow")))) return;
				if (!(await sleep(500))) return;
				await tap(buttons?.[3], () => setEdge("neon"));
			}

			if (id === "paper") {
				if (!(await sleep(900))) return;
				if (!(await tap(page.current?.querySelector(`.${st.tile}[data-pattern="gingham"]`), () => setPattern("gingham")))) return;
				if (!(await sleep(400))) return;
				await tap(page.current?.querySelector(`.${st.tint}[data-tint="blush"]`), () => setTint("blush"));
			}

			if (id === "wall") {
				// OnboardingMemoryWallScene: two fingertips pinch the page into its card.
				setOpen(null);
				if (reduced) return setWallPhase("wall");
				setWallPhase("page");
				const spread = (k: number): [number, number][] => [[50 - k * 100, MID + k * 130], [50 + k * 100, MID - k * 130]];
				if (!(await sleep(450)) || !(await show(spread(0.24)))) return;
				setHand({ pts: spread(0.1), down: true, shown: true });
				setWallPhase("pinch");
				if (!(await sleep(560))) return;
				setWallPhase("wall");
				hide();
				if (!(await sleep(1900)) || !showing()) return;
				if (!(await tap(wall.current?.querySelector(`[data-card="2"] .${st.leaf}`), () => setOpen(2)))) return;
				hide();
				if (!(await sleep(1700)) || !showing()) return;
				if (!(await show([[50, 110]]))) return;
				setHand(h => ({ ...h, down: true }));
				setOpen(null);
				await sleep(200);
			}
		})().finally(() => {
			if (!alive) return;
			cleanups.forEach(f => f());
			hide();
		});

		return () => {
			alive = false;
			cleanups.forEach(f => f());
			setHand(h => ({ ...h, down: false, shown: false }));
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [id, run]);

	const made: Spot = { key: "made", fresh: true, kind: "cutout", x: 82, y: 133, w: 30, r: 6, node: <Cutout name="1" edge={edge} /> };
	const stickers = [...today(ui.sticker, day.dotted), ...(placed ? [made] : []), ...added];
	const inWall = screen === "wall" && wallPhase === "wall";
	// Today's Stub lays the page's newest stickers out as WidgetCollage does: its anchors and size caps, newest largest and on top.
	const widgetArt = (medium: boolean) => {
		const shown = ["made", "icecream", "stamp", "tree"].flatMap(key => stickers.filter(s => s.key === key));
		const n = Math.min(shown.length, medium ? 4 : 3); // a fourth on the small tile would sit under the date
		const [x0, w, h] = medium ? [30.6, 59.4, 42] : [0, 42, 42];
		const [fh, fw] = medium ? COLLAGE_FIT[n - 1] : n === 1 ? [0.64, 0.7] : [0.52, 0.54];
		const anchors = (medium ? MEDIUM_ANCHORS : SMALL_ANCHORS)[n - 1];
		return shown.slice(0, n).map((s, i) => (
			<Slot key={s.key} i={i} still spot={{
				...s,
				x: x0 + w * anchors[i][0],
				y: h * anchors[i][1],
				w: Math.min(w * fw, (h * fh * [1, 0.9, 0.82, 0.74][i]) / (ASPECT[s.key] ?? 1)),
				r: s.r + (n > 1 ? [-1.5, 2.4, -2.8, 1.9][i] : 0),
			}} />
		)).reverse();
	};
	const origin = open ? centre(WALL.cards[open - 1]) : centre(WALL.today);

	const section = (chapter: Chapter, i: number) => (
		<section key={chapter.id} id={chapter.id} data-chapter={i} data-side={chapter.side} data-on={i === active || undefined} className={`${st.chapter} ${i === 0 ? st.opening : ""}`}>
			<div className={st.copy}>{chapter.node}</div>
		</section>
	);

	return (
		<div ref={root} className={st.story}>
			{section(chapters[0], 0)}

			<div className={st.layer}>
				<div
					className={st.phone}
					data-side={side}
					data-bare={screen === "maker" || screen === "widget" ? screen : undefined}
					role="group"
					aria-label={ui.demo}
					onPointerDownCapture={() => {
						touched.current = true;
						setHand(h => ({ ...h, down: false, shown: false }));
					}}
				>
					<div ref={screenRef} className={st.screen} data-screen={screen}>
						{/* the desk under the Memory Wall, a step darker than the paper */}
						<div className={st.desk} data-paper={tint} data-on={screen === "wall" || undefined}>
							<i className={st.shade} style={vars(slotVars(WALL.today))} data-on={(inWall && open !== 0) || undefined} />
						</div>

						{/* today's page */}
						<div
							ref={page}
							className={st.page}
							data-paper={tint}
							data-pattern={pattern}
							data-on={onPage || screen === "wall" || undefined}
							data-pinch={(screen === "wall" && wallPhase === "pinch") || undefined}
							data-wall={inWall || undefined}
							data-open={(inWall && open === 0) || undefined}
							inert={!onPage}
							style={vars(into(WALL.today, ...TODAY_CROP))}
						>
							<span className={st.pill}>{day.pill}</span>
							{stickers.map((spot, i) => <Slot key={spot.key} spot={spot} i={i} />)}
							<button type="button" className={st.add} onClick={addSticker} aria-label={ui.add} title={ui.add}>
								<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
							</button>

							<div className={st.sheet} data-on={id === "paper" || undefined} inert={id !== "paper"}>
								<p>{ui.paper}<b>Pro</b></p>
								<div className={st.tiles}>
									{PATTERNS.map(name => (
										<button key={name} type="button" className={st.tile} data-paper={tint} data-pattern={name} aria-pressed={pattern === name} aria-label={ui.patterns[name]} title={ui.patterns[name]} onClick={() => setPattern(name)} />
									))}
								</div>
								<div className={st.tints}>
									{TINTS.map(name => (
										<button key={name} type="button" className={st.tint} data-tint={name} aria-pressed={tint === name} aria-label={ui.tints[name]} title={ui.tints[name]} onClick={() => setTint(name)} />
									))}
								</div>
							</div>
						</div>

						{/* the sticker maker: the subject lifts off its photo, lands beside it, then takes an edge */}
						<div ref={maker} className={st.maker} data-on={screen === "maker" || undefined} data-phase={phase} inert={screen !== "maker"}>
							<p className={st.makerTitle}>{ui.maker}</p>
							<button type="button" className={st.photo} onClick={() => setRun(n => n + 1)} aria-label={ui.cutAgain} title={ui.cutAgain} tabIndex={id === "pick" ? 0 : -1}>
								<Img name="photo-1.webp" />
							</button>
							<div className={st.lift}>
								<Cutout name="1" edge={edge} />
							</div>
							<div className={st.edges}>
								<p>{ui.edges[edge]}</p>
								<div>
									{EDGES.map(name => (
										<button key={name} type="button" data-edge={name} aria-pressed={edge === name} aria-label={ui.edges[name]} title={ui.edges[name]} onClick={() => setEdge(name)} tabIndex={id === "style" ? 0 : -1}>
											<Img name="cutout-1.webp" />
										</button>
									))}
								</div>
							</div>
						</div>

						{/* the Memory Wall: today's page lands in the first card, the other days gather round it */}
						<div ref={wall} className={st.wall} data-on={screen === "wall" || undefined} data-in={inWall || undefined} data-open={open ?? undefined} inert={screen !== "wall"}>
							{WALL.cards.map((slot, i) => {
								const c = CARDS[i];
								const [x, y] = centre(slot);
								const dx = x - origin[0];
								const dy = y - origin[1];
								const dist = Math.max(1, Math.hypot(dx, dy));
								// Nearest first, as the real wall does.
								const delay = Math.min(0.16, dist / 400);
								const top = MID - (c.aspect * 100) / 2;
								return (
									<button
										key={i}
										type="button"
										className={st.card}
										data-card={i + 1}
										data-open={open === i + 1 || undefined}
										style={vars({ ...slotVars(slot), "--ox": `${x}cqw`, "--oy": `${y}cqw`, "--px": `${((dx / dist) * 5).toFixed(2)}cqw`, "--py": `${((dy / dist) * 5).toFixed(2)}cqw`, "--din": `${delay.toFixed(3)}s`, "--dout": `${(delay * 0.4).toFixed(3)}s` })}
										onClick={() => setOpen(o => (o === i + 1 ? null : i + 1))}
										aria-label={`${ui.open} ${day.label(c.back)}`}
									>
										<i className={st.shade} />
										<span className={st.leaf} data-paper={c.tint} data-pattern={c.pattern} style={vars(into(slot, top, top + c.aspect * 100))}>
											{c.stickers.map((s, k) => <Slot key={s.key} spot={s} i={k} still />)}
										</span>
										<span className={st.day} data-tint={c.tint}>{day.label(c.back)}</span>
									</button>
								);
							})}
							<span className={`${st.day} ${st.todayDay}`} data-tint={tint} style={vars(slotVars(WALL.today))}>{day.label(0)}</span>
							<button
								type="button"
								className={st.today}
								data-open={open === 0 || undefined}
								style={vars(slotVars(WALL.today))}
								onClick={() => setOpen(o => (o === 0 ? null : 0))}
								aria-label={`${ui.open} ${day.label(0)}`}
							/>
							<div className={st.wallBar} aria-hidden="true">
								<span>{ui.wall}</span>
								<i />
							</div>
							<p className={st.month}><span>{day.month}</span></p>
						</div>

						{/* Today's Stub: the medium and small Home Screen widgets, and the Lock Screen with its widget and the camera control, showing this page */}
						<div className={st.widgets} data-on={screen === "widget" || undefined} aria-hidden="true">
							<div className={`${st.stub} ${st.medium}`}>
								<b>{day.num}</b>
								<span>{day.weekday}<br />{day.month}</span>
								<span className={st.count}><i />{stickers.length}</span>
								<span className={st.camera}><Camera /></span>
								{widgetArt(true)}
							</div>
							<div className={`${st.stub} ${st.small}`}>
								<b>{day.num}</b>
								<span>{day.short}</span>
								{widgetArt(false)}
							</div>
							<div className={st.lock}>
								<span className={st.lockDate}>{day.lock}</span>
								<b>9:41</b>
								<span className={st.accessory}>
									<span>{day.weekday}<b>{day.md}</b></span>
									<span className={st.count}><i />{stickers.length}</span>
								</span>
								<span className={st.control}><Camera /></span>
							</div>
						</div>

						<div className={st.status} aria-hidden="true">
							<span>9:41</span>
							<i />
						</div>

						{[0, 1].map(k => (
							<span
								key={k}
								className={st.finger}
								aria-hidden="true"
								data-shown={(hand.shown && k < hand.pts.length) || undefined}
								data-down={hand.down || undefined}
								style={vars({ "--x": `${(hand.pts[k] ?? hand.pts[0])[0]}cqw`, "--y": `${(hand.pts[k] ?? hand.pts[0])[1]}cqw` })}
							/>
						))}
					</div>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img className={st.bezel} src="/converloop/devices/iphone-16-pro-black-titanium.webp" alt="" aria-hidden="true" width={1080} height={2208} />
				</div>

				<svg className={st.filters} aria-hidden="true" focusable="false">
					<StickerFilters />
				</svg>
			</div>

			{chapters.slice(1).map((chapter, i) => section(chapter, i + 1))}
		</div>
	);
}
