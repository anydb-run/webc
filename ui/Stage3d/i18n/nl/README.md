# Driehoudige canvas en statische reserveafbeelding

Standaard wordt WebGPU direct gestart, zonder een placeholder af te beelden en zonder een timeout in te stellen. Alleen bij verminderde animaties, wanneer WebGPU niet beschikbaar is, bij mislukte initialisatie of tekenoperatie, of bij verlies van het apparaat, wordt `<img class="StageFallback">` dynamisch gemonteerd via JS en automatisch verwijderd nadat de eerste frame is hersteld.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: het statische fallback-SVG-adres dat via JS `import` wordt geïmporteerd. CSS gebruikt niet langer `::before` of `--stage-image`.

- `poseMake()`: Maakt de animatiestatus voor dit exemplaar aan.
- `render(device, canvas, pose)`: Geeft asynchroon `[draw, stop, drop]` terug. Als er geen frame kan worden ingediend, geeft `draw(force, rect)` `false` terug; `drop()` kan tijdens een stilstandfase tijdelijke renderingsbijlagen vrijgeven.
- `animate(host, pose, frame, hide, connect)`: Bindt de aandrijfslus en de invoer en geeft een reinigingsfunctie terug. Geeft `frame(force, rect, idle)` een falsy-waarde terug, dan geeft deze frame `SKIP` terug; een stilframe geeft `STOP` terug. `hide?.()` dient voor synchroon terughalen wanneer het zichtgebied wordt verlaten, de pagina verborgen is of dynam
- `companion`: optionele begeleidingscanvas (bijv. [driedimensionaal lettertype](../../../Word3d/i18n/zh/README.md)), accepteert `(device, host, pose)` en retourneert `[sync, release, reset, connect, rest]` (de twee laatste zijn optioneel). Een fout in de begeleidingscanvas beïnvloedt de uitvoering van de hoofdcanvas niet.
- Bij de eerste mount: als vermindering van dynamische effecten is ingeschakeld, vraagt de component geen apparaat aan en initieert ze pas na herstel van de dynamische effecten. Bij onbeschikbaar apparaat, mislukte initialisatie, renderuitzondering of verlies van het apparaat wordt het statische beeld behouden; er wordt niet automatisch opnieuw geprobeerd.
- Retourneert een idempotente onmount-functie `unmount()`; onmount tijdens asynchrone initialisatie start de lus niet opnieuw op.
