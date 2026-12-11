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

Adeiladu cydrannau annibynnol heb ddibyniaethau npm mewn dau gam, a'u lawrlwytho i'r cyfeiriadur targed:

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

### `site`

Adeiladu gweinydd arddangos cydrannau sefydlog y gellir ei gyhoeddi, gan allforio HTML amlieithog, `/ls/<lang>.json`, pecynnau iaith arddangos annibynnol cydran `/i18n/demo/<Comp>/<lang>.js` a phhecyn cyhoeddi cydrannau ar-lein `/c/`.

- `--ui-dir`: cyfeiriadur gwreiddiol y llyfrgell cydrannau, rhagosodedig `ui`
- `--site-dir`: cyfeiriadur cod ffynhonnell y safle dangos, rhagosodedig `site`
- `--conf, -c`: llwybr ffeil gosodiad y safle, yn darllen `<site-dir>/site.nt` yn ddiofyn
- `--from`: cod iaith y ffynhonnell, rhagosodedig `zh`
- `--ext`: estyniad dolenni llwyfrydd (fel `.html` neu ddilyniant gwag)
- `--out`: cyfeiriadur allbynnu, rhagosodedig `dist/site`
- `--suffix`: ôlbenw ffeil pecyn iaith â hash cynnwys, rhagosodedig `.js`
- `--s3`: uwchlwytho'r pecynnau iaith cynhyrchu prif safle i storio gwrthrychau drwy [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), yn `false` yn ddiofyn
- `--tran`: cyn adeiladu, gweithredu cyfieithu cynyddol `tran` yn gyntaf (os oes `i18n.nt` yn y cyfeiriadur gwreiddiol, cyfieithu'n llawn yn ôl ei reolau), yn `false` yn ddiofyn
- `--preview`: ar ôl adeiladu, cychwyn gwasanaeth rhagolwg HTTP lleol (gan gynnwys dychweliad 404), yn `false` yn ddiofyn
- `--port`: porth rhagolwg lleol, rhagosodedig `4173`
- `--host`: cyfeiriad gwesteiwr rhagolwg lleol, rhagosodedig `127.0.0.1`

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

Pan gaiff `--s3` ei galluogi, defnyddir [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) i uwchlwytho pecynnau ieithoedd yn ôl hash cynnwys, gyda `--suffix` yn penderfynu a yw'n ysgrifennu gwrthrych ag ymestyniad neu wrthrych heb ymestyniad.
