const fs = require('fs');

const nlMd = fs.readFileSync('scratch/netherlands_blog_content.md', 'utf8');
const ieMd = fs.readFileSync('scratch/ireland_blog_content.md', 'utf8');
let dataContent = fs.readFileSync('lib/data.ts', 'utf8');

const blog60 = {
  id: "blog-60",
  title: "Netherlands Highly Skilled Migrant (HSM) & EU Blue Card Complete Guide 2026: IND Salary Thresholds (€5,942 / €4,357), 30% to 27% Tax Ruling, Recognized Sponsors & MVV VFS India",
  slug: "netherlands-highly-skilled-migrant-hsm-visa-guide-2026-ind-salary-30-ruling-mvv",
  category: "Europe Visas",
  date: "Nov 27, 2026",
  readTime: "27 min read",
  image: "/images/netherlands-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Authoritative 2026 master guide to the Netherlands Highly Skilled Migrant (Kennismigrant) & EU Blue Card framework. Covers IND 2026 salary thresholds (€5,942 age 30+ / €4,357 under 30 excluding 8% holiday pay), Recognized Sponsor lookup, 30% to 27% Expat Tax Ruling norms (2026 vs Jan 1, 2027), TEV MVV VFS India pipeline, Day-1 spousal work rights, 10 occupation salaries in EUR & INR, and 5-year PR.",
  tags: [
    "Netherlands Work Visa",
    "Highly Skilled Migrant Netherlands",
    "Kennismigrant 2026",
    "IND Salary Threshold 2026",
    "Netherlands 30 Percent Ruling",
    "Netherlands EU Blue Card",
    "Netherlands Salary in INR",
    "WorkWise Visa"
  ],
  content: nlMd,
  published: true,
  featured: true
};

const blog61 = {
  id: "blog-61",
  title: "Ireland Critical Skills & General Employment Permit Guide 2026: DETE March 2026 Salary Thresholds (€40,904 / €36,605), 21-Month Stamp 4 PR, IRP & VFS India",
  slug: "ireland-critical-skills-general-employment-permit-guide-2026-salary-stamp-4-vfs",
  category: "Europe Visas",
  date: "Nov 28, 2026",
  readTime: "28 min read",
  image: "/images/ireland-work-visa-guide.webp",
  author: "Wasim Faiz",
  excerpt: "Comprehensive 2026 master guide to Ireland Critical Skills (CSEP) and General Employment Permits (GEP) under DETE March 1, 2026 salary thresholds (€40,904 CSEP / €36,605 GEP / €32,691 care & horticulture). Covers 21-month fast-track Stamp 4 PR without DETE support letters, Day-1 Stamp 1G spouse work authorization, AVATS & VFS India Type-D visas, NMBI nurses, and 10 occupation salaries in EUR & INR.",
  tags: [
    "Ireland Work Visa",
    "Critical Skills Employment Permit",
    "General Employment Permit Ireland",
    "DETE Salary Threshold 2026",
    "Ireland Stamp 4 PR",
    "Ireland Work Permit India",
    "Ireland Salary in INR",
    "WorkWise Visa"
  ],
  content: ieMd,
  published: true,
  featured: true
};

const allCanonicalSlugs = new Set([...dataContent.matchAll(/(?:"slug"|slug):\s*"([^"]+)"/g)].map(m => m[1]));
allCanonicalSlugs.add(blog60.slug);
allCanonicalSlugs.add(blog61.slug);

const validCountries = new Set(fs.readdirSync('app/countries', { withFileTypes: true }).filter(d => d.isDirectory()).map(d => `/countries/${d.name}`));
const validLocations = new Set(fs.readdirSync('app/locations', { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== '[city]').map(d => `/locations/${d.name}`));

const faqRegex = /###\s*(?:Q\d+[:.]?|FAQ\s*\d*[:.]?)\s*([^\n\r]+)[\r\n\s]*\*\*Answer:\*\*\s*([^\n\r]+(?:\n(?!\n###|\n---)[^\n\r]+)*)/gi;
const nodeRegex = /([A-Za-z0-9_]+)\s*(\[|\(|\{)([^\]\)\}]*)(\]|\)|\})/g;

let allPassed = true;
[blog60, blog61].forEach(b => {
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
    if (link.includes('?')) {
      console.error(`QUERY STRING FOUND in internal link of ${b.id}: ${link}`);
      allPassed = false;
    }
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
  console.error('Aborting due to validation error!');
  process.exit(1);
}

const targetStr = '\n];\n\nexport const blogPosts: BlogPost[] = sortBlogsByDate(rawBlogPosts);';
if (!dataContent.includes(targetStr)) {
  console.error('Target string not found in lib/data.ts!');
  process.exit(1);
}
if (dataContent.includes(`"id": "blog-60"`)) {
  console.error('blog-60 already exists!');
  process.exit(1);
}

const replacement = `,\n${JSON.stringify(blog60, null, 2)},\n${JSON.stringify(blog61, null, 2)}${targetStr}`;
dataContent = dataContent.replace(targetStr, replacement);
fs.writeFileSync('lib/data.ts', dataContent, 'utf8');
console.log('Successfully appended blog-60 and blog-61 to lib/data.ts!');

