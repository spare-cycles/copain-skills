# Agent instructions

Skills catalog read by Copain from GitHub: one folder per skill in `catalog/<skill>/`. The repo
is public.

## Commands

| Task | Command |
|------|---------|
| Regenerate the Create reference files | `node scripts/build.mjs` (needs network; `GITHUB_TOKEN` avoids rate limits) |
| Check every skill against Copain's limits | `node scripts/check.mjs` |

Run both before committing; CI runs both and fails if `catalog/` differs from a fresh build.

## Conventions

- A skill is `catalog/<name>/SKILL.md` (front matter `name` equal to the folder, `description`)
  plus optional files. Nothing in `catalog/` outside skills: Copain lists every folder there.
- Skills are written for Copain's model: French, tutoiement, no links, no download or purchase
  instructions. Copain's own system prompt always wins, and its reply checker blocks links and
  non-French replies.
- Copain refuses a skill over 2 million characters, with `name` over 64 or `description` over
  1024 characters, and returns at most 100 000 characters per file read: keep each generated
  reference under 40 000 (`CHUNK` in `build.mjs`).
- `SKILL.md` and `references/versions.md` are hand-written; never edit the generated files by
  hand (`ponder-*`, `recettes-*`, `index.md`, `LICENSE-create.txt`): change `build.mjs`.
- Never bundle Create files from `src/main/resources/assets/` (All Rights Reserved); only
  `src/generated/` and other MIT files.
- Dated facts (versions, support matrix) carry the date they were checked; update the date when
  you re-check.
