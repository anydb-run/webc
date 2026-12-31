# Vrstva kót rozměrů v technické kresbě

Vektorová vrstva zobrazení reálných číselných kót, která spolupracuje s kreslicím plátnem WebGPU. Na displejích s vysokým rozlišením zůstává ostrá, bez dodatečných nákladů na texturovou paměť a shadery; po stažení kót se uzel automaticky odpojí.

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

- `Dim3d(host, spec_li, opt?)`: `host` je kontejner nesoucí vrstvu; `spec_li` je pole kótovacích trojic `[x, y, value_units, align, prefix]`, kde `align` nabývá hodnot `0` (zarovnání vlevo), `1` (střed), `2` (zarovnání vpravo); `prefix` je volitelný (např. symbol průměru `Ø `).
- Možnosti `opt`: `span` (délka hrany viewportu, výchozí `128`), `font_size` (velikost písme v uživatelských jednotkách SVG, výchozí `3.25`), `ink` (normalizované pole RGB), `flip_y` (zda převrátit osu Y pro shodu s WebGPU, kde nahoru je kladný směr, výchozí `true`), `count` (zda při pokroku provádět kroužkové inkrementování, výchozí `true`), `slide` (ofs zasunutí, výchozí `1.6`), `decimals` (počet desetinných míst, výchozí `2`).
- `update(prog_li, unit?, alpha?)`: podle pokroku `0..1` každé položky a aktuálního měřítka aktualizuje čísla i pozice; když se pokrok blíží k `1`, automaticky se přichytí na přesnou koncovou hodnotu; při bezvýznamné změně přeskočí zápis do DOM; vrací, zda se ve tomto snímku uskutečnila aktualizace.
- Mezní podmínky: jednotkové přípony se nezobrazují, používají se monospační číslice, aby se předešlo chvění při inkrementaci; když je průhlednost všech kót nejvýše `0.002`, uzel `<svg>` se automaticky odstraní; `unmount()` lze volat idempotentně.
