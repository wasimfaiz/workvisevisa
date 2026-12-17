const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");

const ids = [
  "blog-18", "blog-19", "blog-24", "blog-50",
  "blog-56", "blog-58", "blog-60", "blog-61", "blog-62",
  "blog-64", "blog-65", "blog-66", "blog-67", "blog-68"
];

for (const id of ids) {
  const regex = new RegExp(`"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{\\s*\\n\\s*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) continue;
  const block = m[0];
  const slug = block.match(/"?slug"?:\s*"([^"]+)"/)?.[1];
  const links = [...new Set(block.match(/\/blogs\/[a-z0-9-]+/g) || [])];
  console.log(`${id} (${slug}): ${links.length} links ->`, links);
}
