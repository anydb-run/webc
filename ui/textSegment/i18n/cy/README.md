# Rhannu testun yn ôl geiriau a graphemau

Mae lluniadu ac animeiddiad llythyren-wr-lythyren yn rhannu'r un rheolau rhannu, gan gadw gwagle, nodiadau a safleoedd yn y testun gwreiddiol. Mae testun wedi'i gyfuno'n addas i'w

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Mae'r ddau ffwythiant yn derbyn y testun gwreiddiol a thag iaith detholol, ac maent yn dychwelyd canlyniad segmentiad sy'n iteradwy. Mae `segment` pob segment yn ffragnet o'r testun gwreiddiol, ac mae `index` yn y safle cychwyn. Defnyddiwch `index + segment.length` i gael y safle terfynol, a gellir ei basio'n union i `Range` nodyn testun. Wrth wanhau yn ôl gair, gellir darllen `isWordLike` hefyd i benderfynu a yw'n air neu na.

Mae string wag yn cynhyrchu sero segment. Pan fo'r tag iaith yn wag neu'n annilys, defnyddir iaith ddynol amgylchedd y gweithredu. Pan nad oes `Intl.Segmenter` yn yr amgylchedd, mae'n dychwelyd `undefined`, ac mae'r galwyr yn penderfynu ymddwyniad wrthwais. Er enghraifft, mae addasu maint ffont yn torri llinellau yn ôl pwyntiau cod, mae animeiddio air wr air yn gwanhau yn ôl gwlân, gan atal torri testun cysylltiedig.

Mae pob cronni yn ailddefnyddio segmentydd yr iaith ddiwethaf yn unig. Nid yw newid iaith yn newid canlyniadau a ddychwelwyd yn barod. Nid yw'r cydran yn cadw'r testun gwreiddiol, felly nid oes angen glanhau.
