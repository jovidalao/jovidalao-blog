import assert from "node:assert/strict";
import test from "node:test";
import { addRelease, changelogNotes, isNewer, storeNotes } from "./update-releases.mjs";

const release = (version, date) => ({ app: "peelday", version, date, en: { title: "", body: "a" }, zh: { title: "", body: "b" } });

test("versions compare by number", () => {
  assert(isNewer("1.10.0", "1.9.9"));
  assert(!isNewer("1.2.3", "1.2.3"));
});

test("a stale or known version changes nothing; a new one goes on top", () => {
  const list = [release("1.2.3", "2026-12-16"), release("1.0.0", "2026-11")];
  assert.equal(addRelease(list, release("1.2.2", "2026-12-20")), list);
  assert.equal(addRelease(list, release("1.2.3", "2026-12-16")), list);
  assert.equal(addRelease(list, release("1.3.0", "2026-12-16"))[0].version, "1.3.0");
  assert.throws(() => addRelease(list, { ...release("1.3.0", "2026-12-20"), zh: { title: "", body: "" } }));
});

test("notes keep their words and lose their markup", () => {
  assert.equal(storeNotes("• One.\n\n• Two."), "One. Two.");
  const log = "# Log\n\n## 1.3.0\n\n- **A**: x\n- **B**: y\n\n## 1.2.0\n\n- **C**: z\n";
  assert.equal(changelogNotes(log, "1.3.0", "en"), "A; B.");
  assert.equal(changelogNotes(log, "1.2.0", "zh"), "C。");
  assert.equal(changelogNotes(log, "9.9.9", "en"), "");
});
