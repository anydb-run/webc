# Nascleanúint cluaisíní le cuma shaincheaptha

Roinnfidh [Tab](https://webc.site/zh/ui/Tab) agus [TabLine](https://webc.site/zh/ui/TabLine) an staid roghnaithe agus na hoibríochtaí méarchláir seo. Is féidir iad a úsáid go díreach nuair nach dteastaíonn ach nascleanúint cluaisíní.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'lá'], ['week', 'seachtain']],
  'day',
  (value, keyboard) => show(value)
)
```

- Is iad gach mír, in ord: luach, lipéad, agus `render(button, label)` roghnach. Is féidir leis an aisghairm rindreála feidhm ghlanta a chur ar ais.
- Rothlaíonn na heochracha saighde ar chlé agus ar dheis tríd; roghnaíonn `Home` agus `End` an chéad cheann agus an ceann deireanach. Úsáideann na cnaipí cluaisín `.TabBtn`, agus nuair a roghnaítear iad, cuirtear `.A` leis.
- Nuair a dhéantar `setVal(value, false)` a chomhshó, ní spreagtar an ceathrú paraiméadar `onChange(value, keyboard)`. Úsáidtear an cúigiú paraiméadar `onSelect(value, index, previous)` chun an t-amharc seachtrach a shioncronú, agus feidhmíonn sé freisin le linn tosaithe agus chomhshó chiúine. Is é -1 innéacs na míre roimhe seo ar an gcéad ghlao.
- Úsáid `setLabels(labels)` chun lipéid a nuashonrú in áit, agus glaoigh ar `unmount()` agus é á dhíshuiteáil.

## Paraiméadair agus onnmhairí

- `TabBase(dom, item_li, active_val, onChange, onSelect)` fillteann `{ nav, setVal, setLabels, unmount }`. Is ionann gach eileama de `item_li` agus `[value, label = '', render?]`; is féidir le `render(button, label)` feidhm glanaithe a fhilleadh. Nuair nach bhfuil `active_val` ann, roghnaítear an chéad eileama.
- `onChange(value, keyboard)` gineann nuair a dhéanann an t-úsáideoir athrú, agus cíníonn `keyboard` go ndéantar an t-athrú ar an méid. Gineann `onSelect(value, index, previous)` tar éis tosaithe, tar éis athruithe ag an t-úsáideoir, agus tar éis athruithe ciúin; le linn an tosaigh, is -1 táscaí na h-eilimhe roimhe.
- `setVal(value, notify = true, keyboard = false)` nuashonraíonn an luach roghnaithe, agus nuair atá `notify` bréagach, ní gairtear `onChange`. Nuashonraíonn `setLabels(label_li)` téacs na liopaí de réir a táscaí; fanann na réadaí nach soláthraítear mar atá siad.
