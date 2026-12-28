# Invoerveld met zichtbaar wachtwoord

Voer `webc add InputPassword` uit. Het component hergebruikt het zwevende label en het native invoerveld van [Input](https://webc.site/zh/ui/Input). Klik op het oog-icoon rechts om het wachtwoord zichtbaar of verborgen te maken; de invoerwaarde en cursorpositie blijven behouden.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nieuw wachtwoord', 'Voer een nieuw wachtwoord in')
```

- `InputPassword(dom, value?, cls?)` verbergt het wachtwoord standaard; de beginwaarde is leeg. `cls` ondersteunt [Input-stijlen](https://webc.site/zh/ui/Input) zoals `Sm` en `Err`.
- Bij het inloggen wordt standaard `current-password` gebruikt. Stel bij registratie of wachtwoordreset `input.autocomplete` in op `new-password`.
- `init(label, hint?)` werkt in één keer het label en de focus-hint bij. Wordt de hint weggelaten, dan wordt de oude hint gewist. Kan worden aangeroepen in een `$i18n`-callback. De schermlezer-tekst van de zichtbaarheidsknop wordt automatisch door het component bijgewerkt.
- Als `input.disabled = true` wordt ingesteld, wordt de zichtbaarheidsknop verborgen. Roep `unmount()` aan om het wachtwoord te wissen en het knooppunt en de listeners te verwijderen.
