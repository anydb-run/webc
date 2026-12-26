# Li gorî peyvan û grafeman nivîsê dabeş bike

Sazkirin û anîmasyona her tîpê hevpar in di qaîdeyên dabeşkirinê de, valahî, nîşaneyên xwendinê û cihên di nivîsa orîjînal de biparêzin. Nivîsa bi hev ve nivîsandî ji bo nîşandana li gorî peyvan guncaw e, nîşaneyên dengî yên yekbûyî û emojî jî ji bo nîşandana li gorî grafeman guncaw in.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Her du fonksiyon nivîsa orîjînal û nîşaneya zimanê ya vebijarkî werdigirin û encamên dabeşkirî yên vegerbar vedigerînin. `segment` ya her beşê beşeke nivîsa orîjînal e, `index` jî cihê destpêkê ye. Bi `index + segment.length` cihê dawiyê tê bidestxistin, ku dikare rasterast ji `Range` ya girêka nivîsê re were şandin. Dema dabeşkirin li gorî peyvan tê kirin, `isWordLike` jî dikare were xwendin da ku were zanîn ka peyv e an na.

Rêzika vala sifir beş çêdike. Dema nîşaneya zimanê vala an nederbasdar be, zimanê xwerû yê jîngeha xebitandinê tê bikaranîn. Dema `Intl.Segmenter` di jîngehê de tune be, `undefined` tê vegerandin, û kiryar biryarê li ser tevgera paşvekêşanê dide. Bo nimûne, lihevhatina mezinahiya tîpan li gorî xalên kodê rêzê dişkîne, anîmasyona peyv bi peyv jî li gorî valahiyan dabeş dike, da ku nivîsa bi hev ve nivîsandî neyê veqetandin.

Her astek tenê dabeşkera zimanê herî dawî ji nû ve bikar tîne. Guhertina ziman encamên ku berê hatine vegerandin naguherîne. Pêkhate nivîsa orîjînal naparêze, ji ber vê yekê hewceyî paqijkirinê nîne.
