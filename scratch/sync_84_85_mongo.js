require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

function extractFullBlog(src, id) {
  const regex = new RegExp(`\\{[\\s\\n]*"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{[\\s\\n]*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) throw new Error(`Missing block for ${id}`);
  const raw = m[0].replace(/,\s*$/, "");
  return JSON.parse(raw);
}

function extractContent(src, id) {
  const regex = new RegExp(`\\{[\\s\\n]*"?id"?:\\s*"${id}"[\\s\\S]*?(?=\\n\\s*\\{[\\s\\n]*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) throw new Error(`Missing block for ${id}`);
  const slug = m[0].match(/"?slug"?:\s*"([^"]+)"/)?.[1];
  const cm = m[0].match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const content = cm[1].startsWith('"') ? JSON.parse(cm[1]) : cm[1].slice(1, -1);
  return { id, slug, content };
}

async function run() {
  const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");

  // Upsert new blogs blog-84 & blog-85 with full document
  for (const id of ["blog-84", "blog-85"]) {
    const doc = extractFullBlog(src, id);
    const res = await col.updateOne(
      { $or: [{ id: doc.id }, { slug: doc.slug }] },
      { $set: doc },
      { upsert: true }
    );
    console.log(`Upsert ${id} (${doc.slug}): matched=${res.matchedCount}, modified=${res.modifiedCount}, upserted=${res.upsertedCount}`);
  }

  // Update interlinked blogs content
  for (const id of ["blog-18", "blog-24", "blog-56", "blog-60", "blog-61", "blog-62", "blog-68"]) {
    const data = extractContent(src, id);
    const res = await col.updateOne(
      { $or: [{ id: data.id }, { slug: data.slug }] },
      { $set: { content: data.content } }
    );
    console.log(`Update ${id} (${data.slug}): matched=${res.matchedCount}, modified=${res.modifiedCount}`);
  }

  const totalCount = await col.countDocuments({});
  console.log("Total blogs in MongoDB Atlas:", totalCount);
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
