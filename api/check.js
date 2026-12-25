// Says whether private moves are switched on. Asks for trial prices only: no money, no addresses of anyone's.
const API = "https://1click.chaindefuser.com/v0/quote", USDT = "nep141:bnb-0x55d398326f99059ff775485246999027b3197955.omdep.near";
const A = "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed", B = "0xfb6916095ca1df60bb79ce92ce3ea74c37c5d359"; // published test addresses
let last = null, at = 0;
async function ask(change) {
  const body = { dry: true, swapType: "EXACT_INPUT", slippageTolerance: 100, originAsset: USDT, depositType: "ORIGIN_CHAIN", destinationAsset: USDT, amount: "20000000000000000000", refundTo: A, refundType: "ORIGIN_CHAIN", recipient: A, recipientType: "DESTINATION_CHAIN", deadline: new Date(Date.now() + 36e5).toISOString(), ...change };
  try {
    const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json", "X-API-Key": process.env.NEAR_KEY }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
    const j = await r.json(), q = j && j.quote;
    return q ? { ok: true, arrives: String(q.amountOutFormatted), seconds: Number(q.timeEstimate) } : { ok: false, code: r.status, why: String(j && j.message).replace(/[^\w .,:'()-]/g, "").slice(0, 160) };
  } catch { return { ok: false, code: 0, why: "no answer" }; }
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ error: "method" });
  if (!process.env.NEAR_KEY) return res.status(200).json({ key: false });
  if (!last || Date.now() - at > 60000) {
    const inside = { depositType: "CONFIDENTIAL_INTENTS", refundType: "CONFIDENTIAL_INTENTS", recipient: B };
    const [plain, goingIn, basic, advanced, exact, straight] = await Promise.all([ask({}), ask({ recipientType: "CONFIDENTIAL_INTENTS", confidentiality: "basic" }), ask({ ...inside, confidentiality: "basic" }), ask({ ...inside, confidentiality: "advanced" }), ask({ ...inside, confidentiality: "advanced", swapType: "EXACT_OUTPUT" }), ask({ recipient: B, confidentiality: "advanced" })]);
    last = { key: true, plain, goingIn, comingOut: { basic, advanced, exact }, straight }; at = Date.now();
  }
  res.status(200).json(last);
};
