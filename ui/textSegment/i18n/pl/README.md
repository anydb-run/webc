# Dzielenie tekstu na słowa i grafemy

Skład typograficzny i animacja znak po znaku korzystają z wspólnych zasad segmentacji, zachowując białe znaki, interpunkcję i pozycje w tekście źródłowym. Tekst pism ciągłego nadaje się do wyświetlania na poziomie słów, a diakrytyki łączące oraz emoji — na poziomie grafemów.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Obie funkcje przyjmują tekst źródłowy oraz opcjonalny tag językowy, zwracając iterowalną kolekcję segmentów. Pole `segment` każdego segmentu to fragment tekstu źródłowego, a `index` to pozycja początkowa. Wyrażenie `index + segment.length` daje pozycję końcową, którą można bezpośrednio przekazać `Range` węzła tekstowego. Przy segmentacji na słowa można dodatkowo odczytać `isWordLike`, aby ustalić, czy segment jest słowem.

Pusty łańcuch znaków generuje zero segmentów. Gdy tag językowy jest pusty lub nieprawidłowy, używany jest domyślny język środowiska uruchomieniowego. Gdy środowisko nie dysponuje `Intl.Segmenter`, zwracane jest `undefined`, a strona wywołująca określa zachowanie zapasowe. Na przykład dopasowanie rozmiaru czcionki łamie wiersze według punktów kodowych, a animacja słowo po słowie segmentuje według spacji, unikając rozrywania tekstu pism ciągłego.

Każdy poziom szczegółowości ponownie wykorzystuje segmenter jedynie najnowszego języka. Zmiana języka nie wpływa na zwrócone wcześniej wyniki. Komponent nie przechowuje tekstu źródłowego, więc nie wymaga czyszczenia.
