# @webc.site/3d

Kommandozeilenwerkzeug für WebC-3D-Assets: WGSL-Kompressor, Rspack-Loader und WebGPU-Validierungs-Benchmark. Keine Laufzeitabhängigkeiten, kein Dekodieren im Browser erforderlich.

Die Shader-Komprimierungslogik wird sowohl für die Komponenten-Vorschau als auch für den Site-Build gemeinsam genutzt. Der Vorschau-Einstiegspunkt wird im Speicher generiert, ohne temporäre Skripte zu schreiben. Das Skript verwendet den Komprimierer über den Standard-Export `import pack from '@webc.site/3d'`.

## Installation und automatische Komprimierung

Als optionale Entwicklungsabhängigkeit installieren:

```sh
bun i -D @webc.site/3d
```

Nach der Installation von `@webc.site/3d` im Projekt verwendet `@webc.site/rsbuild` beim Produktions-Build automatisch `@webc.site/3d/loader.js`, um alle `*.wgsl.js`-Dateien zu komprimieren; Projekte ohne dieses Paket bleiben vollständig unberührt.

## Kommandozeile

- `webc-3d mesh <Verzeichnis der Assets...>`: Überprüft die generierten Indizes, Segmentgrenzen und Safari-Kompatibilität, ohne einen Browser öffnen zu müssen
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: Komprimiert den Shader und gibt die Größe in raw / gzip / Brotli sowie das Komprimierungsverhältnis aus
- `webc-3d check <shader.wgsl.js...>`: Mit `--browser chrome|webkit|safari|both|all` den Browser auswählen (Standard: `chrome`; `both` bedeutet Headless-`chrome` und Off-Screen-`webkit`). Dabei werden sowohl der expandierte als auch der komprimierte Zustand kompiliert. Bei Fehlern oder Warnungen wird der Prozess mit einem von Null verschiedenen Exit-Code beendet.
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Liest `bench.js` aus dem Asset-Verzeichnis und misst das Shader-Volumen sowie die Initialisierungs-, CPU- und WebGPU-Laufzeiten.
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Exportiert gemäß `bench.js` Screenshots für jede Phase. Bei Angabe von `--diff` werden zusätzlich statistische Auswertungen der Pixelabweichungen ausgegeben.
- `webc-3d preview <assetDir> [-p 3200]`: Startet einen Live-Preview-Server mit Umschaltung zwischen hellem und dunklem Hintergrund sowie FPS-Anzeige
- `webc-3d audit <target>`: Überprüft das Build-Verzeichnis oder eine URL. Standardmäßig wird Headless-`chrome` verwendet; mit `--browser webkit` läuft WebKit im Off-Screen-Modus auf macOS, mit `--browser both` beide Engines im Headless-Modus. Mit `--paths` werden die zu prüfenden Seiten, mit `--viewports` die Viewports und mit `--wait` die Wartezeit in Millisekunden nach dem Bereitstellungsstatus festgelegt. Bei einer Startseite mit stereoskopischer Beschriftung wird nach Abschluss der Konturzeichnung der Schriftzeichen-Kontrast überprüft (im URL-Modus können Fehler aus der frühen Ladephase nicht erfasst werden).
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` führt eine direkte Abnahme der Komponente durch und überspringt die Erstellung der Website sowie die Seitenprüfung. Um die Animation separat anzusehen, können Sie `webc-3d preview ui/Captcha3d` ausführen und auf den Bildschirm klicken, um die Wiedergabe zu starten. Die Höhe der Komponente lässt sich über `cssHeight` in `bench.js` festlegen. Mit `fixture()` können in Bun Beispieldaten im Byte-Format generiert werden, die `poseMake(data)` im Browser entgegennehmen.
- Überprüft vor der Auslieferung Meshes, Shader, Benchmarks, Keyframes und echte Seiten. In einem Durchlauf wird ein einzelnes Headless-Browser- oder Safari-Automatisierungsfenster wiederverwendet und nach Abschluss, bei einem Fehler oder bei Empfang eines Unterbrechungssignals freigegeben. Standardmäßig werden beide Headless-Engines (`both`, also `chrome` + Off-Screen-`webkit`) verwendet. Nur bei expliziter Angabe von `--browser safari` oder `all` wird ein echtes Safari-Fenster gestartet. Unterstützt `WEBC_SAFARI_DRIVER=mcp` für den Aufruf des systemeigenen MCP-Treibers sowie `WEBC_SAFARI_DRIVER=tp` zur separaten Überprüfung von Technologie-Vorschauversionen. Bei Fehlschlag wird ein von Null verschiedener Exit-Code zurückgegeben.
- Der Quellcode für den Off-Screen-`webkit`-Treiber befindet sich in `native/webkit/`. Beim ersten Start wird er automatisch mit `zig cc` (bei Fehlschlag mit `/usr/bin/clang`) kompiliert und in `.cache/webkit-runner` zwischengespeichert.
- Wenn die Safari-Automatisierung nicht autorisiert ist, versucht das Tool nur eine interaktionslose Autorisierung; bei fehlenden Berechtigungen oder einer Passwortanforderung wird direkt ein Fehler gemeldet

## Shader-Beschränkungen

- Nur englische Bezeichner, dezimale Gleitkommakonstanten und Zeilenkommentare verwenden; Blockkommentare führen zu Komprimierungsfehlern
- Eingangsnamen (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), Eigenschaftsnamen und Vektor-Komponenten beibehalten
- Nach Änderungen an Komprimierungsregeln `webc-3d check` und `webc-3d shot --diff` verwenden, um Kompilierfähigkeit und Bildäquivalenz zu prüfen
