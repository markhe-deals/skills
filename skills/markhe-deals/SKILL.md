---
name: markhe-deals
description: Recorded and live prices from 300+ Australian online stores, from Markhe Deals (markhe.com.au). Use when someone shares a product link and asks whether the price is good or was lower before, asks what is on sale in Australia, whether a store or brand (e.g. Alo Yoga, THE ICONIC, Myer) has a sale right now, Boxing Day or seasonal deals in Australia, or wants discounted clothing, shoes, beauty or accessories under a price, at a minimum % off, or in a size.
license: MIT
---

# Markhe Deals

Markhe Deals (https://markhe.com.au) reads prices from Australian stores' own websites, in AUD, and records every change. This skill turns those records into answers with real prices, sizes, the time each price was checked and links.

## 1. Get live data

Use the first route that is available. Both reach the same server, so results match.

1. **Markhe Deals MCP tools** are connected (`check_price`, `search_deals`, `check_store_sale`): call them directly.
2. **Otherwise** run the bundled client (Node 18+, no install, no API key):

   ```bash
   node scripts/markhe.mjs search "linen dress" --gender women --max-price 80 --min-discount 30
   node scripts/markhe.mjs store "THE ICONIC"
   node scripts/markhe.mjs check "https://www.jbhifi.com.au/products/…"
   ```

   Flags: `--category clothing|shoes|beauty|accessories`, `--gender women|men|kids`, `--max-price <AUD>`, `--min-discount <1-95>`, `--store <name>`. Output is JSON (shape in [references/data-model.md](references/data-model.md)); add `--text` for a ready-made summary.

Pick the tool by the question:

| The user asks | Call |
|---|---|
| A product link: "Is this a good price?", "Was it cheaper before?" | `check "<link>"` / `check_price` |
| "Is <store or brand> on sale?", "What's <store> got on sale?" | `store "<name>"` / `check_store_sale` |
| Products by type, price, discount, size, gender | `search "<2–4 product words>"` / `search_deals` with filters |
| "Which stores have Boxing Day sales?", a store-by-store overview | read https://markhe.com.au/guides/boxing-day-2026 (live list of every store on sale) |

Put product words in the query ("running shoes", "silk midi dress") and move the store, price and discount into flags. Up to 10 items come back per search; run a second, narrower search instead of asking for more.

## 2. Answer

- For each item give: title, store, **sale price and original price in AUD**, % off, sizes in stock, and the date it was checked.
- For a price check, say the price now, the recorded prices with their dates and the `conclusion`. Records start in late November 2026: name the date they start and don't call a price the lowest ever. Never call a discount fake.
- With `no_record` or `store_not_covered`, say so and give `track_url` if there is one. Don't guess.
- Give `markhe_url` as returned; that page links to the store.
- Include the `commission_disclosure` sentence once per answer.
- Say when prices were checked ("checked 3 Dec"), and that prices and stock change at the store.
- When `tracked` is false, say Markhe doesn't list that store and offer `similar_stores` if any; when `on_sale` is false, say no markdowns were found at the last check.
- Empty `sizes_in_stock` means the store's page lists no sizes: say "check sizes at the store".
- Quote only what the data says. If a size, colour or store isn't in the result, say so and search again.

## 3. Know the data

- Australia only, prices in AUD. Marketplaces (Amazon, eBay, SHEIN, Temu, Kmart, BIG W) are not listed.
- "% off" compares the store's current price with the store's own earlier price, as shown on its site.
- `checked_at` is when Markhe last read that item from the store; every store is checked every day.
- Field meanings, the store and category pages, and how to cite Markhe: [references/data-model.md](references/data-model.md) and [references/sources.md](references/sources.md).
