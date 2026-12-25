// Reads public information straight from BNB Chain. No server of ours is involved.
export const RPC = "https://bsc-dataseed.bnbchain.org", PRICES = "https://1click.chaindefuser.com/v0/tokens";
export const TOKENS = [
  ["USDT", "0x55d398326f99059fF775485246999027B3197955"], ["USDC", "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d"], ["ETH", "0x2170Ed0880ac9A755fd29B2688956BD959F933F8"],
  ["BTCB", "0x7130d2A12B9BCbFAe4f2634d864A1Ee1Ce3Ead9c"], ["CAKE", "0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82"], ["FDUSD", "0xc5f0f7b66764F6ec8C8Dff7BA683102295E16409"]] as const;
export const DOORS = [["Permit2", "0x000000000022D473030F116dDEE9F6B43aC78BA3"], ["PancakeSwap", "0x10ED43C718714eb63d5aA57B78B54704E256024E"], ["PancakeSwap Smart Router", "0x13f4EA83D0bd40E75C8222255bc855a974568Dd4"], ["1inch", "0x111111125421cA6dc452d289314280a0f8842A65"]] as const;
export type Item = { name: string; amount: number; cents: number | null };
export type House = { items: Item[]; cents: number; sent: number; doors: { token: string; app: string }[]; contract: boolean; example?: boolean };
export type Net = (url: string, init?: RequestInit) => Promise<Response>;

const pad = (a: string) => a.slice(2).toLowerCase().padStart(64, "0");
const big = (v: unknown): bigint => { if (typeof v !== "string" || !/^0x[0-9a-fA-F]{1,64}$/.test(v)) throw new Error("bad answer"); return BigInt(v); };
async function json(net: Net, url: string, init?: RequestInit): Promise<unknown> {
  const r = await net(url, { ...init, signal: AbortSignal.timeout(12000), credentials: "omit", referrerPolicy: "no-referrer" });
  if (!r.ok) throw new Error("http"); return r.json();
}
async function batch(net: Net, calls: [string, unknown[]][]): Promise<unknown[]> {
  const r = await json(net, RPC, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(calls.map(([method, params], id) => ({ jsonrpc: "2.0", id, method, params }))) });
  if (!Array.isArray(r) || r.length !== calls.length) throw new Error("bad answer");
  const out: unknown[] = Array(calls.length);
  for (const x of r) if (x && Number.isInteger(x.id) && x.id >= 0 && x.id < calls.length) out[x.id] = x.result;
  return out;
}
async function prices(net: Net): Promise<Record<string, number>> {
  const p: Record<string, number> = {}, want: Record<string, string> = { BNB: "BNB", USDT: "USDT", USDC: "USDC", ETH: "ETH", BTC: "BTCB" };
  try { for (const t of await json(net, PRICES) as { symbol?: string; price?: number }[]) if (t?.symbol && Object.hasOwn(want, t.symbol) && typeof t.price === "number" && t.price > 0 && isFinite(t.price)) p[want[t.symbol]] ??= t.price; } catch { /* amounts still show without prices */ }
  return p;
}
export async function look(address: string, net: Net = (u, i) => fetch(u, i)): Promise<House> {
  const calls: [string, unknown[]][] = [["eth_chainId", []], ["eth_getBalance", [address, "latest"]], ["eth_getTransactionCount", [address, "latest"]], ["eth_getCode", [address, "latest"]]];
  for (const [, t] of TOKENS) calls.push(["eth_call", [{ to: t, data: "0x70a08231" + pad(address) }, "latest"]]);
  for (const [, t] of TOKENS) for (const [, s] of DOORS) calls.push(["eth_call", [{ to: t, data: "0xdd62ed3e" + pad(address) + pad(s) }, "latest"]]);
  const [r, p] = await Promise.all([batch(net, calls), prices(net)]);
  if (big(r[0]) !== 56n) throw new Error("wrong chain");
  const items: Item[] = [], add = (name: string, wei: bigint) => { if (wei > 0n) { const amount = Number(wei) / 1e18; items.push({ name, amount, cents: p[name] ? Math.round(amount * p[name] * 100) : null }); } };
  add("BNB", big(r[1])); TOKENS.forEach(([n], i) => add(n, big(r[4 + i])));
  const doors: House["doors"] = [], base = 4 + TOKENS.length;
  TOKENS.forEach(([token], i) => DOORS.forEach(([app], j) => { if (big(r[base + i * DOORS.length + j]) > 0n) doors.push({ token, app }); }));
  items.sort((a, b) => (b.cents ?? 0) - (a.cents ?? 0));
  // 0xef0100… is an ordinary wallet with an upgrade switched on, not a contract.
  const code = String(r[3]);
  return { items, doors, cents: items.reduce((s, i) => s + (i.cents ?? 0), 0), sent: Number(big(r[2])), contract: code.length > 2 && !code.startsWith("0xef0100") };
}
export const fresh = (h: House) => !h.sent && !h.items.length && !h.doors.length && !h.contract;
