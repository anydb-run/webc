# Mobil ve SMS ile Giriş Eklentisi

[Auth](../Auth/) için bağımsız bir mobil kanal eklentisi; SMS ile giriş, telefon şifresiyle giriş, doğrulama kodu gönderimi, şifre sıfırlama ve kayıt geri çağırma işlevlerini isteğe bağlı olarak ekler.

## Kullanım

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametreler konuma göre aktarılır: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Hem telefon şifresiyle giriş hem de SMS ile giriş etkinleştirildiğinde, üstteki sekmeler alt yöntemler arasında geçiş yapmak için [DropChoice](../DropChoice/) bileşenini isteğe bağlı olarak dinamik biçimde yükler.
- Sadece bir yöntem etkinleştirildiğinde `DropChoice` yüklenmez.
- [InputPhone](../InputPhone/), mobil form açıldığında dinamik `import` ile isteğe bağlı olarak yüklenir.
