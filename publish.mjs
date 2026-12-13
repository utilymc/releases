// Publishes a release of a UtilyMC product: the jars become the assets of a GitHub release in utilymc/releases
// (tag <product>-<version>), and index.json lists them. utilymc.net reads index.json: its download buttons lead to
// Modrinth once the version is there, otherwise to this release.
//
//   node publish.mjs <product> <version> <folder with the jars> [--channel stable|beta|alpha] [--published YYYY-MM-DD] [--dry]
//
// A jar's name says its Minecraft version: <anything>-<minecraft>-<version>.jar (e.g. utily-fabric-26.3-1.0.0.jar).
// --dry only writes index.json. Without it the GitHub release is created first (gh, logged in), then index.json is
// written; commit and push index.json afterwards. No dependencies besides Node 20+ and the GitHub CLI.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = 'utilymc/releases';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const INDEX = path.join(ROOT, 'index.json');

const args = process.argv.slice(2);
const flag = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const [product, version, dir] = args.filter((a, i) => !a.startsWith('--') && !['--channel', '--published'].includes(args[i - 1]));
if (!product || !version || !dir) {
	console.error('usage: node publish.mjs <product> <version> <folder with the jars> [--channel stable|beta|alpha] [--published YYYY-MM-DD] [--dry]');
	process.exit(1);
}
const channel = flag('--channel', 'stable');
if (!['stable', 'beta', 'alpha'].includes(channel)) throw new Error(`unknown channel ${channel}`);
const published = flag('--published', new Date().toISOString().slice(0, 10));
const dry = args.includes('--dry');

const index = JSON.parse(fs.readFileSync(INDEX, 'utf8'));
const prod = index.products[product];
if (!prod) throw new Error(`${product} is not in index.json; add it to "products" first`);

const escaped = version.replace(/[.+]/g, '\\$&');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jar') && new RegExp(`-${escaped}\\.jar$`).test(f)).sort().map((file) => {
	const m = file.match(new RegExp(`-(\\d+(?:\\.\\d+)+)-${escaped}\\.jar$`));
	if (!m) throw new Error(`${file}: no Minecraft version in the name`);
	const bytes = fs.readFileSync(path.join(dir, file));
	return { minecraft: m[1], file, size: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
});
if (!files.length) throw new Error(`no jars ending in -${version}.jar in ${dir}`);

const tag = `${product}-${version}`;
if (!dry) {
	const notes = `${prod.name} ${version} (${channel}).\n\n` + files.map((f) => `- Minecraft ${f.minecraft}: \`${f.file}\``).join('\n');
	execFileSync('gh', ['release', 'create', tag, ...files.map((f) => path.join(dir, f.file)), '--repo', REPO, '--title', `${prod.name} ${version}`,
		'--notes', notes, ...(channel === 'stable' ? [] : ['--prerelease'])], { stdio: 'inherit' });
}

const entry = { version, channel, published, tag, files };
prod.versions = [entry, ...prod.versions.filter((v) => v.version !== version)];
prod.versions.sort((a, b) => b.published.localeCompare(a.published));
const newest = (ch) => prod.versions.find((v) => v.channel === ch)?.version ?? null;
prod.latest = { stable: newest('stable'), beta: newest('beta'), alpha: newest('alpha') };
fs.writeFileSync(INDEX, JSON.stringify(index, null, '\t') + '\n');
console.log(`${tag}: ${files.length} jar(s)${dry ? ' (dry: no GitHub release)' : ''}; index.json written, now commit and push it`);
