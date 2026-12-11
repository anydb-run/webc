# Próiseas Forbairt Comhpháirte

Aicme ceithre shraithe comhpháirteanna réamhúsáide agus comhallchaird forbartha.

## 1. Sraitheanna agus Réus Cód Choiteann

- Sraith bhunphríomhúine an phláta [pkg/](../../pkg/): stóras phríomhúineanna DOM, gnéithe freagairteacha, cóimhstrázóirí agus uirlisí tógála; níl aon téama amlabhair ná loighic nua-ghnothacha ann
- Sraith uirlisí JS glana (`ui/<name>/`, ainmníocht camelCase, mar shampla [key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[pjax](../../ui/pjax/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)): stóras iompar agus loighic uirlisí JS glana atá á réamhúsáid go comhpháirteach; gan `_.styl` ná `demo/` ann, is féidir leas a bhaint as mar mhód cheadúnais chéadúla i `webc add`, áiritheacht chomhaid amháin ó CDN, agus taispeáilte sa roinn 「Uirlisí JS Glana」 ar an bpleá taispeánaithe
- Sraith chomhpháirteanna stíle bhunúsacha（clasa `style`, ainmniú PascalCase）: mar shampla [Lg](../../ui/Lg/)（teicnící dearaidh agus ábhar gloine）, [Bg](../../ui/Bg/)（cúlra gan chríoch ar an gcomhpháirt）, [Btn](../../ui/Btn/)（córas cnaipe aontaithe）, [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` ní dhíoltar aon rud as ar leibhéil JS, ní dhéantar ach allmhairiú torthaí taibhre de `_.styl` féin agus de na comhpháirteanna stíle bhunúsacha
- Sraith chomhpháirteanna idirghabhála agus ábhair (clás `ui`, ainmníocht PascalCase): déanann sé réamhúsáid as comhpháirteanna stíle bunúsaigh agus móidíní uirlisí JS glana, eascaíonn sé comhéadan ceangla fheidhme glana agus iníonn sí lámháin díthagala nó grúpa rialtóra (i ngrúpa il-lámhán, cuirtear `unmount` ar deireadh; i 4 n-íon nó níos mó, iníonn oibacht ainmnithe)
- Sraith chomhdhéanta an phláta taispeánaithe [site/](../../site/): coinníonn sé cumraíocht leathana [site.nt](../../site/site.nt), cnámhán Pug agus script isteach; aistrítear gach idirghabháil ghinearálta, bunphríomhúine agus suíomhú go hiomlán go dtí `ui/` nó `pkg/`
- Suíomh déinscríobhach choiteann [ui/_demo/](../../ui/_demo/): úsáidtear an comhadlann le réamhír `_` le haghaidh stíleanna leagan amach choitianta a réamhúsáid i `demo/` an chomhpháirte amháin (mar shampla `.DemoRow`, `.DemoCol`, `.DemoMsg`); neamaíonn an próiseas cóimhstrázúcháin agus dáileacháin go huathoibríoch comhadlanna le réamhír línseach

## 2. Scáthán agus Pleanáil Chomhadlann

- Sula n-éileann tú ar chomhpháirt nua, féach ar na comhpháirteanna atá ann cheana i [ui/](../../ui/) agus ar [Innéacs Chomhpháirte](./README.md#内置组件); má tá cumas bunúsach atá inréamhúsáid ann, déan réamhúsáid air nó leathnaigh é ar dtús.
- Rith ordú chun cnámhán chomhadlann a ghiniúint; úsáideann ainmneacha comhpháirte PascalCase:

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
  - Oibríochtaí agus ceartaigh: `$txt`、`$cls`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Imeachtaí agus díthagail: `$on`、`$esc`、`$root`、`$un` (cruinníonn sé il-feidhm díthagala agus cinntíonn glantachan idimpótach)
- Níl cead agat glaoch go díreach ar `document.createElement`; úsáid `$rm` nó `$clear` le haghaidh glantachan nó athrú nodónna beaga i liosta dhinimiciúil, ná bí ag brath ar `.textContent = ''`; cinntigh go bhfuil an iompar céanna sa bhrabhsálaí agus i gcumraíocht tástála gan ceann.
- Scaoil comhéadan sonraí ón gcúl-bhóinn; seoltar fáiltiú ar sonraí agus gáirthe státa trí pharáiméid; ba chóir do chomhpháirteanna a ghlacann liostaí nó tacaí seachtracha luchtóir `(lang) => ...` a bhacadh nó lámháin nuashonraithe ar an áit mar `setList`/`setLabels`/`setTitle` a sholáthair, chun a chinntiú go bhfuil athruithe síncrúcháin gan athlódáil nuair a athraítear teanga agus go gcoinnítear stáid idirghabhála an úsáideora (féach ar [Rialacha Ilteangacha agus Doiciméadaithe](./i18n.md)).
- Importálaidear bríonna idirchomhpháirteacha go díreach le cosán coibhéiseach (mar shampla `import '../Btn/_.js'` nó `import scrollHide from '../scrollHide/_.js'`); d'fheicfidh [dl.js](../../pkg/cli/src/cmd/dl.js) agus `webc add` bríonna tras-ghluaiseacha go huathoibríoch.

## 4. Scríobh Stíl agus Comhartha (`ui/<Comp>/_.styl`)

- Lean [Rialacha Stíle agus Dearaidh Gan Scoir](./styl.md); déan réamhúsáid ar shaintréithe `Lg` agus ar ainmneacha cluaise `Btn`/`Badge` ar dtús; níl cead `@import` idirchomhpháirteach.

## 5. Scríobh Demo Neamhspleách agus Doiciméad

- Féach ar [Treoir Demo agus Déanach](./demo.md) le haghaidh rialacha demo; féach ar [Rialacha Ilteangacha agus Doiciméadaithe](./i18n.md) le haghaidh rialacha téarmaí agus README.

## 6. Tástáil agus Glacadh Amlabhair

1. Cuir tástáil aonaid an chomhpháirte nua leis i [ui.components.test.js](../../test/ui.components.test.js); nuashonraigh go comhordanaitheach [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) agus [cli.test.js](../../test/cli.test.js) má baineann athruithe le comhadlann `ui/` nó le bríonna idirchomhpháirteacha.
2. Cuir `bun test` i bhfeidhm chun iompar na gcomhpháirteanna a dhearbhú, an tógáil dhá chéim (`dl` -> `pub`), suiteáil na dbrathaí le `add` agus tógáil an tsuíomh taispeána a sheiceáil.
3. Cuir `bun dev <Comp>` agus `bun dev` i bhfeidhm, osclaigh `http://127.0.0.1:3000` sa bhrabhsálaí chun an leagan deisc (`1280x800`) agus an leagan ilghruthach (`390x844`) a sheiceáil.

## 7. Athbhreithniú agus aistriú ilghránta

- Breathnaigh ar [Caighdeán códa JS](../../skill/js.md) agus [Caighdean stíle agus dearadh gan naor](./styl.md) chun cód déagtha agus coinbhlictí ainmneac láis a sheiceáil.
- Nuair a bhíonn an doiciméad Síneach agus na téarmaí dearaithe, cuir `bun run tran` i bhfeidhm chun na leaganacha teanga eile a ghiniúint go comhthreomhar.
