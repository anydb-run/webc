# Adaptiv ikonknappbar

Kjør `webc add DropBar`. Knappbaren viser en rad med runde ikoner i rekkefølge. Når det er for lite plass, vises en trekantknapp på siste plass; klikk for å flette ut [DropGrid](https://webc.site/zh/ui/DropGrid). Når beholderen gjøres bredere, flyttes flere knapper tilbake til raden.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Flere innloggingsmåter', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` tar imot en beholder, en `[callback, ikonklassenavn]`-liste og en valgfri stilklasse for knappbaren. Ikonstiler som `.Google > .Ico` gjelder for både knappene i raden og panelet.
- `init(title, label_li, aria_li?)` angir skjermlesernavnet for utvidelsesknapppen, paneletteksten og valgfri skjermlesertekst for knappene i raden. Hvis det tredje argumentet utelates, gjenbrukes panelets tekst.
- `unmount()` bryter størrelsesovervåkningen, lukker popup-laget og fjerner knappene.
