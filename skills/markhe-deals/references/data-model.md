# Data model

Both routes (MCP tools and `scripts/markhe.mjs`) return the same JSON.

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
| `deals[].buy_url` | URL | Link to the store's product page through `markhe.com.au/go/…` |
| `deals[].markhe_url` | URL | The item's page on Markhe (price history, all sizes) |
| `store_matched` | string \| null | Store the `store` filter matched, if one was given |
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
  "buy_url": "https://markhe.com.au/go/7607392436399?subid=mcp-skill",
  "markhe_url": "https://markhe.com.au/product/7607392436399"
}
```
