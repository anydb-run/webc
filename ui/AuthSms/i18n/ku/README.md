# Pêveka Têketina bi Telefon û Peyama Kurt

Pêveka serbixwe ya kanalê telefonê ji bo [Auth](../Auth/) e; li gorî pêdiviyê têketina bi peyama kurt, têketina bi şîfreya telefonê, şandina koda piştrastkirinê, ji nû ve danîna şîfreyê û paşveçûna qeydkirinê têxistî dike.

## Awayê bikaranînê

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametre bi rêza cih tên derbas kirin: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Dema ku têketina bi şîfreya telefonê û têketina bi peyama kurt her du bi hev re bên çalak kirin, taba jorîn li gorî pêdiviyê bi awayekî dînamîk [DropChoice](../DropChoice/) bar dike da guhertina rêbazên bindest pêşkêş bike.
- Dema ku tenê yek ji wan rêbazan bê çalak kirin, `DropChoice` nayê barkirin.
- [InputPhone](../InputPhone/) tenê dema ku forma telefonê tê vekirin, bi `import`a dînamîk li gorî pêdiviyê tê barkirin.
