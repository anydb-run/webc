# WebC

Minimalistische funktionale Cross-Platform-Komponenten für Web und Lynx, Kompilierzeit-i18n ohne Laufzeit-Overhead sowie eine statische HTML- und dynamische Island-Site-Engine.

## Kerndesign

- Null-Runtime-Framework-Kopplung: Komponenten exportieren ausschließlich reine Funktionen `(dom, ...args) => unmount` und steuern Web-DOM sowie Lynx Element PAPI synchron über fein-granulare `$`-Primitive
- `$i18n`-Makro zur Kompilierzeit: Mehrsprachige Texte werden in der Build-Phase direkt in numerische Slots und bedarfsgesteuerte, in Einheiten aufgeteilte Sprachpakete mit minimalem Closure-Overhead kompiliert
- Abhängigkeitsfreie Verteilkette: `webc dl` und `webc pub` erzeugen Quellcode von Komponenten, die ohne npm-Installation direkt per ESM-URL im Browser importiert oder lokal kopiert verwendet werden können
- Statisch-first, dynamische Islands (SSG + Islands): Kern-Dokumente, Navigation, Komponenverzeichnis und MathML-Formeln werden beim Build als vollständiges semantisches HTML ausgegeben; Suche, Sprachumschaltung, Code-Kopieren und Komponenten-Sandbox werden durch leichte Islands progressiv angereichert

> [!TIP]
> Führen Sie im Terminal `bun dev` aus, um die Website in Echtzeit unter `http://127.0.0.1:3000` zu previewen – mit Hot-Reload-Unterstützung für `.md`, `.pug` und `.nt`.

## Schnellstart

```sh
bun dev
bun site --ext .html --preview
```
