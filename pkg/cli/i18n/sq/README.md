# @webc.site/cli

Mjeti i komandave në terminal `webc`, përgjeshëm për gjenerimin e gjeneruesit të komponentëve, debuggimin me përditësim të ngazmues, ndërtimin dy-hapësh të komponenteve të pavarur Web, sinkronizimin e komponentëve bazuar në Git dhe lidhjet e buta me rrugë relative, kompilimin e përkthimeve me shumë gjuhë dhe ndërtimin e faqeve statike paraqitjeje.

Skripti i ndërtimit përdor ndërfaqen e faqes përmes `@webc.site/site`. Konfigurimi i kontrollit të projektit importohet nga `@webc.site/cli/knip.js`.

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
# Hapi i parë: kompjiloni ui/ në komponentë të shkarkueshëm, të lexueshëm, me rrugë relative dhe që ruajnë varësitë e nevojshme të jashtme (dist/dl)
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

# Ndërtoni dhe parashikoni faqen statike
webc site --preview
```

## Parametrat e komandës

### Krijoni faqen

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Përdorni `--local /path/to/webc` për ta lidhur me paketën lokale të veglave. Komponentët lidhen simbolikisht me të njëjtin kod burimor; kur jeni jashtë rrjetit, ekzekutoni `bun run add --no-pull`. Kur ju duhen lista e komponentëve dhe faqet e detajeve, shtoni `ui` në `--pages`. Komponentët e rinj janë në draft në mënyrë parazgjedhore dhe mund të testohen fillimisht me `webc dev Alert`.

### `new <name>`

Karakter i parë përcakton tipin e kornizës. Drektoriet ekzistuese nuk mbulesen.

- `webc new motionCurve` përdor emërtimin camelCase, gjeneron hyrjen e skriptit të pastër `_.js` dhe `i18n/<from>/README.md` me botim të vonuar.
- `webc new Alert` përdor emërtimin PascalCase, gjeneron hyrjen e komponentit, stile, dokumentacion, termin e komponentit dhe demonstrim të pavarur.

- `<name>`: Parametr vendosur i detyrueshëm, emri i komponentit
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--from`：Gjuha burim; parazgjedhur merret nga `from` i faqes, nëse nuk është vendosur përdoret `zh`
- `--cat`: shkruan emrin e kategorisë në `site/compGroup.js`. Si parazgjedhje, mjetet me emra camelCase vendosen te `cat_js`, ndërsa komponentët me emra PascalCase te `cat_ui`. Adapterët `.api` ndjekin komponentin me të njëjtin emër.

### `check`

`webc check` dhe hook-u i commit-it ndajnë të njëjtat njësi stili, rregulla kodi, varësi komponentësh, lidhje simbolike dhe kontrolle Knip. Faqja e shfaqjes së komponentëve kontrollon nëse komponentët publikë dhe demonstrimet e tyre varen nga drafte. Gjatë krijimit dhe kontrollit të komponentëve lexohet gjithmonë vargu `GROUP_LI` në `site/compGroup.js`; emrat në komente nuk llogariten si të regjistruar.

- `import-cycle` liston ciklet e mbyllura që formohen nga importet statike dhe ri-eksportet. Importet dinamike, thirrjet `require` dhe burimet e lexuara sipas tekstit ose adresës nuk marrin pjesë në vlerësim.
- `import-layer` tregon referencat ndërshtresore. Komponentët nuk mund t'u referohen faqes, backend-it ose mjeteve të ndërtimit; faqja nuk mund t'i referohet drejtpërdrejt backend-it; paketat e mjeteve nuk mund t'u referohen projektit të faqes ose backend-it. Edhe importet dinamike i respektojnë këto kufij.

Skedari `knip.config.js` në rrënjën e projektit importon konfigurimin e përbashkët nga `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` regjistron pikat hyrëse të vërteta të ndërtimit dhe pamjet me rrugëtim të aktivizuara. Knip i njeh testet përmes `bun test` në `package.json`. Vetëm pasi aktivizohet paraqitja e komponentëve, komponentët dhe pikat hyrëse të demonstrimit renditen si module të pavarura. Funksionet ndihmëse duhet të kenë ende thirrës real.

### `dev [comp]`

Nisni serverin e zhvillimit për testimin e izoluar të një komponenti të vetëm ose për faqen e paraqitjes. Kur `--from` nuk jepet, përdoret gjuha burimore e faqes; bibliotekat e pavarura të komponentëve përdorin `zh` në mënyrë parazgjedhore.

- `[comp]`: Emri i komponentit opsional, kur mohohet niset shërbimi i faqes ekspozuese të plotë
- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--site-dir`: Direktoria e burimit të faqes ekspozuese, default `site`
- `--conf, -c`: Shtegu i skedarit të konfigurimit të faqes, në mënyrë të parazgjedhur lexohet `<site-dir>/site.nt`
- `--from`：Gjuha burim; parazgjedhur merret nga `from` i faqes, nëse nuk është vendosur përdoret `zh`
- `--port`：Porta e debugimit Web, vlera e parazgjedhur `3000`
- `--host`: Adresa e mikpritësit për pritje, default `127.0.0.1`

### `dl`

Momenti i publikimit përcaktohet sipas `i18n/<from>/README.md` të gjuhës burimore

Kompiloni komponentët e publikueshëm në një direktori ESM të pavarur dhe të lexueshme, duke ruajtur varësitë e nevojshme të jashtme (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime i përbashkët `_/` dhe `manifest.json`).

- `--ui-dir`: Direktorina kryesore e bibliotekës së komponentëve, default `ui`
- `--from`：Gjuha burim; parazgjedhur merret nga `from` i faqes, nëse nuk është vendosur përdoret `zh`
- `--out`: Direktoria e daljeve, default `dist/dl`
- `--tran`: Kryen përkthimin rritës `tran` para ndërtimit, default `false`

### `pub`

Lexoni paketën e shkarkuar sipas emrave të skedarëve dhe përmbledhjeve në `dl/manifest.json`; anashkaloni skedarët që nuk figurejnë në listë. Ndërpritni kur mungojnë skedarë, kur rrugët janë të pavlefshme ose kur përmbledhjet nuk përputhen. Gjeneroni një paketë publikimi me dy nivele: direktorinë rrënjë që përmban `<Comp>.js` të kompresuar (CSS të integruar, `svg/<hash>.js` me çduplikim dhe ndarje, direktorinë për komponent të vetëm `i18n/<Comp>/<lang>.js`) dhe nëndirektorinë `dl/`.

- `--dl`: Direktoria e rezultateve të ndërtimit të hapit të parë, default `dist/dl`
- `--out`: Direktoria e daljeve e paketës së publikimit, default `dist/pub`
- `--name`: Emri i paketës së gjeneruar `package.json`, default `@webc.site/ui`
- `--ver`: Specifikon numrin e versionit të paketës, kur mohohet lexon `package.json` të direktorisë së punës aktuale ose kthehet te `0.1.0`

### `add [comp..]`

Në direktorinë prind të projektit pritës, klonohet ose tërhiqet me shpejtësi repozitorin `webc` (parazgjedhur `../webc`), skanon kodin burimor të projektit, stilet e konfiguruara dhe pamjet e integruara të aktivizuara, pastaj lidh simbolikisht me rrugë relative komponentët e nevojshëm dhe varësitë e tyre në direktorinë `ext` të `site.nt`. Për pastrimin e lidhjeve simbolike përdoret e njëjta grup pikash hyrëse. Nëse në hapësirën e punës ka ndryshime të papërcaktuara, tërheqja anashkalohet. Dështimi i tërheqjes shkakton gabim; mund të përdoret `--no-pull` për të zgjedhur qartë kopjinë lokale.

- `[comp..]`: parametër i pozicionit i zgjedhshëm; kur nënkohet, skanon automatikisht referencat e projektit, kur specifikohet krijon lidhje të buta sipas komponentit të dhënë dhe varësive të tij transitore
- `--ext, --out`：Direktoria e synuar, e zëvendëson `ext`-in e faqes; nëse nuk është vendosur përdoret `ext/webc`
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
- `page` vendos të gjithë `page/` në direktorin rrënjë të faqes. Serveri duhet të mapojë `/zh/doc/dev` në `/zh/doc/dev.html`. Lëvizjet brenda faqes ngarkojnë JSON-in sipas nevojës. Ruhen faqja 404, RSS-ja, harta e faqes dhe ikonat. Paketa e komponentëve `/c/` gjenerohet vetëm kur shfaqja e komponentëve është e aktivizuar dhe ekzistojnë komponentë të publikueshëm.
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
- `page` mund të vendosë `cdn_out` për të specifikuar një direktori të veçantë daljeje për burimet. Direktoria e daljes analizohet relativisht me direktorin e punës. Përdorni një direktori të posaçme; pas përfundimit me sukses të ndërtimit, ajo zëvendësohet e gjitha.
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

Ndërtimi përfundimtar i filtropson komponentët vendorë dhe të jashtëm sipas gjuhës burim; gjatë skanimit të rrënjës së projektit përjashtohen gjithashtu draftet. Përcaktimi i qartë i një direktorie draftesh shkakton gabim. Fjalori i zhvillimit mund të përmbajë draftet, por nuk mund të ngarkohet. Komanda del me hartimin midis gjuhës dhe emrave të skedarëve.

- `--dir`: Rrjetë e direktorive për skanim, default `['ui']`
- `--from`：Gjuha burim; parazgjedhur merret nga `from` i faqes, nëse nuk është vendosur përdoret `zh`
- `--mode`：Mënyra e kompjilimit; mbështet `prod`, `comp` dhe `dev`, parazgjedhur është `prod`
- `--suffix`: Sufiksi i emrit të skedarit të paketës prodhimore, kur vendoset si vargu bosh dalen emra hash të papërpunuara, default `.js`
- `--out`: Direktoria lokale e daljes; në modalitetin e zhvillimit vlera parazgjedhuse është `.cache/i18n`, ndërsa në modalitetet e tjera është `dist/i18n`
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

Kur ekzekutosh `webc i18n --s3`, ngarkon paketat e gjuhëve sipas hash-it të përmbajtjes përmes [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); përdor `--suffix` për të përcaktuar nëse shkruhen objekte me shtojcë apo pa shtojcë.
