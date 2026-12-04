import Link from "next/link";
import { PEELDAY } from "@/consts";
import type { ReactNode } from "react";
import { getPeelday, getUi, localeBase, type Locale } from "@/i18n";
import { Arrow, pad, revealWords, vars } from "./Showcase";
import s from "./Showcase.module.css";
import { Icon } from "./Icon";
import p from "./PeeldayPage.module.css";
import { Art, Cutout, Instax, Stamp, Tape, Taped, vars as cssVars } from "./PeeldayStickerArt";
import { PeeldayStory, type Chapter } from "./PeeldayStory";
import st from "./PeeldayStory.module.css";
import site from "./converloop/site.module.css";

/* The library as stickers, not names: photo styles, then built-in art. Width in px, turn in degrees. */
type FeedItem = [width: number, turn: number, node: ReactNode];
const feed = (words: string): FeedItem[][] => [
	[
		[128, -5, <Stamp photo="blossom" label="2026.11.30" />],
		[116, 4, <Instax photo="capybara" title="Hobart" />],
		[122, -3, <Cutout name="icecream" />],
		[172, 3, <Taped photo="tree" />],
		[118, -4, <Cutout name="matcha" edge="rainbow" />],
		[176, 2, <Tape text={words} />],
		[114, 5, <Stamp photo="cafe" face="airmail" />],
		[110, -6, <Cutout name="coffee" edge="backing" />],
		[116, 4, <Instax photo="cat" />],
		[108, -3, <Cutout name="wallaby" edge="neon" />],
		[164, -4, <Taped photo="noodles" />],
		[112, 5, <Cutout name="plush" edge="sparkle" />],
		[118, -5, <Stamp photo="sheep" face="botanical" />],
	],
	[
		[92, -6, <Art name="weather-sunny" />],
		[108, 4, <Art name="stamp-japan" />],
		[82, 8, <Art name="flower-sakuraSprig" />],
		[62, -8, <Art name="deco-heart" />],
		[100, 3, <Art name="weather-rainbow" />],
		[104, -4, <Art name="stamp-france" />],
		[68, 10, <Art name="flower-tulipStem" />],
		[64, -6, <Art name="deco-strawberry" />],
		[94, 5, <Art name="weather-cloudy" />],
		[104, -3, <Art name="stamp-italy" />],
		[80, 6, <Art name="flower-pressedDaisy" />],
		[70, -7, <Art name="deco-bow" />],
		[88, 4, <Art name="weather-snow" />],
		[104, -5, <Art name="stamp-newzealand" />],
		[84, 7, <Art name="flower-sunflower" />],
		[66, -4, <Art name="journal-waxSeal" />],
		[72, 6, <Art name="deco-butterfly" />],
	],
];

const STEPS = [
	{ id: "pick", side: "left", screen: "maker" },
	{ id: "style", side: "left", screen: "maker" },
	{ id: "paper", side: "right", screen: "page" },
	{ id: "place", side: "right", screen: "page" },
] as const;

export function PeeldayPage({ locale }: { locale: Locale }) {
	const c = getPeelday(locale);
	const { name, legal } = getUi(locale).peelday;
	const base = localeBase(locale);
	const zh = locale === "zh";
	const mail = `mailto:${PEELDAY.contactEmail}`;
	const { hero, story } = c;
	const suffix = zh ? "，" : "";

	const appStoreButton = (
		<a className={`${site.btn} ${s.btnInk}`} href={PEELDAY.appStoreUrl} target="_blank" rel="noreferrer">
			{c.appStore}
			<Arrow />
		</a>
	);

	const kicker = (n: number, label: string) => <p className={st.kicker}><span>{pad(n)}</span>{label}</p>;

	// One phone, many chapters: each names the side the phone glides to and the screen it shows.
	const chapters: Chapter[] = [
		{
			id: "top",
			side: "right",
			screen: "page",
			node: (
				<>
					<p className={s.pill}>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img className={p.icon} src="/peelday/app-icon.png" alt="" width={24} height={24} />
						<b>{name}</b>
						<span className={s.pillSep} aria-hidden="true" />
						<span className={`${s.dot} ${p.live}`} aria-hidden="true" />
						{c.status}
					</p>
					<h1 className={st.title}>
						<span className="sr-only">
							{zh ? `${hero.lead}${hero.words[0]}${suffix}${hero.tail}` : `${hero.lead} ${hero.words[0]} ${hero.tail}`}
						</span>
						<span aria-hidden="true">
							{hero.lead}
							{zh ? null : " "}
							<span className={`${s.rotator} ${p.rotator}`}>
								{hero.words.map((word, i) => (
									<span key={word} style={vars({ "--i": i })}><mark>{word}</mark>{suffix}</span>
								))}
							</span>
							<br />
							{hero.tail}
						</span>
					</h1>
					<p className={st.lede}>
						{hero.bodyBefore}
						<mark className={s.marker}>{hero.bodyMark}</mark>
						{hero.bodyAfter}
					</p>
					<div className={`${s.actions} ${s.actionsStart}`}>
						{appStoreButton}
						<a className={`${site.btn} ${site.btnGhost}`} href="#pick">{c.howItWorks}</a>
					</div>
					<p className={s.requirement}>{c.requirement}</p>
				</>
			),
		},
		...c.make.steps.map((step, i): Chapter => ({
			...STEPS[i],
			node: (
				<>
					{kicker(i + 1, step.label)}
					<h2 className={s.h2}>{step.title}</h2>
					<p className={st.lede}>{step.body}</p>
				</>
			),
		})),
		{
			id: "wall",
			side: "left",
			screen: "wall",
			node: (
				<>
					{kicker(5, c.find.kicker)}
					<h2 className={s.h2}>{c.find.heading}</h2>
					<p className={st.lede}>{c.find.body}</p>
					<ul className={st.points}>
						{c.find.points.map((point) => (
							<li key={point.title}><b>{point.title}</b><span>{point.body}</span></li>
						))}
					</ul>
				</>
			),
		},
		{
			id: "widget",
			side: "right",
			screen: "widget",
			node: (
				<>
					{kicker(6, c.widget.kicker)}
					<h2 className={s.h2}>{c.widget.heading}</h2>
					<p className={st.lede}>{c.widget.body}</p>
					<ul className={`${site.checks} ${p.checks}`}>
						{c.widget.points.map((point) => <li key={point}>{point}</li>)}
					</ul>
				</>
			),
		},
	];

	return (
		<main className={`${p.page} ${zh ? s.zh : ""}`}>
			<div className={s.heroBackdrop} aria-hidden="true" />

			<PeeldayStory
				chapters={chapters}
				ui={{ ...story, locale }}
			/>

			{/* ---------- why ---------- */}
			<section className={s.why}>
				<div className={site.shell}>
					<p className={s.eyebrow}>{c.why.kicker}</p>
					<p className={s.whyText}>{revealWords(c.why.text, locale)}</p>
				</div>
			</section>

			{/* ---------- styles & stickers ---------- */}
			<section className={`${s.scenes} ${p.library}`}>
				<div className={site.shell}>
					<header className={`${s.headCenter} ${s.rise}`}>
						<p className={s.eyebrow}>{c.library.kicker}</p>
						<h2 className={s.h2}>{c.library.heading}</h2>
						<p className={s.lede}>{c.library.body}</p>
					</header>
				</div>

				<div className={p.feed} aria-hidden="true">
					{feed(story.sticker).map((row, r) => (
						<ul className={p.feedRow} data-row={r} key={r}>
							{[...row, ...row].map(([width, turn, node], k) => (
								<li key={k} style={cssVars({ "--w": `${width}px`, "--r": `${turn}deg` })}>{node}</li>
							))}
						</ul>
					))}
				</div>
			</section>

			{/* ---------- privacy ---------- */}
			<section className={`${s.memory} ${p.privacy}`}>
				<div className={site.shell}>
					<div className={s.memoryGrid}>
						<header className={s.rise}>
							<p className={s.eyebrow}>{c.privacy.kicker}</p>
							<h2 className={s.h2}>{c.privacy.heading}</h2>
							<p className={s.lede}>{c.privacy.body}</p>
						</header>
						<div className={s.boundary}>
							<article className={`${s.boundaryCard} ${s.boundaryKept} ${s.rise}`}>
								<h3><span aria-hidden="true">✓</span>{c.privacy.keptTitle}</h3>
								<ul>{c.privacy.kept.map((item) => <li key={item}>{item}</li>)}</ul>
							</article>
							<article className={`${s.boundaryCard} ${s.boundaryNever} ${s.rise}`}>
								<h3><span aria-hidden="true">✕</span>{c.privacy.neverTitle}</h3>
								<ul>{c.privacy.never.map((item) => <li key={item}>{item}</li>)}</ul>
							</article>
						</div>
					</div>
					<ul className={s.facts}>
						{c.privacy.facts.map((fact) => <li key={fact.text}><Icon name={fact.icon} />{fact.text}</li>)}
					</ul>
				</div>
			</section>

			{/* ---------- pricing ---------- */}
			<section className={s.pricing}>
				<div className={site.shell}>
					<header className={`${s.headCenter} ${s.rise}`}>
						<p className={s.eyebrow}>{c.pricing.kicker}</p>
						<h2 className={s.h2}>{c.pricing.heading}</h2>
						<p className={s.lede}>{c.pricing.body}</p>
					</header>
					<div className={s.plans}>
						{c.pricing.plans.map((plan) => (
							<article className={`${s.plan} ${plan.featured ? `${s.planFeatured} ${p.featured}` : ""} ${s.rise}`} key={plan.name}>
								<h3>{plan.name}</h3>
								<p className={s.planFor}>{plan.for}</p>
								<p className={s.price}><b>{plan.price}</b>{plan.unit ? <span>{plan.unit}</span> : null}</p>
								<ul className={`${site.checks} ${s.planPoints} ${p.checks}`}>
									{plan.points.map((point) => <li key={point}>{point}</li>)}
								</ul>
							</article>
						))}
					</div>
					<p className={`${s.note} ${s.noteCenter}`}>{c.pricing.note}</p>
				</div>
			</section>

			{/* ---------- faq ---------- */}
			<section className={s.faq}>
				<div className={`${site.shell} ${s.faqGrid}`}>
					<div className={s.faqAside}>
						<h2 className={s.h2}>{c.faq.heading}</h2>
						<p className={s.lede}>{c.faq.body}</p>
						<div className={`${s.actions} ${s.actionsStart}`}>
							<a className={`${site.btn} ${s.btnInk}`} href={mail}>{c.faq.email}</a>
							<Link className={`${site.btn} ${site.btnGhost}`} href={`${base}/privacy`}>{legal.privacy}</Link>
						</div>
					</div>
					<div className={s.faqList}>
						{c.faq.items.map((item, i) => (
							<details className={s.faqItem} key={item.q}>
								<summary>
									<span className={s.faqNum}>{pad(i + 1)}</span>
									<span className={s.faqQ}>{item.q}</span>
									<span className={s.faqPlus} aria-hidden="true" />
								</summary>
								<p>{item.a}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			{/* ---------- closing ---------- */}
			<section className={s.final}>
				<div className={site.shell}>
					<div className={`${s.finalCard} ${p.finalCard}`}>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img className={p.finalIcon} src="/peelday/app-icon.png" alt="" width={104} height={104} loading="lazy" />
						<h2>{c.final.heading}</h2>
						<p>{c.final.body}</p>
						<div className={s.actions}>
							{appStoreButton}
							<a className={`${site.btn} ${site.btnGhost}`} href={mail}>{c.faq.email}</a>
						</div>
					</div>
					<nav className={s.legal} aria-label={name}>
						<Link href={`${base}/privacy`}>{legal.privacy}</Link>
						<Link href={`${base}/terms`}>{legal.terms}</Link>
						<a href={mail}>{legal.contact}</a>
					</nav>
				</div>
			</section>
		</main>
	);
}
