# Vinnuflæði einingaþróunar

Fjögurra laga endurnýtingskerfi eininga og lokaður þróunarhringur.

## 1. Lagskipting og endurnotun almenns kóða

- Grunnþátur þjónustunnar [pkg/](../../../pkg/): Geymir eðli forritunarmaskína, keyrslutíma og smíðartæki; hér er hvorki skrifað sjónrænt þema né viðskiptarökfræði
- Hreinur JS-tækiþátur (`ui/<name>/`, með litlum kamelheiti, t.d. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): Geymir hreina JS-hegðun og tækilög sem endurnýst má milli íhluta; inniheldur hvorki `_.styl` né `demo/` og má nota sem fyrsta flokks einingu með `webc add` eða innleiða sem eina skrá frá CDN; á sýningarsíðunni er flokkað eftir notkun undir „hreint skrift“ eða „beiðnir og beiniferðir“ o.s.frv.
- Grunnstíllkomponentalag (`style`-flokkar, PascalCase-nafngift): t.d. [Lg](../../../ui/Lg/) (hönnunartákn og gleráferð), [Bg](../../../ui/Bg/) (samfelldur málmyndarbakgrunnur), [Btn](../../../ui/Btn/) (samræmt hnappakerfi), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` inniheldur engar JS-útflutningar, heldur aðeins aukaverkunargjörðir af eigin `_.styl` og grunnstíllkomponentum
- Samspunns- og innihaldseiningalag (`ui`-flokkur, PascalCase-nöfn): Endurnýtir grunnstílseiningar og hreint JS-agnslóð; flytur út hreina fallgildingarflóki og skilar afhleypingartækju eða stjórnsett (við fleiri en eina tækju er `unmount` síðast, fjórar eða fleiri skilar nafngreindri hlut)
- Sýnisvefsíðulag [site/](../../../site/): Varðveitir síðustillingar [site.nt](../../../site/site.nt), Pug-bókherma og inntaksskrá; algengar samspunaðir, frumstiklar og leturfræði verða alltaf niðurfærðar í `ui/` eða `pkg/`
- Sameiginleg sýningaruppsetning [ui/_demo/](../../../ui/_demo/): Mappa með undirstrikunarforskeyti er notuð af `demo/` íhluta til að endurnýta dæmagögn, framleiðslufall og almenna útlitsstíla (t.d. `.DemoRow`, `.DemoCol`, `.DemoMsg`); smíðunar- og dreifingarkerfið hunsa sjálfkrafa mappur með undirstrikunarforskeyti

## 2. Grunnur og mappuplan

- Fyrir nýja einingu, skoðað fyrst [ui/](../../../ui/) fyrir núverandi einingar og [Einingagerð](../README.md#内置组件); endurnýt eða þróaðu grunnihliðar sem mögulega er að endurnýta.
- Stöðulinn uppfærir sjálfkrafa [komponentahóp](../../../site/compGroup.js). Tól með litlum hástöfum eru sett í `cat_js`, en komponentar með stórum hástöfum í `cat_ui`; einnig má nota `--cat` til að tilgreina tiltekinn hóp. Keyrið `bun new motionCurve` í rótarsafninu til að búa til hreint skriftukomponent með litlum hástöfum. Stöðullinn býr aðeins til `_.js` og `i18n/zh/README.md`. Skiptið um dæmisögnina og prófið bæði sjálfstæða innleiðingu og raunverulegan aðila sem kallar á hana. Hægt er að líta á [ease](../../../ui/ease/) og [textSegment](../../../ui/textSegment/).
- Einlið með stíl og kynningu notar upperCamelCase nöfnun. Keyrðu eftirfarandi skipun til að mynda fullkomna skráarskipulagið.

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

- Lesið [JS kóðareglur](../../../skill/js.md) áður en þróun hefst (hrein fall án `class`, örfall, samþætt `const` skilgreiningar, listubreytur enda á `_li`, ensku skýringar).
- Trefjar, fyrirspurnir og hreinsun eru öll innflutt einsleitt úr [dom](../../../ui/dom/) (`../dom/_.js`) sem upphafsstöður:
  - Hýsandi og merki: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Aðgerðir og leitir: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Atburðir og afhlöðun: `$on`, `$esc`, `$root`, `$un`（sameinar margar afhlöðunarfalla og tryggir hliðhaglega hreinsun）, `$unPush`（samlar aðeins valfrjáls afhlöðunarvismur af gerðinni fall）
- Ekki leyfilegt að kalla `document.createElement` beint; við hreinsun eða skipting á öflugum listaundirhnútum notist `$rm` eða `$clear`, ekki `.textContent = ''`, til að tryggja sömu hegðun í vafra og höfuðlausum prufuumhverfi.
- Þáttum er bannað að senda viðskiptabirningar beint. Nauðsynlegir tengilar eru sendir í `init(load, submit)` eftir stað, afturkallar fyrir sama valfrjálsan eiginleika eru sendir í `setXxx(a, b, c)` í einu eftir stað og skráðir og afskráðir sem heild. Framdúmar skila staðbundnum gögnum, formleg svæði setja sjálf birningarafturköll. Fullkomið dæmi: [Leiðbeiningar um þáttþróun](../../../skill/webc.md).
- Íhlutir sem taka við ytri lista eða merkjum þurfa að styðja hleðslutæki á forminu `(lang) => ...` eða bjóða upp á staðbundna uppfærsluhöndla á borð við `init(title, item_li)`. Sjálfstætt ástand er uppfært með `setActive` til að tryggja að breytingar fylgi tungumálaskipti án endurhlaðningar og að gagnvirkni notanda haldist (nánar í [margtungumála- og skjölunarreglum](./i18n.md)).
- Millieiningaháð innflutningur beint með afstæðum slóðum (t.d. `import '../Btn/_.js'` eða `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../../pkg/cli/src/cmd/dl.js) og `webc add` túlka ferlingaháð sjálfkrafa.

## 4. Ritið stíla og myndatákn (`ui/<Comp>/_.styl`)

- Fylgjið [Stíl- og semlaus hönnunarreglum](./styl.md), forstörðu endurnótun á `Lg` breytingamerkjum og `Btn`/`Badge` flokksnöfnum; milli-eininga `@import` bannað.

## 5. Ritið sjálfstæðar sýnishættis og skjöl

- Sýnishættisreglur sjá í [Sýni- og afleiðsluleiðbeiningar](./demo.md), liða- og README-reglur sjá í [Fleirmals- og skjölunarsreglur](./i18n.md).

## 6. Prófun og sjónmæling

1. Í [ui.component.test.js](../../../test/ui.component.test.js) skal bæta við einingaprófunum fyrir nýju íhlutina; þegar bætist við eða fjarlægð er úr [ui/]-möppunni eða breytingar koma fyrir á háð milli íhluta skal jafnframt uppfæra [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) og [cli.test.js](../../../test/cli.test.js).
2. Keyrðu `bun test` til að sannreyna hegðun íhluta, tvískrefa byggingu (`dl` -> `pub`), uppsetningu `add`-háðleika og byggingu sýningarsíðunnar.
3. Keyrðu `bun dev <Comp>` og `bun dev`, opnaðu `http://127.0.0.1:3000` í vafra og athugaðu úttök borðtölvu (`1280x800`) og farsímis (`390x844`).

## 7. Endurskoðun og þýðing á mörgum málum

- Endurskoðaðu endurtekna kóða og árekstra flokkanafna í samræmi við [JS-kóðunarreglurnar](../../../skill/js.md) og [reglur um stíl og samfelld hönnun](./styl.md).
- Staðfestu kínverska skjalið og hugtakaskrána, keyrðu svo `bun run tran` til að búa samstundis útgáfur á hinum málunum.
