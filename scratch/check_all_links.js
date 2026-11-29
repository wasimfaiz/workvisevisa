const fs = require("fs");
const path = require("path");

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", ".git", "scratch"].includes(entry.name)) continue;
      walk(full);
    } else if (entry.isFile() && /\.(ts|tsx|js|mjs|json)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");
      const lines = content.split("\n");
      lines.forEach((line, idx) => {
        if (/jobs\?|country=|track-application|router\.push\([^)]*jobs|href=[^>\n]*\/jobs/.test(line)) {
          if (/country=|jobs\?|track-application|router\.push/.test(line)) {
            console.log(`${full}:${idx + 1}: ${line.trim().slice(0, 180)}`);
          }
        }
      });
    }
  }
}

["app", "components", "lib", "data"].forEach(walk);

