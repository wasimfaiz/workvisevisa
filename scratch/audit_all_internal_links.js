const fs = require("fs");

const content = fs.readFileSync("lib/data.ts", "utf8");

// Extract all internal markdown links like ](/...)
const links = new Set();
const regex = /\]\((\/[^)\s#"]+)/g;
let m;
while ((m = regex.exec(content)) !== null) {
  links.add(m[1]);
}

const sorted = Array.from(links).sort();
console.log("Total unique internal link targets in lib/data.ts:", sorted.length);
sorted.forEach((l) => console.log(" ", l));

