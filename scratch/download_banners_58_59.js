const https = require('https');
const fs = require('fs');
const sharp = require('sharp');
const path = require('path');

const downloads = [
  {
    name: 'italy-work-visa-guide.webp',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/2/24/Milan_skyline_with_Unicredit_Tower_and_Bosco_Verticale.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/0/0b/Rome_skyline_panorama.jpg'
    ],
    temp: 'scratch/italy_banner.jpg'
  },
  {
    name: 'new-zealand-work-visa-guide.webp',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/b/b2/Auckland_skyline.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/f/f2/Auckland_skyline_1.jpg'
    ],
    temp: 'scratch/nz_banner.jpg'
  }
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'WorkWiseVisaBot/1.0 (https://www.workwisevisa.com; contact@workwisevisa.com)'
      }
    };
    https.get(url, options, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, options, res2 => {
          if (res2.statusCode !== 200) {
            reject(new Error(`Status ${res2.statusCode} for ${url}`));
            return;
          }
          const file = fs.createWriteStream(dest);
          res2.pipe(file);
          file.on('finish', () => file.close(resolve));
        }).on('error', reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Status ${res.statusCode} for ${url}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

async function run() {
  for (const item of downloads) {
    let success = false;
    for (const url of item.urls) {
      try {
        console.log(`Trying ${item.name} from ${url}...`);
        await downloadFile(url, item.temp);
        const metadata = await sharp(item.temp).metadata();
        console.log(`Downloaded ${item.temp}: ${metadata.width}x${metadata.height}`);
        const destPath = path.join('public', 'images', item.name);
        await sharp(item.temp)
          .resize(1200, 675, { fit: 'cover', position: 'center' })
          .webp({ quality: 85 })
          .toFile(destPath);
        const info = await sharp(destPath).metadata();
        const stats = fs.statSync(destPath);
        console.log(`Generated ${destPath}: ${info.width}x${info.height}, ${(stats.size / 1024).toFixed(1)} KB`);
        success = true;
        break;
      } catch (err) {
        console.warn(`Fallback triggered for ${item.name}: ${err.message}`);
      }
    }
    if (!success) throw new Error(`All URLs failed for ${item.name}`);
  }
  console.log("All banner conversions completed!");
}

run().catch(err => {
  console.error("FATAL:", err);
  process.exit(1);
});

