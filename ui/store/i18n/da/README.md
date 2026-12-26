# Lokale vedvarende nøgle-værdi-par: læs og skriv

Sikker indkapsling af browserens `localStorage`-læsning og -skrivning af strenge, kompatibel med SSR eller miljøer uden lagerrettigheder.

## Vigtige punkter ved integrering

Overfør en ikke-tom lagernøgle og en værdistreng. `storeRead(key)` returnerer en tom streng, hvis der ikke findes nogen post, eller hvis lageret ikke er tilgængeligt. Når strukturerede data skal gemmes, vælger den kaldende part kodningsmetoden. Forskellige komponenter skal bruge separate nøgler for at undgå at overskrive hinandens præferencer.

## Brugseksempel

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksporterede grænseflader

- `storeRead(key)`: Læser en strengværdi; returnerer tom streng, hvis der ikke findes lagermiljø eller værdien er tom
- `storeWrite(key, val)`: Skriver en strengværdi; springer stille over, hvis `key` er tom eller miljøet ikke understøtter det
