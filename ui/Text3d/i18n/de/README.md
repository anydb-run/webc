# Mehrsprachige 3D-Schrift

Der gerenderte Text und die Glyphenkontur werden synchron umrissen. Zuerst wird die Unterlage mit einer Schraffur versehen, dann werden die kürzeren Distanzstücke und der höhere obere Hohlrahmen angehoben, anschließend wird von unten nach oben eine füllende Farbe injiziert. Bei der Zusammenführung blendet die Unterlage aus; die Schraffur erscheint ausschließlich innerhalb der Striche der Unterlage, der Buchstabeninnenraum bleibt durchsichtig. Der Browser übernimmt Schriftart, Ligaturen und Zeilenumbruch; mehrzeiliger Text begrenzt die Anhebungshöhe anhand der tatsächlichen Oberkante der Glyphen.

Es genügt, neben dem [3D-Wortzeichen](../../../Word3d/i18n/zh/README.md) eine nur textbasierte `.Brief` abzulegen. Bei Einzelverwendung stellt der Host das Gerät, die [Wortzeichenparameter](../../../wgpu/draft/letter.js) und die Frame-Loop bereit.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Tragen Sie vor der Initialisierung die drei Farbverlaufsfarben der Schriftfläche und die Seitenwandfarbe in `pose` ein. In jeder Frame-Runde werden die Parameter aktualisiert und `draw(progress, force)` aufgerufen; der Schreibfortschritt nimmt Werte von 0 bis 1 an. Änderungen an Größe, Schriftart und Übersetzung lösen eine erneute Typografie im Host aus.
- Nach der Canvas-Übermittlung übernimmt das Element den ursprünglichen Textknoten; eine zusätzliche Textebene ist nicht nötig. Rufen Sie `hide()` auf, wenn der Host unsichtbar ist oder dynamische Effekte reduziert werden sollen, und bei der Entladung `dispose()`. Leere Texte, Inhalte mit mehreren Knoten sowie Umgebungen, in denen kein Canvas erstellt werden kann, behalten das ursprüngliche Layout bei.
- [Chinesische Striche](../../js/han.js) steuern lediglich die Darstellungsreihenfolge. Jedes Hexadezimalpaar gibt nacheinander die X- und Y-Koordinate an; ein Leerzeichen kennzeichnet das Strichende. Nicht konfigurierte Zeichen werden in Lese-Reihenfolge entlang der Glyphen dargestellt; Ligaturen und Kombinationszeichen bleiben in der Zeilenausrichtung erhalten.
