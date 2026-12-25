![New-Keys](app/brand/share.png)

# New Keys

Move out without telling anyone. If people know your wallet, they can see everything in it. New Keys shows you what they see, then moves you to a wallet they don't know.

## How a move works

1. **Look.** Paste your address and see your wallet the way a stranger does: balances, history and apps that can still take your coins.
2. **Plan.** Your USDT is split into ordinary amounts at random times over 1, 3 or 7 days. New Keys then tries three common ways of tracing it back to you.
3. **Pay in once.** One payment goes into your own private balance at [NEAR Intents](https://near-intents.org), using Confidential Intents.
4. **Send the boxes.** You sign for each box when its time comes. The first one brings a little BNB, because topping up a new wallet yourself is how most people get linked.

You can see what's left, send it on, or send it all back to your old wallet. If your browser forgets the move, your old wallet can still open the balance.

## Who can move your money

Only you. We hold no keys and no funds. Before your wallet opens, the page checks:

- NEAR's signature on every quote, so nobody in between can swap the destination, our own server included
- that the quote says exactly what you asked for: both wallets, the amount, the fee, and private mode
- that the message you sign hands over that one box and does nothing else

`api/near.js` is the only server code. It adds the partner key to a few exact requests, and refuses everything else. It keeps and logs nothing.

## What we can't hide

- The old wallet stays public, and people can see money leave it and enter NEAR Intents.
- NEAR Intents can see both ends of a move. Our server passes the request along, so it handles both addresses too.
- The timing is yours to keep. Sending early makes you easier to match.
- The plan beats three common tricks. An expert has more, and few users make anyone easier to find.
- This browser remembers both wallets until you press "Forget it on this device".

New Keys moves $5 to $500 of USDT at a time on BNB Smart Chain.

## Run it

    cd app && npm ci && npm test && npm run build

`public/` is the site and `api/` runs on Vercel. Set `NEAR_KEY` to a NEAR Intents partner key with Confidential Intents switched on.
