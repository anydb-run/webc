# Izvērsiet uzpeldošo paneli pie aktivizēšanas pogas un pārvaldiet tā aizvēršanas laiku

Var izmantot kopā ar Select, SelectSearch, DropMenu un InputDate. Kombinācijā ar Lg LgPanel stilu nodrošina vienotu apmali, noapaļotas malas, fonu un ēnu. Uzpeldošais panelis izmanto pārlūkprogrammas augšējo slāni, lai to neapgraizītu ritināmais konteiners. Izsaucējs ir atbildīgs par saturu, lomu, aktivizēšanas notikumu un fokusu pēc atvēršanas.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` satur aktivizēšanas pogu `trigger` un uzpeldošo paneli `menu`. Ceturtajā parametrā var norādīt pozicionēšanas elementu; pēc noklusējuma tiek izmantota poga.
- Piektais parametrs `fit(menu, width, height)` ļauj pielāgot režģa izmēru atbilstoši ārējās rindas platumam un pieejamajam augstumam, dodot prioritāti parādīšanai virsū.
- `isOpen()` pārbauda stāvokli. Aktivizēšanas elementa `aria-expanded` norāda izvērses stāvokli, uzpeldošā paneļa stilu var izvēlēties ar `:popover-open`. `position()` no jauna pozicionē paneli pēc satura izmaiņām.
- `close()` aizver paneli, `dismiss()` vienlaikus atgriež fokusu atpakaļ pogai. Taustiņš Esc darbojas tāpat kā `dismiss()`. Panelis tiek aizvērts, noklikšķinot ārpus tā, pārvietojot fokusu ārpus tā, ritinot ārējo elementu vai mainot loga izmēru.
- `unmount()` aizver paneli un noņem klausītājus; mezglu noņem izsaucējs.
