# Inžinerinio piešinio matmenų ženklinimo sluoksnis

Vektorinis sluoksnis, suderintas su WebGPU piešimo plokštuma, rodantis realaus laiko skaitines anotacijas. Aukštos raiškos ekranuose išlieka aiškumas; be papildomo tekstūrų atminties ir shaderių krūvio. Po skalenės paslėpimo mazgas automatiškai atsisiunčiamas.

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

- `Dim3d(host, spec_li, opt?)`: `host` – konteineris, laikantis sluoksnį; `spec_li` – anotacijų tulpės masyvas `[x, y, value_units, align, prefix]`, kur `align` ima `0` (kairinys), `1` (centrinis), `2` (dešininis); `prefix` – nep būtinas (pvz., skersmens simbolis `Ø `).
- Parinktys `opt`: `span` (vaizdo rėmo krašties ilgis, numatyta `128`), `font_size` (SVG naudotojo vienetų šrifto dydis, numatyta `3.25`), `ink` (RGB normalizuotas masyvas), `flip_y` (ar apversti Y ašį, kad atitiktų WebGPU teigiamą kryptį į viršų, numatyta `true`), `count` (ar skaičiuoti, sekant progresą, numatyta `true`), `slide` (įslydimo poslėkis, numatyta `1.6`), `decimals` (kūpinių skaičius, numatyta `2`).
- `update(prog_li, unit?, alpha?)`: atnauja skaičius ir pozicijas pagal kiekvieno elemento `0..1` progresą bei realaus laiko masto koeficientą; kai progresas artėja prie `1`, automatiškai prilimpa prie tikslios galutinės reikšmės; be pokyčių praleidžiamas DOM užrašymas; grąžina, ar šiame kadre buvo atlikto atnaujinimo.
- Ribos sąlygos: vienetų prefiksai nerodomi; naudojami monospaciniai skaičiai, kad išvengtumėte skaičiavimo virpesio. Kai visų žymių skaidrumas neviršija `0.002`, `<svg>` mazgas automatiškai pašalinamas; `unmount()` galima kvazuoti idempentiškai.
