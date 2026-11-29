const fs = require('fs');
const path = require('path');

const legacySlugs = [
  'croatia-work-visa-complete-guide-2026-mup-crovisa-jobs-salary-pr',
  'kuwait-work-visa-article-18-regulations-degree-attestation-2026',
  'wafid-gamca-medical-test-gulf-visa-complete-guide-2026',
  'dubai-construction-work-complete-guide-jobs-salaries-visas-recruitment-2026',
  'qatar-visa-center-qvc-biometrics-medical-guide-2026',
  'saudi-arabia-skill-verification-program-takamol-trade-test-guide-2026',
  'kuwait-work-visa-reopening-degree-attestation-guide-2026',
  'takamol-skill-verification-program-saudi-work-visa-guide-2026',
  'search_term_string'
];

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
console.log(`Scanning ${files.length} production files...\n`);

console.log('=== 1. Matches for "/jobs?" ===');
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const lines = c.split('\n');
  lines.forEach((l, i) => {
    if (l.includes('/jobs?') || l.includes('jobs?country')) {
      console.log(`${f}:${i + 1}: ${l.trim().slice(0, 120)}`);
    }
  });
});

console.log('\n=== 2. Matches for Legacy Blog Slugs ===');
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const lines = c.split('\n');
  lines.forEach((l, i) => {
    legacySlugs.forEach(slug => {
      if (l.includes(slug)) {
        console.log(`${f}:${i + 1} [${slug}]: ${l.trim().slice(0, 120)}`);
      }
    });
  });
});

