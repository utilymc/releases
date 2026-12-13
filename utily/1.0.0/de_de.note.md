[![Utily 1.0.0, die erste Version](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.banner.webp)](https://utilymc.net/de/utily/changelog/1.0.0/)

**Utily 1.0.0** ist die erste Version: ein eigenes Menü für Minecraft, mit einem Mod Manager, der Mods umschaltet, während das Spiel läuft, einem HUD-Editor, Themes, einem Sichtfeld, das bleibt, einem Index von allem im Spiel und deinen eigenen HUD-Trackern. Hier steht, was sie mitbringt, nach Bereichen. Jedes einzelne Detail steht im Spiel unter **Changelog → Details & Verlauf** und in den [Versionshinweisen auf der Website](https://utilymc.net/de/utily/changelog/1.0.0/).

---

[![Menü und Aussehen](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.menu.webp)](https://utilymc.net/de/utily/roadmap/menu/)

- Ein eigenes Menü: eine **Seitenleiste** mit allen Seiten, in der Mitte der Inhalt, rechts die Details.
- Utily zeichnet seine Texte in **einer eigenen Schrift**, damit sie mit jedem Ressourcenpaket gleich aussehen.
- Öffne es über den **Utily-Knopf** (Titelbildschirm und Pausenmenü, auch in LabyMod) oder per Taste. Es öffnet genau dort, wo du es verlassen hast: gleiche Seite, Unterseite und Scrollposition.
- Ein **Suchfeld** findet Seiten, HUD-Elemente, Themes und Tasten; andere Mods können eigene Treffer ergänzen.
- Die **Einstellungen** beginnen mit einer Kachel je Bereich und dem neuesten Changelog; jeder Bereich öffnet mit einklappbaren Kategorien.
- Der Eintrag **Hoch** oben in der Seitenleiste geht eine Ebene hoch und schließt das Menü nie; Esc bleibt Zurück.

[![Mod Manager](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.mods.webp)](https://utilymc.net/de/utily/roadmap/mods/)

- Mods, Ressourcenpakete, Shader, Datenpakete und Modpacks von Modrinth **suchen, installieren und updaten**, mit Bildern, Versionen und den Änderungen jeder Version.
- **Mods ein- und ausschalten**, viele davon **live ohne Neustart**. Die Live-Engine nimmt auch Mods mit Mixins dazu, während das Spiel läuft; geht das nicht, sagt Utily warum, und die Mod wartet auf den nächsten Start.
- **System**-Mods (Minecraft, Fabric Loader, Fabric API, MixinExtras, Utily) lassen sich nie abschalten; andere, die sich nicht schalten lassen, sind als Eingebaut oder Extern markiert.
- Die Modrinth-**Kategorien** erscheinen als übersetzte Tags, nach denen du filtern kannst. Downloads laufen nebeneinander.
- Mod-Details mit **Über, Infos und Versionen**. Die **Einstellungen anderer Mods** (Cloth Config, YACL und weitere, über Mod Menu) öffnen als Seite in Utily und speichern von selbst.

[![Profile und Modpacks](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.profiles.webp)](https://utilymc.net/de/utily/roadmap/profiles/)

- Ein **Profil** ist ein gespeicherter Satz Mods, auf Wunsch mit Utilys Einstellungen. Beim Laden schaltet es Mods live um, wo es geht, und bringt die Mods mit, die es braucht.
- Jedes Profil kann **eine eigene Taste** haben.
- **Modrinth-Modpacks** werden als Profil installiert: Mods, die du schon hast, werden wiederverwendet, und die Konfigurationsdateien des Packs werden beim ersten Mal übernommen.

[![HUD und HUD-Editor](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.hud.webp)](https://utilymc.net/de/utily/roadmap/hud/)

- Die **HUD-Seite** zeigt Utilys Elemente und die jeder anderen Mod, jeweils mit Vorschau, Position, Aussehen und Einstellungen.
- Der **HUD-Editor**: Elemente auf einem Raster von 2 bis 32 Pixeln ziehen, an anderen Elementen und der Bildschirmmitte einrasten, Pfeiltasten für einzelne Pixel. Mit gedrückter Alt-Taste frei platzieren, G schaltet das Einrasten um.
- **Sichtbar je Bildschirm**: Für jedes Element wählst du, ob es im Chat, über Inventaren und Containern oder in anderen Menüs erscheint.
- **Farben** aus dem Theme, Farb-Tags oder feste Farben; Text mit Stil-Tags wie bei MiniMessage (`<b>`, `<gold>`, `<#FF8800>`).
- **Inventar-Elemente** sitzen direkt neben deinem Inventar oder dem offenen Container. **Befehlsknöpfe** senden pro Klick einen Befehl (höchstens einen pro Sekunde), mit Platzhaltern wie `{player}` oder `{hand.id}`; mit dem Element **Eigener Befehl** machst du eigene.
- Ein **Benachrichtigungs-Feed** für Meldungen von Utily und anderen Mods, platziert und gestaltet wie jedes Element.

[![Themes und Texte](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.themes.webp)](https://utilymc.net/de/utily/roadmap/themes/)

- Fünf eingebaute Themes: **Ore** (Standard), **Dark / OLED**, **Light**, **Hoher Kontrast** und **Classic** (Minecraft-Schrift mit Schatten).
- **Eigene Themes** im Live-Editor: jede Farbe, jeder Abstand, die Eckenform, der Textschatten und die Schrift. Gespeichert wird von selbst.
- Das **HUD kann ein eigenes Theme** haben. Themes lassen sich als kleine JSON-Dateien exportieren und importieren, um sie mit Freunden zu teilen, und können **Farb-Tags** (gold, silver, rare …) für HUD-Elemente mitbringen.
- **Jeden Text des Spiels ändern**, je Sprache: die von Utily, Minecraft und anderen Mods (Texte-Seite im Entwicklermodus).

[![Tasten, Blickrichtung und Eingabe-Sperre](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.view.webp)](https://utilymc.net/de/utily/roadmap/view/)

- Die **Tasten-Seite** zeigt die Tasten von Utily, Minecraft und anderen Mods an einem Ort, mit Strg, Umschalt und Alt, Konflikte werden angezeigt.
- Tasten lösen zuverlässig aus: auch beim Sprinten oder Schleichen und wenn eine andere Mod die Taste zuerst bekommt. Auch Maustasten können Strg, Umschalt und Alt nutzen.
- **Ein Sichtfeld, das bleibt**: Tempo, Langsamkeit, Sprinten, Fliegen, Wasser und Lava ändern es nicht mehr. Fernrohr, Zoom-Mods und (auf Wunsch) der Bogen zoomen weiter.
- **Blickrichtung**: deine Blickrichtung genau setzen, Richtungen speichern und jede mit einer eigenen Taste laden.
- **Eingabe-Sperre**: ausgewählte Maus- und Tasteneingaben im Spiel abschalten, etwa das Umsehen oder Angreifen. Menüs bleiben immer bedienbar.

[![Utily Index](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.index.webp)](https://utilymc.net/de/utily/roadmap/index/)

- Jedes **Item, jeder Block, Statuseffekt und Mob** des Spiels und deiner Mods, mit den Minecraft-Versionen, in denen es jede Vanilla-ID gibt.
- Die **Bilder entstehen auf deinem Rechner**, im Hintergrund (ein paar alle 3 Ticks, Pause unter 30 FPS). Utily liefert keine Minecraft-Texturen mit.
- Sie **folgen deinen Ressourcenpaketen**: Nach einem Neuladen wird nur neu gezeichnet, was sich wirklich geändert hat, und das alte Bild bleibt, bis das neue fertig ist.
- **Server-Items**: Items mit eigenem Modell, die du auf einem Server siehst, bleiben je Server gemerkt (höchstens 10000), auch wenn der Server sein Paket wechselt. Filtere sie nach Art und danach, wo du sie gesehen hast; suche mit `cmd:` und `model:`.
- **Einstellungen → Utily Index** zeigt den Fortschritt und lässt dich alles durchstöbern und durchsuchen; ein Klick kopiert die ID.

[![Utily Sandbox](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.sandbox.webp)](https://utilymc.net/de/utily/roadmap/sandbox/)

- **Aus, bis du sie einschaltest.** Eigene HUD-Elemente, Tracker und kleine Logik aus JSON-Paketen in `config/utily/sandbox`, ohne eine Mod zu schreiben.
- Pakete haben **Formeln, Variablen** (je Server, Welt oder Sitzung), **Einstellungen, HUD-Elemente, Regeln** (Tasten, Chatzeilen, Titel, Bossbars, Blöcke, Items …), **Zähler** mit Zeitfenstern, **Logs** mit CSV-Export, **Buttons** und eine eigene Seite.
- Die Sandbox-Seite zeigt jedes Paket mit seinen Problemen und Werten, eine Anleitung und vier Beispielpakete (Grundlagen, Bergbau, Server-Tracker, Inventar). VS Code schlägt jedes Feld vor.
- Pakete lassen sich als ZIP-Dateien teilen. Sie lesen nur, was du selbst siehst, und ein Server kann die Sandbox abschalten.

[![Inventar](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.inventory.webp)](https://utilymc.net/de/utily/roadmap/inventory/)

- Utily sagt dir, **warum sich deine Items geändert haben**: aufgehoben, weggeworfen, hergestellt, aus einem Container genommen oder eingelagert, kaputtgegangen oder verbraucht.
- **Container-Gedächtnis** (standardmäßig an): was in den Kisten, Fässern, Shulkerkisten, Trichtern und Werfern war, die du geöffnet hast, je Server, Dimension und Position. Nur auf deinem Rechner.
- **Einstellungen → Inventar** schaltet es ab, zeigt, wie viele Container gemerkt sind, und vergisst sie.
- Nichts kann Items anklicken oder verschieben: Mods und Pakete lesen nur.

[![Speicher, Sync und Changelog](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.storage.webp)](https://utilymc.net/de/utily/roadmap/storage/)

- Einstellungen liegen in kleinen Datenbanken (mit Dateien als Rückfall), und eine **tägliche Sicherung** hält die letzten 7 Tage.
- **Speicher & Sync**: Jeder Bereich gilt nur in dieser Spiel-Instanz, in einem **Sync-Profil** oder überall auf deinem Rechner. Laufende Instanzen übernehmen die Änderungen der anderen innerhalb einer Sekunde.
- Ein **Changelog** mit einem Bild zu jeder Version und ein **Neuigkeiten-Popup** beim ersten Betreten einer Welt nach einem Update. **Details & Verlauf** zeigt alles über eine Version.

[![Für Mod-Entwickler](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.api.webp)](https://utilymc.net/de/utily/roadmap/api/)

Mods können ihre Oberfläche mit Utilys API in Utily bringen, jetzt auf **Revision 10**:

- **Seiten und Gruppen** in Utilys Menü, **fertige Optionen und Seitenvorlagen** (Einstellungen mit Suche und Zurücksetzen, Listen, Info-Seiten, Übersichten mit Live-Kacheln).
- **HUD-Elemente**, die im Theme des Spielers zeichnen, Bausteine (Text mit Auszeichnung, Balken, Item-Raster), Inventar-Elemente und Befehlsknöpfe.
- **Items** überall zeichnen, auch ohne Welt, dazu Item-Raster, Slots und eine Item-Auswahl.
- **Bildschirme, Dialoge, Benachrichtigungen, Tooltip-Zeilen, Tastenaktionen, Symbole, Markierungen** in der Welt und **Suchergebnisse**.
- **Utily Index**, **Sandbox**-Werte und -Ereignisse, **Inventar**-Abfragen mit Grund, das Container-Gedächtnis und **Server-Items**.
- Eine Mod kann sich als **Utily-Addon** melden und bekommt einen eigenen Abschnitt. Fehler im Code einer anderen Mod werden abgefangen: Nur dieser Teil wird abgeschaltet, der Rest läuft weiter.

Dokumentation auf Englisch und Deutsch: [Wiki und API-Doku](https://github.com/utilymc/Utily/tree/main/wiki).

[![Gut zu wissen](https://raw.githubusercontent.com/utilymc/releases/main/utily/1.0.0/images/en_us.notes.webp)](https://utilymc.net/de/utily/changelog/1.0.0/)

- **Minecraft 1.21.11, 26.1.2, 26.2 und 26.3** mit Fabric; eine Datei pro Minecraft-Version. Nur clientseitig.
- **Voraussetzungen**: Fabric Loader 0.17 oder neuer, Fabric API, Java 21 (1.21.11) oder Java 25 (26.x). **Mod Menu** ist optional.
- **Hotwire**: Ist es auch installiert, fragt Utily einmal, welchen Mod Manager du nutzen willst (Utily empfohlen). Ändern kannst du das später in den Einstellungen.
- **Internet**: Utily lädt nur herunter: von Modrinth für den Mod Manager, seine Versionshinweise von GitHub und die Bilder und Videovorschauen, die Mod-Seiten zeigen. Es sendet keine persönlichen Daten und lädt nichts hoch.
- **Sprachen**: Englisch und Deutsch.
