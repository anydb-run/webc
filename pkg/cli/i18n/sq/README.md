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

Ekshekuto `webc add api` për të instaluar konfigurimin parësor të kërkesave të faqes, verifikimit me kod dhe fustanit të hyrjes në llogari. Çdo modul që merr pjesë në inicializimin mban `default.js` të vet; pas ndryshimeve lokale, rinstalimi i ruaj këto ndryshime. Përdorimi i `--force` i mbrapsht ndryshimet lokale. Shiko [Inicjalizimi i faqes së plotë](https://webc.site/zh/ui/api) për detaje.

Ndërton komponente të pavarura në dy hapa dhe i shkarkon në drektorinë e synuar.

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

Komponentet shumëgjuhëshe varëen nga importi relativ i `$i18n/_.js`. `webc dl` kompjilon hyrjen e komponentit, modulat ndihmëse JS të referuara nga hyrja dhe makrot `$i18n` në `default.js`. `webc add` e instalon automatikisht këtë modul; për instalim veçmas përdorni `webc add '$i18n'`. Pas publikimit në CDN, i korrespondon skedarit `$i18n.js`.

### `site [mode]`

Përdore `webc site app`, `webc site page` ose `webc site s3` për të zgjedhur modalitetin e ndërtimit. Kur nuk specifikohet, ndërtohet `page`. Brenda depozitës, mund të përdoret `bun site` në vend të `webc site`.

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

- `app` është i përshtatshëm për WebView të telefonave. Pikëhyrja përdor rrugë të formës `#/zh/doc/dev`. Të dhënat e faqes, demonstrimet, terminet dhe varësit e kodit mbarkohen të gjithë në një JS. Stilet përfshihen me paketën, duke përdorur fontet e sistemit. Interfaqet e biznesit vijnë nga aplikacioni.
- `page` deployon të gjithë `page/` në drektorinë rrënjëse të faqes. Çdo rrugë gjeneron me parësore `index.html` nën drektori; duke vizitur `/zh/doc/dev` lexohet dokumenti i parë-renderuar. Lëvizjet brenda faqes ngarkojnë JSON sipas kërkesës. Ruhen 404, RSS, harta e faqes, ikonat dhe paketa e komponenteve `/c/`.
- `s3` fillëz ngarkon objektet nën `assets/` në domenin e veçantë të burimeve me Content-Type sipas specifikimit në `mime.json`, pastaj publikon `www/`. Domeni i burimeve duhet të lejojë leximin ndërdomin nga faqja kryesore; harku i cookie-t të faqes kryesore duhet të përjashtojë domenin e burimeve. HTML dhe skedarët SEO mbeten në faqen kryesore.

Shkruaj konfigurimin e publikimit në `site/site.nt`; kur ndryshon modalitetin, kalo vetëm emrin e modalitetit.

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

- `out` është drektoria rrënjëse e daljeve e përbashkët për të tre modalitetet. `ui_dir` specifikon drektorinë e bibliotekës së komponenteve, `from` specifikon gjuhën burimore.
- `page.prefix` specifikon shtegun e burimeve, me parësor `/a/`. Pas ndryshimit në `/static/`, burimet shkruhen edhe në `page/static/`.
- Plotëso domenin e veçantë të burimeve dhe shtegun në `s3.prefix`. Zëvendëso domenin shembull para publikimit. Vendos `s3.extensionless` në `false` për të ruajtur shtojcat origjinale të skedarëve.
- Të dyja modalitetet e faqes mund të vendosin `ext: .html` për të ruajtur shtojcat e faqes dhe `cdn_out` për të specifikuar një drektori të veçme të daljeve të burimeve. Drektoria e daljeve zgjidhet relativisht drektorise së punimit; pastruhet gjatë ndërtimit, prandaj përdor një drektori të dedikuar.
- Vendos `tran: true` në nivelin kryesor për të ekzekutuar përkthimin inkremental para ndërtimit; me parësore është mbyllur.

`publish` tregon skedarin e konfigurimit JS në të njëjten drektori me `site.nt`, ngarkohet gjatë ndërtimit. Shembulli më poshtë lejon që Page të mbarkojë varësit dhe S3 të ngarkojë një version të specifikuar të `icode` nga jsDelivr. Nëse Page përdor edhe të njëjtën hartë, shto `page: { importmap }` në objektin e eksportimit.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Karatë në `importmap` mund të përputhen saktësisht me modulat, ose përdoren parathënat e paketeve që mbarojnë me `/` për të përputhur nënshtegjet. Vlera e hartimit me parathënetë gjithashtu duhet të mbarojë me `/`. Kur harti nuk specifikohet, përdoret mbarkimi i varësive lokale. App gjithmonë i mbarkon varësit.
- Me parësore shkruhet vetëm në disk. Për të ngarkuar gjatë ndërtimit, shto `async upload(key, buf, mime)` te `s3` i konfigurimit JS. Shkruaj `buf` siç është te objekti që përkatë `prefix + key`, vendos Content-Type në `mime`. Ndërtuesi pret përfundimin e ngarkimit; dështimi duhet të hidhë një jashtëzotë. Vlera kthyese nuk përdoret për emërtim.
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
- `cmd/dev.js`：`dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, parazgjedhur `comp` bosh, `port` `3000` dhe `host` `127.0.0.1`. Kthen `{ web, url }`; në modalitetin e faqes së plotë përfshihet gjithashtu `conf` i normalizuar.
- `cmd/dl.js`：`dl({ ui_dir, cwd, from_lang, out, tran })`, me dalje parazgjedhuse `dist/dl`. Kthen `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`：`pub({ dl_dir, cwd, out, name, version })`, lexon parazgjedhur nga `dist/dl` dhe shkruan në `dist/pub`. Emri i paketës është `@webc.site/ui`. Kthen `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`：`add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, me burim parazgjedhur `@webc.site/ui` dhe dalje `src/ui`. `fetchFn` mund të zëvendësojë kërkesat e rrjetit, ndërsa `cdn_li` përcakton listën e host-ëve
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, skanimon në mënyrë të parazgjedhur `['ui']`, modaliteti `prod`, dalja `dist/i18n`, kthen `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kur `clear` është e vërtetë, kthen `{ cleared }`; përndryshe kthen rezultatin e përkthimit të SDK-së. `on_progress(ev)` merr ngjarje përparimi; fushat e ngjarjes përfshijnë `kind`, `done`, `total`, `hit`, `fail`, `out` dhe `msg`. Moduli eksporton gjithashtu `progressRender(plain, out)`, i cili kthen një thirrje kthimjese për paraqitjen e përparimit.
- `cmd/site.js`: `site(cwd)` kthen një detyrë ndërtimi faqeje me thirrje kthimjese të konfiguruar për përkthim dhe publikim komponentësh; mund të vazhdohet me konfigurim zinxhir dhe të thirret `build()`.

Vlerat parazgjedhuse të opsioneve janë të grupuara në `@webc.site/cli/const.js`, përfshirë `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` dhe `DEFAULT_RETRY`.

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
