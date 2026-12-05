# webc

Fallvirkt bauga-kerfi án ramma og verkfærkjör sem nær yfir bæði Web og Lynx.

Hver baugur geymir fjölkaforrit, stíla, fleirtungamálasetur og skoðunarinnangang í eigin skrá; byggingarskeið styður úttak frumstefnu ESM-afurða án npm-höfunda sem hægt er að sækja og breyta beint eða innflytja með vevslengil `import`.

Brotið á [oxc-parser](https://www.npmjs.com/package/oxc-parser) endurritar `$i18n` kall í skiptistíma í sókn í tungumálsafurð eftir stöðunúmeri; við skipti tungumál er skjátexti endurfræsir á stað án endurhleðslu vefsíðu.

Í þróun er fleirtungamálasetur hlaðið eftir bauga að efnu með heitri endurnýjun; óháðir útgefnir pakkasækja samsvarandi tungumál eftir bauga að efnu; heildarvöfvarbygging sameinar eftir tungumáli í innihaldshöfundaskrár, valfrjálst hleðsla í hlutgögnabirgir eða ritar í staðbenda skrá.

## Setja upp

Setja upp komulínuverkfærið almennt (þarf fyrst að setja upp [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Notkun

Stofna bauga, ræsa sýnisvæðingarforskoðun, tveggja-skrefa bygging óháðra baugapakka og niðurhal í skautaprógram:

```sh
# Stofna nýjan baug-skaffhold
webc new Alert

# Ræsa sýnisvæðingarforskoðun allra bauga
webc dev

# Ræsa aðskilnaðarendurgreiningu einings (valfrjálst Lynx endurgreiningstraumur)
webc dev Copy --lynx

# Skref 1: Bygga læsilega, án npm-höfunda niðurhalanlega bauga í dist/dl
webc dl

# Skref 2: Bygga tvíteigja paka með vevslengilvísun og npm útgáfu frá dist/dl í dist/pub
webc pub

# Sækja bauga og þeirra höfunda án npm frá CDN eða staðbendu skrá í src/ui (án breytinga á package.json)
webc add Copy Toast -o src/ui

# Bygga heildarvöfvarframleiðsluefni og innihaldshöfundatungumálsafurðir
webc build --target all
```

Hægt er einnig að innflytja byggingarafurðir úr skrefi tveimur beint með vevslengil í vafra eða forritskóða á frumlagi:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pakkastofnun

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Komulínuverkfæri með skaffhold, endurgreiningu, þýðingu, tveggja-skrefa byggingu, án-npm niðurhali og heildarvöfvarpökkun
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): Abstrakt rafbúnaðartré-kompíleri fyrir `$i18n`, innflutningshöfundaskannefla og `.nt` tungumálsafurðakompílísjálfrannsakari
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Fleirtungamálsstaðastjórnun, heildstæð yfir atburðaröð, yfir-mótabróðir og tveggja-endur rúntíma hlaðari
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Samhæfð Web og [Lynx](https://lynxjs.org/) byggingarskipan, [Rsbuild](https://rsbuild.dev/) viðbót og sýnisvæðingar miðlægja
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Upprunalegir vafrahnútar, stílsögn, atburðabinding, klippistofa og gerverskrunarstaf forförl
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Tveggja-endur samræmdir hnútaforförl byggðir á Lynx Element PAPI og forgrunnur-bakgrunnur tvöþræðabringi
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Lágmarkshreint fallvirkt viðbragsverðmálskista og afleidd efnisforförl

## Baugaskrá

Hver baugur er í `ui/<baugarafn>/`, sjálfbær með öllum rúntíma og skjalagögnunum:

- `_.js`: Aðalinnangangur baugs, gefur út festifallið `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) stílar, skrifuð í svigráð rótafléttunnar baugs, engin `@import` milli bauga
- `i18n/<tungumál>/_.nt`: Flatur einnstigs lykil-gögnasetur, styður [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) mætaíblendingu
- `i18n/<tungumál>/README.md`: Skjalagögn baugs, fyrsta lína titillur notaður sem sýnisvæðingarvísunar samantekt
- `demo/`: Sjálfstæð skoðunarinnangang, sjálfvirkt hunsað við byggingu sjálfstæðra niðurhalapakka

## Innhlifnir baugar

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Hýsuskort með merki og fjölína yfirskráningu
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Einnsmellslíkunar hnappur, með stöðustýringu og sjálfvirkri endurstillingu
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Ræðutungumálsval
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Millikerfa sérsniðin fljúgandi skrunarakista
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Staðarskipta flipaplötur
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Efsti létt tilkynning, styður sjálfvirka lokun, raðskipti og Esc lyklaskot til að loka

## Þýðingarstillingar

Þegar `webc tran` er keyrt eða `--tran` skipt í byggingarskipun, þýðir `.nt` setur og skjalagögn í gegnum [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Dæmi um `i18n.nt` í rót:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Skrávildstak fyrir skanna þýðinga
- `from`: Frumtungulýsikon
- `to`: Listi yfir markmiðstungulýsikon; þegar sleppt, þýðir í öll innbylguð markmiðstungumál verkfæris

Sjá [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) skjalagögn fyrir ítarlegar gagnmæliskýringar undirpakka og fullnaðan komulínustýriataldu.
