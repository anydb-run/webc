# Centruota gradientinė įspausta antraštė

Skirtas puslapio viršuje esančiam centruotam didžiosios antraštės ir potekstės deriniui; aiškų gravūrinį tekstūros efektą pasiekia naudojant `background-clip: text` ir Crisp vidinį šešėlį.

## Naudojimo pavyzdys

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimali kelių platformų komponentų biblioteka')
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: montavimo pagrindinis mazgas
- `title`: pagrindinės antraštės tekstas
- `brief`: paantraštės tekstas
- Grąžina `[setTitle, setBrief, unmount]`: antraštės atnaujinimo, aprašo atnaujinimo ir išmontavimo valymo funkcijas
