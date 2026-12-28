# Centruota gradientinė įspausta antraštė

Skirtas puslapio viršuje esančiam centruotam didžiosios antraštės ir potekstės deriniui; aiškų gravūrinį tekstūros efektą pasiekia naudojant `background-clip: text` ir Crisp vidinį šešėlį.

## Prieigos pagrindai

Prisegus iškvieskite `init(title, brief?)`, kad sinchroniškai nustatytumėte pavadinimą ir antraštę. Jei antrasis argumentas praleidžiamas, antraštė išvaloma. Keičiant kalbą išsaugomas ankstesnis mazgas, o puslapiui sunaikinant iškvieskite `unmount()`.

## Naudojimo pavyzdys

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimali tarpplatformių komponentų biblioteka')
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: montavimo pagrindinis mazgas
- `title`: pagrindinės antraštės tekstas
- `brief`: paantraštės tekstas
- Grąžinama `[init, unmount]`, skirta turiniui atnaujinti ir komponentui atjungti
