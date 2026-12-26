# Rozdelenie textu na slová a grafémy

Typografické usporiadanie a animácia znak po znaku zdieľajú pravidlá segmentácie a zachovávajú medzery, interpunkciu a polohy v pôvodnom texte. Spojené slová sú vhodné na zobrazenie podľa slov; kombinované diakritické znaky a emotikóny sú vhodné na zobrazenie podľa grafém.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Obe funkcie prijímajú pôvodný text a voliteľný jazykový tag a vrátia iterovateľný výsledok segmentácie. U každého segmentu je `segment` úryvok pôvodného textu a `index` počiatočná pozícia. Koncovú pozíciu získate výrazom `index + segment.length`, ktorý možno priamo odovzdať `Range` textového uzla. Pri rozdelení podľa slov môžete okrem toho čítať `isWordLike` a zistiť, či ide o slovo.

Prázdny reťazec vygeneruje nula segmentov. Ak je jazykový tag prázdny alebo neplatný, použije sa predvolený jazyk prostredia. Ak prostredie neobsahuje `Intl.Segmenter`, vráti sa hodnota `undefined` a volajúca strana si určí spádové správanie. Napríklad prispôsobovanie veľkosti písma láme riadky podľa kóдовых bodov, animácia slovo po slove rozdeľuje podľa bielych priestorov, aby sa predišlo rozštiepeniu spojených slov.

Každá granularita opäť použije len segmentátor najnovšieho jazyka. Prepnutie jazyka neovplyvní už vrátené výsledky. Komponent neukladá pôvodný text, takže nie je potrebné nič upratovať.
