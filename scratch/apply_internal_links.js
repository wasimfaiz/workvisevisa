const fs = require("fs");
const path = require("path");

const filePath = path.join(process.cwd(), "lib", "data.ts");
let src = fs.readFileSync(filePath, "utf8");

function replaceBlogFieldOrContent(blogId, handler) {
  const regex = new RegExp(`(\\{[\\s\\n]*"?id"?:\\s*"${blogId}"[\\s\\S]*?)(?=\\n\\s*\\{[\\s\\n]*"?id"?:\\s*"blog-|\\n\\];)`);
  const match = src.match(regex);
  if (!match) {
    throw new Error(`Blog block not found: ${blogId}`);
  }
  const oldBlock = match[0];
  const cm = oldBlock.match(/("?content"?:\s*)("(?:\\.|[^"\\])*"|`[\s\S]*?`)/);
  if (!cm) {
    throw new Error(`Content field not found in ${blogId}`);
  }
  const prefix = cm[1];
  const rawLiteral = cm[2];
  const isJson = rawLiteral.startsWith('"');
  const decodedContent = isJson ? JSON.parse(rawLiteral) : rawLiteral.slice(1, -1);

  const result = handler(oldBlock, decodedContent);
  let newBlock = oldBlock;

  if (result.newMetaTitle) {
    const mtRegex = /("?metaTitle"?:\s*)"([^"]+)"/;
    if (!mtRegex.test(newBlock)) {
      throw new Error(`metaTitle not found in ${blogId}`);
    }
    newBlock = newBlock.replace(mtRegex, `$1"${result.newMetaTitle}"`);
  }

  if (result.newContent && result.newContent !== decodedContent) {
    let encoded;
    if (isJson) {
      encoded = JSON.stringify(result.newContent);
    } else {
      if (result.newContent.includes("`") || result.newContent.includes("${")) {
        throw new Error(`Unsafe template literal characters in ${blogId}`);
      }
      encoded = "`" + result.newContent + "`";
    }
    newBlock = newBlock.replace(prefix + rawLiteral, () => prefix + encoded);
  }

  if (newBlock === oldBlock) {
    throw new Error(`No changes produced for ${blogId}`);
  }

  src = src.replace(oldBlock, () => newBlock);
  console.log(`Updated ${blogId}`);
}

function replaceOnce(text, target, replacement, label) {
  const count = text.split(target).length - 1;
  if (count !== 1) {
    throw new Error(`Expected exact 1 match for [${label}], got ${count}`);
  }
  return text.replace(target, replacement);
}

// 1. blog-62: fix metaTitle truncation + add links to Czechia, Denmark, Spain, Portugal
replaceBlogFieldOrContent("blog-62", (_block, content) => {
  const target =
    "Compare Austria's points-based pathway with neighboring European portals in our [Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [Netherlands HSM Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv), [Ireland Critical Skills Guide](/blogs/ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs), and [Croatia 3-Year Work Permit Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary).";
  const replacement =
    "Compare Austria's points-based pathway with neighboring European portals in our [Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [Czech Republic Employee Card & EU Blue Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Spain Work Visa & Digital Nomad Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Netherlands HSM Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv), [Ireland Critical Skills Guide](/blogs/ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs), and [Croatia 3-Year Work Permit Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary).";
  return {
    newMetaTitle: "Austria RWR Card Guide 2027: Points & VFS | WorkWise Visa",
    newContent: replaceOnce(content, target, replacement, "blog-62 comparison"),
  };
});

// 2. blog-24: add 2027 Europe guides in Related Master Immigration Guides & inline in Czechia section
replaceBlogFieldOrContent("blog-24", (_block, content) => {
  const target1 =
    "### Related Master Immigration Guides:\n" +
    "- [Germany Opportunity Card (Chancenkarte) & EU Blue Card Master Guide 2026](/blogs/germany-opportunity-card-chancenkarte-eu-blue-card-complete-guide-2026)\n" +
    "- [Germany Opportunity Card for Trade Workers & Technicians Guide](/blogs/germany-opportunity-card-chancenkarte-guide-trade-workers-2026)\n" +
    "- [Europe Work Visa for Indian Workers: Poland, Croatia & Romania Master Guide 2026](/blogs/europe-work-visa-for-indian-workers-poland-croatia-romania-guide-2026)\n" +
    "- [Luxembourg Work Visa Master Guide: Salaried Worker, ADEM & High Minimum Wages](/blogs/luxembourg-work-visa-guide-2026-salaried-worker-adem-salaries-culture-guide)";
  const replacement1 =
    target1 +
    "\n- [Czech Republic Employee Card & EU Blue Card Guide 2027: CZK 24,900 Wage & India Quota](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide)" +
    "\n- [Spain Work Visa, EU Blue Card & Digital Nomad Guide 2027: Beckham 24% Tax & BLS India](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide)" +
    "\n- [Portugal Work Visa 2027 (D1, D3 & D8 Digital Nomad Guide): AIMA & VFS India Rules](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide)" +
    "\n- [Denmark Positive List, Pay Limit & Fast-Track Work Visa Guide 2027: SIRI & VFS India](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide)" +
    "\n- [Austria Red-White-Red (RWR) Card & Shortage Occupations Work Visa Guide 2027](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide)";
  let updated = replaceOnce(content, target1, replacement1, "blog-24 related list");

  const target2 =
    "*Official government immigration portals: [Ministry of the Interior of the Czech Republic (mvcr.cz)](https://www.mvcr.cz), [FRIS Foreigners Portal (frs.gov.cz)](https://frs.gov.cz), and the [Ministry of Labour and Social Affairs Vacancies Registry (uradprace.cz)](https://www.uradprace.cz).*";
  const replacement2 =
    target2 +
    "\n\n> **2027 Dedicated Playbook:** For full **CZK 24,900+** salary thresholds, the **Qualified Employee India** quota rules, **OAMP** biometrics, and New Delhi Embassy checklists, explore our complete [Czech Republic Employee Card & EU Blue Card Guide 2027](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide).";
  updated = replaceOnce(updated, target2, replacement2, "blog-24 czechia inline");

  return { newContent: updated };
});

// 3. blog-56 (Germany): add Czechia, Denmark, Spain, Portugal
replaceBlogFieldOrContent("blog-56", (_block, content) => {
  const target =
    "Compare Germany's job-seeker route with other leading European & global work destinations in our [France Work Visa VLS-TS Salarié Master Guide](/blogs/france-work-visa-for-indian-workers-2026-vls-ts-salarie-dreets-smic-salary-vfs), [Luxembourg Work Visa Guide](/blogs/luxembourg-work-visa-guide-2026-salaried-worker-adem-salaries-culture-guide), [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary), [Poland Voivodeship Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), [Bulgaria Single Permit Guide](/blogs/bulgaria-work-visa-for-indian-workers-2026-single-permit-vfs-jobs-salary), and [Romania IGI Aviz de Munca Guide](/blogs/romania-work-visa-for-indian-workers-2026-aviz-de-munca-jobs-salary-eviza).";
  const replacement =
    "Compare Germany's job-seeker route with other leading European & global work destinations in our [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Czech Republic Employee Card & Blue Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Spain Work Visa & Digital Nomad Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [France Work Visa VLS-TS Salarié Master Guide](/blogs/france-work-visa-for-indian-workers-2026-vls-ts-salarie-dreets-smic-salary-vfs), [Luxembourg Work Visa Guide](/blogs/luxembourg-work-visa-guide-2026-salaried-worker-adem-salaries-culture-guide), [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary), [Poland Voivodeship Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), [Bulgaria Single Permit Guide](/blogs/bulgaria-work-visa-for-indian-workers-2026-single-permit-vfs-jobs-salary), and [Romania IGI Aviz de Munca Guide](/blogs/romania-work-visa-for-indian-workers-2026-aviz-de-munca-jobs-salary-eviza).";
  return { newContent: replaceOnce(content, target, replacement, "blog-56 comparison") };
});

// 4. blog-58 (Italy): add Spain, Portugal, Czechia, Denmark
replaceBlogFieldOrContent("blog-58", (_block, content) => {
  const target =
    "Compare European net earnings and PR timelines with our [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary), [Poland Voivodeship Work Permit Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), [Romania Aviz de Munca Guide](/blogs/romania-work-visa-for-indian-workers-2026-aviz-de-munca-jobs-salary-eviza), [Malta Single Permit Guide](/blogs/malta-work-visa-single-permit-complete-guide-2026-jobs-salary-identita-vfs), [Greece Seasonal Work Visa Guide](/blogs/greece-seasonal-work-visa-complete-guide-2026-jobs-salary-metaklisi-process), and [Bulgaria Single Permit Guide](/blogs/bulgaria-work-visa-for-indian-workers-2026-single-permit-vfs-jobs-salary).";
  const replacement =
    "Compare European net earnings and PR timelines with our [Spain Work Visa & EU Blue Card Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Czech Republic Employee Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary), [Poland Voivodeship Work Permit Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), [Romania Aviz de Munca Guide](/blogs/romania-work-visa-for-indian-workers-2026-aviz-de-munca-jobs-salary-eviza), [Malta Single Permit Guide](/blogs/malta-work-visa-single-permit-complete-guide-2026-jobs-salary-identita-vfs), [Greece Seasonal Work Visa Guide](/blogs/greece-seasonal-work-visa-complete-guide-2026-jobs-salary-metaklisi-process), and [Bulgaria Single Permit Guide](/blogs/bulgaria-work-visa-for-indian-workers-2026-single-permit-vfs-jobs-salary).";
  return { newContent: replaceOnce(content, target, replacement, "blog-58 comparison") };
});

// 5. blog-60 (Netherlands): add Denmark, Spain, Portugal, Czechia
replaceBlogFieldOrContent("blog-60", (_block, content) => {
  const target =
    "Compare Dutch net take-home tax advantages with our [Germany Work Visa & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [Luxembourg Work Visa Guide](/blogs/luxembourg-work-visa-guide-2026-salaried-worker-adem-salaries-culture-guide), [France VLS-TS & Passeport Talent Guide](/blogs/france-work-visa-for-indian-workers-2026-vls-ts-salarie-dreets-smic-salary-vfs), and [UK Skilled Worker 70-Point Guide](/blogs/uk-skilled-worker-visa-complete-guide-2026-70-points-defined-cos-salary-list-ilr).";
  const replacement =
    "Compare Dutch net take-home tax advantages with our [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Spain Work Visa & Beckham 24% Tax Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & Digital Nomad D8 Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Czech Republic Employee Card & EU Blue Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Germany Work Visa & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [Luxembourg Work Visa Guide](/blogs/luxembourg-work-visa-guide-2026-salaried-worker-adem-salaries-culture-guide), [France VLS-TS & Passeport Talent Guide](/blogs/france-work-visa-for-indian-workers-2026-vls-ts-salarie-dreets-smic-salary-vfs), and [UK Skilled Worker 70-Point Guide](/blogs/uk-skilled-worker-visa-complete-guide-2026-70-points-defined-cos-salary-list-ilr).";
  return { newContent: replaceOnce(content, target, replacement, "blog-60 comparison") };
});

// 6. blog-61 (Ireland): add Denmark, Spain, Portugal, Czechia
replaceBlogFieldOrContent("blog-61", (_block, content) => {
  const target =
    "Compare European net salaries and PR routes across our [Germany Work Visa & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [France VLS-TS Guide](/blogs/france-work-visa-for-indian-workers-2026-vls-ts-salarie-dreets-smic-salary-vfs), [Malta Single Permit Guide](/blogs/malta-work-visa-single-permit-complete-guide-2026-jobs-salary-identita-vfs), [Poland Voivodeship Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), and [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary).";
  const replacement =
    "Compare European net salaries and PR routes across our [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Spain Work Visa & Digital Nomad Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Czech Republic Employee Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Germany Work Visa & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [France VLS-TS Guide](/blogs/france-work-visa-for-indian-workers-2026-vls-ts-salarie-dreets-smic-salary-vfs), [Malta Single Permit Guide](/blogs/malta-work-visa-single-permit-complete-guide-2026-jobs-salary-identita-vfs), [Poland Voivodeship Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), and [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary).";
  return { newContent: replaceOnce(content, target, replacement, "blog-61 comparison") };
});

// 7. blog-18 (Global Overhaul): add EU expansion bullet under Germany section
replaceBlogFieldOrContent("blog-18", (_block, content) => {
  const target =
    "- **Lowered EU Blue Card Salary Thresholds:** Sits at approximately **€41,041 to €45,300** for shortage occupations (IT, Engineering, Healthcare, Mathematics), granting permanent settlement rights after just **21 months** with German B1 language proficiency, or **27 months** with German A1.";
  const replacement =
    target +
    "\n- **Dedicated 2027 EU & Nordic Country Playbooks:** Compare Schengen employer-led and points routes in our [Spain Work Visa & Digital Nomad Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Czech Republic Employee Card & Blue Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), and [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide).";
  return { newContent: replaceOnce(content, target, replacement, "blog-18 EU bullet") };
});

// 8. blog-19 (Europe Poland/Croatia/Romania): link Czechia, Portugal, Spain, Denmark
replaceBlogFieldOrContent("blog-19", (_block, content) => {
  const target =
    "- **Europe (Poland, Croatia, Romania):** Regulated 40-hour workweeks, strict overtime multiplier protections (1.5x to 2x), free public healthcare under state insurance, visa-free Schengen travel mobility, and a clear path to European permanent residency.";
  const replacement =
    "- **Europe (Poland, Croatia, Romania & Wider Schengen):** Regulated 40-hour workweeks, strict overtime multiplier protections (1.5x to 2x), free public healthcare under state insurance, visa-free Schengen travel mobility, and a clear path to European permanent residency. For additional Schengen options, check our [**Czech Republic Employee Card Guide**](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [**Portugal D1 & D8 Work Visa Guide**](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [**Spain Work Visa & EU Blue Card Guide**](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), and [**Denmark Positive List & Fast-Track Guide**](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide).";
  return { newContent: replaceOnce(content, target, replacement, "blog-19 Europe FAQ") };
});

// 9. blog-50 (UAE 2-Year MOHRE): add UAE Golden & Green Visa Guide link under Related Master Guides
replaceBlogFieldOrContent("blog-50", (_block, content) => {
  const target = "  - [UAE Country Guide & Living Essentials](/countries/uae)";
  const replacement =
    target +
    "\n  - [UAE 10-Year Golden Visa & 5-Year Green Visa Guide 2027 (Salary, Freelancer & ICP Rules)](/blogs/uae-golden-visa-10-year-green-visa-5-year-salary-freelancer-guide)";
  return { newContent: replaceOnce(content, target, replacement, "blog-50 UAE related") };
});

// 10. Mutual cross-links among 64, 65, 66, 68 so all 4 EU 2027 pillars interlink tightly
replaceBlogFieldOrContent("blog-64", (_block, content) => {
  const target =
    "Compare Spain's fast-track corporate & remote options with neighboring European hubs in our [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide), [Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [Netherlands HSM & 27% Tax Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv), and [Ireland Critical Skills Guide](/blogs/ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs).";
  const replacement =
    "Compare Spain's fast-track corporate & remote options with neighboring European hubs in our [Portugal D1, D3 & Digital Nomad D8 Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Czech Republic Employee Card & Blue Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide), [Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), [Netherlands HSM & 27% Tax Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv), and [Ireland Critical Skills Guide](/blogs/ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs).";
  return { newContent: replaceOnce(content, target, replacement, "blog-64 comparison") };
});

replaceBlogFieldOrContent("blog-65", (_block, content) => {
  const target =
    "Compare Portugal's updated employer-led rules with open Schengen job-seeker and permit portals in our [Spain Work Visa & Digital Nomad Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide), [Germany Opportunity Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), and [Italy Decreto Flussi 2026–2027 Guide](/blogs/italy-work-visa-decreto-flussi-2026-2027-guide-click-day-nulla-osta-salaries).";
  const replacement =
    "Compare Portugal's updated employer-led rules with open Schengen job-seeker and permit portals in our [Spain Work Visa & Digital Nomad Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Czech Republic Employee Card & Blue Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide), [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide), [Germany Opportunity Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), and [Italy Decreto Flussi 2026–2027 Guide](/blogs/italy-work-visa-decreto-flussi-2026-2027-guide-click-day-nulla-osta-salaries).";
  return { newContent: replaceOnce(content, target, replacement, "blog-65 comparison") };
});

replaceBlogFieldOrContent("blog-66", (_block, content) => {
  const target =
    "Compare Central & Eastern European work visas in our [Poland Voivodeship Work Permit Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary), [Romania Aviz de Muncă Guide](/blogs/romania-work-visa-for-indian-workers-2026-aviz-de-munca-jobs-salary-eviza), and [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide).";
  const replacement =
    "Compare Central & wider European work visas in our [Poland Voivodeship Work Permit Guide](/blogs/poland-work-visa-for-indian-workers-2026-voivodeship-permit-vfs-jobs-salary), [Croatia 3-Year MUP Guide](/blogs/croatia-work-visa-for-indian-workers-2026-mup-permit-vfs-jobs-salary), [Romania Aviz de Muncă Guide](/blogs/romania-work-visa-for-indian-workers-2026-aviz-de-munca-jobs-salary-eviza), [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide), [Spain Work Visa & EU Blue Card Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), and [Denmark Positive List & Fast-Track Guide](/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide).";
  return { newContent: replaceOnce(content, target, replacement, "blog-66 comparison") };
});

replaceBlogFieldOrContent("blog-68", (_block, content) => {
  const target =
    "Compare Denmark's Nordic model with top European work permits in our [Netherlands HSM & 27% Tax Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv), [Ireland Critical Skills Guide](/blogs/ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs), [Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), and [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide).";
  const replacement =
    "Compare Denmark's Nordic model with top European work permits in our [Spain Work Visa & EU Blue Card Guide](/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide), [Portugal D1, D3 & D8 Work Visa Guide](/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide), [Czech Republic Employee Card & Blue Card Guide](/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide), [Netherlands HSM & 27% Tax Guide](/blogs/netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv), [Ireland Critical Skills Guide](/blogs/ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs), [Germany Opportunity Card & Blue Card Guide](/blogs/germany-work-visa-opportunity-card-chancenkarte-guide-2026-blue-card-sperrkonto-zab), and [Austria Red-White-Red Card Guide](/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide).";
  return { newContent: replaceOnce(content, target, replacement, "blog-68 comparison") };
});

fs.writeFileSync(filePath, src, "utf8");
console.log("Successfully wrote updated lib/data.ts");
