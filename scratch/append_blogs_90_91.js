const fs = require("fs");
const path = require("path");

const dataPath = path.join(process.cwd(), "lib", "data.ts");
let src = fs.readFileSync(dataPath, "utf8");

if (src.includes('"id": "blog-90"') || src.includes('"id": "blog-91"')) {
  throw new Error("blog-90 or blog-91 already exists in lib/data.ts");
}

const sloveniaContent = fs.readFileSync(path.join(process.cwd(), "scratch", "slovenia_blog_content.md"), "utf8").trim();
const cyprusContent = fs.readFileSync(path.join(process.cwd(), "scratch", "cyprus_blog_content.md"), "utf8").trim();

const blog90 = {
  id: "blog-90",
  title: "Slovenia Work Visa Guide 2027: Single Permit (Enotno Dovoljenje), ZRSZ Consent, €1,481.88 Wage, VFS India, EMŠO & 5-Year PR",
  slug: "slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide",
  category: "Europe Visas",
  date: "Dec 17, 2026",
  readTime: "22 min read",
  image: "/images/slovenia-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Slovenia Work Visa guide for Indians. Covers Single Permit (Enotno dovoljenje), ZRSZ labor consent, €1,481.88 minimum wage, EU Blue Card, €102 fee, VFS India, MEA PCC Apostille, Davčna številka, EMŠO & 5-year PR with A2 Slovenian.",
  tags: [
    "Slovenia Work Visa 2027",
    "Slovenia Single Permit",
    "Enotno Dovoljenje ZRSZ",
    "Slovenia Minimum Wage 1481",
    "VFS Slovenia India",
    "Slovenia EMSO Tax Number",
    "Slovenia Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Slovenia Work Visa 2027: Single Permit | WorkWise Visa",
  metaDescription: "2027 Slovenia Work Visa guide: Enotno dovoljenje, ZRSZ consent, €1,481.88 wage, €102 fee, VFS India, MEA PCC Apostille, EMŠO, Davčna številka & 5-yr PR.",
  metaKeywords: "Slovenia work visa 2027, Slovenia single permit India, Enotno dovoljenje ZRSZ, VFS Slovenia India, Slovenia EMSO tax number",
  content: sloveniaContent,
  published: true,
  featured: true,
};

const blog91 = {
  id: "blog-91",
  title: "Cyprus Work Visa Guide 2027: Migration Entry Permit, €2,500 BCS High-Skilled vs. Hospitality/Construction, ARC & 5-Year PR",
  slug: "cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide",
  category: "Europe Visas",
  date: "Dec 16, 2026",
  readTime: "22 min read",
  image: "/images/cyprus-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Cyprus Work Visa guide for Indians. Explains EU non-Schengen status, pre-approved CRMD Entry Permit, €2,500 BCS Foreign Interest fast-track vs hospitality & construction, €120–€140 + €70 ARC fees, MEA PCC, GESY & 5-yr PR.",
  tags: [
    "Cyprus Work Visa 2027",
    "Cyprus Entry Permit CRMD",
    "Cyprus BCS 2500 Visa",
    "Cyprus Hospitality Construction Jobs",
    "Cyprus ARC Registration",
    "VFS Cyprus India",
    "Cyprus Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Cyprus Work Visa 2027: Entry Permit & BCS | WorkWise",
  metaDescription: "2027 Cyprus Work Visa guide: CRMD Entry Permit, €2,500 BCS vs hospitality & construction, €120-€140 + €70 ARC fees, MEA PCC, 0% tax up to €19,500 & 5-yr PR.",
  metaKeywords: "Cyprus work visa 2027, Cyprus entry permit India, Cyprus BCS 2500 salary, Cyprus hospitality construction jobs, Cyprus ARC 70 EUR",
  content: cyprusContent,
  published: true,
  featured: true,
};

for (const b of [blog90, blog91]) {
  if (b.metaTitle.length > 60) throw new Error(`metaTitle too long for ${b.id}: ${b.metaTitle.length}`);
  if (b.metaDescription.length > 160) throw new Error(`metaDescription too long for ${b.id}: ${b.metaDescription.length}`);
  console.log(`${b.id} metaTitle (${b.metaTitle.length}): ${b.metaTitle}`);
  console.log(`${b.id} metaDescription (${b.metaDescription.length}): ${b.metaDescription}`);
}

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
  JSON.stringify(blog90, null, 2) +
  nl +
  "," +
  nl +
  JSON.stringify(blog91, null, 2) +
  nl +
  activeAnchor;

src = src.replace(activeAnchor, () => insertion);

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
  "- [Hungary Work Visa Guide 2027: Hungarian Card, EU Blue Card & Enter Hungary OIF](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide)",
  "- [Hungary Work Visa Guide 2027: Hungarian Card, EU Blue Card & Enter Hungary OIF](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide)\n" +
    "- [Slovenia Work Visa Guide 2027: Single Permit (Enotno Dovoljenje), ZRSZ & €1,481.88 Wage](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide)\n" +
    "- [Cyprus Work Visa Guide 2027: CRMD Entry Permit, €2,500 BCS & Hospitality/Construction](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide)",
  "blog-24"
);

// 2. blog-56 (Germany)
replaceBlogContent(
  "blog-56",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide),",
  "blog-56"
);

// 3. blog-60 (Netherlands)
replaceBlogContent(
  "blog-60",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide),",
  "blog-60"
);

// 4. blog-61 (Ireland)
replaceBlogContent(
  "blog-61",
  "[Hungary Work Visa Guide](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "[Hungary Work Visa Guide](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide), [Slovenia Single Permit Guide](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), [Cyprus Work Visa Guide](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide),",
  "blog-61"
);

// 5. blog-62 (Austria - neighbor to Slovenia!)
replaceBlogContent(
  "blog-62",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide),",
  "blog-62"
);

// 6. blog-68 (Denmark)
replaceBlogContent(
  "blog-68",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide),",
  "blog-68"
);

// 7. blog-18 (Global Work Visa Overhaul)
replaceBlogContent(
  "blog-18",
  "and [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide).",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), and [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide).",
  "blog-18"
);

// 8. blog-84 (Belgium)
replaceBlogContent(
  "blog-84",
  "and [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide).",
  "[Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), and [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide).",
  "blog-84"
);

// 9. blog-88 (Switzerland)
replaceBlogContent(
  "blog-88",
  "and [Luxembourg Salaried Worker & ADEM Guide](/blogs/luxembourg-work-visa-guide-2026-salaried-worker-adem-salaries-culture-guide).",
  "[Luxembourg Salaried Worker & ADEM Guide](/blogs/luxembourg-work-visa-guide-2026-salaried-worker-adem-salaries-culture-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), and [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide).",
  "blog-88"
);

// 10. blog-89 (Hungary - neighbor to Slovenia!)
replaceBlogContent(
  "blog-89",
  "and [Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide).",
  "[Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), [Slovenia Single Permit Guide 2027](/blogs/slovenia-work-visa-single-permit-enotno-dovoljenje-zrsz-vfs-guide), and [Cyprus Work Visa Guide 2027](/blogs/cyprus-work-visa-entry-permit-bcs-hospitality-arc-guide).",
  "blog-89"
);

fs.writeFileSync(dataPath, src, "utf8");
console.log("Successfully appended blog-90 & blog-91 and updated 10 European guides.");
