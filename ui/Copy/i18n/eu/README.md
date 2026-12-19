# Ikono-botoiaren osagaia: bat-bateko kopiatzea (burbuila-ohar eta berreskuratze automatikoarekin)

Hoverean, «Kopiatu» agertzen da. Arbelan idatzi ondoren, «Kopiatuta» agertzen da; nabigatzaileak idaztea ukatzen badu, «Kopiatzeak huts egin du» agertzen da. Abisua bi segundoren buruan automatikoki hasierako egoerara itzultzen da.

## Konexio-puntuak

Pasatu testua lortzeko funtzioa `Copy(dom, textGet)`-era. Adibidez, sarrera-koadroaren edukia kopiatzeko, erabili `Copy(dom, () => input.value)`, eta balioa klik egitean bakarrik irakurri. Testua aldatzean ez da berriz muntatzeko beharrik. Orria uztean, deitu itzultzen duen desmuntaketa-funtzioari.

## Erabilera-adibidea

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametroen azalpena

- `dom`: muntatzeko helmuga-nodoa
- `textGet()`：klik bakoitzean kopiatu beharreko testua irakurtzen duen funtzioa; kate bat itzuli behar du beti
- Itzulitako balioa: `unmount()` garbitze-funtzioa, gertaerak, timer-ak eta hizkuntza-harpidetza suntsitzeko
