import { keccak_256 } from "@noble/hashes/sha3.js";

// ---- addresses ----
export type AddressCheck = "ok" | "shape" | "typo" | "zero";
export function checkAddress(raw: string): AddressCheck {
  const a = raw.trim();
  if (!/^0x[0-9a-fA-F]{40}$/.test(a)) return "shape";
  const hex = a.slice(2), low = hex.toLowerCase();
  if (/^0+$/.test(hex)) return "zero";
  if (hex === low || hex === hex.toUpperCase()) return "ok"; // no checksum to test
  const h = keccak_256(new TextEncoder().encode(low));
  for (let i = 0; i < 40; i++) {
    const nib = i % 2 ? h[i >> 1] & 15 : h[i >> 1] >> 4;
    if ((nib >= 8 ? low[i].toUpperCase() : low[i]) !== hex[i]) return "typo";
  }
  return "ok";
}
export const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

// ---- the plan ----
export const SIZES = [1000000, 500000, 200000, 100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100] as const; // cents
export const MIN = 300, MAX_BOXES = 6, HOUR = 3_600_000;
export type Move = { cents: number; at: number };
export type Plan = { boxes: Move[]; left: number };
export type Rand = () => number;
export const random: Rand = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;

export function plan(total: number, days: number, start: number, rnd: Rand = random): Plan {
  if (!Number.isSafeInteger(total) || total < MIN) throw new Error("too small");
  if (![1, 3, 7].includes(days)) throw new Error("days");
  // Something always stays behind, so the boxes never add up to what left the old wallet.
  const aim = total * (0.75 + rnd() * 0.17), sizes: number[] = [];
  let sum = 0;
  while (sizes.length < MAX_BOXES) {
    const fit = SIZES.filter((s) => sum + s <= aim && s >= total / 100 && s <= Math.max(1000, total * 0.3));
    if (!fit.length) break;
    const s = fit[sizes.length && fit.length > 1 && rnd() < 0.4 ? 1 : 0];
    sizes.push(s); sum += s;
  }
  // Random times across the window, at least an hour after the start and an hour apart.
  const span = days * 24 * HOUR, gap = HOUR, free = span - gap * (sizes.length + 1);
  const cuts = sizes.map(() => rnd() * free).sort((a, b) => a - b);
  for (let i = sizes.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [sizes[i], sizes[j]] = [sizes[j], sizes[i]]; }
  return { boxes: sizes.map((cents, i) => ({ cents, at: Math.round(start + gap * (i + 1) + cuts[i]) })), left: total - sum };
}

/** A first small box of BNB, so the new wallet can pay its own fees. Sending it BNB yourself would link the two. */
export function withGas(p: Plan, start: number, gas: number, rnd: Rand = random): Move { return { cents: gas, at: Math.round(start + HOUR + rnd() * Math.max(0, p.boxes[0].at - start - HOUR)) }; }

// ---- the snoop: what somebody watching the public ledger would try ----
export type Clue = "amount" | "sum" | "fast";
const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(a, b) * 0.015;
export function snoop(out: Move, back: Move[]): Clue[] {
  const c: Clue[] = [];
  if (back.some((b) => near(b.cents, out.cents))) c.push("amount");
  let hit = false;
  for (let m = 1; m < 1 << back.length && !hit; m++) {
    if ((m & (m - 1)) === 0) continue; // one box alone is the "amount" clue
    let s = 0; for (let i = 0; i < back.length; i++) if (m >> i & 1) s += back[i].cents;
    hit = near(s, out.cents);
  }
  if (hit) c.push("sum");
  if (back.some((b) => b.at - out.at < HOUR)) c.push("fast");
  return c;
}
