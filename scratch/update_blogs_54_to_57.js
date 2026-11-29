const fs = require('fs');

const blogUpdates = [
  { id: 'blog-54', mdPath: 'scratch/oman_blog_content.md' },
  { id: 'blog-55', mdPath: 'scratch/uk_blog_content.md' },
  { id: 'blog-56', mdPath: 'scratch/germany_blog_content.md' },
  { id: 'blog-57', mdPath: 'scratch/usa_blog_content.md' },
];

let dataContent = fs.readFileSync('lib/data.ts', 'utf8');

// Collect all valid canonical slugs + countries + locations
const allCanonicalSlugs = new Set([...dataContent.matchAll(/(?:"slug"|slug):\s*"([^"]+)"/g)].map(m => m[1]));
const validCountries = new Set(fs.readdirSync('app/countries', { withFileTypes: true }).filter(d => d.isDirectory()).map(d => `/countries/${d.name}`));
const validLocations = new Set(fs.readdirSync('app/locations', { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== '[city]').map(d => `/locations/${d.name}`));

const faqRegex = /###\s*(?:Q\d+[:.]?|FAQ\s*\d*[:.]?)\s*([^\n\r]+)[\r\n\s]*\*\*Answer:\*\*\s*([^\n\r]+(?:\n(?!\n###|\n---)[^\n\r]+)*)/gi;
const nodeRegex = /([A-Za-z0-9_]+)\s*(\[|\(|\{)([^\]\)\}]*)(\]|\)|\})/g;

let allPassed = true;

blogUpdates.forEach(item => {
  const newMd = fs.readFileSync(item.mdPath, 'utf8');

  // Verify FAQ, Mermaid, Internal & External links before replacing
  const faqs = [];
  faqRegex.lastIndex = 0;
  let fm;
  while ((fm = faqRegex.exec(newMd)) !== null) faqs.push(fm[1]);

  const mermaidMatch = newMd.match(/```mermaid([\s\S]*?)```/);
  const steps = [];
  if (mermaidMatch) {
    nodeRegex.lastIndex = 0;
    let nm;
    while ((nm = nodeRegex.exec(mermaidMatch[1])) !== null) steps.push(nm[3]);
  }

  const extLinks = (newMd.match(/https?:\/\/(?!www\.workwisevisa\.com)[^\s)"']+/g) || []);
  const intMatches = [...newMd.matchAll(/\]\((\/(?:blogs|countries|jobs|locations|track-application)[^)]*)\)/g)].map(m => m[1]);

  intMatches.forEach(link => {
    const clean = link.split('?')[0];
    if (clean.startsWith('/blogs/')) {
      const slug = clean.replace('/blogs/', '');
      if (!allCanonicalSlugs.has(slug)) {
        console.error(`BROKEN BLOG LINK in ${item.id}: ${link}`);
        allPassed = false;
      }
    } else if (clean.startsWith('/countries/')) {
      if (!validCountries.has(clean)) {
        console.error(`BROKEN COUNTRY LINK in ${item.id}: ${link}`);
        allPassed = false;
      }
    } else if (clean.startsWith('/locations/')) {
      if (!validLocations.has(clean)) {
        console.error(`BROKEN LOCATION LINK in ${item.id}: ${link}`);
        allPassed = false;
      }
    }
  });

  if (faqs.length < 8 || steps.length < 6) {
    console.error(`VALIDATION ERROR in ${item.id}: FAQs=${faqs.length}, Steps=${steps.length}`);
    allPassed = false;
  }

  // Locate block in data.ts: since blog-54..57 were serialized with JSON.stringify, each has "id": "blog-XX", ... "content": "...", "published": true
  const idPos = dataContent.indexOf(`"id": "${item.id}"`);
  if (idPos === -1) {
    console.error(`Could not find ${item.id} in lib/data.ts`);
    process.exit(1);
  }
  const contentKey = '"content": "';
  const contentKeyPos = dataContent.indexOf(contentKey, idPos);
  const publishedPos = dataContent.indexOf('"published":', contentKeyPos);
  if (contentKeyPos === -1 || publishedPos === -1) {
    console.error(`Could not locate content bounds for ${item.id}`);
    process.exit(1);
  }

  // Verify ending before publishedPos is `",\n  ` or similar
  const beforePublished = dataContent.slice(contentKeyPos, publishedPos);
  const lastQuoteComma = beforePublished.lastIndexOf('",');
  if (lastQuoteComma === -1) {
    console.error(`Could not locate closing quote for ${item.id}`);
    process.exit(1);
  }

  const replaceStart = contentKeyPos;
  const replaceEnd = contentKeyPos + lastQuoteComma + 1; // inclusive of closing quote
  const newJsonStr = `"content": ${JSON.stringify(newMd)}`;

  dataContent = dataContent.slice(0, replaceStart) + newJsonStr + dataContent.slice(replaceEnd);

  console.log(`${item.id} updated | words: ${newMd.split(/\s+/).length} | chars: ${newMd.length} | extLinks: ${extLinks.length} | intLinks: ${intMatches.length} | FAQs: ${faqs.length} | Steps: ${steps.length}`);
});

if (!allPassed) {
  console.error("Aborting write due to validation error!");
  process.exit(1);
}

fs.writeFileSync('lib/data.ts', dataContent, 'utf8');
console.log("\nALL 4 BLOGS UPDATED AND VERIFIED IN lib/data.ts!");

