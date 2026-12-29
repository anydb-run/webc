# E-posta ile Giriş ve Kayıt Eklentisi

[Auth](../Auth/) için bağımsız bir e-posta kanalı eklentisidir; isteğe bağlı olarak e-posta şifreli giriş, doğrulama kodu gönderimi, şifre sıfırlama ve kayıt geri çağırma işlevlerini ekler.

## Kullanım

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametreler konuma göre aktarılır: `(login, send?, reset?, signup?)`.
- `send` veya `signup` atlandığında kayıt girişi gizlenir; `login`, `send` veya `reset` atlandığında şifre sıfırlama girişi gizlenir.
- E-posta giriş alanı bileşeni [Input](../Input/), yalnızca e-posta formu açıldığında dinamik `import` ile isteğe bağlı olarak yüklenir.
- `off()` çağrılarak bu eklenti istenildiği zaman devre dışı bırakılabilir; Auth arayüzü navigasyon çubuğunu ve kayıt/şifre sıfırlama girişlerini anında günceller.
