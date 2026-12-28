# Léigh Markdown i bhfuinneog phop-up

Rith `webc add BoxMd` chun comhaontuithe úsáideora, cáipéisí cúnta agus leathanaigh eolais a thaispeáint. Nuair a ghlaontar é, cuir seoladh an chomhaid Markdown isteach.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` athúsáideann [Box](https://webc.site/zh/ui/Box) agus [Md](https://webc.site/zh/ui/Md). Go réamhshocraithe, ceanglaíonn sé ag bun-nód an leathanaigh; nuair a dhúnfar é, athchóraítear an fócas bunaidh, agus tugann `await BoxMd(url)` `false` ar ais. Níl an fhuinneog pop-up ann ach le haghaidh léitheoireachta; ní chuirtear taifead comhaontaithe isteach nuair a dhúnfar í.

- Úsáideann an comhpháirt iarratas `GET` chun seoladh an cháipéis a fháil; má éiríonn leis an bhfreastalaí, seoltar an téacs Markdown ar ais go díreach. Léann an comhpháirt an comhábhar trí `Response.text()`, agus má tharlaíonn fadhb líonra nó freagra neamh-2xx, taispeántar cnaipe athdhéanaimh.
- Athraítear `$LANG` sa seoladh go dtí an teanga reatha, mar shampla `/legal/zh/terms.md`. Nuair a athraítear an teanga laistigh den fhuinneog pop-up, luchtófar arís agus cuirfear stop leis an iarratas sean.
- Taispeántar an teideal leibhéal 1 ón gcéad líne den cháipéis os cionn an phríomhábhair. Úsáidtear treoraíl an cháipéis mar bhunús do naisc choibhneasta agus do íomhánna.
- Ní sháraíonn an fhuinneog pop-up 76% de airde an fhráma taispeána, agus ní sháraíonn limistéar scrollaithe an phríomhábhair 68%. Má tá an cháipéis gairid, chrapaítear í de réir an ábhair; má tá sí fada, scrollaítear í trí bharra scrollaithe fíorúil [Scroll](https://webc.site/zh/ui/Scroll), agus tacaítear le tarraingt, rothar scrollaithe agus teagmháil.
- Nuair a osclaítear an fhuinneog pop-up, taispeántar [Load](https://webc.site/zh/ui/Load) láithreach, agus déantar iarratas ar an gcáipéis agus na comhpháirteanna léirithe agus scrollaithe a luchtú de réir mar is gá. Má theipeann ar an luchtú, is féidir iarratas a dhéanamh arís. Nuair a bhrúitear `Esc`, ní dhúnfar ach an fhuinneog pop-up is airde. Má theastaíonn dúnadh láimhe, úsáid an aschur ainmnithe `mdDialog(url, dom?)`, a thugann `[result, close]` ar ais. Glaonn `close()` chun an fhuinneog pop-up a dhúnadh, agus `await result` chun fanacht go dtí go mbeidh an fhuinneog pop-up críochnaithe.
