import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";

process.chdir(new URL("..", import.meta.url));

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
for (const [file, count] of [["src/data/services.ts", 9], ["src/data/projects.ts", 22]]) {
  assert.equal(slugs(file).length, count, `${file} count`);
  assert.equal(new Set(slugs(file)).size, count, `${file} duplicate slug`);
}
console.log("content ok");
