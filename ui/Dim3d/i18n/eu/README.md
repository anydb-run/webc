# Marrazketa teknikoko dimentsio-etiketen gainjartze geruza

WebGPU marrazketa-planoarekin batera denbora errealeko balio-etiketak erakusten dituen gainjartze bektoriala. Bereizmen handiko pantailan argi mantentzen da, testura-memoriarik eta shader-kosturik gehigarririk gabe; erregela bildu ondoren nodoak automatikoki deskargatzen dira.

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

- `Dim3d(host, spec_li, opt?)`: `host` gainjartzea jasotzen duen edukiontzia da; `spec_li` etiketa-tuplen arraya da `[x, y, value_units, align, prefix]`, non `align` balioak `0` (ezkerreko lerrokatzea), `1` (erdiko lerrokatzea), `2` (eskuineko lerrokatzea) diren, eta `prefix` hautazkoa da (adibidez, diametro-ikurra `Ø `).
- `opt` aukerak: `span` (ikuspuntu-koadroaren albo-luzera, lehenetsia `128`), `font_size` (SVG erabiltzaile-unitateetako letra-tamaina, lehenetsia `3.25`), `ink` (RGB balio normalizatuen arraya), `flip_y` (Y ardatza irauliko den WebGPUren goranzko positiboarekin bat egiteko, lehenetsia `true`), `count` (aurrerapenarekin batera zenbatuko den kontagailua, lehenetsia `true`), `slide` (sartze-desplazamendua, lehenetsia `1.6`), `decimals` (hamartarren kopurua, lehenetsia `2`).
- `update(prog_li, unit?, alpha?)`: elementu bakoitzaren `0..1` aurrerapenaren eta denbora errealeko eskala-faktorearen arabera zenbakiak eta posizioak eguneratzen ditu; aurrerapena `1`etik gertu dagoenean automatikoki itsasten da azken balio zehatzera; aldaketarik ez dagoenean DOM idazketa saihesten du; fotograma honetan eguneraketarik gertatu den itzultzen du.
- Erpin-baldintzak: ez du unitate-atzerizkirik erakusten; zifra monóespaziatuak erabiltzen ditu kontaketaren dardara saihesteko; etiketa guztien opakutasuna `0.002` edo txikiagoa denean, `<svg>` nodoa automatikoki kentzen da; `unmount()` modu idempotentean dei daiteke.
