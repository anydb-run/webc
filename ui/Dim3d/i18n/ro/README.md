# Suprapunere de cote pentru desene tehnice

Suprapunere vectorială pentru afișarea în timp real a valorilor cotate pe planul de desen WebGPU. Rămâne clară pe ecranele de înaltă densitate, fără costuri suplimentare de memorie video pentru texturi sau pentru shader; nodul este descărcat automat după retragerea riglei.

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

- `Dim3d(host, spec_li, opt?)`: `host` este containerul care găzduiește suprapunerea; `spec_li` este matricea de tupluri de cote `[x, y, value_units, align, prefix]`, unde `align` ia valoarea `0` (aliniere stânga), `1` (centru), `2` (aliniere dreapta), iar `prefix` este opțional (de ex. simbolul de diametru `Ø `).
- Opțiunea `opt`: `span` (lungimea laturii cadrului de vizualizare, implicit `128`), `font_size` (dimensiunea fontului în unități SVG de utilizator, implicit `3.25`), `ink` (vector normalizat RGB), `flip_y` (se inversează axa Y pentru a corespunde convenției WebGPU cu susul pozitiv, implicit `true`), `count` (decontează în funcție de progres, implicit `true`), `slide` (deplasare la intrare, implicit `1.6`), `decimals` (numărul de zecimale, implicit `2`).
- `update(prog_li, unit?, alpha?)`: actualizează valorile și pozițiile în funcție de progresul `0..1` al fiecărui element și de factorul de scalare în timp real; când progresul se apropie de `1`, se fixează automat la valoarea finală exactă; dacă nu s-au produs modificări, se omit scrierile în DOM; returnează dacă a avut loc o actualizare în cadrul curent.
- Condiții-limită: sufixul de unitate nu este afișat; se folosesc cifre cu lățime constantă pentru a evita tremurul la decontare; când transparența tuturor cotațiilor nu depășește `0.002`, nodul `<svg>` este eliminat automat; `unmount()` poate fi apelat idempotent.
