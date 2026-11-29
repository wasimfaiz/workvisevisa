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
console.log('=== Exact matches for jobs? or country= ===');
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const m = [...c.matchAll(/\/jobs\?[^"'\s)\\]+/g)].map(x => x[0]);
  if (m.length > 0) console.log(f, '-->', [...new Set(m)]);
  const m2 = [...c.matchAll(/country=[^"'\s)&\\]+/g)].map(x => x[0]);
  if (m2.length > 0) console.log(f, 'country= -->', [...new Set(m2)]);
});

