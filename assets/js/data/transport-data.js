/**
 * TransitBoard — canonical transport data foundation.
 * This module contains contracts and validation only; it does not fetch or invent live data.
 */
(() => {
  "use strict";

  const NETWORKS = Object.freeze(["train", "bus", "shinkansen", "flight", "marine"]);
  const RECORD_TYPES = Object.freeze([
    "station", "stop", "airport", "port", "route", "service", "departure"
  ]);
  const OPERATIONAL_STATUSES = Object.freeze([
    "normal", "delayed", "cancelled", "suspended", "unknown"
  ]);
  const FEED_STATES = Object.freeze([
    "available", "stale", "unavailable", "disconnected"
  ]);

  const providers = new Map();

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function validateRecord(record) {
    const errors = [];
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      return { valid: false, errors: ["Record must be an object."] };
    }
    if (!isNonEmptyString(record.id)) errors.push("id is required.");
    if (!RECORD_TYPES.includes(record.type)) errors.push("type is not supported.");
    if (!isNonEmptyString(record.name)) errors.push("name is required.");
    if (!NETWORKS.includes(record.network)) errors.push("network is not supported.");
    if (!isNonEmptyString(record.provider)) errors.push("provider is required.");
    if (!isNonEmptyString(record.updatedAt) || Number.isNaN(Date.parse(record.updatedAt))) {
      errors.push("updatedAt must be a valid ISO-compatible date string.");
    }
    if (record.status != null && !OPERATIONAL_STATUSES.includes(record.status)) {
      errors.push("status is not supported.");
    }
    return { valid: errors.length === 0, errors };
  }

  function validateEnvelope(envelope) {
    const errors = [];
    if (!envelope || typeof envelope !== "object" || Array.isArray(envelope)) {
      return { valid: false, errors: ["Response must be an object."] };
    }
    if (!Array.isArray(envelope.data)) errors.push("data must be an array.");
    if (!envelope.meta || typeof envelope.meta !== "object") {
      errors.push("meta is required.");
    } else {
      if (!isNonEmptyString(envelope.meta.provider)) errors.push("meta.provider is required.");
      if (!FEED_STATES.includes(envelope.meta.status)) errors.push("meta.status is not supported.");
      if (!isNonEmptyString(envelope.meta.fetchedAt) || Number.isNaN(Date.parse(envelope.meta.fetchedAt))) {
        errors.push("meta.fetchedAt must be a valid date string.");
      }
    }
    if (Array.isArray(envelope.data)) {
      envelope.data.forEach((record, index) => {
        const result = validateRecord(record);
        if (!result.valid) errors.push("data[" + index + "]: " + result.errors.join(" "));
      });
    }
    return { valid: errors.length === 0, errors };
  }

  function registerProvider(provider) {
    if (!provider || !isNonEmptyString(provider.id) || typeof provider.search !== "function") {
      throw new TypeError("Provider requires a non-empty id and a search function.");
    }
    providers.set(provider.id, Object.freeze({
      id: provider.id,
      networks: Array.isArray(provider.networks)
        ? provider.networks.filter((network) => NETWORKS.includes(network))
        : [],
      search: provider.search
    }));
  }

  async function search(query, options = {}) {
    const selectedNetwork = options.network || "all";
    const selectedProviders = options.provider
      ? [providers.get(options.provider)].filter(Boolean)
      : Array.from(providers.values());
    const eligible = selectedProviders.filter((provider) =>
      selectedNetwork === "all" || provider.networks.includes(selectedNetwork)
    );
    if (!eligible.length) {
      return {
        data: [],
        meta: { status: "disconnected", provider: "none", fetchedAt: new Date().toISOString() }
      };
    }
    const results = await Promise.all(eligible.map(async (provider) => {
      const response = await provider.search(query, options);
      const validation = validateEnvelope(response);
      if (!validation.valid) {
        return {
          data: [],
          meta: {
            status: "unavailable",
            provider: provider.id,
            fetchedAt: new Date().toISOString(),
            errors: validation.errors
          }
        };
      }
      return response;
    }));
    return {
      data: results.flatMap((result) => result.data),
      meta: {
        status: results.some((result) => result.meta.status === "available")
          ? "available"
          : results.some((result) => result.meta.status === "stale") ? "stale" : "unavailable",
        providers: results.map((result) => result.meta),
        fetchedAt: new Date().toISOString()
      }
    };
  }

  window.TransitData = Object.freeze({
    NETWORKS,
    RECORD_TYPES,
    OPERATIONAL_STATUSES,
    FEED_STATES,
    validateRecord,
    validateEnvelope,
    registerProvider,
    search
  });
})();
