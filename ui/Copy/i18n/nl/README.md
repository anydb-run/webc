# Component voor een-klik-kopieerknop (met succesmelding en automatische reset)

Cross-platform kopieercomponent die op Web en Lynx met dezelfde functionele primitieven draait.

## Gebruiksvoorbeeld

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeschrijving

- `dom`: het doelknooppunt waaraan wordt gekoppeld
- `textGet`: de functie `() => string` die het te kopiëren tekst leest bij een klik om te kopiëren
- Teruggegeven waarde: `unmount()`-opruimfunctie, vernietigt gebeurtenissen en taalabonnementsmeldingen
