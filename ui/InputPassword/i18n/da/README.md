# Inputfelt hvor adgangskode kan vises

Kør `webc add InputPassword`. Komponenten genbruger [Input](https://webc.site/zh/ui/Input)'s svævende etiket og native inputfelt. Klik på øjenikonet til højre for at skifte mellem at vise og skjule. Indtastet værdi og markørposition bevares.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Ny adgangskode', 'Angiv ny adgangskode')
```

- `InputPassword(dom, value?, cls?)` skjuler adgangskoden som standard; startværdien er tom. `cls` understøtter f.eks. `Sm`, `Err` m.fl. i [Input-stil](https://webc.site/zh/ui/Input).
- Login bruger som standard `current-password`. Ved registrering eller nulstilling af adgangskode sættes `input.autocomplete` til `new-password`.
- `init(label, hint?)` opdaterer etiket og fokusbesked på én gang; udelader man besked, fjernes den gamle. Kan kaldes i `$i18n`-callback. Skærmlæserteksten på visningsknappen opdateres af selve komponenten.
- Når `input.disabled = true` er indstillet, skjules visningsknappen. Kal `unmount()` for at rydde adgangskoden, fjerne node og lyttere.
