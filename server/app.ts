import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { extname } from "node:path";

const mime: Record<string, string> = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
};

export function createApp() {
  const files = new Map([["/", "text/html"]]);
  for (const name of readdirSync("dist/assets")) {
    files.set(`/assets/${name}`, mime[extname(name)]);
  }

  return createServer((request, response) => {
    const path = request.url!.split("?")[0];
    const type = files.get(path);
    if (type && request.method === "GET") {
      response.writeHead(200, { "Content-Type": type + "; charset=utf-8" });
      response.end(readFileSync(path === "/" ? "dist/index.html" : "dist" + path));
      return;
    }
    response.writeHead(404).end();
  });
}
