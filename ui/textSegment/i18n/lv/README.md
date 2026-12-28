# Teksta sadalīšana pa vārdiem un grafēmām

Tipogrāfijā un rakstu-zimi animācijā izmanto kopīgus sadalīšanas noteikumus, saglabājot oriģinālā teksta tukšumus, interpunkcijas un pozīcijas. Sakopto rakstu tekstu labāk attēlot pa vārdiem, kombinētās transkripcijas zīmes un emotikonas — pa grafēmām.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Abas funkcijas saņem oriģinālo tekstu un izvēles iespējamu valodas etiķeti un atgriež iterējamu sadalīšanas segmentu kolekciju. Katra segmenta lauks `segment` ir oriģinālā teksta fragments, `index` ir sākuma pozīcija. Ar `index + segment.length` iegūstam beigu pozīciju, kuru var tieši nodot teksta mezgla `Range`. Sadalot pa vārdiem, ir pieejams `isWordLike`, lai noteiktu, vai fragments atbilst vārdam.

Tukša virkne dod nulle segmentu. Ja valodas etiķete ir tukša vai nederīga, tiek izmantota izpildes vides noklusētā valoda. Ja videi trūkst `Intl.Segmenter`, atgriež `undefined`, un rezerves uzvedumu nosaka izsaukējs. Piemēram, fonta liela pielāgošanā rindu pārtraukumi notiek pa kodzīmēm, pa-vārdiem animācijā sadalīšana notiek pa tukšumiem, lai nesajauktu sakopto rakstu zīmes.

Katrai sadalīšanas smalkumai tiek atkārtoti izmantots tikai pēdēji lietotās valodas vārdosdalītājs. Valodas maiņa nemaina jau atgūtos rezultātus. Komponents nesaglabā oriģinālo tekstu, tāpēc iztīrīšana nav nepieciešama.
