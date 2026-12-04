import assert from "node:assert/strict";
import { createGunzip } from "node:zlib";
import { readFile } from "node:fs/promises";
import { Readable } from "node:stream";
import test from "node:test";

async function records() {
  const compressed = await readFile(new URL("../data/data.jsonl.gz", import.meta.url));
  const text = await new Promise((resolve, reject) => {
    const chunks = [];
    Readable.from(compressed).pipe(createGunzip())
      .on("data", chunk => chunks.push(chunk))
      .on("end", () => resolve(Buffer.concat(chunks).toString("utf8")))
      .on("error", reject);
  });
  return new Map(text.split("\n").filter(Boolean).map(line => {
    const row = JSON.parse(line);
    return [row.record_id, row];
  }));
}

test("Spanish comments contain translations for identified German remnants", async () => {
  const rows = await records();
  const expected = {
    "2021-wimmer:004151": "el buche de las aves",
    "2021-wimmer:005313": "en una choza de adobe",
    "2021-wimmer:007004": "uno de nosotros",
    "2021-wimmer:008939": "se dice en una sola boca",
    "2021-wimmer:009267": "había gente reunida en la casa",
    "2021-wimmer:009442": "dejar caer algo al suelo",
    "2021-wimmer:009603": "usar algo por primera vez",
    "2021-wimmer:010462": "en un chinamitl",
    "2021-wimmer:012155": "él no quiere estar junto con ellos",
    "2021-wimmer:012271": "está allí como masa pulverulenta",
    "2021-wimmer:021339": "torcido, cuerda; nombre de un tipo de hierba",
    "2021-wimmer:021596": "señalar con el dedo",
    "2021-wimmer:037498": "lleva el bastón con el instrumento para ver",
    "2021-wimmer:038434": "el que da demasiado que cargar a alguien, lo sobrecarga",
  };
  for (const [id, phrase] of Object.entries(expected)) {
    assert.match(rows.get(id)["Comentario (es)"].toLowerCase(), new RegExp(phrase));
  }
});
