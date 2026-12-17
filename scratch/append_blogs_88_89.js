const fs = require("fs");
const path = require("path");

const dataPath = path.join(process.cwd(), "lib", "data.ts");
let src = fs.readFileSync(dataPath, "utf8");

if (src.includes('"id": "blog-88"') || src.includes('"id": "blog-89"')) {
  throw new Error("blog-88 or blog-89 already exists in lib/data.ts");
}

const switzerlandContent = fs.readFileSync(path.join(process.cwd(), "scratch", "switzerland_blog_content.md"), "utf8").trim();
const hungaryContent = fs.readFileSync(path.join(process.cwd(), "scratch", "hungary_blog_content.md"), "utf8").trim();

const blog88 = {
  id: "blog-88",
  title: "Switzerland Work Permit Guide 2027: 8,500 Third-Country Quota (B & L Permits), SEM Approval, VFS India, KVG & C-Permit PR",
  slug: "switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide",
  category: "Europe Visas",
  date: "Dec 17, 2026",
  readTime: "25 min read",
  image: "/images/switzerland-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Switzerland Work Permit guide for Indians. Covers 8,500 non-EU quota (4,500 B + 4,000 L), Canton & SEM dual approval, VFS India Type D fee (~CHF 80–110 / ₹9,400+), KVG 3-month rule, Quellensteuer & 5/10-yr C Permit PR.",
  tags: [
    "Switzerland Work Visa 2027",
    "Switzerland B L Permit Quota",
    "SEM Work Permit Approval",
    "VFS Switzerland India",
    "Switzerland C Permit PR",
    "KVG Health Insurance",
    "Switzerland Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Switzerland Work Permit 2027: B & L Quota | WorkWise Visa",
  metaDescription: "2027 Switzerland Work Permit guide: 8,500 non-EU quota (4,500 B + 4,000 L), Canton & SEM approval, VFS India Type D fee, KVG 3-month rule & 5/10-yr C Permit.",
  metaKeywords: "Switzerland work visa 2027, Switzerland B permit quota India, SEM approval Switzerland, VFS Switzerland India, Switzerland C permit 5 years",
  content: switzerlandContent,
  published: true,
  featured: true,
};

const blog89 = {
  id: "blog-89",
  title: "Hungary Work Visa Guide 2027: Hungarian Card, EU Blue Card (HUF 1,001,048), Enter Hungary OIF & Guest Worker Rules for Indians",
  slug: "hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide",
  category: "Europe Visas",
  date: "Dec 16, 2026",
  readTime: "24 min read",
  image: "/images/hungary-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Hungary Work Visa guide for Indians. Explains Guest Worker restrictions vs open EU Blue Card (HUF 1,001,048/mo) & Hungarian Card, OIF Enter Hungary fees (HUF 26,000 / €110), 15% flat tax, VFS India & Cultural Exam PR.",
  tags: [
    "Hungary Work Visa 2027",
    "Hungarian Card India",
    "Hungary EU Blue Card",
    "Enter Hungary OIF",
    "Hungary Guest Worker Rules",
    "VFS Hungary India",
    "Hungary Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Hungary Work Visa 2027: Blue & Hungarian Card | WorkWise",
  metaDescription: "2027 Hungary Work Visa guide: EU Blue Card (HUF 1,001,048/mo), Hungarian Card, OIF Enter Hungary fees (HUF 26k / €110), 35k cap & Guest Worker rules.",
  metaKeywords: "Hungary work visa 2027, Hungarian card for Indians, Hungary EU blue card 1001048, Enter Hungary OIF fee, Hungary guest worker ban India",
  content: hungaryContent,
  published: true,
  featured: true,
};

for (const b of [blog88, blog89]) {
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
  JSON.stringify(blog88, null, 2) +
  nl +
  "," +
  nl +
  JSON.stringify(blog89, null, 2) +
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
  "- [Finland Work Permit & D Visa Fast-Track Guide 2027: Migri €3,937 Specialist vs. €1,600 TTOL](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide)",
  "- [Finland Work Permit & D Visa Fast-Track Guide 2027: Migri €3,937 Specialist vs. €1,600 TTOL](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide)\n" +
    "- [Switzerland Work Permit Guide 2027: 8,500 Third-Country Quota (B & L), SEM & C-Permit](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide)\n" +
    "- [Hungary Work Visa Guide 2027: Hungarian Card, EU Blue Card & Enter Hungary OIF](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide)",
  "blog-24"
);

// 2. blog-56 (Germany - neighbor to Switzerland!)
replaceBlogContent(
  "blog-56",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "blog-56"
);

// 3. blog-60 (Netherlands)
replaceBlogContent(
  "blog-60",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "blog-60"
);

// 4. blog-61 (Ireland)
replaceBlogContent(
  "blog-61",
  "[Finland Work Permit Guide](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "[Finland Work Permit Guide](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Switzerland Work Permit Guide](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), [Hungary Work Visa Guide](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "blog-61"
);

// 5. blog-62 (Austria - direct neighbor to BOTH Switzerland and Hungary!)
replaceBlogContent(
  "blog-62",
  "[Finland Work Permit Guide](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "[Finland Work Permit Guide](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "blog-62"
);

// 6. blog-68 (Denmark)
replaceBlogContent(
  "blog-68",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide),",
  "blog-68"
);

// 7. blog-18 (Global Work Visa Overhaul)
replaceBlogContent(
  "blog-18",
  "and [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide).",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), and [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide).",
  "blog-18"
);

// 8. blog-84 (Belgium)
replaceBlogContent(
  "blog-84",
  "and [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide).",
  "[Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), and [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide).",
  "blog-84"
);

// 9. blog-86 (Norway)
replaceBlogContent(
  "blog-86",
  "and [Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab).",
  "[Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), and [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide).",
  "blog-86"
);

// 10. blog-87 (Finland)
replaceBlogContent(
  "blog-87",
  "and [Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide).",
  "[Belgium Single Permit Guide 2027](/blogs/belgium-single-permit-work-visa-flanders-brussels-wallonia-guide), [Switzerland Work Permit Guide 2027](/blogs/switzerland-work-permit-b-l-quota-sem-vfs-c-permit-guide), and [Hungary Work Visa Guide 2027](/blogs/hungary-work-visa-hungarian-card-eu-blue-card-enter-hungary-guide).",
  "blog-87"
);

fs.writeFileSync(dataPath, src, "utf8");
console.log("Successfully appended blog-88 & blog-89 and updated 10 European guides.");
