# Comhpháirt malartaithe clibeanna (tacaíonn le cúinne coinnéireach gan bhearna agus le muintin)

Comhpháirt bharra chlibeanna ilardáin, a thacaíonn le malartú nascleanúna amháin, le clibeanna dinimiciúla feidhmeacha agus le radharc clibeanna gan bhearna le painéil ábhair.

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
- `item_li`：eagarthóir cumraíochta táib `[[val, label, renderPanel?], ...]`, áit a thacaíonn `label` le sream nó feidhm
- `active_val`：luach bhunmhaí an eilimh roghnaithe
- `onChange(val)`：comhairle nuair a athraíonn an t-eileamh roghnaithe
- `store_key`：eochair phaimpseachta áitiúil `localStorage` roghnach
- `[setVal, setLabels, unmount]` a thilleadh: feidhm ghníomhach malartaithe, feidhm nuashonraithe teacsa lipéid ar an áit agus feidhm glantacháin
