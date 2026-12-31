# WebC · Veebikomponentide raamistik

Minimaalne, raamistikuvaba funktsionaalne veebikomponentide süsteem ja mitmekeelne staatiliste veebisaitide tööriistakomplekt.

Iga moodul asub eraldi kataloogis koos lähtekoodi, stiilide, mitmekeelsete sõnastike ja eelvaate sisenemispunktidega. Moodulitest saab koostada null-npm-sõltuvusteta loomulikke ESM-tulemeid, mida saab otse alla laadida ja muuta või importida veebiaadressi kaudu.

Baasitud [oxc-parser](https://www.npmjs.com/package/oxc-parser) peal, muudab `$i18n`-kõned kompilatsiooni ajal: arendusrežiimis võtab sõna klahvinime järgi, avaldamisel indeksite järgi ning keele vahetamisel värskendab teksti kohapealselt.

## Kiire alustamine

Paigaldage globaalne käsureatööriist (eelnevalt tuleb paigaldada [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Alustage saiti, looge komponente, vaadake kohapealselt eelvaadet, importige vajaduse korral ühiskasutatavaid komponente ja koostage staatiline sait:

```sh
# Alustage uut saiti tööruumi kataloogis (kloneerib/uuendab paralleelselt webc ja skill ning loob automaatselt pehmed lingid)
webc init my-site

# Uue komponendi alusstruktuuri loomine
webc new Alert

# Käivitage esitlussait või üksiku komponendi eelvaade (avage http://127.0.0.1:3000)
webc dev
webc dev Copy

# Laadige ühiskasutatavad komponendid ja nende sõltuvused alla ext/webc kataloogi (muutmata package.json)
webc add Copy Toast

# Koostage kahes etapis iseseisev komponentide pakett (dist/dl sisaldab allalaaditava lähtekoodi, dist/pub võimaldab veebist importida ja npm-pakette)
webc dl
webc pub

# Koostage ja vaadake staatilist saiti eelvaates
webc site --preview
```

Teise etapi koostamistulemi saab importida ka otse brauserisse või esmklahvistikoodi (puhtalt stiiliga komponendid importitakse ainult kõrvalmõjude tõttu):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

WebC-i lähtekoodi hoidlas arendades:

```sh
bun i
bun dev
bun test
```

## Dokumendide navigeerimine

Kiire alustamine:

- [Saidi loomine ja arendamine](./start/init.md): tööriistade paigaldamine, saidi alustamine, kataloogide ülesanded ja kohapealsed arenduskäsklused
- [Saidi konfiguratsioon ja dokumendi korraldus](./start/site.md): `site.nt` marsruudid, `index.nt` ja `name.md` rühmitused ning mallide ümberkirjutamine
- [Komponentide taaskasutamine ja pehmete linkide haldamine](./start/add.md): ühiskasutatavate komponentide taaskasutamine pehmete linkide kaudu `webc add` abil ning sõltuvuste edastamine

Komponentide arendamine:

- [Komponentide arendusprotsess](./guide/dev.md): neljatasemeline taaskasutusarhitektuur, alusstruktuuri loomine, loogika kirjutamine ja vastuvõtmisprotsess
- [Stiilid ja sujuv disaininorm](./guide/styl.md): `Lg`/`Bg`/`Btn` põhisüsteem, klassinimede konfliktide vältimine ja vedelklaasi norm
- [Demo kirjutamise ja tõrkeotsingu juhend](./guide/demo.md): eelvaade ilma backendita, vajaduspõhine mitmekeelsus, kuumuuendused ja brauseri vastuvõtmise kontrollnimekiri
- [Kompilatsiooniaja mitmekeelsus ja dokumendi norm](./guide/i18n.md): sõnastiku vorming, `$i18n`-makro, dünaamiliste andmeallikate uuendamine ja `webc tran` automaatne tõlkimine
- [Komponentide leht](../../ui/): sirvige kõiki avaldatud mooduleid ja interaktiivseid demo-versioone reaalajas

Koostamine ja koostöö:

- [Komponentide kaheastmeline levitamine ja veebimport](./ship/pack.md): `webc dl`, `webc pub`, veebipõhine URL-import ja sõnastike iseseisev kompilatsioon
- [Staatilise saidi koostamine ja kasutuselevõtt](./ship/deploy.md): kolm režiimi – `page`, `s3` ja `app` –, indeksi genereerimine ning enne esitamist kontrollnimekiri
- [Tehisintellekti koostöö ja Skill-norm](./ship/skill.md): `webc.skill` automaatne ühendamine, normide nimekiri ja koostöö suletud tsükkel

## Paketi struktuur ja kataloogid

- [@webc.site/3d](../../pkg/3d/): WGSL-shaabrite kompressor, Rspack-laadija ja WebGPU kontrollitööriist; üksikasjad vt [kolmemõõtmeliste tööriistade dokumendist](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): alusstruktuur, tõrkeotsing, tõlkimine, kaheastmeline levitamine, komponentide allalaadimine ja veebisaidi loomise käsurea; üksikasjad vt [käsurea dokumendist](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n`-süntaksipuu kompilaator, sõltuvuste skanner ja `.nt`-keelepakettide kontrollija
- [@webc.site/pugc](../../pkg/pugc/): Pug-i isomorfne mallikompilaator, mis genereerib serveripoolse HTML-i ja brauseripoolse inkrementaalse DOM-i mooduli
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) pistikprogramm, mis integreerib Stylus-kontrolli, juhendi genereerija ja `$i18n`-kompilatsiooni teisenduse
- [@webc.site/site](../../pkg/site/): Pug-il ja Markdown-il põhinev staatiliste saitide ning mitmekeelsete alamprojektide mootor; üksikasjad vt [saidi koostamise liidese dokumendist](../../pkg/site/i18n/zh/README.md)

Kataloogide ülesanded:

- `ui/<moodulinimi>/`: kõik iseseisvalt kasutatavad ja allalaaditavad esimese järgu moodulid jagunevad puhtalt JS-tööriistadeks (väikestest tähtedest algav kamele-nimetus), põhistiilideks (suurtest tähtedest algav puhtalt stiilide kõrvalmõjude sisenemispunkt) ning interaktiivseteks, paigutuse- ja kolmemõõtmelisteks komponentideks (suurtest tähtedest algav, sisaldab `demo/` ja `i18n/<keel>/`). Täielik nimekiri vt [komponentide lehelt](../../ui/).
- `site/`: esitlussaidi kokkupanekukiht, mis koostab kogu saidi skeemi ja interaktiivsed saared [site.nt](../../site/site.nt) ning Pug-i mallide põhjal.

## Tehisintellektile mõeldud Skill-norm

Jagamise normide hoidla `webc.skill` sisaldab programmeerimisagentidele mõeldud täpsustatud reegleid. Nii `webc init my-site` käivitamine kui ka `bun i` alluvates saitides (mis käivitab `webc hook install`) kloonivad/uuendavad paralleelselt ülempiiri `../webc` ja `../skill` ning loovad automaatselt suhtelised pehmed lingid. Täielik normide nimekiri ja koostööprotsess vt [tehisintellekti koostöö ja Skill-normist](./ship/skill.md); enne arendamist võib otse vaadata [sisseehitatud komponentide kiirjuhendit](../../skill/ls.md).

## Testimine ja valideerimine

Hoidla juurkataloogis käivitage `bun test` ja `bun run check`, mis hõlmavad `$i18n`-kompilatsiooniaja ümbrikirjutamist, sõltuvuste piiride isoleerimist, peatutest komponentide käitusaega, Markdown/MathML-parsereid, kaheastmelist levitamist ja staatiliste saitide koostamist. Tõlkimise ja kasutuselevõtu kasutusviisid vt üksikasjalikumalt [kompilatsiooniaja mitmekeelsuse ja dokumendi normist](./guide/i18n.md), [staatiliste saitide koostamisest ja kasutuselevõtust](./ship/deploy.md) ning [käsurea dokumendist](../../pkg/cli/i18n/zh/README.md).
