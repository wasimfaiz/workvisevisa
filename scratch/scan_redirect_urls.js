const fs = require("fs");
const path = require("path");

const targets = [
  "uk-european-caregiver-work-visa-complete-guide-2026",
  "gulf-gcc-work-visa-complete-guide-2026-saudi-uae-qatar-kuwait-oman-bahrain",
  "dubai-residence-permit-complete-guide-2026-pathways-application-fees-rules",
  "saudi-arabia-neom-work-visa-recruitment-guide-2026",
  "police-clearance-certificate-pcc-gulf-work-visas-passport-office-guide-2026",
  "track-application",
  "/jobs?",
  "search_term_string",
  "/privacy\"",
  "/privacy'",
  "/invoice\"",
  "/invoice'",
  "http://workwisevisa.com",
  "https://workwisevisa.com",
];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", ".git"].includes(entry.name)) continue;
      walk(full);
    } else if (entry.isFile() && /\.(ts|tsx|js|mjs|json|txt|xml)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");
      const lines = content.split("\n");
      lines.forEach((line, idx) => {
        for (const t of targets) {
          if (line.includes(t)) {
            console.log(`${full}:${idx + 1} [${t}]: ${line.trim().slice(0, 180)}`);
            break;
          }
        }
      });
    }
  }
}

["app", "components", "lib", "public", "data"].forEach(walk);

