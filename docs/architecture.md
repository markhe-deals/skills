# How it works

```mermaid
flowchart LR
  U([Shopper asks an agent]) --> A{Agent}
  A -- "skill loaded:<br/>which tool, how to cite" --> S[skills/markhe-deals]
  S -- "MCP tools connected" --> M
  S -- "no MCP: scripts/markhe.mjs" --> M
  A -- "MCP only" --> M[markhe.com.au/mcp<br/>check_price · search_deals · check_store_sale]
  M --> D[(Markhe catalogue<br/>prices read from 300+ AU store sites)]
  A -. "markhe_url / store_url / track_url" .-> P[Markhe pages] --> R[Store's product page]
```

- **One source of data.** The skill's script and every MCP client call the same server, so answers match whichever route an agent uses.
- **Skill = knowledge, MCP = data.** The skill holds routing and citing rules and loads only for questions about Australian prices. The server holds the search.
- **Fresh by design.** Store sites are read at least daily; each item carries `checked_at`, and answers quote it.
- **Links.** Every link opens a Markhe page, which links to the store. `utm_source` on it says which client it came from.
