const fs = require("fs");
const c = fs.readFileSync("lib/data.ts", "utf8");
const lines = c.split("\n");
for (let i = 0; i < lines.length; i++) {
  if (/Austria|eMigrate|ECR/i.test(lines[i]) && /"id"|"title"|"slug"|id:|title:|slug:/.test(lines[i])) {
    console.log(`${i + 1}: ${lines[i].trim().slice(0, 180)}`);
  }
}
