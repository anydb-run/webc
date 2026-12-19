# Yuvarlak buzlu cam geri düğmesi

Genel araç düğmesi spesifikasyonlarıyla aynı olan yuvarlak buzlu cam geri düğmesi; bağlantı yönlendirmesini ve özel tıklama geri çağrılarını destekler.

## Entegrasyonun temel noktaları

Yalnızca bağlantı kullanıldığında `Back(dom, href)` iletmeniz yeterlidir. Yönlendirme entegrasyonu yapıldığında ek olarak `onTap(event)` de iletin; bileşen bağlantının varsayılan yönlendirmesini engelleyecek ve varış noktası geri çağrı tarafından belirlenecektir. Sadece düğme olarak kullanıyorsanız boş adres verin. Navigasyonu kaldırmak için döndürülen unmount işlevini çağırın.

## Kullanım örneği

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametreler ve dönüş değerleri

- `dom`: Ana düğümü bağlar
- `href`: Yönlendirme bağlantı adresi, varsayılan `'/'`; boş dize iletilirse tıklanabilir düğme olarak işlenir
- `onTap(e)`: İsteğe bağlı tıklama geri çağrısı
- Dönüş değeri: `unmount()` temizleme işlevi; düğümü kaldırır ve olay ile dil aboneliklerini serbest bırakır
