# webc

Bezrāmju funkcionālo komponentu sistēma un būvšanas rīku ķēde, kas apvieno Web un Lynx.

Katrs komponents tiek glabāts atsevišķā direktorijā kopā ar izkoda failiem, stiliem, daudzu valodu ierakstiem un priekšskatījuma ieejas punktu; būvšanas posmā atbalstīti natīvie ESM produkti bez npm atkarībām, kurus var tieši lejupielādēt un mainīt vai importēt ar tiešsaistes URL `import`.

Balstoties uz [oxc-parser](https://www.npmjs.com/package/oxc-parser), kompilācijas laikā `$i18n` izsaukumi tiek pārrakstīti par valodu pakotņu piekļvi pēc pozīcijas indeksa; mainot valodu, saskarnes teksts tiek atjaunināts uz vietas, nepārlādējot lapu.

Izstrādes laikā ieraksti tiek ielādēti katram komponentam pēc vajadzības, un tiek atbalstīta karstā atjaunināšana; neatkarīgas publicēšanas pakotnes ielādē attiecīgo valodu ierakstus pēc komponenta un vajadzības; būvējot visu vietni, ieraksti tiek apvienoti pēc valodas saturu hašētajos failos, ar iespēju augšupielādēt objektu glabātavā vai ierakstīt lokālā direktorijā.

## Instalēšana

Komandrindas rīka globālā instalēšana (vispirms jāinstalē [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Izmantošana

Komponenta izveide, demonstrācijas vietnes priekšskatījuma palaišana, divu soļu neatkarīga komponenta pakotnes būvniecība un lejupielāde patērētāja projektā:

```sh
# Jauna komponenta karkasa izveide
webc new Alert

# Visu komponentu demonstrācijas vietnes priekšskatījuma palaišana
webc dev

# Viena komponenta izolētās testēšanas palaišana (pēc izvēles iespējot Lynx testēšanas plūsmu)
webc dev Copy --lynx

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

## Pakotņu struktūra

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): komandrindas rīks, kas apvieno karkasa izveidi, testēšanu, tulkošanu, divu soļu būvniecību, bez npm lejupielādi un visas vietnes pakotņu būvniecības procesu
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstraktās sintakses koka kompilators, importēto atkarību skeneris un `.nt` valodu pakotņu kompilācijas validators
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): daudzu valodu stāvokļa pārvaldība, globāla starpinstanču koplietotne, starpcilņu pārraida un abpusējais darbības laika ielādētājs
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/) spraudnis un demonstrācijas vietnes starpnieks, kas apvieno Web un [Lynx](https://lynxjs.org/) būvniecības konfigurācijas
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): pārlūka natīvie mezglu darbības, stilu injecija, notikumu piesaiste, starpliktuve un virtuālās ritināšanas joslas pamatdarbības
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): uz Lynx Element PAPI balstītas abpusēji saskaņotas mezglu pamatdarbības un galvenā un fona divu pavedienu tilts
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimālistisks tīri funkcionāls reaktīvo vērtību konteiners un atvasinātu abonementu pamatdarbības

## Komponentu direktorija

Katrs komponents atrodas `ui/<komponenta nosaukums>/` un sevī ietver visus darbības laika un dokumentācijas resursus:

- `_.js`: komponenta galvenais ieejas punkts, eksportē piesaistes funkciju `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) stili, rakstīti komponenta saknes klases darbības laukā, bez starpkomponentu `@import`
- `i18n/<valoda>/_.nt`: vienlīmeņa izplansti atslēgu-vērtību ieraksti, atbalsta [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) veidņu interpolāciju
- `i18n/<valoda>/README.md`: komponenta apraksta dokumentācija, kuras pirmās rindas virsraksts tiek izmantots demonstrācijas vietnes indeksa kopsavilkumam
- `demo/`: neatkarīgs priekšskatījuma ieejas punkts, ko būvējot neatkarīgu lejupielādes pakotni, automātiski ignorē

## Iebūvētie komponenti

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): konteinera karte ar etiķeti un vairākrindu aprakstu
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): viena klikšķa kopēšanas poga ar stāvokļa indikatoru un automātisku atiestatīšanu
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): nolaižamais valodas izvēlētājs
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): platformām neatkarīgs pielāgojams peldošās ritināšanas joslas konteiners
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): stāvokļa pārslēgšanas cilņu panelis
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): augšējais vieglais paziņojums ar automātisku aizvēršanu, rindkopas nomaiņu un iziešanu, nospiežot Esc

## Tulkošanas konfigurācija

Izpildot `webc tran` vai norādot `--tran` būvniecības komandā, `.nt` ieraksti un dokumentācija tiek tulkoti, izmantojot [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Repozitorijas saknes direktorijā `i18n.nt` piemērs:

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

Sīkāku informāciju par katras apakšpakotnes saskarnēm un pilnu komandrindas parametru sarakstu skatiet [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentācijā.
