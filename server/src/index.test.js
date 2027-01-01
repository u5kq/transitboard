import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";

const port = 18_000 + Math.floor(Math.random() * 10_000);
const host = "127.0.0.1";
const child = spawn(process.execPath, ["src/index.js"], {
  cwd: new URL(".", import.meta.url),
  env: { ...process.env, HOST: host, PORT: String(port), CORS_ORIGINS: "", ODPT_CONSUMER_KEY: "" },
  stdio: ["ignore", "pipe", "pipe"],
});

await once(child.stdout, "data");

test("health endpoint reports disconnected providers without claiming live data", async () => {
  const response = await fetch(`http://${host}:${port}/health`);
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.status, "ok");
  assert.equal(body.providers.state, "disconnected");
  assert.equal(body.providers.connected, 0);
});

test("search endpoint returns an explicit empty disconnected result", async () => {
  const response = await fetch(`http://${host}:${port}/api/v1/search?q=Tokyo&network=train`);
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.status, "disconnected");
  assert.deepEqual(body.data, []);
  assert.equal(body.query.keyword, "Tokyo");
  assert.equal(body.query.network, "train");
});

test("search endpoint rejects unsupported network filters", async () => {
  const response = await fetch(`http://${host}:${port}/api/v1/search?network=unknown`);
  const body = await response.json();
  assert.equal(response.status, 400);
  assert.equal(body.error.code, "INVALID_NETWORK");
});

test("unknown endpoints return 404", async () => {
  const response = await fetch(`http://${host}:${port}/not-a-route`);
  assert.equal(response.status, 404);
});

test.after(() => {
  child.kill("SIGTERM");
});

test("railway endpoints stay explicitly disconnected without an ODPT key", async () => {
  const response = await fetch(`http://${host}:${port}/api/v1/train/stations?q=川崎`);
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.status, "disconnected");
  assert.deepEqual(body.data, []);
  assert.equal(body.meta.provider, "公共交通オープンデータセンター（ODPT）");
});

test("timetable endpoint requires a station identifier", async () => {
  const response = await fetch(`http://${host}:${port}/api/v1/train/timetable`);
  const body = await response.json();
  assert.equal(response.status, 400);
  assert.equal(body.error.code, "STATION_REQUIRED");
});

test("railway search rejects oversized filters", async () => {
  const query = "x".repeat(201);
  const response = await fetch(`http://${host}:${port}/api/v1/train/stations?q=${query}`);
  const body = await response.json();
  assert.equal(response.status, 400);
  assert.equal(body.error.code, "FILTER_TOO_LONG");
});
