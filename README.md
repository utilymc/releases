# UtilyMC releases

Every release of the UtilyMC mods: the jars, the release notes and their pictures, one folder per product and version.
The download buttons on [utilymc.net](https://utilymc.net) lead to Modrinth once a version is there, otherwise straight
to the jar here.

```
utily/                      Utily
  index.yml                 overview: name, Modrinth project, newest version per channel, every version with its status
  1.0.0/
    index.yml               details: channel, status, date, loaders, Minecraft versions, every jar with size and SHA-256
    en_us.note.md           release notes, one file per language
    de_de.note.md
    fr_fr.note.md
    images/
      en_us.banner.webp     pictures of the notes: <language>.<name>.webp
    utily-fabric-26.3-1.0.0.jar
    …                       one jar per Minecraft version
shield/                     Utily Shield, the same layout
```

## Languages

Files that differ by language start with the language, as in Minecraft: `en_us`, `de_de`, `fr_fr`. English is the
fallback: when a note or a picture is missing in a language, the English one is used.

## Channels and status

- **Channel**: `stable`, `beta` or `alpha`.
- **Status**: `released` (the jars are here and may be downloaded) or `unreleased` (prepared, not out yet, no jars).

`latest` in a product's `index.yml` names the newest released version of every channel (`null` when there is none).

## index.yml

The overview, `utily/index.yml`:

```yaml
name: Utily
modrinth: utily
latest:
  stable: "1.0.0"
  beta: null
  alpha: null
versions:
- version: "1.0.0"
  channel: stable
  status: released
  published: "2026-11-25"
```

A version, `utily/1.0.0/index.yml`:

```yaml
version: "1.0.0"
channel: stable
status: released
published: "2026-11-25"
loaders:
- fabric
minecraft:
- "1.21.11"
- "26.3"
files:
- file: utily-fabric-26.3-1.0.0.jar
  minecraft: "26.3"
  loader: fabric
  size: 8268443
  sha256: "9161ab29bf74e987576c323315d38715530976b08203ebb3f19604f4869e49a4"
notes:
- en_us
- de_de
images:
- en_us.banner.webp
```

The files use a small part of YAML only: maps, lists, strings, numbers, `null`. Versions and dates are always quoted,
so `26.2` stays a string.

To check a download, compare its SHA-256 with `sha256` in the version's `index.yml`.

## Adding a version

```
node new-version.mjs <product> <version> [options]
```

It creates the version's folder, copies the jars (their names end in `-<loader>-<minecraft>-<version>.jar`), writes the
version's `index.yml` with size and SHA-256 of every jar, the notes and the pictures it finds in the folder, and
updates the product's overview. Run it again after adding notes, pictures or jars; it keeps what it is not told.

| Option | |
| --- | --- |
| `--jars <folder>` | copy the jars of this version from the folder |
| `--channel stable\|beta\|alpha` | default: as before, else `stable` |
| `--status released\|unreleased` | default: as before, else `unreleased`; `released` needs the jars |
| `--published YYYY-MM-DD` | default: as before, else today once released |
| `--minecraft 1.21,26.4` | the Minecraft versions while there are no jars yet |
| `--name "<name>"`, `--modrinth <slug>` | for a new product |

Examples:

```
node new-version.mjs utily 1.1.0 --jars <folder with the jars> --status released
node new-version.mjs shield 0.1.0 --jars <folder with the jars> --status released
```

`node new-version.mjs check` compares every `index.yml` with the files (sizes, SHA-256, notes, pictures).

Node 20 or newer, nothing else.
