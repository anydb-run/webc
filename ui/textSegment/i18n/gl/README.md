# Dividir texto en palabras e grafemas

A composición tipográfica e a animación letra a letra comparten as regras de segmentación, conservando os espazos, a puntuación e as posicións do texto orixinal. Os textos de escritura continua convéñense para a visualización en palabras, mentres que os diacríticos combinados e os emojis convéñense para a visualización en grafemas.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

As dúas funcións reciben o texto orixinal e unha etiqueta de idioma opcional, e devolven un resultado segmentado iterable. En cada segmento, `segment` é un fragmento do orixinal e `index` é a posición de inicio. Co `index + segment.length` obtense a posición de fin, que se pode pasar directamente ao `Range` do nodo de texto. Ao dividir en palabras, tamén se pode ler `isWordLike` para determinar se é unha palabra.

Unha cadea baleira xera cero segmentos. Cando a etiqueta de idioma está baleira ou é inválida, úsase o idioma predeterminado do entorno de execución. Se o entorno carece de `Intl.Segmenter`, devólvese `undefined` e é o chamador o que determina a conducta alternativa. Por exemplo, a adaptación do tamaño da letra divide a liña por puntos de código, e a animación palabra a palabra divide por espazos, para evitar partir palabras de escritura continua.

Cada granularidade só reutiliza o segmentador da última lingua. Cambiar de lingua non altera os resultados xá devolvidos. O compoñente non garda o texto orixinal, polo que non precisa limpeza.
