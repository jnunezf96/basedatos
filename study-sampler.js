// Deterministic, cross-runtime study sampling primitives.
// Keep arithmetic and operation order aligned with resources/search_service.py.

function mulberry32(seed) {
  let a = Number(seed) >>> 0;
  return function nextRandom() {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizePrio(rawPrio) {
  if (rawPrio === null || rawPrio === undefined || rawPrio === "" || typeof rawPrio === "boolean") return Infinity;
  const value = Number(rawPrio);
  return Number.isFinite(value) ? value : Infinity;
}

function normalizeMaxPrio(rawMaxPrio) {
  if (rawMaxPrio === null || rawMaxPrio === undefined || rawMaxPrio === "" || typeof rawMaxPrio === "boolean") return null;
  const value = Number(rawMaxPrio);
  return Number.isFinite(value) ? value : null;
}

function filterStudyRecords(records, { fuentes = null, maxPrio = null } = {}) {
  const fuenteSet = Array.isArray(fuentes) && fuentes.length
    ? new Set(fuentes.map(value => String(value).trim()).filter(Boolean)) : null;
  const cutoff = normalizeMaxPrio(maxPrio);
  return records.filter(record => {
    if (fuenteSet && !fuenteSet.has(String(record?.Fuente ?? "").trim())) return false;
    return cutoff === null || normalizePrio(record?.prio) <= cutoff;
  });
}

function sampleStudyItems(items, k, options = {}) {
  const count = Number.isFinite(k) && k > 0 ? Math.floor(k) : 0;
  if (!count || !Array.isArray(items) || !items.length) return [];
  const seed = Number.isFinite(options.seed) ? options.seed : 42;
  const alpha = Number.isFinite(options.alpha) ? Math.min(1, Math.max(0, options.alpha)) : 0.5;
  const smoothing = Number.isFinite(options.smoothing) ? Math.max(1, options.smoothing) : 5;
  const sorted = [...items].sort((a, b) => {
    const left = String(a.id);
    const right = String(b.id);
    return left < right ? -1 : left > right ? 1 : 0;
  });
  const weights = sorted.map(item => 1 / Math.pow(Math.max(1, Number(item.freq) || 1) + smoothing, alpha));
  const cumulative = [];
  let total = 0;
  for (const weight of weights) {
    total += weight;
    cumulative.push(total);
  }
  const rng = mulberry32(seed);
  const results = [];
  for (let i = 0; i < count; i += 1) {
    const target = rng() * total;
    let lo = 0;
    let hi = cumulative.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (cumulative[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    results.push(sorted[lo]);
  }
  return results;
}

if (typeof module !== "undefined") module.exports = {
  mulberry32, normalizePrio, normalizeMaxPrio, filterStudyRecords, sampleStudyItems
};
