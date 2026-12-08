const sharp = require("sharp");
const fs = require("fs");

async function run() {
  const src =
    "C:/Users/win/.gemini/antigravity/brain/55846097-d97b-49d8-9a61-1811045bc8db/spain_business_engineering_banner_1796557946395.jpg";
  const dest = "public/images/spain-work-visa-guide.webp";

  await sharp(src)
    .resize(1200, 675, { fit: "cover", position: "center" })
    .webp({ quality: 85 })
    .toFile(dest);
  const sizeKb = (fs.statSync(dest).size / 1024).toFixed(1);
  console.log(`Saved ${dest} (1200x675, ${sizeKb} KB)`);

  const spainContent = fs.readFileSync("scratch/spain_blog_content.md", "utf8");

  const blog64 = {
    id: "blog-64",
    title:
      "Spain Work Visa, EU Blue Card & Digital Nomad Visa Guide 2027: Salary Thresholds, Beckham 24% Tax, UGE-CE & BLS India",
    slug: "spain-work-visa-digital-nomad-eu-blue-card-guide",
    category: "Europe Visas",
    date: "Nov 29, 2026",
    readTime: "26 min read",
    image: "/images/spain-work-visa-guide.webp",
    author: "Wasim Faiz",
    excerpt:
      "Complete 2027 guide to Spain Work Visas (Cuenta Ajena, HQP, EU Blue Card €41,356) and Digital Nomad Visa (€2,849–€3,001/mo) for Indians. Covers Beckham Law 24% flat tax, UGE-CE 20-day approvals, BLS New Delhi vs Mumbai checklists, MEA Apostille + Traductor Jurado, TIE cards, and 10 occupation salaries in EUR & INR.",
    tags: [
      "Spain Work Visa",
      "Spain Digital Nomad Visa 2027",
      "Beckham Law 24% Tax",
      "Spain EU Blue Card",
      "Cuenta Ajena Spain",
      "BLS Spain India",
      "Spain Salary in INR",
      "WorkWise Visa",
    ],
    metaTitle: "Spain Work Visa & Nomad Guide 2027 | WorkWise Visa",
    metaDescription:
      "2027 Spain Work Visa & Digital Nomad guide: €2,849-€3,001/mo threshold, 24% Beckham tax, HQP/Blue Card, BLS India checklist & salaries in INR.",
    metaKeywords:
      "Spain work visa 2027, Spain digital nomad visa India, Beckham law Spain, BLS Spain India",
    content: spainContent,
    published: true,
    featured: true,
  };

  console.log("SEO Lengths:", {
    metaTitleLen: blog64.metaTitle.length,
    metaDescLen: blog64.metaDescription.length,
    metaKeyLen: blog64.metaKeywords.length,
    contentChars: spainContent.length,
  });

  let dataContent = fs.readFileSync("lib/data.ts", "utf8");
  if (dataContent.includes('"id": "blog-64"') || dataContent.includes('id: "blog-64"')) {
    throw new Error("blog-64 already exists in lib/data.ts");
  }

  const markerCRLF = "];\r\n\r\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const markerLF = "];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const activeMarker = dataContent.includes(markerCRLF)
    ? markerCRLF
    : dataContent.includes(markerLF)
    ? markerLF
    : null;
  if (!activeMarker) throw new Error("Could not locate rawBlogPosts end marker");

  const insertion = `,\n${JSON.stringify(blog64, null, 2)}\n${activeMarker}`;
  dataContent = dataContent.replace(activeMarker, insertion);
  fs.writeFileSync("lib/data.ts", dataContent, "utf8");

  // Validate FAQs & Mermaid
  const faqs = [...spainContent.matchAll(/### Q\d+:[^\n]+\n\n\*\*Answer:\*\*/g)].length;
  const mermaid = spainContent.match(/```mermaid[\s\S]*?```/)[0];
  const badParens = /\[[^\]]*[()][^\]]*\]/.test(mermaid);
  console.log("Validation:", { faqs, badParens });
}

run().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
