import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import type { EventType } from "../generated/sdk/index.ts";
import { createApp } from "../server/app.ts";

test("каталог содержит три исходных типа встреч", async () => {
  await using server = createApp().listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const response = await fetch(`http://127.0.0.1:${address.port}/api/event-types`);

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type")!, /application\/json/);
  const types = await response.json() as EventType[];
  assert.deepEqual(types.map(type => type.durationMinutes).sort((a, b) => a - b), [15, 30, 60]);
  for (const type of types) {
    assert.match(type.id, /^[a-z0-9-]{1,40}$/);
    assert.match(type.title, /\S/);
    assert.match(type.description, /\S/);
  }
  assert.equal(new Set(types.map(type => type.id)).size, 3);
});
