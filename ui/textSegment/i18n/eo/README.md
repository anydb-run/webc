# Sekci la tekston laŭ vortoj kaj grafemoj

Tipografio kaj grafemaj animoj komune sekvas la samajn sekcium-regulojn, konservante spacojn, interpunkciajn signojn kaj poziciojn en la originalo. Kunmetitaj vortoj taŭgas por vorta prezentado; kombinitaj diakritaj signoj kaj emojoj taŭgas por grafema prezentado.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Ambaŭ funkcioj ricevas la originalon kaj elektan lingvotan etikedon, kaj revenas itereblan sekciumrezulton. La `segment` de ĉiu sekcio estas fragmento de la originalo; la `index` estas la komenca pozicio. Per `index + segment.length` oni akiras la finan pozicion, kiuon oni povas rekte transdoni al la `Range` de tekstnodo. Ĉe vorta sekciumo oni povas ankaŭ legi `isWordLike` por ekzameni, ĉu temas pri vorto.

Manka ŝnuro produktas nulo sekcion. Se la lingvota etikedo estas manka aŭ nevalida, la defaŭta lingvo de la funkciiga medio estas uzata. Se la medio mankas `Intl.Segmenter`, oni revenas `undefined`, kaj la vokanto decidu la falan kondukon. Ekzemple adaptado de la ŝrifgrando dividu linion laŭ kodopojntoj, kaj vorta animo dividu per spacoj, evitante rompi kunmetitajn vortojn.

Ĉiu granuleco nur reuzas la plej recentan vortumilon de unu lingvo. Lingvaŭto ne ŝanĝas jam revenitajn rezultojn. La komponento ne stokas la originalon; ne necesas purigo.
