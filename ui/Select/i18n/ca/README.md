# Selector desplegable lleuger i natiu

Un control desplegable lleuger que superposa un `select` natiu transparent amb una etiqueta de qualitat de vidre neutra, que ofereix una experiència emergent nativa tant en escriptori com en dispositius mòbils.

## Exemple d'ús

```js
const [setVal, getVal, unmount] = Select(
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
- Retorna `[setVal, getVal, unmount]`: funcions per establir el valor, obtenir-lo i netejar el desmuntatge
