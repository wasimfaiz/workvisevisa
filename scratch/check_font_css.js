const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) results = results.concat(walk(full));
    else if (f.endsWith('.css')) results.push(full);
  }
  return results;
}

const cssFiles = walk('.next/static');
console.log('CSS files:', cssFiles);
cssFiles.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const faces = [...c.matchAll(/@font-face\s*\{[^}]+\}/g)].map(m => m[0]);
  console.log(`File ${f} has ${faces.length} @font-face rules`);
  faces.slice(0, 10).forEach(x => console.log(x));
});

