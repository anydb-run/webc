# @webc.site/cli

Mjeti i komandës `webc`, i përgjegjshëm për gjenerimin e shabllonëve të komponentëve, debug-un me përditësim të nxehtë, ndërtimin dy-hapësh të komponentëve të pavarur Web, shkarkimin e instalimin e komponentëve zero npm, përkthimin e kompilimin shumëgjuhësh dhe pakëzimin prodhimor për Web dhe Lynx.

Të gjithë nënbajtësit e komandave eksportohen gjithashtu si module sipas rrugës, mund të thirrjen me mënyrë programore në skripte Node ose Bun.

## Instalimi

Instalo mjetin global të komandës (kërkohet instalimi i mëparshëm i [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Përdorimi

Krijo e shiko në paraprangje një komponent individual ose një faqe ekspozimi të plotë:

```sh
# Gjenero komponentin, stilin, termet dhe shabllonin e paraprangjimit nën ui/Alert
webc new Alert

# Nis shërbësin e zhvillimit të faqes ekspozuese të gjithë bibliotekës
webc dev

# Nis shërbësin e debug-un të një komponenti individual, me shërbimin e bundle-it Lynx dhe anën desktop
webc dev Copy --lynx --desktop
```

Ndërtim dy-hapësh i komponentëve të pavarur zero varësi npm dhe shkarkim në direktorinë e synuar:

```sh
# Hapi i parë: Kompilo ui/ në komponente të shkarkueshme, me lexueshmëri, rrugë relative, zero varësi npm (dist/dl)
webc dl

# Hapi i dytë: Gjenero nga dist/dl produkte të shkurtra dhe me import URL online për publikim në CDN/npm (dist/pub)
webc pub

# Shkarko Copy dhe komponentët e varshëm të tij nga CDN-i default i npm në src/ui (pa ndryshuar package.json)
webc add Copy

# Shkarko vetëm gjuhët e caktuara sipas nevojës dhe përcakto burimin ose direktorinë e daljeve
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Përkthe e ndërt faqen e plotë ose aplikacionin me dy platforma:

```sh
# Vërteto gramatikën .nt dhe kryej përkthimin rritës nëpërmjet @i18n.site/sdk
webc tran

# Kompilo vetëm paketat e gjuhëve me dy platforma në dist/i18n
webc i18n --target all

# Kompilo paketat e gjuhëve dhe ndërt produktet prodhimore për Web dhe Lynx
webc build --target all

# Ndërt faqen ekspozuese të pavarur (eksportim sinkron i paketës online /c/ komponentësh), mund të nisësh njëkohësisht shërbimin lokal të paraprangimit
webc site --preview
```

## Parametrat e komandës

### `new <name>`

Gjenero shabllon komponenti funksional në direktorinë e caktuar të komponentit.

- `<name>`: Parametr vendosur i detyrueshëm, emri i komponentit
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--from`: Kodi i gjuhës burimore, default `zh`

### `dev [comp]`

Nis shërbësin e zhvillimit të një komponenti individual ose të faqes ekspozuese të plotë.

- `[comp]`: Emri i komponentit opsional, kur mohohet niset shërbimi i faqes ekspozuese të plotë
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--from`: Kodi i gjuhës burimore, default `zh`
- `--port`: Porti i debug-ut Web, default `3000` (shërbimi Lynx përdor `port + 1`)
- `--host`: Adresa e mikpritësit për pritje, default `127.0.0.1`
- `--lynx`: Nis njëkohësisht shërbësin e zhvillimit të kompilimit Lynx dhe kanalin e rifreskimit automatik `/_webc_reload`, default `false`
- `--desktop`: Aktivizon debug-un Lynx dhe niset mikpritësi desktop i debug-ut `desktop/lynxtron`, default `false`

### `dl`

Ndërtimi i hapit të parë: Kompilon direktorinë e komponentit në direktori ESM të pavarur, me lexueshmëri, zero varësi npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime i përbashkët `_/` dhe `manifest.json`).

- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--from`: Kodi i gjuhës burimore, default `zh`
- `--out`: Direktoria e daljeve, default `dist/dl`
- `--tran`: Kryen përkthimin rritës `tran` para ndërtimit, default `false`

### `pub`

Ndërtimi i hapit të dytë: Vetëm lexon direktorinë e daljeve `dl`, gjeneron paketë publikimi dy-shkallë me rrënjë që përmban `<Comp>.js` të shkurtra (CSS inline, çarje dedikuar `svg/<hash>.js`, direktori i komponentit individual `i18n/<Comp>/<lang>.js`) dhe nën-direktoria `dl/`.

- `--dl`: Direktoria e rezultateve të ndërtimit të hapit të parë, default `dist/dl`
- `--out`: Direktoria e daljeve e paketës së publikimit, default `dist/pub`
- `--name`: Emri i paketës së gjeneruar `package.json`, default `@webc.site/ui`
- `--ver`: Specifikon numrin e versionit të paketës, kur mohohet lexon `package.json` të direktorisë së punës aktuale ose kthehet te `0.1.0`

### `add <comp..>`

Shkarkon komponentet zero npm dhe varësit transitivë nga produktet `dl` të hapit të parë në direktorinë e synuar, pa modifikuar `package.json` të mikpritësit, dhe mban `cache.csv` në direktorinë e daljeve për të mbrojtur skedarët e ndryshuar manualisht lokalisht (kur zbulohen ndryshime lokale, default i anashkalohet, pa mbrapshkrim).

- `<comp..>`: Parametr vendosur i detyrueshëm, mbështet emrin e komponentit (`Copy`), emrin e kufizuar të paketës (`@scope/pkg@ver/Comp`) ose URL online
- `--from`: Burimi i komponentit, mbështet emrin e paketës npm, direktorinë lokale ose adresë HTTP të largët, default `@webc.site/ui`
- `-o, --out`: Direktoria e synuar për shkrim, default `src/ui`
- `--lang`: Specifikon listën e kodeve të gjuhëve për shkarkim (gjuha burimore e rikthimit mbahet gjithmonë; kur mohohet shkarkohen të gjitha gjuhët e disponueshme)
- `--force`: Detyron mbrapshkrimin kur ekzistojnë skedarë të ndryshuar manualisht lokalisht, default `false`

### `site`

Ndërton faqen statike të ekspozimit të komponentëve të publikueshme, dalin JSON të listës së komponentëve dhe dokumentacion Markdown nën secilën gjuhë, dhe monton paketën e pavarur të publikimit në `/c/` (përfshirë `/c/dl/`).

- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--site-dir`: Direktoria e burimit të faqes ekspozuese, default `site`
- `--from`: Kodi i gjuhës burimore, default `zh`
- `--out`: Direktoria e daljeve, default `dist/site`
- `--suffix`: Sufiksi i emrit të skedarit të paketës së gjuhës sipas hash-it të përmbajtjes, default `.js`
- `--s3`: Ngarkon paketat prodhimore të gjuhëve në ruajtjen e objekteve nëpërmjet [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), default `false`
- `--tran`: Kryen përkthimin rritës `tran` para ndërtimit, default `false`
- `--preview`: Pas ndërtimit niset shërbimi lokal i paraprangimit HTTP (përfshirë rikthim SPA), default `false`
- `--port`: Porti lokal i paraprangimit, default `4173`
- `--host`: Adresa e mikpritësit lokal të paraprangimit, default `127.0.0.1`

### `i18n`

Skanon të gjitha termet e komponentëve nën direktori, kompilon dhe gjeneron paketë gjuhësh me modulisim sipas komponentit për gjendjen e zhvillimit ose bashkueshmëri sipas hash-it të përmbajtjes për gjendjen prodhimore.

- `--dir`: Rrjetë e direktorive për skanim, default `['ui']`
- `--from`: Kodi i gjuhës burimore e rikthimit, default `zh`
- `--target`: Synimi i kompilimit, mbështet `web`, `lynx` ose `all`, default `web`
- `--mode`: Modaliteti i kompilimit, mbështet `prod` dhe `dev`, default `prod`
- `--suffix`: Sufiksi i emrit të skedarit të paketës prodhimore, kur vendoset si vargu bosh dalen emra hash të papërpunuara, default `.js`
- `--out`: Direktoria lokale e daljeve, default `dist/i18n`
- `--s3`: Ngarkon paketat prodhimore të gjuhëve në ruajtjen e objekteve dhe shçon linkun e kthyer në `lang_map`, default `false`
- `--tran`: Përpara kompilimit thërrret `tran` për përkthimin e termave, default `false`
- `--include-demo`: A përfshin termet nën direktorinë `demo`, default `false`

### `tran`

Së pari përdor [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) për të vërtetuar gramatikën e një-shkallës `.nt` dhe ndryshoret e interpolimit, më pas thërrret [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) për përkthimin e termave dhe dokumentacionit.

- `--dir`: Rrjetë e direktorive për përkthim, kur është e zbrazët dhe ekziston `i18n.nt`, ekzikon sipas rregullave të skedarit të konfiguracionit
- `-c, --conf`: Specifikon rrugën e skedarit të konfiguracionit të detyrës
- `--from`: Kodi i gjuhës burimore, default `zh`
- `-t, --to`: Specifikon rrjetën e kodeve të gjuhëve synore, mbështet ndarje me presje ose kalim të ripërsëritur të parametrave
- `--api-conf`: Rruga e skedarit të konfiguracionit të interfaqes së modelit (default lexon `I18N_API_CONF` ose direktorinë e konfiguracionit të sistemit `i18n.site/api.nt`)
- `-j, --jobs`: Kufiri global i konkurencës së përkthimit
- `--theirs`: Kur ekzistojnë shenja konflikti Git, prioriteti i anës së bashkimit, default `false`
- `--purge`: Pastro keshen e përkthimit në direktorinë synore dhe dalje, pa kërkim interfaqeje përkthimi, default `false`
- `--check`: Para përkthimit kryen vërtetim strukturor `.nt`, mund të anashkalohet me `--no-check`, default `true`
- `--plain`：Detyron daljen e përparimit të përkthimit rresht pas rreshti; në mënyrë të parazgjedhur, shiriti i përparimit përditësohet automatikisht në terminal; vlera parazgjedhuse është `false`
- `--quiet`：Çaktivizon daljen e përparimit të përkthimit në kohë reale; vlera parazgjedhuse është `false`
- `--retry`: Numri i raundeve të ripërpjekjes automatike për ripërkthimin shtesë kur disa skedarë dështojnë, me vlerën e paracaktuar `3`

### `build`

Ekzikon kompilimin e paketave prodhimore të gjuhëve, zëvendësimin e copës së abstraktë të gramatikës `$i18n` dhe ndërtimin dy-platformë me Rsbuild.

- `--entry`: Rruga e skedarit hyrës, kur mohohet kërkohet automatikisht `demo/_.js` ose `_.js` nën komponentin e parë
- `--dir`: Rrjetë e direktorive për skanim termash, default `['ui']`
- `--from`: Kodi i gjuhës burimore, default `zh`
- `--target`: Synimi i ndërtimit, mbështet `web`, `lynx` ose `all`, default `web`
- `--suffix`: Sufiksi i paketës prodhimore të gjuhës, default `.js`
- `--out`: Direktoria kryesore e daljeve, default `dist`
- `--s3`: Ngarkon paketat e gjuhëve në ruajtjen e objekteve dhe injekton URL-in online në konfiguracionin hyrës, default `false`
- `--tran`: Përpara ndërtimit ekzikon automatikisht `tran`, default `false`
- `--desktop`: Ndërtim sinkron i produkteve Lynx dhe kopjim i `main.lynx.bundle` në `desktop/lynxtron`, default `false`

## Skedarët e konfiguracionit

### Konfigurimi i detyrës së përkthimit `i18n.nt`

Kur ekzikon `webc tran` dhe nuk specifikohet `--dir`, kërkohet `i18n.nt` në direktorinë e punës:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Rruga e direktorisë `i18n` për skanim ose model i thirrës
- `from`: Kodi i gjuhës burimore
- `to`: Lista e kodeve të gjuhëve synore, kur mohohet përkthihet në të gjitha gjuhët e mbështetuara

Konfigurimi i interfaqes së modelit `api.nt`, lista e termave `i18n.term.nt` dhe mekanizmi i keshes së përkthimit menaxhohen në mënyrë të përbashkët nga [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variablat e mjedisit për ngarkim në ruajtjen e objekteve

Kur aktivizohet `--s3`, nëpërmjet [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) ngarkohen paketat e gjuhëve sipas hash-it të përmbajtjes, duke përdorur `--suffix` për të vendosur a shkruhen objekte me zgjatje apo pa sufiks.
