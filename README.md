# UtilyMC releases

The jars of every UtilyMC release, one GitHub release per product and version (tag `<product>-<version>`, e.g.
`utily-1.0.0`), with one jar per Minecraft version. Download them from the
[releases](https://github.com/utilymc/releases/releases) or from [utilymc.net](https://utilymc.net): its download
buttons lead to Modrinth once a version is there, otherwise here.

`index.json` lists every product with its Modrinth project, the newest version per channel and every version with its
jars (Minecraft version, file name, size and SHA-256):

```json
{
  "format": 1,
  "products": {
    "utily": {
      "name": "Utily",
      "modrinth": "utily",
      "latest": { "stable": "1.0.0", "beta": null, "alpha": null },
      "versions": [
        {
          "version": "1.0.0", "channel": "stable", "published": "2026-11-25", "tag": "utily-1.0.0",
          "files": [{ "minecraft": "26.3", "file": "utily-fabric-26.3-1.0.0.jar", "size": 8268443, "sha256": "…" }]
        }
      ]
    }
  }
}
```

## Publishing a release

```
node publish.mjs <product> <version> <folder with the jars> [--channel stable|beta|alpha] [--published YYYY-MM-DD]
```

It creates the GitHub release with the jars (needs the GitHub CLI, logged in) and writes `index.json`; then commit and
push `index.json`. A jar's name has to end in `-<minecraft>-<version>.jar`. `--dry` only writes `index.json`.
