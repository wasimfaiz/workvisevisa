const https = require("https");
const fs = require("fs");
const sharp = require("sharp");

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
  const tempPath = "scratch/pt_banner.jpg";
  const meta = await sharp(tempPath).metadata();
  console.log(`Source ${tempPath}: ${meta.width}x${meta.height}`);

  const dest = "public/images/portugal-work-visa-guide.webp";
  await sharp(tempPath)
    .resize(1200, 675, { fit: "cover", position: "center" })
    .webp({ quality: 85 })
    .toFile(dest);
  const sizeKb = (fs.statSync(dest).size / 1024).toFixed(1);
  console.log(`Saved ${dest} (1200x675, ${sizeKb} KB)`);

  const ptContent = fs.readFileSync("scratch/portugal_blog_content.md", "utf8");

  const blog65 = {
    id: "blog-65",
    title:
      "Portugal Work Visa 2027 (D1, D3, D8 Digital Nomad & Law 61/2025): Abolished Job Seeker Visa, €920 Wage, AIMA & VFS India",
    slug: "portugal-work-visa-d1-d3-d8-digital-nomad-aima-guide",
    category: "Europe Visas",
    date: "Nov 30, 2026",
    readTime: "26 min read",
    image: "/images/portugal-work-visa-guide.webp",
    author: "Wasim Faiz",
    excerpt:
      "Complete 2027 Portugal Work Visa guide for Indians after Law 61/2025. Covers abolition of the open Job Seeker Visa & Manifestação de Interesse, D1 Subordinate Work (€920/mo floor), D3 Highly Qualified, D8 Digital Nomad (€3,680/mo), NIF/NISS setup, AIMA biometrics, VFS India fees, and 10 occupation salaries in EUR & INR.",
    tags: [
      "Portugal Work Visa 2027",
      "Portugal D1 Work Visa",
      "Portugal Digital Nomad D8",
      "Portugal Job Seeker Visa Law",
      "AIMA Residence Permit",
      "VFS Portugal India",
      "Portugal Salary in INR",
      "WorkWise Visa",
    ],
    metaTitle: "Portugal Work Visa 2027: D1, D8 & Law | WorkWise Visa",
    metaDescription:
      "2027 Portugal Work Visa guide: Job Seeker Visa law change, D1 (€920/mo), D3, D8 Digital Nomad (€3,680/mo), NIF, AIMA card, VFS India & INR salaries.",
    metaKeywords:
      "Portugal work visa 2027, Portugal D1 visa, Portugal job seeker visa India, AIMA Portugal, VFS Portugal",
    content: ptContent,
    published: true,
    featured: true,
  };

  console.log("SEO Lengths:", {
    metaTitleLen: blog65.metaTitle.length,
    metaDescLen: blog65.metaDescription.length,
    metaKeyLen: blog65.metaKeywords.length,
    contentChars: ptContent.length,
  });

  let dataContent = fs.readFileSync("lib/data.ts", "utf8");
  if (dataContent.includes('"id": "blog-65"') || dataContent.includes('id: "blog-65"')) {
    throw new Error("blog-65 already exists in lib/data.ts");
  }

  const markerCRLF = "];\r\n\r\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const markerLF = "];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);";
  const activeMarker = dataContent.includes(markerCRLF)
    ? markerCRLF
    : dataContent.includes(markerLF)
    ? markerLF
    : null;
  if (!activeMarker) throw new Error("Could not locate rawBlogPosts end marker");

  const insertion = `,\n${JSON.stringify(blog65, null, 2)}\n${activeMarker}`;
  dataContent = dataContent.replace(activeMarker, insertion);
  fs.writeFileSync("lib/data.ts", dataContent, "utf8");

  const faqs = [...ptContent.matchAll(/### Q\d+:[^\n]+\n\n\*\*Answer:\*\*/g)].length;
  const mermaid = ptContent.match(/```mermaid[\s\S]*?```/)[0];
  const badParens = /\[[^\]]*[()][^\]]*\]/.test(mermaid);
  console.log("Validation:", { faqs, badParens });
}

run().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
