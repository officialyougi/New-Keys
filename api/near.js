// The only job of this file is to add the partner key to a few exact requests.
// It keeps nothing, logs nothing, and can't move money: every move needs a signature from the owner's own wallet.
const BASE = "https://1click.chaindefuser.com/v0/";
const USDT = "nep141:bnb-0x55d398326f99059ff775485246999027b3197955.omdep.near", BNB = "nep141:bnb.omdep.near";
const CENT = 10n ** 16n, MOST = 50000n * CENT, GAS = 200n * CENT, DAY = 864e5;
const HITS = new Map(), LIMIT = 90, WINDOW = 60000;
let salt = null, saltAt = 0;

class Say extends Error { constructor(code, status = 400) { super(code); this.status = status; } }
const text = (v, re, what) => { if (typeof v !== "string" || !re.test(v)) throw new Say(what); return v; };
const wallet = (v) => { const a = text(v, /^0x[0-9a-f]{40}$/, "address"); if (/^0x0+$/.test(a)) throw new Say("address"); return a; };
const ticket = (v) => text(v, /^(0x[0-9a-fA-F]{40}|[0-9a-f]{64})$/, "ticket");
const units = (v, most) => { const n = BigInt(text(v, /^[1-9][0-9]{0,24}$/, "amount")); if (n > most) throw new Say("amount"); return n; };
const only = (o, keys) => { for (const k of Object.keys(o)) if (!keys.includes(k)) throw new Say("shape"); };

async function near(path, body) {
  const headers = { "X-API-Key": process.env.NEAR_KEY }; if (body) headers["content-type"] = "application/json";
  let r, j;
  try { r = await fetch(BASE + path, { method: body ? "POST" : "GET", headers, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20000), redirect: "error" }); j = await r.json(); }
  catch { throw new Say("unreachable", 502); }
  if (!r.ok) throw new Say(r.status === 404 ? "unknown" : r.status === 429 ? "busy" : r.status < 500 ? "refused" : "unreachable", r.status === 429 ? 429 : r.status < 500 ? 422 : 502);
  return j;
}
const quote = (o) => near("quote", { dry: false, slippageTolerance: 50, confidentiality: "advanced", originAsset: USDT, destinationAsset: USDT, deadline: new Date(Date.now() + o.life).toISOString(), ...o, life: undefined });
const inside = (old) => ({ depositType: "CONFIDENTIAL_INTENTS", refundType: "CONFIDENTIAL_INTENTS", refundTo: old, life: DAY });

const DO = {
  // Old wallet into the owner's own private balance.
  in(b) { only(b, ["old", "amount"]); const old = wallet(b.old); return quote({ swapType: "EXACT_INPUT", amount: String(units(b.amount, MOST)), depositType: "ORIGIN_CHAIN", refundType: "ORIGIN_CHAIN", refundTo: old, recipientType: "CONFIDENTIAL_INTENTS", recipient: old, life: DAY / 12 }); },
  // Private balance out to a wallet, as an exact amount.
  out(b) { only(b, ["old", "to", "amount"]); return quote({ ...inside(wallet(b.old)), swapType: "EXACT_OUTPUT", amount: String(units(b.amount, MOST)), recipientType: "DESTINATION_CHAIN", recipient: wallet(b.to) }); },
  // A little BNB, so the new wallet can pay its own network fees.
  gas(b) { only(b, ["old", "to"]); return quote({ ...inside(wallet(b.old)), swapType: "EXACT_INPUT", amount: String(GAS), destinationAsset: BNB, recipientType: "DESTINATION_CHAIN", recipient: wallet(b.to) }); },
  // Everything that's left, to one wallet.
  rest(b) { only(b, ["old", "to", "amount"]); return quote({ ...inside(wallet(b.old)), swapType: "EXACT_INPUT", amount: String(units(b.amount, MOST * 10n)), recipientType: "DESTINATION_CHAIN", recipient: wallet(b.to) }); },
  async intent(b) { only(b, ["old", "ticket"]); const j = await near("generate-intent", { type: "swap_transfer", standard: "erc191", signerId: wallet(b.old), depositAddress: ticket(b.ticket) }); return { payload: String(j.intent && j.intent.payload) }; },
  async submit(b) {
    only(b, ["payload", "signature"]); const payload = text(b.payload, /^\{[\x20-\x7e]{20,3000}\}$/, "payload"), signature = text(b.signature, /^secp256k1:[1-9A-HJ-NP-Za-km-z]{80,92}$/, "signature");
    const j = await near("submit-intent", { type: "swap_transfer", signedData: { standard: "erc191", payload, signature } }); return { ok: typeof j.intentHash === "string" };
  },
  async status(b) { only(b, ["ticket"]); const j = await near("status?depositAddress=" + ticket(b.ticket)); return { status: String(j.status).slice(0, 30) }; },
  // NEAR's current one-time code, needed to sign in. The sign-in uses the public contract's code, so it's read from an
  // unpaid public quote for a published test address.
  async salt(b) {
    only(b, []); if (salt && Date.now() - saltAt < 300000) return { salt };
    const t = "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed", q = await quote({ swapType: "EXACT_INPUT", amount: String(GAS), depositType: "INTENTS", refundType: "INTENTS", refundTo: t, recipientType: "DESTINATION_CHAIN", recipient: t, confidentiality: "public", life: DAY / 24 });
    const j = await near("generate-intent", { type: "swap_transfer", standard: "erc191", signerId: t, depositAddress: ticket(q.quote.depositAddress) }), p = JSON.parse(j.intent.payload), n = Buffer.from(p.nonce, "base64");
    if (p.verifying_contract !== "intents.near" || n.length !== 32 || n.subarray(0, 5).toString("hex") !== "5628f6c600") throw new Say("unreachable", 502);
    salt = n.subarray(5, 9).toString("hex"); saltAt = Date.now(); return { salt };
  },
};
function slow(ip) {
  const now = Date.now(); if (HITS.size > 5000) for (const [k, v] of HITS) if (now - v.at > WINDOW) HITS.delete(k);
  const h = HITS.get(ip); if (!h || now - h.at > WINDOW) { HITS.set(ip, { at: now, n: 1 }); return false; } return ++h.n > LIMIT;
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store"); res.setHeader("X-Content-Type-Options", "nosniff");
  try {
    if (req.method !== "POST") throw new Say("method", 405);
    let from = ""; try { from = new URL(req.headers.origin).host; } catch { /* no origin */ }
    if (!from || from !== req.headers.host || (req.headers["sec-fetch-site"] && req.headers["sec-fetch-site"] !== "same-origin")) throw new Say("origin", 403);
    if (!/^application\/json\b/.test(req.headers["content-type"] || "")) throw new Say("shape", 415);
    if (slow(String(req.headers["x-real-ip"] || "all"))) throw new Say("busy", 429);
    if (!process.env.NEAR_KEY) throw new Say("unreachable", 503);
    let b; try { b = req.body; } catch { throw new Say("shape"); }
    if (!b || typeof b !== "object" || Array.isArray(b) || typeof b.do !== "string" || !Object.prototype.hasOwnProperty.call(DO, b.do)) throw new Say("shape");
    const { do: what, ...rest } = b; res.status(200).json(await DO[what](rest));
  } catch (e) { res.status(e instanceof Say ? e.status : 500).json({ error: e instanceof Say ? e.message : "broken" }); }
};
