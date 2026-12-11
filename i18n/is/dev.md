# Vinnuflæði einingaþróunar

Fjögurra laga endurnýtingskerfi eininga og lokaður þróunarhringur.

## 1. Lagskipting og endurnotun almenns kóða

- Kerfisfrumstiklalag [pkg/](../../pkg/): Geymir DOM-frumstikla, hvarfsemi, túlkaforrit og byggingartól; engin sjónlæg þema né viðskiptalógik
- Hreint JS-agnslag (`ui/<name>/`, camelCase-nöfn, t.d. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Geymir hreina JS-hátta og agnalogiku sem endurnýtast milli eininga; inniheldur ekki `_.styl` né `demo/`; getur tekið þátt sem fyrstklassaða eining í `webc add`, einra skráa CDN-innflutningi og flokkuninni „Hreint JS-agn" á sýnisvefsíðunni
- Grunnstíllkomponentalag (`style`-flokkar, PascalCase-nafngift): t.d. [Lg](../../ui/Lg/) (hönnunartákn og gleráferð), [Bg](../../ui/Bg/) (samfelldur málmyndarbakgrunnur), [Btn](../../ui/Btn/) (samræmt hnappakerfi), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` inniheldur engar JS-útflutningar, heldur aðeins aukaverkunargjörðir af eigin `_.styl` og grunnstíllkomponentum
- Samspunns- og innihaldseiningalag (`ui`-flokkur, PascalCase-nöfn): Endurnýtir grunnstílseiningar og hreint JS-agnslóð; flytur út hreina fallgildingarflóki og skilar afhleypingartækju eða stjórnsett (við fleiri en eina tækju er `unmount` síðast, fjórar eða fleiri skilar nafngreindri hlut)
- Sýnisvefsíðulag [site/](../../site/): Varðveitir síðustillingar [site.nt](../../site/site.nt), Pug-bókherma og inntaksskrá; algengar samspunaðir, frumstiklar og leturfræði verða alltaf niðurfærðar í `ui/` eða `pkg/`
- Almenna sýnishönnun [ui/_demo/](../../ui/_demo/): `_`-forskeytis möppur notaðar aðeins til að einingar `demo/` endurnýti almenna raðstíla (t.d. `.DemoRow`, `.DemoCol`, `.DemoMsg`); túlka- og útgáfufllæði sýnir frá `_`-forskeytis möppum sjálfkrafa

## 2. Grunnur og mappuplan

- Fyrir nýja einingu, skoðað fyrst [ui/](../../ui/) fyrir núverandi einingar og [Einingagerð](./README.md#内置组件); endurnýt eða þróaðu grunnihliðar sem mögulega er að endurnýta.
- Keytu skipun til að mynda mappubókherma; einingarnöfn á PascalCase-formi:

```sh
bun new Alert
```

- Mappustrúktúrreglur:
  - `ui/<Comp>/_.js`: Aðalinntak einingarinnar
  - `ui/<Comp>/_.styl`: Stíll einingarinnar
  - `ui/<Comp>/demo/`: Sjálfstæður forskoðunarflóki og `demo/i18n/zh/_.nt` sýnisliðir (`dl`/`pub` og `add` sýnir frá sjálfkrafa)
  - `ui/<Comp>/i18n/zh/_.nt`: Kínverskir liðir einingarinnar (aðeins texti sem einingin sjálf notar)
  - `ui/<Comp>/i18n/zh/README.md`: Kínversk lýsiskjallar einingarinnar
  - `ui/<Comp>/svg/`: Eigin SVG-myndatákn einingarinnar (mynduð þegar þörf er á)

## 3. Ritið lógiku einingarinnar (`ui/<Comp>/_.js`)

- Lesið [JS kóðareglur](../../skill/js.md) áður en þróun hefst (hrein fall án `class`, örfall, samþætt `const` skilgreiningar, listubreytur enda á `_li`, ensku skýringar).
- Trefjar, fyrirspurnir og hreinsun eru öll innflutt einsleitt úr [dom](../../ui/dom/) (`../dom/_.js`) sem upphafsstöður:
  - Hýsandi og merki: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Aðgerðir og leit: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Atburðir og afhleyping: `$on`, `$esc`, `$root`, `$un` (sameinar margar afhleypingarföll og tryggir íkvarða hreinsun)
- Ekki leyfilegt að kalla `document.createElement` beint; við hreinsun eða skipting á öflugum listaundirhnútum notist `$rm` eða `$clear`, ekki `.textContent = ''`, til að tryggja sömu hegðun í vafra og höfuðlausum prufuumhverfi.
- Gagnflóki aðskilin frá bakenda; gagnsöfnun og stöðuköll innfluttir sem hlutabreytur. Einingar sem tekja á móti ytri lista eða merkjum verða að styðja `(lang) => ...` hleðslufall eða veita `setList`/`setLabels`/`setTitle` o.fl. staðbundnar uppfærslutækjur, til að tryggja endursamskipti við malskipti án endurlæsingar og varðveislu notendasamspunaðar (sjá nánar í [Fleirmals- og skjölunarsreglur](./i18n.md)).
- Millieiningaháð innflutningur beint með afstæðum slóðum (t.d. `import '../Btn/_.js'` eða `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) og `webc add` túlka ferlingaháð sjálfkrafa.

## 4. Ritið stíla og myndatákn (`ui/<Comp>/_.styl`)

- Fylgjið [Stíl- og semlaus hönnunarreglum](./styl.md), forstörðu endurnótun á `Lg` breytingamerkjum og `Btn`/`Badge` flokksnöfnum; milli-eininga `@import` bannað.

## 5. Ritið sjálfstæðar sýnishættis og skjöl

- Sýnishættisreglur sjá í [Sýni- og afleiðsluleiðbeiningar](./demo.md), liða- og README-reglur sjá í [Fleirmals- og skjölunarsreglur](./i18n.md).

## 6. Prófun og sjónmæling

1. Bætið nýjum einingum við einingarpróf í [ui.components.test.js](../../test/ui.components.test.js); við breytingar á `ui/` möppu eða millieiningaháð, uppfærjið samtímis [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) og [cli.test.js](../../test/cli.test.js).
2. Keyrðu `bun test` til að sannreyna hegðun íhluta, tvískrefa byggingu (`dl` -> `pub`), uppsetningu `add`-háðleika og byggingu sýningarsíðunnar.
3. Keyrðu `bun dev <Comp>` og `bun dev`, opnaðu `http://127.0.0.1:3000` í vafra og athugaðu úttök borðtölvu (`1280x800`) og farsímis (`390x844`).

## 7. Endurskoðun og þýðing á mörgum málum

- Endurskoðaðu endurtekna kóða og árekstra flokkanafna í samræmi við [JS-kóðunarreglurnar](../../skill/js.md) og [reglur um stíl og samfelld hönnun](./styl.md).
- Staðfestu kínverska skjalið og hugtakaskrána, keyrðu svo `bun run tran` til að búa samstundis útgáfur á hinum málunum.
