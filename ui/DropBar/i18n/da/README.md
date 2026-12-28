# Adaptiv ikonknappestang

Kør `webc add DropBar`. Knappestangen viser en række cirkulære ikoner i den angivne rækkefølge. Når der ikke er plads nok, vises en trekantet knap på sidste plads. Klik for at folde [DropGrid](https://webc.site/zh/ui/DropGrid) ud. Når beholderen bliver bredere, flyttes flere knapper tilbage til rækken.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Flere loginmuligheder', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` tager imod en beholder, en liste med `[callback, ikonklassenavn]` og en valgfri stilklasse til knappestangen. Ikonstilen såsom `.Google > .Ico` anvendes både i rækken og i panelet.
- `init(title, label_li, aria_li?)` indstiller skærmreaderens navn for udvidelsesknappen, panelets tekst og en valgfri skærmreaderbeskrivelse for knapperne i rækken. Hvis det tredje argument udelades, genbruges panelets tekst.
- `unmount()` afbryder lytningen til størrelsesændringer, lukker pop-up-laget og fjerner knapperne.
