import test from "node:test"; import assert from "node:assert/strict";
import { checkAddress, plan, snoop, same, withGas, SIZES, HOUR, MIN, MAX_BOXES } from "../src/move.ts";
import { look, fresh, TOKENS, DOORS } from "../src/look.ts";
const A = "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed";
test("addresses: a single wrong letter is caught", () => {
  assert.equal(checkAddress(A), "ok"); assert.equal(checkAddress(A.toLowerCase()), "ok");
  assert.equal(checkAddress(A.replace("5aAeb6", "5aaeb6")), "typo"); assert.equal(checkAddress(A.replace("0x5aA", "0x5bA")), "typo");
  for (const b of ["", "0x12", A + "0", "vitalik.eth", "<img src=x>"]) assert.equal(checkAddress(b), "shape");
  assert.equal(checkAddress("0x" + "0".repeat(40)), "zero"); assert.ok(same(A, " " + A.toLowerCase()));
});
test("plan: 5,000 random moves keep every cent and leave no clue", () => {
  for (let i = 0; i < 5000; i++) {
    const total = MIN + Math.floor(Math.random() * (i % 2 ? 1_000_000 : 4000)), days = [1, 3, 7][i % 3], p = plan(total, days, 0);
    assert.equal(p.boxes.reduce((s, b) => s + b.cents, 0) + p.left, total);
    assert.ok(p.boxes.length >= 1 && p.boxes.length <= MAX_BOXES && p.left > 0);
    let last = 0; for (const b of p.boxes) { assert.ok((SIZES as readonly number[]).includes(b.cents)); assert.ok(b.at - last >= HOUR - 1 && b.at <= days * 24 * HOUR); last = b.at; }
    assert.deepEqual(snoop({ cents: total, at: 0 }, p.boxes), []);
    const g = withGas(p, 0, 200); assert.ok(g.at >= HOUR && g.at <= p.boxes[0].at); assert.deepEqual(snoop({ cents: total + 200, at: 0 }, [g, ...p.boxes]), [], `gas ${total}`);
  }
});
test("plan: refuses nonsense", () => { for (const t of [0, -1, MIN - 1, NaN, Infinity, 5000.5]) assert.throws(() => plan(t, 3, 0)); assert.throws(() => plan(9000, 2, 0)); });
test("snoop: catches the careless moves", () => {
  const out = { cents: 481200, at: 0 };
  assert.deepEqual(snoop(out, [{ cents: 481100, at: 40_000 }]), ["amount", "fast"]);
  assert.deepEqual(snoop(out, [{ cents: 240000, at: 9 * HOUR }, { cents: 241200, at: 30 * HOUR }]), ["sum"]);
  assert.deepEqual(snoop(out, [{ cents: 20000, at: 9 * HOUR }, { cents: 100000, at: 1000 }]), ["fast"]);
});
const H = (n: bigint) => "0x" + n.toString(16).padStart(64, "0");
const fake = (over: (m: string, p: any) => unknown = () => undefined) => async (url: string, init?: RequestInit) => {
  if (url.includes("tokens")) return new Response(JSON.stringify([{ symbol: "BNB", price: 500 }, { symbol: "USDT", price: 1 }, { symbol: "__proto__", price: 9 }]));
  return new Response(JSON.stringify(JSON.parse(String(init!.body)).map((q: any) => ({ id: q.id, result: over(q.method, q.params) ?? ({ eth_chainId: "0x38", eth_getBalance: "0x0", eth_getTransactionCount: "0x0", eth_getCode: "0x" } as any)[q.method] ?? H(0n) })).reverse()));
};
test("look: reads balances, open doors and history", async () => {
  assert.ok(fresh(await look(A, fake())));
  const h = await look(A, fake((m, p) => m === "eth_getBalance" ? H(2n * 10n ** 18n) : m === "eth_getTransactionCount" ? "0x7" : m === "eth_call" && p[0].to === TOKENS[0][1] ? (p[0].data.startsWith("0xdd62ed3e") ? (p[0].data.endsWith(DOORS[1][1].slice(2).toLowerCase()) ? H(1n) : undefined) : H(30n * 10n ** 18n)) : undefined));
  assert.deepEqual(h.items.map((i) => [i.name, i.cents]), [["BNB", 100000], ["USDT", 3000]]); assert.equal(h.sent, 7); assert.deepEqual(h.doors, [{ token: "USDT", app: "PancakeSwap" }]); assert.equal(fresh(h), false);
});
test("look: never calls a wallet safe on a bad answer", async () => {
  await assert.rejects(look(A, fake((m) => m === "eth_chainId" ? "0x1" : undefined))); await assert.rejects(look(A, fake((m) => m === "eth_getTransactionCount" ? "nope" : undefined)));
  await assert.rejects(look(A, async () => new Response("[]"))); await assert.rejects(look(A, async () => new Response("x", { status: 500 })));
});
