# Shiriti i butonave me ikona të përshtatshme

Ekzekutoni `webc add DropBar`. Shiriti i butonave shfaq një rresht me ikona rrumbullake sipas rendit. Kur hapësira nuk mjafton, në pozicionin e fundit shfaqet një buton trekëndësh; duke klikuar mbi të, zgjerohet [DropGrid](https://webc.site/zh/ui/DropGrid). Kur ena zgjerohet, më shumë butone kthehen në rresht.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Mënyra të tjera hyrjeje', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` pranon enën, një listë `[kthim, emri i klasës së ikonës]` dhe, në mënyrë të zgjedhshme, një klasë stili për shiritin e butonave. Stili i ikonës, si `.Google > .Ico`, zbatohet si në rresht, ashtu edhe në panel.
- `init(title, label_li, aria_li?)` cakton emrin për lexuesit e ekranit të butonit të zgjerimit, tekstin e panelit dhe, në mënyrë të zgjedhshme, tekstin për lexuesit e ekranit të butoneve në rresht. Nëse elementi i tretë mungon, përdoret përsëri teksti i panelit.
- `unmount()` ndërpunon monitorimin e përmasave, mbyll shtresën pop-up dhe heq butonat.
