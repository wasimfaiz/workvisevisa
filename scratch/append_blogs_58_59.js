const fs = require('fs');

const italyMd = fs.readFileSync('scratch/italy_blog_content.md', 'utf8');
const nzMd = fs.readFileSync('scratch/new_zealand_blog_content.md', 'utf8');
let dataContent = fs.readFileSync('lib/data.ts', 'utf8');

const blog58 = {
  id: "blog-58",
  title: "Italy Work Visa (Decreto Flussi 2026–2027) Complete Guide for Indians: Click Day Quotas, Nulla Osta, ALI Portal, Salaries in INR & Permesso di Soggiorno",
  slug: "italy-work-visa-decreto-flussi-2026-2027-guide-click-day-nulla-osta-salaries",
  category: "Europe Visas",
  date: "Nov 25, 2026",
  readTime: "27 min read",
  image: "/images/italy-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Authoritative 2026–2027 master guide to Italy Work Visas under the multi-year Decreto Flussi framework. Complete breakdown of the 165,850 quota schedule, India's bilateral priority quotas, Pre-Filling & Click Day rules on portaleservizi.dlci.interno.it, SUI Nulla Osta & 15-day confirmation, Article 27 EU Blue Card exemption, CCNL trade salaries in EUR & INR, and Permesso di Soggiorno procedures.",
  tags: [
    "Italy Work Visa",
    "Decreto Flussi 2026 2027",
    "Italy Click Day",
    "Nulla Osta Italy",
    "Italy Work Permit India",
    "Permesso di Soggiorno",
    "Italy Salary in INR",
    "WorkWise Visa"
  ],
  content: italyMd,
  published: true,
  featured: true
};

const blog59 = {
  id: "blog-59",
  title: "New Zealand Accredited Employer Work Visa (AEWV) Complete Guide 2026: NZD $35.00 Median Wage Update, Removal of Blanket Wage Floor, NOL Skill Tiers, Green List PR & VFS India",
  slug: "new-zealand-accredited-employer-work-visa-aewv-guide-2026-median-wage-green-list-pr",
  category: "New Zealand Visas",
  date: "Nov 26, 2026",
  readTime: "28 min read",
  image: "/images/new-zealand-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Comprehensive 2026 master guide to the New Zealand Accredited Employer Work Visa (AEWV) under updated Immigration New Zealand (INZ) regulations. Covers removal of the blanket AEWV median wage floor, the NZD $35.00/hour median wage threshold (effective March 9, 2026), NOL/ANZSCO skill tiers, broadened English testing, Green List Straight-to-Residence Tier 1 & 24-month Tier 2 PR, Job Check tokens, and 10 occupation salary scales in NZD & INR.",
  tags: [
    "New Zealand Work Visa",
    "AEWV New Zealand 2026",
    "New Zealand Median Wage",
    "NZ Green List PR",
    "Accredited Employer Check",
    "New Zealand Salary in INR",
    "INZ Job Check Token",
    "WorkWise Visa"
  ],
  content: nzMd,
  published: true,
  featured: true
};

// Verify links, FAQs, and Mermaid steps before writing
const allCanonicalSlugs = new Set([...dataContent.matchAll(/(?:"slug"|slug):\s*"([^"]+)"/g)].map(m => m[1]));
allCanonicalSlugs.add(blog58.slug);
allCanonicalSlugs.add(blog59.slug);

const validCountries = new Set(fs.readdirSync('app/countries', { withFileTypes: true }).filter(d => d.isDirectory()).map(d => `/countries/${d.name}`));
const validLocations = new Set(fs.readdirSync('app/locations', { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== '[city]').map(d => `/locations/${d.name}`));

const faqRegex = /###\s*(?:Q\d+[:.]?|FAQ\s*\d*[:.]?)\s*([^\n\r]+)[\r\n\s]*\*\*Answer:\*\*\s*([^\n\r]+(?:\n(?!\n###|\n---)[^\n\r]+)*)/gi;
const nodeRegex = /([A-Za-z0-9_]+)\s*(\[|\(|\{)([^\]\)\}]*)(\]|\)|\})/g;

let allPassed = true;
[blog58, blog59].forEach(b => {
  const md = b.content;
  const faqs = [];
  faqRegex.lastIndex = 0;
  let fm;
  while ((fm = faqRegex.exec(md)) !== null) faqs.push(fm[1]);

  const mermaidMatch = md.match(/```mermaid([\s\S]*?)```/);
  const steps = [];
  if (mermaidMatch) {
    nodeRegex.lastIndex = 0;
    let nm;
    while ((nm = nodeRegex.exec(mermaidMatch[1])) !== null) steps.push(nm[3]);
  }

  const extLinks = (md.match(/https?:\/\/(?!www\.workwisevisa\.com)[^\s)"']+/g) || []);
  const intMatches = [...md.matchAll(/\]\((\/(?:blogs|countries|jobs|locations|track-application)[^)]*)\)/g)].map(m => m[1]);

  intMatches.forEach(link => {
    const clean = link.split('?')[0];
    if (clean.startsWith('/blogs/')) {
      const slug = clean.replace('/blogs/', '');
      if (!allCanonicalSlugs.has(slug)) {
        console.error(`BROKEN BLOG LINK in ${b.id}: ${link}`);
        allPassed = false;
      }
    } else if (clean.startsWith('/countries/')) {
      if (!validCountries.has(clean)) {
        console.error(`BROKEN COUNTRY LINK in ${b.id}: ${link}`);
        allPassed = false;
      }
    } else if (clean.startsWith('/locations/')) {
      if (!validLocations.has(clean)) {
        console.error(`BROKEN LOCATION LINK in ${b.id}: ${link}`);
        allPassed = false;
      }
    }
  });

  if (faqs.length < 10 || steps.length < 6) {
    console.error(`VALIDATION ERROR in ${b.id}: FAQs=${faqs.length}, Steps=${steps.length}`);
    allPassed = false;
  }

  console.log(`${b.id} verified | words: ${md.split(/\s+/).length} | chars: ${md.length} | extLinks: ${extLinks.length} | intLinks: ${intMatches.length} | FAQs: ${faqs.length} | Steps: ${steps.length}`);
});

if (!allPassed) {
  console.error("Aborting due to validation error!");
  process.exit(1);
}

const targetStr = '\n];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);';
if (!dataContent.includes(targetStr)) {
  console.error("Target string not found in lib/data.ts!");
  process.exit(1);
}

if (dataContent.includes(`"id": "blog-58"`)) {
  console.error("blog-58 already exists in lib/data.ts!");
  process.exit(1);
}

const replacement = `,\n${JSON.stringify(blog58, null, 2)},\n${JSON.stringify(blog59, null, 2)}${targetStr}`;
dataContent = dataContent.replace(targetStr, replacement);
fs.writeFileSync('lib/data.ts', dataContent, 'utf8');
console.log("Successfully appended blog-58 and blog-59 to lib/data.ts!");

