// Serve a built site the way GitHub Pages does: a directory URL serves its
// index.html, and a directory requested without its trailing slash redirects.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

const statOf = (path) => {
  try {
    return statSync(path);
  } catch {
    return undefined;
  }
};

/** Start a server for `directory` on a free port; resolves to `{ url, close }`. */
export const serveSite = (directory) => {
  const root = resolve(directory);
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const file = normalize(join(root, decodeURIComponent(pathname)));
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    let stats = statOf(file);
    let target = file;
    if (stats?.isDirectory()) {
      if (!pathname.endsWith("/")) {
        response.writeHead(301, { Location: `${pathname}/` }).end();
        return;
      }
      target = join(file, "index.html");
      stats = statOf(target);
    }
    if (!stats?.isFile()) {
      response.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": types[extname(target)] ?? "application/octet-stream",
    });
    createReadStream(target).pipe(response);
  });
  return new Promise((resolveServer) => {
    server.listen(0, "127.0.0.1", () => {
      resolveServer({
        url: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
};
