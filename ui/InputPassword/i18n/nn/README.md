# Inntastingsfelt der passordet kan visast

Køyre `webc add InputPassword`. Komponenten gjenbrukar den flytande etiketten og det native inntastingsfeltet frå [Input](https://webc.site/zh/ui/Input). Klikk på augeikonet til høgre for å slå av og på vising av passordet, medan inntastingsverdien og markørposisjonen blir verande.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nytt passord', 'Skriv inn nytt passord')
```

- `InputPassword(dom, value?, cls?)` skjuler passordet som standard, og startverdien er tom. `cls` støttar [Input-stilane](https://webc.site/zh/ui/Input) som `Sm` og `Err`.
- Innlogginga brukar `current-password` som standard. Ved registrering eller tilbakestilling av passordet set du `input.autocomplete` til `new-password`.
- `init(label, hint?)` oppdaterer etiketten og fokushintet på éin gong. Dersom hintet blir utelaten, blir det gamle hintet fjerna. Kan kallast innanfor `$i18n`-tilbakekallet. Skjermlesarteksten for visingsknappen oppdaterast av sjølve komponenten.
- Når du set `input.disabled = true`, blir visingsknappen skjult. Kall `unmount()` for å tømme passordet og fjerne noden og lyttarane.
