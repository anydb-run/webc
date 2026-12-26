# Zaustavljanje osvežavanja unutar stranice i otvaranje vanjskih poveznica u novom prozoru

Alat za kategorizaciju poveznica i blokiranje klikova, isključivo u JS-u, namijenjen preglednicima; poveznice iz HTML-a istog izvora preuzima rutiranje, a vanjske poveznice automatski se otvaraju u novom prozoru (samo za web).

## Ključne točke integracije

Kada u kontejneru postoji više dinamičkih poveznica, funkciju `linkBind(root, onNav)` vežite samo jednom. `onNav` prima ciljnu adresu, informaciju radi li se o istoj stranici, sidro i izvornu poveznicu. Stranicama koje je već preuzelo [rutiranje](https://webc.site/zh/ui/router) nije potrebno ponovno vezanje. Pri uklanjanju kontejnera izvršite vraćenu funkciju za raskidanje veze.

## Primjer upotrebe

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Izvozna sučelja

- `selfLink(a, e, skip_li?, local?)`: za poveznice iz HTML-a istog izvora sprečava zadanu navigaciju i vraća `[url, same_doc, hash]` (vanjskim poveznicama automatski se dodaju `target="_blank"` i `rel="noopener noreferrer"`, te se vraća `null`)
- `linkBind(root, onNav, skip_li?, local?)`: na kontejneru proslijeđuje događaj `click`; potpis povratne funkcije glasi `(url, same_doc, hash, link)`, vraća funkciju za uklanjanje
- `DEFAULT_SKIP_LI`: Popis prefiksa statičkih resursa koji se prema zadanom preskaču (`/static/`, `/ls/`, `/font/` itd.)
- `local` je zadano `false`. Pri pregledu lokalnih datoteka proslijedite `true` kako biste blokirali poveznice s korijenskom putanjom i sidrima istog protokola.
