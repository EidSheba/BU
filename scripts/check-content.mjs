import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";

process.chdir(`${import.meta.dirname}/..`);

const files = readdirSync("src", { recursive: true })
  .filter((f) => /\.tsx?$/.test(f))
  .map((f) => readFileSync(`src/${f}`, "utf8"));

// exact-case listing: Windows ignores case, the Linux host does not
const assets = new Set(readdirSync("public", { recursive: true }).map((f) => `/${f.replaceAll("\\", "/")}`));

const missing = files
  .flatMap((t) => [...t.matchAll(/(["'`])(?:https:\/\/umbrella\.sa|public)?(\/(?:images|videos)\/(?:(?!\1)[^\n])+?\.\w+)\1/g)])
  .map((m) => m[2])
  .filter((p) => !p.includes("${") && !assets.has(p));
assert.deepEqual([...new Set(missing)], [], "missing assets");

const slugs = (f) => [...readFileSync(f, "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
for (const [file, count] of [["src/data/services.ts", 10], ["src/data/projects.ts", 22]]) {
  assert.equal(slugs(file).length, count, `${file} count`);
  assert.equal(new Set(slugs(file)).size, count, `${file} duplicate slug`);
}
const order = slugs("src/data/projects.ts");
assert.deepEqual([order[0], order[7], order[14]], ["iec-360", "iec-expo-2024", "iec-expo-2022"], "IEC positions");
console.log("content ok");

const { buildMailto } = await import("../src/lib/mailto.ts");
const url = new URL(buildMailto({ name: "A & B", email: "a@b.co", phone: "", company: "", message: "one?\ntwo #3 مرحبا" }));
assert.equal(url.pathname, "hello@umbrella.sa");
const q = Object.fromEntries(url.search.slice(1).split("&").map((p) => p.split("=").map(decodeURIComponent)));
assert.equal(q.subject, "Website enquiry from A & B");
assert.equal(q.body, "one?\r\ntwo #3 مرحبا\r\n\r\nName: A & B\r\nEmail: a@b.co");
console.log("mailto ok");
