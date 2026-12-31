# Plugin pro přihlašování pomocí mobilního telefonu a SMS

Samostatný plugin pro mobilní kanál určený pro [Auth](../Auth/), který podle potřeby přidává přihlašování SMS, přihlašování heslem k mobilnímu číslu, odesílání ověřovacích kódů, resetování hesla a zpětné volání při registraci.

## Použití

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametry se předávají podle pozice: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Při současném zapnutí přihlašování heslem k mobilnímu číslu i přihlašování SMS se horní záložky dynamicky načítají podle potřeby pomocí [DropChoice](../DropChoice/) pro přepínání mezi podzpůsoby.
- Při zapnutí pouze jednoho ze způsobů se `DropChoice` nenabírá.
- [InputPhone](../InputPhone/) se dynamicky načítá pomocí `import` až při otevření formuláře pro zadání mobilního čísla.
