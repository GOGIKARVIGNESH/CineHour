import sharp from "sharp";
import { readFile } from "node:fs/promises";

const mark = await readFile("public/icon.svg");
const large = await sharp(mark, { density: 288 }).resize(512).png().toBuffer();
await sharp(large).toFile("public/icon-512.png");
await sharp(large).resize(192).png().toFile("public/icon-192.png");
const symbol = await sharp(large).resize(312).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#a62c2b" } })
  .composite([{ input: symbol, gravity: "center" }]).png().toFile("public/maskable-512.png");
const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#101010"/>
  <rect x="75" y="75" width="1050" height="480" rx="8" fill="#171414" stroke="#443531"/>
  <rect x="144" y="174" width="44" height="3" fill="#ed9284"/>
  <text x="145" y="309" font-family="Arial,sans-serif" font-weight="bold" font-size="112" letter-spacing="-8" fill="#f2e7d3">Cine<tspan fill="#f18b81">Hour</tspan></text>
  <text x="151" y="380" font-family="Arial,sans-serif" font-size="40" fill="#f2e7d3">Every mood has a movie.</text>
  <text x="153" y="462" font-family="Arial,sans-serif" font-size="24" fill="#c5b9ab">Discover. Explore. Watch.</text>
</svg>`);
const socialMark = await sharp(large).resize(162).png().toBuffer();
await sharp(card).composite([{ input: socialMark, left: 893, top: 234 }]).png().toFile("public/social-card.png");
