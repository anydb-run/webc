# Leitfaden zum Erstellen und Debuggen von Demos

Jede Komponente verfügt unter `ui/<Comp>/demo/` über eine eigenständige, in sich geschlossene Vorschau – ohne Backend-Voraussetzungen und mit i18n-Anpassung – für unabhängiges Debugging und die Abnahme per Browser-Automatisierung.

## 1. Richtlinien für die Demo-Erstellung (`ui/<Comp>/demo/`)

- Die Einstiegsdatei `demo/_.js` exportiert eine reine Funktion `(dom) => unmount`; beim Aufräumen wird `$un([...], () => $rm(dom, wrap))` zur Bereinigung der Komponente, des `i18n`-Abos und der DOM-Knoten verwendet.
- Demo-Texte werden in `demo/i18n/zh/_.nt` gepflegt und über `$i18n` an Ort und Stelle aktualisiert (hartkodierte Natural-Language-Strings sind verboten, ebenso das übergreifende Wiederverwenden der `_.nt`-Datei des Komponentengrunds, solange kein `demo/i18n/` vorhanden ist).
- Für generisches Container-Layout wird priorisiert [ui/_demo](../../ui/_demo/_.js) wiederverwendet (z. B. `DemoRow`, `DemoCol`, `DemoMsg`); komponentenspezifische Demo-Styles werden in `demo/_.styl` gepflegt – Darstellungs-Abstände, Hintergründe oder Rahmen dürfen nicht rückwärts in die `_.styl`-Datei der Komponente selbst geschrieben werden.
- In `demo/_.styl` ist `@import '../_.styl'` oder ein `@import` über Komponenten hinweg verboten. Die zu demonstrierende Komponente und ihre Abhängigkeiten werden über JS-`import` geladen.
- Kernzustände und typische Interaktionen mit simulierten Daten darstellen und redundante Elemente vermeiden:
  - Komponentennamen, lange Beschreibungstexte oder Sprachumschalter („Chinesisch / English") in der Demo nicht wiederholen
  - In der Kopfzeile der Vorschau-Website ist [I18n](../../ui/I18n/) integriert; beim Debuggen einer einzelnen Komponente mit `bun dev <Comp>` hängt [dev.js](../../pkg/cli/src/cmd/dev.js) automatisch oben rechts den globalen Sprachumschalter ein
  - Modale Dialogfelder (z. B. [Box](../../ui/Box/)) werden durch einen Button-Klick ausgelöst; sie dürfen beim Mount nicht automatisch erscheinen und die gesamte Seite überdecken

## 2. Lokale Debugging-Befehle

- Die Vorschau der Gesamtdemo-Seite starten (Index und Hot-Reload werden bei neu hinzugefügten oder geänderten `ui/`-Komponenten und Einträgen automatisch neu aufgebaut):

```sh
bun dev
```

- Isolierte Einzelkomponenten-Vorschau starten (mit HMR und Hot-Reload für Einträge):

```sh
bun dev Copy
```

- Im Browser stets über `http://127.0.0.1:3000` aufrufen (`127.0.0.1` statt `localhost`).

## 3. Browser-Acceptance-Checkliste

- Konsolenprotokoll und Netzwerkanfragen: keine 4xx/5xx-Fehler oder Skriptausnahmen.
- Weder auf Desktop (`1280x800`) noch auf Mobil (`390x844`) darf ein horizontaler Scrollbalken auftreten.
- Beim Umschalten zwischen verschiedenen Sprachen (z. B. Chinesisch / Englisch / Japanisch / Arabisch RTL) werden Demo-Titel, Buttons und Status-Texte an Ort und Stelle synchron aktualisiert.
- Tabs, Dropdown-Auswahl, Öffnen und Schließen (Esc/Overlay) von Dialogen, Kopieren-Feedback, Suchfilterung und Tastaturnavigation müssen alle korrekt funktionieren.
- Kartenliste, Eingabefelder, Codeblöcke und Icon-Schaltflächen sind bündig ausgerichtet, ohne dass Text umgebrochen oder zusammengedrückt wird.
