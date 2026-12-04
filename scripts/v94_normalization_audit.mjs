import fs from "node:fs";
import zlib from "node:zlib";

const DATA_PATH = process.env.V94_DATA_PATH || "data/data.jsonl.gz";
const OUT_TSV = "resources/v94_normalization_candidates.tsv";
const OUT_JSON = "resources/v94_normalization_summary.json";
const OUT_RULES_TSV = "resources/v94_normalization_rule_inventory.tsv";

const V94_SOURCE = "V94 Diccionario Global SNP";
const OLDER_SOURCES = new Set([
  "153? Trilingüe",
  "1547 Olmos_G",
  "1547 Olmos_V ?",
  "1551-95 Documentos nahuas de la Ciudad de México",
  "1565 Sahagún Escolios",
  "1571 Molina 1",
  "1571 Molina 2",
  "1579 Durán",
  "1580 CF Index",
  "1580 Sahagún/Máynez",
  "1595 Rincón",
  "1598 Tezozomoc",
  "1611 Arenas",
  "1629 Alarcón",
  "1645 Carochi",
  "1692 Guerra",
  "17?? Bnf_362",
  "17?? Bnf_362bis",
  "1759 Paredes",
  "1765 Cortés y Zedeño",
  "1780 ? Bnf_361",
  "1780 Clavijero"
]);

const SKIP_INNER_PATTERNS = [
  /catinemi/i,
  /catinemiliz/i,
  /catinenca/i,
  /catinenque/i
];

const SPECIAL_FAMILY_RULES = [
  {
    name: "tlata-reduplication-family",
    match: token => /tlata/i.test(token) && !/tlata(?:machi|tamachi)/i.test(token),
    replacement: token => token.replace(/tlata/g, "tlatla").replace(/Tlata/g, "Tlatla"),
    authority: "negative first: keep tlatamachi*; positive: tlata>tlatla reduplication"
  },
  {
    name: "catin-family",
    match: token => /^(catin|catini|catin\?)$/i.test(token),
    replacement: token => token.replace(/^catini/i, "catlin").replace(/^catin/i, "catlin"),
    authority: "older catl* family: catli, catlie, catlehuatl"
  }
];

const BLOCKED_PROPOSALS = new Set([
  "izcalli",
  "yollo",
  "yollia",
  "yolloca",
  "yollatemolia"
]);

function readRows() {
  const text = zlib.gunzipSync(fs.readFileSync(DATA_PATH)).toString("utf8");
  return text.trim().split(/\n/).map(line => JSON.parse(line));
}

function key(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function splitEntryTokens(value) {
  return String(value || "")
    .split(/\s+/)
    .map(raw => {
      const match = raw.match(/^([¿¡"'([{<]*)(.*?)([?!.,;:)"'\]}>]*)$/u);
      if (!match) return { raw, prefix: "", core: raw, suffix: "" };
      return { raw, prefix: match[1], core: match[2], suffix: match[3] };
    })
    .filter(part => part.core);
}

function addAuthority(map, form, source) {
  const formKey = key(form);
  if (!formKey) return;
  let entry = map.get(formKey);
  if (!entry) {
    entry = { form: String(form).trim(), count: 0, sources: new Map() };
    map.set(formKey, entry);
  }
  entry.count += 1;
  entry.sources.set(source, (entry.sources.get(source) || 0) + 1);
}

function sourceList(entry, max = 5) {
  return [...entry.sources.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, max)
    .map(([source, count]) => `${source}:${count}`)
    .join(" | ");
}

function addCandidate(out, value, rule) {
  if (!value || value.length > 80) return;
  const normalized = value.normalize("NFC").toLowerCase();
  if (normalized) {
    const item = out.get(normalized);
    if (item && item.rules.size < 3) item.rules.add(rule);
    else out.set(normalized, { value: normalized, rules: new Set([rule]) });
  }
}

function rejectsDirection(current, proposed) {
  const currentKey = key(current);
  const proposedKey = key(proposed);
  if (BLOCKED_PROPOSALS.has(proposedKey)) return true;
  if (proposedKey.length >= currentKey.length) return false;
  const protectedEndings = ["liztli", "huatl", "catl", "yotl", "tli", "lli", "tl"];
  return protectedEndings.some(ending => currentKey.endsWith(ending) && !proposedKey.endsWith(ending));
}

function rowType(row) {
  const match = String(row?.Comentario || "").match(/Tipo:\s*([^<\n]+)/i);
  return key(match?.[1] || "");
}

function isVerbRow(row) {
  return rowType(row) === "verbo";
}

function isNounRow(row) {
  const type = rowType(row);
  return type === "nombre" || type === "n";
}

function hasOneToken(value) {
  return splitEntryTokens(value).length === 1;
}

function rejectsVerbNominalization(current, proposed, row) {
  if (isNounRow(row)) return false;
  if (!isVerbRow(row) || !hasOneToken(current)) return false;
  const currentKey = key(current);
  const proposedKey = key(proposed);
  const nominalEndings = ["liztli", "huatl", "catl", "yotl", "tli", "lli", "tl"];
  return nominalEndings.some(ending => proposedKey.endsWith(ending) && !currentKey.endsWith(ending));
}

function withEndingRules(out, base) {
  const endings = [
    [/lis$/i, "liztli", "-lis>-liztli"],
    [/yot$/i, "yotl", "-yot>-yotl"],
    [/kat$/i, "catl", "-kat>-catl"],
    [/uat$/i, "huatl", "-uat>-huatl"],
    [/it$/i, "itl", "-it>-itl"],
    [/al$/i, "alli", "-al>-alli"],
    [/il$/i, "illi", "-il>-illi"],
    [/ol$/i, "olli", "-ol>-olli"],
    [/([^l])l$/i, "$1lli", "-l>-lli"],
    [/([^t])t$/i, "$1tl", "-t>-tl"],
    [/mej$/i, "me", "-mej>-me"],
    [/kej$/i, "que", "-kej>-que"],
    [/anij$/i, "ani", "-anij>-ani"],
    [/nij$/i, "ni", "-nij>-ni"],
    [/uiliya$/i, "huilia", "-uiliya>-huilia"],
    [/uiya$/i, "huia", "-uiya>-huia"],
    [/tiya$/i, "tia", "-tiya>-tia"],
    [/iya$/i, "ia", "-iya>-ia"],
    [/oua$/i, "oa", "-oua>-oa"],
    [/uj$/i, "uh", "-uj>-uh"],
    [/as$/i, "az", "-as>-az"],
    [/is$/i, "iz", "-is>-iz"],
    [/skej$/i, "zque", "-skej>-zque"],
    [/ski$/i, "zqui", "-ski>-zqui"]
  ];

  for (const [pattern, replacement, rule] of endings) {
    if (pattern.test(base)) addCandidate(out, base.replace(pattern, replacement), rule);
  }
}

function generateCandidates(token) {
  const out = new Map();
  const base = key(token);
  if (!base || base.length < 3 || /[0-9]/.test(base)) return out;

  const firstPasses = new Map();
  const addFirst = (value, rule) => {
    if (key(value) !== base) addCandidate(firstPasses, value, rule);
  };

  addFirst(base.replace(/ts/g, "tz"), "ts>tz");
  addFirst(base.replace(/k([ei])/g, "qu$1").replace(/k/g, "c"), "k>c/qu");
  addFirst(base.replace(/s([ei])/g, "c$1"), "s>c before e/i");
  addFirst(base.replace(/s/g, "z"), "s>z");
  addFirst(base.replace(/^u([aeiou])/g, "hu$1"), "initial u>hu");
  addFirst(base.replace(/([aeiou])u([aeiou])/g, "$1hu$2"), "V-u-V>V-hu-V");
  addFirst(base.replace(/j/g, ""), "j>zero");
  addFirst(base.replace(/j/g, "h"), "j>h");
  addFirst(base.replace(/ej/g, "e"), "ej>e");
  addFirst(base.replace(/ij/g, "i"), "ij>i");
  addFirst(base.replace(/oua/g, "oa"), "oua>oa");
  addFirst(base.replace(/chiua/g, "chihua"), "chiua>chihua");

  for (let i = 0; i < base.length - 1; i += 1) {
    if (base[i] === "t" && /[aeiou]/.test(base[i + 1])) {
      addFirst(`${base.slice(0, i + 1)}l${base.slice(i + 1)}`, "insert l after t");
    }
  }

  const seeds = [...firstPasses.values()];
  for (const item of seeds) {
    addCandidate(out, item.value, [...item.rules].join("+"));
    if (/ltl/.test(item.value)) {
      addCandidate(out, item.value.replace(/ltl/g, "ll"), `${[...item.rules].join("+")}+ltl>ll`);
    }
    withEndingRules(out, item.value);
  }
  withEndingRules(out, base);
  for (const item of [...out.values()].slice()) {
    if (/ltl/.test(item.value)) {
      addCandidate(out, item.value.replace(/ltl/g, "ll"), `${[...item.rules].join("+")}+ltl>ll`);
    }
  }

  return out;
}

function bestAuthorityHit(candidates, authorityMap, current, row = null) {
  const currentKey = key(current);
  const hits = [];
  for (const item of candidates.values()) {
    const hit = authorityMap.get(key(item.value));
    if (!hit || key(hit.form) === currentKey) continue;
    if (rejectsDirection(current, hit.form)) continue;
    if (rejectsVerbNominalization(current, hit.form, row)) continue;
    hits.push({ candidate: item.value, rules: [...item.rules].join(","), hit });
  }
  hits.sort((a, b) => b.hit.sources.size - a.hit.sources.size || b.hit.count - a.hit.count || a.hit.form.length - b.hit.form.length);
  return hits[0] || null;
}

function protectedToken(token) {
  if (SKIP_INNER_PATTERNS.some(pattern => pattern.test(token))) return true;
  return false;
}

function applyTokenChange(raw, replacement) {
  const part = splitEntryTokens(raw)[0];
  if (!part) return replacement;
  return `${part.prefix}${replacement}${part.suffix}`;
}

function cleanRuleName(rule) {
  return String(rule || "")
    .replace(/\b(current|original):/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function ruleRoutes(changeText) {
  const text = String(changeText || "");
  const parenthetical = [...text.matchAll(/\(([^()]*)\)/g)].map(match => match[1]);
  const source = parenthetical.length ? parenthetical.join(",") : text;
  return source
    .split(",")
    .map(cleanRuleName)
    .filter(Boolean);
}

function ruleComponents(route) {
  return cleanRuleName(route)
    .split("+")
    .map(cleanRuleName)
    .filter(Boolean);
}

const rows = readRows();
const olderRows = rows.filter(row => OLDER_SOURCES.has(row.Fuente));
const v94Rows = rows.filter(row => row.Fuente === V94_SOURCE);

const olderForms = new Map();
const olderTokens = new Map();
for (const row of olderRows) {
  addAuthority(olderForms, row["Texto estandarizado"], row.Fuente);
  for (const token of splitEntryTokens(row["Texto estandarizado"])) {
    addAuthority(olderTokens, token.core, row.Fuente);
  }
}

const results = [];
const summary = {
  totalRows: v94Rows.length,
  excludedCurrentExactOlderEntry: 0,
  excludedAllTokensOlder: 0,
  wholeEntryCandidates: 0,
  tokenCandidates: 0,
  familyCandidates: 0,
  noCandidate: 0
};

for (const row of v94Rows) {
  const original = row["Escritura original"] || "";
  const current = row["Texto estandarizado"] || "";
  const currentKey = key(current);

  if (olderForms.has(currentKey)) {
    summary.excludedCurrentExactOlderEntry += 1;
    continue;
  }

  const currentTokens = splitEntryTokens(current);
  const lexicalTokens = currentTokens.filter(token => token.core.length >= 3 && !protectedToken(token.core));
  if (lexicalTokens.length && lexicalTokens.every(token => olderTokens.has(key(token.core)))) {
    summary.excludedAllTokensOlder += 1;
    continue;
  }

  const wholeCandidates = generateCandidates(original);
  for (const item of generateCandidates(current).values()) {
    addCandidate(wholeCandidates, item.value, `current:${[...item.rules].join("+")}`);
  }
  const wholeHit = bestAuthorityHit(wholeCandidates, olderForms, current, row);
  if (wholeHit) {
    summary.wholeEntryCandidates += 1;
    results.push({
      priority: "A",
      matchKind: "whole-entry older exact",
      recordId: row.record_id,
      original,
      current,
      proposed: wholeHit.hit.form,
      changes: wholeHit.rules,
      authority: sourceList(wholeHit.hit),
      translation: row.Traducción || ""
    });
    continue;
  }

  const proposedTokens = [];
  const changes = [];
  const authorities = [];
  for (const token of currentTokens) {
    let replacement = token.core;
    if (!protectedToken(token.core) && token.core.length >= 3 && !olderTokens.has(key(token.core))) {
      const special = SPECIAL_FAMILY_RULES.find(rule => rule.match(token.core));
      if (special) {
        replacement = special.replacement(token.core);
        changes.push(`${token.core}>${replacement} (${special.name})`);
        authorities.push(special.authority);
      } else {
        const candidates = generateCandidates(token.core);
        const originalToken = splitEntryTokens(original).find(part => key(part.core) === key(token.core));
        if (originalToken) {
          for (const item of generateCandidates(originalToken.core).values()) {
            addCandidate(candidates, item.value, `original:${[...item.rules].join("+")}`);
          }
        }
        const hit = bestAuthorityHit(candidates, olderTokens, token.core, currentTokens.length === 1 ? row : null);
        if (hit) {
          replacement = hit.hit.form;
          changes.push(`${token.core}>${replacement} (${hit.rules})`);
          authorities.push(`${replacement}: ${sourceList(hit.hit)}`);
        }
      }
    }
    proposedTokens.push(applyTokenChange(token.raw, replacement));
  }

  if (changes.length) {
    const hasFamily = changes.some(change => change.includes("catin-family"));
    if (hasFamily) summary.familyCandidates += 1;
    else summary.tokenCandidates += 1;
    results.push({
      priority: hasFamily ? "B" : "C",
      matchKind: hasFamily ? "token family older-backed" : "token older exact",
      recordId: row.record_id,
      original,
      current,
      proposed: proposedTokens.join(" "),
      changes: changes.join("; "),
      authority: [...new Set(authorities)].join(" | "),
      translation: row.Traducción || ""
    });
  } else {
    summary.noCandidate += 1;
  }
}

results.sort((a, b) => a.priority.localeCompare(b.priority) || a.recordId.localeCompare(b.recordId));

fs.mkdirSync("resources", { recursive: true });
const header = ["priority", "match_kind", "record_id", "original", "current_edition", "proposed_edition", "changes", "authority", "translation"];
const lines = [header.join("\t")];
for (const result of results) {
  lines.push([
    result.priority,
    result.matchKind,
    result.recordId,
    result.original,
    result.current,
    result.proposed,
    result.changes,
    result.authority,
    result.translation
  ].map(value => String(value).replace(/\t/g, " ").replace(/\r?\n/g, " ")).join("\t"));
}

fs.writeFileSync(OUT_TSV, `${lines.join("\n")}\n`);

const ruleInventory = new Map();
function addRuleEvidence(rule, type, result) {
  const name = cleanRuleName(rule);
  if (!name) return;
  const keyName = `${type}:${name}`;
  let entry = ruleInventory.get(keyName);
  if (!entry) {
    entry = {
      type,
      rule: name,
      count: 0,
      recordId: result.recordId,
      current: result.current,
      proposed: result.proposed,
      authority: result.authority
    };
    ruleInventory.set(keyName, entry);
  }
  entry.count += 1;
}

for (const result of results) {
  for (const change of String(result.changes || "").split(";")) {
    for (const route of ruleRoutes(change)) {
      addRuleEvidence(route, "route", result);
      for (const component of ruleComponents(route)) {
        addRuleEvidence(component, "component", result);
      }
    }
  }
}

const ruleLines = [["type", "rule", "accepted_count", "example_record_id", "example_current", "example_proposed", "example_authority"].join("\t")];
for (const entry of [...ruleInventory.values()].sort((a, b) => a.type.localeCompare(b.type) || b.count - a.count || a.rule.localeCompare(b.rule))) {
  ruleLines.push([
    entry.type,
    entry.rule,
    entry.count,
    entry.recordId,
    entry.current,
    entry.proposed,
    entry.authority
  ].map(value => String(value).replace(/\t/g, " ").replace(/\r?\n/g, " ")).join("\t"));
}

fs.writeFileSync(OUT_RULES_TSV, `${ruleLines.join("\n")}\n`);
const ruleStats = {
  ruleTypes: ruleInventory.size,
  routeRuleTypes: [...ruleInventory.values()].filter(entry => entry.type === "route").length,
  componentRuleTypes: [...ruleInventory.values()].filter(entry => entry.type === "component").length,
  singletonRuleTypes: [...ruleInventory.values()].filter(entry => entry.count === 1).length
};
fs.writeFileSync(OUT_JSON, `${JSON.stringify({ ...summary, candidates: results.length, ...ruleStats }, null, 2)}\n`);

console.log(JSON.stringify({ ...summary, candidates: results.length, ...ruleStats, outTsv: OUT_TSV, outRulesTsv: OUT_RULES_TSV, outJson: OUT_JSON }, null, 2));
