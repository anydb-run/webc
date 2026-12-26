# Malpeza ujo por virtualaj supermetitaj rulstangoj

Kaŝu la originajn rulstangojn kaj desegnu flutantajn glitblokojn por tirado laŭ ambaŭ aksoj.

## Ĉefaj punktoj de aliro

Unue rezervu al la gastiganto rulateblan altecon aŭ larĝon, poste kunligu la subenhavon al la redonita `inner`. Post asinkrona enmeto aŭ forigo de enhavo, aŭ post transformo de kaŝita al videbla stato, voku `sync()` por ĝisdatigi la rulumilon. Ĉe malinstalado, unue forigu la subenhavon kaj poste voku `unmount()`.

## Ekzemplo de uzado

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametroj kaj returnvaloroj

- `dom`: ekstera gastiga nodo kun fiksa alto aŭ larĝo
- `axis`：rulado direkto, `'v'` (vertikale) aŭ `'h'` (horizontale)
- `cls` estas aldona klasnomo por stiloj. Por vertikalaj listoj kun nedefinita alteco, kiel elŝovaj menuoj, oni povas uzi `Scroll(container, 'v', 'Fit')` kaj agordi `max-height` sur la radunodo de la rulumkomponanto `.Scroll.V.Fit`. Kiam la enhavo estas malgranda, la alteco kuntiriĝas laŭ la enhavo; kiam ĝi superas la supran limon, spaco aŭtomate estas rezervita por la rulumilo.
- Retonas `[inner, sync, unmount]`: enhava ujo, funkcio por rekalkuli la grandon kaj funkcio por detruo
- Se necesas aŭskulti rulumadon, poziciigon aŭ restarigon, uzu la nomitan eksporton `scrollView(inner)` por akiri la realan rulumnodon.
