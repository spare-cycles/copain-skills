# copain-skills

The skills and MCP server catalog of Copain, a child-facing chat app.
Copain reads it from GitHub: a parent installs a skill from the Compétences page, or approves
one Copain proposes during a chat, and adds a proposed MCP server from the Serveurs MCP page.

## Catalog

| Skill | What it teaches Copain |
|---|---|
| `minecraft` | Vanilla Minecraft |
| `minecraft-create` | The Create mod: Ponder guide text and recipes of one Create release |
| `ce2` | Homework help for a CE2 pupil (8-9): maths and French per the 2025 programmes, with exercises and dictées |
| `research` | A small sourced inquiry with the child: clarify the question, search trusted sources, cross-check important facts, answer naming each source |

Each skill is a folder in `catalog/` in the [Agent Skills](https://agentskills.io/specification)
format: a `SKILL.md` with `name` and `description` front matter, and optional `references/`
files. Skills are in French, written for Copain's model and its child reader.

## MCP servers

`mcp/servers.json` lists the MCP servers Copain proposes in « Serveurs MCP ». A parent's tap
adds one with the tools in its `tools` list switched on; the parent can switch any tool off on
the server's page. Only free servers that need no key or sign-in belong here.

| Server | Tools switched on |
|---|---|
| Wikipédia | search, summary, sections, article |
| Open-Meteo | place search, forecast, history, air quality |

Each entry: `id` (lowercase, hyphens), `name` (1–40 characters, shown to the parent),
`description` (French, 1–200 characters, shown to the parent), `url` (the Streamable HTTP
endpoint, `https://`), `tools` (tool names the server lists), `source` (its code) and `checked`
(the date the URL and tools were last probed).

## Maintaining

```sh
node scripts/build.mjs   # Node 22+: regenerates catalog/minecraft-create/references/
node scripts/check.mjs   # checks every skill and MCP server against Copain's limits
```

`build.mjs` writes only the generated files (`ponder-*.md`, `recettes-*.md`, `index.md`,
`LICENSE-create.txt`); `SKILL.md` and `references/versions.md` are hand-written. Rate-limited by
GitHub? `GITHUB_TOKEN="$(gh auth token)" node scripts/build.mjs`.

Only MIT-licensed Create files are used (`src/generated/`): Create's `LICENSE.md` reserves all
rights on `src/main/resources/assets/`, which holds its translations.

CI runs on Woodpecker (`.woodpecker/check.yaml`): `check.mjs`, then a rebuild that fails if `catalog/` differs from what is committed.

## License

MIT for this repository. The generated Create data is MIT, copyright The Create Team; the skill
carries that notice in `LICENSE-create.txt`.
