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

Tóg comhpháirt neamhspleách gan spleáchais npm i dhá chéim, agus íoslódáil chuig an gcomhadlann sprioc:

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

### `site`

Tóg suíomh taispeána statach in-fhoilsiúcháin do chomhpháirteanna; aschuir HTML ilteangach, `/ls/<lang>.json`, pacáistí teanga léirithe neamhspleácha `/i18n/demo/<Comp>/<lang>.js` agus pacáiste foilseacháin ar líne `/c/`.

- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--site-dir`: Comhadlann foinse an tsiúmaille taispeántais, `site` mar réamhshocrú
- `--conf, -c`: Bealach chun comhad cumraíochta an tsuímh; léitear `<site-dir>/site.nt` mar rogha réamhshocraithe
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `--ext`: Forlíonadh naisc bealaigh (m.sh. `.html` nó slabhra folamh)
- `--out`: Comhadlann aschuir, `dist/site` mar réamhshocrú
- `--suffix`: Iarfhoirm ainm comhaid pacáiste teanga le hasarraithe ábhair, `.js` mar réamhshocrú
- `--s3`: Uaslódáil pacáistí teanga táirgeachta an phríomhshuímh chuig stóráil oibiachtaí trí [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); `false` mar rogha réamhshocraithe
- `--tran`: Rith aistriúchán méadaitheach `tran` sula dtógtar an suíomh (má bhíonn `i18n.nt` sa phríomhthreoraíocht, déanfar aistriúchán iomlán de réir a rialacha); `false` mar rogha réamhshocraithe
- `--preview`: Tosaigh seirbhís réamhamhairc HTTP áitiúil tar éis an tógála (lena n-áirítear cúltaca 404); `false` mar rogha réamhshocraithe
- `--port`: Port réamhamhairc áitiúil, `4173` mar réamhshocrú
- `--host`: Seoladh óstáin réamhamhairc áitiúil, `127.0.0.1` mar réamhshocrú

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

Agus `--s3` á chumasú, uaslódáil pacáistí teanga trí [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) de réir asarraithe ábhair; úsáid `--suffix` chun cinneadh a dhéanamh an scríobhtar oibiachtaí le hinfhoirmiú nó gan infhoirmiú.
