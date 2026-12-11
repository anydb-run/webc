# Bir kliklə ikon köçürmə düyməsi komponenti (baloncuk ipucu və avtomatik sıfırlama ilə)

İkonla kompakt köçürmə elementi; siçan üstünə gətirildikdə və ya klikləndikdə üzən baloncuk vasitəsilə vəziyyəti göstərir, iki saniyə sonra isə avtomatik olaraq əvvəlki halına qayıdır.

## İstifadə nümunəsi

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrlərin izahı

- `dom`：yükləmə hədəf düyünü
- `textGet`: köçürüləcək simvollar sırası və ya mətni oxuyan funksiya `() => string`
- Qaytarılan dəyər: `unmount()` təmizləmə funksiyası; hadisələri, zamanlayıcını və dil abunəsini ləğv edir
