// Adds or updates a version of a UtilyMC product in this repository, or checks every version.
//
//   node new-version.mjs <product> <version> [options]
//   node new-version.mjs check
//
// <product> is the folder (utily, shield). The script creates <product>/<version>/ if needed, copies the jars, writes
// <product>/<version>/index.yml (size and SHA-256 of every jar, the release notes and pictures it finds in the folder)
// and updates the overview <product>/index.yml (every version with its status, the newest released one per channel).
// Run it again after adding notes, pictures or jars: it keeps what it does not get told.
//
// Options:
//   --jars <folder>        copy the jars of this version from <folder> (names end in -<loader>-<minecraft>-<version>.jar)
//   --channel <channel>    stable, beta or alpha (default: as before, else stable)
//   --status <status>      released or unreleased (default: as before, else unreleased)
//   --published <date>     YYYY-MM-DD (default: as before, else today once the status is released)
//   --minecraft <list>     Minecraft versions, comma separated, while there are no jars yet
//   --loader <loader>      loader of jars whose name has none (default: fabric)
//   --name <name>          the product's name, needed for a new product (e.g. "Utily Shield")
//   --modrinth <slug>      the product's Modrinth project
//
// `check` reads every index.yml and compares it with the files: jar sizes and SHA-256, notes and pictures.
//
// No dependencies besides Node 20+. The YAML here is a small subset: maps, lists, strings, numbers, null, true/false.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CHANNELS = ['stable', 'beta', 'alpha'];
const STATUSES = ['released', 'unreleased'];
const LOADERS = ['fabric', 'neoforge', 'forge', 'quilt'];
const LANGUAGE = /^[a-z]{2,3}_[a-z]{2,3}$/;

// ------------------------------------------------------------------------------------------------ YAML

function stripComment(line) {
	let quote = null;
	for (let i = 0; i < line.length; i++) {
		const c = line[i];
		if (quote) {
			if (c === '\\' && quote === '"') i++;
			else if (c === quote) quote = null;
		} else if (c === '"' || c === "'") quote = c;
		else if (c === '#' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
	}
	return line;
}

function scalar(s, where) {
	s = s.trim();
	if (s.startsWith('"')) {
		try { return JSON.parse(s); } catch { throw new Error(`${where}: bad string ${s}`); }
	}
	if (s.startsWith("'")) {
		if (!/^'(?:[^']|'')*'$/.test(s)) throw new Error(`${where}: bad string ${s}`);
		return s.slice(1, -1).replace(/''/g, "'");
	}
	if (s === '[]') return [];
	if (s === '{}') return {};
	if (s.startsWith('[') && s.endsWith(']')) return s.slice(1, -1).split(',').map((x) => scalar(x, where));
	if (/^[|>]/.test(s) || s.startsWith('{') || s.startsWith('&') || s.startsWith('*')) throw new Error(`${where}: not supported here: ${s}`);
	if (/^(null|Null|NULL|~)$/.test(s)) return null;
	if (/^(true|True|TRUE)$/.test(s)) return true;
	if (/^(false|False|FALSE)$/.test(s)) return false;
	if (/^[-+]?\d+$/.test(s)) return Number(s);
	if (/^[-+]?(\d+\.\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return Number(s);
	return s;
}

export function parseYaml(text, name = 'yaml') {
	const lines = [];
	text.replace(/^﻿/, '').split(/\r?\n/).forEach((raw, i) => {
		const s = stripComment(raw).replace(/\s+$/, '');
		if (!s.trim()) return;
		const lead = s.match(/^\s*/)[0];
		if (lead.includes('\t')) throw new Error(`${name}:${i + 1}: tabs are not allowed for indentation`);
		lines.push({ indent: lead.length, text: s.trim(), n: i + 1 });
	});
	let pos = 0;
	const where = (l) => `${name}:${l.n}`;
	const isItem = (l) => l.text === '-' || l.text.startsWith('- ');

	function block(indent) {
		return isItem(lines[pos]) ? list(indent) : map(indent);
	}

	function list(indent) {
		const out = [];
		while (pos < lines.length && lines[pos].indent === indent && isItem(lines[pos])) {
			const line = lines[pos];
			const rest = line.text.slice(1).trimStart();
			if (!rest) {
				pos++;
				out.push(pos < lines.length && lines[pos].indent > indent ? block(lines[pos].indent) : null);
			} else if (/^("(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|[^\s"'#\-[{][^:]*?)\s*:(\s|$)/.test(rest)) {
				// a map that starts on the item's line: read that line as if it stood on its own, further in
				const inner = indent + (line.text.length - rest.length);
				lines[pos] = { indent: inner, text: rest, n: line.n };
				out.push(map(inner));
			} else {
				pos++;
				out.push(scalar(rest, where(line)));
			}
		}
		if (pos < lines.length && lines[pos].indent > indent) throw new Error(`${where(lines[pos])}: unexpected indentation`);
		return out;
	}

	function map(indent) {
		const out = {};
		while (pos < lines.length && lines[pos].indent === indent && !isItem(lines[pos])) {
			const line = lines[pos];
			const m = line.text.match(/^("(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|[^\s"'#\-[{][^:]*?)\s*:(?:\s+(.*))?$/);
			if (!m) throw new Error(`${where(line)}: cannot read "${line.text}"`);
			const key = /^["']/.test(m[1]) ? String(scalar(m[1], where(line))) : m[1];
			if (key in out) throw new Error(`${where(line)}: ${key} twice`);
			pos++;
			const next = lines[pos];
			if (m[2] != null && m[2] !== '') out[key] = scalar(m[2], where(line));
			else if (next && next.indent > indent) out[key] = block(next.indent);
			else if (next && next.indent === indent && isItem(next)) out[key] = list(indent);
			else out[key] = null;
		}
		if (pos < lines.length && lines[pos].indent > indent) throw new Error(`${where(lines[pos])}: unexpected indentation`);
		return out;
	}

	if (!lines.length) return null;
	if (lines[0].indent !== 0) throw new Error(`${where(lines[0])}: the first line must not be indented`);
	const value = block(0);
	if (pos < lines.length) throw new Error(`${where(lines[pos])}: cannot read "${lines[pos].text}"`);
	return value;
}

function yamlScalar(v) {
	if (v == null) return 'null';
	if (typeof v === 'number' || typeof v === 'boolean') return String(v);
	const s = String(v);
	// quoted when plain YAML would read it as something else: numbers, versions like 26.2, dates, null, true …
	const plain = /^[A-Za-z_\/][\w .,\/()+@&-]*$/.test(s) && !/^(null|Null|NULL|true|True|TRUE|false|False|FALSE|yes|no|on|off|y|n)$/i.test(s) && !/\s$/.test(s);
	return plain && !/^[0-9a-f]{40,}$/.test(s) ? s : JSON.stringify(s);
}

export function dumpYaml(value, indent = '') {
	const out = [];
	const isMap = (v) => v && typeof v === 'object' && !Array.isArray(v);
	const entry = (head, v, ind) => {
		if (Array.isArray(v)) {
			if (!v.length) return [`${head} []`];
			return [head, ...dumpList(v, ind)];
		}
		if (isMap(v)) {
			if (!Object.keys(v).length) return [`${head} {}`];
			return [head, ...dumpMap(v, ind + '  ')];
		}
		return [`${head} ${yamlScalar(v)}`];
	};
	const dumpMap = (obj, ind) => Object.entries(obj).flatMap(([k, v]) => entry(`${ind}${yamlScalar(k)}:`, v, ind));
	const dumpList = (arr, ind) => arr.flatMap((item) => {
		if (isMap(item) && Object.keys(item).length) {
			const lines = dumpMap(item, ind + '  ');
			lines[0] = `${ind}- ${lines[0].slice(ind.length + 2)}`;
			return lines;
		}
		if (Array.isArray(item) && item.length) throw new Error('lists in lists are not supported');
		return [`${ind}- ${isMap(item) ? '{}' : Array.isArray(item) ? '[]' : yamlScalar(item)}`];
	});
	out.push(...(Array.isArray(value) ? dumpList(value, indent) : dumpMap(value, indent)));
	return out.join('\n') + '\n';
}

// ------------------------------------------------------------------------------------------------ helpers

const fail = (msg) => { console.error(msg); process.exit(1); };

function compareVersions(a, b) {
	// 1.21.11 > 1.21.2; 0.1.0 > 0.1.0-beta.1
	const [ma, pa = ''] = String(a).split('-', 2);
	const [mb, pb = ''] = String(b).split('-', 2);
	const na = ma.split('.').map(Number), nb = mb.split('.').map(Number);
	for (let i = 0; i < Math.max(na.length, nb.length); i++) {
		const d = (na[i] || 0) - (nb[i] || 0);
		if (d) return d;
	}
	if (pa === pb) return 0;
	if (!pa) return 1;
	if (!pb) return -1;
	return pa.localeCompare(pb, 'en', { numeric: true });
}

const readYaml = (file) => (fs.existsSync(file) ? parseYaml(fs.readFileSync(file, 'utf8'), path.relative(ROOT, file)) : null);

function writeYaml(file, comment, value) {
	fs.writeFileSync(file, comment.map((l) => `# ${l}`.trimEnd()).join('\n') + '\n\n' + dumpYaml(value));
}

const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function jarInfo(name, version, defaultLoader) {
	const m = name.match(new RegExp(`^(.+?)-(?:(${LOADERS.join('|')})-)?(\\d[\\w.]*?)-${escape(version)}\\.jar$`));
	if (!m) return null;
	return { loader: m[2] || defaultLoader, minecraft: m[3] };
}

// the notes (<language>.note.md) and pictures (images/<language>.<name>.<ext>) of a version folder
function notesAndImages(dir) {
	const notes = fs.readdirSync(dir).filter((f) => /\.note\.md$/.test(f)).map((f) => f.slice(0, -'.note.md'.length));
	for (const l of notes) if (!LANGUAGE.test(l)) fail(`${dir}: ${l}.note.md: the name must start with a language like en_us`);
	const imgDir = path.join(dir, 'images');
	const images = fs.existsSync(imgDir) ? fs.readdirSync(imgDir).filter((f) => !f.startsWith('.')) : [];
	for (const f of images) if (!/^[a-z]{2,3}_[a-z]{2,3}\.[\w-]+\.(webp|png|jpg|gif)$/.test(f)) fail(`${imgDir}: ${f}: name pictures <language>.<name>.webp, e.g. en_us.banner.webp`);
	const byLang = (a, b) => (a === b ? 0 : a === 'en_us' ? -1 : b === 'en_us' ? 1 : a.localeCompare(b));
	notes.sort(byLang);
	images.sort((a, b) => byLang(a.split('.')[0], b.split('.')[0]) || a.localeCompare(b));
	return { notes, images };
}

// ------------------------------------------------------------------------------------------------ the overview

function writeOverview(product, meta) {
	const dir = path.join(ROOT, product);
	const versions = fs.readdirSync(dir, { withFileTypes: true })
		.filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'index.yml')))
		.map((d) => readYaml(path.join(dir, d.name, 'index.yml')))
		.sort((a, b) => compareVersions(b.version, a.version));
	const latest = Object.fromEntries(CHANNELS.map((c) => [c, versions.find((v) => v.channel === c && v.status === 'released')?.version ?? null]));
	const overview = {
		name: meta.name,
		modrinth: meta.modrinth ?? null,
		latest,
		versions: versions.map((v) => ({ version: v.version, channel: v.channel, status: v.status, published: v.published ?? null })),
	};
	writeYaml(path.join(dir, 'index.yml'), [
		`${meta.name}: every version with its channel and status, and the newest released version per channel.`,
		'Written by new-version.mjs. Details of a version: <version>/index.yml.',
	], overview);
	return overview;
}

// ------------------------------------------------------------------------------------------------ add or update

function addVersion(product, version, opts) {
	if (!/^[a-z][\w-]*$/.test(product)) fail(`bad product folder: ${product}`);
	if (!/^\d+(\.\d+)*(-[\w.]+)?$/.test(version)) fail(`bad version: ${version}`);
	const pdir = path.join(ROOT, product);
	const old = readYaml(path.join(pdir, 'index.yml'));
	const meta = { name: opts.name ?? old?.name, modrinth: opts.modrinth !== undefined ? opts.modrinth : old?.modrinth ?? null };
	if (!meta.name) fail(`${product} is new: give its name with --name "<name>"`);

	const dir = path.join(pdir, version);
	fs.mkdirSync(path.join(dir, 'images'), { recursive: true });
	const before = readYaml(path.join(dir, 'index.yml')) || {};
	const loader = opts.loader || 'fabric';

	if (opts.jars) {
		const src = path.resolve(opts.jars);
		const jars = fs.readdirSync(src).filter((f) => jarInfo(f, version, loader));
		if (!jars.length) fail(`${src}: no jar ending in -<minecraft>-${version}.jar`);
		for (const f of jars) fs.copyFileSync(path.join(src, f), path.join(dir, f));
		console.log(`copied ${jars.length} jar(s) from ${src}`);
	}

	const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jar')).map((f) => {
		const info = jarInfo(f, version, loader);
		if (!info) fail(`${dir}: ${f} does not end in -<minecraft>-${version}.jar`);
		const file = path.join(dir, f);
		return { file: f, minecraft: info.minecraft, loader: info.loader, size: fs.statSync(file).size, sha256: sha256(file) };
	}).sort((a, b) => compareVersions(a.minecraft, b.minecraft) || a.loader.localeCompare(b.loader));

	const channel = opts.channel || before.channel || 'stable';
	if (!CHANNELS.includes(channel)) fail(`channel must be one of ${CHANNELS.join(', ')}`);
	const status = opts.status || before.status || 'unreleased';
	if (!STATUSES.includes(status)) fail(`status must be one of ${STATUSES.join(', ')}`);
	if (status === 'released' && !files.length) fail('a released version needs its jars (--jars <folder>)');
	let published = opts.published ?? before.published ?? null;
	if (status === 'released' && !published) published = new Date().toISOString().slice(0, 10);
	if (published && !/^\d{4}-\d{2}-\d{2}$/.test(published)) fail('published must be YYYY-MM-DD');

	const minecraft = files.length
		? [...new Set(files.map((f) => f.minecraft))]
		: opts.minecraft ? opts.minecraft.split(',').map((s) => s.trim()).filter(Boolean) : before.minecraft || [];
	const loaders = files.length ? [...new Set(files.map((f) => f.loader))] : before.loaders || [loader];
	const { notes, images } = notesAndImages(dir);
	if (!notes.includes('en_us')) console.warn(`note: ${product}/${version} has no en_us.note.md yet (English is the fallback for every language)`);

	const index = { version, channel, status, published, loaders, minecraft, files, notes, images };
	writeYaml(path.join(dir, 'index.yml'), [
		`${meta.name} ${version}. Written by new-version.mjs: size and SHA-256 come from the jars in this folder,`,
		'notes and images from the files next to it. Run it again after changing them.',
	], index);
	const overview = writeOverview(product, meta);
	console.log(`${product}/${version}: ${channel}, ${status}${published ? `, ${published}` : ''}, ${files.length} jar(s), notes ${notes.join(' ') || '-'}, ${images.length} picture(s)`);
	console.log(`${product}/index.yml: latest ${CHANNELS.map((c) => `${c} ${overview.latest[c] ?? '-'}`).join(', ')}`);
}

// ------------------------------------------------------------------------------------------------ check

function check() {
	let problems = 0;
	const bad = (msg) => { problems++; console.error('  ' + msg); };
	const products = fs.readdirSync(ROOT, { withFileTypes: true })
		.filter((d) => d.isDirectory() && fs.existsSync(path.join(ROOT, d.name, 'index.yml')));
	for (const p of products) {
		const overview = readYaml(path.join(ROOT, p.name, 'index.yml'));
		console.log(`${p.name}: ${overview.name}, ${overview.versions.length} version(s)`);
		for (const entry of overview.versions) {
			const dir = path.join(ROOT, p.name, entry.version);
			const v = readYaml(path.join(dir, 'index.yml'));
			if (!v) { bad(`${entry.version}: no index.yml`); continue; }
			for (const k of ['channel', 'status']) if (v[k] !== entry[k]) bad(`${entry.version}: ${k} is ${v[k]} but ${entry[k]} in the overview`);
			const jars = fs.readdirSync(dir).filter((f) => f.endsWith('.jar'));
			for (const f of v.files) {
				const file = path.join(dir, f.file);
				if (!fs.existsSync(file)) { bad(`${entry.version}: ${f.file} is missing`); continue; }
				if (fs.statSync(file).size !== f.size) bad(`${entry.version}: ${f.file} has another size`);
				if (sha256(file) !== f.sha256) bad(`${entry.version}: ${f.file} has another SHA-256`);
			}
			for (const f of jars) if (!v.files.some((x) => x.file === f)) bad(`${entry.version}: ${f} is not in index.yml`);
			const found = notesAndImages(dir);
			if (JSON.stringify(found.notes) !== JSON.stringify(v.notes)) bad(`${entry.version}: notes ${found.notes} in the folder, ${v.notes} in index.yml`);
			if (JSON.stringify(found.images) !== JSON.stringify(v.images)) bad(`${entry.version}: pictures in the folder and in index.yml differ`);
			if (v.status === 'released' && !v.files.length) bad(`${entry.version}: released without jars`);
			console.log(`  ${entry.version} ${v.channel} ${v.status}: ${v.files.length} jar(s), notes ${v.notes.join(' ') || '-'}, ${v.images.length} picture(s)`);
		}
		for (const c of CHANNELS) {
			const want = overview.versions.find((v) => v.channel === c && v.status === 'released')?.version ?? null;
			if ((overview.latest?.[c] ?? null) !== want) bad(`latest ${c} should be ${want}`);
		}
	}
	if (problems) fail(`${problems} problem(s)`);
	console.log('everything matches');
}

// ------------------------------------------------------------------------------------------------ main

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	const args = process.argv.slice(2);
	if (args[0] === 'check') check();
	else {
		const pos = [], opts = {};
		for (let i = 0; i < args.length; i++) {
			if (args[i].startsWith('--')) {
				const k = args[i].slice(2);
				const v = args[++i];
				if (v == null) fail(`--${k} needs a value`);
				opts[k] = k === 'modrinth' && v === 'none' ? null : v;
			} else pos.push(args[i]);
		}
		if (pos.length !== 2) fail('usage: node new-version.mjs <product> <version> [--jars <folder>] [--channel stable|beta|alpha] [--status released|unreleased] [--published YYYY-MM-DD]\n       node new-version.mjs check');
		addVersion(pos[0], pos[1], opts);
	}
}
