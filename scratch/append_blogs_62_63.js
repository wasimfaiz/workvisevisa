const fs = require("fs");

const austriaContent = fs.readFileSync("scratch/austria_blog_content.md", "utf8");
const emigrateContent = fs.readFileSync("scratch/emigrate_ecr_blog_content.md", "utf8");

const blog62 = {
  id: "blog-62",
  title:
    "Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2026: Points Calculator, €3,465 / €55,678 Thresholds & 6-Month Job Seeker Visa",
  slug: "austria-red-white-red-card-shortage-occupations-work-visa-guide-2026-points-salary-vfs",
  category: "Europe Visas",
  date: "Dec 04, 2026",
  readTime: "27 min read",
  image: "/images/austria-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt:
    "Complete 2026 guide to the Austria Red-White-Red (RWR) Card, 70/100-point 6-month Job Seeker Visa D, 55/90-point Shortage Occupations List (no AMS labor test), €3,465 Key Worker & €55,678 EU Blue Card thresholds, 14-month salary bonuses in INR, 21-month RWR Card Plus upgrade, and VFS Global India steps.",
  tags: [
    "Austria Work Visa",
    "Austria Red White Red Card",
    "Austria Shortage Occupations 2026",
    "Austria 6 Month Job Seeker Visa",
    "Austria EU Blue Card 2026",
    "Austria RWR Points Calculator",
    "Austria Salary in INR",
    "WorkWise Visa",
  ],
  metaTitle: "Austria Red-White-Red Card Guide 2026: Points, Salary & VFS",
  metaDescription:
    "2026 Austria Red-White-Red Card guide: 70-pt Job Seeker Visa D, 55-pt Shortage Occupations (welders, CNC, engineers, nurses), €3,465/mo floor, 14-pay INR salaries.",
  metaKeywords:
    "Austria Red White Red Card 2026, Austria work visa Indians, Austria shortage occupations, Austria job seeker visa, migration.gv.at",
  content: austriaContent,
  published: true,
  featured: true,
};

const blog63 = {
  id: "blog-63",
  title:
    "eMigrate Portal, ECR vs ECNR Passport Rules & 18 ECR Countries Clearance Guide 2026: ECR to ECNR Conversion, Gulf & Malaysia Jobs & Agent Check",
  slug: "emigrate-portal-ecr-vs-ecnr-passport-rules-18-countries-emigration-clearance-guide-2026",
  category: "Visa Compliance & Guides",
  date: "Dec 05, 2026",
  readTime: "25 min read",
  image: "/images/emigrate-ecr-ecnr-guide.webp",
  author: "Wasim Faiz",
  excerpt:
    "Complete 2026 MEA eMigrate & Passport Seva guide for Indian workers: ECR vs Non-ECR (ECNR) differences, official list of 18 ECR countries (Saudi, UAE, Qatar, Kuwait, Oman, Bahrain, Malaysia), converting ECR to ECNR, ₹275/₹375 PBBY insurance benefits, PoE offices, nurse clearance rules, and verifying Recruiting Agents.",
  tags: [
    "eMigrate Portal",
    "ECR vs ECNR Passport",
    "18 ECR Countries List 2026",
    "ECR to ECNR Convert",
    "Emigration Clearance Gulf Jobs",
    "PBBY Insurance eMigrate",
    "Protector of Emigrants India",
    "WorkWise Visa",
  ],
  metaTitle: "eMigrate & ECR vs ECNR Rules 2026: 18 Countries & Clearance",
  metaDescription:
    "Complete 2026 eMigrate & ECR vs ECNR guide: 18 ECR countries list, how to convert ECR to ECNR at PSK, ₹275 PBBY insurance, nurse rules & agent check.",
  metaKeywords:
    "eMigrate portal 2026, ECR vs ECNR passport, 18 ECR countries list, convert ECR to ECNR, Protector of Emigrants, PBBY insurance",
  content: emigrateContent,
  published: true,
  featured: true,
};

let dataContent = fs.readFileSync("lib/data.ts", "utf8");
if (dataContent.includes('"id": "blog-62"') || dataContent.includes('id: "blog-62"')) {
  throw new Error("blog-62 already exists in lib/data.ts!");
}
if (dataContent.includes('"id": "blog-63"') || dataContent.includes('id: "blog-63"')) {
  throw new Error("blog-63 already exists in lib/data.ts!");
}

const marker = "];\r\n\r\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
const markerLF = "];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";

let activeMarker = dataContent.includes(marker) ? marker : dataContent.includes(markerLF) ? markerLF : null;
if (!activeMarker) {
  throw new Error("Could not find rawBlogPosts closing marker in lib/data.ts");
}

const entry62 = JSON.stringify(blog62, null, 2);
const entry63 = JSON.stringify(blog63, null, 2);
const insertion = `,\n${entry62},\n${entry63}\n${activeMarker}`;

dataContent = dataContent.replace(activeMarker, insertion);
fs.writeFileSync("lib/data.ts", dataContent, "utf8");

console.log({
  austriaChars: austriaContent.length,
  emigrateChars: emigrateContent.length,
  updatedDataBytes: Buffer.byteLength(dataContent, "utf8"),
});
