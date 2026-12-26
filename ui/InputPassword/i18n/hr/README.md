# Polje za unos koje omogućuje pregled lozinke

Pokrenite `webc add InputPassword`. Komponenta ponovno koristi plutajuću oznaku i izvorno polje za unos iz [Inputa](https://webc.site/zh/ui/Input). Kliknite ikonu oka s desne strane za preklop prikazivanja i skrivanja, pri čemu se vrijednost unosa i položaj kursora zadržavaju.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nova lozinka', 'Unesite novu lozinku')
```

- `InputPassword(dom, value?, cls?)` zadanice skriva lozinku, a početna vrijednost je prazna. `cls` podržava [stilove komponente Input](https://webc.site/zh/ui/Input), poput `Sm` i `Err`.
- Za prijavu se zadanice koristi `current-password`. Pri registraciji ili resetiranju lozinke postavite `input.autocomplete` na `new-password`.
- `init(label, hint?)` odjednom ažurira oznaku i uputu za fokusiranje; ako se uputa izostavi, stara se uputa briše. Može se pozvati unutar povratne funkcije `$i18n`. Tekst za čitač zaslona gumba za pregled ažurira sama komponenta.
- Postavljanjem `input.disabled = true` skriva se gumb za pregled. Pozivom `unmount()` briše se lozinka te uklanjaju čvor i slušatelji događaja.
