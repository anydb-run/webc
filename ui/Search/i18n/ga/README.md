# Comhpháirt chuardaigh do phainéal ordaithe uileghabhach

Deilbhín cuardaigh cruinn gloine mhaol in éineacht le painéal scagtha pop-up, ag tacú le gearrghnéasanna méarchláir `/` agus `Cmd+K`, ag nuashonrú foinse sonraí an chuardaigh go huathoibríoch gan athnuachan nuair a athraítear an teanga, ag roghnú in airc/íochtar ar an méarchlár agus leagan amach coigeartaitheach don mhéarchlár bog ar ghléas soghluaiste.

## Príomhphointí nascachta

Oscail an painéal chun eolas a iontráil. Lódálann an comhpháirt an modúl liosta cuardaigh agus an sonraí ag an am céanna; le linn an fhanachta, taispeántar `Load`, agus is féidir iarracht eile a dhéanamh má theipeann. Nuair a roghnaítear torthaí, gheobhaidh `onPick(item)` an t-iontráil iomlán, agus cinneann an feidhmchlár conas nascleanúint a dhéanamh. Mura dteastaíonn uait an painéal a oscailt ach uair amháin, glaonn `searchOpen` agus sábháil an fheidhm dhúnaithe a thugann sé ar ais.

## Sampla úsáide

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Má thagann an sonraí ó dhicteoir an chomhpháirt, is féidir é a thosú go díreach laistigh de chomhfhreagairt an dicteora. Nuair a athraítear an teanga, glaonn `init` arís; úsáidfidh an painéal atá oscailte an liosta nua chun na torthaí a nuashonrú agus coinneoidh sé an téacs cuardaigh.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Nuair a dhúnfar an leathanach, glaonn `un_i18n()` ar dtús chun an fógraíocht sheachtrach a bhaint, agus ansin glaonn `unmount()` chun an painéal a dhúnadh agus na gearrghnéithe a scaoileadh.

## Paraiméadair agus aschur

- Glaonn `Search(dom, pop_dom, onPick?)` chun an cnaipe cuardaigh agus na gearrghnéithe a nascadh, agus tugann sé `[init, unmount]` ar ais. Úsáid `init(sourceGet)` chun an fheidhm lódála a shocrú nó a athrú.
- Onnmhairigh `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: osclaíonn sé an painéal cuardaigh go díreach agus tugann sé an fheidhm dhúnaithe ar ais.
- Glacann `sourceGet(lang, signal)` cód teanga agus comhartha cealaithe roghnach, agus tugann sé array iontrálacha ar ais nó Promise a réitíonn go dtí an t-array sin. Is é `[name, brief, href?]` gach iontráil: ainm, achoimre agus naisc roghnach, faoi seach. Mura bhfuil aon toradh ann, tugtar `[]` ar ais. Nuair a athraítear an teanga, nuair a athraítear foinse sonraí, nó nuair a dhúnfar an painéal, cuirtear stop leis na seanchomharthaí; ní chuirfidh torthaí déanach an liosta nua in áit.
- Glacann `onPick(item)` an t-iontráil iomlán a roghnaíodh; ní gá luach ar ais a thabhairt. Tar éis don chomhpháirt é a ghlaonadh, dúnfar an painéal láithreach.
