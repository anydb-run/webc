# Udhëzuesi për shkrim dhe debugim të demonstrimeve

Çdo komponent ka parashikim të vetëpërmbajtur dhe të pavarur nën `ui/<Comp>/demo/`, me zero varësi ndaj backend-it dhe përshtatje për shumë gjuhë, për të lehtësuar debugimin e pavarur dhe verifikimin automatik në shfletues.

## 1. Rregullat e shkrimit të demonstrimeve (`ui/<Comp>/demo/`)

- Skedari hyrës `demo/_.js` eksporton një funksion të pastër `(dom) => unmount`; gjatë çfaqjes përdor `$unRoot(wrap, [...])` për të pastruar komponentin, abonimet e `i18n` dhe nyjet e DOM.
- Tekstet e demonstrimeve shkruhen në `demo/i18n/zh/_.nt` dhe përditësohen në vend përmes `$i18n` (jo të lejohet kodimi i ngurtë i vargjeve në gjuhë natyrore; gjithashtu jo të lejohet ripërdorimi i `_.nt` të vetë komponentit kur mungon `demo/i18n/`).
- Për vendosjen e përgjithshme të kontejnerëve, ripërdorni sa më shumë [ui/_demo](../../../ui/_demo/_.js) (p.sh. `DemoRow`, `DemoCol`, `DemoMsg`); stilet e posaçme të demonstrimit të komponentit shkruhen në `demo/_.styl`, dhe jo të lejohet të shkruhen hapsira, sfonde ose korniza që përdoren vetëm për paraqitjeje në `_.styl` të vetë komponentit.
- Jo të lejohet të shkruhet `@import '../_.styl'` në `demo/_.styl` ose `@import` ndërkompient; komponenti i demonstruar dhe komponentët e varëshëm importohen përmes `import` në JS.
- Përdorni të dhëna të simuluar për të paraqitur gjendjet kryesore dhe ndërveprimet tipike, duke shmangur elementet e tepërt dhe të përsëritura:
  - Në demo, mos ripërsëriteni emrin e komponentit, mos shkruani paragrafë të gjatë përshkrues dhe mos vendosni buton ndërrimi gjuheje «kineze / angleze»
  - Shiriti i sipërm i faqes së demonstrimit ka të integruar [I18n](../../../ui/I18n/); gjatë debugimit të një komponenti të vetëm me `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) vendos automatikisht në këndin e sipërm djathtas një ndërrues global gjuhejesh
  - Komponentët modal (si [Box](../../../ui/Box/)) aktivizohen nga klikimi i një butoni; mos i bëni të shfaqen automatikisht gjatë ngarkimit duke mbuluar të gjithë faqen

## 2. Komandat për debugim lokal

- Nisni parashikimin e faqes së demonstrimit të të gjithë bibliotekës (kur shtohen ose ndryshojnë komponentë ose terma në `ui/`, indeksi rindërtohet automatikisht me rifreskim të nxehtë):

```sh
bun dev
```

- Nisni parashikimin e izoluar të një komponenti të vetëm (mbështet HMR dhe rifreskim të nxehtë të termave):

```sh
bun dev Copy
```

- Në shfletues, hyni gjithmonë në `http://127.0.0.1:3000` (përdorni `127.0.0.1`, jo `localhost`).

## 3. Lista e verifikimit në shfletues

- Kontrolloni që konsola dhe kërkesat e rrjetit të mos kenë gabime 4xx/5xx ose përjashtime skripti.
- As në desktop (`1280x800`), as në celular (`390x844`) të mos ketë rrjedhje horizontale.
- Kur ndërroni gjuhë (p.sh. kineze / angleze / japoneze / arabisht RTL), titulli i demonstrimit, butonat dhe tekstet e gjendjes duhet të përditësohen në vend dhe sinkronisht.
- Tab-et, zgjedhësit me listë të rrëshqitshme, hapja e dritareve pop-up dhe mbyllja me Esc/maskë, reagimi i kopjimit, filtrimi me kërkim dhe navigimi me tastierë duhet të funksionojnë normalisht.
- Kartat, fushat e hyrjes, kutit e kodit dhe butonat me ikona duhet të kenë krahët të rreshtuar, pa tekste të shtypura që kalojnë në rresht të ri.
