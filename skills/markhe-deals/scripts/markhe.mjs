#!/usr/bin/env node
// Markhe Deals client: calls the public Markhe Deals MCP server over HTTP and prints JSON.
// Zero dependencies, Node 18+. The search and store logic live on the server, so this file stays thin.
//
//   node markhe.mjs search "running shoes" --gender women --max-price 120 --min-discount 30
//   node markhe.mjs store "Alo Yoga"
//   node markhe.mjs check "https://www.jbhifi.com.au/products/…"
//   node markhe.mjs search "linen dress" --text      # human-readable text instead of JSON

const ENDPOINT = process.env.MARKHE_MCP_URL || "https://markhe.com.au/mcp/skill"
const USAGE = `Usage:
  markhe.mjs search <query> [--category clothing|shoes|beauty|accessories] [--gender women|men|kids]
                            [--max-price <AUD>] [--min-discount <1-95>] [--store <name>] [--text]
  markhe.mjs store <store name or website> [--text]
  markhe.mjs check <product link> [--text]`

const FLAGS = {
  "--category": ["category", String],
  "--gender": ["gender", String],
  "--max-price": ["max_price", Number],
  "--min-discount": ["min_discount", (v) => Math.round(Number(v))],
  "--store": ["store", String],
}

function parse(argv) {
  const [command, ...rest] = argv
  const words = []
  const args = {}
  let text = false
  for (let i = 0; i < rest.length; i++) {
    const flag = rest[i]
    if (flag === "--text") text = true
    else if (flag in FLAGS) {
      const [key, cast] = FLAGS[flag]
      args[key] = cast(rest[++i])
    } else words.push(flag)
  }
  const value = words.join(" ").trim()
  if (command === "search" && value) return { tool: "search_deals", args: { query: value, ...args }, text }
  if (command === "store" && value) return { tool: "check_store_sale", args: { store: value }, text }
  if (command === "check" && value) return { tool: "check_price", args: { url: value }, text }
  return null
}

async function callTool(tool, args) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: tool, arguments: args } }),
  })
  if (!res.ok) throw new Error(`Markhe Deals answered HTTP ${res.status}`)
  const body = await res.text()
  // Streamable HTTP may answer as a single SSE event ("data: {...}") or as plain JSON.
  const json = body.trimStart().startsWith("{") ? body : body.split("\n").find((l) => l.startsWith("data: "))?.slice(6)
  const message = JSON.parse(json ?? "{}")
  if (message.error) throw new Error(message.error.message)
  return message.result
}

const request = parse(process.argv.slice(2))
if (!request) {
  console.error(USAGE)
  process.exit(2)
}
try {
  const result = await callTool(request.tool, request.args)
  if (result.isError) throw new Error(result.content?.[0]?.text ?? "tool error")
  console.log(request.text ? result.content?.[0]?.text : JSON.stringify(result.structuredContent, null, 2))
} catch (error) {
  console.error(`markhe: ${error.message}`)
  process.exit(1)
}
