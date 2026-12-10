const fs = require("fs");

for (const f of ["scratch/blogs_73_83_part1.js", "scratch/blogs_73_83_part2.js"]) {
  let s = fs.readFileSync(f, "utf8");
  // Fix line 1 sharedFooterLinks separately, and inside module.exports replace \`...` occurrences properly:
  // Actually easiest: turn content: `...` delimiters into unique tokens, escape remaining backticks, restore delimiters!
  s = s.replace("const sharedFooterLinks = `", "const sharedFooterLinks = __OPEN__");
  s = s.replace("`;\r\n\r\nmodule.exports", "__CLOSE__;\n\nmodule.exports");
  s = s.replace("`;\n\nmodule.exports", "__CLOSE__;\n\nmodule.exports");
  s = s.replace(/content: `/g, "content: __OPEN__");
  s = s.replace(/\$\{sharedFooterLinks\}`/g, "__FOOTER____CLOSE__");
  // Now escape all remaining literal backticks (and already-escaped \` keep single escape)
  s = s.replace(/\\`/g, "`").replace(/`/g, "\\`");
  // Restore delimiters
  s = s.replace(/__OPEN__/g, "`").replace(/__CLOSE__/g, "`").replace(/__FOOTER__/g, "${sharedFooterLinks}");
  fs.writeFileSync(f, s, "utf8");
  console.log("Escaped backticks cleanly in", f);
}
