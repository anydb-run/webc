# Componentă pagină de eroare 404

Componentă interactivă cu un mesaj 404 centrat și o mică fantomă din sticlă lichidă, care include urmărirea ochilor, lansarea de lasere furioase și un easter egg de explozie și renaștere la clic; permite comutarea în loc a adresei țintă și a limbii prin `setHref` și `$i18n`.

## Puncte cheie de conectare

Pentru site-urile statice, este suficient să transmiteți adresa paginii de start. În cazul aplicațiilor single-page care necesită preluarea operațiilor de revenire, furnizați `onHome(href, event)`. După schimbarea limbii, apelați `setHref(next)`; callback-ul va primi adresa nouă. La părăsirea paginii de eroare, apelați `unmount()`.

## Exemplu de utilizare

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametri și valori returnate

- `dom`：elementul container țintă pentru montare
- `home_href`：adresa linkului de întoarcere la pagina principală, implicit `'/'`
- `onHome(href, event)`：callback opțional pentru interceptarea clicului pe butonul de întoarcere (folosit frecvent pentru redirecționare PJAX)
- Valoare returnată `[setHref, unmount]`：`setHref(next_href)` actualizează linkul butonului de întoarcere, `unmount()` curăță bucla de animație, straturile de laser/canvas și distruge componenta
