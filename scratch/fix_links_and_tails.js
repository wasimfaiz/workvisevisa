const fs = require("fs");

let content = fs.readFileSync("lib/data.ts", "utf8");

// 1. Replace all internal links to /track-application with canonical /track
const trackCount = (content.match(/\]\(\/track-application\)/g) || []).length;
content = content.replace(/\]\(\/track-application\)/g, "](/track)");

// 2. Replace broken /contact links with /about
const contactCount = (content.match(/\]\(\/contact\)/g) || []).length;
content = content.replace(/\]\(\/contact\)/g, "](/about)");

// 3. Remove accidental JS trailer leaked into blog-58..61 strings
const trailerRegex = /\\n`;\\n\\nfs\.writeFileSync\('scratch\/[^']+_blog_content\.md', md, 'utf8'\);\\nconsole\.log\('Wrote scratch\/[^']+_blog_content\.md:', md\.length, 'chars'\);\\n\\n/g;
const trailerCount = (content.match(trailerRegex) || []).length;
content = content.replace(trailerRegex, "\\n");

fs.writeFileSync("lib/data.ts", content, "utf8");

// Verify none remain
const remTrack = (content.match(/\/track-application/g) || []).length;
const remContact = (content.match(/\]\(\/contact\)/g) || []).length;
const remFs = (content.match(/writeFileSync|scratch\//g) || []).length;

console.log({
  fixedTrackLinks: trackCount,
  fixedContactLinks: contactCount,
  fixedJsTrailers: trailerCount,
  remainingTrackApplication: remTrack,
  remainingContact: remContact,
  remainingScratchOrFs: remFs,
});

