# webc

Minimalistinė, be pavidalų, funkcionali žiniatinklio komponentų sistema ir surinkimo įrankių grandinė.

Kiekvienas komponentas saugomas atskirame kataloge, kuriame yra šaltinio kodas, stiliai, daugiaikalbiai žodžiai ir peržiūros įėjimas; surinkimo etape galima generuoti natyvius ESM artefaktus be jokių npm priklausomybių, kuriuos galima tiesiogiai atsisiųsti ir pakeisti arba importuoti per internetinį URL `import`.

Remiantis [oxc-parser](https://www.npmjs.com/package/oxc-parser), surinkimo metu `$i18n` kvietimai perrašomi kalbų paketo prieigomis pagal pozicinį indeksą; keičiant kalbą, sąsajos tekstas atnaujinamas vietoje, nereikiant perkrauti puslapio.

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

# Komponentų ir jų priklausomybių atsisiuntimas iš CDN ar vietinio katalogo be jokių npm priklausomybių į src/ui (nekaitant package.json)
webc add Copy Toast -o src/ui
```

Taip pat galima tiesiogiai naršyklėje arba frontendo kode per internetinę URL adresą importuoti antrojo žingsnio sukurtą rezultatą (grynai stiliaus komponentai importuojami tik dėl šalutinio poveikio):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paketo struktūra

- [@webc.site/cli](../../pkg/cli/): komandinės eilutės įrankis, integruojantis skelmo kūrimą, derinimą, vertimą, dviejų etapų surinkimą, be npm atsisiuntimą ir statinės svetainės paketavimo procesą
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstraktinės sintaksės medžio kompiliatorius, importavimo priklausomybių skeneris ir `.nt` kalbos paketo kompiliavimo validatorius
- [@webc.site/i18n](../../pkg/i18n/): daugiaikalbės būsenos valdymas, globalus tarpinstancinis magistralinis kelias, tarp skirtukų platinimas ir veikimo metu pagal poreikį įkeliamas modulis
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) papildinys, integruojantis „Stylus" validaciją, bendrą paleidimo generatorių ir `$i18n` kompiliavimo transformaciją
- [@webc.site/site](../../pkg/site/): statinės svetainės ir demonstracijų poapaketo kūrimo variklis, pagrįstas „Pug" ir be reguliariųjų reiškinių „Markdown" (su svetainės žemėlapiu, „RSS", „RealFavicon" ir istorijos laiko skale)

## Komponentų katalogas

- `ui/<moduli_vardas>/`: visi nepriklausomai atliekami ir atsisiunčiami pirmojo lygio moduliai vienodai išdėstyti po [ui/](../../ui/):
  - Grynai JS įrankiai (camelCase pavadinimai, pvz., [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) ir kt.): numatyta apima tik `_.js` ir `i18n/<kalba>/README.md` (interaktyviam bandymui skirti moduliai, pvz., `dom`, gali būti ir su `demo/`), `_.styl` nėra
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
- [Lg](../../ui/Lg/): skysto stiklo bazinis medžiagos ir dizaino žetonai
- [Load](../../ui/Load/): grynai CSS žiedinė apkrovos animacija ir užpildymo talpykla

### Sąveikos komponentai

- [Back](../../ui/Back/): apvalus matinio stiklo grįžimo mygtukas
- [Box](../../ui/Box/): modalinis iškeltas langas (palaiko uždangą, uždarymo mygtuką ir „Esc" uždarymą)
- [Captcha](../../ui/Captcha/): be priklausomybių dvinaris vizualus sąveikavimo patikrinimas ir iškeltaus langelio procesas
- [Card](../../ui/Card/): bešūvio matinio stiklo kortelės ir sąrašai
- [CmdTab](../../ui/CmdTab/): komandų eilutės ir įdiegimo šaltinio skirtukų perjungimo konteineris
- [Copy](../../ui/Copy/): vieno paspaudimo kopijavimo ikonėlės mygtuko komponentas (su balionėlio pranešimu ir automatišku atstatymu)
- [I18n](../../ui/I18n/): daugiakalbystės perjungimo mygtukas ir virtualaus slinkimo pasirinkimo langas
- [Input](../../ui/Input/): bandomos etiketės skysto stiklo įvedimo laukas (palaiko RTL ir klaidos būseną)
- [Menu](../../ui/Menu/): pavasaus stiklo šoninės juostos naršymo meniu
- [Nav](../../ui/Nav/): permatoma plaukiojanti viršuje prispausta naršymo juosta
- [NavMenu](../../ui/NavMenu/): responsyvi viršutinė naršymo juosta ir mobiliųjų įrenginių stalčiaus meniu
- [Pop](../../ui/Pop/): lengvas stiklo pavidalo plaukiojantis balionėlio pranešimo komponentas
- [Scroll](../../ui/Scroll/): lengvas virtualus persidengiantis slankies juostos konteineris
- [Search](../../ui/Search/): globalus komandų skydelio paieškos komponentas (palaiko kalbos perjungimą be perrašymo)
- [Select](../../ui/Select/): skysto stiklo išsklandyto pasirinkimo komponentas (palaiko dinamišką opcionų atnaujinimą)
- [Side](../../ui/Side/): iš kairės ir dešinės išslinkiantis pavasaus stiklo stalčiaus panelė
- [Tab](../../ui/Tab/): skirtukų perjungimo komponentas (palaiko bešviūrės įdubas, skirtukų atnaujinimą ir išsaugojimą)
- [Timeline](../../ui/Timeline/): pagal metus gruizuota tinklaraščio laiko linijos šoninė juosta ir mobiliųjų įrenginių stalčius
- [Toast](../../ui/Toast/): supakuota lengva pranešimo juostelė (palaiko įprastą ir klaidos būseną)
- [Toc](../../ui/Toc/): plaukiojanti turinio lentelės panelė, sekanči teksto slinkimą su paryškimu

### Turinio maketas

- [Code](../../ui/Code/): šviesios spalvos kodų rodymo konteineris su vieno paspaudimo kopijavimu
- [H1](../../ui/H1/): centruota metalo gradientų antraščių galvutė
- [Md](../../ui/Md/): lengvas saugus „Markdown" renderio komponentas (su hidratuoto kodų bloko kopijavimo mygtuku)
- [O](../../ui/O/): mėlyna apskrita žiedinė sekcijos pavadinimo antraštė

### Grynasis JS įrankiai

- [key](../../ui/key/): klaviatūros įvedimo būsenos nustatymas ir prieinamumo veiksmas
- [lazyMount](../../ui/lazyMount/): kryžminio regos lauko vėlavotas didelio išlaidų demonstracijų ar modulių montavimas
- [link](../../ui/link/): tos pačios kilmės nuorodų blokavimas ir išorės nuorodų `_blank` žymėjimas
- [markdown](../../ui/markdown/): nulinės reguliariosios išraiškos būsenų mašinos „Markdown" parseris ir saugus filtruoklis
- [math](../../ui/math/): pagal poreikį kraunamas nulinės reguliariosios išraiškos TeX į MathML kompiliatorius
- [outTap](../../ui/outTap/): elemento išorės paspaudimų stebėjimas
- [pjax](../../ui/pjax/): be pilno puslapio perrašymo pagrindinės puslapio dalies sklandus perjungimas
- [rx](../../ui/rx/): minimalus reaktyvus vertės konteineris ir išvestinis prenumata
- [scrollHide](../../ui/scrollHide/): slinkant žemyn paslėpti, slinkant aukštyn rodyti
- [scrollSpy](../../ui/scrollSpy/): dokumento antraščių pozicijos slinkimo stebėjimas
- [store](../../ui/store/): vietinio išsaugojimo rakto-reikšmės skaitymas ir rašymas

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
