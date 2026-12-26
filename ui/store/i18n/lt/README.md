# Vietinis nuolatinių raktų ir reikšmių skaitymas bei rašymas

Saugiai apgaubia naršyklės `localStorage` eilučių skaitymą ir rašymą, suderinama su SSR arba aplinkomis be saugojimo teisių.

## Pagrindiniai integravimo punktai

Pateikite netuščią saugojimo rakto reikšmę ir reikšmės eilutę. `storeRead(key)` grąžina tuščią eilutę, jei nėra įrašo arba saugykla nepasiekiama. Kai reikia išsaugoti struktūruotus duomenis, kodavimo būdą parenka kviečiantysis. Skirtingi komponentai naudoja atskirus raktus, kad vienas nekeltų kito pageidavimų.

## Naudojimo pavyzdys

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksportuojami sąsajos metodai

- `storeRead(key)`：eilučių tipo raktų ir reikšmių skaitymas; jei saugojimo aplinka nepalaikoma arba reikšmė tuščia, grąžinama tuščia eilutė
- `storeWrite(key, val)`：eilučių tipo raktų ir reikšmių rašymas; jei `key` tuščias arba aplinka nepalaiko, operacija tyliai praleidžiama
