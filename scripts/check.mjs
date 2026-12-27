#!/usr/bin/env node
// Repo check: manifests parse, the live MCP server still matches the docs, and the skill's client works.
// Usage: node scripts/check.mjs   (Node 18+, no install)
import { readFileSync } from "node:fs"
import { execFileSync } from "node:child_process"

const URL = process.env.MARKHE_MCP_URL || "https://markhe.com.au/mcp/skill"
const fail = []
const read = (p) => readFileSync(new globalThis.URL(`../${p}`, import.meta.url), "utf8")

for (const p of [".mcp.json", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json",
  ".codex-plugin/plugin.json", ".agents/plugins/marketplace.json", "server.json"]) {
  try { JSON.parse(read(p)) } catch (e) { fail.push(`${p}: ${e.message}`) }
}

const res = await fetch(URL, {
  method: "POST",
  headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
})
const text = await res.text()
const line = text.split("\n").find((l) => l.startsWith("data: "))
const tools = JSON.parse(line ? line.slice(6) : text).result.tools

const mcpDoc = read("docs/mcp.md")
const dataDoc = read("skills/markhe-deals/references/data-model.md")
const expected = ["check_price", "check_store_sale", "search_deals"]
const names = tools.map((t) => t.name).sort()
if (names.join() !== expected.join()) fail.push(`server tools ${names} != documented ${expected}`)
for (const t of tools) {
  for (const [arg, spec] of Object.entries(t.inputSchema.properties)) {
    if (!mcpDoc.includes(`| \`${arg}\` |`)) fail.push(`docs/mcp.md: ${t.name}.${arg} missing`)
    if (!spec.description) fail.push(`server: ${t.name}.${arg} has no description`)
  }
  for (const field of Object.keys(t.outputSchema.properties)) {
    if (!dataDoc.includes(`\`${field}`)) fail.push(`data-model.md: ${t.name} output ${field} missing`)
  }
}

const run = (...args) => JSON.parse(execFileSync("node", ["skills/markhe-deals/scripts/markhe.mjs", ...args],
  { cwd: new globalThis.URL("..", import.meta.url), encoding: "utf8" }))
const store = run("store", "Alo Yoga")
if (store.tracked !== true) fail.push("client: Alo Yoga not tracked")
const search = run("search", "dress", "--max-price", "100")
if (!search.deals?.length || !search.deals.every((d) => d.markhe_url.includes("utm_source=skill") && d.price_aud <= 100))
  fail.push("client: search results missing, over budget or without utm_source=skill")
const item = run("check", search.deals[0].markhe_url)
if (item.status !== "recorded" || !item.price_changes.length) fail.push("client: no recorded price for an item on sale")

if (fail.length) { console.error(fail.map((f) => `FAIL ${f}`).join("\n")); process.exit(1) }
console.log(`OK ${tools.length} tools match docs; client store=${store.deal_count} items, search=${search.deals.length} items`)
