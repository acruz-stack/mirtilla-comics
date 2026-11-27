"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "output-stories");
const imagePattern = /\.(png|jpe?g|webp|gif|avif)$/i;
const sortNames = (a, b) => a.localeCompare(b, "it", { numeric: true, sensitivity: "base" });
const catalog = [];

for (const folder of fs.readdirSync(root, { withFileTypes: true }).filter(entry => entry.isDirectory()).sort((a, b) => sortNames(a.name, b.name))) {
  const dir = path.join(root, folder.name);
  const images = fs.readdirSync(dir, { withFileTypes: true })
    .filter(entry => entry.isFile() && imagePattern.test(entry.name))
    .map(entry => entry.name).sort(sortNames);
  const metadataPath = path.join(dir, "story.json");
  const metadata = fs.existsSync(metadataPath) ? JSON.parse(fs.readFileSync(metadataPath, "utf8")) : {};
  if (metadata.title !== undefined && (typeof metadata.title !== "string" || !metadata.title.trim())) {
    throw new Error(`Titolo non valido in ${metadataPath}`);
  }
  if (metadata.pages !== undefined &&
      (!Array.isArray(metadata.pages) || metadata.pages.some(name => typeof name !== "string") ||
       metadata.pages.length !== images.length || new Set(metadata.pages).size !== images.length ||
       metadata.pages.some(name => !images.includes(name)))) {
    throw new Error(`Le pagine in ${metadataPath} devono elencare tutte le immagini della cartella, una sola volta.`);
  }
  if (!images.length) {
    console.warn(`Nessuna immagine in ${folder.name}: cartella ignorata.`);
    continue;
  }
  const title = metadata.title || folder.name.replace(/[-_]+/g, " ").replace(/^./u, letter => letter.toLocaleUpperCase("it"));
  catalog.push({ id: folder.name, title, pages: metadata.pages || images });
}

fs.writeFileSync(path.join(__dirname, "catalogo.js"), `window.STORY_CATALOG = ${JSON.stringify(catalog, null, 2)};\n`, "utf8");
console.log(`Catalogo aggiornato: ${catalog.length} ${catalog.length === 1 ? "storia" : "storie"}.`);
