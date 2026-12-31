# Overlay for målnoteringer i tekniske tegninger

Vektor-overlay, der viser numeriske målnoteringer i realtid på WebGPU-tegningsfladen. Skarpt på højopløselige skærme uden ekstra teksturhukommelse eller shader-overhead. Noderne afmonteres automatisk, når målestokken trækkes tilbage.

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

- `Dim3d(host, spec_li, opt?)`: `host` er containeren, der bærer overlayet; `spec_li` er et array af måltupler `[x, y, value_units, align, prefix]`, hvor `align` kan have værdien `0` (venstrestillet), `1` (centreret) eller `2` (højrestillet), og `prefix` er valgfri (f.eks. diameter-symbolet `Ø `).
- Valgemulighed `opt`: `span` (kantlængde for visningsrammen, standard `128`), `font_size` (skriftstørrelse i SVG-brugerenheder, standard `3.25`), `ink` (normaliseret RGB-array), `flip_y` (om Y-aksen skal vendes, så op er positiv i WebGPU, standard `true`), `count` (om der tælles rullende med fremdriften, standard `true`), `slide` (indskydningsforskydning, standard `1.6`), `decimals` (antal decimaler, standard `2`).
- `update(prog_li, unit?, alpha?)`: Opdaterer tal og positioner efter hver postens `0..1`-fremdrift og realtidsskaleringsfaktor; når fremdriften nærmer sig `1`, snaples den automatisk til den præcise endværdi, og hvis intet ændres, springes DOM-skrivningen over; returnerer, om der opstod en opdatering i denne frame.
- Grænsetilfælde: Enhedssuffiks vises ikke, og fastbredde-cifre bruges for at undgå tællerygning; når alle annotationers transparens er `0.002` eller lavere, fjernes `<svg>`-noden automatisk; `unmount()` kan kaldes idempotent.
