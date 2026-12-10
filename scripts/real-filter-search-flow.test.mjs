import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../real-filter.js", import.meta.url), "utf8");

function stage({ activeId = null, conditions = [], adding = false, editing = -1 }, value) {
  const context = vm.createContext({ document: { addEventListener() {}, getElementById() { return null; } } });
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

test("Fuente exposes its supported match modes in word and phrase searches", () => {
  const context = vm.createContext({ document: { addEventListener() {}, getElementById() { return null; } } });
  vm.runInContext(source, context);
  const result = vm.runInContext(`JSON.stringify({
    word: realConditionModes("Fuente", "word"),
    phrase: realConditionModes("Fuente", "phrase"),
    whole: realConditionModes("Fuente", "whole")
  })`, context);
  assert.deepEqual(JSON.parse(result), {
    word: ["exact", "starts", "any", "ends"],
    phrase: ["exact", "any"],
    whole: ["exact", "starts", "any", "ends"]
  });
});

test("restored simple searches become visible condition groups", () => {
  const context = vm.createContext({ document: { addEventListener() {}, getElementById() { return null; } } });
  vm.runInContext(source, context);
  const result = vm.runInContext(`JSON.stringify(realCreateRestoredGroup({
    grouped: false,
    field: "Editado",
    scope: "whole",
    logic: "AND",
    inputs: [{ mode: "exact", negate: false, value: "nahuatl", scope: "whole" }]
  }, 7, "group_1"))`, context);
  assert.deepEqual(JSON.parse(result), {
    id: 7,
    owner: "group_1",
    type: "conditionGroup",
    field: "Editado",
    scope: "whole",
    logic: "AND",
    innerLogic: "AND",
    conditions: [{ mode: "exact", negate: false, value: "nahuatl" }]
  });
});

test("a completed search keeps its selected conditions in the current group", () => {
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
    realApplyDraft();
    JSON.stringify({ activeId: realActiveId, newSearchRequested: realNewSearchRequested, conditionCount: activeFilters[0].conditions.length });
  `, context);
  assert.deepEqual(JSON.parse(result), { activeId: "group_1", newSearchRequested: false, conditionCount: 1 });
});

test("removing a condition updates applied results without saving other draft edits", () => {
  const context = vm.createContext({
    document: { addEventListener() {}, getElementById() { return null; } },
    activeFilters: [{ id: 1, owner: "group_1", type: "conditionGroup", field: "Editado", scope: "word", logic: "AND", innerLogic: "AND", conditions: [{ mode: "exact", negate: false, value: "nahuatl" }, { mode: "exact", negate: false, value: "nemi" }] }],
    groupOrder: [{ id: "group_1", logic: "AND", scopeChoice: "word" }],
    appliedValues: [],
    applyFilters() { context.appliedValues = context.activeFilters[0]?.conditions.map(condition => condition.value) || []; },
    refreshSessionLabel() {},
  });
  vm.runInContext(source, context);
  const result = vm.runInContext(`
    realSyncEditor = () => {};
    renderRealSearchLabels = () => {};
    realActiveId = "group_1";
    realDraft = { field: "Original", scope: "word", innerLogic: "AND", conditions: [{ mode: "exact", negate: false, value: "nahuatl" }, { mode: "exact", negate: false, value: "nemi" }] };
    realRemoveCondition("group_1", 1);
    JSON.stringify({ appliedField: activeFilters[0].field, appliedValues, draftField: realDraft.field, draftValues: realDraft.conditions.map(condition => condition.value) });
  `, context);
  assert.deepEqual(JSON.parse(result), { appliedField: "Editado", appliedValues: ["nahuatl"], draftField: "Original", draftValues: ["nahuatl"] });
});

test("inner Y/O updates applied results immediately while preserving other draft edits", () => {
  const context = vm.createContext({
    document: { addEventListener() {}, getElementById() { return null; } },
    activeFilters: [{ id: 1, owner: "group_1", type: "conditionGroup", field: "Editado", scope: "word", logic: "AND", innerLogic: "AND", conditions: [{ mode: "exact", negate: false, value: "nahuatl" }, { mode: "exact", negate: false, value: "nemi" }] }],
    groupOrder: [{ id: "group_1", logic: "AND", scopeChoice: "word" }],
    appliedLogic: null,
    applyFilters() { context.appliedLogic = context.activeFilters[0].innerLogic; },
    refreshSessionLabel() {},
  });
  vm.runInContext(source, context);
  const result = vm.runInContext(`
    renderRealSearchLabels = () => {};
    realActiveId = "group_1";
    realDraft = { field: "Original", scope: "word", innerLogic: "AND", conditions: realCopy(activeFilters[0].conditions) };
    realSetInnerLogic("OR");
    JSON.stringify({ appliedField: activeFilters[0].field, appliedLogic, draftField: realDraft.field, draftLogic: realDraft.innerLogic });
  `, context);
  assert.deepEqual(JSON.parse(result), { appliedField: "Editado", appliedLogic: "OR", draftField: "Original", draftLogic: "OR" });
});

test("removing a condition keeps a source draft populated when it had fewer conditions", () => {
  const context = vm.createContext({
    document: { addEventListener() {}, getElementById() { return null; } },
    activeFilters: [{ id: 1, owner: "group_1", type: "conditionGroup", field: "Traducción", scope: "word", logic: "AND", innerLogic: "AND", conditions: [{ mode: "exact", negate: false, value: "uno" }, { mode: "exact", negate: false, value: "dos" }, { mode: "exact", negate: false, value: "tres" }] }],
    groupOrder: [{ id: "group_1", logic: "AND", scopeChoice: "word" }],
    applyFilters() {},
    refreshSessionLabel() {},
  });
  vm.runInContext(source, context);
  const result = vm.runInContext(`
    renderRealSearchLabels = () => {};
    realActiveId = "group_1";
    realDraft = { field: "Fuente", scope: "word", innerLogic: "AND", conditions: [{ mode: "exact", negate: false, value: "uno" }] };
    realRemoveCondition("group_1", 0);
    JSON.stringify({ saved: activeFilters[0].conditions.map(condition => condition.value), draft: realDraft.conditions.map(condition => condition.value) });
  `, context);
  assert.deepEqual(JSON.parse(result), { saved: ["dos", "tres"], draft: ["dos"] });
});
