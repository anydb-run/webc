# Navîgasyona taban bi xuyangiya xweşandî

[Tab](https://webc.site/zh/ui/Tab) û [TabLine](https://webc.site/zh/ui/TabLine) ev rewşa hilbijartinê û çalakiyên klavyeyê bi hev re parve dikin. Dema tenê navîgasyona taban hewce be, rasterast dikare were bikaranîn.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Roj'], ['week', 'Hefte']],
  'day',
  (value, keyboard) => show(value)
)
```

- Her hêman bi rêzê nirx, nîşan û `render(button, label)`-a vebijarkî dihewîne. Vegerandina renderê dikare fonksiyoneke paqijkirinê vegerîne.
- Tîrên çep û rast bi qeraxê diguherînin; `Home` û `End` hêmana yekem û dawî hilbijêrin. Bişkojkên taban `.TabBtn` bi kar tînin, û dema hilbijêrî `.A` lê zêde dibe.
- `setVal(value, false)` dema guhertinê parametreya çaremîn `onChange(value, keyboard)` nayê xebitandin. Parametreya pêncemîn `onSelect(value, index, previous)` ji bo hevahengkirina dîtinê ya derve tê bikaranîn; di destpêkê û guhertinên bêdeng de jî tê xebitandin. Di bangkirina yekem de, indeksa hêmana berê -1 e.
- Bi `setLabels(labels)` nîşanan li cihê xwe nûve bikin; dema rakirinê `unmount()` bang bikin

## Parametre û derxistin

- `TabBase(dom, item_li, active_val, onChange, onSelect)` `{ nav, setVal, setLabels, unmount }` vedigire. `item_li` her hênek `[value, label = '', render?]` e, `render(button, label)` dikare fonksiyoneke paqijkirinê vegerîne. Dema `active_val` tune be, hêma yekem tê hilbijartin.
- `onChange(value, keyboard)` dema bikarhêner diguherîne tê xebitandin, `keyboard` nîşan dide ku guhertin bi klavyeyê hatiye kirin. `onSelect(value, index, previous)` piştî destpêkirinê, guhertina bikarhêner û guhertina bêdeng tê xebitandin, indeksa hêma ya berî destpêkirinê -1 e.
- `setVal(value, notify = true, keyboard = false)` nirxa hilbijartî nû dike, dema `notify` derewa be `onChange` nayê gazîkirin. `setLabels(label_li)` li gorî indeksan nivîsên etîketan nû dike, hêmanên nayên peyda kirin wekî berê dimînin.
