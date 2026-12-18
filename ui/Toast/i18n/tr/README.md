# Yığılan Hafif Mesaj Bildirim Çubuğu (Normal ve Hata Durumu Desteği)

Ekranın sağ üst köşesinde, manuel olarak kapatılabilen veya otomatik olarak kaybolan bildirim çubuklarını üst üste gösterin.

## Kullanım Örneği

```js
toast('Değişiklikler kaydedildi', 3)
toastRender((body, close) => {
  body.textContent = 'Özel içerik'
  close()
})
toastErr('Ağ isteği başarısız oldu')
```

## Parametreler ve Dışa Aktarım

- `toast(msg, timeout_s = 5, dom = null)`：Yalnızca metin içeren bir uyarı çubuğu görüntüler ve kapatmak için `close()` fonksiyonunu döndürür; `timeout_s = 0` olduğunda otomatik olarak kapanmaz
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` ile özel içerik oluşturur ve temizleme fonksiyonunu döndürür
- `toastErr(msg, timeout_s = 5, dom = null)`：Ortak alt katman uygulamasını kullanır ve kırmızı hata stilinde metin içeren bir uyarı çubuğu görüntüler
- Varsayılan dışa aktarım `toast` ile aynıdır
