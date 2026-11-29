const fs = require("fs");

const dataContent = fs.readFileSync("lib/data.ts", "utf8");

// Extract all slugs from lib/data.ts
const slugMatches = [...dataContent.matchAll(/["']?slug["']?:\s*"([^"]+)"/g)].map((m) => m[1]);
const slugSet = new Set(slugMatches);

// Extract all internal links from lib/data.ts
const linkRegex = /\]\((\/[^)\s#"]+)/g;
const broken = [];
let m;
while ((m = linkRegex.exec(dataContent)) !== null) {
  const url = m[1];
  if (url.startsWith("/blogs/")) {
    const targetSlug = url.replace("/blogs/", "");
    if (!slugSet.has(targetSlug)) {
      broken.push(url);
    }
  } else if (url.startsWith("/countries/")) {
    const c = url.replace("/countries/", "");
    if (!fs.existsSync(`app/countries/${c}/page.tsx`)) {
      broken.push(url);
    }
  } else if (url.startsWith("/locations/")) {
    const l = url.replace("/locations/", "");
    if (!fs.existsSync(`app/locations/${l}/page.tsx`)) {
      broken.push(url);
    }
  } else {
    const allowed = [
      "/jobs",
      "/blogs",
      "/countries",
      "/locations",
      "/track",
      "/about",
      "/b2b-partner",
      "/privacy-policy",
      "/terms-of-service",
      "/refund-policy",
    ];
    if (!allowed.includes(url)) {
      broken.push(url);
    }
  }
}

console.log("Total broken or non-canonical internal links in lib/data.ts:", broken.length);
if (broken.length > 0) console.log(Array.from(new Set(broken)));
