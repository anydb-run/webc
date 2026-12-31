# Stiùireadh air sgrìobhadh is saidhneachadh demo

Tha gach co-phàirt a' cumail ro-shealladh neo-eisimeach fhèin fo `ui/<Comp>/demo/`, gun slighe cùil roimhe is le ioma-chànanachd, gus a dhèanamh furasta airson saidhneachadh neo-eisimeach is dearbhadh fèin-ghiùlain sa bhrabhsair.

## 1. Òrdughan sgrìobhadh demo (`ui/<Comp>/demo/`)

- Bidh am faidhle-ionnsaigh `demo/_.js` a' toirt a-mach gnìomh glan `(dom) => unmount`; nuair a thathar a' toirt air falbh, thathar a' glanadh a' chom-pàirt, an cur-sgrìobhaidh `i18n` is na h-nòd DOM le `$unRoot(wrap, [...])`.
- Sgrìobhaidhear teacsa demo ann an `demo/i18n/zh/_.nt` agus thathar a' ùrachadh aig a' chùl le `$i18n` (is e dìon a th' ann sreangan cànain nàdarra a chur a-steach gu cruth-chnàmhach, is chan fhaighear an `_.nt` den phrìomh cho-phàirt a chleachdadh thar-chromaidh nuair nach eil `demo/i18n/` ann).
- Airson leaghadh coitcheann, thig [ui/_demo](../../../ui/_demo/_.js) (mar `DemoRow`, `DemoCol`, `DemoMsg`) an toiseach; sgrìobhaidhear stoidhle sònraichte demo co-phàirt ann an `demo/_.styl`, is is e dìon a th' ann spàs, cùl-fhèin no frèam a chur air ais sa `_.styl` aig a' chom-pàirt fhèin.
- Is e dìon a th' ann `@import '../_.styl'` no `@import` eadar co-phàirtean a sgrìobhadh ann an `demo/_.styl`; thairg an co-phàirt ris a' chleachdadh is na co-phàirtean eisimeil tro `import` JS.
- Cleachd dàta samhaltach gus staid chumhachdach is eadar-gnìomhan cumanta a thaisbeanadh, is seachn eileamaidean inntinn:
  - Na sgrìobh ainm na co-phàirt, mìneachadh fada no putain sgaoilidh cànain 「中文 / English」 a-rithist sa demo
  - Tha [I18n](../../../ui/I18n/) air a chumhachdach ann an ùine an ìomhaigh; nuair a thathar a' cur air falbh co-phàirt aon `bun dev <Comp>`, bidh [dev.js](../../../pkg/cli/src/cmd/dev.js) a' còcaireachd sgaoilidheair cànain chumhachdach san oisean gu h-àrd
  - Bidh co-phàirtean modal (mar [Box](../../../ui/Box/)) air an cur an gnìomh le briogadh putain; na dèan iad a' fosgladh gu fèin-ghluasd nuair a thathar a' còcaireachd gus an duilleag gu lèir a sgàineadh

## 2. Oraid airson saidhneachadh ionadail

- Tòisich ro-shealladh ìomhaigh an earrainn gu lèir (nuair a chuireas tu no atharraich co-phàirtean is teirmean `ui/`, bidh an clàr-innse agus an ùrachadh teth a' togail fhèin):

```sh
bun dev
```

- Tòisich ro-shealladh earrachaidh aon cho-phàirt (le taic HMR agus ùrachadh teth teirmean):

```sh
bun dev Copy
```

- Bidh am brabhsair a' coimhead air `http://127.0.0.1:3000` ann an aon dhòigh (cleachd `127.0.0.1` seach `localhost`).

## 3. Liosta dearbhaidh brabhsair

- Dearbhaich gu bheil an consol is na tagradh lìonaidh gun 4xx/5xx no mì-reul sgrìobhte.
- Chan eil tarraing-taobhach thar-thoraidh air a' bhogsa-dheas (`1280x800`) no a' bhogsa-lùb (`390x844`).
- Nuair a nì thu atharrachadh cànain eile (mar Chiùinis / Béurla / Iapanais / Arabais RTL), bidh tìotalan, putanan is teacsa staid an taisbeanaidh a' ùrachadh gu sìoroinn aig an àite.
- Faodaidh tu tab, tagradh sìos, fosgladh modal, dùnadh le Esc/sgàil, freagairt a' chopaidh, sgrùdadh is seòladh meacaidh a chur an gnìomh gu h-àbhaisteach.
- Bidh liosta cairt, crìoch-rèidh, crìoch-còd is putanan icon a' co-fhreagairt a chèile, gun earrachadh no ath-rèidheachd teacsa.
