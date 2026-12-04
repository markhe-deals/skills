# Markhe Deals — MCP connector

Ask your AI assistant what's on sale at Australian fashion, shoe and beauty stores, and get real prices back: sale price, original price, % off, sizes in stock and when the price was last checked. Prices are in AUD.

Markhe Deals is a free, read-only [MCP](https://modelcontextprotocol.io) server run by [Markhe](https://markhe.com.au), which checks sale prices across 300+ Australian stores every day. No sign-in, no API key.

**Server URL:** `https://markhe.com.au/mcp`

## Tools

| Tool | What it does |
|---|---|
| `search_deals` | Search items on sale now. Optional filters: category (clothing, shoes, beauty, accessories), gender (women, men, kids), max price (AUD), minimum % off, store. Returns up to 10 items. |
| `check_store_sale` | Is a store on sale right now? Returns how many items, the biggest % off, the top 5 items, when prices were last checked, and the store's Markhe page. Tells you plainly when Markhe doesn't track a store. |

Both tools only read public price data. They never change anything.

## Try asking

- "Is Alo Yoga having a sale in Australia right now?"
- "Find Nike running shoes under $100."
- "Linen dresses at least 40% off, women's."
- "What's on sale at THE ICONIC?"
- "Kids' sneakers under $50."

## Install

**Claude (claude.ai, desktop, mobile):** Settings → Connectors → Add custom connector → URL `https://markhe.com.au/mcp/claude`.

**Claude Code:**

```bash
claude mcp add --transport http markhe-deals https://markhe.com.au/mcp/claude
```

**ChatGPT:** Settings → Apps → Advanced → Developer mode → Create app → URL `https://markhe.com.au/mcp/chatgpt`, authentication "None".

**Cursor / VS Code / other MCP clients** (Streamable HTTP):

```json
{
  "mcpServers": {
    "markhe-deals": { "url": "https://markhe.com.au/mcp" }
  }
}
```

## Links in answers

Each item comes with two links: one to the store (through `markhe.com.au/go/…`) and one to the item's page on Markhe. Markhe may earn a small affiliate commission when you shop through these links, at no extra cost to you.

## Privacy

No account or personal information needed, and we don't store your searches. Details: https://markhe.com.au/privacy and https://markhe.com.au/terms

## Support

hello@markhe.com.au

## Links

- Docs: https://markhe.com.au/connector
- MCP Registry: `au.com.markhe/deals`
- Terms: https://markhe.com.au/terms
