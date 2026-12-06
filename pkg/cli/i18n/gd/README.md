# @webc.site/cli

Inneal loidhne-àithne `webc`, le uallach airson frèam-co-phàirt a chruthachadh, deasachadh le ùrachadh teirmeach, togail cho-phàirtean Web neo-eisimeileach ann an dà cheum, luchdadh sìos is stàladh cho-phàirtean gun npm, eadar-theangachadh is co-chur ioma-chànanach, agus pacadh cinneasachaidh airson Web agus Lynx.

Tha gach fo-àithne cuideachd air a às-mhalairt mar mhodul a rèir a slighe, agus faodar a ghairm gu prògramach ann an sgriobtaichean Node no Bun.

## Stàladh

Stàlaich an inneal-loidhne-àithne coitcheann (feumar [Bun](https://bun.sh/) a stàladh an toiseach):

```sh
bun i -g @webc.site/cli
```

## Cleachdadh

Cruthaich agus ro-sheall aon cho-phàirt no làrach-taisbeanaidh iomlan:

```sh
# Cruthaich co-phàirt, stoidhle, eintiteas teacsa agus teamplaid ro-sheall fo ui/Alert
webc new Alert

# Tòisich frithealaiche leasachaidh làrach-taisbeanaidh na leabharlann gu lèir
webc dev

# Tòisich frithealaiche deasachaidh airson aon cho-phàirt, còmhla ri seirbheis bundle Lynx agus gàirneal-deasg
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Eadar-theangaich agus tog an làrach gu lèir no an aplacaid dà-àrd-ùrlair:

```sh
# Dearbh gramar .nt agus dèan eadar-theangachadh mean-fhàs tro @i18n.site/sdk
webc tran

# Co-chuir a-mhàin pasganan cànanach dà-àrd-ùrlair chun dist/i18n
webc i18n --target all

# Co-chuir pasganan cànanach agus tog toraidhean cinneasachaidh Web agus Lynx
webc build --target all

# Tog làrach-taisbeanaidh neo-eisimeileach (a' às-mhalairt nam pasgan co-phàirtean air-loidhne /c/ aig an aon àm), agus faodar frithealaiche ro-sheall ionadail a thòiseachadh cuideachd
webc site --preview
```

## Prìomhachain loidhne-àithne

### `new <name>`

Cruthaich frèam co-phàirt fho-fhuncsantach glan taobh a-staigh raon co-phàirt sònraichte.

- `<name>`: Prìomhachan suidheachaidh riatanach, ainm a' cho-phàirt
- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist

### `dev [comp]`

Tòisich frithealaiche leasachaidh airson aon cho-phàirt no an làrach-taisbeanaidh gu lèir.

- `[comp]`: Ainm co-phàirt roghnach; ma thèid fhàgail às, tòisichidh seirbheis taisbeanaidh na làraich gu lèir
- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--port`: Port deasachaidh Web, `3000` mar àbhaist (bidh seirbheis Lynx a' cleachdadh `port + 1`)
- `--host`: Seòladh a' bhun-òstair air a bheilear ag èisteachd, `127.0.0.1` mar àbhaist
- `--lynx`: Tòisich frithealaiche leasachaidh co-chuir Lynx agus an sianal ùrachaidh fèin-obrachail `/_webc_reload` aig an aon àm, `false` mar àbhaist
- `--desktop`: Cuir deasachadh Lynx air dòigh agus tòisich òstair deasachaidh deasg `desktop/lynxtron`, `false` mar àbhaist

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
- `--from`: Tùs a' cho-phàirt, a' toirt taic do ainm pacaid npm, raon ionadail no seòladh HTTP iomallach, `@webc.site/ui` mar àbhaist
- `-o, --out`: Raon-sgrìobhaidh targaid, `src/ui` mar àbhaist
- `--lang`: Liosta de chòdan cànanan a thèid a luchdadh sìos (cumaidh e cànan an tùs an-còmhnaidh; ma thèid fhàgail às, luchdaichidh e sìos a h-uile cànan a tha rim faighinn)
- `--force`: Sgrìobh thairis gu làidir nuair a tha sgrìobhaidhean làimhe ionadail ann, `false` mar àbhaist

### `site`

Tog làrach-taisbeanaidh stèidhichte de cho-phàirtean a ghabhas foillseachadh, a' toirt a-mach JSON de liosta cho-phàirtean agus sgrìobhainnean Markdown fo gach cànan, agus a' mountadh pacaidean foillseachaidh neo-eisimeileach fo `/c/` (a' gabhail a-steach `/c/dl/`).

- `--ui-dir`: Raon-ghruaidh leabharlann co-phàirtean, `ui` mar àbhaist
- `--site-dir`: Raon-còd tùsail na làraich-taisbeanaidh, `site` mar àbhaist
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--out`: Raon-taisbeanaidh, `dist/site` mar àbhaist
- `--suffix`: Iarfhacal ainm faidhle phasganan cànanach le hasaig an t-susbaint, `.js` mar àbhaist
- `--s3`: Uasluchdaich pasganan cànanach cinneasachaidh gu stòradh oibseact tro [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), `false` mar àbhaist
- `--tran`: Dèan eadar-theangachadh mean-fhàs `tran` mus tòisich an togail, `false` mar àbhaist
- `--preview`: Tòisich seirbheis ro-sheall HTTP ionadail an dèidh an togail (a' gabhail a-steach tuiteam-air-ais SPA), `false` mar àbhaist
- `--port`: Port ro-sheall ionadail, `4173` mar àbhaist
- `--host`: Seòladh bun-òstair ro-sheall ionadail, `127.0.0.1` mar àbhaist

### `i18n`

Sganaich a h-uile eintiteas teacsa co-phàirt san raon, co-chuir agus cruthaich pasganan cànanach mean-fhàs a rèir mhodul co-phàirt no cinneasachaidh le hasaig an t-susbaint.

- `--dir`: Sreath de raointean sganaidh, `['ui']` mar àbhaist
- `--from`: Còd a' chànain thùsail gheàrr-ruigsinn, `zh` mar àbhaist
- `--target`: Targaid a' cho-chuir, a' toirt taic do `web`, `lynx` no `all`, `web` mar àbhaist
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

### `build`

Cuir an gnìomh co-chur phasganan cànanach cinneasachaidh, cur an àite craobh-còmhraidh `$i18n`, agus togail dà-àrd-ùrlair Rsbuild.

- `--entry`: Slighe an fhaidhle inntrigidh; ma thèid fhàgail às, lorgar gu fèin-obrachail `demo/_.js` no `_.js` fon chiad cho-phàirt
- `--dir`: Sreath de raointean sganaidh eintiteas teacsa, `['ui']` mar àbhaist
- `--from`: Còd a' chànain thùsail, `zh` mar àbhaist
- `--target`: Targaid an togail, a' toirt taic do `web`, `lynx` no `all`, `web` mar àbhaist
- `--suffix`: Iarfhacal a' phacaid chànanaich chinneasachaidh, `.js` mar àbhaist
- `--out`: Raon-ghruaidh taisbeanaidh, `dist` mar àbhaist
- `--s3`: Uasluchdaich pasganan cànanach gu stòradh oibseact agus cuir a-steach URL air-loidhne ann an rèiteachadh an inntrigidh, `false` mar àbhaist
- `--tran`: Cuir `tran` an gnìomh gu fèin-obrachail mus tòisich an togail, `false` mar àbhaist
- `--desktop`: Tog toraidhean Lynx aig an aon àm agus dèan lethbhreac de `main.lynx.bundle` gu `desktop/lynxtron`, `false` mar àbhaist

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
