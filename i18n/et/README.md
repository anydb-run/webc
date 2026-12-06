# webc

Raamistikuta funktsionaalsete komponentide süsteem ja ehitustööriistade ketas, mis suleb Webi ja Lynx platvormi.

Iga komponent asub eraldi kausas, kus on allikas, stiilid, mitmekeelsed sissed ja eelvaate sisening; ehitusfaasis toetakse originaalsete ESM väljundite tootmist, millel puuduvad npm sõltuvused ning mis saab otse allalaadida ja muuta või importida veebi-URL-i kaudu.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) baasil kirjutatakse `$i18n` kõned kompilatsioonigaas ümber keelepaki ligipääsuks positsioonilise indeksiga; keele vahetamisel uuendatakse liiniseadet kohapeal, ilma lehte taaskaadeta.

Arendusfaasis laaditakse tõlkesised vajadusel komponentide kaupa, toetades kuumu uuendamist; iseseisvad avalduspaketid laadivad vajadusel komponentide kaupa vastavaid keeli; täisveebikuja ehitamisel liidetakse keele kaupa sisurüssifailideks, mis saab vajadusel üles laadida objektiladudesse või kirjutada kohalikku kausta.

## Arendusjuhend

- [Komponendi arendusprotsess](./dev.md): nelja taseme korduskasutuse arhitektuur, raamistiku loomine, loogika kirjutamine ja vastuvõtu protsess
- [Stiili ja nahtumatu disaini standardid](./styl.md): `Lg`/`Bg`/`Btn` põhisüsteem, klassinimede konfliktivältimine ja vedeliku klaasi nõuded
- [Esitluste kirjutamise ja silumise juhend](./demo.md): null-baasilise eelvaate, kuumu uuenduse ja brauseri vastuvõtu kontrollnimekiri
- [Koostusaja mitmekeelsuse ja dokumentatsiooni standardid](./i18n.md): terminite formaadid, `$i18n` makro, dünaamiliste andmeallikate reageeriv värskendus ja tõlge
- [Lynxi platetevahelise silumise juhend](./lynx.md): kahe lõpu primaaride kaardistamine, CSS-i automaatne ühilduvus, SSE kuumu uuendus ning töölaual/reaalse seadme eelvaade

## Installimine

Paigaldage käsureadi tööriist globaalselt (eemalt peab olema paigaldatud [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Selle varude allikkoodi arendamisel on sõltuvuste paigaldamise järel võimalik skriptide kaudu kiiresti käivitada:

```sh
bun i
bun dev
bun test
```

## Kasutamine

Looge komponente, käivitage näituse lehekujunduse eelvaade, ehitage kaks sammuga iseseisvad komponentide paketid ja laadige need alla tarbija projekti:

```sh
# Uue komponendi skeleti loomine
webc new Alert

# Kogu komponentide esitlusjaama eelvaate käivitamine (brauseris avatud: http://127.0.0.1:3000)
webc dev

# Ühe komponenti isoleeritud silumine (brauseris avatud: http://127.0.0.1:3000)
webc dev Copy

# Web + Lynx kahe lõpu reaalajas ehitus ja silumise voog
webc dev Copy --lynx

# Töölaual Lynxtroni akna käivitamine samaaegselt ning kuumu uuenduse aktiveerimine
webc dev Copy --desktop

# Sõltumatu staatilise esitlusjaama ehitamine ja kohaline eelvaade
webc site --preview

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

## Lynxi eelvaade ja silumine

`webc dev <komponendi_nimi> --lynx` käivitamisel käivitab terminal samaaegselt Webi arendusserveri ja Lynxi bundle-teenuse:

- `http://127.0.0.1:3000` on selle komponenti Webi eelvaate leht, mille saab brauseris otse avada stiilide ja interaktsiooni võrdlemiseks.
- `http://127.0.0.1:3001/main.lynx.bundle` on Lynxi natiivse renderdamismootori spetsiaalne binaarne toode; tavalisel brauseril küsitl käivitub faili otse allalaadimine, eelvaate jaoks peab selle laadima Lynxi konteiner:
  - Töölaual Lynxtron (toetab SSE-kanalit `/_webc_reload` automaatse uuendamise jaoks, hosti sisendpunkti vaata [main.js](../../desktop/lynxtron/main.js)):
    - Esimesel kasutamisel paigaldage esmalt töölaual hosti sõltuvused: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Seejärel piisab käivitada `webc dev Copy --desktop` (või varudes `bun dev Copy --desktop`), et automaatselt käivitada töölaual aken
    - Kui `--lynx` teenus juba töötab, saate ka käsitsi käivitada ja ühenduda: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Telefonil või emulaatoril Lynx Explorer: avage terminalis üheskoos kuvatud lankvõrgu aadress `http://<lankvõrgu_IP>:3001/main.lynx.bundle` (reaalsel seadmel ei saa kasutada `127.0.0.1`), või genereerige lankvõrgu aadressi QR-kood ja skaneerige sellest eelvaadet.
- `lynx` sihtkohe ehitamisel laadib tööriistalahendus sihtkohaga dünaamiliselt adaptereid, laiendab automaatselt `inset` lühenduse neli külge kaardistavaks ja eemaldab Lynxi toetamata `-webkit-*`, Webi progressiivse tugevuse omadused ning `:focus-within` / `::-webkit-*` selektorid, saavutades null hoiatustega pakkimise; üksikasjad vaata [Lynxi platetevahelise silumise juhend](./lynx.md).

## Paketi struktuur

- [@webc.site/cli](../../pkg/cli/): käsurea tööriist, mis integreerib raamistiku, silumise, tõlge, kahe sammu ehituse, nulli npm allalaadimise ning kogu saidi pakkimise protsessi
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstraktse süntaksepõhise koodi koostaja, sissejuhtide sõltuvuste skaneerija ja `.nt` keelepaketi koostamise valideerija
- [@webc.site/i18n](../../pkg/i18n/): mitmekeelne olekuhaldus, globaalne ekstsidentne bus, ekstsilbuste vaheline levitamine ning kahe lõpu ajajooksu laadija
- [@webc.site/rsbuild](../../pkg/rsbuild/): Webi ja [Lynxi](https://lynxjs.org/) ehituskonfiguratsiooni ühendav [Rsbuild](https://rsbuild.dev/) plugin, sihtrühma järgi dünaamiliselt laaditavad adapterid, Lynxi CSS-i ühilduvuse protsessor ja esitlusjaama vahend
- [@webc.site/web](../../pkg/web/): `classList`, natiivne `<button>`, `AbortController` ja passiivsele kuulamisele põhinevad brauseri sõlme primaarid, lõiketalad ja virtuaalsed kerimisribad
- [@webc.site/lynx](../../pkg/lynx/): Lynxi Elementi PAPI-le põhinevad kahe lõpu sünkroonisõlme primaarid (kahe lõpu olekuklasside kaardistamisega) ning pea-tausta kahe lõuendi sill

## Komponentide kaust

- `ui/<mooduli_nimi>/`: kõik iseseisvalt viidatavad ja allalaaditavad esimese klassi moodulid on ühtlaselt paigutatud [ui/](../../ui/) alla:
  - Puhtad JS-i tööriistad (väikesel kameelkirjutusega nimetused, nt [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): sisaldavad ainult `_.js` ja `i18n/<keel>/README.md`, ilma `_.styl` ja `demo/`-ta; paigaldamise viisi ja dokumentatsiooni vaadatakse esitlusjaamas otse
  - Põhistiilid (`Lg`, `Bg`, `Btn`): `_.js` importib ainult oma `_.styl`-i ja sõltuvus põhistiile, ei sõltu `@webc.site/web`-st
  - Interaktsiooni ja tipograafia komponendid (suures kameelkirjutuses nimetused): sisaldavad `_.js`, `_.styl`, `i18n/<keel>/README.md` ja `demo/`, ekspordivad puhta funktsiooni paigaldusliidese `(dom, ...args) => unmount`
  - `i18n/<keel>/_.nt`: ühekordne tasane võtme-väärtuse sisemed, toetavad [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) mustris sisestamist
  - `demo/`: sõltumatu eelvaate sisendpunkt, sõltumatu allalaadimispaketi ehitamisel ignoreeritakse automaatselt; puhtad JS-i moodulid ei paku demot
- `site/`: komponentide esitlusjaama kokkupaneku kiht, vaata [site/](../../site/), säilitab ainult marsruudid, `/ls` ja `/doc` andmete hõivamise ning lehe raamu; üldised interaktsioonid ja olekud kõik korduskasutatud `ui/`-st

## Sisseehitatud komponendid

### Põhistiilid

- [Bg](../../ui/Bg/): nahtamatu siidi pehmevalgusega taustakäsitlus
- [Btn](../../ui/Btn/): vedeliku klaasi ühendatud nupu süsteem
- [Lg](../../ui/Lg/): vedeliku klaasi põhimaterjal ja disaini sildid

### Interaktsioonikomponendid

- [Back](../../ui/Back/): ümar mattklaasi tagasinupp
- [Box](../../ui/Box/): modaalne pop-up aken (toetab katet, sulgemisnuppu ja Esc-klahviga sulgemist)
- [Card](../../ui/Card/): nahtamatu mattklaasi kaardid ja loendid
- [Copy](../../ui/Copy/): ühe nupuga kopeerimise ikoonnupu komponent (mullivihjega ja automaatse taastamisega)
- [I18n](../../ui/I18n/): mitmekeelne lülitusnupp ja virtuaalse kerimise valimisdialoog
- [Nav](../../ui/Nav/): läbipaistev hõljuv kinnitatud navigeerimisriba
- [Pop](../../ui/Pop/): kerge klaasistatuse hõljuv mullivihje komponent
- [Scroll](../../ui/Scroll/): kerge kahe lõpu virtuaalse kattekihi kerimisriba konteiner
- [Search](../../ui/Search/): globaalne käsupaneeli otsimisemoodul (toetab keele vahetust ilma värskenduseta)
- [Select](../../ui/Select/): vedeliku klaasi ahkela valija (toetab dünaamiliste valikute värskendamist)
- [Tab](../../ui/Tab/): sildiliste vaadetega lülituskomponent (toetab nahtumatuid sisenenud nurgasid ja püsivat salvestust)
- [Toast](../../ui/Toast/): kihistatud kerge sõnumivihje (toetab tavastatust ja veastatust)

### Sisutüpoloogia

- [Code](../../ui/Code/): heleda koodi esitluskonteiner ja ühe nupuga kopeerimine
- [H1](../../ui/H1/): keskele võrdne metallist gradient pealkiri
- [Md](../../ui/Md/): kerge turvaline Markdowni renderdamiskomponent
- [O](../../ui/O/): sinine ringjoonega jaotuspealkiri

### Puhtad JS-i tööriistad

- [key](../../ui/key/): klaviatuuri sisendoleku määramine ja ligipääsivuse aktiveerimine
- [outTap](../../ui/outTap/): klõpsu elemendi väljaku kuulamine
- [route](../../ui/route/): kerge History API ühe lehe marsruudirahvus
- [rx](../../ui/rx/): minimaalne reageeriv väärtuskonteiner ja tuletatud tellimused
- [scrollHide](../../ui/scrollHide/): kerimisel alla liikudes peitmine, üles liikudes kuvamine
- [store](../../ui/store/): kohaliku püsiva võtmest-väärtuse lugemine ja kirjutamine

## Testimine ja valideerimine

Varude juurkataloogis `bun test` käivitamisel on võimalik töötada kogu testikomplekti, mis hõlmab:

- `$i18n` koostusaja ümberkirjutamine, sõltuvuste skannimine ja `.nt` valideerimine
- Webi ja Lynxi kahe lõpu pea komponentide ajajooks (kahe lõpu keele vahetus ja olekuklasside püsivus kaasas)
- Kõigi `ui/` komponentide Lynxi `main.lynx.bundle` null hoiatustega pakkimise värav
- Kahe sammu levituse ehitus (`dl` -> `pub` -> `add`), CLI protsess ja sõltumatu staatilise esitlusjaama ehitus

## Tõlkekonfiguratsioon

Kui käidate `webc tran` või edastate ehituskäsurealis `--tran`, tõlgitakse `.nt` sissed ja dokumentatsioon [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) kaudu.

Varude juurkataloogis [i18n.nt](../../i18n.nt) näidis:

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

Iga alampakendi liidese seletust ja käsurea täielikku parameetrite loetelu leiate [CLI dokumentatsioon](../../pkg/cli/i18n/zh/README.md).
