# Skerja texta í orð og grafem

Setning og stafur-á-staf hreyfing deila skiptistuforskrifum og varðveita hvítaskurð, setningartök og staðsetning í frumtextanum. Samfelldur texti hentar vel til sýnis á orðagrunni, en samsett hljóðmerki og ímyndasymbl henta vel til sýnis á grafemagrunni.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Bæði fallin taka frumtexta og valkvæða tungumálavísu og skila ítarlegri skiptingu. `segment` í hverjum liði er hluti af frumtextanum, `index` er upphafsstaðsetning. Með `index + segment.length` fæst lokastaðsetning, sem hægt er að senda beint í `Range` textanóðu. Við orðaskiptingu er einnig mögulegt að lesa `isWordLike` til að meta hvort um orð sé ræðis.

Tómr strengur skilar núlli liðum. Þegar tungumálavísan er tóm eða ógild notast við sjálfgefið tungumál í hlaupsumhverfi. Ef `Intl.Segmenter` vantar í umhverfið er `undefined` skilað og boðandi ákvarðar sjálfgefna áttakuna. Til dæmis leturstærðarhópasskráing brýtur línur eftir kóðapunktum, orðhreyfing skilar eftir hvítaskurðum, til að forðast að skera í sundur samfelldan texta.

Hver skiptistugerð endurnýtar aðeins skiptistufallið fyrir nýlegasta tungumálið. Tungumálsbreyting breytir ekki skildum niðurstöðum. Einingin geymir ekki frumtexta, engin hreinsun nauðsynleg.
