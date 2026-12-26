# Herrialde edo eremuen bilatagarriko aukeraketa kutxa

Zabaldu zerrenda eta aukeratu zuzenean, edo sartu uneko hizkuntzako izena, ingelesezko izena, bi leterako eremu kodea edo telefono aurrekoderak iragazteko. Norabide teklak eta Sarrera (Enter) teklak erabiliz berretsi, Esc teklaz deusezta. Sarrera kutxak lokalizatutako izena erakusten du, eta itzulkiak egonkorren bi leterako eremu kodea itzultzen du.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` Lehenetsita, uneko interfazearen hizkuntzaren arabera hasierako eremua iragartzen da. Hizkuntza aldatzean, aukerak eta bilaketa testua gordetzen dira.
- `input` sarrera-eremu natiboa da. `getVal()` berretutako eskualde-kodea itzultzen du. `isEditing()` bilatzen ari dela adierazten du.
- `setVal(code, notify = false)` Hautaketa eguneratzen du; lehenetsita ez du erantzun-funtzioa abiarazten. `unmount()` Nodoak, entzuleak eta hizkuntza-harpidetakoak garbitzen ditu.
- Hautatzaileak [SelectSearch](https://webc.site/zh/ui/SelectSearch) ren teklatu-eragiketa eta korrikapen-barrutikulu birtuala erabiltzen ditu. [InputPhone](https://webc.site/zh/ui/InputPhone) k/arekin [country](https://webc.site/zh/ui/country) datuak partekatzen ditu. Eskualde bat behin bakarrik erakusten da; kode bat partekatzen duten eskualde desberdinak banan-banan hauta daitezke.
