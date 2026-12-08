const fs = require("fs");

// First update scratch markdown files for blog-62 and blog-63 to 2027
let austriaMd = fs.readFileSync("scratch/austria_blog_content.md", "utf8");
austriaMd = austriaMd
  .replace(
    "# Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2026: Points Calculator, €3,465 / €55,678 Thresholds, 6-Month Job Seeker Visa & VFS India",
    "# Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2027: Points Calculator, €3,465 / €55,678 Thresholds, 6-Month Job Seeker Visa & VFS India"
  )
  .replace(
    "Austria has rapidly become one of 2026's fastest-trending Schengen work destinations",
    "Austria has rapidly become one of 2027's fastest-trending Schengen work destinations"
  )
  .replace(
    "In 2026, Austria combines three structural advantages",
    "Entering 2027, Austria combines three structural advantages"
  )
  .replace(
    "**What Are the 2026 Austria RWR Card Points Cut-Offs?**",
    "**What Are the 2026–2027 Austria RWR Card Points Cut-Offs?**"
  )
  .replace(
    "**2026 Minimum Salary Floors:**",
    "**Statutory Salary Floors (Updated for 2026–2027):**"
  )
  .replace(
    "## 2. Which Austria Work Visa Track Fits You? (2026 Comparison Matrix)",
    "## 2. Which Austria Work Visa Track Fits You? (2027 Comparison Matrix)"
  )
  .replace(
    "| Visa / Permit Track (2026) |",
    "| Visa / Permit Track (2026–2027) |"
  )
  .replace(
    "## 3. Exact 2026 Points Breakdown: 70/100 vs. 55/90 Scoring Tables",
    "## 3. Exact 2027 Points Breakdown: 70/100 vs. 55/90 Scoring Tables"
  )
  .replace(
    "## 4. Top High-Demand Shortage Occupations Hiring Indians in Austria (2026)",
    "## 4. Top High-Demand Shortage Occupations Hiring Indians in Austria (2027)"
  )
  .replace(
    "Austria's **2026 Skilled Workers Regulation (*Fachkräfteverordnung*)** protects",
    "Austria's annual **Skilled Workers Regulation (*Fachkräfteverordnung*, renewed each year for 2026–2027)** protects"
  )
  .replace(
    "## 7. High-Demand Austrian Roles & 2026 Salary Breakdown (14-Pay EUR & INR)",
    "## 7. High-Demand Austrian Roles & 2027 Salary Breakdown (14-Pay EUR & INR)"
  )
  .replace(
    "### Q1: How many points are needed for the Austria Red-White-Red Card in 2026?",
    "### Q1: How many points are needed for the Austria Red-White-Red Card in 2027?"
  )
  .replace(
    "**Answer:** Austria uses two main cut-offs in 2026:",
    "**Answer:** Austria continues using two primary cut-offs under `migration.gv.at`:"
  )
  .replace(
    "### Q2: What is the minimum salary for an Austria Work Visa in 2026?",
    "### Q2: What is the minimum salary for an Austria Work Visa in 2027?"
  )
  .replace(
    "### Q5: How much is the official Austrian Red-White-Red Card government fee in 2026?",
    "### Q5: How much is the official Austrian Red-White-Red Card government fee in 2027?"
  )
  .replace(
    "## 10. Conclusion: Smart Action Plan for Austria 2026",
    "## 10. Conclusion: Smart Action Plan for Austria 2027"
  )
  .replace(
    "high-certainty Schengen pathway in 2026.",
    "high-certainty Schengen pathway heading into 2027."
  );

fs.writeFileSync("scratch/austria_blog_content.md", austriaMd, "utf8");

let emigrateMd = fs.readFileSync("scratch/emigrate_ecr_blog_content.md", "utf8");
emigrateMd = emigrateMd
  .replace(
    "# eMigrate Portal, ECR vs ECNR Passport Rules & 18 ECR Countries Clearance Guide 2026: How to Convert ECR to ECNR, Mandatory Rules for Gulf & Malaysia Jobs & Agent Check",
    "# eMigrate Portal, ECR vs ECNR Passport Rules & 18 ECR Countries Clearance Guide 2027: How to Convert ECR to ECNR, Mandatory Rules for Gulf & Malaysia Jobs & Agent Check"
  )
  .replace(
    "> 📌 **2026 Statutory Overview & Key Compliance Rules:**",
    "> 📌 **2027 Statutory Overview & Key Compliance Rules:**"
  )
  .replace(
    "## 1. Directory of Official Indian Emigration, Passport & Grievance Portals (2026)",
    "## 1. Directory of Official Indian Emigration, Passport & Grievance Portals (2027)"
  )
  .replace(
    "## 3. The Complete Official List of 18 Notified ECR Countries (2026)",
    "## 3. The Complete Official List of 18 Notified ECR Countries (2027)"
  )
  .replace(
    "### Q5: How can I convert my ECR passport to ECNR (Non-ECR) in 2026?",
    "### Q5: How can I convert my ECR passport to ECNR (Non-ECR) in 2027?"
  );

fs.writeFileSync("scratch/emigrate_ecr_blog_content.md", emigrateMd, "utf8");

// Now read lib/data.ts and update blogs 56-63 carefully
let data = fs.readFileSync("lib/data.ts", "utf8");

const replacements = [
  // BLOG 56 (Germany - keep slug, add 2027 Blue Card €53,100 / €48,108.60)
  [
    `"title": "Germany Work Visa & Opportunity Card (Chancenkarte) Complete Guide 2026: EU Blue Card €50,700 Threshold, 6-Point System, Sperrkonto (€1,091/mo), ZAB Recognition & VFS India"`,
    `"title": "Germany Work Visa & Opportunity Card (Chancenkarte) Complete Guide 2027: EU Blue Card €53,100 Threshold, 6-Point System, Sperrkonto (€1,091/mo), ZAB & VFS India"`,
  ],
  [
    `"Authoritative 2026 master guide to securing a Germany Work Visa and Opportunity Card (Chancenkarte § 20a). Detailed breakdown of the 6-point assessment, EU Blue Card €50,700 & €45,934.20 thresholds, Experience-Based Recognition (§ 19c Abs. 2), Sperrkonto (€1,091/mo), Anabin/ZAB equivalence, CSP online filing, 10 trade & IT salaries in EUR/INR, and 21-month fast-track PR."`,
    `"Authoritative 2027 master guide to securing a Germany Work Visa and Opportunity Card (Chancenkarte § 20a). Updated with Germany's 2027 EU Blue Card thresholds (€53,100 standard / €48,108.60 shortage, vs €50,700 / €45,934.20 in 2026), 6-point assessment, Experience-Based Recognition (§ 19c Abs. 2), Sperrkonto (€1,091/mo), Anabin/ZAB equivalence, CSP online filing, 10 trade & IT salaries in EUR/INR, and 21-month fast-track PR."`,
  ],
  [
    `"Chancenkarte 2026"`,
    `"Chancenkarte 2027"`,
  ],
  [
    `# Germany Work Visa & Opportunity Card (Chancenkarte) Complete Guide 2026: EU Blue Card €50,700 Threshold, 6-Point System, Sperrkonto (€1,091/mo), ZAB Recognition & VFS India`,
    `# Germany Work Visa & Opportunity Card (Chancenkarte) Complete Guide 2027: EU Blue Card €53,100 Threshold, 6-Point System, Sperrkonto (€1,091/mo), ZAB & VFS India`,
  ],
  [
    `the **EU Blue Card (§ 18g)** featuring updated 2026 salary thresholds (**€50,700 standard / €45,934.20 shortage**)`,
    `the **EU Blue Card (§ 18g)** featuring indexed salary thresholds rising from 2026 (**€50,700 standard / €45,934.20 shortage**) to **2027 (€53,100 gross/year standard = 50% of the €106,200 pension ceiling, and €48,108.60 gross/year shortage/recent graduate = 45.3%)**`,
  ],

  // BLOG 57 (USA - keep slug, refresh to 2027 / FY 2027-2028)
  [
    `"title": "USA Work Visa Guide 2026: H-1B Wage-Weighted Lottery, $215 Registration, L-1 Intra-Company Transfer, H-2B Seasonal Trades & EB-3 Green Card Pathway"`,
    `"title": "USA Work Visa Guide 2027: H-1B Wage-Weighted Lottery, $215 Registration, L-1 Intra-Company Transfer, H-2B Seasonal Trades & EB-3 Green Card Pathway"`,
  ],
  [
    `"Comprehensive 2026 master guide to USA Work Visas for Indian professionals and tradesmen.`,
    `"Comprehensive 2027 master guide to USA Work Visas (FY 2027–2028 cycle) for Indian professionals and tradesmen.`,
  ],
  [
    `"H-1B Visa 2026"`,
    `"H-1B Visa 2027"`,
  ],
  [
    `# USA Work Visa Guide 2026: H-1B Wage-Weighted Lottery, $215 Registration, L-1 Intra-Company Transfer, H-2B Seasonal Trades & EB-3 Green Card Pathway`,
    `# USA Work Visa Guide 2027: H-1B Wage-Weighted Lottery, $215 Registration, L-1 Intra-Company Transfer, H-2B Seasonal Trades & EB-3 Green Card Pathway`,
  ],
  [
    `This authoritative 2026 master manual from **WorkWise Visa** breaks down`,
    `This authoritative 2027 master manual from **WorkWise Visa** breaks down`,
  ],

  // BLOG 58 (Italy - keep slug, highlight 2027 upfront)
  [
    `"title": "Italy Work Visa (Decreto Flussi 2026–2027) Complete Guide for Indians: Click Day Quotas, Nulla Osta, ALI Portal, Salaries in INR & Permesso di Soggiorno"`,
    `"title": "Italy Work Visa 2027 (Decreto Flussi 2026–2027) Guide for Indians: Click Day Quotas, Nulla Osta, ALI Portal, Salaries in INR & Permesso di Soggiorno"`,
  ],
  [
    `# Italy Work Visa (Decreto Flussi 2026–2027) Complete Guide for Indians: Click Day Quotas, Nulla Osta, ALI Portal, Salaries in INR & Permesso di Soggiorno`,
    `# Italy Work Visa 2027 (Decreto Flussi 2026–2027) Guide for Indians: Click Day Quotas, Nulla Osta, ALI Portal, Salaries in INR & Permesso di Soggiorno`,
  ],

  // BLOG 59 (New Zealand - keep slug, refresh to 2027)
  [
    `"title": "New Zealand Accredited Employer Work Visa (AEWV) Complete Guide 2026: NZD $35.00 Median Wage Update, Removal of Blanket Wage Floor, NOL Skill Tiers, Green List PR & VFS India"`,
    `"title": "New Zealand Accredited Employer Work Visa (AEWV) Guide 2027: NZD $35.00 Median Wage, Blanket Floor Removal, NOL Skill Tiers, Green List PR & VFS India"`,
  ],
  [
    `"Comprehensive 2026 master guide to the New Zealand Accredited Employer Work Visa (AEWV) under updated Immigration New Zealand (INZ) regulations.`,
    `"Comprehensive 2027 master guide to the New Zealand Accredited Employer Work Visa (AEWV) carrying forward updated Immigration New Zealand (INZ) regulations.`,
  ],
  [
    `"AEWV New Zealand 2026"`,
    `"AEWV New Zealand 2027"`,
  ],
  [
    `# New Zealand Accredited Employer Work Visa (AEWV) Complete Guide 2026: NZD $35.00 Median Wage Update, Removal of Blanket Wage Floor, NOL Skill Tiers, Green List PR & VFS India`,
    `# New Zealand Accredited Employer Work Visa (AEWV) Guide 2027: NZD $35.00 Median Wage, Blanket Floor Removal, NOL Skill Tiers, Green List PR & VFS India`,
  ],
  [
    `📌 **2026 Policy Executive Summary & Key Facts:**`,
    `📌 **2026–2027 Policy Executive Summary & Key Facts:**`,
  ],

  // BLOG 60 (Netherlands - keep slug, highlight 2027 27% tax ruling €50,436)
  [
    `"title": "Netherlands Highly Skilled Migrant (HSM) & EU Blue Card Complete Guide 2026: IND Salary Thresholds (€5,942 / €4,357), 30% to 27% Tax Ruling, Recognized Sponsors & MVV VFS India"`,
    `"title": "Netherlands Highly Skilled Migrant (HSM) & EU Blue Card Guide 2027: IND Thresholds, 27% Tax Ruling (€50,436), Recognized Sponsors & MVV VFS India"`,
  ],
  [
    `"Authoritative 2026 master guide to the Netherlands Highly Skilled Migrant (Kennismigrant) & EU Blue Card framework.`,
    `"Authoritative 2027 master guide to the Netherlands Highly Skilled Migrant (Kennismigrant) & EU Blue Card framework, featuring the Jan 1, 2027 27% Expat Tax Ruling (€50,436 / €38,388) and IND thresholds.`,
  ],
  [
    `"Kennismigrant 2026"`,
    `"Kennismigrant 2027"`,
  ],
  [
    `"IND Salary Threshold 2026"`,
    `"IND Salary Threshold 2027"`,
  ],
  [
    `# Netherlands Highly Skilled Migrant (HSM) & EU Blue Card Complete Guide 2026: IND Salary Thresholds (€5,942 / €4,357), 30% to 27% Tax Ruling, Recognized Sponsors & MVV VFS India`,
    `# Netherlands Highly Skilled Migrant (HSM) & EU Blue Card Guide 2027: IND Thresholds, 27% Tax Ruling (€50,436), Recognized Sponsors & MVV VFS India`,
  ],

  // BLOG 61 (Ireland - keep slug, refresh to 2027 under March 2026 MAR roadmap)
  [
    `"title": "Ireland Critical Skills & General Employment Permit Guide 2026: DETE March 2026 Salary Thresholds (€40,904 / €36,605), 21-Month Stamp 4 PR, IRP & VFS India"`,
    `"title": "Ireland Critical Skills & General Employment Permit Guide 2027: DETE Salary Thresholds (€40,904 / €36,605), 21-Month Stamp 4 PR, IRP & VFS India"`,
  ],
  [
    `"Comprehensive 2026 master guide to Ireland Critical Skills (CSEP) and General Employment Permits (GEP) under DETE March 1, 2026 salary thresholds (€40,904 CSEP / €36,605 GEP / €32,691 care & horticulture).`,
    `"Comprehensive 2027 master guide to Ireland Critical Skills (CSEP) and General Employment Permits (GEP) under DETE's active Minimum Annual Remuneration roadmap (€40,904 CSEP / €36,605 GEP / €32,691 care & horticulture).`,
  ],
  [
    `"DETE Salary Threshold 2026"`,
    `"DETE Salary Threshold 2027"`,
  ],
  [
    `# Ireland Critical Skills & General Employment Permit Guide 2026: DETE March 2026 Salary Thresholds (€40,904 / €36,605), 21-Month Stamp 4 PR, IRP & VFS India`,
    `# Ireland Critical Skills & General Employment Permit Guide 2027: DETE Salary Thresholds (€40,904 / €36,605), 21-Month Stamp 4 PR, IRP & VFS India`,
  ],
  [
    `📌 **2026 Key Policy & Salary Thresholds Overview:**`,
    `📌 **2026–2027 Key Policy & Salary Thresholds Overview:**`,
  ],

  // BLOG 62 (Austria - not deployed yet -> evergreen slug + 2027 Title/Meta/Content)
  [
    `"title": "Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2026: Points Calculator, €3,465 / €55,678 Thresholds & 6-Month Job Seeker Visa"`,
    `"title": "Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2027: Points Calculator, €3,465 / €55,678 Thresholds & 6-Month Job Seeker Visa"`,
  ],
  [
    `"slug": "austria-red-white-red-card-shortage-occupations-work-visa-guide-2026-points-salary-vfs"`,
    `"slug": "austria-red-white-red-card-shortage-occupations-work-visa-guide"`,
  ],
  [
    `"Complete 2026 guide to the Austria Red-White-Red (RWR) Card`,
    `"Complete 2027 guide to the Austria Red-White-Red (RWR) Card`,
  ],
  [
    `"Austria Shortage Occupations 2026"`,
    `"Austria Shortage Occupations 2027"`,
  ],
  [
    `"Austria EU Blue Card 2026"`,
    `"Austria EU Blue Card 2027"`,
  ],
  [
    `"metaTitle": "Austria Red-White-Red Card Guide 2026: Points, Salary & VFS"`,
    `"metaTitle": "Austria Red-White-Red Card Guide 2027: Points, Salary & VFS"`,
  ],
  [
    `"metaDescription": "2026 Austria Red-White-Red Card guide:`,
    `"metaDescription": "2027 Austria Red-White-Red Card guide:`,
  ],
  [
    `"metaKeywords": "Austria Red White Red Card 2026,`,
    `"metaKeywords": "Austria Red White Red Card 2027, Austria Red White Red Card 2026,`,
  ],

  // BLOG 63 (eMigrate - not deployed yet -> evergreen slug + 2027 Title/Meta/Content)
  [
    `"title": "eMigrate Portal, ECR vs ECNR Passport Rules & 18 ECR Countries Clearance Guide 2026: ECR to ECNR Conversion, Gulf & Malaysia Jobs & Agent Check"`,
    `"title": "eMigrate Portal, ECR vs ECNR Passport Rules & 18 ECR Countries Clearance Guide 2027: ECR to ECNR Conversion, Gulf & Malaysia Jobs & Agent Check"`,
  ],
  [
    `"slug": "emigrate-portal-ecr-vs-ecnr-passport-rules-18-countries-emigration-clearance-guide-2026"`,
    `"slug": "emigrate-portal-ecr-vs-ecnr-passport-rules-18-countries-clearance-guide"`,
  ],
  [
    `"Complete 2026 MEA eMigrate & Passport Seva guide for Indian workers:`,
    `"Complete 2027 MEA eMigrate & Passport Seva guide for Indian workers:`,
  ],
  [
    `"18 ECR Countries List 2026"`,
    `"18 ECR Countries List 2027"`,
  ],
  [
    `"metaTitle": "eMigrate & ECR vs ECNR Rules 2026: 18 Countries & Clearance"`,
    `"metaTitle": "eMigrate & ECR vs ECNR Rules 2027: 18 Countries & Clearance"`,
  ],
  [
    `"metaDescription": "Complete 2026 eMigrate & ECR vs ECNR guide:`,
    `"metaDescription": "Complete 2027 eMigrate & ECR vs ECNR guide:`,
  ],
  [
    `"metaKeywords": "eMigrate portal 2026,`,
    `"metaKeywords": "eMigrate portal 2027, eMigrate portal 2026,`,
  ],
];

let applied = 0;
for (const [oldStr, newStr] of replacements) {
  if (!data.includes(oldStr)) {
    throw new Error("Missing target string in lib/data.ts: " + oldStr.slice(0, 100));
  }
  data = data.split(oldStr).join(newStr);
  applied++;
}

// Replace blog-62 and blog-63 full content strings with updated 2027 markdown
const oldAustriaJson = JSON.stringify(fs.readFileSync("scratch/austria_blog_content.md", "utf8"));
// Wait: we already updated scratch/austria_blog_content.md above, so replace directly by locating blog-62/63 content lines!
const lines = data.split("\n");
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"id": "blog-62"')) {
    for (let j = i; j < i + 30; j++) {
      if (lines[j].trim().startsWith('"content":')) {
        lines[j] = `  "content": ${JSON.stringify(austriaMd)},`;
        applied++;
        break;
      }
    }
  }
  if (lines[i].includes('"id": "blog-63"')) {
    for (let j = i; j < i + 30; j++) {
      if (lines[j].trim().startsWith('"content":')) {
        lines[j] = `  "content": ${JSON.stringify(emigrateMd)},`;
        applied++;
        break;
      }
    }
  }
}

data = lines.join("\n");
// Update Last Updated timestamps on blogs 58-61 to December 2026
data = data.split("*Last Updated: November 2026 | Verified by WorkWise Visa Compliance Team*").join("*Last Updated: December 2026 | Verified by WorkWise Visa Compliance Team*");

fs.writeFileSync("lib/data.ts", data, "utf8");
console.log("Applied updates:", applied);
