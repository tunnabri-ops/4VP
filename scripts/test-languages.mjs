/* Tests for hello-world-100-languages. No network, no runtimes needed.
 * Checks every registry entry has a real file, every file prints
 * "Hello, World!", and there are no duplicate language names.
 * Run: npm test
 */
import { readFileSync, existsSync, statSync } from "node:fs";

const registry = JSON.parse(readFileSync("languages.json", "utf8"));

let passed = 0;
let failed = 0;
function check(label, cond, detail = "") {
  if (cond) {
    passed++;
    console.log(`  PASS ${label}`);
  } else {
    failed++;
    console.log(`  FAIL ${label} ${detail}`);
  }
}

const names = registry.map((l) => l.name.toLowerCase());
check("no duplicate language names", new Set(names).size === names.length);
check("registry is not empty", registry.length > 0);
console.log(`  languages in registry: ${registry.length}`);

for (const lang of registry) {
  const path = `languages/${lang.folder}/${lang.file}`;
  check(`${lang.name}: file exists`, existsSync(path), path);
  if (!existsSync(path)) continue;
  const content = readFileSync(path, "utf8");
  check(`${lang.name}: file is not empty`, content.trim().length > 0);
  check(`${lang.name}: prints Hello, World!`, content.includes("Hello, World!"), content.slice(0, 80));
  check(`${lang.name}: has a run command`, Boolean(lang.run && lang.run.length > 0));
  check(`${lang.name}: file is small (hello world, not a dump)`, statSync(path).size < 2000, `${statSync(path).size} bytes`);
}

console.log(`\n${passed} passed, ${failed} failed.`);
if (failed) process.exit(1);
