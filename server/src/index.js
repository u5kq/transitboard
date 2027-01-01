import { getODPTResource, getODPTProviderState } from "./providers/odpt.js";
import { createServer } from "node:http";

const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number.parseInt(process.env.PORT || "8787", 10);
const API_VERSION = "v1";
const MAX_QUERY_LENGTH = 100;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 60;
const MAX_RATE_LIMIT_ENTRIES = 10_000;
const ALLOWED_ORIGINS = new Set(
  (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}
if (ALLOWED_ORIGINS.has("*")) {
  throw new Error("Wildcard CORS is not allowed. Configure exact origins.");
}

const requestsByIp = new Map();

function sendJson(response, statusCode, payload, extraHeaders = {}) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  });
  response.end(JSON.stringify(payload));
}

function applyCors(request, response) {
  const origin = request.headers.origin;
  if (!origin) return true;
  if (!ALLOWED_ORIGINS.has(origin)) return false;

  response.setHeader("Access-Control-Allow-Origin", origin);
  response.setHeader("Vary", "Origin");
  response.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  return true;
}

function isRateLimited(request) {
  // Do not trust client-supplied X-Forwarded-For without an explicitly
  // configured trusted reverse proxy.
  const ip = request.socket.remoteAddress || "unknown";
  const now = Date.now();
  for (const [knownIp, entry] of requestsByIp) {
    if (now - entry.startedAt >= RATE_WINDOW_MS) requestsByIp.delete(knownIp);
  }
  const current = requestsByIp.get(ip);

  if (!current || now - current.startedAt >= RATE_WINDOW_MS) {
    if (!current && requestsByIp.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestIp = requestsByIp.keys().next().value;
      if (oldestIp !== undefined) requestsByIp.delete(oldestIp);
    }
    requestsByIp.set(ip, { startedAt: now, count: 1 });
    return false;
  }

  current.count += 1;
  return current.count > RATE_LIMIT;
}

async function handleRequest(request, response) {
  if (!applyCors(request, response)) {
    sendJson(response, 403, {
      status: "error",
      error: { code: "ORIGIN_NOT_ALLOWED", message: "This origin is not allowed." },
    });
    return;
  }

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  if (isRateLimited(request)) {
    sendJson(response, 429, {
      status: "error",
      error: { code: "RATE_LIMITED", message: "Too many requests. Try again shortly." },
    }, { "Retry-After": "60" });
    return;
  }

  let url;
  try {
    url = new URL(request.url || "/", "http://localhost");
  } catch {
    sendJson(response, 400, {
      status: "error",
      error: { code: "INVALID_URL", message: "The request URL is invalid." },
    });
    return;
  }

  if (request.method !== "GET") {
    sendJson(response, 405, {
      status: "error",
      error: { code: "METHOD_NOT_ALLOWED", message: "Only GET and OPTIONS are supported." },
    }, { Allow: "GET, OPTIONS" });
    return;
  }

  if (url.pathname === "/health") {
    sendJson(response, 200, {
      status: "ok",
      service: "transitboard-api",
      apiVersion: API_VERSION,
      providers: { connected: 0, odpt: getODPTProviderState(), state: getODPTProviderState() },
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (url.pathname === `/api/${API_VERSION}/search`) {
    const keyword = (url.searchParams.get("q") || "").trim();
    const network = (url.searchParams.get("network") || "all").toLowerCase();
    const allowedNetworks = new Set(["all", "train", "bus", "shinkansen", "flight", "marine"]);

    if (keyword.length > MAX_QUERY_LENGTH) {
      sendJson(response, 400, {
        status: "error",
        error: { code: "QUERY_TOO_LONG", message: `q must be ${MAX_QUERY_LENGTH} characters or fewer.` },
      });
      return;
    }
    if (!allowedNetworks.has(network)) {
      sendJson(response, 400, {
        status: "error",
        error: { code: "INVALID_NETWORK", message: "The network filter is not supported." },
      });
      return;
    }

    // No provider is registered yet. Never fabricate transport records.
    sendJson(response, 200, {
      status: "disconnected",
      query: { keyword, network },
      data: [],
      meta: {
        count: 0,
        provider: null,
        updatedAt: null,
        message: "No transport data provider is connected yet.",
      },
    });
    return;
  }

  const trainMatch = url.pathname.match(/^\/api\/v1\/train\/(stations|railways|timetable|trains|status)$/);
  if (trainMatch) {
    const resource = trainMatch[1];
    const filters = {
      q: url.searchParams.get("q") || "",
      operator: url.searchParams.get("operator") || "",
      railway: url.searchParams.get("railway") || "",
      station: url.searchParams.get("station") || "",
      calendar: url.searchParams.get("calendar") || "",
    };
    if (Object.values(filters).some((value) => value.length > 200)) {
      sendJson(response, 400, {
        status: "error",
        error: { code: "FILTER_TOO_LONG", message: "Search filters must be 200 characters or fewer." },
      });
      return;
    }
    if (resource === "timetable" && !filters.station) {
      sendJson(response, 400, {
        status: "error",
        error: { code: "STATION_REQUIRED", message: "A station identifier is required for timetable lookup." },
      });
      return;
    }
    const result = await getODPTResource(resource, filters);
    const statusCode = result.status === "error" ? 502 : result.status === "unavailable" ? 503 : 200;
    sendJson(response, statusCode, {
      ...result,
      query: { resource, ...filters },
    });
    return;
  }

  sendJson(response, 404, {
    status: "error",
    error: { code: "NOT_FOUND", message: "The requested endpoint does not exist." },
  });
}

const server = createServer((request, response) => {
  handleRequest(request, response).catch(() => {
    if (!response.headersSent) {
      sendJson(response, 500, {
        status: "error",
        error: { code: "INTERNAL_ERROR", message: "An internal server error occurred." },
      });
    } else {
      response.destroy();
    }
  });
});
server.requestTimeout = 10_000;
server.headersTimeout = 12_000;

server.listen(PORT, HOST, () => {
  console.log(`TransitBoard API listening on http://${HOST}:${PORT}`);
});

function shutdown(signal) {
  console.log(`${signal} received. Closing TransitBoard API...`);
  server.close((error) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
    }
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
