# Pagsasakatan ng teksto ayon sa salita at grapheme

Magkakagamit ng patakaran ng pagsasakatan ang layout at animasyon per character, at pinapanatili ang espasyo, punctuation, at posisyon sa orihinal na teksto. Ang magkakaugnay na teksto ay angkop na ipakita sa antas ng salita; ang nagsasabay na phonetic at emoji naman ay angkop sa antas ng grapheme.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Ang dalawang function ay tumatanggap ng orihinal na teksto at opsyonal na language tag, at nagbabalik ng iterable na resulta ng pagsasakatan. Ang `segment` ng bawat segment ay piraso ng orihinal na teksto, at ang `index` ay posisyon ng simula. Sa pamamagitan ng `index + segment.length` maaaring makuha ang posisyon ng wakas, na maaaring ipasa direktang sa `Range` ng text node. Sa pagsasakatan ayon sa salita, maaari ring basahin ang `isWordLike` upang matukoy kung salita ang naaapi.

Ang walang nilalang string ay nagdudulot ng zero na segment. Kapag walang nila o hindi wasto ang language tag, ginagamit ang default language ng runtime environment. Kapag walang `Intl.Segmenter` sa environment, bumabalik ng `undefined`, at ang caller ang humuhusga ng fallback behavior. Halimbawa, ang font size adaptation ay humihati ng linya ayon sa code point, at ang animasyon per word ay humihati ayon sa espasyo, upang maiwasan ang paghahati ng magkakaugnay na teksto.

Ang bawat granularity ay gumagamit muli lamang ng segmenter ng huling language. Ang paglipat ng language ay hindi nagbabago ng mga result na nakauwi na. Hindi nilalagyan ng component ang orihinal na teksto, kaya walang kailangang linisin.
