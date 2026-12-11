# Treoir maidir le léirithe a scríobh agus a dheascadh

Tá réamhamharc neamhspleách féinchuimsithe ag gach comhpháirt faoi `ui/<Comp>/demo/`, gan aon naisc phré-chabhlaithe ar an gceann cúlacha ná oiriúnú ilteangach, rud a fhágann gur éasca iad a dheascadh go neamhspleách agus a ghlac de réir uathoibrithe brabhsálaigh.

## 1. Caighdeáin scríbhneoireachta léirithe (`ui/<Comp>/demo/`)

- Aschuiríonn an comhad iontrála `demo/_.js` feidhm íon `(dom) => unmount`; agus an comhpháirt á dhíshuiteáil, úsáidtear `$un([...], () => $rm(dom, wrap))` chun an comhpháirt, fo-scríobhtha `i18n` agus nóid DOM a ghlanadh.
- Scríobhtar téacs an léirithe in `demo/i18n/zh/_.nt` agus úraítear é in áit trí `$i18n` (ní cheadaítear sreanganna teanga nádúrtha a chódú go docht, ná athúsáid thar theorainneacha de `_.nt` an chomhpháirt féin nuair nach bhfuil `demo/i18n/` ann).
- Tugtar tosaíocht d'athúsáid [ui/_demo](../../ui/_demo/_.js) do leagan amach coitianta comhthimpeallachtaí (mar shampla `DemoRow`, `DemoCol`, `DemoMsg`); scríobhtar stíleanna ar leith do léiriú an chomhpháirt in `demo/_.styl`, agus ní cheadaítear spásáil, cúlra nó fráma atá le húsáid chun críoch láithreála a chur ar ais in `_.styl` an chomhpháirt féin.
- Ní cheadaítear `@import '../_.styl'` ná `@import` idir chomhpháirteanna a scríobh in `demo/_.styl`; tabhairtear an comhpháirt atá le léiriú agus comhpháirteanna spleách isteach trí `import` JS.
- Úsáidtear sonraí ionsamhlaithe chun staidí núicléacha agus idirghníomhaíochtaí tipiciúla a léiriú, agus seachnaítear eilimintí atá iomarcacha nó inmhianaithe:
  - Ná hathscríobh ainmneacha comhpháirt, réamhrá fada ná cnaipe aistrithe teanga «Sínis / Béarla» sa demo
  - Tá [I18n](../../ui/I18n/) comhtháite cheana féin i mbarrbharra an láithreáin léirithe; agus comhpháirt aonair á dheascadh le `bun dev <Comp>`, ceanglaíonn [dev.js](../../pkg/cli/src/cmd/dev.js) malartaitheoir teanga uileghléasach ar an gcearnóg dheas thuas go huathoibríoch
  - De ghnáth, cruthaítear comhpháirteanna pop-up módail (mar shampla [Box](../../ui/Box/)) trí chnaipe a chliceáil; ná hoscail iad go huathoibríoch agus iad á gceangal, mar go gcurfaidh siad bac ar an leathanach ar fad

## 2. Orduithe deascáil áitiúil

- Tosaigh réamhamharc an láithreáin léirithe iomláin (nuair a chuirtear comhpháirteanna nua le `ui/` nó a n-athraítear iad, déanfar an t-innéacs a athdhéanamh agus úrú teirmeach go huathoibríoch):

```sh
bun dev
```

- Tosaigh réamhamharc neamhspleách do chomhpháirt aonair (tacaíonn sé le HMR agus le hathnuachan teirmeach eintitis):

```sh
bun dev Copy
```

- Rochtaigh `http://127.0.0.1:3000` i mbrabhsálaí (úsáid `127.0.0.1` seachas `localhost`).

## 3. Liosta glactha brabhsálaí

- Seiceáil nach bhfuil earráidí 4xx/5xx ná eisceachtaí scripte sa chomhadlann ná sna hiarrataí líonra.
- Níor cheart aibhsith cothrománach ná sárú a bheith ann ar an déasca (`1280x800`) ná ar an ngléas soghluaiste (`390x844`).
- Agus teangacha éagsúla á n-athrú (mar shampla Síois / Béarla / Seapáinis / Araibis RTL), ní mór teidil, cnaipeanna agus téacs stádais an léirithe a úrú go comhuaineach in áit.
- Ba cheart go n-oibreoidh cluaisíní, roghnúcháin dílis, oscailt pop-up agus dúnta Esc/scriú, aiseolas cóipeála, scagaire cuardaigh agus nascleanúint méarchláir go ceart.
- Ba cheart go mbeidh imeallacha liostaí cártaí, boscaí ionchuir, boscaí cód agus cnaipeanna deilbhíní comhoiriúnaithe, gan téacs a bhrú nó a mhalartú ar línte nua.
