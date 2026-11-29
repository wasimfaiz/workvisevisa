const fs = require('fs');
const c = fs.readFileSync('lib/data.ts', 'utf8');
const lines = c.split('\n');

const patterns = [
  /for AI/i,
  /Direct Answer Summary/i,
  /Direct Answer:/i,
  /Editorial & Statutory Audit/i,
  /ChatGPT/i,
  /Claude/i,
  /\bAEO\b/i,
  /\bGEO\b/i,
  /\bE-E-A-T\b/i,
  /\bLLM\b/i
];

lines.forEach((l, i) => {
  patterns.forEach(p => {
    if (p.test(l)) {
      const idMatch = l.match(/"id":\s*"([^"]+)"/) || c.slice(0, c.indexOf(l)).match(/id["']?:\s*["'](blog-\d+)["']/g);
      // print line number and exact matching snippet
      const matches = [...l.matchAll(new RegExp(`.{0,45}${p.source}.{0,45}`, 'gi'))].map(m => m[0]);
      console.log(`Line ${i + 1} [${p.source}]:`, matches.slice(0, 5));
    }
  });
});

