# Rozdělení textu na slova a grafém

Typografický layout a animace po znaku sdílí pravidla dělení textu a v původním textu zachovávají mezery, interpunkci i pozice. Spojený text je vhodné zobrazovat podle slov, kombinované diakritické znaky a emoji podle grafém.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Obě funkce přijímají původní text a volitelný jazykový štítek a vrací iterovatelný výsledek dělení. U každého segmentu je `segment` úsekem původního textu a `index` jeho startovní pozice. Koncovou pozici získáte výrazem `index + segment.length`, kterou můžete přímo předat `Range` textového uzlu. Při dělení podle slov můžete navíc číst `isWordLike` a zjistit, zda jde o slovo.

Prázdný řetězec vytvoří nula segmentů. Je-li jazykový štítek prázdný nebo neplatný, použije se výchozí jazyk provozního prostředí. Pokud prostředí nemá `Intl.Segmenter`, vrátí se `undefined` a volající strana sama určuje náhradní chování. Například přizpůsobení velikosti písma lomí řádky podle kódových bodů, animace po slovech dělí podle mezer a zabraňuje tak roztrhávání spojeného textu.

Pro každou úroveň jemnosti se využívá pouze segmenter nejnovějšího jazyka. Přepnutí jazyka nezmění již vrácené výsledky. Komponenta neuchovává původní text, úklid tedy není potřeba.
