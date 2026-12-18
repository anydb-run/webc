# Vietinis nuolatinių raktų ir reikšmių skaitymas bei rašymas

Saugiai apgaubia naršyklės `localStorage` eilučių skaitymą ir rašymą, suderinama su SSR arba aplinkomis be saugojimo teisių.

## Naudojimo pavyzdys

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksportuojami sąsajos metodai

- `storeRead(key)`：eilučių tipo raktų ir reikšmių skaitymas; jei saugojimo aplinka nepalaikoma arba reikšmė tuščia, grąžinama tuščia eilutė
- `storeWrite(key, val)`：eilučių tipo raktų ir reikšmių rašymas; jei `key` tuščias arba aplinka nepalaiko, operacija tyliai praleidžiama
