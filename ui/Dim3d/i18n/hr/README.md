# Preklopni sloj dimenzijskih oznaka u tehničkom crtaću

Vektorski preklopni sloj koji uz WebGPU crtačku ravninu prikazuje numeričke oznake u realnom vremenu. Ostaje oštar i na ekranima visoke rezolucije, bez dodatne memorije tekstura ni troška shadera; nakon povlačenja ravnala čvor se automatski odjava.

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

- `Dim3d(host, spec_li, opt?)`: `host` je spremnik koji nosi preklopni sloj; `spec_li` je niz n-arki oznaka `[x, y, value_units, align, prefix]`, pri čemu `align` poprima `0` (lijevo poravnavanje), `1` (centrirano), `2` (desno poravnavanje), a `prefix` je opcionalan (npr. simbol promjera `Ø `).
- Opcije `opt`: `span` (dužina strane vidnog polja, zadano `128`), `font_size` (veličina fonta u SVG korisničkim jedinicama, zadano `3.25`), `ink` (normalizirani RGB niz), `flip_y` (okretanje Y-ose da bi odgovaralo WebGPU konvenciji prema gore kao pozitivno, zadano `true`), `count` (pokretno brojanje uz napredak, zadano `true`), `slide` (pomak kliznog ulaska, zadano `1.6`), `decimals` (broj decimalnih mjesta, zadano `2`).
- `update(prog_li, unit?, alpha?)`: za svaku stavku osvježava brojku i položaj na temelju napretka `0..1` i omjera u realnom vremenu; kad napredak dosegne `1`, vrijednost se automatski prilepi na točno završno stanje; ako nema promjene, upis u DOM se preskoči; vraća je li se u ovoj okviri izvršilo osvježenje.
- Granični uvjeti: sufiksi jedinica se ne prikazuju, koriste se brojke jednakog širokog karaktera radi izbjegavanja treperenja brojanja; kad je prozirnost svih oznaka niža ili jednaka `0.002`, čvor `<svg>` se automatski ukloni; `unmount()` može se idempotentno pozvati.
