# Vrstva znázornenia rozmerov technického kreslenia

Vektorová vrstva pre zobrazenie rýchlych číselových popiskov v súprave s kresľovou rovinou WebGPU. Na displejoch s vysokým rozlíšením ostáva ostro, bez dodatočnej textúrovej pamäte ani nárokov na shader. Po stiahnutí pravítka sa uzol automaticky odpojí.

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

- `Dim3d(host, spec_li, opt?)`: `host` je kontajner nesúci vrstvu; `spec_li` je pole poznámkových trojíc `[x, y, value_units, align, prefix]`, kde `align` nadobúda hodnoty `0` (ľavé zarovnanie), `1` (vycentrovanie), `2` (pravé zarovnanie); `prefix` je nepovinný (napr. symbol priemeru `Ø `).
- Možnosti `opt`: `span` (dĺžka hrany viewportu, výchozí `128`), `font_size` (veľkosť písma v užívateľských jednotkách SVG, výchozí `3.25`), `ink` (normalizované RGB pole), `flip_y` (či preklopiť os Y tak, aby korešpondovala s WebGPU, kde smer nahor je kladný, výchozí `true`), `count` (či s pokrokom preotáčať odpočet, výchozí `true`), `slide` (posun pri vjazde, výchozí `1.6`), `decimals` (počet desatinných miest, výchozí `2`).
- `update(prog_li, unit?, alpha?)`: podľa pokroku `0..1` každého prvku a v reálnom čase úmerného faktora aktualizuje čísla a polohy; keď sa pokrok približuje k `1`, automaticky pripne presnú konečnú hodnotu; ak sa nič nezmení, preskočí zápis do DOM; vráti, či sa v tejto snímke vyskytla aktualizácia.
- Hraničné podmienky: jednotkové pripony sa nezobrazujú, používajú sa číslice s konštantnou šírkou, aby sa predišlo trepaniu odpočtu; ak je priehľadnosť všetkých poznámok najviac `0.002`, automaticky sa odstráni uzol `<svg>`; `unmount()` možno volať idempotentne.
