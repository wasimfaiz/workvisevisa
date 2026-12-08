require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");
  const all = await col.find({}).project({ _id: 1, title: 1, slug: 1, date: 1 }).toArray();

  console.log("Total docs in MongoDB:", all.length);
  const bySlug = {};
  for (const d of all) {
    bySlug[d.slug] = (bySlug[d.slug] || 0) + 1;
  }
  const dupSlugs = Object.entries(bySlug).filter(([, c]) => c > 1);
  console.log("Exact duplicate slugs:", dupSlugs);

  // Check same date duplicates
  const byDate = {};
  for (const d of all) {
    byDate[d.date] = byDate[d.date] || [];
    byDate[d.date].push(`${d._id} :: ${d.slug} :: ${d.title.slice(0, 60)}`);
  }
  Object.entries(byDate).forEach(([dt, list]) => {
    if (list.length > 1) {
      console.log(`\nDate with multiple posts [${dt}]:`);
      list.forEach((x) => console.log("  ", x));
    }
  });

  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
