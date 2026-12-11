# Selector desplegable de vidre líquid

Control desplegable flotant de vidre esmerilat personalitzat mitjançant funcions pures, compatible amb l'actualització dinàmica del text de les opcions en temps d'execució, el canvi amb les tecles de direcció del teclat i el tancament mitjançant clics externs.

## Exemple d'ús

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Paràmetres i valors de retorn

- `dom`: node host on es munta
- `opt_li`: llista d'opcions, admet un array de cadenes o un array bidimensional `[value, label]`
- `val`: valor seleccionat per defecte
- `onChange(val)`: callback de canvi d'opció
- Retorna `{ setVal, getVal, setOpts, unmount }`: funcions per establir i obtenir el valor, actualitzar dinàmicament les opcions i desmuntar i netejar els recursos
