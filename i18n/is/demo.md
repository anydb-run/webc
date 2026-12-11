# Leiðbeiningar um sýningarskrif og aflögun

Hver íhlutur er sjálfstæð sýning undir `ui/<Comp>/demo/`, án nokkrar backend-kenju eða margtungumálsstuðnings, til að gera auðvelt fyrir sjálfstæða aflögun og sjálfvirkar vafraprófanir.

## 1. Reglur um sýningarskrif (`ui/<Comp>/demo/`)

- Inngangsskráin `demo/_.js` flytur út hreina fallgerð `(dom) => unmount`. Við losun skal nota `$un([...], () => $rm(dom, wrap))` til að hreinsa íhlutinn, `i18n`-áskriftir og DOM-hnúta.
- Sýningartexti skal skrifa í `demo/i18n/zh/_.nt` og uppfæra á staðnum með `$i18n` (strangt bannað að hafa náttúrulegt tungumálsstrengi fast innritaða, og einnig bannað að endurnýta `_.nt` frá sjálfum íhlutnum þegar `demo/i18n/` vantar).
- Fyrir almenna uppsetningu í gámum skal fyrst endurnýta [ui/_demo](../../ui/_demo/_.js) (til dæmis `DemoRow`, `DemoCol` og `DemoMsg`). Sérstök stílskrá sýningar íhlutarins skal skrifa í `demo/_.styl`; strangt bannað að færa bilun, bakgrunn eða ytri ramma sem ætlaðir eru sýningu aftur inn í `_.styl` sjálfs íhlutarins.
- Strangt bannað að skrifa `@import '../_.styl'` eða nota `@import` milli íhluta í `demo/_.styl`. Sýndaríhluturinn og undirbúningsíhlutarnir skulu innleiddir með JS `import`.
- Nota skal svikin gögn til að sýna kjarnastöður og dæmigerða gagnvirki, án endurtekinnra og óþarfa eðli:
  - Ekki skal endurtaka nafn íhlutarins, skrifa langar kynningar eða setja hnapp með merkingu „Kínverska / Enska" til að skipta um tungumál í sýningunni
  - Ofarsta valmyndarstika sýningarsíðunnar inniheldur nú [I18n](../../ui/I18n/); við aflögun eins íhlutar með `bun dev <Comp>` festir [dev.js](../../pkg/cli/src/cmd/dev.js) alheims tungumálavalsval á efra hægra horni sjálfkrafa
  - Íhlutir af gerð móðuflugs (eins og [Box](../../ui/Box/)) skulu opna með smelli á hnapp; þeir mega ekki opna sjálfkrafa við festingu og þekja allan síðuna

## 2. Skipanir fyrir staðbundna aflögun

- Setja af stað sýningarsíðu allra safnsins (við nýgerð eða breytingar á íhlutum eða innskráningum í `ui/` er vísitölunni endurskipulagt og hitauppfærslu keyrt sjálfkrafa):

```sh
bun dev
```

- Setja af stað einangraða sýningu eins íhlutar (stuðningur fyrir HMR og hitauppfærslu innskráninga):

```sh
bun dev Copy
```

- Allir vafraaðgangar skulu fara á `http://127.0.0.1:3000` (nota `127.0.0.1` í stað `localhost`).

## 3. Yfirferðarlisti fyrir vafraprófun

- Athuga að ekkert 4xx/5xx-villa eða skriptavilla sé í stjórnborði eða netfyrirspurnum.
- Á skjáborði (`1280x800`) og farsíma (`390x844`) má ekki sjá láréttar rullustikur eða yfirflæði.
- Þegar skipt er um tungumál (til dæmis kínversku / ensku / japönsku / arabísku RTL) skulu sýningartitlar, hnappar og stöðutextar uppfærast samstillt á staðnum.
- Allir valfliðar, fellival, opnun og lokun flugs með Esc eða bakhjarli, endurgjöf fyrir afritun, leit og sía, ásamt lyklaborðsstýringu, skulu virka eins og ætlunin er.
- Kortalisti, innskráningarreitur, kóðakassi og táknhnappar skulu vera réttaðir að mörkum, án þess að texti þjappist eða fari í nýja línu.
