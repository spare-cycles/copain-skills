# copain-skills

The skills catalog of Copain, a child-facing chat app.
Copain reads it from GitHub: a parent installs a skill from the Compétences page, or approves
one Copain proposes during a chat.

## Catalog

| Skill | What it teaches Copain |
|---|---|
| `minecraft` | Vanilla Minecraft |
| `minecraft-create` | The Create mod: Ponder guide text and recipes of one Create release |
| `ce2` | Homework help for a CE2 pupil (8-9): maths and French per the 2025 programmes, with exercises and dictées |

Each skill is a folder in `catalog/` in the [Agent Skills](https://agentskills.io/specification)
format: a `SKILL.md` with `name` and `description` front matter, and optional `references/`
files. Skills are in French, written for Copain's model and its child reader.

## Maintaining

```sh
node scripts/build.mjs   # Node 22+: regenerates catalog/minecraft-create/references/
node scripts/check.mjs   # checks every skill against Copain's limits
```

`build.mjs` writes only the generated files (`ponder-*.md`, `recettes-*.md`, `index.md`,
`LICENSE-create.txt`); `SKILL.md` and `references/versions.md` are hand-written. Rate-limited by
GitHub? `GITHUB_TOKEN="$(gh auth token)" node scripts/build.mjs`.

Only MIT-licensed Create files are used (`src/generated/`): Create's `LICENSE.md` reserves all
rights on `src/main/resources/assets/`, which holds its translations.

CI runs `check.mjs`, then rebuilds and fails if `catalog/` differs from what is committed.

## License

MIT for this repository. The generated Create data is MIT, copyright The Create Team; the skill
carries that notice in `LICENSE-create.txt`.
