# Cilņu pārslēgšanas komponents (atbalsta bezšuvju ieliektos stūrus un stāvokļa saglabāšanu)

Multiplatformu cilņu panela komponents, kas atbalsta tīru navigācijas pārslēgšanu, pielāgotu cilņu atveidi un bezšuvju ieliektu stūru cilņu skatus ar satura paneļiem.

## Lietošanas piemērs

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

## Parametri un atgriežamās vērtības

- `dom`: piesaistītais saimniekmezgls
- `item_li`: cilņu konfigurācijas masīvs `[[val, label, renderPanel?, labelRender?], ...]`, kur `label` obligāti ir virkne, bet `labelRender(btn)` tiek izmantots, lai pogā izvietotu pielāgotu saturu.
- `active_val`：noklusējuma atlasītā vienuma vērtība
- `onChange(val)`：izvēlētā elementa izmaiņu atgriezeniskā saite
- `store_key`: opcionāls `localStorage` ilgstošās glabāšanas atslēgas nosaukums
- Atgriež `[setVal, setLabels, unmount]`: funkciju aktīvai pārslēgšanai, funkciju `setLabels([label, ...])` cilņu teksta atjaunināšanai pēc pozīcijas un tīrīšanas funkciju.
