# RPC oturum gerektirdiğinde otomatik olarak giriş kutusu açılır

`webc add Auth.hix` komutunu çalıştırarak [Auth](https://webc.site/zh/ui/Auth) ve RPC adaptörünü yükleyin. Tüm sitede [api'nin init(url)](https://webc.site/zh/ui/api) fonksiyonu zaten çağrılıyorsa, yalnızca hesap yönetimini başlatıp giriş yöntemini seçmeniz yeterlidir; açılır pencereyi tekrar bağlamanıza gerek yoktur.

## Bağımsız entegrasyon

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Hesap API'sinin dönüş değeri

Adaptör doğrudan [Auth'un hesap API'sini](https://webc.site/zh/ui/Auth) kullanır. Üretilen RPC'ye entegre edildiğinde, aşağıda her fonksiyonun başarılı sonuçları verilmiştir.

- `accountLi()`, `[uid, name, state, method, account?, avatar?]` öğelerinden oluşan bir dizi döndürür; boş liste durumunda `[]` döner. Üçüncü taraf hesapların `method` değeri platform kimliğidir; platform adı ön yüz tarafından çevrilir. İsteğe bağlı `avatar` değeri profil resmi adresidir.
- `loginEmail(email, password)` ve `switchAccount(uid)`, `[uid, name]` döndürür. Telefon şifresi, SMS ve üçüncü taraf girişi de aynı formatı kullanır.
- `signout(uid)`, `signoutAll()` ve `forget(uid)` fonksiyonları `ACCEPTED` (1) döndürür. İşlem reddedildiğinde `REJECTED` (0), giriş sırasında hesap kayıtlı değilse `NOT_REGISTERED` (-1) döner. İstek istisnası doğrudan fırlatılır.

## Giriş açılır penceresi ve orijinal istek

- `authHix()`, `authDialog`'u RPC'ye bağlar. Özel bir açılır pencere tanımladığınızda `init(dialog)` çağrılır; her iki yöntem de kayıt iptali fonksiyonu döndürür.
- `dialog()`, `[result, close]` döndürür. Giriş başarılı olduğunda `await result` ile `[uid, name]` elde edilir; pencere kapatıldığında `false` döner. `close()` yalnızca arayüzü kapatır; gönderilmiş giriş işlemi yürütmeye devam eder.
- `NeedSignin` alındığında eşzamanlı istekler tek bir açılır pencereyi paylaşır. Her istek yine de orijinal durumuyla başarısız olur; giriş başarılı olduktan sonra yeniden denenecek olup olmadığı iş mantığı tarafından belirlenir. Hesap yönetimi başlatılmamışsa açılır pencere gösterilmez.
- Site değiştirildiğinde `offDialog()` çağrılarak açılır pencere kapatılır ve bağlama iptal edilir; ardından `offEmail()`, `offAccounts()` ve `offRpc()` çağrılarak diğer yapılandırmalar serbest bırakılır.
