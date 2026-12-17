const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
const regex = /\{\s*"?id"?:\s*"(blog-\d+)"[\s\S]*?(?=\n\s*\{\s*\n\s*"?id"?:|\n\];)/g;
let m;
const list = [];
while ((m = regex.exec(src)) !== null) {
  const b = m[0];
  list.push({
    id: m[1],
    slug: b.match(/"?slug"?:\s*"([^"]+)"/)?.[1],
    title: b.match(/"?title"?:\s*"([^"]+)"/)?.[1],
    category: b.match(/"?category"?:\s*"([^"]+)"/)?.[1],
    date: b.match(/"?date"?:\s*"([^"]+)"/)?.[1],
    image: b.match(/"?image"?:\s*"([^"]+)"/)?.[1],
  });
}
console.log("Total blogs:", list.length);
console.log("Max ID number:", Math.max(...list.map(x => parseInt(x.id.replace("blog-", ""), 10))));
list.forEach(x => console.log(`${x.id} | ${x.date} | ${x.category} | ${x.slug}`));
