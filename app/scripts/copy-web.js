// Copies the web app (repo root) into app/www so Capacitor can bundle it.
// The same index.html runs on GitHub Pages and inside the iOS app.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..", "..");
const www = path.resolve(__dirname, "..", "www");
const files = ["index.html", "privacy.html", "manifest.json", "bloom-icon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "favicon-32.png", "favicon-16.png"];
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });
for (const f of files) fs.copyFileSync(path.join(root, f), path.join(www, f));
fs.cpSync(path.join(root, "fonts"), path.join(www, "fonts"), { recursive: true });
console.log("Copied " + files.length + " files into app/www");
