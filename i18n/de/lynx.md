# Lynx: Plattformübergreifendes Debugging und Desktop-Build-Anleitung

Dieses Repository verwendet das React-freie Lynx Direct Element PAPI mit einem Dual-Thread-Ansatz (MTS / BTS), sodass dieselbe `ui/<Comp>/_.js` gleichzeitig Web- und `main.lynx.bundle`-Artefakte erzeugt.

## 1. Funktionsweise der dualen Web-/Lynx-Laufzeitumgebung

- Mapping der Rendering-Primitiven (s. [pkg/lynx/](../../pkg/lynx/)):
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`; `$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` verwaltet in einem `WeakMap` interne `__CreateText` + `__CreateRawText`-Knoten und bündelt die Microtask `__FlushElementTree`
  - `$on(el, evt, fn)` multiplext `__AddEvent` basierend auf `WeakMap` und verhindert, dass dasselbe Ereignis historische Callbacks überschreibt
- Stylgrenzen (`_.styl`):
  - Basis-Klassenselektoren (`.Root`, `.Root > .Child`, `.Root.Active`) sind vorzuziehen
  - Lynx-Aktivierungs-/Status-Klassen (z. B. `.Pop.A`, `.Open`, `.Hide`) dürfen nicht mit Web-spezifischen Pseudoklassen (`:hover`, `:focus-within`) in derselben Komma-Selektorengruppe kombiniert werden, da der Lynx-Templatencoder die gesamte Regelgruppe verwerfen kann
  - Kerninteraktionen und Layouts dürfen nicht von tag-basierten Selektoren, `:has()`, `::backdrop`, `::-webkit-scrollbar` oder anderen Web-spezifischen Features abhängen

## 2. Entwicklungs-Debugging und Hot-Reload-Brücke

- Starten der Dual-Ende-Debugging-Sitzung (Web + Lynx) für eine einzelne Komponente:

```sh
bun dev Copy --lynx
```

- Das Terminal gibt die lokale und LAN-Bundle-URL aus, für die Echtgerät-Lynx-Explorer-Preview per QR-Code oder manuelle Eingabe:
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- Automatischer Reload-Kanal `/_webc_reload`:
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js) stellt im Lynx-Entwicklungsdienst den SSE-Endpunkt `/_webc_reload` bereit
  - Nach fehlerfreier inkrementeller Neukompilierung wird `data: reload` breitgestreut; [main.js](../../desktop/lynxtron/main.js) abonniert dies automatisch und aktualisiert die Seite, wenn `WEBC_LYNX_URL` gesetzt ist

## 3. Vierstufiges Test- und Headless-Regressionssystem

- Ebene 1 (Headless-Lynx-PAPI-Laufzeitumgebung für alle Komponenten): [lynx.components.test.js](../../test/lynx.components.test.js) mappt `@webc.site/lynx` in einer Umgebung, in der `document`/`window`/`localStorage` deaktiviert sind, und deckt Mounting, Ereignisverteiler, MTS/BTS-Cross-Thread-Sprachumschaltung sowie Unmount-Cleanup für alle plattformübergreifenden Komponenten ab.
- Ebene 2 (Vollständiges Lynx-Bundle und Selektor-Gate): [lynx.components.test.js](../../test/lynx.components.test.js) baut `main.lynx.bundle` für alle Komponenten und validiert Kompilierwarnungen; funktionsbezogene Status-Selektoren wie `.A`, `.Open`, `.Hide`, `.Out`, `.Done` dürfen nicht vom Templatencoder entfernt werden.
- Ebene 3 (Desktop-Lynxtron-Rendering und Screenshot): In `desktop/lynxtron/` `WEBC_LYNX_URL` setzen und starten; mit `WEBC_SHOT=<path>` und `WEBC_SHOT_MS` kann nach dem ersten gerenderten Frame automatisch ein Screenshot erstellt und beendet werden, was visuelle Regressionstests mit der Desktop-Engine erleichtert.
- Ebene 4 (Echtgerät-Lynx-Explorer): Mit `bun dev <Comp> --lynx` und `bun run build -- --target all` werden Gesten, natives Scrolling und System-Clipboard-Interaktionen auf dem echten Gerät verifiziert.
