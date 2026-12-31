# Navigacion me etiketa me pamje të personalizueshme

[Tab](https://webc.site/zh/ui/Tab) dhe [TabLine](https://webc.site/zh/ui/TabLine) ndajnë të njëjtën gjendje përzgjedhjeje dhe veprimet me tastierë. Mund t'i përdorni drejtpërdrejt kur ju duhet vetëm navigimi me etiketa.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Ditë'], ['week', 'Javë']],
  'day',
  (value, keyboard) => show(value)
)
```

- Secili element është me radhë vlera, etiketa dhe `render(button, label)` opsionale. Funksioni kthimor i renderimit mund të kthejë një funksion pastrimi.
- Tastet e shigjetave majtas-djathtas kalojnë në mënyrë ciklike; `Home` dhe `End` përzgjedhin të parin dhe të fundit. Butonat e etiketave përdorin `.TabBtn` dhe kur përzgjidhen shtojnë `.A`.
- `setVal(value, false)` gjatë ndërrimit nuk aktivizon parametrin e katërt `onChange(value, keyboard)`. Parametri i pestë `onSelect(value, index, previous)` shërben për të sinkronizuar pamjen e jashtme dhe ekzekutohet edhe gjatë inicializimit dhe ndërrimeve të heshtura. Indeksi i elementit të mëparshëm gjatë thirrjes së parë është -1.
- Përdorni `setLabels(labels)` për të përditësuar etiketat në vend; gjatë çmontimit thirrni `unmount()`.

## Parametrat dhe eksportet

- `TabBase(dom, item_li, active_val, onChange, onSelect)` kthen `{ nav, setVal, setLabels, unmount }`. Secili element i `item_li` është `[value, label = '', render?]`; `render(button, label)` mund të kthejë një funksion pastrimi. Kur `active_val` nuk ekziston, përzgjidhet elementi i parë.
- `onChange(value, keyboard)` aktivizohet kur përdoruesi ndërron përzgjedhjen; `keyboard` tregon se ndërrimi bëhet me tastierë. `onSelect(value, index, previous)` aktivizohet pas inicializimit, ndërrimit nga përdoruesi dhe ndërrimit të heshtur; gjatë inicializimit indeksi i elementit të mëparshëm është -1.
- `setVal(value, notify = true, keyboard = false)` përditëson vlerën e përzgjedhur; kur `notify` është e rreme, `onChange` nuk thirret. `setLabels(label_li)` përditëson tekstin e etiketave sipas indeksit; elementet që nuk jepen mbeten siç ishin.
