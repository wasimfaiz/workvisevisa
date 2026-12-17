const fs = require("fs");
const path = require("path");

const targetSlugs = [
  "czech-republic-employee-card-eu-blue-card-work-visa-guide",
  "portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide",
  "spain-work-visa-digital-nomad-eu-blue-card-guide",
  "denmark-positive-list-pay-limit-fast-track-work-visa-guide",
  "uae-golden-visa-10-year-green-visa-5-year-salary-freelancer-guide",
  "austria-red-white-red-card-shortage-occupations-work-visa-guide",
  "emigrate-portal-ecr-vs-ecnr-passport-rules-18-countries-clearance-guide",
];

const counts = Object.fromEntries(targetSlugs.map((s) => [s, 0]));

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (["node_modules", ".next", ".git", "scratch"].includes(e.name)) continue;
      walk(p);
    } else if (e.isFile() && /\.(ts|tsx)$/.test(e.name)) {
      const c = fs.readFileSync(p, "utf8");
      for (const s of targetSlugs) {
        const matches = c.match(new RegExp(`\\/blogs\\/${s}`, "g"));
        if (matches) counts[s] += matches.length;
      }
    }
  }
}

["app", "components", "lib"].forEach(walk);
console.log("Inbound contextual link counts (outside slug definition):", counts);
