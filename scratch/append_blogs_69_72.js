require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const fs = require("fs");
const mongoose = require("mongoose");

async function run() {
  const c69 = fs.readFileSync("scratch/blog_69_dubai_safety_overtime.md", "utf8");
  const c70 = fs.readFileSync("scratch/blog_70_psk_pcc_booking.md", "utf8");
  const c71 = fs.readFileSync("scratch/blog_71_takamol_centers_exam.md", "utf8");
  const c72 = fs.readFileSync("scratch/blog_72_saudi_svp_trades_qiwa.md", "utf8");

  const newBlogs = [
    {
      id: "blog-69",
      title:
        "Dubai Construction Safety Cards, Midday Break Rules, Overtime & Gratuity Guide 2027: DM Licensing & MOHRE Rights",
      slug: "dubai-construction-work-complete-guide-jobs-salaries-visas-recruitment-2026",
      category: "UAE & Dubai Visas",
      date: "Dec 06, 2026",
      readTime: "18 min read",
      image: "/images/afgc-dubai-construction-recruitment.webp",
      author: "Wasim Faiz",
      excerpt:
        "2027 field compliance guide to Dubai construction safety cards (DM/Trakhees/EIAC for crane operators, riggers, scaffolders), June 15–Sept 15 Midday Work Ban, Decree-Law 33/2021 1.25x & 1.50x overtime formulas, WPS salary audits, and 21/30-day End-of-Service Gratuity calculations in AED & INR.",
      tags: [
        "Dubai Construction Safety Card",
        "UAE Overtime Calculation",
        "Dubai Midday Break Rules",
        "UAE End of Service Gratuity",
        "WorkWise Visa",
      ],
      metaTitle: "Dubai Construction Safety & Overtime 2027 | WorkWise Visa",
      metaDescription:
        "2027 Dubai site compliance guide: EIAC crane & rigger safety cards, Midday Work Ban, 1.25x/1.50x overtime pay math & End-of-Service Gratuity.",
      metaKeywords:
        "Dubai safety cards, UAE construction overtime, UAE gratuity calculator, Trakhees EIAC",
      content: c69,
      published: true,
      featured: false,
    },
    {
      id: "blog-70",
      title:
        "Passport Seva PCC Online Booking, Police Verification & Country Validity Matrix 2027: PSK Steps, Fees & Fixing Delays",
      slug: "police-clearance-certificate-pcc-gulf-work-visas-passport-office-guide-2026",
      category: "Visa Compliance & Guides",
      date: "Dec 07, 2026",
      readTime: "16 min read",
      image: "/images/work-visa-check-online-passport-guide.webp",
      author: "Wasim Faiz",
      excerpt:
        "2027 practical walkthrough for booking a Passport Seva PCC online (₹500 fee, no Tatkaal), clearing mPassport Police App verification in 5–12 days, fixing Present Address mismatches, RPO vs local police rules, and exact 3-month vs 6-month PCC expiry windows across Kuwait, Saudi, UAE & Europe.",
      tags: [
        "Passport Seva PCC Booking",
        "PCC Police Verification India",
        "mPassport Police App",
        "PCC Validity Gulf Europe",
        "WorkWise Visa",
      ],
      metaTitle: "PSK PCC Booking & Validity Guide 2027 | WorkWise Visa",
      metaDescription:
        "2027 Passport Seva PCC guide: online ₹500 booking, mPassport verification steps, fixing address mismatch & 3-mo vs 6-mo country validity.",
      metaKeywords:
        "PSK PCC booking, police clearance validity, mPassport PCC India, RPO PCC",
      content: c70,
      published: true,
      featured: false,
    },
    {
      id: "blog-71",
      title:
        "Takamol SVP Test Centers in India, Exam Format & Re-Test Fee Guide 2027: CBT Theory vs Practical Workshop Rules",
      slug: "takamol-skill-verification-program-saudi-work-visa-guide-2026",
      category: "Trade Testing",
      date: "Dec 08, 2026",
      readTime: "16 min read",
      image: "/images/saudi-arabia-work-visa-guide.webp",
      author: "Wasim Faiz",
      excerpt:
        "2027 exam-day manual for Takamol SVP trade testing in India (Delhi NCR, Mumbai, Hyderabad, Chennai, Kochi, Lucknow, Patna). Covers 45–60 min multilingual CBT theory, 2–3 hr practical workshop grading, instant fail triggers for electricians/welders/HVAC/plumbers, and official re-test rules.",
      tags: [
        "Takamol SVP Test Centers India",
        "SVP Practical Exam Format",
        "Takamol Re Test Rules",
        "Saudi Trade Test Workshop",
        "WorkWise Visa",
      ],
      metaTitle: "Takamol SVP Test Centers India 2027 | WorkWise Visa",
      metaDescription:
        "2027 Takamol SVP exam guide: India test centers, Hindi/Urdu CBT theory vs 3-hr practical workshop, instant fail pitfalls & re-test rules.",
      metaKeywords:
        "Takamol test centers India, SVP practical exam, Saudi trade test retest, PACC India",
      content: c71,
      published: true,
      featured: false,
    },
    {
      id: "blog-72",
      title:
        "Saudi Arabia SVP Regulated Trades List, Qiwa Profession Mapping & Exemption Guide 2027: 23+ Occupations & Visa Rules",
      slug: "saudi-arabia-skill-verification-program-takamol-trade-test-guide-2026",
      category: "Trade Testing",
      date: "Dec 09, 2026",
      readTime: "15 min read",
      image: "/images/neom-project-recruitment-guide.webp",
      author: "Wasim Faiz",
      excerpt:
        "2027 compliance reference for Saudi Arabia's 23+ regulated SVP trades, SCE engineer vs general helper (Amel) vs SCFHS medical exemptions, aligning Enjaz visa profession codes with bilingual Qiwa contracts, and resolving inside-KSA Iqama renewal SVP holds.",
      tags: [
        "Saudi SVP Trades List 2027",
        "Qiwa Profession Mapping",
        "Takamol Exemptions SCE Amel",
        "Saudi Iqama Renewal SVP",
        "WorkWise Visa",
      ],
      metaTitle: "Saudi SVP 23 Trades & Exemptions 2027 | WorkWise Visa",
      metaDescription:
        "2027 Saudi SVP regulated trades list: 23+ mandatory crafts, SCE engineer & Amel helper exemptions, Qiwa profession matching & Iqama renewal rules.",
      metaKeywords:
        "Saudi SVP trades list, Qiwa profession match, Takamol exemptions, SCE vs SVP",
      content: c72,
      published: true,
      featured: false,
    },
  ];

  // Validate lengths, FAQs, and Mermaid before writing
  for (const b of newBlogs) {
    const faqs = [...b.content.matchAll(/### Q\d+:[^\n]+\n\n\*\*Answer:\*\*/g)].length;
    const mermaid = b.content.match(/```mermaid[\s\S]*?```/)[0];
    const badParens = /\[[^\]]*[()][^\]]*\]/.test(mermaid);
    console.log(b.id, {
      metaTitle: b.metaTitle.length,
      metaDesc: b.metaDescription.length,
      metaKey: b.metaKeywords.length,
      chars: b.content.length,
      faqs,
      badParens,
    });
    if (b.metaTitle.length > 60 || b.metaDescription.length > 158 || b.metaKeywords.length > 100 || faqs < 8 || badParens) {
      throw new Error("Validation failed for " + b.id);
    }
  }

  let dataContent = fs.readFileSync("lib/data.ts", "utf8");
  for (const b of newBlogs) {
    if (dataContent.includes(`"${b.id}"`) || dataContent.includes(`"${b.slug}"`)) {
      throw new Error(`Already exists in lib/data.ts: ${b.id} / ${b.slug}`);
    }
  }

  const markerCRLF = "];\r\n\r\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const markerLF = "];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const activeMarker = dataContent.includes(markerCRLF)
    ? markerCRLF
    : dataContent.includes(markerLF)
    ? markerLF
    : null;
  if (!activeMarker) throw new Error("Missing end marker in lib/data.ts");

  const insertion = `,\n${newBlogs.map((b) => JSON.stringify(b, null, 2)).join(",\n")}\n${activeMarker}`;
  dataContent = dataContent.replace(activeMarker, insertion);
  fs.writeFileSync("lib/data.ts", dataContent, "utf8");
  console.log("Updated lib/data.ts cleanly with blog-69..72");

  // Also upsert cleanly into MongoDB Atlas
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");
  for (const b of newBlogs) {
    await col.updateOne(
      { slug: b.slug },
      {
        $set: {
          title: b.title,
          slug: b.slug,
          category: b.category,
          excerpt: b.excerpt,
          content: b.content,
          image: b.image,
          author: b.author,
          readTime: b.readTime,
          tags: b.tags,
          metaTitle: b.metaTitle,
          metaDescription: b.metaDescription,
          metaKeywords: b.metaKeywords,
          published: true,
          featured: false,
          date: b.date,
        },
        $setOnInsert: { views: 500, createdAt: new Date() },
      },
      { upsert: true }
    );
  }
  const totalMongo = await col.countDocuments({});
  console.log("Total MongoDB blogs now:", totalMongo);
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
