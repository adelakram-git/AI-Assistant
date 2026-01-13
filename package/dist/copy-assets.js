const ncp = require("ncp").ncp;
const path = require("path");
const fs = require("fs");

// Source directory in your library
const sourceDir = path.join(__dirname, "public", "assets");

// Destination directory in the consuming project
const destDir = path.join(process.cwd(), "public", "assets");

// Ensure the destination directory exists
function ensureDirectoryExists(directory) {
  if (!fs.existsSync(directory)) {
    console.log(`Creating directory: ${directory}`);
    fs.mkdirSync(directory, { recursive: true });
  }
}

// Copy assets
function copyAssets() {
  console.log("coping assets to public");
  ensureDirectoryExists(destDir);

  ncp.limit = 16;
  ncp(sourceDir, destDir, function (err) {
    if (err) {
      return console.error("Error copying assets:", err);
    }
    console.log("Assets copied successfully to public/assets");
  });
}

copyAssets();
