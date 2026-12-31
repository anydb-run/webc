# Skaityti Markdown iššokančiajame lange

Paleiskite `webc add BoxMd`, kad rodytumėte naudotojo sutartį, pagalbos dokumentus ir informacinius puslapius. Kviesdami perduokite Markdown failo adresą.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` naudoja [Box](https://webc.site/zh/ui/Box) ir [Md](https://webc.site/zh/ui/Md). Pagal numatytuosius nustatymus komponentas prisitvirtina prie puslapio šakninio elemento, o jį uždarius atkuriamas ankstesnis fokusas; `await BoxMd(url)` grąžina `false`. Iššokantis langas skirtas tik skaitymui – jį uždarius sutikimo įrašai nesiunčiami.

- Komponentas dokumento adresą užklausia naudodamas `GET` metodą; sėkmingai atsakant serveris tiesiogiai grąžina Markdown tekstą. Komponentas perskaito kūną per `Response.text()`, o kilus tinklo klaidai arba gavus ne 2xx atsakymą rodomas mygtukas pakartoti bandymą.
- Adreso žymuo `$LANG` pakeičiamas dabartine kalba, pavyzdžiui, `/legal/zh/terms.md`. Pakeitus kalbą iššokančiame lange, turinys įkeliamas iš naujo, o ankstesnė užklausa nutraukiama.
- Pirmasis dokumento pirmojo lygio antraštis rodomas virš pagrindinio teksto. Santykinės nuorodos ir vaizdai grindžiami dokumento katalogu.
- Iššokantis langas užima ne daugiau kaip 76 % ekrano aukščio, o pagrindinio teksto slenkamasis plotas – ne daugiau kaip 68 %. Trumpas dokumentas pritaikomas pagal turinį, ilgas – slenkamas per [Scroll](https://webc.site/zh/ui/Scroll) virtualiąją slenkamąją juostą; palaikomas vilkimas, pelės ratukas ir lietimo judesiai.
- Atidarant iššokantį langą iškart rodomas [Load](https://webc.site/zh/ui/Load), tuo pat metu užklausomas dokumentas ir prireikus įkeliami atvaizdavimo bei slenkamojo komponentai. Įkėlimui nepavykus galima pakartoti bandymą. Paspaudus `Esc` uždaromas tik viršutinis iššokantis langas. Jei reikia jį uždaryti rankiniu būdu, naudokite pavadintą eksportą `mdDialog(url, dom?)`, kuris grąžina `[result, close]`. Iškvieskite `close()`, kad uždarytumėte langą, o `await result` palaukite, kol langas bus uždarytas.
