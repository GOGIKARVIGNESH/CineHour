import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";

const source = await readFile(new URL("../src/lib/editorial.ts", import.meta.url), "utf8");
const directory = new URL("../public/programme/", import.meta.url);
const files = new Map();
for (const match of source.matchAll(/(poster|backdrop): "\/([\w-]+\.jpg)"/g)) {
  files.set(match[2], match[1] === "poster" ? "w500" : "w1280");
}
await mkdir(directory, { recursive: true });
const existing = new Set(await readdir(directory));
for (const [file, width] of files) {
  if (existing.has(file)) continue;
  try {
    const response = await fetch(`https://image.tmdb.org/t/p/${width}/${file}`, { signal: AbortSignal.timeout(12000) });
    if (response.ok && response.headers.get("content-type")?.startsWith("image/")) {
      await writeFile(new URL(file, directory), Buffer.from(await response.arrayBuffer()));
    }
    console.log(`${file}: ${response.status}`);
  } catch (error) { console.log(`${file}: ${error.cause?.code ?? error.name}`); }
}
const available = (await readdir(directory)).filter(file => files.has(file)).sort();
await writeFile(new URL("../src/lib/programme-images.ts", import.meta.url),
  `export const localArtwork = new Set<string>(${JSON.stringify(available, null, 2)});\n`);
