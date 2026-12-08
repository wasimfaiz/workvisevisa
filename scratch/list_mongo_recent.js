require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");
  const all = await col.find({}).project({ _id: 1, title: 1, slug: 1, date: 1, published: 1 }).toArray();
  console.log("Total MongoDB blogs:", all.length);
  all.slice(-15).forEach((d) => console.log(`${d._id} | ${d.date} | ${d.slug} | ${d.title.slice(0, 65)}`));
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
