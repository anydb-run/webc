# Auswahl des Beschnittbereichs auf dem Originalbild

Klicken Sie auf die Vorschaubilder oben, um das Originalbild mit fünf verschiedenen Seitenverhältnissen vorab zuzuschneiden. Beim Wechseln des Beispiels kehrt der Auswahlrahmen in die Bildmitte zurück. Über das Upload-Symbol unten können lokale Bilder ausgewählt werden.

Das Originalbild füllt die Breite des Beschnittbereichs proportional aus. Übersteigt die Bildhöhe 40 % der Sichtbereichshöhe, kann gescrollt werden; auf Mobilgeräten lässt sich der Bereich durch Wischen nach oben oder unten außerhalb des Auswahlrahmens anpassen. Die Schaltflächen für Vorschau und Upload befinden sich stets unterhalb des Beschnittbereichs.

Ziehen Sie den Auswahlrahmen, um seine Position anzupassen, oder ziehen Sie eine beliebige Ecke bzw. verwenden Sie zwei Finger, um die Größe zu ändern. Durch Klicken außerhalb des Rahmens wird der Auswahlrahmen an die entsprechende Stelle verschoben. Unten wird in Echtzeit eine runde Avatar-Vorschau angezeigt; beim Export bleiben die vier Ecken des Quadrats erhalten.

## Minimale Beschnittgröße

Der vierte Parameter von `ImgCrop(dom, url, onReady?, min_size?)` legt die minimale Kantenlänge des Beschnittrahmens auf dem Originalbild in Pixeln fest und muss eine positive ganze Zahl sein. Standardmäßig wird von einem 128-Pixel-Avatar auf einem 2-fach-Bildschirm ausgegangen, wodurch die minimale Kantenlänge 256 Pixel beträgt. Dasselbe Maß gilt für alle Geräte; der übergebene Wert wird direkt angewendet.

Beispielsweise erfordert `ImgCrop(dom, url, undefined, 320)`, dass der Auswahlrahmen mindestens 320 × 320 Pixel groß ist. Ist eine Seite des Originalbilds kürzer als 320 Pixel, fordert die Benutzeroberfläche dazu auf, ein anderes Bild auszuwählen. Damit das exportierte 512 × 512-Pixel-Bild das Original nicht vergrößert, muss `512` übergeben werden.

## Bild speichern

Die Speichern-Schaltfläche befindet sich im übergeordneten Formular. Wenn der Benutzer auf Speichern klickt, ruft der Aufrufer das Beschnittergebnis anschließend über `file()` ab.

Nach dem Fokussieren des Originalbilds kann der Auswahlrahmen mit den Pfeiltasten verschoben werden; mit gedrückter Umschalttaste lässt er sich pixelgenau justieren. Mit der Plus-Taste wird der Auswahlrahmen vergrößert, mit der Minus-Taste verkleinert.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` kann die aktuelle Avatar-Adresse oder eine temporäre Adresse einer lokalen Datei sein. Bei Bildern von einer anderen Domain muss der Bilddienst der aktuellen Seite den Zugriff über CORS gestatten. Über das Upload-Symbol rechts neben der Vorschau können erneut JPG-, PNG- oder WebP-Bilder ausgewählt werden.
- `onReady(ready)` ist optional. Beim Starten des Ladevorgangs oder beim Bildwechsel wird `false` übergeben. Während der Bilddekodierung wird [Load](https://webc.site/zh/ui/Load) angezeigt. Erst wenn die Abmessungen den Anforderungen entsprechen und die Vorschau gezeichnet wurde, wird `true` übergeben.
- `stage` zeigt das Originalbild und den Auswahlrahmen an und empfängt den Tastaturfokus. `canvas` zeigt die Beschnittvorschau an.
- `file()` gibt asynchron eine 512 × 512-Pixel-PNG-Datei zurück. Solange das Bild noch nicht bereit ist, wird `null` zurückgegeben. Die Komponente ist ausschließlich für den Beschnitt zuständig; das Hochladen übernimmt der Aufrufer.
- `unmount()` entfernt die Komponente und gibt die durch den internen Bildwechsel erzeugten temporären Adressen frei. Die übergebene temporäre Adresse muss vom Aufrufer nach dem Entfernen freigegeben werden.
