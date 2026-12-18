# Etiketaren arabera txartelak iragartzeko beherako hautagailua

Zerbitzariak zuzenean itzultzen duen `.TagFilter` beherako hautagailua (`ui/Select`-en DOM egitura) interaktibo den `Select` batera hidratatu; etiketa hautatzean, ezkutatu scope barruko bat ez datozen `.TlCard` guztiak eta txartel ikusgarririk ez dituen `.TlYear` guztiak.

## Erabilera-adibidea

```js
// Orrialdeak zuzenean itzultzen duen edo klonatutako scope barruan .TagFilter eta .TlCard[data-tag] daude
const un = tagFilter(scope)
```

## Konbentzioak

- Aukeren nodoek `.Opt[data-val]` dute; `data-val` hutsak denak adierazten du; `.OptTxt` etiketaren izena da, eta, aukeran, `.OptMeta` artikulu kopurua adieraz dezake
- Txartelak `.TlCard[data-tag]` dira, espazioz bereizitako etiketa-slug-ekin
- Desinstalatzeko funtzio bat itzultzen du; klonatutako panelaren edukira berriro deitu daiteke, bakoitza bere kabuz iragazteko
