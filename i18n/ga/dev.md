# Próiseas Forbairt Comhpháirte

Aicme ceithre shraithe comhpháirteanna réamhúsáide agus comhallchaird forbartha.

## 1. Sraitheanna agus Réus Cód Choiteann

- Sraith phrimití an ardáin [pkg/](../../pkg/): stóráiltear an compóiltéir, primití an rúnaimh agus uirlisí tógála anseo; ní scríobhtar téamaí amhairc ná loighic ghnó anseo
- Sraith uirlisí JS glan (`ui/<name>/`, le hainmniú camelCase beag, mar shampla [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): stóráiltear anseo iompraíocht JS glan agus loighic uirlisí atá in-athúsáidte thar chomhpháirteanna; níl aon `_.styl` ná `demo/` ann, agus féadtar iad a úsáid mar mhodúl den chéad aicme le `webc add` nó a allmhairiú mar aon chomhad CDN; sa suíomh taispeána, rangófar iad de réir úsáide faoi chatagóirí amhail 「Scríbhinn ghlán」nó 「Iarratais agus rútaireacht」
- Sraith chomhpháirteanna stíle bhunúsacha（clasa `style`, ainmniú PascalCase）: mar shampla [Lg](../../ui/Lg/)（teicnící dearaidh agus ábhar gloine）, [Bg](../../ui/Bg/)（cúlra gan chríoch ar an gcomhpháirt）, [Btn](../../ui/Btn/)（córas cnaipe aontaithe）, [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` ní dhíoltar aon rud as ar leibhéil JS, ní dhéantar ach allmhairiú torthaí taibhre de `_.styl` féin agus de na comhpháirteanna stíle bhunúsacha
- Sraith chomhpháirteanna idirghabhála agus ábhair (clás `ui`, ainmníocht PascalCase): déanann sé réamhúsáid as comhpháirteanna stíle bunúsaigh agus móidíní uirlisí JS glana, eascaíonn sé comhéadan ceangla fheidhme glana agus iníonn sí lámháin díthagala nó grúpa rialtóra (i ngrúpa il-lámhán, cuirtear `unmount` ar deireadh; i 4 n-íon nó níos mó, iníonn oibacht ainmnithe)
- Sraith chomhdhéanta an phláta taispeánaithe [site/](../../site/): coinníonn sé cumraíocht leathana [site.nt](../../site/site.nt), cnámhán Pug agus script isteach; aistrítear gach idirghabháil ghinearálta, bunphríomhúine agus suíomhú go hiomlán go dtí `ui/` nó `pkg/`
- Leagan amach taispeántais comhroinnte [ui/_demo/](../../ui/_demo/): úsáidtear an treoir a bhfuil réamhfhocail `_` aici chun feidhmeanna giniúna sonraí samplacha agus stíleanna leagan amach comhchoiteanna (amhail `.DemoRow`, `.DemoCol`, `.DemoMsg`) a athúsáid i `demo/` na gcomhpháirteanna; déanann an próiseas comhdhlúthaithe agus dáileacháin na dtreoracha a bhfuil réamhfhocail íosghrádaithe acu a neamhaird go huathoibríoch

## 2. Scáthán agus Pleanáil Chomhadlann

- Sula n-éileann tú ar chomhpháirt nua, féach ar na comhpháirteanna atá ann cheana i [ui/](../../ui/) agus ar [Innéacs Chomhpháirte](./README.md#内置组件); má tá cumas bunúsach atá inréamhúsáid ann, déan réamhúsáid air nó leathnaigh é ar dtús.
- Ar dtús, cláir an t-ainm i [Grúpa Comhpháirteanna](../../site/compGroup.js). Rith `bun new motionCurve` i bhfréamh an fosaí chun comhpháirt scriptíon glan i stíl luma-camphí a chruthú. Ní chruthaíonn an scéalaí ach `_.js` agus `i18n/zh/README.md`. Cuir na feidhme sampla in áit, agus deimhnigh an iolrú neamhspleách agus an t-úsáideoir iarbhír go hionann. Is féidir [ease](../../ui/ease/) agus [textSegment](../../ui/textSegment/) a úsáid mar thagairt.
- I gcás comhpháirteanna a bhfuil stíleanna agus taispeántais acu, úsáidtear ainmíocht camphí mhóir; rith an t-ordú seo a leanas chun an chomhadchlár iomlán a ghineadh.

```sh
bun new Alert
```

- Conbharthaí struchtúr chomhadlann:
  - `ui/<Comp>/_.js`: príomhchomhionad isteach an chomhpháirte
  - `ui/<Comp>/_.styl`: stíl an chomhpháirte
  - `ui/<Comp>/demo/`: comhionad isteach réamhamhairc neamhspleácha agus téarmaí demo i `demo/i18n/zh/_.nt` (neamaíonn `dl`/`pub` agus `add` go huathoibríoch é)
  - `ui/<Comp>/i18n/zh/_.nt`: téarmaí Sínise an chomhpháirte (ná cuir ach téacsanna a úsáidtear sa chomhpháirt féin ann)
  - `ui/<Comp>/i18n/zh/README.md`: doiciméad míniúcháin Sínise an chomhpháirte
  - `ui/<Comp>/svg/`: comharthaí SVG ar do thaithí féin (cruthaítear ar mhaithe leat)

## 3. Scríobh Loighic an Chomhpháirte (`ui/<Comp>/_.js`)

- Léigh [Rialacha Cód JS](../../skill/js.md) sula n-éileann tú ar fhorbairt (feidhmeanna glana gan `class`, feidhmeanna saighe, forghníomhaitheachtaí `const` aonaithe, athróga liosta le deireadh `_li`, nótóireacht i mBéarla).
- Allmhairítear nóid, ceisteanna agus glanadh go huillean mar bhunphrimití ó [dom](../../ui/dom/)（`../dom/_.js`）:
  - Coimeádóirí agus taca: `$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - Oibríochtaí agus fiosrúcháin: `$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Eachtraí agus díshuiteáil: `$on`、`$esc`、`$root`、`$un`（comhtháthaíonn sé roinnt feidhmeanna díshuiteála agus cinntíonn glanadh idempótach）、`$unPush`（cruinníonn sé amháin uachtair díshuiteála roghnacha de chineál feidhme）
- Níl cead agat glaoch go díreach ar `document.createElement`; úsáid `$rm` nó `$clear` le haghaidh glantachan nó athrú nodónna beaga i liosta dhinimiciúil, ná bí ag brath ar `.textContent = ''`; cinntigh go bhfuil an iompar céanna sa bhrabhsálaí agus i gcumraíocht tástála gan ceann.
- Ní cheadaítear do chomhpháirteanna iarratais gairmiúla a sheoladh go díreach. Cuirtear gachaille rithimigh i láthair `init(load, submit)` de réir áit. Cuirtear iarratas ar ais an gachaille roighnigh céanna i láthair `setXxx(a, b, c)` de réir áit in aon chéim amháin, agus cláraítear agus dheaithear iad mar ghrúpa iomlán. Soláthraíonn an taispeáint sonraí áitiúla, agus cuith na láithreáin ghaolmhara iarratas ar ais a gcuirtear i láthair. Féach ar [Treoireán Forbairt Comhpháirte](../../skill/webc.md) do shampla iomlán.
- Maidir le comhpháirteanna a ghlacann liostaí nó clibeanna ón taobh amuigh, ní mór dóibh luchtóir `(lang) => ...` a thacaíocht nó láimhseálaithe nuashonraithe in-situ amhail `init(title, item_li)` a sholáthar; nuashonraítear staid neamhspleách trí `setActive`, rud a chinntíonn go n-athraítear an t-athrú teanga gan athnuachan agus go gcoinnítear staid idirghníomhaíochta an úsáideora (féach [Speiceálacha Iolrathais agus Doiciméadúcháin](./i18n.md) le haghaidh sonraí).
- Importálaidear bríonna idirchomhpháirteacha go díreach le cosán coibhéiseach (mar shampla `import '../Btn/_.js'` nó `import scrollHide from '../scrollHide/_.js'`); d'fheicfidh [dl.js](../../pkg/cli/src/cmd/dl.js) agus `webc add` bríonna tras-ghluaiseacha go huathoibríoch.

## 4. Scríobh Stíl agus Comhartha (`ui/<Comp>/_.styl`)

- Lean [Rialacha Stíle agus Dearaidh Gan Scoir](./styl.md); déan réamhúsáid ar shaintréithe `Lg` agus ar ainmneacha cluaise `Btn`/`Badge` ar dtús; níl cead `@import` idirchomhpháirteach.

## 5. Scríobh Demo Neamhspleách agus Doiciméad

- Féach ar [Treoir Demo agus Déanach](./demo.md) le haghaidh rialacha demo; féach ar [Rialacha Ilteangacha agus Doiciméadaithe](./i18n.md) le haghaidh rialacha téarmaí agus README.

## 6. Tástáil agus Glacadh Amlabhair

1. Cuir tástálaidh aonaid ar chomhpháirteanna nua leis in [ui.component.test.js](../../test/ui.component.test.js); nuair a bhaineann cur leis nó baint as le comhthreoir `ui/` nó nuair a athraíonn spleáchaidh tras-chomhpháirte, nuashontaigh [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) agus [cli.test.js](../../test/cli.test.js) ag an am céanna.
2. Cuir `bun test` i bhfeidhm chun iompar na gcomhpháirteanna a dhearbhú, an tógáil dhá chéim (`dl` -> `pub`), suiteáil na dbrathaí le `add` agus tógáil an tsuíomh taispeána a sheiceáil.
3. Cuir `bun dev <Comp>` agus `bun dev` i bhfeidhm, osclaigh `http://127.0.0.1:3000` sa bhrabhsálaí chun an leagan deisc (`1280x800`) agus an leagan ilghruthach (`390x844`) a sheiceáil.

## 7. Athbhreithniú agus aistriú ilghránta

- Breathnaigh ar [Caighdeán códa JS](../../skill/js.md) agus [Caighdean stíle agus dearadh gan naor](./styl.md) chun cód déagtha agus coinbhlictí ainmneac láis a sheiceáil.
- Nuair a bhíonn an doiciméad Síneach agus na téarmaí dearaithe, cuir `bun run tran` i bhfeidhm chun na leaganacha teanga eile a ghiniúint go comhthreomhar.
