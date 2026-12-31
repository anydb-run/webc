# Ritinot uz leju — paslēpt, ritinot uz augšu — parādīt

Uzklausīt ritināmā konteinera virzienu un ar debounce slieksni aktivizēt navigācijas joslas vai peldošās rīkjoslas slēpšanas un parādīšanas stāvokli.

## Pievienošanas galvenie punkti

Nepieciešamie parametri ir ritināšanas konteiners un `onChange(hidden, floated)`. `offset` nosaka pozīciju, kurā elements sāk peldēt, bet `delta` nosaka, cik tāli jāritina, lai mainītu redzamību. Atsauces funkcija tiek izsaukta tikai tad, kad mainās statuss; atstājot lapu, izsaukiet atgriezto atvienošanas funkciju.

## Lietošanas piemērs

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametri un atgriežamās vērtības

- `scroll_view`: ritināšanas uzklausīšanas konteinera elements
- `onChange(hide)`: stāvokļa pārmaiņu atgriezeniskā saite; ritinot uz leju un paslēpjot tiek pārraidīts `true`, ritinot uz augšu un parādot — `false`
- `offset = 48`: augšējais drošības slieksnis; ja ritināšanas attālums nepārsniedz šo vērtību, elements vienmēr tiek parādīts
- `delta = 6`: debounce soļa slieksnis; filtrē nelielas kratīšanās, lai izvairītos no biežas mirgošanas
- atgriež tīrīšanas funkciju `unmount()`, kas paredzēta ritināšanas uzklausīšanas atsaistīšanai
