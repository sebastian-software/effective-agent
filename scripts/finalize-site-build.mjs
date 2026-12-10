// Turn Ardo's build output into the files GitHub Pages serves.
//
// Ardo writes every page as <path>/index.html. The comparison page has always
// lived at /comparisons.html, so its route is named after that URL and moves
// to a file of the same name here, and its sitemap entry drops the trailing
// slash to match. Ardo also writes a 404.html, which the site never had;
// GitHub Pages keeps serving its own not-found page.
import { readFileSync, renameSync, rmSync, rmdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const client = path.resolve(import.meta.dirname, "../site/build/client");
const sitemapPath = path.join(client, "sitemap.xml");
let sitemap = readFileSync(sitemapPath, "utf8");

for (const page of ["comparisons.html"]) {
  const directory = path.join(client, page);
  const temporary = `${directory}.tmp`;
  renameSync(path.join(directory, "index.html"), temporary);
  rmdirSync(directory);
  renameSync(temporary, directory);

  const entry = `/${page}/</loc>`;
  if (!sitemap.includes(entry)) {
    throw new Error(`sitemap.xml has no entry ending in ${entry}`);
  }
  sitemap = sitemap.replace(entry, `/${page}</loc>`);
}

writeFileSync(sitemapPath, sitemap);

rmSync(path.join(client, "404.html"));
