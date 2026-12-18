# @webc.site/cli

Uirlis líne-ordaithe `webc`, atá freagrach as cruthú fhrámaí comhpháirteanna, deighilt teo, tógáil dhá chéim chomhpháirteanna neamhspleácha Gréasáin, íoslódáil agus suiteáil comhpháirteanna gan npm, comhdhíméadú agus aistriúchán ilteangach, agus tógáil shuíomh taispeána statacha.

Allmhairítear gach fo-ordú mar mhodúl ag an bpath ag an am céanna, agus is féidir iad a ghairm go ríomhchláraithe i scriptí Node nó Bun.

## Suiteáil

Suiteáil an t-uirlis líne-ordaithe uilíoch (ní mór [Bun](https://bun.sh/) a shuiteáil ar dtús):

```sh
bun i -g @webc.site/cli
```

## Úsáid

Cruthaigh agus réamhamharc ar chomhpháirt aonair nó ar shuíomh iomlán taispeántais:

```sh
# Cruthaigh frámaí comhpháirteanna, stíl, eintiris shonra agus teimpléad léirithe faoi `ui/Alert`
webc new Alert

# Tosaigh freastalaí forbartha an tsiúmaille taispeántais iomláin
webc dev

# Freastalaí deascáin aon-chomhpháirte a thosú
webc dev Copy
```

Rith `webc add api` chun na socruithe réamhshocraithe do chuardhanna suímh, cód fíoraithe agus pop-up logála isteach a shuiteáil. Coinníonn gach modúl a ghlacann páirt sa tosuithe a `default.js` féin; má dhéantar athruithe áitiúla agus má shuiteáiltear arís é, coinnítear na hathruithe sin. Má úsáidtear `--force`, forscríobhfar na hathruithe áitiúla. Féach [Tosú an tsuímh iomláin](https://webc.site/zh/ui/api) le haghaidh sonraí.

Tógtar comhpháirteanna neamhspleácha i ngeáil ar dhá cheann agus íoslódáiltear iad chuig an gcomhadlann sprioc.

```sh
# Céim 1: Comhdhlúthaigh ui/ ina chomhpháirt in-íoslódáilte inléite, le paistí coibhneasta agus gan spleáchais npm (dist/dl)
webc dl

# Céim 2: As dist/dl, cruthaigh táirgí comhbhrúite atá oiriúnach do fhoilsiú CDN/npm agus in-íoslódáilte ar líne trí URL (dist/pub)
webc pub

# Íoslódáil Copy agus a chomhpháirteanna spleáchais ón CDN réamhshocraithe npm chuig src/ui (gan package.json a athrú)
webc add Copy

# Íoslódáil an teanga roghnaithe amháin de réir mar is gá, agus saincheap an foinse nó an chomhadlann aschuir
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Aistrigh agus tóg suíomh taispeána nó pacáiste teanga:

```sh
# Seiceáil sintacs .nt agus déan aistriú inchomhshó trí @i18n.site/sdk
webc tran

# Comhghaigh pacáiste teanga go dist/i18n amháin
webc i18n

# Tóg suíomh taispeána neamhspleách (easpórtáil go comhuaineach pacáiste comhpháirteanna ar líne `/c/` agus pacáistí teanga léirithe a lódáiltear go mall de réir comhpháirt); féadfar réamhamharc áitiúil a thosú
webc site --preview
```

## Paraiméadair líne-ordaithe

### `new <name>`

Cruthaigh frámaí comhpháirteanna feidhmeacha glana sa chomhpháirt ar leith, agus cruthaigh freisin `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` agus `demo/i18n/<from>/_.nt`.

- `<name>`: Paraiméadar suímh riachtanach, ainm an chomhpháirt
- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú

### `dev [comp]`

Tosaigh freastalaí forbartha do dheighilt iargúlaithe comhpháirt aonair nó do shuíomh taispeána.

- `[comp]`: Ainm comhpháirte roghnach; má fhágtar ar lár é, tosaítear seirbhís taispeántais an tsiúmaille iomláin
- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--site-dir`: Comhadlann foinse an tsiúmaille taispeántais, `site` mar réamhshocrú
- `--conf, -c`: Bealach chun comhad cumraíochta an tsuímh; léitear `<site-dir>/site.nt` mar rogha réamhshocraithe
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `--ext`: Sáraigh forlíonadh bealaigh an tsuímh
- `--port`: port deascáin Web, `3000` mar rogha réamhshocraithe
- `--host`: Seoladh óstáin éisteachta, `127.0.0.1` mar réamhshocrú

### `dl`

Céim 1 den tógáil: Comhdhlúthaigh an chomhadlann comhpháirteanna ina comhadlann ESM neamhspleách inléite, gan spleáchais npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, an t-imeallacht roinnte `_/` agus `manifest.json`).

- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `--out`: Comhadlann aschuir, `dist/dl` mar réamhshocrú
- `--tran`: Rith `tran` chun aistriú inchomhshó a dhéanamh roimh an dtógáil, `false` mar réamhshocrú

### `pub`

Céim 2 den tógáil: Léigh an chomhadlann aschuir `dl` amháin, agus cruthaigh pacáiste foilsithe dhá leibhéal a bhfuil `<Comp>.js` comhbhrúite sa bhunchomhadlann (CSS comhtháite, `svg/<hash>.js` athchleachtaithe agus scoite, `i18n/<Comp>/<lang>.js` i gcomhadlann aon-chomhpháirte), chomh maith le fo-chomhadlann `dl/`.

- `--dl`: Comhadlann toraidh na chéad chéime, `dist/dl` mar réamhshocrú
- `--out`: Comhadlann aschuir an phacáiste foilsithe, `dist/pub` mar réamhshocrú
- `--name`: Ainm pacáiste `package.json` a cruthaítear, `@webc.site/ui` mar réamhshocrú
- `--ver`: Sainigh leagan an phacáiste; má fhágtar ar lár é, léigh `package.json` na gcomhadlann oibre reatha nó téigh ar ais go `0.1.0`

### `add <comp..>`

Íoslódáil comhpháirteanna gan npm agus a gcuid spleáchas trasdultacha ó tháirgí `dl` na chéad chéime chuig an gcomhadlann sprioc, gan `package.json` an óstach a athrú; coinnigh `cache.csv` sa chomhadlann aschuir chun comhaid a athraíodh go lámhaigh go háitiúil a chosaint (má aimsítear athrú áitiúil, fágtar ar lár é mar réamhshocrú gan é a shárú).

- `<comp..>`: Paraiméadair shuímh riachtanacha; tacaítear le hainm comhpháirte (`Copy`), ainm pacáiste sainshonraithe (`@scope/pkg@ver/Comp`) nó URL ar líne
- `--from, --src`: Foinse an chomhpháirt; tacaítear le hainm pacáiste npm, treoraíocht áitiúil nó seoladh iargúlta HTTP; is é `@webc.site/ui` an rogha réamhshocraithe
- `-o, --out`: Comhadlann sprioc scríbhneoireachta, `src/ui` mar réamhshocrú
- `--lang`: Liosta cód teanga le híoslódáil (coinnítear an teanga foinse i gcónaí; má fhágtar ar lár é, íoslódáiltear na teangacha uile atá ar fáil)
- `--force`: Sáraigh go héigeantach má tá comhaid áitiúla a athraíodh go lámhaigh ann, `false` mar réamhshocrú

Beidh comhpháirteanna ilteangacha ag brath ar allmhairiú coibhneasta `$i18n/_.js`. Tiomsóidh `webc dl` pointe iontrála na comhpháirte, na modúil JS cúnta a dtagraíonn an pointe iontrála dóibh, agus an macra `$i18n` i `default.js`. Suiteálann `webc add` an modúl seo go huathoibríoch; nuair a shuiteáiltear é ina aonar, úsáidtear `webc add '$i18n'`. Tar éis é a fhoilsiú chuig CDN, is é `$i18n.js` an comhad comhfhreagrach.

### `site [mode]`

Roghnaigh modh tógála le `webc site app`, `webc site page` nó `webc site s3`. Má ghearraítear, tógtar `page`. I bhfardal, is féidir `bun site` a úsáid in áit `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- Oiriúnach `app` do WebView soghluaiste. Úsáidtear rúitílí den fhoirm `#/zh/doc/dev` mar phointe iontrála. Comhthátháitear sonraí leathanaigh, léirithe, eintitis agus spleáchais chóid go léir in aon chomhad JS amháin. Iontáthraítear stíleanna sa phacáiste agus úsáidtear clónna córais. Soláthraíonn an feidhmchlár na comhéadan gnó fós.
- Le `page`, cuirtear an `page/` iomlán ar fáil ag fréamh an tsuímh. Gineann gach rúitíl `index.html` sa chomhadlann chomhfhreagrach de réir réamhshocraithe; trí `/zh/doc/dev` a rochtain, is féidir an doiciméad réamhtheilgte a léamh. Luchtófar naisc inmheánacha de réir mar is gá i JSON. Coinnítear 404, RSS, léarscáil an tsuímh, deilbhíní agus pacáiste comhpháirteanna `/c/`.
- Le `s3`, uaslódáiltear ar dtús na rudaí faoi `assets/` chuig t-ainm fearainn acmhainní neamhspleách de réir an `Content-Type` a shonraítear in `mime.json`, agus ansin foilsítear `www/`. Caithfidh an t-ainm fearainn acmhainní cead a thabhairt don phríomhshuíomh léamh thar theorainneacha; caithfeadh raon na gcaiseanna ar an bpríomhshuíomh an t-ainm fearainn acmhainní a eagrú as. Fágtar comhaid HTML agus SEO ar an bpríomhshuíomh.

Scríobh socruithe an fhoilsithe chuig `site/site.nt`; nuair a athraítear modh, seol ainm an mhodha amháin.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- Is é `out` an chomhadlann bhunaidh aschuir a roinneann na trí mhodh. Sonraíonn `ui_dir` an chomhadlann leabharlann comhpháirteanna, agus `from` an teanga foinse.
- Sonraíonn `page.prefix` bealach na n-acmhainní; is é `/a/` an réamhshocrú. Má athraítear go `/static/` é, scríobhtar na hacmhainní freisin chuig `page/static/`.
- Cuir an t-ainm fearainn agus an bealach acmhainní neamhspleácha isteach in `s3.prefix`. Ina ionad an t-ainm fearainn sampla sula bhfoilseofar. Má shocraítear `s3.extensionless` ar `false`, coinnítear na sínteanna bunaidh ag comhaid de gach cineál.
- Is féidir le gach ceann de na dhá mhodh gréasáin `ext: .html` a shocrú chun sínteanna leathanaigh a choinneáil, agus `cdn_out` a shocrú chun comhadlann aschuir acmhainní ar leith a shonrú. Réitítear an chomhadlann aschuir i gcomparáid leis an gcomhadlann oibre; glanfar í le linn an tógála, mar sin úsáid comhadlann ar leith.
- Má shocraítear `tran: true` ag an leibhéal uachtair, ríomhtar aistriúchán méadaitheach sula dtógtar; múchta de réir réamhshocraithe.

Tagraíonn `publish` do chomhad cumraíochta JS sa chomhadlann chéanna le `site.nt`, agus luchtófar é le linn an tógála. Sa sampla thíos, déanann Page na spleáchais a phacáistiú agus déanann S3 leagan sonraithe de `icode` a luchtú ó jsDelivr. Má úsáideann Page an mhapáil chéanna freisin, cuir `page: { importmap }` leis an oibiacht aschuir.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Is féidir le heochracha `importmap` modúil a mheaitseáil go beacht, nó roicinn pacáiste a chríochnaíonn le `/` a úsáid chun bealaí fo-threallacha a mheaitseáil. Caithfidh luachanna na mapálacha roicinn críochnú le `/` freisin. Má ghearraítear an mhapáil, úsáidtear pacáistiú spleáchas áitiúil. Pacáistíonn App na spleáchais i gcónaí.
- De réir réamhshocraithe, scríobhtar chuig an diosca amháin. Chun uaslódáil a dhéanamh le linn an tógála, cuir `async upload(key, buf, mime)` leis an `s3` sa chumraíocht JS. Scríobhtar `buf` mar atá chuig an oibiacht a chomhfhreagraíonn do `prefix + key`, agus socraítear `Content-Type` ar `mime`. Fanann an tógálaí go gcríochnófar an t-uaslódáil; má theipeann air, caithfear eisceacht a chaitheamh. Ní ghlacann an luach ar ais páirt sa hainmniú.
- Tagann ainm na hacmhainne ó hash an ábhair dheiridh. Próiseáiltear na comhaid a tagraítear dóibh ar dtús, ansin athscríobhtar na tagairtí agus ríomhtar hash na gcomhad níos airde. Má fhoirmítear ciorcal ar leibhéal an chodáin, teipeann ar an tógáil agus liostaítear an slabhra tagairte.

```sh
webc site app
webc site page --preview
webc site s3
```

- Sonraíonn `--conf` nó `-c` comhad cumraíochta an tsuímh; is é `site/site.nt` an réamhshocrú.
- Le `--preview`, tosófar seirbhís réamhamhairc tar éis an tógála; sainíonn `preview.host` agus `preview.port` an seoladh éisteachta.

### `i18n`

Scánnaigh gach eintitis chomhpháirte sa chomhadlann, agus comhdhlúthaigh pacáistí teanga a bhailítear de réir mhodúl comhpháirte i modh forbartha nó de réir asarraithe ábhair i modh táirgeachta.

- `--dir`: Array comhadlannacha le scanadh, `['ui']` mar réamhshocrú
- `--from`: Cód teanga foinse cúltaca, `zh` mar réamhshocrú
- `--mode`: Modh comhdhlúthaithe, tacaítear le `prod` agus `dev`, `prod` mar réamhshocrú
- `--suffix`: Iarfhoirm ainm comhaid pacáiste táirgeachta; má shocraítear mar shreang fholamh í, ascairtear ainm asarraithe gan infhoirmiú, `.js` mar réamhshocrú
- `--out`: Comhadlann aschuir áitiúil, `dist/i18n` mar réamhshocrú
- `--s3`: Uaslódáil pacáistí teanga táirgeachta chuig stóráil oibiachta agus scríobh na naisc aiseolais isteach in `lang_map`, `false` mar réamhshocrú
- `--tran`: Gairm `tran` chun eintitis a aistriú roimh an gcomhdhlúthú, `false` mar réamhshocrú
- `--include-demo`: An gá eintitis sa chomhadlann `demo` a chur san áireamh, `false` mar réamhshocrú

### `tran`

Ar dtús, bain úsáid as [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) chun sintacs aonleibhéil `.nt` agus athróga asarraithe a sheiceáil; ansin gairm [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) chun eintitis agus doiciméid a aistriú.

- `--dir`: Array comhadlannacha le haistriú; má tá sé folamh agus má tá `i18n.nt` ann, déan de réir rialacha an chomhadail chumraíochta
- `-c, --conf`: Sainigh path an chomhadail chumraíochta tasc
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `-t, --to`: Array cód teanga sprioc; tacaítear le scoilt le camóga nó le paraiméadair atáirgte
- `--api-conf`: Path an chomhadail chumraíochta comhéadain mhúnla (léitear `I18N_API_CONF` nó an chomhadlann chumraíochta córais `i18n.site/api.nt` mar réamhshocrú)
- `-j, --jobs`: Uasteorainn chomhthráthachais don aistriú ar fud an chórais
- `--theirs`: Má tá marcanna coinbhleachta Git ann, tugtar tosaíocht do thaobh an chumaisc, `false` mar réamhshocrú
- `--purge`: Glan buafaire an aistriúcháin sa chomhadlann sprioc agus téigh ar scor; ní gairmtear comhéadan aistriúcháin, `false` mar réamhshocrú
- `--check`: Déan seiceáil struchtúir `.nt` roimh an aistriú; is féidir é a scipeáil le `--no-check`, `true` mar réamhshocrú
- `--plain`：Fórsaigh aschadh prógais an aistrithe líne ar líne; ar réamhshoc, athnuaíonn an teirmíneal an colún prógais go huathoibríoch, réamhshoc `false`
- `--quiet`：Díchuidigh aschadh prógais an aistrithe in am fíor, réamhshoc `false`
- `--retry`: líon na dtimthriallacha athdhéanaimh uathoibríoch nuair a theipeann ar chuid de na comhaid, `3` mar réamhshocrú

## Comhéadan ríomhchláraithe

Tá modúl gach fo-ordaithe suite in `@webc.site/cli/cmd/`. Glactar leis an bhfeidhm a onnmhairítear go réamhshocraithe le réad roghanna nó le hargóintí de réir suímh; is é ainm gach argóint foirm shnámhach na rogha comhfhreagraí ar an líne ordaithe.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, cruthaíonn sé fillteán na comhpháirte agus filleann sé a lánchonair.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, is é `comp` folamh de réir réamhshocraithe, is é `3000` an `port` réamhshocraithe, agus is é `127.0.0.1` an `host` réamhshocraithe. Filleann sé `{ web, url }`; i mód an láithreáin iomláin, cuimsíonn sé freisin an `conf` atá normalaithe.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, is é `dist/dl` an t-aschur réamhshocraithe, agus filleann sé `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, léann sé `dist/dl` agus scríobhann sé chuig `dist/pub` de réir réamhshocraithe; is é `@webc.site/ui` ainm an phacáiste, agus filleann sé `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, is é `@webc.site/ui` an foinse réamhshocraithe agus is é `src/ui` an t-aschur réamhshocraithe. Is féidir `fetchFn` a chur in ionad na n-iarratas líonra, agus sonraíonn `cdn_li` liosta na n-óstach CDN. Filleann sé `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, scanann sé `['ui']`, an mód `prod`, agus scríobhann sé `dist/i18n` de réir réamhshocraithe; filleann sé `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Nuair atá `clear` fíor, filleann sé `{ cleared }`; mura bhfuil, filleann sé toradh aistriúcháin an SDK. Glacann `on_progress(ev)` le heachtraí dul chun cinn; cuimsíonn réimsí na n-eachtraí `kind`, `done`, `total`, `hit`, `fail`, `out` agus `msg`. Onnmhairíonn an modúl `progressRender(plain, out)` freisin, a fhilleann ar aisghlao rindreála dul chun cinn.
- `cmd/site.js`: Filleann `site(cwd)` ar thasc tógála láithreáin a bhfuil aisghlao aistriúcháin agus aisghlao foilsithe comhpháirte cumraithe ann cheana; is féidir leanúint de shocrú slabhraithe agus `build()` a ghlaoch.

Tá luachanna réamhshocraithe na roghanna comhchruinnithe in `@webc.site/cli/const.js`, lena n-áirítear `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` agus `DEFAULT_RETRY`.

## Comhadail chumraíochta

### Cumraíocht tasc aistriúcháin `i18n.nt`

Agus `webc tran` á rith gan `--dir` a shonrú, aimsigh `i18n.nt` sa chomhadlann oibre:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Path nó patrún aistrithe don chomhadlann `i18n` le scanadh
- `from`: Cód teanga foinse
- `to`: Liosta cód teanga sprioc; má fhágtar ar lár é, aistrigh chuig na teangacha uile atá ar fáil

Stiúrann [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) go comhtháite cumraíocht comhéadain mhúnla `api.nt`, an tábla téarmaí `i18n.term.nt` agus an sásra buafaire aistriúcháin.

### Athróga timpeallachta uaslódála stórála oibiachta

Nuair a rithítear `webc i18n --s3`, uaslódáiltear na pacáistí teanga de réir hash an ábhair trí [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Úsáidtear `--suffix` chun cinneadh a dhéanamh an scríobhtar chuig oibiachtaí le síntiúin nó chuig oibiachtaí gan shíntiúin.
