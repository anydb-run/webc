# @webc.site/web

Selaimen natiivien DOM-operaatioiden minimalistinen primitiivikirjasto, jossa ei ole virtuaalisen DOM:n eikä ajonaikaisen mallintulkinnan kuormitusta.

Kaikki rajapinnat voidaan [Lynx](https://lynxjs.org/)-rakennustilassa mappata automaattisesti vastaaviksi [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-solmuprimitiiveiksi [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)-työkalulla.

## Käyttö

Esimerkki on peräisin tiedostosta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Kiinnitä tilapalkki, jolla voidaan kopioida napsauttamalla, ja palauta sen purkutoiminto
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Rajapinnat

### Solmujen luominen

Seuraavat funktiot luovat vastaavat tunniste-elementit ja asettavat `className`-ominaisuuden, jos `cls` ei ole tyhjä:

- `$new(tag, cls)`: luo elementin minkä tahansa tunnistenimen perusteella
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: luo yleisiä semanttisia solmuja
- `$scroll(cls)`: luo vierityskontenerielementin
- `$root()`: palauttaa `document.body`-alkion

### Solmujen käsittely

- `$txt(el, text)`: asettaa `textContent`-arvon; jos arvo on `null` tai `undefined`, teksti tyhjennetään
- `$cls(el, cls)`: korvaa elementin `className`-arvon
- `$attr(el, key, val)`: kirjoittaa ominaisuuden arvon; jos `val` on `true`, ominaisuus kirjoitetaan tyhjäksi, ja jos se on `false`, `null` tai `undefined`, ominaisuus poistetaan
- `$style(el, style_obj)`: tukee sekä inline-tyylimerkintöjä että suoraan yhdistettäviä tyyliobjekteja
- `$add(parent, ...child_li)`: lisää useita alisolmuja loppuun
- `$ins(parent, child, ref)`: lisää alisolmun ennen `ref`-solmua; jos `ref` puuttuu, solmu lisätään loppuun
- `$rm(parent, child)`: poistaa määritellyn alisolmun emosolmusta

### Tapahtumien kuuntelu

- `$on(el, evt, fn)`: sitoo tapahtumakuuntelijan ja palauttaa sen purkutoiminnon; aluerajat ylittävän yhtenäisyyden varmistamiseksi tapahtumanimi `tap` mappautuu automaattisesti selaimen `click`-tapahtumaksi
- `$esc(fn)`: kuuntelee `keyup`-tapahtumaa `document.body`-alkiossa `Escape`-näppäimen painalluksille; jos kohdistus on parhaillaan `INPUT`- tai `TEXTAREA`-alkiossa, toiminto siirtää ensin kohdistuksen pois siitä ja suorittaa vasta sitten `fn()`-funktion. Palauttaa purkutoiminnon.

### CSS ja cssLoad

Importoi moduulista `@webc.site/web/css.js`. Se mahdollistaa itsenäisesti pakattujen ja verkossa URL-osoitteiden kautta importoitujen komponenttien tyylitiedostojen automaattisen kiinnityksen ja poistaa päällekkäiset tyylit:

- `css(txt, root = document)`: poistaa päällekkäisyydet `root`-alkiossa annetun tekstisisällön perusteella. Tyylit ruiskutetaan ensisijaisesti `CSSStyleSheet`- ja `adoptedStyleSheets`-mekanismeilla, ja jos ne eivät ole käytettävissä, tyylit kirjoitetaan `<style>`-solmuun
- `cssLoad(url, doc = document)`: poistaa päällekkäisyydet normalisoidun URL-osoitteen perusteella ja lisää `<link rel="stylesheet">`-elementin `document.head`-alkioon

### clipWrite

Importoi moduulista `@webc.site/web/clip.js`. Kutsuu selaimen `navigator.clipboard.writeText(text)`-funktiota tekstin kirjoittamiseen leikepöytään.

### scrollBind

Importoi moduulista `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: sitoo `view`- ja `inner`-alkioihin vierityspalkin `bar` ja sen liukusäätimen `si` hiiren päällä ollessa. Ne synkronoidaan automaattisesti `ResizeObserver`-mekanismilla ja mikrotehtävillä, ja funktio palauttaa `[sync, unmount]`-hallintatuplen.
