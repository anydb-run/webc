# Tek tıkla kopyalama düğmesi bileşeni (başarı durumu bildirimi ve otomatik sıfırlama ile)

Çapraz platforma kopyalama denetimi, Web ve Lynx altında aynı fonksiyonel ilkel setle çalışır.

## Kullanım örneği

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametre açıklaması

- `dom`：Bağlanacak hedef düğüm
- `textGet`：Kopyalamak için tıklandığında kopyalanacak metni okuyan `() => string` türündeki işlev
- `unmount()` temizleme işlevi, olay imhası ve dil abonelikleri
