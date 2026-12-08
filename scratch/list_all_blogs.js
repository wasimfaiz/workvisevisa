const fs = require("fs");
const c = fs.readFileSync("lib/data.ts", "utf8");
const lines = c.split("\n");
let count = 0;
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/"?id"?:\s*"(blog-\d+)"/);
  if (m) {
    count++;
    const title = (lines[i + 1] || "").trim().replace(/^"?title"?:\s*/, "");
    const slug = (lines[i + 2] || "").trim().replace(/^"?slug"?:\s*/, "");
    const date = (lines[i + 4] || "").trim();
    console.log(`${m[1]} | ${date} | ${title.slice(0, 70)}`);
  }
}
console.log("TOTAL:", count);
