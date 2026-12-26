# Meni ikonash me renditje automatike

Ekzekuto `webc add DropGrid`. Butoni rrumbullak me trekëndësh zgjeron panelin e ikonave, i përshtatshëm për shiritin e veglave dhe dritaren pop-up të hyrjes. Paneli zgjedh numrin e rreshtave dhe kolonave sipas gjerësisë së enës, hapësirës së mbetur të ekranit dhe etiketës më të gjatë; rreshti i fundit qendrohet. Kur lartësia nuk mjafton, lëvizet me rrëshqitje.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Më shumë veprime', ['Kopjo', 'Shpërndaj'])
```

- `DropGrid(dom, item_li, cls?)` rendikon ikonat sipas gjerësisë së `dom`. `cls` është stili i butonit aktivizues, parazgjedhur `BtnC`.
- Secila hyrje është `[kthimi, emri i klasës së ikonës]`; ikona vendoset përmes `.CopyIcon > .Ico`. `init(title, label_li)` përditëson njëkohësisht emrin e butonit për lexuesit e ekranit dhe tekstin e opsioneve; paneli tashmë i hapur matet sërish.
- Butonat me shigjeta lëvizin ndër rreshta ose majtas–djathtas; Enter ekzekuton, ndërsa Esc mbyll panelin dhe ia kthen fokusin butonit. Komponenti ripërdor logjikën e vendosjes dhe mbylljes të [DropMenu](https://webc.site/zh/ui/DropMenu). Para çfarjes, thirrni `unmount()`.
- Nëse duhet të shfaqni disa butona drejtpërdrejt jashtë, përdorni [DropBar](https://webc.site/zh/ui/DropBar).
