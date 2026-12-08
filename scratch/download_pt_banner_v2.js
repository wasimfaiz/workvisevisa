const https = require("https");
const fs = require("fs");

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        { headers: { "User-Agent": "WorkWiseVisaBot/1.0 (https://www.workwisevisa.com)" } },
        (res) => {
          let data = "";
          res.on("data", (chunk) => (data += chunk));
          res.on("end", () => resolve(JSON.parse(data)));
        }
      )
      .on("error", reject);
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        { headers: { "User-Agent": "WorkWiseVisaBot/1.0 (https://www.workwisevisa.com)" } },
        (res) => {
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
          }
          if (res.statusCode !== 200) return reject(new Error(`Status ${res.statusCode}`));
          const f = fs.createWriteStream(dest);
          res.pipe(f);
          f.on("finish", () => f.close(resolve));
        }
      )
      .on("error", reject);
  });
}

async function run() {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
    "Lisbon Tagus bridge skyline"
  )}&gsrnamespace=6&gsrlimit=25&prop=imageinfo&iiprop=url|size|mime&format=json`;
  const json = await fetchJson(api);
  const pages = Object.values((json.query && json.query.pages) || {});
  const hits = pages
    .map((p) => p.imageinfo && p.imageinfo[0])
    .filter((i) => {
      if (!i || !/image\/jpeg/.test(i.mime) || i.width < 1200) return false;
      const r = i.width / i.height;
      return r >= 1.3 && r <= 2.0;
    });
  if (!hits.length) throw new Error("No landscape JPEG found");
  console.log("Chosen:", hits[0].url);
  await downloadFile(hits[0].url, "scratch/pt_banner_v2.jpg");
  console.log("Downloaded bytes:", fs.statSync("scratch/pt_banner_v2.jpg").size);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
