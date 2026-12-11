# Riaghailtean dealbhaidh stoidhle agus sgrìob gun chriostan

Stèidhichte air [Lg](../../ui/Lg/) airson tokenan dealbhaidh, [Bg](../../ui/Bg/) airson an t-sgrìob gun chriostan agus [Btn](../../ui/Btn/) airson siostam nam putanan; cum an stoidhle sìmplidh agus ath-chleachdte, agus na sgrìobh gradaidhean no tomhasan le làimh a-rithist.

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
- Airson clàran-sìos, cleachd an sgeadachadh glasach sònraichte `.SelMenu` bho [Select](../../ui/Select/), seach am fear àbhaisteach dubh aig a' bhrabhsair airson `<select>` a shealltainn gu dìreach, oir chuireadh sin bacadh air an deagh choltas.
- Mion-fhiosrachadh gluasadach agus co-thaobhadh:
  - Anns an t-pop-up rannsachaidh, cum an còmhdach liosta `.CardLi` agus am bogsa-inntrigidh àrd `.SearchHead` co-thaobhail gun chlaonadh air na oirean clì is deas
  - Air innealan gluasadach, co-thaobh an pop-up rannsachaidh ris an taobh gu h-àrd gus casg a chur air a' mhodhlann-bhog; na bi le meud clò a' bhogsa-inntrigidh nas lugha na `16px` gus casg a chur air meudachadh fèin-obrachail iOS
  - Air sgrìn chaol, crìon an grid gu aon cholbh gus dèanamh cinnteach gu bheil `scrollWidth <= innerWidth` air an duilleag

## 4. Riatanasan airson Stylus, clòichean is goireasan

- Chan eil e ceadaichte `font-family` a shuidheachadh ann an `.styl` cho-phàirtean àbhaisteach no `demo/`; thèid an clò atharraichte air-loidhne airson na làraich gu lèir a chur a-steach gu h-aon-ghnèitheach tro fhiosrachadh `css:` ann an [site.nt](../../site/site.nt) (mar bhun-suidheachadh, thèid an clò gun chòta `t` agus an clò le leud còmhlan `c` à pacaid `18s` a luchdadh); bidh [Bg](../../ui/Bg/) a' suidheachadh gu h-aon-ghnèitheach, tro `@layer base`, clò iomlan na làraich, ginealach clò nan smachdan foirm agus an clas inneal leud-còmhlan `.Mono` (airson taisbeanadh no eadar-theachd leud-còmhlan, cuir an clas `Mono` ris gu cunbhalach, no cleachd `<code>`/`<pre>`).
- Sgrìobh feartan CSS àbhaisteach agus na sgrìobh ro-lèirsinn `-webkit-` le làimh; cleachd àireamhan slàna `px` cho tric 's a ghabhas airson tomhasan.
- Ann an Stylus, cleachd dìreach dùnadh bunaiteach agus caochladairean; tha e toirmisgte gnìomhan no mixins iom-fhillte a chleachdadh.
- Cuir ìomhaighean co-phàirt ann an `ui/<Comp>/svg/`, agus iomraing iad ann an `_.styl` le slighe choimeasach `./svg/xxx.svg`; scanaidh `webc dl` agus `webc pub` iad gu fèin-obrachail, an cuir an lìn no an toirt a-mach agus an dì-ath-aithnich.
