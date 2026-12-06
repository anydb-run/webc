# webc

Frameworkloses funktionales Komponentensystem und Build-Toolchain für Web und Lynx.

Jede Komponente wird in einem eigenen Verzeichnis abgelegt, mit Quellcode, Stilen, Mehrsprachigkeitseinträgen und Preview-Einstiegspunkt; die Build-Phase unterstützt die Ausgabe nativer ESM-Artefakte ohne npm-Abhängigkeiten, die direkt zum Bearbeiten heruntergeladen oder per Online-URL `import`iert werden können.

Auf Basis von [oxc-parser](https://www.npmjs.com/package/oxc-parser) werden `$i18n`-Aufrufe zur Compile-Zeit in Sprachpaket-Zugriffe per Positionsindex umgeschrieben; beim Sprachwechsel werden die Textelemente der Oberfläche ohne Seiten-Reload aktualisiert.

In der Entwicklungsphase werden Sprachdaten pro Komponente on-demand geladen, mit Unterstützung für Hot-Reload; in unabhängigen Publish-Paketen werden die jeweiligen Sprachen pro Komponente on-demand geladen; beim Gesamtsite-Build werden Einträge pro Sprache zu Content-Hash-Dateien zusammengeführt, optional in Object-Storage hochladen oder in ein lokales Verzeichnis schreiben.

## Entwicklungsleitfaden

- [Komponentenentwicklungsprozess](./dev.md): Vierstufige Wiederverwendungsarchitektur, Scaffolding-Erstellung, Logikentwicklung und Abnahmeprozess
- [Stil- und nahtloses Designkonzept](./styl.md): `Lg`/`Bg`/`Btn`-Grundsystem, Klassennamenskonfliktvermeidung und Flüssigglas-Norm
- [Demoschreib- und Debugging-Leitfaden](./demo.md): Backendlose Vorschau, Hot-Reload und Browser-Abnahmecheckliste
- [Kompilierzeit-Mehrsprachigkeit und Dokumentationskonzept](./i18n.md): Eintragsformat, `$i18n`-Makro, reaktives Aktualisieren und Übersetzen dynamischer Datenquellen
- [Lynx-Cross-Platform-Debugging-Leitfaden](./lynx.md): Plattformübergreifende Primitiv-Mapping, automatische CSS-Kompatibilitätsbehandlung, SSE-Hot-Reload und Desktop/Echtgerät-Vorschau

## Installation

Global das CLI-Tool installieren ([Bun](https://bun.sh/) muss zuvor installiert sein):

```sh
bun i -g @webc.site/cli
```

Beim Entwickeln mit dem Quellcode dieses Repositories können Sie nach der Installation der Abhängigkeiten über Skripte schnell starten:

```sh
bun i
bun dev
bun test
```

## Verwendung

Komponente erstellen, Showcase-Preview starten, in zwei Schritten ein unabhängiges Komponentenpaket bauen und in ein konsumierendes Projekt herunterladen:

```sh
# Neue Komponenten-Scaffold erstellen
webc new Alert

# Vorschau der Komplett-Komponenten-Websites starten (Browser-Zugriff auf http://127.0.0.1:3000)
webc dev

# Isoliertes Debugging einer einzelnen Komponente starten (Browser-Zugriff auf http://127.0.0.1:3000)
webc dev Copy

# Web + Lynx Dual-Platform-Realtime-Build- und Debugging-Stream starten
webc dev Copy --lynx

# Desktop-Lynxtron-Fenster gleichzeitig öffnen und Hot-Reload aktivieren
webc dev Copy --desktop

# Unabhängige statische Website builden und lokal vorschauen
webc site --preview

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

## Lynx-Vorschau und Debugging

Nach dem Ausführen von `webc dev <Komponentenname> --lynx` starten die Web-Entwicklungsserver und der Lynx-Bundle-Server im Terminal gleichzeitig:

- `http://127.0.0.1:3000` ist die Web-Vorschauseite dieser Komponente, die im Browser geöffnet werden kann, um Styles und Interaktionen zu vergleichen.
- `http://127.0.0.1:3001/main.lynx.bundle` ist das binäre Artefakt, das ausschließlich für die Lynx-Native-Rendering-Engine bestimmt ist. Ein normaler Browser lädt die Datei direkt herunter – sie muss vom Lynx-Container geladen werden:
  - Desktop-Lynxtron (unterstützt den SSE-Kanal `/_webc_reload` für automatische Aktualisierung, Host-Einstiegspunkt siehe [main.js](../../desktop/lynxtron/main.js)):
    - Beim ersten Gebrauch zuerst die Desktop-Host-Abhängigkeiten installieren: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Danach einfach `webc dev Copy --desktop` ausführen (oder im Repository `bun dev Copy --desktop`), um das Desktop-Fenster automatisch zu öffnen
    - Falls der `--lynx`-Server bereits läuft, können Sie auch manuell starten und verbinden: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer auf Handy oder Emulator: Die gemeinsam mit dem Terminal ausgegebene LAN-Adresse `http://<LAN-IP>:3001/main.lynx.bundle` öffnen (`127.0.0.1` funktioniert nicht auf dem echten Gerät) oder die LAN-Adresse als QR-Code generieren und scannen zum Vorschauen.
- Beim Builden auf das `lynx`-Ziel lädt die Toolchain je nach Ziel dynamisch Adapter, expandiert die `inset`-Kürzelnotation automatisch in Vierseiten-Positionierung und entfernt von Lynx nicht unterstützte `-webkit-*`-Merkale, Web-Progressive-Enhancement-Eigenschaften sowie `:focus-within` / `::-webkit-*`-Selektoren, um einen Zero-Warning-Build zu gewährleisten. Details siehe [Lynx-Cross-Platform-Debugging-Leitfaden](./lynx.md).

## Paketstruktur

- [@webc.site/cli](../../pkg/cli/): CLI-Tool mit integrierter Scaffolding-, Debugging-, Übersetzungs-, Zwei-Schritte-Build-, Zero-npm-Download- und Ganzer-Websites-Packaging-Prozess
- [@webc.site/compile](../../pkg/compile/): `$i18n`-AST-Kompiler, Import-Abhängigkeits-Scanner und `.nt`-Sprachpaket-Build-Validator
- [@webc.site/i18n](../../pkg/i18n/): Mehrsprachiger Statusmanager, globale instanzübergreifende Bus, Tab-übergreifendes Broadcasting und Dual-Platform-Laufzeit-Loader
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-Plugin für einheitliche Build-Konfigurationen von Web und [Lynx](https://lynxjs.org/), zielabhängig dynamisch geladene Adapter, Lynx-CSS-Kompatibilitätsprozessor und Showcase-Website-Middleware
- [@webc.site/web](../../pkg/web/): Auf `classList`, nativen `<button>`, `AbortController` und passiven Zuhörern basierende Browser-Knotenprimitiven, Clipboard und virtueller Scrollbalken
- [@webc.site/lynx](../../pkg/lynx/): Plattformübergreifende, an Lynx Element PAPI basierende Knotenprimitiven (inkl. Statusklassen-Mapping beider Plattformen) und Haupt/Background-Zwei-Thread-Bridge

## Komponentenverzeichnis

- `ui/<Modulname>/`: Alle unabhängig referenzier- und downloadbaren Erstklassmodule sind flach in [ui/](../../ui/) organisiert:
  - Reine JS-Tools (lowerCamelCase-Namensgebung, z. B. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): enthalten nur `_.js` und `i18n/<Sprache>/README.md`, ohne `_.styl` und `demo/` – Installationsweise und Dokumentation direkt auf der Showcase-Website einsehbar
  - Grundstile (`Lg`, `Bg`, `Btn`): `_.js` importiert nur das eigene `_.styl` und benötigte Grundstile, ohne Abhängigkeit von `@webc.site/web`
  - Interaktions- und Typografiekomponenten (UpperCamelCase-Namensgebung): enthalten `_.js`, `_.styl`, `i18n/<Sprache>/README.md` und `demo/`, exportieren reine Funktions-Mount-Interfaces `(dom, ...args) => unmount`
  - `i18n/<Sprache>/_.nt`: Einstufige flache Key-Value-Einträge, mit Unterstützung für [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-Template-Interpolation
  - `demo/`: Unabhängiger Vorschau-Einstiegspunkt, wird beim Builden unabhängiger Download-Pakete automatisch ignoriert; reine JS-Module bieten keine Demos
- `site/`: Kompositions-Ebene der Komponenten-Showcase-Website, siehe [site/](../../site/) – enthält nur Routing, `/ls`- und `/doc`-Datenabfragen sowie das Seitengerüst; alle gemeinsamen Interaktionen und Zustände werden aus `ui/` übernommen

## Integrierte Komponenten

### Grundstile

- [Bg](../../ui/Bg/): Nahtloser Seiden-Softlight-Canvas-Hintergrund
- [Btn](../../ui/Btn/): Flüssigglas-uniformes Button-System
- [Lg](../../ui/Lg/): Flüssigglas-Basismaterial und Design-Token

### Interaktionskomponenten

- [Back](../../ui/Back/): Runde Mattglas-Back-Button
- [Box](../../ui/Box/): Modales Popup (mit Overlay, Schließen-Button und Esc zum Schließen)
- [Card](../../ui/Card/): Nahtlose Mattglas-Karten und Listen
- [Copy](../../ui/Copy/): One-Click-Kopieren-Icon-Button (mit Tooltip und automatischer Rücksetzung)
- [I18n](../../ui/I18n/): Mehrsprachiger Umschaltpunkt und virtuelles Scroll-Auswahl-Popup
- [Nav](../../ui/Nav/): Transparente schwebende Sticky-Navigation
- [Pop](../../ui/Pop/): Leichtgewichtige Glas-Float-Tooltip-Komponente
- [Scroll](../../ui/Scroll/): Leichtgewichtiger dual-Plattform-Virtual-Overlay-Scrollbalken-Container
- [Search](../../ui/Search/): Globales Command-Panels-Suchfeld (Sprachwechsel ohne Neuladen)
- [Select](../../ui/Select/): Flüssigglas-Dropdown-Selektor (mit dynamischem Aktualisieren der Optionen)
- [Tab](../../ui/Tab/): Tab-Umschaltkomponente (mit nahtlosen abgerundeten Ecken und Persistenz)
- [Toast](../../ui/Toast/): Gestapelte leichte Nachricht-Toasts (mit Normal- und Fehlerzustand)

### Inhalts-Typografie

- [Code](../../ui/Code/): Helle Code-Anzeigekiste mit One-Click-Kopieren
- [H1](../../ui/H1/): Zentrierter metallischer Gradient-Überschriftskopf
- [Md](../../ui/Md/): Leichtgewichtiger sicherer Markdown-Renderer
- [O](../../ui/O/): Blauer Ring-Sektionsüberschrift

### Reine JS-Tools

- [key](../../ui/key/): Tastatur-Eingabezustand-Erkennung und Accessibility-Trigger
- [outTap](../../ui/outTap/): Klick-aßerhalb-Listener
- [route](../../ui/route/): Leichtgewichtiges History-API-SPA-Routing
- [rx](../../ui/rx/): Minimalistischer reaktiver Wert-Container mit abgeleiteten Subskriptionen
- [scrollHide](../../ui/scrollHide/): Bei nach unten Scrollen ausblenden, bei nach oben Scrollen einblenden
- [store](../../ui/store/): Lokal persistierte Key-Value-Lese-/Schreiboperationen

## Tests und Verifikation

Im Repository-Root `bun test` ausführen, um die gesamte Test-Suite zu starten, die folgende Bereiche abdeckt:

- `$i18n`-Kompilierzeit-Transformation, Abhängigkeits-Scanning und `.nt`-Validierung
- Headless-Komponentenlaufzeit für Web und Lynx (inkl. Thread-übergreifendem Sprachwechsel und Statusklassen-Persistenz)
- Zero-Warning-Paketierung-Gate für alle `ui/`-Komponenten in Lynx `main.lynx.bundle`
- Zwei-Schritte-Distribution-Build (`dl` -> `pub` -> `add`), CLI-Workflow und Build der unabhängigen statischen Showcase-Website

## Übersetzungskonfiguration

Bei Ausführung von `webc tran` oder Übergeben von `--tran` im Build-Befehl werden `.nt`-Einträge und Dokumente über [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) übersetzt.

Beispiel [i18n.nt](../../i18n.nt) im Repository-Root:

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

Schnittstellendokumentation der Unterpakete und vollständige CLI-Parameterliste siehe [CLI-Dokumentation](../../pkg/cli/i18n/zh/README.md).
