// Asks for unpaid quotes for a published test address, to check the shape of the answers. No money, no real wallets.
const near = require("./near.js");
let last = null;
const call = (body) => new Promise((done) => { const out = { code: 200, setHeader() {}, status(c) { out.code = c; return out; }, json(j) { done({ code: out.code, j }); } }; near({ method: "POST", headers: { origin: "https://x", host: "x", "content-type": "application/json", "x-real-ip": "check" }, body }, out); });
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store"); if (last) return res.status(200).json(last);
  const old = "0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed", to = "0xfb6916095ca1df60bb79ce92ce3ea74c37c5d359", amount = "20000000000000000000", r = {};
  r.in = await call({ do: "in", old, amount }); r.out = await call({ do: "out", old, to, amount }); r.gas = await call({ do: "gas", old, to }); r.rest = await call({ do: "rest", old, to: old, amount });
  if (r.out.code === 200) { const ticket = r.out.j.quote.depositAddress; r.intent = await call({ do: "intent", old, ticket }); r.status = await call({ do: "status", ticket }); }
  if (r.in.code === 200) r.statusIn = await call({ do: "status", ticket: r.in.j.quote.depositAddress });
  r.salt = await call({ do: "salt" }); last = r; res.status(200).json(r);
};
