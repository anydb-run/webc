# Teksto skaidymas pagal žodžius ir grafemus

Teksto išdėstymas ir po-simbolių animacija naudoja bendras skaidymo taisykles, išlaikydamos originalo tuštumus, skyrio ženklus ir pozicijas. Neskillamai rašomam tekstu tinka rodymas žodžiais, o derinamiesiems diakritiniams ženkliams ir emodži – grafemais.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Abi funkcijos priima originalą ir neprivalomą kalbos žymuą, grąžina iteruojamą skaidymo rezultatą. Kiekviename skyriuje `segment` yra originalo fragmentas, `index` – pradinė pozicija. `index + segment.length` duoda pabaigos poziciją, kurią galima tiesiog perduoti teksto mazgo `Range`. Skaidant pagal žodžius galima perskaityti `isWordLike` ir nustatyti, ar tai žodis.

Tuščia eilutė sukuria nulinį skyrių skaičių. Kai kalbos žymuo tuščias arba netinkamas, naudojama vykdančiosios aplinkos nutylėjimo kalba. Kai aplinkoje nėra `Intl.Segmenter`, grąžinamas `undefined`, o rezervinę elgseną nustato kvietėjas. Pavyzdžiui, šrifto dydžio pritaikymui perkarpimas atliekamas pagal kodinius taškus, o žodžių animacijoje skaidymas atliekamas pagal tuštumus, išvengiant neskillamai rašomo teksto ardymo.

Kiekvienas skaidymo lygis naudoja tik paskutinės kalbos segmentatorių. Kalbos keitimas nekeičia jau grąžintų rezultatų. Komponentai nesaugo originalo, todėl valymo nereikia.
