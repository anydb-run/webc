# Luchtaigh an foclóir de réir mar is gá; nuashonraigh na comhpháirteanna in situ ar athrú teanga

Glacann comhpháirteanna fógraíocht ón teanga trí `$i18n`. Roinneann roinnt comhpháirteanna an teanga reatha, agus comhthráthaítear cluaisíní den bhunfhoinse trí `BroadcastChannel`. Nuair a bhíonn cnaipe roghnúcháin teanga de dhíth, bain úsáid as in éineacht le [I18n](../../../I18n/i18n/zh/README.md).

## Athraigh an teanga

Déantar suíomhanna WebC agus réamhamharcanna neamhspleácha a thosú go huathoibríoch. Nuair a chuirfidh tú feidhmchlár le chéile duit féin, socraigh liosta na dteangacha agus an teanga fhoinse sula n-aisíocfaidh tú na comhpháirteanna. Má fhaightear an tríú paraiméadar ar lár, déanfaidh `init` an teanga thosaigh a bhrath go huathoibríoch.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Nuair a dhúnfar an feidhmchlár, glaoigh ar `un()` ar dtús chun do phóstaí féin a chur de, agus ansin glaoigh ar `unLang()` chun an cainéal idir cluaisíní a dhúnadh, an taisceadh a ghlanadh agus nascadh an fhoclóra a stopadh. Tar éis tosú arís, ní dhúnfaidh an seanchonair ghlanadh an sampla nua.
- `init(lang_li, source, initial?)`: socraigh liosta na dteangacha inrochtana agus an teanga fhoinse; má fhaightear `initial` ar lár, déantar brath uathoibríoch, agus tugtar an fheidhm ghlanadh ar ais. Má ghlaofar gan pharaiméadair, stopfar an faireachán, dúnfar an cainéal agus folófar an taisceadh.
- Is í `LANG` an teanga reatha agus is í `LANG_LI` liosta na dteangacha inrochtana.
- Déanann `langDetect(lang_li, source, candidate?)` an teanga shonraithe, stóráil áitiúil agus roghanna an bhrabhsálaí a mheaitseáil i gceannas; sa deireadh, fill ar an teanga fhoinse nó ar an gcéad eintreas sa liosta.
- Má bhíonn teanga ann cheana, glaoigh `onLang(fn)` ar an bhfeidhm uair amháin láithreach. Nuair a dhíshuiteáiltear, glaoigh ar an `un()` a thugtar ar ais.
- Nuashonraíonn `setLang(code)` an teanga reatha agus fógraíonn do na fógróirí. Ní dhéanfar athnuashonrú má shocraítear an teanga chéanna arís.

## Téacs comhpháirteanna

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

Caithfidh comhthéacsóir WebC próiseáil a dhéanamh ar `$i18n`. Freagraíonn paraiméadair an gcomhfhreagairt do eochracha `_.nt` i dteanga fhoinse an chomhpháirt. Nuair a dhíshuiteáiltear, glaoigh ar `un()`. I rith na feidhmiúcháin, déantar neamhaird d'iarrachtaí seanaithe a thugtar ar ais roimh athrú teanga nó tar éis díshuiteála. Má theipeann ar an iarracht reatha, coinnítear an téacs a léiríodh cheana, cuirtear an earráid amach ar an gconsól, agus scriostar an taisceadh teipthe. Is féidir an teanga sin a iarradh arís nuair a luchtaítear í arís. Tá comhpháirteanna a shuiteáiltear go díreach nó a allmhairítear ó CDN comhthéacsaithe cheana féin.

## Modhanna luchtaithe

- Bain úsáid as `setPacks(prefix, hash_li)` do shuíomh iomlán; baineann ord `hash_li` le liosta na dteangacha. Cláraíonn `setProdLoad(load)` luchtaitheoir saincheaptha; tugann `load(code)` Promise ar ais, a fhuaslaítear ina dhé-éite aonair de réir uimhir an chomhpháirt, le hairteagalacha gach comhpháirt ordaithe de réir ord an chomhthéacsaithe. Má chláraítear arís, folófar an taisceadh phacáistí teanga don suíomh iomlán.
- Roamluchtaíonn `langWait(code)` pacáiste teanga an tsuímh iomláin. Léann sé an taisceadh de réir toradh meaitseála teanga; má theipeann ar an luchtú, scoiltear earráid. I mód forbartha, allmhairíonn tú `devWait(comp_key, code)` ó `$i18n/dev.js` chun foclóir aon chomhpháirt a roamluchtaíocht.
- Fógraíonn `i18nReg(comp_id, apply)` foclóir an tsuímh iomláin, fógraíonn `i18nComp(meta_url, source, lang_li, base_rel, apply)` foclóir comhpháirt neamhspleácha, agus fógraíonn `i18nDemo(source, lang_li, prefix, hash_li, apply)` foclóir léirithe ar líne. Tugann an trí fheidhm feidhm ghlanadh ar ais, agus glacann `apply` le hairt eintreas nó réimse a bhaineann leis an gcomhpháirt.
- Eascraíonn `@webc.site/ui/$i18n/dev.js` freisin `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` agus `devWatch(path, refresh = i18nDevDrop)`. Tugann `devWatch` feidhm stoptha ar ais, agus dúnann sé sruth na n-imeachtaí go huathoibríoch nuair a fholófar an leathanach. Úsáideann buncheód na gcomhpháirteanna `$i18n` go haonfhoirmeach; roghnaíonn an comhthéacsóir forbartha an pointe iontrála forbartha go huathoibríoch, agus ní bhíonn loighic nuashonraithe teirmeach i leagan na n-íoslódáilte ná i leagan CDN.
