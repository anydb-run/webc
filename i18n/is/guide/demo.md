# Leiðbeiningar um gerð og villulestingu sýninga

Hvert íhlut er sjálfstætt og heildstætt fyrirfram sýnt undir `ui/<Comp>/demo/`, án bakenda eða fyrri tenglína og með stuðningi fyrir fleiri tungumál, sem auðveldar sjálfstæða villulestingu og sjálfvirkar prófanir í vafra.

## 1. Reglur um gerð sýninga (`ui/<Comp>/demo/`)

- Inngangsskráin `demo/_.js` flytur út hreina fallgerð `(dom) => unmount`; við afmáningu er `$unRoot(wrap, [...])` notað til að hreinsa íhlutinn, `i18n`-áskriftir og DOM-hnúta.
- Sýningartexti er skrifaður í `demo/i18n/zh/_.nt` og uppfærður á staðnum með `$i18n` (aðalstrengir á náttúrulegu máli mega ekki vera fastskrifaðir, og ekki má endurnýta `_.nt` frá sjálfum íhlutnum þegar `demo/i18n/` vantar).
- Fyrir almenna uppsetningu íhaldara er fyrst og fremst endurnýtað úr [ui/_demo](../../../ui/_demo/_.js) (til dæmis `DemoRow`, `DemoCol` og `DemoMsg`). Sérstök stílskrá sýningar íhlutarins er skrifuð í `demo/_.styl`; bilun, bakgrunnur eða ytri rammar sem eru ætlaðir sýningu mega ekki vera skrifaðir aftur inn í `_.styl` sjálfs íhlutarins.
- Í `demo/_.styl` má ekki nota `@import '../_.styl'` eða `@import` milli íhluta; sýningaríhluturinn og undirbúningsíhlutarnir eru innfluttir með JS `import`.
- Notaðu svikagögn til að sýna kjarnastöður og dæmigerðar víxlverkanir og forðastu endurtekna og óþarfa atriði:
  - Ekki endurtaka nafn íhlutarins, skrifa langar kynningar eða bæta við málaskiptihnappi sem sýnir „kínverska / enska" í sýningunni
  - Ofarsti stiklisti sýningarsíðunnar innihalda nú [I18n](../../../ui/I18n/); þegar einn íhlutur er prófaður með `bun dev <Comp>` festir [dev.js](../../../pkg/cli/src/cmd/dev.js) almennt málaskipti ofar hægra megin sjálfkrafa
  - Íhlutir af gerð sprettiglugga (til dæmis [Box](../../../ui/Box/)) eru virkjaðir með smelli á hnapp; þeir mega ekki birtast sjálfkrafa við innfestingu og þekja allan síðuna

## 2. Skipanir fyrir villulestingu á staðnum

- Byrjaðu sýningarsíðu allra safnsins (við nýgerð eða breytingar á `ui/`-íhlutum og innskráningum er vísan endurgerð sjálfkrafa og uppfærsla framkvæmd í rauntíma):

```sh
bun dev
```

- Byrjaðu einangraða sýningu eins íhlutar (stuðningur er fyrir HMR og uppfærslu innskráninga í rauntíma):

```sh
bun dev Copy
```

- Fara skal í gegnum vafra á `http://127.0.0.1:3000` (notaðu `127.0.0.1` í stað `localhost`).

## 3. Yfirferðarlisti fyrir vafra

- Kannaðu að engar 4xx/5xx-villur eða skiptivillur séu í stjórnborði eða netbeiðslum.
- Á skjáborði (`1280x800`) og farsíma (`390x844`) má ekki vera lárétt skrunbarta eða yfirflæði.
- Þegar skipt er um tungumál (til dæmis kínversku, ensku, japönsku eða arabísku með RTL) skulu sýningartitlar, hnappar og stöðutextar uppfærast samstillt á staðnum.
- Flipar, fellival, opnun sprettiglugga, lokun með Esc eða bakhjarli, endurgjöf við afritun, leit og sía ásamt lyklaborðsstýringu skulu virkjast sem eiga að vera.
- Kortalisti, innskriftarreitir, kóðakassar og táknhnappar skulu vera réttaðir að mörkum, án þess að texti þjappist eða fari á nýja línu.
