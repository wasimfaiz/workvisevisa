const fs = require("fs");
const path = require("path");
// Parse blog slugs and dates from lib/data.ts
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
const m = src.match(/export const blogPosts[\s\S]*$/);
// Extract each blog's id, slug, date
const blocks = src.match(/\{\s*"?id"?: "blog-\d+"[\s\S]*?"?date"?: "[^"]+"/g) || [];
const items = blocks.map(b => ({
  id: b.match(/"?id"?: "([^"]+)"/)?.[1],
  slug: b.match(/"?slug"?: "([^"]+)"/)?.[1],
  date: b.match(/"?date"?: "([^"]+)"/)?.[1],
}));
items.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
console.log("Top 10 newest blogs in lib/data.ts:");
items.slice(0, 10).forEach((x, i) => console.log(`${i + 1}. [${x.date}] ${x.id} -> ${x.slug}`));
