const fs = require('fs');

const updates = [
  {
    id: 'blog-58',
    mdPath: 'scratch/italy_blog_content.md',
    summaryHeading: '> 📌 **2026–2027 Executive Overview & Key Facts:**'
  },
  {
    id: 'blog-59',
    mdPath: 'scratch/new_zealand_blog_content.md',
    summaryHeading: '> 📌 **2026 Policy Executive Summary & Key Facts:**'
  },
  {
    id: 'blog-60',
    mdPath: 'scratch/netherlands_blog_content.md',
    summaryHeading: '> 📌 **2026–2027 Statutory Overview & Key Thresholds:**'
  },
  {
    id: 'blog-61',
    mdPath: 'scratch/ireland_blog_content.md',
    summaryHeading: '> 📌 **2026 Key Policy & Salary Thresholds Overview:**'
  }
];

let dataContent = fs.readFileSync('lib/data.ts', 'utf8');

updates.forEach(u => {
  let md = fs.readFileSync(u.mdPath, 'utf8');

  // 1. Replace robotic Editorial & Statutory Audit line
  md = md.replace(
    /\*\*Editorial & Statutory Audit:\*\* \*Verified November 2026 \| Author: [^*]+\*\n\n/,
    '*Last Updated: November 2026 | Verified by WorkWise Visa Compliance Team*\n\n'
  );

  // 2. Replace "Direct Answer Summary (... for AI & Applicants):"
  md = md.replace(
    /> 💡 \*\*Direct Answer Summary \([^)]+\):\*\*/,
    u.summaryHeading
  );

  // 3. Remove robotic "**Direct Answer:** " prefix while preserving clean declarative summary paragraph
  md = md.replace(/\*\*Direct Answer:\*\*\s*/g, '');

  fs.writeFileSync(u.mdPath, md, 'utf8');

  // Update lib/data.ts for this blog ID
  const idPos = dataContent.indexOf(`"id": "${u.id}"`);
  if (idPos === -1) throw new Error(`Missing ${u.id}`);
  const contentKey = '"content": "';
  const contentKeyPos = dataContent.indexOf(contentKey, idPos);
  const publishedPos = dataContent.indexOf('"published":', contentKeyPos);
  const beforePublished = dataContent.slice(contentKeyPos, publishedPos);
  const lastQuoteComma = beforePublished.lastIndexOf('",');
  const replaceStart = contentKeyPos;
  const replaceEnd = contentKeyPos + lastQuoteComma + 1;

  dataContent = dataContent.slice(0, replaceStart) + `"content": ${JSON.stringify(md)}` + dataContent.slice(replaceEnd);
  console.log(`Cleaned ${u.id} (${md.length} chars)`);
});

fs.writeFileSync('lib/data.ts', dataContent, 'utf8');
console.log('Successfully updated blogs 58-61 in lib/data.ts!');

