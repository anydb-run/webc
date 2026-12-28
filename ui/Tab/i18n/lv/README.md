# Cilņu pārslēgšanas komponents (atbalsta bezšuvju ieliektos stūrus un stāvokļa saglabāšanu)

Multiplatformu cilņu panela komponents, kas atbalsta tīru navigācijas pārslēgšanu, pielāgotu cilņu atveidi un bezšuvju ieliektu stūru cilņu skatus ar satura paneļiem.

Ja nepieciešams tikai īss apakšsvītras cilņu panelis, izmantojiet [TabLine](https://webc.site/zh/ui/TabLine). Abi kopīgi izmanto izvēlētā stāvokļa un tastatūras vadības funkcionalitāti. Bultiņas pa kreisi un pa labi pārslēdz cilnes cikliski, bet `Home` un `End` pārvieto uz pirmo vai pēdējo.

## Integrācijas pamatprincipi

Katram vienumam vismaz jānorāda vērtība un etiķete. Ja nepieciešams pielāgot saturu, papildus nododiet `renderPanel(panel)` un `labelRender(button)`. Mainoties vērtībai, `setVal(value)` pēc noklusējuma izraisa `onChange(value)`; ja nepieciešams tikai sinhronizēt saskarni, izmantojiet `setVal(value, false)`. Atinstalēšanas laikā izsauciet `unmount()`.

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
- Sestais parametrs `lazy` pēc noklusējuma ir `false`. Norādot `true`, `renderPanel` tiek izpildīts tikai tad, kad panelis tiek izvēlēts pirmo reizi; atgriežoties pēc pārslēgšanas, iepriekš ievadītais saturs tiek saglabāts. Ja nepieciešama asinhrona ielāde, paneļa atgriezeniskā saite var tieši atgriezt [lazyMount](../lazyMount/) tīrīšanas funkciju.
- Atgriež `[setVal, setLabels, unmount]`: funkciju aktīvai pārslēgšanai, funkciju `setLabels([label, ...])` cilņu teksta atjaunināšanai pēc pozīcijas un tīrīšanas funkciju.
