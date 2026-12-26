# @webc.site/cli

Uirlis chomhanda `webc`, atá freagrach as giniúint scáfaí comhpháirte, láithriú nuashruthaithe teo, tógáil dhá-theagmhas comhpháirteanna Web neamhspleácha, sioncronú comhpháirte bunaithe ar Git agus nascanna bogta bealaigh choibheasta, cóipeáil aistriúcháin ilteangacha agus tógáil stáisiún taispeána staiticiúil.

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

Tógáil comhpháirte neamhspleácha i ndá theagmhas, nó sioncronaigh comhpháirte nasc bogta ó répoirte `webc` sa chuid mhúinte.

```sh
# Céim 1: Comhdhlúthaigh ui/ ina chomhpháirt in-íoslódáilte inléite, le paistí coibhneasta agus gan spleáchais npm (dist/dl)
webc dl

# Céim 2: As dist/dl, cruthaigh táirgí comhbhrúite atá oiriúnach do fhoilsiú CDN/npm agus in-íoslódáilte ar líne trí URL (dist/pub)
webc pub

# Clónáil nó nuashraigh ../webc sa chuid mhúinte, scánaigh tagairtí an phrógama agus nasc bogta na comhpháirte agus a spleacsaí indíreacha go ext/webc
webc add

# Nasc bogta comhpháirte sonraithe go soiléir, nó seas caill git pull agus aillseáil an répoirte áitiúil
webc add Copy --no-pull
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

Is é an chéad litir a chinneann cineál an ghréineáin. Ní athscríobhtar comhthaid atá ann cheana.

- Úsáideann `webc new motionCurve` ainmniú camelCase, agus gineann sé ionad rith scriopta amháin `_.js` agus `i18n/<from>/README.md` faoi dheacú.
- Úsáideann `webc new Alert` ainmniú PascalCase, agus gineann sé ionad rith comhpháirte, stíleanna, doiciméad, téarma comhpháirte agus taispeáint neamhspleách.

- `<name>`: Paraiméadar suímh riachtanach, ainm an chomhpháirt
- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `--cat`: Scríobhann an t-ainm catagóir isteach i `site/compGroup.js` (cás cam íocht; sainaitheanta go `cat_js` de ghnáth)

### `check`

Rithe aonair: seiceáil aonaid stíle, cosaint speiceas statacha an áthair, dearbhú nasc siombail `ext/webc` (nuair atá i láthair, de aghaidh an chomhadláir tuisceach `../webc/ui`), agus `knip`. Ar earráid, d'éireann as le codán stádais neamh-nialasach.

### `dev [comp]`

Tosaigh freastalaí forbartha do dheighilt iargúlaithe comhpháirt aonair nó do shuíomh taispeána.

- `[comp]`: Ainm comhpháirte roghnach; má fhágtar ar lár é, tosaítear seirbhís taispeántais an tsiúmaille iomláin
- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--site-dir`: Comhadlann foinse an tsiúmaille taispeántais, `site` mar réamhshocrú
- `--conf, -c`: Bealach chun comhad cumraíochta an tsuímh; léitear `<site-dir>/site.nt` mar rogha réamhshocraithe
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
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

### `add [comp..]`

Sa chuid mhúinte phrógam ósta, athchúrsáiltear nó tarraingtear go tapa `webc` go huathoibríneach (réamhshocrú `../webc`), agus tar éis scanáil a dhéanamh ar fhoinse an phrógama agus ar na hamharcanna insteáite atá cumasaithe i `site.nt`, nascann sé bogta na comhpháirte riachtanacha agus a spleacsaí indíreacha le bealach coibhneasta go `ext/webc`. Nuair atá athruithe gan sheoladh sa spás oibre nó nuair atá as líne, coinnítear an cóip áitiúil agus leanfar ar aghaidh le sioncronú na nasc bogta.

- `[comp..]`：paraiméad suímh roghnach; nuair a chuirtear isteach, scanáiltear tagairtí an phrógama go huathoibríneach; nuair a chomhshocraítear, cuirtear nasc bogta i bhfeidhm de réir na comhpháirte tugtha agus a spleacsaí indíreacha
- `--ext, --out`：eangar seachtraigh na gcomhpháirte sprioc, réamhshocrú `ext/webc`
- `--from`：sonraigh eangar `ui` áitiúil go díreach, seas caill `git clone` agus `git pull`
- `--repo`：seoladhair répoirte Git a úsáidtear nuair a dhéanann tú `webc` a chlóineáil, réamhshocrú `https://atomgit.com/anydb/webc.git`
- `--site-dir`：úsáidtear chun cumraíocht stáisiún agus eangar ionada na n-amharcanna insteáite cumasaithe a shканáil, réamhshocrú `site`
- `--pull` / `--no-pull`：an déanfar `git pull` nuair atá répoirte `webc` ann cheana san eangar mhúinte, réamhshocrú `true`
- `--list`：liostaigh comhpháirteanna a nascadh go bogta cheana agus a n-stádas
- `--check`：seinn an bhfuil nasc bogta calach, mícheart nó coinbhleachta ann, agus scoir le stádas neamh-nialasach ar bhréag
- `--prune`：glan na nasc bogta nach ndéanann an foinse phrógama ná spleacsaí indíreacha tagairt dó tuilleadh

Níonn comhpháirteanna a úsáideann ilteangas spleacsaí trí importál coibhneasta ar `$i18n/_.js`. Coinníonn `webc dl` comhartha ionaid na comhpháirte, modúin tacaíochta JS a thagann an ionada tagairt ar, agus an macra `$i18n` i `default.js`. Nascann `webc add` go huathoibríneach an modún sin agus a spleacsaí indíreacha; nuair a nascann tú é go seachanta, úsáid `webc add '$i18n'`; tar éis scoilte chuig CDN, oighríonn sé `$i18n.js`.

### `site [mode]`

Roghnaigh modh tógála le `webc site app`, `webc site page` nó `webc site s3`. Má ghearraítear, tógtar `page`. I bhfardal, is féidir `bun site` a úsáid in áit `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- Oiriúnach `app` do WebView soghluaiste. Úsáidtear rúitílí den fhoirm `#/zh/doc/dev` mar phointe iontrála. Comhthátháitear sonraí leathanaigh, léirithe, eintitis agus spleáchais chóid go léir in aon chomhad JS amháin. Iontáthraítear stíleanna sa phacáiste agus úsáidtear clónna córais. Soláthraíonn an feidhmchlár na comhéadan gnó fós.
- `page` Cuirtear an `page/` iomlán in áit bhun an láithreáin. Caithfidh an freastalaí slí `/zh/doc/dev` a mhapáil go `/zh/doc/dev.html`. Luchtaítear JSON de réir riachtanais do theachtaí laistigh den láithreán. Coinnítear 404, RSS, léarscáil an láithreáin, deilbhíní agus pacáistí comhpháirteacha `/c/`.
- Ní thógtar `s3` ach san cuimhne amháin. Soláthraíonn an domain acmhainní na hacmhainní hashaithe agus ábhar `<hash>.md`, agus soláthraíonn an príomhláithreán leathanaigh lár, innéacs agus léarscáil láithreáin. Caithfeadh an domain acmhainní cead a thabhairt don phríomhláithreán léamh idir-domain a dhéanamh. Úsáideann an chéad leathanach `index.html`, agus na leathanaigh eile eochairí eanga díreacha amhail `zh`, `zh/doc/dev`. Treoraíonn an nasc aibí `/zh/` le treoisce 301 chuig `/zh`, ag coimeád na paraiméadaí ceist.

Scaoileoidh an dá mhód ar líne [llms.txt](https://llmstxt.org/) agus `sitemap.xml` amach sa bhfréamhchatalóg an tsuímh. Rogha teanga déanfaidh an múnla ó `/llms.txt`, ansin a fháil an t-ábhar Markdown comhfhreagairt ó `/zh/llms.txt`. Níl gá do chuardaithe ach `/sitemap.xml` a chur isteach; liostóidh sé slodaí gzip do gach teanga. Beidh seoladh ábhar `page` de shléim `/zh/doc/dev.md`, agus déantar seoladh ábhar `s3` as `s3.prefix` agus ainm an chomhaid. Cinntigh gur féidir an t-ábhar a léamh go poiblichte.

Sreabhair socruithe folaithe isteach i `site/site.nt`, áit a n-úsáidtear `url` chun seoltaí normachta agus naisc iomlána sa réamhshonraí a ghiniúint.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- Sainíonn `out` an treoraíl bhunachar aschuir do `page` agus `app`. Sainíonn `from` an teanga bhunaidh a úsáidtear agus leathanaigh á scanadh agus á dtrasnú.
- Is í `lang.default` an teanga a úsáidtear nuair nach bhfuil teanga an cuairteora ag baint amach, réamhshocraithe go `en`; caithfidh a bheith ina teanga a thacaíonn an láithreán léi; sainaithníonn `lang.order` ordú na gcinní teanga.
- Nuair atá aistriúchán leathair foilsithe ar mheas, folamh, nó marcáilte mar dhraeacht, liostóidh an tógáil gach míll amach ag an am céanna agus coinníonn sí an tag phoiblíochta roimhe.
- Sonraíonn `page.prefix` bealach na n-acmhainní; is é `/a/` an réamhshocrú. Má athraítear go `/static/` é, scríobhtar na hacmhainní freisin chuig `page/static/`.
- Cuir an t-ainm fearainn agus an bealach acmhainní neamhspleácha isteach in `s3.prefix`. Ina ionad an t-ainm fearainn sampla sula bhfoilseofar. Má shocraítear `s3.extensionless` ar `false`, coinnítear na sínteanna bunaidh ag comhaid de gach cineál.
- Is féidir `cdn_out` a shocrú in `page` chun treoraíl aschuir acmhainní ar leith a shainiú. Déantar an treoraíl aschuir a pharsáil i gcomparáid leis an gceatharlach oibre; glantar í le linn an tógála, mar sin úsáid treoraíl ar leith.
- Trí `tran: true` a shocrú ag an leibhéal barr, féadfar an trasnú méadaitheach a rith sula dtógtar go háitiúil. Sa mhód S3, ní léitear ach na traslitreachtaí atá ann cheana.

Tá `publish.js` agus `site.nt` suite sa chomhad céanna, agus lódáiltear iad le linn an tógála. Ceadaíonn an sampla thíos do Page na spleáchais a phacáil agus do S3 leagan ar leith de `lang` a lódáil ó jsDelivr. Má úsáideann Page an mapáil chéanna freisin, cuir `page: { importmap }` leis san oibiacht eascairthe.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Is féidir le heochracha `importmap` modúil a mheaitseáil go beacht, nó roicinn pacáiste a chríochnaíonn le `/` a úsáid chun bealaí fo-threallacha a mheaitseáil. Caithfidh luachanna na mapálacha roicinn críochnú le `/` freisin. Má ghearraítear an mhapáil, úsáidtear pacáistiú spleáchas áitiúil. Pacáistíonn App na spleáchais i gcónaí.
- I `publish.js`, socraítear `s3.publish(assets, pages)`. Bailíonn an tógálaí an leabharlíosta iomlán sa chuí, ag fanacht go gcomhlánófar an ghairm ar ais foilsithe. Úsáidtear slí mar eochair do ghrúpa ealaíon ar bith, le luach `[Buffer, cineál MIME]`. Mura socraítear an ghairm ar ais, ní dhéanann sé ach tógáil.
- Gineann S3 HTML de réir teanga agus brúnn é. Luchtaíonn leathanaigh stíleanna, léarscáil ionchuir agus scripteanna gnó trí `/B.js` seasta. Scríobhtar nascanna ilteangacha i léarscáil shuíon.
- Nuair a fhoilsítear, socraigh `Content-Type` de réir cineál an réimse. Lódáil na réimisí hashaithe ar dtús. Ag an gcéad nasc, scríobh `B.js` ar dtús, ansin na leathanaigh ghineálta agus an leathanach ba. I dfoilsíochtaí ina dhiaidh sin, athraigh `B.js` tar éis an leathanaigh ba. Socraigh `Cache-Control: no-store` do `/B.js` agus lig do CDN agus do oibreoirí seirbhíse an t-acharn a thrasnú.
- Soláthraíonn `webc site s3 --preview` leathanaigh agus acmhainní statacha go díreach ón gcuimhne, ag seachaint na gairme ar ais foilsithe. Seachas an cosán fhréamha, athdhíreachtar slínte le slais dheireanach go 301 chuig slínte gan slais dheireanach, ag coimhiadú paraiméid iarrata.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, réamhshocrú `comp` folamh, `port` `3000`, `host` `127.0.0.1`. Filleann sé `{ web, url }`, agus san mhód láithreáin iomláine, áirítear `conf` normalaithe freisin.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, is é `dist/dl` an t-aschur réamhshocraithe, agus filleann sé `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, léann sé `dist/dl` agus scríobhann sé chuig `dist/pub` de réir réamhshocraithe; is é `@webc.site/ui` ainm an phacáiste, agus filleann sé `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`：`add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`，clónáil nó tarraing répoirte `webc` sa chuid mhúinte agus nasc bogta comhpháirte agus spleacsaí indíreacha le bealach coibhneasta, ar a dtugann sé `{ created, skipped, repo, action }`; aschurann sé freisin `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` agus tairisigh stádais `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, scanann sé `['ui']`, an mód `prod`, agus scríobhann sé `dist/i18n` de réir réamhshocraithe; filleann sé `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Nuair atá `clear` fíor, filleann sé `{ cleared }`; mura bhfuil, filleann sé toradh aistriúcháin an SDK. Glacann `on_progress(ev)` le heachtraí dul chun cinn; cuimsíonn réimsí na n-eachtraí `kind`, `done`, `total`, `hit`, `fail`, `out` agus `msg`. Onnmhairíonn an modúl `progressRender(plain, out)` freisin, a fhilleann ar aisghlao rindreála dul chun cinn.
- `cmd/site.js`: Filleann `site(cwd)` ar thasc tógála láithreáin a bhfuil aisghlao aistriúcháin agus aisghlao foilsithe comhpháirte cumraithe ann cheana; is féidir leanúint de shocrú slabhraithe agus `build()` a ghlaoch.

Tá réamhshocruithe na roghanna lárshroichte i `@webc.site/cli/const.js`, comhcheangailte le `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` agus `DEFAULT_RETRY`.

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
