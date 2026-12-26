# @webc.site/cli

Mjeti i komandave në terminal `webc`, përgjeshëm për gjenerimin e gjeneruesit të komponentëve, debuggimin me përditësim të ngazmues, ndërtimin dy-hapësh të komponenteve të pavarur Web, sinkronizimin e komponentëve bazuar në Git dhe lidhjet e buta me rrugë relative, kompilimin e përkthimeve me shumë gjuhë dhe ndërtimin e faqeve statike paraqitjeje.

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

Ndërtimi dy-hapësh i komponenteve të pavarur, ose sinkronizimi i komponenteve me lidhje të buta nga depoziti `webc` i direktoris prind.

```sh
# Hapi i parë: Kompilo ui/ në komponente të shkarkueshme, me lexueshmëri, rrugë relative, zero varësi npm (dist/dl)
webc dl

# Hapi i dytë: Gjenero nga dist/dl produkte të shkurtra dhe me import URL online për publikim në CDN/npm (dist/pub)
webc pub

# Klono ose përditëso ../webc në direktorin prind, skano referencat e projektit dhe lidh komponentët dhe varësitë e tyre transitore me lidhje të buta në ext/webc
webc add

# Lidh me lidhje të buta komponentin e specifikuar me eksplicitet, ose kalon git pull dhe përdor depozitin lokal
webc add Copy --no-pull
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

Karakter i parë përcakton tipin e kornizës. Drektoriet ekzistuese nuk mbulesen.

- `webc new motionCurve` përdor emërtimin camelCase, gjeneron hyrjen e skriptit të pastër `_.js` dhe `i18n/<from>/README.md` me botim të vonuar.
- `webc new Alert` përdor emërtimin PascalCase, gjeneron hyrjen e komponentit, stile, dokumentacion, termin e komponentit dhe demonstrim të pavarur.

- `<name>`: Parametr vendosur i detyrueshëm, emri i komponentit
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--from`: Kodi i gjuhës burimore, default `zh`
- `--cat`: emri i kategorisë që shkruhet në `site/compGroup.js` (camel case i vogël, parazgjedhja bie në `cat_js`)

### `check`

Ekzekuton njëherësh kontrollin e njësive të stilit, mbrojtësin e rregullave statike të repozitorit, validimin e lidhjes simbolike `ext/webc` (nëse ekziston, validohet sipas katalogut prind `../webc/ui`) dhe `knip`. Në rast të gabimit, dal me gjendje jo-zero.

### `dev [comp]`

Nisni debugimin e izoluar të një komponenti të vetëm ose serverin e zhvillimit të faqes së prezantimit.

- `[comp]`: Emri i komponentit opsional, kur mohohet niset shërbimi i faqes ekspozuese të plotë
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--site-dir`: Direktoria e burimit të faqes ekspozuese, default `site`
- `--conf, -c`: Shtegu i skedarit të konfigurimit të faqes, në mënyrë të parazgjedhur lexohet `<site-dir>/site.nt`
- `--from`: Kodi i gjuhës burimore, default `zh`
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

### `add [comp..]`

Nën direktorin prind të projektit pritës, klono ose tërhiq me fast-forward depozitin `webc` (parazgjedhje `../webc`), pas skanimit të burimit të projektit dhe pamjeve të brendshme të mundësuar në `site.nt`, lidh komponentët e nevojshëm dhe varësitë e tyre transitore me lidhje të buta me rrugë relative në `ext/webc`. Nëse zona e punës ka ndryshime të pakomituara ose jeni offline, ruhet kopja locale dhe vazhdon sinkronizimi i lidhjeve të buta.

- `[comp..]`: parametër i pozicionit i zgjedhshëm; kur nënkohet, skanon automatikisht referencat e projektit, kur specifikohet krijon lidhje të buta sipas komponentit të dhënë dhe varësive të tij transitore
- `--ext, --out`: direktori i komponentëve të jashtëm të synuar, parazgjedhje `ext/webc`
- `--from`: specifikon direktorin lokal `ui` drejtpërdrejt, kalon `git clone` dhe `git pull`
- `--repo`: adresa e depos Git që përdoret gjatë klonimit të `webc`, parazgjedhje `https://atomgit.com/anydb/webc.git`
- `--site-dir`: përdoret për skanimin e konfigurimit të faqes dhe direktorit të hyrjes ku janë të mundësuar pamjet e brendshme, parazgjedhje `site`
- `--pull` / `--no-pull`: a ekzekutohet `git pull` kur depoziti `webc` ekziston tashmë në direktorin prind, parazgjedhje `true`
- `--list`: liston komponentët me lidhje të buta dhe gjendjen e tyre
- `--check`: verifikon nëse ekzistojnë lidhje të buta të vjedhura, të gabuara ose në konflikt, në rast të anomalisë del me gjendje jo-zero
- `--prune`: pastron lidhjet e buta që nuk referohen më nga burimi i projektit ose varësitë transitore

Komponentët me shumë gjuhë varësohen nga `$i18n/_.js` përmes importit relativ. `webc dl` kompilon hyrjen e komponentit, modulat e ndihmës JS të referuara nga hyrja dhe makron `$i18n` në `default.js`. `webc add` lidh automatikisht këtë modul dhe varësitë e tij transitore; kur lidhet vetëm, përdoret `webc add '$i18n'`, dhe pas publikimit në CDN korrespondon me `$i18n.js`.

### `site [mode]`

Përdore `webc site app`, `webc site page` ose `webc site s3` për të zgjedhur modalitetin e ndërtimit. Kur nuk specifikohet, ndërtohet `page`. Brenda depozitës, mund të përdoret `bun site` në vend të `webc site`.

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

- `app` është i përshtatshëm për WebView të telefonave. Pikëhyrja përdor rrugë të formës `#/zh/doc/dev`. Të dhënat e faqes, demonstrimet, terminet dhe varësit e kodit mbarkohen të gjithë në një JS. Stilet përfshihen me paketën, duke përdorur fontet e sistemit. Interfaqet e biznesit vijnë nga aplikacioni.
- `page` vendos tërë `page/` në rrënjën e faqes. Serveri duhet të hartojë `/zh/doc/dev` në `/zh/doc/dev.html`. Lëvizjet brenda faqes ngarkojnë JSON sipas kërkesës. Ruajni 404, RSS, hartën e faqes, ikonat dhe paketat e komponentëve nga `/c/`.
- `s3` ndërtet vetëm në memoriam. Emri i domain-it të burimeve ofron burime me hash dhe përmbajtjen e `<hash>.md`, ndërsa statin kryesor ofron faqet e uebit, indeksin dhe sitemap. Emri i domain-it të burimeve duhet të lejojë lexim cross-origin nga statin kryesor. Faqja kryesore përdor `index.html`, ndërsa faqet e tjera përdorin direkt çelësa objektesh si `zh`, `zh/doc/dev`, etj. Lidhjet e vjetra `/zh/` kthehen me 301 te `/zh`, duke ruajtur parametrat e pyetjes.

Dy modesi online publikojnë [llms.txt](https://llmstxt.org/) dhe `sitemap.xml` në rrënjën e faqes. Modelet zgjedhin gjuhën nga `/llms.txt`, pastaj gjejnë tekstin përkatës në Markdown nga `/zh/llms.txt`. Motorët e kërkimit duhet vetëm të dërgojnë `/sitemap.xml`, i cili liston copët e ngjeshura me gzip për çdo gjuhë. Adresa e tekstit për `page` ka formën `/zh/doc/dev.md`, ndërsa adresa e tekstit për `s3` përbëhet nga `s3.prefix` dhe emri i skedarit. Sigurohuni që teksti të jetë i lexueshëm publikisht.

Shkruani cilësimet e botimit në `site/site.nt`, ku `url` përdoret për të gjeneruar adresa kanonike dhe lidhje absolute në indeks.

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

- `out` specifikon rrënjën e daljes për `page` dhe `app`. `from` specifikon gjuhën burimore që përdoret gjatë skanimit të faqes dhe përkthimit.
- `lang.default` është gjuha e përdorur kur gjuha e vizitorit nuk përputhet, paragoni `en`, duhet të jetë gjuhë e mbështetur nga faqja; `lang.order` përcakton rendin e prioritetit të menysë së gjuhëve.
- Kur përkthimet e faqeve të botuara mungojnë, janë bosh ose të shënuara si projekt, ndërtimi i liston të gjitha elementet e munguara njëherësh dhe mban direktorinë e botimit të mëparshëm.
- `page.prefix` specifikon shtegun e burimeve, me parësor `/a/`. Pas ndryshimit në `/static/`, burimet shkruhen edhe në `page/static/`.
- Plotëso domenin e veçantë të burimeve dhe shtegun në `s3.prefix`. Zëvendëso domenin shembull para publikimit. Vendos `s3.extensionless` në `false` për të ruajtur shtojcat origjinale të skedarëve.
- `page` mund të caktojë `cdn_out` për të specifikuar një direktor të veçantë për daljen e resurseve. Direktori i daljes zgjidhet relativisht nga direktoria e punës dhe pastruhet gjatë ndërtimit; përdorni një direktor të veçantë.
- Caktimi i `tran: true` në nivelin kryesor mund të ekzekutojë përkthimin inkremental para ndërtimit lokal. Modaliteti S3 lexon vetëm përkthimet ekzistuese.

`publish.js` dhe `site.nt` ndodhen në të njëjtën repertori dhe ngarkohen gjatë ndërtimit. Shembulli më poshtë i lejon Page të paketojë varësitë dhe i lejon S3 të ngarkojë versionin e specifikuar të `lang` nga jsDelivr. Nëse Page përdor gjithashtu të njëjtën hartë, shtoni `page: { importmap }` në objektin e eksportimit.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Karatë në `importmap` mund të përputhen saktësisht me modulat, ose përdoren parathënat e paketeve që mbarojnë me `/` për të përputhur nënshtegjet. Vlera e hartimit me parathënetë gjithashtu duhet të mbarojë me `/`. Kur harti nuk specifikohet, përdoret mbarkimi i varësive lokale. App gjithmonë i mbarkon varësit.
- Konfiguro `s3.publish(assets, pages)` në `publish.js`. Ndërtuesi mbledh inventarin e plotë në memorje, duke pritur përfundimin e thirrjes së rikthimit për publikim. Të dyja grupet e objekteve përdorin shtegun si çelës dhe `[Buffer, llojin MIME]` si vlerë. Në mungesë të thirrjes së rikthimit, kryhet vetëm ndërtimi.
- S3 gjeneron dhe kompreson HTML-in sipas gjuhës. Faqet ngarkojnë stilat, hartimin e importeve dhe skriptet e biznesit përmes `/B.js` fiks. Lidhjet e shumëgjuhëshme shkrueshen në hartën e faqeve (sitemap).
- Gjatë publikimit, caktoni `Content-Type` sipas llojit të objektit. Ngarkoni fillimisht burimin me hash. Gjatë lidhjes së parë, shkruani fillimisht `B.js`, pastaj faqen e zakonshme dhe faqen kryesore. Për publikimet e mëvonshme, ndërrojeni `B.js` pas faqes kryesore. Caktoni `Cache-Control: no-store` për `/B.js` dhe bëni që CDN-ja dhe fijeve të punës së serverit të anashkalojnë memorien bufer.
- `webc site s3 --preview` ofron faqet dhe burimet statike direkt nga memoria, duke anashkaluar thirrjen e rikthimit për publikim. Përveç shtegut të rrënjës, adresat me slash në fund ridrejtohen me 301 te adresat pa slash në fund, duke ruajtur parametrat e kërkesës.
- Emrat e burimeve vijnë nga hash-i i përmbajtjes përfundimtare. Ndërtuesi fillëz përpunon skedarët e referuar, pastaj rishkruan referencat dhe llogarit hash-in e skedarëve të nivelit më të lartë. Kur bllokat formojnë një unazë, ndërtimi dështon dhe liston zinxhirin e referencave.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ose `-c` specifikon skedarin e konfigurimit të faqes; me parësore lexon `site/site.nt`.
- `--preview` nisin shërbimin e parashikimit pas ndërtimit; adresa e dëgjimit përcaktohet nga `preview.host` dhe `preview.port`.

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

## Interfaqe programimi

Modulat e nënkomandave ndodhen në `@webc.site/cli/cmd/`. Funksioni i eksportuar parazgjedhur pranon një objekt opsionesh ose argumente të kaluara sipas pozicionit; emrat e argumenteve përkorrespondojnë formës snake-case të opsioneve përkatëse të linjës së komandave.

- `cmd/new.js`：`new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, krijon direktorin e komponentit dhe kthen rrugën absolute të tij.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, me parazgjedhje `comp` bosh, `port` `3000`, `host` `127.0.0.1`. Kthehen `{ web, url }`; në modalitetin e faqes së plotë, përfshihet gjithashtu `conf` i normalizuar.
- `cmd/dl.js`：`dl({ ui_dir, cwd, from_lang, out, tran })`, me dalje parazgjedhuse `dist/dl`. Kthen `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`：`pub({ dl_dir, cwd, out, name, version })`, lexon parazgjedhur nga `dist/dl` dhe shkruan në `dist/pub`. Emri i paketës është `@webc.site/ui`. Kthen `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, klono ose tërhiq depozitin `webc` të direktorit prind dhe lidh komponentët dhe varësitë transitore me lidhje të buta me rrugë relative, kthen `{ created, skipped, repo, action }`; gjithashtu eksporton `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` dhe konstantet e gjendjes `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, skanimon në mënyrë të parazgjedhur `['ui']`, modaliteti `prod`, dalja `dist/i18n`, kthen `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kur `clear` është e vërtetë, kthen `{ cleared }`; përndryshe kthen rezultatin e përkthimit të SDK-së. `on_progress(ev)` merr ngjarje përparimi; fushat e ngjarjes përfshijnë `kind`, `done`, `total`, `hit`, `fail`, `out` dhe `msg`. Moduli eksporton gjithashtu `progressRender(plain, out)`, i cili kthen një thirrje kthimjese për paraqitjen e përparimit.
- `cmd/site.js`: `site(cwd)` kthen një detyrë ndërtimi faqeje me thirrje kthimjese të konfiguruar për përkthim dhe publikim komponentësh; mund të vazhdohet me konfigurim zinxhir dhe të thirret `build()`.

Vlerat parazgjedhje të zgjedhjeve janë të centralizuara në `@webc.site/cli/const.js`, duke përfshirë `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` dhe `DEFAULT_RETRY`.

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

Kur ekzekutosh `webc i18n --s3`, ngarkon paketat e gjuhëve sipas hash-it të përmbajtjes përmes [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); përdor `--suffix` për të përcaktuar nëse shkruhen objekte me shtojcë apo pa shtojcë.
