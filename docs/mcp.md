# MCP server

Markhe Deals runs a remote [MCP](https://modelcontextprotocol.io) server. It is read-only, needs no sign-in or API key, and speaks Streamable HTTP.

| | |
|---|---|
| URL | `https://markhe.com.au/mcp` |
| Transport | Streamable HTTP (stateless; JSON-RPC over POST, replies as SSE) |
| Auth | None |
| Tools | `check_price`, `search_deals`, `check_store_sale` (all `readOnlyHint: true`, with `outputSchema` and `structuredContent`) |
| Registry | [`au.com.markhe/deals`](https://registry.modelcontextprotocol.io/v0/servers?search=au.com.markhe) |

## Connect

**Claude (claude.ai, desktop, mobile)**: Settings → Connectors → Add custom connector → URL `https://markhe.com.au/mcp/claude`.

**Claude Code**

```bash
claude mcp add --transport http markhe-deals https://markhe.com.au/mcp/claude
```

**ChatGPT** (web, tested on Plus): chatgpt.com/plugins → Add → Add custom MCP server → URL `https://markhe.com.au/mcp/chatgpt`, No authentication, then Create as a plugin.

**Codex**

```bash
codex mcp add markhe-deals --url https://markhe.com.au/mcp
```

**Cursor** (`~/.cursor/mcp.json`), **VS Code** (`.vscode/mcp.json`, key `servers`), and other clients:

```json
{
  "mcpServers": {
    "markhe-deals": { "url": "https://markhe.com.au/mcp" }
  }
}
```

The path after `/mcp` (`/claude`, `/chatgpt`, `/skill`…) only labels where visits came from. Every path serves the same tools.

## Tools

### `check_price`

Is this a good price? The prices Markhe has recorded for one product.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `url` | string | yes | The product's page at the store, or its Markhe page |

Returns `status`, the price now, `price_changes[]` with dates, a one-sentence `conclusion`, `markhe_url` and, when it isn't on sale, `track_url` for an email alert.

### `search_deals`

Search items on sale now. Returns up to 10.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `query` | string, 1–100 | yes | Product keywords, e.g. `"nike running shoes"` |
| `category` | `clothing` \| `shoes` \| `beauty` \| `accessories` | | Leave out to search all |
| `gender` | `women` \| `men` \| `kids` | | Leave out to search all |
| `max_price` | number > 0 | | Highest sale price, AUD |
| `min_discount` | integer 1–95 | | Smallest % off |
| `store` | string ≤ 80 | | Store name, e.g. `"THE ICONIC"` |

Returns `deals[]` (title, brand, store, price_aud, was_aud, percent_off, sizes_in_stock, checked_at, markhe_url), `store_matched` and `commission_disclosure`.

### `check_store_sale`

Is a store on sale right now?

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `store` | string, 1–80 | yes | Store name or website, e.g. `"Alo Yoga"`, `"theiconic.com.au"` |

Returns `tracked`, `on_sale`, `deal_count`, `max_percent_off`, `checked_at`, `store_url`, `store_count`, `top_deals[]` (5), `similar_stores[]` and `commission_disclosure`.

Every field is described in [the data model](../skills/markhe-deals/references/data-model.md).

## Try it with curl

```bash
curl -s https://markhe.com.au/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"check_store_sale","arguments":{"store":"Alo Yoga"}}}'
```

```text
event: message
data: {"result":{"content":[{"type":"text","text":"Markhe lists 40 Alo Yoga sale item(s), up to 41% off …"}],
       "structuredContent":{"store":"Alo Yoga","tracked":true,"on_sale":true,"deal_count":40,"max_percent_off":41, …}},"jsonrpc":"2.0","id":1}
```

`tools/list` works the same way. No `initialize` call is needed.

## Scenarios

| Situation | Call |
|---|---|
| A shopper has a product link | `check_price { "url": "https://www.jbhifi.com.au/products/…" }` |
| A shopper names a store or brand | `check_store_sale { "store": "Myer" }` |
| A product with a budget | `search_deals { "query": "white sneakers", "max_price": 80 }` |
| Deep discounts only | `search_deals { "query": "swimwear", "min_discount": 50, "gender": "women" }` |
| One store, one product type | `search_deals { "query": "puffer jacket", "store": "THE ICONIC" }` |
| Kids | `search_deals { "query": "school shoes", "gender": "kids", "category": "shoes" }` |

The [skill](../skills/markhe-deals/SKILL.md) holds the full answering and citing rules.
