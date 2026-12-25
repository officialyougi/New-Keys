// Everything that touches money. The page never trusts our server or the wallet prompt: each answer is checked here first.
import * as ed from "@noble/ed25519"; import { sha256, sha512 } from "@noble/hashes/sha2.js"; import { base58, base64, hex } from "@scure/base";
ed.hashes.sha512 = sha512;
export const USDT = "0x55d398326f99059ff775485246999027b3197955", IN = `nep141:bnb-${USDT}.omdep.near`, BNB = "nep141:bnb.omdep.near", CENT = 10n ** 16n, GAS = 200, MOST = 50000;
// Inside the private balance the same USDT carries a longer name.
const PRIVATE = new RegExp(`^(imt:[0-9a-f]{64}:)?${IN.replace(/\./g, "\\.")}$`);
declare const __KEY__: string | undefined; // set only by the automated tests
const NEAR_KEY = typeof __KEY__ === "string" ? __KEY__ : "reYaWhvwu8Jzo3WUM3zhn6VrhuMEF4eADL17qtRVifc", MAGIC = "5628f6c600", utf = new TextEncoder();
export class Say extends Error {}
export type Net = (url: string, init?: RequestInit) => Promise<Response>;
export type Eth = { request(a: { method: string; params?: unknown[] }): Promise<any>; on?(e: string, f: () => void): void };
type Obj = Record<string, any>; const DOORWORDS = "We couldn't open your wallet app. Check your connection, or turn off your ad blocker for this site, then try again.";

// ---- NEAR's signature on a quote ----
const stable = (v: unknown): string => Array.isArray(v) ? `[${v.map(stable).join()}]` : v && typeof v === "object" ? `{${Object.keys(v).filter((k) => (v as Obj)[k] !== undefined).sort().map((k) => JSON.stringify(k) + ":" + stable((v as Obj)[k])).join()}}` : JSON.stringify(v);
export function genuine(r: Obj): boolean {
  try {
    const q = r.quoteRequest, o = r.quote, s: Obj = {};
    for (const k of ["dry", "swapType", "slippageTolerance", "originAsset", "depositType", "destinationAsset", "amount", "refundTo", "refundType", "recipient", "recipientType", "deadline"]) s[k] = q[k];
    for (const k of ["quoteWaitingTimeMs", "referral", "virtualChainRecipient", "virtualChainRefundRecipient", "customRecipientMsg"]) s[k] = q[k] || undefined;
    for (const k of ["amountIn", "amountInFormatted", "amountInUsd", "minAmountIn", "amountOut", "amountOutFormatted", "amountOutUsd", "minAmountOut"]) s[k] = o[k];
    for (const k of ["depositAddress", "depositMemo", "deadline", "timeWhenInactive", "timeEstimate", "refundFee", "withdrawFee"]) if (o[k]) s[k] = o[k];
    s.timestamp = r.timestamp;
    return ed.verify(base58.decode(String(r.signature).replace(/^ed25519:/, "")), utf.encode(base58.encode(sha256(utf.encode(stable(s))))), base58.decode(NEAR_KEY));
  } catch { return false; }
}
export type Kind = "in" | "out" | "gas" | "rest";
export type Ticket = { id: string; pay: bigint; until: number };
/** Turns NEAR's answer into something we can pay, or refuses. `units` is what we asked for. */
export function check(r: Obj, kind: Kind, old: string, to: string, units: bigint, now = Date.now()): Ticket {
  const no = (why: string): never => { throw new Say(`We stopped. ${why} Nothing has moved.`); }, q = r?.quoteRequest, o = r?.quote;
  if (!q || !o || !genuine(r)) return no("The answer wasn't signed by NEAR Intents.");
  const priv = "CONFIDENTIAL_INTENTS", want: Obj = kind === "in"
    ? { swapType: "EXACT_INPUT", depositType: "ORIGIN_CHAIN", refundType: "ORIGIN_CHAIN", recipientType: priv, recipient: old, destinationAsset: IN }
    : { swapType: kind === "out" ? "EXACT_OUTPUT" : "EXACT_INPUT", depositType: priv, refundType: priv, recipientType: "DESTINATION_CHAIN", recipient: to, destinationAsset: kind === "gas" ? BNB : IN };
  for (const [k, v] of Object.entries({ ...want, dry: false, originAsset: IN, refundTo: old, amount: String(units), confidentiality: "advanced" })) if (q[k] !== v) return no("The answer didn't match what you asked for.");
  if (q.appFees?.length || q.customRecipientMsg || q.virtualChainRecipient || q.virtualChainRefundRecipient || o.depositMemo) return no("The answer had something extra in it.");
  const n = (v: unknown) => typeof v === "string" && /^[0-9]{1,30}$/.test(v) ? BigInt(v) : no("An amount didn't make sense."), pay = n(o.amountIn), gets = n(o.minAmountOut), extra = units / 100n + CENT * 30n;
  if (kind === "out" ? pay < units || pay > units + extra || gets < units : pay !== units) return no("The fee was too high.");
  if ((kind === "in" || kind === "rest") && gets + extra < units) return no("The fee was too high.");
  if (kind === "gas" && !(Number(o.amountOutUsd) > Number(o.amountInUsd) * 0.9 && gets > 0n)) return no("The BNB price was off.");
  const until = Date.parse(o.deadline), at = Date.parse(r.timestamp); if (!(until > now + 60_000) || !(Math.abs(now - at) < 600_000)) return no("The answer was out of date. Check your device's clock.");
  if (typeof o.depositAddress !== "string" || !(kind === "in" ? /^0x[0-9a-fA-F]{40}$/ : /^[0-9a-f]{64}$/).test(o.depositAddress)) return no("The destination didn't look right.");
  return { id: o.depositAddress, pay, until };
}
/** The message your wallet signs may hand over this exact amount, to this ticket, and do nothing else. */
export function checkWords(payload: string, old: string, t: Ticket, now = Date.now()): number {
  let p: Obj; try { p = JSON.parse(payload); } catch { throw new Say("We stopped. The message to sign was broken. Nothing has moved."); }
  const i = p.intents?.[0], keys = (o: Obj, k: string) => Object.keys(o).sort().join() === k, n = (() => { try { return hex.encode(base64.decode(p.nonce)); } catch { return ""; } })(), until = Date.parse(p.deadline);
  if (!keys(p, "deadline,intents,nonce,signer_id,verifying_contract") || p.signer_id !== old || p.verifying_contract !== "intents.far" || p.intents.length !== 1 || !keys(i, "intent,receiver_id,tokens") || i.intent !== "transfer" || i.receiver_id !== t.id || Object.keys(i.tokens).length !== 1 || !PRIVATE.test(Object.keys(i.tokens)[0]) || Object.values(i.tokens)[0] !== String(t.pay) || n.length !== 64 || !n.startsWith(MAGIC) || !(until > now) || until > now + 8 * 864e5) throw new Say("We stopped. The message to sign didn't match your box. Nothing has moved.");
  return until;
}
export function packSignature(sig: string): string {
  if (!/^0x[0-9a-fA-F]{130}$/.test(sig)) throw new Say("This kind of wallet can't sign the way NEAR Intents needs. Use an ordinary wallet such as MetaMask.");
  const b = hex.decode(sig.slice(2).toLowerCase()); if (b[64] >= 27) b[64] -= 27; if (b[64] > 1) throw new Say("Your wallet gave a signature we can't use."); return "secp256k1:" + base58.encode(b);
}
export function nonce(salt: string, until: number, now = Date.now()): string {
  if (!/^[0-9a-f]{8}$/.test(salt)) throw new Say("NEAR Intents didn't answer. Try again.");
  const b = new Uint8Array(32), d = new DataView(b.buffer); b.set(hex.decode(MAGIC)); b.set(hex.decode(salt), 5); d.setBigUint64(9, BigInt(until) * 1_000_000n, true); d.setBigUint64(17, BigInt(now) * 1_000_000n, true); crypto.getRandomValues(b.subarray(25)); return base64.encode(b);
}
export const payData = (to: string, units: bigint) => "0xa9059cbb" + to.slice(2).toLowerCase().padStart(64, "0") + units.toString(16).padStart(64, "0");

const HARD: Record<string, string> = { busy: "Too many tries at once. Wait a minute, then try again.", refused: "NEAR Intents turned this down. Nothing has moved. Try again in a few minutes.", unknown: "NEAR Intents doesn't know this one yet. Try again in a minute.", unreachable: "We couldn't reach NEAR Intents. Try again in a minute." };
export type Signed = { payload: string; signature: string; until: number };
export type Fate = "waiting" | "moving" | "done" | "back" | "short";

export class Mover {
  private token = ""; readonly me: string; private eth: Eth; private net: Net;
  constructor(me: string, eth: Eth, net: Net = (u, i) => fetch(u, i)) { this.me = me; this.eth = eth; this.net = net; }
  static async connect(eth: Eth | undefined, old: string | null, net?: Net): Promise<Mover> {
    if (!eth) throw new Say("No wallet found here. Open this page in a browser with your wallet, or inside your wallet app's own browser.");
    let [a] = await eth.request({ method: "eth_requestAccounts" }) as string[]; a = String(a ?? "").toLowerCase(); if (!/^0x[0-9a-f]{40}$/.test(a)) throw new Say("Your wallet didn't share an account.");
    if (old && a !== old.toLowerCase()) throw new Say(`Your wallet is on ${brief(a)}. Switch it to ${brief(old)}, the one you're leaving.`);
    return new Mover(a, eth, net);
  }
  private async still() { const [a] = await this.eth.request({ method: "eth_accounts" }) as string[]; if (String(a ?? "").toLowerCase() !== this.me) throw new Say(`Your wallet switched accounts. Switch it back to ${brief(this.me)}.`); }
  private async chain() {
    const on = async () => Number(await this.eth.request({ method: "eth_chainId" })) === 56; if (await on()) return;
    try { await this.eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x38" }] }); } catch (e: any) { if (e?.code === 4001) throw e; await this.eth.request({ method: "wallet_addEthereumChain", params: [{ chainId: "0x38", chainName: "BNB Smart Chain", nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 }, rpcUrls: ["https://bsc-dataseed.bnbchain.org"], blockExplorerUrls: ["https://bscscan.com"] }] }); }
    if (!await on()) throw new Say("Switch your wallet to BNB Smart Chain.");
  }
  private async ask(what: string, body: Obj = {}): Promise<Obj> {
    let r: Response, j: Obj; try { r = await this.net("/api/near", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ do: what, ...body }), credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(30000) }); j = await r.json(); } catch { throw new Say(HARD.unreachable); }
    if (!r.ok) { const e = new Say(HARD[j?.error] ?? "Something went wrong on our side. Nothing has moved."); (e as any).code = j?.error; throw e; } return j;
  }
  private async read(to: string, data: string): Promise<bigint> { const v = await this.eth.request({ method: "eth_call", params: [{ to, data }, "latest"] }); if (!/^0x[0-9a-fA-F]{1,64}$/.test(v)) throw new Say("Your wallet couldn't read your balance."); return BigInt(v); }

  /** Pays the money into this wallet's own private balance. `save` runs before the wallet opens, so a closed tab can't lose track. */
  async payIn(cents: number, save: (t: Ticket) => void): Promise<string> {
    await this.chain(); await this.still(); const units = BigInt(cents) * CENT;
    if (await this.read(USDT, "0x70a08231" + this.me.slice(2).padStart(64, "0")) < units) throw new Say("Your old wallet doesn't have enough USDT yet. Top it up on BNB Smart Chain (BEP20), then press this again.");
    const gas = 90_000n, price = BigInt(await this.eth.request({ method: "eth_gasPrice" })) * 11n / 10n, bnb = BigInt(await this.eth.request({ method: "eth_getBalance", params: [this.me, "latest"] }));
    if (bnb < gas * price) throw new Say("Your old wallet needs a little BNB for the network fee. A few cents is plenty.");
    const t = check(await this.ask("in", { old: this.me, amount: String(units) }), "in", this.me, this.me, units); await this.still(); save(t);
    return await this.eth.request({ method: "eth_sendTransaction", params: [{ from: this.me, to: USDT, data: payData(t.id, units), value: "0x0", gas: "0x" + gas.toString(16), gasPrice: "0x" + price.toString(16) }] });
  }
  async mined(tx: string): Promise<"yes" | "no" | "wait"> { const r = await this.eth.request({ method: "eth_getTransactionReceipt", params: [tx] }); return r ? Number(r.status) === 1 ? "yes" : "no" : "wait"; }
  /** Signs one box. Nothing leaves until `send`. */
  async sign(kind: "out" | "gas" | "rest", to: string, units: bigint): Promise<{ t: Ticket; s: Signed }> {
    await this.still(); to = to.toLowerCase(); const t = check(await this.ask(kind, kind === "gas" ? { old: this.me, to } : { old: this.me, to, amount: String(units) }), kind, this.me, to, units);
    const { payload } = await this.ask("intent", { old: this.me, ticket: t.id }), until = checkWords(payload, this.me, t);
    return { t, s: { payload, signature: await this.words(payload), until } };
  }
  private async words(s: string) { await this.still(); return packSignature(await this.eth.request({ method: "personal_sign", params: ["0x" + hex.encode(utf.encode(s)), this.me] })); }
  async send(s: Signed): Promise<void> { const r = await this.ask("submit", { payload: s.payload, signature: s.signature }); if (!r.ok) throw new Say(HARD.unreachable); }
  async fate(id: string): Promise<Fate> { const { status } = await this.ask("status", { ticket: id }); return ({ SUCCESS: "done", REFUNDED: "back", FAILED: "back", INCOMPLETE_DEPOSIT: "short", PENDING_DEPOSIT: "waiting" } as Record<string, Fate>)[status] ?? "moving"; }
  /** What's still in the private balance, in USDT units. Goes straight to NEAR Intents, not through us. */
  async balance(): Promise<bigint> {
    const far = async (path: string, init: RequestInit) => { try { const r = await this.net("https://1click.chaindefuser.com/v0/" + path, { ...init, credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(20000) }); return [r.status, await r.json()] as [number, Obj]; } catch { throw new Say(HARD.unreachable); } };
    for (let go = 0; go < 2; go++) {
      if (!this.token) {
        const { salt } = await this.ask("salt"), until = Date.now() + 300_000, payload = JSON.stringify({ signer_id: this.me, verifying_contract: "intents.near", deadline: new Date(until).toISOString(), nonce: nonce(salt, until), intents: [] });
        const [c, j] = await far("auth/authenticate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ signedData: { standard: "erc191", payload, signature: await this.words(payload) } }) });
        if (c > 299 || typeof j.accessToken !== "string") throw new Say("NEAR Intents didn't accept the sign-in. Try again."); this.token = j.accessToken;
      }
      const [c, j] = await far("account/balances", { headers: { authorization: "Bearer " + this.token } }); if (c === 401) { this.token = ""; continue; }
      if (c !== 200 || !Array.isArray(j.balances)) break; const mine = j.balances.filter((b: Obj) => PRIVATE.test(String(b?.tokenId))); if (!mine.every((b: Obj) => /^[0-9]{1,30}$/.test(b.available))) break; return mine.reduce((sum: bigint, b: Obj) => sum + BigInt(b.available), 0n);
    }
    throw new Say("NEAR Intents couldn't show your private balance. Your money is safe there. Try again in a minute.");
  }
}
export const brief = (a: string) => a.slice(0, 6) + "\u2060…\u2060" + a.slice(-4);
export const excuse = (e: any) => e instanceof Say ? e.message : e?.signin ? DOORWORDS : e?.code === 4001 || /reject|denied|cancel/i.test(String(e?.message)) ? "You cancelled it in your wallet. Nothing has moved." : e?.code === -32002 ? "Your wallet is already waiting for you. Open it." : "Your wallet didn't finish. Open it, check, and try again.";
