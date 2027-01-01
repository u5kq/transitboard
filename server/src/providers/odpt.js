const API_BASE = "https://api.odpt.org/api/v4/";
const SOURCE = "公共交通オープンデータセンター（ODPT）";
const CACHE_TTLS = Object.freeze({
  stations: 6 * 60 * 60 * 1000,
  railways: 6 * 60 * 60 * 1000,
  timetable: 60 * 60 * 1000,
  trains: 30 * 1000,
  status: 60 * 1000,
});
const RESOURCES = Object.freeze({
  stations: "odpt:Station",
  railways: "odpt:Railway",
  timetable: "odpt:StationTimetable",
  trains: "odpt:Train",
  status: "odpt:TrainInformation",
});
const cache = new Map();
const CACHE_LIMIT = 200;

function cacheKey(resource, params) {
  const safeParams = new URLSearchParams(params);
  safeParams.delete("acl:consumerKey");
  return resource + ":" + [...safeParams.entries()].sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => key + "=" + value).join("&");
}

function pruneCache(now) {
  for (const [key, value] of cache) {
    if (value.expiresAt <= now) cache.delete(key);
  }
  while (cache.size >= CACHE_LIMIT) {
    cache.delete(cache.keys().next().value);
  }
}

function normalizeRecord(resource, item) {
  const id = item["owl:sameAs"] || item["@id"] || null;
  const name = item["dc:title"] || item["odpt:stationTitle"] ||
    item["odpt:railwayTitle"] || item["odpt:trainInformationText"] || null;
  return {
    id,
    type: resource,
    name,
    operator: item["odpt:operator"] || null,
    railway: item["odpt:railway"] || null,
    station: item["odpt:station"] || null,
    updatedAt: item["dc:date"] || item["dct:issued"] || null,
    providerRecord: item,
  };
}

export async function getODPTResource(resource, filters = {}) {
  const key = process.env.ODPT_CONSUMER_KEY;
  if (!key) {
    return {
      status: "disconnected",
      data: [],
      meta: { provider: SOURCE, updatedAt: null, message: "ODPT_CONSUMER_KEY is not configured." },
    };
  }

  const resourceName = RESOURCES[resource];
  if (!resourceName) {
    return { status: "error", data: [], error: { code: "UNSUPPORTED_RESOURCE" } };
  }

  const params = new URLSearchParams({ "acl:consumerKey": key });
  const allowedFilters = {
    operator: "odpt:operator",
    railway: "odpt:railway",
    station: "odpt:station",
    calendar: "odpt:calendar",
  };
  for (const [inputName, apiName] of Object.entries(allowedFilters)) {
    const value = filters[inputName];
    if (typeof value === "string" && value.trim()) params.set(apiName, value.trim());
  }

  const q = typeof filters.q === "string" ? filters.q.trim().toLocaleLowerCase("ja-JP") : "";
  const cacheId = cacheKey(resource, params);
  const now = Date.now();
  const cached = cache.get(cacheId);
  if (cached && cached.expiresAt > now) {
    const data = q ? cached.data.filter((item) => JSON.stringify(item).toLocaleLowerCase("ja-JP").includes(q)) : cached.data;
    return { status: "connected", data, meta: { provider: SOURCE, fetchedAt: cached.fetchedAt, cached: true } };
  }

  try {
    const response = await fetch(API_BASE + encodeURIComponent(resourceName) + ".json?" + params, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) {
      return {
        status: "unavailable",
        data: [],
        meta: { provider: SOURCE, updatedAt: null, message: "The upstream provider returned HTTP " + response.status + "." },
      };
    }
    const payload = await response.json();
    if (!Array.isArray(payload)) {
      return {
        status: "error",
        data: [],
        meta: { provider: SOURCE, updatedAt: null, message: "The provider response was not an array." },
      };
    }
    const data = payload.map((item) => normalizeRecord(resource, item));
    const fetchedAt = new Date().toISOString();
    pruneCache(now);
    cache.set(cacheId, { data, fetchedAt, expiresAt: now + CACHE_TTLS[resource] });
    const filtered = q ? data.filter((item) => JSON.stringify(item).toLocaleLowerCase("ja-JP").includes(q)) : data;
    return { status: "connected", data: filtered, meta: { provider: SOURCE, fetchedAt, cached: false } };
  } catch (error) {
    return {
      status: "unavailable",
      data: [],
      meta: {
        provider: SOURCE,
        updatedAt: null,
        message: error?.name === "TimeoutError" ? "The provider request timed out." : "The provider could not be reached.",
      },
    };
  }
}

export function getODPTProviderState() {
  return process.env.ODPT_CONSUMER_KEY ? "configured" : "disconnected";
}
