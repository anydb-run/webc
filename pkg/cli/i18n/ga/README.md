# @webc.site/cli

Uirlis líne-ordaithe `webc`, atá freagrach as frámaíochtaí comhpháirteanna a chruthú, deiseadh nuashonraithe te a dhéanamh, comhpháirteanna neamhspleácha Gréasáin a thógáil i dhá chéim, comhpháirteanna gan npm a íoslódáil agus a shuiteáil, aistriú agus comhdhlúthú ilteangachas, agus pacáistiú táirgeachta do Ghréasán agus Lynx.

Allmhairítear gach fo-ordú mar mhodúl ag an bpath ag an am céanna, agus is féidir iad a ghairm go ríomhchláraithe i scriptí Node nó Bun.

## Suiteáil

Suiteáil an t-uirlis líne-ordaithe uilíoch (ní mór [Bun](https://bun.sh/) a shuiteáil ar dtús):

```sh
bun i -g @webc.site/cli
```

## Úsáid

Cruthaigh agus réamhamharc ar chomhpháirt aonair nó ar shuíomh iomlán taispeántais:

```sh
# Cruthaigh comhpháirt, stíleanna, eintitis agus teimpléad réamhamhairc faoi ui/Alert
webc new Alert

# Tosaigh freastalaí forbartha an tsiúmaille taispeántais iomláin
webc dev

# Tosaigh freastalaí deiseadh comhpháirte aonair, in éineacht le seirbhís bunaidh Lynx agus coimeádán deisce
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Aistrigh agus tóg an t-iomlán suíomh nó an t-iarratas dhá phlátfórm:

```sh
# Seiceáil sintacs .nt agus déan aistriú inchomhshó trí @i18n.site/sdk
webc tran

# Comhdhlúthaigh pacáistí teanga dhá phlátfórm amháin chuig dist/i18n
webc i18n --target all

# Comhdhlúthaigh pacáistí teanga agus tóg táirgí táirgeachta do Ghréasán agus Lynx
webc build --target all

# Tóg suíomh taispeántais neamhspleách (agus pacáistí comhpháirteanna ar líne /c/ á n-aschur ag an am céanna); is féidir seirbhís réamhamhairc áitiúil a thosú freisin
webc site --preview
```

## Paraiméadair líne-ordaithe

### `new <name>`

Cruthaigh frámaíocht chomhpháirteanna feidhmeach glan faoi chomhadlann chomhpháirteanna shonraithe.

- `<name>`: Paraiméadar suímh riachtanach, ainm an chomhpháirt
- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú

### `dev [comp]`

Tosaigh freastalaí forbartha do chomhpháirt aonair nó do shuíomh iomlán taispeántais.

- `[comp]`: Ainm comhpháirte roghnach; má fhágtar ar lár é, tosaítear seirbhís taispeántais an tsiúmaille iomláin
- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `--port`: Port deiseadh Gréasáin, `3000` mar réamhshocrú (úsáideann seirbhís Lynx `port + 1`)
- `--host`: Seoladh óstáin éisteachta, `127.0.0.1` mar réamhshocrú
- `--lynx`: Tosaigh freastalaí forbartha comhdhlúthaithe Lynx agus an cainéal nuashonraithe uathoibríoch `/_webc_reload` ag an am céanna, `false` mar réamhshocrú
- `--desktop`: Cumasaigh deiseadh Lynx agus tosaigh óstach deiseadh deisce `desktop/lynxtron`, `false` mar réamhshocrú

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
- `--from`: Foinse an chomhpháirt; tacaítear le hainm pacáiste npm, comhadlann áitiúil nó seoladh iargúlta HTTP, `@webc.site/ui` mar réamhshocrú
- `-o, --out`: Comhadlann sprioc scríbhneoireachta, `src/ui` mar réamhshocrú
- `--lang`: Liosta cód teanga le híoslódáil (coinnítear an teanga foinse i gcónaí; má fhágtar ar lár é, íoslódáiltear na teangacha uile atá ar fáil)
- `--force`: Sáraigh go héigeantach má tá comhaid áitiúla a athraíodh go lámhaigh ann, `false` mar réamhshocrú

### `site`

Tóg suíomh taispeántais comhpháirteanna statach in-fhoilsithe; ascuir liosta JSON comhpháirteanna agus doiciméid Markdown faoi gach teanga, agus cuir pacáistí foilsithe neamhspleácha ar fáil faoi `/c/` (lena n-áirítear `/c/dl/`).

- `--ui-dir`: Bunchomhadlann leabharlainne comhpháirteanna, `ui` mar réamhshocrú
- `--site-dir`: Comhadlann foinse an tsiúmaille taispeántais, `site` mar réamhshocrú
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `--out`: Comhadlann aschuir, `dist/site` mar réamhshocrú
- `--suffix`: Iarfhoirm ainm comhaid pacáiste teanga le hasarraithe ábhair, `.js` mar réamhshocrú
- `--s3`: Uaslódáil pacáistí teanga táirgeachta chuig stóráil oibiachta trí [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), `false` mar réamhshocrú
- `--tran`: Rith `tran` chun aistriú inchomhshó a dhéanamh roimh an dtógáil, `false` mar réamhshocrú
- `--preview`: Tosaigh seirbhís réamhamhairc HTTP áitiúil tar éis an tógála (lena n-áirítear cúltaca SPA), `false` mar réamhshocrú
- `--port`: Port réamhamhairc áitiúil, `4173` mar réamhshocrú
- `--host`: Seoladh óstáin réamhamhairc áitiúil, `127.0.0.1` mar réamhshocrú

### `i18n`

Scánnaigh gach eintitis chomhpháirte sa chomhadlann, agus comhdhlúthaigh pacáistí teanga a bhailítear de réir mhodúl comhpháirte i modh forbartha nó de réir asarraithe ábhair i modh táirgeachta.

- `--dir`: Array comhadlannacha le scanadh, `['ui']` mar réamhshocrú
- `--from`: Cód teanga foinse cúltaca, `zh` mar réamhshocrú
- `--target`: Sprioc chomhdhlúthaithe, tacaítear le `web`, `lynx` nó `all`, `web` mar réamhshocrú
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

### `build`

Rith comhdhlúthú pacáistí teanga táirgeachta, athsholáthar crann sintacs abstracht `$i18n` agus tógáil dhá phlátfórm le Rsbuild.

- `--entry`: Path an chomhaid iontrála; má fhágtar ar lár é, aimsítear go huathoibríoch `demo/_.js` nó `_.js` sa chéad chomhpháirt
- `--dir`: Array comhadlannacha le scanadh, `['ui']` mar réamhshocrú
- `--from`: Cód teanga foinse, `zh` mar réamhshocrú
- `--target`: Sprioc tógála, tacaítear le `web`, `lynx` nó `all`, `web` mar réamhshocrú
- `--suffix`: Iarfhoirm pacáiste teanga táirgeachta, `.js` mar réamhshocrú
- `--out`: Bunchomhadlann aschuir, `dist` mar réamhshocrú
- `--s3`: Uaslódáil pacáistí teanga chuig stóráil oibiachta agus cuir na URLanna ar líne isteach sa chumraíocht iontrála, `false` mar réamhshocrú
- `--tran`: Rith `tran` go huathoibríoch roimh an dtógáil, `false` mar réamhshocrú
- `--desktop`: Tóg táirgí Lynx go comhuaineach agus cóipeáil `main.lynx.bundle` chuig `desktop/lynxtron`, `false` mar réamhshocrú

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
