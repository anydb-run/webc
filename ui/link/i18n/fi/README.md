# Sivustonsisäisten linkkien päivitysvapaa ohjaus ja ulkoisten linkkien avaaminen uudessa välilehdessä

Selaintason puhdas JS-pohjainen työkalu linkkien luokitteleemiseksi ja klikkauksen torjumiseksi. Sama alkuperä HTML-linkit ohjataan reitittimen tai PJAX:n kautta päivitysvapaasti, ja ulkoiset linkit asetetaan automaattisesti avautumaan uudessa välilehdessä (vain web-ympäristössä).

## Käyttöesimerkki

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Viedyt rajapinnat

- `selfLink(a, e, skip_li)`: Estää sama alkuperä HTML-linkkien oletusohjauksen ja palauttaa `[url, same_doc, hash]` (ulkoisille linkeille lisätään automaattisesti `target="_blank"` ja `rel="noopener noreferrer"` ja palautetaan `null`)
- `linkBind(root, onNav, skip_li)`: Välittää `click`-tapahtuman määritetystä alustasta, palautuskutsun allekirjoitus on `(url, same_doc, hash, link)`, palauttaa poistofunktion
- `DEFAULT_SKIP_LI`: Oletusarvoisesti ohitettavat staattisten resurssien etuliitteet (`/static/`, `/ls/`, `/font/` jne.)
