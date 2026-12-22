import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { extname } from "node:path";
import type { EventType } from "../generated/sdk/index.ts";

const mime: Record<string, string> = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
};

export function createApp() {
  const eventTypes: EventType[] = [
    {
      id: "intro",
      title: "Знакомство",
      description: "Познакомимся, обсудим ваш вопрос и наметим следующие шаги.",
      durationMinutes: 15,
    },
    {
      id: "consultation",
      title: "Консультация",
      description: "Разберём конкретную задачу и сравним варианты решения.",
      durationMinutes: 30,
    },
    {
      id: "workshop",
      title: "Рабочая сессия",
      description: "Поработаем над проектом вместе и составим план действий.",
      durationMinutes: 60,
    },
  ];

  const files = new Map([
    ["/", { type: "text/html", body: readFileSync("dist/index.html") }],
  ]);
  for (const name of readdirSync("dist/assets")) {
    const path = `/assets/${name}`;
    files.set(path, { type: mime[extname(name)], body: readFileSync("dist" + path) });
  }

  return createServer((request, response) => {
    const path = request.url!.split("?")[0];
    if (path === "/api/event-types" && request.method === "GET") {
      response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify(eventTypes));
      return;
    }

    const file = files.get(path);
    if (file && request.method === "GET") {
      response.writeHead(200, { "Content-Type": file.type + "; charset=utf-8" });
      response.end(file.body);
      return;
    }
    response.writeHead(404).end();
  });
}
