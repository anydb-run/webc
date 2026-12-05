# webc

Raamistikuta funktsionaalsete komponentide süsteem ja ehitustööriistade ketas, mis suleb Webi ja Lynx platvormi.

Iga komponent asub eraldi kausas, kus on allikas, stiilid, mitmekeelsed sissed ja eelvaate sisening; ehitusfaasis toetakse originaalsete ESM väljundite tootmist, millel puuduvad npm sõltuvused ning mis saab otse allalaadida ja muuta või importida veebi-URL-i kaudu.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) baasil kirjutatakse `$i18n` kõned kompilatsioonigaas ümber keelepaki ligipääsuks positsioonilise indeksiga; keele vahetamisel uuendatakse liiniseadet kohapeal, ilma lehte taaskaadeta.

Arendusfaasis laaditakse tõlkesised vajadusel komponentide kaupa, toetades kuumu uuendamist; iseseisvad avalduspaketid laadivad vajadusel komponentide kaupa vastavaid keeli; täisveebikuja ehitamisel liidetakse keele kaupa sisurüssifailideks, mis saab vajadusel üles laadida objektiladudesse või kirjutada kohalikku kausta.

## Installimine

Paigaldage käsureadi tööriist globaalselt (eemalt peab olema paigaldatud [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Kasutamine

Looge komponente, käivitage näituse lehekujunduse eelvaade, ehitage kaks sammuga iseseisvad komponentide paketid ja laadige need alla tarbija projekti:

```sh
# Uue komponendi skeleti loomine
webc new Alert

# Kõigi komponentide näituse lehekujunduse eelvaate käivitamine
webc dev

# Ühe komponendi isoleeritud silumise käivitamine (valikuliselt Lynx silumisvoo sisselülitamine)
webc dev Copy --lynx

# Esimene samm: looge loetavad, ilma npm sõltuvusteta allalaadimise komponendid kausta dist/dl
webc dl

# Teine samm: looge kahest kihist pakett veebi-URL viitega ja npm avaldamisega kaustast dist/dl kausta dist/pub
webc pub

# Laadige komponendid ja nende sõltuvused CDNi-st või kohalikust kaustast kausta src/ui ilma npm laadimiseta (package.json-i ei muudeta)
webc add Copy Toast -o src/ui

# Loe täislehekujunduse tootmisvarad ja sisu-rusa keelepaketid
webc build --target all
```

Teise sammu ehituse väljundeid saab ka otse brauseris või esiplaanikoodis veebi-URL-i kaudu importida:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paketi struktuur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): käsureadi tööriist, mis integreerib skeleti loomise, silumise, tõlgu, kaks sammuga ehitamise, ilma npm laadimise ja täislehekujunduse pakkimise voo
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstraktse süntaksi puu kompileerija, import-sõltuvuste skaneerija ja `.nt` keelepaketi kompileerimisvalidator
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): mitmekeelse olekuhaldus, globaalne instantsidevaheline bus, kaardilehtede vaheline levitamine ja kaksiklõpuli ajajooksu laadur
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/) plugin Webi ja [Lynx](https://lynxjs.org/) ehituskonfiguratsiooni ühtlustamiseks ning näituse lehekujunduse vahend
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): brauseri originaalsed sõlmeoperatsioonid, stiili sisestus, sündmuste seotud, lõikealad ja virtuaalset kerimisliidi primaare
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI põhimõttel topeltajajooksu vastavaks seadistatud sõlmeprimaare ja peat-tausta kaksliini sill
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimalistlik puhasfunktsioonide reaktiivne väärtuste konteiner ja tuletatud tellimuste primaarsed ühikud

## Komponentide kaust

Iga komponent asub `ui/<komponent>/` all ja sisaldab endas kõiki ajajooksu ja dokumentatsiooni varasid:

- `_.js`: komponendi peamine sisening, eksportib kinnitamisfunktsiooni `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) stiilid, kirjutatud komponendi juurklahhi nime kohal, ilma komponentide vahelise `@import` kasutamiseta
- `i18n/<keel>/_.nt`: ühekordne tasane võtme-väärtuse sisemed, toetavad [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) mustris sisestamist
- `i18n/<keel>/README.md`: komponendi dokumentatsioon, esimese rea pealkiri kasutatakse näituse lehekujunduse indeksi kokkuvõtteks
- `demo/`: iseseisev eelvaate sisening, iseseisva allalaadimise paketi ehitamisel automaatselt ignoreeritakse

## Sisseehitatud komponendid

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): konteinerkaart sildiga ja mitme ridadega kirjeldusega
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): ühe klahhi koopia nupp, olekuhoiatusiga ja automaatse lähtestamisega
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): ripploendi keele valija
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): mitmeplatvormiline kohandatud ujuv kerimisliidi konteiner
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): olekuvahetuse kaardipaneel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): ülaosas kerke teave, toetab automaatset sulgemist, järjekorra asendamist ja Esc vabastamist

## Tõlkekonfiguratsioon

Kui käidate `webc tran` või edastate ehituskäsurealis `--tran`, tõlgitakse `.nt` sissed ja dokumentatsioon [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) kaudu.

Laodir juurkausta `i18n.nt` näide:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skaneerimiseks määratud tõlkekausta metsi
- `from`: allikakeele kood
- `to`: sihtkeelte koodide loetelu; jätmisel tõlgitakse tööriista sisseehitatud kõiki sihtkeeli

Iga alampaketi liidesekirjeldus ja käsurea täielik parameetrite loetelu vt [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentatsioonis.
