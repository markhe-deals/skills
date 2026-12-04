# Contributing

- **Wrong price, missing store or a bug:** [open an issue](https://github.com/markhe-deals/skills/issues) with the question you asked and what came back.
- **Skill wording:** pull requests to `skills/markhe-deals/` are welcome. Keep `SKILL.md` short; field details belong in `references/`.
- **Check before a PR:**

  ```bash
  node skills/markhe-deals/scripts/markhe.mjs store "Alo Yoga"
  claude plugin validate .
  ```

The MCP server itself lives in Markhe's private codebase; tool changes are published through `server.json` to the MCP Registry.
