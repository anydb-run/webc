# Leitfaden zum Schreiben und Debuggen von Demos

Jede Komponente verfügt unter `ui/<Comp>/demo/` über eine eigenständige, in sich geschlossene Vorschau ohne Backend-Initialisierung und mit mehrsprachiger Unterstützung, um unabhängiges Debugging und automatisierte Browser-Abnahmen zu erleichtern.

## 1. Richtlinien für das Schreiben von Demos (`ui/<Comp>/demo/`)

- Die Einstiegsdatei `demo/_.js` exportiert eine rein funktionale Funktion `(dom) => unmount`. Beim Unmounting sind mit `$unRoot(wrap, [...])` die Komponente, die `i18n`-Abonnements sowie die DOM-Knoten zu bereinigen.
- Demo-Texte werden in `demo/i18n/zh/_.nt` verfasst und über `$i18n` an Ort und Stelle aktualisiert (das Hardcoden von Zeichenketten in natürlicher Sprache ist untersagt; ebenso ist es nicht zulässig, ohne ein `demo/i18n/`-Verzeichnis die `_.nt`-Datei der Komponente selbst über Komponentengrenzen hinweg wiederzuverwenden).
- Für die Anordnung allgemeiner Container sind zunächst [ui/_demo](../../../ui/_demo/_.js) (z. B. `DemoRow`, `DemoCol`, `DemoMsg`) wiederzuverwenden. Komponentenspezifische Demo-Stile gehören in `demo/_.styl`; Abstände, Hintergründe oder Rahmen, die ausschließlich der Darstellung dienen, dürfen nicht rückwirkend in die `_.styl`-Datei der Komponente selbst übernommen werden.
- In `demo/_.styl` sind `@import '../_.styl'` sowie `@import`-Aufrufe über Komponentengrenzen hinweg untersagt. Die zu demonstrierende Komponente und ihre Abhängigkeiten sind stattdessen per JS-`import` einzubinden.
- Kernzustände und typische Interaktionen sind mithilfe simulierter Daten darzustellen, um überflüssige Elemente zu vermeiden:
  - In der Demo dürfen weder der Name der Komponente noch ausführliche Beschreibungen oder ein Sprachwechselschalter „Chinesisch / Englisch" wiederholt angegeben werden
  - Die Oberleiste der Demo-Website integriert bereits [I18n](../../../ui/I18n/); beim isolierten Debuggen einer Komponente mit `bun dev <Comp>` bindet [dev.js](../../../pkg/cli/src/cmd/dev.js) automatisch einen globalen Sprachwechsler in der oberen rechten Ecke ein
  - Modale Popup-Komponenten (z. B. [Box](../../../ui/Box/)) werden durch einen Button-Klick ausgelöst; beim Mounten dürfen sie nicht automatisch aufpoppen und die gesamte Seite verdecken

## 2. Befehle für das lokale Debugging

- Startet die Vorschau der gesamten Bibliothek (bei Hinzufügen oder Ändern von Komponenten oder Einträgen in `ui/` werden der Index automatisch neu erstellt und Hot-Refreshes angewendet):

```sh
bun dev
```

- Startet die isolierte Vorschau einer einzelnen Komponente (mit Unterstützung für HMR und Hot-Updates für Einträge):

```sh
bun dev Copy
```

- Im Browser ist einheitlich über `http://127.0.0.1:3000` zuzugreifen (`127.0.0.1` statt `localhost` verwenden).

## 3. Checkliste für die Browser-Abnahme

- Stellen Sie sicher, dass in der Konsole und bei den Netzwerk-Anfragen keine 4xx-/5xx-Fehler oder Skriptausnahmen auftreten.
- Auf dem Desktop (`1280x800`) sowie auf Mobilgeräten (`390x844`) darf es kein horizontales Überlaufen durch Scrollbalken geben.
- Beim Wechsel zwischen verschiedenen Sprachen (z. B. Chinesisch / Englisch / Japanisch / Arabisch RTL) müssen Demo-Titel, Schaltflächen und Zustandsbeschreibungen an Ort und Stelle synchron aktualisiert werden.
- Kartenreiter, Dropdown-Auswahlen, das Öffnen von Popups, das Schließen per Esc/Overlay, Kopierfeedback, Suchfilter sowie die Tastaturnavigation müssen alle einwandfrei ausgelöst werden können.
- Bei Kartenlisten, Eingabefeldern, Codeblöcken und Symbol-Schaltflächen müssen die Kanten bündig ausgerichtet sein; Text darf weder zusammengedrängt werden noch umgebrochen werden.
