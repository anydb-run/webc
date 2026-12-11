# Cilņu pārslēgšanas komponents (atbalsta bezšuvju ieliektos stūrus un stāvokļa saglabāšanu)

Platformām neatkarīgs cilņu panela komponents, kas atbalsta tīru navigācijas pārslēgšanu, funkcionālas dinamiskas cilnes un bezšuvju ieliekto stūru cilņu skatu ar satura paneļiem.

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
- `item_li`: zīmju konfigurācijas masīvs `[[val, label, renderPanel?], ...]`, kurā `label` var būt virkne vai funkcija
- `active_val`：noklusējuma atlasītā vienuma vērtība
- `onChange(val)`：izvēlētā elementa izmaiņu atgriezeniskā saite
- `store_key`: opcionāls `localStorage` ilgstošās glabāšanas atslēgas nosaukums
- atgriež `[setVal, setLabels, unmount]`: aktīvās pārslēgšanas funkciju, etiķešu teksta vietas atjaunināšanas funkciju un tīrīšanas funkciju
