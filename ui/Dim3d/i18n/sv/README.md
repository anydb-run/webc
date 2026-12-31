# Overlay för måttanmärkningar i teknisk ritning

Vektoroverlay för numeriska realtidsanmärkningar på en WebGPU-renderingsyta. Behåller skärpa på skärmar med hög pixeltäthet utan extra texturminne eller shaderkostnad; noder demonteras automatiskt när skalan dras in.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` är behållaren för overlayn; `spec_li` är ett array av anmärkningstuplar `[x, y, value_units, align, prefix]`, där `align` antar värdet `0` (vänsterjusterad), `1` (centrerad) eller `2` (högerjusterad), och `prefix` är valfri (t.ex. diameter-tecknet `Ø `).
- Alternativ i `opt`: `span` (kantlängd på vyramen, standard `128`), `font_size` (teckenstorlek i SVG-användarenheter, standard `3.25`), `ink` (normaliserad RGB-array), `flip_y` (om Y-axeln ska vändas för att matcha WebGPU:s konvention med uppåt positiv, standard `true`), `count` (om räknaren ska rulla med förloppet, standard `true`), `slide` (inskjutningsförskjutning, standard `1.6`), `decimals` (antal decimaler, standard `2`).
- `update(prog_li, unit?, alpha?)`: uppdaterar siffror och positioner per post utifrån `0..1`-förlopp och en realtidsproportionsfaktor; när förloppet närmar sig `1` fastnar värdet automatiskt vid exakta slutvärdet, DOM-skrivningar släpps över när inget förändrats; returnerar om en uppdatering skedde under aktuell ram.
- Gränsfall: ingen enhetssuffix visas, siffror med fast bredd används för att undvika flimmer i räkningen; när opaciteten för alla anmärkningar är `0.002` eller lägre tas `<svg>`-noden bort automatiskt; `unmount()` kan anropas idempotent.
