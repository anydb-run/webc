# Comhpháirt malartaithe clibeanna (tacaíonn le cúinne coinnéireach gan bhearna agus le muintin)

Comhpháirt barra cluaisíní ilardáin, a thacaíonn le hathrú glan nascleanúna, le léiriú cluaisíní saincheaptha agus le radharc cluaisíní gan bhriseadh a bhfuil cearnóga isteacha agus painéil ábhair iontu.

Nuair nach mbeadh de dhíth ach barra clibeanna gairid le híosfhostaí, bain úsáid as [TabLine](https://webc.site/zh/ui/TabLine). Comhroinntíonn an dá cheann an staid roghnaithe agus na hoibríochtaí méarchláir. Déanann na heochracha treo ar chlé agus ar dheis casadh cearclach, agus iompaíonn `Home` agus `End` go dtí an chéad cheann agus go dtí an ceann deireanach.

## Príomhphointí nascaithe

Soláthraíonn gach mír luach agus clib ar a laghad. Nuair a bhíonn ábhar saincheaptha de dhíth, cuir `renderPanel(panel)` agus `labelRender(button)` isteach freisin. Spreagann `setVal(value)` an `onChange(value)` go huathoibríoch nuair a athraíonn an luach; chun an t-idirphlean a shioncronú amháin, úsáid `setVal(value, false)`. Glaoch ar `unmount()` nuair a dhíshuiteáiltear an comhal.

## Sampla úsáide

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Na paraiméid agus an luach filleadh

- `dom`：an nód ósta le cur
- `item_li`: tairiseán cumraíochta cluaisíní `[[val, label, renderPanel?, labelRender?], ...]`, áit a bhfuil `label` mar shreang i gcónaí, agus a bhfuil `labelRender(btn)` chun ábhar saincheaptha a mhonta laistigh den chnaipe.
- `active_val`：luach bhunmhaí an eilimh roghnaithe
- `onChange(val)`：comhairle nuair a athraíonn an t-eileamh roghnaithe
- `store_key`：eochair phaimpseachta áitiúil `localStorage` roghnach
- Is é `false` an luach réamhshocraithe don tseisearad `lazy`. Nuair a chuirtear `true` isteach, ní ríochtaítear `renderPanel` ach an chéad uair a roghnaítear gach painéal; nuair a dhéantar athrú agus a dtaghtar ar ais, coinneofar an t-ábhar a chuirtear isteach cheana féin. Nuair a bhíonn luchtú asioncronach de dhíth, féadfaidh an chúlghaird den phainéal feidhm ghlanaithe [lazyMount](../lazyMount/) a thabhairt ar ais go díreach.
- Tugann `[setVal, setLabels, unmount]` ar ais: feidhm chun aistriú go gníomhach, feidhm chun téacs an chlaISÍN a nuashonrú de réir suímh `setLabels([label, ...])` agus feidhm glantacháin.
