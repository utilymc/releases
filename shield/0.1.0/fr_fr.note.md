# Utily Shield 0.1.0 Alpha

La première alpha d'Utily Shield, qui protège ton jeu contre les attaques venues de l'extérieur. Il commence par les polices, la cible de Minecraft2Shell.

## Nouveautés

- **Polices dans la sandbox (Minecraft2Shell)** : les polices des packs de ressources n'atteignent jamais le FreeType du jeu. Shield fait tourner FreeType 2.15.0 compilé en WebAssembly dans une sandbox au sein de Java, pour qu'une attaque reste enfermée dedans
- **Le texte reste identique** : la sandbox dessine les polices comme Minecraft, hinting compris
- **Toutes les sources** : ton dossier de packs de ressources, les packs de ressources des serveurs et ceux des mondes
- **En arrière-plan** : pas de menu ni de demandes, tout continue de fonctionner
- **Minecraft 1.21 à 26.4** : un jar par version, Fabric Loader 0.17 ou plus récent, pas besoin de Fabric API
- **Avec Utily ou tout seul** : si Utily est installé, Shield s'affiche comme une partie d'Utily

## Bon à savoir

- Les polices qu'un autre mod ouvre lui-même dans FreeType se chargent sans hinting (`FT_LOAD_NO_HINTING` et `FT_LOAD_NO_AUTOHINT`), donc FreeType n'exécute jamais leurs programmes de hinting.
- Shield est une couche en plus, pas un remplacement des mises à jour : garde Minecraft et tes mods à jour et n'accepte les packs de ressources que des serveurs en qui tu as confiance.
- C'est une alpha. Les shaders, les images et les sons ne sont pas encore dans la sandbox ; les shaders viennent ensuite.
- Open source sous GPL-3.0.
