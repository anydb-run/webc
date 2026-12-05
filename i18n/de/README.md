# webc

Frameworkloses funktionales Komponentensystem und Build-Toolchain für Web und Lynx.

Jede Komponente wird in einem eigenen Verzeichnis abgelegt, mit Quellcode, Stilen, Mehrsprachigkeitseinträgen und Preview-Einstiegspunkt; die Build-Phase unterstützt die Ausgabe nativer ESM-Artefakte ohne npm-Abhängigkeiten, die direkt zum Bearbeiten heruntergeladen oder per Online-URL `import`iert werden können.

Auf Basis von [oxc-parser](https://www.npmjs.com/package/oxc-parser) werden `$i18n`-Aufrufe zur Compile-Zeit in Sprachpaket-Zugriffe per Positionsindex umgeschrieben; beim Sprachwechsel werden die Textelemente der Oberfläche ohne Seiten-Reload aktualisiert.

In der Entwicklungsphase werden Sprachdaten pro Komponente on-demand geladen, mit Unterstützung für Hot-Reload; in unabhängigen Publish-Paketen werden die jeweiligen Sprachen pro Komponente on-demand geladen; beim Gesamtsite-Build werden Einträge pro Sprache zu Content-Hash-Dateien zusammengeführt, optional in Object-Storage hochladen oder in ein lokales Verzeichnis schreiben.

## Installation

Global das CLI-Tool installieren ([Bun](https://bun.sh/) muss zuvor installiert sein):

```sh
bun i -g @webc.site/cli
```

## Verwendung

Komponente erstellen, Showcase-Preview starten, in zwei Schritten ein unabhängiges Komponentenpaket bauen und in ein konsumierendes Projekt herunterladen:

```sh
# Neue Komponenten-Scaffold erstellen
webc new Alert

# Showcase-Preview für alle Komponenten starten
webc dev

# Isolierte Debug-Sitzung für eine einzelne Komponente starten (optional Lynx-Debug-Stream aktivieren)
webc dev Copy --lynx

# Schritt 1: Lesbare, npm-freie Komponente für den Download nach dist/dl bauen
webc dl

# Schritt 2: Zweischichtiges Paket für Online-URL-Referenzen und npm-Veröffentlichung aus dist/dl nach dist/pub bauen
webc pub

# Komponente und Abhängigkeiten ohne npm von CDN oder lokalem Verzeichnis nach src/ui herunterladen (package.json wird nicht geändert)
webc add Copy Toast -o src/ui

# Produktions-Assets und Content-Hash-Sprachpakete für die gesamte Site bauen
webc build --target all
```

Die Bauprodukte aus Schritt 2 können auch direkt im Browser oder im Frontend-Code per Online-URL importiert werden:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paketstruktur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): CLI-Tool, integriert Scaffold, Debugging, Übersetzung, Zweistufen-Build, npm-freien Download und Gesamtsite-Verpackungsprozess
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n`-Abstract-Syntax-Tree-Kompiler, Import-Abhängigkeits-Scanner und `.nt`-Sprachpaket-Kompilierungs-Validator
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Mehrsprachiger State-Management, globaler Bus über Instanzen hinweg, Cross-Tab-Broadcast und Dual-Ende-Runtime-Loader
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/)-Plugin und Showcase-Middleware zur Vereinheitlichung der Web- und [Lynx](https://lynxjs.org/)-Build-Konfiguration
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Native Browser-Knotenoperationen, Style-Injection, Event-Binding, Clipboard und Primitiven für virtuelle Scrollbars
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Dual-Ende-ausgerichtete Knoten-Primitiven basierend auf Lynx Element PAPI und Dual-Thread-Brücke zwischen Haupt- und Hintergrund-Thread
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimale rein funktional reaktive Wert-Container und abgeleitete Abo-Primitiven

## Komponentenverzeichnis

Jede Komponente liegt unter `ui/<Komponentenname>/` und enthält sämtliche Runtime- und Dokumentations-Ressourcen:

- `_.js`: Haupt-Einstiegspunkt der Komponente, exportiert die Mount-Funktion `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/)-Styles, im Scope der Komponenten-Root-Klasse geschrieben, keine überkomponentigen `@import`-Anweisungen
- `i18n/<Sprache>/_.nt`: Einstufige flache Key-Value-Einträge, mit Unterstützung für [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-Template-Interpolation
- `i18n/<Sprache>/README.md`: Komponentendokumentation, der Titel der ersten Zeile dient als Showcase-Index-Zusammenfassung
- `demo/`: Unabhängiger Preview-Einstiegspunkt, wird beim Bauen unabhängiger Download-Pakete automatisch ignoriert

## Integrierte Komponenten

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Container-Karte mit Beschriftung und mehrzeiliger Beschreibung
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Ein-Klick-Kopieren-Button mit Statusanzeige und automatischem Zurücksetzen
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Dropdown-Sprachauswahl
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Plattformübergreifender Container mit benutzerdefinierter schwebender Scrollbar
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Statuswechsel-Tab-Panel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Obere Lightweight-Hinweise mit automatischem Schließen, Queue-Ersatz und Beenden per Esc-Taste

## Übersetzungskonfiguration

Bei Ausführung von `webc tran` oder Übergeben von `--tran` im Build-Befehl werden `.nt`-Einträge und Dokumente über [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) übersetzt.

Beispiel für `i18n.nt` im Repository-Wurzelverzeichnis:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Glob-Muster für das zu scannende Übersetzungsverzeichnis
- `from`: Quellensprachen-Code
- `to`: Liste der Zielsprachen-Codes, bei Auslassung wird in alle vom Tool integrierten Zielsprachen übersetzt

Details zu den Schnittstellen der Unterpakete und der vollständigen CLI-Parameterliste finden Sie in der Dokumentation von [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
