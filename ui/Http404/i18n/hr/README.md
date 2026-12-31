# Komponenta stranice s pogreškom 404

Centrirani prikaz pogreške 404 i interaktivna komponenta malog duha od tekućeg stakla, koja uključuje praćenje očima, ispaljivanje bijesnog lasera te easter egg eksplozije i ponovnog rođenja pri kliku. Podržava promjenu ciljne adrese i jezika na mjestu putem `setHref` i `$i18n`.

## Ključne točke integracije

Za statičke stranice dovoljno je proslijediti adresu početne stranice. Ako aplikacija s jednom stranicom treba preuzeti upravljanje radnjom povratka, pružite `onHome(href, event)`. Nakon promjene jezika pozovite `setHref(next)`; povratna funkcija primat će novu adresu. Pri napuštanju stranice s pogreškom pozovite `unmount()`.

## Primjer uporabe

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametri i povratne vrijednosti

- `dom`: element ciljnog spremnika za pričvršćivanje
- `home_href`: adresa poveznice prema početnoj stranici, zadano `'/'`
- `onHome(href, event)`: opcionalni povratni poziv za presretanje klika na gumb za povratak (obično se koristi za PJAX prijelaze)
- Povratna vrijednost `[setHref, unmount]`: `setHref(next_href)` ažurira poveznicu gumba za povratak, a `unmount()` briše ciklus animacije, laserske i canvas slojeve te uništava komponentu
