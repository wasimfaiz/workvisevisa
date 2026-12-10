const urls = [
  "https://www.workwisevisa.com/blogs/dubai-construction-work-complete-guide-jobs-salaries-visas-recruitment-2026",
  "https://www.workwisevisa.com/blogs/police-clearance-certificate-pcc-gulf-work-visas-passport-office-guide-2026",
  "https://www.workwisevisa.com/blogs/takamol-skill-verification-program-saudi-work-visa-guide-2026",
  "https://www.workwisevisa.com/blogs/saudi-arabia-skill-verification-program-takamol-trade-test-guide-2026",
];

async function run() {
  for (const u of urls) {
    const res = await fetch(u);
    const html = await res.text();
    const m = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
    console.log(res.status, "canonical =>", m ? m[1] : "NONE", "| url:", u);
  }
  const smRes = await fetch("https://www.workwisevisa.com/sitemap.xml");
  const smXml = await smRes.text();
  for (const u of urls) {
    console.log("In sitemap.xml?", smXml.includes(u), "->", u);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
