// Is the mover up? Uses an unpaid quote for a published test address. No money and nobody's wallet.
const near = require("./near.js");
let last = null, at = 0;
const call = (body) => new Promise((done) => { let code = 200; const out = { setHeader() {}, status(c) { code = c; return out; }, json(j) { done(code === 200 ? j : null); } }; near({ method: "POST", headers: { origin: "https://self", host: "self", "content-type": "application/json", "x-real-ip": "self" }, body }, out); });
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store"); if (req.method !== "GET") return res.status(405).json({ error: "method" });
  if (!last || Date.now() - at > 300000) {
    const [quote, code] = await Promise.all([call({ do: "gas", old: "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed", to: "0xfb6916095ca1df60bb79ce92ce3ea74c37c5d359" }), call({ do: "salt" })]);
    last = { private: Boolean(quote && quote.quote && quote.quoteRequest.confidentiality === "advanced"), code: code && code.salt }; at = Date.now();
  }
  res.status(200).json(last);
};
