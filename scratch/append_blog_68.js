const sharp = require("sharp");
const fs = require("fs");

async function run() {
  const src =
    "C:/Users/win/.gemini/antigravity/brain/55846097-d97b-49d8-9a61-1811045bc8db/copenhagen_waterfront_editorial_banner_1796751428322.jpg";
  const dest = "public/images/denmark-work-visa-guide.webp";

  await sharp(src)
    .resize(1200, 675, { fit: "cover", position: "center" })
    .webp({ quality: 85 })
    .toFile(dest);
  const kb = (fs.statSync(dest).size / 1024).toFixed(1);
  console.log(`Saved ${dest}: 1200x675 (${kb} KB)`);

  const dkContent = fs.readFileSync("scratch/denmark_blog_content.md", "utf8");

  const blog68 = {
    id: "blog-68",
    title:
      "Denmark Positive List, Pay Limit & Fast-Track Work Visa Guide 2027: DKK 552,000 / 446,000 / 322,000, SIRI & VFS India",
    slug: "denmark-positive-list-pay-limit-fast-track-work-visa-guide",
    category: "Europe Visas",
    date: "Dec 03, 2026",
    readTime: "26 min read",
    image: "/images/denmark-work-visa-guide.webp",
    author: "Wasim Faiz",
    excerpt:
      "Complete 2027 Denmark Work Visa guide for Indians. Covers Pay Limit (DKK 552,000), Supplementary Pay Limit (DKK 446,000), Jan 1, 2027 Collective Agreement Scheme (DKK 322,000), Positive Lists for Engineers/Nurses/Skilled Trades, DKK 6,810 SIRI fee, 14-day VFS biometrics, CPR/MitID, 4-yr vs 8-yr PR, and 10 salaries in DKK & INR.",
    tags: [
      "Denmark Work Visa 2027",
      "Denmark Pay Limit Scheme",
      "Denmark Positive List",
      "Denmark Fast Track Visa",
      "SIRI nyidanmark",
      "VFS Denmark India",
      "Denmark Salary in INR",
      "WorkWise Visa",
    ],
    metaTitle: "Denmark Work Visa Guide 2027: SIRI | WorkWise Visa",
    metaDescription:
      "2027 Denmark Work Visa guide: DKK 552k Pay Limit, DKK 446k Supplementary, DKK 322k 2027 Collective Scheme, Positive List, SIRI DKK 6,810 & INR pay.",
    metaKeywords:
      "Denmark work visa 2027, Denmark Pay Limit, Denmark Positive List, SIRI Denmark, VFS Denmark",
    content: dkContent,
    published: true,
    featured: true,
  };

  console.log("SEO Lengths:", {
    metaTitle: blog68.metaTitle.length,
    metaDesc: blog68.metaDescription.length,
    metaKey: blog68.metaKeywords.length,
    chars: dkContent.length,
    faqs: [...dkContent.matchAll(/### Q\d+:[^\n]+\n\n\*\*Answer:\*\*/g)].length,
    badParens: /\[[^\]]*[()][^\]]*\]/.test(dkContent.match(/```mermaid[\s\S]*?```/)[0]),
  });

  let dataContent = fs.readFileSync("lib/data.ts", "utf8");
  if (dataContent.includes('"id": "blog-68"')) {
    throw new Error("blog-68 already exists in lib/data.ts");
  }

  const markerCRLF = "];\r\n\r\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const markerLF = "];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const activeMarker = dataContent.includes(markerCRLF)
    ? markerCRLF
    : dataContent.includes(markerLF)
    ? markerLF
    : null;
  if (!activeMarker) throw new Error("Could not locate rawBlogPosts end marker");

  const insertion = `,\n${JSON.stringify(blog68, null, 2)}\n${activeMarker}`;
  dataContent = dataContent.replace(activeMarker, insertion);
  fs.writeFileSync("lib/data.ts", dataContent, "utf8");
  console.log("Successfully appended blog-68 to lib/data.ts");
}

run().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
