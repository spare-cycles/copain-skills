// Builds the Copain Minecraft skills into dist/<name>.skill:
// - minecraft: minecraft/ as is (vanilla Minecraft);
// - minecraft-create: minecraft-create/ plus the Ponder text and recipes of one Create
//   release, rendered to Markdown.
//
// Only MIT-licensed Create files are read (src/generated/**): Create's LICENSE.md reserves all
// rights on src/main/resources/assets/, which holds the translations.
//
// Usage: node build.mjs   (Node 22+, `zip` on PATH)
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TAG = "mc1.21.1-6.0.10";
const CREATE_VERSION = "6.0.10";
const MC_VERSION = "1.21.1";
const REPO = "Creators-of-Create/Create";
const RAW = `https://raw.githubusercontent.com/${REPO}/${TAG}/`;
const GENERATED = "src/generated/resources/";
const RECIPES = `${GENERATED}data/create/recipe/`;
/** Characters per reference file: Copain's tool returns at most 100 000 per read. */
const CHUNK = 40_000;

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "build", "minecraft-create");

async function get(path) {
	const response = await fetch(RAW + path);
	if (!response.ok) {
		throw new Error(`${response.status} ${path}`);
	}
	return response.json();
}

async function mapLimit(items, limit, fn) {
	const results = new Array(items.length);
	let next = 0;
	await Promise.all(
		Array.from({ length: limit }, async () => {
			while (next < items.length) {
				const index = next++;
				results[index] = await fn(items[index]);
			}
		}),
	);
	return results;
}

const gradle = await (await fetch(`${RAW}gradle.properties`)).text();
if (!gradle.includes(`mod_version = ${CREATE_VERSION}`)) {
	throw new Error(`${TAG} is not Create ${CREATE_VERSION}`);
}

const lang = await get(`${GENERATED}assets/create/lang/en_us.json`);

// Unauthenticated, the GitHub API allows 60 requests an hour per IP: set GITHUB_TOKEN if refused.
const treeResponse = await fetch(
	`https://api.github.com/repos/${REPO}/git/trees/${TAG}?recursive=1`,
	process.env.GITHUB_TOKEN === undefined
		? {}
		: { headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } },
);
if (!treeResponse.ok) {
	throw new Error(
		`GitHub tree listing: ${treeResponse.status} ${await treeResponse.text()}`,
	);
}
const tree = await treeResponse.json();
if (tree.truncated) {
	throw new Error("GitHub tree listing truncated");
}
// Create's own recipes: crafting/<group>/…, and <type>/<file> for processing. Deeper folders
// (compat/, other mods' names) only load next to other mods; top-level files are decorative
// stonecutting.
const recipePaths = tree.tree
	.map((entry) => entry.path)
	.filter((path) => path.startsWith(RECIPES) && path.endsWith(".json"))
	.filter((path) => {
		const parts = path.slice(RECIPES.length).split("/");
		return parts[0] === "crafting" ? parts.length >= 2 : parts.length === 2;
	});

// ---------- names ----------

function humanize(id) {
	const name = id.split(":")[1] ?? id;
	return name.replaceAll("/", " ").replaceAll("_", " ");
}

function itemName(id) {
	const [namespace, path] = id.split(":");
	if (namespace === "create") {
		const name = lang[`block.create.${path}`] ?? lang[`item.create.${path}`];
		if (name !== undefined) {
			return name;
		}
	}
	const words = humanize(id);
	return words.charAt(0).toUpperCase() + words.slice(1);
}

function label(id) {
	return `${itemName(id)} (${id})`;
}

// ---------- ingredients and results ----------

const unhandled = new Set();

function ingredient(value) {
	if (Array.isArray(value)) {
		return value.map(ingredient).join(" ou ");
	}
	if (value === null || typeof value !== "object") {
		unhandled.add(JSON.stringify(value));
		return JSON.stringify(value);
	}
	const amount = value.amount === undefined ? "" : `${value.amount} mB de `;
	if (value.item !== undefined) {
		return label(value.item);
	}
	if (value.tag !== undefined) {
		return `#${value.tag}`;
	}
	if (value.fluid !== undefined) {
		return `${amount}${label(value.fluid)}`;
	}
	if (value.fluid_tag !== undefined) {
		return `${amount}#${value.fluid_tag}`;
	}
	if (value.ingredient !== undefined) {
		return `${amount}${ingredient(value.ingredient)}`;
	}
	if (value.type === "neoforge:single" && value.fluid !== undefined) {
		return `${amount}${label(value.fluid)}`;
	}
	if (value.type === "neoforge:tag" && value.tag !== undefined) {
		return `${amount}#${value.tag}`;
	}
	if (value.type === "neoforge:compound" && Array.isArray(value.children)) {
		return value.children.map(ingredient).join(" ou ");
	}
	if (value.type === "neoforge:difference") {
		return `${ingredient(value.base)} sauf ${ingredient(value.subtracted)}`;
	}
	if (value.type === "neoforge:components" && value.items !== undefined) {
		return `${ingredient({ item: value.items })} (avec des données spéciales)`;
	}
	if (value.type === "neoforge:components" && value.fluids !== undefined) {
		const potion = value.components?.["minecraft:potion_contents"]?.potion;
		return `${amount}${label(value.fluids)}${potion === undefined ? "" : ` de ${humanize(potion)}`}`;
	}
	unhandled.add(JSON.stringify(value));
	return `\`${JSON.stringify(value)}\``;
}

function percent(fraction) {
	return `${Number((fraction * 100).toFixed(1))} %`;
}

function result(value, chanceIsFraction = true) {
	const count = value.count ?? 1;
	const what =
		value.amount === undefined
			? `${count > 1 ? `${count} × ` : ""}${label(value.id)}`
			: `${value.amount} mB de ${label(value.id)}`;
	if (value.chance !== undefined && chanceIsFraction && value.chance < 1) {
		return `${what}, ${percent(value.chance)}`;
	}
	return what;
}

// ---------- recipe types ----------

const machine = (id) => itemName(`create:${id}`);
const PROCESSES = {
	"create:pressing": () => `Pressage : ${machine("mechanical_press")}`,
	"create:compacting": () =>
		`Compactage : ${machine("mechanical_press")} au-dessus d'un ${machine("basin")}`,
	"create:mixing": () =>
		`Mélange : ${machine("mechanical_mixer")} au-dessus d'un ${machine("basin")}`,
	"create:crushing": () => `Concassage : ${machine("crushing_wheel")}`,
	"create:milling": () => `Broyage : ${machine("millstone")}`,
	"create:cutting": () => `Découpe : ${machine("mechanical_saw")}`,
	"create:deploying": () => `Déployeur : ${machine("deployer")}`,
	"create:filling": () => `Remplissage : ${machine("spout")}`,
	"create:emptying": () => `Vidage : ${machine("item_drain")}`,
	"create:splashing": () =>
		`Lavage en masse : ${machine("encased_fan")} qui souffle à travers de l'eau`,
	"create:haunting": () =>
		`Hantise : ${machine("encased_fan")} qui souffle à travers un feu des âmes`,
	"create:item_application": () =>
		"Application : clic droit sur le bloc avec l'objet en main",
	"create:sandpaper_polishing": () => `Polissage : ${machine("sand_paper")}`,
	"minecraft:smelting": () => "Four",
	"minecraft:blasting": () => "Haut fourneau",
	"minecraft:smoking": () => "Fumoir",
	"minecraft:campfire_cooking": () => "Feu de camp",
};
const HEAT = { heated: "chauffé", superheated: "super-chauffé" };

function grid(pattern, key) {
	const legend = Object.entries(key)
		.map(([letter, value]) => `- ${letter} = ${ingredient(value)}`)
		.join("\n");
	return `\`\`\`\n${pattern.join("\n")}\n\`\`\`\n${legend}`;
}

function conditions(recipe) {
	const list = recipe["neoforge:conditions"];
	return Array.isArray(list) ? list : [];
}

/** Other mods' recipes, which only load when that mod is installed. */
function needsOtherMod(recipe) {
	return conditions(recipe).some(
		(condition) =>
			condition.type === "neoforge:mod_loaded" &&
			!["create", "minecraft", "neoforge"].includes(condition.modid),
	);
}

const CODE_ONLY = new Set(["create:item_copying", "create:toolbox_dyeing"]);

function render(recipe) {
	const type = recipe.type;
	if (type === "minecraft:smithing_transform") {
		return `Table de forgeron : ${ingredient(recipe.template)} + ${ingredient(recipe.base)} + ${ingredient(recipe.addition)}`;
	}
	if (type === "minecraft:crafting_shaped") {
		const count = recipe.result.count ?? 1;
		return `Établi, en forme${count > 1 ? ` (donne ${count})` : ""} :\n${grid(recipe.pattern, recipe.key)}`;
	}
	if (type === "minecraft:crafting_shapeless") {
		const count = recipe.result.count ?? 1;
		return `Établi, sans forme${count > 1 ? ` (donne ${count})` : ""} : ${recipe.ingredients.map(ingredient).join(" + ")}`;
	}
	if (type === "create:mechanical_crafting") {
		const width = Math.max(...recipe.pattern.map((row) => row.length));
		const count = recipe.result.count ?? 1;
		return `${machine("mechanical_crafter")}, grille de ${width} × ${recipe.pattern.length}${count > 1 ? ` (donne ${count})` : ""}${recipe.accept_mirrored ? "" : ", pas à l'envers"} :\n${grid(recipe.pattern, recipe.key)}`;
	}
	if (type === "create:sequenced_assembly") {
		const total = recipe.results.reduce(
			(sum, entry) => sum + (entry.chance ?? 1),
			0,
		);
		const steps = recipe.sequence
			.map((step, index) => {
				const added = (step.ingredients ?? []).slice(1).map(ingredient);
				return `${index + 1}. ${PROCESSES[step.type]?.() ?? step.type}${added.length > 0 ? ` avec ${added.join(" + ")}` : ""}`;
			})
			.join("\n");
		const outcomes = recipe.results
			.map(
				(entry) =>
					`- ${label(entry.id)} : ${percent((entry.chance ?? 1) / total)}`,
			)
			.join("\n");
		return `Assemblage en chaîne : poser ${ingredient(recipe.ingredient)} sur un tapis (Mechanical Belt ou Depot), puis répéter ${recipe.loops} fois ces étapes, dans cet ordre :\n${steps}\nÀ la fin, on obtient :\n${outcomes}`;
	}
	if (type === "minecraft:smelting" || type === "minecraft:blasting" || type === "minecraft:smoking" || type === "minecraft:campfire_cooking") {
		return `${PROCESSES[type]()} : ${ingredient(recipe.ingredient)} → ${result(recipe.result)}`;
	}
	const process = PROCESSES[type];
	if (process !== undefined && Array.isArray(recipe.results)) {
		const heat =
			recipe.heat_requirement === undefined
				? ""
				: `, ${HEAT[recipe.heat_requirement] ?? recipe.heat_requirement}`;
		const inputs = [
			...(recipe.ingredients ?? []),
			...(recipe.fluid_ingredients ?? []),
		].map(ingredient);
		const outputs = recipe.results.map((entry) => result(entry));
		const keep = recipe.keep_held_item ? " (l'objet tenu n'est pas consommé)" : "";
		return `${process()}${heat} : ${inputs.join(" + ")} → ${outputs.join(" + ")}${keep}`;
	}
	unhandled.add(type);
	return `\`${JSON.stringify(recipe)}\``;
}

function outputs(recipe) {
	if (recipe.result?.id !== undefined) {
		return [recipe.result.id];
	}
	if (recipe.type === "create:sequenced_assembly") {
		return [recipe.results[0].id];
	}
	// Byproducts (a chance, or past the first result) are not why one runs a recipe.
	return (recipe.results ?? [])
		.filter((entry, index) => index === 0 || entry.chance === undefined)
		.map((entry) => entry.id);
}

// ---------- recipes ----------

const recipes = await mapLimit(recipePaths, 24, async (path) => ({
	path,
	recipe: await get(path),
}));

const byOutput = new Map();
let kept = 0;
for (const { recipe } of recipes) {
	// Recipes computed in code (copying a schematic, dyeing a toolbox) carry no data to show.
	if (needsOtherMod(recipe) || CODE_ONLY.has(recipe.type)) {
		continue;
	}
	kept++;
	const text = render(recipe);
	for (const id of new Set(outputs(recipe))) {
		const list = byOutput.get(id) ?? [];
		list.push(text);
		byOutput.set(id, list);
	}
}

const sections = [...byOutput.entries()]
	.map(([id, texts]) => ({
		name: itemName(id),
		text: `## ${label(id)}\n\n${texts.map((text) => `- ${text.replaceAll("\n", "\n  ")}`).join("\n")}\n`,
	}))
	.sort((a, b) => a.name.localeCompare(b.name, "en"));

/** Splits sections into files of at most CHUNK characters, never inside an initial's run. */
function chunk(list, key) {
	const groups = [];
	for (const section of list) {
		const initial = key(section);
		const last = groups.at(-1);
		const size = last === undefined ? 0 : last.text.length + section.text.length;
		if (last !== undefined && (size <= CHUNK || last.to === initial)) {
			last.text += `\n${section.text}`;
			last.to = initial;
		} else {
			groups.push({ from: initial, to: initial, text: section.text });
		}
	}
	return groups;
}

const initialOf = (section) => {
	const letter = section.name.charAt(0).toLowerCase();
	return /[a-z]/.test(letter) ? letter : "a";
};

const recipeFiles = chunk(sections, initialOf).map((group) => ({
	...group,
	path: `references/recettes-${group.from}-${group.to}.md`,
}));

// ---------- Ponder ----------

const scenes = new Map();
for (const [key, value] of Object.entries(lang)) {
	const match = /^create\.ponder\.([a-z0-9_]+)\.(header|text_(\d+))$/.exec(key);
	if (match === null) {
		continue;
	}
	const scene = scenes.get(match[1]) ?? { header: "", lines: [] };
	if (match[2] === "header") {
		scene.header = value;
	} else {
		scene.lines.push([Number(match[3]), value]);
	}
	scenes.set(match[1], scene);
}
const ponderSections = [...scenes.entries()]
	.sort(([a], [b]) => a.localeCompare(b, "en"))
	.map(([id, scene]) => ({
		name: id,
		text: `## ${id} : ${scene.header}\n\n${scene.lines
			.sort(([a], [b]) => a - b)
			.map(([, line]) => `- ${line.replaceAll("\n", " ")}`)
			.join("\n")}\n`,
	}));
const ponderFiles = chunk(ponderSections, initialOf).map((group) => ({
	...group,
	path: `references/ponder-${group.from}-${group.to}.md`,
}));

if (unhandled.size > 0) {
	throw new Error(`Unrendered recipe parts:\n${[...unhandled].join("\n")}`);
}

// ---------- write ----------

rmSync(join(here, "build"), { recursive: true, force: true });
mkdirSync(join(out, "references"), { recursive: true });
cpSync(join(here, "minecraft-create", "references"), join(out, "references"), {
	recursive: true,
});
cpSync(join(here, "minecraft"), join(here, "build", "minecraft"), {
	recursive: true,
});

const source = `Create ${CREATE_VERSION} pour Minecraft ${MC_VERSION}, fichiers générés du dépôt ${REPO} (tag ${TAG}), licence MIT. Voir LICENSE-create.txt.`;
for (const file of recipeFiles) {
	writeFileSync(
		join(out, file.path),
		`# Recettes de Create : objets de ${file.from.toUpperCase()} à ${file.to.toUpperCase()}\n\n${source}\nNoms en anglais, rangés par ordre alphabétique.\n\n${file.text}`,
	);
}
for (const file of ponderFiles) {
	writeFileSync(
		join(out, file.path),
		`# Guide Ponder de Create : scènes de ${file.from.toUpperCase()} à ${file.to.toUpperCase()}\n\n${source}\nChaque scène est une leçon animée du jeu ; son nom est souvent celui du bloc, en anglais.\n\n${file.text}`,
	);
}

const table = (files) =>
	files
		.map(
			(file) =>
				`- \`${file.path}\` : ${file.from.toUpperCase()} à ${file.to.toUpperCase()}`,
		)
		.join("\n");
const skill = readFileSync(join(here, "minecraft-create", "SKILL.md"), "utf8")
	.replaceAll("{{CREATE_VERSION}}", CREATE_VERSION)
	.replaceAll("{{MC_VERSION}}", MC_VERSION)
	.replace("{{RECETTES}}", table(recipeFiles))
	.replace(
		"{{PONDER}}",
		`Le texte du guide Ponder, scène par scène, rangé par l'initiale du nom anglais de la scène : ${ponderFiles.map((file) => `\`${file.path}\``).join(", ")}`,
	);
if (/\{\{/.test(skill)) {
	throw new Error("Unfilled placeholder in SKILL.md");
}
writeFileSync(join(out, "SKILL.md"), skill);

const license = await (await fetch(`${RAW}LICENSE.md`)).text();
const mit = license.slice(license.indexOf("MIT License"));
writeFileSync(
	join(out, "LICENSE-create.txt"),
	`Les fichiers references/recettes-* et references/ponder-* reprennent des données générées de Create (${REPO}, tag ${TAG}), sous la licence suivante.\n\n${mit}`,
);

rmSync(join(here, "dist"), { recursive: true, force: true });
mkdirSync(join(here, "dist"));
for (const name of ["minecraft", "minecraft-create"]) {
	execFileSync("zip", ["-rqX", join(here, "dist", `${name}.skill`), name], {
		cwd: join(here, "build"),
	});
}

console.log(
	`${kept} recipes (${recipePaths.length - kept} for other mods skipped), ${byOutput.size} items, ${scenes.size} Ponder scenes`,
);
for (const file of [...recipeFiles, ...ponderFiles]) {
	console.log(`${file.path}  ${file.text.length} chars`);
}
