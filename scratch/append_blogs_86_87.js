const fs = require("fs");
const path = require("path");

const dataPath = path.join(process.cwd(), "lib", "data.ts");
let src = fs.readFileSync(dataPath, "utf8");

if (src.includes('"id": "blog-86"') || src.includes('"id": "blog-87"')) {
  throw new Error("blog-86 or blog-87 already exists in lib/data.ts");
}

const norwayContent = fs.readFileSync(path.join(process.cwd(), "scratch", "norway_blog_content.md"), "utf8").trim();
const finlandContent = fs.readFileSync(path.join(process.cwd(), "scratch", "finland_blog_content.md"), "utf8").trim();

const blog86 = {
  id: "blog-86",
  title: "Norway Skilled Worker Visa Guide 2027: UDI NOK 624,700 & 545,400 Salary Floors, HK-dir Trade Recognition, VFS India & D-Number",
  slug: "norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide",
  category: "Europe Visas",
  date: "Dec 17, 2026",
  readTime: "24 min read",
  image: "/images/norway-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Norway Skilled Worker Visa guide for Indians. Covers UDI salary floors (NOK 624,700 Master's / NOK 545,400 Bachelor's), Tariffavtale & Allmenngjøring trades, HK-dir vocational recognition, NOK 6,300 fee, VFS India, D-Number vs Fødselsnummer & 3-year PR.",
  tags: [
    "Norway Work Visa 2027",
    "Norway Skilled Worker Permit",
    "UDI Salary Requirement",
    "HK-dir Trade Recognition",
    "VFS Norway India",
    "Norway D-Number Skattekort",
    "Norway Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Norway Skilled Worker Visa 2027 Guide | WorkWise Visa",
  metaDescription: "2027 Norway Skilled Worker Visa guide: UDI NOK 624,700 (Master's) & NOK 545,400 (Bachelor's), NOK 6,300 fee, HK-dir trade recognition, VFS India & D-number.",
  metaKeywords: "Norway work visa 2027, Norway skilled worker permit India, UDI salary threshold NOK 624700, HK-dir vocational recognition, VFS Norway India",
  content: norwayContent,
  published: true,
  featured: true,
};

const blog87 = {
  id: "blog-87",
  title: "Finland Work Permit & D Visa Fast-Track Guide 2027: Migri €3,937 Specialist vs. €1,600 TTOL, 3-Month Rule & 6-Year PR Reform",
  slug: "finland-work-permit-enter-finland-migri-d-visa-salary-guide",
  category: "Europe Visas",
  date: "Dec 15, 2026",
  readTime: "24 min read",
  image: "/images/finland-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Complete 2027 Finland Work Permit guide for Indians. Covers €3,937/mo Specialist & EU Blue Card vs €1,600 TTOL rules, 2-week Fast-Track + National D Visa, Enter Finland (€530/€750), VFS India, 3/6-month job-loss rule, Henkilötunnus & 2026 6-yr/4-yr PR reform.",
  tags: [
    "Finland Work Visa 2027",
    "Finland Specialist Permit",
    "Finland D Visa Fast Track",
    "Enter Finland Migri",
    "Finland 3 Month Rule",
    "VFS Finland India",
    "Finland Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Finland Work Permit & D Visa 2027 Guide | WorkWise Visa",
  metaDescription: "2027 Finland Work Permit guide: €3,937 Specialist & EU Blue Card vs €1,600 TTOL, 2-week D Visa fast-track, Enter Finland, 3-month rule, DVV & 2026 PR reform.",
  metaKeywords: "Finland work visa 2027, Finland specialist residence permit 3937, Finland D visa fast track India, Enter Finland Migri, Finland 6 year PR reform",
  content: finlandContent,
  published: true,
  featured: true,
};

for (const b of [blog86, blog87]) {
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
  JSON.stringify(blog86, null, 2) +
  nl +
  "," +
  nl +
  JSON.stringify(blog87, null, 2) +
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
  "- [Sweden Work Permit & EU Blue Card Guide 2027: SEK 34,470 Threshold, VFS & Personnummer](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide)",
  "- [Sweden Work Permit & EU Blue Card Guide 2027: SEK 34,470 Threshold, VFS & Personnummer](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide)\n" +
    "- [Norway Skilled Worker Visa Guide 2027: UDI NOK 624,700 & 545,400 Salary Floors, HK-dir & VFS India](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide)\n" +
    "- [Finland Work Permit & D Visa Fast-Track Guide 2027: Migri €3,937 Specialist vs. €1,600 TTOL](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide)",
  "blog-24"
);

// 2. blog-56 (Germany)
replaceBlogContent(
  "blog-56",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide),",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Norway Skilled Worker Visa Guide 2027](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "blog-56"
);

// 3. blog-60 (Netherlands)
replaceBlogContent(
  "blog-60",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide),",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Norway Skilled Worker Visa Guide 2027](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "blog-60"
);

// 4. blog-61 (Ireland)
replaceBlogContent(
  "blog-61",
  "[Sweden Work Permit Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide),",
  "[Sweden Work Permit Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Norway Skilled Worker Visa Guide](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), [Finland Work Permit Guide](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "blog-61"
);

// 5. blog-62 (Austria)
replaceBlogContent(
  "blog-62",
  "[Sweden Work Permit Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide),",
  "[Sweden Work Permit Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Norway Skilled Worker Visa Guide](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), [Finland Work Permit Guide](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "blog-62"
);

// 6. blog-68 (Denmark - direct Nordic neighbor!)
replaceBlogContent(
  "blog-68",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide),",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Norway Skilled Worker Visa Guide 2027](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide),",
  "blog-68"
);

// 7. blog-18 (Global Work Visa Overhaul)
replaceBlogContent(
  "blog-18",
  "and [Sweden Work Permit Guide 2027](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide).",
  "[Sweden Work Permit Guide 2027](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Norway Skilled Worker Visa Guide 2027](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), and [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide).",
  "blog-18"
);

// 8. blog-84 (Belgium)
replaceBlogContent(
  "blog-84",
  "and [Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide).",
  "[Sweden Work Permit & Personnummer Guide](/blogs/sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide), [Norway Skilled Worker Visa Guide 2027](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), and [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide).",
  "blog-84"
);

// 9. blog-85 (Sweden - direct Nordic neighbors!)
replaceBlogContent(
  "blog-85",
  "[Denmark Positive List & Pay Limit Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide),",
  "[Norway Skilled Worker Visa Guide 2027](/blogs/norway-skilled-worker-visa-udi-salary-hkdir-vfs-guide), [Finland Work Permit & D Visa Guide 2027](/blogs/finland-work-permit-enter-finland-migri-d-visa-salary-guide), [Denmark Positive List & Pay Limit Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide),",
  "blog-85"
);

fs.writeFileSync(dataPath, src, "utf8");
console.log("Successfully appended blog-86 & blog-87 and updated 9 European guides.");
