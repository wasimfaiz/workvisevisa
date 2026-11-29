const fs = require("fs");
const path = require("path");

const legacySlugs = [
  "dubai-construction-work-complete-guide-jobs-salaries-visas-recruitment-2026",
  "saudi-arabia-neom-work-visa-recruitment-guide-2026",
  "kuwait-work-visa-reopening-degree-attestation-guide-2026",
  "police-clearance-certificate-pcc-gulf-work-visas-passport-office-guide-2026",
  "wafid-gamca-medical-test-gulf-visa-complete-guide-2026",
  "gulf-gcc-work-visa-complete-guide-2026-saudi-uae-qatar-kuwait-oman-bahrain",
  "dubai-residence-permit-complete-guide-2026-pathways-application-fees-rules",
  "saudi-arabia-skill-verification-program-takamol-trade-test-guide-2026",
  "qatar-visa-center-qvc-biometrics-medical-guide-2026",
  "kuwait-work-visa-article-18-regulations-degree-attestation-2026",
  "uk-european-caregiver-work-visa-complete-guide-2026",
  "dubai-construction-work-visa-salary-recruitment-guide-2026",
  "croatia-work-visa-complete-guide-2026-mup-crovisa-jobs-salary-pr",
  "gamca-wafid-medical-examination-rules-gulf-visa-fit-unfit-guide-2026",
  "takamol-skill-verification-program-saudi-work-visa-guide-2026",
  "/track-application",
  "/privacy\"",
  "/privacy'",
  "/terms\"",
  "/terms'",
  "/refund\"",
  "/refund'",
  "/jobs?",
];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", ".git", "scratch"].includes(entry.name)) continue;
      walk(full);
    } else if (entry.isFile() && /\.(ts|tsx|js|mjs|json)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");
      const lines = content.split("\n");
      lines.forEach((line, idx) => {
        for (const s of legacySlugs) {
          if (line.includes(s)) {
            console.log(`${full}:${idx + 1} -> ${s}`);
          }
        }
        if (/redirect\(|permanentRedirect\(|NextResponse\.redirect/.test(line)) {
          console.log(`[REDIRECT CODE] ${full}:${idx + 1}: ${line.trim()}`);
        }
      });
    }
  }
}

["app", "components", "lib", "data", "proxy.ts", "next.config.ts"].forEach((p) => {
  if (fs.existsSync(p)) {
    if (fs.statSync(p).isDirectory()) walk(p);
    else {
      const lines = fs.readFileSync(p, "utf8").split("\n");
      lines.forEach((l, i) => {
        if (/redirect\(|permanentRedirect\(|NextResponse\.redirect|destination:/.test(l)) {
          console.log(`[REDIRECT CODE] ${p}:${i + 1}: ${l.trim()}`);
        }
      });
    }
  }
});

