# Invoervak waar die wagwoord besigtig kan word

Voer `webc add InputPassword` uit. Die komponent hergebruik die drywende etiket en die inheemse invoervak van [Input](https://webc.site/zh/ui/Input). Klik op die oog-ikoon aan die regterkant om die wagwoord te wys of te verberg, terwyl die invoerwaarde en kursorposisie behoue bly.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nuwe wagwoord', 'Voer asseblief die nuwe wagwoord in')
```

- `InputPassword(dom, value?, cls?)` verberg die wagwoord verstek en het 'n leë beginwaarde. `cls` ondersteun [Input-stylle](https://webc.site/zh/ui/Input) soos `Sm` en `Err`.
- Vir aanmelding word `current-password` verstek gebruik. Stel `input.autocomplete` op `new-password` wanneer 'n gebruiker registreer of 'n wagwoord herstel.
- `init(label, hint?)` werk die etiket en fokusopsomming een keer op; as die opsomming weggelaat word, word die vorige opsomming uitgevee. Dit kan binne die `$i18n`-terugroepfunksie aangeroep word. Die skermleserteks van die besigtigingsknoppie word deur die komponent self opgewerk.
- Stel `input.disabled = true` om die besigtigingsknoppie te verberg. Roep `unmount()` aan om die wagwoord uit te vee en die knoop en luisteraars te verwyder.
