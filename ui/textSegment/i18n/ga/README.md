# Deighil téacs de réir focal agus grafaim

Roinnonn cruthú téacs agus beochan carachtar ar charachtar riail roinnte céanna, ag coimeád spásán, poncú agus suíomh ón bhun-athróg. Oiriúnóidh gnáthchomharthaí do thaispeáint de réir focal, agus oiriúnóidh díacróin chomhcheangailte agus eimicí do thaispeáint de réir grafaim.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Glacann an dá fheidhm an bun-téacs agus taga teanga roghnach, agus filleann siad toradh roinnte in-eitrithe. Is frinn den bhun-téacs é `segment` i ngach codán, agus is é `index` an suíomh tosaigh. Faightear an suíomh deiridh le `index + segment.length`, atá in-ith ar `Range` nód téacs go díreach. Nuair a roinntear de réir focal, is féidir `isWordLike` a léamh chun a bhreithnú an bhfuil sé ina fhocal.

Gineann téacs folamh nialas codáin. Nuair a bhíonn an taga teanga folamh nó neamhbhailí, úsáidtear teanga bhreisíneach an timpeallaidh rith. Nuair a bhíonn `Intl.Segmenter` ar easnamh sa timpeallacht, filleann sé `undefined`, agus cinneann an glaothach an iompar cúlaíoch. Mar shampla, roinnonn oiriúnú méid uimhreacha línte de réir códphointí, agus roinnonn beochan focal ar fhocal de réir spásán, ag seachaint gnáthchomharthaí a bhriseadh.

Athúsáideann gach gránuiltíocht roinnteoir teanga an teanga is déanaí amháin. Ní athraíonn athrú teanga na toraidheanna atá fillte cheana. Ní stórálfóidh an comhpháirt an bun-téacs, agus ní gá glantachán.
