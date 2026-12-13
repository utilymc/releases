[![Utily 1.0.0, la première version](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.banner.webp)](https://utilymc.net/fr/utily/changelog/1.0.0/)

**Utily 1.0.0** est la première version : un menu bien à lui pour Minecraft, avec un gestionnaire de mods qui active et désactive les mods pendant que le jeu tourne, un éditeur de HUD, des thèmes, un champ de vision stable, un index de tout ce qui existe dans le jeu et tes propres trackers de HUD. Voici ce qu'elle apporte, domaine par domaine. Chaque détail se trouve en jeu sous **Changelog → Details & history** et dans les [notes de version sur le site](https://utilymc.net/fr/utily/changelog/1.0.0/).

---

[![Menu et apparence](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.menu.webp)](https://utilymc.net/fr/utily/roadmap/menu/)

- Un menu à part : une **barre latérale** avec toutes les pages, le contenu au milieu et les détails à droite.
- Utily affiche ses textes avec **sa propre police**, pour qu'ils aient le même rendu avec n'importe quel pack de ressources.
- Ouvre-le avec le **bouton Utily** (écran titre et menu pause, LabyMod aussi) ou avec une touche. Il se rouvre exactement comme tu l'as laissé : même page, même sous-page et même position de défilement.
- Un **champ de recherche** trouve les pages, les éléments de HUD, les thèmes et les touches ; d'autres mods peuvent ajouter leurs propres résultats.
- La page **Settings** commence par une tuile par domaine et le changelog le plus récent ; chaque domaine s'ouvre avec des catégories repliables.
- L'entrée **Up** en haut de la barre latérale remonte d'un niveau et ne ferme jamais le menu ; Échap reste Back.

[![Gestionnaire de mods](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.mods.webp)](https://utilymc.net/fr/utily/roadmap/mods/)

- **Cherche, installe et mets à jour** des mods, packs de ressources, shaders, packs de données et modpacks depuis Modrinth, avec images, versions et les changements de chaque version.
- **Active et désactive des mods**, beaucoup d'entre eux **en direct, sans redémarrer**. Le moteur live ajoute aussi les mods qui utilisent des mixins pendant que le jeu tourne ; quand ce n'est pas possible, Utily explique pourquoi et le mod attend le prochain démarrage.
- Les mods **System** (Minecraft, Fabric Loader, Fabric API, MixinExtras, Utily) ne peuvent jamais être désactivés ; les autres qu'on ne peut pas basculer sont marqués Built-in ou External.
- Les **catégories** Modrinth s'affichent sous forme de tags traduits qui servent de filtres. Les téléchargements tournent en parallèle.
- Détails des mods avec **About, Info et Versions**. Les **paramètres des autres mods** (Cloth Config, YACL et d'autres, via Mod Menu) s'ouvrent comme une page dans Utily et s'enregistrent tout seuls.

[![Profils et modpacks](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.profiles.webp)](https://utilymc.net/fr/utily/roadmap/profiles/)

- Un **profil** est un ensemble de mods enregistré, avec les paramètres d'Utily si tu veux. En charger un bascule les mods en direct quand c'est possible et récupère les mods dont il a besoin.
- Chaque profil peut avoir **sa propre touche**.
- Les **modpacks Modrinth** s'installent comme un profil : les mods que tu as déjà sont réutilisés, et les fichiers de config du pack sont repris la première fois.

[![HUD et éditeur de HUD](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.hud.webp)](https://utilymc.net/fr/utily/roadmap/hud/)

- La page **HUD** liste les éléments d'Utily et ceux de tous les autres mods, chacun avec un aperçu, sa position, son apparence et ses paramètres.
- L'**éditeur de HUD** : déplace les éléments sur une grille de 2 à 32 pixels, aimante-les aux autres éléments et au centre de l'écran, utilise les flèches pour bouger pixel par pixel. Maintiens Alt pour placer librement, G active ou désactive l'aimantation.
- **Visible selon l'écran** : choisis pour chaque élément s'il s'affiche dans le chat, par-dessus les inventaires et les conteneurs, ou dans les autres menus.
- **Couleurs** du thème, tags de couleur ou couleurs fixes ; texte avec les balises de style MiniMessage (`<b>`, `<gold>`, `<#FF8800>`).
- Les **éléments d'inventaire** se placent juste à côté de ton inventaire ou du conteneur ouvert. Les **boutons de commande** envoient une commande par clic (une par seconde au maximum), avec des placeholders comme `{player}` ou `{hand.id}` ; l'élément **Own command** te permet de créer les tiens.
- Un **fil de notifications** pour les messages d'Utily et des autres mods, placé et stylisé comme n'importe quel élément.

[![Thèmes et textes](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.themes.webp)](https://utilymc.net/fr/utily/roadmap/themes/)

- Cinq thèmes intégrés : **Ore** (par défaut), **Dark / OLED**, **Light**, **High contrast** et **Classic** (la police de Minecraft avec une ombre).
- **Tes propres thèmes** dans un éditeur en direct : chaque couleur, chaque espacement, la forme des coins, l'ombre du texte et la police. Tout s'enregistre automatiquement.
- Le **HUD peut avoir son propre thème**. Les thèmes s'exportent et s'importent en petits fichiers JSON à partager avec tes amis, et peuvent apporter des **tags de couleur** (gold, silver, rare …) pour les éléments de HUD.
- **Modifie n'importe quel texte du jeu** par langue : ceux d'Utily, de Minecraft et des autres mods (page Texts, avec le Developer mode).

[![Touches, vue et blocage des entrées](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.view.webp)](https://utilymc.net/fr/utily/roadmap/view/)

- La page **Keys** montre les touches d'Utily, de Minecraft et des autres mods au même endroit, avec Ctrl, Maj et Alt, et signale les conflits.
- Les touches se déclenchent de façon fiable : aussi quand tu sprintes ou t'accroupis, et quand un autre mod capte la touche en premier. Les boutons de la souris peuvent aussi utiliser des modificateurs.
- **Un champ de vision qui ne bouge pas** : vitesse, lenteur, sprint, vol, eau et lave ne le modifient plus. La longue-vue, les mods de zoom et (si tu veux) l'arc zooment toujours.
- **Direction du regard** : règle ta vue précisément, enregistre des directions et charge chacune avec sa propre touche.
- **Blocage des entrées** : désactive certaines entrées de la souris et du clavier en jeu, comme regarder autour de toi ou attaquer. Les menus restent toujours utilisables.

[![Utily Index](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.index.webp)](https://utilymc.net/fr/utily/roadmap/index/)

- Chaque **item, bloc, effet de statut et mob** du jeu et de tes mods, avec les versions de Minecraft dans lesquelles chaque id vanilla existe.
- Les **images sont générées sur ton ordinateur**, en arrière-plan (quelques-unes tous les 3 ticks, en pause sous 30 FPS). Utily ne fournit aucune texture de Minecraft.
- Elles **suivent tes packs de ressources** : après un rechargement, seul ce qui a vraiment changé est redessiné, et l'ancienne image reste en place jusqu'à ce que la nouvelle soit prête.
- **Items de serveur** : les items avec un modèle à eux que tu vois sur un serveur sont gardés par serveur (10000 au maximum), même quand le serveur change de pack. Filtre-les par type et par endroit de découverte ; cherche avec `cmd:` et `model:`.
- **Settings → Utily Index** montre la progression et te permet de tout parcourir et de tout rechercher ; un clic copie l'id.

[![Utily Sandbox](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.sandbox.webp)](https://utilymc.net/fr/utily/roadmap/sandbox/)

- **Désactivée tant que tu ne l'actives pas.** Tes propres éléments de HUD, trackers et petites logiques à partir de packs JSON dans `config/utily/sandbox`, sans écrire de mod.
- Les packs ont des **formules, variables** (par serveur, monde ou session), **paramètres, éléments de HUD, règles** (touches, lignes de chat, titres, barres de boss, blocs, items …), des **compteurs** avec fenêtres de temps, des **logs** avec export CSV, des **boutons** et une page à eux.
- La page Sandbox montre chaque pack avec ses problèmes et ses valeurs, un guide et quatre packs d'exemple (Basics, Mining, Server tracker, Inventory). VS Code suggère chaque champ.
- Les packs se partagent en fichiers ZIP. Ils ne lisent que ce que tu vois toi-même, et un serveur peut désactiver la Sandbox.

[![Inventaire](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.inventory.webp)](https://utilymc.net/fr/utily/roadmap/inventory/)

- Utily t'indique **pourquoi tes items ont changé** : ramassés, jetés, fabriqués, pris dans un conteneur ou déposés dedans, cassés ou consommés.
- **Mémoire des conteneurs** (activée par défaut) : ce qu'il y avait dans les coffres, tonneaux, shulkers, entonnoirs et distributeurs que tu as ouverts, par serveur, dimension et position. Uniquement sur ton ordinateur.
- **Settings → Inventory** la désactive, affiche combien de conteneurs sont mémorisés et les efface de la mémoire.
- Rien ne peut cliquer sur des items ni les déplacer : les mods et les packs ne font que lire.

[![Stockage, Sync et changelog](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.storage.webp)](https://utilymc.net/fr/utily/roadmap/storage/)

- Les paramètres sont stockés dans de petites bases de données (avec des fichiers en secours), et une **sauvegarde quotidienne** garde les 7 derniers jours.
- **Storage & Sync** : chaque domaine compte seulement dans cette instance du jeu, dans un **Sync profile** ou partout sur ton ordinateur. Les instances ouvertes reprennent les changements des autres en moins d'une seconde.
- Un **changelog** avec une image pour chaque version, et une **popup des nouveautés** la première fois que tu rejoins un monde après une mise à jour. **Details & history** montre tout sur une version.

[![Pour les développeurs de mods](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.api.webp)](https://utilymc.net/fr/utily/roadmap/api/)

Les mods peuvent intégrer leur interface dans Utily grâce à son API, désormais en **révision 10** :

- Des **pages et groupes** dans le menu d'Utily, des **options toutes prêtes et modèles de page** (paramètres avec recherche et réinitialisation, listes, pages d'info, vues d'ensemble avec tuiles en direct).
- Des **éléments de HUD** dessinés dans le thème du joueur, des briques (texte enrichi, barres, grilles d'items), des éléments d'inventaire et des boutons de commande.
- Des **items** dessinés partout, même sans monde, des grilles d'items, des slots et un sélecteur d'items.
- **Écrans, dialogues, notifications, lignes d'infobulle, actions de touche, icônes, marqueurs** dans le monde et **résultats de recherche**.
- **Utily Index**, valeurs et événements de la **Sandbox**, requêtes d'**inventaire** avec raisons, la mémoire des conteneurs et les **items de serveur**.
- Un mod peut se déclarer **addon Utily** et obtient sa propre section. Les erreurs dans le code d'un autre mod sont interceptées : cette partie est désactivée et le reste continue de fonctionner.

Documentation en anglais et en allemand : [Wiki et docs de l'API](https://github.com/utilymc/Utily/tree/main/wiki).

[![Bon à savoir](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.notes.webp)](https://utilymc.net/fr/utily/changelog/1.0.0/)

- **Minecraft 1.21.11, 26.1.2, 26.2 et 26.3** avec Fabric ; un fichier par version de Minecraft. Côté client uniquement.
- **Prérequis** : Fabric Loader 0.17 ou plus récent, Fabric API, Java 21 (1.21.11) ou Java 25 (26.x). **Mod Menu** est optionnel.
- **Hotwire** : s'il est aussi installé, Utily te demande une seule fois quel gestionnaire de mods tu veux utiliser (Utily recommandé). Tu peux changer ça plus tard dans Settings.
- **Internet** : Utily ne fait que télécharger : depuis Modrinth pour le gestionnaire de mods, ses notes de version depuis GitHub, et les images et aperçus vidéo que montrent les pages des mods. Il n'envoie aucune donnée personnelle et ne met rien en ligne.
- **Langues** : Utily est en anglais et en allemand.
