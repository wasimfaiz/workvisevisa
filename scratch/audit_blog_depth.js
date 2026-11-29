const fs = require('fs');
const c = fs.readFileSync('lib/data.ts', 'utf8');
const start = c.indexOf('rawBlogPosts');
const end = c.indexOf('export const blogPosts');
const blogText = c.slice(start, end);

// Split by top-level objects roughly
const ids = ['blog-1', 'blog-13', 'blog-22', 'blog-48', 'blog-49', 'blog-50', 'blog-51', 'blog-52', 'blog-53', 'blog-54', 'blog-55', 'blog-56', 'blog-57'];
ids.forEach((id, idx) => {
  const pos = blogText.indexOf(`"${id}"`);
  if (pos === -1) return;
  const nextBlogMatch = blogText.slice(pos + 10).match(/(?:id:|"id":)\s*["']blog-\d+["']/);
  const blockEnd = nextBlogMatch ? pos + 10 + nextBlogMatch.index : blogText.length;
  const chunk = blogText.slice(pos, blockEnd);
  
  const extLinks = (chunk.match(/https?:\/\/(?!www\.workwisevisa\.com)[^\s)"']+/g) || []).length;
  const intLinks = (chunk.match(/\]\(\/(?:blogs|countries|jobs|locations|track)[^)]*\)/g) || []).length;
  const words = chunk.split(/\s+/).length;
  console.log(`${id.padEnd(8)} | chars: ${String(chunk.length).padEnd(6)} | words: ${String(words).padEnd(5)} | extLinks: ${String(extLinks).padEnd(3)} | intLinks: ${intLinks}`);
});

