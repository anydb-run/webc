# webc

Īpaši vienkārša, bez ietvaru funkcionālā Web komponentu sistēma un veidošanas rīku ķēde.

Katra komponenta avotkods, stili, vairāku valodu ieraksti un priekšskatījuma sākumpunkts tiek glabāti atsevišķā direktorijā; veidošanas posmā tiek atbalstīts izkārtojumā izvedums bez npm atkarībām, ko var tieši lejupielādēt un modificēt vai importēt tiešsaistes URL `import` kā natīvu ESM produktu.

Izmantojot [oxc-parser](https://www.npmjs.com/package/oxc-parser), kompilācijas laikā `$i18n` izsaukumi tiek pārrakstīti kā piekļuve valodu pakotnēm pēc pozicionālā indeksa; mainot valodu, saskarnes teksts tiek atjaunināts uz vietas, nepārlādējot lapu.

Izstrādes laikā ieraksti tiek ielādēti pēc vajadzības katram komponentam un tiek atbalstīta karstā atjaunināšana; atsevišķi publicētas pakotnes un komponentu demonstrācijas katram komponentam pēc vajadzības slinkti ielādē attiecīgo valodu pakotni; visas vietnes pamatteksts tiek apvienots valodās saturu identificējošās haša failos, kurus pēc izvēles var augšupielādēt objektu glabātavā vai ierakstīt lokālajā direktorijā.

## Izstrādes rokasgrāmata

- [Komponentu izstrādes process](./dev.md): četru līmeņu atkārtotas izmantošanas arhitektūra, skeleta izveide, loģikas rakstīšana un pieņemšanas process
- [Stilu un nevainojamas dizaina specifikācija](./styl.md): pamatsistēmas `Lg`/`Bg`/`Btn`, klasesvārdu konfliktu novēršana un šķidra stikla specifikācija
- [Demonstrācijas rakstīšanas un atkļūdošanas rokasgrāmata](./demo.md): priekšskatījums bez backenda, vairāku valodu atbalsts pēc vajadzības, karstā atjaunināšana un pārlūkprogrammas pieņemšanas saraksts
- [Kompilācijas laikā izmantojamās vairāku valodu un dokumentācijas specifikācija](./i18n.md): ierakstu formāts, `$i18n` makro, dinamisku datu avotu reaktīva atjaunināšana un tulkošana

## Instalēšana

Globāli instalējiet komandrindas rīku (vispirms jāinstalē [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Izstrādājot šī repozitorija avotkodā, pēc atkarību instalēšanas varat ātri palaist ar skriptu:

```sh
bun i
bun dev
bun test
```

## Izmantošana

Izveidojiet komponentu, palaidiet demonstrācijas vietnes priekšskatījumu, divos soļos izveidojiet neatkarīgu komponentu pakotni un lejupielādējiet to patērētāja projektā:

```sh
# Izveidojiet jauna komponenta skeletu
webc new Alert

# Palaidiet visu komponentu demonstrācijas vietnes priekšskatījumu (pārlūkprogrammā atveriet http://127.0.0.1:3000)
webc dev

# Palaidiet atsevišķa komponenta izolētu atkļūdošanu (pārlūkprogrammā atveriet http://127.0.0.1:3000)
webc dev Copy

# Izveidojiet un lokāli priekšskatiet neatkarīgu statisku demonstrācijas vietni (HTML + Islands + demonstrācijas slinkti ielādētas valodu pakotnes)
webc site --preview

# Pirmais solis: izveidojiet dist/dl direktorijā lejupielādējamu, lasāmu komponentu bez npm atkarībām
webc dl

# Otrais solis: no dist/dl izveidojiet divu līmeņu pakotni ar tiešsaistes URL atsaucēm un npm publicējumu uz dist/pub
webc pub

# Lejupielādējiet komponentu un tā atkarības no CDN vai lokālās direktorijas bez npm uz src/ui (nemainot package.json)
webc add Copy Toast -o src/ui
```

Var arī tieši pārlūkprogrammā vai frontenda kodā, izmantojot tiešsaistes URL, importēt otrajā solī iegūtos būves rezultātus (tīri stilu komponenti tiek importēti tikai kā blakusefekti):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakotnes struktūra

- [@webc.site/cli](../../pkg/cli/): komandrindas rīks, kas apvieno skeleta izveidi, atkļūdošanu, tulkošanu, divu soļu veidošanu, lejupielādi bez npm un statiskās vietnes iepakojuma procesu
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstraktās sintakses koka kompilators, importēto atkarību skeneris un `.nt` valodu pakotņu kompilācijas validētājs
- [@webc.site/i18n](../../pkg/i18n/): vairāku valodu stāvokļa pārvaldība, globāla starpinstanču koplietota saskarne, pārraide starp cilnēm un izpildlaika ielādētājs pēc vajadzības
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) spraudnis, kas apvieno Stylus validāciju, kopīgās ievadprogrammas ģeneratoru un `$i18n` kompilācijas pārveidi
- [@webc.site/site](../../pkg/site/): statiskās vietnes un demonstrācijas apakšpakotņu dzinējs, kas balstīts uz Pug un Markdown bez regulārajām izteiksmēm (ietver vietnes karti, RSS, RealFavicon un vēstures laika līniju)

## Komponentu direktorija

- `ui/<moduļa nosaukums>/`: visi moduļi, kurus var neatkarīgi importēt un lejupielādēt, tiek glabāti vienā līmenī [ui/](../../ui/):
  - Tīri JS rīki (maza kameļa nosaukumi, piem., [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) u.c.): pēc noklusējuma satur tikai `_.js` un `i18n/<valoda>/README.md` (moduļi, kas nepieciešami interaktīvai izmēģināšanai, piem., `dom`, var ietvert arī `demo/`), bez `_.styl`
  - Pamata stilu komponenti (`style` klase, liela kameļa nosaukumi): satur tikai `_.styl` un blakusefektu ieejas failu `_.js` bez jebkura JS eksporta (importē paša komponenta stilus un atkarīgos pamata stilus), tieši pieejams, izmantojot `import 'https://.../Load.js'`
  - Interaktīvie un izkārtojuma komponenti (`ui` klase, liela kameļa nosaukumi): ietver `_.js`, `_.styl`, `i18n/<valoda>/README.md` un `demo/`, eksportē tīras funkcijas pieslēgšanas saskarni
  - `i18n/<valoda>/_.nt`: viena līmeņa atslēgu un vērtību ieraksti, kas atbalsta [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) veidņu interpolāciju
  - `demo/`: atsevišķa priekšskatījuma sākumpunkts un demonstrācijai paredzēti ieraksti `demo/i18n/<valoda>/_.nt`; veidojot komponentu pakotnes `dl`/`pub` un vietnes valodu pakotnes, tie tiek automātiski izolēti un neiekļauti sākumlapā
- `site/`: komponentu demonstrācijas vietnes salikšanas slānis, skatiet [site/](../../site/); pamatojoties uz [site.nt](../../site/site.nt) un Pug veidnēm, tas saliek visas vietnes skeletu un interaktīvās salas

## Iebūvētie komponenti

### Pamatstili

- [Badge](../../ui/Badge/): šķidra stikla nozīmītes un birkas
- [Bg](../../ui/Bg/): nevainojams zīda maigas gaismas audekla fons
- [Btn](../../ui/Btn/): vienota šķidra stikla pogu sistēma
- [DocGrid](../../ui/DocGrid/): divu un trīs kolonnu dokumentu režģa izkārtojuma stili
- [Lg](../../ui/Lg/): šķidra stikla pamatmateriāli un dizaina žetoni
- [Load](../../ui/Load/): tīri CSS riņķveida ielādes animācija un aizpildījuma konteiners

### Interaktīvie komponenti

- [Back](../../ui/Back/): apaļas matēta stikla atpakaļpoga
- [Box](../../ui/Box/): modālais uznirstošais logs (atbalsta aizsegu, aizvēršanas pogu un aizvēršanu ar taustiņu Esc)
- [Captcha](../../ui/Captcha/): bezatkarīgs binārs vizuāli interaktīvs captcha un uznirstošo logu process
- [Card](../../ui/Card/): nevainojami matēta stikla kartītes un saraksti
- [CmdTab](../../ui/CmdTab/): komandrindas un instalācijas avota cilņu pārslēgšanas konteiners
- [Copy](../../ui/Copy/): viena klikšķa kopēšanas ikonas poga (ar uzvednrādījuma burbuli un automātisku atiestatīšanu)
- [I18n](../../ui/I18n/): vairāku valodu pārslēgšanas poga un virtuālās ritināšanas izvēles uznirstošais logs
- [Input](../../ui/Input/): peldošas etiķetes šķidra stikla ievades lauks (atbalsta RTL un kļūdu stāvokli)
- [Menu](../../ui/Menu/): matēta stikla sānu joslas navigācijas izvēlne
- [Nav](../../ui/Nav/): caurspīdīga, peldoša un pie virsmas piesūcoša navigācijas josla
- [NavMenu](../../ui/NavMenu/): adaptīva augšējā navigācijas josla un mobilā izvilkamā izvēlne
- [Pop](../../ui/Pop/): viegls stikla stila peldošs uzvednrādījuma burbulis
- [Scroll](../../ui/Scroll/): viegls konteiners ar virtuālu pārklājošu ritināšanas joslu
- [Search](../../ui/Search/): globālās komandu paneļa meklēšanas komponents (atbalsta valodu pārslēgšanu bez lapas atjaunināšanas)
- [Select](../../ui/Select/): šķidra stikla nolaižamā izvēle (atbalsta opciju dinamisku atjaunināšanu)
- [Side](../../ui/Side/): pa kreisi vai pa labi izslīdinošs matēta stikla izvilkamais panelis
- [Tab](../../ui/Tab/): cilņu pārslēgšanas komponents (atbalsta neredzamas ieliektās stūres, cilņu atjaunināšanu un saglabāšanu)
- [Timeline](../../ui/Timeline/): pēc gadiem grupēta emuāra laika joslas sānu josla un mobilā izvilkamā versija
- [Toast](../../ui/Toast/): kaudzēti izvietota viegla paziņojuma josla (atbalsta parasto un kļūdu stāvokli)
- [Toc](../../ui/Toc/): peldošs satura rādītājs, kas ritina līdzi tekstam un izceļ aktīvo sadaļu

### Satura noformēšana

- [Code](../../ui/Code/): gaišs koda demonstrēšanas konteiners ar viena klikšķa kopēšanu
- [H1](../../ui/H1/): centrēts metāliskās pārejas virsraksts
- [Md](../../ui/Md/): viegls un drošs Markdown renderēšanas komponents (ar hidrēta koda bloka kopēšanas pogu)
- [O](../../ui/O/): zils apaļas joslas apakšvirsraksts

### Tīri JS rīki

- [key](../../ui/key/): tastatūras ievades stāvokļa noteikšana un pieejamas darbības aktivizēšana
- [lazyMount](../../ui/lazyMount/): lēna resursietilpīgu demonstrāciju vai moduļu pievienošana, izmantojot Cross-Viewport
- [link](../../ui/link/): tā paša domēna saites bloķēšana un ārējo saišu atzīmēšana ar `_blank`
- [markdown](../../ui/markdown/): Markdown parsētājs bez regulārajām izteiksmēm, izmantojot stāvokļu automātus, un drošības filtrs
- [math](../../ui/math/): pēc pieprasījuma ielādējams TeX uz MathML kompilators bez regulārajām izteiksmēm
- [outTap](../../ui/outTap/): klausīšanās uz klikšķiem ārpus elementa
- [pjax](../../ui/pjax/): gluda lapas galvenās zonas pārslēgšana bez visas lapas atjaunināšanas
- [rx](../../ui/rx/): minimālists reaktīvu vērtību konteiners un atvasinātu abonementu pārvaldība
- [scrollHide](../../ui/scrollHide/): paslēpšana ritinot uz leju un parādīšana ritinot uz augšu
- [scrollSpy](../../ui/scrollSpy/): dokumenta virsrakstu pozīciju novērošana ritināšanas laikā
- [store](../../ui/store/): lokāla atmiņas atslēgu un vērtību lasīšana un rakstīšana

## Testēšana un validācija

Izpildot `bun test` repozitorija saknes direktorijā, var palaist pilnu testu komplektu, kas aptver:

- `$i18n` pārrakstīšanu kompilācijas laikā, atkarību skenēšanu, `demo/` ierakstu robežu izolāciju un `.nt` validāciju
- komponentu darbību bez galvas, Markdown/MathML parsētājus bez regulārajām izteiksmēm un reāllaika vairāku valodu pārslēgšanu
- divu soļu izplatīšanas uzbūvi (`dl` -> `pub` -> `add`), CLI darbplūsmu un neatkarīgas statiskās demonstrēšanas vietnes uzbūvi

## Tulkošanas konfigurācija

Izpildot `webc tran` vai pievienojot `--tran` uzbūves komandai, tulkojiet `.nt` ierakstus un dokumentus, izmantojot [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Repozitorija saknes direktorijas [i18n.nt](../../i18n.nt) piemērs:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: tulkojamo direktoriju simbolu kombinācija skenēšanai
- `from`: avota valodas kods
- `to`: mērķvalodu kodu saraksts; ja tiek izlaists, tulko uz visām rīka iebūvētajām mērķvalodām

Sīkāku informāciju par katra apakšpakotnes saskarni un pilnu komandrindas parametru sarakstu skatiet [CLI dokumentācijā](../../pkg/cli/i18n/zh/README.md).
