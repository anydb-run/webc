# Cúlra cainbhéise sileamhach, solas réidh, gan sros

Cuirtear cúlra sileamhach, solas réidh, liath-bán aonfhoirmeach ar fáil don láithreán iomlán, chomh maith le hathshocrú bunleaganaithe; is féidir é a athúsáid trí `.Bg` i gcoimeádáin chainbhéise neamhspleácha.

## Príomhphointí nascachta

Ag bunsuíomh an aip, iompórtáil `import './ui/Bg/_.js'` uair amháin chun cúlra agus rialacha cló an leathanaigh iomláin a chur i bhfeidhm. Úsáid an rang `Bg` do chomhthéacsanna áitiúla. Níl aon chúlghairm nascachta ná láimhseála dí-nascachta ann.

## Samplaí úsáide

```js
const canvas = $div('Bg')
```

## Míniú ar na stíleanna

- I `@layer base`, shocraítear go comhionann cló athraitheach gan-séar `t`, scrolláil shreabhach, agus micreaschleacht chló do `html, :host` ar scáil ghinearálta, gan tosca áitiúla na gcomhphártaí a sárú.
- Socraítear go huathoibríoch cúlra eangach seasta `svg/bg.svg` agus dath uiscimhe príomha `var(--c-ink, #111)` do `html, body`.
- Shocraítear go comhionann cló cothromphictiúrtha `c` do `code, kbd, samp, pre` agus leithinis uirlisí `.Mono` (lena n-áirítear `.Mono > input` / `.Mono > textarea`), agus cuirtear `font-family: inherit` i bhfeidhm ar smaeiní foirme.
- Is féidir an rang stíle `.Bg` a úsáid go díreach chun cúlra a líonadh i mbloc áitiúil
