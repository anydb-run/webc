# webc

Minimalistisches, framework-freies, funktionales Web-Component-System und Build-Toolchain.

Jede Komponente wird in einem eigenen Verzeichnis abgelegt, mit Quellcode, Stilen, Mehrsprachigkeitseinträgen und Preview-Einstiegspunkt; die Build-Phase unterstützt die Ausgabe nativer ESM-Artefakte ohne npm-Abhängigkeiten, die direkt zum Bearbeiten heruntergeladen oder per Online-URL `import`iert werden können.

Basierend auf [oxc-parser](https://www.npmjs.com/package/oxc-parser) werden `$i18n`-Aufrufe zur Kompilierzeit umgeschrieben. In der Entwicklung werden Texte per Key abgerufen, im Release per Array-Index. Beim Sprachwechsel werden die Oberflächentexte vor Ort aktualisiert, ohne die Seite neu laden zu müssen.

Im Entwicklungsmodus werden Übersetzungseinträge komponentenbasiert auf Abruf geladen und Hot Reload wird unterstützt; unabhängige Veröffentlichungspakete und Komponentendemos laden die jeweiligen Sprachpakete komponentenspezifisch per Lazy-Loading nach; die Haupttexte der gesamten Site werden pro Sprache zu Inhaltshash-Dateien zusammengeführt und können optional in einen Object Store hochgeladen oder in ein lokales Verzeichnis geschrieben werden.

## Entwicklungsleitfaden

- [Komponentenentwicklungsprozess](./dev.md): Vierstufige Wiederverwendungsarchitektur, Scaffolding-Erstellung, Logikentwicklung und Abnahmeprozess
- [Stil- und nahtloses Designkonzept](./styl.md): `Lg`/`Bg`/`Btn`-Grundsystem, Klassennamenskonfliktvermeidung und Flüssigglas-Norm
- [Leitfaden zum Erstellen und Debuggen von Demos](./demo.md): Backendfreies Preview, mehrsprachig auf Abruf, Hot Reload und Browser-Akzeptanzliste
- [Kompilierzeit-Mehrsprachigkeit und Dokumentationskonzept](./i18n.md): Eintragsformat, `$i18n`-Makro, reaktives Aktualisieren und Übersetzen dynamischer Datenquellen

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

# Unabhängige statische Showcase-Seite bauen und lokal previewen (HTML + Islands + lazy-geladene Demo-Sprachpakete)
webc site --preview

# Schritt 1: Lesbare, npm-freie Komponente für den Download nach dist/dl bauen
webc dl

# Schritt 2: Zweischichtiges Paket für Online-URL-Referenzen und npm-Veröffentlichung aus dist/dl nach dist/pub bauen
webc pub

# Komponenten und deren Abhängigkeiten aus einem CDN oder lokalen Verzeichnis ohne npm in ext/webc herunterladen (package.json bleibt unverändert)
webc add Copy Toast
```

Auch die in Schritt 2 erzeugten Build-Artefakte können direkt im Browser oder im Frontend-Code über eine Online-URL importiert werden (reine Stilkomponenten werden ausschließlich als Seiteneffekt importiert):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paketstruktur

- [@webc.site/3d](../../pkg/3d/): WGSL-Shader-Kompressor, Rspack-Loader und WebGPU-Validierungs-Benchmark-Werkzeug, siehe [Dokumentation der 3D-Werkzeuge](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): CLI-Tool, integriert Scaffolding, Debugging, Übersetzung, zweistufige Build-Pipeline, null npm-Downloads und statisches Site-Packaging
- [@webc.site/compile](../../pkg/compile/): `$i18n`-AST-Kompiler, Import-Abhängigkeits-Scanner und `.nt`-Sprachpaket-Build-Validator
- [@webc.site/pugc](../../pkg/pugc/): Pug-Template-Compiler, generiert serverseitige HTML-Renderfunktionen und inkrementelle DOM-Module für den Browser
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-Plugin, integriert Stylus-Validierung, Common-Bootstrap-Generator und `$i18n`-Kompilierungstransformation
- [@webc.site/site](../../pkg/site/): Statische Site- und Demo-Bundle-Engine auf Basis von Pug und Markdown, siehe [Site-Build-API](../../pkg/site/i18n/zh/README.md).

## Komponentenverzeichnis

- `ui/<Modulname>/`: Alle unabhängig referenzier- und downloadbaren Erstklassmodule sind flach in [ui/](../../ui/) organisiert:
  - Reine JS-Tools (camelCase-Namensgebung, z. B. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) u. a.): Enthalten standardmäßig nur `_.js` und `i18n/<Sprache>/README.md` (Module mit interaktivem Testbedarf wie `dom` können zusätzlich `demo/` beinhalten), ohne `_.styl`.
  - Grundlegende Stilkomponenten (`style`-Klasse, PascalCase): Enthalten nur `_.styl` und einen Seiteneffekt-Einstiegspunkt `_.js` ohne JS-Exporte (importiert die eigenen Stile und abhängige Grundstile), direkt per `import 'https://.../Load.js'` referenziert
  - Interaktive und typografische Komponenten (`ui`-Klasse, PascalCase): Enthalten `_.js`, `_.styl`, `i18n/<Sprache>/README.md` und `demo/`, exportieren eine rein funktionale Mounting-Schnittstelle
  - `i18n/<Sprache>/_.nt`: Einstufige flache Key-Value-Einträge, mit Unterstützung für [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-Template-Interpolation
  - `demo/`: Eigenständiger Preview-Einstiegspunkt und demoseitschaftliche `demo/i18n/<Sprache>/_.nt`-Einträge, die beim Build von `dl`/`pub`-Komponentenpaketen und Haupt-Site-Sprachpaketen automatisch isoliert werden und nicht in die Startseite eingebunden werden
- `site/`: Zusammenschaltungsschicht der Komponenten-Demo-Site, siehe [site/](../../site/); setzt das gesamte Site-Gerüst und Interaktionsinseln anhand von [site.nt](../../site/site.nt) und Pug-Templates zusammen

## Integrierte Komponenten

### Grundstile

- [Badge](../../ui/Badge/): Liquid-Glass-Badge-Label
- [Bg](../../ui/Bg/): Nahtloser Seiden-Softlight-Canvas-Hintergrund
- [Btn](../../ui/Btn/): Flüssigglas-uniformes Button-System
- [DocGrid](../../ui/DocGrid/): Layoutstile für Dokumentengitter mit zwei und drei Spalten
- [Hero](../../ui/Hero/): Adaptives Layout-Styling für den Hero-Bereich der Startseite
- [Lg](../../ui/Lg/): Flüssigglas-Basismaterial und Design-Token
- [Load](../../ui/Load/): Reine CSS-Kreis-Ladeanimation und Platzhaltercontainer

### Interaktionskomponenten

- [Bar](../../ui/Bar/): Verzögert angezeigte Ladeleiste am oberen Rand.
- [Back](../../ui/Back/): Runde Mattglas-Back-Button
- [Box](../../ui/Box/): Modales Popup (mit Overlay, Schließen-Button und Esc zum Schließen)
- [BoxMd](../../ui/BoxMd/): Zeigt mehrsprachige Markdown-Dokumente in einem Popup an.
- [Auth](../../ui/Auth/): Verwaltet Multi-Account-Sitzungen und bindet nach Bedarf E-Mail-, SMS-, Drittanbieter-Login, Registrierung und Passwort-Reset ein.
- [Captcha](../../ui/Captcha/) Über einen Callback-Endpunkt wird das Captcha per Klick aktiviert; Einbettung, Pop-up-Fenster und Offline-Demo werden unterstützt
- [Captcha.api](../../ui/Captcha.api/) Über ein binäres HTTP-Interface wird das Captcha angebunden; ein begleitendes Bun-Serverbeispiel ist enthalten
- [Card](../../ui/Card/): Nahtlose Mattglas-Karten und Listen
- [CmdTab](../../ui/CmdTab/): Tab-Umschalt
- [Copy](../../ui/Copy/): One-Click-Kopieren-Icon-Button (mit Tooltip und automatischer Rücksetzung)
- [Http404](../../ui/Http404/): Bietet eine interaktive 404-Seite mit Rückverweis-Link.
- [I18n](../../ui/I18n/): Mehrsprachiger Umschaltpunkt und virtuelles Scroll-Auswahl-Popup
- [Input](../../ui/Input/): Schwebendes Eingabefeld mit flüssigem Glas-Effekt (unterstützt RTL und Fehlerzustände)
- [InputCode](../../ui/InputCode/): Sendet Bestätigungs-Codes und verwaltet die Neuversand-Countdowns pro Account.
- [InputPassword](../../ui/InputPassword/): Passwort-Eingabefeld mit umschaltbarer Sichtbarkeit.
- [Menu](../../ui/Menu/): Navigationsmenü in der Seitenleiste mit Matterglas-Effekt
- [Nav](../../ui/Nav/): Transparente schwebende Sticky-Navigation
- [NavMenu](../../ui/NavMenu/): Responsives Top-Navigationselement und mobile Schublade
- [LinkMenu](../../ui/LinkMenu/) Menü für externe Links in der oberen Leiste, unterstützt Plattform-Icons und direkte Einzellinks
- [Pop](../../ui/Pop/): Leichtgewichtige Glas-Float-Tooltip-Komponente
- [Scroll](../../ui/Scroll/): Leichter virtueller Overlay-Scrollbar-Container
- [Search](../../ui/Search/): Globales Command-Panels-Suchfeld (Sprachwechsel ohne Neuladen)
- [DropMenu](../../ui/DropMenu/): Expandiert Aktionen per Dreieck-Button, unterstützt Tastaturnavigation und Scroll-Container.
- [DropChoice](../../ui/DropChoice/): Einzelauswahl-Dropdown mit Pfeil links als Indikator für den aktuellen Eintrag.
- [DropGrid](../../ui/DropGrid/): Expandiert ein automatisch angeordnetes Icon-Menü per Dreieck-Button.
- [DropBar](../../ui/DropBar/): Faltet nicht platzierbare Icon-Buttons zeilenbasiert in ein Menü ein.
- [Select](../../ui/Select/): Flüssigglas-Dropdown-Selektor (mit dynamischem Aktualisieren der Optionen)
- [Side](../../ui/Side/): Matterglass-Schiebeelemente, die von links und rechts ausfahren
- [Tab](../../ui/Tab/): Komponente zum Umschalten von Registerkarten (unterstützt nahtlose konkave Ecken, Aktualisierung und Persistenz)
- [TagFilter](../../ui/TagFilter/): Filtert Timeline-Karten nach Tags.
- [Timeline](../../ui/Timeline/): Seitenleiste mit nach Jahren gruppierten Blog-Zeitleisten und mobile Schublade
- [Toast](../../ui/Toast/): Gestapelte leichte Nachricht-Toasts (mit Normal- und Fehlerzustand)
- [Toc](../../ui/Toc/): Schwebendes Inhaltsverzeichnis, das beim Scrollen des Fließtextes mitläuft und die aktive Position markiert

### Inhalts-Typografie

- [Code](../../ui/Code/): Helle Code-Anzeigekiste mit One-Click-Kopieren
- [H1](../../ui/H1/): Zentrierter metallischer Gradient-Überschriftskopf
- [Md](../../ui/Md/): Leichte und sichere Markdown-Rendering-Komponente (inkl. Kopierschaltfläche für gehydratisierte Codeblöcke)
- [O](../../ui/O/): Blauer Ring-Sektionsüberschrift

### 3D-Assets

- [Logo3d](../../ui/Logo3d/): Dreidimensionales Logo der Startseite, unterstützt schräges Einblenden beim Eintritt, federndes Hover-Verhalten und Klick zum erneuten Abspielen
- [Stage3d](../../ui/Stage3d/): Container zum Umschalten zwischen 3D-Canvas und statischem Fallback-Bild
- [Text3d](../../ui/Text3d/): Mehrsprachiges Rendering von 3D-Text
- [TextReveal](../../ui/TextReveal/): Einblendanimation Zeichen für Zeichen und Wort für Wort
- [Word3d](../../ui/Word3d/): Dreidimensionales Wortlogo, synchron mit dem Icon

### Reine JS-Tools

- [$i18n](../../ui/$i18n/): Lädt Sprachpakete, wechselt Sprachen und abonniert Änderungen an Einträgen, siehe [Mehrsprachige Runtime](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/): Wiederverwendung von Nodes, Events und Unmount-Funktionen.
- [ease](../../ui/ease/): Animationsfortschritt, Interpolation und Easing-Funktionen
- [key](../../ui/key/): Tastatur-Eingabezustand-Erkennung und Accessibility-Trigger
- [lazyMount](../../ui/lazyMount/): Lazy-Mounting ressourcenintensiver Demos oder Module per Intersection Observer
- [link](../../ui/link/): Abfangen von Links zur gleichen Domain und Markieren externer Links mit `_blank`
- [markdown](../../ui/markdown/): Regex-freier Markdown-Parser auf Zustandsautomatenbasis und Sicherheitsfilter
- [math](../../ui/math/): Bei Bedarf geladener, regex-freier TeX-zu-MathML-Compiler
- [net](../../ui/net/): Konfiguriert API-Präfix, Transferfunktion und HTTP-Fehler-Callbacks der Site.
- [outTap](../../ui/outTap/): Klick-aßerhalb-Listener
- [router](../../ui/router/): Verarbeitet Client-Rooting, Seitenladen und View-Umschaltung.
- [rx](../../ui/rx/): Minimalistischer reaktiver Wert-Container mit abgeleiteten Subskriptionen
- [scrollHide](../../ui/scrollHide/): Bei nach unten Scrollen ausblenden, bei nach oben Scrollen einblenden
- [scrollSpy](../../ui/scrollSpy/): Scrollüberwachung der Dokumentüberschriftenpositionen
- [store](../../ui/store/): Lokal persistierte Key-Value-Lese-/Schreiboperationen
- [textFit](../../ui/textFit/): Offscreen-Canvas-Messung und Schriftgrößenanpassung mittels dynamischer Programmierung
- [textSegment](../../ui/textSegment/): Textzerlegung nach Wörtern und Graphemen
- [wgpu](../../ui/wgpu/): Leichtgewichtige WebGPU-Runtime-Primitive und gemeinsame Shader-Bausteine

## Tests und Verifikation

Im Repository-Root `bun test` ausführen, um die gesamte Test-Suite zu starten, die folgende Bereiche abdeckt:

- `$i18n`-Umschreibung zur Kompilierzeit, Abhängigkeits-Scanning, Isolation der Begriffsgrenzen in `demo/` und `.nt`-Validierung
- Laufzeitumgebung für kopflose Komponenten, regex-freie Markdown-/MathML-Parser und mehrsprachige Echtzeitumschaltung
- Zwei-Schritte-Distribution-Build (`dl` -> `pub` -> `add`), CLI-Workflow und Build der unabhängigen statischen Showcase-Website

## Übersetzungskonfiguration

Bei Ausführung von `webc tran` oder Übergeben von `--tran` im Build-Befehl werden `.nt`-Einträge und Dokumente über [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) übersetzt.

Beispiel [i18n.nt](../../i18n.nt) im Repository-Root:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Glob-Muster für das zu scannende Übersetzungsverzeichnis
- `from`: Quellensprachen-Code
- `to`: Liste der Zielsprachen-Codes, bei Auslassung wird in alle vom Tool integrierten Zielsprachen übersetzt

Schnittstellendokumentation der Unterpakete und vollständige CLI-Parameterliste siehe [CLI-Dokumentation](../../pkg/cli/i18n/zh/README.md).
