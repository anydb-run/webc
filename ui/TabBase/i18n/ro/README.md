# Navigare prin tab-uri cu aspect personalizabil

[Tab](https://webc.site/zh/ui/Tab) și [TabLine](https://webc.site/zh/ui/TabLine) partajează acest set de stări de selecție și operațiuni de la tastatură. Dacă aveți nevoie doar de navigare prin tab-uri, le puteți folosi direct.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Zi'], ['week', 'Săptămână']],
  'day',
  (value, keyboard) => show(value)
)
```

- Fiecare element conține, în ordine, valoarea, eticheta și, opțional, `render(button, label)`. Funcția de randare poate returna o funcție de curățare.
- Săgețile stânga/dreapta comută ciclic între elemente, iar `Home` și `End` selectează primul, respectiv ultimul. Butoanele de tab-uri folosesc clasa `.TabBtn` și primesc clasa `.A` atunci când sunt selectate.
- `setVal(value, false)` nu declanșează al patrulea parametru `onChange(value, keyboard)` la comutare. Al cincilea parametru `onSelect(value, index, previous)` este folosit pentru a sincroniza vizualizarea externă și se execută și la inițializare și la comutări silențioase. La prima apelare, indexul elementului anterior este -1.
- Folosiți `setLabels(labels)` pentru a actualiza etichetele în loc, iar la dezinstalare apelați `unmount()`.

## Parametri și exporturi

- `TabBase(dom, item_li, active_val, onChange, onSelect)` returnează `{ nav, setVal, setLabels, unmount }`. Fiecare element din `item_li` este `[value, label = '', render?]`, iar `render(button, label)` poate returna o funcție de curățare. Dacă `active_val` nu este prezent, se selectează primul element.
- `onChange(value, keyboard)` se declanșează la comutarea de către utilizator, iar `keyboard` indică dacă comutarea a fost făcută de la tastatură. `onSelect(value, index, previous)` se declanșează la inițializare, după comutarea de către utilizator și după comutări silențioase; la inițializare, indexul elementului anterior este -1.
- `setVal(value, notify = true, keyboard = false)` actualizează valoarea selectată; dacă `notify` este fals, `onChange` nu este apelat. `setLabels(label_li)` actualizează textul etichetelor pe baza indexului, iar elementele neprezentate rămân neschimbate.
