require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log("No MONGODB_URI found in .env.local or .env");
    return;
  }
  await mongoose.connect(uri);
  const col = mongoose.connection.db.collection("blogs");
  const docs = await col
    .find({
      $or: [
        { title: /Austria|eMigrate/i },
        { slug: /austria|emigrate/i },
      ],
    })
    .project({ _id: 1, title: 1, slug: 1, date: 1, published: 1 })
    .toArray();
  console.log("MongoDB Austria/eMigrate docs:", JSON.stringify(docs, null, 2));
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
