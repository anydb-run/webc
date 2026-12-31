# Text in Wörter und Grapheme segmentieren

Typografie und zeichenweise Animationen teilen sich die Segmentierungsregeln und behalten Leerzeichen, Satzzeichen und Positionen im Originaltext bei. Zusammenhängende Wörter eignen sich für die Darstellung nach Wörtern, Kombinationsdiakritika und Emojis für die Darstellung nach Graphemen.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Beide Funktionen erhalten den Originaltext und ein optionales Sprachkürzel und liefern ein iterierbares Segmentierungsergebnis. Das Feld `segment` eines Segments ist eine Teilstrecke des Originaltexts, `index` die Startposition. Mit `index + segment.length` erhält man die Endposition, die direkt an die `Range` eines Textknotens übergeben werden kann. Bei der Segmentierung nach Wörtern kann zusätzlich `isWordLike` gelesen werden, um zu prüfen, ob es sich um ein Wort handelt.

Eine leere Zeichenkette erzeugt null Segmente. Ist das Sprachkürzel leer oder ungültig, wird die Standardsprache der Laufzeitumgebung verwendet. Fehlt `Intl.Segmenter` in der Umgebung, wird `undefined` zurückgegeben; das Fallback-Verhalten liegt beim Aufrufer. So bricht beispielsweise die Zeichengrößenanpassung an Codepoints um, die Wort-für-Wort-Animation segmentiert nach Leerraum, damit zusammenhängende Wörter nicht zerbrochen werden.

Für jede Granularität wird nur der Segmentierer der zuletzt verwendeten Sprache wiederverwendet. Ein Sprachwechsel ändert bereits gelieferte Ergebnisse nicht. Die Komponente speichert den Originaltext nicht, ein Aufräumen ist daher nicht erforderlich.
