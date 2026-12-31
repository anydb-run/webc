# Entwicklungsprozess für Komponenten

Vierschichtige wiederverwendbare Komponentenarchitektur mit geschlossenem Entwicklungszyklus.

## 1. Schichtung und Wiederverwendung von gemeinsamem Code

- Primitiv-Schicht der Plattform [pkg/](../../../pkg/): Speichert Compiler- und Laufzeit-Primitiven sowie Build-Tools; keine visuellen Themen oder Geschäftslogik
- Reine JS-Toolschicht (`ui/<name>/`, camelCase, z. B. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): Speichert komponentenübergreifende, reine JS-Verhaltensweisen und Tool-Logik; enthält weder `_.styl` noch `demo/`, kann als First-Class-Modul an `webc add` oder CDN-Einzeldatei-Import teilnehmen und wird in der Demo-Seite je nach Verwendungszweck den Kategorien „Reine Skripte" oder „Anfragen und Routing" zugeordnet
- Grundlegende Stilkomponenten-Schicht (`style`-Klassen, PascalCase): Z. B. [Lg](../../../ui/Lg/) (Design-Tokens und Glas-Material), [Bg](../../../ui/Bg/) (nahtloser Leinwandhintergrund), [Btn](../../../ui/Btn/) (einheitliches Button-System), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` exportiert keinerlei JS, sondern importiert ausschließlich die eigenen `_.styl`-Dateien sowie grundlegende Stilkomponenten als Nebeneffekt
- Interaktions- und Inhaltskomponenten-Schicht (`ui`-Klassen, PascalCase): Verwendet grundlegende Stilkomponenten und reine JS-Toolmodule, exportiert reine Funktions-Mounting-Schnittstellen und gibt Unmount-Handles oder Handle-Mengen zurück (bei mehrfachen Handles im Tupel steht `unmount` an letzter Stelle; ab 4 Elementen wird ein benanntes Objekt zurückgegeben)
- Zusammenstellungsschicht der Demo-Seite [site/](../../../site/): Behält die Seitenkonfiguration [site.nt](../../../site/site.nt), Pug-Grundgerüste und Einstiegsskripte bei; allgemeine Interaktionen, Primitiven und Layouts werden vollständig nach `ui/` oder `pkg/` ausgelagert
- Gemeinsame Demo-Layouts [ui/_demo/](../../../ui/_demo/): Verzeichnisse mit `_`-Präfix enthalten Funktionen zur Generierung von Beispieldaten und gemeinsame Layout-Stile (z. B. `.DemoRow`, `.DemoCol`, `.DemoMsg`), die von `demo/`-Verzeichnissen wiederverwendet werden; Kompilierungs- und Distributionsprozesse ignorieren Verzeichnisse mit `_`-Präfix automatisch

## 2. Scaffolding und Verzeichnisplanung

- Vor der Erstellung zunächst die vorhandenen Komponenten unter [ui/](../../../ui/) sowie die [Schnellübersicht für Komponenten](../../../skill/ls.md) prüfen; wiederverwendbare Basisfunktionen sollten vorrangig wiederverwendet oder erweitert werden.
- Das Scaffolding aktualisiert [Gruppierungen der Komponenten](../../../site/compGroup.js) automatisch. CamelCase-Tools werden `cat_js` zugeordnet, PascalCase-Komponenten `cat_ui`; alternativ kann mit `--cat` eine vorhandene Gruppe angegeben werden. Im Stammverzeichnis des Repositories `bun new motionCurve` ausführen, um eine camelCase-reine Skriptkomponente zu erstellen. Das Scaffolding generiert nur `_.js` und `i18n/zh/README.md`. Ersetzen Sie die Beispielfunktionen und testen Sie sowohl den eigenständigen Import als auch die tatsächliche Verwendung. Referenzen: [ease](../../../ui/ease/) und [textSegment](../../../ui/textSegment/).
- Komponenten mit Stilen und Demo verwenden PascalCase; führen Sie den folgenden Befehl aus, um das vollständige Verzeichnis zu erstellen.

```sh
bun new Alert
```

- Vereinbarungen zur Verzeichnisstruktur:
  - `ui/<Comp>/_.js`: Haupteinstiegspunkt der Komponente
  - `ui/<Comp>/_.styl`: Stil der Komponente
  - `ui/<Comp>/demo/`: Eigenständiger Vorschau-Einstiegspunkt sowie Demo-Einträge in `demo/i18n/zh/_.nt` (`dl`/`pub` und `add` werden automatisch ignoriert)
  - `ui/<Comp>/i18n/zh/_.nt`: Chinesische Begriffe der Komponente (enthält nur die für die Komponente selbst benötigten Texte)
  - `ui/<Comp>/i18n/zh/README.md`: Chinesische Dokumentationsbeschreibung der Komponente
  - `ui/<Comp>/svg/`: Eigene SVG-Icons der Komponente (bei Bedarf erstellen)

## 3. Schreiben der Komponentenlogik (`ui/<Comp>/_.js`)

- Vor der Entwicklung die [JS-Codierungsstandards](../../../skill/js.md) lesen (reine Funktionen ohne `class`, Arrow-Funktionen, zusammengeführte `const`-Deklarationen, Listenvariablen mit `_li`-Endung, englische Kommentare).
- Knoten, Abfragen und Bereinigungen werden einheitlich als Primitiven aus [dom](../../../ui/dom/) (`../dom/_.js`) importiert:
  - Container und Tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operationen und Abfragen: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Ereignisse und Unmount: `$on`, `$esc`, `$root`, `$un` (mehrere Unmount-Funktionen bündeln und idempotente Bereinigung gewährleisten), `$unPush` (sammelt optionale Unmount-Handles ausschließlich vom Funktionstyp)
- Der direkte Aufruf von `document.createElement` ist verboten. Für die Bereinigung oder den Austausch dynamischer Unterknoten von Listen verwenden Sie `$rm` oder `$clear` anstelle von `.textContent = ''`, um konsistentes Verhalten im Browser und in Headless-Testumgebungen sicherzustellen.
- Komponenten dürfen keine Geschäftsanfragen direkt stellen. Erforderliche Schnittstellen werden über `init(load, submit)` an der jeweiligen Position übergeben; Callbacks für dieselbe optionale Funktion werden einmalig über `setXxx(a, b, c)` an der jeweiligen Position übergeben, um die gesamte Gruppe zu registrieren und zu de-registrieren. Für die Demo werden lokale Daten bereitgestellt; in der produktiven Umgebung werden die Anfrage-Callbacks selbst injiziert. Ein vollständiges Beispiel finden Sie in der [Anleitung zur Komponentenentwicklung](../../../skill/webc.md).
- Komponenten, die externe Listen oder Tags akzeptieren, müssen Loader im Format `(lang) => ...` unterstützen oder In-Place-Update-Handler wie `init(title, item_li)` bereitstellen. Der unabhängige Zustand wird über `setActive` aktualisiert, um sicherzustellen, dass bei einem Sprachwechsel die Änderungen ohne Neuladung synchron erfolgen und der Benutzerinteraktionszustand erhalten bleibt (siehe [Mehrsprachigkeit und Dokumentationsstandards](./i18n.md)).
- Komponentenübergreifende Abhängigkeiten werden direkt über relative Pfade importiert (z. B. `import '../Btn/_.js'` oder `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) und `webc add` lösen die transitiven Abhängigkeiten automatisch auf.

## 4. Styles und Icons erstellen (`ui/<Comp>/_.styl`)

- Halten Sie sich an die [Standards für Styles und nahtloses Design](./styl.md). Verwenden Sie vorzugsweise die `Lg`-Variablen-Token sowie die Klassennamen `Btn`/`Badge`; `@import` über Komponentengrenzen hinweg ist untersagt.

## 5. Unabhängige Demos und Dokumentation erstellen

- Die Demostandards finden Sie im [Leitfaden für Demos und Debugging](./demo.md); die Standards für Einträge und READMEs in den [Mehrsprachigkeits- und Dokumentationsstandards](./i18n.md).

## 6. Tests und visuelle Abnahme

1. Ergänzen Sie in [ui.component.test.js](../../../test/ui.component.test.js) die Unit-Tests für die neue Komponente. Bei Hinzufügungen oder Löschungen im Verzeichnis `ui/` sowie bei Änderungen an komponentenübergreifenden Abhängigkeiten aktualisieren Sie [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) und [cli.test.js](../../../test/cli.test.js) entsprechend.
2. Führen Sie `bun test` aus, um das Komponentenverhalten, den Zweistufen-Build (`dl` -> `pub`), die Installation der `add`-Abhängigkeiten sowie den Build der Präsentationsseite zu überprüfen.
3. Führen Sie `bun dev <Comp>` und `bun dev` aus und öffnen Sie `http://127.0.0.1:3000` im Browser, um die Darstellung auf dem Desktop (`1280x800`) und auf Mobilgeräten (`390x844`) zu prüfen.

## 7. Nachprüfung und mehrsprachige Übersetzung

- Überprüfen Sie anhand der [JavaScript-Codestandards](../../../skill/js.md) und der [Standards für Styles und nahtloses Design](./styl.md) auf doppelten Code sowie auf Konflikte bei Klassennamen.
- Nach Finalisierung der chinesischen Dokumentation und Einträge führen Sie `bun run tran` aus, um die Versionen in den übrigen Sprachen synchron zu generieren.
