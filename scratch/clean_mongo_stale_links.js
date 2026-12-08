require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");
const fs = require("fs");

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");

  const stale = await col
    .find({
      $or: [
        { content: /\/jobs\?/ },
        { content: /\/track-application/ },
        { content: /\]\(\/contact\)/ },
      ],
    })
    .project({ slug: 1, title: 1 })
    .toArray();

  console.log("Stale docs in MongoDB with /jobs?, /track-application, or /contact:", stale.length);
  stale.forEach((d) => console.log(" -", d.slug));

  if (stale.length > 0) {
    // Sync those docs from lib/data.ts or clean links directly in MongoDB
    const dataRaw = fs.readFileSync("lib/data.ts", "utf8");
    for (const d of stale) {
      // Clean directly using exact same canonical replacements
      const doc = await col.findOne({ _id: d._id });
      let updated = doc.content;
      updated = updated.replace(/\/jobs\?[^\s)"'\\]+/g, "/jobs");
      updated = updated.replace(/\]\(\/track-application\)/g, "](/track)");
      updated = updated.replace(/\]\(\/contact\)/g, "](/about)");
      await col.updateOne({ _id: d._id }, { $set: { content: updated } });
      console.log("Cleaned MongoDB doc:", d.slug);
    }
  }

  // Re-verify
  const rem = await col.countDocuments({
    $or: [
      { content: /\/jobs\?/ },
      { content: /\/track-application/ },
      { content: /\]\(\/contact\)/ },
    ],
  });
  console.log("Remaining stale docs in MongoDB:", rem);

  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
