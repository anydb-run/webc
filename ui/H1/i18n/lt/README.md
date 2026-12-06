# Centruota metalinio gradiento antraštė

Skirta centrinei didelei antraštei ir paantraštei puslapio viršuje, su subtiliu metalo tekstūros gradientu ir lengvo svorio aprašo maketavimu.

## Naudojimo pavyzdys

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimali kelių platformų komponentų biblioteka')
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: montavimo pagrindinis mazgas
- `title`: pagrindinės antraštės tekstas
- `brief`: paantraštės tekstas
- Grąžina `[setTitle, setBrief, unmount]`: antraštės atnaujinimo, aprašo atnaujinimo ir išmontavimo valymo funkcijas
