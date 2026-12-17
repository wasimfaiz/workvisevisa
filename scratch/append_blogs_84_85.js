const fs = require("fs");
const path = require("path");

const dataPath = path.join(process.cwd(), "lib", "data.ts");
let src = fs.readFileSync(dataPath, "utf8");

if (src.includes('"id": "blog-84"') || src.includes('"id": "blog-85"')) {
  throw new Error("blog-84 or blog-85 already exists in lib/data.ts");
}

const belgiumContent = fs.readFileSync(path.join(process.cwd(), "scratch", "belgium_blog_content.md"), "utf8");
const swedenContent = fs.readFileSync(path.join(process.cwd(), "scratch", "sweden_blog_content.md"), "utf8");

const blog84 = {
  id: "blog-84",
  title: "Belgium Single Permit & Shortage Occupations Work Visa Guide 2027: Flanders, Brussels & Wallonia Salary Thresholds, EU Blue Card & VFS India",
  slug: "belgium-single-permit-work-visa-flanders-brussels-wallonia-guide",
  category: "Europe Visas",
  date: "Dec 14, 2026",
  readTime: "25 min read",
  image: "/images/belgium-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Belgium Single Permit guide for Indians. Covers Jan 1, 2027 thresholds in Flanders (€50,278 / €40,223 Under-30), Wallonia (€54,709 / €43,767), Brussels (€4,015.44/mo), EU Blue Card, Shortage Occupations, €152/€180/€250 fees, RPO PCC Apostille, panel medical & INR pay.",
  tags: [
    "Belgium Work Visa 2027",
    "Belgium Single Permit",
    "Flanders Salary Threshold",
    "Belgium EU Blue Card",
    "Shortage Occupations Belgium",
    "VFS Belgium India",
    "Belgium Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Belgium Single Permit 2027 Guide | WorkWise Visa",
  metaDescription: "2027 Belgium Single Permit guide: Flanders €50,278 (€40,223 U30), Brussels €4,015/mo, Wallonia €54,709, Blue Card, €152+€250 fees, VFS India & INR pay.",
  metaKeywords: "Belgium work visa 2027, Belgium single permit India, Flanders salary threshold 2027, Brussels single permit, VFS Belgium India",
  content: belgiumContent,
  published: true,
  featured: true,
};

const blog85 = {
  id: "blog-85",
  title: "Sweden Work Permit & EU Blue Card Guide 2027: SEK 34,470 vs. SEK 28,725 Thresholds, Migrationsverket, VFS India & Personnummer",
  slug: "sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide",
  category: "Europe Visas",
  date: "Dec 12, 2026",
  readTime: "24 min read",
  image: "/images/sweden-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Sweden Work Permit guide for Indians. Covers 90% median salary threshold (SEK 34,470/mo) vs 75% shortage exemption (SEK 28,725/mo), 10-day Arbetsförmedlingen EURES ad, 4 mandatory insurances, SEK 2,200 fee, VFS Sweden biometrics, UT Card, Personnummer & 4-year PR.",
  tags: [
    "Sweden Work Visa 2027",
    "Sweden Salary Threshold",
    "Migrationsverket Work Permit",
    "SEK 34470 vs 28725",
    "VFS Sweden India",
    "Sweden Personnummer",
    "Sweden Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Sweden Work Visa 2027: SEK 34,470 | WorkWise Visa",
  metaDescription: "2027 Sweden Work Permit guide: SEK 34,470 (90%) vs SEK 28,725 (75% exempt), 10-day EURES ad, SEK 2,200 fee, VFS India UT card, Personnummer & INR pay.",
  metaKeywords: "Sweden work visa 2027, Migrationsverket work permit India, Sweden salary threshold 34470, VFS Sweden India, Sweden personnummer",
  content: swedenContent,
  published: true,
  featured: true,
};

// Verify metaTitle lengths <= 60 chars
for (const b of [blog84, blog85]) {
  if (b.metaTitle.length > 60) throw new Error(`metaTitle too long for ${b.id}: ${b.metaTitle.length}`);
  if (b.metaDescription.length > 160) throw new Error(`metaDescription too long for ${b.id}: ${b.metaDescription.length}`);
  console.log(`${b.id} metaTitle (${b.metaTitle.length}): ${b.metaTitle}`);
  console.log(`${b.id} metaDescription (${b.metaDescription.length}): ${b.metaDescription}`);
}

// Append blog84 and blog85 right before `];\r?\n\r?\nexport const blogPosts`
const anchor = "];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
const anchorCRLF = "];\r\n\r\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
const activeAnchor = src.includes(anchor) ? anchor : src.includes(anchorCRLF) ? anchorCRLF : null;
if (!activeAnchor) {
  throw new Error("Could not find rawBlogPosts closing anchor");
}
const nl = activeAnchor.includes("\r\n") ? "\r\n" : "\n";
const insertion =
  "," +
  nl +
  JSON.stringify(blog84, null, 2) +
  nl +
  "," +
  nl +
  JSON.stringify(blog85, null, 2) +
  nl +
  activeAnchor;

src = src.replace(activeAnchor, () => insertion);

// Add immediate contextual internal links in existing European blogs (6+ sources)
function replaceBlogContent(blogId, target, replacement, label) {
  const regex = new RegExp(`(\\{[\\s\\n]*"?id"?:\\s*"${blogId}"[\\s\\S]*?)(?=\\n\\s*\\{[\\s\\n]*"?id"?:\\s*"blog-|\\n\\];)`);
  const match = src.match(regex);
  if (!match) throw new Error(`Blog block not found: ${blogId}`);
  const oldBlock = match[0];
  const cm = oldBlock.match(/("?content"?:\s*)("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  if (!cm) throw new Error(`Content not found in ${blogId}`);
  const prefix = cm[1];
  const rawLiteral = cm[2];
  const isJson = rawLiteral.startsWith('"');
  const decoded = isJson ? JSON.parse(rawLiteral) : rawLiteral.slice(1, -1);

  const count = decoded.split(target).length - 1;
  if (count !== 1) throw new Error(`Expected 1 match for [${label}], got ${count}`);
  const updatedContent = decoded.replace(target, replacement);

  const encoded = isJson ? JSON.stringify(updatedContent) : "`" + updatedContent + "`";
  const newBlock = oldBlock.replace(prefix + rawLiteral, () => prefix + encoded);
  src = src.replace(oldBlock, () => newBlock);
  console.log(`Interlinked ${blogId} (${label})`);
}

// 1. blog-24 (Europe Master Guide)
replaceBlogContent(
  "blog-24",
  "- [Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2027](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide)",
  "- [Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2027](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide)\n" +
    "- [Belgium Single Permit & Shortage Occupations Guide 2027: Flanders, Brussels & Wallonia](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide)\n" +
    "- [Sweden Work Permit & EU Blue Card Guide 2027: SEK 34,470 Threshold, VFS & Personnummer](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide)",
  "blog-24"
);

// 2. blog-56 (Germany)
replaceBlogContent(
  "blog-56",
  "[Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide),",
  "[Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), [Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide),",
  "blog-56"
);

// 3. blog-60 (Netherlands - immediate neighbor to Belgium!)
replaceBlogContent(
  "blog-60",
  "[Germany Work Visa & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab),",
  "[Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), [Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Germany Work Visa & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab),",
  "blog-60"
);

// 4. blog-61 (Ireland)
replaceBlogContent(
  "blog-61",
  "[Czech Republic Employee Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide),",
  "[Czech Republic Employee Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), [Sweden Work Permit Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide),",
  "blog-61"
);

// 5. blog-62 (Austria)
replaceBlogContent(
  "blog-62",
  "[Netherlands HSM Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv),",
  "[Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), [Sweden Work Permit Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Netherlands HSM Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv),",
  "blog-62"
);

// 6. blog-68 (Denmark - Nordic neighbor to Sweden!)
replaceBlogContent(
  "blog-68",
  "[Netherlands HSM & 27% Tax Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv),",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), [Netherlands HSM & 27% Tax Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv),",
  "blog-68"
);

// 7. blog-18 (Global Work Visa Overhaul)
replaceBlogContent(
  "blog-18",
  "and [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide).",
  "[Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), and [Sweden Work Permit Guide 2027](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide).",
  "blog-18"
);

fs.writeFileSync(dataPath, src, "utf8");
console.log("Successfully appended blog-84 & blog-85 and updated 7 European guides.");
