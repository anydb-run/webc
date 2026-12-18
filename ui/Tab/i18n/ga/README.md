# Comhpháirt malartaithe clibeanna (tacaíonn le cúinne coinnéireach gan bhearna agus le muintin)

Comhpháirt barra cluaisíní ilardáin, a thacaíonn le hathrú glan nascleanúna, le léiriú cluaisíní saincheaptha agus le radharc cluaisíní gan bhriseadh a bhfuil cearnóga isteacha agus painéil ábhair iontu.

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
- Tugann `[setVal, setLabels, unmount]` ar ais: feidhm chun aistriú go gníomhach, feidhm chun téacs an chlaISÍN a nuashonrú de réir suímh `setLabels([label, ...])` agus feidhm glantacháin.
