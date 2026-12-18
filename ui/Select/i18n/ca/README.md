# Selector desplegable de vidre líquid

Control desplegable flotant de vidre esmerilat personalitzat mitjançant funcions pures, compatible amb l'actualització dinàmica del text de les opcions en temps d'execució, el canvi amb les tecles de direcció del teclat i el tancament mitjançant clics externs.

## Exemple d'ús

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Paràmetres i valors de retorn

- `dom`: node host on es munta
- `opt_li`: llista de tuples d'opcions `[[value, label, meta?], ...]`; `meta` és el text auxiliar atenuat de la dreta, com ara el nombre d'articles, amb xifres monoespaçades
- `val`: valor seleccionat per defecte
- Els nodes d'opció porten `data-val` (valor), `.OptTxt` (text) i `.OptMeta` (text auxiliar) opcional, per facilitar la rehidratació segons el DOM després de clonar-los
- `onChange(val)`: callback de canvi d'opció
- Retorna `{ setVal, getVal, setOpts, unmount }`: funcions per establir i obtenir el valor, actualitzar dinàmicament les opcions i desmuntar i netejar els recursos
