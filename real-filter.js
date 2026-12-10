// One visible editor for grouped searches. Matching remains in filters.js and the search API.
const REAL_MODE_ORDER = ["exact", "starts", "any", "ends"];
const REAL_AND = () => Object.fromEntries(REAL_MODE_ORDER.map(mode => [mode, "AND"]));
const realEmptyDraft = (field = "Editado", scope = "word") => ({
  field, scope, innerLogic: "AND", groupLogic: "AND", modeLogic: REAL_AND(), conditions: []
});
let realDraft = realEmptyDraft();
let realActiveId = null;
let realExpandedId = null;
let realEditingSearch = false;
let realEditingCondition = -1;
let realAddingCondition = false;
let realNewSearchRequested = false;

const realGroups = () => activeFilters.filter(filter => filter.type === "conditionGroup");
const realEl = id => document.getElementById(id);
const realCopy = value => JSON.parse(JSON.stringify(value));
function realSearchDraftChanged() {
  const saved = realGroups().find(group => group.owner === realActiveId);
  if (!saved) return false;
  const oldLogic = saved.innerLogic || "AND";
  const savedGroupLogic = saved.groupLogic || oldLogic;
  const savedModeLogic = saved.modeLogic || Object.fromEntries(REAL_MODE_ORDER.map(mode => [mode, oldLogic]));
  return Boolean(saved && (
    saved.field !== realDraft.field ||
    saved.scope !== realDraft.scope ||
    (saved.innerLogic || "AND") !== realDraft.innerLogic ||
    savedGroupLogic !== realDraft.groupLogic ||
    JSON.stringify(savedModeLogic) !== JSON.stringify(realDraft.modeLogic) ||
    JSON.stringify(saved.conditions || []) !== JSON.stringify(realDraft.conditions || [])
  ));
}

function realNormalizeLogicSettings(group) {
  const legacy = group.innerLogic === "OR" ? "OR" : "AND";
  return {
    groupLogic: group.groupLogic === "OR" ? "OR" : group.groupLogic === "AND" ? "AND" : legacy,
    modeLogic: Object.fromEntries(REAL_MODE_ORDER.map(mode => [
      mode,
      group.modeLogic?.[mode] === "OR" ? "OR" : group.modeLogic?.[mode] === "AND" ? "AND" : legacy,
    ])),
  };
}
const realNewConditionButton = realEl("realNewCondition");
const realNewConditionHome = realNewConditionButton?.parentElement || null;
const realWords = {
  es: { column: "Columna", scope: "Buscar como", match: "Condición", searches: "Búsquedas", conditions: "Condiciones", showConditions: "Mostrar condiciones", hideConditions: "Ocultar condiciones", fields: ["Editado", "Original", "Traducción", "Comentario", "Fuente"], scopes: ["Palabra", "Frase", "Casilla"], modes: ["Exacto", "Empieza por", "Contiene", "Termina en"], negativeModes: ["No es exacto", "No empieza por", "No contiene", "No termina en"], include: "Incluye", exclude: "Excluye", value: "Escribe aquí", search: "Buscar", addCondition: "Añadir condición", saveChanges: "Guardar cambios", cancel: "Cancelar", removeSearch: "Quitar búsqueda", editSearch: "Editar búsqueda", and: "Y", or: "O", edit: "Editar condición", remove: "Quitar condición", conditionGroup: "Condiciones de esta búsqueda", searchGroup: "Búsquedas aplicadas", innerGroup: "Combinar condiciones", outerGroup: "Combinar búsquedas", modeGroupLogic: "Combinar tipos de condición", modeLogic: "Combinar condiciones", oneWord: "Escribe una palabra o elige Frase.", severalWords: "Escribe dos o más palabras para Frase.", sourceNewSearch: "Para buscar en Fuente, crea una búsqueda nueva." },
  en: { column: "Column", scope: "Search as", match: "Condition", searches: "Searches", conditions: "Conditions", showConditions: "Show conditions", hideConditions: "Hide conditions", fields: ["Revised", "Original", "Translation", "Comment", "Source"], scopes: ["Word", "Phrase", "Cell"], modes: ["Exact", "Starts with", "Contains", "Ends with"], negativeModes: ["Not exact", "Does not start with", "Does not contain", "Does not end with"], include: "Include", exclude: "Exclude", value: "Type here", search: "Search", addCondition: "Add condition", saveChanges: "Save changes", cancel: "Cancel", removeSearch: "Remove search", editSearch: "Edit search", and: "AND", or: "OR", edit: "Edit condition", remove: "Remove condition", conditionGroup: "Conditions in this search", searchGroup: "Applied searches", innerGroup: "Combine conditions", outerGroup: "Combine searches", modeGroupLogic: "Combine condition types", modeLogic: "Combine conditions", oneWord: "Enter one word or choose Phrase.", severalWords: "Enter two or more words for Phrase.", sourceNewSearch: "To search Source, start a new search." }
};
const realLanguage = () => realWords[document.documentElement.lang] || realWords.es;
const realFieldName = field => realLanguage().fields[["Editado", "Original", "Traducción", "Comentario", "Fuente"].indexOf(field)] || field;
const realScopeName = scope => realLanguage().scopes[["word", "phrase", "whole"].indexOf(scope)] || realLanguage().scopes[2];
const realModeName = mode => realLanguage().modes[["exact", "starts", "any", "ends"].indexOf(mode)] || realLanguage().modes[2];
const realConditionModes = (field, scope) => {
  if (!["Editado", "Original", "Traducción", "Comentario", "Fuente"].includes(field)) return [];
  if (scope === "phrase") return ["exact", "any"];
  if (scope === "word" || scope === "whole") return ["exact", "starts", "any", "ends"];
  return [];
};

function realResetForParsedState() {
  realActiveId = null;
  realExpandedId = null;
  realDraft = realEmptyDraft();
  realEditingSearch = false;
  realEditingCondition = -1;
  realAddingCondition = false;
  realNewSearchRequested = false;
}

function realCreateRestoredGroup(parsedGroup, id, owner) {
  if (!parsedGroup || !Array.isArray(parsedGroup.inputs) || !parsedGroup.inputs.length) return null;
  const scopes = [...new Set(parsedGroup.inputs.map(input => input.scope || parsedGroup.scope))];
  if (scopes.length !== 1 && !parsedGroup.grouped) return null;
  const logic = parsedGroup.logic === "OR" ? "OR" : "AND";
  const legacyInner = parsedGroup.innerLogic === "OR" ? "OR" : parsedGroup.innerLogic === "AND"
    ? "AND"
    : parsedGroup.grouped ? "AND" : logic;
  const modeLogic = parsedGroup.modeLogic || Object.fromEntries(REAL_MODE_ORDER.map(mode => [mode, legacyInner]));
  return {
    id,
    owner,
    type: "conditionGroup",
    field: parsedGroup.field,
    scope: parsedGroup.grouped ? parsedGroup.scope : scopes[0],
    logic,
    innerLogic: parsedGroup.grouped
      ? legacyInner
      : (parsedGroup.inputs.length > 1 ? logic : "AND"),
    groupLogic: parsedGroup.groupLogic || legacyInner,
    modeLogic,
    conditions: parsedGroup.inputs.map(({ mode, negate, value }) => ({ mode, negate: !!negate, value }))
  };
}

function realTranslateUI() {
  const words = realLanguage();
  document.querySelectorAll("[data-real-text]").forEach(el => { el.textContent = words[el.dataset.realText]; });
  document.querySelectorAll("[data-real-field]").forEach(button => { button.textContent = realFieldName(button.dataset.realField); });
  document.querySelectorAll("[data-real-scope]").forEach(button => { button.textContent = realScopeName(button.dataset.realScope); });
  ["exact", "starts", "any", "ends"].forEach((mode, index) => { realEl("realMode").querySelector(`[value="${mode}"]`).textContent = words.modes[index]; });
  realEl("realNegate").options[0].textContent = words.include;
  realEl("realNegate").options[1].textContent = words.exclude;
  realEl("realValue").placeholder = words.value;
  realEl("realValue").setAttribute("aria-label", words.value);
  realEl("realNewCondition").textContent = "+";
  realEl("realNewCondition").setAttribute("aria-label", document.documentElement.lang === "en" ? "Add condition" : "Añadir condición");
  realEl("realNewCondition").title = document.documentElement.lang === "en" ? "Add condition" : "Añadir condición";
  realEl("realFieldChoices").setAttribute("aria-label", words.column);
  realEl("realScopeChoices").setAttribute("aria-label", words.scope);
  realEl("realSearchLabels").setAttribute("aria-label", words.searchGroup);
  renderRealSearchLabels();
}

function realLogicControl(level, value) {
  const control = document.createElement("span");
  control.className = `real-logic-control real-logic-${level}`;
  control.setAttribute("role", "group");
  control.setAttribute("aria-label", level === "inner" ? realLanguage().innerGroup : realLanguage().outerGroup);
  for (const [logic, label] of [["AND", realLanguage().and], ["OR", realLanguage().or]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.className = logic === value ? "active" : "";
    button.setAttribute("aria-pressed", String(logic === value));
    button.setAttribute("aria-label", `${level === "inner" ? realLanguage().innerGroup : realLanguage().outerGroup}: ${label}`);
    button.onclick = () => {
      const select = realEl(level === "inner" ? "realInner" : "realOuter");
      select.value = logic;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    };
    control.append(button);
  }
  return control;
}

function realModeLogicControl(mode, value, { betweenModes = false } = {}) {
  const control = document.createElement("span");
  control.className = `real-logic-control real-logic-mode${betweenModes ? " real-logic-between-modes" : ""}`;
  control.setAttribute("role", "group");
  const label = betweenModes ? realLanguage().modeGroupLogic : `${realLanguage().modeLogic}: ${realModeName(mode)}`;
  control.setAttribute("aria-label", label);
  for (const [logic, text] of [["AND", realLanguage().and], ["OR", realLanguage().or]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.className = logic === value ? "active" : "";
    button.setAttribute("aria-pressed", String(logic === value));
    button.setAttribute("aria-label", `${label}: ${text}`);
    button.onclick = () => {
      if (betweenModes) realDraft.groupLogic = logic;
      else realDraft.modeLogic[mode] = logic;
      if (realActiveId) realEditingSearch = true;
      realSyncEditor();
      renderRealSearchLabels();
    };
    control.append(button);
  }
  return control;
}

function realResetInput() {
  realEditingCondition = -1;
  realAddingCondition = false;
  realEl("realMode").value = "exact";
  realEl("realNegate").value = "include";
  realEl("realValue").value = "";
  realEl("realValue").setCustomValidity("");
  realSetEditorMessage("");
}

function realSetEditorMessage(message = "") {
  const status = realEl("realEditorMessage");
  if (!status) return;
  status.textContent = message;
  status.hidden = !message;
}

function realEditIconButton(label, className = "real-chip-edit") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.setAttribute("aria-label", label);
  button.title = label;
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-edit"></use></svg>';
  return button;
}

function realUpdateActiveSearchSettings(field, scope) {
  const group = realGroups().find(item => item.owner === realActiveId);
  if (!group) return false;
  const modes = realConditionModes(field, scope);
  const invalidMode = group.conditions.some(condition => !modes.includes(condition.mode));
  const invalidWordCount = group.conditions.some(condition =>
    (scope === "word" && /\s/.test(condition.value)) ||
    (scope === "phrase" && !/\s/.test(condition.value))
  );
  if (invalidMode || invalidWordCount) {
    realEl("realField").value = realDraft.field;
    realEl("realScope").value = realDraft.scope;
    const message = document.documentElement.lang === "en"
      ? invalidMode
        ? "Phrase supports Exact or Contains conditions."
        : scope === "phrase"
          ? "Phrase needs a condition with two or more words."
          : "A multiword condition needs Phrase or Cell."
      : invalidMode
        ? "Frase permite condiciones Exacto o Contiene."
        : scope === "phrase"
          ? "Frase necesita una condición de dos o más palabras."
          : "Una condición de varias palabras necesita Frase o Casilla.";
    const legacyScope = realDraft.scope === "whole" ? "whole" : "wordPhrase";
    document.querySelector(`.filter-card .scope-btn[data-scope="${legacyScope}"]`)?.click();
    realSetEditorMessage(message);
    realSyncEditor();
    return false;
  }
  const index = activeFilters.findIndex(item => item.owner === group.owner && item.type === "conditionGroup");
  if (index < 0) return false;
  activeFilters[index] = { ...group, field, scope };
  realDraft = { ...realDraft, field, scope };
  const order = groupOrder.find(item => item.id === group.owner);
  if (order) order.scopeChoice = scope;
  realSetEditorMessage("");
  realSyncEditor();
  applyFilters();
  refreshSessionLabel();
  renderRealSearchLabels();
  return true;
}

function realSyncEditor() {
  if (!realEl("realFilterEditor")) return;
  const allowedModes = realConditionModes(realDraft.field, realDraft.scope);
  realEl("realField").value = realDraft.field;
  realEl("realScope").value = realDraft.scope;
  realEl("realScope").disabled = false;
  document.querySelectorAll("[data-real-field]").forEach(button => {
    const active = button.dataset.realField === realDraft.field;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
    button.disabled = false;
    if (button.dataset.realField === "Fuente") button.title = button.disabled || realActiveId ? realLanguage().sourceNewSearch : "";
  });
  document.querySelectorAll("[data-real-scope]").forEach(button => {
    const active = button.dataset.realScope === realDraft.scope;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
    button.disabled = false;
  });
  realEl("realInner").value = realDraft.innerLogic;
  realEl("realInner").disabled = realDraft.conditions.length < 2;
  realEl("realOuter").disabled = realGroups().length < 2;
  const hasValue = Boolean(realEl("realValue").value.trim());
  const workingCondition = realAddingCondition || realEditingCondition >= 0;
  const changedSearch = realEditingSearch && realSearchDraftChanged();
  const action = realEl("realApply");
  action.textContent = realEditingCondition >= 0 || (changedSearch && !hasValue)
    ? realLanguage().saveChanges
    : realAddingCondition ? realLanguage().addCondition : realLanguage().search;
  action.title = action.textContent;
  action.disabled = !allowedModes.length || (!hasValue && (workingCondition || !realActiveId));
  let cancel = realEl("realCancel");
  const hasWorkInProgress = realNewSearchRequested || realAddingCondition || realEditingCondition >= 0 || changedSearch;
  if (!cancel && hasWorkInProgress) {
    cancel = document.createElement("button");
    cancel.id = "realCancel";
    cancel.type = "button";
    cancel.className = "real-cancel";
    action.after(cancel);
  }
  if (cancel) {
    cancel.textContent = realLanguage().cancel;
    cancel.title = realLanguage().cancel;
    cancel.hidden = !hasWorkInProgress;
    cancel.onclick = realCancelDraft;
  }
  if (realNewConditionButton) realNewConditionButton.disabled = !realActiveId || realAddingCondition || realEditingCondition >= 0;
  [...realEl("realMode").options].forEach(option => {
    option.disabled = !allowedModes.includes(option.value);
  });
  if (realEl("realMode").selectedOptions[0]?.disabled) realEl("realMode").value = "exact";
  const needsLayer = realDraft.field === "Traducción" || realDraft.field === "Comentario" || realGroups().some(group => group.field === "Traducción" || group.field === "Comentario");
  document.querySelectorAll(".search-layer-toggle button").forEach(button => { button.disabled = !needsLayer; });
  document.querySelector(".filter-card")?.classList.toggle("real-fuente", realDraft.field === "Fuente");
}

function realLoadGroup(group, { edit = false } = {}) {
  realActiveId = group.owner;
  realExpandedId = group.owner;
  realNewSearchRequested = false;
  realEditingSearch = false;
  realDraft = {
    ...realEmptyDraft(group.field, group.scope), ...realNormalizeLogicSettings(group),
    innerLogic: group.innerLogic || "AND", conditions: realCopy(group.conditions || [])
  };
  realResetInput();
  realEl("realOuter").value = group.logic || "AND";
  realSyncEditor();
  renderRealSearchLabels();
}

function realCancelDraft() {
  const savedGroup = realGroups().find(group => group.owner === realActiveId);
  realNewSearchRequested = false;
  realEditingSearch = false;
  realEditingCondition = -1;
  realAddingCondition = false;
  if (savedGroup) {
    realDraft = {
      ...realEmptyDraft(savedGroup.field, savedGroup.scope), ...realNormalizeLogicSettings(savedGroup),
      innerLogic: savedGroup.innerLogic || "AND", conditions: realCopy(savedGroup.conditions || [])
    };
    realEl("realOuter").value = savedGroup.logic || "AND";
    realExpandedId = savedGroup.owner;
  } else {
    realActiveId = null;
    realDraft = realEmptyDraft();
    realExpandedId = null;
  }
  realResetInput();
  realSyncEditor();
  renderRealSearchLabels();
}

function realBeginNewSearch({ field = realDraft.field, scope = realDraft.scope, value = "" } = {}) {
  realActiveId = null;
  realExpandedId = null;
  realNewSearchRequested = true;
  realEditingSearch = false;
  realDraft = realEmptyDraft(field, scope);
  realEditingCondition = -1;
  realAddingCondition = false;
  realEl("realValue").value = value;
  realEl("realValue").setCustomValidity("");
  realSyncEditor();
  renderRealSearchLabels();
}

function realRemoveGroup(owner) {
  if (!owner) return;
  realNewSearchRequested = false;
  activeFilters = activeFilters.filter(filter => filter.owner !== owner);
  groupOrder = groupOrder.filter(item => item.id !== owner);
  realActiveId = null;
  realEditingSearch = false;
  realDraft = realEmptyDraft();
  realResetInput();
  applyFilters();
  renderRealSearchLabels();
}

function realRemoveCondition(owner, index) {
  const group = realGroups().find(item => item.owner === owner);
  if (!group || index < 0 || index >= group.conditions.length) return;
  if (group.conditions.length === 1) {
    realRemoveGroup(owner);
    return;
  }
  group.conditions.splice(index, 1);
  if (realActiveId === owner) {
    realDraft.conditions.splice(index, 1);
    if (!realDraft.conditions.length) {
      realDraft.conditions = realCopy(group.conditions.slice(0, realDraft.field === "Fuente" ? 1 : group.conditions.length));
    }
    if (realEditingCondition === index) realResetInput();
    else if (realEditingCondition > index) realEditingCondition--;
  }
  applyFilters();
  refreshSessionLabel();
  renderRealSearchLabels();
}

function realSetInnerLogic(logic) {
  realDraft.innerLogic = logic;
  const group = realGroups().find(item => item.owner === realActiveId);
  if (group) {
    group.innerLogic = logic;
    applyFilters();
    refreshSessionLabel();
  }
  renderRealSearchLabels();
}

function setupRealFilterTour() {
  const tour = realEl("filterTour");
  const opener = document.querySelector("[data-filter-help-toggle]");
  if (!tour || !opener) return;
  const filterCard = document.querySelector(".filter-card");
  const optionsToggle = document.querySelector("[data-filter-options-toggle]");
  let optionsWereOpen = false;
  let originalLayer = "both";
  let originalAccent = false;
  const setOptionsOpen = open => {
    filterCard?.classList.toggle("filter-options-open", open);
    optionsToggle?.setAttribute("aria-expanded", String(open));
  };
  const exactExample = () => realGroups().find(group => group.field === "Editado" && group.scope === "word" &&
    group.conditions.some(condition => condition.mode === "exact" && !condition.negate && condition.value === "nahuatl"));
  const hasSecondCondition = group => group?.conditions.some(condition => condition.mode === "any" && !condition.negate && condition.value === "tla");
  const ensureConditionExample = () => {
    let group = realGroups().find(candidate => exactExample() === candidate && hasSecondCondition(candidate));
    if (!group) {
      const base = exactExample();
      if (!base) return null;
      realLoadGroup(base);
      renderRealSearchLabels();
      if (!realEl("realNewCondition").hidden) realEl("realNewCondition").click();
      realEl("realMode").value = "any";
      realEl("realNegate").value = "include";
      realEl("realValue").value = "tla";
      realSyncEditor();
      realEl("realApply").click();
      group = realGroups().find(candidate => exactExample() === candidate && hasSecondCondition(candidate));
    }
    if (!group) return null;
    realLoadGroup(group);
    if (realEl("realInner").value !== "OR") {
      realEl("realInner").value = "OR";
      realEl("realInner").dispatchEvent(new Event("change", { bubbles: true }));
    }
    renderRealSearchLabels();
    return realGroups().find(candidate => candidate.owner === realActiveId) || group;
  };
  const ensureSecondSearch = () => {
    let group = realGroups().find(candidate => candidate.field === "Traducción" && candidate.scope === "word" &&
      candidate.conditions.some(condition => condition.mode === "any" && !condition.negate && condition.value === "delgado"));
    if (!group) {
      realBeginNewSearch({ field: "Traducción", scope: "word", value: "delgado" });
      realEl("realMode").value = "any";
      realEl("realNegate").value = "include";
      realSyncEditor();
      realEl("realApply").click();
      group = realGroups().find(candidate => candidate.field === "Traducción" && candidate.scope === "word" &&
        candidate.conditions.some(condition => condition.mode === "any" && !condition.negate && condition.value === "delgado"));
    } else realLoadGroup(group);
    if (realEl("realOuter").value !== "OR") {
      realEl("realOuter").value = "OR";
      realEl("realOuter").dispatchEvent(new Event("change", { bubbles: true }));
    }
    renderRealSearchLabels();
    return group;
  };
  const steps = [
    { target: "realFieldChoices", title: "Columna", body: "Elige dónde buscar: Editado, Original, Traducción, Comentario o Fuente.", enTitle: "Column", enBody: "Choose where to search: Revised, Original, Translation, Comment, or Source.", action: () => { realEl("realField").value = "Editado"; realEl("realField").dispatchEvent(new Event("change")); } },
    { target: "realScopeChoices", title: "Buscar como", body: "Palabra busca una palabra. Frase busca varias palabras en orden. Casilla busca en todo el contenido.", enTitle: "Search as", enBody: "Word finds one word. Phrase finds several words in order. Cell searches the full content.", action: () => { realEl("realScope").value = "word"; realEl("realScope").dispatchEvent(new Event("change")); } },
    { target: "searchLayerOptions", showOptions: true, title: "Buscar capa", body: "En Traducción y Comentario, elige Ambas capas, solo Revisada o solo Transcrita. Elegimos Comentario para probar Transcrita.", enTitle: "Search layer", enBody: "For Translation and Comment, choose Both layers, Revised only, or Transcribed only. We choose Comment to try Transcribed.", action: () => {
      realEl("realField").value = "Comentario";
      realEl("realField").dispatchEvent(new Event("change", { bubbles: true }));
      document.querySelector('[data-search-layer="source"]')?.click();
    } },
    { target: "diacriticOptions", showOptions: true, title: "Marcas diacríticas", body: "Libre ignora las marcas diacríticas, incluso la tilde de ñ; Exacto las distingue. Volvemos a Editado y probamos Exacto.", enTitle: "Diacritic marks", enBody: "Free ignores diacritic marks, including the tilde in ñ; Exact preserves them. We return to Revised and try Exact.", action: () => {
      if (searchLayerMode !== originalLayer) document.querySelector(`[data-search-layer="${originalLayer}"]`)?.click();
      realEl("realField").value = "Editado";
      realEl("realField").dispatchEvent(new Event("change", { bubbles: true }));
      document.querySelector('[data-accent="strict"]')?.click();
    } },
    { target: "realMode", title: "Cómo coincide", body: "Elige si el texto debe ser exacto, empezar, contener o terminar con lo que escribas.", enTitle: "Match type", enBody: "Choose whether the text must match exactly, start with, contain, or end with what you type.", action: () => { realEl("realMode").value = "exact"; } },
    { target: "realNegate", title: "Incluir o excluir", body: "Incluye muestra coincidencias. Excluye las quita de los resultados.", enTitle: "Include or exclude", enBody: "Include shows matches. Exclude removes them from the results.", action: () => { realEl("realNegate").value = "include"; } },
    { target: "realValue", title: "Texto", body: "Escribe nahuatl para buscar esa palabra exacta en Editado.", enTitle: "Text", enBody: "Type nahuatl to find that exact word in Revised.", action: () => { realEl("realValue").value = "nahuatl"; realSyncEditor(); } },
    { target: "realApply", title: "Buscar", body: "Guarda la condición como una búsqueda y muestra los resultados.", enTitle: "Search", enBody: "Save the condition as a search and show the results.", action: () => {
      const example = exactExample();
      if (example) realLoadGroup(example);
      else if (realEl("realValue").value.trim() || realDraft.conditions.length) realEl("realApply").click();
    } },
    { target: "realNewCondition", title: "Añadir condición", body: "Añade otra regla a esta búsqueda. Después de escribirla, pulsa Buscar para guardarla dentro de la misma búsqueda.", enTitle: "Add condition", enBody: "Add another rule to this search. After entering it, press Search to save it inside the same search.", action: () => {
      const group = exactExample();
      if (group) realLoadGroup(group);
      renderRealSearchLabels();
      if (!hasSecondCondition(exactExample()) && !realEl("realNewCondition").hidden) realEl("realNewCondition").click();
    } },
    { target: "realSearchConditions", title: "Y/O entre condiciones", body: "Al añadir una segunda condición, aparece Y/O. Y exige que ambas coincidan; O acepta cualquiera. En este ejemplo usamos O.", enTitle: "AND/OR between conditions", enBody: "Adding a second condition reveals AND/OR. AND requires both to match; OR accepts either. This example uses OR.", action: () => { ensureConditionExample(); } },
    { target: "realSearchTabs", title: "Editar búsquedas y condiciones", body: "Pulsa una búsqueda para cambiar su Columna o Buscar como; pulsa una condición para cambiar su coincidencia o texto. Para crear otra búsqueda, pulsa +.", enTitle: "Edit searches and conditions", enBody: "Click a search to change its Column or Search as setting; click a condition to change its match or text. Press + to create another search.", action: () => { const group = ensureSecondSearch(); if (group) realLoadGroup(group, { edit: true }); } }
  ];
  let step = 0;
  let highlighted = null;
  const start = () => {
    optionsWereOpen = filterCard?.classList.contains("filter-options-open") || false;
    originalLayer = searchLayerMode;
    originalAccent = accentSensitiveMode;
    const example = exactExample();
    if (example) realLoadGroup(example, { edit: true });
    else if (realActiveId) realBeginNewSearch({ field: "Editado", scope: "word" });
    step = 0;
    tour.hidden = false;
    render();
  };
  const render = () => {
    highlighted?.classList.remove("filter-tour-highlight");
    setOptionsOpen(Boolean(optionsWereOpen || steps[step].showOptions));
    steps[step].action();
    highlighted = realEl(steps[step].target);
    highlighted?.classList.add("filter-tour-highlight");
    highlighted?.scrollIntoView({ block: "center", behavior: "smooth" });
    realEl("filterTourCount").textContent = `${step + 1} / ${steps.length}`;
    const english = document.documentElement.lang === "en";
    realEl("filterTourTitle").textContent = english ? steps[step].enTitle : steps[step].title;
    realEl("filterTourBody").textContent = english ? steps[step].enBody : steps[step].body;
    realEl("filterTourBack").hidden = step === 0;
    realEl("filterTourNext").textContent = step === steps.length - 1 ? (english ? "Done" : "Listo") : (english ? "Next" : "Siguiente");
    realEl("filterTourBack").textContent = english ? "Back" : "Atrás";
  };
  const finish = () => {
    highlighted?.classList.remove("filter-tour-highlight");
    setOptionsOpen(true);
    if (searchLayerMode !== originalLayer) document.querySelector(`[data-search-layer="${originalLayer}"]`)?.click();
    if (accentSensitiveMode !== originalAccent) document.querySelector(`[data-accent="${originalAccent ? "strict" : "loose"}"]`)?.click();
    setOptionsOpen(optionsWereOpen);
    tour.hidden = true;
    localStorage.setItem("nahuatl-filter-tour-seen", "1");
    opener.focus({ preventScroll: true });
  };
  opener.addEventListener("click", start);
  realEl("filterTourClose").addEventListener("click", finish);
  realEl("filterTourBack").addEventListener("click", () => { if (step) { step--; render(); } });
  realEl("filterTourNext").addEventListener("click", () => { if (++step === steps.length) finish(); else render(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !tour.hidden) finish(); });
  if (!localStorage.getItem("nahuatl-filter-tour-seen")) start();
}

function realConditionOrdinal(searchIndex, conditionIndex) {
  let position = conditionIndex + 1;
  let letters = "";
  while (position > 0) {
    position -= 1;
    letters = String.fromCharCode(97 + position % 26) + letters;
    position = Math.floor(position / 26);
  }
  return `${searchIndex + 1}${letters}`;
}

function realConditionSummary(ordinal, condition) {
  const modeIndex = ["exact", "starts", "any", "ends"].indexOf(condition.mode);
  const modeName = condition.negate ? realLanguage().negativeModes[modeIndex] || realLanguage().negativeModes[2] : realModeName(condition.mode);
  return `${ordinal} · ${modeName} “${condition.value}”`;
}

function realCreateConditionChip({ group, condition, conditionIndex, searchIndex, editingSelected, draft = false }) {
  const ordinalIndex = draft && realEditingCondition >= 0
    ? realEditingCondition
    : conditionIndex >= 0 ? conditionIndex : group.conditions.length;
  const ordinal = realConditionOrdinal(searchIndex, ordinalIndex);
  if (draft) {
    const chip = document.createElement("span");
    chip.className = "real-search-condition real-search-condition-open draft";
    chip.textContent = realConditionSummary(ordinal, condition);
    return chip;
  }
  const previewingEdit = editingSelected && realEditingCondition === conditionIndex;
  const shown = previewingEdit ? {
    mode: realEl("realMode").value,
    negate: realEl("realNegate").value === "exclude",
    value: realEl("realValue").value.trim() || "…",
  } : condition;
  const label = document.createElement("span");
  label.className = "real-search-condition-label";
  label.textContent = realConditionSummary(ordinal, shown);
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "real-search-condition real-search-condition-open" + (previewingEdit ? " editing" : "");
  edit.setAttribute("aria-label", `${realLanguage().edit}: ${label.textContent}`);
  edit.setAttribute("aria-pressed", String(previewingEdit));
  edit.onclick = () => {
    if (realActiveId !== group.owner) realLoadGroup(group);
    realAddingCondition = false;
    realEditingSearch = false;
    realEditingCondition = conditionIndex;
    realEl("realMode").value = condition.mode;
    realEl("realNegate").value = condition.negate ? "exclude" : "include";
    realEl("realValue").value = condition.value;
    realSyncEditor();
    renderRealSearchLabels();
    realEl("realValue").focus();
    realEl("realValue").select();
  };
  edit.append(label);
  edit.title = edit.getAttribute("aria-label");
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "real-search-remove real-condition-remove";
  remove.textContent = "×";
  remove.setAttribute("aria-label", `${realLanguage().remove} ${ordinal}`);
  remove.onclick = () => realRemoveCondition(group.owner, conditionIndex);
  const chip = document.createElement("span");
  chip.className = "real-search-condition real-search-condition-chip";
  chip.append(remove, edit);
  return chip;
}

function renderRealSearchLabels() {
  const rail = realEl("realSearchTabs");
  const conditionsRail = realEl("realSearchConditions");
  const rows = realEl("realSearchRows");
  if (!rail || !conditionsRail || !rows) return;
  rows.classList.remove("has-leading-condition-paren");
  const groups = realGroups();
  if (realActiveId && !groups.some(group => group.owner === realActiveId)) {
    realActiveId = null;
    realDraft = realEmptyDraft();
  }
  // Open the first applied search by default when restoring a search state.
  if (!realActiveId && !realNewSearchRequested && !realDraft.conditions.length && groups.length) {
    const group = groups[0];
    realActiveId = group.owner;
    realExpandedId = group.owner;
    realDraft = {
      ...realEmptyDraft(group.field, group.scope), ...realNormalizeLogicSettings(group),
      innerLogic: group.innerLogic || "AND", conditions: realCopy(group.conditions || [])
    };
    realEl("realOuter").value = group.logic || "AND";
  }
  if (!groups.length && !realNewSearchRequested && !realDraft.conditions.length) {
    realNewSearchRequested = true;
  }
  const addCondition = realNewConditionButton;
  rail.replaceChildren();
  conditionsRail.replaceChildren();
  const searchWrap = document.createElement("div");
  searchWrap.className = "real-search-tabs-wrap";
  const visible = groups.map(group => group.owner === realActiveId
    ? { ...group, ...realDraft, owner: group.owner }
    : group);
  if (!realActiveId && (realNewSearchRequested || realDraft.conditions.length)) visible.push({ ...realDraft, owner: "draft" });
  const displayOwnerId = realNewSearchRequested ? "draft" : realActiveId;
  const searchRail = realEl("realSearchLabels");
  if (searchRail) searchRail.hidden = visible.length === 0;
  let showConditions = false;
  visible.forEach((group, index) => {
    if (index) {
      if (index === 1) searchWrap.append(realLogicControl("outer", realEl("realOuter").value));
      else {
        const join = document.createElement("span");
        join.className = "real-search-join real-outer-join";
        join.textContent = realEl("realOuter").value === "OR" ? realLanguage().or : realLanguage().and;
        searchWrap.append(join);
      }
    }
    const selected = displayOwnerId ? group.owner === displayOwnerId : group.owner === "draft";
    const expanded = group.owner === "draft" ? realNewSearchRequested : group.owner === realExpandedId;
    const editingSelected = realActiveId ? group.owner === realActiveId : group.owner === "draft";
    const wrap = document.createElement("div");
    wrap.className = "real-search-group" + (expanded ? " expanded" : "");
    const tab = document.createElement("div");
    tab.className = "real-search-tab" + (selected ? " active" : "") + (group.owner === "draft" ? " draft" : editingSelected && ((realEditingSearch && realSearchDraftChanged()) || realAddingCondition || realEditingCondition >= 0) ? " editing" : "");
    let removeSearch = null;
    const tabLabel = document.createElement("span");
    tabLabel.textContent = `${index + 1} · ${realFieldName(group.field)} / ${realScopeName(group.scope)}`;
    const tabToggle = document.createElement("button");
    tabToggle.type = "button";
    tabToggle.className = "real-search-open";
    tabToggle.append(tabLabel);
    if (group.owner === "draft") {
      const status = document.createElement("span");
      status.className = "real-search-draft-status";
      status.textContent = document.documentElement.lang === "en" ? "Draft" : "En curso";
      tabToggle.append(status);
      tabToggle.setAttribute("aria-label", `${realLanguage().searches} ${index + 1}, ${status.textContent}`);
    } else {
      const chevron = document.createElement("span");
      chevron.className = "real-search-chevron";
      chevron.setAttribute("aria-hidden", "true");
      chevron.textContent = expanded ? "▴" : "▾";
      tabToggle.append(chevron);
      tabToggle.setAttribute("aria-label", `${realLanguage().searches} ${index + 1}, ${realFieldName(group.field)}, ${realScopeName(group.scope)}, ${group.conditions.length}`);
      tabToggle.setAttribute("aria-expanded", String(expanded));
      tabToggle.setAttribute("aria-controls", "realSearchConditions");
    }
    const tabDisabled = !realActiveId && realDraft.conditions.length > 0 && group.owner !== "draft";
    tabToggle.disabled = tabDisabled || group.owner === "draft";
    tabToggle.title = group.owner === "draft" ? (document.documentElement.lang === "en" ? "Draft search" : "Búsqueda en curso") : `${expanded ? realLanguage().hideConditions : realLanguage().showConditions} · ${realLanguage().searches} ${index + 1}`;
    tabToggle.onclick = () => {
      if (tabDisabled) return;
      if (group.owner === "draft") return;
      if (realExpandedId === group.owner) {
        realExpandedId = null;
        renderRealSearchLabels();
        return;
      }
      realExpandedId = group.owner;
      if (realActiveId !== group.owner || realNewSearchRequested) realLoadGroup(group);
      else renderRealSearchLabels();
    };
    if (group.owner !== "draft") {
      removeSearch = document.createElement("button");
      removeSearch.type = "button";
      removeSearch.className = "real-search-remove real-search-remove-group";
      removeSearch.textContent = "×";
      removeSearch.setAttribute("aria-label", `${realLanguage().removeSearch}: ${realLanguage().searches} ${index + 1}`);
      removeSearch.disabled = tabDisabled;
      removeSearch.onclick = () => realRemoveGroup(group.owner);
      tab.append(removeSearch);
    }
    tab.append(tabToggle);
    wrap.append(tab);
    if (expanded) {
      const list = document.createElement("div");
      list.className = "real-search-conditions";
      list.setAttribute("role", "group");
      list.setAttribute("aria-label", realLanguage().conditionGroup);
      showConditions = true;
      const hasConditionDraft = editingSelected && (realAddingCondition || realEditingCondition >= 0 || (group.owner === "draft" && realNewSearchRequested));
      const draftCondition = hasConditionDraft ? {
        mode: realEl("realMode").value,
        negate: realEl("realNegate").value === "exclude",
        value: realEl("realValue").value.trim() || "…",
      } : null;
      {
        const modeSections = [];
        const allowedModes = realConditionModes(group.field, group.scope);
        REAL_MODE_ORDER.filter(mode => allowedModes.includes(mode)).forEach(mode => {
          const entries = (group.conditions || []).map((condition, conditionIndex) => ({ condition, conditionIndex }))
            .filter(entry => entry.condition.mode === mode && !(editingSelected && entry.conditionIndex === realEditingCondition));
          if (draftCondition?.mode === mode) entries.push({ condition: draftCondition, conditionIndex: -1, draft: true });
          if (!entries.length) return;
          if (modeSections.length) {
            if (modeSections.length === 1) list.append(realModeLogicControl(mode, group.groupLogic || "AND", { betweenModes: true }));
            else {
              const join = document.createElement("span");
              join.className = "real-search-join real-mode-group-join";
              join.textContent = group.groupLogic === "OR" ? realLanguage().or : realLanguage().and;
              list.append(join);
            }
          }
          const section = document.createElement("div");
          section.className = `real-condition-mode-group real-condition-mode-${mode}${entries.length > 1 ? " grouped" : ""}`;
          if (entries.length > 1) {
            const opening = document.createElement("span");
            opening.className = "real-condition-group-paren";
            opening.setAttribute("aria-hidden", "true");
            opening.textContent = "(";
            section.append(opening);
          }
          entries.forEach((entry, entryIndex) => {
            if (entryIndex) {
              if (entryIndex === 1) section.append(realModeLogicControl(mode, group.modeLogic?.[mode] || "AND"));
              else {
                const join = document.createElement("span");
                join.className = "real-search-join";
                join.textContent = group.modeLogic?.[mode] === "OR" ? realLanguage().or : realLanguage().and;
                section.append(join);
              }
            }
            section.append(realCreateConditionChip({
              group, condition: entry.condition, conditionIndex: entry.conditionIndex,
              searchIndex: index, editingSelected, draft: entry.draft,
            }));
          });
          if (entries.length > 1) {
            const closing = document.createElement("span");
            closing.className = "real-condition-group-paren";
            closing.setAttribute("aria-hidden", "true");
            closing.textContent = ")";
            section.append(closing);
          }
          if (!modeSections.length && entries.length > 1) rows.classList.add("has-leading-condition-paren");
          modeSections.push(section);
          list.append(section);
        });
      }
      conditionsRail.append(list);
      if (addCondition && editingSelected && group.owner !== "draft") {
        addCondition.hidden = realAddingCondition;
        conditionsRail.append(addCondition);
      }
    }
    searchWrap.append(wrap);
  });
  if (visible.length) rail.append(searchWrap);
  if (addCondition && realNewConditionHome && (!showConditions || realNewSearchRequested)) {
    addCondition.hidden = true;
    realNewConditionHome.append(addCondition);
  }
  if (visible.length && !realNewSearchRequested) {
    const addSearch = document.createElement("button");
    addSearch.type = "button";
    addSearch.className = "real-add-search";
    addSearch.textContent = "+";
    const label = document.documentElement.lang === "en" ? "Add search" : "Añadir búsqueda";
    addSearch.setAttribute("aria-label", label);
    addSearch.title = label;
    addSearch.disabled = realAddingCondition || realEditingCondition >= 0 || Boolean(realEl("realValue").value.trim());
    addSearch.onclick = () => realBeginNewSearch();
    rail.append(addSearch);
  }
  conditionsRail.hidden = !showConditions;
  realEl("realConditionsHeading").hidden = !showConditions;
  realEl("realNewCondition").hidden = !showConditions || realNewSearchRequested || realAddingCondition;
  const alignConditionsWithOwner = () => {
    const activeTab = rail.querySelector(".real-search-tab.active");
    const activeSearch = activeTab?.parentElement;
    // Anchor the row to its first visible expression group. Anchoring to a
    // later-mode draft can push earlier committed conditions off the left
    // edge (for example, Starts with when adding Contains or Ends with).
    const firstModeSection = conditionsRail.querySelector(".real-condition-mode-group");
    const firstGroupStart = firstModeSection
      ? Array.from(firstModeSection.querySelectorAll(".real-condition-group-paren"))
        .find(paren => paren.textContent === "(")
      : null;
    const firstCondition = firstGroupStart
      || firstModeSection?.querySelector(".real-search-condition-chip, .real-search-condition-open")
      || conditionsRail.querySelector(".real-search-condition-chip, .real-search-condition-open.draft, .real-search-condition-open.editing");
    const conditionInset = firstCondition
      ? firstCondition.getBoundingClientRect().left - conditionsRail.getBoundingClientRect().left
      : 0;
    const currentIndent = Number.parseFloat(conditionsRail.style.getPropertyValue("--real-condition-indent")) || 0;
    const railContentLeft = conditionsRail.getBoundingClientRect().left - currentIndent;
    const indent = showConditions && activeSearch
      ? activeSearch.getBoundingClientRect().left - railContentLeft - conditionInset
      : 0;
    conditionsRail.style.setProperty("--real-condition-indent", `${indent}px`);
    if (realNewSearchRequested) rows.scrollLeft = rows.scrollWidth - rows.clientWidth;
  };
  requestAnimationFrame(alignConditionsWithOwner);
  realSyncEditor();
}

function realApplyDraft() {
  if (!realDraft.conditions.length) return;
  const owner = realActiveId || `group_${++groupCounter}`;
  const logic = realEl("realOuter").value;
  const group = {
    id: ++filterIdCounter, owner, type: "conditionGroup",
    field: realDraft.field, scope: realDraft.scope,
    innerLogic: realDraft.innerLogic, groupLogic: realDraft.groupLogic,
    modeLogic: realCopy(realDraft.modeLogic), logic,
    conditions: realCopy(realDraft.conditions),
  };
  const existingIndex = activeFilters.findIndex(filter => filter.owner === owner);
  if (existingIndex >= 0) activeFilters.splice(existingIndex, 1, group);
  else activeFilters.push(group);
  const entry = groupOrder.find(item => item.id === owner);
  if (entry) entry.logic = logic;
  else groupOrder.push({ id: owner, logic, scopeChoice: realDraft.scope });
  realActiveId = owner;
  realExpandedId = owner;
  realNewSearchRequested = false;
  realEditingSearch = false;
  realResetInput();
  applyFilters();
  refreshSessionLabel();
  renderRealSearchLabels();
}

function realStageCondition(condition) {
  if (realEditingCondition >= 0) realDraft.conditions[realEditingCondition] = condition;
  else if (realAddingCondition && realActiveId) realDraft.conditions.push(condition);
  else {
    realActiveId = null;
    realDraft.conditions = [condition];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!realEl("realFilterEditor")) return;
  document.querySelectorAll("[data-real-field]").forEach(button => {
    button.onclick = () => {
      realEl("realField").value = button.dataset.realField;
      realEl("realField").dispatchEvent(new Event("change"));
    };
  });
  document.querySelectorAll("[data-real-scope]").forEach(button => {
    button.onclick = () => {
      realEl("realScope").value = button.dataset.realScope;
      realEl("realScope").dispatchEvent(new Event("change"));
    };
  });
  realEl("realField").onchange = event => {
    realDraft.field = event.target.value;
    if (realActiveId) realEditingSearch = true;
    document.querySelector(`.filter-card .field-btn[data-field="${realDraft.field}"]`)?.click();
    if (realDraft.field === "Fuente" && realDraft.conditions.length > 1) {
      realDraft.conditions = realDraft.conditions.slice(0, 1);
      realDraft.innerLogic = "AND";
    }
    realSetEditorMessage("");
    realSyncEditor();
    renderRealSearchLabels();
  };
  realEl("realScope").onchange = event => {
    realDraft.scope = event.target.value;
    if (realActiveId) realEditingSearch = true;
    const legacyScope = event.target.value === "whole" ? "whole" : "wordPhrase";
    document.querySelector(`.filter-card .scope-btn[data-scope="${legacyScope}"]`)?.click();
    const modes = realConditionModes(realDraft.field, realDraft.scope);
    const invalidMode = realDraft.conditions.some(condition => !modes.includes(condition.mode));
    const invalidWords = realDraft.conditions.some(condition =>
      (realDraft.scope === "word" && /\s/.test(condition.value)) ||
      (realDraft.scope === "phrase" && !/\s/.test(condition.value))
    );
    if (invalidMode || invalidWords) realDraft.conditions = realDraft.conditions.map(condition => ({ ...condition, mode: modes.includes(condition.mode) ? condition.mode : "exact" }));
    realSetEditorMessage(invalidMode || invalidWords ? (document.documentElement.lang === "en" ? "Some conditions were adjusted for this search scope. Review them before saving." : "Se ajustaron algunas condiciones para este alcance. Revísalas antes de guardar.") : "");
    realSyncEditor();
    renderRealSearchLabels();
  };
  realEl("realInner").onchange = event => {
    realSetInnerLogic(event.target.value);
  };
  realEl("realOuter").onchange = event => {
    const logic = event.target.value;
    realGroups().forEach(group => { group.logic = logic; });
    groupOrder.forEach(entry => { if (realGroups().some(group => group.owner === entry.id)) entry.logic = logic; });
    applyFilters();
    renderRealSearchLabels();
  };
  const commitSearch = () => {
    if (!realConditionModes(realDraft.field, realDraft.scope).includes(realEl("realMode").value)) return;
    const value = realEl("realValue").value.trim();
    if (value && realDraft.scope === "word" && /\s/.test(value)) {
      realEl("realValue").setCustomValidity(realLanguage().oneWord);
      realEl("realValue").reportValidity(); return;
    }
    if (value && realDraft.scope === "phrase" && !/\s/.test(value)) {
      realEl("realValue").setCustomValidity(realLanguage().severalWords);
      realEl("realValue").reportValidity(); return;
    }
    if (value) {
      const condition = { mode: realEl("realMode").value, negate: realEl("realNegate").value === "exclude", value };
      realStageCondition(condition);
      if (realActiveId && (realAddingCondition || realEditingCondition >= 0)) {
        realEditingCondition = -1;
        realAddingCondition = false;
        realEditingSearch = true;
        realEl("realValue").value = "";
        realEl("realMode").value = "exact";
        realEl("realNegate").value = "include";
      } else realResetInput();
    } else if (!realActiveId) {
      realEl("realValue").focus();
      return;
    }
    realApplyDraft();
  };
  realEl("realValue").oninput = () => {
    realEl("realValue").setCustomValidity("");
    realSyncEditor();
    if (realAddingCondition || realNewSearchRequested || realEditingCondition >= 0) renderRealSearchLabels();
  };
  ["realMode", "realNegate"].forEach(id => {
    realEl(id).addEventListener("change", () => { if (realAddingCondition || realNewSearchRequested || realEditingCondition >= 0) renderRealSearchLabels(); });
  });
  realEl("realValue").onkeydown = event => {
    if (event.key === "Enter") { event.preventDefault(); if (!realEl("realApply").disabled) realEl("realApply").click(); }
  };
  realEl("realApply").onclick = commitSearch;
  realEl("realNewCondition").onclick = () => {
    realEditingSearch = false;
    realEditingCondition = -1;
    realAddingCondition = true;
    realEl("realMode").value = "exact";
    realEl("realNegate").value = "include";
    realEl("realValue").value = "";
    realEl("realValue").setCustomValidity("");
    renderRealSearchLabels();
    realEl("realValue").focus();
  };
  realSyncEditor();
  realTranslateUI();
});
