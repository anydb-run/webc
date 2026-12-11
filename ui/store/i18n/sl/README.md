# Branje in zapis ključev in vrednosti v lokalno trajno shrambo

Varen ovitek za branje in zapis nizov v brskalnikovem `localStorage`, združljiv s SSR-jem ali okolji brez dovoljenja za shranjevanje.

## Primer uporabe

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Izvoženi vmesniki

- `storeRead(key)`：Prebere nizovno vrednost za dani ključ; če shramba ni na voljo ali je vrednost prazna, vrne prazen niz
- `storeWrite(key, val)`：Zapiše nizovno vrednost za dani ključ; če je `key` prazen ali okolje tega ne podpira, operacijo tiho preskoči
