# Entwicklungsprozess für Komponenten

Vierschichtige Architektur wiederverwendbarer Komponenten und geschlossener Entwicklungskreislauf.

## 1. Schichtung und Wiederverwendung von gemeinsamem Code

- Plattform-Primitivschicht [pkg/](../../pkg/): Beherbergt Compiler-, Laufzeit-Primitiven und Build-Tools; visuelle Themen oder Geschäftslogik werden hier nicht geschrieben
- Reine JS-Tool-Schicht (`ui/<name>/`, in Kleinkamelnotation, z. B. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Beherbergt wiederverwendbare reine JS-Verhaltensweisen und Tool-Logik über Komponenten hinweg; enthält keine `_.styl`-Dateien und keine `demo/`-Ordner, kann als First-Class-Modul an `webc add` und CDN-Einzeldatei-Import teilnehmen und wird auf der Demo-Seite je nach Verwendungszweck in Kategorien wie „Reine Skripte" oder „Anfragen und Routing" eingeordnet
- Grundlegende Stilkomponentenschicht (`style`-Klasse, UpperCamelCase-Namensgebung): z. B. [Lg](../../ui/Lg/) (Design-Tokens und Glasmaterial), [Bg](../../ui/Bg/) (nahtloser Canvas-Hintergrund), [Btn](../../ui/Btn/) (einheitliches Button-System), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` enthält keinerlei JS-Exports, sondern dient nur dem Side-Effect-Import des eigenen `_.styl` sowie der grundlegenden Stilkomponenten
- Interaktions- und Inhaltskomponentenschicht (`ui`-Klassen, PascalCase-Namensgebung): Nutzt wiederverwendbare Basis-Stilkomponenten und reine JS-Utility-Module; exportiert Schnittstellen für reine Funktionen zum Anhängen und gibt Unmount-Handles oder Kontrollsammlungen zurück (bei mehreren Handles steht `unmount` zuletzt; ab vier Elementen wird ein benanntes Objekt zurückgegeben)
- Zusammenstellungsschicht der Demo-Website [site/](../../site/): Behält die Seitenkonfiguration [site.nt](../../site/site.nt), die Pug-Grundstruktur sowie die Einstiegsskripte bei; allgemeine Interaktionen, Primitiven und Layouts werden vollständig nach `ui/` oder `pkg/` ausgelagert
- Gemeinsame Demo-Arbeit [ui/_demo/](../../ui/_demo/): Verzeichnisse mit `_`-Präfix dienen der Wiederverwendung von Beispieldaten-Generierungsfunktionen und gemeinsamen Layout-Stilen in Komponenten-`demo/`-Verzeichnissen (z. B. `.DemoRow`, `.DemoCol`, `.DemoMsg`); der Kompilier- und Verteilungsprozess ignoriert Verzeichnisse mit Unterstrich-Präfix automatisch

## 2. Scaffolding und Verzeichnisstruktur

- Vor der Erstellung zunächst die bereits vorhandenen Komponenten in [ui/](../../ui/) sowie den [Komponentenindex](./README.md#eingebaute-komponenten) prüfen; wiederverwendbare Basisfunktionen sollten bevorzugt wiederverwendet oder erweitert werden.
- Tragen Sie den Namen zunächst in der [Komponentengruppe](../../site/compGroup.js) ein. Führen Sie im Wurzelverzeichnis des Repositories `bun new motionCurve` aus, um eine pure Skriptkomponente im lowerCamelCase-Format zu erstellen. Das Scaffold generiert ausschließlich `_.js` und `i18n/zh/README.md`. Ersetzen Sie die Beispielfunktion und verifizieren Sie jeweils den eigenständigen Import sowie den tatsächlichen Aufrufer. Als Referenz dienen [ease](../../ui/ease/) und [textSegment](../../ui/textSegment/).
- Komponenten mit Styles und Demonstrationen werden in UpperCamelCase benannt. Führen Sie den folgenden Befehl aus, um das vollständige Verzeichnis zu generieren.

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
  - Operationen und Abfragen: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Ereignisse und Deinitialisierung: `$on`, `$esc`, `$root`, `$un` (fügt mehrere Deinitialisierungsfunktionen zusammen und gewährleistet eine idempotente Bereinigung), `$unPush` (sammelt nur optionale Deinitialisierungs-Handles vom Funktionstyp)
- Direkter Aufruf von `document.createElement` ist untersagt; bei der Bereinigung oder dem Ersetzen von Unterknoten dynamischer Listen sind `$rm` oder `$clear` zu verwenden. Verlassen Sie sich nicht auf `.textContent = ''`, um konsistentes Verhalten in Browsern und headless Testumgebungen sicherzustellen.
- Komponenten dürfen keine Geschäftsanfragen direkt senden. Pflicht-Interfaces werden positionsbasiert an `init(load, submit)` übergeben. Callbacks für dieselbe optionale Funktion werden positionsbasiert einmalig an `setXxx(a, b, c)` übergeben, um die gesamte Gruppe zu registrieren und zu deregistrieren. Die Demo stellt lokale Daten bereit; in der Produktionsumgebung müssen die Request-Callbacks selbst injiziert werden. Ein vollständiges Beispiel finden Sie in der [Richtlinie zur Komponentenentwicklung](../../skill/webc.md).
- Komponenten, die externe Listen oder Tags akzeptieren, müssen entweder einen `(lang) => ...`-Lader unterstützen oder In-Place-Update-Handles wie `init(title, item_li)` bereitstellen. Der eigenständige Zustand wird über `setActive` aktualisiert, um sicherzustellen, dass beim Sprachwechsel Änderungen ohne Neuladung synchronisiert werden und der Benutzerinteraktionszustand erhalten bleibt (Details in [Mehrsprachigkeit und Dokumentationsrichtlinien](./i18n.md)).
- Plattformübergreifende Abhängigkeiten werden direkt über relative Pfade importiert (z. B. `import '../Btn/_.js'` oder `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) und `webc add` lösen die Abhängigkeiten automatisch auf und übergeben sie weiter.

## 4. Stil und Symbole schreiben (`ui/<Comp>/_.styl`)

- Halten Sie sich an die [Standards für Stil und nahtloses Design](./styl.md), verwenden Sie vorzugsweise die `Lg`-Variablentoken sowie die Klassen `Btn` und `Badge`; `@import` über Komponentengrenzen hinweg ist untersagt.

## 5. Unabhängige Demonstration und Dokumentation schreiben

- Die Demonstrationsrichtlinien finden sich in der [Anleitung zur Demonstration und Fehlersuche](./demo.md); die Richtlinien für Begriffe und README in den [Mehrsprachigkeits- und Dokumentationsrichtlinien](./i18n.md).

## 6. Testen und visuelle Abnahme

1. In [ui.component.test.js](../../test/ui.component.test.js) Unit-Tests für neue Komponenten ergänzen; bei Hinzufügen oder Entfernen von Elementen im `ui/`-Verzeichnis oder bei Änderungen an Abhängigkeiten zwischen Komponenten [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) und [cli.test.js](../../test/cli.test.js) gleichzeitig aktualisieren.
2. `bun test` ausführen, um das Komponentenverhalten, den zweistufigen Build (`dl` -> `pub`), die Installation von `add`-Abhängigkeiten sowie den Build der Demo-Website zu überprüfen.
3. `bun dev <Comp>` und `bun dev` ausführen und `http://127.0.0.1:3000` im Browser öffnen, um Desktop (`1280x800`) und Mobile (`390x844`) zu überprüfen.

## 7. Überprüfung und mehrsprachige Übersetzung

- Überprüfen Sie auf doppelten Code und Klassenkonflikte unter Berücksichtigung der [JS-Code-Richtlinien](../../skill/js.md) und der [Stil- und nahtlosen Design-Richtlinien](./styl.md).
- Nachdem die chinesische Dokumentation und die Begriffsdefinitionen finalisiert sind, führen Sie `bun run tran` aus, um die Versionen in den übrigen Sprachen synchron zu generieren.
