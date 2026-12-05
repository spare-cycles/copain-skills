// Checks every skill in catalog/ against what Copain accepts and reads, so a skill that Copain
// would refuse, or read only in part, fails here first; then checks the MCP servers in
// mcp/servers.json against the rules Copain applies when it adds one.
//
// Usage: node scripts/check.mjs   (Node 22+)
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const catalog = join(dirname(fileURLToPath(import.meta.url)), "..", "catalog");

/** Copain refuses a skill whose SKILL.md and files hold more characters than this. */
const MAX_SKILL_TEXT = 2 * 1024 * 1024;
/** Copain's lire_fichier_competence tool returns at most this many characters of a file. */
const MAX_FILE_CHARS = 100_000;
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function files(folder) {
	return readdirSync(folder).flatMap((name) => {
		const path = join(folder, name);
		return statSync(path).isDirectory() ? files(path) : [path];
	});
}

/** The front matter fields Copain reads: a plain or folded (`>-`) scalar on one key. */
function field(header, key) {
	const lines = header.split("\n");
	const start = lines.findIndex((line) => line.startsWith(`${key}:`));
	if (start === -1) {
		return "";
	}
	const first = lines[start].slice(key.length + 1).trim();
	if (first !== ">-" && first !== ">") {
		return first.replace(/^["']|["']$/g, "");
	}
	const folded = [];
	for (const line of lines.slice(start + 1)) {
		if (!/^\s/.test(line)) {
			break;
		}
		folded.push(line.trim());
	}
	return folded.join(" ").trim();
}

const problems = [];
const skills = readdirSync(catalog).filter((name) =>
	statSync(join(catalog, name)).isDirectory(),
);
for (const skill of skills) {
	const folder = join(catalog, skill);
	const fail = (message) => problems.push(`catalog/${skill}: ${message}`);
	const all = files(folder);
	const texts = new Map();
	for (const path of all) {
		const shown = relative(folder, path);
		if (shown !== "SKILL.md" && shown.endsWith("/SKILL.md")) {
			fail(`${shown}: a SKILL.md inside a skill makes Copain treat it as part of this one`);
		}
		try {
			texts.set(
				shown,
				new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(path)),
			);
		} catch {
			fail(`${shown}: not UTF-8 text, Copain leaves it out`);
		}
	}
	const skillMd = texts.get("SKILL.md");
	if (skillMd === undefined) {
		fail("no SKILL.md");
		continue;
	}
	const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(skillMd)?.[1];
	if (header === undefined) {
		fail("SKILL.md has no front matter");
		continue;
	}
	const name = field(header, "name");
	const description = field(header, "description");
	if (name !== skill) {
		fail(`name "${name}" differs from the folder name`);
	}
	if (!NAME.test(name) || name.length > 64) {
		fail(`name "${name}": lowercase letters, digits and hyphens, 64 at most`);
	}
	if (description === "" || description.length > 1024) {
		fail(`description: ${description.length} characters, 1 to 1024 expected`);
	}
	let total = 0;
	for (const [shown, text] of texts) {
		total += text.length;
		if (shown !== "SKILL.md" && text.length > MAX_FILE_CHARS) {
			fail(`${shown}: ${text.length} characters, Copain reads ${MAX_FILE_CHARS} at most`);
		}
	}
	if (total > MAX_SKILL_TEXT) {
		fail(`${total} characters in all, Copain accepts ${MAX_SKILL_TEXT} at most`);
	}
	for (const [shown, text] of texts) {
		for (const [, path] of text.matchAll(/`(references\/[^`\s]+)`/g)) {
			// `references/ponder-...` names a family of files, not one.
			if (!/\.\.\.|…/.test(path) && !texts.has(path)) {
				fail(`${shown} mentions ${path}, which does not exist`);
			}
		}
	}
	console.log(`catalog/${skill}: ${texts.size} files, ${total} characters`);
}

if (skills.length === 0) {
	problems.push("catalog/ holds no skill");
}

/** Copain keeps at most this many MCP servers and this many tools switched on in all. */
const MAX_MCP_SERVERS = 10;
const MAX_MCP_TOOLS = 50;
/** Copain names a tool `mcp_<4-character code>_<tool>`; providers accept 64 of [A-Za-z0-9_-]. */
const MCP_TOOL_PREFIX = "mcp_xxxx_";
const MCP_TOOL_NAME = /^[A-Za-z0-9_-]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const mcpPath = join(dirname(fileURLToPath(import.meta.url)), "..", "mcp", "servers.json");
let mcp;
try {
	mcp = JSON.parse(readFileSync(mcpPath, "utf8"));
} catch (error) {
	problems.push(`mcp/servers.json: not readable JSON (${error.message})`);
}
if (mcp !== undefined) {
	const servers = mcp?.servers;
	if (!Array.isArray(servers) || servers.length === 0) {
		problems.push("mcp/servers.json: `servers` must be a non-empty array");
	} else {
		if (servers.length > MAX_MCP_SERVERS) {
			problems.push(`mcp/servers.json: ${servers.length} servers, Copain keeps ${MAX_MCP_SERVERS} at most`);
		}
		const ids = new Set();
		const urls = new Set();
		let tools = 0;
		for (const [index, server] of servers.entries()) {
			const text = (key) => (typeof server?.[key] === "string" ? server[key].trim() : "");
			const fail = (message) => problems.push(`mcp/servers.json: ${text("id") || `#${index}`}: ${message}`);
			const id = text("id");
			if (!NAME.test(id)) fail("id: lowercase letters, digits and hyphens");
			if (ids.has(id)) fail("id repeated");
			if (id !== "") ids.add(id);
			const name = text("name");
			if (name === "" || name.length > 40) fail(`name: ${name.length} characters, 1 to 40 expected`);
			const description = text("description");
			if (description === "" || description.length > 200) {
				fail(`description: ${description.length} characters, 1 to 200 expected`);
			}
			const url = text("url");
			if (!/^https:\/\/[^/?#\s]+/.test(url)) fail("url must start with https://");
			if (urls.has(url)) fail("url repeated");
			if (url !== "") urls.add(url);
			if (!/^https:\/\//.test(text("source"))) fail("source must start with https://");
			if (!DATE.test(text("checked"))) fail("checked: the date the server was probed, YYYY-MM-DD");
			const list = server?.tools;
			if (!Array.isArray(list) || list.length === 0) {
				fail("tools: the tools to switch on, a non-empty array");
				continue;
			}
			if (new Set(list).size !== list.length) fail("tools repeated");
			for (const tool of list) {
				const full = `${MCP_TOOL_PREFIX}${tool}`;
				if (typeof tool !== "string" || !MCP_TOOL_NAME.test(tool) || full.length > 64) {
					fail(`tool ${JSON.stringify(tool)}: Copain cannot name it ${full} (64 of [A-Za-z0-9_-])`);
				}
			}
			tools += list.length;
		}
		if (tools > MAX_MCP_TOOLS) {
			problems.push(`mcp/servers.json: ${tools} tools in all, Copain switches on ${MAX_MCP_TOOLS} at most`);
		}
		console.log(`mcp/servers.json: ${servers.length} servers, ${tools} tools`);
	}
}
if (problems.length > 0) {
	console.error(problems.join("\n"));
	process.exit(1);
}
