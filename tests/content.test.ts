import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { buildJsonLd, renderSections } from "../src/content/odontoprime.ts";

const page =
  readFileSync(new URL("../src/routes/index.tsx", import.meta.url), "utf8") +
  Object.values(renderSections()).join("");

test("nenhum contato, registro ou alegação é apresentado como real", () => {
  for (const banned of [
    /wa\.me/,
    /href="tel:/,
    /mailto:/,
    /CRO-SP/,
    /Paulista/,
    /Resultados reais/i,
  ]) {
    assert.doesNotMatch(page, banned);
  }
});

test("JSON-LD não declara uma clínica existente", () => {
  const types = buildJsonLd()["@graph"].map((node) => node["@type"]);
  assert.deepEqual(types, ["WebSite", "WebPage"]);
});
