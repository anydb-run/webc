# Deimhniú Eitilte na hNéalra

Freumhaíonn an léiriú dinimiciúil aráin ar an gcárta le cúlra bán; tarraing an t-aerchlaí thíos chun an uafás a shamhlú a bhfuil an patrún céanna aige, coinnigh síos chun tine a dhéanamh. Nuair a bhuaitear an uafás céanna go leanúnach ar feadh 300 milliseconda, tógtar ceann amháin. Nuair a scaoileann tú, a bhogtú nó sprioc a athrú, sceabhann an chuid neamhlorgtha den bhrath sláinte ar ais. Ag an dara tógáil, roghnaíonn an uafás go randamach ceann amháin de na ceithre uafás eile chun suíomh a mhalartú. Lean an imill shólamh chun an phatrún bunaidh a shamhlú arís, agus nuair a bhíonn ceithre chuid tógtha go hiomlán, scriostar é. 25 soicind gach cluiche. Athraíonn an t-airim comhaireachta ó ghlas go buí, agus sa 5 soicind deiridh, athraíonn sé go dearg agus deardaíonn go héaglastach. Tar éis sprioc mhícheart a scriosadh, dearú a theip nó teorainn ama a shárú, taispeánann an cárta le cúlra bán "Níl an dearú tréite".Cliog "Cliceáil anseo le haghaidh claí an eile" chun ceist nua a fháil.

- Ar scáileán teipthe, is féidir dhá shné a úsáid chun samhlaíocht agus tine a dhéanamh ag an am céanna. Ar an mbord uirlis, úsáid an luch chun an t-aerchlaí a tharraingt, agus coinnigh F nó an cnaipe tine chun tine a dhéanamh.
- Maidir le ceist a fháil, an léiriú a dhíchódú nó fanacht le seachadta os cionn 8 soicind, cuirfear stop leis an oibríocht reatha. Níl ach cliceáil "Iarr arís" chun ceist nua a fháil. Ní athchuirfear oibríochtaí seachadta go huathoibríoch.
- Nuair a chailleatar fódú, stop sámpáil agus cruthaíocht. Nuair a bhfuil ar feidhmiú an fhuinneoga á fhiosrú, taispeáintear cnaipe tosaithe; tar éis fódú a fháil arís, leanfaidh sé go huathoibríoch. Leanfaidh an comhaireamh ar aghaidh; má sháraíodh an teorainn ama cheana, fanfaidh an leathanach ar an leathanach iarrtha arís nuair a fhilleann tú ar an leathanach.
- Tagann an tsagart aráin chun léiriú SVG dhéphrense a léiriú. Tosaíonn an patrún páirtíoch tráiprense laistigh den uafás ó uilleog randamach, ag timiú timpeall an aise choibhneasta ar feadh timpeallán iomlán, agus taispeáintear é i gciorcal. Rindreálfar an cluiche trí [Captcha3d](../Captcha3d); nuair a athraítear teanga, coimeádtaar an cheist reatha, an suíomh samhlaithe agus an fadtas.

## Ceangal

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- Returnaíonn `load(signal)` `[id, hint, field]`. Is 16 bhip é uimhir na ceiste, is SVG Blob é an leagan, agus is Uint8Array é sonraí an chluiche.
- Tugann `submit(id, commands, trace, signal)` `[PASS]` nó `[RETRY]`. Níl ceist nua ceangailte le freagairt theip. Cuirtear eisceachtaí líonra amach go díreach.
- Is bait amháin in aghaidh gach 50 milliseicind i `commands`. Is é an treo `[clás ionchuir, fad i milliseicindí, pointí samplála]`; áirítear gach pointe na milliseicindí ón seoladh, na comhordanáidí x/y coibheánacha don ghaibidil, agus comharqa briste. Ní taifeadtar an t-iomán ar fud an leathanaigh ach le linn ghníomhaíocht na ceiste reatha, agus níos lú ná 63 pointe. Mura bhfaightear aon imeacht gluaiseachta, bíonn an liosta pointí folamh.
- Glaop `unmount()` chun na héisteachtaí, na beochana, seoladh an leagan, agus na hiarrachtaí neamhiomláta a ghlanadh. Nuair a dhúnfar an fhuinneog pop-up, returnaítear false; nuair a rithcheann sé, returnaítear true.

Sa léirithe áitiúil, glaopar Wasm laistigh de Worker, oiriúnach chun na n-idiopail a thriail. Bain úsáid as [Captcha.api](../Captcha.api) chun fíorú ar an bhfreastalaí a dhéanamh.
