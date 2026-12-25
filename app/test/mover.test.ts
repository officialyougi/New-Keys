// The answers in real.json came from NEAR Intents itself, for unpaid quotes on published test addresses.
import test from "node:test"; import assert from "node:assert/strict"; import { readFileSync } from "node:fs"; import { createRequire } from "node:module";
import { check, checkWords, genuine, nonce, packSignature, payData, Mover, CENT, type Kind } from "../src/mover.ts";
const R = JSON.parse(readFileSync(new URL("./real.json", import.meta.url), "utf8")), OLD = "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed", NEW = "0xfb6916095ca1df60bb79ce92ce3ea74c37c5d359", BAD = "0x" + "66".repeat(20);
const copy = (x: any) => structuredClone(x), U: Record<string, bigint> = { in: 2000n * CENT, out: 2000n * CENT, gas: 200n * CENT };
test("real NEAR answers are accepted", () => { for (const k of ["in", "out", "gas"] as Kind[]) assert.equal(check(R[k], k, OLD, k === "in" ? OLD : NEW, U[k], R.at).id, R[k].quote.depositAddress); const t = check(R.out, "out", OLD, NEW, U.out, R.at); assert.ok(checkWords(R.words, OLD, t, R.at) > R.at); });
test("changing any signed part is caught", () => {
  for (const k of ["in", "out", "gas"]) for (const part of ["quote", "quoteRequest"]) for (const f of Object.keys(R[k][part])) {
    if (["depositMode", "insured", "appFees", "quoteWaitingTimeMs", "confidentiality"].includes(f) || (part === "quoteRequest" && f === "deadline")) continue; // NEAR signs only the quote's own deadline, which is the one we use
    const x = copy(R[k]), v = x[part][f]; x[part][f] = typeof v === "number" ? v + 1 : typeof v === "boolean" ? !v : v.slice(0, -1) + (v.endsWith("1") ? "2" : "1"); assert.equal(genuine(x), false, `${k}.${part}.${f}`);
  }
  assert.equal(genuine({}), false); assert.equal(genuine({ ...copy(R.in), signature: "" }), false);
});
test("a genuine answer to a different question is refused", () => {
  const no = (r: any, k: Kind, o: string, t: string, u: bigint, at = R.at) => assert.throws(() => check(r, k, o, t, u, at), /We stopped/);
  no(R.out, "out", OLD, BAD, U.out); no(R.out, "out", BAD, NEW, U.out); no(R.out, "out", OLD, NEW, 3000n * CENT); no(R.out, "in", OLD, OLD, U.out); no(R.in, "out", OLD, NEW, U.in); no(R.gas, "rest", OLD, NEW, U.gas); no(R.out, "out", OLD, NEW, U.out, R.at + 9e5); no(R.in, "in", OLD, OLD, U.in, R.at + 5 * 864e5);
  for (const c of ["public", "basic", undefined]) { const x = copy(R.out); x.quoteRequest.confidentiality = c; no(x, "out", OLD, NEW, U.out); }
  const f = copy(R.out); f.quoteRequest.appFees = [{ recipient: "x", fee: 100 }]; no(f, "out", OLD, NEW, U.out);
});
test("the wallet is never asked to sign anything but this box", () => {
  const t = check(R.out, "out", OLD, NEW, U.out, R.at), bad = (f: (p: any) => void) => { const p = JSON.parse(R.words); f(p); assert.throws(() => checkWords(JSON.stringify(p), OLD, t, R.at), /We stopped/); };
  bad((p) => p.intents[0].receiver_id = "thief.near"); bad((p) => p.intents.push(p.intents[0])); bad((p) => p.intents = []); bad((p) => p.intents[0].intent = "native_withdraw"); bad((p) => p.signer_id = BAD); bad((p) => p.verifying_contract = "evil.near"); bad((p) => p.extra = 1); bad((p) => p.intents[0].memo = "x");
  bad((p) => { const k = Object.keys(p.intents[0].tokens)[0]; p.intents[0].tokens[k] = "99000000000000000000"; }); bad((p) => { p.intents[0].tokens["nep141:wrap.near"] = "1"; }); bad((p) => { p.intents[0].tokens = { "nep141:wrap.near": String(t.pay) }; }); bad((p) => p.deadline = "2030-01-01T00:00:00Z"); bad((p) => p.deadline = "2020-01-01T00:00:00Z"); bad((p) => p.nonce = "AAAA");
  for (const s of ["", "null", "[]", "{}", '"x"']) assert.throws(() => checkWords(s, OLD, t, R.at));
});
test("signatures, codes and payments are packed exactly", () => {
  assert.match(packSignature("0x" + "11".repeat(64) + "1b"), /^secp256k1:/); assert.equal(packSignature("0x" + "11".repeat(64) + "1b"), packSignature("0x" + "11".repeat(64) + "00")); assert.throws(() => packSignature("0x1234")); assert.throws(() => packSignature("0x" + "11".repeat(64) + "1d"));
  const b = Buffer.from(nonce("252812b3", 1798000000000, 1797999000000), "base64"); assert.equal(b.length, 32); assert.equal(b.subarray(0, 9).toString("hex"), "5628f6c600252812b3"); assert.equal(b.readBigUInt64LE(9), 1798000000000n * 1000000n); assert.equal(b.readBigUInt64LE(17), 1797999000000n * 1000000n);
  assert.equal(payData("0xff37Eb089B182754829954430fAA1d852CA8c397", 1n), "0xa9059cbb000000000000000000000000ff37eb089b182754829954430faa1d852ca8c397" + "1".padStart(64, "0"));
});
test("a swapped account or a wrong wallet stops before anything is signed", async () => {
  const eth = (a: string, later = a) => { let n = 0; const seen: string[] = []; return { seen, request: async ({ method }: any) => { seen.push(method); return method === "eth_requestAccounts" ? [a] : method === "eth_accounts" ? [n++ ? later : later] : "0x38"; } }; };
  await assert.rejects(Mover.connect(eth(BAD) as any, OLD), /Switch it to/); await assert.rejects(Mover.connect(undefined, OLD), /No wallet/);
  const e = eth(OLD, BAD), m = await Mover.connect(e as any, OLD); await assert.rejects(m.sign("out", NEW, U.out), /switched accounts/); await assert.rejects(m.payIn(2000, () => {}), /switched accounts/); assert.ok(!e.seen.some((x) => /sign|send/i.test(x)));
});

// ---- the server helper ----
const near = createRequire(import.meta.url)("../../api/near.js");
test("server: only our page, only exact requests, and the key never comes back", async () => {
  process.env.NEAR_KEY = "SECRET-KEY"; const sent: any[] = [], real = globalThis.fetch; let answer: any = () => new Response(JSON.stringify({ quote: {} }));
  globalThis.fetch = (async (u: any, i: any) => { sent.push({ u: String(u), i }); return answer(); }) as any;
  const go = (body: any, h: any = {}, method = "POST") => new Promise<any>((done) => { const o: any = { c: 200, setHeader() {}, status(c: number) { o.c = c; return o; }, json(j: any) { done({ c: o.c, j, s: JSON.stringify(j) }); } }; near({ method, headers: { origin: "https://k.app", host: "k.app", "content-type": "application/json", "x-real-ip": h.ip ?? "a", ...h }, body }, o); });
  try {
    const amount = String(2000n * CENT); assert.equal((await go({ do: "in", old: OLD, amount })).c, 200); const q = JSON.parse(sent[0].i.body); assert.equal(q.recipient, OLD); assert.equal(q.refundTo, OLD); assert.equal(q.confidentiality, "advanced"); assert.equal(q.dry, false); assert.equal(sent[0].i.headers["X-API-Key"], "SECRET-KEY"); assert.equal("life" in q, false); assert.ok(Date.parse(q.deadline) > Date.now());
    const n = sent.length;
    for (const [b, h, m] of [[{ do: "in", old: OLD, amount }, { origin: "https://evil.app" }], [{ do: "in", old: OLD, amount }, { origin: undefined }], [{ do: "in", old: OLD, amount }, { origin: "null" }], [{ do: "in", old: OLD, amount }, { "sec-fetch-site": "cross-site" }], [{ do: "in", old: OLD, amount }, { "content-type": "text/plain" }], [null, {}, "GET"],
      [{ do: "constructor" }], [{ do: "__proto__" }], [{ do: "toString" }], [[]], [null], ["x"], [{ do: "in", old: OLD, amount, recipient: BAD }], [{ do: "in", old: "0x1", amount }], [{ do: "in", old: OLD, amount: "1e30" }], [{ do: "in", old: OLD, amount: -5 }], [{ do: "in", old: OLD, amount: "0" }], [{ do: "in", old: OLD, amount: String(50001n * CENT) }],
      [{ do: "out", old: OLD, to: "0x" + "0".repeat(40), amount }], [{ do: "status", ticket: "../account/balances" }], [{ do: "status", ticket: "a&x=1" }], [{ do: "intent", old: OLD, ticket: "x".repeat(64) }], [{ do: "submit", payload: "<script>", signature: "x" }], [{ do: "submit", payload: R.words, signature: "secp256k1:0OIl" }]] as any[]) assert.ok((await go(b, h, m)).c >= 400, JSON.stringify(b));
    assert.equal(sent.length, n, "nothing bad ever reached NEAR");
    answer = () => new Response(JSON.stringify({ message: "bad key SECRET-KEY for partner x" }), { status: 401 }); const e = await go({ do: "status", ticket: OLD }); assert.deepEqual(e.j, { error: "refused" }); answer = () => { throw new Error("SECRET-KEY"); }; assert.deepEqual((await go({ do: "status", ticket: OLD })).j, { error: "unreachable" });
    let last = 0; for (let i = 0; i < 100; i++) last = (await go({ do: "status", ticket: OLD }, { ip: "greedy" })).c; assert.equal(last, 429); assert.equal((await go({ do: "status", ticket: OLD }, { ip: "calm" })).c, 502);
  } finally { globalThis.fetch = real; }
});
