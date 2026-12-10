const fs = require("fs");
const c = fs.readFileSync("lib/data.ts", "utf8");
for (const id of ["blog-14", "blog-15", "blog-22", "blog-11", "blog-12", "blog-13", "blog-26", "blog-42"]) {
  const m = c.match(new RegExp(`["']?id["']?:\\s*"${id}"[\\s\\S]{0,650}`));
  if (m) console.log(`\n=== ${id} ===\n` + m[0].replace(/\s+/g, " "));
}
