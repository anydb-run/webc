# Lokalno trajno čitanje i zapisivanje ključeva i vrijednosti

Sigurno omotavanje čitanja i zapisivanja niza znakova u pregledničkom `localStorage`u, s kompatibilnošću za SSR ili okruženja bez dozvole za pohranu.

## Ključne točke integracije

Proslijedite ne-prazni ključ pohrane i niz vrijednosti. `storeRead(key)` vraća prazan niz ako ne postoji zapis ili pohrana nije dostupna. Kada je potrebno spremiti strukturirane podatke, pozivatelj odabire način kodiranja. Različite komponente trebaju koristiti zasebne ključeve kako bi se izbjeglo prekrivanje međusobnih postavki.

## Primjer uporabe

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Izvezena sučelja

- `storeRead(key)`: Čita vrijednost ključa kao niz znakova; u okruženju bez pohrane ili praznoj vrijednosti vraća prazan niz znakova
- `storeWrite(key, val)`: Zapisuje vrijednost ključa kao niz znakova; ako je `key` prazan ili okruženje nije kompatibilno, operacija se tiho preskače
