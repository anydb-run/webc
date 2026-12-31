# Stilių ir vientiso dizaino taisyklės

Remiantis [Lg](../../../ui/Lg/) dizaino žetonais, [Bg](../../../ui/Bg/) vientisa drobė ir [Btn](../../../ui/Btn/) mygtukų sistema – išlaikykite paprastus, pakartotinai naudojamus stilius, nekartodami rankiniu būdu kurti gradientų ir matmenų.

## 1. Pagrindinių stilių komponentų ir kintamųjų žetonų pakartotinis naudojimas

- Daugelyje vietų perkeliami spalvų, gradientų ir išdėstymo parametrai pirmiausia naudoja `Lg` `:root` kontekste supaprastintus pagrindinius kintamuosius (su atsarginėmis numatytosiomis reikšmėmis, kad atskiros komponentos galėtų būti peržiūrimos savarankiškai); tik vienoje komponentoje naudojami vietiniai vizualiniai vertimai tiesiogiai rašomi komponentos `_.styl` faile:
  - Spalvų lygmenys: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Pabrėžimai ir atsiliepimai: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Paviršiai ir antraštės: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Išdėstymo ritmas: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Mygtukų stilius vienodai importuokite JS per `import '../Btn/_.js'` ir naudokite bendrus klasių pavadinimus; draudžiama verslo komponentuose ar `demo/_.styl` perrašyti mygtukų matmenis ir foną:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: įprasti, pagrindinės spalvos ir įspėjamieji mygtukai
  - `.BtnC`: `44x44px` apvalūs kilnojamosios juostos įrankių mygtukai (juos bendrai naudoja `Back`, `I18nBtn` ir `SearchBtn`)
  - `.BtnIco`: `32x32px` eilutės piktogramos mygtukai (automatiškai pritaikomas `flex-shrink: 0`, kad nebūtų suglaudžiami ir nesikeistų eilutės)
- Puslapio ar atskiro komponento klaidų tikrinimo fonui vienodai naudokite JS importuotą vientisą šilko šviesos drobę per `import '../Bg/_.js'`; nenaudokite nukopijuotų gradientinių fonų.

## 2. Veikimo sritis ir klasių konfliktų išvengimas

- Visus stilius rašykite po atitinkamo komponento šakninio klasių pavadinimo (pvz., `.Card`, `.Tab`, `.Box`).
- Komponento vidinių elementų klasių pavadinimai negali sutapti su kitų komponentų šakniniais klasių pavadinimais, kad derinant ir montuojant komponentus nesikreiptų stiliai:
  - `Box` iššokančio dialogo turinio dėžutė naudoja `.BoxCard`, kad nesutaptų su `Card` komponento `.Card`
  - `Tab` skirtukų juostoje naudojamas `.TabNav`, kad nesutaptų su `Nav` komponento `.Nav` (kad neperpintų paveldimo `pointer-events: none`)
  - `Scroll` demonstraciniame sąraše naudojamas `.Item`, kad nesutaptų su `.Card`
- Draudžiama `_.styl` ar `demo/_.styl` failuose per `@import` importuoti stilius iš kitų komponentų; priklausomi stiliai vienodai automatiškai įtraukiami per JS `import '../Other/_.js'`.

## 3. Vientiso skysto stiklo dizaino detalės

- Atsisakykite didelių baltų dėžučių įterpimo: turinys tiesiogiai formatuojamas ant `Bg` skystosios drobės, vengiant stambių baltų foninių skydų ir per visą plotį einančių baltų viršutinės juostos elementų.
- Išskleidžiamajam meniu naudojama [Select](../../../ui/Select/) pritaikyta matinio stiklo išskleidžiama juosta `.SelMenu`, kad būtų išvengta tiesioginio naršyklės natūralaus juodą rėmelį turinčio `<select>` meniu, kuris gadintų vaizdą.
- Mobiliuosios versijos ir išlygiavimo detalės:
  - Ieškos iššokančio dialogo sąrašo konteineris `.CardLi` ir viršutinė įvesties juosta `.SearchHead` turi būti išlygiuoti taip, kad kairysis ir dešinysis kraštai nesiskirtų nė vienu pikseliu
  - Mobiliojoje versijoje ieškos iššokantysis dialogas išlygiuojamas viršuje, kad neužstotų minkštosios klaviatūros; įvesties lauko šriftas turi būti ne mažesnis kaip `16px`, kad iOS automatiškai jo nepadidintų
  - Siaurame ekrane tinklelis automatiškai susitraukia į vieną stulpelį, kad puslapio `scrollWidth` neviršytų `innerWidth`

## 4. Stylus, šriftų ir išteklių kūrimo reikalavimai

- Paprastose komponentose ir `demo/` katalogo `.styl` failuose draudžiama nustatyti `font-family`; visai svetainei skirti internetiniai kintamieji šriftai vienodai įterpiami per [site.nt](../../../site/site.nt) `css:` lauką (numatytasis įkrovimas – `18s` šriftų paketo be serifų `t` ir lydvartis `c` šriftai), o [Bg](../../../ui/Bg/) per `@layer base` vienodai nustato globalų šriftą, formos valdiklių šrifto paveldimumą ir `.Mono` lydvartį įrankių klasę (lydvartiam turiniui ar įvedimui vienodai pridedama `Mono` klasė arba naudojami `<code>`/`<pre>`).
- Rašykite standartines CSS savybes, nerašydami rankiniu būdu `-webkit-` priešdėlių; stilių ilgio vienetais visada naudokite `px` (draudžiama naudoti `rem`, `em`, `pt`, `cm` ir kitus vienetus, išskyrus procentus `%` bei peržiūros langą ribojančius `dvh`/`vw`), o pikseliais išreiškiamus matmenis kiek įmanoma rinkitės sveikaisiais skaičiais; `bun i` automatiškai įdiegia git `pre-commit` kabliuką, kuris atliekant patvirtinimą automatiškai patikrina pakeistus `.styl`/`.css` failus ir praneša apie netinkamus vienetus.
- Stylus naudokite tik bazinę įtrauką ir kintamuosius; draudžiama naudoti vartotojo apibrėžtas funkcijas ar sudėtingus maišymus.
- Universalias linijines rodykles, varnelės ir apvalius pašalinimo piktogramas teikia `Lg`; joms atitinkamai naudojami `var(--ico-chevron)`, `var(--ico-check)` ir `var(--ico-clear)`. Kryptį, dydį ir spalvą keiskite CSS. Rodyklė pagal nutylėjimą nukreipta į dešinę, todėl grįžimo ir perėjimo į priekį mygtukai turi būti pritaikyti rašymui iš dešinės į kairę.
- Statines piktogramas laikykite `ui/<Comp>/svg/`, o tik demonstravimui skirtas – `demo/svg/`. Stiliuose failus nurodykite naudodami `url('./svg/name.svg')`; spalvotas piktogramas pateikite per `background-image`, o piktogramas, kurių spalva keičiasi kartu su tekstu, – per `mask-image` ir `background-color currentColor`. JS tik keičia klases arba dinamiškus geometrinius parametrus.

## 5. SVG kompresija ir platinimas

- Šiame saugykloje paleidus `bun i`, automatiškai įdiegiamas `pre-commit` kabliukas. Atliekant patvirtinimą SVGO kompresuoja tik paruoštus SVG failus, išlaikydama elementų ID ir atskiras kelias. Jei tame pačiame faile yra ir neparuoštų pakeitimų, kabliukas atnaujina tik paruoštąją sritį. SVGO nevykdoma nei kūrimo, nei kompiliavimo, nei naršyklės vykdymo metu.
- SVG failus nurodykite tiesiogiai – nereikia rankiniu būdu koduoti Base64 ar eskaluoti simbolių. Kompiliavimo įrankis įterptus grafikus koduoja kaip tekstinį Data URL, eskaluoja tokius simbolius kaip `#` spalvose ir `%` matmenyse, tačiau išlaiko failo pavadinimą po `#` nurodomą `#id`.
- `webc dl` išlaiko SVG failus ir santykinius kelius. `webc pub` atskiriems komponentams skirtus grafikus įterpia tiesiogiai į komponento stilius. Kai kelis komponentus naudoja tas pats grafikas, sukuriamas bendras `svg/<hash>.js`, kurį importuoja susiję komponentai.
- Interneto svetainėje pagal nutylėjimą įterpiami ne didesni nei 4 KiB SVG failai, o didesni grafikai išskiriami atskirai. Pasikartojantys įterpti grafikai perleidžiami naudojant CSS kintamuosius. Neprisijungus veikiančioje programoje grafikai supakuojami į `app.js`.
