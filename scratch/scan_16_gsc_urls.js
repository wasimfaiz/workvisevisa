require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

const legacySlugs = [
  "dubai-construction-work-complete-guide-jobs-salaries-visas-recruitment-2026",
  "police-clearance-certificate-pcc-gulf-work-visas-passport-office-guide-2026",
  "takamol-skill-verification-program-saudi-work-visa-guide-2026",
  "saudi-arabia-skill-verification-program-takamol-trade-test-guide-2026",
  "qatar-visa-center-qvc-biometrics-medical-guide-2026",
  "gamca-wafid-medical-examination-rules-gulf-visa-fit-unfit-guide-2026",
  "croatia-work-visa-complete-guide-2026-mup-crovisa-jobs-salary-pr",
  "kuwait-work-visa-article-18-regulations-degree-attestation-2026",
  "wafid-gamca-medical-test-gulf-visa-complete-guide-2026",
  "kuwait-work-visa-reopening-degree-attestation-guide-2026",
  "search_term_string",
  "/jobs?",
];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (["node_modules", ".next", ".git", "scratch"].includes(e.name)) continue;
      walk(p);
    } else if (e.isFile() && /\.(ts|tsx|js|mjs|json|txt|xml)$/.test(e.name)) {
      const c = fs.readFileSync(p, "utf8");
      c.split("\n").forEach((line, idx) => {
        for (const s of legacySlugs) {
          if (line.includes(s)) {
            console.log(`[CODE] ${p}:${idx + 1} -> ${s}`);
          }
        }
      });
    }
  }
}

async function run() {
  ["app", "components", "lib", "public", "data"].forEach(walk);

  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection("blogs");
  const docs = await col.find({}).project({ slug: 1, content: 1 }).toArray();
  for (const d of docs) {
    for (const s of legacySlugs) {
      if ((d.slug && d.slug.includes(s)) || (d.content && d.content.includes(s))) {
        console.log(`[MONGO] slug=${d.slug} contains -> ${s}`);
      }
    }
  }
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
