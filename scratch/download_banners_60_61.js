const https = require('https');
const fs = require('fs');
const sharp = require('sharp');
const path = require('path');

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'WorkWiseVisaBot/1.0 (https://www.workwisevisa.com; contact@workwisevisa.com)'
      }
    };
    https.get(url, options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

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
          if (res2.statusCode !== 200) return reject(new Error(`Status ${res2.statusCode}`));
          const file = fs.createWriteStream(dest);
          res2.pipe(file);
          file.on('finish', () => file.close(resolve));
        }).on('error', reject);
        return;
      }
      if (res.statusCode !== 200) return reject(new Error(`Status ${res.statusCode}`));
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

async function resolveWikiUrl(fileNames) {
  const titles = fileNames.map(f => `File:${f}`).join('|');
  const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles)}&prop=imageinfo&iiprop=url&format=json`;
  const json = await fetchJson(api);
  const pages = Object.values(json.query.pages || {});
  for (const p of pages) {
    if (p.imageinfo && p.imageinfo[0] && p.imageinfo[0].url) {
      return p.imageinfo[0].url;
    }
  }
  throw new Error('Could not resolve URL for ' + titles);
}

async function run() {
  const targets = [
    {
      name: 'netherlands-work-visa-guide.webp',
      files: ['Skyline_Amsterdam_Zuidas.jpg', 'Rotterdam_-_Erasmusbrug.jpg'],
      temp: 'scratch/nl_banner.jpg'
    },
    {
      name: 'ireland-work-visa-guide.webp',
      files: ['Samuel_Beckett_Bridge,_Dublin.jpg', 'Dublin_Custom_House_and_River_Liffey.jpg'],
      temp: 'scratch/ie_banner.jpg'
    }
  ];

  for (const t of targets) {
    const url = await resolveWikiUrl(t.files);
    console.log(`Resolved ${t.name}: ${url}`);
    await downloadFile(url, t.temp);
    const meta = await sharp(t.temp).metadata();
    console.log(`Downloaded ${t.temp}: ${meta.width}x${meta.height}`);
    const dest = path.join('public', 'images', t.name);
    await sharp(t.temp)
      .resize(1200, 675, { fit: 'cover', position: 'center' })
      .webp({ quality: 85 })
      .toFile(dest);
    const stats = fs.statSync(dest);
    console.log(`Generated ${dest}: 1200x675, ${(stats.size / 1024).toFixed(1)} KB`);
  }
  console.log('Banner pipeline finished!');
}

run().catch(err => {
  console.error('FATAL:', err);
  process.exit(1);
});

