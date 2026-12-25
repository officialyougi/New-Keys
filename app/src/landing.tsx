import { Logo } from "./logo";
import { h, Fragment } from "preact"; import { useEffect, useRef, useState } from "preact/hooks";
import { Box, House, Hills, Small, Van, type Tag } from "./art"; import { HOUR, plan, random } from "./move";
export const EXAMPLE: Tag[] = [{ name: "USDT", value: "$3,100" }, { name: "BNB", value: "$1,210" }, { name: "ETH", value: "$402" }, { name: "CAKE", value: "$100" }];
export const usd = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: c % 100 ? 2 : 0 });
type Phase = "shut" | "open" | "packed" | "drive" | "street" | "guess"; const N = 15;
const SAY: Record<Phase, [string, string, string?]> = {
  shut: ["Everyone can see inside your wallet", "If someone knows your crypto address, they can see every coin you own. New Keys moves your money to a wallet they don't know about.", "Show me what they see"],
  open: ["Hi, this is all your stuff", "Your ex can see it. Your boss can see it. That guy from the group chat is looking right now.", "Get me out of here"],
  packed: ["All packed", "Plain boxes. Boring amounts. Odd hours. Nothing that says it's you.", "Send the van"],
  drive: ["All packed", "Plain boxes. Boring amounts. Odd hours. Nothing that says it's you."],
  street: ["Now find your house", "You moved in here somewhere. Tap the one you think is yours."], guess: ["", "", ""] };

export function Landing({ go }: { go: () => void }) {
  const [ph, set] = useState<Phase>("shut"), [pick, setPick] = useState(-1), home = useRef(Math.floor(random() * N)), head = useRef<HTMLHeadingElement>(null), first = useRef(true);
  useEffect(() => { if (ph === "drive") { const t = setTimeout(() => set("street"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 2300); return () => clearTimeout(t); } }, [ph]);
  useEffect(() => { if (first.current) { first.current = false; return; } if (ph !== "drive") head.current?.focus({ preventScroll: true }); }, [ph]);
  const won = pick === home.current, [t, p, b] = ph === "guess" ? (won ? ["Okay, lucky", `That was 1 in ${N}. A snoop has to guess too.`, "Move my money"] : ["Nope!", `Yours has the lights on. You live there and even you couldn't tell.`, "Move my money"]) : SAY[ph];
  const next = () => { if (ph === "shut") set("open"); else if (ph === "open") set("packed"); else if (ph === "packed") set("drive"); else if (ph === "guess") go(); };
  const street = ph === "street" || ph === "guess";
  return <><header class="bar"><a class="logo" href="#"><Logo /></a><button class="btn small" onClick={go}>Move my money</button></header>
    <main><section class={"stage p-" + ph}><Hills />
      <div class="say"><h1 ref={head} tabIndex={-1}>{t}</h1><p>{p}</p>{b && <button class="btn big" onClick={next}>{b}</button>}{ph === "guess" && <button class="plain" onClick={() => { home.current = Math.floor(random() * N); setPick(-1); set("shut"); }}>Start again</button>}</div>
      {!street && <div class="plot"><House tags={EXAMPLE} state={ph === "shut" ? "shut" : ph === "open" ? "open" : ph === "packed" ? "packed" : "empty"} /></div>}
      {(ph === "packed" || ph === "drive") && <div class="vanbox"><Van /></div>}
      {street && <div class="street">{Array.from({ length: N }, (_, i) => <button style={{ "--i": i }} disabled={ph === "guess"} class={ph === "guess" ? (i === home.current ? "home" : i === pick ? "miss" : "") : ""} aria-label={`House ${i + 1}`} onClick={() => { setPick(i); set("guess"); }}><Small lit={ph === "guess" && i === home.current} /></button>)}</div>}
      <p class="note">Example wallet and an example street.</p></section>
      <Clues />
      <section class="how"><div class="wrap"><h2>Moving day, in three</h2><ol><li><div class="shot"><Small lit /></div><h3>Peek</h3><p>Paste your address. See what everyone else sees.</p></li><li><div class="shot"><Van /></div><h3>Load up</h3><p>Make one payment into the van. Only you can open it.</p></li><li><div class="shot"><svg viewBox="0 0 150 110" aria-hidden="true"><Box x={8} y={52} s={1.05} /><Box x={78} y={52} s={1.05} /><Box x={44} y={4} s={1.05} /></svg></div><h3>Unpack</h3><p>Send the boxes to your new wallet, one at a time, over a few days.</p></li></ol></div></section>
      <section class="doors"><div class="wrap two"><h2>We're movers, not magicians</h2><ul><li>Your old wallet stays public. We can't rub it out.</li><li>People can see that you left, and that you hired a mover.</li><li>NEAR Intents drives the van, so they see both houses. Our server passes them the note, then forgets it.</li><li>The busier the street, the better you blend in. On a quiet week, a sharp snoop could still work it out.</li><li>Never send money between the two wallets yourself. One slip and everyone knows.</li></ul></div></section>
      <section class="end"><h2>Go on, peek at yours</h2><p>It's free and takes ten seconds. If you don't like what you see, move $5 to $500 of USDT at a time.</p><button class="btn big" onClick={go}>Peek inside my wallet</button></section></main></>;
}
// For the drawing only: pick a plan whose boxes sit far enough apart to read.
function roomy() { let p = plan(481200, 3, 0); for (let n = 0; n < 9000 && (p.boxes.length < 4 || p.boxes.some((b, i) => i && b.at - p.boxes[i - 1].at < 8.5 * HOUR)); n++) p = plan(481200, 3, 0); return p; }
function Clues() {
  const [ours, setOurs] = useState(false), p = useRef(roomy()), span = 72 * HOUR;
  const dots = ours ? p.current.boxes.map((b) => [b.at / span, b.cents]) : [[0.012, 480900]];
  return <section class="clues"><div class="wrap"><h2>Why not just send it?</h2><p class="lead">Because $4,812 leaves one wallet, and guess what turns up in another.</p>
    <div class="pick" role="group" aria-label="Compare"><button aria-pressed={!ours} onClick={() => setOurs(false)}>Just sending it</button><button aria-pressed={ours} onClick={() => setOurs(true)}>With New Keys</button></div>
    <div class={"rail" + (ours ? " ours" : "")}><div class="leave"><b>$4,812</b> leaves</div><div class="line">{dots.map(([x, c], i) => <span class="drop" key={(ours ? "o" : "n") + i} style={{ left: `${4 + x * 90}%`, "--i": i }}><i style={{ height: `${30 + Math.sqrt(c / 480900) * 150}px` }} /><b>{usd(c)}</b></span>)}</div><div class="days"><span>Day 1</span><span>Day 2</span><span>Day 3</span></div></div>
    <p class="verdict" aria-live="polite">{ours ? `${p.current.boxes.length} boring boxes over three days. They don't even add up. (${usd(p.current.left)} is still in the van, for later.)` : "Same money, minutes later. Gosh, who could that be?"}</p></div></section>;
}
