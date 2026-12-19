# Doğrulama kodu girişi ve yeniden gönderme geri sayımı

`webc add InputCode` komutunu çalıştırın. Bir bileşen, hesap ve doğrulama kodu giriş kutularını ekler ve tek seferde iki satır metni ayarlar.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-posta', 'Doğrulama kodu', 'Lütfen e-postadaki doğrulama kodunu girin')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` varsayılan olarak e-posta kullanır, hesap alanı zorunludur. Format hatalı olduğunda hesabın altında uyarı gösterilir ve gönderim durdurulur. SMS formunda `'tel'` değeri aktarılır, ardından `init('Telefon numarası', 'Doğrulama kodu', 'Lütfen SMS'teki doğrulama kodunu girin')` çağrılır.
- `init(account_label, code_label, hint?)` iki satır etiketini ve doğrulama kodu ipucunu mevcut konumda günceller. İpucu atlandığında eski ipucu temizlenir. Dil değiştirildiğinde giriş değerleri, odak ve geri sayım korunur.
- `sendCode(account, signal)` baştan ve sonda boşlukları giderilmiş e-posta veya telefon numarası dizesini ve bir `AbortSignal` alır. Bekleme saniyesini doğrudan veya `Promise<number>` olarak döndürebilir. Demo varsayılan olarak `60` döndürür, yani 60 saniye sonra yeniden gönderime izin verir. Resmî entegrasyonda sunucunun döndürdüğü saniye değeri esas alınır.
- Yalnızca pozitif sayılar geri sayımı başlatır. `0` döndürülmesi gönderim yapılmadığını gösterir; hata fırlatıldığında düğmede yeniden deneme uyarısı görünür. Gönderim sırasında düğmede [Load](https://webc.site/zh/ui/Load) animasyonu gösterilir; gönderim başarılı olduktan sonra "Gönderildi" ve [daire geri sayımı](https://webc.site/zh/ui/Countdown) görünür. Üzerine gelmek, dokunmak veya klavyeyle odaklamak yeniden gönderme ipucunu görüntüler. Gönderim ve geri sayım sırasında tekrar gönderim yapılamaz. Bileşen kaldırıldığında gönderim isteği iptal edilir.
- Gönderim başarılı olduktan sonra odak doğrulama kodu giriş kutusuna geçer. `code.value` bir dizedir, baştaki sıfırlar korunur. Hesap değiştirildiğinde veya gönderim başarılı olduktan sonra eski doğrulama kodu ve ilgili hata uyarısı birlikte temizlenir. Eski hesaba dönüldüğünde kalan süre geri yüklenir.
- `unmount()` iki satırı kaldırır, isteği iptal eder ve doğrulama kodunu, zamanlayıcıyı ve dinleyicileri temizler.

## Formda zaten hesap giriş kutusu mevcut

Örnekte `initSender`, bu bileşenin dışa aktardığı `init` fonksiyonudur.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Doğrulama kodu', 'Lütfen e-postadaki doğrulama kodunu girin')
```

`account`, form tarafından yönetilen mevcut yerel bir giriş kutusudur. Aynı `mount` fonksiyonunun yeniden kullanımı, geri sayımın formlar arasında korunmasını sağlar. SMS ile giriş, kayıt ve şifre sıfırlama ayrı ayrı gönderici oluşturur, her biri bağımsız zaman tutar.

[InputPhone](https://webc.site/zh/ui/InputPhone) ile birleştirildiğinde `mount(form, phone.input, phone.number)` kullanılır. İsteğe bağlı üçüncü parametre, hesap dizesini okuyan bir fonksiyondur; gönderim, hesap değişikliği tespiti ve geri sayım, bu fonksiyonun döndürdüğü tam numarayı kullanır.
