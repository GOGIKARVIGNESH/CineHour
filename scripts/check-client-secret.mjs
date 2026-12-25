import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const token = process.env.TMDB_READ_ACCESS_TOKEN?.trim();
if (!token) throw new Error("TMDB token must be configured for the client bundle audit.");

async function find(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory() && await find(path)) return true;
    if (entry.isFile() && (await readFile(path)).includes(token)) return true;
  }
  return false;
}

if (await find(".next/static") || await find("public")) {
  console.error("A server credential appears in public build assets.");
  process.exitCode = 1;
} else {
  console.log("Configured TMDB credential absent from public and client build assets.");
}
