# Intercettazione senza ricaricamento in-app e apertura di link esterni in nuova finestra

Strumento puramente in JS per la classificazione dei link e l'intercettazione dei clic lato browser: i link HTML dello stesso dominio vengono gestiti dal router, mentre i link esterni si aprono automaticamente in una nuova finestra (solo per il Web).

## Punti chiave per l'integrazione

Quando nel contenitore sono presenti più link dinamici, è sufficiente eseguire un unico binding di `linkBind(root, onNav)`. `onNav` riceve l'indirizzo di destinazione, un booleano che indica se si tratta della stessa pagina, l'ancora e il link originale. Le pagine già gestite dal [router](https://webc.site/zh/ui/router) non richiedono un binding aggiuntivo. Al momento della rimozione del contenitore, eseguire la funzione di unbinding restituita.

## Esempi di utilizzo

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Interfacce esportate

- `selfLink(a, e, skip_li?, local?)`: per i link HTML dello stesso dominio, impedisce il reindirizzamento predefinito e restituisce `[url, same_doc, hash]` (per i link esterni aggiunge automaticamente `target="_blank"` e `rel="noopener noreferrer"` e restituisce `null`)
- `linkBind(root, onNav, skip_li?, local?)`: intercetta gli eventi `click` all'interno del contenitore; la callback ha la firma `(url, same_doc, hash, link)` e restituisce una funzione per la rimozione
- `DEFAULT_SKIP_LI`: elenco dei prefissi delle risorse statiche da ignorare per impostazione predefinita (`/static/`, `/ls/`, `/font/`, ecc.)
- `local` è `false` per impostazione predefinita. Durante l'anteprima di file locali, passandolo a `true` è possibile intercettare i link al percorso radice e le ancore con lo stesso protocollo.
