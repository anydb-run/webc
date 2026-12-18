# Üst-üstə yığılan yüngül mesaj bildiriş zolağı (adi və xəta vəziyyətlərini dəstəkləyir)

Ekranın yuxarı sağ küncündə əl ilə bağlanabilən və ya avtomatik yoxa çıxan mesaj qaytarma zolaqlarını yığılmış formada göstərin.

## İstifadə nümunəsi

```js
toast('Dəyişikliklər saxlanıldı', 3)
toastRender((body, close) => {
  body.textContent = 'Fərdi məzmun'
  close()
})
toastErr('Şəbəkə sorğusu uğursuz oldu')
```

## Parametrlər və ixrac

- `toast(msg, timeout_s = 5, dom = null)`：sadə mətn bildiriş zolağını göstərir və `close()` bağlama funksiyasını qaytarır; `timeout_s = 0` olduqda avtomatik bağlanmır
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` vasitəsilə fərdi məzmun yaradır və təmizləmə funksiyasını qaytarır
- `toastErr(msg, timeout_s = 5, dom = null)`：ortaq əsas quruluştan istifadə edərək qırmızı səhv tərzində mətn bildiriş zolağını göstərir
- Standart ixrac `toast` ilə eynidir
