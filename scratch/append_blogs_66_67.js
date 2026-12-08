const sharp = require("sharp");
const fs = require("fs");

async function run() {
  // 1. Convert banners to 1200x675 WebP
  const bannerJobs = [
    {
      src: "scratch/cz_banner.jpg",
      dest: "public/images/czech-republic-work-visa-guide.webp",
    },
    {
      src: "C:/Users/win/.gemini/antigravity/brain/55846097-d97b-49d8-9a61-1811045bc8db/dubai_banner_1796750412339.jpg",
      dest: "public/images/uae-golden-green-visa-guide.webp",
    },
  ];

  for (const j of bannerJobs) {
    await sharp(j.src)
      .resize(1200, 675, { fit: "cover", position: "center" })
      .webp({ quality: 85 })
      .toFile(j.dest);
    const kb = (fs.statSync(j.dest).size / 1024).toFixed(1);
    console.log(`Saved ${j.dest}: 1200x675 (${kb} KB)`);
  }

  const czContent = fs.readFileSync("scratch/czech_blog_content.md", "utf8");
  const uaeContent = fs.readFileSync("scratch/uae_golden_green_blog_content.md", "utf8");

  const blog66 = {
    id: "blog-66",
    title:
      "Czech Republic Employee Card & EU Blue Card Guide 2027: CZK 24,900 Wage, Qualified Employee India Quota & OAMP",
    slug: "czech-republic-employee-card-eu-blue-card-work-visa-guide",
    category: "Europe Visas",
    date: "Dec 01, 2026",
    readTime: "26 min read",
    image: "/images/czech-republic-work-visa-guide.webp",
    author: "Wasim Faiz",
    excerpt:
      "Complete 2027 Czech Republic Work Visa guide for Indians. Covers Jan 1, 2027 CZK 24,900 minimum wage, EU Blue Card CZK 73,823 floor, Qualified Employee India quota appointments via New Delhi Embassy, Úřad práce vacancy registry, Czech vs Hungary guest-worker rules, CZK 5,000 fee, and 10 occupation salaries in CZK & INR.",
    tags: [
      "Czech Republic Work Visa 2027",
      "Czech Employee Card",
      "Czech EU Blue Card",
      "Qualified Employee India",
      "Czechia vs Hungary Visa",
      "Prague Embassy Visa",
      "Czech Salary in INR",
      "WorkWise Visa",
    ],
    metaTitle: "Czech Employee Card Guide 2027: Quota | WorkWise Visa",
    metaDescription:
      "2027 Czechia Work Visa guide: CZK 24,900 min wage, Blue Card CZK 73,823, Qualified Employee India quota, CZK 5,000 fee, vs Hungary ban & INR pay.",
    metaKeywords:
      "Czech Republic work visa 2027, Czech employee card India, Qualified Employee India, CZK 24900",
    content: czContent,
    published: true,
    featured: true,
  };

  const blog67 = {
    id: "blog-67",
    title:
      "UAE Golden Visa (10-Year) & Green Visa (5-Year) Guide 2027: AED 30,000 vs AED 15,000 Rules, Freelancer & ICP/GDRFA",
    slug: "uae-golden-visa-10-year-green-visa-5-year-salary-freelancer-guide",
    category: "UAE & Dubai Visas",
    date: "Dec 02, 2026",
    readTime: "25 min read",
    image: "/images/uae-golden-green-visa-guide.webp",
    author: "Wasim Faiz",
    excerpt:
      "Complete 2027 UAE 10-Year Golden Visa & 5-Year Green Visa guide for Indian professionals and freelancers. Covers AED 30,000 basic salary & Level 1-2 Golden rules, AED 15,000 Level 1-3 Green rules, AED 360k MOHRE Freelancer route, Indian degree attestation + MOE equivalency, ICP vs GDRFA Dubai costs, and family sponsorship.",
    tags: [
      "UAE Golden Visa 2027",
      "UAE Green Visa 2027",
      "Dubai AED 30000 Basic",
      "UAE Freelancer Green Visa",
      "MOHRE Skill Level 1 2 3",
      "GDRFA Dubai ICP",
      "UAE Salary in INR",
      "WorkWise Visa",
    ],
    metaTitle: "UAE Golden & Green Visa Guide 2027 | WorkWise Visa",
    metaDescription:
      "2027 UAE Golden & Green Visa guide: AED 30,000 basic salary vs AED 15,000 Level 1-3, AED 360k freelancer, MOE equivalency, ICP/GDRFA Dubai costs.",
    metaKeywords:
      "UAE Golden Visa 2027, UAE Green Visa 2027, AED 30000 basic salary, GDRFA Dubai, ICP UAE",
    content: uaeContent,
    published: true,
    featured: true,
  };

  console.log("SEO Lengths:", {
    blog66: {
      metaTitle: blog66.metaTitle.length,
      metaDesc: blog66.metaDescription.length,
      metaKey: blog66.metaKeywords.length,
      chars: czContent.length,
      faqs: [...czContent.matchAll(/### Q\d+:[^\n]+\n\n\*\*Answer:\*\*/g)].length,
      badParens: /\[[^\]]*[()][^\]]*\]/.test(czContent.match(/```mermaid[\s\S]*?```/)[0]),
    },
    blog67: {
      metaTitle: blog67.metaTitle.length,
      metaDesc: blog67.metaDescription.length,
      metaKey: blog67.metaKeywords.length,
      chars: uaeContent.length,
      faqs: [...uaeContent.matchAll(/### Q\d+:[^\n]+\n\n\*\*Answer:\*\*/g)].length,
      badParens: /\[[^\]]*[()][^\]]*\]/.test(uaeContent.match(/```mermaid[\s\S]*?```/)[0]),
    },
  });

  let dataContent = fs.readFileSync("lib/data.ts", "utf8");
  if (dataContent.includes('"id": "blog-66"') || dataContent.includes('"id": "blog-67"')) {
    throw new Error("blog-66 or blog-67 already exists in lib/data.ts");
  }

  const markerCRLF = "];\r\n\r\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const markerLF = "];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const activeMarker = dataContent.includes(markerCRLF)
    ? markerCRLF
    : dataContent.includes(markerLF)
    ? markerLF
    : null;
  if (!activeMarker) throw new Error("Could not locate rawBlogPosts end marker");

  const insertion = `,\n${JSON.stringify(blog66, null, 2)},\n${JSON.stringify(blog67, null, 2)}\n${activeMarker}`;
  dataContent = dataContent.replace(activeMarker, insertion);
  fs.writeFileSync("lib/data.ts", dataContent, "utf8");
  console.log("Successfully appended blog-66 and blog-67 to lib/data.ts");
}

run().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
