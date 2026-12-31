# @webc.site/cli

`webc` komandrindas rīks, kas atbild par komponentu šablonu ģenerēšanu, karšās atjaunošanas atkļūdošanu, divsoņu neatkarīgu Web komponentu izveidi, Git un relatīvo ceļu simbolisko saišu balstītu komponentu sinhronizāciju, daudzzemju tulkošanas kompilēšanu un statisko demonstrāciju vietņu izveidi.

Konfigurācijas skripts izmanto vietnes saskarni ar `@webc.site/site`. Projekta pārbaudes konfigurācija tiek importēta no `@webc.site/cli/knip.js`.

## Instalācija

Instalējiet globālo komandrindas rīku (pirms tam jāinstalē [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Lietošana

Izveidojiet un priekšskatiet vienu komponentu vai pilnu demonstrācijas vietni:

```sh
# Ģenerē komponenti, stilus, terminus un demonstrācijas šablonu zem ui/Alert
webc new Alert

# Palaidiet pilnas bibliotēkas demonstrācijas vietnes attīstības serveri
webc dev

# Palaust viena komponenta atkļūdošanas serveri
webc dev Copy
```

Divsoņu neatkarīgu komponentu izveide vai simboliski saistītu komponentu sinhronizācija no vecāka kataloga `webc` repozitorija.

```sh
# Pirmais solis: kompilēt ui/ par lasāmu, ar relatīviem ceļiem un nepieciešamajām ārējām atkarībām saglabātu lejupielādējamo komponentu (dist/dl)
webc dl

# 2. solis: No dist/dl ģenerējiet saspiežamus un tiešsaistes URL importu produktus CDN/npm publikācijai (dist/pub)
webc pub

# Vecāka kataloga klonēšana vai atjaunošana ../webc, projekta atsauču skenēšana un komponentu kopā ar pārejošām atkarībām simboliskās saišu pievienošana ext/webc
webc add

# Konkrētas komponentes simboliskās saites izveidošana vai git pull izlaišana, izmantojot lokālo repozitoriju
webc add Copy --no-pull
```

Tulko un veido demonstrācijas vietni vai valodas pakotni:

```sh
# Pārbaudiet .nt sintaksi un izpildiet inkrementālo tulkošanu caur @i18n.site/sdk
webc tran

# Kompilēt tikai valodas pakotnes uz dist/i18n
webc i18n

# Kompilēt un priekšskatīt statisko vietni
webc site --preview
```

## Komandrindas parametri

### Izveidot vietni

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Izmantojiet `--local /path/to/webc`, lai piesaistītu vietējo rīku komplektu. Komponenti tiek piesaistīti ar mīkstajām saitēm no tā paša pirmkoda; darbā bezsaistē izpildiet `bun run add --no-pull`. Ja nepieciešams komponentu saraksts un detalizētās lapas, pievienojiet `ui` parametram `--pages`. Jauni komponenti pēc noklusējuma ir melnraksti; tos vispirms var testēt ar `webc dev Alert`.

### `new <name>`

Pirmais burts nosaka karkasa tipu. Eksistējošās mapes netiks pārrakstītas.

- `webc new motionCurve` izmanto mazkameļu nosaukumu, ģenerē tīra skripta ieejas punktu `_.js` un pagaidām neizdotu `i18n/<from>/README.md`.
- `webc new Alert` izmanto lielkameļu nosaukumu, ģenerē komponentes ieejas punktu, stilus, dokumentāciju, komponentes ierakstu un neatkarīgu demonstrāciju.

- `<name>`: obligāts positionāls params, komponentes nosaukums
- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--from`: avota valoda; pēc noklusējuma tiek izmantota vietnes `from` vērtība, bet, ja tā nav konfigurēta, tiek izmantots `zh`
- `--cat`：ieraksta klasifikācijas nosaukumu failā `site/compGroup.js`. Pēc noklusējuma mazā kamieļa režīmā rakstītie rīki tiek pieskaitīti `cat_js`, bet Lielā kamieļa režīmā rakstītās komponentes — `cat_ui`. `.api` adapteri seko attiecīgajām komponentēm ar tādu pašu nosaukumu.

### `check`

`webc check` un nodošanas āķis izmanto vienus un tos pašus stila standartus, koda noteikumus, komponentu atkarības, mīkstās saites un Knip pārbaudes. Komponentu demonstrācijas vietnē tiek pārbaudīts, vai publiskās komponentes un to demonstrācijas nav atkarīgas no melnrakstiem. Gan jaunu komponentu izveides, gan pārbaudes laikā tiek lasīts `GROUP_LI` masīvs failā `site/compGroup.js`; komentāros norādītie nosaukumi reģistrācijā netiek ieskaitīti.

- `import-cycle` uzskaita slēgtos ciklus, ko veido statiskie importi un atkārtotā eksportēšana. Dinamiskie importi, `require` izsaukumi un resursi, kas tiek lasīti pēc oriģinālā teksta vai adreses, šajā pārbaudē netiek ņemti vērā.
- `import-layer` norāda pār robežām esošas atsauces. Komponentes nedrīkst atsaukties uz vietni, backendu vai būvēšanas rīkiem; vietne nedrīkst tieši atsaukties uz backendu; rīku bibliotēkas nedrīkst atsaukties uz vietnes projektiem vai backendu. Arī dinamiskie importi ievēro šīs robežas.

Projekta saknes `knip.config.js` failā kopīgā konfigurācija tiek importēta no `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` reģistrē faktiski eksistējošās uzbūves ieejas punktus un ar maršrutiem aktivizētos skatus. Knip identificē testus, izmantojot `package.json` failā norādīto `bun test`. Tikai pēc komponentu demonstrēšanas aktivizēšanas komponenti un to demonstrācijas ieejas punkti tiek klasificēti kā atsevišķi moduļi. Palīgfunkcijām joprojām ir jābūt faktiskiem izsaukējiem.

### `dev [comp]`

Palaidiet viena komponenta izolētas testēšanas vai demonstrācijas vietnes izstrādes serveri. Ja `--from` nav norādīts, tiek izmantota vietnes avota valoda; neatkarīgai komponentu bibliotēkai pēc noklusējuma tiek izmantota `zh`.

- `[comp]`: neobligāts komponentes nosaukums, izlaižot, palaiž visas vietnes demonstrācijas pakalpojumu
- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--site-dir`: demonstrācijas vietnes avota direktorija, noklusēti `site`
- `--conf, -c`: vietnes konfigurācijas faila ceļš, pēc noklusējuma lasa `<site-dir>/site.nt`
- `--from`: avota valoda; pēc noklusējuma tiek izmantota vietnes `from` vērtība, bet, ja tā nav konfigurēta, tiek izmantots `zh`
- `--port`: Web atkļūdošanas ports, noklusējuma vērtība `3000`
- `--host`: klausīšanas saimnieka adrese, noklusēti `127.0.0.1`

### `dl`

Izdošanas statusu nosaka pēc avota valodas faila `i18n/<from>/README.md`. Komponenti ar `publish: false` netiek iekļauti lejupielādes paketē. Ja publiskais komponents tieši vai netieši atsaucas uz melnrakstu, komanda pirms izvades direktorijas notīrīšanas ziņo par kļūdu un uzskaita atkarību ķēdi.

Kompilējiet izdodamos komponentus par lasāmu, neatkarīgu ESM direktoriju, kas saglabā nepieciešamās ārējās atkarības (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, kopīgo runtime `_/` un `manifest.json`).

- `--ui-dir`: komponentu bibliotēkas saknes direktorija, noklusēti `ui`
- `--from`: avota valoda; pēc noklusējuma tiek izmantota vietnes `from` vērtība, bet, ja tā nav konfigurēta, tiek izmantots `zh`
- `--out`: izvades direktorija, noklusēti `dist/dl`
- `--tran`: pirms būves izpilda `tran` inkrementālo tulkošanu, noklusēti `false`

### `pub`

Lasiet lejupielādes pakotni pēc `dl/manifest.json` faila nosaukuma un kopsavilkuma, ignorējot failus, kas nav minēti manifestā. Pārtrauciet, ja fails trūkst, ceļš nav derīgs vai kopsavilkums neatbilst. Ģenerējiet divslāņu izdošanas pakotni: saknes direktorijā — saspiests `<Comp>.js` (ar iekļautu CSS, deduplikāciju caur `svg/<hash>.js` un vienkomponenta direktoriju `i18n/<Comp>/<lang>.js`), kā arī apakšdirektoriju `dl/`.

- `--dl`: 1. soļa būves rezultātu direktorija, noklusēti `dist/dl`
- `--out`: publikācijas pakotnes izvades direktorija, noklusēti `dist/pub`
- `--name`: ģenerētās `package.json` pakas nosaukums, noklusēti `@webc.site/ui`
- `--ver`: norādītais pakas versijas numurs, izlaižot, lasa pašreizējās darba mapes `package.json` vai izmanto `0.1.0`

### `add [comp..]`

Hostprojekta vecāka direktorijā automātiski klonē vai ātri atjaunina `webc` repozitoriju (pēc noklusējuma `../webc`), skenē projekta avotkodu, konfigurētos stilus un aktivizētos iebūvētos skatus, pēc tam nepieciešamos komponentus un to atkarības ar relatīvajiem ceļiem kā simboliskās saites pievieno `site.nt` direktorijai `ext`. Tīrīšanas laikā simboliskajām saitēm tiek izmantots tas pats ieejas punktu saraksts. Ja darba direktorijā ir neatgriezti izmaiņas, atjaunināšana tiek izlaista. Ja atjaunināšana neizdodas, tiek ģenerēta kļūda; vietējo kopiju var skaidri izmantot ar `--no-pull`.

- `[comp..]` — neobligāts pozīcijas parametrs; izlaižot, projekta atsauces tiek automātiski izskenētas, norādot — simboliskās saites tiek izveidotas pēc norādītās komponentes un to pārejošām atkarībām
- `--ext, --out`: mērķa direktorija, kas pārraksta vietnes `ext`; ja nav norādīta, tiek izmantots `ext/webc`
- `--from` — tieša lokālā `ui` kataloga norāde, izlaižot `git clone` un `git pull`
- `--repo` — Git repozitorijas adrese `webc` klonēšanas laikā, noklusēti `https://atomgit.com/anydb/webc.git`
- `--site-dir` — vietnes konfigurācijas un iešanas kataloga skenēšana iebūvēto skatu ieslēgšanai, noklusēti `site`
- `--pull` / `--no-pull` — vai izpildīt `git pull`, ja vecāka katalogā jau pastāv `webc` repozitorija, noklusēti `true`
- `--list` — simboliski saistīto komponentu un to statusu saraksts
- `--check` — simbolisko saišu pārbaude, vai nav izkaru, kļūdainu vai konfliktējošu saišu; izņēmuma gadījumā iziešana ar ne-nulles statusu
- `--prune` — simbolisko saišu notīrīšana, kuras vairs netiek atsauktas no projekta avota koda vai pārejošām atkarībām

Daudzzemju komponentes ar relatīvo importu ir atkarīgas no `$i18n/_.js`. `webc dl` kompilē komponentes iešanas punktu, iešanas punktā atsauktos palīgas JS moduļus un `default.js` makro `$i18n`. `webc add` automātiski pievieno šo moduli un tā pārejošās atkarības; atsevišķai pievienošanai izmanto `webc add '$i18n'`, publicējot CDN, atbilst `$i18n.js`.

### `site [mode]`

Izmantojiet `webc site app`, `webc site page` vai `webc site s3`, lai izvēlētos kompilācijas režīmu. Ja režīms netiek norādīts, tiek kompilēts `page`. Krātājā var izmantot `bun site` kā `webc site` aizstājēju.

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

- `app` ir piemērots mobilo tālruņu WebView. Ieejas punkts izmanto `#/zh/doc/dev` formata maršrutus. Lapu dati, demonstrācijas, termini un koda atkarības tiek iekļauti vienā JS failā. Stilus iekļauj kopā ar pakojumu, izmantojot sistēmas fontus. Biznesa saskarnes joprojām nodrošina lietojumprogramma.
- `page` izvieto visu `page/` vietnes saknes direktorijā. Serverim jāatveido `/zh/doc/dev` uz `/zh/doc/dev.html`. Vietnes iekšējās pārejas nepieciešamības gadījumā ielādē JSON. Saglabājiet 404, RSS, vietnes karti un ikonas. `/c/` komponentu pakotni ģenerējiet tikai tad, ja ir iespējota komponentu demonstrēšana un ir pieejami publicējami komponenti.
- `s3` tiek izveidots tikai atmiņā. Resursu domēns nodrošina hēšresursus un `<hash>.md` saturu, savukārt galvenā tīmekļa vieta nodrošina tīmekļa lapas, indexus un sitemap. Resursu domēnam ir jāatļauj galvenajai tīmekļa vietai cross-origin lasīšana. Sāklappusē tiek izmantots `index.html`, pārējās lapas tieši izmanto objektu atslēgas, piemēram, `zh`, `zh/doc/dev`. Vecā saite `/zh/` tiek pārvirzīta uz `/zh` ar 301 pārvirzījumu, saglabājot vaicelmes parametrus.

Abos tiešsaistes režīmos vietnes saknē tiek publicētas [llms.txt](https://llmstxt.org/) un `sitemap.xml`. Modelis no `/llms.txt` izvēlas valodu, pēc tam `/zh/llms.txt` atrod atbilstošo Markdown pamattekstu. Meklētājprogrammai ir jāiesniedz tikai `/sitemap.xml`, kurā ir uzskaitīti katras valodas gzip fragmenti. `page` pamatteksta adrese ir formā `/zh/doc/dev.md`, savukārt `s3` pamatteksta adrese veidota no `s3.prefix` un faila nosaukuma. Pārliecinieties, ka pamatteksts ir publiski lasāms.

Publicēšanas iestatījumus ierakstiet `site/site.nt`, kur `url` tiek izmantots kanonisko adresu un absolūto saišu veidošanai katalogā.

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

- `out` nosaka `page` un `app` izvades saknes katalogu. `from` nosaka avota valodu, kas tiek izmantota lapu uzmeklēšanā un tulkošanā.
- `lang.default` ir valoda, ko izmanto, ja apmeklētāja valoda netiek atpazīta; noklusējumā `en`, un tai jābūt vietnei atbalstītai valodai; `lang.order` nosaka valodu izvēlnes prioritāšu secību.
- Ja publicēto lapu tulkojumi ir trūkstoši, tukši vai atzīmēti kā melnraksti, būve uzreiz uzskaita visus trūkstošos vietrakstus un saglabā iepriekšējo publicēšanas katalogu.
- `page.prefix` norāda resursu ceļu, noklusējumā `/a/`. Mainot uz `/static/`, resursi tiks rakstīti arī `page/static/`.
- `s3.prefix` ierakstiet atsevišķo resursu domēnu un ceļu. Pirms publicēšanas aizstājiet piemēra domēnu. `s3.extensionless` uzstādot `false`, var saglabāt dažādu failu sākotnējos paplašinumus.
- `page` var iestatīt `cdn_out`, lai norādītu atsevišķu resursu izvades direktoriju. Izvades direktoriju interpretē attiecībā pret darba direktoriju. Izmantojiet īpašu direktoriju; pēc veiksmīgas uzbūvēšanas tas tiks pilnībā aizstāts.
- Augšējā līmenī iestatot `tran: true`, pirms lokālās būvēšanas tiek palaists inkrementālais tulkojums. S3 režīmā tiek lasīti tikai esošie tulkojumi.

`publish.js` un `site.nt` atrodas tajā pašā katalogā un tiek ielādēti veidošanas laikā. Tālākdotais piemērs ļauj lapai (Page) iepakot atkarības, bet S3 ielādēt norādītās versijas `lang` no jsDelivr. Ja lapai ir tāda pati import map, eksporta objektā pievienojiet `page: { importmap }`。

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` atslēgas var precīzi atbilst moduļiem; ar `/` beidzošs pakeša prefikss var atbilst apakšceļiem. Prefiksa kartējuma vērtībai arī ir jābeidzas ar `/`. Ja kartējums ir izlaists, tiek izmantota lokālo atkarību iepakojums. App vienmēr iepakojuma atkarības.
- `publish.js` failnos konfigurēt `s3.publish(assets, pages)`. Būvētājs atmiņā krāj pilno sarakstu un gaida, līdz publicēšanas atpakaļsaite ir pabeigta. Abām objektu grupām ir ceļš kā atslēga un `[Buffer, MIME tips]` kā vērtība. Ja atpakaļsaite nav konfigurēta, notiek tikai būve.
- S3 pēc valodas ģenerē un saplaka HTML. Lapas caur fiksētu `/B.js` ielādē stilus, importu karti un biznesa skriptus. Daudzvalodu saites tiek ierakstītas vietnes kartē.
- Publicēšanas laikā iestatiet `Content-Type` atbilstoši objekta tipam. Vispirms augšupielādējiet heša resursu. Pirmajā pieslēgumā vispirms pierakstiet `B.js`, pēc tam parasto lapu un sākumlapu. Nākamajās publicēšanas reizēs pēc sākumlapas pārslēdziet `B.js`. Iestatiet `/B.js` parametru `Cache-Control: no-store` un nodrošiniet, lai CDN un servera darba pavedieni izlaistu kešatmiņu.
- `webc site s3 --preview` tieši no atmiņas sniedz lapas un statiskos resursus, izlaižot publicēšanas atpakaļsaisti. Izaņemot saknes ceļu, adreses ar slīprakstu beigās tiek novirzītas ar 301 uz adresēm bez slīpraksta, saglabājot vaicājuma parametrus.
- Resursu nosaukums tiek iegūts no gala satura hasha. Kompilētājs vispirms apstrādā atsauktos failus, pēc tam pārraksta atsauces un aprēķina augstāka līmeņa failu hash. Ja bloki veido ciklu, kompilācija kļūdās un tiek uzskaitīta atsaņu ķēde.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` vai `-c` norāda vietnes konfigurācijas failu; noklusējumā tiek lasīts `site/site.nt`.
- `--preview` pēc kompilācijas palaiž priekšskatīšanas serveri; klausīšanās adrese tiek noteikta ar `preview.host` un `preview.port`.

### `i18n`

Oficiālās uzbūves laikā vietējie un ārējie komponenti tiek atlasīti atbilstoši avota valodas norādēm, un, skenējot projekta sakni, melnraksti tiek izslēgti. Ja melnrakstu direktorija tiek norādīta skaidri, tiek ģenerēta kļūda. Izstrādes vārdnīcā var būt melnraksti, taču tos nevar augšupielādēt. Komandas izvades valodas un failu nosaukumu sasaiste.

- `--dir`: skenēšanas direktoriju masīvs, noklusēti `['ui']`
- `--from`: avota valoda; pēc noklusējuma tiek izmantota vietnes `from` vērtība, bet, ja tā nav konfigurēta, tiek izmantots `zh`
- `--mode`: kompilācijas režīms; tiek atbalstīti `prod`, `comp` un `dev`, bet pēc noklusējuma tiek izmantots `prod`
- `--suffix`: ražošanas pakotnes faila nosaukuma sufikss, iestatot tukšu virkni, izdod kailu hash nosaukumu, noklusēti `.js`
- `--out`: vietējā izvades direktorija; izstrādes režīmā pēc noklusējuma ir `.cache/i18n`, citos režīmos — `dist/i18n`.
- `--s3`: ražošanas valodas pakotņu augšupielādi objektu krātuvē un atgrieztās saites rakstīšanu `lang_map`, noklusēti `false`
- `--tran`: pirms kompilācijas izsauc `tran` vārdu vienību tulkošanai, noklusēti `false`
- `--include-demo`: iekļaut `demo` mapes vārdu vienetes, noklusēti `false`

### `tran`

Vispirms ar [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) pārbauda viena līmeņa `.nt` sintaksi un interpolācijas mainīgos, pēc tam izsauc [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vārdu vienību un dokumentu tulkošanai.

- `--dir`: tulkojamās direktoriju masīvs, tukšs un pastāvot `i18n.nt`, izpilda pēc konfigurācijas faila noteikumiem
- `-c, --conf`: norādīta uzdevuma konfigurācijas faila ceļš
- `--from`: avota valodas kods, noklusēti `zh`
- `-t, --to`: norādīto mērķa valodu kodu masīvs, atbalsta komatu atdalītu vai atkārtotu parametru pārnešanu
- `--api-conf`: modeļa saskarnes konfigurācijas faila ceļš (noklusēti lasa `I18N_API_CONF` vai sistēmas konfigurācijas direktoriju `i18n.site/api.nt`)
- `-j, --jobs`: globālā tulkošanas paralēlisma augšējā robeža
- `--theirs`: pastāvot Git konflikta marķierus, dod priekšroku saplūšanas pusei, noklusēti `false`
- `--purge`: iztīra mērķa direktorijas tulkošanas kešatmiņu un iziet, neizsaucot tulkošanas API, noklusēti `false`
- `--check`: pirms tulkošanas izpilda `.nt` struktūras validāciju, var izlaist ar `--no-check`, noklusēti `true`
- `--plain`: Piespiedu kārtā izvada tulkošanas progresu rindiņa pa rindiņai, pēc noklusējuma terminālī automātiski atjauno progresjoslu, noklusējuma vērtība: `false`
- `--quiet`: Atslēdz reāllaika tulkošanas progresa izvadi, noklusējuma vērtība: `false`
- `--retry`: automātisko papildpārtulkošanas atkārtoto mēģinājumu skaits, ja daži faili nēkas, par noklusējumu `3`

## Konfigurācijas faili

### Tulkošanas uzdevuma konfigurācija `i18n.nt`

Izpildot `webc tran` un nesnorādot `--dir`, meklē `i18n.nt` darba direktorijā:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skenējamās `i18n` direktorijas ceļš vai globa modelis
- `from`: avota valodas kods
- `to`: mērķa valodu kodu saraksts, izlaižot, tulko līdz visām atbalstītajām valodām

Modeļa saskarnes konfigurācija `api.nt`, terminu vārdnīca `i18n.term.nt` un tulkošanas kešatmiņas mehānisms tiek vienoti pārvaldīti caur [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objektu krātuves augšupielādes vides mainīgie

Palaižot `webc i18n --s3`, valodas pakas tiek augšupielādētas pēc satura hasha, izmantojot [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); `--suffix` nosaka, vai rakstīt objektam ar paplašinumu, vai bez paplašinuma.
