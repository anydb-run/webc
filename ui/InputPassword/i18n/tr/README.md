# Şifrenin görüntülenebildiği giriş kutusu

`webc add InputPassword` komutunu çalıştırın. Bileşen, [Input](https://webc.site/zh/ui/Input) bileşeninin kayan etiketini ve yerel giriş kutusunu yeniden kullanır. Sağdaki göz simgesine tıklayarak görüntüleme ve gizleme arasında geçiş yapın; giriş değeri ve imleç konumu korunur.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Yeni şifre', 'Lütfen yeni şifrenizi girin')
```

- `InputPassword(dom, value?, cls?)` varsayılan olarak şifreyi gizler ve başlangıç değeri boştur. `cls` parametresi `Sm`, `Err` gibi [Input stillerini](https://webc.site/zh/ui/Input) destekler.
- Giriş işlemi varsayılan olarak `current-password` kullanır. Kayıt veya şifre sıfırlama işlemlerinde `input.autocomplete` değerini `new-password` olarak ayarlayın.
- `init(label, hint?)` ile etiket ve odaklama ipucu tek seferde güncellenir; ipucu belirtilmezse eski ipucu temizlenir. Bu komut `$i18n` geri çağrısında da kullanılabilir. Görüntüleme düğmesinin ekran okuyucu metni bileşen tarafından otomatik olarak güncellenir.
- `input.disabled = true` ayarlandığında görüntüleme düğmesi gizlenir. `unmount()` çağrıldığında şifre temizlenir, ilgili düğüm ve dinleyiciler kaldırılır.
