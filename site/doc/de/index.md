# WebC

Minimalistische funktionale Webkomponenten, mehrsprachige Kompilierung ohne Laufzeit-Overhead sowie eine Engine für statisches HTML + dynamische Insel-Websites.

## Kerndesign

- Keine Laufzeit-Framework-Kopplung: Komponenten exportieren ausschließlich reine Funktionen `(dom, ...args) => unmount` und steuern das native DOM direkt über feingranulare `$`-Primitiven
- `$i18n`-Makro zur Kompilierzeit: Im Build-Stadium werden mehrsprachige Texte direkt in numerische Slots und bedarfsgesteuerte Sprachpakete mit minimalem Overhead verstreuter Closures kompiliert
- Abhängigkeitsfreie Verteilungskette: `webc dl` und `webc pub` erzeugen Quellcode für Komponenten, der ohne npm-Installation direkt per ESM-URL im Browser importiert oder lokal kopiert und verwendet werden kann
- Statisch zuerst, dynamische Inseln (SSG + Islands): Kerninhalte wie Dokumentation, Navigation, Komponentenverzeichnis und Formeln als MathML werden beim Build direkt als vollständiges semantisches HTML ausgegeben; Suche, Sprachwechsel, Codekopieren und Komponentensandboxen werden durch leichte Inseln schrittweise ergänzt

> [!TIP]
> Führen Sie im Terminal `bun dev` aus, um die Website live unter `http://127.0.0.1:3000` zu testen – Hot-Updates für `.md`, `.pug` und `.nt` werden unterstützt.

## Schneller Einstieg

```sh
bun dev
bun site --ext .html --preview
```
