# Cirkla nebulvitra retrobutono

Cirkla nebulvitra retrobutono kun la sama specifo kiel la ĝeneralaj ilbutonoj, subtenanta transiron per ligilo kaj personigeblan klak-revenfunkcion.

## Ĉefaj punktoj de enkonduko

Sufiĉas dum ligado transdoni `Back(dom, href)`. Kiam enkondukas al la rutado, transdonu ankaŭ `onTap(event)`; la komponanto malhelpos la defaŭltan saltadon de la ligilo, kaj la revenaĵo decidos la celon. Por simplaj butonoj uzu malplenan adreson. Kiam oni forigas la navigadon, alvoku la revenigitan malmuntan funkcion.

## Ekzemplo de uzo

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametroj kaj revenvaloroj

- `dom`: la gastiga nodo por montado
- `href`: la adreso de la transira ligilo, defaŭlte `'/'`; se oni transdonas malplenan ĉenon, ĝi estas renderezita kiel klakebla butono
- `onTap(e)`: opcia klak-revenfunkcio
- Revenvaloro: `unmount()`, foriga funkcio, kiu forigas la nodon kaj liberigas la eventajn kaj lingvajn abonojn
