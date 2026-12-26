# Segmentació de text per paraules i grafemes

La maquetació i l'animació lletra per lletra comparteixen les regles de segmentació i conserven els espais en blanc, la puntuació i les posicions del text original. El text de paraules unides s'adapta millor a la visualització per paraules, mentre que els diacrítics combinats i les emoticones s'adapten millor a la visualització per grafemes.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Les dues funcions reben el text original i una etiqueta de llengua opcional, i retornen un resultat de segments iterable. En cada segment, el valor de `segment` és un fragment del text original i `index` és la posició d'inici. Utilitzeu `index + segment.length` per obtenir la posició final, que es pot passar directament a la `Range` d'un node de text. En segmentar per paraules, també podeu llegir `isWordLike` per determinar si es tracta d'una paraula.

Una cadena buida produeix zero segments. Quan l'etiqueta de llengua està buida o no és vàlida, s'utilitza el llenguatge predeterminat de l'entorn d'execució. Quan l'entorn no disposa d'`Intl.Segmenter`, es retorna `undefined` i és el crident qui decideix el comportament de reserva. Per exemple, l'adaptació de la mida de lletra trenca línies per punts de codi, l'animació paraula a paraula segmenta per espais en blanc, i així s'evita desfer paraules unides.

Cada nivell de granularitat només reutilitza el segmentador de la llengua més recent. Canviar de llengua no altera els resultats ja retornats. El component no conserva el text original, de manera que no cal cap neteja.
