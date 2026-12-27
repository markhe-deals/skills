# Data model

Both routes (MCP tools and `scripts/markhe.mjs`) return the same JSON.

## `check_price` → result

| Field | Type | Meaning |
|---|---|---|
| `status` | string | `recorded`, `no_record` (we read the store, not this item yet), `store_not_covered`, `not_a_product_link` |
| `title`, `brand`, `store` | string \| null | The product |
| `on_sale` | boolean \| null | Marked down at the last check |
| `price_aud` | number \| null | Price at the last check; null when the sale ended and no newer price is on record |
| `was_aud` | number \| null | The store's own earlier price |
| `conclusion` | string \| null | One sentence from the recorded prices |
| `recorded_since` | date \| null | First recorded price |
| `price_changes[]` | array | `date` and `price_aud`, oldest first, one entry per change |
| `checked_at` | ISO time \| null | When Markhe last read the price |
| `markhe_url` | URL \| null | The product or its price check on Markhe |
| `track_url` | URL \| null | Where the person can ask for an email when it goes on sale |

Input: `url`.

## `search_deals` → result

| Field | Type | Meaning |
|---|---|---|
| `deals[]` | array | Up to 10 items, best matches first |
| `deals[].title` | string | Product name as the store shows it |
| `deals[].brand` | string | Brand |
| `deals[].store` | string | Store that sells it (may differ from the brand, e.g. Nike at THE ICONIC) |
| `deals[].price_aud` | number | Current sale price, AUD |
| `deals[].was_aud` | number | The store's own earlier price, AUD |
| `deals[].percent_off` | number | `1 - price/was`, rounded |
| `deals[].sizes_in_stock` | string[] | Sizes the store showed as available at `checked_at`; empty when the store's page lists no sizes |
| `deals[].checked_at` | ISO time | When Markhe last read this item from the store |
| `deals[].markhe_url` | URL | The item's page on Markhe (price history, all sizes, link to the store) |
| `store_matched` | string \| null | Store the `store` filter matched, if one was given |
| `closest_for` | string (optional) | Set when nothing matches the query: the words these items do match. Say so instead of presenting them as the item asked for |
| `outside_limits` | boolean (optional) | True when nothing meets `max_price` or `min_discount`: up to 3 nearest items that match the query but not the limit. Say so |
| `commission_disclosure` | string | One sentence to include in the answer |

Inputs: `query` (required, 1–100 chars), `category` (`clothing` `shoes` `beauty` `accessories`), `gender` (`women` `men` `kids`), `max_price` (AUD), `min_discount` (1–95), `store`.

## `check_store_sale` → result

| Field | Type | Meaning |
|---|---|---|
| `store` | string | Store name as Markhe knows it |
| `tracked` | boolean | Markhe lists this store |
| `on_sale` | boolean | At least one marked-down item at the last check |
| `deal_count` | number | Sale items listed now |
| `max_percent_off` | number \| null | Biggest % off |
| `checked_at` | ISO time \| null | Latest check across the store's items |
| `store_url` | URL \| null | The store's Markhe page (all its sale items, live counts, FAQ) |
| `store_count` | number | Stores matched; above 1 when the name is a brand sold in several stores |
| `top_deals[]` | array | 5 top items, same shape as `deals[]` above |
| `similar_stores[]` | string[] | Close names when `tracked` is false |
| `commission_disclosure` | string | One sentence to include in the answer |

Input: `store` (name or website, e.g. `Alo Yoga`, `theiconic.com.au`).

## Example (real output, 4 Dec 2026)

```json
{
  "title": "WAVE DAICHI 8",
  "brand": "Mizuno",
  "store": "Mizuno",
  "price_aud": 99,
  "was_aud": 250,
  "percent_off": 60,
  "sizes_in_stock": ["6", "6.5", "7", "7.5", "11"],
  "checked_at": "2026-12-01T01:46:12.856Z",
  "markhe_url": "https://markhe.com.au/product/7607392436399"
}
```
