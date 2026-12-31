# Inntastingsfelt der passordet kan vises

Kjør `webc add InputPassword`. Komponenten gjenbruker de flytende etikettene og det native inntastingsfeltet fra [Input](https://webc.site/zh/ui/Input). Klikk på øyeikonet til høyre for å veksle mellom å vise og skjule passordet, mens inntastingsverdien og markørens posisjon bevares.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nytt passord', 'Angi nytt passord')
```

- `InputPassword(dom, value?, cls?)` skjuler passordet som standard, og startverdien er tom. `cls` støtter [Input-stilene](https://webc.site/zh/ui/Input) som `Sm` og `Err`.
- Ved innlogging brukes `current-password` som standard. Ved registrering eller tilbakestilling av passordet settes `input.autocomplete` til `new-password`.
- `init(label, hint?)` oppdaterer både etiketten og fokushintet på én gang. Hvis hintet utelates, fjernes det gamle hintet. Denne funksjonen kan kalles i `$i18n`-tilbakekallet. Skjermleserteksten for visningsknappen oppdateres automatisk av komponenten.
- Når `input.disabled = true` er satt, skjules visningsknappen. Kall `unmount()` for å tømme passordet og fjerne noden og lytterne.
