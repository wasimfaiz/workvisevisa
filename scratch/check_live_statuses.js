const urls = [
  "https://www.workwisevisa.com/jobs?country=Luxembourg",
  "https://www.workwisevisa.com/track-application",
  "https://www.workwisevisa.com/blogs/uk-european-caregiver-work-visa-complete-guide-2026",
  "https://www.workwisevisa.com/blogs/gulf-gcc-work-visa-complete-guide-2026-saudi-uae-qatar-kuwait-oman-bahrain",
  "https://www.workwisevisa.com/blogs/dubai-residence-permit-complete-guide-2026-pathways-application-fees-rules",
  "https://www.workwisevisa.com/blogs/saudi-arabia-neom-work-visa-recruitment-guide-2026",
];

async function run() {
  for (const u of urls) {
    const res = await fetch(u, { method: "HEAD", redirect: "manual" });
    console.log(res.status, res.headers.get("location") || "", "<-", u);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
