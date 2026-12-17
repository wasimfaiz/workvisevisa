const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");

for (const id of ["blog-18", "blog-19", "blog-24", "blog-50", "blog-56", "blog-58", "blog-60", "blog-61", "blog-62"]) {
  const regex = new RegExp(`"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{\\s*\\n\\s*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) continue;
  const contentMatch = m[0].match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const decoded = contentMatch[1].startsWith('"') ? JSON.parse(contentMatch[1]) : contentMatch[1].slice(1, -1);
  console.log(`\n=== ${id} ===`);
  const lines = decoded.split("\n");
  lines.forEach((line, idx) => {
    if (line.includes("/blogs/")) {
      console.log(`  [${idx}] ${line.slice(0, 220)}`);
    }
  });
}
