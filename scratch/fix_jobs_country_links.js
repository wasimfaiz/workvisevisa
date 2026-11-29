const fs = require('fs');

let dataContent = fs.readFileSync('lib/data.ts', 'utf8');

const replacements = [
  ['[UAE Jobs Portal](/jobs?country=UAE)', '[Live Overseas Jobs Portal](/jobs)'],
  ['[Browse Verified UAE Job Vacancies on our Live Jobs Portal](/jobs?country=UAE)', '[Browse Verified Job Vacancies on our Live Jobs Portal](/jobs)'],
  ['[Bahrain Jobs Portal](/jobs?country=Bahrain)', '[Live Jobs Portal](/jobs)'],
  ['[View Verified Bahrain Openings on our Live Jobs Portal](/jobs?country=Bahrain)', '[View Verified Openings on our Live Jobs Portal](/jobs)'],
  ['[Qatar Jobs Portal](/jobs?country=Qatar)', '[Live Jobs Portal](/jobs)'],
  ['[Browse Verified Qatar Job Vacancies on our Live Jobs Portal](/jobs?country=Qatar)', '[Browse Verified Job Vacancies on our Live Jobs Portal](/jobs)'],
];

let count = 0;
for (const [oldStr, newStr] of replacements) {
  if (dataContent.includes(oldStr)) {
    dataContent = dataContent.split(oldStr).join(newStr);
    count++;
    console.log(`Replaced: ${oldStr} -> ${newStr}`);
  }
}

// Catch any other remaining /jobs?country=... or /jobs?q=... just in case
const remaining = [...dataContent.matchAll(/\/jobs\?[^\s)"'\\]+/g)].map(m => m[0]);
if (remaining.length > 0) {
  console.log('Replacing remaining /jobs? links:', remaining);
  dataContent = dataContent.replace(/\/jobs\?[^\s)"'\\]+/g, '/jobs');
}

fs.writeFileSync('lib/data.ts', dataContent, 'utf8');
console.log(`Done! Replaced ${count} targeted patterns in lib/data.ts. Remaining /jobs?:`, (dataContent.match(/\/jobs\?/g) || []).length);

