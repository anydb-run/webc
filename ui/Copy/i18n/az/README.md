# Bir kliklə ikon köçürmə düyməsi komponenti (baloncuk ipucu və avtomatik sıfırlama ilə)

İkonla kompakt köçürmə elementi; siçan üstünə gətirildikdə və ya klikləndikdə üzən baloncuk vasitəsilə vəziyyəti göstərir, iki saniyə sonra isə avtomatik olaraq əvvəlki halına qayıdır.

## İstifadə nümunəsi

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrlərin izahı

- `dom`：yükləmə hədəf düyünü
- `textGet()`：hər klikləmə zamanı kopyalanacaq mətni oxuyan funksiyadır və mütləq string qaytarmalıdır
- Qaytarılan dəyər: `unmount()` təmizləmə funksiyası; hadisələri, zamanlayıcını və dil abunəsini ləğv edir
