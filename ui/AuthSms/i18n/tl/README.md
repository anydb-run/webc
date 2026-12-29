# Mga Plugin sa Pag-log in gamit ang Mobile Phone at SMS

Hiwalay na plugin para sa mobile phone channel na nakatuon sa [Auth](../Auth/), na nag-i-inject ayon sa pangangailangan ng SMS login, phone password login, pagpapadala ng verification code, pag-reset ng password, at signup callback.

## Paggamit

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Ipasa ang mga parameter ayon sa posisyon: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kapag sabay na naka-enable ang phone password login at SMS login, dinamikong i-lo-load ng mga tab sa itaas ang [DropChoice](../DropChoice/) ayon sa pangangailangan para sa pagpapalit ng sub-method.
- Kapag isa lang sa mga paraan ang naka-enable, hindi i-lo-load ang `DropChoice`.
- Ang [InputPhone](../InputPhone/) ay i-lo-load lamang ayon sa pangangailangan sa pamamagitan ng dynamic na `import` kapag binuksan ang mobile form.
