const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");

function getContent(id) {
  const regex = new RegExp(`"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{\\s*\\n\\s*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) return null;
  const cm = m[0].match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  return cm[1].startsWith('"') ? JSON.parse(cm[1]) : cm[1].slice(1, -1);
}

const c24 = getContent("blog-24");
if (c24) {
  const lines = c24.split("\n");
  console.log("=== blog-24 Czechia lines ===");
  lines.forEach((l, i) => {
    if (/Czech/i.test(l)) console.log(`[${i}] ${l.slice(0, 200)}`);
  });
}

const c50 = getContent("blog-50");
if (c50) {
  const lines = c50.split("\n");
  console.log("\n=== blog-50 lines 210-225 ===");
  lines.slice(210, 226).forEach((l, i) => console.log(`[${210 + i}] ${l}`));
}

for (const id of ["blog-64", "blog-65", "blog-66", "blog-68"]) {
  const c = getContent(id);
  console.log(`\n=== ${id} link lines ===`);
  c.split("\n").forEach((l, i) => {
    if (l.includes("/blogs/")) console.log(`[${i}] ${l.slice(0, 200)}`);
  });
}
