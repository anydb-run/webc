# Entwicklungsprozess für Komponenten

Vierschichtige Architektur wiederverwendbarer Komponenten und geschlossener Entwicklungskreislauf.

## 1. Schichtung und Wiederverwendung von gemeinsamem Code

- Ebene der Plattformprimitive [pkg/](../../pkg/): Beherbergt DOM-Primitive, Reaktivität, Compiler und Build-Tools – keine visuellen Themes oder Geschäftslogik
- Reine JS-Utility-Schicht (`ui/<name>/`, camelCase-Namensgebung, z. B. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Speichert plattformübergreifend wiederverwendbare reine JS-Verhaltensweisen und Utility-Logik; enthält weder `_.styl` noch `demo/` und kann als First-Class-Modul an `webc add`, CDN-Importen einzelner Dateien sowie der Darstellung in der Kategorie „Reine JS-Utilities" der Demo-Website teilnehmen
- Grundlegende Stilkomponentenschicht (`style`-Klasse, UpperCamelCase-Namensgebung): z. B. [Lg](../../ui/Lg/) (Design-Tokens und Glasmaterial), [Bg](../../ui/Bg/) (nahtloser Canvas-Hintergrund), [Btn](../../ui/Btn/) (einheitliches Button-System), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` enthält keinerlei JS-Exports, sondern dient nur dem Side-Effect-Import des eigenen `_.styl` sowie der grundlegenden Stilkomponenten
- Interaktions- und Inhaltskomponentenschicht (`ui`-Klassen, PascalCase-Namensgebung): Nutzt wiederverwendbare Basis-Stilkomponenten und reine JS-Utility-Module; exportiert Schnittstellen für reine Funktionen zum Anhängen und gibt Unmount-Handles oder Kontrollsammlungen zurück (bei mehreren Handles steht `unmount` zuletzt; ab vier Elementen wird ein benanntes Objekt zurückgegeben)
- Zusammenstellungsschicht der Demo-Website [site/](../../site/): Behält die Seitenkonfiguration [site.nt](../../site/site.nt), die Pug-Grundstruktur sowie die Einstiegsskripte bei; allgemeine Interaktionen, Primitiven und Layouts werden vollständig nach `ui/` oder `pkg/` ausgelagert
- Gemeinsames Demo-Layout [ui/_demo/](../../ui/_demo/): Verzeichnisse mit `_`-Präfix dienen ausschließlich der Wiederverwendung gemeinsamer Layout-Stile für Komponenten-Demos (z. B. `.DemoRow`, `.DemoCol`, `.DemoMsg`); Kompilierungs- und Distributionsprozesse ignorieren Verzeichnisse mit Unterstrich-Präfix automatisch

## 2. Scaffolding und Verzeichnisstruktur

- Vor der Erstellung zunächst die bereits vorhandenen Komponenten in [ui/](../../ui/) sowie den [Komponentenindex](./README.md#eingebaute-komponenten) prüfen; wiederverwendbare Basisfunktionen sollten bevorzugt wiederverwendet oder erweitert werden.
- Den Befehl ausführen, um das Verzeichnisgerüst zu generieren; der Komponentenname ist in PascalCase zu schreiben:

```sh
bun new Alert
```

- Vereinbarung zur Verzeichnisstruktur:
  - ui/<Comp>/_.js: Haupt-Einstiegspunkt der Komponente
  - `ui/<Comp>/_.styl`: Komponentenstil
  - `ui/<Comp>/demo/`: Unabhängiger Vorschau-Einstieg sowie Demo-Einträge in `demo/i18n/zh/_.nt` (`dl`/`pub` und `add` werden automatisch ignoriert)
  - `ui/<Comp>/i18n/zh/_.nt`: Chinesische Einträge der Komponente (enthalten nur die für die Komponente selbst benötigten Texte)
  - `ui/<Comp>/i18n/zh/README.md`: Chinesische Dokumentationsbeschreibung der Komponente
  - `ui/<Comp>/svg/`: Komponentenspezifische SVG-Symbole (bei Bedarf erstellen)

## 3. Komponentelogik schreiben (`ui/<Comp>/_.js`)

- Vor der Entwicklung die [JS-Code-Richtlinien](../../skill/js.md) lesen (reine Funktionen ohne `class`, Arrow-Funktionen, Zusammenlegung von `const`-Deklarationen, Listenvariablen enden auf `_li`, englische Kommentare).
- Knoten, Abfragen und Bereinigung werden einheitlich als Primitiven aus [dom](../../ui/dom/) (`../dom/_.js`) importiert:
  - Container und Tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operationen und Abfragen: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Ereignisse und Deinstallation: `$on`, `$esc`, `$root`, `$un` (bündelt mehrere Deinstallationsfunktionen und gewährleistet eine idempotente Bereinigung)
- Direkter Aufruf von `document.createElement` ist untersagt; bei der Bereinigung oder dem Ersetzen von Unterknoten dynamischer Listen sind `$rm` oder `$clear` zu verwenden. Verlassen Sie sich nicht auf `.textContent = ''`, um konsistentes Verhalten in Browsern und headless Testumgebungen sicherzustellen.
- Dateninterfaces sind vom Backend entkoppelt; Datenabruf und Zustands-Callbacks werden über Parameter übergeben. Komponenten, die externe Listen oder Tags akzeptieren, müssen einen `(lang) => ...`-Loader unterstützen oder Handles wie `setList`, `setLabels` und `setTitle` für In-Place-Aktualisierungen bereitstellen, damit Sprachwechsel ohne Neuladen synchronisiert werden und der Benutzerinteraktionszustand erhalten bleibt (siehe [Mehrsprachigkeit und Dokumentationsstandards](./i18n.md)).
- Plattformübergreifende Abhängigkeiten werden direkt über relative Pfade importiert (z. B. `import '../Btn/_.js'` oder `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) und `webc add` lösen die Abhängigkeiten automatisch auf und übergeben sie weiter.

## 4. Stil und Symbole schreiben (`ui/<Comp>/_.styl`)

- Halten Sie sich an die [Standards für Stil und nahtloses Design](./styl.md), verwenden Sie vorzugsweise die `Lg`-Variablentoken sowie die Klassen `Btn` und `Badge`; `@import` über Komponentengrenzen hinweg ist untersagt.

## 5. Unabhängige Demonstration und Dokumentation schreiben

- Die Demonstrationsrichtlinien finden sich in der [Anleitung zur Demonstration und Fehlersuche](./demo.md); die Richtlinien für Begriffe und README in den [Mehrsprachigkeits- und Dokumentationsrichtlinien](./i18n.md).

## 6. Testen und visuelle Abnahme

1. Im [ui.components.test.js](../../test/ui.components.test.js) neue Unit-Tests für die Komponente ergänzen; bei Hinzufügungen oder Löschungen im `ui/`-Verzeichnis oder Änderungen plattformübergreifender Abhängigkeiten auch [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) und [cli.test.js](../../test/cli.test.js) aktualisieren.
2. `bun test` ausführen, um das Komponentenverhalten, den zweistufigen Build (`dl` -> `pub`), die Installation von `add`-Abhängigkeiten sowie den Build der Demo-Website zu überprüfen.
3. `bun dev <Comp>` und `bun dev` ausführen und `http://127.0.0.1:3000` im Browser öffnen, um Desktop (`1280x800`) und Mobile (`390x844`) zu überprüfen.

## 7. Überprüfung und mehrsprachige Übersetzung

- Überprüfen Sie auf doppelten Code und Klassenkonflikte unter Berücksichtigung der [JS-Code-Richtlinien](../../skill/js.md) und der [Stil- und nahtlosen Design-Richtlinien](./styl.md).
- Nachdem die chinesische Dokumentation und die Begriffsdefinitionen finalisiert sind, führen Sie `bun run tran` aus, um die Versionen in den übrigen Sprachen synchron zu generieren.
