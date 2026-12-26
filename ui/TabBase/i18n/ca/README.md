# Navegació per pestanyes amb aspecte personalitzable

[Tab](https://webc.site/zh/ui/Tab) i [TabLine](https://webc.site/zh/ui/TabLine) comparteixen aquest estat de selecció i aquestes operacions de teclat. Es poden utilitzar directament quan només calgui una navegació per pestanyes.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'dia'], ['week', 'setmana']],
  'day',
  (value, keyboard) => show(value)
)
```

- Cada element conté, per ordre, el valor, l'etiqueta i, opcionalment, `render(button, label)`. La funció de renderització pot retornar una funció de neteja.
- Les tecles de direcció esquerra i dreta permeten alternar entre les opcions en bucle, mentre que `Home` i `End` seleccionen la primera i l'última. Els botons de les pestanyes utilitzen `.TabBtn` i, quan estan seleccionats, reben la classe `.A`.
- `setVal(value, false)` no activa el quart paràmetre `onChange(value, keyboard)` quan es produeix un canvi. El cinquè paràmetre `onSelect(value, index, previous)` serveix per sincronitzar la vista externa i també s'executa durant la inicialització i els canvis silenciosos. En la primera crida, l'índex de l'element anterior és -1.
- Utilitzeu `setLabels(labels)` per actualitzar les etiquetes in situ i `unmount()` en desmuntar.

## Paràmetres i exportacions

- `TabBase(dom, item_li, active_val, onChange, onSelect)` retorna `{ nav, setVal, setLabels, unmount }`. Cada element de `item_li` és `[value, label = '', render?]`, i `render(button, label)` pot retornar una funció de neteja. Si `active_val` no existeix, es selecciona el primer element.
- `onChange(value, keyboard)` s'activa quan l'usuari canvia d'opció; `keyboard` indica que el canvi s'ha fet mitjançant el teclat. `onSelect(value, index, previous)` s'activa durant la inicialització, després dels canvis de l'usuari i després dels canvis silenciosos; en la inicialització, l'índex de l'element anterior és -1.
- `setVal(value, notify = true, keyboard = false)` actualitza el valor seleccionat; si `notify` és fals, no es crida `onChange`. `setLabels(label_li)` actualitza el text de les etiquetes segons l'índex i manté intactes els elements que no s'hi proporcionin.
