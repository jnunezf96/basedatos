const COMENTARIO_CONTROL_WIDTH = 44;
const COMENTARIO_ROW_PRESS_DELAY_MS = 220;
const FIXED_CONTROL_COLUMNS = new Set(["Comentario"]);
const FULL_DATA_IDLE_TIMEOUT_MS = 4500;
const FULL_DATA_LOW_MEMORY_MAX_GB = 2;
const FULL_DATA_LOW_CORE_MAX = 2;
const FULL_DATA_PHONE_MAX_WIDTH = 700;
const LAZY_DATA_MANIFEST_PATH = "data/lazy/manifest.json";
const SEARCH_API_DEFAULT_PATH = "/api/search";

const TABLE_FIELDS = [
  { key: "Editado", label: "Editado", defaultWidth: 108 },
  { key: "Original", label: "Original", defaultWidth: 108 },
  { key: "Traducción", label: "Traducción", defaultWidth: 220 },
  { key: "Fuente", label: "Fuente", defaultWidth: 96 },
  { key: "Comentario", label: "Comentario", defaultWidth: COMENTARIO_CONTROL_WIDTH }
];
const DEFAULT_COLUMN_ORDER = TABLE_FIELDS.map(field => field.key);
const COLUMN_CONTROL_ORDER = DEFAULT_COLUMN_ORDER.slice();
const DEFAULT_COLUMN_WIDTHS = new Map(TABLE_FIELDS.map(field => [field.key, field.defaultWidth]));
const LEMMA_GROUP_TRANSLATION_LIMIT = 8;
const SEARCH_LAYER_KEY = "nahuatl-search-layer-v1";
const SEARCH_LAYER_MODES = new Set(["normalized", "source", "both"]);
const ORTHOGRAPHY_LAYER_KEY = "nahuatl-orthography-layer-v1";
const ORTHOGRAPHY_LAYER_MODES = new Set(["normalized", "source"]);
const APP_ASSET_VERSION = (() => {
  try {
    const src = document.currentScript?.src || "";
    return src ? new URL(src, location.href).searchParams.get("v") || "dev" : "dev";
  } catch {
    return "dev";
  }
})();

function versionedAssetUrl(path) {
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}v=${encodeURIComponent(APP_ASSET_VERSION)}`;
}

const I18N = {
  es: {
    title: "Base de datos náhuatl",
    subtitle: "Filtra y explora cinco columnas con filtros rápidos y mini‑lenguaje.",
    "tab.filters": "Filtros",
    "tab.sources": "Fuentes",
    "tab.regex": "Patrones",
    "tab.pairs": "Pares",
    "tab.study": "Tarjetas",
    "reverse.title": "Filtros guiados",
    "reverse.hint": "Elige una relación: en qué columna buscas y qué columna quieres ver como resultado.",
    "reverse.submit": "Buscar",
    "reverse.apply": "Aplicar filtro",
    "reverse.includeComment": "Incluir Comentario",
    "reverse.inputLabel": "Texto para el objetivo",
    "reverse.presets": "Relaciones entre columnas:",
    "reverse.preset.meaning": "Cómo se dice una idea",
    "reverse.preset.meaningGoal": "Encuentra palabras cuya traducción expresa ese concepto.",
    "reverse.preset.exactMeaning": "Qué entrada significa justo esto",
    "reverse.preset.exactMeaningGoal": "Reduce a una coincidencia de significado más cerrada.",
    "reverse.preset.phraseMeaning": "Qué expresa una frase",
    "reverse.preset.phraseMeaningGoal": "Busca una definición o frase completa en traducciones.",
    "reverse.preset.nahuatlExact": "Dónde aparece esta palabra náhuatl",
    "reverse.preset.nahuatlExactGoal": "Confirma una forma normalizada exacta.",
    "reverse.preset.nahuatlStarts": "Qué palabra estoy recordando",
    "reverse.preset.nahuatlStartsGoal": "Recupera lemas cuando solo sabes el inicio.",
    "reverse.preset.oldSpelling": "Qué es esta grafía antigua",
    "reverse.preset.oldSpellingGoal": "Conecta escritura original con editado normalizado.",
    "reverse.preset.notesMention": "Qué notas hablan de este tema",
    "reverse.preset.notesMentionGoal": "Explora comentarios y observaciones editoriales.",
    "reverse.preset.qAbbrev": "Abreviaturas q^",
    "reverse.preset.qAbbrevGoal": "171 filas con abreviatura paleográfica.",
    "reverse.preset.questionOriginal": "Lecturas con ?",
    "reverse.preset.questionOriginalGoal": "482 filas con incertidumbre en la forma.",
    "reverse.preset.bracedOriginal": "Lecturas { }",
    "reverse.preset.bracedOriginalGoal": "408 filas con alternancias preservadas.",
    "reverse.preset.bnfAdditions": "Añadidos BNF 361",
    "reverse.preset.bnfAdditionsGoal": "61 filas de capas manuscritas.",
    "reverse.preset.rareUse": "Usos raros C&Z",
    "reverse.preset.rareUseGoal": "38 filas marcadas como raras.",
    "reverse.preset.uncertainNotes": "Notas dudosas",
    "reverse.preset.uncertainNotesGoal": "≈1.7k filas con probabilidad o duda.",
    "reverse.preset.slashOriginal": "Con /",
    "reverse.preset.slashOriginalGoal": "307 filas con variantes o segmentos editoriales.",
    "reverse.preset.sectionSign": "Grafía §",
    "reverse.preset.sectionSignGoal": "492 filas con transcripción paleográfica especial.",
    "reverse.preset.phSpelling": "Grafía ph",
    "reverse.preset.phSpellingGoal": "17 filas con grafía colonial o culta.",
    "reverse.preset.jForms": "Formas con j",
    "reverse.preset.jFormsGoal": "144 filas con préstamos, nombres o grafías modernas.",
    "reverse.preset.v94Types": "Tipos V94",
    "reverse.preset.v94TypesGoal": "12 filas con metadatos raros de tipo gramatical.",
    "reverse.preset.greekLatinNotes": "Griego/latín",
    "reverse.preset.greekLatinNotesGoal": "99 filas con notas de lengua clásica.",
    "reverse.preset.editorialInterventions": "Intervenciones",
    "reverse.preset.editorialInterventionsGoal": "782 filas con sic, tachado, borrado o interlineado.",
    "reverse.preset.variantLabels": "Variantes",
    "reverse.preset.variantLabelsGoal": "≈1.2k filas que nombran variantes explícitas.",
    "reverse.preset.reduplicatedRoot": "Reduplicación",
    "reverse.preset.reduplicatedRootGoal": "Busca una raíz con el patrón +raíz.",
    "reverse.preset.sameWordPieces": "Dos piezas",
    "reverse.preset.sameWordPiecesGoal": "Busca dos partes dentro de la misma palabra.",
    "reverse.preset.translationToEdition": "Traducción → Editado",
    "reverse.preset.translationToEditionGoal": "Busca en Traducción; muestra lemas de Editado.",
    "reverse.preset.translationToOriginal": "Traducción → Original",
    "reverse.preset.translationToOriginalGoal": "Busca en Traducción; muestra grafías originales.",
    "reverse.preset.translationPhraseToEdition": "Frase → Editado",
    "reverse.preset.translationPhraseToEditionGoal": "Busca una frase completa en Traducción.",
    "reverse.preset.editionToTranslation": "Editado → Traducción",
    "reverse.preset.editionToTranslationGoal": "Busca en Editado; muestra Traducción.",
    "reverse.preset.editionToOriginal": "Editado → Original",
    "reverse.preset.editionToOriginalGoal": "Busca en Editado; muestra Original.",
    "reverse.preset.originalToEdition": "Original → Editado",
    "reverse.preset.originalToEditionGoal": "Busca en Original; muestra lemas de Editado.",
    "reverse.preset.originalToTranslation": "Original → Traducción",
    "reverse.preset.originalToTranslationGoal": "Busca en Original; muestra Traducción.",
    "reverse.preset.commentToEdition": "Comentario → Editado",
    "reverse.preset.commentToEditionGoal": "Busca en Comentario; muestra lemas de Editado.",
    "reverse.preset.editionToSources": "Editado → Fuentes",
    "reverse.preset.editionToSourcesGoal": "Busca en Editado; muestra Fuente.",
    "reverse.preset.translationToSources": "Traducción → Fuentes",
    "reverse.preset.translationToSourcesGoal": "Busca en Traducción; muestra Fuente.",
    "reverse.preset.sourceToEdition": "Fuente → Editado",
    "reverse.preset.sourceToEditionGoal": "Busca en Fuente; muestra lemas de Editado.",
    "reverse.preset.sourceToTranslation": "Fuente → Traducción",
    "reverse.preset.sourceToTranslationGoal": "Busca en Fuente; muestra Traducción.",
    "reverse.preset.commentToSources": "Comentario → Fuente",
    "reverse.preset.commentToSourcesGoal": "Busca en Comentario; muestra Fuente.",
    "reverse.objective.meaning": "Objetivo: partir de una idea en traducción y ver qué palabras náhuatl la cubren.",
    "reverse.objective.exactMeaning": "Objetivo: aislar entradas donde el significado aparece como una coincidencia exacta.",
    "reverse.objective.phraseMeaning": "Objetivo: encontrar entradas que expresan una frase, definición o explicación completa.",
    "reverse.objective.nahuatlExact": "Objetivo: confirmar una forma náhuatl normalizada y revisar sus fuentes.",
    "reverse.objective.nahuatlStarts": "Objetivo: recuperar posibles lemas cuando solo recuerdas el comienzo.",
    "reverse.objective.oldSpelling": "Objetivo: identificar el editado normalizado detrás de una grafía original o antigua.",
    "reverse.objective.notesMention": "Objetivo: encontrar comentarios, notas o fuentes que mencionan el tema.",
    "reverse.objective.qAbbrev": "Objetivo: expandir abreviaturas q^ en escritura original y compararlas con el editado normalizado (171 filas).",
    "reverse.objective.questionOriginal": "Objetivo: revisar lecturas con signo ? en la escritura original, normalmente incertidumbre paleográfica (482 filas).",
    "reverse.objective.bracedOriginal": "Objetivo: revisar lecturas alternativas entre llaves en la escritura original (408 filas).",
    "reverse.objective.bnfAdditions": "Objetivo: ver añadidos, interlineados o notas de mano en BNF 361; combina Fuente + Comentario (61 filas).",
    "reverse.objective.rareUse": "Objetivo: aislar notas de uso raro en Cortés y Zedeño; combina Fuente + Comentario (38 filas).",
    "reverse.objective.uncertainNotes": "Objetivo: encontrar comentarios donde el editor marca duda, probabilidad o incertidumbre (≈1.7k filas).",
    "reverse.objective.slashOriginal": "Objetivo: revisar formas con / en escritura original, normalmente variantes, alternativas o segmentación editorial (307 filas).",
    "reverse.objective.sectionSign": "Objetivo: revisar transcripciones con § en escritura original, una marca paleográfica especial (492 filas).",
    "reverse.objective.phSpelling": "Objetivo: aislar grafías coloniales o cultas con ph en escritura original (17 filas).",
    "reverse.objective.jForms": "Objetivo: encontrar formas normalizadas con j, útiles para préstamos, nombres y grafías modernas (144 filas).",
    "reverse.objective.v94Types": "Objetivo: encontrar metadatos gramaticales raros en V94, como prefijo, sufijo, artículo o vocativo (12 filas).",
    "reverse.objective.greekLatinNotes": "Objetivo: encontrar comentarios que citan griego o latín como estructura de nota lexicográfica (99 filas).",
    "reverse.objective.editorialInterventions": "Objetivo: encontrar comentarios con intervenciones editoriales como sic, tachado, borrado, añadido o interlineado (782 filas).",
    "reverse.objective.variantLabels": "Objetivo: revisar comentarios que etiquetan variantes explícitamente (≈1.2k filas).",
    "reverse.objective.reduplicatedRoot": "Objetivo: buscar una raíz reduplicada usando el mini-lenguaje; escribe la raíz base y el filtro usará +raíz.",
    "reverse.objective.sameWordPieces": "Objetivo: buscar palabras que contienen dos piezas a la vez; escribe algo como teo||tlatol.",
    "reverse.objective.translationToEdition": "Relación: escribe una palabra que aparece en Traducción; la tabla presenta todos los lemas de Editado asociados.",
    "reverse.objective.translationToOriginal": "Relación: escribe una palabra que aparece en Traducción; la tabla presenta las grafías de Original asociadas.",
    "reverse.objective.translationPhraseToEdition": "Relación: busca una frase en Traducción y presenta los lemas de Editado vinculados a esa frase.",
    "reverse.objective.editionToTranslation": "Relación: escribe un lema de Editado; la tabla presenta sus traducciones documentadas.",
    "reverse.objective.editionToOriginal": "Relación: escribe un lema de Editado; la tabla presenta las grafías originales que lo registran.",
    "reverse.objective.originalToEdition": "Relación: escribe una grafía de Original; la tabla presenta el Editado normalizado correspondiente.",
    "reverse.objective.originalToTranslation": "Relación: escribe una grafía de Original; la tabla presenta las traducciones asociadas.",
    "reverse.objective.commentToEdition": "Relación: escribe un tema en Comentario; la tabla presenta los lemas de Editado conectados con esa nota.",
    "reverse.objective.editionToSources": "Relación: escribe un lema de Editado; la tabla presenta las fuentes que lo atestiguan.",
    "reverse.objective.translationToSources": "Relación: escribe una palabra de Traducción; la tabla presenta las fuentes que contienen ese significado.",
    "reverse.objective.sourceToEdition": "Relación: escribe una fuente o parte de su nombre; la tabla presenta los lemas de Editado en esa fuente.",
    "reverse.objective.sourceToTranslation": "Relación: escribe una fuente o parte de su nombre; la tabla presenta traducciones y lemas de esa fuente.",
    "reverse.objective.commentToSources": "Relación: escribe un tema en Comentario; la tabla presenta las fuentes donde aparece esa nota.",
    "reverse.placeholder.meaning": "Escribe la idea, ej. agua",
    "reverse.placeholder.exactMeaning": "Escribe el significado exacto",
    "reverse.placeholder.phraseMeaning": "Escribe la frase o definición",
    "reverse.placeholder.nahuatlExact": "Escribe la palabra náhuatl",
    "reverse.placeholder.nahuatlStarts": "Escribe el inicio que recuerdas",
    "reverse.placeholder.oldSpelling": "Escribe la grafía antigua",
    "reverse.placeholder.notesMention": "Escribe el tema o palabra de la nota",
    "reverse.placeholder.reduplicatedRoot": "Escribe la raíz, ej. tzitz",
    "reverse.placeholder.sameWordPieces": "Escribe piezas, ej. teo||tlatol",
    "reverse.placeholder.translationToEdition": "Palabra en traducción, ej. agua",
    "reverse.placeholder.translationToOriginal": "Palabra en traducción, ej. agua",
    "reverse.placeholder.translationPhraseToEdition": "Frase en traducción",
    "reverse.placeholder.editionToTranslation": "Lema en editado, ej. atl",
    "reverse.placeholder.editionToOriginal": "Lema en editado",
    "reverse.placeholder.originalToEdition": "Grafía original",
    "reverse.placeholder.originalToTranslation": "Grafía original",
    "reverse.placeholder.commentToEdition": "Tema o palabra en comentario",
    "reverse.placeholder.editionToSources": "Lema en editado",
    "reverse.placeholder.translationToSources": "Palabra en traducción",
    "reverse.placeholder.sourceToEdition": "Fuente o abreviatura, ej. Molina",
    "reverse.placeholder.sourceToTranslation": "Fuente o abreviatura, ej. Molina",
    "reverse.placeholder.commentToSources": "Tema o palabra en comentario",
    "tab.compare": "Comparar lema",
    "tab.browse": "Relaciones",
    "filter.title": "Filtro",
    "filter.help": "Ayuda de filtros",
    "filter.options": "Opciones",
    "label.column": "Columna",
    "label.scope": "Alcance",
    "scope.whole": "Casilla",
    "scope.word": "Palabra",
    "scope.phrase": "Frase",
    "scope.wordPhrase": "Palabra/Frase",
    "scope.intent.word": "Busca dentro de una sola palabra; sirve para raíces, prefijos o sufijos.",
    "scope.intent.phrase": "Busca una secuencia de palabras juntas y en orden; sirve para frases o definiciones.",
    "scope.intent.wordPhrase": "Usa Palabra si escribes una palabra y Frase si escribes varias en orden.",
    "scope.intent.whole": "Compara con toda la casilla; sirve cuando el campo completo debe coincidir.",
    "field.grafia.short": "editado",
    "field.paleografia.short": "original",
    "field.traduccion.short": "traducción",
    "field.comentario.short": "comentario",
    "grid.include": "Incluye",
    "grid.exclude": "Excluye",
    "grid.side.toggle": "Cambiar entre incluye y excluye",
    "grid.dragHandle": "Mover este texto a otra casilla",
    "grid.exact": "Exacto",
    "grid.starts": "Empieza",
    "grid.contains": "Contiene",
    "grid.ends": "Termina",
    "action.run": "Ejecutar",
    "action.clear": "Vaciar",
    "nav.search": "Buscar",
    "nav.chips": "Etiquetas",
    "nav.results": "Resultados",
    "chips.empty": "Ningún filtro aplicado todavía.",
    "placeholder.exact.incl": "es exactamente...",
    "placeholder.exact.excl": "no es exactamente...",
    "placeholder.starts.incl": "empieza con...",
    "placeholder.starts.excl": "no empieza con...",
    "placeholder.any.incl": "contiene...",
    "placeholder.any.excl": "no contiene...",
    "placeholder.ends.incl": "termina con...",
    "placeholder.ends.excl": "no termina con...",
    "sources.title": "Fuentes",
    "sources.selection": "Selección",
    "sources.sort": "Orden",
    "sources.fill": "Todas",
    "sources.clear": "Ninguna",
    "sources.orderAlpha": "Ordenar fuentes A-Z",
    "sources.orderAlpha.short": "A-Z",
    "sources.orderYear": "Ordenar fuentes por año",
    "sources.orderYear.short": "Año",
    "regex.title": "Patrones: 6 reglas",
    "rx.wildcards": "Comodines",
    "rx.rule.sequence": "1. Secuencia",
    "rx.sequence.space": "cen seguido de nemi",
    "rx.sequence.before": "cen antes de nemi",
    "rx.sequence.after": "nemi después de cen",
    "rx.sequence.note": "Escribe las partes en el orden que deben aparecer",
    "rx.rule.optional": "2. Opcionalidad",
    "rx.rule.alternatives": "3. Alternativas",
    "rx.rule.quantity": "4. Cantidad",
    "rx.rule.classes": "5. Clases",
    "rx.rule.sameAgain": "6. Mismo otra vez",
    "rx.q1": "1 grafema cualquiera",
    "rx.q2": "exactamente 2 grafemas",
    "rx.star1": "1 o más grafemas",
    "rx.star2": "2 o más grafemas",
    "rx.range": "2 a 4 grafemas",
    "rx.zero.more": "0 o más h",
    "rx.optionality": "Opcionalidad",
    "rx.optional.any": "grafema opcional",
    "rx.optional.literal": "h opcional",
    "rx.optional.space": "espacio opcional",
    "rx.optional.bridge": "→ <em>cennemi</em> / <em>cen nemi</em>",
    "rx.optional.range": "h de 0 a 3 veces",
    "rx.optional.note": "Sin barra vertical = opcional; con barra vertical = alternativas",
    "rx.grapheme.note": "En Editado, Original y Comentario, ? cuenta ch/tz/qu/etc. como un grafema",
    "rx.alternatives": "Alternativas",
    "rx.alt.group": "pato <em>o</em> pata",
    "rx.alt.pipe": "equivalente (nivel superior)",
    "rx.alt.escape": "barra literal",
    "rx.alt.note": "La barra vertical separa opciones",
    "rx.escape.meta": "signos literales",
    "rx.alt.wildcard.after": "c/qu + grafemas",
    "rx.phrase.exact": "frase exacta",
    "rx.templates": "Plantillas C/V",
    "rx.cv.c": "consonante",
    "rx.cv.v": "vocal",
    "rx.cv.n": "nasal (m, n, ñ)",
    "rx.cv.l": "líquida (l, ll, r, rr)",
    "rx.cv.s": "sibilante (s, z, x, tz)",
    "rx.cv.g": "deslizada (y, hu, uh)",
    "rx.cv.p": "oclusiva (p, t, c, ch, tz…)",
    "rx.cv.a": "cualquier letra",
    "rx.cv.repeat": "exactamente 2 bloques cvc",
    "rx.cv.count": "exactamente 3 bloques cvc",
    "rx.cv.pattern": "patrón c‑v‑c",
    "rx.cv.range": "2 a 4 bloques cvc",
    "rx.class.custom": "solo esas letras",
    "rx.negclass": "Clase negada",
    "rx.negclass.desc": "cualquier letra excepto esas",
    "rx.negclass.ex": "excluye vocales y s",
    "rx.cv.note": "El número final repite todo el bloque",
    "rx.containsboth": "Ambas en la misma palabra",
    "rx.both.desc": "la palabra contiene <em>ambas</em>",
    "rx.both.note": "Doble barra <code>||</code> dentro de paréntesis",
    "rx.reduplication": "Reduplicación",
    "rx.redup.simple": "→ <em>papaqui</em>",
    "rx.redup.infix": "→ <em>pahpaqui</em>",
    "rx.redup.marker": "→ <em>pahpaqui</em> por patrón",
    "rx.redup.optionalH": "→ <em>papaqui</em> / <em>pahpaqui</em>",
    "rx.redup.optionalMarker": "→ <em>ahuia</em> / <em>aahuia</em>",
    "rx.redup.note": "{r} duplica el siguiente bloque; (h) permite h opcional",
    "rx.repeat.same.grapheme": "mismo grafema 2 veces",
    "rx.repeat.same.cv": "misma sílaba cv 2 veces",
    "rx.repeat.same.cv3": "misma sílaba cv 3 veces",
    "rx.repeat.same.range": "misma sílaba cv 2 a 3 veces",
    "rx.sameAgain.note": "{r} duplica; {r2}/{r3} repiten lo capturado",
    "pairs.title": "Pares",
    "pairs.description": "Compara formas que comparten base y cambian por sufijo, por ejemplo -i / -a.",
    "pairs.run": "Buscar pares",
    "pairs.clear": "Limpiar",
    "pairs.column": "Columna",
    "pairs.suffixes": "Sufijos",
    "pairs.suffixes.first": "i",
    "pairs.suffixes.second": "a",
    "pairs.suffixes.third": "opcional",
    "pairs.suffixes.fourth": "opcional",
    "pairs.useFilters": "Usar filtros actuales",
    "pairs.wordOnly": "Solo palabras",
    "pairs.summary": "Pares encontrados: {{pairs}} · Filas analizadas: {{rows}}",
    "pairs.loadingIndexes": "Preparando datos para comparar… {{done}} / {{total}}",
    "pairs.scanning": "Comparando filas… {{done}} / {{total}}",
    "pairs.error": "No se pudo completar la comparación. No se muestran resultados parciales. Revisa la conexión y vuelve a buscar pares.",
    "study.loading": "Preparando tarjetas…",
    "study.preparing": "Preparando datos de tarjetas… {{done}} / {{total}}",
    "study.scanning": "Revisando entradas para las tarjetas… {{done}} / {{total}}",
    "study.loadError": "No se pudieron preparar las tarjetas completas. Revisa la conexión e inténtalo de nuevo.",
    "pairs.noResults": "No se encontraron pares.",
    "pairs.header.stem": "Base",
    "pairs.header.a": "Forma en -a",
    "pairs.header.i": "Forma en -i",
    "pairs.header.total": "Total",
    "study.title": "Tarjetas",
    "study.hint": "Crea un mazo desde los resultados actuales; cada tarjeta usa Editado y Traducción.",
    "study.mode": "Modo",
    "study.mode.study": "Estudio",
    "study.mode.exam": "Examen",
    "study.view": "Tarjeta",
    "study.view.flip": "2 caras",
    "study.view.both": "1 cara",
    "study.deck": "Mazo",
    "study.face.flip": "Voltear tarjeta",
    "study.face.next": "Siguiente tarjeta",
    "study.face.zones.flip": "Izquierda: anterior · centro: voltear · derecha: siguiente",
    "study.face.zones.next": "Izquierda: anterior · derecha: siguiente",
    "study.direction": "Dirección",
    "study.direction.nt": "Editado → Traducción",
    "study.direction.tn": "Traducción → Editado",
    "study.theme": "Tema",
    "study.theme.all": "Todos",
    "study.limit": "Cartas",
    "study.limit.choose": "Elegir cantidad",
    "study.useFilters": "Usar resultados actuales",
    "study.build": "Crear mazo",
    "study.rebuild": "Recrear mazo",
    "study.reset": "Reiniciar",
    "study.reveal": "Mostrar",
    "study.flip": "Voltear",
    "study.previous": "Anterior",
    "study.next": "Siguiente",
    "study.fullscreen": "Pantalla completa",
    "study.fullscreen.exit": "Salir pantalla completa",
    "study.again": "Otra vez",
    "study.hard": "Difícil",
    "study.good": "Bien",
    "study.easy": "Fácil",
    "study.empty": "Crea un mazo para empezar.",
    "study.noCards": "No hay tarjetas con lema y traducción en este alcance.",
    "study.done": "Mazo terminado.",
    "study.summary": "Resumen",
    "study.summary.results": "Resultados",
    "study.summary.primary": "Cartas iniciales: {{cards}} · Respuestas: {{answers}}",
    "study.summary.study": "Cartas estudiadas: {{seen}}",
    "study.summary.score": "Bien/Fácil: {{known}} ({{percent}}%) · Repasar: {{review}}",
    "study.summary.detail": "Otra vez: {{again}} · Difícil: {{hard}} · Bien: {{good}} · Fácil: {{easy}}",
    "study.scope": "{{rows}} filas disponibles · {{cards}} tarjetas posibles",
    "study.cardCount": "{{current}}/{{total}}",
    "study.progress.study": "{{seen}} estudiadas",
    "study.progress": "{{seen}} vistas · {{good}} bien · {{again}} repasar",
    "study.sources": "{{sources}} fuentes · {{rows}} filas",
    "study.front.edition": "Editado",
    "study.front.translation": "Traducción",
    "compare.title": "Comparar lema",
    "compare.run": "Comparar",
    "compare.clear": "Limpiar",
    "compare.query.label": "Lema exacto",
    "compare.query.placeholder": "Ej. chihua",
    "compare.scope": "{{selected}}/{{total}} fuentes en alcance",
    "compare.prompt": "Escribe un lema exacto para comparar fuentes.",
    "compare.noSources": "Selecciona al menos una fuente para comparar.",
    "compare.noMatches": "No hay coincidencias exactas para \"{{query}}\" en las fuentes seleccionadas.",
    "compare.suggestions": "Prueba estas variantes exactas:",
    "compare.summary": "Fuentes: {{sources}} · Filas: {{rows}} · Originales únicos: {{originals}} · Traducciones únicas: {{translations}}",
    "compare.singleSource": "Solo 1 fuente en alcance para este lema.",
    "compare.comment.toggle": "Comentario",
    "browse.title": "Relaciones",
    "browse.run": "Explorar",
    "browse.clear": "Limpiar",
    "browse.mode.label": "Modo",
    "browse.mode.shared": "Compartidos por fuentes",
    "browse.mode.attested": "Muy atestiguados",
    "browse.mode.unique": "Únicos de una fuente",
    "browse.mode.divergent": "Traducciones divergentes",
    "browse.threshold.attested": "Fuentes mín.",
    "browse.threshold.divergent": "Trad. mín.",
    "browse.target.label": "Fuente objetivo",
    "browse.target.placeholder": "Elige una fuente",
    "browse.scope": "{{selected}}/{{total}} fuentes en alcance",
    "browse.prompt": "Elige un modo y explora lemas por relación.",
    "browse.noSources": "Selecciona al menos una fuente para explorar relaciones.",
    "browse.shared.requiresSources": "Selecciona al menos 2 fuentes para ver lemas compartidos.",
    "browse.divergent.requiresSources": "Selecciona al menos 2 fuentes para medir divergencia en traducción.",
    "browse.unique.requiresTarget": "Elige una fuente objetivo dentro del alcance actual.",
    "browse.noResults.shared": "No hay lemas compartidos por todas las fuentes seleccionadas.",
    "browse.noResults.attested": "No hay lemas que alcancen ese nivel de atestiguación.",
    "browse.noResults.unique": "No hay lemas únicos para esa fuente dentro del alcance actual.",
    "browse.noResults.divergent": "No hay lemas con ese nivel de divergencia en traducción.",
    "browse.summary": "Lemas: {{lemmas}} · Fuentes en alcance: {{selected}}/{{total}}",
    "browse.badge.sources": "{{count}} fuentes",
    "browse.badge.rows": "{{count}} filas",
    "browse.badge.translations": "{{count}} trads.",
    "browse.meta.sources": "Fuentes: {{sources}}",
    "browse.meta.translations": "Traducciones: {{translations}}",
    "browse.meta.entries": "{{rows}} entradas",
    "browse.meta.counts": "{{sources}} fuentes · {{rows}} filas · {{translations}} traducciones",
    "browse.pagesize.label": "Filas",
    "browse.page": "Pág. {{page}} de {{total}}",
    "site.tagline": "Usa los filtros para encontrar palabras por escritura, traducción o fuente; los resultados aparecen en la tabla de abajo.",
    "about.short": "Acerca de",
    "action.close": "Cerrar",
    "table.dimension.sort": "Orden",
    "sort.none": "Orden automático",
    "sort.direction": "Dirección",
    "about.title": "Acerca de esta base y sus fuentes",
    "about.purpose": "Consulta entradas de náhuatl por escritura, traducción o fuente y compara los resultados.",
    "about.start": "Para empezar, elige una columna, escribe una condición y pulsa Buscar. Selecciona las fuentes que quieres consultar y usa Compartir para guardar el enlace de la búsqueda.",
    "about.original": "Escritura original registrada en la entrada.",
    "about.edition": "Texto estandarizado de la entrada, presentado junto a la escritura original.",
    "about.source": "Identifica la fuente de cada entrada. La lista de fuentes permite decidir cuáles incluir en la búsqueda.",
    "about.sources": "Explorar fuentes",
    "about.repository": "Código del proyecto",
    "table.header.paleografia": "Original",
    "table.header.entry": "Entrada",
    "table.header.grafia": "Editado",
    "table.header.traduccion": "Traducción",
    "table.header.fuente": "Fuente",
    "table.header.comentario": "Comentario",
    "table.rowDetail.open": "Mostrar registro",
    "table.rowDetail.close": "Ocultar registro",
    "table.sort.label": "Aplicar a:",
    "table.sort.all": "Todos los resultados",
    "table.sort.page": "Página actual",
    "table.caption": "Resultados de la base de datos náhuatl",
    "table.status.loading": "Cargando datos…",
    "table.status.error": "No se pudieron cargar los datos. Revisa la conexión y vuelve a intentar.",
    "table.status.none": "Sin registros para mostrar.",
    "table.status.showing": "{{start}}-{{end}} de {{total}}",
    "table.status.fullLoading": "Cargando la base completa…",
    "table.status.lazyLoading": "Cargando índice ligero…",
    "table.status.backendRequired": "Servidor de búsqueda requerido. Usa resources/search_service.py o abre con ?static=1 para modo offline.",
    "table.status.detail.loadingFull": "base completa cargando",
    "table.status.detail.loadingPage": "cargando página",
    "table.status.detail.preview": "vista rápida",
    "table.status.detail.auto": "{{exact}} lemas exactos · {{phrase}} frases",
    "table.status.detail.manual": "{{exact}} lemas exactos · {{phrase}} frases · Manual",
    "table.empty": "No hay datos disponibles.",
    "table.empty.filtered": "Ningún resultado coincide con los filtros activos. Prueba a quitar un filtro, ampliar las fuentes o elegir Libre para ignorar marcas diacríticas.",
    "table.export.filename": "tabla.jpg",
    "table.export.png.filename": "tabla.png",
    "table.export.label": "Exportar",
    "table.export.jpeg": "Página actual (JPG)",
    "table.export.png": "Página actual (PNG)",
    "table.export.csv": "Todos los resultados (CSV)",
    "table.export.csv.filename": "nahuatl.csv",
    "table.export.empty": "No hay resultados para exportar.",
    "table.export.started": "Exportación iniciada",
    "table.export.preparing": "Preparando CSV con la selección al iniciar…",
    "table.export.progress": "Preparando CSV con la selección al iniciar: {{done}} de {{total}} registros.",
    "table.export.cancel": "Cancelar exportación",
    "table.export.cancelled": "Exportación cancelada. No se descargó ningún archivo.",
    "table.export.error": "No se pudo completar la exportación. No se descargó ningún archivo.",
    "field.paleografia": "Original",
    "field.grafia": "Editado",
    "field.traduccion": "Traducción",
    "field.comentario": "Comentario",
    "field.fuente": "Fuente",
    "nav.left": "Mover a la izquierda",
    "nav.right": "Mover a la derecha",
    "action.add": "Añadir",
    "action.update": "Actualizar",
    "lang.toggle": "English",
    "action.share": "Compartir",
    "share.copied": "Enlace copiado",
    "share.sent": "Enlace compartido",
    "share.failed": "No se pudo compartir",
    "share.manual.title": "Enlace para compartir",
    "share.manual.copy": "Copiar enlace",
    "share.manual.close": "Cerrar",
    "share.manual.input": "URL para compartir",
    "share.manual.ready": "Enlace listo para copiar",
    "share.invalidSource": "No se aplicó el enlace: contiene una fuente desconocida. La búsqueda actual no ha cambiado.",
    "copy.cell": "Texto copiado",
    "page.first": "Primera página",
    "page.prev": "Página anterior",
    "page.next": "Página siguiente",
    "page.last": "Última página",
    "sort.by": "Ordenar por",
    "sort.asc": "ascendente",
    "sort.desc": "descendente",
    "label.accent": "Marcas diacríticas",
    "label.logic": "Combinar",
    "accent.group": "Sensibilidad a las marcas diacríticas",
    "accent.sensitive": "Distinguir marcas diacríticas",
    "accent.insensitive": "Ignorar marcas diacríticas",
    "accent.loose": "Libre",
    "accent.strict": "Exacto",
    "logic.and": "Y",
    "logic.or": "O",
    "chips.zone.and": "Y",
    "chips.zone.or": "O",
    "chips.selectAll": "Seleccionar todo",
    "chips.clearSelection": "Deseleccionar",
    "chips.clearAll": "Limpiar todo",
    "chips.deleteSelected": "Eliminar seleccionados",
    "chips.moveToAnd": "Mover a Y",
    "chips.moveToOr": "Mover a O",
    "chips.removeFilter": "Quitar filtro",
    "chips.editFilter": "Editar filtro",
    "chips.selectFilter": "Seleccionar filtro",
    "chips.applied": "Filtros aplicados",
    "chips.scope.whole.code": "C",
    "chips.scope.word.code": "P",
    "chips.scope.phrase.code": "F",
    "chips.scope.wordPhrase.code": "P/F",
    "comentario.expandRow": "Abrir comentario",
    "comentario.collapseRow": "Cerrar comentario",
    "session.new": "Nueva búsqueda",
    "session.close": "Cerrar búsqueda",
    "sort.childHint": "Orden dentro de cada lema",
    "toggle.expandCollapse": "Expandir/Colapsar",
    "card.minimize": "Minimizar",
    "card.maximize": "Maximizar",
    "page.current": "Página actual",
    "page.total": "de {{total}} pág.",
    "comentario.lang": "Idioma del comentario",
    "search.layer.label": "Buscar",
    "search.layer.label": "Buscar capa",
    "search.layer.title": "Buscar en capa de traducción/comentario: Ambas / Revisada / Transcrita",
    "search.layer.normalized": "Revisada",
    "search.layer.source": "Transcrita",
    "search.layer.both": "Ambas",
    "orth.layer.label": "Texto mostrado",
    "orth.layer.title": "Texto mostrado en traducción/comentario: Revisada / Transcrita",
    "orth.layer.normalized": "Revisada",
    "orth.layer.source": "Transcrita",
    "lemma.expandAll": "Expandir/Colapsar lemas",
    "comentario.expandAll": "Expandir/Colapsar comentarios",
    "table.controls": "Controles de resultados",
    "table.dimension.pagination": "Páginas",
    "table.dimension.view": "Vista",
    "table.dimension.display": "Columnas",
    "table.pagesize.label": "Registros por página:",
    "table.pagesize.lemmasLabel": "Lemas por página:",
    "table.pagesize.increase": "Aumentar en 5",
    "table.pagesize.decrease": "Reducir en 5",
    "table.columns": "Columnas",
    "columns.title": "Columnas",
    "columns.reset": "Restablecer",
    "columns.show": "Mostrar",
    "columns.hide": "Ocultar",
    "columns.visible": "Visible",
    "columns.hidden": "Oculta",
    "columns.moveLeft": "Mover a la izquierda",
    "columns.moveRight": "Mover a la derecha",
    "columns.narrower": "Más estrecha",
    "columns.wider": "Más ancha",
    "view.rows": "Filas",
    "view.lemmas": "Lemas",
    "view.lemmas.summary": "{{lemmas}} lemas · {{rows}} filas coincidentes",
    "view.lemmas.empty": "Ningún lema coincide con los filtros.",
    "lemma.dossier.records": "Registros",
    "lemma.dossier.sources": "Fuentes",
    "lemma.dossier.variants": "Variantes originales",
    "lemma.dossier.translations": "Traducciones",
    "lemma.dossier.sourceCoverage": "Cobertura de fuentes",
    "lemma.dossier.none": "Sin datos",
    "lemma.dossier.count": "×{{count}}",
    "lemma.dossier.more": "+{{count}} más",
    "compare.chipLabel": "Comparar"
  },
  en: {
    title: "Nahuatl database",
    subtitle: "Filter and explore five columns with quick filters and a mini-language.",
    "tab.filters": "Filters",
    "tab.sources": "Sources",
    "tab.regex": "Patterns",
    "tab.pairs": "Pairs",
    "tab.study": "Cards",
    "reverse.title": "Guided filters",
    "reverse.hint": "Choose a relationship: which column to search in, and which column to show as the result.",
    "reverse.submit": "Search",
    "reverse.apply": "Apply filter",
    "reverse.includeComment": "Include Comment",
    "reverse.inputLabel": "Text for the objective",
    "reverse.presets": "Column relationships:",
    "reverse.preset.meaning": "How to say an idea",
    "reverse.preset.meaningGoal": "Find words whose translation expresses that concept.",
    "reverse.preset.exactMeaning": "Which entry means exactly this",
    "reverse.preset.exactMeaningGoal": "Narrow to a tighter meaning match.",
    "reverse.preset.phraseMeaning": "What expresses a phrase",
    "reverse.preset.phraseMeaningGoal": "Search for a full phrase or definition in translations.",
    "reverse.preset.nahuatlExact": "Where this Nahuatl word appears",
    "reverse.preset.nahuatlExactGoal": "Confirm an exact normalized form.",
    "reverse.preset.nahuatlStarts": "Which word I am remembering",
    "reverse.preset.nahuatlStartsGoal": "Recover lemmas when you only know the beginning.",
    "reverse.preset.oldSpelling": "What this old spelling is",
    "reverse.preset.oldSpellingGoal": "Connect original spelling to normalized edition.",
    "reverse.preset.notesMention": "Which notes discuss this topic",
    "reverse.preset.notesMentionGoal": "Explore comments and editorial observations.",
    "reverse.preset.qAbbrev": "q^ abbreviations",
    "reverse.preset.qAbbrevGoal": "171 paleographic-abbreviation rows.",
    "reverse.preset.questionOriginal": "Readings with ?",
    "reverse.preset.questionOriginalGoal": "482 uncertain-form rows.",
    "reverse.preset.bracedOriginal": "Readings in { }",
    "reverse.preset.bracedOriginalGoal": "408 preserved-alternate rows.",
    "reverse.preset.bnfAdditions": "BNF 361 additions",
    "reverse.preset.bnfAdditionsGoal": "61 manuscript-layer rows.",
    "reverse.preset.rareUse": "Rare-use C&Z notes",
    "reverse.preset.rareUseGoal": "38 rows marked as rare.",
    "reverse.preset.uncertainNotes": "Uncertain notes",
    "reverse.preset.uncertainNotesGoal": "≈1.7k doubt/probability rows.",
    "reverse.preset.slashOriginal": "With /",
    "reverse.preset.slashOriginalGoal": "307 rows with variants or editorial segments.",
    "reverse.preset.sectionSign": "§ spelling",
    "reverse.preset.sectionSignGoal": "492 rows with special paleographic transcription.",
    "reverse.preset.phSpelling": "ph spelling",
    "reverse.preset.phSpellingGoal": "17 colonial or learned-spelling rows.",
    "reverse.preset.jForms": "Forms with j",
    "reverse.preset.jFormsGoal": "144 loan, name, or modern-spelling rows.",
    "reverse.preset.v94Types": "V94 types",
    "reverse.preset.v94TypesGoal": "12 rows with rare grammatical-type metadata.",
    "reverse.preset.greekLatinNotes": "Greek/Latin",
    "reverse.preset.greekLatinNotesGoal": "99 rows with classical-language notes.",
    "reverse.preset.editorialInterventions": "Interventions",
    "reverse.preset.editorialInterventionsGoal": "782 rows with sic, deletion, addition, or interlinear notes.",
    "reverse.preset.variantLabels": "Variants",
    "reverse.preset.variantLabelsGoal": "≈1.2k rows explicitly labeling variants.",
    "reverse.preset.reduplicatedRoot": "Reduplication",
    "reverse.preset.reduplicatedRootGoal": "Search a root with the +root pattern.",
    "reverse.preset.sameWordPieces": "Two pieces",
    "reverse.preset.sameWordPiecesGoal": "Search two parts inside the same word.",
    "reverse.preset.translationToEdition": "Translation → Edition",
    "reverse.preset.translationToEditionGoal": "Search Translation; show Edition lemmas.",
    "reverse.preset.translationToOriginal": "Translation → Original",
    "reverse.preset.translationToOriginalGoal": "Search Translation; show original spellings.",
    "reverse.preset.translationPhraseToEdition": "Phrase → Edition",
    "reverse.preset.translationPhraseToEditionGoal": "Search a full phrase in Translation.",
    "reverse.preset.editionToTranslation": "Edition → Translation",
    "reverse.preset.editionToTranslationGoal": "Search Edition; show Translation.",
    "reverse.preset.editionToOriginal": "Edition → Original",
    "reverse.preset.editionToOriginalGoal": "Search Edition; show Original.",
    "reverse.preset.originalToEdition": "Original → Edition",
    "reverse.preset.originalToEditionGoal": "Search Original; show Edition lemmas.",
    "reverse.preset.originalToTranslation": "Original → Translation",
    "reverse.preset.originalToTranslationGoal": "Search Original; show Translation.",
    "reverse.preset.commentToEdition": "Comment → Edition",
    "reverse.preset.commentToEditionGoal": "Search Comment; show Edition lemmas.",
    "reverse.preset.editionToSources": "Edition → Sources",
    "reverse.preset.editionToSourcesGoal": "Search Edition; show Source.",
    "reverse.preset.translationToSources": "Translation → Sources",
    "reverse.preset.translationToSourcesGoal": "Search Translation; show Source.",
    "reverse.preset.sourceToEdition": "Source → Edition",
    "reverse.preset.sourceToEditionGoal": "Search Source; show Edition lemmas.",
    "reverse.preset.sourceToTranslation": "Source → Translation",
    "reverse.preset.sourceToTranslationGoal": "Search Source; show Translation.",
    "reverse.preset.commentToSources": "Comment → Source",
    "reverse.preset.commentToSourcesGoal": "Search Comment; show Source.",
    "reverse.objective.meaning": "Objective: start from an idea in translation and see which Nahuatl words cover it.",
    "reverse.objective.exactMeaning": "Objective: isolate entries where the meaning appears as an exact match.",
    "reverse.objective.phraseMeaning": "Objective: find entries that express a full phrase, definition, or explanation.",
    "reverse.objective.nahuatlExact": "Objective: confirm a normalized Nahuatl form and review its sources.",
    "reverse.objective.nahuatlStarts": "Objective: recover possible lemmas when you only remember the beginning.",
    "reverse.objective.oldSpelling": "Objective: identify the normalized edition behind an original or historical spelling.",
    "reverse.objective.notesMention": "Objective: find comments, notes, or sources that mention the topic.",
    "reverse.objective.qAbbrev": "Objective: expand q^ abbreviations in original spelling and compare them to normalized edition (171 rows).",
    "reverse.objective.questionOriginal": "Objective: review ? marks in original spelling, usually paleographic uncertainty (482 rows).",
    "reverse.objective.bracedOriginal": "Objective: review alternate readings preserved in braces in original spelling (408 rows).",
    "reverse.objective.bnfAdditions": "Objective: see additions, interlinear text, or hand notes in BNF 361; combines Source + Comment (61 rows).",
    "reverse.objective.rareUse": "Objective: isolate rare-use notes in Cortés y Zedeño; combines Source + Comment (38 rows).",
    "reverse.objective.uncertainNotes": "Objective: find comments where editors mark doubt, probability, or uncertainty (≈1.7k rows).",
    "reverse.objective.slashOriginal": "Objective: review forms with / in original spelling, usually variants, alternates, or editorial segmentation (307 rows).",
    "reverse.objective.sectionSign": "Objective: review original spellings with §, a special paleographic transcription mark (492 rows).",
    "reverse.objective.phSpelling": "Objective: isolate colonial or learned ph spellings in original spelling (17 rows).",
    "reverse.objective.jForms": "Objective: find normalized forms with j, useful for loans, names, and modern spellings (144 rows).",
    "reverse.objective.v94Types": "Objective: find rare V94 grammatical metadata such as prefix, suffix, article, or vocative (12 rows).",
    "reverse.objective.greekLatinNotes": "Objective: find comments that cite Greek or Latin as a lexicographic-note structure (99 rows).",
    "reverse.objective.editorialInterventions": "Objective: find comments with editorial interventions such as sic, crossed-out, deleted, added, or interlinear text (782 rows).",
    "reverse.objective.variantLabels": "Objective: review comments that explicitly label variants (≈1.2k rows).",
    "reverse.objective.reduplicatedRoot": "Objective: search for a reduplicated root with the mini-language; type the base root and the filter uses +root.",
    "reverse.objective.sameWordPieces": "Objective: search words that contain two pieces at once; type something like teo||tlatol.",
    "reverse.objective.translationToEdition": "Relationship: type a word that appears in Translation; the table shows every associated Edition lemma.",
    "reverse.objective.translationToOriginal": "Relationship: type a word that appears in Translation; the table shows associated Original spellings.",
    "reverse.objective.translationPhraseToEdition": "Relationship: search a phrase in Translation and show Edition lemmas linked to that phrase.",
    "reverse.objective.editionToTranslation": "Relationship: type an Edition lemma; the table shows its documented translations.",
    "reverse.objective.editionToOriginal": "Relationship: type an Edition lemma; the table shows original spellings that record it.",
    "reverse.objective.originalToEdition": "Relationship: type an Original spelling; the table shows the corresponding normalized Edition.",
    "reverse.objective.originalToTranslation": "Relationship: type an Original spelling; the table shows associated translations.",
    "reverse.objective.commentToEdition": "Relationship: type a Comment topic; the table shows Edition lemmas connected to that note.",
    "reverse.objective.editionToSources": "Relationship: type an Edition lemma; the table shows sources that attest it.",
    "reverse.objective.translationToSources": "Relationship: type a Translation word; the table shows sources that contain that meaning.",
    "reverse.objective.sourceToEdition": "Relationship: type a source or part of its name; the table shows Edition lemmas in that source.",
    "reverse.objective.sourceToTranslation": "Relationship: type a source or part of its name; the table shows translations and lemmas from that source.",
    "reverse.objective.commentToSources": "Relationship: type a Comment topic; the table shows sources where that note appears.",
    "reverse.placeholder.meaning": "Type the idea, e.g. water",
    "reverse.placeholder.exactMeaning": "Type the exact meaning",
    "reverse.placeholder.phraseMeaning": "Type the phrase or definition",
    "reverse.placeholder.nahuatlExact": "Type the Nahuatl word",
    "reverse.placeholder.nahuatlStarts": "Type the beginning you remember",
    "reverse.placeholder.oldSpelling": "Type the old spelling",
    "reverse.placeholder.notesMention": "Type the note topic or word",
    "reverse.placeholder.reduplicatedRoot": "Type the root, e.g. tzitz",
    "reverse.placeholder.sameWordPieces": "Type pieces, e.g. teo||tlatol",
    "reverse.placeholder.translationToEdition": "Word in translation, e.g. water",
    "reverse.placeholder.translationToOriginal": "Word in translation, e.g. water",
    "reverse.placeholder.translationPhraseToEdition": "Phrase in translation",
    "reverse.placeholder.editionToTranslation": "Edition lemma, e.g. atl",
    "reverse.placeholder.editionToOriginal": "Edition lemma",
    "reverse.placeholder.originalToEdition": "Original spelling",
    "reverse.placeholder.originalToTranslation": "Original spelling",
    "reverse.placeholder.commentToEdition": "Topic or word in comment",
    "reverse.placeholder.editionToSources": "Edition lemma",
    "reverse.placeholder.translationToSources": "Word in translation",
    "reverse.placeholder.sourceToEdition": "Source or abbreviation, e.g. Molina",
    "reverse.placeholder.sourceToTranslation": "Source or abbreviation, e.g. Molina",
    "reverse.placeholder.commentToSources": "Topic or word in comment",
    "tab.compare": "Compare lemma",
    "tab.browse": "Browse",
    "filter.title": "Filter",
    "filter.help": "Filter help",
    "filter.options": "Options",
    "label.column": "Column",
    "label.scope": "Search as",
    "scope.whole": "Cell",
    "scope.word": "Word",
    "scope.phrase": "Phrase",
    "scope.wordPhrase": "Word/Phrase",
    "scope.intent.word": "Matches inside one word; useful for roots, prefixes, or suffixes.",
    "scope.intent.phrase": "Matches a sequence of words together and in order; useful for phrases or definitions.",
    "scope.intent.wordPhrase": "Uses Word for one word and Phrase for several words in order.",
    "scope.intent.whole": "Compares against the whole cell; useful when the complete field must match.",
    "field.grafia.short": "edition",
    "field.paleografia.short": "original",
    "field.traduccion.short": "translation",
    "field.comentario.short": "comment",
    "grid.include": "Include",
    "grid.exclude": "Exclude",
    "grid.side.toggle": "Switch include/exclude",
    "grid.dragHandle": "Move this text to another box",
    "grid.exact": "Exact",
    "grid.starts": "Starts with",
    "grid.contains": "Contains",
    "grid.ends": "Ends with",
    "action.run": "Run",
    "action.clear": "Clear",
    "nav.search": "Search",
    "nav.chips": "Labels",
    "nav.results": "Results",
    "chips.empty": "No filters applied yet.",
    "placeholder.exact.incl": "is exactly...",
    "placeholder.exact.excl": "is not exactly...",
    "placeholder.starts.incl": "starts with...",
    "placeholder.starts.excl": "does not start with...",
    "placeholder.any.incl": "contains...",
    "placeholder.any.excl": "does not contain...",
    "placeholder.ends.incl": "ends with...",
    "placeholder.ends.excl": "does not end with...",
    "sources.title": "Sources",
    "sources.selection": "Selection",
    "sources.sort": "Order",
    "sources.fill": "All",
    "sources.clear": "None",
    "sources.orderAlpha": "Sort sources A-Z",
    "sources.orderAlpha.short": "A-Z",
    "sources.orderYear": "Sort sources by year",
    "sources.orderYear.short": "Year",
    "regex.title": "Patterns: 6 rules",
    "rx.wildcards": "Wildcards",
    "rx.rule.sequence": "1. Sequence",
    "rx.sequence.space": "cen followed by nemi",
    "rx.sequence.before": "cen before nemi",
    "rx.sequence.after": "nemi after cen",
    "rx.sequence.note": "Write the parts in the order they must appear",
    "rx.rule.optional": "2. Optionality",
    "rx.rule.alternatives": "3. Alternatives",
    "rx.rule.quantity": "4. Quantity",
    "rx.rule.classes": "5. Classes",
    "rx.rule.sameAgain": "6. Same again",
    "rx.q1": "any 1 grapheme",
    "rx.q2": "exactly 2 graphemes",
    "rx.star1": "1 or more graphemes",
    "rx.star2": "2 or more graphemes",
    "rx.range": "2 to 4 graphemes",
    "rx.zero.more": "0 or more h",
    "rx.optionality": "Optionality",
    "rx.optional.any": "optional grapheme",
    "rx.optional.literal": "optional h",
    "rx.optional.space": "optional space",
    "rx.optional.bridge": "→ <em>cennemi</em> / <em>cen nemi</em>",
    "rx.optional.range": "h 0 to 3 times",
    "rx.optional.note": "No vertical bar = optional; vertical bar = alternatives",
    "rx.grapheme.note": "In Editado, Original, and Comment, ? counts ch/tz/qu/etc. as one grapheme",
    "rx.alternatives": "Alternatives",
    "rx.alt.group": "pato <em>or</em> pata",
    "rx.alt.pipe": "equivalent (top level)",
    "rx.alt.escape": "literal pipe",
    "rx.alt.note": "The vertical bar separates options",
    "rx.escape.meta": "literal signs",
    "rx.alt.wildcard.after": "c/qu + graphemes",
    "rx.phrase.exact": "exact phrase",
    "rx.templates": "C/V Templates",
    "rx.cv.c": "consonant",
    "rx.cv.v": "vowel",
    "rx.cv.n": "nasal (m, n, ñ)",
    "rx.cv.l": "liquid (l, ll, r, rr)",
    "rx.cv.s": "sibilant (s, z, x, tz)",
    "rx.cv.g": "glide (y, hu, uh)",
    "rx.cv.p": "stop (p, t, c, ch, tz…)",
    "rx.cv.a": "any letter",
    "rx.cv.repeat": "exactly 2 cvc blocks",
    "rx.cv.count": "exactly 3 cvc blocks",
    "rx.cv.pattern": "c‑v‑c pattern",
    "rx.cv.range": "2 to 4 cvc blocks",
    "rx.class.custom": "only those letters",
    "rx.negclass": "Negated class",
    "rx.negclass.desc": "any letter except those",
    "rx.negclass.ex": "excludes vowels and s",
    "rx.cv.note": "A final number repeats the whole block",
    "rx.containsboth": "Both in same word",
    "rx.both.desc": "word contains <em>both</em>",
    "rx.both.note": "Double pipe <code>||</code> inside parentheses",
    "rx.reduplication": "Reduplication",
    "rx.redup.simple": "→ <em>papaqui</em>",
    "rx.redup.infix": "→ <em>pahpaqui</em>",
    "rx.redup.marker": "→ <em>pahpaqui</em> by pattern",
    "rx.redup.optionalH": "→ <em>papaqui</em> / <em>pahpaqui</em>",
    "rx.redup.optionalMarker": "→ <em>ahuia</em> / <em>aahuia</em>",
    "rx.redup.note": "{r} repeats the next block; (h) allows optional h",
    "rx.repeat.same.grapheme": "same grapheme 2 times",
    "rx.repeat.same.cv": "same cv syllable 2 times",
    "rx.repeat.same.cv3": "same cv syllable 3 times",
    "rx.repeat.same.range": "same cv syllable 2 to 3 times",
    "rx.sameAgain.note": "{r} repeats; {r2}/{r3} repeat the captured part",
    "pairs.title": "Pairs",
    "pairs.description": "Compare forms that share a stem and differ by suffix, such as -i / -a.",
    "pairs.run": "Find pairs",
    "pairs.clear": "Clear",
    "pairs.column": "Column",
    "pairs.suffixes": "Suffixes",
    "pairs.suffixes.first": "i",
    "pairs.suffixes.second": "a",
    "pairs.suffixes.third": "optional",
    "pairs.suffixes.fourth": "optional",
    "pairs.useFilters": "Use current filters",
    "pairs.wordOnly": "Word only",
    "pairs.summary": "Pairs found: {{pairs}} · Rows scanned: {{rows}}",
    "pairs.loadingIndexes": "Preparing comparison data… {{done}} / {{total}}",
    "pairs.scanning": "Comparing rows… {{done}} / {{total}}",
    "pairs.error": "The comparison could not finish. No partial results are shown. Check your connection and find pairs again.",
    "study.loading": "Preparing cards…",
    "study.preparing": "Preparing card data… {{done}} / {{total}}",
    "study.scanning": "Checking entries for cards… {{done}} / {{total}}",
    "study.loadError": "The complete card set could not be prepared. Check your connection and try again.",
    "pairs.noResults": "No pairs found.",
    "pairs.header.stem": "Stem",
    "pairs.header.a": "-a form",
    "pairs.header.i": "-i form",
    "pairs.header.total": "Total",
    "study.title": "Flashcards",
    "study.hint": "Build a deck from the current results; each card uses Edition and Translation.",
    "study.mode": "Mode",
    "study.mode.study": "Study",
    "study.mode.exam": "Exam",
    "study.view": "Card",
    "study.view.flip": "2-sided",
    "study.view.both": "1-sided",
    "study.deck": "Deck",
    "study.face.flip": "Flip card",
    "study.face.next": "Next card",
    "study.face.zones.flip": "Left: previous · center: flip · right: next",
    "study.face.zones.next": "Left: previous · right: next",
    "study.direction": "Direction",
    "study.direction.nt": "Edition → Translation",
    "study.direction.tn": "Translation → Edition",
    "study.theme": "Theme",
    "study.theme.all": "All",
    "study.limit": "Cards",
    "study.limit.choose": "Choose amount",
    "study.useFilters": "Use current results",
    "study.build": "Build deck",
    "study.rebuild": "Rebuild deck",
    "study.reset": "Restart",
    "study.reveal": "Show",
    "study.flip": "Flip",
    "study.previous": "Previous",
    "study.next": "Next",
    "study.fullscreen": "Full screen",
    "study.fullscreen.exit": "Exit full screen",
    "study.again": "Again",
    "study.hard": "Hard",
    "study.good": "Good",
    "study.easy": "Easy",
    "study.empty": "Build a deck to start.",
    "study.noCards": "No cards with both lemma and translation in this scope.",
    "study.done": "Deck finished.",
    "study.summary": "Summary",
    "study.summary.results": "Results",
    "study.summary.primary": "Initial cards: {{cards}} · Answers: {{answers}}",
    "study.summary.study": "Cards studied: {{seen}}",
    "study.summary.score": "Good/Easy: {{known}} ({{percent}}%) · Review: {{review}}",
    "study.summary.detail": "Again: {{again}} · Hard: {{hard}} · Good: {{good}} · Easy: {{easy}}",
    "study.scope": "{{rows}} available rows · {{cards}} possible cards",
    "study.cardCount": "{{current}}/{{total}}",
    "study.progress.study": "{{seen}} studied",
    "study.progress": "{{seen}} views · {{good}} good · {{again}} review",
    "study.sources": "{{sources}} sources · {{rows}} rows",
    "study.front.edition": "Edition",
    "study.front.translation": "Translation",
    "compare.title": "Compare lemma",
    "compare.run": "Compare",
    "compare.clear": "Clear",
    "compare.query.label": "Exact lemma",
    "compare.query.placeholder": "E.g. chihua",
    "compare.scope": "{{selected}}/{{total}} sources in scope",
    "compare.prompt": "Enter an exact lemma to compare sources.",
    "compare.noSources": "Select at least one source to compare.",
    "compare.noMatches": "No exact matches for \"{{query}}\" in the selected sources.",
    "compare.suggestions": "Try these exact variants:",
    "compare.summary": "Sources: {{sources}} · Rows: {{rows}} · Unique originals: {{originals}} · Unique translations: {{translations}}",
    "compare.singleSource": "Only 1 source is in scope for this lemma.",
    "compare.comment.toggle": "Comment",
    "browse.title": "Browse relationships",
    "browse.run": "Browse",
    "browse.clear": "Clear",
    "browse.mode.label": "Mode",
    "browse.mode.shared": "Shared by sources",
    "browse.mode.attested": "Widely attested",
    "browse.mode.unique": "Unique to source",
    "browse.mode.divergent": "Divergent translations",
    "browse.threshold.attested": "Min. sources",
    "browse.threshold.divergent": "Min. trans.",
    "browse.target.label": "Target source",
    "browse.target.placeholder": "Choose a source",
    "browse.scope": "{{selected}}/{{total}} sources in scope",
    "browse.prompt": "Choose a mode and browse lemmas by relationship.",
    "browse.noSources": "Select at least one source to browse relationships.",
    "browse.shared.requiresSources": "Select at least 2 sources to browse shared lemmas.",
    "browse.divergent.requiresSources": "Select at least 2 sources to measure translation divergence.",
    "browse.unique.requiresTarget": "Choose a target source within the current scope.",
    "browse.noResults.shared": "No lemmas are shared by all selected sources.",
    "browse.noResults.attested": "No lemmas reach that attestation threshold.",
    "browse.noResults.unique": "No lemmas are unique to that source within the current scope.",
    "browse.noResults.divergent": "No lemmas reach that translation-divergence threshold.",
    "browse.summary": "Lemmas: {{lemmas}} · Sources in scope: {{selected}}/{{total}}",
    "browse.badge.sources": "{{count}} sources",
    "browse.badge.rows": "{{count}} rows",
    "browse.badge.translations": "{{count}} trans.",
    "browse.meta.sources": "Sources: {{sources}}",
    "browse.meta.translations": "Translations: {{translations}}",
    "browse.meta.entries": "{{rows}} entries",
    "browse.meta.counts": "{{sources}} sources · {{rows}} rows · {{translations}} translations",
    "browse.pagesize.label": "Rows",
    "browse.page": "Page {{page}} of {{total}}",
    "site.tagline": "Use the filters to find words by spelling, translation, or source; results appear in the table below.",
    "about.short": "About",
    "action.close": "Close",
    "table.dimension.sort": "Order",
    "sort.none": "Automatic order",
    "sort.direction": "Direction",
    "about.title": "About this database and its sources",
    "about.purpose": "Look up Nahuatl entries by spelling, translation, or source and compare the results.",
    "about.start": "To begin, choose a column, enter a condition, and press Search. Select the sources you want to consult, then use Share to save the search link.",
    "about.original": "Original spelling recorded in the entry.",
    "about.edition": "Standardized text of the entry, presented alongside the original spelling.",
    "about.source": "Identifies the source of each entry. Use the source list to choose which sources to include in your search.",
    "about.sources": "Explore sources",
    "about.repository": "Project code",
    "table.header.paleografia": "Original",
    "table.header.entry": "Entry",
    "table.header.grafia": "Edition",
    "table.header.traduccion": "Translation",
    "table.header.fuente": "Source",
    "table.header.comentario": "Comment",
    "table.rowDetail.open": "Show record",
    "table.rowDetail.close": "Hide record",
    "table.sort.label": "Apply to:",
    "table.sort.all": "All results",
    "table.sort.page": "Current page",
    "table.caption": "Nahuatl database results",
    "table.status.loading": "Loading data…",
    "table.status.error": "Couldn't load the data. Check the connection and try again.",
    "table.status.none": "No records to show.",
    "table.status.showing": "{{start}}-{{end}} of {{total}}",
    "table.status.fullLoading": "Loading the full database…",
    "table.status.lazyLoading": "Loading lightweight index…",
    "table.status.backendRequired": "Search server required. Use resources/search_service.py or open with ?static=1 for offline mode.",
    "table.status.detail.loadingFull": "full database loading",
    "table.status.detail.loadingPage": "loading page",
    "table.status.detail.preview": "quick preview",
    "table.status.detail.auto": "{{exact}} exact lemmas · {{phrase}} phrases",
    "table.status.detail.manual": "{{exact}} exact lemmas · {{phrase}} phrases · Manual",
    "table.empty": "No data available.",
    "table.empty.filtered": "No rows match the current filters. Try removing a filter, broadening sources, or choosing Free to ignore diacritic marks.",
    "table.export.filename": "table.jpg",
    "table.export.png.filename": "table.png",
    "table.export.label": "Export",
    "table.export.jpeg": "Current page (JPG)",
    "table.export.png": "Current page (PNG)",
    "table.export.csv": "All matching records (CSV)",
    "table.export.csv.filename": "nahuatl.csv",
    "table.export.empty": "Nothing to export.",
    "table.export.started": "Export started",
    "table.export.preparing": "Preparing CSV from the selection at start…",
    "table.export.progress": "Preparing CSV from the selection at start: {{done}} of {{total}} records.",
    "table.export.cancel": "Cancel export",
    "table.export.cancelled": "Export cancelled. No file was downloaded.",
    "table.export.error": "Export could not be completed. No file was downloaded.",
    "field.paleografia": "Original",
    "field.grafia": "Edition",
    "field.traduccion": "Translation",
    "field.comentario": "Comment",
    "field.fuente": "Source",
    "nav.left": "Move left",
    "nav.right": "Move right",
    "action.add": "Add filter",
    "action.update": "Update",
    "lang.toggle": "Español",
    "action.share": "Share",
    "share.copied": "Link copied",
    "share.sent": "Link shared",
    "share.failed": "Couldn't share",
    "share.manual.title": "Share link",
    "share.manual.copy": "Copy link",
    "share.manual.close": "Close",
    "share.manual.input": "Share URL",
    "share.manual.ready": "Link ready to copy",
    "share.invalidSource": "The link was not applied: it contains an unknown source. Your current search has not changed.",
    "copy.cell": "Text copied",
    "page.first": "First page",
    "page.prev": "Previous page",
    "page.next": "Next page",
    "page.last": "Last page",
    "sort.by": "Sort by",
    "sort.asc": "ascending",
    "sort.desc": "descending",
    "label.accent": "Diacritic marks",
    "label.logic": "Combine",
    "accent.group": "Diacritic sensitivity",
    "accent.sensitive": "Match diacritic marks",
    "accent.insensitive": "Ignore diacritic marks",
    "accent.loose": "Free",
    "accent.strict": "Exact",
    "logic.and": "AND",
    "logic.or": "OR",
    "chips.zone.and": "AND",
    "chips.zone.or": "OR",
    "chips.selectAll": "Select all",
    "chips.clearSelection": "Unselect",
    "chips.clearAll": "Clear all",
    "chips.deleteSelected": "Delete selected",
    "chips.moveToAnd": "Move to AND",
    "chips.moveToOr": "Move to OR",
    "chips.removeFilter": "Remove filter",
    "chips.editFilter": "Edit filter",
    "chips.selectFilter": "Select filter",
    "chips.applied": "Applied filters",
    "chips.scope.whole.code": "C",
    "chips.scope.word.code": "W",
    "chips.scope.phrase.code": "P",
    "chips.scope.wordPhrase.code": "W/P",
    "comentario.expandRow": "Open comment",
    "comentario.collapseRow": "Close comment",
    "session.new": "New search",
    "session.close": "Close search",
    "sort.childHint": "Order within each lemma",
    "toggle.expandCollapse": "Expand/Collapse",
    "card.minimize": "Minimize",
    "card.maximize": "Maximize",
    "page.current": "Current page",
    "page.total": "of {{total}} pg.",
    "comentario.lang": "Comment language",
    "search.layer.label": "Search layer",
    "search.layer.title": "Search translation/comment layer: Both / Revised / Transcribed",
    "search.layer.normalized": "Revised",
    "search.layer.source": "Transcribed",
    "search.layer.both": "Both",
    "orth.layer.label": "Displayed text",
    "orth.layer.title": "Displayed translation/comment text: Revised / Transcribed",
    "orth.layer.normalized": "Revised",
    "orth.layer.source": "Transcribed",
    "lemma.expandAll": "Expand/Collapse lemmas",
    "comentario.expandAll": "Expand/Collapse comments",
    "table.controls": "Result controls",
    "table.dimension.pagination": "Pages",
    "table.dimension.view": "View",
    "table.dimension.display": "Columns",
    "table.pagesize.label": "Records per page:",
    "table.pagesize.lemmasLabel": "Lemmas per page:",
    "table.pagesize.increase": "Increase by 5",
    "table.pagesize.decrease": "Decrease by 5",
    "table.columns": "Columns",
    "columns.title": "Columns",
    "columns.reset": "Reset",
    "columns.show": "Show",
    "columns.hide": "Hide",
    "columns.visible": "Visible",
    "columns.hidden": "Hidden",
    "columns.moveLeft": "Move left",
    "columns.moveRight": "Move right",
    "columns.narrower": "Narrower",
    "columns.wider": "Wider",
    "view.rows": "Rows",
    "view.lemmas": "Lemmas",
    "view.lemmas.summary": "{{lemmas}} lemmas · {{rows}} matching rows",
    "view.lemmas.empty": "No lemmas match the current filters.",
    "lemma.dossier.records": "Records",
    "lemma.dossier.sources": "Sources",
    "lemma.dossier.variants": "Original variants",
    "lemma.dossier.translations": "Translations",
    "lemma.dossier.sourceCoverage": "Source coverage",
    "lemma.dossier.none": "No data",
    "lemma.dossier.count": "×{{count}}",
    "lemma.dossier.more": "+{{count}} more",
    "compare.chipLabel": "Compare"
  }
};

let maxDisplayRows = 25;
const pageSizesByView = { rows: 25, lemmas: 25 };
const FILTER_OWNERS = ["f1"];
let groupCounter = 0;
let editingGroupId = null;
let currentCommitLogic = "AND";
let groupOrder = []; // [{id, logic, scopeChoice?}] — preserves chip insertion order

// ── Session state ──────────────────────────────────────────────
let sessionCounter = 1;
let sessions = [{ id: "s1", filters: [], order: [], groupCounter: 0, accentSensitive: false }];
let currentSessionId = "s1";
const selectedChipGroupIds = new Set();

const FIELD_SHORT_BY_LANG = {
  es: {
    "Original": "Orig.",
    "Editado": "Ed.",
    "Traducción": "Trad.",
    "Comentario": "Com.",
  },
  en: {
    "Original": "Orig.",
    "Editado": "Ed.",
    "Traducción": "Tr.",
    "Comentario": "Com.",
  }
};

const AUTO_SCOPE = "wordPhrase";

function fieldShortLabel(field) {
  const dict = FIELD_SHORT_BY_LANG[currentLang] || FIELD_SHORT_BY_LANG.es;
  return dict[field] || FIELD_SHORT_BY_LANG.es[field] || field;
}

function chipScopeCodeForFilter(filter) {
  const scope = normalizeScope(filter.scope || "whole");
  if (scope === "whole") return t("chips.scope.whole.code");
  if (scope === "wordPhrase") return t("chips.scope.wordPhrase.code");
  if (scope === "phrase") return t("chips.scope.phrase.code");
  return t("chips.scope.word.code");
}

function normalizeScopeChoice(scope) {
  return scope === AUTO_SCOPE ? AUTO_SCOPE : normalizeScope(scope);
}

function resolveInputScope(scopeChoice, raw) {
  const normalized = normalizeScopeChoice(scopeChoice);
  if (normalized === AUTO_SCOPE) {
    if (filterValueLooksWordPhraseBridge(raw)) return AUTO_SCOPE;
    return filterValueLooksPhraseLike(raw) ? "phrase" : "word";
  }
  return normalizeScope(normalized);
}

function filterValueLooksWordPhraseBridge(value) {
  return filterValueLooksOptionalSpaceGroup(value);
}

function filterValueLooksOptionalSpaceGroup(value) {
  const raw = String(value || "").trim();
  if (!raw) return false;
  return /(?:^|[^\\])\(\s+\)/.test(raw);
}

function filterValueLooksPhraseLike(value) {
  const raw = String(value || "").trim();
  if (!raw) return false;
  return filterValueLooksMultiWord(raw);
}

function getGroupScopeChoice(groupId, filters = []) {
  const entry = groupOrder.find(group => group.id === groupId);
  if (entry?.scopeChoice === AUTO_SCOPE) return AUTO_SCOPE;
  if (filters.some(filter => filter.scopeChoice === AUTO_SCOPE)) return AUTO_SCOPE;
  const scopes = new Set(filters.map(filter => normalizeScope(filter.scope)));
  if (scopes.size === 1 && scopes.has("whole")) return "whole";
  return AUTO_SCOPE;
}

function chipPartMarkup(filter, display) {
  const scope = chipScopeCodeForFilter(filter);
  const value = compactQuoteValue(display);
  let body;
  if (filter.mode === "starts") body = `${value}+`;
  else if (filter.mode === "any") body = `+${value}+`;
  else if (filter.mode === "ends") body = `+${value}`;
  else body = value;
  return `${filter.negate ? "-" : ""}${scope}(${body})`;
}

function compactQuoteValue(value) {
  const escaped = escapeHtml(String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/_/g, "\\_")
    .replace(/\s+/g, "_"));
  return `'${escaped}'`;
}

const PHONE_VIEWPORT_QUERY = "(max-width: 640px), (orientation: landscape) and (max-width: 980px) and (max-height: 520px)";

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const FUENTE_OWNER = "fuentes";
const REVERSE_OWNER = "reverseOwner";
const REVERSE_PRESETS = {
  translationToEdition: {
    titleKey: "reverse.preset.translationToEdition",
    goalKey: "reverse.preset.translationToEditionGoal",
    field: "Traducción",
    mode: "any",
    scope: "word",
    objectiveKey: "reverse.objective.translationToEdition",
    placeholderKey: "reverse.placeholder.translationToEdition",
    viewMode: "lemmas",
    visibleColumns: ["Editado", "Traducción", "Fuente"],
    commentFields: ["Traducción", "Comentario"]
  },
  translationToOriginal: {
    titleKey: "reverse.preset.translationToOriginal",
    goalKey: "reverse.preset.translationToOriginalGoal",
    field: "Traducción",
    mode: "any",
    scope: "word",
    objectiveKey: "reverse.objective.translationToOriginal",
    placeholderKey: "reverse.placeholder.translationToOriginal",
    viewMode: "rows",
    visibleColumns: ["Original", "Editado", "Traducción", "Fuente"],
    commentFields: ["Traducción", "Comentario"]
  },
  translationToSources: {
    titleKey: "reverse.preset.translationToSources",
    goalKey: "reverse.preset.translationToSourcesGoal",
    field: "Traducción",
    mode: "any",
    scope: "word",
    objectiveKey: "reverse.objective.translationToSources",
    placeholderKey: "reverse.placeholder.translationToSources",
    viewMode: "rows",
    visibleColumns: ["Fuente", "Editado", "Traducción"],
    commentFields: ["Traducción", "Comentario"]
  },
  editionToTranslation: {
    titleKey: "reverse.preset.editionToTranslation",
    goalKey: "reverse.preset.editionToTranslationGoal",
    field: "Editado",
    mode: "exact",
    scope: "word",
    objectiveKey: "reverse.objective.editionToTranslation",
    placeholderKey: "reverse.placeholder.editionToTranslation",
    viewMode: "rows",
    visibleColumns: ["Editado", "Traducción", "Fuente"]
  },
  editionToOriginal: {
    titleKey: "reverse.preset.editionToOriginal",
    goalKey: "reverse.preset.editionToOriginalGoal",
    field: "Editado",
    mode: "exact",
    scope: "word",
    objectiveKey: "reverse.objective.editionToOriginal",
    placeholderKey: "reverse.placeholder.editionToOriginal",
    viewMode: "rows",
    visibleColumns: ["Editado", "Original", "Fuente"]
  },
  editionToSources: {
    titleKey: "reverse.preset.editionToSources",
    goalKey: "reverse.preset.editionToSourcesGoal",
    field: "Editado",
    mode: "exact",
    scope: "word",
    objectiveKey: "reverse.objective.editionToSources",
    placeholderKey: "reverse.placeholder.editionToSources",
    viewMode: "rows",
    visibleColumns: ["Fuente", "Editado", "Traducción"]
  },
  originalToEdition: {
    titleKey: "reverse.preset.originalToEdition",
    goalKey: "reverse.preset.originalToEditionGoal",
    field: "Original",
    mode: "any",
    scope: "word",
    objectiveKey: "reverse.objective.originalToEdition",
    placeholderKey: "reverse.placeholder.originalToEdition",
    viewMode: "lemmas",
    visibleColumns: ["Editado", "Original", "Traducción", "Fuente"]
  },
  originalToTranslation: {
    titleKey: "reverse.preset.originalToTranslation",
    goalKey: "reverse.preset.originalToTranslationGoal",
    field: "Original",
    mode: "any",
    scope: "word",
    objectiveKey: "reverse.objective.originalToTranslation",
    placeholderKey: "reverse.placeholder.originalToTranslation",
    viewMode: "rows",
    visibleColumns: ["Traducción", "Original", "Editado", "Fuente"]
  },
  sourceToEdition: {
    titleKey: "reverse.preset.sourceToEdition",
    goalKey: "reverse.preset.sourceToEditionGoal",
    field: "Fuente",
    mode: "any",
    scope: "whole",
    objectiveKey: "reverse.objective.sourceToEdition",
    placeholderKey: "reverse.placeholder.sourceToEdition",
    viewMode: "lemmas",
    visibleColumns: ["Editado", "Fuente", "Traducción"]
  },
  sourceToTranslation: {
    titleKey: "reverse.preset.sourceToTranslation",
    goalKey: "reverse.preset.sourceToTranslationGoal",
    field: "Fuente",
    mode: "any",
    scope: "whole",
    objectiveKey: "reverse.objective.sourceToTranslation",
    placeholderKey: "reverse.placeholder.sourceToTranslation",
    viewMode: "rows",
    visibleColumns: ["Traducción", "Editado", "Fuente"]
  },
  commentToEdition: {
    titleKey: "reverse.preset.commentToEdition",
    goalKey: "reverse.preset.commentToEditionGoal",
    field: "Comentario",
    mode: "any",
    scope: "whole",
    objectiveKey: "reverse.objective.commentToEdition",
    placeholderKey: "reverse.placeholder.commentToEdition",
    viewMode: "lemmas",
    visibleColumns: ["Editado", "Comentario", "Fuente"]
  },
  commentToSources: {
    titleKey: "reverse.preset.commentToSources",
    goalKey: "reverse.preset.commentToSourcesGoal",
    field: "Comentario",
    mode: "any",
    scope: "whole",
    objectiveKey: "reverse.objective.commentToSources",
    placeholderKey: "reverse.placeholder.commentToSources",
    viewMode: "rows",
    visibleColumns: ["Fuente", "Comentario", "Editado"]
  }
};
let currentReversePreset = "translationToEdition";
const FUENTE_OPTIONS = [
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
  "1759 Paredes",
  "1765 Cortés y Zedeño",
  "1780 Clavijero",
  "1780 ? Bnf_361",
  "17?? Bnf_362",
  "17?? Bnf_362bis",
  "1984 Tzinacapan",
  "2002 Mecayapan",
  "2021 Wimmer",
  "C_M",
  "Docs_México",
  "1992 Karttunen",
  "V94 SNP"
];
const FUENTE_DISPLAY_ALIASES = new Map([
  ["V94 Diccionario Global SNP", "V94 SNP"],
]);
const FUENTE_LEGACY_SLUGS_BY_NAME = new Map([
  ["V94 SNP", ["v94-diccionario-global-snp", "diccionario-global-snp", "snp"]],
]);
const DEFAULT_EXCLUDED_FUENTES = new Set(["1580 CF Index"]);
const DEFAULT_FUENTE_OPTIONS = FUENTE_OPTIONS.filter(name => !DEFAULT_EXCLUDED_FUENTES.has(name));

function canonicalFuenteName(value) {
  const text = String(value ?? "").trim();
  return FUENTE_DISPLAY_ALIASES.get(text) || text;
}

function refreshDefaultFuenteOptions() {
  DEFAULT_FUENTE_OPTIONS.splice(
    0,
    DEFAULT_FUENTE_OPTIONS.length,
    ...FUENTE_OPTIONS.filter(name => !DEFAULT_EXCLUDED_FUENTES.has(name))
  );
}

function sourceSetEquals(set, values) {
  if (!set || set.size !== values.length) return false;
  return values.every(name => set.has(name));
}

function createDefaultFuenteSet() {
  return new Set(DEFAULT_FUENTE_OPTIONS);
}

function isDefaultFuenteSelection(set = selectedFuentes) {
  if (!set || set.size !== DEFAULT_FUENTE_OPTIONS.length) return false;
  return DEFAULT_FUENTE_OPTIONS.every(name => set.has(name));
}

sessions[0].fuentes = createDefaultFuenteSet();
let selectedFuentes = sessions[0].fuentes;
let lastRenderRows = [];
let lastRenderTotal = 0;
let lastFilteredRows = [];
let lastScrollNavChipCount = 0;
let displayOffset = 0;
const pageScrollByOffset = new Map();
let sortKeys = []; // [{field, dir}]
let sortScope = "all"; // "all" | "page"
const hiddenColumns = new Set();
const expandedLemmas = new Set();
const expandedMobileRows = new Set();
const mobileRowById = new Map();
const columnWidths = new Map(DEFAULT_COLUMN_WIDTHS);
const alphaNumCollator = new Intl.Collator("es", { numeric: true, sensitivity: "base" });
const emptyBrowseSeed = (() => {
  try {
    if (globalThis.crypto?.getRandomValues) {
      const bytes = new Uint32Array(1);
      globalThis.crypto.getRandomValues(bytes);
      return bytes[0] >>> 0;
    }
  } catch {}
  return Math.floor(Math.random() * 0x100000000) >>> 0;
})();
let lastFocusedInput = null;
let filterCards = [];
let activeCardIndex = 0;
const expandedComments = new Set();
const expandableComments = new Set();
let currentLang = "es";
let dataLoadFailed = false;
let dataRowsComplete = false;
let dataRowsBootstrapped = false;
let pendingFullDataRefresh = false;
let bootstrapTotalRows = 0;
let fullDataLoadPromise = null;
let fullDataLoadScheduled = false;
let lazyDataManifest = null;
let lazyDataManifestPromise = null;
let lazyMetaRows = null;
let lazyMetaById = new Map();
let lazyMetaPromise = null;
let lazyIndexPromises = new Map();
let lazyLoadedIndexKeys = new Set();
let lazyRowChunkPromises = new Map();
let lazyRowChunkCache = new Map();
let lazyRowChunkPaths = new Map();
let lazyActiveSignature = "";
let lazyActiveMatches = null;
let lazyQueryPromise = null;
let lazyQueryPendingSignature = "";
let lazyQueryFailed = false;
let lazyHydrationToken = 0;
let lazyDisplayRowsById = new Map();
let lazySearchWorker = null;
let lazySearchWorkerUnavailable = false;
let lazyWorkerRequestCounter = 0;
let lazyWorkerPendingRequests = new Map();
let lazyWorkerPendingRequestSignature = "";
let lazyWorkerResult = null;
let lazyWorkerQueryPromise = null;
let searchApiUnavailable = false;
let searchApiPendingRequestSignature = "";
let searchApiQueryPromise = null;
let searchApiResult = null;
let lastPairResults = null;
let lastPairMeta = null;
let studyBaseDeck = [];
let studyDeck = [];
let studyIndex = 0;
let studyAnswerVisible = false;
let studyMode = "study";
let studyViewMode = "flip";
let studyStats = { seen: 0, again: 0, hard: 0, good: 0, easy: 0 };
let studyEmptyMessageKey = "study.empty";
let studyFullscreenFallback = false;
let studyScopeDirty = true;
let studyScopeRequestCounter = 0;
let studyDeckRequestCounter = 0;
let studyPendingBuildSignature = null;
let lastRankingSummary = null;
let tableViewMode = "rows"; // "rows" | "lemmas"
let lastLemmaItems = [];
let lastLemmaPageOffsets = [0];
let lastLemmaItemsArePage = false;
let lastLemmaRowTotal = 0;
let mobileViewportMetricRaf = 0;
let mobileViewportResizeObserver = null;
let mobileViewportBaselineHeight = 0;
let mobileViewportBaselineWidth = 0;
let mobileNavBaselineHeight = 0;
let activeFiltersResizeObserver = null;
let prioritySortCache = new WeakMap();
const FUENTE_ORDER_KEY = "nahuatl-source-order-v1";
let fuenteOrderMode = "title"; // "title" | "year"
let searchLayerMode = "both"; // "both" | "normalized" | "source"
let orthographyLayerMode = "normalized"; // "normalized" | "source"

document.addEventListener("DOMContentLoaded", async () => {
  loadColumnState();
  loadFuenteOrderMode();
  loadSearchLayerMode();
  loadOrthographyLayerMode();
  syncHeaderOrderToTableFields();
  syncFieldPillOrder();
  setupLanguageToggle();
  setupFilterHelpToggle();
  setupCardCollapseControls();
  setupFilterOptionsToggle();
  setupAboutHelp();
  setupAccentToggle();
  setupLogicToggle();
  setupChipsBarDelegation();
  setupActiveFiltersScrollSpace();
  setupSessionBar();
  setupLiveSearch();
  setStatus(t("table.status.loading"));
  document.addEventListener("focusin", e => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
      lastFocusedInput = e.target;
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.closest("#filtersPanel")) return;
    if (!target.matches(".filter-input")) return;
    e.preventDefault();
    submitFilterCardFromKeyboard(target.closest(".filter-card"));
  });
  setupFilterCards();
  initCardNavigation();
  setupTabs();
  setupSortControls();
  setupSortScopeControls();
  updateSortIndicators();
  setupPaginationControls();
  setupPageSizeControls();
  setupColumnControls();
  setupSearchLayerToggle();
  setupOrthographyLayerToggle();
  setupStickyHeaderTable();
  setupComentarioCard();
  setupLemmaToggleAll();
  setupExportButtons();
  setupHorizontalScrollAreas();
  setupResultsDimensions();
  await hydrateSourcesFromApi();
  buildSourceSlugMaps();
  renderFuenteList();
  setupFuenteActions();
  setupPairFinder();
  setupStudyMode();
  setupViewToggle();
  setupEdicionCellClick();
  setupReverseLookup();
  setupShareButton();
  setupLongPressCopy();
  setupSwipeTabs();
  setupMobileViewportMetrics();
  setupKeyboardAvoidance();
  if (shouldRequireBackendSearch()) {
    renderBackendRequiredState();
    hashRouteApplied = true;
    ensureHashChangeListener();
    return;
  }
  const hasInitialRoute = location.hash && location.hash.startsWith("#/");
  if (getSearchApiEndpoint()) {
    const initialState = hasInitialRoute ? parseHashRoute(location.hash) : null;
    hashRouteApplied = true;
    ensureHashChangeListener();
    if (initialState) {
      applyParsedState(initialState);
    } else {
      applyFuenteFilters({ keepOffset: true });
    }
    return;
  }
  const usedBootstrap = renderBootstrapRows();
  if (hasInitialRoute) {
    const initialState = parseHashRoute(location.hash);
    hashRouteApplied = true;
    ensureHashChangeListener();
    if (initialState?.error) showShareRouteError(initialState.error);
    if (initialState && usedBootstrap) {
      applyParsedState(initialState);
    } else {
      queueFullDataRefresh();
    }
  } else if (!usedBootstrap) {
    ensureFullDataLoad();
  } else {
    hashRouteApplied = true;
    ensureHashChangeListener();
    if (!shouldHoldFullDataForUserIntent()) {
      scheduleFullDataLoad();
    }
  }
});

function renderBootstrapRows(options = {}) {
  if (options.skipForRoute) return false;
  const bootstrap = window.NAHUATL_BOOTSTRAP;
  if (!bootstrap || !Array.isArray(bootstrap.rows) || !bootstrap.rows.length) return false;
  const rows = bootstrap.rows.map(row => ({ ...row }));
  setDataRows(rows, {
    complete: false,
    totalRows: Number.isFinite(bootstrap.totalRows) ? bootstrap.totalRows : rows.length
  });
  applyFuenteFilters({ keepOffset: true });
  return true;
}

function setDataRows(rows, options = {}) {
  if (!options.rowsPrepared) rows.forEach(prepareDataRow);
  dataRows = rows;
  dataRowsComplete = !!options.complete;
  dataRowsBootstrapped = !dataRowsComplete && rows.length > 0;
  bootstrapTotalRows = dataRowsBootstrapped ? (options.totalRows || rows.length) : 0;
  mobileRowById.clear();
  buildSourceSlugMaps();
}

function prepareDataRow(row, idx) {
  normalizeRowFieldKeys(row);
  if (row.Fuente != null) row.Fuente = canonicalFuenteName(row.Fuente);
  row._rid = row.record_id || idx;
  row._prio = parsePriority(row.prio);
  row._browseOrder = computeBrowseOrderKey(row.record_id || idx);
  return row;
}

function getDataAssetVersion() {
  let bootstrapVersion = "";
  try {
    const src = document.querySelector('script[src*="data/bootstrap.js"]')?.src || "";
    bootstrapVersion = src ? new URL(src, location.href).searchParams.get("v") || "" : "";
  } catch {}
  return window.NAHUATL_DATA_VERSION
    || window.NAHUATL_BOOTSTRAP?.dataVersion
    || bootstrapVersion
    || APP_ASSET_VERSION;
}

function getDataAssetUrl(dataPath) {
  const dataVersion = getDataAssetVersion();
  const separator = dataPath.includes("?") ? "&" : "?";
  return `${dataPath}${separator}v=${encodeURIComponent(dataVersion)}`;
}

function getFullDataUrl() {
  return getDataAssetUrl("data/data.jsonl.gz");
}

function getLazyDataUrl(relativePath) {
  const clean = String(relativePath || "").replace(/^\/+/, "");
  const path = clean.startsWith("data/") ? clean : `data/${clean}`;
  return getDataAssetUrl(path);
}

function getNavigatorConnection() {
  return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
}

function getPositiveNavigatorNumber(key) {
  const value = Number(navigator[key]);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function isLikelyPhoneViewport() {
  try {
    return window.matchMedia("(pointer: coarse)").matches
      && window.matchMedia(`(max-width: ${FULL_DATA_PHONE_MAX_WIDTH}px)`).matches;
  } catch {
    return (navigator.maxTouchPoints || 0) > 0 && window.innerWidth <= FULL_DATA_PHONE_MAX_WIDTH;
  }
}

function shouldHoldFullDataForUserIntent() {
  const connection = getNavigatorConnection();
  if (connection?.saveData) return true;

  const deviceMemory = getPositiveNavigatorNumber("deviceMemory");
  if (deviceMemory && deviceMemory <= FULL_DATA_LOW_MEMORY_MAX_GB) return true;

  const cores = getPositiveNavigatorNumber("hardwareConcurrency");
  if (cores && cores <= FULL_DATA_LOW_CORE_MAX) return true;

  if (isLikelyPhoneViewport()) return true;

  return false;
}

function scheduleFullDataLoad() {
  if (getSearchApiEndpoint() || !isStaticFallbackMode()) return;
  if (dataRowsComplete || fullDataLoadPromise || fullDataLoadScheduled) return;
  fullDataLoadScheduled = true;
  const startLoad = () => {
    fullDataLoadScheduled = false;
    ensureFullDataLoad();
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(startLoad, { timeout: FULL_DATA_IDLE_TIMEOUT_MS });
  } else {
    window.setTimeout(startLoad, FULL_DATA_IDLE_TIMEOUT_MS);
  }
}

function refreshBootstrappedStatus() {
  if (!dataRowsBootstrapped || dataRowsComplete) return;
  updateTableStatus(lastRenderRows.length, lastRenderTotal);
}

function ensureFullDataLoad() {
  if (getSearchApiEndpoint()) {
    pendingFullDataRefresh = false;
    return Promise.resolve(dataRows);
  }
  if (!isStaticFallbackMode()) {
    renderBackendRequiredState();
    return Promise.resolve(null);
  }
  if (dataRowsComplete) return Promise.resolve(dataRows);
  if (fullDataLoadPromise) return fullDataLoadPromise;

  dataLoadFailed = false;

  const load = loadCompressedJsonlRows(getFullDataUrl())
    .then(rows => {
      handleFullDataLoadSuccess(rows);
      return rows;
    })
    .catch(() => {
      handleFullDataLoadError();
      return null;
    });

  fullDataLoadPromise = load.then(rows => {
    fullDataLoadPromise = null;
    return rows;
  });
  refreshBootstrappedStatus();
  return fullDataLoadPromise;
}

function handleFullDataLoadSuccess(rows) {
  const wasBootstrapped = dataRowsBootstrapped;
  setDataRows(rows, { complete: true, rowsPrepared: true });
  const initialState = parseHashRoute(location.hash);
  if (initialState && !hashRouteApplied) {
    applyParsedState(initialState);
  } else {
    applyFuenteFilters({ keepOffset: wasBootstrapped && !pendingFullDataRefresh });
  }
  pendingFullDataRefresh = false;
  hashRouteApplied = true;
  ensureHashChangeListener();
}

function handleFullDataLoadError() {
  dataLoadFailed = true;
  pendingFullDataRefresh = false;
  if (!dataRowsBootstrapped) {
    dataRows = [];
    setStatus(t("table.status.error"));
    setTableStatusMessage(t("table.status.error"));
  } else {
    setTableStatusMessage(t("table.status.error"));
  }
  renderScrollNavBadges();
  hashRouteApplied = true;
  ensureHashChangeListener();
}

async function ensureLazyDataManifest() {
  if (lazyDataManifest) return lazyDataManifest;
  if (!lazyDataManifestPromise) {
    lazyDataManifestPromise = fetch(getDataAssetUrl(LAZY_DATA_MANIFEST_PATH))
      .then(response => {
        if (!response.ok) throw new Error(`Lazy manifest request failed with ${response.status}`);
        return response.json();
      })
      .then(manifest => {
        lazyDataManifest = manifest;
        lazyRowChunkPaths = new Map((manifest.rowChunks || []).map(chunk => [chunk.id, chunk.path]));
        return manifest;
      });
  }
  return lazyDataManifestPromise;
}

function prepareLazyMetaRow(row, idx) {
  row._rid = row.record_id || idx;
  row._prio = parsePriority(row.prio);
  row._browseOrder = computeBrowseOrderKey(row.record_id || idx);
  row.__lazyMeta = true;
  row.__lazyLayers = row.__lazyLayers || {};
  return row;
}

async function ensureLazyMetaRows() {
  if (lazyMetaRows) return lazyMetaRows;
  if (!lazyMetaPromise) {
    lazyMetaPromise = ensureLazyDataManifest()
      .then(manifest => loadCompressedJsonlRows(getLazyDataUrl(manifest.meta), { prepare: false }))
      .then(rows => {
        lazyMetaById = new Map();
        rows.forEach((row, idx) => {
          prepareLazyMetaRow(row, idx);
          lazyMetaById.set(row.record_id, row);
        });
        lazyMetaRows = rows;
        return rows;
      });
  }
  return lazyMetaPromise;
}

function getLazyIndexManifestEntry(manifest, field, layer) {
  const fieldIndexes = manifest?.indexes?.[field];
  if (!fieldIndexes) return null;
  return fieldIndexes[layer] || fieldIndexes.normalized || null;
}

function getLazyIndexCacheKey(field, layer) {
  return `${field}::${layer}`;
}

async function ensureLazyFieldIndex(field, layer) {
  const normalizedField = normalizeFieldKey(field);
  const effectiveLayer = searchLayerAppliesToField(normalizedField) ? layer : "normalized";
  const key = getLazyIndexCacheKey(normalizedField, effectiveLayer);
  if (lazyLoadedIndexKeys.has(key)) return;
  if (!lazyIndexPromises.has(key)) {
    lazyIndexPromises.set(key, Promise.all([ensureLazyDataManifest(), ensureLazyMetaRows()])
      .then(([manifest]) => {
        const entry = getLazyIndexManifestEntry(manifest, normalizedField, effectiveLayer);
        if (!entry?.path) throw new Error(`Missing lazy index for ${key}`);
        return loadCompressedJsonlRows(getLazyDataUrl(entry.path), { prepare: false });
      })
      .then(rows => {
        rows.forEach(item => {
          const row = lazyMetaById.get(item.record_id);
          if (!row) return;
          row.__lazyLayers = row.__lazyLayers || {};
          const layerMap = row.__lazyLayers[normalizedField] || {};
          layerMap[effectiveLayer] = item.value || "";
          row.__lazyLayers[normalizedField] = layerMap;
          if (effectiveLayer === "normalized" && item.value != null) {
            row[normalizedField] = item.value;
          }
        });
        normalizationCache = new Map();
        lazyLoadedIndexKeys.add(key);
      }));
  }
  return lazyIndexPromises.get(key);
}

function getLazySearchLayersForField(field) {
  const normalizedField = normalizeFieldKey(field);
  if (!searchLayerAppliesToField(normalizedField)) return ["normalized"];
  return getSearchLayerModesForField(normalizedField);
}

function isLazySupportedFilter(filter) {
  if (!filter) return false;
  if (filter.type === "fuenteSet") return true;
  if (filter.type === "reverse" || filter.type === "reversePreset") return false;
  if (filter.type && filter.type !== "filter" && filter.type !== "wordGroup" && filter.type !== "conditionGroup") return false;
  const field = normalizeFieldKey(filter.field);
  if (!field || field === "Fuente") return true;
  return FIELDS_WITH_LAZY_INDEX.has(field);
}

const FIELDS_WITH_LAZY_INDEX = new Set(["Editado", "Original", "Traducción", "Comentario"]);

function collectLazyIndexNeeds(filters = activeFilters) {
  const needs = new Map();
  (filters || []).forEach(filter => {
    if (!filter || filter.type === "fuenteSet") return;
    const fields = Array.isArray(filter.fields) && filter.fields.length
      ? filter.fields
      : [filter.field];
    fields.forEach(item => {
      const field = normalizeFieldKey(item);
      if (!field || field === "Fuente" || !FIELDS_WITH_LAZY_INDEX.has(field)) return;
      const layers = getLazySearchLayersForField(field);
      needs.set(field, new Set([...(needs.get(field) || []), ...layers]));
    });
  });
  return [...needs.entries()].flatMap(([field, layers]) =>
    [...layers].map(layer => ({ field, layer }))
  );
}

function getLazySignatureValue(value) {
  if (value instanceof Set) return [...value].sort();
  if (Array.isArray(value)) return value.map(getLazySignatureValue);
  if (value && typeof value === "object") return value;
  return value;
}

function getLazyQuerySignature() {
  return JSON.stringify({
    filters: activeFilters.map(filter => ({
      type: filter.type || "filter",
      field: filter.field,
      mode: filter.mode,
      value: getLazySignatureValue(filter.value),
      logic: filter.logic,
      negate: !!filter.negate,
      scope: normalizeScope(filter.scope),
      owner: filter.owner || "",
      fields: Array.isArray(filter.fields) ? filter.fields.map(normalizeFieldKey).filter(Boolean) : null,
      expression: filter.expression || null,
      conditions: filter.conditions || null,
      innerLogic: filter.innerLogic || null,
      groupLogic: filter.groupLogic || null,
      modeLogic: filter.modeLogic || null,
    })),
    fuentes: [...selectedFuentes].sort(),
    searchLayerMode,
    tableViewMode,
    oldSpanishMode,
    accentSensitiveMode,
    sortKeys: sortKeys.map(key => ({
      field: normalizeFieldKey(key.field),
      dir: key.dir === "desc" ? "desc" : "asc",
    })).filter(key => key.field),
    sortScope,
  });
}

function getSearchApiEndpoint() {
  try {
    const params = new URLSearchParams(location.search || "");
    const explicit = params.get("searchApi");
    if (explicit) return explicit;
    if (params.get("backend") === "1") return SEARCH_API_DEFAULT_PATH;
    const advertised = document.querySelector('meta[name="nahuatl-search-api"]')?.getAttribute("content") || "";
    if (advertised) return advertised;
  } catch {}
  return "";
}

function endpointForApiPath(apiPath) {
  const endpoint = getSearchApiEndpoint();
  if (!endpoint) return "";
  try {
    const url = new URL(endpoint, location.href);
    if (url.pathname.endsWith("/api/search")) {
      url.pathname = `${url.pathname.slice(0, -"/api/search".length)}${apiPath}`;
    } else {
      url.pathname = apiPath;
    }
    return url.href;
  } catch {
    return endpoint.replace(/\/api\/search$/, apiPath);
  }
}

function getSourcesApiEndpoint() {
  return endpointForApiPath("/api/sources");
}

function isGithubPagesHost() {
  return location.hostname === "github.io" || location.hostname.endsWith(".github.io");
}

function isStaticFallbackMode() {
  if (location.protocol === "file:") return true;
  if (isGithubPagesHost()) return true;
  try {
    const params = new URLSearchParams(location.search || "");
    const staticMode = String(params.get("static") || params.get("offline") || "").toLowerCase();
    return ["1", "true", "yes"].includes(staticMode);
  } catch {}
  return false;
}

function shouldRequireBackendSearch() {
  return !getSearchApiEndpoint() && !isStaticFallbackMode();
}

function shouldUseSearchApiPath() {
  if (searchApiUnavailable || !getSearchApiEndpoint()) return false;
  if (tableViewMode !== "rows" && tableViewMode !== "lemmas") return false;
  return true;
}

function getSearchApiRequestSignature(querySignature = getLazyQuerySignature()) {
  return JSON.stringify({
    endpoint: getSearchApiEndpoint(),
    querySignature,
    offset: displayOffset,
    pageSize: maxDisplayRows,
  });
}

function getSelectedFuenteApiPayload() {
  return selectedFuentes.size === FUENTE_OPTIONS.length ? [] : [...selectedFuentes];
}

function getApiSortPayload() {
  return sortKeys.map(key => ({
    field: normalizeFieldKey(key.field),
    dir: key.dir === "desc" ? "desc" : "asc",
  })).filter(key => key.field);
}

function getSearchApiPayload(requestSignature, querySignature) {
  return {
    requestSignature,
    querySignature,
    filters: getApiFilterPayload(activeFilters),
    fuentes: getSelectedFuenteApiPayload(),
    layer: searchLayerMode,
    viewMode: tableViewMode,
    accentSensitive: accentSensitiveMode,
    oldSpanish: oldSpanishMode,
    sortKeys: getApiSortPayload(),
    sortScope,
    randomizeBrowse: isUnfilteredBrowseState(activeFilters),
    browseSeed: emptyBrowseSeed,
    offset: displayOffset,
    pageSize: maxDisplayRows,
  };
}

async function querySearchApi(payload) {
  const endpoint = getSearchApiEndpoint();
  if (!endpoint) throw new Error("Search API endpoint is not configured.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Search API failed with ${response.status}`);
  }
  return response.json();
}

function replaceFuenteOptions(items) {
  const sourceItems = (items || []).map(item => {
    if (item && typeof item === "object") {
      const rawName = String(item.name || "").trim();
      const name = canonicalFuenteName(rawName);
      const rawSlug = String(item.slug || "").trim();
      return {
        name,
        slug: rawName && rawName !== name ? slugifySourceName(name) : rawSlug
      };
    }
    return { name: canonicalFuenteName(item), slug: "" };
  }).filter(item => item.name);
  const nextNames = [...new Set(sourceItems.map(item => item.name))];
  if (!nextNames.length) return false;
  apiSourceSlugs.clear();
  sourceItems.forEach(item => {
    if (item.slug && !apiSourceSlugs.has(item.name)) {
      apiSourceSlugs.set(item.name, item.slug);
    }
  });
  const previousDefault = DEFAULT_FUENTE_OPTIONS.slice();
  const previousDefaultsBySession = new Map(sessions.map(session => [
    session.id,
    sourceSetEquals(session.fuentes, previousDefault)
  ]));
  FUENTE_OPTIONS.splice(0, FUENTE_OPTIONS.length, ...nextNames);
  refreshDefaultFuenteOptions();
  const valid = new Set(FUENTE_OPTIONS);
  sessions.forEach(session => {
    if (previousDefaultsBySession.get(session.id)) {
      session.fuentes = createDefaultFuenteSet();
      return;
    }
    session.fuentes = new Set([...session.fuentes].filter(name => valid.has(name)));
  });
  const currentSession = sessions.find(session => session.id === currentSessionId);
  selectedFuentes = currentSession?.fuentes || createDefaultFuenteSet();
  return true;
}

async function hydrateSourcesFromApi() {
  const endpoint = getSourcesApiEndpoint();
  if (!endpoint) return false;
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timeoutId = controller ? window.setTimeout(() => controller.abort(), 5000) : null;
  try {
    const response = await fetch(endpoint, {
      method: "GET",
      headers: { "accept": "application/json" },
      cache: "no-store",
      signal: controller?.signal
    });
    if (!response.ok) throw new Error(`Source API failed with ${response.status}`);
    const result = await response.json();
    const sources = Array.isArray(result.sources) ? result.sources : [];
    return replaceFuenteOptions(sources);
  } catch (err) {
    console.warn("Source API failed; using static source list.", err);
    return false;
  } finally {
    if (timeoutId) window.clearTimeout(timeoutId);
  }
}

function getLemmaDetailApiEndpoint() {
  return endpointForApiPath("/api/lemma");
}

function shouldUseLemmaDetailApi(item) {
  return !!getSearchApiEndpoint() && item?.detailRowsIncluded === false;
}

function getLemmaDetailApiPayload(lemma) {
  return {
    lemma,
    filters: getApiFilterPayload(activeFilters),
    fuentes: getSelectedFuenteApiPayload(),
    layer: searchLayerMode,
    accentSensitive: accentSensitiveMode,
    oldSpanish: oldSpanishMode,
    sortKeys: getApiSortPayload(),
    sortScope,
  };
}

async function queryLemmaDetailApi(payload) {
  const endpoint = getLemmaDetailApiEndpoint();
  if (!endpoint) throw new Error("Lemma detail API endpoint is not configured.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Lemma detail API failed with ${response.status}`);
  }
  return response.json();
}

function getPairFinderApiEndpoint() {
  return endpointForApiPath("/api/pairs");
}

function shouldUsePairFinderApi(useFilters) {
  return !!getSearchApiEndpoint();
}

function getPairFinderApiPayload({ useFilters, wordOnly, suffixConfig, column }) {
  return {
    filters: useFilters ? getApiFilterPayload(activeFilters) : [],
    fuentes: useFilters ? getSelectedFuenteApiPayload() : [],
    layer: searchLayerMode,
    accentSensitive: accentSensitiveMode,
    oldSpanish: oldSpanishMode,
    column: normalizeFieldKey(column) || "Editado",
    wordOnly,
    suffixes: {
      first: suffixConfig.first.raw,
      second: suffixConfig.second.raw,
      third: suffixConfig.third.raw,
      fourth: suffixConfig.fourth.raw,
    },
  };
}

async function queryPairFinderApi(payload) {
  const endpoint = getPairFinderApiEndpoint();
  if (!endpoint) throw new Error("Pair finder API endpoint is not configured.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Pair finder API failed with ${response.status}`);
  }
  return response.json();
}

function getStudyApiEndpoint() {
  return endpointForApiPath("/api/study");
}

function shouldUseStudyApi(useCurrent) {
  return !!getSearchApiEndpoint();
}

function getApiFilterPayload(filters = activeFilters) {
  return filters
    .filter(filter => filter.type !== "fuenteSet")
    .map(filter => ({
      type: filter.type || "filter",
      field: normalizeFieldKey(filter.field),
      mode: filter.mode,
      value: typeof filter.value === "string" ? filter.value : "",
      logic: String(filter.logic || "AND").toUpperCase() === "OR" ? "OR" : "AND",
      negate: !!filter.negate,
      scope: normalizeScope(filter.scope),
      wordGroupId: filter.wordGroupId || null,
      fields: Array.isArray(filter.fields) ? filter.fields.map(normalizeFieldKey).filter(Boolean) : null,
      expression: filter.expression || null,
      conditions: filter.conditions || null,
      innerLogic: filter.innerLogic || null,
      groupLogic: filter.groupLogic || null,
      modeLogic: filter.modeLogic || null,
    }));
}

function getStudyThemeApiTerms() {
  const theme = getStudyThemePreset();
  if (!theme) return [];
  return getStudyThemeTerms(theme).map(item => ({
    term: item.term,
    exact: !!item.exact,
  }));
}

function getStudyApiPayload({ useCurrent, limit, scopeOnly = false }) {
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : getStudyLimit();
  return {
    filters: useCurrent ? getApiFilterPayload(activeFilters) : [],
    fuentes: getSelectedFuenteApiPayload(),
    layer: searchLayerMode,
    accentSensitive: accentSensitiveMode,
    oldSpanish: oldSpanishMode,
    direction: getStudyDirection(),
    themeTerms: getStudyThemeApiTerms(),
    limit: safeLimit,
    sampleLimit: safeLimit,
    maxRows: Math.min(Math.max(safeLimit * 12, 400), 2500),
    rowsPerGroup: 8,
    seed: 42,
    alpha: 0.5,
    smoothing: 5,
    maxPrio: getStudyMaxPrio(),
    scopeOnly,
  };
}

async function queryStudyApi(payload) {
  const endpoint = getStudyApiEndpoint();
  if (!endpoint) throw new Error("Study API endpoint is not configured.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Study API failed with ${response.status}`);
  }
  return response.json();
}

function getExportApiEndpoint() {
  return endpointForApiPath("/api/export");
}

function shouldUseExportApi() {
  return !!getSearchApiEndpoint();
}

function getExportApiPayload() {
  const columns = getExportColumns();
  return {
    filters: getApiFilterPayload(activeFilters),
    fuentes: getSelectedFuenteApiPayload(),
    layer: searchLayerMode,
    displayLayer: orthographyLayerMode,
    accentSensitive: accentSensitiveMode,
    oldSpanish: oldSpanishMode,
    sortKeys: getApiSortPayload(),
    sortScope,
    randomizeBrowse: isUnfilteredBrowseState(activeFilters),
    browseSeed: emptyBrowseSeed,
    columns: columns.map(field => field.key),
    labels: columns.map(getExportColumnLabel),
  };
}

async function queryExportApi(payload, signal) {
  const endpoint = getExportApiEndpoint();
  if (!endpoint) throw new Error("Export API endpoint is not configured.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
  if (!response.ok) {
    throw new Error(`Export API failed with ${response.status}`);
  }
  return response.text();
}

function queueSearchApiQuery(querySignature, requestSignature, options = {}) {
  if (selectedFuentes.size === 0) return;
  if (searchApiQueryPromise) {
    if (searchApiPendingRequestSignature === requestSignature) return;
    searchApiQueryPromise.finally(() => {
      if (getSearchApiRequestSignature(querySignature) === requestSignature) {
        queueSearchApiQuery(querySignature, requestSignature, options);
      }
    });
    return;
  }

  searchApiPendingRequestSignature = requestSignature;
  pendingFullDataRefresh = true;
  setTableStatusMessage(t("table.status.lazyLoading"));
  updateScrollNavBadges({ resultCount: lastRenderTotal || bootstrapTotalRows });
  searchApiQueryPromise = querySearchApi(getSearchApiPayload(requestSignature, querySignature))
    .then(result => {
      pendingFullDataRefresh = false;
      searchApiPendingRequestSignature = "";
      searchApiQueryPromise = null;
      searchApiResult = {
        ...result,
        requestSignature,
        querySignature,
      };
      applyFilters(false, { ...options, keepOffset: true });
    })
    .catch(err => {
      pendingFullDataRefresh = false;
      searchApiPendingRequestSignature = "";
      searchApiQueryPromise = null;
      if (getSearchApiRequestSignature(querySignature) !== requestSignature) {
        return;
      }
      if (selectedFuentes.size === 0) {
        applyFilters(false, { ...options, keepOffset: true });
        return;
      }
      console.warn("Search API failed.", err);
      renderSearchApiUnavailableState({ ...options, keepOffset: true });
    });
}

function applySearchApiResult(result, options = {}) {
  if (!result || result.requestSignature !== getSearchApiRequestSignature(result.querySignature)) {
    return false;
  }
  const total = Number(result.total) || 0;
  if (displayOffset >= total && total > 0) {
    displayOffset = Math.max(0, Math.ceil(total / maxDisplayRows) - 1) * maxDisplayRows;
    searchApiResult = null;
    const querySignature = getLazyQuerySignature();
    queueSearchApiQuery(querySignature, getSearchApiRequestSignature(querySignature), options);
    return true;
  }

  if (result.viewMode === "lemmas" || tableViewMode === "lemmas") {
    const lemmaItems = Array.isArray(result.lemmaItems) ? result.lemmaItems.map(item => ({
      ...item,
      rows: Array.isArray(item.rows) ? item.rows.map(prepareDataRow) : [],
      detailRowsIncluded: item.detailRowsIncluded !== false,
      detailRowsLoaded: item.detailRowsIncluded !== false && Array.isArray(item.rows),
      sources: Array.isArray(item.sources) ? item.sources : [],
      translationClusters: Array.isArray(item.translationClusters) ? item.translationClusters : [],
    })) : [];
    lazyActiveSignature = result.querySignature || getLazyQuerySignature();
    lazyActiveMatches = null;
    lastFilteredRows = [];
    lastRenderRows = [];
    lastLemmaItems = lemmaItems;
    lastLemmaItemsArePage = true;
    lastLemmaRowTotal = Number(result.rowTotal) || 0;
    lastLemmaPageOffsets = computeLemmaPageOffsetsForTotal(total, maxDisplayRows);
    lastRenderTotal = total;
    lastRankingSummary = null;
    renderTable([], total);
    updateSortIndicators();
    restoreScroll(options);
    renderActiveFilterChips();
    requestStudyScopeUpdate();
    updateUrlHash();
    return true;
  }

  const rows = Array.isArray(result.rows) ? result.rows.map(prepareDataRow) : [];
  lazyActiveSignature = result.querySignature || getLazyQuerySignature();
  lazyActiveMatches = null;
  lastLemmaItemsArePage = false;
  lastLemmaRowTotal = 0;
  lastFilteredRows = rows.slice();
  lastRenderRows = rows.slice();
  lastRenderTotal = total;
  lastRankingSummary = null;
  renderTable(rows, total);
  updateSortIndicators();
  restoreScroll(options);
  renderActiveFilterChips();
  requestStudyScopeUpdate();
  updateUrlHash();
  return true;
}

function renderSearchApiUnavailableState(options = {}) {
  lazyActiveMatches = null;
  lastFilteredRows = [];
  lastRenderRows = [];
  lastRenderTotal = 0;
  lastLemmaItems = [];
  lastLemmaItemsArePage = false;
  lastLemmaRowTotal = 0;
  lastLemmaPageOffsets = [0];
  lastRankingSummary = null;
  renderTable([], 0);
  updateSortIndicators();
  restoreScroll(options);
  renderActiveFilterChips();
  setTableStatusMessage(t("table.status.error"));
  updateScrollNavBadges({ resultCount: 0 });
  requestStudyScopeUpdate();
  updateUrlHash();
}

function renderBackendRequiredState(options = {}) {
  pendingFullDataRefresh = false;
  lazyActiveMatches = null;
  lastFilteredRows = [];
  lastRenderRows = [];
  lastRenderTotal = 0;
  lastLemmaItems = [];
  lastLemmaItemsArePage = false;
  lastLemmaRowTotal = 0;
  lastLemmaPageOffsets = [0];
  lastRankingSummary = null;
  renderTable([], 0);
  updateSortIndicators();
  restoreScroll(options);
  renderActiveFilterChips();
  setTableStatusMessage(t("table.status.backendRequired"));
  updateScrollNavBadges({ resultCount: 0 });
  requestStudyScopeUpdate();
}

function shouldUseLazyQueryPath() {
  if (getSearchApiEndpoint() || !isStaticFallbackMode()) return false;
  if (dataRowsComplete || lazyQueryFailed) return false;
  if (tableViewMode !== "rows") return false;
  if (sortKeys.length) return false;
  if (!dataRowsBootstrapped && !lazyMetaRows) return false;
  if (!activeFilters.every(isLazySupportedFilter)) return false;
  const hasUserFilters = hasActiveFilterChips(activeFilters);
  if (shouldHoldFullDataForUserIntent()) {
    const canUseBootstrapFirstPage =
      dataRowsBootstrapped &&
      !hasUserFilters &&
      isDefaultFuenteSelection() &&
      displayOffset === 0 &&
      maxDisplayRows <= dataRows.length;
    return !canUseBootstrapFirstPage;
  }
  if (displayOffset >= dataRows.length) return true;
  if (!isDefaultFuenteSelection()) return true;
  return hasUserFilters;
}

function ensureLazySearchWorker() {
  if (lazySearchWorkerUnavailable) return null;
  if (lazySearchWorker) return lazySearchWorker;
  if (typeof Worker === "undefined") {
    lazySearchWorkerUnavailable = true;
    return null;
  }
  try {
    lazySearchWorker = new Worker(versionedAssetUrl("search-worker.js"));
    lazySearchWorker.addEventListener("message", event => {
      const msg = event.data || {};
      const pending = lazyWorkerPendingRequests.get(msg.id);
      if (!pending) return;
      lazyWorkerPendingRequests.delete(msg.id);
      if (msg.type === "result") pending.resolve(msg.result);
      else pending.reject(new Error(msg.error || "Lazy search worker failed."));
    });
    lazySearchWorker.addEventListener("error", event => {
      const error = new Error(event.message || "Lazy search worker failed.");
      lazySearchWorkerUnavailable = true;
      lazySearchWorker = null;
      lazyWorkerPendingRequests.forEach(pending => pending.reject(error));
      lazyWorkerPendingRequests.clear();
    });
  } catch {
    lazySearchWorkerUnavailable = true;
    lazySearchWorker = null;
  }
  return lazySearchWorker;
}

function shouldUseLazyWorkerPath() {
  return !lazySearchWorkerUnavailable && typeof Worker !== "undefined";
}

function getLazyPageRequestSignature(querySignature = getLazyQuerySignature()) {
  return JSON.stringify({
    querySignature,
    offset: displayOffset,
    pageSize: maxDisplayRows,
    assetVersion: getDataAssetVersion(),
    browseSeed: emptyBrowseSeed,
  });
}

function queryLazySearchWorker(payload) {
  const worker = ensureLazySearchWorker();
  if (!worker) return Promise.reject(new Error("Lazy search worker unavailable."));
  const id = ++lazyWorkerRequestCounter;
  worker.postMessage({ type: "query", id, payload });
  return new Promise((resolve, reject) => {
    lazyWorkerPendingRequests.set(id, { resolve, reject });
  });
}

function queueLazyWorkerQuery(querySignature, requestSignature, options = {}) {
  if (selectedFuentes.size === 0) return;
  if (lazyWorkerQueryPromise) {
    if (lazyWorkerPendingRequestSignature === requestSignature) return;
    lazyWorkerQueryPromise.finally(() => {
      if (getLazyPageRequestSignature(querySignature) === requestSignature) {
        queueLazyWorkerQuery(querySignature, requestSignature, options);
      }
    });
    return;
  }

  lazyWorkerPendingRequestSignature = requestSignature;
  pendingFullDataRefresh = true;
  setTableStatusMessage(t("table.status.lazyLoading"));
  updateScrollNavBadges({ resultCount: lastRenderTotal || bootstrapTotalRows });
  lazyWorkerQueryPromise = queryLazySearchWorker({
    requestSignature,
    querySignature,
    activeFilters,
    searchLayerMode,
    oldSpanishMode,
    accentSensitiveMode,
    offset: displayOffset,
    pageSize: maxDisplayRows,
    assetVersion: getDataAssetVersion(),
    emptyBrowseSeed,
    randomizeBrowse: isUnfilteredBrowseState(activeFilters),
  })
    .then(result => {
      pendingFullDataRefresh = false;
      lazyWorkerPendingRequestSignature = "";
      lazyWorkerQueryPromise = null;
      lazyWorkerResult = result;
      applyFilters(false, { ...options, keepOffset: true });
    })
    .catch(err => {
      pendingFullDataRefresh = false;
      lazyWorkerPendingRequestSignature = "";
      lazyWorkerQueryPromise = null;
      if (getLazyPageRequestSignature(querySignature) !== requestSignature) {
        applyFilters(false, { ...options, keepOffset: true });
        return;
      }
      console.warn("Lazy worker search failed; falling back to main-thread lazy search.", err);
      lazySearchWorkerUnavailable = true;
      lazySearchWorker = null;
      applyFilters(false, { ...options, keepOffset: true });
    });
}

function applyLazyWorkerResult(result, options = {}) {
  if (!result || result.requestSignature !== getLazyPageRequestSignature(result.querySignature)) {
    return false;
  }
  const total = Number(result.total) || 0;
  if (displayOffset >= total && total > 0) {
    displayOffset = Math.max(0, Math.ceil(total / maxDisplayRows) - 1) * maxDisplayRows;
    lazyWorkerResult = null;
    const querySignature = getLazyQuerySignature();
    queueLazyWorkerQuery(querySignature, getLazyPageRequestSignature(querySignature), options);
    return true;
  }

  const rows = Array.isArray(result.rows) ? result.rows : [];
  lazyActiveSignature = result.querySignature || getLazyQuerySignature();
  lazyActiveMatches = null;
  lastFilteredRows = rows.slice();
  lastRenderRows = rows.slice();
  lastRenderTotal = total;
  lastRankingSummary = result.ranking
    ? t(result.ranking.manual ? "table.status.detail.manual" : "table.status.detail.auto", {
      exact: Number(result.ranking.exact) || 0,
      phrase: Number(result.ranking.phrase) || 0,
    })
    : null;
  renderTable(rows, total);
  hydrateLazyRowsForPage(rows, total, options).catch(err => {
    console.warn("Lazy page hydration failed.", err);
  });
  updateSortIndicators();
  restoreScroll(options);
  renderActiveFilterChips();
  requestStudyScopeUpdate();
  updateUrlHash();
  return true;
}

function queueLazyQueryRefresh(signature, options = {}) {
  if (lazyQueryPromise) {
    if (lazyQueryPendingSignature === signature) return;
    lazyQueryPromise.finally(() => {
      if (getLazyQuerySignature() === signature && lazyActiveSignature !== signature) {
        queueLazyQueryRefresh(signature, options);
      }
    });
    return;
  }
  if (!lazyQueryPromise) {
    lazyQueryPendingSignature = signature;
    pendingFullDataRefresh = true;
    setTableStatusMessage(t("table.status.lazyLoading"));
    updateScrollNavBadges({ resultCount: bootstrapTotalRows || lastRenderTotal });
    lazyQueryPromise = buildLazyQueryMatches(signature)
      .then(matches => {
        lazyActiveSignature = signature;
        lazyActiveMatches = matches;
        pendingFullDataRefresh = false;
        lazyQueryPromise = null;
        lazyQueryPendingSignature = "";
        applyFilters(false, { ...options, keepOffset: true });
      })
      .catch(err => {
        pendingFullDataRefresh = false;
        lazyQueryPromise = null;
        lazyQueryPendingSignature = "";
        if (getLazyQuerySignature() !== signature) {
          applyFilters(false, { ...options, keepOffset: true });
          return;
        }
        console.warn("Lazy search failed; falling back to full data.", err);
        lazyQueryFailed = true;
        queueFullDataRefresh();
      });
  }
}

async function buildLazyQueryMatches(signature) {
  await ensureLazyMetaRows();
  const needs = collectLazyIndexNeeds(activeFilters);
  await Promise.all(needs.map(need => ensureLazyFieldIndex(need.field, need.layer)));
  if (signature !== getLazyQuerySignature()) {
    throw new Error("Lazy query changed while indexes were loading.");
  }
  if (!activeFilters.length) return lazyMetaRows.slice();
  buildEvalContext();
  return lazyMetaRows.filter(row => evaluateTextFilters(row));
}

function getLazyPageHydrationSignature(rows, totalCount) {
  const ids = rows.map(row => row.record_id || row._rid || "").join("|");
  return `${lazyActiveSignature}::${displayOffset}::${totalCount}::${ids}`;
}

async function loadLazyRowChunk(chunkId) {
  if (!chunkId) return [];
  if (lazyRowChunkCache.has(chunkId)) return lazyRowChunkCache.get(chunkId);
  if (!lazyRowChunkPromises.has(chunkId)) {
    lazyRowChunkPromises.set(chunkId, ensureLazyDataManifest()
      .then(() => {
        const path = lazyRowChunkPaths.get(chunkId);
        if (!path) throw new Error(`Missing lazy row chunk ${chunkId}`);
        return loadCompressedJsonlRows(getLazyDataUrl(path));
      })
      .then(rows => {
        lazyRowChunkCache.set(chunkId, rows);
        rows.forEach(row => {
          const id = row.record_id || row._rid;
          if (id) lazyDisplayRowsById.set(id, row);
        });
        return rows;
      }));
  }
  return lazyRowChunkPromises.get(chunkId);
}

async function hydrateLazyRowsForPage(rows, totalCount, options = {}) {
  if (!rows.length || !rows.some(row => row.__lazyMeta)) return;
  const token = ++lazyHydrationToken;
  const signature = getLazyPageHydrationSignature(rows, totalCount);
  const chunks = [...new Set(rows.map(row => row._lazyChunk).filter(Boolean))];
  setTableStatusMessage(t("table.status.showing", {
    start: Math.min(displayOffset + 1, totalCount || 0),
    end: Math.min(displayOffset + rows.length, totalCount || 0),
    total: totalCount
  }), t("table.status.detail.loadingPage"));
  await Promise.all(chunks.map(loadLazyRowChunk));
  if (token !== lazyHydrationToken) return;
  if (signature !== getLazyPageHydrationSignature(rows, totalCount)) return;
  const hydrated = rows.map(row => lazyDisplayRowsById.get(row.record_id) || row);
  lastRenderRows = hydrated.slice();
  renderTable(hydrated, totalCount);
  restoreScroll(options);
}

async function loadCompressedJsonlRows(url, options = {}) {
  const response = await fetch(url, { signal: options.signal });
  if (!response.ok) {
    throw new Error(`Data request failed with ${response.status}`);
  }
  if (!response.body) {
    return parseJsonlText(await response.text(), options);
  }

  let stream = response.body;
  const responseUrl = new URL(response.url || url, location.href);
  const isGzipFile = /\.gz$/i.test(responseUrl.pathname);
  const browserAlreadyInflated = /\bgzip\b/i.test(response.headers.get("content-encoding") || "");
  if (isGzipFile && !browserAlreadyInflated) {
    if (!("DecompressionStream" in window)) {
      throw new Error("This browser cannot decompress the data stream.");
    }
    stream = stream.pipeThrough(new DecompressionStream("gzip"));
  }

  const reader = stream.getReader();
  const decoder = new TextDecoder();
  const rows = [];
  let carry = "";
  let parsedSinceYield = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    carry += decoder.decode(value, { stream: true });
    const lines = carry.split("\n");
    carry = lines.pop() || "";
    for (const line of lines) {
      if (!line) continue;
      const row = JSON.parse(line);
      if (options.prepare !== false) prepareDataRow(row, rows.length);
      rows.push(row);
      parsedSinceYield += 1;
      if (parsedSinceYield >= 5000) {
        parsedSinceYield = 0;
        await yieldToMainThread();
      }
    }
  }
  carry += decoder.decode();
  if (carry.trim()) {
    const row = JSON.parse(carry);
    if (options.prepare !== false) prepareDataRow(row, rows.length);
    rows.push(row);
  }
  return rows;
}

function parseJsonlText(text, options = {}) {
  const rows = [];
  const lines = text.split("\n");
  for (const line of lines) {
    if (!line) continue;
    const row = JSON.parse(line);
    if (options.prepare !== false) prepareDataRow(row, rows.length);
    rows.push(row);
  }
  return rows;
}

function yieldToMainThread() {
  return new Promise(resolve => setTimeout(resolve, 0));
}

function syncActiveFiltersScrollSpace() {
  const shell = document.querySelector(".app-shell");
  const bar = document.getElementById("activeFiltersBar");
  if (!shell || !bar) return;
  if (bar.classList.contains("active-filters-bar--empty") || window.getComputedStyle(bar).display === "none") {
    shell.style.setProperty("--active-filters-scroll-space", "0px");
    return;
  }
  const shellStyle = window.getComputedStyle(shell);
  const gap = Number.parseFloat(shellStyle.rowGap || shellStyle.gap) || 0;
  const height = Math.ceil(bar.getBoundingClientRect().height + gap);
  shell.style.setProperty("--active-filters-scroll-space", `${Math.max(0, height)}px`);
}

function setupActiveFiltersScrollSpace() {
  syncActiveFiltersScrollSpace();
  window.addEventListener("resize", syncActiveFiltersScrollSpace);
  const bar = document.getElementById("activeFiltersBar");
  if (bar && "ResizeObserver" in window) {
    activeFiltersResizeObserver = new ResizeObserver(syncActiveFiltersScrollSpace);
    activeFiltersResizeObserver.observe(bar);
  }
}

function syncMobileViewportMetrics() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const root = document.documentElement;
  if (mobileViewportMetricRaf) cancelAnimationFrame(mobileViewportMetricRaf);
  mobileViewportMetricRaf = requestAnimationFrame(() => {
    mobileViewportMetricRaf = 0;
    const isMobile = !window.matchMedia || window.matchMedia("(max-width: 640px)").matches;
    if (!isMobile) {
      root.style.removeProperty("--mobile-viewport-height");
      root.style.removeProperty("--mobile-visible-height");
      root.style.removeProperty("--mobile-viewport-top");
      root.style.removeProperty("--mobile-nav-height");
      delete root.dataset.mobileVisual;
      delete root.dataset.mobileKeyboard;
      mobileViewportBaselineHeight = 0;
      mobileViewportBaselineWidth = 0;
      mobileNavBaselineHeight = 0;
      return;
    }

    const vv = window.visualViewport;
    const viewportHeight = vv && Number.isFinite(vv.height) ? vv.height : window.innerHeight;
    const viewportWidth = vv && Number.isFinite(vv.width) ? vv.width : window.innerWidth;
    root.style.setProperty("--mobile-visible-height", `${Math.round(viewportHeight)}px`);
    root.style.setProperty("--mobile-viewport-top", `${Math.round(vv?.offsetTop || 0)}px`);
    const layoutHeight = Math.max(
      window.innerHeight || 0,
      document.documentElement.clientHeight || 0,
      mobileViewportBaselineHeight || 0
    );
    const keyboardOpen = Boolean(
      vv
      && Number.isFinite(viewportHeight)
      && layoutHeight > 0
      && viewportHeight < layoutHeight * 0.78
    );

    if (
      Number.isFinite(viewportHeight)
      && viewportHeight > 0
      && (!keyboardOpen || !mobileViewportBaselineHeight || Math.abs(viewportWidth - mobileViewportBaselineWidth) > 80)
    ) {
      mobileViewportBaselineHeight = viewportHeight;
      mobileViewportBaselineWidth = viewportWidth;
    }
    const stableViewportHeight = keyboardOpen && mobileViewportBaselineHeight
      ? mobileViewportBaselineHeight
      : viewportHeight;
    if (Number.isFinite(stableViewportHeight) && stableViewportHeight > 0) {
      root.style.setProperty("--mobile-viewport-height", `${Math.round(stableViewportHeight)}px`);
    }

    const nav = document.querySelector(".scroll-nav");
    const navVisible = nav && window.getComputedStyle(nav).display !== "none";
    let navHeight = mobileNavBaselineHeight;
    if (!keyboardOpen && navVisible) {
      navHeight = Math.ceil(nav.getBoundingClientRect().height);
      mobileNavBaselineHeight = navHeight;
    }
    root.style.setProperty("--mobile-nav-height", `${Math.max(0, navHeight)}px`);
    root.dataset.mobileKeyboard = keyboardOpen ? "open" : "closed";
    root.dataset.mobileVisual = viewportWidth < 360 || stableViewportHeight < 520 ? "constrained" : "normal";
  });
}

function setupMobileViewportMetrics() {
  if (typeof window === "undefined") return;
  syncMobileViewportMetrics();

  const vv = window.visualViewport;
  const onChange = () => syncMobileViewportMetrics();
  window.addEventListener("resize", onChange);
  window.addEventListener("orientationchange", onChange);
  if (vv) {
    vv.addEventListener("resize", onChange);
    vv.addEventListener("scroll", onChange);
  }

  const nav = document.querySelector(".scroll-nav");
  if (nav && "ResizeObserver" in window) {
    mobileViewportResizeObserver = new ResizeObserver(onChange);
    mobileViewportResizeObserver.observe(nav);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(onChange).catch(() => {});
  }
}

function t(key, vars = {}) {
  const dict = I18N[currentLang] || I18N.es;
  let text = dict[key] ?? I18N.es[key] ?? key;
  Object.entries(vars).forEach(([name, value]) => {
    text = text.replace(new RegExp(`{{\\s*${name}\\s*}}`, "g"), value);
  });
  return text;
}

function setTranslatedText(el, key) {
  if (!el || !key) return;
  const label = el.matches(".btn-label") ? el : el.querySelector(":scope > .btn-label");
  const target = label || el;
  if (target.dataset) target.dataset.i18n = key;
  target.textContent = t(key);
}

function setInlineLabelText(el, text) {
  if (!el) return;
  const label = el.querySelector(":scope > .btn-label");
  if (label) label.textContent = text;
  else el.textContent = text;
}

function spriteIconMarkup(iconId, className = "inline-icon") {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#${iconId}"></use></svg>`;
}

function mobileIconMarkup(iconId, extraClass = "") {
  const className = extraClass ? `mobile-icon ${extraClass}` : "mobile-icon";
  return spriteIconMarkup(iconId, className);
}

function setButtonState(btn, key, iconId) {
  if (!btn || !key) return;
  if ("i18n" in btn.dataset) btn.dataset.i18n = key;
  setTranslatedText(btn, key);
  if ("i18nAriaLabel" in btn.dataset) btn.dataset.i18nAriaLabel = key;
  if ("i18nTitle" in btn.dataset) btn.dataset.i18nTitle = key;
  btn.setAttribute("aria-label", t(key));
  btn.setAttribute("title", t(key));
  if (!iconId) return;
  const use = btn.querySelector(".mobile-icon use");
  if (!use) return;
  use.setAttribute("href", `#${iconId}`);
  use.setAttribute("xlink:href", `#${iconId}`);
}

function setIconButtonState(btn, key, iconId) {
  if (!btn || !key) return;
  const label = btn.querySelector(".sr-only");
  if (label) {
    label.dataset.i18n = key;
    label.textContent = t(key);
  }
  if ("i18nAriaLabel" in btn.dataset) btn.dataset.i18nAriaLabel = key;
  if ("i18nTitle" in btn.dataset) btn.dataset.i18nTitle = key;
  btn.setAttribute("aria-label", t(key));
  btn.setAttribute("title", t(key));
  if (!iconId) return;
  const use = btn.querySelector("svg use");
  if (!use) return;
  use.setAttribute("href", `#${iconId}`);
  use.setAttribute("xlink:href", `#${iconId}`);
}

function ensureOptionTooltips(root = document, { refresh = false } = {}) {
  const selector = 'button, select, input[type="checkbox"], input[type="radio"], [role="option"], [role="switch"], [role="tab"]';
  const controls = [];
  if (root.matches?.(selector)) controls.push(root);
  controls.push(...(root.querySelectorAll?.(selector) || []));
  controls.forEach(control => {
    const generated = control.dataset.autoOptionTooltip === "true";
    if (control.title && !generated) return;
    let label = control.getAttribute("aria-label") || "";
    if (!label && control.labels?.length) label = [...control.labels].map(item => item.textContent.trim()).filter(Boolean).join(" ");
    if (!label && control.dataset.i18n) label = t(control.dataset.i18n);
    if (!label && control.matches("button, [role=option], [role=switch], [role=tab]")) {
      const clone = control.cloneNode(true);
      clone.querySelectorAll("svg, img, .mobile-icon").forEach(icon => icon.remove());
      label = clone.textContent.trim().replace(/\s+/g, " ");
    }
    if (!label && control.matches("select")) label = control.selectedOptions?.[0]?.textContent.trim() || "";
    if (!label) return;
    control.title = label;
    control.dataset.autoOptionTooltip = "true";
  });
}

function applyTranslations() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (key) setTranslatedText(el, key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.dataset.i18nHtml;
    if (key) el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll("[data-i18n-placeholder-label]").forEach(el => {
    const key = el.dataset.i18nPlaceholderLabel;
    if (key) el.dataset.placeholderLabel = t(key);
  });

  // Re-apply dynamic filter placeholders after language change
  document.querySelectorAll(".filter-card").forEach(card => updateFilterPlaceholders(card));

  document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
    const key = el.dataset.i18nAriaLabel;
    if (key) el.setAttribute("aria-label", t(key));
  });

  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.dataset.i18nTitle;
    if (key) el.setAttribute("title", t(key));
  });

  document.title = t("title");
  if (typeof realTranslateUI === "function" && document.getElementById("realFilterEditor")) realTranslateUI();
  syncPairFinderAvailability();
  updateStudyThemeLabels();
  updatePageSizeLabel();
  syncMobileViewportMetrics();
  ensureOptionTooltips(document, { refresh: true });
}

const optionTooltipObserver = new MutationObserver(records => {
  records.forEach(record => record.addedNodes.forEach(node => {
    if (node.nodeType === Node.ELEMENT_NODE) ensureOptionTooltips(node);
  }));
});
optionTooltipObserver.observe(document.documentElement, { childList: true, subtree: true });

function setupCardCollapseControls() {
  const setState = button => {
      const type = button.dataset.cardCollapse;
      const card = type === "filter"
        ? button.closest(".filter-card")
        : button.closest(".active-filters-bar");
      if (!card) return;
      const collapsed = card.classList.toggle("is-collapsed");
      if (collapsed && type === "filter") {
        card.classList.remove("filter-options-open");
        card.querySelector("[data-filter-options-toggle]")?.setAttribute("aria-expanded", "false");
      }
      const key = collapsed ? "card.maximize" : "card.minimize";
      button.setAttribute("aria-expanded", String(!collapsed));
      button.setAttribute("aria-label", t(key));
      button.setAttribute("title", t(key));
      button.textContent = collapsed ? "+" : "−";
  };
  document.querySelectorAll("[data-card-collapse]").forEach(button => {
    button.addEventListener("click", () => setState(button));
  });
  document.getElementById("activeFiltersBar")?.addEventListener("click", event => {
    const button = event.target.closest(".chips-collapse-toggle");
    if (button) setState(button);
  });
}

function setupFilterOptionsToggle() {
  document.querySelectorAll("[data-filter-options-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".filter-card");
      if (!card) return;
      const open = card.classList.toggle("filter-options-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });
}

function refreshLanguageDependentUI() {
  clearIdleCsvExportStatus();
  const y = getTableScrollTop();
  updateAccentLabels();
  renderColumnControls();
  if (!dataRows || !dataRows.length) {
    setStatus(t(dataLoadFailed ? "table.status.error" : "table.status.loading"));
    setTableStatusMessage(t(dataLoadFailed ? "table.status.error" : "table.status.loading"));
    return;
  }
  updateViewToggleLabels();
  renderSessionBar();
  renderTable(lastRenderRows, lastRenderTotal);
  refreshPairFinderUI();
  refreshStudyModeUI();
  requestAnimationFrame(() => {
    setTableScroll(y);
  });
}

function setupLanguageToggle() {
  const btn = document.getElementById("langToggle");
  const saved = localStorage.getItem("nahuatl-ui-lang");
  if (saved && I18N[saved]) {
    currentLang = saved;
  }
  applyTranslations();
  if (!btn) return;
  btn.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    localStorage.setItem("nahuatl-ui-lang", currentLang);
    applyTranslations();
    refreshLanguageDependentUI();
  });
}

function setupFilterHelpToggle() {
  if (document.getElementById("realFilterEditor")) {
    if (typeof setupRealFilterTour === "function") setupRealFilterTour();
    return;
  }
  const btn = document.querySelector("[data-filter-help-toggle]");
  const tour = document.getElementById("filterTour");
  if (!btn || !tour) return;
  const steps = [
    { target: ".field-btn[data-field='Editado']", field: "Editado", es: ["Editado", "Busca la escritura editada del náhuatl. Este será el campo de nuestro ejemplo."], en: ["Edition", "Search the edited Nahuatl spelling. This will be the field for our example."] },
    { target: ".field-btn[data-field='Original']", field: "Original", es: ["Original", "Busca la escritura tal como aparece en la fuente histórica."], en: ["Original", "Search the spelling as it appears in the historical source."] },
    { target: ".field-btn[data-field='Traducción']", field: "Traducción", es: ["Traducción", "Busca palabras en la traducción, por ejemplo, un significado en español."], en: ["Translation", "Search words in the translation, such as a meaning in Spanish."] },
    { target: ".field-btn[data-field='Fuente']", field: "Fuente", es: ["Fuente", "Elige qué obras incluir en los resultados. Aquí aparece una lista de fuentes en lugar de las casillas de texto."], en: ["Source", "Choose which works to include in results. A source list appears instead of text boxes."] },
    { target: ".field-btn[data-field='Comentario']", field: "Comentario", es: ["Comentario", "Busca en las notas y explicaciones de las entradas."], en: ["Comment", "Search the notes and explanations attached to entries."] },
    { target: ".scope-btn[data-scope='wordPhrase']", field: "Editado", scope: "wordPhrase", es: ["Palabra/Frase", "Con una palabra busca dentro de cada palabra; con varias, busca la frase en ese orden. Volvemos a Editado para el ejemplo."], en: ["Word/Phrase", "With one word, search within each word; with several, search the phrase in order. We return to Edition for the example."] },
    { target: ".scope-btn[data-scope='whole']", scope: "whole", es: ["Casilla", "Compara el texto escrito con el contenido completo de una casilla."], en: ["Cell", "Compare the entered text with the complete contents of a cell."] },
    { target: ".filter-grid .grid-row.header > span:nth-child(2)", scope: "wordPhrase", side: "include", es: ["Incluye", "Las casillas de Incluye buscan resultados que sí coinciden. En teléfono, esta pestaña muestra esas casillas."], en: ["Include", "Include boxes find results that match. On a phone, this tab shows those boxes."] },
    { target: ".filter-grid .grid-row.header > span:nth-child(3)", side: "exclude", es: ["Excluye", "Las casillas de Excluye quitan resultados que coinciden. En teléfono, cambia de pestaña para usarlas."], en: ["Exclude", "Exclude boxes remove matching results. On a phone, switch tabs to use them."] },
    { target: ".filter-input[data-mode='exact'][data-negate='false']", side: "include", mode: "exact", es: ["Exacto", "Exige coincidencia exacta con la palabra o frase. Probamos nahuatl en Incluye → Exacto."], en: ["Exact", "Require an exact word or phrase match. We try nahuatl in Include → Exact."] },
    { target: ".filter-input[data-mode='starts'][data-negate='false']", mode: "starts", es: ["Empieza", "Encuentra palabras o frases que empiezan con el texto escrito."], en: ["Starts with", "Find words or phrases that start with the entered text."] },
    { target: ".filter-input[data-mode='any'][data-negate='false']", mode: "any", es: ["Contiene", "Encuentra el texto en cualquier posición de la palabra o frase."], en: ["Contains", "Find the text anywhere within a word or phrase."] },
    { target: ".filter-input[data-mode='ends'][data-negate='false']", mode: "ends", es: ["Termina", "Encuentra palabras o frases que terminan con el texto escrito."], en: ["Ends with", "Find words or phrases that end with the entered text."] },
    { target: ".search-layer-toggle", field: "Comentario", layer: "both", es: ["Capa de texto", "En Traducción y Comentario, Ambas busca en las dos capas; Revisada usa el texto corregido y Transcrita el texto de la fuente."], en: ["Text layer", "For Translation and Comment, Both searches both layers; Revised uses corrected text and Transcribed uses source text."] },
    { target: ".accent-toggle", field: "Editado", accent: "loose", mode: "exact", es: ["Marcas diacríticas", "Libre ignora las marcas diacríticas, como los acentos y la tilde de ñ; Exacto las distingue. Volvemos a Editado → Exacto: nahuatl y usamos Libre."], en: ["Diacritic marks", "Free ignores diacritic marks, including the tilde in ñ; Exact matches them. We return to Edition → Exact: nahuatl and use Free."] },
    { target: ".logic-toggle", logic: "AND", es: ["Combinar", "Y exige que se cumplan todos los filtros; O acepta cualquiera. Usaremos Y para este ejemplo."], en: ["Combine", "AND requires every filter to match; OR accepts any. We use AND for this example."] },
    { target: ".filter-actions-btns .add-btn", add: true, es: ["Añadir", "Pulsamos Añadir para aplicar el filtro Exacto: nahuatl. Ahora aparecerá como etiqueta y se actualizarán los resultados."], en: ["Add", "We press Add to apply the Exact: nahuatl filter. It now appears as a label and the results update."] },
    { target: ".filter-actions-btns .clear-btn", mode: "exact", clear: true, es: ["Vaciar", "Vaciar limpia las casillas del formulario. Lo probamos después de Añadir: la etiqueta aplicada permanece."], en: ["Clear", "Clear empties the form boxes. We try it after Add: the applied label remains."] },
    { target: "#activeFiltersBar", label: true, es: ["Etiqueta y resultados", "La etiqueta muestra el filtro aplicado. Púlsala para editarlo o usa × para quitarlo. Los resultados aparecen debajo."], en: ["Label and results", "The label shows the applied filter. Select it to edit or use × to remove it. Results appear below."] }
  ];
  const count = document.getElementById("filterTourCount");
  const title = document.getElementById("filterTourTitle");
  const body = document.getElementById("filterTourBody");
  const back = document.getElementById("filterTourBack");
  const next = document.getElementById("filterTourNext");
  const close = document.getElementById("filterTourClose");
  let step = 0;
  let highlighted = null;
  let demoGroupId = null;
  let draftValues = null;
  const card = document.querySelector(".filter-card[data-owner='f1']");
  const chipBar = document.getElementById("activeFiltersBar");
  const spotlight = document.getElementById("filterTourSpotlight");
  const exactInput = card?.querySelector(".filter-input[data-mode='exact'][data-negate='false']");
  const updateSpotlight = () => {
    if (!spotlight || tour.hidden || !steps[step].label || !demoGroupId || !chipBar) {
      if (spotlight) spotlight.hidden = true;
      return;
    }
    const chip = chipBar.querySelector(`[data-group-id="${demoGroupId}"]`);
    if (!chip) { spotlight.hidden = true; return; }
    const rect = chip.getBoundingClientRect();
    const barRect = chipBar.getBoundingClientRect();
    if (rect.bottom <= barRect.top || rect.top >= barRect.bottom || rect.right <= 0 || rect.left >= window.innerWidth) {
      spotlight.hidden = true;
      return;
    }
    const gap = 7;
    spotlight.style.left = `${rect.left - gap}px`;
    spotlight.style.top = `${rect.top - gap}px`;
    spotlight.style.width = `${rect.width + gap * 2}px`;
    spotlight.style.height = `${rect.height + gap * 2}px`;
    spotlight.hidden = false;
  };
  document.addEventListener("scroll", updateSpotlight, true);
  window.addEventListener("resize", updateSpotlight);
  const saveDraft = () => {
    draftValues = Array.from(card.querySelectorAll(".filter-input"), input => [input, input.value]);
  };
  const restoreDraft = () => {
    if (!draftValues) return;
    draftValues.forEach(([input, value]) => { input.value = value; });
    draftValues = null;
  };
  const demonstrate = () => {
    const item = steps[step];
    if (item.field) card.querySelector(`.field-btn[data-field="${item.field}"]`)?.click();
    if (item.scope) card.querySelector(`.scope-btn[data-scope="${item.scope}"]`)?.click();
    if (item.side) setFilterGridSide(card, item.side);
    if (item.layer) card.querySelector(`[data-search-layer="${item.layer}"]`)?.click();
    if (item.accent) card.querySelector(`[data-accent="${item.accent}"]`)?.click();
    if (item.logic) card.querySelector(`[data-logic="${item.logic}"]`)?.click();
    if (item.mode) {
      card.querySelectorAll(".filter-input").forEach(input => { input.value = ""; });
      const input = card.querySelector(`.filter-input[data-mode="${item.mode}"][data-negate="false"]`);
      if (input) {
        input.value = "nahuatl";
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
    if (item.clear) card.querySelector(".clear-btn")?.click();
    if (item.add && !demoGroupId) {
      // Commit only the example, even if the visitor had an unfinished draft.
      card.querySelectorAll(".filter-input").forEach(input => { input.value = ""; });
      exactInput.value = "nahuatl";
      if (editingGroupId) cancelEdit();
      const before = new Set(groupOrder.map(group => group.id));
      card.querySelector(".add-btn")?.click();
      demoGroupId = groupOrder.find(group => !before.has(group.id))?.id || null;
      if (demoGroupId && !document.querySelector(`#activeFiltersBar [data-group-id="${demoGroupId}"]`)) renderActiveFilterChips();
    }
  };
  const render = () => {
    highlighted?.classList.remove("filter-tour-highlight");
    if (spotlight) spotlight.hidden = true;
    demonstrate();
    if (steps[step].label && window.matchMedia("(max-width: 640px), (orientation: landscape) and (max-width: 980px) and (max-height: 520px)").matches) showScreen("chips");
    else if (window.matchMedia("(max-width: 640px), (orientation: landscape) and (max-width: 980px) and (max-height: 520px)").matches) showScreen("filters");
    const mobile = window.matchMedia("(max-width: 640px), (orientation: landscape) and (max-width: 980px) and (max-height: 520px)").matches;
    const sideTarget = steps[step].side && !steps[step].mode && mobile
      ? `.filter-side-choice[data-filter-side-choice="${steps[step].side}"]`
      : steps[step].target;
    highlighted = steps[step].label && demoGroupId
      ? document.querySelector(`#activeFiltersBar [data-group-id="${demoGroupId}"]`)
      : document.querySelector(sideTarget);
    if (steps[step].label) {
      const panel = chipBar?.closest(".data-panel");
      if (panel) panel.scrollTop = 0;
      if (highlighted && chipBar) {
        const chipRect = highlighted.getBoundingClientRect();
        const barRect = chipBar.getBoundingClientRect();
        chipBar.scrollTop += chipRect.top - barRect.top - 14;
      }
      if (!window.matchMedia("(max-width: 640px), (orientation: landscape) and (max-width: 980px) and (max-height: 520px)").matches && panel) {
        window.scrollTo({ top: window.scrollY + panel.getBoundingClientRect().top - 16, behavior: "smooth" });
      }
      requestAnimationFrame(updateSpotlight);
    }
    if (!steps[step].label) highlighted?.classList.add("filter-tour-highlight");
    if (!steps[step].label) highlighted?.scrollIntoView({ block: "center", behavior: "smooth" });
    const copy = steps[step][currentLang === "en" ? "en" : "es"];
    count.textContent = `${step + 1} / ${steps.length}`;
    title.textContent = copy[0];
    body.textContent = copy[1];
    back.hidden = step === 0;
    back.textContent = currentLang === "en" ? "Back" : "Atrás";
    next.textContent = step === steps.length - 1 ? (currentLang === "en" ? "Done" : "Listo") : (currentLang === "en" ? "Next" : "Siguiente");
    close.setAttribute("aria-label", currentLang === "en" ? "Close guide" : "Cerrar guía");
  };
  const finish = () => {
    highlighted?.classList.remove("filter-tour-highlight");
    if (spotlight) spotlight.hidden = true;
    highlighted = null;
    tour.hidden = true;
    restoreDraft();
    localStorage.setItem("nahuatl-filter-tour-seen", "1");
    if (btn.getClientRects().length) btn.focus({ preventScroll: true });
  };
  btn.addEventListener("click", () => { step = 0; demoGroupId = null; saveDraft(); tour.hidden = false; render(); });
  close.addEventListener("click", finish);
  back.addEventListener("click", () => { if (step > 0) { step--; render(); } });
  next.addEventListener("click", () => { if (step === steps.length - 1) finish(); else { step++; render(); } });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !tour.hidden) finish(); });
  document.querySelector("[data-i18n='site.tagline']")?.remove();
  if (!localStorage.getItem("nahuatl-filter-tour-seen")) { saveDraft(); tour.hidden = false; render(); }
}

function setupAboutHelp() {
  const dialog = document.getElementById("aboutHelp");
  document.getElementById("aboutBtn")?.addEventListener("click", () => dialog.showModal());
  document.getElementById("aboutCloseBtn")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  document.getElementById("aboutSourcesBtn")?.addEventListener("click", () => {
    dialog.close();
    showScreen("filters");
    document.getElementById("tab-filtersPanel")?.click();
    const sources = document.getElementById("fuenteList");
    sources?.closest(".filter-card")?.classList.add("about-sources-revealed");
    sources?.focus({ preventScroll: true });
    sources?.scrollIntoView({ block: "center" });
  });
}

function updateAccentLabels() {
  document.querySelectorAll(".accent-btn").forEach(btn => {
    const mode = btn.dataset.accent;
    setTranslatedText(btn, mode === "strict" ? "accent.strict" : "accent.loose");
    btn.classList.toggle("active", (mode === "strict") === accentSensitiveMode);
  });
}

function setupAccentToggle() {
  document.querySelectorAll(".accent-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.accent === "strict";
      if (nextMode === accentSensitiveMode) return;
      accentSensitiveMode = nextMode;
      const session = sessions.find(s => s.id === currentSessionId);
      if (session) session.accentSensitive = accentSensitiveMode;
      updateAccentLabels();
      if (activeFilters.length) applyFilters();
      else updateUrlHash();
    });
  });
  updateAccentLabels();
}

function setupLogicToggle() {
  document.querySelectorAll(".logic-toggle").forEach(toggle => {
    toggle.querySelectorAll(".logic-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        setLogicToggle(btn.dataset.logic);
      });
    });
  });
}

function setLogicToggle(logic) {
  currentCommitLogic = logic === "OR" ? "OR" : "AND";
  document.querySelectorAll(".logic-toggle .logic-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.logic === currentCommitLogic);
  });
}

function setupChipsBarDelegation() {
  const bar = document.getElementById("activeFiltersBar");
  if (!bar) return;

  bar.addEventListener("change", e => {
    const checkbox = e.target.closest(".chip-select");
    if (!checkbox) return;
    const chip = checkbox.closest("[data-group-id]");
    if (!chip) return;
    const groupId = chip.dataset.groupId;
    if (checkbox.checked) selectedChipGroupIds.add(groupId);
    else selectedChipGroupIds.delete(groupId);
    renderActiveFilterChips();
  });

  bar.addEventListener("click", e => {
    if (e.target.closest(".chip-select-all")) {
      selectedChipGroupIds.clear();
      getCommittedChipGroupIds().forEach(id => selectedChipGroupIds.add(id));
      renderActiveFilterChips();
      return;
    }

    if (e.target.closest(".chip-clear-selection")) {
      selectedChipGroupIds.clear();
      renderActiveFilterChips();
      return;
    }

    // Clear-all button
    if (e.target.closest(".chip-clear-all")) {
      if (editingGroupId) cancelEdit();
      activeFilters = activeFilters.filter(f => f.owner === "f1" || f.owner === FUENTE_OWNER || f.type === "fuenteSet");
      groupOrder = [];
      selectedChipGroupIds.clear();
      renderActiveFilterChips();
      applyFilters();
      return;
    }

    // Delete only checked chips
    if (e.target.closest(".chip-delete-selected")) {
      if (!selectedChipGroupIds.size) return;
      const ids = new Set(selectedChipGroupIds);
      if (editingGroupId && ids.has(editingGroupId)) cancelEdit();
      activeFilters = activeFilters.filter(f => !ids.has(f.owner));
      groupOrder = groupOrder.filter(g => !ids.has(g.id));
      selectedChipGroupIds.clear();
      renderActiveFilterChips();
      applyFilters();
      return;
    }

    const logicAction = e.target.closest(".chip-logic-action");
    if (logicAction && logicAction.dataset.logic) {
      setSelectedChipLogic(logicAction.dataset.logic);
      return;
    }

    // Individual chip remove (×)
    const removeBtn = e.target.closest(".chip-remove");
    if (removeBtn) {
      const chip = removeBtn.closest("[data-group-id]");
      if (!chip) return;
      const groupId = chip.dataset.groupId;
      if (editingGroupId === groupId) cancelEdit();
      activeFilters = activeFilters.filter(f => f.owner !== groupId);
      groupOrder = groupOrder.filter(g => g.id !== groupId);
      selectedChipGroupIds.delete(groupId);
      renderActiveFilterChips();
      applyFilters();
      return;
    }

    // Chip body click → load for editing
    const chip = e.target.closest("[data-group-id]");
    if (chip && !e.target.closest(".chip-remove") && !e.target.closest(".chip-select-shell")) {
      showScreen("filters");
      loadGroupForEditing(chip.dataset.groupId);
    }
  });
}

function isCommittedChipFilter(filter) {
  return filter && filter.owner && filter.type !== "fuenteSet" && filter.owner !== FUENTE_OWNER && filter.owner !== "f1";
}

function getCommittedChipGroupIds() {
  const ids = new Set();
  activeFilters.forEach(filter => {
    if (isCommittedChipFilter(filter)) ids.add(filter.owner);
  });
  const ordered = groupOrder.map(group => group.id).filter(id => ids.has(id));
  ids.forEach(id => {
    if (!ordered.includes(id)) ordered.push(id);
  });
  return ordered;
}

function setSelectedChipLogic(nextLogic) {
  if (!selectedChipGroupIds.size) return;
  const logic = nextLogic === "OR" ? "OR" : "AND";
  const ids = new Set(selectedChipGroupIds);

  if (editingGroupId && ids.has(editingGroupId)) cancelEdit();

  activeFilters.forEach(filter => {
    if (!ids.has(filter.owner)) return;
    filter.logic = logic;
    if (normalizeScope(filter.scope) === "word" && logic === "AND" && filter.type !== "reversePreset" && filter.type !== "reverse") {
      filter.wordGroupId = filter.owner;
    } else {
      delete filter.wordGroupId;
    }
  });

  const seen = new Set();
  groupOrder = groupOrder.map(group => {
    if (!ids.has(group.id)) return group;
    seen.add(group.id);
    return { ...group, logic };
  });
  ids.forEach(id => {
    if (!seen.has(id)) groupOrder.push({ id, logic });
  });

  renderActiveFilterChips();
  applyFilters();
}

function showScreen(key) {
  const target = key === "chips"
    ? document.getElementById("activeFiltersBar")
    : key === "results"
      ? document.getElementById("tableHeaderAnchor")
      : document.getElementById("filtersPanel");
  target?.scrollIntoView({ block: "start", behavior: "smooth" });
  if (key === "results") requestAnimationFrame(syncTableHeaderViewport);
}

function countActiveFilterChips() {
  const groupOwners = new Set();
  activeFilters.forEach(filter => {
    if (filter.type === "fuenteSet" || filter.owner === FUENTE_OWNER || filter.owner === "f1") return;
    if (filter.owner) groupOwners.add(filter.owner);
  });
  return groupOwners.size;
}

function formatNavBadgeCount(value) {
  const count = Number(value) || 0;
  if (count >= 1000000) return `${Math.round(count / 1000000)}m`;
  if (count >= 1000) return `${Math.round(count / 1000)}k`;
  return String(count);
}

function setScrollNavBadge(kind, count, options = {}) {
  const badge = document.querySelector(`[data-scroll-badge="${kind}"]`);
  if (!badge) return;
  const value = Math.max(0, Number(count) || 0);
  const shouldShow = options.showZero ? dataRows.length > 0 || value > 0 : value > 0;
  badge.hidden = !shouldShow;
  badge.textContent = formatNavBadgeCount(value);
  if (options.pulse && shouldShow) {
    badge.classList.remove("scroll-nav-badge--pulse");
    void badge.offsetWidth;
    badge.classList.add("scroll-nav-badge--pulse");
  }
}

function updateScrollNavBadges(options = {}) {
  const chipCount = options.chipCount ?? countActiveFilterChips();
  setScrollNavBadge("chips", chipCount, {
    pulse: chipCount > lastScrollNavChipCount
  });
  lastScrollNavChipCount = chipCount;
  setScrollNavBadge("results", options.resultCount ?? getStatusTotal(lastRenderTotal), { showZero: true });
}

function setupLiveSearch() {
  document.querySelectorAll(".filter-card").forEach(card => {
    const owner = card.dataset.owner;
    if (!owner) return;
    card.querySelectorAll(".filter-input").forEach(input => {
      input.addEventListener("keydown", e => {
        if (e.key === "Escape") {
          e.preventDefault();
          input.value = "";
        }
      });
    });
  });
}

function renderActiveFilterChips() {
  const bar = document.getElementById("activeFiltersBar");
  if (!bar) return;
  if (typeof renderRealSearchLabels === "function") renderRealSearchLabels();
  const chipCount = countActiveFilterChips();
  updateScrollNavBadges({ chipCount });

  // Card indicator for the live-preview card
  const f1Card = document.querySelector(".filter-card[data-owner='f1']");
  if (f1Card) f1Card.classList.toggle("filter-card--active", activeFilters.some(f => f.owner === "f1"));

  // Collect committed groups (not f1 preview or fuente)
  const groups = new Map();
  activeFilters.forEach(f => {
    if (f.type === "fuenteSet" || f.type === "conditionGroup" || f.owner === FUENTE_OWNER || f.owner === "f1") return;
    if (!groups.has(f.owner)) groups.set(f.owner, []);
    groups.get(f.owner).push(f);
  });
  selectedChipGroupIds.forEach(id => {
    if (!groups.has(id)) selectedChipGroupIds.delete(id);
  });

  if (!groups.size) {
    selectedChipGroupIds.clear();
    bar.classList.add("active-filters-bar--empty");
    bar.innerHTML = `<div class="active-filters-empty" data-i18n="chips.empty">${t("chips.empty")}</div>`;
    requestAnimationFrame(syncActiveFiltersScrollSpace);
    return;
  }
  bar.classList.remove("active-filters-bar--empty");
  bar.innerHTML = "";
  const chipsCollapsed = bar.classList.contains("is-collapsed");
  const collapseButton = document.createElement("button");
  collapseButton.type = "button";
  collapseButton.className = "card-collapse-toggle chips-collapse-toggle";
  collapseButton.dataset.cardCollapse = "chips";
  collapseButton.setAttribute("aria-expanded", String(!chipsCollapsed));
  collapseButton.setAttribute("aria-label", t(chipsCollapsed ? "card.maximize" : "card.minimize"));
  collapseButton.setAttribute("title", t(chipsCollapsed ? "card.maximize" : "card.minimize"));
  collapseButton.textContent = chipsCollapsed ? "+" : "−";
  bar.appendChild(collapseButton);

  // Partition by logic using groupOrder for ordering
  const andIds = groupOrder.filter(g => g.logic === "AND" && groups.has(g.id)).map(g => g.id);
  const orIds  = groupOrder.filter(g => g.logic === "OR"  && groups.has(g.id)).map(g => g.id);
  // Also include any groups not yet in groupOrder (safety net)
  groups.forEach((_, id) => {
    if (!andIds.includes(id) && !orIds.includes(id)) andIds.push(id);
  });

  function makeChip(groupId, filters) {
    const logic = filters[0].logic || "AND";
    const fieldNames = filters.flatMap(f => (
      Array.isArray(f.fields) && f.fields.length ? f.fields : [f.field]
    )).filter(Boolean);
    const fieldLabels = [...new Set(fieldNames.map(fieldShortLabel))];
    const mixedFields = fieldLabels.length > 1;
    const fieldLabel = fieldLabels.join("/");
    const partJoiner = logic === "OR" ? t("logic.or") : t("logic.and");

    const parts = filters.map(f => {
      const val = String(f.value);
      const chipValueLimit = isPhoneViewport() ? Infinity : 16;
      const display = val.length > chipValueLimit ? val.slice(0, chipValueLimit - 2) + "…" : val;
      const partFields = Array.isArray(f.fields) && f.fields.length ? f.fields : [f.field];
      const partFieldLabel = partFields.map(fieldShortLabel).join("/");
      const fieldPrefix = mixedFields && filters.length > 1 ? `${escapeHtml(partFieldLabel)}:` : "";
      return `<span class="chip-part ${f.negate ? "chip-part-excl" : ""}">${fieldPrefix}${chipPartMarkup(f, display)}</span>`;
    }).join(`<span class="chip-dot"> ${partJoiner} </span>`);

    const chip = document.createElement("span");
    chip.className = "filter-chip chip-group";
    chip.dataset.groupId = groupId;
    const selected = selectedChipGroupIds.has(groupId);
    chip.classList.toggle("chip-selected", selected);
    if (groupId === editingGroupId) chip.classList.add("chip-editing");
    chip.innerHTML =
      `<label class="chip-select-shell">` +
      `<input type="checkbox" class="chip-select" ${selected ? "checked" : ""} ` +
      `aria-label="${escapeHtml(t("chips.selectFilter"))}: ${escapeHtml(fieldLabel)}">` +
      `</label>` +
      `<button type="button" class="chip-label chip-edit" aria-label="${escapeHtml(t("chips.editFilter"))}: ${escapeHtml(fieldLabel)} — ${escapeHtml(filters.map(f => String(f.value)).join(", "))}"><span class="chip-field">${escapeHtml(fieldLabel)}</span> ${parts}</button>` +
      `<button type="button" class="chip-remove" aria-label="${escapeHtml(t("chips.removeFilter"))}">×</button>`;

    return chip;
  }

  // AND zone
  if (andIds.length) {
    const zone = document.createElement("div");
    zone.className = "chips-zone chips-zone-and";
    const label = document.createElement("span");
    label.className = "chips-zone-label";
    label.textContent = t("chips.zone.and");
    zone.appendChild(label);
    andIds.forEach(id => {
      const filters = groups.get(id);
      if (filters) zone.appendChild(makeChip(id, filters));
    });
    bar.appendChild(zone);
  }

  // Divider (only when both zones have chips)
  if (andIds.length && orIds.length) {
    const divider = document.createElement("div");
    divider.className = "chips-zone-divider";
    bar.appendChild(divider);
  }

  // OR zone
  if (orIds.length) {
    const zone = document.createElement("div");
    zone.className = "chips-zone chips-zone-or";
    const label = document.createElement("span");
    label.className = "chips-zone-label";
    label.textContent = t("chips.zone.or");
    zone.appendChild(label);
    orIds.forEach(id => {
      const filters = groups.get(id);
      if (filters) zone.appendChild(makeChip(id, filters));
    });
    bar.appendChild(zone);
  }

  const totalGroups = andIds.length + orIds.length;
  const selectedCount = selectedChipGroupIds.size;
  const selectedHasAnd = andIds.some(id => selectedChipGroupIds.has(id));
  const selectedHasOr = orIds.some(id => selectedChipGroupIds.has(id));
  const allSelected = selectedCount > 0 && selectedCount === totalGroups;

  function makeChipAction(className, iconId, labelKey, attrs = {}) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `${className} chip-action mobile-icon-btn mobile-label-on`;
    btn.innerHTML =
      `${mobileIconMarkup(iconId)}<span class="btn-label mobile-icon-label">${escapeHtml(t(labelKey))}</span>`;
    btn.setAttribute("aria-label", t(labelKey));
    btn.setAttribute("title", t(labelKey));
    Object.entries(attrs).forEach(([name, value]) => {
      btn.dataset[name] = value;
    });
    return btn;
  }

  if (totalGroups > 1 || selectedCount) {
    const actions = document.createElement("div");
    actions.className = "chip-actions";

    if (totalGroups > 1 && !allSelected) {
      actions.appendChild(makeChipAction("chip-select-all", "icon-all", "chips.selectAll"));
    }
    if (selectedCount) {
      actions.appendChild(makeChipAction("chip-clear-selection", "icon-none", "chips.clearSelection"));
      if (selectedHasOr) {
        actions.appendChild(makeChipAction("chip-logic-action chip-logic-and", "icon-and", "chips.moveToAnd", { logic: "AND" }));
      }
      if (selectedHasAnd) {
        actions.appendChild(makeChipAction("chip-logic-action chip-logic-or", "icon-or", "chips.moveToOr", { logic: "OR" }));
      }
      actions.appendChild(makeChipAction("chip-delete-selected", "icon-clear", "chips.deleteSelected"));
    }
    if (totalGroups > 1) {
      actions.appendChild(makeChipAction("chip-clear-all", "icon-clear", "chips.clearAll"));
    }
    bar.appendChild(actions);
  }

  requestAnimationFrame(syncActiveFiltersScrollSpace);
}

// ── Session management ─────────────────────────────────────────

function sessionLabel(session) {
  // Derive label from first committed filter value, fallback to number
  if (session.filters && session.filters.length) {
    const first = session.filters[0];
    const val = String(first.value ?? "").slice(0, 14);
    if (val) return val;
  }
  const idx = sessions.indexOf(session);
  return String(idx + 1);
}

function saveCurrentSession() {
  const session = sessions.find(s => s.id === currentSessionId);
  if (!session) return;
  // Save committed filters (not f1/fuente)
  session.filters = activeFilters.filter(
    f => f.owner !== "f1" && f.owner !== FUENTE_OWNER && f.type !== "fuenteSet"
  );
  session.order = groupOrder.slice();
  session.groupCounter = groupCounter;
  session.displayOffset = displayOffset;
  session.sortKeys = sortKeys.slice();
  session.sortScope = sortScope;
  session.viewMode = tableViewMode;
  session.accentSensitive = accentSensitiveMode;
  session.expandedComments = Array.from(expandedComments);
  session.expandedLemmas = Array.from(expandedLemmas);
  session.expandedMobileRows = Array.from(expandedMobileRows);
  const scroller = getTableScrollElement();
  session.scrollTop = scroller ? scroller.scrollTop : 0;
}

function loadSession(sessionId) {
  if (sessionId === currentSessionId) return;

  saveCurrentSession();

  // Cancel any in-progress edit
  if (editingGroupId) cancelEdit();

  // Clear card inputs
  const card = document.querySelector(".filter-card[data-owner='f1']");
  if (card) card.querySelectorAll(".filter-input").forEach(i => (i.value = ""));

  // Drop all filters — fuente state now lives on the session itself
  activeFilters = [];
  selectedChipGroupIds.clear();

  currentSessionId = sessionId;
  const session = sessions.find(s => s.id === sessionId);
  if (session) {
    activeFilters = session.filters.slice();
    groupOrder = session.order.slice();
    groupCounter = session.groupCounter;
    selectedFuentes = session.fuentes;
    displayOffset = session.displayOffset ?? 0;
    sortKeys = (session.sortKeys ?? []).filter(key => key.field !== "Comentario");
    sortScope = session.sortScope ?? "all";
    tableViewMode = session.viewMode ?? "rows";
    accentSensitiveMode = !!session.accentSensitive;
    expandedComments.clear();
    (session.expandedComments ?? []).slice(0, 1).forEach(id => expandedComments.add(id));
    expandedLemmas.clear();
    (session.expandedLemmas ?? []).forEach(id => expandedLemmas.add(id));
    expandedMobileRows.clear();
    (session.expandedMobileRows ?? []).forEach(id => expandedMobileRows.add(id));
    pageScrollByOffset.clear();
  }

  renderSessionBar();
  renderFuenteList();
  updateSortIndicators();
  updateSortScopeIndicators();
  updateViewToggleButtons();
  updateAccentLabels();
  applyFuenteFilters({ keepOffset: true, preserveExpandState: true });

  const scroller = getTableScrollElement();
  if (scroller && session) scroller.scrollTop = session.scrollTop ?? 0;
}

function addSession() {
  saveCurrentSession();
  sessionCounter++;
  const id = `s${sessionCounter}`;
  const newSession = {
    id,
    filters: [],
    order: [],
    groupCounter: 0,
    fuentes: createDefaultFuenteSet(),
    accentSensitive: false
  };
  sessions.push(newSession);

  // Cancel edit, clear card
  if (editingGroupId) cancelEdit();
  const card = document.querySelector(".filter-card[data-owner='f1']");
  if (card) card.querySelectorAll(".filter-input").forEach(i => (i.value = ""));

  activeFilters = [];
  selectedChipGroupIds.clear();
  groupOrder = [];
  groupCounter = 0;
  currentSessionId = id;
  selectedFuentes = newSession.fuentes;
  displayOffset = 0;
  sortKeys = [];
  sortScope = "all";
  tableViewMode = "rows";
  accentSensitiveMode = newSession.accentSensitive;
  expandedComments.clear();
  expandedLemmas.clear();
  expandedMobileRows.clear();
  pageScrollByOffset.clear();

  renderSessionBar();
  renderFuenteList();
  updateSortIndicators();
  updateSortScopeIndicators();
  updateViewToggleButtons();
  updateAccentLabels();
  applyFuenteFilters();

  const scroller = getTableScrollElement();
  if (scroller) scroller.scrollTop = 0;
}

function closeSession(sessionId) {
  if (sessions.length <= 1) return; // can't close last tab
  const idx = sessions.findIndex(s => s.id === sessionId);
  if (idx === -1) return;

  const isActive = sessionId === currentSessionId;
  sessions.splice(idx, 1);

  if (isActive) {
    // Switch to adjacent session without saving (current session is being discarded)
    const nextSession = sessions[Math.min(idx, sessions.length - 1)];

    if (editingGroupId) cancelEdit();
    const card = document.querySelector(".filter-card[data-owner='f1']");
    if (card) card.querySelectorAll(".filter-input").forEach(i => (i.value = ""));

    activeFilters = [];
    selectedChipGroupIds.clear();
    currentSessionId = nextSession.id;
    activeFilters = nextSession.filters.slice();
    groupOrder = nextSession.order.slice();
    groupCounter = nextSession.groupCounter;
    selectedFuentes = nextSession.fuentes;
    displayOffset = nextSession.displayOffset ?? 0;
    sortKeys = (nextSession.sortKeys ?? []).filter(key => key.field !== "Comentario");
    sortScope = nextSession.sortScope ?? "all";
    tableViewMode = nextSession.viewMode ?? "rows";
    accentSensitiveMode = !!nextSession.accentSensitive;
    expandedComments.clear();
    (nextSession.expandedComments ?? []).slice(0, 1).forEach(eid => expandedComments.add(eid));
    expandedLemmas.clear();
    (nextSession.expandedLemmas ?? []).forEach(eid => expandedLemmas.add(eid));
    expandedMobileRows.clear();
    (nextSession.expandedMobileRows ?? []).forEach(eid => expandedMobileRows.add(eid));
    pageScrollByOffset.clear();
    renderFuenteList();
    updateSortIndicators();
    updateSortScopeIndicators();
    updateViewToggleButtons();
    updateAccentLabels();
    applyFuenteFilters({ keepOffset: true, preserveExpandState: true });
    const scroller = getTableScrollElement();
    if (scroller) scroller.scrollTop = nextSession.scrollTop ?? 0;
  }

  renderSessionBar();
}

function renderSessionBar() {
  const bar = document.getElementById("sessionBar");
  if (!bar) return;
  bar.innerHTML = "";

  sessions.forEach(session => {
    const tabWrap = document.createElement("div");
    tabWrap.className = "session-tab-wrap";

    const tab = document.createElement("div");
    tab.setAttribute("role", "button");
    tab.tabIndex = session.id === currentSessionId ? 0 : -1;
    tab.setAttribute("aria-pressed", session.id === currentSessionId ? "true" : "false");
    tab.className = "session-tab" + (session.id === currentSessionId ? " session-tab--active" : "");
    tab.dataset.sessionId = session.id;

    const label = document.createElement("span");
    label.className = "session-tab-label";
    label.textContent = sessionLabel(session);
    tab.appendChild(label);

    tabWrap.appendChild(tab);

    if (sessions.length > 1 && session.id === currentSessionId) {
      tabWrap.classList.add("session-tab-wrap--closable");
      const close = document.createElement("button");
      close.type = "button";
      close.className = "session-tab-close";
      close.textContent = "×";
      close.dataset.closeSession = session.id;
      close.setAttribute("aria-label", `${t("session.close")}: ${sessionLabel(session)}`);
      close.title = t("session.close");
      tabWrap.appendChild(close);
    }

    bar.appendChild(tabWrap);
  });

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "session-tab-add";
  addBtn.textContent = "+";
  addBtn.title = t("session.new");
  addBtn.setAttribute("aria-label", t("session.new"));
  bar.appendChild(addBtn);
}

function setupSessionBar() {
  renderSessionBar();

  const bar = document.getElementById("sessionBar");
  if (!bar) return;

  bar.addEventListener("click", e => {
    // Close button
    const closeTarget = e.target.closest("[data-close-session]");
    if (closeTarget) {
      e.stopPropagation();
      closeSession(closeTarget.dataset.closeSession);
      return;
    }
    // Add button
    if (e.target.closest(".session-tab-add")) {
      addSession();
      return;
    }
    // Tab click
    const tab = e.target.closest(".session-tab");
    if (tab && tab.dataset.sessionId) {
      loadSession(tab.dataset.sessionId);
    }
  });

  bar.addEventListener("keydown", e => {
    const closeTarget = e.target.closest("[data-close-session]");
    if (closeTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      closeSession(closeTarget.dataset.closeSession);
      return;
    }
    const tab = e.target.closest(".session-tab");
    if (tab && tab.dataset.sessionId && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      loadSession(tab.dataset.sessionId);
    }
  });

}

// Update session bar label after committing filters (label derives from filter values)
function refreshSessionLabel() {
  saveCurrentSession();
  renderSessionBar();
}

function setupTabs() {
  const buttons = Array.from(document.querySelectorAll(".panel-tabs .tab-btn"));
  function activate(btn, focus = false) {
    buttons.forEach(b => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.setAttribute("tabindex", on ? "0" : "-1");
    });
    const tabId = btn.dataset.tab;
    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === tabId);
    });
    const workspaceOnly = tabId !== "filtersPanel";
    document.querySelector(".app-shell")?.classList.toggle("work-panel-active", workspaceOnly);
    if (workspaceOnly) showScreen("filters");
    if (tabId === "studyPanel" && studyScopeDirty) updateStudyScope({ force: true });
    if (focus) btn.focus();
  }
  buttons.forEach((btn, idx) => {
    btn.addEventListener("click", () => activate(btn));
    btn.addEventListener("keydown", e => {
      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % buttons.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + buttons.length) % buttons.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = buttons.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        activate(buttons[nextIdx], true);
      }
    });
  });
}

// Tiny haptic helper — silently no-ops where unsupported.
function vibe(ms) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch {}
}

// Horizontal swipes on the panel shell cycle through the top panel tabs.
function setupSwipeTabs() {
  const shell = document.querySelector(".panel-shell");
  if (!shell) return;
  if (typeof window === "undefined" || !window.matchMedia) return;
  const mql = window.matchMedia("(max-width: 640px) and (pointer: coarse)");
  let enabled = mql.matches;
  const onChange = () => { enabled = mql.matches; };
  if (mql.addEventListener) mql.addEventListener("change", onChange);
  else if (mql.addListener) mql.addListener(onChange);

  const IGNORE_SEL = [
    "input",
    "textarea",
    "select",
    "button",
    ".pill-group",
    ".fuente-list",
    ".session-bar",
    ".panel-tabs",
    ".toolbar-controls",
    ".column-control-list",
    ".filter-grid",
    ".table-scroll",
    ".reverse-presets-list"
  ].join(", ");
  let startX = 0, startY = 0, startT = 0, tracking = false;

  shell.addEventListener("touchstart", e => {
    if (!enabled || e.touches.length !== 1) { tracking = false; return; }
    if (e.target.closest && e.target.closest(IGNORE_SEL)) { tracking = false; return; }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startT = Date.now();
    tracking = true;
  }, { passive: true });

  shell.addEventListener("touchmove", e => {
    if (!tracking) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) tracking = false;
    if (tracking && Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      e.preventDefault();
    }
  }, { passive: false });

  shell.addEventListener("touchend", e => {
    if (!tracking) return;
    tracking = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Date.now() - startT > 600) return;
    if (Math.abs(dx) < 60) return;
    if (Math.abs(dy) > Math.abs(dx) * 0.7) return;
    const buttons = Array.from(document.querySelectorAll(".panel-tabs .tab-btn"));
    const idx = buttons.findIndex(b => b.classList.contains("active"));
    if (idx < 0) return;
    const next = dx < 0 ? idx + 1 : idx - 1;
    if (next < 0 || next >= buttons.length) return;
    buttons[next].click();
    vibe(8);
  });
}

function setupResultsDimensions() {
  const select = document.getElementById("resultsDimensionSelect");
  if (!select) return;
  select.value = "pagination";
  select.addEventListener("change", () => {
    for (const dimension of ["pagination", "view", "display", "sort"]) {
      document.getElementById(`resultsPanel${dimension}`).hidden = dimension !== select.value;
    }
    document.getElementById("columnMenuDropdown")?.classList.remove("open");
    document.getElementById("columnMenuBtn")?.setAttribute("aria-expanded", "false");
  });
}

function setupHorizontalScrollAreas() {
  const selector = ".toolbar-controls, .column-control-list, .export-menu-list";
  const canScroll = el => el && el.scrollWidth > el.clientWidth + 1;

  document.addEventListener("wheel", e => {
    const area = e.target.closest?.(selector);
    if (!canScroll(area)) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!delta) return;
    const before = area.scrollLeft;
    area.scrollLeft += delta;
    if (area.scrollLeft !== before) e.preventDefault();
  }, { passive: false });

  document.querySelectorAll(selector).forEach(area => {
    let pointerId = null;
    let startX = 0;
    let startLeft = 0;
    let dragging = false;
    let suppressClick = false;

    area.addEventListener("pointerdown", e => {
      if (e.button !== 0 || !canScroll(area)) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startLeft = area.scrollLeft;
      dragging = false;
      suppressClick = false;
    });

    area.addEventListener("pointermove", e => {
      if (pointerId !== e.pointerId) return;
      const dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) < 5) return;
      if (!dragging) {
        dragging = true;
        suppressClick = true;
        area.classList.add("is-dragging");
        try { area.setPointerCapture(pointerId); } catch {}
      }
      area.scrollLeft = startLeft - dx;
      e.preventDefault();
    });

    const endDrag = e => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      dragging = false;
      area.classList.remove("is-dragging");
    };
    area.addEventListener("pointerup", endDrag);
    area.addEventListener("pointercancel", endDrag);
    area.addEventListener("click", e => {
      if (!suppressClick) return;
      suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
    }, true);
  });
}

function syncFuenteMode(card) {
  card.classList.remove("about-sources-revealed");
  const active = card.querySelector(".field-btn.active");
  const editingSourceText = editingGroupId && activeFilters.some(f => f.owner === editingGroupId && f.field === "Fuente" && f.type !== "fuenteSet");
  card.classList.toggle("fuente-mode", active?.dataset.field === "Fuente" && !editingSourceText);
}

function updateFilterPlaceholders(card) {
  const fieldBtn = card.querySelector(".field-btn.active");
  const campo = (fieldBtn?.dataset.placeholderLabel || fieldBtn?.textContent.trim() || "").toLowerCase();
  const scopeBtn = card.querySelector(".scope-btn.active");
  const casilla = (scopeBtn?.dataset.placeholderLabel || scopeBtn?.textContent.trim() || "").toLowerCase();
  card.querySelectorAll(".field-btn, .scope-btn").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
  });
  card.querySelectorAll(".filter-input[data-mode]").forEach(input => {
    const mode = input.dataset.mode;
    const negate = input.dataset.negate === "true";
    const key = `placeholder.${mode}.${negate ? "excl" : "incl"}`;
    const label = t(key).replace("{campo}", campo).replace("{casilla}", casilla);
    input.placeholder = label;
    input.setAttribute("aria-label", [campo, casilla, label].filter(Boolean).join(". "));
  });
  updateScopeIntent(card, scopeBtn?.dataset.scope);
}

function updateScopeIntent(card, selectedScope) {
  if (!card) return;
  const scope = normalizeScopeChoice(selectedScope || card.querySelector(".scope-btn.active")?.dataset.scope || AUTO_SCOPE);
  const intent = card.querySelector("[data-scope-intent]");
  if (intent) {
    const key = `scope.intent.${scope}`;
    intent.dataset.i18n = key;
    setTranslatedText(intent, key);
  }
  card.querySelectorAll(".scope-btn[data-scope]").forEach(btn => {
    const btnScope = normalizeScopeChoice(btn.dataset.scope);
    const label = btn.querySelector(".btn-label")?.textContent.trim()
      || btn.dataset.placeholderLabel
      || btn.textContent.trim();
    const intentText = t(`scope.intent.${btnScope}`);
    btn.setAttribute("title", intentText);
    btn.setAttribute("aria-label", label ? `${label}. ${intentText}` : intentText);
  });
}

function setFilterGridSide(card, side, options = {}) {
  if (!card) return;
  const nextSide = side === "exclude" ? "exclude" : "include";
  card.dataset.filterSide = nextSide;

  card.querySelectorAll("[data-filter-side-choice]").forEach(btn => {
    const active = btn.dataset.filterSideChoice === nextSide;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const toggle = card.querySelector("[data-filter-side-toggle]");
  if (toggle) {
    toggle.classList.toggle("is-exclude", nextSide === "exclude");
    toggle.setAttribute("aria-pressed", nextSide === "exclude" ? "true" : "false");
  }

  if (!options.preserveFocus) return;
  const active = document.activeElement;
  if (!active?.matches?.(".filter-input") || !card.contains(active)) return;
  const target = card.querySelector(
    `.filter-input[data-mode="${active.dataset.mode}"][data-negate="${nextSide === "exclude" ? "true" : "false"}"]`
  );
  if (target) target.focus();
}

function setupFilterCards() {
  FILTER_OWNERS.forEach(owner => setupFilterCard(owner));
}

function setupFilterCard(owner) {
  const card = document.querySelector(`.filter-card[data-owner="${owner}"]`);
  if (!card) return;
  const container = card.parentElement;

  const fieldButtons = card.querySelectorAll(".field-btn");
  fieldButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      fieldButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      syncFuenteMode(card);
      updateFilterPlaceholders(card);
    });
  });
  syncFuenteMode(card);
  updateFilterPlaceholders(card);
  setFilterGridSide(card, card.dataset.filterSide || "include");

  const sideToggle = card.querySelector("[data-filter-side-toggle]");
  if (sideToggle) {
    sideToggle.addEventListener("click", () => {
      const current = card.dataset.filterSide === "exclude" ? "exclude" : "include";
      setFilterGridSide(card, current === "exclude" ? "include" : "exclude", { preserveFocus: true });
    });
  }

  card.querySelectorAll("[data-filter-side-choice]").forEach(btn => {
    btn.addEventListener("click", () => {
      setFilterGridSide(card, btn.dataset.filterSideChoice, { preserveFocus: true });
    });
  });

  const scopeButtons = card.querySelectorAll(".scope-btn");
  scopeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      scopeButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateFilterPlaceholders(card);
    });
  });

  const addBtn = card.querySelector(".add-btn");
  if (addBtn) {
    addBtn.addEventListener("click", () => commitFilterCard());
  }

  const cardInputs = card.querySelectorAll(".filter-input");
  cardInputs.forEach(input => {
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        submitFilterCardFromKeyboard(card);
      }
    });
  });
  setupFilterInputDrag(card);

  const clearBtn = card.querySelector(".clear-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => clearFilterCard(owner));
  }

  const regexButtons = card.querySelectorAll(".regex-insert");
  regexButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const insert = btn.dataset.insert || "";
      let target = getActiveRegexTarget(card, btn);
      if (!target) return;
      if (btn.classList.contains("regex-insert-alt")) {
        const altInput = btn.closest(".regex-toolbar")?.querySelector(".regex-alt-input");
        const raw = altInput ? (altInput.value || altInput.placeholder || "").trim() : "";
        if (!raw) return;
        // Soporta separadores por coma o barra vertical, agrupados
        const parts = raw.split(/[|,]+/).map(s => s.trim()).filter(Boolean);
        if (!parts.length) return;
        const body = parts.join("|");
        insertAtCursor(target, `(?:${body})`);
      } else {
        insertAtCursor(target, insert);
      }
      target.focus();
    });
  });
}

function setupFilterInputDrag(card) {
  const grid = card.querySelector(".filter-grid");
  if (!grid || grid.dataset.inputDragReady === "true") return;
  grid.dataset.inputDragReady = "true";
  ensureFilterDragHandles(grid);

  const HOLD_DELAY = 320;
  const TOUCH_SCROLL_CANCEL_PX = 12;
  const POINTER_DRIFT_CANCEL_PX = 18;
  let active = null;
  let suppressClick = false;

  function clearHoldTimer() {
    if (active?.holdTimer) {
      clearTimeout(active.holdTimer);
      active.holdTimer = null;
    }
  }

  function isVisibleInput(input) {
    if (!input) return false;
    const rect = input.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function setDropTarget(input) {
    if (!active || active.dropTarget === input) return;
    active.dropTarget?.classList.remove("filter-input-drop-target", "filter-input-drop-target-filled");
    active.dropTarget = input;
    if (!input) return;
    input.classList.add("filter-input-drop-target");
    if (input.value.trim()) input.classList.add("filter-input-drop-target-filled");
  }

  function resetDragState() {
    clearHoldTimer();
    if (active) {
      active.source?.classList.remove("filter-input-drag-source");
      active.dropTarget?.classList.remove("filter-input-drop-target", "filter-input-drop-target-filled");
      if (active.ghost) active.ghost.remove();
      if (active.source?.releasePointerCapture && active.source.hasPointerCapture?.(active.pointerId)) {
        try { active.source.releasePointerCapture(active.pointerId); } catch {}
      }
    }
    grid.classList.remove("filter-grid-dragging");
    document.body.classList.remove("filter-value-dragging");
    active = null;
  }

  function updateGhost(x, y) {
    if (!active?.ghost) return;
    active.ghost.style.left = `${x}px`;
    active.ghost.style.top = `${y}px`;
  }

  function findDropTarget(x, y) {
    const el = document.elementFromPoint(x, y);
    const input = el?.closest?.(".filter-input")
      || el?.closest?.(".filter-input-wrap")?.querySelector(".filter-input");
    if (!input || !card.contains(input) || !isVisibleInput(input)) return null;
    return input;
  }

  function dispatchValueEvents(input) {
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function focusInputEnd(input) {
    input.focus({ preventScroll: true });
    const pos = input.value.length;
    try {
      input.setSelectionRange(pos, pos);
    } catch {}
  }

  function moveOrSwapValue(source, target, sourceValue) {
    if (!target || target === source) return false;
    const targetValue = target.value;
    target.value = sourceValue;
    source.value = targetValue.trim() ? targetValue : "";
    dispatchValueEvents(source);
    dispatchValueEvents(target);
    focusInputEnd(target);
    return true;
  }

  function beginDrag() {
    if (!active || active.dragging || !active.source.value.trim()) {
      resetDragState();
      return;
    }
    active.dragging = true;
    active.holdTimer = null;
    active.value = active.source.value;
    active.source.blur();
    active.source.classList.add("filter-input-drag-source");
    grid.classList.add("filter-grid-dragging");
    document.body.classList.add("filter-value-dragging");

    const ghost = document.createElement("div");
    ghost.className = "filter-drag-ghost";
    ghost.textContent = active.value;
    document.body.appendChild(ghost);
    active.ghost = ghost;
    updateGhost(active.lastX, active.lastY);

    if (active.source.setPointerCapture) {
      try { active.source.setPointerCapture(active.pointerId); } catch {}
    }
    setDropTarget(findDropTarget(active.lastX, active.lastY));
    vibe(8);
  }

  grid.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    const handle = e.target.closest?.(".filter-input-drag-handle");
    if (!handle || !grid.contains(handle)) return;
    e.preventDefault();
    const source = handle.closest(".filter-input-wrap")?.querySelector(".filter-input");
    if (!source || !source.value.trim() || !isVisibleInput(source)) return;
    resetDragState();
    active = {
      source,
      pointerId: e.pointerId,
      pointerType: e.pointerType || "mouse",
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      dragging: false,
      dropTarget: null,
      ghost: null,
      value: source.value,
      holdTimer: null
    };
    active.holdTimer = setTimeout(beginDrag, HOLD_DELAY);
  });

  document.addEventListener("pointermove", e => {
    if (!active || e.pointerId !== active.pointerId) return;
    active.lastX = e.clientX;
    active.lastY = e.clientY;

    if (!active.dragging) {
      const dx = e.clientX - active.startX;
      const dy = e.clientY - active.startY;
      const distance = Math.hypot(dx, dy);
      const isTouchLike = active.pointerType === "touch" || active.pointerType === "pen";
      if (isTouchLike && Math.abs(dy) > TOUCH_SCROLL_CANCEL_PX && Math.abs(dy) > Math.abs(dx)) {
        resetDragState();
        return;
      }
      if (!isTouchLike && distance > POINTER_DRIFT_CANCEL_PX) {
        resetDragState();
      }
      return;
    }

    e.preventDefault();
    updateGhost(e.clientX, e.clientY);
    setDropTarget(findDropTarget(e.clientX, e.clientY));
  }, { passive: false });

  document.addEventListener("pointerup", e => {
    if (!active || e.pointerId !== active.pointerId) return;
    if (!active.dragging) {
      resetDragState();
      return;
    }
    e.preventDefault();
    suppressClick = true;
    const moved = moveOrSwapValue(active.source, active.dropTarget, active.value);
    resetDragState();
    if (moved) vibe(8);
    window.setTimeout(() => { suppressClick = false; }, 0);
  }, { passive: false });

  document.addEventListener("pointercancel", e => {
    if (!active || e.pointerId !== active.pointerId) return;
    resetDragState();
  });

  grid.addEventListener("click", e => {
    if (!suppressClick) return;
    if (!e.target.closest?.(".filter-input")) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  grid.addEventListener("contextmenu", e => {
    if (!active?.dragging && !suppressClick) return;
    e.preventDefault();
  });
}

function ensureFilterDragHandles(grid) {
  grid.querySelectorAll(".filter-input").forEach(input => {
    if (input.closest(".filter-input-wrap")) return;
    const wrap = document.createElement("span");
    wrap.className = "filter-input-wrap";
    wrap.dataset.mode = input.dataset.mode || "";
    wrap.dataset.negate = input.dataset.negate || "false";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);

    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "filter-input-drag-handle";
    handle.dataset.i18nAriaLabel = "grid.dragHandle";
    handle.dataset.i18nTitle = "grid.dragHandle";
    handle.setAttribute("aria-label", t("grid.dragHandle"));
    handle.setAttribute("title", t("grid.dragHandle"));
    handle.innerHTML = spriteIconMarkup("icon-drag-handle", "filter-input-drag-icon");
    wrap.appendChild(handle);
  });
}

function submitFilterCardFromKeyboard(card) {
  const targetCard = card || document.querySelector(".filter-card[data-owner='f1']");
  const submitBtn = targetCard?.querySelector(".add-btn");
  if (submitBtn && !submitBtn.disabled) {
    submitBtn.click();
    return;
  }
  commitFilterCard();
}

function commitFilterCard() {
  const card = document.querySelector(".filter-card[data-owner='f1']");
  if (!card) return;

  const field = card.querySelector(".field-btn.active")?.dataset.field;
  const scopeChoice = normalizeScopeChoice(card.querySelector(".scope-btn.active")?.dataset.scope || AUTO_SCOPE);
  if (!field) return;
  const originalFilters = editingGroupId ? activeFilters.filter(f => f.owner === editingGroupId) : [];
  if (field === "Fuente" && !originalFilters.some(f => f.field === "Fuente" && f.type !== "fuenteSet")) return;

  const inputs = [];
  card.querySelectorAll(".filter-input").forEach(input => {
    const raw = sanitizeInput(input.value);
    if (!raw) return;
    inputs.push({ raw, mode: input.dataset.mode, negate: input.dataset.negate === "true" });
  });
  if (!inputs.length) return;

  const isEditing = editingGroupId !== null;
  const groupId = isEditing ? editingGroupId : `group_${++groupCounter}`;
  const logic = currentCommitLogic;

  // Remove existing filters for this group (re-commit or live-preview cleanup)
  activeFilters = activeFilters.filter(f => f.owner !== groupId && f.owner !== "f1");

  inputs.forEach(({ raw, mode, negate }) => {
    const original = originalFilters.find(f => f.field === field && f.mode === mode && !!f.negate === negate)
      || (originalFilters.length === 1 && originalFilters[0].field === field ? originalFilters[0] : null);
    const originalScopeChoice = getGroupScopeChoice(groupId, originalFilters);
    const preserveExplicitScope = original && !original.scopeChoice
      && (original.reversePreset || original.type === "reversePreset" || original.type === "reverse")
      && scopeChoice === originalScopeChoice;
    const resolvedScope = preserveExplicitScope ? original.scope : resolveInputScope(scopeChoice, raw);
    // Word-scope AND filters share a wordGroupId so same-group word conditions
    // are tested against the same word. Phrase filters remain phrase-scoped.
    const wordGroupId = (resolvedScope === "word" && logic === "AND" && (!original || (!original.reversePreset && original.type !== "reversePreset" && original.type !== "reverse"))) ? groupId : null;
    const extras = wordGroupId
      ? { owner: groupId, wordGroupId, scopeChoice }
      : { owner: groupId, scopeChoice };
    // The card edits value/mode/logic; retain semantics it cannot represent.
    if (original) {
      for (const key of ["type", "fields", "strictCompare", "reversePreset"]) {
        if (original[key] !== undefined) extras[key] = original[key];
      }
      if (preserveExplicitScope) delete extras.scopeChoice;
    }
    appendFilter(field, mode, raw, logic, negate, resolvedScope, extras);
  });

  if (isEditing) {
    // Update groupOrder entry logic in case user switched AND/OR during edit
    const entry = groupOrder.find(g => g.id === groupId);
    if (entry) {
      entry.logic = logic;
      entry.scopeChoice = scopeChoice;
    }
  } else {
    groupOrder.push({ id: groupId, logic, scopeChoice });
  }

  // Reset edit state and card
  editingGroupId = null;
  syncFuenteMode(card);
  const addBtn = card.querySelector(".add-btn");
  if (addBtn) setButtonState(addBtn, "action.add", "icon-plus");
  card.querySelectorAll(".filter-input").forEach(i => (i.value = ""));
  setFilterGridSide(card, "include");
  applyFilters();
  refreshSessionLabel();
  vibe(8);
}

function clearFilterCard(owner) {
  const card = document.querySelector(`.filter-card[data-owner="${owner}"]`);
  if (card) {
    card.querySelectorAll(".filter-input").forEach(input => (input.value = ""));
    setFilterGridSide(card, "include");
  }
  if (editingGroupId) cancelEdit();
  removeOwnerFilters(owner);
  resetComentarioState();
  applyFilters();
  vibe(8);
}

function cancelEdit() {
  editingGroupId = null;
  const card = document.querySelector(".filter-card[data-owner='f1']");
  if (card) {
    syncFuenteMode(card);
    const addBtn = card.querySelector(".add-btn");
    if (addBtn) setButtonState(addBtn, "action.add", "icon-plus");
    setFilterGridSide(card, "include");
  }
  // Remove any chip-editing class (chips will re-render on applyFilters)
}

function loadGroupForEditing(groupId) {
  const card = document.querySelector(".filter-card[data-owner='f1']");
  if (!card) return;

  const filters = activeFilters.filter(f => f.owner === groupId);
  if (!filters.length) return;

  editingGroupId = groupId;
  document.getElementById("tab-filtersPanel")?.click();
  const field = filters[0].field;
  const scope = getGroupScopeChoice(groupId, filters);
  const logic = filters[0].logic || "AND";

  // Set field pill
  card.querySelectorAll(".field-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.field === field);
  });
  syncFuenteMode(card);

  // Set scope pill
  card.querySelectorAll(".scope-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.scope === scope);
  });
  updateFilterPlaceholders(card);

  // Set logic toggle
  setLogicToggle(logic);

  // Fill inputs — clear all first, then populate
  const allInputs = Array.from(card.querySelectorAll(".filter-input"));
  allInputs.forEach(input => (input.value = ""));

  filters.forEach(f => {
    const match = allInputs.find(
      inp => inp.dataset.mode === f.mode && (inp.dataset.negate === "true") === f.negate && !inp.value
    );
    if (match) match.value = f.value;
  });
  const preferredSideFilter = filters.find(f => !f.negate) || filters.find(f => f.negate);
  setFilterGridSide(card, preferredSideFilter?.negate ? "exclude" : "include");

  // Set editing state
  editingGroupId = groupId;
  const addBtn = card.querySelector(".add-btn");
  if (addBtn) setButtonState(addBtn, "action.update", "icon-check");

  // Re-render chips to show editing highlight
  renderActiveFilterChips();

  // Focus the first populated input
  const firstFilled = allInputs.find(i => i.value);
  if (firstFilled) firstFilled.focus();
}

function insertAtCursor(input, text) {
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  const before = input.value.slice(0, start);
  const after = input.value.slice(end);
  input.value = before + text + after;
  const pos = start + text.length;
  input.selectionStart = pos;
  input.selectionEnd = pos;
}

function getActiveRegexTarget(card, originBtn) {
  if (lastFocusedInput && card.contains(lastFocusedInput)) {
    return lastFocusedInput;
  }
  const active = document.activeElement;
  if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA") && card.contains(active)) {
    return active;
  }
  if (originBtn) {
    const row = originBtn.closest(".grid-row");
    if (row) {
      const sideNegate = card.dataset.filterSide === "exclude" ? "true" : "false";
      const preferred = row.querySelector(`.filter-input[data-negate="${sideNegate}"]`) || row.querySelector(".filter-input");
      if (preferred) return preferred;
    }
  }
  const sideNegate = card.dataset.filterSide === "exclude" ? "true" : "false";
  return card.querySelector(`.filter-input[data-negate="${sideNegate}"]`) || card.querySelector(".filter-input");
}

function initCardNavigation() {
  filterCards = Array.from(document.querySelectorAll(".filter-card"));
}

function removeOwnerFilters(owner) {
  activeFilters = activeFilters.filter(filter => filter.owner !== owner);
}

function getDominantLemmaFilter(filters = activeFilters) {
  const substantiveFilters = (filters || []).filter(filter => filter.type !== "fuenteSet");
  if (!substantiveFilters.length) return null;
  if (substantiveFilters.some(filter => String(filter.logic || "AND").toUpperCase() === "OR")) {
    return null;
  }
  const candidates = substantiveFilters.filter(filter =>
    !filter.negate &&
    filter.field === "Editado" &&
    normalizeScope(filter.scope) === "word" &&
    filter.mode === "exact" &&
    String(filter.logic || "AND").toUpperCase() === "AND"
  );
  return candidates.length === 1 ? candidates[0] : null;
}

function hasActiveFilterChips(filters = activeFilters) {
  return (filters || []).some(filter =>
    filter.type !== "fuenteSet" &&
    filter.owner !== FUENTE_OWNER &&
    filter.owner !== "f1"
  );
}

function isUnfilteredBrowseState(filters = activeFilters) {
  return !hasActiveFilterChips(filters);
}

function shouldDeferUntilFullData() {
  if (dataRowsComplete || !dataRowsBootstrapped) return false;
  if (!isDefaultFuenteSelection()) return true;
  if (tableViewMode !== "rows") return true;
  if (sortKeys.length) return true;
  if (displayOffset !== 0) return true;
  if (maxDisplayRows > dataRows.length) return true;
  return hasActiveFilterChips(activeFilters);
}

function queueFullDataRefresh() {
  if (shouldRequireBackendSearch()) {
    renderBackendRequiredState();
    return;
  }
  pendingFullDataRefresh = true;
  setTableStatusMessage(t("table.status.fullLoading"));
  updateScrollNavBadges({ resultCount: bootstrapTotalRows || lastRenderTotal });
  ensureFullDataLoad();
}

function buildRankingContext(rows) {
  const context = {
    dominantLemmaFilter: getDominantLemmaFilter(activeFilters),
    exactCount: 0,
    phraseCount: 0,
    usesLemmaTiering: false,
    getTier: () => 2
  };

  if (!context.dominantLemmaFilter) return context;

  const tierCache = new WeakMap();
  const query = buildFilterQuery(context.dominantLemmaFilter);
  const mode = context.dominantLemmaFilter.mode;

  context.getTier = row => {
    if (tierCache.has(row)) return tierCache.get(row);
    const entry = getNormalizedEntry(row, context.dominantLemmaFilter.field);
    const useLoose = query.allowLoose;
    const words = query.accentSensitive
      ? entry.wordsWithAccents
      : (oldSpanishMode && entry.wordsOS) ? entry.wordsOS : entry.words;
    const matched = words.some(wordEntry => {
      const candidate = useLoose ? wordEntry.loose : wordEntry.raw;
      return candidateMatchesQuery(candidate, query, mode, useLoose);
    });
    const tier = !matched ? 2 : words.length === 1 ? 0 : 1;
    tierCache.set(row, tier);
    return tier;
  };

  rows.forEach(row => {
    const tier = context.getTier(row);
    if (tier === 0) context.exactCount += 1;
    else if (tier === 1) context.phraseCount += 1;
  });

  context.usesLemmaTiering = context.exactCount > 0 || context.phraseCount > 0;
  return context;
}

function buildRankingSummary(context, manualOverride = false) {
  if (!context || !context.dominantLemmaFilter) return null;
  const detailKey = manualOverride ? "table.status.detail.manual" : "table.status.detail.auto";
  return t(detailKey, {
    exact: context.exactCount,
    phrase: context.phraseCount
  });
}

function getRankingComparator(context, options = {}) {
  if (options.randomizeBrowse) {
    return compareBrowseOrder;
  }
  if (context && context.usesLemmaTiering) {
    return (a, b) => compareLemmaPriority(a, b, context);
  }
  return comparePriorityOrder;
}

function getRankedPage(rows, comparator, offset, pageSize) {
  if (!rows.length || pageSize <= 0) return [];
  const limit = Math.min(rows.length, Math.max(0, offset) + pageSize);
  if (limit <= 0) return [];
  // For the common first-page case, avoid sorting the entire result set.
  // Once the requested prefix is large, native full sort is faster and simpler.
  if (limit > rows.length / 2) {
    return rows.slice().sort(comparator).slice(offset, offset + pageSize);
  }

  const heap = [];
  rows.forEach(row => {
    if (heap.length < limit) {
      heapPushWorstFirst(heap, row, comparator);
      return;
    }
    if (comparator(row, heap[0]) < 0) {
      heap[0] = row;
      heapSiftDownWorstFirst(heap, 0, comparator);
    }
  });
  heap.sort(comparator);
  return heap.slice(offset, offset + pageSize);
}

function heapIsWorse(a, b, comparator) {
  return comparator(a, b) > 0;
}

function heapPushWorstFirst(heap, row, comparator) {
  heap.push(row);
  let idx = heap.length - 1;
  while (idx > 0) {
    const parent = (idx - 1) >> 1;
    if (!heapIsWorse(heap[idx], heap[parent], comparator)) break;
    [heap[idx], heap[parent]] = [heap[parent], heap[idx]];
    idx = parent;
  }
}

function heapSiftDownWorstFirst(heap, idx, comparator) {
  const len = heap.length;
  while (true) {
    const left = idx * 2 + 1;
    const right = left + 1;
    let worst = idx;
    if (left < len && heapIsWorse(heap[left], heap[worst], comparator)) worst = left;
    if (right < len && heapIsWorse(heap[right], heap[worst], comparator)) worst = right;
    if (worst === idx) break;
    [heap[idx], heap[worst]] = [heap[worst], heap[idx]];
    idx = worst;
  }
}

function applyFilters(initial = false, options = {}) {
  clearIdleCsvExportStatus();
  invalidatePairFinderIfChanged();
  // An empty selection is distinct from all sources, including while an older
  // worker/API request or lazy hydration is still completing.
  if (selectedFuentes.size === 0) {
    lazyHydrationToken++;
    pendingFullDataRefresh = false;
    displayOffset = 0;
    pageScrollByOffset.clear();
    lastFilteredRows = [];
    lastRenderRows = [];
    lastRenderTotal = 0;
    lastLemmaItems = [];
    lastLemmaItemsArePage = false;
    lastLemmaRowTotal = 0;
    lastLemmaPageOffsets = [0];
    lastRankingSummary = null;
    renderActiveFilterChips();
    renderTable([], 0);
    requestStudyScopeUpdate();
    updateUrlHash();
    return;
  }
  const useSearchApiRows = shouldUseSearchApiPath();
  if (!dataRows.length && !lazyMetaRows && !useSearchApiRows) return;
  if (!options.keepOffset) {
    displayOffset = 0;
    pageScrollByOffset.clear();
  }
  const useLazyRows = shouldUseLazyQueryPath();
  if (useSearchApiRows) {
    bumpHighlightCache();
    const querySignature = getLazyQuerySignature();
    const requestSignature = getSearchApiRequestSignature(querySignature);
    if (searchApiResult?.requestSignature === requestSignature) {
      if (applySearchApiResult(searchApiResult, options)) return;
    }
    renderActiveFilterChips();
    // Keep the shareable route in sync while the backend request is pending.
    // The result handler updates it again after rows arrive.
    updateUrlHash();
    queueSearchApiQuery(querySignature, requestSignature, options);
    return;
  }
  if (getSearchApiEndpoint()) {
    renderActiveFilterChips();
    renderSearchApiUnavailableState(options);
    return;
  }
  if (useLazyRows && shouldUseLazyWorkerPath()) {
    bumpHighlightCache();
    const querySignature = getLazyQuerySignature();
    const requestSignature = getLazyPageRequestSignature(querySignature);
    if (lazyWorkerResult?.requestSignature === requestSignature) {
      if (applyLazyWorkerResult(lazyWorkerResult, options)) return;
    }
    renderActiveFilterChips();
    queueLazyWorkerQuery(querySignature, requestSignature, options);
    return;
  }
  if (useLazyRows) {
    const signature = getLazyQuerySignature();
    if (lazyActiveSignature !== signature || !Array.isArray(lazyActiveMatches)) {
      renderActiveFilterChips();
      queueLazyQueryRefresh(signature, options);
      return;
    }
  }
  if (!useLazyRows && shouldDeferUntilFullData()) {
    renderActiveFilterChips();
    queueFullDataRefresh();
    return;
  }
  bumpHighlightCache();
  const sourceRows = useLazyRows ? lazyActiveMatches : dataRows;
  let matches;
  if (!activeFilters.length) {
    matches = sourceRows.slice();
  } else {
    buildEvalContext();
    matches = sourceRows.filter(row => evaluateTextFilters(row));
  }
  lastFilteredRows = matches;

  if (tableViewMode === "lemmas") {
    const lemmaItems = buildLemmaItemsFromRows(matches);
    lastLemmaItems = lemmaItems;
    lastLemmaItemsArePage = false;
    lastLemmaRowTotal = matches.length;
    lastLemmaPageOffsets = computeLemmaPageOffsets(lemmaItems, maxDisplayRows);
    const total = lemmaItems.length;
    if (displayOffset >= total) {
      displayOffset = lastLemmaPageOffsets[lastLemmaPageOffsets.length - 1] || 0;
    } else {
      displayOffset = lastLemmaPageOffsets[findLemmaPageIndex(displayOffset)] || 0;
    }
    lastRenderRows = [];
    lastRenderTotal = total;
    lastRankingSummary = null;
    renderTable([], total);
    updateSortIndicators();
    restoreScroll(options);
    renderActiveFilterChips();
    requestStudyScopeUpdate();
    updateUrlHash();
    return;
  }

  const rankingContext = buildRankingContext(matches);
  const rankingComparator = getRankingComparator(rankingContext, {
    randomizeBrowse: isUnfilteredBrowseState(activeFilters)
  });
  const total = matches.length;
  if (displayOffset >= total) {
    displayOffset = Math.max(0, Math.ceil(total / maxDisplayRows) - 1) * maxDisplayRows;
  }
  let paged;
  if (sortKeys.length) {
    if (sortScope === "page") {
      paged = getRankedPage(matches, rankingComparator, displayOffset, maxDisplayRows);
      applyManualSort(paged, sortKeys);
    } else {
      const sorted = matches.slice();
      applyManualSort(sorted, sortKeys);
      paged = sorted.slice(displayOffset, displayOffset + maxDisplayRows);
    }
  } else {
    paged = getRankedPage(matches, rankingComparator, displayOffset, maxDisplayRows);
  }
  lastRenderRows = paged.slice();
  lastRenderTotal = total;
  lastRankingSummary = buildRankingSummary(rankingContext, sortKeys.length > 0);
  renderTable(paged, total);
  if (useLazyRows) {
    hydrateLazyRowsForPage(paged, total, options).catch(err => {
      console.warn("Lazy page hydration failed.", err);
    });
  }
  updateSortIndicators();
  restoreScroll(options);
  renderActiveFilterChips();
  requestStudyScopeUpdate();
  updateUrlHash();
}

function renderTable(rows, totalCount) {
  const tbody = document.querySelector("#dataTable tbody");
  if (!tbody) return;
  const scroller = getTableScrollElement();
  const savedScroll = scroller ? scroller.scrollTop : 0;
  tbody.innerHTML = "";
  mobileRowById.clear();
  expandableComments.clear();

  syncDataPanelViewAttribute();

  if (tableViewMode === "lemmas") {
    closeComentarioCard();
    renderLemmasIntoTbody(tbody, totalCount);
    updateTableStatusForLemmas(totalCount);
    updatePaginationControls(totalCount);
    updateLemmaToggleButton();
    if (scroller) scroller.scrollTop = savedScroll;
    return;
  }

  if (!rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = TABLE_FIELDS.filter(f => !hiddenColumns.has(f.key)).length;
    td.className = "table-empty";
    const filtered = activeFilters.length > 0 || selectedFuentes.size < FUENTE_OPTIONS.length;
    td.textContent = t(filtered ? "table.empty.filtered" : "table.empty");
    tr.appendChild(td);
    tbody.appendChild(tr);
  } else {
    let stripeIdx = 0;
    rows.forEach(row => {
      const { tr, comentarioMeta } = buildDataRow(row);
      if (stripeIdx % 2 === 0) tr.classList.add("stripe-alt");
      stripeIdx++;
      tbody.appendChild(tr);
      appendMobileDetailRowAfter(tr, row);
      if (comentarioMeta) syncComentarioCell(comentarioMeta);
    });
  }

  updateTableStatus(rows.length, totalCount);
  updatePaginationControls(totalCount);
  syncComentarioCard(rows);
  updateLemmaToggleButton();

  if (scroller) scroller.scrollTop = savedScroll;
}

function buildDataRow(row) {
  const tr = document.createElement("tr");
  const rowId = getMobileRowId(row);
  if (row.record_id) tr.dataset.recordId = row.record_id;
  if (rowId) {
    tr.dataset.mobileRowId = rowId;
    mobileRowById.set(rowId, row);
  }
  let comentarioMeta = null;
  let mobileToggleAttached = false;

  TABLE_FIELDS.forEach(field => {
    const td = document.createElement("td");
    td.dataset.field = field.key;
    if (field.key === "Comentario") {
      const parts = getDisplayParts(row, field.key);
      const raw = parts.primary;
      const safe = raw == null ? "" : String(raw);
      if (!safe.trim()) {
        td.textContent = "";
      } else {
        td.classList.add("comentario-cell");
        const content = document.createElement("div");
        content.className = "comentario-text collapsed";
        const primary = document.createElement("div");
        primary.className = "display-layer-primary";
        primary.innerHTML = applyHighlights(safe, getPrimaryDisplayHighlightField(field.key));
        content.appendChild(primary);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "comentario-toggle";
        btn.addEventListener("click", e => {
          e.stopPropagation();
          toggleComentarioForRow(row, tr, content, btn, btn);
        });
        td.appendChild(content);
        td.appendChild(btn);
        comentarioMeta = { content, btn, rowId: row._rid };
      }
    } else {
      const parts = getDisplayParts(row, field.key);
      if (field.key === "Traducción") {
        appendLayeredDisplayContent(td, parts, field.key, "traduccion-text");
      } else {
        td.innerHTML = applyHighlights(parts.primary, getPrimaryDisplayHighlightField(field.key));
      }
    }
    if (!mobileToggleAttached && !hiddenColumns.has(field.key)) {
      addMobileRowToggle(td, row);
      mobileToggleAttached = true;
    }
    tr.appendChild(td);
  });

  if (comentarioMeta) {
    const anchorCell = tr.querySelector("td.mobile-row-anchor-cell");
    if (anchorCell) {
      const mobileBtn = document.createElement("button");
      mobileBtn.type = "button";
      mobileBtn.className = "mobile-comentario-open";
      mobileBtn.textContent = t("field.comentario");
      mobileBtn.addEventListener("click", event => {
        event.stopPropagation();
        toggleComentarioForRow(row, tr, comentarioMeta.content, comentarioMeta.btn, mobileBtn);
      });
      anchorCell.appendChild(mobileBtn);
    }
    attachComentarioRowPress(tr, row, comentarioMeta);
  }

  return { tr, comentarioMeta };
}

function getMobileRowId(row) {
  const rawId = row?._rid ?? row?.record_id;
  return rawId === undefined || rawId === null ? "" : String(rawId);
}

// Phone preview: short fields show inline; Comentario opens in the shared card.
const MOBILE_PREVIEW_ORDER = [
  "Editado",
  "Original",
  "Traducción",
  "Fuente",
];
function getMobilePreviewFields() {
  return MOBILE_PREVIEW_ORDER.filter(k =>
    TABLE_FIELDS.some(f => f.key === k) && !hiddenColumns.has(k)
  );
}

function rowHasDetailContent(row) {
  const previewFields = new Set(getMobilePreviewFields());
  for (const field of TABLE_FIELDS) {
    if (hiddenColumns.has(field.key) || field.key === "Comentario") continue;
    if (previewFields.has(field.key)) continue;
    const raw = getDisplayValue(row, field.key);
    if (raw != null && String(raw).trim()) return true;
  }
  return false;
}

function addMobileRowToggle(td, row) {
  const rowId = getMobileRowId(row);
  if (!rowId) return;
  td.classList.add("mobile-row-anchor-cell");

  // Inline the rest of the preview fields under the primary so each row
  // is self-describing without tapping +.
  const previewFields = getMobilePreviewFields();
  previewFields.forEach(key => {
    if (key === td.dataset.field) return;
    const raw = getDisplayValue(row, key);
    const safe = raw == null ? "" : String(raw);
    if (!safe.trim()) return;
    const sub = document.createElement("div");
    const slug = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-").toLowerCase();
    sub.className = `mobile-row-subtitle mobile-row-sub--${slug}`;
    sub.dataset.field = key;
    sub.innerHTML = applyHighlights(safe, key);
    td.appendChild(sub);
  });

  // Only show the +/- toggle if there's actually something behind it.
  if (!rowHasDetailContent(row)) return;

  const expanded = expandedMobileRows.has(rowId);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "mobile-row-toggle";
  btn.dataset.mobileRowToggle = rowId;
  btn.textContent = expanded ? "−" : "+";
  btn.setAttribute("aria-expanded", expanded ? "true" : "false");
  btn.setAttribute("aria-label", t(expanded ? "table.rowDetail.close" : "table.rowDetail.open"));
  td.prepend(btn);
}

function setMobileRowToggleState(rowTr, expanded) {
  if (!rowTr) return;
  rowTr.classList.toggle("mobile-row-expanded", expanded);
  const btn = rowTr.querySelector(".mobile-row-toggle");
  if (!btn) return;
  btn.textContent = expanded ? "−" : "+";
  btn.setAttribute("aria-expanded", expanded ? "true" : "false");
  btn.setAttribute("aria-label", t(expanded ? "table.rowDetail.close" : "table.rowDetail.open"));
}

function getVisibleTableColumnCount() {
  const visible = TABLE_FIELDS.filter(field => !hiddenColumns.has(field.key)).length;
  return Math.max(1, visible || TABLE_FIELDS.length);
}

function buildMobileDetailRow(row) {
  const tr = document.createElement("tr");
  tr.className = "mobile-row-detail-row";
  const rowId = getMobileRowId(row);
  if (rowId) tr.dataset.mobileRowId = rowId;

  const td = document.createElement("td");
  td.className = "mobile-row-detail-cell";
  td.colSpan = Math.max(1, TABLE_FIELDS.length);

  const detail = document.createElement("div");
  detail.className = "mobile-row-detail";

  // Skip preview fields already shown in the anchor cell. User-hidden columns
  // stay hidden here too so column controls behave like desktop.
  const previewFields = new Set(getMobilePreviewFields());
  TABLE_FIELDS.forEach(field => {
    if (hiddenColumns.has(field.key) || field.key === "Comentario") return;
    if (previewFields.has(field.key)) return;
    const raw = getDisplayValue(row, field.key);
    const safe = raw == null ? "" : String(raw);
    if (!safe.trim()) return;

    const item = document.createElement("div");
    item.className = "mobile-detail-field";
    item.dataset.field = field.key;

    const label = document.createElement("div");
    label.className = "mobile-detail-label";
    const labelKey = getFieldI18nKey(field.key);
    label.textContent = labelKey ? t(labelKey) : field.label;

    const value = document.createElement("div");
    value.className = "mobile-detail-value";
    value.innerHTML = applyHighlights(safe, field.key);

    item.appendChild(label);
    item.appendChild(value);
    detail.appendChild(item);
  });

  if (!detail.children.length) {
    const item = document.createElement("div");
    item.className = "mobile-detail-field mobile-detail-field--empty";
    item.textContent = t("table.empty");
    detail.appendChild(item);
  }

  td.appendChild(detail);
  tr.appendChild(td);
  return tr;
}

function appendMobileDetailRowAfter(anchorRow, row) {
  const rowId = getMobileRowId(row);
  if (!anchorRow || !rowId || !expandedMobileRows.has(rowId)) return anchorRow;
  const detailRow = buildMobileDetailRow(row);
  if (anchorRow.classList.contains("lemma-detail-row")) {
    detailRow.classList.add("lemma-detail-row");
    if (anchorRow.dataset.lemma) detailRow.dataset.lemma = anchorRow.dataset.lemma;
  }
  anchorRow.after(detailRow);
  setMobileRowToggleState(anchorRow, true);
  return detailRow;
}

function toggleComentarioForRow(row, rowTr, content, btn, originEl = rowTr) {
  if (!row || !rowTr || !content || !btn || !expandableComments.has(row._rid)) return;
  const isExpanded = expandedComments.has(row._rid);
  if (isExpanded) {
    closeComentarioCard();
  } else {
    expandedComments.clear();
    expandedComments.add(row._rid);
    syncComentarioCard(lastRenderRows);
  }
  syncComentarioButtons();
}

function setupComentarioCard() {
  const closeAndRestoreFocus = () => {
    const selectedId = expandedComments.values().next().value;
    const row = [...document.querySelectorAll("#dataTable tbody tr[data-mobile-row-id]")]
      .find(item => item.dataset.mobileRowId === String(selectedId));
    const returnButton = [...(row?.querySelectorAll(".mobile-comentario-open, .comentario-toggle") || [])]
      .find(button => button.getClientRects().length > 0);
    closeComentarioCard();
    requestAnimationFrame(() => returnButton?.focus({ preventScroll: true }));
  };
  document.getElementById("comentarioCardClose")?.addEventListener("click", closeAndRestoreFocus);
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || document.getElementById("comentarioCard")?.hidden) return;
    event.preventDefault();
    closeAndRestoreFocus();
  });
}

function closeComentarioCard() {
  expandedComments.clear();
  const card = document.getElementById("comentarioCard");
  if (card) {
    card.hidden = true;
    delete card.dataset.rowId;
  }
  syncComentarioButtons();
}

function compactComentarioParagraphBreaks(markup) {
  return String(markup || "").replace(
    /(?:\s*<br\s*\/?>\s*){2,}/gi,
    "<br><span class=\"comentario-paragraph-gap\" aria-hidden=\"true\"></span>"
  );
}

function syncComentarioCard(rows = lastRenderRows) {
  const card = document.getElementById("comentarioCard");
  if (!card) return;
  const selectedId = expandedComments.values().next().value;
  const row = rows.find(item => item._rid === selectedId)
    || [...mobileRowById.values()].find(item => item._rid === selectedId);
  if (!row || !String(getDisplayValue(row, "Comentario") || "").trim()) {
    closeComentarioCard();
    return;
  }
  const entry = getDisplayValue(row, "Editado") || getDisplayValue(row, "Original") || "";
  const source = getDisplayValue(row, "Fuente") || "";
  const changedRow = card.dataset.rowId !== String(selectedId);
  document.getElementById("comentarioCardSource").textContent = [entry, source].filter(Boolean).join(" · ");
  const body = document.getElementById("comentarioCardBody");
  body.innerHTML = compactComentarioParagraphBreaks(
    applyHighlights(getDisplayValue(row, "Comentario"), "Comentario")
  );
  if (changedRow) body.scrollTop = 0;
  card.dataset.rowId = String(selectedId);
  card.hidden = false;
  syncComentarioButtons();
}

function syncComentarioButtons() {
  const selectedId = expandedComments.values().next().value;
  document.querySelectorAll("#dataTable tbody tr[data-mobile-row-id]").forEach(tr => {
    const commentButton = tr.querySelector(".comentario-toggle");
    if (!commentButton) return;
    const content = tr.querySelector(".comentario-text");
    const expanded = selectedId !== undefined && tr.dataset.mobileRowId === String(selectedId);
    tr.classList.toggle("comentario-row-selected", expanded);
    setCommentExpanded(tr.dataset.mobileRowId, content, commentButton, expanded);
  });
}

function attachComentarioRowPress(rowTr, row, meta) {
  rowTr.classList.add("comentario-row-pressable");
  let press = null;
  let clickTimer = 0;

  rowTr.addEventListener("pointerdown", event => {
    if (!canStartComentarioRowPress(event, rowTr)) {
      press = null;
      return;
    }
    press = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
      hadSelection: hasTextSelectionInside(rowTr),
      moved: false
    };
  });

  rowTr.addEventListener("pointermove", event => {
    if (!press || press.pointerId !== event.pointerId) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 6) {
      press.moved = true;
    }
  });

  rowTr.addEventListener("pointercancel", () => {
    press = null;
    if (clickTimer) {
      clearTimeout(clickTimer);
      clickTimer = 0;
    }
  });

  rowTr.addEventListener("click", event => {
    if (!press) return;
    const candidate = press;
    press = null;
    if (!canFinishComentarioRowPress(event, rowTr, candidate)) return;
    if (clickTimer) clearTimeout(clickTimer);
    clickTimer = window.setTimeout(() => {
      clickTimer = 0;
      if (!rowTr.isConnected) return;
      if (hasTextSelectionInside(rowTr)) return;
      toggleComentarioForRow(row, rowTr, meta.content, meta.btn, rowTr);
    }, COMENTARIO_ROW_PRESS_DELAY_MS);
  });

  rowTr.addEventListener("dblclick", () => {
    press = null;
    if (clickTimer) {
      clearTimeout(clickTimer);
      clickTimer = 0;
    }
  });
}

function canStartComentarioRowPress(event, rowTr) {
  if (isPhoneViewport()) return false;
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return false;
  if (closestElement(event.target, "button, a, input, select, textarea, [contenteditable], [role='button']")) {
    return false;
  }
  return rowTr.contains(event.target);
}

function canFinishComentarioRowPress(event, rowTr, press) {
  if (isPhoneViewport()) return false;
  if (event.detail > 1 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return false;
  if (press.moved || press.hadSelection) return false;
  if (closestElement(event.target, "button, a, input, select, textarea, [contenteditable], [role='button']")) {
    return false;
  }
  return !hasTextSelectionInside(rowTr);
}

function closestElement(target, selector) {
  const el = target?.nodeType === Node.ELEMENT_NODE ? target : target?.parentElement;
  return el?.closest?.(selector) || null;
}

function hasTextSelectionInside(root) {
  const selection = window.getSelection?.();
  if (!selection || selection.isCollapsed || !String(selection.toString()).trim()) return false;
  return root.contains(selection.anchorNode) || root.contains(selection.focusNode);
}

function hasActiveTextSelection(root = document.body) {
  const selection = window.getSelection?.();
  if (!selection || selection.isCollapsed || !String(selection.toString()).trim()) return false;
  if (!root || root === document || root === document.body) return true;
  return root.contains(selection.anchorNode) || root.contains(selection.focusNode);
}

function toggleMobileRowDetail(rowTr) {
  if (!rowTr || rowTr.classList.contains("mobile-row-detail-row")) return;
  const rowId = rowTr.dataset.mobileRowId;
  if (!rowId) return;
  const row = mobileRowById.get(rowId);
  if (!row) return;
  const next = rowTr.nextElementSibling;
  const existingDetail = next?.classList.contains("mobile-row-detail-row") && next.dataset.mobileRowId === rowId
    ? next : null;

  if (existingDetail) {
    existingDetail.remove();
    expandedMobileRows.delete(rowId);
    setMobileRowToggleState(rowTr, false);
    return;
  }

  expandedMobileRows.add(rowId);
  const detailRow = buildMobileDetailRow(row);
  if (rowTr.classList.contains("lemma-detail-row")) {
    detailRow.classList.add("lemma-detail-row");
    if (rowTr.dataset.lemma) detailRow.dataset.lemma = rowTr.dataset.lemma;
  }
  rowTr.after(detailRow);
  setMobileRowToggleState(rowTr, true);
}

function setTableStatusMessage(baseText, detailText = "") {
  const targets = [
    document.getElementById("tableStatus")
  ].filter(Boolean);
  targets.forEach(el => {
    if (!detailText) {
      el.textContent = baseText;
      return;
    }
    el.replaceChildren();
    const main = document.createElement("span");
    main.textContent = baseText;
    const detail = document.createElement("span");
    detail.className = "result-info-detail";
    detail.textContent = detailText;
    el.append(main, detail);
  });
}

function setStatus(message) {
  setTableStatusMessage(message);
}

function hasActiveLazyResults() {
  const signature = getLazyQuerySignature();
  return (Array.isArray(lazyActiveMatches) && lazyActiveSignature === signature) ||
    (lazyWorkerResult?.querySignature === signature && lazyWorkerResult?.requestSignature === getLazyPageRequestSignature(signature)) ||
    (searchApiResult?.querySignature === signature && searchApiResult?.requestSignature === getSearchApiRequestSignature(signature));
}

function isBootstrapPreviewActive() {
  // No selected sources is a complete empty result, never a partial preview.
  // Keep the bootstrap metadata intact so selecting sources again can resume it.
  return selectedFuentes.size > 0 && dataRowsBootstrapped && !dataRowsComplete && !hasActiveLazyResults();
}

function getStatusTotal(total) {
  return isBootstrapPreviewActive() && bootstrapTotalRows > total
    ? bootstrapTotalRows
    : total;
}

function updateTableStatus(displayed, total) {
  const previewTotal = getStatusTotal(total);
  updateScrollNavBadges({ resultCount: previewTotal });
  if (!previewTotal) {
    setTableStatusMessage(t("table.status.none"));
    return;
  }
  const start = previewTotal === 0 ? 0 : Math.min(displayOffset + 1, previewTotal);
  const end = Math.min(displayOffset + displayed, previewTotal);
  const detail = isBootstrapPreviewActive()
    ? t(fullDataLoadPromise || pendingFullDataRefresh
      ? "table.status.detail.loadingFull"
      : "table.status.detail.preview")
    : (lastRankingSummary || "");
  setTableStatusMessage(
    t("table.status.showing", { start, end, total: previewTotal }),
    detail
  );
}

function restoreScroll(options) {
  if (!options || typeof options.restoreScroll !== "number") return;
  const y = options.restoreScroll;
  const behavior = options.restoreBehavior === "smooth" ? "smooth" : "auto";
  requestAnimationFrame(() => {
    setTableScroll(y, behavior);
  });
}

function getHeaderTable() {
  return document.getElementById("dataTableHeader");
}

function getBodyTable() {
  return document.getElementById("dataTable");
}

function getTableScrollElement() {
  return document.querySelector(".table-scroll");
}

function getTableRestoreOptions() {
  return {
    keepOffset: true,
    keepCurrent: true,
    restoreScroll: getTableScrollTop(),
  };
}

function getTableScrollTop() {
  const scroller = getTableScrollElement();
  return scroller ? scroller.scrollTop : window.scrollY;
}

function setTableScroll(y, behavior = "auto") {
  const scroller = getTableScrollElement();
  if (scroller) {
    scroller.scrollTo({ top: y, behavior });
  } else {
    window.scrollTo({ top: y, behavior });
  }
}

function getColumnWidth(fieldKey) {
  if (isFixedControlColumn(fieldKey)) return getColumnMinWidth(fieldKey);
  return columnWidths.get(fieldKey) || TABLE_FIELDS.find(field => field.key === fieldKey)?.defaultWidth || 140;
}

function isFixedControlColumn(fieldKey) {
  return FIXED_CONTROL_COLUMNS.has(fieldKey);
}

function getColumnMinWidth(fieldKey) {
  return fieldKey === "Comentario" ? COMENTARIO_CONTROL_WIDTH : 70;
}

function isPhoneViewport() {
  return typeof window !== "undefined" && window.matchMedia
    && window.matchMedia(PHONE_VIEWPORT_QUERY).matches;
}

const COLUMN_STATE_KEY = "nawat-columns-v1";

function saveColumnState() {
  try {
    const payload = {
      order: TABLE_FIELDS.map(f => f.key),
      widths: Object.fromEntries(columnWidths),
      hidden: [...hiddenColumns]
    };
    localStorage.setItem(COLUMN_STATE_KEY, JSON.stringify(payload));
  } catch {}
}

function applyMobileColumnDefaults() {
  if (!isPhoneViewport()) return;
  // Mobile renders non-preview fields in the expandable detail row, so column
  // visibility should mean the same thing on every viewport.
}

function loadColumnState() {
  let payload;
  try {
    const raw = localStorage.getItem(COLUMN_STATE_KEY);
    if (!raw) { applyMobileColumnDefaults(); return; }
    payload = JSON.parse(raw);
  } catch { applyMobileColumnDefaults(); return; }
  if (!payload || typeof payload !== "object") { applyMobileColumnDefaults(); return; }

  if (Array.isArray(payload.order)) {
    const byKey = new Map(TABLE_FIELDS.map(f => [f.key, f]));
    const ordered = [];
    payload.order.forEach(rawKey => {
      const key = normalizeFieldKey(rawKey);
      const field = byKey.get(key);
      if (field && !ordered.includes(field)) ordered.push(field);
    });
    TABLE_FIELDS.forEach(field => {
      if (!ordered.includes(field)) ordered.push(field);
    });
    const commentIndex = ordered.findIndex(field => field.key === "Comentario");
    if (commentIndex >= 0) ordered.push(ordered.splice(commentIndex, 1)[0]);
    if (ordered.length === TABLE_FIELDS.length) {
      TABLE_FIELDS.length = 0;
      ordered.forEach(f => TABLE_FIELDS.push(f));
    }
  }

  if (payload.widths && typeof payload.widths === "object") {
    Object.entries(payload.widths).forEach(([rawKey, w]) => {
      const key = normalizeFieldKey(rawKey);
      if (columnWidths.has(key) && Number.isFinite(w) && w >= 50) {
        const compactDefault = DEFAULT_COLUMN_WIDTHS.get(key);
        columnWidths.set(key, Math.min(w, compactDefault || w));
      }
    });
  }

  if (Array.isArray(payload.hidden)) {
    hiddenColumns.clear();
    payload.hidden.forEach(rawKey => {
      const key = normalizeFieldKey(rawKey);
      if (key !== "Comentario" && TABLE_FIELDS.some(f => f.key === key)) hiddenColumns.add(key);
    });
    if (TABLE_FIELDS.every(field => field.key === "Comentario" || hiddenColumns.has(field.key))) hiddenColumns.delete("Editado");
  }
}

function syncHeaderOrderToTableFields() {
  const headerRow = document.querySelector("#dataTableHeader thead.col-headers tr");
  if (!headerRow) return;

  const headerByKey = new Map(
    Array.from(headerRow.querySelectorAll("th[data-field]")).map(th => [th.dataset.field, th])
  );
  TABLE_FIELDS.forEach(field => {
    const th = headerByKey.get(field.key);
    if (th) headerRow.appendChild(th);
  });
}

function getColumnHeaderOrder() {
  const headerFields = Array.from(document.querySelectorAll("#dataTableHeader thead.col-headers th[data-field]"))
    .map(th => th.dataset.field)
    .filter(Boolean);
  return headerFields.length ? headerFields : TABLE_FIELDS.map(field => field.key);
}

function syncFieldPillOrder() {
  const order = new Map(getColumnHeaderOrder().map((fieldKey, idx) => [fieldKey, idx]));
  document.querySelectorAll(".field-group").forEach(group => {
    const buttons = Array.from(group.querySelectorAll(".field-btn"));
    buttons
      .sort((a, b) => {
        const aIdx = order.has(a.dataset.field) ? order.get(a.dataset.field) : Number.MAX_SAFE_INTEGER;
        const bIdx = order.has(b.dataset.field) ? order.get(b.dataset.field) : Number.MAX_SAFE_INTEGER;
        return aIdx - bIdx;
      })
      .forEach(btn => group.appendChild(btn));
  });
}

function ensureColumnHiddenStyles() {
  let style = document.getElementById("colHiddenStyleTag");
  if (!style) {
    style = document.createElement("style");
    style.id = "colHiddenStyleTag";
    document.head.appendChild(style);
  }
  style.textContent = "";
  TABLE_FIELDS.forEach((field, idx) => {
    const fieldSelector = JSON.stringify(field.key);
    style.textContent += `#dataTableHeader.col-hidden-${idx} col[data-field=${fieldSelector}],` +
      `#dataTableHeader.col-hidden-${idx} th[data-field=${fieldSelector}],` +
      `#dataTable.col-hidden-${idx} tbody td[data-field=${fieldSelector}] { display: none; }\n`;
  });
}

function setupColumnControls() {
  ensureColumnHiddenStyles();

  const btn = document.getElementById("columnMenuBtn");
  const dropdown = document.getElementById("columnMenuDropdown");
  const resetBtn = document.getElementById("columnResetBtn");
  if (!btn || !dropdown) return;
  btn.setAttribute("aria-expanded", "false");

  btn.addEventListener("click", e => {
    e.stopPropagation();
    const exportDropdown = document.getElementById("exportMenuDropdown");
    const exportBtn = document.getElementById("exportMenuBtn");
    exportDropdown?.classList.remove("open");
    exportBtn?.setAttribute("aria-expanded", "false");
    const open = dropdown.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    renderColumnControls();
  });

  dropdown.addEventListener("click", e => {
    e.stopPropagation();
  });

  document.addEventListener("click", e => {
    if (!dropdown.contains(e.target) && e.target !== btn) {
      dropdown.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      dropdown.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => resetColumnControls());
  }

  renderColumnControls();
}

function renderColumnControls() {
  const list = document.getElementById("columnControlList");
  const btn = document.getElementById("columnMenuBtn");
  const dropdown = document.getElementById("columnMenuDropdown");
  const resetBtn = document.getElementById("columnResetBtn");

  if (btn) btn.title = t("columns.title");
  if (dropdown) dropdown.setAttribute("aria-label", t("columns.title"));
  if (resetBtn) setTranslatedText(resetBtn, "columns.reset");
  if (!list) return;

  list.innerHTML = "";
  const visibleCount = TABLE_FIELDS.filter(field => field.key !== "Comentario" && !hiddenColumns.has(field.key)).length;
  const controlFields = getColumnControlFields();

  controlFields.forEach(field => {
    const idx = TABLE_FIELDS.findIndex(entry => entry.key === field.key);
    const row = document.createElement("div");
    row.className = "column-control-row";
    row.dataset.field = field.key;

    const visible = !hiddenColumns.has(field.key);
    const canHide = visibleCount > 1 && !(tableViewMode === "lemmas" && field.key === "Editado");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "column-visible-check";
    check.checked = visible;
    check.disabled = visible && !canHide;
    check.setAttribute("aria-label", t("columns.visible"));
    check.addEventListener("change", () => setColumnVisible(field.key, check.checked));
    row.appendChild(check);

    const label = document.createElement("label");
    label.className = "column-control-label";
    const labelKey = getFieldI18nKey(field.key);
    label.textContent = labelKey ? t(labelKey) : field.label;
    label.addEventListener("click", () => {
      if (check.disabled) return;
      check.checked = !check.checked;
      setColumnVisible(field.key, check.checked);
    });
    row.appendChild(label);

    const actions = document.createElement("div");
    actions.className = "column-row-actions";

    const orderGroup = document.createElement("div");
    orderGroup.className = "column-action-set";
    orderGroup.appendChild(buildColumnIconButton("←", "columns.moveLeft", idx === 0, () => {
      moveColumnByStep(field.key, -1);
    }));
    orderGroup.appendChild(buildColumnIconButton("→", "columns.moveRight", TABLE_FIELDS[idx + 1]?.key === "Comentario", () => {
      moveColumnByStep(field.key, 1);
    }));
    actions.appendChild(orderGroup);

    const width = getColumnWidth(field.key);
    const fixedWidth = isFixedControlColumn(field.key);
    const widthGroup = document.createElement("div");
    widthGroup.className = "column-action-set column-action-set--width";
    widthGroup.appendChild(buildColumnIconButton("−", "columns.narrower", isPhoneViewport() || fixedWidth || width <= getColumnMinWidth(field.key), () => {
      adjustColumnWidth(field.key, -20);
    }));
    widthGroup.appendChild(buildColumnIconButton("+", "columns.wider", isPhoneViewport() || fixedWidth || width >= 520, () => {
      adjustColumnWidth(field.key, 20);
    }));
    actions.appendChild(widthGroup);

    row.appendChild(actions);

    list.appendChild(row);
  });
}

function getColumnControlFields() {
  const byKey = new Map(TABLE_FIELDS.map(field => [field.key, field]));
  const ordered = COLUMN_CONTROL_ORDER.map(key => byKey.get(key)).filter(Boolean);
  TABLE_FIELDS.forEach(field => {
    if (!ordered.includes(field)) ordered.push(field);
  });
  return ordered.filter(field => field.key !== "Comentario");
}

function buildColumnIconButton(text, labelKey, disabled, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "column-icon-btn";
  btn.textContent = text;
  btn.title = t(labelKey);
  btn.setAttribute("aria-label", t(labelKey));
  btn.disabled = disabled;
  btn.addEventListener("click", onClick);
  return btn;
}

function applyColumnControlStateChange({ renderRows = true } = {}) {
  const y = getTableScrollTop();
  syncHeaderOrderToTableFields();
  syncFieldPillOrder();
  syncColumnLayout();
  if (renderRows) renderTable(lastRenderRows, lastRenderTotal);
  updateSortIndicators();
  renderColumnControls();
  requestAnimationFrame(() => setTableScroll(y));
  saveColumnState();
}

function setColumnVisible(fieldKey, nextVisible) {
  if (fieldKey === "Comentario") return;
  if (!nextVisible) {
    if (tableViewMode === "lemmas" && fieldKey === "Editado") {
      renderColumnControls();
      return;
    }
    const visibleCount = TABLE_FIELDS.filter(field => field.key !== "Comentario" && !hiddenColumns.has(field.key)).length;
    if (visibleCount <= 1) {
      renderColumnControls();
      return;
    }
    hiddenColumns.add(fieldKey);
  } else {
    hiddenColumns.delete(fieldKey);
  }
  sortKeys = sortKeys.filter(key => !hiddenColumns.has(key.field));
  applyColumnControlStateChange();
}

function moveColumnByStep(fieldKey, step) {
  if (fieldKey === "Comentario") return;
  const idx = TABLE_FIELDS.findIndex(field => field.key === fieldKey);
  const nextIdx = idx + step;
  if (idx < 0 || nextIdx < 0 || nextIdx >= TABLE_FIELDS.length || TABLE_FIELDS[nextIdx].key === "Comentario") return;
  moveColumn(fieldKey, TABLE_FIELDS[nextIdx].key);
  renderColumnControls();
}

function adjustColumnWidth(fieldKey, delta) {
  if (isPhoneViewport()) return;
  if (isFixedControlColumn(fieldKey)) return;
  const next = Math.max(getColumnMinWidth(fieldKey), Math.min(520, getColumnWidth(fieldKey) + delta));
  columnWidths.set(fieldKey, next);
  applyColumnControlStateChange({ renderRows: false });
}

function resetColumnControls() {
  const byKey = new Map(TABLE_FIELDS.map(field => [field.key, field]));
  const ordered = COLUMN_CONTROL_ORDER.map(key => byKey.get(key)).filter(Boolean);
  if (ordered.length === TABLE_FIELDS.length) {
    TABLE_FIELDS.length = 0;
    ordered.forEach(field => TABLE_FIELDS.push(field));
  }
  hiddenColumns.clear();
  columnWidths.clear();
  DEFAULT_COLUMN_WIDTHS.forEach((width, key) => columnWidths.set(key, width));
  sortKeys = sortKeys.filter(key => key.field !== "Comentario" && TABLE_FIELDS.some(field => field.key === key.field));
  applyColumnControlStateChange();
}

function syncColumnLayout() {
  ensureColumnHiddenStyles();
  const visibleWidth = TABLE_FIELDS.reduce((sum, field) => {
    return hiddenColumns.has(field.key) ? sum : sum + getColumnWidth(field.key);
  }, 0);
  const isPhone = isPhoneViewport();
  const firstVisibleIdx = TABLE_FIELDS.findIndex(f => !hiddenColumns.has(f.key));
  const table = getBodyTable();
  const headerTable = getHeaderTable();
  if (table) {
    const wrapperWidth = Math.ceil(table.parentElement?.clientWidth || 0);
    const layoutWidth = isPhone
      ? visibleWidth
      : Math.max(1, wrapperWidth);
    const layoutWidths = getLayoutColumnWidths(layoutWidth, visibleWidth);
    [table, headerTable].filter(Boolean).forEach(layoutTable => {
      let colgroup = layoutTable.querySelector("colgroup");
      if (!colgroup) {
        colgroup = document.createElement("colgroup");
        layoutTable.insertBefore(colgroup, layoutTable.firstChild);
      }
      colgroup.innerHTML = "";
      TABLE_FIELDS.forEach((field, idx) => {
        const col = document.createElement("col");
        col.dataset.field = field.key;
        const width = layoutWidths.get(field.key) || getColumnWidth(field.key);
        col.style.width = `${width}px`;
        col.style.minWidth = `${width}px`;
        colgroup.appendChild(col);
        layoutTable.classList.toggle(`col-hidden-${idx}`, hiddenColumns.has(field.key));
      });
      layoutTable.style.width = isPhone ? "100%" : `${layoutWidth}px`;
      layoutTable.style.minWidth = isPhone ? "" : `${layoutWidth}px`;
    });
    headerTable?.querySelectorAll("thead th.mobile-th-anchor")
      .forEach(th => th.classList.remove("mobile-th-anchor"));
    let mobileAnchorTh = null;
    if (isPhone && firstVisibleIdx >= 0) {
      const th = headerTable?.querySelector(`thead th:nth-child(${firstVisibleIdx + 1})`);
      if (th) {
        mobileAnchorTh = th;
        th.classList.add("mobile-th-anchor");
      }
    }
    syncTableHeaderActionSlots(headerTable);
    syncRightmostSortButton();
    syncTableHeaderViewport();
  }
}

function syncRightmostSortButton() {
  const headerTable = getHeaderTable();
  const gutterButton = document.querySelector(".table-gutter-sort");
  if (!headerTable || !gutterButton) return;
  headerTable.querySelectorAll("th.sort-ported").forEach(th => th.classList.remove("sort-ported"));
  const field = [...TABLE_FIELDS].reverse().find(item => item.key !== "Comentario" && !hiddenColumns.has(item.key));
  const header = field && getHeaderCellForField(headerTable, field.key);
  gutterButton.hidden = !header || isPhoneViewport();
  if (!header || gutterButton.hidden) return;
  header.classList.add("sort-ported");
  gutterButton.dataset.sortField = field.key;
  updateSortIndicators();
  syncTableHeaderActionSlots(headerTable);
}

function syncTableHeaderViewport() {
  const scroll = document.querySelector(".table-scroll");
  const header = document.querySelector(".table-header-scroll");
  if (!scroll || !header) return;
  const borderRight = parseFloat(getComputedStyle(scroll).borderRightWidth) || 0;
  const scrollbarGutter = Math.max(0, scroll.offsetWidth - scroll.clientWidth - scroll.clientLeft - borderRight);
  header.style.paddingRight = `${scrollbarGutter}px`;
  header.scrollLeft = scroll.scrollLeft;
}

function getLayoutColumnWidths(layoutWidth, visibleWidth) {
  const widths = new Map(TABLE_FIELDS.map(field => [field.key, getColumnWidth(field.key)]));
  const flexible = TABLE_FIELDS.filter(field => (
    !hiddenColumns.has(field.key) && !isFixedControlColumn(field.key)
  ));
  const extra = layoutWidth - visibleWidth;

  if (extra > 0 && flexible.length) {
    const totalWeight = flexible.reduce((sum, field) => sum + Math.max(1, widths.get(field.key) || 1), 0);
    let remaining = extra;
    flexible.forEach((field, idx) => {
      const base = widths.get(field.key) || 0;
      const share = idx === flexible.length - 1
        ? remaining
        : Math.floor(extra * Math.max(1, base) / totalWeight);
      widths.set(field.key, base + share);
      remaining -= share;
    });
  } else if (extra < 0 && flexible.length) {
    let deficit = -extra;
    while (deficit > 0.5) {
      const shrinkable = flexible.filter(field => (
        widths.get(field.key) > getColumnMinWidth(field.key)
      ));
      if (!shrinkable.length) break;

      const totalWeight = shrinkable.reduce((sum, field) => sum + widths.get(field.key), 0);
      let reduced = 0;
      shrinkable.forEach(field => {
        const current = widths.get(field.key);
        const share = deficit * current / totalWeight;
        const amount = Math.min(current - getColumnMinWidth(field.key), share);
        widths.set(field.key, current - amount);
        reduced += amount;
      });
      if (reduced < 0.5) break;
      deficit -= reduced;
    }
  }
  return widths;
}

function syncTableHeaderActionSlots(table) {
  if (!table) return;
  const lemmaExpandAll = document.getElementById("lemmaExpandAll");
  const headerFrame = table.closest(".table-header-scroll");
  const gutterSort = headerFrame?.querySelector(".table-gutter-sort");
  if (tableViewMode === "lemmas" && !isPhoneViewport() && headerFrame && gutterSort && !gutterSort.hidden) {
    if (lemmaExpandAll?.parentElement !== headerFrame) headerFrame.appendChild(lemmaExpandAll);
    return;
  }
  placeHeaderAction(lemmaExpandAll, getHeaderCellForField(table, "Comentario"), { placement: "last" });
}

function getHeaderCellForField(table, fieldKey) {
  return Array.from(table.querySelectorAll("thead th"))
    .find(th => th.dataset.field === fieldKey) || null;
}

function placeHeaderAction(btn, th, options = {}) {
  if (!btn || !th) return;
  const slot = th.querySelector(".header-actions");
  if (!slot) return;
  if (options.placement === "last") {
    if (btn.parentElement !== slot || btn.nextElementSibling) slot.appendChild(btn);
    return;
  }
  const sortBtn = slot.querySelector(".sort-btn");
  if (sortBtn) {
    if (sortBtn.nextElementSibling !== btn) sortBtn.after(btn);
  } else if (btn.parentElement !== slot) {
    slot.appendChild(btn);
  }
}

function setupStickyHeaderTable() {
  const scroll = document.querySelector(".table-scroll");
  const header = document.querySelector(".table-header-scroll");
  scroll?.addEventListener("scroll", () => {
    if (header) header.scrollLeft = scroll.scrollLeft;
  }, { passive: true });
  let raf = 0;
  window.addEventListener("resize", () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      syncColumnLayout();
      syncDataPanelViewAttribute();
      renderColumnControls();
      updateLemmaToggleButton();
    });
  });
  syncColumnLayout();
}

function setCommentExpanded(rowId, contentEl, btnEl, expanded) {
  if (!contentEl || !btnEl) return;
  const label = t(expanded ? "comentario.collapseRow" : "comentario.expandRow");
  btnEl.textContent = expanded ? "−" : "+";
  btnEl.setAttribute("aria-expanded", String(expanded));
  btnEl.setAttribute("aria-controls", "comentarioCard");
  btnEl.title = label;
  btnEl.setAttribute("aria-label", label);
  contentEl.closest(".comentario-cell")?.classList.toggle("comentario-cell--expanded", expanded);
  const mobileBtn = btnEl.closest("tr")?.querySelector(".mobile-comentario-open");
  if (mobileBtn) {
    mobileBtn.setAttribute("aria-expanded", String(expanded));
    mobileBtn.setAttribute("aria-controls", "comentarioCard");
    mobileBtn.setAttribute("aria-label", label);
  }
}

function syncComentarioCell(meta) {
  const { rowId, content, btn } = meta;
  expandableComments.add(rowId);
  content.closest(".comentario-cell")?.classList.add("comentario-cell--detail-ready");
  setCommentExpanded(rowId, content, btn, expandedComments.has(rowId));
  return true;
}

function getRenderedLemmaNames() {
  const tbody = document.querySelector("#dataTable tbody");
  if (!tbody) return [];
  return Array.from(tbody.querySelectorAll("tr.lemma-group-row[data-lemma]"))
    .map(row => row.dataset.lemma)
    .filter(Boolean);
}

function getPagedLemmaNames() {
  const offsets = lastLemmaPageOffsets && lastLemmaPageOffsets.length
    ? lastLemmaPageOffsets : [0];
  const pageIdx = findLemmaPageIndex(displayOffset);
  const startIdx = offsets[pageIdx] || 0;
  const endIdx = pageIdx + 1 < offsets.length ? offsets[pageIdx + 1] : lastLemmaItems.length;
  const items = lastLemmaItemsArePage
    ? lastLemmaItems
    : lastLemmaItems.slice(startIdx, endIdx);
  return items.map(item => item.lemma);
}

function getVisibleLemmas() {
  if (tableViewMode !== "lemmas") return [];
  const rendered = getRenderedLemmaNames();
  return rendered.length ? rendered : getPagedLemmaNames();
}

function toggleVisibleLemmas() {
  const lemmas = getVisibleLemmas();
  if (!lemmas.length) return;
  const allExpanded = lemmas.every(l => expandedLemmas.has(l));
  const shouldExpand = !allExpanded;
  const y = getTableScrollTop();
  lemmas.forEach(lemma => {
    if (shouldExpand) {
      expandedLemmas.add(lemma);
    } else {
      expandedLemmas.delete(lemma);
    }
  });
  renderTable(lastRenderRows, lastRenderTotal);
  requestAnimationFrame(() => setTableScroll(y));
}

function setupLemmaToggleAll() {
  const buttons = Array.from(document.querySelectorAll(".lemma-toggle-all"));
  if (!buttons.length) return;
  buttons.forEach(btn => btn.addEventListener("click", toggleVisibleLemmas));
}

function updateLemmaToggleButton() {
  const buttons = Array.from(document.querySelectorAll(".lemma-toggle-all"));
  if (!buttons.length) return;
  if (tableViewMode !== "lemmas") {
    buttons.forEach(btn => {
      btn.hidden = true;
      btn.setAttribute("aria-pressed", "false");
    });
    return;
  }
  const lemmas = getVisibleLemmas();
  if (!lemmas.length) {
    buttons.forEach(btn => {
      btn.hidden = false;
      btn.textContent = "+";
      btn.disabled = true;
      btn.setAttribute("aria-pressed", "false");
    });
    return;
  }
  const allExpanded = lemmas.every(l => expandedLemmas.has(l));
  buttons.forEach(btn => {
    btn.hidden = false;
    btn.disabled = false;
    btn.textContent = allExpanded ? "−" : "+";
    btn.setAttribute("aria-pressed", allExpanded ? "true" : "false");
  });
}

function resetComentarioState() {
  expandedComments.clear();
  expandableComments.clear();
  closeComentarioCard();
}

function paginateTo(mutateOffset) {
  const prev = displayOffset;
  pageScrollByOffset.set(prev, getTableScrollTop());
  const ok = mutateOffset();
  if (ok === false || displayOffset === prev) return;
  const restoreY = pageScrollByOffset.get(displayOffset) ?? 0;
  applyFilters(false, {
    keepOffset: true,
    keepCurrent: true,
    restoreScroll: restoreY,
  });
}

function setupPaginationControls() {
  const prevs = [document.getElementById("pagePrev")];
  const nexts = [document.getElementById("pageNext")];
  const firsts = [document.getElementById("pageFirst")];
  const lasts = [document.getElementById("pageLast")];

  const hookPrev = btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (displayOffset <= 0) return;
      paginateTo(() => {
        if (tableViewMode === "lemmas") {
          const pageIdx = findLemmaPageIndex(displayOffset);
          if (pageIdx <= 0) return false;
          displayOffset = lastLemmaPageOffsets[pageIdx - 1] || 0;
        } else {
          displayOffset = Math.max(0, displayOffset - maxDisplayRows);
        }
      });
    });
  };
  const hookNext = btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      paginateTo(() => {
        if (tableViewMode === "lemmas") {
          const pageIdx = findLemmaPageIndex(displayOffset);
          const next = lastLemmaPageOffsets[pageIdx + 1];
          if (next == null) return false;
          displayOffset = next;
        } else {
          displayOffset += maxDisplayRows;
        }
      });
    });
  };
  const hookFirst = btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (displayOffset === 0) return;
      paginateTo(() => { displayOffset = 0; });
    });
  };
  const hookLast = btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (!lastRenderTotal) return;
      paginateTo(() => {
        let maxOffset;
        if (tableViewMode === "lemmas") {
          maxOffset = lastLemmaPageOffsets[lastLemmaPageOffsets.length - 1] || 0;
        } else {
          const total = lastRenderTotal;
          maxOffset = Math.max(0, Math.ceil(total / maxDisplayRows) - 1) * maxDisplayRows;
        }
        if (displayOffset === maxOffset) return false;
        displayOffset = maxOffset;
      });
    });
  };

  [...prevs].forEach(hookPrev);
  [...nexts].forEach(hookNext);
  [...firsts].forEach(hookFirst);
  [...lasts].forEach(hookLast);

  const pageInputs = [document.getElementById("pageInput")];
  pageInputs.forEach(input => {
    if (!input) return;
    const commit = () => {
      const total = lastRenderTotal;
      let totalPages;
      let newOffset;
      if (tableViewMode === "lemmas") {
        totalPages = Math.max(1, lastLemmaPageOffsets.length);
        const page = Math.min(Math.max(1, parseInt(input.value, 10) || 1), totalPages);
        input.value = page;
        newOffset = lastLemmaPageOffsets[page - 1] || 0;
      } else {
        totalPages = Math.max(1, Math.ceil(total / maxDisplayRows));
        const page = Math.min(Math.max(1, parseInt(input.value, 10) || 1), totalPages);
        input.value = page;
        newOffset = (page - 1) * maxDisplayRows;
      }
      if (newOffset === displayOffset) return;
      paginateTo(() => { displayOffset = newOffset; });
    };
    input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); commit(); input.blur(); } });
    input.addEventListener("blur", commit);
    input.addEventListener("focus", () => input.select());
  });
}

function updatePaginationControls(total) {
  const prevs = [document.getElementById("pagePrev")].filter(Boolean);
  const nexts = [document.getElementById("pageNext")].filter(Boolean);
  const firsts = [document.getElementById("pageFirst")].filter(Boolean);
  const lasts = [document.getElementById("pageLast")].filter(Boolean);
  if (!prevs.length && !nexts.length && !firsts.length && !lasts.length) return;

  let hasPrev, hasNext, currentPage, totalPages;
  if (tableViewMode === "lemmas") {
    const offsets = lastLemmaPageOffsets && lastLemmaPageOffsets.length
      ? lastLemmaPageOffsets : [0];
    totalPages = Math.max(1, offsets.length);
    const pageIdx = findLemmaPageIndex(displayOffset);
    currentPage = total === 0 ? 1 : pageIdx + 1;
    hasPrev = pageIdx > 0;
    hasNext = pageIdx + 1 < offsets.length;
  } else {
    hasPrev = displayOffset > 0;
    hasNext = displayOffset + maxDisplayRows < total;
    currentPage = total === 0 ? 1 : Math.floor(displayOffset / maxDisplayRows) + 1;
    totalPages = Math.max(1, Math.ceil(total / maxDisplayRows));
  }

  prevs.forEach(btn => (btn.disabled = !hasPrev));
  firsts.forEach(btn => (btn.disabled = !hasPrev));
  nexts.forEach(btn => (btn.disabled = !hasNext));
  lasts.forEach(btn => (btn.disabled = !hasNext));

  const pageInput = document.getElementById("pageInput");
  if (pageInput && document.activeElement !== pageInput) pageInput.value = currentPage;
  const pageTotal = document.getElementById("pageTotal");
  if (pageTotal) pageTotal.textContent = t("page.total", { total: totalPages });
}

function setupSortControls() {
  document.getElementById("sortFieldSelect")?.addEventListener("change", event => {
    const field = event.target.value;
    const dir = sortKeys[0]?.dir || "asc";
    sortKeys = field ? [{ field, dir }] : [];
    applyFilters(false, getTableRestoreOptions(event.target));
    updateSortIndicators();
  });
  document.getElementById("sortDirectionBtn")?.addEventListener("click", () => {
    if (!sortKeys.length) return;
    sortKeys = [{ field: sortKeys[0].field, dir: sortKeys[0].dir === "asc" ? "desc" : "asc" }];
    applyFilters(false, getTableRestoreOptions());
    updateSortIndicators();
  });
  const buttons = document.querySelectorAll(".table-header-scroll .sort-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const field = btn.dataset.sortField;
      if (!field) return;
      cycleSortField(field, e.shiftKey);
    });
  });
}

function cycleSortField(field, additive = false) {
  if (field === "Comentario") return;
  const y = getTableScrollTop();
  if (additive) {
    // Shift+click: add/cycle/remove as secondary/tertiary key
    const idx = sortKeys.findIndex(k => k.field === field);
    if (idx === -1) {
      sortKeys.push({ field, dir: "asc" });
    } else if (sortKeys[idx].dir === "asc") {
      sortKeys[idx].dir = "desc";
    } else {
      sortKeys.splice(idx, 1);
    }
  } else {
    // Plain click: single-field sort, cycle asc→desc→off
    if (sortKeys.length === 1 && sortKeys[0].field === field) {
      if (sortKeys[0].dir === "asc") {
        sortKeys = [{ field, dir: "desc" }];
      } else {
        sortKeys = [];
      }
    } else {
      sortKeys = [{ field, dir: "asc" }];
    }
  }
  applyFilters(false, { keepOffset: true, keepCurrent: true, restoreScroll: y });
  updateSortIndicators();
}

function applyManualSort(arr, keys) {
  if (!keys || !keys.length) return;
  // Decorate-sort-undecorate: precompute keys once per row to avoid
  // recomputing them ~2N·log N times inside the comparator.
  const decorated = arr.map(row => {
    const ks = keys.map(({ field }) =>
      buildSortKey(String(getSortFieldValue(row, field)))
    );
    return { row, ks };
  });
  decorated.sort((a, b) => {
    for (let i = 0; i < keys.length; i += 1) {
      const cmp = alphaNumCollator.compare(a.ks[i], b.ks[i]);
      if (cmp !== 0) return keys[i].dir === "asc" ? cmp : -cmp;
    }
    return compareRecordId(a.row, b.row);
  });
  for (let i = 0; i < arr.length; i += 1) arr[i] = decorated[i].row;
}

function getSortFieldValue(row, field) {
  const isDisplayField = TABLE_FIELDS.some(entry => entry.key === field);
  if (field === "Fuente") return getFuenteSortKey(getDisplayValue(row, field));
  if (isDisplayField) return getDisplayValue(row, field);
  return row[field] ?? "";
}

function buildSortKey(value) {
  const raw = stripHtmlTags ? stripHtmlTags(value) : value;
  return String(raw || "")
    .replace(/^[^0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/, "")
    .trim();
}

function parsePriority(value) {
  if (value == null || value === "") return Number.POSITIVE_INFINITY;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : Number.POSITIVE_INFINITY;
}

function computeBrowseOrderKey(value) {
  const text = String(value ?? "");
  let hash = 2166136261 ^ emptyBrowseSeed;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function compareLemmaPriority(a, b, context) {
  const tierA = context.getTier(a);
  const tierB = context.getTier(b);
  if (tierA !== tierB) return tierA - tierB;
  return comparePriorityOrder(a, b);
}

function compareBrowseOrder(a, b) {
  const browseCmp = (a._browseOrder ?? 0) - (b._browseOrder ?? 0);
  if (browseCmp !== 0) return browseCmp;
  return compareRecordId(a, b);
}

function comparePriorityOrder(a, b) {
  const pa = Number.isFinite(a._prio) ? a._prio : Number.POSITIVE_INFINITY;
  const pb = Number.isFinite(b._prio) ? b._prio : Number.POSITIVE_INFINITY;
  if (pa !== pb) return pa - pb;

  const sortA = getPrioritySortEntry(a);
  const sortB = getPrioritySortEntry(b);
  const headA = sortA.head;
  const headB = sortB.head;
  const headCmp = alphaNumCollator.compare(headA, headB);
  if (headCmp !== 0) return headCmp;

  const sourceCmp = alphaNumCollator.compare(sortA.source, sortB.source);
  if (sourceCmp !== 0) return sourceCmp;

  return compareRecordId(a, b);
}

function getPrioritySortEntry(row) {
  let entry = prioritySortCache.get(row);
  if (entry) return entry;
  entry = {
    head: buildSortKey(getDisplayValue(row, "Editado") || getDisplayValue(row, "Original")),
    source: getFuenteSortKey(getDisplayValue(row, "Fuente"))
  };
  prioritySortCache.set(row, entry);
  return entry;
}

function compareRecordId(a, b) {
  return alphaNumCollator.compare(String(a.record_id || a._rid || ""), String(b.record_id || b._rid || ""));
}

function updateSortIndicators() {
  const select = document.getElementById("sortFieldSelect");
  const direction = document.getElementById("sortDirectionBtn");
  if (select) select.value = sortKeys[0]?.field || "";
  if (direction) {
    const descending = sortKeys[0]?.dir === "desc";
    direction.disabled = !sortKeys.length;
    direction.innerHTML = spriteIconMarkup(descending ? "icon-sort-down" : "icon-sort-up", "sort-icon");
    const directionLabel = `${t("sort.direction")}: ${t(descending ? "sort.desc" : "sort.asc")}`;
    direction.setAttribute("aria-label", directionLabel);
    direction.title = directionLabel;
  }
  const buttons = document.querySelectorAll(".table-header-scroll .sort-btn");
  const inLemmasView = tableViewMode === "lemmas";
  buttons.forEach(btn => {
    const field = btn.dataset.sortField;
    const idx = sortKeys.findIndex(k => k.field === field);
    const headerSpan = btn.closest(".header-bar")?.querySelector("span");
    const fieldLabel = headerSpan?.textContent.trim() || t(getFieldI18nKey(field)) || field;
    btn.replaceChildren();
    btn.classList.remove("sort-child");
    if (idx !== -1) {
      const dir = sortKeys[idx].dir;
      btn.insertAdjacentHTML("afterbegin", spriteIconMarkup(dir === "asc" ? "icon-sort-up" : "icon-sort-down", "sort-icon"));
      const dirLabel = dir === "asc" ? t("sort.asc") : t("sort.desc");
      btn.setAttribute("aria-label", `${t("sort.by")} ${fieldLabel}, ${dirLabel}`);
      btn.setAttribute("aria-pressed", "true");
      if (inLemmasView && field !== "Editado") {
        btn.classList.add("sort-child");
        btn.title = t("sort.childHint");
      } else {
        btn.title = "";
      }
      if (sortKeys.length > 1) {
        const badge = document.createElement("span");
        badge.className = "sort-badge";
        badge.textContent = String(idx + 1);
        btn.appendChild(badge);
      }
    } else {
      btn.insertAdjacentHTML("afterbegin", spriteIconMarkup("icon-sort", "sort-icon"));
      btn.title = "";
      btn.setAttribute("aria-label", `${t("sort.by")} ${fieldLabel}`);
      btn.setAttribute("aria-pressed", "false");
    }
  });
}

function setupSortScopeControls() {
  const selects = [document.getElementById("sortScopeSelect")].filter(Boolean);
  const applyScope = (val, triggerEl = null) => {
    sortScope = val === "page" ? "page" : "all";
    applyFilters(false, getTableRestoreOptions(triggerEl));
    updateSortScopeIndicators();
  };
  selects.forEach(sel => {
    sel.value = sortScope;
    sel.addEventListener("change", () => applyScope(sel.value, sel));
  });
}

function updateSortScopeIndicators() {
  const selects = [document.getElementById("sortScopeSelect")].filter(Boolean);
  selects.forEach(sel => {
    sel.value = sortScope;
  });
}

function setupExportButtons() {
  const btn = document.getElementById("exportMenuBtn");
  const dropdown = document.getElementById("exportMenuDropdown");
  if (!btn || !dropdown) return;
  // Escape clipping by the results viewport while remaining anchored to its button.
  document.body.appendChild(dropdown);
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", dropdown.id);
  const close = (restoreFocus = false) => {
    dropdown.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    if (restoreFocus) btn.focus({ preventScroll: true });
  };
  const position = () => {
    if (!dropdown.classList.contains("open")) return;
    const rect = btn.getBoundingClientRect();
    const width = Math.min(256, window.innerWidth - 16);
    dropdown.style.width = `${width}px`;
    dropdown.style.left = `${Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8))}px`;
    dropdown.style.top = `${rect.bottom + 4}px`;
    dropdown.style.maxHeight = `${Math.max(40, window.innerHeight - rect.bottom - 12)}px`;
  };
  btn.addEventListener("click", e => {
    e.stopPropagation();
    if (dropdown.classList.contains("open")) { close(); return; }
    document.getElementById("columnMenuDropdown")?.classList.remove("open");
    document.getElementById("columnMenuBtn")?.setAttribute("aria-expanded", "false");
    dropdown.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    position();
    dropdown.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
  });
  dropdown.addEventListener("click", e => {
    e.stopPropagation();
    const item = e.target.closest(".export-menu-item");
    if (!item) return;
    close(true);
    if (item.dataset.export === "jpeg") exportTableAsImage("jpeg");
    else if (item.dataset.export === "png") exportTableAsImage("png");
    else if (item.dataset.export === "csv") exportAsCsv();
  });
  document.addEventListener("click", e => {
    if (!dropdown.contains(e.target) && !btn.contains(e.target)) close();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && dropdown.classList.contains("open")) {
      e.preventDefault();
      close(true);
    }
  });
  dropdown.addEventListener("focusout", e => {
    if (e.relatedTarget && !dropdown.contains(e.relatedTarget) && !btn.contains(e.relatedTarget)) close();
  });
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, true);
}

// ── Export helpers (CSV) ─────────────────────────────────────────────────

function getExportColumns() {
  const columns = TABLE_FIELDS.filter(field => !hiddenColumns.has(field.key));
  return columns.length ? columns : TABLE_FIELDS.slice();
}

function getExportColumnLabel(field) {
  const labelKey = getFieldI18nKey(field.key);
  return labelKey ? t(labelKey) : field.label;
}

function getImageExportCellText(cell) {
  const clone = cell.cloneNode(true);
  clone.querySelectorAll(".mobile-row-toggle, .mobile-row-subtitle, .comentario-toggle").forEach(el => el.remove());
  return (clone.innerText || clone.textContent || "").replace(/\s+/g, " ").trim();
}

function wrapImageExportText(ctx, text, maxWidth) {
  const value = String(text || "").trim();
  if (!value) return [""];
  const words = value.split(/\s+/).flatMap(word => {
    if (ctx.measureText(word).width <= maxWidth) return [word];
    const chunks = [];
    let chunk = "";
    Array.from(word).forEach(char => {
      const candidate = chunk + char;
      if (chunk && ctx.measureText(candidate).width > maxWidth) {
        chunks.push(chunk);
        chunk = char;
      } else {
        chunk = candidate;
      }
    });
    if (chunk) chunks.push(chunk);
    return chunks;
  });
  const lines = [];
  let line = "";

  words.forEach(word => {
    const candidate = line ? `${line} ${word}` : word;
    if (!line || ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
      return;
    }
    lines.push(line);
    line = word;
  });
  if (line) lines.push(line);
  return lines;
}

function markRuntimeEvent(name, value = "1") {
  try {
    document.documentElement.dataset[name] = String(value);
  } catch {}
}

function downloadBlob(content, filename, mime) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  markRuntimeEvent("lastExportFilename", filename);
  markRuntimeEvent("lastExportMime", mime || blob.type || "");
  markRuntimeEvent("lastExportAt", Date.now());
  showToast(t("table.export.started"));
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
    link.remove();
  }, 1000);
}

function csvEscape(value) {
  const s = value == null ? "" : String(value);
  if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

let activeCsvExport = null;

function clearIdleCsvExportStatus() {
  if (!activeCsvExport) document.getElementById("csvExportStatus")?.remove();
}

function setCsvExportStatus(message, pending = false) {
  let box = document.getElementById("csvExportStatus");
  if (!box) {
    box = document.createElement("div");
    box.id = "csvExportStatus";
    box.className = "csv-export-status";
    const text = document.createElement("span");
    text.setAttribute("role", "status");
    text.setAttribute("aria-live", "polite");
    box.appendChild(text);
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "btn ghost";
    cancel.addEventListener("click", () => activeCsvExport?.controller.abort());
    box.appendChild(cancel);
    document.querySelector(".table-toolbar").appendChild(box);
  }
  box.firstElementChild.textContent = message;
  box.lastElementChild.textContent = t("table.export.cancel");
  box.lastElementChild.hidden = !pending;
  document.querySelector('[data-export="csv"]').disabled = pending;
}

function queryCsvExportRows(snapshot, signal) {
  return new Promise((resolve, reject) => {
    if (typeof Worker === "undefined") { reject(new Error("Export worker unavailable")); return; }
    const worker = new Worker(versionedAssetUrl("search-worker.js"));
    let settled = false;
    const finish = (error, result) => {
      if (settled) return;
      settled = true;
      worker.terminate();
      signal.removeEventListener("abort", abort);
      if (error) reject(error); else resolve(result);
    };
    const abort = () => finish(new DOMException("Export cancelled", "AbortError"));
    signal.addEventListener("abort", abort, { once: true });
    if (signal.aborted) { abort(); return; }
    worker.onerror = event => finish(new Error(event.message || "Export worker failed"));
    worker.onmessage = ({ data }) => data.type === "result"
      ? finish(null, data.result) : finish(new Error(data.error || "Export worker failed"));
    try { worker.postMessage({ type: "query", id: 1, payload: {
      activeFilters: snapshot.filters, exportSources: snapshot.sources,
      searchLayerMode: snapshot.api.layer, oldSpanishMode: snapshot.api.oldSpanish,
      accentSensitiveMode: snapshot.api.accentSensitive, assetVersion: snapshot.assetVersion,
      emptyBrowseSeed: snapshot.api.browseSeed, randomizeBrowse: snapshot.api.randomizeBrowse,
      offset: 0, pageSize: Number.MAX_SAFE_INTEGER,
    } }); } catch (error) { finish(error); }
  });
}

async function buildStaticCsv(snapshot, signal) {
  const result = await queryCsvExportRows(snapshot, signal);
  signal.throwIfAborted();
  if (!Array.isArray(result.rows) || result.rows.length !== result.total) throw new Error("Incomplete export scope");
  if (!result.total) return null;
  const selected = new Map();
  result.rows.forEach((row, index) => {
    if (!row.record_id || !row._lazyChunk || selected.has(row.record_id)) throw new Error("Invalid export scope");
    selected.set(row.record_id, { index, chunk: row._lazyChunk });
  });
  const response = await fetch(getDataAssetUrl(LAZY_DATA_MANIFEST_PATH), { signal });
  if (!response.ok) throw new Error("Export manifest unavailable");
  const manifest = await response.json();
  const paths = new Map((manifest.rowChunks || []).map(chunk => [chunk.id, chunk.path]));
  const chunks = [...new Set(result.rows.map(row => row._lazyChunk))];
  const records = new Array(result.total);
  let done = 0;
  for (const chunk of chunks) {
    signal.throwIfAborted();
    const path = paths.get(chunk);
    if (!path) throw new Error("Missing export chunk");
    const rows = await loadCompressedJsonlRows(getLazyDataUrl(path), { signal });
    for (const row of rows) {
      const target = selected.get(row.record_id);
      if (!target) continue;
      if (target.chunk !== chunk || records[target.index]) throw new Error("Duplicate export record");
      normalizeRowFieldKeys(row);
      if (row.Fuente != null) row.Fuente = canonicalFuenteName(row.Fuente);
      if (!snapshot.sources.includes(row.Fuente)) throw new Error("Unexpected export source");
      const display = field => snapshot.api.displayLayer === "source"
        ? getSourceDisplayValue(row, field) : getNormalizedDisplayValue(row, field);
      const sort = snapshot.sortKeys.map(({ field }) => buildSortKey(String(
        field === "Fuente" ? getFuenteSortKey(display(field)) : display(field))));
      records[target.index] = { id: row.record_id, sort,
        line: snapshot.columns.map(field => csvEscape(display(field))).join(",") };
      done++;
    }
    signal.throwIfAborted();
    setCsvExportStatus(t("table.export.progress", { done, total: result.total }), true);
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  if (done !== result.total || records.some(record => !record)) throw new Error("Incomplete export records");
  if (snapshot.api.sortScope === "all" && snapshot.sortKeys.length) {
    records.sort((a, b) => {
      for (let i = 0; i < snapshot.sortKeys.length; i++) {
        const cmp = alphaNumCollator.compare(a.sort[i], b.sort[i]);
        if (cmp) return snapshot.sortKeys[i].dir === "asc" ? cmp : -cmp;
      }
      return alphaNumCollator.compare(a.id, b.id);
    });
  }
  signal.throwIfAborted();
  return "\uFEFF" + [snapshot.labels.map(csvEscape).join(","), ...records.map(record => record.line)].join("\r\n") + "\r\n";
}

async function exportAsCsv() {
  if (activeCsvExport) return;
  if (!selectedFuentes.size) { setCsvExportStatus(t("table.export.empty")); return; }
  const api = getExportApiPayload();
  const snapshot = {
    api, columns: api.columns.slice(), labels: api.labels.slice(),
    filters: structuredClone(activeFilters), sources: [...selectedFuentes],
    sortKeys: sortKeys.map(key => ({ ...key })), assetVersion: getDataAssetVersion(),
    filename: t("table.export.csv.filename"), endpoint: getExportApiEndpoint(),
  };
  const job = { controller: new AbortController(), timedOut: false };
  activeCsvExport = job;
  const timer = setTimeout(() => { job.timedOut = true; job.controller.abort(); }, 180000);
  setCsvExportStatus(t("table.export.preparing"), true);
  try {
    const csv = snapshot.endpoint
      ? await queryExportApi(snapshot.api, job.controller.signal)
      : await buildStaticCsv(snapshot, job.controller.signal);
    job.controller.signal.throwIfAborted();
    if (!csv || !csv.replace(/^\uFEFF/, "").trim().includes("\n")) {
      setCsvExportStatus(t("table.export.empty"));
      return;
    }
    downloadBlob(csv, snapshot.filename, "text/csv;charset=utf-8");
    setCsvExportStatus(t("table.export.started"));
  } catch (error) {
    setCsvExportStatus(t(error.name === "AbortError" && !job.timedOut ? "table.export.cancelled" : "table.export.error"));
    if (error.name !== "AbortError") console.warn("CSV export failed.", error);
  } finally {
    clearTimeout(timer);
    if (activeCsvExport === job) activeCsvExport = null;
  }
}

function exportTableAsImage(format = "jpeg") {
  const columns = getExportColumns();
  const table = getBodyTable();
  if (!table) return;
  const comentarioColumn = columns.find(field => field.key === "Comentario") || null;
  const mainColumns = columns.filter(field => field.key !== "Comentario");
  const visibleKeys = new Set(columns.map(field => field.key));
  const records = [];
  Array.from(table.tBodies[0]?.rows || []).forEach(tr => {
    if (
      tr.classList.contains("mobile-row-detail-row")
    ) return;
    const cellTextByField = new Map(
      Array.from(tr.cells)
        .filter(td => visibleKeys.has(td.dataset.field))
        .map(td => [td.dataset.field, getImageExportCellText(td)])
    );
    if (!cellTextByField.size) return;
    records.push({
      cells: mainColumns.map(field => cellTextByField.get(field.key) || ""),
      comentario: comentarioColumn ? cellTextByField.get("Comentario") || "" : null
    });
  });
  if (!records.length) {
    alert(t("table.export.empty"));
    return;
  }
  const rowHeight = 26;
  const textLineHeight = 18;
  const padding = 10;
  const exportScale = 2;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = "13px Arial, sans-serif";
  const maxColumnWidths = {
    Editado: 180,
    Original: 180,
    "Traducción": 520,
    Fuente: 180
  };
  const colWidths = mainColumns.map((field, colIdx) => {
    const values = [getExportColumnLabel(field), ...records.map(record => record.cells[colIdx])];
    const measuredWidth = Math.max(...values.map(value => ctx.measureText(value || "").width)) + 16;
    return Math.min(maxColumnWidths[field.key] || 260, Math.max(80, Math.ceil(measuredWidth)));
  });
  const mainContentWidth = colWidths.reduce((a, b) => a + b, 0);
  const contentWidth = comentarioColumn ? Math.max(640, mainContentWidth) : mainContentWidth;
  const width = contentWidth + padding * 2;
  const cellLines = records.map(record => record.cells.map((cell, colIdx) =>
    wrapImageExportText(ctx, cell, colWidths[colIdx] - 16)
  ));
  const mainRowHeights = cellLines.map(row => Math.max(
    rowHeight,
    ...row.map(lines => lines.length * textLineHeight + 8)
  ));
  const comentarioLabel = comentarioColumn ? getExportColumnLabel(comentarioColumn) : "";
  const commentLines = records.map(record => {
    if (!comentarioColumn) return [];
    return wrapImageExportText(ctx, `${comentarioLabel}: ${record.comentario}`, contentWidth - 16);
  });
  const headerHeight = mainColumns.length ? rowHeight : 0;
  const recordsHeight = records.reduce((total, record, index) => {
    const commentHeight = comentarioColumn
      ? Math.max(rowHeight, commentLines[index].length * textLineHeight + 10)
      : 0;
    return total + (mainColumns.length ? mainRowHeights[index] : 0) + commentHeight;
  }, 0);
  const height = headerHeight + recordsHeight + padding * 2;
  canvas.width = Math.ceil(width * exportScale);
  canvas.height = Math.ceil(height * exportScale);
  ctx.scale(exportScale, exportScale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.font = "13px Arial, sans-serif";
  ctx.textBaseline = "middle";
  let y = padding;

  if (mainColumns.length) {
    let x = padding;
    mainColumns.map(getExportColumnLabel).forEach((cell, colIdx) => {
      const w = colWidths[colIdx];
      ctx.fillStyle = "#e4e8ff";
      ctx.fillRect(x, y, w, rowHeight);
      ctx.strokeStyle = "#d5daf8";
      ctx.strokeRect(x, y, w, rowHeight);
      ctx.fillStyle = "#1a2468";
      ctx.fillText(cell, x + 8, y + rowHeight / 2, w - 16);
      x += w;
    });
    y += rowHeight;
  }

  records.forEach((record, recordIdx) => {
    if (mainColumns.length) {
      let x = padding;
      const mainRowHeight = mainRowHeights[recordIdx];
      cellLines[recordIdx].forEach((lines, colIdx) => {
        const w = colWidths[colIdx];
        ctx.fillStyle = recordIdx % 2 === 0 ? "#ffffff" : "#fbfcff";
        ctx.fillRect(x, y, w, mainRowHeight);
        ctx.strokeStyle = "#d5daf8";
        ctx.strokeRect(x, y, w, mainRowHeight);
        ctx.fillStyle = "#1a2468";
        lines.forEach((line, lineIdx) => {
          ctx.fillText(line, x + 8, y + 4 + textLineHeight * lineIdx + textLineHeight / 2, w - 16);
        });
        x += w;
      });
      y += mainRowHeight;
    }

    if (comentarioColumn) {
      const lines = commentLines[recordIdx];
      const commentHeight = Math.max(rowHeight, lines.length * textLineHeight + 10);
      ctx.fillStyle = recordIdx % 2 === 0 ? "#f5f7ff" : "#eef1ff";
      ctx.fillRect(padding, y, contentWidth, commentHeight);
      ctx.strokeStyle = "#d5daf8";
      ctx.strokeRect(padding, y, contentWidth, commentHeight);
      ctx.fillStyle = "#1a2468";
      lines.forEach((line, lineIdx) => {
        ctx.fillText(line, padding + 8, y + 5 + textLineHeight * lineIdx + textLineHeight / 2);
      });
      y += commentHeight;
    }
  });
  const isPng = format === "png";
  const mime = isPng ? "image/png" : "image/jpeg";
  const filename = isPng ? t("table.export.png.filename") : t("table.export.filename");
  markRuntimeEvent("lastExportWidth", width);
  markRuntimeEvent("lastExportHeight", height);
  markRuntimeEvent("lastExportPixelWidth", canvas.width);
  markRuntimeEvent("lastExportPixelHeight", canvas.height);
  if (isPng) {
    canvas.toBlob(b => {
      if (!b) return;
      downloadBlob(b, filename, mime);
    }, mime);
  } else {
    canvas.toBlob(b => {
      if (!b) return;
      downloadBlob(b, filename, mime);
    }, mime, 0.95);
  }
}

function getDisplayBaseField(row, fieldKey) {
  const normalizedField = normalizeFieldKey(fieldKey);
  if (row.Fuente === "2021 Wimmer") {
    const esKey = normalizedField === "Traducción" ? "Traducción (es)"
                : normalizedField === "Comentario"  ? "Comentario (es)"
                : null;
    if (esKey && row[esKey]) return esKey;
  }
  return normalizedField;
}

function getNormalizedDisplayValue(row, fieldKey) {
  const normalizedField = normalizeFieldKey(fieldKey);
  const baseField = getDisplayBaseField(row, normalizedField);
  return row[baseField] ?? row[normalizedField] ?? row[fieldKey] ?? "";
}

function getRawLayerPrefixes(fieldKey) {
  switch (fieldKey) {
    case "Traducción (es)":
      return ["Traducción_es_raw", "Traduccion_es_raw", "Traducción_raw", "Traduccion_raw"];
    case "Traducción":
      return ["Traducción_raw", "Traduccion_raw"];
    case "Comentario (es)":
      return [
        "Comentario_es_raw",
        "Comentario_public_raw",
        "Comentario_wimmer_plus_html_raw",
        "Sahagun_Escolios_JSON_display_html_raw",
        "Comentario_raw"
      ];
    case "Comentario":
      return [
        "Comentario_public_raw",
        "Comentario_wimmer_plus_html_raw",
        "Sahagun_Escolios_JSON_display_html_raw",
        "Comentario_raw"
      ];
    default:
      return [];
  }
}

function getSourceRawValue(row, fieldKey) {
  const prefixes = getRawLayerPrefixes(fieldKey);
  if (!prefixes.length) return "";
  const candidates = [];
  Object.keys(row || {}).forEach(key => {
    const rank = prefixes.findIndex(prefix => key.startsWith(prefix));
    if (rank === -1) return;
    candidates.push({ key, rank });
  });
  candidates.sort((a, b) =>
    a.rank - b.rank ||
    a.key.length - b.key.length ||
    alphaNumCollator.compare(a.key, b.key)
  );
  for (const candidate of candidates) {
    const value = row[candidate.key];
    if (value == null || typeof value === "object") continue;
    if (String(value).trim()) return value;
  }
  return "";
}

function getSourceDisplayValue(row, fieldKey) {
  const normalizedField = normalizeFieldKey(fieldKey);
  if (normalizedField !== "Traducción" && normalizedField !== "Comentario") {
    return row[normalizedField] ?? row[fieldKey] ?? "";
  }
  const raw = getSourceRawValue(row, normalizedField);
  if (raw) return raw;
  return row[normalizedField] ?? row[fieldKey] ?? "";
}

function searchLayerAppliesToField(fieldKey) {
  const normalizedField = normalizeFieldKey(fieldKey);
  return normalizedField === "Traducción" ||
    normalizedField === "Comentario" ||
    normalizedField === "Traducción (es)" ||
    normalizedField === "Comentario (es)";
}

function getSearchLayerModesForField(fieldKey) {
  if (!searchLayerAppliesToField(fieldKey)) return ["normalized"];
  if (searchLayerMode === "both") return ["normalized", "source"];
  return [SEARCH_LAYER_MODES.has(searchLayerMode) ? searchLayerMode : "normalized"];
}

function getSearchDisplayValueForLayer(row, fieldKey, layer) {
  const normalizedField = normalizeFieldKey(fieldKey);
  const lazyLayer = row?.__lazyLayers?.[normalizedField];
  if (lazyLayer) {
    if (searchLayerAppliesToField(normalizedField) && layer === "source") {
      return lazyLayer.source ?? lazyLayer.normalized ?? row[normalizedField] ?? "";
    }
    return lazyLayer.normalized ?? row[normalizedField] ?? "";
  }
  return searchLayerAppliesToField(normalizedField) && layer === "source"
    ? getSourceDisplayValue(row, fieldKey)
    : getNormalizedDisplayValue(row, fieldKey);
}

function getSearchDisplayValue(row, fieldKey) {
  return getSearchDisplayValueForLayer(row, fieldKey, "normalized");
}

function getDisplayValue(row, fieldKey) {
  return orthographyLayerMode === "source"
    ? getSourceDisplayValue(row, fieldKey)
    : getNormalizedDisplayValue(row, fieldKey);
}

function getDisplayParts(row, fieldKey) {
  const primary = getDisplayValue(row, fieldKey);
  return { primary, secondary: "", secondaryField: fieldKey };
}

function getPrimaryDisplayHighlightField(fieldKey) {
  return fieldKey;
}

function appendLayeredDisplayContent(td, parts, fieldKey, primaryClass = "") {
  const wrap = document.createElement("div");
  wrap.className = "display-layered-content";
  const primary = document.createElement("div");
  primary.className = ["display-layer-primary", primaryClass].filter(Boolean).join(" ");
  primary.innerHTML = applyHighlights(parts.primary, getPrimaryDisplayHighlightField(fieldKey));
  wrap.appendChild(primary);
  td.appendChild(wrap);
}

function invalidateDisplayLayerCaches() {
  prioritySortCache = new WeakMap();
  bumpHighlightCache();
}

function loadSearchLayerMode() {
  try {
    const saved = localStorage.getItem(SEARCH_LAYER_KEY);
    if (SEARCH_LAYER_MODES.has(saved)) searchLayerMode = saved;
  } catch {}
}

function saveSearchLayerMode() {
  try {
    localStorage.setItem(SEARCH_LAYER_KEY, searchLayerMode);
  } catch {}
}

function syncSearchLayerToggle() {
  document.querySelectorAll("[data-search-layer]").forEach(btn => {
    const active = btn.dataset.searchLayer === searchLayerMode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function setSearchLayerMode(mode, triggerEl = null) {
  const next = SEARCH_LAYER_MODES.has(mode) ? mode : "both";
  if (searchLayerMode === next) {
    syncSearchLayerToggle();
    return;
  }
  searchLayerMode = next;
  saveSearchLayerMode();
  syncSearchLayerToggle();
  normalizationCache = new Map();
  bumpHighlightCache();
  if (activeFilters.length) applyFilters(false, getTableRestoreOptions());
  else updateUrlHash();
  if (triggerEl) triggerEl.focus({ preventScroll: true });
}

function setupSearchLayerToggle() {
  document.querySelectorAll("[data-search-layer]").forEach(btn => {
    btn.addEventListener("click", () => setSearchLayerMode(btn.dataset.searchLayer, btn));
  });
  syncSearchLayerToggle();
}

function loadOrthographyLayerMode() {
  try {
    const saved = localStorage.getItem(ORTHOGRAPHY_LAYER_KEY);
    if (ORTHOGRAPHY_LAYER_MODES.has(saved)) orthographyLayerMode = saved;
  } catch {}
}

function saveOrthographyLayerMode() {
  try {
    localStorage.setItem(ORTHOGRAPHY_LAYER_KEY, orthographyLayerMode);
  } catch {}
}

function syncOrthographyLayerToggle() {
  document.querySelectorAll("[data-orth-layer]").forEach(btn => {
    const active = btn.dataset.orthLayer === orthographyLayerMode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function setOrthographyLayerMode(mode, triggerEl = null) {
  const next = ORTHOGRAPHY_LAYER_MODES.has(mode) ? mode : "normalized";
  if (orthographyLayerMode === next) {
    syncOrthographyLayerToggle();
    return;
  }
  orthographyLayerMode = next;
  saveOrthographyLayerMode();
  syncOrthographyLayerToggle();
  invalidateDisplayLayerCaches();
  if (dataRows.length) {
    applyFilters(false, getTableRestoreOptions());
  } else {
    renderTable(lastRenderRows, lastRenderTotal);
    updateSortIndicators();
  }
  if (triggerEl) triggerEl.focus({ preventScroll: true });
}

function setupOrthographyLayerToggle() {
  document.querySelectorAll("[data-orth-layer]").forEach(btn => {
    btn.addEventListener("click", () => setOrthographyLayerMode(btn.dataset.orthLayer, btn));
  });
  syncOrthographyLayerToggle();
}

function sanitizeInput(value) {
  const raw = value == null ? "" : String(value);
  return stripHtmlTags(raw).trim();
}


// =============== Highlight ===============
// Compiled-regex cache: keyed by fieldKey, invalidated on filter/mode change.
let highlightCacheVersion = 0;
const highlightRegexCache = new Map();
function bumpHighlightCache() {
  highlightCacheVersion += 1;
  highlightRegexCache.clear();
}
function getHighlightRegexes(fieldKey, cellFilters) {
  const cached = highlightRegexCache.get(fieldKey);
  if (cached && cached.version === highlightCacheVersion) return cached;
  const entry = {
    version: highlightCacheVersion,
    regex: buildHighlightRegex(cellFilters),
    osRegex: oldSpanishMode ? buildOsHighlightRegex(cellFilters) : null,
  };
  highlightRegexCache.set(fieldKey, entry);
  return entry;
}

function applyHighlights(rawValue, fieldKey) {
  if (fieldKey === "Fuente") {
    return rawValue == null ? "" : String(rawValue);
  }
  const val = rawValue == null ? "" : String(rawValue);
  const allFilters = getHighlightFiltersForField(fieldKey);
  if (!allFilters.length) return val;

  const phraseFilters = allFilters.filter(f => {
    const scope = normalizeScope(f.scope);
    return (scope === "phrase" || scope === "wordPhrase") && !f.negate;
  });
  const wordFilters = allFilters.filter(f => {
    const scope = normalizeScope(f.scope);
    return scope === "word" || scope === "wordPhrase";
  });
  const cellFilters = allFilters.filter(f => normalizeScope(f.scope) === "whole" && !f.negate);

  let rendered = val;

  if (phraseFilters.length) {
    rendered = applyPhraseHighlights(rendered, phraseFilters);
  }

  if (wordFilters.length) {
    const segments = rendered.split(/(<[^>]+>|\s+)/g);
    rendered = segments
      .map(seg => {
        if (!seg || /^<[^>]+>$/.test(seg) || /^\s+$/.test(seg)) return seg;
        if (tokenMatchesWordFilters(seg, wordFilters)) return `<mark class="hl">${seg}</mark>`;
        if (oldSpanishMode && tokenMatchesWordFiltersOS(seg, wordFilters)) return `<mark class="hl-os">${seg}</mark>`;
        return seg;
      })
      .join("");
  }

  if (cellFilters.length) {
    const { regex, osRegex } = getHighlightRegexes(fieldKey, cellFilters);
    if (regex || osRegex) {
      const parts = rendered.split(/(<[^>]+>)/g);
      const textPartIndexes = parts
        .map((part, idx) => /^<[^>]+>$/.test(part) ? -1 : idx)
        .filter(idx => idx >= 0);
      const firstTextPart = textPartIndexes[0];
      const lastTextPart = textPartIndexes[textPartIndexes.length - 1];
      rendered = parts
        .map((part, idx) => {
          if (/^<[^>]+>$/.test(part)) return part;
          const boundary = {
            isFirstText: idx === firstTextPart,
            isLastText: idx === lastTextPart
          };
          if (regex && osRegex) return highlightSegmentDual(part, regex, osRegex, boundary);
          if (regex) return highlightSegment(part, regex, boundary);
          return highlightSegment(part, osRegex, boundary);
        })
        .join("");
    }
  }

  return rendered;
}

function applyPhraseHighlights(value, filters) {
  const parts = String(value || "").split(/(<[^>]+>)/g);
  return parts
    .map(part => /^<[^>]+>$/.test(part) ? part : highlightPhraseTextSegment(part, filters))
    .join("");
}

function highlightPhraseTextSegment(text, filters) {
  if (!text || !filters.length) return text || "";
  const spans = [];
  filters.forEach(filter => {
    spans.push(...collectPhraseHighlightSpans(text, filter, "hl"));
    if (oldSpanishMode) {
      spans.push(...collectPhraseHighlightSpans(text, filter, "hl-os", { oldSpanish: true }));
    }
  });
  return wrapHighlightSpans(text, spans);
}

function collectPhraseHighlightSpans(text, filter, className, options = {}) {
  const query = buildFilterQuery(filter);
  const phraseQuery = queryMatchesMultiWordPhrase(query, filter.mode, query.allowLoose)
    ? query
    : buildLiteralPhraseQuery(filter, query);
  if (phraseQuery) {
    return collectPhraseSequenceSpans(text, filter, phraseQuery, className, options);
  }
  if (queryUsesPhraseWindowRegex(query)) {
    return collectPhraseRegexWindowSpans(text, filter, query, className, options);
  }
  return collectPhraseTokenSpans(text, filter, query, className, options);
}

function collectPhraseSequenceSpans(text, filter, query, className, options = {}) {
  const useLoose = query.allowLoose;
  const queryWords = splitSearchWords(useLoose ? query.loose : query.strict);
  if (queryWords.length < 2) return [];

  const tokens = tokenizeHighlightWords(text)
    .map(token => ({
      ...token,
      candidate: normalizeHighlightToken(token.raw, query, useLoose, options)
    }))
    .filter(token => token.candidate);
  if (tokens.length < queryWords.length) return [];

  const spans = [];
  const mode = query.effectiveMode || filter.mode;
  for (let i = 0; i <= tokens.length - queryWords.length; i++) {
    const windowTokens = tokens.slice(i, i + queryWords.length);
    const candidates = windowTokens.map(token => token.candidate);
    if (wordSequenceMatchesMode(candidates, queryWords, mode)) {
      spans.push({
        start: windowTokens[0].start,
        end: windowTokens[windowTokens.length - 1].end,
        className
      });
    }
  }
  return spans;
}

function collectPhraseRegexWindowSpans(text, filter, query, className, options = {}) {
  const useLoose = query.allowLoose;
  const tokens = tokenizeHighlightWords(text)
    .map(token => ({
      ...token,
      raw: normalizeHighlightToken(token.raw, query, false, options),
      loose: normalizeHighlightToken(token.raw, query, true, options)
    }))
    .filter(token => token.raw || token.loose);
  return findPhraseWindowMatches(tokens, filter, query, useLoose, { firstPerStart: true })
    .map(match => {
      const first = match.words[0];
      const last = match.words[match.words.length - 1];
      return {
        start: first.start,
        end: last.end,
        className
      };
    });
}

function collectPhraseTokenSpans(text, filter, query, className, options = {}) {
  const useLoose = query.allowLoose;
  return tokenizeHighlightWords(text)
    .filter(token => {
      const candidate = normalizeHighlightToken(token.raw, query, useLoose, options);
      return candidateMatchesQuery(candidate, query, filter.mode, useLoose);
    })
    .map(token => ({ start: token.start, end: token.end, className }));
}

function tokenizeHighlightWords(text) {
  const tokens = [];
  const rx = /\S+/g;
  let match;
  while ((match = rx.exec(text)) !== null) {
    tokens.push({
      raw: match[0],
      start: match.index,
      end: rx.lastIndex
    });
  }
  return tokens;
}

function normalizeHighlightToken(raw, query, useLoose, options = {}) {
  let base;
  if (options.oldSpanish) {
    base = normalizeOldSpanish(normalizeString(raw));
  } else {
    base = query.accentSensitive
      ? String(raw || "").normalize("NFC").toLowerCase()
      : normalizeString(raw);
  }
  return useLoose
    ? collapseWhitespace(stripPunctuationCharacters(base))
    : base;
}

function wrapHighlightSpans(text, spans) {
  if (!spans.length) return text;
  const ordered = spans
    .filter(span => span && span.end > span.start)
    .sort((a, b) => (
      a.start - b.start ||
      highlightClassPriority(a.className) - highlightClassPriority(b.className) ||
      b.end - a.end
    ));
  let result = "";
  let cursor = 0;
  ordered.forEach(span => {
    const start = Math.max(0, Math.min(text.length, span.start));
    const end = Math.max(0, Math.min(text.length, span.end));
    if (start < cursor || end <= start) return;
    result += text.slice(cursor, start);
    result += `<mark class="${span.className}">${text.slice(start, end)}</mark>`;
    cursor = end;
  });
  result += text.slice(cursor);
  return result;
}

function highlightClassPriority(className) {
  return className === "hl" ? 0 : 1;
}

function getHighlightFiltersForField(fieldKey) {
  const highlightFilters = [];
  activeFilters.forEach(filter => {
    if (filter.type === "conditionGroup" && Array.isArray(filter.conditions)) {
      if (normalizeScope(filter.scope) === "word") {
        const expression = buildWordConditionHighlightExpression(filter);
        highlightFilters.push({
          ...filter,
          _highlightExpression: expression,
        });
        return;
      }
      filter.conditions.forEach(condition => {
        if (!condition?.value) return;
        highlightFilters.push({
          ...condition,
          field: filter.field,
          fields: filter.fields,
          scope: condition.scope || filter.scope,
          logic: filter.innerLogic || filter.logic,
          owner: filter.owner,
        });
      });
      return;
    }
    if (filter.value) highlightFilters.push(filter);
  });
  return highlightFilters
    .filter(filter => highlightFilterAppliesToField(filter, fieldKey))
    .map(filter => filter.field === fieldKey ? filter : { ...filter, field: fieldKey });
}

function buildWordConditionHighlightExpression(group) {
  const conditions = (group.conditions || []).map(condition => ({
    ...condition,
    field: group.field,
    scope: group.scope,
    type: "condition",
    _query: buildFilterQuery({ ...condition, field: group.field, scope: group.scope }),
  }));
  const legacyLogic = group.innerLogic === "OR" ? "OR" : "AND";
  const modeLogic = group.modeLogic || {};
  const modeGroups = ["exact", "starts", "any", "ends"].flatMap(mode => {
    const children = conditions.filter(condition => condition.mode === mode);
    return children.length ? [{
      type: "group",
      logic: (modeLogic[mode] || legacyLogic) === "OR" ? "OR" : "AND",
      children,
    }] : [];
  });
  return {
    type: "group",
    logic: (group.groupLogic || legacyLogic) === "OR" ? "OR" : "AND",
    children: modeGroups,
  };
}

function highlightFilterAppliesToField(filter, fieldKey) {
  if (filter.field === fieldKey) return true;
  return Array.isArray(filter.fields) && filter.fields.includes(fieldKey);
}

function reverseOsExpand(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "b") result += "[bv]";
    else if (ch === "j") result += "[jx]";
    else if (ch === "f") result += "(?:f|ph)";
    else if (ch === "t") result += "(?:t|th)";
    else if (ch === "c") result += "(?:c|qu)";
    else if (ch === "n") result += "(?:n|nn)";
    else if (ch === "s") result += "(?:s|ss)";
    else result += escapeRegex(ch);
  }
  return result;
}

function reverseOsExpandPatternSource(src) {
  const source = String(src || "");
  let out = "";
  let escaped = false;
  let inClass = false;
  for (const ch of source) {
    if (escaped) {
      out += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      out += ch;
      escaped = true;
      continue;
    }
    if (inClass) {
      out += ch;
      if (ch === "]") inClass = false;
      continue;
    }
    if (ch === "[") {
      out += ch;
      inClass = true;
      continue;
    }
    if (ch === "b") out += "[bv]";
    else if (ch === "j") out += "[jx]";
    else if (ch === "f") out += "(?:f|ph)";
    else if (ch === "t") out += "(?:t|th)";
    else if (ch === "c") out += "(?:c|qu)";
    else if (ch === "n") out += "(?:n|nn)";
    else if (ch === "s") out += "(?:s|ss)";
    else out += ch;
  }
  return out;
}

function buildOsHighlightRegex(filters) {
  const sources = [];
  filters.forEach(filter => {
    const rawVal = (filter.value ?? "").trim();
    if (/^\/(.+)\/([gimsuy]*)$/.test(rawVal)) return;
    if (rawVal.startsWith("(") && rawVal.includes("||")) return;
    const parsed = parseFilterValue(rawVal, filter.mode, { field: filter.field });
    if (!parsed || parsed.hasRegex || parsed.hasWildcards) return;
    const literal = parsed.strict || parsed.loose;
    if (!literal) return;
    const expanded = reverseOsExpand(literal);
    const mode = parsed.effectiveMode || filter.mode;
    const relaxed = normalizePatternSource(anchorHighlightSource(expanded, mode, { allowLoose: parsed.allowLoose }));
    sources.push(relaxed);
  });
  if (!sources.length) return null;
  try {
    return new RegExp(`(${sources.join("|")})`, "gi");
  } catch {
    return null;
  }
}

function highlightSegmentDual(text, normalRegex, osRegex, boundary = {}) {
  let combined;
  try {
    combined = new RegExp(`(${normalRegex.source})|(${osRegex.source})`, "gi");
  } catch {
    return highlightSegment(text, normalRegex, boundary);
  }
  const normalizedText = normalRegex.accentSensitive ? text.toLowerCase() : normalizeString(text);
  const { candidate, textStart, textEnd } = buildHighlightCandidate(normalizedText, boundary);
  const trimLooseEdges = !!(normalRegex.trimLooseEdges || osRegex.trimLooseEdges);
  let result = "";
  let lastIndex = 0;
  combined.lastIndex = 0;
  let match;
  while ((match = combined.exec(candidate)) !== null) {
    let start = Math.max(0, Math.min(text.length, match.index - textStart));
    let end = Math.max(0, Math.min(text.length, combined.lastIndex - textStart));
    if (combined.lastIndex <= textStart || match.index >= textEnd || end <= start) {
      if (match[0].length === 0) combined.lastIndex++;
      continue;
    }
    if (trimLooseEdges) {
      ({ start, end } = trimLooseHighlightEdgeSpan(text, start, end));
      if (end <= start) {
        if (match[0].length === 0) combined.lastIndex++;
        continue;
      }
    }
    if (start < lastIndex) start = lastIndex;
    if (end <= lastIndex) {
      if (match[0].length === 0) combined.lastIndex++;
      continue;
    }
    result += text.slice(lastIndex, start);
    const cssClass = match[1] !== undefined ? "hl" : "hl-os";
    result += `<mark class="${cssClass}">${text.slice(start, end)}</mark>`;
    lastIndex = end;
    if (match[0].length === 0) combined.lastIndex++;
  }
  result += text.slice(lastIndex);
  return result;
}

const HIGHLIGHT_BOUNDARY_SENTINEL = "\uE000";
const LOOSE_HIGHLIGHT_EDGE = "[^0-9A-Za-z\\u00C0-\\u024F\\u1E00-\\u1EFF\\uE000]*";

function anchorHighlightSource(src, mode, options = {}) {
  const looseEdge = options.allowLoose ? LOOSE_HIGHLIGHT_EDGE : "";
  if (mode === "exact") {
    return options.allowLoose
      ? `^${looseEdge}(?:${src})(?=${looseEdge}$)`
      : `^(?:${src})$`;
  }
  if (mode === "starts") {
    return options.allowLoose
      ? `^${looseEdge}(?:${src})`
      : `^(?:${src})`;
  }
  if (mode === "ends") {
    return options.allowLoose
      ? `(?:${src})(?=${looseEdge}$)`
      : `(?:${src})$`;
  }
  return src;
}

function relaxLooseHighlightAnchors(src, mode, allowLoose) {
  if (!allowLoose) return src;
  if (mode === "exact") {
    return src.replace(/^\^/, `^${LOOSE_HIGHLIGHT_EDGE}`).replace(/\$$/, `(?=${LOOSE_HIGHLIGHT_EDGE}$)`);
  }
  if (mode === "starts") {
    return src.replace(/^\^/, `^${LOOSE_HIGHLIGHT_EDGE}`);
  }
  if (mode === "ends") {
    return src.replace(/\$$/, `(?=${LOOSE_HIGHLIGHT_EDGE}$)`);
  }
  return src;
}

// Normalize a regex pattern source for accent-insensitive matching.
// Preserve regex escapes: lowercasing/normalizing `\W` into `\w` changes the
// meaning and breaks phrase highlights such as "estar con" -> `estar\W*con`.
// Character classes are left untouched because normalizing their internals can
// change range/class semantics.
function normalizePatternSource(src) {
  const source = String(src || "");
  let out = "";
  let escaped = false;
  let inClass = false;
  for (const ch of source) {
    if (escaped) {
      out += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      out += ch;
      escaped = true;
      continue;
    }
    if (inClass) {
      out += ch;
      if (ch === "]") inClass = false;
      continue;
    }
    if (ch === "[") {
      out += ch;
      inClass = true;
      continue;
    }
    out += normalizeString(ch);
  }
  return out;
}

function buildHighlightRegex(filters) {
  const sources = [];
  let isAccentSensitive = false;
  let trimLooseEdges = false;
  filters.forEach(filter => {
    const rawVal = (filter.value ?? "").trim();
    const andParts = extractContainsBothParts(rawVal);
    if (andParts && andParts.length) {
      if (accentSensitiveMode) isAccentSensitive = true;
      andParts.forEach(p => {
        const sourcePart = (!accentSensitiveMode && oldSpanishMode)
          ? normalizeOldSpanishPatternText(p)
          : p;
        const expanded = buildCompositePatternBody(sourcePart, { field: filter.field });
        if (expanded) {
          let adjusted = accentSensitiveMode ? expanded : normalizePatternSource(expanded);
          if (!accentSensitiveMode && oldSpanishMode) {
            adjusted = reverseOsExpandPatternSource(adjusted);
          }
          sources.push(adjusted);
        }
      });
      return;
    }
    const parsed = parseFilterValue(filter.value ?? "", filter.mode, { field: filter.field });
    if (parsed.accentSensitive) isAccentSensitive = true;
    const mode = parsed.effectiveMode || filter.mode;
    if (parsed.allowLoose && ["exact", "starts", "ends"].includes(mode)) {
      trimLooseEdges = true;
    }
    let rx = parsed.strictRegex || parsed.looseRegex;
    let rxHasLooseEdges = false;
    if (!rx) {
      const literal = parsed.strict || parsed.loose;
      if (literal) {
        const pattern = anchorHighlightSource(
          escapeRegex(String(literal)).replace(/\s+/g, "\\W*"),
          mode,
          { allowLoose: parsed.allowLoose }
        );
        rx = new RegExp(pattern, "i");
        rxHasLooseEdges = !!parsed.allowLoose;
      }
    }
    if (!rx) return;
    const relaxed = rxHasLooseEdges
      ? rx.source
      : relaxLooseHighlightAnchors(
          rx.source,
          mode,
          parsed.allowLoose
        );
    // Accent-sensitive queries: lowercase the pattern but preserve accents.
    // Plain queries: full normalization (accent-blind).
    const adjusted = parsed.accentSensitive
      ? relaxed.toLowerCase()
      : normalizePatternSource(relaxed);
    sources.push(
      !parsed.accentSensitive && oldSpanishMode
        ? reverseOsExpandPatternSource(adjusted)
        : adjusted
    );
  });
  if (!sources.length) return null;
  try {
    const rx = new RegExp(`(${sources.join("|")})`, "gi");
    rx.accentSensitive = isAccentSensitive;
    rx.trimLooseEdges = trimLooseEdges;
    return rx;
  } catch {
    return null;
  }
}

function highlightSegment(text, regex, boundary = {}) {
  // For accent-sensitive queries: match on lowercase-only text (preserve accents).
  // For plain queries: match on fully-normalized text (accent-blind).
  // In both cases, positions map 1-to-1 back to the original displayed text.
  const normalizedText = regex.accentSensitive ? text.toLowerCase() : normalizeString(text);
  const { candidate, textStart, textEnd } = buildHighlightCandidate(normalizedText, boundary);
  let result = "";
  let lastIndex = 0;
  regex.lastIndex = 0;
  let match;
  while ((match = regex.exec(candidate)) !== null) {
    let start = Math.max(0, Math.min(text.length, match.index - textStart));
    let end = Math.max(0, Math.min(text.length, regex.lastIndex - textStart));
    if (regex.lastIndex <= textStart || match.index >= textEnd || end <= start) {
      if (match[0].length === 0) regex.lastIndex++;
      continue;
    }
    if (regex.trimLooseEdges) {
      ({ start, end } = trimLooseHighlightEdgeSpan(text, start, end));
      if (end <= start) {
        if (match[0].length === 0) regex.lastIndex++;
        continue;
      }
    }
    if (start < lastIndex) start = lastIndex;
    if (end <= lastIndex) {
      if (match[0].length === 0) regex.lastIndex++;
      continue;
    }
    result += text.slice(lastIndex, start);
    result += `<mark class="hl">${text.slice(start, end)}</mark>`;
    lastIndex = end;
    if (match[0].length === 0) regex.lastIndex++;
  }
  result += text.slice(lastIndex);
  return result;
}

function trimLooseHighlightEdgeSpan(text, start, end) {
  while (start < end && isLooseHighlightEdgeChar(text[start])) start++;
  while (end > start && isLooseHighlightEdgeChar(text[end - 1])) end--;
  return { start, end };
}

function isLooseHighlightEdgeChar(ch) {
  return !/[0-9A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/.test(ch || "");
}

function buildHighlightCandidate(normalizedText, boundary = {}) {
  const prefix = boundary.isFirstText === false ? HIGHLIGHT_BOUNDARY_SENTINEL : "";
  const suffix = boundary.isLastText === false ? HIGHLIGHT_BOUNDARY_SENTINEL : "";
  const candidate = `${prefix}${normalizedText}${suffix}`;
  const textStart = prefix.length;
  return {
    candidate,
    textStart,
    textEnd: textStart + normalizedText.length
  };
}

function partitionWordFiltersByGroup(filters) {
  const groups = new Map();
  const singles = [];
  filters.forEach(f => {
    if (f.wordGroupId) {
      if (!groups.has(f.wordGroupId)) groups.set(f.wordGroupId, []);
      groups.get(f.wordGroupId).push(f);
    } else {
      singles.push(f);
    }
  });
  return { groups, singles };
}

function tokenMatchesWordFilters(token, filters) {
  const stripped = stripHtmlTags(token);
  const normalizedToken = normalizeString(stripped);
  const lowercaseToken = stripped.toLowerCase(); // accent-preserved
  const testFilter = filter => {
    const query = buildFilterQuery(filter);
    const base = query.accentSensitive ? lowercaseToken : normalizedToken;
    const candidate = query.allowLoose
      ? collapseWhitespace(stripPunctuationCharacters(base))
      : base;
    if (query.hasRegex && query.strictRegex) {
      const src = query.strictRegex.source;
      try {
        const adjSrc = query.accentSensitive ? src.toLowerCase() : normalizePatternSource(src);
        const adjRx = adjSrc === src ? query.strictRegex : new RegExp(adjSrc, query.strictRegex.flags);
        adjRx.lastIndex = 0;
        return adjRx.test(candidate);
      } catch {
        query.strictRegex.lastIndex = 0;
        return query.strictRegex.test(candidate);
      }
    }
    return candidateMatchesQuery(candidate, query, filter.mode, query.allowLoose);
  };
  const conditionGroups = filters.filter(filter => filter.type === "conditionGroup");
  for (const group of conditionGroups) {
    const expression = group._highlightExpression;
    if (group.conditions?.some(condition => !condition.negate) && wordConditionExpressionMatchesForHighlight(expression, testFilter)) return true;
  }
  const { groups, singles } = partitionWordFiltersByGroup(filters.filter(filter => filter.type !== "conditionGroup"));
  for (const group of groups.values()) {
    if (wordFilterGroupMatchesForHighlight(group, testFilter)) return true;
  }
  return singles.some(filter => !filter.negate && testFilter(filter));
}

function wordConditionExpressionMatchesForHighlight(node, testFilter) {
  if (!node) return false;
  if (node.type === "condition") {
    const matched = testFilter(node);
    return node.negate ? !matched : matched;
  }
  const children = Array.isArray(node.children) ? node.children : [];
  if (!children.length) return false;
  return String(node.logic || "AND").toUpperCase() === "OR"
    ? children.some(child => wordConditionExpressionMatchesForHighlight(child, testFilter))
    : children.every(child => wordConditionExpressionMatchesForHighlight(child, testFilter));
}

function tokenMatchesWordFiltersOS(token, filters) {
  const normalizedToken = normalizeOldSpanish(normalizeString(stripHtmlTags(token)));
  const testFilter = filter => {
    const query = buildFilterQuery(filter);
    const candidate = query.allowLoose
      ? collapseWhitespace(stripPunctuationCharacters(normalizedToken))
      : normalizedToken;
    return candidateMatchesQuery(candidate, query, filter.mode, query.allowLoose);
  };
  const conditionGroups = filters.filter(filter => filter.type === "conditionGroup");
  for (const group of conditionGroups) {
    const expression = group._highlightExpression;
    if (group.conditions?.some(condition => !condition.negate) && wordConditionExpressionMatchesForHighlight(expression, testFilter)) return true;
  }
  const { groups, singles } = partitionWordFiltersByGroup(filters.filter(filter => filter.type !== "conditionGroup"));
  for (const group of groups.values()) {
    if (wordFilterGroupMatchesForHighlight(group, testFilter)) return true;
  }
  return singles.some(filter => !filter.negate && testFilter(filter));
}

function wordFilterGroupMatchesForHighlight(filters, testFilter) {
  const segments = new Map();
  let hasInclude = false;
  filters.forEach(filter => {
    const type = mapModeToWordRowType(filter.mode);
    if (!segments.has(type)) segments.set(type, { include: [], exclude: [] });
    const segment = segments.get(type);
    if (filter.negate) {
      segment.exclude.push(filter);
    } else {
      hasInclude = true;
      segment.include.push(filter);
    }
  });
  if (!hasInclude) return false;
  for (const segment of segments.values()) {
    if (segment.exclude.some(testFilter)) return false;
    if (segment.include.length && !segment.include.some(testFilter)) return false;
  }
  return true;
}

function extractContainsBothParts(text) {
  if (!text || !text.startsWith("(") || !text.endsWith(")")) return null;
  if (!text.includes("||")) return null;
  return splitTopLevel(text.slice(1, -1), "||");
}

// =============== Fuentes =================
function splitFuenteLabel(name) {
  const m = name.match(/^(\S+)(?:\s+(\?))?\s+(.+)$/);
  if (m && /\d/.test(m[1])) {
    return { year: [m[1], m[2]].filter(Boolean).join(" "), title: m[3] };
  }
  return { year: "", title: name };
}

function normalizeFuenteSortText(value) {
  return String(value || "")
    .replace(/[^0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g, "")
    .trim();
}

function getFuenteSortKey(name) {
  const { year, title } = splitFuenteLabel(String(name || ""));
  return [title, year]
    .map(part => normalizeFuenteSortText(part) || buildSortKey(part))
    .filter(Boolean)
    .join(" ");
}

function compareFuenteNames(a, b) {
  return alphaNumCollator.compare(getFuenteSortKey(a), getFuenteSortKey(b));
}

function loadFuenteOrderMode() {
  try {
    const saved = localStorage.getItem(FUENTE_ORDER_KEY);
    if (saved === "year" || saved === "title") fuenteOrderMode = saved;
  } catch {}
}

function saveFuenteOrderMode() {
  try {
    localStorage.setItem(FUENTE_ORDER_KEY, fuenteOrderMode);
  } catch {}
}

function getFuenteDisplayOptions() {
  if (fuenteOrderMode === "year") return FUENTE_OPTIONS.slice();
  return FUENTE_OPTIONS.slice().sort(compareFuenteNames);
}

function syncFuenteOrderControls() {
  document.querySelectorAll("[data-fuente-order]").forEach(btn => {
    const active = btn.dataset.fuenteOrder === fuenteOrderMode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function setFuenteOrderMode(mode) {
  const next = mode === "year" ? "year" : "title";
  if (fuenteOrderMode === next) {
    syncFuenteOrderControls();
    return;
  }
  fuenteOrderMode = next;
  saveFuenteOrderMode();
  syncFuenteOrderControls();
  renderFuenteList();
}

function setupFuenteOrderControls() {
  document.querySelectorAll("[data-fuente-order]").forEach(btn => {
    btn.addEventListener("click", () => setFuenteOrderMode(btn.dataset.fuenteOrder));
  });
  syncFuenteOrderControls();
}

function updateFuenteCount() {
  const el = document.getElementById("fuenteCount");
  if (!el) return;
  const n = selectedFuentes.size;
  const total = FUENTE_OPTIONS.length;
  el.textContent = `${n}/${total}`;
  el.classList.toggle("fuente-count--full", n === total);
  el.classList.toggle("fuente-count--empty", n === 0);
}

function renderFuenteList() {
  const container = document.getElementById("fuenteList");
  if (!container) return;
  container.innerHTML = "";
  getFuenteDisplayOptions().forEach(name => {
    const { year, title } = splitFuenteLabel(name);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "fuente-chip";
    chip.dataset.fuente = name;
    chip.setAttribute("aria-pressed", String(selectedFuentes.has(name)));
    if (year) {
      const yearEl = document.createElement("span");
      yearEl.className = "fuente-chip-year";
      yearEl.textContent = year;
      chip.appendChild(yearEl);
    }
    const titleEl = document.createElement("span");
    titleEl.className = "fuente-chip-title";
    titleEl.textContent = title;
    chip.appendChild(titleEl);
    chip.addEventListener("click", () => {
      const next = chip.getAttribute("aria-pressed") !== "true";
      chip.setAttribute("aria-pressed", String(next));
      toggleFuente(name, next);
    });
    container.appendChild(chip);
  });
  updateFuenteCount();
}

function toggleFuente(name, isChecked) {
  if (isChecked) {
    selectedFuentes.add(name);
  } else {
    selectedFuentes.delete(name);
  }
  updateFuenteCount();
  applyFuenteFilters();
}

function setupFuenteActions() {
  setupFuenteOrderControls();
  const fillBtn = document.getElementById("fuenteFill");
  if (fillBtn) {
    fillBtn.addEventListener("click", () => {
      selectedFuentes.clear();
      FUENTE_OPTIONS.forEach(name => selectedFuentes.add(name));
      renderFuenteList();
      applyFuenteFilters();
    });
  }
  const clearBtn = document.getElementById("fuenteClear");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      selectedFuentes.clear();
      renderFuenteList();
      applyFuenteFilters();
    });
  }
}

function applyFuenteFilters(options = {}) {
  removeOwnerFilters(FUENTE_OWNER);
  if (options.preserveExpandState) {
    expandableComments.clear();
  } else {
    resetComentarioState();
  }
  const totalOptions = FUENTE_OPTIONS.length;
  const selectedCount = selectedFuentes.size;
  // Keep even an empty set as an explicit constraint for auxiliary consumers.
  if (selectedCount === totalOptions) {
    applyFilters(false, options);
    return;
  }
  appendFilter("Fuente", "exact", new Set(selectedFuentes), "AND", false, "whole", {
    owner: FUENTE_OWNER,
    type: "fuenteSet"
  });
  applyFilters(false, options);
}

function getFieldI18nKey(fieldKey) {
  switch (fieldKey) {
    case "Original":
      return "field.paleografia";
    case "Editado":
      return "field.grafia";
    case "Traducción":
      return "field.traduccion";
    case "Comentario":
      return "field.comentario";
    case "Fuente":
      return "table.header.fuente";
    default:
      return "";
  }
}

// ── Compare / lemma helpers (shared by inline compare and lemmas views) ──

function compareLemmaRows(a, b) {
  const pa = Number.isFinite(a._prio) ? a._prio : Number.POSITIVE_INFINITY;
  const pb = Number.isFinite(b._prio) ? b._prio : Number.POSITIVE_INFINITY;
  if (pa !== pb) return pa - pb;
  const originalCmp = alphaNumCollator.compare(
    buildSortKey(a["Original"]),
    buildSortKey(b["Original"])
  );
  if (originalCmp !== 0) return originalCmp;
  return compareRecordId(a, b);
}

function getBrowseDisplayedTranslation(row) {
  return collapseWhitespace(stripHtmlTags(String(getDisplayValue(row, "Traducción") || ""))).trim();
}

function getBrowseNormalizedTranslation(row) {
  return getNormalizedTextVariant(row, "Traducción", { loose: true, oldSpanish: false });
}

function collectBrowseTranslations(rows) {
  const stats = new Map();
  rows.forEach(row => {
    const normalized = getBrowseNormalizedTranslation(row);
    const display = getBrowseDisplayedTranslation(row);
    if (!normalized || !display) return;
    const existing = stats.get(normalized);
    if (existing) {
      existing.count += 1;
    } else {
      stats.set(normalized, { display, normalized, count: 1 });
    }
  });
  const ranked = [...stats.values()].sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return alphaNumCollator.compare(a.normalized, b.normalized);
  });
  return {
    count: stats.size,
    sample: ranked.slice(0, 3).map(entry => entry.display)
  };
}

function getCleanDisplayText(row, fieldKey) {
  return collapseWhitespace(stripHtmlTags(String(getDisplayValue(row, fieldKey) || ""))).trim();
}

function addLemmaDossierEntry(map, key, display, row) {
  if (!key || !display) return;
  let entry = map.get(key);
  if (!entry) {
    entry = { display, count: 0, sources: new Set() };
    map.set(key, entry);
  }
  entry.count += 1;
  const source = getCleanDisplayText(row, "Fuente");
  if (source) entry.sources.add(source);
}

function rankLemmaDossierEntries(entries, { sourceSort = false } = {}) {
  return [...entries].sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    if (sourceSort) return compareFuenteNames(a.display, b.display);
    return alphaNumCollator.compare(a.display, b.display);
  });
}

function collectLemmaTranslationClusters(rows) {
  const stats = new Map();
  rows.forEach(row => {
    const normalized = getBrowseNormalizedTranslation(row);
    const display = getBrowseDisplayedTranslation(row);
    addLemmaDossierEntry(stats, normalized, display, row);
  });
  return rankLemmaDossierEntries(stats.values());
}

function buildLemmaGroupRow(item) {
  const tr = document.createElement("tr");
  tr.className = "lemma-group-row";
  tr.dataset.lemma = item.lemma;
  if (expandedLemmas.has(item.lemma)) tr.classList.add("expanded");

  const headerKeys = new Set(["Editado", "Original", "Traducción"]);
  const headerSpan = TABLE_FIELDS.filter(f => headerKeys.has(f.key) && !hiddenColumns.has(f.key)).length;
  const edicionVisible = !hiddenColumns.has("Editado");
  let headerRendered = false;

  TABLE_FIELDS.forEach(field => {
    if (headerKeys.has(field.key)) {
      if (headerRendered) return;
      if (!headerSpan) return;
      headerRendered = true;

      const td = document.createElement("td");
      td.dataset.field = edicionVisible ? "Editado" : field.key;
      td.className = "lemma-group-summary-cell";
      if (headerSpan > 1) td.colSpan = headerSpan;

      const groupCell = document.createElement("div");
      groupCell.className = "lemma-group-cell";

      const wrap = document.createElement("div");
      wrap.className = "lemma-edicion-cell";

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "lemma-toggle";
      toggle.setAttribute("aria-label", t("toggle.expandCollapse"));
      toggle.setAttribute("aria-expanded", expandedLemmas.has(item.lemma) ? "true" : "false");
      toggle.textContent = expandedLemmas.has(item.lemma) ? "−" : "+";
      wrap.appendChild(toggle);

      const title = document.createElement("span");
      title.className = "lemma-title";
      title.textContent = item.lemma;
      wrap.appendChild(title);

      const count = document.createElement("span");
      count.className = "lemma-count";
      count.textContent = `(${item.rowCount})`;
      count.title = t("browse.meta.entries", { rows: item.rowCount });
      wrap.appendChild(count);

      groupCell.appendChild(wrap);
      const translations = buildLemmaGroupTranslationList(item);
      if (translations) groupCell.appendChild(translations);

      td.appendChild(groupCell);
      tr.appendChild(td);
      return;
    }

    const td = document.createElement("td");
    td.dataset.field = field.key;
    td.textContent = "";
    tr.appendChild(td);
  });

  return tr;
}

function buildLemmaGroupTranslationList(item) {
  const entries = item.translationClusters || [];
  if (!entries.length) return null;
  const list = document.createElement("div");
  list.className = "lemma-dossier-token-list lemma-group-translation-list";
  list.setAttribute("aria-label", t("lemma.dossier.translations"));
  entries.slice(0, LEMMA_GROUP_TRANSLATION_LIMIT).forEach(entry => {
    list.appendChild(buildLemmaDossierToken(entry));
  });
  const hiddenCount = entries.length - LEMMA_GROUP_TRANSLATION_LIMIT;
  if (hiddenCount > 0) {
    const more = document.createElement("span");
    more.className = "lemma-dossier-more";
    more.textContent = t("lemma.dossier.more", { count: hiddenCount });
    list.appendChild(more);
  }
  return list;
}

async function ensureLemmaDetailRows(item) {
  if (!item) return [];
  if (!shouldUseLemmaDetailApi(item)) return item.rows || [];
  if (item.detailRowsLoaded) return item.rows || [];
  if (item.detailRowsPromise) return item.detailRowsPromise;
  item.detailRowsPromise = queryLemmaDetailApi(getLemmaDetailApiPayload(item.lemma))
    .then(result => {
      const rows = Array.isArray(result.rows) ? result.rows.map(prepareDataRow) : [];
      item.rows = rows;
      item.rowCount = Number(result.rowCount) || rows.length;
      item.detailRowsIncluded = true;
      item.detailRowsLoaded = true;
      item.detailRowsPromise = null;
      return rows;
    })
    .catch(err => {
      item.detailRowsPromise = null;
      throw err;
    });
  return item.detailRowsPromise;
}

async function renderLemmaDetailRowsForExpandedGroup(groupRow, item, stripe) {
  const lemma = item?.lemma || groupRow?.dataset?.lemma || "";
  if (!groupRow || !item || !lemma) return false;
  const tbody = groupRow.parentElement;
  if (!tbody) return false;
  const toggleBtn = groupRow.querySelector(".lemma-toggle");
  removeLemmaDetailRows(tbody, lemma);
  if (shouldUseLemmaDetailApi(item) && !item.detailRowsLoaded) {
    if (toggleBtn) toggleBtn.textContent = "...";
    setTableStatusMessage(t("table.status.lazyLoading"));
    try {
      await ensureLemmaDetailRows(item);
    } catch (err) {
      console.warn("Lemma detail API failed.", err);
      expandedLemmas.delete(lemma);
      groupRow.classList.remove("expanded");
      if (toggleBtn) {
        toggleBtn.textContent = "+";
        toggleBtn.setAttribute("aria-expanded", "false");
      }
      setTableStatusMessage(t("table.status.error"));
      updateLemmaToggleButton();
      return false;
    }
  }
  if (!expandedLemmas.has(lemma) || !groupRow.isConnected) return false;
  if (toggleBtn) {
    toggleBtn.textContent = "−";
    toggleBtn.setAttribute("aria-expanded", "true");
  }
  appendLemmaDetailRowsAfter(groupRow, item, stripe);
  updateTableStatusForLemmas(lastRenderTotal || lastLemmaItems.length);
  return true;
}

async function toggleLemmaExpansion(groupRow, lemma) {
  const tbody = groupRow.parentElement;
  if (!tbody) return;
  const expanded = expandedLemmas.has(lemma);
  const toggleBtn = groupRow.querySelector(".lemma-toggle");
  if (expanded) {
    expandedLemmas.delete(lemma);
    groupRow.classList.remove("expanded");
    if (toggleBtn) {
      toggleBtn.textContent = "+";
      toggleBtn.setAttribute("aria-expanded", "false");
    }
    removeLemmaDetailRows(tbody, lemma);
  } else {
    expandedLemmas.add(lemma);
    groupRow.classList.add("expanded");
    if (toggleBtn) {
      toggleBtn.textContent = "−";
      toggleBtn.setAttribute("aria-expanded", "true");
    }
    const item = lastLemmaItems.find(it => it.lemma === lemma);
    if (item) {
      const stripe = groupRow.classList.contains("stripe-alt");
      await renderLemmaDetailRowsForExpandedGroup(groupRow, item, stripe);
    }
  }
  if (!lastLemmaItemsArePage) {
    lastLemmaPageOffsets = computeLemmaPageOffsets(lastLemmaItems, maxDisplayRows);
  }
  updatePaginationControls(lastRenderTotal || lastLemmaItems.length);
  updateLemmaToggleButton();
}

// ── View-mode helpers (rows / lemmas) ─────────────────────────────────

function syncDataPanelViewAttribute() {
  const panel = document.querySelector(".data-panel");
  if (!panel) return;
  const viewport = isPhoneViewport() ? "mobile" : "desktop";
  panel.dataset.viewMode = tableViewMode;
  panel.dataset.tableViewport = viewport;
  panel.dataset.tableContext = `${viewport}-${tableViewMode}`;
}

function updateViewToggleButtons() {
  document.querySelectorAll(".view-btn[data-view]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === tableViewMode);
  });
  updatePageSizeLabel();
  syncTableHeaderActionSlots(getHeaderTable());
}

function updateViewToggleLabels() {
  updateViewToggleButtons();
  updatePageSizeLabel();
}

function setViewMode(next) {
  if (next !== "rows" && next !== "lemmas") return;
  if (tableViewMode === next) return;
  tableViewMode = next;
  displayOffset = 0;
  if (next === "lemmas" && hiddenColumns.has("Editado")) {
    hiddenColumns.delete("Editado");
    syncColumnLayout();
  }
  updateViewToggleButtons();
  updatePageSizeLabel();
  renderColumnControls();
  applyFilters();
}

function setupViewToggle() {
  document.querySelectorAll(".view-btn[data-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      setViewMode(btn.dataset.view);
    });
  });
  updateViewToggleButtons();
}

// ── Guided filters (intention shortcuts that create normal chips) ────

function hasReverseChip() {
  return activeFilters.some(f => f.owner === REVERSE_OWNER);
}

function presetNeedsInput(preset) {
  return preset?.requiresInput !== false;
}

function buildGuidedFilterSpecs(preset, value, options = {}) {
  if (!preset) return [];
  if (Array.isArray(preset.filters)) return preset.filters.slice();
  if (!presetNeedsInput(preset) || !value) return [];
  const inputValue = preset.valuePrefix ? `${preset.valuePrefix}${value}` : value;
  const fields = options.includeComment && Array.isArray(preset.commentFields)
    ? preset.commentFields
    : [preset.field];
  return [{
    field: preset.field,
    mode: preset.mode,
    scope: preset.scope,
    value: inputValue,
    fields: fields.length > 1 ? fields : null
  }];
}

function orderColumnsForGuidedPresentation(columns) {
  if (!Array.isArray(columns) || !columns.length) return;
  const byKey = new Map(TABLE_FIELDS.map(field => [field.key, field]));
  const orderedKeys = [];
  columns.forEach(key => {
    if (byKey.has(key) && !orderedKeys.includes(key)) orderedKeys.push(key);
  });
  DEFAULT_COLUMN_ORDER.forEach(key => {
    if (byKey.has(key) && !orderedKeys.includes(key)) orderedKeys.push(key);
  });
  const commentIndex = orderedKeys.indexOf("Comentario");
  if (commentIndex >= 0) orderedKeys.push(orderedKeys.splice(commentIndex, 1)[0]);
  if (orderedKeys.length !== TABLE_FIELDS.length) return;
  TABLE_FIELDS.length = 0;
  orderedKeys.forEach(key => TABLE_FIELDS.push(byKey.get(key)));
  syncHeaderOrderToTableFields();
  syncFieldPillOrder();
}

function applyGuidedPresentation(preset) {
  if (!preset) return;
  if (preset.viewMode === "lemmas" || preset.viewMode === "rows") {
    tableViewMode = preset.viewMode;
    updateViewToggleButtons();
  }
  if (Array.isArray(preset.visibleColumns) && preset.visibleColumns.length) {
    orderColumnsForGuidedPresentation(preset.visibleColumns);
    const visible = new Set(preset.visibleColumns);
    hiddenColumns.clear();
    TABLE_FIELDS.forEach(field => {
      if (field.key !== "Comentario" && !visible.has(field.key)) hiddenColumns.add(field.key);
    });
    if (TABLE_FIELDS.every(field => field.key === "Comentario" || hiddenColumns.has(field.key))) hiddenColumns.delete("Editado");
    if (tableViewMode === "lemmas") hiddenColumns.delete("Editado");
    sortKeys = sortKeys.filter(key => !hiddenColumns.has(key.field));
    syncColumnLayout();
    renderColumnControls();
  }
}

function setReverseChip(query, options = {}) {
  const presetKey = REVERSE_PRESETS[options.preset] ? options.preset : currentReversePreset;
  const preset = REVERSE_PRESETS[presetKey] || REVERSE_PRESETS.translationToEdition;
  const val = sanitizeInput(query).trim();
  activeFilters = activeFilters.filter(f => f.owner !== REVERSE_OWNER);
  groupOrder = groupOrder.filter(g => g.id !== REVERSE_OWNER);
  if (presetNeedsInput(preset) && !val) {
    renderActiveFilterChips();
    applyFilters();
    return;
  }
  const specs = buildGuidedFilterSpecs(preset, val, options);
  specs.forEach(spec => {
    const fields = Array.isArray(spec.fields) && spec.fields.length > 1 ? spec.fields : null;
    const extras = {
      owner: REVERSE_OWNER,
      reversePreset: presetKey
    };
    if (fields) {
      extras.type = "reversePreset";
      extras.fields = fields;
    }
    appendFilter(
      spec.field,
      spec.mode,
      spec.value,
      spec.logic || "AND",
      !!spec.negate,
      spec.scope || "whole",
      extras
    );
  });
  if (specs.length) groupOrder.push({ id: REVERSE_OWNER, logic: "AND" });
  applyGuidedPresentation(preset);
  displayOffset = 0;
  renderActiveFilterChips();
  applyFilters();
}

function removeReverseChip() {
  if (!hasReverseChip()) return;
  activeFilters = activeFilters.filter(f => f.owner !== REVERSE_OWNER);
  groupOrder = groupOrder.filter(g => g.id !== REVERSE_OWNER);
  renderActiveFilterChips();
  applyFilters();
}

function setupReverseLookup() {
  const input = document.getElementById("reverseInput");
  const submit = document.getElementById("reverseSubmit");
  const clear = document.getElementById("reverseClear");
  const includeComment = document.getElementById("reverseIncludeComment");
  const objective = document.getElementById("reverseObjective");
  const presetsList = document.getElementById("reversePresetsList");
  if (!input || !submit) return;
  if (presetsList) {
    presetsList.innerHTML = Object.entries(REVERSE_PRESETS).map(([id, preset]) => {
      const count = Number.isFinite(preset.count) ? `<span class="reverse-preset-count">≈${escapeHtml(preset.count)}</span>` : "";
      return `
        <button type="button" class="reverse-preset-btn" data-reverse-preset="${escapeHtml(id)}">
          ${count}
          <span class="reverse-preset-title" data-i18n="${escapeHtml(preset.titleKey)}">${escapeHtml(t(preset.titleKey))}</span>
          <span class="reverse-preset-objective" data-i18n="${escapeHtml(preset.goalKey)}">${escapeHtml(t(preset.goalKey))}</span>
        </button>`;
    }).join("");
  }
  const presetButtons = Array.from(document.querySelectorAll("[data-reverse-preset]"));

  function setPreset(next) {
    currentReversePreset = REVERSE_PRESETS[next] ? next : "translationToEdition";
    presetButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.reversePreset === currentReversePreset);
    });
    const preset = REVERSE_PRESETS[currentReversePreset];
    const needsInput = presetNeedsInput(preset);
    if (objective && preset?.objectiveKey) {
      objective.dataset.i18n = preset.objectiveKey;
      objective.textContent = t(preset.objectiveKey);
    }
    if (input) {
      input.hidden = !needsInput;
      input.disabled = !needsInput;
      if (!needsInput) {
        input.value = "";
        delete input.dataset.i18nPlaceholder;
        input.removeAttribute("placeholder");
      } else if (preset?.placeholderKey) {
        input.dataset.i18nPlaceholder = preset.placeholderKey;
        input.setAttribute("placeholder", t(preset.placeholderKey));
      }
    }
    const canIncludeComment = !!(preset && preset.commentFields);
    if (includeComment) {
      includeComment.disabled = !canIncludeComment;
      if (!canIncludeComment) includeComment.checked = false;
      const opt = includeComment.closest(".reverse-field-opt");
      opt?.classList.toggle("is-disabled", !canIncludeComment);
      if (opt) opt.hidden = !canIncludeComment;
    }
    setButtonState(submit, needsInput ? "reverse.submit" : "reverse.apply", "icon-search");
  }

  function run() {
    const preset = REVERSE_PRESETS[currentReversePreset];
    const query = presetNeedsInput(preset) ? input.value.trim() : "";
    if (presetNeedsInput(preset) && !query) {
      removeReverseChip();
      return;
    }
    setReverseChip(query, {
      includeComment: !!(includeComment && includeComment.checked && preset?.commentFields),
      preset: currentReversePreset
    });
  }

  presetButtons.forEach(btn => {
    btn.addEventListener("click", () => setPreset(btn.dataset.reversePreset));
  });
  setPreset(currentReversePreset);

  submit.addEventListener("click", run);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      run();
    } else if (e.key === "Escape") {
      input.value = "";
    }
  });
  if (clear) {
    clear.addEventListener("click", () => {
      input.value = "";
      removeReverseChip();
    });
  }
  if (includeComment) {
    includeComment.addEventListener("change", () => {
      if (hasReverseChip() && input.value.trim()) run();
    });
  }
}

function setupEdicionCellClick() {
  const tbody = document.querySelector("#dataTable tbody");
  if (!tbody) return;
  tbody.addEventListener("click", e => {
    const mobileToggle = e.target.closest(".mobile-row-toggle");
    if (mobileToggle) {
      e.stopPropagation();
      toggleMobileRowDetail(mobileToggle.closest("tr"));
      return;
    }
    const cell = e.target.closest("td");
    if (!cell) return;
    const tr = cell.closest("tr");
    if (!tr) return;
    if (tr.classList.contains("lemma-group-row")) {
      if (hasActiveTextSelection(tr)) return;
      toggleLemmaExpansion(tr, tr.dataset.lemma || "");
      return;
    }
    // Phone-only: tapping anywhere on the anchor cell expands the row.
    if (cell.classList.contains("mobile-row-anchor-cell")
        && window.matchMedia
        && window.matchMedia("(max-width: 640px)").matches
        && !hasActiveTextSelection(cell)
        && !e.target.closest("button, a, input, select, textarea, mark")) {
      toggleMobileRowDetail(tr);
    }
  });
}

function buildLemmaItemsFromRows(rows) {
  const map = new Map();
  rows.forEach(row => {
    const lemma = sanitizeInput(row["Editado"]);
    if (!lemma) return;
    let entry = map.get(lemma);
    if (!entry) {
      entry = { lemma, rows: [] };
      map.set(lemma, entry);
    }
    entry.rows.push(row);
  });
  const items = [];
  const hasUserSort = Array.isArray(sortKeys) && sortKeys.length > 0;
  const childSortKeys = hasUserSort
    ? sortKeys.filter(k => k.field !== "Editado")
    : [];
  map.forEach(entry => {
    const sortedRows = entry.rows.slice();
    if (childSortKeys.length) {
      applyManualSort(sortedRows, childSortKeys);
    } else {
      sortedRows.sort(compareLemmaRows);
    }
    const sourceSet = new Set(sortedRows.map(r => r["Fuente"]).filter(Boolean));
    const sources = [...sourceSet].sort(compareFuenteNames);
    const translations = collectBrowseTranslations(sortedRows);
    const translationClusters = collectLemmaTranslationClusters(sortedRows);
    items.push({
      lemma: entry.lemma,
      rows: sortedRows,
      sources,
      sourceCount: sources.length,
      rowCount: sortedRows.length,
      translationCount: translations.count,
      sampleTranslations: translations.sample,
      translationClusters
    });
  });
  const lemmaSortKey = hasUserSort
    ? sortKeys.find(k => k.field === "Editado")
    : null;
  if (lemmaSortKey) {
    const dir = lemmaSortKey.dir === "desc" ? -1 : 1;
    items.sort((a, b) => dir * alphaNumCollator.compare(a.lemma, b.lemma));
  } else {
    items.sort((a, b) => {
      if (a.sourceCount !== b.sourceCount) return b.sourceCount - a.sourceCount;
      if (a.rowCount !== b.rowCount) return b.rowCount - a.rowCount;
      return alphaNumCollator.compare(a.lemma, b.lemma);
    });
  }
  return items;
}

function renderLemmasIntoTbody(tbody, totalCount) {
  if (!totalCount) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    const visibleCount = TABLE_FIELDS.filter(f => !hiddenColumns.has(f.key)).length;
    td.colSpan = Math.max(1, visibleCount || TABLE_FIELDS.length);
    td.className = "table-empty";
    td.textContent = t("view.lemmas.empty");
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  const offsets = lastLemmaPageOffsets && lastLemmaPageOffsets.length
    ? lastLemmaPageOffsets : [0];
  const pageIdx = findLemmaPageIndex(displayOffset);
  const startIdx = offsets[pageIdx];
  const endIdx = pageIdx + 1 < offsets.length ? offsets[pageIdx + 1] : lastLemmaItems.length;
  const slice = lastLemmaItemsArePage
    ? lastLemmaItems
    : lastLemmaItems.slice(startIdx, endIdx);

  slice.forEach((item, groupIdx) => {
    const stripe = groupIdx % 2 === 0;
    const groupRow = buildLemmaGroupRow(item);
    if (stripe) groupRow.classList.add("stripe-alt");
    tbody.appendChild(groupRow);
    if (expandedLemmas.has(item.lemma)) {
      renderLemmaDetailRowsForExpandedGroup(groupRow, item, stripe);
    }
  });
}

function buildLemmaDossierToken(entry) {
  const token = document.createElement("span");
  token.className = "lemma-dossier-token";
  const sourceList = entry.sources instanceof Set
    ? [...entry.sources]
    : Array.isArray(entry.sources) ? entry.sources : [];
  if (sourceList.length) {
    token.title = sourceList.sort(compareFuenteNames).join("\n");
  }

  const main = document.createElement("span");
  main.className = "lemma-dossier-token-main";
  main.textContent = entry.display;
  token.appendChild(main);

  if (entry.count > 1) {
    const count = document.createElement("span");
    count.className = "lemma-dossier-token-count";
    count.textContent = t("lemma.dossier.count", { count: entry.count });
    token.appendChild(count);
  }
  return token;
}

function appendLemmaDetailRowsAfter(anchorRow, item, stripe) {
  let anchor = anchorRow;
  item.rows.forEach(row => {
    const { tr, comentarioMeta } = buildDataRow(row);
    tr.classList.add("lemma-detail-row");
    tr.dataset.lemma = item.lemma;
    if (stripe) tr.classList.add("stripe-alt");
    const edicionCell = tr.querySelector('td[data-field="Editado"]');
    if (edicionCell) {
      const mobileToggle = edicionCell.querySelector(".mobile-row-toggle");
      const mobileComment = edicionCell.querySelector(".mobile-comentario-open");
      edicionCell.replaceChildren();
      if (mobileToggle) edicionCell.appendChild(mobileToggle);
      edicionCell.appendChild(buildLemmaMobileDetailPreview(row));
      if (mobileComment) edicionCell.appendChild(mobileComment);
    }
    anchor.after(tr);
    anchor = tr;
    anchor = appendMobileDetailRowAfter(anchor, row);
    if (comentarioMeta) syncComentarioCell(comentarioMeta);
  });
}

function buildLemmaMobileDetailPreview(row) {
  const preview = document.createElement("div");
  preview.className = "lemma-mobile-detail-preview";

  const addLine = (className, fieldKey) => {
    const raw = getDisplayValue(row, fieldKey);
    const safe = raw == null ? "" : String(raw).trim();
    if (!safe) return;
    const line = document.createElement("div");
    line.className = className;
    line.dataset.field = fieldKey;
    line.innerHTML = applyHighlights(safe, fieldKey);
    preview.appendChild(line);
  };

  addLine("lemma-mobile-detail-primary", "Original");
  addLine("mobile-row-subtitle mobile-row-sub--traduccion", "Traducción");
  addLine("mobile-row-subtitle mobile-row-sub--fuente", "Fuente");

  return preview;
}

function removeLemmaDetailRows(tbody, lemma) {
  tbody.querySelectorAll(`tr.lemma-detail-row[data-lemma="${CSS.escape(lemma)}"]`)
    .forEach(tr => tr.remove());
}

function computeLemmaPageOffsets(items, pageSize) {
  if (!items.length || pageSize <= 0) return [0];
  return computeLemmaPageOffsetsForTotal(items.length, pageSize);
}

function computeLemmaPageOffsetsForTotal(total, pageSize) {
  if (!total || pageSize <= 0) return [0];
  const offsets = [0];
  for (let i = pageSize; i < total; i += pageSize) {
    offsets.push(i);
  }
  return offsets;
}

function findLemmaPageIndex(itemOffset) {
  const offsets = lastLemmaPageOffsets;
  if (!offsets || !offsets.length) return 0;
  for (let p = offsets.length - 1; p >= 0; p--) {
    if (itemOffset >= offsets[p]) return p;
  }
  return 0;
}

function updateTableStatusForLemmas(total) {
  updateScrollNavBadges({ resultCount: total });
  const rowsTotal = lastLemmaItemsArePage ? lastLemmaRowTotal : lastFilteredRows.length;
  setTableStatusMessage(t("view.lemmas.summary", { lemmas: total, rows: rowsTotal }));
}

let pairActiveJob = null;
let pairRequestVersion = 0;
let pairRequestSignature = null;

function cancelStaticPairJob() {
  if (pairActiveJob) pairActiveJob.cancel();
}

function queryStaticPairs(payload, onProgress) {
  return new Promise((resolve, reject) => {
    if (typeof Worker === "undefined") {
      reject(new Error("Pair comparisons require Web Workers."));
      return;
    }
    const worker = new Worker(versionedAssetUrl("pair-worker.js"));
    let timer;
    let settled = false;
    const finish = (error, result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      if (pairActiveJob === job) pairActiveJob = null;
      if (error) reject(error); else resolve(result);
    };
    const job = { cancel: () => finish(new Error("Pair comparison cancelled.")) };
    pairActiveJob = job;
    timer = setTimeout(() => finish(new Error("Pair comparison timed out.")), 180000);
    worker.onmessage = ({ data }) => {
      if (data.type === "progress") onProgress(data.progress);
      else if (data.type === "result") finish(null, data.result);
      else finish(new Error(data.error || "Pair worker failed."));
    };
    worker.onerror = event => finish(new Error(event.message || "Pair worker failed."));
    try {
      worker.postMessage({ type: "pairs", payload });
    } catch (error) {
      finish(error);
    }
  });
}

function getPairFinderRequestSignature() {
  const useFilters = document.getElementById("pairUseFilters")?.checked ?? true;
  return JSON.stringify({
    useFilters,
    selectedSources: useFilters ? [...selectedFuentes].sort() : null,
    payload: getPairFinderApiPayload({
      useFilters,
      wordOnly: document.getElementById("pairWordOnly")?.checked ?? true,
      suffixConfig: getPairSuffixConfigFromInputs(),
      column: document.getElementById("pairColumn")?.value || "Editado",
    }),
  });
}

function invalidatePairFinderIfChanged() {
  if (pairRequestSignature === null || pairRequestSignature === getPairFinderRequestSignature()) return;
  pairRequestVersion++;
  cancelStaticPairJob();
  pairRequestSignature = null;
  lastPairResults = null;
  lastPairMeta = null;
  const results = document.getElementById("pairResults");
  if (results) results.textContent = "";
}

function setupPairFinder() {
  const select = document.getElementById("pairColumn");
  if (select) {
    select.innerHTML = "";
    const columns = TABLE_FIELDS.map(field => field.key).filter(key => key !== "Fuente");
    columns.forEach(key => {
      const option = document.createElement("option");
      option.value = key;
      const labelKey = getFieldI18nKey(key);
      if (labelKey) option.dataset.i18n = labelKey;
      option.textContent = labelKey ? t(labelKey) : key;
      select.appendChild(option);
    });
    if (columns.includes("Editado")) {
      select.value = "Editado";
    }
  }

  const btn = document.getElementById("pairFindBtn");
  if (btn) {
    btn.addEventListener("click", () => runPairFinder());
  }

  const clearBtn = document.getElementById("pairClearBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      pairRequestVersion++;
      cancelStaticPairJob();
      pairRequestSignature = null;
      lastPairResults = null;
      lastPairMeta = null;
      const resultsEl = document.getElementById("pairResults");
      if (resultsEl) resultsEl.innerHTML = "";
    });
  }
  document.querySelectorAll("#pairsPanel input, #pairColumn").forEach(control => {
    control.addEventListener("input", () => { invalidatePairFinderIfChanged(); syncPairFinderAvailability(); });
    control.addEventListener("change", () => { invalidatePairFinderIfChanged(); syncPairFinderAvailability(); });
  });
  syncPairFinderAvailability();
}

function refreshPairFinderUI() {
  if (Array.isArray(lastPairResults)) {
    renderPairResults(lastPairResults, lastPairMeta);
  }
}


function formatPairForms(formMap) {
  const items = Array.from(formMap.entries()).sort((a, b) => b[1] - a[1]);
  return items
    .map(([form, count]) => (count > 1 ? `${form} (${count})` : form))
    .join(", ");
}

function sumPairCounts(formMap) {
  let total = 0;
  formMap.forEach(count => {
    total += count;
  });
  return total;
}

function getPairSuffixConfigFromInputs() {
  const firstInput = document.getElementById("pairSuffixFirst");
  const secondInput = document.getElementById("pairSuffixSecond");
  const thirdInput = document.getElementById("pairSuffixThird");
  const fourthInput = document.getElementById("pairSuffixFourth");
  const rawFirst = (firstInput?.value || "").trim() || t("pairs.suffixes.first");
  const rawSecond = (secondInput?.value || "").trim() || t("pairs.suffixes.second");
  const rawThird = (thirdInput?.value || "").trim();
  const rawFourth = (fourthInput?.value || "").trim();
  const normFirst = normalizeString(rawFirst);
  const normSecond = normalizeString(rawSecond);
  const normThird = normalizeString(rawThird);
  const normFourth = normalizeString(rawFourth);
  return {
    first: { raw: rawFirst, norm: normFirst },
    second: { raw: rawSecond, norm: normSecond },
    third: { raw: rawThird, norm: normThird },
    fourth: { raw: rawFourth, norm: normFourth },
    labelFirst: rawFirst ? `-${rawFirst}` : t("pairs.header.i"),
    labelSecond: rawSecond ? `-${rawSecond}` : t("pairs.header.a"),
    labelThird: rawThird ? `-${rawThird}` : "",
    labelFourth: rawFourth ? `-${rawFourth}` : ""
  };
}

function syncPairFinderAvailability() {
  const button = document.getElementById("pairFindBtn");
  const hint = document.getElementById("pairSuffixHint");
  if (!button || !hint) return;
  const config = getPairSuffixConfigFromInputs();
  const suffixes = [config.first.norm, config.second.norm, config.third.norm, config.fourth.norm].filter(Boolean);
  const duplicate = new Set(suffixes).size !== suffixes.length;
  button.disabled = duplicate;
  hint.hidden = !duplicate;
  hint.textContent = duplicate ? (currentLang === "en" ? "Use a different suffix in each box." : "Usa un sufijo distinto en cada casilla.") : "";
}

function pairFormEntriesToMap(entries) {
  const map = new Map();
  if (!Array.isArray(entries)) return map;
  entries.forEach(entry => {
    if (!Array.isArray(entry) || !entry.length) return;
    const form = String(entry[0] ?? "");
    if (!form) return;
    const count = Number(entry[1]) || 0;
    map.set(form, count);
  });
  return map;
}

function normalizePairResultFromApi(pair) {
  return {
    stem: String(pair?.stem || ""),
    first: pairFormEntriesToMap(pair?.first),
    second: pairFormEntriesToMap(pair?.second),
    third: pairFormEntriesToMap(pair?.third),
    fourth: pairFormEntriesToMap(pair?.fourth),
  };
}

function getPairMetaFromSuffixConfig(suffixConfig, rows = 0) {
  return {
    rows,
    labelFirst: suffixConfig.labelFirst,
    labelSecond: suffixConfig.labelSecond,
    labelThird: suffixConfig.labelThird,
    labelFourth: suffixConfig.labelFourth
  };
}

async function runPairFinder() {
  const resultsEl = document.getElementById("pairResults");
  const select = document.getElementById("pairColumn");
  if (!resultsEl || !select) return;

  const useFilters = document.getElementById("pairUseFilters")?.checked ?? true;
  const wordOnly = document.getElementById("pairWordOnly")?.checked ?? true;
  const suffixConfig = getPairSuffixConfigFromInputs();
  const column = select.value;
  const requestVersion = ++pairRequestVersion;
  cancelStaticPairJob();
  lastPairResults = null;
  lastPairMeta = null;
  const requestSignature = getPairFinderRequestSignature();
  pairRequestSignature = requestSignature;
  const isCurrentRequest = () => requestVersion === pairRequestVersion &&
    requestSignature === getPairFinderRequestSignature();

  if (useFilters && selectedFuentes.size === 0) {
    renderPairResults([], getPairMetaFromSuffixConfig(suffixConfig, 0));
    return;
  }

  if (shouldUsePairFinderApi(useFilters)) {
    resultsEl.textContent = t("table.status.lazyLoading");
    try {
      const result = await queryPairFinderApi(getPairFinderApiPayload({
        useFilters,
        wordOnly,
        suffixConfig,
        column,
      }));
      if (!isCurrentRequest()) return;
      const pairs = Array.isArray(result.pairs) ? result.pairs.map(normalizePairResultFromApi) : [];
      renderPairResults(pairs, getPairMetaFromSuffixConfig(suffixConfig, Number(result.rows) || 0));
    } catch (err) {
      if (!isCurrentRequest()) return;
      console.warn("Pair finder API failed.", err);
      resultsEl.textContent = t("table.status.error");
    }
    return;
  }

  resultsEl.textContent = t("pairs.loadingIndexes", { done: 0, total: 1 });
  try {
    const result = await queryStaticPairs({
      assetVersion: getDataAssetVersion(),
      useFilters,
      activeFilters: useFilters ? activeFilters : [],
      selectedSources: useFilters ? [...selectedFuentes] : [],
      searchLayerMode,
      oldSpanishMode,
      accentSensitiveMode,
      column,
      wordOnly,
      suffixConfig,
    }, progress => {
      if (!isCurrentRequest()) return;
      const key = progress.phase === "scan" ? "pairs.scanning" : "pairs.loadingIndexes";
      resultsEl.textContent = t(key, { done: progress.done, total: progress.total });
    });
    if (!isCurrentRequest()) return;
    const pairs = result.pairs.map(normalizePairResultFromApi);
    renderPairResults(pairs, { ...getPairMetaFromSuffixConfig(suffixConfig, result.rows), cache: result.cache });
  } catch (error) {
    if (!isCurrentRequest()) return;
    console.warn("Static Pair search failed.", error);
    resultsEl.textContent = t("pairs.error");
  }
}

function renderPairResults(pairs, meta) {
  const resultsEl = document.getElementById("pairResults");
  if (!resultsEl) return;
  lastPairResults = pairs;
  lastPairMeta = meta;
  resultsEl.innerHTML = "";

  const summary = document.createElement("div");
  summary.className = "pair-summary";
  const rowCount = meta && typeof meta.rows === "number" ? meta.rows : 0;
  summary.textContent = t("pairs.summary", { pairs: pairs.length, rows: rowCount });
  resultsEl.appendChild(summary);

  if (!pairs.length) {
    const empty = document.createElement("div");
    empty.className = "pair-empty";
    empty.textContent = t("pairs.noResults");
    resultsEl.appendChild(empty);
    return;
  }

  const table = document.createElement("table");
  table.className = "pair-table";
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const labelFirst = meta?.labelFirst || t("pairs.header.a");
  const labelSecond = meta?.labelSecond || t("pairs.header.i");
  const includeThird = Boolean(meta?.labelThird);
  const includeFourth = Boolean(meta?.labelFourth);
  const headCells = [t("pairs.header.stem"), labelFirst, labelSecond];
  if (includeThird) {
    headCells.push(meta.labelThird);
  }
  if (includeFourth) {
    headCells.push(meta.labelFourth);
  }
  headCells.push(t("pairs.header.total"));
  headCells.forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  pairs.forEach(pair => {
    const tr = document.createElement("tr");
    const firstForms = formatPairForms(pair.first);
    const secondForms = formatPairForms(pair.second);
    const thirdForms = includeThird ? formatPairForms(pair.third || new Map()) : "";
    const fourthForms = includeFourth ? formatPairForms(pair.fourth || new Map()) : "";
    const total = [
      sumPairCounts(pair.first),
      sumPairCounts(pair.second),
      includeThird ? sumPairCounts(pair.third || new Map()) : 0,
      includeFourth ? sumPairCounts(pair.fourth || new Map()) : 0
    ].reduce((sum, count) => sum + count, 0);
    const cells = [pair.stem, firstForms, secondForms];
    if (includeThird) {
      cells.push(thirdForms);
    }
    if (includeFourth) {
      cells.push(fourthForms);
    }
    cells.push(String(total));
    cells.forEach(text => {
      const td = document.createElement("td");
      td.textContent = text;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  resultsEl.appendChild(table);
}

// ── Flashcard study mode ──────────────────────────────────────────
let studyEntityDecoder = null;

function decodeStudyEntities(value) {
  if (!studyEntityDecoder) studyEntityDecoder = document.createElement("textarea");
  studyEntityDecoder.innerHTML = String(value ?? "");
  return studyEntityDecoder.value;
}

const STUDY_THEME_PRESETS = [
  ["aging", "Aging (People, Things)", ["anciano", "anciana", "viejo", "vieja", "vejez", "edad", "antepasado", "abuelo", "abuela", "nacer", "nacimiento", "parir", "mayor", "menor", "primogénito", "antiguo", "huehue"]],
  ["agriculture", "Agriculture, Gardens, Stockraising", ["agricultura", "cultivar", "sembrar", "sementera", "milpa", "huerta", "jardín", "cosecha", "arar", "labrar", "planta", "maíz", "frijol", "chile", "algodón", "ganado", "pastor", "oveja", "vaca", "caballo"]],
  ["alcohol", "Alcohol, Hallucinogens", ["alcohol", "vino", "pulque", "octli", "bebida", "borracho", "embriagar", "ebrio", "hongo", "seta", "alucinar", "visión", "sueño"]],
  ["anatomy", "Anatomy", ["cuerpo", "cabeza", "rostro", "cara", "ojo", "oreja", "nariz", "boca", "diente", "lengua", "mano", "pie", "brazo", "pierna", "corazón", "sangre", "hueso", "carne", "piel", "vientre"]],
  ["animals", "Animals, Bugs, Insects, Reptiles, Fish, etc.", ["animal", "ave", "pájaro", "perro", "venado", "conejo", "serpiente", "pez", "pescado", "insecto", "gusano", "mosca", "hormiga", "mariposa", "jaguar", "coyote", "tortuga", "rana", "sapo", "lagarto"]],
  ["appearance", "Appearance", ["apariencia", "parecer", "rostro", "cara", "hermoso", "hermosa", "feo", "fea", "alto", "bajo", "gordo", "flaco", "cabello", "barba", "calvo", "color"]],
  ["architecture", "Architecture, Construction, Buildings", ["casa", "edificio", "templo", "iglesia", "palacio", "pared", "muro", "techo", "puerta", "escalera", "construir", "obra", "cimiento", "piedra", "adobe", "cal"]],
  ["art_crafts", "Art, Crafts", ["arte", "oficio", "pintar", "pintura", "dibujar", "labrar", "tejer", "bordar", "pluma", "artesano", "escultura", "cantar", "música", "cerámica"]],
  ["behavior", "Behavior, Personality", ["conducta", "comportamiento", "costumbre", "bueno", "malo", "soberbio", "humilde", "perezoso", "diligente", "valiente", "cobarde", "loco", "prudente", "sabio", "necio", "enojado"]],
  ["beverages", "Beverages", ["bebida", "beber", "agua", "atole", "chocolate", "cacao", "pulque", "vino", "caldo", "jarro", "jarra", "vaso"]],
  ["directions_cosmos", "Cardinal Directions, Cosmos", ["norte", "sur", "oriente", "poniente", "este", "oeste", "arriba", "abajo", "centro", "cielo", "mundo", "universo", "tlalticpac", "mictlan"]],
  ["celestial", "Celestial Phenomena", ["sol", "luna", "estrella", "cometa", "eclipse", "cielo", "rayo", "relámpago", "trueno", "amanecer", "anochecer"]],
  ["ceramics", "Ceramics, Pottery", ["barro", "cerámica", "olla", "cántaro", "jarro", "jarra", "plato", "vasija", "cajete", "comal", "alfarero", "alfarería"]],
  ["children", "Children, Childhood, Adolescence", ["niño", "niña", "muchacho", "muchacha", "bebé", "hijo", "hija", "infante", "criar", "nacer", "juventud", "adolescente"]],
  ["chocolate", "Chocolate, Cocoa, Cacao", ["chocolate", "cacao", "cocoa", "cacahuate", "bebida de cacao", "almendra", "mercado", "moneda"]],
  ["cleanliness", "Cleanliness, Orderliness (or lack of)", ["limpiar", "limpio", "sucio", "lavar", "bañar", "barrer", "escoba", "orden", "desorden", "basura", "lodo", "polvo", "excremento"]],
  ["colors", "Colors", ["color", "blanco", "negro", "rojo", "amarillo", "verde", "azul", "pardo", "moreno", "claro", "oscuro", "teñir", "pintado"]],
  ["corn", "Corn, Maize", ["maíz", "mazorca", "elote", "milpa", "tamal", "tortilla", "nixtamal", "atole", "grano", "cintli", "centli"]],
  ["crime", "Crime, Punishment", ["delito", "crimen", "culpa", "castigo", "pena", "azotar", "matar", "hurtar", "robar", "ladrón", "adulterio", "cárcel", "justicia"]],
  ["death", "Death", ["muerte", "morir", "muerto", "difunto", "cadáver", "enterrar", "sepultura", "mictlan", "matar", "llorar", "duelo"]],
  ["dreams", "Dreams, Visions", ["sueño", "soñar", "visión", "visiones", "aparecer", "fantasma", "augurio", "adivinar", "presagio"]],
  ["education", "Education", ["enseñar", "aprender", "maestro", "discípulo", "escuela", "educar", "doctrina", "instruir", "leer", "escribir", "saber"]],
  ["emotions", "Emotions", ["alegría", "tristeza", "enojo", "ira", "miedo", "temor", "amor", "odio", "vergüenza", "ansia", "dolor", "contento", "llorar", "reír"]],
  ["family", "Family, Kinship, Descent", ["familia", "padre", "madre", "hijo", "hija", "hermano", "hermana", "abuelo", "abuela", "pariente", "linaje", "descendencia", "esposo", "esposa", "yerno", "suegro"]],
  ["feathers", "Feathers", ["pluma", "plumaje", "ave", "quetzal", "penacho", "abanico", "adornar", "tocado"]],
  ["fire_tobacco_incense", "Fire, Tobacco, Incense", ["fuego", "lumbre", "quemar", "humo", "tabaco", "incienso", "copal", "pipa", "brasero", "ceniza"]],
  ["flowers", "Flowers", ["flor", "flores", "xochitl", "xóchitl", "florecer", "rosa", "jardín", "guirnalda"]],
  ["food", "Food, Eating, Cooking", ["comida", "comer", "cocinar", "guisar", "hambre", "tamal", "tortilla", "maíz", "frijol", "chile", "carne", "pescado", "cena", "almuerzo", "olla"]],
  ["friendship", "Friendship, Affection", ["amigo", "amiga", "amistad", "querer", "amar", "amor", "afecto", "compañero", "besar", "abrazo"]],
  ["furniture", "Furniture, Household Goods", ["mueble", "cama", "silla", "mesa", "banco", "petate", "caja", "canasta", "olla", "plato", "jarra", "casa"]],
  ["gifts_offerings", "Gifts, Offerings, Sacrificial Rites", ["don", "regalo", "ofrenda", "ofrecer", "sacrificio", "sacrificar", "tributo", "copal", "sangre", "altar"]],
  ["health", "Health, Sickness, Wellness, Medicine", ["salud", "enfermedad", "enfermo", "curar", "medicina", "remedio", "dolor", "calentura", "herida", "sangre", "médico", "sanar"]],
  ["history", "History, Tradition", ["historia", "tradición", "antiguo", "memoria", "relación", "crónica", "costumbre", "antepasado"]],
  ["humor", "Humor", ["broma", "burla", "burlar", "reír", "risa", "chiste", "jugar", "teasing", "adivinanza", "gracia"]],
  ["hunting_fishing", "Hunting or Fishing", ["cazar", "caza", "pescador", "pescar", "red", "anzuelo", "venado", "conejo", "pez", "pescado", "flecha"]],
  ["imperialism_indigenous", "Imperialism (Indigenous)", ["imperio", "conquista", "tributo", "mercader", "guerra", "señor", "señorío", "vasallo", "mexica", "tenochca", "provincia"]],
  ["imperialism_spanish", "Imperialism (Spanish)", ["español", "castellano", "rey", "virrey", "obispo", "alcalde", "encomienda", "conquista", "cristiano", "iglesia"]],
  ["jewelry", "Jewelry, Adornment, Accouterments", ["joya", "adorno", "collar", "cuenta", "orejera", "nariguera", "anillo", "pluma", "penacho", "turquesa", "jade", "oro", "plata"]],
  ["labor", "Labor, Work, Labor Concerns", ["trabajo", "trabajar", "labor", "servir", "servicio", "cargar", "jornal", "oficio", "obrero", "esclavo", "macehual"]],
  ["land_tenure", "Land Tenure", ["tierra", "heredad", "posesión", "dueño", "propiedad", "lindero", "mojón", "campo", "solar", "sembradura"]],
  ["landscape", "Landscape Features", ["monte", "cerro", "valle", "río", "lago", "laguna", "barranca", "cueva", "piedra", "camino", "tierra", "llano", "bosque"]],
  ["leather", "Leather", ["cuero", "piel", "badana", "zapato", "sandalia", "correa", "silla", "tambor"]],
  ["legal", "Legal Matters, Documents", ["ley", "legal", "justicia", "juez", "pleito", "testigo", "escritura", "documento", "carta", "firmar", "notario", "castigo"]],
  ["marine", "Marine, Maritime, Lacustrine", ["agua", "mar", "lago", "laguna", "río", "canoa", "barca", "pescado", "pez", "concha", "caracol", "sal", "atl"]],
  ["markets", "Markets, Commerce, Economy", ["mercado", "tianguis", "comprar", "vender", "precio", "mercader", "comercio", "dinero", "pagar", "deuda", "producto"]],
  ["measurements", "Measurements, Quantities", ["medida", "medir", "cantidad", "peso", "pesar", "grande", "pequeño", "largo", "ancho", "mucho", "poco", "número"]],
  ["metals", "Metals, Mining", ["metal", "oro", "plata", "cobre", "hierro", "minar", "mina", "campana", "cuchillo", "hacha", "clavo"]],
  ["metaphors", "Metaphors, Proverbs, Riddles", ["metáfora", "proverbio", "refrán", "adivinanza", "riddle", "huehuetlatolli", "dicho", "comparación"]],
  ["money", "Money, Coins, Wealth", ["dinero", "moneda", "real", "peso", "riqueza", "rico", "pobre", "pagar", "deuda", "precio", "cacao", "tributo"]],
  ["music", "Music, Song, Dance", ["música", "cantar", "canto", "canción", "baile", "danza", "bailar", "tambor", "flauta", "poesía"]],
  ["nahuales", "Nahuales, Sorcery, Divining", ["nahual", "hechizo", "hechicero", "brujo", "brujería", "adivinar", "sortilegio", "augurio", "encantar", "sueño"]],
  ["names_people", "Names (for people, deities)", ["nombre", "llamar", "dios", "diosa", "teotl", "persona", "apellido", "sobrenombre", "santo"]],
  ["names_places", "Names (places)", ["lugar", "pueblo", "ciudad", "topónimo", "nombre de lugar", "altepetl", "cerro", "río", "tierra"]],
  ["numbers_math", "Numbers, Math", ["número", "contar", "cuenta", "uno", "dos", "tres", "cuatro", "cinco", "veinte", "sumar", "partir", "mitad"]],
  ["occupations", "Occupations, Responsibilities", ["oficio", "ocupación", "cargo", "responsable", "maestro", "mercader", "sacerdote", "juez", "gobernador", "pescador", "cazador"]],
  ["origins", "Origins (human, ethnic, towns)", ["origen", "nacer", "fundar", "fundación", "linaje", "descendencia", "pueblo", "gente", "raza", "nación"]],
  ["orthography_r_l", "Orthography of note (use of \"r\" for l)", ["ortografía", "letra r", "letra l", "escribir", "grafía", "r por l"]],
  ["paper", "Paper", ["papel", "amatl", "libro", "carta", "escritura", "pintura", "documento", "hoja"]],
  ["philosophy", "Philosophy", ["filosofía", "pensar", "pensamiento", "saber", "sabiduría", "verdad", "razón", "alma", "vida", "mundo"]],
  ["plants", "Plants, Trees, Flora", ["planta", "árbol", "hierba", "flor", "raíz", "hoja", "fruto", "semilla", "bosque", "madera", "milpa"]],
  ["politics", "Politics, Power, Governance", ["poder", "gobierno", "gobernar", "señor", "rey", "principal", "mandar", "mando", "cargo", "palacio", "consejo"]],
  ["protest", "Protest, Resistance", ["resistir", "resistencia", "protesta", "rebelar", "rebelión", "contradecir", "oponer", "pelear", "negar"]],
  ["race_identity", "Race, Ethnicity, Identity", ["gente", "nación", "raza", "linaje", "español", "indio", "mestizo", "mexicano", "chichimeca", "otomí", "tlaxcalteca"]],
  ["religion_christian", "Religion (Christian)", ["cristiano", "dios", "iglesia", "misa", "santo", "santa", "cruz", "pecado", "confesar", "bautismo", "obispo", "sacerdote"]],
  ["religion_indigenous_christianity", "Religion (Indigenous Christianty)", ["cristiano", "indígena", "dios", "teotl", "santo", "ofrenda", "fiesta", "iglesia", "costumbre"]],
  ["religion_indigenous", "Religion (Indigenous)", ["dios", "diosa", "teotl", "ídolo", "templo", "ofrenda", "sacrificio", "copal", "fiesta", "ritual", "tonalli", "nahual"]],
  ["rubber", "Rubber", ["hule", "ule", "caucho", "pelota", "juego de pelota"]],
  ["sensory", "Sensory Perception (sound, smell, etc.)", ["ver", "mirar", "oír", "escuchar", "sonido", "olor", "oler", "sabor", "gustar", "tocar", "sentir"]],
  ["sexuality", "Sexuality, Fertility", ["sexo", "sexual", "mujer", "hombre", "parir", "embarazo", "preñada", "fertilidad", "fornicar", "adulterio"]],
  ["shells", "Shells", ["concha", "caracol", "tortuga", "armadillo", "cáscara", "caparazón", "mar", "laguna"]],
  ["skins_hides", "Skins (human or animal), Hides", ["piel", "cuero", "pellejo", "cáscara", "desollar", "húmedo", "seca"]],
  ["slavery", "Slavery", ["esclavo", "esclava", "cautivo", "servir", "servicio", "vender persona", "comprar persona"]],
  ["snakes", "Snakes, Serpents", ["serpiente", "culebra", "víbora", "coatl", "cóatl", "reptil", "veneno"]],
  ["social_hierarchy", "Social Hierarchy, Commoners, Elites", ["noble", "señor", "principal", "macehual", "plebeyo", "común", "elite", "vasallo", "criado"]],
  ["sociopolitical_units", "Socio-Political Units, Cities, Towns, Neighborhoods", ["altepetl", "pueblo", "ciudad", "barrio", "calpulli", "tlaxilacalli", "chinamitl", "cabecera", "provincia"]],
  ["speech", "Speech, Speaking, Oral Tradition", ["hablar", "decir", "palabra", "lengua", "conversar", "saludar", "preguntar", "responder", "oración", "cuento"]],
  ["sports_games", "Sports, Games, Leisure", ["juego", "jugar", "pelota", "correr", "baile", "danza", "divertir", "trompo", "bolos", "toros"]],
  ["stones", "Stones, Masonry", ["piedra", "mampostería", "cantera", "moler", "metate", "cal", "muro", "edificio", "jade", "turquesa"]],
  ["technology_tools", "Technology, Tools", ["herramienta", "instrumento", "hacha", "cuchillo", "aguja", "martillo", "puente", "tubo", "canal", "casco", "corona"]],
  ["textiles", "Textiles, Clothing", ["tela", "ropa", "vestido", "manta", "camisa", "huipil", "tejer", "hilar", "algodón", "manto", "capa", "sandalia"]],
  ["theater", "Theater, Drama", ["teatro", "drama", "representar", "máscara", "danza", "canto", "fiesta", "farsa", "juego"]],
  ["time_calendar", "Time, Calendar, Frequency", ["tiempo", "día", "noche", "año", "mes", "calendario", "fiesta", "ayer", "hoy", "mañana", "siempre", "frecuente"]],
  ["transportation", "Transportation, Travel", ["camino", "viajar", "viaje", "andar", "cargar", "llevar", "canoa", "barca", "carro", "caballo", "mula", "puente"]],
  ["tributes", "Tributes, Taxation, Service", ["tributo", "pagar", "servicio", "tax", "impuesto", "carga", "entregar", "deber", "macehual"]],
  ["turquoise_jade", "Turquoise, Greenstone/Jade", ["turquesa", "jade", "chalchihuitl", "piedra verde", "joya", "precioso", "verde"]],
  ["war", "War, Conflict", ["guerra", "batalla", "pelea", "enemigo", "matar", "conquistar", "soldado", "cautivo", "escudo", "arma", "flecha"]],
  ["water", "Water", ["agua", "atl", "río", "lago", "laguna", "mar", "lluvia", "beber", "bañar", "mojar", "fuente"]],
  ["weapons", "Weapons, Shields, Heraldry", ["arma", "escudo", "flecha", "arco", "lanza", "macana", "cuchillo", "guerra", "estandarte", "divisa"]],
  ["weather", "Weather, Climate", ["lluvia", "llover", "viento", "nube", "trueno", "relámpago", "rayo", "calor", "frío", "helada", "sequía"]],
  ["gender", "Women, Men, Gender", ["mujer", "hombre", "varón", "hembra", "masculino", "femenino", "esposa", "marido", "madre", "padre"]],
  ["wood", "Wood, wooden material", ["madera", "árbol", "palo", "leña", "viga", "tabla", "bosque", "carpintero"]],
  ["writing", "Writing, Literacy", ["escribir", "escritura", "leer", "letra", "libro", "papel", "carta", "documento", "pintar", "registrar", "firma"]]
].map(([id, label, terms]) => ({ id, label, terms }));

const STUDY_THEME_LABELS_ES = {
  aging: "Envejecimiento (personas, cosas)",
  agriculture: "Agricultura, jardines, ganadería",
  alcohol: "Alcohol, alucinógenos",
  anatomy: "Anatomía",
  animals: "Animales, bichos, insectos, reptiles, peces, etc.",
  appearance: "Apariencia",
  architecture: "Arquitectura, construcción, edificios",
  art_crafts: "Arte, oficios",
  behavior: "Conducta, personalidad",
  beverages: "Bebidas",
  directions_cosmos: "Rumbos, cosmos",
  celestial: "Fenómenos celestes",
  ceramics: "Cerámica, alfarería",
  children: "Niños, infancia, adolescencia",
  chocolate: "Chocolate, cacao",
  cleanliness: "Limpieza, orden (o falta de ellos)",
  colors: "Colores",
  corn: "Maíz",
  crime: "Crimen, castigo",
  death: "Muerte",
  dreams: "Sueños, visiones",
  education: "Educación",
  emotions: "Emociones",
  family: "Familia, parentesco, descendencia",
  feathers: "Plumas",
  fire_tobacco_incense: "Fuego, tabaco, incienso",
  flowers: "Flores",
  food: "Comida, comer, cocinar",
  friendship: "Amistad, afecto",
  furniture: "Muebles, bienes domésticos",
  gifts_offerings: "Dones, ofrendas, ritos sacrificiales",
  health: "Salud, enfermedad, medicina",
  history: "Historia, tradición",
  humor: "Humor",
  hunting_fishing: "Caza o pesca",
  imperialism_indigenous: "Imperialismo indígena",
  imperialism_spanish: "Imperialismo español",
  jewelry: "Joyería, adorno, atavíos",
  labor: "Trabajo, preocupaciones laborales",
  land_tenure: "Tenencia de la tierra",
  landscape: "Rasgos del paisaje",
  leather: "Cuero",
  legal: "Asuntos legales, documentos",
  marine: "Marino, marítimo, lacustre",
  markets: "Mercados, comercio, economía",
  measurements: "Medidas, cantidades",
  metals: "Metales, minería",
  metaphors: "Metáforas, proverbios, adivinanzas",
  money: "Dinero, monedas, riqueza",
  music: "Música, canto, danza",
  nahuales: "Nahuales, hechicería, adivinación",
  names_people: "Nombres (personas, deidades)",
  names_places: "Nombres (lugares)",
  numbers_math: "Números, matemáticas",
  occupations: "Ocupaciones, responsabilidades",
  origins: "Orígenes (humanos, étnicos, pueblos)",
  orthography_r_l: "Ortografía notable (uso de \"r\" por l)",
  paper: "Papel",
  philosophy: "Filosofía",
  plants: "Plantas, árboles, flora",
  politics: "Política, poder, gobierno",
  protest: "Protesta, resistencia",
  race_identity: "Raza, etnicidad, identidad",
  religion_christian: "Religión (cristiana)",
  religion_indigenous_christianity: "Religión (cristianismo indígena)",
  religion_indigenous: "Religión (indígena)",
  rubber: "Hule",
  sensory: "Percepción sensorial (sonido, olor, etc.)",
  sexuality: "Sexualidad, fertilidad",
  shells: "Conchas",
  skins_hides: "Pieles, cueros",
  slavery: "Esclavitud",
  snakes: "Serpientes",
  social_hierarchy: "Jerarquía social, comunes, élites",
  sociopolitical_units: "Unidades sociopolíticas, ciudades, pueblos, barrios",
  speech: "Habla, hablar, tradición oral",
  sports_games: "Deportes, juegos, ocio",
  stones: "Piedras, mampostería",
  technology_tools: "Tecnología, herramientas",
  textiles: "Textiles, ropa",
  theater: "Teatro, drama",
  time_calendar: "Tiempo, calendario, frecuencia",
  transportation: "Transporte, viajes",
  tributes: "Tributos, impuestos, servicio",
  turquoise_jade: "Turquesa, piedra verde/jade",
  war: "Guerra, conflicto",
  water: "Agua",
  weapons: "Armas, escudos, heráldica",
  weather: "Tiempo atmosférico, clima",
  gender: "Mujeres, hombres, género",
  wood: "Madera",
  writing: "Escritura, alfabetización"
};
function getStudyLimit() {
  const rawValue = String(document.getElementById("studyLimit")?.value || "100").trim();
  const value = parseInt(rawValue.replace(/[^\d]/g, ""), 10);
  return Number.isFinite(value) && value > 0 ? value : 100;
}

function setStudyLimitMenuOpen(open) {
  const combo = document.getElementById("studyLimitCombo");
  const menu = document.getElementById("studyLimitMenu");
  const toggle = document.getElementById("studyLimitToggle");
  if (!combo || !menu || !toggle) return;
  menu.hidden = !open;
  combo.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
}

function setupStudyLimitCombo() {
  const combo = document.getElementById("studyLimitCombo");
  const input = document.getElementById("studyLimit");
  const toggle = document.getElementById("studyLimitToggle");
  const menu = document.getElementById("studyLimitMenu");
  if (!combo || !input || !toggle || !menu) return;

  const openMenu = () => setStudyLimitMenuOpen(true);
  const closeMenu = () => setStudyLimitMenuOpen(false);

  input.addEventListener("focus", openMenu);
  input.addEventListener("click", openMenu);
  input.addEventListener("input", openMenu);
  input.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu();
      const firstOption = menu.querySelector("[data-study-limit-value]");
      if (firstOption) firstOption.focus();
    } else if (event.key === "Escape" || event.key === "Tab") {
      closeMenu();
    }
  });

  toggle.addEventListener("click", event => {
    event.preventDefault();
    input.focus();
    openMenu();
  });

  menu.addEventListener("click", event => {
    const option = event.target.closest("[data-study-limit-value]");
    if (!option) return;
    input.value = option.dataset.studyLimitValue;
    input.focus();
    closeMenu();
  });

  menu.addEventListener("keydown", event => {
    const options = [...menu.querySelectorAll("[data-study-limit-value]")];
    const index = options.indexOf(document.activeElement);
    if (event.key === "Escape") {
      input.focus();
      closeMenu();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      options[(index + 1) % options.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      options[(index - 1 + options.length) % options.length]?.focus();
    }
  });

  document.addEventListener("click", event => {
    if (!combo.contains(event.target)) closeMenu();
  });
}

function getStudyDirection() {
  const value = document.getElementById("studyDirection")?.value;
  return value === "spanishToNahuatl" ? value : "nahuatlToSpanish";
}

function getStudyThemeId() {
  return document.getElementById("studyTheme")?.value || "";
}

function getStudyMaxPrio() {
  const custom = document.getElementById("studyMaxPrioCustom")?.value || "";
  return normalizeMaxPrio(custom || document.getElementById("studyMaxPrio")?.value || "");
}

function setStudyFilterCount(cards) {
  const el = document.getElementById("studyFilterCount");
  if (el) el.textContent = Number.isFinite(Number(cards)) ? `${Number(cards)} tarjetas` : "— tarjetas";
}

function getStudyThemePreset() {
  const id = getStudyThemeId();
  return id ? STUDY_THEME_PRESETS.find(theme => theme.id === id) || null : null;
}

function getStudyMode() {
  return studyMode === "exam" ? "exam" : "study";
}

function getStudyViewMode() {
  return studyViewMode === "both" ? "both" : "flip";
}

function resetStudyAnswerState() {
  studyAnswerVisible = false;
}

function setStudyMode(nextMode) {
  studyMode = nextMode === "exam" ? "exam" : "study";
  resetStudyAnswerState();
  syncStudyModeButtons();
  syncStudyViewButtons();
  renderStudyCard();
}

function setStudyViewMode(nextMode) {
  studyViewMode = nextMode === "both" ? "both" : "flip";
  resetStudyAnswerState();
  syncStudyViewButtons();
  renderStudyCard();
}

function syncStudyModeButtons() {
  document.querySelectorAll(".study-mode-btn[data-study-mode]").forEach(btn => {
    const active = btn.dataset.studyMode === getStudyMode();
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function syncStudyViewButtons() {
  const control = document.getElementById("studyViewControl");
  if (control) control.hidden = getStudyMode() !== "study";
  document.querySelectorAll(".study-mode-btn[data-study-view]").forEach(btn => {
    const active = btn.dataset.studyView === getStudyViewMode();
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function normalizeStudyRowsFromApi(rows) {
  return Array.isArray(rows) ? rows.map((row, idx) => prepareDataRow(row, idx)) : [];
}

function isStudyPanelActive() {
  return document.getElementById("studyPanel")?.classList.contains("active") ?? false;
}

const staticStudyJobs = { scope: null, deck: null };
let lastStaticStudyMeta = null;
let staticStudyScopeCache = null;

function getStaticStudyScopeSignature() {
  const { limit, sampleLimit, maxRows, rowsPerGroup, ...scope } = JSON.parse(getStudyRequestSignature());
  return JSON.stringify(scope);
}

function cancelStaticStudyJob(kind) {
  staticStudyJobs[kind]?.cancel();
}

function getStaticStudyPayload(scopeOnly) {
  const useCurrent = document.getElementById("studyUseFilters")?.checked ?? false;
  return {
    assetVersion: getDataAssetVersion(), useCurrent, scopeOnly,
    activeFilters: useCurrent ? activeFilters : [], selectedSources: [...selectedFuentes],
    searchLayerMode, oldSpanishMode, accentSensitiveMode, displayLayer: orthographyLayerMode,
    direction: getStudyDirection(), themeTerms: getStudyThemeApiTerms(), limit: getStudyLimit(),
    seed: 42, alpha: 0.5, smoothing: 5, maxPrio: getStudyMaxPrio(),
  };
}

function queryStaticStudy(kind, payload, onProgress) {
  cancelStaticStudyJob(kind);
  return new Promise((resolve, reject) => {
    if (typeof Worker === "undefined") {
      reject(new Error("Study preparation requires Web Workers."));
      return;
    }
    const worker = new Worker(versionedAssetUrl("study-worker.js"));
    let timer;
    let settled = false;
    const finish = (error, result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      if (staticStudyJobs[kind] === job) staticStudyJobs[kind] = null;
      if (error) reject(error); else resolve(result);
    };
    const job = { cancel: () => finish(new Error("Study preparation cancelled.")) };
    staticStudyJobs[kind] = job;
    timer = setTimeout(() => finish(new Error("Study preparation timed out.")), 180000);
    worker.onmessage = ({ data }) => {
      if (settled) return;
      if (data.type === "decodeEntities") {
        try {
          worker.postMessage({ type: "decodedEntities", entries: [...buildStudyEntityMap(data.texts)] });
        } catch (error) { finish(error); }
      } else if (data.type === "progress") onProgress(data.progress);
      else if (data.type === "result") finish(null, data.result);
      else finish(new Error(data.error || "Study worker failed."));
    };
    worker.onerror = event => finish(new Error(event.message || "Study worker failed."));
    try { worker.postMessage({ type: "study", payload }); } catch (error) { finish(error); }
  });
}

// Discover references exposed by subsequent clean calls using complete contexts.
// The worker still substitutes once per call, preserving nested entity semantics.
function buildStudyEntityMap(texts) {
  const entries = new Map();
  const seen = new Set();
  const pending = [...texts];
  for (let index = 0; index < pending.length; index++) {
    const text = stripHtmlTags(String(pending[index]));
    if (seen.has(text)) continue;
    seen.add(text);
    for (const token of text.match(STUDY_ENTITY_PATTERN) || []) {
      if (!entries.has(token)) entries.set(token, decodeStudyEntities(token));
    }
    const decoded = stripHtmlTags(decodeStudyEntities(text));
    if (decoded !== text && !seen.has(decoded)) pending.push(decoded);
  }
  return entries;
}

function getStudyRequestSignature() {
  const useCurrent = document.getElementById("studyUseFilters")?.checked ?? false;
  const { seed, ...payload } = getStudyApiPayload({ useCurrent, limit: getStudyLimit() });
  return JSON.stringify({ ...payload, useCurrent, displayLayer: orthographyLayerMode, fuentes: [...selectedFuentes].sort() });
}

function finishStudyBuildRequest(requestId, signature) {
  if (requestId !== studyDeckRequestCounter) return false;
  studyPendingBuildSignature = null;
  if (signature === getStudyRequestSignature()) return true;
  studyEmptyMessageKey = studyDeck.length ? "study.empty" : "study.noCards";
  renderStudyCard();
  return false;
}

async function updateStudyScope(options = {}) {
  const el = document.getElementById("studyScope");
  if (!el) return;
  const requestId = ++studyScopeRequestCounter;
  cancelStaticStudyJob("scope");
  if (options instanceof Event) options = {};
  if (!options.force && !isStudyPanelActive()) {
    studyScopeDirty = true;
    return;
  }
  const useCurrent = document.getElementById("studyUseFilters")?.checked ?? false;
  if (selectedFuentes.size === 0) {
    studyScopeDirty = false;
    setStudyFilterCount(0);
    el.textContent = t("study.scope", { rows: 0, cards: 0 });
    return;
  }
  if (shouldUseStudyApi(useCurrent)) {
    const signature = getStudyRequestSignature();
    studyScopeDirty = false;
    el.textContent = t("table.status.lazyLoading");
    try {
      const result = await queryStudyApi(getStudyApiPayload({
        useCurrent,
        limit: getStudyLimit(),
        scopeOnly: true,
      }));
      if (requestId !== studyScopeRequestCounter || signature !== getStudyRequestSignature()) return;
      el.textContent = t("study.scope", {
        rows: Number(result.rowCount) || 0,
        cards: Number(result.possibleCards) || 0
      });
      setStudyFilterCount(Number(result.possibleCards) || 0);
    } catch (err) {
      if (requestId !== studyScopeRequestCounter || signature !== getStudyRequestSignature()) return;
      console.warn("Study API scope failed.", err);
      el.textContent = t("table.status.error");
    }
    return;
  }

  const signature = getStudyRequestSignature();
  studyScopeDirty = false;
  const scopeSignature = getStaticStudyScopeSignature();
  if (staticStudyScopeCache?.signature === scopeSignature) {
    el.textContent = t("study.scope", { rows: staticStudyScopeCache.rows, cards: staticStudyScopeCache.cards });
    setStudyFilterCount(staticStudyScopeCache.cards);
    return;
  }
  if (studyPendingBuildSignature === signature) return;
  el.textContent = t("study.loading");
  try {
    const result = await queryStaticStudy("scope", getStaticStudyPayload(true), progress => {
      if (requestId === studyScopeRequestCounter && signature === getStudyRequestSignature()) {
        el.textContent = t(progress.phase === "scan" ? "study.scanning" : "study.preparing", progress);
      }
    });
    if (requestId !== studyScopeRequestCounter || signature !== getStudyRequestSignature()) return;
    lastStaticStudyMeta = result.cache;
    staticStudyScopeCache = { signature: scopeSignature, rows: result.rowCount, cards: result.possibleCards };
    el.textContent = t("study.scope", { rows: result.rowCount, cards: result.possibleCards });
    setStudyFilterCount(result.possibleCards);
  } catch (error) {
    if (requestId !== studyScopeRequestCounter || signature !== getStudyRequestSignature()) return;
    console.warn("Static Study scope failed.", error);
    el.textContent = t("study.loadError");
  }
}

function requestStudyScopeUpdate() {
  studyScopeRequestCounter++;
  cancelStaticStudyJob("scope");
  if (studyPendingBuildSignature && studyPendingBuildSignature !== getStudyRequestSignature()) {
    studyDeckRequestCounter++;
    cancelStaticStudyJob("deck");
    studyPendingBuildSignature = null;
    studyEmptyMessageKey = studyDeck.length ? "study.empty" : "study.noCards";
    renderStudyCard();
  }
  studyScopeDirty = true;
  if (isStudyPanelActive()) updateStudyScope({ force: true });
}

function resetStudyStats() {
  studyStats = { seen: 0, again: 0, hard: 0, good: 0, easy: 0 };
}

function getStudyAnswerCount() {
  return studyStats.again + studyStats.hard + studyStats.good + studyStats.easy;
}

function getStudySummaryText() {
  if (getStudyMode() === "study") {
    return t("study.summary.study", { seen: studyStats.seen });
  }
  const answers = getStudyAnswerCount();
  const known = studyStats.good + studyStats.easy;
  const review = studyStats.again + studyStats.hard;
  const percent = answers ? Math.round((known / answers) * 100) : 0;
  return [
    t("study.summary.primary", { cards: studyBaseDeck.length, answers }),
    t("study.summary.score", { known, percent, review }),
    t("study.summary.detail", {
      again: studyStats.again,
      hard: studyStats.hard,
      good: studyStats.good,
      easy: studyStats.easy
    })
  ].join("\n");
}

function getStudyProgressText() {
  if (getStudyMode() === "study") return t("study.progress.study", { seen: studyStats.seen });
  return t("study.progress", {
    seen: studyStats.seen,
    good: studyStats.good + studyStats.easy,
    again: studyStats.again + studyStats.hard
  });
}

function setStudyDeckFromCards(cards, limit) {
  cards = shuffleStudyCards(cards);
  studyBaseDeck = cards.slice(0, limit);
  studyDeck = studyBaseDeck.slice();
  studyIndex = 0;
  resetStudyAnswerState();
  studyEmptyMessageKey = studyDeck.length ? "study.empty" : "study.noCards";
  resetStudyStats();
  renderStudyCard();
}

async function buildStudyDeck() {
  const requestId = ++studyDeckRequestCounter;
  studyScopeRequestCounter++;
  cancelStaticStudyJob("scope");
  cancelStaticStudyJob("deck");
  studyPendingBuildSignature = null;
  const useCurrent = document.getElementById("studyUseFilters")?.checked ?? false;
  const limit = getStudyLimit();
  if (selectedFuentes.size === 0) {
    setStudyDeckFromCards([], limit);
    updateStudyScope({ force: true });
    return;
  }
  if (shouldUseStudyApi(useCurrent)) {
    const signature = getStudyRequestSignature();
    studyPendingBuildSignature = signature;
    studyEmptyMessageKey = "table.status.lazyLoading";
    studyBaseDeck = [];
    studyDeck = [];
    studyIndex = 0;
    resetStudyAnswerState();
    resetStudyStats();
    renderStudyCard();
    try {
      const result = await queryStudyApi(getStudyApiPayload({ useCurrent, limit }));
      if (!finishStudyBuildRequest(requestId, signature)) return;
      const rows = normalizeStudyRowsFromApi(result.rows);
      const cards = buildStudyCardsFromRows(rows, {
        limit: 0,
        direction: getStudyDirection()
      });
      setStudyDeckFromCards(cards, limit);
      const scopeEl = document.getElementById("studyScope");
      if (scopeEl) {
        scopeEl.textContent = t("study.scope", {
          rows: Number(result.rowCount) || rows.length,
          cards: Number(result.possibleCards) || cards.length
        });
      }
    } catch (err) {
      if (!finishStudyBuildRequest(requestId, signature)) return;
      console.warn("Study API deck failed.", err);
      studyEmptyMessageKey = "table.status.error";
      renderStudyCard();
    }
    return;
  }

  const signature = getStudyRequestSignature();
  studyPendingBuildSignature = signature;
  studyEmptyMessageKey = "study.loading";
  studyBaseDeck = [];
  studyDeck = [];
  studyIndex = 0;
  resetStudyAnswerState();
  resetStudyStats();
  renderStudyCard();
  const scopeEl = document.getElementById("studyScope");
  try {
    const result = await queryStaticStudy("deck", getStaticStudyPayload(false), progress => {
      if (requestId === studyDeckRequestCounter && signature === getStudyRequestSignature() && scopeEl) {
        scopeEl.textContent = t(progress.phase === "scan" ? "study.scanning" : "study.preparing", progress);
      }
    });
    if (!finishStudyBuildRequest(requestId, signature)) return;
    lastStaticStudyMeta = result.cache;
    staticStudyScopeCache = { signature: getStaticStudyScopeSignature(), rows: result.rowCount, cards: result.possibleCards };
    setStudyDeckFromCards(result.cards, limit);
    if (scopeEl) scopeEl.textContent = t("study.scope", { rows: result.rowCount, cards: result.possibleCards });
  } catch (error) {
    if (!finishStudyBuildRequest(requestId, signature)) return;
    console.warn("Static Study deck failed.", error);
    studyEmptyMessageKey = "study.loadError";
    if (scopeEl) scopeEl.textContent = t("study.loadError");
    renderStudyCard();
  }
}

function resetStudyDeck() {
  studyDeckRequestCounter++;
  cancelStaticStudyJob("deck");
  if (studyPendingBuildSignature) {
    studyPendingBuildSignature = null;
    studyEmptyMessageKey = "study.empty";
  }
  studyDeck = studyBaseDeck.slice();
  studyIndex = 0;
  resetStudyAnswerState();
  resetStudyStats();
  renderStudyCard();
  if (!getSearchApiEndpoint()) updateStudyScope({ force: true });
}

function getCurrentStudyCard() {
  if (!studyDeck.length) return null;
  if (studyIndex < 0 || studyIndex >= studyDeck.length) return null;
  return studyDeck[studyIndex];
}

function setStudyText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function getStudyFullscreenTarget() {
  return document.querySelector("#studyPanel .study-stage");
}

function isStudyFullscreenActive() {
  const target = getStudyFullscreenTarget();
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement;
  return studyFullscreenFallback || (target && fullscreenElement === target);
}

function syncStudyFullscreenState() {
  const target = getStudyFullscreenTarget();
  const active = isStudyFullscreenActive();
  document.body.classList.toggle("study-fullscreen-active", active);
  document.body.classList.toggle("study-fullscreen-fallback", studyFullscreenFallback);
  if (target) target.classList.toggle("study-stage--fullscreen", studyFullscreenFallback);
  syncStudyFullscreenButton();
}

function setStudyFullscreenFallback(active) {
  studyFullscreenFallback = Boolean(active);
  syncStudyFullscreenState();
}

function syncStudyFullscreenButton() {
  const fullscreenBtn = document.getElementById("studyFullscreenToggleBtn");
  const exitBtn = document.getElementById("studyFullscreenExitBtn");
  const active = isStudyFullscreenActive();
  if (fullscreenBtn) {
    setIconButtonState(fullscreenBtn, "study.fullscreen", "icon-fullscreen");
    fullscreenBtn.hidden = active;
    fullscreenBtn.setAttribute("aria-pressed", active ? "true" : "false");
  }
  if (exitBtn) exitBtn.hidden = !active;
}

async function enterStudyFullscreen() {
  const target = getStudyFullscreenTarget();
  if (!target) return;
  const requestFullscreen = target.requestFullscreen || target.webkitRequestFullscreen;
  if (requestFullscreen) {
    try {
      await requestFullscreen.call(target);
      studyFullscreenFallback = false;
      syncStudyFullscreenState();
      return;
    } catch (err) {
      // Local file contexts can reject fullscreen; use the same visual mode without the browser API.
    }
  }
  setStudyFullscreenFallback(true);
}

async function exitStudyFullscreen() {
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement;
  const exitFullscreen = document.exitFullscreen || document.webkitExitFullscreen;
  if (fullscreenElement && exitFullscreen) {
    try {
      await exitFullscreen.call(document);
    } catch (err) {
      // Keep the UI synchronized even if the browser rejects exitFullscreen.
    }
  }
  setStudyFullscreenFallback(false);
  syncStudyFullscreenButton();
}

function toggleStudyFullscreen() {
  if (isStudyFullscreenActive()) exitStudyFullscreen();
  else enterStudyFullscreen();
}

function handleStudyFullscreenKeydown(event) {
  if (event.key === "Escape" && isStudyFullscreenActive()) exitStudyFullscreen();
}

function renderStudyCard() {
  const current = getCurrentStudyCard();
  const isDone = studyDeck.length > 0 && studyIndex >= studyDeck.length;
  const isExamMode = getStudyMode() === "exam";
  const isStudyBothMode = !isExamMode && getStudyViewMode() === "both";
  const countEl = document.getElementById("studyCardCount");
  const fillEl = document.getElementById("studyProgressFill");
  const studyCardEl = document.querySelector("#studyPanel .study-card");
  const faceEl = document.querySelector(".study-face");
  const backWrap = document.getElementById("studyBackWrap");
  const buildBtn = document.getElementById("studyBuildBtn");
  const revealBtn = document.getElementById("studyRevealBtn");
  const prevBtn = document.getElementById("studyPrevBtn");
  const nextBtn = document.getElementById("studyNextBtn");
  const resetBtn = document.getElementById("studyResetBtn");
  const gradeBtns = document.querySelectorAll(".study-grade-btn");
  const showStudyCardType = current && !isDone && !isExamMode;
  const hasBuiltDeck = studyBaseDeck.length > 0;

  if (studyCardEl) {
    studyCardEl.classList.toggle("study-card--active", hasBuiltDeck);
    studyCardEl.classList.toggle("study-card--empty", !hasBuiltDeck);
  }

  if (faceEl) {
    faceEl.classList.toggle("study-face--one-sided", showStudyCardType && isStudyBothMode);
    faceEl.classList.toggle("study-face--two-sided", showStudyCardType && !isStudyBothMode);
    faceEl.classList.toggle("study-face--back", showStudyCardType && !isStudyBothMode && studyAnswerVisible);
    faceEl.classList.toggle("study-face--exam", current && !isDone && isExamMode);
    faceEl.classList.toggle("study-face--pressable", showStudyCardType);
    if (showStudyCardType) {
      const faceActionKey = isStudyBothMode ? "study.face.zones.next" : "study.face.zones.flip";
      faceEl.setAttribute("role", "button");
      faceEl.setAttribute("tabindex", "0");
      faceEl.setAttribute("aria-label", t(faceActionKey));
      faceEl.setAttribute("title", t(faceActionKey));
    } else {
      faceEl.removeAttribute("role");
      faceEl.removeAttribute("tabindex");
      faceEl.removeAttribute("aria-label");
      faceEl.removeAttribute("title");
    }
  }

  if (countEl) {
    const currentNumber = current ? studyIndex + 1 : isDone ? studyDeck.length : 0;
    countEl.textContent = t("study.cardCount", { current: currentNumber, total: studyDeck.length });
  }
  if (fillEl) {
    const pct = studyDeck.length ? Math.min(100, (studyIndex / studyDeck.length) * 100) : 0;
    fillEl.style.width = `${pct}%`;
  }

  if (!studyDeck.length) {
    setStudyText("studyFrontLabel", t("study.front.edition"));
    setStudyText("studyBackLabel", t("study.front.translation"));
    setStudyText("studyFront", t(studyEmptyMessageKey));
    setStudyText("studyBack", "");
    setStudyText("studyMeta", "");
  } else if (isDone) {
    setStudyText("studyFrontLabel", t("study.summary"));
    setStudyText("studyBackLabel", t("study.summary.results"));
    setStudyText("studyFront", t("study.done"));
    setStudyText("studyBack", getStudySummaryText());
    setStudyText("studyMeta", getStudyProgressText());
  } else if (current) {
    const showingStudyBack = !isExamMode && !isStudyBothMode && studyAnswerVisible;
    setStudyText("studyFront", showingStudyBack ? current.back : current.front);
    setStudyText("studyBack", (isStudyBothMode || (isExamMode && studyAnswerVisible)) ? current.back : "");
    setStudyText("studyFrontLabel", t(showingStudyBack ? current.backLabelKey : current.frontLabelKey));
    setStudyText("studyBackLabel", t(current.backLabelKey));
    setStudyText("studyMeta", t("study.sources", {
      sources: current.sourceCount,
      rows: current.rowCount
    }));
  }

  if (backWrap) {
    const showBackPanel = isDone || (current && (isStudyBothMode || (isExamMode && studyAnswerVisible)));
    backWrap.hidden = !showBackPanel;
  }
  if (prevBtn) {
    setButtonState(prevBtn, "study.previous", "icon-previous");
    prevBtn.hidden = isExamMode;
    prevBtn.disabled = !studyDeck.length || studyIndex <= 0;
  }
  if (nextBtn) {
    setButtonState(nextBtn, "study.next", "icon-next");
    nextBtn.hidden = isExamMode;
    nextBtn.disabled = !current || isDone;
  }
  if (revealBtn) {
    setButtonState(revealBtn, isExamMode ? "study.reveal" : "study.flip", isExamMode ? "icon-eye" : "icon-card-flip");
    revealBtn.hidden = isStudyBothMode;
    revealBtn.disabled = !current || isDone || (isExamMode && studyAnswerVisible);
  }
  if (buildBtn) {
    setButtonState(buildBtn, hasBuiltDeck ? "study.rebuild" : "study.build", "icon-flashcard");
    buildBtn.classList.toggle("primary", !hasBuiltDeck);
    buildBtn.classList.toggle("ghost", hasBuiltDeck);
  }
  if (resetBtn) resetBtn.disabled = !studyDeck.length && !studyPendingBuildSignature;
  gradeBtns.forEach(btn => {
    btn.hidden = !isExamMode;
    btn.disabled = !current || !studyAnswerVisible;
  });

  setStudyText("studyProgress", getStudyProgressText());
}

function revealStudyAnswer() {
  if (!getCurrentStudyCard()) return;
  if (!studyAnswerVisible) studyStats.seen += 1;
  studyAnswerVisible = true;
  renderStudyCard();
}

function turnStudyCard() {
  if (!getCurrentStudyCard()) return;
  if (getStudyMode() === "exam") {
    revealStudyAnswer();
    return;
  }
  if (getStudyViewMode() === "both") return;
  studyAnswerVisible = !studyAnswerVisible;
  renderStudyCard();
}

function advanceStudyCard() {
  const current = getCurrentStudyCard();
  if (!current || getStudyMode() !== "study") return;
  studyIndex += 1;
  studyStats.seen = Math.max(studyStats.seen, Math.min(studyIndex, studyDeck.length));
  resetStudyAnswerState();
  renderStudyCard();
}

function previousStudyCard() {
  if (getStudyMode() !== "study" || !studyDeck.length || studyIndex <= 0) return;
  studyIndex = Math.min(studyIndex - 1, studyDeck.length - 1);
  resetStudyAnswerState();
  renderStudyCard();
}

function activateStudyFaceCenter() {
  if (!getCurrentStudyCard() || getStudyMode() !== "study") return;
  if (getStudyViewMode() === "flip") turnStudyCard();
}

function handleStudyFaceClick(event) {
  const current = getCurrentStudyCard();
  if (!current || getStudyMode() !== "study") return;
  if (event.target.closest("button, a, input, select, textarea")) return;
  if (hasActiveTextSelection(event.currentTarget)) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const zone = x / rect.width;
  if (zone < 1 / 3) previousStudyCard();
  else if (zone > 2 / 3) advanceStudyCard();
  else activateStudyFaceCenter();
}

function handleStudyFaceKeydown(event) {
  if (event.target.closest("button, a, input, select, textarea")) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    previousStudyCard();
    return;
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    advanceStudyCard();
    return;
  }
  if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
  event.preventDefault();
  activateStudyFaceCenter();
}

function gradeStudyCard(grade) {
  const current = getCurrentStudyCard();
  if (!current) return;
  if (!studyAnswerVisible) {
    revealStudyAnswer();
    return;
  }
  if (!studyStats[grade]) studyStats[grade] = 0;
  studyStats[grade] += 1;
  if (grade === "again" || grade === "hard") {
    const delay = grade === "again" ? 3 : 8;
    const target = Math.min(studyDeck.length, studyIndex + delay);
    studyDeck.splice(target, 0, current);
  }
  studyIndex += 1;
  resetStudyAnswerState();
  renderStudyCard();
}

function refreshStudyModeUI() {
  requestStudyScopeUpdate();
  renderStudyCard();
}

function populateStudyThemeSelect() {
  const select = document.getElementById("studyTheme");
  if (!select) return;
  renderStudyThemeOptions(select);
  select.dataset.populated = "true";
}

function getStudyThemeLabel(theme) {
  if (!theme) return "";
  if (currentLang === "es") return STUDY_THEME_LABELS_ES[theme.id] || theme.label;
  return theme.label;
}

function getSortedStudyThemes() {
  return STUDY_THEME_PRESETS
    .slice()
    .sort((a, b) => alphaNumCollator.compare(getStudyThemeLabel(a), getStudyThemeLabel(b)));
}

function renderStudyThemeOptions(select = document.getElementById("studyTheme")) {
  if (!select) return;
  const selectedValue = select.value || "";
  select.querySelectorAll("option[data-study-theme-id]").forEach(option => option.remove());
  getSortedStudyThemes().forEach(theme => {
    const option = document.createElement("option");
    option.value = theme.id;
    option.dataset.studyThemeId = theme.id;
    option.textContent = getStudyThemeLabel(theme);
    select.appendChild(option);
  });
  select.value = selectedValue;
}

function updateStudyThemeLabels() {
  const select = document.getElementById("studyTheme");
  if (!select) return;
  renderStudyThemeOptions(select);
}

function setupStudyMode() {
  const buildBtn = document.getElementById("studyBuildBtn");
  const resetBtn = document.getElementById("studyResetBtn");
  const revealBtn = document.getElementById("studyRevealBtn");
  const prevBtn = document.getElementById("studyPrevBtn");
  const nextBtn = document.getElementById("studyNextBtn");
  const fullscreenBtn = document.getElementById("studyFullscreenToggleBtn");
  const fullscreenExitBtn = document.getElementById("studyFullscreenExitBtn");
  const faceEl = document.querySelector(".study-face");
  populateStudyThemeSelect();
  setupStudyLimitCombo();
  document.querySelectorAll(".study-mode-btn[data-study-mode]").forEach(btn => {
    btn.addEventListener("click", () => setStudyMode(btn.dataset.studyMode));
  });
  document.querySelectorAll(".study-mode-btn[data-study-view]").forEach(btn => {
    btn.addEventListener("click", () => setStudyViewMode(btn.dataset.studyView));
  });
  if (buildBtn) buildBtn.addEventListener("click", buildStudyDeck);
  if (resetBtn) resetBtn.addEventListener("click", resetStudyDeck);
  if (revealBtn) revealBtn.addEventListener("click", turnStudyCard);
  if (prevBtn) prevBtn.addEventListener("click", previousStudyCard);
  if (nextBtn) nextBtn.addEventListener("click", advanceStudyCard);
  if (fullscreenBtn) fullscreenBtn.addEventListener("click", toggleStudyFullscreen);
  if (fullscreenExitBtn) fullscreenExitBtn.addEventListener("click", exitStudyFullscreen);
  if (faceEl) {
    faceEl.addEventListener("click", handleStudyFaceClick);
    faceEl.addEventListener("keydown", handleStudyFaceKeydown);
  }
  document.addEventListener("fullscreenchange", syncStudyFullscreenState);
  document.addEventListener("webkitfullscreenchange", syncStudyFullscreenState);
  document.addEventListener("keydown", handleStudyFullscreenKeydown);
  document.querySelectorAll(".study-grade-btn[data-study-grade]").forEach(btn => {
    btn.addEventListener("click", () => gradeStudyCard(btn.dataset.studyGrade));
  });
  ["studyUseFilters", "studyDirection", "studyTheme", "studyMaxPrio", "studyMaxPrioCustom"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener(id === "studyMaxPrioCustom" ? "input" : "change", () => {
      if (id === "studyMaxPrio") {
        const custom = document.getElementById("studyMaxPrioCustom");
        if (custom) custom.value = "";
      }
      requestStudyScopeUpdate();
    });
  });
  syncStudyModeButtons();
  syncStudyViewButtons();
  syncStudyFullscreenButton();
  requestStudyScopeUpdate();
  renderStudyCard();
}

// ── Page-size controls ──────────────────────────────────────────
function updatePageSizeLabel() {
  const label = document.querySelector('label[for="pageSizeInput"]');
  const input = document.getElementById("pageSizeInput");
  const increase = document.getElementById("pageSizeIncrease");
  const decrease = document.getElementById("pageSizeDecrease");
  maxDisplayRows = pageSizesByView[tableViewMode];
  if (label) label.textContent = t(tableViewMode === "lemmas" ? "table.pagesize.lemmasLabel" : "table.pagesize.label");
  if (input) input.value = String(pageSizesByView[tableViewMode]);
  if (increase) increase.disabled = maxDisplayRows >= 500;
  if (decrease) decrease.disabled = maxDisplayRows <= 5;
  if (input) input.title = label?.textContent || "";
}

function setupPageSizeControls() {
  const input = document.getElementById("pageSizeInput");
  const increase = document.getElementById("pageSizeIncrease");
  const decrease = document.getElementById("pageSizeDecrease");
  updatePageSizeLabel();
  if (!input) return;
  input.value = String(maxDisplayRows);
  const applyPageSize = rawValue => {
    const parsed = Number(rawValue);
    const nextValue = Number.isFinite(parsed)
      ? Math.min(500, Math.max(5, Math.round(parsed)))
      : pageSizesByView[tableViewMode];
    input.value = String(nextValue);
    if (nextValue === maxDisplayRows) return;
    maxDisplayRows = nextValue;
    pageSizesByView[tableViewMode] = nextValue;
    if (increase) increase.disabled = nextValue >= 500;
    if (decrease) decrease.disabled = nextValue <= 5;
    displayOffset = 0;
    applyFilters(false, getTableRestoreOptions());
  };
  const changePageSize = delta => {
    applyPageSize(maxDisplayRows + delta);
  };
  input.addEventListener("change", () => applyPageSize(input.value));
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyPageSize(input.value);
      input.blur();
    }
  });
  increase?.addEventListener("click", () => changePageSize(5));
  decrease?.addEventListener("click", () => changePageSize(-5));
}

// ── Column reorder (shared helper used by zone drag) ────────────
function moveColumn(srcKey, dstKey) {
  const srcIdx = TABLE_FIELDS.findIndex(f => f.key === srcKey);
  const dstIdx = TABLE_FIELDS.findIndex(f => f.key === dstKey);
  if (srcIdx < 0 || dstIdx < 0 || srcIdx === dstIdx || srcKey === "Comentario" || dstKey === "Comentario") return;

  const [moved] = TABLE_FIELDS.splice(srcIdx, 1);
  TABLE_FIELDS.splice(dstIdx, 0, moved);

  const headerRow = document.querySelector("#dataTableHeader thead tr");
  if (headerRow) {
    const srcTh = headerRow.querySelector(`th[data-field="${CSS.escape(srcKey)}"]`);
    const dstTh = headerRow.querySelector(`th[data-field="${CSS.escape(dstKey)}"]`);
    if (srcTh && dstTh) {
      if (srcIdx < dstIdx) dstTh.after(srcTh);
      else dstTh.before(srcTh);
    }
  }

  const y = getTableScrollTop();
  syncFieldPillOrder();
  syncColumnLayout();
  renderTable(lastRenderRows, lastRenderTotal);
  requestAnimationFrame(() => setTableScroll(y));
  saveColumnState();
}

// ── URL hash routing (shareable filter state) ──────────────────────

const FIELD_CODE_OUT = {
  "Editado": "ed",
  "Original": "or",
  "Traducción": "tr",
  "Comentario": "co",
  "Fuente": "fu",
};
const FIELD_CODE_IN = {
  ...Object.fromEntries(Object.entries(FIELD_CODE_OUT).map(([k, v]) => [v, k])),
  te: "Editado",
  eo: "Original"
};
const SCOPE_CODE_OUT = { whole: "c", word: "w", phrase: "p", wordPhrase: "m" };
const SCOPE_CODE_IN = { t: "whole", c: "whole", w: "word", p: "phrase", m: "wordPhrase" };
const MODE_CODE_OUT = { exact: "e", starts: "s", any: "a", ends: "d" };
const MODE_CODE_IN = { e: "exact", s: "starts", a: "any", d: "ends" };

const sourceToSlug = new Map();
const slugToSource = new Map();
const apiSourceSlugs = new Map();
let hashRouteApplied = false;
let suppressHashUpdate = false;
let hashChangeListenerAttached = false;

function ensureHashChangeListener() {
  if (hashChangeListenerAttached) return;
  window.addEventListener("hashchange", handleHashChange);
  hashChangeListenerAttached = true;
}

function slugifySourceName(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^0-9a-z]+/g, "-")
    .replace(/^-+|-+$/g, "") || "source";
}

function registerSourceSlug(fuente, slug, collisions) {
  if (!fuente || !slug) return;
  if (!sourceToSlug.has(fuente)) sourceToSlug.set(fuente, slug);
  if (!slugToSource.has(slug)) {
    slugToSource.set(slug, fuente);
  } else if (slugToSource.get(slug) !== fuente && collisions) {
    collisions.add(`${slug} ⇒ ${slugToSource.get(slug)} | ${fuente}`);
  }
}

function buildSourceSlugMaps() {
  sourceToSlug.clear();
  slugToSource.clear();
  const collisions = new Set();
  FUENTE_OPTIONS.forEach(name => {
    registerSourceSlug(name, apiSourceSlugs.get(name) || slugifySourceName(name), collisions);
    (FUENTE_LEGACY_SLUGS_BY_NAME.get(name) || []).forEach(slug => {
      registerSourceSlug(name, slug, collisions);
    });
  });
  if (collisions.size && typeof console !== "undefined") {
    console.warn("Source-slug collisions detected (share URLs may route to first source only):",
      [...collisions]);
  }
}

function getCommittedGroups() {
  return groupOrder
    .map(g => ({
      id: g.id,
      logic: g.logic,
      filters: activeFilters.filter(
        f => f.owner === g.id && f.type !== "fuenteSet"
      ),
    }))
    .filter(g => g.filters.length > 0);
}

function tryCanonicalLemma(groups) {
  if (groups.length !== 1) return null;
  const filters = groups[0].filters;
  if (filters.length !== 1) return null;
  const f = filters[0];
  if (f.field !== "Editado") return null;
  if (f.mode !== "exact") return null;
  if (normalizeScope(f.scope) !== "whole") return null;
  if (f.negate) return null;
  if (typeof f.value !== "string" || !f.value) return null;
  return f.value;
}

function buildHash() {
  if (oldSpanishMode || accentSensitiveMode || searchLayerMode !== "both") return serializeQueryHash();
  const groups = getCommittedGroups();
  const defaultSources = isDefaultFuenteSelection();
  const sel = selectedFuentes.size;
  const lema = tryCanonicalLemma(groups);

  if (tableViewMode === "rows" && lema && defaultSources) {
    return `#/lema/${encodeURIComponent(lema)}`;
  }
  if (tableViewMode === "rows" && lema && sel === 1) {
    const only = [...selectedFuentes][0];
    const slug = sourceToSlug.get(only);
    if (slug) return `#/lema/${encodeURIComponent(lema)}/${encodeURIComponent(slug)}`;
  }
  if (tableViewMode === "rows" && !groups.length && sel === 1) {
    const only = [...selectedFuentes][0];
    const slug = sourceToSlug.get(only);
    if (slug) return `#/fuente/${encodeURIComponent(slug)}`;
  }
  if (tableViewMode === "rows" && !groups.length && defaultSources) return "";
  return serializeQueryHash();
}

function serializeQueryHash() {
  const groups = getCommittedGroups();
  const groupSpecs = groups.map(g => {
    const f0 = g.filters[0];
    const fieldCode = FIELD_CODE_OUT[f0.field];
    if (!fieldCode) return "";
    const groupScope = normalizeScope(f0.scope);
    const scopeCode = SCOPE_CODE_OUT[groupScope] || "c";
    const logicCode = g.logic === "OR" ? "O" : "A";
    const isConditionGroup = f0.type === "conditionGroup";
    const inputs = (isConditionGroup ? f0.conditions || [] : g.filters).map(f => {
      const m = MODE_CODE_OUT[f.mode] || "a";
      const n = f.negate ? "1" : "0";
      const inputScope = normalizeScope(f.scope);
      const inputScopePrefix = inputScope !== groupScope
        ? `${SCOPE_CODE_OUT[inputScope] || "c"}:`
        : "";
      const raw = typeof f.value === "string" ? f.value : "";
      return `${m}:${n}:${inputScopePrefix}${encodeURIComponent(raw)}`;
    }).join("|");
    if (isConditionGroup) {
      const legacyLogic = f0.innerLogic === "OR" ? "OR" : "AND";
      const groupLogicCode = (f0.groupLogic || legacyLogic) === "OR" ? "O" : "A";
      const modeLogic = f0.modeLogic || {};
      const modeJoinCodes = ["exact", "starts", "any", "ends"]
        .map(mode => (modeLogic[mode] || legacyLogic) === "OR" ? "O" : "A").join("");
      return `M:${logicCode}:${fieldCode}:${scopeCode}:${groupLogicCode}:${modeJoinCodes}:${inputs}`;
    }
    return isConditionGroup
      ? `C:${logicCode}:${fieldCode}:${scopeCode}:${f0.innerLogic === "OR" ? "O" : "A"}:${inputs}`
      : `${logicCode}:${fieldCode}:${scopeCode}:${inputs}`;
  }).filter(Boolean);

  const params = [];
  if (groupSpecs.length) params.push(`g=${groupSpecs.join(";")}`);
  if (!isDefaultFuenteSelection()) {
    const slugs = [...selectedFuentes]
      .map(name => sourceToSlug.get(name))
      .filter(Boolean);
    params.push(`f=${slugs.join(",")}`);
  }
  if (oldSpanishMode) params.push("o=1");
  if (accentSensitiveMode) params.push("a=s");
  if (searchLayerMode !== "both") {
    params.push(`l=${searchLayerMode === "source" ? "o" : "e"}`);
  }
  if (tableViewMode === "lemmas") params.push("v=l");
  return params.length ? `#/q?${params.join("&")}` : "";
}

function updateUrlHash() {
  if (!hashRouteApplied || suppressHashUpdate) return;
  const next = buildHash();
  const current = location.hash;
  if (next === current) return;
  if (!next && !current) return;
  if (next) {
    history.replaceState(null, "", next);
  } else {
    history.replaceState(null, "", location.pathname + location.search);
  }
}

function parseHashRoute(hash) {
  if (!hash || !hash.startsWith("#/")) return null;
  const body = hash.slice(2);
  if (body.startsWith("q?") || body === "q") {
    const qIdx = body.indexOf("?");
    return parseQueryHash(qIdx >= 0 ? body.slice(qIdx + 1) : "");
  }
  const parts = body.split("/").filter(Boolean);
  if (!parts.length) return null;
  const head = parts[0];
  if (head === "lema" && parts.length >= 2) {
    let lema;
    try { lema = decodeURIComponent(parts[1]); } catch { return null; }
    if (!lema) return null;
    let fuentes = null;
    if (parts[2]) {
      let slug;
      try { slug = decodeURIComponent(parts[2]); } catch { return null; }
      const name = slugToSource.get(slug);
      if (!name) return { error: "share.invalidSource" };
      fuentes = [name];
    }
    return {
      groups: [{
        logic: "AND",
        field: "Editado",
        scope: "whole",
        inputs: [{ mode: "exact", negate: false, value: lema }],
      }],
      fuentes,
      oldSpanish: false,
      accent: false,
      layer: "both",
      viewMode: "rows",
    };
  }
  if (head === "fuente" && parts.length >= 2) {
    let slug;
    try { slug = decodeURIComponent(parts[1]); } catch { return null; }
    const name = slugToSource.get(slug);
    if (!name) return { error: "share.invalidSource" };
    return { groups: [], fuentes: [name], oldSpanish: false, accent: false, layer: "both", viewMode: "rows" };
  }
  return null;
}

function parseQueryHash(qs) {
  const state = { groups: [], fuentes: null, oldSpanish: false, accent: false, layer: "both", viewMode: "rows" };
  if (!qs) return state;
  const params = new Map();
  for (const part of qs.split("&")) {
    if (!part) continue;
    const eq = part.indexOf("=");
    if (eq < 0) params.set(part, "");
    else params.set(part.slice(0, eq), part.slice(eq + 1));
  }
  const gs = params.get("g") || "";
  if (gs) {
    for (const spec of gs.split(";")) {
      const g = parseGroupSpec(spec);
      if (g) state.groups.push(g);
    }
  }
  if (params.has("f")) {
    const slugs = (params.get("f") || "").split(",").filter(Boolean);
    if (slugs.some(slug => !slugToSource.has(slug))) return { error: "share.invalidSource" };
    state.fuentes = slugs.map(s => slugToSource.get(s));
  }
  state.oldSpanish = params.get("o") === "1";
  state.accent = params.get("a") === "s";
  const layerCode = params.get("l") || "";
  state.layer = layerCode === "o" ? "source" : layerCode === "e" ? "normalized" : "both";
  state.viewMode = params.get("v") === "l" ? "lemmas" : "rows";
  return state;
}

function parseGroupSpec(spec) {
  if (!spec) return null;
  const parts = spec.split(":");
  if (parts[0] === "M") {
    if (parts.length < 7) return null;
    const field = FIELD_CODE_IN[parts[2]];
    const scope = SCOPE_CODE_IN[parts[3]];
    if (!field || !scope) return null;
    const inputs = parts.slice(6).join(":").split("|").map(item => parseInputSpec(item, scope)).filter(Boolean);
    if (!inputs.length) return null;
    const joinCodes = parts[5];
    const modeLogic = Object.fromEntries(["exact", "starts", "any", "ends"].map((mode, index) => [
      mode, joinCodes[index] === "O" ? "OR" : "AND",
    ]));
    return {
      grouped: true, modeGrouped: true,
      logic: parts[1] === "O" ? "OR" : "AND", field, scope,
      groupLogic: parts[4] === "O" ? "OR" : "AND", modeLogic, inputs,
    };
  }
  if (parts[0] === "C") {
    if (parts.length < 6) return null;
    const field = FIELD_CODE_IN[parts[2]];
    const scope = SCOPE_CODE_IN[parts[3]];
    if (!field || !scope) return null;
    const inputs = parts.slice(5).join(":").split("|").map(item => parseInputSpec(item, scope)).filter(Boolean);
    if (!inputs.length) return null;
    return { grouped: true, logic: parts[1] === "O" ? "OR" : "AND", field, scope,
      innerLogic: parts[4] === "O" ? "OR" : "AND", inputs };
  }
  if (parts.length < 4) return null;
  const logic = parts[0] === "O" ? "OR" : "AND";
  const field = FIELD_CODE_IN[parts[1]];
  const scope = SCOPE_CODE_IN[parts[2]] || "whole";
  if (!field) return null;
  const inputsStr = parts.slice(3).join(":");
  const inputs = inputsStr.split("|").map(spec => parseInputSpec(spec, scope)).filter(Boolean);
  if (!inputs.length) return null;
  return { logic, field, scope, inputs };
}

function parseInputSpec(spec, defaultScope = "whole") {
  if (!spec) return null;
  const parts = spec.split(":");
  if (parts.length < 3) return null;
  const mode = MODE_CODE_IN[parts[0]];
  if (!mode) return null;
  const negate = parts[1] === "1";
  let scope = defaultScope;
  let valueStartIdx = 2;
  if (parts.length >= 4 && SCOPE_CODE_IN[parts[2]]) {
    scope = SCOPE_CODE_IN[parts[2]];
    valueStartIdx = 3;
  }
  let value;
  try { value = decodeURIComponent(parts.slice(valueStartIdx).join(":")); } catch { return null; }
  if (!value) return null;
  return { mode, negate, value, scope };
}

function showShareRouteError(key) {
  let notice = document.getElementById("shareRouteError");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "shareRouteError";
    notice.className = "share-route-error";
    notice.setAttribute("role", "alert");
    const message = document.createElement("span");
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "btn ghost";
    dismiss.dataset.i18n = "share.manual.close";
    setTranslatedText(dismiss, "share.manual.close");
    dismiss.addEventListener("click", () => notice.remove());
    notice.append(message, dismiss);
    (document.querySelector(".app-shell") || document.body).prepend(notice);
  }
  const message = notice.querySelector("span");
  message.dataset.i18n = key;
  setTranslatedText(message, key);
}

function applyParsedState(state) {
  if (!state) return false;
  if (state.error) {
    showShareRouteError(state.error);
    return false;
  }
  document.getElementById("shareRouteError")?.remove();
  suppressHashUpdate = true;
  try {
    cancelEdit();
    const desiredViewMode = state.viewMode === "lemmas" ? "lemmas" : "rows";
    if (tableViewMode !== desiredViewMode) {
      tableViewMode = desiredViewMode;
      displayOffset = 0;
      if (desiredViewMode === "lemmas" && hiddenColumns.has("Editado")) {
        hiddenColumns.delete("Editado");
        syncColumnLayout();
      }
      updateViewToggleButtons();
      updatePageSizeLabel();
      renderColumnControls();
    }
    const card = document.querySelector(".filter-card[data-owner='f1']");
    if (card) card.querySelectorAll(".filter-input").forEach(input => (input.value = ""));
    activeFilters = [];
    selectedChipGroupIds.clear();
    groupOrder = [];
    groupCounter = 0;
    if (typeof realResetForParsedState === "function") realResetForParsedState();

    state.groups.forEach(g => {
      const groupId = `group_${++groupCounter}`;
      const restoredGroup = typeof realCreateRestoredGroup === "function"
        ? realCreateRestoredGroup(g, ++filterIdCounter, groupId)
        : null;
      if (restoredGroup) {
        activeFilters.push(restoredGroup);
        groupOrder.push({ id: groupId, logic: g.logic, scopeChoice: g.scope });
        return;
      }
      g.inputs.forEach(inp => {
        const inputScope = inp.scope || g.scope;
        const wordGroupId = (inputScope === "word" && g.logic === "AND") ? groupId : null;
        const extras = wordGroupId
          ? { owner: groupId, wordGroupId }
          : { owner: groupId };
        appendFilter(g.field, inp.mode, inp.value, g.logic, inp.negate, inputScope, extras);
      });
      groupOrder.push({ id: groupId, logic: g.logic });
    });

    selectedFuentes.clear();
    if (state.fuentes && state.fuentes.length) {
      state.fuentes.forEach(name => selectedFuentes.add(name));
    } else if (!state.fuentes) {
      DEFAULT_FUENTE_OPTIONS.forEach(name => selectedFuentes.add(name));
    }

    const desiredOldSpanish = !!state.oldSpanish;
    if (oldSpanishMode !== desiredOldSpanish) {
      oldSpanishMode = desiredOldSpanish;
      normalizationCache = new Map();
    }
    const desiredAccent = !!state.accent;
    if (accentSensitiveMode !== desiredAccent) {
      accentSensitiveMode = desiredAccent;
      updateAccentLabels();
    }
    const desiredLayer = SEARCH_LAYER_MODES.has(state.layer) ? state.layer : "both";
    if (searchLayerMode !== desiredLayer) {
      searchLayerMode = desiredLayer;
      saveSearchLayerMode();
      syncSearchLayerToggle();
      normalizationCache = new Map();
      bumpHighlightCache();
    }
    const session = sessions.find(s => s.id === currentSessionId);
    if (session) session.accentSensitive = accentSensitiveMode;

    renderFuenteList();
    renderActiveFilterChips();
    applyFuenteFilters();
  } finally {
    suppressHashUpdate = false;
  }
  return true;
}

function handleHashChange() {
  if (!hashRouteApplied) return;
  const state = parseHashRoute(location.hash);
  if (state) applyParsedState(state);
}

// ── Service worker (PWA install + offline cache) ────────────────────
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  markRuntimeEvent("serviceWorkerStatus", "pending");
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then(registration => {
        markRuntimeEvent("serviceWorkerStatus", "registered");
        markRuntimeEvent("serviceWorkerScope", registration.scope || "");
      })
      .catch(() => {
        markRuntimeEvent("serviceWorkerStatus", "failed");
      });
  });
} else {
  markRuntimeEvent("serviceWorkerStatus", location.protocol === "file:" ? "file-disabled" : "unsupported");
}

// ── Toast (transient feedback) ──────────────────────────────────────
let toastEl = null;
let toastTimer = null;
function showToast(message) {
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  toastEl.classList.add("toast--visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("toast--visible");
  }, 1800);
}

async function copyText(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

let manualShareDialog = null;

function ensureManualShareDialog() {
  if (manualShareDialog) return manualShareDialog;

  const overlay = document.createElement("div");
  overlay.className = "share-manual";
  overlay.hidden = true;

  const dialog = document.createElement("div");
  dialog.className = "share-manual-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "shareManualTitle");

  const header = document.createElement("div");
  header.className = "share-manual-head";

  const title = document.createElement("h2");
  title.className = "share-manual-title";
  title.id = "shareManualTitle";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "share-manual-close";
  closeBtn.textContent = "×";

  header.append(title, closeBtn);

  const input = document.createElement("input");
  input.className = "share-manual-input";
  input.type = "text";
  input.readOnly = true;
  input.inputMode = "url";

  const actions = document.createElement("div");
  actions.className = "share-manual-actions";

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "btn action share-manual-copy";

  actions.append(copyBtn);
  dialog.append(header, input, actions);
  overlay.append(dialog);
  document.body.appendChild(overlay);

  const close = () => {
    overlay.hidden = true;
    document.body.classList.remove("share-manual-open");
    if (manualShareDialog.returnFocus?.isConnected) manualShareDialog.returnFocus.focus();
  };

  const selectInput = () => {
    input.focus();
    input.select();
  };

  overlay.addEventListener("click", e => {
    if (e.target === overlay) close();
  });
  closeBtn.addEventListener("click", close);
  input.addEventListener("focus", selectInput);
  input.addEventListener("click", selectInput);
  copyBtn.addEventListener("click", async () => {
    const ok = await copyText(input.value);
    markRuntimeEvent("lastShareMode", ok ? "copy" : "manual");
    markRuntimeEvent("lastShareAt", Date.now());
    if (ok) {
      showToast(t("share.copied"));
      close();
    } else {
      selectInput();
      showToast(t("share.manual.ready"));
    }
  });
  document.addEventListener("keydown", e => {
    if (overlay.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      const controls = [closeBtn, input, copyBtn];
      const index = controls.indexOf(document.activeElement);
      if (index < 0 || (e.shiftKey && index === 0) || (!e.shiftKey && index === controls.length - 1)) {
        e.preventDefault();
        controls[e.shiftKey ? controls.length - 1 : 0].focus();
      }
    }
  });

  manualShareDialog = { overlay, title, closeBtn, input, copyBtn, open: selectInput };
  return manualShareDialog;
}

function openManualShareDialog(url) {
  const dialog = ensureManualShareDialog();
  if (dialog.overlay.hidden) dialog.returnFocus = document.activeElement;
  dialog.title.textContent = t("share.manual.title");
  dialog.closeBtn.setAttribute("aria-label", t("share.manual.close"));
  dialog.closeBtn.title = t("share.manual.close");
  dialog.copyBtn.textContent = t("share.manual.copy");
  dialog.input.setAttribute("aria-label", t("share.manual.input"));
  dialog.input.value = url;
  dialog.overlay.hidden = false;
  document.body.classList.add("share-manual-open");
  markRuntimeEvent("lastShareMode", "manual");
  markRuntimeEvent("lastShareAt", Date.now());
  showToast(t("share.manual.ready"));
  requestAnimationFrame(dialog.open);
}

// ── Web Share button ────────────────────────────────────────────────
function setupShareButton() {
  const btn = document.getElementById("shareBtn");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const url = location.href;
    const title = document.title;
    const shareData = { title, url };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        markRuntimeEvent("lastShareMode", "native");
        markRuntimeEvent("lastShareAt", Date.now());
        showToast(t("share.sent"));
        return;
      } catch (err) {
        // User cancelled — silent. Other errors fall through to copy.
        if (err && err.name === "AbortError") {
          markRuntimeEvent("lastShareMode", "cancelled");
          return;
        }
      }
    }
    const ok = await copyText(url);
    if (!ok) {
      openManualShareDialog(url);
      return;
    }
    markRuntimeEvent("lastShareMode", "copy");
    markRuntimeEvent("lastShareAt", Date.now());
    showToast(t("share.copied"));
  });
}

// ── Long-press to copy cell text ────────────────────────────────────
function setupLongPressCopy() {
  const tbody = document.querySelector("#dataTable tbody");
  if (!tbody) return;
  let pressTimer = null;
  let pressStart = null;
  let pressTarget = null;
  let firedCopy = false;

  function reset() {
    if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
    pressStart = null;
    pressTarget = null;
  }

  tbody.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse") return;
    const cell = e.target.closest("td");
    if (!cell) return;
    // Let iOS/Android own long-press selection and the native copy menu.
    if (cell.closest("#dataTable")) return;
    if (e.target.closest(".mobile-row-toggle, button, a, input, select, textarea")) return;
    firedCopy = false;
    pressStart = { x: e.clientX, y: e.clientY };
    pressTarget = cell;
    pressTimer = setTimeout(async () => {
      pressTimer = null;
      if (!pressTarget) return;
      const clone = pressTarget.cloneNode(true);
      clone.querySelectorAll(".mobile-row-toggle").forEach(el => el.remove());
      const text = (clone.innerText || clone.textContent || "").replace(/\s+/g, " ").trim();
      if (!text) return;
      const ok = await copyText(text);
      if (ok) {
        firedCopy = true;
        showToast(t("copy.cell"));
        vibe(12);
      }
    }, 450);
  });

  tbody.addEventListener("pointermove", e => {
    if (!pressStart) return;
    const dx = e.clientX - pressStart.x;
    const dy = e.clientY - pressStart.y;
    if (Math.hypot(dx, dy) > 10) reset();
  });

  ["pointerup", "pointercancel", "pointerleave"].forEach(ev =>
    tbody.addEventListener(ev, () => reset())
  );

  // Suppress the click that follows a long-press.
  tbody.addEventListener("click", e => {
    if (firedCopy) {
      firedCopy = false;
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
}

// On phones with the soft keyboard open, scroll the focused input into view
// above the keyboard. Uses visualViewport when available; harmless otherwise.
function setupKeyboardAvoidance() {
  if (typeof window === "undefined") return;
  const vv = window.visualViewport;
  if (!vv) return;
  if (!window.matchMedia || !window.matchMedia("(pointer: coarse)").matches) return;

  let raf = 0;
  function ensureFocusedVisible() {
    const el = document.activeElement;
    if (!el || !el.matches) return;
    if (!el.matches("input, textarea, select")) return;
    const rect = el.getBoundingClientRect();
    const top = vv.offsetTop;
    const bottom = top + vv.height;
    // 12px breathing room above the keyboard / below the URL bar.
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduced ? "auto" : "smooth";
    const panelScroller = document.documentElement.dataset.mobileKeyboard === "open"
      ? el.closest(".panel-shell")
      : null;
    if (panelScroller) {
      const scrollerRect = panelScroller.getBoundingClientRect();
      const topLimit = Math.max(top + 12, scrollerRect.top + 12);
      const actionBar = el.closest("#filtersPanel")?.querySelector(".filter-actions-btns");
      const actionTop = actionBar?.getBoundingClientRect().top ?? bottom;
      const bottomLimit = Math.min(bottom - 12, scrollerRect.bottom - 12, actionTop - 12);
      if (rect.bottom > bottomLimit) {
        panelScroller.scrollBy({ top: rect.bottom - bottomLimit, behavior });
      } else if (rect.top < topLimit) {
        panelScroller.scrollBy({ top: rect.top - topLimit, behavior });
      }
      return;
    }
    if (rect.bottom > bottom - 12) {
      el.scrollIntoView({ block: "center", behavior });
    } else if (rect.top < top + 12) {
      el.scrollIntoView({ block: "center", behavior });
    }
  }
  function onChange() {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(ensureFocusedVisible);
  }
  vv.addEventListener("resize", onChange);
  vv.addEventListener("scroll", onChange);
  document.addEventListener("focusin", onChange);
}
