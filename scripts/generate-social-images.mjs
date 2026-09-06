import { copyFile, readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const backgroundPath = join(root, "public", "images", "game", "start-background-v1.webp");
const characterPath = join(root, "public", "images", "game", "character-v1-optimized.webp");
const openGraphPath = join(root, "src", "app", "opengraph-image.png");
const twitterPath = join(root, "src", "app", "twitter-image.png");

const character = await sharp(await readFile(characterPath))
  .resize({ width: 390, height: 590, fit: "contain" })
  .png()
  .toBuffer();

const hotbar = [1, 2, 3, 4, 5, 6, 7]
  .map((number, index) => {
    const x = 70 + index * 72;
    const active = number === 1;
    return `
      <rect x="${x}" y="496" width="62" height="62" rx="7"
        fill="#020617" fill-opacity="0.9"
        stroke="${active ? "#67e8f9" : "#64748b"}"
        stroke-width="${active ? 4 : 3}" />
      <text x="${x + 31}" y="536" text-anchor="middle"
        fill="${active ? "#67e8f9" : "#cbd5e1"}"
        font-family="Arial, sans-serif" font-size="24" font-weight="800">${number}</text>`;
  })
  .join("");

const interfaceLayer = Buffer.from(`
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#020617" stop-opacity="0.97" />
        <stop offset="0.52" stop-color="#020617" stop-opacity="0.80" />
        <stop offset="0.78" stop-color="#020617" stop-opacity="0.18" />
        <stop offset="1" stop-color="#020617" stop-opacity="0.58" />
      </linearGradient>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <rect width="1200" height="630" fill="url(#shade)" />
    <text x="70" y="76" fill="#67e8f9" font-family="Arial, sans-serif" font-size="18" letter-spacing="5">RIZKI.DEV / V1.0</text>
    <line x1="70" y1="150" x2="570" y2="150" stroke="#22d3ee" stroke-width="3" opacity="0.85" />
    <rect x="308" y="141" width="18" height="18" transform="rotate(45 317 150)" fill="#67e8f9" filter="url(#glow)" />
    <text x="70" y="260" fill="#f8fafc" stroke="#0f172a" stroke-width="2"
      paint-order="stroke" font-family="Arial, sans-serif" font-size="72" font-weight="900" letter-spacing="-2">MUHAMAD RIZKI</text>
    <text x="70" y="319" fill="#67e8f9" font-family="Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="4">FULL STACK DEVELOPER</text>
    <text x="70" y="373" fill="#dbeafe" font-family="Arial, sans-serif" font-size="22">Explore projects, skills, journey, and contact through the hotbar.</text>
    <text x="70" y="462" fill="#94a3b8" font-family="Arial, sans-serif" font-size="17" letter-spacing="2">PRESS 1–7 TO EXPLORE</text>
    ${hotbar}
  </svg>
`);

await sharp(backgroundPath)
  .resize(1200, 630, { fit: "cover" })
  .composite([
    { input: interfaceLayer, left: 0, top: 0 },
    { input: character, left: 785, top: 40 },
  ])
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(openGraphPath);

await copyFile(openGraphPath, twitterPath);

console.log(`Generated ${openGraphPath} and ${twitterPath}`);
