# Munkatérkép méretmegjelölő felülréteg

Vektoros felülréteg, amely a WebGPU rajzfelülettel együttműködve valós idejű numerikus annotációkat jelenít meg. Nagy felbontású kijelzőn éles marad, nem okoz plusz textúra-élem- vagy shader-terhelést; a vonalzó visszavonása után a csomópontot automatikusan leválasztja.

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

- `Dim3d(host, spec_li, opt?)`: a `host` a felülréteget befogadó konténer; a `spec_li` az annotációs tupleok `[x, y, value_units, align, prefix]` listája, ahol az `align` értéke `0` (balra igazítás), `1` (középre igazítás), `2` (jobbra igazítás), a `prefix` pedig opcionális (pl. átmérőjel: `Ø `).
- Az `opt` lehetőségei: `span` (nézetkeret élszáma, alapérték: `128`), `font_size` (SVG felhasználói egységben mért betűméret, alapérték: `3.25`), `ink` (normalizált RGB-tömb), `flip_y` (a Y-tengely fordítása a WebGPU felfelé pozitív irányával való egyezéshez, alapérték: `true`), `count` (haladás szerinti számlálás engedélyezése, alapérték: `true`), `slide` (csúszó bejövő eltolás, alapérték: `1.6`), `decimals` (tizedesjegyek száma, alapérték: `2`).
- `update(prog_li, unit?, alpha?)`: elemenkénti `0..1` haladás és valós idejű arányszám szerint frissíti a számokat és a pozíciókat; amikor a haladás közelít a `1`-hez, automatikusan a pontos végtértékhez ragad; változás hiányában kihagyja a DOM-írásokat; azt adja vissza, hogy az adott keretben történt-e frissítés.
- Határfeltételek: nincs mértékegységszó utáni szuffix, monospace számjegyeket használva elkerülhető a számlálás remegése; ha minden annotáció átlátszósága nem haladja meg a `0.002` értéket, a `<svg>` csomópont automatikusan eltávolításra kerül; az `unmount()` idempotens.
