# Rund knapp for tilbake med frosted glass

Rund knapp for tilbake med frosted glass som er i tråd med spesifikasjonene for globale verktøyknapper. Støtter lenkeoverspring og tilpassede klikk-tilbakerøp.

## Brukseksempel

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametere og returverdier

- `dom`: Vertsnoden som knappen festes til
- `href`: Lenkeadressen for overspring, standardverdien er `'/'`; hvis en tom streng sendes inn, renderes den som en klikkbar knapp
- `onTap(e)`: Valgfri klikk-tilbakerøp
- Returverdi: `unmount()`-ryddingsfunksjon, fjerner noden og frigjør hendelser og språkabonnementer
