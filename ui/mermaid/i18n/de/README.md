# Mermaid-Flussdiagramme in SVG konvertieren

Im Demobereich zwischen Cache-Branches, Fehlerwiederholung und Service-Gruppen umschalten – durch Bearbeiten des Quellcodes wird die Vorschau aktualisiert. Jede Änderung wird pro Beispiel separat gespeichert; ein Klick auf „Beispiel wiederherstellen" setzt nur das aktuelle Beispiel zurück.

Sowohl im Browser als auch auf der Serverseite können Flussdiagramme direkt generiert werden, ohne auf Seitenelemente zuzugreifen. Die Markdown-Komponente `Md` lädt den Renderer erst, wenn sie auf einen `mermaid`-Codeblock stößt.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Zugriffsschicht"]
    direction LR
    A["Gateway<br>9000"] --> B["Dienst"]
  end
  B ==>|Schreiben| C[("Speicher")]`)
```

- `mermaid(src)` gibt synchron einen SVG-String zurück. Wenn der Diagrammtyp nicht unterstützt wird oder keine Knoten vorhanden sind, wird ein leerer String zurückgegeben und `Md` behält den ursprünglichen Codeblock bei.
- `isFlowchart(src)` prüft lediglich auf die Deklaration `flowchart` oder `graph`. Bei eigenständiger Einbindung werden Layout- und Zeichen-Code nicht geladen.
- Falls die Koordinaten der Knoten gelesen werden sollen, können nacheinander `parseFlow(src)`, `layoutGraph(parsed)` und `renderSvg(layout)` aufgerufen werden. Bei einem Parsingfehler gibt `parseFlow` `null` zurück.

## Layout

- Unterstützt werden `TD`, `TB`, `BT`, `LR` und `RL`. Verschachtelte Gruppen können mithilfe von `direction` eine eigene Richtung festlegen.
- Gruppentitel befinden sich oberhalb des Rahmens, wobei die kurze Linie links am Rahmen ausgerichtet ist. Verbindungen über mehrere Ebenen verlaufen außen um die mittlere Ebene herum. Auf schmalen Bildschirmen kann innerhalb des `Md`-Diagramms horizontal gescrollt werden.
- Leerzeichen an beiden Enden einer Verbindung dürfen weggelassen werden, z. B. `A-->B`. Mit `A & B --> C` werden Zweige zusammengeführt; mit `A -.->|Wiederholung| A` wird eine Selbstschleife gezeichnet.
- Knoten lassen sich mit `<br>`, `\n` oder Zeilenumbrüchen innerhalb von Anführungszeichen in Zeilen aufteilen. Die erste Zeile zeigt den Namen, die weiteren Zeilen die Beschreibung in kleinerer Schriftgröße.
- Unterstützt werden Rechtecke, abgerundete Rechtecke, Kapseln, Zylinder, Rauten, Kreise und Subprozessknoten sowie durchgezogene, gestrichelte, dicke und doppelseitige Pfeile.

Knoten können auch in der Form `A@{ shape: cyl, label: "数据库" }` geschrieben werden. Nicht unterstützte Formen werden als Rechteck mit Label dargestellt. Verbindungen können nummeriert werden; Animationen und benutzerdefinierte Kurven werden derzeit nicht unterstützt.

## Erweiterungen und Validierung

- Bei Hinzufügen neuer Knotensyntax Start- und Endzeichen sowie Formnamen in der Formtabelle von `node.js` eintragen. Längere Startzeichen vor kürzere setzen, z. B. zuerst `[[` und dann `[` erkennen.
- `scan.js` bestimmt die Grenzen von Anweisungen, Attributen und Labels. Kommas, Semikolons und Zeilenumbrüche innerhalb von Anführungszeichen bleiben erhalten; Klammern in Attributwerten dürfen verschachtelt werden. Die Stilprüfung übernimmt weiterhin `style.js` separat.
- `rank.js` durchläuft die Knoten mit einem expliziten Stack und entfernt nur bei der Ebenenberechnung Rückkanten sowie doppelte Kanten. `route.js` weist die Ports anhand der ursprünglichen Verbindungen zu; Kurven werden nur abgetastet, wenn die Verbindungen im Diagramm Labels besitzen.
- Nach Änderungen an Syntax oder Layout `bun test test/mermaid.test.js test/dist.test.js` ausführen, um Diagrammstruktur, Koordinaten und das bei Bedarf geladene Volumen zu überprüfen. Verzweigungen, Selbstschleifen und Gruppen über die Demoseite nachprüfen.

## Farbschema

Die äußerste Gruppe und die Beschriftungen der Verbindungen sind transparent, verschachtelte Gruppen werden hellgrau dargestellt, und die Knoten haben einen weißen Hintergrund. Verbindungen werden an den Rändern der Beschriftungen unterbrochen, damit sie nicht durch Text verlaufen. Standardmäßig werden keine Schatten verwendet.

- `--mmd-border` steuert einheitlich die Rahmen von Gruppen und Knoten.
- `--mmd-accent` steuert die kurze Linie im Titel, die dicke Linie und deren Beschriftung und übernimmt standardmäßig die Hauptfarbe der Website `--c-main`. `--mmd-line` steuert die normalen Verbindungen.
- `--mmd-fg` und `--mmd-sub` steuern jeweils den Haupttext bzw. den erläuternden Text. Beschriftungen von Verbindungen werden halbfett dargestellt; Rahmen und Text haben dieselbe Farbe, und die Linienstärke richtet sich nach der Strichstärke des Textes. Beschriftungen dicker Linien verwenden die Hauptfarbe, während normale Beschriftungen die Farbe des erläuternden Textes nutzen.
- `--mmd-group` steuert die Hintergrundfarbe verschachtelter Gruppen, `--mmd-card` die Hintergrundfarbe der Knoten. `--mmd-node` kann die Hintergrundfarbe von Knoten überschreiben.
- Im Diagramm hat die mithilfe von `style` oder `classDef` festgelegte Farbgebung von Knoten Vorrang vor dem Standardstil.
