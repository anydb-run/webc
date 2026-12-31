# Riaghailtean dealbhaidh stoidhle agus sgrìob gun chriostan

Stèidhichte air [Lg](../../../ui/Lg/) airson tokenan dealbhaidh, [Bg](../../../ui/Bg/) airson an t-sgrìob gun chriostan agus [Btn](../../../ui/Btn/) airson siostam nam putanan; cum an stoidhle sìmplidh agus ath-chleachdte, agus na sgrìobh gradaidhean no tomhasan le làimh a-rithist.

## 1. Ath-chleachd co-phàirtean stoidhle bunaiteach agus tokenan caochladairean

- Airson dathan, gràdagan is paramadairean rèiteachaidh a thathar a' cleachdadh ann an iomadh àite, cleachd an toiseach na prìomh chaochladairean a tha `Lg` air am mìneachadh gu sìmplidh ann an `:root` (le luachan bunaiteach mar shàbhailteachd gus ro-shealladh neo-eisimeileach air gach co-phàirt a chumail); sgrìobh luachan lèirsinneach ionadail a thathar a' cleachdadh ann an aon cho-phàirt a-mhàin dìreach taobh a-staigh `_.styl` a' cho-phàirt:
  - Ìrean dath: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Cuideam agus fios-air-ais: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Uachdaran is tiotalan: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Ruitheam rèiteachaidh: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Cum stoidhle nam putanan co-ionnan le bhith gan `import` ann an JS mar `import '../Btn/_.js'` agus le bhith ag ath-chleachdadh nan ainmean clas; tha e toirmisgte meud no cùl-raon putanan ath-sgrìobhadh ann an co-phàirtean gnìomhachais no ann an `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: putanan àbhaisteach, prìomh-dhath agus rabhaidh
  - `.BtnC`: putan inneal snìomh cruinn `44x44px` (air a cho-roinn le `Back`, `I18nBtn` agus `SearchBtn`)
  - `.BtnIco`: putan ìomhaigh in-line `32x32px` (le `flex-shrink: 0` gu fèin-obrachail gus casg a chur air brùthadh no loidhneachadh ùr)
- Airson cùl-raon deuchainn duilleige no co-phàirt aonaid, cleachd `import '../Bg/_.js'` ann an JS gus an t-sgrìob shìoda, shofaichte gun chriostan ath-chleachdadh; na dèan lethbhreac is sàthadh de chùl-raon gradaidh.

## 2. Raon-gnìomh agus casg air connspaid ainmean clas

- Sgrìobh an stoidhle gu lèir fo ainm clas freumh a' cho-phàirt fhèin (mar `.Card`, `.Tab`, `.Box`).
- Tha e gu tur toirmisgte ainmean clas eileamaidean fo-chomharrachaidh a' cho-phàirt a chur air an aon ainm ri ainmean clas freumh co-phàirtean eile, gus casg a chur air co-mheasgachadh stoidhle nuair a thèid iad a chur ri chèile:
  - Tha còmhdach susbaint pop-up `Box` a' cleachdadh `.BoxCard`, agus chan eil an t-ainm seo co-ionann ri `.Card` a' cho-phàirt `Card`
  - Tha bàr-tab `Tab` a' cleachdadh `.TabNav`, agus chan eil an t-ainm seo co-ionann ri `.Nav` a' cho-phàirt `Nav` (gus casg a chur air `pointer-events: none` a thogail)
  - Tha eileamaidean taisbeanaidh `Scroll` a' cleachdadh `.Item`, agus chan eil an t-ainm seo co-ionann ri `.Card`
- Tha e toirmisgte `@import` a chleachdadh thar cho-phàirtean ann an `_.styl` no `demo/_.styl`; thèid stoidhlean an urra a thoirt a-steach gu fèin-obrachail tro `import '../Other/_.js'` ann an JS.

## 3. Mion-fhiosrachadh dealbhaidh gloine leaghte gun chriostan

- Thoir air falbh an t-sreath de phannalan geala nas motha: cuir susbaint gu dìreach air an t-sgrìob shruthach `Bg`, agus seachain pannalan geala trom agus bàraichean mullaich geala a' dol fad na leud.
- Airson clàran-sìos, cleachd an sgeadachadh glasach sònraichte `.SelMenu` bho [Select](../../../ui/Select/), seach am fear àbhaisteach dubh aig a' bhrabhsair airson `<select>` a shealltainn gu dìreach, oir chuireadh sin bacadh air an deagh choltas.
- Mion-fhiosrachadh gluasadach agus co-thaobhadh:
  - Anns an t-pop-up rannsachaidh, cum an còmhdach liosta `.CardLi` agus am bogsa-inntrigidh àrd `.SearchHead` co-thaobhail gun chlaonadh air na oirean clì is deas
  - Air innealan gluasadach, co-thaobh an pop-up rannsachaidh ris an taobh gu h-àrd gus casg a chur air a' mhodhlann-bhog; na bi le meud clò a' bhogsa-inntrigidh nas lugha na `16px` gus casg a chur air meudachadh fèin-obrachail iOS
  - Air sgrìn chaol, crìon an grid gu aon cholbh gus dèanamh cinnteach gu bheil `scrollWidth <= innerWidth` air an duilleag

## 4. Riatanasan airson Stylus, clòichean is goireasan

- Chan eil e ceadaichte `font-family` a shuidheachadh ann an `.styl` cho-phàirtean àbhaisteach no `demo/`; thèid an clò atharraichte air-loidhne airson na làraich gu lèir a chur a-steach gu h-aon-ghnèitheach tro fhiosrachadh `css:` ann an [site.nt](../../../site/site.nt) (mar bhun-suidheachadh, thèid an clò gun chòta `t` agus an clò le leud còmhlan `c` à pacaid `18s` a luchdadh); bidh [Bg](../../../ui/Bg/) a' suidheachadh gu h-aon-ghnèitheach, tro `@layer base`, clò iomlan na làraich, ginealach clò nan smachdan foirm agus an clas inneal leud-còmhlan `.Mono` (airson taisbeanadh no eadar-theachd leud-còmhlan, cuir an clas `Mono` ris gu cunbhalach, no cleachd `<code>`/`<pre>`).
- Sgrìobh cumhaichean CSS àbhaisteach, na sgrìobh fo-ràimhean `-webkit-` le làmh; cleachd aonadan fad stoidhle `px` a-mhàin (cuisgte `rem`, `em`, `pt`, `cm` is mearaich eile, ach le mhoth an cothromachd `%` is aonadan lorgaidh `dvh`/`vw`), gabh mheasgairean piogsail mar àireamhan slàn; cuiridh `bun i` càball git `pre-commit` gu fèin-ghluasadach, is nì e sgrùdadh fèin-ghluasadach air faidhlichean `.styl`/`.css` a chaidh atharrachadh nuair a thèid a chur, is toirt air buaidh aonadan nach eil ceadaichte.
- Ann an Stylus, cleachd dìreach dùnadh bunaiteach agus caochladairean; tha e toirmisgte gnìomhan no mixins iom-fhillte a chleachdadh.
- Tha na h-ìomhaighean choitcheann de shagaidhean loidhne, comharran còrr agus cearcallan saothrachaidh air a bheil `Lg` a' cur ris, air an cleachdadh le `var(--ico-chevron)`, `var(--ico-check)` agus `var(--ico-clear)` fa leth. Atharraich co-rèir, meud agus dath le CSS. Tha an sagart a' comharrachadh gu deas mar àbhaist; feumaidh botanan tilleadh is botanan airson adhartas a bhaileachadh do leughadh bho dheas gu clì.
- Cuir ìomhaighean stèidhichte ann an `ui/<Comp>/svg/`, agus ìomhaighean airson demo ann an `demo/svg/`. Gheibhear faidhlichean air an toirt le `url('./svg/name.svg')`; cleachd `background-image` airson ìomhaighean dathach, is `mask-image` còmhla ri `background-color currentColor` airson ìomhaighean a dh'atharraicheas dath leis an teacsa. Bidh JS a' sùbhadh aonadan no paramadairean geoimeatraidh dinamach a-mhàin.

## 5. Cuasachadh is sgaoileadh SVG

- Ma thèid `bun i` a ruit san stòr-làra seo, cuiridh e càball `pre-commit` gu fèin-ghluasadach. Nuair a thèid a chur, nì SVGO cuasachadh air SVG a tha ann an stàladh gu fèin, a' cumail IDan nan eileamaidean is sligean neo-eisimeileach. Ma tha atharrachaidhean neo-stèidhichte ann an faidhle cho-ionnan, nì am càball ùrachadh air an raon stàladh a-mhàin. Cha tèid SVGO a rith fo leasachadh, togail no le ruith brabhsair.
- Tagh faidhlichean SVG gu dìreach, chan fheum Base64 no fuasgladh le làmh. Nì an uirlair togail an grafaic a-steach do URL Dàta teacsa, a' fuasgladh `#` ann an dathan, `%` ann an meudan is mearaich eile, a' cumail `#id` an dèidh ainm an fhaidhile.
- Cùm `webc dl` faidhlichean SVG is sligean co-ionann. Cuiridh `webc pub` grafaicean a tha a' buntainn ri aon chomphàirt a-mhàin a-steach do stoidhle an t-comphairt fhèin. Nuair a bhios a' buntainn ri aon grafaic le iomadh comphàirt, cruthaichidh e `svg/<hash>.js` roinneil, a bheir na comh-phàirtean buntainneach a-steach.
- Bidh làraich air-loidhne a' cur a-steach SVG nach bi nas motha na 4 KiB gu àbhaist, is faidhlichean stèidhichte airson grafaicean nas motha. Cleachdar grafaicean a chaidh a chur a-steach nas motha na aon uair le caomhan CSS. Cuiridh App far-loidhne na grafaicean a-steach do `app.js`.
