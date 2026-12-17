const fs = require("fs");
const path = require("path");

const content = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
const targetIds = ["blog-18", "blog-19", "blog-24", "blog-50", "blog-56", "blog-58", "blog-60", "blog-61", "blog-62", "blog-63", "blog-64", "blog-65", "blog-66", "blog-67"];

for (const id of targetIds) {
  const idx = content.indexOf(`id: "${id}"`);
  const idxJson = content.indexOf(`"id": "${id}"`);
  const pos = idx !== -1 ? idx : idxJson;
  if (pos === -1) {
    console.log(id, "NOT FOUND");
    continue;
  }
  const chunk = content.slice(pos, pos + 15000);
  const nextBlog = chunk.slice(20).search(/(\n  \{\n    "?id"?: "blog-|\n\];)/);
  const block = nextBlog !== -1 ? chunk.slice(0, nextBlog + 20) : chunk;
  const lineStart = content.slice(0, pos).split("\n").length;
  const lines = block.split("\n");
  const slugMatch = block.match(/"?slug"?:\s*"([^"]+)"/);
  const metaTitleMatch = block.match(/"?metaTitle"?:\s*"([^"]+)"/);
  const internalLinks = block.match(/\/blogs\/[a-z0-9-]+/g) || [];
  console.log(`\n=== ${id} (line ${lineStart}) | slug: ${slugMatch?.[1]} ===`);
  if (metaTitleMatch) console.log(`metaTitle (${metaTitleMatch[1].length} chars): ${metaTitleMatch[1]}`);
  console.log(`Existing /blogs/ links (${internalLinks.length}):`, [...new Set(internalLinks)]);
  console.log("Tail lines:");
  lines.slice(-14).forEach((l, i) => {
    console.log(`L${lineStart + lines.length - 14 + i}: ${l.slice(0, 180)}`);
  });
}
