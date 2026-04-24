const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyFile(srcRel, dstRel) {
  const src = path.join(root, srcRel);
  const dst = path.join(dist, dstRel);
  ensureDir(path.dirname(dst));
  fs.copyFileSync(src, dst);
}

function cleanDir(dir) {
  if (!fs.existsSync(dir)) return;
  fs.rmSync(dir, { recursive: true, force: true });
}

cleanDir(dist);
ensureDir(dist);

copyFile("index.html", "index.html");
copyFile("app.js", "app.js");
copyFile("styles.css", "styles.css");

// Optional: keep these for reference/debugging (not required to run)
if (fs.existsSync(path.join(root, "README.md"))) copyFile("README.md", "README.md");

console.log("Pages build output ready in ./dist");

