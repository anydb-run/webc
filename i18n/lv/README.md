# webc

Bezrāmju funkcionālo komponentu sistēma un būvšanas rīku ķēde, kas apvieno Web un Lynx.

Katrs komponents tiek glabāts atsevišķā direktorijā kopā ar izkoda failiem, stiliem, daudzu valodu ierakstiem un priekšskatījuma ieejas punktu; būvšanas posmā atbalstīti natīvie ESM produkti bez npm atkarībām, kurus var tieši lejupielādēt un mainīt vai importēt ar tiešsaistes URL `import`.

Balstoties uz [oxc-parser](https://www.npmjs.com/package/oxc-parser), kompilācijas laikā `$i18n` izsaukumi tiek pārrakstīti par valodu pakotņu piekļvi pēc pozīcijas indeksa; mainot valodu, saskarnes teksts tiek atjaunināts uz vietas, nepārlādējot lapu.

Izstrādes laikā ieraksti tiek ielādēti katram komponentam pēc vajadzības, un tiek atbalstīta karstā atjaunināšana; neatkarīgas publicēšanas pakotnes ielādē attiecīgo valodu ierakstus pēc komponenta un vajadzības; būvējot visu vietni, ieraksti tiek apvienoti pēc valodas saturu hašētajos failos, ar iespēju augšupielādēt objektu glabātavā vai ierakstīt lokālā direktorijā.

## Izstrādes rokasgrāmata

- Komponentu izstrādes process: četru slāņu atkārtotas izmantošanas arhitektūra, skeleta izveide, loģikas rakstīšana un pieņemšanas process
- Stila un nevainojamas saskaņošanas standarti: `Lg`/`Bg`/`Btn` pamatsistēma, klašu nosaukumu konfliktu novēršana un šķidra stikla standarti
- Demo rakstīšanas un atkļūdošanas rokasgrāmata: priekšskatījums bez backenda, karstā atjaunināšana un pārlūkprogrammas pieņemšanas saraksts
- Kompilācijas laika daudzvalodu un dokumentācijas standarti: terminu formāts, `$i18n` makro, dinamisku datu avotu reaktīva atjaunināšana un tulkošana
- Lynx daudzplatformu atkļūdošanas rokasgrāmata: abu platformu primitīvu kartēšana, automātiska CSS saderības apstrāde, SSE karstā ielāde un priekšskatīšana darbvirsmā/īstā ierīcē

## Instalēšana

Komandrindas rīka globālā instalēšana (vispirms jāinstalē [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Izstrādājot šajā repozitorijā, pēc atkarību instalēšanas varat ātri palaist skriptus:

```sh
bun i
bun dev
bun test
```

## Izmantošana

Komponenta izveide, demonstrācijas vietnes priekšskatījuma palaišana, divu soļu neatkarīga komponenta pakotnes būvniecība un lejupielāde patērētāja projektā:

```sh
# Jauna komponenta karkasa izveide
webc new Alert

# Palaist visu komponentu demonstrācijas vietnes priekšskatījumu (pārlūkprogrammā atveriet http://127.0.0.1:3000)
webc dev

# Palaist atsevišķa komponenta izolētu atkļūdošanu (pārlūkprogrammā atveriet http://127.0.0.1:3000)
webc dev Copy

# Palaist Web + Lynx abu platformu reāllaika uzbūves un atkļūdošanas plūsmu
webc dev Copy --lynx

# Vienlaikus atvērt darbvirsmas Lynxtron logu un aktivizēt karsto ielādi
webc dev Copy --desktop

# Izveidot un lokāli priekšskatīt neatkarīgu statisko demonstrācijas vietni
webc site --preview

# Pirmais solis: lasāmas, bez npm atkarībām lejupielādējamās komponentes būvniecība uz dist/dl
webc dl

# Otrais solis: no dist/dl divu slāņu pakotnes būvniecība uz dist/pub ar tiešsaistes URL atsaucēm un npm publicēšanu
webc pub

# Komponenta un tā atkarību lejupielāde no CDN vai lokālās direktorijas bez npm uz src/ui (package.json netiek mainīta)
webc add Copy Toast -o src/ui

# Visas vietnes ražošanas resursu un saturu hašēto valodu pakotņu būvniecība
webc build --target all
```

Otrajā solī izveidotos produktus var arī importēt tieši pārlūkā vai priekšgalā caur tiešsaistes URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Lynx priekšskatīšana un atkļūdošana

Pēc `webc dev <komponenta nosaukums> --lynx` palaišanas terminālis vienlaikus aktivizēs Web izstrādes serveri un Lynx bundle serveri:

- `http://127.0.0.1:3000` ir attiecīgā komponenta Web priekšskatījuma lapa; to varat tieši atvērt pārlūkprogrammā, lai salīdzinātu stilus un mijiedarbību.
- `http://127.0.0.1:3001/main.lynx.bundle` ir binārais produkts, kas paredzēts Lynx natīvajam renderēšanas dzinējam. Parastā pārlūkprogrammā, atverot šo adresi, fails tiks tieši lejupielādēts; priekšskatīšanai to jāielādē Lynx konteineris:
  - Darbvirsmas Lynxtron (atbalsta SSE kanālu `/_webc_reload` automātiskai atjaunināšanai; saimniekprogrammas ieejas punkts atrodams [main.js](../../desktop/lynxtron/main.js)):
    - Pirmajā lietošanas reizē vispirms instalējiet darbvirsmas saimniekprogrammas atkarības: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Pēc tam tieši palaidiet `webc dev Copy --desktop` (vai repozitorijā izpildiet `bun dev Copy --desktop`), lai automātiski atvērtu darbvirsmas logu
    - Ja `--lynx` pakalpojums jau darbojas, to varat arī palaist manuāli un savienot: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer mobilajā ierīcē vai emulatorā: atveriet terminālī vienlaikus parādīto vietējā tīkla adresi `http://<vietējā tīkla IP>:3001/main.lynx.bundle` (īstā ierīcē `127.0.0.1` nav pieejams) vai ģenerējiet no vietējā tīkla adreses QR kodu, lai skenētu un priekšskatītu.
- Veidojot uz mērķi `lynx`, rīku ķēde atbilstoši mērķim dinamiski ielādēs adapterus, automātiski izvērsīs `inset` saīsinājumu četru malu pozicionēšanā un izfiltrēs Lynx neatbalstītos `-webkit-*`, Web progresīvās uzlabošanas atribūtus, kā arī `:focus-within` / `::-webkit-*` selektorus, nodrošinot izlaidi bez brīdinājumiem; sīkāku informāciju skatiet [Lynx daudzplatformu atkļūdošanas rokasgrāmatā](./lynx.md).

## Pakotņu struktūra

- [@webc.site/cli](../../pkg/cli/): komandrindas rīks, kas apvieno skeleta izveidi, atkļūdošanu, tulkošanu, divu soļu uzbūvi, npm lejupielādes neesamību un visas vietnes pakotēšanas procesu
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstraktās sintakses koka kompilators, importēto atkarību skeneris un `.nt` valodas pakotņu kompilācijas validators
- [@webc.site/i18n](../../pkg/i18n/): daudzvalodu stāvokļa pārvaldība, globāla starpinstanču saskarne, starp cilnēm raidīšana un abu platformu laika izpildes ielādētājs
- [@webc.site/rsbuild](../../pkg/rsbuild/): vienots Web un [Lynx](https://lynxjs.org/) uzbūves konfigurācijas [Rsbuild](https://rsbuild.dev/) spraudnis, dinamiska adapteru ielāde atbilstoši mērķim, Lynx CSS saderības apstrādātājs un demonstrācijas vietnes starpniekprogramma
- [@webc.site/web](../../pkg/web/): pārlūkprogrammas mezglu primitīvi, kas balstīti uz `classList`, natīvu `<button>`, `AbortController` un pasīvu klausīšanos, kā arī starpliktuve un virtuālā ritināšanas josla
- [@webc.site/lynx](../../pkg/lynx/): uz Lynx Element PAPI balstīti abu platformu saskaņoti mezglu primitīvi (ieskaitot abu platformu stāvokļa klašu kartēšanu) un galvenā fona divu pavedienu tilti

## Komponentu direktorija

- `ui/<moduļa nosaukums>/`: visi moduļi, kurus var neatkarīgi importēt un lejupielādēt, ir izvietoti [ui/](../../ui/) direktorijā:
  - Tīri JS rīki (ar mazu burtu sākuma nosaukumiem, piemēram, [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): satur tikai `_.js` un `i18n/<valoda>/README.md`, bez `_.styl` un `demo/`; instalēšanas veidu un dokumentāciju var tieši apskatīt demonstrācijas vietnē
  - Pamata stili (`Lg`, `Bg`, `Btn`): `_.js` importē tikai paša `_.styl` un atkarīgos pamata stilus, nevis `@webc.site/web`
  - Mijiedarbības un izkārtojuma komponenti (ar lielo burtu sākuma nosaukumiem): satur `_.js`, `_.styl`, `i18n/<valoda>/README.md` un `demo/`; eksportē tīras funkcijas pieslēgšanas saskarni `(dom, ...args) => unmount`
  - `i18n/<valoda>/_.nt`: vienlīmeņa izplansti atslēgu-vērtību ieraksti, atbalsta [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) veidņu interpolāciju
  - `demo/`: neatkarīgas priekšskatīšanas ieejas punkts; veidojot neatkarīgu lejupielādes pakotni, tas tiek automātiski ignorēts; tīri JS moduļi demonstrāciju nesniedz
- `site/`: komponentu demonstrācijas vietnes salikšanas slānis; skatiet [site/](../../site/). Tajā saglabāti tikai maršrutēšana, `/ls` un `/doc` datu ieguve, kā arī lapu skeleti; visa vispārējā mijiedarbība un stāvoklis tiek atkārtoti izmantots no `ui/`

## Iebūvētie komponenti

### Pamata stili

- [Bg](../../ui/Bg/): nevainojams zīda maigas gaismas audekla fons
- [Btn](../../ui/Btn/): vienota šķidra stikla pogu sistēma
- [Lg](../../ui/Lg/): šķidra stikla pamatmateriāli un dizaina žetoni

### Mijiedarbības komponenti

- [Back](../../ui/Back/): apaļa miglota stikla atpakaļpoga
- [Box](../../ui/Box/): modālais uznirstošais logs (atbalsta aizsegumu, aizvēršanas pogu un aizvēršanu ar Esc)
- [Card](../../ui/Card/): nevainojami migloti stikla kartītes un saraksti
- [Copy](../../ui/Copy/): viena klikšķa kopēšanas ikonas poga (ar burbuļveida paziņojumu un automātisku atiestatīšanu)
- [I18n](../../ui/I18n/): daudzvalodu pārslēgšanas poga un virtuālās ritināšanas izvēles uznirstošais logs
- [Nav](../../ui/Nav/): caurspīdīga peldoša, pie virsmas piesūcoša navigācijas josla
- [Pop](../../ui/Pop/): viegls stiklveida peldošs burbuļveida paziņojuma komponents
- [Scroll](../../ui/Scroll/): viegls abu platformu virtuālo ritināšanas joslu pārklājuma konteiners
- [Search](../../ui/Search/): globālās komandu paneļa meklēšanas komponents (atbalsta valodas pārslēgšanu bez lapas atjaunināšanas)
- [Select](../../ui/Select/): šķidra stikla nolaižamā izvēlne (atbalsta opciju dinamisku atjaunināšanu)
- [Tab](../../ui/Tab/): cilņu pārslēgšanas komponents (atbalsta nevainojamas ieliektas stūres un pastāvīgumu)
- [Toast](../../ui/Toast/): kaudzveida viegls paziņojumu joslas komponents (atbalsta parasto un kļūdas stāvokli)

### Satura izkārtojums

- [Code](../../ui/Code/): gaišs koda demonstrācijas konteiners ar viena klikšķa kopēšanu
- [H1](../../ui/H1/): centrēts metāliskās pārejas virsraksts
- [Md](../../ui/Md/): viegls un drošs Markdown renderēšanas komponents
- [O](../../ui/O/): zils apaļas joslas apakšvirsraksts

### Tīri JS rīki

- [key](../../ui/key/): tastatūras ievades stāvokļa noteikšana un pieejamas darbības aktivizēšana
- [outTap](../../ui/outTap/): klikšķu ārpus elementa uzraudzība
- [route](../../ui/route/): viegls History API vienas lapas maršrutēšanas rīks
- [rx](../../ui/rx/): minimālists reaktīvu vērtību konteiners un atvasinātu abonementu pārvaldība
- [scrollHide](../../ui/scrollHide/): paslēpšanās ritinot uz leju un parādīšanās ritinot uz augšu
- [store](../../ui/store/): lokāla noturīga atslēgu un vērtību lasīšana un rakstīšana

## Testēšana un validācija

Repozitorija saknes direktorijā izpildot `bun test`, varat palaist pilnu testu komplektu, kas aptver:

- `$i18n` pārrakstīšanu kompilācijas laikā, atkarību skenēšanu un `.nt` validāciju
- Web un Lynx abu platformu bezgalvas komponentu laika izpildi (ieskaitot starp pavedieniem veicamu valodas pārslēgšanu un stāvokļa klašu pastāvīgumu)
- Visu `ui/` komponentu Lynx `main.lynx.bundle` bezbrīdinājumu izlaidi kā kvalitātes kontroles slieksni
- Divu soļu izplatīšanas uzbūvi (`dl` -> `pub` -> `add`), CLI procesu un neatkarīgas statiskās demonstrācijas vietnes izveidi

## Tulkošanas konfigurācija

Izpildot `webc tran` vai norādot `--tran` būvniecības komandā, `.nt` ieraksti un dokumentācija tiek tulkoti, izmantojot [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Repozitorija saknes [i18n.nt](../../i18n.nt) piemērs:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: rakstzīmju maska skenējamajām tulkošanas direktorijām
- `from`: avota valodas kods
- `to`: mērķa valodu kodu saraksts; izlaižot — tulkošana uz visām rīka iebūvētajām mērķa valodām

Sīkāku informāciju par katra apakšpakotņa saskarni un pilnu komandrindas parametru sarakstu skatiet [CLI dokumentācijā](../../pkg/cli/i18n/zh/README.md).
