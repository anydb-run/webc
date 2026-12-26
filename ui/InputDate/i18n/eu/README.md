# Egunak, hilabeteak eta urteak eskuz sartu edo egutegitik aukeratu daitezke

Aukeratu zehaztasuna behar adina. Abiadarako data `InputDate` erabiliz, fakturazko hilabetea `InputMonth` erabiliz eta graduazio-urtea `InputYear` erabiliz adierazi. Hilabeteak eta urteek ez dute egun edo hilabete fiktizioak osatzen.

```js
const departure = InputDate(form)
departure.init('Abiadarako data')
```

## Sartzea eta aukeratzea

- Sartu `20280229`, `2028/2/29` edo `2028-2-29`; Enter sakatu edo sarrera-kutxatik irten ondoren, guztiek `2028-02-29` formatuan erakusten dute. Data baliogabeak jatorrizko testuaren moduan geratzen dira eta abisua erakusten da; Esc sakatuta aurreko balio baliagarria berreskuratzen da.
- Egin klik eskuineko egutegian edo sakatu ↓ sarrera-kutxan zabaltzeko. Goiko urtea edo hilabetea klikatuta zuzenean aukera daiteke; ezkerreko eta eskuineko botoiek orriak aldatzen dituzte. Astea astelehenean hasten da.
- Kutxetako norabide-teklak erabiliz mugitu; Page Up eta Page Down teklekin orriak aldatu, eta Enter edo Espazioa sakatuz hautatu. Esc sakatuz itxi; arakatzean ez da hautatutako balioa aldatzen.
- Behean garbitu daiteke, edo gailuaren tokiko datari jarraituz gaurkoa, hilabetekoa edo urtekoa aukeratu.

## Zehaztasuna eta itzulketa-balioak

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Fakturazko hilabetea')
bill.setVal('2026-06')
graduation.init('Graduazio-urtea')
graduation.setVal('2024')
```

- Modulu berak lehenetsiz `InputDate` esportatzen du, eta izenez `InputMonth` eta `InputYear` esportatzen ditu. Hiru sarrera-puntuek ontzia eta, aukeran, `onChange(value)` onartzen dute.
- Balioak, hurrenez hurren, `YYYY-MM-DD`, `YYYY-MM` eta `YYYY` dira; urteen tartea 0001etik 9999ra da. Garbitzean `''` da. Erabiltzaileak bidalitako balio baliagarria aldatzean soilik jakinarazten da.
- `init(label)` funtzioak irtetako etiketa eguneratzen du. Hizkuntza aldatzean berriz deitu daiteke; sarrera, aukeraketa eta arakatze-posizioa gordetzen ditu.
- `setVal(text, notify = false)` funtzioak idazten eta formatua antolatzen du. Arrakastaz `true` itzultzen du; baliogabea bada, `false` itzultzen du eta jatorrizko balioa gordetzen du. `true` pasatuz gero, balioa aldatzean jakinarazten du.
- `getVal()` funtzioak azken bidalketan lortutako balio baliagarria itzultzen du. `input` sarrera-kutxa jatorra da, eta `name`, `required` eta `disabled` ezarri ahal zaizkio. Bidali gabeko jatorrizko testua irakurtzeko, erabili `input.value`.
- `unmount()` funtzioak egutegia ixten du, eta elementuak eta entzuleak kentzen ditu.
