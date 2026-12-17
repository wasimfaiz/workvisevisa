const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
for (const slug of [
  "dubai-residence-visa-permit-complete-guide-2026-eligibility-process-cost-official-portals",
  "gulf-work-visa-complete-guide-2026-saudi-arabia-uae-qatar-kuwait-oman-bahrain"
]) {
  const pos = src.indexOf(`"${slug}"`);
  if (pos === -1) { console.log("NOT FOUND", slug); continue; }
  const blockStart = src.lastIndexOf("{", pos);
  const nextBlog = src.indexOf('\n  {\n', pos);
  const block = src.slice(blockStart, nextBlog);
  const id = block.match(/"?id"?: "([^"]+)"/)?.[1];
  const cm = block.match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const decoded = cm[1].startsWith('"') ? JSON.parse(cm[1]) : cm[1].slice(1, -1);
  const lines = decoded.split("\n");
  console.log(`\n=== ${id} (${slug}) ===`);
  lines.forEach((l, i) => {
    if (l.includes("/blogs/uae-2-year")) console.log(`[${i}] ${l}`);
  });
}
