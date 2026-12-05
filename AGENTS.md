# Agent instructions

Minecraft skills: agent skills in `skills/<skill>/SKILL.md`, Copain packages in `copain/`. The
repo is public.

## Commands

| Task | Command |
|------|---------|
| Build the Copain packages | `node copain/build.mjs` (writes `copain/dist/*.skill`) |
| Install the agent skills from this working tree | `npx -y skills@latest add . --skill answer-minecraft --skill answer-create-mod -g --yes --agent universal` |

Always pass `--skill` with each agent skill's name: the CLI installs every `SKILL.md` it finds,
and `copain/*/SKILL.md` are Copain sources, not agent skills. `copain/minecraft-create/SKILL.md`
is a template whose `{{…}}` placeholders `build.mjs` fills.

## Conventions

- Agent skills follow the Agent Skills spec: `name` matches its directory (1–64 lowercase
  chars), `description` ≤1024 chars and third person, body under 500 lines, every
  `references/…` path a `SKILL.md` mentions exists.
- Copain packages are written for Copain's model: French, tutoiement, no links, no download or
  purchase instructions. Copain's own system prompt always wins, and its reply checker blocks
  links and non-French replies. Copain refuses a
  package over 5 MB, with `name` over 64 or `description` over 1024 characters, and returns at
  most 100 000 characters per file read: keep each generated reference well under that.
- Never bundle Create files from `src/main/resources/assets/` (All Rights Reserved); only
  `src/generated/` and other MIT files.
- Dated facts (versions, support matrix) carry the date they were checked; update the date when
  you re-check.
