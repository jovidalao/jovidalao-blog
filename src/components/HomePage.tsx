import Link from "next/link";
import type { CSSProperties } from "react";
import { BLOG_PUBLISHED, CONVERLOOP, PEELDAY, POPALLINONE, SITE_TITLE, SITE_URL } from "@/consts";
import { getHome, getUi, localeBase, type Locale } from "@/i18n";
import { releaseLog } from "@/lib/releases";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import { peeldayShots } from "@/lib/peelday-shots";
import { converloopShots } from "@/lib/converloop-shots";
import converloopIcon from "../../public/converloop/icon.webp";
import { Arrow } from "./Showcase";
import { Icon } from "./Icon";
import { Art, Cutout, Instax, Stamp, Taped } from "./PeeldayStickerArt";
import st from "./PeeldayStory.module.css";
import { StickerBoard, type Spot } from "./StickerBoard";
import { ShotSlot } from "./converloop/Shot";
import { CONVERLOOP as CONVERLOOP_APP } from "./converloop/consts";
import h from "./Home.module.css";

const PEELDAY_ICON = "/peelday/app-icon-128.png";

/** An app icon cut out as a Peelday sticker: the icon's own rounded square, with a white die-cut edge. */
const iconSticker = (src: string) => (
  // eslint-disable-next-line @next/next/no-img-element
  <span className={`${st.cutout} ${h.iconSticker}`}><img src={src} alt="" draggable={false} /></span>
);

/* A page from my Peelday diary, in widths of the page: what I make, where, and what keeps me going. */
const desk: Spot[] = [
  { key: "tree", x: 30, y: 25, w: 42, r: -5, kind: "card", node: <Taped photo="tree" /> },
  { key: "stamp", x: 78, y: 23, w: 25, r: 6, kind: "card", node: <Stamp photo="blossom" label="2026.12.25" /> },
  { key: "star", x: 48, y: 49, w: 6, r: -12, kind: "flat", node: <Art name="deco-star" /> },
  { key: "popallinone", x: 64, y: 50, w: 15, r: -7, kind: "cutout", node: iconSticker("/popallinone/app-icon.png") },
  { key: "peelday", x: 84, y: 53, w: 14, r: 8, kind: "cutout", node: iconSticker(PEELDAY_ICON) },
  { key: "converloop", x: 76, y: 71, w: 14, r: -5, kind: "cutout", node: iconSticker(converloopIcon.src) },
  { key: "wallaby", x: 24, y: 71, w: 25, r: 3, kind: "cutout", node: <Cutout name="wallaby" /> },
  { key: "instax", x: 52, y: 83, w: 21, r: -5, kind: "card", node: <Instax photo="sheep" title="Hobart" /> },
  { key: "coffee", x: 86, y: 86, w: 13, r: 9, kind: "cutout", node: <Cutout name="coffee" /> },
];

/* The Say hello card is an envelope: an airmail stamp in its corner, labelled where it was posted. */
const envelope: Spot[] = [
  { key: "stamp", x: 0, y: 0, w: 0, r: 5, kind: "card", node: <Stamp photo="cafe" face="airmail" label="HOBART · TAS" /> },
];

export async function HomePage({ locale }: { locale: Locale }) {
  const c = getHome(locale);
  const ui = getUi(locale);
  const base = localeBase(locale);
  const zh = locale === "zh";
  const greetings = [
    { lang: locale, text: zh ? "你好" : "Hello" },
    { lang: zh ? "en" : "zh", text: zh ? "Hello" : "你好" },
    { lang: "ja", text: "こんにちは" },
    { lang: "ko", text: "안녕하세요" },
    { lang: "fr", text: "Bonjour" },
    { lang: "es", text: "Hola" },
    { lang: "it", text: "Ciao" },
    { lang: "ar", text: "مرحبًا" },
  ];
  const posts = BLOG_PUBLISHED ? (await getAllPosts(locale)).slice(0, 3) : [];
  const { popallinone, peelday, converloop } = c.apps;
  const popallinoneHref = `${POPALLINONE.url}${base}`;
  const peeldayHref = `${PEELDAY.url}${base}`;
  const converloopHref = `${CONVERLOOP.subdomainUrl}${base}`;
  const facts = (items: readonly string[]) => (
    <ul className={h.facts}>{items.map(fact => <li key={fact}>{fact}</li>)}</ul>
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: SITE_TITLE, url: SITE_URL, inLanguage: ["en", "zh"] },
      {
        "@type": "Person",
        name: SITE_TITLE,
        url: `${SITE_URL}${base}`,
        jobTitle: zh ? "独立开发者" : "Indie developer",
        homeLocation: { "@type": "Place", name: "Hobart, Tasmania" },
        sameAs: ["https://github.com/jovidalao", "https://x.com/jovidalao"],
      },
    ],
  };

  return (
    <main className={zh ? h.zh : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* ---------- hello ---------- */}
      <section className={`${h.shell} ${h.hero}`}>
        <div>
          <p className={h.location}>{c.pill}</p>
          <h1 className={h.title}>
            <span className="sr-only">{greetings[0].text}</span>
            <span className={h.greetings} aria-hidden="true">
              {greetings.map((greeting, i) => (
                <span key={greeting.lang} lang={greeting.lang} dir="auto" style={{ "--i": i } as CSSProperties}>
                  {greeting.text}
                </span>
              ))}
            </span>
          </h1>
          <p className={h.intro}>
            {c.bodyBefore}
            <a className={h.productLink} href={popallinoneHref}>{c.bodyMark0}</a>
            {c.bodyMiddle0}
            <Link className={h.productLink} href={peeldayHref}>{c.bodyMark}</Link>
            {c.bodyMiddle}
            <Link className={h.productLink} href={converloopHref}>{c.bodyMark2}</Link>
            {c.bodyAfter}
          </p>
          <div className={h.actions}>
            <a className={`${h.btn} ${h.primary}`} href="#apps">{c.seeApps}<Arrow down /></a>
            <a className={h.textLink} href={`mailto:${PEELDAY.contactEmail}`}>{c.sayHello}</a>
            {BLOG_PUBLISHED ? <Link className={h.textLink} href={`${base}/blog`}>{c.writing}</Link> : null}
          </div>
        </div>

        <StickerBoard className={h.desk} spots={desk} filters />
      </section>

      {/* ---------- shipped apps ---------- */}
      <section className={h.section} id="apps">
        <div className={h.shell}>
          <header className={h.head}>
            <p className={h.eyebrow}>{c.apps.kicker}</p>
            <h2 className={h.h2}>{c.apps.heading}</h2>
            <p className={h.lede}>{c.apps.body}</p>
          </header>

          <div className={h.apps}>
            <article className={`${h.app} ${h.featured}`}>
              <div className={h.appCopy}>
                <div className={h.appHead}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/popallinone/app-icon.png" alt="" width={40} height={40} loading="lazy" />
                  <div>
                    <span>{POPALLINONE.name}</span>
                    <small>{popallinone.status}</small>
                  </div>
                </div>
                <h3>{popallinone.tagline}</h3>
                <p>{popallinone.body}</p>
                {facts(popallinone.facts)}
                <div className={h.appActions}>
                  <a className={`${h.btn} ${h.primary}`} href={popallinoneHref}>{popallinone.cta}<Arrow /></a>
                  <a className={h.textLink} href={POPALLINONE.repoUrl} target="_blank" rel="noreferrer">{popallinone.source}</a>
                </div>
              </div>
              <div className={`${h.frame} ${h.matPopallinone}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={h.macShot} src={`/popallinone/settings-${locale}.webp`} alt={c.shots.popallinoneCard} width={2032} height={1512} loading="lazy" />
              </div>
            </article>

            <article className={h.app}>
              <div className={h.appCopy}>
                <div className={h.appHead}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PEELDAY_ICON} alt="" width={40} height={40} loading="lazy" />
                  <div>
                    <span>{ui.peelday.name}</span>
                    <small>{peelday.status}</small>
                  </div>
                </div>
                <h3>{peelday.tagline}</h3>
                <p>{peelday.body}</p>
                {facts(peelday.facts)}
                <div className={h.appActions}>
                  <Link className={`${h.btn} ${h.primary}`} href={peeldayHref}>{peelday.cta}<Arrow /></Link>
                  <a className={h.textLink} href={PEELDAY.appStoreUrl} target="_blank" rel="noreferrer">{peelday.store}</a>
                </div>
              </div>
              <div className={`${h.frame} ${h.matPeelday}`}>
                <div className={h.appShot}>
                  <ShotSlot index="03" title={c.shots.peeldayCard} frame="phone" src={peeldayShots[locale].memoryWall} assetBase="/converloop" />
                </div>
              </div>
            </article>

            <article className={h.app}>
              <div className={h.appCopy}>
                <div className={h.appHead}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={converloopIcon.src} alt="" width={40} height={40} loading="lazy" />
                  <div>
                    <span>{CONVERLOOP.name}</span>
                    <small>{converloop.status}</small>
                  </div>
                </div>
                <h3>{converloop.tagline}</h3>
                <p>{converloop.body}</p>
                {facts(converloop.facts)}
                <div className={h.appActions}>
                  <Link className={`${h.btn} ${h.primary}`} href={converloopHref}>{converloop.cta}<Arrow /></Link>
                  <a className={h.textLink} href={CONVERLOOP_APP.appStoreUrl} target="_blank" rel="noreferrer">{converloop.store}</a>
                </div>
              </div>
              <div className={`${h.frame} ${h.matConverloop}`}>
                <div className={h.appShot}>
                  <ShotSlot index="04" title={c.shots.converloopCard} frame="phone" src={converloopShots[locale].home} assetBase="/converloop" />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- about ---------- */}
      <section className={h.section} id="about">
        <div className={`${h.shell} ${h.split}`}>
          <header>
            <p className={h.eyebrow}>{c.about.kicker}</p>
            <h2 className={h.h2}>{c.about.heading}</h2>
          </header>
          <div className={h.prose}>
            {c.about.body.map(text => <p key={text}>{text}</p>)}
          </div>
        </div>
      </section>

      {/* ---------- release log ---------- */}
      <section className={h.section}>
        <div className={`${h.shell} ${h.split}`}>
          <header>
            <p className={h.eyebrow}>{c.lately.kicker}</p>
            <h2 className={h.h2}>{c.lately.heading}</h2>
          </header>
          <ol className={h.log}>
            {releaseLog(locale).map(item => (
              <li key={item.title}>
                <time dateTime={item.date}>{item.label}</time>
                <div>
                  <b>{item.title}</b>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- principles ---------- */}
      <section className={h.section}>
        <div className={h.shell}>
          <header className={h.head}>
            <p className={h.eyebrow}>{c.principles.kicker}</p>
            <h2 className={h.h2}>{c.principles.heading}</h2>
            <p className={h.lede}>{c.principles.body}</p>
          </header>
          <div className={h.rules}>
            <table>
              <thead>
                <tr>
                  <td />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <th scope="col"><img src="/popallinone/app-icon.png" alt="" width={20} height={20} loading="lazy" />{POPALLINONE.name}</th>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <th scope="col"><img src={PEELDAY_ICON} alt="" width={20} height={20} loading="lazy" />{ui.peelday.name}</th>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <th scope="col"><img src={converloopIcon.src} alt="" width={20} height={20} loading="lazy" />{CONVERLOOP.name}</th>
                </tr>
              </thead>
              <tbody>
                {c.principles.items.map(item => (
                  <tr key={item.title}>
                    <th scope="row">
                      <span><Icon name={item.icon} /></span>
                      {item.title}
                    </th>
                    <td>{item.popallinone}</td>
                    <td>{item.peelday}</td>
                    <td>{item.converloop}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {posts.length ? (
        <section className={h.section}>
          <div className={h.shell}>
            <header className={h.postsHead}>
              <h2 className={h.h2}>{c.posts.heading}</h2>
              <Link className={h.textLink} href={`${base}/blog`}>{c.posts.all}<Arrow /></Link>
            </header>
            <div className={h.posts}>
              {posts.map(post => (
                <Link key={post.slug} href={`${base}/blog/${post.slug}`} className={h.post}>
                  <div>
                    <h3>{post.title}</h3>
                    {post.description ? <p>{post.description}</p> : null}
                  </div>
                  <time dateTime={post.pubDate.toISOString()}>{formatDate(post.pubDate, locale)}</time>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- contact ---------- */}
      <section className={h.final} id="contact">
        <div className={h.shell}>
          <div className={h.hello}>
            <StickerBoard className={h.envelope} spots={envelope} />
            <h2>{c.hello.heading}</h2>
            <p>{c.hello.body}</p>
            <div className={h.actions}>
              <a className={`${h.btn} ${h.ivory}`} href={`mailto:${PEELDAY.contactEmail}`}>{c.hello.email}<Arrow /></a>
              <a className={h.contactLink} href="https://github.com/jovidalao" target="_blank" rel="noreferrer">GitHub</a>
              <a className={h.contactLink} href="https://x.com/jovidalao" target="_blank" rel="noreferrer">X</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
