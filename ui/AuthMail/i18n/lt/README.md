# El. pašto prisijungimo ir registracijos papildinys

Nepriklausomas el. pašto kanalo papildinys, skirtas [Auth](../Auth/). Pagal poreikį integruoja el. pašto slaptažodžio prisijungimą, patvirtinimo kodų siuntimą, slaptažodžio atkūrimą ir registracijos grąžamąją funkciją.

## Naudojimas

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrai perduodami pozicinėmis reikšmėmis: `(login, send?, reset?, signup?)`.
- Nepateikus `send` arba `signup`, registracijos nuoroda paslepiama; nepateikus `login`, `send` arba `reset`, slaptažodžio atkūrimo nuoroda paslepiama.
- El. pašto įvesties lauko komponentas [Input](../Input/) įkeliamas pagal poreikį per dinaminį `import` tik atidarius el. pašto formą.
- Pakvietus `off()`, šį papildinį galima bet kada atšaukti, o Auth sąsaja iškart atnaujins navigacijos juostą bei registracijos ir slaptažodžio atkūrimo nuorodas.
