# Leitfaden zum Erstellen und Debuggen von Demos

Jede Komponente verfügt unter `ui/<Comp>/demo/` über eine eigenständige, isolierte Vorschau ohne Backend-Voraussetzungen, um unabhängiges Debugging und automatisierte Browser-Acceptance-Tests zu erleichtern.

## 1. Richtlinien für die Demo-Erstellung (`ui/<Comp>/demo/`)

- Die Einstiegsdatei `demo/_.js` exportiert die reine Funktion `(dom) => unmount`, die beim Unmount die Komponente und Event-Abonnements aufräumt.
- Demo-Typsatzstile werden in `demo/_.styl` gepflegt. Abstände, Hintergründe oder Rahmen, die nur der Darstellung dienen, dürfen nicht in das eigene `_.styl` der Komponente zurückgeschrieben werden.
- In `demo/_.styl` ist `@import '../_.styl'` oder ein `@import` über Komponenten hinweg verboten. Die zu demonstrierende Komponente und ihre Abhängigkeiten werden über JS-`import` geladen.
- Kernzustände und typische Interaktionen mit simulierten Daten darstellen und redundante Elemente vermeiden:
  - Komponentennamen, lange Beschreibungstexte oder Sprachumschalter („Chinesisch / English") in der Demo nicht wiederholen
  - In der Kopfzeile der Vorschau-Website ist [I18n](../../ui/I18n/) integriert; beim Debuggen einer einzelnen Komponente mit `bun dev <Comp>` hängt [dev.js](../../pkg/cli/src/cmd/dev.js) automatisch oben rechts den globalen Sprachumschalter ein
  - Modale Dialogfelder (z. B. [Box](../../ui/Box/)) werden durch einen Button-Klick ausgelöst; sie dürfen beim Mount nicht automatisch erscheinen und die gesamte Seite überdecken

## 2. Lokale Debugging-Befehle

- Vorschau der vollständigen Bibliothek starten:

```sh
bun dev
```

- Isolierte Einzelkomponenten-Vorschau starten (mit HMR und Hot-Reload für Einträge):

```sh
bun dev Copy
```

- Im Browser stets über `http://127.0.0.1:3000` aufrufen (`127.0.0.1` statt `localhost`).
- Nachdem ein Komponentenverzeichnis unter `ui/` hinzugefügt oder gelöscht wurde, muss `bun dev` neu gestartet werden, damit der Verzeichnisindex-Cache alle Komponenten erneut einliest.

## 3. Browser-Acceptance-Checkliste

- Konsolenprotokoll und Netzwerkanfragen: keine 4xx/5xx-Fehler oder Skriptausnahmen.
- Weder auf Desktop (`1280x800`) noch auf Mobil (`390x844`) darf ein horizontaler Scrollbalken auftreten.
- Tabs, Dropdown-Auswahl, Öffnen und Schließen (Esc/Overlay) von Dialogen, Kopieren-Feedback, Suchfilterung und Tastaturnavigation müssen alle korrekt funktionieren.
- Kartenliste, Eingabefelder, Codeblöcke und Icon-Schaltflächen sind bündig ausgerichtet, ohne dass Text umgebrochen oder zusammengedrückt wird.
