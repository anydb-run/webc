# Skelett für responsives Dokumenten- und Seitenlayout mit Ausrichtung

Rein stilbasiertes responsives Rastersystem, das die Layout-Tokens von `Lg` wiederverwendet, um eine ausrichtbare Rahmenstruktur mit maximaler Breite (`.PageW`), ein dreispaltiges Dokumentenlayout (`.DocGrid`) sowie ein zweispaltiges Demo-Layout (`.Col2`) zu definieren.

## Wichtige Punkte zur Anbindung

Importieren Sie die Styles am Seiteneinstieg und fügen Sie die vorhandenen Knoten in der Reihenfolge linke Spalte, Hauptinhalt und Inhaltsverzeichnis ein. Fügen Sie dem Container `NoToc` hinzu, wenn kein Inhaltsverzeichnis vorhanden ist, und `NoSide`, wenn keine seitliche Spalte vorhanden ist. Der Breakpoint-Wechsel wird von CSS übernommen; eine Listener-Registrierung für die Fenstergröße auf der Seite ist nicht erforderlich.

## Anwendungsbeispiele

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Erläuterung der Stilklassen

- `.PageW`：Wiederverwendung von `--w-max` (Standard: `1360px`) und `--pad-x`, um eine pixelgenaue horizontale Ausrichtung mit `.Nav` beizubehalten (für Seitenelemente wie die Seitenleiste ist keine zusätzliche Kompensation durch negative Margins mehr erforderlich)
- `.DocGrid` lässt den Hauptinhalt die verbleibende Breite zwischen den beiden seitlichen Spalten einnehmen. Die maximale Breite der seitlichen Spalte beträgt `236px`, die des Inhaltsverzeichnisses `216px`; beide sind zudem auf `34%` bzw. `24%` der Containerbreite begrenzt. Bei einer Viewport-Breite von nicht mehr als `1100px` wird die rechte `.Toc` ausgeblendet, bei nicht mehr als `760px` wird die Ansicht auf eine einzige Spalte reduziert.
- `.DocGrid.NoSide`: Zweispalten-Layout ohne linke Navigation
- `.DocGrid.NoToc`: Ohne rechtsseitiges Inhaltsverzeichnis wird die rechte Spalte freigegeben, sodass der Haupttextbereich die verbleibende Breite nutzen kann (kombinierbar mit `.WideSide` und `.NoSide`)
- `.DocGrid.WideSide` erhöht die maximale Breite der seitlichen Spalte auf `252px` und eignet sich für Timeline-Karten. Bei einer Viewport-Breite von nicht mehr als `1180px` wird das Inhaltsverzeichnis ausgeblendet, bei nicht mehr als `860px` wird die Ansicht auf eine einzige Spalte reduziert.
- `.Col2` verteilt mithilfe von Flex die beiden untergeordneten `.Col`-Spalten gleichmäßig auf die Breite. Bei einer Viewport-Breite von nicht mehr als `900px` werden die beiden Spalten untereinander angeordnet.
