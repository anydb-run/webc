# Udhëzues për shkrimin dhe debugimin e demonstrimeve

Çdo komponent ka parashikim të pavarur dhe të integruar plotësisht nën `ui/<Comp>/demo/`, pa nevojë për lidhje paraprake me backend-in dhe me përshtatje për shumë gjuhë, duke lehtësuar debugimin e pavarur dhe verifikimin automatik në shfletues.

## 1. Rregullat për shkrimin e demonstrimeve (`ui/<Comp>/demo/`)

- Faji hyrës `demo/_.js` eksporton një funksion të pastër `(dom) => unmount`; gjatë çinstalimit, përdoren `$un([...], () => $rm(dom, wrap))` për të pastruar komponentin, abonimet e `i18n`-it dhe nyjet DOM.
- Tekstet e demonstrimeve shkruhen në `demo/i18n/zh/_.nt` dhe përditësohen në vend përmes `$i18n` (është e ndaluar të kodohen në mënyrë të ngurtë vargje në gjuhë natyrore, ashtu si edhe ripërdorimi i `_.nt`-së së vetë komponentit kur mungon `demo/i18n/`).
- Për renditjen e contenjereve të përgjithshme, jepni përparësi ripërdorimit të [ui/_demo](../../ui/_demo/_.js) (si `DemoRow`, `DemoCol` dhe `DemoMsg`); stilet e posaçme të demonstrimit të komponentit shkruhen në `demo/_.styl`. Është e ndaluar të transferohen në `_.styl`-in e vetë komponentit hollësi si hapësirat, sfondet ose kornizat që shërbejnë vetëm për shfaqje.
- Është e ndaluar të shkruhet `@import '../_.styl'` në `demo/_.styl` ose të përdoret `@import` ndërmjet komponentëve; komponenti që demonstrohet dhe komponentët e tij varësorë duhet të importohen përmes `import`-it në JS.
- Përdorini të dhëna simuluese për të paraqitur gjendjet kryesore dhe ndërveprimet tipike, duke shmangur elementet e përsëritura dhe të panevojshme:
  - Në demo nuk duhet të përsëriten emri i komponentit, përshkrime të gjata apo butona për ndërrimin e gjuhës «Kineze / Angleze»
  - Shiriti i sipërm i faqes tashmë integron [I18n](../../ui/I18n/); gjatë debugimit të një komponenti të vetëm me `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) do të vendosë automatikisht një ndërfaqe globale për ndërrimin e gjuhës në këndin e sipërm djathtas
  - Komponentët e llojit dritare modale (si [Box](../../ui/Box/)) aktivizohen me klikimin e një butoni; mos i hapni automatikisht gjatë ngarkimit, duke mbuluar të gjithë faqen

## 2. Komandat për debugim lokal

- Ni parashikimin e të gjithë repozitorit të demonstrimeve (kur shtohen ose ndryshohen komponentë ose terma në `ui/`, indeksi rindërtohet automatikisht dhe përditësimi kryhet në kohë reale):

```sh
bun dev
```

- Ni parashikimin e izoluar të një komponenti të vetëm (mbështet HMR dhe përditësimin në kohë reale të termave):

```sh
bun dev Copy
```

- Ndaloni në mënyrë të njëtrajtshme në shfletues te `http://127.0.0.1:3000` (përdorni `127.0.0.1`, jo `localhost`).

## 3. Lista e verifikimit në shfletues

- Kontrolloni që në konsolë dhe në kërkesat e rrjetit të mos ketë gabime 4xx/5xx apo përjashtime skripti.
- Nuk duhet të ketë rrjedhje anësore as në desktop (`1280x800`), as në pajisjet mobile (`390x844`).
- Kur ndërroni gjuhë (p.sh. kineze / angleze / japoneze / arabisht RTL), titujt e demonstrimeve, butonat dhe tekstet e gjendjes duhet të përditësohen menjëherë në vend.
- Tab-et, zgjedhësit me listë të rrëshqitshme, hapja e dritareve, mbyllja me Esc/maskë, reagimi i kopjimit, filtrimi me kërkim dhe navigimi me tastierë duhet të funksionojnë normalisht.
- Kartet, fushat e hyrjes, kornizat e kodit dhe butonat me ikona duhet të kenë krahët të rreshtuar, pa shkrime të shtypura ose të ndara në rreshta të reja.
