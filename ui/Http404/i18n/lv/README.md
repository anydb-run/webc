# 404 kļūdas lapas komponents

Centrēts 404 paziņojums un interaktīvs šķidra stikla mazā spoka komponents, kas ietver acu sekošanu, dusmīgu lāzera šaušanu un noklikšķināšanas eksplozijas atdzimšanas Easter egg; atbalsta mērķa adreses un valodas maiņu vietā, izmantojot `setHref` un `$i18n`.

## Pievienošanas pamatpunkti

Stacionārai vietnei pietiek nodot sākumlapas adresi. Ja vienlapu lietotnei ir jāpārņem atgriešanās darbība, nodrošiniet `onHome(href, event)`. Pēc valodas maiņas izsaucesiet `setHref(next)`; atgriezeniskajā izsaukumā tiks saņemta jaunā adrese. Pamainot kļūdas lapu, izsaucesiet `unmount()`.

## Lietošanas piemērs

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametri un atgriežamās vērtības

- `dom`: pieslēgšanas mērķa konteinera elements
- `home_href`: saite uz sākumlapu, noklusējuma vērtība — `'/'`
- `onHome(href, event)`: opcionāla atgriešanās pogas noklikšķināšanas pārtraukšanas funkcija (bieži izmantojama PJAX pāreju gadījumā)
- Atgriežamā vērtība `[setHref, unmount]`: `setHref(next_href)` atjaunina atgriešanās pogas saiti, bet `unmount()` iztīra animācijas ciklu, lāzera/canvas slāņus un iznīcina komponentu
