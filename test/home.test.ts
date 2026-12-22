import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../server/app.ts";

test("главная страница отвечает HTML", async () => {
  await using server = createApp().listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const response = await fetch(`http://127.0.0.1:${address.port}/`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type")!, /text\/html/);
  assert.match(await response.text(), /Созвон/);
});
