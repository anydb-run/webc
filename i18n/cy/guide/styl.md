# Arddull a Chanllaw Dylunio Di-gyfan

Ar sail tocynnau dylunio [Lg](../../../ui/Lg/), canvas di-gyfan [Bg](../../../ui/Bg/) a system botymau [Btn](../../../ui/Btn/), cadw arddullau syml a aildefnyddiol, peidio â llawysgrifennu graddfeydd a maint ar ôl y gweithred.

## 1. Aildefnyddio Rhannau Arddull Sylfaenol a Thocynnau Newidynnau

- Ar gyfer lliwiau, graddfeydd a pharamedrau cynllun a ail-ddefnyddir mewn sawl man, defnyddiwch yn flaenoriaethol y newidynnau craidd a ddiffinnir gan `Lg` yn `:root` (gyda gwerthoedd rhagofynnol fel cefnogaeth ar gyfer rhagfynegi cydran ar ei phen ei hun); ysgrifennwch gwerthoedd gweledol lleol a ddefnyddir gan un cydran yn unig yn uniongyrchol yn `_.styl` y gydran:
  - Haenau lliw: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Amlwg a adborth: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Arwynebau a theitlau: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Cyfradd cynllun: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Unholyg arddullau botymau mewn JS drwy `import '../Btn/_.js'` a defnyddio enwau clas, gwahardd addefnyddio maint a chefndiroedd botymau mewn rhannau busnes neu `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: botymau safonol, prif liw a rhybudd
  - `.BtnC`: botwm offer cylchol llifan `44x44px` (wedi'i rhannu gan `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: botwm eicon mewn-llinell `32x32px` (gyda `flex-shrink: 0` awtomatig i atal gwasgu a gollwng llinellau)
- Cefndir gweithio ar dudalen neu un elfen drwy `import '../Bg/_.js'` mewn JS, defnyddio canvas silw golau meddal di-gyfan, peidio â chopïo a gludo cefndir graddfa.

## 2. Ystod a Chyflwr Colision Enw Clas

- Scrifennu pob arddull o dan enw clas gwreiddiol yr elfen ei hun (e.e. `.Card`, `.Tab`, `.Box`).
- Gwahardd enwau clas elemanau o fewn elfen gael yr un enw â enw clas gwreiddiol elfen arall, i atal crosgledru arddullau wrth osod cyfuniadau:
  - Defnyddir `.BoxCard` fel sêl cynnwys pŵp `Box`, heb iddo gael yr un enw â `.Card` yn yr elfen `Card`
  - Defnyddir `.TabNav` ar gyfer bar tabwliau `Tab`, heb iddo gael yr un enw â `.Nav` yn yr elfen `Nav` (i gwrthod etifeddu `pointer-events: none`)
  - Defnyddir `.Item` ar gyfer eitemau arddangos `Scroll`, heb iddo gael yr un enw â `.Card`
- Gwahardd `@import` crostud ar draws elfennau mewn `_.styl` neu `demo/_.styl`; defnyddir arddullau dibynnol drwy `import '../Other/_.js'` mewn JS yn awtomatig.

## 3. Manylebau Dylunio Gwydr Llewiol Di-gyfan

- Tynnu nestio blwch gwyn mawr: gosod cynnwys yn union ar ganvas llifol `Bg`, i gael gwared ar faneli mawr trwm gyda chefndir gwyn a streipiau gwyn llinell ddi-wedd ar y brig.
- Ar gyfer y ddewislen islaw, defnyddiwch y haen fflwrio gwydr mwd wedi'i addasu `.SelMenu` o [Select](../../../ui/Select/), i osgodi i ddewislen `<select>` ddu brodorol y porwr ymddangos yn syth a chael effaith negyddol ar y teimlad gweledol.
- Manylebau llawfeddal a chynlluniad:
  - Cadw alinio gwyriad sero ymychel chwith a dde i'r golygfa `CardLi` a'r bwmpell `SearchHead` mewn pŵp chwilio
  - Alinio pŵp chwilio ar y brig mewn llawfeddal i gael gwared ar byllgor meddal, maint testun mewn bwmpell o leiaf `16px` i atal chwyddo awtomatig iOS
  - Crynhoi grid sbring mewn un colofn, sicrhau `scrollWidth <= innerWidth` y dudalen

## 4. Gofyniadau ysgrifennu Stylus, ffontiau ac adnoddau

- Peidiwch â gosod `font-family` mewn `.styl` cydrannau cyffredin neu mewn `demo/`; ychwanegir y ffontiau ar-lein newidiol i'r safle cyfan yn unigryw drwy'r maes `css:` yn [site.nt](../../../site/site.nt) (fel arfer, llwythir y ffont sans-serif `t` a'r ffont lled-fain `c` o'r pecyn ffont `18s`); gosod [Bg](../../../ui/Bg/) y ffont gyffredinol, etifeddiad ffont rheolynnau ffurflen a'r dosbarth offer lled-fain `.Mono` yn unigryw trwy `@layer base` (ar gyfer dangos neu fewnbwn lled-fain, ychwanegwch y dosbarth `Mono` neu ddefnyddiwch `<code>`/`<pre>`).
- Ysgrifennwch nodweddion CSS safonol heb ychwanegu rhagflaenwyr `-webkit-` â llaw; defnyddiwch `px` ar gyfer pob uned hyd mewn steil (mae `rem`, `em`, `pt`, `cm` ac unedau eraill wedi'u dadgymaru, ac eithrio canrannau `%` a chyfyngiadau'r ffin ffenestr `dvh`/`vw`), a defnyddiwch rifau cyfan ar gyfer mesuriadau pixell lle bo'n bosibl; mae `bun i` yn gosod hwc `pre-commit` git yn awtomatig, ac wrth gyflwyno mae'n gwirio ffeiliau `.styl`/`.css` a newidiwyd yn awtomatig ac yn rhoi gwybodaeth am unedau annilysus.
- Defnyddir Stylus ar gyfer anfon sylfaenol a newidynnau dim ond, gwahardd swyddogaethau wedi'u gwneud yn benodol neu gymysgedig cymhleth.
- Mae `Lg` yn darparu chevronau llinell blyg, tawchiau a chylchoedd clirio, gan ddefnyddio `var(--ico-chevron)`, `var(--ico-check)` a `var(--ico-clear)` yn y drefn honno. Defnyddiwch CSS i addasu cyfeiriad, maint a lliw. Mae'r chevron yn wynebu i'r dde yn ddiofyn; mae'n rhaid addasu'r botymau 'yn ôl' a 'nesaf' ar gyfer arddull o dde i'r chwith.
- Mae eiconau statig yn cael eu gosod yn `ui/<Comp>/svg/`, a cheir eiconau ar gyfer arddangos yn unig yn `demo/svg/`. Cyfeiria steiliau at ffeiliau trwy `url('./svg/name.svg')`; defnyddir `background-image` ar gyfer eiconau lliwgar, a `mask-image` a `background-color currentColor` ar gyfer eiconau sy'n newid lliw gyda'r testun. Dim ond enwau dosbarth neu baramedrau geometrig dynamig y mae JS yn eu newid.

## 5. Cywasgu a dosbarthu SVG

- Pan gaiff `bun i` ei redeg yn y stôr hwn, caiff croes `pre-commit` ei gosod yn awtomatig. Ar gyfle gyflwyno, dim ond SVG sydd wedi'i storio dros dro y mae SVGO yn ei gywasgu, gan gadw ID elfen a llwybr annibynnol. Os oes newidiadau heb eu storio dros dro yn yr un ffeil, dim ond yr ardal storio dros dro y mae'r croes yn ei diweddaru. Ni chaiff SVGO ei redeg yn ystod datblygu, adeiladu, na pherformiad y porwr.
- Cyfeiriwch yn uniongyrchol at ffeiliau SVG heb orffen i ysgrifennu Base64 neu gweithredu amgylchynu. Mae offeryn adeiladu yn codi graffeg mewnlin yn URL data testun, gan amgylchynu nodau fel `#` mewn lliwiau a `%` mewn maint, gan gadw `#id` sy'n dilyn enw'r ffeil.
- Mae `webc dl` yn cadw ffeiliau SVG a llwybrau cymharol. Mae `webc pub` yn mewnlinio graffeg sy'n unig i gydran i steil y gydran. Pan fydd nifer o gydrannau yn cyfeirio at yr un graffeg, caiff `svg/<hash>.js` gyffredin ei greu, a chaiff y gydran berthnasol ei fewnforio.
- Mae safle ar-lein yn mewnlinio SVG hyn i fwy na 4 KiB yn ddiofyn, a pharagraff mawr yn cael ei allbynnu'n annibynnol. Mae graffeg mewnlin sy'n ailadrodd yn cael ei hailddefnyddio trwy newidynnau CSS. Mae ap all-lein yn pacio graffeg i `app.js`.
