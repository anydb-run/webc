# Selector desplegable de vidre líquid

Control desplegable flotant de vidre esmerilat personalitzat mitjançant funcions pures, compatible amb l'actualització dinàmica del text de les opcions en temps d'execució, el canvi amb les tecles de direcció del teclat i el tancament mitjançant clics externs.

## Punts clau d'integració

Representa cada element amb `[value, label, meta?]`. Quan l'usuari el selecciona, es dispara `onChange(value)`. Quan el programa crida `setVal(value)`, l'actualització és silenciosa per defecte; si cal notificar-ho síncronament, passa `setVal(value, true)`. `init(opt_li, val?)` actualitza síncronament les opcions i el valor seleccionat: si s'omet el valor, es conserva la selecció encara vàlida; en cas contrari, es selecciona el primer element. En desmuntar, crida `unmount()`.

## Exemple d'ús

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Paràmetres i valors de retorn

- `dom`: node host on es munta
- `opt_li`: llista de tuples d'opcions `[[value, label, meta?], ...]`; `meta` és el text auxiliar atenuat de la dreta, com ara el nombre d'articles, amb xifres monoespaçades
- `val`: valor seleccionat per defecte
- Els nodes d'opció porten `data-val` (valor), `.OptTxt` (text) i `.OptMeta` (text auxiliar) opcional, per facilitar la rehidratació segons el DOM després de clonar-los
- `onChange(val)`: callback de canvi d'opció
- `Select(dom, onChange?)` retorna `{ init, setVal, getVal, unmount }`. `getVal()` llegeix el valor actual; `init` no dispara `onChange`.
