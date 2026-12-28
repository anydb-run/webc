# Şifrəni göstərə bilən giriş sahəsi

`webc add InputPassword` əmrini işə salın. Komponent [Input](https://webc.site/zh/ui/Input)-un üzən etiketindən və nativ giriş sahəsindən istifadə edir. Sağ tərəfdəki göz ikonuna klikləməklə şifrənin göstərilməsini və gizlədilməsini dəyişə bilərsiniz; giriş dəyəri və imlecin mövqeyi qorunub saxlanılır.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Yeni şifrə', 'Zəhmət olmasa, yeni şifrəni daxil edin')
```

- `InputPassword(dom, value?, cls?)` standart olaraq şifrəni gizlədir, ilkin dəyər boşdur. `cls` üçün `Sm`, `Err` və digər [Input üslubları](https://webc.site/zh/ui/Input) dəstəklənir.
- Daxil olarkən standart olaraq `current-password` istifadə olunur. Qeydiyyatdan keçərkən və ya şifrəni sıfırlayarkən `input.autocomplete` dəyərini `new-password` olaraq təyin edin.
- `init(label, hint?)` etiketi və fokus ipucunu eyni anda yeniləyir; ipucu göstərilmədisə, əvvəlki ipucu silinir. Bu funksiyanı `$i18n` geri çağırmasında işlətmək olar. Görüntü düyməsinin ekran oxuyucusu üçün mətni komponent tərəfindən avtomatik yenilənir.
- `input.disabled = true` təyin edildikdə görüntü düyməsi gizlədilir. `unmount()` çağırıldıqda şifrə silinir, element və dinamiklər ləğv edilir.
