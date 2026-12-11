# Eén-klik-kopieerknopcomponent (met speech-bubble-hint en automatische reset)

Compacte icon-knop voor kopiëren; na het zweven of klikken toont een zwevende speech-bubble de status en reset deze automatisch na twee seconden.

## Gebruiksvoorbeeld

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeschrijving

- `dom`: het doelknooppunt waaraan wordt gekoppeld
- `textGet`: de te kopiëren string of een functie die tekst leest `() => string`
- Terugkeerwaarde: `unmount()`-functie voor opruiming, die gebeurtenissen, timers en taalabonnementen verwijdert
