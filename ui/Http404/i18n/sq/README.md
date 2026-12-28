# Komponenta e faqes së gabimit 404

Komponentë interaktiv me njoftim 404 të qendërzuar dhe një fantazmë të vogël prej xhami të lëngshëm, i cili përfshin ndjekje me sytë, shkarkim lazeri të zemëruar dhe një surprizë ku shpërthimi me klikim e ringjall fantazmën; mbështet ndërrimin e drejtpërdrejtë të adresës së synuar dhe gjuhës përmes `setHref` dhe `$i18n`.

## Pika kryesore të integrimit

Për faqet statike, mjafton të përcillet adresa e faqes kryesore. Kur një aplikacion me një faqe duhet të marrë kontrollin mbi veprimin e kthimit, ofrohet `onHome(href, event)`. Pas ndryshimit të gjuhës, thirrni `setHref(next)`; thirrja e kthimit do të marrë adresën e re. Kur largoheni nga faqja e gabimit, thirrni `unmount()`.

## Shembull përdorimi

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametrat dhe vlerat e kthyera

- `dom`: elementi i enës ku do të montohet
- `home_href`: adresa e lidhjes për në faqen kryesore, me vlerën e paracaktuar `'/'`
- `onHome(href, event)`: kthim opsional që ndërhyn te klikimi i butonit të kthimit (zakonisht përdoret për kalimin me PJAX)
- Vlera e kthyer `[setHref, unmount]`: `setHref(next_href)` përditëson lidhjen e butonit të kthimit, `unmount()` pastron cikin e animacionit, shtresat e lazerit/kanvasit dhe shkatërron komponentin
