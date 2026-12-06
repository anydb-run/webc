# Entwicklungsprozess für Komponenten

Vierschichtige, wiederverwendbare Komponentenarchitektur für Web und Lynx mit geschlossenem Entwicklungszyklus.

## 1. Schichtung und Wiederverwendung von gemeinsamem Code

- Plattform-Primitive-Schicht [pkg/](../../pkg/): Enthält plattformübergreifende Knoten-Mappings, reaktive Funktionen und den Compiler; keine visuellen Themen oder Geschäftslogik.
- Reine JS-Toolschicht (`ui/<name>/`, CamelCase, z. B. [scrollHide](../../ui/scrollHide/), [outTap](../../ui/outTap/), [key](../../ui/key/), [store](../../ui/store/), [rx](../../ui/rx/), [route](../../ui/route/)): Enthält plattformübergreifend wiederverwendbare reine JS-Verhaltensweisen und Tool-Logik; enthält keine `_.styl`- oder `demo/`-Dateien und kann als First-Class-Modul an `webc add`, CDN-Importen einzelner Dateien sowie der Kategorie „Reine JS-Tools“ der Demo-Website teilnehmen (auf der Detailseite werden nur Installationsmethoden und Dokumentation angezeigt).
- Grundlegende Stilkomponentenschicht (`style`-Klassen, PascalCase): Z. B. [Lg](../../ui/Lg/) (Design-Tokens und Glas-Material), [Bg](../../ui/Bg/) (nahtloser Canvas-Hintergrund), [Btn](../../ui/Btn/) (einheitliches Button-System); `_.js` importiert nur die eigene `_.styl` sowie die benötigten Basiskomponenten.
- Interaktions- und Inhaltskomponentenschicht (`ui`-Klassen, PascalCase): Verwendet grundlegende Stilkomponenten und reine JS-Toolmodule, exportiert eine Schnittstelle zum Anhängen reiner Funktionen und gibt `unmount` zurück.
- Demonstrations-Website-Zusammensetzungsschicht [site/](../../site/): Enthält nur Routing, Datenabruf für `/ls` und `/doc` sowie das zweispaltige Grundgerüst; allgemeine Interaktionen und Tools werden vollständig nach `ui/` ausgelagert.

## 2. Scaffolding und Verzeichnisstruktur

- Vor der Erstellung zunächst die bereits vorhandenen Komponenten in [ui/](../../ui/) sowie den [Komponentenindex](./README.md#eingebaute-komponenten) prüfen; wiederverwendbare Basisfunktionen sollten bevorzugt wiederverwendet oder erweitert werden.
- Den Befehl ausführen, um das Verzeichnisgerüst zu generieren; der Komponentenname ist in PascalCase zu schreiben:

```sh
bun new Alert
```

- Vereinbarung zur Verzeichnisstruktur:
  - ui/<Comp>/_.js: Haupt-Einstiegspunkt der Komponente
  - `ui/<Comp>/_.styl`: Komponentenstil
  - ui/<Comp>/demo/: Unabhängiger Vorschau-Einstiegspunkt (wird bei Ausführung von `webc add` automatisch ignoriert)
  - `ui/<Comp>/i18n/zh/_.nt`: Chinesische Begriffe (wird bei vorhandenem Text erstellt)
  - `ui/<Comp>/i18n/zh/README.md`: Chinesische Dokumentationsbeschreibung
  - `ui/<Comp>/svg/`: Komponentenspezifische SVG-Symbole (bei Bedarf erstellen)

## 3. Komponentelogik schreiben (`ui/<Comp>/_.js`)

- Vor der Entwicklung die [JS-Code-Richtlinien](../../skill/js.md) lesen (reine Funktionen ohne `class`, Arrow-Funktionen, Zusammenlegung von `const`-Deklarationen, Listenvariablen enden auf `_li`, englische Kommentare).
- Knoten und Ereignisse werden einheitlich als Primitiven aus `@webc.site/web` importiert:
  - Container und Tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operationen und Bindungen: `$txt`, `$cls`, `$toggle`, `$attr`, `$style`, `$add`, `$ins`, `$rm`, `$on`, `$root`, `$esc`
- Der direkte Aufruf von `document.createElement` ist verboten; zum Bereinigen oder Ersetzen dynamischer Unterknoten einer Liste ist `$rm` zu verwenden, nicht `.textContent = ''`, um einheitliches Verhalten in Web, Lynx und Headless-Testumgebungen zu gewährleisten.
- Daten-Schnittstellen sind vom Backend entkoppelt; Datenabruf und Zustands-Callbacks werden über Parameter übergeben. Komponenten, die externe Listen oder Optionen akzeptieren, müssen einen `(lang) => ...`-Loader unterstützen oder `setList`/`setOpts`-Handler zum Aktualisieren bereitstellen, damit Sprachwechsel ohne Neuladen synchronisiert werden (siehe [Mehrsprachigkeits- und Dokumentationsrichtlinien](./i18n.md)).
- Plattformübergreifende Abhängigkeiten werden direkt über relative Pfade importiert (z. B. `import '../Btn/_.js'` oder `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) und `webc add` lösen die Abhängigkeiten automatisch auf und übergeben sie weiter.

## 4. Stil und Symbole schreiben (`ui/<Comp>/_.styl`)

- Die [Stil- und nahtlose Design-Richtlinien](./styl.md) befolgen, bevorzugt die Variablen-Tokens von `Lg` und die Klassennamen von `Btn` wiederverwenden; `@import` über Komponentengrenzen hinweg ist verboten.

## 5. Unabhängige Demonstration und Dokumentation schreiben

- Die Demonstrationsrichtlinien finden sich in der [Anleitung zur Demonstration und Fehlersuche](./demo.md); die Richtlinien für Begriffe und README in den [Mehrsprachigkeits- und Dokumentationsrichtlinien](./i18n.md).

## 6. Testen und visuelle Abnahme

1. Im [ui.components.test.js](../../test/ui.components.test.js) neue Unit-Tests für die Komponente ergänzen; bei Hinzufügungen oder Löschungen im `ui/`-Verzeichnis oder Änderungen plattformübergreifender Abhängigkeiten auch [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) und [cli.test.js](../../test/cli.test.js) aktualisieren.
2. `bun test` ausführen, um das Komponentenverhalten, den zweistufigen Build (`dl` -> `pub`), die Installation von `add`-Abhängigkeiten sowie den Build der Demo-Website zu überprüfen.
3. `bun dev <Comp>` und `bun dev` ausführen und im Browser `http://127.0.0.1:3000` öffnen, um Desktop- (1280x800) und Mobile-Ansichten (390x844) zu prüfen; bei Bedarf die Lynx-Plattform gemäß der [Anleitung zur plattformübergreifenden Lynx-Fehlersuche](./lynx.md) testen.

## 7. Überprüfung und mehrsprachige Übersetzung

- Überprüfen Sie auf doppelten Code und Klassenkonflikte unter Berücksichtigung der [JS-Code-Richtlinien](../../skill/js.md) und der [Stil- und nahtlosen Design-Richtlinien](./styl.md).
- Nachdem die chinesische Dokumentation und die Begriffsdefinitionen finalisiert sind, führen Sie `bun run tran` aus, um die Versionen in den übrigen Sprachen synchron zu generieren.
