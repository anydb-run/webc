# Paroles ievades lauks ar redzamības pārslēgu

Izpildiet `webc add InputPassword`. Komponente izmanto [Input](https://webc.site/zh/ui/Input) peldošo etiķeti un natīvo ievades lauku. Nospiediet acs ikonu labajā pusē, lai pārslēgtu parolas redzamību, saglabājot ievadīto vērtību un kursora pozīciju.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Jauna parole', 'Lūdzu, ievadiet jaunu paroli')
```

- `InputPassword(dom, value?, cls?)` par noklusējumu slēpj paroli, sākotnējā vērtība ir tukša. Parametrs `cls` atbalsta `Sm`, `Err` u. c. [Input stilus](https://webc.site/zh/ui/Input).
- Pierakstīšanās par noklusējumu izmanto `current-password`. Reģistrējoties vai atiestatot paroli, `input.autocomplete` jāiestata uz `new-password`.
- `init(label, hint?)` vienreiz atjauno etiķeti un fokusa norādi; norādi, kas tiek izlaista, atceļ iepriekšējo. Var izsaukt `$i18n` atpakaļsaucienā. Parāšanas pogas ekrāna lasītāja tekstu komponents atjauno pats.
- Iestatot `input.disabled = true`, parāšanas poga tiek paslēpta. Izsaucot `unmount()`, parole tiek iztīrīta, mezgls un notikumu klausītāji tiek noņemti.
