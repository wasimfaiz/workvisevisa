const https = require("https");
const fs = require("fs");

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        "User-Agent": "WorkWiseVisaBot/1.0 (https://www.workwisevisa.com; contact@workwisevisa.com)",
      },
    };
    https
      .get(url, options, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on("error", reject);
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        "User-Agent": "WorkWiseVisaBot/1.0 (https://www.workwisevisa.com; contact@workwisevisa.com)",
      },
    };
    https
      .get(url, options, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) return reject(new Error(`Status ${res.statusCode}`));
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on("finish", () => file.close(resolve));
      })
      .on("error", reject);
  });
}

async function resolveWikiUrl(searchTerm) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
    searchTerm
  )}&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|mime&format=json`;
  const json = await fetchJson(api);
  const pages = Object.values((json.query && json.query.pages) || {});
  for (const p of pages) {
    const info = p.imageinfo && p.imageinfo[0];
    if (
      info &&
      info.url &&
      /image\/(jpeg|png|webp)/.test(info.mime) &&
      info.width >= 1200 &&
      info.height >= 675 &&
      info.width > info.height
    ) {
      return info.url;
    }
  }
  throw new Error("No suitable landscape Wikimedia image found for " + searchTerm);
}

async function run() {
  const url = await resolveWikiUrl("Parque das Nacoes Lisbon skyline");
  console.log("Resolved Wikimedia URL:", url);
  await downloadFile(url, "scratch/pt_banner.jpg");
  console.log("Downloaded scratch/pt_banner.jpg:", fs.statSync("scratch/pt_banner.jpg").size, "bytes");
}

run().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
