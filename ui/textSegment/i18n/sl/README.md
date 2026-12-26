# Segmentiranje besedila po besedah in grafemih

Postavitev in znakovna animacija delita pravila segmentacije, pri čemer se ohranijo razmake, ločila in položaji v izvirnem besedilu. Zvezano besedilo je primerno za prikaz po besedah, kombinacijski znaki in emojiji pa za prikaz po grafemih.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Obe funkciji prejmetata izvirno besedilo in izbirno jezikovno oznako ter vrneta iterabilen rezultat segmentacije. Vsak fragment `segment` je del izvirnega besedila, `index` pa začetna pozicija. Končno pozicijo dobite s `index + segment.length`, kar lahko neposredno predate `Range` besedilnega vozlišča. Pri segmentaciji po besedah lahko preberete `isWordLike`, da preverite, ali gre za besedo.

Prazna niska povzroči nič odsekov. Če je jezikovna oznaka prazna ali neveljavna, se uporabi privzeti jezik okolja. Če okolje nima `Intl.Segmenter`, se vrne `undefined`, klicatelj pa določi rezervno vedenje. Na primer prilagajanje velikosti pisav lomi vrstice po kodnih točkah, animacija po besedah pa ločuje po presledkih, da se ne razbije zvezano besedilo.

Vsaka raven granulacije reuporabi le segmentator zadnjega uporabljenega jezika. Preklop jezika ne spremeni že vrnenih rezultatov. Komponenta ne shranjuje izvirnega besedila, zato čiščenje ni potrebno.
