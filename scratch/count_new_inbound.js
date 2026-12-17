const fs = require("fs");
const src = fs.readFileSync("lib/data.ts", "utf8");
for (const slug of [
  "belgium-single-permit-work-visa-flanders-brussels-wallonia-guide",
  "sweden-work-permit-migrationsverket-salary-vfs-personnummer-guide",
]) {
  const escaped = slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matches = src.match(new RegExp(`/blogs/${escaped}`, "g")) || [];
  console.log(`${slug}: ${matches.length} inbound contextual links`);
}
