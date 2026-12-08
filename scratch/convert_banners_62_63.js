const sharp = require("sharp");
const fs = require("fs");

async function run() {
  const jobs = [
    {
      src: "C:/Users/win/.gemini/antigravity/brain/55846097-d97b-49d8-9a61-1811045bc8db/vienna_engineering_banner_1796491681906.jpg",
      dest: "public/images/austria-work-visa-guide.webp",
    },
    {
      src: "C:/Users/win/.gemini/antigravity/brain/55846097-d97b-49d8-9a61-1811045bc8db/indian_departure_verification_banner_v2_1796491697969.jpg",
      dest: "public/images/emigrate-ecr-ecnr-guide.webp",
    },
  ];

  for (const j of jobs) {
    const meta = await sharp(j.src).metadata();
    console.log(`Source ${j.src}: ${meta.width}x${meta.height}`);
    await sharp(j.src)
      .resize(1200, 675, { fit: "cover", position: "center" })
      .webp({ quality: 85 })
      .toFile(j.dest);
    const sizeKb = (fs.statSync(j.dest).size / 1024).toFixed(1);
    console.log(`Saved ${j.dest} (1200x675, ${sizeKb} KB)`);
  }
}

run().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
