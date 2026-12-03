import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../real-filter.js", import.meta.url), "utf8");

function stage({ activeId = null, conditions = [], adding = false, editing = -1 }, value) {
  const context = vm.createContext({ document: { addEventListener() {} } });
  vm.runInContext(source, context);
  const result = vm.runInContext(`
    realActiveId = ${JSON.stringify(activeId)};
    realDraft = { field: "Editado", scope: "word", innerLogic: "AND", conditions: ${JSON.stringify(conditions)} };
    realAddingCondition = ${adding};
    realEditingCondition = ${editing};
    realStageCondition({ mode: "exact", negate: false, value: ${JSON.stringify(value)} });
    JSON.stringify({ activeId: realActiveId, conditions: realDraft.conditions.map(condition => condition.value) });
  `, context);
  return JSON.parse(result);
}

test("each ordinary Buscar stages a fresh single-condition search", () => {
  const first = stage({}, "nahuatl");
  assert.deepEqual(first, { activeId: null, conditions: ["nahuatl"] });

  const next = stage({ activeId: "group_1", conditions: [{ value: "nahuatl" }] }, "tlacatl");
  assert.deepEqual(next, { activeId: null, conditions: ["tlacatl"] });
});

test("Añadir condición appends inside the selected search", () => {
  const result = stage({
    activeId: "group_1",
    conditions: [{ value: "nahuatl" }],
    adding: true,
  }, "tlacatl");
  assert.deepEqual(result, { activeId: "group_1", conditions: ["nahuatl", "tlacatl"] });
});

test("editing a completed condition replaces it without changing its search", () => {
  const result = stage({
    activeId: "group_1",
    conditions: [{ value: "nahuatl" }, { value: "tlacatl" }],
    editing: 0,
  }, "nahuatl-tlahtolli");
  assert.deepEqual(result, { activeId: "group_1", conditions: ["nahuatl-tlahtolli", "tlacatl"] });
});

test("a completed search closes its condition chips", () => {
  const elements = { realOuter: { value: "AND" } };
  const context = vm.createContext({
    document: { addEventListener() {}, getElementById: id => elements[id] },
    activeFilters: [],
    groupOrder: [],
    groupCounter: 0,
    filterIdCounter: 0,
    applyFilters() {},
    refreshSessionLabel() {},
  });
  vm.runInContext(source, context);
  const result = vm.runInContext(`
    realResetInput = () => {};
    renderRealSearchLabels = () => {};
    realDraft = { field: "Editado", scope: "word", innerLogic: "AND", conditions: [{ value: "nahuatl" }] };
    realExpanded = true;
    realApplyDraft();
    JSON.stringify({ expanded: realExpanded, conditionCount: activeFilters[0].conditions.length });
  `, context);
  assert.deepEqual(JSON.parse(result), { expanded: false, conditionCount: 1 });
});
