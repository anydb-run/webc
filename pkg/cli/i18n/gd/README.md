# @webc.site/cli

Uirlis loidhne-àithne `webc`, a tha os cionn cruthachadh sgèilean co-phàirtean, deasachadh le ùrachadh teirmeach, togail cho-phàirtean Web neo-eisimeileach ann an dà cheum, luchdadh sìos is stàladh co-phàirtean gun npm, eadar-theangachadh is co-chur ioma-chànanach, agus togail làraichean taisbeanaidh statach.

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

Ruit `webc add api` gus rèiteachadh bunaiteach a stàladh airson iarrtasan làraich, còdan dearbhaidh agus taisgealaichean-logaidh. Cumaidh gach modail a ghabhas pàirt san toiseachadh a `default.js` fhèin; às dèidh atharrachaidhean ionadail, cumaidh stàladh a-rithist na h-atharrachaidhean sin. Cleachdaidh `--force` na h-atharrachaidhean ionadail a chur an àite. Faic [Tòiseachadh an làraich gu lèir](https://webc.site/zh/ui/api) airson mion-fhiosrachaidh.

Thog co-phàirtean neo-eisimeileach ann an dà cheum agus luchdaich iad sìos dhan t-eadaran targaid.

```sh
# Ceum 1: Co-chuir ui/ gu co-phàirt luchdaichte-sìos a tha so-leughaidh, le slighean coimeasach agus gun eisimeileachdan npm (dist/dl)
webc dl

# Ceum 2: Bho dist/dl, cruthaich toraidhean teanna airson foillseachadh air CDN/npm, le comas import URL air-loidhne (dist/pub)
webc pub

# Luchdaich sìos Copy agus na co-phàirtean eisimeileach aige bhon CDN npm àbhaisteach gu src/ui (gun package.json atharrachadh)
webc add Copy

# Luchdaich sìos dìreach na cànanan a chaidh an sònrachadh a rèir riatanas, agus gnàthaich an tùs no an raon-taisbeanaidh
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Cruthaich sgèile co-phàirt gun aonachd ann am pasgan co-phàirt sònraichte, a’ cruthachadh `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` agus `demo/i18n/<from>/_.nt` aig an aon àm.

- `<name>`: Prìomhachan suidheachaidh riatanach, ainm a' cho-phàirt
- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist

### `dev [comp]`

Cuir air bhog frithealaiche leasachaidh airson deasachadh faoin aon cho-phàirt no airson an làraich taisbeanaidh.

- `[comp]`: Ainm co-phàirt roghnach; ma thèid fhàgail às, tòisichidh seirbheis taisbeanaidh na làraich gu lèir
- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--site-dir`: Raon-còd tùsail na làraich-taisbeanaidh, `site` mar àbhaist
- `--conf, -c`: Slighe do chomharrachadh a’ làraich; mar àbhaist, leugh `<site-dir>/site.nt`
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--ext`: Sgrìobh thairis air leudachadh ruitheim a’ làraich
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

### `add <comp..>`

Luchdaich sìos co-phàirtean gun npm agus eisimeileachdan gluasadach bho thoraidhean `dl` ceum 1 chun an raoin-targaid, gun `package.json` an òstair atharrachadh, agus cùm `cache.csv` san raon-taisbeanaidh gus sgrìobhaidhean làimhe ionadail a dhìon (ma lorgar atharrachaidhean ionadail, thèid an seachnadh mar àbhaist gun an sgrìobhadh thairis).

- `<comp..>`: Prìomhachan suidheachaidh riatanach, a' toirt taic do ainm co-phàirt (`Copy`), ainm pacaid le sònrachadh (`@scope/pkg@ver/Comp`) no URL air-loidhne
- `--from, --src`: Tùs a’ cho-phàirt; tha ainm pacaid npm, pasgan ionadail no seòladh HTTP iomallach rim faighinn; mar àbhaist, `@webc.site/ui`
- `-o, --out`: Raon-sgrìobhaidh targaid, `src/ui` mar àbhaist
- `--lang`: Liosta de chòdan cànanan a thèid a luchdadh sìos (cumaidh e cànan an tùs an-còmhnaidh; ma thèid fhàgail às, luchdaichidh e sìos a h-uile cànan a tha rim faighinn)
- `--force`: Sgrìobh thairis gu làidir nuair a tha sgrìobhaidhean làimhe ionadail ann, `false` mar àbhaist

Co-phàirtean ioma-chànanach a bhios a' gabhail ris `$i18n/_.js` tro ghabhail a-steach coimeasach. Nì `webc dl` coimpiutachd air eadar-theachd a' cho-phàirt, air na modailean JS cuideachaidh a tha air an iomradh san eadar-theachd, agus air macrao `$i18n` ann an `default.js`. Stàlaicheas `webc add` am modail seo gu fèin-obrachail; ma thathar ga stàladh fa leth, cleachd `webc add '$i18n'`. Às dèidh a phostadh gu CDN, is e `$i18n.js` a fhreagras ris.

### `site [mode]`

Cleachd `webc site app`, `webc site page` no `webc site s3` gus modh togail a thaghadh. Mura tèid gin a shònrachadh, thèid `page` a thogail. Taobh a-staigh an stòrais, faodar `bun site` a chleachdadh an àite `webc site`.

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

- Tha `app` freagarrach do WebView air fòn-làimhe. Cleachdaidh an t-atharachan slighe-ràtaich den t-seòrsa `#/zh/doc/dev`. Thèid dàta nan duilleagan, taisbeanaidhean, eintitis agus eisimeileachdan còd uile a chur a-steach dha aon JS. Thèid stoidlichean a chur a-steach ris a' phacaid agus cleachdaidh e clò an t-siostaim. Cumaidh an aplacadh fhathast airson eadar-aghaidhean gnìomhachais a thoirt seachad.
- Le `page`, thèid `page/` gu lèir a chur gu raig an làraich. Mar bhunaiteach, gineadh `index.html` fo ghaona gach slighe-ràtaich; le bhith a' tadhal air `/zh/doc/dev`, faodar an sgrìobhainn ro-thaobhach a leughadh. Thèid leum taobh a-staigh an làraich a luchdadh mar JSON a rèir feum. Cumaidh e 404, RSS, mapa an làraich, ìomhaighean-suaicheantais agus pacaid co-phàirtean `/c/`.
- Le `s3`, thèid na nithean fo `assets/` a luchdadh suas an toiseach gu fearann ghoireasan neo-eisimeileach a rèir an `Content-Type` a chomharraichear ann am `mime.json`, agus an uair sin thèid `www/` a foillseachadh. Feumaidh an t-earrainn ghoireasan leigeil leis an làrach phrìomhach an leughadh thar raointean, agus bu chòir raon nan coookiean aig an làrach phrìomhach an t-earrainn ghoireasan a chumail a-mach. Fàgaraidh na faidhleachan HTML agus SEO air an làrach phrìomhach.

Sgrìobh na suidheachaidhean foillseachaidh gu `site/site.nt`; nuair a thèid am modh atharrachadh, cuir ainm a' mhodh seachad a-mhàin.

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

- Is e `out` an t-eadaran-ùrlàir as ìsle a tha coitcheann do na trì modaichean. Sònrachaidh `ui_dir` eadaran leabharlann nan co-phàirtean, agus `from` an cànan tùsail.
- Sònrachaidh `page.prefix` slighe nan goireasan, le `/a/` mar bhunaiteach. Ma thèid a atharrachadh gu `/static/`, sgrìobhaidh e na goireasan gu `page/static/` cuideachd.
- Cuir ainm-earrann agus slighe nan goireasan neo-eisimeileach a-steach do `s3.prefix`. Cuir an t-ainm-earrann san eisimpleir an àite mus foillsichear. Ma chuirear `s3.extensionless` gu `false`, cumaidh e crìochan tùsail nam faidhleachan de gach seòrsa.
- Anns an dà mhodh làraich-lìn, faodar `ext: .html` a shònrachadh gus crìoch nan duilleagan a chumail, agus `cdn_out` a shònrachadh gus eadaran-ùrlàir ghoireasan sònraichte a chomharrachadh. Thèid an t-eadaran-ùrlàir a mhìneachadh an coimeas ris an eadaran-obrach; thèid a ghlanadh aig àm togail, agus mar sin cleachd eadaran sònraichte.
- Ma chuirear `tran: true` air dòigh aig an ìre as àirde, faodar eadar-theangachadh meudachail a ruith mus tèid togail; tha e dùinte mar bhunaiteach.

Tha `publish` a' comharrachadh faidhle rèiteachaidh JS san aon eadaran ri `site.nt`, agus thèid a luchdadh aig àm togail. Anns an eisimpleir gu h-ìosal, thèid eisimeileachdan Page a phacadh, agus thèid S3 a chleachdadh gus dreach sònraichte de `icode` a luchdadh bho jsDelivr. Ma chleachdas Page an aon mhapadh cuideachd, cuir `page: { importmap }` ris an oirbheart às-tharraing.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Faodaidh iuchraichean `importmap` modalan a mheasadh gu mionaideach, no ro-ràitean phacaid le `/` aig an deireadh a chleachdadh gus fo-slighean a mheasadh. Feumaidh luachan nam mapadh ro-ràite crìochnachadh le `/` cuideachd. Mura tèid mapadh a shònrachadh, thèid eisimeileachdan ionadail a phacadh. Thèid eisimeileachdan App a phacadh an-còmhnaidh.
- Mar bhunaiteach, thèid na goireasan a sgrìobhadh dhan diosg a-mhàin. Gus an luchdadh suas aig àm togail, cuir `async upload(key, buf, mime)` ris an `s3` ann an rèiteachadh JS. Sgrìobh `buf` mar a tha e dhan nì a fhreagras ri `prefix + key`, agus cuir `Content-Type` gu `mime`. Feitheamhaidh an togair le crìochnachadh an luchdadh suas; ma dh'fhàilligeas e, bu chòir exception a thogail. Cha bhi an luach tilleadh a' gabhail pàirt ann an ainmeachadh.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` Mar àbhaist, tha `comp` falamh, tha `port` mar `3000`, agus `host` mar `127.0.0.1`. Tilleas e `{ web, url }`; ann am modh an làraich-iomlain, tha `conf` àbhaisteachaichte cuideachd.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` Mar àbhaist, sgrìobhas e gu `dist/dl`; tilleas e `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` Mar àbhaist, leughas e bho `dist/dl` agus sgrìobhas e gu `dist/pub`; is e `@webc.site/ui` ainm a' phacaid. Tilleas e `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` Mar àbhaist, is e `@webc.site/ui` an tùs agus `src/ui` an t-àite-toraidh. Faodar `fetchFn` a chleachdadh gus iarrtas lìonraidh a chur na àite; sònraichidh `cdn_li` liosta de fhrithealaichean CDN. Tilleas e `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` Mar àbhaist, sganaidh e `['ui']`, cleachdaidh e am modh `prod`, agus sgrìobhas e gu `dist/i18n`; tilleas e `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })` Ma tha `clear` fìor, tilleas e `{ cleared }`; air an làimh eile, tilleas e toradh eadar-theangachaidh an SDK. Gabhaidh `on_progress(ev)` tachartasan adhartais; nam fèithan an t-suidheachaidh, tha `kind`, `done`, `total`, `hit`, `fail`, `out` agus `msg` ann. Tha am modail a' às-mhalairt `progressRender(plain, out)` cuideachd, a thilleas ais-tharraing airson adhartas a thaisbeanadh.
- `cmd/site.js`：`site(cwd)` a' tilleadh gnìomh togail làrach le call-back eadar-theangaich is call-back foillseachaidh co-phàirtean air an rèiteachadh mu thràth; faodar leantainn le socraichte sreathach is gairm `build()`。

Tha luachan bunaiteach nan roghainnean air an cruinneachadh ann an `@webc.site/cli/const.js`, nam measg `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` is `DEFAULT_RETRY`。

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
