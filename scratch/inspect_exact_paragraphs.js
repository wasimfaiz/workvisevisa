const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");

const targets = {
  "blog-18": [12, 114, 115, 116, 117, 200],
  "blog-19": [192, 193, 194, 195, 196],
  "blog-24": [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 260, 261, 262, 263, 264, 265, 266],
  "blog-50": [210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221],
  "blog-56": [76, 77, 78, 149, 150, 151],
  "blog-58": [128, 129, 130],
  "blog-60": [74, 75, 76],
  "blog-61": [126, 127, 128],
  "blog-62": [50, 51, 52, 163, 164, 165],
};

for (const [id, linesToPrint] of Object.entries(targets)) {
  const regex = new RegExp(`"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{\\s*\\n\\s*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) continue;
  const contentMatch = m[0].match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const decoded = contentMatch[1].startsWith('"') ? JSON.parse(contentMatch[1]) : contentMatch[1].slice(1, -1);
  const lines = decoded.split("\n");
  console.log(`\n=== ${id} ===`);
  for (const idx of linesToPrint) {
    if (lines[idx] !== undefined) console.log(`[${idx}] ${lines[idx]}`);
  }
}
