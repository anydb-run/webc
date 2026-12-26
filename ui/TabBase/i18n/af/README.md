# Blaaibalknavigasie met pasbare voorkoms

[Tab](https://webc.site/zh/ui/Tab) en [TabLine](https://webc.site/zh/ui/TabLine) deel hierdie geselekteerde status en sleutelbordbediening. Wanneer slegs blaaibalknavigasie nodig is, kan dit direk gebruik word.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dag'], ['week', 'Week']],
  'day',
  (value, keyboard) => show(value)
)
```

- Elke item bestaan in volgorde uit die waarde, die etiket en die opsionele `render(button, label)`. Die renderingskragterugkeer kan ’n skoonmaakfunksie teruggee.
- Die linker- en regterrigtingsleiers wissel siklies tussen die items; `Home` en `End` kies onderskeidelik die eerste en laaste item. Die etiketknoppies gebruik `.TabBtn` en kry `.A` by wanneer dit geselekteer is.
- `setVal(value, false)` aktiveer nie die vierde parameter `onChange(value, keyboard)` tydens skakeling nie. Die vyfde parameter `onSelect(value, index, previous)` word gebruik om die eksterne vertoning te sinchroniseer en word ook tydens initialisering en stil skakeling uitgevoer. Die indeks van die vorige item tydens die eerste oproep is -1.
- Gebruik `setLabels(labels)` om die etikette ter plekke by te werk; roep `unmount()` aan wanneer dit ontkoppel word.

## Parameters en uitvoere

- `TabBase(dom, item_li, active_val, onChange, onSelect)` gee `{ nav, setVal, setLabels, unmount }` terug. Elke item in `item_li` is `[value, label = '', render?]`; `render(button, label)` kan ’n skoonmaakfunksie teruggee. Wanneer `active_val` nie bestaan nie, word die eerste item geselekteer.
- `onChange(value, keyboard)` word geaktiveer wanneer die gebruiker skakel; `keyboard` dui aan dat die skakeling deur die sleutelbord uitgevoer is. `onSelect(value, index, previous)` word tydens initialisering, na gebruikersskakeling en na stil skakeling geaktiveer; die indeks van die vorige item tydens initialisering is -1.
- `setVal(value, notify = true, keyboard = false)` werk die geselekteerde waarde by; wanneer `notify` vals is, word `onChange` nie aangeroep nie. `setLabels(label_li)` werk die etikettukskrif volgens die indeks by; items wat nie verskaf word nie, bly ongewysig.
