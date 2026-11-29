const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.next', '.git', 'scratch'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walk(full));
    else if (/\.(ts|tsx|js|jsx|json|txt|xml|md)$/i.test(entry.name)) results.push(full);
  }
  return results;
}

const files = walk('.');
console.log('=== All dynamic or static /jobs links ===');
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const lines = c.split('\n');
  lines.forEach((l, i) => {
    if (l.includes('/jobs?') || l.includes('jobs?')) {
      console.log(`${f}:${i + 1}: ${l.trim().slice(0, 140)}`);
    }
  });
});

console.log('\n=== Check app/countries/* links to /jobs ===');
files.filter(f => f.startsWith('app' + path.sep + 'countries')).forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const m = [...c.matchAll(/href=\{?["'`]([^"'`]*jobs[^"'`]*)["'`]\}?/g)].map(x => x[1]);
  if (m.length > 0) console.log(f, '-->', [...new Set(m)]);
});

