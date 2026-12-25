import { h, Fragment } from "preact"; import { useEffect, useRef, useState } from "preact/hooks";
import { House, Hills, Small, Van, type Tag } from "./art"; import { HOUR, plan, random } from "./move";
export const EXAMPLE: Tag[] = [{ name: "USDT", value: "$3,100" }, { name: "BNB", value: "$1,210" }, { name: "ETH", value: "$402" }, { name: "CAKE", value: "$100" }];
export const usd = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: c % 100 ? 2 : 0 });
type Phase = "shut" | "open" | "packed" | "drive" | "street" | "guess"; const N = 15;
const SAY: Record<Phase, [string, string, string?]> = {
  shut: ["Move out without telling anyone", "Your wallet is a house with glass walls. Pack up quietly and take your money to an address nobody has.", "Look inside"],
  open: ["Every room is on show", "Your address is the only ticket a stranger needs. A wallet has no curtains, so the way out is to leave.", "Start packing"],
  packed: ["Nothing with your name on it", "We split your money into everyday amounts and send them at odd hours, so no box stands out.", "Send the van"],
  drive: ["Nothing with your name on it", "We split your money into everyday amounts and send them at odd hours, so no box stands out."],
  street: ["Which one is home?", "You live on this street now. Tap the house you think is yours."], guess: ["", "", ""] };

export function Landing({ go }: { go: () => void }) {
  const [ph, set] = useState<Phase>("shut"), [pick, setPick] = useState(-1), home = useRef(Math.floor(random() * N)), head = useRef<HTMLHeadingElement>(null), first = useRef(true);
  useEffect(() => { if (ph === "drive") { const t = setTimeout(() => set("street"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 2300); return () => clearTimeout(t); } }, [ph]);
  useEffect(() => { if (first.current) { first.current = false; return; } if (ph !== "drive") head.current?.focus({ preventScroll: true }); }, [ph]);
  const won = pick === home.current, [t, p, b] = ph === "guess" ? (won ? ["Lucky guess", `You had 1 chance in ${N}, and nothing on the street told you which. A snoop is guessing too.`, "Plan my move"] : ["Not that one", `Yours is the one with the lights on. You lived there and still couldn't tell.`, "Plan my move"]) : SAY[ph];
  const next = () => { if (ph === "shut") set("open"); else if (ph === "open") set("packed"); else if (ph === "packed") set("drive"); else if (ph === "guess") go(); };
  const street = ph === "street" || ph === "guess";
  return <><header class="bar"><a class="logo" href="#">New Keys</a><button class="btn small" onClick={go}>Plan my move</button></header>
    <main><section class={"stage p-" + ph}><Hills />
      <div class="say"><h1 ref={head} tabIndex={-1}>{t}</h1><p>{p}</p>{b && <button class="btn big" onClick={next}>{b}</button>}{ph === "guess" && <button class="plain" onClick={() => { home.current = Math.floor(random() * N); setPick(-1); set("shut"); }}>Start again</button>}</div>
      {!street && <div class="plot"><House tags={EXAMPLE} state={ph === "shut" ? "shut" : ph === "open" ? "open" : ph === "packed" ? "packed" : "empty"} /></div>}
      {(ph === "packed" || ph === "drive") && <div class="vanbox"><Van /></div>}
      {street && <div class="street">{Array.from({ length: N }, (_, i) => <button style={{ "--i": i }} disabled={ph === "guess"} class={ph === "guess" ? (i === home.current ? "home" : i === pick ? "miss" : "") : ""} aria-label={`House ${i + 1}`} onClick={() => { setPick(i); set("guess"); }}><Small lit={ph === "guess" && i === home.current} /></button>)}</div>}
      <p class="note">Example wallet and an example street.</p></section>
      <Clues /><section class="doors"><div class="wrap two"><h2>What we can't hide</h2><ul><li><b>Your past.</b> Your old wallet stays public, with everything it ever did.</li><li><b>That you left.</b> Anyone watching sees money go into the private service.</li><li><b>You, from the movers.</b> NEAR Intents carries your money and can see both ends. Our server passes your request to them. It doesn't keep a copy.</li><li><b>An empty street.</b> When few people are moving, you're easier to spot.</li><li><b>A slip of your own.</b> Send one payment between the two wallets and they're linked forever.</li></ul></div></section>
      <section class="end"><h2>See what the neighbours see</h2><p>Paste your address and walk past your own windows. It's free, and you don't connect anything. When you're ready, move $10 to $500 of USDT at a time.</p><button class="btn big" onClick={go}>Look at my wallet</button></section></main></>;
}
// For the drawing only: pick a plan whose boxes sit far enough apart to read.
function roomy() { let p = plan(481200, 3, 0); for (let n = 0; n < 9000 && (p.boxes.length < 4 || p.boxes.some((b, i) => i && b.at - p.boxes[i - 1].at < 8.5 * HOUR)); n++) p = plan(481200, 3, 0); return p; }
function Clues() {
  const [ours, setOurs] = useState(false), p = useRef(roomy()), span = 72 * HOUR;
  const dots = ours ? p.current.boxes.map((b) => [b.at / span, b.cents]) : [[0.012, 480900]];
  return <section class="clues"><div class="wrap"><h2>The amount gives you away</h2><p class="lead">A nosy neighbour sees $4,812 leave your wallet. All they have to do is wait for $4,812 to turn up somewhere else.</p>
    <div class="pick" role="group" aria-label="Compare"><button aria-pressed={!ours} onClick={() => setOurs(false)}>Just sending it</button><button aria-pressed={ours} onClick={() => setOurs(true)}>With New Keys</button></div>
    <div class={"rail" + (ours ? " ours" : "")}><div class="leave"><b>$4,812</b> leaves</div><div class="line">{dots.map(([x, c], i) => <span class="drop" key={(ours ? "o" : "n") + i} style={{ left: `${4 + x * 90}%`, "--i": i }}><i style={{ height: `${30 + Math.sqrt(c / 480900) * 150}px` }} /><b>{usd(c)}</b></span>)}</div><div class="days"><span>Day 1</span><span>Day 2</span><span>Day 3</span></div></div>
    <p class="verdict" aria-live="polite">{ours ? `${p.current.boxes.length} ordinary amounts, spread over three days, and they don't add up to $4,812. ${usd(p.current.left)} stays private for later.` : "Almost the same amount, minutes later. That's you."}</p></div></section>;
}
