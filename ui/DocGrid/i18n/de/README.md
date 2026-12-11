# Skelett für responsives Dokumenten- und Seitenlayout mit Ausrichtung

Rein stilbasiertes responsives Rastersystem, das die Layout-Tokens von `Lg` wiederverwendet, um eine ausrichtbare Rahmenstruktur mit maximaler Breite (`.PageW`), ein dreispaltiges Dokumentenlayout (`.DocGrid`) sowie ein zweispaltiges Demo-Layout (`.Col2`) zu definieren.

## Anwendungsbeispiele

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Erläuterung der Stilklassen

- `.PageW`: Verwendet `--w-max` (Standard: `1360px`) und `--pad-x` und bleibt links wie rechts pixelgenau an `.Nav` ausgerichtet
- `.DocGrid`: Die drei Spalten füllen `.PageW` vollständig aus (`--w-side` + `minmax(0, 1fr)` + `--w-toc`). Auf schmalen Bildschirmen wird die rechte `.Toc` automatisch eingeklappt und zu einer einspaltigen Ansicht reduziert
- `.DocGrid.NoSide`: Zweispalten-Layout ohne linke Navigation
- `.DocGrid.NoToc`: Ohne rechtsseitiges Inhaltsverzeichnis wird die rechte Spalte freigegeben, sodass der Haupttextbereich die verbleibende Breite nutzen kann (kombinierbar mit `.WideSide` und `.NoSide`)
- `.DocGrid.WideSide`: Erweitert die linke Spalte mit `--w-side-wide` (geeignet für Inhaltsverzeichnisse mit Zeitlinien-Karten). Unter `860px` wird sie zu einer einspaltigen Ansicht reduziert
- `.Col2`: Container für zwei gleich breite Spalten (in Kombination mit den untergeordneten Spalten `.Col`); unter `900px` wird zu einer einspaltigen Ansicht reduziert
