# Intercettazione senza ricaricamento in-app e apertura di link esterni in nuova finestra

Strumento puro in JS lato browser per la classificazione dei link e l'intercettazione dei clic. I link HTML dello stesso dominio vengono gestiti senza ricaricamento tramite routing o PJAX, mentre i link esterni vengono automaticamente impostati per l'apertura in nuova finestra (applicabile solo al Web).

## Esempi di utilizzo

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Interfacce esportate

- `selfLink(a, e, skip_li)`: per i link HTML dello stesso dominio, impedisce il reindirizzamento predefinito e restituisce `[url, same_doc, hash]` (per i link esterni aggiunge automaticamente `target="_blank"` e `rel="noopener noreferrer"` e restituisce `null`)
- `linkBind(root, onNav, skip_li)`: delega l'evento `click` sul contenitore; la firma della callback è `(url, same_doc, hash, link)` e restituisce una funzione di disattivazione
- `DEFAULT_SKIP_LI`: elenco dei prefissi delle risorse statiche da ignorare per impostazione predefinita (`/static/`, `/ls/`, `/font/`, ecc.)
