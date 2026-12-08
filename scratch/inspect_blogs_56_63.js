const fs = require("fs");
const c = fs.readFileSync("lib/data.ts", "utf8");
const lines = c.split("\n");
const targetIds = new Set([
  "blog-56",
  "blog-57",
  "blog-58",
  "blog-59",
  "blog-60",
  "blog-61",
  "blog-62",
  "blog-63",
]);

for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/"id":\s*"(blog-\d+)"/);
  if (m && targetIds.has(m[1])) {
    console.log(`\n=== ${m[1]} (line ${i + 1}) ===`);
    for (let j = 0; j < 40; j++) {
      const l = lines[i + j];
      if (!l) break;
      if (l.trim().startsWith('"content"')) {
        console.log(`${i + j + 1}: H1 -> ${l.slice(0, 220)}`);
        break;
      }
      console.log(`${i + j + 1}: ${l}`);
    }
  }
}
