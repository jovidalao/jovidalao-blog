/* Synced from converloopai; update with pnpm sync:converloop. */
import Link from "next/link";
import type { ReactNode } from "react";
import { CONVERLOOP, MAKER, SITE_URL } from "./consts";
import { converloopScenes, getConverloop } from "./copy";
import { localeBase, type Locale } from "@/i18n";
import s from "./ConverloopPage.module.css";
import { HeroStage } from "./HeroStage";
import { Icon } from "./Icon";
import { ShotSlot } from "./Shot";
import site from "./site.module.css";

/** The app icon's C-shaped speech loop (AppLogo/SVG in the iOS repo). */
const MARK_PATH =
	"M 972 405 C 899 295 777 240 643 240 C 420 240 241 400 241 608 C 241 700 275 780 339 843 C 356 860 360 879 350 907 L 328 975 C 318 1007 340 1023 371 1010 L 486 956 C 505 947 518 945 539 950 C 721 994 904 908 999 758 C 1026 716 1012 679 974 662 C 932 644 893 660 867 699 C 808 781 721 817 634 817 C 503 817 402 732 402 609 C 402 487 503 397 635 397 C 729 397 797 437 835 510 C 858 551 897 564 939 543 C 994 516 1012 466 972 405 Z";

const SHOT_REV = "20261129";

function Mark({ className }: { className?: string }) {
	return <svg className={className} viewBox="200 200 860 860" aria-hidden="true"><path fill="currentColor" d={MARK_PATH} /></svg>;
}

function Arrow({ down, upRight }: { down?: boolean; upRight?: boolean }) {
	if (upRight) {
		return (
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M7 17 17 7M9 7h8v8" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d={down ? "M12 5v14M6 13l6 6 6-6" : "M5 12h14M13 6l6 6-6 6"} />
		</svg>
	);
}

/** Asymmetric editorial section header (eyebrow + heading left, lead right). */
function SectionHead({ kicker, heading, body, center }: { kicker: string; heading: string; body: string; center?: boolean }) {
	return (
		<header className={`${s.head} ${center ? s.headCenter : s.headSplit}`}>
			<div>
				<p className={s.eyebrow}>{kicker}</p>
				<h2 className={s.h2}>{heading}</h2>
			</div>
			<p className={s.lede}>{body}</p>
		</header>
	);
}

/** Card caption with quiet pill chip, heading and description. */
function Copy({ icon, tag, title, body, soon }: { icon: string; tag: string; title: string; body: string; soon?: string }) {
	return (
		<div className={s.copy}>
			<span className={s.chip}>
				<Icon name={icon} />
				{tag}
				{soon ? <em className={s.soon}>{soon}</em> : null}
			</span>
			<h3>{title}</h3>
			<p>{body}</p>
		</div>
	);
}

/** Clean window frame with macOS traffic lights for privacy & backup summaries. */
function Window({ title, children }: { title: string; children: ReactNode }) {
	return (
		<div className={s.window} aria-hidden="true">
			<div className={s.windowBar}><i /><i /><i /><span>{title}</span></div>
			{children}
		</div>
	);
}

/** Real screenshot presented cleanly inside a soft editorial matte frame, clickable to inspect full size. */
function ScreenCard({
	src,
	alt,
	zoomLabel,
	tone = "sky",
	assetBase,
	priority,
}: {
	src: string;
	alt: string;
	zoomLabel: string;
	tone?: "sky" | "sand" | "mint" | "mist";
	ratio?: string;
	assetBase: string;
	priority?: boolean;
}) {
	return (
		<a className={`${s.screenFrame} ${s[`tone_${tone}`]}`} href={src} target="_blank" rel="noreferrer" aria-label={`${alt} · ${zoomLabel}`}>
			<div className={s.screenPhoneWrap}>
				<ShotSlot index="01" title={alt} frame="phone" src={src} assetBase={assetBase} priority={priority} />
			</div>
		</a>
	);
}

export function ConverloopPage({ locale, assetBase = "", officialUrl }: { locale: Locale; assetBase?: string; officialUrl?: string }) {
	const c = getConverloop(locale);
	const base = officialUrl ?? localeBase(locale);
	const zh = locale === "zh";
	const live = Boolean(CONVERLOOP.appStoreUrl);
	const shot = (device: string, name: string) => `${assetBase}/shots/${zh ? "zh" : "en"}/${device}-${name}.webp?v=${SHOT_REV}`;
	const mail = `mailto:${CONVERLOOP.contactEmail}`;
	const sceneRows = [0, 1, 2].map((row) => converloopScenes.slice(row * 18, row * 18 + 18));
	const { message: m, scenes, listen, learning, devices, models, privacy, pricing, faq } = c;
	const latest = c.changelog.releases[0];

	const jsonLd = officialUrl ? null : {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "MobileApplication",
				name: CONVERLOOP.name,
				description: c.meta.description,
				url: `${SITE_URL}${base}`,
				image: `${SITE_URL}/icon.png`,
				applicationCategory: "EducationalApplication",
				operatingSystem: "iOS 26.0 or later",
				softwareVersion: latest.version,
				installUrl: CONVERLOOP.appStoreUrl,
				offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
				author: { "@type": "Person", name: MAKER.name, url: MAKER.url },
			},
			{
				"@type": "FAQPage",
				mainEntity: faq.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
			},
		],
	};

	const primary = live ? (
		<a className={`${site.btn} ${s.btnPrimary}`} href={CONVERLOOP.appStoreUrl} target="_blank" rel="noreferrer">
			{c.appStore}
			<Arrow upRight />
		</a>
	) : (
		<a className={`${site.btn} ${s.btnPrimary}`} href="#features">
			{c.howItWorks}
			<Arrow down />
		</a>
	);
	const secondary = officialUrl
		? <a className={`${site.btn} ${site.btnGhost}`} href={officialUrl}>{c.website}<Arrow upRight /></a>
		: live ? <a className={`${site.btn} ${site.btnGhost}`} href="#features">{c.howItWorks}<Arrow down /></a> : null;

	return (
		<main className={`${s.page} ${zh ? s.zh : ""}`}>
			{jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /> : null}

			{/* ---------- hero ---------- */}
			<section className={s.hero}>
				<div className={`${site.shell} ${s.heroGrid}`}>
					<div className={s.heroCopy}>
						<p className={s.badge}>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img className={s.badgeIcon} src={`${assetBase}/icon.webp?v=20261027`} alt="" width={20} height={20} />
							<span className={s.dot} aria-hidden="true" />
							{c.status}
							<span className={s.badgeSep} aria-hidden="true" />
							<span className={s.badgeSoft}>v{latest.version} · {c.platforms}</span>
						</p>
						<h1 className={s.heroTitle}>
							{c.hero.title[0]}<br />
							{c.hero.title[1]}
						</h1>
						<p className={s.heroBody}>{c.hero.body}</p>
						<div className={s.actions}>{primary}{secondary}</div>
						<p className={s.requirement}>{c.requirement}</p>
					</div>

					<div className={s.heroShowcase}>
						<div className={s.heroPhoneBack}>
							<ShotSlot index="00" title={c.hero.homeAlt} frame="phone" src={shot("iphone", "00-home")} assetBase={assetBase} priority />
						</div>
						<div className={s.heroPhoneFront}>
							<ShotSlot index="01" title={c.hero.convAlt} frame="phone" src={shot("iphone", "01-conversation")} assetBase={assetBase} priority />
						</div>
						{/* Repeats the first stage tab below, so screen readers skip it. */}
						<p className={s.heroGlass} aria-hidden="true">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={`${assetBase}/icon.webp?v=20261027`} alt="" width={38} height={38} />
							<span><b>{c.hero.features[0].kicker}</b>{c.hero.features[0].title}</span>
						</p>
					</div>
				</div>

				{/* ---------- interactive 4-tab real-screenshot stage ---------- */}
				<div className={site.shell}>
					<HeroStage
						label={c.hero.tabs}
						items={c.hero.features.map((feature, idx) => ({
							kind: feature.kind,
							tab: feature.tab,
							kicker: feature.kicker,
							title: feature.title,
							body: feature.body,
							points: feature.points,
							preview: (
								<a className={s.stageShotLink} href={shot("iphone", feature.shot)} target="_blank" rel="noreferrer" aria-label={`${feature.alt} · ${devices.zoom}`}>
									<ShotSlot index={`0${idx + 1}`} title={feature.alt} frame="phone" src={shot("iphone", feature.shot)} assetBase={assetBase} />
								</a>
							),
						}))}
					/>
				</div>
			</section>

			{/* ---------- on every message ---------- */}
			<section className={s.section} id="features">
				<div className={site.shell}>
					<SectionHead kicker={m.kicker} heading={m.heading} body={m.body} />

					<div className={s.bento}>
						<article className={s.card}>
							<ScreenCard
								src={shot("iphone", "02-expression")}
								alt={m.explain.alt}
								zoomLabel={devices.zoom}
								tone="sky"
								ratio="9 / 11.2"
								assetBase={assetBase}
							/>
							<Copy icon="book" tag={m.explain.tag} title={m.explain.title} body={m.explain.body} />
						</article>

						<article className={s.card}>
							<ScreenCard
								src={shot("iphone", "12-reply-guide")}
								alt={m.replyGuide.alt}
								zoomLabel={devices.zoom}
								tone="sand"
								ratio="9 / 11.2"
								assetBase={assetBase}
							/>
							<Copy icon="chat" tag={m.replyGuide.tag} title={m.replyGuide.title} body={m.replyGuide.body} />
						</article>
					</div>

					<ul className={s.minis}>
						{m.items.map((item) => (
							<li key={item.title}>
								<span className={s.miniIcon}><Icon name={item.icon} /></span>
								<b>{item.title}</b>
								<p>{item.body}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* ---------- scene training ---------- */}
			<section className={`${s.section} ${s.scenes}`} id="scenes">
				<div className={site.shell}>
					<SectionHead kicker={scenes.kicker} heading={scenes.heading} body={scenes.body} />
				</div>

				<div className={s.marquee} aria-hidden="true">
					{sceneRows.map((row, r) => (
						<div className={`${s.marqueeTrack} ${r === 1 ? s.marqueeReverse : ""}`} key={r}>
							{[...row, ...row].map((scene, k) => (
								<span className={s.sceneChip} data-c={scene.c} key={k}>
									<span>{scene.e}</span>
									{zh ? scene.zh : scene.en}
								</span>
							))}
						</div>
					))}
				</div>

				<div className={`${site.shell} ${s.bento}`}>
					<article className={s.card}>
						<ScreenCard
							src={shot("iphone", "03-scene-library")}
							alt={scenes.library.alt}
							zoomLabel={devices.zoom}
							tone="mist"
							ratio="9 / 11.2"
							assetBase={assetBase}
						/>
						<Copy icon="book" tag={scenes.library.tag} title={scenes.library.title} body={scenes.library.body} />
					</article>
					<article className={s.card}>
						<ScreenCard
							src={shot("iphone", "04-scene-preview")}
							alt={scenes.forYou.alt}
							zoomLabel={devices.zoom}
							tone="mint"
							ratio="9 / 11.2"
							assetBase={assetBase}
						/>
						<Copy icon="sparkle" tag={scenes.forYou.tag} title={scenes.forYou.title} body={scenes.forYou.body} />
					</article>
				</div>
			</section>

			{/* ---------- sentence book: 4 drills ---------- */}
			<section className={s.section} id="practice">
				<div className={site.shell}>
					<SectionHead kicker={listen.kicker} heading={listen.heading} body={listen.body} />
					<div className={s.bento}>
						{listen.cards.map((card, i) => (
							<article className={s.card} key={card.tag}>
								<ScreenCard
									src={shot("iphone", card.shot)}
									alt={card.alt}
									zoomLabel={devices.zoom}
									tone={(["sky", "sand", "mint", "mist"] as const)[i % 4]}
									ratio="9 / 11.2"
									assetBase={assetBase}
								/>
								<Copy icon={card.icon} tag={card.tag} title={card.title} body={card.body} />
							</article>
						))}
					</div>
				</div>
			</section>

			{/* ---------- learning items ---------- */}
			<section className={s.section}>
				<div className={`${site.shell} ${s.split}`}>
					<div className={s.splitCopy}>
						<p className={s.eyebrow}>{learning.kicker}</p>
						<h2 className={s.h2}>{learning.heading}</h2>
						<p className={s.lede}>{learning.body}</p>
						<ul className={`${site.checks} ${s.points}`}>
							{learning.points.map((point) => <li key={point}>{point}</li>)}
						</ul>
					</div>
					<a className={`${s.learningArt} ${s.tone_sky}`} href={shot("iphone", "08-learning-detail")} target="_blank" rel="noreferrer" aria-label={`${learning.alt} · ${devices.zoom}`}>
						<div className={s.learningPhone}>
							<ShotSlot index="08" title={learning.alt} frame="phone" src={shot("iphone", "08-learning-detail")} assetBase={assetBase} />
						</div>
					</a>
				</div>
			</section>

			{/* ---------- devices ---------- */}
			<section className={s.section}>
				<div className={site.shell}>
					<SectionHead kicker={devices.kicker} heading={devices.heading} body={devices.body} />
					<div className={s.duo}>
						<article className={`${s.card} ${s.deviceCard}`}>
							<Copy icon="book" tag={devices.duo.tag} title={devices.duo.title} body={devices.duo.body} />
							<a className={s.deviceShot} href={shot("duo", "explanation")} target="_blank" rel="noreferrer" aria-label={`${devices.duo.tag} · ${devices.zoom}`}>
								<ShotSlot index="11" title={devices.duo.alt} frame="duo" src={shot("duo", "explanation")} assetBase={assetBase} />
								<span className={s.zoomHint}>{devices.zoom}<Arrow upRight /></span>
							</a>
						</article>
						<article className={`${s.card} ${s.deviceCard}`}>
							<Copy icon="list" tag={devices.mac.tag} soon={devices.mac.soon} title={devices.mac.title} body={devices.mac.body} />
							<a className={s.deviceShot} href={shot("mac", "02-home")} target="_blank" rel="noreferrer" aria-label={`${devices.mac.tag} · ${devices.zoom}`}>
								<ShotSlot index="12" title={devices.mac.alt} frame="plain" src={shot("mac", "02-home")} assetBase={assetBase} />
								<span className={s.zoomHint}>{devices.zoom}<Arrow upRight /></span>
							</a>
						</article>
					</div>
				</div>
			</section>

			{/* ---------- choose your AI & offline speech ---------- */}
			<section className={s.section} id="ai">
				<div className={site.shell}>
					<SectionHead kicker={models.kicker} heading={models.heading} body={models.body} />
					<div className={s.modelsLayout}>
						<div className={`${s.learningArt} ${s.tone_mist}`}>
							<a className={s.learningPhone} href={shot("iphone", "09-ai-services")} target="_blank" rel="noreferrer" aria-label={`${models.screenshot} · ${devices.zoom}`}>
								<ShotSlot
									index="13"
									title={zh ? "语言模型设置：Converloop AI、Apple 智能与自带 API 密钥" : "Language Model settings showing Converloop AI, Apple Intelligence and Bring Your Own Key"}
									frame="phone"
									src={shot("iphone", "09-ai-services")}
									assetBase={assetBase}
								/>
							</a>
						</div>
						<div className={s.modelChoices}>
							{models.options.map((option) => (
								<article className={`${s.card} ${s.windowCard}`} key={option.name}>
									<div className={s.windowHead}>
										<h3>{option.name}</h3>
										<span className={s.tag}>{option.tag}</span>
									</div>
									<p className={s.windowBody}>{option.body}</p>
								</article>
							))}
						</div>
					</div>
					<p className={s.note}>{models.voices}</p>
				</div>
			</section>

			{/* ---------- privacy ---------- */}
			<section className={s.section}>
				<div className={site.shell}>
					<SectionHead kicker={privacy.kicker} heading={privacy.heading} body={privacy.body} />
					<div className={s.trio}>
						{[privacy.never, privacy.kept].map((group, g) => (
							<article className={`${s.card} ${s.windowCard}`} key={group.title}>
								<div className={s.windowHead}><h3>{group.title}</h3></div>
								<Window title={group.window}>
									{group.rows.map((row) => (
										<div className={s.row} data-struck={g === 0 || undefined} key={row}>
											<Icon name={g === 0 ? "close" : "check"} />
											<span className={s.rowText}><b>{row}</b></span>
											<span className={s.rowBadge}>{group.badge}</span>
										</div>
									))}
								</Window>
							</article>
						))}
						<article className={`${s.card} ${s.windowCard}`}>
							<div className={s.windowHead}><h3>{privacy.data.title}</h3></div>
							<Window title={privacy.data.window}>
								<pre className={s.code}>{`{
  "kind": "converloop.portable-backup",
  "version": 1,
  "data": {
    "profile": { … },
    "conversations": [ … ],
    "masteryItems": [ … ]
  }
}`}</pre>
								<ul className={s.facts}>
									{privacy.data.facts.map((fact) => <li key={fact.text}><Icon name={fact.icon} />{fact.text}</li>)}
								</ul>
							</Window>
						</article>
					</div>
				</div>
			</section>

			{/* ---------- pricing ---------- */}
			<section className={s.section} id="pricing">
				<div className={site.shell}>
					<SectionHead kicker={pricing.kicker} heading={pricing.heading} body={pricing.body} center />
					<div className={s.plans}>
						{pricing.plans.map((plan) => (
							<article className={`${s.plan} ${plan.featured ? s.planFeatured : ""}`} key={plan.name}>
								<div className={s.planTop}>
									<div className={s.planHeaderRow}>
										{/* eslint-disable-next-line @next/next/no-img-element */}
										<img className={s.planIcon} src={`${assetBase}/plan-${plan.icon}.webp`} alt="" width={44} height={44} loading="lazy" />
										{plan.badge ? <span className={s.planBadge}>{plan.badge}</span> : null}
									</div>
									<h3>{plan.name}</h3>
									<p className={s.planFor}>{plan.for}</p>
									<p className={s.price}><b>{plan.price}</b><span>{plan.unit}</span></p>
								</div>
								<ul className={`${site.checks} ${s.points}`}>
									{plan.points.map((point) => <li key={point}>{point}</li>)}
								</ul>
							</article>
						))}
					</div>
					<p className={`${s.note} ${s.noteCenter}`}>{pricing.note}</p>
				</div>
			</section>

			{/* ---------- faq ---------- */}
			<section className={s.section} id="faq">
				<div className={`${site.shell} ${s.faq}`}>
					<div className={s.faqAside}>
						<h2 className={s.h2}>{faq.heading}</h2>
						<p className={s.lede}>{faq.body}</p>
						<div className={s.faqActions}>
							<a className={`${s.smallBtn} ${s.smallBtnOn}`} href={mail}><Icon name="chat" />{faq.email}</a>
							<Link className={s.smallBtn} href={`${base}/support`}>{faq.support}</Link>
						</div>
					</div>
					<div className={s.faqList}>
						{faq.items.map((item) => (
							<details className={s.faqItem} key={item.q}>
								<summary>{item.q}<span className={s.faqPlus} aria-hidden="true" /></summary>
								<p>{item.a}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			{/* ---------- closing ---------- */}
			<section className={s.final} id="download">
				<div className={site.shell}>
					<div className={s.finalCard}>
						<Mark className={s.finalMark} />
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img className={s.finalIcon} src={`${assetBase}/icon.webp?v=20261027`} alt="" width={68} height={68} loading="lazy" />
						<h2>{c.final.heading}</h2>
						<p>{c.final.body}</p>
						<div className={s.actions}>
							{live ? (
								<a className={`${site.btn} ${s.btnIvory}`} href={CONVERLOOP.appStoreUrl} target="_blank" rel="noreferrer">{c.appStore}<Arrow upRight /></a>
							) : officialUrl ? (
								<a className={`${site.btn} ${s.btnIvory}`} href={officialUrl}>{c.website}<Arrow upRight /></a>
							) : (
								<a className={`${site.btn} ${s.btnIvory}`} href="#features">{c.howItWorks}<Arrow /></a>
							)}
						</div>
					</div>
				</div>
			</section>

			<Link className={s.versionPill} href={`${base}/changelog`}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src={`${assetBase}/icon.webp?v=20261027`} alt="" width={20} height={20} />
				<b>v{latest.version}</b>{c.changelog.pill}
			</Link>
		</main>
	);
}
