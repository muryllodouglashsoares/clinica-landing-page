import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { handleContact } from "../src/lib/contact-handler.ts";

const valid = {
  nome: "Maria Teste",
  telefone: "(11) 99999-9999",
  email: "a@b.com",
  mensagem: "oi",
};
const realFetch = globalThis.fetch;
let calls: RequestInit[] = [];

function mock(reply: () => Response | Promise<Response>, url = "https://hook.example/x") {
  process.env.CONTACT_WEBHOOK_URL = url;
  globalThis.fetch = (async (_u: unknown, init: RequestInit) => {
    calls.push(init);
    return reply();
  }) as typeof fetch;
}

afterEach(() => {
  globalThis.fetch = realFetch;
  delete process.env.CONTACT_WEBHOOK_URL;
  calls = [];
});

async function send(body: unknown, origin = "https://site.test") {
  const res = await handleContact(
    new Request("https://site.test/api/contact", {
      method: "POST",
      headers: { origin, "content-type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
  return { status: res.status, ...((await res.json()) as { ok: boolean; demo?: boolean }) };
}

test("envio válido chega ao webhook sem seguir redirecionamento", async () => {
  mock(() => new Response("Accepted"));
  assert.equal((await send(valid)).ok, true);
  assert.equal(calls[0]?.redirect, "manual");
});

test("demonstração: sem variável nada é enviado", async () => {
  mock(() => new Response());
  delete process.env.CONTACT_WEBHOOK_URL;
  assert.equal((await send(valid)).demo, true);
  assert.equal(calls.length, 0);
});

test("honeypot não é encaminhado", async () => {
  mock(() => new Response());
  await send({ ...valid, website: "spam" });
  assert.equal(calls.length, 0);
});

test("entradas recusadas", async () => {
  mock(() => new Response());
  const cases: [unknown, number][] = [
    [{ ...valid, nome: "" }, 422],
    [{ ...valid, nome: "ab" }, 422],
    [{ ...valid, telefone: "abc1199999999" }, 422],
    [{ ...valid, email: "x" }, 422],
    [{ ...valid, mensagem: "a".repeat(1001) }, 422],
    [{ ...valid, nome: 123 }, 422],
    ["{x", 400],
    ["a".repeat(9000), 413],
  ];
  for (const [body, status] of cases) assert.equal((await send(body)).status, status);
  assert.equal((await send(valid, "https://evil.test")).status, 403);
  assert.equal(calls.length, 0);
});

test("falhas externas viram 502", async () => {
  const replies = [
    () => new Response("", { status: 500 }),
    () => new Response(null, { status: 302, headers: { location: "/x" } }),
    () => Promise.reject(new DOMException("t", "TimeoutError")),
  ];
  for (const reply of replies) {
    mock(reply);
    assert.equal((await send(valid)).status, 502);
  }
  mock(() => new Response(), "http://example.com/x");
  assert.equal((await send(valid)).status, 502);
});

test("fórmulas são neutralizadas", async () => {
  mock(() => new Response());
  await send({ ...valid, nome: "=1+1 Teste" });
  assert.equal((calls[0]?.body as FormData).get("nome"), "'=1+1 Teste");
});
