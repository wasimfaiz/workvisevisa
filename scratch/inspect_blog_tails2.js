const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
for (const id of ["blog-56", "blog-58", "blog-60", "blog-61", "blog-62", "blog-68"]) {
  const regex = new RegExp(`"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{\\s*\\n\\s*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) { console.log(id, "NOT FOUND"); continue; }
  const block = m[0];
  const slug = block.match(/"?slug"?:\s*"([^"]+)"/)?.[1];
  const metaTitle = block.match(/"?metaTitle"?:\s*"([^"]+)"/)?.[1];
  const contentMatch = block.match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const rawContent = contentMatch ? contentMatch[1] : "";
  const decoded = rawContent.startsWith('"') ? JSON.parse(rawContent) : rawContent.slice(1, -1);
  console.log(`\n=== ${id} | ${slug} ===`);
  if (metaTitle) console.log(`metaTitle (${metaTitle.length}): ${metaTitle}`);
  console.log("LAST 650 CHARS:");
  console.log(decoded.slice(-650));
}
