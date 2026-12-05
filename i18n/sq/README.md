# webc

Sistem komponentesh funksionale pa framework dhe zinxh mjetesh ndërtimi për Web dhe Lynx.

Çdo komponent ruhet në një katalog të pavarur me burimin, stilat, termet e shumëgjuhësisë dhe hyrjen e parashikimit; faza e ndërtimit përkrah prodhimin e artefakteve ESM natyrale me zero varësi npm, të cilat mund të shkarkohen dhe modifikohen direkt ose të importohen përmes URL online `import`.

E bazuar në [oxc-parser](https://www.npmjs.com/package/oxc-parser), thirrjet e `$i18n` rishkruhen në kohën e kompilimit si aksesim i paketeve gjuhesore me lexim sipas indeksit të pozicionit; kur ndryshohet gjuha, teksti i ndërfaqes përditësohet në vend pa nevojë për rifutje të faqes.

Gjatë zhvillimit, termeti ngarkohen sipas kërkesës për komponent dhe përkrahet përditësimi nxehtë; paketat e publicimit të pavarura ngarkojnë gjuhët përkatëse sipas komponentit; ndërtimi i tërë faqes i bashkon sipas gjuhës në skedarë me hash përmbajtjeje, me mundësi ngarkimi në ruajtje objektësh ose shkruarjes në katalog lokal.

## Installimi

Installimi global i mjetit të vijës së komandave (duhet të jetë i instaluar më parë [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Përdorimi

Krijimi i komponentit, fillimi i parashikimit të faqes së ekspozimit, ndërtimi dy-hapësh i paketës së komponentit të pavarur dhe shkarkimi në projektin konsumues:

```sh
# Krijimi i skelës për komponent të ri
webc new Alert

# Fillimi i parashikimit të faqes së ekspozimit të të gjithë komponentëve
webc dev

# Fillimi i debugimit të izoluar të një komponenti (me mundësi aktivizimi të rrjedhjes së debugimit Lynx)
webc dev Copy --lynx

# Hapi 1: Ndërtimi i komponentesh me lexueshmëri, zero varësi npm, të shkarkueshme në dist/dl
webc dl

# Hapi 2: Ndërtimi i paketes dy-shtresë me citim URL online dhe publicim npm nga dist/dl në dist/pub
webc pub

# Shkarkimi i komponentit dhe varësisë së tij me zero npm nga CDN ose katalog lokal në src/ui (pa ndryshuar package.json)
webc add Copy Toast -o src/ui

# Ndërtimi i resurseve të prodhimit të tërë faqes dhe pakete gjuhesore me hash përmbajtjeje
webc build --target all
```

Mund gjithashtu të importohet direkt në shfletues ose në kod frontend prodhimi i hapit të dytë të ndërtimit përmes URL online:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struktura e paketës

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Mjet i vijës së komandave, integron skelën, debugimin, përkthimin, ndërtimin dy-hapësh, shkarkimin me zero npm dhe procesin e mbledhjes së tërë faqes
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): Kompilues i shtresës sintaktike (AST) të `$i18n`, skanues i varësisë së importimit dhe validator i kompilimit të paketeve gjuhesore `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Menaxhim i gjendjes së shumëgjuhësisë, bus global i kryesuar nga instanca, difuzion në mes tab-esh dhe ngarkues i runtime-it dy-krahë
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Plugin i [Rsbuild](https://rsbuild.dev/) me konfigurim të përbashkët të ndërtimit Web dhe [Lynx](https://lynxjs.org/) dhe middleware i faqes së ekspozimit
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Operime natyrale të node-ve në shfletues, injektim stilesh, lidhje ngjarjesh, clipboard dhe prurje shirite virtual rullimi
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Prurje node-ve me bashkërendësim dy-krahë bazuar në Element PAPI të Lynx dhe urë dy-filazi kryesore-sfondi
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Enkë minimal i vlerës reaktive me funksione pastrë dhe prurje derivimi-abonimi

## Katalogu i komponentëve

Çdo komponent vendoset nën `ui/<emri_i_komponentit>/`, vetë-bashkë me të gjitha resurset e runtime-it dhe dokumentimit:

- `_.js`: Hyrja kryesore e komponentit, eksporton funksionin e montimit `(dom, ...args) => unmount`
- `_.styl`: Stilat [Stylus](https://stylus-lang.com/), të shkrura në mbështjelljen e emrit të klasës së rrënjës së komponentit, pa `@import` që kalon komponentët
- `i18n/<gjuha>/_.nt`: Termet me çelës-vlerë të vetme, të sheshta, me përkraheje interpolimi të shablloneve [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<gjuha>/README.md`: Dokumenti i përshkrimit të komponentit, titulli i vijës së parë përdoret për përmbarim të faqes së ekspozimit
- `demo/`: Hyrje e pavarur e parashikimit, injorohet automatikisht në kohën e ndërtimit të paketës së shkarkimit të pavarur

## Komponentët e brendshëm

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Kartë konteineri me etiketë dhe përshkrim me shumë rreshta
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Buton i kopjimit në një klikim, me tregim gjendjeje dhe rikthim automatik
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Zgjedhës gjuhe me zbritje
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Konteiner me shirit rullimi i vetë-përcaktuar, i cilit levitet, i çdo platformë
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Panel me tabeta të ndryshueshme gjendjeje
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Tregim i lehtë në kulm, me mbyllje automatike, zëvendësim në radhë dhe dalje me shtypjen e Esc

## Konfigurimi i përkthimit

Kur ekzekutohet `webc tran` ose në komandën e ndërtimit kalohet `--tran`, përkthimi i termetit `.nt` dhe dokumenteve bëhet përmes [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Skedari `i18n.nt` në rrënjën e repozitorit si shembull:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Metakarakter i katalogut që do të skanonet për përkthim
- `from`: Kodi i gjuhës burimore
- `to`: Lista e kodeve të gjuhëve synore; kur lëhet pranim, përkthehet në të gjitha gjuhët synore të brendshme të mjetit

Përshkrimi i interface-ve të çdo pakete nën-drejtuese dhe lista e plotë e parameterve të vijës së komandave, shihni dokumentin e [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
