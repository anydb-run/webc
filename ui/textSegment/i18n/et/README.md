# Teksti jagamine sõnade ja graafemite järgi

Typograafia ja tähekaudne animeerimine kasutavad samu jagamist reegleid ning säilitavad originaaltekstis tühikud, kirjavari ja asukoha. Ligiituri teksti puhul on sobiv kuvamine sõne kaupa, kombineeritud diakriitikute ja emojide puhul – graafemi kaupa.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Mõlemad funktsioonid võtavad vastu originaalteksti ja valikulise keelesildi ning tagavad iteratava jagamistulemuse. Iga tüki `segment` on originaaltekstist fragment, `index` on algasukoht. Lõppasukoha saamiseks kasuta `index + segment.length`, mille saab edastada otseselt tekstisõlme `Range`-ile. Sõnade kaupa jagamisel on võimalik lugeda ka `isWordLike`, et tuvastada, kas on tegu sõnaga.

Tühi tekst annab null jagu. Kui keelesilt on tühi või kehtetu, kasutatakse rakenduskonna vaikekeelt. Kui keskkonnas puudub `Intl.Segmenter`, tagastatakse `undefined` ja helistaja otsustab varukäitumise. Näiteks kirjasuuruse adaptatsioon katkestab ridad koodipunktide kaupa, sõne kaupa animeerimine jagab tühikute kaupa, et mitte lõikada ligiituri teksti.

Iga taseme puhul taaskasutatakse ainult viimase keele jagajat. Keele vahetamine ei muuda juba tagastatud tulemusi. Komponent ei salvesta originaalteksti, puhastamist pole vaja.
