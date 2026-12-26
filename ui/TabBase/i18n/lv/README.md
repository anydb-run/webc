# Pielāgojama izskata cilšu navigācija

[Tab](https://webc.site/zh/ui/Tab) un [TabLine](https://webc.site/zh/ui/TabLine) koplieto šo atlasīšanas stāvokli un darbību ar tastatūru. Ja nepieciešama tikai cilņu navigācija, tos var izmantot tieši.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Diena'], ['week', 'Nedēļa']],
  'day',
  (value, keyboard) => show(value)
)
```

- Katra ieraksta secība: vērtība, etiķete un opcionālais `render(button, label)`. Atveides atgriezeniskā saite var atgriezt tīrīšanas funkciju.
- Kreisās un labās bultiņas pārslēdz elementus cikliski, `Home` un `End` atlasa pirmo un pēdējo elementu. Cilņu pogas izmanto klasi `.TabBtn`, un atlasīšanas brīdī tām tiek pievienota klase `.A`.
- `setVal(value, false)` pārslēgšanas laikā neizraisa ceturtā parametra `onChange(value, keyboard)` izsaukumu. Piektais parametrs `onSelect(value, index, previous)` tiek izmantots ārējā skata sinhronizēšanai un tiek izsaukts arī inicializācijas un klusās pārslēgšanas laikā. Pirmajā izsaukumā iepriekšējā elementa indekss ir -1.
- Ar `setLabels(labels)` etiķetes tiek atjauninātas uz vietas; atinstalēšanas laikā izsauciet `unmount()`.

## Parametri un eksportēšana

- `TabBase(dom, item_li, active_val, onChange, onSelect)` atgriež `{ nav, setVal, setLabels, unmount }`. Katrs `item_li` elements ir `[value, label = '', render?]`, un `render(button, label)` var atgriezt tīrīšanas funkciju. Ja `active_val` nav norādīts, tiek atlasīts pirmais elements.
- `onChange(value, keyboard)` tiek izsaukts, kad lietotājs veic pārslēgšanu; `keyboard` norāda, ka pārslēgšana veikta ar tastatūru. `onSelect(value, index, previous)` tiek izsaukts pēc inicializācijas, lietotāja pārslēgšanas un klusās pārslēgšanas; inicializācijas laikā iepriekšējā elementa indekss ir -1.
- `setVal(value, notify = true, keyboard = false)` atjaunina atlasīto vērtību; ja `notify` ir false, `onChange` netiek izsaukts. `setLabels(label_li)` atjaunina etiķešu tekstu pēc indeksa; elementi, kuriem nav norādīta jauna vērtība, paliek nemainīti.
