"use strict";

const fs = require("fs");
const path = require("path");

const CONTENT_DIR = path.join(__dirname, "..", "content");

// Helper to write JSON file
function writeJSON(filename, data) {
  const fp = path.join(CONTENT_DIR, filename);
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), "utf8");
  console.log("Wrote " + filename);
}

// Read en-all.json
const enAll = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "en-all.json"), "utf8"));

// Languages to generate
const LANGS = ["es", "de", "tr", "it", "pt"];

console.log("Generating full curriculum for:", LANGS.join(", "));

