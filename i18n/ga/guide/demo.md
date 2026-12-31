# Treoirmaidir le léirithe a scríobh agus iad a dheascadh

Tá réamhamharc neamhspleách féin-choimeádach ag gach comhpháirt faoi `ui/<Comp>/demo/`, gan aon nasc réamhchabhraithe ón taobh cúl ná oiriúnú ilteangachais, chun deascadh neamhspleách agus fíoriú uathoibríoch brabhsálaí a éascú.

## 1. Caighdeáin léirithe a scríobh (`ui/<Comp>/demo/`)

- Aschuiríonn an comhad iontrála `demo/_.js` feidhm íon `(dom) => unmount`; ag an díshuiteáil, glanhann `$unRoot(wrap, [...])` an comhpháirt, fógraí `i18n` agus nóid DOM.
- Scríobhtar téacs an léirithe in `demo/i18n/zh/_.nt` agus úraítear é ar an toirt trí `$i18n` (ní cheadaítear sreanganna teanga nádúrtha a chódú go docht, ní cheadaítear `_.nt` an chomhpháirte féin a athúsáid go idirchomhpháirteach nuair nach bhfuil `demo/i18n/` ann).
- Ag leagan amach comhthimpeallachtaí ginearálta, tugtar tosaíocht d'athúsáid [ui/_demo](../../../ui/_demo/_.js) (m.sh. `DemoRow`, `DemoCol`, `DemoMsg`); scríobhtar stíleanna ar leith do léiriú an chomhpháirte in `demo/_.styl`, agus ní cheadaítear spásáil, cúlraí nó imeallacha le haghaidh léirithe a chur ar ais in `_.styl` an chomhpháirte féin.
- Ní cheadaítear `@import '../_.styl'` ná `@import` idir chomhpháirteanna a scríobh in `demo/_.styl`; tabhair isteach an comhpháirt atá le léiriú agus comhpháirteanna spleách trí `import` JS.
- Léirigh staid lárnach agus idirghníomhaíochtaí tipiciúla le sonraí macasamhlaithe, seachain eilimintí iomarcacha:
  - Ná haisscríobh ainm an chomhpháirte, míniú fada ná cnaipe malarta teanga 「中文 / English」 sa demo
  - Tá [I18n](../../../ui/I18n/) comhtháite cheana i mbarr an tsuímh léirithe; nuair a dheascar comhpháirt aonair le `bun dev <Comp>`, ceangailfidh [dev.js](../../../pkg/cli/src/cmd/dev.js) malartaitheoir teanga uilechumhachtach sa chúinne uachtarach ar dheis go huathoibríoch
  - Trigítear comhpháirteanna pop-up modálaigh (m.sh. [Box](../../../ui/Box/)) trí chliceáil ar chnaipe; ná hoscail iad go huathoibríoch ag an gceangal, mar gheall go gcuirfeadh siad bac ar an leathanach iomlán

## 2. Orduithe deascála áitiúil

- Seol réamhamharc suímh léirithe an leabharlainn iomláin (athdhéanfar innéacs agus déanfar úrú teirmeach go huathoibríoch nuair a chuirtear comhpháirteanna `ui/` nua leis nó nuair a athraítear iad):

```sh
bun dev
```

- Seol réamhamharc scartha do chomhpháirt aonair (tacaíonn sé le HMR agus le hathnuacháin teirmeacha eintitis):

```sh
bun dev Copy
```

- Roinne `http://127.0.0.1:3000` go haonfhoirmeach trí bhrabhsálaí (úsáid `127.0.0.1` seachas `localhost`).

## 3. Liosta fíoraithe brabhsálaí

- Seiceáil nach bhfuil 4xx/5xx ná eisceachtaí scripte sa chonsól ná sna hiarrataí líonra.
- Ní bheidh aon scrollbharra chothrománach ag sáruithe ar an ngréasán (`1280x800`) ná ar an bhfón póca (`390x844`).
- Nuair a athraítear teanga (m.sh. Síonais / Béarla / Seapáinis / Araibis RTL), úraítear teidil, cnaipeanna agus téacs stádais an léirithe ar an toirt go comhsintíonta.
- Feidhmíonn cluaisíní, roghanna íosluchta, oscailt/dún pop-up le Esc/masc, aiseolas cóipeála, scagadh cuardaigh agus nascleanúint méarchláir go ceart.
- Tá imeallacha liostaí cártaí, boscaí ionchuir, boscaí cód agus cnaipeanna deilbhíní comhghleata, gan téacs brúite nó roinnte go míchéim.
