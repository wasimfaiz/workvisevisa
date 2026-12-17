require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const targetIds = [
  "blog-18", "blog-19", "blog-24", "blog-50",
  "blog-56", "blog-58", "blog-60", "blog-61", "blog-62",
  "blog-64", "blog-65", "blog-66", "blog-68"
];

function extractBlogData(src, id) {
  const regex = new RegExp(`(\\{[\\s\\n]*"?id"?:\\s*"${id}"[\\s\\S]*?)(?=\\n\\s*\\{[\\s\\n]*"?id"?:\\s*"blog-|\\n\\];)`);
  const m = src.match(regex);
  if (!m) throw new Error(`Missing block for ${id}`);
  const block = m[0];
  const slug = block.match(/"?slug"?:\s*"([^"]+)"/)?.[1];
  const metaTitle = block.match(/"?metaTitle"?:\s*"([^"]+)"/)?.[1];
  const cm = block.match(/"?content"?:\s*("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  const content = cm[1].startsWith('"') ? JSON.parse(cm[1]) : cm[1].slice(1, -1);
  return { id, slug, metaTitle, content };
}

async function run() {
  const src = fs.readFileSync(path.join(process.cwd(), "lib", "data.ts"), "utf8");
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");

  for (const id of targetIds) {
    const data = extractBlogData(src, id);
    const updateFields = { content: data.content };
    if (data.metaTitle) updateFields.metaTitle = data.metaTitle;

    const res = await col.updateOne(
      { $or: [{ id: data.id }, { slug: data.slug }] },
      { $set: updateFields }
    );
    console.log(`${id} (${data.slug}): matched=${res.matchedCount}, modified=${res.modifiedCount}`);
  }

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
