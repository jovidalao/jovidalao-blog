import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

// Adds newly published app versions to src/data/releases.json, using the release
// notes already written for the App Store and for PopAllInOne's changelogs.
const file = new URL("../src/data/releases.json", import.meta.url);
const popallinone = "jovidalao/popallinone";
const storeApps = [
  { app: "peelday", id: "6774051647", names: { en: "Peelday", zh: "贴贴手帐" } },
  { app: "converloop", id: "6788364286", names: { en: "Converloop", zh: "Converloop" } },
];

/** True when a is a later version than b. The store API can briefly serve an older one. */
export function isNewer(a, b) {
  return a.localeCompare(b, "en", { numeric: true }) > 0;
}

/** App Store notes: join the lines and drop their bullets. */
export function storeNotes(text) {
  return text.split("\n").map(line => line.replace(/^\s*[•·*-]\s*/, "").trim()).filter(Boolean).join(" ");
}

/** The first five bold headings of a version's changelog section; the full list is on GitHub. */
export function changelogNotes(changelog, version, locale) {
  const section = changelog.split(/^## /m).find(part => part.split(/\s/, 1)[0] === version) ?? "";
  const headings = [...section.matchAll(/^- \*\*(.+?)\*\*/gm)].map(match => match[1]).slice(0, 5);
  if (headings.length) return locale === "zh" ? `${headings.join("；")}。` : `${headings.join("; ")}.`;
  return storeNotes(section.split("\n").slice(1).join("\n")).slice(0, 300);
}

/** Newest first; an entry goes above older ones of the same date. */
export function addRelease(releases, release) {
  const current = releases.find(item => item.app === release.app);
  if (current && !isNewer(release.version, current.version)) return releases;
  if (!/^\d+(\.\d+)+$/.test(release.version) || !/^\d{4}-\d\d-\d\d$/.test(release.date) || !release.en.body || !release.zh.body) {
    throw new Error(`Incomplete release data: ${JSON.stringify(release)}`);
  }
  return [release, ...releases].sort((a, b) => b.date.localeCompare(a.date));
}

async function get(url, headers = {}) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return response;
}

async function storeRelease({ app, id, names }) {
  const lookup = async lang => {
    const { results } = await (await get(`https://itunes.apple.com/lookup?id=${id}&country=us&lang=${lang}`)).json();
    if (!results?.length) throw new Error(`The App Store returned nothing for ${app}`);
    return results[0];
  };
  const [en, zh] = await Promise.all([lookup("en_us"), lookup("zh_cn")]);
  if (en.version !== zh.version) throw new Error(`${app} is still rolling out: ${en.version} and ${zh.version}`);
  const entry = (locale, item) => ({ title: `${names[locale]} ${item.version}`, body: storeNotes(item.releaseNotes ?? "") });
  return { app, version: en.version, date: en.currentVersionReleaseDate.slice(0, 10), en: entry("en", en), zh: entry("zh", zh) };
}

async function githubRelease() {
  const token = process.env.GITHUB_TOKEN;
  const latest = await (await get(`https://api.github.com/repos/${popallinone}/releases/latest`, token ? { authorization: `Bearer ${token}` } : {})).json();
  const version = latest.tag_name.replace(/^v/, "");
  const entry = async (locale, name) => ({
    title: `PopAllInOne ${version}`,
    body: changelogNotes(await (await get(`https://raw.githubusercontent.com/${popallinone}/${latest.tag_name}/${name}`)).text(), version, locale),
  });
  return { app: "popallinone", version, date: latest.published_at.slice(0, 10), en: await entry("en", "CHANGELOG.md"), zh: await entry("zh", "CHANGELOG.zh-CN.md") };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const before = JSON.parse(await readFile(file, "utf8"));
  let releases = before;
  // One app's failure must not hold back the others, but the run still reports it.
  for (const result of await Promise.allSettled([githubRelease(), ...storeApps.map(storeRelease)])) {
    try {
      if (result.status === "rejected") throw result.reason;
      releases = addRelease(releases, result.value);
    } catch (error) {
      console.log(`::error::${error.message}`);
      process.exitCode = 1;
    }
  }
  const added = releases.filter(item => !before.includes(item));
  if (added.length) await writeFile(file, `${JSON.stringify(releases, null, 2)}\n`);
  console.log(added.length ? `Added ${added.map(item => item.en.title).join(", ")}` : "No new releases.");
}
