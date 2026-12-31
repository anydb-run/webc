# Usafiri wa Lebo wenye Muonekano Unayoweza Kubinafsishwa

[Tab](https://webc.site/zh/ui/Tab) na [TabLine](https://webc.site/zh/ui/TabLine) hutumia mfumo huu wa hali ya kuchaguliwa na uendeshaji wa kibodi. Unapohitaji usafiri wa lebo tu, unaweza kuutumia moja kwa moja.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Siku'], ['week', 'Wiki']],
  'day',
  (value, keyboard) => show(value)
)
```

- Kila kipengele kwa mpangilio ni thamani, lebo na, kwa hiari, `render(button, label)`. Kazi ya kurudisha ya uchoraji inaweza kurejesha kazi ya usafishaji.
- Bado za kushoto na kulia hubadilisha kwa mzunguko, huku `Home` na `End` zikichagua kipengele cha mwanzo na cha mwisho. Vitufe vya lebo hutumia `.TabBtn`, na vinapochaguliwa hupewa `.A`.
- `setVal(value, false)` haizindui parameta ya nne `onChange(value, keyboard)` inapobadilisha. Parameta ya tano `onSelect(value, index, previous)` hutumiwa kusawazisha maono ya nje; hutekelezwa pia wakati wa uanzishaji na mabadiliko yasiyo na kelele. Wakati wa kuita kwa mara ya kwanza, indeksi ya kipengele kilichotangulia ni -1.
- Tumia `setLabels(labels)` kusasisha lebo mahali pake; wakati wa kuondoa, ita `unmount()`.

## Parameta na Viaguzi

- `TabBase(dom, item_li, active_val, onChange, onSelect)` hurejesha `{ nav, setVal, setLabels, unmount }`. Kila kipengele cha `item_li` ni `[value, label = '', render?]`, na `render(button, label)` inaweza kurejesha kazi ya usafishaji. Ikiwa `active_val` haipo, kipengele cha kwanza huchaguliwa.
- `onChange(value, keyboard)` huzinduliwa mtumiaji anapobadilisha, na `keyboard` huonyesha kuwa mabadiliko yamefanywa kwa kibodi. `onSelect(value, index, previous)` huzinduliwa baada ya uanzishaji, mabadiliko ya mtumiaji na mabadiliko yasiyo na kelele; wakati wa uanzishaji, indeksi ya kipengele kilichotangulia ni -1.
- `setVal(value, notify = true, keyboard = false)` husasisha thamani iliyochaguliwa; ikiwa `notify` ni bandia, `onChange` haizinduiwi. `setLabels(label_li)` husasisha maandishi ya lebo kwa indeksi, huku vipengele visivyotolewa vikiendelea kuwa kama vilivyokuwa.
