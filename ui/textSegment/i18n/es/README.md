# Segmentar texto por palabras y grafemas

La composición tipográfica y la animación carácter por carácter comparten las reglas de segmentación, conservando los espacios en blanco, la puntuación y la posición del texto original. Las escrituras con letras ligadas se muestran mejor por palabras, y los signos diacríticos combinados y los emojis, por grafemas.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Ambas funciones reciben el texto original y una etiqueta de idioma opcional, y devuelven un resultado de segmentación iterable. En cada segmento, `segment` es el fragmento del texto original e `index` es la posición inicial. Con `index + segment.length` se obtiene la posición final, que puede pasarse directamente al `Range` de un nodo de texto. Al segmentar por palabras, también puede leerse `isWordLike` para determinar si es una palabra.

Una cadena vacía produce cero segmentos. Si la etiqueta de idioma está vacía o no es válida, se usa el idioma predeterminado del entorno de ejecución. Si el entorno carece de `Intl.Segmenter`, se devuelve `undefined` y es el llamador quien decide el comportamiento de reserva. Por ejemplo, el ajuste del tamaño de fuente corta las líneas por puntos de código y la animación palabra por palabra divide por espacios en blanco, para evitar separar escrituras con letras ligadas.

Cada granularidad solo reutiliza el segmentador del último idioma. Cambiar de idioma no altera los resultados ya devueltos. El componente no almacena el texto original, por lo que no requiere limpieza.
