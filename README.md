<p align="center">
  <a href="https://markhe.com.au"><img src="assets/banner.svg" alt="Markhe Deals: what's on sale in Australia, for your AI agent" width="100%"></a>
</p>

<p align="center">
  <a href="https://markhe.com.au"><img alt="Items on sale now" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmarkhe.com.au%2Fdata%2Fguides%2Fboxing-day-2026.json&query=%24.data.stats.totalDeals&label=items%20on%20sale%20now&color=FFC23D&labelColor=1F1B16&style=flat-square"></a>
  <a href="https://registry.modelcontextprotocol.io/v0/servers?search=au.com.markhe"><img alt="MCP Registry" src="https://img.shields.io/badge/MCP%20Registry-au.com.markhe%2Fdeals-1F1B16?style=flat-square"></a>
  <a href="skills/markhe-deals/SKILL.md"><img alt="Agent Skill" src="https://img.shields.io/badge/Agent%20Skill-markhe--deals-1F1B16?style=flat-square"></a>
  <img alt="No API key" src="https://img.shields.io/badge/API%20key-not%20needed-2E7D4F?style=flat-square">
  <a href="https://github.com/markhe-deals/skills/actions/workflows/check.yml"><img alt="check" src="https://img.shields.io/github/actions/workflow/status/markhe-deals/skills/check.yml?label=docs%20%E2%86%94%20live%20server&style=flat-square"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-555?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://markhe.com.au">markhe.com.au</a> ·
  <a href="docs/mcp.md">MCP docs</a> ·
  <a href="skills/markhe-deals/SKILL.md">Skill</a> ·
  <a href="docs/architecture.md">How it works</a> ·
  <a href="https://markhe.com.au/connector">Connect in Claude &amp; ChatGPT</a>
</p>

[Markhe Deals](https://markhe.com.au) reads sale prices from 300+ Australian fashion, shoe, beauty and skincare stores every day and lists only items that are marked down and in stock, in AUD. This repo gives AI agents that data: a **skill** that knows how to read and cite it, and the **MCP server** that serves it.

<p align="center"><img src="assets/answer.svg" alt="An agent answers 'Is Alo Yoga on sale in Australia right now?' with real items, prices, sizes and the check date" width="760"></p>

## Install

| Where | Command |
|---|---|
| **Claude Code** | `/plugin marketplace add markhe-deals/skills` then `/plugin install markhe-deals@markhe-deals` |
| **Codex** | `codex plugin marketplace add markhe-deals/skills` then `codex plugin add markhe-deals@markhe-deals` |
| **Any agent with skills** (Cursor, Gemini CLI, OpenCode, Copilot…) | `npx skills add markhe-deals/skills` |
| **MCP only** (Claude.ai, ChatGPT, Cursor, VS Code…) | Server URL `https://markhe.com.au/mcp`, see [docs/mcp.md](docs/mcp.md) |

The Claude Code and Codex plugins install both the skill and the MCP server. With `npx skills add`, the skill fetches data with its bundled script (Node 18+), so it works with no MCP setup.

## What your agent can do

| Ask | What comes back |
|---|---|
| "Is this a good price?" with a product link | The price now, the prices Markhe has recorded with dates, one sentence, or a plain "no record" |
| "Is Alo Yoga on sale in Australia right now?" | Yes/no, number of sale items, biggest % off, top 5 items, check time, the store's Markhe page |
| "Women's running shoes under $100" | Up to 10 items: AUD sale and original price, % off, sizes in stock, check time, link |
| "Linen dresses at least 40% off" | Same, filtered by discount, category, gender, price or store |
| "Which stores have Boxing Day sales?" | The live [Boxing Day tracker](https://markhe.com.au/guides/boxing-day-2026): every store on sale, items, biggest % off, new markdowns |

## Skill and MCP

| | [Skill](skills/markhe-deals/SKILL.md) | [MCP server](docs/mcp.md) |
|---|---|---|
| Job | Which tool to call for which question, what each field means, how to answer and cite | Fetch live data |
| Contents | `SKILL.md`, [data model](skills/markhe-deals/references/data-model.md), [pages and citing](skills/markhe-deals/references/sources.md), a small zero-dependency client script | `check_price`, `search_deals`, `check_store_sale` at `markhe.com.au/mcp` |
| Loads | Only when a question is about Australian prices | Tools listed by the client |

The script calls the same MCP server, so both routes return identical JSON and there is one implementation.

## The data

- **Where it comes from:** each store's own website, read at least once a day. Every item carries `checked_at`.
- **Recorded prices:** full-price items too, one entry per change, from late November 2026.
- **What counts as a deal:** current price below the store's own earlier price, 5–95% off, in stock, in AUD.
- **Not listed:** marketplaces (Amazon, eBay, SHEIN, Temu, Kmart, BIG W), cashback, promo codes.
- **Links:** every link opens a Markhe page, which links to the store. Markhe may earn a commission from store links on its pages, at no extra cost to you.

Full field list: [data model](skills/markhe-deals/references/data-model.md). Method: [markhe.com.au/method](https://markhe.com.au/method).

<p align="center">
  <a href="https://markhe.com.au/guides/boxing-day-2026"><img src="assets/tracker.jpg" alt="Markhe's live Boxing Day 2026 tracker: which Australian stores are on sale right now" width="49%"></a>
  <a href="https://markhe.com.au/stores/alo-yoga"><img src="assets/store.jpg" alt="A Markhe store page: Alo Yoga on sale, 40 markdowns, up to 41% off" width="49%"></a>
</p>

## Repo layout

```
skills/markhe-deals/        the Agent Skill (SKILL.md, references/, scripts/markhe.mjs)
.mcp.json                   MCP server config shared by both plugins
.claude-plugin/             Claude Code plugin + marketplace
.codex-plugin/, .agents/    Codex plugin + marketplace
server.json                 MCP Registry entry (au.com.markhe/deals)
docs/                       MCP reference, architecture
scripts/                    check.mjs (CI), verify-install.sh
```

## Terms and privacy

The site and the connector are free for personal use; please don't copy or resell the data in bulk. See [Terms](https://markhe.com.au/terms) and [Privacy](https://markhe.com.au/privacy). No account, no API key; searches aren't stored.

Questions or a store we should add: [open an issue](https://github.com/markhe-deals/skills/issues) or email hello@markhe.com.au.
