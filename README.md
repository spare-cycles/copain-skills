# copain-skills

Minecraft skills, in two forms:

| Directory | Skills | For |
|---|---|---|
| `skills/` | `answer-minecraft` (vanilla Minecraft), `answer-create-mod` (the Create mod) | Coding agents, in the [Agent Skills](https://agentskills.io/specification) format, in English |
| `copain/` | `minecraft`, `minecraft-create` | Copain, a child-facing chat app: French, installed by a parent as `.skill` files |

## Agent skills

```sh
npx -y skills@latest add spare-cycles/copain-skills \
  --skill answer-minecraft --skill answer-create-mod -g --yes --agent universal
```

Always name the skills: the CLI installs every `SKILL.md` it finds, including the Copain sources
under `copain/`.

## Copain skills

```sh
node copain/build.mjs   # Node 22+, zip on PATH; writes copain/dist/*.skill
# Refused by GitHub's rate limit? GITHUB_TOKEN="$(gh auth token)" node copain/build.mjs
```

- `minecraft` is copied as is.
- `minecraft-create` is `copain/minecraft-create/` plus the Ponder text and recipes of one Create
  release (`TAG` in `build.mjs`), fetched from the Create repository and rendered to Markdown.
  Only MIT-licensed Create files are used: Create's `LICENSE.md` reserves all rights on
  `src/main/resources/assets/`, which holds its translations.

Install a `.skill` from Copain's parent area: Compétences › Ajouter une compétence. On iPhone,
AirDrop the file or put it in the child's iCloud Drive first.

## License

MIT for this repository. The generated Create data in `minecraft-create.skill` is MIT, copyright
The Create Team; the package carries that notice in `LICENSE-create.txt`.
