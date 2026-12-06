# webc

Córas comhpháirteanna fheidhmiúla gan fhrámaí agus slabhra uirlisí tógála tras-Web agus Lynx.

Stóradh gach comhpháirte i n-eatráin neamhspleách a chuimsíonn an fhoinscode, stíleanna, iontrálacha iltheangacha agus ionad cuairte; sa chéim tógála, tacaítear le táirge ESM dúchasach a nochtadh le nialas spleáchas npm, in-íoctha go díreach le modhnú nó in-íolráil tríd an URL ar líne `import`.

A g baint úsáide as [oxc-parser](https://www.npmjs.com/package/oxc-parser) ag an am cúrsóireachta, athscríobhtar glaoch `$i18n` ina rochtain ar phacáiste teanga trí mhodh amlaidse a léamh; nuair a dhíobhartaítear teanga, nuashonraítear téacs na n-aidhmh in aice gan an leathanach a athlódáil.

Sa tréimhse forbairte, glactar le hiontrálacha de réir riachtanais de réir comhpháirte le tacaíocht do nuashonrú teasta; i bpacáistí seolta neamhspleách, glactar leis an teanga chomhfreagraíoch de réir riachtanais de réir comhpháirte; i dtógáil shlánuil, cuitear de réir teanga isteach i gcomhaidh hailse ábhair, roghnach uaslódáil chuig stóras oibiacht nó scríobh go n-eatráin áitiúil.

## Treoir Forbartha

- [Curséal Forbartha an Chomhpháirte](./dev.md): árcharcúr ceithre-shlabhra athúsáide, cruthú scéilíne, scríobh lóigh is srlóg ghlactha
- [Spéacs Stíleanna & Dheartha Gan Seama](./styl.md): bun-eagraíocht `Lg`/`Bg`/`Btn`, cosaint clárasainn in aghaidh chonflicte is spéis glais leachtach
- [Treoir Deimhneoireachta & Dífhabhtaithe](./demo.md): réamhamharc gan cúlchóras, nuashonrú teasa is liosta ghlactha an bhrabhsálaí
- [Spéacs Ilteanga & Dhearcán ag an Lárphointe](./i18n.md): formáid téim, macra `$i18n`, athnuaireacht fhreagrach foinse dinimiciúla sonraí is aistriúchán
- [Treoir Dheanfhabhtaithe Lynx Tras-Platófóir](./lynx.md): léarmhíniú prím-eilimintí dhá-thacar, láimhseáil chuímhaitheachta CSS uathoibríoch, athlódáil SSE teasa is réamhamharc déiscáin/fheidmiúil

## Suiteáil

Suiteáil ginearálta an uirlis líne ordaithe (ní mór [Bun](https://bun.sh/) a shuiteáil ar dtús):

```sh
bun i -g @webc.site/cli
```

Ag forbaradh foinse an ábhair seo, tar éis spleacshantais a shuiteáil, is féidir rith go tapa le scríbhinní:

```sh
bun i
bun dev
bun test
```

## Úsáid

Cruthaigh comhpháirt, tosú roghluí an láithreáin taispeána, déan tógáil dhá chéim ar phacáiste comhpháirte neamhspleách agus íolrú chuig an t-ionsúnán:

```sh
# Cruthaigh scealadach nua comhpháirte
webc new Alert

# Cuir an suíomh taispeána gach comhpháirte ar siúl (tráchtáil le brabhsálaí http://127.0.0.1:3000)
webc dev

# Cuir dífhabhtáil scartha aon chomhpháirte ar siúl (tráchtáil le brabhsálaí http://127.0.0.1:3000)
webc dev Copy

# Cuir sreath foirse & dífhabhtaithe beo dhá-thacar Web + Lynx ar siúl
webc dev Copy --lynx

# Osclaigh fuinneog Lynxtron déiscáin ag an am céanna agus cuir athlódáil theas ar siúl
webc dev Copy --desktop

# Foilsigh is réamhamharc go háitiúil suíomh staiticiúil neamhspleách
webc site --preview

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

## Réamhamharc & Dífhabhtáil Lynx

Nuair a rithtear `webc dev <ainm_comhpháirte> --lynx`, tosaíonn an teirminéal an seirbhís fhoriúna Web agus an seirbhís bundle Lynx le chéile:

- Is leathanach réamhamhairc Web an chomhpháirte sin é `http://127.0.0.1:3000`; is féidir é a oscailt díreach sa bhrabhsálaí chomparáid stíleanna is idirghníomhaíochta.
- Is toradh binéire ar leith don inneall léirithe Lynx naidiúil é `http://127.0.0.1:3001/main.lynx.bundle`; má théann brabhsálaí coitianta isteach, íosfáilfear an comhad go díreach – caithfidh comh-ósta Lynx é a lódáil chun é a shamhlú:
  - Lynxtron ar an déiscán (tacaíonn sé le canáil SSE `/_webc_reload` athnuaireachta uathoibríoch; iontas ósta ag [main.js](../../desktop/lynxtron/main.js)):
    - Ar dtús, suí spleacshanta an ósta déiscáin: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Ansin rith `webc dev Copy --desktop` (nó `bun dev Copy --desktop` laistigh den ábhar) chun fuinneog an dhéiscáin a bhreathnú uathoibríoch
    - Má bhí seirbhís `--lynx` ar siúl cheana féin, is féidir é a thosú go lámhdach agus a cheangal: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Fón nó imititheoir Lynx Explorer: oscail an seirbhís áitiúil a phrinteáiltear sa teirminéal `http://<IP_LAN>:3001/main.lynx.bundle` (ní féidir `127.0.0.1` a úsáid ar an bhfeadán féin), nó déan codán QR den seirbhís áitiúil chun é a shamhlú le scíomh.
- Nuair a fhoirmítear don sprioc `lynx`, lódálann an snáith uirlisí cuíomha dínamacha de réir an sprioc, leathnaíonn sí go huathoibríoch an ghearrtheideal `inset` ina sainiú ceithre-thaobh agus bainíonn sí na roghnaithí `-webkit-*` nach n-aicsealaíonn Lynx, airíonna leathnaithe prógrataigh Web agus na roghnaíochtaí `:focus-within` / `::-webkit-*`, chun taimhle gan rabhadh a tháirgeadh – feic [Treoir Dúilgeáil trasphlatara Lynx](./lynx.md) do mionsonraí.

## Struchtúr na bpacáistí

- [@webc.site/cli](../../pkg/cli/): uirlis cháith ar an líne a nascann scéilín, dífhabhtú, aistriúchán, foirse dhá-chéim, leantóintí npm nialas is foirse suímh iomláin
- [@webc.site/compile](../../pkg/compile/): comhphreomhadóir AST abstrach `$i18n`, sganálaí spleacshantais ioncha agus bailíomhaí compaill `.nt` teanga
- [@webc.site/i18n](../../pkg/i18n/): bainisteacht stád ilteanga, bus tras-einseacht glóbach, traschaibhleá tras-chláisc agus luchtóir rith-ama dhá-thacar
- [@webc.site/rsbuild](../../pkg/rsbuild/): plug-in [Rsbuild](https://rsbuild.dev/) a aontíonn cumraíocht foirse Web agus [Lynx](https://lynxjs.org/), lódáil aiseolaí dinimiciúil de réir sprioc, próiseálaí cuímhaitheachta CSS Lynx agus meánach suímh taispeána
- [@webc.site/web](../../pkg/web/): prím-eilimintí nód braibhséire bunaithe ar `classList`, `<button>` naidiúil, `AbortController` agus éisteoirí pasív, greamán is barr rothlaithe fuaimneach
- [@webc.site/lynx](../../pkg/lynx/): prím-eilimintí nód dhá-thacar bunaithe ar Element PAPI Lynx (lena mbronnear aithris stáda dhá-thacar) agus droichead dísreabhach dhá-threoshnó

## Eatráin chomhpháirteanna

- `ui/<ainm_modúile>/`: gach modúl neamhspleách a choinnítear sa [ui/](../../ui/) go leith:
  - Uirlisí JS glan (ainm i mbeagán cam, mar shampla [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): `_.js` is `i18n/<teanga>/README.md` amháin, gan `_.styl` ná `demo/`; is féidir é a fheiceáil ar an suíomh taispeána
  - Stíl bhunaidh (`Lg`, `Bg`, `Btn`): ní ionchaíonn `_.js` ach a `_.styl` féin is na stílthe bunaidh spleacshanta; ní bhraitheann sé ar `@webc.site/web`
  - Comhpháirte idirghníomhaíochta is earráin (ainm mhór cam): áirítear `_.js`, `_.styl`, `i18n/<teanga>/README.md` is `demo/`, agus eascraíonn sé comhéagair fheidhmidh ghlan a chur ar an suíomh `(dom, ...args) => unmount`
  - `i18n/<teanga>/_.nt`: Iontrálacha uilleag uile aon-úsáide, a dhéanann tacaíocht do sháileadh teimpléid [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: iontas samhlachta neamhspleách, déanta uathoibríoch nuair a dhéanar taimhle neamhspleách; níl samhlacha ar fáil do mhodúin JS ghlan
- `site/`: ciseag a chuireann an suíomh taispeána le chéile, feic [site/](../../site/); coinnítear rothálacha, `/ls` is `/doc` sonraí a bhaint agus ciseag an leathanach amháin – gach idirghníomhaíocht ginearálta is stád á n-athúsáid ó `ui/`

## Comhpháirteanna inmheánacha

### Stíl Bhunaidh

- [Bg](../../ui/Bg/): cúlra canbáis síoda bog le solas bog gan seama
- [Btn](../../ui/Btn/): córas cnaipe glais leachtach aonfhoirmeach
- [Lg](../../ui/Lg/): ábhar bhunaidh glais leachtach is tócaí deartha

### Comhpháirte Idirghníomhaíochta

- [Back](../../ui/Back/): cnaipe fille glais bolgach ciorclach
- [Box](../../ui/Box/): bosca pop-mhodalach (tacaíonn sé le scáthán, cnaipe dúntha is dúnadh le Esc)
- [Card](../../ui/Card/): cárta glais maoraithe gan seama is liosta
- [Copy](../../ui/Copy/): comhpháir cnápe íomáin cóipeála le haon bhrú (len mionsonraí bolg is athshocrú uathoibríoch)
- [I18n](../../ui/I18n/): cnaipe roghnú teanga is bosca roghnú barr rothlaithe fuaimneach
- [Nav](../../ui/Nav/): barra naisc tairseach glan atá ceangailte leis an níos airde
- [Pop](../../ui/Pop/): comhpháir mionsonra bolg glas éadrom
- [Scroll](../../ui/Scroll/): ábhar barr rothlaithe fuaimneach éadrom dhá-thacar
- [Search](../../ui/Search/): comhpháir chuarda painéil ordú ghlóchai (tacaíonn sé le hathnuachan teanga gan athlódáil)
- [Select](../../ui/Select/): roghnóir tite glais leachtach (tacaíonn sé le hathnuachan roghanna dinimiciúla)
- [Tab](../../ui/Tab/): comhpháir roghnú cluaisín (tacaíonn sé le cóinne cróga gan seama is maireachtáil)
- [Toast](../../ui/Toast/): bairrín nuascuimse éadroma (tacaíonn sé le gcóras gnáth agus earráide)

### Earráin Inneacháin

- [Code](../../ui/Code/): ábhar taispeána códéil éadrom is cóipeáil le haon bhrú
- [H1](../../ui/H1/): ceannlitir meáchain gréidh sa lár
- [Md](../../ui/Md/): comhpháir chomhphreomha Markdown shábháilte éadrom
- [O](../../ui/O/): teideal mion-rannán ciorcal gorm

### Uirlisí JS Glana

- [key](../../ui/key/): áirí stád ionchaí an eagrais is guthú inrochtaineachta
- [outTap](../../ui/outTap/): éisteoir bhrú lasmuigh eiliminte
- [route](../../ui/route/): rotháil aonléimneach éadrom bunaithe ar an API Eachtraíochta
- [rx](../../ui/rx/): ábhar luacha fuaimneach aonfhoirmithe is baisteach díorthach
- [scrollHide](../../ui/scrollHide/): foláin ar scrollú síos, taispeáin ar scrollú suas
- [store](../../ui/store/): léamh is scríobh eochairluach maireachta áitiúil

## Tástáil & Deimhniú

Ag bunphointe an ábhair, rith `bun test` chun na tástálacha iomlána a rith, a gclúdaíonn:

- athscríobh `$i18n` ag an lárphointe, sganáil spleacshantais agus bailíomháil `.nt`
- runtáim chomhpháir gúna-mhéin Web is Lynx dhá-thacar (lena mbronnear tras-líne athrú teanga is maireachtáil stáda clárasainn)
- gát taimhle gan rabhadh `main.lynx.bundle` Lynx do gach comhpháir `ui/`
- foirse dhá-thosca sprioc (`dl` -> `pub` -> `add`), sreabhadh CLI is foirse suímh staiticiúil neamhspleách

## Cumraíocht aistear

Nuair a chuirtear `webc tran` i ngníomh nó nuair a chuirtear `--tran` isteach sa chleachas tógála, aistrítear iontrálacha `.nt` agus doiciméid tríd [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Sampla [i18n.nt](../../i18n.nt) ag bunphointe an ábhair:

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

Feic [Treoir CLI](../../pkg/cli/i18n/zh/README.md) mionchoinníollacha idirghníomhú na n-úirlisí agus liosta iomlán argóintí cinn ar an líne.
