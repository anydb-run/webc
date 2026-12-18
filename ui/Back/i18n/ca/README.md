# Botó de retrocés circular amb efecte de vidre esmerilat

Botó de retrocés circular amb efecte de vidre esmerilat, amb les mateixes especificacions que els botons d'eines globals, que admet redireccions mitjançant enllaços i callbacks personalitzats per a clics.

## Exemple d'ús

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Paràmetres i valors de retorn

- `dom`: node host on es muntarà
- `href`: adreça de l'enllaç de redirecció, per defecte `'/'`; si es passa una cadena buida, es renderitza com un botó clicable
- `onTap(e)`: callback opcional per a clics
- Valor de retorn: `unmount()`, funció de neteja que elimina el node i allibera les subscripcions d'esdeveniments i d'idioma
