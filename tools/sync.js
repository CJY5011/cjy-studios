const fs = require("fs");
const path = require("path");

const root = process.cwd();
const pages = ["index.html", "games.html", "product.html", "install.html", "about.html", "styleguide.html", "privacy.html", "terms.html", "404.html"];

// 1. Canonical footer from index.html
const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
const footerMatch = index.match(/<footer class="site-footer">[\s\S]*?<\/footer>/);
if (!footerMatch) { console.error("No footer found in index.html"); process.exit(1); }
const canonicalFooter = footerMatch[0];

for (const file of pages) {
  if (file === "index.html") continue;
  const p = path.join(root, file);
  let html = fs.readFileSync(p, "utf8");
  const re = /<footer class="site-footer">[\s\S]*?<\/footer>/;
  if (re.test(html)) {
    html = html.replace(re, canonicalFooter);
  } else {
    html = html.replace("</body>", canonicalFooter + "\n\n</body>");
  }
  fs.writeFileSync(p, html, "utf8");
}
console.log("Footers synced.\n");

// 2. Structural tag balance check
const STRUCT = new Set(["div","main","section","ul","ol","li","article","aside","footer","header","nav","form","dl","dt","dd","table","thead","tbody","tr","td","th","p","h1","h2","h3","h4","h5","h6","a","button","span","label","select","option","textarea","figure","figcaption","blockquote","strong","em","code","small","time"]);

for (const file of pages) {
  let html = fs.readFileSync(path.join(root, file), "utf8");
  html = html.replace(/<!--[\s\S]*?-->/g, "");
  html = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  html = html.replace(/<style[\s\S]*?<\/style>/gi, "");

  const stack = [];
  let svgDepth = 0;
  const errors = [];
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*?)(\/?)>/g;
  let m;
  let line = 1, lastIndex = 0;

  while ((m = tagRe.exec(html))) {
    const textBetween = html.slice(lastIndex, m.index);
    line += (textBetween.match(/\n/g) || []).length;
    lastIndex = m.index;

    const closing = m[1] === "/";
    const name = m[2].toLowerCase();
    const selfClose = m[4] === "/";

    if (name === "svg") {
      if (!closing && !selfClose) svgDepth++;
      else if (closing) svgDepth--;
      continue;
    }
    if (svgDepth > 0) continue;
    if (!STRUCT.has(name)) continue;
    if (selfClose) continue;

    if (!closing) {
      stack.push({ name, line });
    } else {
      const top = stack.pop();
      if (!top) {
        errors.push(`line ${line}: stray </${name}>`);
      } else if (top.name !== name) {
        errors.push(`line ${line}: </${name}> closes <${top.name}> opened at line ${top.line}`);
      }
    }
  }

  if (stack.length) {
    stack.slice(-4).forEach((t) => errors.push(`unclosed <${t.name}> opened at line ${t.line}`));
  }

  if (errors.length) {
    console.log("FAIL " + file);
    errors.slice(0, 10).forEach((e) => console.log("   " + e));
  } else {
    console.log("OK   " + file);
  }
}
