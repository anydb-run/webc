# webc

Minimalistinė, be pavidalų, funkcionali žiniatinklio komponentų sistema ir surinkimo įrankių grandinė.

Kiekvienas komponentas saugomas atskirame kataloge, kuriame yra šaltinio kodas, stiliai, daugiaikalbiai žodžiai ir peržiūros įėjimas; surinkimo etape galima generuoti natyvius ESM artefaktus be jokių npm priklausomybių, kuriuos galima tiesiogiai atsisiųsti ir pakeisti arba importuoti per internetinį URL `import`.

Remiantis [oxc-parser](https://www.npmjs.com/package/oxc-parser), `$i18n` kvietimai perrašomi kompiliavimo metu: kūrimo metu vertės gaunamos pagal rakto pavadinimą, o leidybos metu – pagal masyvo indeksą. Keičiant kalbą, sąsajos tekstas atnaujinamas vietoje, nereikia perkrauti puslapio.

Kurimo etape žodžiai įkeliami pagal poreikį kiekvienam komponentui, palaikant karštą atnaujinimą; nepriklausomi paskelbimo paketai ir komponentų demonstracijos atskirai lėtai įkelia atitinkamus kalbų paketus pagal komponentą; viso svetainės pagrindinis tekstas pagal kalbą sujungiamas į turinio hošo failus, galima įkelti į objektų sandėlį arba įrašyti į vietinį katalogą.

## Kūrimo gidas

- [Komponentų kūrimo procesas](./dev.md): keturių sluoksnių daugiakartojimo architektūra, skelmo sukūrimas, logikos rašymas ir priėmimo procesas
- [Stilių ir bešūvio dizaino specifikacija](./styl.md): `Lg`/`Bg`/`Btn` bazinė sistema, klasės pavadinimų konflikto prevencija ir skysto stiklo specifikacija
- [Demonstracijų rašymo ir derinimo gidas](./demo.md): be backend'o peržiūra, daugiaikalbystė pagal poreikį, karštas atnaujinimas ir naršyklės priėmimo sąrašas
- [Surinkimo metu daugiaikalbystės ir dokumentacijos specifikacija](./i18n.md): žodžių formatas, `$i18n` makro, dinamiškų duomenų šaltinių reaktyvus atnaujinimas ir vertimas

## Diegimas

Globaliai įdiegkite komandinės eilutės įrankį (reikia pirmiausia įdiegti [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Kūrant šio repositoriumaus šaltinį, įdiegus priklausomybes, galima greitai paleisti per skriptus:

```sh
bun i
bun dev
bun test
```

## Naudojimas

Sukurti komponentą, paleisti demonstracinės svetainės peržiūrą, dviejų etapų nepriklausomo komponento paketo surinkimas ir atsisiuntimas į vartotojo projektą:

```sh
# Naujo komponento skelmo sukūrimas
webc new Alert

# Visos komponentų demonstracinės svetainės peržiūros paleidimas (naršykloje lankytis http://127.0.0.1:3000)
webc dev

# Vieno komponento izoliuoto derinimo paleidimas (naršykloje lankytis http://127.0.0.1:3000)
webc dev Copy

# Nepriklausomos statinės demonstracinės svetainės surinkimas ir vietinė peržiūra (HTML + Islands + demonstracijos lėtai įkeliami kalbų paketai)
webc site --preview

# 1 žingsnis: skaitomų, be jokių npm priklausomybių, atsisiunčių komponentų surinkimas į dist/dl
webc dl

# 2 žingsnis: iš dist/dl dviejų sluoksnių paketo, skirta internetiniam URL atitikimui ir npm paskelbimui, surinkimas į dist/pub
webc pub

# Atsisiunčia komponentus ir jų priklausomybes iš CDN arba vietinio katalogo į ext/webc be npm (nepakeičiant package.json)
webc add Copy Toast
```

Taip pat galima tiesiogiai naršyklėje arba frontendo kode per internetinę URL adresą importuoti antrojo žingsnio sukurtą rezultatą (grynai stiliaus komponentai importuojami tik dėl šalutinio poveikio):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paketo struktūra

- [@webc.site/3d](../../pkg/3d/)：WGSL šekerio kompresorius, Rspack krautuvas ir WebGPU validavimo benchmarko įrankis, žr. [3D įrankių dokumentacija](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): komandinės eilutės įrankis, integruojantis skelmo kūrimą, derinimą, vertimą, dviejų etapų surinkimą, be npm atsisiuntimą ir statinės svetainės paketavimo procesą
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstraktinės sintaksės medžio kompiliatorius, importavimo priklausomybių skeneris ir `.nt` kalbos paketo kompiliavimo validatorius
- [@webc.site/pugc](../../pkg/pugc/): Pug šablonų kompiliatorius, generuojantis serverio pusės HTML atvaizdavimo funkcijas ir naršyklės pusės inkrementinio DOM modulius
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) papildinys, integruojantis „Stylus" validaciją, bendrą paleidimo generatorių ir `$i18n` kompiliavimo transformaciją
- [@webc.site/site](../../pkg/site/): statinių svetainių ir demonstracinių paketų variklis, paremtas Pug ir Markdown. Išsamiau žr. [svetainės kūrimo sąsają](../../pkg/site/i18n/zh/README.md)

## Komponentų katalogas

- `ui/<moduli_vardas>/`: visi nepriklausomai atliekami ir atsisiunčiami pirmojo lygio moduliai vienodai išdėstyti po [ui/](../../ui/):
  - Grynojo JS įrankiai (camelCase konvencija, pvz., [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) ir kt.): pagal numatytuosius nustatymus apima tik `_.js` ir `i18n/<kalba>/README.md` (interaktyviai išbandyti skirti moduliai, pavyzdžiui, `dom`, taip pat gali turėti `demo/` katalogą); `_.styl` nėra.
  - Baziniai stiliaus komponentai (`style` klasė, PascalCase pavadinimai): apima tik `_.styl` ir šalutinio poveikio įvesties tašką `_.js`, kuriame nėra jokių JS eksportų (importuojami jo paties stiliai bei priklausomų bazinių stilių), tiesiogiai pasiekiami per `import 'https://.../Load.js'`
  - Interaktyvumo ir maketo komponentai (`ui` klasė, PascalCase pavadinimai): apima `_.js`, `_.styl`, `i18n/<kalba>/README.md` ir `demo/`, eksportuoja grynosios funkcijos prijungimo sąsają
  - `i18n/<kalba>/_.nt`: vieno lygio plokštūs raktų ir reikšmių žodžiai, palaiko [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) šablono interpoliaciją
  - `demo/`: nepriklausomas peržiūros įėjimas ir demonstracijoms skirti `demo/i18n/<kalba>/_.nt` žodžiai, kuriant `dl`/`pub` komponentų paketus ir pagrindinės svetainės kalbos paketus automatiškai izoliuojami, nepaketojami į pagrindinį puslapį
- `site/`: komponentų demonstracinės svetainės surinkimo sluoksnis, žr. [site/](../../site/), pagal [site.nt](../../site/site.nt) ir „Pug" šablonus surinkia visos svetainės karkasą ir sąveikos saleles

## Įmontuoti komponentai

### Baziniai stiliai

- [Badge](../../ui/Badge/): skysto stiklo ženklo etiketė
- [Bg](../../ui/Bg/): bešūvio šilko švelnaus apšvietimo drobės fonas
- [Btn](../../ui/Btn/): skysto stiklo vieninga mygtukų sistema
- [DocGrid](../../ui/DocGrid/): dviejų ir trijų stulpelių dokumentų tinklelio išdėstymo stiliai
- [Hero](../../ui/Hero/)：adaptus pradinio puslapio pirmo ekrano išdėstymo stilius
- [Lg](../../ui/Lg/): skysto stiklo bazinis medžiagos ir dizaino žetonai
- [Load](../../ui/Load/): grynai CSS žiedinė apkrovos animacija ir užpildymo talpykla

### Sąveikos komponentai

- [Bar](../../ui/Bar/): viršutinė įkrovimo progreso juosta, rodoma atidėliojus.
- [Back](../../ui/Back/): apvalus matinio stiklo grįžimo mygtukas
- [Box](../../ui/Box/): modalinis iškeltas langas (palaiko uždangą, uždarymo mygtuką ir „Esc" uždarymą)
- [BoxMd](../../ui/BoxMd/): daugiakalbių Markdown dokumentų rodymas iššokančiajame lange.
- [Auth](../../ui/Auth/): kelių paskyrų sesijų valdymas; pagal poreikį integruojamas prisijungimas el. paštu, telefonu, trečiųjų šalių paslaugomis, registracija ir slaptažodžio atkūrimas.
- [Captcha](../../ui/Captcha/) „Xingyun Feixing" patvirtinimo kodas, integruojamas per grįžtamuosius skambučius; palaikomas įterpimas, iššokamasis langas ir demonstracija neprisijungus
- [Captcha3d](../../ui/Captcha3d/) Patvirtinimo kode piešiami kristalinis rutulys ir dalelių raštai
- [Card](../../ui/Card/): bešūvio matinio stiklo kortelės ir sąrašai
- [CmdTab](../../ui/CmdTab/): komandų eilutės ir įdiegimo šaltinio skirtukų perjungimo konteineris
- [Copy](../../ui/Copy/): vieno paspaudimo kopijavimo ikonėlės mygtuko komponentas (su balionėlio pranešimu ir automatišku atstatymu)
- [Http404](../../ui/Http404/): interaktyvus 404 puslapis ir grįžimo nuoroda.
- [I18n](../../ui/I18n/): daugiakalbystės perjungimo mygtukas ir virtualaus slinkimo pasirinkimo langas
- [Input](../../ui/Input/): bandomos etiketės skysto stiklo įvedimo laukas (palaiko RTL ir klaidos būseną)
- [InputCode](../../ui/InputCode/): CAPTCHA siuntimas ir pakartotinio siuntimo atgalinis skaičiavimas pagal paskyrą.
- [InputPassword](../../ui/InputPassword/): slaptažodžio laukas, kurio matomumą galima perjungti.
- [Menu](../../ui/Menu/): pavasaus stiklo šoninės juostos naršymo meniu
- [Nav](../../ui/Nav/): permatoma plaukiojanti viršuje prispausta naršymo juosta
- [NavMenu](../../ui/NavMenu/): responsyvi viršutinė naršymo juosta ir mobiliųjų įrenginių stalčiaus meniu
- [LinkMenu](../../ui/LinkMenu/) Viršutinės juostos išorinių nuorodų meniu, palaiko platformų piktogramas ir tiesioginį vienos nuorodos atidarymą
- [Pop](../../ui/Pop/): lengvas stiklo pavidalo plaukiojantis balionėlio pranešimo komponentas
- [Scroll](../../ui/Scroll/): lengvas virtualus persidengiantis slankies juostos konteineris
- [Search](../../ui/Search/): globalus komandų skydelio paieškos komponentas (palaiko kalbos perjungimą be perrašymo)
- [DropMenu](../../ui/DropMenu/): veiksmų men
- [DropChoice](../../ui/DropChoice/) vienkartinis išsklestinis meniu, kuriame kairė rodyklė nurodo pasirinktą variantą
- [DropGrid](../../ui/DropGrid/) trikampio mygtukas, išskleidžiantis automatiškai išdėstytą piktogramų meniu
- [DropBar](../../ui/DropBar/) pagal eilutės plotį perkelia ne tilpančius piktogramų mygtukus į meniu
- [Select](../../ui/Select/): skysto stiklo išsklandyto pasirinkimo komponentas (palaiko dinamišką opcionų atnaujinimą)
- [Side](../../ui/Side/): iš kairės ir dešinės išslinkiantis pavasaus stiklo stalčiaus panelė
- [Tab](../../ui/Tab/): skirtukų perjungimo komponentas (palaiko bešviūrės įdubas, skirtukų atnaujinimą ir išsaugojimą)
- [TagFilter](../../ui/TagFilter/) laiko juostos kortelių filtravimas pagal žymas
- [Timeline](../../ui/Timeline/): pagal metus gruizuota tinklaraščio laiko linijos šoninė juosta ir mobiliųjų įrenginių stalčius
- [Toast](../../ui/Toast/): supakuota lengva pranešimo juostelė (palaiko įprastą ir klaidos būseną)
- [Toc](../../ui/Toc/): plaukiojanti turinio lentelės panelė, sekanči teksto slinkimą su paryškimu

### Turinio maketas

- [Code](../../ui/Code/): šviesios spalvos kodų rodymo konteineris su vieno paspaudimo kopijavimu
- [H1](../../ui/H1/): centruota metalo gradientų antraščių galvutė
- [Md](../../ui/Md/): lengvas saugus „Markdown" renderio komponentas (su hidratuoto kodų bloko kopijavimo mygtuku)
- [O](../../ui/O/): mėlyna apskrita žiedinė sekcijos pavadinimo antraštė

### 3D turtai

- [Logo3d](../../ui/Logo3d/)：oficialios svetainės pradinio puslapio 3D logotipas, palaiko įėjimo pasvirimą, atšokimą užvedus ir peržiūrą iš naujo paspaudus
- [Stage3d](../../ui/Stage3d/)：3D drobės ir stataus atsarginio vaizdo perjungimo konteineris
- [Text3d](../../ui/Text3d/)：daugkaltis 3D teksto atvaizdavimas
- [TextReveal](../../ui/TextReveal/)：raidžių ir žodžių atskleidimo animacija
- [Word3d](../../ui/Word3d/)：su piktograma sinchronizuotas trimasis žodinis logotipas

### Grynasis JS įrankiai

- [$i18n](../../ui/$i18n/) įkrovžia kalbos paketus, perjungia kalbą ir prenumeruoja terminų pokyčius, žr. [daugkalečių kalbų vykdymo aplinka](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) pakartotinai naudoja mazgus, įvykius ir išjungimo funkcijas
- [ease](../../ui/ease/)：animacijos eiga, interpoliacija ir sklandymosi funkcijos
- [key](../../ui/key/): klaviatūros įvedimo būsenos nustatymas ir prieinamumo veiksmas
- [lazyMount](../../ui/lazyMount/): kryžminio regos lauko vėlavotas didelio išlaidų demonstracijų ar modulių montavimas
- [link](../../ui/link/): tos pačios kilmės nuorodų blokavimas ir išorės nuorodų `_blank` žymėjimas
- [markdown](../../ui/markdown/): nulinės reguliariosios išraiškos būsenų mašinos „Markdown" parseris ir saugus filtruoklis
- [math](../../ui/math/): pagal poreikį kraunamas nulinės reguliariosios išraiškos TeX į MathML kompiliatorius
- [net](../../ui/net/): konfigūruoja svetainės API prefiksą, perdavimo funkciją ir HTTP klaidos atgalinį kvietimą
- [outTap](../../ui/outTap/): elemento išorės paspaudimų stebėjimas
- [router](../../ui/router/) tvarko kliento maršrutus, puslapių įkėlimą ir vaizdų perjungimą
- [rx](../../ui/rx/): minimalus reaktyvus vertės konteineris ir išvestinis prenumata
- [scrollHide](../../ui/scrollHide/): slinkant žemyn paslėpti, slinkant aukštyn rodyti
- [scrollSpy](../../ui/scrollSpy/): dokumento antraščių pozicijos slinkimo stebėjimas
- [store](../../ui/store/): vietinio išsaugojimo rakto-reikšmės skaitymas ir rašymas
- [textFit](../../ui/textFit/)：neekraninės drobės matavimas ir dinaminio programavimo šrifto dydžio adaptavimas
- [textSegment](../../ui/textSegment/)：teksto segmentacija pagal žodžius ir grafeumus
- [wgpu](../../ui/wgpu/)：lengvos WebGPU vykdymo aplinkos pirminiai elementai ir bendri šekerio fragmentai

## Testavimas ir validavimas

repo šaknyje paleidus `bun test` vykdomas visas testų rinkinys, dengiantis:

- `$i18n` kompiliavimo laikotarpio perkūrimas, priklausomybių skenavimas, `demo/` įrašų ribų izoliavimas ir `.nt` validavimas
- begalvių komponentų vykdymo laikas, nulinės reguliariosios išraiškos „Markdown"/MathML parseris ir daugiakalbystės realiu laiku perjungimas
- dviejų žingsnių platinimo statymas (`dl` -> `pub` -> `add`), CLI srautas ir nepriklausoma statinio demonstracijos svetainės statymas

## Verčių konfigūracija

paleidus `webc tran` arba statymo komandoje nurodžius `--tran`, `.nt` įrašus ir dokumentus verčia per [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

repo šaknies [i18n.nt](../../i18n.nt) pavyzdys:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: skenuojamo vertimo katalogo šablonas
- `from`: šaltinio kalbos kodas
- `to`: tikslinių kalbų kodų sąrašas, praleidus – verčiama į įrankio įterptas visas tikslines kalbas

Visų pakelių sąsajų aprašymai ir pilnas komandų eilutės parametrai – [CLI dokumentacija](../../pkg/cli/i18n/zh/README.md).
