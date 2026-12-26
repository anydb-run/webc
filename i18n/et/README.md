# webc

Minimalistlik raamistikuvaba funktsionaalne veebikomponentide süsteem ja ehitustööriistade ahel.

Iga komponent hoiab eraldi kataloogis oma lähtekoodi, stiile, mitmekeelseid sõnaüksusi ja eelvaate sisenemispunkti; ehitusfaasis toetab see null npm-sõltuvustega loomuliku ESM-i toodete väljundit, mida saab otse alla laadida ja muuta või veebis URL-i kaudu `import`ida.

Põhineb [oxc-parser](https://www.npmjs.com/package/oxc-parser) – kirjaebamisel muudab `$i18n` kutsed, arendamisel kasutab võtme nimetust, avaldamisel kasutab massiivi indeksi, keele vahetamisel värskendab liidese teksti paigal, ilma lehte uuesti laadimata.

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

# Laadib komponendid ja nende sõltuvused CDN-ist või kohalikust kaustast ext/webc-sse ilma npm-i kasutamata (package.json ei muudeta)
webc add Copy Toast
```

Samuti saab teise sammu koostamistulemusi otse brauseris või esmajoone koodis veebi-URL-i kaudu importida (puhtad stiilikomponendid importitakse ainult kõrvalmõjude tõttu):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paketi struktuur

- [@webc.site/3d](../../pkg/3d/): WGSL-varjutajate tihendaja, Rspacki laadija ja WebGPU valideerimise võrdlustööriistad, vt lähemalt [3D-tööriistade dokumentatsioon](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): käsureatööriist, mis integreerib alusstruktuuri loomise, tõrkeotsingu, tõlkimise, kahesammulise ehitamise, allalaadimise ilma npm-sõltuvusteta ja staatilise saidi pakkimise protsessid
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstraktse süntaksipuu kompilaator, import-sõltuvuste skanner ja `.nt` keelepakettide kompilatsiooni valideerija
- [@webc.site/pugc](../../pkg/pugc/)：Pugi mallikompilaator, mis genereerib serveripoolse HTML-i renderdusfunktsiooni ja brauseripoolse inkrementaalse DOM-i mooduli
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) pistikprogramm, mis integreerib Stylus'i valideerimise, ühise alustuskoodi generaatori ja `$i18n` kompilatsiooni teisenduse
- [@webc.site/site](../../pkg/site/): Pugu ja Markdowni põhine statiilse lehe ja esitlusallpaketi mootor, vt [sitaadi ehitusliides](../../pkg/site/i18n/zh/README.md)

## Komponentide kataloog

- `ui/<mooduli nimi>/`: kõik iseseisvalt viidatavad ja allalaaditavad esimese järgu moodulid on ühiselt tasapinnaliselt paigutatud [ui/](../../ui/) alla:
  - Puhtad JS-riistad (kameeli nimeandmine, nt [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) jms): vaikimisi ainult `_.js` ja `i18n/<keel>/README.md` (moodulid, mis vajavad interaktiivset proovimist, nt `dom`, võivad sisaldada ka `demo/`), ilma `_.styl`-ita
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
- [Hero](../../ui/Hero/): adaptiivne avalehe esimese ekraani paigutusstiil
- [Lg](../../ui/Lg/): vedelklaasi põhimaterjalid ja disainitokenid
- [Load](../../ui/Load/): puhtalt CSS-il põhinev ringikujuline laadimisanimatsioon ja hoidlakonteiner

### Interaktiivsed komponendid

- [Bar](../../ui/Bar/) – hilinenud kuvamisega ülemine laadimisprogressriba
- [Back](../../ui/Back/): ümmargune hägusklaasist tagasinupp
- [Box](../../ui/Box/): modaalne hüpikaken (toetab kaane, sulgemisnuppu ja Esc-võtmega sulgemist)
- [BoxMd](../../ui/BoxMd/) – mitmekeelse Markdowni dokumendi kuvamine popupis
- [Auth](../../ui/Auth/) – mitme kontoga sessioonide haldamine, vajadusel e-posti, mobiili, kolmanda osapoole sisselogimise, registreerimise ja parooli lähtestamise integreerimine
- [Captcha](../../ui/Captcha/) Klikkvaliku kaptcha ühendamine tagasilüütuse kaudu, toetades sisseehitatud, hüpikakna ja veebist eraldatud demot
- [Captcha.api](../../ui/Captcha.api/) Kaptcha ühendamine binaarse HTTP kaudu, koos Bun serveri näitega
- [Card](../../ui/Card/): sujuv hägusklaasi kaart ja loend
- Käsurea ja paigaldusallikate vahekaartide lülituskonteiner
- Üheklahviline kopeerimise ikoonnupp komponent (mullivihjega ja automaatse taastumisega)
- [Http404](../../ui/Http404/) – pakub interaktiivset 404 lehte ja tagasiside lingi
- Mitmekeelse lülitusnupp ja virtuaalse kerimisega valikudialoog
- Ujuva sildiga vedelklaasi sisseandeväli (toetab RTL-i ja veaolekut)
- [InputCode](../../ui/InputCode/) – kinnituskoode saatmine ja konto kaupa uuesti saamise tagasiloenduri haldamine
- [InputPassword](../../ui/InputPassword/) – parooli sisestusväli nähtavuse ja peidetuse vahel lülitamisega
- Pritsiklaasi külje navigatsioonimenüü
- Läbipaistev hõljuv ülaosas kinnipigistuv navigatsiooniriba
- Ressitiivne ülaosas navigatsiooniriba ja mobiilne kahtmenüü
- Kübaramenüü välislingide menüü, toetab platvormiikooni ja ühe lingi otseavamist
- Kerge klaasist olekuga hõljuva mullivihje komponent
- Kerge virtuaalse ülekatva kerimisriba konteiner
- Globaalse käsklemenüü otsimiskomponent (toetab keele vahetust lehekülje taasteta uuendamisega)
- [DropMenu](../../ui/DropMenu/) – kolmnurga nupuga avatavad toimingud, toetab klaviatuuri navigatsiooni ja kerimiskonteinerit
- [DropChoice](../../ui/DropChoice/) – vasakpoolse noolega märgitud aktiivse valiku ühevaliku avamine menüü
- [DropGrid](../../ui/DropGrid/) – kolmnurga nupuga avatav automaatselt paigutatud ikoonide menüü
- [DropBar](../../ui/DropBar/) – rea laiuse alusel mahamajadamata ikooninupud menüüsse panek
- Vedelklaasi rulliva nimekirja valikuväli (toetab dünaamiliste valikute uuendamist)
- Vasakult ja paremalt silduv pritsiklaasi kahtpaneel
- Vahekaarte lülituskomponent (toetab sujuvaid süvisnurki, siltide uuendamist ja püsimääramist)
- [TagFilter](../../ui/TagFilter/) – siltidega ajajoone kaartide filtreerimine
- Aastate kaupa grupeeritud blogi ajajooni küljepaneel ja mobiilne kahtmenüü
- Kumulatiivne kerge sõnumiriba (toetab tavapärast ja veaolekut)
- Keha kerimisega järgneva esiletootmisega hõljuv sisupaneel

### Sisuvormindus

- Heleda koodi kuvamise konteiner ja üheklahviline kopeerimine
- Keskele joondatud metallilise gradientiga pealkirje
- Kerge turvaline Markdowni renderdamise komponent (koos hüdrateeritud koodiblokki kopeerimise nupuga)
- Sinine ringikujuline jaotuse alapealkirje

### 3D-varad

- [Logo3d](../../ui/Logo3d/): ametliku veebisaidi avalehe 3D-logo, toetab sisenemisel kaldkallet, hõljumisel tagasipõrget ja klõpsuga kordust
- [Stage3d](../../ui/Stage3d/): 3D-lõuendi ja staatilise varupildi vahetuskonteiner
- [Text3d](../../ui/Text3d/): mitmekeelne 3D-teksti renderdamine
- [TextReveal](../../ui/TextReveal/)：täht-tähelt ja sõna-sõnalt ilmumisanimatsioon
- [Word3d](../../ui/Word3d/)：ikooniga sünkroonitud kolmemõõtmeline sõnamärk

### Puhtad JSi tööriistad

- [$i18n](../../ui/$i18n/) – keelepakete laadimine, keele vahetamine ja sõnastiku muutuste tellimine, vt [mitmekeelne tegemiskaaslane](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) – sõlmede, sündmuste ja eemaldusfunktsioonide taaskasutamine
- [ease](../../ui/ease/)：animatsiooni edenemine, interpoleerimine ja hõlbustusfunktsioonid
- Klahvistu siseseisundi määramine ja kättesaadetuse käivitamine
- Ristkülgse vaatevälja ilmumisel aeglane kinnitamine ressurssimahukate demode või moodulide jaoks
- Sama päritoluga lingi blokeerimine ja väliste lingide `_blank` märkimine
- Null-regulariteeridega olekumasin Markdowni parser ja turvafilter
- Vajadusel laaditav null-regulariteeridega TeXist MathML-iks kompideerija
- [net](../../ui/net/): sideme API eelliite, ülekandefunktsiooni ja HTTP vea tagasiside funktsiooni seadistamine
- Klõpsu kuulamine elemendi väljaspool
- [router](../../ui/router/) – kliendi routingu, lehe laadimise ja vaate vahetuse töötlemine
- Mínimaalne reageeriv väärtuse konteiner ja tüütud tellimused
- Kerimisel alla liikudes peitmine ja üles liikudes näitamine
- Dokumendi pealkirjade asukohta kerimisel jälgimine
- Kohaliku püsiva võtme-väärtuse lugemine ja kirjutamine
- [textFit](../../ui/textFit/)：ekraanivälise lõuendi mõõtmine ja dünaamilise programmeerimisega fondisuuruse kohandamine
- [textSegment](../../ui/textSegment/)：teksti sõnadeks ja grafemideks tükeldamine
- [wgpu](../../ui/wgpu/)：kerged WebGPU jooksutuumiku primitiivid ja ühised šedderifragmendid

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
