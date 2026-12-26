# Overlaylaag voor dimensionering van technische tekeningen

Een vectoroverlay die in combinatie met het WebGPU-tekenvlak realtime numerieke annotaties weergeeft. Blijft scherp op schermen met hoge resolutie, zonder extra textuurgeheugen- of shader-overhead; de node wordt automatisch afgeketen nadat de schaal is ingetrokken.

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

- `Dim3d(host, spec_li, opt?)`: `host` is de container die de overlaylaag huisvest; `spec_li` is een array van annotatietuppels `[x, y, value_units, align, prefix]`, waarbij `align` de waarde `0` (links uitgelijnd), `1` (gecentreerd) of `2` (rechts uitgelijnd) kan aannemen, en `prefix` optioneel is (bijv. het diameter-symbool `Ø `).
- Opties `opt`: `span` (zijdelengte van het zichtvenster, standaard `128`), `font_size` (lettergrootte in SVG-gebruikersunits, standaard `3.25`), `ink` (genormaliseerde RGB-array), `flip_y` (of de Y-as wordt omgekeerd om te corresponderen met de positieve-omhoog-conventie van WebGPU, standaard `true`), `count` (of de teller mee met de voortgang meeloopt, standaard `true`), `slide` (inschuif-afstand, standaard `1.6`), `decimals` (aantal decimalen, standaard `2`).
- `update(prog_li, unit?, alpha?)`: updateert de cijfers en positie op basis van de voortgang (`0..1`) per item en de realtime schalingsfactor; wanneer de voortgang bijna `1` bereikt, wordt automatisch vastgezet op de exacte eindwaarde, en bij geen veranderingen wordt het DOM-schrijven overgeslagen; retourneert of er in het huidige frame een update heeft plaatsgevonden.
- Randvoorwaarden: geen eenheidssuffix weergeven en monospaced cijfers gebruiken om tellertrilling te voorkomen; als de transparantie van alle annotaties niet hoger is dan `0.002`, wordt de `<svg>`-node automatisch verwijderd; `unmount()` kan idempotent worden aangeroepen.
