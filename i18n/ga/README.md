# webc

Córas comhpháirteanna fheidhmiúla gan fhrámaí agus slabhra uirlisí tógála tras-Web agus Lynx.

Stóradh gach comhpháirte i n-eatráin neamhspleách a chuimsíonn an fhoinscode, stíleanna, iontrálacha iltheangacha agus ionad cuairte; sa chéim tógála, tacaítear le táirge ESM dúchasach a nochtadh le nialas spleáchas npm, in-íoctha go díreach le modhnú nó in-íolráil tríd an URL ar líne `import`.

A g baint úsáide as [oxc-parser](https://www.npmjs.com/package/oxc-parser) ag an am cúrsóireachta, athscríobhtar glaoch `$i18n` ina rochtain ar phacáiste teanga trí mhodh amlaidse a léamh; nuair a dhíobhartaítear teanga, nuashonraítear téacs na n-aidhmh in aice gan an leathanach a athlódáil.

Sa tréimhse forbairte, glactar le hiontrálacha de réir riachtanais de réir comhpháirte le tacaíocht do nuashonrú teasta; i bpacáistí seolta neamhspleách, glactar leis an teanga chomhfreagraíoch de réir riachtanais de réir comhpháirte; i dtógáil shlánuil, cuitear de réir teanga isteach i gcomhaidh hailse ábhair, roghnach uaslódáil chuig stóras oibiacht nó scríobh go n-eatráin áitiúil.

## Suiteáil

Suiteáil ginearálta an uirlis líne ordaithe (ní mór [Bun](https://bun.sh/) a shuiteáil ar dtús):

```sh
bun i -g @webc.site/cli
```

## Úsáid

Cruthaigh comhpháirt, tosú roghluí an láithreáin taispeána, déan tógáil dhá chéim ar phacáiste comhpháirte neamhspleách agus íolrú chuig an t-ionsúnán:

```sh
# Cruthaigh scealadach nua comhpháirte
webc new Alert

# Tosú roghluí láithreán taispeána gach comhpháirt
webc dev

# Tosú deighilt aonchomhpháirte ar leithligh (roghnach an sruth deighilte Lynx a thosú)
webc dev Copy --lynx

# Céim 1: Tógáil comhpháirte inléite, nialas spleáchas npm, in-íoctha go dist/dl
webc dl

# Céim 2: Ó dist/dl, tógáil pacáiste dhé-ábhair le hathrú URL ar líne agus eisiúint npm go dist/pub
webc pub

# Íolrú comhpháirte agus a shpleáchasí go src/ui ó CDN nó eatrú áitiúil le nialas npm (ní athraítear package.json)
webc add Copy Toast -o src/ui

# Tógáil acmhainní táirge slánuil agus pacáiste teanga hailse ábhair
webc build --target all
```

Is féidir freisin an táirge tógála ón dara céim a íolrú tríd an URL ar líne i mbrabhsálaí nó i gcodáin tosaigh:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struchtúr na bpacáistí

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Uirlis líne ordaithe, a chomhcheanglaíonn scealadach, deighilt, aistear, tógáil dhá chéim, íolrú nialas npm agus an próiseas pacála slánuil
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): Comhlódóir crinne sinteaxe abstracta `$i18n`, scanadóir spleáchais iontrála agus seoltóir bailíochta comhlódóireachta phacáiste teanga `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Bainisteacht stáit iltheangach, barr ghinearálta tras-ionsúin, tras-ghlúin agus lódóir ama-rith dhá thaobh
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Plúgáin [Rsbuild](https://rsbuild.dev/) do chumraíocht tógáil aonair Web agus [Lynx](https://lynxjs.org/) agus meangán an láithreáin taispeána
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Oibríochtaí nod dúchasach an bhrabhsálaí, ionchur stíleanna, ceanglaíocht imeachtaí, ghearrthábhlóid agus prionsabal scrollta fhoinsí
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Prionsabal nód dhá thaobh comhcheangailte bunaithe ar PAPI Eilimint Lynx agus dríomhaire dhá phreime príomhchúlra
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Coimeádair luach imoibríoch feidhmeanna glana íogair agus prionsabal ábharthóireachta díorthaithe

## Eatráin chomhpháirteanna

Tá gach comhpháirt i `ui/<ainm an chomhpháirte>/`, ag áireamh gach acmhainn ama-rith agus doiciméid:

- `_.js`: Ionad príomhchuairte an chomhpháirte, a sheolann feidhm ceangail `(dom, ...args) => unmount`
- `_.styl`: Stíleanna [Stylus](https://stylus-lang.com/), scríofa faoi scóip ainm cláir na húsáide, gan `@import` tras-chomhpháirt
- `i18n/<teanga>/_.nt`: Iontrálacha uilleag uile aon-úsáide, a dhéanann tacaíocht do sháileadh teimpléid [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<teanga>/README.md`: Doiciméad soláthair an chomhpháirte, a úsáideann ceannta an chéad mhír mar chomhartha eochair don láithreán taispeána
- `demo/`: Ionad roghluí neamhspleách, a dearmaitear go huathoibríoch nuair a thógtar pacáiste íolrú neamhspleách

## Comhpháirteanna inmheánacha

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Cairt coimeádair le lipéad agus cur síol iltheanga
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Cnappán cóipeála aon-chlice le fógra státa agus athshocrú uathoibríoch
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Roghnóir teanga tite
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Coimeádair scrollta snáithithe tras-phlatafoirm
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Painéal cluach slat stáite
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Fógra éasca barr, a dhéanann tacaíocht do dhúnadh uathoibríoch, ionscaoil an chluaiste agus amach trí Esc a shtréach

## Cumraíocht aistear

Nuair a chuirtear `webc tran` i ngníomh nó nuair a chuirtear `--tran` isteach sa chleachas tógála, aistrítear iontrálacha `.nt` agus doiciméid tríd [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Sampla `i18n.nt` i n-eatráin fhréamh an stórais:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Comhartha ginearálta eatrú le haiceamh agus aistriú
- `from`: Cóid na teanga foinse
- `to`: Liosta cóid teangacha sprioc; nuair a shcaoileann, aistrítear chuig gach teanga sprioc atá san uirlis

Chuig doiciméad [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) feic do sholáthar eanglacha gach fo-pacáiste agus liosta iomlán paraiméad líne ordaithe.
