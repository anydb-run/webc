# 404-foutbladsy-komponent

’n Sentraalgeplaasde 404-boodskap en interaktiewe vloeibareglas-spookiekomponent, met oogvolging, woedelaser-afvuur en ’n klik-ontploffing-hergeboorte-eier; ondersteun die plaaslike oorskakeling van die teikenadres en taal deur `setHref` en `$i18n`.

## Gebruiksvoorbeeld

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parameters en terugkeerwaardes

- `dom`: die teikenvatselement waaraan die komponent geheg word
- `home_href`: die terug-na-huisblad-skakel, standaard `'/'`
- `onHome(href, event)`: opsionele terugroep om die terugknoppie se klik te onderskep (gewoonlik gebruik vir PJAX-oorskakeling)
- Terugkeerwaarde `[setHref, unmount]`: `setHref(next_href)` werk die terugknoppie se skakel by, en `unmount()` skakel die animasielus, laser-/kanvaslae af en vernietig die komponent
