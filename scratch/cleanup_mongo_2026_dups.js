require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");
const fs = require("fs");

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");

  // 1. Delete strictly the 2 duplicate 2026 docs for eMigrate & Austria
  const delRes = await col.deleteMany({
    _id: {
      $in: [
        new mongoose.Types.ObjectId("6b144d95ced05ae0abe83f53"),
        new mongoose.Types.ObjectId("6b144d96ced05ae0abe83f54"),
      ],
    },
    slug: {
      $in: [
        "emigrate-portal-ecr-vs-ecnr-passport-rules-18-countries-emigration-clearance-guide-2026",
        "austria-red-white-red-card-shortage-occupations-work-visa-guide-2026-points-salary-vfs",
      ],
    },
  });
  console.log("Deleted 2026 duplicate docs:", delRes.deletedCount);

  // 2. Sync blogs 56-63 from lib/data.ts into MongoDB by matching exact slug
  const dataRaw = fs.readFileSync("lib/data.ts", "utf8");
  const slugsToSync = [
    "germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab",
    "usa-work-visa-guide-2026-h1b-wage-weighted-lottery-l1-h2b-eb3-green-card",
    "italy-work-visa-decreto-flussi-2026-2027-guide-click-day-nulla-osta-salaries",
    "new-zealand-accredited-employer-work-visa-aewv-guide-2026-median-wage-green-list-pr",
    "netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv",
    "ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs",
    "austria-red-white-red-card-shortage-occupations-work-visa-guide",
    "emigrate-portal-ecr-vs-ecnr-passport-rules-18-countries-clearance-guide",
  ];

  // Parse JSON objects for blog-56..63 safely by slicing from "id": "blog-56" to rawBlogPosts end
  const startIdx = dataRaw.indexOf('  "id": "blog-56"');
  const openBraceIdx = dataRaw.lastIndexOf("{", startIdx);
  const endMarkerIdx = dataRaw.indexOf("];\r\n\r\nexport const blogPosts") !== -1
    ? dataRaw.indexOf("];\r\n\r\nexport const blogPosts")
    : dataRaw.indexOf("];\n\nexport const blogPosts");
  const jsonArrayStr = "[" + dataRaw.slice(openBraceIdx, endMarkerIdx) + "]";
  const recentPosts = JSON.parse(jsonArrayStr);

  let updatedCount = 0;
  for (const s of slugsToSync) {
    const post = recentPosts.find((p) => p.slug === s);
    if (!post) throw new Error("Missing post in lib/data.ts for slug: " + s);

    const updateFields = {
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      tags: post.tags,
      metaTitle: post.metaTitle || post.title,
      metaDescription: post.metaDescription || post.excerpt,
      metaKeywords: post.metaKeywords || (post.tags ? post.tags.join(", ") : ""),
    };

    const res = await col.updateOne({ slug: s }, { $set: updateFields });
    if (res.matchedCount === 1) updatedCount++;
    console.log(`Synced ${post.id} (${s}): matched=${res.matchedCount}, modified=${res.modifiedCount}`);
  }

  // 3. Verify final state in MongoDB
  const finalTotal = await col.countDocuments({});
  const remainingAustriaEmigrate = await col
    .find({ slug: /austria|emigrate/i })
    .project({ _id: 1, slug: 1, title: 1, date: 1 })
    .toArray();

  console.log({
    updatedCount,
    finalTotalInMongo: finalTotal,
    remainingAustriaEmigrate,
  });

  await mongoose.disconnect();
}

run().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
