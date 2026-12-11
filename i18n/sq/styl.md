# Rregullat e stilit dhe të dizajnit të pandërprerë

Bazohet te tokonet e dizajnit të [Lg](../../ui/Lg/), kanavaca e pandërprerë e [Bg](../../ui/Bg/) dhe sistemi i butonave të [Btn](../../ui/Btn/), duke ruajtur stilin e thjeshtë dhe të ripërdorshëm, pa shkruar sërish gradacione apo përmasa me dorë.

## 1. Ripërdorimi i komponentëve bazë të stilit dhe i tokoneve të ndryshoreve

- Për ngjyrat, gradientët dhe parametrat e layout-it që ripërdoren në disa vende, përdorni me përparësi variablat bazë të përkufizuara në mënyrë të thjeshtë në `:root` me `Lg` (me vlera standarde rezervë për të mundësuar parashikimin e pavarur të komponentëve individualë); vlerat vizuale lokale që përdoren vetëm nga një komponent shkruhen drejtpërdrejt brenda `_.styl` të komponentit:
  - Hierarkia e ngjyrave: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Theksimi dhe reagimet: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Sipërfaqet dhe titujt: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritmi i layout-it: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Stili i butonave importohet në mënyrë të unifikuar në JS me `import '../Btn/_.js'` dhe ripërdoren emrat e klasave; ndalohet rishkrimi i përmasave dhe i sfondit të butonave brenda komponentëve të biznesit ose në `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: butonet standarde, me ngjyrë kryesore dhe paralajmëruese
  - `.BtnC`: butoni rrumbullak i mbytur, me përmasa `44x44px` (i përbashkët për `Back`, `I18nBtn` dhe `SearchBtn`)
  - `.BtnIco`: butoni me ikonë brenda rreshtit, me përmasa `32x32px` (me `flex-shrink: 0` automatik për të shmangur shtypjen dhe kalimin në rresht të ri)
- Për sfondin e testimit të faqes ose të komponentit individual, ripërdoret nëpërmjet JS me `import '../Bg/_.js'` kanavaca e pandërprerë prej mëndafshi me dritë të butë; ndalohet kopjimi dhe ngjitja e sfondeve me gradacion.

## 2. Fusha e zbatimit dhe parandalimi i konflikteve të emrave të klasave

- Të gjitha stilet duhet të shkruhen nën emrin e klasës rrënjë të komponentit vetë (p.sh. `.Card`, `.Tab`, `.Box`).
- Emrat e klasave të elementëve të brendshëm të komponentit ndalohen të jenë njësoj me emrat e klasave rrënjë të komponentëve të tjerë, për të shmangur ndërhyrjen e stileve kur komponentët bashkohen:
  - Korpusi i dritares pop-up të `Box` përdor `.BoxCard`, pa u emërtuar njësoj me `.Card` të komponentit `Card`
  - Shiriti i tab-eve të `Tab` përdor `.TabNav`, pa u emërtuar njësoj me `.Nav` të komponentit `Nav` (për të shmangur trashëgimin e `pointer-events: none`)
  - Elementet shembullore të `Scroll` përdorin `.Item`, pa u emërtuar njësoj me `.Card`
- Ndalohet përdorimi i `@import` ndërmjet komponentëve në `_.styl` ose `demo/_.styl`; stilet e varshme përfshihen automatikisht nëpërmjet JS me `import '../Other/_.js'`.

## 3. Hollësitë e dizajnit të xhamit të lëngshëm të pandërprerë

- Eliminimi i stivimit të kutive të mëdha të bardha: përmbajtja vendoset drejtpërdrejt mbi kanavacën fluide të `Bg`, duke shmangur panelet e mëdha me sfond të bardhë dhe shiritat e bardhë të sipërme që shtrihen në të gjithë gjerësinë.
- Për menunë rënëse përdorni shtresën e personalizuar me efekt xhami të turbullt `.SelMenu` të [Select](../../ui/Select/), për të shmangur shfaqjen e drejtpërdrejtë të menusë origjinale të shfletuesit me kornizë të zezë `<select>`, e cila prish cilësinë vizuale.
- Hollësitë për pajisjet mobile dhe rreshtimi:
  - Konteneri i listës brenda dritares pop-up të kërkimit, `.CardLi`, dhe fusha e hyrjes e sipërme, `.SearchHead`, duhet të rreshtohen me devijim zero në skajet e majta dhe të djathta
  - Në pajisjet mobile, dritarja pop-up e kërkimit rreshtohet lart për të shmangur tastierën softuerike; madhësia e shkronjave në fushën e hyrjes nuk duhet të jetë më e vogël se `16px`, për të parandaluar zmadhimin automatik në iOS
  - Në ekranet e ngushta, rrjeta ngjeshet automatikisht në një kolonë të vetme, duke garantuar që `scrollWidth <= innerWidth` e faqes

## 4. Kërkesat për shkrimin me Stylus, shkronjat dhe burimet

- Është e ndaluar të caktohet `font-family` brenda `.styl` të komponentëve të zakonshëm dhe të `demo/`; shkronjat e ndryshueshme online për të gjithë faqen injektohen në mënyrë të unifikuar përmes fushës `css:` të [site.nt](../../site/site.nt) (ngarkohen si standard paketa e shkronjave `18s`, me shkronjën pa serif `t` dhe atë me gjerësi të barabartë `c`); [Bg](../../ui/Bg/) cakton në mënyrë të unifikuar, përmes `@layer base`, shkronjat globale, trashëgimin e shkronjave për kontrollat e formularit dhe klasën ndihmëse me gjerësi të barabartë `.Mono` (për paraqitjen ose hyrjen me gjerësi të barabartë, shtoni njësisht klasën `Mono` ose përdorni `<code>`/`<pre>`).
- Përdorni atributet standarde CSS dhe mos shkruani me dorë parashtesat `-webkit-`; përmasat në piksel duhet të jenë sa më shumë numra të plotë me `px`.
- Stylus duhet të përdorë vetëm indentimin bazë dhe ndryshoret; ndalohen funksionet e përkufizuara nga përdoruesi ose mikslimet e ndërlikuara.
- Ikonat e komponenteve vendosen në `ui/<Comp>/svg/` dhe referohen në `_.styl` me rrugën relative `./svg/xxx.svg`; `webc dl` dhe `webc pub` do t'i skanojnë automatikisht, t'i integrojnë brenda ose t'i nxjerrin për eliminim të dyfishimeve.
