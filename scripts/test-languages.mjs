/* Tests for hello-world-100-languages. No network, no runtimes needed.
 * Checks every registry entry has a real file, every file prints
 * "Hello, World!", and there are no duplicate language names.
 * Run: npm test
 */
import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";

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

const names = registry.map((l) => String(l.name || "").toLowerCase());
check("no duplicate language names", new Set(names).size === names.length);
const folders = registry.map((l) => String(l.folder || "").toLowerCase());
check("no duplicate language folders", new Set(folders).size === folders.length);
check("registry holds 100 languages", registry.length === 100, `${registry.length} entries`);

// Every folder on disk must be registered, and vice versa, so a language
// can never be added to the repo but silently missing from the gallery.
const onDisk = readdirSync("languages", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name.toLowerCase());
check(
  "every language folder is in the registry",
  onDisk.every((folder) => folders.includes(folder)),
  onDisk.filter((folder) => !folders.includes(folder)).join(", "),
);
check(
  "every registry folder exists on disk",
  folders.every((folder) => onDisk.includes(folder)),
  folders.filter((folder) => !onDisk.includes(folder)).join(", "),
);
console.log(`  languages in registry: ${registry.length}`);

for (const lang of registry) {
  const fieldsOk = ["name", "folder", "file", "run"].every(
    (field) => typeof lang[field] === "string" && lang[field].trim().length > 0,
  );
  check(`${lang.name || "(unnamed)"}: registry fields are non-empty strings`, fieldsOk);
  // Folder and file are joined into a path and a fetch URL by the gallery,
  // so they must stay plain names: no separators, no ".." traversal.
  const plainName = (value) =>
    typeof value === "string" && !/[\\/]/.test(value) && value !== "." && value !== "..";
  check(`${lang.name}: folder and file are plain names`, plainName(lang.folder) && plainName(lang.file));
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
