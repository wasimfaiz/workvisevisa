require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const fs = require("fs");
const mongoose = require("mongoose");

const part1 = require("./blogs_73_83_part1.js");
const part2 = require("./blogs_73_83_part2.js");
const newBlogs = [...part1, ...part2];

async function run() {
  for (const b of newBlogs) {
    const faqs = [...b.content.matchAll(/### Q\d+:[^\n]+\n\n\*\*Answer:\*\*/g)].length;
    const mermaidMatch = b.content.match(/```mermaid[\s\S]*?```/);
    const badParens = mermaidMatch ? /\[[^\]]*[()][^\]]*\]/.test(mermaidMatch[0]) : true;
    console.log(b.id, {
      metaTitle: b.metaTitle.length,
      metaDesc: b.metaDescription.length,
      metaKey: b.metaKeywords.length,
      chars: b.content.length,
      faqs,
      badParens,
    });
    if (
      b.metaTitle.length > 60 ||
      b.metaDescription.length > 158 ||
      b.metaKeywords.length > 100 ||
      faqs < 5 ||
      badParens
    ) {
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
  console.log("Updated lib/data.ts cleanly with blog-73..83");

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
