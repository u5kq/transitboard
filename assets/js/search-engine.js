/**
 * TransitBoard Search Engine — STEP 04
 * Provider-neutral search foundation. No synthetic station or service records.
 */
(() => {
  "use strict";

  const NETWORKS = [
    { id: "train", name: "Train", ja: "鉄道・在来線", aliases: ["電車", "鉄道", "在来線", "rail"] },
    { id: "bus", name: "Bus", ja: "路線バス・高速バス", aliases: ["バス", "高速バス", "路線バス"] },
    { id: "shinkansen", name: "Shinkansen", ja: "新幹線", aliases: ["新幹線", "しんかんせん"] },
    { id: "flight", name: "Flight", ja: "航空便", aliases: ["飛行機", "航空", "空港", "フライト"] },
    { id: "marine", name: "Marine", ja: "船舶・フェリー", aliases: ["船", "船舶", "フェリー", "港"] }
  ];

  // Canonical record shape for future licensed provider adapters.
  // { id, type, name, nameKana?, network, location?, provider, sourceUrl?, updatedAt? }
  let records = [];

  const normalize = (value) => String(value ?? "")
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase("ja-JP")
    .replace(/[\s　・･_-]+/g, "");

  function setDataset(nextRecords) {
    if (!Array.isArray(nextRecords)) throw new TypeError("Search dataset must be an array.");
    records = nextRecords.filter((item) =>
      item && typeof item.id === "string" &&
      typeof item.name === "string" &&
      typeof item.type === "string" &&
      typeof item.network === "string"
    );
  }

  function search(query, options = {}) {
    const q = normalize(query);
    if (!q) return { networks: [], places: [], total: 0, dataAvailable: records.length > 0 };

    const selectedNetwork = options.network || "all";
    const networks = NETWORKS.filter((item) => {
      const haystack = normalize([item.id, item.name, item.ja, ...item.aliases].join(" "));
      return haystack.includes(q) || q.includes(normalize(item.id)) ||
        item.aliases.some((alias) => normalize(alias).includes(q));
    }).filter((item) => selectedNetwork === "all" || item.id === selectedNetwork);

    const places = records.filter((item) => {
      if (selectedNetwork !== "all" && item.network !== selectedNetwork) return false;
      const haystack = normalize([item.name, item.nameKana, item.type, item.location].join(" "));
      return haystack.includes(q);
    });

    return { networks, places, total: networks.length + places.length, dataAvailable: records.length > 0 };
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function render(query, target, options = {}) {
    if (!target) return;
    const result = search(query, options);
    if (!normalize(query)) {
      target.innerHTML = '<span class="result-hint">駅名・停留所名・空港名・港名・路線名などを入力してください。</span>';
      return;
    }

    const networkHTML = result.networks.map((item) =>
      '<a class="search-result" href="#' + item.id + '"><span><strong>' +
      escapeHTML(item.name) + '</strong><small>' + escapeHTML(item.ja) +
      '</small></span><span>NETWORK ↗</span></a>'
    ).join("");

    const placeHTML = result.places.map((item) =>
      '<article class="search-result search-place"><span><strong>' +
      escapeHTML(item.name) + '</strong><small>' + escapeHTML(item.type) +
      (item.location ? " · " + escapeHTML(item.location) : "") +
      '</small></span><span>' + escapeHTML(item.network.toUpperCase()) + '</span></article>'
    ).join("");

    if (result.total) {
      target.innerHTML = '<span class="result-count">' + result.total +
        ' MATCHING RESULT' + (result.total === 1 ? "" : "S") + '</span>' +
        networkHTML + placeHTML;
      return;
    }

    target.innerHTML = '<div class="search-empty"><strong>一致するデータがありません</strong>' +
      '<p>駅・停留所・便などの実データは、データ提供元との接続後に検索できます。</p>' +
      '<span class="mono-note">PLACE & SERVICE INDEX / NOT CONNECTED</span></div>';
  }

  window.TransitSearch = Object.freeze({ search, setDataset, render, normalize });
  function renderCurrentSearch() {
    const input = document.querySelector("#global-search");
    const target = document.querySelector("#search-results");
    const filter = document.querySelector("#search-network");
    if (input && target) render(input.value, target, { network: filter?.value || "all" });
  }

  document.addEventListener("input", (event) => {
    if (event.target.id === "global-search") renderCurrentSearch();
  });
  document.addEventListener("change", (event) => {
    if (event.target.id === "search-network") renderCurrentSearch();
  });
  document.addEventListener("submit", (event) => {
    if (event.target.id === "transit-search-form") {
      event.preventDefault();
      const input = event.target.querySelector("#global-search");
      render(input?.value, document.querySelector("#search-results"));
    }
  });
})();
