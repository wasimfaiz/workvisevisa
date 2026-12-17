const fs = require("fs");
const path = require("path");

const file = path.join(process.cwd(), "lib", "data.ts");
const src = fs.readFileSync(file, "utf8");

// Evaluate or extract blogPosts array cleanly by finding line of export const initialBlogPosts
const targetIds = ["blog-18", "blog-19", "blog-24", "blog-50", "blog-56", "blog-58", "blog-60", "blog-61", "blog-62", "blog-63", "blog-64", "blog-65", "blog-66", "blog-67"];

for (const id of targetIds) {
  const regex = new RegExp(`"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{\\s*\\n\\s*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) {
    console.log(id, "NOT MATCHED");
    continue;
  }
  const block = m[0];
  const slug = block.match(/"?slug"?:\s*"([^"]+)"/)?.[1];
  const metaTitle = block.match(/"?metaTitle"?:\s*"([^"]+)"/)?.[1];
  const contentMatch = block.match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const rawContent = contentMatch ? contentMatch[1] : "";
  const lines = src.slice(0, m.index).split("\n").length;
  console.log(`\n=== ${id} (starts line ${lines}) | ${slug} ===`);
  if (metaTitle) console.log(`metaTitle (${metaTitle.length}): ${metaTitle}`);
  // Print last 900 chars of content
  const decoded = rawContent.startsWith('"') ? JSON.parse(rawContent) : rawContent.slice(1, -1);
  console.log("CONTENT LENGTH:", decoded.length, "| LAST 900 CHARS:");
  console.log(decoded.slice(-900));
}
