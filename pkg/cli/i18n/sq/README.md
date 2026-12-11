# @webc.site/cli

Mjeti në linjë komande `webc`, përgjegjës për gjenerimin e skeleteve të komponentëve, debugimin me përditësime të nxehta, ndërtimin në dy hapa të komponentëve të pavarur Web, shkarkimin dhe instalimin e komponentëve pa npm, përkthimin dhe kompilimin shumëgjuhësh si dhe ndërtimin e faqeve statike të prezantimit.

Të gjithë nënbajtësit e komandave eksportohen gjithashtu si module sipas rrugës, mund të thirrjen me mënyrë programore në skripte Node ose Bun.

## Instalimi

Instalo mjetin global të komandës (kërkohet instalimi i mëparshëm i [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Përdorimi

Krijo e shiko në paraprangje një komponent individual ose një faqe ekspozimi të plotë:

```sh
# Gjeneroni komponentin, stilet, termet dhe shabllonin demonstrues nën ui/Alert
webc new Alert

# Nis shërbësin e zhvillimit të faqes ekspozuese të gjithë bibliotekës
webc dev

# Nis serverin e debugimit për një komponent të vetëm
webc dev Copy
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
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Përktheni dhe ndërtoni faqen e prezantimit ose paketën gjuhësore:

```sh
# Vërteto gramatikën .nt dhe kryej përkthimin rritës nëpërmjet @i18n.site/sdk
webc tran

# Kompilo vetëm paketat gjuhësore në dist/i18n
webc i18n

# Ndërtoni faqen e pavarur të prezantimit (eksportoni njëkohësisht paketën e komponentëve online në /c/ dhe paketën gjuhësore demonstruese me ngarkim të vonuar sipas komponentit), mund të niset parashikimi lokal
webc site --preview
```

## Parametrat e komandës

### `new <name>`

Në direktorinë e komponentit të caktuar, gjeneroni skeletin e komponentit të pastër funksional dhe krijoni njëkohësisht `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` dhe `demo/i18n/<from>/_.nt`.

- `<name>`: Parametr vendosur i detyrueshëm, emri i komponentit
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--from`: Kodi i gjuhës burimore, default `zh`

### `dev [comp]`

Nisni debugimin e izoluar të një komponenti të vetëm ose serverin e zhvillimit të faqes së prezantimit.

- `[comp]`: Emri i komponentit opsional, kur mohohet niset shërbimi i faqes ekspozuese të plotë
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--site-dir`: Direktoria e burimit të faqes ekspozuese, default `site`
- `--conf, -c`: Shtegu i skedarit të konfigurimit të faqes, në mënyrë të parazgjedhur lexohet `<site-dir>/site.nt`
- `--from`: Kodi i gjuhës burimore, default `zh`
- `--ext`: Mbivendos zgjatimin e rrugëtimeve të faqes
- `--port`：Porta e debugimit Web, vlera e parazgjedhur `3000`
- `--host`: Adresa e mikpritësit për pritje, default `127.0.0.1`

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
- `--from, --src`: Burimi i komponentit, mbështet emrin e paketës npm, direktorinë lokale ose adresë HTTP nga larg, në mënyrë të parazgjedhur `@webc.site/ui`
- `-o, --out`: Direktoria e synuar për shkrim, default `src/ui`
- `--lang`: Specifikon listën e kodeve të gjuhëve për shkarkim (gjuha burimore e rikthimit mbahet gjithmonë; kur mohohet shkarkohen të gjitha gjuhët e disponueshme)
- `--force`: Detyron mbrapshkrimin kur ekzistojnë skedarë të ndryshuar manualisht lokalisht, default `false`

### `site`

Ndërtoni një faqe statike të publikueshme të komponentëve për prezantim, me dalje të HTML-s shumëgjuhës, `/ls/<lang>.json`, paketës gjuhësore të pavarur demonstruese të komponentit `/i18n/demo/<Comp>/<lang>.js` dhe paketës së publikimit të komponentëve online në `/c/`.

- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--site-dir`: Direktoria e burimit të faqes ekspozuese, default `site`
- `--conf, -c`: Shtegu i skedarit të konfigurimit të faqes, në mënyrë të parazgjedhur lexohet `<site-dir>/site.nt`
- `--from`: Kodi i gjuhës burimore, default `zh`
- `--ext`: Zgjatimi i lidhjeve të rrugëtimeve (p.sh. `.html` ose varg i zbrazët)
- `--out`: Direktoria e daljeve, default `dist/site`
- `--suffix`: Sufiksi i emrit të skedarit të paketës së gjuhës sipas hash-it të përmbajtjes, default `.js`
- `--s3`: Ngarkoni paketën gjuhësore prodhuese të faqes kryesore në ruajtjen e objekteve përmes [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), në mënyrë të parazgjedhur `false`
- `--tran`: Para ndërtimit, ekzekutoni përkthimin incremental `tran` (nëse ekziston `i18n.nt` në direktorinë rrënjë, kryeni përkthimin e plotë sipas rregullave të tij), në mënyrë të parazgjedhur `false`
- `--preview`: Pas ndërtimit, nisni shërbimin lokal të parashikimit HTTP (përfshirë rikthimin 404), në mënyrë të parazgjedhur `false`
- `--port`: Porti lokal i paraprangimit, default `4173`
- `--host`: Adresa e mikpritësit lokal të paraprangimit, default `127.0.0.1`

### `i18n`

Skanon të gjitha termet e komponentëve nën direktori, kompilon dhe gjeneron paketë gjuhësh me modulisim sipas komponentit për gjendjen e zhvillimit ose bashkueshmëri sipas hash-it të përmbajtjes për gjendjen prodhimore.

- `--dir`: Rrjetë e direktorive për skanim, default `['ui']`
- `--from`: Kodi i gjuhës burimore e rikthimit, default `zh`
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
