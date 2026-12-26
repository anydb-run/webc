# Bir kliklə ikon köçürmə düyməsi komponenti (baloncuk ipucu və avtomatik sıfırlama ilə)

Üstə gələndə 「Kopyala」 göstərilir. Sanımətnə yazıldıqdan sonra 「Kopyalandı」, brauzer yazmağı rədd etdikdə 「Kopyalama uğursuz oldu」 göstərilir. Bildiriş iki saniyədən sonra avtomatik əvvəlki vəziyyətinə qayıdır.

## Birləşdirmə qeydləri

Mətni əldə edən funksiyanı `Copy(dom, textGet)` funksiyasına ötürün. Məsələn, giriş sahəsinin məzmununu kopyalamaq üçün `Copy(dom, () => input.value)` istifadə edin; cari dəyər yalnız klikləndikdə oxunur. Mətn dəyişdikdə yenidən bağlamağa ehtiyac yoxdur. Səhifədən çıxarkən qaytarılan sökülmə funksiyasını çağırın.

## İstifadə nümunəsi

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrlərin izahı

- `dom`：yükləmə hədəf düyünü
- `textGet()`：hər klikləmə zamanı kopyalanacaq mətni oxuyan funksiyadır və mütləq string qaytarmalıdır
- Qaytarılan dəyər: `unmount()` təmizləmə funksiyası; hadisələri, zamanlayıcını və dil abunəsini ləğv edir
