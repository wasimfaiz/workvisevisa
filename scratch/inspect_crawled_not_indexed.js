const urls = [
  "https://www.workwisevisa.com/blogs/czech-republic-employee-card-eu-blue-card-work-visa-guide",
  "https://www.workwisevisa.com/blogs/portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide",
  "https://www.workwisevisa.com/blogs/spain-work-visa-digital-nomad-eu-blue-card-guide",
  "https://www.workwisevisa.com/blogs/denmark-positive-list-pay-limit-fast-track-work-visa-guide",
  "https://www.workwisevisa.com/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide-2026-points-salary-vfs",
  "https://www.workwisevisa.com/blogs/austria-red-white-red-card-shortage-occupations-work-visa-guide",
];

async function run() {
  for (const u of urls) {
    const res = await fetch(u);
    const html = await res.text();
    const title = html.match(/<title>([^<]*)<\/title>/i)?.[1];
    const canon = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1];
    const robots = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/i)?.[1];
    const xRobots = res.headers.get("x-robots-tag");
    const hasArticleText = html.includes("Directory of Official") || html.includes("Frequently Asked Questions");
    console.log({
      status: res.status,
      url: u.replace("https://www.workwisevisa.com", ""),
      title,
      canon,
      robots,
      xRobots,
      htmlBytes: html.length,
      hasArticleText,
    });
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
