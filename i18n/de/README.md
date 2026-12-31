# WebC · Framework für Webkomponenten

Ein minimalistisches, frameworkfreies, funktionales System für Webkomponenten sowie eine Toolchain für mehrsprachige statische Websites.

Jedes Modul wird in einem eigenen Verzeichnis abgelegt, das Quellcode, Styles, mehrsprachige Begriffe und einen Vorschau-Einstieg enthält. Es kann als natives ESM-Produkt ohne npm-Abhängigkeiten erstellt werden, das direkt heruntergeladen und modifiziert oder über eine Online-Adresse importiert werden kann.

Auf Basis von [oxc-parser](https://www.npmjs.com/package/oxc-parser) werden `$i18n`-Aufrufe zur Kompilierzeit umgeschrieben: In der Entwicklung werden Begriffe über Tastennamen abgerufen, bei der Veröffentlichung über Indizes; beim Sprachenwechsel werden die Texte der Benutzeroberfläche an Ort und Stelle aktualisiert.

## Schnelleinstieg

Das globale Kommandozeilen-Tool installieren (vorher muss [Bun](https://bun.sh/) installiert werden):

```sh
bun i -g @webc.site/cli
```

Website initialisieren, Komponenten erstellen, lokale Vorschau, öffentliche Komponenten bei Bedarf einbinden und statische Website erstellen:

```sh
# Neuen Standort im Arbeitsbereich initialisieren (parallel Klonen/Aktualisieren von webc und skill mit automatischen relativen symbolischen Verknüpfungen)
webc init my-site

# Neue Komponenten-Scaffold erstellen
webc new Alert

# Demo-Website oder Vorschau einer einzelnen Komponente starten (aufrufen unter http://127.0.0.1:3000)
webc dev
webc dev Copy

# Öffentliche Komponenten und ihre Abhängigkeiten nach ext/webc herunterladen (package.json wird nicht geändert)
webc add Copy Toast

# In zwei Schritten ein eigenständiges Komponentenpaket erstellen (dist/dl: herunterladbarer Quellcode, dist/pub: Online-Import und npm-Paket)
webc dl
webc pub

# Statische Website erstellen und in der Vorschau anzeigen
webc site --preview
```

Das im zweiten Schritt erstellte Produkt kann auch direkt im Browser oder im Frontend-Code importiert werden (reine Stilkomponenten werden nur wegen ihrer Seiteneffekte importiert):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Bei der Entwicklung im WebC-Quellcode-Repository:

```sh
bun i
bun dev
bun test
```

## Dokumentationsnavigation

Schnelleinstieg:

- [Website erstellen und entwickeln](./start/init.md): Installation des Tools, Initialisierung der Website, Aufgaben der Verzeichnisse und lokale Entwicklungsbefehle
- [Website-Konfiguration und Dokumentationsstruktur](./start/site.md): Routing über `site.nt`, Gruppierung über `index.nt` und `name.md` sowie Überschreiben von Vorlagen
- [Komponentenwiederverwendung und Softlink-Verwaltung](./start/add.md): Wiederverwendung öffentlicher Komponenten über Softlinks mit `webc add` und Weitergabe von Abhängigkeiten

Komponentenentwicklung:

- [Entwicklungsprozess für Komponenten](./guide/dev.md): Vierstufige Wiederverwendungsarchitektur, Erstellung mit dem Scaffold, Schreiben der Logik und Abnahmeprozess
- [Styling- und nahtlose Designrichtlinien](./guide/styl.md): Basissysteme `Lg`/`Bg`/`Btn`, Vermeidung von Klassenkonflikten und Liquid-Glass-Richtlinien
- [Anleitung zum Schreiben und Debuggen von Demos](./guide/demo.md): Vorschau ohne Backend, mehrsprachige Inhalte bei Bedarf, Hot-Update und Checkliste für die Browser-Abnahme
- [Mehrsprachigkeit zur Kompilierzeit und Dokumentationsrichtlinien](./guide/i18n.md): Format für Begriffe, `$i18n`-Makro, Aktualisierung dynamischer Datenquellen und automatische Übersetzung mit `webc tran`
- [Komponentenseite](../../ui/): Alle veröffentlichten Module durchsuchen und interaktive Live-Demos ansehen

Erstellung und Zusammenarbeit:

- [Zweistufige Verteilung und Online-Import von Komponenten](./ship/pack.md): `webc dl`, `webc pub`, Online-Import über URLs und Kompilierung von eigenständigen Begriffspaketen
- [Erstellung und Bereitstellung statischer Websites](./ship/deploy.md): Die drei Modi `page`, `s3` und `app`, Generierung des Index und Pre-Commit-Prüfungen
- [Zusammenarbeit mit künstlicher Intelligenz und Skill-Richtlinien](./ship/skill.md): Automatische Einbindung von `webc.skill`, Richtlinienverzeichnis und geschlossener Kooperationskreis

## Paketstruktur und Verzeichnisse

- [@webc.site/3d](../../pkg/3d/): Komprimierer für WGSL-Shader, Rspack-Loader und WebGPU-Validierungstool; siehe [Dokumentation der 3D-Tools](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Scaffold, Debugging, Übersetzung, zweistufige Verteilung, Komponenten-Download und Kommandozeilen-Tool zur Website-Erstellung; siehe [Dokumentation der Kommandozeile](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): Compiler für den `$i18n`-Syntaxbaum, Abhängigkeitsscanner und Validierer für `.nt`-Sprachpakete
- [@webc.site/pugc](../../pkg/pugc/): Isomorpher Pug-Vorlagen-Compiler, der serverseitiges HTML und clientseitige Module für inkrementelle DOM-Updates generiert
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-Plugin, das Stylus-Validierung, einen Bootstrap-Generator und die Kompilierungsumwandlung von `$i18n` integriert
- [@webc.site/site](../../pkg/site/): Auf Pug und Markdown basierende Engine für statische Websites und mehrsprachige Teilpakete; siehe [Schnittstellen zur Website-Erstellung](../../pkg/site/i18n/zh/README.md)

Aufgaben der Verzeichnisse:

- `ui/<Modulname>/`: Alle Module, die unabhängig referenziert und heruntergeladen werden können. Sie werden unterteilt in reine JS-Tools (kleingeschriebene CamelCase-Namen), Basis-Styles (großgeschriebene CamelCase-Namen für reine Stil-Seiteneffekte) sowie interaktive, Layout- und 3D-Komponenten (großgeschriebene CamelCase-Namen, enthalten `demo/` und `i18n/<Sprache>/`). Eine vollständige Liste finden Sie auf der [Komponentenseite](../../ui/).
- `site/`: Schicht zum Zusammenstellen der Demo-Website; auf Basis von [site.nt](../../site/site.nt) und Pug-Vorlagen wird das Grundgerüst der gesamten Website sowie die interaktiven Inseln zusammengesetzt.

## Skill-Richtlinien für künstliche Intelligenz

Das gemeinsame Standard-Repository `webc.skill` enthält kuratierte Regeln für Programmieragenten; sowohl das Ausführen von `webc init my-site` als auch das Ausführen von `bun i` in einem nachgelagerten Standort (wodurch `webc hook install` ausgelöst wird) klonen/aktualisieren parallel das übergeordnete Verzeichnis `../webc` und `../skill` und erstellen automatisch relative symbolische Verknüpfungen. Die vollständige Standardliste und den Kollaborationsprozess finden Sie unter [Kollaboration im Bereich künstliche Intelligenz und Skill-Standards](./ship/skill.md). Vor der Entwicklung können Sie direkt die [Schnellübersicht der integrierten Komponenten](../../skill/ls.md) einsehen.

## Tests und Verifikation

Führen Sie im Stammverzeichnis des Repositories `bun test` und `bun run check` aus. Dadurch werden die Umschreibung von `$i18n` zur Kompilierzeit, die Isolation von Abhängigkeitsgrenzen, die Laufzeit kopfloser Komponenten, die Parser für Markdown/MathML, die zweistufige Verteilungserstellung sowie die Erstellung statischer Websites abgedeckt. Hinweise zur Übersetzung und Bereitstellung finden Sie in [Mehrsprachigkeit zur Kompilierzeit und Dokumentationsrichtlinien](./guide/i18n.md), [Erstellung und Bereitstellung statischer Websites](./ship/deploy.md) sowie in der [Dokumentation der Kommandozeile](../../pkg/cli/i18n/zh/README.md).
