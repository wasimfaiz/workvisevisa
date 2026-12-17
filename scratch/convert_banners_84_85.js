const sharp = require("sharp");
const fs = require("fs");

async function run() {
  const jobs = [
    {
      src: "C:/Users/win/.gemini/antigravity/brain/55846097-d97b-49d8-9a61-1811045bc8db/belgium_career_hero_banner_1797236670084.jpg",
      dest: "public/images/belgium-work-visa-guide.webp",
    },
    {
      src: "C:/Users/win/.gemini/antigravity/brain/55846097-d97b-49d8-9a61-1811045bc8db/sweden_nordic_career_banner_1797236670709.jpg",
      dest: "public/images/sweden-work-visa-guide.webp",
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
