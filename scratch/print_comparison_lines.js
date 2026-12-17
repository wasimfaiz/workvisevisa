const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
for (const [id, idx] of [["blog-24", 371], ["blog-64", 51], ["blog-65", 51], ["blog-66", 52], ["blog-68", 53]]) {
  const regex = new RegExp(`"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{\\s*\\n\\s*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  const cm = m[0].match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const decoded = cm[1].startsWith('"') ? JSON.parse(cm[1]) : cm[1].slice(1, -1);
  console.log(`${id} [${idx}]:`, decoded.split("\n")[idx]);
}
