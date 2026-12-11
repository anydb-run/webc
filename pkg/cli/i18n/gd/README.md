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

Togail ann an dà cheum co-phàirt neo-eisimeileach gun eisimeileachdan npm, agus luchdaich sìos e chun an raoin-targaid:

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

### `site`

Tog làrach taisbeanaidh co-phàirtean statach a ghabhas foillseachadh, le HTML ioma-chànanach, `/ls/<lang>.json`, pacaid chànan taisbeanaidh neo-eisimeileach a’ cho-phàirt `/i18n/demo/<Comp>/<lang>.js` agus pacaid foillseachaidh co-phàirtean air-loidhne `/c/` mar thoradh.

- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--site-dir`: Raon-còd tùsail na làraich-taisbeanaidh, `site` mar àbhaist
- `--conf, -c`: Slighe do chomharrachadh a’ làraich; mar àbhaist, leugh `<site-dir>/site.nt`
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--ext`: Leudachadh nan ceanglaichean ruitheim (leithid `.html` no sreath fhalamh)
- `--out`: Raon-taisbeanaidh, `dist/site` mar àbhaist
- `--suffix`: Iarfhacal ainm faidhle phasganan cànanach le hasaig an t-susbaint, `.js` mar àbhaist
- `--s3`: Uasluchdaich pacaid chànan cinneasachaidh a’ phrìomh làraich gu stòradh oibseact tro [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); mar àbhaist, `false`
- `--tran`: Mus tèid togail, ruith eadar-theangachadh meudachail `tran` (ma tha `i18n.nt` anns a’ phasgan bhunaiteach, dèan eadar-theangachadh iomlan a rèir a riaghailtean); mar àbhaist, `false`
- `--preview`: Às dèidh togail, cuir air bhog frithealaiche ro-sheallaidh HTTP ionadail (le tilleadh 404); mar àbhaist, `false`
- `--port`: Port ro-sheall ionadail, `4173` mar àbhaist
- `--host`: Seòladh bun-òstair ro-sheall ionadail, `127.0.0.1` mar àbhaist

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

Nuair a tha `--s3` air a chur air dòigh, uasluchdaich pasganan cànanach a rèir hasaig an t-susbaint tro [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), agus cleachd `--suffix` gus co-dhùnadh an tèid oibseact le leudachadh no oibseact gun iarfhacal a sgrìobhadh.
