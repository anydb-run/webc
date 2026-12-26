# Aŭtomata adapto de la tekstaj signojgrandoj

Per ofskranva kanvasa mezado kaj dinamika programado de linifandado, sub la kondiĉo de nula DOM-refluo, aŭtomate kalkuli la plej ekvilibran signojgrandon, kiu kongruas al la larĝo de la kontenero.

## Ĉefaj enligpunktoj

La defaŭta eksporto estas `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Ĝi revenigas `[sync, stop]`. Kiam `prop` estas liverita, oni skribas al la specigita CSS-variablo (ekz. `'--hero-size'`); kiam forlasita, oni skribas rekte en `fontSize`.

La komponento kalkulas unufoje dum la ŝarĝiĝo kaj reuzas `watchLayout` el `dom/resize.js` por samtempe observi `ResizeObserver`, `document.fonts.ready` kaj `loadingdone`; post ŝanĝo de teksto aŭ lingvo oni vokas `sync()` por ĝisdatigi. La ĝisdatigon oni preteriras, kiam la enhavo estas malplena aŭ la larĝeco de la ujo estas `0`. Voko de `stop()` rompas la observadon kaj forigas la skribitajn enlinajn stilojn aŭ variablojn.

La pura algoritia enirejo `ui/textFit/fit.js` ne dependas de DOM, kaj povas esti enportata sole kaj reuzata dum provoj aŭ konstruado.

## Uzada ekzemplo

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manue aktivigi post tekstoŝanĝo
sync()
// Purigi dum demontado
stop()
```

## Parametroj kaj revena valoro

- `el`：la teksta elemento, kies signojgrando devas esti aŭtomate adaptita
- `min_size = 16`：minimuma signojgrando (px)
- `max_size = 26`：maksima signojgrando (px)
- `prop = ''`：celo de la CSS-variabla nomo; se malplena, skribi en `el.style.fontSize`
- `max_lines = 4`：permesita maksimuma lininombro
- Revenas `[sync, stop]`: mano-kalkula funkcio kaj idempotencia puriga funkc
