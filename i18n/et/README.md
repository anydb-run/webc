# webc

Minimalistlik raamistikuvaba funktsionaalne veebikomponentide süsteem ja ehitustööriistade ahel.

Iga komponent hoiab eraldi kataloogis oma lähtekoodi, stiile, mitmekeelseid sõnaüksusi ja eelvaate sisenemispunkti; ehitusfaasis toetab see null npm-sõltuvustega loomuliku ESM-i toodete väljundit, mida saab otse alla laadida ja muuta või veebis URL-i kaudu `import`ida.

Põhineb [oxc-parser](https://www.npmjs.com/package/oxc-parser)-il ning kirjutab kompilatsiooniajal `$i18n`-kutsed ümber positsioonilise indeksi järgi keelepakettidele juurdepääsuks; keele vahetamisel värskendatakse kasutajaliidese teksti kohapealselt, ilma lehte uuesti laadimata.

Arendusfaasis laaditakse sõnaüksused komponentide kaupa vajaduse järgi ja toetatakse kuumuuendusi; iseseisvad avaldatud pakid ja komponentide demod laadivad vastavad keelepaketid komponentide kaupa vajaduse järgi hiljem; kogu saidi põhitekst ühendatakse keele järgi sisuhashifailideks, mis saab valikuliselt üles laadida objekti salvestusse või kirjutada kohalikku kataloogi.

## Arendusjuhend

- [Komponentide arendamise protsess](./dev.md): neljakihiline taaskasutusarhitektuur, alusstruktuuri loomine, loogika kirjutamine ja vastuvõtmise protsess
- [Stiilide ja sujuva disaini standardid](./styl.md): `Lg`/`Bg`/`Btn` põhisüsteem, klassinimede konfliktide vältimine ja vedelklaasi standard
- [Demo kirjutamise ja tõrkeotsingu juhend](./demo.md): backendivaba eelvaade, vajaduse järgi mitmekeelsus, kuumuuendused ja brauseri vastuvõtmise kontrollnimekiri
- [Kompilatsiooniaja mitmekeelsuse ja dokumentatsiooni standardid](./i18n.md): sõnaüksuste vorming, `$i18n`-makro, dünaamiliste andmeallikate reaktiivne värskendamine ja tõlkimine

## Paigaldamine

Globaalne käsureatööriista paigaldamine (eespool tuleb paigaldada [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Käesoleva hoidla lähtekoodi arendamisel saab sõltuvuste paigaldamise järel skriptide abil kiiresti käivitada:

```sh
bun i
bun dev
bun test
```

## Kasutamine

Komponentide loomine, demosaidi eelvaate käivitamine, iseseisva komponentpaketi kahesammuline ehitamine ja selle allalaadimine tarbimisprojektile:

```sh
# Uue komponendi alusstruktuuri loomine
webc new Alert

# Kõigi komponentide demosaidi eelvaate käivitamine (brauseris aadressil http://127.0.0.1:3000)
webc dev

# Üksiku komponendi isoleeritud tõrkeotsingu käivitamine (brauseris aadressil http://127.0.0.1:3000)
webc dev Copy

# Iseseisva staatilise demosaidi ehitamine ja kohalik eelvaade (HTML + Islands + demode hiljem laaditavad keelepaketid)
webc site --preview

# Esimene samm: lugemisvalmis, null npm-sõltuvustega allalaaditavate komponentide ehitamine kataloogi dist/dl
webc dl

# Teine samm: dist/dl-ist veebis URL-i kaudu viidatava ja npm-ile avaldatava kahekihilise paketi ehitamine kataloogi dist/pub
webc pub

# Komponentide ja nende sõltuvuste allalaadimine CDN-ist või kohalikust kataloogist kataloogi src/ui ilma npm-sõltuvusteta (package.json-i muutmata)
webc add Copy Toast -o src/ui
```

Samuti saab teise sammu koostamistulemusi otse brauseris või esmajoone koodis veebi-URL-i kaudu importida (puhtad stiilikomponendid importitakse ainult kõrvalmõjude tõttu):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paketi struktuur

- [@webc.site/cli](../../pkg/cli/): käsureatööriist, mis integreerib alusstruktuuri loomise, tõrkeotsingu, tõlkimise, kahesammulise ehitamise, allalaadimise ilma npm-sõltuvusteta ja staatilise saidi pakkimise protsessid
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstraktse süntaksipuu kompilaator, import-sõltuvuste skanner ja `.nt` keelepakettide kompilatsiooni valideerija
- [@webc.site/i18n](../../pkg/i18n/): mitmekeelse oleku haldus, globaalne instantsidevaheline bus, vahelehtedevaheline levitamine ja käitusaja vajaduslaadur
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) pistikprogramm, mis integreerib Stylus'i valideerimise, ühise alustuskoodi generaatori ja `$i18n` kompilatsiooni teisenduse
- [@webc.site/site](../../pkg/site/): Pug'i ja ilma regulaaravaldusteta Markdown'i põhine staatilise saidi ja demode alampakettide mootor (sisaldab saidikaarti, RSS-i, RealFavicon'i ja ajaloo ajajoont)

## Komponentide kataloog

- `ui/<mooduli nimi>/`: kõik iseseisvalt viidatavad ja allalaaditavad esimese järgu moodulid on ühiselt tasapinnaliselt paigutatud [ui/](../../ui/) alla:
  - Puhtad JS-tööriistad (väikese algustähega nimetused, näiteks [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) jne): vaikimisi sisaldavad ainult faili `_.js` ja `i18n/<keel>/README.md` (interaktiivseks proovimiseks mõeldud moodulid, näiteks `dom`, võivad sisaldada ka kausta `demo/`), kuid neis puudub `_.styl`
  - Põhistiilide komponendid (`style` klass, suure algustähega nimetused): sisaldavad ainult faili `_.styl` ja kõrvalmõjudega sisendfaili `_.js`, mis ei eksportida mingit JS-i (see impordib oma stiilid ning nende sõltuvustest tulenevad põhistiilid) ning mida viidatakse otse koodiga `import 'https://.../Load.js'`
  - Interaktiivsed ja paigutuse komponendid (`ui` klass, suure algustähega nimetused): sisaldavad faile `_.js`, `_.styl`, `i18n/<keel>/README.md` ning kausta `demo/` ja eksportivad puhtate funktsioonide kinnitamise liidese
  - `i18n/<keel>/_.nt`: ühekihiline tasapinnaline võtme-väärtuse sõnaüksuste fail, mis toetab [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) malliinterpolatsiooni
  - `demo/`: iseseisev eelvaate sisenemispunkt ja demodele spetsiifilised `demo/i18n/<keel>/_.nt` sõnaüksused; `dl`/`pub` komponentpakettide ja põhiseda keelepakettide ehitamisel isoleeritakse need automaatselt, ilma et need kaasataks avalehe paketti
- `site/`: komponentide demosaidi kokkupanekukiht, vt [site/](../../site/); koostab [site.nt](../../site/site.nt) ja Pug'i mallide põhjal kogu saidi raamistiku ja interaktiivsed saared

## Sisseehitatud komponendid

### Põhistiilid

- [Badge](../../ui/Badge/): vedelklaasi kinnimärgis
- [Bg](../../ui/Bg/): sujuv siidine pehme valgusega lõuenditaust
- [Btn](../../ui/Btn/): vedelklaasi ühtne nupusüsteem
- Kahe- ja kolmeveergse dokumendivõrgu paigutuse stiilid
- [Lg](../../ui/Lg/): vedelklaasi põhimaterjalid ja disainitokenid
- [Load](../../ui/Load/): puhtalt CSS-il põhinev ringikujuline laadimisanimatsioon ja hoidlakonteiner

### Interaktiivsed komponendid

- [Back](../../ui/Back/): ümmargune hägusklaasist tagasinupp
- [Box](../../ui/Box/): modaalne hüpikaken (toetab kaane, sulgemisnuppu ja Esc-võtmega sulgemist)
- [Captcha](../../ui/Captcha/): ilma sõltuvusteta binaarne visuaalne interaktiivne kontrollkood ja hüpikakna protsess
- [Card](../../ui/Card/): sujuv hägusklaasi kaart ja loend
- Käsurea ja paigaldusallikate vahekaartide lülituskonteiner
- Üheklahviline kopeerimise ikoonnupp komponent (mullivihjega ja automaatse taastumisega)
- Mitmekeelse lülitusnupp ja virtuaalse kerimisega valikudialoog
- Ujuva sildiga vedelklaasi sisseandeväli (toetab RTL-i ja veaolekut)
- Pritsiklaasi külje navigatsioonimenüü
- Läbipaistev hõljuv ülaosas kinnipigistuv navigatsiooniriba
- Ressitiivne ülaosas navigatsiooniriba ja mobiilne kahtmenüü
- Kerge klaasist olekuga hõljuva mullivihje komponent
- Kerge virtuaalse ülekatva kerimisriba konteiner
- Globaalse käsklemenüü otsimiskomponent (toetab keele vahetust lehekülje taasteta uuendamisega)
- Vedelklaasi rulliva nimekirja valikuväli (toetab dünaamiliste valikute uuendamist)
- Vasakult ja paremalt silduv pritsiklaasi kahtpaneel
- Vahekaarte lülituskomponent (toetab sujuvaid süvisnurki, siltide uuendamist ja püsimääramist)
- Aastate kaupa grupeeritud blogi ajajooni küljepaneel ja mobiilne kahtmenüü
- Kumulatiivne kerge sõnumiriba (toetab tavapärast ja veaolekut)
- Keha kerimisega järgneva esiletootmisega hõljuv sisupaneel

### Sisuvormindus

- Heleda koodi kuvamise konteiner ja üheklahviline kopeerimine
- Keskele joondatud metallilise gradientiga pealkirje
- Kerge turvaline Markdowni renderdamise komponent (koos hüdrateeritud koodiblokki kopeerimise nupuga)
- Sinine ringikujuline jaotuse alapealkirje

### Puhtad JSi tööriistad

- Klahvistu siseseisundi määramine ja kättesaadetuse käivitamine
- Ristkülgse vaatevälja ilmumisel aeglane kinnitamine ressurssimahukate demode või moodulide jaoks
- Sama päritoluga lingi blokeerimine ja väliste lingide `_blank` märkimine
- Null-regulariteeridega olekumasin Markdowni parser ja turvafilter
- Vajadusel laaditav null-regulariteeridega TeXist MathML-iks kompideerija
- Klõpsu kuulamine elemendi väljaspool
- Null kogu lehe uuendamisega lehe peapala sujuv vahetaja
- Mínimaalne reageeriv väärtuse konteiner ja tüütud tellimused
- Kerimisel alla liikudes peitmine ja üles liikudes näitamine
- Dokumendi pealkirjade asukohta kerimisel jälgimine
- Kohaliku püsiva võtme-väärtuse lugemine ja kirjutamine

## Testimine ja valideerimine

Koozi juurkatalast `bun test` käivitab täiskatetestisüsteemi, mis hõlmab:

- `$i18n` kompileerimisperioodi ümberkirjutamine, sõltuvuste skaneerimine, `demo/` sisetuste piiride eraldamine ja `.nt` valideerimine
- Headless komponentide ajam, null-regulariteeridega Markdowni/MathMLi parserid ja mitmekeelse realiajaga vahetamine
- Kahe astme jaotuspaigutus (`dl` -> `pub` -> `add`), CLI töövoog ja sõltumatu staatilise esitlemispaigutuse koostamine

## Tõlkekonfiguratsioon

Kui käitada `webc tran` või edastada kompileerimiskäsu `--tran` lipp, tõlgitakse `.nt` sisetused ja dokumendid läbi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Koozi juurkatala näidis [i18n.nt](../../i18n.nt):

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: skaneerimist ootavate tõlgekaustade lõuend
- `from`: lähtekee kood
- `to`: sihtkeelte koodide loetelu; vahele jätmisel tõlgitakse tööriista sisseehitatud kõigile sihtkeeledele

Iga alamkomplekti liidesekirjeldused ja käsurea täielik parameetrite loetelu vt [CLI dokumentatsiooni](../../pkg/cli/i18n/zh/README.md).
