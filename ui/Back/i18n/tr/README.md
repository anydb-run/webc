# Yuvarlak buzlu cam geri düğmesi

Genel araç düğmesi spesifikasyonlarıyla aynı olan yuvarlak buzlu cam geri düğmesi; bağlantı yönlendirmesini ve özel tıklama geri çağrılarını destekler.

## Kullanım örneği

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametreler ve dönüş değerleri

- `dom`: Ana düğümü bağlar
- `href`: Yönlendirme bağlantı adresi, varsayılan `'/'`; boş dize iletilirse tıklanabilir düğme olarak işlenir
- `onTap(e)`: İsteğe bağlı tıklama geri çağrısı
- Dönüş değeri: `unmount()` temizleme işlevi; düğümü kaldırır ve olay ile dil aboneliklerini serbest bırakır
