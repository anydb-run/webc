# @webc.site/cli

`webc` — offeryn llinell orchymyn sy'n gyfrifol am genhedlu crafftau cydrannau, darganfod newid poeth, adeiladu cydrannau Web annibynnol mewn dau gam, lawrlwytho a gosod cydrannau heb gymhynio npm, cyfieithu a chompilio amlieithog, a chreu gweinyddion arddangos sefydlog.

Mae pob is-gorchymyn hefyd yn cael ei allforio fel modiwl yn ôl llwybr, a gellir ei alw'n raglenyddol mewn sgriptiau Node neu Bun.

## Gosod

Gosod yr offer gorchymyn llin cyffredinol (mae angen gosod [Bun](https://bun.sh/) yn gyntaf):

```sh
bun i -g @webc.site/cli
```

## Defnyddio

Creu a rhagolwg cydran unigol neu safle dangos cyflawn:

```sh
# Cynhyrchu crafft cydran, arddulliau, eitemau geiriadol a themplate arddangos o dan `ui/Alert`
webc new Alert

# Dechrau gweinydd datblygu safle dangos y llyfrgell gyfan
webc dev

# Dechrau gweinydd prawf ar gyfer un elfen
webc dev Copy
```

Rhedwch `webc add api` i osod y gosodiadau rhagosodol ar gyfer ceisiadau'r safle, CAPTCHA a phenestr pof mewngofnodi. Mae pob modwl sy'n cymryd rhan yn y cychwyn yn cadw ei `default.js` ei hun; bydd ail-osod ar ôl newidiadau lleol yn cadw'r newidiadau hynny. Bydd defnyddio `--force` yn troi dros y newidiadau lleol. Gweler [Cychwyn llawn y safle](https://webc.site/zh/ui/api) am fanylion.

Adeiladwch moddwl annibynnol yn ddau gam, a'u lawrlwytho i'r directori targed.

```sh
# Cam cyntaf: compilio ui/ i gydrannau lawrlwythadwy, darllenadwy, â llwybrau perthnasol a heb ddibyniaethau npm (dist/dl)
webc dl

# Cam ail: o dist/dl, cynhyrchu cynnyrch cywasgedig a gallu i'w fewnosod ar-lein drwy URL ar gyfer cyhoeddi ar CDN/npm (dist/pub)
webc pub

# Lawrlwytho Copy a'i chydrannau dibynnol o'r CDN npm rhagosodedig i src/ui (heb newid package.json)
webc add Copy

# Lawrlwytho dim ond iaith benodol os oes angen, a chynnwys llwybr neu gyfeiriadur allbynnu addas
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Cyfieithu ac adeiladu gweinydd arddangos neu becyn iaith:

```sh
# Gwiriado syntax .nt a chynnal cyfieithu cynyddol drwy @i18n.site/sdk
webc tran

# Compilio pecynnau iaith i dist/i18n yn unig
webc i18n

# Adeiladu gweinydd arddangos annibynnol (allforio'n gydamserol becyn cydrannau ar-lein `/c/` a phhecynnau iaith arddangos wedi'u llwytho'n ddiangen yn ôl y cydran), a all gychwyn rhagolwg lleol
webc site --preview
```

## Paramedrau gorchymyn llin

### `new <name>`

Cynhyrchu crafft cydran swyddogaethol pur o dan gyfeiriadur cydran benodol, a chreu `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` a `demo/i18n/<from>/_.nt` ar yr un pryd.

- `<name>`: paramedr safle gorfodol, enw'r cydran
- `--ui-dir`: cyfeiriadur gwreiddiol y llyfrgell cydrannau, rhagosodedig `ui`
- `--from`: cod iaith y ffynhonnell, rhagosodedig `zh`

### `dev [comp]`

Cychwyn gweinydd datblygu ar gyfer darganfod cydran unigol mewn unigoliad neu ar gyfer gweinydd arddangos.

- `[comp]`: enw cydran ddewisol; os caiff ei hepgor, dechreuir gwasanaeth dangos y safle cyfan
- `--ui-dir`: cyfeiriadur gwreiddiol y llyfrgell cydrannau, rhagosodedig `ui`
- `--site-dir`: cyfeiriadur cod ffynhonnell y safle dangos, rhagosodedig `site`
- `--conf, -c`: llwybr ffeil gosodiad y safle, yn darllen `<site-dir>/site.nt` yn ddiofyn
- `--from`: cod iaith y ffynhonnell, rhagosodedig `zh`
- `--ext`: drosi estyniad llwyfrydd y safle
- `--port`: porth prawf Web, yn ddiofyn `3000`
- `--host`: cyfeiriad gwesteiwr gwrando, rhagosodedig `127.0.0.1`

### `dl`

Adeiladu cam cyntaf: compilio cyfeiriadur cydran i gyfeiriadur ESM annibynnol, darllenadwy a heb ddibyniaethau npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, yr amserlen gannol `_/` a `manifest.json`).

- `--ui-dir`: cyfeiriadur gwreiddiol y llyfrgell cydrannau, rhagosodedig `ui`
- `--from`: cod iaith y ffynhonnell, rhagosodedig `zh`
- `--out`: cyfeiriadur allbynnu, rhagosodedig `dist/dl`
- `--tran`: cynnal cyfieithu cynyddol `tran` cyn yr adeiladu, rhagosodedig `false`

### `pub`

Adeiladu cam ail: darllen dim ond y cyfeiriadur allbynnu `dl`, a chynhyrchu pecyn cyhoeddi dwyhaen sy'n cynnwys `<Comp>.js` cywasgedig yn y cyfeiriadur gwreiddiol (CSS mewn-linell, `svg/<hash>.js` wedi'i ddatgyniferu a'i rannu, `i18n/<Comp>/<lang>.js` o dan gyfeiriadur cydran unigol) a'r isgyfeiriadur `dl/`.

- `--dl`: cyfeiriadur canlyniad yr adeiladu cam cyntaf, rhagosodedig `dist/dl`
- `--out`: cyfeiriadur allbynnu'r pecyn cyhoeddi, rhagosodedig `dist/pub`
- `--name`: enw'r pecyn `package.json` a gynhyrchir, rhagosodedig `@webc.site/ui`
- `--ver`: nodi rhif fersiwn y pecyn; os caiff ei hepgor, darllenir `package.json` y cyfeiriadur gweithio presennol neu ddefnyddir `0.1.0` fel gwrthdro

### `add <comp..>`

Lawrlwytho cydrannau heb npm a'u dibyniaethau trosglwyddol o gynnyrch `dl` y cam cyntaf i'r cyfeiriadur targed, heb newid `package.json` y gwesteiwr, a chynnal `cache.csv` yn y cyfeiriadur allbynnu i amddiffyn ffeiliau wedi'u newynu'n lleol (os canfyddir newidiadau lleol, caiff eu hepgor yn rhagosodedig heb eu gorucharu).

- `<comp..>`: paramedrau safle gorfodol, yn cefnogi enw cydran (`Copy`), enw pecyn cyfyngedig (`@scope/pkg@ver/Comp`) neu URL ar-lein
- `--from, --src`: tarddiad y cydran, yn cefnogi enw pecyn npm, cyfeiriadur lleol neu gyfeiriad HTTP pellter, yn `@webc.site/ui` yn ddiofyn
- `-o, --out`: cyfeiriadur ysgrifennu targed, rhagosodedig `src/ui`
- `--lang`: nodi rhestr codau ieithoedd i'w lawrlwytho (caiff yr iaith ffynhonnell ei cadw bob amser; os caiff ei hepgor, lawrlwythir pob iaith sydd ar gael)
- `--force`: gorucharu pan fydd ffeiliau wedi'u newynu'n lleol yn bodoli, rhagosodedig `false`

Bydd moddwl lluosog-iaith yn dibynnu ar `$i18n/_.js` drwy fewnforion cymharol. Bydd `webc dl` yn cyflunio mewnfor y modwl, moddwlau JS cynorthwyyol a gysylltir â'r mewnfor, a'r macrod `$i18n` mewn `default.js`. Bydd `webc add` yn gosod y modwl hwn yn awtomatig; er mwyn ei osod yn annibynnol, defnyddiwch `webc add '$i18n'`. Ar ôl cyhoeddi i'r CDN, mae'n cyfateb i `$i18n.js`.

### `site [mode]`

Defnyddiwch `webc site app`, `webc site page` neu `webc site s3` i ddewis modd adeiladu. Pan fo'n cael ei adael ar wahân, adeiladwch `page`. Yn y storfa, gellir defnyddio `bun site` yn lle `webc site`.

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

- `app` yw'r un addas ar gyfer WebView ffon. Mae'r mewnfor yn defnyddio llwybrau yn y ffurf `#/zh/doc/dev`. Caiff data tudalennau, arddangosion, termau geiriadur a dibyniaethau eu casglu i mewn i un JS. Mae arddulliau wedi'u hwchrau gyda'r pecyn, gan ddefnyddio ffonion system. Mae rhyngwynebau busnes eto yn cael eu darparu gan yr ap.
- Mae `page` yn cyhoeddol yr `page/` cyfan i directori gwreiddiol y safle. Mae pob llwybr yn cynhyrchu `index.html` yn y directori yn rhagosodedig; gan fynychu `/zh/doc/dev` gellir darllen dogfennau wedi'u rhag-lunio. Mae lludda mewn i'r safle yn llwytho JSON yn ôl angysyn. Cadw 404, RSS, map y safle, eiconau a chynhwysyddion `/c/`.
- Mae `s3` yn lwytho'r gwrthrychau o dan `assets/` i faes enw asedau annibynnol gyda'r Content-Type a nodir yn `mime.json` yn gyntaf, yna cyhoeddi `www/`. Rhaid i faes enw'r asedau ganiatáu darllen cross-origin o'r prif safle; dylai ystod y Cookie ar y prif safle gael ei gamarweinyddu o faes enw'r asedau. HTML a ffeiliau SEO yn aros ar y prif safle.

Sgrifennwch y gosodiadau cyhoeddi i `site/site.nt`; wrth newid modd, anfonwch enw'r modd yn unig.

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

- `out` yw directori rhychwyn allbwn gyffredin i'r tri modd. Mae `ui_dir` yn nodi directori'r llyfrgell moddwlau, mae `from` yn nodi'r iaith ffynhonnell.
- Mae `page.prefix` yn nodi llwybr yr asedau, rhagosodiad `/a/`. Ar ôl newid i `/static/`, bydd yr asedau hefyd yn cael eu hysgrifennu i `page/static/`.
- Mewnlennwch faes enw asedau annibynnol a llwybr yn `s3.prefix`. Cyfnewir y maes enw enghreifftiol cyn cyhoeddi. Gosod `s3.extensionless` i `false` i gadw ymestyniadau gwreiddiol y ffeiliau.
- Gellir gosod `ext: .html` yn y ddau ffordd we i gadw ymestyniadau tudalen, a gosod `cdn_out` i nodi directori allbwn asedau ar wahan. Caiff y directori allbwn ei ddatrys o gyferbyniad â'r directori gwaith; caiff ei glanhau wrth adeiladu, defnyddiwch directori benodol.
- Gosod `tran: true` ar y lefel uchaf yn galluogi cyfieithu cynyddol cyn adeiladu; wedi'i ddangos ar wahân yn rhagosodedig.

Mae `publish` yn pwyntio at ffeil osodiad JS yn yr un directori â `site.nt`, wedi'i llwytho amser adeiladu. Mae'r enghraifft isod yn caniatáu i Page bapio dibyniaethau, a i S3 lawrlwytho fersiwn benodol o `icode` o jsDelivr. Os yw Page hefyd yn defnyddio'r un mapio, ychwanegwch `page: { importmap }` at yr gwrthrych allfor.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Gall allweddau `importmap` gyfateb modwl yn fanwl, neu ddefnyddio rhagosodiant pecyn sy'n gorffen gyda `/` i gyfateb tan-llwybrau. Rhaid i werthau mapio rhagosodiant hefyd orffen gyda `/`. Pan fo mapio wedi'i adael ar wahân, defnyddir bapio dibyniaethau lleol. Mae App bob amser yn bapio dibyniaethau.
- Yn rhagosodedig, sgrifennir i ddisc yn unig. Er mwyn lwytho amser adeiladu, ychwanegwch `async upload(key, buf, mime)` at `s3` yn yr osodiad JS. Sgrifennwch `buf` fel y mae at yr gwrthrych sy'n cyfateb i `prefix + key`, gosod Content-Type i `mime`. Bydd yr adeiladur yn aros am i'r lwytho gorffen; dylai methu lwytho godi eithriad. Nid yw'r gwerth dychwelyd yn cymryd rhan yn yr enwi.
- Mae enwau adnoddau yn deillio o hash y cynwys terfynol. Mae'r adeiladur yn cynharu ffeiliau a gysylltir yn gyntaf, yna yn ailysgrifennu cyfeiriadau ac yn cyfrifo hashiau ffeiliau'r lefel uwch. Pan fo darnau yn ffurfio cylch, mae'r adeilad yn methu ac yn rhestru'r cadwyn gyfeirio.

```sh
webc site app
webc site page --preview
webc site s3
```

- Mae `--conf` neu `-c` yn nodi'r ffeil osodiad safle; yn rhagosodedig, darllenir `site/site.nt`.
- Mae `--preview` yn dechrau gwasanaeth rhagweld ar ôl adeiladu; mae'r cyfeiriad gwrando'n cael ei bennu gan `preview.host` a `preview.port`.

### `i18n`

Rhadarnogio pob term cydran o fewn y cyfeiriadur, a chompilio i gynhyrchu pecynnau ieithoedd wedi'u grwpio fesul modiwl cydran ar gyfer datblygu neu fesul hash cynnwys ar gyfer cynhyrchu.

- `--dir`: arae o gyfeiriadau i'w rhadarnogio, rhagosodedig `['ui']`
- `--from`: cod iaith ffynhonnell wrthdro, rhagosodedig `zh`
- `--mode`: modd compilio, yn cefnogi `prod` a `dev`, rhagosodedig `prod`
- `--suffix`: ôlbenw ffeil pecyn cynhyrchu; os setir yn llinen wag, allbannir enw hash noeth, rhagosodedig `.js`
- `--out`: cyfeiriadur allbynnu lleol, rhagosodedig `dist/i18n`
- `--s3`: uwchlwytho pecynnau ieithoedd cynhyrchu i storio gwrthrych a ysgrifennu'r ddolen a ddychwela'i at `lang_map`, rhagosodedig `false`
- `--tran`: galw `tran` i gyfieithu termau cyn compilio, rhagosodedig `false`
- `--include-demo`: a yw'n cynnwys termau o dan y cyfeiriadur `demo`, rhagosodedig `false`

### `tran`

Defnyddio [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) i gwiriado syntax haen sengl `.nt` a newyddion gwerthoedi, yna galw [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) i gyfieithu termau a dogfennau.

- `--dir`: arae o gyfeiriadau i'w chyfieithu; os oes ei hi'n wag ac mae `i18n.nt` yn bodoli, gweithredir yn un â rheolau'r ffeil cofrestru
- `-c, --conf`: nodi llwybr ffeil cofrestru tasg
- `--from`: cod iaith y ffynhonnell, rhagosodedig `zh`
- `-t, --to`: nodi arae o godau ieithoedd targed, yn cefnogi gwlod gwahaniaethu neu ailadrodd paramedrau
- `--api-conf`: llwybr ffeil cofrestru rhyngwyneb model (yn darllen `I18N_API_CONF` neu gyfeiriadur cofrestru system `i18n.site/api.nt` yn rhagosodedig)
- `-j, --jobs`: terfyn cyd-leolus cyfieithu cyffredinol
- `--theirs`: pan fydd marcwyr gwrthdaro Git yn bodoli, rhagordeb i ochr y cyfuno, rhagosodedig `false`
- `--purge`: glirio cyflwyno cyfieithiadau'r cyfeiriadur targed a gadael, heb ofyn am rhyngwyneb cyfieithu, rhagosodedig `false`
- `--check`: gwiriado strwythur `.nt` cyn cyfieithu, gellir ei hepgor gyda `--no-check`, rhagosodedig `true`
- `--plain`: Gorfoddi gweithgynhyrchu cynnydd cyfieithiad yn linell-wrth-linell, yn bennaf mae bar cynnydd yn cael ei diweddaru yn awtomatig yn y terfynell, yn bennaf `false`
- `--quiet`: Anallu gweithgynhyrchu cynnydd cyfieithiad mewn amser real, yn bennaf `false`
- `--retry`: nifer y ceisiadau ailadrodd awtomatig pan fydd rhai ffeiliau yn methu, yn ddiofyn `3`

## Rhyngwyneb rhaglennu

Mae pob modwl dan-gorchymyn wedi'i leoli yn `@webc.site/cli/cmd/`; mae'r ffwythiant allfor rhagosodedig yn derbyn gwrthrych opsiynau neu feirniadau safle, gydag enwau parameter yn ffurf cegin (snake_case) o'r dewisiad llinell gorchymyn cyfatebol.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, yn cynhyrchu directori moddwl a dychwelyd y llwybr absoliwt iddo.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, rhagosodiad `comp` yn wag, `port` yn `3000`, `host` yn `127.0.0.1`. Dychwylir `{ web, url }`, mae modd llawn-safle hefyd yn cynnwys `conf` wedi'i wneud yn gyson.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, allbwn rhagosodedig `dist/dl`, yn dychwelyd `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, yn darllen `dist/dl` yn rhagosodedig, allbwn `dist/pub`, enw'r pecyn `@webc.site/ui`, yn dychwelyd `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, ffynhonnell ddiofyn `@webc.site/ui`, allwm `src/ui`. Gellir cydio cais rhwydwaith gyda `fetchFn`, ac mae `cdn_li` yn pennu rhestr gweinyddion CDN. Dychwela `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, ddiofyn: scanio `['ui']`, modd `prod`, allwm `dist/i18n`, dychwela `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`：`tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`。Os yw `clear` yn wir, mae'n dychwelyd `{ cleared }`, fel arall mae'n dychwelyd canlyniad cyfieithu'r SDK. Mae `on_progress(ev)` yn derbyn digwyddiadau cynnydd; mae meysydd y digwyddiad yn cynnwys `kind`, `done`, `total`, `hit`, `fail`, `out` a `msg`. Mae'r modiwl hefyd yn allforio `progressRender(plain, out)`, sy'n dychwelyd y galwad adref ar gyfer darlunio cynnydd.
- `cmd/site.js`：Mae `site(cwd)` yn dychwelyd tasg adeiladu safle sydd â chlymhad cyfieithu a chlymhad cyhoeddi cydrannau wedi'u cyflwyno, a gellir parhau i osod yn gadwynol ac alw `build()`.

Mae gwerthoedd rhagosodedd yr opsiynau wedi'u canolbwyntio yn `@webc.site/cli/const.js`, gan gynnwys `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` a `DEFAULT_RETRY`.

## Ffeiliau cofrestru

### Cofrestru tasg cyfieithu `i18n.nt`

Pan readdir `webc tran` heb nodi `--dir`, caiff `i18n.nt` ei chael yn y cyfeiriadur gweithio:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: llwybr cyfeiriadur `i18n` i'w raddarnogio neu batrwm amrywiol
- `from`: cod iaith y ffynhonnell
- `to`: rhestr codau ieithoedd targed; os caiff ei hepgor, cyfieithir i bob iaith a gefnogir

Cofrestru rhyngwyneb model `api.nt`, gairddalen `i18n.term.nt` a mecaneg cyflwyno cyfieithu yn cael eu rheoli'n gyfunedig gan [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Amgoderdau amgylchedd ar gyfer uwchlwytho storio gwrthrych

Wrth redeg `webc i18n --s3`, mae'n defnyddio [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) i uwchlwytho pecynnau iaith yn ôl hashio'r cynnwys, a defnyddio `--suffix` i benderfynu a yw'n ysgrifennu gwrthrychau ag estyniad neu ddim ag estyniad.
