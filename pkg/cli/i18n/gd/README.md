# @webc.site/cli

`webc` inneal-linnte-ordhainn, a dhèanamh seudachadh pàirtean, sgrùdadh ùrachaidh teth, togail dà-cheum airson pàirtean eòsa neo-eisimeach, còrdadh pàirtean tro Git is ceanglaichean bog le slighe choimeasraichte, earrachadh iomairt ioma-iùil, agus togail làraich seallaidh statach.

Tha gach fo-àithne cuideachd air a às-mhalairt mar mhodul a rèir a slighe, agus faodar a ghairm gu prògramach ann an sgriobtaichean Node no Bun.

## Stàladh

Stàlaich an inneal-loidhne-àithne coitcheann (feumar [Bun](https://bun.sh/) a stàladh an toiseach):

```sh
bun i -g @webc.site/cli
```

## Cleachdadh

Cruthaich agus ro-sheall aon cho-phàirt no làrach-taisbeanaidh iomlan:

```sh
# Cruthaich co-phàirt, stoidhle, earrannan teacsa agus teampall taisbeanaidh fo ui/Alert
webc new Alert

# Tòisich frithealaiche leasachaidh làrach-taisbeanaidh na leabharlann gu lèir
webc dev

# Tòisich frithealaiche deuchainn aon phàirte
webc dev Copy
```

Togail dà-cheum pàirtean neo-eisimeach, no còrdadh pàirtean ceangailte bog bho thaigh-dàn `webc` an taighead-sinn.

```sh
# Ceum 1: Co-chuir ui/ gu co-phàirt luchdaichte-sìos a tha so-leughaidh, le slighean coimeasach agus gun eisimeileachdan npm (dist/dl)
webc dl

# Ceum 2: Bho dist/dl, cruthaich toraidhean teanna airson foillseachadh air CDN/npm, le comas import URL air-loidhne (dist/pub)
webc pub

# Clòp no ùraich ../webc anns an taighead-sinn, sguir iomradh a' phròiseict is ceangail bog pàirtean is a dheadh troimhe gu ext/webc
webc add

# Ceangail bog pàirtean sònraichte gu foirneach, no leum `git pull` is cleachd an taigh-dàn ionadail a-rìrìs
webc add Copy --no-pull
```

Eadar-theangaich agus tog an làrach taisbeanaidh no am pasgan cànan:

```sh
# Dearbh gramar .nt agus dèan eadar-theangachadh mean-fhàs tro @i18n.site/sdk
webc tran

# Coilean pacaidean cànanach gu dist/i18n a-mhàin
webc i18n

# Tog làrach taisbeanaidh neo-eisimeileach (a’ sgrìobhadh pacaid co-phàirtean air-loidhne /c/ agus pacaid chànan taisbeanaidh a thathar a’ luchdadh gu faoin a rèir co-phàirt a-mach aig an aon àm); faodar ro-shealladh ionadail a chur air bhog
webc site --preview
```

## Prìomhachain loidhne-àithne

### `new <name>`

Tha a' chiad litir a' dearbhadh seòrsa seanaill. Chan eil sreath-làraichean a tha ann mu thràth air an cur thar.

- `webc new motionCurve` a' cleachdadh ainmneachadh camal-beag, ag gineadh iontradh sgriobt ghlan `_.js` agus `i18n/<from>/README.md` le sgaoileadh air a chur air tair.
- `webc new Alert` a' cleachdadh ainmneachadh camal-mhòr, ag gineadh iontradh co-phàirte, stoidhlichean, documaid, teirm cho-phàirte agus taisbeanadh neo-eisimeileach.

- `<name>`: Prìomhachan suidheachaidh riatanach, ainm a' cho-phàirt
- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--cat`：An ainm roinne a churfar a-steach do `site/compGroup.js` (ma tha e ann an cruth camal-beag, thèid a chur fo `cat_js` gu ìomhaigh àicheil)

### `check`

A chur an gnìomh gu coitcheann sgrùdadh aonadan stoidhle, dìonair rèilean staitig a' chlàir, dearbhadh ceangal bog `ext/webc` (ma tha e an làthair, a dhearbhadh a rèir a' dhireacta pàrant `../webc/ui`), is `knip`. Ma thachras mì-thàthchall, a dh'fàgas le staid neo-nul.

### `dev [comp]`

Cuir air bhog frithealaiche leasachaidh airson deasachadh faoin aon cho-phàirt no airson an làraich taisbeanaidh.

- `[comp]`: Ainm co-phàirt roghnach; ma thèid fhàgail às, tòisichidh seirbheis taisbeanaidh na làraich gu lèir
- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--site-dir`: Raon-còd tùsail na làraich-taisbeanaidh, `site` mar àbhaist
- `--conf, -c`: Slighe do chomharrachadh a’ làraich; mar àbhaist, leugh `<site-dir>/site.nt`
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--port`: port deuchainn Web, `3000` mar bhun-roghainn
- `--host`: Seòladh a' bhun-òstair air a bheilear ag èisteachd, `127.0.0.1` mar àbhaist

### `dl`

Togail ceum 1: Co-chuir raon co-phàirtean gu raon ESM neo-eisimeileach so-leughaidh gun eisimeileachdan npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, an t-àm ruith co-roinnte `_/` agus `manifest.json`).

- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--out`: Raon-taisbeanaidh, `dist/dl` mar àbhaist
- `--tran`: Dèan eadar-theangachadh mean-fhàs `tran` mus tòisich an togail, `false` mar àbhaist

### `pub`

Togail ceum 2: Leugh dìreach an raon-taisbeanaidh `dl`, agus cruthaich pacaid fhoillseachaidh dà-shreath aig a bheil `<Comp>.js` teann sa raon-ghruaidh (CSS ann an loidhne, `svg/<hash>.js` air a sgaradh agus air a ghearradh sìos, `i18n/<Comp>/<lang>.js` ann an raon aon cho-phàirt) agus fo-raon `dl/`.

- `--dl`: Raon toraidh ceum 1, `dist/dl` mar àbhaist
- `--out`: Raon-taisbeanaidh a' phacaid fhoillseachaidh, `dist/pub` mar àbhaist
- `--name`: Ainm a' phacaid `package.json` a thèid a chruthachadh, `@webc.site/ui` mar àbhaist
- `--ver`: Sònraich àireamh dreach a' phacaid; ma thèid fhàgail às, leugh `package.json` an raoin-obrach làithrich no cleachd `0.1.0` mar gheàrr-ruigsinn

### `add [comp..]`

Clòp no slaod-adhart `webc` gu fèin-ghnàthach ann an taighead-sinn a' phròiseact-saoigr (sa chùis àbhaist: `../webc`), is às dèidh sgan còd-foinneach a' phròiseict is na seallaidhean a-steach a chaidh a chur an sàs ann an `site.nt`, ceangail bog pàirtean a dhìleagaidh is a dheadh troimhe le slighe choimeasraichte gu `ext/webc`. Nuair a tha atharrachaidhean neo-shlaodte san sgìre-obrach no nuair a tha e fo chas, cum cop ionadail is lean air le còrdadh nan ceanglaichean bog.

- `[comp..]`: arghamaid shuidheachaidh roghainneil; nuair a thèid a leigeil, sguirear fhoillseachaidhean a' phròiseict gu fèin-ghnàthach, is nuair a thèid a sonad, thèid ceanglaichean bog a thogail a rèir a' phàirt a chaidh a toirt is a dheadh troimhe
- `--ext, --out`: taighead-phrìomhachaidh nan pàirtean eachdraidh, sa chùis àbhaist: `ext/webc`
- `--from`: seòl taighead `ui` ionadail gu dìreach, leum `git clone` is `git pull`
- `--repo`: seòladh an taigh-dàn Git a thathar a' cleachdadh airson `webc` a chlòp, sa chùis àbhaist: `https://atomgit.com/anydb/webc.git`
- `--site-dir`: airson sgan còdachadh nan làraich is an taighead-fuine far a bheil seallaidhean a-steach air an cur an sàs, sa chùis àbhaist: `site`
- `--pull` / `--no-pull`: a bheir `git pull` air a dhèanamh nuair a tha taigh-dàn `webc` ann mu thràth anns an taighead-sinn, sa chùis àbhaist: `true`
- `--list`: liostaich pàirtean ceangailte bog is an t-stàit aca
- `--check`: dearbhaich a bheil ceanglaichean bog saor, mearachdach no easbhaidheach, is fàg le stàid neo-nollas nuair a tha meur ann
- `--prune`: glan ceanglaichean bog nach eil còd-foinneach a' phròiseict no dìleachaidhean troimhe a' toirt iomradh orra tuilleadh

Bidh pàirtean a bheir iomairt ioma-iùil air an cleachdadh an urra ris an `$i18n/_.js` tro chur a-steach choimeasraichte. Bidh `webc dl` a' cur an sàs fuinnse na pàirte, modulan JS inntinneach a bheir an fuinnse iomradh orra, is macro `$i18n` ann an `default.js`. Ceanglaichidh `webc add` an modhul sin is a dheadh troimhe gu fèin-ghnàthach, is cleachd `webc add '$i18n'` airson a cheangal aonaidh, is às dèidh foillsiche gu CDN, co-fhreagarrach ri `$i18n.js`.

### `site [mode]`

Cleachd `webc site app`, `webc site page` no `webc site s3` gus modh togail a thaghadh. Mura tèid gin a shònrachadh, thèid `page` a thogail. Taobh a-staigh an stòrais, faodar `bun site` a chleachdadh an àite `webc site`.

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

- Tha `app` freagarrach do WebView air fòn-làimhe. Cleachdaidh an t-atharachan slighe-ràtaich den t-seòrsa `#/zh/doc/dev`. Thèid dàta nan duilleagan, taisbeanaidhean, eintitis agus eisimeileachdan còd uile a chur a-steach dha aon JS. Thèid stoidlichean a chur a-steach ris a' phacaid agus cleachdaidh e clò an t-siostaim. Cumaidh an aplacadh fhathast airson eadar-aghaidhean gnìomhachais a thoirt seachad.
- `page` a stèidheachadh an `page/` gu lèir sa rathaid bun-stàis. Feumaidh an seirbheiseach `/zh/doc/dev` a mhàpa gu `/zh/doc/dev.html`. Luchdaich JSON air iarrtas airson stàlaidhean taobh a-staigh an làraich. Glèidh 404, RSS, mapa làraich, ìomhaighean agus pacaig choid chomharran `/c/`.
- `s3` dìreach air a thogail ann an cuimhne. Bidh ainm-sgìre nan goireasan a’ solarachadh goireasan has agus susbaint `<hash>.md`; bidh am prìomh làrach a’ solarachadh duilleagan-lìn, clàran-innse agus mapaichean-làraich. Feumaidh ainm-sgìre nan goireasan leigeil leis a’ phrìomh làrach leughadh thar sgìrean. Cleachdaidh an duilleag-dhachaigh `index.html`; airson duilleagan eile, cleachdaidh iad iuchraichean oibseact mar `zh` agus `zh/doc/dev` gu dìreach. Bidh an seann cheangal `/zh/` a’ tionndadh le 301 gu `/zh`, agus cumaidh e air na paramadairean ceiste.

Foillsichidh an dà mhodh air-loidhne [llms.txt](https://llmstxt.org/) agus `sitemap.xml` ann am bun-cheap na làraich. Taghaidh an modail a' chànan bho `/llms.txt`, an uair sin lorgaidh e an prìomh-theachd Markdown co-fhreagarrach bho `/zh/llms.txt`. Chan fheum innealan-luirg ach `/sitemap.xml` a chur a-steach; liostaidh e na pìosan gzip airson gach cànan. Tha seòladh prìomh-theachd `page` coltach ri `/zh/doc/dev.md`, agus tha seòladh prìomh-theachd `s3` air a dhèanamh suas de `s3.prefix` agus ainm an fhaidhle. Dèan cinnteach gun urrainn an prìomh-theachd a leughadh gu poblach.

Sgrìobh na roghainnean sgaoilidh ann an `site/site.nt`, far a bheil `url` air a chleachdadh airson slighean riatanach agus ceanglaichean absaloideach san innleag a ghineadh.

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

- Sonaichidh `out` an t-àite-tùis a-mach do `page` agus `app`. Sonaichidh `from` an cànain tùs air a cleachdar nuair a sganar duilleagan agus a nìthear eisteanas.
- `lang.default` is an càhan a thathar a' cleachdadh nuarach cànan an neach-tadhail nach eil a' freagairt，àbhaisteach `en`，feumaidh e a bhith na chànan a tha an làrach a' gabhail；`lang.order` a' sealltainn òrdugh prìomhachd an taisg-luaidh chànan。
- Nuair nach eil eadar-theangachadh ann, nach eil e toinn, no air a chomharrachadh mar thras-chur, airson duilleag air a fhoillseachadh, liostaidh an togalach gach nì a tha a dhìth aig aon àm, agus glèidh e an rathaid sgaoilidh a bha ann roimhe.
- Sònrachaidh `page.prefix` slighe nan goireasan, le `/a/` mar bhunaiteach. Ma thèid a atharrachadh gu `/static/`, sgrìobhaidh e na goireasan gu `page/static/` cuideachd.
- Cuir ainm-earrann agus slighe nan goireasan neo-eisimeileach a-steach do `s3.prefix`. Cuir an t-ainm-earrann san eisimpleir an àite mus foillsichear. Ma chuirear `s3.extensionless` gu `false`, cumaidh e crìochan tùsail nam faidhleachan de gach seòrsa.
- Faodaidh `page` `cdn_out` a shuidheachadh gus àite-tùis a-mach fa leth do ghoireasan a shònrachadh. Nìthear mìneachadh air na h-àiteachan a-mhach gu h-iomraid ris an t-seòrsa-obrachaidh, agus glanar iad nuair a nìthear togail. Cleachd seòrsa fa leth.
- Ma shuidhichir `tran: true` aig a' mhullach, nìthear eisteanas-inchreimeadach a ruith mus tèid togail ionadail. Ann am modh S3, nìthear leughadh air eisteanis ann an cruth a th' ann a-mhàin.

Tha `publish.js` is `site.nt` anns an aon fhadsa, air an luchdachadh aig ùine togail. Leigidh an eisimpleir gu h-ìosal le Page na h-eisimeileachdan a phacad, agus le S3 dreach sònraichte de `lang` a luchdachadh bho jsDelivr. Ma chleachdas Page an aon mhapadh cuideachd, cuir `page: { importmap }` ris an oibseact easporta.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Faodaidh iuchraichean `importmap` modalan a mheasadh gu mionaideach, no ro-ràitean phacaid le `/` aig an deireadh a chleachdadh gus fo-slighean a mheasadh. Feumaidh luachan nam mapadh ro-ràite crìochnachadh le `/` cuideachd. Mura tèid mapadh a shònrachadh, thèid eisimeileachdan ionadail a phacadh. Thèid eisimeileachdan App a phacadh an-còmhnaidh.
- Anns an `publish.js`, rèitich `s3.publish(assets, pages)`. Bidh am buildair a' cruinneachadh a' chlàir-iomláin sa chuimhne, a' feitheamh ris an ath-ghairm foillseachaidh crìochnachadh. Tha an dà bhuidheann de nithean air an t-slighe mar iuchair, agus `[Buffer, seòrsa MIME]` mar luach. Mura h-eil ath-ghairm foillseachaidh air a rèiteachadh, cha buildar ach.
- Bidh S3 a' gineadh agus a' teannachadh HTML a rèir cànain. Bidh na duilleagan a' luchdachadh stoidhlichean, mapaichean in-mhalairt agus sgrioptaichean gnìomhachais tro `/B.js` stèidhichte. Tha ceanglaichean ioma-chànain air an sgrìobhadh dhan mhapa-làraich.
- Nuair a nì thu foillseachadh, suidhich `Content-Type` a rèir sheòrsa oibhir. Cuir ruidseachan hash an toiseach. Aig a' chiad cheangal, sgrìobh `B.js` an toiseach, an uair sin sgrìobh duilleagan àbhaisteach agus a' chiad dhuilleag. Ann an foillseachaidhean a leanas, atharraich `B.js` às deidh a' chiad dhuilleag. Cuir `Cache-Control: no-store` air `/B.js`, agus leig dhan CDN agus an treud seirbheise càchadh a dh'fhalbh.
- Bidh `webc site s3 --preview` a' toirt seachad duilleagan agus goireasan statach gu dìreach bhon chuimhne, a' seachnadh an ath-ghairm foillseachaidh. Ach a-mhàin an t-slighe fhreumhach, bidh seòlaidhean le slais aig an deireadh a' gluasad le 301 gu seòlaidhean gun slais aig an deireadh, agus a' gleidheadh nam paramadairean ceiste.
- Thig ainm nan goireas bho hash an t-susbaint dheireannaich. Bidh an togair an toiseach a' dèiligeadh ris na faidhleachan air an toirt iomradh orra, an uair sin ag ath-sgrìobhadh nan iomraidhean agus a' tomhas hash nam faidhleachan aig an ìre os cionn. Nuair a chruthaicheas blocaichean cearcall, fàilligidh an togail agus liostaichidh e an t-slabhraidh iomraidh.

```sh
webc site app
webc site page --preview
webc site s3
```

- Cleachd `--conf` no `-c` gus faidhle rèiteachaidh an làraich a shònrachadh; leughaidh e `site/site.nt` mar bhunaiteach.
- Tha `--preview` a' tòiseachadh seirbheis ro-sheallaidh às dèidh togail, le `preview.host` agus `preview.port` a' dearbhadh an t-àrais cluaiseachaidh.

### `i18n`

Sganaich a h-uile eintiteas teacsa co-phàirt san raon, co-chuir agus cruthaich pasganan cànanach mean-fhàs a rèir mhodul co-phàirt no cinneasachaidh le hasaig an t-susbaint.

- `--dir`: Sreath de raointean sganaidh, `['ui']` mar àbhaist
- `--from`: Còd a' chànain thùsail gheàrr-ruigsinn, `zh` mar àbhaist
- `--mode`: Modh a' cho-chuir, a' toirt taic do `prod` agus `dev`, `prod` mar àbhaist
- `--suffix`: Iarfhacal ainm faidhle a' phacaid chinneasachaidh; ma thèid a shuidheachadh mar shreang fholamh, thèid ainm hasaig lom a chur a-mach, `.js` mar àbhaist
- `--out`: Raon-taisbeanaidh ionadail, `dist/i18n` mar àbhaist
- `--s3`: Uasluchdaich pasganan cànanach cinneasachaidh gu stòradh oibseact agus sgrìobh an ceangal a thill ann an `lang_map`, `false` mar àbhaist
- `--tran`: Gairm `tran` gus eintiteasan teacsa eadar-theangachadh mus tòisich an co-chur, `false` mar àbhaist
- `--include-demo`: Am bu chòir eintiteasan teacsa san raon `demo` a ghabhail a-steach, `false` mar àbhaist

### `tran`

An toiseach, cleachd [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) gus gramar `.nt` aon-shreath agus caochladairean in-ghabhail a dhearbhadh, agus an uair sin gairm [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) gus eintiteasan teacsa agus sgrìobhainnean eadar-theangachadh.

- `--dir`: Sreath de raointean ri eadar-theangachadh; ma tha e falamh agus ma tha `i18n.nt` ann, thèid a chur an gnìomh a rèir riaghailtean an fhaidhle rèiteachaidh
- `-c, --conf`: Sònraich slighe an fhaidhle rèiteachaidh gnìomh
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `-t, --to`: Sònraich sreath de chòdan cànanan targaid, a' toirt taic do sgaradh le cromagan no suidheachadh a-rithist
- `--api-conf`: Slighe an fhaidhle rèiteachaidh eadar-aghaidh nam modail (leugh `I18N_API_CONF` no raon rèiteachaidh an t-siostaim `i18n.site/api.nt` mar àbhaist)
- `-j, --jobs`: Crìoch choitcheann eadar-theangachaidh co-shìmileach
- `--theirs`: Nuair a tha comharran còmhstri Git ann, cleachd an taobh a chaidh a cho-leaghadh an toiseach, `false` mar àbhaist
- `--purge`: Falamhaich tasgadh eadar-theangachaidh an raoin-targaid agus falbh, gun eadar-aghaidh eadar-theangachaidh iarraidh, `false` mar àbhaist
- `--check`: Dèan dearbhadh structair `.nt` mus tèid eadar-theangachadh; faodar a leum le `--no-check`, `true` mar àbhaist
- `--plain`: Cuir air adhartas eadar-theangaileadh a' toirt a-mach air gach loidhne; gu àbhaist, nì an teirminal ùrachadh fèin-ghluaiseach air a' bhar adhartais, àbhaist `false`
- `--quiet`: Dùin toirt a-mach adhartais eadar-theangaileadh ùine-fhìor, àbhaist `false`
- `--retry`: Àireamh nan cuairtean ath-dheuchainn fèin-obrachail nuair a dh’fhàilligeas cuid de fhaidhlichean, `3` mar àbhaist

## Eadar-aghaidh prògramaidh

Tha modailean nan fo-òrdughan suidhichte ann an `@webc.site/cli/cmd/`. Gabhaidh na gnìomhan a tha mar àbhaist air an às-mhalairt obair roghainnean no paramadairean a rèir àite; 's e foirm shnàgail na roghainne clàr-ama a th' ann an ainmean nam paramadairean.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` Cruthaicheas e pasgan co-phàirt agus tilleas e slighe iomlan a' phasgain.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, le `comp` falamh mar àbhaist, `port` mar `3000`, agus `host` mar `127.0.0.1`. A' tilleadh `{ web, url }`, ann am modh làn-làraich còmhla ri `conf` air a ghliùrachadh.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` Mar àbhaist, sgrìobhas e gu `dist/dl`; tilleas e `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` Mar àbhaist, leughas e bho `dist/dl` agus sgrìobhas e gu `dist/pub`; is e `@webc.site/ui` ainm a' phacaid. Tilleas e `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, clòp no slaod taigh-dàn `webc` an taighead-sinn is ceangail bog pàirtean is dìleachaidhean troimhe le slighe choimeasraichte, a' tilleadh `{ created, skipped, repo, action }`; às dèidh sin, foillseachadh `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` is cunbhalachd stàite `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` Mar àbhaist, sganaidh e `['ui']`, cleachdaidh e am modh `prod`, agus sgrìobhas e gu `dist/i18n`; tilleas e `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })` Ma tha `clear` fìor, tilleas e `{ cleared }`; air an làimh eile, tilleas e toradh eadar-theangachaidh an SDK. Gabhaidh `on_progress(ev)` tachartasan adhartais; nam fèithan an t-suidheachaidh, tha `kind`, `done`, `total`, `hit`, `fail`, `out` agus `msg` ann. Tha am modail a' às-mhalairt `progressRender(plain, out)` cuideachd, a thilleas ais-tharraing airson adhartas a thaisbeanadh.
- `cmd/site.js`：`site(cwd)` a' tilleadh gnìomh togail làrach le call-back eadar-theangaich is call-back foillseachaidh co-phàirtean air an rèiteachadh mu thràth; faodar leantainn le socraichte sreathach is gairm `build()`。

Tha luachan sa chùis àbhaist nan roghainnean cruinneachadh ann an `@webc.site/cli/const.js`, a' gabhail a-steach `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` is `DEFAULT_RETRY`.

## Faidhle rèiteachaidh

### Rèiteachadh gnìomh eadar-theangachaidh `i18n.nt`

Nuair a ruiththear `webc tran` gun `--dir` a shònrachadh, lorgar `i18n.nt` anns an raon-obrach:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Slighe no pàtran eadar-aghaidh airson an raoin `i18n` ri sganadh
- `from`: Còd a' chànain thùsail
- `to`: Liosta de chòdan cànanan targaid; ma thèid fhàgail às, thèid eadar-theangachadh gu gach cànan a tha a' faighinn taic

Tha rèiteachadh eadar-aghaidh nam modail `api.nt`, a' bhriathrachas `i18n.term.nt` agus an siostam tasgaidh eadar-theangachaidh air an stiùireadh gu coitcheann le [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Caochladairean àrainneachd airson uasluchdadh gu stòradh oibseact

Nuair a chuirear `webc i18n --s3` an gnìomh, thèid pacaidhean cànanach a luchdadh suas a rèir hash na susbaint tro [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Cleachd `--suffix` gus dearbhadh an tèid an sgrìobhadh mar nì le leudachan no mar nì gun leudachan.
