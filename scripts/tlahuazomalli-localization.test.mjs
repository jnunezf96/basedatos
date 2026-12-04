import assert from "node:assert/strict";
import { createGunzip } from "node:zlib";
import { readFile } from "node:fs/promises";
import { Readable } from "node:stream";
import test from "node:test";

async function findRecord(recordId) {
  const compressed = await readFile(new URL("../data/data.jsonl.gz", import.meta.url));
  const text = await new Promise((resolve, reject) => {
    const chunks = [];
    Readable.from(compressed).pipe(createGunzip())
      .on("data", chunk => chunks.push(chunk))
      .on("end", () => resolve(Buffer.concat(chunks).toString("utf8")))
      .on("error", reject);
  });
  return text.split("\n").filter(Boolean).map(JSON.parse).find(row => row.record_id === recordId);
}

test("tlahuazomalli translates the German arrow-point sentence in Spanish", async () => {
  const row = await findRecord("2021-wimmer:038595");
  assert.ok(row);
  assert.match(row["Comentario (es)"], /En relación con las flechas, significa flecha con la punta quitada\./);
  assert.match(row.Comentario, /Im bezug aul pfeile bedeutet es, pfeil mit abgenommener spitze\./);
});
