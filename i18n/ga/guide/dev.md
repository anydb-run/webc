# Próiseas Forbartha Comhpháirteanna

Ailtireacht cheithre leibhéal comhpháirteanna in-athúsáidte agus timthriall forbartha dúnta.

## 1. Sraitheáil agus in-athúsáid cód choiteanna

- Leibhéal bunphrimití an ardáin [pkg/](../../../pkg/): stóráiltear an comhdháithitheoir, bunphrimití an r-phointe agus uirlisí tógála anseo; ní scríobhtar téama amhairc ná loighic ghnó anseo.
- Leibhéal uirlisí JS glan (`ui/<name>/`, ainmniú camelCase, mar shampla [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): stóráiltear anseo iompraíochtaí JS glana agus loighic uirlisí in-athúsáidte thar chomhpháirteanna; níl `_.styl` ná `demo/` ann, agus féadtar é a úsáid mar mhodúl céadchlúireach le `webc add` nó a allmhairiú mar chomhad CDN aonaidiúil; roinntear é ar an stáisiún taispeána de réir úsáide i gcatagóirí ar nós "scripteanna glana" nó "iarratais agus rútaireacht".
- Leibhéal comhpháirteanna bunstíle (`style`, ainmniú PascalCase): mar shampla [Lg](../../../ui/Lg/) (teachtaireacht dhearadh agus ábhar gloine), [Bg](../../../ui/Bg/) (cúlra gan chiseal don chainbhás), [Btn](../../../ui/Btn/) (córas aontaithe cnaipe), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); ní dhíoltar aon JS ó `_.js`, níl ann ach allmhairiú fo-iarmhairtí dá `_.styl` féin agus de chomhpháirteanna bunstíle.
- Leibhéal comhpháirteanna idirghníomhaíochta agus ábhair (`ui`, ainmniú PascalCase): athúsáideann sé comhpháirteanna bunstíle agus modúl uirlisí JS glana; díoltar comhéadain feidhmeanna glana le haghaidh naisc agus filleann sé láimhseáil dí-naisc nó tacar rialaithe (nuair atá il-láimhseáil ann, cuirtear `unmount` sa deireadh; 4 eilimint nó níos mó a fhilleann ar réad ainmnithe).
- Leibhéal comhthógála an stáisiúin taispeána [site/](../../../site/): coinnítear socrú na leathanaigh [site.nt](../../../site/site.nt), scéil Pug agus scripteanna iontrála; síoltar gach idirghníomhaíocht ghinearálta, bunphrimití agus leagan amach síos go `ui/` nó `pkg/`.
- Leagan amach taispeána comhroinnte [ui/_demo/](../../../ui/_demo/): úsáidtear an leathlann le réamhshuite `_` chun feidhmeanna gineadh sonraí samplacha agus stíleanna leagain amhach choiteanna a athúsáid do `demo/` na gcomhpháirteanna (mar shampla `.DemoRow`, `.DemoCol`, `.DemoMsg`); déanann an próiseas comhchlárúcháin agus dáileacháin neamhaird go huathoibríoch de leathlanna le réamhshuite íosghráda.

## 2. Scaffolding agus pleanáil leathlann

- Sula gcruthófar rud nua, féach ar na comhpháirteanna atá ann cheana in [ui/](../../../ui/) agus ar [treoir luathfhéachana comhpháirteanna](../../../skill/ls.md); cuir in-athúsáid nó síneadh ar chumais bhunúsacha atá in-úsáid ar dtús.
- Nuashonraíonn an scaffolding [grúpaí comhpháirteanna](../../../site/compGroup.js) go huathoibríoch. Cuirtear uirlisí camelCase isteach i `cat_js` agus comhpháirteanna PascalCase i `cat_ui`; féadfar `--cat` a úsáid chun grúpa atá ann cheana a shonrú. Rith `bun new motionCurve` ag bun an stórais chun comhpháirt scripta glain camelCase a chruthú. Ní ghineann an scaffolding ach `_.js` agus `i18n/zh/README.md`. Cuir feidhmeanna samplacha in áit agus deimhnigh allmhairiú neamhspleách agus glaoch in úsáideoir fíor faoi seach. Féadfar tagairt a dhéanamh do [ease](../../../ui/ease/) agus [textSegment](../../../ui/textSegment/).
- Úsáidtear ainmniú PascalCase do chomhpháirteanna a bhfuil stíl agus taispeántas acu; rith an t-ordú seo a leanas chun an leathlann iomlán a ghiniúint.

```sh
bun new Alert
```

- Conbhinsiún struchtúir an leathlann:
  - `ui/<Comp>/_.js`: príomhiontráil an chomhpháirt
  - `ui/<Comp>/_.styl`: stíl an chomhpháirt
  - `ui/<Comp>/demo/`: iontráil réamhamharc neamhspleách agus eintreachtais taispeána `demo/i18n/zh/_.nt` (déantar neamhaird de `dl`/`pub` agus `add` go huathoibríoch)
  - `ui/<Comp>/i18n/zh/_.nt`: eintreachtais Síneacha an chomhpháirt (cuir isteach an téacs a úsáideann an comhpháirt féin amháin)
  - `ui/<Comp>/i18n/zh/README.md`: doiciméadúchán Síneach an chomhpháirt
  - `ui/<Comp>/svg/`: deilbhíní SVG inúsáid ag an gcomhpháirt féin (cruthaítear de réir mar is gá)

## 3. Scríobh loighic an chomhpháirt (`ui/<Comp>/_.js`)

- Sula dtosaíonn an t-forbairt, léigh [riailí códaithe JS](../../../skill/js.md) (feidhmeanna glana gan `class`, feidhmeanna saigheada, tagairtí `const` a chomhcheangal, agus `_li` ag deireadh ainmneacha athróga liosta; nótaí sa Bhéarla).
- Iompaigh nóid, cuardaigh agus glanadh go haonfhoirmeach trí bhunphrimití a allmhairiú ó [dom](../../../ui/dom/) (`../dom/_.js`):
  - Coimeádáin agus lipéid: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Oibríochtaí agus cuardaigh: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eachtraí agus dí-naisc: `$on`, `$esc`, `$root`, `$un` (comhcheanglaíonn sé il-fheidhmeanna dí-naisc agus cinntíonn sé glanadh idéagach), `$unPush` (cruinníonn sé láimhseálacha roghnach dí-naisc den chineál feidhme amháin)
- Ní cheadaítear `document.createElement` a ghlaodh go díreach; nuair a ghlanann nó a chuireann tú in áit fo-nóid liosta dhinimiciúil, úsáid `$rm` nó `$clear` seachas `.textContent = ''`, chun a chinntiú go bhfuil an t-iompar comhionann i mbrabhsálaí agus i dtimpeallacht tástála gan chraiceann.
- Ní cheadaítear do chomhpháirteanna iarratais ghnó a sheoladh go díreach. Cuir comhéadain riachtanacha isteach de réir suímh in `init(load, submit)`; cuir aistrithe gné roghanna chéanna isteach uair amháin de réir suímh in `setXxx(a, b, c)` chun an tacar iomlán a chlárú agus a dhíchlárú. Soláthraíonn an taispeántas sonraí áitiúla; cuirtear aistrithe iarratais isteach ag an stáisiún fíor ar leith. Féach [treoir forbartha comhpháirteanna](../../../skill/webc.md) le haghaidh sampla iomláin.
- Comhpháirt a ghlacann liostaí nó clibeanna seachtracha: ní mór luchtóir `(lang) => ...` a thacaíocht, nó láimhseáil nuashonraithe in-situ ar nós `init(title, item_li)` a sholáthar. Nuashonraítear staid neamhspleách trí `setActive`, ag cinntiú athruithe comhuaineacha gan athnuachan ar athrú teanga agus ag coinníú staid idirghníomhaíochta an úsáideora (féach [Speiceálacha ilteangais agus doiciméadaithe](./i18n.md) ar son sonraí).
- Iosctar spleáchais idir chomhpháirteanna go díreach le bealaí coibhneasta (mar shampla `import '../Btn/_.js'` nó `import scrollHide from '../scrollHide/_.js'`). Réiteoidh [dl.js](../../../pkg/cli/src/cmd/dl.js) agus `webc add` na spleáchais trasghlacha go huathoibríoch.

## 4. Stíleanna agus deilbhíní a scríobh (`ui/<Comp>/_.styl`)

- Lean [Speiceálacha stíle agus dearaidh gan seams](./styl.md). Tabhair tosaíocht d'athúsáid tascanna athphuinge `Lg` agus ainmneacha rang `Btn`/`Badge`, agus cuir cosc ar `@import` idir chomhpháirteanna.

## 5. Léirithe agus doiciméadú neamhspleách a scríobh

- Féach [Treoir léirithe agus deighleachtú](./demo.md) le haghaidh speiceálacha léirithe; féach [Speiceálacha ilteangais agus doiciméadaithe](./i18n.md) le haghaidh speiceálacha eintitis agus README.

## 6. Tástáil agus glacadh amhairc

1. Cuir tástálacha aonaid don chomhpháirt nua leis in [ui.component.test.js](../../../test/ui.component.test.js); nuair a chuirtear nó a bhaintear comhaid as `ui/` nó nuair a athraítear spleáchais idir chomhpháirteanna, nuashonraigh [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) agus [cli.test.js](../../../test/cli.test.js) ag an am céanna.
2. Rith `bun test` chun iompar an chomhpháirt, tógáil in dhá chéim (`dl` -> `pub`), suiteáil spleáchais `add` agus tógáil an tsuímh taispeána a dheimhniú.
3. Rith `bun dev <Comp>` agus `bun dev`, oscail `http://127.0.0.1:3000` sa bhrabhsálaí agus seiceáil an leagan deisce (`1280x800`) agus an leagan soghluaiste (`390x844`).

## 7. Athbhreithniú agus aistriúchán ilteangach

- Athbhreithníodh cóid atáirgthe agus coinbhleachtaí ainmneacha rang i gcomparáid le [Speiceálacha cóid JS](../../../skill/js.md) agus [Speiceálacha stíle agus dearaidh gan seams](./styl.md).
- Tar éis an doiciméadú Sínis agus na heintitis a dheireantú, rith `bun run tran` chun leaganacha na dteangacha eile a ghiniúint go comhuaineach.
