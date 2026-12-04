#!/usr/bin/env bash
# Install from GitHub in throwaway config dirs, the way a new user would. Needs claude, codex and npx.
set -euo pipefail
T=$(mktemp -d); mkdir -p "$T/codex"; trap 'rm -rf "$T"' EXIT
echo "== Claude Code";  CLAUDE_CONFIG_DIR=$T/claude claude plugin marketplace add markhe-deals/skills >/dev/null
CLAUDE_CONFIG_DIR=$T/claude claude plugin install markhe-deals@markhe-deals | tail -1
CLAUDE_CONFIG_DIR=$T/claude claude plugin details markhe-deals@markhe-deals | grep -E 'Skills|MCP servers'
echo "== Codex";        CODEX_HOME=$T/codex codex plugin marketplace add markhe-deals/skills >/dev/null
CODEX_HOME=$T/codex codex plugin add markhe-deals@markhe-deals | head -1
CODEX_HOME=$T/codex codex mcp list | grep markhe-deals
echo "== npx skills";   mkdir -p "$T/proj" && cd "$T/proj" && git init -q
npx -y skills add markhe-deals/skills -a claude-code -y >/dev/null && ls .claude/skills/markhe-deals/SKILL.md
