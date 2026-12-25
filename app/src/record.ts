// The move is remembered on this device only, so it survives a closed tab. It names both wallets, so people can delete it.
import type { Signed } from "./mover";
export type BoxState = "wait" | "sent" | "done";
export type Box = { gas: boolean; cents: number; at: number; s: BoxState; id?: string; signed?: Signed; note?: string };
export type Rec = { v: 1; old: string; to: string; cents: number; t0: number; days: number; paid: boolean; pay?: { id: string; at: number; tx?: string }; boxes: Box[] };
const KEY = "newkeys.move", A = /^0x[0-9a-f]{40}$/;
export function load(): Rec | null {
  try { const r = JSON.parse(localStorage.getItem(KEY) ?? "null"); return r?.v === 1 && A.test(r.old) && A.test(r.to) && r.old !== r.to && Array.isArray(r.boxes) && r.boxes.length < 12 && r.boxes.every((b: Box) => Number.isSafeInteger(b.cents) && b.cents > 0 && Number.isFinite(b.at) && ["wait", "sent", "done"].includes(b.s)) ? r : null; } catch { return null; }
}
export function save(r: Rec): boolean { try { const s = JSON.stringify(r); localStorage.setItem(KEY, s); return localStorage.getItem(KEY) === s; } catch { return false; } }
export function forget() { try { localStorage.removeItem(KEY); } catch { /* nothing kept */ } }
export function reminders(r: Rec): string {
  const z = (t: number) => new Date(t).toISOString().replace(/[-:]|\.\d+/g, "");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//reminder//EN", ...r.boxes.filter((b) => b.s === "wait").flatMap((b, i) => ["BEGIN:VEVENT", `UID:${z(b.at)}-${i}@reminder`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(b.at)}`, `DTEND:${z(b.at + 600000)}`, "SUMMARY:Reminder", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Reminder", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT"]), "END:VCALENDAR", ""].join("\r\n");
}
