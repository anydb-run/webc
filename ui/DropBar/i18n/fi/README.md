# Mukautuva ikonipalkki

Suorita `webc add DropBar`. Ikonipalkki näyttää pyöreät kuvakkeet rivissä järjestyksessä. Kun tilaa ei riitä, viimeisessä paikassa näkyy kolmiopainike, joka avaa [DropGrid](https://webc.site/zh/ui/DropGrid). Kun elementin leveys kasvaa, lisää kuvakkeita palautuu riviin.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Lisää kirjautumistapoja', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` vastaanottaa elementin, `[callback, kuvakkeen luokkanimi]`-listan ja valinnaisen ikonipalkin tyyliklassen. Kuvakkeiden tyylit kuten `.Google > .Ico` vaikuttavat sekä riville että paneeliin.
- `init(title, label_li, aria_li?)` asettaa laajennuspainikkeen ruudulukijan nimen, paneelitekstin ja valinnaisen rivipainikkeen ruudulukijatekstin. Jos kolmas parametri jätetään pois, paneelitekstiä käytetään uudelleen.
- `unmount()` irrottaa koon vartija, sulkee ponnahduksen ja poistaa painikkeen.
