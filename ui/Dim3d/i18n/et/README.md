# Insenerijoonistuse mõõtmete märkimise ülekate

WebGPU kujunduspinna koostöös reaalajas arvulisi märgistusi kuvav vektorikiht. Suure eraldusvõimega ekraanidel jääb selgeks, ilma lisaks tekstuurimälumaksmata ja shaderi kulu. Pärast lineaali kokkuvoldimist eemaldatakse sõlm automaatselt.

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

- `Dim3d(host, spec_li, opt?)`: `host` on kihti kandev konteiner; `spec_li` on märgistustuplede massiiv `[x, y, value_units, align, prefix]`, kus `align` võtab väärtuse `0` (vasakjoondus), `1` (keskendamine), `2` (paremjoondus), `prefix` on valikuline (nt läbimõõdu sümbol `Ø `).
- Valikud `opt`: `span` (vaatekasti külje pikkus, vaikimisi `128`), `font_size` (SVG kasutajaidendi fonti suurus, vaikimisi `3.25`), `ink` (RGB normeeritud massiiv), `flip_y` (kas pöörata Y-telge, et vastaks WebGPU positiivsele üles suunale, vaikimisi `true`), `count` (kas edasiminekuga rullitult lugeda, vaikimisi `true`), `slide` (libisemiskaldus, vaikimisi `1.6`), `decimals` (koma järgune tänamärkide arv, vaikimisi `2`).
- `update(prog_li, unit?, alpha?)`: iga elementi `0..1` edasiminekuga ja reaalajas skaleerit teguriga arvud ja asendid uuendatakse; edasiminekule `1` lähenedes kinnitatakse automaatselt täpse lõppväärtusele; muutuste puudumisel vahelejäetakse DOM-i kirjutamine; tagastab, kas käesoleval kaadril toimus uuendus.
- Piirtingimused: ühikuliidet ei kuvata; kasutatakse fikseeritud laiusega numbreid, et vältida lugemise kolinemist; kui kõikide märgistuste läbipaistvus ei ületa `0.002`, eemaldatakse `<svg>` sõlm automaatselt; `unmount()` on idempotentne.
